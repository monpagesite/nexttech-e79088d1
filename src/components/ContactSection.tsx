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
    <section id="contact" className="bg-gray-50 py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="text-blue-600 text-sm font-semibold tracking-wider uppercase mb-4">
            {contact.overline}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            {contact.heading}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl leading-relaxed mx-auto">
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
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{method.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {method.description}
                </p>
                <button className="w-full bg-blue-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30">
                  {method.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Contact Info */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10 shadow-lg">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail size={20} className="text-blue-600" />
              </div>
              <div>
                <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Email</div>
                <a
                  href={`mailto:${contact.info.email}`}
                  className="text-gray-900 hover:text-blue-600 transition-colors duration-200"
                >
                  {contact.info.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone size={20} className="text-blue-600" />
              </div>
              <div>
                <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">電話</div>
                <a
                  href={`tel:${contact.info.phone}`}
                  className="text-gray-900 hover:text-blue-600 transition-colors duration-200"
                >
                  {contact.info.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-blue-600" />
              </div>
              <div>
                <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">営業時間</div>
                <div className="text-gray-900">{contact.info.hours}</div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-blue-600" />
              </div>
              <div>
                <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">所在地</div>
                <div className="text-gray-900">{contact.info.address}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
