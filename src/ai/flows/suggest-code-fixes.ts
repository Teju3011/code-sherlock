// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting code fixes to address identified vulnerabilities.
 *
 * The flow takes code and a vulnerability report as input, and returns suggested code fixes.
 *
 * - `suggestCodeFixes`: An async function that calls the suggestCodeFixesFlow with the input and returns the output.
 * - `SuggestCodeFixesInput`: The input type for the suggestCodeFixes function.
 * - `SuggestCodeFixesOutput`: The return type for the suggestCodeFixes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCodeFixesInputSchema = z.object({
  code: z.string().describe('The code to analyze and suggest fixes for.'),
  vulnerabilityReport: z.string().describe('The vulnerability report identifying issues in the code.'),
  language: z.string().describe('The programming language of the code.'),
});
export type SuggestCodeFixesInput = z.infer<typeof SuggestCodeFixesInputSchema>;

const SuggestCodeFixesOutputSchema = z.object({
  suggestedFixes: z.string().describe('Suggested code fixes to address the identified vulnerabilities.'),
});
export type SuggestCodeFixesOutput = z.infer<typeof SuggestCodeFixesOutputSchema>;

export async function suggestCodeFixes(input: SuggestCodeFixesInput): Promise<SuggestCodeFixesOutput> {
  return suggestCodeFixesFlow(input);
}

const suggestCodeFixesPrompt = ai.definePrompt({
  name: 'suggestCodeFixesPrompt',
  input: {schema: SuggestCodeFixesInputSchema},
  output: {schema: SuggestCodeFixesOutputSchema},
  prompt: `You are a security expert specializing in suggesting code fixes for vulnerabilities.

  Based on the provided code and vulnerability report, suggest code fixes to address the identified issues.
  Return the suggested fixes in a format suitable for a code editor.

  Programming Language: {{{language}}}

  Code:
  {{code}}

  Vulnerability Report:
  {{vulnerabilityReport}}

  Suggested Fixes:`,
});

const suggestCodeFixesFlow = ai.defineFlow(
  {
    name: 'suggestCodeFixesFlow',
    inputSchema: SuggestCodeFixesInputSchema,
    outputSchema: SuggestCodeFixesOutputSchema,
  },
  async input => {
    const {output} = await suggestCodeFixesPrompt(input);
    return output!;
  }
);
