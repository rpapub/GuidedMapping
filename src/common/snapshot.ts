import { DataArray } from "./types.ts";
import { loadJSON } from "./io.ts";

/**
 * Load data output from a specific operation in a pipeline run
 */
export async function loadOperationData(
  runDir: string,
  operation: string,
): Promise<DataArray> {
  // Try common output file patterns
  const patterns = [
    `${runDir}/${operation}/data.json`,
    `${runDir}/${operation}/Account.json`,
    `${runDir}/${operation}/Messages.json`,
    `${runDir}/${operation}/Contact.json`,
  ];

  for (const path of patterns) {
    try {
      const data = await loadJSON(path);
      if (Array.isArray(data)) {
        return data as DataArray;
      }
    } catch {
      // Continue to next pattern
    }
  }

  // If no data file found, return empty array
  return [];
}

/**
 * Load operation report/metrics
 */
export async function loadOperationReport(
  runDir: string,
  operation: string,
): Promise<Record<string, unknown>> {
  try {
    const report = await loadJSON(`${runDir}/${operation}/report.json`);
    return report as Record<string, unknown>;
  } catch {
    return {};
  }
}

/**
 * Load corpus input data for a specific domain
 */
export async function loadCorpusData(domain: string): Promise<DataArray> {
  const corpusPaths: Record<string, string> = {
    salesforce: "corpus/salesforce/Account_array.json",
    msgraph: "corpus/messaging/msgraph/messages_array.json",
  };

  const path = corpusPaths[domain];
  if (!path) {
    return [];
  }

  try {
    const data = await loadJSON(path);
    return Array.isArray(data) ? (data as DataArray) : [];
  } catch {
    return [];
  }
}

/**
 * Get list of all operations that have output in a run
 */
export async function getOperationsInRun(runDir: string): Promise<string[]> {
  const operations: string[] = [];

  try {
    for await (const entry of Deno.readDir(runDir)) {
      if (entry.isDirectory && entry.name.match(/^\d{2}_/)) {
        operations.push(entry.name);
      }
    }
  } catch {
    // Directory doesn't exist or can't be read
  }

  return operations.sort();
}
