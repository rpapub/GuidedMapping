# 10_persistence

**Category:** Data Delivery

## Description

Writes processed data to JSON files in the operation's output directory for durable storage

## Purpose

- Save processed data to disk for future reference and auditing
- Enable data recovery and replay capabilities
- Provide durable storage for intermediate pipeline results
- Support configurable output filenames for organized storage

## Input

- input: DataArray (array of processed records to persist)
- ctx: RunContext (execution context with output directory path)
- outputName: string (optional, defaults to "persisted_data") - Filename without extension

## Output

- data: Original input data (unchanged, passed through)
- report: Persistence summary including output path and timestamp

## Transformation Rules

1. Write input data to JSON file in operation-specific output directory
2. Output path format: {ctx.outDir}/10_persistence/{outputName}.json
3. Create output directory if it doesn't exist
4. Overwrite existing file if present
5. Data is serialized to pretty-printed JSON with 2-space indentation
6. Input data is passed through unchanged (persistence is side effect only)

## Examples

### Example 1

```typescript
// Default output name
Input: [
  { "id": "001", "name": "Alice", "processed": true },
  { "id": "002", "name": "Bob", "processed": true }
]
OutputName: undefined (uses default)

Result:
  - File written: out/runs/2025-10-06T10-00-00Z/10_persistence/persisted_data.json
  - Output: {
      data: [...],  // same as input
      report: {
        operation: "persistence",
        inputCount: 2,
        outputCount: 2,
        outputPath: "out/runs/2025-10-06T10-00-00Z/10_persistence/persisted_data.json",
        timestamp: "2025-10-06T10:00:00Z"
      }
    }
```

### Example 2

```typescript
// Custom output name
Input: [{ "id": "001" }]
OutputName: "final_customers"

Result:
  - File written: out/runs/.../10_persistence/final_customers.json
  - Report.outputPath: "out/runs/.../10_persistence/final_customers.json"
```

## Edge Cases

- Empty input array: Writes empty array to file
- Output directory doesn't exist: Created automatically
- File already exists: Overwritten without warning
- Invalid filename characters: May cause write error (e.g., path separators)
- Disk full: Write operation fails with error
- Permission denied: Write operation fails with error
- Very large datasets: May cause memory/performance issues during serialization

---

*Generated from: `src/ops/10_persistence.ts`*
