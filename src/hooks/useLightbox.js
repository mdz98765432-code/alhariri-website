import { useState } from 'react';

const useLightbox = (items) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const lightboxImages = items.map((item) => ({
    src: item.image,
    alt: item.title,
    title: item.title,
  }));

  return {
    lightboxOpen,
    currentIndex,
    lightboxImages,
    openLightbox,
    closeLightbox,
    goToPrev,
    goToNext,
  };
};

export default useLightbox;
