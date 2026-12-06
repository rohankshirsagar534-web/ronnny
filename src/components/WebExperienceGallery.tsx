import React, { useState, useRef } from 'react';
import {
  Play,
  Volume2,
  VolumeX,
  ExternalLink,
  X,
  Layers,
  Sparkles,
  Monitor,
  LayoutGrid,
  Maximize2,
  Film
} from 'lucide-react';
import { WEB_EXPERIENCE_ITEMS } from '../data/webExperienceData';
import { resolveAsset } from '../utils/assets';
import { WebExperienceItem } from '../types';

type WebVaultFilter =
  | 'ALL'
  | 'INTERACTION REELS'
  | 'MOODBOARD REELS'
  | 'UI SCREENS'
  | 'DESIGN SYSTEMS';

const UI_SCREEN_CATEGORIES = new Set([
  'Full UI Layout',
  'Desktop Experience',
  'Dashboard & Matrix',
  'Landing Architecture',
]);

const DESIGN_SYSTEM_CATEGORIES = new Set([
  'Component Flow',
  'Design System',
  'Responsive Wireframe',
]);

const matchesWebFilter = (item: WebExperienceItem, filter: WebVaultFilter): boolean => {
  if (filter === 'ALL') return true;
  if (filter === 'INTERACTION REELS') return item.category === 'Interaction Recording';
  if (filter === 'MOODBOARD REELS') return item.category === 'Visual Inspiration Reel';
  if (filter === 'UI SCREENS') return UI_SCREEN_CATEGORIES.has(item.category);
  if (filter === 'DESIGN SYSTEMS') return DESIGN_SYSTEM_CATEGORIES.has(item.category);
  return true;
};

const WEB_VAULT_TABS: {
  id: WebVaultFilter;
  label: string;
  icon: React.FC<{ size?: number }>;
}[] = [
  { id: 'ALL', label: 'ALL', icon: Layers },
  { id: 'INTERACTION REELS', label: 'INTERACTION REELS', icon: Film },
  { id: 'MOODBOARD REELS', label: 'MOODBOARD REELS', icon: Sparkles },
  { id: 'UI SCREENS', label: 'UI SCREENS', icon: Monitor },
  { id: 'DESIGN SYSTEMS', label: 'DESIGN SYSTEMS', icon: LayoutGrid },
];

export const WebExperienceGallery: React.FC = () => {
  const [filter, setFilter] = useState<WebVaultFilter>('ALL');
  const [activeModalItem, setActiveModalItem] = useState<WebExperienceItem | null>(null);
  const [isModalMuted, setIsModalMuted] = useState<boolean>(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const filteredItems = WEB_EXPERIENCE_ITEMS.filter((item) => matchesWebFilter(item, filter));

  const handleToggleMuteModal = () => {
    if (!modalVideoRef.current) return;
    modalVideoRef.current.muted = !modalVideoRef.current.muted;
    setIsModalMuted(modalVideoRef.current.muted);
  };

  return (
    <div
      id="web-experience-gallery-space"
      className="mt-14 mb-8 bg-[#0d0d0d] text-white rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden"
    >
      {/* Decorative Studio Glows & Subtle Architectural Grid */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7A928]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Vault Header matching 2D Animation Studio & Showreels Vault */}
      <div className="relative z-10 flex flex-col gap-6 pb-6 mb-8 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#F7A928] uppercase mb-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#F7A928] animate-pulse" />
              <span>EXCLUSIVE ARCHIVE // INTERACTIVE UI &amp; WEB VAULT</span>
            </div>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white flex flex-wrap items-center gap-3">
              <span>WEB &amp; DIGITAL</span>
              <span className="text-[#F7A928] font-mono text-xl sm:text-2xl font-bold px-2.5 py-0.5 rounded-xs border border-[#F7A928]/30 bg-[#F7A928]/10">
                EXPERIENCES
              </span>
            </h3>
            <p className="text-white/70 text-xs sm:text-sm font-mono mt-2 max-w-2xl leading-relaxed">
              Live screen-recorded interaction flows, responsive web interfaces, curated moodboard reels, and tokenized design systems in one dedicated digital studio.
            </p>
          </div>

          <div className="text-[11px] font-mono text-white/50 uppercase tracking-wider shrink-0">
            <span className="text-[#F7A928] font-bold">{filteredItems.length}</span> / {WEB_EXPERIENCE_ITEMS.length} ASSETS // HOVER TO PREVIEW • CLICK TO INSPECT
          </div>
        </div>

        {/* All-in-One Discipline Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10 self-start">
          {WEB_VAULT_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = filter === tab.id;
            const count = WEB_EXPERIENCE_ITEMS.filter((item) => matchesWebFilter(item, tab.id)).length;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#F7A928] text-black shadow-xs'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon size={13} />
                <span>
                  {tab.label} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Browser-Framed Dark Cards Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredItems.map((item, idx) => {
          const isVideo = item.type === 'video';

          return (
            <div
              key={item.id}
              id={`web-experience-card-${item.id}`}
              onClick={() => {
                setIsModalMuted(false);
                setActiveModalItem(item);
              }}
              className="group relative bg-[#141414] rounded-2xl border border-white/10 overflow-hidden hover:border-[#F7A928]/60 hover:shadow-[0_12px_40px_rgba(247,169,40,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              {/* Minimal Studio Window Chrome Bar */}
              <div className="h-7 px-3 bg-[#1a1a1a] border-b border-white/10 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#F7A928]/80 group-hover:bg-[#F7A928] transition-colors" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/10" />
                </div>
                <span className="font-mono text-[9px] text-white/45 uppercase tracking-widest">
                  WEB #{String(idx + 1).padStart(2, '0')} // {isVideo ? 'LIVE REEL' : 'UI SCREEN'}
                </span>
              </div>

              {/* Media Stage */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070707]">
                {isVideo ? (
                  <div className="w-full h-full relative">
                    <video
                      src={resolveAsset(item.mediaUrl)}
                      poster={item.posterUrl ? resolveAsset(item.posterUrl) : undefined}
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
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-11 h-11 rounded-full bg-[#F7A928] text-black flex items-center justify-center shadow-xl opacity-90 group-hover:scale-110 transition-transform duration-300">
                        <Play size={18} className="fill-black ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-xs text-[9px] font-mono font-bold text-[#F7A928] border border-white/10 pointer-events-none">
                      <Play size={9} className="fill-[#F7A928]" />
                      <span>HOVER TO PREVIEW</span>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full relative flex items-center justify-center bg-gradient-to-br from-[#111111] to-[#050505]">
                    <img
                      src={resolveAsset(item.mediaUrl)}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 group-hover:from-black/40 transition-colors pointer-events-none" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <div className="w-10 h-10 rounded-full bg-[#F7A928] text-black flex items-center justify-center shadow-xl scale-90 group-hover:scale-100 transition-transform">
                        <Maximize2 size={16} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Top-Right Type Pill */}
                <div className="absolute top-2.5 right-2.5 pointer-events-none z-10">
                  <span
                    className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-xs uppercase tracking-wider ${
                      isVideo ? 'bg-[#F7A928] text-black' : 'bg-white/90 text-black'
                    }`}
                  >
                    {isVideo ? 'VIDEO' : 'UI'}
                  </span>
                </div>

                {/* Bottom-Right Category Badge */}
                <div className="absolute bottom-2.5 right-2.5 font-mono text-[9px] bg-black/80 backdrop-blur-md text-white/85 px-2 py-0.5 rounded-xs border border-white/10 pointer-events-none uppercase">
                  {item.year}
                </div>
              </div>

              {/* Card Details Footer */}
              <div className="p-4 flex flex-col justify-between flex-1 gap-2.5">
                <div>
                  <div className="font-mono text-[10px] text-[#F7A928] uppercase tracking-wider mb-1">
                    {item.category}
                  </div>
                  <h4 className="font-display font-bold text-sm uppercase text-white group-hover:text-[#F7A928] transition-colors leading-tight line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-white/60 text-xs mt-1.5 line-clamp-2 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-white/5 gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    {item.software.slice(0, 2).map((sw, sIdx) => (
                      <span
                        key={sIdx}
                        className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded-xs bg-white/5 text-white/60"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.savedlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#F7A928] hover:text-white transition-colors shrink-0"
                  >
                    <span>SAVEDLY</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Studio Inspect Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#121212] rounded-3xl border border-white/15 overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#161616]">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-[#F7A928] font-bold">WEB &amp; DIGITAL ARCHIVE</span>
                <span className="text-white/30">//</span>
                <span className="text-white/80 uppercase font-bold">
                  {activeModalItem.category}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {activeModalItem.type === 'video' && (
                  <button
                    type="button"
                    onClick={handleToggleMuteModal}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    title={isModalMuted ? 'Unmute Audio' : 'Mute Audio'}
                  >
                    {isModalMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveModalItem(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close Viewer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Media Screen */}
            <div className="relative w-full bg-black flex items-center justify-center overflow-hidden max-h-[62vh]">
              {activeModalItem.type === 'video' ? (
                <video
                  ref={modalVideoRef}
                  src={resolveAsset(activeModalItem.mediaUrl)}
                  poster={activeModalItem.posterUrl ? resolveAsset(activeModalItem.posterUrl) : undefined}
                  controls
                  autoPlay
                  loop
                  playsInline
                  muted={isModalMuted}
                  className="max-h-[62vh] w-full object-contain"
                >
                  <source src={resolveAsset(activeModalItem.mediaUrl)} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={resolveAsset(activeModalItem.mediaUrl)}
                  alt={activeModalItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[62vh] max-w-full object-contain p-2"
                />
              )}
            </div>

            {/* Info Footer */}
            <div className="p-5 sm:p-6 bg-[#161616] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <div className="font-mono text-[10px] text-[#F7A928] uppercase tracking-wider mb-1">
                  {activeModalItem.year} ARCHIVE • {activeModalItem.type === 'video' ? 'INTERACTIVE RECORDING' : 'INTERFACE DESIGN'}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl uppercase text-white">
                  {activeModalItem.title}
                </h3>
                <p className="text-white/70 text-xs sm:text-sm mt-1 max-w-2xl font-sans">
                  {activeModalItem.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {activeModalItem.software.map((sw, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[10px] uppercase px-2 py-1 rounded-xs bg-white/10 text-white font-bold"
                  >
                    {sw}
                  </span>
                ))}
                <a
                  href={activeModalItem.savedlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7A928] text-black font-mono font-bold text-xs uppercase hover:bg-white transition-colors"
                >
                  <span>SAVEDLY</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
