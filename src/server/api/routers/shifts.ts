import { z } from 'zod'
import { adminProcedure, createTRPCRouter, protectedProcedure, publicProcedure } from '../trpc'

export const shiftsRouter = createTRPCRouter({
    getAll: publicProcedure.query(async ({ ctx }) => {
        const shifts = await ctx.db.shift.findMany({
            include: {
                assignments: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                            },
                        },
                    },
                },
            },
            orderBy: {
                startTime: 'asc',
            },
        })

        return shifts
    }),

    getById: publicProcedure
        .input(z.object({ id: z.string() }))
        .query(async ({ input, ctx }) => {
            const shift = await ctx.db.shift.findUnique({
                where: { id: input.id },
                include: {
                    assignments: {
                        include: {
                            user: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true,
                                },
                            },
                        },
                    },
                },
            })

            return shift
        }),

    create: adminProcedure
        .input(
            z.object({
                title: z.string().min(1),
                description: z.string().optional(),
                startTime: z.date(),
                endTime: z.date(),
                maxVolunteers: z.number().min(1).default(1),
                location: z.string().optional(),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const shift = await ctx.db.shift.create({
                data: input,
            })

            return shift
        }),

    update: adminProcedure
        .input(
            z.object({
                id: z.string(),
                title: z.string().min(1).optional(),
                description: z.string().optional(),
                startTime: z.date().optional(),
                endTime: z.date().optional(),
                maxVolunteers: z.number().min(1).optional(),
                location: z.string().optional(),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { id, ...data } = input
            const shift = await ctx.db.shift.update({
                where: { id },
                data,
            })

            return shift
        }),

    delete: adminProcedure
        .input(z.object({ id: z.string() }))
        .mutation(async ({ input, ctx }) => {
            await ctx.db.shift.delete({
                where: { id: input.id },
            })

            return { success: true }
        }),

    signUp: protectedProcedure
        .input(z.object({ shiftId: z.string() }))
        .mutation(async ({ input, ctx }) => {
            const { shiftId } = input
            const userId = ctx.session.user.id

            // Check if shift exists and has capacity
            const shift = await ctx.db.shift.findUnique({
                where: { id: shiftId },
                include: {
                    assignments: {
                        where: {
                            status: 'CONFIRMED',
                        },
                    },
                },
            })

            if (!shift) {
                throw new Error('Shift not found')
            }

            if (shift.assignments.length >= shift.maxVolunteers) {
                throw new Error('Shift is full')
            }

            // Check if user is already signed up
            const existingAssignment = await ctx.db.assignment.findUnique({
                where: {
                    userId_shiftId: {
                        userId,
                        shiftId,
                    },
                },
            })

            if (existingAssignment) {
                throw new Error('Already signed up for this shift')
            }

            // Create assignment
            const assignment = await ctx.db.assignment.create({
                data: {
                    userId,
                    shiftId,
                    status: 'CONFIRMED',
                },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },
            })

            return assignment
        }),

    cancel: protectedProcedure
        .input(z.object({ shiftId: z.string() }))
        .mutation(async ({ input, ctx }) => {
            const { shiftId } = input
            const userId = ctx.session.user.id

            const assignment = await ctx.db.assignment.findUnique({
                where: {
                    userId_shiftId: {
                        userId,
                        shiftId,
                    },
                },
            })

            if (!assignment) {
                throw new Error('Assignment not found')
            }

            await ctx.db.assignment.update({
                where: { id: assignment.id },
                data: { status: 'CANCELLED' },
            })

            return { success: true }
        }),

    getMyShifts: protectedProcedure.query(async ({ ctx }) => {
        const assignments = await ctx.db.assignment.findMany({
            where: {
                userId: ctx.session.user.id,
                status: 'CONFIRMED',
            },
            include: {
                shift: true,
            },
            orderBy: {
                shift: {
                    startTime: 'asc',
                },
            },
        })

        return assignments
    }),
})
