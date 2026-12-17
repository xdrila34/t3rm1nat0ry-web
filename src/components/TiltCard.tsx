import { useEffect, useRef } from 'react';
import { prefersReducedMotion, supportsFinePointer } from '@/hooks/useScrollReveal';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
}

/**
 * Desktop 3D perspective tilt card (8-10 deg) with smooth rAF interpolation,
 * moving cursor glare highlight, and subtle border spotlight glow.
 * Cleanly disabled on touch devices and prefers-reduced-motion.
 */
const TiltCard = ({
  children,
  className = '',
  style,
  maxTilt = 8.5,
}: TiltCardProps) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || prefersReducedMotion() || !supportsFinePointer()) return;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let targetLift = 0;
    let currentLift = 0;
    let targetGlare = 0;
    let currentGlare = 0;
    let mx = 50;
    let my = 50;
    let rafId = 0;

    const tick = () => {
      currentRx += (targetRx - currentRx) * 0.14;
      currentRy += (targetRy - currentRy) * 0.14;
      currentLift += (targetLift - currentLift) * 0.14;
      currentGlare += (targetGlare - currentGlare) * 0.16;

      el.style.transform = `perspective(1000px) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(
        2
      )}deg) translate3d(0, ${currentLift.toFixed(2)}px, 0)`;

      if (glareRef.current) {
        glareRef.current.style.opacity = currentGlare.toFixed(3);
        glareRef.current.style.background = `radial-gradient(380px circle at ${mx.toFixed(
          1
        )}% ${my.toFixed(1)}%, rgba(255,255,255,0.13), rgba(178,130,255,0.06) 35%, transparent 68%)`;
      }

      const settled =
        Math.abs(targetRx - currentRx) < 0.03 &&
        Math.abs(targetRy - currentRy) < 0.03 &&
        Math.abs(targetLift - currentLift) < 0.05 &&
        Math.abs(targetGlare - currentGlare) < 0.01;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        if (targetGlare === 0) {
          el.style.transform = '';
          el.style.removeProperty('--cmx');
          el.style.removeProperty('--cmy');
        }
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

      targetRy = (px - 0.5) * 2 * maxTilt;
      targetRx = (0.5 - py) * 2 * maxTilt;
      targetLift = -5;
      targetGlare = 1;
      mx = px * 100;
      my = py * 100;

      el.style.setProperty('--cmx', `${(e.clientX - rect.left).toFixed(1)}px`);
      el.style.setProperty('--cmy', `${(e.clientY - rect.top).toFixed(1)}px`);
      schedule();
    };

    const onPointerLeave = () => {
      targetRx = 0;
      targetRy = 0;
      targetLift = 0;
      targetGlare = 0;
      schedule();
    };

    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave);

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [maxTilt]);

  return (
    <div
      ref={cardRef}
      className={`relative card-tilt-surface ${className}`}
      style={{
        ...style,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {/* Moving cursor glare overlay */}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 opacity-0"
      />
      {children}
    </div>
  );
};

export default TiltCard;
