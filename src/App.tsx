/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ActionModals, ModalType } from './components/ActionModals';
import { LivoMark, PartnerLogos } from './components/BrandLogos';
import {
  ContactSubmission,
  LandingSections,
} from './components/LandingSections';
import { MeetingMockup } from './components/MeetingMockup';

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

const STORAGE_EMAIL_KEY = 'livo_demo_email';
const STORAGE_INQUIRIES_KEY = 'livo_contact_inquiries';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedPlan, setSelectedPlan] = useState('Pro');
  const [promoApplied, setPromoApplied] = useState(false);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);

  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem(STORAGE_EMAIL_KEY);
      if (savedEmail) setSignedInEmail(savedEmail);
      const savedInquiries = localStorage.getItem(STORAGE_INQUIRIES_KEY);
      if (savedInquiries) {
        const parsed = JSON.parse(savedInquiries);
        if (Array.isArray(parsed)) setSubmissions(parsed);
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, []);

  const handleOpenTrial = (plan = 'Pro', promo = false) => {
    setSelectedPlan(plan);
    setPromoApplied(promo);
    setActiveModal('trial');
  };

  const handleSignIn = (email: string) => {
    setSignedInEmail(email);
    try {
      localStorage.setItem(STORAGE_EMAIL_KEY, email);
    } catch {
      // Ignore storage error
    }
  };

  const handleSignOut = () => {
    setSignedInEmail(null);
    try {
      localStorage.removeItem(STORAGE_EMAIL_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handleContactSubmit = (submission: ContactSubmission) => {
    setSubmissions((prev) => {
      const next = [submission, ...prev];
      try {
        localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const scrollToContact = () => {
    setMobileMenuOpen(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#111113]">
      {/* Iconic Purple-to-Coral Gradient Hero Frame (exact reference layout) */}
      <div className="livo-outer-frame px-3 py-3 sm:px-6 sm:py-6 lg:px-12 lg:py-12 xl:px-16 xl:py-14">
        <div className="max-w-[1320px] mx-auto rounded-[24px] sm:rounded-[32px] lg:rounded-[36px] overflow-hidden shadow-[0_32px_90px_-24px_rgba(32,12,48,0.38)] bg-white">
          {/* Soft Blush Hero Canvas */}
          <div className="bg-[radial-gradient(ellipse_at_85%_40%,#FBEAE7_0%,#FDF2F0_55%,#FFF6F4_100%)] relative">
            {/* Top Navigation Bar */}
            <header className="px-5 sm:px-8 lg:px-10 pt-5 sm:pt-7 pb-4 flex items-center justify-between gap-4 sm:gap-8 relative z-30">
              {/* Brand Icon Mark */}
              <a
                href="#"
                aria-label="Livo AI home"
                className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D3FE8] rounded-[10px]"
              >
                <LivoMark className="w-9 h-9 sm:w-[38px] sm:h-[38px]" />
              </a>

              {/* Desktop Navigation Links */}
              <nav
                aria-label="Primary"
                className="hidden md:flex items-center gap-6 lg:gap-8 text-[13.5px] lg:text-[14px] font-semibold text-[#18181B]"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:text-[#7D3FE8] transition-colors whitespace-nowrap shrink-0"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Right Utility Icon Buttons matching Reference */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Log in"
                  title="Log in"
                  onClick={() => setActiveModal('login')}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] border border-black/[0.14] bg-white/55 hover:bg-white text-[#18181B] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <i className="ri-login-circle-line text-[18px]" />
                </button>
                <button
                  type="button"
                  aria-label="Account"
                  title={signedInEmail ? `Signed in as ${signedInEmail}` : 'Account'}
                  onClick={() => setActiveModal('account')}
                  className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] flex items-center justify-center transition-colors cursor-pointer ${
                    signedInEmail
                      ? 'bg-[#111113] text-white'
                      : 'bg-white/80 hover:bg-white text-[#18181B] border border-black/[0.04]'
                  }`}
                >
                  <i className="ri-account-circle-line text-[18px]" />
                </button>

                {/* Mobile Menu Button */}
                <button
                  type="button"
                  aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  className="md:hidden w-9 h-9 rounded-[11px] border border-black/[0.12] bg-white/75 text-[#111113] flex items-center justify-center cursor-pointer"
                >
                  <i
                    className={`${
                      mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'
                    } text-[19px]`}
                  />
                </button>
              </div>
            </header>

            {/* Mobile Dropdown Navigation Drawer */}
            {mobileMenuOpen && (
              <div className="md:hidden mx-5 mb-4 rounded-[18px] bg-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.18)] border border-black/[0.06] p-4 space-y-1 relative z-40">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-[10px] text-[14.5px] font-medium text-[#18181B] hover:bg-[#FDF2F0] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="w-full mt-2 px-3 py-2.5 rounded-[10px] bg-[#111113] text-white text-[14px] font-semibold cursor-pointer"
                >
                  Contact us
                </button>
              </div>
            )}

            {/* Main Hero Two-Column Content */}
            <section className="px-5 sm:px-8 lg:px-14 xl:px-16 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
                {/* Left Column: Headline, Description, CTAs, Micro-Trust */}
                <div className="lg:col-span-6 xl:col-span-5 text-center lg:text-left">
                  <h1 className="font-display font-medium tracking-[-0.035em] leading-[1.04] text-[40px] sm:text-[54px] lg:text-[58px] xl:text-[64px] text-[#111113]">
                    <span className="livo-text-gradient block font-medium">
                      AI analysis
                    </span>
                    <span className="block">for real-time</span>
                    <span className="block">discussions</span>
                  </h1>

                  <p className="mt-5 sm:mt-6 text-[14px] sm:text-[15px] leading-[1.6] text-[#323036] max-w-[440px] mx-auto lg:mx-0">
                    Livo AI records your meetings, recognizes who’s speaking, and
                    provides real-time insights and live recommendations — all
                    without taking manual notes.
                  </p>

                  {/* CTA Buttons */}
                  <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-3.5">
                    <button
                      type="button"
                      onClick={() => handleOpenTrial('Pro', false)}
                      className="w-full sm:w-auto p-[2px] rounded-[16px] livo-cta-outer transition-transform hover:-translate-y-[1px] active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D3FE8]"
                    >
                      <span className="flex items-center justify-center gap-2.5 px-6 py-[12px] rounded-[14px] livo-cta-inner border border-white/55 text-white text-[15px] font-medium whitespace-nowrap">
                        <i className="ri-arrow-right-circle-line text-[20px] font-normal opacity-95" />
                        <span>Start for free</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={scrollToContact}
                      className="w-full sm:w-auto px-7 py-[14px] rounded-[16px] border border-[#2C282E]/25 bg-white/35 hover:bg-white/75 text-[#111113] text-[15px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111113]"
                    >
                      Contact us
                    </button>
                  </div>

                  {/* Micro-Trust Line matching Reference */}
                  <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-[11.5px] font-medium text-[#27272A]">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <span
                        className="w-[5px] h-[5px] rounded-full border border-[#52525B]"
                        aria-hidden="true"
                      />
                      31-day free trial
                    </span>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <span
                        className="w-[5px] h-[5px] rounded-full border border-[#52525B]"
                        aria-hidden="true"
                      />
                      No credit card required
                    </span>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <span
                        className="w-[5px] h-[5px] rounded-full border border-[#52525B]"
                        aria-hidden="true"
                      />
                      Cancel anytime
                    </span>
                  </div>
                </div>

                {/* Right Column: Interactive Real-Time Meeting Mockup */}
                <div className="lg:col-span-6 xl:col-span-7 flex justify-center lg:justify-end">
                  <MeetingMockup />
                </div>
              </div>
            </section>
          </div>

          {/* Pure White Bottom Promo & Partner Logo Bar */}
          <div className="bg-white px-5 sm:px-8 lg:px-14 pt-6 pb-8 sm:pt-7 sm:pb-9">
            {/* Promo Callout Line */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center text-[13px] text-[#18181B] pb-7 sm:pb-9">
              <p>
                <strong className="font-semibold">
                  Enjoy 50% off premium features
                </strong>{' '}
                <span className="text-[#3F3F46]">
                  for first 3 months — 21 days remaining
                </span>
              </p>
              <button
                type="button"
                onClick={() => handleOpenTrial('Pro', true)}
                className="inline-flex items-center gap-1.5 font-semibold text-[#C06F80] hover:text-[#7D3FE8] transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-arrow-right-circle-line text-[16px]" />
                <span>Start 14 days trial</span>
              </button>
            </div>

            {/* Partner Logos Row */}
            <div className="max-w-[1040px] mx-auto">
              <PartnerLogos />
            </div>
          </div>
        </div>
      </div>

      {/* Cohesive Landing Page Sections + Working Contact Form + Footer */}
      <main>
        <LandingSections
          onStartTrial={handleOpenTrial}
          onContactSubmit={handleContactSubmit}
        />
      </main>

      {/* Interactive Modals (Trial, Log in, Account & Inquiries) */}
      <ActionModals
        activeModal={activeModal}
        selectedPlan={selectedPlan}
        promoApplied={promoApplied}
        signedInEmail={signedInEmail}
        submissions={submissions}
        onClose={() => setActiveModal(null)}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
      />
    </div>
  );
}
