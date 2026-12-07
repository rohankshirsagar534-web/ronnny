import React, { useState } from 'react';
import {
  ArrowUpRight,
  Filter,
  Play,
  Radio,
  Sparkles,
  Film,
  Layers,
  Clapperboard,
  Wand2,
  Palette,
} from 'lucide-react';
import { PROJECTS, ANIMATION_2D_GALLERY } from '../data/portfolioData';
import { GRAPHIC_DESIGN_REELS } from '../data/graphicDesignData';
import { WEB_EXPERIENCE_ITEMS } from '../data/webExperienceData';
import { SKETCH_GALLERY_ITEMS } from '../data/sketchData';
import { ILLUSTRATOR_PROJECTS } from '../data/illustratorData';
import { AR_VR_LABS_ITEMS } from '../data/arVrLabsData';
import { Project, ProjectCategory } from '../types';
import { Marquee } from './Marquee';
import { IllustratorProjectsGallery } from './IllustratorProjectsGallery';
import { Artwork3DGallery } from './Artwork3DGallery';
import { Animation2DGallery } from './Animation2DGallery';
import { GraphicDesignShowreel } from './GraphicDesignShowreel';
import { SketchGallery } from './SketchGallery';
import { WebExperienceGallery } from './WebExperienceGallery';
import { ArVrLabsGallery } from './ArVrLabsGallery';
import { resolveAsset } from '../utils/assets';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'ALL',
  'ILLUSTRATOR PROJECTS',
  '3D',
  'SHORT AD FILM',
  '2D ANIMATION',
  'SHOWREELS',
  'VFX',
  'MOTION',
  'GRAPHIC DESIGN',
  'SKETCH GALLERY',
  'WEB',
  'AR VR LABS',
];

type CaseStudyTab = 'ALL' | 'SHORT AD FILM' | 'VFX' | 'GRAPHIC DESIGN';

const CASE_STUDY_CATEGORIES: ProjectCategory[] = [
  'SHORT AD FILM',
  'VFX',
  'GRAPHIC DESIGN',
];

const CASE_STUDY_TABS: {
  id: CaseStudyTab;
  label: string;
  icon: React.FC<{ size?: number }>;
}[] = [
  { id: 'ALL', label: 'All', icon: Layers },
  { id: 'SHORT AD FILM', label: 'Short Ad Film', icon: Clapperboard },
  { id: 'VFX', label: 'VFX', icon: Wand2 },
  { id: 'GRAPHIC DESIGN', label: 'Graphic Design', icon: Palette },
];

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('ALL');
  const [caseStudySubTab, setCaseStudySubTab] = useState<CaseStudyTab>('ALL');
  const [adFilmSubView, setAdFilmSubView] = useState<'all' | 'ad_film' | '2d_animation'>('all');

  const artwork3DCount = PROJECTS.filter((p) => p.category === '3D').length;
  const motionReelsCount = GRAPHIC_DESIGN_REELS.filter(
    (r) => (r.category || '').toUpperCase() === 'MOTION DESIGNING'
  ).length;
  const graphicReelsCount = GRAPHIC_DESIGN_REELS.filter(
    (r) => (r.category || '').toUpperCase() === 'GRAPHIC'
  ).length;

  // Managed case studies exclude 3D (has its own 3D Artwork vault) and summary cards
  // whose full galleries already live in SketchGallery and WebExperienceGallery.
  const caseStudyProjects = PROJECTS.filter((p) =>
    CASE_STUDY_CATEGORIES.includes(p.category)
  );

  const visibleCaseStudies =
    selectedCategory === 'ALL'
      ? caseStudySubTab === 'ALL'
        ? caseStudyProjects
        : caseStudyProjects.filter((p) => p.category === caseStudySubTab)
      : CASE_STUDY_CATEGORIES.includes(selectedCategory)
        ? caseStudyProjects.filter((p) => p.category === selectedCategory)
        : [];

  const activeCaseStudyCategories = CASE_STUDY_CATEGORIES.filter((cat) =>
    caseStudyProjects.some((p) => p.category === cat)
  );

  const isShortAdFilmActive = selectedCategory === 'SHORT AD FILM';

  const totalCuratedWorks =
    ILLUSTRATOR_PROJECTS.length +
    artwork3DCount +
    caseStudyProjects.length +
    ANIMATION_2D_GALLERY.length +
    GRAPHIC_DESIGN_REELS.length +
    SKETCH_GALLERY_ITEMS.length +
    WEB_EXPERIENCE_ITEMS.length +
    AR_VR_LABS_ITEMS.length;

  const getCategoryCount = (cat: ProjectCategory): number => {
    switch (cat) {
      case 'ALL':
        return totalCuratedWorks;
      case 'ILLUSTRATOR PROJECTS':
        return ILLUSTRATOR_PROJECTS.length;
      case '3D':
        return artwork3DCount;
      case '2D ANIMATION':
        return ANIMATION_2D_GALLERY.length;
      case 'SHOWREELS':
        return GRAPHIC_DESIGN_REELS.length;
      case 'MOTION':
        return motionReelsCount;
      case 'GRAPHIC DESIGN':
        return (
          caseStudyProjects.filter((p) => p.category === 'GRAPHIC DESIGN').length ||
          graphicReelsCount
        );
      case 'SKETCH GALLERY':
        return SKETCH_GALLERY_ITEMS.length;
      case 'WEB':
        return WEB_EXPERIENCE_ITEMS.length;
      case 'AR VR LABS':
        return AR_VR_LABS_ITEMS.length;
      default:
        return caseStudyProjects.filter((p) => p.category === cat).length;
    }
  };

  const getCategoryLabel = (cat: ProjectCategory): string => {
    if (cat === '3D') return '3D ARTWORK';
    if (cat === 'WEB') return 'WEB & DIGITAL';
    return cat;
  };

  const activeEntryCount = getCategoryCount(selectedCategory);

  const showCaseStudiesSection =
    visibleCaseStudies.length > 0 &&
    (!isShortAdFilmActive || adFilmSubView !== '2d_animation');

  return (
    <section
      id="work"
      className="py-20 sm:py-28 bg-[#F5F4F0] relative overflow-hidden film-grain"
    >
      {/* Marquee Banner */}
      <div className="mb-14 sm:mb-20">
        <Marquee
          items={[
            'ILLUSTRATOR PROJECTS',
            '3D ARTWORK',
            'SHORT AD FILM',
            'SHOWREELS',
            'VFX',
            'MOTION',
            'SKETCH GALLERY',
            'GRAPHIC DESIGN',
            'WEB & DIGITAL',
            'AR VR LABS',
          ]}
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

          <div className="flex flex-col md:items-end gap-1.5 text-xs font-mono text-[#555555] tabular-nums">
            <span className="font-bold text-black uppercase">
              SHOWING: {activeEntryCount} / {totalCuratedWorks} ENTRIES
            </span>
            <span>ORGANIZED BY DISCIPLINE &amp; DEDICATED STUDIO VAULTS</span>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-black uppercase mr-1 sm:mr-2 py-2">
            <Filter size={16} className="text-[#F7A928]" />
            <span>FILTER:</span>
          </div>
          {CATEGORIES.filter((cat) => cat === 'ALL' || getCategoryCount(cat) > 0).map((cat) => {
            const isActive = selectedCategory === cat;
            const count = getCategoryCount(cat);
            const displayLabel = getCategoryLabel(cat);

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
                  if (cat === 'ALL') {
                    setCaseStudySubTab('ALL');
                  }
                }}
                className={`text-xs sm:text-sm font-mono font-bold px-4 py-2 rounded-full transition-all duration-200 uppercase tracking-wider cursor-pointer whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                  isActive
                    ? 'bg-black text-[#F7A928] shadow-sm ring-1 ring-black'
                    : 'bg-white border border-black/15 text-black hover:border-black hover:bg-black/5'
                }`}
              >
                <span>{displayLabel}</span>
                <span
                  className={`ml-1.5 text-[11px] sm:text-xs ${
                    isActive ? 'text-[#F7A928]/90 font-bold' : 'text-black/50 font-semibold'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Dedicated Sub-Navigation when SHORT AD FILM is selected */}
        {isShortAdFilmActive && (
          <div className="mb-10 bg-white border border-black/15 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-sm animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0d0d0d] text-[#F7A928] flex items-center justify-center shrink-0">
                <Film size={18} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="font-bold tracking-wider text-[#C87D0A] uppercase">
                    Short Ad Film Section
                  </span>
                  <span className="text-black/30" aria-hidden="true">·</span>
                  <span className="text-[#666666]">Separate Spaces</span>
                </div>
                <h4 className="font-display font-black text-lg sm:text-xl uppercase text-black mt-0.5">
                  Explore Film &amp; 2D Animation Archives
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
                COMMERCIALS &amp; RADIO ({visibleCaseStudies.length})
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
                <Sparkles
                  size={13}
                  className={adFilmSubView === '2d_animation' ? 'fill-black' : 'text-[#F7A928]'}
                />
                <span>2D ANIMATION VAULT ({ANIMATION_2D_GALLERY.length})</span>
              </button>
            </div>
          </div>
        )}

        {/* 1. Dedicated Illustrator Projects Vault (First option at the start) */}
        {(selectedCategory === 'ALL' || selectedCategory === 'ILLUSTRATOR PROJECTS') && (
          <IllustratorProjectsGallery />
        )}

        {/* 2. Separate Dedicated 3D Artwork Studio Vault */}
        {(selectedCategory === 'ALL' || selectedCategory === '3D') && (
          <Artwork3DGallery onSelectProject={onSelectProject} />
        )}

        {/* 3. Organized Commercial Films, VFX & Brand Design Case Studies */}
        {showCaseStudiesSection && (
          <div
            id="managed-case-studies-section"
            className="mt-10 mb-10 bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-black/10 shadow-sm"
          >
            {/* Structured Section Header & Inline Discipline Sub-Filter */}
            <div className="flex flex-col gap-5 pb-6 mb-8 border-b border-black/10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-xs font-mono tracking-wider text-[#C87D0A] font-bold mb-2">
                    Featured Productions &amp; Breakdowns
                  </span>
                  <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none text-black">
                    {selectedCategory === 'SHORT AD FILM' || activeCaseStudyCategories.length === 1
                      ? 'Short Ad Film'
                      : selectedCategory === 'VFX'
                        ? 'VFX Compositing'
                        : selectedCategory === 'GRAPHIC DESIGN'
                          ? 'Brand & Packaging Design'
                          : 'Films, VFX & Brand Design'}
                  </h3>
                  <p className="text-[#555555] text-xs sm:text-sm mt-2.5 max-w-2xl leading-relaxed">
                    {selectedCategory === 'SHORT AD FILM' || activeCaseStudyCategories.length === 1
                      ? 'Commercial TVC editing, dialogue timing, sound design, and broadcast-grade color grading.'
                      : selectedCategory === 'VFX'
                        ? 'Node-based Nuke compositing, planar tracking, clean plates, and rotoscoping breakdowns.'
                        : selectedCategory === 'GRAPHIC DESIGN'
                          ? 'Commercial packaging systems, character visual development, and seasonal brand campaigns.'
                          : 'Click any project to inspect full video cuts, before-and-after breakdowns, and production notes.'}
                  </p>
                </div>

                <div className="text-xs font-mono text-[#666666] tracking-wide shrink-0 tabular-nums">
                  <span className="text-black font-bold">{visibleCaseStudies.length}</span> /{' '}
                  {selectedCategory === 'ALL'
                    ? caseStudyProjects.length
                    : visibleCaseStudies.length}{' '}
                  {visibleCaseStudies.length === 1 ? 'Film' : 'Case Studies'}
                </div>
              </div>

              {selectedCategory === 'ALL' && activeCaseStudyCategories.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5 bg-black/5 p-1.5 rounded-2xl border border-black/10 self-start">
                  {CASE_STUDY_TABS.filter(
                    (tab) =>
                      tab.id === 'ALL' ||
                      caseStudyProjects.some((p) => p.category === tab.id)
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const isActive = caseStudySubTab === tab.id;
                    const count =
                      tab.id === 'ALL'
                        ? caseStudyProjects.length
                        : caseStudyProjects.filter((p) => p.category === tab.id).length;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCaseStudySubTab(tab.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums ${
                          isActive
                            ? 'bg-black text-[#F7A928] shadow-xs'
                            : 'text-black/70 hover:text-black hover:bg-black/5'
                        }`}
                      >
                        <Icon size={14} />
                        <span>
                          {tab.label} ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Clean, Aligned Case Study Cards Grid */}
            <div
              className={
                visibleCaseStudies.length === 1
                  ? 'grid grid-cols-1 max-w-2xl gap-6'
                  : visibleCaseStudies.length === 2
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              }
            >
              {visibleCaseStudies.map((project, idx) => (
                <article
                  key={project.id}
                  id={`project-card-${project.id}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group relative bg-[#FAFAF8] rounded-2xl border border-black/10 overflow-hidden hover:border-black/35 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  {/* Full-Color 16:10 Media Stage */}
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
                          e.currentTarget.play().catch(() => {});
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                          e.currentTarget.currentTime = 0;
                        }}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <img
                        src={resolveAsset(project.thumbnail)}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                    {/* Clean Minimal Media Cue */}
                    {project.videoUrl && (
                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-black/80 text-[#F7A928] font-mono text-[10px] font-bold border border-white/10 pointer-events-none">
                        {project.title.toUpperCase().includes('RADIO') ? (
                          <>
                            <Radio size={10} className="stroke-[2.5]" />
                            <span>Radio Broadcast</span>
                          </>
                        ) : (
                          <>
                            <Play size={10} className="fill-[#F7A928]" />
                            <span>Hover to preview</span>
                          </>
                        )}
                      </div>
                    )}

                    <span className="absolute top-3 right-3 font-mono text-[11px] font-bold px-2 py-0.5 rounded-xs bg-black/80 text-white/90 border border-white/10 tabular-nums pointer-events-none">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Clean Unboxed Card Footer */}
                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#666666] truncate">
                        <span className="text-[#C87D0A] font-bold">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.categoryDisplay}</span>
                      </div>
                      <h4 className="font-display font-black text-lg sm:text-xl tracking-tight leading-snug text-black group-hover:text-[#C87D0A] transition-colors mt-1 truncate">
                        {project.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#555555] mt-1.5 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-black/10">
                      <span className="font-mono text-[11px] text-[#666666] truncate">
                        {project.software.slice(0, 3).join(' · ')}
                      </span>

                      <div className="w-9 h-9 rounded-full bg-black text-white group-hover:bg-[#F7A928] group-hover:text-black flex items-center justify-center transition-all duration-200 group-hover:rotate-45 shrink-0 shadow-xs">
                        <ArrowUpRight size={17} />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* 4. Dedicated 2D Animation Studio Vault */}
        {(selectedCategory === 'ALL' ||
          selectedCategory === '2D ANIMATION' ||
          (isShortAdFilmActive && (adFilmSubView === 'all' || adFilmSubView === '2d_animation'))) && (
          <Animation2DGallery />
        )}

        {/* 5. Dedicated Showreels Vault (Motion Designing, Client, Graphic, Canva & AI Reels) */}
        {(selectedCategory === 'ALL' ||
          selectedCategory === 'SHOWREELS' ||
          selectedCategory === 'MOTION' ||
          selectedCategory === 'GRAPHIC DESIGN') && (
          <GraphicDesignShowreel
            initialFilter={
              selectedCategory === 'MOTION'
                ? 'MOTION DESIGNING'
                : selectedCategory === 'GRAPHIC DESIGN'
                  ? 'GRAPHIC'
                  : 'ALL'
            }
          />
        )}

        {/* 6. Dedicated Sketch Gallery Vault */}
        {(selectedCategory === 'ALL' || selectedCategory === 'SKETCH GALLERY') && (
          <SketchGallery />
        )}

        {/* 7. Dedicated Web & Digital Experience Vault */}
        {(selectedCategory === 'ALL' || selectedCategory === 'WEB') && (
          <WebExperienceGallery />
        )}

        {/* 8. Dedicated AR VR Labs Vault (Beside UI/UX & Web) */}
        {(selectedCategory === 'ALL' || selectedCategory === 'AR VR LABS') && (
          <ArVrLabsGallery />
        )}
      </div>
    </section>
  );
};
