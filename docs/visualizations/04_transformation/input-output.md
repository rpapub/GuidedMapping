# 04_transformation: Input → Output Comparison

**Auto-generated from:** `out/runs/2025-10-06T11-46-15Z`
**Timestamp:** 2025-10-06T11:46:15.167Z
**Seed:** GuidedMapping-default

---

## Sample Record Transformation

### Input Record

```json
{
  "id": "MSG-0001",
  "subject": "Q1 Budget Review Meeting",
  "from": {
    "address": "user1@example.com"
  },
  "to": [
    "user2@example.com",
    "user3@example.com"
  ],
  "receivedDateTime": "2025-03-15T09:30:00Z",
  "isRead": true,
  "hasAttachments": true,
  "attachments": [
    {
      "id": "MSGA-0001",
      "name": "Q1_Budget_Summary.xlsx",
      "size": 524288
    }
  ]
}
```

### Output Record

```json
{
  "id": "MSG-0001",
  "subject": "Q1 Budget Review Meeting",
  "from": {
    "address": "user1@example.com"
  },
  "to": [
    "user2@example.com",
    "user3@example.com"
  ],
  "receivedDateTime": "2025-03-15T09:30:00Z",
  "isRead": true,
  "hasAttachments": true,
  "attachments": [
    {
      "id": "MSGA-0001",
      "name": "Q1_Budget_Summary.xlsx",
      "size": 524288
    }
  ],
  "processedAt": "2025-10-06T11:46:15.167Z",
  "processSeed": "GuidedMapping-default"
}
```

## Field Changes

| Field | Status | Note |
|-------|--------|------|
| `attachments` | Modified | Value changed |
| `from` | Modified | Value changed |
| `hasAttachments` | Preserved | Unchanged |
| `id` | Preserved | Unchanged |
| `isRead` | Preserved | Unchanged |
| `processSeed` | **Added** | New field |
| `processedAt` | **Added** | New field |
| `receivedDateTime` | Preserved | Unchanged |
| `subject` | Preserved | Unchanged |
| `to` | Modified | Value changed |

## Statistics

- **Input records:** 10
- **Output records:** 10
- **Input fields per record:** 8
- **Output fields per record:** 10

---

*Auto-generated visualization • [View operation documentation](../../operations/04_transformation.md)*
