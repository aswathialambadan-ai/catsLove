import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ANNIVERSARY_CONFIG, type MysteryBoxData } from '../config/anniversaryData';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';
import { Lock, ArrowRight } from 'lucide-react';

interface MysteryBoxesSectionProps {
  onCompleteBoxes: () => void;
}

export const MysteryBoxesSection: React.FC<MysteryBoxesSectionProps> = ({ onCompleteBoxes }) => {
  const boxes: MysteryBoxData[] = ANNIVERSARY_CONFIG.mysteryBoxes;
  const [unlockedBoxCount, setUnlockedBoxCount] = useState(1);
  const [openedBox, setOpenedBox] = useState<MysteryBoxData | null>(null);
  const [isBox4Shaking, setIsBox4Shaking] = useState(false);

  const handleOpenBox = (box: MysteryBoxData) => {
    if (box.id > unlockedBoxCount) return;

    if (box.id === 4) {
      soundEngine.playMeow('dramatic');
      setIsBox4Shaking(true);
      setTimeout(() => {
        setIsBox4Shaking(false);
        soundEngine.playSparkle();
        setOpenedBox(box);
      }, 1500);
      return;
    }

    soundEngine.playSparkle();
    setOpenedBox(box);

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF80AB', '#B388FF', '#FFD54F'],
    });

    if (box.id === unlockedBoxCount && unlockedBoxCount < boxes.length) {
      setUnlockedBoxCount(unlockedBoxCount + 1);
    }
  };

  const handleCloseBoxModal = () => {
    soundEngine.playPop();
    if (openedBox?.id === 4) {
      setOpenedBox(null);
      onCompleteBoxes();
    } else {
      setOpenedBox(null);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl p-6 border-4 border-purple-300 shadow-2xl space-y-6 text-center select-none animate-scale-up">
      <div className="space-y-1">
        <span className="text-4xl inline-block animate-bounce">🎁</span>
        <h3 className="font-display font-black text-3xl text-purple-700">
          Four Mystery Boxes
        </h3>
        <p className="text-xs text-pink-600 font-semibold">
          Unlock each mystery box to discover your anniversary surprises! 🐾
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {boxes.map((box) => {
          const isUnlocked = box.id <= unlockedBoxCount;
          const isBox4 = box.id === 4;

          return (
            <div
              key={box.id}
              onClick={() => handleOpenBox(box)}
              className={`p-4 rounded-3xl border-2 transition transform cursor-pointer flex flex-col items-center justify-between space-y-2 relative ${
                isBox4Shaking && isBox4 ? 'animate-bounce border-red-400 bg-red-50' : ''
              } ${
                isUnlocked
                  ? 'bg-gradient-to-b from-purple-50 to-pink-50 border-purple-300 shadow-md hover:scale-105 hover:border-purple-400'
                  : 'bg-slate-100 border-slate-300 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="absolute top-2 right-2">
                {!isUnlocked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
              </div>

              <span className={`text-4xl ${isBox4 ? 'animate-pulse' : ''}`}>{box.emoji}</span>
              <div>
                <h4 className="font-display font-bold text-sm text-purple-800">{box.title}</h4>
                <span className="text-[10px] text-pink-600 font-semibold">{box.shortLabel}</span>
              </div>

              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  isUnlocked ? 'bg-purple-600 text-white' : 'bg-slate-300 text-slate-600'
                }`}
              >
                {isUnlocked ? 'OPEN 🎁' : 'LOCKED 🔒'}
              </span>
            </div>
          );
        })}
      </div>

      {isBox4Shaking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4 text-white animate-fade-in">
          <div className="text-center space-y-4 animate-bounce">
            <span className="text-7xl">🎁❓</span>
            <h2 className="font-display font-black text-3xl text-pink-300">
              This one is different...
            </h2>
            <div className="flex justify-center gap-6">
              <CatMochi expression="surprised" pose="sitting" />
              <CatMilo expression="surprised" pose="sitting" />
            </div>
          </div>
        </div>
      )}

      {openedBox && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border-4 border-purple-300 text-center space-y-4 animate-scale-up relative">
            <span className="text-6xl inline-block animate-bounce">{openedBox.emoji}</span>

            <h3 className="font-display font-black text-2xl text-purple-700">
              {openedBox.contentTitle}
            </h3>

            <div className="flex justify-center items-center gap-4 py-1">
              <CatMochi expression="love" pose="hugging" className="scale-90" />
              <CatMilo expression="love" pose="hugging" className="scale-90" />
            </div>

            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 text-slate-800 font-medium text-sm leading-relaxed">
              "{openedBox.contentMessage}"
            </div>

            <button
              onClick={handleCloseBoxModal}
              className="w-full py-3 rounded-2xl bg-purple-600 font-bold text-white text-sm shadow hover:bg-purple-700 flex items-center justify-center gap-2"
            >
              {openedBox.id === 4 ? 'PROCEED TO HEART METER ❤️' : 'CONTINUE ➔'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
