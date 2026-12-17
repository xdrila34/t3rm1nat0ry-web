import { useEffect, useState } from 'react';

export interface ExperienceCapabilities {
  webglAvailable: boolean;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  finePointer: boolean;
  isMobile: boolean;
  isWeakDevice: boolean;
  enable3D: boolean;
}

let cachedGlCheck: { webglAvailable: boolean; isSoftwareGl: boolean } | null = null;

/**
 * Probes WebGL availability and detects software WebGL rasterizers (e.g. SwiftShader,
 * llvmpipe, WARP) via the renderer string without using fragile UA sniffing.
 */
export function probeWebGL(): { webglAvailable: boolean; isSoftwareGl: boolean } {
  if (typeof window === 'undefined') {
    return { webglAvailable: false, isSoftwareGl: false };
  }
  if (cachedGlCheck) return cachedGlCheck;

  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2', { powerPreference: 'high-performance' }) as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl', { powerPreference: 'high-performance' }) as WebGLRenderingContext | null);

    if (!gl) {
      cachedGlCheck = { webglAvailable: false, isSoftwareGl: false };
      return cachedGlCheck;
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);

    // Free probe context immediately
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    cachedGlCheck = { webglAvailable: true, isSoftwareGl };
    return cachedGlCheck;
  } catch {
    cachedGlCheck = { webglAvailable: false, isSoftwareGl: false };
    return cachedGlCheck;
  }
}

export function detectCapabilities(forceFallback = false): ExperienceCapabilities {
  if (typeof window === 'undefined') {
    return {
      webglAvailable: false,
      isSoftwareGl: false,
      reducedMotion: true,
      finePointer: false,
      isMobile: false,
      isWeakDevice: false,
      enable3D: false,
    };
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isMobile = window.innerWidth < 768 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  // Detect ultra-low-end hardware (e.g., <=2 cores + <=1GB RAM on mobile)
  const navWithMem = navigator as Navigator & { deviceMemory?: number };
  const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  const lowMem = typeof navWithMem.deviceMemory === 'number' && navWithMem.deviceMemory <= 1;
  const isWeakDevice = isMobile && lowCores && lowMem;

  // Optional URL override (?mode=2d) for deterministic verification of fallback mode
  const params = new URLSearchParams(window.location.search);
  const urlForce2D = params.get('mode') === '2d' || params.get('webgl') === '0';

  const { webglAvailable, isSoftwareGl } = urlForce2D
    ? { webglAvailable: false, isSoftwareGl: false }
    : probeWebGL();

  const enable3D = !forceFallback && !urlForce2D && !reducedMotion && !isWeakDevice && webglAvailable;

  return {
    webglAvailable,
    isSoftwareGl,
    reducedMotion,
    finePointer,
    isMobile,
    isWeakDevice,
    enable3D,
  };
}

/**
 * Reactive hook tracking WebGL, reduced-motion, and viewport pointer capabilities.
 */
export function useExperienceCapabilities() {
  const [contextLost, setContextLost] = useState(false);
  const [caps, setCaps] = useState<ExperienceCapabilities>(() => detectCapabilities(false));

  useEffect(() => {
    const sync = () => setCaps(detectCapabilities(contextLost));

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

    motionMq.addEventListener('change', sync);
    pointerMq.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    sync();

    return () => {
      motionMq.removeEventListener('change', sync);
      pointerMq.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, [contextLost]);

  const triggerFallback2D = () => setContextLost(true);

  return { ...caps, triggerFallback2D };
}
