import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ANNIVERSARY_CONFIG, type MemoryJarData } from '../config/anniversaryData';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';
import { Lock, Unlock, ArrowRight, Sparkles } from 'lucide-react';

interface MemoryJarsSectionProps {
  onCompleteJars: () => void;
}

export const MemoryJarsSection: React.FC<MemoryJarsSectionProps> = ({ onCompleteJars }) => {
  const jars: MemoryJarData[] = ANNIVERSARY_CONFIG.memoryJars;
  const [unlockedJarCount, setUnlockedJarCount] = useState(1);
  const [activeOpenJar, setActiveOpenJar] = useState<MemoryJarData | null>(null);

  const handleOpenJar = (jar: MemoryJarData) => {
    if (jar.id > unlockedJarCount) return;

    soundEngine.playSparkle();
    setActiveOpenJar(jar);

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF80AB', '#FFD54F', '#70D6FF'],
    });

    if (jar.id === unlockedJarCount && unlockedJarCount <= jars.length) {
      setUnlockedJarCount(unlockedJarCount + 1);
    }
  };

  const handleCloseAndOpenNext = () => {
    soundEngine.playPop();
    if (!activeOpenJar) return;

    const nextId = activeOpenJar.id + 1;
    setActiveOpenJar(null);

    if (nextId <= jars.length) {
      const nextJar = jars.find((j) => j.id === nextId);
      if (nextJar) {
        setTimeout(() => handleOpenJar(nextJar), 200);
      }
    }
  };

  const handleNextStage = () => {
    soundEngine.playPop();
    setActiveOpenJar(null);
    onCompleteJars();
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl p-6 border-4 border-pink-300 shadow-2xl space-y-6 text-center select-none animate-scale-up">
      <div className="space-y-1">
        <span className="text-4xl inline-block animate-bounce">🫙</span>
        <h3 className="font-display font-black text-3xl text-pink-600">
          Our Memory Jars
        </h3>
        <p className="text-xs text-purple-600 font-semibold">
          Unlock each jar one by one to reveal precious memories! ✨
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {jars.map((jar) => {
          const isUnlocked = jar.id <= unlockedJarCount;
          return (
            <div
              key={jar.id}
              onClick={() => handleOpenJar(jar)}
              className={`p-5 rounded-3xl border-2 transition transform cursor-pointer relative flex flex-col items-center justify-between space-y-3 ${
                isUnlocked
                  ? 'bg-gradient-to-b from-pink-50 to-purple-50 border-pink-300 shadow-lg hover:scale-105 hover:border-pink-400'
                  : 'bg-slate-100 border-slate-300 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="absolute top-3 right-3">
                {isUnlocked ? (
                  <Unlock className="w-4 h-4 text-pink-500" />
                ) : (
                  <Lock className="w-4 h-4 text-slate-400" />
                )}
              </div>

              <span className="text-5xl">{jar.emoji}</span>
              <div>
                <h4 className="font-display font-bold text-base text-pink-700">{jar.title}</h4>
                <p className="text-[11px] text-slate-600 font-medium">{jar.subtitle}</p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                  isUnlocked ? 'bg-pink-500 text-white' : 'bg-slate-300 text-slate-600'
                }`}
              >
                {isUnlocked ? 'TAP TO OPEN 🫙' : 'LOCKED 🔒'}
              </span>
            </div>
          );
        })}
      </div>

      {activeOpenJar && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border-4 border-pink-300 text-center space-y-4 animate-scale-up relative">
            <span className="text-6xl inline-block animate-bounce">{activeOpenJar.emoji}</span>

            <h3 className="font-display font-black text-2xl text-pink-600">
              {activeOpenJar.title}
            </h3>

            <div className="flex justify-center items-center gap-4 py-1">
              <CatMochi expression="love" pose="hugging" className="scale-90" />
              <CatMilo expression="love" pose="hugging" className="scale-90" />
            </div>

            <div className="p-4 bg-pink-50 rounded-2xl border border-pink-200 text-slate-800 font-medium text-sm leading-relaxed">
              "{activeOpenJar.message}"
            </div>

            <span className="text-xs font-bold text-pink-400 block">{activeOpenJar.date}</span>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveOpenJar(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-200 font-bold text-slate-700 text-xs"
              >
                Close Jar
              </button>

              {activeOpenJar.id < jars.length ? (
                <button
                  onClick={handleCloseAndOpenNext}
                  className="flex-1 py-2.5 rounded-xl bg-pink-500 font-black text-white text-xs shadow flex items-center justify-center gap-1 hover:scale-105 transition"
                >
                  NEXT JAR ➔ <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleNextStage}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 font-black text-white text-xs shadow flex items-center justify-center gap-1 hover:scale-105 transition animate-bounce"
                >
                  CONTINUE TO NEXT SURPRISE ➔ <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {unlockedJarCount > jars.length && (
        <button
          onClick={handleNextStage}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white font-black text-base shadow-lg hover:scale-105 transition flex items-center justify-center gap-2 animate-bounce"
        >
          <Sparkles className="w-5 h-5" /> ALL JARS UNLOCKED! CONTINUE TO NEXT SURPRISE 🎡 ➔ <ArrowRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};
