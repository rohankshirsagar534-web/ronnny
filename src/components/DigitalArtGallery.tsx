import React, { useState } from 'react';
import {
  Palette,
  ExternalLink,
  X,
  Maximize2,
  Layers
} from 'lucide-react';
import { DIGITAL_ART_ITEMS } from '../data/digitalArtData';
import { resolveAsset } from '../utils/assets';
import { DigitalArtItem } from '../types';

export const DigitalArtGallery: React.FC = () => {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('ALL');
  const [activeModalItem, setActiveModalItem] = useState<DigitalArtItem | null>(null);

  const subCategories = [
    'ALL',
    'Character Concept',
    'Environment Concept',
    'Keyframe Concept',
    'Digital Portraiture',
    'Vector & Iconography',
    'Sci-Fi Concept',
    'Narrative Illustration'
  ];

  const filteredItems =
    selectedSubCategory === 'ALL'
      ? DIGITAL_ART_ITEMS
      : DIGITAL_ART_ITEMS.filter((item) => item.category === selectedSubCategory);

  return (
    <div
      id="digital-art-gallery-space"
      className="mt-12 mb-6 bg-[#0d0d0d] text-white rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl relative overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7A928]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

      {/* Vault Header */}
      <div className="relative z-10 flex flex-col gap-6 pb-6 mb-8 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="block text-xs font-mono tracking-widest text-[#F7A928] uppercase mb-2">
              Concept Art Archive
            </span>
            <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none text-white flex flex-wrap items-center gap-3">
              <span>DIGITAL ART</span>
              <span className="text-[#F7A928] font-mono text-base sm:text-xl font-bold px-2.5 py-1 rounded-xs border border-[#F7A928]/30 bg-[#F7A928]/10 inline-flex items-center gap-1.5">
                <Palette size={16} />
                <span>SUITE</span>
              </span>
            </h3>
            <p className="text-white/65 text-xs sm:text-sm mt-2.5 max-w-2xl leading-relaxed">
              Concept keyframes, character paintings, and vector illustrations from the visual development archive.
            </p>
          </div>

          <div className="text-xs font-mono text-white/50 uppercase tracking-wider shrink-0 tabular-nums">
            <span className="text-[#F7A928] font-bold">{filteredItems.length}</span> / {DIGITAL_ART_ITEMS.length} Artworks
          </div>
        </div>

        {/* Clean Wrapped Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10 self-start">
          {subCategories.map((cat) => {
            const isActive = selectedSubCategory === cat;
            const count =
              cat === 'ALL'
                ? DIGITAL_ART_ITEMS.length
                : DIGITAL_ART_ITEMS.filter((i) => i.category === cat).length;

            if (count === 0 && cat !== 'ALL') return null;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedSubCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap uppercase tabular-nums ${
                  isActive
                    ? 'bg-[#F7A928] text-black shadow-xs'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat === 'ALL' && <Layers size={12} />}
                <span>
                  {cat} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Uniform Aligned Cards Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            id={`digital-art-card-${item.id}`}
            onClick={() => setActiveModalItem(item)}
            className="group bg-[#141414] border border-white/10 rounded-2xl overflow-hidden hover:border-[#F7A928]/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
          >
            {/* Uniform 4:3 Image Frame */}
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0a0a0a]">
              <img
                src={resolveAsset(item.imageUrl)}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#F7A928] text-black flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200">
                  <Maximize2 size={16} />
                </div>
              </div>
            </div>

            {/* Clean Card Info */}
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#F7A928] uppercase tracking-wider mb-1">
                  <span className="truncate">{item.category}</span>
                  <span className="text-white/45 shrink-0 tabular-nums">{item.year}</span>
                </div>
                <h4 className="font-display font-bold text-sm uppercase text-white group-hover:text-[#F7A928] transition-colors leading-snug truncate">
                  {item.title}
                </h4>
                <p className="text-xs text-white/60 mt-1.5 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 min-w-0 overflow-hidden">
                  {item.software.slice(0, 2).map((sw, sIdx) => (
                    <span
                      key={sIdx}
                      className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded-xs bg-white/5 text-white/60 whitespace-nowrap truncate"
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
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-[#141414] border border-white/15 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto text-white shadow-2xl flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 sticky top-0 bg-[#141414]/95 backdrop-blur-md z-10">
              <div className="flex items-center gap-2 text-xs font-mono min-w-0">
                <span className="text-[#F7A928] font-bold uppercase shrink-0">
                  {activeModalItem.category}
                </span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-white/60 tabular-nums shrink-0">{activeModalItem.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                aria-label="Close artwork viewer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Image Frame */}
            <div className="p-5 sm:p-8 flex flex-col items-center">
              <div className="relative max-h-[60vh] rounded-xl overflow-hidden bg-black border border-white/10 shadow-2xl flex items-center justify-center">
                <img
                  src={resolveAsset(activeModalItem.imageUrl)}
                  alt={activeModalItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto object-contain rounded-xl"
                />
              </div>

              {/* Text Meta Info */}
              <div className="w-full mt-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-white">
                    {activeModalItem.title}
                  </h3>
                  <a
                    href={activeModalItem.savedlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F7A928] text-black font-mono font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors shrink-0 self-start sm:self-auto"
                  >
                    <span>Open Source</span>
                    <ExternalLink size={13} />
                  </a>
                </div>

                <p className="text-sm text-white/75 leading-relaxed">
                  {activeModalItem.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 text-xs font-mono">
                  {activeModalItem.software.map((sw, idx) => (
                    <span key={idx} className="bg-white/10 px-2.5 py-1 rounded-xs text-white">
                      {sw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
