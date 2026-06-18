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
    <section id="hero" className="relative min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-white overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
      
      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-500/5 via-transparent to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-20">
        <div className="grid lg:grid-cols-[60%_40%] gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-up">
            {/* Badge */}
            <span className="inline-block px-4 py-2 rounded-full border border-blue-200 bg-blue-50 text-blue-600 text-sm font-medium mb-6">
              {hero.badge}
            </span>

            {/* Headline */}
            <h1 className="font-bold tracking-tight leading-none mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <div className="text-6xl md:text-8xl text-gray-900">
                {hero.headline.line1}
              </div>
              <div className="text-6xl md:text-8xl text-gray-900 mt-2">
                {hero.headline.line2}
              </div>
              <div className="text-6xl md:text-8xl bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent mt-2">
                {hero.headline.line3}
              </div>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed mb-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              {hero.subtext}
            </p>

            {/* Trust Metrics */}
            <div className="flex flex-wrap gap-8 items-center mb-10 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              {hero.metrics.map((metric, index) => (
                <React.Fragment key={metric.label}>
                  {index > 0 && <div className="hidden sm:block w-px h-12 bg-gray-200"></div>}
                  <div>
                    <div className="text-3xl font-bold text-gray-900">{metric.value}</div>
                    <div className="text-gray-500 text-sm mt-1">{metric.label}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <button
                onClick={handleCTAClick('#contact')}
                className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30 flex items-center justify-center gap-2"
              >
                {hero.cta.primary} <ArrowRight size={20} />
              </button>
              <button
                onClick={handleCTAClick('#portfolio')}
                className="border-2 border-gray-300 text-gray-700 font-semibold px-8 py-4 rounded-full hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
              >
                {hero.cta.secondary}
              </button>
            </div>
          </div>

          {/* Right Abstract Visual */}
          <div className="relative h-[500px] hidden lg:block">
            <div className="absolute top-0 right-0 w-64 h-80 bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200 rounded-3xl transform rotate-6 animate-float shadow-xl"></div>
            <div className="absolute top-20 right-20 w-72 h-64 bg-white border border-gray-200 rounded-3xl transform -rotate-3 animate-float shadow-2xl" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute bottom-0 right-10 w-56 h-56 bg-gradient-to-tl from-blue-50 to-white border border-blue-100 rounded-3xl animate-float shadow-lg" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
