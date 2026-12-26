import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Sparkles, Camera } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function ScrapbookScreen({ featuredMemory, memories, onNext }) {
  const [activeMemory, setActiveMemory] = useState(null);

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-16">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto mb-9"
      >
        <span className="font-handwritten text-2xl sm:text-3xl text-rose-500">
          scrapbook memories 📸
        </span>
        <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-rose-950 mt-1 leading-tight">
          Some Moments Are Worth Keeping Forever.
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-rose-800/80 font-medium">
          Here&apos;s to all the laughs, chaos, treats &amp; memories we will cherish forever ✨
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold text-rose-600 border border-pink-200 shadow-xs">
          <Camera className="w-3.5 h-3.5" />
          <span>{memories.length + 1} Cherished Photos • Tap any photo to zoom</span>
        </div>
      </motion.div>

      {/* MAIN FEATURED GROUP PHOTO (Top Hero Frame) */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65 }}
        whileHover={{ scale: 1.02, y: -4 }}
        onClick={() => {
          soundEngine.playClick();
          setActiveMemory(featuredMemory);
        }}
        className="relative w-full max-w-lg mb-10 bg-white p-4 sm:p-5 pb-6 rounded-2xl shadow-[0_24px_55px_-12px_rgba(190,24,93,0.26)] border-2 border-amber-200/80 cursor-pointer group"
      >
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-6 bg-gradient-to-r from-amber-200/85 via-pink-200/85 to-amber-200/85 rotate-[-1.5deg] rounded-sm shadow-xs" />

        <div className="absolute -top-3 -right-2 z-10 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-amber-400 px-3 py-1 text-[11px] font-bold text-white shadow-md">
          <Sparkles className="w-3 h-3" />
          <span>{featuredMemory.tag}</span>
        </div>

        <div className="aspect-[4/3] sm:aspect-[16/11] w-full rounded-xl overflow-hidden bg-rose-50 relative">
          <img
            src={featuredMemory.imageUrl}
            alt={featuredMemory.caption}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <p className="font-handwritten text-2xl sm:text-3xl text-rose-950 text-center mt-4 leading-snug">
          {featuredMemory.caption}
        </p>
      </motion.div>

      {/* Gallery Divider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-3 mb-8 text-rose-500"
      >
        <span className="h-px w-10 sm:w-20 bg-pink-300/80" />
        <span className="font-handwritten text-xl sm:text-2xl">
          Golden Memories Wall 💗
        </span>
        <span className="h-px w-10 sm:w-20 bg-pink-300/80" />
      </motion.div>

      {/* POLAROID SCRAPBOOK GALLERY BELOW (All 14 Photos) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 max-w-5xl w-full">
        {memories.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24, rotate: item.tilt }}
            whileInView={{ opacity: 1, y: 0, rotate: item.tilt }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
            whileHover={{ scale: 1.04, rotate: 0, zIndex: 20 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundEngine.playClick();
              setActiveMemory(item);
            }}
            className="relative bg-white p-3.5 pb-5 rounded-xl shadow-[0_16px_38px_-12px_rgba(140,60,90,0.22)] border border-rose-100 cursor-pointer group flex flex-col"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-pink-200/80 rotate-[-2deg] rounded-sm shadow-xs" />

            <span className="absolute -top-2.5 -right-2 text-2xl drop-shadow-sm z-10">
              {item.sticker}
            </span>

            <div className="aspect-[4/4.3] w-full rounded-lg overflow-hidden bg-rose-50 relative">
              <img
                src={item.imageUrl}
                alt={item.caption}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-white/85 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-bold text-rose-600 shadow-xs">
                {item.tag}
              </span>
            </div>

            <p className="font-handwritten text-xl sm:text-2xl text-rose-900 text-center mt-3 leading-snug px-1">
              {item.caption}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          onNext();
        }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="btn-shimmer mt-12 cursor-pointer rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 px-8 py-4 text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_-6px_rgba(244,63,94,0.5)]"
      >
        Watch Special Surprise Video 🎬✨
      </motion.button>

      {/* Full-View Lightbox Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
            className="fixed inset-0 z-50 bg-rose-950/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.86, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white p-3.5 sm:p-4 pb-6 rounded-2xl max-w-md w-full shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveMemory(null)}
                aria-label="Close memory preview"
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md cursor-pointer hover:bg-rose-600 z-20"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[65vh] w-full rounded-xl overflow-hidden bg-rose-50 flex items-center justify-center">
                <img
                  src={activeMemory.imageUrl}
                  alt={activeMemory.caption}
                  className="max-h-[65vh] w-full object-contain"
                />
              </div>
              <div className="mt-4 text-center px-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-500 bg-rose-50 px-3 py-1 rounded-full">
                  <Heart className="w-3 h-3 fill-rose-500" />
                  {activeMemory.tag}
                </span>
                <p className="font-handwritten text-2xl text-rose-950 mt-2 leading-snug">
                  {activeMemory.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
