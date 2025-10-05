import { z } from "zod";
import { ValidationReport } from "./types.ts";
import { loadJSON } from "./io.ts";

export async function validateAgainstSchema(
  data: unknown,
  schemaPath: string,
): Promise<ValidationReport> {
  try {
    const schemaObj = await loadJSON(schemaPath) as Record<string, unknown>;
    const zodSchema = buildZodFromJsonSchema(schemaObj);

    const records = Array.isArray(data) ? data : [data];
    const errors: Array<{ path: string; message: string }> = [];

    for (let i = 0; i < records.length; i++) {
      try {
        zodSchema.parse(records[i]);
      } catch (e) {
        if (e instanceof z.ZodError) {
          for (const issue of e.errors) {
            errors.push({
              path: `[${i}].${issue.path.join(".")}`,
              message: issue.message,
            });
          }
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      recordCount: records.length,
    };
  } catch {
    return {
      valid: false,
      errors: [{ path: "schema", message: "Failed to load or parse schema" }],
      recordCount: 0,
    };
  }
}

function buildZodFromJsonSchema(schema: Record<string, unknown>): z.ZodTypeAny {
  const props = schema.properties as Record<string, Record<string, unknown>> ||
    {};
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const [key, value] of Object.entries(props)) {
    const type = value.type as string;
    if (type === "string") {
      shape[key] = z.string().optional();
    } else if (type === "number") {
      shape[key] = z.number().optional();
    } else if (type === "boolean") {
      shape[key] = z.boolean().optional();
    } else if (type === "array") {
      shape[key] = z.array(z.unknown()).optional();
    } else {
      shape[key] = z.unknown().optional();
    }
  }

  return z.object(shape).passthrough();
}
