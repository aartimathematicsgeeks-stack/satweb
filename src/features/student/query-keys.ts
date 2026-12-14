/**
 * Query keys for every student-scoped query. They all start with `'student'` so the
 * parent gate and session expiry can clear them in one call.
 */
export const studentKeys = {
  all: ['student'] as const,
  dashboard: () => ['student', 'dashboard'] as const,
  progress: () => ['student', 'progress'] as const,
  performance: () => ['student', 'performance'] as const,
  achievements: () => ['student', 'achievements'] as const,

  learn: () => ['student', 'learn'] as const,
  subjects: () => ['student', 'learn', 'subjects'] as const,
  chapters: (subjectId: string) => ['student', 'learn', 'chapters', subjectId] as const,
  chapter: (chapterId: string) => ['student', 'learn', 'chapter', chapterId] as const,
  lesson: (lessonId: string) => ['student', 'learn', 'lesson', lessonId] as const,

  practice: () => ['student', 'practice'] as const,
  dailyChallenge: () => ['student', 'practice', 'daily'] as const,
  practiceHistory: (page: number) => ['student', 'practice', 'history', page] as const,
  practiceSession: (id: string) => ['student', 'practice', 'session', id] as const,
  practiceSummary: (id: string) => ['student', 'practice', 'summary', id] as const,

  exams: () => ['student', 'exams', 'list'] as const,
  exam: (templateId: string) => ['student', 'exams', 'template', templateId] as const,
  examAttempts: () => ['student', 'exams', 'attempts'] as const,
  attempt: (attemptId: string) => ['student', 'exams', 'attempt', attemptId] as const,
  result: (attemptId: string) => ['student', 'exams', 'result', attemptId] as const,
};
