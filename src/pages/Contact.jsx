import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { getWhatsAppLink, PHONE_NUMBER } from '../constants';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = [
      `الاسم: ${formData.name}`,
      `الجوال: ${formData.phone}`,
      formData.email ? `البريد: ${formData.email}` : '',
      `الموضوع: ${formData.subject}`,
      `الرسالة: ${formData.message}`,
    ].filter(Boolean).join('\n');

    window.open(getWhatsAppLink(whatsappMessage), '_blank');

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'الجوال / واتساب',
      value: '+966 59 080 9988',
      link: 'tel:+966590809988',
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      value: 'info@alhariristone.com',
      link: 'mailto:info@alhariristone.com',
    },
    {
      icon: MapPin,
      title: 'الموقع',
      value: 'جدة، المملكة العربية السعودية',
      link: 'https://maps.google.com/?q=Jeddah,Saudi+Arabia',
    },
    {
      icon: Clock,
      title: 'ساعات العمل',
      value: 'السبت - الخميس: 8 ص - 8 م',
      link: null,
    },
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/images/التصميم12.jpg"
            alt="تواصل معنا"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/50" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-6 py-2 bg-[#CC0000]/20 backdrop-blur-sm border border-[#CC0000]/30 rounded-full text-[#C9A962] text-sm font-medium mb-6">
            نسعد بتواصلكم
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-display">
            تواصل معنا
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            نحن هنا لمساعدتك. تواصل معنا وسنرد عليك في أقرب وقت
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-[#F5F5F0] hover:bg-[#CC0000] group transition-all duration-500 hover-lift"
              >
                <div className="w-14 h-14 rounded-xl bg-[#CC0000] group-hover:bg-white flex items-center justify-center mb-4 transition-colors duration-300">
                  <info.icon size={24} className="text-white group-hover:text-[#CC0000] transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-white mb-2 transition-colors duration-300">
                  {info.title}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-gray-600 group-hover:text-white/80 transition-colors duration-300 hover:underline"
                    dir={info.icon === Phone ? 'ltr' : undefined}
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                    {info.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding bg-[#F5F5F0]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl">
              <SectionTitle
                subtitle="أرسل رسالة"
                title="نموذج التواصل"
                description="املأ النموذج وسيتم إرسال رسالتك مباشرة عبر واتساب"
                center={false}
              />

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#25D366]/10 flex items-center justify-center">
                    <CheckCircle size={48} className="text-[#25D366]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">تم إرسال رسالتك بنجاح!</h3>
                  <p className="text-gray-600">سنتواصل معك في أقرب وقت ممكن</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                        الاسم الكامل *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#CC0000] focus:ring-2 focus:ring-[#CC0000]/20 outline-none transition-all duration-300"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                        رقم الجوال *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#CC0000] focus:ring-2 focus:ring-[#CC0000]/20 outline-none transition-all duration-300"
                        placeholder="05xxxxxxxx"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#CC0000] focus:ring-2 focus:ring-[#CC0000]/20 outline-none transition-all duration-300"
                      placeholder="example@email.com"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      الموضوع *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#CC0000] focus:ring-2 focus:ring-[#CC0000]/20 outline-none transition-all duration-300 bg-white"
                    >
                      <option value="">اختر الموضوع</option>
                      <option value="استفسار عن الحجر الطبيعي">استفسار عن الحجر الطبيعي</option>
                      <option value="استفسار عن الرخام">استفسار عن الرخام</option>
                      <option value="استفسار عن السيراميك">استفسار عن السيراميك</option>
                      <option value="طلب عرض سعر">طلب عرض سعر</option>
                      <option value="استفسار عام">استفسار عام</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      الرسالة *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#CC0000] focus:ring-2 focus:ring-[#CC0000]/20 outline-none transition-all duration-300 resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary flex items-center justify-center gap-2 text-lg"
                  >
                    <Send size={20} />
                    إرسال عبر واتساب
                  </button>
                </form>
              )}
            </div>

            {/* Map & WhatsApp */}
            <div className="space-y-8">
              {/* Map */}
              <div className="bg-white p-4 rounded-3xl shadow-xl overflow-hidden h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d238132.5543689088!2d39.01765078671874!3d21.485810899999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d01fb1137e59%3A0xe059579737b118db!2sJeddah%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1703123456789!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '1rem' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="موقع مؤسسة الحريري للأحجار والرخام"
                />
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-gradient-to-br from-[#25D366] to-[#128C7E] p-8 rounded-3xl text-white">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">تواصل عبر واتساب</h3>
                    <p className="text-white/80 mb-4">
                      للرد السريع والمباشر، تواصل معنا عبر واتساب
                    </p>
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-[#25D366] px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:shadow-lg"
                    >
                      <MessageCircle size={20} />
                      ابدأ المحادثة الآن
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-[#1A1A1A] p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-white mb-6">معلومات التواصل السريع</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+966590809988"
                    className="flex items-center gap-4 text-gray-300 hover:text-[#CC0000] transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#CC0000]/10 flex items-center justify-center">
                      <Phone size={20} className="text-[#CC0000]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">اتصل بنا</div>
                      <div className="font-medium" dir="ltr">+966 59 080 9988</div>
                    </div>
                  </a>
                  <a
                    href="mailto:info@alhariristone.com"
                    className="flex items-center gap-4 text-gray-300 hover:text-[#CC0000] transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#CC0000]/10 flex items-center justify-center">
                      <Mail size={20} className="text-[#CC0000]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">راسلنا</div>
                      <div className="font-medium">info@alhariristone.com</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
