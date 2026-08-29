import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ANNIVERSARY_CONFIG, type RememberQuestion } from './config/anniversaryData';
import { soundEngine } from './utils/soundEngine';
import { FloatingBackground } from './components/FloatingBackground';
import { CatMochi } from './components/CatMochi';
import { CatMilo } from './components/CatMilo';
import { PawCanvas } from './components/PawCanvas';
import { AnniversaryQuiz } from './components/AnniversaryQuiz';
import { MemoryJarsSection } from './components/MemoryJarsSection';
import { LoveCouponBoardingPass } from './components/LoveCouponBoardingPass';
import { MysteryBoxesSection } from './components/MysteryBoxesSection';
import { TypewriterLetter } from './components/TypewriterLetter';
import { PolaroidGallery } from './components/PolaroidGallery';
import { EasterEggs } from './components/EasterEggs';
import { Heart, Sparkles, ArrowRight, Volume2, VolumeX, Lock } from 'lucide-react';
import type { PawPrint, EnvironmentMode } from './types';

export function App() {
  // Story Stage State (0 to 12)
  const [storyStage, setStoryStage] = useState(0);

  // Audio Engine State — Default ON!
  const [audioActive, setAudioActive] = useState(true);

  // Auto-enable audio engine & unlock on first user gesture
  useEffect(() => {
    soundEngine.toggleMute(true);

    const unlockAudio = () => {
      soundEngine.enableAudioContext();
    };

    window.addEventListener('click', unlockAudio, { once: true });
    window.addEventListener('touchstart', unlockAudio, { once: true });
    window.addEventListener('pointerdown', unlockAudio, { once: true });

    return () => {
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('pointerdown', unlockAudio);
    };
  }, []);

  // Environment Mode State
  const [envMode, setEnvMode] = useState<EnvironmentMode>('day');

  // Cat Poses & Expressions
  const [mochiExpression, setMochiExpression] = useState<'happy' | 'sad' | 'surprised' | 'sleeping' | 'blushing' | 'teary' | 'love'>('happy');
  const [mochiPose, setMochiPose] = useState<'sitting' | 'reaching' | 'hugging' | 'curled' | 'flopped' | 'running'>('sitting');
  const [miloExpression, setMiloExpression] = useState<'happy' | 'sad' | 'surprised' | 'sleeping' | 'blushing' | 'teary' | 'love'>('happy');
  const [miloPose, setMiloPose] = useState<'sitting' | 'reaching' | 'hugging' | 'curled' | 'flopped' | 'running'>('sitting');

  // Paw Game State (Stage 6)
  const [pawPrints, setPawPrints] = useState<PawPrint[]>([]);
  const [catsDistance, setCatsDistance] = useState<'far' | 'medium' | 'together'>('far');
  const [isCatGameComplete, setIsCatGameComplete] = useState(false);

  // Step 7 "Do You Remember?" Trivia State
  const [rememberIdx, setRememberIdx] = useState(0);
  const [rememberSelected, setRememberSelected] = useState<number | null>(null);
  const [rememberReaction, setRememberReaction] = useState<string | null>(null);

  // Step 9 Heart Meter Overload State
  const [heartMeterValue, setHeartMeterValue] = useState('0%');
  const [isHeartMeterOverloaded, setIsHeartMeterOverloaded] = useState(false);

  // Step 11 Final Box Reveal State
  const [isFinalRevealActive, setIsFinalRevealActive] = useState(false);
  const [revealSubStage, setRevealSubStage] = useState(1);

  // Easter Eggs & Secrets Modal
  const [easterEggMessage, setEasterEggMessage] = useState<string | null>(null);

  const handleToggleAudio = () => {
    const next = !audioActive;
    setAudioActive(next);
    soundEngine.toggleMute(next);
  };

  // Easter Egg Clicks
  const handleNoseClick = () => {
    soundEngine.playMeow('high');
    setEasterEggMessage("You found me. 🥺❤️");
  };

  // Stage 0 -> 1: Start Story
  const handleStartStory = () => {
    soundEngine.playSparkle();
    setStoryStage(1);
    setMochiExpression('happy');
    setMiloExpression('happy');
  };

  // Stage 1 Welcome Choice
  const handleWelcomeChoice = (choice: 'yes' | 'no_choice') => {
    if (choice === 'no_choice') {
      soundEngine.playMeow('dramatic');
      setMochiExpression('surprised');
      setMiloExpression('surprised');
      setEasterEggMessage("Cat reaction: Correct answer. 😼");
      setTimeout(() => {
        setStoryStage(2);
      }, 1500);
    } else {
      soundEngine.playSparkle();
      setMochiExpression('love');
      setMiloExpression('love');
      setStoryStage(2);
    }
  };

  // Stage 2 Quiz Complete -> Stage 3
  const handleCompleteQuiz = () => {
    soundEngine.playSparkle();
    setStoryStage(3);
  };

  // Stage 3 First Box Unlock -> Stage 4
  const handleUnlockBox1 = () => {
    soundEngine.playSparkle();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    setStoryStage(4);
  };

  // Stage 4 Memory Jars Complete -> Stage 5 (Boarding Pass & Wheel)
  const handleCompleteJars = () => {
    soundEngine.playSparkle();
    setStoryStage(5);
  };

  // Stage 5 Boarding Pass & Wheel Complete -> Stage 6 (Paw Game)
  const handleCompleteBoardingPass = () => {
    soundEngine.playSparkle();
    setStoryStage(6);
  };

  // Stage 6 Paw Game Click
  const handleAddPaw = (x: number, y: number) => {
    soundEngine.playPop();
    const newPaw: PawPrint = {
      id: Date.now() + Math.random(),
      x,
      y,
      rotation: Math.random() * 40 - 20,
    };
    const updated = [...pawPrints, newPaw];
    setPawPrints(updated);

    if (updated.length >= 7 && !isCatGameComplete) {
      setCatsDistance('medium');
      setMochiPose('running');
      setMiloPose('running');

      setTimeout(() => {
        setCatsDistance('together');
        setIsCatGameComplete(true);
        setMochiPose('hugging');
        setMiloPose('hugging');
        soundEngine.playReunionFanfare();
        confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 } });
      }, 1000);
    }
  };

  // Stage 7 "Do You Remember?" Trivia Select
  const handleSelectRemember = (idx: number) => {
    setRememberSelected(idx);
    const questions: RememberQuestion[] = ANNIVERSARY_CONFIG.rememberQuestions;
    const currentQ = questions[rememberIdx];

    if (idx === currentQ.correctIndex) {
      soundEngine.playSparkle();
      setRememberReaction(currentQ.correctReaction);
    } else {
      soundEngine.playMeow('dramatic');
      setRememberReaction(currentQ.funnyReaction);
    }
  };

  const handleNextRemember = () => {
    soundEngine.playPop();
    setRememberSelected(null);
    setRememberReaction(null);

    const questions: RememberQuestion[] = ANNIVERSARY_CONFIG.rememberQuestions;
    if (rememberIdx < questions.length - 1) {
      setRememberIdx(rememberIdx + 1);
    } else {
      setStoryStage(8); // Proceed to Mystery Boxes
    }
  };

  // Stage 8 Mystery Boxes Complete -> Stage 9 Heart Meter
  const handleCompleteBoxes = () => {
    soundEngine.playSparkle();
    setStoryStage(9);

    const steps = ['0%', '10%', '25%', '50%', '75%', '99%', '100%', '999%', '9999%', '∞'];
    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      if (idx < steps.length) {
        soundEngine.playPop();
        setHeartMeterValue(steps[idx]);
      } else {
        clearInterval(interval);
        soundEngine.playSparkle();
        setIsHeartMeterOverloaded(true);
      }
    }, 400);
  };

  // Stage 9 Heart Meter Continue -> Stage 10 Night Letter
  const handleProceedToLetter = () => {
    soundEngine.playSparkle();
    setEnvMode('night');
    setStoryStage(10);
  };

  // Stage 10 Letter Complete -> Stage 11 Final Box
  const handleCompleteLetter = () => {
    soundEngine.playSparkle();
    setStoryStage(11);
  };

  // Stage 11 Open Final Box Climax
  const handleOpenFinalBox = () => {
    soundEngine.playSparkle();
    setIsFinalRevealActive(true);
    setRevealSubStage(1);

    setTimeout(() => setRevealSubStage(2), 1200);
    setTimeout(() => setRevealSubStage(3), 2500);
    setTimeout(() => setRevealSubStage(4), 3800);
    setTimeout(() => {
      setRevealSubStage(5);
      soundEngine.playReunionFanfare();
      confetti({
        particleCount: 160,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#FF1744', '#FF80AB', '#FFD54F', '#70D6FF', '#B388FF'],
      });
    }, 5200);
  };

  const handleFinishFinalReveal = () => {
    soundEngine.playSparkle();
    setIsFinalRevealActive(false);
    setEnvMode('sunset');
    setStoryStage(12); // Proceed to Polaroid Gallery
  };

  // Stage 12 Replay Story
  const handleReplayStory = () => {
    soundEngine.playSparkle();
    setStoryStage(0);
    setEnvMode('day');
    setCatsDistance('far');
    setPawPrints([]);
    setIsCatGameComplete(false);
    setRememberIdx(0);
    setRememberSelected(null);
    setRememberReaction(null);
    setHeartMeterValue('0%');
    setIsHeartMeterOverloaded(false);
    setIsFinalRevealActive(false);
    setMochiPose('sitting');
    setMiloPose('sitting');
    setMochiExpression('happy');
    setMiloExpression('happy');
  };

  return (
    <div className="min-h-screen flex flex-col relative select-none font-sans overflow-x-hidden">
      {/* ATMOSPHERIC BACKGROUND & FLOATING PARTICLES */}
      <FloatingBackground mode={envMode} />

      {/* EASTER EGGS IDLE & SECRET HANDLERS */}
      <EasterEggs />

      {/* TOP HEADER CONTROLS */}
      <header className="sticky top-0 z-40 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/70 backdrop-blur-lg border-b border-pink-200/50 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2 cursor-pointer" onClick={handleReplayStory}>
          <span className="text-2xl sm:text-3xl animate-bounce">🐱</span>
          <div>
            <h1 className="font-display font-bold text-lg sm:text-2xl bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent leading-none">
              Our Story
            </h1>
            <span className="text-[9px] sm:text-[10px] text-pink-400 font-semibold block">Anniversary Journey 💖</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleAudio}
            className={`flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition ${
              audioActive ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
            }`}
          >
            {audioActive ? <Volume2 className="w-3.5 h-3.5 animate-bounce" /> : <VolumeX className="w-3.5 h-3.5" />}
            {audioActive ? '🎵 Play Our Song' : '🔇 Song Off'}
          </button>
        </div>
      </header>

      {/* EASTER EGG SECRET POPUP NOTIFICATION */}
      {easterEggMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-pink-500 text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-bold text-xs shadow-xl animate-bounce flex items-center gap-2 max-w-[90vw]">
          <span className="truncate">{easterEggMessage}</span>
          <button onClick={() => setEasterEggMessage(null)} className="ml-1 font-black shrink-0">✕</button>
        </div>
      )}

      {/* MAIN STORY CONTAINER */}
      <main className={`flex-1 w-full mx-auto px-2.5 sm:px-4 py-4 sm:py-6 z-20 flex flex-col justify-center items-center ${storyStage === 12 ? 'max-w-6xl' : 'max-w-4xl'}`}>
        {/* STAGE 0 — THE STORY TEASER */}
        {storyStage === 0 && (
          <div className="w-full max-w-lg mx-auto text-center space-y-4 animate-scale-up my-auto px-1">
            <div className="relative w-full bg-white/90 backdrop-blur-xl rounded-3xl p-5 sm:p-7 border-4 border-pink-300 shadow-2xl shadow-pink-300/40 space-y-5 overflow-hidden">
              {/* SHINY BACKGROUND AMBIENT GLOW */}
              <div className="absolute -top-12 -left-12 w-36 h-36 bg-pink-300/40 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-purple-300/40 rounded-full blur-2xl pointer-events-none" />

              {/* TOP SPARKLE BADGE */}
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 border border-pink-300/70 text-pink-600 font-extrabold text-xs shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
                <span>Our Anniversary Story</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              </div>

              {/* CAT REUNION HERO DISPLAY */}
              <div className="relative w-full bg-gradient-to-b from-pink-50/90 via-rose-50/70 to-purple-50/90 rounded-2xl p-3 sm:p-4 border-2 border-pink-200/80 flex items-center justify-around overflow-hidden shadow-inner">
                <div className="transform hover:scale-105 transition duration-300">
                  <CatMochi expression="love" pose="sitting" onNoseClick={handleNoseClick} />
                </div>

                <div className="flex flex-col items-center justify-center space-y-1 animate-pulse shrink-0 px-1">
                  <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 fill-rose-500 drop-shadow-[0_0_10px_rgba(255,23,68,0.6)] animate-ping" />
                  <span className="text-xl sm:text-2xl">✨</span>
                </div>

                <div className="transform hover:scale-105 transition duration-300">
                  <CatMilo expression="love" pose="sitting" onNoseClick={handleNoseClick} />
                </div>
              </div>

              {/* TITLE & SUBTITLE */}
              <div className="space-y-2 pt-1">
                <h2 className="font-display font-black text-2xl sm:text-4xl bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm leading-tight">
                  🐾 {ANNIVERSARY_CONFIG.introTitle}
                </h2>
                <p className="font-handwriting text-sm sm:text-base text-purple-800 font-bold leading-relaxed px-2">
                  "{ANNIVERSARY_CONFIG.introSubtitle}"
                </p>
              </div>

              {/* HIGH IMPACT CALL TO ACTION BUTTON */}
              <div className="pt-2">
                <button
                  onClick={handleStartStory}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black text-base sm:text-lg shadow-xl shadow-pink-500/30 hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 animate-bounce border-2 border-white/80 cursor-pointer"
                >
                  <span>{ANNIVERSARY_CONFIG.startButtonText}</span>
                  <ArrowRight className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 1 — THE WELCOME (CINEMATIC OPENING) */}
        {storyStage === 1 && (
          <div className="w-full max-w-lg mx-auto text-center space-y-4 animate-fade-in my-auto px-1">
            <div className="relative w-full bg-white/95 backdrop-blur-xl rounded-3xl p-5 sm:p-7 border-4 border-pink-300 shadow-2xl shadow-pink-300/40 space-y-5 overflow-hidden">
              {/* SHINY BACKGROUND GLOW */}
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-pink-300/40 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-purple-300/40 rounded-full blur-2xl pointer-events-none" />

              {/* TOP BADGE */}
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 border border-pink-300/70 text-pink-600 font-extrabold text-xs shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
                <span>Our Love Journey Begins</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              </div>

              {/* CAT REUNION DISPLAY */}
              <div className="relative w-full bg-gradient-to-b from-pink-50/90 via-rose-50/70 to-purple-50/90 rounded-2xl p-3 sm:p-4 border-2 border-pink-200/80 flex items-center justify-around overflow-hidden shadow-inner">
                <div className="transform hover:scale-105 transition duration-300">
                  <CatMochi expression="love" pose="reaching" />
                </div>

                <div className="flex flex-col items-center justify-center space-y-1 animate-pulse shrink-0 px-1">
                  <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-rose-500 fill-rose-500 drop-shadow-[0_0_12px_rgba(255,23,68,0.7)] animate-ping" />
                  <span className="text-xl sm:text-2xl">✨</span>
                </div>

                <div className="transform hover:scale-105 transition duration-300">
                  <CatMilo expression="love" pose="reaching" />
                </div>
              </div>

              {/* STYLED TEXT & CAPTIONS */}
              <div className="space-y-2 pt-1">
                <p className="font-display font-bold text-lg sm:text-xl text-slate-700">
                  🐾 {ANNIVERSARY_CONFIG.welcomeSubtitle1}
                </p>
                <p className="font-display font-bold text-xl sm:text-2xl text-pink-600">
                  👩‍❤️‍👨 {ANNIVERSARY_CONFIG.welcomeSubtitle2}
                </p>
                <h3 className="font-display font-black text-2xl sm:text-4xl bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                  ✨ {ANNIVERSARY_CONFIG.welcomeSubtitle3}
                </h3>

                {/* SWEET CAPTION */}
                <div className="p-3 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 text-purple-800 font-handwriting text-xs sm:text-sm font-bold shadow-sm mt-3">
                  "From random office doubt chats to holding hands forever... Kunjipoo ❤️ Kunjii"
                </div>
              </div>

              {/* ACTION CHOICE BUTTONS */}
              <div className="pt-2 space-y-2">
                <span className="text-[11px] uppercase font-black text-pink-400 tracking-widest block">Are you ready, my love?</span>
                <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center">
                  <button
                    onClick={() => handleWelcomeChoice('yes')}
                    className="w-full sm:flex-1 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-base shadow-lg shadow-pink-500/30 hover:scale-105 hover:bg-pink-600 transition duration-300 border-2 border-white/80 cursor-pointer animate-pulse"
                  >
                    💗 YES, I'M READY!
                  </button>
                  <button
                    onClick={() => handleWelcomeChoice('no_choice')}
                    className="w-full sm:flex-1 py-3.5 rounded-full bg-purple-100/90 text-purple-800 font-black text-base border-2 border-purple-300 hover:bg-purple-200 hover:scale-105 transition duration-300 cursor-pointer shadow-sm"
                  >
                    😼 I HAVE NO CHOICE!
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2 — ANNIVERSARY QUIZ */}
        {storyStage === 2 && <AnniversaryQuiz onCompleteQuiz={handleCompleteQuiz} />}

        {/* STAGE 3 — UNLOCK THE FIRST BOX */}
        {storyStage === 3 && (
          <div className="w-full max-w-lg mx-auto text-center space-y-4 animate-scale-up my-auto px-1">
            <div className="relative w-full bg-white/95 backdrop-blur-xl rounded-3xl p-5 sm:p-7 border-4 border-pink-300 shadow-2xl shadow-pink-300/40 space-y-5 overflow-hidden">
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 border border-pink-300/70 text-pink-600 font-extrabold text-xs shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
                <span>Surprise Unlocked</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              </div>

              <div className="relative inline-block animate-bounce cursor-pointer py-2" onClick={handleUnlockBox1}>
                <span className="text-7xl sm:text-8xl drop-shadow-lg">🎁</span>
                <Lock className="w-8 h-8 text-pink-500 absolute -top-1 -right-1 bg-white rounded-full p-1.5 border-2 border-pink-300 shadow-md" />
              </div>

              <h3 className="font-display font-black text-2xl sm:text-4xl bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">
                🎁 You unlocked your first surprise!
              </h3>

              <div className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl border border-pink-200 text-left space-y-2 shadow-inner">
                <span className="text-xs font-bold text-pink-500 block">✨ {ANNIVERSARY_CONFIG.firstMemory.date}</span>
                <h4 className="font-display font-black text-lg text-slate-800">{ANNIVERSARY_CONFIG.firstMemory.title}</h4>
                <p className="font-handwriting text-xs sm:text-sm text-slate-700 font-bold leading-relaxed">
                  "{ANNIVERSARY_CONFIG.firstMemory.message}"
                </p>
              </div>

              <button
                onClick={handleUnlockBox1}
                className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black text-base sm:text-lg shadow-xl shadow-pink-500/30 hover:scale-105 transition flex items-center justify-center gap-2 border-2 border-white/80 cursor-pointer"
              >
                <span>OPEN BOX & CONTINUE</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        )}

        {/* STAGE 4 — MEMORY JARS */}
        {storyStage === 4 && <MemoryJarsSection onCompleteJars={handleCompleteJars} />}

        {/* STAGE 5 — LOVE COUPON WHEEL & BOARDING PASS */}
        {storyStage === 5 && <LoveCouponBoardingPass onCompleteSection={handleCompleteBoardingPass} />}

        {/* STAGE 6 — CAT LOVE GAME */}
        {storyStage === 6 && (
          <div className="w-full space-y-4 text-center select-none animate-scale-up my-auto">
            <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-pink-200 inline-block shadow-sm">
              <h3 className="font-display font-black text-2xl text-pink-600">
                Help Kunjipoo & Kunjii find each other! 🐾
              </h3>
              <p className="text-xs text-purple-600 font-semibold">
                Click anywhere on stage to place paw prints!
              </p>
            </div>

            <div className="relative w-full min-h-[340px] bg-white/40 backdrop-blur-md rounded-3xl border-2 border-pink-200 shadow-xl flex items-center justify-between px-6 md:px-16 overflow-hidden">
              <PawCanvas pawPrints={pawPrints} onAddPaw={handleAddPaw} />

              <div className={`transition-all duration-1000 z-20 ${catsDistance === 'together' ? 'translate-x-[120px] md:translate-x-[200px]' : ''}`}>
                <CatMochi expression={mochiExpression} pose={mochiPose} />
              </div>

              {catsDistance === 'far' && (
                <span className="text-xs font-bold text-pink-500 bg-white/80 px-3 py-1 rounded-full border border-pink-200 z-10">
                  Tap stage to build paw path! 🐾
                </span>
              )}

              <div className={`transition-all duration-1000 z-20 ${catsDistance === 'together' ? '-translate-x-[120px] md:-translate-x-[200px]' : ''}`}>
                <CatMilo expression={miloExpression} pose={miloPose} />
              </div>
            </div>

            {isCatGameComplete && (
              <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl border-2 border-pink-300 shadow-xl space-y-3 max-w-lg mx-auto animate-scale-up">
                <h3 className="font-display font-black text-3xl text-pink-600">
                  Just like us... ❤️
                </h3>
                <p className="text-sm font-handwriting text-purple-800 font-bold leading-relaxed">
                  "No matter how far apart we are, somehow we always find our way back to each other."
                </p>
                <button
                  onClick={() => setStoryStage(7)}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-base shadow-lg hover:scale-105 transition flex items-center justify-center gap-2"
                >
                  CONTINUE OUR STORY 🐾 <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 7 — "DO YOU REMEMBER?" TRIVIA */}
        {storyStage === 7 && (
          <div className="w-full max-w-xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl p-6 border-4 border-pink-300 shadow-2xl space-y-6 text-center animate-scale-up">
            <div className="space-y-1">
              <span className="text-4xl inline-block animate-bounce">💭</span>
              <h3 className="font-display font-black text-3xl text-pink-600">
                DO YOU REMEMBER?
              </h3>
            </div>

            <div className="flex justify-center gap-6">
              <CatMochi expression={rememberSelected !== null ? 'love' : 'happy'} pose="sitting" />
              <CatMilo expression={rememberSelected !== null ? 'love' : 'happy'} pose="sitting" />
            </div>

            <div className="p-4 bg-pink-50 rounded-2xl border border-pink-200">
              <p className="font-display font-bold text-lg text-slate-800">
                "{ANNIVERSARY_CONFIG.rememberQuestions[rememberIdx].question}"
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ANNIVERSARY_CONFIG.rememberQuestions[rememberIdx].options.map((opt, idx) => (
                <button
                  key={opt}
                  onClick={() => handleSelectRemember(idx)}
                  disabled={rememberSelected !== null}
                  className={`p-3.5 rounded-2xl font-bold text-sm transition border-2 text-left flex items-center justify-between ${
                    rememberSelected === idx
                      ? 'bg-pink-500 text-white border-pink-600 scale-105 shadow'
                      : rememberSelected !== null
                      ? 'bg-slate-100 text-slate-400 opacity-60'
                      : 'bg-white hover:bg-pink-100 text-slate-700 border-pink-200 hover:scale-102 shadow-sm'
                  }`}
                >
                  <span>{opt}</span>
                  {rememberSelected === idx && <Sparkles className="w-4 h-4 text-white" />}
                </button>
              ))}
            </div>

            {rememberReaction && (
              <div className="space-y-4 pt-2 animate-bounce">
                <div className="p-3 bg-purple-100 rounded-2xl border border-purple-300 text-purple-800 font-bold text-sm">
                  {rememberReaction}
                </div>

                <button
                  onClick={handleNextRemember}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-black text-base shadow-lg hover:scale-105 transition flex items-center justify-center gap-2"
                >
                  CONTINUE TO MYSTERY BOXES ➔ <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STAGE 8 — FOUR MYSTERY BOXES */}
        {storyStage === 8 && <MysteryBoxesSection onCompleteBoxes={handleCompleteBoxes} />}

        {/* STAGE 9 — THE HEART METER */}
        {storyStage === 9 && (
          <div className="w-full max-w-lg mx-auto text-center space-y-4 animate-scale-up my-auto px-1">
            <div className="relative w-full bg-white/95 backdrop-blur-xl rounded-3xl p-5 sm:p-7 border-4 border-pink-300 shadow-2xl shadow-pink-300/40 space-y-5 overflow-hidden">
              {/* SHINY AMBIENT GLOW */}
              <div className="absolute -top-12 -left-12 w-36 h-36 bg-pink-300/40 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-purple-300/40 rounded-full blur-2xl pointer-events-none" />

              {/* TOP SPARKLE BADGE */}
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 border border-pink-300/70 text-pink-600 font-extrabold text-xs shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
                <span>Love Calculator Overload</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              </div>

              {/* CAT REUNION DISPLAY */}
              <div className="relative w-full bg-gradient-to-b from-pink-50/90 via-rose-50/70 to-purple-50/90 rounded-2xl p-3 sm:p-4 border-2 border-pink-200/80 flex items-center justify-around overflow-hidden shadow-inner">
                <div className="transform hover:scale-105 transition duration-300">
                  <CatMochi expression="love" pose="reaching" />
                </div>

                <div className="flex flex-col items-center justify-center space-y-1 animate-pulse shrink-0 px-1">
                  <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-rose-500 fill-rose-500 drop-shadow-[0_0_15px_rgba(255,23,68,0.8)] animate-ping" />
                  <span className="text-xl sm:text-2xl">💖</span>
                </div>

                <div className="transform hover:scale-105 transition duration-300">
                  <CatMilo expression="love" pose="reaching" />
                </div>
              </div>

              {/* TITLE */}
              <div className="space-y-1">
                <h3 className="font-display font-black text-2xl sm:text-4xl bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                  How much do I love you? ❤️
                </h3>
              </div>

              {/* GAUGE DISPLAY */}
              <div className="space-y-3 py-2 bg-pink-50/60 rounded-2xl border border-pink-200/70 p-4">
                <div className="font-display font-black text-5xl sm:text-7xl text-amber-500 tracking-wider drop-shadow-[0_0_20px_rgba(251,191,36,0.6)] animate-pulse">
                  {heartMeterValue}
                </div>

                <div className="w-full bg-pink-200/80 h-7 rounded-full overflow-hidden p-1 border border-pink-300 shadow-inner">
                  <div
                    className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 h-full rounded-full transition-all duration-300 shadow-[0_0_15px_#FF80AB]"
                    style={{ width: `${isHeartMeterOverloaded ? 100 : Math.min(parseInt(heartMeterValue) || 10, 100)}%` }}
                  />
                </div>
              </div>

              {/* OVERFLOW REVEAL & CAPTION */}
              {isHeartMeterOverloaded && (
                <div className="space-y-4 animate-bounce pt-1">
                  <div className="p-3.5 bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl border-2 border-white text-white font-black text-sm sm:text-lg shadow-xl shadow-pink-500/30 flex items-center justify-center gap-2">
                    <span>⚠️ ERROR: LOVE TOO LARGE TO CALCULATE! ❤️</span>
                  </div>

                  <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 text-purple-800 font-handwriting text-xs sm:text-sm font-bold shadow-sm">
                    "My heart has no limits for you, Kunji... Infinity & beyond!" 💖
                  </div>

                  <button
                    onClick={handleProceedToLetter}
                    className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black text-base sm:text-lg shadow-xl shadow-pink-500/30 hover:scale-105 transition duration-300 flex items-center justify-center gap-2 border-2 border-white/80 cursor-pointer"
                  >
                    <span>OPEN MY ANNIVERSARY LETTER 💌</span>
                    <ArrowRight className="w-5 h-5 text-white" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STAGE 10 — THE LETTER */}
        {storyStage === 10 && <TypewriterLetter onCompleteLetter={handleCompleteLetter} />}

        {/* STAGE 11 — THE FINAL BOX & REVEAL */}
        {storyStage === 11 && (
          <div className="w-full max-w-lg mx-auto text-center space-y-6 animate-scale-up my-auto">
            {!isFinalRevealActive ? (
              <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border-4 border-pink-300 shadow-2xl space-y-6">
                <span className="text-7xl block animate-bounce">🎁✨</span>
                <h3 className="font-display font-black text-3xl text-pink-600">
                  There's still one thing left...
                </h3>
                <p className="text-sm text-purple-700 font-semibold">
                  The final glowing box holds the ultimate secret.
                </p>

                <button
                  onClick={handleOpenFinalBox}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white font-black text-xl shadow-xl hover:scale-105 transition flex items-center justify-center gap-2 animate-pulse"
                >
                  🎁 OPEN THE FINAL BOX ❤️
                </button>
              </div>
            ) : (
              // CINEMATIC FINAL REVEAL OVERLAY
              <div className="fixed inset-0 z-50 bg-gradient-to-b from-purple-950 via-slate-900 to-indigo-950/95 backdrop-blur-2xl flex flex-col items-center justify-center p-4 sm:p-6 text-center text-white select-none animate-fade-in overflow-y-auto">
                <div className="w-full max-w-lg mx-auto bg-white/10 backdrop-blur-xl rounded-3xl p-5 sm:p-7 border-4 border-pink-300/80 shadow-[0_0_60px_rgba(255,128,171,0.5)] space-y-4 relative my-auto">
                  {/* AMBIENT LIGHT ORBS */}
                  <div className="absolute -top-12 -left-12 w-36 h-36 bg-pink-500/30 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-purple-500/30 rounded-full blur-2xl pointer-events-none" />

                  {/* SUBSTAGE 1: HEART BEAT */}
                  {revealSubStage === 1 && (
                    <div className="space-y-4 animate-scale-up py-12">
                      <Heart className="w-24 h-24 text-rose-500 fill-rose-500 animate-ping mx-auto drop-shadow-[0_0_20px_#FF1744]" />
                      <p className="font-display font-bold text-xl text-pink-300 animate-pulse">Unlocking your final surprise...</p>
                    </div>
                  )}

                  {/* SUBSTAGE 2+: CAT REUNION & CELEBRATION */}
                  {revealSubStage >= 2 && (
                    <div className="space-y-3 animate-scale-up">
                      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-300/60 text-pink-300 font-extrabold text-xs shadow-sm">
                        <Sparkles className="w-3.5 h-3.5 text-pink-300 animate-spin" />
                        <span>The Ultimate Anniversary Moment</span>
                        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
                      </div>

                      {/* CATS DISPLAY WITH PROPER MARGIN TO PREVENT TEXT OVERLAP */}
                      <div className="relative w-full bg-pink-950/40 rounded-2xl p-2.5 sm:p-3 border border-pink-300/30 flex items-center justify-around overflow-hidden shadow-inner my-1">
                        <CatMochi expression="love" pose="hugging" />
                        <Heart className="w-8 h-8 text-rose-500 fill-rose-500 animate-ping shrink-0" />
                        <CatMilo expression="love" pose="hugging" />
                      </div>

                      {/* HAPPY ANNIVERSARY TITLE */}
                      <h1 className="font-display font-black text-3xl sm:text-5xl text-pink-300 drop-shadow-[0_0_25px_#FF80AB] tracking-tight leading-tight animate-bounce pt-1">
                        HAPPY ANNIVERSARY ❤️
                      </h1>
                    </div>
                  )}

                  {/* SUBSTAGE 3+: CHOOSING YOU AGAIN */}
                  {revealSubStage >= 3 && (
                    <div className="space-y-1 animate-pulse">
                      <h2 className="font-display font-black text-xl sm:text-3xl text-amber-300 drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]">
                        I WOULD CHOOSE YOU AGAIN.
                      </h2>
                      <p className="font-handwriting text-base sm:text-xl text-pink-200">"In every lifetime."</p>
                    </div>
                  )}

                  {/* SUBSTAGE 4+: EVERY UNIVERSE */}
                  {revealSubStage >= 4 && (
                    <div className="space-y-0.5 font-handwriting text-base sm:text-lg text-purple-200 animate-fade-in">
                      <p>"In every story."</p>
                      <p>"In every universe."</p>
                    </div>
                  )}

                  {/* SUBSTAGE 5+: FINAL ACTION BUTTON */}
                  {revealSubStage >= 5 && (
                    <div className="space-y-3 pt-2 animate-scale-up">
                      <h2 className="font-display font-black text-2xl sm:text-3xl text-rose-400 drop-shadow-[0_0_20px_#FF1744]">
                        It's always going to be you, Kunji! ❤️
                      </h2>

                      <button
                        onClick={handleFinishFinalReveal}
                        className="w-full py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black text-base sm:text-lg shadow-xl shadow-pink-500/50 hover:scale-105 transition-all duration-300 animate-bounce border-2 border-white/80 cursor-pointer"
                      >
                        SEE OUR PHOTO ALBUM 📸 ➔
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STAGE 12 — FINAL REUNION & POLAROID PHOTO GALLERY */}
        {storyStage === 12 && <PolaroidGallery onReplayStory={handleReplayStory} />}
      </main>
    </div>
  );
}

export default App;
