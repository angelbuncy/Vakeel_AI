import styles from '@/app/dashboard.module.css'

export default function StatCard({ label, value, trend, icon }) {
  return (
    <div className={`card ${styles.statCard}`}>
      <div className={styles.statContent}>
        <div className={styles.statValue}>{value}</div>
        <div className={styles.statLabel}>{label}</div>
        {trend && (
          <div className={styles.statTrend}>
            {trend}
          </div>
        )}
      </div>
      {icon && <div className={styles.statIcon}>{icon}</div>}
    </div>
  )
}
