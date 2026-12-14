import { lessonInputSchema, z } from '@/shared/validation';

const s = lessonInputSchema.shape;

/**
 * PATCH /admin/lessons/:id body. Same fields as lessonInputSchema but WITHOUT defaults,
 * so omitted fields are left untouched (lessonInputSchema.partial() would reset them).
 */
export const lessonPatchSchema = z.object({
  chapterId: s.chapterId.optional(),
  topicId: s.topicId,
  title: s.title.optional(),
  summary: s.summary,
  objectives: s.objectives.unwrap().optional(),
  estimatedMinutes: s.estimatedMinutes.unwrap().optional(),
  order: s.order.unwrap().optional(),
});
export type LessonPatchInput = z.infer<typeof lessonPatchSchema>;
