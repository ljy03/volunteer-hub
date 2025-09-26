import { type AppRouter } from '@/server/api/root'
import { createTRPCClient, httpBatchLink } from '@trpc/client'
import superjson from 'superjson'

export const trpc = createTRPCClient<AppRouter>({
    links: [
        httpBatchLink({
            url: '/api/trpc',
            transformer: superjson,
        }),
    ],
})
