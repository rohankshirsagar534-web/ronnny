import React, { useState } from 'react';
import {
  Box,
  Layers,
  Globe,
  User,
  Sparkles,
  Car,
  Play,
  ArrowUpRight,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { resolveAsset } from '../utils/assets';

interface Artwork3DGalleryProps {
  onSelectProject: (project: Project) => void;
}

type Artwork3DTab = 'ALL' | 'Environment' | 'Character' | 'Animation' | 'Automotive';

const get3DSubCategory = (project: Project): Exclude<Artwork3DTab, 'ALL'> => {
  if (project.id.includes('world')) return 'Environment';
  if (project.id.includes('character')) return 'Character';
  if (project.id.includes('procedural')) return 'Animation';
  return 'Automotive';
};

const TABS: {
  id: Artwork3DTab;
  label: string;
  icon: React.FC<{ size?: number }>;
}[] = [
  { id: 'ALL', label: 'All', icon: Layers },
  { id: 'Environment', label: 'Environment', icon: Globe },
  { id: 'Character', label: 'Character', icon: User },
  { id: 'Animation', label: 'Animation', icon: Sparkles },
  { id: 'Automotive', label: 'Automotive', icon: Car },
];

export const Artwork3DGallery: React.FC<Artwork3DGalleryProps> = ({
  onSelectProject,
}) => {
  const [selectedTab, setSelectedTab] = useState<Artwork3DTab>('ALL');

  const artworks3D = PROJECTS.filter((p) => p.category === '3D');

  const filteredItems =
    selectedTab === 'ALL'
      ? artworks3D
      : artworks3D.filter((p) => get3DSubCategory(p) === selectedTab);

  return (
    <div
      id="artwork-3d-studio-vault"
      className="mt-10 mb-10 bg-[#0d0d0d] text-white rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden"
    >
      {/* Ambient Studio Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7A928]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      {/* Vault Header */}
      <div className="relative z-10 flex flex-col gap-6 pb-6 mb-8 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="block text-xs font-mono tracking-wider text-[#F7A928] mb-2">
              3D Modeling &amp; LookDev Archive
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none text-white flex flex-wrap items-center gap-3">
              <span>3D ARTWORK</span>
              <span className="text-[#F7A928] font-mono text-base sm:text-xl font-bold px-2.5 py-1 rounded-xs border border-[#F7A928]/30 bg-[#F7A928]/10 inline-flex items-center gap-1.5">
                <Box size={16} />
                <span>STUDIO</span>
              </span>
            </h3>
            <p className="text-white/70 text-xs sm:text-sm mt-2.5 max-w-2xl leading-relaxed">
              Blender environment renders, quad-topology character turntables, 3D animation &amp; studio lighting studies, and hard-surface vehicle models.
            </p>
          </div>

          <div className="text-xs font-mono text-white/55 tracking-wide shrink-0 tabular-nums">
            <span className="text-[#F7A928] font-bold">{filteredItems.length}</span> / {artworks3D.length} Artworks
          </div>
        </div>

        {/* Sub-Category Segmented Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10 self-start">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedTab === tab.id;
            const count =
              tab.id === 'ALL'
                ? artworks3D.length
                : artworks3D.filter((p) => get3DSubCategory(p) === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A928] ${
                  isActive
                    ? 'bg-[#F7A928] text-black shadow-xs'
                    : 'text-white/75 hover:text-white hover:bg-white/10'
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
      </div>

      {/* Balanced 3D Artwork Grid */}
      <div
        className={
          filteredItems.length === 1
            ? 'relative z-10 grid grid-cols-1 max-w-2xl gap-5'
            : 'relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6'
        }
      >
        {filteredItems.map((project, idx) => {
          const subCat = get3DSubCategory(project);

          return (
            <article
              key={project.id}
              id={`artwork-3d-card-${project.id}`}
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              className="group bg-[#141414] border border-white/10 rounded-2xl overflow-hidden hover:border-[#F7A928]/60 hover:-translate-y-1 transition-all duration-200 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A928]"
            >
              {/* Full-Color 16:10 Media Stage */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#070707] shrink-0">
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
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <img
                    src={resolveAsset(project.thumbnail)}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                {project.videoUrl && (
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-black/80 text-[#F7A928] font-mono text-[10px] font-bold border border-white/10 pointer-events-none">
                    <Play size={10} className="fill-[#F7A928]" />
                    <span>Hover to preview</span>
                  </div>
                )}

                <span className="absolute top-3 right-3 font-mono text-[11px] font-bold px-2 py-0.5 rounded-xs bg-black/80 text-white/85 border border-white/10 tabular-nums pointer-events-none">
                  3D · {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Clean Unboxed Card Footer */}
              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/60 truncate">
                    <span className="text-[#F7A928] font-semibold">{subCat}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.categoryDisplay}</span>
                  </div>
                  <h4 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#F7A928] transition-colors mt-1 truncate">
                    {project.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-white/65 mt-1.5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-white/10">
                  <span className="font-mono text-[11px] text-white/50 truncate">
                    {project.software.slice(0, 3).join(' · ')}
                  </span>

                  <div className="w-9 h-9 rounded-full bg-white/10 text-white group-hover:bg-[#F7A928] group-hover:text-black flex items-center justify-center transition-all duration-200 group-hover:rotate-45 shrink-0">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
