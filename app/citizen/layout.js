import Sidebar from '@/components/Sidebar'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function CitizenLayout({ children }) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login/citizen')
  }

  // Get profile data (not strictly necessary for demo but good practice)
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar role="citizen" user={profile || user?.user_metadata} />
      <main style={{ flex: 1, marginLeft: 'var(--sidebar-width)', padding: '40px 48px' }}>
        {children}
      </main>
    </div>
  )
}
