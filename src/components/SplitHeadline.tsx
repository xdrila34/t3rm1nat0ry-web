interface SplitHeadlineProps {
  text: string;
  accentWord?: string;
  visible?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  baseDelayMs?: number;
}

/**
 * Masked word-by-word slide-up reveal for Hero and Section titles.
 * Uses CSS .js gating so no text is ever hidden if JS fails or reduced-motion is set.
 */
const SplitHeadline = ({
  text,
  accentWord,
  visible = true,
  as: Tag = 'h2',
  className = '',
  baseDelayMs = 0,
}: SplitHeadlineProps) => {
  const words = text.trim().split(/\s+/);
  const accentClean = accentWord?.trim();

  return (
    <Tag className={`${className} ${visible ? 'is-visible' : ''}`}>
      {words.map((word, idx) => {
        const isAccent = accentClean ? accentClean.split(/\s+/).includes(word) : false;
        return (
          <span key={`${word}-${idx}`}>
            <span className="split-word-mask">
              <span
                className={`split-word-inner ${isAccent ? 'accent-phrase' : ''}`}
                style={{ transitionDelay: `${baseDelayMs + idx * 42}ms` }}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
};

export default SplitHeadline;
