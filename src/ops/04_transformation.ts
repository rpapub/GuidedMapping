import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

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
