# TokenWise – LLM Cost Optimizer

## Project Overview

TokenWise is an LLM Cost Optimizer designed for developers, founders, and businesses that want to understand and reduce their monthly AI API expenses.

It analyzes LLM workloads, compares model costs, and estimates potential savings through model recommendations, prompt caching, batch processing, smart routing, and committed capacity discounts.

Developed as a take-home assignment for Meterline.

## Key Features

- Multiple AI provider support.
- Multiple workload configuration.
- Monthly LLM cost estimation.
- Model downgrade recommendations.
- Prompt caching savings estimation.
- Batch processing savings estimation.
- Smart model routing.
- Committed capacity discount estimation.
- Monthly cost breakdown and annual savings estimation.
- Natural-language workload analysis using OpenAI API.
- Structured JSON output with schema validation.
- Editable AI-detected workload details.
- Automated cost engine tests.

## Supported Providers

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Hosted Open-Weight Models

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- CSS

### Backend
- Node.js
- Express.js
- OpenAI API

### Testing
- Vitest

## Screenshots

### 1. Landing Page

![TokenWise Landing Page](./screenshots/landing-page.png)

### 2. Workload Input

![TokenWise Workload Input](./screenshots/workload-page.png)

### 3. Optimization Results

![TokenWise Optimization Results](./screenshots/optimization-result.png)

> Add the three actual screenshot files to the `screenshots` folder using the filenames shown above.

## Demo Video

**Demo Video:** Pending recording.

Add the public demo video link here after recording.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/praptishah0606-byte/Tokenwise.git
cd Tokenwise
```

### 2. Configure Backend Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-6-luna
MAX_DAILY_AI_REQUESTS=200
```

Never commit `.env` files or API keys to GitHub.

### 3. Start the Backend

```bash
cd backend
npm install
npm run dev
```

Backend URL: http://localhost:5000

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

### 5. Run Automated Tests

From the frontend directory:

```bash
npx vitest run
```

**Verified Result:** 8 cost engine tests passed.

### 6. Create Production Build

From the frontend directory:

```bash
npm run build
```

**Verified Result:** Production build completed successfully.

## API Endpoint

### POST `/api/parse-workload`

Accepts a natural-language workload description and uses the OpenAI Responses API to extract structured workload information.

The backend validates the returned data against a JSON Schema before returning it to the frontend.

If AI processing fails, users can continue with manual workload entry.

## Architecture

The application uses a React and TypeScript frontend, an Express backend, and OpenAI for natural-language workload extraction.

Cost calculations and optimization recommendations are performed using deterministic application logic rather than an LLM.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for further details.

## Technical Decisions

1. **React + TypeScript:** Chosen for reusable components and type safety.
2. **Vite:** Chosen for a lightweight and fast frontend development workflow.
3. **Node.js + Express:** Used to provide a separate backend and keep OpenAI credentials off the client.
4. **OpenAI for workload extraction only:** AI helps interpret natural-language descriptions, while deterministic code handles cost calculations to keep results predictable.
5. **Manual workload entry:** Retained as an alternative when AI analysis is unavailable.

## Pricing Disclaimer

Cost estimates are based on the model pricing values configured in the application. Actual API costs may vary depending on provider pricing, token usage, caching eligibility, batch availability, and other factors.

Verify current prices with official provider documentation.

## Security and Limitations

- OpenAI API keys are stored in backend environment variables.
- Input size and request frequency are limited.
- AI output is validated before being returned.
- The current daily AI request limit is stored in server memory and resets when the server restarts.
- A persistent dollar-based daily spending cap is not yet implemented.
- Persistent lead capture, saved reports, and public shareable report URLs are not yet implemented.

## Deployment

**Live Application:** Pending deployment.

**Deployment URL:** To be added after deployment.

## Project Status

Implemented and verified:

- React and TypeScript frontend.
- Express backend.
- OpenAI API integration.
- Structured workload extraction and validation.
- Deterministic cost calculation.
- Optimization recommendations.
- 8 automated cost engine tests.
- Successful production build.

Production deployment and remaining assignment requirements are still in progress.

## Author

Developed as a Meterline LLM Cost Optimizer take-home project.