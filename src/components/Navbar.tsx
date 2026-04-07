import { useState, useEffect } from 'react';
import logo from '@/assets/logo.png';

const navLinks = ['Home', 'Services', 'Portfolio', 'About', 'FAQ', 'Contact'];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    // Special case for About -> about, FAQ -> faq, others lowercase
    let sectionId = id.toLowerCase();
    if (id === 'About') sectionId = 'about';
    if (id === 'FAQ') sectionId = 'faq';
    if (id === 'Home') sectionId = 'root';
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-lg shadow-primary/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="T3RM1NAT0Ry" className="w-8 h-8 object-contain" />
            <span className="font-bold text-lg text-foreground">T3RM1NAT0Ry</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-[-4px] after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
              >
                {link}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollTo('Contact')}
              className="px-5 py-2 rounded-lg gradient-purple text-sm font-semibold text-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 hover:scale-105"
            >
              Book a Commission
            </button>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-foreground p-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-md border-t border-border">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map(link => (
              <button key={link} onClick={() => scrollTo(link)} className="block w-full text-left text-sm text-muted-foreground hover:text-foreground py-2">
                {link}
              </button>
            ))}
            <button onClick={() => scrollTo('Contact')} className="w-full px-5 py-2 rounded-lg gradient-purple text-sm font-semibold text-foreground mt-2">
              Book a Commission
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
