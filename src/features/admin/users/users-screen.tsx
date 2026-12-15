'use client';

import { MailPlus, Pencil, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { Permission, ROLE_CODES, RoleCode, type UserStatus } from '@/shared/constants';
import type { AdminUserDto } from '@/shared/types';
import {
  adminInviteStaffSchema,
  adminUserUpdateSchema,
  type AdminUserUpdateInput,
} from '@/shared/validation';
import {
  Badge,
  Banner,
  Button,
  ConfirmDialog,
  Dialog,
  Page,
  PageHeader,
  Select,
  TextField,
  type BadgeTone,
} from '@/components/ui';
import { errorMessage, fieldErrors } from '@/lib/api';
import { CheckList, FlashBanner } from '../components/admin-ui';
import { DataTable, type Column } from '../components/data-table';
import { FilterBar } from '../components/filter-bar';
import { useFlash, useResetOnHide } from '../hooks/use-editor-guards';
import { useUserMutations, useUsers } from '../hooks/use-ops';
import { useUrlQuery } from '../hooks/use-url-query';
import { formatDate, humanize, relativeTime } from '../lib/format';
import { intParam } from '../lib/url-query';
import { useSession } from '@/store/session';
import { formatE164 } from '@/shared/phone';
import { InviteParentDialog, ParentInvitesPanel } from './parent-invites';

const KEYS = ['q', 'role', 'page'] as const;
const PAGE_SIZE = 20;
const ROLE_LABEL: Record<RoleCode, string> = {
  PARENT: 'Parent',
  CONTENT_MANAGER: 'Content manager',
  CONTENT_REVIEWER: 'Content reviewer',
  TEACHER: 'Teacher',
  SUPER_ADMIN: 'Super admin',
};
const STATUS_TONE: Record<UserStatus, BadgeTone> = {
  ACTIVE: 'success',
  SUSPENDED: 'danger',
  PENDING_DELETION: 'warning',
  DELETED: 'neutral',
};
const STAFF_ROLES = ROLE_CODES.filter((r) => r !== RoleCode.PARENT);
const roleOptions = (roles: readonly RoleCode[]) =>
  roles.map((r) => ({ value: r, label: ROLE_LABEL[r] }));

export function UsersScreen() {
  const { values, set, reset } = useUrlQuery(KEYS);
  const page = intParam(values.page, 1);
  const users = useUsers({
    page,
    pageSize: PAGE_SIZE,
    q: values.q || undefined,
    role: values.role || undefined,
  });
  const [editing, setEditing] = useState<AdminUserDto | null>(null);
  const [inviting, setInviting] = useState<number | null>(null);
  const [invitingParent, setInvitingParent] = useState<number | null>(null);
  const { flash, success, clear } = useFlash();
  // Plan, payments and payment requests of a parent (Admin → Users → account).
  const canBill = useSession((s) => s.me?.user.permissions ?? []).includes(
    Permission.BILLING_MANAGE,
  );
  useResetOnHide(() => {
    setEditing(null);
    setInviting(null);
    setInvitingParent(null);
  });

  const columns: Column<AdminUserDto>[] = [
    {
      key: 'name',
      header: 'User',
      primary: true,
      cell: (u) => (
        <span className="flex flex-col">
          <span className="font-bold">{u.name ?? 'No name'}</span>
          <span className="text-xs text-muted">{u.email}</span>
          {u.phone ? (
            <span className="text-xs text-muted tabular-nums">{formatE164(u.phone)}</span>
          ) : null}
        </span>
      ),
    },
    {
      key: 'roles',
      header: 'Roles',
      cell: (u) => (
        <span className="flex flex-wrap gap-1">
          {u.roles.length
            ? u.roles.map((r) => (
                <Badge key={r} tone={r === 'PARENT' ? 'neutral' : 'primary'}>
                  {ROLE_LABEL[r]}
                </Badge>
              ))
            : 'No roles'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      cell: (u) => <Badge tone={STATUS_TONE[u.status]}>{humanize(u.status)}</Badge>,
    },
    { key: 'students', header: 'Students', align: 'right', cell: (u) => u.studentCount },
    { key: 'created', header: 'Joined', cell: (u) => formatDate(u.createdAt) },
    { key: 'seen', header: 'Last seen', cell: (u) => relativeTime(u.lastSeenAt) },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (u) => (
        <Button
          size="sm"
          variant="ghost"
          icon={Pencil}
          onClick={() => setEditing(u)}
          aria-label={`Edit ${u.email}`}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Operations"
        title="Users"
        subtitle="Parents and staff accounts. Change roles and suspend or reactivate access."
        actions={
          <span className="flex flex-wrap gap-2">
            <Button icon={MailPlus} onClick={() => setInvitingParent(Date.now())}>
              Invite parent
            </Button>
            <Button variant="secondary" icon={UserPlus} onClick={() => setInviting(Date.now())}>
              Invite staff
            </Button>
          </span>
        }
      />
      <FlashBanner flash={flash} onDismiss={clear} />
      <FilterBar
        values={values}
        onChange={(p) => set(p)}
        onReset={reset}
        search={{ placeholder: 'Search name, email or mobile…' }}
        selects={[
          { name: 'role', label: 'Role', allLabel: 'All roles', options: roleOptions(ROLE_CODES) },
        ]}
      />
      <DataTable
        caption="Users"
        columns={columns}
        rows={users.data?.items}
        rowKey={(u) => u.id}
        rowHref={canBill ? (u) => `/admin/users/${u.id}` : undefined}
        isLoading={users.isLoading}
        isFetching={users.isFetching && !users.isLoading}
        error={users.error}
        onRetry={() => void users.refetch()}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total: users.data?.total ?? 0,
          onPageChange: (p) => set({ page: p }),
          label: 'users',
        }}
        empty={{ title: 'No users found', message: 'Try a different search or role.' }}
      />
      <ParentInvitesPanel onSaved={success} />
      {editing ? (
        <EditUserDialog
          key={editing.id}
          user={editing}
          onClose={() => setEditing(null)}
          onSaved={success}
        />
      ) : null}
      {inviting ? (
        <InviteDialog key={inviting} onClose={() => setInviting(null)} onSaved={success} />
      ) : null}
      {invitingParent ? (
        <InviteParentDialog
          key={invitingParent}
          canBill={canBill}
          onClose={() => setInvitingParent(null)}
          onSaved={success}
        />
      ) : null}
    </Page>
  );
}

function describeChange(user: AdminUserDto, body: AdminUserUpdateInput): string[] {
  const lines: string[] = [];
  if (body.status && body.status !== user.status)
    lines.push(
      body.status === 'SUSPENDED'
        ? 'Suspend the account (they can no longer sign in).'
        : 'Reactivate the account.',
    );
  const before = new Set(user.roles);
  const after = new Set(body.roles ?? user.roles);
  for (const r of after) if (!before.has(r)) lines.push(`Grant ${ROLE_LABEL[r]}.`);
  for (const r of before) if (!after.has(r)) lines.push(`Remove ${ROLE_LABEL[r]}.`);
  return lines;
}

function EditUserDialog({
  user,
  onClose,
  onSaved,
}: {
  user: AdminUserDto;
  onClose: () => void;
  onSaved: (m: string) => void;
}) {
  const editableStatus = user.status === 'ACTIVE' || user.status === 'SUSPENDED';
  const [roles, setRoles] = useState<string[]>([...user.roles]);
  const [status, setStatus] = useState<string>(editableStatus ? user.status : '');
  const [pending, setPending] = useState<AdminUserUpdateInput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { update } = useUserMutations();

  const review = () => {
    setError(null);
    const parsed = adminUserUpdateSchema.safeParse({
      roles,
      ...(editableStatus ? { status } : {}),
    });
    if (!parsed.success) {
      setError(parsed.error.issues.map((i) => i.message).join('; '));
      return;
    }
    if (!describeChange(user, parsed.data).length) {
      setError('Nothing changed.');
      return;
    }
    setPending(parsed.data);
  };
  const save = async () => {
    if (!pending) return;
    try {
      await update.mutateAsync({ id: user.id, body: pending });
      onSaved(`Updated ${user.email}.`);
      onClose();
    } catch (e) {
      setError(errorMessage(e));
      setPending(null);
    }
  };

  if (pending)
    return (
      <ConfirmDialog
        open
        title="Confirm changes"
        message={
          <>
            <p>
              For <strong>{user.email}</strong>:
            </p>
            <ul className="mt-2 list-disc pl-5">
              {describeChange(user, pending).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </>
        }
        confirmLabel="Apply changes"
        tone={pending.status === 'SUSPENDED' ? 'danger' : 'primary'}
        loading={update.isPending}
        onConfirm={() => void save()}
        onCancel={() => setPending(null)}
      />
    );

  return (
    <Dialog
      open
      onClose={onClose}
      title={`Edit ${user.name ?? user.email}`}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={review}>Review changes</Button>
        </>
      }
    >
      <p className="text-sm text-muted">{user.email}</p>
      <CheckList
        label="Roles"
        options={roleOptions(ROLE_CODES)}
        value={roles}
        onChange={setRoles}
        hint="Staff roles grant access to the content studio. Parent is set by sign-up."
      />
      {editableStatus ? (
        <Select
          label="Account status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={[
            { value: 'ACTIVE', label: 'Active' },
            { value: 'SUSPENDED', label: 'Suspended' },
          ]}
        />
      ) : (
        <Banner tone="info">
          This account is {humanize(user.status).toLowerCase()}; its status can’t be changed here.
        </Banner>
      )}
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}

function InviteDialog({ onClose, onSaved }: { onClose: () => void; onSaved: (m: string) => void }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [roles, setRoles] = useState<string[]>([RoleCode.CONTENT_MANAGER]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const { invite } = useUserMutations();
  const submit = async () => {
    setError(null);
    const parsed = adminInviteStaffSchema.safeParse({ email: email.trim(), name, roles });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const i of parsed.error.issues)
        e[String(i.path[0])] ??=
          i.path[0] === 'roles'
            ? 'Choose at least one role'
            : i.path[0] === 'email'
              ? 'Enter a valid email address'
              : i.message;
      setErrors(e);
      return;
    }
    setErrors({});
    try {
      await invite.mutateAsync(parsed.data);
      onSaved(`Invitation sent to ${parsed.data.email}.`);
      onClose();
    } catch (e) {
      setErrors(fieldErrors(e));
      setError(errorMessage(e));
    }
  };
  return (
    <Dialog
      open
      onClose={onClose}
      title="Invite staff"
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button icon={UserPlus} loading={invite.isPending} onClick={() => void submit()}>
            Send invite
          </Button>
        </>
      }
    >
      <form
        className="flex flex-col gap-4"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <TextField
          label="Email"
          type="email"
          required
          autoComplete="off"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <TextField
          label="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <CheckList
          label="Roles"
          options={roleOptions(STAFF_ROLES)}
          value={roles}
          onChange={setRoles}
          error={errors.roles}
        />
        <button type="submit" className="sr-only">
          Send invite
        </button>
      </form>
      {error ? <Banner tone="danger">{error}</Banner> : null}
    </Dialog>
  );
}
