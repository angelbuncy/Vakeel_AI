'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import styles from '../login.module.css'

export default function LawyerLogin() {
  const [isSignIn, setIsSignIn] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    try {
      if (isSignIn) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
        router.push('/lawyer/dashboard')
      } else {
        const firstName = formData.get('firstName')
        const lastName = formData.get('lastName')
        const barCouncilNumber = formData.get('barCouncilNumber')
        
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: `${firstName} ${lastName}`,
              role: 'lawyer',
              bar_council_number: barCouncilNumber
            }
          }
        })
        if (error) throw error
        
        // Auto-signin after signup for demo purposes
        if (data.session) {
          router.push('/lawyer/dashboard')
        } else {
          setError('Check your email for the confirmation link.')
        }
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const formVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.2 } }
  }

  return (
    <div className={styles.container}>
      <div className={styles.glowBlue} />
      
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={`badge ${styles.roleBadge}`}>ADVOCATE PORTAL</span>
          
          <div className={styles.tabToggle}>
            <div className={styles.tabPill} data-state={isSignIn ? 'signin' : 'signup'} />
            <button type="button" className={styles.tabBtn} data-active={!isSignIn} onClick={() => setIsSignIn(false)}>Sign up</button>
            <button type="button" className={styles.tabBtn} data-active={isSignIn} onClick={() => setIsSignIn(true)}>Sign in</button>
          </div>

          <h1 className={styles.title}>{isSignIn ? 'Welcome back' : 'Create an account'}</h1>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <AnimatePresence mode="wait">
            {!isSignIn && (
              <motion.div 
                key="signup-fields"
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className={styles.animContainer}
              >
                <div className={styles.row}>
                  <div className="input-group">
                    <label htmlFor="firstName">First Name</label>
                    <input type="text" id="firstName" name="firstName" className="input" required />
                  </div>
                  <div className="input-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" name="lastName" className="input" required />
                  </div>
                </div>
                
                <div className="input-group">
                  <label htmlFor="barCouncilNumber">Bar Council Enrollment Number</label>
                  <input type="text" id="barCouncilNumber" name="barCouncilNumber" className="input" placeholder="e.g. D/1234/2021" required />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div layout className={styles.animContainer}>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <div className="input-icon-wrapper">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" />
                  <polyline points="22,6 12,13 2,6" stroke="currentColor" />
                </svg>
                <input type="email" id="email" name="email" className="input input--with-icon" required />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" className="input" required minLength={6} />
            </div>

            {isSignIn && (
              <div className={styles.forgotPassword}>
                <button type="button" className="btn--link">Forgot password?</button>
              </div>
            )}

            {error && (
              <p style={{ color: 'var(--danger)', fontSize: '13px', margin: '4px 0' }}>{error}</p>
            )}

            <button type="submit" className={`btn btn--primary btn--full ${styles.submitBtn}`} disabled={loading}>
              {loading ? 'Please wait...' : isSignIn ? 'Sign In' : 'Create Account'}
            </button>
          </motion.div>
        </form>

        <div className={styles.footer}>
          <p className={styles.footerText}>By continuing, you agree to VAKEEL.AI&apos;s Terms of Service and Privacy Policy.</p>
        </div>
      </div>
    </div>
  )
}
