# 01_validation: Input → Output Comparison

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

## Field Changes

| Field | Status | Note |
|-------|--------|------|
| `attachments` | **Added** | New field |
| `from` | **Added** | New field |
| `hasAttachments` | **Added** | New field |
| `id` | **Added** | New field |
| `isRead` | **Added** | New field |
| `receivedDateTime` | **Added** | New field |
| `subject` | **Added** | New field |
| `to` | **Added** | New field |

## Statistics

- **Input records:** 0
- **Output records:** 10
- **Output fields per record:** 8
- **Valid records:** 10
- **Invalid records:** 0

---

*Auto-generated visualization • [View operation documentation](../../operations/01_validation.md)*
