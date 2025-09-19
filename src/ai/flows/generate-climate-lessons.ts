'use server';

/**
 * @fileOverview A flow for generating climate lessons and quizzes.
 *
 * - generateClimateLessons - A function that generates micro-lessons and quizzes on climate topics.
 * - GenerateClimateLessonsInput - The input type for the generateClimateLessons function.
 * - GenerateClimateLessonsOutput - The return type for the generateClimateLessons function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateClimateLessonsInputSchema = z.object({
  topic: z.string().describe('The topic for the micro-lesson and quiz.'),
  numBullets: z.number().describe('The number of bullets in the micro-lesson.'),
});
export type GenerateClimateLessonsInput = z.infer<typeof GenerateClimateLessonsInputSchema>;

const GenerateClimateLessonsOutputSchema = z.object({
  lesson: z.string().describe('The generated micro-lesson.'),
  quiz: z.string().describe('The generated quiz.'),
});
export type GenerateClimateLessonsOutput = z.infer<typeof GenerateClimateLessonsOutputSchema>;

export async function generateClimateLessons(
  input: GenerateClimateLessonsInput
): Promise<GenerateClimateLessonsOutput> {
  return generateClimateLessonsFlow(input);
}

const generateClimateLessonsPrompt = ai.definePrompt({
  name: 'generateClimateLessonsPrompt',
  input: {schema: GenerateClimateLessonsInputSchema},
  output: {schema: GenerateClimateLessonsOutputSchema},
  prompt: `Generate a {{numBullets}}-bullet micro-lesson for teenagers about {{topic}}. Each bullet should be a single sentence; include one one-line analogical explanation and one 2-question quick quiz with correct answers separated by '||'. Tone: curious and hopeful.`,
});

const generateClimateLessonsFlow = ai.defineFlow(
  {
    name: 'generateClimateLessonsFlow',
    inputSchema: GenerateClimateLessonsInputSchema,
    outputSchema: GenerateClimateLessonsOutputSchema,
  },
  async input => {
    const {output} = await generateClimateLessonsPrompt(input);
    return output!;
  }
);
