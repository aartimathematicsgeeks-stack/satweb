import type { RecommendationDto } from '@/shared/types';

/** Where a recommendation leads. Falls back to the practice hub. */
export function recommendationHref(r: RecommendationDto): string {
  const t = r.target;
  switch (r.kind) {
    case 'PRACTICE_TOPIC':
    case 'REVISE':
      if (t.topicId) return `/student/practice?topicId=${encodeURIComponent(t.topicId)}`;
      if (t.chapterId) return `/student/practice?chapterId=${encodeURIComponent(t.chapterId)}`;
      return '/student/practice';
    case 'CONTINUE_LESSON':
      return t.lessonId ? `/student/lesson/${t.lessonId}` : '/student/learn';
    case 'START_CHAPTER':
      return t.chapterId
        ? `/student/chapter/${t.chapterId}`
        : t.subjectId
          ? `/student/learn/${t.subjectId}`
          : '/student/learn';
    case 'TAKE_MOCK':
      return t.examTemplateId ? `/student/exams/${t.examTemplateId}` : '/student/exams';
    case 'KEEP_STREAK':
    default:
      return '/student/practice';
  }
}

export function recommendationAction(kind: RecommendationDto['kind']): string {
  switch (kind) {
    case 'CONTINUE_LESSON':
      return 'Continue';
    case 'START_CHAPTER':
      return 'Start';
    case 'TAKE_MOCK':
      return 'See test';
    default:
      return 'Practice';
  }
}
