import React from 'react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const { footer } = siteContent;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-white border-t border-gray-200 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <div>
                <div className="text-gray-900 font-bold text-lg leading-tight">
                  {siteContent.company.name}
                </div>
                <div className="text-gray-500 text-xs">{siteContent.company.nameEn}</div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed max-w-md">
              {footer.tagline}
            </p>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-gray-900 font-bold mb-4">{footer.links.services.title}</h3>
            <ul className="space-y-3">
              {footer.links.services.items.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-4">
            <h3 className="text-gray-900 font-bold mb-4">{footer.links.company.title}</h3>
            <ul className="space-y-3">
              {footer.links.company.items.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">{footer.copyright}</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200 text-sm">
                プライバシーポリシー
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors duration-200 text-sm">
                利用規約
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
