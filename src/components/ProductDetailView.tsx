import { ArrowLeft, ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';
import { MONARCH_PRODUCTS, MonarchProduct } from '../data/monarchCatalog';
import { ProductVisualPlate } from './ProductVisualPlate';

interface ProductDetailViewProps {
  product: MonarchProduct;
  onBack: () => void;
  onSelectProduct: (productId: string) => void;
  onAskAgent: (product: MonarchProduct) => void;
}

export function ProductDetailView({
  product,
  onBack,
  onSelectProduct,
  onAskAgent,
}: ProductDetailViewProps) {
  const related = MONARCH_PRODUCTS.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <div className="bg-[#060D1F]">
      {/* Breadcrumb bar */}
      <div className="border-b border-[#A9C7F2]/14">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#9BB0CF] whitespace-nowrap transition-colors duration-150 hover:text-[#F4F7FC]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#9BB0CF] font-mono tabular-nums">
            <span>{product.index}</span>
            <span aria-hidden="true">/</span>
            <span>{product.category}</span>
          </div>
        </div>
      </div>

      {/* Hitbox-inspired 2-column showcase & external launch rail */}
      <section className="mx-auto max-w-[1280px] px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Visual plate & researched editorial writeup */}
          <div className="lg:col-span-7">
            <ProductVisualPlate
              product={product}
              aspectClass="aspect-[16/10]"
              className="rounded-lg border border-[#A9C7F2]/16"
            />

            <div className="mt-12 space-y-6">
              <div>
                <p className="mb-2 text-sm font-medium text-[#A9C7F2]">
                  Platform Writeup · Monarch Super Intelligent Holdings
                </p>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F4F7FC] sm:text-3xl">
                  What {product.name} delivers
                </h2>
              </div>

              <div className="space-y-5 text-base leading-relaxed text-[#C6D4EA] max-w-[70ch]">
                {product.editorialWriteup.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Key Capabilities 2x2 grid */}
            <div className="mt-14 border-t border-[#A9C7F2]/14 pt-12">
              <h3 className="mb-6 font-display text-2xl font-semibold tracking-tight text-[#F4F7FC]">
                Core capabilities
              </h3>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {product.capabilities.map((cap, idx) => (
                  <div
                    key={cap.title}
                    className="rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] p-6"
                  >
                    <p className="mb-2 font-mono text-xs tabular-nums text-[#D4AF37]">
                      0{idx + 1}.
                    </p>
                    <h4 className="mb-2 font-display text-lg font-semibold text-[#F4F7FC]">
                      {cap.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#B8C7E0]">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Everyday scenarios */}
            <div className="mt-14 border-t border-[#A9C7F2]/14 pt-12">
              <h3 className="mb-6 font-display text-2xl font-semibold tracking-tight text-[#F4F7FC]">
                Built for real everyday moments
              </h3>
              <ol className="divide-y divide-[#A9C7F2]/12 border-y border-[#A9C7F2]/12">
                {product.everydayScenarios.map((scenario, idx) => (
                  <li key={idx} className="flex gap-5 py-5">
                    <span className="font-mono text-sm tabular-nums text-[#A9C7F2] shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#D8E2F2] sm:text-base">
                      {scenario}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right column: Sticky Hitbox-style summary & external launch panel (zero payment/cart UI) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-lg border border-[#A9C7F2]/18 bg-[#0C1B3A] p-7 sm:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#9BB0CF]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.platformType}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D4AF37]">{product.statusLabel}</span>
              </div>

              <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-1 text-base font-medium text-[#A9C7F2]">
                {product.role}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#C6D4EA]">
                {product.headline}
              </p>

              {/* Primary External Site Launch or Live Agent Action */}
              <div className="mt-7 flex flex-col gap-3">
                {product.externalUrl ? (
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Visit {product.name}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onAskAgent(product)}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C158]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Open Live Monarch Agent</span>
                  </button>
                )}

                {product.externalUrl && (
                  <button
                    type="button"
                    onClick={() => onAskAgent(product)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#A9C7F2]/24 bg-[#060D1F]/60 px-5 py-2.5 text-sm font-medium text-[#F4F7FC] whitespace-nowrap transition-colors duration-200 hover:border-[#D4AF37]/50 hover:text-[#E5C158]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Ask Monarch Agent about {product.name}</span>
                  </button>
                )}
              </div>

              {/* Specifications strip */}
              <dl className="mt-8 divide-y divide-[#A9C7F2]/12 border-t border-[#A9C7F2]/12 text-sm">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <dt className="text-[#9BB0CF]">{spec.label}</dt>
                    <dd className="font-mono text-xs text-right text-[#F4F7FC]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {product.notice && (
                <p className="mt-6 border-t border-[#A9C7F2]/12 pt-5 text-xs leading-relaxed text-[#9BB0CF]">
                  {product.notice}
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Related Monarch platforms */}
      <section className="border-t border-[#A9C7F2]/14 py-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1.5 text-xs font-medium text-[#A9C7F2]">
                Continue Exploring
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#F4F7FC]">
                More across Monarch Super Intelligent Holdings
              </h2>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#D4AF37] hover:text-[#E5C158]"
            >
              <span>All Platforms</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] p-6 transition-transform duration-200 monarch-ease hover:-translate-y-1 hover:border-[#D4AF37]/40"
              >
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs text-[#9BB0CF]">
                    <span className="font-mono tabular-nums">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.role}</span>
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-[#F4F7FC]">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B8C7E0]">
                    {item.shortSummary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#A9C7F2]/12 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F7FC] hover:text-[#D4AF37]"
                  >
                    <span>Read Writeup</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#D4AF37] hover:text-[#E5C158]"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
