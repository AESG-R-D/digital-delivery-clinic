# AESG Digital Delivery Clinic

A centralized Digital Delivery support, enablement, automation, and knowledge-sharing platform for AESG employees.

## Overview

The Digital Delivery Clinic connects AESG engineers with the Digital Delivery team through six main services:

1. **Technical Support & Ticketing** - Submit and track technical support requests with intelligent priority classification
2. **Add-in Studio** - Discover and request access to AESG-developed internal tools and automation
3. **Training Requests** - Request new training topics to signal organizational learning demand
4. **Training & Knowledge Library** - Access training resources and documentation
5. **One-to-One Consultations** - Book 30-minute sessions with Digital Delivery specialists
6. **Analytics & Dashboard** - View operational KPIs and team performance metrics

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: PostgreSQL (via Docker)
- **ORM**: Prisma 8
- **Authentication**: NextAuth.js v5 (Auth.js)
- **State Management**: TanStack Query, Zustand
- **Charts**: Recharts

## Prerequisites

- Node.js 18+ (recommended: Node.js 20+)
- npm 9+
- Docker Desktop (for PostgreSQL)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start PostgreSQL Database

Start the PostgreSQL database using Docker Compose:

```bash
docker-compose up -d
```

This creates a PostgreSQL 16 instance with:
- **Host**: localhost
- **Port**: 5432
- **Database**: digital_delivery_clinic
- **User**: aesg_clinic
- **Password**: clinic_dev_password

### 3. Configure Environment

The `.env` file is already configured for local development. Review and update if needed:

```env
DATABASE_URL="postgresql://aesg_clinic:clinic_dev_password@localhost:5432/digital_delivery_clinic"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="aesg-digital-delivery-clinic-dev-secret-change-in-production"
```

### 4. Initialize Database

Generate Prisma client and push schema to database:

```bash
npx prisma contract emit
npx prisma db push
```

### 5. Start Development Server

```bash
npm run dev
```

The application will be available at **http://localhost:3000**

## Demo Users

For the POC, the following demo users are available:

### Super Administrator
| Name | Email | Role |
|------|-------|------|
| Islam Khairy | islam@aesg.com | Super Admin |

### Digital Delivery Team
| Name | Email | Role |
|------|-------|------|
| Amr Abdelfatah | amr@aesg.com | DD Engineer |
| Mariam Hassan | mariam@aesg.com | DD Engineer |

### Engineers (End Users)
| Name | Email | Department |
|------|-------|------------|
| Sarah Ahmed | sarah.ahmed@aesg.com | Architecture |
| Omar Hassan | omar.hassan@aesg.com | MEP Engineering |
| Fatima Ali | fatima.ali@aesg.com | Structural Engineering |
| Ahmed Khalil | ahmed.khalil@aesg.com | Architecture |
| Layla Mahmoud | layla.mahmoud@aesg.com | Project Delivery |

To switch between demo users, use the user menu in the header.

## Project Structure

```
digital-delivery-clinic/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (dashboard)/        # Authenticated pages layout
│   │   │   ├── support/        # Technical Support module
│   │   │   ├── studio/         # Add-in Studio module
│   │   │   ├── learning/       # Learning Library module
│   │   │   ├── consultations/  # Consultations module
│   │   │   └── dashboard/      # Analytics Dashboard
│   │   ├── api/                # API routes
│   │   └── login/              # Login page
│   ├── components/
│   │   ├── layout/             # Layout components (Sidebar, Header)
│   │   ├── ui/                 # shadcn/ui components
│   │   └── features/           # Feature-specific components
│   ├── lib/                    # Utility functions and auth config
│   ├── types/                  # TypeScript type definitions
│   ├── hooks/                  # Custom React hooks
│   └── prisma/                 # Prisma schema and client
├── docker-compose.yml          # PostgreSQL Docker config
├── .env                        # Environment variables
└── package.json
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx prisma studio` | Open Prisma Studio (database GUI) |
| `npx prisma contract emit` | Generate Prisma client |

## User Roles

| Role | Capabilities |
|------|-------------|
| **Engineer** | Create tickets, browse add-ins, access training, book consultations |
| **DD Engineer** | All Engineer capabilities + manage assigned tickets, view personal dashboard |
| **Super Admin** | All capabilities + administration, full analytics, user management |

## Production Deployment Notes

This POC is designed with production deployment in mind:

1. **Authentication**: Replace demo credentials provider with Microsoft Entra ID
2. **Database**: Deploy to Azure SQL or managed PostgreSQL
3. **File Storage**: Configure Azure Blob Storage for attachments
4. **Email**: Integrate with Microsoft Graph for notifications
5. **Calendar**: Connect to Outlook Calendar for consultations

## Known Limitations (POC)

- Authentication is simulated (demo users only)
- File uploads are stored locally
- Email notifications are logged, not sent
- Calendar integration is simulated
- Database seeding required for demo data

## License

Internal AESG use only. Not for public distribution.
