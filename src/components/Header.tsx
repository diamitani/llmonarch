import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/monarchCatalog';

export type AppView = 'home' | 'product' | 'compare' | 'agent' | 'philosophy';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

const NAV_ITEMS: Array<{ label: string; view: AppView; sectionId?: string }> = [
  { label: 'Products', view: 'home', sectionId: 'portfolio-slider' },
  { label: 'Monarch Agent', view: 'agent' },
  { label: 'Compare', view: 'compare' },
  { label: 'Philosophy', view: 'philosophy' },
  { label: 'Contact', view: 'philosophy', sectionId: 'contact-section' },
];

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#A9C7F2]/14 bg-[#060D1F]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Clean single-line brand mark & wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          aria-label="Monarch home"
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

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent =
              (item.label === 'Monarch Agent' && activeView === 'agent') ||
              (item.label === 'Compare' && activeView === 'compare') ||
              (item.label === 'Philosophy' && activeView === 'philosophy') ||
              (item.label === 'Products' && (activeView === 'home' || activeView === 'product'));

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.view, item.sectionId)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                  isCurrent
                    ? 'text-[#F4F7FC]'
                    : 'text-[#9BB0CF] hover:text-[#F4F7FC]'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <span
                    className="absolute inset-x-0 -bottom-[22px] h-[2px] bg-[#D4AF37]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('agent')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#060D1F] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            Ask Monarch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#A9C7F2]/20 text-[#F4F7FC] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile full-width navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#A9C7F2]/14 bg-[#060D1F] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.view, item.sectionId)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#A9C7F2]/10 py-3 text-left text-base font-medium text-[#F4F7FC]"
              >
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('agent')}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#060D1F]"
            >
              Ask Monarch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
