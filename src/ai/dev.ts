import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-behavioral-fraud-audio.ts';
import '@/ai/flows/analyze-phishing-email.ts';
import '@/ai/flows/detect-multimodal-deepfake.ts';
import '@/ai/flows/detect-prompt-injection.ts';