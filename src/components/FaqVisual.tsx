import {
  Layers,
  Sparkles,
  FileCheck2,
  Clock,
  Send,
  Tag,
  Image as ImageIcon,
  Monitor,
  LayoutGrid,
  Award,
} from 'lucide-react';

interface FaqVisualProps {
  index: number;
}

/**
 * Theme-matched, Apple-minimalist vector visual cards for each FAQ topic,
 * replacing the legacy AI-generated monitor renders.
 */
const FaqVisual = ({ index }: FaqVisualProps) => {
  return (
    <div className="relative w-full aspect-[4/3] bg-[var(--surface-secondary)] flex items-center justify-center p-8 sm:p-10 overflow-hidden select-none">
      {/* Subtle studio radial highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, var(--accent-soft), transparent 72%)',
        }}
      />

      {index === 0 && (
        <div className="relative z-10 w-full max-w-[340px] grid grid-cols-2 gap-3.5">
          {[
            { icon: Sparkles, label: 'Channel Logos', spec: '1080 × 1080' },
            { icon: LayoutGrid, label: 'About Panels', spec: 'Modular Kits' },
            { icon: Monitor, label: 'Stream Overlays', spec: '1080p Scenes' },
            { icon: Layers, label: 'Full Branding', spec: 'End-to-End' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-hairline)] p-4 flex flex-col gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-ink)] flex items-center justify-center">
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--ink-primary)]">{item.label}</p>
                  <p className="text-[11px] text-[var(--ink-tertiary)] tabular-nums">{item.spec}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {index === 1 && (
        <div className="relative z-10 w-full max-w-[340px] flex flex-col gap-3">
          {[
            { step: '01', title: 'Vision & Brief', desc: 'Style, colors & channel goals' },
            { step: '02', title: 'Mockup Review', desc: 'Iterate concepts before finalizing' },
            { step: '03', title: 'Final Assets', desc: 'High-res PNG, JPG & kit files' },
          ].map((row) => (
            <div
              key={row.step}
              className="rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-hairline)] px-4 py-3.5 flex items-center gap-4"
            >
              <span className="w-8 h-8 rounded-full bg-[var(--accent-soft)] text-[var(--accent-ink)] text-xs font-semibold tabular-nums flex items-center justify-center shrink-0">
                {row.step}
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">{row.title}</p>
                <p className="text-xs text-[var(--ink-secondary)]">{row.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {index === 2 && (
        <div className="relative z-10 w-full max-w-[340px] rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border-hairline)] p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-ink)] flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" strokeWidth={1.8} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--ink-primary)]">Deliverable Spec</p>
              <p className="text-xs text-[var(--ink-secondary)]">Complete channel suite</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            {[
              { icon: ImageIcon, label: 'Logo Variants' },
              { icon: LayoutGrid, label: 'Panel Previews' },
              { icon: Monitor, label: 'Scene Overlays' },
              { icon: Award, label: 'Kit Summary' },
            ].map((spec) => {
              const SpecIcon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="rounded-xl bg-[var(--surface-secondary)] px-3 py-2.5 flex items-center gap-2 text-[var(--ink-primary)] font-medium"
                >
                  <SpecIcon className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0" />
                  <span>{spec.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {index === 3 && (
        <div className="relative z-10 text-center flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--accent-ink)] shadow-sm">
            <Clock className="w-9 h-9" strokeWidth={1.6} />
          </div>
          <div>
            <p className="text-5xl font-semibold tracking-tight tabular-nums text-[var(--ink-primary)]">
              3–6h
            </p>
            <p className="text-sm text-[var(--ink-secondary)] mt-1">
              Typical project turnaround
            </p>
          </div>
        </div>
      )}

      {index === 4 && (
        <div className="relative z-10 text-center flex flex-col items-center gap-5 max-w-[300px]">
          <div className="w-20 h-20 rounded-3xl bg-[var(--accent)] text-white flex items-center justify-center shadow-lg">
            <Send className="w-8 h-8" strokeWidth={1.7} />
          </div>
          <div>
            <p className="text-lg font-semibold text-[var(--ink-primary)]">Direct Commission</p>
            <p className="text-sm text-[var(--ink-secondary)] mt-1">
              Contact Form · Discord · Twitter · Instagram
            </p>
          </div>
        </div>
      )}

      {index === 5 && (
        <div className="relative z-10 w-full max-w-[340px] rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border-hairline)] p-5 space-y-2.5">
          <div className="flex items-center gap-2.5 pb-2 border-b border-[var(--border-hairline)]">
            <Tag className="w-4 h-4 text-[var(--accent-ink)]" />
            <span className="text-xs font-semibold text-[var(--ink-primary)]">
              Transparent Package Tiers
            </span>
          </div>
          {[
            { price: '$10', note: 'Logo + Wallpaper' },
            { price: '$20', note: 'Color Schemes & Extras' },
            { price: '$30', note: 'Panels + Stream Screens' },
            { price: '$40', note: 'Sub Badges & Channel Icons' },
            { price: '$50', note: 'Full Kit + Custom Emotes' },
          ].map((tier) => (
            <div key={tier.price} className="flex items-center justify-between text-xs py-1">
              <span className="font-semibold tabular-nums text-[var(--accent-ink)]">
                {tier.price}
              </span>
              <span className="text-[var(--ink-secondary)]">{tier.note}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FaqVisual;
