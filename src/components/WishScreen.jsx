import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { TeddyBear } from './CuteCharacters';
import { soundEngine } from '../utils/soundEngine';

export default function WishScreen({ onNext }) {
  const [wishMade, setWishMade] = useState(false);

  const handleWish = () => {
    if (wishMade) return;
    setWishMade(true);
    soundEngine.playSparkle();

    confetti({
      particleCount: 65,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#FDE047', '#FCD34D', '#F472B6', '#DDD6FE'],
    });

    setTimeout(() => {
      onNext();
    }, 2000);
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 pt-20 pb-12 text-center">
      {/* Wishing Teddy + Glowing Star */}
      <div className="relative flex items-center justify-center mb-6">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-48 h-48 rounded-full bg-amber-200/45 blur-2xl"
        />
        <TeddyBear variant="wishing" className="relative z-10 w-40 h-40 sm:w-48 sm:h-48" />
        <motion.span
          animate={{ y: [-4, 4, -4], rotate: [0, 15, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-2 right-0 text-3xl z-20"
        >
          🌟
        </motion.span>
      </div>

      <motion.h2
        key={wishMade ? 'made' : 'close'}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif-display text-3xl sm:text-5xl font-bold text-rose-950 max-w-lg"
      >
        {wishMade ? 'Your wish is on its way ✨' : 'Close Your Eyes...'}
      </motion.h2>

      <motion.p
        key={wishMade ? 'sub-made' : 'sub-close'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="mt-3 text-sm sm:text-base text-rose-800/80 max-w-md font-medium"
      >
        {wishMade
          ? 'Somewhere, a tiny star just said yes.'
          : 'Make a little wish for the year ahead.'}
      </motion.p>

      <motion.button
        type="button"
        onClick={handleWish}
        disabled={wishMade}
        whileHover={!wishMade ? { scale: 1.05 } : {}}
        whileTap={!wishMade ? { scale: 0.95 } : {}}
        className="btn-shimmer mt-9 cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 px-8 py-4 text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_-6px_rgba(244,63,94,0.48)] disabled:opacity-80"
      >
        {wishMade ? 'Wish Sent to the Stars ✨' : 'I Made My Wish ✨'}
      </motion.button>
    </div>
  );
}
