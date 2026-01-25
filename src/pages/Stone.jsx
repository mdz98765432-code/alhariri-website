import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import Lightbox from '../components/Lightbox';

const Stone = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const products = [
    {
      id: 1,
      title: 'حجر طبيعي كريمي',
      description: 'حجر طبيعي بلون كريمي فاخر مناسب للواجهات والديكورات الداخلية',
      image: '/images/01.jpg',
    },
    {
      id: 2,
      title: 'حجر هاشمي',
      description: 'حجر هاشمي عالي الجودة بتشطيبات متعددة',
      image: '/images/011.jpg',
    },
    {
      id: 3,
      title: 'حجر طبيعي بيج',
      description: 'حجر طبيعي بدرجات البيج الأنيقة',
      image: '/images/012.jpg',
    },
    {
      id: 4,
      title: 'حجر واجهات خارجية',
      description: 'حجر مخصص للواجهات الخارجية مقاوم للعوامل الجوية',
      image: '/images/013.jpg',
    },
    {
      id: 5,
      title: 'حجر ديكور داخلي',
      description: 'حجر طبيعي مناسب للديكورات الداخلية الفاخرة',
      image: '/images/014.jpg',
    },
    {
      id: 6,
      title: 'حجر ريفي',
      description: 'حجر بملمس ريفي طبيعي للتصاميم العصرية',
      image: '/images/021.jpg',
    },
    {
      id: 7,
      title: 'حجر مصقول',
      description: 'حجر طبيعي مصقول بلمعة مميزة',
      image: '/images/0211.jpg',
    },
    {
      id: 8,
      title: 'حجر أبيض فاخر',
      description: 'حجر أبيض طبيعي للتصاميم الراقية',
      image: '/images/022.jpg',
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
            src="/images/01.jpg"
            alt="الحجر الطبيعي"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/50" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-6 py-2 bg-[#CC0000]/20 backdrop-blur-sm border border-[#CC0000]/30 rounded-full text-[#C9A962] text-sm font-medium mb-6">
            منتجاتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-display">
            الحجر الطبيعي
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            تشكيلة واسعة من أفخر أنواع الأحجار الطبيعية بألوان وأنماط متنوعة
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-[#F5F5F0]">
        <div className="container-custom">
          <SectionTitle
            subtitle="تشكيلتنا"
            title="أنواع الحجر الطبيعي"
            description="نوفر لكم مجموعة متنوعة من الأحجار الطبيعية عالية الجودة لتناسب جميع أذواقكم واحتياجاتكم"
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

      {/* CTA Section */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
            هل تحتاج مساعدة في اختيار الحجر المناسب؟
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            تواصل معنا الآن وسيقوم فريقنا المتخصص بمساعدتك في اختيار أفضل أنواع الحجر لمشروعك
          </p>
          <a
            href="https://wa.me/966590809988?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%A7%D9%84%D8%AD%D8%AC%D8%B1%20%D8%A7%D9%84%D8%B7%D8%A8%D9%8A%D8%B9%D9%8A"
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

export default Stone;
