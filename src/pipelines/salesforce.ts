import { RunContext } from "../common/ctx.ts";
import { loadArray, writeJSON, writeReport } from "../common/io.ts";
import { DataArray } from "../common/types.ts";
import * as validation from "../ops/01_validation.ts";
import * as normalization from "../ops/02_normalization.ts";
import * as deduplication from "../ops/03_deduplication.ts";
import * as transformation from "../ops/04_transformation.ts";
import * as filterSort from "../ops/06_filter_sort.ts";
import * as aggregation from "../ops/07_aggregation_window.ts";
import * as redaction from "../ops/08_redaction.ts";
import * as responseConstruct from "../ops/09_response_construct.ts";
import * as persistence from "../ops/10_persistence.ts";
import * as lineage from "../ops/11_lineage_observability.ts";
import { log } from "../common/log.ts";

export async function run(ctx: RunContext): Promise<void> {
  log("INFO", "Starting Salesforce pipeline", { domain: ctx.domain });

  let data = await loadArray("corpus/salesforce/Account_array.json") as DataArray;

  const schemaPath = "corpus/salesforce/schemas/Account.schema.json";
  const result1 = await validation.run(data, ctx, schemaPath);
  await writeJSON(ctx, "01_validation", "Account", result1.data);
  await writeReport(ctx, "01_validation", "report", result1.report);
  data = result1.data;

  const result2 = normalization.run(data, ctx);
  await writeJSON(ctx, "02_normalization", "Account", result2.data);
  await writeReport(ctx, "02_normalization", "report", result2.report);
  data = result2.data;

  const result3 = deduplication.run(data, ctx, ["id"]);
  await writeJSON(ctx, "03_deduplication", "Account", result3.data);
  await writeReport(ctx, "03_deduplication", "report", result3.report);
  data = result3.data;

  const result4 = transformation.run(data, ctx);
  await writeJSON(ctx, "04_transformation", "Account", result4.data);
  await writeReport(ctx, "04_transformation", "report", result4.report);
  data = result4.data;

  const result6 = filterSort.run(data, ctx, undefined, "name");
  await writeJSON(ctx, "06_filter_sort", "Account", result6.data);
  await writeReport(ctx, "06_filter_sort", "report", result6.report);
  data = result6.data;

  const result7 = aggregation.run(data, ctx, "Industry");
  await writeJSON(ctx, "07_aggregation", "Account_by_Industry", result7.data);
  await writeReport(ctx, "07_aggregation", "report", result7.report);

  const result8 = redaction.run(data, ctx, ["email", "Email"]);
  await writeJSON(ctx, "08_redaction", "Account", result8.data);
  await writeReport(ctx, "08_redaction", "report", result8.report);
  data = result8.data;

  const result9 = responseConstruct.run(data, ctx);
  await writeJSON(ctx, "09_response", "Account", result9.data);
  await writeReport(ctx, "09_response", "report", result9.report);
  data = result9.data;

  const result10 = await persistence.run(data, ctx, "final_accounts");
  await writeReport(ctx, "10_persistence", "report", result10.report);

  const result11 = lineage.run(data, ctx, "salesforce_pipeline", {
    totalStages: 10,
  });
  await writeJSON(ctx, "11_lineage", "lineage_summary", result11.report);

  log("INFO", "Salesforce pipeline completed", {
    outputDir: ctx.outDir,
    recordCount: data.length,
  });
}
