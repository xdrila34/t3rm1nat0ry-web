import logo from '@/assets/logo.png';
import { NAV_STATIONS } from '@/lib/stations';
import { scrollController } from '@/lib/scrollController';

interface FooterProps {
  enable3D: boolean;
}

const Footer = ({ enable3D }: FooterProps) => {
  return (
    <footer
      className={`relative z-[1] border-t border-[var(--border-hairline)] py-12 text-xs text-[var(--ink-secondary)] ${
        enable3D ? 'bg-[#07050e]/92' : 'band-gray'
      }`}
    >
      <div className="apple-container">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-8 border-b border-[var(--border-hairline)]">
          {/* Brand summary */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={logo} alt="T3RM1NAT0Ry" width={20} height={20} className="w-5 h-5 object-contain" />
              <span className="text-sm font-semibold text-[var(--ink-primary)]">T3RM1NAT0Ry</span>
            </div>
            <p className="leading-relaxed max-w-xs">
              Custom Twitch logos, panels, overlays, banners, and complete channel branding kits.
            </p>
          </div>

          {/* Explore column */}
          <div>
            <h3 className="font-semibold text-[var(--ink-primary)] mb-3">Explore</h3>
            <ul className="space-y-2">
              {NAV_STATIONS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollController.scrollToStation(link.id)}
                    className="hover:text-[var(--ink-primary)] transition-colors"
                  >
                    {link.navLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials column */}
          <div>
            <h3 className="font-semibold text-[var(--ink-primary)] mb-3">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://twitter.com/t3rm1nat0ry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink-primary)] transition-colors"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://discord.com/users/1436430293027258511"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink-primary)] transition-colors"
                >
                  Discord
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/t3rm1nat0ry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink-primary)] transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>T3RM1NAT0Ry © 2026</p>
          <p className="text-[var(--ink-tertiary)]">Custom Twitch Branding Studio</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
