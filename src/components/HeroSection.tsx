import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  const handleCTAClick = (href: string) => (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen bg-[#0A0A0A] overflow-hidden">
      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-[rgba(0,217,163,0.05)] via-transparent to-transparent opacity-50"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-20">
        <div className="grid lg:grid-cols-[60%_40%] gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            {/* Badge */}
            <span className="inline-block px-4 py-2 rounded-full border border-[rgba(0,217,163,0.3)] text-[#00D9A3] text-sm font-medium mb-6">
              {hero.badge}
            </span>

            {/* Headline */}
            <h1 className="font-bold tracking-tight leading-none mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <div className="text-6xl md:text-8xl text-[#F1F1EE]">
                {hero.headline.line1}
              </div>
              <div className="text-6xl md:text-8xl text-[#F1F1EE] mt-2">
                {hero.headline.line2}
              </div>
              <div className="text-6xl md:text-8xl bg-gradient-to-r from-[#00D9A3] to-[#00F5B8] bg-clip-text text-transparent mt-2">
                {hero.headline.line3}
              </div>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-[#8B8B8B] max-w-xl leading-relaxed mb-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              {hero.subtext}
            </p>

            {/* Trust Metrics */}
            <div className="flex flex-wrap gap-8 items-center mb-10 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              {hero.metrics.map((metric, index) => (
                <React.Fragment key={metric.label}>
                  {index > 0 && <div className="hidden sm:block w-px h-12 bg-[rgba(255,255,255,0.08)]"></div>}
                  <div>
                    <div className="text-3xl font-bold text-[#F1F1EE]">{metric.value}</div>
                    <div className="text-[#8B8B8B] text-sm mt-1">{metric.label}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <button
                onClick={handleCTAClick('#contact')}
                className="bg-[#00D9A3] text-[#0A0A0A] font-semibold px-8 py-4 rounded-full hover:bg-[#00F5B8] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,163,0.4)] flex items-center justify-center gap-2"
              >
                {hero.cta.primary} <ArrowRight size={20} />
              </button>
              <button
                onClick={handleCTAClick('#portfolio')}
                className="border-2 border-[rgba(255,255,255,0.15)] text-[#F1F1EE] font-semibold px-8 py-4 rounded-full hover:border-[#00D9A3] hover:text-[#00D9A3] transition-all duration-300"
              >
                {hero.cta.secondary}
              </button>
            </div>
          </div>

          {/* Right Abstract Visual */}
          <div className="relative h-[500px] hidden lg:block">
            <div className="absolute top-0 right-0 w-64 h-80 bg-gradient-to-br from-[rgba(0,217,163,0.1)] to-transparent border border-[rgba(0,217,163,0.2)] rounded-3xl transform rotate-6 animate-float"></div>
            <div className="absolute top-20 right-20 w-72 h-64 bg-[#1A1A1A] border border-[rgba(255,255,255,0.08)] rounded-3xl transform -rotate-3 animate-float" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute bottom-0 right-10 w-56 h-56 bg-gradient-to-tl from-[rgba(0,217,163,0.15)] to-transparent border border-[rgba(0,217,163,0.25)] rounded-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
