import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

export function run(
  input: DataArray,
  ctx: RunContext,
  groupBy?: string,
): OperationResult {
  const groups = new Map<string, RecordMap[]>();

  for (const record of input) {
    const key = groupBy ? String(record[groupBy] ?? "_ungrouped") : "_all";
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(record);
  }

  const aggregated: RecordMap[] = [];

  for (const [key, records] of groups.entries()) {
    aggregated.push({
      groupKey: key,
      count: records.length,
      records: records.length <= 5 ? records : records.slice(0, 5),
      totalRecords: records.length,
    });
  }

  return {
    data: aggregated,
    report: {
      operation: "aggregation_window",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: aggregated.length,
      groupCount: groups.size,
      groupBy: groupBy ?? "none",
    },
  };
}
