# TokenWise – System Architecture

## 1. Overview

TokenWise is an LLM Cost Optimizer that helps businesses estimate their monthly AI API expenses and identify possible cost-saving opportunities.

The application uses a React + TypeScript frontend and a Node.js + Express backend.

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | User interface |
| Language | TypeScript | Type safety |
| Build Tool | Vite | Frontend development |
| Styling | CSS | User interface design |
| Backend | Node.js | Server runtime |
| API Framework | Express.js | Backend API |
| Testing | Vitest | Automated testing |

## 3. System Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Workload Input]
    C --> D[API Request]
    D --> E[Express Backend]
    E --> F[Request Processing]
    F --> G[Cost Calculation]
    G --> H[Optimization Results]
    H --> B
    B --> I[Results Dashboard]
```

## 4. Data Flow: Plain English to Final Report

The planned AI intake workflow is:

1. User enters a workload description in plain English.
2. The frontend sends the input to the backend.
3. The backend sends the description to an LLM service when configured.
4. The LLM returns structured workload information.
5. The backend validates the generated output against the expected schema.
6. The user reviews and edits the extracted workload details.
7. The cost engine calculates estimated current and optimized costs.
8. The application displays cost comparisons and potential savings.

If AI processing is unavailable, the user should be able to enter workload details manually.

## 5. Cost Optimization Process

The cost engine considers the following optimization methods:

- Model selection and downgrade recommendations.
- Prompt caching.
- Batch processing.
- Smart model routing.
- Committed capacity discounts.

Each optimization must be calculated carefully to avoid counting the same savings more than once.

## 6. LLM Cost and Latency Management

Planned controls include:

- Keeping LLM API keys on the server side.
- Limiting input length.
- Validating LLM responses.
- Using structured JSON output.
- Applying request timeouts.
- Limiting daily API usage and cost.
- Providing manual input as a fallback.

LLM cost and response time will be monitored as the integration is implemented.

## 7. Scaling to 10,000 Reports Per Day

The application can be scaled using the following planned improvements:

1. Deploy frontend and backend separately.
2. Use a managed database for report and lead storage.
3. Add caching for repeated requests.
4. Use a queue for long-running report generation.
5. Apply API rate limiting.
6. Monitor server performance and LLM usage.
7. Add horizontal backend scaling when required.

These are proposed scaling improvements, not yet verified production capabilities.

## 8. Security Considerations

- Never expose private API keys in frontend code.
- Validate user input on the backend.
- Apply rate limiting to API endpoints.
- Avoid exposing email and company details in public reports.
- Store sensitive information securely.

## 9. Current Implementation Status

Implemented:
- React + TypeScript frontend.
- Node.js + Express backend.
- Cost calculation logic.
- Automated cost engine tests.

Pending:
- Server-side LLM integration.
- Database integration.
- Lead capture.
- Shareable report URLs.
- Production deployment.
- Production load testing.

