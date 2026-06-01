import { merge } from '../src/merge';

describe('merge(collection_1, collection_2, collection_3)', () => {

  // ── Basic cases ──────────────────────────────────────────────────────────

  test('merges three non-overlapping arrays', () => {
    const c1 = [1, 4, 7];
    const c2 = [2, 5, 8];
    const c3 = [9, 6, 3]; // descending
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test('merges three overlapping arrays', () => {
    const c1 = [1, 3, 5];
    const c2 = [2, 3, 6];
    const c3 = [5, 3, 1]; // descending
    expect(merge(c1, c2, c3)).toEqual([1, 1, 2, 3, 3, 3, 5, 5, 6]);
  });

  test('merges arrays with all identical values', () => {
    const c1 = [2, 2, 2];
    const c2 = [2, 2];
    const c3 = [2, 2, 2]; // descending (all same)
    expect(merge(c1, c2, c3)).toEqual([2, 2, 2, 2, 2, 2, 2, 2]);
  });

  // ── Edge cases: empty arrays ─────────────────────────────────────────────

  test('handles all empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test('handles empty collection_1', () => {
    const c1: number[] = [];
    const c2 = [1, 3];
    const c3 = [4, 2]; // descending
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4]);
  });

  test('handles empty collection_2', () => {
    const c1 = [1, 3];
    const c2: number[] = [];
    const c3 = [4, 2]; // descending
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4]);
  });

  test('handles empty collection_3', () => {
    const c1 = [1, 3];
    const c2 = [2, 4];
    const c3: number[] = [];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4]);
  });

  test('handles only collection_1 having values', () => {
    const c1 = [5, 10, 15];
    const c2: number[] = [];
    const c3: number[] = [];
    expect(merge(c1, c2, c3)).toEqual([5, 10, 15]);
  });

  test('handles only collection_3 having values', () => {
    const c1: number[] = [];
    const c2: number[] = [];
    const c3 = [9, 5, 1]; // descending
    expect(merge(c1, c2, c3)).toEqual([1, 5, 9]);
  });

  // ── Edge cases: single element arrays ────────────────────────────────────

  test('merges single-element arrays', () => {
    expect(merge([3], [1], [2])).toEqual([1, 2, 3]);
  });

  test('merges single-element arrays where all are equal', () => {
    expect(merge([5], [5], [5])).toEqual([5, 5, 5]);
  });

  // ── Negative numbers ─────────────────────────────────────────────────────

  test('handles negative numbers', () => {
    const c1 = [-5, -3, -1];
    const c2 = [-4, -2, 0];
    const c3 = [3, 1, -6]; // descending
    expect(merge(c1, c2, c3)).toEqual([-6, -5, -4, -3, -2, -1, 0, 1, 3]);
  });

  test('handles mix of negative and positive numbers', () => {
    const c1 = [-10, 0, 10];
    const c2 = [-5, 5, 15];
    const c3 = [20, -3]; // descending
    expect(merge(c1, c2, c3)).toEqual([-10, -5, -3, 0, 5, 10, 15, 20]);
  });

  // ── Unequal lengths ──────────────────────────────────────────────────────

  test('handles arrays of different lengths', () => {
    const c1 = [1];
    const c2 = [2, 3, 4, 5];
    const c3 = [10, 8, 6]; // descending
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 8, 10]);
  });

  // ── Result is always ascending ───────────────────────────────────────────

  test('result is always in ascending order', () => {
    const c1 = [2, 9, 100];
    const c2 = [1, 50, 99];
    const c3 = [88, 30, 7]; // descending
    const result = merge(c1, c2, c3);
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i]).toBeLessThanOrEqual(result[i + 1]);
    }
  });

  // ── Total element count preserved ────────────────────────────────────────

  test('output length equals sum of all input lengths', () => {
    const c1 = [1, 2, 3];
    const c2 = [4, 5];
    const c3 = [8, 7, 6];
    const result = merge(c1, c2, c3);
    expect(result.length).toBe(c1.length + c2.length + c3.length);
  });
});
