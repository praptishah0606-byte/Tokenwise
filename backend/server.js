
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

    if (text.includes('openai') || text.includes('gpt')) {
      provider = 'OpenAI';
      model = description.match(/gpt[-\w.]+/i)?.[0] || '';
    } else if (text.includes('anthropic') || text.includes('claude')) {
      provider = 'Anthropic';
      model = description.match(/claude[-\w. ]*/i)?.[0]?.trim() || '';
    } else if (text.includes('gemini') || text.includes('google')) {
      provider = 'Google Gemini';
      model = description.match(/gemini[-\w.]+/i)?.[0] || '';
    } else if (text.includes('mistral')) {
      provider = 'Mistral';
      model = description.match(/mistral[-\w.]+/i)?.[0] || '';
    } else if (text.includes('deepseek')) {
      provider = 'DeepSeek';
      model = description.match(/deepseek[-\w.]+/i)?.[0] || '';
    } else if (text.includes('hosted open-weight')) {
      provider = 'Hosted Open-Weight';
    }

    const monthlyRequests = extractNumber(text, [
      /([\d,]+)\s*(?:requests|request)\s*(?:per|a|each)?\s*month/,
      /([\d,]+)\s*(?:monthly requests)/
    ]);

    const inputTokens = extractNumber(text, [
      /([\d,]+)\s*input tokens?/,
      /([\d,]+)\s*(?:tokens?)\s*(?:of)?\s*input/
    ]);

    const outputTokens = extractNumber(text, [
      /([\d,]+)\s*output tokens?/,
      /([\d,]+)\s*(?:tokens?)\s*(?:of)?\s*output/
    ]);

    const cacheShare = extractNumber(text, [
      /([\d.]+)\s*%\s*(?:repeated[- ]prefix|cache)/,
      /(?:repeated[- ]prefix|cache)[^0-9]{0,20}([\d.]+)\s*%/
    ]);

    const batchShare = extractNumber(text, [
      /([\d.]+)\s*%\s*(?:batch[- ]eligible|batch)/,
      /(?:batch[- ]eligible|batch)[^0-9]{0,20}([\d.]+)\s*%/
    ]);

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

    let quality = 'Balanced';

    if (text.includes('high quality') || text.includes('highest quality')) {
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
        batchShare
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
