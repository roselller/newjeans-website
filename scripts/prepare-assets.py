#!/usr/bin/env python3
"""
Reproducible asset pipeline for "NewJeans — Down Memory Lane".

Populates public/media/ and public/data/ + src/data/feedPicks.ts from:
  - @newjeansfonts/_tribute-web-assets/{web-assets,feed-assets,web-media}.tar
  - @newjeansfonts/NewJeans/newjeans.kr/4/ (30 Era 4 runway choreography MP4s)
  - newjeans_ador/ (20 featured storyline clips transcoded with crisp H.264 + AAC)
  - assets-src/mural/panel-{1..4}.png (Nano Banana 4-panel panoramic mural -> stitched WebP)

Usage:
  python3 scripts/prepare-assets.py              # run full pipeline
  python3 scripts/prepare-assets.py --only-mural # stitch mural only
"""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import os
import shutil
import subprocess
import sys
import tarfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TAR_DIR = ROOT / "@newjeansfonts" / "_tribute-web-assets"
RAW_V4_DIR = ROOT / "@newjeansfonts" / "NewJeans" / "newjeans.kr" / "4"
RAW_ADOR_DIR = ROOT / "newjeans_ador"
MURAL_SRC_DIR = ROOT / "assets-src" / "mural"

PUBLIC_MEDIA = ROOT / "public" / "media"
PUBLIC_DATA = ROOT / "public" / "data"
SRC_DATA = ROOT / "src" / "data"

# 20 featured storyline clips from newjeans_ador -> public/media/vid/feed/{name}.mp4
FEATURED_FEED_CLIPS: dict[str, str] = {
    "debut1": "2022-07-22_1550495896827113474_1.mp4",
    "debut2": "2022-07-22_1550496136217038848_1.mp4",
    "debut3": "2022-07-22_1550496387833311233_1.mp4",
    "debut4": "2022-07-22_1550496639588130820_1.mp4",
    "debut5": "2022-07-22_1550496891535761413_1.mp4",
    "anniv24": "2024-07-22_1815356116886516022_1.mp4",
    "pause1": "2025-03-30_1906149382510252247_1.mp4",
    "pause2": "2025-05-06_1919769124177133597_1.mp4",
    "pause3": "2025-10-05_1974852079824130387_1.mp4",
    "summer1": "2026-07-21_2079579651148750896_1.mp4",
    "summer2": "2026-07-21_2079579718622556290_1.mp4",
    "summer3": "2026-07-21_2079587594543980598_4.mp4",
    "summer4": "2026-07-21_2079587643768340952_4.mp4",
    "summer5": "2026-07-21_2079587687208825104_4.mp4",
    "summer6": "2026-07-21_2079587713683181847_4.mp4",
    "summer7": "2026-07-21_2079587746759540768_4.mp4",
    "summer8": "2026-07-21_2079587772218880510_4.mp4",
    "summer9": "2026-07-21_2079587793635086787_4.mp4",
    "summer10": "2026-07-21_2079587813499281631_4.mp4",
    "oct26": "2026-10-28_2115458818541031471_1.mp4",
}

RUNWAY_MEMBERS = [
    ("mj", "MJ"),
    ("hn", "HN"),
    ("dn", "DN"),
    ("hr", "HR"),
    ("hi", "HI"),
]

RUNWAY_MOVES = [
    ("in", "001(in)"),
    ("walk", "002(walk)"),
    ("jump", "003(jump)"),
    ("dance", "004(dance)"),
    ("pose", "005(pose)"),
    ("out", "006(out)"),
]


def ensure_dirs() -> None:
    for d in [
        PUBLIC_MEDIA / "lane",
        PUBLIC_MEDIA / "full",
        PUBLIC_MEDIA / "anim",
        PUBLIC_MEDIA / "audio",
        PUBLIC_MEDIA / "fonts",
        PUBLIC_MEDIA / "cells",
        PUBLIC_MEDIA / "fatlas",
        PUBLIC_MEDIA / "ffull",
        PUBLIC_MEDIA / "vid",
        PUBLIC_MEDIA / "vid" / "runway",
        PUBLIC_MEDIA / "vid" / "feed",
        PUBLIC_DATA,
        SRC_DATA,
    ]:
        d.mkdir(parents=True, exist_ok=True)


def stitch_mural() -> bool:
    panels = []
    for i in range(1, 5):
        cand = MURAL_SRC_DIR / f"panel-{i}.png"
        if not cand.exists():
            cand = MURAL_SRC_DIR / f"panel-{i}.jpg"
        panels.append(cand)
    missing = [p for p in panels if not p.exists()]
    if missing:
        print(f"[mural] Waiting for panels ({len(missing)} missing): {[p.name for p in missing]}")
        return False

    out_webp = PUBLIC_MEDIA / "lane" / "memory-lane-mural.webp"
    out_jpg = PUBLIC_MEDIA / "lane" / "memory-lane-mural.jpg"
    tmp_png = PUBLIC_MEDIA / "lane" / "_tmp_mural.png"
    target_h = 600
    overlap = 128  # smooth cosine-feathered horizontal overlap between panels

    def probe_scaled_w(p: Path) -> int:
        res = subprocess.run(
            [
                "ffprobe",
                "-v",
                "error",
                "-select_streams",
                "v:0",
                "-show_entries",
                "stream=width,height",
                "-of",
                "csv=p=0:s=x",
                str(p),
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        w, h = map(int, res.stdout.strip().split("x"))
        scaled_w = int(round(w * (target_h / h)))
        return scaled_w - (scaled_w % 2)

    widths = [probe_scaled_w(p) for p in panels]
    total_w = sum(widths) - overlap * 3
    total_w = total_w - (total_w % 2)

    # Build smooth horizontal cosine feathering filter graph using ffmpeg geq + overlay
    # Panels 1..4 are scaled to target_h, panels 2..4 get a smooth left-edge alpha ramp across `overlap` px.
    offsets = [
        0,
        widths[0] - overlap,
        widths[0] + widths[1] - 2 * overlap,
        widths[0] + widths[1] + widths[2] - 3 * overlap,
    ]

    filter_parts = [
        f"color=c=0x09090F:s={total_w}x{target_h}:d=1,format=rgba[base]",
        f"[0:v]scale={widths[0]}:{target_h}:flags=lanczos,format=rgba[p0]",
    ]
    for idx in range(1, 4):
        w = widths[idx]
        # Cosine ramp alpha across left [0..overlap] px for seamless feathered blend
        filter_parts.append(
            f"[{idx}:v]scale={w}:{target_h}:flags=lanczos,format=rgba,"
            f"geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':"
            f"a='if(lt(X,{overlap}),255*(0.5-0.5*cos(PI*X/{overlap})),255)'[p{idx}]"
        )

    filter_parts.append(f"[base][p0]overlay=x={offsets[0]}:y=0[s0]")
    filter_parts.append(f"[s0][p1]overlay=x={offsets[1]}:y=0[s1]")
    filter_parts.append(f"[s1][p2]overlay=x={offsets[2]}:y=0[s2]")
    filter_parts.append(f"[s2][p3]overlay=x={offsets[3]}:y=0,format=rgb24[out]")

    cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-i",
        str(panels[0]),
        "-i",
        str(panels[1]),
        "-i",
        str(panels[2]),
        "-i",
        str(panels[3]),
        "-filter_complex",
        ";".join(filter_parts),
        "-map",
        "[out]",
        "-frames:v",
        "1",
        str(tmp_png),
    ]
    subprocess.run(cmd, check=True)

    cwebp = shutil.which("cwebp")
    if cwebp:
        subprocess.run([cwebp, "-quiet", "-q", "88", str(tmp_png), "-o", str(out_webp)], check=True)
        tmp_png.unlink(missing_ok=True)
        size_kb = out_webp.stat().st_size / 1024
        print(f"[mural] Stitched 4 panels -> {out_webp.name} ({total_w}x{target_h}, {size_kb:.1f} KB)")
    else:
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(tmp_png), "-q:v", "2", str(out_jpg)],
            check=True,
        )
        tmp_png.unlink(missing_ok=True)
        size_kb = out_jpg.stat().st_size / 1024
        print(f"[mural] Stitched 4 panels -> {out_jpg.name} ({total_w}x{target_h}, {size_kb:.1f} KB)")
    return True


def extract_web_assets() -> None:
    tar_path = TAR_DIR / "web-assets.tar"
    print(f"[web-assets] Extracting from {tar_path.name}...")
    with tarfile.open(tar_path) as tf:
        manifest_raw = tf.extractfile("manifest.json").read()
        manifest = json.loads(manifest_raw)

        extracted = 0
        for member in tf.getmembers():
            if not member.isfile():
                continue
            name = member.name
            if name == "manifest.json":
                continue
            if name.startswith("font/"):
                dest = PUBLIC_MEDIA / "fonts" / Path(name).name
            elif name.startswith(("full/", "anim/", "audio/", "cells/")):
                dest = PUBLIC_MEDIA / name
            else:
                continue

            if dest.exists() and dest.stat().st_size == member.size:
                continue
            dest.parent.mkdir(parents=True, exist_ok=True)
            with tf.extractfile(member) as src_f, open(dest, "wb") as dst_f:
                shutil.copyfileobj(src_f, dst_f)
            extracted += 1

    # Write clean structured archive manifest to public/data/assets-manifest.json
    clean_items = []
    for item in manifest:
        src = item["src"]
        parts = src.split("/")
        group = parts[0]
        sub = "/".join(parts[1:-1]) if len(parts) > 2 else ""
        filename = parts[-1]
        clean_items.append(
            {
                "slug": item["slug"],
                "src": src,
                "name": filename,
                "group": group,
                "sub": sub,
                "ext": item.get("ext", ""),
                "w": item.get("fw") or item.get("w") or 0,
                "h": item.get("fh") or item.get("h") or 0,
                "cell": f"/media/{item['cell']}" if item.get("cell") else None,
                "full": f"/media/{item['full']}" if item.get("full") else None,
                "anim": f"/media/{item['anim']}" if item.get("anim") else None,
                "audio": f"/media/{item['audio']}" if item.get("audio") else None,
            }
        )

    out_manifest = PUBLIC_DATA / "assets-manifest.json"
    out_manifest.write_text(json.dumps(clean_items, separators=(",", ":")))
    print(f"[web-assets] Extracted {extracted} new files; wrote {len(clean_items)} items to {out_manifest.name}")


def extract_feed_assets() -> None:
    tar_path = TAR_DIR / "feed-assets.tar"
    print(f"[feed-assets] Extracting from {tar_path.name}...")
    with tarfile.open(tar_path) as tf:
        feed_list = json.loads(tf.extractfile("feed.json").read())
        feed_idx = json.loads(tf.extractfile("feedidx.json").read())

        ffull_keys: set[str] = set()
        extracted = 0
        for member in tf.getmembers():
            if not member.isfile():
                continue
            name = member.name
            if name.startswith("fatlas/"):
                dest = PUBLIC_MEDIA / name
            elif name.startswith("ffull/"):
                dest = PUBLIC_MEDIA / name
                ffull_keys.add(Path(name).stem)
            else:
                continue
            if dest.exists() and dest.stat().st_size == member.size:
                continue
            dest.parent.mkdir(parents=True, exist_ok=True)
            with tf.extractfile(member) as src_f, open(dest, "wb") as dst_f:
                shutil.copyfileobj(src_f, dst_f)
            extracted += 1

    # Map raw feed file -> featured clip name
    file_to_clip = {v: k for k, v in FEATURED_FEED_CLIPS.items()}
    key_to_meta = {item["key"]: item for item in feed_list}
    idx_map = feed_idx["idx"]

    # Build compact tuple rows for Archive:
    # [atlasIdx, col, row, date, acctIdx (0=twt,1=ador), isVideo (0/1), key, hasFull (0/1), clipName or ""]
    compact_posts = []
    for item in feed_list:
        key = item["key"]
        coord = idx_map.get(key)
        if not coord:
            continue
        atlas_i, col, row = coord
        acct_i = 0 if item["acct"] == "newjeans_twt" else 1
        is_vid = 1 if item["type"] == "video" else 0
        has_full = 1 if key in ffull_keys else 0
        clip_name = file_to_clip.get(item["file"], "")
        compact_posts.append(
            [atlas_i, col, row, item["date"], acct_i, is_vid, key, has_full, clip_name]
        )

    out_feed = PUBLIC_DATA / "feed-manifest.json"
    out_feed.write_text(
        json.dumps(
            {
                "atlases": feed_idx["atlases"],
                "posts": compact_posts,
            },
            separators=(",", ":"),
        )
    )

    # Also generate typed src/data/feedPicks.ts for synchronous curated picks per era
    picks_resolved: dict[str, list[dict[str, str]]] = {}
    for era_key, keys in feed_idx["picks"].items():
        rows = []
        for k in keys:
            meta = key_to_meta.get(k, {})
            date = meta.get("date", "")
            acct = "@NewJeans_twt" if meta.get("acct") == "newjeans_twt" else "@NewJeans_ADOR"
            stamp = ""
            if len(date) == 10:
                stamp = f"'{date[2:4]} {date[5:7]} {date[8:10]}"
            rows.append(
                {
                    "key": k,
                    "src": f"/media/ffull/{k}.webp",
                    "date": date,
                    "stamp": stamp,
                    "acct": acct,
                }
            )
        picks_resolved[era_key] = rows

    ts_content = (
        "// Auto-generated by scripts/prepare-assets.py — do not edit manually\n"
        "export interface FeedPick {\n"
        "  key: string;\n"
        "  src: string;\n"
        "  date: string;\n"
        "  stamp: string;\n"
        "  acct: string;\n"
        "}\n\n"
        f"export const FEED_PICKS: Record<string, FeedPick[]> = {json.dumps(picks_resolved, indent=2)};\n"
    )
    (SRC_DATA / "feedPicks.ts").write_text(ts_content)
    print(
        f"[feed-assets] Extracted {extracted} new files; wrote {len(compact_posts)} feed rows & feedPicks.ts"
    )


def extract_core_videos() -> None:
    tar_path = TAR_DIR / "web-media.tar"
    print(f"[web-media] Extracting core video loops from {tar_path.name}...")
    extracted = 0
    with tarfile.open(tar_path) as tf:
        for member in tf.getmembers():
            if not member.isfile():
                continue
            name = Path(member.name).name
            # Skip redundant mp4-wrapped audio files (we use native .mp3 from web-assets.tar!)
            if name.startswith("a-"):
                continue
            dest = PUBLIC_MEDIA / "vid" / name
            if dest.exists() and dest.stat().st_size == member.size:
                continue
            with tf.extractfile(member) as src_f, open(dest, "wb") as dst_f:
                shutil.copyfileobj(src_f, dst_f)
            extracted += 1
    print(f"[web-media] Extracted {extracted} core video loops")


def transcode_job(args: tuple[Path, Path, list[str]]) -> str:
    src, dst, vf_audio_flags = args
    if dst.exists() and dst.stat().st_size > 10_000:
        return f"skip {dst.name}"
    cmd = ["ffmpeg", "-y", "-v", "error", "-i", str(src), *vf_audio_flags, str(dst)]
    subprocess.run(cmd, check=True)
    return f"ok {dst.name} ({dst.stat().st_size / 1024:.0f} KB)"


def transcode_upgrades() -> None:
    jobs: list[tuple[Path, Path, list[str]]] = []

    # 1. Era 4 Runway: 5 members x 6 choreography moves -> 480x854 crisp silent H.264
    for slug, prefix in RUNWAY_MEMBERS:
        for move_slug, move_raw in RUNWAY_MOVES:
            src = RAW_V4_DIR / f"{prefix}_{move_raw}.mp4"
            dst = PUBLIC_MEDIA / "vid" / "runway" / f"{slug}-{move_slug}.mp4"
            if not src.exists():
                raise FileNotFoundError(f"Missing runway source: {src}")
            flags = [
                "-vf",
                "scale=480:854:force_original_aspect_ratio=decrease,pad=ceil(iw/2)*2:ceil(ih/2)*2",
                "-r",
                "24",
                "-c:v",
                "libx264",
                "-profile:v",
                "main",
                "-pix_fmt",
                "yuv420p",
                "-crf",
                "28",
                "-preset",
                "fast",
                "-an",
                "-movflags",
                "+faststart",
            ]
            jobs.append((src, dst, flags))

    # 2. 20 featured storyline feed clips -> <=720px H.264 + AAC audio (unmutable in Lightbox!)
    for clip_name, raw_file in FEATURED_FEED_CLIPS.items():
        src = RAW_ADOR_DIR / raw_file
        dst = PUBLIC_MEDIA / "vid" / "feed" / f"{clip_name}.mp4"
        if not src.exists():
            raise FileNotFoundError(f"Missing feed clip source: {src}")
        flags = [
            "-vf",
            "scale='min(720,iw)':'min(960,ih)':force_original_aspect_ratio=decrease,scale=trunc(iw/2)*2:trunc(ih/2)*2",
            "-c:v",
            "libx264",
            "-profile:v",
            "main",
            "-pix_fmt",
            "yuv420p",
            "-crf",
            "27",
            "-preset",
            "fast",
            "-c:a",
            "aac",
            "-b:a",
            "96k",
            "-ac",
            "2",
            "-movflags",
            "+faststart",
        ]
        jobs.append((src, dst, flags))

    pending = [j for j in jobs if not (j[1].exists() and j[1].stat().st_size > 10_000)]
    print(f"[ffmpeg] Transcoding {len(pending)}/{len(jobs)} upgraded video clips (parallel workers=4)...")
    if pending:
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
            for msg in ex.map(transcode_job, pending):
                print(f"  {msg}")


def print_size_report() -> None:
    print("\n=== public/media/ Size Budget Report ===")
    total_bytes = 0
    max_file = (0, "")
    for sub in sorted(PUBLIC_MEDIA.iterdir()):
        if not sub.is_dir():
            continue
        sub_bytes = 0
        count = 0
        for p in sub.rglob("*"):
            if p.is_file():
                sz = p.stat().st_size
                sub_bytes += sz
                count += 1
                if sz > max_file[0]:
                    max_file = (sz, str(p.relative_to(PUBLIC_MEDIA)))
        total_bytes += sub_bytes
        print(f"  {sub.name:10s}: {sub_bytes / 1024 / 1024:6.2f} MB ({count:4d} files)")
    total_mb = total_bytes / 1024 / 1024
    print(f"  TOTAL     : {total_mb:6.2f} MB | largest file: {max_file[1]} ({max_file[0]/1024/1024:.2f} MB)")
    if max_file[0] > 25 * 1024 * 1024:
        print("  WARNING: A file exceeds 25 MB Cloudflare Pages limit!", file=sys.stderr)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only-mural", action="store_true")
    args = parser.parse_args()

    ensure_dirs()
    if args.only_mural:
        ok = stitch_mural()
        sys.exit(0 if ok else 1)

    extract_web_assets()
    extract_feed_assets()
    extract_core_videos()
    transcode_upgrades()
    stitch_mural()
    print_size_report()


if __name__ == "__main__":
    main()
