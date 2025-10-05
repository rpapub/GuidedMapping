import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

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
