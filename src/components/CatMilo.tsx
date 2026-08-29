import React, { useState, useEffect } from 'react';
import type { CatExpression, CatPose, MiloAccessory } from '../types';

interface CatMiloProps {
  expression?: CatExpression;
  pose?: CatPose;
  accessory?: MiloAccessory;
  onNoseClick?: () => void;
  className?: string;
}

export const CatMilo: React.FC<CatMiloProps> = ({
  expression = 'happy',
  pose = 'sitting',
  accessory = 'star',
  onNoseClick,
  className = '',
}) => {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 4000 + Math.random() * 2000);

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
          <radialGradient id="miloFur" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFE0B2" />
            <stop offset="70%" stopColor="#FFCC80" />
            <stop offset="100%" stopColor="#FB8C00" opacity="0.8" />
          </radialGradient>

          <radialGradient id="miloEarPink" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFAB91" />
            <stop offset="100%" stopColor="#FF7043" />
          </radialGradient>

          <filter id="softGlowMilo" x="-20%" y="-20%" width="140%" height="140%">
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
          fill="rgba(255, 204, 128, 0.4)"
          className="animate-pulse"
        />

        {/* TAIL */}
        {pose !== 'curled' && (
          <path
            d={
              pose === 'running'
                ? "M 160 160 Q 190 140 185 110 Q 180 80 195 70"
                : "M 155 165 Q 185 150 190 110 Q 195 80 175 75"
            }
            fill="none"
            stroke="#FFB74D"
            strokeWidth="18"
            strokeLinecap="round"
            className="origin-bottom animate-milo-tail"
          />
        )}

        {/* BODY */}
        {pose === 'curled' ? (
          <g className="animate-breath">
            <ellipse cx="100" cy="150" rx="75" ry="50" fill="url(#miloFur)" stroke="#F57C00" strokeWidth="2.5" />
            <path d="M 160 160 Q 120 185 60 160" fill="none" stroke="#FFA726" strokeWidth="16" strokeLinecap="round" />
          </g>
        ) : pose === 'flopped' ? (
          <g className="animate-breath">
            <ellipse cx="100" cy="170" rx="80" ry="32" fill="url(#miloFur)" stroke="#F57C00" strokeWidth="2.5" />
            <ellipse cx="50" cy="178" rx="14" ry="10" fill="#FFF3E0" stroke="#E65100" strokeWidth="1.5" />
            <ellipse cx="150" cy="178" rx="14" ry="10" fill="#FFF3E0" stroke="#E65100" strokeWidth="1.5" />
          </g>
        ) : (
          <g className="animate-breath">
            <ellipse cx="100" cy="150" rx="54" ry="48" fill="url(#miloFur)" stroke="#F57C00" strokeWidth="2.5" />
            <ellipse cx="100" cy="155" rx="34" ry="32" fill="#FFF8E1" opacity="0.95" />

            {/* DYNAMIC COLLAR / BANDANA */}
            {accessory === 'star' && (
              <g>
                <path d="M 68 126 Q 100 134 132 126" stroke="#FF5252" strokeWidth="4" strokeLinecap="round" fill="none" />
                <polygon points="100,132 102,137 107,137 103,140 105,145 100,142 95,145 97,140 93,137 98,137" fill="#FFD700" />
              </g>
            )}

            {accessory === 'bandana' && (
              <path d="M 65 125 Q 100 155 135 125 Z" fill="#FF3D00" />
            )}
          </g>
        )}

        {/* PAWS */}
        {pose === 'reaching' && (
          <g className="animate-reach-paws">
            <ellipse cx="70" cy="140" rx="12" ry="16" fill="#FFF8E1" stroke="#F57C00" strokeWidth="2" transform="rotate(-35 70 140)" />
            <ellipse cx="100" cy="175" rx="14" ry="12" fill="#FFF8E1" stroke="#F57C00" strokeWidth="2" />
          </g>
        )}

        {pose === 'hugging' && (
          <g>
            <path d="M 65 140 Q 100 120 135 140 Q 100 170 65 140 Z" fill="#FF5252" className="animate-pulse" />
            <ellipse cx="75" cy="142" rx="14" ry="12" fill="#FFF8E1" stroke="#F57C00" strokeWidth="2" />
            <ellipse cx="125" cy="142" rx="14" ry="12" fill="#FFF8E1" stroke="#F57C00" strokeWidth="2" />
          </g>
        )}

        {(pose === 'sitting' || pose === 'running') && (
          <g>
            <ellipse cx="78" cy="182" rx="14" ry="11" fill="#FFF8E1" stroke="#F57C00" strokeWidth="2" />
            <ellipse cx="122" cy="182" rx="14" ry="11" fill="#FFF8E1" stroke="#F57C00" strokeWidth="2" />
            <circle cx="78" cy="184" r="3" fill="#FF8A65" />
            <circle cx="122" cy="184" r="3" fill="#FF8A65" />
          </g>
        )}

        {/* HEAD GROUP */}
        <g className={`transition-transform duration-300 ${pose === 'flopped' ? 'translate-y-8' : ''}`}>
          {/* EARS */}
          <g className="animate-ear-left origin-bottom-left">
            <path d="M 45 75 Q 30 25 65 42 Z" fill="url(#miloFur)" stroke="#F57C00" strokeWidth="2.5" />
            <path d="M 48 70 Q 38 35 60 48 Z" fill="url(#miloEarPink)" />
          </g>

          <g className="animate-ear-right origin-bottom-right">
            <path d="M 155 75 Q 170 25 135 42 Z" fill="url(#miloFur)" stroke="#F57C00" strokeWidth="2.5" />
            <path d="M 152 70 Q 162 35 140 48 Z" fill="url(#miloEarPink)" />
          </g>

          {/* DYNAMIC ACCESSORY HEAD ITEMS */}
          {accessory === 'crown' && (
            <g transform="translate(100, 18) scale(0.9)">
              <path d="M -20 20 L -25 -10 L -10 5 L 0 -15 L 10 5 L 25 -10 L 20 20 Z" fill="#FFD700" stroke="#FF8F00" strokeWidth="2" />
              <circle cx="-25" cy="-10" r="3" fill="#FF1744" />
              <circle cx="0" cy="-15" r="4" fill="#29B6F6" />
              <circle cx="25" cy="-10" r="3" fill="#FF1744" />
            </g>
          )}

          {accessory === 'glasses' && (
            <g transform="translate(100, 80)">
              <rect x="-38" y="-12" width="30" height="20" rx="4" fill="#212121" />
              <rect x="8" y="-12" width="30" height="20" rx="4" fill="#212121" />
              <line x1="-8" y1="-2" x2="8" y2="-2" stroke="#212121" strokeWidth="4" />
            </g>
          )}

          {/* HEAD BASE */}
          <ellipse cx="100" cy="85" rx="55" ry="44" fill="url(#miloFur)" stroke="#F57C00" strokeWidth="2.5" />

          {/* Forehead Stripes */}
          <path d="M 94 48 L 100 58 L 106 48" stroke="#E65100" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
          <path d="M 85 54 L 92 62" stroke="#E65100" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <path d="M 115 54 L 108 62" stroke="#E65100" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />

          {/* CHEEK BLUSH */}
          <ellipse cx="65" cy="94" rx="11" ry="7" fill="#FF8A65" opacity="0.65" filter="url(#softGlowMilo)" />
          <ellipse cx="135" cy="94" rx="11" ry="7" fill="#FF8A65" opacity="0.65" filter="url(#softGlowMilo)" />
          {(expression === 'blushing' || expression === 'love') && (
            <>
              <text x="60" y="94" fontSize="10" fill="#E65100">///</text>
              <text x="130" y="94" fontSize="10" fill="#E65100">///</text>
            </>
          )}

          {/* EYES */}
          {isBlinking || expression === 'sleeping' ? (
            <g stroke="#3E2723" strokeWidth="3.5" strokeLinecap="round" fill="none">
              <path d="M 68 85 Q 76 92 84 85" />
              <path d="M 116 85 Q 124 92 132 85" />
            </g>
          ) : expression === 'happy' ? (
            <g stroke="#3E2723" strokeWidth="3.5" strokeLinecap="round" fill="none">
              <path d="M 68 88 Q 76 78 84 88" />
              <path d="M 116 88 Q 124 78 132 88" />
            </g>
          ) : expression === 'sad' || expression === 'teary' ? (
            <g>
              <circle cx="76" cy="85" r="9" fill="#3E2723" />
              <circle cx="124" cy="85" r="9" fill="#3E2723" />
              <circle cx="74" cy="82" r="3.5" fill="#FFFFFF" />
              <circle cx="79" cy="87" r="1.8" fill="#FFFFFF" />
              <circle cx="122" cy="82" r="3.5" fill="#FFFFFF" />
              <circle cx="127" cy="87" r="1.8" fill="#FFFFFF" />
              <path d="M 137 92 Q 140 100 137 103 Q 134 100 137 92 Z" fill="#70D6FF" opacity="0.9" />
            </g>
          ) : expression === 'love' ? (
            <g fill="#FF3366">
              <path d="M 76 80 C 70 72 62 82 76 92 C 90 82 82 72 76 80 Z" />
              <path d="M 124 80 C 118 72 110 82 124 92 C 138 82 130 72 124 80 Z" />
            </g>
          ) : expression === 'surprised' ? (
            <g>
              <circle cx="76" cy="83" r="10" fill="#3E2723" />
              <circle cx="124" cy="83" r="10" fill="#3E2723" />
              <circle cx="74" cy="80" r="4" fill="#FFFFFF" />
              <circle cx="122" cy="80" r="4" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <circle cx="76" cy="85" r="8.5" fill="#26A69A" />
              <circle cx="124" cy="85" r="8.5" fill="#26A69A" />
              <circle cx="76" cy="85" r="6.5" fill="#212121" />
              <circle cx="124" cy="85" r="6.5" fill="#212121" />
              <circle cx="74" cy="82" r="3" fill="#FFFFFF" />
              <circle cx="122" cy="82" r="3" fill="#FFFFFF" />
            </g>
          )}

          {/* NOSE */}
          <path
            d="M 96 92 Q 100 96 104 92 Z"
            fill="#E65100"
            className="cursor-pointer hover:scale-125 transition-transform"
            onClick={onNoseClick}
          />

          {/* MOUTH */}
          {expression === 'surprised' ? (
            <ellipse cx="100" cy="100" rx="4" ry="6" fill="#FF7043" />
          ) : expression === 'sad' || expression === 'teary' ? (
            <path d="M 94 100 Q 100 95 106 100" fill="none" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <path d="M 93 96 Q 96 101 100 97 Q 104 101 107 96" fill="none" stroke="#3E2723" strokeWidth="2" strokeLinecap="round" />
          )}

          {/* WHISKERS */}
          <g stroke="#E65100" strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
            <line x1="45" y1="86" x2="25" y2="82" />
            <line x1="43" y1="92" x2="22" y2="94" />
            <line x1="155" y1="86" x2="175" y2="82" />
            <line x1="157" y1="92" x2="178" y2="94" />
          </g>
        </g>
      </svg>
      <div className="text-center font-bold text-amber-700 bg-white/90 backdrop-blur-md px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-md text-xs sm:text-sm border border-amber-200 inline-block left-1/2 transform -translate-x-1/2 relative -mt-3 whitespace-nowrap z-10">
        Kunjii 🐾
      </div>
    </div>
  );
};
