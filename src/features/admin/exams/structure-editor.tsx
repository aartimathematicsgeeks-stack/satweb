'use client';

import { ArrowDown, ArrowUp, Plus, Search, Trash2 } from 'lucide-react';
import { useId, useState } from 'react';
import {
  DIFFICULTIES,
  QUESTION_TYPES,
  QUESTION_TYPE_LABELS,
  type Difficulty,
  type QuestionType,
} from '@/shared/constants';
import { Badge, Button, Segmented, Select, TextArea, TextField } from '@/components/ui';
import { plainText } from '@/features/content/rich-text';
import { cn } from '@/lib/cn';
import { QuestionPickerDialog } from '../components/question-picker';
import { useAcademicOptions, useCatalog } from '../hooks/use-academics';
import { useQuestion } from '../hooks/use-content';
import { useResetOnHide } from '../hooks/use-editor-guards';
import { DIFFICULTY_LABELS, enumOptions } from '../lib/format';
import {
  describeRule,
  newRule,
  newSection,
  structureTotals,
  withPassageCount,
  type RuleForm,
  type SectionForm,
} from '../lib/exam-structure';
import { insertAt, moveItem, removeAt, replaceAt } from '../lib/list-ops';
import { MiniIcon } from '../lessons/string-list-editor';

const difficultyOptions = enumOptions(DIFFICULTIES, DIFFICULTY_LABELS);
const typeOptions = enumOptions(QUESTION_TYPES, QUESTION_TYPE_LABELS);
const toNum = (v: string): number | null =>
  v.trim() === '' || !Number.isFinite(Number(v)) ? null : Number(v);

export interface StructureEditorProps {
  sections: SectionForm[];
  onChange: (s: SectionForm[]) => void;
  gradeId: string;
  /** Problems keyed by section uid or rule uid. */
  problems: Record<string, string[]>;
}

export function StructureEditor({ sections, onChange, gradeId, problems }: StructureEditorProps) {
  const totals = structureTotals(sections);
  const catalog = useCatalog();
  const subjects = (catalog.data?.subjects ?? [])
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((s) => ({ value: s.id, label: s.name }));
  const setSection = (i: number, patch: Partial<SectionForm>) =>
    onChange(replaceAt(sections, i, { ...sections[i], ...patch }));
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2 text-sm" aria-live="polite">
        <Badge tone="primary">{totals.questions} questions</Badge>
        <Badge tone="primary">{totals.marks} marks</Badge>
        <Badge>
          {sections.length} {sections.length === 1 ? 'section' : 'sections'}
        </Badge>
        {totals.negative ? <Badge tone="warning">Negative marking</Badge> : null}
      </div>
      {sections.map((s, si) => (
        <section
          key={s.uid}
          aria-label={`Section ${si + 1}`}
          className={cn(
            'flex flex-col gap-4 rounded-card border bg-surface p-4 shadow-card sm:p-5',
            problems[s.uid] ? 'border-danger' : 'border-border',
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-bold">
              <span className="flex size-7 items-center justify-center rounded-full bg-primary-soft text-sm text-primary">
                {si + 1}
              </span>
              {s.title.trim() || 'Untitled section'}
            </h3>
            <div className="flex">
              <MiniIcon
                icon={ArrowUp}
                label={`Move section ${si + 1} up`}
                disabled={si === 0}
                onClick={() => onChange(moveItem(sections, si, si - 1))}
              />
              <MiniIcon
                icon={ArrowDown}
                label={`Move section ${si + 1} down`}
                disabled={si === sections.length - 1}
                onClick={() => onChange(moveItem(sections, si, si + 1))}
              />
              <MiniIcon
                icon={Trash2}
                label={`Remove section ${si + 1}`}
                danger
                disabled={sections.length <= 1}
                onClick={() => onChange(removeAt(sections, si))}
              />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              label="Section title"
              required
              maxLength={120}
              value={s.title}
              onChange={(e) => setSection(si, { title: e.target.value })}
            />
            <Select
              label="Subject"
              placeholder="Any subject"
              options={subjects}
              value={s.subjectId ?? ''}
              onChange={(e) =>
                setSection(si, {
                  subjectId: e.target.value || null,
                  rules: s.rules.map((r) => ({ ...r, chapterId: null, topicId: null })),
                })
              }
              hint="Narrows chapter choices for rules"
            />
          </div>
          <TextArea
            label="Section instructions"
            rows={2}
            maxLength={2000}
            value={s.instructions}
            onChange={(e) => setSection(si, { instructions: e.target.value })}
          />
          {problems[s.uid]?.map((p) => (
            <p key={p} role="alert" className="text-sm font-semibold text-danger-ink">
              {p}
            </p>
          ))}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-bold text-ink-secondary">Rules</h4>
            {s.rules.map((r, ri) => (
              <RuleEditor
                key={r.uid}
                rule={r}
                index={ri}
                count={s.rules.length}
                gradeId={gradeId}
                subjectId={s.subjectId}
                problems={problems[r.uid]}
                onChange={(nr) => setSection(si, { rules: replaceAt(s.rules, ri, nr) })}
                onMove={(to) => setSection(si, { rules: moveItem(s.rules, ri, to) })}
                onRemove={() => setSection(si, { rules: removeAt(s.rules, ri) })}
                onDuplicate={() =>
                  setSection(si, {
                    rules: insertAt(s.rules, ri + 1, newRule({ ...r, id: undefined })),
                  })
                }
              />
            ))}
            {s.rules.length < 50 ? (
              <Button
                size="sm"
                variant="ghost"
                icon={Plus}
                className="self-start"
                onClick={() => setSection(si, { rules: [...s.rules, newRule()] })}
              >
                Add rule
              </Button>
            ) : null}
          </div>
        </section>
      ))}
      {sections.length < 10 ? (
        <Button
          variant="secondary"
          icon={Plus}
          className="self-start"
          onClick={() => onChange([...sections, newSection(`Section ${sections.length + 1}`)])}
        >
          Add section
        </Button>
      ) : null}
    </div>
  );
}

function RuleEditor({
  rule,
  index,
  count,
  gradeId,
  subjectId,
  problems,
  onChange,
  onMove,
  onRemove,
  onDuplicate,
}: {
  rule: RuleForm;
  index: number;
  count: number;
  gradeId: string;
  subjectId: string | null;
  problems?: string[];
  onChange: (r: RuleForm) => void;
  onMove: (to: number) => void;
  onRemove: () => void;
  onDuplicate: () => void;
}) {
  const [picker, setPicker] = useState(false);
  useResetOnHide(() => setPicker(false));
  const id = useId();
  const chapters = useAcademicOptions(
    'chapters',
    { gradeId: gradeId || undefined, subjectId: subjectId ?? undefined },
    !!gradeId,
  );
  const topics = useAcademicOptions(
    'topics',
    { chapterId: rule.chapterId ?? undefined },
    !!rule.chapterId,
  );
  const fixed = useQuestion(rule.questionId ?? undefined);
  const [fixedMode, setFixedMode] = useState(rule.questionId !== null);
  const mode: 'pool' | 'fixed' = fixedMode || rule.questionId !== null ? 'fixed' : 'pool';
  const set = (patch: Partial<RuleForm>) => onChange({ ...rule, ...patch });
  const description = describeRule(rule, {
    chapter: (cid) => chapters.items.find((c) => c.id === cid)?.title,
    topic: (tid) => topics.items.find((t) => t.id === tid)?.title,
  });
  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-field border p-3',
        problems ? 'border-danger bg-danger-soft/20' : 'border-border bg-background/60',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold tracking-widest text-muted uppercase">
            Rule {index + 1}
          </span>
          <Segmented
            label={`Rule ${index + 1} source`}
            value={mode}
            options={[
              { value: 'pool', label: 'From pool' },
              { value: 'fixed', label: 'Fixed question' },
            ]}
            onChange={(m) => {
              if (m === 'fixed') {
                setFixedMode(true);
                setPicker(true);
              } else {
                setFixedMode(false);
                set({ questionId: null });
              }
            }}
          />
        </div>
        <div className="flex">
          <MiniIcon
            icon={ArrowUp}
            label={`Move rule ${index + 1} up`}
            disabled={index === 0}
            onClick={() => onMove(index - 1)}
          />
          <MiniIcon
            icon={ArrowDown}
            label={`Move rule ${index + 1} down`}
            disabled={index === count - 1}
            onClick={() => onMove(index + 1)}
          />
          <MiniIcon icon={Plus} label={`Duplicate rule ${index + 1}`} onClick={onDuplicate} />
          <MiniIcon
            icon={Trash2}
            label={`Remove rule ${index + 1}`}
            danger
            disabled={count <= 1}
            onClick={onRemove}
          />
        </div>
      </div>
      {mode === 'fixed' ? (
        <div className="flex flex-wrap items-center gap-3 rounded-lg bg-surface p-2">
          <p className="min-w-0 flex-1 text-sm">
            {rule.questionId ? (
              fixed.data ? (
                plainText(fixed.data.current.stem).slice(0, 160)
              ) : fixed.isLoading ? (
                'Loading question…'
              ) : (
                `Question ${rule.questionId.slice(0, 8)}…`
              )
            ) : (
              <span className="text-warning-ink">
                No question chosen yet. Until you choose one, this rule draws from the pool.
              </span>
            )}
          </p>
          <Button size="sm" variant="secondary" icon={Search} onClick={() => setPicker(true)}>
            {rule.questionId ? 'Change' : 'Choose question'}
          </Button>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select
            label="Chapter"
            placeholder={!gradeId ? 'Choose a grade first' : 'Any chapter'}
            disabled={!gradeId}
            options={chapters.items.map((c) => ({ value: c.id, label: c.title }))}
            value={rule.chapterId ?? ''}
            onChange={(e) => set({ chapterId: e.target.value || null, topicId: null })}
          />
          <Select
            label="Topic"
            placeholder="Any topic"
            disabled={!rule.chapterId}
            options={topics.items.map((t) => ({ value: t.id, label: t.title }))}
            value={rule.topicId ?? ''}
            onChange={(e) => set({ topicId: e.target.value || null })}
          />
          <Select
            label="Difficulty"
            placeholder="Any difficulty"
            options={difficultyOptions}
            value={rule.difficulty ?? ''}
            onChange={(e) => set({ difficulty: (e.target.value || null) as Difficulty | null })}
          />
          <Select
            label="Question type"
            placeholder="Any type"
            options={typeOptions}
            value={rule.questionType ?? ''}
            onChange={(e) => set({ questionType: (e.target.value || null) as QuestionType | null })}
          />
          <TextField
            label="Passage sets"
            type="number"
            min={1}
            max={10}
            hint="Draw whole reading passages"
            value={(rule.passageSets ?? '').toString()}
            onChange={(e) => {
              const passageSets = toNum(e.target.value);
              set(withPassageCount({ ...rule, passageSets }));
            }}
          />
          <TextField
            label="Questions per passage"
            type="number"
            min={1}
            max={20}
            value={(rule.questionsPerPassage ?? '').toString()}
            onChange={(e) => {
              const questionsPerPassage = toNum(e.target.value);
              set(withPassageCount({ ...rule, questionsPerPassage }));
            }}
          />
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-3">
        <TextField
          id={`${id}-count`}
          label="Questions"
          type="number"
          min={1}
          max={200}
          disabled={mode === 'fixed' || (!!rule.passageSets && !!rule.questionsPerPassage)}
          value={mode === 'fixed' ? '1' : (rule.count ?? '').toString()}
          onChange={(e) => set({ count: toNum(e.target.value) })}
        />
        <TextField
          label="Marks each"
          type="number"
          min={0}
          max={100}
          step="0.25"
          value={(rule.marksPerQuestion ?? '').toString()}
          onChange={(e) => set({ marksPerQuestion: toNum(e.target.value) })}
        />
        <TextField
          label="Negative marks (wrong)"
          type="number"
          min={0}
          max={100}
          step="0.25"
          value={(rule.negativeMarksPerQuestion ?? '').toString()}
          onChange={(e) => set({ negativeMarksPerQuestion: toNum(e.target.value) })}
        />
      </div>
      <p className="text-sm text-ink-secondary">{description}</p>
      {problems?.map((p) => (
        <p key={p} role="alert" className="text-sm font-semibold text-danger-ink">
          {p}
        </p>
      ))}
      <QuestionPickerDialog
        open={picker}
        title="Pin a question"
        onClose={() => setPicker(false)}
        onPick={(q) => set({ questionId: q.id, count: 1 })}
      />
    </div>
  );
}
