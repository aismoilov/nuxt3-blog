export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    const t = min
    min = max
    max = t
  }
  return Math.min(Math.max(value, min), max)
}
