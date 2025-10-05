import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

export function run(
  primary: DataArray,
  secondary: DataArray,
  ctx: RunContext,
  joinKey = "id",
  secondaryKey = "id",
): OperationResult {
  const secondaryMap = new Map<string, RecordMap>();

  for (const record of secondary) {
    const key = String(record[secondaryKey] ?? "");
    secondaryMap.set(key, record);
  }

  const joined = primary.map((record) => {
    const key = String(record[joinKey] ?? "");
    const match = secondaryMap.get(key);

    if (match) {
      return { ...record, ...match, _joined: true };
    }
    return { ...record, _joined: false };
  });

  const matchCount = joined.filter((r) => r._joined === true).length;

  return {
    data: joined,
    report: {
      operation: "join_merge",
      seed: ctx.seed,
      primaryCount: primary.length,
      secondaryCount: secondary.length,
      outputCount: joined.length,
      matchCount,
      joinKey,
      secondaryKey,
    },
  };
}
