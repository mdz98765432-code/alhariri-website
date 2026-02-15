import { Eye, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../constants';

const ProductCard = ({ image, title, description, onClick }) => {
  const whatsappLink = getWhatsAppLink(`السلام عليكم، أرغب في الاستفسار عن ${title}`);

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift">
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
          <button
            onClick={onClick}
            className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm hover:bg-[#CC0000] flex items-center justify-center transition-all duration-300 text-white border border-white/30"
          >
            <Eye size={24} />
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full bg-[#25D366]/80 backdrop-blur-sm hover:bg-[#25D366] flex items-center justify-center transition-all duration-300 text-white"
          >
            <MessageCircle size={24} />
          </a>
        </div>

        {/* Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-[#CC0000] text-white text-xs font-medium rounded-full">
          جودة عالية
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-2 group-hover:text-[#CC0000] transition-colors duration-300">
          {title}
        </h3>
        {description && (
          <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
