import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { winePreview } from '../data/wines';

const VIDEO_SRC = '/video/wine-background.mp4';
const VIDEO_POSTER = '/images/copa-vino.jpg';

export default function WineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const introInView = useInView(introRef, { once: true, margin: '-100px' });
  const [videoFailed, setVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bottleTravel = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const bottleScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);
  const progressLine = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const showVideo = !videoFailed;

  return (
    <section
      id="seleccio-vins"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#160F0E] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <img
          src={VIDEO_POSTER}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {showVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={VIDEO_POSTER}
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-[0.88]"
            aria-hidden="true"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-[rgba(22,15,14,0.5)]" />
        <div className="absolute inset-0 bg-[linear-gradient(170deg,rgba(22,15,14,0.72)_0%,rgba(22,15,14,0.48)_45%,rgba(22,15,14,0.66)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_14%,rgba(214,174,132,0.2),transparent_40%),radial-gradient(circle_at_84%_74%,rgba(96,33,30,0.25),transparent_42%)]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="mx-auto max-w-[1240px]">
          <motion.div
            ref={introRef}
            initial={{ opacity: 0, y: 24 }}
            animate={introInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="mb-14 text-center md:mb-16"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.32em] text-[#D6AE84]">Vins</p>
            <h2 className="font-serif text-4xl leading-[0.95] text-[#F6ECE3] md:text-6xl">
              Selecció de vins
              <span className="text-[#E2C09F]"> amb mirada pròpia</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#EFE4D4]/85 md:text-lg">
              Una invitació íntima a descobrir la nostra carta: vins elegits per maridar amb calma,
              conversa i cuina de temporada.
            </p>
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-12">
            <div className="relative lg:sticky lg:top-28 lg:h-fit">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.72, ease: 'easeInOut' }}
                className="interactive-card relative overflow-hidden rounded-[30px] border border-[rgba(214,174,132,0.18)] bg-[rgba(44,23,20,0.82)] p-6 shadow-[0_24px_52px_rgba(6,4,4,0.42)] md:p-8"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_14%,rgba(214,174,132,0.24),transparent_42%),linear-gradient(180deg,rgba(44,23,20,0.25)_0%,rgba(22,15,14,0.4)_100%)]" />

                <div className="relative z-10">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#F3E6D8]">Carta de vins</p>
                  <p className="mt-2 font-serif text-3xl leading-tight text-[#F6ECE3]">
                    Una selecció pensada per elevar cada servei
                  </p>
                </div>

                <div className="relative mx-auto mt-5 flex h-[360px] w-full max-w-[280px] items-center justify-center">
                  <motion.img
                    src="/images/wine-negre-editorial.jpeg"
                    alt="Ampolla de vi destacada de La Minúscula"
                    style={{
                      y: shouldReduceMotion ? 0 : bottleTravel,
                      scale: shouldReduceMotion ? 1 : bottleScale,
                    }}
                    className="h-[320px] w-auto select-none rounded-2xl object-cover shadow-[0_24px_46px_rgba(0,0,0,0.5)]"
                    draggable={false}
                  />
                </div>

                <div className="relative z-10 mt-5 grid grid-cols-3 gap-3 text-center">
                  {[
                    { value: '20+', label: 'Referències' },
                    { value: 'Pròpia', label: 'Mirada' },
                    { value: 'Fàcil', label: 'Maridatge' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[rgba(214,174,132,0.2)] bg-[rgba(42,22,19,0.8)] p-3 shadow-[0_8px_18px_rgba(8,6,5,0.28)]"
                    >
                      <p className="font-serif text-lg text-[#F6ECE3]">{item.value}</p>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#CDB7A6]/90">{item.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="relative">
              <div className="absolute -left-5 top-0 hidden h-full w-px bg-[rgba(214,174,132,0.18)] lg:block" />
              <motion.div
                style={{ height: shouldReduceMotion ? '100%' : progressLine }}
                className="absolute -left-5 top-0 hidden w-px bg-gradient-to-b from-[#D6AE84] via-[#AB6F54] to-[#692B2D] lg:block"
              />

              <div className="space-y-5">
                {winePreview.map((wine, index) => (
                  <motion.article
                    key={wine.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -2 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.62, delay: index * 0.08, ease: 'easeInOut' }}
                    className="interactive-card group rounded-2xl border border-[#B8795B]/20 bg-[rgba(59,30,24,0.34)] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.15)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D6A98C]/30 hover:bg-[rgba(74,36,28,0.4)]"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="relative overflow-hidden rounded-xl">
                        <motion.img
                          src={wine.image}
                          alt={wine.name}
                          className="h-28 w-full object-cover sm:w-36"
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.8, ease: 'easeInOut' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#160F0E]/52 to-transparent" />
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_12%,rgba(214,174,132,0.2),transparent_52%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-[#D6A98C]">{wine.profile}</p>
                            <h3 className="mt-1.5 font-serif text-3xl text-[#FFF4E6]">{wine.name}</h3>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#F3E6D8]/80">{wine.note}</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.62, delay: 0.16, ease: 'easeInOut' }}
                className="interactive-card mt-8 rounded-xl border border-[#B8795B]/20 bg-[rgba(59,30,24,0.32)] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.15)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D6A98C]/30 hover:bg-[rgba(74,36,28,0.38)]"
              >
                <p className="text-[#F3E6D8]/80">
                  Descobreix la nostra selecció completa de vins, pensada per acompanyar cada plat i cada moment.
                </p>
                <a
                  href="/vins"
                  className="btn-secondary mt-4 inline-flex items-center gap-2 border-[rgba(214,174,132,0.34)] bg-[rgba(43,26,22,0.78)] text-[#F6ECE3] hover:bg-[rgba(50,32,27,0.88)]"
                >
                  Veure carta de vins
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
