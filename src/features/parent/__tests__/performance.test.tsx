import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type {
  PerformanceEntry,
  StudentPerformanceReport,
  StudentProgressReport,
  StudentSummary,
} from '@/shared/types';
import { ActivityChart } from '../progress/activity-chart';
import { PerformanceBreakdown } from '../progress/performance-breakdown';
import { StatTiles } from '../progress/child-progress';

const entry = (
  id: string,
  name: string,
  over: Partial<PerformanceEntry> = {},
): PerformanceEntry => ({
  id,
  name,
  attempted: 0,
  correct: 0,
  accuracy: null,
  mastery: null,
  band: 'NOT_ENOUGH_DATA',
  ...over,
});

const sparse: StudentPerformanceReport = {
  studentId: 's',
  subjects: [entry('math', 'Mathematics', { attempted: 3, correct: 3 })],
  chapters: [{ ...entry('ch1', 'Fractions', { attempted: 3, correct: 3 }), subjectId: 'math' }],
  topics: [
    {
      ...entry('t1', 'Comparing fractions', { attempted: 3, correct: 3 }),
      chapterId: 'ch1',
      subjectId: 'math',
    },
    { ...entry('t2', 'Equivalent fractions'), chapterId: 'ch1', subjectId: 'math' },
  ],
  exams: [],
};

describe('PerformanceBreakdown', () => {
  it('shows "not enough data" honestly and never a percentage for sparse data', () => {
    const { container } = render(<PerformanceBreakdown report={sparse} />);
    expect(screen.getAllByText('Not enough data yet').length).toBeGreaterThanOrEqual(3);
    expect(
      screen.getAllByText('3 questions answered: not enough to judge yet').length,
    ).toBeGreaterThan(0);
    expect(screen.getByText('No questions answered yet')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/\d+%/);
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  it('renders an empty message when there is no practice at all', () => {
    render(
      <PerformanceBreakdown
        report={{ studentId: 's', subjects: [], chapters: [], topics: [], exams: [] }}
      />,
    );
    expect(screen.getByText(/no practice answers yet/i)).toBeInTheDocument();
  });

  it('shows accuracy for banded entries', () => {
    render(
      <PerformanceBreakdown
        report={{
          ...sparse,
          subjects: [
            entry('math', 'Mathematics', {
              attempted: 20,
              correct: 17,
              accuracy: 0.85,
              band: 'STRONG',
            }),
          ],
          chapters: [],
          topics: [],
        }}
      />,
    );
    expect(screen.getByText('Strong')).toBeInTheDocument();
    expect(screen.getByText('85% accuracy · 17 of 20 correct')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Mathematics accuracy' })).toHaveAttribute(
      'aria-valuenow',
      '85',
    );
  });
});

const student: StudentSummary = {
  id: 's',
  displayName: 'Mira',
  avatar: 'owl',
  grade: { id: 'g1', level: 1, name: 'Digital SAT' },
  country: { id: 'us', code: 'US', name: 'United States', gradeLabel: 'Grade' },
  curriculum: { id: 'sat', name: 'Digital SAT' },
  examinations: [],
  interests: [],
  dailyGoalMinutes: 20,
  aiTutorEnabled: false,
  lessonVideosEnabled: true,
  practiceLevel: 'STANDARD',
  createdAt: '2026-11-01T00:00:00Z',
  targetScore: null,
  testDate: null,
};
const emptyProgress: StudentProgressReport = {
  studentId: 's',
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
  achievementsTotal: 10,
};

describe('StatTiles & ActivityChart with no data', () => {
  it('says "Not enough data yet" instead of 0% accuracy', () => {
    render(<StatTiles progress={emptyProgress} student={student} />);
    expect(screen.getByText('Not enough data yet')).toBeInTheDocument();
    expect(screen.getByText('0 questions answered')).toBeInTheDocument();
    expect(screen.queryByText('0%')).not.toBeInTheDocument();
    expect(screen.getByText('0 of 20 min')).toBeInTheDocument();
  });

  it('labels each day for screen readers and summarises an empty period', () => {
    const days = ['2026-11-09', '2026-11-10'].map((date) => ({
      date,
      minutes: 0,
      questionsAttempted: 0,
      questionsCorrect: 0,
      lessonsCompleted: 0,
      xp: 0,
    }));
    render(<ActivityChart points={days} goalMinutes={20} />);
    expect(screen.getByText('No learning activity in this period yet.')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
