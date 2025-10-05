import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";
import { stableSort } from "../common/util.ts";

export function run(
  input: DataArray,
  ctx: RunContext,
  filterFn?: (record: RecordMap) => boolean,
  sortKey?: string,
): OperationResult {
  let result = [...input];

  if (filterFn) {
    result = result.filter(filterFn);
  }

  if (sortKey) {
    result = stableSort(result, (a, b) => {
      const aVal = String(a[sortKey] ?? "");
      const bVal = String(b[sortKey] ?? "");
      return aVal.localeCompare(bVal);
    });
  }

  return {
    data: result,
    report: {
      operation: "filter_sort",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: result.length,
      filteredOut: input.length - result.length,
      sortKey: sortKey ?? "none",
    },
  };
}
