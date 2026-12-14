import { Permission } from '@/shared/constants';
import { aiGenerateQuestionsSchema, aiTutorMessageSchema } from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';

/** AI question generation (admin) and the Socratic AI tutor (students). */
export function aiRoutes(route: Router) {
  /** Drafts questions with the configured LLM. Results are DRAFTs that require human review. */
  route.post(
    '/admin/ai/generate-questions',
    {
      auth: 'user',
      permissions: [Permission.AI_GENERATE],
      body: aiGenerateQuestionsSchema,
      rateLimit: { key: 'ai.generate-questions', limit: 20, windowSec: 60 },
      status: 200,
    },
    ({ principal, body }) => c().aiGeneration.generate(principal, body),
  );

  /** Socratic tutor for students (never available during exams). */
  route.post(
    '/ai/tutor',
    {
      auth: 'student',
      body: aiTutorMessageSchema,
      rateLimit: { key: 'ai.tutor', limit: 10, windowSec: 60 },
      status: 200,
    },
    ({ principal, body }) => c().aiTutor.reply(principal, body),
  );
}
