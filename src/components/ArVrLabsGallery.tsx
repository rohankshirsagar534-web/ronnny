import React, { useState, useEffect, useRef } from 'react';
import { Glasses, Play, Volume2, VolumeX, X } from 'lucide-react';
import { AR_VR_LABS_ITEMS } from '../data/arVrLabsData';
import { resolveAsset } from '../utils/assets';
import { ArVrLabItem } from '../types';

export const ArVrLabsGallery: React.FC = () => {
  const [activeItem, setActiveItem] = useState<ArVrLabItem | null>(null);
  const [isModalMuted, setIsModalMuted] = useState<boolean>(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeItem]);

  const handleToggleMute = () => {
    if (!modalVideoRef.current) return;
    modalVideoRef.current.muted = !modalVideoRef.current.muted;
    setIsModalMuted(modalVideoRef.current.muted);
  };

  return (
    <div
      id="ar-vr-labs-vault"
      className="mt-10 mb-10 bg-[#0d0d0d] text-white rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden"
    >
      {/* Ambient Studio Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7A928]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      {/* Vault Header */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-8 border-b border-white/10">
        <div className="min-w-0">
          <span className="block text-xs font-mono tracking-wider text-[#F7A928] mb-2">
            Spatial &amp; Immersive R&amp;D Archive
          </span>
          <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none text-white flex flex-wrap items-center gap-3">
            <span>AR VR</span>
            <span className="text-[#F7A928] font-mono text-base sm:text-xl font-bold px-2.5 py-1 rounded-xs border border-[#F7A928]/30 bg-[#F7A928]/10 inline-flex items-center gap-1.5">
              <Glasses size={16} />
              <span>LABS</span>
            </span>
          </h3>
          <p className="text-white/70 text-xs sm:text-sm mt-2.5 max-w-2xl leading-relaxed">
            Spatial compositing experiments, clean-plate reconstructions, and AR/VR visual lab reels.
          </p>
        </div>

        <div className="text-xs font-mono text-white/55 tracking-wide shrink-0 tabular-nums">
          <span className="text-[#F7A928] font-bold">{AR_VR_LABS_ITEMS.length}</span> / {AR_VR_LABS_ITEMS.length} Lab Reel
        </div>
      </div>

      {/* Responsive Showcase Grid */}
      <div
        className={
          AR_VR_LABS_ITEMS.length === 1
            ? 'relative z-10 grid grid-cols-1 max-w-3xl gap-6'
            : 'relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
        }
      >
        {AR_VR_LABS_ITEMS.map((item, idx) => (
          <article
            key={item.id}
            id={`ar-vr-lab-card-${item.id}`}
            role="button"
            tabIndex={0}
            onClick={() => {
              setIsModalMuted(false);
              setActiveItem(item);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsModalMuted(false);
                setActiveItem(item);
              }
            }}
            className="group bg-[#141414] border border-white/10 rounded-2xl overflow-hidden hover:border-[#F7A928]/60 hover:-translate-y-1 transition-all duration-200 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7A928]"
          >
            {/* 16:9 Video Preview Stage */}
            <div className="relative w-full aspect-video overflow-hidden bg-[#070707]">
              <video
                src={resolveAsset(item.videoUrl)}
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
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-[#F7A928] text-black flex items-center justify-center shadow-xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200">
                  <Play size={22} className="fill-black ml-0.5" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-black/80 text-[#F7A928] font-mono text-[10px] font-bold border border-white/10 pointer-events-none">
                <span>Hover to preview</span>
              </div>

              <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-xs bg-black/80 text-white/85 font-mono text-[10px] border border-white/10 tabular-nums pointer-events-none">
                {item.duration}
              </div>
            </div>

            {/* Clean Unboxed Footer */}
            <div className="px-5 py-4 bg-[#141414] border-t border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/60 truncate">
                  <span className="text-[#F7A928] font-semibold">AR VR Labs</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.category}</span>
                </div>
                <h4 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#F7A928] transition-colors mt-1 truncate">
                  {item.title}
                </h4>
              </div>
              <span className="font-mono text-xs text-white/45 shrink-0 tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Fullscreen Video Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveItem(null)}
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
              <div className="flex items-center gap-2 text-xs font-mono min-w-0 truncate">
                <span className="text-[#F7A928] font-bold shrink-0">AR VR Labs</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-white/85 font-semibold truncate">{activeItem.category}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label={isModalMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isModalMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-[#F7A928]" />}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Close viewer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Video Player Stage */}
            <div className="relative w-full aspect-video bg-black flex items-center justify-center overflow-hidden">
              <video
                ref={modalVideoRef}
                key={activeItem.id}
                src={resolveAsset(activeItem.videoUrl)}
                poster={resolveAsset(activeItem.posterUrl)}
                controls
                autoPlay
                loop
                playsInline
                className="w-full h-full object-contain"
              >
                <source src={resolveAsset(activeItem.videoUrl)} type="video/mp4" />
              </video>
            </div>

            {/* Details Footer */}
            <div className="px-5 sm:px-6 py-4 sm:py-5 bg-[#181818] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display font-bold text-lg text-white">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-2xl leading-relaxed">
                  {activeItem.description}
                </p>
              </div>
              <div className="font-mono text-[11px] text-white/50 shrink-0">
                {activeItem.software.join(' · ')} · {activeItem.year}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
