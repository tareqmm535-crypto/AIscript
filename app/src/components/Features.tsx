import React from 'react';
import { Code2, Zap, Sparkles, Settings } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const features = [
  {
    icon: Code2,
    title: 'دعم لغة Luau الحديثة',
    description: 'سكريبتات متوافقة مع أحدث معايير Roblox و Luau',
  },
  {
    icon: Zap,
    title: 'توليد فوري',
    description: 'احصل على الكود خلال ثوانٍ دون انتظار',
  },
  {
    icon: Sparkles,
    title: 'كود نظيف ومعلق',
    description: 'تعليقات عربية توضح طريقة الاستخدام والوظائف',
  },
  {
    icon: Settings,
    title: 'خيارات متقدمة',
    description: 'تحكم كامل في نوع السكريبت وبيئته ومستوى التعقيد',
  },
];

const Features: React.FC = () => {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <section
      id="features"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div
          className={`text-center mb-12 transition-all duration-600 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <h2 className="font-cairo font-bold text-3xl md:text-4xl text-roblox-text-primary">
            مميزات الموقع
          </h2>
          <p className="mt-3 text-roblox-text-secondary">
            كل ما تحتاجه لتوليد سكريبتات احترافية
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group bg-roblox-surface border border-roblox-border rounded-xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover hover:border-roblox-accent/30 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: `${index * 0.12}s` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-roblox-accent/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-roblox-accent" />
              </div>

              {/* Content */}
              <h3 className="font-semibold text-lg text-roblox-text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-roblox-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
