import React from 'react';
import { EXPERIENCE_ITEMS, EDUCATION_ITEMS } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#FFFFFF] border-b border-[#E5E0D7]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        {/* Section Header */}
        <header className="max-w-2xl space-y-3 pb-12 sm:pb-16 border-b border-[#E5E0D7]">
          <div className="flex items-center gap-3 text-xs font-mono-code uppercase tracking-[0.14em] text-[#8A6F3E]">
            <span className="inline-block w-6 h-[1.5px] bg-[#B69A68]" aria-hidden="true" />
            <span>Background</span>
          </div>
          <h2
            id="experience-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#202A35] tracking-[-0.02em] leading-[1.15]"
          >
            Experience &amp; Education
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            Professional web development experience and engineering education.
          </p>
        </header>

        {/* Two-Part Editorial Layout: Professional Experience + Academic Foundation */}
        <div className="divide-y divide-[#E5E0D7]">
          {/* Part 1: Professional Experience */}
          <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono-code text-xs uppercase tracking-[0.12em] text-[#8A6F3E]">
                01 · Experience
              </p>
              <h3 className="font-editorial text-2xl font-medium text-[#202A35]">
                Work History
              </h3>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative border-l border-[#E5E0D7] pl-6 sm:pl-8 space-y-10">
                {EXPERIENCE_ITEMS.map((item) => (
                  <li key={item.id} className="relative">
                    {/* Timeline Marker */}
                    <span
                      className="absolute -left-[29px] sm:-left-[37px] top-2 w-2.5 h-2.5 rounded-full bg-[#B69A68] ring-4 ring-[#FFFFFF]"
                      aria-hidden="true"
                    />

                    <article className="space-y-4">
                      {/* Role, Company & Period */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4">
                        <div>
                          <h4 className="font-editorial text-2xl font-medium text-[#202A35] leading-snug">
                            {item.company}
                          </h4>
                          <p className="text-sm sm:text-base font-medium text-[#8A6F3E] mt-0.5">
                            {item.role}
                          </p>
                        </div>
                        <span className="font-mono-code text-xs sm:text-[13px] text-[#64748B] whitespace-nowrap">
                          {item.period}
                        </span>
                      </div>

                      {/* Verified Responsibilities (Always Visible) */}
                      <ul className="space-y-2.5 pt-1 text-sm sm:text-[15px] text-[#475569] leading-[1.7]">
                        {item.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span
                              className="inline-block w-1.5 h-1.5 rounded-full bg-[#B69A68] mt-[10px] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technology Stack Tags */}
                      <ul
                        aria-label={`Technologies used at ${item.company}`}
                        className="flex flex-wrap gap-2 pt-2"
                      >
                        {item.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="font-mono-code text-[11px] sm:text-xs text-[#202A35] bg-[#F5F2EC] border border-[#E5E0D7] px-2.5 py-1 rounded-[4px]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Part 2: Education */}
          <div className="pt-12 sm:pt-16 pb-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono-code text-xs uppercase tracking-[0.12em] text-[#8A6F3E]">
                02 · Education
              </p>
              <h3 className="font-editorial text-2xl font-medium text-[#202A35]">
                Academic Background
              </h3>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative border-l border-[#E5E0D7] pl-6 sm:pl-8 space-y-8">
                {EDUCATION_ITEMS.map((edu) => (
                  <li key={edu.id} className="relative">
                    {/* Timeline Marker */}
                    <span
                      className="absolute -left-[29px] sm:-left-[37px] top-2 w-2.5 h-2.5 rounded-full bg-[#D4CCC0] ring-4 ring-[#FFFFFF]"
                      aria-hidden="true"
                    />

                    <article className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4">
                      <div className="space-y-1">
                        <h4 className="font-editorial text-xl sm:text-2xl font-medium text-[#202A35] leading-snug">
                          {edu.degree}, {edu.field}
                        </h4>
                        <p className="text-sm sm:text-[15px] text-[#475569]">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="font-mono-code text-xs sm:text-[13px] text-[#64748B] whitespace-nowrap">
                        {edu.period}
                      </span>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
