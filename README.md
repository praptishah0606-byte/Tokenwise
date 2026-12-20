# TokenWise – LLM Cost Optimizer

## Project Overview

TokenWise is an LLM Cost Optimizer that helps businesses estimate and reduce their monthly AI API expenses. It analyzes AI workloads, compares model costs, and provides optimization recommendations based on workload requirements and quality preferences.

Developed as a take-home assignment for Meterline.

## Key Features

- Support for multiple AI providers.
- Multiple workload configuration.
- Monthly LLM cost estimation.
- Model downgrade recommendations.
- Prompt caching savings estimation.
- Batch processing savings estimation.
- Smart model routing.
- Committed capacity discount estimation.
- Cost breakdown and annual savings estimation.
- Natural-language workload analysis through the backend API.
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

### Testing
- Vitest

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

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev
```

Backend URL: http://localhost:5000

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

### 4. Run Tests

From the frontend directory:

```bash
npx vitest run
```

**Verified Result:** All 8 cost engine tests passing.

### 5. Production Build

From the frontend directory:

```bash
npm run build
```

**Verified Result:** Production build completed successfully.

## Project Structure

```text
TokenWise/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── costEngine.test.ts
│   │   └── ...
│   └── package.json
├── backend/
│   ├── server.js
│   └── package.json
└── README.md
```

## API Endpoint

**POST** `/api/parse-workload`

Accepts a natural-language workload description and returns extracted workload information for the frontend.

## Pricing Disclaimer

Cost estimates are based on the model pricing values configured in the application. Actual API costs may vary depending on provider pricing, token usage, caching eligibility, batch availability, and other factors. Verify current prices with official provider documentation.

## Project Status

Core frontend, backend, workload analysis, cost calculation, and optimization features have been implemented and tested. The production build and all 8 automated cost engine tests have passed.

## Author

Developed as a Meterline LLM Cost Optimizer take-home project.