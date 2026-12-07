import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_CATEGORIES[0].id);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-[#F5F4F0] relative overflow-hidden film-grain border-t border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 sm:mb-16 border-b border-black/15 gap-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-[#555555] uppercase mb-3">
              <span className="text-[#F7A928] font-bold tabular-nums">04</span>
              <span className="text-black/30" aria-hidden="true">·</span>
              <span>Capabilities &amp; Tooling</span>
            </div>
            <h2
              id="skills-heading"
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight uppercase leading-[0.95] text-black text-balance"
            >
              WHAT I
              <br />
              <span className="inline-flex items-baseline">
                DO<span className="text-[#F7A928]">.</span>
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#555555] font-normal leading-relaxed">
            A versatile multi-tool workflow across editing, VFX compositing, motion graphics, 3D art, and responsive web interfaces.
          </p>
        </div>

        {/* Six Editorial Skill Rows */}
        <div className="flex flex-col divide-y divide-black/15 border-y border-black/15">
          {SKILL_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;

            return (
              <div
                key={cat.id}
                id={`skill-row-${cat.id}`}
                onMouseEnter={() => setActiveCategory(cat.id)}
                onClick={() => setActiveCategory(cat.id)}
                className={`group cursor-pointer py-6 sm:py-8 px-4 sm:px-6 transition-all duration-200 ${
                  isSelected
                    ? 'bg-black text-[#F5F4F0]'
                    : 'hover:bg-black/5 text-[#050505]'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
                  {/* Left: Number & Title */}
                  <div className="md:col-span-4 flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-sm font-bold shrink-0 tabular-nums transition-colors ${
                        isSelected ? 'text-[#F7A928]' : 'text-[#888888] group-hover:text-black'
                      }`}
                    >
                      {cat.number}
                    </span>
                    <h3
                      className={`font-display font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight leading-none transition-transform duration-200 truncate ${
                        isSelected ? 'translate-x-1.5 text-white' : 'group-hover:translate-x-1.5'
                      }`}
                    >
                      {cat.title}
                    </h3>
                  </div>

                  {/* Middle: Tagline & Compact Tools */}
                  <div className="md:col-span-7 flex flex-col justify-center gap-3 min-w-0">
                    <p
                      className={`text-xs sm:text-sm leading-relaxed transition-colors ${
                        isSelected ? 'text-white/80' : 'text-[#555555]'
                      }`}
                    >
                      {cat.tagline}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {cat.tools.map((tool, idx) => (
                        <span
                          key={idx}
                          className={`text-[11px] font-mono px-2.5 py-0.5 rounded-xs transition-colors whitespace-nowrap ${
                            isSelected
                              ? 'bg-white/10 text-white border border-white/15'
                              : 'bg-black/5 text-black border border-black/10 group-hover:bg-white'
                          }`}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Action Arrow */}
                  <div className="md:col-span-1 flex justify-start md:justify-end">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#F7A928] text-black rotate-45'
                          : 'bg-black/5 text-black group-hover:bg-black group-hover:text-[#F7A928] group-hover:rotate-45'
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>

                {/* Expanded Competencies */}
                {isSelected && (
                  <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 animate-in fade-in duration-200">
                    {cat.competencies.map((comp, cIdx) => (
                      <div
                        key={cIdx}
                        className="flex items-center gap-2 text-xs font-mono text-white/85"
                      >
                        <CheckCircle2 size={13} className="text-[#F7A928] shrink-0" />
                        <span className="leading-snug">{comp}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Pipeline Summary Strip */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 rounded-2xl bg-white border border-black/10 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-black uppercase">Studio Pipeline:</span>
            <span className="text-[#555555]">
              Apple Silicon &amp; CUDA Workstations · Calibrated 4K Rec.709 &amp; DCI-P3 Displays
            </span>
          </div>
          <span className="text-[#C87D0A] font-bold uppercase shrink-0">
            Open for Commissions
          </span>
        </div>
      </div>
    </section>
  );
};
