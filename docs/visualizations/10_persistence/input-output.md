# 10_persistence: Input → Output Comparison

**Auto-generated from:** `out/runs/2025-10-06T11-46-15Z`
**Timestamp:** 2025-10-06T11:46:15.167Z
**Seed:** GuidedMapping-default

---

## Sample Record Transformation

### Input Record

```json
{
  "data": {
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
  },
  "metadata": {
    "processedAt": "2025-10-06T11:46:15.167Z",
    "domain": "msgraph",
    "seed": "GuidedMapping-default"
  }
}
```

### Output Record

```json
{}
```

## Field Changes

| Field | Status | Note |
|-------|--------|------|
| `data` | **Removed** | Field dropped |
| `metadata` | **Removed** | Field dropped |

## Statistics

- **Input records:** 4
- **Output records:** 0
- **Input fields per record:** 2

---

*Auto-generated visualization • [View operation documentation](../../operations/10_persistence.md)*
