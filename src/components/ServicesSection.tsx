import React from 'react';
import { Monitor, Smartphone, ShoppingCart, Settings, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Monitor,
  Smartphone,
  ShoppingCart,
  Settings,
};

const ServicesSection: React.FC = () => {
  const { services } = siteContent;

  return (
    <section id="services" className="bg-[#0A0A0A] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-[#00D9A3] text-sm font-semibold tracking-wider uppercase mb-4">
            {services.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-[#F1F1EE] mb-4 tracking-tight">
            {services.heading}
          </h2>
          <p className="text-[#8B8B8B] text-lg max-w-2xl leading-relaxed">
            {services.subtext}
          </p>
        </div>

        {/* Services Grid - Asymmetric Layout */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {services.offerings.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            const isLarge = index === 0 || index === 3;

            return (
              <div
                key={service.title}
                className={`bg-[#1A1A1A] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 md:p-10 hover:border-[rgba(0,217,163,0.3)] transition-all duration-300 hover:transform hover:-translate-y-1 ${
                  isLarge ? 'md:col-span-1' : ''
                }`}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-[rgba(0,217,163,0.1)] to-transparent border border-[rgba(0,217,163,0.2)] rounded-xl flex items-center justify-center mb-6">
                  <Icon size={28} className="text-[#00D9A3]" />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-[#F1F1EE] mb-4 tracking-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#8B8B8B] leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00D9A3] flex-shrink-0 mt-2"></div>
                      <span className="text-[#F1F1EE] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#00D9A3] hover:text-[#00F5B8] transition-colors duration-200 text-sm font-medium group"
                >
                  相談する
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
