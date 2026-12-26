import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Film, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function VideoSurpriseScreen({ videoUrl, onNext }) {
  const videoRef = useRef(null);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Pause background music box so the video soundtrack plays clearly
    soundEngine.pauseForVideo();

    const vid = videoRef.current;
    if (vid) {
      vid.play().then(
        () => {
          setIsPlaying(true);
          setNeedsManualPlay(false);
        },
        () => {
          setNeedsManualPlay(true);
        }
      );
    }

    return () => {
      soundEngine.resumeAfterVideo();
    };
  }, []);

  const handleManualPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().then(() => {
      setIsPlaying(true);
      setNeedsManualPlay(false);
    }).catch(() => {});
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-14 text-center">
      <motion.span
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-handwritten text-2xl sm:text-3xl text-rose-500"
      >
        special surprise movie 🎬
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif-display text-3xl sm:text-5xl font-bold text-rose-950 mt-1"
      >
        Lights, Camera,{' '}
        <span className="italic text-rose-500">Birthday!</span> ✨
      </motion.h2>

      <p className="mt-2.5 text-sm sm:text-base text-rose-800/80 max-w-md font-medium">
        A tiny animated birthday story starring our real faces — watch till the
        end for the <span className="font-bold text-rose-600">TAPLI</span>! 😂💥
      </p>

      {/* Cinema Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mt-7 w-full max-w-[310px] sm:max-w-[340px] rounded-3xl bg-white p-3 pb-4 shadow-[0_25px_65px_-15px_rgba(190,24,93,0.3)] border-2 border-pink-200"
      >
        <span className="absolute -top-3.5 -left-3 text-2xl -rotate-12 select-none">
          🍿
        </span>
        <span className="absolute -top-3.5 -right-3 text-2xl rotate-12 select-none">
          🎬
        </span>

        <div className="relative aspect-[9/16] w-full rounded-2xl overflow-hidden bg-rose-950/10">
          <video
            ref={videoRef}
            src={videoUrl}
            controls
            playsInline
            preload="auto"
            onPlay={() => {
              setIsPlaying(true);
              setNeedsManualPlay(false);
            }}
            onPause={() => setIsPlaying(false)}
            className="w-full h-full object-cover"
          />

          {needsManualPlay && !isPlaying && (
            <button
              type="button"
              onClick={handleManualPlay}
              className="absolute inset-0 bg-rose-950/40 backdrop-blur-xs flex flex-col items-center justify-center gap-3 text-white cursor-pointer"
            >
              <span className="w-16 h-16 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 flex items-center justify-center shadow-xl border-2 border-white/70">
                <Play className="w-7 h-7 fill-white ml-1" />
              </span>
              <span className="font-semibold text-sm bg-black/45 px-4 py-1.5 rounded-full">
                Tap to Play Video with Sound 🔊
              </span>
            </button>
          )}
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-rose-600">
          <Film className="w-3.5 h-3.5" />
          <span>Made with Love by Jatin &amp; Squad</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          soundEngine.resumeAfterVideo();
          onNext();
        }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="btn-shimmer mt-9 cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 px-8 py-4 text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_-6px_rgba(244,63,94,0.5)]"
      >
        Read Your Letter 💌
      </motion.button>
    </div>
  );
}
