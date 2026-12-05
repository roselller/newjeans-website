// The driver module. ONE variable, `wear` (0 = raw indigo, July 2022 → 1 = fully worn, July 2026),
// feeds everything that carries the concept: the twill shader, the page ground, the ink flip,
// the stitch progress line and the corner readout. Pages and sections pin it with data-wear.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Renderer, Program, Mesh, Triangle } from 'ogl';
import { onPage, onScroll, prefersReducedMotion } from '@/engine';
import { wearToDate } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// Ground ramp. Luminance crosses the AA dead zone (no ink reaches 4.5:1) between wear 0.56 and 0.64:
// resting values avoid that band and the ink flips at 0.60.
const STOPS: [number, number[]][] = [
  [0, hex('#16213D')],
  [0.4, hex('#2F4A7C')],
  [0.7, hex('#6F8DB8')],
  [1, hex('#BCCBE0')],
];
export const INK_FLIP = 0.6;

export function groundAt(w: number): number[] {
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [a, ca] = STOPS[i];
    const [b, cb] = STOPS[i + 1];
    if (w <= b) {
      const t = (w - a) / (b - a);
      return ca.map((v, k) => v + (cb[k] - v) * t);
    }
  }
  return STOPS[STOPS.length - 1][1];
}

const state = { wear: 0 };
let uniforms: Record<string, { value: any }> | null = null;
let readoutDate: HTMLElement[] = [];
let readoutWash: HTMLElement[] = [];
let lastDate = '';
let lastWash = -1;
let dirty = true;

function apply() {
  const w = state.wear;
  const [r, g, b] = groundAt(w).map(Math.round);
  const root = document.documentElement;
  root.style.setProperty('--c-bg', `rgb(${r} ${g} ${b})`);
  root.style.setProperty('--wear', w.toFixed(3));
  root.dataset.ink = w > INK_FLIP ? 'dark' : 'light';
  if (uniforms) {
    uniforms.uWear.value = w;
    uniforms.uGround.value = [r / 255, g / 255, b / 255];
  }
  const d = wearToDate(w);
  if (d !== lastDate) {
    lastDate = d;
    readoutDate.forEach((el) => (el.textContent = d));
  }
  const pct = Math.round(w * 100);
  if (pct !== lastWash) {
    lastWash = pct;
    readoutWash.forEach((el) => (el.textContent = String(pct)));
  }
  dirty = true;
}

let tween: gsap.core.Tween | null = null;
export function setWear(target: number, { duration = 1.4, immediate = false } = {}) {
  tween?.kill();
  if (immediate || prefersReducedMotion() || duration === 0) {
    state.wear = target;
    apply();
    return;
  }
  tween = gsap.to(state, { wear: target, duration, ease: 'power2.inOut', onUpdate: apply });
}

const VERT = /* glsl */ `
  attribute vec2 position;
  void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;
const FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime, uWear, uScroll, uDpr;
  uniform vec2 uRes;
  uniform vec3 uGround;
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
  }
  float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
  void main() {
    vec2 px = gl_FragCoord.xy / uDpr;
    px.y = uRes.y - px.y + uScroll * 0.35;           // fabric drifts slower than the content: depth
    float pitch = 3.4;
    float d = (px.x + px.y) / pitch;                  // 45 degree twill
    float thread = floor(d);
    float ridge = smoothstep(0.0, 0.5, fract(d)) * smoothstep(1.0, 0.5, fract(d));
    float along = (px.x - px.y) / pitch;
    float slub = noise(vec2(thread * 0.7, along * 0.06 + thread));   // thread irregularity
    float local = fbm(px / 520.0 + vec2(uTime * 0.012, -uTime * 0.008)); // slow idle drift of worn patches
    float wear = clamp(uWear + (local - 0.5) * 0.08, 0.0, 1.0);
    vec3 ground = uGround;
    vec3 weft = mix(ground, vec3(0.86, 0.9, 0.97), 0.16 + 0.14 * wear);
    vec3 warp = ground * 0.86;
    vec3 col = mix(warp, weft, ridge * (0.55 + 0.35 * slub));
    col = mix(ground, col, 0.55);                     // keep the weave quiet: text sits on it
    // soft vignette so the first frame has depth
    vec2 uv = gl_FragCoord.xy / (uRes * uDpr);
    float vig = smoothstep(1.15, 0.25, length(uv - 0.5));
    col *= mix(0.84, 1.0, vig);
    gl_FragColor = vec4(col, 1.0);
  }
`;

let renderer: Renderer | null = null;
let program: Program | null = null;
let mesh: Mesh | null = null;
let booted = false;
let scrollY = 0;
let frame = 0;
const clock = { t: 0 };

function bootGL() {
  const host = document.getElementById('gl');
  if (!host || prefersReducedMotion()) return;
  try {
    renderer = new Renderer({ dpr: Math.min(devicePixelRatio || 1, 1.5), alpha: false, antialias: false });
  } catch {
    return;
  }
  const gl = renderer.gl;
  if (!gl) return;
  gl.canvas.classList.add('gl-canvas');
  host.appendChild(gl.canvas);
  uniforms = {
    uTime: { value: 0 },
    uWear: { value: state.wear },
    uScroll: { value: 0 },
    uDpr: { value: renderer.dpr },
    uRes: { value: [innerWidth, innerHeight] },
    uGround: { value: [0.09, 0.13, 0.24] },
  };
  program = new Program(gl, { vertex: VERT, fragment: FRAG, uniforms });
  mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
  const resize = () => {
    renderer!.setSize(innerWidth, innerHeight);
    uniforms!.uRes.value = [innerWidth, innerHeight];
    dirty = true;
  };
  resize();
  addEventListener('resize', resize);
  document.documentElement.classList.add('gl-on');
  // One clock: the GSAP ticker. Full rate while the wear changes or the page scrolls; 20 fps idle drift.
  gsap.ticker.add((time) => {
    if (!renderer || document.hidden) return;
    frame++;
    clock.t = time;
    const idleDue = frame % 3 === 0;
    if (!dirty && !idleDue) return;
    uniforms!.uTime.value = time;
    uniforms!.uScroll.value = scrollY;
    renderer.render({ scene: mesh! });
    dirty = false;
  });
}

function bindReadouts() {
  readoutDate = [...document.querySelectorAll<HTMLElement>('[data-readout-date]')];
  readoutWash = [...document.querySelectorAll<HTMLElement>('[data-readout-wash]')];
  lastDate = '';
  lastWash = -1;
}

export function startWear() {
  if (booted) return;
  booted = true;
  bootGL();
  onScroll(({ y, progress }) => {
    scrollY = y;
    dirty = true;
    document.documentElement.style.setProperty('--stitch', progress.toFixed(4));
  });
  let first = true;
  onPage(() => {
    bindReadouts();
    const pins = [...document.querySelectorAll<HTMLElement>('[data-wear]')];
    const initial = pins.length ? parseFloat(pins[0].dataset.wear || '0') : 0;
    setWear(initial, { immediate: first || true });
    first = false;
    pins.forEach((el) => {
      const target = parseFloat(el.dataset.wear || '0');
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => {
          if (self.isActive) setWear(target);
        },
      });
    });
    apply();
    return () => tween?.kill();
  });
}
