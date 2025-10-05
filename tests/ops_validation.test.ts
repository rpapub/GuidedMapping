import { assertEquals, assertExists } from "@std/assert";
import * as normalization from "../src/ops/02_normalization.ts";
import * as deduplication from "../src/ops/03_deduplication.ts";
import * as transformation from "../src/ops/04_transformation.ts";
import { RunContext } from "../src/common/ctx.ts";
import { DataArray } from "../src/common/types.ts";

const testCtx: RunContext = {
  domain: "test",
  seed: "test-seed",
  now: "2025-10-05T12:00:00Z",
  outDir: "out/test",
};

Deno.test("normalization trims and lowercases email", () => {
  const input: DataArray = [{ Name: " Alice ", Email: "ALICE@EXAMPLE.COM" }];
  const result = normalization.run(input, testCtx);

  assertEquals(result.data[0].name, "Alice");
  assertEquals(result.data[0].email, "alice@example.com");
});

Deno.test("deduplication removes duplicates by id", () => {
  const input: DataArray = [
    { id: "1", name: "Alice" },
    { id: "2", name: "Bob" },
    { id: "1", name: "Alice Duplicate" },
  ];
  const result = deduplication.run(input, testCtx, ["id"]);

  assertEquals(result.data.length, 2);
  assertEquals(result.report.duplicatesRemoved, 1);
});

Deno.test("transformation derives fullName", () => {
  const input: DataArray = [{ FirstName: "John", LastName: "Doe" }];
  const result = transformation.run(input, testCtx);

  assertEquals(result.data[0].fullName, "John Doe");
  assertExists(result.data[0].processedAt);
});

Deno.test("transformation extracts email domain", () => {
  const input: DataArray = [{ email: "test@example.com" }];
  const result = transformation.run(input, testCtx);

  assertEquals(result.data[0].domain, "example.com");
});
