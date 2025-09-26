const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function setupDatabase() {
    try {
        console.log('Setting up database...')

        // Create demo admin user
        const admin = await prisma.user.upsert({
            where: { email: 'admin@example.com' },
            update: {},
            create: {
                name: 'Admin User',
                email: 'admin@example.com',
                role: 'ADMIN',
                phone: '+1-555-0123',
            },
        })
        console.log('✅ Admin user created:', admin.email)

        // Create demo volunteer user
        const volunteer = await prisma.user.upsert({
            where: { email: 'volunteer@example.com' },
            update: {},
            create: {
                name: 'Volunteer User',
                email: 'volunteer@example.com',
                role: 'VOLUNTEER',
                phone: '+1-555-0456',
                availability: 'Available weekends and evenings',
            },
        })
        console.log('✅ Volunteer user created:', volunteer.email)

        // Create sample shifts
        const shifts = [
            {
                title: 'Community Garden Cleanup',
                description: 'Help maintain our community garden and prepare it for spring planting.',
                startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
                endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000), // 3 hours later
                maxVolunteers: 5,
                location: 'Central Park Community Garden',
            },
            {
                title: 'Food Bank Distribution',
                description: 'Assist with food distribution to families in need.',
                startTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
                endTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), // 4 hours later
                maxVolunteers: 8,
                location: 'Downtown Food Bank',
            },
            {
                title: 'Senior Center Activities',
                description: 'Help organize and run activities for senior citizens.',
                startTime: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 3 weeks from now
                endTime: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 2 hours later
                maxVolunteers: 3,
                location: 'Golden Years Senior Center',
            },
        ]

        for (const shiftData of shifts) {
            const shift = await prisma.shift.create({
                data: shiftData,
            })
            console.log('✅ Sample shift created:', shift.title)
        }

        console.log('\n🎉 Database setup complete!')
        console.log('\nDemo credentials:')
        console.log('Admin: admin@example.com / password123')
        console.log('Volunteer: volunteer@example.com / password123')

    } catch (error) {
        console.error('❌ Error setting up database:', error)
    } finally {
        await prisma.$disconnect()
    }
}

setupDatabase()
