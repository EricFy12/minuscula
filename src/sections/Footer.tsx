import { motion } from 'framer-motion';
import { Instagram, Facebook } from 'lucide-react';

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
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Facebook', icon: Facebook, href: '#' },
];

export default function Footer() {
  return (
    <footer className="section-footer-light border-t border-[var(--footer-border)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(184,115,83,0.12),transparent_45%)]" />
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
              <span className="font-serif text-3xl text-[var(--ink-dark)]">La Minúscula</span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--footer-text-muted)]">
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
            <h3 className="mb-4 font-medium text-[var(--ink-dark)]">Navegació</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--footer-text-muted)] transition-colors duration-300 hover:text-[var(--terracotta-main)]"
                  >
                    {link.name}
                  </a>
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
            <h3 className="mb-4 font-medium text-[var(--ink-dark)]">Segueix-nos</h3>
            <div className="mb-4 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--footer-border)] bg-[var(--footer-surface)] transition-colors duration-300 hover:border-[var(--terracotta-main)] hover:bg-[#f7efe6]"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5 text-[var(--ink-dark)] transition-colors group-hover:text-[var(--terracotta-main)]" />
                </a>
              ))}
            </div>
            <p className="text-sm text-[var(--footer-text-muted)]">[PENDENT] @la.miniscula</p>
            <p className="text-sm text-[var(--footer-text-muted)]">[PENDENT] reserves@la-miniscula.cat</p>
            <p className="text-sm text-[var(--footer-text-muted)]">[PENDENT] +34 XXX XX XX XX</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 border-t border-[var(--footer-border)] pt-8"
        >
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-[var(--footer-text-muted)]">
              © {new Date().getFullYear()} La Minúscula. Tots els drets reservats.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-[var(--footer-text-muted)] transition-colors hover:text-[var(--terracotta-main)]">
                Política de privacitat
              </a>
              <a href="#" className="text-sm text-[var(--footer-text-muted)] transition-colors hover:text-[var(--terracotta-main)]">
                Avís legal
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
