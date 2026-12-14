'use client';

import { Sparkles, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import {
  DIFFICULTIES,
  QUESTION_TYPES,
  QUESTION_TYPE_LABELS,
  type Difficulty,
  type QuestionType,
} from '@/shared/constants';
import type { AiGenerationResult } from '@/shared/types';
import { aiGenerateQuestionsSchema } from '@/shared/validation';
import {
  Badge,
  Banner,
  Button,
  Page,
  PageHeader,
  Select,
  TextArea,
  TextField,
} from '@/components/ui';
import { plainText } from '@/features/content/rich-text';
import { errorMessage, fieldErrors } from '@/lib/api';
import { AcademicPicker, emptyAcademic, type AcademicValue } from '../components/academic-picker';
import { FormSection } from '../components/admin-ui';
import { StatusBadge } from '../components/status-badge';
import { useCatalog } from '../hooks/use-academics';
import { useGenerateQuestions } from '../hooks/use-ops';
import { DIFFICULTY_LABELS, enumOptions } from '../lib/format';

type Errors = Partial<
  Record<
    'topicId' | 'difficulty' | 'questionType' | 'count' | 'examinationId' | 'extraInstructions',
    string
  >
>;

export function AiScreen() {
  const [academic, setAcademic] = useState<AcademicValue>(emptyAcademic());
  const [difficulty, setDifficulty] = useState<Difficulty>('MEDIUM');
  const [questionType, setQuestionType] = useState<QuestionType>('SINGLE_CHOICE');
  const [count, setCount] = useState('5');
  const [examinationId, setExaminationId] = useState('');
  const [extra, setExtra] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiGenerationResult | null>(null);
  const generate = useGenerateQuestions();
  const catalog = useCatalog();

  const submit = async () => {
    setError(null);
    const parsed = aiGenerateQuestionsSchema.safeParse({
      topicId: academic.topicId,
      difficulty,
      questionType,
      count: count.trim() === '' ? Number.NaN : Number(count),
      examinationId: examinationId || null,
      extraInstructions: extra.trim() || undefined,
    });
    if (!parsed.success) {
      const e: Errors = {};
      for (const i of parsed.error.issues) {
        const k = String(i.path[0]) as keyof Errors;
        e[k] ??=
          k === 'topicId'
            ? 'Choose a topic'
            : k === 'count'
              ? 'Enter a whole number from 1 to 10'
              : i.message;
      }
      setErrors(e);
      return;
    }
    setErrors({});
    try {
      setResult(await generate.mutateAsync(parsed.data));
    } catch (err) {
      const fe = fieldErrors(err);
      if (Object.keys(fe).length) setErrors(fe as Errors);
      setError(errorMessage(err));
    }
  };

  const examOptions = (catalog.data?.examinations ?? [])
    .filter((x) => x.isActive)
    .map((x) => ({ value: x.id, label: `${x.name} (${x.providerName})` }));

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Content"
        title="AI question generator"
        subtitle="Generate draft questions for a topic. Every draft is validated and stored for human review."
      />
      <Banner tone="warning" title="AI drafts must be reviewed before publishing">
        Generated questions are saved as drafts with source “AI generated”. Check the math, the
        answer key and the explanation, then submit them for review.
      </Banner>

      <FormSection title="What should we generate?">
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
        >
          <AcademicPicker
            value={academic}
            onChange={setAcademic}
            depth="topic"
            required={['topicId']}
            errors={{ topicId: errors.topicId }}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Select
              label="Difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              options={enumOptions(DIFFICULTIES, DIFFICULTY_LABELS)}
              error={errors.difficulty}
            />
            <Select
              label="Question type"
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value as QuestionType)}
              options={enumOptions(QUESTION_TYPES, QUESTION_TYPE_LABELS)}
              error={errors.questionType}
            />
            <TextField
              label="How many"
              type="number"
              min={1}
              max={10}
              step={1}
              value={count}
              onChange={(e) => setCount(e.target.value)}
              error={errors.count}
              hint="1–10 per request"
            />
            <Select
              label="Examination (optional)"
              value={examinationId}
              onChange={(e) => setExaminationId(e.target.value)}
              placeholder="Any / none"
              options={examOptions}
              error={errors.examinationId}
            />
          </div>
          <TextArea
            label="Extra instructions (optional)"
            rows={3}
            maxLength={1000}
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            error={errors.extraInstructions}
            hint="e.g. “Use a science passage paired with a data table” or “Include one student-produced response question”."
          />
          {error ? (
            <Banner tone="danger" onDismiss={() => setError(null)}>
              {error}
            </Banner>
          ) : null}
          <div>
            <Button type="submit" icon={Sparkles} loading={generate.isPending}>
              Generate drafts
            </Button>
          </div>
        </form>
      </FormSection>

      {result ? (
        <FormSection
          title="Results"
          actions={
            result.providerMode === 'mock' ? (
              <Badge tone="warning" icon={TriangleAlert}>
                Mock provider
              </Badge>
            ) : (
              <Badge tone="success">Live AI provider</Badge>
            )
          }
          description={
            result.providerMode === 'mock'
              ? 'No AI provider is configured, so these drafts come from the development mock and are placeholders.'
              : undefined
          }
        >
          <div className="flex flex-col gap-2">
            <h3 className="font-bold">
              {result.created.length} draft{result.created.length === 1 ? '' : 's'} created
            </h3>
            {result.created.length ? (
              <ul className="flex flex-col divide-y divide-border rounded-xl border border-border">
                {result.created.map((q) => (
                  <li key={q.id} className="flex flex-col gap-1.5 p-3">
                    <Link
                      href={`/admin/questions/${q.id}`}
                      className="font-semibold hover:text-primary hover:underline"
                    >
                      {plainText(q.stemPreview) || 'Untitled question'}
                    </Link>
                    <div className="flex flex-wrap gap-1.5">
                      <StatusBadge status={q.status} />
                      <Badge>{QUESTION_TYPE_LABELS[q.type]}</Badge>
                      <Badge>{DIFFICULTY_LABELS[q.difficulty]}</Badge>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted">No drafts passed validation.</p>
            )}
          </div>
          {result.rejected.length ? (
            <div className="flex flex-col gap-2">
              <h3 className="font-bold text-danger-ink">
                {result.rejected.length} rejected by validation
              </h3>
              <ul className="flex flex-col gap-2">
                {result.rejected.map((r) => (
                  <li key={r.index} className="rounded-xl bg-danger-soft p-3 text-sm">
                    <p className="font-bold">Item {r.index + 1}</p>
                    <ul className="list-disc pl-5 text-ink-secondary">
                      {r.errors.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </FormSection>
      ) : null}
    </Page>
  );
}
