import { MessageCircle, MapPin } from 'lucide-react';
import Lightbox from '../components/Lightbox';
import useLightbox from '../hooks/useLightbox';
import { getWhatsAppLink } from '../constants';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'مشروع بوابة جدة - إعمار',
      description: 'تنفيذ أعمال الأحجار والرخام للواجهات الخارجية والداخلية لمشروع بوابة جدة من إعمار',
      location: 'جدة',
      image: '/images/JeddahGateEmaar1.jpg',
    },
    {
      id: 2,
      title: 'فيلا خاصة - حي الشاطئ',
      description: 'تصميم وتنفيذ ديكورات رخامية فاخرة لفيلا خاصة',
      location: 'جدة',
      image: '/images/التصميم.jpg',
    },
    {
      id: 3,
      title: 'أسواق مكة',
      description: 'تنفيذ واجهات حجرية لمجمع أسواق مكة التجاري',
      location: 'مكة',
      image: '/images/التصميم2.jpg',
    },
    {
      id: 4,
      title: 'فيلا خاصة - حي أبحر',
      description: 'تنفيذ واجهات حجرية لفيلا خاصة في حي أبحر',
      location: 'جدة',
      image: '/images/التصميم6.jpg',
    },
    {
      id: 5,
      title: 'فندق النخبة',
      description: 'أعمال رخام وجرانيت للوبي والغرف الفندقية',
      location: 'جدة',
      image: '/images/التصميم4.jpg',
    },
    {
      id: 6,
      title: 'عمارة سكنية - حي الروضة',
      description: 'تنفيذ وتركيب الحجر الطبيعي للواجهات الخارجية',
      location: 'جدة',
      image: '/images/التصميم5.jpg',
    },
    {
      id: 7,
      title: 'مجمع تجاري - النسيم',
      description: 'تنفيذ واجهات حجرية لمجمع تجاري في حي النسيم',
      location: 'جدة',
      image: '/images/التصميم10.jpg',
    },
    {
      id: 8,
      title: 'فيلا الياسمين',
      description: 'مشروع متكامل من الحجر والرخام لفيلا فاخرة',
      location: 'جدة',
      image: '/images/التصميم11.jpg',
    },
    {
      id: 9,
      title: 'مطعم البحر الأحمر',
      description: 'ديكورات داخلية من الرخام والسيراميك الفاخر',
      location: 'جدة',
      image: '/images/التصميم12.jpg',
    },
  ];

  const { lightboxOpen, currentIndex, lightboxImages, openLightbox, closeLightbox, goToPrev, goToNext } = useLightbox(projects);

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/images/JeddahGateEmaar1.jpg"
            alt="المشاريع"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/50" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-6 py-2 bg-[#CC0000]/20 backdrop-blur-sm border border-[#CC0000]/30 rounded-full text-[#C9A962] text-sm font-medium mb-6">
            أعمالنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-display">
            المشاريع المنفذة
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            نماذج من مشاريعنا التي نفخر بها وتعكس جودة أعمالنا واحترافيتنا
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1A1A1A]">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '+500', label: 'مشروع منفذ' },
              { value: '+20', label: 'سنة خبرة' },
              { value: '+1000', label: 'عميل راضي' },
              { value: '100%', label: 'ضمان الجودة' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold text-[#CC0000] mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-[#F5F5F0]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift"
              >
                {/* Image */}
                <div
                  className="relative h-64 overflow-hidden cursor-pointer"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2 group-hover:text-[#CC0000] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <MapPin size={16} className="text-[#CC0000]" />
                    {project.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
            هل لديك مشروع قادم؟
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            تواصل معنا الآن ودعنا نساعدك في تحويل رؤيتك إلى واقع بأفضل أنواع الأحجار والرخام
          </p>
          <a
            href={getWhatsAppLink('السلام عليكم، لدي مشروع وأرغب في التواصل')}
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

export default Projects;
