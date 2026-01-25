import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import Lightbox from '../components/Lightbox';

const Marble = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const products = [
    {
      id: 1,
      title: 'رخام كرارا إيطالي',
      description: 'رخام كرارا الإيطالي الأصلي بعروقه المميزة',
      image: '/images/03.jpg',
    },
    {
      id: 2,
      title: 'رخام إمبيرادور',
      description: 'رخام إمبيرادور الفاخر بدرجات البني الدافئة',
      image: '/images/031.jpg',
    },
    {
      id: 3,
      title: 'رخام كريما مارفيل',
      description: 'رخام كريما مارفيل الإسباني بلونه الكريمي الأنيق',
      image: '/images/04.jpg',
    },
    {
      id: 4,
      title: 'رخام أونيكس',
      description: 'رخام أونيكس الشفاف للتصاميم الفاخرة',
      image: '/images/041.jpg',
    },
    {
      id: 5,
      title: 'رخام ستتواريو',
      description: 'رخام ستتواريو الإيطالي بعروقه الرمادية الأنيقة',
      image: '/images/05.jpg',
    },
    {
      id: 6,
      title: 'رخام نيرو ماركينا',
      description: 'رخام أسود فاخر بعروق بيضاء مميزة',
      image: '/images/051.jpg',
    },
    {
      id: 7,
      title: 'رخام بوتيتشينو',
      description: 'رخام بوتيتشينو الإيطالي بدرجات البيج',
      image: '/images/06.jpg',
    },
    {
      id: 8,
      title: 'رخام كلكتا',
      description: 'رخام كلكتا الفاخر بعروقه الذهبية',
      image: '/images/07_(1).jpg',
    },
  ];

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const lightboxImages = products.map((p) => ({
    src: p.image,
    alt: p.title,
    title: p.title,
  }));

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/images/03.jpg"
            alt="الرخام"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/50" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-6 py-2 bg-[#CC0000]/20 backdrop-blur-sm border border-[#CC0000]/30 rounded-full text-[#C9A962] text-sm font-medium mb-6">
            منتجاتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-display">
            الرخام
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            أفخر أنواع الرخام المستورد والمحلي بجودة عالية وتشطيبات متنوعة
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-[#F5F5F0]">
        <div className="container-custom">
          <SectionTitle
            subtitle="تشكيلتنا"
            title="أنواع الرخام"
            description="نقدم لكم مجموعة فاخرة من أجود أنواع الرخام العالمية لتضفي الفخامة على مشاريعكم"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                image={product.image}
                title={product.title}
                description={product.description}
                onClick={() => openLightbox(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-[#CC0000]/10 text-[#CC0000]">
                لماذا رخامنا مميز
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 font-display">
                رخام بجودة استثنائية
              </h2>
              <div className="space-y-4">
                {[
                  'رخام مستورد من أفضل المحاجر العالمية',
                  'تشطيبات متنوعة: مصقول، مطفي، عتيق',
                  'مقاسات متعددة حسب الطلب',
                  'ضمان على جودة المنتج',
                  'أسعار منافسة وشفافة',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#CC0000] flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/07_(2).jpg"
                alt="رخام فاخر"
                className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#CC0000] text-white p-6 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">100%</div>
                <div>ضمان الجودة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
            اطلب عرض سعر للرخام
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            تواصل معنا الآن للحصول على أفضل العروض والأسعار على جميع أنواع الرخام
          </p>
          <a
            href="https://wa.me/966590809988?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%A7%D9%84%D8%B1%D8%AE%D8%A7%D9%85"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white px-10 py-4 rounded-xl font-medium text-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/30"
          >
            <MessageCircle size={24} />
            تواصل معنا عبر واتساب
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={lightboxImages}
          currentIndex={currentIndex}
          onClose={closeLightbox}
          onPrev={goToPrev}
          onNext={goToNext}
        />
      )}
    </div>
  );
};

export default Marble;
