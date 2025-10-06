import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult } from "../common/types.ts";
import { validateAgainstSchema } from "../common/schema.ts";

/**
 * @operation 01_validation
 * @category Data Quality
 * @description Validates input records against a JSON Schema and reports validation errors
 *
 * @purpose
 * - Ensure data conforms to expected schema before processing
 * - Identify invalid records early in the pipeline to prevent downstream errors
 * - Generate detailed validation error reports for troubleshooting
 * - Support optional schema validation (pass-through when no schema provided)
 *
 * @input
 * - input: DataArray (array of records to validate)
 * - ctx: RunContext (execution context with seed and timestamp)
 * - schemaPath: string (optional path to JSON Schema file, e.g., "schemas/contact.json")
 *
 * @output
 * - data: Original input records (unchanged, always passed through)
 * - report: Validation summary including validCount, errorCount, and up to 10 error messages
 *
 * @rules
 * 1. If schemaPath is provided → validate all records against the schema
 * 2. If schemaPath is omitted → skip validation, mark all records as valid
 * 3. Validation errors include field path and error message
 * 4. Only first 10 errors are included in report (to avoid excessive output)
 * 5. Data is always passed through unchanged (validation does not filter records)
 *
 * @example
 * // With schema validation
 * Input: [{ "id": "001", "email": "invalid-email" }]
 * Schema: { "properties": { "email": { "format": "email" } } }
 * Output: {
 *   data: [{ "id": "001", "email": "invalid-email" }],  // unchanged
 *   report: {
 *     operation: "validation",
 *     validCount: 0,
 *     errorCount: 1,
 *     errors: ["email: must match format 'email'"]
 *   }
 * }
 *
 * @example
 * // Without schema (pass-through)
 * Input: [{ "id": "001", "name": "Test" }]
 * Output: {
 *   data: [{ "id": "001", "name": "Test" }],
 *   report: {
 *     operation: "validation",
 *     validCount: 1,
 *     errorCount: 0,
 *     errors: []
 *   }
 * }
 *
 * @edgecases
 * - No schema provided: All records marked as valid (validCount = inputCount)
 * - Schema file not found: Validation fails, errorCount > 0
 * - Empty input array: validCount = 0, errorCount = 0
 * - More than 10 errors: Only first 10 errors reported
 * - Invalid JSON Schema: Validation may fail with schema parsing error
 *
 * @sideeffects
 * Reads schema file from disk if schemaPath is provided. Otherwise, pure function.
 *
 * @see 02_normalization - For cleaning/standardizing data after validation
 */
export async function run(
  input: DataArray,
  ctx: RunContext,
  schemaPath?: string,
): Promise<OperationResult> {
  let validCount = input.length;
  const errors: string[] = [];

  if (schemaPath) {
    const report = await validateAgainstSchema(input, schemaPath);
    validCount = report.valid ? input.length : 0;
    errors.push(...report.errors.map((e) => `${e.path}: ${e.message}`));
  }

  return {
    data: input,
    report: {
      operation: "validation",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: input.length,
      validCount,
      errorCount: errors.length,
      errors: errors.slice(0, 10),
    },
  };
}
