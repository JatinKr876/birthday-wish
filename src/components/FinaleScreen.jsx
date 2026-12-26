import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw } from 'lucide-react';
import { TeddyBear } from './CuteCharacters';
import { soundEngine } from '../utils/soundEngine';

export default function FinaleScreen({ onReplay }) {
  useEffect(() => {
    soundEngine.playCelebration();
    const duration = 2600;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors: ['#F472B6', '#FCD34D', '#C084FC', '#FB7185'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors: ['#F472B6', '#FCD34D', '#C084FC', '#FB7185'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="relative z-10 min-h-screen w-full bg-gradient-to-b from-pink-100 via-rose-100 to-purple-100 flex flex-col items-center justify-center px-5 pt-22 pb-14 text-center overflow-hidden">
      {/* Animated Teddy Holding Balloons */}
      <div className="relative flex items-center justify-center mb-4">
        {/* Floating Balloon Left */}
        <motion.div
          animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-10 -top-6 w-12 h-15 rounded-full bg-gradient-to-br from-rose-300 to-pink-500 shadow-md"
        >
          <div className="absolute top-2 left-2.5 w-2.5 h-4 rounded-full bg-white/40 rotate-[-20deg]" />
          <div className="absolute -bottom-10 left-1/2 w-px h-10 bg-rose-400/70 rotate-[18deg]" />
        </motion.div>

        {/* Floating Balloon Right */}
        <motion.div
          animate={{ y: [5, -7, 5], rotate: [4, -4, 4] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-10 -top-4 w-11 h-14 rounded-full bg-gradient-to-br from-purple-300 to-fuchsia-400 shadow-md"
        >
          <div className="absolute top-2 left-2.5 w-2.5 h-4 rounded-full bg-white/40 rotate-[-20deg]" />
          <div className="absolute -bottom-10 left-1/2 w-px h-10 bg-purple-400/70 rotate-[-18deg]" />
        </motion.div>

        <TeddyBear variant="celebrating" className="w-44 h-44 sm:w-52 sm:h-52 relative z-10" />
      </div>

      {/* Grand Final Heading */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="font-serif-display text-4xl sm:text-6xl font-bold text-rose-950 tracking-tight leading-tight"
      >
        HAPPY BIRTHDAY
        <span className="block italic text-rose-500 mt-1">
          JYOTI DIDI! 🎂
        </span>
      </motion.h1>

      {/* Heartfelt Closing Messages */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="mt-5 max-w-lg space-y-3 text-rose-900/85 text-sm sm:text-base font-medium leading-relaxed"
      >
        <p>
          May this year bring you countless little reasons to smile, beautiful
          memories to cherish and dreams that turn into reality.
        </p>
        <p className="font-semibold text-rose-700">
          You&apos;re not just a Didi, you&apos;re a beautiful part of everyone&apos;s
          happiness.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mt-6 font-handwritten text-3xl text-rose-600"
      >
        <p>Lots of love, always!</p>
        <p>— Jatin ❤️</p>
      </motion.div>

      {/* Replay Button */}
      <motion.button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          onReplay();
        }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 inline-flex items-center gap-2 cursor-pointer rounded-full bg-white/90 hover:bg-white text-rose-600 font-semibold text-sm sm:text-base px-7 py-3.5 shadow-lg border border-pink-200 transition-all"
      >
        <RotateCcw className="w-4 h-4" />
        <span>Replay Your Surprise ↻</span>
      </motion.button>

      {/* Small Happy New Year Note at the Bottom */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.95, duration: 0.6 }}
        className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white/70 backdrop-blur-xs border border-pink-200/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-rose-700/90 shadow-2xs"
      >
        <span>✨</span>
        <span>Happy New Year 2027, Didi!</span>
        <span>🎆</span>
      </motion.p>
    </div>
  );
}
