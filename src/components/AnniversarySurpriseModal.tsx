import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { AnniversaryDetails } from '../types';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';
import { X, Heart, Sparkles, Edit3, Calendar } from 'lucide-react';

interface AnniversarySurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBoostLove: (amt: number) => void;
}

const DEFAULT_DETAILS: AnniversaryDetails = {
  husbandName: 'My Handsome Husband',
  wifeName: 'Your Loving Wife',
  weddingDate: '2023-09-15',
  customMessage:
    'Happy Anniversary to the love of my life! Thank you for making every day feel like a sweet fairytale filled with laughter, cuddles, and endless love. Mochi & Milo agree: you are the best husband in the entire world! 💖',
};

export const AnniversarySurpriseModal: React.FC<AnniversarySurpriseModalProps> = ({
  isOpen,
  onClose,
  onBoostLove,
}) => {
  const [details, setDetails] = useState<AnniversaryDetails>(DEFAULT_DETAILS);
  const [isEditing, setIsEditing] = useState(false);
  const [daysTogether, setDaysTogether] = useState(365);

  useEffect(() => {
    const saved = localStorage.getItem('cat_anniversary_details');
    if (saved) {
      try {
        setDetails(JSON.parse(saved));
      } catch {
        setDetails(DEFAULT_DETAILS);
      }
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      soundEngine.playReunionFanfare();
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#FF1744', '#FF80AB', '#FFD54F', '#B388FF'],
      });
      onBoostLove(25);
    }
  }, [isOpen, onBoostLove]);

  useEffect(() => {
    const start = new Date(details.weddingDate).getTime();
    const now = new Date().getTime();
    const diff = Math.max(1, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
    setDaysTogether(diff);
  }, [details.weddingDate]);

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSparkle();
    localStorage.setItem('cat_anniversary_details', JSON.stringify(details));
    setIsEditing(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/80 backdrop-blur-xl animate-fade-in select-none">
      <div className="bg-gradient-to-b from-rose-50 via-pink-50 to-purple-100 rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-rose-300 relative">
        {/* CLOSE BUTTON */}
        <button
          onClick={() => {
            soundEngine.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 text-rose-600 hover:bg-rose-100 transition shadow z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* HEADER */}
        <div className="text-center mb-6">
          <span className="text-6xl inline-block animate-bounce">💍</span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-rose-600 mt-2">
            Happy Anniversary! 🎉
          </h2>
          <p className="text-sm text-purple-700 font-bold">
            A special surprise created with all my love 💕
          </p>

          {/* DAYS TOGETHER BADGE */}
          <div className="inline-flex items-center gap-2 bg-white/90 px-4 py-1.5 rounded-full border border-rose-300 shadow-sm mt-3">
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-ping" />
            <span className="text-xs font-black text-rose-700">
              {daysTogether} Days of Pure Love & Happiness Together!
            </span>
          </div>
        </div>

        {/* EDIT TOGGLE BUTTON */}
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="w-full mb-4 py-2 rounded-2xl bg-white/80 text-rose-600 font-bold text-xs flex items-center justify-center gap-1.5 border border-rose-200 hover:bg-rose-100 transition"
          >
            <Edit3 className="w-4 h-4" /> Personalize Husband's Name & Message
          </button>
        )}

        {/* EDIT FORM */}
        {isEditing && (
          <form onSubmit={handleSaveDetails} className="bg-white/90 rounded-2xl p-5 mb-6 shadow-md border border-rose-200 space-y-3">
            <h3 className="font-bold text-rose-600 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Edit Anniversary Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Husband's Name / Nickname</label>
                <input
                  type="text"
                  value={details.husbandName}
                  onChange={(e) => setDetails({ ...details, husbandName: e.target.value })}
                  className="w-full p-2 rounded-xl border border-rose-200 text-xs font-bold text-slate-800"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Your Name</label>
                <input
                  type="text"
                  value={details.wifeName}
                  onChange={(e) => setDetails({ ...details, wifeName: e.target.value })}
                  className="w-full p-2 rounded-xl border border-rose-200 text-xs font-bold text-slate-800"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Wedding / Anniversary Date</label>
              <input
                type="date"
                value={details.weddingDate}
                onChange={(e) => setDetails({ ...details, weddingDate: e.target.value })}
                className="w-full p-2 rounded-xl border border-rose-200 text-xs font-bold text-slate-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Anniversary Love Message</label>
              <textarea
                rows={3}
                value={details.customMessage}
                onChange={(e) => setDetails({ ...details, customMessage: e.target.value })}
                className="w-full p-2 rounded-xl border border-rose-200 text-xs font-medium text-slate-800"
                required
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-200 text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl text-xs font-bold bg-rose-500 text-white shadow hover:bg-rose-600"
              >
                Save Anniversary Message 💌
              </button>
            </div>
          </form>
        )}

        {/* ELEGANT ANNIVERSARY LOVE LETTER CARD */}
        <div className="bg-white/95 rounded-3xl p-6 border-2 border-rose-300 shadow-xl space-y-4 text-center relative overflow-hidden">
          <div className="flex justify-center items-center gap-4">
            <CatMochi expression="love" pose="hugging" className="scale-95" />
            <span className="text-4xl animate-pulse">💖</span>
            <CatMilo expression="love" pose="hugging" className="scale-95" />
          </div>

          <h3 className="font-display font-black text-2xl text-rose-700">
            To {details.husbandName} 💌
          </h3>

          <div className="p-4 bg-rose-50/80 rounded-2xl border border-rose-200 text-sm md:text-base font-handwriting text-slate-800 leading-relaxed font-bold">
            "{details.customMessage}"
          </div>

          <div className="flex justify-between items-center text-xs font-bold text-purple-600 pt-2 px-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-rose-500" /> Anniversary: {details.weddingDate}
            </span>
            <span>With All My Heart, {details.wifeName} 🐾</span>
          </div>
        </div>

        {/* FIREWORKS CELEBRATION BUTTON */}
        <div className="text-center mt-6">
          <button
            onClick={() => {
              soundEngine.playReunionFanfare();
              confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 },
                colors: ['#FF1744', '#FF80AB', '#FFD54F', '#70D6FF'],
              });
            }}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white font-black text-base shadow-xl hover:scale-105 transition flex items-center justify-center gap-2 mx-auto animate-pulse"
          >
            🎆 CELEBRATE OUR LOVE! 🎉
          </button>
        </div>
      </div>
    </div>
  );
};
