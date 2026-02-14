'use server';
/**
 * @fileOverview Advanced Genkit flow for forensic email analysis.
 * 
 * - analyzePhishingEmail - Forensic analysis for technical and behavioral threats.
 * - AnalyzePhishingEmailInput - Input containing headers and content.
 * - AnalyzePhishingEmailOutput - Detailed forensic breakdown.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzePhishingEmailInputSchema = z.object({
  emailContent: z.string().describe('The full body content of the email.'),
  emailHeaders: z.string().describe('The full technical headers of the email.'),
});
export type AnalyzePhishingEmailInput = z.infer<typeof AnalyzePhishingEmailInputSchema>;

const AnalyzePhishingEmailOutputSchema = z.object({
  riskScore: z.number().min(0).max(100).describe('Aggregate risk score (0-100).'),
  classification: z.enum(['Low', 'Medium', 'High', 'Critical']).describe('Threat classification level.'),
  headerAnalysis: z.object({
    spf: z.string().describe('SPF validation status.'),
    dkim: z.string().describe('DKIM verification status.'),
    dmarc: z.string().describe('DMARC policy check result.'),
    senderReputation: z.string().describe('Analysis of sender domain age and reputation.'),
  }),
  contentAnalysis: z.object({
    intent: z.string().describe('The detected primary intent of the email (e.g., harvesting, financial fraud).'),
    stylometry: z.string().describe('Analysis of writing style and potential AI generation markers.'),
    urgencyLevel: z.enum(['Low', 'Moderate', 'High', 'Extreme']).describe('Detected psychological pressure level.'),
  }),
  urlForensics: z.array(z.object({
    url: z.string(),
    threatType: z.string(),
    risk: z.enum(['Safe', 'Suspicious', 'Malicious']),
  })).describe('Forensic breakdown of URLs found in the content.'),
  behavioralFlags: z.array(z.string()).describe('List of behavioral anomalies detected.'),
  explanation: z.string().describe('Comprehensive forensic summary for investigators.'),
  mitigationSteps: z.array(z.string()).describe('Recommended SOC actions.'),
});
export type AnalyzePhishingEmailOutput = z.infer<typeof AnalyzePhishingEmailOutputSchema>;

export async function analyzePhishingEmail(
  input: AnalyzePhishingEmailInput
): Promise<AnalyzePhishingEmailOutput> {
  return analyzePhishingEmailFlow(input);
}

const analyzePhishingEmailPrompt = ai.definePrompt({
  name: 'analyzePhishingEmailPrompt',
  input: { schema: AnalyzePhishingEmailInputSchema },
  output: { schema: AnalyzePhishingEmailOutputSchema },
  prompt: `You are a Principal Cybersecurity Analyst in a Tier-3 SOC. Your mission is to perform a deep forensic analysis of a suspected phishing email.

Analyze the provided technical headers and body content for the following indicators of compromise (IOCs):

1. **Header Authenticity**: Look for SPF/DKIM/DMARC failures or "Soft-Fails" in the headers. Check for mismatched 'From' and 'Return-Path' addresses.
2. **Behavioral Stylometry**: Determine if the text patterns suggest AI-generated phishing (e.g., unnatural sentence lengths, overly formal tone, or "token smuggling" attempts).
3. **Psychological Manipulation**: Identify Urgency, Authority Abuse, and Fear-based tactics.
4. **URL Obfuscation**: Detect typosquatting, homograph attacks, and suspicious redirect chains.
5. **Credential Harvesting**: Look for calls to action that lead to fraudulent login portals.

Input:
Headers:
{{{emailHeaders}}}

Content:
{{{emailContent}}}

Return a structured forensic report.`,
});

const analyzePhishingEmailFlow = ai.defineFlow(
  {
    name: 'analyzePhishingEmailFlow',
    inputSchema: AnalyzePhishingEmailInputSchema,
    outputSchema: AnalyzePhishingEmailOutputSchema,
  },
  async (input) => {
    const { output } = await analyzePhishingEmailPrompt(input);
    if (!output) {
      throw new Error('Forensic analysis failed to produce output.');
    }
    return output;
  }
);
