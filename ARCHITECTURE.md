# TokenWise – System Architecture

## 1. Overview

TokenWise is an LLM Cost Optimizer designed for developers, founders, and businesses that want to understand and reduce their AI API expenses.

The application uses a React and TypeScript frontend with a Node.js and Express backend. OpenAI is used only for natural-language workload extraction. All cost calculations and optimization recommendations use deterministic TypeScript logic.

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | User interface |
| Language | TypeScript | Type safety |
| Build Tool | Vite | Frontend development |
| Styling | CSS | User interface |
| Backend | Node.js | Server runtime |
| API Framework | Express.js | Backend API |
| AI Integration | OpenAI API | Workload extraction |
| Testing | Vitest | Automated tests |

## 3. System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Workload Input]
    C --> D[Plain English Analyzer]
    D --> E[Express Backend]
    E --> F[OpenAI Responses API]
    F --> G[Structured JSON Output]
    G --> H[Schema Validation]
    H --> I[Editable Review Form]
    I --> J[Deterministic Cost Engine]
    J --> K[Optimization Results]
    K --> B
```

## 4. Data Flow: Plain English to Final Report

1. The user enters an LLM workload description in plain English.
2. The React frontend sends the description to the backend using POST `/api/parse-workload`.
3. Express validates the request and applies input-length and request limits.
4. The backend sends the description to the OpenAI Responses API.
5. OpenAI extracts provider, model, request volume, token counts, task type, quality preference, and optimization percentages.
6. The response is generated using a strict JSON Schema.
7. The backend validates the returned data before sending it to the frontend.
8. The user reviews and edits the extracted workload details.
9. The deterministic cost engine calculates current cost and potential savings.
10. The results interface presents cost comparisons and optimization recommendations.

If AI processing is unavailable or returns invalid data, the application provides an error response so the user can continue through the manual workload form.

## 5. Deterministic Cost Engine

The cost engine does not use an LLM for mathematical calculations.

It evaluates:

- Current monthly model cost.
- Alternative model recommendations.
- Prompt caching savings.
- Batch processing savings.
- Smart model routing savings.
- Committed capacity discount assumptions.

Optimization calculations are implemented in TypeScript and covered by automated unit tests.

The application applies optimization levers in a defined order to reduce double-counting.

## 6. LLM Cost and Latency Management

The current backend uses the following controls:

- API keys are stored in backend environment variables.
- Input descriptions are limited to 2,000 characters.
- JSON request bodies are limited to 12 KB.
- OpenAI requests have a 20-second timeout.
- Automatic retries are disabled.
- Output is validated against a strict schema.
- Per-IP requests are rate limited.
- Daily AI requests have a configurable limit, defaulting to 200.
- Manual workload entry remains available if AI processing fails.

The current daily request counter is stored in server memory and resets when the server restarts. It is a request-count limit, not a guaranteed dollar-denominated $5 daily spend cap. Production deployment needs persistent usage tracking and provider-side spending controls.

## 7. Scaling to 10,000 Reports Per Day

Future improvements for production scale:

1. Deploy the frontend and backend separately.
2. Use a managed database for leads and saved reports.
3. Add distributed rate limiting and persistent usage tracking.
4. Introduce background queues for long-running tasks.
5. Cache suitable repeated workload analysis requests.
6. Monitor API latency and provider spending.
7. Add horizontal backend scaling.
8. Implement reliable report storage and shareable URLs.

These are proposed improvements and have not yet been load-tested.

## 8. Security Considerations

- Never expose private API keys in frontend code.
- Keep OpenAI API calls on the backend.
- Validate user input and structured model output.
- Restrict request size and frequency.
- Avoid logging secret values.
- Keep provider credentials in environment variables.
- Provide manual entry when the AI service is unavailable.

## 9. Current Implementation Status

Implemented:

- React and TypeScript frontend.
- Node.js and Express backend.
- OpenAI Responses API integration.
- Structured JSON output and validation.
- Workload review and editing.
- Deterministic cost calculation.
- Automated cost engine tests.
- Request-size, timeout, and rate-limit controls.

Not yet implemented or production-verified:

- Persistent lead capture and transactional email.
- Saved reports and public shareable URLs.
- Production deployment.
- Production-grade dollar-based API spending controls.
- Load testing at 10,000 reports per day.