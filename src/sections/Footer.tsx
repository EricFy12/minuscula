import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const footerLinks = [
  { name: 'Inici', href: '/' },
  { name: 'Carta', href: '/carta' },
  { name: 'Vins', href: '/vins' },
  { name: 'Experiències', href: '/#experiencies' },
  { name: 'Espai', href: '/#espai' },
  { name: 'Contacte', href: '/#contacte' },
  { name: 'Reservar', href: '/#contacte' },
];

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/laminuscula_restaurant' },
];

export default function Footer({
  onOpenReservation,
  variant = 'light',
}: {
  onOpenReservation?: () => void;
  variant?: 'light' | 'dark';
}) {
  const isDark = variant === 'dark';

  return (
    <footer className={isDark ? 'relative overflow-hidden border-t border-[#B8795B]/15 bg-[linear-gradient(180deg,#301510_0%,#2A120E_100%)]' : 'section-footer-light border-t border-[var(--footer-border)]'}>
      <div className={isDark ? 'pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(214,169,140,0.14),transparent_46%)]' : 'pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(184,115,83,0.12),transparent_45%)]'} />
      <div className="container-custom relative z-10 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a href="/" className="mb-4 inline-flex items-center gap-3">
              <img
                src="/images/logo-la-miniscula.png"
                alt="Logotip La Minúscula"
                className="h-10 w-10 object-contain"
              />
              <span className={isDark ? 'font-serif text-3xl text-[#F6ECE3]' : 'font-serif text-3xl text-[var(--ink-dark)]'}>La Minúscula</span>
            </a>
            <p className={isDark ? 'max-w-sm text-sm leading-relaxed text-[#E9D8C7]/80' : 'max-w-sm text-sm leading-relaxed text-[var(--footer-text-muted)]'}>
              Restaurant de cuina de fusió a L&apos;Estartit. Producte local,
              creativitat i una experiència càlida per gaudir sense formalismes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className={isDark ? 'mb-4 font-medium text-[#F6ECE3]' : 'mb-4 font-medium text-[var(--ink-dark)]'}>Navegació</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  {link.name === 'Reservar' ? (
                    <button
                      type="button"
                      onClick={onOpenReservation}
                      className={isDark ? 'text-sm text-[#F2E6D8] transition-colors duration-300 hover:text-[#D6A98C]' : 'text-sm text-[var(--footer-text-muted)] transition-colors duration-300 hover:text-[var(--terracotta-main)]'}
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className={isDark ? 'text-sm text-[#F2E6D8] transition-colors duration-300 hover:text-[#D6A98C]' : 'text-sm text-[var(--footer-text-muted)] transition-colors duration-300 hover:text-[var(--terracotta-main)]'}
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className={isDark ? 'mb-4 font-medium text-[#F6ECE3]' : 'mb-4 font-medium text-[var(--ink-dark)]'}>Segueix-nos</h3>
            <div className="mb-4 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className={isDark ? 'group flex h-10 w-10 items-center justify-center rounded-full border border-[#B8795B]/40 bg-[rgba(58,29,23,0.34)] transition-colors duration-300 hover:border-[#D6A98C] hover:bg-[rgba(72,36,29,0.46)]' : 'group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--footer-border)] bg-[var(--footer-surface)] transition-colors duration-300 hover:border-[var(--terracotta-main)] hover:bg-[#f7efe6]'}
                  aria-label={social.name}
                >
                  <social.icon className={isDark ? 'h-5 w-5 text-[#F2E6D8] transition-colors group-hover:text-[#D6A98C]' : 'h-5 w-5 text-[var(--ink-dark)] transition-colors group-hover:text-[var(--terracotta-main)]'} />
                </a>
              ))}
            </div>
            <p className={isDark ? 'text-sm text-[#F3E6D8]/90' : 'text-sm text-[var(--footer-text-muted)]'}>@laminuscula_restaurant</p>
            <p className={isDark ? 'text-sm text-[#F3E6D8]/90' : 'text-sm text-[var(--footer-text-muted)]'}>restaurantlaminuscula@gmail.com</p>
            <p className={isDark ? 'text-sm text-[#F3E6D8]/90' : 'text-sm text-[var(--footer-text-muted)]'}>+34 123 45 67 89</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={isDark ? 'mt-16 border-t border-[#B8795B]/15 pt-8' : 'mt-16 border-t border-[var(--footer-border)] pt-8'}
        >
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className={isDark ? 'text-sm text-[#E0CCB8]/70' : 'text-sm text-[var(--footer-text-muted)]'}>
              © {new Date().getFullYear()} La Minúscula. Tots els drets reservats.
            </p>
            <div className="flex gap-6">
              <a href="#" className={isDark ? 'text-sm text-[#E0CCB8]/70 transition-colors hover:text-[#D6A98C]' : 'text-sm text-[var(--footer-text-muted)] transition-colors hover:text-[var(--terracotta-main)]'}>
                Política de privacitat
              </a>
              <a href="#" className={isDark ? 'text-sm text-[#E0CCB8]/70 transition-colors hover:text-[#D6A98C]' : 'text-sm text-[var(--footer-text-muted)] transition-colors hover:text-[var(--terracotta-main)]'}>
                Avís legal
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
