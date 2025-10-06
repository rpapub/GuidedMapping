import { RunContext } from "../../../src/common/ctx.ts";
import { DataArray, OperationResult } from "../../../src/common/types.ts";

/**
 * @operation 99_sample_operation
 * @category Testing
 * @description A sample operation for testing documentation extraction
 *
 * @purpose
 * - Test the documentation extraction tool
 * - Verify JSDoc parsing works correctly
 * - Ensure markdown generation is accurate
 *
 * @input
 * - DataArray: Array of test records
 * - RunContext: Test execution context
 *
 * @output
 * - data: Processed test records
 * - report: Test operation report
 *
 * @rules
 * 1. First rule for testing
 * 2. Second rule for testing
 * 3. Third rule with special characters: @#$%
 *
 * @example
 * Input:
 *   { "id": 1, "name": "Test" }
 * Output:
 *   { "id": 1, "name": "Test", "processed": true }
 *
 * @edgecases
 * - Empty input array
 * - Null values in records
 * - Missing required fields
 */
export function run(input: DataArray, ctx: RunContext): OperationResult {
  return {
    data: input,
    report: {
      operation: "sample",
      seed: ctx.seed,
    },
  };
}
