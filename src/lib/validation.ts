/**
 * Validation Schemas using Zod
 * 
 * This module provides runtime validation for all user inputs
 * to prevent invalid data and potential security vulnerabilities.
 * 
 * Security Benefits:
 * - Prevents XSS attacks through input sanitization
 * - Enforces data type integrity
 * - Validates data length to prevent buffer overflow
 * - Provides clear error messages for debugging
 */

import { z } from 'zod';

// ===========================
// User Validation Schemas
// ===========================

/**
 * Schema for user registration
 */
export const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters long')
    .max(100, 'Name cannot exceed 100 characters')
    .trim(),
  email: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters long')
    .max(100, 'Password cannot exceed 100 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

/**
 * Schema for user login
 */
export const loginSchema = z.object({
  email: z
    .string()
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
  password: z.string().min(1, 'Password is required'),
});

// ===========================
// Vulnerability Validation Schemas
// ===========================

/**
 * Schema for creating a new vulnerability
 */
export const createVulnerabilitySchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters long')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  severity: z.enum(['Low', 'Medium', 'High', 'Critical'], {
    message: 'Please select a valid severity level',
  }),
  status: z
    .enum(['Open', 'In Progress', 'Resolved'], {
      message: 'Please select a valid status',
    })
    .default('Open')
    .optional(),
  affectedAsset: z
    .string()
    .max(200, 'Affected asset cannot exceed 200 characters')
    .trim()
    .transform(val => val === '' ? undefined : val)
    .optional(),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters long')
    .max(2000, 'Description cannot exceed 2000 characters')
    .trim(),
  mitigation: z
    .string()
    .max(5000, 'Mitigation cannot exceed 5000 characters')
    .trim()
    .transform(val => val === '' ? undefined : val)
    .optional(),
  dateFound: z
    .union([z.string(), z.date()])
    .transform((val) => {
      if (!val || val === '') return new Date();
      return typeof val === 'string' ? new Date(val) : val;
    })
    .optional(),
});

/**
 * Schema for updating an existing vulnerability
 * All fields are optional to allow partial updates
 */
export const updateVulnerabilitySchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters long')
    .max(200, 'Title cannot exceed 200 characters')
    .trim()
    .optional(),
  severity: z
    .enum(['Low', 'Medium', 'High', 'Critical'])
    .optional(),
  status: z
    .enum(['Open', 'In Progress', 'Resolved'])
    .optional(),
  affectedAsset: z
    .string()
    .max(200, 'Affected asset cannot exceed 200 characters')
    .trim()
    .optional()
    .or(z.literal('')),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters long')
    .max(2000, 'Description cannot exceed 2000 characters')
    .trim()
    .optional(),
  mitigation: z
    .string()
    .max(5000, 'Mitigation cannot exceed 5000 characters')
    .trim()
    .optional()
    .or(z.literal('')),
  dateFound: z
    .string()
    .or(z.date())
    .transform((val) => (typeof val === 'string' ? new Date(val) : val))
    .optional(),
});

// ===========================
// AI Remediation Validation
// ===========================

/**
 * Schema for AI remediation request
 */
export const remediationRequestSchema = z.object({
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters long')
    .max(2000, 'Description is too long')
    .trim(),
  title: z
    .string()
    .max(200)
    .optional(),
  severity: z
    .enum(['Low', 'Medium', 'High', 'Critical'])
    .optional(),
});

// ===========================
// Type Exports
// ===========================

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateVulnerabilityInput = z.infer<typeof createVulnerabilitySchema>;
export type UpdateVulnerabilityInput = z.infer<typeof updateVulnerabilitySchema>;
export type RemediationRequestInput = z.infer<typeof remediationRequestSchema>;

/**
 * Utility function to safely parse and validate data
 * Returns either the validated data or an error object
 */
export function validateData<T>(schema: z.ZodSchema<T>, data: unknown) {
  const result = schema.safeParse(data);
  
  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }
  
  return {
    success: true,
    data: result.data,
  };
}

