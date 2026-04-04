'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import styles from './Sidebar.module.css'

const citizenNav = [
  {
    label: 'OVERVIEW',
    items: [
      { name: 'Dashboard', href: '/citizen/dashboard' }
    ]
  },
  {
    label: 'LEGAL AGENT',
    items: [
      { name: 'AI Assistant', href: '/citizen/agent' },
      { name: 'My Notices', href: '/citizen/notices' },
      { name: 'My Documents', href: '/citizen/documents' }
    ]
  },
  {
    label: 'UNDERSTAND THE LAW',
    items: [
      { name: 'Document Explainer', href: '/citizen/understand' },
      { name: 'Know Your Rights', href: '/citizen/rights' }
    ]
  },
  {
    label: 'RESEARCH',
    items: [
      { name: 'Search Cases & Laws', href: '/citizen/search' }
    ]
  },
  {
    label: 'ACCOUNT',
    items: [
      { name: 'Profile', href: '/citizen/profile' },
      { name: 'Settings', href: '/citizen/settings' }
    ]
  }
]

const lawyerNav = [
  {
    label: 'OVERVIEW',
    items: [
      { name: 'Dashboard', href: '/lawyer/dashboard' }
    ]
  },
  {
    label: 'AI WORKSPACE',
    items: [
      { name: 'Legal Agent', href: '/lawyer/agent' },
      { name: 'Petition Drafting', href: '/lawyer/petitions' }
    ]
  },
  {
    label: 'RESEARCH',
    items: [
      { name: 'Case Law Search', href: '/lawyer/research' },
      { name: 'Legal Sections', href: '/lawyer/sections' },
      { name: 'Historical Analysis', href: '/lawyer/history' }
    ]
  },
  {
    label: 'CLIENT MANAGEMENT',
    items: [
      { name: 'My Clients', href: '/lawyer/clients' },
      { name: 'Case Files', href: '/lawyer/cases' }
    ]
  },
  {
    label: 'ACCOUNT',
    items: [
      { name: 'Profile', href: '/lawyer/profile' },
      { name: 'Settings', href: '/lawyer/settings' }
    ]
  }
]

export default function Sidebar({ role = 'citizen', user = null }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const navData = role === 'lawyer' ? lawyerNav : citizenNav

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const userInitial = user?.full_name ? user.full_name.charAt(0).toUpperCase() : (role === 'lawyer' ? 'A' : 'C')
  const userName = user?.full_name || (role === 'lawyer' ? 'Advocate Name' : 'Citizen Name')

  return (
    <aside className={styles.sidebar}>
      <div className={styles.topSection}>
        <Link href={`/${role}/dashboard`} className={styles.logo}>VAKEEL.AI</Link>
        <span className={styles.roleBadge}>{role} PORTAL</span>
      </div>

      <nav className={styles.nav}>
        {navData.map((group, idx) => (
          <div key={idx} className={styles.navGroup}>
            <div className={styles.navGroupLabel}>{group.label}</div>
            {group.items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className={styles.navItem}
                  data-active={isActive}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      <div className={styles.bottomSection}>
        <div className={styles.user}>
          <div className={styles.avatar}>{userInitial}</div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{userName}</span>
            <span className={styles.userRole}>{role}</span>
          </div>
        </div>
        <button onClick={handleSignOut} className={styles.signOutBtn}>
          Sign Out
        </button>
      </div>
    </aside>
  )
}
