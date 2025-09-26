'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { api } from '@/lib/trpc'
import { Calendar, Clock, Edit, MapPin, Trash2, Users } from 'lucide-react'
import { useState } from 'react'

interface ShiftsListProps {
  userRole: string
}

export function ShiftsList({ userRole }: ShiftsListProps) {
  const { data: shifts, isLoading, refetch } = api.shifts.getAll.useQuery()
  const { toast } = useToast()
  const [signingUp, setSigningUp] = useState<string | null>(null)

  const signUpMutation = api.shifts.signUp.useMutation({
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'You have successfully signed up for this shift!',
      })
      refetch()
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
  })

  const cancelMutation = api.shifts.cancel.useMutation({
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'You have cancelled your shift assignment.',
      })
      refetch()
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
  })

  const deleteMutation = api.shifts.delete.useMutation({
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'Shift deleted successfully.',
      })
      refetch()
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
  })

  const handleSignUp = async (shiftId: string) => {
    setSigningUp(shiftId)
    try {
      await signUpMutation.mutateAsync({ shiftId })
    } finally {
      setSigningUp(null)
    }
  }

  const handleCancel = async (shiftId: string) => {
    try {
      await cancelMutation.mutateAsync({ shiftId })
    } catch (error) {
      // Error handled by mutation
    }
  }

  const handleDelete = async (shiftId: string) => {
    if (confirm('Are you sure you want to delete this shift?')) {
      try {
        await deleteMutation.mutateAsync({ id: shiftId })
      } catch (error) {
        // Error handled by mutation
      }
    }
  }

  if (isLoading) {
    return <div>Loading shifts...</div>
  }

  if (!shifts || shifts.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">No shifts available</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {shifts.map((shift) => {
        const isSignedUp = shift.assignments.some(
          assignment => assignment.status === 'CONFIRMED'
        )
        const isFull = shift.assignments.filter(
          assignment => assignment.status === 'CONFIRMED'
        ).length >= shift.maxVolunteers
        const isPast = new Date(shift.startTime) < new Date()

        return (
          <Card key={shift.id} className="relative">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {shift.title}
                {userRole === 'ADMIN' && (
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(shift.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardTitle>
              <CardDescription>
                {shift.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date(shift.startTime).toLocaleDateString()}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  {new Date(shift.startTime).toLocaleTimeString()} - {new Date(shift.endTime).toLocaleTimeString()}
                </div>
                {shift.location && (
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {shift.location}
                  </div>
                )}
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  {shift.assignments.filter(a => a.status === 'CONFIRMED').length} / {shift.maxVolunteers} volunteers
                </div>
              </div>

              {userRole === 'VOLUNTEER' && !isPast && (
                <div className="pt-4">
                  {isSignedUp ? (
                    <Button
                      variant="outline"
                      onClick={() => handleCancel(shift.id)}
                      className="w-full"
                    >
                      Cancel Sign-up
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleSignUp(shift.id)}
                      disabled={isFull || signingUp === shift.id}
                      className="w-full"
                    >
                      {signingUp === shift.id ? 'Signing up...' : isFull ? 'Full' : 'Sign Up'}
                    </Button>
                  )}
                </div>
              )}

              {userRole === 'ADMIN' && (
                <div className="pt-4">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      // TODO: Implement edit functionality
                      alert('Edit functionality coming soon!')
                    }}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Shift
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
