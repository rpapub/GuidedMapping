import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";
import { stableSort } from "../common/util.ts";

/**
 * @operation 06_filter_sort
 * @category Data Filtering
 * @description Filters records based on custom criteria and sorts results by specified field using stable sort algorithm
 *
 * @purpose
 * - Reduce dataset to records matching specific conditions
 * - Order results for better readability and downstream processing
 * - Support custom filter logic via predicate functions
 * - Maintain stable sort order (equal elements preserve original order)
 *
 * @input
 * - input: DataArray (array of records to filter and/or sort)
 * - ctx: RunContext (execution context with seed and timestamp)
 * - filterFn: function (optional) - Predicate function returning true to keep record, false to discard
 * - sortKey: string (optional) - Field name to sort by (lexicographic/string comparison)
 *
 * @output
 * - data: Filtered and/or sorted records
 * - report: Summary including filteredOut count and sortKey used
 *
 * @rules
 * 1. If filterFn provided → apply filter, keep only records where filterFn returns true
 * 2. If sortKey provided → sort results by specified field using stable sort
 * 3. Sorting uses lexicographic comparison (all values coerced to strings)
 * 4. Missing sort field values treated as empty string
 * 5. Both filter and sort are optional (can apply either, both, or neither)
 * 6. Filter is applied before sort
 *
 * @example
 * // Filter only: Keep active users
 * Input: [
 *   { "id": "001", "name": "Alice", "status": "active" },
 *   { "id": "002", "name": "Bob", "status": "inactive" },
 *   { "id": "003", "name": "Charlie", "status": "active" }
 * ]
 * FilterFn: (r) => r.status === "active"
 *
 * Output: {
 *   data: [
 *     { "id": "001", "name": "Alice", "status": "active" },
 *     { "id": "003", "name": "Charlie", "status": "active" }
 *   ],
 *   report: {
 *     inputCount: 3,
 *     outputCount: 2,
 *     filteredOut: 1
 *   }
 * }
 *
 * @example
 * // Sort only: Order by name
 * Input: [
 *   { "id": "003", "name": "Charlie" },
 *   { "id": "001", "name": "Alice" },
 *   { "id": "002", "name": "Bob" }
 * ]
 * SortKey: "name"
 *
 * Output: {
 *   data: [
 *     { "id": "001", "name": "Alice" },
 *     { "id": "002", "name": "Bob" },
 *     { "id": "003", "name": "Charlie" }
 *   ]
 * }
 *
 * @example
 * // Filter and sort: Active users ordered by name
 * Input: [
 *   { "name": "Charlie", "status": "active" },
 *   { "name": "Alice", "status": "inactive" },
 *   { "name": "Bob", "status": "active" }
 * ]
 * FilterFn: (r) => r.status === "active"
 * SortKey: "name"
 *
 * Output: [
 *   { "name": "Bob", "status": "active" },
 *   { "name": "Charlie", "status": "active" }
 * ]
 *
 * @edgecases
 * - No filterFn or sortKey: Returns input unchanged (pass-through)
 * - Filter removes all records: Returns empty array
 * - Missing sort field: Record sorted as empty string (appears first)
 * - Null/undefined sort values: Coerced to empty string
 * - Numeric sort values: Compared lexicographically ("10" < "2")
 * - Filter function errors: Error propagates (operation fails)
 *
 * @complexity
 * - Time: O(n) for filter, O(n log n) for sort, O(n log n) combined
 * - Space: O(n) for filtered/sorted output array
 *
 * @sideeffects
 * None. Pure function - no mutations, no I/O.
 *
 * @see 05_join_merge - For combining datasets before filtering
 * @see 07_aggregation_window - For grouping filtered results
 */
export function run(
  input: DataArray,
  ctx: RunContext,
  filterFn?: (record: RecordMap) => boolean,
  sortKey?: string,
): OperationResult {
  let result = [...input];

  if (filterFn) {
    result = result.filter(filterFn);
  }

  if (sortKey) {
    result = stableSort(result, (a, b) => {
      const aVal = String(a[sortKey] ?? "");
      const bVal = String(b[sortKey] ?? "");
      return aVal.localeCompare(bVal);
    });
  }

  return {
    data: result,
    report: {
      operation: "filter_sort",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: result.length,
      filteredOut: input.length - result.length,
      sortKey: sortKey ?? "none",
    },
  };
}
