// Curated runs of My Album stickers for the sticker conveyors, grouped by mood so each world pastes its own.
import { STICKERS, type AlbumPiece } from './album';

const by = (names: string[]): AlbumPiece[] => names.map((n) => STICKERS.find((s) => s.name === n)).filter((s): s is AlbumPiece => !!s);

export const SET_BUNNY = by(['bunny-sticker', 'skateboarding-bunny-sticker', 'bunny-sticker-1', 'newjeans-sticker', 'bunny-sticker-2', 'nwjns-flower-crown-sticker', 'nj-flower-sticker', 'flower-sticker']);
export const SET_MEMBERS = by(['minji-sticker-1', 'hanni-sticker-1', 'danielle-sticker', 'haerin-sticker-b', 'hyein-sticker-b', 'dannielle-and-hanni', 'hyein-and-minji', 'haerin']);
export const SET_ADOR = by(['ador-chocolate-sticker', 'ador-keys-sticker', 'ador-ball-sticker', '22-sticker', '7-sticker', 'newjeans-logo-sticker', 'dont-be-blue-sticker']);
export const SET_MIXED = by(['sticker', 'sticker-1', 'sticker-2', 'sticker-3', 'sticker-4', 'sticker-5', 'sticker-b', 'sticker-1-b', '22-sticker-1']);
export const SET_ALL = [...SET_BUNNY, ...SET_MEMBERS, ...SET_ADOR, ...SET_MIXED];
