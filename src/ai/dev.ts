import { config } from 'dotenv';
config();

import '@/ai/flows/generate-rubrics.ts';
import '@/ai/flows/detect-cheating.ts';
import '@/ai/flows/personalized-study-path.ts';