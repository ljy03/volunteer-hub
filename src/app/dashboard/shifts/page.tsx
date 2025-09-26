import { CreateShiftForm } from '@/components/features/create-shift-form'
import { ShiftsList } from '@/components/features/shifts-list'
import { auth } from '@/lib/auth'

export default async function ShiftsPage() {
  const session = await auth()

  if (!session) {
    return null
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shifts</h1>
          <p className="text-gray-600">
            {session.user.role === 'ADMIN' 
              ? 'Manage volunteer shifts and events'
              : 'Browse and sign up for volunteer shifts'
            }
          </p>
        </div>
        {session.user.role === 'ADMIN' && (
          <CreateShiftForm />
        )}
      </div>

      <ShiftsList userRole={session.user.role} />
    </div>
  )
}
