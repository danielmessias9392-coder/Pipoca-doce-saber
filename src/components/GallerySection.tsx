import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/contact';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('todos');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedItem(null);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="galeria"
      className="py-16 sm:py-24 bg-cocoa-50 border-b border-cocoa-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-gold-600">
              Galeria de eventos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-cocoa-900 [text-wrap:balance]">
              Nossos carrinhos, preparos e momentos em festas reais
            </h2>
            <p className="text-base text-cocoa-700 leading-relaxed">
              Veja de perto a nossa estrutura de atendimento, o preparo artesanal
              no local e a apresentação de pipocas, churros e batatas.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filtrar fotos da galeria"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-cocoa-100 border border-cocoa-200 rounded-xl"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                    isActive
                      ? 'bg-cocoa-900 text-white'
                      : 'text-cocoa-700 hover:text-cocoa-900 hover:bg-white/70'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => {
            return (
              <article
                key={item.id}
                className="group relative flex flex-col bg-[#FAF2E6] rounded-2xl border border-cocoa-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Ampliar foto: ${item.title}`}
                  className="relative w-full overflow-hidden bg-cocoa-900 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <div
                    className="aspect-[4/3] w-full"
                    style={{
                      backgroundColor:
                        item.fit === 'contain'
                          ? item.containBg || '#F6E4C9'
                          : '#2C1810',
                    }}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        item.fit === 'contain' ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-cocoa-950/75 text-gold-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-4 h-4" />
                  </div>
                </button>

                <div className="p-5 sm:p-6 space-y-1.5 flex-1">
                  <p className="text-xs font-medium text-gold-600">
                    {item.categoryLabel}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-cocoa-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-cocoa-700 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-cocoa-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl border border-gold-400/30 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Fechar visualização"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-lg bg-cocoa-950/80 text-white hover:bg-cocoa-900 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              className="aspect-[16/10] w-full"
              style={{
                backgroundColor:
                  selectedItem.fit === 'contain'
                    ? selectedItem.containBg || '#F6E4C9'
                    : '#2C1810',
              }}
            >
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.title}
                className={`w-full h-full ${
                  selectedItem.fit === 'contain' ? 'object-contain' : 'object-cover'
                }`}
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div className="space-y-1">
                <p className="text-xs font-medium text-gold-600">
                  {selectedItem.categoryLabel}
                </p>
                <h3 className="font-display text-xl font-semibold text-cocoa-900">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-cocoa-700">{selectedItem.caption}</p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Olá! Vi a foto "${selectedItem.title}" na galeria da Doce Sabor e gostaria de um orçamento para o meu evento.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-crimson-600 hover:bg-crimson-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Solicitar orçamento</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
