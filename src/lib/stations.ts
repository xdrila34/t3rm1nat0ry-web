export type StationId =
  | 'home'
  | 'philosophy'
  | 'services'
  | 'portfolio'
  | 'faq'
  | 'about'
  | 'contact';

export interface StationMeta {
  id: StationId;
  label: string;
  navLabel?: string;
  /** Default desktop runway height in vh units */
  desktopTrackVh: number;
  /** Curve t coordinate along the CatmullRom spline [0..1] */
  curveT: number;
}

export const STATIONS: StationMeta[] = [
  { id: 'home', label: 'Home', navLabel: 'Home', desktopTrackVh: 110, curveT: 0.03 },
  { id: 'philosophy', label: 'Philosophy', desktopTrackVh: 108, curveT: 0.16 },
  { id: 'services', label: 'Services', navLabel: 'Services', desktopTrackVh: 120, curveT: 0.30 },
  { id: 'portfolio', label: 'Portfolio', navLabel: 'Portfolio', desktopTrackVh: 172, curveT: 0.50 },
  { id: 'faq', label: 'FAQ', navLabel: 'FAQ', desktopTrackVh: 114, curveT: 0.70 },
  { id: 'about', label: 'About', navLabel: 'About', desktopTrackVh: 108, curveT: 0.84 },
  { id: 'contact', label: 'Contact', navLabel: 'Contact', desktopTrackVh: 116, curveT: 0.97 },
];

export const NAV_STATIONS = STATIONS.filter((s) => Boolean(s.navLabel));
