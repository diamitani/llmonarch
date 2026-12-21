import { useState, FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MessageSquare,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  COMPANY_INFO,
  FAQ_ITEMS,
  MONARCH_PRODUCTS,
  MonarchProduct,
  PHILOSOPHY_PILLARS,
  ProductCategory,
  SLIDER_PRODUCTS,
} from '../data/monarchCatalog';
import { ToolsSlider } from './ToolsSlider';
import { ProductVisualPlate } from './ProductVisualPlate';
import { AppView } from './Header';

interface HomeViewProps {
  onSelectProduct: (productId: string) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onAskAgentWithPrompt: (prompt: string) => void;
  onAskAgentAboutProduct: (product: MonarchProduct) => void;
}

const GRID_CATEGORIES: ProductCategory[] = [
  'All',
  'Flagship',
  'Law & Civic',
  'Health & Fitness',
  'Finance & Credit',
  'AI Education',
];

const QUICK_AGENT_QUESTIONS = [
  'Find a verified free health clinic near me',
  'How does Legalus help with pro se filings?',
  'Look up my local district and elected officials',
  'How do I start the free LetsVibeAI course?',
];

export function HomeView({
  onSelectProduct,
  onNavigate,
  onAskAgentWithPrompt,
  onAskAgentAboutProduct,
}: HomeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [quickPrompt, setQuickPrompt] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredProducts =
    activeCategory === 'All'
      ? MONARCH_PRODUCTS
      : MONARCH_PRODUCTS.filter((p) => p.category === activeCategory);

  const handleQuickPromptSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!quickPrompt.trim()) {
      onNavigate('agent');
      return;
    }
    onAskAgentWithPrompt(quickPrompt.trim());
    setQuickPrompt('');
  };

  return (
    <div className="bg-[#060D1F]">
      {/* BAND 1: MONARCH SUPER INTELLIGENT HOLDINGS INTRO HERO */}
      <section className="border-b border-[#A9C7F2]/14">
        <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left column: Official Monarch intro & mantra */}
            <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
              <div>
                <p className="mb-4 text-sm font-medium text-[#A9C7F2]">
                  {COMPANY_INFO.name} · Owned &amp; Operated by {COMPANY_INFO.parentCompany}
                </p>

                <h1 className="font-display text-[clamp(2.4rem,4.6vw,4.1rem)] font-semibold leading-[1.06] tracking-tight text-[#F4F7FC]">
                  {COMPANY_INFO.primaryMantra}
                </h1>

                <p className="mt-5 text-lg font-medium text-[#D4AF37]">
                  {COMPANY_INFO.motto} — “{COMPANY_INFO.secondaryMantra}”
                </p>

                <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#C6D4EA]">
                  {COMPANY_INFO.overview}
                </p>

                {/* Primary Hero CTA + clean secondary anchor */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('agent')}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Launch Monarch Agent</span>
                  </button>

                  <a
                    href="#portfolio-slider"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#A9C7F2]/24 bg-[#0C1B3A] px-6 py-3 text-sm font-medium text-[#F4F7FC] whitespace-nowrap transition-colors duration-200 hover:border-[#D4AF37]/50 hover:text-[#E5C158]"
                  >
                    <span>Explore Tools &amp; Platforms</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-[#A9C7F2]/14 pt-6 text-xs text-[#9BB0CF]">
                <span>{COMPANY_INFO.founderTitle}, {COMPANY_INFO.founderName}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{COMPANY_INFO.parentCompany}</span>
              </div>
            </div>

            {/* Right column: Full-height architectural sovereign visual & winged-lion crest */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-lg border border-[#A9C7F2]/18 bg-[#0C1B3A] lg:min-h-[480px]">
                {!heroImgFailed ? (
                  <img
                    src={BRAND_ASSETS.heroImage}
                    alt="Minimalist obsidian-navy civic monument illuminated with sovereign gold architectural lines at twilight"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(circle at 70% 25%, rgba(212,175,55,0.2), transparent 55%), linear-gradient(145deg, #102D69 0%, #060D1F 100%)',
                    }}
                  />
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1F]/92 via-[#060D1F]/35 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-6 border-t border-[#A9C7F2]/20 pt-5">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[#D4AF37]">
                      Flagship Portfolio · First Product
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-[#F4F7FC]">
                      Monarch Agent &amp; Lifestyle Dashboard
                    </p>
                    <p className="mt-1 text-xs text-[#C6D4EA]">
                      Unified access across Legalus, Healthie, GovServe, Civic Pie, Train
                      Lola, Credit Fixer, Sentinel &amp; LetsVibeAI.
                    </p>
                  </div>
                  <img
                    src={BRAND_ASSETS.logoMark}
                    alt="Monarch winged lions emblem"
                    className="hidden h-14 w-14 shrink-0 object-contain sm:block"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column portfolio proof strip below hero split */}
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#A9C7F2]/14 bg-[#A9C7F2]/14 lg:grid-cols-4">
            <div className="bg-[#0C1B3A] p-5">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#F4F7FC]">
                09
              </p>
              <p className="mt-1 text-xs text-[#9BB0CF]">
                Flagship Agent &amp; Vertical Platforms
              </p>
            </div>
            <div className="bg-[#0C1B3A] p-5">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#F4F7FC]">
                50 + DC
              </p>
              <p className="mt-1 text-xs text-[#9BB0CF]">
                States Indexed in Healthie Clinics
              </p>
            </div>
            <div className="bg-[#0C1B3A] p-5">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#F4F7FC]">
                10 Modules
              </p>
              <p className="mt-1 text-xs text-[#9BB0CF]">
                Free AI Training on LetsVibeAI
              </p>
            </div>
            <div className="bg-[#0C1B3A] p-5">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#D4AF37]">
                100%
              </p>
              <p className="mt-1 text-xs text-[#9BB0CF]">
                People-First Consumer Focus
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: INTERACTIVE TOOLS & PLATFORMS HORIZONTAL SLIDER */}
      <ToolsSlider products={SLIDER_PRODUCTS} onSelectProduct={onSelectProduct} />

      {/* BAND 3: FILTERABLE ASYMMETRIC PORTFOLIO DIRECTORY */}
      <section className="border-b border-[#A9C7F2]/14 bg-[#060D1F] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="mb-2.5 text-sm font-medium text-[#A9C7F2]">
                Complete Portfolio Directory
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
                Every vertical AI application at a glance
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] p-1"
              role="tablist"
              aria-label="Filter portfolio by vertical"
            >
              {GRID_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => {
              const isFeaturedWide = activeCategory === 'All' && index === 0;
              return (
                <article
                  key={product.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] transition-transform duration-200 monarch-ease hover:-translate-y-1 hover:border-[#D4AF37]/40 ${
                    isFeaturedWide ? 'md:col-span-2 lg:col-span-2 lg:flex-row' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    className={`block text-left ${
                      isFeaturedWide ? 'lg:w-[48%] shrink-0' : 'w-full'
                    }`}
                  >
                    <ProductVisualPlate
                      product={product}
                      aspectClass={
                        isFeaturedWide ? 'aspect-[16/10] lg:h-full lg:aspect-auto' : 'aspect-[16/9]'
                      }
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-xs text-[#9BB0CF]">
                        <span className="font-mono tabular-nums">{product.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.role}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product.id)}
                        className="mb-2.5 block text-left font-display text-2xl font-semibold tracking-tight text-[#F4F7FC] transition-colors group-hover:text-[#E5C158]"
                      >
                        {product.name}
                      </button>

                      <p className="text-sm leading-relaxed text-[#B8C7E0]">
                        {product.shortSummary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#A9C7F2]/12 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F7FC] whitespace-nowrap hover:text-[#D4AF37]"
                      >
                        <span>Read Full Writeup</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      {product.externalUrl ? (
                        <a
                          href={product.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#D4AF37] whitespace-nowrap hover:text-[#E5C158]"
                        >
                          <span>{product.displayDomain}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAskAgentAboutProduct(product)}
                          className="inline-flex items-center gap-1 text-sm font-medium text-[#D4AF37] whitespace-nowrap hover:text-[#E5C158]"
                        >
                          <span>Launch Live Agent</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('compare')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#A9C7F2]/24 bg-[#0C1B3A] px-6 py-2.5 text-sm font-medium text-[#F4F7FC] whitespace-nowrap transition-colors hover:border-[#D4AF37]/50 hover:text-[#E5C158]"
            >
              <span>Compare All Platforms Side by Side</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* BAND 4: LIVE MONARCH AGENT LAUNCHER SPOTLIGHT */}
      <section className="border-b border-[#A9C7F2]/14 bg-[#08132B] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="mb-2.5 text-sm font-medium text-[#D4AF37]">
                Live Personal Intelligence · Monarch Agent
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
                Ask Monarch Agent where to start
              </h2>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#C6D4EA]">
                Not sure which Monarch platform fits your goal today? Ask Monarch Agent in
                plain English—it understands every tool across our portfolio and guides you
                straight to the right live site.
              </p>

              <form onSubmit={handleQuickPromptSubmit} className="mt-7 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="home-quick-agent" className="sr-only">
                  Ask Monarch Agent a question
                </label>
                <input
                  id="home-quick-agent"
                  type="text"
                  value={quickPrompt}
                  onChange={(e) => setQuickPrompt(e.target.value)}
                  placeholder="Example: Help me find free clinics or learn vibe coding..."
                  className="min-h-[48px] flex-1 rounded-md border border-[#A9C7F2]/22 bg-[#060D1F] px-4 text-sm text-[#F4F7FC] placeholder:text-[#6B82A6] focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#D4AF37] px-6 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors hover:bg-[#E5C158]"
                >
                  <span>Ask Monarch</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg border border-[#A9C7F2]/16 bg-[#0C1B3A] p-6 sm:p-7">
                <p className="mb-4 font-mono text-xs text-[#9BB0CF]">
                  Try a live question with Monarch Agent
                </p>
                <div className="space-y-2.5">
                  {QUICK_AGENT_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => onAskAgentWithPrompt(q)}
                      className="group flex w-full items-center justify-between gap-4 rounded-md border border-[#A9C7F2]/14 bg-[#060D1F]/70 px-4 py-3.5 text-left text-sm text-[#D8E2F2] transition-colors duration-150 hover:border-[#D4AF37]/50 hover:text-[#F4F7FC]"
                    >
                      <span>{q}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#9BB0CF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#D4AF37]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5: HOLDING COMPANY PHILOSOPHY & SINGLE-OPEN FAQ */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Philosophy Manifesto */}
            <div className="lg:col-span-5">
              <p className="mb-2.5 text-sm font-medium text-[#A9C7F2]">
                Holding Company Philosophy
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
                Built under {COMPANY_INFO.parentCompany}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#C6D4EA]">
                {COMPANY_INFO.advocacy}
              </p>

              <div className="mt-8 space-y-5 border-t border-[#A9C7F2]/14 pt-6">
                {PHILOSOPHY_PILLARS.slice(0, 2).map((pillar) => (
                  <div key={pillar.index}>
                    <h3 className="font-display text-base font-semibold text-[#F4F7FC]">
                      {pillar.index}. {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#B8C7E0]">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('philosophy')}
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#D4AF37] hover:text-[#E5C158]"
              >
                <span>Read Full Holding Manifesto &amp; Contact</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Hitbox-style single-open FAQ preview */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] p-6 sm:p-8">
                <p className="mb-2 text-xs font-medium text-[#A9C7F2]">
                  Common Questions
                </p>
                <h3 className="mb-6 font-display text-2xl font-semibold text-[#F4F7FC]">
                  How Monarch works
                </h3>

                <div className="divide-y divide-[#A9C7F2]/12 border-t border-[#A9C7F2]/12">
                  {FAQ_ITEMS.slice(0, 5).map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.question}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                          aria-expanded={isOpen}
                          className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left"
                        >
                          <span className="font-display text-sm font-medium text-[#F4F7FC] sm:text-base">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#A9C7F2] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#D4AF37]' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="pb-5 pr-6 text-sm leading-relaxed text-[#B8C7E0]">
                            {item.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
