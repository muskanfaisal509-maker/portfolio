import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, MapPin, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const About = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  /* ─── Flag Toggling (Pakistan & Palestine) ───────────────────────── */
  const [flagIndex, setFlagIndex] = useState(0); // 0 = Pakistan, 1 = Palestine
  useEffect(() => {
    const timer = setInterval(() => {
      setFlagIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  /* ─── Cloud palette (same as Hero) ─────────────────────────────── */
  const C = isDark
    ? {
      sky1: '#08111e', sky2: '#121214',
      c1: '#1a2d43', c2: '#142234', c3: '#0f1c2a', c4: '#0b1520', c5: '#07101a'
    }
    : {
      sky1: '#60b8d8', sky2: '#ffffff',
      c1: '#cce7f5', c2: '#ddf1fa', c3: '#edf8fd', c4: '#f6fbff', c5: '#ffffff'
    };

  /* ─── Generative Art Canvas ─────────────────────────────────────── */
  const [artParams, setArtParams] = useState({ speed: 2, freq: 4 });
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let angle = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2, cy = canvas.height / 2;
      for (let i = 0; i < 120; i++) {
        const t = i / 120;
        const rad = t * Math.PI * artParams.freq + angle;
        const r = t * 65;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(rad) * r, cy + Math.sin(rad) * r, 2 + t * 4, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${(190 + t * 100) % 360},85%,65%,${0.2 + t * 0.8})`;
        ctx.fill();
      }
      angle += artParams.speed * 0.01;
      animRef.current = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(animRef.current);
  }, [artParams]);

  /* ─── Keyboard click sound ──────────────────────────────────────── */
  const [pressedKey, setPressedKey] = useState(null);
  const playClick = (key) => {
    setPressedKey(key);
    setTimeout(() => setPressedKey(null), 150);
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain); gain.connect(ac.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(
        key === 'Q' ? 240 : key === 'W' ? 300 : key === 'E' ? 360 : 420, ac.currentTime
      );
      gain.gain.setValueAtTime(0.1, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ac.currentTime + 0.08);
      osc.start(); osc.stop(ac.currentTime + 0.08);
    } catch (_) { }
  };

  /* ─── Name pronunciation ────────────────────────────────────────── */
  const speakName = () => {
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance('Ahmad');
      u.rate = 0.9; window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className={`w-full font-outfit transition-colors duration-300 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>

      {/* ══════════════════════════════════════════════════════════════
          HERO — same 5-layer bumpy clouds as Hero.jsx
          Profile image sits on the front-cloud peak (right side)
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="relative w-full overflow-hidden transition-colors duration-300 min-h-[460px] md:min-h-[640px]"
      >
        {/* Sky gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(180deg,
              ${C.sky1} 0%,
              ${isDark ? '#121214' : '#aadcf0'} 30%,
              ${isDark ? '#121214' : '#d8f0fa'} 65%,
              ${C.sky2} 100%)`,
            zIndex: -20,
          }}
        />

        {/* Stars — dark only */}
        {isDark && (
          <div className="absolute inset-0 pointer-events-none" style={{ zIndex: -15 }}>
            {[
              { t: '7%', l: '5%', s: 2.5, d: 3 },
              { t: '3%', l: '38%', s: 2, d: 2.5 },
              { t: '12%', l: '68%', s: 3, d: 4 },
              { t: '20%', l: '14%', s: 1.8, d: 2 },
              { t: '9%', l: '52%', s: 2, d: 1.8 },
              { t: '15%', l: '83%', s: 2.5, d: 3.2 },
              { t: '5%', l: '25%', s: 1.5, d: 1.5 },
            ].map((s, i) => (
              <div key={i} className="absolute bg-white rounded-full animate-pulse"
                style={{ top: s.t, left: s.l, width: s.s, height: s.s, animationDelay: `${s.d}s` }}
              />
            ))}
          </div>
        )}

        {/* ── MOBILE LAYOUT (< md): text + image stacked ── */}
        <div className="md:hidden relative z-20 flex flex-col items-center text-center px-6 pt-24 pb-28 gap-6">
          <motion.div
            className="flex flex-col items-center gap-4 w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-outfit font-extrabold tracking-wider text-xs uppercase text-brand-pink border border-brand-pink/30 px-3 py-1 rounded-full bg-brand-pink/5 dark:bg-brand-pink/10">
              About Me
            </span>
            <h1 className="font-outfit font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight bg-gradient-to-r from-slate-900 via-brand-indigo to-brand-violet dark:from-white dark:via-purple-300 dark:to-indigo-300 bg-clip-text text-transparent">
              Hi there! I'm Ahmad.
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
              I started building on the web in 2018 and never stopped. These days I'm an independent
              developer crafting 3D web apps, fluid animations, and education resources that help
              devs level up.
            </p>
          </motion.div>

          {/* Profile image — mobile centered */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
            className="w-44 h-56 rounded-[1.8rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-700 relative group shrink-0"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent z-10 opacity-50 group-hover:opacity-20 transition-opacity duration-300" />
            <img
              src="/about_developer.webp"
              alt="Ahmad"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>

        {/* ── DESKTOP LAYOUT (md+): absolute text left, image floating on clouds ── */}
        <div
          className="hidden md:flex absolute top-0 left-0 h-full items-center pointer-events-auto"
          style={{ zIndex: 20, width: '46%', paddingLeft: '5%', paddingRight: '2%' }}
        >
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="font-outfit font-extrabold tracking-wider text-xs uppercase text-brand-pink border border-brand-pink/30 px-3 py-1 rounded-full bg-brand-pink/5 dark:bg-brand-pink/10"
              style={{ width: 'fit-content' }}
            >
              About Me
            </span>
            <h1 className="font-outfit font-extrabold text-4xl md:text-5xl tracking-tight leading-tight bg-gradient-to-r from-slate-900 via-brand-indigo to-brand-violet dark:from-white dark:via-purple-300 dark:to-indigo-300 bg-clip-text text-transparent">
              Hi there! I'm Ahmad.
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed" style={{ maxWidth: '400px' }}>
              I started building on the web in 2022 and never stopped. These days I'm an independent
              developer crafting 3D web apps, fluid animations, and education resources that help
              devs level up.
            </p>
          </motion.div>
        </div>

        {/* Profile image — desktop only, floating on clouds */}
        <div
          className="hidden md:block absolute floating-model pointer-events-auto"
          style={{ right: '22%', bottom: '258px', width: '220px', height: '280px', zIndex: 30 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="w-full h-full rounded-[1.8rem] overflow-hidden shadow-2xl border-[5px] border-white dark:border-slate-700 group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent z-10 opacity-50 group-hover:opacity-20 transition-opacity duration-300" />
            <img
              src="/about_developer.webp"
              alt="Ahmad"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>

        {/* 5-layer bumpy cloud SVG */}
        <svg
          viewBox="0 0 1440 680"
          preserveAspectRatio="none"
          overflow="visible"
          className="absolute bottom-0 left-0 w-full h-[280px] md:h-[640px] z-[5] pointer-events-none"
        >
          <path
            d={`M-430,400 C -250,260 30,260 220,380 C 360,300 500,300 600,370
                C 720,280 900,280 1010,370 C1140,290 1320,290 1440,360
                L1440,680 L-20,680 Z`}
            fill={C.c1} opacity={isDark ? 0.55 : 1}
          />
          <path
            d={`M-270,460 C -100,360 80,360 200,440 C 300,370 440,370 540,440
                C 660,360 820,360 930,440 C1050,370 1240,370 1360,430
                C1400,445 1430,450 1440,455 L1440,680 L-20,680 Z`}
            fill={C.c2} opacity={isDark ? 0.70 : 1}
          />
          <path
            d={`M-510,500 C -390,420 -260,420 -180,480 C -90,420 30,420 110,480
                C 210,410 350,410 430,480 C 540,410 680,410 760,480
                C 870,405 1020,405 1100,480 C1200,410 1340,410 1420,470
                C1430,475 1435,478 1440,480 L1440,680 L-20,680 Z`}
            fill={C.c3} opacity={isDark ? 0.82 : 1}
          />
          <path
            d={`M-565,540 C -460,470 -340,470 -260,520 C -180,460 -70,460 10,520
                C 100,460 220,460 300,520 C 400,455 540,455 620,520
                C 720,455 850,455 930,520 C1030,460 1170,460 1250,510
                C1330,460 1400,460 1440,490 L1440,680 L-20,680 Z`}
            fill={C.c4} opacity={isDark ? 0.93 : 1}
          />
          <path
            d={`M-130,580 C -50,540 50,540 110,580 C 180,535 270,535 330,580
                C 410,535 510,535 570,580 C 650,535 760,535 820,580
                C 900,535 1010,535 1070,580 C1150,535 1260,535 1320,580
                C1370,545 1420,545 1440,565 L1440,680 L-20,680 Z`}
            fill={C.c5}
          />
        </svg>
      </section>


      {/* ══════════════════════════════════════════════════════════════
          CARDS GRID — interactive bento-style, z-30 on top of everything
          Uses distinct background color so cards stand out as raised "parts"
          Grid layout and heights are carefully aligned to eliminate gaps.
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="relative w-full py-20 px-6 md:px-12 bg-slate-100/70 dark:bg-[#0b101b] transition-colors duration-300"
        style={{ zIndex: 30 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">

            {/* ROW 1: Col 1 & 2: Map Card */}
            <div className={`lg:col-span-2 rounded-3xl border flex flex-col md:flex-row justify-between min-h-[250px] relative overflow-hidden transition-all duration-300 group shadow-sm hover:shadow-md
              ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
            >
              {/* Left content side */}
              <div className="flex-1 p-6 flex flex-col justify-between z-10">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-xl ${isDark ? 'bg-slate-800/80' : 'bg-slate-100'}`}>
                      <MapPin className="w-5 h-5 text-teal-500" />
                    </div>
                    <span className="text-xs font-bold tracking-wide uppercase text-slate-400 dark:text-slate-500">Current Location</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-100">Based in Lahore, Pakistan</h3>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 max-w-sm">
                    Nestled in a city full of history, vibrant culture, and amazing food.
                    I work remotely collaborating with builders worldwide.
                  </p>
                </div>
                <div className="mt-4">
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${isDark ? 'bg-teal-500/10 text-teal-400' : 'bg-teal-50 text-teal-600'}`}>
                    31.5204° N, 74.3587° E
                  </span>
                </div>
              </div>

              {/* Right Map side */}
              <div className="w-full md:w-[45%] h-[200px] md:h-auto min-h-[200px] relative overflow-hidden border-t md:border-t-0 md:border-l border-slate-200 dark:border-[#22314d]">
                <iframe
                  title="Lahore, Pakistan Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108841.22384784462!2d74.24138139589886!3d31.520369595856424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391901b4e0174081%3A0x2b2f1ca99747193c!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1719700000000!5m2!1sen!2s"
                  className={`w-full h-full border-0 absolute inset-0 transition-all duration-300 ${isDark
                      ? 'invert-[90%] hue-rotate-[180deg] grayscale-[30%] contrast-[110%] brightness-[95%]'
                      : 'grayscale-[15%] contrast-[100%]'
                    }`}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                {/* Floating 3D Avatar Head sitting on the map! */}
                <div className="absolute top-4 left-4 z-20 pointer-events-none select-none transition-transform duration-300 hover:scale-110">
                  <img
                    src="/logo/ficon.webp"
                    className="w-12 h-12 rounded-full border-[3px] border-white dark:border-slate-800 shadow-2xl"
                    alt="Ahmad Avatar"
                  />
                </div>
              </div>
            </div>

            {/* ROW 1: Col 3: Side-by-Side Flag & Pronunciation Container */}
            <div className="lg:col-span-1 grid grid-cols-2 gap-4 min-h-[250px]">
              {/* Flag Card */}
              <div className={`p-4 rounded-3xl border flex flex-col justify-between relative overflow-visible transition-all duration-300 group shadow-sm hover:shadow-md
                ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
              >
                {/* Wavy Ribbon Flag sticker hanging from the top */}
                <div
                  onClick={() => setFlagIndex((prev) => (prev === 0 ? 1 : 0))}
                  className="absolute -top-7 right-5 w-14 h-20 z-20 cursor-pointer drop-shadow-md overflow-visible select-none pointer-events-auto hover:scale-110 active:scale-95 transition-transform duration-200"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={flagIndex}
                      initial={{ opacity: 0, rotateY: -90, scale: 0.9 }}
                      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                      exit={{ opacity: 0, rotateY: 90, scale: 0.9 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="w-full h-full"
                    >
                      {flagIndex === 0 ? (
                        /* Pakistan Flag */
                        <img src="/logo/pak.webp" alt="Pakistan Flag" className="w-full h-full object-contain" />
                      ) : (
                        /* Palestine Flag */
                        <img src="/logo/Pal.webp" alt="Palestine Flag" className="w-full h-full object-contain" />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-wide uppercase text-slate-400 dark:text-slate-500 block mb-2">Identity</span>
                  <p className="text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-100">
                    I'm a Web & Application builder & Developer, and my pronouns are <strong className="text-brand-pink">he/him</strong>.
                  </p>
                </div>
                <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                  I love creating inclusive spaces on the web.
                </p>
              </div>

              {/* Pronunciation Card */}
              <div className={`p-4 rounded-3xl border flex flex-col justify-between transition-all duration-300 group shadow-sm hover:shadow-md
                ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-base font-extrabold tracking-wide font-mono text-teal-500">/ɑːh.mæd/</span>
                  <button
                    onClick={speakName}
                    className={`p-2 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-sm
                      ${isDark ? 'bg-slate-800/80 text-slate-200 hover:bg-slate-700/80' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                    title="Listen to pronunciation"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <p className="text-xs font-semibold mb-1 text-slate-800 dark:text-slate-100">"Ah-mud"</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Click the speaker to hear how it sounds.</p>
                </div>
              </div>
            </div>

            {/* ROW 2: Col 1: Keyboard Synthesizer Card */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between min-h-[250px] transition-all duration-300 group shadow-sm hover:shadow-md
              ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
            >
              <div className="flex gap-2">
                {['Q', 'W', 'E', 'R'].map(key => (
                  <button key={key} onClick={() => playClick(key)}
                    className={`w-11 h-11 rounded-xl font-bold font-outfit text-xs flex items-center justify-center border-b-[4px] active:border-b-0 active:translate-y-[4px] transition-all duration-75 shadow-sm
                      ${pressedKey === key ? 'border-b-0 translate-y-[4px]' : ''}
                      ${isDark ? 'bg-slate-800 border-slate-950 text-slate-200 hover:bg-slate-700/90' : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'}`}
                  >{key}</button>
                ))}
              </div>
              <div className="mt-4 flex justify-between items-end gap-3">
                <div>
                  <p className="text-sm font-semibold mb-1 text-slate-800 dark:text-slate-100">Open Source Packages</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    I build modular utilities downloaded <span className="text-brand-pink font-semibold">100,000+ times</span> monthly on NPM. Click keycaps to hear them click!
                  </p>
                </div>
                <img src="/logo/box.webp" className="w-14 h-14 object-contain shrink-0 mb-1" alt="NPM Package Box" />
              </div>
            </div>

            {/* ROW 2: Col 2: Height Card */}
            <div className={`p-6 rounded-3xl border flex items-center gap-6 min-h-[250px] transition-all duration-300 group shadow-sm hover:shadow-md
              ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
            >
              {/* Stick figure SVG illustration */}
              <div className="w-10 h-20 shrink-0 flex items-center justify-center opacity-85">
                <svg viewBox="0 0 40 100" className="w-full h-full stroke-current text-slate-400 dark:text-slate-500" strokeWidth="3" fill="none">
                  <circle cx="20" cy="18" r="8" />
                  <line x1="20" y1="26" x2="20" y2="55" />
                  <path d="M 5,35 Q 20,30 35,35" />
                  <line x1="20" y1="55" x2="10" y2="85" />
                  <line x1="20" y1="55" x2="30" y2="85" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider leading-none mb-1.5">Height</h4>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  I'm 185cm tall. For some reason, this surprises a lot of people. 😅
                </p>
              </div>
            </div>

            {/* ROW 2 & 3: Col 3: Generative Art Machine (spans 2 rows) */}
            <div className={`lg:row-span-2 p-6 rounded-3xl border flex flex-col justify-between min-h-[526px] transition-all duration-300 group shadow-sm hover:shadow-md
              ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-brand-violet" />
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-400">Interactive Toy</span>
                </div>
                <h3 className="text-lg font-bold mb-3 text-slate-800 dark:text-slate-100">Generative Art Machine</h3>
                <div className={`relative aspect-square rounded-2xl overflow-hidden mb-5 border ${isDark ? 'bg-slate-955 bg-[#0b101b] border-slate-800' : 'bg-slate-50 border-slate-150'}`}>
                  <canvas ref={canvasRef} width="220" height="220" className="w-full h-full object-contain" />
                </div>
              </div>
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-400">
                    <span>Speed</span><span>{artParams.speed}</span>
                  </div>
                  <input type="range" min="0" max="6" step="1" value={artParams.speed}
                    onChange={e => setArtParams(p => ({ ...p, speed: +e.target.value }))}
                    className="w-full accent-brand-violet cursor-pointer h-1 rounded-lg bg-slate-200 dark:bg-slate-800"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-400">
                    <span>Frequency</span><span>{artParams.freq}</span>
                  </div>
                  <input type="range" min="1" max="10" step="1" value={artParams.freq}
                    onChange={e => setArtParams(p => ({ ...p, freq: +e.target.value }))}
                    className="w-full accent-brand-violet cursor-pointer h-1 rounded-lg bg-slate-200 dark:bg-slate-800"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Drag sliders to manipulate the generative spiral!</p>
              </div>
            </div>

            {/* ROW 3: Col 1: Cat Card */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between min-h-[250px] relative overflow-visible transition-all duration-300 group shadow-sm hover:shadow-md
              ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
            >
              {/* Cute peeking star-cat sticker */}
              <div className="absolute -left-8 bottom-3 w-20 h-20 pointer-events-none select-none z-20 drop-shadow-lg">
                <img src="/logo/star-cat-head.svg" alt="Star Cat" className="w-full h-full object-contain" />
              </div>

              <div>
                <span className="text-xs font-bold tracking-wide uppercase text-slate-400 dark:text-slate-500 block mb-4">Companion</span>
                <p className="text-sm font-semibold mb-1 text-slate-800 dark:text-slate-100">Cat person with allergies</p>
              </div>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 pl-4">
                In a cruel twist of fate, I'm a cat person who is highly allergic to cats. I make up for it with cat t-shirts.
              </p>
            </div>

            {/* ROW 3: Col 2: Desk Setup Card */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between min-h-[250px] overflow-hidden relative group transition-all duration-300 shadow-sm hover:shadow-md
              ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
            >
              <div className="w-full h-28 rounded-2xl overflow-hidden mb-3 border border-slate-250/50 dark:border-slate-800/50">
                <img src="/about_desk_setup.webp" alt="Desk setup"
                  loading="lazy" decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <h3 className="text-sm font-bold mb-1 text-slate-800 dark:text-slate-100">Cozy workspace setup</h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Vertical secondary monitor, split mechanical keyboard, and studio speakers for focused build sessions.
                </p>
              </div>
            </div>

            {/* ROW 4: Col 1 & 2: Public Speaking Card */}
            <div className={`lg:col-span-2 p-6 rounded-3xl border flex flex-col md:flex-row justify-between min-h-[280px] overflow-hidden relative group transition-all duration-300 shadow-sm hover:shadow-md
              ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-350'}`}
            >
              <div className="flex-1 pr-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-3 text-slate-800 dark:text-slate-100">Speaking at Conferences</h3>
                  <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed mb-4">
                    I love sharing CSS techniques, whimsical design details, and layout algorithms with the community. Here are some of my favorite talks:
                  </p>
                  <ul className="text-xs flex flex-col gap-2 text-slate-550 dark:text-slate-400">
                    {['The Secret Mechanisms of CSS', 'The Case for Whimsy', 'Explorable Explanations with React'].map(t => (
                      <li key={t} className="flex items-center gap-1.5 hover:text-brand-violet transition-colors">
                        <span className="text-brand-pink font-bold">⚡</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="w-full md:w-[45%] h-36 md:h-full rounded-2xl overflow-hidden mt-3 md:mt-0 border border-slate-200/50 dark:border-slate-800/50 shrink-0">
                <img src="/about_conference_talk.webp" alt="Conference Talk"
                  loading="lazy" decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* ROW 4: Col 3: Education & Courses Card */}
            <div className={`p-6 rounded-3xl border flex flex-col justify-between min-h-[280px] relative overflow-hidden transition-all duration-300 group shadow-sm hover:shadow-md
              ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
            >
              <div className="z-10 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-base font-bold mb-2 text-slate-800 dark:text-slate-100">Developer Educator</h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mb-3">
                    My approach is highly interactive—you'll build intuition through exercise-driven learning.
                  </p>
                  <p className="text-[10px] font-semibold text-slate-550 dark:text-slate-400 mb-2">
                    <span className="text-brand-pink font-bold">10,000+ developers</span> taught:
                  </p>
                  <ul className="flex flex-col gap-1 text-[11px] text-slate-555 dark:text-slate-400 font-semibold pl-1">
                    <li className="hover:text-brand-violet transition-colors">➔ The Joy of React</li>
                    <li className="hover:text-brand-violet transition-colors">➔ CSS for JS Developers</li>
                    <li className="hover:text-brand-violet transition-colors">➔ Whimsical Animations</li>
                  </ul>
                </div>

                {/* Joy of React circle image */}
                <div className="flex justify-end pr-1 pt-2">
                  <img
                    src="/logo/joy-circle.webp"
                    alt="Joy of React"
                    className="w-28 h-28 object-contain drop-shadow-md hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Orbit keyframe & flag wave styles */}
      <style>{`
        @keyframes spin {
          0% { transform: rotateX(65deg) rotateY(-15deg) rotateZ(0deg); }
          100% { transform: rotateX(65deg) rotateY(-15deg) rotateZ(360deg); }
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translate(50px) rotate(0deg); }
          100% { transform: rotate(360deg) translate(50px) rotate(-360deg); }
        }
      `}</style>

    </div>
  );
};
