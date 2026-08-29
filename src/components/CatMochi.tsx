import React, { useState, useEffect } from 'react';
import type { CatExpression, CatPose, MochiAccessory } from '../types';

interface CatMochiProps {
  expression?: CatExpression;
  pose?: CatPose;
  accessory?: MochiAccessory;
  onNoseClick?: () => void;
  className?: string;
}

export const CatMochi: React.FC<CatMochiProps> = ({
  expression = 'happy',
  pose = 'sitting',
  accessory = 'bow',
  onNoseClick,
  className = '',
}) => {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 3500 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className={`relative inline-block select-none transition-all duration-300 ${className}`}>
      <svg
        viewBox="0 0 200 220"
        className="w-28 h-32 xs:w-36 xs:h-40 sm:w-44 sm:h-48 md:w-56 md:h-60 drop-shadow-xl filter transition-transform duration-300 hover:scale-105 max-w-full"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="mochiFur" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#FFF5F7" />
            <stop offset="100%" stopColor="#F8E5EC" />
          </radialGradient>

          <radialGradient id="mochiEarPink" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFB8D1" />
            <stop offset="100%" stopColor="#FF85B3" />
          </radialGradient>

          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Shadow */}
        <ellipse
          cx="100"
          cy="205"
          rx={pose === 'flopped' ? "85" : "60"}
          ry="10"
          fill="rgba(199, 178, 204, 0.4)"
          className="animate-pulse"
        />

        {/* TAIL */}
        {pose !== 'curled' && (
          <path
            d={
              pose === 'running'
                ? "M 40 160 Q 10 140 15 110 Q 20 80 5 70"
                : "M 45 165 Q 15 150 10 110 Q 5 80 25 75"
            }
            fill="none"
            stroke="#F8E5EC"
            strokeWidth="18"
            strokeLinecap="round"
            className="origin-bottom animate-mochi-tail"
          />
        )}

        {/* BODY */}
        {pose === 'curled' ? (
          <g className="animate-breath">
            <ellipse cx="100" cy="150" rx="75" ry="50" fill="url(#mochiFur)" stroke="#F0D0DC" strokeWidth="3" />
            <path d="M 40 160 Q 80 185 140 160" fill="none" stroke="#F8E5EC" strokeWidth="16" strokeLinecap="round" />
          </g>
        ) : pose === 'flopped' ? (
          <g className="animate-breath">
            <ellipse cx="100" cy="170" rx="80" ry="32" fill="url(#mochiFur)" stroke="#F0D0DC" strokeWidth="3" />
            <ellipse cx="50" cy="178" rx="14" ry="10" fill="#FFF5F7" stroke="#F0D0DC" strokeWidth="2" />
            <ellipse cx="150" cy="178" rx="14" ry="10" fill="#FFF5F7" stroke="#F0D0DC" strokeWidth="2" />
          </g>
        ) : (
          <g className="animate-breath">
            <ellipse cx="100" cy="150" rx="54" ry="48" fill="url(#mochiFur)" stroke="#F0D0DC" strokeWidth="3" />
            <ellipse cx="100" cy="155" rx="34" ry="32" fill="#FFFFFF" opacity="0.9" />
          </g>
        )}

        {/* PAWS */}
        {pose === 'reaching' && (
          <g className="animate-reach-paws">
            <ellipse cx="130" cy="140" rx="12" ry="16" fill="#FFF5F7" stroke="#F0D0DC" strokeWidth="2" transform="rotate(35 130 140)" />
            <ellipse cx="100" cy="175" rx="14" ry="12" fill="#FFF5F7" stroke="#F0D0DC" strokeWidth="2" />
          </g>
        )}

        {pose === 'hugging' && (
          <g>
            <path d="M 65 140 Q 100 120 135 140 Q 100 170 65 140 Z" fill="#FF7BA9" className="animate-pulse" />
            <ellipse cx="75" cy="142" rx="14" ry="12" fill="#FFF5F7" stroke="#F0D0DC" strokeWidth="2" />
            <ellipse cx="125" cy="142" rx="14" ry="12" fill="#FFF5F7" stroke="#F0D0DC" strokeWidth="2" />
          </g>
        )}

        {(pose === 'sitting' || pose === 'running') && (
          <g>
            <ellipse cx="78" cy="182" rx="14" ry="11" fill="#FFF5F7" stroke="#F0D0DC" strokeWidth="2" />
            <ellipse cx="122" cy="182" rx="14" ry="11" fill="#FFF5F7" stroke="#F0D0DC" strokeWidth="2" />
            <circle cx="78" cy="184" r="3" fill="#FFB8D1" />
            <circle cx="122" cy="184" r="3" fill="#FFB8D1" />
          </g>
        )}

        {/* HEAD GROUP */}
        <g className={`transition-transform duration-300 ${pose === 'flopped' ? 'translate-y-8' : ''}`}>
          {/* EARS */}
          <g className="animate-ear-left origin-bottom-left">
            <path d="M 45 75 Q 30 25 65 42 Z" fill="url(#mochiFur)" stroke="#F0D0DC" strokeWidth="3" />
            <path d="M 48 70 Q 38 35 60 48 Z" fill="url(#mochiEarPink)" />
          </g>

          <g className="animate-ear-right origin-bottom-right">
            <path d="M 155 75 Q 170 25 135 42 Z" fill="url(#mochiFur)" stroke="#F0D0DC" strokeWidth="3" />
            <path d="M 152 70 Q 162 35 140 48 Z" fill="url(#mochiEarPink)" />
          </g>

          {/* DYNAMIC ACCESSORY SWITCHER */}
          {accessory === 'bow' && (
            <g transform="translate(42, 45) scale(0.85)">
              <path d="M 0 0 C -15 -10 -20 10 0 0 Z" fill="#FF85B3" />
              <path d="M 0 0 C 15 -10 20 10 0 0 Z" fill="#FF85B3" />
              <circle cx="0" cy="0" r="4" fill="#FFD4E5" />
            </g>
          )}

          {accessory === 'flower' && (
            <g transform="translate(100, 38) scale(0.9)">
              <circle cx="-12" cy="0" r="7" fill="#FF85B3" />
              <circle cx="0" cy="-12" r="7" fill="#FFB8D1" />
              <circle cx="12" cy="0" r="7" fill="#FF85B3" />
              <circle cx="0" cy="12" r="7" fill="#FFB8D1" />
              <circle cx="0" cy="0" r="6" fill="#FFF59D" />
            </g>
          )}

          {accessory === 'party' && (
            <g transform="translate(100, 15)">
              <polygon points="0,0 -16,35 16,35" fill="#FFD54F" />
              <polygon points="0,0 -8,35 8,35" fill="#FF85B3" />
              <circle cx="0" cy="-2" r="4" fill="#FFFFFF" />
            </g>
          )}

          {accessory === 'glasses' && (
            <g transform="translate(100, 80)">
              <circle cx="-24" cy="0" r="14" fill="none" stroke="#FF4081" strokeWidth="3" />
              <circle cx="24" cy="0" r="14" fill="none" stroke="#FF4081" strokeWidth="3" />
              <line x1="-10" y1="0" x2="10" y2="0" stroke="#FF4081" strokeWidth="3" />
            </g>
          )}

          {/* HEAD BASE */}
          <ellipse cx="100" cy="85" rx="55" ry="44" fill="url(#mochiFur)" stroke="#F0D0DC" strokeWidth="3" />

          {/* CHEEK BLUSH */}
          <ellipse cx="65" cy="94" rx="11" ry="7" fill="#FFA5C3" opacity="0.65" filter="url(#softGlow)" />
          <ellipse cx="135" cy="94" rx="11" ry="7" fill="#FFA5C3" opacity="0.65" filter="url(#softGlow)" />
          {(expression === 'blushing' || expression === 'love') && (
            <>
              <text x="60" y="94" fontSize="10" fill="#FF4D88">///</text>
              <text x="130" y="94" fontSize="10" fill="#FF4D88">///</text>
            </>
          )}

          {/* EYES */}
          {isBlinking || expression === 'sleeping' ? (
            <g stroke="#6A5A72" strokeWidth="3.5" strokeLinecap="round" fill="none">
              <path d="M 68 85 Q 76 92 84 85" />
              <path d="M 116 85 Q 124 92 132 85" />
            </g>
          ) : expression === 'happy' ? (
            <g stroke="#564360" strokeWidth="3.5" strokeLinecap="round" fill="none">
              <path d="M 68 88 Q 76 78 84 88" />
              <path d="M 116 88 Q 124 78 132 88" />
            </g>
          ) : expression === 'sad' || expression === 'teary' ? (
            <g>
              <circle cx="76" cy="85" r="9" fill="#4B3954" />
              <circle cx="124" cy="85" r="9" fill="#4B3954" />
              <circle cx="74" cy="82" r="3.5" fill="#FFFFFF" />
              <circle cx="79" cy="87" r="1.8" fill="#FFFFFF" />
              <circle cx="122" cy="82" r="3.5" fill="#FFFFFF" />
              <circle cx="127" cy="87" r="1.8" fill="#FFFFFF" />
              <path d="M 63 92 Q 60 100 63 103 Q 66 100 63 92 Z" fill="#70D6FF" opacity="0.9" />
            </g>
          ) : expression === 'love' ? (
            <g fill="#FF3366">
              <path d="M 76 80 C 70 72 62 82 76 92 C 90 82 82 72 76 80 Z" />
              <path d="M 124 80 C 118 72 110 82 124 92 C 138 82 130 72 124 80 Z" />
            </g>
          ) : expression === 'surprised' ? (
            <g>
              <circle cx="76" cy="83" r="10" fill="#4B3954" />
              <circle cx="124" cy="83" r="10" fill="#4B3954" />
              <circle cx="74" cy="80" r="4" fill="#FFFFFF" />
              <circle cx="122" cy="80" r="4" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <circle cx="76" cy="85" r="8" fill="#4B3954" />
              <circle cx="124" cy="85" r="8" fill="#4B3954" />
              <circle cx="74" cy="82" r="3" fill="#FFFFFF" />
              <circle cx="122" cy="82" r="3" fill="#FFFFFF" />
            </g>
          )}

          {/* NOSE */}
          <path
            d="M 96 92 Q 100 96 104 92 Z"
            fill="#FF85B3"
            className="cursor-pointer hover:scale-125 transition-transform"
            onClick={onNoseClick}
          />

          {/* MOUTH */}
          {expression === 'surprised' ? (
            <ellipse cx="100" cy="100" rx="4" ry="6" fill="#FF85B3" />
          ) : expression === 'sad' || expression === 'teary' ? (
            <path d="M 94 100 Q 100 95 106 100" fill="none" stroke="#564360" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <path d="M 93 96 Q 96 101 100 97 Q 104 101 107 96" fill="none" stroke="#564360" strokeWidth="2" strokeLinecap="round" />
          )}

          {/* WHISKERS */}
          <g stroke="#D4C0CB" strokeWidth="1.8" strokeLinecap="round" opacity="0.8">
            <line x1="45" y1="86" x2="25" y2="82" />
            <line x1="43" y1="92" x2="22" y2="94" />
            <line x1="155" y1="86" x2="175" y2="82" />
            <line x1="157" y1="92" x2="178" y2="94" />
          </g>
        </g>
      </svg>
      <div className="text-center font-bold text-pink-600 bg-white/90 backdrop-blur-md px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-md text-xs sm:text-sm border border-pink-200 inline-block left-1/2 transform -translate-x-1/2 relative -mt-3 whitespace-nowrap z-10">
        Kunjipoo 🎀
      </div>
    </div>
  );
};
