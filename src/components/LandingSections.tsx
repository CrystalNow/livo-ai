import React, { useState } from 'react';
import {
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  PRICING_TIERS,
  USE_CASES,
} from '../data/livoData';
import { LivoMark } from './BrandLogos';

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  teamSize: string;
  topic: string;
  message: string;
  submittedAt: string;
}

interface LandingSectionsProps {
  onStartTrial: (planName?: string, promo?: boolean) => void;
  onContactSubmit: (submission: ContactSubmission) => void;
}

export function LandingSections({
  onStartTrial,
  onContactSubmit,
}: LandingSectionsProps) {
  const [activeUseCaseId, setActiveUseCaseId] = useState(USE_CASES[0].id);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('10–50 people');
  const [topic, setTopic] = useState('Product Demo');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] =
    useState<ContactSubmission | null>(null);

  const activeUseCase =
    USE_CASES.find((item) => item.id === activeUseCaseId) ?? USE_CASES[0];

  const handleValidateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!email.trim()) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a short note (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const submission: ContactSubmission = {
        id: `LV-${Math.floor(10000 + Math.random() * 90000)}`,
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || 'Independent team',
        teamSize,
        topic,
        message: message.trim(),
        submittedAt: new Date().toLocaleString(undefined, {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      };
      onContactSubmit(submission);
      setSubmittedReceipt(submission);
      setIsSubmitting(false);
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    }, 550);
  };

  return (
    <div className="bg-white text-[#111113]">
      {/* How It Works */}
      <section
        id="how-it-works"
        className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24 border-b border-black/[0.06]"
      >
        <div className="max-w-[580px] mb-12 lg:mb-14">
          <h2 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111113]">
            From live call to clear{' '}
            <span className="livo-text-gradient">decisions</span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.6] text-[#52525B]">
            Livo AI works quietly alongside your calendar so every participant
            can stay present in the conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="group rounded-[22px] bg-[#FDF6F4] p-7 border border-black/[0.04] hover:border-[#BD57AE]/25 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-[13px] font-semibold text-[#71717A] tabular-nums">
                    {step.number}.
                  </span>
                  <div className="w-10 h-10 rounded-[12px] bg-white border border-black/[0.05] flex items-center justify-center text-[#111113] shadow-xs group-hover:scale-105 transition-transform">
                    <i className={`${step.icon} text-[19px]`} />
                  </div>
                </div>
                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#111113] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[#52525B]">
                  {step.description}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-black/[0.06] text-[12.5px] font-medium text-[#3F3F46]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section
        id="use-cases"
        className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24 border-b border-black/[0.06]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[540px]">
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12]">
              Built for teams that run on live conversations
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Use cases"
            className="flex flex-wrap gap-2 bg-[#F7F5F4] p-1.5 rounded-[14px] w-fit"
          >
            {USE_CASES.map((item) => {
              const selected = item.id === activeUseCase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveUseCaseId(item.id)}
                  className={`px-3.5 py-2 rounded-[10px] text-[13px] font-medium transition-all whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-white text-[#111113] shadow-[0_2px_10px_-2px_rgba(0,0,0,0.08)]'
                      : 'text-[#61616A] hover:text-[#111113]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-[24px] bg-[#FDF2F0] p-8 sm:p-10 flex flex-col justify-between border border-black/[0.04]">
            <div>
              <h3 className="font-display text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.18] mb-4">
                {activeUseCase.headline}
              </h3>
              <p className="text-[15.5px] leading-[1.65] text-[#52525B] max-w-[46ch]">
                {activeUseCase.summary}
              </p>
            </div>
            <div className="mt-10 pt-6 border-t border-black/[0.07] flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-[36px] sm:text-[42px] font-bold tracking-[-0.03em] livo-text-gradient tabular-nums leading-none">
                  {activeUseCase.metric}
                </p>
                <p className="mt-2 text-[13px] text-[#52525B] font-medium">
                  {activeUseCase.metricLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartTrial('Pro', false)}
                className="px-4 py-2.5 rounded-full bg-[#111113] hover:bg-[#27272A] text-white text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Try with your team
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[24px] bg-[#0D0D10] text-white p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6 text-[12px] text-white/60">
                <span className="font-medium text-white/90">
                  Live excerpt — {activeUseCase.label}
                </span>
                <span className="tabular-nums font-mono">{activeUseCase.time}</span>
              </div>
              <div className="rounded-[18px] bg-white/[0.06] border border-white/10 p-5 mb-6">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-[#111113] text-[11px] font-semibold">
                    {activeUseCase.speaker}
                  </span>
                  <span className="px-2 py-0.5 rounded-full livo-pill-gradient text-white text-[10.5px] font-semibold tabular-nums">
                    {activeUseCase.time}
                  </span>
                </div>
                <p className="text-[15px] leading-[1.55] text-white/90">
                  “{activeUseCase.snippet}”
                </p>
              </div>
            </div>

            <div>
              <p className="text-[12px] font-medium text-white/50 mb-3">
                Generated follow-ups
              </p>
              <ul className="space-y-2.5">
                {activeUseCase.actions.map((action, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13.5px] text-white/85"
                  >
                    <i className="ri-checkbox-circle-line text-[#F4864B] text-[16px] shrink-0 mt-0.5" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section
        id="features"
        className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24 border-b border-black/[0.06]"
      >
        <div className="max-w-[580px] mb-12">
          <h2 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12]">
            Everything needed to run sharper meetings
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 rounded-[24px] bg-[#FDF6F4] border border-black/[0.04] p-8 flex flex-col justify-between">
            <div className="mb-8">
              <div className="w-11 h-11 rounded-[14px] livo-pill-gradient text-white flex items-center justify-center mb-5 shadow-sm">
                <i className="ri-sparkling-2-fill text-[20px]" />
              </div>
              <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] mb-2">
                Live recommendations while you talk
              </h3>
              <p className="text-[14.5px] leading-[1.6] text-[#52525B] max-w-[52ch]">
                Get gentle contextual nudges when an unanswered question lingers,
                a deadline is mentioned without an owner, or a key metric needs
                follow-up verification.
              </p>
            </div>
            <div className="rounded-[16px] bg-white p-4 border border-black/[0.05] shadow-xs flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <i className="ri-lightbulb-flash-line text-[18px] text-[#7D3FE8] shrink-0" />
                <p className="text-[13px] font-medium text-[#111113] truncate">
                  Prompt: Confirm delivery owner for final illustration export.
                </p>
              </div>
              <span className="text-[11px] text-[#71717A] tabular-nums shrink-0">
                05:46
              </span>
            </div>
          </div>

          <div className="md:col-span-5 rounded-[24px] bg-[#0D0D10] text-white p-8 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-[14px] bg-white/10 text-white flex items-center justify-center mb-5">
                <i className="ri-translate-2 text-[20px]" />
              </div>
              <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] mb-2">
                36 languages, instant recognition
              </h3>
              <p className="text-[14.5px] leading-[1.6] text-white/70">
                Switch seamlessly between English, Bahasa Indonesia, Japanese,
                German, Spanish, and 31 more languages inside the same call.
              </p>
            </div>
            <p className="mt-8 text-[13px] text-white/55">
              Automatic language detection · Mixed-language calls supported
            </p>
          </div>

          <div className="md:col-span-4 rounded-[24px] bg-white border border-black/[0.07] p-7">
            <i className="ri-user-voice-line text-[22px] text-[#7D3FE8] mb-4 inline-block" />
            <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] mb-2">
              Accurate speaker ID
            </h3>
            <p className="text-[14px] leading-[1.6] text-[#52525B]">
              Voice profiles distinguish overlapping speakers automatically so
              recaps never attribute quotes to the wrong teammate.
            </p>
          </div>

          <div className="md:col-span-4 rounded-[24px] bg-white border border-black/[0.07] p-7">
            <i className="ri-links-line text-[22px] text-[#C058B0] mb-4 inline-block" />
            <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] mb-2">
              One-click tool sync
            </h3>
            <p className="text-[14px] leading-[1.6] text-[#52525B]">
              Send verified action items straight to Slack, Linear, Notion, Jira,
              HubSpot, and Salesforce without copy-pasting.
            </p>
          </div>

          <div className="md:col-span-4 rounded-[24px] bg-white border border-black/[0.07] p-7">
            <i className="ri-shield-check-line text-[22px] text-[#EF784C] mb-4 inline-block" />
            <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] mb-2">
              Enterprise-grade privacy
            </h3>
            <p className="text-[14px] leading-[1.6] text-[#52525B]">
              SOC 2 Type II certified with AES-256 encryption, custom retention
              rules, and zero model training on customer meetings.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24 border-b border-black/[0.06]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-[520px]">
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12]">
              Simple, transparent pricing
            </h2>
            <p className="mt-3 text-[15px] text-[#52525B]">
              Every plan starts with a 31-day free trial. No credit card required.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-[12px] bg-[#F5F3F2] w-fit">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-[9px] text-[13px] font-medium transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-white text-[#111113] shadow-xs'
                  : 'text-[#61616A] hover:text-[#111113]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-[9px] text-[13px] font-medium transition-all cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-white text-[#111113] shadow-xs'
                  : 'text-[#61616A] hover:text-[#111113]'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price =
              billingCycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;
            const isCustom = price === null;
            return (
              <div
                key={tier.id}
                className={`rounded-[24px] p-[2px] flex ${
                  tier.highlighted
                    ? 'livo-active-ring shadow-[0_20px_44px_-18px_rgba(125,63,232,0.28)]'
                    : 'bg-black/[0.08]'
                }`}
              >
                <div className="rounded-[22px] bg-white p-7 sm:p-8 flex flex-col justify-between w-full">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-[21px] font-semibold text-[#111113]">
                        {tier.name}
                      </h3>
                      {tier.highlighted && (
                        <span className="text-[11.5px] font-semibold livo-text-gradient">
                          Most popular
                        </span>
                      )}
                    </div>
                    <p className="text-[13.5px] leading-[1.55] text-[#52525B] min-h-[42px]">
                      {tier.description}
                    </p>

                    <div className="mt-6 mb-7 pb-6 border-b border-black/[0.07]">
                      {isCustom ? (
                        <p className="font-display text-[36px] font-bold tracking-[-0.03em]">
                          Custom
                        </p>
                      ) : (
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-display text-[40px] font-bold tracking-[-0.03em] tabular-nums">
                            ${price}
                          </span>
                          <span className="text-[13.5px] text-[#71717A]">
                            / user / month
                          </span>
                        </div>
                      )}
                    </div>

                    <ul className="space-y-3 text-[13.5px] text-[#3F3F46]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <i className="ri-check-line text-[16px] text-[#7D3FE8] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (tier.id === 'enterprise') {
                        document
                          .getElementById('contact')
                          ?.scrollIntoView({ behavior: 'smooth' });
                        setTopic('Enterprise Sales');
                      } else {
                        onStartTrial(tier.name, tier.highlighted);
                      }
                    }}
                    className={`mt-8 w-full py-3 rounded-full text-[14px] font-semibold transition-all cursor-pointer ${
                      tier.highlighted
                        ? 'livo-cta-outer text-white hover:opacity-95'
                        : 'bg-[#F7F5F4] hover:bg-[#ECE8E6] text-[#111113]'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="max-w-[820px] mx-auto px-5 sm:px-8 py-20 lg:py-24 border-b border-black/[0.06]"
      >
        <h2 className="font-display text-[32px] sm:text-[38px] font-semibold tracking-[-0.03em] text-center mb-10">
          Frequently asked questions
        </h2>

        <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display text-[16px] sm:text-[17px] font-semibold text-[#111113] group-hover:text-[#7D3FE8] transition-colors">
                    {item.question}
                  </span>
                  <i
                    className={`${
                      isOpen ? 'ri-subtract-line text-[#7D3FE8]' : 'ri-add-line text-[#52525B]'
                    } text-[20px] shrink-0 transition-transform`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-[14.5px] leading-[1.65] text-[#52525B]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Section with Full Working Form */}
      <section
        id="contact"
        className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] mb-4">
              Contact us
            </h2>
            <p className="text-[15.5px] leading-[1.65] text-[#52525B] mb-8 max-w-[42ch]">
              Planning a rollout across your team or have questions about custom
              security controls? Send us a message and our specialists will reply
              within one business day.
            </p>

            <div className="space-y-4 text-[14.5px] text-[#3F3F46]">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-[10px] bg-[#FDF2F0] flex items-center justify-center text-[#7D3FE8] shrink-0">
                  <i className="ri-mail-line text-[17px]" />
                </span>
                <span>hello@livo-ai.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-[10px] bg-[#FDF2F0] flex items-center justify-center text-[#C058B0] shrink-0">
                  <i className="ri-phone-line text-[17px]" />
                </span>
                <span className="tabular-nums">+1 (415) 890-4412</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-[10px] bg-[#FDF2F0] flex items-center justify-center text-[#EF784C] shrink-0">
                  <i className="ri-map-pin-line text-[17px]" />
                </span>
                <span>548 Market Street, San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[26px] bg-[#FDF6F4] border border-black/[0.05] p-6 sm:p-9">
            {submittedReceipt ? (
              <div className="py-6 text-center">
                <div className="w-12 h-12 rounded-full livo-pill-gradient text-white flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <i className="ri-check-line text-[24px]" />
                </div>
                <h3 className="font-display text-[24px] font-semibold text-[#111113] mb-2">
                  Message received
                </h3>
                <p className="text-[14.5px] text-[#52525B] max-w-[44ch] mx-auto mb-6">
                  Thank you, <strong className="text-[#111113]">{submittedReceipt.name}</strong>.
                  Our team will reach out to{' '}
                  <strong className="text-[#111113]">{submittedReceipt.email}</strong> regarding{' '}
                  {submittedReceipt.topic}.
                </p>
                <div className="rounded-[16px] bg-white border border-black/[0.06] p-4 max-w-[420px] mx-auto text-left text-[13px] space-y-1.5 mb-6">
                  <div className="flex justify-between">
                    <span className="text-[#71717A]">Reference</span>
                    <span className="font-mono font-semibold text-[#111113] tabular-nums">
                      {submittedReceipt.id}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717A]">Company</span>
                    <span className="text-[#111113] font-medium">
                      {submittedReceipt.company}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#71717A]">Sent</span>
                    <span className="text-[#111113]">{submittedReceipt.submittedAt}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedReceipt(null)}
                  className="px-5 py-2.5 rounded-full bg-[#111113] hover:bg-[#27272A] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleValidateAndSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#27272A] mb-1.5"
                    >
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((er) => ({ ...er, name: '' }));
                      }}
                      placeholder="Alex Morgan"
                      className={`w-full rounded-[12px] bg-white px-4 py-2.5 text-[14px] text-[#111113] border outline-none transition-colors ${
                        errors.name
                          ? 'border-[#DC2626] focus:border-[#DC2626]'
                          : 'border-black/[0.1] focus:border-[#7D3FE8]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                        <i className="ri-error-warning-line" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[#27272A] mb-1.5"
                    >
                      Work email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((er) => ({ ...er, email: '' }));
                      }}
                      placeholder="alex@company.com"
                      className={`w-full rounded-[12px] bg-white px-4 py-2.5 text-[14px] text-[#111113] border outline-none transition-colors ${
                        errors.email
                          ? 'border-[#DC2626] focus:border-[#DC2626]'
                          : 'border-black/[0.1] focus:border-[#7D3FE8]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                        <i className="ri-error-warning-line" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[13px] font-medium text-[#27272A] mb-1.5"
                    >
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Inc."
                      className="w-full rounded-[12px] bg-white px-4 py-2.5 text-[14px] text-[#111113] border border-black/[0.1] focus:border-[#7D3FE8] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-size"
                      className="block text-[13px] font-medium text-[#27272A] mb-1.5"
                    >
                      Team size
                    </label>
                    <select
                      id="contact-size"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="w-full rounded-[12px] bg-white px-3.5 py-2.5 text-[14px] text-[#111113] border border-black/[0.1] focus:border-[#7D3FE8] outline-none transition-colors"
                    >
                      <option>1–10 people</option>
                      <option>10–50 people</option>
                      <option>50–250 people</option>
                      <option>250+ people</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[13px] font-medium text-[#27272A] mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-[12px] bg-white px-3.5 py-2.5 text-[14px] text-[#111113] border border-black/[0.1] focus:border-[#7D3FE8] outline-none transition-colors"
                    >
                      <option>Product Demo</option>
                      <option>Enterprise Sales</option>
                      <option>Security & Privacy</option>
                      <option>Partnerships</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#27272A] mb-1.5"
                  >
                    How can we help? *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((er) => ({ ...er, message: '' }));
                    }}
                    placeholder="Tell us about your team's meeting workflow and goals..."
                    className={`w-full rounded-[12px] bg-white px-4 py-3 text-[14px] text-[#111113] border outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-[#DC2626] focus:border-[#DC2626]'
                        : 'border-black/[0.1] focus:border-[#7D3FE8]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                      <i className="ri-error-warning-line" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-[#71717A]">
                    Typical response time: under 1 business day.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full livo-cta-outer text-white text-[14px] font-semibold transition-all hover:opacity-95 disabled:opacity-65 cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="ri-loader-4-line animate-spin text-[16px]" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <i className="ri-arrow-right-line text-[16px]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-black/[0.06] bg-[#FCFBFA]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <LivoMark className="w-8 h-8" />
            <span className="font-display font-bold text-[15px] text-[#111113]">
              Livo AI
            </span>
            <span className="text-[#D4D4D8]" aria-hidden="true">
              ·
            </span>
            <span className="text-[13px] text-[#71717A]">
              © {new Date().getFullYear()} Livo AI Inc.
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-[13.5px] text-[#52525B]">
            <a href="#how-it-works" className="hover:text-[#111113] transition-colors">
              How it works
            </a>
            <a href="#use-cases" className="hover:text-[#111113] transition-colors">
              Use cases
            </a>
            <a href="#features" className="hover:text-[#111113] transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-[#111113] transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-[#111113] transition-colors">
              FAQ
            </a>
            <a href="#contact" className="hover:text-[#111113] transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 text-[#52525B]">
            <a
              href="#contact"
              aria-label="X / Twitter"
              className="w-8 h-8 rounded-full border border-black/[0.08] flex items-center justify-center hover:text-[#111113] hover:border-black/20 transition-colors"
            >
              <i className="ri-twitter-x-line text-[15px]" />
            </a>
            <a
              href="#contact"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full border border-black/[0.08] flex items-center justify-center hover:text-[#111113] hover:border-black/20 transition-colors"
            >
              <i className="ri-linkedin-line text-[15px]" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
