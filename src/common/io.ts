import { RunContext } from "./ctx.ts";

export async function loadJSON(path: string): Promise<unknown> {
  const text = await Deno.readTextFile(path);
  return JSON.parse(text);
}

export async function loadArray(path: string): Promise<unknown[]> {
  const data = await loadJSON(path);
  return Array.isArray(data) ? data : [];
}

export async function writeJSON(
  ctx: RunContext,
  stage: string,
  name: string,
  data: unknown,
): Promise<void> {
  const dir = `${ctx.outDir}/${stage}`;
  await Deno.mkdir(dir, { recursive: true });
  const path = `${dir}/${name}.json`;
  await Deno.writeTextFile(path, JSON.stringify(data, null, 2));
}

export async function writeReport(
  ctx: RunContext,
  stage: string,
  name: string,
  report: unknown,
): Promise<void> {
  const dir = `${ctx.outDir}/${stage}`;
  await Deno.mkdir(dir, { recursive: true });
  const path = `${dir}/${name}.json`;
  await Deno.writeTextFile(path, JSON.stringify(report, null, 2));
}

export async function snapshotLatest(ctx: RunContext): Promise<void> {
  const latestPath = "out/latest";
  try {
    await Deno.remove(latestPath);
  } catch {
    // Ignore if doesn't exist
  }

  // Try symlink, but fall back to writing path file on Windows
  try {
    await Deno.symlink(ctx.outDir, latestPath);
  } catch (error) {
    // Symlink failed (likely Windows permissions), write path file instead
    try {
      await Deno.writeTextFile(`${latestPath}.txt`, ctx.outDir);
    } catch {
      // If both fail, just continue - not critical
    }
  }
}
