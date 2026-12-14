import { describe, expect, it } from 'vitest';
import {
  BLOCK_TYPES,
  addBlock,
  addSection,
  createBlock,
  createSection,
  duplicateBlock,
  moveBlock,
  moveBlockToSection,
  moveSection,
  removeBlock,
  sectionsFromDto,
  sectionsToPayload,
  updateBlock,
  validateSections,
  wrapBlock,
  type EditorSection,
} from '../lib/lesson-editor';

const QID = '2b1f8a43-6c7e-4d3a-9f51-0c2e7d9a1b44';

function section(title: string, texts: string[]): EditorSection {
  const s = createSection('CONCEPT', title);
  return { ...s, blocks: texts.map((t) => wrapBlock({ type: 'paragraph', text: t })) };
}
const texts = (s: EditorSection) =>
  s.blocks.map((b) => (b.block.type === 'paragraph' ? b.block.text : b.block.type));

describe('lesson block editor operations', () => {
  it('creates an empty block for every block type', () => {
    for (const { type } of BLOCK_TYPES) expect(createBlock(type).type).toBe(type);
    expect(BLOCK_TYPES).toHaveLength(11);
  });

  it('adds a block at the end by default and at a given index', () => {
    let s = [section('A', ['one', 'two'])];
    s = addBlock(s, 0, 'math');
    expect(texts(s[0])).toEqual(['one', 'two', 'math']);
    s = addBlock(s, 0, 'divider', 1);
    expect(texts(s[0])).toEqual(['one', 'divider', 'two', 'math']);
  });

  it('moves, removes and duplicates blocks without mutating the input', () => {
    const original = [section('A', ['a', 'b', 'c'])];
    const moved = moveBlock(original, 0, 0, 2);
    expect(texts(moved[0])).toEqual(['b', 'c', 'a']);
    expect(texts(original[0])).toEqual(['a', 'b', 'c']);
    expect(texts(moveBlock(original, 0, 2, 0)[0])).toEqual(['c', 'a', 'b']);
    expect(texts(removeBlock(original, 0, 1)[0])).toEqual(['a', 'c']);
    const dup = duplicateBlock(original, 0, 0);
    expect(texts(dup[0])).toEqual(['a', 'a', 'b', 'c']);
    expect(dup[0].blocks[0].uid).not.toBe(dup[0].blocks[1].uid);
  });

  it('moves sections and blocks between sections', () => {
    const s = [section('A', ['a1', 'a2']), section('B', ['b1'])];
    expect(moveSection(s, 1, 0).map((x) => x.title)).toEqual(['B', 'A']);
    const moved = moveBlockToSection(s, 0, 0, 1);
    expect(texts(moved[0])).toEqual(['a2']);
    expect(texts(moved[1])).toEqual(['b1', 'a1']);
    expect(addSection(s, createSection('SUMMARY', 'C')).map((x) => x.title)).toEqual([
      'A',
      'B',
      'C',
    ]);
  });

  it('updates a block in place', () => {
    const s = updateBlock([section('A', ['x'])], 0, 0, { type: 'heading', text: 'Hello' });
    expect(s[0].blocks[0].block).toEqual({ type: 'heading', text: 'Hello' });
  });
});

describe('validateSections', () => {
  it('passes a valid lesson and cleans optional fields', () => {
    const s = createSection('INTRODUCTION', 'Intro');
    s.blocks = [
      wrapBlock({ type: 'paragraph', text: 'Fractions are parts of a whole.' }),
      wrapBlock({
        type: 'image',
        url: 'https://cdn.example.com/a.png',
        alt: 'A pizza',
        caption: '',
      }),
      wrapBlock({ type: 'list', ordered: true, items: ['one', ''] }),
      wrapBlock({ type: 'question', questionId: QID }),
      wrapBlock({ type: 'divider' }),
    ];
    const v = validateSections([s]);
    expect(v.ok).toBe(true);
    const blocks = v.data?.sections[0]?.blocks ?? [];
    expect(blocks[1]).toEqual({
      type: 'image',
      url: 'https://cdn.example.com/a.png',
      alt: 'A pizza',
    });
    expect(blocks[2]).toEqual({ type: 'list', ordered: true, items: ['one'] });
    expect(sectionsToPayload([s]).sections[0]?.title).toBe('Intro');
  });

  it('reports problems keyed by block and section uid', () => {
    const s = createSection('CONCEPT', '');
    s.blocks = [
      wrapBlock({ type: 'paragraph', text: 'ok' }),
      wrapBlock({ type: 'question', questionId: '' }),
      wrapBlock({ type: 'math', latex: '' }),
    ];
    const v = validateSections([s]);
    expect(v.ok).toBe(false);
    expect(v.byUid[s.uid]).toBeDefined();
    expect(v.byUid[s.blocks[1].uid]).toEqual(['Pick a question']);
    expect(v.byUid[s.blocks[2].uid]).toBeDefined();
    expect(v.byUid[s.blocks[0].uid]).toBeUndefined();
    expect(v.problems.length).toBeGreaterThanOrEqual(3);
  });

  it('round-trips sections from the API sorted by order', () => {
    const s = sectionsFromDto([
      { id: 's2', kind: 'SUMMARY', title: 'Two', order: 2, blocks: [{ type: 'divider' }] },
      {
        id: 's1',
        kind: 'INTRODUCTION',
        title: 'One',
        order: 1,
        blocks: [{ type: 'heading', text: 'Hi' }],
      },
    ]);
    expect(s.map((x) => x.id)).toEqual(['s1', 's2']);
    expect(sectionsToPayload(s).sections[0]).toEqual({
      id: 's1',
      kind: 'INTRODUCTION',
      title: 'One',
      blocks: [{ type: 'heading', text: 'Hi' }],
    });
  });
});
