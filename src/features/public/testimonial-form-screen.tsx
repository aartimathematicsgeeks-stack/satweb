'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Star } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import type { TestimonialFormDto } from '@/shared/types';
import { testimonialSubmitSchema } from '@/shared/validation';
import {
  Banner,
  Button,
  ButtonLink,
  Checkbox,
  ErrorState,
  LoadingState,
  Select,
  TextArea,
  TextField,
} from '@/components/ui';
import { AuthCard } from '@/features/auth-ui/auth-card';
import { api, ApiError, errorMessage, fieldErrors } from '@/lib/api';
import { cn } from '@/lib/cn';
import { brand } from '@/lib/config';
import { useCatalog } from './hooks';

const RATING_WORDS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

/** /testimonial/<token>: a parent writes the testimonial they were asked for by email. */
export function TestimonialFormScreen() {
  const { token } = useParams<{ token: string }>();
  const form = useQuery({
    queryKey: ['testimonial-request', token],
    queryFn: () => api.testimonialRequest.get(token),
    retry: false,
  });

  if (form.error && !form.data) {
    const notFound = form.error instanceof ApiError && form.error.status === 404;
    return notFound ? (
      <AuthCard emoji="🔗" title="This link isn’t valid">
        <p className="text-ink-secondary">
          Check that you opened the whole link from our email. It also stops working if the request
          was withdrawn. Reply to the email if you’d still like to share your experience.
        </p>
        <ButtonLink href="/" size="lg" variant="secondary">
          Go to the homepage
        </ButtonLink>
      </AuthCard>
    ) : (
      <ErrorState error={form.error} onRetry={() => void form.refetch()} />
    );
  }
  if (!form.data) return <LoadingState />;
  if (form.data.state === 'CLOSED')
    return (
      <AuthCard emoji="💛" title="Thank you!">
        <p className="text-ink-secondary">
          We’ve already received your testimonial. If you’d like to change anything, just reply to
          our email.
        </p>
      </AuthCard>
    );
  return <Form token={token} initial={form.data} />;
}

function Form({ token, initial }: { token: string; initial: TestimonialFormDto }) {
  const qc = useQueryClient();
  const catalog = useCatalog();
  const [done, setDone] = useState(false);
  const [rating, setRating] = useState<number | null>(initial.rating);
  const [body, setBody] = useState(initial.body);
  const [authorName, setAuthorName] = useState(initial.authorName);
  const [authorRole, setAuthorRole] = useState(initial.authorRole ?? '');
  const [city, setCity] = useState(initial.city ?? '');
  const [countryCode, setCountryCode] = useState(initial.countryCode ?? '');
  const [consent, setConsent] = useState(initial.state === 'SUBMITTED');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const countries = [...(catalog.data?.countries ?? [])].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const countryOptions = [
    { value: '', label: 'Don’t show' },
    ...countries.map((c) => ({ value: c.code, label: c.name })),
    ...(countryCode && !countries.some((c) => c.code === countryCode)
      ? [{ value: countryCode, label: countryCode }]
      : []),
  ];

  const submit = async () => {
    setError(null);
    const parsed = testimonialSubmitSchema.safeParse({
      authorName,
      authorRole,
      city,
      countryCode: countryCode || null,
      rating,
      body,
      consent,
    });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const i of parsed.error.issues) e[String(i.path[0])] ??= i.message;
      if (e.rating) e.rating = 'Choose a rating';
      setErrors(e);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const saved = await api.testimonialRequest.submit(token, parsed.data);
      qc.setQueryData(['testimonial-request', token], saved);
      setDone(true);
    } catch (e) {
      setErrors(fieldErrors(e));
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  if (done)
    return (
      <AuthCard emoji="💛" title="Thank you!">
        <p className="text-ink-secondary">
          We’ve received your testimonial. We read every one, and it will appear on our website
          after a quick check. You can come back to this link to change it until then.
        </p>
        <Button variant="secondary" onClick={() => setDone(false)}>
          Edit my testimonial
        </Button>
      </AuthCard>
    );

  const preview = [authorRole.trim(), city.trim()].filter(Boolean).join(' · ');
  return (
    <AuthCard
      emoji="⭐"
      title={initial.firstName ? `Thanks, ${initial.firstName}!` : 'Share your experience'}
      subtitle="A few lines in your own words is perfect. It takes about two minutes."
    >
      {initial.state === 'SUBMITTED' ? (
        <Banner tone="info">
          We already have your testimonial. You can change it here until we publish it.
        </Banner>
      ) : null}
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-bold">
          How would you rate {brand.productName}? <span className="text-danger-ink">*</span>
        </legend>
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
              onClick={() => setRating(n)}
              className="cursor-pointer rounded-lg p-1 hover:bg-warning-soft"
            >
              <Star
                aria-hidden
                className={cn(
                  'size-8',
                  rating && n <= rating ? 'fill-warning text-warning' : 'text-border-strong',
                )}
              />
            </button>
          ))}
          <span className="ml-2 text-sm font-semibold text-ink-secondary">
            {rating ? RATING_WORDS[rating] : ''}
          </span>
        </div>
        {errors.rating ? (
          <p role="alert" className="text-sm font-semibold text-danger-ink">
            {errors.rating}
          </p>
        ) : null}
      </fieldset>
      <TextArea
        label="Your experience"
        required
        rows={6}
        maxLength={1500}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        error={errors.body}
        hint="What has helped your student most? Skill lessons, practice, full-length practice tests, reports: whatever stood out for you."
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          label="Name to show"
          required
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          error={errors.authorName}
          hint="e.g. your first name and last initial."
        />
        <TextField
          label="About you (optional)"
          value={authorRole}
          onChange={(e) => setAuthorRole(e.target.value)}
          error={errors.authorRole}
          hint="e.g. Parent of a high-school junior"
        />
        <TextField
          label="City (optional)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          error={errors.city}
        />
        <Select
          label="Country (optional)"
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          options={countryOptions}
          error={errors.countryCode}
        />
      </div>
      <p className="text-sm text-muted">
        It will appear as: <strong className="text-ink">{authorName.trim() || 'your name'}</strong>
        {preview ? `, ${preview}` : ''}.
      </p>
      <Checkbox
        label={`${brand.productName} may show my testimonial, rating and the details above on its website.`}
        checked={consent}
        onChange={setConsent}
        error={errors.consent}
      />
      {error ? <Banner tone="danger">{error}</Banner> : null}
      <Button size="lg" loading={busy} onClick={() => void submit()}>
        {initial.state === 'SUBMITTED' ? 'Save changes' : 'Send my testimonial'}
      </Button>
    </AuthCard>
  );
}
