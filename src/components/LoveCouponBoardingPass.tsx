import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/soundEngine';
import { CatMochi } from './CatMochi';
import { CatMilo } from './CatMilo';
import { Ticket, Sparkles, ArrowRight, Award, CheckCircle2 } from 'lucide-react';

interface LoveCouponBoardingPassProps {
  onCompleteSection: () => void;
}

const COUPONS = [
  { id: 1, title: '🎟️ Unlimited Warm Cuddles & Hugs', desc: 'Redeemable anytime, anywhere for endless cuddles!' },
  { id: 2, title: '☕ Late Night Tea Shop Date', desc: 'Just like our special Tea Shop moment!' },
  { id: 3, title: '💆 Relaxing Head Massage & Pampering', desc: 'Guaranteed 20-minute relaxing session!' },
  { id: 4, title: '🎬 Movie Night Choice', desc: 'You get to pick the movie and snacks!' },
  { id: 5, title: '🍕 Favorite Yummy Treat', desc: 'Kunjipoo cooks or orders your absolute favorite food!' },
  { id: 6, title: '💖 1000 Kisses Coupon', desc: 'Valid forever with zero expiration date!' },
];

export const LoveCouponBoardingPass: React.FC<LoveCouponBoardingPassProps> = ({ onCompleteSection }) => {
  const [isTicketStamped, setIsTicketStamped] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [wonCoupon, setWonCoupon] = useState<typeof COUPONS[0] | null>(null);

  const handleStampTicket = () => {
    soundEngine.playSparkle();
    setIsTicketStamped(true);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#FFD54F', '#FF80AB', '#70D6FF'],
    });
  };

  const handleSpinWheel = () => {
    if (spinning) return;
    soundEngine.playPop();
    setSpinning(true);

    const extraRounds = 5 + Math.floor(Math.random() * 3);
    const randomIndex = Math.floor(Math.random() * COUPONS.length);
    const targetDegrees = extraRounds * 360 + randomIndex * (360 / COUPONS.length);

    setWheelRotation((prev) => prev + targetDegrees);

    setTimeout(() => {
      setSpinning(false);
      soundEngine.playSparkle();
      setWonCoupon(COUPONS[randomIndex]);
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
      });
    }, 3500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 text-center select-none animate-scale-up py-4">
      {/* 🎫 GOLDEN BOARDING PASS TO FOREVER */}
      <div className="bg-gradient-to-r from-amber-50 via-pink-50 to-purple-50 rounded-3xl p-6 border-4 border-amber-300 shadow-2xl space-y-4 relative overflow-hidden text-left">
        <div className="flex justify-between items-center border-b-2 border-dashed border-amber-200 pb-3">
          <div className="flex items-center gap-2">
            <Ticket className="w-6 h-6 text-amber-600 animate-pulse" />
            <h3 className="font-display font-black text-xl text-amber-800">
              BOARDING PASS TO FOREVER ✈️
            </h3>
          </div>
          <span className="bg-amber-400 text-amber-950 font-black text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
            FIRST CLASS PASSENGER
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-[10px] text-slate-500 font-bold block uppercase">Passengers</span>
            <p className="font-bold text-pink-600 text-sm">Kunjii & Kunjipoo ❤️</p>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-bold block uppercase">Origin</span>
            <p className="font-bold text-amber-700">Office & Tea Shop</p>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-bold block uppercase">Destination</span>
            <p className="font-bold text-purple-700">Forever & Always 🌌</p>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-bold block uppercase">Seat</span>
            <p className="font-bold text-emerald-600 text-sm">1A (Side by Side)</p>
          </div>
        </div>

        {/* STAMP BUTTON */}
        <div className="pt-2 flex items-center justify-between">
          {!isTicketStamped ? (
            <button
              onClick={handleStampTicket}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md transition flex items-center gap-1.5 animate-bounce"
            >
              <Award className="w-4 h-4" /> STAMP TICKET FOR ETERNITY
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-300 font-bold text-xs animate-scale-up">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>VALID FOR ETERNITY ❤️</span>
            </div>
          )}
          <span className="text-[10px] font-mono font-bold text-amber-600">FLIGHT #LOVE-2023</span>
        </div>
      </div>

      {/* 🎡 SPINNING LOVE COUPON WHEEL */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 border-4 border-pink-300 shadow-2xl space-y-5 text-center">
        <div className="space-y-1">
          <span className="text-4xl inline-block animate-bounce">🎡</span>
          <h3 className="font-display font-black text-2xl md:text-3xl text-pink-600">
            Spin Kunjii's Love Coupon Wheel! 🎁
          </h3>
          <p className="text-xs text-purple-600 font-semibold">
            Spin to win special romantic coupons redeemable anytime!
          </p>
        </div>

        {/* WHEEL CONTAINER */}
        <div className="relative w-64 h-64 mx-auto my-4 flex items-center justify-center">
          {/* WHEEL POINTER */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 text-rose-600 text-3xl animate-bounce">
            ▼
          </div>

          {/* SPINNING CIRCLE */}
          <div
            className="w-full h-full rounded-full border-4 border-pink-400 shadow-xl overflow-hidden relative transition-transform duration-[3500ms] cubic-bezier(0.15, 0.9, 0.25, 1)"
            style={{ transform: `rotate(${wheelRotation}deg)` }}
          >
            {COUPONS.map((coupon, index) => {
              const angle = (360 / COUPONS.length) * index;
              return (
                <div
                  key={coupon.id}
                  className="absolute w-1/2 h-1/2 top-0 right-0 origin-bottom-left flex items-center justify-center p-2 text-[10px] font-bold text-pink-900 border border-pink-200/50"
                  style={{
                    transform: `rotate(${angle}deg)`,
                    backgroundColor: index % 2 === 0 ? '#FFE4E6' : '#F3E8FF',
                  }}
                >
                  <span className="transform -rotate-45 text-center leading-tight truncate px-1">
                    {coupon.title.split(' ')[0]} {coupon.title.split(' ')[1]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* CENTER SPIN BUTTON */}
          <button
            onClick={handleSpinWheel}
            disabled={spinning}
            className="absolute z-20 w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-xs shadow-lg hover:scale-110 transition flex flex-col items-center justify-center border-2 border-white cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            SPIN!
          </button>
        </div>

        {/* CAT REACTIONS */}
        <div className="flex justify-center items-center gap-6 py-1">
          <CatMochi expression="love" pose="reaching" className="scale-90" />
          <CatMilo expression="blushing" pose="reaching" className="scale-90" />
        </div>

        {/* WON COUPON MODAL */}
        {wonCoupon && (
          <div className="p-4 bg-pink-100 rounded-2xl border-2 border-pink-300 text-center space-y-2 animate-bounce">
            <span className="text-xs font-bold text-pink-600 uppercase tracking-widest block">🎉 KUNJII WON A COUPON!</span>
            <h4 className="font-display font-black text-lg text-pink-700">{wonCoupon.title}</h4>
            <p className="text-xs text-slate-700 font-medium">{wonCoupon.desc}</p>
          </div>
        )}

        {/* CONTINUE BUTTON */}
        <button
          onClick={onCompleteSection}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-black text-base shadow-lg hover:scale-105 transition flex items-center justify-center gap-2"
        >
          CONTINUE TO CAT GAME 🐾 <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
