'use client'

import { Toaster } from '@/components/ui/toaster'
import { api } from '@/lib/trpc'
import { trpc } from '@/lib/trpc-client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <api.Provider client={trpc} queryClient={queryClient}>
        {children}
        <Toaster />
      </api.Provider>
    </QueryClientProvider>
  )
}
