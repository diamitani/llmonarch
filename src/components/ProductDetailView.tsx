import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { MONARCH_PRODUCTS, MonarchProduct } from '../data/monarchCatalog';
import { ProductVisualPlate } from './ProductVisualPlate';

interface ProductDetailViewProps {
  product: MonarchProduct;
  onBack: () => void;
  onSelectProduct: (productId: string) => void;
}

export function ProductDetailView({
  product,
  onBack,
  onSelectProduct,
}: ProductDetailViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const currentIdx = MONARCH_PRODUCTS.findIndex((item) => item.id === product.id);
  const prevProduct =
    MONARCH_PRODUCTS[(currentIdx - 1 + MONARCH_PRODUCTS.length) % MONARCH_PRODUCTS.length];
  const nextProduct =
    MONARCH_PRODUCTS[(currentIdx + 1) % MONARCH_PRODUCTS.length];
  const sameCategory = MONARCH_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  const otherCategory = MONARCH_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category !== product.category
  );
  // Keep the site-wide company order (Artispreneur first, Lex last).
  const related = [...sameCategory, ...otherCategory]
    .slice(0, 3)
    .sort((a, b) => a.index.localeCompare(b.index));

  return (
    <div className="bg-[#FAF7F0]">
      {/* Breadcrumb navigation */}
      <div className="border-b border-[#14213D]/12">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5B6880] whitespace-nowrap transition-colors duration-150 hover:text-[#14213D]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Platforms</span>
          </button>

          <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#5B6880]">
            <span>{product.index}</span>
            <span aria-hidden="true">/</span>
            <span>{product.category}</span>
          </div>
        </div>
      </div>

      {/* BAND 1 (Director 2 / Velmoraine): OVERVIEW HEADER CARD */}
      <section className="px-4 pt-8 pb-6 sm:px-6 lg:pt-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-[#A9C7F2]/18 bg-[#0C1B3A] lg:min-h-[480px]">
            {!heroImgFailed ? (
              <img
                src={product.imageUrl}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 h-full w-full bg-[#0C1B3A]" />
            )}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060D1F]/92 via-[#060D1F]/70 to-[#060D1F]/25"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1F]/88 via-transparent to-[#060D1F]/20"
              aria-hidden="true"
            />

            <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-8 sm:p-12 lg:min-h-[480px] lg:p-14">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#D8E2F2]">
                <span className="font-mono tabular-nums text-[#D4AF37]">
                  {product.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.platformType}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[#A9C7F2]">{product.displayDomain}</span>
              </div>

              <div className="mt-12 max-w-2xl">
                <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F4F7FC] sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
                  {product.name}
                </h1>
                <p className="mt-2 text-lg font-medium text-[#D4AF37]">
                  {product.role}
                </p>
                <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#D8E2F2]">
                  {product.headline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Visit {product.name}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href="#platform-details"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#F4F7FC]/25 bg-[#060D1F]/55 px-6 py-3 text-sm font-medium text-[#F4F7FC] whitespace-nowrap backdrop-blur-sm transition-colors hover:border-[#D4AF37]/60 hover:text-[#E5C158]"
                  >
                    <span>Read Full Writeup</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2 (Director 2 / Velmoraine): DETAILS CONTAINER */}
      <section id="platform-details" className="mx-auto max-w-[1280px] px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Researched writeup, capabilities, scenarios */}
          <div className="lg:col-span-7">
            <p className="mb-2.5 text-[13px] font-medium text-[#8A6A0F]">
              Platform Writeup
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-4xl">
              What {product.name} delivers
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#3A4763] max-w-[68ch]">
              {product.editorialWriteup.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Capabilities */}
            <div className="mt-14 border-t border-[#14213D]/14 pt-12">
              <h3 className="mb-6 font-display text-2xl font-semibold tracking-tight text-[#14213D]">
                Core capabilities
              </h3>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {product.capabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="rounded-xl border border-[#14213D]/14 bg-[#FFFFFF] p-6"
                  >
                    <p className="mb-2 font-mono text-xs tabular-nums text-[#8A6A0F]">
                      0{idx + 1}.
                    </p>
                    <h4 className="mb-2 font-display text-lg font-semibold text-[#14213D]">
                      {cap.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#45536E]">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Everyday scenarios */}
            <div className="mt-14 border-t border-[#14213D]/14 pt-12">
              <h3 className="mb-6 font-display text-2xl font-semibold tracking-tight text-[#14213D]">
                Built for everyday moments
              </h3>
              <ol className="divide-y divide-[#14213D]/12 border-y border-[#14213D]/12">
                {product.everydayScenarios.map((scenario, idx) => (
                  <li key={idx} className="flex gap-5 py-5">
                    <span className="font-mono text-sm tabular-nums text-[#8A6A0F] shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#2E3B56] sm:text-base">
                      {scenario}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right column: Sticky Direct Launch & Specifications Rail */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#14213D]/18 bg-[#FFFFFF] p-7 sm:p-8">
              <p className="text-[13px] font-medium text-[#8A6A0F]">
                Platform Overview
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#14213D]">
                Launch {product.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#45536E]">
                {product.shortSummary}
              </p>

              <a
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#14213D] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C158]"
              >
                <span>Open {product.displayDomain}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <dl className="mt-8 divide-y divide-[#14213D]/12 border-t border-[#14213D]/12 text-sm">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <dt className="text-[#5B6880]">{spec.label}</dt>
                    <dd className="font-mono text-xs text-right text-[#14213D]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {product.notice && (
                <p className="mt-6 border-t border-[#14213D]/12 pt-5 text-xs leading-relaxed text-[#5B6880]">
                  {product.notice}
                </p>
              )}

              {/* Previous / Next Platform quick switcher */}
              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-[#14213D]/12 pt-5">
                <button
                  type="button"
                  onClick={() => onSelectProduct(prevProduct.id)}
                  className="flex flex-col items-start rounded-lg border border-[#14213D]/14 bg-[#FAF7F0]/60 px-3.5 py-2.5 text-left transition-colors hover:border-[#D4AF37]/50"
                >
                  <span className="text-[11px] text-[#5B6880]">Previous</span>
                  <span className="mt-0.5 text-xs font-semibold text-[#14213D] truncate max-w-full">
                    {prevProduct.name}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(nextProduct.id)}
                  className="flex flex-col items-end rounded-lg border border-[#14213D]/14 bg-[#FAF7F0]/60 px-3.5 py-2.5 text-right transition-colors hover:border-[#D4AF37]/50"
                >
                  <span className="text-[11px] text-[#5B6880]">Next</span>
                  <span className="mt-0.5 text-xs font-semibold text-[#14213D] truncate max-w-full">
                    {nextProduct.name}
                  </span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* BAND 3 (Director 2 / Velmoraine): RELATED PLATFORMS */}
      <section className="border-t border-[#14213D]/12 bg-[#F1ECE0] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[13px] font-medium text-[#8A6A0F]">
                Related Platforms
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#14213D] sm:text-3xl">
                More from Monarch Super Intelligent Holdings
              </h2>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#8A6A0F] hover:text-[#6F540A]"
            >
              <span>All Platforms</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#14213D]/14 bg-[#FFFFFF] transition-transform duration-200 monarch-ease hover:-translate-y-1 hover:border-[#D4AF37]/45"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item.id)}
                  className="block w-full text-left"
                >
                  <ProductVisualPlate product={item} aspectClass="aspect-[4/3]" />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-xs text-[#5B6880]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.role}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="mb-2 block text-left font-display text-xl font-semibold text-[#14213D] group-hover:text-[#6F540A]"
                    >
                      {item.name}
                    </button>
                    <p className="text-sm leading-relaxed text-[#45536E]">
                      {item.shortSummary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#14213D]/12 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14213D] hover:text-[#8A6A0F]"
                    >
                      <span>Read Writeup</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#8A6A0F] hover:text-[#6F540A]"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
