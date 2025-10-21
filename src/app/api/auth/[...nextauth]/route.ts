/**
 * NextAuth API Route Handler
 * 
 * This route handles all authentication requests including:
 * - Sign in
 * - Sign out
 * - Session management
 * 
 * Route: /api/auth/*
 */

import { handlers } from '@/lib/auth';

export const { GET, POST } = handlers;

