# 08_redaction

**Category:** Data Security

## Description

Masks sensitive field values to protect personally identifiable information (PII) and other confidential data

## Purpose

- Protect sensitive information in logs, reports, and external outputs
- Comply with data privacy regulations (GDPR, CCPA, HIPAA)
- Prevent accidental exposure of PII in non-production environments
- Support configurable list of sensitive fields for flexible security policies

## Input

- input: DataArray (array of records that may contain sensitive data)
- ctx: RunContext (execution context with seed and timestamp)
- sensitiveFields: string[] (optional, defaults to ["email", "Email"]) - Field names to mask

## Output

- data: Records with sensitive fields masked (replaced with asterisks/partial values)
- report: Redaction summary including list of sensitive fields processed

## Transformation Rules

1. For each record, check if any sensitiveFields exist
2. If field exists and is string type → mask value using maskString() function
3. Masking preserves first few characters, replaces rest with asterisks
4. Non-string field values are not redacted (left unchanged)
5. Missing sensitive fields are ignored (no error)
6. Other fields remain unchanged

## Examples

### Example 1

```typescript
Input: [
  {
    "id": "001",
    "name": "Alice Johnson",
    "email": "alice.johnson@example.com",
    "phone": "555-123-4567"
  }
]
SensitiveFields: ["email", "phone"]

Output: {
  data: [
    {
      "id": "001",
      "name": "Alice Johnson",
      "email": "ali***@***",
      "phone": "555-***-****"
    }
  ],
  report: {
    operation: "redaction",
    inputCount: 1,
    outputCount: 1,
    sensitiveFields: ["email", "phone"]
  }
}
```

### Example 2

```typescript
// Default sensitive fields (email, Email)
Input: [{ "Email": "BOB@EXAMPLE.COM", "name": "Bob" }]
SensitiveFields: undefined (uses default)

Output: {
  data: [{ "Email": "BOB***@***", "name": "Bob" }]
}
```

### Example 3

```typescript
// Non-string values not redacted
Input: [{ "accountNumber": 12345, "ssn": "123-45-6789" }]
SensitiveFields: ["accountNumber", "ssn"]

Output: {
  accountNumber: 12345,     // number, not redacted
  ssn: "123-***-****"       // string, redacted
}
```

## Edge Cases

- Empty sensitiveFields array: No redaction performed, data unchanged
- Field not present in record: Skipped, no error
- Null/undefined field value: Not redacted (falsy check prevents masking)
- Non-string field value (number, boolean, object): Not redacted
- Empty string value: May be redacted to empty or asterisks depending on maskString() implementation
- Very short strings (1-2 chars): May be fully masked

---

*Generated from: `src/ops/08_redaction.ts`*
