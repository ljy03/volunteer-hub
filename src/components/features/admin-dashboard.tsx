'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/trpc'
import { Calendar, CheckCircle, Clock, Users } from 'lucide-react'
import Link from 'next/link'

export function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = api.admin.getDashboardStats.useQuery()
  const { data: volunteers, isLoading: volunteersLoading } = api.admin.getVolunteers.useQuery()

  if (statsLoading || volunteersLoading) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Manage volunteers and shifts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volunteers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalVolunteers || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shifts</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalShifts || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confirmed Assignments</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalAssignments || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Shifts</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.upcomingShifts || 0}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Volunteers</CardTitle>
            <CardDescription>
              Latest volunteer registrations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {volunteers?.length === 0 ? (
              <p className="text-gray-500">No volunteers yet</p>
            ) : (
              <div className="space-y-3">
                {volunteers?.slice(0, 5).map((volunteer) => (
                  <div key={volunteer.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{volunteer.name}</p>
                      <p className="text-sm text-gray-600">{volunteer.email}</p>
                    </div>
                    <div className="text-sm text-gray-500">
                      {volunteer.assignments.length} shifts
                    </div>
                  </div>
                ))}
                <Link href="/dashboard/volunteers">
                  <Button variant="outline" className="w-full">
                    View All Volunteers
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common administrative tasks
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard/shifts">
              <Button className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Manage Shifts
              </Button>
            </Link>
            <Link href="/dashboard/volunteers">
              <Button variant="outline" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                View Volunteers
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
