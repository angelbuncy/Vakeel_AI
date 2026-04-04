'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from './PageHeader.module.css'

export default function PageHeader({ title, breadcrumb }) {
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Simulated search results for demo
  const results = searchQuery.length > 2 ? [
    { type: 'CASE', title: 'Kesavananda Bharati v. State of Kerala', excerpt: 'Basic structure doctrine relating to constitutional amendments.' },
    { type: 'SECTION', title: 'Section 106 - Transfer of Property Act', excerpt: 'Notice requirements for lease termination.' }
  ] : []

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={`heading-page ${styles.title}`}>{title}</h1>
        {breadcrumb && (
          <div className={styles.breadcrumbs}>
            <Link href="/">Home</Link>
            {' / '}
            <span>{breadcrumb}</span>
          </div>
        )}
      </div>

      <div className={styles.right}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className={styles.searchContainer}>
            <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              type="text" 
              className={styles.searchInput}
              placeholder="Search cases, sections, laws..." 
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            
            {searchFocused && results.length > 0 && (
              <div className={styles.searchResults}>
                {results.map((r, i) => (
                  <div key={i} className={styles.searchResultRow}>
                    <span className={`label-mono ${styles.searchResultType}`}>{r.type}</span>
                    <div className={styles.searchResultTitle}>{r.title}</div>
                    <div className={styles.searchResultExcerpt}>{r.excerpt}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
