import { useEffect, useRef, useState } from 'react';
import { createFlyThroughScene } from '@/scene/flythroughScene';
import { scrollController } from '@/lib/scrollController';

interface FlyThroughCanvasProps {
  enable3D: boolean;
  isMobile: boolean;
  isSoftwareGl: boolean;
  onFallback2D: () => void;
}

/**
 * Fixed full-viewport WebGL canvas mount (z-0) plus a clean studio preloader veil
 * that fades out smoothly once critical textures are ready.
 * Falls back automatically to the static 2D radial studio backdrop when disabled.
 */
const FlyThroughCanvas = ({
  enable3D,
  isMobile,
  isSoftwareGl,
  onFallback2D,
}: FlyThroughCanvasProps) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onFallbackRef = useRef(onFallback2D);
  onFallbackRef.current = onFallback2D;

  const [loadProgress, setLoadProgress] = useState(0);
  const [sceneReady, setSceneReady] = useState(!enable3D);
  const [veilRemoved, setVeilRemoved] = useState(!enable3D);

  useEffect(() => {
    if (!enable3D || !mountRef.current) {
      setSceneReady(true);
      setVeilRemoved(true);
      return;
    }

    setSceneReady(false);
    setVeilRemoved(false);

    let handle: { dispose: () => void } | null = null;
    try {
      handle = createFlyThroughScene({
        container: mountRef.current,
        isMobile,
        isSoftwareGl,
        getScrollState: () => scrollController.getState(),
        onLoadProgress: (r) => setLoadProgress(r),
        onReady: () => setSceneReady(true),
        onContextLost: () => onFallbackRef.current(),
      });
    } catch {
      onFallbackRef.current();
      setSceneReady(true);
      setVeilRemoved(true);
      return;
    }

    return () => {
      handle?.dispose();
    };
  }, [enable3D, isMobile, isSoftwareGl]);

  useEffect(() => {
    if (!sceneReady) return;
    const t = window.setTimeout(() => setVeilRemoved(true), 520);
    return () => window.clearTimeout(t);
  }, [sceneReady]);

  if (!enable3D) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none fallback-2d-backdrop"
      />
    );
  }

  return (
    <>
      <div
        ref={mountRef}
        aria-hidden="true"
        data-testid="flythrough-canvas-container"
        className="fixed inset-0 z-0 pointer-events-none"
      />

      {!veilRemoved && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[60] pointer-events-none bg-[#05030b] flex flex-col items-center justify-center gap-4 transition-opacity duration-500 ease-out ${
            sceneReady ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#b282ff]">
            T3RM1NAT0Ry
          </span>
          <div className="w-40 h-[2px] rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#8238ec] transition-all duration-200"
              style={{ width: `${Math.max(18, Math.round(loadProgress * 100))}%` }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default FlyThroughCanvas;
