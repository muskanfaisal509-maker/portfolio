import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';

// Code-split the heavy Three.js/react-three-fiber bundle into its own chunk.
// ModelCanvas.jsx exports a named `ModelCanvas`, so map it to a default export.
const ModelCanvas = lazy(() =>
  import('./ModelCanvas').then((m) => ({ default: m.ModelCanvas }))
);

// Lightweight skeleton shown before the model chunk + GLB start loading.
const Skeleton = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-brand-violet border-t-transparent rounded-full animate-spin opacity-70" />
  </div>
);

/**
 * Mounts the 3D <ModelCanvas> only once the wrapper scrolls near the viewport.
 * This defers both the JS chunk download AND the multi-MB .glb fetch until the
 * user actually approaches the model, instead of on initial page load.
 */
export const LazyModelCanvas = ({ rootMargin = '200px', ...props }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    // Fallback for environments without IntersectionObserver: just load it.
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, rootMargin]);

  return (
    <div ref={ref} className="w-full h-full">
      {inView ? (
        <Suspense fallback={<Skeleton />}>
          <ModelCanvas {...props} />
        </Suspense>
      ) : (
        <Skeleton />
      )}
    </div>
  );
};
