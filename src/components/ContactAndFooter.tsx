import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from '../config/contact';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon, WhatsAppIcon } from './WhatsAppIcon';

const FOOTER_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#agendar-evento', label: 'Agendar evento' },
  { href: '#sobre-nos', label: 'Sobre nós' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#contato', label: 'Contato' },
];

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <section
      id="contato"
      className="py-16 sm:py-24 bg-cocoa-100 border-b border-cocoa-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-2xl bg-[#FAF2E6] border border-cocoa-200 px-6 py-12 sm:px-12 sm:py-16 space-y-8">
          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-gold-600">
              Entre em contato
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-cocoa-900 [text-wrap:balance]">
              Fale direto com a nossa equipe
            </h2>
            <p className="text-base sm:text-lg text-cocoa-700 leading-relaxed">
              Prefere conversar agora mesmo? Chame no WhatsApp ou acompanhe
              nosso dia a dia de festas e eventos pelo Instagram oficial.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-7 py-5 rounded-xl text-base sm:text-lg font-semibold text-white bg-crimson-600 hover:bg-crimson-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-600 focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="w-6 h-6 shrink-0" />
              <span>Chamar no WhatsApp</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-7 py-5 rounded-xl text-base sm:text-lg font-semibold text-cocoa-900 bg-gold-300/40 hover:bg-gold-300/60 border border-gold-500/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-600 focus-visible:ring-offset-2"
            >
              <InstagramIcon className="w-6 h-6 shrink-0 text-cocoa-900" />
              <span>Abrir Instagram</span>
            </a>
          </div>

          <p className="text-sm text-cocoa-700">
            WhatsApp oficial: <strong className="text-cocoa-900">{WHATSAPP_DISPLAY}</strong>
            <span aria-hidden="true" className="mx-2 text-cocoa-300">
              ·
            </span>
            Instagram oficial:{' '}
            <strong className="text-cocoa-900">@{INSTAGRAM_HANDLE}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <footer className="bg-cocoa-950 text-cocoa-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-cocoa-800">
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-block">
              <BrandLogo variant="light" />
            </a>
            <p className="text-sm text-gold-300 font-medium leading-relaxed max-w-md">
              Pipocas&amp;churros Doce Sabor — Transformando eventos em momentos
              deliciosos!
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">Navegação</h3>
            <nav
              aria-label="Links do rodapé"
              className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-cocoa-200"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-gold-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Atendimento</h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cocoa-100 hover:text-gold-300 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-gold-400 shrink-0" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cocoa-100 hover:text-gold-300 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-gold-400 shrink-0" />
                <span>@{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cocoa-200/75">
          <p>
            © {new Date().getFullYear()} Pipocas&amp;churros Doce Sabor. Todos os
            direitos reservados.
          </p>
          <p>
            Pipocas para eventos · Churros para festas · Batatas para eventos
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Solicitar orçamento pelo WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:w-auto sm:px-5 rounded-full bg-crimson-600 hover:bg-crimson-700 text-white shadow-lg border border-gold-300/40 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        Falar no WhatsApp
      </span>
    </a>
  );
}
