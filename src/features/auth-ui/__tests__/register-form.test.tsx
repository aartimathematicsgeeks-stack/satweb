import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { isPasswordLeaked } from '../leaked-password';
import { RegisterForm, registerFormSchema } from '../register-form';

// Never call Have I Been Pwned from tests; each test decides the answer.
vi.mock('../leaked-password', async (orig) => ({
  ...(await orig<typeof import('../leaked-password')>()),
  isPasswordLeaked: vi.fn().mockResolvedValue(false),
}));

const countries = [
  { value: 'IN', label: 'India' },
  { value: 'US', label: 'United States' },
];

function setup(onSubmit = vi.fn().mockResolvedValue(undefined)) {
  const user = userEvent.setup();
  render(
    <RegisterForm
      countries={countries}
      countriesStatus="ready"
      defaultCountry="IN"
      onSubmit={onSubmit}
    />,
  );
  return { user, onSubmit };
}

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/your name/i), 'Asha Rao');
  await user.type(screen.getByLabelText(/^email/i), 'asha@example.com');
  await user.type(screen.getByLabelText(/^password/i), 'goodpassword1');
}

describe('registerFormSchema', () => {
  it('requires every legal consent to be explicitly true', () => {
    const base = {
      name: 'Asha',
      email: 'a@b.co',
      password: 'goodpassword1',
      countryCode: 'IN',
      productEmails: false,
    };
    expect(
      registerFormSchema.safeParse({
        ...base,
        acceptTerms: true,
        acceptPrivacy: true,
        acceptChildDataProcessing: true,
      }).success,
    ).toBe(true);
    expect(
      registerFormSchema.safeParse({
        ...base,
        acceptTerms: true,
        acceptPrivacy: true,
        acceptChildDataProcessing: false,
      }).success,
    ).toBe(false);
    expect(
      registerFormSchema.safeParse({ ...base, acceptTerms: true, acceptPrivacy: true }).success,
    ).toBe(false);
  });

  it('enforces the password policy', () => {
    const r = registerFormSchema.safeParse({
      name: 'Asha',
      email: 'a@b.co',
      password: 'short',
      countryCode: 'IN',
      acceptTerms: true,
      acceptPrivacy: true,
      acceptChildDataProcessing: true,
      productEmails: false,
    });
    expect(r.success).toBe(false);
  });
});

describe('RegisterForm', () => {
  it('shows field and consent errors and does not submit when empty', async () => {
    const { user, onSubmit } = setup();
    await user.click(screen.getByRole('button', { name: /create account/i }));
    expect(await screen.findByText('Use at least 10 characters')).toBeInTheDocument();
    expect(screen.getByText('You must accept the terms')).toBeInTheDocument();
    expect(screen.getByText('You must accept the privacy policy')).toBeInTheDocument();
    expect(screen.getByText(/consent is required to create study profiles/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('consent checkboxes are never pre-ticked', () => {
    setup();
    for (const box of screen.getAllByRole('checkbox')) expect(box).not.toBeChecked();
  });

  it('submits valid values with explicit consents and the preselected country', async () => {
    const { user, onSubmit } = setup();
    await fillValid(user);
    await user.click(screen.getByRole('checkbox', { name: /terms of service/i }));
    await user.click(screen.getByRole('checkbox', { name: /privacy policy/i }));
    await user.click(screen.getByRole('checkbox', { name: /parent or legal guardian/i }));
    await user.click(screen.getByRole('button', { name: /create account/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0]![0]).toEqual({
      name: 'Asha Rao',
      email: 'asha@example.com',
      password: 'goodpassword1',
      countryCode: 'IN',
      // Optional: left blank, with the dial code preselected from the country.
      phone: { country: 'IN', number: '' },
      acceptTerms: true,
      acceptPrivacy: true,
      acceptChildDataProcessing: true,
      productEmails: false,
    });
  });

  async function consent(user: ReturnType<typeof userEvent.setup>) {
    await user.click(screen.getByRole('checkbox', { name: /terms of service/i }));
    await user.click(screen.getByRole('checkbox', { name: /privacy policy/i }));
    await user.click(screen.getByRole('checkbox', { name: /parent or legal guardian/i }));
  }

  it('mobile number: optional, but a malformed one blocks the submit', async () => {
    const { user, onSubmit } = setup();
    await fillValid(user);
    await consent(user);
    const mobile = screen.getByLabelText(/mobile number/i);
    await user.type(mobile, '12345');
    await user.click(screen.getByRole('button', { name: /create account/i }));
    expect(await screen.findByText(/too short or too long/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    await user.clear(mobile);
    await user.type(mobile, '98765 43210');
    await user.click(screen.getByRole('button', { name: /create account/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0]![0].phone).toEqual({ country: 'IN', number: '98765 43210' });
  });

  it('mobile number: the country code can be changed from a searchable list with flags', async () => {
    const { user, onSubmit } = setup();
    await fillValid(user);
    await consent(user);
    const picker = screen.getByRole('button', { name: /country code: india \+91/i });
    await user.click(picker);
    await user.type(screen.getByRole('combobox', { name: /search countries/i }), 'united king');
    const option = screen.getByRole('option', { name: /united kingdom.*\+44/i });
    expect(option.textContent).toContain('🇬🇧');
    await user.keyboard('{Enter}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /country code: united kingdom \+44/i }),
    ).toHaveFocus();
    await user.type(screen.getByLabelText(/mobile number/i), '07700 900123');
    await user.click(screen.getByRole('button', { name: /create account/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0]![0].phone).toEqual({ country: 'GB', number: '07700 900123' });
  });

  it('invitation: the invited email is read-only and always the one submitted', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(
      <RegisterForm
        countries={countries}
        countriesStatus="ready"
        defaultCountry="IN"
        fixedEmail="invited@example.com"
        defaultName="Priya"
        onSubmit={onSubmit}
      />,
    );
    const email = screen.getByLabelText(/^email/i) as HTMLInputElement;
    expect(email.value).toBe('invited@example.com');
    expect(email.readOnly).toBe(true);
    expect((screen.getByLabelText(/your name/i) as HTMLInputElement).value).toBe('Priya');
    await user.type(screen.getByLabelText(/^password/i), 'goodpassword1');
    await user.click(screen.getByRole('checkbox', { name: /terms of service/i }));
    await user.click(screen.getByRole('checkbox', { name: /privacy policy/i }));
    await user.click(screen.getByRole('checkbox', { name: /parent or legal guardian/i }));
    await user.click(screen.getByRole('button', { name: /create account/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0]![0]).toMatchObject({
      email: 'invited@example.com',
      name: 'Priya',
    });
  });

  it('without an invitation the email field is editable and empty', () => {
    setup();
    const email = screen.getByLabelText(/^email/i) as HTMLInputElement;
    expect(email.readOnly).toBe(false);
    expect(email.value).toBe('');
  });

  it('shows server-side field errors and messages', async () => {
    const onSubmit = vi.fn().mockResolvedValue({
      message: 'An account with this email already exists.',
      fields: { email: 'Already registered' },
    });
    const { user } = setup(onSubmit);
    await fillValid(user);
    for (const name of [/terms of service/i, /privacy policy/i, /parent or legal guardian/i])
      await user.click(screen.getByRole('checkbox', { name }));
    await user.click(screen.getByRole('button', { name: /create account/i }));
    expect(await screen.findByText('Already registered')).toBeInTheDocument();
    expect(screen.getByText('An account with this email already exists.')).toBeInTheDocument();
  });

  it('blocks a password found in a data breach and does not submit', async () => {
    vi.mocked(isPasswordLeaked).mockResolvedValueOnce(true);
    const { user, onSubmit } = setup();
    await fillValid(user);
    for (const name of [/terms of service/i, /privacy policy/i, /parent or legal guardian/i])
      await user.click(screen.getByRole('checkbox', { name }));
    await user.click(screen.getByRole('button', { name: /create account/i }));
    expect(await screen.findByText(/appeared in a data breach/i)).toBeInTheDocument();
    expect(isPasswordLeaked).toHaveBeenCalledWith('goodpassword1');
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
