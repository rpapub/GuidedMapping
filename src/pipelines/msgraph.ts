import { RunContext } from "../common/ctx.ts";
import { loadArray, writeJSON, writeReport } from "../common/io.ts";
import { DataArray } from "../common/types.ts";
import * as validation from "../ops/01_validation.ts";
import * as normalization from "../ops/02_normalization.ts";
import * as deduplication from "../ops/03_deduplication.ts";
import * as transformation from "../ops/04_transformation.ts";
import * as filterSort from "../ops/06_filter_sort.ts";
import * as redaction from "../ops/08_redaction.ts";
import * as responseConstruct from "../ops/09_response_construct.ts";
import * as persistence from "../ops/10_persistence.ts";
import * as lineage from "../ops/11_lineage_observability.ts";
import { log } from "../common/log.ts";

export async function run(ctx: RunContext): Promise<void> {
  log("INFO", "Starting MS Graph pipeline", { domain: ctx.domain });

  let data = await loadArray("corpus/messaging/msgraph/messages.json") as DataArray;

  const schemaPath = "corpus/messaging/msgraph/schemas/message.schema.json";
  const result1 = await validation.run(data, ctx, schemaPath);
  await writeJSON(ctx, "01_validation", "Messages", result1.data);
  await writeReport(ctx, "01_validation", "report", result1.report);
  data = result1.data;

  const result2 = normalization.run(data, ctx);
  await writeJSON(ctx, "02_normalization", "Messages", result2.data);
  await writeReport(ctx, "02_normalization", "report", result2.report);
  data = result2.data;

  const result3 = deduplication.run(data, ctx, ["id"]);
  await writeJSON(ctx, "03_deduplication", "Messages", result3.data);
  await writeReport(ctx, "03_deduplication", "report", result3.report);
  data = result3.data;

  const result4 = transformation.run(data, ctx);
  await writeJSON(ctx, "04_transformation", "Messages", result4.data);
  await writeReport(ctx, "04_transformation", "report", result4.report);
  data = result4.data;

  const result6 = filterSort.run(
    data,
    ctx,
    (r) => r.isRead === false,
    "receivedDateTime",
  );
  await writeJSON(ctx, "06_filter_sort", "UnreadMessages", result6.data);
  await writeReport(ctx, "06_filter_sort", "report", result6.report);
  data = result6.data;

  const result8 = redaction.run(data, ctx, ["from"]);
  await writeJSON(ctx, "08_redaction", "Messages", result8.data);
  await writeReport(ctx, "08_redaction", "report", result8.report);
  data = result8.data;

  const result9 = responseConstruct.run(data, ctx);
  await writeJSON(ctx, "09_response", "Messages", result9.data);
  await writeReport(ctx, "09_response", "report", result9.report);
  data = result9.data;

  const result10 = await persistence.run(data, ctx, "final_messages");
  await writeReport(ctx, "10_persistence", "report", result10.report);

  const result11 = lineage.run(data, ctx, "msgraph_pipeline", {
    totalStages: 9,
  });
  await writeJSON(ctx, "11_lineage", "lineage_summary", result11.report);

  log("INFO", "MS Graph pipeline completed", {
    outputDir: ctx.outDir,
    recordCount: data.length,
  });
}
