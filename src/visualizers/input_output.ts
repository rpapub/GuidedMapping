import { DataArray } from "../common/types.ts";

/**
 * Generate input-output comparison visualization markdown
 */
export function generateInputOutputVisualization(
  operation: string,
  inputData: DataArray,
  outputData: DataArray,
  report: Record<string, unknown>,
  metadata: { runDir: string; timestamp: string; seed: string },
): string {
  const sampleInput = inputData.slice(0, 1)[0] || {};
  const sampleOutput = outputData.slice(0, 1)[0] || {};

  let md = `# ${operation}: Input → Output Comparison\n\n`;

  md += `**Auto-generated from:** \`${metadata.runDir}\`\n`;
  md += `**Timestamp:** ${metadata.timestamp}\n`;
  md += `**Seed:** ${metadata.seed}\n\n`;

  md += `---\n\n`;

  // Sample record transformation
  md += `## Sample Record Transformation\n\n`;

  md += `### Input Record\n\n`;
  md += `\`\`\`json\n${JSON.stringify(sampleInput, null, 2)}\n\`\`\`\n\n`;

  md += `### Output Record\n\n`;
  md += `\`\`\`json\n${JSON.stringify(sampleOutput, null, 2)}\n\`\`\`\n\n`;

  // Field changes analysis
  md += `## Field Changes\n\n`;
  md += generateFieldChangesTable(sampleInput, sampleOutput);
  md += `\n`;

  // Statistics from report
  md += `## Statistics\n\n`;
  md += generateStatistics(inputData, outputData, report);
  md += `\n`;

  md += `---\n\n`;
  md += `*Auto-generated visualization • [View operation documentation](../../operations/${operation}.md)*\n`;

  return md;
}

/**
 * Generate field changes comparison table
 */
function generateFieldChangesTable(
  input: Record<string, unknown>,
  output: Record<string, unknown>,
): string {
  const inputFields = new Set(Object.keys(input));
  const outputFields = new Set(Object.keys(output));

  const allFields = new Set([...inputFields, ...outputFields]);

  let table = `| Field | Status | Note |\n`;
  table += `|-------|--------|------|\n`;

  for (const field of Array.from(allFields).sort()) {
    const inInput = inputFields.has(field);
    const inOutput = outputFields.has(field);

    if (inInput && inOutput) {
      if (input[field] !== output[field]) {
        table += `| \`${field}\` | Modified | Value changed |\n`;
      } else {
        table += `| \`${field}\` | Preserved | Unchanged |\n`;
      }
    } else if (!inInput && inOutput) {
      table += `| \`${field}\` | **Added** | New field |\n`;
    } else if (inInput && !inOutput) {
      table += `| \`${field}\` | **Removed** | Field dropped |\n`;
    }
  }

  return table;
}

/**
 * Generate statistics section
 */
function generateStatistics(
  inputData: DataArray,
  outputData: DataArray,
  report: Record<string, unknown>,
): string {
  let stats = ``;

  stats += `- **Input records:** ${inputData.length}\n`;
  stats += `- **Output records:** ${outputData.length}\n`;

  if (inputData.length > 0) {
    const inputFields = Object.keys(inputData[0] || {});
    stats += `- **Input fields per record:** ${inputFields.length}\n`;
  }

  if (outputData.length > 0) {
    const outputFields = Object.keys(outputData[0] || {});
    stats += `- **Output fields per record:** ${outputFields.length}\n`;
  }

  // Add report metrics if available
  if (report.duplicatesRemoved !== undefined) {
    stats += `- **Duplicates removed:** ${report.duplicatesRemoved}\n`;
  }

  if (report.filteredOut !== undefined) {
    stats += `- **Records filtered out:** ${report.filteredOut}\n`;
  }

  if (report.validCount !== undefined && report.errorCount !== undefined) {
    stats += `- **Valid records:** ${report.validCount}\n`;
    stats += `- **Invalid records:** ${report.errorCount}\n`;
  }

  return stats;
}
