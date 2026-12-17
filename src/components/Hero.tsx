import heroStudioBg from '@/assets/images/hero_studio_backdrop_1797481678871.jpg';
import MagneticButton from './MagneticButton';
import FlyThroughStage from './FlyThroughSection';
import SplitHeadline from './SplitHeadline';
import { scrollController } from '@/lib/scrollController';

interface HeroProps {
  enable3D: boolean;
}

const Hero = ({ enable3D }: HeroProps) => {
  return (
    <FlyThroughStage
      stationId="home"
      enable3D={enable3D}
      fallbackBandClass="band-dark"
      className="relative overflow-hidden"
    >
      <div className="relative min-h-[calc(100svh-52px)] flex items-center justify-center pt-16 pb-16">
        {/* Hero studio backdrop: full mood in 2D mode, softly masked in 3D mode so WebGL rings shine through */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          <img
            src={heroStudioBg}
            alt=""
            width={1920}
            height={1080}
            loading="eager"
            decoding="async"
            className={`w-full h-full object-cover transition-opacity duration-700 ${
              enable3D ? 'opacity-25' : 'opacity-75'
            }`}
          />
          <div
            className={`absolute inset-0 ${
              enable3D
                ? 'bg-gradient-to-b from-[#05030b]/60 via-transparent to-[#05030b]/80'
                : 'bg-gradient-to-b from-black/65 via-black/45 to-black'
            }`}
          />
        </div>

        {/* Centered editorial lockup */}
        <div className="relative z-10 apple-container text-center">
          <div className="max-w-[920px] mx-auto px-4 py-6 scrim-readable">
            <p className="text-sm font-medium tracking-wide text-[#b8b8c4] mb-5">
              Twitch Graphic Designer
            </p>

            <SplitHeadline
              as="h1"
              text="I Design Twitch Brands That Make Streamers Stand Out"
              accentWord="Stand Out"
              visible
              baseDelayMs={60}
              className="hero-headline text-[#f5f5f7] mb-6"
            />

            <p className="section-subhead max-w-[680px] mx-auto mb-10 text-[#b8b8c4]">
              Logos • Panels • Emotes • Overlays • Banners • Full Channel Kits
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <MagneticButton
                type="button"
                strength={0.32}
                radius={110}
                onClick={() => scrollController.scrollToStation('portfolio')}
                className="btn-apple-primary"
              >
                See My Work
              </MagneticButton>
              <MagneticButton
                type="button"
                strength={0.24}
                radius={100}
                onClick={() => scrollController.scrollToStation('contact')}
                className="link-apple-chevron text-[#b282ff]"
              >
                <span>Get Your Custom Kit</span>
                <span className="chevron" aria-hidden="true">›</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </FlyThroughStage>
  );
};

export default Hero;
