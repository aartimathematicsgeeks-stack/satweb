'use client';

import type { PrintablePaperDto, PrintableQuestionDto, StudentQuestionDto } from '@/shared/types';
import { RichText } from '@/features/content/rich-text';
import { passageRunLength, passageStarts } from '@/features/questions/passage-view';
import { formatCorrectAnswer } from '@/features/questions/question-view';
import { LogoMark } from '@/components/brand/logo';
import { brand } from '@/lib/config';
import { cn } from '@/lib/cn';

export const EXAM_DISCLAIMER =
  'Independent practice paper, not affiliated with any examination body';

const marksLabel = (n: number) => `${n} ${n === 1 ? 'mark' : 'marks'}`;

export interface PrintablePaperProps {
  paper: PrintablePaperDto;
  /** Prints the answer key on separate pages after the questions. */
  includeAnswers: boolean;
  /** Adds explanations to the answer key (only when includeAnswers). */
  includeExplanations?: boolean;
}

/**
 * Print-optimised rendering of an offline paper (A4, black on white). Purely presentational:
 * the interactive QuestionView is not used — answers are written by hand.
 */
export function PrintablePaper({
  paper,
  includeAnswers,
  includeExplanations,
}: PrintablePaperProps) {
  const byNumber = new Map(
    paper.sections.flatMap((s) => s.questions.map((q) => [q.number, q.question] as const)),
  );
  const questionCount = byNumber.size;
  return (
    <article className="printable-paper" aria-label={paper.title}>
      <PaperHeader paper={paper} questionCount={questionCount} />
      {paper.instructions ? (
        <div className="printable-instructions">
          <p className="printable-label">Instructions</p>
          <RichText text={paper.instructions} variant="small" />
        </div>
      ) : null}

      {paper.sections.map((s, i) => {
        // A reading passage prints once, above the first question of its run.
        const starts = passageStarts(s.questions.map((q) => q.question));
        return (
          <section key={`${s.title}-${i}`} className="printable-section" aria-label={s.title}>
            {/* Heading, instructions and the first question print as one unbreakable block,
              so a section heading never ends up alone at the bottom of a page. */}
            <div className="printable-section-start">
              {paper.sections.length > 1 || paper.kind === 'EXAM' ? (
                <header className="printable-section-head">
                  <h2>{s.title}</h2>
                  <span>{sectionSummary(s.questions)}</span>
                </header>
              ) : null}
              {s.instructions ? (
                <RichText text={s.instructions} variant="small" className="printable-muted" />
              ) : null}
              {s.questions[0] ? (
                <ol className="printable-questions">
                  <PrintQuestion
                    item={s.questions[0]}
                    questions={s.questions}
                    showPassage={starts[0]}
                  />
                </ol>
              ) : null}
            </div>
            {s.questions.length > 1 ? (
              <ol className="printable-questions">
                {s.questions.slice(1).map((q, j) => (
                  <PrintQuestion
                    key={q.number}
                    item={q}
                    questions={s.questions}
                    showPassage={starts[j + 1]}
                  />
                ))}
              </ol>
            ) : null}
          </section>
        );
      })}

      <p className="printable-end">End of {paper.kind === 'EXAM' ? 'paper' : 'worksheet'}</p>
      {paper.kind === 'EXAM' ? <p className="printable-footer">{EXAM_DISCLAIMER}</p> : null}

      {includeAnswers ? (
        <AnswerKey paper={paper} questions={byNumber} explanations={!!includeExplanations} />
      ) : null}
    </article>
  );
}

function sectionSummary(questions: PrintableQuestionDto[]): string {
  const marks = Math.round(questions.reduce((a, q) => a + q.marks, 0) * 100) / 100;
  return `${questions.length} ${questions.length === 1 ? 'question' : 'questions'} · ${marksLabel(marks)}`;
}

function PaperHeader({
  paper,
  questionCount,
}: {
  paper: PrintablePaperDto;
  questionCount: number;
}) {
  const facts = [
    paper.className,
    paper.subjectName,
    paper.durationMinutes !== null
      ? `${paper.kind === 'EXAM' ? 'Time' : 'Suggested time'}: ${paper.durationMinutes} min`
      : null,
    `${questionCount} ${questionCount === 1 ? 'question' : 'questions'}`,
    paper.totalMarks !== null ? `Maximum marks: ${paper.totalMarks}` : null,
  ].filter((f): f is string => !!f);
  return (
    <header className="printable-header">
      <div className="printable-brand">
        <span className="printable-logo">
          <LogoMark size={22} />
          {brand.productName}
        </span>
        <span>{paper.kind === 'EXAM' ? 'Mock test paper' : 'Practice worksheet'}</span>
      </div>
      {paper.subtitle ? <p className="printable-subtitle">{paper.subtitle}</p> : null}
      <h1 className="printable-title">{paper.title}</h1>
      <p className="printable-facts">{facts.join('  ·  ')}</p>
      <div className="printable-name-line">
        <span>
          Name:{' '}
          {paper.studentName ? (
            <span className="printable-filled" data-testid="print-student-name">
              {paper.studentName}
            </span>
          ) : (
            <span className="printable-rule" />
          )}
        </span>
        <span>
          Date: <span className="printable-rule printable-rule-short" />
        </span>
        {paper.totalMarks !== null ? (
          <span>
            Score: <span className="printable-rule printable-rule-short" /> / {paper.totalMarks}
          </span>
        ) : null}
      </div>
    </header>
  );
}

/** One question laid out for pen-and-paper answering (with its reading passage when it starts a set). */
export function PrintQuestion({
  item,
  questions = [],
  showPassage = false,
}: {
  item: PrintableQuestionDto;
  /** The section's questions, used to say which questions a passage belongs to. */
  questions?: PrintableQuestionDto[];
  showPassage?: boolean;
}) {
  const q = item.question;
  const passage = showPassage ? q.passage : null;
  const run = passage
    ? passageRunLength(
        questions.map((x) => x.question),
        questions.indexOf(item),
      )
    : 0;
  return (
    <li className="printable-question" data-testid={`print-q-${item.number}`}>
      {passage ? (
        <section className="printable-passage" aria-label={`Passage: ${passage.title}`}>
          <p className="printable-label">
            {run > 1
              ? `Read the passage and answer questions ${item.number}–${item.number + run - 1}.`
              : 'Read the passage and answer the question.'}
          </p>
          <h3 className="printable-passage-title">{passage.title}</h3>
          <RichText text={passage.body} className="printable-passage-body" />
          {passage.source ? <p className="printable-muted">Source: {passage.source}</p> : null}
        </section>
      ) : null}
      <div className="printable-question-head">
        <span className="printable-number">{item.number}.</span>
        <RichText text={q.stem} className="printable-stem" />
        <span className="printable-marks">
          [{marksLabel(item.marks)}
          {item.negativeMarks > 0 ? `, −${item.negativeMarks} if wrong` : ''}]
        </span>
      </div>
      <div className="printable-question-body">
        {q.assets.map((a) => (
          <img key={a.url} src={a.url} alt={a.alt} className="printable-image" />
        ))}
        <AnswerArea question={q} />
      </div>
    </li>
  );
}

function Bubble({ square }: { square?: boolean }) {
  return (
    <span aria-hidden className={cn('printable-bubble', square && 'printable-bubble-square')} />
  );
}

function AnswerArea({ question: q }: { question: StudentQuestionDto }) {
  switch (q.type) {
    case 'SINGLE_CHOICE':
    case 'MULTIPLE_SELECT': {
      const multi = q.type === 'MULTIPLE_SELECT';
      const compact = q.options.every((o) => !o.imageUrl && o.label.length <= 28);
      const pictures = q.options.every((o) => o.imageUrl && !o.label.trim());
      return (
        <>
          {multi ? <p className="printable-muted">Tick all that apply.</p> : null}
          <ol
            className={cn(
              'printable-options',
              compact && 'printable-options-grid',
              pictures && 'printable-options-pictures',
            )}
            aria-label="Options"
          >
            {q.options.map((o) => (
              <li key={o.key}>
                <Bubble square={multi} />
                <span className="printable-option-key">{o.key}.</span>
                <span className="printable-option-label">
                  {o.label ? <RichText as="span" text={o.label} /> : null}
                  {o.imageUrl ? (
                    <img
                      src={o.imageUrl}
                      alt={`Picture for option ${o.key}`}
                      className="printable-option-image"
                    />
                  ) : null}
                </span>
              </li>
            ))}
          </ol>
        </>
      );
    }
    case 'TRUE_FALSE':
      return (
        <div className="printable-truefalse" aria-label="True or false">
          <span>
            <Bubble square /> True
          </span>
          <span>
            <Bubble square /> False
          </span>
        </div>
      );
    case 'FILL_BLANK': {
      const n = Math.max(1, q.blankCount);
      return (
        <div className="printable-blanks">
          {Array.from({ length: n }, (_, i) => (
            <p key={i}>
              {n > 1 ? `(${i + 1})` : 'Answer:'}{' '}
              <span className="printable-rule printable-rule-long" />
            </p>
          ))}
        </div>
      );
    }
    case 'NUMERIC':
      return (
        <p className="printable-numeric">
          Answer: <span className="printable-answer-box" aria-label="Answer box" />
          {q.unit ? <span>{q.unit}</span> : null}
        </p>
      );
    case 'MATCH': {
      const left = q.options.filter((o) => o.side === 'LEFT');
      const right = q.options.filter((o) => o.side === 'RIGHT');
      return (
        <>
          <p className="printable-muted">Match each item in Column A with one in Column B.</p>
          <div className="printable-match">
            <div>
              <p className="printable-label">Column A</p>
              <ol>
                {left.map((o) => (
                  <li key={o.key}>
                    <span className="printable-option-key">{o.key}.</span>
                    <RichText as="span" text={o.label} />
                    <span className="printable-match-slot">
                      → <span className="printable-rule printable-rule-short" />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="printable-label">Column B</p>
              <ol>
                {right.map((o) => (
                  <li key={o.key}>
                    <span className="printable-option-key">{o.key}.</span>
                    <RichText as="span" text={o.label} />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </>
      );
    }
    default:
      return <div className="printable-workspace" />;
  }
}

/** Answer key on its own page(s). */
export function AnswerKey({
  paper,
  questions,
  explanations,
}: {
  paper: PrintablePaperDto;
  questions: Map<number, StudentQuestionDto>;
  explanations: boolean;
}) {
  return (
    <section className="printable-answer-key" aria-label="Answer key">
      <header className="printable-answer-head">
        <span>{brand.productName}</span>
        <h2>Answer key</h2>
        <p>
          {paper.title} · Paper code {paper.seed}
        </p>
      </header>
      <ol className={cn('printable-answers', !explanations && 'printable-answers-grid')}>
        {paper.answerKey.map((a) => {
          const q = questions.get(a.number);
          return (
            <li key={a.number} data-testid={`answer-${a.number}`}>
              <span className="printable-number">{a.number}.</span>
              <span className="printable-answer">
                {formatCorrectAnswer(a.correctAnswer, q?.options ?? [])}
              </span>
              {explanations && a.explanation ? (
                <RichText text={a.explanation} variant="small" className="printable-explanation" />
              ) : null}
              {explanations
                ? a.explanationAssets.map((img) => (
                    <img
                      key={img.url}
                      src={img.url}
                      alt={img.alt}
                      className="printable-image printable-explanation-image"
                    />
                  ))
                : null}
            </li>
          );
        })}
      </ol>
      {paper.kind === 'EXAM' ? <p className="printable-footer">{EXAM_DISCLAIMER}</p> : null}
    </section>
  );
}
