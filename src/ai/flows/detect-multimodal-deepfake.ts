'use server';
/**
 * @fileOverview A Genkit flow for detecting multimodal deepfakes in audio or video files.
 *
 * - detectMultimodalDeepfake - A function that handles the deepfake detection process.
 * - DetectMultimodalDeepfakeInput - The input type for the detectMultimodalDeepfake function.
 * - DetectMultimodalDeepfakeOutput - The return type for the detectMultimodalDeepfake function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DetectMultimodalDeepfakeInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "The suspected audio or video file as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z
    .string()
    .optional()
    .describe('Optional context or description related to the media file.'),
});
export type DetectMultimodalDeepfakeInput = z.infer<
  typeof DetectMultimodalDeepfakeInputSchema
>;

const DetectMultimodalDeepfakeOutputSchema = z.object({
  isDeepfake: z
    .boolean()
    .describe('True if the media is detected as a deepfake, false otherwise.'),
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .describe('Overall confidence score of deepfake detection (0 = no deepfake, 1 = high confidence of deepfake).'),
  anomalies: z
    .array(
      z.object({
        modality: z
          .enum(['voice', 'video', 'facial_motion', 'general'])
          .describe('The modality where the anomaly was detected.'),
        anomaly: z.string().describe('A brief description of the detected anomaly.'),
        explanation: z
          .string()
          .describe('Detailed explanation of why this anomaly indicates a deepfake.'),
      })
    )
    .describe('List of detected anomalies with explanations across different modalities.'),
  summary: z.string().describe('A comprehensive summary report of the deepfake analysis.'),
});
export type DetectMultimodalDeepfakeOutput = z.infer<
  typeof DetectMultimodalDeepfakeOutputSchema
>;

export async function detectMultimodalDeepfake(
  input: DetectMultimodalDeepfakeInput
): Promise<DetectMultimodalDeepfakeOutput> {
  return detectMultimodalDeepfakeFlow(input);
}

const detectMultimodalDeepfakePrompt = ai.definePrompt({
  name: 'detectMultimodalDeepfakePrompt',
  input: { schema: DetectMultimodalDeepfakeInputSchema },
  output: { schema: DetectMultimodalDeepfakeOutputSchema },
  prompt: `You are a highly skilled security analyst specializing in deepfake detection. Your task is to analyze the provided audio or video media for any signs of synthetic generation or manipulation (deepfake).

Based on your analysis, provide a comprehensive deepfake detection report in JSON format.

Consider the following aspects during your analysis:
- Voice patterns and cloning artifacts (if audio is present).
- Lip-sync mismatches, facial motion anomalies, depth/lighting inconsistencies, and eye-blink irregularities (if video is present).
- Overall behavioral patterns that might suggest synthetic generation.

Input Description (if provided): {{{description}}}
Media to analyze: {{media url=mediaDataUri}}

Provide the output strictly in the specified JSON schema format.
`,
});

const detectMultimodalDeepfakeFlow = ai.defineFlow(
  {
    name: 'detectMultimodalDeepfakeFlow',
    inputSchema: DetectMultimodalDeepfakeInputSchema,
    outputSchema: DetectMultimodalDeepfakeOutputSchema,
  },
  async (input) => {
    const { output } = await detectMultimodalDeepfakePrompt(input);
    if (!output) {
      throw new Error('Failed to get a valid deepfake detection report from the LLM.');
    }
    return output;
  }
);
