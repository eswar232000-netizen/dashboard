'use server';

/**
 * @fileOverview A personalized study path generator AI agent.
 *
 * - generatePersonalizedStudyPath - A function that generates a personalized study path.
 * - PersonalizedStudyPathInput - The input type for the generatePersonalizedStudyPath function.
 * - PersonalizedStudyPathOutput - The return type for the generatePersonalizedStudyPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStudyPathInputSchema = z.object({
  syllabus: z
    .string()
    .describe('The syllabus of the cryptocurrency and blockchain technologies course.'),
  studentName: z.string().describe('The name of the student.'),
});
export type PersonalizedStudyPathInput = z.infer<typeof PersonalizedStudyPathInputSchema>;

const TaskSchema = z.object({
  taskType: z.enum(['daily', 'weekly', 'monthly']),
  topic: z.string().describe('The topic of the task.'),
  description: z.string().describe('A description of the task.'),
  bloomsTaxonomyLevel: z
    .string()
    .describe('The Bloom\'s Taxonomy level of the task.'),
});

const PersonalizedStudyPathOutputSchema = z.object({
  studyPath: z.array(TaskSchema).describe('A personalized study path for the student.'),
});
export type PersonalizedStudyPathOutput = z.infer<typeof PersonalizedStudyPathOutputSchema>;

export async function generatePersonalizedStudyPath(
  input: PersonalizedStudyPathInput
): Promise<PersonalizedStudyPathOutput> {
  return personalizedStudyPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStudyPathPrompt',
  input: {schema: PersonalizedStudyPathInputSchema},
  output: {schema: PersonalizedStudyPathOutputSchema},
  prompt: `You are an AI assistant specialized in creating personalized study paths for university courses, especially in cryptocurrency and blockchain technologies.

  Based on the syllabus provided, create a study path consisting of daily, weekly, and monthly tasks tailored to the student's learning needs. The tasks should be informative, fun, and apply Bloom's Taxonomy levels.
  The study path should cover all topics in the syllabus and each task should be mandatory to complete before going to the next stage.
  Each task should have a topic, a description, the task type (daily, weekly, or monthly), and a Bloom's Taxonomy level.

  Syllabus: {{{syllabus}}}
  Student Name: {{{studentName}}}

  Output the study path in JSON format.
`,
});

const personalizedStudyPathFlow = ai.defineFlow(
  {
    name: 'personalizedStudyPathFlow',
    inputSchema: PersonalizedStudyPathInputSchema,
    outputSchema: PersonalizedStudyPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
