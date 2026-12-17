import designerPhoto from '@/assets/designer-photo.png';
import fullKitStage from '@/assets/images/t3rminatory_branding_kit_stage_1797482141497.jpg';
import nbkBanner from '@/assets/projects/nbk/1080pWallpaper.jpg';
import topoDiscord from '@/assets/projects/folder2/discord.png';
import topoDonate from '@/assets/projects/folder2/donate.png';
import topoYoutube from '@/assets/projects/folder2/youtube.png';
import celestialPfp from '@/assets/projects/celestial/pfp.png';
import blakkPfp from '@/assets/projects/blakkghost/PFP.jpg';
import blakkWebcam from '@/assets/projects/blakkghost/streaming/WEBCAM.png';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import TiltCard from './TiltCard';
import FlyThroughStage from './FlyThroughSection';
import SplitHeadline from './SplitHeadline';

interface ServicesProps {
  enable3D: boolean;
}

const Services = ({ enable3D }: ServicesProps) => {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gridRef, visible: gridVisible } = useScrollReveal<HTMLDivElement>(0.06);

  return (
    <FlyThroughStage
      stationId="services"
      enable3D={enable3D}
      fallbackBandClass="band-gray"
    >
      <div className="apple-container">
        <div
          ref={headerRef}
          className={`max-w-[720px] mx-auto text-center mb-6 px-4 py-1.5 scrim-readable reveal ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <p className="text-xs font-medium text-[var(--accent-ink)] mb-1">What I Offer</p>
          <SplitHeadline
            as="h2"
            text="Services"
            visible={headerVisible}
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink-primary)] mb-2"
          />
          <p className="text-[15px] sm:text-[16px] text-[var(--ink-secondary)]">
            Everything you need to build a standout Twitch brand, from scratch or a full rebrand.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 lg:gap-4">
          {/* 1. Channel Logos */}
          <TiltCard
            maxTilt={8}
            className={`lg:col-span-7 group rounded-[22px] bg-[var(--surface-elevated)] border border-[var(--border-hairline)] overflow-hidden flex flex-col justify-between reveal ${
              gridVisible ? 'is-visible' : ''
            }`}
            style={{ '--reveal-delay': '0ms', boxShadow: 'var(--shadow-soft)' } as React.CSSProperties}
          >
            <div className="p-5 pb-2 tilt-depth-mid">
              <h3 className="text-lg lg:text-[19px] font-semibold tracking-tight text-[var(--ink-primary)] mb-0.5">
                Channel Logos
              </h3>
              <p className="text-[13px] lg:text-[14px] text-[var(--ink-secondary)] max-w-md">
                Unique brand identity that captures your streaming personality.
              </p>
            </div>
            <div className="relative h-32 lg:h-32 overflow-hidden tilt-depth-high">
              <img
                src={designerPhoto}
                alt="Custom T3RM1NAT0Ry channel logo emblem"
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          </TiltCard>

          {/* 2. About Panels — Tactical Topo transparent PNGs (no background boxes) */}
          <TiltCard
            maxTilt={8}
            className={`lg:col-span-5 group rounded-[22px] bg-[var(--surface-elevated)] border border-[var(--border-hairline)] overflow-hidden flex flex-col justify-between reveal ${
              gridVisible ? 'is-visible' : ''
            }`}
            style={{ '--reveal-delay': '70ms', boxShadow: 'var(--shadow-soft)' } as React.CSSProperties}
          >
            <div className="p-5 pb-2 tilt-depth-mid">
              <h3 className="text-lg lg:text-[19px] font-semibold tracking-tight text-[var(--ink-primary)] mb-0.5">
                About Panels
              </h3>
              <p className="text-[13px] lg:text-[14px] text-[var(--ink-secondary)]">
                Custom Twitch panels that organize your channel professionally.
              </p>
            </div>
            <div className="px-5 pb-4 grid grid-cols-3 lg:grid-cols-1 gap-1.5 tilt-depth-high">
              {[
                { src: topoDiscord, alt: 'Tactical Topo Discord panel' },
                { src: topoDonate, alt: 'Tactical Topo Donate panel' },
                { src: topoYoutube, alt: 'Tactical Topo YouTube panel' },
              ].map((panel) => (
                <div key={panel.alt} className="h-9 lg:h-10 overflow-hidden flex items-center justify-center">
                  <img
                    src={panel.src}
                    alt={panel.alt}
                    width={640}
                    height={240}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </TiltCard>

          {/* 3. Emotes & Badges */}
          <TiltCard
            maxTilt={8.5}
            className={`lg:col-span-4 group rounded-[22px] bg-[var(--surface-elevated)] border border-[var(--border-hairline)] overflow-hidden flex flex-col justify-between reveal ${
              gridVisible ? 'is-visible' : ''
            }`}
            style={{ '--reveal-delay': '130ms', boxShadow: 'var(--shadow-soft)' } as React.CSSProperties}
          >
            <div className="p-5 pb-2 tilt-depth-mid">
              <h3 className="text-lg lg:text-[19px] font-semibold tracking-tight text-[var(--ink-primary)] mb-0.5">
                Emotes &amp; Badges
              </h3>
              <p className="text-[13px] lg:text-[14px] text-[var(--ink-secondary)]">
                Expressive emotes and sub badges your community will love.
              </p>
            </div>
            <div className="px-5 pb-4 grid grid-cols-3 gap-2.5 items-center tilt-depth-high">
              {[
                { src: '/assets/aistudio/sticker_9c862930.png', alt: 'Avingerr mascot sticker badge', isPng: true },
                { src: celestialPfp, alt: 'Celestial emblem badge', isPng: true },
                { src: blakkPfp, alt: 'BlakkGhost emblem badge', isPng: false },
              ].map((item) => (
                <div
                  key={item.alt}
                  className={`aspect-square overflow-hidden ${item.isPng ? '' : 'rounded-2xl'}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={256}
                    height={256}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.05] ${
                      item.isPng ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
              ))}
            </div>
          </TiltCard>

          {/* 4. Stream Overlays — Transparent PNG with zero background */}
          <TiltCard
            maxTilt={8.5}
            className={`lg:col-span-4 group rounded-[22px] bg-[var(--surface-elevated)] border border-[var(--border-hairline)] overflow-hidden flex flex-col justify-between reveal ${
              gridVisible ? 'is-visible' : ''
            }`}
            style={{ '--reveal-delay': '190ms', boxShadow: 'var(--shadow-soft)' } as React.CSSProperties}
          >
            <div className="p-5 pb-2 tilt-depth-mid">
              <h3 className="text-lg lg:text-[19px] font-semibold tracking-tight text-[var(--ink-primary)] mb-0.5">
                Stream Overlays
              </h3>
              <p className="text-[13px] lg:text-[14px] text-[var(--ink-secondary)]">
                Dynamic overlays for alerts, webcam frames, and transitions.
              </p>
            </div>
            <div className="relative h-28 lg:h-32 overflow-hidden px-4 pb-3 flex items-center justify-center tilt-depth-high">
              <img
                src={blakkWebcam}
                alt="Custom BlakkGhost webcam frame overlay"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          </TiltCard>

          {/* 5. Offline Banners */}
          <TiltCard
            maxTilt={8.5}
            className={`lg:col-span-4 group rounded-[22px] bg-[var(--surface-elevated)] border border-[var(--border-hairline)] overflow-hidden flex flex-col justify-between reveal ${
              gridVisible ? 'is-visible' : ''
            }`}
            style={{ '--reveal-delay': '250ms', boxShadow: 'var(--shadow-soft)' } as React.CSSProperties}
          >
            <div className="p-5 pb-2 tilt-depth-mid">
              <h3 className="text-lg lg:text-[19px] font-semibold tracking-tight text-[var(--ink-primary)] mb-0.5">
                Offline Banners
              </h3>
              <p className="text-[13px] lg:text-[14px] text-[var(--ink-secondary)]">
                Eye-catching offline screens that keep viewers engaged.
              </p>
            </div>
            <div className="relative h-28 lg:h-32 overflow-hidden tilt-depth-high">
              <img
                src={nbkBanner}
                alt="1080p Twitch offline banner artwork"
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          </TiltCard>

          {/* 6. Full Branding Kits */}
          <TiltCard
            maxTilt={7}
            className={`md:col-span-2 lg:col-span-12 group rounded-[22px] bg-[var(--surface-elevated)] border border-[var(--border-hairline)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center reveal ${
              gridVisible ? 'is-visible' : ''
            }`}
            style={{ '--reveal-delay': '300ms', boxShadow: 'var(--shadow-soft)' } as React.CSSProperties}
          >
            <div className="lg:col-span-5 p-5 lg:px-7 tilt-depth-mid">
              <h3 className="text-lg lg:text-[20px] font-semibold tracking-tight text-[var(--ink-primary)] mb-1">
                Full Branding Kits
              </h3>
              <p className="text-[13px] lg:text-[14px] text-[var(--ink-secondary)]">
                Complete channel rebrand — everything from logo to panels, custom emotes, overlays, and 1080p banners.
              </p>
            </div>
            <div className="lg:col-span-7 relative h-32 lg:h-32 overflow-hidden tilt-depth-high">
              <img
                src={fullKitStage}
                alt="Complete creator branding kit display modules"
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </TiltCard>
        </div>
      </div>
    </FlyThroughStage>
  );
};

export default Services;
