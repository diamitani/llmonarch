import { ArrowUpRight } from 'lucide-react';
import {
  BRAND_ASSETS,
  COMPANY_INFO,
  SLIDER_PRODUCTS,
} from '../data/monarchCatalog';
import { AppView } from './Header';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
  onSelectProduct: (productId: string) => void;
}

export function Footer({ onNavigate, onSelectProduct }: FooterProps) {
  return (
    <footer className="border-t border-[#A9C7F2]/14 bg-[#050B1A] text-[#9BB0CF]">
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
                src={BRAND_ASSETS.logoMark}
                alt="Monarch emblem"
                className="h-9 w-9 object-contain"
              />
              <span className="font-display text-base font-semibold tracking-[0.26em] text-[#F4F7FC]">
                MONARCH
              </span>
            </button>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8C7E0]">
              {COMPANY_INFO.name} — {COMPANY_INFO.motto}. {COMPANY_INFO.primaryMantra}.
            </p>
            <p className="mt-3 text-xs text-[#7E95B8]">
              Owned and operated by {COMPANY_INFO.parentCompany}
              <br />
              {COMPANY_INFO.founderTitle}, {COMPANY_INFO.founderName}
            </p>
          </div>

          {/* Site navigation */}
          <div className="md:col-span-3">
            <h3 className="mb-4 font-display text-sm font-semibold text-[#F4F7FC]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'portfolio-slider')}
                  className="hover:text-[#F4F7FC] transition-colors"
                >
                  Portfolio Slider
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('agent')}
                  className="hover:text-[#F4F7FC] transition-colors"
                >
                  Monarch Agent
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('compare')}
                  className="hover:text-[#F4F7FC] transition-colors"
                >
                  Compare Platforms
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('philosophy')}
                  className="hover:text-[#F4F7FC] transition-colors"
                >
                  Holding Philosophy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('philosophy', 'contact-section')}
                  className="hover:text-[#F4F7FC] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Portfolio external sites */}
          <div className="md:col-span-4">
            <h3 className="mb-4 font-display text-sm font-semibold text-[#F4F7FC]">
              Vertical Platforms
            </h3>
            <ul className="grid grid-cols-1 gap-y-2.5 gap-x-4 text-sm sm:grid-cols-2">
              {SLIDER_PRODUCTS.map((product) => (
                <li key={product.id} className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    className="truncate text-left hover:text-[#F4F7FC] transition-colors"
                  >
                    {product.name}
                  </button>
                  {product.externalUrl && (
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-[#D4AF37] hover:text-[#E5C158]"
                      aria-label={`Open ${product.name} website`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#A9C7F2]/12 pt-6 text-xs text-[#6B82A6] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} · {COMPANY_INFO.parentCompany}.
          </p>
          <p>{COMPANY_INFO.secondaryMantra}</p>
        </div>
      </div>
    </footer>
  );
}
