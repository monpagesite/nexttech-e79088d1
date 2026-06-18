import React from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const PricingSection: React.FC = () => {
  const { pricing } = siteContent;

  return (
    <section id="pricing" className="bg-[#0A0A0A] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="text-[#00D9A3] text-sm font-semibold tracking-wider uppercase mb-4">
            {pricing.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-[#F1F1EE] mb-4 tracking-tight">
            {pricing.heading}
          </h2>
          <p className="text-[#8B8B8B] text-lg max-w-2xl leading-relaxed mx-auto">
            {pricing.subtext}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-8">
          {pricing.plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-[#1A1A1A] border rounded-2xl p-8 md:p-10 transition-all duration-300 hover:transform hover:-translate-y-1 ${
                plan.recommended
                  ? 'border-[#00D9A3] shadow-[0_0_30px_rgba(0,217,163,0.2)] relative'
                  : 'border-[rgba(255,255,255,0.08)] hover:border-[rgba(0,217,163,0.3)]'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#00D9A3] to-[#00F5B8] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider">
                    人気
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#F1F1EE] mb-2">{plan.name}</h3>
                <p className="text-[#8B8B8B] text-sm mb-4">{plan.description}</p>
                <div className="text-4xl md:text-5xl font-bold text-[#F1F1EE] tracking-tight">
                  {plan.price}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={20} className="text-[#00D9A3] flex-shrink-0 mt-0.5" />
                    <span className="text-[#F1F1EE] text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#contact"
                className={`block text-center font-semibold px-6 py-4 rounded-full transition-all duration-300 ${
                  plan.recommended
                    ? 'bg-[#00D9A3] text-[#0A0A0A] hover:bg-[#00F5B8] hover:shadow-[0_0_30px_rgba(0,217,163,0.4)]'
                    : 'border-2 border-[rgba(255,255,255,0.15)] text-[#F1F1EE] hover:border-[#00D9A3] hover:text-[#00D9A3]'
                }`}
              >
                相談する
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-[#5A5A5A] text-sm">{pricing.note}</p>
      </div>
    </section>
  );
};

export default PricingSection;
