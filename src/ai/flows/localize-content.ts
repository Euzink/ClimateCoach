'use server';

/**
 * @fileOverview An AI agent for localizing content into different languages.
 *
 * - localizeContent - A function that translates given text to a specified language.
 * - LocalizeContentInput - The input type for the localizeContent function.
 * - LocalizeContentOutput - The return type for the localizeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LocalizeContentInputSchema = z.object({
  text: z.string().describe('The text to be translated.'),
  language: z.string().describe('The target language for translation (e.g., French, Spanish).'),
});
export type LocalizeContentInput = z.infer<typeof LocalizeContentInputSchema>;

const LocalizeContentOutputSchema = z.object({
  translatedText: z.string().describe('The translated text in the target language.'),
});
export type LocalizeContentOutput = z.infer<typeof LocalizeContentOutputSchema>;

export async function localizeContent(input: LocalizeContentInput): Promise<LocalizeContentOutput> {
  return localizeContentFlow(input);
}

const localizeContentPrompt = ai.definePrompt({
  name: 'localizeContentPrompt',
  input: {schema: LocalizeContentInputSchema},
  output: {schema: LocalizeContentOutputSchema},
  prompt: `You are a translation expert. Please translate the following text into {{language}}:

  {{text}}`,
});

const localizeContentFlow = ai.defineFlow(
  {
    name: 'localizeContentFlow',
    inputSchema: LocalizeContentInputSchema,
    outputSchema: LocalizeContentOutputSchema,
  },
  async input => {
    const {output} = await localizeContentPrompt(input);
    return output!;
  }
);
