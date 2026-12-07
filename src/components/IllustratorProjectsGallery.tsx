import React, { useState, useEffect, useCallback } from 'react';
import {
  PenTool,
  Layers,
  Palette,
  Sparkles,
  MonitorPlay,
  FileText,
  Maximize2,
  Play,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { ILLUSTRATOR_PROJECTS } from '../data/illustratorData';
import { resolveAsset } from '../utils/assets';
import { IllustratorProjectItem } from '../types';

type TabId = 'ALL' | IllustratorProjectItem['category'];

const ILLUSTRATOR_TABS: {
  id: TabId;
  label: string;
  icon: React.FC<{ size?: number }>;
}[] = [
  { id: 'ALL', label: 'All', icon: Layers },
  { id: 'Brand & Logo', label: 'Brand & Logo', icon: Palette },
  { id: 'Digital Art', label: 'Digital Art', icon: Sparkles },
  { id: 'Print Artboards', label: 'Print Artboards', icon: FileText },
  { id: 'Digital Signage', label: 'Digital Signage', icon: MonitorPlay },
];

export const IllustratorProjectsGallery: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<TabId>('ALL');
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [mediaErrors, setMediaErrors] = useState<Record<string, boolean>>({});

  const filteredItems =
    selectedTab === 'ALL'
      ? ILLUSTRATOR_PROJECTS
      : ILLUSTRATOR_PROJECTS.filter((item) => item.category === selectedTab);

  const staticItems = filteredItems.filter((item) => item.orientation === 'landscape');
  const portraitItems = filteredItems.filter((item) => item.orientation === 'portrait');

  const activeIndex = activeItemId
    ? filteredItems.findIndex((item) => item.id === activeItemId)
    : -1;
  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null;

  const handlePrev = useCallback(() => {
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveItemId(filteredItems[prevIdx].id);
  }, [filteredItems, activeIndex]);

  const handleNext = useCallback(() => {
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % filteredItems.length;
    setActiveItemId(filteredItems[nextIdx].id);
  }, [filteredItems, activeIndex]);

  useEffect(() => {
    if (!activeItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveItemId(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeItem, handlePrev, handleNext]);

  const markMediaError = (id: string) => {
    setMediaErrors((prev) => ({ ...prev, [id]: true }));
  };

  const renderCard = (item: IllustratorProjectItem, globalIdx: number) => {
    const isVideo = item.mediaType === 'video';
    const isPdf = item.mediaType === 'pdf';
    const isPortrait = item.orientation === 'portrait';
    const hasError = Boolean(mediaErrors[item.id]);

    return (
      <article
        key={item.id}
        id={`illustrator-card-${item.id}`}
        role="button"
        tabIndex={0}
        onClick={() => setActiveItemId(item.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setActiveItemId(item.id);
          }
        }}
        className="group bg-[#141414] border border-white/10 rounded-2xl overflow-hidden hover:border-[#F7A928]/60 hover:-translate-y-1 transition-all duration-200 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A928]"
      >
        {/* Aspect-Native Media Stage (Zero Cropping) */}
        <div
          className={`relative w-full overflow-hidden bg-[#0A0A0A] flex items-center justify-center ${
            isPortrait ? 'aspect-[10/16]' : 'aspect-[4/3]'
          }`}
        >
          {hasError ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-[#1a1a1a] to-[#0b0b0b]">
              <PenTool size={24} className="text-[#F7A928]" />
              <span className="font-display font-bold text-sm text-white">{item.title}</span>
            </div>
          ) : isVideo ? (
            <video
              src={resolveAsset(item.mediaUrl)}
              poster={resolveAsset(item.posterUrl)}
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
              onError={() => markMediaError(item.id)}
              className="w-full h-full object-contain bg-[#0A0A0A] transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <img
              src={resolveAsset(item.posterUrl)}
              alt={item.title}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => markMediaError(item.id)}
              className="w-full h-full object-contain p-2 bg-[#0F0F0F] transition-transform duration-300 group-hover:scale-[1.02]"
            />
          )}

          {/* Subtle Hover Action Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 pointer-events-none flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-[#F7A928] text-black flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200">
              {isVideo ? <Play size={16} className="fill-black ml-0.5" /> : <Maximize2 size={15} />}
            </div>
          </div>

          {/* Minimal Media Hint */}
          {(isVideo || isPdf) && (
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-xs bg-black/80 text-white/85 font-mono text-[10px] pointer-events-none border border-white/10">
              {isVideo ? 'Motion' : 'PDF'}
            </div>
          )}
        </div>

        {/* Simple 1-2 Word Caption Footer */}
        <div className="px-4 py-3 bg-[#141414] border-t border-white/10 flex items-center justify-between gap-2">
          <h4 className="font-display font-bold text-sm tracking-wide text-white group-hover:text-[#F7A928] transition-colors truncate">
            {item.title}
          </h4>
          <span className="font-mono text-[11px] text-white/45 shrink-0 tabular-nums">
            {String(globalIdx + 1).padStart(2, '0')}
          </span>
        </div>
      </article>
    );
  };

  return (
    <div
      id="illustrator-projects-vault"
      className="mt-10 mb-10 bg-[#0d0d0d] text-white rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden"
    >
      {/* Ambient Studio Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7A928]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      {/* Vault Header */}
      <div className="relative z-10 flex flex-col gap-6 pb-6 mb-8 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="block text-xs font-mono tracking-wider text-[#F7A928] mb-2">
              Vector, Logo &amp; Illustration Archive
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none text-white flex flex-wrap items-center gap-3">
              <span>ILLUSTRATOR</span>
              <span className="text-[#F7A928] font-mono text-base sm:text-xl font-bold px-2.5 py-1 rounded-xs border border-[#F7A928]/30 bg-[#F7A928]/10 inline-flex items-center gap-1.5">
                <PenTool size={16} />
                <span>PROJECTS</span>
              </span>
            </h3>
            <p className="text-white/70 text-xs sm:text-sm mt-2.5 max-w-2xl leading-relaxed">
              Brand logos, color guides, digital illustrations, print artboards, and animated campus signage.
            </p>
          </div>

          <div className="text-xs font-mono text-white/55 tracking-wide shrink-0 tabular-nums">
            <span className="text-[#F7A928] font-bold">{filteredItems.length}</span> / {ILLUSTRATOR_PROJECTS.length} Works
          </div>
        </div>

        {/* Interactive Segmented Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10 self-start">
          {ILLUSTRATOR_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedTab === tab.id;
            const count =
              tab.id === 'ALL'
                ? ILLUSTRATOR_PROJECTS.length
                : ILLUSTRATOR_PROJECTS.filter((i) => i.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSelectedTab(tab.id);
                  setActiveItemId(null);
                }}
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

      {/* Aspect-Native Gallery Sections */}
      <div className="relative z-10 flex flex-col gap-10">
        {staticItems.length > 0 && (
          <div>
            {selectedTab === 'ALL' && (
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-white/10">
                <span className="font-display font-bold text-sm sm:text-base tracking-wide text-white">
                  Logos, Digital Art &amp; Print
                </span>
                <span className="font-mono text-xs text-white/50 tabular-nums">
                  {staticItems.length} Artworks
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {staticItems.map((item) =>
                renderCard(
                  item,
                  filteredItems.findIndex((f) => f.id === item.id)
                )
              )}
            </div>
          </div>
        )}

        {portraitItems.length > 0 && (
          <div>
            {selectedTab === 'ALL' && (
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-white/10">
                <span className="font-display font-bold text-sm sm:text-base tracking-wide text-white">
                  Digital Signage
                </span>
                <span className="font-mono text-xs text-white/50 tabular-nums">
                  {portraitItems.length} Reels
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {portraitItems.map((item) =>
                renderCard(
                  item,
                  filteredItems.findIndex((f) => f.id === item.id)
                )
              )}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveItemId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="bg-[#141414] border border-white/15 rounded-3xl max-w-5xl w-full max-h-[94vh] overflow-hidden text-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/10 bg-[#181818] gap-4">
              <div className="flex items-center gap-2 text-xs font-mono min-w-0 truncate tabular-nums">
                <span className="text-[#F7A928] font-bold shrink-0">Illustrator</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-white/85 font-semibold truncate">{activeItem.category}</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-white/55 shrink-0">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A928]"
                      aria-label="Previous artwork"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A928]"
                      aria-label="Next artwork"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveItemId(null)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A928]"
                  aria-label="Close viewer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Unobstructed Artwork / Video Stage */}
            <div className="relative w-full bg-[#070707] flex items-center justify-center p-4 sm:p-6 min-h-[300px] max-h-[68vh] overflow-hidden">
              {activeItem.mediaType === 'video' ? (
                <video
                  key={activeItem.id}
                  src={resolveAsset(activeItem.mediaUrl)}
                  poster={resolveAsset(activeItem.posterUrl)}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-[63vh] max-w-full object-contain rounded-lg"
                >
                  <source src={resolveAsset(activeItem.mediaUrl)} type="video/mp4" />
                </video>
              ) : (
                <img
                  key={activeItem.id}
                  src={resolveAsset(activeItem.mediaUrl)}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[63vh] max-w-full object-contain rounded-lg"
                />
              )}
            </div>

            {/* Clean Details & PDF Action Footer */}
            <div className="px-5 sm:px-6 py-4 sm:py-5 bg-[#181818] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-display font-bold text-lg text-white">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-2xl leading-relaxed">
                  {activeItem.description}
                </p>
                <div className="mt-2 font-mono text-[11px] text-white/50">
                  {activeItem.software.join(' · ')} · {activeItem.year}
                </div>
              </div>

              {activeItem.pdfUrl && (
                <a
                  href={resolveAsset(activeItem.pdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F7A928] text-black hover:bg-white font-mono font-bold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <FileText size={14} />
                  <span>Open Original PDF</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
