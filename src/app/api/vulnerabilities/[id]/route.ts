/**
 * Single Vulnerability API Routes
 * 
 * GET    /api/vulnerabilities/[id] - Get a specific vulnerability
 * PUT    /api/vulnerabilities/[id] - Update a vulnerability
 * DELETE /api/vulnerabilities/[id] - Delete a vulnerability
 * 
 * Security:
 * - Requires authentication
 * - User can only access/modify their own vulnerabilities
 * - Input validation with Zod
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { updateVulnerabilitySchema } from '@/lib/validation';
import Vulnerability from '@/models/Vulnerability';

/**
 * GET a single vulnerability by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check authentication
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      );
    }

    // Await params in Next.js 15
    const { id } = await params;

    // Connect to database
    await connectDB();

    // Find vulnerability
    const vulnerability = await Vulnerability.findById(id);

    if (!vulnerability) {
      return NextResponse.json(
        { error: 'Vulnerability not found' },
        { status: 404 }
      );
    }

    // Verify ownership
    if (vulnerability.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden. You can only access your own vulnerabilities.' },
        { status: 403 }
      );
    }

    // Return vulnerability
    return NextResponse.json({
      success: true,
      data: vulnerability,
    });
  } catch (error) {
    console.error('Error fetching vulnerability:', error);
    
    return NextResponse.json(
      { error: 'Failed to fetch vulnerability' },
      { status: 500 }
    );
  }
}

/**
 * PUT - Update a vulnerability
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check authentication
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      );
    }

    // Await params in Next.js 15
    const { id } = await params;

    // Parse request body
    const body = await request.json();

    // Validate input
    const validation = updateVulnerabilitySchema.safeParse(body);
    
    if (!validation.success) {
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

    // Find vulnerability
    const vulnerability = await Vulnerability.findById(id);

    if (!vulnerability) {
      return NextResponse.json(
        { error: 'Vulnerability not found' },
        { status: 404 }
      );
    }

    // Verify ownership
    if (vulnerability.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden. You can only update your own vulnerabilities.' },
        { status: 403 }
      );
    }

    // Update vulnerability
    const updated = await Vulnerability.findByIdAndUpdate(
      id,
      { $set: validation.data },
      { new: true, runValidators: true }
    );

    // Return success
    return NextResponse.json({
      success: true,
      message: 'Vulnerability updated successfully',
      data: updated,
    });
  } catch (error) {
    console.error('Error updating vulnerability:', error);
    
    return NextResponse.json(
      { error: 'Failed to update vulnerability' },
      { status: 500 }
    );
  }
}

/**
 * DELETE a vulnerability
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check authentication
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      );
    }

    // Await params in Next.js 15
    const { id } = await params;

    // Connect to database
    await connectDB();

    // Find vulnerability
    const vulnerability = await Vulnerability.findById(id);

    if (!vulnerability) {
      return NextResponse.json(
        { error: 'Vulnerability not found' },
        { status: 404 }
      );
    }

    // Verify ownership
    if (vulnerability.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Forbidden. You can only delete your own vulnerabilities.' },
        { status: 403 }
      );
    }

    // Delete vulnerability
    await Vulnerability.findByIdAndDelete(id);

    // Return success
    return NextResponse.json({
      success: true,
      message: 'Vulnerability deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting vulnerability:', error);
    
    return NextResponse.json(
      { error: 'Failed to delete vulnerability' },
      { status: 500 }
    );
  }
}

