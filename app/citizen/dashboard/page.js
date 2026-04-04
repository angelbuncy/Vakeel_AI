'use client'

import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import StatCard from '@/components/StatCard'
import styles from '@/app/dashboard.module.css'

export default function CitizenDashboard() {
  const recentActivity = []

  const quickActions = [
    { label: 'Draft a Legal Notice', href: '/citizen/agent' },
    { label: 'Explain a Document', href: '/citizen/understand' },
    { label: 'Know Your Rights', href: '/citizen/rights' },
    { label: 'Search Case Law', href: '/citizen/search' }
  ]

  return (
    <>
      <PageHeader title="Good morning" />

      <div className={styles.grid}>
        <div className={styles.statsRow}>
          <StatCard label="Notices Drafted" value="0" trend="since joining" />
          <StatCard label="Documents Explained" value="0" />
          <StatCard label="Active Matters" value="0" />
          <StatCard label="Last Activity" value="N/A" />
        </div>

        <div className={styles.twoCol}>
          <div className="card">
            <h2 className={styles.sectionTitle}>Recent Activity</h2>
            <div className={styles.timeline}>
              {recentActivity.length === 0 ? (
                <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <svg style={{ opacity: 0.5, marginBottom: '1rem' }} width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  <p>Your timeline is empty. Try a quick action to get started.</p>
                </div>
              ) : (
                recentActivity.map((activity) => (
                  <div key={activity.id} className={styles.timelineRow}>
                    <div className={styles.timelineDate}>{activity.date}</div>
                    <div className={styles.timelineAction}>{activity.action}</div>
                    <span className="badge badge--type">{activity.type}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="card">
            <h2 className={styles.sectionTitle}>Quick Actions</h2>
            <div className={styles.actionList}>
              {quickActions.map((action, i) => (
                <Link key={i} href={action.href} className={styles.actionRow}>
                  <span>{action.label}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
