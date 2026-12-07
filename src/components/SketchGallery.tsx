import React, { useState } from 'react';
import {
  PenTool,
  Layers,
  Maximize2,
  X,
  User,
  Film,
  Compass,
  Feather
} from 'lucide-react';
import { SKETCH_GALLERY_ITEMS } from '../data/sketchData';
import { resolveAsset } from '../utils/assets';
import { SketchItem } from '../types';

const SKETCH_TABS: {
  id: string;
  label: string;
  icon: React.FC<{ size?: number }>;
}[] = [
  { id: 'ALL', label: 'ALL', icon: Layers },
  { id: 'Character & Gestures', label: 'CHARACTER', icon: User },
  { id: 'Storyboard Thumbnails', label: 'STORYBOARD', icon: Film },
  { id: 'Environment Studies', label: 'ENVIRONMENT', icon: Compass },
  { id: 'Ink & Concept', label: 'INK & CONCEPT', icon: Feather },
];

export const SketchGallery: React.FC = () => {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('ALL');
  const [activeSketchModal, setActiveSketchModal] = useState<SketchItem | null>(null);
  const [showUnderdrawing, setShowUnderdrawing] = useState<boolean>(false);

  const filteredSketches =
    selectedSubCategory === 'ALL'
      ? SKETCH_GALLERY_ITEMS
      : SKETCH_GALLERY_ITEMS.filter((item) => item.category === selectedSubCategory);

  return (
    <div
      id="sketch-gallery-vault"
      className="mt-12 mb-6 bg-[#0d0d0d] text-white rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden"
    >
      {/* Decorative Ambient Glows matching Studio Vaults */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7A928]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      {/* Vault Header */}
      <div className="relative z-10 flex flex-col gap-6 pb-6 mb-8 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="block text-xs font-mono tracking-widest text-[#F7A928] uppercase mb-2">
              Analog Sketchbook Archive
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none text-white flex flex-wrap items-center gap-3">
              <span>SKETCH</span>
              <span className="text-[#F7A928] font-mono text-base sm:text-xl font-bold px-2.5 py-1 rounded-xs border border-[#F7A928]/30 bg-[#F7A928]/10 inline-flex items-center gap-1.5">
                <PenTool size={16} />
                <span>GALLERY</span>
              </span>
            </h3>
            <p className="text-white/65 text-xs sm:text-sm mt-2.5 max-w-2xl leading-relaxed">
              Hand-drawn character studies, storyboards, ink compositions, and observational sketches.
            </p>
          </div>

          <div className="text-xs font-mono text-white/50 uppercase tracking-wider shrink-0 tabular-nums">
            <span className="text-[#F7A928] font-bold">{filteredSketches.length}</span> / {SKETCH_GALLERY_ITEMS.length} Sketches
          </div>
        </div>

        {/* Clean Wrapped Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10 self-start">
          {SKETCH_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedSubCategory === tab.id;
            const count =
              tab.id === 'ALL'
                ? SKETCH_GALLERY_ITEMS.length
                : SKETCH_GALLERY_ITEMS.filter((i) => i.category === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedSubCategory(tab.id)}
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

      {/* Uniform, Aligned Sketch Grid — Clean Artwork + Minimal 1-2 Word Captions */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredSketches.map((item, idx) => (
          <div
            key={item.id}
            id={`sketch-card-${item.id}`}
            onClick={() => {
              setActiveSketchModal(item);
              setShowUnderdrawing(false);
            }}
            className="group bg-[#141414] border border-white/10 rounded-2xl overflow-hidden hover:border-[#F7A928]/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
          >
            {/* Uniform Aspect Frame — Zero Text Clutter Over Image */}
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0a0a0a]">
              <img
                src={resolveAsset(item.imageUrl)}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#F7A928] text-black flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200">
                  <Maximize2 size={16} />
                </div>
              </div>
            </div>

            {/* Minimal 1-2 Word Caption Bar */}
            <div className="px-4 py-3 bg-[#141414] border-t border-white/10 flex items-center justify-between gap-2">
              <h4 className="font-display font-bold text-sm uppercase tracking-wide text-white group-hover:text-[#F7A928] transition-colors truncate">
                {item.title}
              </h4>
              <span className="font-mono text-[10px] text-white/40 shrink-0">
                #{String(idx + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal for Full Sketch Inspection */}
      {activeSketchModal && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveSketchModal(null)}
        >
          <div
            className="bg-[#141414] border border-white/15 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden text-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#181818]">
              <div className="flex items-center gap-2 text-xs font-mono min-w-0">
                <span className="text-[#F7A928] font-bold uppercase shrink-0">Sketch Gallery</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-white/80 uppercase font-bold truncate">{activeSketchModal.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSketchModal(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                title="Close Viewer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Full Artwork Display */}
            <div className="relative w-full bg-black flex items-center justify-center p-4 max-h-[68vh]">
              <img
                src={resolveAsset(
                  showUnderdrawing && activeSketchModal.roughSketchUrl
                    ? activeSketchModal.roughSketchUrl
                    : activeSketchModal.imageUrl
                )}
                alt={activeSketchModal.title}
                referrerPolicy="no-referrer"
                className="max-h-[64vh] max-w-full object-contain rounded-lg"
              />

              {activeSketchModal.roughSketchUrl && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/80 backdrop-blur-md p-1 rounded-full border border-white/20">
                  <button
                    type="button"
                    onClick={() => setShowUnderdrawing(false)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                      !showUnderdrawing ? 'bg-[#F7A928] text-black' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    FINAL
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowUnderdrawing(true)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                      showUnderdrawing ? 'bg-[#F7A928] text-black' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    STUDY
                  </button>
                </div>
              )}
            </div>

            {/* Clean Minimal Footer */}
            <div className="px-6 py-4 bg-[#181818] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="font-display font-bold text-lg uppercase text-white">
                {activeSketchModal.title}
              </h3>
              <span className="font-mono text-xs text-[#F7A928] uppercase">
                {activeSketchModal.medium} • {activeSketchModal.year}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
