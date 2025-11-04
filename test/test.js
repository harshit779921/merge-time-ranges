const assert = require('assert');
const { mergeTimeRanges } = require('../index.js');

const eq = (a, b) => assert.deepStrictEqual(a, b);

// Prompt examples
eq(
  mergeTimeRanges([
    [1000, 2000],
    [2500, 4000],
    [3900, 4100],
    [8000, 9000],
    [9050, 9500]
  ], 200),
  [
    [1000, 2000],
    [2500, 4100],
    [8000, 9500]
  ]
);

eq(
  mergeTimeRanges([
    [0, 10],
    [15, 20],
    [25, 30]
  ], 4),
  [
    [0, 10],
    [15, 20],
    [25, 30]
  ]
);

eq(
  mergeTimeRanges([
    [0, 10],
    [12, 15],
    [17, 25],
    [27, 35]
  ], 3),
  [
    [0, 35]
  ]
);

// Additional tests
// 1) Overlap and touching with threshold 0
eq(
  mergeTimeRanges([
    [0, 10],
    [10, 12],
    [12, 13],
    [5, 6]
  ], 0),
  [
    [0, 13]
  ]
);

// 2) Unsorted input and inverted pairs
eq(
  mergeTimeRanges([
    [30, 20], // inverted -> [20, 30]
    [0, 5],
    [6, 7],
    [5, 6]
  ], 0),
  [
    [0, 7],
    [20, 30]
  ]
);

// 3) Threshold merges small gaps
eq(
  mergeTimeRanges([
    [0, 5],
    [7, 10],
    [13, 15]
  ], 2),
  [
    [0, 10],
    [13, 15]
  ]
);

// 4) Large threshold merges all
eq(
  mergeTimeRanges([
    [0, 1],
    [10, 11],
    [20, 21]
  ], 100),
  [
    [0, 21]
  ]
);

// 5) Empty input
eq(mergeTimeRanges([], 0), []);

// 6) Non-negative threshold validation
assert.throws(() => mergeTimeRanges([[0,1]], -1), /non-negative number/);

console.log("All tests passed.");
