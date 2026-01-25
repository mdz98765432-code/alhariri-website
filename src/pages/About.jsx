import { Link } from 'react-router-dom';
import { Award, Target, Eye, Heart, Shield, Clock, Users, Star, ChevronLeft } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'رضا العملاء',
      description: 'تحقيق رضا العملاء بالتميز في الخدمة المقدمة هو أولويتنا القصوى',
    },
    {
      icon: Award,
      title: 'الجودة',
      description: 'الإلتزام بمبادئ الجودة والمعايير المتخصصة في جميع منتجاتنا',
    },
    {
      icon: Clock,
      title: 'المصداقية',
      description: 'المصداقية في مواعيد العمل وحسن التنفيذ والالتزام بالوعود',
    },
    {
      icon: Star,
      title: 'الإحترافية',
      description: 'الإحترافية من خبراتنا وقدراتنا وشركائنا في العمل',
    },
    {
      icon: Shield,
      title: 'الثقة',
      description: 'الثقة في كافة تعاملاتنا والتزاماتنا مع عملائنا وشركائنا',
    },
    {
      icon: Users,
      title: 'فريق متخصص',
      description: 'فريق عمل متخصص وخبير في مجال الأحجار والرخام',
    },
  ];

  const timeline = [
    { year: '2005', title: 'التأسيس', description: 'تأسيس مؤسسة الحريري للأحجار والرخام في جدة' },
    { year: '2008', title: 'التوسع', description: 'توسيع نطاق الأعمال وإضافة خطوط منتجات جديدة' },
    { year: '2012', title: 'الشراكات', description: 'بناء شراكات استراتيجية مع أفضل الموردين العالميين' },
    { year: '2016', title: 'المشاريع الكبرى', description: 'تنفيذ مشاريع كبرى مع شركات التطوير العقاري' },
    { year: '2020', title: 'الريادة', description: 'الوصول إلى مكانة ريادية في سوق الأحجار والرخام' },
    { year: '2024', title: 'المستقبل', description: 'استمرار النمو والتطور لخدمة عملائنا بشكل أفضل' },
  ];

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/images/التصميم10.jpg"
            alt="من نحن"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/50" />
        </div>

        <div className="container-custom relative z-10 text-center">
          <span className="inline-block px-6 py-2 bg-[#CC0000]/20 backdrop-blur-sm border border-[#CC0000]/30 rounded-full text-[#C9A962] text-sm font-medium mb-6">
            تعرف علينا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-display">
            من نحن
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            منذ عام 2005 ونحن نقدم أفخر أنواع الأحجار والرخام بأعلى معايير الجودة
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-[#CC0000]/10 text-[#CC0000]">
                قصتنا
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 font-display">
                مؤسسة الحريري للأحجار والرخام
              </h2>
              <div className="gold-line mb-6" />
              <p className="text-gray-600 leading-relaxed mb-6">
                منذ تأسيسها في عام 2005، تنطلق مؤسسة الحريري من خلال مجموعة من القيم والمبادئ الراسخة
                التي جعلتها واحدة من أبرز المؤسسات في مجال الأحجار الطبيعية والرخام في المملكة العربية السعودية.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                نفخر بتقديم أفخر أنواع الأحجار الطبيعية والرخام والسيراميك، مع الحرص على تحقيق
                أعلى معايير الجودة والاحترافية في كل مشروع نقوم بتنفيذه.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#F5F5F0]">
                  <div className="text-4xl font-bold text-[#CC0000] mb-2">+20</div>
                  <div className="text-gray-600">سنة خبرة</div>
                </div>
                <div className="p-6 rounded-2xl bg-[#F5F5F0]">
                  <div className="text-4xl font-bold text-[#CC0000] mb-2">+500</div>
                  <div className="text-gray-600">مشروع منفذ</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/التصميم11.jpg"
                alt="عن المؤسسة"
                className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-[#CC0000] text-white p-8 rounded-2xl shadow-xl">
                <div className="text-lg font-bold mb-2">AL-HARIRI EST.</div>
                <div className="text-sm text-white/80">STONE-MARBLE</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-[#1A1A1A]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="p-10 rounded-3xl bg-gradient-to-br from-[#CC0000]/20 to-transparent border border-[#CC0000]/20">
              <div className="w-16 h-16 rounded-2xl bg-[#CC0000] flex items-center justify-center mb-6">
                <Eye size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">رؤيتنا</h3>
              <p className="text-gray-300 leading-relaxed">
                أن نكون الخيار الأول والأفضل في مجال توريد وتركيب الأحجار الطبيعية والرخام
                في المملكة العربية السعودية، من خلال تقديم منتجات وخدمات استثنائية تفوق توقعات عملائنا.
              </p>
            </div>

            {/* Mission */}
            <div className="p-10 rounded-3xl bg-gradient-to-br from-[#C9A962]/20 to-transparent border border-[#C9A962]/20">
              <div className="w-16 h-16 rounded-2xl bg-[#C9A962] flex items-center justify-center mb-6">
                <Target size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">رسالتنا</h3>
              <p className="text-gray-300 leading-relaxed">
                تقديم أفخر أنواع الأحجار والرخام بجودة عالية وأسعار منافسة، مع الالتزام
                بأعلى معايير الاحترافية وخدمة العملاء، لنكون شريكاً موثوقاً في تحقيق رؤية عملائنا.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-[#F5F5F0]">
        <div className="container-custom">
          <SectionTitle
            subtitle="قيمنا"
            title="المبادئ التي نؤمن بها"
            description="قيم ومبادئ راسخة تقود مسيرتنا نحو التميز والنجاح"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#CC0000] to-[#990000] flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-[#CC0000]/20">
                  <value.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="مسيرتنا"
            title="رحلة النجاح والتميز"
            description="محطات بارزة في مسيرة مؤسسة الحريري للأحجار والرخام"
          />

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-l from-[#CC0000] via-[#C9A962] to-[#CC0000] transform -translate-y-1/2" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
              {timeline.map((item, index) => (
                <div key={index} className="relative">
                  {/* Dot */}
                  <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#CC0000] rounded-full border-4 border-white shadow-lg z-10" />

                  <div className={`p-6 rounded-2xl bg-[#F5F5F0] text-center ${index % 2 === 0 ? 'lg:mb-24' : 'lg:mt-24'}`}>
                    <div className="text-3xl font-bold text-[#CC0000] mb-2">{item.year}</div>
                    <h4 className="text-lg font-bold text-[#1A1A1A] mb-2">{item.title}</h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#CC0000] to-[#990000]">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
            كن جزءاً من قصة نجاحنا
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            تواصل معنا اليوم ودعنا نساعدك في تحويل مشروعك إلى تحفة فنية من الأحجار والرخام
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-[#CC0000] px-8 py-4 rounded-xl font-medium text-lg transition-all duration-300"
          >
            تواصل معنا الآن
            <ChevronLeft size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
