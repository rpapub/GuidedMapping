import { loadArray } from "../common/io.ts";
import { RunContext } from "../common/ctx.ts";
import { DataArray } from "../common/types.ts";

const opName = Deno.args[0];
const filePath = Deno.args[1];

if (!opName || !filePath) {
  console.error("Usage: deno run -A run_op.ts <operation> <file_path>");
  console.error("Example: deno run -A run_op.ts 02_normalization corpus/salesforce/Account_array.json");
  Deno.exit(1);
}

const ctx: RunContext = {
  domain: "single_op",
  seed: "single-op-seed",
  now: new Date().toISOString(),
  outDir: "out/single_op",
};

try {
  const data = await loadArray(filePath) as DataArray;
  console.log(`Loaded ${data.length} records from ${filePath}`);

  const opModule = await import(`../ops/${opName}.ts`);
  const result = await opModule.run(data, ctx);

  console.log(`\nOperation: ${opName}`);
  console.log(`Output count: ${result.data.length}`);
  console.log(`\nReport:`);
  console.log(JSON.stringify(result.report, null, 2));

  if (result.data.length > 0 && result.data.length <= 3) {
    console.log(`\nSample output:`);
    console.log(JSON.stringify(result.data, null, 2));
  }
} catch (error) {
  console.error(`Error: ${error}`);
  Deno.exit(1);
}
