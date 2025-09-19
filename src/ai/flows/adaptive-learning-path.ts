'use server';

/**
 * @fileOverview An adaptive learning path AI agent.
 *
 * - getNextLesson - A function that determines the next lesson for a student based on their quiz scores and engagement.
 * - GetNextLessonInput - The input type for the getNextLesson function.
 * - GetNextLessonOutput - The return type for the getNextLesson function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetNextLessonInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
  lastQuizScore: z.number().describe('The score of the student on the last quiz.'),
  engagementLevel: z
    .string()
    .describe(
      'The engagement level of the student (e.g., high, medium, low). This could be based on how often they interact with the chatbot or complete challenges.'
    ),
  currentTopic: z.string().optional().describe('The topic the student is currently studying, if any.'),
});
export type GetNextLessonInput = z.infer<typeof GetNextLessonInputSchema>;

const GetNextLessonOutputSchema = z.object({
  lessonTopic: z.string().describe('The topic of the next lesson.'),
  lessonDifficulty: z.string().describe('The difficulty level of the next lesson (e.g., beginner, intermediate, advanced).'),
  reasoning: z
    .string()
    .describe(
      'Explanation of why the particular lesson was recommended, and why the difficulty level was chosen. Should reference lastQuizScore and engagementLevel.'
    ),
});
export type GetNextLessonOutput = z.infer<typeof GetNextLessonOutputSchema>;

export async function getNextLesson(input: GetNextLessonInput): Promise<GetNextLessonOutput> {
  return getNextLessonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getNextLessonPrompt',
  input: {schema: GetNextLessonInputSchema},
  output: {schema: GetNextLessonOutputSchema},
  prompt: `You are an AI that helps students learn about climate change. You suggest the next lesson for the student based on their past quiz scores and engagement level.

Student ID: {{{studentId}}}
Last Quiz Score: {{{lastQuizScore}}}
Engagement Level: {{{engagementLevel}}}
Current Topic: {{{currentTopic}}}

Based on this information, what should the student learn next? Consider suggesting a new topic if they are doing poorly, or increasing the difficulty if they are doing well. Explain your reasoning for the chosen topic and difficulty.

Output the topic as 'lessonTopic' and the difficulty as 'lessonDifficulty'. Also provide a 'reasoning' field explaining why this lesson was recommended. Do not be conversational, just output valid JSON.

Here are some valid topics: Causes of Climate Change, Impacts of Climate Change, Solutions to Climate Change, Climate Change Policy, Climate Change Adaptation.

Here are some valid difficulties: beginner, intermediate, advanced.

Your response should be concise and to the point.
`,
});

const getNextLessonFlow = ai.defineFlow(
  {
    name: 'getNextLessonFlow',
    inputSchema: GetNextLessonInputSchema,
    outputSchema: GetNextLessonOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
