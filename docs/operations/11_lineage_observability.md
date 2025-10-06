# 11_lineage_observability

**Category:** Data Observability

## Description

Tracks data lineage and operation metadata across pipeline execution for observability and debugging

## Purpose

- Record execution history of all operations in the pipeline
- Enable traceability of data transformations for auditing and debugging
- Collect metadata about each operation (timestamp, counts, duration, custom data)
- Support data governance and compliance requirements

## Input

- input: DataArray (array of records to track)
- ctx: RunContext (execution context with timestamp and domain)
- operationName: string - Name of the operation being tracked
- metadata: Record<string, unknown> (optional) - Additional custom metadata to record

## Output

- data: Original input data (unchanged, passed through)
- report: Lineage summary including totalOperations, currentOperation, and full lineage history

## Transformation Rules

1. Create lineage entry with operation name, timestamp, counts, and metadata
2. Append entry to global lineageTracker array (stateful tracking)
3. Include seed and domain from RunContext in metadata
4. Duration field initialized to 0 (can be updated by caller)
5. Input data is passed through unchanged (tracking is side effect only)
6. Lineage persists across multiple operation calls within same process

## Examples

### Example 1

```typescript
// First operation tracked
Input: [{ "id": "001" }, { "id": "002" }]
OperationName: "validation"
Metadata: { "schemaVersion": "1.0" }

Result: {
  data: [{ "id": "001" }, { "id": "002" }],
  report: {
    operation: "lineage_observability",
    totalOperations: 1,
    currentOperation: "validation",
    lineage: [
      {
        operation: "validation",
        timestamp: "2025-10-06T10:00:00Z",
        inputCount: 2,
        outputCount: 2,
        duration: 0,
        metadata: {
          schemaVersion: "1.0",
          seed: "GuidedMapping-001",
          domain: "example"
        }
      }
    ]
  }
}
```

### Example 2

```typescript
// Multiple operations tracked
// After calling run() three times with different operationNames:
Report.lineage: [
  { operation: "validation", timestamp: "...", ... },
  { operation: "normalization", timestamp: "...", ... },
  { operation: "transformation", timestamp: "...", ... }
]
Report.totalOperations: 3
```

## Edge Cases

- Empty input array: inputCount = 0, outputCount = 0, lineage still recorded
- Empty metadata object: Only seed and domain included in metadata
- Multiple calls in same process: Lineage accumulates (stateful)
- Process restart: Lineage resets (not persisted between runs)
- Concurrent calls: Race condition possible (not thread-safe)

---

*Generated from: `src/ops/11_lineage_observability.ts`*
