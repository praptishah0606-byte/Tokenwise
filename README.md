# TokenWise – LLM Cost Optimizer

## Project Overview

TokenWise is an LLM Cost Optimizer designed to help businesses understand and reduce their monthly AI API expenses. It analyzes AI workloads, compares model costs, and estimates potential savings while considering quality requirements.

The project is developed as a take-home assignment for Meterline.

## Key Features

- Multiple AI provider support.
- Multiple workload configuration.
- Monthly LLM cost estimation.
- Model downgrade recommendations.
- Prompt caching savings estimation.
- Batch processing savings estimation.
- Smart model routing.
- Committed capacity discount estimation.
- Cost breakdown and annual savings estimation.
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
├── .github/
│   └── workflows/
│       └── ci.yml
├── README.md
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── RETRO.md
├── TESTS.md
├── PRICING_SOURCES.md
├── MODEL_TIERS.md
├── PROMPTS.md
├── GTM.md
├── UNIT_ECONOMICS.md
├── CUSTOMER_CONVERSATIONS.md
├── LANDING_COPY.md
└── METRICS.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
cd TokenWise
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

### 3. Start the Backend

Open another terminal:

```bash
cd backend
npm install
npm run dev
```

Backend URL:

`http://localhost:5000`

### 4. Run Automated Tests

From the frontend directory:

```bash
npm test
```

Current verified result: 8 cost engine tests passing.

## Environment Variables

Create environment files according to the backend and frontend configuration.

Example backend environment variables:

```env
PORT=5000
```

Add other variables only when the corresponding integrations are implemented. Never commit API keys or secrets to GitHub.

## Screenshots

Add at least three actual screenshots of the working application here.

1. **Workload Input:** `![Workload Input](screenshots/workload-input.png)`
2. **Optimization Results:** `![Optimization Results](screenshots/optimization-results.png)`
3. **Cost Breakdown:** `![Cost Breakdown](screenshots/cost-breakdown.png)`

Replace these example paths with your actual screenshots before submission.

## Demo Video

Add a link to the project demonstration video:

`[Watch TokenWise Demo](YOUR_DEMO_VIDEO_URL)`

## Technical Decisions

1. **React + TypeScript:** Chosen to build a component-based interface with type safety.
2. **Node.js + Express:** Chosen for a lightweight JavaScript backend and API integration.
3. **Vitest:** Chosen for testing cost calculation logic efficiently.
4. **Separate Frontend and Backend:** Keeps UI responsibilities separate from server-side operations.
5. **Modular Cost Engine:** Makes individual optimization calculations easier to maintain and test.

## Documentation

- [Architecture](ARCHITECTURE.md)
- [Build Log](BUILD_LOG.md)
- [Retro](RETRO.md)
- [Tests](TESTS.md)
- [Pricing Sources](PRICING_SOURCES.md)
- [Model Tiers](MODEL_TIERS.md)
- [Prompts](PROMPTS.md)
- [Go-to-Market Strategy](GTM.md)
- [Unit Economics](UNIT_ECONOMICS.md)
- [Customer Conversations](CUSTOMER_CONVERSATIONS.md)
- [Landing Page Copy](LANDING_COPY.md)
- [Metrics](METRICS.md)

## Deployment

**Live Application:** Add your deployed application URL here.

**Public GitHub Repository:** Add your public repository URL here.

## Project Status

Development in progress. Features and integrations will be updated as they are implemented and tested.

## Pricing Disclaimer

Cost estimates depend on configured model prices, token usage, caching eligibility, batch availability, and provider pricing changes. Always verify current prices using official provider documentation.

## Author

Developed as a Meterline LLM Cost Optimizer take-home project.
