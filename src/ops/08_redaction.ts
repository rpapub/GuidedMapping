import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";
import { maskString } from "../common/util.ts";

export function run(
  input: DataArray,
  ctx: RunContext,
  sensitiveFields: string[] = ["email", "Email"],
): OperationResult {
  const redacted = input.map((record) => redactRecord(record, sensitiveFields));

  return {
    data: redacted,
    report: {
      operation: "redaction",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: redacted.length,
      sensitiveFields,
    },
  };
}

function redactRecord(
  record: RecordMap,
  sensitiveFields: string[],
): RecordMap {
  const redacted: RecordMap = { ...record };

  for (const field of sensitiveFields) {
    if (record[field] && typeof record[field] === "string") {
      redacted[field] = maskString(String(record[field]));
    }
  }

  return redacted;
}
