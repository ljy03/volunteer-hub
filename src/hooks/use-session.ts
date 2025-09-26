'use client'

import { useSession as useNextAuthSession } from 'next-auth/react'

export function useSession() {
    // For NextAuth v5, we need to handle session differently
    // This is a compatibility layer
    try {
        return useNextAuthSession()
    } catch (error) {
        // Fallback for NextAuth v5
        return { data: null, status: 'unauthenticated' }
    }
}
