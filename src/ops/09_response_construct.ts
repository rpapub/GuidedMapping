import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, RecordMap } from "../common/types.ts";

export function run(
  input: DataArray,
  ctx: RunContext,
  template?: Record<string, string>,
): OperationResult {
  const response = constructResponse(input, ctx, template);

  return {
    data: response,
    report: {
      operation: "response_construct",
      seed: ctx.seed,
      inputCount: input.length,
      outputCount: response.length,
      template: template ?? "default",
    },
  };
}

function constructResponse(
  input: DataArray,
  ctx: RunContext,
  template?: Record<string, string>,
): DataArray {
  if (!template) {
    return input.map((record) => ({
      data: record,
      metadata: {
        processedAt: ctx.now,
        domain: ctx.domain,
        seed: ctx.seed,
      },
    }));
  }

  return input.map((record) => {
    const constructed: RecordMap = {};
    for (const [targetKey, sourceKey] of Object.entries(template)) {
      constructed[targetKey] = record[sourceKey];
    }
    return {
      ...constructed,
      _metadata: { processedAt: ctx.now, domain: ctx.domain },
    };
  });
}
