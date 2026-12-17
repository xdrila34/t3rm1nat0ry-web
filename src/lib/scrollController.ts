import { STATIONS, type StationId } from './stations';

export interface StationWindow {
  id: StationId;
  top: number;
  bottom: number;
  height: number;
  /** Normalized [0..1] start of section in total scrollable range */
  startP: number;
  /** Normalized [0..1] end of section in total scrollable range */
  endP: number;
  /** Normalized [0..1] where section sits pinned & centered */
  peakP: number;
  /** Smooth progress [0..1] within this station's runway */
  localProgress: number;
  /** Visual visibility weight [0..1] driven by fly-through position */
  visibility: number;
  /** -1 = approaching ahead, 0 = centered at station, +1 = passed behind */
  phase: number;
}

export interface ScrollFrameState {
  rawProgress: number;
  progress: number;
  velocity: number;
  mouseX: number;
  mouseY: number;
  pointerActive: boolean;
  activeStation: StationId;
  stations: Record<StationId, StationWindow>;
}

type Subscriber = (state: ScrollFrameState) => void;

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

function createEmptyStations(): Record<StationId, StationWindow> {
  const out = {} as Record<StationId, StationWindow>;
  STATIONS.forEach((s, idx) => {
    out[s.id] = {
      id: s.id,
      top: 0,
      bottom: 1000,
      height: 1000,
      startP: idx / STATIONS.length,
      endP: (idx + 1) / STATIONS.length,
      peakP: idx === 0 ? 0 : (idx + 0.5) / STATIONS.length,
      localProgress: 0,
      visibility: idx === 0 ? 1 : 0,
      phase: idx === 0 ? 0 : -1,
    };
  });
  return out;
}

/**
 * Single central scroll + pointer rAF controller feeding smoothed scroll progress,
 * velocity, mouse parallax, and cursor spotlight CSS coordinates to both WebGL and DOM.
 */
class CentralScrollController {
  private subscribers = new Set<Subscriber>();
  private rafId = 0;
  private running = false;
  private lastTime = 0;

  private rawScrollY = 0;
  private maxScroll = 1;
  private rawProgress = 0;
  private smoothedProgress = 0;
  private velocity = 0;

  private targetMouseX = 0;
  private targetMouseY = 0;
  private smoothedMouseX = 0;
  private smoothedMouseY = 0;
  private pointerX = -999;
  private pointerY = -999;
  private pointerActive = false;
  private finePointer = false;
  private reducedMotion = false;
  private is3DEnabled = false;

  private bounds: Array<{ id: StationId; top: number; height: number }> = [];
  private state: ScrollFrameState = {
    rawProgress: 0,
    progress: 0,
    velocity: 0,
    mouseX: 0,
    mouseY: 0,
    pointerActive: false,
    activeStation: 'home',
    stations: createEmptyStations(),
  };

  public start(options: { reducedMotion: boolean; finePointer: boolean; enable3D: boolean }) {
    this.reducedMotion = options.reducedMotion;
    this.finePointer = options.finePointer;
    this.is3DEnabled = options.enable3D;

    if (this.running || typeof window === 'undefined') return;
    this.running = true;

    this.measureBounds();
    this.syncRawScroll();
    this.smoothedProgress = this.rawProgress;
    this.lastTime = performance.now();

    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibilityChange);

    if (this.finePointer && !this.reducedMotion) {
      window.addEventListener('pointermove', this.onPointerMove, { passive: true });
      document.addEventListener('pointerleave', this.onPointerLeave);
    }

    this.computeStationStates();
    this.notify();
    this.schedule();
  }

  public updateOptions(options: { reducedMotion: boolean; finePointer: boolean; enable3D: boolean }) {
    const prevFine = this.finePointer;
    const prevReduced = this.reducedMotion;
    this.reducedMotion = options.reducedMotion;
    this.finePointer = options.finePointer;
    this.is3DEnabled = options.enable3D;

    if (typeof window !== 'undefined') {
      if (prevFine !== this.finePointer || prevReduced !== this.reducedMotion) {
        window.removeEventListener('pointermove', this.onPointerMove);
        document.removeEventListener('pointerleave', this.onPointerLeave);
        if (this.finePointer && !this.reducedMotion) {
          window.addEventListener('pointermove', this.onPointerMove, { passive: true });
          document.addEventListener('pointerleave', this.onPointerLeave);
        }
      }
      this.measureBounds();
      this.syncRawScroll();
      if (this.reducedMotion) {
        this.smoothedProgress = this.rawProgress;
        this.velocity = 0;
      }
      this.computeStationStates();
      this.notify();
    }
  }

  public stop() {
    if (!this.running || typeof window === 'undefined') return;
    this.running = false;
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    window.removeEventListener('pointermove', this.onPointerMove);
    document.removeEventListener('pointerleave', this.onPointerLeave);
  }

  public subscribe(fn: Subscriber): () => void {
    this.subscribers.add(fn);
    fn(this.state);
    return () => {
      this.subscribers.delete(fn);
    };
  }

  public getState(): ScrollFrameState {
    return this.state;
  }

  public measureBounds() {
    if (typeof window === 'undefined') return;
    const doc = document.documentElement;
    this.maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);

    this.bounds = STATIONS.map((s) => {
      const el = document.getElementById(s.id);
      if (!el) return { id: s.id, top: 0, height: window.innerHeight };
      const rect = el.getBoundingClientRect();
      return {
        id: s.id,
        top: rect.top + window.scrollY,
        height: Math.max(1, el.offsetHeight || rect.height),
      };
    });
  }

  public scrollToStation(id: StationId) {
    if (typeof window === 'undefined') return;
    this.measureBounds();

    const behavior: ScrollBehavior = this.reducedMotion ? 'auto' : 'smooth';

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const bound = this.bounds.find((b) => b.id === id);
    if (!bound) {
      document.getElementById(id)?.scrollIntoView({ behavior });
      return;
    }

    if (!this.is3DEnabled) {
      const targetY = Math.max(0, bound.top - 48);
      window.scrollTo({ top: targetY, behavior });
      return;
    }

    // Land dead-center inside the station's opacity=1 plateau
    const vh = window.innerHeight || 900;
    const runway = Math.max(0, bound.height - vh);
    const offsetInStation = id === 'contact' ? runway : id === 'portfolio' ? runway * 0.25 : runway * 0.42;
    const targetY = clamp(bound.top + offsetInStation, 0, this.maxScroll);
    window.scrollTo({ top: targetY, behavior });
  }

  private syncRawScroll() {
    this.rawScrollY = window.scrollY || window.pageYOffset || 0;
    this.maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    this.rawProgress = clamp(this.rawScrollY / this.maxScroll, 0, 1);
  }

  private onScroll = () => {
    this.syncRawScroll();
    this.schedule();
  };

  private onResize = () => {
    this.measureBounds();
    this.syncRawScroll();
    this.computeStationStates();
    this.notify();
    this.schedule();
  };

  private onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      if (this.rafId) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    } else {
      this.lastTime = performance.now();
      this.schedule();
    }
  };

  private onPointerMove = (e: PointerEvent) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.targetMouseX = (e.clientX / w - 0.5) * 2;
    this.targetMouseY = (e.clientY / h - 0.5) * 2;
    this.pointerX = e.clientX;
    this.pointerY = e.clientY;
    this.pointerActive = true;

    const root = document.documentElement;
    root.style.setProperty('--mx', `${e.clientX.toFixed(1)}px`);
    root.style.setProperty('--my', `${e.clientY.toFixed(1)}px`);
    root.style.setProperty('--spot-opacity', '1');
    this.schedule();
  };

  private onPointerLeave = () => {
    this.pointerActive = false;
    this.targetMouseX = 0;
    this.targetMouseY = 0;
    document.documentElement.style.setProperty('--spot-opacity', '0');
    this.schedule();
  };

  private schedule() {
    if (this.running && !this.rafId && document.visibilityState !== 'hidden') {
      this.rafId = window.requestAnimationFrame(this.tick);
    }
  }

  private tick = (now: number) => {
    this.rafId = 0;
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    // Refresh scroll bounds lazily in case accordions or images shifted total height
    const currentMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (Math.abs(currentMax - this.maxScroll) > 4) {
      this.measureBounds();
      this.syncRawScroll();
    }

    const prevSmoothed = this.smoothedProgress;

    if (this.reducedMotion) {
      this.smoothedProgress = this.rawProgress;
      this.velocity = 0;
      this.smoothedMouseX = 0;
      this.smoothedMouseY = 0;
    } else {
      // Smooth exponential damping (~0.11 per 60fps frame)
      const alpha = 1 - Math.exp(-7.5 * dt);
      this.smoothedProgress += (this.rawProgress - this.smoothedProgress) * alpha;

      if (Math.abs(this.rawProgress - this.smoothedProgress) < 0.00015) {
        this.smoothedProgress = this.rawProgress;
      }

      const instantVel = (this.smoothedProgress - prevSmoothed) / dt;
      const velAlpha = 1 - Math.exp(-8 * dt);
      this.velocity += (instantVel - this.velocity) * velAlpha;

      const mouseAlpha = 1 - Math.exp(-6.5 * dt);
      this.smoothedMouseX += (this.targetMouseX - this.smoothedMouseX) * mouseAlpha;
      this.smoothedMouseY += (this.targetMouseY - this.smoothedMouseY) * mouseAlpha;
    }

    this.computeStationStates();
    this.notify();

    // Keep animating while damping hasn't settled or while 3D scene is active
    const scrollSettled = Math.abs(this.rawProgress - this.smoothedProgress) < 0.00015 && Math.abs(this.velocity) < 0.001;
    const mouseSettled =
      Math.abs(this.targetMouseX - this.smoothedMouseX) < 0.002 &&
      Math.abs(this.targetMouseY - this.smoothedMouseY) < 0.002;

    if (this.is3DEnabled || !scrollSettled || !mouseSettled) {
      this.schedule();
    }
  };

  private computeStationStates() {
    const vh = typeof window !== 'undefined' ? window.innerHeight || 900 : 900;
    const virtualScrollY = this.smoothedProgress * this.maxScroll;
    const nextStations = {} as Record<StationId, StationWindow>;
    let bestStation: StationId = 'home';
    let bestVisibility = -1;

    this.bounds.forEach((b, idx) => {
      const startY = b.top;
      const endY = b.top + b.height;
      const span = Math.max(1, b.height);
      const localProgress = clamp((virtualScrollY - startY) / span, 0, 1);

      let visibility = 1;
      let phase = 0;

      if (this.is3DEnabled && !this.reducedMotion) {
        const entryBuffer = vh * 0.45;
        const exitBuffer = vh * 0.3;

        if (idx === 0) {
          // Hero starts crisp at progress = 0 and exits smoothly as camera dives forward
          const fadeStart = Math.max(120, b.height - vh * 0.52);
          if (virtualScrollY > fadeStart) {
            const outP = clamp((virtualScrollY - fadeStart) / (vh * 0.42), 0, 1);
            visibility = 1 - outP;
            phase = outP;
          } else {
            visibility = 1;
            phase = 0;
          }
        } else if (idx === this.bounds.length - 1) {
          // Contact enters from ahead and stays visible cleanly through end of scroll
          const distFromStart = virtualScrollY - (startY - entryBuffer);
          if (distFromStart < entryBuffer) {
            const inP = clamp(distFromStart / entryBuffer, 0, 1);
            visibility = inP;
            phase = -(1 - inP);
          } else {
            visibility = 1;
            phase = 0;
          }
        } else {
          // Intermediate stations fade/glide in cleanly on approach and out on exit
          const enterDist = virtualScrollY - (startY - entryBuffer);
          const exitDist = endY - virtualScrollY;

          if (enterDist < entryBuffer) {
            const inP = clamp(enterDist / entryBuffer, 0, 1);
            visibility = inP;
            phase = -(1 - inP);
          } else if (exitDist < exitBuffer) {
            const outP = clamp(1 - exitDist / exitBuffer, 0, 1);
            visibility = 1 - outP;
            phase = outP;
          } else {
            visibility = 1;
            phase = 0;
          }
        }
      }

      if (visibility > bestVisibility && virtualScrollY >= startY - vh * 0.45) {
        bestVisibility = visibility;
        bestStation = b.id;
      }

      nextStations[b.id] = {
        id: b.id,
        top: b.top,
        bottom: endY,
        height: b.height,
        startP: clamp(startY / this.maxScroll, 0, 1),
        endP: clamp(endY / this.maxScroll, 0, 1),
        peakP: clamp((startY + Math.max(0, b.height - vh) * 0.45) / this.maxScroll, 0, 1),
        localProgress,
        visibility,
        phase,
      };
    });

    // Ensure at top or bottom edge activeStation matches intuitively
    if (this.smoothedProgress < 0.04) bestStation = 'home';
    if (this.smoothedProgress > 0.94) bestStation = 'contact';

    this.state = {
      rawProgress: this.rawProgress,
      progress: this.smoothedProgress,
      velocity: this.velocity,
      mouseX: this.smoothedMouseX,
      mouseY: this.smoothedMouseY,
      pointerActive: this.pointerActive,
      activeStation: bestStation,
      stations: nextStations,
    };
  }

  private notify() {
    for (const sub of this.subscribers) {
      sub(this.state);
    }
  }
}

export const scrollController = new CentralScrollController();
