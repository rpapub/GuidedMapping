# Visual Documentation Standards

Comprehensive guidelines for creating educational diagrams and visualizations in GuidedMapping operation documentation.

---

## Purpose

Visual diagrams enhance understanding of data transformations by:
- Showing data flow through operations step-by-step
- Illustrating before/after states clearly
- Making complex logic easier to grasp
- Supporting different learning styles (visual learners)
- Following industry standards from textbooks and research

---

## Diagram Selection Matrix

Choose diagram types based on operation characteristics:

| Operation Type | Primary Diagram | Secondary Diagram | Example Operations |
|----------------|-----------------|-------------------|-------------------|
| Decision Logic | Mermaid Flowchart | ASCII Decision Tree | 01_validation |
| Data Transformation | Before/After Table | Field Derivation Diagram | 02_normalization, 04_transformation |
| Filtering/Selection | Marble Timeline | Predicate Flowchart | 06_filter_sort |
| Matching/Deduplication | Hash Table Diagram | Box Flow Diagram | 03_deduplication |
| Combining Datasets | Venn/Relational Diagram | Mermaid Graph | 05_join_merge |
| Grouping/Aggregation | Grouping Visualization | Summary Table | 07_aggregation_window |
| Security/Masking | Before/After Comparison | Redaction Pattern | 08_redaction |
| State Transition | State Diagram | Timeline | 10_persistence |
| Data Lineage | DAG (Directed Graph) | Provenance Tree | 11_lineage_observability |

---

## Mermaid Diagrams

### When to Use

- ✅ High-level pipeline overviews
- ✅ Control flow and decision logic
- ✅ State transitions
- ✅ Entity relationships
- ✅ Graph-based data structures

### Advantages

- GitHub/GitLab render natively (no external tools)
- Clean, professional appearance
- Version control friendly (text-based)
- Interactive in some viewers

### Flowchart Example

```mermaid
flowchart TD
    A["Input: [1,2,3,4,5]"] --> B{Filter: odd?}
    B -->|Yes| C["Keep: [1,3,5]"]
    B -->|No| D["Discard: [2,4]"]
    C --> E[Map: multiply by 2]
    E --> F["Output: [2,6,10]"]

    style A fill:#e1f5ff
    style F fill:#e7f9e7
    style D fill:#ffe1e1
```

**Code:**
````markdown
```mermaid
flowchart TD
    A["Input: [1,2,3,4,5]"] --> B{Filter: odd?}
    B -->|Yes| C["Keep: [1,3,5]"]
    B -->|No| D["Discard: [2,4]"]
    C --> E[Map: multiply by 2]
    E --> F["Output: [2,6,10]"]

    style A fill:#e1f5ff
    style F fill:#e7f9e7
    style D fill:#ffe1e1
```
````

### State Diagram Example

```mermaid
stateDiagram-v2
    [*] --> Raw
    Raw --> Validated: Schema Check (pass)
    Raw --> Invalid: Schema Check (fail)
    Validated --> Normalized: Field Mapping
    Normalized --> Deduplicated: Hash Match
    Deduplicated --> [*]
    Invalid --> [*]
```

### Graph Example (Join/Merge)

```mermaid
graph LR
    A[(Primary Dataset<br/>3 records)] -->|joinKey: id| M{Left Join}
    B[(Secondary Dataset<br/>2 records)] -->|secondaryKey: customerId| M
    M -->|matched: 2| C[(Output<br/>3 records)]
    M -.->|unmatched: 1| D[_joined: false]

    style A fill:#e1f5ff
    style B fill:#fff4e1
    style C fill:#e7f9e7
```

---

## ASCII/Unicode Diagrams

### When to Use

- ✅ Step-by-step transformations
- ✅ Data structure layouts
- ✅ Timeline representations
- ✅ Terminal/plain text contexts
- ✅ Detailed box-and-arrow flows

### Advantages

- Works everywhere (terminal, email, plain text)
- No rendering dependencies
- Fine-grained control over layout
- Excellent for showing data structures

### Box Flow Diagram Template

```
┌──────────────────────────┐
│ Input: Description       │
│ [data sample]            │
└────────┬─────────────────┘
         │ Operation/Rule
         ▼
┌──────────────────────────┐
│ Intermediate State       │
│ [transformed data]       │
└────────┬─────────────────┘
         │ Next Step
         ▼
┌──────────────────────────┐
│ Output: Result           │
│ [final data]             │
└──────────────────────────┘
```

**Box Drawing Characters:**
```
┌─┬┐  Top corners and horizontal
│ ││  Vertical and spaces
├─┼┤  Middle connectors
└─┴┘  Bottom corners
─ │   Lines
▲▼◄►  Arrows
```

### Hash Table Diagram (Deduplication)

```
┌──────────────────────────────────┐
│ Input: 4 records                 │
│ [001:Alice, 002:Bob,             │
│  001:Alice*, 003:Charlie]        │
└──────────┬───────────────────────┘
           │ Generate hash for keyField="id"
           ▼
┌──────────────────────────────────┐
│ Hash Table (seen)                │
│ ┌─────────┬──────────┬─────────┐ │
│ │ Key     │ Index    │ Status  │ │
│ ├─────────┼──────────┼─────────┤ │
│ │ "001"   │ 0        │ ✓ KEEP  │ │
│ │ "002"   │ 1        │ ✓ KEEP  │ │
│ │ "001"   │ 2        │ ✗ DUP   │ │
│ │ "003"   │ 3        │ ✓ KEEP  │ │
│ └─────────┴──────────┴─────────┘ │
└──────────┬───────────────────────┘
           │ Keep first occurrences only
           ▼
┌──────────────────────────────────┐
│ Output: 3 records                │
│ [001:Alice, 002:Bob, 003:Charlie]│
│ duplicatesRemoved: 1             │
└──────────────────────────────────┘
```

---

## Marble Diagrams

### When to Use

- ✅ Filter/map/reduce operations
- ✅ Stream processing
- ✅ Temporal data flow
- ✅ Showing which elements pass/fail

### Inspiration

Based on reactive programming standards (RxJS, Reactor). See [RxMarbles.com](https://rxmarbles.com/).

### Filter Example

```
Input:    ──1──2──3──4──5──>
             │  │  │  │  │
Predicate:   ✓  ✗  ✓  ✗  ✓   (n % 2 === 1)
             │     │     │
Output:   ──1────3────5──>
```

### Map Example

```
Input:    ──1────2────3──>
             │    │    │
Transform:   ×2   ×2   ×2
             │    │    │
             ▼    ▼    ▼
Output:   ──2────4────6──>
```

### Filter + Sort Example

```
Input:       ──C(I)──A(A)──B(A)──D(I)──>
                │      │      │      │
Filter:         ✗      ✓      ✓      ✗    (status === "active")
                       │      │
Sort by name:          │      │
                       ▼      ▼
Output:      ─────────A─────B────>
```

**Legend:**
- `──>` = Timeline/data flow
- `✓` = Passes filter/condition
- `✗` = Fails filter/discarded
- `(A)` = Attribute annotation (e.g., status: active)

---

## Before/After Comparison Tables

### When to Use

- ✅ Field transformations
- ✅ Normalization operations
- ✅ Redaction/masking
- ✅ Data enrichment

### Template

```
Input Record:
┌────────────┬─────────────────┬──────────────┐
│ Field      │ Value           │ Type         │
├────────────┼─────────────────┼──────────────┤
│ firstName  │ "Jane"          │ string       │
│ lastName   │ "Doe"           │ string       │
│ email      │ "jane@ex.com"   │ string       │
└────────────┴─────────────────┴──────────────┘
                      │
                      ▼ Transformation Rules Applied
                      │
Output Record:
┌────────────┬─────────────────┬──────────────────────┐
│ Field      │ Value           │ Derived From         │
├────────────┼─────────────────┼──────────────────────┤
│ firstName  │ "Jane"          │ (original)           │
│ lastName   │ "Doe"           │ (original)           │
│ email      │ "jane@ex.com"   │ (original)           │
│ fullName   │ "Jane Doe"      │ firstName + lastName │
│ domain     │ "ex.com"        │ email.split("@")[1]  │
└────────────┴─────────────────┴──────────────────────┘
```

---

## Best Practices

### 1. Progressive Disclosure

Start simple, add complexity gradually:

**Level 1 - Overview:**
```mermaid
graph LR
    A[Input] --> B[Process] --> C[Output]
```

**Level 2 - Detail:**
```mermaid
flowchart TD
    A[Input: Array] --> B{For each record}
    B --> C[Validate]
    C -->|Valid| D[Keep]
    C -->|Invalid| E[Discard]
    D --> F[Output: Filtered Array]
```

### 2. Annotate with Real Data

Always use concrete examples from operation JSDoc:

❌ **Bad:**
```
Input: [items]
Output: [filtered items]
```

✅ **Good:**
```
Input:  [1, 2, 3, 4, 5]
Filter: n % 2 === 1 (keep odd)
Output: [1, 3, 5]
```

### 3. Show Edge Cases Visually

```
Normal Case:
Input:  ──1──2──3──>
Output: ──1──2──3──>

Edge Case (Empty):
Input:  ──>
Output: ──>  (empty, no error)

Edge Case (All Filtered):
Input:  ──2──4──6──>  (all even)
Filter: (n % 2 === 1)
Output: ──>  (empty)
```

### 4. Use Consistent Symbols

Establish a visual vocabulary:

| Symbol | Meaning |
|--------|---------|
| `─>` | Data flow direction |
| `✓` | Passes check/included |
| `✗` | Fails check/excluded |
| `?` | Conditional/decision point |
| `*` | Modified/transformed |
| `+` | Added/enriched |
| `#` | Redacted/masked |
| `⚠` | Warning/edge case |

### 5. Color Coding (Mermaid)

```mermaid
graph LR
    A[Input] --> B[Process]
    B --> C[Success]
    B --> D[Error]

    style A fill:#e1f5ff
    style C fill:#e7f9e7
    style D fill:#ffe1e1
```

Standard palette:
- **Blue (`#e1f5ff`)**: Input/source
- **Green (`#e7f9e7`)**: Success/output
- **Red (`#ffe1e1`)**: Error/discarded
- **Yellow (`#fff4e1`)**: Warning/intermediate

---

## Diagram Placement

### In Operation Documentation

1. **After Description section**: High-level Mermaid flowchart
2. **In Examples section**: Detailed ASCII diagrams for each example
3. **Before Edge Cases**: Visual representation of edge case behavior

### Example Structure

```markdown
## Description

[Text description]

## Operation Flow

```mermaid
[High-level flowchart]
```

## Examples

### Example 1

```typescript
[Code example]
```

**Visualization:**

```
[ASCII diagram showing transformation]
```
```

---

## Tools & Resources

### Diagram Creation

- **Mermaid Live Editor**: https://mermaid.live/ - Test diagrams before committing
- **Unicode Table**: https://unicode-table.com/en/blocks/box-drawing/ - Box drawing characters
- **RxMarbles**: https://rxmarbles.com/ - Marble diagram examples

### Learning Resources

- **MIT 6.005**: Map/Filter/Reduce teaching materials
- **Reactor Documentation**: Marble diagram guide
- **PlantUML Examples**: Activity diagrams for data flow

### ASCII Art Tips

```
# Generate box with content
┌─────────────────┐
│ Content here    │
└─────────────────┘

# Arrow styles
─>  →  ▶  ▸  ➜  ⟶
<─  ←  ◀  ▸  ➜  ⟵

# Decision diamonds
    ┌─┐
   ╱   ╲
  ╱     ╲
 ╱   ?   ╲
╱         ╲
╲         ╱
 ╲       ╱
  ╲     ╱
   ╲   ╱
    ╰─╯
```

---

## Anti-Patterns

### ❌ Avoid

1. **Overly complex diagrams**
   - If it needs more than 15 nodes, break into multiple diagrams

2. **Ambiguous notation**
   - Always include a legend if using custom symbols

3. **Inconsistent styles**
   - Use same diagram type for similar operations

4. **Missing data samples**
   - Never show abstract `[items]` - always use concrete data

5. **No progression**
   - Don't jump straight to complex diagram without simple version first

### ✅ Do

1. **Keep diagrams focused** - One concept per diagram
2. **Use real data** - From JSDoc examples
3. **Add legends** - Explain symbols
4. **Test rendering** - Verify in GitHub markdown preview
5. **Maintain consistency** - Same style across all operations

---

## Checklist

Before committing visual documentation:

- [ ] Diagram type appropriate for operation
- [ ] Uses concrete data from JSDoc examples
- [ ] Renders correctly in GitHub markdown preview
- [ ] Includes legend if using custom symbols
- [ ] Color coding follows standard palette (if Mermaid)
- [ ] ASCII art uses Unicode box drawing characters
- [ ] Progressive disclosure (simple → complex)
- [ ] Edge cases visualized
- [ ] Consistent with other operation diagrams
- [ ] Accessible (can be understood without color)

---

## Examples by Operation Category

### Data Quality Operations

**Validation** - Mermaid flowchart with decision nodes
**Normalization** - Before/after comparison table
**Deduplication** - Hash table diagram with box flow

### Data Enrichment Operations

**Transformation** - Field derivation tree, before/after table
**Join/Merge** - Venn diagram, relational graph

### Data Filtering Operations

**Filter/Sort** - Marble timeline, predicate flowchart
**Aggregation** - Grouping visualization with sample data

### Data Security Operations

**Redaction** - Before/after masking comparison

### Data Delivery Operations

**Response Construction** - Template mapping diagram
**Persistence** - State transition diagram

### Observability Operations

**Lineage** - DAG (directed acyclic graph), provenance tree

---

*This guide follows industry standards from reactive programming (marble diagrams), MIT coursework (functional programming), and data engineering best practices (pipeline visualization).*
