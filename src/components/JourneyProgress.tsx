import { useEffect, useRef } from 'react';
import { STATIONS } from '@/lib/stations';
import { scrollController } from '@/lib/scrollController';
import { useActiveStation } from '@/hooks/useScrollReveal';

interface JourneyProgressProps {
  enable3D: boolean;
}

/**
 * Slim top hairline progress indicator + quiet vertical station dots on desktop.
 * Clicking any station dot smoothly flies the camera to that station.
 */
const JourneyProgress = ({ enable3D }: JourneyProgressProps) => {
  const barRef = useRef<HTMLDivElement | null>(null);
  const activeStation = useActiveStation();

  useEffect(() => {
    return scrollController.subscribe((s) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${s.progress.toFixed(4)})`;
      }
    });
  }, []);

  return (
    <>
      {/* Slim progress hairline anchored right beneath the sticky navbar */}
      <div
        aria-hidden="true"
        className="fixed top-[51px] left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#7525e0] via-[#b282ff] to-[#e4d2ff]"
          style={{ transform: 'scaleX(0)', willChange: 'transform' }}
        />
      </div>

      {/* Desktop journey station dots */}
      {enable3D && (
        <nav
          aria-label="Journey stations"
          className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
        >
          {STATIONS.map((station) => {
            const isActive = station.id === activeStation;
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => scrollController.scrollToStation(station.id)}
                aria-label={`Jump to ${station.label}`}
                aria-current={isActive ? 'step' : undefined}
                className="group flex items-center gap-2.5 py-1 px-1 focus-visible:outline-none"
              >
                <span
                  className={`text-[11px] font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'opacity-100 text-[#d8c1ff] translate-x-0'
                      : 'opacity-0 translate-x-1 text-[#a1a1a6] group-hover:opacity-100 group-hover:translate-x-0'
                  }`}
                >
                  {station.label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-2.5 h-2.5 bg-[#b282ff]'
                      : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-white/70'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
};

export default JourneyProgress;
