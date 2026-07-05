import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LazyModelCanvas } from './LazyModel';

export const WaveTransition = () => {
  const containerRef = useRef(null);

  // Track scroll position of this transition container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // As user scrolls down:
  // progress=0 -> model is pulled up (y = -220) behind the solid top fill.
  // progress=0.6 -> model slides down (y = 20) so head/shoulders hang down below the curves.
  const modelY = useTransform(scrollYProgress, [0, 0.65], [-220, 20], { clamp: true });

  return (
    <div 
      ref={containerRef} 
      className="relative w-full overflow-visible bg-[#d6eff8] dark:bg-[#1b2230] transition-colors duration-300 z-10" 
      style={{ height: '160px' }}
    >
      
      {/* 3D Model — z-20 (above container bg, behind front wave SVG) */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-20">
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative h-[1px]">
          <motion.div
            style={{ y: modelY }}
            className="absolute top-0 right-6 md:right-[10%] w-[200px] md:w-[250px] h-[280px] md:h-[320px] pointer-events-auto"
          >
            <LazyModelCanvas modelType="lower" autoRotate={false} />
          </motion.div>
        </div>
      </div>

      {/* Cloud Wave SVG — z-30 (ON TOP of model)
          Fills the TOP part of the transition area (0px to 80px) with solid page background (white/dark-gray)
          to completely hide the model's feet/legs. The curves dip down below 80px, revealing the model's head.
      */}
      <div className="absolute top-0 left-0 w-full overflow-hidden z-30 pointer-events-none">
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="block w-full h-[150px] md:h-[190px]"
        >
          {/* Back cloud layer (semi-transparent for depth) */}
          <path
            d="M 0,0 L 1440,0 L 1440,80 Q 1230,190 1020,80 Q 840,170 660,80 Q 480,190 300,80 Q 150,170 0,80 Z"
            className="fill-white dark:fill-[#121214] opacity-50 transition-colors duration-300"
          />
          {/* Front cloud layer (solid page background: white in light, brand-darkBg in dark) */}
          <path
            d="M 0,0 L 1440,0 L 1440,80 Q 1260,180 1080,80 Q 900,180 720,80 Q 540,180 360,80 Q 180,180 0,80 Z"
            className="fill-white dark:fill-[#121214] transition-colors duration-300"
          />
        </svg>
      </div>

    </div>
  );
};
