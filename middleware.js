// middleware.js
import { NextResponse } from 'next/server';

const protectedRoutes = ['/admin', '/products', '/checkout'];

export function middleware(request) {
  // Check for auth token in multiple possible cookie names
  const token = request.cookies.get('token')?.value || 
                request.cookies.get('auth-token')?.value ||
                request.cookies.get('session')?.value;

  // Normalize path for consistent comparison
  const currentPath = request.nextUrl.pathname.toLowerCase();
  const isProtected = protectedRoutes.some(route => 
    currentPath.startsWith(route.toLowerCase())
  );

  // Handle unauthorized access to protected routes
  if (isProtected && !token) {
    const url = new URL('/', request.url);
    url.searchParams.set('unauthorized', 'true');
    
    const response = NextResponse.redirect(url);
    response.headers.set('x-middleware-cache', 'no-cache');
    response.headers.set('Cache-Control', 'no-store, max-age=0');
    
    return response;
  }

  // Add security headers for protected routes
  if (isProtected && token) {
    const response = NextResponse.next();
    response.headers.set('Cache-Control', 'no-store, max-age=0');
    return response;
  }

  // Allow public routes to pass through
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/products/:path*',
    '/checkout/:path*',
  ]
};