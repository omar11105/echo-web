 "use client";

import { useState } from "react";

export function Footer() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  return (
    <footer className="py-12 px-6 border-t border-[#334155]/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#4DD0E1] to-[#5C6BC0] mb-2 font-bold">
              Echo
            </h3>
            <p className="text-[#64748B]">© Echo 2025. All rights reserved.</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex gap-8">
              <li>
                <button
                  type="button"
                  onClick={() => setIsPrivacyOpen(true)}
                  className="text-[#9AA5B1] hover:text-[#4DD0E1] transition-colors"
                  aria-label="Privacy Policy"
                >
                  Privacy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsTermsOpen(true)}
                  className="text-[#9AA5B1] hover:text-[#4DD0E1] transition-colors"
                  aria-label="Terms of Service"
                >
                  Terms
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="text-[#9AA5B1] hover:text-[#4DD0E1] transition-colors"
                  aria-label="Contact Us"
                >
                  Contact
                </button>
              </li>
            </ul>
          </nav>

          <nav aria-label="Social media links">
            <ul className="flex gap-4">
              <li>
                <a
                  href="https://www.instagram.com/useechoapp"
                  className="w-10 h-10 rounded-full bg-[#1E293B]/50 backdrop-blur-sm border border-[#334155] flex items-center justify-center hover:border-[#4DD0E1]/50 transition-all"
                  aria-label="Instagram"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="text-[#9AA5B1] text-xs">IG</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {isContactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Contact Echo"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsContactOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-[#0A0E27] border border-[#334155] p-6 shadow-2xl">
            <h3 className="text-xl font-semibold text-[#E2E8F0] mb-3">Contact Echo</h3>
            <p className="text-[#9AA5B1] mb-4">
              Send us an email and we&apos;ll get back to you soon.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:echo.launch.app@gmail.com"
                className="flex-1 text-center px-4 py-3 rounded-lg bg-gradient-to-r from-[#4DD0E1] to-[#5C6BC0] text-white font-medium hover:shadow-lg transition-shadow"
              >
                Email echo.launch.app@gmail.com
              </a>
              <button
                type="button"
                onClick={() => setIsContactOpen(false)}
                className="px-4 py-3 rounded-lg bg-[#1E293B] border border-[#334155] text-[#E2E8F0] hover:border-[#4DD0E1]/50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {isPrivacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10"
          role="dialog"
          aria-modal="true"
          aria-label="Privacy Policy"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsPrivacyOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-3xl max-h-[80vh] overflow-hidden rounded-2xl bg-[#0A0E27] border border-[#334155] shadow-2xl">
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold text-[#E2E8F0]">Privacy Policy (Pre-Launch)</h3>
                <button
                  type="button"
                  onClick={() => setIsPrivacyOpen(false)}
                  className="text-[#9AA5B1] hover:text-[#4DD0E1] transition-colors"
                  aria-label="Close privacy policy"
                >
                  ×
                </button>
              </div>
              <p className="text-sm text-[#64748B] mt-1">Last updated: December 2025</p>
            </div>
            <div className="px-6 pb-6 overflow-y-auto max-h-[60vh] space-y-4 text-[#E2E8F0]">
              <p className="text-[#9AA5B1]">
                Echo is an early-stage concept exploring voice-based reflection and emotional expression.
                This page explains, in plain language, how we handle information shared through our pre-launch
                website and research forms.
              </p>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">What we collect</h4>
                <ul className="list-disc list-inside text-[#9AA5B1] space-y-1">
                  <li>Email address (if you choose to share it)</li>
                  <li>Form responses (feedback, reflections, opinions)</li>
                  <li>Basic technical data collected automatically by our form and hosting tools (e.g., browser type)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Why we collect it</h4>
                <ul className="list-disc list-inside text-[#9AA5B1] space-y-1">
                  <li>To understand whether Echo is useful and how it should be designed</li>
                  <li>To contact you with updates only if you opt in</li>
                  <li>To improve clarity, safety, and user experience</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">How your data is handled</h4>
                <ul className="list-disc list-inside text-[#9AA5B1] space-y-1">
                  <li>Stored using reputable third-party tools (e.g., form and hosting providers)</li>
                  <li>Accessed only by the Echo founder/team</li>
                  <li>Never sold and never shared for advertising</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Anonymity</h4>
                <ul className="list-disc list-inside text-[#9AA5B1] space-y-1">
                  <li>You may respond without identifying yourself unless a question explicitly asks for contact information</li>
                  <li>If you provide an email, it may be linked to your responses</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Not a therapy service</h4>
                <p className="text-[#9AA5B1]">
                  Echo is not a medical, psychological, or therapeutic service. Nothing collected or shared here is monitored in real time
                  or intended for crisis support.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Data retention</h4>
                <p className="text-[#9AA5B1]">
                  We keep responses only as long as they are useful for research and early development. You may request deletion at any time.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Contact</h4>
                <p className="text-[#9AA5B1]">
                  Questions or deletion requests: <a href="mailto:echo.launch.app@gmail.com" className="text-[#4DD0E1] hover:underline">echo.launch.app@gmail.com</a>
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Third-party tools</h4>
                <p className="text-[#9AA5B1]">
                  We use Typeform to collect responses. Your data may be processed according to Typeform’s security and privacy practices in addition to this policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {isTermsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10"
          role="dialog"
          aria-modal="true"
          aria-label="Terms of Use"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsTermsOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-3xl max-h-[80vh] overflow-hidden rounded-2xl bg-[#0A0E27] border border-[#334155] shadow-2xl">
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold text-[#E2E8F0]">Terms of Use (Pre-Launch)</h3>
                <button
                  type="button"
                  onClick={() => setIsTermsOpen(false)}
                  className="text-[#9AA5B1] hover:text-[#4DD0E1] transition-colors"
                  aria-label="Close terms of use"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="px-6 pb-6 overflow-y-auto max-h-[60vh] space-y-4 text-[#E2E8F0]">
              <p className="text-[#9AA5B1]">
                By accessing this website or submitting a form, you agree to the following simple terms:
              </p>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Early concept</h4>
                <ul className="list-disc list-inside text-[#9AA5B1] space-y-1">
                  <li>Echo is a preview, not a finished product</li>
                  <li>Features, direction, or availability may change or stop at any time</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">No professional advice</h4>
                <ul className="list-disc list-inside text-[#9AA5B1] space-y-1">
                  <li>Echo does not provide therapy, diagnosis, or medical advice</li>
                  <li>Do not rely on Echo for urgent or crisis support</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Your submissions</h4>
                <ul className="list-disc list-inside text-[#9AA5B1] space-y-1">
                  <li>You allow Echo to analyze and summarize submitted responses for research purposes</li>
                  <li>You retain ownership of your words</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Acceptable use</h4>
                <p className="text-[#9AA5B1]">Please do not submit harmful, abusive, or illegal content</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">No guarantees</h4>
                <p className="text-[#9AA5B1]">
                  The site and materials are provided “as is,” without warranties
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-[#E2E8F0]">Updates</h4>
                <p className="text-[#9AA5B1]">
                  These terms may evolve as Echo moves toward launch. Significant changes will be reflected on this page.
                </p>
              </div>
              <p className="text-[#9AA5B1]">Thank you for helping shape Echo.</p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

