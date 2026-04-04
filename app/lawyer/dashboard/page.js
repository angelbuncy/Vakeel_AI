'use client'

import PageHeader from '@/components/PageHeader'
import StatCard from '@/components/StatCard'
import styles from '@/app/dashboard.module.css'

export default function LawyerDashboard() {
  const researchHistory = []
  const reminders = []

  return (
    <>
      <PageHeader title="Workspace Overview" />

      <div className={styles.grid}>
        <div className={styles.statsRow}>
          <StatCard label="Active Cases" value="0" />
          <StatCard label="Petitions Drafted" value="0" trend="all time" />
          <StatCard label="Research Queries" value="0" />
          <StatCard label="Avg. Time Saved" value="0h" trend="per case" />
        </div>

        <div className={styles.twoCol}>
          <div className="card">
            <h2 className={styles.sectionTitle}>Recent AI Work</h2>
            <div className={styles.timeline}>
              {researchHistory.length === 0 ? (
                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <svg style={{ opacity: 0.5, marginBottom: '1rem' }} width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                  <p>No recent activity. Start your first research task or draft a petition.</p>
                  <button className="btn btn--primary" style={{ marginTop: '1rem' }}>New AI Task</button>
                </div>
              ) : (
                researchHistory.map((item) => (
                  <div key={item.id} className={styles.timelineRow}>
                    <div className={styles.timelineDate}>{item.date}</div>
                    <div className={styles.timelineAction}>{item.query}</div>
                    <span className="badge badge--type">{item.type}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="card">
            <h2 className={styles.sectionTitle}>Upcoming Reminders</h2>
            <div className={styles.actionList}>
              {reminders.length === 0 ? (
                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <p>You have no pending reminders or deadlines.</p>
                </div>
              ) : (
                reminders.map((reminder) => (
                  <div key={reminder.id} className={styles.actionRow} style={{ cursor: 'default' }}>
                    <span>{reminder.text}</span>
                    <span className="label-mono-sm">{reminder.due}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
