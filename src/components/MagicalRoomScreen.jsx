import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { TeddyBear } from './CuteCharacters';
import { soundEngine } from '../utils/soundEngine';

const BALLOONS = [
  { color: '#FDA4AF', x: '8%', delay: 0.1, size: 'w-12 h-16' },
  { color: '#D8B4FE', x: '20%', delay: 0.35, size: 'w-11 h-14' },
  { color: '#FDE047', x: '78%', delay: 0.25, size: 'w-12 h-16' },
  { color: '#93C5FD', x: '88%', delay: 0.45, size: 'w-10 h-14' },
];

export default function MagicalRoomScreen({
  recipientName,
  birthdayBadge,
  lightsOn,
  onTurnOnLights,
  onNext,
}) {
  const [showRoomBurst, setShowRoomBurst] = useState(false);

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 23 + 7) % 96}%`,
        top: `${(i * 19 + 5) % 90}%`,
        size: (i % 3) + 1.5,
        delay: (i % 7) * 0.4,
      })),
    []
  );

  const handleTurnOn = () => {
    soundEngine.playLightSwitch();
    soundEngine.startMusic();
    setShowRoomBurst(true);
    onTurnOnLights();

    setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 90,
        origin: { y: 0.55 },
        colors: ['#F472B6', '#FCD34D', '#C084FC', '#60A5FA', '#FB7185'],
      });
    }, 350);
  };

  return (
    <div
      className={`relative min-h-screen w-full overflow-hidden transition-colors duration-1000 flex flex-col items-center justify-center px-5 pt-20 pb-12 text-center ${
        lightsOn
          ? 'pastel-room-stripes text-rose-950'
          : 'bg-gradient-to-b from-[#130c24] via-[#1f133b] to-[#2c194d] text-purple-50'
      }`}
    >
      <AnimatePresence>
        {!lightsOn && (
          <motion.div
            key="dark-room"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 flex flex-col items-center justify-center max-w-lg mx-auto"
          >
            <div className="fixed inset-0 pointer-events-none">
              {stars.map((star) => (
                <motion.span
                  key={star.id}
                  style={{
                    left: star.left,
                    top: star.top,
                    width: star.size,
                    height: star.size,
                  }}
                  className="absolute rounded-full bg-amber-100"
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
                  transition={{
                    duration: 2.6,
                    delay: star.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-handwritten text-3xl sm:text-4xl text-amber-200 mb-3"
            >
              Shhhh...
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="font-serif-display text-3xl sm:text-5xl font-semibold text-white leading-snug"
            >
              The room is waiting for you.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-3 text-sm sm:text-base text-purple-200/80"
            >
              Someone left the lights off on purpose.
            </motion.p>

            <motion.button
              type="button"
              onClick={handleTurnOn}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.65 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-shimmer mt-9 cursor-pointer rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-400 px-8 py-4 text-slate-900 font-bold text-base sm:text-lg shadow-[0_0_35px_rgba(251,191,36,0.55)] hover:shadow-[0_0_45px_rgba(251,191,36,0.75)] transition-all"
            >
              Turn On The Lights ✨
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-10"
            >
              <TeddyBear variant="sleeping" className="w-28 h-28 mx-auto opacity-85" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {lightsOn && (
        <>
          {showRoomBurst && (
            <motion.div
              initial={{ opacity: 0.95, scale: 0.4 }}
              animate={{ opacity: 0, scale: 2.5 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(254,240,138,0.85),transparent_65%)] z-0"
            />
          )}

          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none fixed top-14 left-0 right-0 z-10 flex justify-around px-2"
          >
            {Array.from({ length: 12 }).map((_, idx) => (
              <motion.div
                key={idx}
                animate={{ opacity: [0.65, 1, 0.65], scale: [0.95, 1.15, 0.95] }}
                transition={{
                  duration: 1.8,
                  delay: idx * 0.15,
                  repeat: Infinity,
                }}
                className="flex flex-col items-center"
              >
                <div className="w-px h-4 bg-amber-300/70" />
                <div className="w-3 h-3 rounded-full bg-amber-300 shadow-[0_0_12px_#FCD34D]" />
              </motion.div>
            ))}
          </motion.div>

          {BALLOONS.map((b, i) => (
            <motion.div
              key={i}
              style={{ left: b.x }}
              initial={{ y: 260, opacity: 0 }}
              animate={{
                y: [0, -14, 0],
                opacity: 0.92,
                rotate: [-3, 3, -3],
              }}
              transition={{
                y: { duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 0.8, delay: b.delay },
                rotate: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute bottom-14 sm:bottom-20 z-10 hidden xs:block sm:block"
            >
              <div
                style={{ backgroundColor: b.color }}
                className={`${b.size} rounded-full shadow-md relative`}
              >
                <div className="absolute top-2 left-2.5 w-2.5 h-4 rounded-full bg-white/45 rotate-[-20deg]" />
                <div className="absolute -bottom-8 left-1/2 w-px h-8 bg-rose-300/70" />
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-20 max-w-xl mx-auto flex flex-col items-center"
          >
            <span className="font-handwritten text-2xl sm:text-3xl text-rose-500 mb-1">
              Look who&apos;s having a birthday...
            </span>

            <h1 className="font-serif-display text-4xl sm:text-6xl font-bold text-rose-950 leading-tight">
              Happy Birthday,
              <span className="block italic text-rose-500 mt-1">
                {recipientName}! ✨
              </span>
            </h1>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs sm:text-sm font-semibold text-rose-700 border border-pink-200 shadow-sm">
              <span>🎀</span>
              <span>{birthdayBadge}</span>
            </div>

            <div className="my-6">
              <TeddyBear variant="celebrating" className="w-36 h-36 sm:w-44 sm:h-44 mx-auto" />
            </div>

            <p className="text-sm sm:text-base text-rose-900/80 max-w-md mb-6 font-medium">
              Before we cut the cake, your favourite Bhai has a tiny, super-scientific
              quiz for you! Ready? 😂
            </p>

            <motion.button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNext();
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-shimmer cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 px-8 py-4 text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_-6px_rgba(236,72,153,0.5)]"
            >
              There&apos;s More — Let&apos;s Play! 🎮✨
            </motion.button>
          </motion.div>
        </>
      )}
    </div>
  );
}
