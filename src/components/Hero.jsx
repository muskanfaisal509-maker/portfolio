import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LazyModelCanvas } from './LazyModel';
import { useTheme } from '../context/ThemeContext';

/* ═══════════════════════════════════════════════════════════════════════
   RainbowBands — individual particle hover:
   • Hovered particle: outward radial move + rect → circle morph
   • Nearby particles (same band, within 3): proportional nudge + partial morph
   • Outward direction = -Y in the rect's LOCAL coordinate frame
     (because each rect is rotated so that local -Y = radial outward)
═══════════════════════════════════════════════════════════════════════ */
const RainbowBands = ({ isDark }) => {
  // hovered = { band: number, dot: number } | null
  const [hovered, setHovered] = useState(null);

  const BANDS = isDark
    ? [
        { color: '#cc44ff', radius: 460 },
        { color: '#4466ff', radius: 435 },
        { color: '#00cc55', radius: 410 },
        { color: '#ffdd00', radius: 385 },
        { color: '#ff2200', radius: 360 },
      ]
    : [
        { color: '#1565c0', radius: 460 },
        { color: '#7b1fa2', radius: 430 },
        { color: '#e91e63', radius: 400 },
      ];

  const NUM = 16, S_ANG = 18, E_ANG = 162;
  const RW = 36, RH = 18;

  return (
    <g transform="translate(1010,590)">
      {BANDS.map(({ color, radius }, bIdx) =>
        Array.from({ length: NUM + 1 }, (_, i) => {
          const angle = S_ANG + (i / NUM) * (E_ANG - S_ANG);
          const rad   = (angle * Math.PI) / 180;
          const cx    = +(radius * Math.cos(rad)).toFixed(2);
          const cy    = +(-radius * Math.sin(rad)).toFixed(2);
          const rot   = +(90 - angle).toFixed(2);

          // Distance from the currently hovered dot (same band only)
          const dist = hovered && hovered.band === bIdx
            ? Math.abs(hovered.dot - i)
            : Infinity;

          // Neighbor: dots within 3 steps get a proportional -Y nudge
          // dist=1 → 75%, dist=2 → 50%, dist=3 → 25%  of 14px push
          const neighborY = dist > 0 && dist <= 3
            ? -((4 - dist) / 4) * 10
            : 0;

          // Neighbor rx: dist=1 fully circle, dist=2 half-morph
          const neighborRx = dist === 1 ? RH / 2
                           : dist === 2 ? (RH / 2 + 4) / 2
                           : 4;

          return (
            <g
              key={`${bIdx}-${i}`}
              transform={`translate(${cx},${cy}) rotate(${rot})`}
            >
              {/* outer motion.g: outward radial move in local -Y coords */}
              <motion.g
                animate={{ y: neighborY }}
                whileHover={{ y: -16 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                onHoverStart={() => setHovered({ band: bIdx, dot: i })}
                onHoverEnd={() => setHovered(null)}
                style={{ cursor: 'pointer' }}
              >
                {/* RECT — fades out on hover */}
                <motion.rect
                  x={-RW / 2}  y={-RH / 2}
                  width={RW}   height={RH}
                  rx={4}
                  fill={color}
                  initial={{ opacity: 0.92, scale: 1 }}
                  whileHover={{ opacity: 0, scale: 0.4 }}
                  transition={{ duration: 0.18 }}
                />
                {/* CIRCLE — fades in on hover (rect → circle morph) */}
                <motion.circle
                  r={RH / 2}
                  fill={color}
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                />
              </motion.g>
            </g>
          );
        })
      )}
    </g>
  );
};

export const Hero = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';


  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  /* ─── Cloud fill palette ────────────────────────────────────────────── */
  const C = isDark
    ? { sky1:'#08111e', sky2:'#121214',
        c1:'#1a2d43', c2:'#142234', c3:'#0f1c2a', c4:'#0b1520', c5:'#07101a' }
    : { sky1:'#60b8d8', sky2:'#ffffff',
        c1:'#cce7f5', c2:'#ddf1fa', c3:'#edf8fd', c4:'#f6fbff', c5:'#ffffff' };

  return (
    <section
      className="relative w-full overflow-hidden transition-colors duration-300 min-h-[460px] md:min-h-[640px]"
    >
      {/* ── Sky Gradient ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${C.sky1} 0%, ${isDark ? '#121214' : '#aadcf0'} 30%, ${isDark ? '#121214' : '#d8f0fa'} 65%, ${C.sky2} 100%)`,
          zIndex: -20,
        }}
      />

      {/* ── Stars (dark mode only) ── */}
      {isDark && (
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: -15 }}>
          {[
            { t:'7%', l:'5%',  s:2.5, d:3   },
            { t:'3%', l:'38%', s:2,   d:2.5 },
            { t:'12%',l:'68%', s:3,   d:4   },
            { t:'20%',l:'14%', s:1.8, d:2   },
            { t:'9%', l:'52%', s:2,   d:1.8 },
            { t:'15%',l:'83%', s:2.5, d:3.2 },
            { t:'5%', l:'25%', s:1.5, d:1.5 },
          ].map((s, i) => (
            <div key={i} className="absolute bg-white rounded-full animate-pulse"
              style={{ top:s.t, left:s.l, width:s.s, height:s.s, animationDelay:`${s.d}s` }}
            />
          ))}
        </div>
      )}

      {/* ── Left Text Column ── */}
      {/* Mobile: centered block layout | Desktop: absolute left column */}
      <div
        className="md:absolute md:top-0 md:left-0 md:h-full flex items-center pointer-events-auto
          relative z-20 w-full md:w-[46%] px-6 md:pl-[5%] md:pr-[2%]
          pt-24 pb-32 md:pt-0 md:pb-0"
        style={{ zIndex: 20 }}
      >
        <motion.div
          className="flex flex-col gap-5 w-full md:max-w-none max-w-sm mx-auto"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="font-outfit font-extrabold tracking-wider text-xs uppercase text-brand-pink border border-brand-pink/30 px-3 py-1 rounded-full bg-brand-pink/5 dark:bg-brand-pink/10"
            style={{ width: 'fit-content' }}
          >
            Creative Portfolio
          </span>
          <h1 className="font-outfit font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight bg-gradient-to-r from-slate-900 via-brand-indigo to-brand-violet dark:from-white dark:via-purple-300 dark:to-indigo-300 bg-clip-text text-transparent">
            Designing Beautiful Web Experiences
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed" style={{ maxWidth: '400px' }}>
            Hi, I'm a Creative Developer building animations, interactive user interfaces, and 3D web applications.
            Explore my writing, tutorials, and projects below!
          </p>
          <div className="flex gap-4 flex-wrap">
            <a href="/blogs"
              className="px-6 py-3 rounded-xl bg-brand-violet hover:bg-brand-pink text-white font-outfit font-bold text-sm shadow-md hover:shadow-lg transition-all">
              Read Articles
            </a>
            <a href="/work"
              className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-brand-violet text-slate-800 dark:text-slate-200 font-outfit font-bold text-sm transition-all">
              View Projects
            </a>
          </div>
        </motion.div>
      </div>

      {/* ── 3D Model — hidden on mobile, visible on md+ ── */}
      <div
        className="hidden md:block absolute floating-model"
        style={{ right: '22%', bottom: '258px', width: '300px', height: '300px', zIndex: 30 }}
      >
        <LazyModelCanvas modelType="upper" autoRotate={false} />
      </div>

<svg
  viewBox="0 0 1440 680"
  preserveAspectRatio="none"
  overflow="visible"
  className="absolute bottom-0 left-0 w-full h-[280px] md:h-[640px] z-[5] pointer-events-none"
>

  {/* BACK — ek bohot wide hump, phir do medium bumps */}
  <path
    d={`
      M-430,400
      C -250,260 30,260 220,380
      C 360,300 500,300 600,370
      C 720,280 900,280 1010,370
      C1140,290 1320,290 1440,360
      L1440,680
      L-20,680
      Z
    `}
    fill={C.c1}
    opacity={isDark ? 0.55 : 1}
  />

  {/* BACK MID — medium bumps, thori alag width */}
  <path
    d={`
      M-270,460
      C -100,360 80,360 200,440
      C 300,370 440,370 540,440
      C 660,360 820,360 930,440
      C1050,370 1240,370 1360,430
      C1400,445 1430,450 1440,455
      L1440,680
      L-20,680
      Z
    `}
    fill={C.c2}
    opacity={isDark ? 0.70 : 1}
  />

  {/* RAINBOW — hidden on mobile */}
  {!isMobile && <RainbowBands isDark={isDark} />}

  {/* MID — chhote, zyada frequent bumps */}
  <path
    d={`
      M-510,500
      C -390,420 -260,420 -180,480
      C -90,420 30,420 110,480
      C 210,410 350,410 430,480
      C 540,410 680,410 760,480
      C 870,405 1020,405 1100,480
      C1200,410 1340,410 1420,470
      C1430,475 1435,478 1440,480
      L1440,680
      L-20,680
      Z
    `}
    fill={C.c3}
    opacity={isDark ? 0.82 : 1}
  />

  {/* FRONT — tighter rhythm, smaller bumps */}
  <path
    d={`
      M-565,540
      C -460,470 -340,470 -260,520
      C -180,460 -70,460 10,520
      C 100,460 220,460 300,520
      C 400,455 540,455 620,520
      C 720,455 850,455 930,520
      C1030,460 1170,460 1250,510
      C1330,460 1400,460 1440,490
      L1440,680
      L-20,680
      Z
    `}
    fill={C.c4}
    opacity={isDark ? 0.93 : 1}
  />

  {/* FOREGROUND — sabse chhote/tight bumps, neeche edge ke paas */}
  <path
    d={`
      M-130,580
      C -50,540 50,540 110,580
      C 180,535 270,535 330,580
      C 410,535 510,535 570,580
      C 650,535 760,535 820,580
      C 900,535 1010,535 1070,580
      C1150,535 1260,535 1320,580
      C1370,545 1420,545 1440,565
      L1440,680
      L-20,680
      Z
    `}
    fill={C.c5}
  />

</svg>
    </section>
  );
};

