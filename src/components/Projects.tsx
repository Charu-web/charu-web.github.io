import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ALL_PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './Icons';

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-[#F5F2EC] border-b border-[#E5E0D7]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        {/* Section Header */}
        <header className="max-w-2xl space-y-3 pb-14 sm:pb-16 border-b border-[#E5E0D7]">
          <div className="flex items-center gap-3 text-xs font-mono-code uppercase tracking-[0.14em] text-[#8A6F3E]">
            <span className="inline-block w-6 h-[1.5px] bg-[#B69A68]" aria-hidden="true" />
            <span>Selected Work</span>
          </div>
          <h2
            id="projects-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#202A35] tracking-[-0.02em] leading-[1.15]"
          >
            Selected Projects
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            Three full-stack web applications built with modern React, Next.js, Node.js and database architectures.
          </p>
        </header>

        {/* Alternating Editorial Project Rows */}
        <div className="divide-y divide-[#E5E0D7]">
          {ALL_PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <article
                key={project.id}
                className="py-14 sm:py-20 first:pt-12 sm:first:pt-16 last:pb-4"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Genuine Application Screenshot Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {project.imageUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live deployment of ${project.title}`}
                        className="group block rounded-md bg-[#FFFFFF] border border-[#E5E0D7] p-2 sm:p-2.5 shadow-[0_6px_24px_rgba(32,42,53,0.05)] hover:border-[#B69A68] hover:shadow-[0_10px_30px_rgba(32,42,53,0.09)] transition-all duration-300"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#EDE8DF] border border-[#E5E0D7]/70">
                          <img
                            src={project.imageUrl}
                            alt={`${project.title} live application interface screenshot`}
                            loading="lazy"
                            decoding="async"
                            width={1280}
                            height={800}
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                        </div>
                      </a>
                    )}
                  </div>

                  {/* Editorial Project Details Column */}
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {/* Index & Category */}
                    <div className="flex items-center gap-3 font-mono-code text-xs text-[#64748B]">
                      <span className="text-[#8A6F3E] font-medium">{indexLabel}</span>
                      <span className="w-5 h-[1px] bg-[#D4CCC0]" aria-hidden="true" />
                      <span className="uppercase tracking-[0.08em]">{project.category}</span>
                    </div>

                    {/* Project Title */}
                    <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#202A35] tracking-[-0.015em] leading-snug">
                      {project.title}
                    </h3>

                    {/* Technical Description */}
                    <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.75]">
                      {project.description}
                    </p>

                    {/* Verified Technology Labels */}
                    <ul
                      aria-label={`Technologies used in ${project.title}`}
                      className="flex flex-wrap gap-2 pt-1"
                    >
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono-code text-[11px] sm:text-xs text-[#202A35] bg-[#FFFFFF] border border-[#E5E0D7] px-2.5 py-1 rounded-[4px]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {/* Functional Action Links */}
                    <div className="flex flex-wrap items-center gap-4 pt-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-md bg-[#202A35] text-[#FFFFFF] text-sm font-medium hover:bg-[#2F3D4D] transition-colors"
                        >
                          <span>Live Project</span>
                          <ArrowUpRight className="w-4 h-4 text-[#D8C39E]" aria-hidden="true" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-md bg-[#FFFFFF] text-[#202A35] border border-[#E5E0D7] hover:border-[#B69A68] text-sm font-medium transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
