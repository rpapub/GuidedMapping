import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

/**
 * @operation 09_response_construct
 * @category Data Delivery
 * @description Constructs API-ready response objects with metadata and optional field mapping based on templates
 *
 * @purpose
 * - Format processed data for external API responses
 * - Add metadata (timestamp, domain, seed) for traceability
 * - Support field name mapping via templates (e.g., internal → external field names)
 * - Separate data from metadata for clean API structure
 *
 * @input
 * - input: DataArray (array of processed records ready for delivery)
 * - ctx: RunContext (execution context with metadata to include)
 * - template: Record<string, string> (optional) - Field mapping from source to target names
 *
 * @output
 * - data: Array of response objects with data and metadata sections
 * - report: Response construction summary including template used
 *
 * @rules
 * 1. If no template provided → wrap each record in default structure with data + metadata
 * 2. If template provided → map fields according to template (targetKey: sourceKey)
 * 3. Default metadata includes: processedAt, domain, seed
 * 4. Template-based responses use _metadata field instead of metadata
 * 5. Missing source fields in template mapping → undefined in output
 * 6. All records are included in output (no filtering)
 *
 * @example
 * // Default response (no template)
 * Input: [
 *   { "id": "001", "name": "Alice", "status": "active" }
 * ]
 * Template: undefined
 *
 * Output: {
 *   data: [
 *     {
 *       "data": { "id": "001", "name": "Alice", "status": "active" },
 *       "metadata": {
 *         "processedAt": "2025-10-06T10:00:00Z",
 *         "domain": "example",
 *         "seed": "GuidedMapping-001"
 *       }
 *     }
 *   ]
 * }
 *
 * @example
 * // Template-based field mapping
 * Input: [
 *   { "internalId": "001", "userName": "alice", "accountStatus": "active" }
 * ]
 * Template: {
 *   "id": "internalId",
 *   "name": "userName",
 *   "status": "accountStatus"
 * }
 *
 * Output: {
 *   data: [
 *     {
 *       "id": "001",
 *       "name": "alice",
 *       "status": "active",
 *       "_metadata": {
 *         "processedAt": "2025-10-06T10:00:00Z",
 *         "domain": "example"
 *       }
 *     }
 *   ]
 * }
 *
 * @example
 * // Missing source fields
 * Input: [{ "id": "001", "name": "Alice" }]
 * Template: { "id": "id", "email": "emailAddress" }  // emailAddress doesn't exist
 *
 * Output: {
 *   id: "001",
 *   email: undefined,  // missing field
 *   _metadata: { ... }
 * }
 *
 * @edgecases
 * - Empty input array: Returns empty array
 * - Empty template object: All fields undefined except _metadata
 * - Source field missing in record: Target field set to undefined
 * - Template with duplicate target keys: Last mapping wins
 * - Null/undefined source values: Preserved in output
 * - Complex nested objects: Shallow copy only (nested objects not deep-cloned)
 *
 * @complexity
 * - Time: O(n * m) where n is records, m is template fields
 * - Space: O(n) for output array
 *
 * @sideeffects
 * None. Pure function - no mutations, no I/O.
 *
 * @see 08_redaction - For redacting sensitive data before response construction
 * @see 10_persistence - For persisting response data
 */
export function run(
  input: DataArray,
  ctx: RunContext,
  template?: Record<string, string>,
): OperationResult {
  const response = constructResponse(input, ctx, template);

  return {
    data: response,
    report: {
      operation: "response_construct",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: response.length,
      template: template ?? "default",
    },
  };
}

function constructResponse(
  input: DataArray,
  ctx: RunContext,
  template?: Record<string, string>,
): DataArray {
  if (!template) {
    return input.map((record) => ({
      data: record,
      metadata: {
        processedAt: ctx.now,
        domain: ctx.domain,
        seed: ctx.seed,
      },
    }));
  }

  return input.map((record) => {
    const constructed: RecordMap = {};
    for (const [targetKey, sourceKey] of Object.entries(template)) {
      constructed[targetKey] = record[sourceKey];
    }
    return {
      ...constructed,
      _metadata: { processedAt: ctx.now, domain: ctx.domain },
    };
  });
}
