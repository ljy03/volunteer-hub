import { AdminDashboard } from '@/components/features/admin-dashboard'
import { VolunteerDashboard } from '@/components/features/volunteer-dashboard'
import { auth } from '@/lib/auth'

export default async function DashboardPage() {
  const session = await auth()

  if (!session) {
    return null
  }

  if (session.user.role === 'ADMIN') {
    return <AdminDashboard />
  }

  return <VolunteerDashboard />
}
