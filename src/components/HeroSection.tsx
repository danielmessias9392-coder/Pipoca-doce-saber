import { ArrowDownRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from '../config/contact';
import { EVENT_SEGMENTS, HERO_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { InstagramIcon, WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <section
      id="inicio"
      className="relative bg-cocoa-900 text-cocoa-50 overflow-hidden border-b border-gold-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Brand Identity, Impact Headline & Primary Contact */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Direct Contact Highlight First (per user brief) */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-gold-300 border-b border-cocoa-700/80 pb-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-gold-300 hover:text-gold-100 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
                <span aria-hidden="true" className="text-cocoa-600">
                  ·
                </span>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-cocoa-200 hover:text-gold-300 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span>@{INSTAGRAM_HANDLE}</span>
                </a>
              </div>

              <p className="text-sm sm:text-base font-semibold text-gold-400 tracking-wide">
                Pipocas&amp;churros Doce Sabor
              </p>

              <h1 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] font-semibold tracking-tight text-white [text-wrap:balance]">
                Levando sabor, alegria e momentos especiais para o seu evento!
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-cocoa-200 max-w-xl">
                Carrinhos artesanais de pipocas gourmet, churros quentinhos e
                batatas crocantes preparados na hora para aniversários,
                casamentos, eventos escolares, confraternizações e ações
                corporativas.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-crimson-600 hover:bg-crimson-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cocoa-900"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Solicitar orçamento pelo WhatsApp</span>
                </a>

                <a
                  href="#agendar-evento"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-medium text-gold-100 border border-gold-400/50 hover:border-gold-300 hover:bg-cocoa-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                >
                  <span>Agendar ou pedir orçamento</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0 text-gold-400" />
                </a>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-cocoa-200/80">
              Atendimento personalizado sob consulta — contratação rápida e direta
              pelo WhatsApp ou Instagram.
            </p>
          </div>

          {/* Right Column: Hero Showcase Photo */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[500px] rounded-2xl overflow-hidden border border-gold-500/30 bg-cocoa-950">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Pipocas&churros Doce Sabor"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-cocoa-950/80 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-wrap items-end justify-between gap-2 text-cocoa-50">
                <div>
                  <p className="font-display text-lg font-semibold text-gold-300">
                    Pipocas · Churros · Batatas
                  </p>
                  <p className="text-xs sm:text-sm text-cocoa-100">
                    Preparo artesanal no local com equipe uniformizada
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Event Segments Strip below Hero Split */}
        <div className="mt-12 pt-8 border-t border-cocoa-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENT_SEGMENTS.map((segment, idx) => (
            <div key={segment.title} className="space-y-1.5">
              <p className="text-xs font-semibold text-gold-400 tabular-nums">
                0{idx + 1}.
              </p>
              <h2 className="font-display text-base font-semibold text-white">
                {segment.title}
              </h2>
              <p className="text-sm text-cocoa-200/90 leading-relaxed">
                {segment.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
