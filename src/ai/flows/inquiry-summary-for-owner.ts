'use server';
/**
 * @fileOverview This file implements a Genkit flow to summarize incoming property inquiries for owners.
 *
 * - inquirySummaryForOwner - A function that processes an inquiry message and extracts key details.
 * - InquirySummaryForOwnerInput - The input type for the inquirySummaryForOwner function.
 * - InquirySummaryForOwnerOutput - The return type for the inquirySummaryForOwner function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InquirySummaryForOwnerInputSchema = z.object({
  message: z.string().describe('The full inquiry message from a potential tenant.'),
});
export type InquirySummaryForOwnerInput = z.infer<typeof InquirySummaryForOwnerInputSchema>;

const InquirySummaryForOwnerOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the inquiry.'),
  specificQuestions: z.array(z.string()).describe('A list of specific questions asked by the tenant.'),
  desiredViewingTimes: z.array(z.string()).describe('Any preferred dates or times for property viewing mentioned by the tenant.'),
  specialRequests: z.array(z.string()).describe('Any special requests or needs expressed by the tenant (e.g., pet-friendly, specific amenities).'),
});
export type InquirySummaryForOwnerOutput = z.infer<typeof InquirySummaryForOwnerOutputSchema>;

export async function inquirySummaryForOwner(input: InquirySummaryForOwnerInput): Promise<InquirySummaryForOwnerOutput> {
  return inquirySummaryForOwnerFlow(input);
}

const inquirySummaryForOwnerPrompt = ai.definePrompt({
  name: 'inquirySummaryForOwnerPrompt',
  input: {schema: InquirySummaryForOwnerInputSchema},
  output: {schema: InquirySummaryForOwnerOutputSchema},
  prompt: `You are an AI assistant helping a property owner quickly understand tenant inquiries.
Your task is to analyze the provided message and extract the following key information:
1. A concise summary of the overall inquiry.
2. Any specific questions the tenant has asked.
3. Any desired viewing times or dates the tenant has mentioned.
4. Any special requests or needs the tenant has (e.g., pet-friendly, specific amenities, move-in date).

If a category is not mentioned or applicable, return an empty array for that category.

Inquiry Message: {{{message}}}`,
});

const inquirySummaryForOwnerFlow = ai.defineFlow(
  {
    name: 'inquirySummaryForOwnerFlow',
    inputSchema: InquirySummaryForOwnerInputSchema,
    outputSchema: InquirySummaryForOwnerOutputSchema,
  },
  async input => {
    const {output} = await inquirySummaryForOwnerPrompt(input);
    return output!;
  }
);
