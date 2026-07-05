import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sun, Moon, Github, Menu, X, Home, Briefcase, BookOpen, Mail, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { label: 'Home',    path: '/',        icon: Home,      sectionId: null      },
  { label: 'Work',    path: '/work',    icon: Briefcase, sectionId: 'work'    },
  { label: 'Blogs',   path: '/blogs',   icon: BookOpen,  sectionId: 'blogs'   },
  { label: 'About',   path: '/about',   icon: User,      sectionId: null      },
  { label: 'Contact', path: '/contact', icon: Mail,      sectionId: 'contact' },
];

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const navigate  = useNavigate();
  const location  = useLocation();

  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled,    setScrolled]    = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  /* ── Derive active link from pathname + scroll section ── */
  const activeLink = (() => {
    if (location.pathname === '/about')   return 'About';
    if (location.pathname !== '/')        return 'Home';
    // On home page, use scroll-detected section
    return activeSection;
  })();

  /* ── IntersectionObserver for scroll sections ── */
  useEffect(() => {
    if (location.pathname !== '/') return;

    const SECTION_IDS = ['contact', 'blogs', 'work'];
    const observers = [];

    // Track which sections are visible
    const visibleSections = new Map();

    const updateActive = () => {
      // Priority order: contact > blogs > work > Home
      for (const id of SECTION_IDS) {
        if (visibleSections.get(id)) {
          const link = NAV_LINKS.find(l => l.sectionId === id);
          if (link) {
            setActiveSection(link.label);
            // Update URL to /work, /blogs, /contact (clean paths, no hash)
            window.history.replaceState(null, '', `/${id}`);
            return;
          }
        }
      }
      setActiveSection('Home');
      window.history.replaceState(null, '', '/');
    };

    SECTION_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          visibleSections.set(id, entry.isIntersecting);
          updateActive();
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, [location.pathname]);

  /* ── handle nav clicks ── */
  const handleNav = (e, link) => {
    e.preventDefault();
    setMobileOpen(false);

    // Section-scroll links: /work, /blogs, /contact
    const SCROLL_MAP = { '/work': 'work', '/blogs': 'blogs', '/contact': 'contact' };
    const sectionId = SCROLL_MAP[link.path];

    if (sectionId) {
      if (location.pathname === '/' || Object.keys(SCROLL_MAP).includes(location.pathname)) {
        // Already on home (or a scroll-URL) — just scroll
        if (location.pathname !== '/') {
          // navigate to home first so the section exists in DOM
          window.history.replaceState(null, '', '/');
        }
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      } else {
        // On a real separate page (/about) — go home then scroll
        navigate('/');
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
      return;
    }

    // Normal path navigation (/ or /about)
    navigate(link.path);
    window.scrollTo(0, 0);
  };

  /* scroll-detect */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-[100] px-5 py-3"
      >
        {/* ── Main bar ─────────────────────────────────────────── */}
        <div
          className={`
            max-w-6xl mx-auto flex items-center justify-between gap-4
            rounded-2xl px-4 py-2.5 transition-all duration-300
            ${scrolled
              ? isDark
                ? 'bg-slate-950/30 border border-white/10 shadow-2xl shadow-black/45 backdrop-blur-lg'
                : 'bg-white/30 border border-white/40 shadow-2xl shadow-slate-300/25 backdrop-blur-lg'
              : isDark
                ? 'bg-slate-950/15 border border-white/5 backdrop-blur-md'
                : 'bg-white/15 border border-white/20 backdrop-blur-md'
            }
          `}
        >
          {/* ══ Logo ════════════════════════════════════════════ */}
          <motion.a
            href="/"
            onClick={(e) => handleNav(e, { path: '/' })}
            className="flex items-center gap-2.5 shrink-0"
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 340, damping: 22 }}
          >
            <img
              src="/logo/Ahmad Devs.webp"
              alt="Ahmad Devs"
              className="h-9 w-auto object-contain"
            />
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-outfit font-extrabold text-[15px] tracking-tight text-slate-900 dark:text-white">
                Ahmad<span className="text-teal-500">.</span>Devs
              </span>
              <span className="text-[10px] font-medium tracking-widest uppercase text-slate-400 dark:text-slate-500">
                Hey, Welcome
              </span>
            </div>
          </motion.a>

          {/* ══ Nav links pill (desktop) ═════════════════════════ */}
          <nav
            className={`
              hidden md:flex items-center gap-1 px-2 py-1 rounded-xl
              ${isDark
                ? 'bg-white/5 border border-white/5 backdrop-blur-md'
                : 'bg-slate-900/5 border border-black/5 backdrop-blur-md'
              }
            `}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <a
                  key={link.label}
                  href={link.path}
                  onClick={(e) => handleNav(e, link)}
                  className={`
                    relative px-4 py-1.5 rounded-lg text-[13.5px]
                    font-outfit font-semibold tracking-wide
                    transition-colors duration-200 select-none
                    ${isActive
                      ? isDark ? 'text-white' : 'text-slate-900'
                      : isDark
                        ? 'text-slate-400 hover:text-white'
                        : 'text-slate-500 hover:text-slate-900'
                    }
                  `}
                >
                  {/* Sliding active background */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className={`absolute inset-0 rounded-lg ${
                        isDark
                          ? 'bg-white/10'
                          : 'bg-white/70 shadow-sm'
                      }`}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* ══ Right icons ══════════════════════════════════════ */}
          <div className="flex items-center gap-1.5 shrink-0">

            {/* Search — expands on click */}
            <AnimatePresence mode="wait">
              {searchOpen ? (
                <motion.div
                  key="input"
                  initial={{ width: 36, opacity: 0 }}
                  animate={{ width: 180, opacity: 1 }}
                  exit={{    width: 36, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="flex items-center relative"
                >
                  <Search className="w-4 h-4 absolute left-2.5 text-slate-400 z-10" />
                  <input
                    autoFocus
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onBlur={() => { setSearchOpen(false); setSearchQuery(''); }}
                    placeholder="Search..."
                    className={`
                      w-full pl-8 pr-3 py-1.5 text-[13px] rounded-xl outline-none border
                      ${isDark
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      }
                    `}
                  />
                </motion.div>
              ) : (
                <motion.button
                  key="btn"
                  onClick={() => setSearchOpen(true)}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  title="Search"
                  className={`p-2 rounded-xl transition-colors ${
                    isDark
                      ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Search className="w-[18px] h-[18px]" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Divider */}
            <div className={`h-5 w-px mx-0.5 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`} />

            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92, rotate: 18 }}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className={`p-2 rounded-xl transition-colors ${
                isDark
                  ? 'text-amber-400 hover:bg-slate-800'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {isDark
                ? <Sun  className="w-[18px] h-[18px]" />
                : <Moon className="w-[18px] h-[18px]" />
              }
            </motion.button>

            {/* GitHub */}
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              title="GitHub"
              className={`p-2 rounded-xl transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Github className="w-[18px] h-[18px]" />
            </motion.a>

            {/* Mobile hamburger */}
            <motion.button
              onClick={() => setMobileOpen(v => !v)}
              whileTap={{ scale: 0.9 }}
              className={`md:hidden p-2 rounded-xl transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* ── Mobile dropdown ───────────────────────────────────── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0,  scale: 1    }}
              exit={{    opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className={`
                max-w-6xl mx-auto mt-2 rounded-2xl border overflow-hidden
                ${isDark
                  ? 'bg-slate-950/95 border-slate-800 backdrop-blur-xl'
                  : 'bg-white/97 border-slate-200 backdrop-blur-xl shadow-xl'
                }
              `}
            >
              {NAV_LINKS.map(({ label, path, icon: Icon }, idx) => (
                <motion.a
                  key={label}
                  href={path}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => handleNav(e, { path, label })}
                  className={`
                    flex items-center gap-3 px-5 py-3.5 text-[15px]
                    font-outfit font-semibold border-b last:border-0 transition-colors
                    ${isDark
                      ? 'border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900'
                      : 'border-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                    }
                    ${activeLink === label ? 'text-teal-500 dark:text-teal-400' : ''}
                  `}
                >
                  <Icon className="w-4 h-4 opacity-60" />
                  {label}
                  {activeLink === label && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-500" />
                  )}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};
