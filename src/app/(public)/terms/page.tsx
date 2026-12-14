import { LegalDocumentView } from '@/features/public/legal-document';
import { TERMS_OF_SERVICE } from '@/features/public/legal';
import { pageMetadata } from '@/features/public/metadata';
import { brand } from '@/lib/config';

export const metadata = pageMetadata({
  title: 'Terms of Service',
  description: `The agreement between parents or guardians and ${brand.companyName} for using ${brand.productName}. Read it together with our Privacy Policy.`,
  path: '/terms',
});

export default function TermsPage() {
  return <LegalDocumentView doc={TERMS_OF_SERVICE} />;
}
