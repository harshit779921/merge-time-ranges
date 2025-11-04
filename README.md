# Merge Time Ranges

Merge unsorted, overlapping, touching, or nearly-touching half‑open time ranges — treating gaps **\u2264 threshold** as continuous.

- Half-open semantics: `[start, end)` (includes `start`, excludes `end`)
- Sorts, merges overlaps, and merges gaps \u2264 `threshold`
- Zero dependencies, Node >= 16

---

## Install / Setup

Clone this repository (or copy the files), then:

```bash
npm install
```

No external dependencies are required.

---

## Usage

```js
const { mergeTimeRanges } = require('./index.js');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];

const threshold = 200;

console.log(mergeTimeRanges(ranges, threshold));
// => [ [1000, 2000], [2500, 4100], [8000, 9500] ]
```

---

## API

### `mergeTimeRanges(ranges, threshold)`

- **ranges**: `Array<[number, number]>` — unsorted list of half-open ranges `[start, end)`.
- **threshold**: `number` (ms) — maximum allowed gap to still consider ranges continuous.

**Returns**: `Array<[number, number]>` sorted, non-overlapping merged ranges.

### Behavior

- Overlap merges: if `nextStart \u2264 currEnd`
- Gap merges: if `nextStart - currEnd \u2264 threshold`
- Automatically swaps `start`/`end` if a pair is inverted (e.g. `[20,10]` becomes `[10,20]`)

### Complexity

- Sorting dominates: **O(n log n)**
- One pass merge: **O(n)**

---

## Examples (from prompt)

### Example 1
```js
mergeTimeRanges([
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
], 200);

// -> [ [1000, 2000], [2500, 4100], [8000, 9500] ]
```

### Example 2
```js
mergeTimeRanges([
  [0, 10],
  [15, 20],
  [25, 30]
], 4);

// -> [ [0, 10], [15, 20], [25, 30] ]
```

### Example 3
```js
mergeTimeRanges([
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
], 3);

// -> [ [0, 35] ]
```

---

## Edge Cases

- Empty input: `[] \u2192 []`
- Single range: returned as-is
- Touching ranges: `[0,10]` and `[10,12]` merge even with `threshold = 0` (touching counts as continuous)
- Inverted pairs: `[20,10]` normalized to `[10,20]`
- Non-negative threshold enforced

---

## Running Tests

```bash
npm test
```

The test suite uses Node's built-in `assert` (no extra deps).

---

## License

MIT
