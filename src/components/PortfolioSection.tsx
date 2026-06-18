import React from 'react';
import { Monitor, CheckCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const PortfolioSection: React.FC = () => {
  const { portfolio } = siteContent;

  return (
    <section id="portfolio" className="bg-[#1A1A1A] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-[#00D9A3] text-sm font-semibold tracking-wider uppercase mb-4">
            {portfolio.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-[#F1F1EE] mb-4 tracking-tight">
            {portfolio.heading}
          </h2>
          <p className="text-[#8B8B8B] text-lg max-w-2xl leading-relaxed">
            {portfolio.subtext}
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-8">
          {portfolio.projects.map((project, index) => (
            <div
              key={project.title}
              className={`grid md:grid-cols-2 gap-8 items-center bg-[#0A0A0A] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 md:p-10 hover:border-[rgba(0,217,163,0.3)] transition-all duration-300 ${
                index % 2 === 1 ? 'md:grid-flow-dense' : ''
              }`}
            >
              {/* Image Side */}
              <div className={`relative aspect-video bg-[#1A1A1A] rounded-xl overflow-hidden border border-[rgba(255,255,255,0.05)] ${
                index % 2 === 1 ? 'md:col-start-2' : ''
              }`}>
                <div className="absolute inset-0 flex items-center justify-center text-[#5A5A5A]">
                  <Monitor size={48} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,217,163,0.05)] to-transparent"></div>
              </div>

              {/* Content Side */}
              <div className={index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}>
                <div className="inline-block px-3 py-1 rounded-full bg-[rgba(0,217,163,0.1)] border border-[rgba(0,217,163,0.2)] text-[#00D9A3] text-xs font-medium mb-4">
                  {project.client}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#F1F1EE] mb-4 tracking-tight">
                  {project.title}
                </h3>
                <p className="text-[#8B8B8B] leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Results */}
                <div className="space-y-3 mb-6">
                  {project.results.map((result) => (
                    <div key={result} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-[#00D9A3] flex-shrink-0 mt-0.5" />
                      <span className="text-[#F1F1EE] text-sm">{result}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#1A1A1A] border border-[rgba(255,255,255,0.08)] text-[#8B8B8B] text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
