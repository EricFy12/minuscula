import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Clock, Phone, Mail, CalendarCheck } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adreça',
    content: '[PENDENT] Carrer i número, 17258 L\'Estartit (Girona)',
  },
  {
    icon: Clock,
    title: 'Horaris',
    content: '[PENDENT] Dimecres - Diumenge: 13:00 - 15:30 / 19:30 - 22:30',
    subContent: '[PENDENT] Dilluns i dimarts: tancat',
  },
  {
    icon: Phone,
    title: 'Telèfon',
    content: '[PENDENT] +34 XXX XX XX XX',
  },
  {
    icon: Mail,
    title: 'Email',
    content: '[PENDENT] reserves@la-miniscula.cat',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="contacte"
      className="relative section-padding bg-[linear-gradient(180deg,var(--canvas-warm)_0%,#e3d5c5_100%)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(184,115,83,0.12),transparent_42%),radial-gradient(circle_at_90%_80%,rgba(122,132,109,0.1),transparent_38%)]" />
      <div className="container-custom relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75 }}
          >
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-terracotta">
              Adreça · contacte · reserva
            </p>
            <h2 className="mb-8 font-serif text-4xl text-ink-soft md:text-6xl">
              T&apos;esperem a
              <span className="text-terracotta"> La Minúscula</span>
            </h2>
            <p className="mb-8 max-w-xl text-ink-muted">
              Contacta amb nosaltres i t&apos;ajudem a reservar de manera ràpida,
              clara i personalitzada.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
                  className="surface-panel flex items-start gap-4 rounded-xl p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eadbca]/95">
                    <item.icon className="h-5 w-5 text-terracotta" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-ink-soft">{item.title}</h3>
                    <p className="text-sm text-ink-muted">{item.content}</p>
                    {item.subContent && (
                      <p className="text-sm text-ink-muted">{item.subContent}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <a href="tel:+34000000000" className="btn-primary inline-flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Trucar per reservar
              </a>
              <a href="mailto:reserves@la-miniscula.cat" className="btn-secondary inline-flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Escriure email
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#d0bea8] shadow-soft">
              <img
                src="/images/restaurante-interior.jpg"
                alt="Interior càlid de La Minúscula"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f1a16]/45 to-transparent" />
            </div>

            <div className="surface-panel mt-5 rounded-xl p-5 text-ink-soft">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#efe0cd]/90">
                  <CalendarCheck className="h-4 w-4 text-terracotta" />
                </div>
                <div>
                  <p className="font-medium">Reserva recomanada</p>
                  <p className="text-sm text-ink-muted">
                    [PENDENT] Indica si prefereixes interior, terrassa o necessites
                    adaptar al·lèrgies i intoleràncies.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
