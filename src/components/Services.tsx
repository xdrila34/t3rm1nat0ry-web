const services = [
  { icon: '🎨', title: 'Channel Logos', desc: 'Unique brand identity that captures your streaming personality.' },
  { icon: '📋', title: 'About Panels', desc: 'Custom Twitch panels that organize your channel professionally.' },
  { icon: '😎', title: 'Emotes & Badges', desc: 'Expressive emotes and sub badges your community will love.' },
  { icon: '🖥️', title: 'Stream Overlays', desc: 'Dynamic overlays for alerts, webcam frames, and transitions.' },
  { icon: '🌙', title: 'Offline Banners', desc: 'Eye-catching offline screens that keep viewers engaged.' },
  { icon: '📦', title: 'Full Branding Kits', desc: 'Complete channel rebrand — everything from logo to panels.' },
];

const Services = () => (
  <section id="services" className="py-24 px-4">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-primary text-sm font-medium uppercase tracking-wider">What I Offer</span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">Services</h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Everything you need to build a standout Twitch brand, from scratch or a full rebrand.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="group glass-card rounded-xl p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
          >
            <div className="text-4xl mb-4">{s.icon}</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
