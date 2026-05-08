import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Flame, Leaf, Users } from 'lucide-react';

const pillars = [
  {
    icon: Leaf,
    title: 'Producte de proximitat',
    text: 'Ingredients frescos i de temporada per mantenir gust, identitat i coherència.',
  },
  {
    icon: Flame,
    title: 'El nostre tipus de cuina',
    text: 'Cuina creativa contemporània amb base mediterrània, enfocada en el producte de temporada, les elaboracions cuidades i els formats de degustació per compartir.',
  },
  {
    icon: Users,
    title: 'Hospitalitat càlida',
    text: 'Servei natural, ritme tranquil i una experiència que convida a quedar-se.',
  },
];

export default function Story() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      id="espai"
      ref={sectionRef}
      className="section-space-dark"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,138,105,0.18),transparent_44%),radial-gradient(circle_at_82%_76%,rgba(214,174,132,0.1),transparent_36%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#261a15]/42 via-transparent to-[#32231d]/12" />

      <div className="container-custom relative z-10 section-padding">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.76, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#d6ae84]/20 shadow-[0_24px_48px_rgba(12,8,7,0.28)]">
              <motion.img
                src="/images/interior restaurante.jpeg"
                alt="Ambient de taula a La Minúscula"
                className="h-[108%] w-full object-cover object-top"
                style={{ y: imageY }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211714]/48 via-[#2a1d18]/16 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24, duration: 0.55 }}
              className="surface-panel-dark absolute -bottom-6 right-4 max-w-[260px] rounded-xl p-4 text-[#f6eee6]"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-terracotta">L&apos;espai</p>
              <p className="mt-2 text-sm leading-relaxed text-[#d7c4b6]/92">
                Materials càlids, llum suau i una taula on la conversa flueix amb calma.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 34 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.76, delay: 0.12, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-terracotta">Qui som</p>
            <h2 className="font-serif text-5xl leading-[0.95] text-[#f6eee6] md:text-6xl">
              Minúscula en nom, infinita en sabor.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#d7c4b6]/92">
              A La Minúscula creiem que la gastronomia es viu a través dels detalls. Som un espai culinari on la tècnica, el producte i la creativitat s’uneixen per oferir una experiència propera, cuidada i sorprenent.
            </p>

            <div className="mt-8 space-y-4 text-[#d7c4b6]/88">
              <p>
                La nostra proposta es basa en una cuina pensada per compartir, on cada plat està dissenyat per despertar la curiositat i el gaudi en cada mos. Apostem per l’equilibri entre sabor, estètica i emoció, creant una experiència gastronòmica que va més enllà del convencional.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {pillars.map((pillar, index) => (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.48, delay: 0.24 + index * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="interactive-card group relative overflow-hidden rounded-xl border border-[#d6ae84]/18 bg-[#3a2922]/72 p-4 shadow-[0_14px_30px_rgba(10,7,6,0.22)]"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(201,138,105,0.16),transparent_52%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-transparent transition-all duration-500 group-hover:ring-[#c98a69]/38 group-hover:shadow-[0_20px_34px_rgba(10,7,6,0.3)]" />
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#c98a69]/16">
                    <pillar.icon className="h-4 w-4 text-terracotta" />
                  </div>
                  <h3 className="font-serif text-xl text-[#f6eee6]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#d7c4b6]/90">{pillar.text}</p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
