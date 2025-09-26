'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/trpc'
import { Calendar, Clock, Mail, Phone, User } from 'lucide-react'

export function VolunteersList() {
  const { data: volunteers, isLoading } = api.admin.getVolunteers.useQuery()

  if (isLoading) {
    return <div>Loading volunteers...</div>
  }

  if (!volunteers || volunteers.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-gray-500">No volunteers found</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {volunteers.map((volunteer) => (
        <Card key={volunteer.id}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="h-5 w-5 mr-2" />
              {volunteer.name}
            </CardTitle>
            <CardDescription>
              Volunteer since {new Date(volunteer.createdAt).toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="h-4 w-4 mr-2" />
                {volunteer.email}
              </div>
              {volunteer.phone && (
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="h-4 w-4 mr-2" />
                  {volunteer.phone}
                </div>
              )}
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                {volunteer.assignments.length} shifts assigned
              </div>
            </div>

            {volunteer.assignments.length > 0 && (
              <div className="pt-4 border-t">
                <h4 className="font-medium text-sm mb-2">Recent Shifts</h4>
                <div className="space-y-1">
                  {volunteer.assignments.slice(0, 3).map((assignment) => (
                    <div key={assignment.id} className="text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {assignment.shift.title}
                      </div>
                      <div className="text-xs text-gray-500 ml-4">
                        {new Date(assignment.shift.startTime).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                  {volunteer.assignments.length > 3 && (
                    <div className="text-xs text-gray-500">
                      +{volunteer.assignments.length - 3} more shifts
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
