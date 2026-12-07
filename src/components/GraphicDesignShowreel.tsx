import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Layers,
  Film,
  Briefcase,
  Palette,
  Wand2,
  Sparkles,
  X,
  Maximize2,
  Volume2,
  VolumeX
} from 'lucide-react';
import { GRAPHIC_DESIGN_REELS } from '../data/graphicDesignData';
import { GraphicDesignReel } from '../types';
import { resolveAsset } from '../utils/assets';

type ShowreelFilter =
  | 'ALL'
  | 'MOTION DESIGNING'
  | 'CLIENT'
  | 'GRAPHIC'
  | 'CANVA'
  | 'AI REELS';

interface GraphicDesignShowreelProps {
  initialFilter?: ShowreelFilter;
}

const SHOWREEL_TABS: { id: ShowreelFilter; label: string; icon: React.FC<{ size?: number }> }[] = [
  { id: 'ALL', label: 'ALL', icon: Layers },
  { id: 'MOTION DESIGNING', label: 'MOTION DESIGNING', icon: Film },
  { id: 'CLIENT', label: 'CLIENT', icon: Briefcase },
  { id: 'GRAPHIC', label: 'GRAPHIC', icon: Palette },
  { id: 'CANVA', label: 'CANVA', icon: Wand2 },
  { id: 'AI REELS', label: 'AI REELS', icon: Sparkles },
];

export const GraphicDesignShowreel: React.FC<GraphicDesignShowreelProps> = ({
  initialFilter = 'ALL',
}) => {
  const [filter, setFilter] = useState<ShowreelFilter>(initialFilter);
  const [activeReel, setActiveReel] = useState<GraphicDesignReel | null>(null);
  const [isModalMuted, setIsModalMuted] = useState<boolean>(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  const items =
    filter === 'ALL'
      ? GRAPHIC_DESIGN_REELS
      : GRAPHIC_DESIGN_REELS.filter(
          (reel) => (reel.category || '').toUpperCase() === filter
        );

  const getVideoUrl = (reel: GraphicDesignReel) =>
    reel.videoUrl.includes('kd46rzq7') || reel.videoUrl.includes('typography_graphic_design')
      ? resolveAsset('/videos/typography_graphic_design.mp4')
      : resolveAsset(reel.videoUrl);

  const getPosterUrl = (reel: GraphicDesignReel) =>
    reel.videoUrl.includes('kd46rzq7') || reel.videoUrl.includes('typography_graphic_design')
      ? resolveAsset('/images/typography_design_poster.jpg')
      : resolveAsset(reel.poster);

  const handleToggleMuteModal = () => {
    if (!modalVideoRef.current) return;
    modalVideoRef.current.muted = !modalVideoRef.current.muted;
    setIsModalMuted(modalVideoRef.current.muted);
  };

  return (
    <div
      id="graphic-design-showreel"
      className="mt-12 mb-6 bg-[#0d0d0d] text-white rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden"
    >
      {/* Decorative background glows matching 2D Animation Studio */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7A928]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      {/* Header bar of the dedicated Showreels vault */}
      <div className="relative z-10 flex flex-col gap-6 pb-6 mb-8 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="block text-xs font-mono tracking-widest text-[#F7A928] uppercase mb-2">
              Vertical Reel Archive
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none text-white flex flex-wrap items-center gap-3">
              <span>SHOWREELS</span>
              <span className="text-[#F7A928] font-mono text-base sm:text-xl font-bold px-2.5 py-1 rounded-xs border border-[#F7A928]/30 bg-[#F7A928]/10">
                VAULT
              </span>
            </h3>
            <p className="text-white/65 text-xs sm:text-sm mt-2.5 max-w-2xl leading-relaxed">
              Motion design, client campaigns, graphic visuals, Canva edits, and AI reels in one vertical showcase.
            </p>
          </div>

          <div className="text-xs font-mono text-white/50 uppercase tracking-wider shrink-0 tabular-nums">
            <span className="text-[#F7A928] font-bold">{items.length}</span> / {GRAPHIC_DESIGN_REELS.length} Reels
          </div>
        </div>

        {/* All-in-one Discipline Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10 self-start">
          {SHOWREEL_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = filter === tab.id;
            const count =
              tab.id === 'ALL'
                ? GRAPHIC_DESIGN_REELS.length
                : GRAPHIC_DESIGN_REELS.filter(
                    (r) => (r.category || '').toUpperCase() === tab.id
                  ).length;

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

      {/* Grid of Showreel items matching 2D Animation Vault card styling */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((reel, idx) => {
          const videoSrc = getVideoUrl(reel);
          const posterSrc = getPosterUrl(reel);

          return (
            <div
              key={reel.id}
              id={`graphic-reel-${reel.id}`}
              className="group relative bg-[#141414] rounded-2xl border border-white/10 overflow-hidden hover:border-[#F7A928]/60 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* 9:16 Vertical Media Wrapper */}
              <div
                className="relative aspect-[9/16] w-full overflow-hidden bg-black cursor-pointer"
                onClick={() => {
                  setIsModalMuted(false);
                  setActiveReel(reel);
                }}
              >
                <video
                  src={videoSrc}
                  poster={posterSrc}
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

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/40 group-hover:from-black/50 group-hover:via-transparent transition-colors pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none z-10">
                  <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded-xs bg-black/80 backdrop-blur-md text-[#F7A928] border border-white/10 uppercase shrink-0">
                    REEL #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded-xs uppercase tracking-wider bg-[#F7A928] text-black truncate">
                    {reel.category || 'REEL'}
                  </span>
                </div>

                {/* Center Hover Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                  <div className="w-12 h-12 rounded-full bg-[#F7A928] text-black flex items-center justify-center shadow-2xl opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    <Play size={20} className="fill-black ml-0.5" />
                  </div>
                </div>

                {/* Bottom Hover & Duration Badges */}
                <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-xs text-[10px] font-mono font-bold text-[#F7A928] border border-white/10 pointer-events-none">
                  <Play size={10} className="fill-[#F7A928]" />
                  <span>HOVER TO PREVIEW</span>
                </div>

                <div className="absolute bottom-2.5 right-2.5 font-mono text-[9px] bg-black/80 backdrop-blur-md text-white/90 px-2 py-0.5 rounded-xs border border-white/10 pointer-events-none">
                  {reel.duration || '9:16'}
                </div>
              </div>

              {/* Card Text Info */}
              <div
                className="p-4 flex flex-col justify-between flex-1 gap-2.5 cursor-pointer"
                onClick={() => {
                  setIsModalMuted(false);
                  setActiveReel(reel);
                }}
              >
                <div>
                  <div className="font-mono text-[10px] text-[#F7A928] uppercase tracking-wider mb-1 tabular-nums">
                    {reel.category || 'SHOWREEL'} · {reel.year || '2026'}
                  </div>
                  <h4 className="font-display font-bold text-sm uppercase text-white group-hover:text-[#F7A928] transition-colors leading-tight line-clamp-1">
                    {reel.title}
                  </h4>
                  <p className="text-white/60 text-xs mt-1.5 line-clamp-2 leading-relaxed font-sans">
                    {reel.tagline}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 gap-2">
                  <div className="flex flex-wrap items-center gap-1">
                    {reel.software.slice(0, 2).map((sw, sIdx) => (
                      <span
                        key={sIdx}
                        className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded-xs bg-white/5 text-white/60"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>

                  <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#F7A928] group-hover:text-white transition-colors shrink-0">
                    <Maximize2 size={10} />
                    <span>WATCH</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Inspect Modal for any Showreel */}
      {activeReel && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#121212] rounded-3xl border border-white/15 overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#161616]">
              <div className="flex items-center gap-2 text-xs font-mono min-w-0">
                <span className="text-[#F7A928] font-bold uppercase shrink-0">Showreels</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-white/80 uppercase font-bold truncate">
                  {activeReel.category || 'Reel'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleMuteModal}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  title={isModalMuted ? 'Unmute Audio' : 'Mute Audio'}
                >
                  {isModalMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close Viewer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Vertical-Friendly Video Screen */}
            <div className="relative w-full bg-black flex items-center justify-center overflow-hidden max-h-[65vh]">
              <video
                ref={modalVideoRef}
                src={getVideoUrl(activeReel)}
                poster={getPosterUrl(activeReel)}
                controls
                autoPlay
                loop
                playsInline
                muted={isModalMuted}
                className="max-h-[65vh] w-auto max-w-full object-contain"
              >
                <source src={getVideoUrl(activeReel)} type="video/mp4" />
              </video>
            </div>

            {/* Info Footer */}
            <div className="p-5 sm:p-6 bg-[#161616] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <div className="font-mono text-[10px] text-[#F7A928] uppercase tracking-wider mb-1">
                  REEL #{activeReel.number} • {activeReel.duration || '9:16'} • {activeReel.year || '2026'}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl uppercase text-white">
                  {activeReel.title}
                </h3>
                <p className="text-white/70 text-xs sm:text-sm mt-1 max-w-xl font-sans">
                  {activeReel.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {activeReel.software.map((sw, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[10px] uppercase px-2 py-1 rounded-xs bg-white/10 text-white font-bold"
                  >
                    {sw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
