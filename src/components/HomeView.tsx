import { useState, FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Mail } from 'lucide-react';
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
  const featured = MONARCH_PRODUCTS[0];
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [quickEmailSubject, setQuickEmailSubject] = useState('');
  const [quickEmailBody, setQuickEmailBody] = useState('');

  const handleQuickMailto = (e: FormEvent) => {
    e.preventDefault();
    const subject =
      quickEmailSubject.trim() || 'Inquiry for Monarch Super Intelligent Holdings';
    const body =
      quickEmailBody.trim() ||
      'Hi Patrick,\n\nI am reaching out regarding Monarch Super Intelligent Holdings.';
    window.location.href = `mailto:${COMPANY_INFO.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="bg-[#FAF7F0]">
      {/* SECTION 1: light split hero */}
      <section className="px-6 pt-12 pb-14 lg:pt-20 lg:pb-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#8A6A0F]">
              {COMPANY_INFO.name} · {COMPANY_INFO.parentCompany}
            </p>
            <h1 className="mt-5 font-display text-[clamp(3rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-tight text-[#14213D]">
              {COMPANY_INFO.heroHeadline}
            </h1>
            <p className="mt-5 font-display text-xl italic text-[#8A6A0F] sm:text-2xl">
              {COMPANY_INFO.heroSubheadline}
            </p>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#45536E] sm:text-lg">
              {COMPANY_INFO.heroBody}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio-slider"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#14213D] px-7 py-3 text-sm font-semibold text-[#FAF7F0] whitespace-nowrap transition-colors hover:bg-[#22345F]"
              >
                <span>Explore Platforms</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#14213D]/25 px-7 py-3 text-sm font-medium text-[#14213D] whitespace-nowrap transition-colors hover:border-[#14213D]"
              >
                Our Philosophy
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            {!heroImgFailed && (
              <img
                src={BRAND_ASSETS.heroImage}
                alt="Diverse everyday professionals collaborating in a sunlit architectural atrium"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="aspect-[4/3] w-full rounded-[28px] object-cover object-[72%_center] shadow-[0_30px_70px_-30px_rgba(20,33,61,0.45)]"
              />
            )}
          </div>
        </div>
      </section>

      {/* Featured company */}
      {featured && (
        <section className="px-4 pb-16 sm:px-6 lg:pb-24">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 overflow-hidden rounded-[28px] border border-[#8A6A0F]/30 bg-[#FFFFFF] lg:grid-cols-2">
            <img src={featured.imageUrl} alt={featured.imageAlt} className="h-full min-h-[260px] w-full object-cover" />
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#B3202A]">Featured company</p>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#14213D] sm:text-5xl">{featured.name}</h2>
              <p className="mt-4 font-display text-xl text-[#14213D]">{featured.headline}</p>
              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[#45536E]">{featured.shortSummary}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={featured.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#B3202A] px-7 text-sm font-semibold text-[#FFFFFF] hover:bg-[#8F1821]"
                >
                  <span>Visit {featured.name}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectProduct(featured.id)}
                  className="inline-flex min-h-[48px] items-center rounded-full border border-[#14213D]/25 px-7 text-sm font-medium text-[#14213D] hover:border-[#14213D]"
                >
                  Read Writeup
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2 (Director 2 / Velmoraine): INTRO & STATS */}
      <section className="border-y border-[#14213D]/12 bg-[#FAF7F0] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">
                Who We Help
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-5xl sm:leading-[1.08]">
                Super intelligence, guided by purpose.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="max-w-[60ch] text-base leading-relaxed text-[#3A4763] sm:text-lg">
                Everyday decisions about music careers, healthcare, personal well-being,
                credit, markets, local government, and courts deserve clarity—not paywalls or
                bureaucratic friction. Every platform in Monarch is built to hand real
                capability straight to the individual.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#14213D]/14 pt-10 lg:grid-cols-4">
            <div>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#14213D] sm:text-5xl">
                {String(MONARCH_PRODUCTS.length).padStart(2, '0')}
              </p>
              <p className="mt-2 text-sm text-[#5B6880]">
                Live Vertical Platforms
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#14213D] sm:text-5xl">
                50 + DC
              </p>
              <p className="mt-2 text-sm text-[#5B6880]">
                States in Healthie &amp; Stage Path
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#14213D] sm:text-5xl">
                24,751
              </p>
              <p className="mt-2 text-sm text-[#5B6880]">
                Curated Outlets on Submissionly
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#8A6A0F] sm:text-5xl">
                100%
              </p>
              <p className="mt-2 text-sm text-[#5B6880]">
                People-First Consumer &amp; Creator Mission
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
      <section className="border-b border-[#14213D]/12 bg-[#F1ECE0] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">
                What We Build
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-5xl sm:leading-[1.08]">
                A complete perspective across everyday life.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('compare')}
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-[#8A6A0F] whitespace-nowrap hover:text-[#6F540A] lg:self-auto"
            >
              <span>Compare All Platforms</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VERTICAL_OFFERINGS.map((vertical) => (
              <article
                key={vertical.index}
                className="group flex flex-col justify-between rounded-2xl border border-[#14213D]/14 bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#D4AF37]/45"
              >
                <div>
                  <p className="mb-4 font-mono text-xs tabular-nums text-[#8A6A0F]">
                    {vertical.index}.
                  </p>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#14213D]">
                    {vertical.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[#4A5A7A]">
                    {vertical.platformsLabel}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#45536E]">
                    {vertical.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCategory(vertical.category)}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#14213D] whitespace-nowrap transition-colors group-hover:text-[#8A6A0F]"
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
      <section className="border-b border-[#14213D]/12 bg-[#FAF7F0] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">
                Why Monarch
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-5xl sm:leading-[1.08]">
                Thoughtful tools. Clear decisions.
              </h2>
              <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-[#3A4763]">
                Every Monarch product is engineered around your autonomy, real public data,
                and plain-spoken utility—so super intelligence works for your household.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-2xl border border-[#14213D]/14 bg-[#FFFFFF] p-7"
                >
                  <p className="mb-3 font-mono text-xs tabular-nums text-[#8A6A0F]">
                    {pillar.index}.
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#14213D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#45536E]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 (Director 2 / Velmoraine): WHO WE ARE — DIAMITANI INDUSTRIES & LEADERSHIP */}
      <section className="border-b border-[#14213D]/12 bg-[#F1ECE0] py-20 lg:py-28">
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
                <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">
                  Who We Are
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                  A trusted holding company built for human agency.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#3A4763]">
                  {COMPANY_INFO.overview}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#45536E]">
                  {COMPANY_INFO.advocacy}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#14213D]/14 pt-6">
                <div className="text-sm">
                  <span className="block text-xs text-[#5B6880]">Owned &amp; Operated By</span>
                  <span className="font-medium text-[#14213D]">
                    {COMPANY_INFO.parentCompany}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#8A6A0F] hover:text-[#6F540A]"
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
      <section className="border-b border-[#14213D]/12 bg-[#FAF7F0] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">FAQ</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-4xl">
                Questions, answered clearly.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#45536E] sm:text-base">
                The essentials of Monarch Super Intelligent Holdings, accessing our
                platforms, and connecting with Diamitani Industries, Inc.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#14213D]/14 border-y border-[#14213D]/14">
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
                        <span className="font-display text-base font-medium text-[#14213D] sm:text-lg">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#4A5A7A] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#8A6A0F]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-[#45536E] sm:text-base">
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

      {/* SECTION 8 (Director 2 / Velmoraine): ROUNDED CONTACT CTA CARD + DIRECT MAILTO */}
      <section className="px-4 py-20 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#FFFFFF] p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">
                  Get in Touch
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-5xl sm:leading-[1.08]">
                  Your next move starts with a conversation.
                </h2>
                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#3A4763]">
                  Book time directly on Calendly or send a direct message to Patrick
                  Diamitani regarding Monarch Super Intelligent Holdings, partnerships, or
                  LetsVibeAI team training.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={COMPANY_INFO.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#14213D] whitespace-nowrap transition-colors duration-200 hover:bg-[#E5C158]"
                  >
                    <span>Get in Touch on Calendly</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={`mailto:${COMPANY_INFO.contactEmail}?subject=${encodeURIComponent(
                      'Inquiry — Monarch Super Intelligent Holdings'
                    )}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#14213D]/24 bg-[#FAF7F0]/65 px-5 py-3 text-sm font-medium text-[#14213D] whitespace-nowrap transition-colors hover:border-[#D4AF37]/60 hover:text-[#6F540A]"
                  >
                    <Mail className="h-4 w-4 text-[#8A6A0F]" />
                    <span>{COMPANY_INFO.contactEmail}</span>
                  </a>
                </div>
              </div>

              {/* Direct mailto message box */}
              <form
                onSubmit={handleQuickMailto}
                className="rounded-xl border border-[#14213D]/16 bg-[#FAF7F0]/75 p-6 sm:p-7 lg:col-span-6"
              >
                <p className="mb-4 text-xs font-medium text-[#4A5A7A]">
                  Send a direct message · {COMPANY_INFO.contactEmail}
                </p>
                <div className="space-y-3.5">
                  <div>
                    <label htmlFor="home-mail-subject" className="sr-only">
                      Subject
                    </label>
                    <input
                      id="home-mail-subject"
                      type="text"
                      value={quickEmailSubject}
                      onChange={(e) => setQuickEmailSubject(e.target.value)}
                      placeholder="Subject (e.g., Partnership, Media, Platform Inquiry)"
                      className="min-h-[44px] w-full rounded-lg border border-[#14213D]/18 bg-[#FFFFFF] px-3.5 text-sm text-[#14213D] placeholder:text-[#6B7690] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-mail-body" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="home-mail-body"
                      rows={3}
                      value={quickEmailBody}
                      onChange={(e) => setQuickEmailBody(e.target.value)}
                      placeholder="Write your message to Patrick Diamitani..."
                      className="w-full rounded-lg border border-[#14213D]/18 bg-[#FFFFFF] p-3.5 text-sm text-[#14213D] placeholder:text-[#6B7690] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/60 bg-[#D4AF37]/12 px-5 py-2.5 text-sm font-semibold text-[#6F540A] whitespace-nowrap transition-colors hover:bg-[#D4AF37] hover:text-[#14213D]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open Email Message</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="text-xs font-medium text-[#5B6880] hover:text-[#14213D]"
                    >
                      Full Contact Page →
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
