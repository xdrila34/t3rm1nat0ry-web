import designerPhoto from '@/assets/designer-photo.png';

const stats = [
  { value: '20+', label: 'Projects Completed' },
  { value: '2+', label: 'Years Experience' },
  { value: '6', label: 'Happy Streamers' },
  { value: '>6h', label: 'Avg. Turnaround' },
];

const AboutMe = () => (
  <section id="about" className="py-24 px-4">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="w-64 h-64 sm:w-80 sm:h-80 mx-auto rounded-2xl overflow-hidden neon-border">
            <img src={designerPhoto} alt="T3RM1NAT0Ry" className="w-full h-full object-cover" loading="lazy" width={512} height={512} />
          </div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-[60px]" />
        </div>
        <div>
          <span className="text-primary text-sm font-medium uppercase tracking-wider">About Me</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-6">The Designer Behind the Brand</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Hey! I'm T3RM1NAT0Ry — a Twitch graphic designer specializing in full channel brandings that make streamers look professional and unforgettable.
          </p>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            From logos and panels to banners and full branding kits, I create immersive channel experiences that represent your unique personality. Every project is custom, every design is unique.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="text-center glass-card rounded-lg p-4">
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutMe;
