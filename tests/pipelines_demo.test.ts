import { assertEquals } from "@std/assert";
import { hash } from "../src/common/util.ts";

Deno.test("deterministic hash produces same output", () => {
  const input = "GuidedMapping-001";
  const hash1 = hash(input);
  const hash2 = hash(input);

  assertEquals(hash1, hash2);
});

Deno.test("same seed generates consistent results", () => {
  const seed = "test-seed-123";
  const hash1 = hash(seed);
  const hash2 = hash(seed);

  assertEquals(hash1, hash2);
});
