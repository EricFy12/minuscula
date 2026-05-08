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
    image: '/images/brisa montgri.png',
  },
  {
    id: 'pedra-vella',
    name: 'Pedra Vella',
    profile: 'Negre · DO Montsant',
    note: 'Estructura amable i final llarg per carns i coccions lentes.',
    price: '42,00 €',
    image: '/images/pedra vella.png',
  },
  {
    id: 'bombolla-serena',
    name: 'Bombolla Serena',
    profile: 'Escumós · Corpinnat',
    note: 'Sec i elegant, perfecte per obrir àpat i celebrar.',
    price: '39,00 €',
    image: '/images/bombolla.png',
  },
];

export type WineCategoryKey = 'blancs' | 'negres' | 'rosats' | 'escumosos';

export type EditorialWine = {
  id: string;
  name: string;
  vintage?: string;
  producer: string;
  location: string;
  appellation: string;
  grapes: string;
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
  escumosos: {
    label: 'Caves i escumosos',
    accent: '#D6AE84',
    bottleImage: '/images/cava.jpg',
    bottleAlt: 'Cava i escumosos destacats',
    context: 'Bombolla fina i caràcter festiu per iniciar o tancar l’experiència.',
  },
};

export const wines: Record<WineCategoryKey, EditorialWine[]> = {
  blancs: [
    {
      id: 'roca-xica-blanc-2025',
      name: 'ROCA XICA BLANC',
      vintage: '2025',
      producer: 'Bodegas Trobat',
      location: 'Garriguella',
      appellation: 'DO Catalunya',
      grapes: 'Macabeu',
    },
    {
      id: 'lapassionat-2024',
      name: "L'APASSIONAT",
      vintage: '2024',
      producer: 'Narupa Vinos',
      location: 'Val do Salnés',
      appellation: 'DO Rias Baixas',
      grapes: 'Albariño',
    },
    {
      id: 'vella-lola',
      name: 'VELLA LOLA',
      producer: 'AV Bodeguers',
      location: 'Vilamaniscle',
      appellation: 'DO Empordà',
      grapes: 'Macabeu',
    },
    {
      id: 'tan-natural-2024',
      name: 'TAN NATURAL',
      vintage: '2024',
      producer: 'Vinyes de Castellgalí',
      location: 'Castellgalí',
      appellation: 'DO Pla de Bages',
      grapes: 'Picapoll',
    },
    {
      id: 'lignum-2024',
      name: 'LIGNUM!',
      vintage: '2024',
      producer: 'Albet i Noya',
      location: "Sant Pau d'Ordal",
      appellation: 'DO Penedès',
      grapes: 'Xarel·lo, Chardonnay i Sauvignon Blanc',
    },
    {
      id: 'neolitic-2022',
      name: 'NEOLÍTIC',
      vintage: '2022',
      producer: 'Parés Baltà',
      location: 'Pacs del Penedès',
      appellation: 'DO Penedès',
      grapes: 'Sumoll',
    },
    {
      id: 'ritme-2023',
      name: 'RITME',
      vintage: '2023',
      producer: 'Ritme Celler',
      location: 'La Vilella Alta',
      appellation: 'DOQ Priorat',
      grapes: 'Garnatxa Blanca',
    },
    {
      id: 'elitia-2021',
      name: 'ELITIA',
      vintage: '2021',
      producer: 'AV Bodeguers',
      location: 'Vilamaniscle',
      appellation: 'DO Empordà',
      grapes: 'Carinyena',
    },
  ],
  negres: [
    {
      id: 'roca-xica-negre-2025',
      name: 'ROCA XICA NEGRE',
      vintage: '2025',
      producer: 'Bodegas Trobat',
      location: 'Garriguella',
      appellation: 'DO Catalunya',
      grapes: 'Garnatxa Negra i Carinyena',
    },
    {
      id: 'caneco-2024',
      name: 'CANECO',
      vintage: '2024',
      producer: 'Parés Baltà',
      location: 'Pacs del Penedès',
      appellation: 'DO Penedès',
      grapes: 'Xarel·lo',
    },
    {
      id: 'suneus-2024',
      name: 'SUNEUS',
      vintage: '2024',
      producer: 'Terra Remota',
      location: 'Sant Climent Sescebes',
      appellation: 'DO Empordà',
      grapes: 'Ull de llebre i Syrah',
    },
    {
      id: 'pissarres-2023',
      name: 'PISSARRES',
      vintage: '2023',
      producer: 'Viticultors Costers del Priorat',
      location: 'Bellmunt del Priorat',
      appellation: 'DOQ Priorat',
      grapes: 'Garnatxa Negra i Carinyena',
    },
    {
      id: '5-somades-2024',
      name: '5 SOMADES',
      vintage: '2024',
      producer: "Celler Porta de l'Albera i Vinsvidart",
      location: 'Vilamaniscle',
      appellation: 'DO Empordà',
      grapes: 'Garnatxa Negra, Carinyena i Cabernet Sauvignon',
    },
    {
      id: 'juan-gil-azul-2022',
      name: 'JUAN GIL ETIQUETA AZUL',
      vintage: '2022',
      producer: 'Bodegas Juan Gil',
      location: 'Jumilla',
      appellation: 'DOP Jumilla',
      grapes: 'Monastrell, Cabernet Sauvignon i Syrah',
    },
    {
      id: 'arrocal-roble-2024',
      name: 'ARROCAL ROBLE',
      vintage: '2024',
      producer: 'Bodegas Arrocal',
      location: 'Gumiel de Mercado',
      appellation: 'DO Ribera del Duero',
      grapes: 'Tinto Fino, Garnatxa Negra i Albillo Mayor',
    },
    {
      id: 'amphora-roja-2023',
      name: 'AMPHORA ROJA',
      vintage: '2023',
      producer: 'AV Bodeguers',
      location: 'Vilamaniscle',
      appellation: 'DO Empordà',
      grapes: 'Carinyena',
    },
  ],
  rosats: [
    {
      id: 'roca-xica-rosat-2025',
      name: 'ROCA XICA ROSAT',
      vintage: '2025',
      producer: 'Bodegas Trobat',
      location: 'Garriguella',
      appellation: 'DO Catalunya',
      grapes: 'Garnatxa Negra i Ull de Llebre',
    },
    {
      id: 'aire-de-protos-2025',
      name: 'AIRE DE PROTOS',
      vintage: '2025',
      producer: 'Bodegas Protos',
      location: 'Cubillas de Santa Marta',
      appellation: 'DO Cigales',
      grapes: 'Tempranillo, Garnatxa, Albillo, Verdejo i Macabeu',
    },
    {
      id: 'rosa-dabril-2024',
      name: "ROSA D'ABRIL",
      vintage: '2024',
      producer: 'Torelló',
      location: 'Gelida',
      appellation: 'DO Penedès',
      grapes: 'Macabeu, Syrah i Malvasia',
    },
    {
      id: 'pla-dels-angels-2022',
      name: 'PLA DELS ÀNGELS',
      vintage: '2022',
      producer: 'Cellers de Scala Dei',
      location: 'Escaladei',
      appellation: 'DO Priorat',
      grapes: 'Garnatxa Negra',
    },
    {
      id: 'radix-2024',
      name: 'RADIX',
      vintage: '2024',
      producer: 'Parés Baltà',
      location: 'Pacs del Penedès',
      appellation: 'DO Penedès',
      grapes: 'Syrah',
    },
    {
      id: 'merlot-2024',
      name: 'MERLOT',
      vintage: '2024',
      producer: 'Giró del Gorner',
      location: 'Puigdalber',
      appellation: 'DO Penedès',
      grapes: 'Merlot',
    },
  ],
  escumosos: [
    {
      id: 'gran-amat-brut-nature',
      name: 'GRAN AMAT BRUT NATURE',
      producer: 'Bodegas Trobat',
      location: 'Garriguella',
      appellation: 'DO Cava',
      grapes: 'Macabeu, Xarel·lo i Parellada',
    },
    {
      id: 'ubac-gran-reserva-brut',
      name: 'UBAC GRAN RESERVA BRUT',
      producer: 'Agustí Torelló Mata',
      location: "Sant Sadurní d'Anoia",
      appellation: 'DO Cava',
      grapes: 'Macabeu, Xarel·lo i Parellada',
    },
    {
      id: 'castellroig-reserva-brut-rosat',
      name: 'CASTELLROIG RESERVA BRUT ROSAT',
      producer: 'Sabaté i Coca',
      location: 'Subirats',
      appellation: 'DO Corpinnat',
      grapes: 'Garnatxa, Trepat i Xarel·lo',
    },
    {
      id: 'parxet-reserva-brut',
      name: 'PARXET RESERVA BRUT',
      producer: 'Parxet',
      location: "Sant Sadurní d'Anoia",
      appellation: 'DO Cava',
      grapes: 'Xarel·lo, Macabeu i Parellada',
    },
    {
      id: 'trobat-gran-reserva-brut-nature',
      name: 'TROBAT GRAN RESERVA BRUT NATURE',
      producer: 'Bodegas Trobat',
      location: 'Garriguella',
      appellation: 'DO Cava',
      grapes: 'Macabeu, Xarel·lo, Parellada i Chardonnay',
    },
    {
      id: 'inicial-brut-nature',
      name: 'INICIAL BRUT NATURE',
      producer: 'Raventós-Basagoiti',
      location: 'Sant Sebastià dels Gorgs',
      appellation: 'Sense DO',
      grapes: 'Xarel·lo, Macabeu i Chardonnay',
    },
  ],
};
