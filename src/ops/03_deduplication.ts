import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";
import { hash } from "../common/util.ts";

/**
 * @operation 03_deduplication
 * @category Data Quality
 * @description Removes duplicate records based on configurable key fields using deterministic hash-based matching
 *
 * @purpose
 * - Eliminate redundant records from datasets before processing
 * - Reduce data volume for improved performance in downstream operations
 * - Prevent double-counting in aggregations and analytics
 * - Support flexible deduplication keys (single field or composite keys)
 *
 * @input
 * - input: DataArray (array of records that may contain duplicates)
 * - ctx: RunContext (execution context with seed and timestamp)
 * - keyFields: string[] (optional, defaults to ["id"]) - Fields to use for uniqueness check
 *
 * @output
 * - data: Deduplicated array containing only first occurrence of each unique record
 * - report: Deduplication summary including duplicatesRemoved count and keyFields used
 *
 * @rules
 * 1. Generate composite key by joining values of all keyFields with "|" separator
 * 2. Hash the composite key using deterministic hash function
 * 3. Keep first occurrence of each unique hash value
 * 4. Discard subsequent occurrences (duplicates)
 * 5. Preserve insertion order of first occurrences
 * 6. Missing key field values treated as empty string
 *
 * @example
 * Input:
 *   [
 *     { "id": "001", "name": "Alice" },
 *     { "id": "002", "name": "Bob" },
 *     { "id": "001", "name": "Alice Updated" },  // duplicate id
 *     { "id": "003", "name": "Charlie" }
 *   ]
 * KeyFields: ["id"]
 *
 * Output:
 *   {
 *     data: [
 *       { "id": "001", "name": "Alice" },        // first occurrence kept
 *       { "id": "002", "name": "Bob" },
 *       { "id": "003", "name": "Charlie" }
 *     ],
 *     report: {
 *       operation: "deduplication",
 *       inputCount: 4,
 *       outputCount: 3,
 *       duplicatesRemoved: 1,
 *       keyFields: ["id"]
 *     }
 *   }
 *
 * @example
 * // Composite key deduplication
 * Input: [
 *   { "email": "alice@example.com", "phone": "555-0001" },
 *   { "email": "alice@example.com", "phone": "555-0002" },  // different phone
 *   { "email": "alice@example.com", "phone": "555-0001" }   // exact duplicate
 * ]
 * KeyFields: ["email", "phone"]
 *
 * Output: {
 *   data: [
 *     { "email": "alice@example.com", "phone": "555-0001" },
 *     { "email": "alice@example.com", "phone": "555-0002" }
 *   ],
 *   duplicatesRemoved: 1
 * }
 *
 * @edgecases
 * - Empty input array: Returns empty array, duplicatesRemoved = 0
 * - No duplicates: Returns all records unchanged, duplicatesRemoved = 0
 * - All duplicates: Returns single record (first occurrence), duplicatesRemoved = n-1
 * - Missing key field: Treated as empty string in composite key
 * - Null/undefined key values: Coerced to empty string
 * - Hash collisions: Extremely rare with deterministic hash function, would incorrectly mark as duplicate
 *
 * @algorithm
 * Uses Set-based deduplication with O(n) average time complexity.
 * Hash function provides deterministic string hashing (same input → same hash).
 * Set ensures O(1) average lookup time for duplicate detection.
 *
 * @complexity
 * - Time: O(n) average case where n is number of input records
 * - Space: O(k) where k is number of unique records (for Set storage)
 *
 * @sideeffects
 * None. Pure function - no mutations, no I/O.
 *
 * @see 02_normalization - For standardizing data before deduplication
 * @see 04_transformation - For enriching deduplicated records
 */
export function run(
  input: DataArray,
  ctx: RunContext,
  keyFields: string[] = ["id"],
): OperationResult {
  const seen = new Set<string>();
  const deduped: RecordMap[] = [];
  let duplicateCount = 0;

  for (const record of input) {
    const key = keyFields.map((field) => String(record[field] ?? "")).join(
      "|",
    );
    const recordHash = hash(key);

    if (!seen.has(recordHash)) {
      seen.add(recordHash);
      deduped.push(record);
    } else {
      duplicateCount++;
    }
  }

  return {
    data: deduped,
    report: {
      operation: "deduplication",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: deduped.length,
      duplicatesRemoved: duplicateCount,
      keyFields,
    },
  };
}
