import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, LineageEntry } from "../common/types.ts";

const lineageTracker: LineageEntry[] = [];

export function run(
  input: DataArray,
  ctx: RunContext,
  operationName: string,
  metadata: Record<string, unknown> = {},
): OperationResult {
  const entry: LineageEntry = {
    operation: operationName,
    timestamp: ctx.now,
    inputCount: input.length,
    outputCount: input.length,
    duration: 0,
    metadata: { ...metadata, seed: ctx.seed, domain: ctx.domain },
  };

  lineageTracker.push(entry);

  return {
    data: input,
    report: {
      operation: "lineage_observability",
      seed: ctx.seed,
      totalOperations: lineageTracker.length,
      currentOperation: operationName,
      lineage: lineageTracker,
    },
  };
}

export function getLineage(): LineageEntry[] {
  return [...lineageTracker];
}

export function clearLineage(): void {
  lineageTracker.length = 0;
}
