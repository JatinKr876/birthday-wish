import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const STEP_LABELS = [
  'Surprise',
  'Lights On',
  'Celebration',
  'Fun Quiz',
  'Cake Cut',
  'Make a Wish',
  'Memories',
  'Movie',
  'Letter',
  'Finale',
];

export default function TopBar({
  currentStep,
  totalSteps,
  musicStarted,
  isMuted,
  onToggleMute,
  dark = false,
}) {
  const progress = Math.round(((currentStep + 1) / totalSteps) * 100);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3 sm:px-6">
      <div
        className={`mx-auto max-w-3xl rounded-2xl px-4 py-2.5 backdrop-blur-md transition-colors duration-500 flex items-center justify-between gap-3 shadow-sm ${
          dark
            ? 'bg-slate-900/55 border border-purple-300/20 text-purple-100'
            : 'bg-white/75 border border-pink-200/70 text-rose-950'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className={`w-4 h-4 shrink-0 ${dark ? 'text-amber-300' : 'text-rose-500'}`} />
          <span className="text-xs sm:text-sm font-semibold truncate">
            {STEP_LABELS[currentStep] || 'Birthday Story'}
          </span>
          <span
            className={`text-[11px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
              dark
                ? 'bg-purple-500/25 text-purple-200'
                : 'bg-pink-100 text-rose-700'
            }`}
          >
            {currentStep + 1} / {totalSteps}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="flex-1 max-w-[140px] sm:max-w-[200px] hidden xs:block">
          <div
            className={`h-2 rounded-full overflow-hidden ${
              dark ? 'bg-slate-700/70' : 'bg-pink-100'
            }`}
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-amber-300"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Music Mute/Play Control */}
        {musicStarted ? (
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer shrink-0 ${
              dark
                ? 'bg-amber-300/20 hover:bg-amber-300/30 text-amber-200 border border-amber-300/30'
                : 'bg-pink-50 hover:bg-pink-100 text-rose-700 border border-pink-200'
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                <span className="hidden sm:inline">Music On</span>
              </>
            )}
          </button>
        ) : (
          <span
            className={`text-[11px] font-medium shrink-0 ${
              dark ? 'text-purple-200/70' : 'text-rose-400'
            }`}
          >
            Made by Jatin ❤️
          </span>
        )}
      </div>
    </header>
  );
}
