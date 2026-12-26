import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function QuizScreen({
  questions,
  recipientName,
  senderName,
  onNext,
}) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [reactionText, setReactionText] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);

  const currentQuestion = questions[questionIndex];

  const handleSelectOption = (option) => {
    if (selectedOption) return;
    setSelectedOption(option);
    setReactionText(option.reaction);
    soundEngine.playSparkle();

    confetti({
      particleCount: 28,
      spread: 55,
      origin: { y: 0.7 },
      colors: ['#F472B6', '#C084FC', '#FCD34D'],
    });
  };

  const handleNextQuestion = () => {
    soundEngine.playClick();
    if (questionIndex < questions.length - 1) {
      setSelectedOption(null);
      setReactionText('');
      setQuestionIndex((prev) => prev + 1);
    } else {
      setShowCertificate(true);
      soundEngine.playCelebration();
      confetti({
        particleCount: 90,
        spread: 100,
        origin: { y: 0.55 },
        colors: ['#F472B6', '#FCD34D', '#A855F7', '#FB7185'],
      });
    }
  };

  if (showCertificate) {
    return (
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 pt-24 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, type: 'spring', bounce: 0.4 }}
          className="relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-[#FFFDF7] via-[#FFF6F9] to-[#FEF3C7]/40 p-7 sm:p-9 shadow-[0_25px_60px_-15px_rgba(190,24,93,0.22)] border-4 border-double border-amber-300"
        >
          <span className="absolute -top-4 -right-3 text-3xl rotate-12">🎀</span>
          <span className="absolute -bottom-4 -left-3 text-3xl -rotate-12">🌸</span>

          <motion.div
            animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-rose-400 flex items-center justify-center text-white shadow-lg mb-4"
          >
            <Award className="w-9 h-9" />
          </motion.div>

          <p className="text-xs uppercase tracking-[0.22em] font-bold text-amber-600 mb-1">
            Official Certificate of Awesomeness
          </p>

          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-rose-950">
            Congratulations {recipientName}! 🎉
          </h2>

          <p className="mt-3 text-sm sm:text-base text-rose-800/85 leading-relaxed">
            You have successfully passed the most important examination of your life!
          </p>

          <div className="my-6 rounded-2xl bg-white/90 border border-pink-200 px-5 py-4 shadow-inner">
            <p className="text-xs uppercase tracking-widest text-rose-400 font-semibold">
              Awarded Title
            </p>
            <p className="font-script text-3xl sm:text-4xl font-bold text-rose-600 mt-1">
              Best Didi Ever ❤️
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-rose-700/75 border-t border-pink-200/70 pt-4">
            <span>Certified by: {senderName} (Fav Bhai)</span>
            <span className="font-semibold text-amber-600">★ 100% Verified ★</span>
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
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-shimmer mt-8 cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 px-8 py-4 text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_-6px_rgba(244,63,94,0.5)] flex items-center gap-2"
        >
          <span>Now Time for Cake! 🎂</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-5 pt-24 pb-12">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <span className="font-handwritten text-2xl sm:text-3xl text-rose-500">
          Let&apos;s Test You! 😂
        </span>
        <p className="text-xs sm:text-sm text-rose-700/75 font-medium mt-1">
          Question {questionIndex + 1} of {questions.length}
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 40, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -40, scale: 0.97 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md rounded-3xl bg-white/85 backdrop-blur-md p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(190,24,93,0.18)] border border-pink-200/80"
        >
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-rose-950 text-center leading-snug mb-6">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedOption?.id === option.id;
              return (
                <motion.button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectOption(option)}
                  whileHover={!selectedOption ? { scale: 1.02, x: 3 } : {}}
                  whileTap={!selectedOption ? { scale: 0.98 } : {}}
                  disabled={Boolean(selectedOption)}
                  className={`w-full text-left px-5 py-3.5 rounded-2xl border font-semibold text-sm sm:text-base transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white border-rose-500 shadow-md'
                      : selectedOption
                      ? 'bg-rose-50/50 text-rose-400 border-pink-100 opacity-65'
                      : 'bg-rose-50/70 hover:bg-pink-100/80 text-rose-900 border-pink-200/80'
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {selectedOption && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', bounce: 0.4 }}
                className="mt-6 rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50 border border-amber-200 p-4 text-center shadow-sm"
              >
                <div className="flex items-center justify-center gap-1.5 text-amber-600 font-bold text-xs uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Bhai&apos;s Verdict</span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-rose-900 leading-relaxed">
                  {reactionText}
                </p>
                <motion.button
                  type="button"
                  onClick={handleNextQuestion}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-6 py-2.5 shadow-md cursor-pointer transition-colors"
                >
                  <span>
                    {questionIndex < questions.length - 1
                      ? 'Next Question'
                      : 'Claim Your Certificate 🏆'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
