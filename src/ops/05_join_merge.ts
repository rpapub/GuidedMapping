import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

/**
 * @operation 05_join_merge
 * @category Data Integration
 * @description Combines records from two datasets using a left join strategy based on configurable key fields
 *
 * @purpose
 * - Enrich primary dataset with related information from secondary dataset
 * - Combine data from multiple sources (e.g., merge customer details with transaction records)
 * - Support flexible join keys for complex data relationships
 * - Track which records successfully matched between datasets
 *
 * @input
 * - primary: DataArray (main dataset, all records retained in output)
 * - secondary: DataArray (lookup dataset, matched records merged into primary)
 * - ctx: RunContext (execution context with seed and timestamp)
 * - joinKey: string (optional, defaults to "id") - Field name in primary dataset for matching
 * - secondaryKey: string (optional, defaults to "id") - Field name in secondary dataset for matching
 *
 * @output
 * - data: Primary records enriched with matching secondary data, plus "_joined" flag
 * - report: Join summary including matchCount and join keys used
 *
 * @rules
 * 1. Build lookup map from secondary dataset using secondaryKey values
 * 2. For each primary record, look up matching secondary record by joinKey
 * 3. If match found → merge secondary fields into primary record, set _joined: true
 * 4. If no match found → keep primary record unchanged, set _joined: false
 * 5. All primary records are retained (left join behavior)
 * 6. Secondary fields overwrite primary fields with same name during merge
 * 7. Last match wins if secondary has duplicate keys
 *
 * @example
 * Primary (Customers):
 *   [
 *     { "id": "C001", "name": "Alice" },
 *     { "id": "C002", "name": "Bob" },
 *     { "id": "C003", "name": "Charlie" }
 *   ]
 *
 * Secondary (Orders):
 *   [
 *     { "id": "C001", "orderCount": 5, "totalSpent": 1200 },
 *     { "id": "C002", "orderCount": 2, "totalSpent": 300 }
 *   ]
 *
 * JoinKey: "id", SecondaryKey: "id"
 *
 * Output:
 *   {
 *     data: [
 *       { "id": "C001", "name": "Alice", "orderCount": 5, "totalSpent": 1200, "_joined": true },
 *       { "id": "C002", "name": "Bob", "orderCount": 2, "totalSpent": 300, "_joined": true },
 *       { "id": "C003", "name": "Charlie", "_joined": false }  // no match
 *     ],
 *     report: {
 *       operation: "join_merge",
 *       primaryCount: 3,
 *       secondaryCount: 2,
 *       outputCount: 3,
 *       matchCount: 2,
 *       joinKey: "id",
 *       secondaryKey: "id"
 *     }
 *   }
 *
 * @example
 * // Join with different key names
 * Primary: [{ "customerId": "C001", "name": "Alice" }]
 * Secondary: [{ "id": "C001", "status": "active" }]
 * JoinKey: "customerId", SecondaryKey: "id"
 *
 * Output: [{ "customerId": "C001", "name": "Alice", "id": "C001", "status": "active", "_joined": true }]
 *
 * @edgecases
 * - Empty primary dataset: Returns empty array, matchCount = 0
 * - Empty secondary dataset: All primary records marked _joined: false, matchCount = 0
 * - Missing join key in primary: Treated as empty string, likely no match
 * - Missing join key in secondary: Record skipped in lookup map
 * - Duplicate keys in secondary: Last occurrence wins (map overwrites earlier values)
 * - Null/undefined key values: Coerced to empty string
 * - Field name conflicts: Secondary fields overwrite primary fields
 *
 * @complexity
 * - Time: O(m + n) where m is secondary size, n is primary size
 * - Space: O(m) for secondary lookup map
 *
 * @sideeffects
 * None. Pure function - no mutations, no I/O.
 *
 * @see 04_transformation - For enriching data with derived fields
 * @see 06_filter_sort - For filtering joined results
 */
export function run(
  primary: DataArray,
  secondary: DataArray,
  ctx: RunContext,
  joinKey = "id",
  secondaryKey = "id",
): OperationResult {
  const secondaryMap = new Map<string, RecordMap>();

  for (const record of secondary) {
    const key = String(record[secondaryKey] ?? "");
    secondaryMap.set(key, record);
  }

  const joined = primary.map((record) => {
    const key = String(record[joinKey] ?? "");
    const match = secondaryMap.get(key);

    if (match) {
      return { ...record, ...match, _joined: true };
    }
    return { ...record, _joined: false };
  });

  const matchCount = joined.filter((r) => r._joined === true).length;

  return {
    data: joined,
    report: {
      operation: "join_merge",
      seed: ctx.seed,
      primaryCount: primary.length,
      secondaryCount: secondary.length,
      outputCount: joined.length,
      matchCount,
      joinKey,
      secondaryKey,
    },
  };
}
