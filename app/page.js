'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import styles from './page.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
}

const stagger = {
  visible: { transition: { staggerChildren: 0.07 } }
}

export default function LandingPage() {
  return (
    <div className={styles.landing}>
      {/* Radial Glows */}
      <div className={styles.glowBlue} />
      <div className={styles.glowGold} />

      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <span className={styles.logo}>VAKEEL.AI</span>
        </div>
      </nav>

      {/* Hero */}
      <motion.main
        className={styles.hero}
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <motion.div variants={fadeUp} className={styles.heroBadge}>
          <span className="badge">Legal Intelligence Platform</span>
        </motion.div>

        <motion.h1 variants={fadeUp} className={styles.heroTitle}>
          Justice, Accessible.<br />
          <em>To Everyone.</em>
        </motion.h1>

        <motion.p variants={fadeUp} className={styles.heroSubtitle}>
          An AI-powered legal platform that demystifies law for citizens
          and accelerates case work for advocates.
        </motion.p>

        <motion.div variants={fadeUp} className={styles.roleCards}>
          {/* Citizen Card */}
          <Link href="/login/citizen" className={styles.roleCard}>
            <span className="label-mono-sm">For Citizens</span>
            <h2 className={styles.roleCardTitle}>I need legal help</h2>
            <p className={styles.roleCardBody}>
              Understand legal documents, know your rights, and draft
              notices — without paying for consultation.
            </p>
            <span className={styles.roleCardCta}>
              Enter Portal
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>

          {/* Advocate Card */}
          <Link href="/login/lawyer" className={styles.roleCard}>
            <span className="label-mono-sm">For Advocates</span>
            <h2 className={styles.roleCardTitle}>I am a lawyer</h2>
            <p className={styles.roleCardBody}>
              Research cases faster, draft stronger petitions, and access
              legal references with AI assistance.
            </p>
            <span className={styles.roleCardCta}>
              Enter Portal
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>
        </motion.div>
      </motion.main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>VAKEEL.AI does not constitute legal advice. This is an AI-assisted legal information tool.</p>
      </footer>
    </div>
  )
}
