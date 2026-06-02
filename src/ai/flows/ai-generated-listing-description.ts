'use server';
/**
 * @fileOverview This file implements a Genkit flow to generate attractive property descriptions
 * for real estate listings based on provided apartment features.
 *
 * - aiGeneratedListingDescription - An async wrapper function to call the Genkit flow.
 * - AiGeneratedListingDescriptionInput - The input type for the flow.
 * - AiGeneratedListingDescriptionOutput - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiGeneratedListingDescriptionInputSchema = z.object({
  title: z.string().describe('The title of the listing.'),
  bedrooms: z.number().describe('Number of bedrooms.'),
  bathrooms: z.number().describe('Number of bathrooms.'),
  surface: z.number().describe('Surface area in square meters.'),
  floor: z.number().describe('Floor number.'),
  buildingName: z.string().describe('Name of the building where the apartment is located.'),
  buildingAmenities: z.array(z.string()).describe('List of amenities available in the building (e.g., Parking, Pool, Gym).'),
  uniqueSellingPoints: z.string().optional().describe('Unique selling points of the apartment (e.g., Panoramic views, Direct beach access).'),
  locationHighlights: z.string().optional().describe('Key highlights of the surrounding location (e.g., Close to shopping mall, Near public transport).'),
});

export type AiGeneratedListingDescriptionInput = z.infer<typeof AiGeneratedListingDescriptionInputSchema>;

const AiGeneratedListingDescriptionOutputSchema = z.object({
  description: z.string().describe('The AI-generated detailed and attractive property description.'),
});

export type AiGeneratedListingDescriptionOutput = z.infer<typeof AiGeneratedListingDescriptionOutputSchema>;

export async function aiGeneratedListingDescription(input: AiGeneratedListingDescriptionInput): Promise<AiGeneratedListingDescriptionOutput> {
  return aiGeneratedListingDescriptionFlow(input);
}

const generateListingDescriptionPrompt = ai.definePrompt({
  name: 'generateListingDescriptionPrompt',
  input: {schema: AiGeneratedListingDescriptionInputSchema},
  output: {schema: AiGeneratedListingDescriptionOutputSchema},
  prompt: `You are an expert real estate copywriter. Your task is to generate a detailed, attractive, and engaging property description for a new listing based on the provided features. Highlight the apartment's key selling points, building amenities, and location advantages.

Apartment Details:
Title: {{{title}}}
Bedrooms: {{{bedrooms}}}
Bathrooms: {{{bathrooms}}}
Surface: {{{surface}}} m²
Floor: {{{floor}}}
Building Name: {{{buildingName}}}

Building Amenities:
{{#if buildingAmenities}}
{{#each buildingAmenities}}- {{{this}}}
{{/each}}
{{else}}No specific building amenities provided.
{{/if}}

{{#if uniqueSellingPoints}}
Unique Selling Points: {{{uniqueSellingPoints}}}
{{/if}}

{{#if locationHighlights}}
Location Highlights: {{{locationHighlights}}}
{{/if}}

Craft a captivating description that entices potential buyers/renters. Ensure the tone is professional yet appealing. The description should be at least 150 words.
`,
});

const aiGeneratedListingDescriptionFlow = ai.defineFlow(
  {
    name: 'aiGeneratedListingDescriptionFlow',
    inputSchema: AiGeneratedListingDescriptionInputSchema,
    outputSchema: AiGeneratedListingDescriptionOutputSchema,
  },
  async (input) => {
    const {output} = await generateListingDescriptionPrompt(input);
    return output!;
  },
);
