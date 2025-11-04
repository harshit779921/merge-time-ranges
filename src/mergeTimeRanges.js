/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * The input ranges are half-open intervals [start, end), meaning start is included and end is excluded.
 * Ranges may be unsorted, overlapping, touching, or have gaps. Gaps less than or equal to `threshold`
 * are considered continuous and will be merged.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  if (typeof threshold !== "number" || Number.isNaN(threshold) || threshold < 0) {
    throw new TypeError("`threshold` must be a non-negative number");
  }

  // Defensive copy & validation
  const normalized = ranges
    .filter(Array.isArray)
    .map(([s, e]) => {
      if (typeof s !== "number" || typeof e !== "number") {
        throw new TypeError("Each range must be a tuple [number, number]");
      }
      if (e < s) {
        // swap if out of order
        return [e, s];
      }
      return [s, e];
    });

  // Step 1: sort by starting time
  const sorted = normalized.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [currStart, currEnd] = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];

    // Overlap: nextStart <= currEnd
    // Mergeable gap: nextStart - currEnd <= threshold
    if (nextStart <= currEnd || nextStart - currEnd <= threshold) {
      currEnd = Math.max(currEnd, nextEnd);
    } else {
      merged.push([currStart, currEnd]);
      [currStart, currEnd] = [nextStart, nextEnd];
    }
  }

  merged.push([currStart, currEnd]);

  return merged;
};

module.exports = { mergeTimeRanges };
