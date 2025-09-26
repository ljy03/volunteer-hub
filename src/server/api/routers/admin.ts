import { z } from 'zod'
import { adminProcedure, createTRPCRouter } from '../trpc'

export const adminRouter = createTRPCRouter({
    getVolunteers: adminProcedure.query(async ({ ctx }) => {
        const volunteers = await ctx.db.user.findMany({
            where: {
                role: 'VOLUNTEER',
            },
            include: {
                assignments: {
                    include: {
                        shift: true,
                    },
                },
            },
            orderBy: {
                name: 'asc',
            },
        })

        return volunteers
    }),

    getShiftAssignments: adminProcedure
        .input(z.object({ shiftId: z.string() }))
        .query(async ({ input, ctx }) => {
            const assignments = await ctx.db.assignment.findMany({
                where: {
                    shiftId: input.shiftId,
                },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            phone: true,
                        },
                    },
                    shift: true,
                },
                orderBy: {
                    createdAt: 'asc',
                },
            })

            return assignments
        }),

    updateAssignmentStatus: adminProcedure
        .input(
            z.object({
                assignmentId: z.string(),
                status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED']),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const assignment = await ctx.db.assignment.update({
                where: { id: input.assignmentId },
                data: { status: input.status },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                    shift: true,
                },
            })

            return assignment
        }),

    getDashboardStats: adminProcedure.query(async ({ ctx }) => {
        const [
            totalVolunteers,
            totalShifts,
            totalAssignments,
            upcomingShifts,
        ] = await Promise.all([
            ctx.db.user.count({
                where: { role: 'VOLUNTEER' },
            }),
            ctx.db.shift.count(),
            ctx.db.assignment.count({
                where: { status: 'CONFIRMED' },
            }),
            ctx.db.shift.count({
                where: {
                    startTime: {
                        gte: new Date(),
                    },
                },
            }),
        ])

        return {
            totalVolunteers,
            totalShifts,
            totalAssignments,
            upcomingShifts,
        }
    }),
})
