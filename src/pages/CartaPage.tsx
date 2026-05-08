import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { menuCategories, type MenuCategory } from '../data/menu';

const sectionLinks = [
  ...menuCategories.map((category) => ({
    id: `cat-${category.id}`,
    label: category.title,
  })),
  {
    id: 'cat-menu',
    label: 'Menú',
  },
];

const scrollToSection = (sectionId: string) => {
  const section = document.getElementById(sectionId);
  if (!section) return;
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const categoryVisuals: Record<
  MenuCategory['id'],
  { image: string; alt: string; overline: string }
> = {
  comencar: {
    image: '/images/carxofes confitades.jpeg',
    alt: 'Entrants servits a taula',
    overline: 'Per obrir l apetít',
  },
  carns: {
    image: '/images/medallo bolets.jpeg',
    alt: 'Plat principal de carn',
    overline: 'Coccions a la brasa',
  },
  peix: {
    image: '/images/calamar cucscus.jpeg',
    alt: 'Proposta marina de la casa',
    overline: 'Del mar al plat',
  },
  postres: {
    image: '/images/cheesecake.jpeg',
    alt: 'Postres artesans',
    overline: 'Final dolc i delicat',
  },
};

type DishDetail = {
  key: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
};

const dishDetailsById: Record<string, DishDetail> = {
  'ceviche-peix-blanc': {
    key: 'ceviche',
    title: 'Ceviche',
    eyebrow: 'Origen i frescor',
    description:
      'El ceviche és un dels plats més representatius de la cuina peruana, tot i que el seu origen es remunta a antigues tècniques de conservació a la costa del Pacífic. Tradicionalment s’elabora amb peix fresc marinat amb suc de cítrics, especialment llima, que “cuita” el producte sense necessitat de calor.\n\nAmb el temps, el ceviche ha evolucionat i s’ha reinterpretat en diferents cuines del món, incorporant nous ingredients i matisos. Tot i això, manté la seva essència: frescor, acidesa i equilibri.',
    image: '/images/ceviche.jpeg',
    imageAlt: 'Ceviche fresc de peix blanc',
  },
  'vol-au-vent-cruixents': {
    key: 'vol-au-vent',
    title: 'Vol-au-vent',
    eyebrow: 'Clàssic francès',
    description:
      'El vol-au-vent és una elaboració clàssica de la cuina francesa, el nom de la qual significa literalment “vol al vent”, en referència a la lleugeresa de la seva massa. Es tracta d’una base de pasta de full buida i cruixent, pensada per omplir-se amb elaboracions cremoses.\n\nPopularitzat al segle XIX, aquest format s’ha convertit en un element versàtil dins la cuina europea, adaptant-se a diferents farcits segons la tradició o la creativitat del cuiner.',
    image: '/images/vol au vent.jpeg',
    imageAlt: 'Vol-au-vent cruixents farcits',
  },
  'rape-baixa-llagosti': {
    key: 'rape-farcit',
    title: 'Rape farcit de llagostí',
    eyebrow: 'Mar i delicadesa',
    description:
      'Rape cuinat a baixa temperatura per mantenir una textura sucosa, farcit de llagostí i acompanyat d’un milfulls de patata i gamba. El plat es completa amb una elaboració suau que equilibra el sabor del mar amb una presentació cuidada i lleugera.',
    image: '/images/rap farcit.jpeg',
    imageAlt: 'Rape farcit de llagostí',
  },
  'tiramisu-classic-italia': {
    key: 'tiramisu',
    title: 'Tiramisú',
    eyebrow: 'Dolç italià',
    description:
      'El tiramisú és un dels postres més coneguts de la gastronomia italiana. El seu origen se situa a la regió del Vèneto, tot i que existeixen diverses versions sobre la seva creació. El seu nom significa “aixeca’m l’ànim”, en referència a la seva combinació de cafè, cacau i crema de mascarpone.\n\nTradicionalment s’elabora en capes, combinant melindros amarats amb cafè amb una crema suau i lleugera. Avui dia, continua sent un clàssic que es manté vigent tant en la seva forma original com en versions reinterpretades.',
    image: '/images/tiramisu.jpeg',
    imageAlt: 'Tiramisú clàssic italià',
  },
  'crema-catalana-tradicional': {
    key: 'crema-catalana',
    title: 'Crema Catalana',
    eyebrow: 'Tradició catalana',
    description:
      'La crema catalana és un dels postres més emblemàtics de la cuina catalana, documentat ja en receptaris medievals. Es caracteritza per una base de crema suau aromatitzada amb cítrics i canyella, coberta amb una capa de sucre caramel·litzat.\n\nLa seva senzillesa i equilibri l’han convertit en un clàssic que perdura en el temps, mantenint una forta identitat dins la tradició gastronòmica mediterrània.',
    image: '/images/crema catalana.jpeg',
    imageAlt: 'Crema catalana tradicional',
  },
};

export default function CartaPage({
  onOpenReservation,
}: {
  onOpenReservation?: () => void;
}) {
  const tastingMenuChapters = [
    {
      id: 'aperitius',
      label: 'Capítol 01',
      title: 'Aperitius',
      dishes: [
        'Xip amb guacamole i gamba',
        'Croqueta de pollastre',
        'Ravioli de gamba',
        'Gilda de préssec amb pernil i mozzarella',
      ],
    },
    {
      id: 'entrants-freds',
      label: 'Capítol 02',
      title: 'Entrants freds',
      dishes: ['Crema del dia', 'Focaccia amb sardina fumada', 'Daus de salmó'],
    },
    {
      id: 'entrants-calents',
      label: 'Capítol 03',
      title: 'Entrants calents',
      dishes: ['Arròs mar i muntanya', 'Flor de carxofa'],
    },
    {
      id: 'peix',
      label: 'Capítol 04',
      title: 'Peix',
      dishes: [
        'Bacallà amb salsa de llimona i julivert',
        'Pop a la brasa',
        'Salmó glassejat amb puré de patata',
      ],
    },
    {
      id: 'carns',
      label: 'Capítol 05',
      title: 'Carns',
      dishes: [
        'Galta de porc amb puré de celeri i vieires',
        'Anticucho',
        'Canelons de carn amb salsa de bolets',
      ],
    },
    {
      id: 'dolcos',
      label: 'Capítol 06',
      title: 'Pre-postre, postre i petit fours',
      dishes: [],
    },
  ] as const;

  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);

  const selectedDish = useMemo(
    () => (selectedDishId ? dishDetailsById[selectedDishId] : null),
    [selectedDishId],
  );

  const openDishModal = (dishId: string) => {
    setSelectedDishId(dishId);
  };

  const closeDishModal = () => {
    setSelectedDishId(null);
  };

  useEffect(() => {
    if (!selectedDishId) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDishModal();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDishId]);

  return (
    <>
      <main className="bg-[var(--canvas-ivory)] pt-[5.8rem]">
        <section className="relative min-h-[72vh] overflow-hidden border-b border-[rgba(214,174,132,0.2)] md:min-h-[82vh]">
          <img
            src="/images/hero-nit.jpg"
            alt="Plat destacat de La Minúscula"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_24%,rgba(201,138,105,0.35),transparent_45%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(20,13,10,0.78)] via-[rgba(20,13,10,0.58)] to-[rgba(20,13,10,0.48)]" />

          <div className="container-custom relative z-10 flex min-h-[72vh] items-center justify-center py-24 text-center md:min-h-[82vh]">
            <div className="max-w-3xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-5 text-xs uppercase tracking-[0.34em] text-[var(--text-warm)]"
              >
                Carta de temporada
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="font-serif text-5xl italic leading-[0.95] text-[var(--text-ivory)] md:text-7xl"
              >
                L Art de la Cuina
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="mx-auto mt-5 max-w-2xl text-sm uppercase tracking-[0.16em] text-[var(--hero-text-muted)] md:text-base"
              >
                Definint l essencia de la gastronomia
              </motion.p>
            </div>
          </div>
        </section>

        <section className="border-b border-[rgba(214,174,132,0.18)] bg-[var(--canvas-ivory)] py-20 md:py-24">
          <div className="container-custom text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55 }}
              className="mb-5 text-[11px] uppercase tracking-[0.32em] text-[var(--taupe)]"
            >
              La nostra filosofia
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="font-serif text-4xl text-[var(--ink-soft)] md:text-6xl"
            >
              Una simfonia de sabors
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg"
            >
              A La Minúscula creiem que l excel lencia culinaria neix del producte i del tempo.
              Cada plat es una conversa entre temporada, tecnica i una elegancia tranquila.
            </motion.p>
          </div>
        </section>

        <section className="border-b border-[rgba(214,174,132,0.18)] bg-[var(--canvas-warm)] py-5">
          <div className="container-custom">
            <nav className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3.5">
              {sectionLinks.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(section.id);
                  }}
                  className="rounded-full border border-[rgba(46,39,34,0.22)] bg-[rgba(255,250,244,0.6)] px-4 py-1.5 text-xs uppercase tracking-[0.13em] text-[var(--ink-muted)] transition-colors duration-300 hover:border-[rgba(184,115,83,0.48)] hover:text-[var(--ink-soft)]"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="section-padding bg-[linear-gradient(180deg,var(--canvas-ivory)_0%,var(--canvas-warm)_100%)]">
          <div className="container-custom space-y-16 md:space-y-24">
            {menuCategories.map((category, categoryIndex) => {
              const visual = categoryVisuals[category.id];
              const imageColumnOrder = categoryIndex % 2 === 0 ? 'md:order-2' : 'md:order-1';
              const textColumnOrder = categoryIndex % 2 === 0 ? 'md:order-1' : 'md:order-2';

              return (
                <motion.section
                  id={`cat-${category.id}`}
                  key={category.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.58 }}
                  className="grid items-start gap-8 md:grid-cols-2 md:gap-10"
                >
                  <div className={textColumnOrder}>
                    <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--taupe)]">
                      {visual.overline}
                    </p>
                    <h3 className="border-b border-[rgba(46,39,34,0.18)] pb-2 font-serif text-4xl italic text-[var(--ink-soft)] md:text-5xl">
                      {category.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--ink-muted)]">
                      {category.intro}
                    </p>

                    <div className="mt-8 space-y-6">
                      {category.items.map((item) => {
                        const detail = dishDetailsById[item.id];

                        return (
                          <article key={item.id}>
                            <h4 className="font-serif text-[1.56rem] leading-tight text-[var(--ink-soft)]">
                              {item.name}
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{item.description}</p>
                            {detail && (
                              <button
                                type="button"
                                onClick={() => openDishModal(item.id)}
                                className="mt-2 inline-flex items-center text-xs uppercase tracking-[0.12em] text-[var(--terracotta-main)] transition-colors duration-300 hover:text-[var(--ink-soft)] focus-visible:outline-none focus-visible:underline"
                              >
                                Descobrir més
                                <span className="ml-1.5">→</span>
                              </button>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </div>

                  <div className={imageColumnOrder}>
                    <div className="overflow-hidden rounded-lg border border-[rgba(46,39,34,0.16)] shadow-soft">
                      <img src={visual.image} alt={visual.alt} className="h-full w-full object-cover" />
                    </div>
                  </div>
                </motion.section>
              );
            })}
          </div>
        </section>

        <section
          id="cat-menu"
          className="border-t border-[rgba(214,174,132,0.2)] bg-[linear-gradient(180deg,#f8f1e8_0%,#f3e8dc_100%)] py-20 md:py-28"
        >
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-5xl rounded-2xl border border-[rgba(184,115,83,0.22)] bg-[linear-gradient(180deg,rgba(254,248,239,0.98)_0%,rgba(248,238,226,0.97)_100%)] px-5 py-10 shadow-[0_10px_32px_rgba(54,29,20,0.08)] sm:px-8 md:rounded-3xl md:px-14 md:py-14"
            >
              <p className="text-center text-[11px] uppercase tracking-[0.32em] text-[var(--taupe)]">
                Menú La Minúscula
              </p>
              <h2 className="mt-3 text-center font-serif text-5xl italic text-[var(--ink-soft)] md:text-7xl">Menú</h2>
              <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-base">
                Una seqüència pensada per descobrir la nostra cuina amb calma.
              </p>
              <div className="mx-auto mt-6 h-px w-28 bg-[rgba(46,39,34,0.24)]" />

              <div className="mt-16 space-y-16 md:space-y-20">
                {tastingMenuChapters.map((chapter, index) => {
                  return (
                    <motion.article
                      key={chapter.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-90px' }}
                      transition={{ duration: 0.5, delay: index * 0.02 }}
                      className="space-y-5 text-center md:space-y-7"
                    >
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--taupe)]">{chapter.label}</p>
                      <h3 className="font-serif text-3xl text-[var(--ink-soft)] md:text-5xl">{chapter.title}</h3>

                      {chapter.id !== 'dolcos' ? (
                        <ul className="mx-auto mt-5 max-w-2xl space-y-3">
                          {chapter.dishes.map((dish) => (
                            <li key={dish} className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">
                              {dish}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="mx-auto mt-5 max-w-2xl space-y-7">
                          <div>
                            <h4 className="text-[11px] uppercase tracking-[0.24em] text-[var(--terracotta-main)]">
                              Pre-postre
                            </h4>
                            <ul className="mt-3 space-y-2.5">
                              <li className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">Pudin de poma</li>
                              <li className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">Flam</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-[11px] uppercase tracking-[0.24em] text-[var(--terracotta-main)]">
                              Postre
                            </h4>
                            <ul className="mt-3 space-y-2.5">
                              <li className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">Pie de llimona</li>
                              <li className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">Coulant</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-[11px] uppercase tracking-[0.24em] text-[var(--terracotta-main)]">
                              Petit fours
                            </h4>
                            <ul className="mt-3 space-y-2.5">
                              <li className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">
                                Tartaleta amb fruita
                              </li>
                              <li className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">Carquinyolis</li>
                              <li className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">Coquitos</li>
                              <li className="text-[15px] leading-relaxed text-[var(--ink-muted)] md:text-[17px]">Alfajor</li>
                            </ul>
                          </div>
                        </div>
                      )}

                      {index < tastingMenuChapters.length - 1 && (
                        <div className="pt-7 md:pt-9">
                          <div className="mx-auto h-px w-28 bg-[rgba(196,156,120,0.38)] md:w-36" />
                        </div>
                      )}
                    </motion.article>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.5 }}
                className="mt-16 border-t border-[rgba(184,115,83,0.24)] pt-12 text-center md:mt-20 md:pt-14"
              >
                <div className="mx-auto mb-6 h-px w-20 bg-[rgba(184,115,83,0.34)]" />
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--taupe)]">
                  Una experiència pensada per gaudir amb calma.
                </p>
                <p className="mt-5 font-serif text-6xl text-[var(--terracotta-dark)] md:text-7xl">35€</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[var(--taupe)] md:text-xs">
                  IVA inclòs · Begudes no incloses
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[var(--terracotta-main)]">
                  Disponible només per taula completa.
                </p>
                <div className="mx-auto mt-6 h-px w-16 bg-[rgba(184,115,83,0.28)]" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="border-t border-[rgba(214,174,132,0.2)] bg-[var(--canvas-soft)] py-20 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="container-custom text-center"
          >
            <h2 className="font-serif text-5xl leading-tight text-[var(--ink-soft)] md:text-6xl">
              Una vetllada inoblidable
              <br />
              t espera
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-[var(--ink-muted)]">
              Reserva taula i deixa que et guiem en una experiencia culinaria completa.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenReservation}
                className="btn-primary inline-flex items-center gap-2"
              >
                Reservar ara
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a href="/vins" className="btn-secondary">
                Veure vins
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[rgba(17,12,10,0.72)] px-4 py-5 backdrop-blur-[3px]"
            onMouseDown={closeDishModal}
            role="presentation"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.26, ease: 'easeInOut' }}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[rgba(184,115,83,0.34)] bg-[var(--canvas-ivory)] text-[var(--ink-soft)] shadow-[0_30px_60px_rgba(0,0,0,0.32)]"
              onMouseDown={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="dish-modal-title"
            >
              <button
                type="button"
                onClick={closeDishModal}
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(46,39,34,0.24)] bg-[rgba(252,246,239,0.92)] text-[var(--ink-muted)] transition-colors duration-300 hover:text-[var(--ink-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--terracotta-main)]"
                aria-label="Tancar modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid max-h-[88vh] overflow-y-auto md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="relative h-[240px] overflow-hidden sm:h-[280px] md:h-[420px] lg:h-[460px]">
                  <img
                    src={selectedDish.image}
                    alt={selectedDish.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(17,12,10,0.5)] via-transparent to-transparent" />
                </div>

                <div className="p-5 sm:p-6 md:p-8 lg:p-9">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--terracotta-main)]">
                    {selectedDish.eyebrow}
                  </p>
                  <h3 id="dish-modal-title" className="mt-2 font-serif text-4xl leading-[0.95] text-[var(--ink-soft)] md:text-5xl">
                    {selectedDish.title}
                  </h3>

                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--ink-muted)] md:text-[15px]">
                    {selectedDish.description.split('\n\n').map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-[rgba(46,39,34,0.16)] pt-5">
                    <p className="text-sm text-[var(--ink-muted)]">
                      Vols descobrir la nostra proposta completa?
                    </p>
                    <button
                      type="button"
                      onClick={onOpenReservation}
                      className="mt-3 inline-flex items-center justify-center rounded-full border border-[rgba(184,115,83,0.45)] bg-[linear-gradient(135deg,#B87353_0%,#A46347_100%)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#fff4e8] shadow-[0_10px_20px_rgba(100,55,38,0.26)] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,#C98A69_0%,#AF6E51_100%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--terracotta-main)]"
                    >
                      Reservar taula
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
