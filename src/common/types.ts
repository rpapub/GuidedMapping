export type RecordMap = Record<string, unknown>;
export type DataArray = RecordMap[];

export interface OperationResult {
  data: DataArray;
  report: Record<string, unknown>;
}

export interface ValidationReport {
  valid: boolean;
  errors: Array<{ path: string; message: string }>;
  recordCount: number;
}

export interface LineageEntry {
  operation: string;
  timestamp: string;
  inputCount: number;
  outputCount: number;
  duration: number;
  metadata: Record<string, unknown>;
}
