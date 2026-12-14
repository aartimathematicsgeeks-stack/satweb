/**
 * Pure state helpers for the lesson sections/blocks editor. Blocks are kept in their API shape
 * (`LessonBlock`) wrapped with a local uid; drafts may be incomplete (empty strings) and are
 * validated with `lessonSectionsInputSchema` before saving.
 */
import type { AdminLessonSectionDto } from '@/shared/types';
import type { LessonSectionKind } from '@/shared/constants';
import {
  lessonSectionsInputSchema,
  type LessonBlock,
  type LessonSectionsInput,
} from '@/shared/validation';
import { uid } from './format';
import { insertAt, moveItem, removeAt, replaceAt } from './list-ops';

export type BlockType = LessonBlock['type'];
export type BlockOf<T extends BlockType> = Extract<LessonBlock, { type: T }>;

export interface EditorBlock {
  uid: string;
  block: LessonBlock;
}
export interface EditorSection {
  uid: string;
  id?: string;
  kind: LessonSectionKind;
  title: string;
  blocks: EditorBlock[];
}

export const BLOCK_TYPES: { type: BlockType; label: string; description: string }[] = [
  { type: 'heading', label: 'Heading', description: 'Short sub-heading' },
  { type: 'paragraph', label: 'Paragraph', description: 'Text with **bold**, *italic* and $math$' },
  { type: 'math', label: 'Math', description: 'Display equation (LaTeX)' },
  { type: 'image', label: 'Image', description: 'Picture with alt text and caption' },
  { type: 'callout', label: 'Callout', description: 'Tip, remember, warning or fun fact' },
  { type: 'list', label: 'List', description: 'Bulleted or numbered list' },
  { type: 'table', label: 'Table', description: 'Headers and rows' },
  { type: 'example', label: 'Worked example', description: 'Problem, steps and answer' },
  { type: 'reveal', label: 'Reveal', description: 'Prompt with a hidden answer' },
  { type: 'question', label: 'Question', description: 'Embed a question from the bank' },
  { type: 'divider', label: 'Divider', description: 'Horizontal rule' },
];

export const BLOCK_LABEL = Object.fromEntries(BLOCK_TYPES.map((b) => [b.type, b.label])) as Record<
  BlockType,
  string
>;

/** A fresh, empty block of the given type. */
export function createBlock(type: BlockType): LessonBlock {
  switch (type) {
    case 'heading':
      return { type, text: '' };
    case 'paragraph':
      return { type, text: '' };
    case 'math':
      return { type, latex: '' };
    case 'image':
      return { type, url: '', alt: '', caption: '' };
    case 'callout':
      return { type, variant: 'tip', text: '' };
    case 'list':
      return { type, ordered: false, items: [''] };
    case 'table':
      return { type, headers: ['', ''], rows: [['', '']] };
    case 'example':
      return { type, title: '', problem: '', steps: [''], answer: '' };
    case 'reveal':
      return { type, prompt: '', reveal: '' };
    case 'question':
      return { type, questionId: '' };
    case 'divider':
      return { type };
  }
}

export const wrapBlock = (block: LessonBlock): EditorBlock => ({ uid: uid('blk'), block });

export function createSection(kind: LessonSectionKind = 'CONCEPT', title = ''): EditorSection {
  return { uid: uid('sec'), kind, title, blocks: [wrapBlock(createBlock('paragraph'))] };
}

export function sectionsFromDto(sections: readonly AdminLessonSectionDto[]): EditorSection[] {
  return [...sections]
    .sort((a, b) => a.order - b.order)
    .map((s) => ({
      uid: uid('sec'),
      id: s.id,
      kind: s.kind,
      title: s.title,
      blocks: s.blocks.map(wrapBlock),
    }));
}

// ---------------------------------------------------------------------------- section ops
export const addSection = (
  sections: readonly EditorSection[],
  section: EditorSection,
  index = sections.length,
) => insertAt(sections, index, section);
export const removeSection = (sections: readonly EditorSection[], index: number) =>
  removeAt(sections, index);
export const moveSection = (sections: readonly EditorSection[], from: number, to: number) =>
  moveItem(sections, from, to);
export function updateSection(
  sections: readonly EditorSection[],
  index: number,
  patch: Partial<Omit<EditorSection, 'uid'>>,
): EditorSection[] {
  const s = sections[index];
  return s ? replaceAt(sections, index, { ...s, ...patch }) : [...sections];
}

// ---------------------------------------------------------------------------- block ops
function withBlocks(
  sections: readonly EditorSection[],
  si: number,
  fn: (blocks: EditorBlock[]) => EditorBlock[],
): EditorSection[] {
  const s = sections[si];
  return s ? replaceAt(sections, si, { ...s, blocks: fn(s.blocks) }) : [...sections];
}

/** Inserts a new block of `type` at `index` (default: end) in section `si`. */
export function addBlock(
  sections: readonly EditorSection[],
  si: number,
  type: BlockType,
  index?: number,
): EditorSection[] {
  return withBlocks(sections, si, (blocks) =>
    insertAt(blocks, index ?? blocks.length, wrapBlock(createBlock(type))),
  );
}
export function removeBlock(
  sections: readonly EditorSection[],
  si: number,
  bi: number,
): EditorSection[] {
  return withBlocks(sections, si, (blocks) => removeAt(blocks, bi));
}
export function moveBlock(
  sections: readonly EditorSection[],
  si: number,
  from: number,
  to: number,
): EditorSection[] {
  return withBlocks(sections, si, (blocks) => moveItem(blocks, from, to));
}
export function duplicateBlock(
  sections: readonly EditorSection[],
  si: number,
  bi: number,
): EditorSection[] {
  return withBlocks(sections, si, (blocks) => {
    const b = blocks[bi];
    return b ? insertAt(blocks, bi + 1, wrapBlock(structuredCloneBlock(b.block))) : blocks;
  });
}
export function updateBlock(
  sections: readonly EditorSection[],
  si: number,
  bi: number,
  block: LessonBlock,
): EditorSection[] {
  return withBlocks(sections, si, (blocks) => {
    const b = blocks[bi];
    return b ? replaceAt(blocks, bi, { ...b, block }) : blocks;
  });
}
/** Moves a block to the end of another section. */
export function moveBlockToSection(
  sections: readonly EditorSection[],
  si: number,
  bi: number,
  targetSi: number,
): EditorSection[] {
  const b = sections[si]?.blocks[bi];
  if (!b || si === targetSi || !sections[targetSi]) return [...sections];
  const removed = withBlocks(sections, si, (blocks) => removeAt(blocks, bi));
  return withBlocks(removed, targetSi, (blocks) => [...blocks, b]);
}

function structuredCloneBlock(b: LessonBlock): LessonBlock {
  return JSON.parse(JSON.stringify(b)) as LessonBlock;
}

// ---------------------------------------------------------------------------- payload & validation
/** Removes empty optional fields so drafts match the schema (e.g. image caption ''). */
function cleanBlock(b: LessonBlock): LessonBlock {
  switch (b.type) {
    case 'image': {
      const { caption, assetId, ...rest } = b;
      return {
        ...rest,
        ...(assetId ? { assetId } : {}),
        ...(caption?.trim() ? { caption: caption.trim() } : {}),
      };
    }
    case 'list': {
      // Drop blank items, but keep one so the validator can point at the empty list.
      const items = b.items.filter((i) => i.trim());
      return { ...b, items: items.length ? items : b.items };
    }
    case 'example': {
      const steps = b.steps.filter((s) => s.trim());
      return { ...b, steps: steps.length ? steps : b.steps };
    }
    default:
      return b;
  }
}

export function sectionsToPayload(sections: readonly EditorSection[]): LessonSectionsInput {
  return {
    sections: sections.map((s) => ({
      ...(s.id ? { id: s.id } : {}),
      kind: s.kind,
      title: s.title.trim(),
      blocks: s.blocks.map((b) => cleanBlock(b.block)),
    })),
  };
}

export interface SectionsValidation {
  ok: boolean;
  data: LessonSectionsInput | null;
  /** Problems keyed by section uid (section-level) or block uid. */
  byUid: Record<string, string[]>;
  problems: string[];
}

function friendlyBlockMessage(field: string | undefined, message: string): string {
  if (/uuid/i.test(message) && field === 'questionId') return 'Pick a question';
  if (/url/i.test(message)) return 'Upload or choose an image';
  if (/>=1 character|Too small/i.test(message)) return field ? `${field} is required` : 'Required';
  return field ? `${field}: ${message}` : message;
}

export function validateSections(sections: readonly EditorSection[]): SectionsValidation {
  const payload = sectionsToPayload(sections);
  const parsed = lessonSectionsInputSchema.safeParse(payload);
  if (parsed.success) return { ok: true, data: parsed.data, byUid: {}, problems: [] };
  const byUid: Record<string, string[]> = {};
  const problems: string[] = [];
  const push = (key: string, label: string, msg: string) => {
    const list = (byUid[key] ??= []);
    if (!list.includes(msg)) list.push(msg);
    const line = `${label}: ${msg}`;
    if (!problems.includes(line)) problems.push(line);
  };
  for (const issue of parsed.error.issues) {
    const [root, si, field, bi, blockField] = issue.path;
    if (root !== 'sections' || typeof si !== 'number') {
      push(
        '_root',
        'Lesson',
        /too small/i.test(issue.message) ? 'Add at least one section' : issue.message,
      );
      continue;
    }
    const sec = sections[si];
    if (!sec) continue;
    const secLabel = `Section ${si + 1}${sec.title.trim() ? ` “${sec.title.trim()}”` : ''}`;
    if (field === 'blocks' && typeof bi === 'number' && sec.blocks[bi]) {
      const b = sec.blocks[bi];
      push(
        b.uid,
        `${secLabel}, block ${bi + 1} (${BLOCK_LABEL[b.block.type]})`,
        friendlyBlockMessage(
          typeof blockField === 'string' ? blockField : undefined,
          issue.message,
        ),
      );
    } else if (field === 'blocks') {
      push(
        sec.uid,
        secLabel,
        /too small/i.test(issue.message) ? 'Add at least one block' : issue.message,
      );
    } else {
      push(sec.uid, secLabel, field === 'title' ? 'Title is required' : issue.message);
    }
  }
  return { ok: false, data: null, byUid, problems };
}

/** Short text summary of a block for collapsed views and outlines. */
export function blockSummary(b: LessonBlock): string {
  switch (b.type) {
    case 'heading':
    case 'paragraph':
    case 'callout':
      return b.text;
    case 'math':
      return b.latex;
    case 'image':
      return b.alt || b.url;
    case 'list':
      return b.items.join(' · ');
    case 'table':
      return b.headers.join(' | ');
    case 'example':
      return b.title;
    case 'reveal':
      return b.prompt;
    case 'question':
      return b.questionId ? `Question ${b.questionId.slice(0, 8)}…` : 'No question selected';
    case 'divider':
      return 'Divider';
  }
}
