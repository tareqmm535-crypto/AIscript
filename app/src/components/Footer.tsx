import React from 'react';
import { Code2 } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const Footer: React.FC = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'الرئيسية', id: 'hero' },
    { label: 'التوليد', id: 'generator' },
    { label: 'المميزات', id: 'features' },
    { label: 'الدليل', id: 'how-it-works' },
  ];

  return (
    <footer
      ref={ref}
      className="border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-8 transition-all duration-500 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {/* Logo & Description */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-roblox-accent" />
              <span className="font-cairo font-bold text-roblox-text-primary">
                مولد Roblox
              </span>
            </div>
            <p className="text-sm text-roblox-text-muted">
              أداة ذكية لتوليد سكريبتات Roblox
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center gap-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm text-roblox-text-secondary hover:text-roblox-text-primary transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-1.5 text-sm text-roblox-text-muted">
            <span>📧 support@robloxgen.dev</span>
            <span>🐙 github.com/robloxgen</span>
            <span>💬 discord.gg/robloxgen</span>
          </div>
        </div>

        {/* Copyright */}
        <div
          className={`mt-8 pt-6 border-t border-white/[0.08] text-center transition-all duration-500 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
          style={{ transitionDelay: '0.1s' }}
        >
          <p className="text-sm text-roblox-text-muted">
            2025 مولد Roblox. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
