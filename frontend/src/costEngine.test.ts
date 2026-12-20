
import { describe, it, expect } from 'vitest'
import {
  calculateModelCost,
  calculateWorkload,
  pricingCatalog,
  type Workload,
} from './components/WorkloadForm'

const sampleWorkload: Workload = {
  id: 1,
  provider: 'OpenAI',
  model: 'GPT-6.3 Astra',
  requests: '10000',
  inputTokens: '1000',
  outputTokens: '500',
  task: 'chat',
  quality: 'good_enough',
  cacheShare: '0',
  batchShare: '0',
  routingShare: '0',
  committedCapacity: false,
}

describe('TokenWise Cost Engine', () => {
  it('1. Calculates original monthly cost', () => {
    expect(calculateModelCost(sampleWorkload, pricingCatalog.OpenAI[0])).toBeCloseTo(280)
  })

  it('2. Calculates prompt cache savings', () => {
    const workload = { ...sampleWorkload, cacheShare: '50' }
    expect(calculateModelCost(workload, pricingCatalog.OpenAI[0])).toBeCloseTo(242)
  })

  it('3. Calculates batch discount', () => {
    const workload = { ...sampleWorkload, batchShare: '50' }
    expect(calculateModelCost(workload, pricingCatalog.OpenAI[0])).toBeCloseTo(210)
  })

  it('4. Calculates cache and batch together', () => {
    const workload = { ...sampleWorkload, cacheShare: '50', batchShare: '50' }
    expect(calculateModelCost(workload, pricingCatalog.OpenAI[0])).toBeCloseTo(181.5)
  })

  it('5. Handles unavailable pricing', () => {
    const result = calculateModelCost(sampleWorkload, {
      name: 'Unpriced Model',
      input: null,
      output: null,
      cachedInput: null,
      batchDiscount: 0,
      tier: 'efficient',
    })
    expect(result).toBeNull()
  })

  it('6. Calculates workload savings', () => {
    const workload = { ...sampleWorkload, cacheShare: '50', batchShare: '50' }
    const result = calculateWorkload(workload)
    expect(result.originalCost).toBeCloseTo(280)
    expect(result.totalCost).toBeCloseTo(181.5)
    expect(result.cacheSavings).toBeCloseTo(38)
    expect(result.batchSavings).toBeCloseTo(60.5)
  })

  it('7. Calculates smart routing savings', () => {
    const workload = { ...sampleWorkload, routingShare: '30' }
    const result = calculateWorkload(workload)
    expect(result.routingModel).not.toBeNull()
    expect(result.routingSavings).toBeGreaterThan(0)
    expect(result.routedCost).toBeLessThan(result.totalCost!)
  })

  it('8. Applies capacity discount without double counting', () => {
    const workload = {
      ...sampleWorkload,
      routingShare: '30',
      committedCapacity: true,
    }
    const result = calculateWorkload(workload)
    expect(result.capacitySavings).toBeCloseTo(result.routedCost * 0.2)
    expect(result.finalOptimizedCost).toBeCloseTo(result.routedCost - result.capacitySavings)
    expect(result.finalOptimizedCost).toBeGreaterThanOrEqual(0)
  })
})
