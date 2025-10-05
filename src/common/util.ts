export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function hash(str: string): string {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h) + str.charCodeAt(i);
    h = h & h;
  }
  return Math.abs(h).toString(16);
}

export function randomInt(seed: string, max: number): number {
  const h = hash(seed);
  const num = parseInt(h, 16);
  return num % max;
}

export function stableSort<T>(
  arr: T[],
  compareFn: (a: T, b: T) => number,
): T[] {
  return arr
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const cmp = compareFn(a.item, b.item);
      return cmp !== 0 ? cmp : a.index - b.index;
    })
    .map(({ item }) => item);
}

export function maskString(str: string, visibleChars = 3): string {
  if (str.length <= visibleChars) return "***";
  return str.slice(0, visibleChars) + "*".repeat(str.length - visibleChars);
}
