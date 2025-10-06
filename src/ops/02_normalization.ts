import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

/**
 * @operation 02_normalization
 * @category Data Quality
 * @description Standardizes field names and formats to ensure consistent data representation across different source systems
 *
 * @purpose
 * - Unify field naming conventions (e.g., "Id" vs "id", "Name" vs "name")
 * - Clean string values by trimming whitespace
 * - Standardize email addresses to lowercase for case-insensitive matching
 * - Prepare data for downstream operations that expect consistent field names
 *
 * @input
 * - input: DataArray (array of records with potentially inconsistent field names)
 * - ctx: RunContext (execution context with seed and timestamp)
 *
 * @output
 * - data: Normalized records with standardized field names (id, name, email)
 * - report: Normalization summary including fieldsNormalized list
 *
 * @rules
 * 1. If "Id" or "id" exists → normalize to lowercase "id"
 * 2. If "Name" or "name" exists → normalize to lowercase "name" and trim whitespace
 * 3. If "Email" or "email" exists → normalize to lowercase "email", convert value to lowercase, trim whitespace
 * 4. Other fields are preserved unchanged
 * 5. Normalized fields are added/updated in-place (original field names may remain)
 *
 * @example
 * Input record:
 *   {
 *     "Id": "SF-001",
 *     "Name": "  Acme Corporation  ",
 *     "Email": "  CONTACT@ACME.COM  "
 *   }
 *
 * Output record:
 *   {
 *     "Id": "SF-001",
 *     "Name": "  Acme Corporation  ",
 *     "Email": "  CONTACT@ACME.COM  ",
 *     "id": "SF-001",
 *     "name": "Acme Corporation",
 *     "email": "contact@acme.com"
 *   }
 *
 * @edgecases
 * - Missing id/name/email fields: Normalized fields not created
 * - Null or undefined values: Converted to empty string before processing
 * - Non-string values: Coerced to string via String() before normalization
 * - Already normalized fields: Normalized again (idempotent operation)
 * - Empty strings after trimming: Preserved as empty strings
 *
 * @complexity
 * - Time: O(n) where n is number of records
 * - Space: O(n) for output array (each record is shallow-copied)
 *
 * @sideeffects
 * None. Pure function - no mutations, no I/O.
 *
 * @see 01_validation - For schema validation before normalization
 * @see 03_deduplication - For removing duplicates after normalization
 */
export function run(input: DataArray, ctx: RunContext): OperationResult {
  const normalized = input.map((record) => normalizeRecord(record));

  return {
    data: normalized,
    report: {
      operation: "normalization",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: normalized.length,
      fieldsNormalized: ["id", "name", "email"],
    },
  };
}

function normalizeRecord(record: RecordMap): RecordMap {
  const normalized: RecordMap = { ...record };

  if (record.Id || record.id) {
    normalized.id = record.Id ?? record.id;
  }

  if (record.Name || record.name) {
    normalized.name = String(record.Name ?? record.name ?? "").trim();
  }

  if (record.Email || record.email) {
    normalized.email = String(record.Email ?? record.email ?? "").toLowerCase()
      .trim();
  }

  return normalized;
}
