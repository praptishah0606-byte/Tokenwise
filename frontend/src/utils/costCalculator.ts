
export interface Workload {
  requests: number
  inputTokens: number
  outputTokens: number
}

export interface ModelPricing {
  name: string
  inputPrice: number
  outputPrice: number
}

export function calculateCost(
  workload: Workload,
  pricing: ModelPricing
) {
  const totalInputTokens =
    workload.requests * workload.inputTokens

  const totalOutputTokens =
    workload.requests * workload.outputTokens

  const inputCost =
    (totalInputTokens / 1_000_000) * pricing.inputPrice

  const outputCost =
    (totalOutputTokens / 1_000_000) * pricing.outputPrice

  return {
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost
  }
}
