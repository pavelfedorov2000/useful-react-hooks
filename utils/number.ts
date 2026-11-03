export function formatWithZero(num: number): string {
  return `${num}`.padStart(2, '0');
}