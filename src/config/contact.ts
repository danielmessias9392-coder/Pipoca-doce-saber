const rawWhatsapp = import.meta.env.VITE_WHATSAPP_NUMBER || '5563984678664';
export const WHATSAPP_NUMBER =
  rawWhatsapp.replace(/\D/g, '') || '5563984678664';

export const WHATSAPP_DISPLAY = '(63) 98467-8664';

const rawInstagram =
  import.meta.env.VITE_INSTAGRAM_HANDLE || 'pipocas_docesabor';
export const INSTAGRAM_HANDLE = rawInstagram.replace(/^@/, '');
export const INSTAGRAM_URL =
  import.meta.env.VITE_INSTAGRAM_URL ||
  'https://www.instagram.com/pipocas_docesabor?utm_source=qr';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Gostaria de solicitar um orçamento para meu evento com a Pipocas&churros Doce Sabor.';
