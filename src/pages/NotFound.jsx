import { Link } from 'react-router-dom';
import { Home, ChevronLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F0] pt-24">
      <div className="container-custom text-center">
        <div className="text-[150px] md:text-[200px] font-bold text-[#CC0000]/10 leading-none select-none">
          404
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] -mt-10 mb-4 font-display">
          الصفحة غير موجودة
        </h1>
        <p className="text-gray-600 text-lg max-w-md mx-auto mb-8">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#CC0000] hover:bg-[#990000] text-white px-8 py-4 rounded-xl font-medium text-lg transition-all duration-300"
        >
          <Home size={20} />
          العودة للرئيسية
          <ChevronLeft size={20} />
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
