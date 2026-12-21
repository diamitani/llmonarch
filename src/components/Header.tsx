import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND_ASSETS, COMPANY_INFO } from '../data/monarchCatalog';

export type AppView = 'home' | 'platforms' | 'product' | 'compare' | 'about' | 'contact';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

const NAV_ITEMS: Array<{ label: string; view: AppView }> = [
  { label: 'Home', view: 'home' },
  { label: 'Platforms', view: 'platforms' },
  { label: 'Compare', view: 'compare' },
  { label: 'About', view: 'about' },
];

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#A9C7F2]/12 bg-[#060D1F]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-line Monarch brand lockup */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          aria-label="Monarch Super Intelligent Holdings home"
        >
          <img
            src={BRAND_ASSETS.logoMark}
            alt="Monarch winged lions and crown emblem"
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span className="font-display text-base font-semibold tracking-[0.26em] text-[#F4F7FC] whitespace-nowrap">
            MONARCH
          </span>
        </button>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent =
              item.view === activeView ||
              (item.view === 'platforms' && activeView === 'product');

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.view)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                  isCurrent
                    ? 'text-[#F4F7FC]'
                    : 'text-[#9BB0CF] hover:text-[#F4F7FC]'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <span
                    className="absolute inset-x-0 -bottom-[24px] h-[2px] bg-[#D4AF37]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Sovereign Gold primary action linked to Calendly */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={COMPANY_INFO.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#060D1F] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#A9C7F2]/20 text-[#F4F7FC] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#A9C7F2]/14 bg-[#060D1F] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.view)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#A9C7F2]/10 py-3 text-left text-base font-medium text-[#F4F7FC]"
              >
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="flex min-h-[44px] items-center justify-between border-b border-[#A9C7F2]/10 py-3 text-left text-base font-medium text-[#F4F7FC]"
            >
              <span>Contact</span>
            </button>
            <a
              href={COMPANY_INFO.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#060D1F]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
