import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface AboutProps {
  onContactClick: () => void;
}

const FOCUS_AREAS = [
  {
    number: '01',
    title: 'Frontend Engineering',
    description:
      'Building clean, responsive interfaces with React.js, Next.js, TypeScript and Tailwind CSS, with attention to layout clarity, accessibility and cross-device consistency.',
  },
  {
    number: '02',
    title: 'Backend & Data Architecture',
    description:
      'Designing REST APIs, authentication flows, role-based access control and structured schemas with Node.js, Express.js, MongoDB, PostgreSQL and Prisma ORM.',
  },
  {
    number: '03',
    title: 'Practical Problem-Solving',
    description:
      'Approaching web applications methodically—breaking down requirements into maintainable components, clear state boundaries and reliable end-to-end user flows.',
  },
];

export const About: React.FC<AboutProps> = ({ onContactClick }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FFFFFF] border-b border-[#E5E0D7]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Header & Direct Link */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3 text-xs font-mono-code uppercase tracking-[0.14em] text-[#8A6F3E]">
              <span className="inline-block w-6 h-[1.5px] bg-[#B69A68]" aria-hidden="true" />
              <span>About</span>
            </div>
            <h2
              id="about-heading"
              className="font-editorial text-3xl sm:text-4xl font-medium text-[#202A35] tracking-[-0.02em] leading-[1.15]"
            >
              Thoughtful code, practical products.
            </h2>
            <p className="text-xs font-mono-code text-[#64748B] pt-1">
              Based in {PERSONAL_INFO.location}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#202A35] hover:text-[#8A6F3E] transition-colors cursor-pointer py-1"
              >
                <span>Get in touch</span>
                <ArrowDownRight className="w-4 h-4 text-[#8A6F3E]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Concise Authentic Narrative & Engineering Focus */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4 text-base sm:text-[17px] text-[#475569] leading-[1.75]">
              <p>
                I am a Full Stack Web Developer focused on building practical, well-structured web applications from interface design through backend APIs and database integration. My background spans a Diploma in Computer Science Engineering and a B.Tech in Electrical and Electronics Engineering, combining software fundamentals with structured engineering problem-solving.
              </p>
              <p>
                Whether working on multi-role CRM dashboards, e-commerce storefronts or real-time multiplayer interfaces, I prioritise readable code, dependable backend contracts and responsive user experiences that work cleanly across desktop and mobile devices.
              </p>
            </div>

            {/* Understated Editorial Focus List */}
            <div className="divide-y divide-[#E5E0D7] border-t border-[#E5E0D7]">
              {FOCUS_AREAS.map((area) => (
                <div
                  key={area.number}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-2.5">
                    <span className="font-mono-code text-xs text-[#8A6F3E]">
                      {area.number}
                    </span>
                    <h3 className="font-sans text-sm sm:text-[15px] font-semibold text-[#202A35]">
                      {area.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm text-[#475569] leading-[1.7]">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
