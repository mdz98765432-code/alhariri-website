import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import Lightbox from '../components/Lightbox';

const Ceramic = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const products = [
    {
      id: 1,
      title: 'سيراميك أرضيات كلاسيكي',
      description: 'سيراميك أرضيات بتصميم كلاسيكي أنيق',
      image: '/images/التصميم6.jpg',
    },
    {
      id: 2,
      title: 'سيراميك جدران عصري',
      description: 'سيراميك جدران بألوان عصرية متنوعة',
      image: '/images/التصميم7.jpg',
    },
    {
      id: 3,
      title: 'سيراميك بورسلان',
      description: 'سيراميك بورسلان عالي الجودة مقاوم للخدش',
      image: '/images/التصميم8.jpg',
    },
    {
      id: 4,
      title: 'سيراميك حمامات',
      description: 'سيراميك مخصص للحمامات بتصاميم أنيقة',
      image: '/images/التصميم9.jpg',
    },
    {
      id: 5,
      title: 'سيراميك مطابخ',
      description: 'سيراميك مطابخ مقاوم للحرارة والرطوبة',
      image: '/images/Untitled-2 (1).jpg',
    },
    {
      id: 6,
      title: 'سيراميك خارجي',
      description: 'سيراميك مخصص للاستخدام الخارجي',
      image: '/images/Untitled-3.jpg',
    },
    {
      id: 7,
      title: 'سيراميك 3D',
      description: 'سيراميك بتأثيرات ثلاثية الأبعاد',
      image: '/images/Untitled-4.jpg',
    },
    {
      id: 8,
      title: 'سيراميك لامع',
      description: 'سيراميك لامع بألوان زاهية',
      image: '/images/Untitled-5.jpg',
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

  const categories = [
    { name: 'سيراميك أرضيات', count: '50+ تصميم' },
    { name: 'سيراميك جدران', count: '40+ تصميم' },
    { name: 'سيراميك حمامات', count: '30+ تصميم' },
    { name: 'سيراميك مطابخ', count: '25+ تصميم' },
    { name: 'سيراميك خارجي', count: '20+ تصميم' },
    { name: 'بورسلان', count: '35+ تصميم' },
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/images/التصميم6.jpg"
            alt="السيراميك"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/50" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-6 py-2 bg-[#CC0000]/20 backdrop-blur-sm border border-[#CC0000]/30 rounded-full text-[#C9A962] text-sm font-medium mb-6">
            منتجاتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-display">
            السيراميك
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            سيراميك عالي الجودة بتصاميم عصرية وألوان متنوعة لجميع الاستخدامات
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-[#F5F5F0] hover:bg-[#CC0000] group transition-all duration-300 cursor-pointer"
              >
                <h3 className="font-bold text-[#1A1A1A] group-hover:text-white transition-colors mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500 group-hover:text-white/70 transition-colors">
                  {category.count}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-[#F5F5F0]">
        <div className="container-custom">
          <SectionTitle
            subtitle="تشكيلتنا"
            title="أنواع السيراميك"
            description="اكتشف مجموعتنا المتنوعة من السيراميك عالي الجودة بتصاميم تناسب جميع الأذواق"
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
      <section className="py-20 bg-[#1A1A1A]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'مقاوم للماء',
                description: 'سيراميك مقاوم للماء والرطوبة مناسب للحمامات والمطابخ',
                icon: '💧',
              },
              {
                title: 'سهل التنظيف',
                description: 'سطح أملس سهل التنظيف ومقاوم للبقع والأوساخ',
                icon: '✨',
              },
              {
                title: 'متانة عالية',
                description: 'سيراميك عالي الجودة مقاوم للخدش والكسر',
                icon: '💪',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#CC0000]/30 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#CC0000] to-[#990000]">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
            احصل على أفضل عروض السيراميك
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            تواصل معنا الآن للحصول على استشارة مجانية وعروض خاصة على جميع أنواع السيراميك
          </p>
          <a
            href="https://wa.me/966590809988?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A7%D9%85%D9%8A%D9%83"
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

export default Ceramic;
