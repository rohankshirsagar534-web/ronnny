import React from 'react';
import { Film, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Marquee } from './Marquee';
import { resolveAsset } from '../utils/assets';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#000000] text-white py-20 sm:py-28 overflow-hidden film-grain-dark border-t border-white/10"
    >
      {/* Horizontally Moving Marquee */}
      <div className="mb-14 sm:mb-20">
        <Marquee
          items={['ABOUT', 'VISION', 'DISCIPLINES', 'EXPERIENCE', 'CRAFT', 'CREATOR']}
          theme="dark"
          speed="normal"
          fontSize="text-4xl sm:text-6xl md:text-8xl"
          className="border-white/15 bg-black"
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 relative z-10">
        {/* Top Section Index */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-12 sm:mb-16 border-b border-white/15 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-[#F7A928] font-bold tabular-nums">02</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span className="tracking-widest uppercase text-white/75">
              Philosophy &amp; Profile
            </span>
          </div>
          <span className="text-white/50 tracking-wider uppercase hidden sm:inline">
            Mumbai · Multidisciplinary Studio
          </span>
        </div>

        {/* Main Grid: Portrait & Editorial Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT: Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#111111] p-3 aspect-[4/5] shadow-2xl group max-w-[440px] mx-auto lg:mx-0">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-900">
                <img
                  src={resolveAsset('/images/profile_rohan.jpg')}
                  alt="Rohan Kshirsagar Profile"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out brightness-95"
                />

                {/* Minimal Viewfinder Overlay */}
                <div className="absolute inset-0 pointer-events-none p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start font-mono text-[10px] text-white/85">
                    <span className="bg-black/65 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-white/10">
                      50MM · T1.5
                    </span>
                    <span className="bg-black/65 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-white/10 text-[#F7A928]">
                      RK · 2026
                    </span>
                  </div>

                  <div className="self-center flex items-center justify-center w-14 h-14 border border-white/35 rounded-full relative">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#F7A928]" />
                  </div>

                  <div className="flex justify-between items-end font-mono text-[10px] text-white/80">
                    <span className="bg-black/65 backdrop-blur-xs px-2 py-0.5 rounded-xs">
                      24FPS
                    </span>
                    <span className="bg-black/65 backdrop-blur-xs px-2 py-0.5 rounded-xs text-[#F7A928]">
                      5600K
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-mono text-white/50 px-2 max-w-[440px] mx-auto lg:mx-0">
              <span>Rohan Kshirsagar</span>
              <span className="tabular-nums">Index · 2026</span>
            </div>
          </div>

          {/* RIGHT: Headline, Concise Bio & Verified Stats */}
          <div className="lg:col-span-7 flex flex-col min-w-0">
            <h2
              id="about-main-title"
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight uppercase text-white mb-4 text-balance"
            >
              VISUAL
              <br />
              <span className="text-[#F7A928]">CRAFT.</span>
            </h2>

            <p className="text-base sm:text-lg text-white/90 font-medium leading-relaxed max-w-2xl mb-4">
              {PERSONAL_INFO.bio}
            </p>

            <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-2xl mb-8">
              From high-retention commercial edits and seamless Nuke compositing to kinetic typography and web interfaces, every frame balances visual clarity with emotional impact.
            </p>

            {/* Core Focus Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.04] flex items-start gap-3.5 hover:border-[#F7A928]/50 transition-colors">
                <div className="p-2.5 bg-black rounded-lg text-[#F7A928] shrink-0 border border-white/10">
                  <Film size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm tracking-wider uppercase text-white mb-1">
                    Short Ad Films
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                    Sharp commercial pacing, strong visual hooks, and broadcast-ready sound and color.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.04] flex items-start gap-3.5 hover:border-[#F7A928]/50 transition-colors">
                <div className="p-2.5 bg-black rounded-lg text-[#F7A928] shrink-0 border border-white/10">
                  <Layers size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-sm tracking-wider uppercase text-white mb-1">
                    VFX &amp; Motion
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                    Clean composites, planar tracking, kinetic titles, and photoreal visual integration.
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Statistics */}
            <div className="pt-8 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-8">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div key={i} className="flex flex-col min-w-0">
                  <span className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#F7A928] tracking-tight leading-none mb-2 tabular-nums">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[11px] sm:text-xs tracking-wider uppercase font-bold text-white leading-snug">
                    {stat.label}
                  </span>
                  <span className="text-xs text-white/50 leading-snug mt-1 hidden sm:block">
                    {stat.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
