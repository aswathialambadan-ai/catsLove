import React, { useState, useEffect } from 'react';

export const EasterEggs: React.FC = () => {
  const [idleMessage, setIdleMessage] = useState<string | null>(null);

  // Idle Detector: 8 seconds of inactivity triggers cat speech bubble!
  useEffect(() => {
    let idleTimer: number;

    const resetIdleTimer = () => {
      setIdleMessage(null);
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setIdleMessage("Are you still there? 🥺 I miss you.");
      }, 10000);
    };

    window.addEventListener('mousemove', resetIdleTimer);
    window.addEventListener('keydown', resetIdleTimer);
    window.addEventListener('touchstart', resetIdleTimer);
    window.addEventListener('click', resetIdleTimer);

    resetIdleTimer();

    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener('mousemove', resetIdleTimer);
      window.removeEventListener('keydown', resetIdleTimer);
      window.removeEventListener('touchstart', resetIdleTimer);
      window.removeEventListener('click', resetIdleTimer);
    };
  }, []);

  return (
    <>
      {idleMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full border-2 border-pink-300 shadow-2xl text-pink-600 font-bold text-xs sm:text-sm animate-bounce flex items-center gap-2 max-w-[90vw]">
          <span>🐾 {idleMessage}</span>
          <button
            onClick={() => setIdleMessage(null)}
            className="ml-1 text-slate-400 hover:text-slate-600 font-black shrink-0"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
};
