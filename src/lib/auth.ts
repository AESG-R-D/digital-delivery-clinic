// AESG Digital Delivery Clinic - Authentication Configuration
// ═══════════════════════════════════════════════════════════════════

import NextAuth, { type DefaultSession, type NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { UserRole } from '@/types';

// Extend the session type to include our custom fields
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      department?: string;
      jobTitle?: string;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    role: UserRole;
    department?: string;
    jobTitle?: string;
  }
}

declare module '@auth/core/jwt' {
  interface JWT {
    id: string;
    role: UserRole;
    department?: string;
    jobTitle?: string;
  }
}

// ═══════════════════════════════════════════════════════════════════
// DEMO USERS FOR POC
// ═══════════════════════════════════════════════════════════════════
// These mock users simulate AESG employees for demonstration purposes.
// In production, this will be replaced with Microsoft Entra ID SSO.

export const DEMO_USERS = [
  // Super Admin
  {
    id: 'user_islam',
    email: 'islam@aesg.com',
    name: 'Islam Khairy',
    role: UserRole.SUPER_ADMIN,
    department: 'Digital Delivery',
    jobTitle: 'Digital Delivery Lead',
    image: null,
  },
  // Digital Delivery Engineers
  {
    id: 'user_amr',
    email: 'amr@aesg.com',
    name: 'Amr Abdelfatah',
    role: UserRole.DD_ENGINEER,
    department: 'Digital Delivery',
    jobTitle: 'BIM Specialist',
    image: null,
  },
  {
    id: 'user_mariam',
    email: 'mariam@aesg.com',
    name: 'Mariam Hassan',
    role: UserRole.DD_ENGINEER,
    department: 'Digital Delivery',
    jobTitle: 'Digital Delivery Engineer',
    image: null,
  },
  // Engineers (End Users)
  {
    id: 'user_sarah',
    email: 'sarah.ahmed@aesg.com',
    name: 'Sarah Ahmed',
    role: UserRole.ENGINEER,
    department: 'Architecture',
    jobTitle: 'Senior Architect',
    image: null,
  },
  {
    id: 'user_omar',
    email: 'omar.hassan@aesg.com',
    name: 'Omar Hassan',
    role: UserRole.ENGINEER,
    department: 'MEP Engineering',
    jobTitle: 'MEP Engineer',
    image: null,
  },
  {
    id: 'user_fatima',
    email: 'fatima.ali@aesg.com',
    name: 'Fatima Ali',
    role: UserRole.ENGINEER,
    department: 'Structural Engineering',
    jobTitle: 'Structural Engineer',
    image: null,
  },
  {
    id: 'user_ahmed',
    email: 'ahmed.khalil@aesg.com',
    name: 'Ahmed Khalil',
    role: UserRole.ENGINEER,
    department: 'Architecture',
    jobTitle: 'BIM Coordinator',
    image: null,
  },
  {
    id: 'user_layla',
    email: 'layla.mahmoud@aesg.com',
    name: 'Layla Mahmoud',
    role: UserRole.ENGINEER,
    department: 'Project Delivery',
    jobTitle: 'Project Manager',
    image: null,
  },
];

// ═══════════════════════════════════════════════════════════════════
// NEXTAUTH CONFIGURATION
// ═══════════════════════════════════════════════════════════════════

const authConfig: NextAuthConfig = {
  trustHost: true,
  providers: [
    // Credentials provider for demo/POC
    // In production, replace with Microsoft Entra ID provider
    Credentials({
      id: 'demo-login',
      name: 'Demo Login',
      credentials: {
        email: { label: 'Email', type: 'email' },
      },
      async authorize(credentials) {
        if (!credentials?.email) {
          return null;
        }

        const email = credentials.email as string;
        const user = DEMO_USERS.find(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        if (!user) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          department: user.department,
          jobTitle: user.jobTitle,
          image: user.image,
        };
      },
    }),
    // TODO: Add Microsoft Entra ID provider for production
    // AzureAD({
    //   clientId: process.env.AZURE_AD_CLIENT_ID!,
    //   clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
    //   tenantId: process.env.AZURE_AD_TENANT_ID!,
    // }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.department = user.department;
        token.jobTitle = user.jobTitle;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.department = token.department;
        session.user.jobTitle = token.jobTitle;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  debug: process.env.NODE_ENV === 'development',
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);

// ═══════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════════════

/**
 * Check if a user has a specific role
 */
export function hasRole(userRole: UserRole, allowedRoles: UserRole[]): boolean {
  return allowedRoles.includes(userRole);
}

/**
 * Check if user is a Digital Delivery team member (DD Engineer or Super Admin)
 */
export function isDigitalDeliveryTeam(role: UserRole): boolean {
  return role === UserRole.DD_ENGINEER || role === UserRole.SUPER_ADMIN;
}

/**
 * Check if user is a Super Admin
 */
export function isSuperAdmin(role: UserRole): boolean {
  return role === UserRole.SUPER_ADMIN;
}

/**
 * Get role display name
 */
export function getRoleDisplayName(role: UserRole): string {
  switch (role) {
    case UserRole.SUPER_ADMIN:
      return 'Super Admin';
    case UserRole.DD_ENGINEER:
      return 'Digital Delivery Engineer';
    case UserRole.ENGINEER:
      return 'Engineer';
    default:
      return 'Unknown';
  }
}

/**
 * Get role badge color
 */
export function getRoleBadgeColor(role: UserRole): string {
  switch (role) {
    case UserRole.SUPER_ADMIN:
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case UserRole.DD_ENGINEER:
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case UserRole.ENGINEER:
      return 'bg-gray-100 text-gray-800 border-gray-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}
