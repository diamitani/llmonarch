import { useState, FormEvent } from 'react';
import { ChevronDown, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  BRAND_ASSETS,
  COMPANY_INFO,
  FAQ_ITEMS,
  PHILOSOPHY_PILLARS,
} from '../data/monarchCatalog';

interface PhilosophyContactViewProps {
  onOpenAgent: () => void;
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

export function PhilosophyContactView({ onOpenAgent }: PhilosophyContactViewProps) {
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

  return (
    <div className="bg-[#060D1F]">
      {/* Holding Company Manifesto Hero */}
      <section className="border-b border-[#A9C7F2]/14 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="mb-3 text-sm font-medium text-[#A9C7F2]">
                {COMPANY_INFO.parentCompany} · Holding Company Philosophy
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F4F7FC] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
                {COMPANY_INFO.primaryMantra}
              </h1>
              <p className="mt-6 max-w-[66ch] text-base leading-relaxed text-[#C6D4EA] sm:text-lg">
                {COMPANY_INFO.overview}
              </p>
              <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[#B8C7E0]">
                {COMPANY_INFO.advocacy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#A9C7F2]/14 pt-6 text-sm text-[#D8E2F2]">
                <div>
                  <span className="block text-xs text-[#9BB0CF]">Holding Company</span>
                  <span className="font-medium text-[#F4F7FC]">{COMPANY_INFO.name}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#9BB0CF]">Owned & Operated By</span>
                  <span className="font-medium text-[#F4F7FC]">
                    {COMPANY_INFO.parentCompany}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#9BB0CF]">Leadership</span>
                  <span className="font-medium text-[#F4F7FC]">
                    {COMPANY_INFO.founderName}, {COMPANY_INFO.founderTitle}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="flex flex-col items-center rounded-lg border border-[#A9C7F2]/18 bg-[#0C1B3A] p-8 text-center">
                <img
                  src={BRAND_ASSETS.logoLockup}
                  alt="Monarch winged lions lockup"
                  className="h-44 w-44 object-contain"
                />
                <p className="mt-6 font-display text-lg font-semibold text-[#F4F7FC]">
                  “{COMPANY_INFO.secondaryMantra}”
                </p>
                <p className="mt-2 text-xs text-[#A9C7F2]">
                  Motto · {COMPANY_INFO.motto}
                </p>
                <button
                  type="button"
                  onClick={onOpenAgent}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#D4AF37] hover:text-[#E5C158]"
                >
                  <span>Speak with Monarch Agent</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four editorial pillars */}
      <section className="border-b border-[#A9C7F2]/14 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2.5 text-sm font-medium text-[#A9C7F2]">
              Guiding Principles
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
              Why we build vertical AI for everyday people
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] p-8"
              >
                <p className="mb-3 font-mono text-xs tabular-nums text-[#D4AF37]">
                  {pillar.index}.
                </p>
                <h3 className="mb-3 font-display text-xl font-semibold text-[#F4F7FC]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#B8C7E0] sm:text-base">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Hitbox-style Single-Open FAQ Accordion */}
      <section className="border-b border-[#A9C7F2]/14 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-2.5 text-sm font-medium text-[#A9C7F2]">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC]">
                Clear answers about Monarch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B8C7E0]">
                How our holding company works, how to launch each vertical platform, and how
                we keep people in command.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#A9C7F2]/14 border-y border-[#A9C7F2]/14">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        onClick={() => handleFaqToggle(idx)}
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
                        <div className="pb-6 pr-8 text-sm leading-relaxed text-[#B8C7E0] sm:text-base">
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

      {/* Validated Client-Side Contact Section */}
      <section id="contact-section" className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-2.5 text-sm font-medium text-[#A9C7F2]">
                Contact · {COMPANY_INFO.parentCompany}
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
                Connect with Monarch Super Intelligent Holdings
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B8C7E0] sm:text-base">
                Reach out regarding holding company partnerships, media inquiries, community
                rollouts for Healthie or Civic Pie, or team AI workshops through LetsVibeAI.
              </p>

              <dl className="mt-8 space-y-4 border-t border-[#A9C7F2]/14 pt-6 text-sm">
                <div>
                  <dt className="text-xs text-[#9BB0CF]">Corporate Entity</dt>
                  <dd className="mt-0.5 font-medium text-[#F4F7FC]">
                    {COMPANY_INFO.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#9BB0CF]">Parent Organization</dt>
                  <dd className="mt-0.5 font-medium text-[#F4F7FC]">
                    {COMPANY_INFO.parentCompany}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#9BB0CF]">President & Founder</dt>
                  <dd className="mt-0.5 font-medium text-[#F4F7FC]">
                    {COMPANY_INFO.founderName}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#A9C7F2]/16 bg-[#0C1B3A] p-7 sm:p-9">
                {submittedReceipt ? (
                  <div className="py-6">
                    <CheckCircle2 className="h-9 w-9 text-[#D4AF37]" />
                    <h3 className="mt-4 font-display text-2xl font-semibold text-[#F4F7FC]">
                      Message received, {submittedReceipt.name}
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#B8C7E0]">
                      Your inquiry regarding{' '}
                      <span className="text-[#F4F7FC]">{submittedReceipt.topic}</span> was
                      confirmed at {submittedReceipt.timestamp}. Thank you for connecting
                      with Monarch Super Intelligent Holdings and Diamitani Industries, Inc.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedReceipt(null)}
                      className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#A9C7F2]/24 px-5 py-2 text-sm font-medium text-[#F4F7FC] hover:border-[#D4AF37]/50 hover:text-[#E5C158]"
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
                          className="mb-1.5 block text-xs font-medium text-[#D8E2F2]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Jordan Taylor"
                          className="min-h-[44px] w-full rounded-md border border-[#A9C7F2]/20 bg-[#060D1F] px-3.5 text-sm text-[#F4F7FC] placeholder:text-[#6B82A6] focus:border-[#D4AF37] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-amber-300">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-[#D8E2F2]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@domain.com"
                          className="min-h-[44px] w-full rounded-md border border-[#A9C7F2]/20 bg-[#060D1F] px-3.5 text-sm text-[#F4F7FC] placeholder:text-[#6B82A6] focus:border-[#D4AF37] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-amber-300">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="mb-1.5 block text-xs font-medium text-[#D8E2F2]"
                      >
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="min-h-[44px] w-full rounded-md border border-[#A9C7F2]/20 bg-[#060D1F] px-3.5 text-sm text-[#F4F7FC] focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Partnership & Press">Partnership & Press</option>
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
                        className="mb-1.5 block text-xs font-medium text-[#D8E2F2]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us how we can collaborate or support your community..."
                        className="w-full rounded-md border border-[#A9C7F2]/20 bg-[#060D1F] p-3.5 text-sm text-[#F4F7FC] placeholder:text-[#6B82A6] focus:border-[#D4AF37] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-amber-300">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#060D1F] whitespace-nowrap transition-colors duration-150 hover:bg-[#E5C158]"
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
