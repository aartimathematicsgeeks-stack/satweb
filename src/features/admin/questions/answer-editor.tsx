'use client';

import { ArrowDown, ArrowUp, Check, ImagePlus, Plus, Trash2, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Banner, Button, Checkbox, Switch, TextField } from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { cn } from '@/lib/cn';
import { TagInput } from '../components/admin-ui';
import { ImagePickerDialog } from '../components/image-picker';
import { useResetOnHide } from '../hooks/use-editor-guards';
import { moveItem, removeAt, replaceAt } from '../lib/list-ops';
import {
  keyedOptions,
  liveConsistency,
  newBlank,
  newOption,
  type AnswerForm,
  type OptionForm,
  type QuestionFormValues,
  type Side,
} from '../lib/question-form';

export interface AnswerEditorProps {
  values: QuestionFormValues;
  onChange: (patch: Partial<QuestionFormValues>) => void;
  /** Validation messages from the last save attempt. */
  optionsError?: string;
  answerError?: string;
}

const MAX_OPTIONS = 12;
const hasMarkup = (s: string) => /[$*]/.test(s);

/** Options + answer key editor for all six question types. */
export function AnswerEditor({ values, onChange, optionsError, answerError }: AnswerEditorProps) {
  const setAnswer = (patch: Partial<AnswerForm>) =>
    onChange({ answer: { ...values.answer, ...patch } });
  const problems = liveConsistency(values);
  return (
    <div className="flex flex-col gap-4">
      {values.type === 'SINGLE_CHOICE' || values.type === 'MULTIPLE_SELECT' ? (
        <ChoiceEditor values={values} onChange={onChange} setAnswer={setAnswer} />
      ) : null}
      {values.type === 'MATCH' ? (
        <MatchEditor values={values} onChange={onChange} setAnswer={setAnswer} />
      ) : null}
      {values.type === 'TRUE_FALSE' ? (
        <TrueFalseEditor
          value={values.answer.trueFalse}
          onChange={(trueFalse) => setAnswer({ trueFalse })}
        />
      ) : null}
      {values.type === 'FILL_BLANK' ? (
        <FillBlankEditor answer={values.answer} setAnswer={setAnswer} />
      ) : null}
      {values.type === 'NUMERIC' ? (
        <NumericEditor answer={values.answer} setAnswer={setAnswer} />
      ) : null}
      {optionsError ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          Options: {optionsError}
        </p>
      ) : null}
      {answerError ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          Answer key: {answerError}
        </p>
      ) : null}
      {problems.length ? (
        <Banner tone="warning" title="Answer key doesn’t match the options yet">
          <ul className="list-disc pl-5">
            {problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Banner>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------- option row
function OptionRow({
  option,
  optionKey,
  onChange,
  onRemove,
  onMove,
  canUp,
  canDown,
  canRemove,
  marker,
}: {
  option: OptionForm;
  optionKey: string;
  onChange: (o: OptionForm) => void;
  onRemove: () => void;
  onMove: (dir: -1 | 1) => void;
  canUp: boolean;
  canDown: boolean;
  canRemove: boolean;
  marker?: ReactNode;
}) {
  const [picking, setPicking] = useState(false);
  useResetOnHide(() => setPicking(false));
  const inputId = `opt-${option.uid}`;
  return (
    <li className="flex items-start gap-2 rounded-xl border border-border bg-surface p-2.5">
      {marker}
      <span
        className="mt-2 flex size-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-border-strong text-xs font-bold text-ink-secondary"
        aria-hidden
      >
        {optionKey}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <label htmlFor={inputId} className="sr-only">
          Option {optionKey} text
        </label>
        <input
          id={inputId}
          value={option.label}
          maxLength={1000}
          placeholder={`Option ${optionKey}`}
          onChange={(e) => onChange({ ...option, label: e.target.value })}
          className="h-10 w-full rounded-lg border-[1.5px] border-border px-3 text-sm focus:border-primary focus:outline-none"
        />
        {hasMarkup(option.label) ? (
          <RichText
            text={option.label}
            variant="small"
            className="rounded-lg bg-surface-muted px-3 py-1.5"
          />
        ) : null}
        {option.imageUrl ? (
          <div className="flex items-center gap-2">
            {}
            <img
              src={option.imageUrl}
              alt={`Option ${optionKey}`}
              className="h-16 w-auto max-w-40 rounded-lg bg-surface-muted object-contain"
            />
            <Button
              size="sm"
              variant="ghost"
              icon={X}
              onClick={() => onChange({ ...option, imageUrl: null })}
            >
              Remove image
            </Button>
          </div>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center">
        {!option.imageUrl ? (
          <IconAction
            label={`Add image to option ${optionKey}`}
            icon={ImagePlus}
            onClick={() => setPicking(true)}
          />
        ) : null}
        <IconAction
          label={`Move option ${optionKey} up`}
          icon={ArrowUp}
          disabled={!canUp}
          onClick={() => onMove(-1)}
        />
        <IconAction
          label={`Move option ${optionKey} down`}
          icon={ArrowDown}
          disabled={!canDown}
          onClick={() => onMove(1)}
        />
        <IconAction
          label={`Remove option ${optionKey}`}
          icon={Trash2}
          disabled={!canRemove}
          onClick={onRemove}
          danger
        />
      </div>
      <ImagePickerDialog
        open={picking}
        onClose={() => setPicking(false)}
        title={`Image for option ${optionKey}`}
        onPick={(img) => onChange({ ...option, imageUrl: img.url })}
      />
    </li>
  );
}

export function IconAction({
  label,
  icon: Icon,
  onClick,
  disabled,
  danger,
}: {
  label: string;
  icon: typeof Plus;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-muted disabled:cursor-default disabled:opacity-30',
        danger ? 'hover:text-danger' : 'hover:text-ink',
      )}
    >
      <Icon className="size-4" aria-hidden />
    </button>
  );
}

// ---------------------------------------------------------------------------- single / multiple
function ChoiceEditor({
  values,
  onChange,
  setAnswer,
}: {
  values: QuestionFormValues;
  onChange: AnswerEditorProps['onChange'];
  setAnswer: (p: Partial<AnswerForm>) => void;
}) {
  const multi = values.type === 'MULTIPLE_SELECT';
  const keyed = keyedOptions(values.options, values.type);
  const { answer } = values;
  const setOptions = (options: OptionForm[], answerPatch: Partial<AnswerForm> = {}) =>
    onChange({ options, answer: { ...answer, ...answerPatch } });
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted">
        {multi ? 'Tick every correct option.' : 'Choose the one correct option.'} Option letters
        follow the order shown.
      </p>
      <ul
        className="flex flex-col gap-2"
        role={multi ? 'group' : 'radiogroup'}
        aria-label="Options and correct answer"
      >
        {keyed.map((o, i) => {
          const correct = multi ? answer.multiple.includes(o.uid) : answer.single === o.uid;
          return (
            <OptionRow
              key={o.uid}
              option={o}
              optionKey={o.key}
              canUp={i > 0}
              canDown={i < keyed.length - 1}
              canRemove={values.options.length > 2}
              onChange={(next) => setOptions(replaceAt(values.options, i, next))}
              onMove={(dir) => setOptions(moveItem(values.options, i, i + dir))}
              onRemove={() =>
                setOptions(removeAt(values.options, i), {
                  single: answer.single === o.uid ? null : answer.single,
                  multiple: answer.multiple.filter((u) => u !== o.uid),
                })
              }
              marker={
                <label
                  className="mt-2 flex shrink-0 cursor-pointer items-center"
                  title={correct ? 'Correct answer' : 'Mark as correct'}
                >
                  <input
                    type={multi ? 'checkbox' : 'radio'}
                    name={multi ? undefined : 'correct-option'}
                    checked={correct}
                    onChange={() =>
                      multi
                        ? setAnswer({
                            multiple: correct
                              ? answer.multiple.filter((u) => u !== o.uid)
                              : [...answer.multiple, o.uid],
                          })
                        : setAnswer({ single: o.uid })
                    }
                    className="peer sr-only"
                    aria-label={`Option ${o.key} is correct`}
                  />
                  <span
                    className={cn(
                      'flex size-7 items-center justify-center border-2 transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-primary-border',
                      multi ? 'rounded-md' : 'rounded-full',
                      correct
                        ? 'border-success bg-success text-white'
                        : 'border-border-strong text-transparent hover:border-success',
                    )}
                  >
                    <Check className="size-4" aria-hidden />
                  </span>
                </label>
              }
            />
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          size="sm"
          variant="secondary"
          icon={Plus}
          disabled={values.options.length >= MAX_OPTIONS}
          onClick={() => setOptions([...values.options, newOption()])}
        >
          Add option
        </Button>
        {multi ? (
          <div className="min-w-72">
            <Switch
              label="Partial credit"
              description="Partly correct selections earn proportional marks"
              checked={answer.partialCredit}
              onChange={(partialCredit) => setAnswer({ partialCredit })}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------- match
function MatchEditor({
  values,
  onChange,
  setAnswer,
}: {
  values: QuestionFormValues;
  onChange: AnswerEditorProps['onChange'];
  setAnswer: (p: Partial<AnswerForm>) => void;
}) {
  const keyed = keyedOptions(values.options, 'MATCH');
  const left = keyed.filter((o) => o.side === 'LEFT');
  const right = keyed.filter((o) => o.side === 'RIGHT');
  const { pairs } = values.answer;

  const rebuild = (l: OptionForm[], r: OptionForm[], nextPairs = pairs) => {
    const options = [
      ...l.map((o) => ({ ...o, side: 'LEFT' as Side })),
      ...r.map((o) => ({ ...o, side: 'RIGHT' as Side })),
    ];
    const valid = new Set(options.map((o) => o.uid));
    const cleaned: Record<string, string> = {};
    for (const [lu, ru] of Object.entries(nextPairs))
      if (valid.has(lu) && valid.has(ru)) cleaned[lu] = ru;
    onChange({ options, answer: { ...values.answer, pairs: cleaned } });
  };
  const strip = (list: typeof keyed): OptionForm[] =>
    list.map((o) => ({ uid: o.uid, label: o.label, imageUrl: o.imageUrl, side: o.side }));

  const column = (side: Side, list: typeof keyed) => {
    const other = side === 'LEFT' ? strip(right) : strip(left);
    const mine = strip(list);
    const commit = (next: OptionForm[]) =>
      side === 'LEFT' ? rebuild(next, other) : rebuild(other, next);
    return (
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-bold text-ink-secondary">
          {side === 'LEFT' ? 'Left column (prompts)' : 'Right column (matches)'}
        </h3>
        <ul
          className="flex flex-col gap-2"
          aria-label={side === 'LEFT' ? 'Left items' : 'Right items'}
        >
          {list.map((o, i) => (
            <OptionRow
              key={o.uid}
              option={o}
              optionKey={o.key}
              canUp={i > 0}
              canDown={i < list.length - 1}
              canRemove={list.length > 2}
              onChange={(next) => commit(replaceAt(mine, i, { ...next, side }))}
              onMove={(dir) => commit(moveItem(mine, i, i + dir))}
              onRemove={() => commit(removeAt(mine, i))}
            />
          ))}
        </ul>
        <Button
          size="sm"
          variant="secondary"
          icon={Plus}
          className="self-start"
          disabled={values.options.length >= MAX_OPTIONS}
          onClick={() => commit([...mine, newOption(side)])}
        >
          Add {side === 'LEFT' ? 'left' : 'right'} item
        </Button>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        {column('LEFT', left)}
        {column('RIGHT', right)}
      </div>
      <fieldset className="flex flex-col gap-2 rounded-xl bg-surface-muted p-4">
        <legend className="sr-only">Correct pairs</legend>
        <h3 className="text-sm font-bold text-ink-secondary">Correct pairs</h3>
        {left.map((l) => (
          <div key={l.uid} className="flex flex-wrap items-center gap-2 text-sm">
            <span className="flex min-w-0 flex-1 items-center gap-2">
              <span className="font-bold">{l.key}</span>
              <RichText
                as="span"
                text={l.label || '(empty)'}
                variant="small"
                className="truncate"
              />
            </span>
            <label htmlFor={`pair-${l.uid}`} className="sr-only">
              Match for {l.key}
            </label>
            <select
              id={`pair-${l.uid}`}
              value={pairs[l.uid] ?? ''}
              onChange={(e) =>
                setAnswer({
                  pairs: e.target.value
                    ? { ...pairs, [l.uid]: e.target.value }
                    : Object.fromEntries(Object.entries(pairs).filter(([k]) => k !== l.uid)),
                })
              }
              className="h-10 min-w-48 cursor-pointer rounded-lg border-[1.5px] border-border bg-surface px-3 focus:border-primary focus:outline-none"
            >
              <option value="">Choose a match…</option>
              {right.map((r) => (
                <option key={r.uid} value={r.uid}>
                  {r.key}: {r.label || '(empty)'}
                </option>
              ))}
            </select>
          </div>
        ))}
      </fieldset>
    </div>
  );
}

// ---------------------------------------------------------------------------- true/false, fill blank, numeric
function TrueFalseEditor({
  value,
  onChange,
}: {
  value: boolean | null;
  onChange: (v: boolean) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm text-muted">The statement in the question is…</legend>
      <div className="grid max-w-md grid-cols-2 gap-3">
        {[true, false].map((v) => (
          <label
            key={String(v)}
            className={cn(
              'flex h-14 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 font-bold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary-border',
              value === v
                ? 'border-success bg-success-soft text-success-ink'
                : 'border-border hover:border-border-strong',
            )}
          >
            <input
              type="radio"
              name="true-false"
              className="sr-only"
              checked={value === v}
              onChange={() => onChange(v)}
            />
            {value === v ? <Check className="size-5" aria-hidden /> : null}
            {v ? 'True' : 'False'}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function FillBlankEditor({
  answer,
  setAnswer,
}: {
  answer: AnswerForm;
  setAnswer: (p: Partial<AnswerForm>) => void;
}) {
  const blanks = answer.blanks;
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted">
        Students see one answer box per blank, in this order. Mark the gaps in the question text
        (for example with ____). Add every spelling you accept.
      </p>
      <ol className="flex flex-col gap-3">
        {blanks.map((b, i) => (
          <li key={b.uid} className="flex flex-col gap-2 rounded-xl border border-border p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">Blank {i + 1}</span>
              <IconAction
                label={`Remove blank ${i + 1}`}
                icon={Trash2}
                danger
                disabled={blanks.length <= 1}
                onClick={() => setAnswer({ blanks: removeAt(blanks, i) })}
              />
            </div>
            <TagInput
              label="Accepted answers"
              value={b.accepted}
              max={30}
              placeholder="Type an answer and press Enter"
              onChange={(accepted) =>
                setAnswer({ blanks: replaceAt(blanks, i, { ...b, accepted }) })
              }
            />
            <Checkbox
              label="Case sensitive"
              checked={b.caseSensitive}
              onChange={(caseSensitive) =>
                setAnswer({ blanks: replaceAt(blanks, i, { ...b, caseSensitive }) })
              }
            />
          </li>
        ))}
      </ol>
      <Button
        size="sm"
        variant="secondary"
        icon={Plus}
        className="self-start"
        disabled={blanks.length >= 10}
        onClick={() => setAnswer({ blanks: [...blanks, newBlank()] })}
      >
        Add blank
      </Button>
    </div>
  );
}

function NumericEditor({
  answer,
  setAnswer,
}: {
  answer: AnswerForm;
  setAnswer: (p: Partial<AnswerForm>) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <TextField
        label="Correct value"
        required
        inputMode="decimal"
        value={answer.numericValue}
        onChange={(e) => setAnswer({ numericValue: e.target.value })}
        placeholder="e.g. 42 or 3.5"
      />
      <TextField
        label="Tolerance (±)"
        inputMode="decimal"
        value={answer.numericTolerance}
        onChange={(e) => setAnswer({ numericTolerance: e.target.value })}
        hint="0 = exact answer"
      />
      <TextField
        label="Unit"
        value={answer.numericUnit}
        maxLength={20}
        onChange={(e) => setAnswer({ numericUnit: e.target.value })}
        placeholder="e.g. cm"
        hint="Shown to students next to the box"
      />
    </div>
  );
}
