'use client'

import { useState } from 'react'
import PageHeader from '@/components/PageHeader'
import styles from '@/app/dashboard.module.css'

export default function RightsPage() {
  const [openSection, setOpenSection] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [llmResults, setLlmResults] = useState([])
  const [hasSearched, setHasSearched] = useState(false)

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id)
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setIsLoading(true)
    setHasSearched(true)
    setLlmResults([])

    try {
      const res = await fetch('/api/agent/rights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery })
      })
      const data = await res.json()
      
      if (data.rights && Array.isArray(data.rights)) {
        setLlmResults(data.rights)
      } else {
        setLlmResults([])
      }
    } catch (error) {
      console.error(error)
      setLlmResults([])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <PageHeader title="Constitutional Rights Engine" />

      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        
        <div className="card" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
          <h2 className="heading-section" style={{ marginBottom: 'var(--space-2)' }}>Vakeel.AI Law Analyzer</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
            Describe your situation (e.g. <em>"I got fired without warning"</em> or <em>"Police are harassing me"</em>) and our local LLM will identify the exact Constitutional Rights protecting you.
          </p>
          <form onSubmit={handleSearch} style={{ position: 'relative', display: 'flex', gap: 'var(--space-4)' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <svg style={{ position: 'absolute', left: '16px', top: '16px', color: 'var(--text-muted)' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input 
                type="text" 
                className="input" 
                placeholder="Describe your situation to the AI..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '48px', fontSize: '16px', padding: '16px 16px 16px 48px', height: '100%' }}
                disabled={isLoading}
              />
            </div>
            <button type="submit" className="btn btn--primary" disabled={isLoading || !searchQuery.trim()}>
              {isLoading ? 'Analyzing Laws...' : 'Search Rights'}
            </button>
          </form>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
            <div className="typing-dot" style={{ width: '12px', height: '12px', margin: '0 4px', animationDuration: '1.4s' }}></div>
            <div className="typing-dot" style={{ width: '12px', height: '12px', margin: '0 4px', animationDuration: '1.4s', animationDelay: '0.2s' }}></div>
            <div className="typing-dot" style={{ width: '12px', height: '12px', margin: '0 4px', animationDuration: '1.4s', animationDelay: '0.4s' }}></div>
            <h3 className="heading-section" style={{ marginTop: 'var(--space-6)' }}>Consulting the Indian Constitution...</h3>
            <p className="body-sm" style={{ marginTop: 'var(--space-2)' }}>Vakeel.AI is reading locally via Llama 3.</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !hasSearched && (
           <div style={{ textAlign: 'center', padding: 'var(--space-10) 0', color: 'var(--text-muted)' }}>
             <p>Awaiting your query to query the LLM.</p>
           </div>
        )}

        {/* No Results from Search */}
        {!isLoading && hasSearched && llmResults.length === 0 && (
          <div style={{ textAlign: 'center', padding: 'var(--space-10) 0', color: 'var(--danger)' }}>
            <p>Vakeel.AI could not map this to a specific fundamental right, or the LLM failed to format the response.</p>
          </div>
        )}

        {/* Results */}
        {!isLoading && llmResults.length > 0 && (
          <div>
            <h2 className="heading-section" style={{ marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 'var(--space-2)' }}>
              AI Generated Rights
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {llmResults.map((item, idx) => {
                const itemId = item.id || `llm-res-${idx}`;
                const isOpen = openSection === itemId;
                return (
                  <div key={itemId} className="accordion-item">
                    <button 
                      className="accordion-trigger" 
                      onClick={() => toggleSection(itemId)}
                      data-open={isOpen}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span>{item.title}</span>
                        <span className="label-mono-sm" style={{ textTransform: 'none' }}>{item.basis}</span>
                      </div>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </button>
                    
                    {isOpen && (
                      <div className="accordion-content">
                        <div style={{ marginBottom: 'var(--space-4)', color: 'var(--text-primary)' }}>
                          <strong>Plain Language Explanation:</strong><br />
                          {item.explanation}
                        </div>
                        <div style={{ background: 'var(--bg-elevated)', padding: 'var(--space-4)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--accent-gold)', boxShadow: 'var(--shadow-sm)' }}>
                          <strong>What to do if violated:</strong><br />
                          {item.action}
                        </div>
                        
                        {item.meta_tags && Array.isArray(item.meta_tags) && (
                          <div style={{ marginTop: 'var(--space-4)', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {item.meta_tags.map(tag => (
                              <span key={tag} className="badge badge--status label-mono-sm">#{tag}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
