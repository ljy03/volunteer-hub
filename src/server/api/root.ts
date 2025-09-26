import { adminRouter } from './routers/admin'
import { authRouter } from './routers/auth'
import { shiftsRouter } from './routers/shifts'
import { createTRPCRouter } from './trpc'

export const appRouter = createTRPCRouter({
    auth: authRouter,
    shifts: shiftsRouter,
    admin: adminRouter,
})

export type AppRouter = typeof appRouter
