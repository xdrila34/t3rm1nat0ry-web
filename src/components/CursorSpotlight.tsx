import { useEffect, useState } from 'react';
import { prefersReducedMotion, supportsFinePointer } from '@/hooks/useScrollReveal';

/**
 * Desktop cursor spotlight driven by CSS variables (--mx, --my, --spot-opacity)
 * updated via the central ScrollController pointermove listener.
 * Automatically disabled on touch devices and reduced motion.
 */
const CursorSpotlight = () => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const update = () => {
      setEnabled(!prefersReducedMotion() && supportsFinePointer());
    };
    update();

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    motionMq.addEventListener('change', update);
    pointerMq.addEventListener('change', update);
    return () => {
      motionMq.removeEventListener('change', update);
      pointerMq.removeEventListener('change', update);
    };
  }, []);

  if (!enabled) return null;

  return <div aria-hidden="true" className="cursor-spotlight" />;
};

export default CursorSpotlight;
