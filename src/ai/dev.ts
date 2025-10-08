import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-code-fixes.ts';
import '@/ai/flows/explain-vulnerability.ts';
import '@/ai/flows/analyze-code-for-vulnerabilities.ts';