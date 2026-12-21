import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  BRAND_ASSETS,
  COMPANY_INFO,
  FAQ_ITEMS,
  MONARCH_PRODUCTS,
  PHILOSOPHY_PILLARS,
  ProductCategory,
  VERTICAL_OFFERINGS,
} from '../data/monarchCatalog';
import { ToolsSlider } from './ToolsSlider';
import { AppView } from './Header';

interface HomeViewProps {
  onSelectProduct: (productId: string) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenCategory: (category: ProductCategory) => void;
}

export function HomeView({
  onSelectProduct,
  onNavigate,
  onOpenCategory,
}: HomeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#060D1F]">
      {/* SECTION 1 (Director 2 / Velmoraine): INSET FULL-BLEED ROUNDED HERO CARD */}
      <section className="px-4 pt-5 pb-12 sm:px-6 lg:pt-6 lg:pb-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="relative min-h-[560px] overflow-hidden rounded-2xl border border-[#A9C7F2]/16 bg-[#0C1B3A] lg:min-h-[640px]">
            {!heroImgFailed ? (
              <img
                src={BRAND_ASSETS.heroImage}
                alt="Minimalist obsidian-navy civic landmark illuminated with brushed gold architectural lines at twilight"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div
                className="absolute inset-0 h-full w-full"
                style={{
                  background:
                    'radial-gradient(circle at 75% 25%, rgba(212,175,55,0.22), transparent 55%), linear-gradient(135deg, #102D69 0%, #060D1F 100%)',
                }}
              />
            )}

            {/* Measured editorial scrim ensuring crisp WCAG AA legibility */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060D1F]/92 via-[#060D1F]/72 to-[#060D1F]/28"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1F]/88 via-transparent to-[#060D1F]/20"
              aria-hidden="true"
            />

            <div className="relative z-10 flex min-h-[560px] flex-col justify-between p-8 sm:p-12 lg:min-h-[640px] lg:p-16">
              {/* Top hero meta */}
              <div className="flex items-center justify-between gap-4">
                <p className="text-[13px] font-medium text-[#D4AF37]">
                  {COMPANY_INFO.name} · {COMPANY_INFO.parentCompany}
                </p>
                <img
                  src={BRAND_ASSETS.logoMark}
                  alt="Monarch winged lions emblem"
                  className="hidden h-12 w-12 object-contain sm:block"
                />
              </div>

              {/* Center/Bottom hero copy & CTA */}
              <div className="mt-16 max-w-3xl">
                <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-semibold leading-[1.04] tracking-tight text-[#F4F7FC]">
                  {COMPANY_INFO.primaryMantra}.
                </h1>

                <p className="mt-5 text-lg font-medium text-[#D4AF37] sm:text-xl">
                  {COMPANY_INFO.motto} — “{COMPANY_INFO.secondaryMantra}”
                </p>

                <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#D8E2F2] sm:text-lg">
                  {COMPANY_INFO.overview}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#portfolio-slider"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Explore Platforms</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#F4F7FC]/25 bg-[#060D1F]/55 px-6 py-3 text-sm font-medium text-[#F4F7FC] whitespace-nowrap backdrop-blur-sm transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#E5C158]"
                  >
                    <span>Our Philosophy</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 (Director 2 / Velmoraine): INTRO & STATS */}
      <section className="border-y border-[#A9C7F2]/12 bg-[#060D1F] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="mb-3 text-[13px] font-medium text-[#D4AF37]">
                Who We Help
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-5xl sm:leading-[1.08]">
                Super intelligence, guided by purpose.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="max-w-[60ch] text-base leading-relaxed text-[#C6D4EA] sm:text-lg">
                Everyday decisions about healthcare, courts, local government, credit,
                markets, and personal well-being deserve clarity—not paywalls or
                bureaucratic friction. Every platform in Monarch is built to hand real
                capability straight to the individual.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#A9C7F2]/14 pt-10 lg:grid-cols-4">
            <div>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#F4F7FC] sm:text-5xl">
                08
              </p>
              <p className="mt-2 text-sm text-[#9BB0CF]">
                Live Vertical Consumer Platforms
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#F4F7FC] sm:text-5xl">
                50 + DC
              </p>
              <p className="mt-2 text-sm text-[#9BB0CF]">
                States Covered in Healthie Clinics
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#F4F7FC] sm:text-5xl">
                10
              </p>
              <p className="mt-2 text-sm text-[#9BB0CF]">
                Free Hands-On Modules on LetsVibeAI
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#D4AF37] sm:text-5xl">
                100%
              </p>
              <p className="mt-2 text-sm text-[#9BB0CF]">
                People-First Consumer Mission
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE TOOLS & PLATFORMS HORIZONTAL SLIDER */}
      <ToolsSlider
        products={MONARCH_PRODUCTS}
        onSelectProduct={onSelectProduct}
        onViewAll={() => onNavigate('platforms')}
      />

      {/* SECTION 4 (Director 2 / Velmoraine): WHAT WE OFFER — VERTICAL DOMAINS */}
      <section className="border-b border-[#A9C7F2]/12 bg-[#08132B] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-[13px] font-medium text-[#D4AF37]">
                What We Build
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-5xl sm:leading-[1.08]">
                A complete perspective across everyday life.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('compare')}
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-[#D4AF37] whitespace-nowrap hover:text-[#E5C158] lg:self-auto"
            >
              <span>Compare All Platforms</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {VERTICAL_OFFERINGS.map((vertical) => (
              <article
                key={vertical.index}
                className="group flex flex-col justify-between rounded-2xl border border-[#A9C7F2]/14 bg-[#0C1B3A] p-7 transition-colors duration-200 hover:border-[#D4AF37]/45"
              >
                <div>
                  <p className="mb-4 font-mono text-xs tabular-nums text-[#D4AF37]">
                    {vertical.index}.
                  </p>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F7FC]">
                    {vertical.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[#A9C7F2]">
                    {vertical.platformsLabel}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#B8C7E0]">
                    {vertical.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCategory(vertical.category)}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F7FC] whitespace-nowrap transition-colors group-hover:text-[#D4AF37]"
                >
                  <span>Browse Vertical</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 (Director 2 / Velmoraine): WHY CHOOSE MONARCH */}
      <section className="border-b border-[#A9C7F2]/12 bg-[#060D1F] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-3 text-[13px] font-medium text-[#D4AF37]">
                Why Monarch
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-5xl sm:leading-[1.08]">
                Thoughtful tools. Clear decisions.
              </h2>
              <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-[#C6D4EA]">
                Every Monarch product is engineered around your autonomy, real public data,
                and plain-spoken utility—so super intelligence works for your household.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-2xl border border-[#A9C7F2]/14 bg-[#0C1B3A] p-7"
                >
                  <p className="mb-3 font-mono text-xs tabular-nums text-[#D4AF37]">
                    {pillar.index}.
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#F4F7FC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8C7E0]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 (Director 2 / Velmoraine): WHO WE ARE — DIAMITANI INDUSTRIES & LEADERSHIP */}
      <section className="border-b border-[#A9C7F2]/12 bg-[#08132B] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-[#A9C7F2]/16 bg-[#0C1B3A]">
                {!aboutImgFailed ? (
                  <img
                    src={BRAND_ASSETS.aboutPavilionImage}
                    alt="Modern glass and slate pavilion reflecting calmly over twilight water"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-[#0C1B3A]" />
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1F]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#F4F7FC]">
                      {COMPANY_INFO.founderName}
                    </p>
                    <p className="text-sm text-[#A9C7F2]">
                      {COMPANY_INFO.founderTitle} · {COMPANY_INFO.parentCompany}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
              <div>
                <p className="mb-3 text-[13px] font-medium text-[#D4AF37]">
                  Who We Are
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                  A trusted holding company built for human agency.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#C6D4EA]">
                  {COMPANY_INFO.overview}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#B8C7E0]">
                  {COMPANY_INFO.advocacy}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#A9C7F2]/14 pt-6">
                <div className="text-sm">
                  <span className="block text-xs text-[#9BB0CF]">Owned &amp; Operated By</span>
                  <span className="font-medium text-[#F4F7FC]">
                    {COMPANY_INFO.parentCompany}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#D4AF37] hover:text-[#E5C158]"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 (Director 2 / Velmoraine): FAQ */}
      <section className="border-b border-[#A9C7F2]/12 bg-[#060D1F] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-3 text-[13px] font-medium text-[#D4AF37]">FAQ</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
                Questions, answered clearly.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B8C7E0] sm:text-base">
                The essentials of Monarch Super Intelligent Holdings, accessing our
                platforms, and connecting with Diamitani Industries, Inc.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#A9C7F2]/14 border-y border-[#A9C7F2]/14">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                        aria-expanded={isOpen}
                        className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]"
                      >
                        <span className="font-display text-base font-medium text-[#F4F7FC] sm:text-lg">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#A9C7F2] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#D4AF37]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-[#B8C7E0] sm:text-base">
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
      </section>

      {/* SECTION 8 (Director 2 / Velmoraine): ROUNDED CONTACT CTA CARD */}
      <section className="px-4 py-20 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#0C1B3A] p-8 sm:p-14 lg:p-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="mb-3 text-[13px] font-medium text-[#D4AF37]">
                  Get in Touch
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-5xl sm:leading-[1.08]">
                  Your next move starts with a conversation.
                </h2>
                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#C6D4EA]">
                  Reach out to Monarch Super Intelligent Holdings and Diamitani Industries,
                  Inc. for partnerships, community deployments, press, or AI training
                  workshops.
                </p>
              </div>

              <div className="flex lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C158]"
                >
                  <span>Contact Monarch</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
