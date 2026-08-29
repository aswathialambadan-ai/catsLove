import React, { useState } from 'react';
import { ANNIVERSARY_CONFIG, type PolaroidPhotoData } from '../config/anniversaryData';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';
import { RefreshCw, Sparkles, MapPin, Calendar, Maximize2, X, Heart, ArrowRight, ArrowDown } from 'lucide-react';

interface PolaroidGalleryProps {
  onReplayStory: () => void;
}

export const PolaroidGallery: React.FC<PolaroidGalleryProps> = ({ onReplayStory }) => {
  const photos: PolaroidPhotoData[] = ANNIVERSARY_CONFIG.polaroidPhotos;
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidPhotoData | null>(null);
  const [activeYearFilter, setActiveYearFilter] = useState<string | null>(null);

  const handlePhotoClick = (photo: PolaroidPhotoData) => {
    soundEngine.playSparkle();
    setSelectedPhoto(photo);
  };

  const handleCloseModal = () => {
    soundEngine.playPop();
    setSelectedPhoto(null);
  };

  // Washi tape gradients for scrapbook polaroid effect
  const tapeColors = [
    'from-pink-300/80 to-rose-300/80 border-pink-400/50',
    'from-purple-300/80 to-indigo-300/80 border-purple-400/50',
    'from-amber-300/80 to-pink-300/80 border-amber-400/50',
    'from-emerald-300/80 to-teal-300/80 border-emerald-400/50',
  ];

  const rotations = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-1.5'];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 sm:space-y-12 text-center select-none animate-fade-in py-4 sm:py-6 px-2 sm:px-4">
      {/* SCRAPBOOK HEADER & TITLE */}
      <div className="space-y-2.5 sm:space-y-3 relative">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 backdrop-blur-md text-pink-600 font-extrabold text-xs md:text-sm shadow-sm border border-pink-300/60 animate-bounce">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-500 animate-spin" />
          <span>Our Yearly Timeline Scrapbook</span>
          <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-500 fill-rose-500" />
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent filter drop-shadow-sm tracking-tight px-1">
          Us Through The Years ❤️
        </h2>

        <p className="font-handwriting text-sm sm:text-lg md:text-xl text-purple-800 font-bold max-w-lg mx-auto leading-relaxed px-2">
          "Connected by love step-by-step from 2023 to 2026 & into eternity..." 🐾
        </p>

        {/* YEAR QUICK JUMP BADGES */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-1">
          {photos.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                soundEngine.playPop();
                setActiveYearFilter(activeYearFilter === p.year ? null : p.year);
              }}
              className={`px-3 py-1 rounded-full text-xs font-black transition-all duration-300 flex items-center gap-1 shadow-sm ${
                activeYearFilter === p.year
                  ? 'bg-pink-600 text-white scale-105 shadow-pink-300/50'
                  : 'bg-white/90 hover:bg-pink-50 text-slate-700 border border-pink-200 hover:scale-105'
              }`}
            >
              <span>{p.emoji}</span>
              <span>Year {p.year}</span>
            </button>
          ))}
          {activeYearFilter && (
            <button
              onClick={() => setActiveYearFilter(null)}
              className="text-[11px] font-bold text-pink-500 underline ml-1 hover:text-pink-700"
            >
              Show All
            </button>
          )}
        </div>
      </div>

      {/* DESKTOP XL HORIZONTAL TIMELINE FLOW WITH ANIMATED CONNECTOR ARROWS */}
      <div className="hidden xl:block relative">
        <div className="flex items-stretch justify-between gap-3 relative z-10">
          {photos.map((photo, idx) => {
            const isFilteredOut = activeYearFilter && activeYearFilter !== photo.year;

            return (
              <React.Fragment key={photo.id}>
                {/* SCRAPBOOK POLAROID CARD */}
                <div
                  onClick={() => handlePhotoClick(photo)}
                  className={`flex-1 bg-white p-4 pb-6 rounded-3xl shadow-2xl border-2 border-pink-200/90 transform transition-all duration-500 hover:scale-105 hover:-translate-y-3 hover:shadow-pink-300/40 hover:border-pink-400 cursor-pointer relative group text-left flex flex-col justify-between ${
                    rotations[idx % rotations.length]
                  } hover:rotate-0 ${isFilteredOut ? 'opacity-40 scale-95' : 'opacity-100'}`}
                  style={{ minWidth: '240px' }}
                >
                  {/* WASHI TAPE CORNER */}
                  <div
                    className={`absolute -top-3 right-6 w-16 h-6 bg-gradient-to-r ${
                      tapeColors[idx % tapeColors.length]
                    } backdrop-blur-sm border shadow-sm rotate-6 z-20 rounded-sm opacity-90 group-hover:rotate-0 transition duration-300`}
                  />

                  {/* YEAR GLOW BADGE */}
                  <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black px-4 py-1 rounded-full text-xs shadow-md border border-white/80 self-start z-10">
                    <span className="text-sm">{photo.emoji}</span>
                    <span>Year {photo.year}</span>
                  </div>

                  {/* PHOTO FRAME */}
                  <div className="w-full h-64 mt-3 bg-gradient-to-tr from-pink-50 via-rose-50 to-purple-50 rounded-2xl overflow-hidden border-2 border-pink-100 relative group-hover:border-pink-300 transition duration-300 shadow-inner">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* HOVER OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-3">
                      <span className="bg-white/90 backdrop-blur-md text-pink-600 font-extrabold text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 animate-bounce">
                        <Maximize2 className="w-3.5 h-3.5" /> Tap to expand 🔍
                      </span>
                    </div>
                  </div>

                  {/* CARD TEXT & METADATA */}
                  <div className="mt-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-black text-lg text-slate-800 leading-tight">
                        {photo.title}
                      </h3>
                      <p className="font-handwriting text-xs text-slate-600 font-bold leading-relaxed mt-1">
                        "{photo.caption}"
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-pink-100">
                      {/* DATE & LOCATION */}
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold text-pink-600">
                        <span className="flex items-center gap-1 bg-pink-50 px-2 py-0.5 rounded-md border border-pink-200/60">
                          <Calendar className="w-3 h-3 text-pink-500 shrink-0" /> {photo.date}
                        </span>
                        <span className="flex items-center gap-1 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200/60 text-purple-700">
                          <MapPin className="w-3 h-3 text-purple-500 shrink-0" /> {photo.location}
                        </span>
                      </div>

                      {/* LOVE NOTE BADGE */}
                      <div className="p-2 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200/70 text-[11px] font-extrabold text-purple-800 leading-snug">
                        {photo.note}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ANIMATED ARROW CONNECTOR BETWEEN CARDS */}
                {idx < photos.length - 1 && (
                  <div className="flex flex-col items-center justify-center z-20 shrink-0 self-center px-1">
                    <div className="relative flex flex-col items-center">
                      {/* GLOWING CONNECTOR BADGE */}
                      <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-black text-[10px] px-3 py-1 rounded-full shadow-md border border-white whitespace-nowrap animate-pulse mb-1">
                        {photo.arrowLabel || '➔ Next'}
                      </span>

                      {/* SVG CURVED DASHED ARROW */}
                      <svg className="w-14 h-12 text-pink-500 drop-shadow-md" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M3 15 Q25 0 47 15"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          strokeDasharray="4 2"
                          strokeLinecap="round"
                        />
                        <polygon points="42,10 49,16 42,20" fill="currentColor" />
                      </svg>

                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-ping -mt-2" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* MEDIUM & LARGE SCREENS (TABLET/LAPTOP 2x2 GRID TIMELINE WITH CONNECTORS) */}
      <div className="hidden sm:grid xl:hidden grid-cols-2 gap-6 sm:gap-8 relative z-10">
        {photos.map((photo, idx) => {
          const isFilteredOut = activeYearFilter && activeYearFilter !== photo.year;

          return (
            <div key={photo.id} className={`flex flex-col items-center ${isFilteredOut ? 'opacity-30' : ''}`}>
              <div
                onClick={() => handlePhotoClick(photo)}
                className={`w-full bg-white p-4 sm:p-5 pb-5 sm:pb-6 rounded-3xl shadow-2xl border-2 border-pink-200 transform transition-all duration-300 hover:scale-104 hover:border-pink-400 cursor-pointer relative group text-left ${
                  rotations[idx % rotations.length]
                } hover:rotate-0`}
              >
                {/* WASHI TAPE */}
                <div
                  className={`absolute -top-3 right-8 w-20 h-6 bg-gradient-to-r ${
                    tapeColors[idx % tapeColors.length]
                  } backdrop-blur-sm border shadow-sm rotate-6 z-20 rounded-sm opacity-90`}
                />

                {/* YEAR GLOW BADGE */}
                <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black px-3.5 sm:px-4 py-1.5 rounded-full text-xs shadow-md border border-white">
                  <span className="text-sm">{photo.emoji}</span>
                  <span>Year {photo.year}</span>
                </div>

                {/* PHOTO FRAME */}
                <div className="w-full h-56 sm:h-64 mt-3 bg-gradient-to-tr from-pink-50 to-purple-50 rounded-2xl overflow-hidden border-2 border-pink-100 relative group-hover:border-pink-300 transition duration-300">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2.5 right-2.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold text-pink-600 shadow-md flex items-center gap-1">
                    <Maximize2 className="w-3.5 h-3.5" /> Tap to view photo
                  </div>
                </div>

                {/* DETAILS */}
                <div className="mt-3.5 space-y-2">
                  <h3 className="font-display font-black text-lg sm:text-xl text-slate-800">{photo.title}</h3>
                  <p className="font-handwriting text-xs sm:text-sm text-slate-600 font-bold leading-relaxed">
                    "{photo.caption}"
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-bold text-pink-600 pt-2 border-t border-pink-100">
                    <span className="flex items-center gap-1 bg-pink-50 px-2.5 py-1 rounded-lg border border-pink-200/60">
                      <Calendar className="w-3.5 h-3.5 text-pink-500" /> {photo.date}
                    </span>
                    <span className="flex items-center gap-1 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200/60 text-purple-700">
                      <MapPin className="w-3.5 h-3.5 text-purple-500" /> {photo.location}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200/80 text-xs font-extrabold text-purple-800">
                    {photo.note}
                  </div>
                </div>
              </div>

              {/* CONNECTING ARROW BETWEEN GRID ITEMS */}
              {idx < photos.length - 1 && (
                <div className="py-3 sm:py-4 flex items-center justify-center gap-2 text-pink-500 font-black text-xs animate-bounce">
                  <span className="bg-pink-100 text-pink-700 font-extrabold px-3 py-1 rounded-full border border-pink-300 shadow-sm">
                    {photo.arrowLabel || '➔ Next Year'}
                  </span>
                  <ArrowRight className="w-5 h-5 text-pink-500 stroke-[3]" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* MOBILE RESPONSIVE VERTICAL SCRAPBOOK TIMELINE */}
      <div className="flex sm:hidden flex-col items-center space-y-5 px-1">
        {photos.map((photo, idx) => {
          const isFilteredOut = activeYearFilter && activeYearFilter !== photo.year;

          return (
            <React.Fragment key={photo.id}>
              <div
                onClick={() => handlePhotoClick(photo)}
                className={`w-full bg-white p-3.5 pb-4 rounded-3xl shadow-xl border-2 border-pink-200 transform transition-all duration-300 active:scale-98 cursor-pointer relative text-left ${
                  isFilteredOut ? 'opacity-40' : ''
                }`}
              >
                {/* WASHI TAPE */}
                <div
                  className={`absolute -top-3 right-6 w-16 h-5 bg-gradient-to-r ${
                    tapeColors[idx % tapeColors.length]
                  } border shadow-sm rotate-6 z-20 rounded-sm opacity-90`}
                />

                {/* YEAR BADGE */}
                <div className="inline-flex items-center gap-1 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black px-3 py-1 rounded-full text-[11px] shadow-md border border-white">
                  <span>{photo.emoji}</span>
                  <span>Year {photo.year}</span>
                </div>

                {/* IMAGE */}
                <div className="w-full h-56 xs:h-64 mt-2.5 bg-gradient-to-tr from-pink-50 to-purple-50 rounded-2xl overflow-hidden border-2 border-pink-100 relative">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-md text-[10px] font-bold text-pink-600 shadow flex items-center gap-1">
                    <Maximize2 className="w-3 h-3" /> Tap to view photo
                  </div>
                </div>

                {/* DETAILS */}
                <div className="mt-3 space-y-2">
                  <h3 className="font-display font-black text-base text-slate-800 leading-snug">{photo.title}</h3>
                  <p className="font-handwriting text-xs text-slate-600 font-bold leading-relaxed">
                    "{photo.caption}"
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-bold text-pink-600 pt-2 border-t border-pink-100">
                    <span className="flex items-center gap-1 bg-pink-50 px-2 py-0.5 rounded-md border border-pink-200/60">
                      <Calendar className="w-3 h-3 text-pink-500 shrink-0" /> {photo.date}
                    </span>
                    <span className="flex items-center gap-1 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200/60 text-purple-700">
                      <MapPin className="w-3 h-3 text-purple-500 shrink-0" /> {photo.location}
                    </span>
                  </div>

                  <div className="p-2 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200/80 text-[11px] font-extrabold text-purple-800">
                    {photo.note}
                  </div>
                </div>
              </div>

              {/* VERTICAL CONNECTING ARROW FOR MOBILE */}
              {idx < photos.length - 1 && (
                <div className="flex flex-col items-center justify-center py-1.5 text-pink-500 font-black text-xs space-y-0.5 animate-bounce">
                  <span className="bg-pink-100 text-pink-700 font-extrabold text-[10px] px-3 py-0.5 rounded-full border border-pink-300 shadow-sm">
                    {photo.arrowLabel || '➔ Next Year'}
                  </span>
                  <ArrowDown className="w-5 h-5 text-pink-500 stroke-[3]" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* FULLSCREEN LIGHTBOX PHOTO MODAL */}
      {selectedPhoto && (
        <div
          onClick={handleCloseModal}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-2xl border-4 border-pink-300 relative text-left animate-scale-up overflow-y-auto max-h-[92vh] flex flex-col"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-pink-500 hover:bg-pink-600 text-white p-2 rounded-full shadow-lg transition z-30 font-black"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* YEAR BADGE */}
            <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black px-3.5 py-1 rounded-full text-xs shadow self-start pr-10 sm:pr-4">
              <span className="text-sm">{selectedPhoto.emoji}</span>
              <span>Year {selectedPhoto.year} • {selectedPhoto.date}</span>
            </div>

            {/* LARGE HIGH-RES PHOTO */}
            <div className="w-full flex-1 min-h-[220px] max-h-[360px] sm:max-h-[420px] bg-slate-950 rounded-2xl overflow-hidden border-2 border-pink-200 shadow-inner flex items-center justify-center">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain max-h-[360px] sm:max-h-[420px]"
              />
            </div>

            {/* DESCRIPTION & NOTES */}
            <div className="space-y-2 pt-1">
              <h3 className="font-display font-black text-xl sm:text-2xl text-slate-800">{selectedPhoto.title}</h3>
              <p className="font-handwriting text-xs sm:text-base text-slate-700 font-bold leading-relaxed">
                "{selectedPhoto.caption}"
              </p>

              <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-bold text-pink-600 pt-2 border-t border-pink-100">
                <span className="flex items-center gap-1 bg-pink-50 px-2.5 py-1 rounded-lg border border-pink-200">
                  <Calendar className="w-3.5 h-3.5 text-pink-500" /> {selectedPhoto.date}
                </span>
                <span className="flex items-center gap-1 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200 text-purple-700">
                  <MapPin className="w-3.5 h-3.5 text-purple-500" /> {selectedPhoto.location}
                </span>
              </div>

              <div className="p-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl border border-pink-200 text-purple-800 font-bold text-xs flex items-center gap-2 shadow-sm">
                <Heart className="w-4 h-4 text-pink-500 fill-pink-500 shrink-0 animate-pulse" />
                <span className="leading-snug">{selectedPhoto.note}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER & REPLAY STORY BUTTON */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-5 sm:p-8 border-4 border-pink-200 shadow-2xl space-y-4 max-w-xl mx-auto mt-6 sm:mt-10">
        <div className="flex justify-center items-center gap-4 sm:gap-6">
          <CatMochi expression="love" pose="hugging" className="scale-95 sm:scale-110" />
          <CatMilo expression="love" pose="hugging" className="scale-95 sm:scale-110" />
        </div>

        <h3 className="font-display font-black text-2xl sm:text-3xl text-pink-600">
          Happy Anniversary My Love! ❤️
        </h3>

        <p className="text-xs text-purple-600 font-bold">
          Kunjipoo & Kunjii are happy forever with you! 🐱🐾
        </p>

        <button
          onClick={() => {
            soundEngine.playSparkle();
            onReplayStory();
          }}
          className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white font-black text-base sm:text-lg shadow-xl hover:scale-105 transition flex items-center justify-center gap-2 mx-auto animate-bounce"
        >
          <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" /> ❤️ REPLAY OUR STORY
        </button>
      </div>
    </div>
  );
};
