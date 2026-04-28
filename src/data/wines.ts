export type WineItem = {
  id: string;
  name: string;
  style: string;
  origin: string;
  note: string;
  glass: string;
  bottle: string;
  pairing: string;
  image: string;
};

export type WineCategory = {
  id: string;
  title: string;
  intro: string;
  items: WineItem[];
};

export const wineCategories: WineCategory[] = [
  {
    id: 'blancs',
    title: 'Blancs frescos',
    intro: 'Perfil viu i aromàtic per maridar amb plats vegetals i peix.',
    items: [
      {
        id: 'brisa-montgri',
        name: 'Brisa del Montgrí',
        style: 'Blanc jove',
        origin: 'DO Empordà',
        note: 'Cítric i floral, final net i salí.',
        glass: '6,00 €',
        bottle: '34,00 €',
        pairing: 'Ideal amb entrants freds i peixos suaus.',
        image: '/images/vino-blanco.jpg',
      },
      {
        id: 'cami-vent',
        name: 'Camí de Vent',
        style: 'Blanc sobre lies',
        origin: 'DO Terra Alta',
        note: 'Volum amable i record de fruita blanca madura.',
        glass: '6,50 €',
        bottle: '36,00 €',
        pairing: 'Perfecte amb arrossos i peix de forn.',
        image: '/images/vino-blanco.jpg',
      },
      {
        id: 'salina-marina',
        name: 'Salina Marina',
        style: 'Blanc atlàntic',
        origin: 'DO Rías Baixas',
        note: 'Fresc, vertical i amb acidesa elegant.',
        glass: '7,00 €',
        bottle: '39,00 €',
        pairing: 'Molt recomanable amb marisc i elaboracions cítriques.',
        image: '/images/vino-blanco.jpg',
      },
    ],
  },
  {
    id: 'negres',
    title: 'Negres elegants',
    intro: 'Textures suaus i profunditat per carns i plats de fons.',
    items: [
      {
        id: 'pedra-vella',
        name: 'Pedra Vella',
        style: 'Negre criança',
        origin: 'DO Montsant',
        note: 'Fruita negra, espècies dolces i pas rodó.',
        glass: '7,00 €',
        bottle: '42,00 €',
        pairing: 'Combina amb carns rostides i coccions lentes.',
        image: '/images/vino-tinto.jpg',
      },
      {
        id: 'bosc-calma',
        name: 'Bosc de Calma',
        style: 'Negre mediterrani',
        origin: 'DOQ Priorat',
        note: 'Concentrat i equilibrat, final llarg.',
        glass: '8,00 €',
        bottle: '48,00 €',
        pairing: 'Ideal per plats intensos i textures untuoses.',
        image: '/images/vino-tinto.jpg',
      },
      {
        id: 'terra-roja',
        name: 'Terra Roja',
        style: 'Negre de finca',
        origin: 'DO Empordà',
        note: 'Fruita madura i taní fi, molt gastronòmic.',
        glass: '8,50 €',
        bottle: '52,00 €',
        pairing: 'Pensat per vedella i plats amb fons de rostit.',
        image: '/images/vino-tinto.jpg',
      },
    ],
  },
  {
    id: 'escumosos',
    title: 'Escumosos i brindis',
    intro: 'Bombolla fina per obrir àpat i celebrar moments especials.',
    items: [
      {
        id: 'bombolla-serena',
        name: 'Bombolla Serena',
        style: 'Escumós brut nature',
        origin: 'Corpinnat',
        note: 'Sec, cremós i de final net.',
        glass: '7,00 €',
        bottle: '39,00 €',
        pairing: 'Molt versàtil per entrants i postres lleugeres.',
        image: '/images/cava.jpg',
      },
      {
        id: 'nit-clara',
        name: 'Nit Clara',
        style: 'Escumós reserva',
        origin: 'DO Cava',
        note: 'Bombolla persistent i toc de fruita seca.',
        glass: '7,50 €',
        bottle: '43,00 €',
        pairing: 'Excel·lent per celebracions i maridatges de menú.',
        image: '/images/cava.jpg',
      },
      {
        id: 'marina-brut',
        name: 'Marina Brut Rosé',
        style: 'Escumós rosat',
        origin: 'Penedès',
        note: 'Fruita vermella subtil i textura sedosa.',
        glass: '8,00 €',
        bottle: '46,00 €',
        pairing: 'Perfecte per compartir i brindar a la terrassa.',
        image: '/images/cava.jpg',
      },
    ],
  },
];

export const winePreview = [
  {
    id: 'brisa-montgri',
    name: 'Brisa del Montgrí',
    profile: 'Blanc · DO Empordà',
    note: 'Fresc i aromàtic, ideal per plats vegetals i peix blanc.',
    price: '34,00 €',
    image: '/images/vino-blanco.jpg',
  },
  {
    id: 'pedra-vella',
    name: 'Pedra Vella',
    profile: 'Negre · DO Montsant',
    note: 'Estructura amable i final llarg per carns i coccions lentes.',
    price: '42,00 €',
    image: '/images/vino-tinto.jpg',
  },
  {
    id: 'bombolla-serena',
    name: 'Bombolla Serena',
    profile: 'Escumós · Corpinnat',
    note: 'Sec i elegant, perfecte per obrir àpat i celebrar.',
    price: '39,00 €',
    image: '/images/cava.jpg',
  },
];

export type WineCategoryKey = 'blancs' | 'negres' | 'rosats';

export type EditorialWine = {
  id: string;
  name: string;
  vintage: string;
  region: string;
  grape: string;
  description: string;
  price: string;
};

export type WineCategoryMeta = {
  label: string;
  accent: string;
  bottleImage: string;
  bottleAlt: string;
  context: string;
};

export const wineCategoryMeta: Record<WineCategoryKey, WineCategoryMeta> = {
  blancs: {
    label: 'Blancs',
    accent: '#B79A4A',
    bottleImage: '/images/vino-blanco-cut.png',
    bottleAlt: 'Ampolla de vi blanc destacada',
    context: 'Fresc, salí i gastronòmic per obrir l’àpat amb equilibri.',
  },
  negres: {
    label: 'Negres',
    accent: '#7B2432',
    bottleImage: '/images/vino-tinto-cut.png',
    bottleAlt: 'Ampolla de vi negre destacada',
    context: 'Profunds i sedosos, pensats per carns i plats de fons.',
  },
  rosats: {
    label: 'Rosats',
    accent: '#C18E93',
    bottleImage: '/images/vino-rosado-cut.png',
    bottleAlt: 'Ampolla de vi rosat destacada',
    context: 'Delicats i vius, ideals per una taula llarga i compartida.',
  },
};

export const wines: Record<WineCategoryKey, EditorialWine[]> = {
  blancs: [
    {
      id: 'blanc-brisa-marina',
      name: 'Brisa Marina',
      vintage: '2024',
      region: 'DO Empordà',
      grape: 'Garnatxa Blanca',
      description: 'Perfil cítric i net, amb final salí i molta precisió en boca.',
      price: '34,00 €',
    },
    {
      id: 'blanc-cami-lluerna',
      name: 'Camí de Lluerna',
      vintage: '2023',
      region: 'DO Terra Alta',
      grape: 'Macabeu',
      description: 'Volum amable i fruita blanca madura, amb textura cremosa.',
      price: '36,00 €',
    },
    {
      id: 'blanc-vent-nord',
      name: 'Vent del Nord',
      vintage: '2024',
      region: 'DO Rías Baixas',
      grape: 'Albariño',
      description: 'Fresc i vertical, molt gastronòmic per peix i marisc.',
      price: '39,00 €',
    },
  ],
  negres: [
    {
      id: 'negre-pedra-vella',
      name: 'Pedra Vella',
      vintage: '2021',
      region: 'DO Montsant',
      grape: 'Carinyena',
      description: 'Fruita negra i espècia dolça, taní polit i pas sedós.',
      price: '42,00 €',
    },
    {
      id: 'negre-foc-lent',
      name: 'Foc Lent',
      vintage: '2020',
      region: 'DOQ Priorat',
      grape: 'Garnatxa',
      description: 'Estructurat i elegant, amb final llarg i profunditat mineral.',
      price: '48,00 €',
    },
    {
      id: 'negre-nit-serena',
      name: 'Nit Serena',
      vintage: '2019',
      region: 'DO Empordà',
      grape: 'Syrah',
      description: 'Intens i melós, amb notes de bosc mediterrani i cacao fi.',
      price: '52,00 €',
    },
  ],
  rosats: [
    {
      id: 'rosat-rosa-brisa',
      name: 'Rosa de Brisa',
      vintage: '2024',
      region: 'DO Penedès',
      grape: 'Garnatxa Roja',
      description: 'Sec i delicat, amb fruita vermella subtil i final net.',
      price: '33,00 €',
    },
    {
      id: 'rosat-capvespre',
      name: 'Capvespre',
      vintage: '2023',
      region: 'DO Montsant',
      grape: 'Samsó',
      description: 'Textura sedosa i acidesa viva, molt versàtil a taula.',
      price: '37,00 €',
    },
    {
      id: 'rosat-flor-sal',
      name: 'Flor de Sal',
      vintage: '2024',
      region: 'DO Empordà',
      grape: 'Trepat',
      description: 'Perfil floral i fresc, ideal per entrants i cuina vegetal.',
      price: '40,00 €',
    },
  ],
};
