/**
 * AI Integration Module - Gemini API
 * 
 * This module handles AI-powered vulnerability remediation suggestions
 * using Google's Gemini API. It provides detailed, actionable steps
 * for fixing security vulnerabilities.
 * 
 * Features:
 * - Context-aware remediation suggestions
 * - Structured response formatting
 * - Error handling and fallbacks
 * - Rate limiting consideration
 */

import { GoogleGenAI } from '@google/genai';

// Validate API key exists
if (!process.env.GEMINI_API_KEY) {
  console.warn(
    '⚠️  GEMINI_API_KEY not found. AI remediation features will not work.'
  );
}

// Initialize Gemini AI client (automatically picks up GEMINI_API_KEY from env)
const ai = process.env.GEMINI_API_KEY 
  ? new GoogleGenAI({})
  : null;

/**
 * Generates detailed remediation steps for a vulnerability
 * 
 * @param description - The vulnerability description
 * @param title - Optional title for additional context
 * @param severity - Optional severity level for prioritization
 * @returns Promise with remediation suggestions
 */
export async function generateRemediation(
  description: string,
  title?: string,
  severity?: string
): Promise<string> {
  if (!ai) {
    throw new Error('Gemini API is not configured. Please add GEMINI_API_KEY to your environment variables.');
  }

  try {
    // Construct detailed prompt
    const prompt = `You are a cybersecurity expert providing remediation guidance for vulnerabilities.

Vulnerability Details:
${title ? `Title: ${title}` : ''}
${severity ? `Severity: ${severity}` : ''}
Description: ${description}

Please provide:
1. A clear summary of the vulnerability
2. Detailed step-by-step remediation instructions
3. Best practices to prevent similar issues
4. Relevant CVE references if applicable (only if you're certain)

Format your response in a clear, actionable manner using markdown formatting.`;

    // Generate content using the new SDK
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: prompt,
    });

    const text = response.text;

    if (!text || text.trim().length === 0) {
      throw new Error('Empty response from Gemini API');
    }

    return text;
  } catch (error) {
    console.error('❌ Error generating remediation:', error);
    
    // Provide fallback response
    if (error instanceof Error && error.message.includes('API key')) {
      throw new Error('AI service is not properly configured. Please contact support.');
    }
    
    throw new Error('Failed to generate remediation suggestions. Please try again later.');
  }
}

/**
 * Validates that the AI service is properly configured
 */
export function isAIConfigured(): boolean {
  return ai !== null;
}

/**
 * Generates a quick summary of multiple vulnerabilities
 * Useful for dashboard insights
 */
export async function generateVulnerabilitySummary(
  vulnerabilities: Array<{ title: string; severity: string; description: string }>
): Promise<string> {
  if (!ai) {
    throw new Error('Gemini API is not configured.');
  }

  try {
    const vulnList = vulnerabilities
      .map((v, i) => `${i + 1}. [${v.severity}] ${v.title}: ${v.description.substring(0, 100)}...`)
      .join('\n');

    const prompt = `As a cybersecurity analyst, provide a brief summary and risk assessment of the following vulnerabilities:

${vulnList}

Provide:
1. Overall risk assessment
2. Top priority items
3. Quick recommendations

Keep it concise (max 200 words).`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error('❌ Error generating summary:', error);
    throw new Error('Failed to generate vulnerability summary.');
  }
}

