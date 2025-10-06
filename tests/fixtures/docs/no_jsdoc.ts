import { RunContext } from "../../../src/common/ctx.ts";
import { DataArray, OperationResult } from "../../../src/common/types.ts";

// This file has no JSDoc comment
export function run(input: DataArray, ctx: RunContext): OperationResult {
  return {
    data: input,
    report: {
      operation: "no_docs",
      seed: ctx.seed,
    },
  };
}
