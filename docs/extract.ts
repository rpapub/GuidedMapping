/**
 * Documentation extraction tool for GuidedMapping operations
 * Parses JSDoc-style comments from operation files and generates markdown documentation
 */

interface DocSection {
  operation: string;
  category?: string;
  description?: string;
  purpose?: string;
  input?: string;
  output?: string;
  rules?: string;
  examples?: string[];
  edgecases?: string;
}

interface OperationDoc {
  filename: string;
  operationId: string;
  doc: DocSection;
}

/**
 * Parse JSDoc comment block from source code
 */
export function parseJSDoc(content: string): DocSection | null {
  const jsdocRegex = /\/\*\*\s*([\s\S]*?)\*\//;
  const match = content.match(jsdocRegex);

  if (!match) {
    return null;
  }

  const commentBlock = match[1];
  const doc: DocSection = { operation: "", examples: [] };

  // Parse each @tag section (only match @ at start of line after *)
  const tagRegex = /(?:^|\n)\s*\*?\s*@(\w+)\s*([\s\S]*?)(?=\n\s*\*?\s*@\w+|$)/g;
  let tagMatch;

  while ((tagMatch = tagRegex.exec(commentBlock)) !== null) {
    const tag = tagMatch[1];
    const value = tagMatch[2]
      .split("\n")
      .map((line) => line.replace(/^\s*\*\s?/, "")) // Remove leading * from each line
      .join("\n")
      .trim();

    if (tag === "operation") doc.operation = value;
    else if (tag === "category") doc.category = value;
    else if (tag === "description") doc.description = value;
    else if (tag === "purpose") doc.purpose = value;
    else if (tag === "input") doc.input = value;
    else if (tag === "output") doc.output = value;
    else if (tag === "rules") doc.rules = value;
    else if (tag === "example") doc.examples!.push(value);
    else if (tag === "edgecases") doc.edgecases = value;
  }

  return doc.operation ? doc : null;
}

/**
 * Generate markdown content from parsed documentation
 */
export function generateMarkdown(opDoc: OperationDoc): string {
  const { doc } = opDoc;
  let md = `# ${doc.operation}\n\n`;

  if (doc.category) {
    md += `**Category:** ${doc.category}\n\n`;
  }

  if (doc.description) {
    md += `## Description\n\n${doc.description}\n\n`;
  }

  if (doc.purpose) {
    md += `## Purpose\n\n${doc.purpose}\n\n`;
  }

  if (doc.input) {
    md += `## Input\n\n${doc.input}\n\n`;
  }

  if (doc.output) {
    md += `## Output\n\n${doc.output}\n\n`;
  }

  if (doc.rules) {
    md += `## Transformation Rules\n\n${doc.rules}\n\n`;
  }

  if (doc.examples && doc.examples.length > 0) {
    if (doc.examples.length === 1) {
      const example = doc.examples[0].trim();
      // Only add code fence if not already fenced
      const isFenced = example.startsWith("```");
      md += `## Example\n\n${isFenced ? example : "```typescript\n" + example + "\n```"}\n\n`;
    } else {
      md += `## Examples\n\n`;
      doc.examples.forEach((example, index) => {
        const trimmed = example.trim();
        const isFenced = trimmed.startsWith("```");
        md += `### Example ${index + 1}\n\n${isFenced ? trimmed : "```typescript\n" + trimmed + "\n```"}\n\n`;
      });
    }
  }

  if (doc.edgecases) {
    md += `## Edge Cases\n\n${doc.edgecases}\n\n`;
  }

  md += `---\n\n*Generated from: \`src/ops/${opDoc.filename}\`*\n`;

  return md;
}

/**
 * Generate index.md with links to all operation docs
 */
export function generateIndex(opDocs: OperationDoc[]): string {
  let md = `# GuidedMapping Documentation\n\n`;
  md += `Complete documentation for the GuidedMapping data transformation pipeline.\n\n`;

  md += `## Architecture & Pipeline\n\n`;
  md += `- **[Pipeline Architecture](/pipeline-architecture/)** - Visual overview of the 11-operation pipeline with Mermaid diagrams\n`;
  md += `- **[Operation Visualizations](/visualizations/)** - Auto-generated input/output comparisons from real pipeline runs\n\n`;

  md += `## Code Styleguide\n\n`;
  md += `- **[Styleguide Overview](/styleguide/readme)** - Coding standards and best practices\n`;
  md += `- **[Documentation Standards](/styleguide/01-documentation)** - JSDoc formatting and quality guidelines\n`;
  md += `- **[Visual Documentation Standards](/styleguide/02-visual-documentation)** - Diagram guidelines and visualization best practices\n\n`;

  md += `## Architecture Decision Records\n\n`;
  md += `- **[ADR-001: Documentation Strategy](/adr/adr-001-documentation-strategy)** - JSDoc-style documentation with automated extraction\n\n`;

  md += `## Operations Reference\n\n`;
  md += `Auto-generated documentation from JSDoc comments in operation source files.\n\n`;

  // Sort by operation ID
  const sorted = [...opDocs].sort((a, b) =>
    a.doc.operation.localeCompare(b.doc.operation)
  );

  for (const opDoc of sorted) {
    const operationSlug = opDoc.operationId;
    const category = opDoc.doc.category || "General";
    const description = opDoc.doc.description || "No description";

    md += `### [${opDoc.doc.operation}](/operations/${operationSlug})\n\n`;
    md += `**Category:** ${category}\n\n`;
    md += `${description}\n\n`;
  }

  md += `\n---\n\n`;
  md += `*Last generated: ${new Date().toISOString()}*\n`;

  return md;
}

/**
 * Main extraction function
 */
export async function extractDocs(
  opsDir: string,
  outDir: string,
  checkOnly = false,
): Promise<{ success: boolean; docs: OperationDoc[] }> {
  const opDocs: OperationDoc[] = [];

  // Find all operation files
  const files: string[] = [];
  for await (const entry of Deno.readDir(opsDir)) {
    if (entry.isFile && entry.name.endsWith(".ts")) {
      files.push(entry.name);
    }
  }

  // Parse each file
  for (const filename of files.sort()) {
    const filepath = `${opsDir}/${filename}`;
    const content = await Deno.readTextFile(filepath);
    const doc = parseJSDoc(content);

    if (doc) {
      const operationId = filename.replace(".ts", "");
      opDocs.push({ filename, operationId, doc });
      console.log(`✓ Parsed ${filename}: ${doc.operation}`);
    } else {
      console.log(`⚠ No JSDoc found in ${filename}`);
    }
  }

  if (checkOnly) {
    console.log(`\nCheck complete: ${opDocs.length} operations documented`);
    return { success: true, docs: opDocs };
  }

  // Generate markdown files
  await Deno.mkdir(`${outDir}/operations`, { recursive: true });

  for (const opDoc of opDocs) {
    const markdown = generateMarkdown(opDoc);
    const outFile = `${outDir}/operations/${opDoc.operationId}.md`;
    await Deno.writeTextFile(outFile, markdown);
    console.log(`✓ Generated ${outFile}`);
  }

  // Generate index
  const indexMd = generateIndex(opDocs);
  await Deno.writeTextFile(`${outDir}/index.md`, indexMd);
  console.log(`✓ Generated ${outDir}/index.md`);

  console.log(`\n✅ Documentation extraction complete: ${opDocs.length} operations`);

  return { success: true, docs: opDocs };
}

// CLI interface
if (import.meta.main) {
  const args = Deno.args;
  const checkOnly = args.includes("--check");

  const opsDir = "src/ops";
  const outDir = "docs";

  try {
    const result = await extractDocs(opsDir, outDir, checkOnly);
    Deno.exit(result.success ? 0 : 1);
  } catch (error) {
    console.error("❌ Error:", error.message);
    Deno.exit(1);
  }
}
