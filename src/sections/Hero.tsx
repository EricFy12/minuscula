import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

export default function Hero({
  onOpenReservation,
}: {
  onOpenReservation?: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="section-hero-dark relative min-h-[100svh]"
      aria-label="Benvinguda a La Minúscula"
    >
      <motion.div
        initial={{ scale: 1.06, opacity: 0.92 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        style={{
          y: shouldReduceMotion ? 0 : imageY,
          scale: shouldReduceMotion ? 1 : imageScale,
        }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-cozy-wallpaper.jpeg"
          alt="Interior càlid i acollidor de La Minúscula"
          className="h-full w-full object-cover object-[62%_center] md:object-center"
          loading="eager"
        />
      </motion.div>

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 12, -8, 0], y: [0, -8, 6, 0], opacity: [0.3, 0.42, 0.34, 0.3] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-14 top-14 h-72 w-72 rounded-full bg-[#ce8f6b]/24 blur-3xl"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#160f0e]/90 via-[#1f1512]/74 via-[44%] to-[#160f0e]/22" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_40%,rgba(209,152,112,0.24),transparent_54%),radial-gradient(circle_at_86%_14%,rgba(255,217,181,0.1),transparent_36%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120d0b]/78 via-[#120d0b]/12 to-[#120d0b]/34" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_220px_rgba(0,0,0,0.34)]" />
      <div className="pointer-events-none absolute left-0 top-0 h-full w-full md:w-[56%] bg-gradient-to-r from-[#140f0d]/46 via-[#140f0d]/12 to-transparent backdrop-blur-[1.4px]" />

      <div className="container-custom relative z-20 flex min-h-[100svh] items-center">
        <div className="max-w-2xl pb-16 pt-32 md:pt-36">
          <div className="surface-panel-dark max-w-[720px] rounded-2xl px-6 py-7 md:px-8 md:py-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-[11px] uppercase tracking-[0.3em] text-[#efc8a5]"
            >
              L&apos;Estartit · cuina creativa de proximitat
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="font-serif text-6xl leading-[0.86] text-[#fff8ef] sm:text-7xl md:text-8xl lg:text-[7.1rem]"
            >
              La Minúscula
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.14 }}
              className="mt-4 font-serif text-3xl leading-tight text-[#f4e2d0] md:text-4xl"
            >
              Cuina actual per compartir, gaudir i quedar-s&apos;hi
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#edd9c5]/92 md:text-lg"
            >
              Plats cuidats, producte local i una atmosfera càlida pensada per
              viure el moment sense presses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <button
                type="button"
                onClick={onOpenReservation}
                className="btn-primary shadow-[0_14px_30px_rgba(110,59,41,0.34)]"
              >
                Reservar
              </button>
              <a
                href="/carta"
                className="btn-secondary border-[#f0dcc2]/40 bg-[#2a1f1b]/52 text-[#fff4e5] hover:bg-[#342722]"
              >
                Veure carta
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
