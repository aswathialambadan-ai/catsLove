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
      }, 8000);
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
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full border-2 border-pink-300 shadow-xl text-pink-600 font-bold text-xs md:text-sm animate-bounce">
          🐾 {idleMessage}
        </div>
      )}
    </>
  );
};
