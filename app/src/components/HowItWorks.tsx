import React from 'react';
import { Terminal, Settings, Code2 } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const steps = [
  {
    number: '01',
    icon: Terminal,
    title: 'اكتب وصف السكريبت',
    description:
      'صف بالتفصيل ما تريد أن يفعله السكريبت — مثال: لوحة أزرار، نظام طيران، أدوات admin',
  },
  {
    number: '02',
    icon: Settings,
    title: 'اختر الإعدادات المناسبة',
    description:
      'حدد نوع السكريبت وبيئته ومستوى التعقيد المطلوب',
  },
  {
    number: '03',
    icon: Code2,
    title: 'انسخ والصق في Roblox',
    description:
      'احصل على كود نظيف ومعلق جاهز للاستخدام الفوري في Studio',
  },
];

const HowItWorks: React.FC = () => {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-roblox-surface"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div
          className={`text-center mb-12 transition-all duration-600 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <h2 className="font-cairo font-bold text-3xl md:text-4xl text-roblox-text-primary">
            كيف يعمل الموقع
          </h2>
          <p className="mt-3 text-roblox-text-secondary">
            3 خطوات بسيطة للحصول على سكريبتك
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`group relative bg-roblox-bg border border-roblox-border rounded-xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover hover:border-roblox-accent/30 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: `${index * 0.12}s` }}
            >
              {/* Step Number */}
              <span
                className="absolute top-4 left-4 font-bold text-5xl leading-none select-none"
                style={{ color: 'rgba(0,176,111,0.12)' }}
              >
                {step.number}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-roblox-accent/10 flex items-center justify-center mb-4">
                <step.icon className="w-6 h-6 text-roblox-accent" />
              </div>

              {/* Content */}
              <h3 className="font-semibold text-lg text-roblox-text-primary mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-roblox-text-secondary leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Connector Lines (Desktop only) */}
        <div className="hidden md:block relative">
          <div
            className="absolute top-0 left-1/3 right-1/3 h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent, #1E3A2F, transparent)',
              transform: 'translateY(-80px)',
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
