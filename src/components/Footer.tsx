import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

interface FooterProps {
  onCopyEmail?: () => void;
}

const CONTACT_EMAIL = 'csonker04@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/charu-sonker-196910250';
const GITHUB_URL = 'https://github.com/Charu-web';
const RESUME_PATH = './Charu_Sonker_Full_Stack_Developer_Resume.pdf';
const RESUME_FILENAME = 'Charu_Sonker_Full_Stack_Developer_Resume.pdf';

export const Footer: React.FC<FooterProps> = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FFFFFF] border-t border-[#E5E0D7] text-[#475569]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-14 space-y-8">
        {/* Top Row: Identity, Direct Links & Back to Top */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E5E0D7]">
          <div className="space-y-1">
            <a
              href="#home"
              className="font-editorial text-xl font-medium text-[#202A35] hover:text-[#8A6F3E] transition-colors inline-block"
            >
              Charu Sonker
            </a>
            <p className="text-sm text-[#64748B]">Full Stack Web Developer</p>
          </div>

          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"
          >
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[#475569] hover:text-[#202A35] transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#202A35] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#202A35] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              className="text-[#8A6F3E] hover:text-[#202A35] font-medium transition-colors"
            >
              Resume
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="inline-flex items-center justify-center gap-1.5 self-start md:self-auto px-3.5 py-2 min-h-[40px] rounded-md bg-[#F5F2EC] hover:bg-[#EDE8DF] border border-[#E5E0D7] text-xs font-mono-code uppercase tracking-wider text-[#202A35] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#8A6F3E]" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#64748B]">
          <p>&copy; {currentYear} Charu Sonker. All rights reserved.</p>
          <p className="font-mono-code">Lucknow, India</p>
        </div>
      </div>
    </footer>
  );
};
