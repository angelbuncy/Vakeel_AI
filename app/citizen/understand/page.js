'use client'

import { useState } from 'react'
import PageHeader from '@/components/PageHeader'

export default function DocumentExplainerPage() {
  const [file, setFile] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)

  const handleUpload = (e) => {
    e.preventDefault()
    if (!file) return
    
    setIsAnalyzing(true)
    // Stub: Simulate AI document analysis
    setTimeout(() => {
      setIsAnalyzing(false)
      setResult({
        summary: "This is a standard 11-month rent agreement. The lock-in period is 6 months, meaning you cannot vacate before that without losing your deposit.",
        redFlags: [
          "Clause 4.2 states the landlord can increase rent by 15% after 11 months (standard is 5-10%).",
          "There is no mention of exactly how many days the landlord has to return your security deposit upon vacating."
        ],
        obligations: [
          "You must pay rent by the 5th of every month.",
          "You are responsible for minor repairs under ₹1,000."
        ]
      })
    }, 2500)
  }

  return (
    <>
      <PageHeader title="Document Explainer" />
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <p className="body-lg" style={{ marginBottom: 'var(--space-8)' }}>
          Upload a confusing legal contract, notice, or agreement. Our AI will translate it into plain English, highlighting red flags and your obligations.
        </p>

        {!result && (
          <div className="card" style={{ padding: '48px', textAlign: 'center', border: '1px dashed var(--border-default)' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto var(--space-4)', color: 'var(--accent-gold)' }}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
            
            <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)' }}>
              <input 
                type="file" 
                accept=".pdf,.docx,.jpg,.png" 
                onChange={(e) => setFile(e.target.files[0])}
                style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}
              />
              <button 
                type="submit" 
                className="btn btn--primary" 
                disabled={!file || isAnalyzing}
              >
                {isAnalyzing ? 'Analyzing Document...' : 'Explain this Document'}
              </button>
            </form>
          </div>
        )}

        {isAnalyzing && (
          <div style={{ marginTop: 'var(--space-8)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="skeleton" style={{ height: '240px', width: '100%' }} />
            <div className="skeleton" style={{ height: '60px', width: '100%' }} />
          </div>
        )}

        {result && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-elevated)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                <span style={{ fontWeight: 500 }}>{file?.name || 'document.pdf'}</span>
              </div>
              <button className="btn--ghost btn--sm" onClick={() => setResult(null)}>Upload Another</button>
            </div>

            <div className="card">
              <h3 className="heading-section" style={{ color: 'var(--accent-gold)', marginBottom: 'var(--space-3)' }}>Plain English Summary</h3>
              <p className="body-md">{result.summary}</p>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-6)'}}>
              <div className="card" style={{ flex: 1, borderColor: 'var(--danger-muted)' }}>
                <h3 className="heading-section" style={{ color: 'var(--danger)', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                  Red Flags
                </h3>
                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {result.redFlags.map((flag, i) => (
                    <li key={i} className="body-sm">{flag}</li>
                  ))}
                </ul>
              </div>

              <div className="card" style={{ flex: 1 }}>
                <h3 className="heading-section" style={{ color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>Key Obligations</h3>
                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {result.obligations.map((obs, i) => (
                    <li key={i} className="body-sm">{obs}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
