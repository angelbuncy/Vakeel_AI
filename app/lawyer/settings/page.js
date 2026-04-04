import PageHeader from '@/components/PageHeader'
import { createClient } from '@/utils/supabase/server'

export default async function LawyerSettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const email = user?.email || 'advocate@example.com'

  return (
    <>
      <PageHeader title="Advocate Settings" />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-6)' }}>
        
        {/* Notifications */}
        <div className="card">
          <h3 className="heading-section" style={{ marginBottom: 'var(--space-6)' }}>Notifications & Alerts</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>New Client Inquiries</strong>
                <span className="body-sm">Receive email and ping alerts when a citizen books a consultation.</span>
              </div>
              <label className="switch-wrapper">
                <input type="checkbox" className="switch-input" defaultChecked />
              </label>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>High Court Cause List Drops</strong>
                <span className="body-sm">Automated SMS parsed from daily cause lists regarding your matters.</span>
              </div>
              <label className="switch-wrapper">
                <input type="checkbox" className="switch-input" defaultChecked />
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Vakeel.AI Beta Features</strong>
                <span className="body-sm">Get early access to new AI petition drafting models.</span>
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
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Hardware Two-Factor Auth</strong>
                <span className="body-sm">Secure your Bar verified account using a physical key or authenticator app.</span>
              </div>
              <label className="switch-wrapper">
                <input type="checkbox" className="switch-input" />
              </label>
            </div>
            
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: 'var(--danger)' }}>Deactivate Chamber Account</strong>
                <span className="body-sm">Remove yourself from the Vakeel network and archive cases.</span>
              </div>
              <button className="btn btn--primary" style={{ backgroundColor: 'var(--danger)', borderColor: 'var(--danger)' }}>Deactivate</button>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
