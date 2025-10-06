import { RunContext } from "../common/ctx.ts";
import { DataArray, OperationResult, LineageEntry } from "../common/types.ts";

const lineageTracker: LineageEntry[] = [];

/**
 * @operation 11_lineage_observability
 * @category Data Observability
 * @description Tracks data lineage and operation metadata across pipeline execution for observability and debugging
 *
 * @purpose
 * - Record execution history of all operations in the pipeline
 * - Enable traceability of data transformations for auditing and debugging
 * - Collect metadata about each operation (timestamp, counts, duration, custom data)
 * - Support data governance and compliance requirements
 *
 * @input
 * - input: DataArray (array of records to track)
 * - ctx: RunContext (execution context with timestamp and domain)
 * - operationName: string - Name of the operation being tracked
 * - metadata: Record<string, unknown> (optional) - Additional custom metadata to record
 *
 * @output
 * - data: Original input data (unchanged, passed through)
 * - report: Lineage summary including totalOperations, currentOperation, and full lineage history
 *
 * @rules
 * 1. Create lineage entry with operation name, timestamp, counts, and metadata
 * 2. Append entry to global lineageTracker array (stateful tracking)
 * 3. Include seed and domain from RunContext in metadata
 * 4. Duration field initialized to 0 (can be updated by caller)
 * 5. Input data is passed through unchanged (tracking is side effect only)
 * 6. Lineage persists across multiple operation calls within same process
 *
 * @example
 * // First operation tracked
 * Input: [{ "id": "001" }, { "id": "002" }]
 * OperationName: "validation"
 * Metadata: { "schemaVersion": "1.0" }
 *
 * Result: {
 *   data: [{ "id": "001" }, { "id": "002" }],
 *   report: {
 *     operation: "lineage_observability",
 *     totalOperations: 1,
 *     currentOperation: "validation",
 *     lineage: [
 *       {
 *         operation: "validation",
 *         timestamp: "2025-10-06T10:00:00Z",
 *         inputCount: 2,
 *         outputCount: 2,
 *         duration: 0,
 *         metadata: {
 *           schemaVersion: "1.0",
 *           seed: "GuidedMapping-001",
 *           domain: "example"
 *         }
 *       }
 *     ]
 *   }
 * }
 *
 * @example
 * // Multiple operations tracked
 * // After calling run() three times with different operationNames:
 * Report.lineage: [
 *   { operation: "validation", timestamp: "...", ... },
 *   { operation: "normalization", timestamp: "...", ... },
 *   { operation: "transformation", timestamp: "...", ... }
 * ]
 * Report.totalOperations: 3
 *
 * @edgecases
 * - Empty input array: inputCount = 0, outputCount = 0, lineage still recorded
 * - Empty metadata object: Only seed and domain included in metadata
 * - Multiple calls in same process: Lineage accumulates (stateful)
 * - Process restart: Lineage resets (not persisted between runs)
 * - Concurrent calls: Race condition possible (not thread-safe)
 *
 * @complexity
 * - Time: O(1) for appending to lineage array
 * - Space: O(n) where n is number of operations tracked (lineage array grows)
 *
 * @sideeffects
 * Mutates global lineageTracker array (stateful operation).
 * Lineage persists for lifetime of process.
 *
 * @security
 * Lineage may contain sensitive metadata. Ensure proper access controls when exposing lineage data.
 *
 * @see getLineage() - Export function to retrieve full lineage history
 * @see clearLineage() - Export function to reset lineage tracker
 * @see 10_persistence - For persisting lineage data to disk
 */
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
