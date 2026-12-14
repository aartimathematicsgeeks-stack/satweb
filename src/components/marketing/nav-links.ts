import { MAIN_SITE_URL, paymentsEnabled } from '@/shared/constants';

export interface SiteLink {
  href: string;
  label: string;
}

/** Primary navigation (header). */
export const PRIMARY_LINKS: SiteLink[] = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/digital-sat', label: 'The Digital SAT' },
  ...(paymentsEnabled() ? [{ href: '/pricing', label: 'Pricing' }] : []),
  { href: '/free-assessment', label: 'Free diagnostic' },
];

/** Footer navigation, grouped. */
export const FOOTER_GROUPS: { title: string; links: SiteLink[] }[] = [
  {
    title: 'Product',
    links: [
      { href: '/how-it-works', label: 'How it works' },
      { href: '/digital-sat', label: 'The Digital SAT' },
      ...(paymentsEnabled() ? [{ href: '/pricing', label: 'Pricing' }] : []),
      { href: '/free-assessment', label: 'Free SAT diagnostic' },
    ],
  },
  {
    title: 'Parents',
    links: [
      { href: '/register', label: 'Create a parent account' },
      { href: '/login', label: 'Log in' },
      ...(paymentsEnabled() ? [{ href: '/gift', label: 'Gift a plan' }] : []),
    ],
  },
  {
    title: 'Company',
    links: [
      { href: MAIN_SITE_URL, label: 'Mathematics Geeks main site' },
      { href: '/about', label: 'About us' },
      { href: '/contact', label: 'Contact us' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/privacy', label: 'Privacy Policy' },
    ],
  },
];
