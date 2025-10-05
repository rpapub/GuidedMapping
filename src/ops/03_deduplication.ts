import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";
import { hash } from "../common/util.ts";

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
