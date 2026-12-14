import { LegalDocumentView } from '@/features/public/legal-document';
import { PRIVACY_POLICY } from '@/features/public/legal';
import { pageMetadata } from '@/features/public/metadata';
import { brand } from '@/lib/config';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `How ${brand.productName} handles students’ and parents’ data: minimal collection, no selling, no ads, and parent control over AI, export and deletion.`,
  path: '/privacy',
});

export default function PrivacyPage() {
  return <LegalDocumentView doc={PRIVACY_POLICY} />;
}
