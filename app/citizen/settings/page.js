import PageHeader from '@/components/PageHeader'
import { createClient } from '@/utils/supabase/server'

export default async function CitizenSettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const email = user?.email || 'citizen@example.com'

  return (
    <>
      <PageHeader title="Settings" />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-6)' }}>
        
        {/* Notifications */}
        <div className="card">
          <h3 className="heading-section" style={{ marginBottom: 'var(--space-6)' }}>Notifications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Email Updates</strong>
                <span className="body-sm">Receive detailed email notifications about your case history and documents.</span>
              </div>
              <label className="switch-wrapper">
                <input type="checkbox" className="switch-input" defaultChecked />
              </label>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>SMS Alerts</strong>
                <span className="body-sm">Get real-time text messages for critical timeline developments.</span>
              </div>
              <label className="switch-wrapper">
                <input type="checkbox" className="switch-input" defaultChecked />
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Marketing & Promotional</strong>
                <span className="body-sm">Receive news and promotional content regarding Vakeel.AI.</span>
              </div>
              <label className="switch-wrapper">
                <input type="checkbox" className="switch-input" />
              </label>
            </div>
          </div>
        </div>

        {/* Security / Privacy */}
        <div className="card">
          <h3 className="heading-section" style={{ marginBottom: 'var(--space-6)' }}>Security & Authentication</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div>
              <label className="label-mono-sm" style={{ display: 'block', marginBottom: '8px' }}>Security Email ({email})</label>
              <div style={{ display: 'flex', gap: '12px' }}>
                <input type="password" placeholder="Current Password" className="input input-premium" style={{ flex: 1 }} />
                <input type="password" placeholder="New Password" className="input input-premium" style={{ flex: 1 }} />
                <button className="btn btn--primary">Update</button>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Two-Factor Authentication</strong>
                <span className="body-sm">Secure your account with an extra verification step.</span>
              </div>
              <label className="switch-wrapper">
                <input type="checkbox" className="switch-input" />
              </label>
            </div>
            
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--danger)' }}>Delete Account</strong>
                <span className="body-sm">Permanently delete your account and all associated data.</span>
              </div>
              <button className="btn btn--primary" style={{ backgroundColor: 'var(--danger)', borderColor: 'var(--danger)' }}>Delete Account</button>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
