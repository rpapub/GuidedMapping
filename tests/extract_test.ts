import { assertEquals, assertStringIncludes } from "@std/assert";
import {
  extractDocs,
  generateIndex,
  generateMarkdown,
  parseJSDoc,
} from "../docs/extract.ts";

Deno.test("parseJSDoc - should extract all JSDoc sections", () => {
  const source = `
import { RunContext } from "../common/ctx.ts";

/**
 * @operation 04_transformation
 * @category Data Enrichment
 * @description Test description
 *
 * @purpose
 * - Purpose line 1
 * - Purpose line 2
 *
 * @input
 * - Input info
 *
 * @output
 * - Output info
 *
 * @rules
 * 1. Rule one
 * 2. Rule two
 *
 * @example
 * Example code here
 *
 * @edgecases
 * - Edge case 1
 * - Edge case 2
 */
export function run() {}
  `;

  const doc = parseJSDoc(source);

  assertEquals(doc?.operation, "04_transformation");
  assertEquals(doc?.category, "Data Enrichment");
  assertEquals(doc?.description, "Test description");
  assertStringIncludes(doc?.purpose || "", "Purpose line 1");
  assertStringIncludes(doc?.input || "", "Input info");
  assertStringIncludes(doc?.output || "", "Output info");
  assertStringIncludes(doc?.rules || "", "Rule one");
  assertEquals(doc?.examples?.length, 1);
  assertStringIncludes(doc?.examples?.[0] || "", "Example code here");
  assertStringIncludes(doc?.edgecases || "", "Edge case 1");
});

Deno.test("parseJSDoc - should return null for missing JSDoc", () => {
  const source = `
export function run() {
  // No JSDoc comment
}
  `;

  const doc = parseJSDoc(source);
  assertEquals(doc, null);
});

Deno.test("parseJSDoc - should return null for JSDoc without @operation tag", () => {
  const source = `
/**
 * @description Some description
 */
export function run() {}
  `;

  const doc = parseJSDoc(source);
  assertEquals(doc, null);
});

Deno.test("parseJSDoc - should handle multiline values", () => {
  const source = `
/**
 * @operation test_op
 * @description Line 1
 * Line 2
 * Line 3
 *
 * @purpose
 * - Item 1
 * - Item 2
 * - Item 3
 */
export function run() {}
  `;

  const doc = parseJSDoc(source);
  assertStringIncludes(doc?.description || "", "Line 1");
  assertStringIncludes(doc?.description || "", "Line 2");
  assertStringIncludes(doc?.description || "", "Line 3");
  assertStringIncludes(doc?.purpose || "", "Item 1");
  assertStringIncludes(doc?.purpose || "", "Item 3");
});

Deno.test("parseJSDoc - should handle multiple @example tags", () => {
  const source = `
/**
 * @operation test_multi_example
 * @description Test with multiple examples
 *
 * @example
 * First example
 * with multiple lines
 *
 * @example
 * Second example
 * also multiline
 *
 * @example
 * Third example here
 */
export function run() {}
  `;

  const doc = parseJSDoc(source);

  assertEquals(doc?.examples?.length, 3);
  assertStringIncludes(doc?.examples?.[0] || "", "First example");
  assertStringIncludes(doc?.examples?.[1] || "", "Second example");
  assertStringIncludes(doc?.examples?.[2] || "", "Third example");
});

Deno.test("generateMarkdown - should create valid markdown structure", () => {
  const opDoc = {
    filename: "04_transformation.ts",
    operationId: "04_transformation",
    doc: {
      operation: "04_transformation",
      category: "Data Enrichment",
      description: "Test description",
      purpose: "Test purpose",
      input: "Test input",
      output: "Test output",
      rules: "1. Rule one\n2. Rule two",
      examples: ["Example code"],
      edgecases: "Edge cases",
    },
  };

  const md = generateMarkdown(opDoc);

  assertStringIncludes(md, "# 04_transformation");
  assertStringIncludes(md, "**Category:** Data Enrichment");
  assertStringIncludes(md, "## Description");
  assertStringIncludes(md, "Test description");
  assertStringIncludes(md, "## Purpose");
  assertStringIncludes(md, "## Input");
  assertStringIncludes(md, "## Output");
  assertStringIncludes(md, "## Transformation Rules");
  assertStringIncludes(md, "## Example");
  assertStringIncludes(md, "## Edge Cases");
  assertStringIncludes(md, "src/ops/04_transformation.ts");
});

Deno.test("generateMarkdown - should handle optional fields", () => {
  const opDoc = {
    filename: "simple.ts",
    operationId: "simple",
    doc: {
      operation: "simple_op",
      description: "Simple description",
    },
  };

  const md = generateMarkdown(opDoc);

  assertStringIncludes(md, "# simple_op");
  assertStringIncludes(md, "Simple description");
  // Should not include sections for missing fields
  assertEquals(md.includes("## Purpose"), false);
  assertEquals(md.includes("## Input"), false);
});

Deno.test("generateMarkdown - should render multiple examples", () => {
  const opDoc = {
    filename: "multi_example.ts",
    operationId: "multi_example",
    doc: {
      operation: "multi_example_op",
      description: "Operation with multiple examples",
      examples: [
        "First example code",
        "Second example code",
        "Third example code",
      ],
    },
  };

  const md = generateMarkdown(opDoc);

  assertStringIncludes(md, "## Examples");
  assertStringIncludes(md, "### Example 1");
  assertStringIncludes(md, "First example code");
  assertStringIncludes(md, "### Example 2");
  assertStringIncludes(md, "Second example code");
  assertStringIncludes(md, "### Example 3");
  assertStringIncludes(md, "Third example code");
});

Deno.test("generateIndex - should create index with all operations", () => {
  const opDocs = [
    {
      filename: "01_validation.ts",
      operationId: "01_validation",
      doc: {
        operation: "01_validation",
        category: "Data Quality",
        description: "Validates data",
      },
    },
    {
      filename: "02_normalization.ts",
      operationId: "02_normalization",
      doc: {
        operation: "02_normalization",
        category: "Data Quality",
        description: "Normalizes data",
      },
    },
  ];

  const index = generateIndex(opDocs);

  assertStringIncludes(index, "# GuidedMapping Documentation");
  assertStringIncludes(index, "[01_validation](./operations/01_validation.md)");
  assertStringIncludes(index, "[02_normalization](./operations/02_normalization.md)");
  assertStringIncludes(index, "**Category:** Data Quality");
  assertStringIncludes(index, "Validates data");
  assertStringIncludes(index, "Normalizes data");
});

Deno.test("extractDocs - should parse fixture files", async () => {
  const fixtureDir = "tests/fixtures/docs";
  const tempOutDir = await Deno.makeTempDir();

  try {
    const result = await extractDocs(fixtureDir, tempOutDir, false);

    assertEquals(result.success, true);
    assertEquals(result.docs.length, 1); // Only sample_operation.ts has JSDoc

    const sampleDoc = result.docs.find((d) =>
      d.filename === "sample_operation.ts"
    );
    assertEquals(sampleDoc?.doc.operation, "99_sample_operation");
    assertEquals(sampleDoc?.doc.category, "Testing");

    // Verify files were created
    const indexExists = await Deno.stat(`${tempOutDir}/index.md`).then(() =>
      true
    ).catch(() => false);
    assertEquals(indexExists, true);

    const opDocExists = await Deno.stat(
      `${tempOutDir}/operations/sample_operation.md`,
    ).then(() => true).catch(() => false);
    assertEquals(opDocExists, true);
  } finally {
    await Deno.remove(tempOutDir, { recursive: true });
  }
});

Deno.test("extractDocs - check mode should not write files", async () => {
  const fixtureDir = "tests/fixtures/docs";
  const tempOutDir = await Deno.makeTempDir();

  try {
    const result = await extractDocs(fixtureDir, tempOutDir, true);

    assertEquals(result.success, true);

    // Verify no files were created
    const indexExists = await Deno.stat(`${tempOutDir}/index.md`).then(() =>
      true
    ).catch(() => false);
    assertEquals(indexExists, false);
  } finally {
    await Deno.remove(tempOutDir, { recursive: true });
  }
});

Deno.test("parseJSDoc - should handle real 04_transformation.ts", async () => {
  const content = await Deno.readTextFile("src/ops/04_transformation.ts");
  const doc = parseJSDoc(content);

  assertEquals(doc?.operation, "04_transformation");
  assertEquals(doc?.category, "Data Enrichment");
  assertStringIncludes(
    doc?.description || "",
    "Derives new fields from existing data",
  );
  assertStringIncludes(doc?.purpose || "", "fullName");
  assertStringIncludes(doc?.rules || "", "FirstName");
  assertStringIncludes(doc?.examples?.[0] || "", "Jane");
  assertStringIncludes(doc?.edgecases || "", "Missing FirstName");
});
