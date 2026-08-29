import React, { useState, useEffect, useRef } from 'react';
import type { GameTab, FallingHeart, TreatItem } from '../types';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';
import { X, Trophy, Volume2, Sparkles, Target, Gift, HelpCircle, RefreshCw } from 'lucide-react';

interface CatGamesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBoostLove: (amt: number) => void;
}

const SCRATCH_FORTUNES = [
  "🥠 Fortune: You will receive a surprise hug within 24 hours! 💕",
  "🥠 Fortune: Missing each other is mandatory by law of cute cats. 🐾",
  "🥠 Fortune: 100% chance of extreme happiness when you meet again! 💖",
  "🥠 Fortune: Mochi & Milo officially certify you as soulmates. 🎀",
  "🥠 Fortune: Teleportation technology should be invented just for you two. 🚀",
];

const MEOW_DICTIONARY = [
  {
    type: 'high' as const,
    soundName: '🎀 High Squeak Meow',
    translation: '"I miss you so much and require 500 forehead kisses immediately!"',
  },
  {
    type: 'dramatic' as const,
    soundName: '🥺 Dramatic Long Meow',
    translation: '"I have been waiting for you for 87 consecutive hours (actually 5 minutes)."',
  },
  {
    type: 'normal' as const,
    soundName: '🐾 Playful Meow',
    translation: '"Put down your work and come cuddle right now!"',
  },
  {
    type: 'purr' as const,
    soundName: '💖 Deep Purr Vibration',
    translation: '"You are my favorite human in the entire universe. Never forget that."',
  },
];

export const CatGamesModal: React.FC<CatGamesModalProps> = ({
  isOpen,
  onClose,
  onBoostLove,
}) => {
  const [activeTab, setActiveTab] = useState<GameTab>('heart_catcher');

  // --- GAME 1: HEART CATCHER STATE ---
  const [catcherScore, setCatcherScore] = useState(0);
  const [catcherTimeLeft, setCatcherTimeLeft] = useState(15);
  const [isCatcherActive, setIsCatcherActive] = useState(false);
  const [fallingHearts, setFallingHearts] = useState<FallingHeart[]>([]);

  // --- GAME 2: TREAT THROWER STATE ---
  const [treats, setTreats] = useState<TreatItem[]>([]);
  const [fedCount, setFedCount] = useState(0);

  // --- GAME 3: MEOW TRANSLATOR STATE ---
  const [translatedText, setTranslatedText] = useState('Click any meow button to decode Mochi & Milo\'s thoughts!');

  // --- GAME 4: SCRATCH CARD STATE ---
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [scratchFortune, setScratchFortune] = useState('');
  const [isScratched, setIsScratched] = useState(false);

  // --- GAME 5: HIDE & SEEK PEEKABOO STATE ---
  const [peekBoxIndex, setPeekBoxIndex] = useState<number | null>(null);
  const [peekScore, setPeekScore] = useState(0);
  const [isPeekActive, setIsPeekActive] = useState(false);

  // Heart Catcher Timer Loop
  useEffect(() => {
    let timer: number;
    let heartSpawner: number;

    if (isCatcherActive && catcherTimeLeft > 0) {
      timer = window.setInterval(() => {
        setCatcherTimeLeft((prev) => prev - 1);
      }, 1000);

      heartSpawner = window.setInterval(() => {
        const newHeart: FallingHeart = {
          id: Date.now() + Math.random(),
          x: Math.random() * 85 + 5,
          y: Math.random() * 60 + 10,
          speed: 1,
          size: Math.floor(Math.random() * 20) + 30,
          points: 10,
          emoji: ['💖', '💗', '💕', '💘', '💝'][Math.floor(Math.random() * 5)],
        };
        setFallingHearts((prev) => [...prev.slice(-12), newHeart]);
      }, 500);
    } else if (catcherTimeLeft === 0 && isCatcherActive) {
      setIsCatcherActive(false);
      soundEngine.playReunionFanfare();
      onBoostLove(20);
    }

    return () => {
      clearInterval(timer);
      clearInterval(heartSpawner);
    };
  }, [isCatcherActive, catcherTimeLeft, onBoostLove]);

  // Hide & Seek Peekaboo Loop
  useEffect(() => {
    let peekInterval: number;
    if (isPeekActive) {
      peekInterval = window.setInterval(() => {
        const randomBox = Math.floor(Math.random() * 4);
        setPeekBoxIndex(randomBox);
        soundEngine.playPop();
      }, 900);
    }
    return () => clearInterval(peekInterval);
  }, [isPeekActive]);

  // Initialize Scratch Card Canvas
  const initScratchCard = () => {
    const random = SCRATCH_FORTUNES[Math.floor(Math.random() * SCRATCH_FORTUNES.length)];
    setScratchFortune(random);
    setIsScratched(false);

    setTimeout(() => {
      const canvas = scratchCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Fill with cute gold metallic paint
      ctx.fillStyle = '#FFD54F';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#FF6B8B';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🐾 SCRATCH HERE 🐾', canvas.width / 2, canvas.height / 2);
    }, 100);
  };

  useEffect(() => {
    if (activeTab === 'scratch_card') {
      initScratchCard();
    }
  }, [activeTab]);

  const handleScratchMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = scratchCanvasRef.current;
    if (!canvas || isScratched) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    soundEngine.playPop();
    setIsScratched(true);
    onBoostLove(10);
  };

  // Heart Catcher Click
  const handlePopHeart = (id: number) => {
    soundEngine.playSparkle();
    setCatcherScore((prev) => prev + 10);
    setFallingHearts((prev) => prev.filter((h) => h.id !== id));
  };

  // Treat Throw Click
  const handleThrowTreat = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    soundEngine.playTreatCatch();
    setFedCount((prev) => prev + 1);

    const newTreat: TreatItem = {
      id: Date.now(),
      x,
      y,
      targetX: x,
      targetY: y,
    };
    setTreats((prev) => [...prev.slice(-6), newTreat]);
    onBoostLove(5);
  };

  // Meow Translate Click
  const handleTranslateMeow = (type: 'normal' | 'high' | 'dramatic' | 'purr', text: string) => {
    soundEngine.playMeow(type);
    setTranslatedText(text);
    onBoostLove(5);
  };

  // Peekaboo Click
  const handleHitCatBox = (idx: number) => {
    if (idx === peekBoxIndex) {
      soundEngine.playMeow('high');
      setPeekScore((prev) => prev + 1);
      setPeekBoxIndex(null);
      onBoostLove(5);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in select-none">
      <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-rose-100 rounded-3xl p-5 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-pink-300 relative flex flex-col">
        {/* CLOSE BUTTON */}
        <button
          onClick={() => {
            soundEngine.playPop();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 text-pink-600 hover:bg-pink-100 transition shadow z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* HEADER */}
        <div className="text-center mb-4">
          <h2 className="font-display font-black text-3xl bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent flex items-center justify-center gap-2">
            🎮 Funny Cat Love Games
          </h2>
          <p className="text-xs text-purple-600 font-semibold">
            Play silly games with Mochi & Milo to boost your Love Meter! 🐾
          </p>
        </div>

        {/* GAME SELECTION TABS */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 mb-4 scrollbar-none">
          <button
            onClick={() => {
              soundEngine.playPop();
              setActiveTab('heart_catcher');
            }}
            className={`px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap flex items-center gap-1 transition ${
              activeTab === 'heart_catcher'
                ? 'bg-pink-500 text-white shadow-md'
                : 'bg-white/80 text-pink-600 hover:bg-pink-100'
            }`}
          >
            <Target className="w-3.5 h-3.5" /> 🎯 Heart Catcher
          </button>

          <button
            onClick={() => {
              soundEngine.playPop();
              setActiveTab('treat_throw');
            }}
            className={`px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap flex items-center gap-1 transition ${
              activeTab === 'treat_throw'
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-white/80 text-amber-700 hover:bg-amber-100'
            }`}
          >
            <Gift className="w-3.5 h-3.5" /> 🐟 Feed Treats
          </button>

          <button
            onClick={() => {
              soundEngine.playPop();
              setActiveTab('meow_translator');
            }}
            className={`px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap flex items-center gap-1 transition ${
              activeTab === 'meow_translator'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-white/80 text-purple-700 hover:bg-purple-100'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" /> 🐱 Meow Translator
          </button>

          <button
            onClick={() => {
              soundEngine.playPop();
              setActiveTab('scratch_card');
            }}
            className={`px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap flex items-center gap-1 transition ${
              activeTab === 'scratch_card'
                ? 'bg-yellow-500 text-white shadow-md'
                : 'bg-white/80 text-yellow-700 hover:bg-yellow-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> 🥠 Scratch Fortune
          </button>

          <button
            onClick={() => {
              soundEngine.playPop();
              setActiveTab('hide_seek');
            }}
            className={`px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap flex items-center gap-1 transition ${
              activeTab === 'hide_seek'
                ? 'bg-teal-600 text-white shadow-md'
                : 'bg-white/80 text-teal-700 hover:bg-teal-100'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" /> 🙈 Peekaboo Box
          </button>
        </div>

        {/* GAME CONTENT CONTAINER */}
        <div className="bg-white/90 rounded-3xl p-5 border border-pink-200 min-h-[320px] flex flex-col justify-between relative overflow-hidden shadow-inner">
          {/* GAME 1: HEART CATCHER */}
          {activeTab === 'heart_catcher' && (
            <div className="flex flex-col h-full justify-between space-y-4">
              <div className="flex justify-between items-center bg-pink-50 p-3 rounded-2xl border border-pink-200">
                <span className="font-bold text-pink-600 text-sm">Score: {catcherScore} pts</span>
                <span className="font-bold text-purple-600 text-sm">Time: {catcherTimeLeft}s</span>
              </div>

              <div className="relative w-full h-56 bg-gradient-to-b from-pink-100 to-purple-100 rounded-2xl border border-pink-200 overflow-hidden cursor-crosshair">
                {!isCatcherActive && catcherTimeLeft === 15 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center space-y-3 bg-white/70 backdrop-blur-sm z-20">
                    <span className="text-4xl animate-bounce">💘</span>
                    <h3 className="font-bold text-pink-600 text-lg">15-Second Heart Catch Challenge!</h3>
                    <p className="text-xs text-slate-600 max-w-xs">
                      Tap as many floating hearts as you can before the clock runs out!
                    </p>
                    <button
                      onClick={() => {
                        setCatcherScore(0);
                        setCatcherTimeLeft(15);
                        setIsCatcherActive(true);
                      }}
                      className="px-6 py-2.5 rounded-full bg-pink-500 text-white font-bold shadow-lg hover:bg-pink-600 transition"
                    >
                      Start Catching! 🎯
                    </button>
                  </div>
                )}

                {!isCatcherActive && catcherTimeLeft === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center space-y-3 bg-white/90 z-20">
                    <Trophy className="w-12 h-12 text-yellow-500 animate-bounce" />
                    <h3 className="font-bold text-pink-600 text-xl">Time's Up! 🎉</h3>
                    <p className="text-sm font-bold text-purple-700">
                      Final Score: {catcherScore} Points!
                    </p>
                    <span className="text-xs font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
                      {catcherScore >= 100
                        ? '🏆 Rank: Certified Love Mastermind 💖'
                        : '🎀 Rank: Adorable Heart Collector ✨'}
                    </span>
                    <button
                      onClick={() => {
                        setCatcherScore(0);
                        setCatcherTimeLeft(15);
                        setIsCatcherActive(true);
                      }}
                      className="px-5 py-2 rounded-full bg-pink-500 text-white font-bold text-xs shadow hover:bg-pink-600"
                    >
                      Play Again 🔄
                    </button>
                  </div>
                )}

                {/* FLOATING TARGET HEARTS */}
                {isCatcherActive &&
                  fallingHearts.map((heart) => (
                    <button
                      key={heart.id}
                      onClick={() => handlePopHeart(heart.id)}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125 active:scale-95 animate-bounce"
                      style={{
                        left: `${heart.x}%`,
                        top: `${heart.y}%`,
                        fontSize: `${heart.size}px`,
                      }}
                    >
                      {heart.emoji}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* GAME 2: TREAT THROWER */}
          {activeTab === 'treat_throw' && (
            <div className="flex flex-col h-full space-y-3 text-center">
              <div className="flex justify-between items-center px-2">
                <span className="text-xs font-bold text-amber-700">Cats Fed: {fedCount} Treats 🐟</span>
                <span className="text-xs text-pink-500 font-semibold">Tap stage to throw snacks!</span>
              </div>

              <div
                onClick={handleThrowTreat}
                className="relative w-full h-56 bg-amber-50 rounded-2xl border-2 border-dashed border-amber-200 overflow-hidden cursor-pointer flex items-center justify-between px-6"
              >
                <CatMochi expression="happy" pose="reaching" className="scale-90" />
                <div className="text-center">
                  <span className="text-3xl block animate-bounce">🐟 🍗 🍤</span>
                  <span className="text-xs font-bold text-amber-600">Tap anywhere to throw treats!</span>
                </div>
                <CatMilo expression="happy" pose="reaching" className="scale-90" />

                {treats.map((treat) => (
                  <span
                    key={treat.id}
                    className="absolute text-3xl animate-bounce pointer-events-none"
                    style={{ left: treat.x, top: treat.y }}
                  >
                    🐟
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* GAME 3: MEOW TRANSLATOR */}
          {activeTab === 'meow_translator' && (
            <div className="flex flex-col h-full space-y-4 text-center">
              <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 min-h-[90px] flex items-center justify-center">
                <p className="font-display font-bold text-base text-purple-800 leading-relaxed">
                  {translatedText}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {MEOW_DICTIONARY.map((item) => (
                  <button
                    key={item.soundName}
                    onClick={() => handleTranslateMeow(item.type, item.translation)}
                    className="p-3 rounded-2xl bg-white hover:bg-purple-100 border border-purple-200 shadow-sm text-xs font-bold text-purple-700 flex items-center justify-center gap-2 transition hover:scale-105"
                  >
                    <Volume2 className="w-4 h-4 text-purple-500" />
                    {item.soundName}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GAME 4: SCRATCH CARD */}
          {activeTab === 'scratch_card' && (
            <div className="flex flex-col items-center justify-center h-full space-y-4 text-center">
              <span className="text-xs font-bold text-yellow-700">Drag/Scratch the gold foil to reveal your love fortune! 🥠</span>

              <div className="relative w-72 h-36 bg-pink-100 rounded-2xl border-2 border-yellow-400 overflow-hidden flex items-center justify-center p-4 shadow-md">
                <p className="font-display font-bold text-sm text-pink-700 leading-snug">
                  {scratchFortune}
                </p>

                <canvas
                  ref={scratchCanvasRef}
                  width={288}
                  height={144}
                  onMouseMove={handleScratchMove}
                  onTouchMove={handleScratchMove}
                  className="absolute inset-0 cursor-crosshair touch-none"
                />
              </div>

              <button
                onClick={initScratchCard}
                className="px-4 py-1.5 rounded-full bg-yellow-400 text-yellow-950 font-bold text-xs shadow hover:bg-yellow-500 flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Scratch Another Fortune
              </button>
            </div>
          )}

          {/* GAME 5: HIDE & SEEK PEEKABOO */}
          {activeTab === 'hide_seek' && (
            <div className="flex flex-col h-full space-y-3 text-center">
              <div className="flex justify-between items-center px-2">
                <span className="text-xs font-bold text-teal-700">Cat Hits: {peekScore} 🐾</span>
                <button
                  onClick={() => setIsPeekActive(!isPeekActive)}
                  className="px-3 py-1 rounded-full bg-teal-600 text-white font-bold text-xs shadow hover:bg-teal-700"
                >
                  {isPeekActive ? 'Pause Game' : 'Start Peekaboo! 🙈'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 h-52">
                {[0, 1, 2, 3].map((boxIdx) => (
                  <div
                    key={boxIdx}
                    onClick={() => handleHitCatBox(boxIdx)}
                    className="bg-amber-100 rounded-2xl border-2 border-amber-300 flex items-center justify-center relative cursor-pointer overflow-hidden shadow-inner hover:bg-amber-200 transition"
                  >
                    <span className="text-xs font-bold text-amber-800 absolute bottom-2">📦 Box #{boxIdx + 1}</span>

                    {peekBoxIndex === boxIdx && (
                      <div className="animate-bounce">
                        {boxIdx % 2 === 0 ? (
                          <CatMochi expression="surprised" pose="sitting" className="scale-75" />
                        ) : (
                          <CatMilo expression="surprised" pose="sitting" className="scale-75" />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
