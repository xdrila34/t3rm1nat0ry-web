import { useScrollReveal } from '@/hooks/useScrollReveal';
import FlyThroughStage from './FlyThroughSection';
import SplitHeadline from './SplitHeadline';

interface ValueStatementProps {
  enable3D: boolean;
}

const ValueStatement = ({ enable3D }: ValueStatementProps) => {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.2);

  return (
    <FlyThroughStage
      stationId="philosophy"
      enable3D={enable3D}
      fallbackBandClass="band-white border-b border-[var(--border-hairline)]"
    >
      <div className="apple-container">
        <div
          ref={ref}
          className={`apple-narrow text-center px-6 py-10 scrim-readable reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <SplitHeadline
            as="h2"
            text="Every channel deserves an identity people remember."
            visible={visible}
            className="statement-headline text-[var(--ink-primary)] mb-7"
          />
          <p className="section-subhead max-w-[620px] mx-auto">
            Every project is custom, every design is unique — crafted from scratch to capture your streaming personality across every screen.
          </p>
        </div>
      </div>
    </FlyThroughStage>
  );
};

export default ValueStatement;
