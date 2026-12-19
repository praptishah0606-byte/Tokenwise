

# TokenWise – Pricing Sources

## Purpose

This document records the official pricing sources used to configure model pricing in the TokenWise cost engine.

Pricing can change over time. All prices must be verified against the provider's official documentation before being used in a final cost estimate.

## Official Provider Pricing Pages

| Provider | Official Pricing URL | Last Checked |
|---|---|---|
| OpenAI | https://openai.com/api/pricing/ | 2026-12-19 |
| Anthropic | https://www.anthropic.com/pricing | 2026-12-19 |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing | 2026-12-19 |
| Mistral | https://mistral.ai/pricing | 2026-12-19 |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing | 2026-12-19 |
| Groq | https://groq.com/pricing | 2026-12-19 |
| Together AI | https://www.together.ai/pricing | 2026-12-19 |

## Pricing Information to Record

For every model configured in the cost engine, record:

- Provider name.
- Model name.
- Input price per million tokens.
- Output price per million tokens.
- Cached input price, if available.
- Batch discount, if officially supported.
- Pricing source URL.
- Date checked.

## Pricing Assumptions

1. Prices are treated as USD unless otherwise stated.
2. Token prices are normalized to a per-million-token basis.
3. Cached input pricing is used only when the provider officially supports it.
4. Batch discounts are applied only when the model and workload are eligible.
5. Committed capacity discounts are treated as an assumption and must be clearly identified.
6. Model prices must not be presented as live prices unless they are fetched and verified.

## Verification Status

Official provider pricing pages are listed above. The exact model-level rates used by the cost engine still need to be checked and recorded individually.

Do not treat the provider links or checked date as proof that every model price has already been verified.

## Maintenance

Whenever a model price changes:

1. Check the provider's official pricing page.
2. Update the model pricing configuration.
3. Record the new verification date.
4. Run the automated cost engine tests.
5. Update this document.

