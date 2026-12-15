import { ABOUT_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

const COMMITMENTS = [
  {
    index: '01',
    title: 'Preparo artesanal na hora',
    description:
      'Tudo é feito diante dos convidados, mantendo o aroma irresistível, a crocância e o frescor em cada porção servida.',
  },
  {
    index: '02',
    title: 'Higiene e apresentação impecável',
    description:
      'Equipamentos higienizados, insumos selecionados, equipe uniformizada e embalagens práticas para um serviço seguro.',
  },
  {
    index: '03',
    title: 'Pontualidade e proximidade',
    description:
      'Chegamos com antecedência para montagem tranquila e atendemos cada convidado com carinho, sorriso e atenção.',
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre-nos"
      className="py-16 sm:py-24 bg-cocoa-100 border-b border-cocoa-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Editorial Photo */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[340px] aspect-[3/5] rounded-2xl overflow-hidden border border-cocoa-200 bg-cocoa-900">
              <ResilientImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                fallbackTitle="Pipocas&churros Doce Sabor"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Institutional Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-gold-600">Sobre nós</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-cocoa-900 [text-wrap:balance]">
                Conheça a Doce Sabor
              </h2>
            </div>

            <div className="space-y-4 text-base text-cocoa-700 leading-relaxed">
              <p>
                A <strong className="text-cocoa-900 font-semibold">Pipocas&amp;churros Doce Sabor</strong> nasceu do propósito de transformar celebrações em lembranças afetuosas por meio de receitas artesanais preparadas com dedicação e capricho.
              </p>
              <p>
                Acreditamos que cada festa carrega uma história única — seja um aniversário infantil, um casamento, um evento escolar ou uma confraternização corporativa. Por isso, cuidamos de cada detalhe: desde a escolha dos ingredientes e o visual charmoso dos nossos carrinhos até o atendimento atencioso de toda a nossa equipe.
              </p>
              <p>
                Nosso compromisso é levar sabor verdadeiro, qualidade constante, organização e alegria para que anfitriões aproveitem o evento com total tranquilidade enquanto seus convidados se deliciam.
              </p>
            </div>

            <div className="pt-4 border-t border-cocoa-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {COMMITMENTS.map((item) => (
                <div key={item.index} className="space-y-1.5">
                  <p className="text-xs font-semibold text-gold-600 tabular-nums">
                    {item.index}.
                  </p>
                  <h3 className="font-display text-base font-semibold text-cocoa-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cocoa-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
