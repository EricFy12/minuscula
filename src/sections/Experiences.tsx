import { AnimatePresence, motion, useInView } from 'framer-motion';
import { CalendarDays, Gift, Heart, Sparkles, X, type LucideIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

type ExperienceId =
  | 'taula-compartir'
  | 'celebracions'
  | 'regalar-experiencia'
  | 'reserva-habitual';

type ExperienceOption = {
  id: ExperienceId;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  cta: string;
};

type ModalField = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'date' | 'time' | 'number' | 'textarea' | 'select';
  placeholder?: string;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  fullWidth?: boolean;
};

type ModalConfig = {
  title: string;
  description: string;
  cta: string;
  fields: ModalField[];
};

const experiences: ExperienceOption[] = [
  {
    id: 'taula-compartir',
    title: 'Taula per compartir',
    description: 'Converses llargues, plats per compartir i un ritme tranquil.',
    image: '/images/cena-romantica.jpg',
    icon: Heart,
    cta: 'Reservar',
  },
  {
    id: 'celebracions',
    title: 'Celebracions properes',
    description: 'Aniversaris, trobades i moments especials en un ambient càlid.',
    image: '/images/celebraciones.jpg',
    icon: Sparkles,
    cta: 'Organitzar',
  },
  {
    id: 'regalar-experiencia',
    title: 'Regalar una experiència',
    description: 'Un detall especial per sorprendre amb cuina creativa i ambient acollidor.',
    image: '/images/menu-regalo.jpg',
    icon: Gift,
    cta: 'Regalar',
  },
  {
    id: 'reserva-habitual',
    title: 'Reserva habitual',
    description: 'La manera més ràpida de reservar taula per al teu proper àpat.',
    image: '/images/restaurante-interior.jpg',
    icon: CalendarDays,
    cta: 'Reservar',
  },
];

const modalConfigs: Record<ExperienceId, ModalConfig> = {
  'taula-compartir': {
    title: 'Taula per compartir',
    description:
      "Explica'ns el context de la taula i et proposem una reserva còmoda, flexible i alineada amb el vostre ritme.",
    cta: 'Enviar reserva',
    fields: [
      { name: 'nom', label: 'Nom', type: 'text', required: true },
      {
        name: 'contacte',
        label: 'Telèfon o email',
        type: 'text',
        placeholder: 'Només necessitem una via de contacte',
        required: true,
      },
      { name: 'data', label: 'Data', type: 'date', required: true },
      { name: 'hora', label: 'Hora', type: 'time', required: true },
      {
        name: 'persones',
        label: 'Persones',
        type: 'number',
        placeholder: '2',
        required: true,
      },
      {
        name: 'notes',
        label: 'Preferències o notes',
        type: 'textarea',
        placeholder: 'Algun detall que vulgueu compartir',
        fullWidth: true,
      },
    ],
  },
  celebracions: {
    title: 'Celebracions properes',
    description:
      'Preparem aniversaris, trobades i celebracions amb una proposta càlida i ben cuidada per cada grup.',
    cta: 'Enviar proposta',
    fields: [
      { name: 'nom', label: 'Nom', type: 'text', required: true },
      {
        name: 'contacte',
        label: 'Telèfon o email',
        type: 'text',
        required: true,
      },
      {
        name: 'tipusCelebracio',
        label: 'Tipus de celebració',
        type: 'select',
        required: true,
        options: [
          { value: 'aniversari', label: 'Aniversari' },
          { value: 'trobada', label: "Trobada familiar o d'amics" },
          { value: 'empresa', label: "Àpat d'empresa" },
          { value: 'altre', label: 'Altres' },
        ],
        fullWidth: true,
      },
      { name: 'dataAproximada', label: 'Data aproximada', type: 'date' },
      {
        name: 'persones',
        label: 'Nombre de persones',
        type: 'number',
        required: true,
      },
      {
        name: 'comentaris',
        label: 'Comentaris',
        type: 'textarea',
        placeholder: "Explica'ns què teniu en ment",
        fullWidth: true,
      },
    ],
  },
  'regalar-experiencia': {
    title: 'Regalar una experiència',
    description:
      'Prepara un regal gastronòmic personalitzat per sorprendre amb una experiència íntima i especial.',
    cta: 'Preparar regal',
    fields: [
      { name: 'nom', label: 'Nom', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      {
        name: 'destinatari',
        label: 'Nom del destinatari',
        type: 'text',
        required: true,
      },
      {
        name: 'tipusRegal',
        label: 'Tipus de regal',
        type: 'select',
        required: true,
        options: [
          { value: 'menu-degustacio', label: 'Menú degustació' },
          { value: 'import-lliure', label: 'Import lliure' },
          { value: 'experiencia-vins', label: 'Experiència amb vins' },
        ],
        fullWidth: true,
      },
      {
        name: 'missatge',
        label: 'Missatge',
        type: 'textarea',
        placeholder: 'Missatge personal per incloure al regal',
        fullWidth: true,
      },
      {
        name: 'comentaris',
        label: 'Comentaris',
        type: 'textarea',
        placeholder: 'Detalls addicionals',
        fullWidth: true,
      },
    ],
  },
  'reserva-habitual': {
    title: 'Reserva habitual',
    description:
      'La manera directa de confirmar taula per al teu proper àpat, amb espai per indicar preferències.',
    cta: 'Confirmar reserva',
    fields: [
      { name: 'nom', label: 'Nom', type: 'text', required: true },
      {
        name: 'contacte',
        label: 'Telèfon o email',
        type: 'text',
        required: true,
      },
      { name: 'data', label: 'Data', type: 'date', required: true },
      { name: 'hora', label: 'Hora', type: 'time', required: true },
      { name: 'persones', label: 'Persones', type: 'number', required: true },
      {
        name: 'espai',
        label: 'Interior o terrassa',
        type: 'select',
        required: true,
        options: [
          { value: 'interior', label: 'Interior' },
          { value: 'terrassa', label: 'Terrassa' },
          { value: 'indiferent', label: 'Indiferent' },
        ],
      },
      {
        name: 'observacions',
        label: 'Al·lèrgies o observacions',
        type: 'textarea',
        placeholder: 'Qualsevol detall important per la reserva',
        fullWidth: true,
      },
    ],
  },
};

function ExperienceCard({
  experience,
  index,
  onOpen,
}: {
  experience: ExperienceOption;
  index: number;
  onOpen: (id: ExperienceId) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.68, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onOpen(experience.id)}
        className="interactive-card relative h-[430px] w-full overflow-hidden rounded-2xl border border-[rgba(214,174,132,0.24)] text-left shadow-[0_20px_40px_rgba(24,18,14,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A69]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e6dacd]"
      >
        <motion.img
          src={experience.image}
          alt={experience.title}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.78, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0908]/58 via-[#120b0a]/22 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#120b0a]/95 via-[#120b0a]/76 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(227,183,143,0.2),transparent_42%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 md:p-7">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(214,174,132,0.34)] bg-[#f4e8d8]/96 shadow-[0_8px_16px_rgba(8,5,4,0.24)]">
            <experience.icon className="h-5 w-5 text-[#9f5f44]" />
          </div>

          <h3 className="font-serif text-[1.9rem] leading-[0.98] text-[#fff7ef] drop-shadow-[0_3px_12px_rgba(0,0,0,0.42)]">
            {experience.title}
          </h3>
          <p className="mt-2 max-w-[34ch] text-[0.92rem] leading-[1.45] text-[#f4e8dc]/96 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
            {experience.description}
          </p>

          <span className="mt-4 inline-flex self-start rounded-full border border-[rgba(214,174,132,0.54)] bg-[#fff2e3] px-5 py-2 text-[0.69rem] font-semibold uppercase tracking-[0.12em] text-[#2c2521] shadow-[0_10px_22px_rgba(13,10,8,0.24)] transition-all duration-400 group-hover:bg-[#fff7ec]">
            {experience.cta}
          </span>
        </div>
      </button>
    </motion.article>
  );
}

function ExperienceModal({
  activeId,
  onClose,
}: {
  activeId: ExperienceId | null;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const config = activeId ? modalConfigs[activeId] : null;

  useEffect(() => {
    if (!config) return;
    const initial = config.fields.reduce<Record<string, string>>((acc, field) => {
      acc[field.name] = '';
      return acc;
    }, {});
    setFormData(initial);
    setSent(false);
  }, [config]);

  if (!activeId || !config) return null;

  const handleFieldChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    // Punt de connexió backend: enviar formData i activeId.
    console.info('Form pending integration', { activeId, formData });
  };

  const inputClassName =
    'w-full rounded-xl border border-[rgba(214,174,132,0.24)] bg-[rgba(35,23,20,0.72)] px-3 py-2.5 text-sm text-[#f6ece3] placeholder:text-[#c8b3a3]/70 shadow-[0_6px_16px_rgba(8,6,5,0.2)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A69]/70';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: 'easeInOut' }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(18,12,10,0.72)] px-4 py-8 backdrop-blur-[3px]"
      onMouseDown={onClose}
      role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.99 }}
        transition={{ duration: 0.34, ease: 'easeInOut' }}
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-title"
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[rgba(214,174,132,0.24)] bg-[linear-gradient(165deg,rgba(49,30,26,0.96)_0%,rgba(27,18,16,0.96)_100%)] p-6 text-[#f6ece3] shadow-[0_30px_64px_rgba(6,4,4,0.52)] md:p-7"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(214,174,132,0.18),transparent_40%)]" />

        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(214,174,132,0.24)] bg-[rgba(44,29,25,0.72)] text-[#f2e6d8] transition-colors hover:bg-[rgba(55,36,31,0.88)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A69]/80"
          aria-label="Tancar modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative z-10 max-h-[82vh] overflow-y-auto pr-1">
          <p className="text-xs uppercase tracking-[0.24em] text-[#D6AE84]">Moments especials</p>
          <h3 id="experience-modal-title" className="mt-2 font-serif text-4xl leading-[0.95] md:text-5xl">
            {config.title}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#d7c4b6]/92 md:text-base">
            {config.description}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
            {config.fields.map((field) => {
              const wrapperClass = field.fullWidth ? 'md:col-span-2' : '';

              return (
                <label key={field.name} className={`block ${wrapperClass}`}>
                  <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-[#d6ae84]/94">
                    {field.label}
                  </span>

                  {field.type === 'textarea' && (
                    <textarea
                      value={formData[field.name] ?? ''}
                      onChange={(event) => handleFieldChange(field.name, event.target.value)}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={4}
                      className={inputClassName}
                    />
                  )}

                  {field.type === 'select' && (
                    <select
                      value={formData[field.name] ?? ''}
                      onChange={(event) => handleFieldChange(field.name, event.target.value)}
                      required={field.required}
                      className={inputClassName}
                    >
                      <option value="">Selecciona una opció</option>
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  )}

                  {field.type !== 'textarea' && field.type !== 'select' && (
                    <input
                      type={field.type}
                      value={formData[field.name] ?? ''}
                      onChange={(event) => handleFieldChange(field.name, event.target.value)}
                      placeholder={field.placeholder}
                      required={field.required}
                      min={field.type === 'number' ? 1 : undefined}
                      className={inputClassName}
                    />
                  )}
                </label>
              );
            })}

            <div className="md:col-span-2 mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#cdb7a6]/85">
                Sense backend encara: la base del formulari ja queda preparada per connectar enviaments.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full border border-[rgba(214,174,132,0.46)] bg-[linear-gradient(135deg,#B87353_0%,#A46347_100%)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#fff5ea] shadow-[0_12px_24px_rgba(100,55,38,0.33)] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,#C98A69_0%,#AF6E51_100%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0BC97]/85"
              >
                {config.cta}
              </button>
            </div>

            {sent && (
              <p className="md:col-span-2 text-sm text-[#f1dbc6]">
                Dades preparades. Quan connectem backend, aquesta petició es podrà enviar directament.
              </p>
            )}
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Experiences() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeExperienceId, setActiveExperienceId] = useState<ExperienceId | null>(null);

  useEffect(() => {
    if (!activeExperienceId) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveExperienceId(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeExperienceId]);

  const activeExperience = useMemo(
    () => experiences.find((experience) => experience.id === activeExperienceId) ?? null,
    [activeExperienceId],
  );

  return (
    <>
      <section
        id="experiencies"
        className="relative section-padding bg-[linear-gradient(180deg,var(--canvas-soft)_0%,var(--canvas-warm)_100%)]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_24%,rgba(184,115,83,0.1),transparent_42%),radial-gradient(circle_at_88%_80%,rgba(122,132,109,0.1),transparent_34%)]" />
        <div className="container-custom relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-16 text-center"
          >
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-terracotta">Moments</p>
            <h2 className="mb-4 font-serif text-4xl text-ink-soft md:text-6xl">
              Moments especials
            </h2>
            <p className="mx-auto max-w-xl text-ink-muted">
              Celebracions, trobades i regals gastronòmics en una experiència directa,
              elegant i sense sortir de la pàgina.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                index={index}
                onOpen={setActiveExperienceId}
              />
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeExperience && (
          <ExperienceModal
            activeId={activeExperience.id}
            onClose={() => setActiveExperienceId(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
