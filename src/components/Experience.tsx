import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { JOURNEY_ITEMS } from '../data/portfolioData';

interface ExperienceProps {
  onItemClick?: (item: typeof JOURNEY_ITEMS[0]) => void;
}

export const Experience: React.FC<ExperienceProps> = ({ onItemClick }) => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[#F5F4F0] relative overflow-hidden film-grain border-t border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 sm:mb-16 border-b border-black/15 gap-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-[#555555] uppercase mb-3">
              <span className="text-[#F7A928] font-bold tabular-nums">06</span>
              <span className="text-black/30" aria-hidden="true">·</span>
              <span>Chronology &amp; Milestones</span>
            </div>
            <h2
              id="experience-heading"
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight uppercase leading-[0.95] text-black text-balance"
            >
              CREATIVE
              <br />
              <span className="inline-flex items-baseline">
                JOURNEY<span className="text-[#F7A928]">.</span>
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#555555] font-normal leading-relaxed">
            Key creative milestones spanning filmmaking, kinetic motion systems, VFX research, and 3D worldbuilding.
          </p>
        </div>

        {/* Chronological Exhibition List */}
        <div className="divide-y divide-black/15 border-y border-black/15">
          {JOURNEY_ITEMS.map((item) => (
            <div
              key={item.number}
              id={`journey-row-${item.number}`}
              onClick={() => onItemClick && onItemClick(item)}
              className="group py-6 sm:py-8 px-4 sm:px-6 hover:bg-black hover:text-white transition-all duration-200 cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              {/* Number & Category */}
              <div className="md:col-span-3 flex items-center gap-3 min-w-0">
                <span className="font-mono text-sm font-bold text-[#888888] group-hover:text-[#F7A928] transition-colors shrink-0 tabular-nums">
                  {item.number}
                </span>
                <span className="text-black/25 group-hover:text-white/25 shrink-0" aria-hidden="true">·</span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#555555] group-hover:text-white/80 truncate">
                  {item.category}
                </span>
              </div>

              {/* Title & Description */}
              <div className="md:col-span-6 flex flex-col gap-1.5 min-w-0">
                <h3 className="font-display font-bold text-lg sm:text-xl uppercase tracking-tight leading-snug text-black group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#555555] group-hover:text-white/70 leading-relaxed transition-colors">
                  {item.description}
                </p>
              </div>

              {/* Year */}
              <div className="md:col-span-1 font-mono text-sm font-bold text-[#555555] group-hover:text-[#F7A928] transition-colors tabular-nums">
                {item.year}
              </div>

              {/* Interactive View Action */}
              <div className="md:col-span-2 flex items-center justify-start md:justify-end gap-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black group-hover:text-[#F7A928] transition-colors whitespace-nowrap">
                <span>{item.linkText || 'View'}</span>
                <div className="w-8 h-8 rounded-full bg-black/5 group-hover:bg-[#F7A928] group-hover:text-black flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight size={15} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Footer Metadata */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-[#666666]">
          <span>Verified Creative Archive</span>
          <span>Mumbai · Global Commissions</span>
        </div>
      </div>
    </section>
  );
};
