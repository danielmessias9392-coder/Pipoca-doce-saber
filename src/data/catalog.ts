export type GalleryCategory =
  | 'todos'
  | 'preparacao'
  | 'carrinhos'
  | 'produtos'
  | 'eventos';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  featured?: boolean;
  fit?: 'cover' | 'contain';
  containBg?: string;
}

export const HERO_IMAGE = {
  src: '/assets/aistudio/image_085ebe26.png',
  alt: 'Pipocas gourmet doces e salgadas coloridas servidas em saquinhos artesanais pela Pipocas&churros Doce Sabor',
};

export const ABOUT_IMAGE = {
  src: '/assets/aistudio/_CFA9C55C-9CCC-49AF-AEE1-B5F80194D699__55880ebb.png',
  alt: 'Churros artesanais recheados e cobertos com doce de leite, chocolate e confeitos da Pipocas&churros Doce Sabor',
};

export const EVENT_SEGMENTS = [
  {
    title: 'Aniversários e Festas',
    detail: 'Atendimento acolhedor para festas infantis, debutantes e adultos.',
  },
  {
    title: 'Casamentos e Bodas',
    detail: 'Carrinhos elegantes com apresentação artesanal para surpreender convidados.',
  },
  {
    title: 'Eventos Escolares',
    detail: 'Agilidade, higiene rigorosa e porções individuais para feiras e comemorações.',
  },
  {
    title: 'Corporativo e Confraternizações',
    detail: 'Estrutura completa para ativações, feiras empresariais e celebrações de equipe.',
  },
];

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todas as fotos' },
  { id: 'preparacao', label: 'Preparação' },
  { id: 'produtos', label: 'Pipocas, churros e batatas' },
  { id: 'eventos', label: 'Festas e eventos' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'estrutura-carrinho',
    category: 'produtos',
    categoryLabel: 'Pipocas, churros e batatas',
    title: 'Batatas chips crocantes na embalagem personalizada Doce Sabor',
    caption:
      'Porções individuais servidas em embalagens exclusivas da Pipocas e Churros Doce Sabor para encantar os convidados.',
    image: '/assets/aistudio/image_59783202.png',
    alt: 'Embalagem listrada vermelha e branca Pipocas e Churros Doce Sabor com batatas chips crocantes',
    fit: 'contain',
    containBg: '#D8D9DD',
  },
  {
    id: 'preparo-hora',
    category: 'preparacao',
    categoryLabel: 'Preparação dos alimentos',
    title: 'Churros artesanais preparados com carinho e recheio cremoso',
    caption:
      'Nossos churros são preparados na hora com massa crocante, doce de leite, chocolate cremoso e coberturas variadas.',
    image: '/assets/aistudio/_CFA9C55C-9CCC-49AF-AEE1-B5F80194D699__55880ebb.png',
    alt: 'Churros artesanais da Pipocas&churros Doce Sabor com chocolate, doce de leite e confeitos coloridos',
    fit: 'contain',
    containBg: '#2C1810',
  },
  {
    id: 'mesa-completa',
    category: 'eventos',
    categoryLabel: 'Participação em festas e eventos',
    title: 'Pipocas, churros e batatas: um trio de dar água na boca',
    caption:
      'Atendimento completo para festas, aniversários, eventos escolares e confraternizações com contato direto pelo WhatsApp.',
    image: '/assets/aistudio/image_ccb2d73a.png',
    alt: 'Arte promocional da Pipocas e Churros Doce Sabor apresentando pipocas, churros e batatas crocantes com contatos de WhatsApp',
    fit: 'contain',
    containBg: '#FFFFFF',
  },
  {
    id: 'pipocas-destaque',
    category: 'produtos',
    categoryLabel: 'Pipocas, churros e batatas',
    title: 'Pipocas gourmet doces e coloridas',
    caption:
      'Pipocas crocantes em sabores doces, coloridos e amanteigados preparados com carinho para encantar todas as idades.',
    image: '/assets/aistudio/image_085ebe26.png',
    alt: 'Saquinhos com pipocas gourmet coloridas e caramelizadas para festas e eventos',
    fit: 'contain',
    containBg: '#3E2B1E',
  },
  {
    id: 'churros-destaque',
    category: 'produtos',
    categoryLabel: 'Pipocas, churros e batatas',
    title: 'Churros dourados servidos quentinhos',
    caption:
      'Churros crocantes preparados na hora, servidos quentinhos ao lado de batatas sequinhas para encantar seus convidados.',
    image: '/assets/aistudio/_14410339-4C9C-41EF-BAA7-9D359FE23676__11d62b51.png',
    alt: 'Churros dourados crocantes em cestinha metálica com batatas chips ao fundo para eventos',
    fit: 'contain',
    containBg: '#3D2614',
  },
];
