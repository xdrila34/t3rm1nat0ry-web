import { useEffect, useRef } from 'react';
import { prefersReducedMotion, supportsFinePointer } from '@/hooks/useScrollReveal';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Outer pull multiplier inside the ~105px proximity radius */
  strength?: number;
  /** Proximity detection radius in px around the button edge */
  radius?: number;
  children: React.ReactNode;
}

/**
 * Magnetic button with ~105px cursor proximity pull, smooth rAF spring/lerp,
 * and deeper inner-text parallax. Desktop fine-pointer only; click target & focus intact.
 */
const MagneticButton = ({
  strength = 0.28,
  radius = 105,
  className = '',
  style,
  children,
  disabled,
  ...props
}: MagneticButtonProps) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (disabled || prefersReducedMotion() || !supportsFinePointer()) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      if (btnRef.current) {
        btnRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }
      if (innerRef.current) {
        // Inner label translates ~1.35x further for tactile depth
        innerRef.current.style.transform = `translate3d(${(currentX * 0.38).toFixed(2)}px, ${(
          currentY * 0.38
        ).toFixed(2)}px, 0)`;
      }

      if (
        Math.abs(targetX - currentX) > 0.08 ||
        Math.abs(targetY - currentY) > 0.08 ||
        Math.abs(currentX) > 0.08 ||
        Math.abs(currentY) > 0.08
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        if (btnRef.current && targetX === 0 && targetY === 0) {
          btnRef.current.style.transform = '';
        }
        if (innerRef.current && targetX === 0 && targetY === 0) {
          innerRef.current.style.transform = '';
        }
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const el = btnRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      // Skip if button is outside viewport or hidden
      if (rect.width === 0 || rect.height === 0) return;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      // Distance from expanded proximity box around button
      const halfW = rect.width / 2 + radius * 0.55;
      const halfH = rect.height / 2 + radius * 0.55;

      if (Math.abs(dx) <= halfW && Math.abs(dy) <= halfH) {
        const distRatio = 1 - Math.min(1, Math.hypot(dx / halfW, dy / halfH) * 0.45);
        const maxPull = 12;
        targetX = Math.max(-maxPull, Math.min(maxPull, dx * strength * distRatio));
        targetY = Math.max(-maxPull, Math.min(maxPull, dy * strength * distRatio));
      } else {
        targetX = 0;
        targetY = 0;
      }
      schedule();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [disabled, radius, strength]);

  return (
    <button
      ref={btnRef}
      disabled={disabled}
      className={className}
      style={{ ...style, willChange: 'transform' }}
      {...props}
    >
      <span
        ref={innerRef}
        className="inline-flex items-center justify-center gap-2 pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        {children}
      </span>
    </button>
  );
};

export default MagneticButton;
