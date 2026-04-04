'use client'

import PageHeader from '@/components/PageHeader'
import Link from 'next/link'

export default function NoticesPage() {
  const notices = []

  return (
    <>
      <PageHeader title="My Notices" />
      
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <Link href="/citizen/agent" className="btn btn--primary">Draft New Notice</Link>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Notice Title</th>
              <th>Case Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {notices.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: 'var(--space-16) var(--space-8)', color: 'var(--text-muted)' }}>
                  <svg style={{ opacity: 0.3, marginBottom: 'var(--space-4)' }} width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                  </svg>
                  <p>You haven't generated any notices yet.</p>
                  <p className="body-sm" style={{ marginTop: 'var(--space-2)' }}>Use Vakeel.AI to draft your first legal notice quickly and accurately.</p>
                </td>
              </tr>
            ) : (
              notices.map(notice => (
                <tr key={notice.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{notice.date}</td>
                  <td style={{ fontWeight: 500 }}>{notice.title}</td>
                  <td><span className="badge badge--type">{notice.type}</span></td>
                  <td>
                    <span style={{ 
                      color: notice.status === 'Draft' ? 'var(--text-secondary)' : 'var(--success)',
                      fontSize: '13px'
                    }}>
                      {notice.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn--link" style={{ marginRight: '16px' }}>View</button>
                    <button className="btn--link">Download PDF</button>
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
