import { VolunteersList } from '@/components/features/volunteers-list'
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function VolunteersPage() {
  const session = await auth()

  if (!session || session.user.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Volunteers</h1>
        <p className="text-gray-600">Manage volunteer profiles and assignments</p>
      </div>

      <VolunteersList />
    </div>
  )
}
