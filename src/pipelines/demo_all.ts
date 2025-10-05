import { RunContext } from "../common/ctx.ts";
import * as salesforce from "./salesforce.ts";
import * as msgraph from "./msgraph.ts";
import { log } from "../common/log.ts";

export async function run(ctx: RunContext): Promise<void> {
  log("INFO", "Starting multi-domain demo pipeline");

  const sfCtx = { ...ctx, domain: "salesforce" };
  await salesforce.run(sfCtx);

  const mgCtx = { ...ctx, domain: "msgraph" };
  await msgraph.run(mgCtx);

  log("INFO", "Multi-domain demo completed", { outputDir: ctx.outDir });
}
