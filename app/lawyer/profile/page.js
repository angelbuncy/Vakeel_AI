import PageHeader from '@/components/PageHeader'
import { createClient } from '@/utils/supabase/server'

export default async function LawyerProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const fullName = user?.user_metadata?.full_name || 'Advocate'
  const email = user?.email || 'advocate@example.com'
  const initial = fullName.charAt(0).toUpperCase()

  return (
    <>
      <PageHeader title="Advocate Profile" />
      
      <div className="card" style={{ marginTop: 'var(--space-6)', padding: 0, overflow: 'hidden' }}>
        <div className="glass-banner" style={{ padding: 'var(--space-12)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)' }}>
          {/* Avatar Section */}
          <div className="avatar-animated" style={{
            width: '120px', height: '120px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontSize: '48px'
          }}>
            {initial}
          </div>
          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <h2 className="heading-section" style={{ color: 'var(--text-primary)' }}>{fullName}</h2>
            <span className="badge badge--status" style={{ marginTop: 'var(--space-2)' }}>Verified Advocate</span>
          </div>
          <button className="btn btn--ghost btn--sm" style={{ backdropFilter: 'blur(10px)', marginTop: 'var(--space-2)' }}>Update License & Picture</button>
        </div>

        <div style={{ padding: 'var(--space-8)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div className="twoCol" style={{ gap: 'var(--space-4)', gridTemplateColumns: '1fr 1fr' }}>
              <div>
                <label className="label-mono-sm" style={{ display: 'block', marginBottom: '8px' }}>Full Name</label>
                <input type="text" className="input input-premium" defaultValue={fullName} />
              </div>
              <div>
                <label className="label-mono-sm" style={{ display: 'block', marginBottom: '8px' }}>Bar Council Number</label>
                <input type="text" className="input input-premium" defaultValue="D/1234/2015" />
              </div>
            </div>

            <div>
              <label className="label-mono-sm" style={{ display: 'block', marginBottom: '8px' }}>Email Address</label>
              <input type="email" className="input input-premium" defaultValue={email} disabled style={{ opacity: 0.7 }} />
            </div>

            <div>
              <label className="label-mono-sm" style={{ display: 'block', marginBottom: '8px' }}>Chamber Phone Number</label>
              <input type="tel" className="input input-premium" defaultValue="+91 98765 00000" />
            </div>

            <div>
              <label className="label-mono-sm" style={{ display: 'block', marginBottom: '8px' }}>Chamber Address</label>
              <textarea className="input input-premium" rows="3" defaultValue="Chamber No. 104, High Court Annexe, New Delhi"></textarea>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-4)' }}>
              <button className="btn btn--primary">Save Configuration</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
