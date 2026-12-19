# TokenWise – Model Quality Tiers

## 1. Purpose

This document defines the model quality tiers used by TokenWise when recommending lower-cost alternatives for different AI workload types.

Model placement is an initial product classification. It must be validated against public benchmarks, provider documentation, and task-specific performance before being treated as a verified ranking.

## 2. Quality Tiers

| Tier | Description | Typical Use |
|---|---|---|
| Frontier | High-capability models for complex tasks | Complex reasoning, advanced coding |
| Mid-tier | Balance between quality, speed, and cost | General chat, summarization |
| Budget | Lower-cost models for simpler workloads | Classification, extraction, simple tasks |

## 3. Provider Model Groups

The following are examples of model families to evaluate. Exact model availability and pricing must be verified before enabling recommendations.

| Provider | Frontier Candidate | Mid-tier Candidate | Budget Candidate |
|---|---|---|---|
| OpenAI | GPT-5.2 | GPT-5 mini | GPT-5 nano |
| Anthropic | Claude Opus | Claude Sonnet | Claude Haiku |
| Google Gemini | Gemini Pro | Gemini Flash | Gemini Flash-Lite |
| Mistral | Mistral Large | Mistral Medium | Mistral Small |
| DeepSeek | DeepSeek Reasoner | DeepSeek Chat | DeepSeek Chat |
| Groq hosted models | Llama 3.3 70B | Llama 3.1 8B | Smaller hosted models |

## 4. Task-Based Recommendations

| Task Type | Suggested Starting Tier | Reason |
|---|---|---|
| Chat | Mid-tier | General conversational tasks often need balanced quality and cost |
| Classification / Extraction | Budget | Structured and narrow tasks may work with smaller models |
| Summarization | Mid-tier | Requires context understanding and concise output |
| Code Generation | Frontier or Mid-tier | Depends on code complexity and correctness requirements |
| RAG / Q&A | Mid-tier | Requires accurate use of retrieved context |
| Agentic / Multi-step | Frontier | Complex tasks may require stronger reasoning and reliability |

## 5. Quality Requirement Rules

- **Must stay frontier:** Do not recommend a lower quality tier.
- **Good enough is fine:** Consider mid-tier alternatives when task requirements allow.
- **Cheapest that works:** Consider budget alternatives, but retain task quality requirements.

Recommendations should explain the expected cost difference and possible quality trade-off.

## 6. Benchmark and Documentation Sources

Use these public sources to validate model capabilities and tier placement:

- OpenAI documentation: https://platform.openai.com/docs/models
- Anthropic documentation: https://docs.anthropic.com/
- Google Gemini documentation: https://ai.google.dev/gemini-api/docs/models
- Mistral documentation: https://docs.mistral.ai/
- DeepSeek documentation: https://api-docs.deepseek.com/
- LMSYS Chatbot Arena: https://lmarena.ai/
- Hugging Face Open LLM Leaderboard: https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard

## 7. Judgment Notes and Limitations

1. A model's tier can vary by task type.
2. Benchmark scores do not guarantee identical performance in every real-world workload.
3. Model versions and availability change over time.
4. Lower price does not automatically mean acceptable quality.
5. Recommendations should be validated through real workload testing whenever possible.

## 8. Verification Status

The model groups and task mappings above are initial candidates, not fully verified benchmark rankings.

Before final submission, verify exact model names, current availability, and supporting benchmark evidence. Record the source and reasoning for each final model placement.

