# TokenWise – Automated Tests

## 1. Testing Overview

TokenWise uses Vitest to test its cost calculation and optimization logic.

The automated tests verify monthly cost calculations, prompt caching, batch processing, smart routing, committed capacity discounts, and prevention of double-counting.

## 2. Testing Framework

- Framework: Vitest
- Language: TypeScript
- Test file: `frontend/src/costEngine.test.ts`

## 3. Implemented Cost Engine Tests

| No. | Test Case | Expected Result |
|---|---|---|
| 1 | Original monthly cost calculation | Calculates the expected monthly cost |
| 2 | Prompt caching savings | Calculates savings using cached input pricing |
| 3 | Batch processing savings | Applies the configured batch discount |
| 4 | Combined cache and batch processing | Calculates both discounts together |
| 5 | Unavailable model pricing | Returns null when pricing is unavailable |
| 6 | Workload savings calculation | Calculates original cost, optimized cost, and individual savings |
| 7 | Smart routing savings | Identifies a routing model and calculates routing savings |
| 8 | Committed capacity discount | Applies a 20% capacity discount without double-counting |

## 4. Test Execution

Run the following commands from the frontend directory:

```bash
cd frontend
npm test
```

## 5. Current Test Results

Latest previously verified test run:

```text
✓ src/costEngine.test.ts
✓ 8 tests passed
```

All eight implemented cost engine test cases are included in the test file.

## 6. Test Coverage

| Area | Status |
|---|---|
| Original monthly cost | Tested |
| Prompt caching | Tested |
| Batch processing | Tested |
| Combined caching and batch | Tested |
| Unavailable pricing | Tested |
| Workload savings | Tested |
| Smart routing | Tested |
| Capacity discount | Tested |
| LLM output validation | Pending |

## 7. Future Testing

Additional tests can be added for:

- Zero and negative input values.
- Missing workload fields.
- Unsupported model names.
- Invalid percentage values.
- Multiple workload calculations.
- LLM timeout and fallback behavior.
- Valid and invalid structured LLM output.

## 8. Conclusion

The current Vitest suite contains eight cost engine tests covering the main cost calculation and optimization scenarios. LLM output validation tests remain pending until the server-side LLM validation module is implemented.