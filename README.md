# Volunteer Hub MVP

A comprehensive volunteer management system built with Next.js, tRPC, Prisma, and NextAuth.

## Features

### ✅ Authentication & Roles
- Volunteers can sign up and log in
- Admins can log in with extra permissions
- Role-based access control

### ✅ Volunteer Profiles
- Store name, contact info, and availability
- Profile management interface

### ✅ Event/Shift Scheduling
- Admins can create shifts/events (time, date, description)
- Volunteers can view shifts and sign up
- Capacity management for shifts

### ✅ Basic Dashboard
- **Volunteer view**: "My Shifts" list with upcoming and past shifts
- **Admin view**: List of volunteers and shift assignments
- Statistics and quick actions

### ✅ Database & API
- PostgreSQL database with Prisma ORM
- tRPC for type-safe API
- Real-time data updates

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Backend**: tRPC, NextAuth.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with credentials provider

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd volunteer-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update `.env.local` with your database URL and NextAuth secret:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/volunteer_hub"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   ```

4. **Set up the database**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Demo Credentials

For testing purposes, you can use these demo accounts:

- **Admin**: admin@example.com / password123
- **Volunteer**: volunteer@example.com / password123

## Database Schema

The application uses the following main entities:

- **User**: Volunteers and admins with role-based access
- **Shift**: Volunteer opportunities with time, location, and capacity
- **Assignment**: Links volunteers to shifts with status tracking

## API Routes

The application uses tRPC for type-safe API communication:

- `auth.*` - Authentication and profile management
- `shifts.*` - Shift management and volunteer signup
- `admin.*` - Administrative functions

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── api/               # API routes (tRPC, NextAuth)
│   ├── auth/              # Authentication pages
│   └── dashboard/        # Protected dashboard pages
├── components/            # Reusable UI components
│   ├── features/         # Feature-specific components
│   ├── layout/           # Layout components
│   └── ui/               # Base UI components
├── lib/                  # Utility libraries
├── server/               # Backend logic
│   ├── api/              # tRPC routers and procedures
│   └── db/               # Database connection
└── hooks/                # Custom React hooks
```

## Key Features Implemented

### For Volunteers
- Sign up and log in
- Browse available shifts
- Sign up for shifts
- View personal shift history
- Update profile information

### For Admins
- Create and manage shifts
- View all volunteers
- Monitor shift assignments
- Dashboard with statistics
- Delete shifts

## Development

### Database Management
```bash
# View database in Prisma Studio
npm run db:studio

# Reset database
npx prisma db push --force-reset

# Generate Prisma client
npm run db:generate
```

### Adding New Features

1. Define database schema in `prisma/schema.prisma`
2. Create tRPC procedures in `src/server/api/routers/`
3. Build UI components in `src/components/`
4. Add pages in `src/app/`

## Deployment

The application is ready for deployment on platforms like Vercel, Railway, or any Node.js hosting service. Make sure to:

1. Set up a PostgreSQL database
2. Configure environment variables
3. Run database migrations
4. Deploy the application

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
