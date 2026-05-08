import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { chefRecommendations } from '../data/menu';

const [featuredDish, ...secondaryDishes] = chefRecommendations;

export default function FeaturedDishes() {
  return (
    <section
      id="recomanacions"
      className="section-dishes-dark section-padding"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_14%,rgba(201,138,105,0.2),transparent_44%),radial-gradient(circle_at_84%_80%,rgba(139,54,38,0.16),transparent_38%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a1210]/30 via-transparent to-[#2b1d19]/10" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-terracotta">Recomanacions</p>
            <h2 className="font-serif text-4xl text-[#f5ece4] md:text-6xl">Recomanacions del xef</h2>
            <p className="mt-4 max-w-2xl text-[#d6c2b3]/92">
              Plats seleccionats per la xef. Una mostra viva de La Minúscula.
            </p>
          </div>
          <a
            href="/carta"
            className="btn-secondary inline-flex items-center gap-2 border-[#d6ae84]/40 bg-[#34231e]/74 text-[#f5ece4] hover:bg-[#3c2923]"
          >
            Veure carta completa
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.64 }}
            className="interactive-card group overflow-hidden rounded-2xl border border-[#d6ae84]/20 bg-[#34231e]/78 shadow-[0_24px_46px_rgba(9,6,5,0.28)]"
          >
            <div className="relative overflow-hidden">
              <motion.img
                src={featuredDish.image}
                alt={featuredDish.name}
                className="h-[360px] w-full object-cover md:h-[460px]"
                whileHover={{ scale: 1.025 }}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-500 group-hover:opacity-95" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(201,138,105,0.18),transparent_44%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.24em] text-[#f2c89d] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">{featuredDish.category}</p>
                <h3 className="mt-2 font-serif text-4xl text-[#fff3e8] drop-shadow-[0_4px_14px_rgba(0,0,0,0.62)] md:text-5xl">{featuredDish.name}</h3>
                <p className="mt-3 max-w-lg text-[#fff1e3]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.56)]">{featuredDish.description}</p>
                <motion.span className="mt-4 inline-block text-sm uppercase tracking-[0.16em] text-[#fff0de] drop-shadow-[0_2px_8px_rgba(0,0,0,0.56)]" whileHover={{ x: 3 }}>
                  Descobrir
                </motion.span>
              </div>
            </div>
          </motion.article>

          <div className="space-y-6">
            {secondaryDishes.map((dish, index) => (
              <motion.article
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.58, delay: index * 0.1 }}
                className="interactive-card group overflow-hidden rounded-2xl border border-[#d6ae84]/18 bg-[#34231e]/72 shadow-[0_16px_34px_rgba(9,6,5,0.22)]"
              >
                <div className="grid gap-0 sm:grid-cols-[150px_minmax(0,1fr)]">
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={dish.image}
                      alt={dish.name}
                      className="h-44 w-full object-cover sm:h-full"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.72 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#160f0e]/36 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_16%,rgba(201,138,105,0.14),transparent_50%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-terracotta">{dish.category}</p>
                    <h3 className="mt-1 font-serif text-3xl leading-tight text-[#f5ece4]">{dish.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#d6c2b3]/92">{dish.description}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
