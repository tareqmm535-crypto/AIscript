import React, { useState, useEffect } from 'react';
import { Code2, Wand2, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [showCta, setShowCta] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowCta(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'الرئيسية', id: 'hero' },
    { label: 'التوليد', id: 'generator' },
    { label: 'المميزات', id: 'features' },
    { label: 'الدليل', id: 'how-it-works' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 animate-slideDown"
      style={{
        background: 'rgba(10,15,28,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
            <Code2 className="w-6 h-6 text-roblox-accent" />
            <span className="font-cairo font-bold text-lg text-roblox-text-primary">
              مولد Roblox
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm font-medium text-roblox-text-secondary hover:text-roblox-text-primary transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo('generator')}
              className={`
                hidden md:flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm
                bg-roblox-accent text-roblox-bg hover:bg-roblox-accent-hover
                transition-all duration-300 shadow-accent hover:shadow-accent-hover hover:-translate-y-0.5
                ${showCta ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5 pointer-events-none'}
              `}
            >
              <Wand2 className="w-4 h-4" />
              ابدأ التوليد
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-roblox-text-secondary hover:text-roblox-text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-roblox-border/30">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-right text-sm font-medium text-roblox-text-secondary hover:text-roblox-text-primary transition-colors duration-200 py-2"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('generator')}
                className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm bg-roblox-accent text-roblox-bg hover:bg-roblox-accent-hover transition-all duration-200"
              >
                <Wand2 className="w-4 h-4" />
                ابدأ التوليد
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
