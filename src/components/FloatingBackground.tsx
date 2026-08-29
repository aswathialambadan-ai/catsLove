import React, { useMemo } from 'react';
import type { EnvironmentMode } from '../types';

interface FloatingBackgroundProps {
  mode: EnvironmentMode;
}

export const FloatingBackground: React.FC<FloatingBackgroundProps> = ({ mode }) => {
  // Generate random positions once
  const clouds = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => ({
      id: i,
      top: `${10 + Math.random() * 40}%`,
      left: `${-10 + (i * 18)}%`,
      scale: 0.7 + Math.random() * 0.6,
      duration: `${25 + Math.random() * 20}s`,
      delay: `${i * 3}s`,
    }));
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 80}%`,
      left: `${Math.random() * 95}%`,
      size: `${8 + Math.random() * 12}px`,
      duration: `${1.5 + Math.random() * 2.5}s`,
      delay: `${Math.random() * 3}s`,
    }));
  }, []);

  const hearts = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      bottom: `${-10 + Math.random() * 20}%`,
      size: `${14 + Math.random() * 16}px`,
      duration: `${6 + Math.random() * 8}s`,
      delay: `${Math.random() * 5}s`,
    }));
  }, []);

  const rainDrops = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${0.6 + Math.random() * 0.6}s`,
      delay: `${Math.random() * 2}s`,
    }));
  }, []);

  const cosmicFish = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      top: `${15 + Math.random() * 70}%`,
      duration: `${12 + Math.random() * 10}s`,
      delay: `${i * 2}s`,
      scale: 0.8 + Math.random() * 0.7,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-all duration-1000">
      {/* ENV BACKGROUND GRADIENT */}
      <div
        className={`absolute inset-0 transition-colors duration-1000 ${
          mode === 'night'
            ? 'bg-gradient-to-b from-indigo-950 via-slate-900 to-purple-950'
            : mode === 'rainy'
            ? 'bg-gradient-to-b from-slate-700 via-slate-600 to-indigo-900'
            : mode === 'sunset'
            ? 'bg-gradient-to-b from-amber-200 via-rose-300 to-purple-400'
            : mode === 'secret'
            ? 'bg-gradient-to-b from-purple-950 via-indigo-900 to-black'
            : 'bg-gradient-to-b from-pink-100 via-rose-50 to-purple-100'
        }`}
      />

      {/* GLOWING AMBIENT LIGHT ORBS */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-pink-300/30 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-purple-300/30 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* RAIN EFFECT */}
      {mode === 'rainy' && (
        <div className="absolute inset-0">
          {rainDrops.map((drop) => (
            <div
              key={drop.id}
              className="absolute w-0.5 h-8 bg-sky-200/60 rounded-full animate-rain"
              style={{
                left: drop.left,
                top: '-5%',
                animationDuration: drop.duration,
                animationDelay: drop.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* MOON in Night & Secret Mode */}
      {(mode === 'night' || mode === 'secret') && (
        <div className="absolute top-12 right-12 w-28 h-28 rounded-full bg-amber-100/90 shadow-[0_0_50px_rgba(255,236,179,0.7)] animate-pulse flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-100 to-yellow-50 flex items-center justify-center">
            <span className="text-4xl opacity-20 select-none">🌙</span>
          </div>
        </div>
      )}

      {/* SUN in Day Mode */}
      {mode === 'day' && (
        <div className="absolute top-8 right-12 w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-300 to-amber-200 shadow-[0_0_40px_rgba(255,213,79,0.6)] animate-pulse" />
      )}

      {/* SUNSET SUN */}
      {mode === 'sunset' && (
        <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-gradient-to-t from-rose-400 to-amber-200 shadow-[0_0_80px_rgba(255,171,145,0.8)] opacity-90" />
      )}

      {/* FLOATING CLOUDS */}
      {(mode === 'day' || mode === 'sunset' || mode === 'rainy') && (
        <div className="absolute inset-0">
          {clouds.map((cloud) => (
            <div
              key={cloud.id}
              className={`absolute animate-cloud-drift ${
                mode === 'rainy' ? 'opacity-50 fill-slate-400' : 'opacity-80 fill-white'
              }`}
              style={{
                top: cloud.top,
                left: cloud.left,
                transform: `scale(${cloud.scale})`,
                animationDuration: cloud.duration,
                animationDelay: cloud.delay,
              }}
            >
              <svg width="140" height="70" viewBox="0 0 140 70">
                <path d="M 20 50 Q 10 30 30 20 Q 50 10 70 25 Q 90 10 110 20 Q 130 30 120 50 Q 130 65 100 65 Q 40 65 20 50 Z" />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* STARS & FIREFLIES */}
      {(mode === 'night' || mode === 'secret' || mode === 'sunset') && (
        <div className="absolute inset-0">
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute text-yellow-200 animate-twinkle"
              style={{
                top: star.top,
                left: star.left,
                fontSize: star.size,
                animationDuration: star.duration,
                animationDelay: star.delay,
              }}
            >
              ✨
            </div>
          ))}
        </div>
      )}

      {/* SECRET CAT GALAXY FISH */}
      {mode === 'secret' && (
        <div className="absolute inset-0">
          {cosmicFish.map((fish) => (
            <div
              key={fish.id}
              className="absolute text-cyan-300 animate-cosmic-swim opacity-80"
              style={{
                top: fish.top,
                transform: `scale(${fish.scale})`,
                animationDuration: fish.duration,
                animationDelay: fish.delay,
              }}
            >
              <span className="text-3xl filter drop-shadow-[0_0_10px_#00E5FF]">🐟✨</span>
            </div>
          ))}
        </div>
      )}

      {/* FLOATING HEARTS */}
      <div className="absolute inset-0">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-pink-400 opacity-75 animate-float-heart"
            style={{
              left: heart.left,
              bottom: heart.bottom,
              fontSize: heart.size,
              animationDuration: heart.duration,
              animationDelay: heart.delay,
            }}
          >
            💖
          </div>
        ))}
      </div>
    </div>
  );
};
