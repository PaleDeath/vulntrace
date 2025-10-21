/**
 * AI Remediation API Route
 * 
 * POST /api/ai/remediate
 * 
 * Generates AI-powered remediation suggestions using Gemini API
 * 
 * Security:
 * - Requires authentication
 * - Input validation
 * - Rate limiting recommended (TODO: implement in production)
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { generateRemediation, isAIConfigured } from '@/lib/ai';
import { remediationRequestSchema } from '@/lib/validation';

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

    // Check if AI is configured
    if (!isAIConfigured()) {
      return NextResponse.json(
        { 
          error: 'AI service is not configured. Please contact support.',
          configured: false 
        },
        { status: 503 }
      );
    }

    // Parse request body
    const body = await request.json();

    // Validate input
    const validation = remediationRequestSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { 
          error: 'Validation failed', 
          details: validation.error.flatten().fieldErrors 
        },
        { status: 400 }
      );
    }

    const { description, title, severity } = validation.data;

    // Generate remediation using Gemini AI
    const remediation = await generateRemediation(
      description,
      title,
      severity
    );

    // Return success
    return NextResponse.json({
      success: true,
      remediation,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating remediation:', error);
    
    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Failed to generate remediation suggestions';
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

/**
 * GET - Check if AI service is available
 */
export async function GET() {
  return NextResponse.json({
    configured: isAIConfigured(),
    service: 'Gemini API (New SDK)',
    model: 'gemini-2.0-flash-exp',
    sdk: '@google/genai',
  });
}

