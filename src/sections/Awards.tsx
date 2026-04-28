import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, HandHeart, UtensilsCrossed, House } from 'lucide-react';

const highlights = [
  {
    icon: UtensilsCrossed,
    title: 'Carta viva',
    subtitle: 'Plats que canvien amb la temporada',
  },
  {
    icon: Leaf,
    title: 'Producte proper',
    subtitle: 'Ingredients triats amb criteri i respecte',
  },
  {
    icon: HandHeart,
    title: 'Servei proper',
    subtitle: 'Atenció acollidora i sense formalismes',
  },
  {
    icon: House,
    title: 'Espai càlid',
    subtitle: 'Ambient tranquil per gaudir sense presses',
  },
];

export default function Awards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative border-y border-[#d8c9b7] bg-[linear-gradient(180deg,#f4ede2_0%,#f1e8db_100%)] py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,95,68,0.12),transparent_55%)]" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-[#9f5f44]">Concepte</p>
          <h2 className="font-serif text-4xl text-[#2f2a25] md:text-5xl">
            Cuina creativa amb una mirada propera
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-3 rounded-full bg-[#ebdece] p-3 transition-colors duration-300">
                <item.icon className="h-6 w-6 text-[#9f5f44]" />
              </div>
              <h3 className="mb-1 font-serif text-xl text-[#2f2a25]">{item.title}</h3>
              <p className="text-sm text-[#5f564d]">{item.subtitle}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
