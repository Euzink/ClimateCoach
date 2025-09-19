'use server';

/**
 * @fileOverview An AI agent for providing city-specific climate analysis.
 *
 * - getCityClimateDetails - A function that returns climate details for a given city.
 * - GetCityClimateDetailsInput - The input type for the getCityClimateDetails function.
 * - GetCityClimateDetailsOutput - The return type for the getCityClimateDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetCityClimateDetailsInputSchema = z.object({
  city: z.string().describe('The name of the city to analyze (e.g., "New York, USA").'),
});
export type GetCityClimateDetailsInput = z.infer<typeof GetCityClimateDetailsInputSchema>;

const ActionableSolutionSchema = z.object({
    action: z.string().describe("A specific, personal action a user can take to help."),
    estimatedImpact: z.string().describe("The estimated time it would take for this action to have a noticeable local or personal impact (e.g., '1-2 years for community gardens to mature')."),
    category: z.enum(['energy', 'transport', 'community', 'waste']).describe("The category of the action.")
});

const GetCityClimateDetailsOutputSchema = z.object({
  safetyScore: z.number().min(1).max(10).describe('A safety score from 1 (very vulnerable) to 10 (very resilient) based on climate risks.'),
  analysis: z.string().describe('A 2-3 sentence summary of the key climate challenges for this city (e.g., sea-level rise, heatwaves, drought).'),
  primaryCauses: z.array(z.string()).describe('A list of 2-3 primary local or regional causes contributing to the climate issues (e.g., "High commuter traffic emissions", "Energy production from coal plants", "Urban heat island effect").'),
  solutions: z.array(ActionableSolutionSchema).describe('A list of 3-4 actionable solutions a resident can take part in.')
});
export type GetCityClimateDetailsOutput = z.infer<typeof GetCityClimateDetailsOutputSchema>;

export async function getCityClimateDetails(input: GetCityClimateDetailsInput): Promise<GetCityClimateDetailsOutput> {
  return getCityClimateDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getCityClimateDetailsPrompt',
  input: {schema: GetCityClimateDetailsInputSchema},
  output: {schema: GetCityC