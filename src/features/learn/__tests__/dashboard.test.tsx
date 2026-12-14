import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { StudentDashboard, StudentSummary } from '@/shared/types';
import { useSession } from '@/store/session';

const dashboard = vi.fn<() => Promise<StudentDashboard>>();
vi.mock('@/lib/api', () => ({ studentApi: { learn: { dashboard: () => dashboard() } } }));
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/student',
  useSearchParams: () => new URLSearchParams(),
}));

import { DashboardScreen } from '../dashboard';
import { recommendationHref } from '../links';

const student: StudentSummary = {
  id: 's1',
  displayName: 'Maya Chen',
  avatar: 'owl',
  grade: { id: 'g1', level: 1, name: 'Digital SAT' },
  country: { id: 'c', code: 'US', name: 'United States', gradeLabel: 'Grade' },
  curriculum: { id: 'cu', name: 'Digital SAT' },
  examinations: [],
  interests: [],
  dailyGoalMinutes: 20,
  aiTutorEnabled: false,
  lessonVideosEnabled: true,
  practiceLevel: 'STANDARD',
  createdAt: '2026-01-01T00:00:00Z',
  targetScore: null,
  testDate: null,
};

const empty: StudentDashboard = {
  student,
  progress: {
    studentId: 's1',
    level: { level: 1, totalXp: 0, xpIntoLevel: 0, xpForNextLevel: 100, title: 'Explorer' },
    streak: { current: 0, longest: 0, activeToday: false },
    todayMinutes: 0,
    dailyGoalMinutes: 20,
    totals: {
      questionsAttempted: 0,
      questionsCorrect: 0,
      accuracy: null,
      lessonsCompleted: 0,
      examsCompleted: 0,
      learningMinutes: 0,
    },
    week: [],
    achievementsEarned: 0,
    achievementsTotal: 0,
  },
  subjects: [],
  continueLearning: null,
  recommendations: [],
  upcomingExams: [],
  dailyChallenge: {
    date: '2026-11-13',
    questionCount: 0,
    completed: false,
    sessionId: null,
    correct: null,
  },
  recentAchievements: [],
};

function renderScreen() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <DashboardScreen />
    </QueryClientProvider>,
  );
}

describe('Dashboard', () => {
  beforeEach(() => {
    useSession.setState({ student: { token: 't', expiresAt: '2099-01-01T00:00:00Z', student } });
  });

  it('renders greeting and friendly empty states for a brand-new student', async () => {
    dashboard.mockResolvedValue(empty);
    renderScreen();
    expect(await screen.findByRole('heading', { level: 1, name: /Maya!/ })).toBeInTheDocument();
    expect(screen.getByText(/Digital SAT · Here’s your plan for today/)).toBeInTheDocument();
    expect(screen.getByText(/No lesson in progress/)).toBeInTheDocument();
    expect(screen.getByText(/we’ll suggest what to do next/)).toBeInTheDocument();
    expect(screen.getByText(/subjects will appear here/)).toBeInTheDocument();
    expect(screen.getByText(/No mock tests right now/)).toBeInTheDocument();
    expect(screen.getByText(/first badge is waiting/)).toBeInTheDocument();
    expect(screen.getByText(/No activity yet this week/)).toBeInTheDocument();
    expect(screen.getByText(/challenge is on its way/)).toBeInTheDocument();
    expect(screen.getByText('Explorer')).toBeInTheDocument();
  });

  it('shows real recommendation reasons with the mapped link', async () => {
    dashboard.mockResolvedValue({
      ...empty,
      recommendations: [
        {
          kind: 'PRACTICE_TOPIC',
          title: 'Practice linear equations',
          reason: 'You got 2 of 6 right in linear equations.',
          parentMessage: '',
          priority: 5,
          target: { topicId: 'topic-1' },
          evidence: { attempted: 6, correct: 2 },
        },
      ],
    });
    renderScreen();
    expect(
      await screen.findByText('You got 2 of 6 right in linear equations.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Practice' })).toHaveAttribute(
      'href',
      '/student/practice?topicId=topic-1',
    );
  });

  it('shows a friendly error with retry when loading fails', async () => {
    dashboard.mockRejectedValue(new Error('boom'));
    renderScreen();
    expect(await screen.findByRole('alert')).toHaveTextContent(/boom/);
    expect(screen.getByRole('button', { name: /Try again/ })).toBeInTheDocument();
  });

  it('maps recommendation kinds to routes', () => {
    const base = { title: '', reason: '', parentMessage: '', priority: 1, evidence: {} };
    expect(
      recommendationHref({ ...base, kind: 'CONTINUE_LESSON', target: { lessonId: 'l1' } }),
    ).toBe('/student/lesson/l1');
    expect(
      recommendationHref({ ...base, kind: 'TAKE_MOCK', target: { examTemplateId: 'e1' } }),
    ).toBe('/student/exams/e1');
    expect(
      recommendationHref({ ...base, kind: 'START_CHAPTER', target: { chapterId: 'c1' } }),
    ).toBe('/student/chapter/c1');
    expect(recommendationHref({ ...base, kind: 'KEEP_STREAK', target: {} })).toBe(
      '/student/practice',
    );
  });
});
