export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, 5) : 1;
}

export function studyOrder<T extends { box: number; created_at: string; id: string }>(cards: readonly T[]): T[] {
  return [...cards].sort((a, b) => a.box - b.box ||
    a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id));
}
