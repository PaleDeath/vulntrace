/**
 * Vulnerabilities API Routes
 * 
 * GET  /api/vulnerabilities - List all user vulnerabilities
 * POST /api/vulnerabilities - Create a new vulnerability
 * 
 * Security:
 * - Requires authentication
 * - User can only access their own vulnerabilities
 * - Input validation with Zod
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { createVulnerabilitySchema } from '@/lib/validation';
import Vulnerability from '@/models/Vulnerability';

/**
 * GET all vulnerabilities for the authenticated user
 * Supports query parameters for filtering:
 * - severity: Filter by severity level
 * - status: Filter by status
 * - search: Search in title and description
 */
export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      );
    }

    // Connect to database
    await connectDB();

    // Build query filter
    const { searchParams } = new URL(request.url);
    const severity = searchParams.get('severity');
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    const filter: any = { userId: session.user.id };

    if (severity) {
      filter.severity = severity;
    }

    if (status) {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Fetch vulnerabilities
    const vulnerabilities = await Vulnerability.find(filter)
      .sort({ dateFound: -1 }) // Most recent first
      .lean();

    // Return success
    return NextResponse.json({
      success: true,
      count: vulnerabilities.length,
      data: vulnerabilities,
    });
  } catch (error) {
    console.error('Error fetching vulnerabilities:', error);
    
    return NextResponse.json(
      { error: 'Failed to fetch vulnerabilities' },
      { status: 500 }
    );
  }
}

/**
 * POST - Create a new vulnerability
 */
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();
    
    console.log('📥 Received body:', JSON.stringify(body, null, 2));

    // Validate input
    const validation = createVulnerabilitySchema.safeParse(body);
    
    if (!validation.success) {
      console.log('❌ Validation failed:', validation.error.flatten().fieldErrors);
      return NextResponse.json(
        { 
          error: 'Validation failed', 
          details: validation.error.flatten().fieldErrors 
        },
        { status: 400 }
      );
    }

    // Connect to database
    await connectDB();

    // Create vulnerability
    const vulnerability = await Vulnerability.create({
      ...validation.data,
      userId: session.user.id,
    });

    // Return success
    return NextResponse.json(
      {
        success: true,
        message: 'Vulnerability created successfully',
        data: vulnerability,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating vulnerability:', error);
    
    return NextResponse.json(
      { error: 'Failed to create vulnerability' },
      { status: 500 }
    );
  }
}

