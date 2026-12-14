'use client';

import { Permission } from '@/shared/constants';
import { Page, PageHeader } from '@/components/ui';
import { cn } from '@/lib/cn';
import { FlashBanner } from '../components/admin-ui';
import { useCan } from '../hooks/use-can';
import { useFlash } from '../hooks/use-editor-guards';
import { useUrlQuery } from '../hooks/use-url-query';
import { enumParam } from '../lib/url-query';
import { FILTER_KEYS, ResourceTab, type ResourceTabProps } from './resource-tab';
import { RESOURCES, RESOURCE_ORDER } from './resources';

export function AcademicsScreen() {
  const { values, set } = useUrlQuery(FILTER_KEYS);
  const can = useCan();
  const canManage = can(Permission.ACADEMICS_MANAGE);
  const { flash, setFlash, clear } = useFlash();
  const tab = enumParam(values.tab, RESOURCE_ORDER) ?? 'grades';

  const switchTab = (next: string) => {
    const blank = Object.fromEntries(FILTER_KEYS.map((k) => [k, null])) as Record<
      (typeof FILTER_KEYS)[number],
      null
    >;
    set({ ...blank, tab: next });
  };

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Configuration"
        title="Academics"
        subtitle={
          canManage
            ? 'Countries, curricula, examinations and the grade → subject → chapter → topic tree that all content hangs on.'
            : 'Read-only: you need the academics.manage permission to make changes.'
        }
      />
      <FlashBanner flash={flash} onDismiss={clear} />
      <div
        role="tablist"
        aria-label="Academic entities"
        className="-mx-1 flex gap-1 overflow-x-auto border-b border-border px-1"
      >
        {RESOURCE_ORDER.map((key) => {
          const on = key === tab;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="academics-panel"
              id={`tab-${key}`}
              onClick={() => switchTab(key)}
              className={cn(
                '-mb-px cursor-pointer border-b-2 px-3 py-2.5 text-sm font-bold whitespace-nowrap transition-colors',
                on ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink',
              )}
            >
              {RESOURCES[key].label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id="academics-panel" aria-labelledby={`tab-${tab}`}>
        <TabBody
          tab={tab}
          values={values}
          set={set}
          reset={() => switchTab(tab)}
          canManage={canManage}
          onFlash={(tone, message) => setFlash({ tone, message })}
        />
      </div>
    </Page>
  );
}

type TabBodyProps = Omit<ResourceTabProps<'grades'>, 'def' | 'setQuery'> & {
  tab: (typeof RESOURCE_ORDER)[number];
  set: ResourceTabProps<'grades'>['setQuery'];
};

function TabBody({ tab, set, ...props }: TabBodyProps) {
  // A switch keeps each tab's generic type precise.
  switch (tab) {
    case 'countries':
      return <ResourceTab key={tab} def={RESOURCES.countries} setQuery={set} {...props} />;
    case 'curricula':
      return <ResourceTab key={tab} def={RESOURCES.curricula} setQuery={set} {...props} />;
    case 'providers':
      return <ResourceTab key={tab} def={RESOURCES.providers} setQuery={set} {...props} />;
    case 'examinations':
      return <ResourceTab key={tab} def={RESOURCES.examinations} setQuery={set} {...props} />;
    case 'grades':
      return <ResourceTab key={tab} def={RESOURCES.grades} setQuery={set} {...props} />;
    case 'subjects':
      return <ResourceTab key={tab} def={RESOURCES.subjects} setQuery={set} {...props} />;
    case 'syllabusVersions':
      return <ResourceTab key={tab} def={RESOURCES.syllabusVersions} setQuery={set} {...props} />;
    case 'chapters':
      return <ResourceTab key={tab} def={RESOURCES.chapters} setQuery={set} {...props} />;
    case 'topics':
      return <ResourceTab key={tab} def={RESOURCES.topics} setQuery={set} {...props} />;
    case 'concepts':
      return <ResourceTab key={tab} def={RESOURCES.concepts} setQuery={set} {...props} />;
  }
}
