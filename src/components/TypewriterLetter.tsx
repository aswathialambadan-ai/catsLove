import React, { useState, useEffect } from 'react';
import { ANNIVERSARY_CONFIG } from '../config/anniversaryData';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';
import { Mail, ArrowRight, Heart } from 'lucide-react';

interface TypewriterLetterProps {
  onCompleteLetter: () => void;
}

export const TypewriterLetter: React.FC<TypewriterLetterProps> = ({ onCompleteLetter }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const letterData = ANNIVERSARY_CONFIG.typewriterLetter;
  const fullText = `${letterData.salutation}\n\n${letterData.paragraphs.join('\n\n')}\n\n${letterData.closing}\n${letterData.signature}`;

  useEffect(() => {
    if (!isOpen) return;

    soundEngine.playSparkle();
    let idx = 0;
    const interval = setInterval(() => {
      if (idx <= fullText.length) {
        setTypedText(fullText.substring(0, idx));
        idx++;
      } else {
        clearInterval(interval);
        setIsTypingComplete(true);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isOpen, fullText]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 text-center select-none animate-scale-up">
      {!isOpen ? (
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 border-4 border-pink-300 shadow-2xl space-y-6 flex flex-col items-center justify-center">
          <div className="flex justify-center items-center gap-6">
            <CatMochi expression="sleeping" pose="curled" className="scale-90" />
            <div className="relative cursor-pointer hover:scale-110 transition transform group" onClick={() => setIsOpen(true)}>
              <Mail className="w-24 h-24 text-rose-500 fill-pink-100 animate-pulse" />
              <Heart className="w-8 h-8 text-pink-600 fill-pink-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce" />
            </div>
            <CatMilo expression="sleeping" pose="curled" className="scale-90" />
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-black text-3xl text-pink-600">
              💌 A Letter For You
            </h3>
            <p className="text-sm text-purple-700 font-semibold">
              Click the sealed envelope to read your personal anniversary letter! ✨
            </p>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black text-base shadow-lg hover:scale-105 transition flex items-center gap-2"
          >
            OPEN LETTER 💌
          </button>
        </div>
      ) : (
        <div className="bg-white/95 rounded-3xl p-6 md:p-8 border-4 border-rose-300 shadow-2xl space-y-4 text-left relative overflow-hidden animate-fade-in">
          <div className="flex justify-between items-center border-b border-rose-200 pb-3">
            <span className="font-display font-black text-xl text-rose-600 flex items-center gap-1.5">
              💌 Anniversary Love Letter
            </span>
            <span className="text-xs font-bold text-pink-400">Written with Love ❤️</span>
          </div>

          <div className="whitespace-pre-wrap font-handwriting font-bold text-slate-800 text-base md:text-lg leading-relaxed min-h-[220px] bg-rose-50/50 p-4 rounded-2xl border border-rose-100">
            {typedText}
            {!isTypingComplete && <span className="animate-ping font-mono text-rose-500">|</span>}
          </div>

          <div className="flex justify-center items-center gap-4 pt-2">
            <CatMochi expression="love" pose="hugging" className="scale-90" />
            <CatMilo expression="love" pose="hugging" className="scale-90" />
          </div>

          {isTypingComplete && (
            <button
              onClick={onCompleteLetter}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white font-black text-base shadow-lg hover:scale-105 transition flex items-center justify-center gap-2 animate-bounce mt-4"
            >
              PROCEED TO THE FINAL BOX 🎁 <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
