# Mermaid Diagram Explorations (DRAFT - Uncommitted)

Experimental visualizations for the 11 GuidedMapping operations using various Mermaid diagram types.

**Purpose:** Explore different visualization approaches to find the most effective diagram type for each operation.

---

## 01_validation (Data Quality)

**Description:** Validates input records against a JSON Schema and reports validation errors

### Approach 1: State Diagram (State Transitions)

```mermaid
stateDiagram-v2
    [*] --> Unvalidated
    Unvalidated --> SchemaCheck: Validate against schema
    SchemaCheck --> Valid: All fields conform
    SchemaCheck --> Invalid: Schema violations found
    Valid --> [*]: Pass through data
    Invalid --> [*]: Pass through with errors

    note right of Valid
        validCount++
        errors: []
    end note

    note right of Invalid
        errorCount++
        errors: [field errors...]
    end note
```

### Approach 2: Flowchart (Decision Tree)

```mermaid
flowchart TD
    A[Input Records] --> B{Schema<br/>Provided?}
    B -->|No| C[Skip Validation<br/>Mark All Valid]
    B -->|Yes| D[Load JSON Schema]
    D --> E[For Each Record]
    E --> F{Conforms to<br/>Schema?}
    F -->|Yes| G[validCount++]
    F -->|No| H[errorCount++<br/>Collect Errors]
    G --> I{More<br/>Records?}
    H --> I
    I -->|Yes| E
    I -->|No| J[Return Data +<br/>Validation Report]
    C --> J

    style A fill:#e1f5ff
    style J fill:#e7f9e7
    style H fill:#ffe1e1
```

### Approach 3: Pie Chart (Validation Metrics)

```mermaid
%%{init: {'theme':'base'}}%%
pie title Validation Results (Example)
    "Valid Records" : 850
    "Invalid Records" : 150
```

---

## 02_normalization (Data Quality)

**Description:** Standardizes field names and formats to ensure consistent data representation

### Approach 1: Sankey Diagram (Field Mapping Flow)

```mermaid
%%{init: {'theme':'base', 'themeVariables': {'fontSize':'14px'}}}%%
sankey-beta

Raw Fields,email (trim),100
Raw Fields,Email (lowercase),100
Raw Fields,FirstName (standardize),100
email (trim),Normalized email,100
Email (lowercase),Normalized email,100
FirstName (standardize),Normalized firstName,100
Normalized email,Clean Dataset,100
Normalized firstName,Clean Dataset,100
```

### Approach 2: Block Diagram (Transformation Pipeline)

```mermaid
block-beta
    columns 3
    Input["Raw Input<br/>Mixed Format"]:3
    space
    block:group1:2
        columns 2
        Trim["Trim<br/>Whitespace"]
        Lower["Lowercase<br/>Fields"]
    end
    space
    block:group2:2
        columns 2
        Standard["Standardize<br/>Names"]
        Format["Format<br/>Values"]
    end
    space
    Output["Normalized Output<br/>Consistent Format"]:3

    Input --> group1
    group1 --> group2
    group2 --> Output
```

### Approach 3: Flowchart (Normalization Rules)

```mermaid
flowchart LR
    A[Raw Field] --> B{Field Type?}
    B -->|Email| C[Trim + Lowercase]
    B -->|Name| D[Standardize Casing]
    B -->|Phone| E[Format Pattern]
    B -->|Other| F[Pass Through]
    C --> G[Normalized Field]
    D --> G
    E --> G
    F --> G

    style A fill:#e1f5ff
    style G fill:#e7f9e7
```

---

## 03_deduplication (Data Quality)

**Description:** Removes duplicate records based on configurable key fields

### Approach 1: Sankey Diagram (Volume Reduction)

```mermaid
%%{init: {'theme':'base'}}%%
sankey-beta

Input Records,Hash Unique,850
Input Records,Hash Duplicate,150
Hash Unique,Output Kept,850
Hash Duplicate,Output Discarded,150
```

### Approach 2: Pie Chart (Duplicate Distribution)

```mermaid
%%{init: {'theme':'base'}}%%
pie title Deduplication Results
    "Unique Records (Kept)" : 850
    "Duplicate Records (Removed)" : 150
```

### Approach 3: Flowchart (Hash-Based Decision)

```mermaid
flowchart TD
    A[Input: 1000 records] --> B[Initialize Hash Set]
    B --> C{For Each Record}
    C --> D[Generate Hash from Key Fields]
    D --> E{Hash Already<br/>in Set?}
    E -->|No| F[Add to Set<br/>Keep Record]
    E -->|Yes| G[Skip Record<br/>Duplicate]
    F --> H{More Records?}
    G --> H
    H -->|Yes| C
    H -->|No| I[Output: 850 records<br/>150 duplicates removed]

    style A fill:#e1f5ff
    style I fill:#e7f9e7
    style G fill:#ffe1e1
```

---

## 04_transformation (Data Enrichment)

**Description:** Derives new fields from existing data and adds processing metadata

### Approach 1: Mindmap (Field Derivation Hierarchy)

```mermaid
mindmap
  root((Input Record))
    Original Fields
      FirstName
      LastName
      email
      id
    Derived Fields
      fullName
        FirstName + LastName
      domain
        email split
      Metadata
        processedAt
          ctx.now
        processSeed
          ctx.seed
```

### Approach 2: Block Diagram (Data Flow)

```mermaid
block-beta
    columns 5
    Input["Input Record<br/>4 fields"]:2
    space:2
    Output["Enriched Record<br/>8 fields"]:1

    space:5

    block:orig:2
        columns 1
        F1["FirstName"]
        F2["LastName"]
        F3["email"]
        F4["id"]
    end

    Arrow1["→"]:1

    block:derived:2
        columns 1
        D1["+ fullName"]
        D2["+ domain"]
        D3["+ processedAt"]
        D4["+ processSeed"]
    end

    Input --> orig
    orig --> Arrow1
    Arrow1 --> derived
    derived --> Output
```

### Approach 3: Sankey Diagram (Field Sources → Derivations)

```mermaid
%%{init: {'theme':'base'}}%%
sankey-beta

FirstName,fullName,1
LastName,fullName,1
email,domain,1
ctx.now,processedAt,1
ctx.seed,processSeed,1
fullName,Enriched Record,1
domain,Enriched Record,1
processedAt,Enriched Record,1
processSeed,Enriched Record,1
```

---

## 05_join_merge (Data Integration)

**Description:** Combines records from two datasets using a left join strategy

### Approach 1: Entity-Relationship Diagram

```mermaid
erDiagram
    PRIMARY ||--o{ MERGED : "left join"
    SECONDARY ||--o{ MERGED : "matches"

    PRIMARY {
        string id PK
        string name
        string status
    }

    SECONDARY {
        string customerId FK
        int orderCount
        string lastOrder
    }

    MERGED {
        string id PK
        string name
        string status
        int orderCount
        string lastOrder
        boolean _joined
    }
```

### Approach 2: Sankey Diagram (Dataset Merge Flow)

```mermaid
%%{init: {'theme':'base'}}%%
sankey-beta

Primary Dataset (3),Matched Records (2),2
Primary Dataset (3),Unmatched Records (1),1
Secondary Dataset (2),Matched Records (2),2
Matched Records (2),Merged Output (3),2
Unmatched Records (1),Merged Output (3),1
```

### Approach 3: Flowchart (Left Join Logic)

```mermaid
flowchart TD
    A[Primary Dataset<br/>3 records] --> B[Build Secondary<br/>Lookup Map]
    C[Secondary Dataset<br/>2 records] --> B
    B --> D{For Each<br/>Primary Record}
    D --> E[Get joinKey Value]
    E --> F{Key Exists in<br/>Secondary?}
    F -->|Yes| G[Merge Fields<br/>_joined: true]
    F -->|No| H[Keep Original<br/>_joined: false]
    G --> I[Add to Output]
    H --> I
    I --> J{More Primary<br/>Records?}
    J -->|Yes| D
    J -->|No| K[Output: 3 records<br/>2 matched, 1 unmatched]

    style A fill:#e1f5ff
    style C fill:#fff4e1
    style K fill:#e7f9e7
```

---

## 06_filter_sort (Data Filtering)

**Description:** Filters records based on custom criteria and sorts results

### Approach 1: Sankey Diagram (Filtering Funnel)

```mermaid
%%{init: {'theme':'base'}}%%
sankey-beta

Input (1000),Filter Passed (600),600
Input (1000),Filter Failed (400),400
Filter Passed (600),Sort Applied,600
Sort Applied,Output (600),600
```

### Approach 2: Flowchart (Filter → Sort Pipeline)

```mermaid
flowchart LR
    A[Input: 1000] --> B{filterFn<br/>Provided?}
    B -->|Yes| C[Apply Filter<br/>Predicate]
    B -->|No| D[Skip Filter]
    C --> E[600 records pass]
    D --> E
    E --> F{sortKey<br/>Provided?}
    F -->|Yes| G[Sort by Field<br/>Stable Algorithm]
    F -->|No| H[Skip Sort]
    G --> I[Output: 600<br/>Sorted & Filtered]
    H --> I

    style A fill:#e1f5ff
    style I fill:#e7f9e7
```

### Approach 3: Quadrant Chart (Filter Criteria Visualization)

```mermaid
quadrantChart
    title Filter & Sort Decision Matrix
    x-axis Low Priority --> High Priority
    y-axis Inactive --> Active
    quadrant-1 Sort First (High Priority Active)
    quadrant-2 Filter & Sort (High Priority Inactive)
    quadrant-3 Skip Both (Low Priority Inactive)
    quadrant-4 Filter First (Low Priority Active)
    Record Set A: [0.3, 0.8]
    Record Set B: [0.7, 0.2]
    Record Set C: [0.8, 0.9]
    Record Set D: [0.2, 0.3]
```

---

## 07_aggregation_window (Data Filtering)

**Description:** Groups records by a field value and calculates aggregate metrics

### Approach 1: Pie Chart (Group Distribution)

```mermaid
%%{init: {'theme':'base'}}%%
pie title Group Size Distribution
    "Group A (active)" : 300
    "Group B (inactive)" : 150
    "Group C (pending)" : 100
    "Group D (other)" : 50
```

### Approach 2: Block Diagram (Grouping Logic)

```mermaid
block-beta
    columns 3
    Input["Input: 600 records"]:3

    space:3

    GroupA["Group A<br/>status: active<br/>count: 300"]:1
    GroupB["Group B<br/>status: inactive<br/>count: 150"]:1
    GroupC["Group C<br/>status: pending<br/>count: 100"]:1

    space:3

    Output["Output: 4 groups<br/>with metrics"]:3

    Input --> GroupA
    Input --> GroupB
    Input --> GroupC
    GroupA --> Output
    GroupB --> Output
    GroupC --> Output
```

### Approach 3: Flowchart (Aggregation Process)

```mermaid
flowchart TD
    A[Input Records] --> B{groupBy<br/>Field?}
    B -->|Provided| C[Extract Group Key<br/>from Each Record]
    B -->|No groupBy| D[Single Group: _all]
    C --> E[Build Groups Map]
    D --> E
    E --> F[For Each Group]
    F --> G[Calculate Count]
    G --> H[Collect Sample Records<br/>up to 5]
    H --> I[Create Group Summary]
    I --> J{More Groups?}
    J -->|Yes| F
    J -->|No| K[Output: Array of<br/>Group Summaries]

    style A fill:#e1f5ff
    style K fill:#e7f9e7
```

---

## 08_redaction (Data Security)

**Description:** Masks sensitive field values to protect PII and confidential data

### Approach 1: State Diagram (Plain → Masked Transition)

```mermaid
stateDiagram-v2
    [*] --> PlainText
    PlainText --> CheckSensitive: Scan fields
    CheckSensitive --> Sensitive: Field in sensitiveFields list
    CheckSensitive --> NonSensitive: Field not sensitive
    Sensitive --> Masked: Apply masking
    NonSensitive --> PassThrough: Keep original
    Masked --> [*]
    PassThrough --> [*]

    note right of Masked
        "alice@example.com"
        → "alic***@***"
    end note
```

### Approach 2: Block Diagram (Field-Level Masking)

```mermaid
block-beta
    columns 4
    Input["Input Record"]:4

    space:4

    block:plain:2
        Email["email:<br/>alice@example.com"]
        Phone["phone:<br/>555-1234"]
    end

    Arrow["→ Redact →"]:2

    space:4

    block:masked:2
        EmailM["email:<br/>alic***@***"]
        PhoneM["phone:<br/>555-****"]
    end

    space:4

    Output["Redacted Record"]:4

    Input --> plain
    plain --> Arrow
    Arrow --> masked
    masked --> Output
```

### Approach 3: Flowchart (Masking Rules)

```mermaid
flowchart LR
    A[Record Field] --> B{Field Name in<br/>sensitiveFields?}
    B -->|No| C[Keep Original<br/>Value]
    B -->|Yes| D{Value Type?}
    D -->|String| E[Apply Mask<br/>Pattern]
    D -->|Other| C
    E --> F[Masked Value]
    C --> G[Output Field]
    F --> G

    style A fill:#e1f5ff
    style E fill:#ffe8e8
    style G fill:#e7f9e7
```

---

## 09_response_construct (Data Delivery)

**Description:** Constructs API-ready response objects with metadata

### Approach 1: Block Diagram (Response Assembly)

```mermaid
block-beta
    columns 5

    Data["Processed<br/>Data Array"]:2
    space:1
    Meta["Context<br/>Metadata"]:2

    space:5

    Template["Response<br/>Template"]:2
    Arrow["→"]:1
    Assembly["Assemble<br/>Response"]:2

    space:5

    Output["API Response<br/>{data, metadata}"]:5

    Data --> Assembly
    Meta --> Assembly
    Template --> Assembly
    Assembly --> Output
```

### Approach 2: Sequence Diagram (Assembly Steps)

```mermaid
sequenceDiagram
    participant I as Input Data
    participant T as Template
    participant C as Constructor
    participant O as Output

    I->>C: Provide data array
    C->>C: Check template provided?
    alt Template exists
        T->>C: Field mapping rules
        C->>C: Apply template mapping
        C->>C: Add _metadata
    else No template
        C->>C: Wrap data as-is
        C->>C: Add metadata
    end
    C->>O: Return API response

    Note over O: {data: [...],<br/>metadata: {...}}
```

### Approach 3: Flowchart (Template Mapping)

```mermaid
flowchart TD
    A[Input Records] --> B{Template<br/>Provided?}
    B -->|No| C[Wrap in metadata<br/>Default Format]
    B -->|Yes| D[For Each Record]
    D --> E[Apply Field Mapping<br/>Source → Target]
    E --> F[Add _metadata]
    F --> G{More Records?}
    G -->|Yes| D
    G -->|No| H[Wrap in Response]
    C --> I[Output Response]
    H --> I

    style A fill:#e1f5ff
    style I fill:#e7f9e7
```

---

## 10_persistence (Data Delivery)

**Description:** Writes processed data to JSON files for durable storage

### Approach 1: State Diagram (Memory → Disk Transition)

```mermaid
stateDiagram-v2
    [*] --> InMemory: Data in RAM
    InMemory --> Serializing: JSON.stringify()
    Serializing --> Writing: fs.writeFile()
    Writing --> OnDisk: Persisted
    OnDisk --> [*]

    note right of InMemory
        JavaScript objects
        in memory
    end note

    note right of OnDisk
        .json file
        on disk
    end note
```

### Approach 2: Flowchart (Persistence Process)

```mermaid
flowchart LR
    A[In-Memory Data] --> B[Create Output Dir<br/>If Not Exists]
    B --> C[Build File Path<br/>outputName.json]
    C --> D[Serialize to JSON<br/>2-space indent]
    D --> E[Write to File<br/>Overwrite if exists]
    E --> F[File Saved<br/>Return Path]

    style A fill:#e1f5ff
    style F fill:#e7f9e7
```

### Approach 3: Git Graph Style (Versioning Concept)

```mermaid
%%{init: {'theme':'base', 'gitGraph': {'showCommitLabel': false}}}%%
gitGraph
    commit id: "Run 1: v1.json"
    commit id: "Run 2: v2.json"
    branch run3
    commit id: "Run 3: v3.json"
    checkout main
    commit id: "Run 4: v4.json"
    merge run3
    commit id: "Latest: final.json"
```

---

## 11_lineage_observability (Data Observability)

**Description:** Tracks data lineage and operation metadata across pipeline execution

### Approach 1: Git Graph (Provenance DAG)

```mermaid
%%{init: {'theme':'base'}}%%
gitGraph
    commit id: "01_validation"
    commit id: "02_normalization"
    commit id: "03_deduplication"
    branch enrichment
    commit id: "04_transformation"
    commit id: "05_join_merge"
    checkout main
    merge enrichment
    commit id: "06_filter_sort"
    commit id: "07_aggregation"
    branch security
    commit id: "08_redaction"
    checkout main
    merge security
    commit id: "09_response_construct"
    commit id: "10_persistence"
    commit id: "11_lineage (current)"
```

### Approach 2: Gantt Chart (Operation Timeline)

```mermaid
gantt
    title Pipeline Execution Timeline
    dateFormat X
    axisFormat %L ms

    section Data Quality
    01_validation      :a1, 0, 50
    02_normalization   :a2, after a1, 40
    03_deduplication   :a3, after a2, 60

    section Enrichment
    04_transformation  :b1, after a3, 45
    05_join_merge      :b2, after b1, 70

    section Filtering
    06_filter_sort     :c1, after b2, 55
    07_aggregation     :c2, after c1, 50

    section Security
    08_redaction       :d1, after c2, 30

    section Delivery
    09_response        :e1, after d1, 25
    10_persistence     :e2, after e1, 40

    section Tracking
    11_lineage         :f1, after e2, 35
```

### Approach 3: Mindmap (Metadata Hierarchy)

```mermaid
mindmap
  root((Lineage Data))
    Execution Context
      Seed
      Timestamp
      Output Directory
    Operation Chain
      01_validation
        validCount
        errorCount
      02_normalization
        fieldsNormalized
      03_deduplication
        duplicatesRemoved
      ...through 11_lineage
    Provenance
      Data Sources
      Transformation History
      Field Mappings
```

---

## Bonus: Complete Pipeline Visualizations

### Pipeline as Gantt (Temporal View)

```mermaid
gantt
    title Complete GuidedMapping Pipeline Timeline
    dateFormat X
    axisFormat %L ms

    section Phase 1: Quality
    01_validation      : 0, 50
    02_normalization   : 40, 90
    03_deduplication   : 60, 150

    section Phase 2: Enrichment
    04_transformation  : 45, 195
    05_join_merge      : 70, 265

    section Phase 3: Filtering
    06_filter_sort     : 55, 320
    07_aggregation     : 50, 370

    section Phase 4: Security
    08_redaction       : 30, 400

    section Phase 5: Delivery
    09_response        : 25, 425
    10_persistence     : 40, 465
    11_lineage         : 35, 500
```

### Pipeline as Sankey (Volume Flow)

```mermaid
%%{init: {'theme':'base'}}%%
sankey-beta

Input (1000),01_validation (1000),1000
01_validation (1000),02_normalization (1000),1000
02_normalization (1000),03_deduplication (850),850
02_normalization (1000),Duplicates Removed (150),150
03_deduplication (850),04_transformation (850),850
04_transformation (850),05_join_merge (850),850
05_join_merge (850),06_filter_sort (600),600
05_join_merge (850),Filtered Out (250),250
06_filter_sort (600),07_aggregation (5),5
07_aggregation (5),08_redaction (5),5
08_redaction (5),09_response (5),5
09_response (5),10_persistence (5),5
10_persistence (5),11_lineage (5),5
11_lineage (5),Final Output (5),5
```

### Category Overview as Quadrant

```mermaid
quadrantChart
    title Operation Categories by Impact & Complexity
    x-axis Low Complexity --> High Complexity
    y-axis Data Reduction --> Data Enrichment
    quadrant-1 Transform & Enrich
    quadrant-2 Combine & Construct
    quadrant-3 Filter & Validate
    quadrant-4 Secure & Persist

    01_validation: [0.3, 0.2]
    02_normalization: [0.4, 0.4]
    03_deduplication: [0.5, 0.1]
    04_transformation: [0.6, 0.8]
    05_join_merge: [0.8, 0.7]
    06_filter_sort: [0.7, 0.3]
    07_aggregation: [0.6, 0.5]
    08_redaction: [0.3, 0.6]
    09_response_construct: [0.5, 0.7]
    10_persistence: [0.4, 0.3]
    11_lineage: [0.7, 0.9]
```

---

## Summary: Diagram Type Effectiveness

| Diagram Type | Best For | Example Operations |
|--------------|----------|-------------------|
| **State Diagram** | State transitions | validation, redaction, persistence |
| **Flowchart** | Decision logic, processes | All operations (versatile) |
| **Sankey** | Volume/flow visualization | deduplication, filtering, normalization |
| **Pie Chart** | Distribution metrics | aggregation, deduplication results |
| **ER Diagram** | Data relationships | join_merge |
| **Mindmap** | Hierarchical concepts | transformation, lineage |
| **Block Diagram** | Component architecture | normalization, response_construct |
| **Sequence** | Interaction steps | response_construct |
| **Git Graph** | Provenance/versioning | lineage, persistence |
| **Gantt** | Timeline/temporal | lineage, pipeline overview |
| **Quadrant** | 2D categorization | filtering criteria, category overview |

---

**Next Steps:**
1. Test rendering in GitHub markdown preview
2. Identify most effective diagram per operation
3. Refine and add to official operation documentation
4. Update visual documentation standards based on findings
