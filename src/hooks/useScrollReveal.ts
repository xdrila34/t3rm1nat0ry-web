import { useEffect, useRef, useState } from 'react';
import { scrollController, type ScrollFrameState } from '@/lib/scrollController';
import type { StationId } from '@/lib/stations';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function supportsFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/**
 * Observes an element once via IntersectionObserver and adds reveal visibility.
 * Never re-hides on scroll up, and opens immediately when prefers-reduced-motion is set.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, visible]);

  return { ref, visible };
}

/**
 * Subscribes a lightweight component (such as Nav active state or JourneyProgress)
 * to active station transitions without re-rendering on every scroll pixel.
 */
export function useActiveStation(): StationId {
  const [active, setActive] = useState<StationId>('home');

  useEffect(() => {
    let last = scrollController.getState().activeStation;
    setActive(last);

    return scrollController.subscribe((s: ScrollFrameState) => {
      if (s.activeStation !== last) {
        last = s.activeStation;
        setActive(last);
      }
    });
  }, []);

  return active;
}
