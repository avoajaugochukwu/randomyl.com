function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickLetters(pool: string[], count: number, noRepeats: boolean): string[] {
  if (noRepeats) {
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, count);
  }
  return Array.from({ length: count }, () => pool[randInt(0, pool.length - 1)]);
}
