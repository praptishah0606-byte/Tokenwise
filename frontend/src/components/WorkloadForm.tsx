
import { useEffect, useState, type FormEvent } from 'react'
import './WorkloadForm.css'

export type ModelPricing = {
  name: string
  input: number | null
  output: number | null
  cachedInput: number | null
  batchDiscount: number
  tier: 'frontier' | 'balanced' | 'efficient'
}

type AIWorkloadData = {
  provider: string
  model: string
  monthlyRequests: string
  inputTokens: string
  outputTokens: string
  task: string
  quality: string
  cacheShare: string
  batchShare: string
  routingShare: string
}

export type Workload = {
  id: number
  provider: string
  model: string
  requests: string
  inputTokens: string
  outputTokens: string
  task: string
  quality: string
  cacheShare: string
  batchShare: string
  routingShare: string
  committedCapacity: boolean
}

type ModelOption = {
  provider: string
  model: string
  monthlyCost: number
  tier: ModelPricing['tier']
}

type Calculation = {
  workload: Workload
  inputCost: number | null
  outputCost: number | null
  originalCost: number | null
  totalCost: number | null
  cacheSavings: number
  batchSavings: number
  recommendation: ModelOption | null
  alternatives: ModelOption[]
  recommendationSavings: number
  recommendationReason: string
  routingModel: ModelOption | null
  routingSavings: number
  routedCost: number
  capacitySavings: number
  finalOptimizedCost: number
}

export const pricingCatalog: Record<string, ModelPricing[]> = {
  OpenAI: [
    { name: 'GPT-6.3 Astra', input: 8, output: 40, cachedInput: 0.4, batchDiscount: 0.5, tier: 'frontier' },
    { name: 'GPT-6.2 Sol', input: 2, output: 10, cachedInput: 0.1, batchDiscount: 0.5, tier: 'balanced' },
    { name: 'GPT-6.1 Terra', input: 1, output: 5, cachedInput: 0.05, batchDiscount: 0.5, tier: 'balanced' },
    { name: 'GPT-6 Luna', input: 0.1, output: 0.5, cachedInput: 0.01, batchDiscount: 0.5, tier: 'efficient' },
  ],
  Anthropic: [
    { name: 'Claude Fable 5.2', input: 8, output: 40, cachedInput: 0.2, batchDiscount: 0.5, tier: 'frontier' },
    { name: 'Claude Opus 5.5', input: 4, output: 20, cachedInput: 0.2, batchDiscount: 0.5, tier: 'frontier' },
    { name: 'Claude Sonnet 5.5', input: 2, output: 10, cachedInput: 0.1, batchDiscount: 0.5, tier: 'balanced' },
    { name: 'Claude Haiku 5.5', input: 0.1, output: 0.5, cachedInput: 0.01, batchDiscount: 0.5, tier: 'efficient' },
  ],
  'Google Gemini': [
    { name: 'Gemini 3.1 Pro Preview', input: 2, output: 12, cachedInput: 0.2, batchDiscount: 0.5, tier: 'frontier' },
    { name: 'Gemini 3.8 Flash', input: 0.75, output: 3.75, cachedInput: 0.075, batchDiscount: 0.5, tier: 'balanced' },
  ],
  Mistral: [
    { name: 'Mistral Large 4', input: 0.7, output: 2.1, cachedInput: 0.07, batchDiscount: 0, tier: 'frontier' },
    { name: 'Mistral Small 4', input: 0.15, output: 0.6, cachedInput: null, batchDiscount: 0, tier: 'balanced' },
    { name: 'Ministral 3 8B', input: 0.15, output: 0.15, cachedInput: null, batchDiscount: 0, tier: 'efficient' },
  ],
  DeepSeek: [
    { name: 'DeepSeek V4 Pro', input: 1.32, output: 3.96, cachedInput: 0.044, batchDiscount: 0, tier: 'frontier' },
    { name: 'DeepSeek V4.1 Flash', input: 0.3, output: 1.2, cachedInput: 0.006, batchDiscount: 0, tier: 'balanced' },
  ],
  'Hosted Open-Weight': [
    { name: 'GPT-OSS 120B (Groq)', input: 0.33, output: 0.71, cachedInput: 0.17, batchDiscount: 0, tier: 'balanced' },
    { name: 'GPT-OSS 20B (Groq)', input: 0.17, output: 0.36, cachedInput: null, batchDiscount: 0, tier: 'efficient' },
    { name: 'Llama 3.3 70B (Groq)', input: null, output: null, cachedInput: null, batchDiscount: 0, tier: 'balanced' },
    { name: 'Llama 3.1 8B (Groq)', input: null, output: null, cachedInput: null, batchDiscount: 0, tier: 'efficient' },
  ],
}

const providers = Object.keys(pricingCatalog)
const STORAGE_KEY = 'tokenwise-workloads'

const TASK_OPTIONS = [
  { value: 'chat', label: 'Chat' },
  { value: 'classification_extraction', label: 'Classification / Extraction' },
  { value: 'summarisation', label: 'Summarisation' },
  { value: 'code_generation', label: 'Code Generation' },
  { value: 'rag_qa', label: 'RAG / Q&A' },
  { value: 'agentic_multi_step', label: 'Agentic / Multi-step' },
]

const QUALITY_OPTIONS = [
  { value: 'must_stay_frontier', label: 'Must stay frontier' },
  { value: 'good_enough', label: 'Good enough is fine' },
  { value: 'cheapest_that_works', label: 'Cheapest that works' },
]

const createWorkload = (id: number): Workload => ({
  id,
  provider: 'OpenAI',
  model: 'GPT-6.3 Astra',
  requests: '10000',
  inputTokens: '1000',
  outputTokens: '500',
  task: 'chat',
  quality: 'good_enough',
  cacheShare: '0',
  batchShare: '0',
  routingShare: '30',
  committedCapacity: false,
})

function normalizeTask(value: string): string {
  const text = value.toLowerCase()
  if (text.includes('agent')) return 'agentic_multi_step'
  if (text.includes('rag') || text.includes('q&a')) return 'rag_qa'
  if (text.includes('classif') || text.includes('extract')) return 'classification_extraction'
  if (text.includes('code')) return 'code_generation'
  if (text.includes('summar')) return 'summarisation'
  return 'chat'
}

function normalizeQuality(value: string): string {
  const text = value.toLowerCase()
  if (text.includes('frontier') || text.includes('high')) return 'must_stay_frontier'
  if (text.includes('cheapest') || text.includes('cost')) return 'cheapest_that_works'
  return 'good_enough'
}

function isTierAllowed(quality: string, tier: ModelPricing['tier']): boolean {
  if (quality === 'must_stay_frontier') return tier === 'frontier'
  if (quality === 'good_enough') return tier === 'frontier' || tier === 'balanced'
  return true
}

function loadSavedWorkloads(): Workload[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)

      if (Array.isArray(parsed) && parsed.length > 0) {
        const validItems = parsed.filter(
          (item): item is Workload =>
            item !== null &&
            typeof item === 'object' &&
            typeof item.id === 'number' &&
            typeof item.provider === 'string' &&
            typeof item.model === 'string' &&
            typeof item.requests === 'string' &&
            typeof item.inputTokens === 'string' &&
            typeof item.outputTokens === 'string' &&
            typeof item.task === 'string' &&
            typeof item.quality === 'string' &&
            typeof item.cacheShare === 'string' &&
            typeof item.batchShare === 'string',
        )

        if (validItems.length > 0) {
          return validItems.map(item => {
            const provider = pricingCatalog[item.provider] ? item.provider : 'OpenAI'
            const models = pricingCatalog[provider]
            const modelExists = models.some(model => model.name === item.model)
            const fallbackModel = models.find(
              model => model.input !== null && model.output !== null,
            )

            return {
              ...item,
              provider,
              model: modelExists ? item.model : fallbackModel?.name ?? '',
              task: normalizeTask(item.task),
              quality: normalizeQuality(item.quality),
              routingShare: typeof item.routingShare === 'string' ? item.routingShare : '30',
              committedCapacity: typeof item.committedCapacity === 'boolean' ? item.committedCapacity : false,
            }
          })
        }
      }
    }
  } catch {
    // Use default workload.
  }

  return [createWorkload(1)]
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(Number.isFinite(value) ? value : 0)
}

function getWorkloadNumbers(workload: Workload) {
  return {
    requests: Number(workload.requests),
    inputTokens: Number(workload.inputTokens),
    outputTokens: Number(workload.outputTokens),
    cacheShare: Number(workload.cacheShare) / 100,
    batchShare: Number(workload.batchShare) / 100,
  }
}

export function calculateModelCost(
  workload: Workload,
  model: ModelPricing,
): number | null {
  if (
    model.input === null ||
    model.output === null ||
    model.input <= 0 ||
    model.output < 0
  ) {
    return null
  }

  const {
    requests,
    inputTokens,
    outputTokens,
    cacheShare,
    batchShare,
  } = getWorkloadNumbers(workload)

  const values = [requests, inputTokens, outputTokens, cacheShare, batchShare]

  if (!values.every(Number.isFinite)) return null

  if (
    requests < 0 ||
    inputTokens < 0 ||
    outputTokens < 0 ||
    cacheShare < 0 ||
    cacheShare > 1 ||
    batchShare < 0 ||
    batchShare > 1
  ) {
    return null
  }

  const originalInput = (requests * inputTokens * model.input) / 1_000_000
  const originalOutput = (requests * outputTokens * model.output) / 1_000_000

  const cacheSavings =
    model.cachedInput !== null
      ? originalInput * cacheShare * (1 - model.cachedInput / model.input)
      : 0

  const inputAfterCache = originalInput - cacheSavings
  const batchInputSavings = inputAfterCache * batchShare * model.batchDiscount
  const batchOutputSavings = originalOutput * batchShare * model.batchDiscount

  const total =
    inputAfterCache -
    batchInputSavings +
    originalOutput -
    batchOutputSavings

  return Number.isFinite(total) ? Math.max(0, total) : null
}

function getModelRecommendations(workload: Workload): ModelOption[] {
  const candidates: ModelOption[] = []

  Object.entries(pricingCatalog).forEach(([provider, models]) => {
    models.forEach(model => {
      if (!isTierAllowed(workload.quality, model.tier)) return

      const monthlyCost = calculateModelCost(workload, model)
      if (monthlyCost === null) return

      candidates.push({
        provider,
        model: model.name,
        monthlyCost,
        tier: model.tier,
      })
    })
  })

  return candidates.sort((a, b) => a.monthlyCost - b.monthlyCost).slice(0, 3)
}

export function calculateWorkload(workload: Workload): Calculation {
  const selectedModel = pricingCatalog[workload.provider]?.find(
    model => model.name === workload.model,
  )

  if (
    !selectedModel ||
    selectedModel.input === null ||
    selectedModel.output === null
  ) {
    return {
      workload,
      inputCost: null,
      outputCost: null,
      originalCost: null,
      totalCost: null,
      cacheSavings: 0,
      batchSavings: 0,
      recommendation: null,
      alternatives: [],
      recommendationSavings: 0,
      recommendationReason:
        'A recommendation cannot be calculated until a supported model with pricing is selected.',
      routingModel: null,
      routingSavings: 0,
      routedCost: 0,
      capacitySavings: 0,
      finalOptimizedCost: 0,
    }
  }

  const {
    requests,
    inputTokens,
    outputTokens,
    cacheShare,
    batchShare,
  } = getWorkloadNumbers(workload)

  const originalInputCost = (requests * inputTokens * selectedModel.input) / 1_000_000
  const originalOutputCost = (requests * outputTokens * selectedModel.output) / 1_000_000
  const originalCost = originalInputCost + originalOutputCost

  const cacheSavings =
    selectedModel.cachedInput !== null
      ? originalInputCost * cacheShare * (1 - selectedModel.cachedInput / selectedModel.input)
      : 0

  const inputAfterCache = originalInputCost - cacheSavings
  const inputBatchSavings = inputAfterCache * batchShare * selectedModel.batchDiscount
  const outputBatchSavings = originalOutputCost * batchShare * selectedModel.batchDiscount
  const batchSavings = inputBatchSavings + outputBatchSavings

  const finalInputCost = inputAfterCache - inputBatchSavings
  const finalOutputCost = originalOutputCost - outputBatchSavings
  const totalCost = finalInputCost + finalOutputCost

  const alternatives = getModelRecommendations(workload)

  const recommendation =
    alternatives
      .filter(option => !(option.provider === workload.provider && option.model === workload.model))
      .filter(option => option.monthlyCost < totalCost)
      .sort((a, b) => a.monthlyCost - b.monthlyCost)[0] ?? null

  const recommendationSavings = recommendation
    ? totalCost - recommendation.monthlyCost
    : 0

  const recommendationReason = recommendation
    ? 'This model has a lower estimated token cost while meeting the selected tier requirement. Test its output quality and latency before switching.'
    : 'No lower-priced eligible alternative is available for the selected quality requirement.'

  const routingCandidates = Object.entries(pricingCatalog)
    .flatMap(([provider, models]) =>
      models.map(model => ({
        provider,
        model,
        monthlyCost: calculateModelCost(workload, model),
      })),
    )
    .filter(option => {
      if (option.monthlyCost === null) return false

      if (option.provider === workload.provider && option.model.name === workload.model) {
        return false
      }

      return isTierAllowed(workload.quality, option.model.tier)
    })
    .sort((a, b) => (a.monthlyCost ?? Infinity) - (b.monthlyCost ?? Infinity))

  const routingCandidate = routingCandidates[0]
  const routingShare = Number(workload.routingShare) / 100

  const routingModel: ModelOption | null =
    routingCandidate?.monthlyCost !== null &&
    routingCandidate?.monthlyCost !== undefined
      ? {
          provider: routingCandidate.provider,
          model: routingCandidate.model.name,
          monthlyCost: routingCandidate.monthlyCost,
          tier: routingCandidate.model.tier,
        }
      : null

  const routedCost = routingModel
    ? totalCost * (1 - routingShare) + routingModel.monthlyCost * routingShare
    : totalCost

  const routingSavings = Math.max(0, totalCost - routedCost)
  const capacitySavings = workload.committedCapacity ? routedCost * 0.2 : 0
  const finalOptimizedCost = Math.max(0, routedCost - capacitySavings)

  return {
    workload,
    inputCost: finalInputCost,
    outputCost: finalOutputCost,
    originalCost,
    totalCost,
    cacheSavings,
    batchSavings,
    recommendation,
    alternatives,
    recommendationSavings,
    recommendationReason,
    routingModel,
    routingSavings,
    routedCost,
    capacitySavings,
    finalOptimizedCost,
  }
}

function WorkloadForm({
  aiWorkload,
}: {
  aiWorkload: AIWorkloadData | null
}) {
  const [workloads, setWorkloads] = useState<Workload[]>(loadSavedWorkloads)
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    if (!aiWorkload) return

    const providerAliases: Record<string, string> = {
      openai: 'OpenAI',
      anthropic: 'Anthropic',
      google: 'Google Gemini',
      gemini: 'Google Gemini',
      'google gemini': 'Google Gemini',
      mistral: 'Mistral',
      deepseek: 'DeepSeek',
      'hosted open-weight': 'Hosted Open-Weight',
      hosted: 'Hosted Open-Weight',
      groq: 'Hosted Open-Weight',
    }

    const normalizedProvider = aiWorkload.provider.trim().toLowerCase()

    const requestedProvider =
      providerAliases[normalizedProvider] ??
      providers.find(provider => provider.toLowerCase() === normalizedProvider)

    if (!requestedProvider || !pricingCatalog[requestedProvider]) {
      alert(`Provider "${aiWorkload.provider}" was not found. Please select a provider manually.`)
      return
    }

    const availableModels = pricingCatalog[requestedProvider]

    const detectedModel = aiWorkload.model
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')

    const matchedModel = availableModels.find(item => {
      const catalogModel = item.name.toLowerCase().replace(/[^a-z0-9]/g, '')

      return (
        detectedModel === catalogModel ||
        (detectedModel.length >= 4 && catalogModel.startsWith(detectedModel))
      )
    })

    const fallbackModel = availableModels.find(
      item => item.input !== null && item.output !== null,
    )

    const selectedModel = matchedModel ?? fallbackModel

    setWorkloads(current => {
      const firstWorkload = current[0] ?? createWorkload(1)

      return [
        {
          ...firstWorkload,
          provider: requestedProvider,
          model: selectedModel?.name ?? '',
          requests: aiWorkload.monthlyRequests || firstWorkload.requests,
          inputTokens: aiWorkload.inputTokens || firstWorkload.inputTokens,
          outputTokens: aiWorkload.outputTokens || firstWorkload.outputTokens,
          task: normalizeTask(aiWorkload.task),
          quality: normalizeQuality(aiWorkload.quality),
          cacheShare: aiWorkload.cacheShare || firstWorkload.cacheShare,
          batchShare: aiWorkload.batchShare || firstWorkload.batchShare,
          routingShare: aiWorkload.routingShare || firstWorkload.routingShare,
        },
        ...current.slice(1),
      ]
    })

    if (!matchedModel) {
      console.warn(
        'Detected model did not exactly match the catalog. Fallback selected:',
        selectedModel?.name,
      )
    }

    setShowResults(false)
  }, [aiWorkload])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads))
    } catch {
      // Continue if browser storage is unavailable.
    }
  }, [workloads])

  function updateWorkload(
    id: number,
    field: keyof Workload,
    value: string | boolean,
  ) {
    setWorkloads(current =>
      current.map(workload =>
        workload.id === id ? { ...workload, [field]: value } : workload,
      ),
    )

    setShowResults(false)
  }

  function changeProvider(id: number, provider: string) {
    const firstPricedModel = pricingCatalog[provider].find(
      model => model.input !== null && model.output !== null,
    )

    setWorkloads(current =>
      current.map(workload =>
        workload.id === id
          ? { ...workload, provider, model: firstPricedModel?.name ?? '' }
          : workload,
      ),
    )

    setShowResults(false)
  }

  function addWorkload() {
    const nextId = Math.max(0, ...workloads.map(workload => workload.id)) + 1
    setWorkloads(current => [...current, createWorkload(nextId)])
    setShowResults(false)
  }

  function removeWorkload(id: number) {
    setWorkloads(current => current.filter(workload => workload.id !== id))
    setShowResults(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (workloads.length === 0) {
      alert('Please add at least one workload.')
      return
    }

    const invalid = workloads.some(workload => {
      const requests = Number(workload.requests)
      const input = Number(workload.inputTokens)
      const output = Number(workload.outputTokens)
      const cache = Number(workload.cacheShare)
      const batch = Number(workload.batchShare)
      const routing = Number(workload.routingShare)

      const selectedModel = pricingCatalog[workload.provider]?.find(
        model => model.name === workload.model,
      )

      return (
        !selectedModel ||
        selectedModel.input === null ||
        selectedModel.output === null ||
        !Number.isFinite(requests) ||
        !Number.isFinite(input) ||
        !Number.isFinite(output) ||
        !Number.isFinite(cache) ||
        !Number.isFinite(batch) ||
        !Number.isFinite(routing) ||
        !Number.isInteger(requests) ||
        !Number.isInteger(input) ||
        !Number.isInteger(output) ||
        requests < 1 ||
        input < 0 ||
        output < 0 ||
        cache < 0 ||
        cache > 100 ||
        batch < 0 ||
        batch > 100 ||
        routing < 0 ||
        routing > 100
      )
    })

    if (invalid) {
      alert(
        'Please select a model with available pricing. Requests must be whole numbers of at least 1, tokens cannot be negative, and percentages must be between 0 and 100.',
      )
      return
    }

    setShowResults(true)

    window.setTimeout(() => {
      document.getElementById('cost-results')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 100)
  }

  const results = workloads.map(calculateWorkload)
  const pricedResults = results.filter(result => result.totalCost !== null)

  const totalMonthlyCost = pricedResults.reduce(
    (sum, result) => sum + (result.totalCost ?? 0),
    0,
  )

  const originalMonthlyCost = pricedResults.reduce(
    (sum, result) => sum + (result.originalCost ?? 0),
    0,
  )

  const totalCacheSavings = pricedResults.reduce(
    (sum, result) => sum + result.cacheSavings,
    0,
  )

  const totalBatchSavings = pricedResults.reduce(
    (sum, result) => sum + result.batchSavings,
    0,
  )

  const totalRoutingSavings = pricedResults.reduce(
    (sum, result) => sum + result.routingSavings,
    0,
  )

  const totalCapacitySavings = pricedResults.reduce(
    (sum, result) => sum + result.capacitySavings,
    0,
  )

  const totalFinalCost = pricedResults.reduce(
    (sum, result) => sum + result.finalOptimizedCost,
    0,
  )

  const totalOptimizationSavings = Math.max(0, totalMonthlyCost - totalFinalCost)

  const totalRecommendationSavings = pricedResults.reduce(
    (sum, result) => sum + result.recommendationSavings,
    0,
  )

  const hasUnpricedModels = pricedResults.length !== results.length

  return (
    <section className="workload-section" id="workload-area">
      <div className="workload-heading">
        <span className="workload-tag">AI WORKLOAD ANALYZER</span>
        <h2>Analyze your <span>AI workload.</span></h2>
        <p>Add your AI usage details to understand your monthly costs and discover optimization opportunities.</p>
      </div>

      <form className="workload-form" onSubmit={handleSubmit}>
        <div className="form-topbar">
          <div>
            <h3>Your workloads</h3>
            <p>Add one or more AI workloads for analysis.</p>
          </div>

          <span className="workload-count">
            {workloads.length} {workloads.length === 1 ? 'Workload' : 'Workloads'}
          </span>
        </div>

        {workloads.map((workload, index) => (
          <div className="workload-card" key={workload.id}>
            <div className="workload-card-heading">
              <div>
                <span className="line-number">WORKLOAD {String(index + 1).padStart(2, '0')}</span>
                <h3>Workload Line {index + 1}</h3>
              </div>

              {workloads.length > 1 && (
                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removeWorkload(workload.id)}
                >
                  <span>×</span> Remove
                </button>
              )}
            </div>

            <div className="workload-fields">
              <label>
                <span>AI Provider</span>
                <select
                  value={workload.provider}
                  onChange={event => changeProvider(workload.id, event.target.value)}
                >
                  {providers.map(provider => (
                    <option key={provider} value={provider}>{provider}</option>
                  ))}
                </select>
              </label>

              <label>
                <span>AI Model</span>
                <select
                  required
                  value={workload.model}
                  onChange={event => updateWorkload(workload.id, 'model', event.target.value)}
                >
                  <option value="">Select a supported model</option>
                  {pricingCatalog[workload.provider].map(model => (
                    <option
                      key={model.name}
                      value={model.name}
                      disabled={model.input === null || model.output === null}
                    >
                      {model.name}
                      {model.input === null || model.output === null ? ' (Pricing unavailable)' : ''}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Monthly Requests</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={workload.requests}
                  onChange={event => updateWorkload(workload.id, 'requests', event.target.value)}
                  placeholder="e.g. 10000"
                />
              </label>

              <label>
                <span>Average Input Tokens</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={workload.inputTokens}
                  onChange={event => updateWorkload(workload.id, 'inputTokens', event.target.value)}
                  placeholder="e.g. 1000"
                />
              </label>

              <label>
                <span>Average Output Tokens</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={workload.outputTokens}
                  onChange={event => updateWorkload(workload.id, 'outputTokens', event.target.value)}
                  placeholder="e.g. 500"
                />
              </label>

              <label>
                <span>Task Type</span>
                <select
                  value={workload.task}
                  onChange={event => updateWorkload(workload.id, 'task', event.target.value)}
                >
                  {TASK_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>

              <label>
                <span>Quality Requirement</span>
                <select
                  value={workload.quality}
                  onChange={event => updateWorkload(workload.id, 'quality', event.target.value)}
                >
                  {QUALITY_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>

              <label>
                <span>Repeated-Prefix Share (%)</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  required
                  value={workload.cacheShare}
                  onChange={event => updateWorkload(workload.id, 'cacheShare', event.target.value)}
                  placeholder="0"
                />
              </label>

              <label>
                <span>Batch-Eligible Share (%)</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  required
                  value={workload.batchShare}
                  onChange={event => updateWorkload(workload.id, 'batchShare', event.target.value)}
                  placeholder="0"
                />
              </label>

              <label>
                <span>Smart Routing Share (%)</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  required
                  value={workload.routingShare}
                  onChange={event => updateWorkload(workload.id, 'routingShare', event.target.value)}
                  placeholder="30"
                />
                <small>Percentage of traffic routed to another eligible model.</small>
              </label>
            </div>

            <label className="capacity-toggle">
              <input
                type="checkbox"
                checked={workload.committedCapacity}
                onChange={event => updateWorkload(workload.id, 'committedCapacity', event.target.checked)}
              />
              <span>
                <strong>Apply Meterline Committed Capacity</strong>
                <small>Apply a flat 20% discount to the remaining eligible cost.</small>
              </span>
            </label>
          </div>
        ))}

        <button type="button" className="add-workload-button" onClick={addWorkload}>
          <span>+</span> Add Another Workload
        </button>

        <div className="form-footer">
          <div><span className="secure-dot" /> Prices are in USD per 1 million tokens.</div>
          <button type="submit" className="analyze-button">
            Calculate Monthly Cost <span>→</span>
          </button>
        </div>
      </form>

      {showResults && (
        <section className="results-section" id="cost-results">
          <div className="results-heading">
            <span className="workload-tag">COST ANALYSIS</span>
            <h2>Your monthly <span>cost breakdown.</span></h2>
            <p>Estimated API token costs based on your workload inputs.</p>
          </div>

          <div className="total-cost-card">
            <span>ESTIMATED MONTHLY COST AFTER CACHE + BATCH</span>
            <h2>{formatCurrency(totalMonthlyCost)}</h2>
            <p>{pricedResults.length} of {results.length} workloads priced</p>
          </div>

          <div className="result-cost-grid">
            <div><span>Original Monthly Cost</span><h3>{formatCurrency(originalMonthlyCost)}</h3></div>
            <div><span>Cache Savings</span><h3>{formatCurrency(totalCacheSavings)}</h3></div>
            <div><span>Batch Savings</span><h3>{formatCurrency(totalBatchSavings)}</h3></div>
            <div><span>Cache + Batch Savings</span><h3 className="result-total">{formatCurrency(totalCacheSavings + totalBatchSavings)}</h3></div>
          </div>

          <div className="result-card">
            <div className="result-card-heading">
              <div>
                <span className="line-number">SMART ROUTING</span>
                <h3>Route suitable traffic to lower-cost models</h3>
                <p>Routing estimates use the selected routing percentage and the lowest-priced different model that meets the selected quality requirement.</p>
              </div>
            </div>

            <div className="result-cost-grid">
              <div><span>Routing Savings</span><h3 className="result-total">{formatCurrency(totalRoutingSavings)}</h3></div>
              <div><span>Committed Capacity Savings</span><h3 className="result-total">{formatCurrency(totalCapacitySavings)}</h3></div>
              <div><span>Final Estimated Monthly Cost</span><h3 className="result-total">{formatCurrency(totalFinalCost)}</h3></div>
              <div><span>Total Additional Savings</span><h3 className="result-total">{formatCurrency(totalOptimizationSavings)}</h3></div>
            </div>

            <p className="calculation-note">
              Annualized additional savings: {formatCurrency(totalOptimizationSavings * 12)}.
              These estimates assume the selected routing share can safely use the suggested eligible model.
            </p>
          </div>

          <div className="result-card">
            <div className="result-card-heading">
              <div>
                <span className="line-number">MODEL OPTIMIZATION</span>
                <h3>Potential model savings</h3>
                <p>Price-based model alternatives. Validate quality and latency before production use.</p>
              </div>
            </div>

            <div className="result-cost-grid">
              <div><span>Potential Monthly Savings</span><h3 className="result-total">{formatCurrency(totalRecommendationSavings)}</h3></div>
              <div><span>Potential Annual Savings</span><h3 className="result-total">{formatCurrency(totalRecommendationSavings * 12)}</h3></div>
            </div>

            <p className="calculation-note">
              Model downgrade savings are shown separately from routing and committed-capacity savings.
              Do not add these separate scenarios together unless they are implemented as one tested plan.
            </p>
          </div>

          {results.map((result, index) => (
            <div className="result-card" key={result.workload.id}>
              <div className="result-card-heading">
                <div>
                  <span className="line-number">WORKLOAD {String(index + 1).padStart(2, '0')}</span>
                  <h3>{result.workload.provider}</h3>
                  <p>{result.workload.model || 'No supported model selected'}</p>
                </div>

                <span className="result-model-tag">
                  {QUALITY_OPTIONS.find(option => option.value === result.workload.quality)?.label ?? result.workload.quality}
                </span>
              </div>

              {result.totalCost !== null ? (
                <>
                  <div className="result-cost-grid">
                    <div><span>Optimized Input Cost</span><h3>{formatCurrency(result.inputCost ?? 0)}</h3></div>
                    <div><span>Optimized Output Cost</span><h3>{formatCurrency(result.outputCost ?? 0)}</h3></div>
                    <div><span>Current Monthly Cost</span><h3 className="result-total">{formatCurrency(result.totalCost)}</h3></div>
                  </div>

                  <div className="calculation-note">
                    <p>Cache savings: {formatCurrency(result.cacheSavings)}</p>
                    <p>Batch savings: {formatCurrency(result.batchSavings)}</p>
                  </div>

                  <div className="calculation-note">
                    <strong>Smart routing estimate</strong>
                    {result.routingModel ? (
                      <>
                        <p>{result.workload.routingShare}% of traffic → {result.routingModel.provider} — {result.routingModel.model}</p>
                        <p>Estimated routing savings: {formatCurrency(result.routingSavings)}</p>
                        <p>Estimated cost after routing: {formatCurrency(result.routedCost)}</p>
                      </>
                    ) : (
                      <p>No different eligible priced model is available for routing comparison.</p>
                    )}
                  </div>

                  <div className="calculation-note">
                    <strong>Committed capacity</strong>
                    <p>{result.workload.committedCapacity ? '20% discount applied.' : 'Not enabled for this workload.'}</p>
                    <p>Estimated committed-capacity savings: {formatCurrency(result.capacitySavings)}</p>
                    <p>Final estimated cost after selected optimizations: {formatCurrency(result.finalOptimizedCost)}</p>
                  </div>

                  <div className="calculation-note">
                    <strong>Recommended model</strong>
                    {result.recommendation ? (
                      <>
                        <h3>{result.recommendation.provider} — {result.recommendation.model}</h3>
                        <p>Estimated monthly cost: {formatCurrency(result.recommendation.monthlyCost)}</p>
                        <p>Estimated monthly savings: {formatCurrency(result.recommendationSavings)}</p>
                        <p>{result.recommendationReason}</p>
                      </>
                    ) : (
                      <p>{result.recommendationReason}</p>
                    )}
                  </div>

                  <div className="calculation-note">
                    <strong>Top priced model options</strong>
                    {result.alternatives.length > 0 ? (
                      result.alternatives.map((option, optionIndex) => (
                        <p key={`${option.provider}-${option.model}`}>
                          {optionIndex + 1}. {option.provider} — {option.model}: {formatCurrency(option.monthlyCost)}
                          {option.model === result.workload.model && option.provider === result.workload.provider ? ' (Current model)' : ''}
                        </p>
                      ))
                    ) : (
                      <p>No priced alternatives are available.</p>
                    )}
                  </div>
                </>
              ) : (
                <p className="pricing-warning">
                  Pricing is not available for this model in the current catalog, or no supported model has been selected.
                  This workload is excluded from the total. Select a supported model with available pricing.
                </p>
              )}
            </div>
          ))}

          {hasUnpricedModels && (
            <p className="pricing-warning">
              Some workloads do not have available pricing. The total above excludes those workloads and is not the full combined cost.
            </p>
          )}

          <div className="calculation-note">
            <strong>Calculation notes</strong>
            <p>Input and output costs use the configured price per one million tokens.</p>
            <p>Cache savings apply to the repeated-prefix share of input tokens where a cached-input rate is available. Actual cache writes, cache-hit rates, and cache duration can change costs.</p>
            <p>Batch savings apply to the batch-eligible share after cache savings are calculated.</p>
            <p>Batch discounts are only applied to models where a batch discount is configured in the catalog.</p>
            <p>Smart routing is a scenario estimate. The selected traffic percentage is priced using the cheapest different eligible model in the catalog. It does not automatically route live API requests.</p>
            <p>Meterline committed capacity applies a flat 20% discount to the remaining estimated cost after cache, batch, and routing. This is an assignment assumption, not a provider quote or confirmed contract.</p>
            <p>Model recommendations use the configured frontier, balanced, and efficient tiers. These are indicative product classifications, not verified benchmark rankings. Validate models using task-specific evaluations.</p>
            <p>DeepSeek estimates use the configured peak rates. Actual prices may vary with provider pricing periods and policies.</p>
            <p>Self-hosted infrastructure costs, taxes, and other provider fees are not included.</p>
            <p>Prices are estimates in USD per million tokens. Verify provider prices and model availability before making purchasing decisions.</p>
          </div>

          <button
            type="button"
            className="add-workload-button"
            onClick={() => {
              setShowResults(false)
              document.getElementById('workload-area')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            ← Edit Workloads
          </button>
        </section>
      )}
    </section>
  )
}

export default WorkloadForm
