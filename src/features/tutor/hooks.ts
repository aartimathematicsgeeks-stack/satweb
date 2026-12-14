'use client';

import { useMutation } from '@tanstack/react-query';
import type { AiTutorMessageInput } from '@/shared/validation';
import { studentApi } from '@/lib/api';

/** Sends one tutor message. Nothing is cached or persisted on the client. */
export function useTutorMessage() {
  return useMutation({ mutationFn: (input: AiTutorMessageInput) => studentApi.ai.tutor(input) });
}
