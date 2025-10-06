import { RunContext } from "../common/ctx.ts";
import {
  getOperationsInRun,
  loadCorpusData,
  loadOperationData,
  loadOperationReport,
} from "../common/snapshot.ts";
import { generateInputOutputVisualization } from "./input_output.ts";

/**
 * Generate all visualizations for a completed pipeline run
 */
export async function generateAllVisualizations(
  ctx: RunContext,
): Promise<void> {
  console.log(`\n📊 Generating visualizations...`);

  // Get all operations that ran
  const operations = await getOperationsInRun(ctx.outDir);

  if (operations.length === 0) {
    console.log(`⚠️  No operations found in ${ctx.outDir}`);
    return;
  }

  console.log(`Found ${operations.length} operations to visualize`);

  // Ensure visualization directory exists
  await Deno.mkdir("docs/visualizations", { recursive: true });

  let vizCount = 0;

  for (let i = 0; i < operations.length; i++) {
    const op = operations[i];

    try {
      // Load input data (from previous operation or corpus)
      let inputData;
      if (i === 0) {
        inputData = await loadCorpusData(ctx.domain);
      } else {
        inputData = await loadOperationData(ctx.outDir, operations[i - 1]);
      }

      // Load output data and report for current operation
      const outputData = await loadOperationData(ctx.outDir, op);
      const report = await loadOperationReport(ctx.outDir, op);

      // Generate input-output visualization
      const markdown = generateInputOutputVisualization(
        op,
        inputData,
        outputData,
        report,
        {
          runDir: ctx.outDir,
          timestamp: ctx.now,
          seed: ctx.seed,
        },
      );

      // Write visualization file
      const opDir = `docs/visualizations/${op}`;
      await Deno.mkdir(opDir, { recursive: true });
      await Deno.writeTextFile(`${opDir}/input-output.md`, markdown);

      console.log(`  ✓ ${op}/input-output.md`);
      vizCount++;
    } catch (error) {
      console.error(`  ✗ ${op}: ${error.message}`);
    }
  }

  // Generate index
  await generateIndex(operations);

  console.log(`\n✅ Generated ${vizCount} visualizations in docs/visualizations/`);
}

/**
 * Generate index.md with links to all visualizations
 */
async function generateIndex(operations: string[]): Promise<void> {
  let md = `# GuidedMapping Operation Visualizations\n\n`;
  md += `Auto-generated visualizations showing input/output transformations for each operation.\n\n`;
  md += `**Last generated:** ${new Date().toISOString()}\n\n`;
  md += `---\n\n`;

  md += `## Available Visualizations\n\n`;

  for (const op of operations) {
    md += `### [${op}](/visualizations/${op}/input-output/)\n\n`;
    md += `- **[Input → Output Comparison](/visualizations/${op}/input-output/)** - Sample record transformation\n\n`;
  }

  md += `---\n\n`;
  md += `## How to Generate\n\n`;
  md += `Run pipeline with visualization flag:\n\n`;
  md += `\`\`\`bash\n`;
  md += `deno task salesforce --generate-viz\n`;
  md += `# or\n`;
  md += `deno run -A src/runners/run_pipeline.ts salesforce --generate-viz\n`;
  md += `\`\`\`\n\n`;

  md += `---\n\n`;
  md += `*See [Pipeline Architecture](/pipeline-architecture/) for complete pipeline overview*\n`;

  await Deno.writeTextFile("docs/visualizations/index.md", md);
  console.log(`  ✓ index.md`);
}
