import React, { useState } from 'react';
import { ArrowUpRight, Filter, Play, Radio, Sparkles, Film } from 'lucide-react';
import { PROJECTS, ANIMATION_2D_GALLERY } from '../data/portfolioData';
import { GRAPHIC_DESIGN_REELS } from '../data/graphicDesignData';
import { WEB_EXPERIENCE_ITEMS } from '../data/webExperienceData';
import { SKETCH_GALLERY_ITEMS } from '../data/sketchData';
import { Project, ProjectCategory } from '../types';
import { Marquee } from './Marquee';
import { Animation2DGallery } from './Animation2DGallery';
import { GraphicDesignShowreel } from './GraphicDesignShowreel';
import { SketchGallery } from './SketchGallery';
import { DigitalArtGallery } from './DigitalArtGallery';
import { WebExperienceGallery } from './WebExperienceGallery';
import { resolveAsset } from '../utils/assets';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'ALL',
  'SHORT AD FILM',
  '2D ANIMATION',
  'SHOWREELS',
  'VFX',
  'MOTION',
  '3D',
  'GRAPHIC DESIGN',
  'DIGITAL ART',
  'SKETCH GALLERY',
  'WEB',
];

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('ALL');
  const [adFilmSubView, setAdFilmSubView] = useState<'all' | 'ad_film' | '2d_animation'>('all');

  const filteredProjects =
    selectedCategory === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const isShortAdFilmActive = selectedCategory === 'SHORT AD FILM';

  const activeEntryCount =
    selectedCategory === '2D ANIMATION'
      ? ANIMATION_2D_GALLERY.length
      : selectedCategory === 'SHOWREELS'
        ? GRAPHIC_DESIGN_REELS.length
        : selectedCategory === 'SKETCH GALLERY'
          ? SKETCH_GALLERY_ITEMS.length
          : selectedCategory === 'WEB'
            ? WEB_EXPERIENCE_ITEMS.length
            : filteredProjects.length;

  const totalEntryCount =
    selectedCategory === '2D ANIMATION'
      ? ANIMATION_2D_GALLERY.length
      : selectedCategory === 'SHOWREELS'
        ? GRAPHIC_DESIGN_REELS.length
        : selectedCategory === 'SKETCH GALLERY'
          ? SKETCH_GALLERY_ITEMS.length
          : selectedCategory === 'WEB'
            ? WEB_EXPERIENCE_ITEMS.length
            : PROJECTS.length;

  return (
    <section
      id="work"
      className="py-20 sm:py-28 bg-[#F5F4F0] relative overflow-hidden film-grain"
    >
      {/* Marquee Banner */}
      <div className="mb-14 sm:mb-20">
        <Marquee
          items={['SHORT AD FILM', 'SHOWREELS', 'VFX', 'MOTION', '3D', 'SKETCH GALLERY', 'GRAPHIC DESIGN', 'WEB & DIGITAL']}
          theme="light"
          speed="fast"
          fontSize="text-4xl sm:text-6xl md:text-8xl"
          className="border-black/15 bg-black/5"
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        
        {/* Editorial Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 border-b border-black/15 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#555555] uppercase mb-3">
              <span className="text-[#F7A928] font-bold">[ 03 ]</span>
              <span>INDEXED ARCHIVE</span>
            </div>
            <h2
              id="selected-work-heading"
              className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase leading-[0.95] text-black"
            >
              <span className="block">SELECTED</span>
              <span className="inline-flex items-baseline">
                WORK<span className="text-[#F7A928]">.</span>
              </span>
            </h2>
          </div>

          <div className="flex flex-col md:items-end gap-1.5 text-xs font-mono text-[#555555]">
            <span className="font-bold text-black uppercase">
              SHOWING: {activeEntryCount} / {totalEntryCount} ENTRIES
            </span>
            <span>ALL ASSETS DIGITALLY CURATED &amp; VERIFIED</span>
          </div>
        </div>

        {/* Interactive Category Filter Pills (Clean wrapped alignment) */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-black uppercase mr-1 sm:mr-2 py-2">
            <Filter size={16} className="text-[#F7A928]" />
            <span>FILTER:</span>
          </div>
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            const count = cat === 'ALL' 
              ? PROJECTS.length 
              : cat === '2D ANIMATION' 
                ? ANIMATION_2D_GALLERY.length 
                : cat === 'SHOWREELS'
                  ? GRAPHIC_DESIGN_REELS.length
                  : cat === 'SKETCH GALLERY'
                    ? SKETCH_GALLERY_ITEMS.length
                    : cat === 'WEB'
                      ? WEB_EXPERIENCE_ITEMS.length
                      : PROJECTS.filter((p) => p.category === cat).length;
            const displayLabel = cat === 'WEB' ? 'WEB & DIGITAL' : cat;
            return (
              <button
                key={cat}
                id={`filter-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  if (cat === 'SHORT AD FILM') {
                    setAdFilmSubView('all');
                  }
                }}
                className={`text-xs sm:text-sm font-mono font-bold px-4 py-2 rounded-full transition-all duration-200 uppercase tracking-wider cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-black text-[#F7A928] shadow-sm ring-1 ring-black'
                    : 'bg-white border border-black/15 text-black hover:border-black hover:bg-black/5'
                }`}
              >
                <span>{displayLabel}</span>
                <span className={`ml-1.5 text-[11px] sm:text-xs ${isActive ? 'text-[#F7A928]/90 font-bold' : 'text-black/50 font-semibold'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Dedicated Sub-Navigation when SHORT AD FILM is selected: keeps 2D Animation completely separate from Ad Films & Radio Show */}
        {isShortAdFilmActive && (
          <div className="mb-10 bg-white border border-black/15 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-sm animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0d0d0d] text-[#F7A928] flex items-center justify-center shrink-0">
                <Film size={18} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-[#F7A928] uppercase bg-black px-2 py-0.5 rounded-xs">
                    SHORT AD FILM SECTION
                  </span>
                  <span className="text-xs font-mono text-[#777777]">
                    SEPARATE SPACES
                  </span>
                </div>
                <h4 className="font-display font-black text-lg sm:text-xl uppercase text-black mt-0.5">
                  EXPLORE FILM &amp; 2D ANIMATION ARCHIVES
                </h4>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-black/5 p-1 rounded-2xl sm:rounded-full border border-black/10 shrink-0">
              <button
                type="button"
                id="subfilter-btn-all"
                onClick={() => setAdFilmSubView('all')}
                className={`px-3 sm:px-4 py-1.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  adFilmSubView === 'all'
                    ? 'bg-black text-[#F7A928] shadow-xs'
                    : 'text-black/70 hover:text-black hover:bg-black/5'
                }`}
              >
                SHOW ALL (FILMS &amp; 2D)
              </button>

              <button
                type="button"
                id="subfilter-btn-ad-film"
                onClick={() => setAdFilmSubView('ad_film')}
                className={`px-3 sm:px-4 py-1.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  adFilmSubView === 'ad_film'
                    ? 'bg-black text-[#F7A928] shadow-xs'
                    : 'text-black/70 hover:text-black hover:bg-black/5'
                }`}
              >
                COMMERCIALS &amp; RADIO ({filteredProjects.length})
              </button>

              <button
                type="button"
                id="subfilter-btn-2d-animation"
                onClick={() => setAdFilmSubView('2d_animation')}
                className={`px-3 sm:px-4 py-1.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  adFilmSubView === '2d_animation'
                    ? 'bg-[#F7A928] text-black shadow-xs font-black'
                    : 'text-black/80 hover:text-black hover:bg-[#F7A928]/20'
                }`}
              >
                <Sparkles size={13} className={adFilmSubView === '2d_animation' ? 'fill-black' : 'text-[#F7A928]'} />
                <span>2D ANIMATION VAULT ({ANIMATION_2D_GALLERY.length})</span>
              </button>
            </div>
          </div>
        )}

        {/* 1. Balanced, Aligned Project Cards Grid (Zero text overlap) */}
        {filteredProjects.length > 0 && (!isShortAdFilmActive || adFilmSubView !== '2d_animation') && (
          <div
            className={
              filteredProjects.length === 1
                ? 'grid grid-cols-1 max-w-2xl gap-6 lg:gap-8'
                : filteredProjects.length === 2
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'
            }
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                onClick={() => onSelectProject(project)}
                className="group relative bg-white rounded-3xl border border-black/10 overflow-hidden shadow-sm hover:shadow-xl hover:border-black/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
              >
                {/* Clean Media Container (Only compact corner badges — zero text overlay collision) */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-black shrink-0">
                  {project.videoUrl ? (
                    <video
                      src={resolveAsset(project.videoUrl)}
                      poster={resolveAsset(project.thumbnail)}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => {
                        const v = e.currentTarget;
                        v.play().catch(() => {});
                      }}
                      onMouseLeave={(e) => {
                        const v = e.currentTarget;
                        v.pause();
                        v.currentTime = 0;
                      }}
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-[1.03] group-hover:grayscale-0 transition-all duration-700 ease-out"
                    />
                  ) : (
                    <img
                      src={resolveAsset(project.thumbnail)}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-[1.03] group-hover:grayscale-0 transition-all duration-700 ease-out"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/35 pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10 pointer-events-none">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-xs bg-black/80 backdrop-blur-xs text-[#F7A928] border border-white/10 shrink-0">
                      {project.number}
                    </span>
                    <div className="flex items-center gap-1.5 min-w-0">
                      {project.videoUrl && (
                        <span className="flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-xs bg-[#F7A928] text-black font-bold uppercase tracking-wider shrink-0">
                          {project.title.includes('RADIO') ? (
                            <>
                              <Radio size={10} className="stroke-[2.5]" />
                              RADIO
                            </>
                          ) : (
                            <>
                              <Play size={10} className="fill-black" />
                              FILM
                            </>
                          )}
                        </span>
                      )}
                      <span className="font-mono text-[10px] px-2.5 py-1 rounded-xs bg-white/95 text-black font-bold uppercase tracking-wider truncate">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dedicated Card Content Area (Properly spaced, aligned, zero overlap) */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] font-bold text-[#C87D0A] uppercase tracking-wider mb-1.5 line-clamp-1">
                      {project.categoryDisplay}
                    </div>
                    <h3 className="font-display font-black text-lg sm:text-xl uppercase tracking-tight leading-snug text-black group-hover:text-[#F7A928] transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555555] mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-black/10">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      {project.software.slice(0, 3).map((sw, sIdx) => (
                        <span
                          key={sIdx}
                          className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-xs bg-black/5 text-[#444444]"
                        >
                          {sw}
                        </span>
                      ))}
                    </div>

                    {/* Circular Action Button */}
                    <div className="w-9 h-9 rounded-full bg-black text-white group-hover:bg-[#F7A928] group-hover:text-black flex items-center justify-center transition-all duration-300 group-hover:rotate-45 shrink-0 shadow-xs">
                      <ArrowUpRight size={17} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. Distinct, Separated 2D Animation Space (Rendered when 2D ANIMATION, ALL, or SHORT AD FILM sub-view is selected) */}
        {(selectedCategory === 'ALL' || selectedCategory === '2D ANIMATION' || (isShortAdFilmActive && (adFilmSubView === 'all' || adFilmSubView === '2d_animation'))) && (
          <Animation2DGallery />
        )}

        {/* 3. Dedicated Showreels Vault (All-in-one Motion Designing, Client, Graphic, Canva & AI Reels) */}
        {(selectedCategory === 'ALL' || selectedCategory === 'SHOWREELS' || selectedCategory === 'GRAPHIC DESIGN') && (
          <GraphicDesignShowreel />
        )}

        {/* 4. Dedicated Digital Art Gallery: 7 Concept Artworks & Vector Pieces */}
        {(selectedCategory === 'ALL' || selectedCategory === 'DIGITAL ART') && (
          <DigitalArtGallery />
        )}

        {/* 5. Dedicated Sketch Gallery & Analog Vault: Raw Gesture, TVC Storyboards, Inks & Lighting Studies */}
        {(selectedCategory === 'ALL' || selectedCategory === 'SKETCH GALLERY') && (
          <SketchGallery />
        )}

        {/* 6. Dedicated Web & Digital Experience Vault: Interactive Prototypes, Recordings & Design Systems */}
        {(selectedCategory === 'ALL' || selectedCategory === 'WEB') && (
          <WebExperienceGallery />
        )}
      </div>
    </section>
  );
};
