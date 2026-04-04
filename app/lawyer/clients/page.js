'use client'

import PageHeader from '@/components/PageHeader'

export default function ClientsPage() {
  const clients = []

  return (
    <>
      <PageHeader title="Client Management" />
      
      <div style={{ marginBottom: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)' }}>
        <button className="btn btn--primary">Add New Client</button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Client Name</th>
              <th>Contact Info</th>
              <th>Active Case Summary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: 'var(--space-16) var(--space-8)', color: 'var(--text-muted)' }}>
                  <svg style={{ opacity: 0.3, marginBottom: 'var(--space-4)' }} width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                  <p>Your client roster is currently empty.</p>
                  <p className="body-sm" style={{ marginTop: 'var(--space-2)' }}>Add your first client to start managing their case securely.</p>
                </td>
              </tr>
            ) : (
              clients.map(c => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 500 }}>{c.name}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', fontSize: '12px', color: 'var(--text-secondary)' }}>
                      <span>{c.email}</span>
                      <span>{c.phone}</span>
                    </div>
                  </td>
                  <td>{c.case}</td>
                  <td>
                    <span style={{ 
                      color: c.status === 'Active' ? 'var(--success)' : 'var(--accent-gold)',
                      fontSize: '13px'
                    }}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn--link" style={{ marginRight: '16px' }}>Files</button>
                    <button className="btn--link">Edit</button>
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
