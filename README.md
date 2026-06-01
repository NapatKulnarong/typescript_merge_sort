# merge-sorted-arrays

Merges three integer arrays into a single ascending-sorted array **without using any `sort()` function**.

## Interface

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

| Parameter | Order |
|---|---|
| `collection_1` | Ascending (min → max) |
| `collection_2` | Ascending (min → max) |
| `collection_3` | Descending (max → min) |

## Algorithm

1. **Reverse** `collection_3` using index arithmetic (no sort) → makes it ascending
2. **Two-pointer merge** `collection_1` + `collection_2` → merged ascending array
3. **Two-pointer merge** result + reversed `collection_3` → final ascending array

Time complexity: **O(n)** where n = total number of elements  
Space complexity: **O(n)**

## Project Structure

```
merge-sort-ts/
├── src/
│   └── merge.ts          # Implementation
├── __tests__/
│   └── merge.test.ts     # 16 unit tests
├── jest.config.js
├── tsconfig.json
└── package.json
```

## Setup & Run

### Prerequisites
- Node.js >= 18
- npm >= 9

### Install dependencies
```bash
npm install
```

### Run unit tests
```bash
npm test
```

### Run tests with coverage
```bash
npm run test:coverage
```

### Build (compile TypeScript)
```bash
npm run build
# Output goes to ./dist/
```

## Example

```ts
import { merge } from './src/merge';

const c1 = [1, 4, 7];   // ascending
const c2 = [2, 5, 8];   // ascending
const c3 = [9, 6, 3];   // descending

console.log(merge(c1, c2, c3));
// → [1, 2, 3, 4, 5, 6, 7, 8, 9]
```

## Test Cases Covered

| Category | Examples |
|---|---|
| Basic merge | Non-overlapping, overlapping, all identical |
| Empty arrays | All empty, one/two empty |
| Single elements | All distinct, all equal |
| Negative numbers | All negative, mixed |
| Unequal lengths | One very short, one very long |
| Invariants | Output length = sum of inputs, always ascending |
