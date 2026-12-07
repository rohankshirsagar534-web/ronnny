import React, { useState } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget.getBoundingClientRect();
    const centerX = card.left + card.width / 2;
    const centerY = card.top + card.height / 2;
    const rotateX = ((e.clientY - centerY) / (card.height / 2)) * -6;
    const rotateY = ((e.clientX - centerX) / (card.width / 2)) * 6;
    setCardTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setCardTilt({ x: 0, y: 0 });
  };

  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-24 pb-12 sm:pt-28 sm:pb-16 flex flex-col justify-between overflow-hidden film-grain"
    >
      {/* Subtle architectural background grid lines */}
      <div className="absolute inset-0 pointer-events-none max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-6 opacity-15">
        <div className="border-r border-black/30 h-full"></div>
        <div className="border-r border-black/30 h-full hidden md:block"></div>
        <div className="border-r border-black/30 h-full"></div>
        <div className="border-r border-black/30 h-full hidden md:block"></div>
        <div className="border-r border-black/30 h-full"></div>
        <div className="border-r border-black/30 h-full hidden md:block"></div>
        <div className="border-r border-black/30 h-full"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 w-full my-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT SIDE: Editorial Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center min-w-0">
            {/* Clean Top Eyebrow */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-black/10">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider">
                <span className="font-bold text-black">{PERSONAL_INFO.name}</span>
                <span className="text-black/30" aria-hidden="true">·</span>
                <span className="text-[#555555]">{PERSONAL_INFO.shortRole}</span>
              </div>
              <span className="font-mono text-xs text-black/45 tracking-wider uppercase hidden sm:inline tabular-nums">
                Portfolio 2026
              </span>
            </div>

            {/* Main Headline — Responsive scale, zero overflow */}
            <h1
              id="hero-main-title"
              className="font-display font-black text-black text-4xl sm:text-6xl md:text-7xl xl:text-[78px] leading-[0.95] tracking-tight uppercase mb-6 select-none text-balance"
            >
              VISUAL
              <br />
              <span className="inline-flex items-baseline">
                STORYTELLER<span className="text-[#F7A928]">.</span>
              </span>
            </h1>

            {/* Concise Supporting Subtitle */}
            <p className="text-base sm:text-lg text-[#444444] font-normal leading-relaxed max-w-xl mb-8">
              {PERSONAL_INFO.heroSubtext}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                id="hero-view-work-btn"
                href="#work"
                onClick={scrollToWork}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-black text-[#F5F4F0] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-md transition-all duration-200 hover:bg-[#F7A928] hover:text-black hover:shadow-md focus:outline-hidden whitespace-nowrap"
              >
                <span>View My Work</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                id="hero-contact-btn"
                href="#contact"
                onClick={scrollToContact}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-transparent border border-black/25 text-black font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-md transition-all duration-200 hover:border-black hover:bg-black hover:text-[#F7A928] focus:outline-hidden whitespace-nowrap"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            {/* Clean Unboxed Discipline Metadata */}
            <div className="mt-8 pt-5 border-t border-black/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-mono text-[#555555]">
              <span>VFX Compositing</span>
              <span className="text-black/30" aria-hidden="true">·</span>
              <span>Video Editing</span>
              <span className="text-black/30" aria-hidden="true">·</span>
              <span>Motion Design</span>
              <span className="text-black/30" aria-hidden="true">·</span>
              <span>3D &amp; Digital Art</span>
            </div>
          </div>

          {/* RIGHT SIDE: Framed Showcase Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              id="hero-image-card"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="relative w-full max-w-[420px] aspect-[4/5] bg-[#F7A928] rounded-3xl p-3.5 sm:p-4 shadow-2xl flex flex-col justify-between overflow-hidden group cursor-pointer border border-black/10"
              onClick={scrollToWork}
            >
              {/* Top Minimal Frame Info */}
              <div className="flex items-center justify-between px-1.5 pb-2.5 font-mono text-[11px] font-bold tracking-wider uppercase text-black/80">
                <span>24FPS · CINEMA</span>
                <span>4K MASTER</span>
              </div>

              {/* Central Photographic Visual */}
              <div className="relative w-full flex-1 rounded-2xl overflow-hidden bg-black">
                <img
                  id="hero-card-img"
                  src="https://i.ibb.co/0jdjh24J/Chat-GPT-Image-Sep-17-2026-02-16-34-AM.png"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/assets/hero_portrait_v2.png';
                  }}
                  referrerPolicy="no-referrer"
                  alt="Rohan Kshirsagar Visual Universe"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                {/* Viewfinder Crosshair */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-35">
                  <div className="w-11 h-11 border border-white/60 relative">
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-0.5 bg-white"></div>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-0.5 bg-white"></div>
                    <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-0.5 h-2 bg-white"></div>
                    <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-0.5 h-2 bg-white"></div>
                  </div>
                </div>

                {/* Card Overlay Text */}
                <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                  <div
                    id="hero-card-eyebrow"
                    className="font-mono text-[10px] text-[#F7A928] uppercase tracking-widest mb-1"
                  >
                    Behind The Frame
                  </div>
                  <h3
                    id="hero-card-title"
                    className="font-display font-bold text-base sm:text-lg leading-snug uppercase tracking-tight"
                  >
                    Turning raw ideas into visual experiences.
                  </h3>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="flex items-center justify-between gap-3 px-1.5 pt-3">
                <div className="flex flex-col min-w-0">
                  <span
                    id="hero-card-author-name"
                    className="font-display font-extrabold text-sm sm:text-base leading-tight uppercase tracking-wider text-black truncate"
                  >
                    ROHAN KSHIRSAGAR
                  </span>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-black/70 mt-0.5">
                    Explore Selected Work
                  </span>
                </div>

                <div className="w-10 h-10 rounded-full bg-black text-[#F7A928] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black shadow-md">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Footer Strip */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 w-full z-10 mt-10 pt-4 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#555555]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>Mumbai · Remote Worldwide</span>
          <span className="hidden sm:inline text-black/30" aria-hidden="true">|</span>
          <span className="hidden sm:inline">Film · VFX · Motion · Design</span>
        </div>

        <button
          type="button"
          onClick={onExploreClick || scrollToWork}
          className="inline-flex items-center gap-2 font-bold tracking-widest uppercase text-black hover:text-[#F7A928] transition-colors focus:outline-hidden group cursor-pointer whitespace-nowrap"
        >
          <span>Scroll To Explore</span>
          <ArrowDown
            size={15}
            className="transition-transform group-hover:translate-y-0.5 group-hover:text-[#F7A928]"
          />
        </button>
      </div>
    </section>
  );
};
