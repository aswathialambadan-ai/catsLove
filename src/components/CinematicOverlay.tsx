import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { OverlayType } from '../types';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';

interface CinematicOverlayProps {
  overlayType: OverlayType;
  onClose: () => void;
  randomMessageText?: string;
}

export const CinematicOverlay: React.FC<CinematicOverlayProps> = ({
  overlayType,
  onClose,
  randomMessageText,
}) => {
  // Stage counters & typing states
  const [stage, setStage] = useState(1);
  const [howMuchValue, setHowMuchValue] = useState('1%');
  const [typingText, setTypingText] = useState('');

  useEffect(() => {
    if (!overlayType) {
      setStage(1);
      return;
    }

    // 7-Stage Main Miss You sequence
    if (overlayType === 'tap_love' || overlayType === 'miss_you_dramatic') {
      soundEngine.playSparkle();
      setStage(1);

      const timer1 = setTimeout(() => setStage(2), 600);
      const timer2 = setTimeout(() => setStage(3), 1400);
      const timer3 = setTimeout(() => setStage(4), 2200);
      const timer4 = setTimeout(() => setStage(5), 3000);
      const timer5 = setTimeout(() => setStage(6), 3800);
      const timer6 = setTimeout(() => setStage(7), 4600);

      const autoClose = setTimeout(() => {
        onClose();
      }, 7500);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
        clearTimeout(timer5);
        clearTimeout(timer6);
        clearTimeout(autoClose);
      };
    }

    // How Much Counter sequence
    if (overlayType === 'how_much') {
      soundEngine.playPop();
      const steps = ['1%', '10%', '25%', '50%', '75%', '100%', '999%', '9999%', '∞'];
      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        if (idx < steps.length) {
          soundEngine.playPop();
          setHowMuchValue(steps[idx]);
        } else {
          clearInterval(interval);
          soundEngine.playSparkle();
          setStage(2); // Reveal INFINITE
        }
      }, 300);

      return () => clearInterval(interval);
    }

    // Secret Terminal sequence
    if (overlayType === 'secret_terminal') {
      soundEngine.playPop();
      setTypingText('');
      setStage(1);

      const line1 = 'Okay... you clicked it.';
      const line2 = 'I have something to tell you...';
      
      let charIdx = 0;
      const typeInterval = setInterval(() => {
        if (charIdx <= line1.length) {
          setTypingText(line1.substring(0, charIdx));
          charIdx++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            let charIdx2 = 0;
            const typeInterval2 = setInterval(() => {
              if (charIdx2 <= line2.length) {
                setTypingText(line2.substring(0, charIdx2));
                charIdx2++;
              } else {
                clearInterval(typeInterval2);
                setTimeout(() => {
                  soundEngine.playSparkle();
                  setStage(2); // Reveal giant I REALLY MISS YOU
                }, 800);
              }
            }, 60);
          }, 1000);
        }
      }, 70);

      return () => clearInterval(typeInterval);
    }

    // Hug Sequence
    if (overlayType === 'send_hug') {
      soundEngine.playHug();
      const timer = setTimeout(() => {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#FFB7B2', '#FF85B3', '#FFD4E5'],
        });
      }, 1200);
      return () => clearTimeout(timer);
    }

    // Kiss Sequence
    if (overlayType === 'send_kiss') {
      soundEngine.playKiss();
    }

    // Reunion Sequence
    if (overlayType === 'reunion') {
      soundEngine.playReunionFanfare();
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#FF7043', '#FF85B3', '#70D6FF', '#FFD54F', '#B388FF'],
      });
    }

    // Comfort Cat
    if (overlayType === 'comfort') {
      soundEngine.playSparkle();
    }
  }, [overlayType]);

  if (!overlayType) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/80 backdrop-blur-xl animate-fade-in text-white select-none">
      {/* CLOSE BUTTON */}
      <button
        onClick={() => {
          soundEngine.playPop();
          onClose();
        }}
        className="absolute top-6 right-6 px-4 py-2 rounded-full bg-white/20 hover:bg-white/40 text-white font-bold text-sm shadow backdrop-blur-md transition z-50"
      >
        Close ✨
      </button>

      {/* 1. DRAMATIC "MISS YOU" & TAP LOVE (7 STAGES) */}
      {(overlayType === 'tap_love' || overlayType === 'miss_you_dramatic') && (
        <div className="text-center max-w-xl mx-auto flex flex-col items-center justify-center space-y-6 animate-zoom-in">
          {/* CATS LOOKING AT EACH OTHER */}
          <div className={`flex items-center justify-center gap-8 md:gap-16 transition-all duration-700 ${stage >= 2 ? 'scale-110' : ''}`}>
            <CatMochi expression={stage >= 3 ? 'love' : 'happy'} pose={stage >= 6 ? 'hugging' : 'reaching'} />
            <CatMilo expression={stage >= 3 ? 'love' : 'happy'} pose={stage >= 6 ? 'hugging' : 'reaching'} />
          </div>

          {/* STAGE TEXT REVEALS */}
          {stage >= 5 && (
            <div className="space-y-3 animate-bounce">
              <h2 className="font-display font-black text-5xl md:text-7xl bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 bg-clip-text text-transparent filter drop-shadow-[0_0_20px_rgba(255,183,178,0.8)]">
                I MISS YOU
              </h2>
            </div>
          )}

          {stage >= 7 && (
            <div className="space-y-2 animate-pulse">
              <p className="font-handwriting text-3xl md:text-4xl text-pink-200">
                SOOOOO MUCH 🥺💕
              </p>
              <p className="text-sm md:text-base text-purple-200 font-medium">
                "Come back soon... my heart is waiting." 🐾
              </p>
            </div>
          )}
        </div>
      )}

      {/* 2. SEND A HUG OVERLAY */}
      {overlayType === 'send_hug' && (
        <div className="text-center max-w-lg mx-auto space-y-6 animate-scale-up">
          <div className="flex items-center justify-center gap-6">
            <CatMochi expression="love" pose="reaching" />
            <div className="text-5xl animate-bounce">💖 ➔ 💖</div>
            <CatMilo expression="blushing" pose="hugging" />
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-pink-300/40">
            <h3 className="font-display text-3xl font-bold text-pink-300 mb-2">
              Hug delivered successfully. 💕
            </h3>
            <p className="text-lg text-purple-200">
              "Wish I could hug you for real..." 🥺🐾
            </p>
          </div>
        </div>
      )}

      {/* 3. SEND A KISS OVERLAY */}
      {overlayType === 'send_kiss' && (
        <div className="text-center max-w-lg mx-auto space-y-6 animate-scale-up">
          <div className="flex items-center justify-center gap-6">
            <CatMochi expression="blushing" pose="reaching" />
            <div className="text-6xl animate-pulse filter drop-shadow-[0_0_15px_#FF3366]">
              💋
            </div>
            <CatMilo expression="love" pose="reaching" />
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-pink-300/40">
            <h3 className="font-display text-4xl font-bold text-pink-300 mb-2">
              Mwah! 💋
            </h3>
            <p className="text-lg text-purple-200 font-medium">
              "Distance can't stop a kiss." 💗
            </p>
          </div>
        </div>
      )}

      {/* 4. HOW MUCH DO YOU MISS ME? */}
      {overlayType === 'how_much' && (
        <div className="text-center max-w-md mx-auto space-y-6 animate-scale-up">
          {stage === 1 ? (
            <div className="space-y-4">
              <span className="text-sm uppercase font-bold text-pink-300 tracking-widest">Calculating Miss You Level...</span>
              <div className="font-display text-7xl font-black text-amber-300 tracking-wider animate-pulse">
                {howMuchValue}
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-bounce">
              <h2 className="font-display text-7xl font-black text-pink-300 drop-shadow-[0_0_30px_#FFB8D1]">
                INFINITE.
              </h2>
              <p className="text-lg text-purple-200">
                "Okay... maybe I miss you a little too much." 🥺
              </p>
              {/* Cats flopped dramatically on floor */}
              <div className="flex justify-center gap-8 pt-4">
                <CatMochi expression="sad" pose="flopped" />
                <CatMilo expression="sad" pose="flopped" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. COMFORT CAT */}
      {overlayType === 'comfort' && (
        <div className="text-center max-w-md mx-auto space-y-6 animate-scale-up">
          <div className="flex justify-center">
            <CatMochi expression="sleeping" pose="curled" className="scale-125" />
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-pink-300/40">
            <h3 className="font-display text-3xl font-bold text-pink-300 mb-2">
              Come here... 🧸
            </h3>
            <p className="text-lg text-purple-200 font-medium">
              "You don't have to say anything. Just stay." 💗
            </p>
          </div>
        </div>
      )}

      {/* 6. SECRET TERMINAL MESSAGE */}
      {overlayType === 'secret_terminal' && (
        <div className="text-center max-w-lg mx-auto space-y-6 font-mono">
          <div className="bg-black/90 p-6 rounded-3xl border-2 border-green-400 text-left text-green-400 shadow-2xl space-y-4">
            <div className="flex gap-2 mb-2">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
            </div>
            <p className="text-sm">{typingText}<span className="animate-pulse">_</span></p>

            {stage >= 2 && (
              <div className="text-center py-6 space-y-4 animate-scale-up">
                <h2 className="font-display font-black text-4xl md:text-5xl text-pink-400 drop-shadow-[0_0_20px_#FF4D88]">
                  I REALLY, REALLY MISS YOU.
                </h2>
                <div className="flex justify-center gap-4 pt-2">
                  <CatMochi expression="love" pose="hugging" />
                  <CatMilo expression="love" pose="hugging" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. REUNION OVERLAY */}
      {overlayType === 'reunion' && (
        <div className="text-center max-w-xl mx-auto space-y-6 animate-scale-up">
          <div className="flex justify-center items-center gap-4">
            <CatMochi expression="happy" pose="hugging" className="scale-125" />
            <CatMilo expression="happy" pose="hugging" className="scale-125" />
          </div>
          <div className="space-y-3">
            <h2 className="font-display font-black text-6xl text-amber-300 drop-shadow-[0_0_25px_#FFD54F] animate-bounce">
              YOU'RE HERE!!!
            </h2>
            <p className="text-2xl font-bold text-pink-200">
              "Now don't go anywhere." 🥺❤️
            </p>
            <p className="text-sm text-purple-200">
              "I missed you more than you could ever know." 🐾
            </p>
          </div>
        </div>
      )}

      {/* 8. RANDOM MESSAGE OVERLAY */}
      {overlayType === 'random_message' && (
        <div className="text-center max-w-md mx-auto space-y-6 animate-bounce">
          <span className="text-6xl">🎲</span>
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-3xl border border-pink-200">
            <p className="font-display text-2xl font-bold text-pink-200 leading-relaxed">
              "{randomMessageText}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
