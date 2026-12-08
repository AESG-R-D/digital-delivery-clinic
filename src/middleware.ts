// AESG Digital Delivery Clinic - Middleware
// ═══════════════════════════════════════════════════════════════════
// Handles authentication and route protection

import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

// Routes that don't require authentication
const publicRoutes = ['/login', '/api/auth'];

// Routes that require specific roles
const roleProtectedRoutes = {
  '/admin': ['SUPER_ADMIN'],
  '/dashboard': ['DD_ENGINEER', 'SUPER_ADMIN'],
};

export default auth((req) => {
  const { nextUrl } = req;
  const isAuthenticated = !!req.auth;
  const pathname = nextUrl.pathname;

  // Allow public routes
  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isPublicRoute) {
    // If authenticated and trying to access login, redirect to home
    if (isAuthenticated && pathname === '/login') {
      return NextResponse.redirect(new URL('/support', nextUrl));
    }
    return NextResponse.next();
  }

  // Redirect unauthenticated users to login
  if (!isAuthenticated) {
    const loginUrl = new URL('/login', nextUrl);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Check role-based access
  const userRole = req.auth?.user?.role;
  for (const [route, allowedRoles] of Object.entries(roleProtectedRoutes)) {
    if (pathname.startsWith(route)) {
      if (!userRole || !allowedRoles.includes(userRole)) {
        // Redirect to support (main page) if not authorized
        return NextResponse.redirect(new URL('/support', nextUrl));
      }
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api routes that don't need protection
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
