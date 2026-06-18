import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '実績', href: '#portfolio' },
    { label: 'サービス', href: '#services' },
    { label: '開発プロセス', href: '#process' },
    { label: '料金', href: '#pricing' },
    { label: 'お問い合わせ', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-[rgba(255,255,255,0.08)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#00D9A3] to-[#00F5B8] rounded-lg flex items-center justify-center">
              <span className="text-[#0A0A0A] font-bold text-xl">N</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-[#F1F1EE] font-bold text-lg leading-tight">{siteContent.company.name}</div>
              <div className="text-[#8B8B8B] text-xs">{siteContent.company.nameEn}</div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[#F1F1EE] hover:text-[#00D9A3] transition-colors duration-200 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden lg:block bg-[#00D9A3] text-[#0A0A0A] font-semibold px-6 py-3 rounded-full hover:bg-[#00F5B8] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,163,0.4)] text-sm"
          >
            無料相談
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[#F1F1EE] p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-[rgba(255,255,255,0.08)]">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[#F1F1EE] hover:text-[#00D9A3] transition-colors duration-200 text-base font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="bg-[#00D9A3] text-[#0A0A0A] font-semibold px-6 py-3 rounded-full hover:bg-[#00F5B8] transition-all duration-300 text-center mt-2"
              >
                無料相談
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
