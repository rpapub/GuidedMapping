import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult } from "../common/types.ts";
import { validateAgainstSchema } from "../common/schema.ts";

export async function run(
  input: DataArray,
  ctx: RunContext,
  schemaPath?: string,
): Promise<OperationResult> {
  let validCount = input.length;
  const errors: string[] = [];

  if (schemaPath) {
    const report = await validateAgainstSchema(input, schemaPath);
    validCount = report.valid ? input.length : 0;
    errors.push(...report.errors.map((e) => `${e.path}: ${e.message}`));
  }

  return {
    data: input,
    report: {
      operation: "validation",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: input.length,
      validCount,
      errorCount: errors.length,
      errors: errors.slice(0, 10),
    },
  };
}
