import { ExamListScreen } from '@/features/exams/exam-list';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function ExamsPage() {
  return <ExamListScreen />;
}
