import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { CatalogResponse } from '@/shared/types';
import { ChildForm } from '../child-form';
import { childFormDefaults, examinationsFor, pruneSelections } from '../child-form-logic';

const uid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const GB = uid(1);
const US = uid(2);
const GCSE = uid(11);
const IGCSE = uid(12);
const CC = uid(13);
const G3 = uid(23);
const G5 = uid(25);
const P_GB = uid(31);
const P_INTL = uid(32);
const P_US = uid(33);
const E_GB_MATH = uid(41);
const E_INTL = uid(42);
const E_US = uid(43);

const catalog: CatalogResponse = {
  countries: [
    {
      id: GB,
      code: 'GB',
      name: 'United Kingdom',
      currency: 'GBP',
      defaultLocale: 'en-GB',
      gradeLabel: 'Year',
      isActive: true,
    },
    {
      id: US,
      code: 'US',
      name: 'United States',
      currency: 'USD',
      defaultLocale: 'en-US',
      gradeLabel: 'Grade',
      isActive: true,
    },
  ],
  curricula: [
    { id: GCSE, countryId: GB, code: 'GCSE', name: 'GCSE', description: null, isActive: true },
    { id: IGCSE, countryId: GB, code: 'IGCSE', name: 'IGCSE', description: null, isActive: true },
    { id: CC, countryId: US, code: 'CC', name: 'Common Core', description: null, isActive: true },
  ],
  providers: [
    {
      id: P_GB,
      countryId: GB,
      code: 'PGB',
      name: 'UK Contest Board',
      website: null,
      description: null,
      isActive: true,
    },
    {
      id: P_INTL,
      countryId: null,
      code: 'PINTL',
      name: 'Global Contests',
      website: null,
      description: null,
      isActive: true,
    },
    {
      id: P_US,
      countryId: US,
      code: 'PUS',
      name: 'US Math League',
      website: null,
      description: null,
      isActive: true,
    },
  ],
  examinations: [
    {
      id: E_GB_MATH,
      providerId: P_GB,
      providerName: 'UK Contest Board',
      subjectId: null,
      code: 'JMC',
      name: 'Junior Math Challenge',
      description: null,
      gradeIds: [G3],
      isActive: true,
    },
    {
      id: E_INTL,
      providerId: P_INTL,
      providerName: 'Global Contests',
      subjectId: null,
      code: 'GSC',
      name: 'Global Science Contest',
      description: null,
      gradeIds: [G3, G5],
      isActive: true,
    },
    {
      id: E_US,
      providerId: P_US,
      providerName: 'US Math League',
      subjectId: null,
      code: 'USML',
      name: 'US Math League Contest',
      description: null,
      gradeIds: [G3],
      isActive: true,
    },
  ],
  grades: [
    { id: G3, level: 3, name: 'Grade 3', isActive: true },
    { id: G5, level: 5, name: 'Grade 5', isActive: true },
  ],
  subjects: [],
};

describe('child form logic', () => {
  it('filters examinations by provider country (or international) and grade', () => {
    expect(examinationsFor(catalog, GB, G3).map((e) => e.id)).toEqual([E_GB_MATH, E_INTL]);
    expect(examinationsFor(catalog, GB, G5).map((e) => e.id)).toEqual([E_INTL]);
    expect(examinationsFor(catalog, US, G3).map((e) => e.id)).toEqual([E_INTL, E_US]);
    expect(examinationsFor(catalog, null, G3)).toEqual([]);
  });

  it('prunes selections that no longer fit, auto-selecting a single curriculum', () => {
    expect(
      pruneSelections(catalog, {
        countryId: US,
        gradeId: G3,
        curriculumId: GCSE,
        examinationIds: [E_GB_MATH, E_INTL],
      }),
    ).toEqual({ curriculumId: CC, examinationIds: [E_INTL] });
  });

  it('preselects the parent’s country', () => {
    expect(childFormDefaults(catalog, null, 'gb').countryId).toBe(GB);
  });
});

// The SAT catalog: one program, one Digital SAT curriculum per country, no examinations.
const SAT = uid(51);
const GB_SAT = uid(14);
const US_SAT = uid(15);
const satCatalog: CatalogResponse = {
  ...catalog,
  curricula: [
    {
      id: GB_SAT,
      countryId: GB,
      code: 'GB-DIGITAL-SAT',
      name: 'Digital SAT',
      description: null,
      isActive: true,
    },
    {
      id: US_SAT,
      countryId: US,
      code: 'US-DIGITAL-SAT',
      name: 'Digital SAT',
      description: null,
      isActive: true,
    },
  ],
  providers: [],
  examinations: [],
  grades: [{ id: SAT, level: 1, name: 'Digital SAT', isActive: true }],
};

function renderForm(
  onSubmit = vi.fn().mockResolvedValue(undefined),
  aiConsentGranted: boolean | null = false,
) {
  const user = userEvent.setup();
  render(
    <ChildForm
      catalog={satCatalog}
      defaultValues={childFormDefaults(satCatalog, null, 'US')}
      aiConsentGranted={aiConsentGranted}
      submitLabel="Create profile"
      onSubmit={onSubmit}
    />,
  );
  return { user, onSubmit };
}

describe('ChildForm', () => {
  it('preselects the only program and curriculum, and hides the empty examinations picker', () => {
    renderForm();
    expect(screen.getByLabelText(/^program/i)).toHaveValue(SAT);
    expect(screen.getByLabelText(/curriculum/i)).toHaveValue(US_SAT);
    expect(screen.queryByText(/target examinations/i)).not.toBeInTheDocument();
  });

  it('requires a nickname', async () => {
    const { user, onSubmit } = renderForm();
    await user.click(screen.getByRole('button', { name: /create profile/i }));
    expect(await screen.findByText('Enter a nickname (up to 40 characters)')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('warns that the AI tutor needs consent when switched on without it', async () => {
    const { user } = renderForm();
    expect(screen.queryByText(/ai features are switched off/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole('switch', { name: /allow the ai tutor/i }));
    expect(screen.getByText(/ai features are switched off/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /settings/i })).toHaveAttribute(
      'href',
      '/parent/settings',
    );
  });

  it('submits a complete profile with an SAT goal', async () => {
    const { user, onSubmit } = renderForm();
    await user.type(screen.getByLabelText(/nickname/i), 'Mira');
    await user.click(screen.getByRole('radio', { name: 'owl' }));
    await user.selectOptions(screen.getByLabelText(/target sat score/i), '1400');
    await user.type(screen.getByLabelText(/test date/i), '2027-03-13');
    await user.click(screen.getByRole('button', { name: /stem/i }));
    await user.click(screen.getByRole('button', { name: '15 min' }));
    await user.click(screen.getByRole('button', { name: /create profile/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0]![0]).toMatchObject({
      displayName: 'Mira',
      avatar: 'owl',
      countryId: US,
      curriculumId: US_SAT,
      gradeId: SAT,
      examinationIds: [],
      interests: ['stem'],
      dailyGoalMinutes: 15,
      targetScore: 1400,
      testDate: '2027-03-13',
      aiTutorEnabled: false,
    });
  });

  it('surfaces API errors', async () => {
    const onSubmit = vi.fn().mockResolvedValue({
      message: 'AI features need your consent first.',
      fields: { displayName: 'Nickname taken' },
    });
    const { user } = renderForm(onSubmit);
    await user.type(screen.getByLabelText(/nickname/i), 'Mira');
    await user.click(screen.getByRole('button', { name: /create profile/i }));
    expect(await screen.findByText('AI features need your consent first.')).toBeInTheDocument();
    expect(screen.getByText('Nickname taken')).toBeInTheDocument();
  });
});
