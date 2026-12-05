// Maps a dial scroll offset to the nearest stop, clamped to the ends.
export function indexFromOffset(offset, itemWidth, count) {
  const i = Math.round(offset / itemWidth);
  return Math.min(count - 1, Math.max(0, i));
}
