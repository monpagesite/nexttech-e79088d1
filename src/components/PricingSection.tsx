import React from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const PricingSection: React.FC = () => {
  const { pricing } = siteContent;

  return (
    <section id="pricing" className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="text-blue-600 text-sm font-semibold tracking-wider uppercase mb-4">
            {pricing.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            {pricing.heading}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl leading-relaxed mx-auto">
            {pricing.subtext}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-8">
          {pricing.plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-gradient-to-br from-white to-gray-50 border rounded-2xl p-8 md:p-10 transition-all duration-300 hover:transform hover:-translate-y-1 ${
                plan.recommended
                  ? 'border-blue-600 shadow-xl shadow-blue-500/20 relative'
                  : 'border-gray-200 hover:border-blue-300 hover:shadow-xl'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-500/30">
                    人気
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                <div className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
                  {plan.price}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#contact"
                className={`block text-center font-semibold px-6 py-4 rounded-full transition-all duration-300 ${
                  plan.recommended
                    ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30'
                    : 'border-2 border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                相談する
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-gray-500 text-sm">{pricing.note}</p>
      </div>
    </section>
  );
};

export default PricingSection;
