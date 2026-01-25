import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Linkedin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'الحجر الطبيعي', path: '/stone' },
    { name: 'الرخام', path: '/marble' },
    { name: 'السيراميك', path: '/ceramic' },
    { name: 'المشاريع', path: '/projects' },
    { name: 'من نحن', path: '/about' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-[#0A0A0A] text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-[#CC0000] via-[#C9A962] to-[#CC0000]" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#CC0000]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-[#C9A962]/5 rounded-full blur-3xl" />

      <div className="container-custom section-padding relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <img src="/logo-icon.png" alt="الحريري" className="h-10" />
              <div>
                <h2 className="text-xl font-bold">الحريري للمقاولات العامة والتجارة</h2>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              منذ عام 2005، نقدم أفخر أنواع الأحجار الطبيعية والرخام والسيراميك بأعلى معايير الجودة والإحترافية.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-[#CC0000] flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              روابط سريعة
              <span className="absolute -bottom-2 right-0 w-12 h-0.5 bg-gradient-to-l from-[#CC0000] to-[#C9A962]" />
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#CC0000] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-[#CC0000] transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              تواصل معنا
              <span className="absolute -bottom-2 right-0 w-12 h-0.5 bg-gradient-to-l from-[#CC0000] to-[#C9A962]" />
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#CC0000]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={18} className="text-[#CC0000]" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">الجوال / واتساب</p>
                  <a href="tel:+966590809988" className="text-white hover:text-[#CC0000] transition-colors" dir="ltr">
                    +966 59 080 9988
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#CC0000]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail size={18} className="text-[#CC0000]" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">البريد الإلكتروني</p>
                  <a href="mailto:info@alhariristone.com" className="text-white hover:text-[#CC0000] transition-colors">
                    info@alhariristone.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#CC0000]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={18} className="text-[#CC0000]" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">الموقع</p>
                  <p className="text-white">جدة، المملكة العربية السعودية</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Working Hours & CTA */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              ساعات العمل
              <span className="absolute -bottom-2 right-0 w-12 h-0.5 bg-gradient-to-l from-[#CC0000] to-[#C9A962]" />
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-[#C9A962]" />
                <span className="text-gray-400">السبت - الخميس: 8 ص - 8 م</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-[#C9A962]" />
                <span className="text-gray-400">الجمعة: مغلق</span>
              </li>
            </ul>
            <a
              href="https://wa.me/966590809988?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA%D9%83%D9%85"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/30"
            >
              <MessageCircle size={20} />
              <span>تواصل معنا الآن</span>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-right">
              © {new Date().getFullYear()} مؤسسة الحريري للأحجار والرخام. جميع الحقوق محفوظة
            </p>
            <p className="text-gray-600 text-sm" dir="ltr">
              AL-HARIRI EST. STONE-MARBLE
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
