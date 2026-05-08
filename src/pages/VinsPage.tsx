import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  wineCategoryMeta,
  wines,
  type WineCategoryKey,
} from '../data/wines';

const categoryOrder: WineCategoryKey[] = ['blancs', 'negres', 'rosats', 'escumosos'];

const bottleVariants = {
  initial: (direction: number) => ({
    opacity: 0,
    x: 58 * direction,
    scale: 0.96,
    rotate: 1.2 * direction,
  }),
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.82, ease: 'easeInOut' as const },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: -44 * direction,
    scale: 0.98,
    rotate: -0.8 * direction,
    transition: { duration: 0.58, ease: 'easeInOut' as const },
  }),
};

const listVariants = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: 'easeInOut' as const },
  },
  exit: {
    opacity: 0,
    y: 8,
    transition: { duration: 0.42, ease: 'easeInOut' as const },
  },
};

export default function VinsPage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<WineCategoryKey>('blancs');
  const [direction, setDirection] = useState(1);
  const [showAllByCategory, setShowAllByCategory] = useState<Record<WineCategoryKey, boolean>>({
    blancs: false,
    negres: false,
    rosats: false,
    escumosos: false,
  });

  const activeMeta = useMemo(() => wineCategoryMeta[activeCategory], [activeCategory]);
  const activeWines = wines[activeCategory];
  const showAll = showAllByCategory[activeCategory];
  const displayedWines = showAll ? activeWines : activeWines.slice(0, 3);

  const handleCategoryChange = (nextCategory: WineCategoryKey) => {
    if (nextCategory === activeCategory) return;

    const currentIndex = categoryOrder.findIndex((item) => item === activeCategory);
    const nextIndex = categoryOrder.findIndex((item) => item === nextCategory);
    setDirection(nextIndex > currentIndex ? 1 : -1);
    setActiveCategory(nextCategory);
  };

  return (
    <main className="relative overflow-hidden bg-[linear-gradient(180deg,#160F0E_0%,#211714_56%,#170F0E_100%)] pb-24 pt-24 text-[#F6ECE3] md:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_14%,rgba(201,138,105,0.16),transparent_42%),radial-gradient(circle_at_86%_76%,rgba(68,29,26,0.4),transparent_46%)]" />

      <section className="container-custom relative z-10">
        <header className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, ease: 'easeInOut' }}
            className="text-xs uppercase tracking-[0.28em] text-[#D6AE84]"
          >
            Vins
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.04, ease: 'easeInOut' }}
            className="mt-4 font-serif text-5xl leading-[0.93] text-[#F6ECE3] md:text-7xl"
          >
            Selecció de vins amb mirada pròpia
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeInOut' }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#CDB7A6]/94 md:text-lg"
          >
            Una exploració calmada de blancs, negres i rosats per maridar cada servei amb elegància.
          </motion.p>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.14, ease: 'easeInOut' }}
          className="mt-10 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,174,132,0.18)] bg-[rgba(43,29,25,0.55)] p-1.5 backdrop-blur-sm">
            {categoryOrder.map((category) => {
              const categoryMeta = wineCategoryMeta[category];
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCategoryChange(category)}
                  className="relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors duration-500 md:text-sm"
                  style={{
                    color: active ? '#F6ECE3' : '#CDB7A6',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="vins-category-shell"
                      transition={{ duration: 0.5, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full border"
                      style={{
                        borderColor: `${categoryMeta.accent}66`,
                        background: `linear-gradient(120deg, ${categoryMeta.accent}22 0%, rgba(43,29,25,0.35) 100%)`,
                      }}
                    />
                  )}
                  <span className="relative z-10">{categoryMeta.label}</span>
                  {active && (
                    <motion.span
                      layoutId="vins-category-dot"
                      className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                      transition={{ duration: 0.45, ease: 'easeInOut' }}
                      style={{ backgroundColor: categoryMeta.accent }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        <section className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:items-start">
          <div className="relative overflow-hidden rounded-[30px] border border-[rgba(214,174,132,0.16)] p-6 md:p-8">
            <div className="relative z-10">
              <p
                className="text-xs uppercase tracking-[0.16em]"
                style={{ color: activeMeta.accent }}
              >
                {activeMeta.label}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#CDB7A6]/94 md:text-base">
                {activeMeta.context}
              </p>
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={activeCategory}
                custom={direction}
                variants={bottleVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="relative z-10 mt-6"
              >
                <div className="mx-auto flex min-h-[455px] w-full max-w-[360px] items-center justify-center md:min-h-[500px]">
                  <motion.img
                    src={activeMeta.bottleImage}
                    alt={activeMeta.bottleAlt}
                    className="h-[430px] w-auto max-w-full object-contain md:h-[490px]"
                    style={{
                      filter: `drop-shadow(0 30px 44px rgba(0,0,0,0.56)) drop-shadow(0 0 14px ${activeMeta.accent}2b)`,
                    }}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: [0, -6, 0],
                            rotate: [-0.5, 0.45, -0.5],
                          }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            duration: 9,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    draggable={false}
                  />
                </div>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="rounded-[28px] border border-[rgba(214,174,132,0.14)] bg-[rgba(33,23,20,0.54)] p-5 backdrop-blur-[2px] md:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-[#CDB7A6]">Selecció editorial</p>
            <div className="mt-3 h-px w-16" style={{ backgroundColor: activeMeta.accent }} />

            <AnimatePresence mode="wait">
              <motion.ul
                key={activeCategory}
                variants={listVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="mt-5"
              >
                {displayedWines.map((wine, index) => (
                  <motion.li
                    key={wine.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + index * 0.07,
                      ease: 'easeInOut',
                    }}
                    className="group border-b border-[rgba(214,174,132,0.14)] py-5 last:border-b-0"
                  >
                    <article className="transition-transform duration-500 ease-in-out group-hover:-translate-y-0.5">
                      <div className="flex flex-wrap items-start gap-3">
                        <h3 className="font-serif text-[2rem] leading-[1] text-[#F6ECE3]">
                          {wine.name} {wine.vintage ? wine.vintage : ''}
                        </h3>
                      </div>

                      <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[#CDB7A6]/94">
                        {wine.producer} · {wine.location} · {wine.appellation}
                      </p>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F3E6D8]/84 md:text-base">{wine.grapes}</p>

                      <span
                        className="mt-3 block h-px w-0 transition-all duration-500 ease-in-out group-hover:w-20"
                        style={{ backgroundColor: `${activeMeta.accent}CC` }}
                      />
                    </article>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>

            {activeWines.length > 3 && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    setShowAllByCategory((prev) => ({
                      ...prev,
                      [activeCategory]: !prev[activeCategory],
                    }))
                  }
                  className="rounded-full border border-[rgba(214,174,132,0.36)] bg-[rgba(214,174,132,0.1)] px-5 py-2 text-xs uppercase tracking-[0.14em] text-[#F3E6D8]/90 transition-all duration-300 hover:border-[rgba(214,174,132,0.58)] hover:bg-[rgba(214,174,132,0.16)]"
                >
                  {showAll ? 'Mostrar selecció reduïda' : 'Veure tota la carta d aquesta secció'}
                </button>
              </div>
            )}
          </div>
        </section>
      </section>
    </main>
  );
}
