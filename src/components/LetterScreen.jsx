import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function LetterScreen({
  paragraphs,
  highlight,
  closing,
  signOff,
  onNext,
}) {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative w-full max-w-2xl rounded-3xl bg-gradient-to-br from-[#FFFDF9] via-[#FFF8FA] to-[#FDF4FF] p-2 sm:p-3 shadow-[0_25px_70px_-15px_rgba(190,24,93,0.24)] border border-pink-200/80"
      >
        <div className="letter-paper relative rounded-2xl px-6 sm:px-11 py-9 sm:py-12 border border-rose-200/60">
          <span className="absolute -top-4 -left-3 text-3xl rotate-[-12deg] select-none">
            🌸
          </span>
          <span className="absolute -top-4 -right-3 text-3xl rotate-12 select-none">
            🎀
          </span>
          <span className="absolute -bottom-4 -left-3 text-3xl rotate-12 select-none">
            🦋
          </span>
          <span className="absolute -bottom-4 -right-3 text-3xl -rotate-12 select-none">
            🌷
          </span>

          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-rose-200/80">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3.5 py-1 text-xs font-semibold text-rose-600 border border-pink-200">
              <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              <span>From Jatin&apos;s Heart</span>
            </span>
            <span className="font-handwritten text-xl sm:text-2xl text-rose-400">
              For the Best Didi Ever 💌
            </span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-rose-950 mb-4 leading-snug">
            Dear <span className="italic text-rose-500">Jyoti Didi</span> ❤️
          </h2>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80">
              Coaching Days 😂
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-pink-50 text-rose-700 border border-pink-200/80">
              Home Treats 😋🍕🍫
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200/80">
              Unlimited Drama 😈
            </span>
          </div>

          <div className="space-y-5 text-rose-950/90 font-editorial text-lg sm:text-[20px] leading-relaxed">
            {paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + idx * 0.08 }}
                className={
                  idx === 0
                    ? 'font-semibold text-rose-900 bg-rose-50/75 rounded-xl px-4 py-3 border-l-4 border-rose-400'
                    : ''
                }
              >
                {para}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            className="my-7 rounded-2xl bg-gradient-to-r from-rose-100 via-pink-100 to-amber-100 border border-rose-200 px-5 py-4 text-center shadow-sm"
          >
            <div className="flex items-center justify-center gap-1.5 text-rose-500 mb-1">
              <Sparkles className="w-4 h-4" />
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="font-serif-display text-xl sm:text-2xl font-bold text-rose-700 tracking-wide">
              {highlight}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="text-rose-950/90 font-editorial text-lg sm:text-[20px] leading-relaxed"
          >
            {closing}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-8 pt-6 border-t border-rose-200/70 text-right space-y-1"
          >
            <p className="font-serif-display font-bold text-rose-800 text-base sm:text-lg">
              {signOff[0]}
            </p>
            <p className="font-handwritten text-xl sm:text-2xl text-rose-700">
              {signOff[1]}
            </p>
            <p className="font-serif-display text-2xl sm:text-3xl font-bold text-rose-600 pt-1">
              {signOff[2]}
            </p>
          </motion.div>
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          onNext();
        }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.95 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="btn-shimmer mt-9 cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 px-8 py-4 text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_-6px_rgba(244,63,94,0.5)]"
      >
        One Last Thing 💗
      </motion.button>
    </div>
  );
}
