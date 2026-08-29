import React, { useState, useEffect } from 'react';
import type { MochiAccessory, MiloAccessory } from '../types';
import { soundEngine } from '../utils/soundEngine';
import { Sparkles, Calendar, Heart, Shield, RefreshCw } from 'lucide-react';

interface CatDashboardWidgetsProps {
  mochiAcc: MochiAccessory;
  miloAcc: MiloAccessory;
  onSelectMochiAcc: (acc: MochiAccessory) => void;
  onSelectMiloAcc: (acc: MiloAccessory) => void;
}

export const CatDashboardWidgets: React.FC<CatDashboardWidgetsProps> = ({
  mochiAcc,
  miloAcc,
  onSelectMochiAcc,
  onSelectMiloAcc,
}) => {
  const [reunionDate, setReunionDate] = useState('2026-12-31');
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, mins: 45, secs: 20 });
  const [isEditingDate, setIsEditingDate] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('cat_reunion_date');
    if (saved) setReunionDate(saved);
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const target = new Date(reunionDate).getTime();
      const now = new Date().getTime();
      const diff = Math.max(0, target - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, mins, secs });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [reunionDate]);

  const handleSaveDate = (newDate: string) => {
    soundEngine.playSparkle();
    setReunionDate(newDate);
    localStorage.setItem('cat_reunion_date', newDate);
    setIsEditingDate(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
      {/* WIDGET 1: EMOTION & PURR STATUS GAUGE */}
      <div className="bg-gradient-to-br from-pink-100/90 to-purple-100/90 backdrop-blur-md rounded-3xl p-5 border border-pink-200 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-pink-700 text-base flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" />
            Cat Love Status
          </h4>
          <span className="text-[10px] font-bold text-pink-600 bg-white px-2 py-0.5 rounded-full border border-pink-200">Live 🐾</span>
        </div>

        <div className="space-y-2 text-xs">
          <div>
            <div className="flex justify-between font-bold text-slate-700 mb-1">
              <span>Mochi's Purr Level</span>
              <span className="text-pink-600">99.9% 🎀</span>
            </div>
            <div className="w-full bg-white h-2.5 rounded-full overflow-hidden">
              <div className="bg-pink-400 h-full w-[99.9%] rounded-full animate-pulse" />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-bold text-slate-700 mb-1">
              <span>Milo's Hug Need</span>
              <span className="text-amber-600">100% Critical 🐾</span>
            </div>
            <div className="w-full bg-white h-2.5 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full w-[100%] rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        <div className="pt-2 text-[11px] font-bold text-purple-700 bg-white/70 p-2.5 rounded-2xl border border-purple-100 flex items-center gap-2">
          <Shield className="w-4 h-4 text-purple-500 flex-shrink-0" />
          <span>Status: Missing you constantly!</span>
        </div>
      </div>

      {/* WIDGET 2: REUNION COUNTDOWN CLOCK */}
      <div className="bg-gradient-to-br from-purple-100/90 to-indigo-100/90 backdrop-blur-md rounded-3xl p-5 border border-purple-200 shadow-lg space-y-3 text-center flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs">
          <h4 className="font-display font-bold text-purple-800 text-base flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-purple-600" />
            Reunion Countdown
          </h4>
          <button
            onClick={() => setIsEditingDate(!isEditingDate)}
            className="text-[10px] font-bold text-purple-600 hover:underline flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Edit Date
          </button>
        </div>

        {isEditingDate ? (
          <div className="space-y-2 bg-white/90 p-3 rounded-2xl border border-purple-200">
            <label className="block text-[11px] font-bold text-slate-600">Set Date We Meet:</label>
            <input
              type="date"
              value={reunionDate}
              onChange={(e) => handleSaveDate(e.target.value)}
              className="w-full text-xs p-1.5 rounded-xl border border-purple-200 font-bold text-purple-800"
            />
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-1 py-1">
            <div className="bg-white/80 p-2 rounded-2xl border border-purple-200">
              <span className="font-display font-black text-xl text-purple-700 block">{timeLeft.days}</span>
              <span className="text-[10px] text-purple-500 font-bold uppercase">Days</span>
            </div>
            <div className="bg-white/80 p-2 rounded-2xl border border-purple-200">
              <span className="font-display font-black text-xl text-purple-700 block">{timeLeft.hours}</span>
              <span className="text-[10px] text-purple-500 font-bold uppercase">Hours</span>
            </div>
            <div className="bg-white/80 p-2 rounded-2xl border border-purple-200">
              <span className="font-display font-black text-xl text-purple-700 block">{timeLeft.mins}</span>
              <span className="text-[10px] text-purple-500 font-bold uppercase">Mins</span>
            </div>
            <div className="bg-white/80 p-2 rounded-2xl border border-purple-200">
              <span className="font-display font-black text-xl text-pink-600 block animate-pulse">{timeLeft.secs}</span>
              <span className="text-[10px] text-pink-500 font-bold uppercase">Secs</span>
            </div>
          </div>
        )}

        <p className="text-[11px] text-purple-700 font-bold">
          "Counting down every second until we hug! 💕"
        </p>
      </div>

      {/* WIDGET 3: CAT DRESS-UP ACCESSORIES CLOSET */}
      <div className="bg-gradient-to-br from-rose-100/90 to-amber-100/90 backdrop-blur-md rounded-3xl p-5 border border-rose-200 shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-rose-800 text-base flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-rose-500" />
            Cat Dress-Up Closet
          </h4>
          <span className="text-[10px] font-bold text-rose-600 bg-white px-2 py-0.5 rounded-full border border-rose-200">Cute 🎀</span>
        </div>

        {/* Mochi Accessories */}
        <div className="space-y-1">
          <span className="text-[11px] font-bold text-pink-700">Mochi:</span>
          <div className="flex gap-1.5 flex-wrap">
            {[
              { id: 'bow' as const, label: '🎀 Pink Bow' },
              { id: 'flower' as const, label: '🌸 Flower' },
              { id: 'party' as const, label: '🎉 Party Hat' },
              { id: 'glasses' as const, label: '👓 Glasses' },
            ].map((acc) => (
              <button
                key={acc.id}
                onClick={() => {
                  soundEngine.playPop();
                  onSelectMochiAcc(acc.id);
                }}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition ${
                  mochiAcc === acc.id
                    ? 'bg-pink-500 text-white shadow-sm scale-105'
                    : 'bg-white/80 text-pink-700 hover:bg-pink-200'
                }`}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        {/* Milo Accessories */}
        <div className="space-y-1">
          <span className="text-[11px] font-bold text-amber-800">Milo:</span>
          <div className="flex gap-1.5 flex-wrap">
            {[
              { id: 'star' as const, label: '🌟 Star Collar' },
              { id: 'bandana' as const, label: '🧣 Bandana' },
              { id: 'crown' as const, label: '👑 Crown' },
              { id: 'glasses' as const, label: '🕶️ Shades' },
            ].map((acc) => (
              <button
                key={acc.id}
                onClick={() => {
                  soundEngine.playPop();
                  onSelectMiloAcc(acc.id);
                }}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition ${
                  miloAcc === acc.id
                    ? 'bg-amber-500 text-white shadow-sm scale-105'
                    : 'bg-white/80 text-amber-800 hover:bg-amber-200'
                }`}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
