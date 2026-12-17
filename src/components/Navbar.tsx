import { useState, useEffect } from 'react';
import logo from '@/assets/logo.png';
import MagneticButton from './MagneticButton';
import { NAV_STATIONS, type StationId } from '@/lib/stations';
import { scrollController } from '@/lib/scrollController';
import { useActiveStation } from '@/hooks/useScrollReveal';

interface NavbarProps {
  enable3D: boolean;
}

const Navbar = ({ enable3D }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeStation = useActiveStation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const navigateTo = (id: StationId) => {
    scrollController.scrollToStation(id);
    setMobileOpen(false);
  };

  return (
    <header className={`apple-nav ${scrolled || mobileOpen ? 'apple-nav--scrolled' : ''}`}>
      <div className="apple-container h-full flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight whitespace-nowrap shrink-0 text-[var(--ink-primary)] hover:opacity-80 transition-opacity"
        >
          <img
            src={logo}
            alt="T3RM1NAT0Ry logo"
            width={24}
            height={24}
            className="w-6 h-6 object-contain"
          />
          <span>T3RM1NAT0Ry</span>
        </a>

        {/* Zone 2: Minimal navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_STATIONS.map((item) => {
            const isActive = activeStation === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`text-[13px] transition-colors whitespace-nowrap shrink-0 py-1 ${
                  isActive
                    ? 'font-medium text-[var(--accent-ink)]'
                    : 'font-normal text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.navLabel}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary magnetic CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <MagneticButton
            type="button"
            strength={0.26}
            radius={90}
            onClick={() => navigateTo('contact')}
            className="btn-apple-primary btn-apple-primary--compact"
          >
            Book a Commission
          </MagneticButton>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[var(--ink-primary)] hover:opacity-75 transition-opacity"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M4 8h16" />
                <path d="M4 16h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer (solid backing in 3D mode to avoid backdrop-filter stalls over WebGL) */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className={`md:hidden fixed inset-0 top-[52px] z-40 mobile-drawer-enter ${
            enable3D ? 'bg-[#08060f]/95' : 'bg-[var(--surface-primary)]/95 backdrop-blur-2xl'
          }`}
        >
          <nav aria-label="Mobile" className="apple-container py-10 flex flex-col gap-2">
            {NAV_STATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="text-left text-[28px] font-semibold tracking-tight text-[var(--ink-primary)] hover:text-[var(--accent-ink)] py-2.5 transition-colors"
              >
                {item.navLabel}
              </button>
            ))}
            <div className="pt-6 mt-4 border-t border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="btn-apple-primary w-full justify-center"
              >
                Book a Commission
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
