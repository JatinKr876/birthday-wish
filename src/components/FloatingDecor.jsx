import React from 'react';
import { motion } from 'framer-motion';

const FLOATING_ITEMS = [
  { id: 1, symbol: '💗', x: '6%', y: '14%', size: 'text-lg', dur: 6.5, delay: 0 },
  { id: 2, symbol: '✨', x: '88%', y: '18%', size: 'text-xl', dur: 5.2, delay: 0.6 },
  { id: 3, symbol: '🦋', x: '12%', y: '72%', size: 'text-xl', dur: 7.4, delay: 1.1 },
  { id: 4, symbol: '🌸', x: '84%', y: '76%', size: 'text-lg', dur: 6.2, delay: 0.4 },
  { id: 5, symbol: '⭐', x: '22%', y: '28%', size: 'text-sm', dur: 5.8, delay: 1.6 },
  { id: 6, symbol: '💖', x: '76%', y: '34%', size: 'text-base', dur: 6.8, delay: 0.9 },
  { id: 7, symbol: '✨', x: '48%', y: '10%', size: 'text-sm', dur: 5.4, delay: 1.3 },
  { id: 8, symbol: '🦋', x: '90%', y: '52%', size: 'text-lg', dur: 7.8, delay: 0.2 },
  { id: 9, symbol: '🌷', x: '8%', y: '48%', size: 'text-base', dur: 6.9, delay: 1.9 },
  { id: 10, symbol: '💫', x: '65%', y: '86%', size: 'text-base', dur: 5.9, delay: 0.7 },
];

export default function FloatingDecor({ dark = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Soft ambient pastel blobs */}
      {!dark ? (
        <>
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-pink-200/35 blur-3xl" />
          <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-purple-200/30 blur-3xl" />
          <div className="absolute -bottom-24 left-1/4 w-80 h-80 rounded-full bg-amber-100/45 blur-3xl" />
        </>
      ) : (
        <>
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-purple-600/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />
        </>
      )}

      {FLOATING_ITEMS.map((item) => {
        if (dark && (item.symbol === '💗' || item.symbol === '🌸' || item.symbol === '🌷')) {
          return null;
        }
        return (
          <motion.span
            key={item.id}
            style={{ left: item.x, top: item.y }}
            className={`absolute select-none opacity-65 ${item.size}`}
            animate={{
              y: [0, -16, 0, 10, 0],
              x: [0, 8, 0, -8, 0],
              rotate: [0, 8, -6, 4, 0],
              scale: [1, 1.12, 0.96, 1.06, 1],
            }}
            transition={{
              duration: item.dur,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {item.symbol}
          </motion.span>
        );
      })}
    </div>
  );
}
