'use server';

/**
 * @fileOverview An AI agent for summarizing news articles.
 *
 * - summarizeNews - A function that generates a summary and key points for a news headline.
 * - SummarizeNewsInput - The input type for the summarizeNews function.
 * - SummarizeNewsOutput - The return type for the summarizeNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNewsInputSchema = z.object({
  headline: z.string().describe('The headline of the news article to summarize.'),
});
export type SummarizeNewsInput = z.infer<typeof SummarizeNewsInputSchema>;

const SummarizeNewsOutputSchema = z.object({
  summary: z.string().describe('A detailed summary of the news article, around 100-150 words.'),
  keyPoints: z.array(z.string()).describe('A list of 3-4 major bullet points from the news article.'),
});
export type SummarizeNewsOutput = z.infer<typeof SummarizeNewsOutputSchema>;

export async function summarizeNews(input: SummarizeNewsInput): Promise<SummarizeNewsOutput> {
  return summarizeNewsFlow(input);
}

const summarizeNewsPrompt = ai.definePrompt({
  name: 'summarizeNewsPrompt',
  input: {schema: SummarizeNewsInputSchema},
  output: {schema: SummarizeNewsOutputSchema},
  prompt: `You are a climate science analyst. Based on the following headline, generate a plausible, detailed news summary (100-150 words) and 3-4 key bullet points that would likely be in the full article. Your summary should be well-researched and factual, reflecting real-world climate topics.

Headline: "{{headline}}"`,
});

const summarizeNewsFlow = ai.defineFlow(
  {
    name: 'summarizeNewsFlow',
    inputSchema: SummarizeNewsInputSchema,
    outputSchema: SummarizeNewsOutputSchema,
  },
  async input => {
    const {output} = await summarizeNewsPrompt(input);
    return output!;
  }
);
