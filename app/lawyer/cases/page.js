import PageHeader from '@/components/PageHeader'

export default function LawyerCasesPage() {
  return (
    <>
      <PageHeader title="Active Cases" />
      
      <div style={{ marginBottom: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)' }}>
        <button className="btn btn--primary">Log New Case</button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Case Number</th>
              <th>Client</th>
              <th>Court & Hearing</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: 'var(--space-16) var(--space-8)', color: 'var(--text-muted)' }}>
                <svg style={{ opacity: 0.3, marginBottom: 'var(--space-4)' }} width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
                <p>No active cases tracked.</p>
                <p className="body-sm" style={{ marginTop: 'var(--space-2)' }}>Start tracking case dockets and upcoming hearings here.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}
