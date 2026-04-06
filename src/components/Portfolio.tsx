import { useState } from 'react';
import { projects } from '@/data/projects';
import TwitchModal from './TwitchModal';
import type { Project } from '@/data/projects';

const Portfolio = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <section id="portfolio" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">Featured Twitch Projects</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Click any project to see the full Twitch channel branding I designed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {projects.map(p => (
              <button
                key={p.id}
                onClick={() => setSelected(p)}
                className="group text-left rounded-xl overflow-hidden glass-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {/* Thumbnail banner */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={p.banner}
                    alt={`${p.name} banner`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  {/* Avatar overlay */}
                  <div className="absolute bottom-3 left-4 flex items-end gap-3">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-card bg-card">
                      <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-lg text-foreground">{p.name}</h3>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-primary">
                      <path d="M12.5 3.5L6 10L3.5 7.5L2 9L6 13L14 5L12.5 3.5Z" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Full channel branding — Logo, Panels, Banner & more
                  </p>
                  {/* Panel thumbnails preview */}
                  <div className="flex gap-1.5 overflow-hidden">
                    {p.panels.slice(0, 4).map((panel, i) => (
                      <div key={i} className="w-16 h-10 rounded overflow-hidden flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
                        <img src={panel.src} alt={panel.label} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                    ))}
                    {p.panels.length > 4 && (
                      <div className="w-16 h-10 rounded bg-secondary flex items-center justify-center text-xs text-muted-foreground flex-shrink-0">
                        +{p.panels.length - 4}
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>View Full Design</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && <TwitchModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
};

export default Portfolio;
