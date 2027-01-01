import React, { useEffect, useState } from 'react';
import { ContactSubmission } from './LandingSections';
import { LivoMark } from './BrandLogos';

export type ModalType = 'trial' | 'login' | 'account' | null;

interface ActionModalsProps {
  activeModal: ModalType;
  selectedPlan: string;
  promoApplied: boolean;
  signedInEmail: string | null;
  submissions: ContactSubmission[];
  onClose: () => void;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
}

export function ActionModals({
  activeModal,
  selectedPlan,
  promoApplied,
  signedInEmail,
  submissions,
  onClose,
  onSignIn,
  onSignOut,
}: ActionModalsProps) {
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setError('');
    setSuccess(false);
    setEmailInput('');
    setNameInput('');
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const handleTrialOrLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSuccess(true);
    onSignIn(emailInput.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D10]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-[26px] bg-white shadow-[0_32px_70px_-20px_rgba(0,0,0,0.35)] border border-black/[0.06] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-black/[0.06]">
          <div className="flex items-center gap-2.5">
            <LivoMark className="w-8 h-8" />
            <h3 className="font-display text-[17px] font-semibold text-[#111113]">
              {activeModal === 'trial'
                ? `Start your ${promoApplied ? '14-day' : '31-day'} free trial`
                : activeModal === 'login'
                ? 'Sign in to Livo AI'
                : 'Your workspace account'}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#F5F3F2] flex items-center justify-center text-[#52525B] transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-[20px]" />
          </button>
        </div>

        <div className="p-6">
          {activeModal === 'account' ? (
            <div className="space-y-5">
              {signedInEmail ? (
                <>
                  <div className="rounded-[16px] bg-[#FDF6F4] p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full livo-pill-gradient text-white flex items-center justify-center font-semibold text-[15px] shrink-0">
                      {signedInEmail.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#111113] truncate">
                        {signedInEmail}
                      </p>
                      <p className="text-[12px] text-[#52525B]">
                        {selectedPlan} Plan · Free trial active
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[12.5px] font-semibold text-[#27272A] mb-2">
                      Recent contact inquiries ({submissions.length})
                    </p>
                    {submissions.length === 0 ? (
                      <p className="text-[13px] text-[#71717A] rounded-[12px] border border-dashed border-black/15 p-3.5 text-center">
                        No messages submitted yet.
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                        {submissions.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-[12px] border border-black/[0.08] p-3 text-[12.5px]"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-semibold text-[#111113]">
                                {item.topic}
                              </span>
                              <span className="font-mono text-[11px] text-[#71717A]">
                                {item.id}
                              </span>
                            </div>
                            <p className="text-[#52525B] line-clamp-2">
                              {item.message}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSignOut();
                      onClose();
                    }}
                    className="w-full py-2.5 rounded-full border border-black/[0.12] hover:bg-[#F5F3F2] text-[13.5px] font-medium text-[#111113] transition-colors cursor-pointer"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <div className="text-center py-3">
                  <div className="w-12 h-12 rounded-full bg-[#FDF2F0] text-[#7D3FE8] flex items-center justify-center mx-auto mb-3">
                    <i className="ri-account-circle-line text-[26px]" />
                  </div>
                  <p className="text-[14.5px] text-[#52525B] mb-5">
                    Sign in or start a free trial to manage meetings and view
                    submitted inquiries.
                  </p>
                  {submissions.length > 0 && (
                    <div className="text-left mb-5 rounded-[14px] bg-[#FDF6F4] p-3.5 text-[12.5px]">
                      <p className="font-semibold text-[#111113] mb-1">
                        {submissions.length} inquiry sent from this browser
                      </p>
                      <p className="text-[#52525B] truncate">
                        Latest: {submissions[0].topic} ({submissions[0].id})
                      </p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full bg-[#111113] hover:bg-[#27272A] text-white text-[13.5px] font-medium cursor-pointer"
                  >
                    Got it
                  </button>
                </div>
              )}
            </div>
          ) : success ? (
            <div className="py-4 text-center">
              <div className="w-12 h-12 rounded-full livo-pill-gradient text-white flex items-center justify-center mx-auto mb-4">
                <i className="ri-check-line text-[24px]" />
              </div>
              <h4 className="font-display text-[20px] font-semibold text-[#111113] mb-1.5">
                {activeModal === 'trial' ? 'Workspace ready' : 'Welcome back'}
              </h4>
              <p className="text-[14px] text-[#52525B] mb-6">
                Signed in as <strong className="text-[#111113]">{emailInput}</strong>
                {promoApplied ? ' with 50% off for your first 3 months.' : '.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-full bg-[#111113] hover:bg-[#27272A] text-white text-[14px] font-medium cursor-pointer"
              >
                Continue to Livo AI
              </button>
            </div>
          ) : (
            <form onSubmit={handleTrialOrLogin} noValidate className="space-y-4">
              {activeModal === 'trial' && (
                <div className="rounded-[14px] bg-[#FDF2F0] px-4 py-3 text-[13px] text-[#3F3F46] flex items-center justify-between gap-2">
                  <span>
                    Selected plan: <strong className="text-[#111113]">{selectedPlan}</strong>
                  </span>
                  {promoApplied && (
                    <span className="font-semibold livo-text-gradient text-[12px] whitespace-nowrap">
                      50% off 3 mo
                    </span>
                  )}
                </div>
              )}

              {activeModal === 'trial' && (
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-[13px] font-medium text-[#27272A] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Jordan Lee"
                    className="w-full rounded-[12px] border border-black/[0.12] px-4 py-2.5 text-[14px] focus:border-[#7D3FE8] outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-[13px] font-medium text-[#27272A] mb-1.5"
                >
                  Work email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@company.com"
                  className={`w-full rounded-[12px] border px-4 py-2.5 text-[14px] outline-none ${
                    error
                      ? 'border-[#DC2626] focus:border-[#DC2626]'
                      : 'border-black/[0.12] focus:border-[#7D3FE8]'
                  }`}
                />
                {error && (
                  <p className="mt-1.5 text-[12px] text-[#DC2626] flex items-center gap-1">
                    <i className="ri-error-warning-line" />
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full livo-cta-outer text-white text-[14px] font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                {activeModal === 'trial' ? 'Create free account' : 'Continue with email'}
              </button>

              <p className="text-center text-[12px] text-[#71717A]">
                No credit card required · Cancel anytime
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
