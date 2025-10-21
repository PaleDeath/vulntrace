/**
 * Next.js Middleware
 * 
 * Handles route protection and authentication checks
 * Redirects unauthenticated users from protected routes
 * 
 * Note: We rely on client-side redirects in pages for auth checks
 * since Edge Runtime doesn't support Mongoose/database queries
 */

export const config = {
  matcher: [
    // Add patterns here if needed for Edge runtime compatible middleware
  ],
};

