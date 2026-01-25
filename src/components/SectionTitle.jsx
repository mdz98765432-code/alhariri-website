const SectionTitle = ({ subtitle, title, description, light = false, center = true }) => {
  return (
    <div className={`mb-16 ${center ? 'text-center' : 'text-right'}`}>
      {subtitle && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 ${
          light
            ? 'bg-white/10 text-[#C9A962]'
            : 'bg-[#CC0000]/10 text-[#CC0000]'
        }`}>
          {subtitle}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-display ${
        light ? 'text-white' : 'text-[#1A1A1A]'
      }`}>
        {title}
      </h2>
      <div className={`gold-line ${center ? 'mx-auto' : ''} mb-6`} />
      {description && (
        <p className={`text-lg max-w-2xl leading-relaxed ${
          center ? 'mx-auto' : ''
        } ${light ? 'text-gray-300' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
