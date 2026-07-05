import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Check, Mail, User, MessageSquare, Briefcase, ChevronDown, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const SERVICES = [
  { value: '', label: 'What are you interested in?' },
  { value: 'frontend', label: '🎨 Frontend Development' },
  { value: 'backend', label: '⚙️ Backend Development' },
  { value: 'fullstack', label: '🚀 Full Stack Development' },
  { value: 'software', label: '💻 Custom Software Development' },
  { value: 'app', label: '📱 App Development' },
  { value: 'animation', label: '✨ Web Animations & 3D' },
  { value: 'consulting', label: '🤝 Tech Consulting' },
  { value: 'other', label: '💬 Something Else' },
];

export const Contact = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [result, setResult] = useState('idle'); // idle | loading | success | error
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setResult('loading');

    const data = new FormData();
    data.append('access_key', '692cc5d8-2c6b-4462-b533-cae563ead075');
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('message', `[Interested in: ${formData.service || 'Not specified'}]\n\n${formData.message}`);

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      setResult(json.success ? 'success' : 'error');
      if (json.success) setFormData({ name: '', email: '', service: '', message: '' });
    } catch {
      setResult('error');
    }
  };

  /* ── Cloud palette (same as Hero / About) ─────────────────── */
  const C = isDark
    ? { sky1: '#08111e', sky2: '#121214', c1: '#1a2d43', c2: '#142234', c3: '#0f1c2a', c4: '#0b1520', c5: '#07101a' }
    : { sky1: '#60b8d8', sky2: '#ffffff', c1: '#cce7f5', c2: '#ddf1fa', c3: '#edf8fd', c4: '#f6fbff', c5: '#ffffff' };

  return (
    <section
      id="contact"
      className={`relative w-full overflow-hidden transition-colors duration-300 font-outfit ${isDark ? 'text-slate-100' : 'text-slate-800'}`}
    >
      {/* ── Sky background ──────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${isDark ? '#0b101b' : '#f0f9ff'} 0%, ${isDark ? '#0b101b' : '#e8f5fc'} 100%)`,
          zIndex: 0,
        }}
      />

      {/* ── Decorative floating blobs ────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-20 dark:opacity-10"
          style={{
            background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
            top: '-120px', left: '-100px',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-15 dark:opacity-10"
          style={{
            background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)',
            bottom: '0px', right: '-80px',
          }}
        />
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-24">

        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-flex items-center gap-2 font-outfit font-extrabold tracking-wider text-xs uppercase text-brand-violet border border-brand-violet/30 px-4 py-1.5 rounded-full mb-5"
            style={{ background: isDark ? 'rgba(124,58,237,0.08)' : 'rgba(124,58,237,0.05)' }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Get In Touch
          </span>
          <h2 className="font-outfit font-extrabold text-4xl md:text-5xl tracking-tight leading-tight mb-4 bg-gradient-to-r from-slate-900 via-brand-indigo to-brand-violet dark:from-white dark:via-purple-300 dark:to-indigo-300 bg-clip-text text-transparent">
            Let's Build Something<br />Amazing Together
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base max-w-lg mx-auto leading-relaxed">
            Have a project in mind? Drop me a message and I'll get back to you within 24 hours.
          </p>
        </motion.div>

        {/* ── Two-column layout ─────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Left info column */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-6"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Info cards */}
            {[
              {
                icon: <Mail className="w-5 h-5 text-brand-violet" />,
                title: 'Email Me',
                sub: 'ahmadalidevs57@gmail.com',
                desc: 'Best way to reach me for project discussions.',
              },
              {
                icon: <Briefcase className="w-5 h-5 text-teal-500" />,
                title: 'Available For',
                sub: 'Freelance & Contracts',
                desc: 'Open to new projects starting August 2025.',
              },
              {
                icon: <MessageSquare className="w-5 h-5 text-brand-pink" />,
                title: 'Response Time',
                sub: 'Within 24 hours',
                desc: 'I reply to every message personally.',
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                className={`flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-md
                  ${isDark ? 'bg-[#131b2e] border-[#22314d] hover:border-[#2e4266]' : 'bg-white border-slate-200/80 hover:border-slate-300'}`}
              >
                <div className={`p-2.5 rounded-xl shrink-0 ${isDark ? 'bg-slate-800/80' : 'bg-slate-100'}`}>
                  {card.icon}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-0.5">{card.title}</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-0.5">{card.sub}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right form column */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={`rounded-3xl border p-8 shadow-sm transition-all duration-300
              ${isDark ? 'bg-[#131b2e] border-[#22314d]' : 'bg-white border-slate-200/80'}`}
            >
              <AnimatePresence mode="wait">
                {result === 'success' ? (
                  /* ── Success state ── */
                  <motion.div
                    key="success"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="flex flex-col items-center justify-center gap-5 py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                      className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30"
                    >
                      <Check className="w-8 h-8 text-white" strokeWidth={3} />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-extrabold mb-2 text-slate-800 dark:text-slate-100">Message Sent! 🎉</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                        Thanks for reaching out! I'll get back to you within 24 hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setResult('idle')}
                      className="text-xs font-semibold text-brand-violet hover:underline"
                    >
                      Send another message →
                    </button>
                  </motion.div>
                ) : (
                  /* ── Form ── */
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5"
                  >
                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                          <User className="w-3 h-3" /> Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Ahmad"
                          className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200
                            focus:ring-2 focus:ring-brand-violet focus:border-transparent
                            ${isDark
                              ? 'bg-slate-900/60 border-slate-700 text-slate-100 placeholder-slate-600'
                              : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                            }`}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                          <Mail className="w-3 h-3" /> Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@email.com"
                          className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200
                            focus:ring-2 focus:ring-brand-violet focus:border-transparent
                            ${isDark
                              ? 'bg-slate-900/60 border-slate-700 text-slate-100 placeholder-slate-600'
                              : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                            }`}
                        />
                      </div>
                    </div>

                    {/* Service dropdown */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                        <Briefcase className="w-3 h-3" /> Interested In
                      </label>
                      <div className="relative">
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 pr-10 rounded-xl text-sm border outline-none appearance-none transition-all duration-200
                            focus:ring-2 focus:ring-brand-violet focus:border-transparent cursor-pointer
                            ${isDark
                              ? 'bg-slate-900/60 border-slate-700 text-slate-100'
                              : 'bg-slate-50 border-slate-200 text-slate-800'
                            }
                            ${!formData.service ? 'text-slate-400 dark:text-slate-600' : ''}`}
                        >
                          {SERVICES.map(s => (
                            <option key={s.value} value={s.value} disabled={s.value === ''}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                        <MessageSquare className="w-3 h-3" /> Your Message
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, timeline, budget — anything that helps me understand what you need..."
                        className={`w-full px-4 py-3 rounded-xl text-sm border outline-none resize-none transition-all duration-200
                          focus:ring-2 focus:ring-brand-violet focus:border-transparent
                          ${isDark
                            ? 'bg-slate-900/60 border-slate-700 text-slate-100 placeholder-slate-600'
                            : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                          }`}
                      />
                    </div>

                    {/* Error message */}
                    {result === 'error' && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-red-500 dark:text-red-400 font-semibold"
                      >
                        ⚠️ Something went wrong. Please try again or email me directly.
                      </motion.p>
                    )}

                    {/* Submit button */}
                    <motion.button
                      type="submit"
                      disabled={result === 'loading'}
                      whileHover={{ scale: result === 'loading' ? 1 : 1.02 }}
                      whileTap={{ scale: result === 'loading' ? 1 : 0.97 }}
                      className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5
                        transition-all duration-300 shadow-lg
                        ${result === 'loading'
                          ? 'bg-brand-violet/60 cursor-not-allowed text-white/70'
                          : 'bg-gradient-to-r from-brand-violet to-brand-indigo hover:from-brand-pink hover:to-brand-violet text-white shadow-brand-violet/30 hover:shadow-brand-violet/50'
                        }`}
                    >
                      {result === 'loading' ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </motion.button>

                    <p className="text-[11px] text-slate-400 dark:text-slate-600 text-center">
                      No spam. Your information stays private and is only used to reply to your message.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
