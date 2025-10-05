import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult } from "../common/types.ts";
import { writeJSON } from "../common/io.ts";

export async function run(
  input: DataArray,
  ctx: RunContext,
  outputName = "persisted_data",
): Promise<OperationResult> {
  await writeJSON(ctx, "10_persistence", outputName, input);

  return {
    data: input,
    report: {
      operation: "persistence",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: input.length,
      outputPath: `${ctx.outDir}/10_persistence/${outputName}.json`,
      timestamp: ctx.now,
    },
  };
}
