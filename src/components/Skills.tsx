import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#F5F2EC] border-b border-[#E5E0D7]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        {/* Section Header */}
        <header className="max-w-2xl space-y-3 pb-12 sm:pb-16 border-b border-[#E5E0D7]">
          <div className="flex items-center gap-3 text-xs font-mono-code uppercase tracking-[0.14em] text-[#8A6F3E]">
            <span className="inline-block w-6 h-[1.5px] bg-[#B69A68]" aria-hidden="true" />
            <span>Capabilities</span>
          </div>
          <h2
            id="skills-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#202A35] tracking-[-0.02em] leading-[1.15]"
          >
            Technical Skills
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            Core frontend, backend, database and workflow technologies used across my web development work.
          </p>
        </header>

        {/* Balanced Editorial Index Rows (Zero Orphan Grid Gaps) */}
        <div className="divide-y divide-[#E5E0D7]">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
            >
              {/* Category Column */}
              <div className="md:col-span-4 space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-code text-xs text-[#8A6F3E] font-medium">
                    {category.number}
                  </span>
                  <span className="w-4 h-[1px] bg-[#D4CCC0]" aria-hidden="true" />
                  <h3 className="font-editorial text-xl sm:text-2xl font-medium text-[#202A35]">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] text-[#64748B] pl-[38px]">
                  {category.description}
                </p>
              </div>

              {/* Verified Skills Column */}
              <ul
                aria-label={`${category.title} skills`}
                className="md:col-span-8 flex flex-wrap gap-2 sm:gap-2.5"
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono-code text-xs sm:text-[13px] text-[#202A35] bg-[#FFFFFF] border border-[#E5E0D7] hover:border-[#B69A68] px-3 py-1.5 rounded-[4px] transition-colors"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
