import React from 'react';
import type { EnvironmentMode } from '../types';
import { soundEngine } from '../utils/soundEngine';
import { Volume2, VolumeX, Sparkles, BookOpen, Heart, CloudRain, Sun, Moon, Gamepad2, Gift } from 'lucide-react';

interface HeaderNavProps {
  currentEnv: EnvironmentMode;
  onEnvChange: (env: EnvironmentMode) => void;
  loveMeter: number;
  onOpenMemories: () => void;
  onOpenGames: () => void;
  onOpenAnniversary: () => void;
  isSecretUnlocked: boolean;
  audioActive: boolean;
  onToggleAudio: () => void;
  activeSection?: string;
  onSectionChange: (sec: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  currentEnv,
  onEnvChange,
  loveMeter,
  onOpenMemories,
  onOpenGames,
  onOpenAnniversary,
  isSecretUnlocked,
  audioActive,
  onToggleAudio,
  onSectionChange,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full px-4 py-3 bg-white/65 backdrop-blur-lg border-b border-pink-200/50 shadow-sm transition-all">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* LOGO */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onSectionChange('home')}>
          <span className="text-3xl animate-bounce">🐱</span>
          <div>
            <h1 className="font-display font-bold text-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 bg-clip-text text-transparent leading-none">
              Miss You
            </h1>
            <span className="text-xs text-pink-400 font-semibold tracking-wide">
              Mochi & Milo's Love Story 🐾
            </span>
          </div>
        </div>

        {/* LOVE HEART METER GAUGE */}
        <div className="flex items-center gap-2 bg-pink-100/80 px-3 py-1.5 rounded-full border border-pink-300/60 shadow-inner">
          <Heart className={`w-4 h-4 ${loveMeter >= 100 ? 'text-red-500 fill-red-500 animate-ping' : 'text-pink-500 fill-pink-500 animate-pulse'}`} />
          <div className="w-24 md:w-32 bg-pink-200 h-3 rounded-full overflow-hidden relative">
            <div
              className="bg-gradient-to-r from-pink-400 to-rose-500 h-full rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${Math.min(loveMeter, 100)}%` }}
            />
          </div>
          <span className="text-xs font-bold text-pink-700 min-w-[36px]">
            {loveMeter}%
          </span>
        </div>

        {/* NAVIGATION LINKS & CONTROLS */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* ANNIVERSARY SURPRISE BUTTON */}
          <button
            onClick={() => {
              soundEngine.playSparkle();
              onOpenAnniversary();
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white hover:scale-105 transition-all shadow-md animate-bounce border border-white/50"
          >
            <Gift className="w-4 h-4 fill-white" />
            💍 Anniversary Surprise!
          </button>

          <button
            onClick={() => {
              soundEngine.playPop();
              onOpenGames();
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all shadow-md"
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            🎮 Games
          </button>

          <button
            onClick={() => {
              soundEngine.playPop();
              onOpenMemories();
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-purple-100 text-purple-700 hover:bg-purple-200 transition-all border border-purple-300/50 shadow-sm"
          >
            <BookOpen className="w-3.5 h-3.5" />
            🫙 Memories
          </button>

          {/* Environment Mode Toggle Buttons */}
          <div className="flex items-center bg-white/80 rounded-full p-0.5 border border-pink-200 shadow-sm">
            <button
              onClick={() => {
                soundEngine.playPop();
                onEnvChange('day');
              }}
              title="Day Mode"
              className={`p-1.5 rounded-full transition-all ${
                currentEnv === 'day' ? 'bg-amber-300 text-amber-900 shadow' : 'text-slate-500 hover:text-amber-500'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                soundEngine.playPop();
                onEnvChange('night');
              }}
              title="Night Mode"
              className={`p-1.5 rounded-full transition-all ${
                currentEnv === 'night' ? 'bg-indigo-900 text-yellow-300 shadow' : 'text-slate-500 hover:text-indigo-500'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                soundEngine.playPop();
                onEnvChange('rainy');
              }}
              title="Rainy Sad Mode"
              className={`p-1.5 rounded-full transition-all ${
                currentEnv === 'rainy' ? 'bg-slate-700 text-sky-200 shadow' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <CloudRain className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Audio Toggle */}
          <button
            onClick={onToggleAudio}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
              audioActive
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
            }`}
          >
            {audioActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5 animate-bounce" />
                🎵 Sound On
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                🔇 Sound Off
              </>
            )}
          </button>

          {/* Secret Mode Indicator */}
          {isSecretUnlocked && (
            <button
              onClick={() => onEnvChange('secret')}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white animate-pulse shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5" />
              🌌 Secret Galaxy
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
