export interface RunContext {
  domain: string;
  seed: string;
  now: string;
  outDir: string;
  generateViz?: boolean;
}

export async function ctxFromCli(domain: string): Promise<RunContext> {
  const args = Deno.args;
  let seed = "GuidedMapping-default";
  let generateViz = false;

  for (const arg of args) {
    if (arg.startsWith("--seed=")) {
      seed = arg.split("=")[1];
    }
    if (arg === "--generate-viz" || arg === "--visualize" || arg === "-v") {
      generateViz = true;
    }
  }

  const now = new Date().toISOString();
  const timestamp = now.replace(/:/g, "-").split(".")[0] + "Z";
  const outDir = `out/runs/${timestamp}`;

  await Deno.mkdir(outDir, { recursive: true });

  return { domain, seed, now, outDir, generateViz };
}
