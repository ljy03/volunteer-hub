'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/trpc'
import { Calendar, Clock, User } from 'lucide-react'
import Link from 'next/link'

export function VolunteerDashboard() {
  const { data: myShifts, isLoading } = api.shifts.getMyShifts.useQuery()

  if (isLoading) {
    return <div>Loading...</div>
  }

  const upcomingShifts = myShifts?.filter(assignment => 
    new Date(assignment.shift.startTime) > new Date()
  ) || []

  const pastShifts = myShifts?.filter(assignment => 
    new Date(assignment.shift.startTime) <= new Date()
  ) || []

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
          My Volunteer Dashboard
        </h1>
        <p className="text-xl text-gray-600">Track your impact and manage your volunteer commitments</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-blue-800">Upcoming Shifts</CardTitle>
            <div className="p-2 bg-blue-500 rounded-lg">
              <Clock className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-900">{upcomingShifts.length}</div>
            <p className="text-sm text-blue-600 mt-1">Scheduled commitments</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-green-800">Total Shifts</CardTitle>
            <div className="p-2 bg-green-500 rounded-lg">
              <Calendar className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-900">{myShifts?.length || 0}</div>
            <p className="text-sm text-green-600 mt-1">All time participation</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-purple-800">Completed</CardTitle>
            <div className="p-2 bg-purple-500 rounded-lg">
              <User className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-900">{pastShifts.length}</div>
            <p className="text-sm text-purple-600 mt-1">Hours of service</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Shifts */}
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="text-xl font-bold">Upcoming Shifts</CardTitle>
            <CardDescription className="text-blue-100">
              Your scheduled volunteer commitments
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {upcomingShifts.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 text-lg">No upcoming shifts</p>
                <p className="text-gray-400 text-sm mt-2">Browse available opportunities to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingShifts.slice(0, 3).map((assignment) => (
                  <div key={assignment.id} className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-4 hover:shadow-md transition-all duration-200">
                    <h3 className="font-semibold text-gray-900 mb-2">{assignment.shift.title}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(assignment.shift.startTime).toLocaleDateString()} at{' '}
                      {new Date(assignment.shift.startTime).toLocaleTimeString()}
                    </div>
                    {assignment.shift.location && (
                      <div className="flex items-center text-sm text-gray-500">
                        <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {assignment.shift.location}
                      </div>
                    )}
                  </div>
                ))}
                {upcomingShifts.length > 3 && (
                  <Link href="/dashboard/shifts">
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                      View All Shifts ({upcomingShifts.length})
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-t-lg">
            <CardTitle className="text-xl font-bold">Quick Actions</CardTitle>
            <CardDescription className="text-green-100">
              Common tasks and navigation
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <Link href="/dashboard/shifts">
              <Button className="w-full h-14 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Calendar className="mr-3 h-5 w-5" />
                Browse Available Shifts
              </Button>
            </Link>
            <Link href="/dashboard/profile">
              <Button variant="outline" className="w-full h-14 border-2 border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 font-semibold transition-all duration-300">
                <User className="mr-3 h-5 w-5" />
                Update Profile
              </Button>
            </Link>
            
            {/* Impact Summary */}
            <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">Your Impact</h4>
              <p className="text-sm text-gray-600">
                You've completed <span className="font-bold text-blue-600">{pastShifts.length}</span> shifts and have <span className="font-bold text-green-600">{upcomingShifts.length}</span> upcoming commitments.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
