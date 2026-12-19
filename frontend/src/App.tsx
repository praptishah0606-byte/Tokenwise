
import { useState } from 'react'
import WorkloadForm from './components/WorkloadForm'
import PlainEnglishIntake from './components/PlainEnglishIntake'
import './App.css'

interface AIWorkloadData {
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

const features = [
  {
    icon: '◈',
    title: 'Multi-Provider Comparison',
    description: 'Compare leading AI providers and models in one unified workspace.',
  },
  {
    icon: '↗',
    title: 'Smart Cost Analysis',
    description: 'Calculate monthly AI spending using transparent token pricing.',
  },
  {
    icon: '✦',
    title: 'Intelligent Recommendations',
    description: 'Discover cost-effective models without compromising quality.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Add Your Workload',
    description: 'Select an AI provider, model and monthly token usage.',
  },
  {
    number: '02',
    title: 'Analyze Spending',
    description: 'Calculate and compare your estimated AI infrastructure costs.',
  },
  {
    number: '03',
    title: 'Optimize & Save',
    description: 'Explore smarter model alternatives and cost-saving opportunities.',
  },
]

function App() {
  const [aiWorkload, setAiWorkload] = useState<AIWorkloadData | null>(null)

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">T</span>
          <span>
            Token<span className="brand-light">Wise</span>
          </span>
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#optimizer">Optimizer</a>
        </div>

        <a href="#optimizer" className="nav-button">
          Get Started <span>↗</span>
        </a>
      </nav>

      <main>
        <section className="hero-section">
          <div className="hero-glow" />

          <div className="announcement">
            <span className="announcement-dot" />
            AI COST INTELLIGENCE PLATFORM
            <span>✦</span>
          </div>

          <h1>
            Optimize your AI costs.
            <br />
            <span>Not your potential.</span>
          </h1>

          <p className="hero-description">
            Take control of your LLM spending. Compare AI providers,
            analyze workloads and discover smarter ways to reduce
            your AI infrastructure costs.
          </p>

          <div className="hero-actions">
            <a href="#optimizer" className="primary-button">
              Start Optimizing <span>→</span>
            </a>

            <a href="#how-it-works" className="secondary-button">
              Explore Platform <span>↗</span>
            </a>
          </div>

          <div className="trust-row">
            <span>✓ Multi-provider analysis</span>
            <span>✓ Transparent pricing</span>
            <span>✓ Data-driven insights</span>
          </div>
        </section>

        <section className="dashboard-preview">
          <div className="dashboard-top">
            <div>
              <span className="dashboard-eyebrow">
                WORKSPACE OVERVIEW
              </span>
              <h2>Your AI spending at a glance</h2>
            </div>

            <span className="live-label">
              <span /> Sample dashboard
            </span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Current monthly spend</span>
                <span className="stat-icon">＄</span>
              </div>
              <h3>$2,450.00</h3>
              <p>Illustrative sample data</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Potential monthly savings</span>
                <span className="stat-icon green-icon">↘</span>
              </div>
              <h3 className="green-text">$1,125.00</h3>
              <p>Illustrative sample data</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Optimization potential</span>
                <span className="stat-icon purple-icon">✦</span>
              </div>
              <h3>46%</h3>
              <p>Illustrative sample data</p>
            </div>
          </div>

          <div className="dashboard-bottom">
            <div>
              <span className="bottom-label">
                MONTHLY COST OVERVIEW
              </span>

              <div className="mini-chart">
                <div style={{ height: '42%' }} />
                <div style={{ height: '60%' }} />
                <div style={{ height: '50%' }} />
                <div style={{ height: '76%' }} />
                <div style={{ height: '62%' }} />
                <div style={{ height: '90%' }} />
                <div style={{ height: '68%' }} />
                <div style={{ height: '48%' }} />
                <div style={{ height: '32%' }} />
              </div>

              <div className="chart-caption">
                <span>Previous usage</span>
                <span>Illustrative chart</span>
              </div>
            </div>

            <div className="insight-card">
              <span className="insight-icon">✦</span>
              <div>
                <h3>Optimization insight</h3>
                <p>
                  Compare models with similar capabilities to identify
                  potential savings.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-tag">
            POWERFUL CAPABILITIES
          </div>

          <h2>
            Everything you need to
            <br />
            <span>optimize AI spending.</span>
          </h2>

          <p className="section-description">
            A smarter way to understand, compare and manage your
            LLM infrastructure costs.
          </p>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#optimizer">
                  Explore feature <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-tag">
            SIMPLE WORKFLOW
          </div>

          <h2>
            From usage to insights
            <br />
            <span>in three simple steps.</span>
          </h2>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* WORKLOAD OPTIMIZER */}
        <section id="optimizer">
          <PlainEnglishIntake
            onApply={(data) => {
              setAiWorkload(data)
              console.log('AI detected workload:', data)
            }}
          />

          <WorkloadForm aiWorkload={aiWorkload} />
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="brand">
          <span className="brand-icon">T</span>
          <span>
            Token<span className="brand-light">Wise</span>
          </span>
        </a>

        <p>Intelligent LLM cost optimization.</p>

        <span>
          © 2026 TokenWise. Built for smarter AI spending.
        </span>
      </footer>
    </div>
  )
}

export default App
