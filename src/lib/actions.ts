'use server';

import { generatePersonalizedStudyPath, PersonalizedStudyPathInput } from '@/ai/flows/personalized-study-path';
import { generateRubric, GenerateRubricInput } from '@/ai/flows/generate-rubrics';
import { detectCheating, DetectCheatingInput } from '@/ai/flows/detect-cheating';
import { syllabus } from './data';

export async function getStudyPath() {
  const input: PersonalizedStudyPathInput = {
    syllabus,
    studentName: "Alex Johnson", // In a real app, this would be the logged-in user
  };
  try {
    const result = await generatePersonalizedStudyPath(input);
    return result.studyPath;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function createRubric(data: GenerateRubricInput) {
    try {
        const result = await generateRubric(data);
        return result.rubric;
    } catch (error) {
        console.error(error);
        return "Error generating rubric.";
    }
}

export async function checkAnswerForPlagiarism(data: DetectCheatingInput) {
    try {
        const result = await detectCheating(data);
        return result;
    } catch (error) {
        console.error(error);
        return {
            isPlagiarized: false,
            explanation: "Could not check for plagiarism due to an error.",
            similarityScore: 0,
        };
    }
}
