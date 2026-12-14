import { Badge } from '@/components/ui';
import { BAND_META, type Band } from '../format';

export function BandBadge({ band }: { band: Band }) {
  const meta = BAND_META[band];
  return (
    <Badge
      tone={meta.tone === 'neutral' ? 'neutral' : meta.tone === 'primary' ? 'primary' : meta.tone}
    >
      {meta.label}
    </Badge>
  );
}
