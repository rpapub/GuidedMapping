# 08_redaction: Input → Output Comparison

**Auto-generated from:** `out/runs/2025-10-06T11-46-15Z`
**Timestamp:** 2025-10-06T11:46:15.167Z
**Seed:** GuidedMapping-default

---

## Sample Record Transformation

### Input Record

```json
{}
```

### Output Record

```json
{
  "id": "MSG-0003",
  "subject": "New Product Launch Campaign",
  "from": {
    "address": "user2@example.com"
  },
  "to": [
    "user6@example.com",
    "user7@example.com"
  ],
  "receivedDateTime": "2025-05-05T14:20:00Z",
  "isRead": false,
  "hasAttachments": true,
  "attachments": [
    {
      "id": "MSGA-0003",
      "name": "Campaign_Strategy.pdf",
      "size": 2097152
    },
    {
      "id": "MSGA-0004",
      "name": "Marketing_Budget.xlsx",
      "size": 327680
    }
  ],
  "processedAt": "2025-10-06T11:46:15.167Z",
  "processSeed": "GuidedMapping-default"
}
```

## Field Changes

| Field | Status | Note |
|-------|--------|------|
| `attachments` | **Added** | New field |
| `from` | **Added** | New field |
| `hasAttachments` | **Added** | New field |
| `id` | **Added** | New field |
| `isRead` | **Added** | New field |
| `processSeed` | **Added** | New field |
| `processedAt` | **Added** | New field |
| `receivedDateTime` | **Added** | New field |
| `subject` | **Added** | New field |
| `to` | **Added** | New field |

## Statistics

- **Input records:** 0
- **Output records:** 4
- **Output fields per record:** 10

---

*Auto-generated visualization • [View operation documentation](../../operations/08_redaction.md)*
