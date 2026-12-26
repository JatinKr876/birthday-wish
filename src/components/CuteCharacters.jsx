import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cute illustrated Teddy Bear with party hat — supports variants:
 * 'peeking' | 'sleeping' | 'wishing' | 'celebrating'
 */
export function TeddyBear({ variant = 'celebrating', className = 'w-32 h-32' }) {
  const isSleeping = variant === 'sleeping';
  const isWishing = variant === 'wishing';
  const isCelebrating = variant === 'celebrating';

  return (
    <motion.svg
      viewBox="0 0 180 180"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={
        isSleeping
          ? { y: [0, 3, 0] }
          : { y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }
      }
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <radialGradient id="teddyFur" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F6C99E" />
          <stop offset="65%" stopColor="#E3A572" />
          <stop offset="100%" stopColor="#C98352" />
        </radialGradient>
        <radialGradient id="teddyBelly" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFF4E6" />
          <stop offset="100%" stopColor="#F7D9BC" />
        </radialGradient>
        <linearGradient id="partyHat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF8FB1" />
          <stop offset="50%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#FCD34D" />
        </linearGradient>
      </defs>

      {/* Shadow */}
      <ellipse cx="90" cy="164" rx="44" ry="8" fill="rgba(120, 60, 80, 0.14)" />

      {/* Ears */}
      <circle cx="52" cy="52" r="18" fill="url(#teddyFur)" />
      <circle cx="52" cy="52" r="10" fill="#F9D5B8" />
      <circle cx="128" cy="52" r="18" fill="url(#teddyFur)" />
      <circle cx="128" cy="52" r="10" fill="#F9D5B8" />

      {/* Party Hat */}
      <g transform="translate(88, 12) rotate(10)">
        <path d="M0 0 L-18 32 L18 32 Z" fill="url(#partyHat)" />
        <path d="M-12 21 L12 21" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <circle cx="0" cy="-2" r="5.5" fill="#FDE047" />
      </g>

      {/* Body */}
      <ellipse cx="90" cy="126" rx="38" ry="35" fill="url(#teddyFur)" />
      <ellipse cx="90" cy="128" rx="24" ry="24" fill="url(#teddyBelly)" />

      {/* Arms */}
      {isWishing ? (
        <>
          <ellipse cx="64" cy="112" rx="13" ry="18" transform="rotate(28 64 112)" fill="url(#teddyFur)" />
          <ellipse cx="116" cy="112" rx="13" ry="18" transform="rotate(-28 116 112)" fill="url(#teddyFur)" />
        </>
      ) : isCelebrating ? (
        <>
          <motion.ellipse
            cx="48"
            cy="106"
            rx="13"
            ry="20"
            transform="rotate(42 48 106)"
            fill="url(#teddyFur)"
            animate={{ rotate: [38, 52, 38] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.ellipse
            cx="132"
            cy="106"
            rx="13"
            ry="20"
            transform="rotate(-42 132 106)"
            fill="url(#teddyFur)"
            animate={{ rotate: [-38, -52, -38] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      ) : (
        <>
          <ellipse cx="52" cy="124" rx="12" ry="18" transform="rotate(18 52 124)" fill="url(#teddyFur)" />
          <ellipse cx="128" cy="124" rx="12" ry="18" transform="rotate(-18 128 124)" fill="url(#teddyFur)" />
        </>
      )}

      {/* Feet */}
      <ellipse cx="64" cy="154" rx="15" ry="11" fill="url(#teddyFur)" />
      <ellipse cx="64" cy="154" rx="8" ry="6" fill="#F9D5B8" />
      <ellipse cx="116" cy="154" rx="15" ry="11" fill="url(#teddyFur)" />
      <ellipse cx="116" cy="154" rx="8" ry="6" fill="#F9D5B8" />

      {/* Head */}
      <circle cx="90" cy="76" r="38" fill="url(#teddyFur)" />

      {/* Muzzle */}
      <ellipse cx="90" cy="86" rx="18" ry="14" fill="#FFF3E4" />
      <ellipse cx="90" cy="80" rx="6.5" ry="4.5" fill="#6D3B2E" />
      <path
        d="M84 87 Q90 93 96 87"
        stroke="#6D3B2E"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Rosy Cheeks */}
      <ellipse cx="64" cy="84" rx="7" ry="4.5" fill="#FB7185" opacity="0.45" />
      <ellipse cx="116" cy="84" rx="7" ry="4.5" fill="#FB7185" opacity="0.45" />

      {/* Eyes */}
      {isSleeping || isWishing ? (
        <>
          <path d="M68 70 Q74 75 80 70" stroke="#4A251D" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M100 70 Q106 75 112 70" stroke="#4A251D" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="74" cy="70" r="4.8" fill="#3B1F19" />
          <circle cx="72.4" cy="68.3" r="1.7" fill="#FFFFFF" />
          <circle cx="106" cy="70" r="4.8" fill="#3B1F19" />
          <circle cx="104.4" cy="68.3" r="1.7" fill="#FFFFFF" />
        </>
      )}
    </motion.svg>
  );
}

/**
 * Cute Pastel Bunny for Envelope & Scrapbook
 */
export function PastelBunny({ className = 'w-24 h-24' }) {
  return (
    <motion.svg
      viewBox="0 0 140 140"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ y: [0, -5, 0], rotate: [1, -1.5, 1] }}
      transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <radialGradient id="bunnyFur" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFDFB" />
          <stop offset="100%" stopColor="#F4E6DF" />
        </radialGradient>
      </defs>
      {/* Ears */}
      <ellipse cx="52" cy="36" rx="11" ry="26" transform="rotate(-10 52 36)" fill="url(#bunnyFur)" />
      <ellipse cx="52" cy="38" rx="5.5" ry="16" transform="rotate(-10 52 38)" fill="#FBCFE8" />
      <ellipse cx="88" cy="36" rx="11" ry="26" transform="rotate(10 88 36)" fill="url(#bunnyFur)" />
      <ellipse cx="88" cy="38" rx="5.5" ry="16" transform="rotate(10 88 38)" fill="#FBCFE8" />

      {/* Body & Head */}
      <ellipse cx="70" cy="108" rx="28" ry="24" fill="url(#bunnyFur)" />
      <circle cx="70" cy="72" r="30" fill="url(#bunnyFur)" />

      {/* Cheeks */}
      <ellipse cx="50" cy="78" rx="6" ry="3.8" fill="#F472B6" opacity="0.4" />
      <ellipse cx="90" cy="78" rx="6" ry="3.8" fill="#F472B6" opacity="0.4" />

      {/* Eyes & Nose */}
      <circle cx="58" cy="69" r="3.8" fill="#3B2528" />
      <circle cx="56.8" cy="67.7" r="1.3" fill="#FFF" />
      <circle cx="82" cy="69" r="3.8" fill="#3B2528" />
      <circle cx="80.8" cy="67.7" r="1.3" fill="#FFF" />
      <ellipse cx="70" cy="75" rx="4" ry="2.8" fill="#F472B6" />
      <path d="M66 80 Q70 84 74 80" stroke="#785159" strokeWidth="2" strokeLinecap="round" fill="none" />
    </motion.svg>
  );
}
