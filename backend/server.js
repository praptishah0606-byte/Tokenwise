
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'TokenWise Backend is running successfully!'
  });
});

function extractNumber(text, patterns) {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return match[1].replace(/,/g, '');
    }
  }
  return '';
}

app.post('/api/parse-workload', (req, res) => {
  try {
    const description = req.body.description;

    if (!description || typeof description !== 'string') {
      return res.status(400).json({
        error: 'Please enter a workload description.'
      });
    }

    const text = description.toLowerCase();

    let provider = '';
    let model = '';

    // Provider and model detection
    if (text.includes('openai') || text.includes('gpt')) {
      provider = 'OpenAI';

      const modelMatch = description.match(
        /\b(GPT[- ]?\d+(?:\.\d+)?\s+Astra)\b/i
      );

      model = modelMatch?.[1] ||
        description.match(/\bGPT[-\w.]+/i)?.[0] || '';

    } else if (text.includes('anthropic') || text.includes('claude')) {
      provider = 'Anthropic';
      model = description.match(/Claude[\w. -]*/i)?.[0]?.trim() || '';

    } else if (text.includes('gemini') || text.includes('google')) {
      provider = 'Google Gemini';
      model = description.match(/Gemini[-\w. ]+/i)?.[0]?.trim() || '';

    } else if (text.includes('mistral')) {
      provider = 'Mistral';
      model = description.match(/Mistral[-\w. ]+/i)?.[0]?.trim() || '';

    } else if (text.includes('deepseek')) {
      provider = 'DeepSeek';
      model = description.match(/DeepSeek[-\w. ]+/i)?.[0]?.trim() || '';

    } else if (text.includes('hosted open-weight')) {
      provider = 'Hosted Open-Weight';
    }

    // Monthly requests
    const monthlyRequests = extractNumber(text, [
      /([\d,]+)\s*(?:customer support chat )?requests?\s*(?:every|per|a|each)\s*month/,
      /([\d,]+)\s*monthly requests?/
    ]);

    // Input and output tokens
    const inputTokens = extractNumber(text, [
      /([\d,]+)\s*input tokens?/,
      /([\d,]+)\s*(?:tokens?)\s*(?:of)?\s*input/
    ]);

    const outputTokens = extractNumber(text, [
      /([\d,]+)\s*output tokens?/,
      /([\d,]+)\s*(?:tokens?)\s*(?:of)?\s*output/
    ]);

    // Prompt caching percentage
    const cacheShare = extractNumber(text, [
      /([\d.]+)\s*%\s*(?:of\s+)?(?:input prompts?|prompts?|repeated instructions|repeated[- ]prefix|cache)/,
      /(?:repeated instructions|repeated[- ]prefix|cache)[^0-9]{0,30}([\d.]+)\s*%/
    ]);

    // Batch processing percentage
    const batchShare = extractNumber(text, [
      /([\d.]+)\s*%\s*(?:of\s+)?(?:requests?|workloads?)[^.]*batch/,
      /([\d.]+)\s*%\s*batch(?:[- ]eligible)?/,
      /batch(?:[- ]eligible)?[^0-9]{0,30}([\d.]+)\s*%/
    ]);

    // Smart routing percentage
    const routingShare = extractNumber(text, [
      /([\d.]+)\s*%\s*(?:of\s+)?(?:suitable\s+)?requests?[^.]*route/,
      /route[^0-9]{0,30}([\d.]+)\s*%/
    ]);

    // Task detection
    let task = 'General text generation';

    if (text.includes('customer support') || text.includes('support')) {
      task = 'Customer support';
    } else if (text.includes('code')) {
      task = 'Code generation';
    } else if (text.includes('summar')) {
      task = 'Summarization';
    } else if (text.includes('extract')) {
      task = 'Data extraction';
    } else if (text.includes('reason') || text.includes('analysis')) {
      task = 'Reasoning and analysis';
    }

    // Quality detection
    let quality = 'Balanced';

    if (text.includes('good enough')) {
      quality = 'Good enough';
    } else if (text.includes('high quality') || text.includes('highest quality')) {
      quality = 'High quality';
    } else if (text.includes('cost optimized') || text.includes('low cost')) {
      quality = 'Cost optimized';
    }

    res.json({
      success: true,
      data: {
        provider,
        model,
        monthlyRequests,
        inputTokens,
        outputTokens,
        task,
        quality,
        cacheShare,
        batchShare,
        routingShare
      }
    });

  } catch (error) {
    console.error('Workload parsing error:', error);

    res.status(500).json({
      error: 'Unable to process workload description.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`TokenWise backend running on http://localhost:${PORT}`);
});
