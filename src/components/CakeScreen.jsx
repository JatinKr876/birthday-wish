import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/soundEngine';

export default function CakeScreen({ onNext }) {
  const [isCut, setIsCut] = useState(false);
  const [swipeProgress, setSwipeProgress] = useState(0); // 0 to 1
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(null);
  const containerRef = useRef(null);

  const triggerCut = () => {
    if (isCut) return;
    setIsCut(true);
    setIsDragging(false);
    setSwipeProgress(1);
    soundEngine.playCelebration();

    confetti({
      particleCount: 110,
      spread: 110,
      origin: { y: 0.58 },
      colors: ['#F472B6', '#C084FC', '#FCD34D', '#60A5FA', '#FB7185'],
    });
  };

  const handlePointerDown = (e) => {
    if (isCut) return;
    setIsDragging(true);
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || isCut || startXRef.current === null) return;
    const width = containerRef.current?.offsetWidth || 280;
    const deltaX = Math.max(0, e.clientX - startXRef.current);
    const ratio = Math.min(1, deltaX / (width * 0.52));
    setSwipeProgress(ratio);

    if (ratio >= 0.9) {
      triggerCut();
    }
  };

  const handlePointerUp = () => {
    if (!isCut) {
      setIsDragging(false);
      setSwipeProgress(0);
      startXRef.current = null;
    }
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 pt-22 pb-12 text-center select-none">
      <motion.span
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-handwritten text-2xl sm:text-3xl text-rose-500 mb-1"
      >
        Cake time 🎂
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif-display text-3xl sm:text-5xl font-bold text-rose-950"
      >
        {isCut ? 'You Did It! 🎉' : 'Make the First Cut ✨'}
      </motion.h2>

      <p className="mt-2 text-sm sm:text-base text-rose-800/80 font-medium">
        {isCut
          ? 'The first slice is always the sweetest one.'
          : 'Swipe across the cake from left to right.'}
      </p>

      {/* Interactive Swipe Cake Container */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mt-8 mb-6 w-72 sm:w-84 h-72 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing"
      >
        {/* Left-to-Right Swipe Guide Line (before cut) */}
        {!isCut && (
          <div className="absolute inset-x-3 top-[55%] z-30 pointer-events-none flex items-center">
            <div className="w-full h-0.5 border-t-2 border-dashed border-rose-500/75 relative">
              {/* Glowing Swipe Trail */}
              <div
                style={{ width: `${swipeProgress * 100}%` }}
                className="absolute -top-0.5 left-0 h-1 bg-gradient-to-r from-pink-400 via-rose-500 to-amber-300 rounded-full shadow-[0_0_10px_#F43F5E]"
              />
              {/* Knife Handle */}
              <motion.div
                style={{ left: `${swipeProgress * 92}%` }}
                animate={!isDragging ? { x: [0, 14, 0] } : { x: 0 }}
                transition={
                  !isDragging
                    ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0 }
                }
                className="absolute -top-4.5 -translate-x-1/2 w-9 h-9 rounded-full bg-white shadow-lg border-2 border-rose-400 flex items-center justify-center text-base"
              >
                🔪
              </motion.div>
            </div>
          </div>
        )}

        {/* BEFORE CUT: One Seamless Whole Cake (NOT divided) */}
        {!isCut ? (
          <motion.svg
            viewBox="0 0 280 240"
            className="w-72 sm:w-80 h-60 z-20 drop-shadow-[0_14px_24px_rgba(190,24,93,0.16)]"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Unified Plate */}
            <ellipse cx="140" cy="222" rx="126" ry="11" fill="#FDE68A" />
            <rect x="20" y="216" width="240" height="8" rx="4" fill="#FCD34D" />

            {/* Bottom Tier (Continuous Pink) */}
            <rect x="26" y="158" width="228" height="60" rx="12" fill="#FBCFE8" />
            <path
              d="M26 158 H254 V174 Q238 185 222 174 Q204 185 186 174 Q168 185 150 174 Q132 185 114 174 Q96 185 78 174 Q60 185 42 174 Q32 181 26 174 Z"
              fill="#F472B6"
            />
            {/* Decorative Pearls */}
            <circle cx="52" cy="196" r="3" fill="#FFF" opacity="0.7" />
            <circle cx="96" cy="202" r="3" fill="#FDE047" opacity="0.85" />
            <circle cx="140" cy="194" r="3.5" fill="#FFF" opacity="0.8" />
            <circle cx="184" cy="202" r="3" fill="#FDE047" opacity="0.85" />
            <circle cx="228" cy="196" r="3" fill="#FFF" opacity="0.7" />

            {/* Middle Tier (Continuous Lavender) */}
            <rect x="48" y="106" width="184" height="54" rx="11" fill="#E9D5FF" />
            <path
              d="M48 106 H232 V120 Q216 130 200 120 Q182 130 164 120 Q146 130 128 120 Q110 130 92 120 Q74 130 58 120 Q52 125 48 120 Z"
              fill="#C084FC"
            />
            <circle cx="80" cy="142" r="2.8" fill="#FFF" opacity="0.75" />
            <circle cx="140" cy="140" r="3.2" fill="#F9A8D4" opacity="0.9" />
            <circle cx="200" cy="142" r="2.8" fill="#FFF" opacity="0.75" />

            {/* Top Tier (Continuous Cream/Gold) */}
            <rect x="74" y="60" width="132" height="48" rx="10" fill="#FEF3C7" />
            <path
              d="M74 60 H206 V73 Q190 82 174 72 Q156 82 140 72 Q122 82 104 72 Q88 82 74 73 Z"
              fill="#FBBF24"
            />

            {/* 4 Candles with Flickering Flames */}
            <rect x="92" y="33" width="8" height="27" rx="3" fill="#FB7185" />
            <motion.ellipse
              cx="96"
              cy="24"
              rx="4.5"
              ry="7.5"
              fill="#FDE047"
              animate={{ scale: [1, 1.2, 0.95, 1.15, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            />

            <rect x="120" y="29" width="8" height="31" rx="3" fill="#A855F7" />
            <motion.ellipse
              cx="124"
              cy="20"
              rx="4.5"
              ry="7.5"
              fill="#FBBF24"
              animate={{ scale: [1, 1.18, 0.92, 1.2, 1] }}
              transition={{ duration: 0.8, delay: 0.2, repeat: Infinity }}
            />

            <rect x="152" y="30" width="8" height="30" rx="3" fill="#60A5FA" />
            <motion.ellipse
              cx="156"
              cy="21"
              rx="4.5"
              ry="7.5"
              fill="#FDE047"
              animate={{ scale: [1, 1.22, 0.94, 1.16, 1] }}
              transition={{ duration: 0.85, delay: 0.35, repeat: Infinity }}
            />

            <rect x="180" y="34" width="8" height="26" rx="3" fill="#F472B6" />
            <motion.ellipse
              cx="184"
              cy="25"
              rx="4.5"
              ry="7.5"
              fill="#FBBF24"
              animate={{ scale: [1, 1.15, 0.96, 1.2, 1] }}
              transition={{ duration: 0.95, delay: 0.1, repeat: Infinity }}
            />
          </motion.svg>
        ) : (
          /* AFTER CUT: Cake Divides Into Two Halves Revealing Rainbow Inside */
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scaleY: 0.5 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.45 }}
                className="absolute z-10 w-12 h-40 bottom-10 rounded-sm overflow-hidden shadow-inner flex flex-col"
              >
                <div className="flex-1 bg-rose-300" />
                <div className="flex-1 bg-amber-200" />
                <div className="flex-1 bg-purple-300" />
                <div className="flex-1 bg-pink-300" />
                <div className="flex-1 bg-sky-200" />
              </motion.div>
            </AnimatePresence>

            {/* Left Half */}
            <motion.svg
              viewBox="0 0 140 240"
              className="w-36 sm:w-40 h-60 z-20"
              initial={{ x: 0, rotate: 0 }}
              animate={{ x: -18, rotate: -2.5 }}
              transition={{ type: 'spring', bounce: 0.45 }}
            >
              <path d="M10 218 L140 218 L140 228 L25 228 Z" fill="#FDE68A" />
              <rect x="24" y="160" width="116" height="58" rx="10" fill="#FBCFE8" />
              <path d="M24 160 H140 V176 Q125 186 112 175 Q98 186 84 175 Q68 186 52 175 Q38 186 24 176 Z" fill="#F472B6" />
              <rect x="42" y="108" width="98" height="52" rx="10" fill="#E9D5FF" />
              <path d="M42 108 H140 V122 Q126 131 112 121 Q96 131 82 121 Q66 131 42 122 Z" fill="#C084FC" />
              <rect x="62" y="62" width="78" height="46" rx="10" fill="#FEF3C7" />
              <path d="M62 62 H140 V74 Q124 82 110 73 Q92 82 62 74 Z" fill="#FBBF24" />
              <rect x="86" y="34" width="8" height="28" rx="3" fill="#FB7185" />
              <motion.ellipse
                cx="90"
                cy="25"
                rx="6"
                ry="10"
                fill="#FDE047"
                animate={{ scale: [1, 1.2, 0.95, 1.15, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              />
              <rect x="114" y="30" width="8" height="32" rx="3" fill="#A855F7" />
              <motion.ellipse
                cx="118"
                cy="21"
                rx="6"
                ry="10"
                fill="#FBBF24"
                animate={{ scale: [1, 1.18, 0.92, 1.2, 1] }}
                transition={{ duration: 0.8, delay: 0.2, repeat: Infinity }}
              />
            </motion.svg>

            {/* Right Half */}
            <motion.svg
              viewBox="0 0 140 240"
              className="w-36 sm:w-40 h-60 z-20"
              initial={{ x: 0, rotate: 0 }}
              animate={{ x: 18, rotate: 2.5 }}
              transition={{ type: 'spring', bounce: 0.45 }}
            >
              <path d="M0 218 L130 218 L115 228 L0 228 Z" fill="#FDE68A" />
              <rect x="0" y="160" width="116" height="58" rx="10" fill="#FBCFE8" />
              <path d="M0 160 H116 V176 Q102 186 88 175 Q72 186 56 175 Q40 186 24 175 Q12 186 0 176 Z" fill="#F472B6" />
              <rect x="0" y="108" width="98" height="52" rx="10" fill="#E9D5FF" />
              <path d="M0 108 H98 V122 Q82 131 66 121 Q48 131 32 121 Q16 131 0 122 Z" fill="#C084FC" />
              <rect x="0" y="62" width="78" height="46" rx="10" fill="#FEF3C7" />
              <path d="M0 62 H78 V74 Q60 82 44 73 Q24 82 0 74 Z" fill="#FBBF24" />
              <rect x="24" y="32" width="8" height="30" rx="3" fill="#60A5FA" />
              <motion.ellipse
                cx="28"
                cy="23"
                rx="6"
                ry="10"
                fill="#FDE047"
                animate={{ scale: [1, 1.22, 0.94, 1.16, 1] }}
                transition={{ duration: 0.85, delay: 0.35, repeat: Infinity }}
              />
              <rect x="48" y="36" width="8" height="26" rx="3" fill="#F472B6" />
              <motion.ellipse
                cx="52"
                cy="27"
                rx="6"
                ry="10"
                fill="#FBBF24"
                animate={{ scale: [1, 1.15, 0.96, 1.2, 1] }}
                transition={{ duration: 0.95, delay: 0.1, repeat: Infinity }}
              />
            </motion.svg>
          </div>
        )}
      </div>

      {/* Action / Next Button */}
      {isCut ? (
        <motion.button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNext();
          }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-shimmer cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-8 py-4 text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_-6px_rgba(244,63,94,0.5)]"
        >
          Make a Wish 💗
        </motion.button>
      ) : (
        <button
          type="button"
          onClick={triggerCut}
          className="text-xs text-rose-500/85 underline underline-offset-4 hover:text-rose-700 cursor-pointer mt-2"
        >
          (Or tap here to cut the cake)
        </button>
      )}
    </div>
  );
}
