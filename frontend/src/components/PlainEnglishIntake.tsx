
import { useState } from 'react'

interface WorkloadData {
  provider: string
  model: string
  monthlyRequests: string
  inputTokens: string
  outputTokens: string
  task: string
  quality: string
  cacheShare: string
  batchShare: string
}

interface Props {
  onApply: (data: WorkloadData) => void
}

const emptyData: WorkloadData = {
  provider: '',
  model: '',
  monthlyRequests: '',
  inputTokens: '',
  outputTokens: '',
  task: '',
  quality: '',
  cacheShare: '',
  batchShare: '',
}

const fields: { key: keyof WorkloadData; label: string }[] = [
  { key: 'provider', label: 'AI Provider' },
  { key: 'model', label: 'AI Model' },
  { key: 'monthlyRequests', label: 'Monthly Requests' },
  { key: 'inputTokens', label: 'Average Input Tokens' },
  { key: 'outputTokens', label: 'Average Output Tokens' },
  { key: 'task', label: 'Task Type' },
  { key: 'quality', label: 'Quality Requirement' },
  { key: 'cacheShare', label: 'Repeated-Prefix Share (%)' },
  { key: 'batchShare', label: 'Batch-Eligible Share (%)' },
]

export default function PlainEnglishIntake({ onApply }: Props) {
  const [description, setDescription] = useState('')
  const [draft, setDraft] = useState<WorkloadData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleAnalyze() {
    if (!description.trim()) {
      setError('Please describe your AI workload.')
      return
    }

    setLoading(true)
    setError('')
    setDraft(null)

    try {
      const response = await fetch(
        'http://localhost:5000/api/parse-workload',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ description }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Unable to analyze workload.')
      }

      const data = result.data

      setDraft({
        provider: data.provider ?? '',
        model: data.model ?? '',
        monthlyRequests: String(data.monthlyRequests ?? ''),
        inputTokens: String(data.inputTokens ?? ''),
        outputTokens: String(data.outputTokens ?? ''),
        task: data.task ?? '',
        quality: data.quality ?? '',
        cacheShare: String(data.cacheShare ?? ''),
        batchShare: String(data.batchShare ?? ''),
      })
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.'
      )
    } finally {
      setLoading(false)
    }
  }

  function updateField(key: keyof WorkloadData, value: string) {
    setDraft(current =>
      current ? { ...current, [key]: value } : current
    )
  }

  return (
    <div className="plain-english-intake">
      <h2>Describe Your AI Workload</h2>

      <p>
        Describe your AI usage in plain English.
        AI will identify the workload details for you.
      </p>

      <textarea
        value={description}
        onChange={event => setDescription(event.target.value)}
        placeholder="Example: We use OpenAI for 25,000 requests per month, with 2,000 input tokens and 500 output tokens per request..."
        rows={5}
      />

      <button onClick={handleAnalyze} disabled={loading}>
        {loading ? 'Analyzing...' : 'Analyze Workload'}
      </button>

      {error && <p className="error-message">{error}</p>}

      {draft && (
        <div className="ai-review">
          <h3>Review Detected Details</h3>
          <p>Check and edit the details before applying them.</p>

          <div className="ai-review-fields">
            {fields.map(field => (
              <label key={field.key}>
                <span>{field.label}</span>
                <input
                  value={draft[field.key]}
                  onChange={event =>
                    updateField(field.key, event.target.value)
                  }
                  placeholder="Not detected"
                />
              </label>
            ))}
          </div>

          <button onClick={() => onApply(draft)}>
            Apply to Workload Form
          </button>
        </div>
      )}
    </div>
  )
}
