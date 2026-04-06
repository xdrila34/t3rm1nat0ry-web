import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-6 animate-pulse-glow">
          ✦ Twitch Graphic Designer
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight mb-6">
          I Design Twitch Brands That Make Streamers{' '}
          <span className="gradient-text">Stand Out</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Logos • Panels • Emotes • Overlays • Banners • Full Channel Kits
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={() => scrollTo('portfolio')} className="px-8 py-3.5 rounded-lg gradient-purple font-semibold text-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/40 hover:scale-105 text-sm">
            See My Work
          </button>
          <button onClick={() => scrollTo('contact')} className="px-8 py-3.5 rounded-lg border border-primary/40 bg-primary/5 font-semibold text-foreground transition-all duration-300 hover:bg-primary/15 hover:border-primary/60 text-sm">
            Get Your Custom Kit
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-muted-foreground/30 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
