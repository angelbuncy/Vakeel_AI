'use client'

import { useState } from 'react'
import PageHeader from '@/components/PageHeader'
import styles from '@/app/dashboard.module.css' // reusing some shared layouts

export default function SemanticSearchPage() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [isSearching, setIsSearching] = useState(false)

  // Hardcoded for demo/stub but would connect to Pinecone/Supabase vector search
  const filters = ['All', 'Case Law', 'Legal Sections', 'Acts', 'Judgments']
  
  const results = [
    {
      id: 1,
      type: 'CASE',
      source: 'Supreme Court of India',
      title: 'Kesavananda Bharati v. State of Kerala (1973)',
      excerpt: 'The Supreme Court held that while Parliament has wide powers to amend the Constitution, it cannot alter its basic structure. This doctrine remains the cornerstone of Indian constitutional jurisprudence.',
      relevance: 95
    },
    {
      id: 2,
      type: 'SECTION',
      source: 'Indian Penal Code',
      title: 'Section 124A - Sedition',
      excerpt: 'Whoever by words, either spoken or written, or by signs, or by visible representation, or otherwise, brings or attempts to bring into hatred or contempt, or excites or attempts to excite disaffection towards the Government established by law in India...',
      relevance: 78
    },
    {
      id: 3,
      type: 'ACT',
      source: 'Parliament of India',
      title: 'The Information Technology Act, 2000',
      excerpt: 'An Act to provide legal recognition for transactions carried out by means of electronic data interchange and other means of electronic communication, commonly referred to as "electronic commerce"...',
      relevance: 62
    }
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    setIsSearching(true)
    setTimeout(() => setIsSearching(false), 800)
  }

  return (
    <>
      <PageHeader title="Semantic Search" />
      
      <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <svg style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              type="text" 
              className="input" 
              placeholder="Describe your legal issue, ask a question, or search by section..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ padding: '18px 24px 18px 56px', fontSize: '18px' }}
            />
          </div>
          <button type="submit" className="btn btn--primary" style={{ padding: '18px 32px' }}>Search</button>
        </form>

        <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
          {filters.map(f => (
            <button 
              key={f} 
              className={`btn--pill-option ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div>
          {isSearching ? (
             <div className="skeleton" style={{ height: '140px', width: '100%', marginBottom: 'var(--space-4)' }} />
          ) : (
            results.map(res => (
              <div key={res.id} className="card" style={{ marginBottom: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <span className="badge">{res.type}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{res.source}</span>
                  </div>
                </div>
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: '500', color: 'var(--text-primary)' }}>{res.title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  {res.excerpt}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flex: 1 }}>
                    <span className="label-mono-sm" style={{ width: '40px' }}>{res.relevance}%</span>
                    <div className="progress-bar" style={{ maxWidth: '100px' }}>
                      <div className="progress-bar-fill progress-bar-fill--gold" style={{ width: `${res.relevance}%` }} />
                    </div>
                  </div>
                  <button className="btn--link" style={{ fontSize: '13px' }}>View Full →</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  )
}
