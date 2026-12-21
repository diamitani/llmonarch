import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  COMPANY_INFO,
  MONARCH_PRODUCTS,
  ProductCategory,
} from '../data/monarchCatalog';
import { ProductVisualPlate } from './ProductVisualPlate';

interface PlatformsDirectoryViewProps {
  activeCategory: ProductCategory;
  onChangeCategory: (category: ProductCategory) => void;
  onSelectProduct: (productId: string) => void;
  onNavigateContact: () => void;
}

const DIRECTORY_CATEGORIES: ProductCategory[] = [
  'All',
  'Law & Civic',
  'Health & Fitness',
  'Finance & Credit',
  'AI Education',
];

export function PlatformsDirectoryView({
  activeCategory,
  onChangeCategory,
  onSelectProduct,
  onNavigateContact,
}: PlatformsDirectoryViewProps) {
  const filtered =
    activeCategory === 'All'
      ? MONARCH_PRODUCTS
      : MONARCH_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#060D1F]">
      {/* Velmoraine-inspired Page Hero */}
      <section className="border-b border-[#A9C7F2]/12 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="max-w-3xl">
            <p className="mb-3 text-[13px] font-medium text-[#D4AF37]">
              Portfolio Directory · Monarch Super Intelligent Holdings
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F4F7FC] sm:text-5xl lg:text-[60px] lg:leading-[1.06]">
              Vertical AI applications built for everyday people.
            </h1>
            <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-[#C6D4EA] sm:text-lg">
              Browse every platform owned and operated under Monarch Super Intelligent
              Holdings. Open any card for a complete writeup or launch directly into the
              live web application.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            className="mt-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#A9C7F2]/14 bg-[#0C1B3A] p-1.5 w-fit"
            role="tablist"
            aria-label="Filter Monarch platforms by vertical"
          >
            {DIRECTORY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeCategory(category)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#060D1F] font-semibold'
                      : 'text-[#B8C7E0] hover:text-[#F4F7FC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Velmoraine 2-column Collection Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filtered.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#A9C7F2]/14 bg-[#0C1B3A] transition-transform duration-200 monarch-ease hover:-translate-y-1 hover:border-[#D4AF37]/45"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product.id)}
                  className="block w-full text-left"
                >
                  <ProductVisualPlate product={product} aspectClass="aspect-[16/10]" />
                </button>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#9BB0CF]">
                      <span className="font-mono tabular-nums">{product.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.platformType}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
                      className="block text-left font-display text-2xl font-semibold tracking-tight text-[#F4F7FC] transition-colors group-hover:text-[#E5C158] sm:text-[28px]"
                    >
                      {product.name}
                    </button>
                    <p className="mt-1 text-sm font-medium text-[#A9C7F2]">
                      {product.role}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#C6D4EA] sm:text-base">
                      {product.shortSummary}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#A9C7F2]/12 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F7FC] whitespace-nowrap transition-colors hover:text-[#D4AF37]"
                    >
                      <span>Read Full Writeup</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#060D1F] whitespace-nowrap transition-colors hover:bg-[#E5C158]"
                    >
                      <span>Visit {product.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Velmoraine CTA Banner */}
          <div className="mt-20 rounded-2xl border border-[#D4AF37]/28 bg-[#0C1B3A] p-8 sm:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-2 text-[13px] font-medium text-[#D4AF37]">
                  Diamitani Industries, Inc.
                </p>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F4F7FC] sm:text-3xl">
                  Interested in partnering with a Monarch platform?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8C7E0] sm:text-base">
                  Connect with Monarch Super Intelligent Holdings for community deployments,
                  press inquiries, or LetsVibeAI team training.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
                <a
                  href={COMPANY_INFO.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors hover:bg-[#E5C158]"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#A9C7F2]/24 px-5 py-3 text-sm font-medium text-[#F4F7FC] whitespace-nowrap transition-colors hover:border-[#D4AF37]/50 hover:text-[#E5C158]"
                >
                  <span>Email Us</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
