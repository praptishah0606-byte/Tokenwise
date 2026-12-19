
import type { ChangeEvent } from 'react'
import { modelPricing } from '../data/pricingData'

export type WorkloadData = {
  id: number
  provider: string
  model: string
  requests: string
  inputTokens: string
  outputTokens: string
}

type WorkloadField = Exclude<keyof WorkloadData, 'id'>

type Props = {
  data: WorkloadData
  onChange: (id: number, field: WorkloadField, value: string) => void
  onRemove: (id: number) => void
}

const providers = [...new Set(modelPricing.map(item => item.provider))]

function WorkloadLine({ data, onChange, onRemove }: Props) {
  const availableModels = modelPricing.filter(
    item => item.provider === data.provider
  )

  const selectedModel = availableModels.find(
    item => item.id === data.model
  ) ?? availableModels[0]

  function update(
    field: WorkloadField,
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    onChange(data.id, field, e.target.value)
  }

  function changeProvider(e: ChangeEvent<HTMLSelectElement>) {
    const nextProvider = e.target.value
    const firstModel = modelPricing.find(
      item => item.provider === nextProvider
    )

    onChange(data.id, 'provider', nextProvider)

    if (firstModel) {
      onChange(data.id, 'model', firstModel.id)
    }
  }

  return (
    <div className="workload-line">
      <div className="workload-line-heading">
        <h3>Workload Line {data.id}</h3>
        <button type="button" onClick={() => onRemove(data.id)}>
          Remove
        </button>
      </div>

      <div className="form-grid">
        <label>
          AI Provider
          <select value={data.provider} onChange={changeProvider}>
            {providers.map(provider => (
              <option key={provider} value={provider}>{provider}</option>
            ))}
          </select>
        </label>

        <label>
          AI Model
          <select value={selectedModel?.id ?? ''} onChange={e => update('model', e)}>
            {availableModels.map(model => (
              <option key={model.id} value={model.id}>
                {model.name} ({model.tier})
              </option>
            ))}
          </select>
        </label>

        <label>
          Monthly Requests
          <input type="number" min="1" value={data.requests}
            onChange={e => update('requests', e)} required />
        </label>

        <label>
          Average Input Tokens
          <input type="number" min="0" value={data.inputTokens}
            onChange={e => update('inputTokens', e)} required />
        </label>

        <label>
          Average Output Tokens
          <input type="number" min="0" value={data.outputTokens}
            onChange={e => update('outputTokens', e)} required />
        </label>
      </div>

      {selectedModel && (
        <div className="model-pricing">
          <p>Input: ${selectedModel.inputPrice} / 1M tokens</p>
          <p>Output: ${selectedModel.outputPrice} / 1M tokens</p>
          <a href={selectedModel.source} target="_blank" rel="noreferrer">
            Official Pricing Source ↗
          </a>
        </div>
      )}
    </div>
  )
}

export default WorkloadLine
