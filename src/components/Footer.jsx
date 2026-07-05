import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Twitter, Linkedin, Youtube, Send, Check, Mail, User, MessageSquare, Briefcase, ChevronDown, Phone } from 'lucide-react';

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

export const Footer = () => {
  const [result, setResult] = useState('idle'); // idle | loading | success | error
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' });

  const handleChange = (e) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setResult('loading');

    const data = new FormData();
    data.append('access_key', '692cc5d8-2c6b-4462-b533-cae563ead075');
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('message', `[Interested in: ${formData.service || 'Not specified'}]\n[Phone: ${formData.phone || 'Not provided'}]\n\n${formData.message}`);

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      setResult(json.success ? 'success' : 'error');
      if (json.success) setFormData({ name: '', email: '', service: '', message: '' });
    } catch {
      setResult('error');
    }
  };

  /* shared input class helper */
  const inputCls = `w-full px-4 py-2.5 rounded-xl text-sm border outline-none transition-all duration-200
    focus:ring-2 focus:ring-brand-violet focus:border-transparent
    bg-white/10 dark:bg-slate-950/40 border-sky-200 dark:border-slate-700
    text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600`;

  return (
    <footer
      id="contact"
      className="w-full bg-[#d6eff8] dark:bg-[#1b2230] text-slate-800 dark:text-slate-200 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-52 pb-12">

        {/* ── Top row: Contact form + Social badge ─────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start
                        border-b border-sky-200/50 dark:border-slate-800/40 pb-14">

          {/* Left — branding + mini info */}
          <div className="flex flex-col gap-5">
            <span className="font-outfit font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
              Let's Work<span className="text-brand-violet"> Together</span>
            </span>
            <p className="text-[14px] font-medium text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
              Have a project in mind? Fill in the form and I'll get back to you within 24 hours — personally.
            </p>

            {/* Quick info pills */}
            <div className="flex flex-col gap-2.5 mt-1">
              {[
                { icon: <Mail className="w-3.5 h-3.5 shrink-0" />, text: 'ahmadalidevs57@gmail.com' },
                { icon: <Briefcase className="w-3.5 h-3.5 shrink-0" />, text: 'Open for Freelance & Contracts' },
                { icon: <MessageSquare className="w-3.5 h-3.5 shrink-0" />, text: 'Replies within 24 hrs' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span className="text-brand-violet">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-2 mt-2">
              {[
                { icon: <Github className="w-4 h-4" />, href: 'https://github.com' },
                { icon: <Twitter className="w-4 h-4" />, href: 'https://twitter.com' },
                { icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com' },
                { icon: <Youtube className="w-4 h-4" />, href: 'https://youtube.com' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white/40 dark:bg-slate-900/30
                             border border-sky-200/50 dark:border-slate-800
                             text-slate-600 dark:text-slate-300
                             hover:text-brand-violet hover:border-brand-violet
                             hover:bg-white dark:hover:bg-slate-900 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Contact form */}
          <AnimatePresence mode="wait">
            {result === 'success' ? (
              <motion.div
                key="success"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                className="flex flex-col items-center justify-center gap-4 py-12 text-center
                           rounded-2xl border border-sky-200/50 dark:border-slate-800
                           bg-white/40 dark:bg-slate-950/30"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                  className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/25"
                >
                  <Check className="w-7 h-7 text-white" strokeWidth={3} />
                </motion.div>
                <div>
                  <h3 className="text-lg font-extrabold mb-1 text-slate-800 dark:text-slate-100">Message Sent! 🎉</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                    Thanks! I'll reply within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => setResult('idle')}
                  className="text-xs font-semibold text-brand-violet hover:underline"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-3.5"
              >
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                      <User className="w-3 h-3" /> Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ahmad"
                      className={inputCls}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                      <Mail className="w-3 h-3" /> Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <Phone className="w-3 h-3" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 300 0000000"
                    className={inputCls}
                  />
                </div>

                {/* Service dropdown */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <Briefcase className="w-3 h-3" /> Interested In
                  </label>
                  <div className="relative">
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`${inputCls} appearance-none pr-9 cursor-pointer
                        ${!formData.service ? 'text-slate-400 dark:text-slate-600' : ''}`}
                    >
                      {SERVICES.map(s => (
                        <option
                          key={s.value}
                          value={s.value}
                          disabled={s.value === ''}
                          className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
                        >
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <MessageSquare className="w-3 h-3" /> Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project — timeline, budget, or anything that helps..."
                    className={`${inputCls} resize-none`}
                  />
                </div>

                {/* Error */}
                {result === 'error' && (
                  <p className="text-xs text-red-500 font-semibold">
                    ⚠️ Something went wrong. Please try again.
                  </p>
                )}

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={result === 'loading'}
                  whileHover={{ scale: result === 'loading' ? 1 : 1.02 }}
                  whileTap={{ scale: result === 'loading' ? 1 : 0.97 }}
                  className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5
                    transition-all duration-300 shadow-lg
                    ${result === 'loading'
                      ? 'bg-brand-violet/50 cursor-not-allowed text-white/60'
                      : 'bg-brand-violet hover:bg-brand-pink text-white shadow-brand-violet/20 hover:shadow-brand-violet/40'
                    }`}
                >
                  {result === 'loading' ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* ── Link columns ─────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-sm">

          <div className="flex flex-col gap-3">
            <h4 className="font-outfit font-bold uppercase tracking-wider
                           text-slate-500 dark:text-slate-400 text-xs">
              Browse Categories
            </h4>
            <ul className="flex flex-col gap-2 font-medium text-slate-600 dark:text-slate-300">
              {['CSS Layouts', 'React Components', 'SVG Animation', 'JavaScript Core'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-brand-violet transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-outfit font-bold uppercase tracking-wider
                           text-slate-500 dark:text-slate-400 text-xs">
              Popular Courses
            </h4>
            <ul className="flex flex-col gap-2 font-medium text-slate-600 dark:text-slate-300">
              {['CSS for JS Devs', 'Joy of React', 'Three.js Masterclass'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-brand-violet transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-outfit font-bold uppercase tracking-wider
                           text-slate-500 dark:text-slate-400 text-xs">
              General
            </h4>
            <ul className="flex flex-col gap-2 font-medium text-slate-600 dark:text-slate-300">
              {['About Me', 'RSS Feed', 'Contact Dev', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-brand-violet transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-outfit font-bold uppercase tracking-wider
                           text-slate-500 dark:text-slate-400 text-xs">
              Follow Me
            </h4>
            <div className="flex gap-2">
              {[
                { icon: <Github className="w-4 h-4" />, href: 'https://github.com' },
                { icon: <Twitter className="w-4 h-4" />, href: 'https://twitter.com' },
                { icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com' },
                { icon: <Youtube className="w-4 h-4" />, href: 'https://youtube.com' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-white/40 dark:bg-slate-900/30
                             border border-sky-200/50 dark:border-slate-800
                             text-slate-700 dark:text-slate-300
                             hover:text-brand-violet hover:border-brand-violet
                             hover:bg-white dark:hover:bg-slate-900 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4
                        border-t border-sky-200/30 dark:border-slate-800/20 pt-8
                        text-xs text-slate-500 dark:text-slate-500 font-medium">
          <span>© {new Date().getFullYear()} Ahmad.Devs. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Cookies Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
