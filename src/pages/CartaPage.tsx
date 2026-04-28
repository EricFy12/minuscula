import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { menuCategories } from '../data/menu';

const sectionLinks = menuCategories.map((category) => ({
  id: `cat-${category.id}`,
  label: category.title,
}));

export default function CartaPage() {
  return (
    <main className="bg-[linear-gradient(180deg,#f4ecdf_0%,#eadfce_100%)] pt-24 md:pt-28">
      <section className="relative overflow-hidden border-b border-[#d5c4b0]/60 pb-16 pt-12 md:pb-20 md:pt-16">
        <img
          src="/images/hero-atmosfera.jpg"
          alt="Plats de la carta de La Minúscula"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(208,149,112,0.32),transparent_44%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1d1815]/88 via-[#1d1815]/68 to-[#1d1815]/42" />

        <div className="container-custom relative z-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-xs uppercase tracking-[0.3em] text-[#f3dfc7]"
            >
              Carta completa
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-serif text-5xl leading-[0.95] text-[#fff7ec] md:text-7xl"
            >
              Sabors de temporada,
              <br />
              cuina amb caràcter
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#f1e3d2]/88 md:text-lg"
            >
              Una carta estructurada per triar amb facilitat: producte local,
              tècnica contemporània per gaudir sense rigidesa.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <nav className="rounded-xl border border-[#d6c5b2] bg-[#f8f2e8]/92 p-4 shadow-soft">
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#7a6f64]">Seccions</p>
              <ul className="space-y-2">
                {sectionLinks.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block rounded-md px-3 py-2 text-sm text-[#5d544a] transition-colors hover:bg-[#ecdfd0] hover:text-[#2f2a25]"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="space-y-12">
            {menuCategories.map((category, categoryIndex) => (
              <motion.section
                id={`cat-${category.id}`}
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: categoryIndex * 0.05 }}
                className="rounded-2xl border border-[#d5c3af] bg-[#f8f2e8]/95 p-6 shadow-soft md:p-8"
              >
                <div className="mb-6 border-b border-[#ddcebd] pb-4">
                  <h2 className="font-serif text-4xl text-[#2f2a25] md:text-5xl">{category.title}</h2>
                  <p className="mt-2 max-w-2xl text-sm text-[#5f554c] md:text-base">{category.intro}</p>
                </div>

                <div className="space-y-4">
                  {category.items.map((item) => (
                    <article
                      key={item.id}
                      className="grid gap-2 border-b border-[#e4d7c8] pb-4 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <h3 className="text-lg font-medium text-[#2f2a25]">{item.name}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#5f554c]">{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.section>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="rounded-2xl border border-[#d8c7b4] bg-[#f8f2e9]/92 p-6"
            >
              <p className="mb-4 max-w-xl text-[#5b5147]">
                Vols que et recomanem el menú segons temporada o preferències?
                T&apos;ajudem a preparar una reserva a mida.
              </p>
              <a href="/#contacte" className="btn-primary inline-flex items-center gap-2">
                Reservar
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
