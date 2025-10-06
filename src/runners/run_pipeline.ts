import { ctxFromCli } from "../common/ctx.ts";
import { snapshotLatest } from "../common/io.ts";
import { log, getLogs } from "../common/log.ts";
import * as salesforce from "../pipelines/salesforce.ts";
import * as msgraph from "../pipelines/msgraph.ts";
import * as demoAll from "../pipelines/demo_all.ts";
import { generateAllVisualizations } from "../visualizers/generator.ts";

const domain = Deno.args[0];

if (!domain) {
  console.error("Usage: deno run -A run_pipeline.ts <domain> [--seed=<seed>] [--generate-viz]");
  console.error("Domains: salesforce, msgraph, demo_all");
  console.error("Flags:");
  console.error("  --seed=<seed>      Set deterministic seed");
  console.error("  --generate-viz     Generate visualizations after pipeline run");
  Deno.exit(1);
}

const ctx = await ctxFromCli(domain);

log("INFO", "Initializing pipeline", { domain, seed: ctx.seed, generateViz: ctx.generateViz });

const startTime = performance.now();

try {
  if (domain === "salesforce") {
    await salesforce.run(ctx);
  } else if (domain === "msgraph") {
    await msgraph.run(ctx);
  } else if (domain === "demo_all") {
    await demoAll.run(ctx);
  } else {
    throw new Error(`Unknown domain: ${domain}`);
  }

  const duration = performance.now() - startTime;
  log("INFO", "Pipeline completed successfully", { duration: `${duration.toFixed(2)}ms` });

  await Deno.writeTextFile(
    `${ctx.outDir}/run_log.json`,
    JSON.stringify(getLogs(), null, 2),
  );

  await snapshotLatest(ctx);

  console.log(`\nOutput directory: ${ctx.outDir}`);

  // Generate visualizations if requested
  if (ctx.generateViz) {
    await generateAllVisualizations(ctx);
  }
} catch (error) {
  log("ERROR", "Pipeline failed", { error: String(error) });
  Deno.exit(1);
}
