'use client'

import PageHeader from '@/components/PageHeader'
import Link from 'next/link'

export default function DocumentsPage() {
  const documents = []

  return (
    <>
      <PageHeader title="My Documents" />
      
      <div style={{ marginBottom: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)' }}>
        <button className="btn btn--primary">Upload Document</button>
        <Link href="/citizen/understand" className="btn btn--ghost">Explain a Document</Link>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date Uploaded</th>
              <th>Document Name</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: 'var(--space-16) var(--space-8)', color: 'var(--text-muted)' }}>
                  <svg style={{ opacity: 0.3, marginBottom: 'var(--space-4)' }} width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                  </svg>
                  <p>Your document vault is currently empty.</p>
                  <p className="body-sm" style={{ marginTop: 'var(--space-2)' }}>Upload legal documents securely to have Vakeel.AI analyze them.</p>
                </td>
              </tr>
            ) : (
              documents.map(doc => (
                <tr key={doc.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{doc.date}</td>
                  <td style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                    </svg>
                    {doc.title}
                  </td>
                  <td><span className="badge badge--type">{doc.type}</span></td>
                  <td>
                    <button className="btn--link" style={{ marginRight: '16px' }}>View</button>
                    <button className="btn--link" style={{ color: 'var(--accent-gold)' }}>Explain via AI</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
