
export type ModelPricing = {
  id: string
  name: string
  provider: string
  inputPrice: number
  outputPrice: number
  tier: 'Flagship' | 'Mid-range' | 'Small'
  source: string
}

export const modelPricing: ModelPricing[] = [
  // OpenAI
  {
    id: 'gpt-6.3-astra',
    name: 'GPT-6.3 Astra',
    provider: 'OpenAI',
    inputPrice: 8,
    outputPrice: 40,
    tier: 'Flagship',
    source: 'https://developers.openai.com/api/docs/pricing',
  },
  {
    id: 'gpt-6.2-sol',
    name: 'GPT-6.2 Sol',
    provider: 'OpenAI',
    inputPrice: 2,
    outputPrice: 10,
    tier: 'Mid-range',
    source: 'https://developers.openai.com/api/docs/pricing',
  },
  {
    id: 'gpt-6-luna',
    name: 'GPT-6 Luna',
    provider: 'OpenAI',
    inputPrice: 0.10,
    outputPrice: 0.50,
    tier: 'Small',
    source: 'https://developers.openai.com/api/docs/pricing',
  },

  // Anthropic
  {
    id: 'claude-fable-5-2',
    name: 'Claude Fable 5.2',
    provider: 'Anthropic',
    inputPrice: 8,
    outputPrice: 40,
    tier: 'Flagship',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
  },
  {
    id: 'claude-opus-5-5',
    name: 'Claude Opus 5.5',
    provider: 'Anthropic',
    inputPrice: 4,
    outputPrice: 20,
    tier: 'Flagship',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
  },
  {
    id: 'claude-sonnet-5-5',
    name: 'Claude Sonnet 5.5',
    provider: 'Anthropic',
    inputPrice: 2,
    outputPrice: 10,
    tier: 'Mid-range',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
  },
  {
    id: 'claude-haiku-5-5',
    name: 'Claude Haiku 5.5',
    provider: 'Anthropic',
    inputPrice: 0.10,
    outputPrice: 0.50,
    tier: 'Small',
    source: 'https://platform.claude.com/docs/en/about-claude/pricing',
  },

  // Google Gemini API
  {
    id: 'gemini-4-carbon',
    name: 'Gemini 4 Carbon',
    provider: 'Google Gemini',
    inputPrice: 4,
    outputPrice: 20,
    tier: 'Flagship',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
  },
  {
    id: 'gemini-4-neon',
    name: 'Gemini 4 Neon',
    provider: 'Google Gemini',
    inputPrice: 3,
    outputPrice: 15,
    tier: 'Mid-range',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
  },
  {
    id: 'gemini-4-hydrogen',
    name: 'Gemini 4 Hydrogen',
    provider: 'Google Gemini',
    inputPrice: 1.50,
    outputPrice: 7.50,
    tier: 'Small',
    source: 'https://ai.google.dev/gemini-api/docs/pricing',
  },

  // Mistral
  {
    id: 'mistral-large-4',
    name: 'Mistral Large 4',
    provider: 'Mistral',
    inputPrice: 0.70,
    outputPrice: 2.10,
    tier: 'Flagship',
    source: 'https://docs.mistral.ai/inference/pricing',
  },
  {
    id: 'mistral-small-4',
    name: 'Mistral Small 4',
    provider: 'Mistral',
    inputPrice: 0.15,
    outputPrice: 0.60,
    tier: 'Small',
    source: 'https://docs.mistral.ai/inference/pricing',
  },

  // DeepSeek
  {
    id: 'deepseek-v4-pro',
    name: 'DeepSeek V4 Pro',
    provider: 'DeepSeek',
    inputPrice: 0.435,
    outputPrice: 0.87,
    tier: 'Flagship',
    source: 'https://www.deepseek.com/en/platform/',
  },
  {
    id: 'deepseek-v4-flash',
    name: 'DeepSeek V4 Flash',
    provider: 'DeepSeek',
    inputPrice: 0.14,
    outputPrice: 0.28,
    tier: 'Small',
    source: 'https://www.deepseek.com/en/platform/',
  },
]
