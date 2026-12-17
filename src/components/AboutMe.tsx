import designerPhoto from '@/assets/designer-photo.png';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import TiltCard from './TiltCard';
import FlyThroughStage from './FlyThroughSection';
import SplitHeadline from './SplitHeadline';

interface AboutMeProps {
  enable3D: boolean;
}

const stats = [
  { value: '20+', label: 'Projects Completed' },
  { value: '2+', label: 'Years Experience' },
  { value: '6', label: 'Happy Streamers' },
  { value: '>6h', label: 'Avg. Turnaround' },
];

const AboutMe = ({ enable3D }: AboutMeProps) => {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <FlyThroughStage
      stationId="about"
      enable3D={enable3D}
      fallbackBandClass="band-gray"
    >
      <div className="apple-container">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-12 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-5">
            <TiltCard
              maxTilt={8.5}
              className="aspect-square max-w-[360px] mx-auto rounded-[28px] overflow-hidden bg-[#0a0414] border border-[var(--border-hairline)]"
              style={{ boxShadow: 'var(--shadow-soft)' }}
            >
              <img
                src={designerPhoto}
                alt="T3RM1NAT0Ry studio emblem"
                width={512}
                height={512}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover tilt-depth-mid"
              />
            </TiltCard>
          </div>

          <div className="lg:col-span-7 p-4 scrim-readable">
            <p className="text-sm font-medium text-[var(--accent-ink)] mb-3">About Me</p>
            <SplitHeadline
              as="h2"
              text="The Designer Behind the Brand"
              visible={visible}
              className="section-headline text-[var(--ink-primary)] mb-5"
            />
            <p className="text-[18px] leading-relaxed text-[var(--ink-primary)] mb-4">
              Hey! I&apos;m T3RM1NAT0Ry — a Twitch graphic designer specializing in full channel brandings that make streamers look professional and unforgettable.
            </p>
            <p className="text-[16px] leading-relaxed text-[var(--ink-secondary)]">
              From logos and panels to banners and full branding kits, I create immersive channel experiences that represent your unique personality. Every project is custom, every design is unique.
            </p>
          </div>
        </div>

        {/* Big Numerals Proof Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-8 border-t border-[var(--border-hairline)]">
          {stats.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <div className="text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums text-[var(--ink-primary)]">
                {s.value}
              </div>
              <div className="text-sm text-[var(--ink-secondary)] mt-1.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </FlyThroughStage>
  );
};

export default AboutMe;
