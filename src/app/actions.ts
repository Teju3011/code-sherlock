'use server';

import { z } from 'zod';
import {
  analyzeCodeForVulnerabilities,
  type AnalyzeCodeOutput,
} from '@/ai/flows/analyze-code-for-vulnerabilities';

export type AnalysisState = {
  status: 'initial' | 'loading' | 'success' | 'error';
  data: AnalyzeCodeOutput | null;
  error: string | null;
};

const codeSchema = z.object({
  code: z.string().min(10, { message: 'Please enter a substantial amount of code to analyze.' }),
  language: z.string(),
});

export async function analyseCode(
  code: string,
  language: string,
): Promise<AnalyzeCodeOutput> {
  const validatedFields = codeSchema.safeParse({
    code,
    language,
  });

  if (!validatedFields.success) {
    throw new Error(validatedFields.error.flatten().fieldErrors.code?.[0] || 'Invalid input.');
  }

  try {
    const result = await analyzeCodeForVulnerabilities({
      code: validatedFields.data.code,
      language: validatedFields.data.language,
    });
    return result;
  } catch (error) {
    console.error('An error occurred during analysis:', error);
    throw new Error('Failed to analyze code. Please try again.');
  }
}
