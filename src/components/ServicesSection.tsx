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
    <section id="services" className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-blue-600 text-sm font-semibold tracking-wider uppercase mb-4">
            {services.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            {services.heading}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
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
                className={`bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-2xl p-8 md:p-10 hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1 ${
                  isLarge ? 'md:col-span-1' : ''
                }`}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                  <Icon size={28} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 mt-2"></div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors duration-200 text-sm font-medium group"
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
