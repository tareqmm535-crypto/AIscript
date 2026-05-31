import React from 'react';
import { Wand2, Zap, Shield, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToGenerator = () => {
    const element = document.getElementById('generator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const badges = [
    { icon: Zap, label: 'سريع وفعال' },
    { icon: Shield, label: 'كود نظيف وآمن' },
    { icon: Sparkles, label: 'ذكاء اصطناعي متقدم' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
      style={{ paddingTop: '120px', paddingBottom: '4rem' }}
    >
      {/* Main Title */}
      <h1
        className="font-cairo font-bold text-center text-roblox-text-primary animate-blurIn"
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          animationDelay: '0.2s',
          opacity: 0,
        }}
      >
        مولد أكواد روبلوكس الذكي
      </h1>

      {/* Subtitle */}
      <p
        className="font-cairo text-center text-roblox-text-secondary mt-4 animate-blurInSmall"
        style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
          animationDelay: '0.35s',
          opacity: 0,
        }}
      >
        حوّل أفكارك إلى سكريبتات جاهزة بلحظات
      </p>

      {/* CTA Button */}
      <button
        onClick={scrollToGenerator}
        className="mt-8 flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg bg-roblox-accent text-roblox-bg hover:bg-roblox-accent-hover transition-all duration-200 shadow-accent hover:shadow-accent-hover hover:-translate-y-0.5 animate-scaleIn"
        style={{
          animationDelay: '0.5s',
          opacity: 0,
        }}
      >
        <Wand2 className="w-5 h-5" />
        ابدأ التوليد
      </button>

      {/* Quick Features Badges */}
      <div
        className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8 animate-fadeInUp"
        style={{
          animationDelay: '0.7s',
          opacity: 0,
        }}
      >
        {badges.map((badge, index) => (
          <div
            key={badge.label}
            className="flex items-center gap-2 animate-fadeInUp"
            style={{
              animationDelay: `${0.8 + index * 0.1}s`,
              opacity: 0,
            }}
          >
            <badge.icon className="w-5 h-5 text-roblox-accent" />
            <span className="text-sm text-roblox-text-muted">{badge.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
