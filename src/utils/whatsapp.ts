import type { ContactFormValues } from '../schemas/contactSchema';

function sanitizePhoneE164(phoneNumber: string): string {
  return phoneNumber.replace(/\D/g, '');
}

export function buildDirectWhatsAppUrl(phoneNumberE164: string, message: string): string {
  const cleanPhone = sanitizePhoneE164(phoneNumberE164);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function buildOnboardingWhatsAppUrl(
  phoneNumberE164: string,
  data: ContactFormValues
): string {
  const lines = [
    'Hola Globalterra S.A., solicito el alta comercial para recibir la visita de un preventista:',
    `- Comercio / Razón social: ${data.businessName}`,
    `- Contacto: ${data.contactName}`,
    `- Tipo de comercio: ${data.commerceType}`,
    `- Localidad / Zona: ${data.locality}`,
    `- WhatsApp: ${data.whatsapp}`,
  ];

  return buildDirectWhatsAppUrl(phoneNumberE164, lines.join('\n'));
}
