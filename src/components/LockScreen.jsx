import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Clock,
  Sparkles,
  KeyRound,
  Heart,
  CalendarHeart,
  X,
} from 'lucide-react';
import { TeddyBear } from './CuteCharacters';
import { soundEngine } from '../utils/soundEngine';
import { WinterSnow, SnowDriftBottom, CardSnowDrift } from './WinterSnow';

function splitDuration(ms) {
  const safe = Math.max(0, ms);
  return {
    total: safe,
    days: Math.floor(safe / (1000 * 60 * 60 * 24)),
    hours: Math.floor((safe / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((safe / 1000 / 60) % 60),
    seconds: Math.floor((safe / 1000) % 60),
  };
}

export default function LockScreen({ onUnlock }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shake, setShake] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [showDatePopup, setShowDatePopup] = useState(false);
  const [remainingMs, setRemainingMs] = useState(0);
  const targetLocalEndRef = useRef(0);

  // Tick server-provided remaining duration smoothly every second
  useEffect(() => {
    if (!showDatePopup) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, targetLocalEndRef.current - Date.now());
      setRemainingMs(left);
    }, 1000);
    return () => clearInterval(timer);
  }, [showDatePopup]);

  // Deter right-click Inspect & DevTools shortcuts while locked
  useEffect(() => {
    const blockContextMenu = (e) => e.preventDefault();
    const blockShortcuts = (e) => {
      const key = e.key?.toUpperCase();
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (key === 'I' || key === 'J' || key === 'C')) ||
        (e.ctrlKey && key === 'U')
      ) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', blockContextMenu);
    document.addEventListener('keydown', blockShortcuts);
    return () => {
      document.removeEventListener('contextmenu', blockContextMenu);
      document.removeEventListener('keydown', blockShortcuts);
    };
  }, []);

  const verifyWithServer = async (pw) => {
    const res = await fetch('/api/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw }),
    });
    return res.json();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isChecking || isUnlocking) return;

    const clean = password.trim();
    if (!clean) {
      setErrorMsg('Pehle secret password enter karo, Didi! 🤭');
      setShake(true);
      setTimeout(() => setShake(false), 450);
      return;
    }

    setIsChecking(true);
    setErrorMsg('');

    try {
      const data = await verifyWithServer(clean);

      if (data.ok && data.vault) {
        setIsUnlocking(true);
        setPassword('');
        soundEngine.playCelebration();
        confetti({
          particleCount: 90,
          spread: 95,
          origin: { y: 0.55 },
          colors: ['#F472B6', '#C084FC', '#FCD34D', '#FB7185'],
        });
        setTimeout(() => {
          onUnlock(data.vault);
        }, 850);
        return;
      }

      if (data.reason === 'date_locked') {
        const ms = Number(data.remainingMs || 0);
        targetLocalEndRef.current = Date.now() + ms;
        setRemainingMs(ms);
        soundEngine.playSparkle();
        confetti({
          particleCount: 45,
          spread: 70,
          origin: { y: 0.55 },
          colors: ['#F472B6', '#C084FC', '#FCD34D', '#FB7185'],
        });
        setShowDatePopup(true);
        return;
      }

      soundEngine.playClick();
      setErrorMsg(
        data.message || 'Oops! Galat password Didi 😂 Hint dhyan se padho!'
      );
      setShake(true);
      setTimeout(() => setShake(false), 450);
    } catch {
      setErrorMsg('Network error — please try again in a second!');
      setShake(true);
      setTimeout(() => setShake(false), 450);
    } finally {
      setIsChecking(false);
    }
  };

  const handlePopupButton = async () => {
    if (remainingMs > 0) {
      setShowDatePopup(false);
      return;
    }
    // Countdown reached 0 -> verify again with server clock!
    setIsChecking(true);
    try {
      const data = await verifyWithServer(password.trim());
      if (data.ok && data.vault) {
        setShowDatePopup(false);
        setPassword('');
        soundEngine.playCelebration();
        onUnlock(data.vault);
      } else if (data.reason === 'date_locked') {
        const ms = Number(data.remainingMs || 0);
        targetLocalEndRef.current = Date.now() + ms;
        setRemainingMs(ms);
      }
    } finally {
      setIsChecking(false);
    }
  };

  const timeLeft = splitDuration(remainingMs);
  const timerBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="relative z-10 min-h-screen w-full bg-gradient-to-b from-[#FFF6F9] via-[#FDF2F8] to-[#F5EEFF] text-rose-950 flex flex-col items-center justify-center px-4 sm:px-6 pt-10 pb-16 text-center select-none overflow-hidden">
      <div className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-pink-200/45 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-purple-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 w-80 h-80 rounded-full bg-amber-100/55 blur-3xl" />

      {/* Falling snow & snow-stars + light bottom accumulation on Lock Screen */}
      <WinterSnow
        count={48}
        seedOffset={1}
        className="fixed inset-0 pointer-events-none overflow-hidden z-[4]"
      />
      <SnowDriftBottom className="fixed bottom-0 left-0 right-0 pointer-events-none z-[15]" />
      <WinterSnow
        count={16}
        seedOffset={77}
        className="fixed inset-0 pointer-events-none overflow-hidden z-[18]"
      />

      {/* STEP 1: PASSWORD WINDOW FIRST */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="relative flex justify-center mb-2">
          <TeddyBear variant="wishing" className="w-32 h-32 sm:w-36 sm:h-36 drop-shadow-md" />
          <motion.span
            animate={{ rotate: [-8, 8, -8], y: [0, -3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute bottom-2 right-[31%] text-2xl drop-shadow-sm"
          >
            🔐
          </motion.span>
        </div>

        <span className="font-handwritten text-2xl sm:text-3xl text-rose-500">
          Shhhh... Secret Surprise Inside ✨
        </span>

        <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-rose-950 mt-1 leading-tight">
          A Special Gift{' '}
          <span className="italic text-rose-500 font-semibold">for You</span> 🎀
        </h1>

        <p className="mt-2 text-xs sm:text-sm text-rose-800/75 font-medium max-w-sm mx-auto">
          Enter the secret date password to unlock your magical birthday surprise!
        </p>

        <motion.form
          onSubmit={handleSubmit}
          animate={shake ? { x: [-8, 8, -6, 6, 0] } : { x: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-6 rounded-3xl bg-white/85 backdrop-blur-xl border-2 border-pink-200/80 p-6 sm:p-7 pb-8 sm:pb-9 shadow-[0_24px_60px_-15px_rgba(190,24,93,0.22)] text-left relative"
        >
          <CardSnowDrift />
          <span className="absolute -top-3.5 -left-2 z-20 text-2xl rotate-[-12deg]">🌸</span>
          <span className="absolute -top-3.5 -right-2 z-20 text-2xl rotate-12">🦋</span>

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-rose-900 text-sm font-bold mb-3">
              <KeyRound className="w-4 h-4 text-rose-500 shrink-0" />
              <span>Enter Secret Password 💗</span>
            </div>

            <div className="mb-4 rounded-2xl bg-gradient-to-r from-amber-50 via-rose-50 to-purple-50 border border-amber-200/80 px-4 py-3 text-xs sm:text-sm text-rose-900 leading-relaxed">
              <span className="font-bold text-amber-700">💡 Hint:</span> Ham teeno kab
              mile the last time date{' '}
              <span className="font-semibold text-rose-600">(eg: 23102026)</span>
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                spellCheck={false}
                maxLength={12}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="DDMMYYYY"
                aria-label="Enter secret password"
                className="w-full rounded-2xl bg-rose-50/70 border-2 border-pink-200 focus:border-rose-400 focus:bg-white focus:outline-none px-4 py-3.5 pr-12 text-rose-950 placeholder:text-rose-300 tracking-[0.22em] text-center font-bold text-base sm:text-lg transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-rose-400 hover:text-rose-600 cursor-pointer p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {errorMsg && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-xs sm:text-sm text-rose-600 font-semibold text-center"
              >
                {errorMsg}
              </motion.p>
            )}

            <motion.button
              type="submit"
              disabled={isChecking || isUnlocking}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shimmer mt-5 w-full cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 py-3.5 text-white font-bold text-sm sm:text-base shadow-[0_12px_30px_-6px_rgba(244,63,94,0.5)] flex items-center justify-center gap-2 disabled:opacity-80"
            >
              {isUnlocking ? (
                <>
                  <Unlock className="w-4 h-4" />
                  <span>Opening Your Surprise... ✨</span>
                </>
              ) : isChecking ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Unlock Surprise</span>
                  <Sparkles className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>
        </motion.form>
      </motion.div>

      {/* STEP 2 POPUP: LOCKED TILL 2 JANUARY (Server-verified timer) */}
      <AnimatePresence>
        {showDatePopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDatePopup(false)}
            className="fixed inset-0 z-50 bg-rose-950/50 backdrop-blur-md flex items-center justify-center p-4 pb-12"
          >
            {/* Falling snow & snow-stars + light bottom accumulation on Timer Screen */}
            <WinterSnow
              count={44}
              seedOffset={120}
              className="absolute inset-0 pointer-events-none overflow-hidden z-0"
            />
            <SnowDriftBottom className="absolute bottom-0 left-0 right-0 pointer-events-none z-[5]" />

            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ type: 'spring', bounce: 0.38, duration: 0.55 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-md rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF4F8] to-[#F8F0FF] p-6 sm:p-8 pb-8 sm:pb-9 shadow-[0_30px_80px_-15px_rgba(190,24,93,0.38)] border-2 border-pink-200 text-center"
            >
              <CardSnowDrift />

              <button
                type="button"
                onClick={() => setShowDatePopup(false)}
                aria-label="Close popup"
                className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-600 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="absolute -top-4 left-6 z-20 text-2xl">🎀</span>
              <span className="absolute -bottom-3 right-6 z-20 text-2xl">🌷</span>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Password Sahi Hai! 🎉💖</span>
                </div>

                <div className="flex justify-center my-1">
                  <motion.div
                    animate={{ y: [0, -5, 0], rotate: [-2, 2, -2] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-400 via-pink-500 to-purple-500 flex items-center justify-center text-white shadow-lg"
                  >
                    <CalendarHeart className="w-8 h-8" />
                  </motion.div>
                </div>

                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-rose-950 mt-3 leading-snug">
                  Locked Until{' '}
                  <span className="italic text-rose-500">2 January</span> ⏳
                </h2>

                <p className="mt-2 text-xs sm:text-sm text-rose-800/80 leading-relaxed font-medium">
                  Thoda sa sabar karo, Jyoti Didi! 🤭 Your magical birthday surprise
                  will automatically open on{' '}
                  <span className="font-bold text-rose-600">2 January</span> as soon
                  as you enter the password!
                </p>

                <div className="mt-5 rounded-2xl bg-white/90 border border-pink-200/90 p-4 shadow-inner">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-rose-500 font-bold mb-3">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {timeLeft.total > 0
                        ? 'Time Left Till 2 January'
                        : "It's 2 January! Click Unlock Now 🎉"}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {timerBlocks.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl bg-gradient-to-b from-rose-50 to-pink-50/70 border border-pink-200/70 py-2.5 px-1 flex flex-col items-center shadow-2xs"
                      >
                        <span className="font-serif-display text-2xl sm:text-3xl font-bold text-rose-600 tabular-nums">
                          {String(item.value).padStart(2, '0')}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-rose-800/70 font-semibold mt-0.5">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-4 font-handwritten text-xl sm:text-2xl text-rose-600 flex items-center justify-center gap-1.5">
                  <span>See you on 2 January, Didi!</span>
                  <Heart className="w-4 h-4 fill-rose-500 text-rose-500 inline" />
                </p>

                <button
                  type="button"
                  onClick={handlePopupButton}
                  disabled={isChecking}
                  className="btn-shimmer mt-4 w-full cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 py-3 text-white font-bold text-sm shadow-md"
                >
                  {timeLeft.total <= 0
                    ? 'Open My Birthday Surprise Now! 🎁'
                    : 'Okay, I Will Wait Patiently 🥹💗'}
                </button>
              </div>
            </motion.div>

            <WinterSnow
              count={14}
              seedOffset={210}
              className="absolute inset-0 pointer-events-none overflow-hidden z-20"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
