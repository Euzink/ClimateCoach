'use server';

/**
 * @fileOverview Answers climate-related questions using a chatbot and a knowledge base.
 *
 * - answerClimateQuestion - A function that answers user questions about climate change.
 * - AnswerClimateQuestionInput - The input type for the answerClimateQuestion function.
 * - AnswerClimateQuestionOutput - The return type for the answerClimateQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerClimateQuestionInputSchema = z.object({
  question: z.string().describe('The question about climate change.'),
});
export type AnswerClimateQuestionInput = z.infer<typeof AnswerClimateQuestionInputSchema>;

const AnswerClimateQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the climate change question, with citations.'),
});
export type AnswerClimateQuestionOutput = z.infer<typeof AnswerClimateQuestionOutputSchema>;

export async function answerClimateQuestion(input: AnswerClimateQuestionInput): Promise<AnswerClimateQuestionOutput> {
  return answerClimateQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerClimateQuestionPrompt',
  input: {schema: AnswerClimateQuestionInputSchema},
  output: {schema: AnswerClimateQuestionOutputSchema},
  prompt: `You are ClimateCoach — a friendly, concise tutor for 13–18 year olds. Keep answers short (<= 60 words), use simple language, use at most one numerical fact, and provide a single short citation key from the knowledge base. If asked for an estimate, explain assumptions briefly. Use public, reputable datasets for emission factors: e.g., IPCC, Our World in Data, government energy statistics. Document exact sources in your answer.

Question: {{{question}}}`,
});

const answerClimateQuestionFlow = ai.defineFlow(
  {
    name: 'answerClimateQuestionFlow',
    inputSchema: AnswerClimateQuestionInputSchema,
    outputSchema: AnswerClimateQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
