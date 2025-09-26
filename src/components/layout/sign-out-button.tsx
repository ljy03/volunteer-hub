'use client'

import { Button } from '@/components/ui/button'
import { signOut } from '@/lib/auth'
import { LogOut } from 'lucide-react'

export function SignOutButton() {
  const handleSignOut = async () => {
    await signOut({ redirectTo: '/' })
  }

  return (
    <Button 
      variant="outline" 
      onClick={handleSignOut}
      className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition-all duration-200"
    >
      <LogOut className="h-4 w-4 mr-2" />
      Sign Out
    </Button>
  )
}
