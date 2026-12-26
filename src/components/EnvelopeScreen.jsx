import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { TeddyBear, PastelBunny } from './CuteCharacters';
import { soundEngine } from '../utils/soundEngine';

export default function EnvelopeScreen({ recipientName, senderName, onNext }) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    if (isOpened) return;
    setIsOpened(true);
    soundEngine.playSparkle();

    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F472B6', '#C084FC', '#FCD34D', '#FB7185', '#FBCFE8'],
    });

    setTimeout(() => {
      onNext();
    }, 2200);
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 pt-20 pb-10 text-center">
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-handwritten text-2xl sm:text-3xl text-rose-400 mb-1"
      >
        a little something ✨
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-rose-950 leading-tight max-w-xl"
      >
        A Little Something{' '}
        <span className="italic text-rose-500 font-medium">for You...</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-3 text-sm sm:text-base text-rose-800/75 max-w-md font-medium"
      >
        Someone has prepared a special surprise for the most wonderful Didi.
      </motion.p>

      <div className="relative mt-10 mb-8 flex items-center justify-center w-full max-w-sm h-64">
        <AnimatePresence>
          {isOpened && (
            <>
              <motion.div
                initial={{ opacity: 0, x: 25, y: 20, scale: 0.7 }}
                animate={{ opacity: 1, x: -125, y: 10, scale: 1 }}
                transition={{ duration: 0.7, type: 'spring', bounce: 0.45 }}
                className="absolute z-20 hidden xs:block sm:block"
              >
                <TeddyBear variant="peeking" className="w-28 h-28 drop-shadow-md" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20, y: 20, scale: 0.7 }}
                animate={{ opacity: 1, x: 125, y: 16, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.12, type: 'spring', bounce: 0.45 }}
                className="absolute z-20 hidden xs:block sm:block"
              >
                <PastelBunny className="w-24 h-24 drop-shadow-md" />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          whileHover={!isOpened ? { y: -4, scale: 1.02 } : {}}
          onClick={handleOpen}
          className="relative w-72 sm:w-80 h-48 cursor-pointer select-none"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#F7E6D4] to-[#EBD2BA] shadow-[0_22px_45px_-12px_rgba(165,86,112,0.28)] border border-amber-200/70" />

          <motion.div
            initial={{ y: 10, opacity: 0.9 }}
            animate={
              isOpened
                ? { y: -88, opacity: 1, scale: 1.04 }
                : { y: 6, opacity: 0.95, scale: 0.96 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-4 right-4 top-3 h-40 rounded-xl bg-gradient-to-b from-white to-rose-50 border border-pink-200 shadow-md flex flex-col items-center justify-center px-4 z-10"
          >
            <div className="flex gap-1.5 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-pink-300" />
              <span className="w-2 h-2 rounded-full bg-purple-300" />
              <span className="w-2 h-2 rounded-full bg-amber-300" />
            </div>
            <span className="font-handwritten text-xl text-rose-400">for</span>
            <span className="font-serif-display text-2xl sm:text-3xl font-bold text-rose-600 italic">
              {recipientName}
            </span>
            <span className="text-[11px] text-rose-400 mt-1 font-medium">
              with love from {senderName} ❤️
            </span>
          </motion.div>

          <svg
            viewBox="0 0 320 192"
            className="absolute inset-0 w-full h-full z-20 pointer-events-none rounded-2xl overflow-hidden"
          >
            <defs>
              <linearGradient id="envFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDF4EB" />
                <stop offset="100%" stopColor="#F1DBC5" />
              </linearGradient>
              <linearGradient id="ribbonLav" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D8B4FE" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <polygon points="0,0 160,105 0,192" fill="#F5E3D1" />
            <polygon points="320,0 160,105 320,192" fill="#EED7C1" />
            <polygon points="0,192 160,90 320,192" fill="url(#envFront)" />
            <circle cx="34" cy="158" r="5" fill="#F9A8D4" opacity="0.6" />
            <circle cx="44" cy="166" r="4" fill="#DDD6FE" opacity="0.7" />
            <circle cx="286" cy="158" r="5" fill="#F9A8D4" opacity="0.6" />
            <circle cx="276" cy="166" r="4" fill="#FDE68A" opacity="0.8" />
            <path d="M160 112 C136 92, 114 114, 144 126 Z" fill="url(#ribbonLav)" opacity="0.85" />
            <path d="M160 112 C184 92, 206 114, 176 126 Z" fill="url(#ribbonLav)" opacity="0.85" />
            <path d="M156 120 L138 152 L148 150 L160 124 Z" fill="#C084FC" opacity="0.85" />
            <path d="M164 120 L182 152 L172 150 L160 124 Z" fill="#A855F7" opacity="0.85" />
          </svg>

          <motion.div
            initial={false}
            animate={isOpened ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 30 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            className="absolute top-0 left-0 right-0 h-28 pointer-events-none"
          >
            <svg viewBox="0 0 320 112" className="w-full h-full drop-shadow-sm">
              <polygon points="0,0 320,0 160,104" fill="#F9EBDD" />
            </svg>
          </motion.div>

          <motion.div
            animate={
              isOpened
                ? { scale: 0, opacity: 0 }
                : { scale: [1, 1.07, 1], opacity: 1 }
            }
            transition={
              isOpened
                ? { duration: 0.3 }
                : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 shadow-lg flex items-center justify-center border-2 border-pink-200"
          >
            <span className="text-white text-xl leading-none">❤️</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={handleOpen}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        disabled={isOpened}
        className="btn-shimmer cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-8 py-4 text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_-6px_rgba(244,63,94,0.55)] hover:shadow-[0_16px_36px_-6px_rgba(244,63,94,0.65)] transition-all disabled:opacity-80"
      >
        {isOpened ? 'Opening Your Surprise... ✨' : 'Open Your Surprise 💗'}
      </motion.button>
    </div>
  );
}
