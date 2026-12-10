import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const RESUME_PATH = './Charu_Sonker_Full_Stack_Developer_Resume.pdf';
const RESUME_FILENAME = 'Charu_Sonker_Full_Stack_Developer_Resume.pdf';

const NAV_LINKS = [
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#F5F2EC]/95 backdrop-blur-md border-b border-[#E5E0D7] shadow-[0_1px_8px_rgba(32,42,53,0.04)]'
          : 'bg-[#F5F2EC]/90 backdrop-blur-sm border-b border-[#E5E0D7]/70'
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Editorial Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-editorial text-xl sm:text-[22px] font-medium tracking-[-0.01em] text-[#202A35] hover:text-[#8A6F3E] transition-colors whitespace-nowrap"
          aria-label="Charu Sonker — Back to top"
        >
          Charu Sonker
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-[#64748B] hover:text-[#202A35] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#B69A68] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.name}
            </a>
          ))}

          <a
            href={RESUME_PATH}
            download={RESUME_FILENAME}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#202A35] text-[#FFFFFF] text-sm font-medium hover:bg-[#2F3D4D] transition-colors"
          >
            <span>Resume</span>
            <Download className="w-3.5 h-3.5 text-[#D8C39E]" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={RESUME_PATH}
            download={RESUME_FILENAME}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-[#202A35] text-[#FFFFFF] text-xs font-medium hover:bg-[#2F3D4D] transition-colors"
          >
            <span>Resume</span>
            <Download className="w-3.5 h-3.5 text-[#D8C39E]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E0D7] bg-[#FFFFFF] text-[#202A35] hover:border-[#B69A68] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="md:hidden bg-[#FFFFFF] border-b border-[#E5E0D7] shadow-lg"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-w-5xl mx-auto px-5 py-4 flex flex-col divide-y divide-[#E5E0D7]/70"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="py-3.5 text-base font-medium text-[#202A35] hover:text-[#8A6F3E] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 pb-2 flex flex-col gap-3">
              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg bg-[#202A35] text-[#FFFFFF] text-sm font-medium hover:bg-[#2F3D4D] transition-colors"
              >
                <Download className="w-4 h-4 text-[#D8C39E]" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
              <p className="text-xs text-[#64748B] text-center">
                {PERSONAL_INFO.email} · {PERSONAL_INFO.location}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
