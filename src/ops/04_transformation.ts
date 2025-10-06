import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

/**
 * @operation 04_transformation
 * @category Data Enrichment
 * @description Derives new fields from existing data and adds processing metadata to enable data lineage tracking
 *
 * @purpose
 * - Compute derived/calculated fields from multiple source fields (e.g., fullName from FirstName + LastName)
 * - Extract components from composite fields (e.g., domain from email address)
 * - Add processing lineage metadata for observability (processedAt timestamp, processSeed)
 * - Enrich records with contextual information without modifying original fields
 *
 * @input
 * - DataArray: Array of records with arbitrary schema (no validation required)
 * - RunContext: Execution context containing timestamp (ctx.now) and seed (ctx.seed)
 *
 * @output
 * - data: Input records enriched with derived fields and metadata
 * - report: Transformation summary including operation name, seed, counts, and list of derived fields
 *
 * @rules
 * 1. If both FirstName and LastName fields exist → create fullName as "FirstName LastName"
 * 2. If only name field exists (no FirstName/LastName) → copy to fullName
 * 3. If email field exists and is string → extract domain (text after @)
 * 4. Always add processedAt field with ISO timestamp from ctx.now
 * 5. Always add processSeed field with seed from ctx.seed
 * 6. All transformations are non-destructive (original fields preserved)
 *
 * @example
 * Input record:
 *   {
 *     "FirstName": "Jane",
 *     "LastName": "Doe",
 *     "email": "jane.doe@acme.com",
 *     "id": "001"
 *   }
 *
 * Output record:
 *   {
 *     "FirstName": "Jane",
 *     "LastName": "Doe",
 *     "email": "jane.doe@acme.com",
 *     "id": "001",
 *     "fullName": "Jane Doe",
 *     "domain": "acme.com",
 *     "processedAt": "2025-10-05T21:54:09.203Z",
 *     "processSeed": "GuidedMapping-default"
 *   }
 *
 * @edgecases
 * - Missing FirstName or LastName: fullName field not created
 * - Missing both FirstName/LastName but has name field: fullName = name
 * - Email without @ character: domain field not created
 * - Nested email (e.g., from.address): not processed (only top-level email field)
 * - Email as non-string type: domain field not created
 * - Empty/null email: domain field not created
 */
export function run(input: DataArray, ctx: RunContext): OperationResult {
  const transformed = input.map((record) => enrichRecord(record, ctx));

  return {
    data: transformed,
    report: {
      operation: "transformation",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: transformed.length,
      derivedFields: ["fullName", "domain", "processedAt"],
    },
  };
}

function enrichRecord(record: RecordMap, ctx: RunContext): RecordMap {
  const enriched: RecordMap = { ...record };

  if (record.FirstName && record.LastName) {
    enriched.fullName = `${record.FirstName} ${record.LastName}`;
  } else if (record.name) {
    enriched.fullName = record.name;
  }

  if (record.email && typeof record.email === "string") {
    const parts = record.email.split("@");
    if (parts.length === 2) {
      enriched.domain = parts[1];
    }
  }

  enriched.processedAt = ctx.now;
  enriched.processSeed = ctx.seed;

  return enriched;
}
