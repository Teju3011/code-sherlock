'use server';
/**
 * @fileOverview Analyzes code for potential vulnerabilities using an LLM.
 *
 * - analyzeCodeForVulnerabilities - A function that handles the code analysis process.
 * - AnalyzeCodeInput - The input type for the analyzeCodeForVulnerabilities function.
 * - AnalyzeCodeOutput - The return type for the analyzeCodeForVulnerabilities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCodeInputSchema = z.object({
  code: z.string().describe('The code to analyze.'),
  language: z.string().describe('The programming language of the code.'),
});
export type AnalyzeCodeInput = z.infer<typeof AnalyzeCodeInputSchema>;

const AnalyzeCodeOutputSchema = z.object({
  vulnerabilities: z
    .array(
      z.object({
        type: z.string().describe('The type of vulnerability.'),
        description: z.string().describe('A description of the vulnerability.'),
        severity: z.string().describe('The severity level of the vulnerability.'),
        location: z.string().describe('The line number of the vulnerability in the code.'),
      })
    )
    .describe('A list of vulnerabilities found in the code.'),
  codeSuggestions: z.string().describe('Suggested code fixes to address the vulnerabilities.'),
});
export type AnalyzeCodeOutput = z.infer<typeof AnalyzeCodeOutputSchema>;

export async function analyzeCodeForVulnerabilities(
  input: AnalyzeCodeInput
): Promise<AnalyzeCodeOutput> {
  return analyzeCodeForVulnerabilitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCodePrompt',
  input: {schema: AnalyzeCodeInputSchema},
  output: {schema: AnalyzeCodeOutputSchema},
  prompt: `You are a security expert specializing in identifying vulnerabilities in code.

Analyze the following code for potential vulnerabilities. Provide a detailed report of any identified vulnerabilities, including their type, description, severity, and the specific line number where the vulnerability is located. Also, generate code suggestions to fix the vulnerabilities.

Language: {{{language}}}
Code:
{{{
code
}}}

Ensure that the vulnerabilities are categorized based on type, description, severity and location (line number).
Also provide code suggestions on how to fix the identified vulnerabilities.
`,
});

const analyzeCodeForVulnerabilitiesFlow = ai.defineFlow(
  {
    name: 'analyzeCodeForVulnerabilitiesFlow',
    inputSchema: AnalyzeCodeInputSchema,
    outputSchema: AnalyzeCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
