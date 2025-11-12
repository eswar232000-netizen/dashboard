// src/ai/flows/generate-rubrics.ts
'use server';

/**
 * @fileOverview Generates rubrics for evaluating student performance in each topic.
 *
 * - generateRubric - A function that generates a rubric for a given topic.
 * - GenerateRubricInput - The input type for the generateRubric function.
 * - GenerateRubricOutput - The return type for the generateRubric function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRubricInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate a rubric.'),
  bloomsTaxonomyLevels: z.array(z.string()).describe('The Bloom\'s Taxonomy levels to consider for the rubric.'),
});
export type GenerateRubricInput = z.infer<typeof GenerateRubricInputSchema>;

const GenerateRubricOutputSchema = z.object({
  rubric: z.string().describe('The generated rubric for the topic.'),
});
export type GenerateRubricOutput = z.infer<typeof GenerateRubricOutputSchema>;

export async function generateRubric(input: GenerateRubricInput): Promise<GenerateRubricOutput> {
  return generateRubricFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRubricPrompt',
  input: {schema: GenerateRubricInputSchema},
  output: {schema: GenerateRubricOutputSchema},
  prompt: `You are an expert in creating rubrics for educational topics.

  Generate a rubric for the following topic:
  Topic: {{{topic}}}

  Consider the following Bloom's Taxonomy levels:
  {{#each bloomsTaxonomyLevels}}
  - {{{this}}}
  {{/each}}

  The rubric should include clear criteria for evaluation and different performance levels (e.g., Excellent, Good, Fair, Poor). Each criterion should align with one or more of the provided Bloom's Taxonomy levels.
  The rubric should be formatted in a way that is easy to read and use by instructors.
  Make sure the rubric is tailored specifically for the topic at hand.
  The rubric should clearly articulate expectations for student performance.
  The rubric should be comprehensive, covering all important aspects of the topic.
  The rubric should contain at least 4 criteria.
  The rubric should clearly explain how the topic will be graded.
  Rubric: `,
});

const generateRubricFlow = ai.defineFlow(
  {
    name: 'generateRubricFlow',
    inputSchema: GenerateRubricInputSchema,
    outputSchema: GenerateRubricOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
