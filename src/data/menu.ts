export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  id: 'comencar' | 'carns' | 'peix' | 'postres';
  title: string;
  intro: string;
  items: MenuItem[];
};

export type ChefRecommendation = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
};

export const menuCategories: MenuCategory[] = [
  {
    id: 'comencar',
    title: 'Per començar',
    intro: "Entrants pensats per obrir l'àpat amb textura, frescor i ritme tranquil.",
    items: [
      {
        id: 'amanida-burrata-cremosa',
        name: 'Amanida de burrata cremosa',
        description:
          'Burrata fresca i cremosa sobre llit de tomàquet de temporada, ruca, oli d’oliva verge extra i toc de pesto suau.',
        price: '11,00 €',
      },
      {
        id: 'ceviche-peix-blanc',
        name: 'Ceviche fresc de peix blanc (ideal per compartir)',
        description:
          'Peix fresc marinat amb llima, coriandre, ceba morada i toc picant, servit amb cruixent de blat de moro.',
        price: '12,50 €',
      },
      {
        id: 'carxofes-confitades',
        name: "Carxofes confitades amb oli d'herbes (ideal per compartir)",
        description:
          'Carxofes tendres confitades lentament en oli d’oliva, acabades amb sal Maldon i emulsió d’herbes aromàtiques.',
        price: '10,00 €',
      },
      {
        id: 'raviolis-ricotta-espinacs',
        name: 'Raviolis farcits de ricotta i espinacs',
        description:
          'Pasta fresca farcida amb ricotta cremosa i espinacs, amb salsa suau de mantega, sàlvia i parmesà.',
        price: '11,00 €',
      },
      {
        id: 'vol-au-vent-cruixents',
        name: 'Vol-au-vent cruixents farcits (6 uds) (ideal per compartir)',
        description:
          'Petits vol-au-vent de pasta de full amb farcit cremós de pollastre i bolets.',
        price: '9,00 €',
      },
      {
        id: 'tartar-tonyina-vermella',
        name: 'Tàrtar de tonyina vermella (ideal per compartir)',
        description:
          'Tonyina fresca tallada a ganivet amb alvocat, soja suau, oli de sèsam i toc cítric.',
        price: '14,00 €',
      },
      {
        id: 'brioix-tartar-ou-guatlla',
        name: 'Brioix torrat amb tàrtar i ou de guatlla',
        description:
          'Pa brioix lleugerament torrat amb tàrtar de vedella i ou de guatlla a baixa temperatura.',
        price: '9,50 €',
      },
    ],
  },
  {
    id: 'carns',
    title: 'Carns',
    intro: 'Carns a la brasa amb guarnició de verdures, coccions cuidades i salses de casa.',
    items: [
      {
        id: 'pollastre-teriyaki-pure',
        name: 'Pollastre teriyaki amb puré de patata cremós',
        description:
          'Pit de pollastre lacat amb salsa teriyaki, servit amb puré de patata suau i sèsam torrat.',
        price: '16,00 €',
      },
      {
        id: 'terrina-xai-chutney',
        name: 'Terrina de xai amb chutney de mango',
        description:
          'Terrina melosa de xai cuita lentament, acompanyada amb chutney de mango lleugerament especiat.',
        price: '17,50 €',
      },
      {
        id: 'entrecot-vedella-brasa',
        name: 'Entrecot de vedella a la brasa',
        description:
          'Tall de vedella a la brasa amb sal gruixuda i verdures de temporada.',
        price: '19,00 €',
      },
      {
        id: 'ploma-iberica-brasa',
        name: 'Ploma ibèrica a la brasa',
        description:
          'Carn tendra i sucosa de porc ibèric amb patates i verdures rostides.',
        price: '18,00 €',
      },
      {
        id: 'secret-iberic-brasa',
        name: 'Secret ibèric a la brasa',
        description:
          'Tall ibèric intens i melós amb acabat cruixent i guarnició vegetal.',
        price: '19,00 €',
      },
      {
        id: 'costelles-xai-brasa',
        name: 'Costelles de xai a la brasa',
        description:
          'Costelles de xai marcades a la brasa amb herbes aromàtiques.',
        price: '20,00 €',
      },
      {
        id: 'magret-anec-magrana',
        name: "Magret d’ànec amb salsa de magrana",
        description:
          'Magret rosat amb salsa reduïda de magrana i toc dolç-acidular.',
        price: '20,00 €',
      },
      {
        id: 'medallo-vedella-bolets',
        name: 'Medalló de vedella amb salsa de bolets',
        description:
          'Medalló tendre de vedella amb cremosa salsa de bolets i reducció de vi.',
        price: '22,00 €',
      },
    ],
  },
  {
    id: 'peix',
    title: 'Peix',
    intro: 'Propostes marines amb coccions precises i acompanyaments lleugers.',
    items: [
      {
        id: 'salmo-planxa-verduretes',
        name: 'Salmó a la planxa amb verduretes',
        description:
          'Lloms de salmó marcats a la planxa amb oli d’oliva i verdures saltejades.',
        price: '19,00 €',
      },
      {
        id: 'rape-baixa-llagosti',
        name: 'Rape a baixa temperatura farcit de llagostí',
        description:
          'Rape tendre farcit de llagostins, amb milfulls de patata i gamba i salsa suau de marisc.',
        price: '23,00 €',
      },
      {
        id: 'calamar-planxa-cuscus-negre',
        name: 'Calamar a la planxa amb cuscús negre',
        description:
          'Calamar tendre a la planxa amb cuscús negre, pèsols i encenalls de pernil ibèric.',
        price: '18,00 €',
      },
    ],
  },
  {
    id: 'postres',
    title: 'Postres',
    intro: 'El final dolç amb receptes clàssiques i tocs de casa.',
    items: [
      {
        id: 'crema-catalana-tradicional',
        name: 'Crema catalana tradicional',
        description:
          'Crema suau aromatitzada amb cítrics i canyella, amb crosta de sucre caramel·litzat.',
        price: '5,50 €',
      },
      {
        id: 'cheesecake-fruits-vermells',
        name: 'Cheesecake cremós amb melmelada de fruits vermells',
        description:
          'Pastís de formatge al forn amb base de galeta i melmelada casolana de fruits vermells.',
        price: '7,00 €',
      },
      {
        id: 'tiramisu-classic-italia',
        name: 'Tiramisú clàssic italià',
        description:
          'Capas de melindros amb cafè, crema de mascarpone i cacau pur.',
        price: '7,00 €',
      },
      {
        id: 'pastis-pastanaga-caramel',
        name: 'Pastís de pastanaga amb caramel salat',
        description:
          'Pastís especiat de pastanaga amb crema suau i salsa de caramel salat.',
        price: '7,00 €',
      },
      {
        id: 'mousse-recuit',
        name: 'Mousse lleugera de recuit',
        description:
          'Mousse delicada de recuit amb toc de mel i fruits secs.',
        price: '6,00 €',
      },
    ],
  },
];

export const chefRecommendations: ChefRecommendation[] = [
  {
    id: 'medallo-res-bolets',
    name: 'Medalló de res amb salsa de bolets',
    category: 'Carns',
    description: 'Tall tendre i melós, acompanyat d’una salsa cremosa de bolets amb caràcter de temporada.',
    image: '/images/medallo bolets.jpeg',
  },
  {
    id: 'rape-baixa-llagosti',
    name: 'Rape a baja temperatura relleno de langostino con milhojas de patatas y gamba',
    category: 'Peix',
    description: 'Rap a baixa temperatura farcit de llagostí',
    image: '/images/calamar cucscus.jpeg',
  },
  {
    id: 'ceviche',
    name: 'Ceviche',
    category: 'Per compartir',
    description: 'Una proposta fresca, cítrica i vibrant, pensada per obrir gana i compartir al centre de la taula.',
    image: '/images/ceviche.jpeg',
  },
];
