# 06_filter_sort: Input → Output Comparison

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
  ],
  "processedAt": "2025-10-06T11:46:15.167Z",
  "processSeed": "GuidedMapping-default"
}
```

### Output Record

```json
{}
```

## Field Changes

| Field | Status | Note |
|-------|--------|------|
| `attachments` | **Removed** | Field dropped |
| `from` | **Removed** | Field dropped |
| `hasAttachments` | **Removed** | Field dropped |
| `id` | **Removed** | Field dropped |
| `isRead` | **Removed** | Field dropped |
| `processSeed` | **Removed** | Field dropped |
| `processedAt` | **Removed** | Field dropped |
| `receivedDateTime` | **Removed** | Field dropped |
| `subject` | **Removed** | Field dropped |
| `to` | **Removed** | Field dropped |

## Statistics

- **Input records:** 10
- **Output records:** 0
- **Input fields per record:** 10
- **Records filtered out:** 6

---

*Auto-generated visualization • [View operation documentation](../../operations/06_filter_sort.md)*
