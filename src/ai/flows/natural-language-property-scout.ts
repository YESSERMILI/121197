'use server';
/**
 * @fileOverview An AI-powered property scout tool that understands complex user queries
 * to surface relevant listings by extracting structured search parameters.
 *
 * - naturalLanguagePropertyScout - A function that processes a natural language query
 *   and extracts structured property search parameters.
 * - NaturalLanguagePropertyScoutInput - The input type for the naturalLanguagePropertyScout function.
 * - NaturalLanguagePropertyScoutOutput - The return type for the naturalLanguagePropertyScout function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const NaturalLanguagePropertyScoutInputSchema = z.object({
  query: z.string().describe('A natural language query describing desired property features.'),
});
export type NaturalLanguagePropertyScoutInput = z.infer<typeof NaturalLanguagePropertyScoutInputSchema>;

const NaturalLanguagePropertyScoutOutputSchema = z.object({
  propertyType: z.enum(['apartment', 'house', 'rental', 'sale', 'condo', 'loft', 'studio', 'villa', 'townhouse', 'commercial', 'any']).optional().describe('The type of property being searched (e.g., "apartment", "house", "rental", "sale"). Use "any" if not specified.'),
  minBedrooms: z.number().int().optional().describe('Minimum number of bedrooms.'),
  maxBedrooms: z.number().int().optional().describe('Maximum number of bedrooms.'),
  minBathrooms: z.number().int().optional().describe('Minimum number of bathrooms.'),
  maxBathrooms: z.number().int().optional().describe('Maximum number of bathrooms.'),
  priceMin: z.number().optional().describe('Minimum price for the property.'),
  priceMax: z.number().optional().describe('Maximum price for the property.'),
  location: z.string().optional().describe('Desired location or proximity description (e.g., "near city park", "quiet neighborhood").'),
  petFriendly: z.boolean().optional().describe('Whether the property should be pet-friendly.'),
  hasBalcony: z.boolean().optional().describe('Whether the property should have a balcony.'),
  minSurface: z.number().optional().describe('Minimum surface area in square meters.'),
  maxSurface: z.number().optional().describe('Maximum surface area in square meters.'),
  keywords: z.array(z.string()).optional().describe('Additional descriptive keywords (e.g., "spacious", "luxury", "view").'),
});
export type NaturalLanguagePropertyScoutOutput = z.infer<typeof NaturalLanguagePropertyScoutOutputSchema>;

export async function naturalLanguagePropertyScout(
  input: NaturalLanguagePropertyScoutInput
): Promise<NaturalLanguagePropertyScoutOutput> {
  return naturalLanguagePropertyScoutFlow(input);
}

const naturalLanguagePropertyScoutPrompt = ai.definePrompt({
  name: 'naturalLanguagePropertyScoutPrompt',
  input: { schema: NaturalLanguagePropertyScoutInputSchema },
  output: { schema: NaturalLanguagePropertyScoutOutputSchema },
  prompt: `You are an AI assistant designed to extract structured property search parameters from a natural language query.
Carefully analyze the user's query and extract all relevant information to populate the output JSON schema.
If a parameter is not explicitly mentioned or implied, omit it from the output.
For bedroom/bathroom ranges, if the user says "3-4 bedrooms", set minBedrooms to 3 and maxBedrooms to 4. If they say "3+ bedrooms", set minBedrooms to 3 and omit maxBedrooms. If they say "exactly 3 bedrooms", set both minBedrooms and maxBedrooms to 3.
For propertyType, use "any" if no specific type is mentioned.
Return the structured data in JSON format.

User Query: "{{{query}}}"`,
});

const naturalLanguagePropertyScoutFlow = ai.defineFlow(
  {
    name: 'naturalLanguagePropertyScoutFlow',
    inputSchema: NaturalLanguagePropertyScoutInputSchema,
    outputSchema: NaturalLanguagePropertyScoutOutputSchema,
  },
  async (input) => {
    const { output } = await naturalLanguagePropertyScoutPrompt(input);
    return output!;
  }
);
