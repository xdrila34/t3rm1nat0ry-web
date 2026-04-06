import { useState, useEffect } from 'react';

const testimonials = [
  { name: 'CELESTIAL', text: 'The design work is absolutely exceptional. Premium quality and professional execution throughout every detail.', role: 'Twitch Streamer' },
  { name: 'GULLY', text: 'Outstanding design expertise. The quality of work is unmatched and truly impressive.', role: 'Twitch Streamer' },
  { name: 'NBK GUAPO', text: 'Incredible attention to detail and flawless design. This is top-tier creative work.', role: 'Twitch Streamer' },
  { name: 'PORTER', text: 'Exceptional creativity and impeccable execution. The work speaks volumes about the skill and dedication.', role: 'Twitch Streamer' },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-primary text-sm font-medium uppercase tracking-wider">Testimonials</span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-12">What Streamers Say</h2>

        <div className="relative min-h-[200px]">
          {testimonials.map((t, i) => (
            <div key={i} className={`absolute inset-0 transition-all duration-500 ${i === current ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
              <blockquote className="text-lg sm:text-xl text-foreground/90 italic mb-6 leading-relaxed">"{t.text}"</blockquote>
              <div>
                <p className="font-semibold text-primary">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-6' : 'bg-muted-foreground/30'}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
