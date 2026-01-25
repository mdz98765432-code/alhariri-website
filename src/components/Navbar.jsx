import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'الحجر الطبيعي', path: '/stone' },
    { name: 'الرخام', path: '/marble' },
    { name: 'السيراميك', path: '/ceramic' },
    { name: 'المشاريع', path: '/projects' },
    { name: 'من نحن', path: '/about' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  const whatsappLink = "https://wa.me/966590809988?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA%D9%83%D9%85";

  return (
    <>
      {/* Top Banner Bar - Full Width */}
      <div className={`fixed top-0 left-0 right-0 w-full z-50 bg-black transition-all duration-500 ${
        isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-24 opacity-100'
      }`}>
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-black via-[#1A1A1A] to-black">
          <img
            src="/logo-banner.png"
            alt="AL-HARIRI EST. STONE-MARBLE"
            className="h-16 md:h-20 w-auto object-contain"
          />
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'top-0 bg-[#0A0A0A]/95 backdrop-blur-md shadow-2xl py-3'
            : 'top-24 bg-[#0A0A0A]/80 backdrop-blur-sm py-4'
        }`}
      >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img src="/logo-icon.png" alt="الحريري" className="h-12" />
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-lg leading-tight">الحريري للمقاولات العامة والتجارة</h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg relative group ${
                  location.pathname === link.path
                    ? 'text-[#CC0000]'
                    : 'text-white hover:text-[#CC0000]'
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 right-0 h-0.5 bg-gradient-to-l from-[#CC0000] to-[#C9A962] transition-all duration-300 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* WhatsApp Button & Mobile Menu */}
          <div className="flex items-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-5 py-2.5 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/30"
            >
              <MessageCircle size={18} />
              <span>واتساب</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-[#1A1A1A]/95 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 text-base font-medium transition-all duration-300 rounded-xl ${
                  location.pathname === link.path
                    ? 'text-[#CC0000] bg-[#CC0000]/10'
                    : 'text-white hover:text-[#CC0000] hover:bg-white/5'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-5 py-3 rounded-xl font-medium transition-all duration-300 mt-3"
            >
              <MessageCircle size={20} />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
};

export default Navbar;
