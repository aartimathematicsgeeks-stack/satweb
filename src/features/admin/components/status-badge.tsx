import {
  Archive,
  CircleX,
  Globe,
  Hourglass,
  PencilLine,
  ThumbsUp,
  type LucideIcon,
} from 'lucide-react';
import type { ContentStatus } from '@/shared/constants';
import { Badge } from '@/components/ui';
import { STATUS_META } from '../lib/format';

const ICONS: Record<ContentStatus, LucideIcon> = {
  DRAFT: PencilLine,
  PENDING_REVIEW: Hourglass,
  APPROVED: ThumbsUp,
  PUBLISHED: Globe,
  REJECTED: CircleX,
  ARCHIVED: Archive,
};

/** Workflow status pill: Draft neutral · Pending warning · Approved info · Published success · Rejected danger · Archived neutral. */
export function StatusBadge({ status, className }: { status: ContentStatus; className?: string }) {
  const meta = STATUS_META[status];
  return (
    <Badge tone={meta.tone} icon={ICONS[status]} className={className}>
      {meta.label}
    </Badge>
  );
}
