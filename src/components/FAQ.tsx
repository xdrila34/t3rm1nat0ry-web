import { useState } from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import FaqVisual from './FaqVisual';
import TiltCard from './TiltCard';
import FlyThroughStage from './FlyThroughSection';
import SplitHeadline from './SplitHeadline';

interface FAQProps {
  enable3D: boolean;
}

const faqs = [
  {
    question: 'What services do you offer?',
    answer:
      'I provide custom Twitch graphics including logos, panels, banners, overlays, and full branding kits tailored for streamers.',
    caption: 'Custom studio identity and full Twitch asset systems',
  },
  {
    question: 'How does the design process work?',
    answer:
      'After you contact me, we discuss your vision and requirements. I provide mockups for your review, and once approved, deliver the final assets in high quality formats.',
    caption: 'Collaborative review from concept mockup to final delivery',
  },
  {
    question: 'What can I expect in the work?',
    answer: (
      <ul className="list-disc pl-5 space-y-1.5">
        <li>Logo concepts with different color schemes</li>
        <li>Panel and banner layout previews</li>
        <li>Overlay samples for various scenes (Starting Soon, BRB, etc.)</li>
        <li>Branding kit summary (fonts, colors, iconography)</li>
      </ul>
    ),
    caption: 'Complete scene layouts, panels, and typography specs',
  },
  {
    question: 'How long does it take?',
    answer: 'Most projects are completed within 3-6 hours, depending on how booked I am.',
    caption: 'Rapid 3–6 hour turnaround for most custom channel kits',
  },
  {
    question: 'How do I get started?',
    answer:
      'Simply use the contact form or reach out via social media. I’ll respond promptly to discuss your project!',
    caption: 'Direct commissioning via form, Discord, Twitter, or Instagram',
  },
  {
    question: 'What are your prices?',
    answer: (
      <TooltipProvider>
        <ul className="space-y-2 text-[14px]">
          <li>
            <strong className="font-semibold text-[var(--ink-primary)] tabular-nums">$10</strong> —{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  Logo
                </button>
              </TooltipTrigger>
              <TooltipContent>1080x1080</TooltipContent>
            </Tooltip>
            ,{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  &quot;Wallpaper&quot;
                </button>
              </TooltipTrigger>
              <TooltipContent>1920x1080</TooltipContent>
            </Tooltip>
          </li>
          <li>
            <strong className="font-semibold text-[var(--ink-primary)] tabular-nums">$20</strong> —{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  Logo
                </button>
              </TooltipTrigger>
              <TooltipContent>1080x1080</TooltipContent>
            </Tooltip>
            ,{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  &quot;Wallpaper&quot;
                </button>
              </TooltipTrigger>
              <TooltipContent>1920x1080</TooltipContent>
            </Tooltip>
            , Different color schemes and extras
          </li>
          <li>
            <strong className="font-semibold text-[var(--ink-primary)] tabular-nums">$30</strong> —{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  Logo
                </button>
              </TooltipTrigger>
              <TooltipContent>1080x1080</TooltipContent>
            </Tooltip>
            ,{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  &quot;Wallpaper&quot;
                </button>
              </TooltipTrigger>
              <TooltipContent>1920x1080</TooltipContent>
            </Tooltip>
            , about panels (&gt;10), Just Chatting/Starting Soon/BRB/Ending Soon screen
          </li>
          <li>
            <strong className="font-semibold text-[var(--ink-primary)] tabular-nums">$40</strong> —{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  Logo
                </button>
              </TooltipTrigger>
              <TooltipContent>1080x1080</TooltipContent>
            </Tooltip>
            ,{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  &quot;Wallpaper&quot;
                </button>
              </TooltipTrigger>
              <TooltipContent>1920x1080</TooltipContent>
            </Tooltip>
            , about panels (no limit), Just Chatting/Starting Soon/BRB/Ending Soon screen, sub badges, channel point icons
          </li>
          <li>
            <strong className="font-semibold text-[var(--ink-primary)] tabular-nums">$50</strong> —{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  Logo
                </button>
              </TooltipTrigger>
              <TooltipContent>1080x1080</TooltipContent>
            </Tooltip>
            ,{' '}
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" className="underline decoration-dotted underline-offset-4 text-[var(--accent-ink)]">
                  &quot;Wallpaper&quot;
                </button>
              </TooltipTrigger>
              <TooltipContent>1920x1080</TooltipContent>
            </Tooltip>
            , about panels (no limit), Just Chatting/Starting Soon/BRB/Ending Soon screen, sub badges, channel point icons, custom emotes
          </li>
        </ul>
      </TooltipProvider>
    ),
    caption: 'Transparent tiers from $10 starter logos to $50 complete channel kits',
  },
];

const FAQ = ({ enable3D }: FAQProps) => {
  const [open, setOpen] = useState(faqs[0].question);
  const currentIndex = Math.max(
    0,
    faqs.findIndex((f) => f.question === open)
  );
  const currentFaq = faqs[currentIndex];
  const { ref: headerRef, visible: headerVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <FlyThroughStage
      stationId="faq"
      enable3D={enable3D}
      fallbackBandClass="band-white"
    >
      <div className="apple-container">
        <div
          ref={headerRef}
          className={`max-w-[720px] mx-auto text-center mb-10 lg:mb-12 px-4 py-2 scrim-readable reveal ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <p className="text-sm font-medium text-[var(--accent-ink)] mb-2">FAQ &amp; Specs</p>
          <SplitHeadline
            as="h2"
            text="Frequently Asked Questions"
            visible={headerVisible}
            className="section-headline text-[var(--ink-primary)] mb-3"
          />
          <p className="section-subhead">
            Answers to common questions about my Twitch branding services and process.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clean hairline accordion (deliberately NOT tilt-transformed) */}
          <div className="lg:col-span-6 rounded-[24px] bg-[var(--surface-primary)] border border-[var(--border-hairline)] px-6 py-2">
            <Accordion
              type="single"
              value={open}
              onValueChange={(v) => setOpen(v || faqs[0].question)}
              className="divide-y divide-[var(--border-hairline)]"
            >
              {faqs.map((faq, idx) => (
                <AccordionItem value={faq.question} key={faq.question} className="border-none">
                  <AccordionTrigger className="text-left text-[17px] font-semibold tracking-tight text-[var(--ink-primary)] py-4 hover:no-underline hover:text-[var(--accent-ink)] transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    {faq.answer}
                    <div className="mt-4 lg:hidden rounded-2xl overflow-hidden border border-[var(--border-hairline)]">
                      <FaqVisual index={idx} />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Right: Interactive visual spec card */}
          <div className="hidden lg:block lg:col-span-6">
            <TiltCard
              maxTilt={7}
              className="rounded-[26px] overflow-hidden bg-[var(--surface-secondary)] border border-[var(--border-hairline)]"
              style={{ boxShadow: 'var(--shadow-soft)' }}
            >
              <div className="tilt-depth-mid">
                <FaqVisual index={currentIndex} />
              </div>
              <div className="px-6 py-4 bg-[var(--surface-elevated)] border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
                <p className="text-sm text-[var(--ink-secondary)]">{currentFaq.caption}</p>
                <span className="text-xs font-medium text-[var(--ink-tertiary)] tabular-nums shrink-0">
                  {currentIndex + 1} / {faqs.length}
                </span>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </FlyThroughStage>
  );
};

export default FAQ;
