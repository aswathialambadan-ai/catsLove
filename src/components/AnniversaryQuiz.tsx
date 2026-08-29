import React, { useState } from 'react';
import { ANNIVERSARY_CONFIG, type QuizQuestion } from '../config/anniversaryData';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';
import { Sparkles, HelpCircle, ArrowRight, Heart } from 'lucide-react';

interface AnniversaryQuizProps {
  onCompleteQuiz: () => void;
}

export const AnniversaryQuiz: React.FC<AnniversaryQuizProps> = ({ onCompleteQuiz }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [reactionText, setReactionText] = useState<string | null>(null);
  const [showCatRain, setShowCatRain] = useState(false);
  const [showBigHeart, setShowBigHeart] = useState(false);

  const questions: QuizQuestion[] = ANNIVERSARY_CONFIG.quizQuestions;
  const currentQ = questions[currentIdx];

  const handleSelectOption = (optionIdx: number) => {
    setSelectedOption(optionIdx);
    soundEngine.playPop();

    if (currentQ.id === 2 && optionIdx === currentQ.correctIndex) {
      setShowCatRain(true);
      setTimeout(() => setShowCatRain(false), 2500);
    }

    if (currentQ.id === 5) {
      setShowBigHeart(true);
      soundEngine.playSparkle();
    }

    if (optionIdx === currentQ.correctIndex) {
      soundEngine.playSparkle();
      setReactionText(currentQ.correctCatReaction);
    } else {
      soundEngine.playMeow('dramatic');
      setReactionText(currentQ.funnyCatReaction);
    }
  };

  const handleNextQuestion = () => {
    soundEngine.playPop();
    setSelectedOption(null);
    setReactionText(null);
    setShowBigHeart(false);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      onCompleteQuiz();
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white/95 backdrop-blur-md rounded-3xl p-6 border-4 border-pink-300 shadow-2xl space-y-6 relative overflow-hidden text-center animate-scale-up select-none">
      {/* CAT RAIN OVERLAY FOR QUESTION 2 */}
      {showCatRain && (
        <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-3xl animate-bounce"
              style={{
                left: `${Math.random() * 90}%`,
                top: `${Math.random() * 80}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            >
              🐱🐾
            </div>
          ))}
        </div>
      )}

      {/* QUIZ HEADER */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-600 font-bold text-xs">
          <HelpCircle className="w-3.5 h-3.5" /> Question {currentIdx + 1} of {questions.length}
        </div>
        <h3 className="font-display font-black text-2xl md:text-3xl text-pink-600">
          HOW WELL DO YOU KNOW US? 🐾
        </h3>
      </div>

      {/* CAT REACTING CARDS & FLOATING BIG HEART */}
      <div className="relative flex justify-center items-center gap-6 py-2">
        {showBigHeart && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-bounce filter drop-shadow-[0_0_15px_#FF1744]" />
          </div>
        )}
        <CatMochi
          expression={selectedOption !== null ? 'love' : 'happy'}
          pose={selectedOption !== null ? 'reaching' : 'sitting'}
          className="scale-90"
        />
        <CatMilo
          expression={selectedOption !== null ? 'blushing' : 'happy'}
          pose={selectedOption !== null ? 'reaching' : 'sitting'}
          className="scale-90"
        />
      </div>

      {/* QUESTION TITLE */}
      <div className="p-4 bg-pink-50 rounded-2xl border border-pink-200">
        <p className="font-display font-bold text-lg text-slate-800">
          "{currentQ.question}"
        </p>
      </div>

      {/* OPTIONS LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {currentQ.options.map((opt, idx) => (
          <button
            key={opt}
            onClick={() => handleSelectOption(idx)}
            disabled={selectedOption !== null}
            className={`p-3.5 rounded-2xl font-bold text-sm transition transform border-2 text-left flex items-center justify-between ${
              selectedOption === idx
                ? 'bg-pink-500 text-white border-pink-600 scale-105 shadow-lg'
                : selectedOption !== null
                ? 'bg-slate-100 text-slate-400 border-slate-200 opacity-60'
                : 'bg-white hover:bg-pink-100 text-slate-700 border-pink-200 hover:scale-102 shadow-sm'
            }`}
          >
            <span>{opt}</span>
            {selectedOption === idx && <Sparkles className="w-4 h-4 text-white" />}
          </button>
        ))}
      </div>

      {/* CAT REACTION MESSAGE & NEXT BUTTON */}
      {reactionText && (
        <div className="space-y-4 pt-2 animate-bounce">
          <div className="p-3 bg-purple-100 rounded-2xl border border-purple-300 text-purple-800 font-bold text-sm">
            {reactionText}
          </div>

          <button
            onClick={handleNextQuestion}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-base shadow-lg hover:scale-105 transition flex items-center justify-center gap-2"
          >
            {currentIdx < questions.length - 1 ? 'NEXT QUESTION ➔' : 'UNLOCK SURPRISE BOX 🎁'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
