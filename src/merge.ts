/**
 * Merges two ascending-sorted arrays into one ascending-sorted array.
 * Uses a two-pointer technique — no sort() allowed.
 */
function mergeTwoAscending(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  while (i < a.length) {
    result.push(a[i]);
    i++;
  }

  while (j < b.length) {
    result.push(b[j]);
    j++;
  }

  return result;
}

/**
 * Reverses an array in-place without using sort().
 * collection_3 is sorted max→min, so we reverse it to get min→max.
 */
function reverseArray(arr: number[]): number[] {
  const result: number[] = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[arr.length - 1 - i];
  }
  return result;
}

/**
 * merge(collection_1, collection_2, collection_3): number[]
 *
 * - collection_1: sorted ascending (min → max)
 * - collection_2: sorted ascending (min → max)
 * - collection_3: sorted descending (max → min)
 *
 * Returns a single array sorted ascending.
 * No sort() function used anywhere.
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  // Step 1: Reverse collection_3 to make it ascending
  const collection_3_asc = reverseArray(collection_3);

  // Step 2: Merge collection_1 and collection_2
  const merged_1_2 = mergeTwoAscending(collection_1, collection_2);

  // Step 3: Merge result with reversed collection_3
  return mergeTwoAscending(merged_1_2, collection_3_asc);
}
