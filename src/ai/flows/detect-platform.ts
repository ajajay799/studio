// This file uses server-side code.
'use server';

/**
 * @fileOverview A video platform detection AI agent.
 *
 * - detectPlatform - A function that detects the video hosting platform from a URL.
 * - DetectPlatformInput - The input type for the detectPlatform function.
 * - DetectPlatformOutput - The return type for the detectPlatform function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectPlatformInputSchema = z.object({
  videoUrl: z.string().describe('The URL of the video.'),
});
export type DetectPlatformInput = z.infer<typeof DetectPlatformInputSchema>;

const DetectPlatformOutputSchema = z.object({
  platform: z.string().describe('The video hosting platform.'),
});
export type DetectPlatformOutput = z.infer<typeof DetectPlatformOutputSchema>;

export async function detectPlatform(input: DetectPlatformInput): Promise<DetectPlatformOutput> {
  return detectPlatformFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectPlatformPrompt',
  input: {schema: DetectPlatformInputSchema},
  output: {schema: DetectPlatformOutputSchema},
  prompt: `Determine the video hosting platform from the following URL: {{{videoUrl}}}.\n\nRespond with only the name of the platform.  Do not include any other text in your response.`,
});

const detectPlatformFlow = ai.defineFlow(
  {
    name: 'detectPlatformFlow',
    inputSchema: DetectPlatformInputSchema,
    outputSchema: DetectPlatformOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
