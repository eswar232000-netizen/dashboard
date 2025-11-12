'use server';

/**
 * @fileOverview AI-powered cheating detection flow.
 *
 * - detectCheating - A function that detects potential cheating by cross-referencing student answers with online resources and other students' work.
 * - DetectCheatingInput - The input type for the detectCheating function.
 * - DetectCheatingOutput - The return type for the detectCheating function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectCheatingInputSchema = z.object({
  studentAnswer: z.string().describe('The answer provided by the student.'),
  topic: z.string().describe('The topic of the question.'),
  courseName: z.string().describe('The name of the course.'),
});
export type DetectCheatingInput = z.infer<typeof DetectCheatingInputSchema>;

const DetectCheatingOutputSchema = z.object({
  isPlagiarized: z.boolean().describe('Whether the answer is likely plagiarized.'),
  explanation: z.string().describe('Explanation of why the answer is considered plagiarized or not.'),
  similarityScore: z.number().describe('A score indicating the similarity of the answer to online resources and other student answers (0-1).'),
});
export type DetectCheatingOutput = z.infer<typeof DetectCheatingOutputSchema>;

export async function detectCheating(input: DetectCheatingInput): Promise<DetectCheatingOutput> {
  return detectCheatingFlow(input);
}

const detectCheatingPrompt = ai.definePrompt({
  name: 'detectCheatingPrompt',
  input: {schema: DetectCheatingInputSchema},
  output: {schema: DetectCheatingOutputSchema},
  prompt: `You are an AI assistant that specializes in detecting plagiarism in student answers.

  Analyze the student's answer below, and compare it to online resources and other potential student answers (if provided in external context).
  Determine if the answer is likely plagiarized, and provide an explanation for your reasoning.

  Student Answer: {{{studentAnswer}}}
  Topic: {{{topic}}}
  Course: {{{courseName}}}

  Based on your analysis, provide a plagiarism assessment.  Include a score (0-1) indicating the similarity to other sources.
  Be conservative, only mark the answer as plagiarized if there is strong evidence.
`,
});

const detectCheatingFlow = ai.defineFlow(
  {
    name: 'detectCheatingFlow',
    inputSchema: DetectCheatingInputSchema,
    outputSchema: DetectCheatingOutputSchema,
  },
  async input => {
    const {output} = await detectCheatingPrompt(input);
    return output!;
  }
);
