import React from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PERSONAL_INFO } from '../data/portfolioData';

const RESUME_PATH = './Charu_Sonker_Full_Stack_Developer_Resume.pdf';
const RESUME_FILENAME = 'Charu_Sonker_Full_Stack_Developer_Resume.pdf';

const CORE_TECHNOLOGIES = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
];

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-[#F5F2EC] border-b border-[#E5E0D7]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center animate-editorial-in">
          {/* Left Column: Editorial Introduction & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Subtle Editorial Accent Line + Location */}
            <div className="flex items-center gap-3 text-xs font-mono-code tracking-wide uppercase text-[#64748B]">
              <span className="inline-block w-8 h-[1.5px] bg-[#B69A68]" aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            {/* Primary Headline & Role */}
            <div className="space-y-2.5">
              <h1
                id="hero-heading"
                className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-medium text-[#202A35] tracking-[-0.02em] leading-[1.08]"
              >
                Hi, I&apos;m Charu Sonker.
              </h1>
              <p className="font-sans text-xl sm:text-2xl font-semibold text-[#8A6F3E] tracking-[-0.015em]">
                Full Stack Web Developer
              </p>
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-[17px] text-[#475569] leading-[1.7] max-w-xl">
              I build responsive, user-focused web applications with modern frontend technologies and reliable backend integrations.
            </p>

            {/* Concise Verified Technology Line */}
            <div className="pt-0.5">
              <div
                aria-label="Core technologies"
                className="inline-flex flex-wrap items-center gap-x-2 gap-y-1.5 px-4 py-2.5 rounded-md bg-[#FFFFFF] border border-[#E5E0D7] text-xs font-mono-code text-[#202A35]"
              >
                {CORE_TECHNOLOGIES.map((tech, index) => (
                  <React.Fragment key={tech}>
                    <span>{tech}</span>
                    {index < CORE_TECHNOLOGIES.length - 1 && (
                      <span className="text-[#B69A68]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Primary CTAs & Secondary Links */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  onClick={(e) => scrollToSection(e, 'projects')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#202A35] text-[#FFFFFF] text-sm font-medium hover:bg-[#2F3D4D] transition-colors shadow-[0_1px_2px_rgba(32,42,53,0.12)]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="w-4 h-4 text-[#D8C39E]" aria-hidden="true" />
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

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#202A35] font-medium transition-colors py-1"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <span className="text-[#D4CCC0]" aria-hidden="true">
                  /
                </span>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#202A35] font-medium transition-colors py-1"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <span className="text-[#D4CCC0]" aria-hidden="true">
                  /
                </span>

                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#202A35] font-medium transition-colors py-1"
                >
                  <Mail className="w-4 h-4 text-[#8A6F3E]" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <figure className="w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]">
              <div className="relative aspect-[4/5] w-full rounded-md bg-[#FFFFFF] border border-[#E5E0D7] p-2.5 sm:p-3 shadow-[0_8px_28px_rgba(32,42,53,0.07)]">
                <div className="w-full h-full overflow-hidden rounded-[4px] bg-[#EDE8DF]">
                  <img
                    src="./images/charu-professional-portrait.jpg"
                    alt="Charu Sonker, Full Stack Web Developer"
                    width={800}
                    height={1000}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_18%]"
                  />
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
