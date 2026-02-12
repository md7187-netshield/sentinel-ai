'use server';
/**
 * @fileOverview An AI agent for analyzing audio recordings to detect behavioral patterns and speech anomalies
 * indicative of impersonation or synthetic identity fraud.
 *
 * - analyzeBehavioralFraudAudio - A function that handles the audio fraud analysis process.
 * - AnalyzeBehavioralFraudAudioInput - The input type for the analyzeBehavioralFraudAudio function.
 * - AnalyzeBehavioralFraudAudioOutput - The return type for the analyzeBehavioralFraudAudio function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeBehavioralFraudAudioInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio recording of a customer interaction, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  context: z
    .string()
    .optional()
    .describe(
      'Optional text providing context about the interaction, such as a transcript or customer details.'
    ),
});
export type AnalyzeBehavioralFraudAudioInput = z.infer<
  typeof AnalyzeBehavioralFraudAudioInputSchema
>;

const AnalyzeBehavioralFraudAudioOutputSchema = z.object({
  isFraudulent: z
    .boolean()
    .describe('Whether the audio interaction indicates potential fraud.'),
  confidenceScore: z
    .number()
    .min(0)
    .max(100)
    .describe('A confidence score (0-100) for the fraud detection.'),
  behavioralPatternsAnalysis: z
    .string()
    .describe('Analysis of observed behavioral patterns (e.g., hesitation, evasiveness).'),
  speechAnomaliesAnalysis: z
    .string()
    .describe('Analysis of detected speech anomalies (e.g., unusual pitch, rhythm, AI artifacts).'),
  explainableIndicators: z
    .array(z.string())
    .describe('A list of specific indicators that led to the fraud detection.'),
  recommendation: z
    .string()
    .describe('Recommended next steps for the fraud investigator.'),
});
export type AnalyzeBehavioralFraudAudioOutput = z.infer<
  typeof AnalyzeBehavioralFraudAudioOutputSchema
>;

export async function analyzeBehavioralFraudAudio(
  input: AnalyzeBehavioralFraudAudioInput
): Promise<AnalyzeBehavioralFraudAudioOutput> {
  return analyzeBehavioralFraudAudioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeBehavioralFraudAudioPrompt',
  input: { schema: AnalyzeBehavioralFraudAudioInputSchema },
  output: { schema: AnalyzeBehavioralFraudAudioOutputSchema },
  prompt: `You are an expert fraud investigator specializing in detecting impersonation and synthetic identity fraud based on audio interactions.

Your task is to meticulously analyze the provided audio recording of a customer interaction for behavioral patterns, speech anomalies, and any indicators that suggest fraud. Consider factors like:
-   **Behavioral Patterns**: Hesitation, unusual response timing, evasiveness, inconsistencies in statements, signs of stress, or unnatural conversational flow.
-   **Speech Anomalies**: Changes in vocal pitch, rhythm, or intonation; signs of audio manipulation; presence of AI-generated voice characteristics (e.g., lack of natural inflections, robotic tone, unusual pauses, background noise inconsistencies).

Based on your analysis, determine if the interaction indicates potential fraud and provide a comprehensive report.

Use the following context if available:
Context: {{{context}}}

Audio Interaction: {{media url=audioDataUri}}
`,
});

const analyzeBehavioralFraudAudioFlow = ai.defineFlow(
  {
    name: 'analyzeBehavioralFraudAudioFlow',
    inputSchema: AnalyzeBehavioralFraudAudioInputSchema,
    outputSchema: AnalyzeBehavioralFraudAudioOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get output from AI model.');
    }
    return output;
  }
);
