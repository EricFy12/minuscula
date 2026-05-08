import { AnimatePresence, motion, useInView } from 'framer-motion';
import { CalendarDays, Check, Gift, Sparkles, X, type LucideIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { sendReservationRequest } from '../lib/sendReservationRequest';

export type ExperienceId =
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
  eyebrow: string;
  title: string;
  intro: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  cta: string;
  fields: ModalField[];
};

const experiences: ExperienceOption[] = [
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
    image: '/images/terrasa 1.png',
    icon: CalendarDays,
    cta: 'Reservar',
  },
];

const modalConfigs: Record<ExperienceId, ModalConfig> = {
  celebracions: {
    eyebrow: 'EXPERIÈNCIA LA MINÚSCULA',
    title: 'Celebracions properes',
    intro:
      'Celebra moments importants amb una proposta gastronòmica cuidada, propera i adaptada al ritme de la teva taula.',
    benefits: [
      'Proposta adaptada al moment',
      'Cuina creativa per compartir',
      'Atenció propera i cuidada',
    ],
    image: '/images/celebraciones.jpg',
    imageAlt: 'Celebració gastronòmica a La Minúscula',
    cta: 'Organitzar celebració',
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
    eyebrow: 'EXPERIÈNCIA LA MINÚSCULA',
    title: 'Regalar una experiència',
    intro:
      'Regala una experiència gastronòmica pensada per sorprendre, compartir i recordar.',
    benefits: [
      'Detall personalitzat amb essència de la casa',
      'Experiència gastronòmica amb ritme elegant',
      'Assessorament per definir el regal ideal',
    ],
    image: '/images/copa-vino.jpg',
    imageAlt: 'Detall de copa de vi en ambient elegant',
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
    eyebrow: 'EXPERIÈNCIA LA MINÚSCULA',
    title: 'Reserva habitual',
    intro:
      'Reserva la teva taula i deixa que ens encarreguem del ritme, els plats i els petits detalls.',
    benefits: [
      'Reserva ràpida i clara',
      'Espai i preferències adaptades',
      'Servei atent des del primer moment',
    ],
    image: '/images/terrasa 1.png',
    imageAlt: 'Sala principal de La Minúscula',
    cta: 'Reservar taula',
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

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#120b0a]/95 via-[#120b0a]/76 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(227,183,143,0.2),transparent_42%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 md:p-7">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(214,174,132,0.34)] bg-[#f4e8d8]/96 shadow-[0_8px_16px_rgba(8,5,4,0.24)]">
            <experience.icon className="h-5 w-5 text-[#9f5f44]" />
          </div>

          <h3 className="font-serif text-[1.9rem] leading-[0.98] text-[#fff7ef] drop-shadow-[0_4px_14px_rgba(0,0,0,0.56)]">
            {experience.title}
          </h3>
          <p className="mt-2 max-w-[34ch] text-[0.92rem] leading-[1.45] text-[#FFF4E6]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.52)] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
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

export function ExperienceModal({
  activeId,
  onClose,
}: {
  activeId: ExperienceId | null;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formErrorMessage, setFormErrorMessage] = useState<string | null>(null);

  const config = activeId ? modalConfigs[activeId] : null;

  useEffect(() => {
    if (!config) return;
    const initial = config.fields.reduce<Record<string, string>>((acc, field) => {
      acc[field.name] = '';
      return acc;
    }, {});
    setFormData(initial);
    setSubmitStatus('idle');
    setFormErrorMessage(null);
  }, [config]);

  if (!activeId || !config) return null;

  const handleFieldChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus === 'error') {
      setSubmitStatus('idle');
    }
    if (formErrorMessage) {
      setFormErrorMessage(null);
    }
  };

  const getFieldValue = (name: string) => (formData[name] ?? '').trim();

  const validateRequiredFields = () => {
    const requiredFields = config.fields.filter((field) => field.required);
    for (const field of requiredFields) {
      if (!getFieldValue(field.name)) {
        return `Falta completar el camp obligatori: ${field.label}.`;
      }
    }
    return null;
  };

  const resetForm = () => {
    const initial = config.fields.reduce<Record<string, string>>((acc, field) => {
      acc[field.name] = '';
      return acc;
    }, {});
    setFormData(initial);
    setSubmitStatus('idle');
    setFormErrorMessage(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateRequiredFields();
    if (validationError) {
      setFormErrorMessage(validationError);
      setSubmitStatus('error');
      return;
    }

    const payload = {
      tipoExperiencia: activeId,
      nombre: getFieldValue('nom'),
      telefonoEmail: getFieldValue('contacte') || getFieldValue('email'),
      fecha: getFieldValue('data') || getFieldValue('dataAproximada'),
      hora: getFieldValue('hora'),
      personas: getFieldValue('persones'),
      interiorTerraza: getFieldValue('espai'),
      tipoCelebracion: getFieldValue('tipusCelebracio'),
      mensaje: [getFieldValue('comentaris'), getFieldValue('missatge')].filter(Boolean).join(' | '),
      alergiasObservaciones: getFieldValue('observacions'),
      origenPagina: window.location.pathname,
      fechaEnvio: new Date().toISOString(),
    };

    try {
      setSubmitStatus('loading');
      setFormErrorMessage(null);
      await sendReservationRequest(payload);
      resetForm();
      setSubmitStatus('success');
    } catch (error) {
      const errorMessage =
        error instanceof Error && error.message === 'FORMSPREE_ENDPOINT_MISSING'
          ? 'El formulari encara no està configurat per enviar reserves.'
          : 'Si us plau, torna-ho a provar o contacta’ns directament.';

      setFormErrorMessage(errorMessage);
      setSubmitStatus('error');
    }
  };

  const inputClassName =
    'w-full rounded-xl border border-[rgba(201,138,105,0.36)] bg-[rgba(255,245,232,0.08)] px-3.5 py-2.5 text-sm text-[#fff4e8] placeholder:text-[#e2c8b2]/76 shadow-[0_6px_16px_rgba(8,6,5,0.22)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6ae84]/85 focus-visible:border-[rgba(214,174,132,0.62)]';
  const selectClassName =
    'w-full rounded-xl border border-[#B8795B] bg-[#F7EFE3] px-3.5 py-2.5 text-sm text-[#2A120E] shadow-[0_6px_16px_rgba(8,6,5,0.18)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8795B]/70 focus-visible:border-[#B8795B]';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(15,9,8,0.76)] px-4 py-6 backdrop-blur-[4px]"
      onMouseDown={handleClose}
      role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-title"
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[rgba(201,138,105,0.38)] bg-[linear-gradient(160deg,rgba(43,26,22,0.98)_0%,rgba(24,16,14,0.98)_100%)] text-[#f6ece3] shadow-[0_34px_68px_rgba(5,3,3,0.56)]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(214,174,132,0.2),transparent_42%)]" />

        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(214,174,132,0.36)] bg-[rgba(44,29,25,0.84)] text-[#f2e6d8] transition-colors hover:bg-[rgba(55,36,31,0.94)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A69]/80"
          aria-label="Tancar modal"
        >
          <X className="h-[18px] w-[18px]" />
        </button>

        <div className="relative z-10 max-h-[90vh] overflow-hidden">
          <div className="grid md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <div className="relative h-[240px] overflow-hidden sm:h-[280px] md:h-auto md:min-h-[420px]">
              <img
                src={config.image}
                alt={config.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/20 to-transparent" />
            </div>

            <div className="max-h-[calc(90vh-240px)] overflow-y-auto p-5 sm:max-h-[calc(90vh-280px)] sm:p-6 md:max-h-[90vh] md:overflow-y-auto md:p-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#e2bd97]">{config.eyebrow}</p>
              <h3 id="experience-modal-title" className="mt-2 font-serif text-[2.1rem] leading-[0.95] text-[#fff3e8] md:text-5xl">
                {config.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#e7d3c1]/95 md:text-base">
                {config.intro}
              </p>

              <ul className="mt-4 space-y-2.5">
                {config.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#f2e1d2]/95">
                    <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6ae84]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-xs leading-relaxed text-[#d8c0aa]/88">
                Explica&apos;ns què tens en ment i et respondrem per concretar els detalls.
              </p>

              {submitStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 rounded-2xl border border-[rgba(214,174,132,0.32)] bg-[rgba(63,38,32,0.52)] p-6 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.35 }}
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(214,174,132,0.6)] bg-[rgba(184,115,83,0.28)]"
                  >
                    <Check className="h-8 w-8 text-[#fff4e8]" />
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mt-4 font-serif text-3xl text-[#fff3e8]"
                  >
                    Sol·licitud enviada
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16 }}
                    className="mt-2 text-sm text-[#f2dfce]/92"
                  >
                    Hem rebut la teva reserva. Et confirmarem els detalls ben aviat.
                  </motion.p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-5 inline-flex items-center justify-center rounded-full border border-[rgba(214,174,132,0.5)] bg-[linear-gradient(135deg,#B87353_0%,#A46347_100%)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#fff5ea] shadow-[0_12px_24px_rgba(100,55,38,0.33)] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,#C98A69_0%,#AF6E51_100%)]"
                  >
                    Tancar
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 grid gap-4 md:grid-cols-2">
                  {config.fields.map((field) => {
                    const wrapperClass = field.fullWidth ? 'md:col-span-2' : '';

                    return (
                      <label key={field.name} className={`block ${wrapperClass}`}>
                        <span className="mb-2 block text-[11px] uppercase tracking-[0.13em] text-[#e2bd97]">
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
                            className={selectClassName}
                          >
                            <option value="" className="bg-[#F7EFE3] text-[#2A120E]">Selecciona una opció</option>
                            {field.options?.map((option) => (
                              <option key={option.value} value={option.value} className="bg-[#F7EFE3] text-[#2A120E]">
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

                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="md:col-span-2 rounded-xl border border-[rgba(201,92,92,0.38)] bg-[rgba(94,31,30,0.38)] p-3"
                    >
                      <p className="text-sm text-[#ffe3dd]">No s’ha pogut enviar</p>
                      <p className="mt-1 text-xs text-[#ffd2c8]/92">
                        {formErrorMessage ?? 'Si us plau, torna-ho a provar o contacta’ns directament.'}
                      </p>
                    </motion.div>
                  )}

                  <div className="mt-1 flex flex-col gap-3 md:col-span-2">
                    <button
                      type="submit"
                      disabled={submitStatus === 'loading'}
                      className="inline-flex items-center justify-center self-start rounded-full border border-[rgba(214,174,132,0.5)] bg-[linear-gradient(135deg,#B87353_0%,#A46347_100%)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#fff5ea] shadow-[0_12px_24px_rgba(100,55,38,0.33)] transition-all duration-300 hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,#C98A69_0%,#AF6E51_100%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0BC97]/85 disabled:cursor-not-allowed disabled:opacity-75"
                    >
                      {submitStatus === 'loading' && (
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                          className="mr-2 inline-block h-3.5 w-3.5 rounded-full border-2 border-[#fff5ea] border-t-transparent"
                        />
                      )}
                      {submitStatus === 'loading' ? 'Enviant...' : config.cta}
                    </button>
                    <p className="text-xs text-[#d8c0aa]/90">
                      També pots contactar-nos per ajustar els detalls de la reserva.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Experiences({
  onOpenExperience,
}: {
  onOpenExperience?: (id: ExperienceId) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [internalActiveExperienceId, setInternalActiveExperienceId] = useState<ExperienceId | null>(null);
  const activeExperienceId = onOpenExperience ? null : internalActiveExperienceId;

  useEffect(() => {
    if (!activeExperienceId) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInternalActiveExperienceId(null);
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

          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3">
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                index={index}
                onOpen={onOpenExperience ?? setInternalActiveExperienceId}
              />
            ))}
          </div>
        </div>
      </section>

      {!onOpenExperience && (
        <AnimatePresence>
          {activeExperience && (
            <ExperienceModal
              activeId={activeExperience.id}
              onClose={() => setInternalActiveExperienceId(null)}
            />
          )}
        </AnimatePresence>
      )}
    </>
  );
}
