import React from 'react';
import { Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ProcessSection: React.FC = () => {
  const { process } = siteContent;

  return (
    <section id="process" className="bg-[#1A1A1A] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-[#00D9A3] text-sm font-semibold tracking-wider uppercase mb-4">
            {process.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-[#F1F1EE] mb-4 tracking-tight">
            {process.heading}
          </h2>
          <p className="text-[#8B8B8B] text-lg max-w-2xl leading-relaxed">
            {process.subtext}
          </p>
        </div>

        {/* Process Steps - Timeline Layout */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-16 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D9A3] via-[rgba(0,217,163,0.3)] to-transparent hidden sm:block"></div>

          <div className="space-y-12 md:space-y-16">
            {process.steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Step Number Circle */}
                <div className="absolute left-0 md:left-8 w-16 h-16 bg-gradient-to-br from-[#00D9A3] to-[#00F5B8] rounded-full flex items-center justify-center font-bold text-[#0A0A0A] text-xl border-4 border-[#1A1A1A] z-10">
                  {step.number}
                </div>

                {/* Content */}
                <div className="ml-24 md:ml-32 bg-[#0A0A0A] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 md:p-10 hover:border-[rgba(0,217,163,0.3)] transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-[#F1F1EE] tracking-tight">
                      {step.title}
                    </h3>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,217,163,0.1)] border border-[rgba(0,217,163,0.2)] text-[#00D9A3] text-sm font-medium whitespace-nowrap">
                      <Clock size={16} />
                      {step.duration}
                    </div>
                  </div>
                  <p className="text-[#8B8B8B] leading-relaxed text-lg">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-block bg-[#00D9A3] text-[#0A0A0A] font-semibold px-8 py-4 rounded-full hover:bg-[#00F5B8] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,163,0.4)]"
          >
            開発プロセスについて相談する
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
