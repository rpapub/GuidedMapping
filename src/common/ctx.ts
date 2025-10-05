export interface RunContext {
  domain: string;
  seed: string;
  now: string;
  outDir: string;
}

export async function ctxFromCli(domain: string): Promise<RunContext> {
  const args = Deno.args;
  let seed = "GuidedMapping-default";

  for (const arg of args) {
    if (arg.startsWith("--seed=")) {
      seed = arg.split("=")[1];
    }
  }

  const now = new Date().toISOString();
  const timestamp = now.replace(/:/g, "-").split(".")[0] + "Z";
  const outDir = `out/runs/${timestamp}`;

  await Deno.mkdir(outDir, { recursive: true });

  return { domain, seed, now, outDir };
}
