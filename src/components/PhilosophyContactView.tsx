import { useState, FormEvent } from 'react';
import { ChevronDown, CheckCircle2, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import {
  BRAND_ASSETS,
  COMPANY_INFO,
  FAQ_ITEMS,
  MONARCH_PRODUCTS,
  PHILOSOPHY_PILLARS,
} from '../data/monarchCatalog';

interface PhilosophyContactViewProps {
  mode: 'about' | 'contact';
  onExplorePlatforms: () => void;
  onGoToContact: () => void;
}

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  topic: 'General Inquiry',
  message: '',
};

export function PhilosophyContactView({
  mode,
  onExplorePlatforms,
  onGoToContact,
}: PhilosophyContactViewProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    name: string;
    topic: string;
    timestamp: string;
  } | null>(null);

  const handleFaqToggle = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = `[Monarch] ${form.topic} — ${form.name.trim()}`;
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTopic: ${form.topic}\n\n${form.message.trim()}`;
    const mailtoHref = `mailto:${COMPANY_INFO.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoHref;

    setSubmittedReceipt({
      name: form.name.trim(),
      topic: form.topic,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setForm(INITIAL_FORM);
  };

  if (mode === 'contact') {
    return (
      <div className="bg-[#FAF7F0]">
        {/* Director 2 / Velmoraine Contact Card Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">
                  Contact · {COMPANY_INFO.parentCompany}
                </p>
                <h1 className="font-display text-4xl font-semibold tracking-tight text-[#14213D] sm:text-5xl lg:leading-[1.08]">
                  Let’s start a conversation.
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#3A4763]">
                  Reach out to Monarch Super Intelligent Holdings for holding company
                  partnerships, media inquiries, community rollouts for Healthie or Civic
                  Pie, or AI builder workshops through LetsVibeAI.
                </p>

                <div className="mt-10 rounded-2xl border border-[#14213D]/14 bg-[#FFFFFF] p-7">
                  <div className="flex items-center gap-4 border-b border-[#14213D]/12 pb-5">
                    <img
                      style={{ filter: "brightness(0.5) saturate(1.6)" }}
            src={BRAND_ASSETS.logoMark}
                      alt="Monarch winged lions emblem"
                      className="h-12 w-12 object-contain"
                    />
                    <div>
                      <p className="font-display text-base font-semibold text-[#14213D]">
                        {COMPANY_INFO.name}
                      </p>
                      <p className="text-xs text-[#4A5A7A]">{COMPANY_INFO.motto}</p>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="text-xs text-[#5B6880]">Owned &amp; Operated By</dt>
                      <dd className="mt-0.5 font-medium text-[#14213D]">
                        {COMPANY_INFO.parentCompany}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#5B6880]">President &amp; Founder</dt>
                      <dd className="mt-0.5 font-medium text-[#14213D]">
                        {COMPANY_INFO.founderName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#5B6880]">Direct Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${COMPANY_INFO.contactEmail}`}
                          className="inline-flex items-center gap-1.5 font-medium text-[#8A6A0F] hover:text-[#6F540A]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>{COMPANY_INFO.contactEmail}</span>
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#5B6880]">Schedule a Call</dt>
                      <dd className="mt-1">
                        <a
                          href={COMPANY_INFO.calendlyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#14213D] transition-colors hover:bg-[#E5C158]"
                        >
                          <span>Get in Touch on Calendly</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#14213D]/18 bg-[#FFFFFF] p-8 sm:p-10">
                  {submittedReceipt ? (
                    <div className="py-8">
                      <CheckCircle2 className="h-10 w-10 text-[#8A6A0F]" />
                      <h2 className="mt-4 font-display text-2xl font-semibold text-[#14213D]">
                        Message received, {submittedReceipt.name}
                      </h2>
                      <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#45536E]">
                        Your email draft to{' '}
                        <a
                          href={`mailto:${COMPANY_INFO.contactEmail}`}
                          className="text-[#8A6A0F] underline underline-offset-2"
                        >
                          {COMPANY_INFO.contactEmail}
                        </a>{' '}
                        regarding{' '}
                        <span className="text-[#14213D]">{submittedReceipt.topic}</span> was
                        opened at {submittedReceipt.timestamp}. You can also schedule time
                        directly on{' '}
                        <a
                          href={COMPANY_INFO.calendlyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#8A6A0F] underline underline-offset-2"
                        >
                          Calendly
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedReceipt(null)}
                        className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#14213D]/24 px-5 py-2.5 text-sm font-medium text-[#14213D] hover:border-[#D4AF37]/50 hover:text-[#6F540A]"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-1.5 block text-xs font-medium text-[#2E3B56]"
                          >
                            Full Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Jordan Taylor"
                            className="min-h-[46px] w-full rounded-lg border border-[#14213D]/20 bg-[#FAF7F0] px-4 text-sm text-[#14213D] placeholder:text-[#6B7690] focus:border-[#D4AF37] focus:outline-none"
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs text-amber-300">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-1.5 block text-xs font-medium text-[#2E3B56]"
                          >
                            Email Address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@domain.com"
                            className="min-h-[46px] w-full rounded-lg border border-[#14213D]/20 bg-[#FAF7F0] px-4 text-sm text-[#14213D] placeholder:text-[#6B7690] focus:border-[#D4AF37] focus:outline-none"
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-amber-300">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="mb-1.5 block text-xs font-medium text-[#2E3B56]"
                        >
                          Inquiry Topic
                        </label>
                        <select
                          id="contact-topic"
                          value={form.topic}
                          onChange={(e) => setForm({ ...form, topic: e.target.value })}
                          className="min-h-[46px] w-full rounded-lg border border-[#14213D]/20 bg-[#FAF7F0] px-4 text-sm text-[#14213D] focus:border-[#D4AF37] focus:outline-none"
                        >
                          <option value="General Inquiry">General Inquiry</option>
                          <option value="Partnership & Press">Partnership &amp; Press</option>
                          <option value="Monarch Portfolio Platform">
                            Monarch Portfolio Platform
                          </option>
                          <option value="LetsVibeAI Team Training">
                            LetsVibeAI Team Training
                          </option>
                          <option value="Diamitani Industries, Inc.">
                            Diamitani Industries, Inc.
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-xs font-medium text-[#2E3B56]"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us how we can collaborate or support your community..."
                          className="w-full rounded-lg border border-[#14213D]/20 bg-[#FAF7F0] p-4 text-sm text-[#14213D] placeholder:text-[#6B7690] focus:border-[#D4AF37] focus:outline-none"
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-xs text-amber-300">{errors.message}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#14213D] whitespace-nowrap transition-colors duration-150 hover:bg-[#E5C158]"
                      >
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F0]">
      {/* Director 2 / Velmoraine About Hero */}
      <section className="border-b border-[#14213D]/12 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">
                About · {COMPANY_INFO.parentCompany}
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#14213D] sm:text-5xl lg:text-[60px] lg:leading-[1.06]">
                {COMPANY_INFO.primaryMantra}.
              </h1>
              <p className="mt-6 max-w-[66ch] text-base leading-relaxed text-[#3A4763] sm:text-lg">
                {COMPANY_INFO.overview}
              </p>
              <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[#45536E]">
                {COMPANY_INFO.advocacy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-8 border-t border-[#14213D]/14 pt-6 text-sm text-[#2E3B56]">
                <div>
                  <span className="block text-xs text-[#5B6880]">Holding Company</span>
                  <span className="font-medium text-[#14213D]">{COMPANY_INFO.name}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#5B6880]">Owned &amp; Operated By</span>
                  <span className="font-medium text-[#14213D]">
                    {COMPANY_INFO.parentCompany}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#5B6880]">Leadership</span>
                  <span className="font-medium text-[#14213D]">
                    {COMPANY_INFO.founderName}, {COMPANY_INFO.founderTitle}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="flex flex-col items-center rounded-2xl border border-[#14213D]/18 bg-[#FFFFFF] p-8 text-center">
                <img
                  style={{ filter: "brightness(0.5) saturate(1.6)" }}
            src={BRAND_ASSETS.logoLockup}
                  alt="Monarch winged lions lockup"
                  className="h-44 w-44 object-contain"
                />
                <p className="mt-6 font-display text-lg font-semibold text-[#14213D]">
                  “{COMPANY_INFO.secondaryMantra}”
                </p>
                <p className="mt-2 text-xs text-[#4A5A7A]">
                  Motto · {COMPANY_INFO.motto}
                </p>
                <button
                  type="button"
                  onClick={onExplorePlatforms}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#8A6A0F] hover:text-[#6F540A]"
                >
                  <span>Explore All {MONARCH_PRODUCTS.length} Platforms</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder bio */}
      <section id="founder" className="border-b border-[#14213D]/12 py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mb-2.5 text-[13px] font-medium text-[#8A6A0F]">About the Founder</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-4xl">
              {COMPANY_INFO.founderName}
            </h2>
            <p className="mt-2 text-sm text-[#5B6880]">{COMPANY_INFO.founderTitle} · Chicago</p>
          </div>
          <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-[#3A4763] sm:text-lg lg:col-span-8">
            <p>
              Patrick Diamitani is a builder working in AI, go-to-market and automation. He is the founder of
              Artispreneur, SalesGency and LetsVibeAI, and leads Monarch through Diamitani Industries.
            </p>
            <p>
              He is also an independent recording artist, performing as Pat Dia, and has produced the xlocal Music
              Series since 2018. Living the admin, royalty and booking side of an independent career is why
              artists come first at Monarch.
            </p>
            <p>
              He has also worked in sales and business development with teams including
              Groupon, Upwork, Asana and Uber for Business. He studied economics at St. John’s University.
            </p>
            <a
              href="https://www.linkedin.com/in/diamitani"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#14213D] px-7 text-sm font-semibold text-[#FAF7F0] hover:bg-[#22345F]"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Our Values (4 Pillars) */}
      <section className="border-b border-[#14213D]/12 bg-[#F1ECE0] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2.5 text-[13px] font-medium text-[#8A6A0F]">
              Our Values
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D] sm:text-4xl">
              Why we build vertical AI for everyday people
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="rounded-2xl border border-[#14213D]/14 bg-[#FFFFFF] p-8"
              >
                <p className="mb-3 font-mono text-xs tabular-nums text-[#8A6A0F]">
                  {pillar.index}.
                </p>
                <h3 className="mb-3 font-display text-xl font-semibold text-[#14213D]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#45536E] sm:text-base">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Single-Open FAQ */}
      <section className="border-b border-[#14213D]/12 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-2.5 text-[13px] font-medium text-[#8A6A0F]">FAQ</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#14213D]">
                Questions, answered clearly.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#45536E]">
                How Monarch Super Intelligent Holdings operates and how each vertical
                platform serves everyday users.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#14213D]/14 border-y border-[#14213D]/14">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        onClick={() => handleFaqToggle(idx)}
                        aria-expanded={isOpen}
                        className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left"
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
                        <div className="pb-6 pr-8 text-sm leading-relaxed text-[#45536E] sm:text-base">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col gap-6 rounded-2xl border border-[#D4AF37]/28 bg-[#FFFFFF] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2 text-[13px] font-medium text-[#8A6A0F]">
                Connect with Leadership
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#14213D] sm:text-3xl">
                Ready to connect with Diamitani Industries, Inc.?
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <a
                href={COMPANY_INFO.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#14213D] whitespace-nowrap hover:bg-[#E5C158]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#14213D]/24 px-5 py-3 text-sm font-medium text-[#14213D] whitespace-nowrap hover:border-[#D4AF37]/50 hover:text-[#6F540A]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
