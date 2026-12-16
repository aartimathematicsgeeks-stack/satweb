import Link from 'next/link';
import { BrandMark } from '@/components/shell/app-shell';
import { HeaderActions } from './header-actions';
import { MainSiteLink } from './main-site-link';
import { MobileMenu } from './mobile-menu';
import { PRIMARY_LINKS } from './nav-links';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/80 shadow-[0_1px_12px_rgb(17_24_39/0.04)] backdrop-blur print:hidden">
      <div className="relative mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <BrandMark large />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {PRIMARY_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-[15px] font-medium whitespace-nowrap text-ink-secondary transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="ml-2">
              <MainSiteLink className="hidden xl:inline-flex" />
              <MainSiteLink variant="icon" className="inline-flex xl:hidden" />
            </li>
          </ul>
        </nav>
        <HeaderActions className="hidden lg:flex" />
        <div className="flex items-center gap-2 lg:hidden">
          <MainSiteLink variant="compact" className="hidden sm:inline-flex" />
          <MobileMenu
            links={PRIMARY_LINKS}
            footer={<MainSiteLink className="inline-flex sm:hidden" />}
          />
        </div>
      </div>
    </header>
  );
}
