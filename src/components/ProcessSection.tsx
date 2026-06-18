import React from 'react';
import { Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ProcessSection: React.FC = () => {
  const { process } = siteContent;

  return (
    <section id="process" className="bg-gray-50 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-blue-600 text-sm font-semibold tracking-wider uppercase mb-4">
            {process.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            {process.heading}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
            {process.subtext}
          </p>
        </div>

        {/* Process Steps - Timeline Layout */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-16 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-blue-400 to-transparent hidden sm:block"></div>

          <div className="space-y-12 md:space-y-16">
            {process.steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Step Number Circle */}
                <div className="absolute left-0 md:left-8 w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center font-bold text-white text-xl border-4 border-gray-50 z-10 shadow-lg shadow-blue-500/30">
                  {step.number}
                </div>

                {/* Content */}
                <div className="ml-24 md:ml-32 bg-white border border-gray-200 rounded-2xl p-8 md:p-10 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                      {step.title}
                    </h3>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-medium whitespace-nowrap">
                      <Clock size={16} />
                      {step.duration}
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-lg">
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
            className="inline-block bg-blue-600 text-white font-semibold px-8 py-4 rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30"
          >
            開発プロセスについて相談する
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
