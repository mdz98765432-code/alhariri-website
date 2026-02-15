import { Link } from 'react-router-dom';
import { Award, Truck, BadgeCheck, Clock, ChevronLeft, Star, Users, Briefcase, MessageCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { getWhatsAppLink } from '../constants';

const Home = () => {
  const features = [
    {
      icon: Award,
      title: 'خبرة +20 سنة',
      description: 'أكثر من عقدين من الخبرة في مجال الأحجار والرخام',
    },
    {
      icon: BadgeCheck,
      title: 'جودة عالية',
      description: 'أفخر أنواع الأحجار والرخام بمعايير عالمية',
    },
    {
      icon: Truck,
      title: 'توصيل سريع',
      description: 'خدمة توصيل لجميع مناطق المملكة',
    },
    {
      icon: Clock,
      title: 'التزام بالمواعيد',
      description: 'نلتزم بمواعيد التسليم المتفق عليها',
    },
  ];

  const categories = [
    {
      title: 'الحجر الطبيعي',
      description: 'تشكيلة واسعة من الأحجار الطبيعية بألوان وأنماط متنوعة',
      image: '/images/01.jpg',
      link: '/stone',
    },
    {
      title: 'الرخام',
      description: 'أفخر أنواع الرخام المستورد والمحلي',
      image: '/images/03.jpg',
      link: '/marble',
    },
    {
      title: 'السيراميك',
      description: 'سيراميك عالي الجودة بتصاميم عصرية',
      image: '/images/04.jpg',
      link: '/ceramic',
    },
    {
      title: 'المشاريع',
      description: 'مشاريع منفذة تعكس جودة أعمالنا',
      image: '/images/JeddahGateEmaar1.jpg',
      link: '/projects',
    },
  ];

  const stats = [
    { icon: Clock, value: '+20', label: 'سنة خبرة' },
    { icon: Briefcase, value: '+500', label: 'مشروع منفذ' },
    { icon: Users, value: '+1000', label: 'عميل راضي' },
    { icon: Star, value: '100%', label: 'ضمان الجودة' },
  ];

  const projects = [
    { image: '/images/التصميم.jpg', title: 'مشروع فيلا خاصة' },
    { image: '/images/التصميم2.jpg', title: 'تصميم داخلي فاخر' },
    { image: '/images/التصميم3.jpg', title: 'واجهة خارجية' },
    { image: '/images/التصميم4.jpg', title: 'ديكور رخامي' },
  ];

  const whyUs = [
    'تحقيق رضا العملاء بالتميز في الخدمة المقدمة',
    'الإلتزام بمبادئ الجودة والمعايير المتخصصة',
    'المصداقية في مواعيد العمل وحسن التنفيذ',
    'الإحترافية من خبراتنا وقدراتنا وشركائنا',
    'الجودة شعارنا وثقافتنا المؤسسية',
    'الثقة في كافة تعاملاتنا والتزاماتنا',
  ];

  return (
    <div className="overflow-hidden">
      {/* Logo Banner */}
      <div className="w-full bg-black">
        <img src="/logo-banner.png" alt="الحريري" className="w-full max-h-24 object-contain py-2" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/images/التصميم10.jpg"
            alt="خلفية الأحجار والرخام"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/60 to-black/80" />
          <div className="absolute inset-0 bg-[#0A0A0A]/40" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-72 h-72 border border-[#C9A962]/20 rounded-full" />
        <div className="absolute bottom-20 left-20 w-96 h-96 border border-[#CC0000]/10 rounded-full" />

        {/* Content */}
        <div className="container-custom relative z-10 text-center px-4 pt-24">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-display leading-tight animate-fade-in-up">
              الحريري للمقاولات العامة والتجارة
            </h1>

            <p className="text-lg md:text-xl text-[#D4AF37] font-medium mb-6 animate-fade-in-up delay-100 tracking-wide">
              AL-HARIRI EST. STONE-MARBLE-CERAMIC
            </p>

            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
              خبرة أكثر من 20 عاماً في الأحجار والرخام والسيراميك
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
              <Link to="/stone" className="btn-primary inline-flex items-center justify-center gap-2 text-lg">
                تصفح المنتجات
                <ChevronLeft size={20} />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center justify-center gap-2 text-lg">
                تواصل معنا
              </Link>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
              <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center pt-2">
                <div className="w-1.5 h-3 bg-[#C9A962] rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white stone-grain">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-100 hover:border-[#CC0000]/20 transition-all duration-500 hover-lift group"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#CC0000] to-[#990000] flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-[#CC0000]/20">
                  <feature.icon size={36} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-[#F5F5F0]">
        <div className="container-custom">
          <SectionTitle
            subtitle="منتجاتنا"
            title="تشكيلة متنوعة من الأحجار والرخام"
            description="نوفر لكم أفخر أنواع الأحجار الطبيعية والرخام والسيراميك بجودة عالية وأسعار منافسة"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="group relative h-80 rounded-3xl overflow-hidden hover-lift"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-[#CC0000]/0 group-hover:bg-[#CC0000]/20 transition-colors duration-500" />

                <div className="absolute bottom-0 right-0 left-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#C9A962] transition-colors duration-300">
                    {category.title}
                  </h3>
                  <p className="text-gray-300 mb-4">{category.description}</p>
                  <span className="inline-flex items-center gap-2 text-[#C9A962] font-medium">
                    اكتشف المزيد
                    <ChevronLeft size={18} className="transform group-hover:-translate-x-2 transition-transform duration-300" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/05.jpg"
            alt="خلفية"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/90" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#CC0000]/20 border border-[#CC0000]/30 flex items-center justify-center">
                  <stat.icon size={28} className="text-[#C9A962]" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Preview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="أحدث المشاريع"
            title="مشاريع نفتخر بها"
            description="نماذج من مشاريعنا المنفذة التي تعكس جودة أعمالنا واحترافيتنا"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative h-72 rounded-2xl overflow-hidden hover-lift"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 right-0 left-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#1A1A1A] hover:bg-[#CC0000] text-white rounded-xl font-medium transition-all duration-300"
            >
              عرض جميع المشاريع
              <ChevronLeft size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/التصميم11.jpg"
            alt="خلفية"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/95" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle
                subtitle="لماذا تختارنا"
                title="قيمنا ومبادئنا"
                description="منذ تأسيسها في عام 2005 تنطلق مؤسسة الحريري من خلال مجموعة من القيم والمبادئ"
                light={true}
                center={false}
              />

              <div className="space-y-4">
                {whyUs.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#CC0000]/30 transition-all duration-300"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#CC0000] to-[#990000] flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src="/images/التصميم5.jpg"
                  alt="أعمالنا"
                  loading="lazy"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-8 -right-8 bg-[#CC0000] text-white p-8 rounded-2xl shadow-2xl">
                <div className="text-5xl font-bold mb-2">+20</div>
                <div className="text-lg">سنة من الخبرة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-[#CC0000] to-[#990000] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,...')] bg-repeat" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-display">
            هل لديك مشروع؟ تواصل معنا الآن
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            فريقنا جاهز لمساعدتك في اختيار أفضل الأحجار والرخام لمشروعك
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-8 py-4 rounded-xl font-medium text-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/30"
            >
              <MessageCircle size={24} />
              تواصل عبر واتساب
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#CC0000] px-8 py-4 rounded-xl font-medium text-lg transition-all duration-300"
            >
              صفحة التواصل
              <ChevronLeft size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
