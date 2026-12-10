import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MORE_PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './Icons';

export const MoreProjects: React.FC = () => {
  return (
    <section
      id="more-projects"
      aria-labelledby="more-projects-heading"
      className="bg-[#F5F2EC] border-b border-[#E5E0D7]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        {/* Section Header */}
        <header className="max-w-2xl space-y-3 pb-12 sm:pb-14">
          <div className="flex items-center gap-3 text-xs font-mono-code uppercase tracking-[0.14em] text-[#8A6F3E]">
            <span className="inline-block w-6 h-[1.5px] bg-[#B69A68]" aria-hidden="true" />
            <span>Additional Work</span>
          </div>
          <h2
            id="more-projects-heading"
            className="font-editorial text-3xl sm:text-4xl font-medium text-[#202A35] tracking-[-0.02em] leading-[1.15]"
          >
            More Projects
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            A few more things I&apos;ve designed, developed and explored.
          </p>
        </header>

        {/* Responsive 2-Column Desktop / 1-Column Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {MORE_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group rounded-md bg-[#FFFFFF] border border-[#E5E0D7] hover:border-[#B69A68] transition-colors duration-200 flex flex-col justify-between overflow-hidden shadow-[0_4px_18px_rgba(32,42,53,0.04)]"
            >
              <div>
                {/* Genuine Screenshot (Only rendered when verified UI screenshot exists) */}
                {project.imageUrl && (
                  <div className="p-2.5 pb-0">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#EDE8DF] border border-[#E5E0D7]/70">
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} live interface screenshot`}
                        loading="lazy"
                        decoding="async"
                        width={1280}
                        height={800}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                )}

                {/* Card Content */}
                <div className="p-5 sm:p-6 space-y-3.5">
                  {/* Classification & Optional Company Context */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] uppercase tracking-[0.1em] text-[#8A6F3E] font-medium">
                      {project.classification}
                    </span>
                    {project.context && (
                      <span className="font-mono-code text-[11px] text-[#64748B]">
                        {project.context}
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h3 className="font-editorial text-2xl font-medium text-[#202A35] tracking-[-0.015em] leading-snug">
                    {project.title}
                  </h3>

                  {/* Concise Verified Description */}
                  <p className="text-sm text-[#475569] leading-[1.7]">
                    {project.description}
                  </p>

                  {/* Verified Technology Tags */}
                  <ul
                    aria-label={`Technologies used in ${project.title}`}
                    className="flex flex-wrap gap-1.5 pt-1"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-code text-[11px] text-[#202A35] bg-[#F5F2EC] border border-[#E5E0D7] px-2.5 py-1 rounded-[4px]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verified Action Links Footer */}
              <div className="px-5 sm:px-6 py-4 border-t border-[#E5E0D7]/80 flex flex-wrap items-center gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#202A35] hover:text-[#8A6F3E] transition-colors py-1"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4 text-[#8A6F3E]" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#202A35] transition-colors py-1"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {!project.liveUrl && !project.githubUrl && (
                  <span className="font-mono-code text-xs text-[#64748B]">
                    Private company repository
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
