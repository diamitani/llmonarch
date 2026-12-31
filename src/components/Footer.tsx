import { ArrowUpRight } from 'lucide-react';
import {
  BRAND_ASSETS,
  COMPANY_INFO,
  MONARCH_PRODUCTS,
} from '../data/monarchCatalog';
import { AppView } from './Header';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
  onSelectProduct: (productId: string) => void;
}

export function Footer({ onNavigate, onSelectProduct }: FooterProps) {
  return (
    <footer className="border-t border-[#14213D]/12 bg-[#F1ECE0] text-[#5B6880]">
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 text-left"
            >
              <img
                style={{ filter: "brightness(0.5) saturate(1.6)" }}
            src={BRAND_ASSETS.logoMark}
                alt="Monarch emblem"
                className="h-9 w-9 object-contain"
              />
              <span className="font-display text-base font-semibold tracking-[0.26em] text-[#14213D]">
                MONARCH
              </span>
            </button>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#45536E]">
              {COMPANY_INFO.name} — {COMPANY_INFO.motto}. {COMPANY_INFO.primaryMantra}.
            </p>
            <p className="mt-3 text-xs text-[#6B7690]">
              Owned and operated by {COMPANY_INFO.parentCompany}
              <br />
              {COMPANY_INFO.founderTitle}, {COMPANY_INFO.founderName}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
              <a
                href={`mailto:${COMPANY_INFO.contactEmail}`}
                className="text-[#8A6A0F] hover:text-[#6F540A] transition-colors"
              >
                {COMPANY_INFO.contactEmail}
              </a>
              <span aria-hidden="true" className="text-[#6B7690]">·</span>
              <a
                href={COMPANY_INFO.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4A5A7A] hover:text-[#14213D] transition-colors"
              >
                <span>calendly.com/diamitani</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Site navigation */}
          <div className="md:col-span-3">
            <h3 className="mb-4 font-display text-sm font-semibold text-[#14213D]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#14213D] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('platforms')}
                  className="hover:text-[#14213D] transition-colors"
                >
                  Platforms Directory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('compare')}
                  className="hover:text-[#14213D] transition-colors"
                >
                  Compare Platforms
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#14213D] transition-colors"
                >
                  About &amp; Philosophy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#14213D] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Portfolio external sites */}
          <div className="md:col-span-4">
            <h3 className="mb-4 font-display text-sm font-semibold text-[#14213D]">
              Vertical Platforms
            </h3>
            <ul className="grid grid-cols-1 gap-y-2.5 gap-x-4 text-sm sm:grid-cols-2">
              {MONARCH_PRODUCTS.map((product) => (
                <li key={product.id} className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    className="truncate text-left hover:text-[#14213D] transition-colors"
                  >
                    {product.name}
                  </button>
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-[#8A6A0F] hover:text-[#6F540A]"
                    aria-label={`Open ${product.name} website`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#14213D]/12 pt-6 text-xs text-[#6B7690] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} · {COMPANY_INFO.parentCompany}.
          </p>
          <p>{COMPANY_INFO.secondaryMantra}</p>
        </div>
      </div>
    </footer>
  );
}
