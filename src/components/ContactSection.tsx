import React from 'react';
import { Calendar, MessageCircle, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Calendar,
  MessageCircle,
  Mail,
};

const ContactSection: React.FC = () => {
  const { contact } = siteContent;

  return (
    <section id="contact" className="bg-[#1A1A1A] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="text-[#00D9A3] text-sm font-semibold tracking-wider uppercase mb-4">
            {contact.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-[#F1F1EE] mb-4 tracking-tight">
            {contact.heading}
          </h2>
          <p className="text-[#8B8B8B] text-lg max-w-2xl leading-relaxed mx-auto">
            {contact.subtext}
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-16">
          {contact.methods.map((method) => {
            const Icon = iconMap[method.icon as keyof typeof iconMap];
            return (
              <div
                key={method.title}
                className="bg-[#0A0A0A] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 hover:border-[rgba(0,217,163,0.3)] transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[rgba(0,217,163,0.1)] to-transparent border border-[rgba(0,217,163,0.2)] rounded-xl flex items-center justify-center mb-6">
                  <Icon size={28} className="text-[#00D9A3]" />
                </div>
                <h3 className="text-xl font-bold text-[#F1F1EE] mb-3">{method.title}</h3>
                <p className="text-[#8B8B8B] text-sm leading-relaxed mb-6">
                  {method.description}
                </p>
                <button className="w-full bg-[#00D9A3] text-[#0A0A0A] font-semibold px-6 py-3 rounded-full hover:bg-[#00F5B8] transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,163,0.4)]">
                  {method.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Contact Info */}
        <div className="bg-[#0A0A0A] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 md:p-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[rgba(0,217,163,0.1)] border border-[rgba(0,217,163,0.2)] rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail size={20} className="text-[#00D9A3]" />
              </div>
              <div>
                <div className="text-[#8B8B8B] text-xs uppercase tracking-wider mb-1">Email</div>
                <a
                  href={`mailto:${contact.info.email}`}
                  className="text-[#F1F1EE] hover:text-[#00D9A3] transition-colors duration-200"
                >
                  {contact.info.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[rgba(0,217,163,0.1)] border border-[rgba(0,217,163,0.2)] rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone size={20} className="text-[#00D9A3]" />
              </div>
              <div>
                <div className="text-[#8B8B8B] text-xs uppercase tracking-wider mb-1">電話</div>
                <a
                  href={`tel:${contact.info.phone}`}
                  className="text-[#F1F1EE] hover:text-[#00D9A3] transition-colors duration-200"
                >
                  {contact.info.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[rgba(0,217,163,0.1)] border border-[rgba(0,217,163,0.2)] rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-[#00D9A3]" />
              </div>
              <div>
                <div className="text-[#8B8B8B] text-xs uppercase tracking-wider mb-1">営業時間</div>
                <div className="text-[#F1F1EE]">{contact.info.hours}</div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[rgba(0,217,163,0.1)] border border-[rgba(0,217,163,0.2)] rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-[#00D9A3]" />
              </div>
              <div>
                <div className="text-[#8B8B8B] text-xs uppercase tracking-wider mb-1">所在地</div>
                <div className="text-[#F1F1EE]">{contact.info.address}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
