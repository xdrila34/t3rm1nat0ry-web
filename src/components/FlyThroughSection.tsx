import { useEffect, useRef } from 'react';
import { scrollController } from '@/lib/scrollController';
import { STATIONS, type StationId } from '@/lib/stations';

interface FlyThroughStageProps {
  stationId: StationId;
  enable3D: boolean;
  desktopTrackVh?: number;
  fallbackBandClass?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps a content section as a synchronized "station" along the 3D camera journey.
 * - In 3D mode: desktop uses a paced sticky runway whose opacity & Z-scale glide smoothly
 *   in sync with the central ScrollController without causing React re-renders.
 * - In 2D fallback / reduced-motion mode: renders cleanly in normal alternating Apple bands.
 */
const FlyThroughStage = ({
  stationId,
  enable3D,
  desktopTrackVh,
  fallbackBandClass = 'band-white',
  children,
  className = '',
}: FlyThroughStageProps) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const resolvedTrackVh =
    desktopTrackVh ?? STATIONS.find((s) => s.id === stationId)?.desktopTrackVh ?? 110;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    if (!enable3D) {
      el.style.opacity = '1';
      el.style.transform = '';
      el.style.pointerEvents = 'auto';
      return;
    }

    return scrollController.subscribe((state) => {
      const win = state.stations[stationId];
      if (!win || !stageRef.current) return;

      const vis = win.visibility;
      const phase = win.phase; // -1 approaching, 0 centered, +1 passed

      // Subtle depth glide: slightly small/below on approach, expands slightly as it exits
      const scale = phase < 0 ? 1 + phase * 0.04 : 1 + phase * 0.025;
      const translateY = phase < 0 ? -phase * 24 : -phase * 20;

      stageRef.current.style.opacity = vis.toFixed(3);
      stageRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(
        4
      )})`;
      stageRef.current.style.pointerEvents = vis > 0.2 ? 'auto' : 'none';
    });
  }, [stationId, enable3D]);

  const sectionClasses = enable3D
    ? `relative z-[1] station-3d-section ${className}`
    : `relative z-[1] ${fallbackBandClass} band-section ${className}`;

  return (
    <section
      id={stationId}
      className={sectionClasses}
      style={
        enable3D
          ? ({ '--station-vh': `${resolvedTrackVh}vh` } as React.CSSProperties)
          : undefined
      }
    >
      <div
        ref={stageRef}
        className={
          enable3D
            ? 'station-sticky-frame w-full flex flex-col justify-center'
            : 'w-full'
        }
        style={enable3D ? { willChange: 'transform, opacity' } : undefined}
      >
        {children}
      </div>
    </section>
  );
};

export default FlyThroughStage;
