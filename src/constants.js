export const PHONE_NUMBER = '966590809988';

export const WHATSAPP_DEFAULT_MESSAGE = 'السلام عليكم، أرغب في الاستفسار عن منتجاتكم';

export const getWhatsAppLink = (message = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
