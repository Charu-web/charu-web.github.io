import React from 'react';
import { Mail, Phone, ArrowUpRight, Copy, Check, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

interface ContactProps {
  onCopyEmail: () => void;
  copiedEmail: boolean;
}

const CONTACT_EMAIL = 'csonker04@gmail.com';
const CONTACT_PHONE_DISPLAY = '+91-9196878617';
const CONTACT_PHONE_HREF = 'tel:+919196878617';
const LINKEDIN_URL = 'https://www.linkedin.com/in/charu-sonker-196910250';
const GITHUB_URL = 'https://github.com/Charu-web';
const RESUME_PATH = './Charu_Sonker_Full_Stack_Developer_Resume.pdf';
const RESUME_FILENAME = 'Charu_Sonker_Full_Stack_Developer_Resume.pdf';

export const Contact: React.FC<ContactProps> = ({ onCopyEmail, copiedEmail }) => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F5F2EC]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Headline & Direct CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 text-xs font-mono-code uppercase tracking-[0.14em] text-[#8A6F3E]">
              <span className="inline-block w-6 h-[1.5px] bg-[#B69A68]" aria-hidden="true" />
              <span>Contact</span>
            </div>

            <h2
              id="contact-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#202A35] tracking-[-0.02em] leading-[1.12]"
            >
              Let&apos;s build something meaningful.
            </h2>

            <p className="text-base sm:text-[17px] text-[#475569] leading-[1.7] max-w-lg">
              I&apos;m open to opportunities where I can contribute to building thoughtful, reliable and user-focused web applications.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#202A35] text-[#FFFFFF] text-sm font-medium hover:bg-[#2F3D4D] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D8C39E]" aria-hidden="true" />
                <span>Send an Email</span>
              </a>

              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#FFFFFF] text-[#202A35] border border-[#E5E0D7] hover:border-[#B69A68] text-sm font-medium transition-colors"
              >
                <Download className="w-4 h-4 text-[#8A6F3E]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Recruiter Contact Directory */}
          <div className="lg:col-span-6">
            <div className="rounded-md bg-[#FFFFFF] border border-[#E5E0D7] divide-y divide-[#E5E0D7] shadow-[0_6px_24px_rgba(32,42,53,0.04)]">
              {/* Email Row */}
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <span className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#64748B] block">
                    Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#202A35] hover:text-[#8A6F3E] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#8A6F3E] shrink-0" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-[4px] bg-[#F5F2EC] hover:bg-[#EDE8DF] border border-[#E5E0D7] text-xs font-mono-code text-[#202A35] transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#8A6F3E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#64748B]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#64748B] block">
                    Phone
                  </span>
                  <a
                    href={CONTACT_PHONE_HREF}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#202A35] hover:text-[#8A6F3E] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#8A6F3E] shrink-0" aria-hidden="true" />
                    <span>{CONTACT_PHONE_DISPLAY}</span>
                  </a>
                </div>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center gap-1 text-xs font-mono-code text-[#64748B] hover:text-[#202A35] transition-colors py-2 px-2"
                  aria-label={`Call ${CONTACT_PHONE_DISPLAY}`}
                >
                  <span>Call</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* LinkedIn Row */}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-[#F5F2EC]/60 transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#64748B] block">
                    LinkedIn
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#202A35] group-hover:text-[#8A6F3E] transition-colors">
                    <LinkedinIcon className="w-4 h-4 text-[#8A6F3E] shrink-0" />
                    <span>in/charu-sonker-196910250</span>
                  </span>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#64748B] group-hover:text-[#202A35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </a>

              {/* GitHub Row */}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-[#F5F2EC]/60 transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#64748B] block">
                    GitHub
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#202A35] group-hover:text-[#8A6F3E] transition-colors">
                    <GithubIcon className="w-4 h-4 text-[#8A6F3E] shrink-0" />
                    <span>github.com/Charu-web</span>
                  </span>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#64748B] group-hover:text-[#202A35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
