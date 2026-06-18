import React from 'react';
import { Monitor, CheckCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const PortfolioSection: React.FC = () => {
  const { portfolio } = siteContent;

  return (
    <section id="portfolio" className="bg-gray-50 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-blue-600 text-sm font-semibold tracking-wider uppercase mb-4">
            {portfolio.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            {portfolio.heading}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
            {portfolio.subtext}
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-8">
          {portfolio.projects.map((project, index) => (
            <div
              key={project.title}
              className={`grid md:grid-cols-2 gap-8 items-center bg-white border border-gray-200 rounded-2xl p-8 md:p-10 hover:border-blue-300 hover:shadow-xl transition-all duration-300 ${
                index % 2 === 1 ? 'md:grid-flow-dense' : ''
              }`}
            >
              {/* Image Side */}
              <div className={`relative aspect-video bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl overflow-hidden border border-gray-200 ${
                index % 2 === 1 ? 'md:col-start-2' : ''
              }`}>
                <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                  <Monitor size={48} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent"></div>
              </div>

              {/* Content Side */}
              <div className={index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}>
                <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-medium mb-4">
                  {project.client}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Results */}
                <div className="space-y-3 mb-6">
                  {project.results.map((result) => (
                    <div key={result} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{result}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-gray-600 text-xs font-medium"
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
