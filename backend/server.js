
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '12kb' }));

// OpenAI configuration
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      timeout: 20000,
      maxRetries: 0
    })
  : null;

// Limits to help control API usage
const MAX_DESCRIPTION_LENGTH = 2000;
const MAX_REQUESTS_PER_IP = 10;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_DAILY_AI_REQUESTS = Number(
  process.env.MAX_DAILY_AI_REQUESTS || 200
);

const ipRequestCounts = new Map();

let dailyUsage = {
  date: new Date().toISOString().slice(0, 10),
  count: 0
};

// Allowed output values
const PROVIDERS = [
  '',
  'OpenAI',
  'Anthropic',
  'Google Gemini',
  'Mistral',
  'DeepSeek',
  'Hosted Open-Weight'
];

const TASKS = [
  'chat',
  'classify',
  'summarise',
  'code',
  'rag',
  'agentic'
];

const QUALITIES = [
  'frontier',
  'good_enough',
  'cheapest'
];

// Strict JSON Schema for OpenAI
const WORKLOAD_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    provider: {
      type: 'string',
      enum: PROVIDERS
    },
    model: {
      type: 'string'
    },
    monthlyRequests: {
      type: 'string'
    },
    inputTokens: {
      type: 'string'
    },
    outputTokens: {
      type: 'string'
    },
    task: {
      type: 'string',
      enum: TASKS
    },
    quality: {
      type: 'string',
      enum: QUALITIES
    },
    cacheShare: {
      type: 'string'
    },
    batchShare: {
      type: 'string'
    },
    routingShare: {
      type: 'string'
    }
  },
  required: [
    'provider',
    'model',
    'monthlyRequests',
    'inputTokens',
    'outputTokens',
    'task',
    'quality',
    'cacheShare',
    'batchShare',
    'routingShare'
  ]
};

// Validate extracted data before returning it
function isValidWorkloadData(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return false;
  }

  const requiredFields = [
    'provider',
    'model',
    'monthlyRequests',
    'inputTokens',
    'outputTokens',
    'task',
    'quality',
    'cacheShare',
    'batchShare',
    'routingShare'
  ];

  if (!requiredFields.every((field) =>
    Object.prototype.hasOwnProperty.call(data, field)
  )) {
    return false;
  }

  if (!requiredFields.every((field) =>
    typeof data[field] === 'string'
  )) {
    return false;
  }

  if (!PROVIDERS.includes(data.provider)) return false;
  if (!TASKS.includes(data.task)) return false;
  if (!QUALITIES.includes(data.quality)) return false;

  if (data.model.length > 100) return false;

  const integerFields = [
    'monthlyRequests',
    'inputTokens',
    'outputTokens'
  ];

  for (const field of integerFields) {
    if (
      data[field] !== '' &&
      !/^\d{1,12}$/.test(data[field])
    ) {
      return false;
    }
  }

  const percentageFields = [
    'cacheShare',
    'batchShare',
    'routingShare'
  ];

  for (const field of percentageFields) {
    const value = data[field];

    if (value === '') continue;

    if (!/^\d{1,3}(\.\d{1,2})?$/.test(value)) {
      return false;
    }

    const number = Number(value);

    if (!Number.isFinite(number) || number < 0 || number > 100) {
      return false;
    }
  }

  return true;
}

// Per-IP rate limiting
function checkIpRateLimit(ip) {
  const now = Date.now();
  const record = ipRequestCounts.get(ip);

  if (!record || now - record.start >= RATE_LIMIT_WINDOW_MS) {
    ipRequestCounts.set(ip, {
      start: now,
      count: 1
    });

    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_IP) {
    return false;
  }

  record.count += 1;
  return true;
}

// Daily request limit
function checkDailyLimit() {
  const today = new Date().toISOString().slice(0, 10);

  if (dailyUsage.date !== today) {
    dailyUsage = {
      date: today,
      count: 0
    };
  }

  if (dailyUsage.count >= MAX_DAILY_AI_REQUESTS) {
    return false;
  }

  dailyUsage.count += 1;
  return true;
}

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'TokenWise Backend is running successfully!'
  });
});

// Real OpenAI workload analysis
app.post('/api/parse-workload', async (req, res) => {
  try {
    const description = req.body?.description;

    if (
      typeof description !== 'string' ||
      !description.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a workload description.',
        fallback: 'manual'
      });
    }

    const cleanDescription = description.trim();

    if (cleanDescription.length > MAX_DESCRIPTION_LENGTH) {
      return res.status(413).json({
        success: false,
        error: 'Description is too long. Please keep it under 2000 characters.',
        fallback: 'manual'
      });
    }

    if (!checkIpRateLimit(req.ip)) {
      return res.status(429).json({
        success: false,
        error: 'Too many requests. Please try again after 15 minutes.',
        fallback: 'manual'
      });
    }

    if (!checkDailyLimit()) {
      return res.status(429).json({
        success: false,
        error: 'Daily AI analysis limit reached. Please use the manual workload form.',
        fallback: 'manual'
      });
    }

    if (!openai) {
      return res.status(503).json({
        success: false,
        error: 'AI is not configured. Please use the manual workload form.',
        fallback: 'manual'
      });
    }

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-6-luna',
      store: false,
      max_output_tokens: 350,

      instructions: `
You are TokenWise, an LLM workload extraction assistant.

Extract exactly ONE workload line from the user's description.

Return only the structured data required by the JSON schema.

Rules:

1. Extract provider and model only when the description gives enough
   information to identify them confidently.

2. Supported providers:
   OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek,
   Hosted Open-Weight.

3. Extract monthly requests, average input tokens and average
   output tokens per request.

4. Convert numeric values to plain digit strings without commas.
   Example: 10,000 becomes "10000".

5. Task mapping:
   chat or customer support -> chat
   classification or extraction -> classify
   summarization -> summarise
   code generation -> code
   RAG or Q&A -> rag
   agentic or multi-step -> agentic

6. Quality mapping:
   must stay frontier or highest quality -> frontier
   good enough is fine -> good_enough
   cheapest that works or cost optimized -> cheapest

7. Extract cacheShare only when the user describes repeated
   input prefixes, shared context or prompt caching.

8. Extract batchShare only when the user describes requests
   eligible for batch processing or waiting up to 24 hours.

9. Extract routingShare only when the user explicitly mentions
   routing a percentage of requests to cheaper models.

10. All percentage values must be between 0 and 100.

11. Never invent token counts, requests, percentages, provider
    or model names. Use an empty string when information is missing.

12. If task or quality is not specified, use chat and good_enough
    as application defaults.
      `,

      input: cleanDescription,

      text: {
        format: {
          type: 'json_schema',
          name: 'tokenwise_workload',
          strict: true,
          schema: WORKLOAD_SCHEMA
        }
      }
    });

    if (!response.output_text) {
      throw new Error('OpenAI returned an empty response.');
    }

    const data = JSON.parse(response.output_text);

    if (!isValidWorkloadData(data)) {
      console.error('Workload output validation failed.');

      return res.status(502).json({
        success: false,
        error: 'AI returned invalid workload data. Please use the manual form.',
        fallback: 'manual'
      });
    }

    return res.json({
      success: true,
      data,
      source: 'openai'
    });

  } catch (error) {
    console.error(
      'OpenAI workload analysis failed:',
      error.status || error.name || 'Unknown error'
    );

    return res.status(502).json({
      success: false,
      error: 'AI analysis failed. Please check your API setup or continue using the manual workload form.',
      fallback: 'manual'
    });
  }
});

// Handle oversized or invalid JSON requests
app.use((error, req, res, next) => {
  if (error.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      error: 'Request is too large.'
    });
  }

  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({
      success: false,
      error: 'Invalid JSON request.'
    });
  }

  console.error('Server error:', error.message);

  return res.status(500).json({
    success: false,
    error: 'Internal server error.'
  });
});

app.listen(PORT, () => {
  console.log(`TokenWise backend running on http://localhost:${PORT}`);
  console.log(
    openai
      ? 'OpenAI integration is configured.'
      : 'Warning: OPENAI_API_KEY is missing.'
  );
});
