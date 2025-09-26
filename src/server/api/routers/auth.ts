import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { createTRPCRouter, protectedProcedure, publicProcedure } from '../trpc'

export const authRouter = createTRPCRouter({
    getSession: publicProcedure.query(({ ctx }) => {
        return ctx.session
    }),

    signUp: publicProcedure
        .input(
            z.object({
                name: z.string().min(1),
                email: z.string().email(),
                password: z.string().min(6),
                phone: z.string().optional(),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { name, email, password, phone } = input

            // Check if user already exists
            const existingUser = await ctx.db.user.findUnique({
                where: { email },
            })

            if (existingUser) {
                throw new Error('User already exists')
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 12)

            // Create user
            const user = await ctx.db.user.create({
                data: {
                    name,
                    email,
                    phone,
                    // Note: In a real app, you'd store the hashed password
                    // For now, we'll use NextAuth for authentication
                },
            })

            return { user: { id: user.id, name: user.name, email: user.email } }
        }),

    updateProfile: protectedProcedure
        .input(
            z.object({
                name: z.string().min(1).optional(),
                phone: z.string().optional(),
                availability: z.string().optional(),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { name, phone, availability } = input

            const user = await ctx.db.user.update({
                where: { id: ctx.session.user.id },
                data: {
                    ...(name && { name }),
                    ...(phone && { phone }),
                    ...(availability && { availability }),
                },
            })

            return user
        }),
})
