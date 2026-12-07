import React, { useState } from 'react';
import { PROCESS_STAGES } from '../data/portfolioData';

export const CreativeProcess: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);

  return (
    <section
      id="process"
      className="py-20 sm:py-28 bg-[#000000] text-white relative overflow-hidden film-grain-dark border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 sm:mb-16 border-b border-white/15 gap-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-white/55 uppercase mb-3">
              <span className="text-[#F7A928] font-bold tabular-nums">05</span>
              <span className="text-white/30" aria-hidden="true">·</span>
              <span>Methodology &amp; Workflow</span>
            </div>
            <h2
              id="process-heading"
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight uppercase leading-[0.95] text-white text-balance"
            >
              IDEA TO
              <br />
              <span className="text-[#F7A928]">IMAGE.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-white/70 leading-relaxed">
            A structured four-stage workflow guiding every project from initial concept to final color and sound delivery.
          </p>
        </div>

        {/* 4-Stage Responsive Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PROCESS_STAGES.map((stage, idx) => {
            const isHovered = activeStage === idx;

            return (
              <div
                key={stage.number}
                id={`process-stage-${stage.number}`}
                onMouseEnter={() => setActiveStage(idx)}
                onClick={() => setActiveStage(idx)}
                className={`relative p-6 rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-6 ${
                  isHovered
                    ? 'bg-[#121212] border-[#F7A928] shadow-xl -translate-y-1'
                    : 'bg-[#0a0a0a] border-white/10 hover:border-white/25'
                }`}
              >
                {/* Top Phase Index */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-wider tabular-nums ${
                      isHovered ? 'text-[#F7A928]' : 'text-white/55'
                    }`}
                  >
                    Phase {stage.number}
                  </span>
                  <span className="font-mono text-xs text-white/40 uppercase tracking-wider">
                    {stage.phase}
                  </span>
                </div>

                {/* Title & Concise Copy */}
                <div className="space-y-2.5 flex-1">
                  <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight leading-snug text-white">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                {/* Deliverables List */}
                <div className="pt-5 border-t border-white/10 space-y-1.5 font-mono text-xs text-white/65">
                  <span className="block text-white/40 uppercase text-[10px] tracking-widest mb-2">
                    Deliverables
                  </span>
                  {stage.deliverables.map((deliv, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#F7A928] shrink-0" />
                      <span className="truncate">{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
