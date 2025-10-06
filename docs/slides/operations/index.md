<!--
.. title: Operations Overview
.. slug: index
.. date: 2025-10-06 15:15:00 UTC
.. template: slide.tmpl
.. is_html: true
-->

<section>
    <h1>Data Operations</h1>
    <h2>11 Fundamental Operations</h2>
    <p><em>Overview of GuidedMapping transformation pipeline</em></p>
    <aside class="notes">
        Overview presentation of the 11 fundamental data operations
    </aside>
</section>

<section>
    <h2>Data Quality Operations</h2>
    <p><strong>Purpose:</strong> Ensure data integrity and eliminate redundancy</p>
<div class="mermaid">
graph LR
    A[Unvalidated<br/>Inconsistent<br/>Duplicated] --> B[01_validation]
    B --> C[02_normalization]
    C --> D[03_deduplication]
    D --> E[Clean<br/>Standardized<br/>Unique]
</div>
</section>

<section>
    <h2>Data Enrichment</h2>
    <p><strong>Purpose:</strong> Add derived data and combine multiple sources</p>
<div class="mermaid">
graph LR
    A[Basic Data] --> B[04_transformation]
    B --> C[Derived Fields<br/>Added]
    C --> D[05_join_merge]
    E[Secondary<br/>Dataset] --> D
    D --> F[Enriched<br/>Combined Data]
</div>
</section>

<section>
    <h2>Data Filtering</h2>
    <p><strong>Purpose:</strong> Add derived data and combine multiple sources</p>
<div class="mermaid">
graph LR
    A[All Records] --> B[06_filter_sort]
    B --> C[Matching<br/>Criteria Only]
    C --> D[07_aggregation_window]
    D --> E[Grouped<br/>With Metrics]
</div>
</section>

<section>
    <h2>Data Security</h2>
    <p><strong>Purpose:</strong> Protect sensitive information (PII, confidential data)</p>
<div class="mermaid">
graph LR
    A["Plain Text<br/>email: 'alice@example.com'<br/>phone: '555-1234'"] --> B[08_redaction]
    B --> C["Masked<br/>email: 'alic***@***'<br/>phone: '555-****'"]
</div>
</section>

<section>
    <h2>Data Delivery</h2>
    <p><strong>Purpose:</strong> Package and persist results</p>
<div class="mermaid">
graph LR
    A[Processed<br/>Records] --> B[09_response_construct]
    B --> C[API Response<br/>With Metadata]
    C --> D[10_persistence]
    D --> E[💾 JSON Output<br/>POSTed to API]
</div>
</section>

<section>
    <h2>Pipeline Variants</h2>
    <p><strong>Minimal Pipeline (Fast Path):</strong> For already-clean data</p>
<div class="mermaid">
graph LR
    A[Input] --> T[04_transformation]
    T --> F[06_filter_sort]
    F --> P[10_persistence]
    P --> L[11_lineage]
    L --> Z[Output]
</div>
    <p><strong>Full Validation Pipeline:</strong> For untrusted data sources</p>
<div class="mermaid">
graph LR
    A[Input] --> V[01_validation]
    V --> N[02_normalization]
    N --> D[03_deduplication]
    D --> T[04_transformation]
    T --> R[08_redaction]
    R --> P[10_persistence]
    P --> L[11_lineage]
    L --> Z[Output]
</div>
</section>
