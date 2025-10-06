# GuidedMapping Operation Visualizations

Auto-generated visualizations showing input/output transformations for each operation.

**Last generated:** 2025-10-06T11:39:57.083Z

---

## Available Visualizations

### [01_validation](./01_validation/input-output.md)

- **[Input → Output Comparison](./01_validation/input-output.md)** - Sample record transformation

### [02_normalization](./02_normalization/input-output.md)

- **[Input → Output Comparison](./02_normalization/input-output.md)** - Sample record transformation

### [03_deduplication](./03_deduplication/input-output.md)

- **[Input → Output Comparison](./03_deduplication/input-output.md)** - Sample record transformation

### [04_transformation](./04_transformation/input-output.md)

- **[Input → Output Comparison](./04_transformation/input-output.md)** - Sample record transformation

### [06_filter_sort](./06_filter_sort/input-output.md)

- **[Input → Output Comparison](./06_filter_sort/input-output.md)** - Sample record transformation

### [07_aggregation](./07_aggregation/input-output.md)

- **[Input → Output Comparison](./07_aggregation/input-output.md)** - Sample record transformation

### [08_redaction](./08_redaction/input-output.md)

- **[Input → Output Comparison](./08_redaction/input-output.md)** - Sample record transformation

### [09_response](./09_response/input-output.md)

- **[Input → Output Comparison](./09_response/input-output.md)** - Sample record transformation

### [10_persistence](./10_persistence/input-output.md)

- **[Input → Output Comparison](./10_persistence/input-output.md)** - Sample record transformation

### [11_lineage](./11_lineage/input-output.md)

- **[Input → Output Comparison](./11_lineage/input-output.md)** - Sample record transformation

---

## How to Generate

Run pipeline with visualization flag:

```bash
deno task salesforce --generate-viz
# or
deno run -A src/runners/run_pipeline.ts salesforce --generate-viz
```

---

*See [Pipeline Architecture](../pipeline-architecture.md) for complete pipeline overview*
