'use client'

import { cn } from '@/lib/utils'
import {
    BarChart3,
    Calendar,
    Clock,
    Settings,
    User,
    Users
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface DashboardNavProps {
  userRole: string
}

export function DashboardNav({ userRole }: DashboardNavProps) {
  const pathname = usePathname()

  const volunteerNavItems = [
    {
      title: 'My Shifts',
      href: '/dashboard',
      icon: Clock,
    },
    {
      title: 'Available Shifts',
      href: '/dashboard/shifts',
      icon: Calendar,
    },
    {
      title: 'Profile',
      href: '/dashboard/profile',
      icon: User,
    },
  ]

  const adminNavItems = [
    {
      title: 'Dashboard',
      href: '/dashboard',
      icon: BarChart3,
    },
    {
      title: 'Shifts',
      href: '/dashboard/shifts',
      icon: Calendar,
    },
    {
      title: 'Volunteers',
      href: '/dashboard/volunteers',
      icon: Users,
    },
    {
      title: 'Settings',
      href: '/dashboard/settings',
      icon: Settings,
    },
  ]

  const navItems = userRole === 'ADMIN' ? adminNavItems : volunteerNavItems

  return (
    <nav className="space-y-2 p-6">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group',
              isActive
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm'
            )}
          >
            <Icon className={cn(
              'mr-3 h-5 w-5 transition-colors',
              isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'
            )} />
            <span className="font-medium">{item.title}</span>
            {isActive && (
              <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
            )}
          </Link>
        )
      })}
      
      {/* Bottom section */}
      <div className="pt-6 mt-6 border-t border-gray-200/50">
        <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl">
          <p className="text-xs text-gray-500 font-medium mb-1">Quick Stats</p>
          <p className="text-sm text-gray-700">
            {userRole === 'ADMIN' ? 'Manage your organization' : 'Track your impact'}
          </p>
        </div>
      </div>
    </nav>
  )
}
