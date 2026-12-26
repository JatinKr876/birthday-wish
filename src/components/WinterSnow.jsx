import React, { useId, useMemo } from 'react';

function buildParticles(count, seedOffset = 0) {
  return Array.from({ length: count }, (_, idx) => {
    const i = idx + seedOffset;
    const n1 = Math.sin(i * 12.9898) * 43758.5453;
    const r1 = n1 - Math.floor(n1);
    const n2 = Math.sin(i * 78.233 + 1.7) * 24634.6345;
    const r2 = n2 - Math.floor(n2);
    const n3 = Math.sin(i * 39.425 + 4.3) * 19582.1234;
    const r3 = n3 - Math.floor(n3);

    const kindRoll = (i * 7) % 10;
    const kind = kindRoll < 5 ? 'dot' : kindRoll < 8 ? 'crystal' : 'sparkle';

    return {
      id: `${seedOffset}-${idx}`,
      kind,
      left: `${(r1 * 97 + 1.5).toFixed(2)}%`,
      size:
        kind === 'dot'
          ? 2.8 + r2 * 2.8 // 2.8px - 5.6px tiny snow dots
          : kind === 'crystal'
            ? 9 + r2 * 5.5 // 9px - 14.5px tiny crystal snow-stars
            : 8 + r2 * 4.5, // 8px - 12.5px tiny 4-point snow-stars
      duration: `${(7.5 + r3 * 7.5).toFixed(2)}s`,
      delay: `-${((r1 * 13 + r2 * 5) % 14).toFixed(2)}s`,
      opacity: Number((0.68 + r3 * 0.28).toFixed(2)),
      swayClass: idx % 2 === 0 ? 'snow-fall-a' : 'snow-fall-b',
      twinkleDelay: `${(r2 * 2.8).toFixed(2)}s`,
    };
  });
}

function SnowCrystalSvg({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="block"
      style={{
        filter:
          'drop-shadow(0 0 3px rgba(56, 189, 248, 0.65)) drop-shadow(0 0 1px rgba(167, 139, 250, 0.45))',
      }}
    >
      <g
        stroke="#7DD3FC"
        strokeOpacity="0.55"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="3.34" y1="7" x2="20.66" y2="17" />
        <line x1="20.66" y1="7" x2="3.34" y2="17" />
      </g>
      <g
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="3.34" y1="7" x2="20.66" y2="17" />
        <line x1="20.66" y1="7" x2="3.34" y2="17" />
        <path d="M9.6 4.4 L12 6.8 L14.4 4.4" />
        <path d="M9.6 19.6 L12 17.2 L14.4 19.6" />
        <path d="M4.8 9.9 L7.9 9.6 L6.8 6.5" />
        <path d="M19.2 14.1 L16.1 14.4 L17.2 17.5" />
        <path d="M17.2 6.5 L16.1 9.6 L19.2 9.9" />
        <path d="M6.8 17.5 L7.9 14.4 L4.8 14.1" />
      </g>
      <circle cx="12" cy="12" r="1.4" fill="#E0F2FE" />
    </svg>
  );
}

function SnowStarSvg({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="block"
      style={{
        filter:
          'drop-shadow(0 0 3px rgba(56, 189, 248, 0.7)) drop-shadow(0 0 1px rgba(192, 132, 252, 0.45))',
      }}
    >
      <path
        d="M12 1.8 L14.3 9.7 L22.2 12 L14.3 14.3 L12 22.2 L9.7 14.3 L1.8 12 L9.7 9.7 Z"
        fill="#FFFFFF"
        stroke="#7DD3FC"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Small gently falling snow pellets and snow-stars.
 */
export function WinterSnow({
  count = 46,
  seedOffset = 1,
  className = 'fixed inset-0 pointer-events-none overflow-hidden z-20',
}) {
  const particles = useMemo(
    () => buildParticles(count, seedOffset),
    [count, seedOffset]
  );

  return (
    <div aria-hidden="true" className={className}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            left: p.left,
            top: '-24px',
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
          className={`absolute ${p.swayClass}`}
        >
          {p.kind === 'dot' ? (
            <span
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                background:
                  'radial-gradient(circle at 35% 35%, #FFFFFF 45%, #BAE6FD 100%)',
                boxShadow:
                  '0 0 6px rgba(56, 189, 248, 0.55), 0 0 2px rgba(125, 211, 252, 0.95)',
              }}
              className="block rounded-full"
            />
          ) : (
            <div
              style={{
                '--flake-opacity': p.opacity,
                animationDelay: p.twinkleDelay,
              }}
              className="snow-star-twinkle"
            >
              {p.kind === 'crystal' ? (
                <SnowCrystalSvg size={p.size} />
              ) : (
                <SnowStarSvg size={p.size} />
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const SETTLED_CRYSTALS = [
  { left: '6%', bottom: '8px', size: 9, kind: 'star' },
  { left: '16%', bottom: '12px', size: 10, kind: 'crystal' },
  { left: '29%', bottom: '7px', size: 8, kind: 'star' },
  { left: '43%', bottom: '11px', size: 9, kind: 'crystal' },
  { left: '58%', bottom: '9px', size: 8, kind: 'star' },
  { left: '72%', bottom: '13px', size: 10, kind: 'crystal' },
  { left: '84%', bottom: '7px', size: 8, kind: 'star' },
  { left: '93%', bottom: '11px', size: 9, kind: 'crystal' },
];

/**
 * Light, soft snow layer that slowly accumulates along the bottom of the screen.
 */
export function SnowDriftBottom({
  className = 'fixed bottom-0 left-0 right-0 pointer-events-none z-[15]',
}) {
  const uid = useId().replace(/:/g, '');
  const backGradId = `snowBack-${uid}`;
  const frontGradId = `snowFront-${uid}`;

  return (
    <div aria-hidden="true" className={className}>
      <div className="snow-accumulate-slow relative w-full h-9 sm:h-12">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-full block"
          style={{
            filter: 'drop-shadow(0 -3px 10px rgba(147, 197, 253, 0.42))',
          }}
        >
          <defs>
            <linearGradient id={backGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id={frontGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="65%" stopColor="#F0F9FF" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Back gentle snow ridge */}
          <path
            d="M0,36 C160,14 310,42 490,26 C670,10 830,38 1020,22 C1190,8 1330,30 1440,20 L1440,72 L0,72 Z"
            fill={`url(#${backGradId})`}
            stroke="rgba(186, 230, 253, 0.65)"
            strokeWidth="1.2"
          />

          {/* Front soft snow cushion */}
          <path
            d="M0,44 C190,28 360,52 560,36 C740,22 930,48 1120,34 C1270,23 1365,40 1440,32 L1440,72 L0,72 Z"
            fill={`url(#${frontGradId})`}
            stroke="rgba(147, 197, 253, 0.7)"
            strokeWidth="1.4"
          />
        </svg>

        {/* Tiny resting snow-stars along the accumulated drift */}
        <div className="snow-settled-flake absolute inset-0">
          {SETTLED_CRYSTALS.map((c, idx) => (
            <div
              key={idx}
              style={{ left: c.left, bottom: c.bottom }}
              className="absolute"
            >
              {c.kind === 'crystal' ? (
                <SnowCrystalSvg size={c.size} />
              ) : (
                <SnowStarSvg size={c.size} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Subtle light frost/snow accumulation tucked inside the bottom edge of a card.
 */
export function CardSnowDrift() {
  const uid = useId().replace(/:/g, '');
  const cardGradId = `cardSnow-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden z-0"
    >
      <div className="snow-accumulate-card absolute bottom-0 left-0 right-0 h-6 sm:h-7">
        <svg
          viewBox="0 0 400 32"
          preserveAspectRatio="none"
          className="w-full h-full block"
          style={{
            filter: 'drop-shadow(0 -2px 5px rgba(147, 197, 253, 0.35))',
          }}
        >
          <defs>
            <linearGradient id={cardGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <path
            d="M0,18 C65,8 125,22 195,12 C265,3 330,19 400,11 L400,32 L0,32 Z"
            fill="rgba(224, 242, 254, 0.72)"
          />
          <path
            d="M0,21 C75,13 145,25 220,16 C290,8 345,22 400,15 L400,32 L0,32 Z"
            fill={`url(#${cardGradId})`}
            stroke="rgba(186, 230, 253, 0.85)"
            strokeWidth="1.2"
          />
        </svg>

        <div className="snow-settled-flake absolute inset-0">
          <div className="absolute left-[14%] bottom-1.5">
            <SnowStarSvg size={7} />
          </div>
          <div className="absolute left-[50%] bottom-1">
            <SnowCrystalSvg size={8} />
          </div>
          <div className="absolute left-[82%] bottom-1.5">
            <SnowStarSvg size={7} />
          </div>
        </div>
      </div>
    </div>
  );
}
