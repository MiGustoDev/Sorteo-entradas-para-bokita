import { useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import SorteoForm from './components/SorteoForm.jsx';
import BasesModal from './components/BasesModal.jsx';
import GanadorPage from './pages/GanadorPage.jsx';
import { launchConfetti } from './utils/confetti.js';

const EASE = [0.22, 1, 0.36, 1];
const BASE_URL = import.meta.env.BASE_URL || '/';

const TIMELINE_STEPS = [
  {
    num: '1',
    title: 'PREVIA EN\nMI GUSTO',
    desc: 'La previa empieza con nosotros.',
    iconSrc: `${BASE_URL}assets/icono-1-previa.png`,
    iconAlt: 'Reloj de arena',
  },
  {
    num: '2',
    title: 'ALMUERZO\nPACK 3 + BEBIDA',
    desc: 'La mejor comida para un gran día.',
    iconSrc: `${BASE_URL}assets/icono-2-almuerzo.png`,
    iconAlt: 'Empanada y bebida',
  },
  {
    num: '3',
    title: 'REGALOS\nEXCLUSIVOS',
    desc: 'Viví el evento con un kit especial de recuerdo.',
    iconSrc: `${BASE_URL}assets/icono-3-regalos.png`,
    iconAlt: 'Cajas de regalo',
  },
  {
    num: '4',
    title: 'ENTREGA\nDE ENTRADAS',
    desc: (
      <>
        1 entrada con acceso a <strong>Platea Media.</strong>
      </>
    ),
    iconSrc: `${BASE_URL}assets/icono-4-entradas.png`,
    iconAlt: 'Entradas',
  },
];

export default function App() {
  const normalizedPath =
    typeof window !== 'undefined'
      ? window.location.pathname.replace(/\/+$/, '').toLowerCase()
      : '';
  const isGanadorRoute =
    normalizedPath === '/ganador' || normalizedPath === '/ladespedida/ganador';

  const [modalOpen, setModalOpen] = useState(false);
  const [basesAcceptSignal, setBasesAcceptSignal] = useState(0);
  const confettiRef = useRef(null);
  const formSectionRef = useRef(null);

  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const heroParallaxY = useTransform(scrollY, [0, 600], [0, 36]);

  if (isGanadorRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <GanadorPage />
      </MotionConfig>
    );
  }

  function handleAcceptModal() {
    setBasesAcceptSignal((n) => n + 1);
    setModalOpen(false);
  }

  function scrollToForm() {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const firstInput = formSectionRef.current?.querySelector('input');
    if (firstInput) {
      setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Header */}
      <motion.header
        className="site-header"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="ref-container header-inner">
          <a href="#" className="brand" aria-label="Mi Gusto">
            <img
              src={`${BASE_URL}assets/logo-mi-gusto-negro.webp`}
              alt="Mi Gusto"
              className="brand-logo"
              decoding="async"
            />
          </a>
        </div>
        <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      </motion.header>

      <main className="landing-shell">
        {/* =========================================
            SECCIÓN 1: IMAGEN HERO + BOTÓN ENCIMA
            ========================================= */}
        <section className="hero-banner">
          <picture className="hero-banner-picture">
            <source
              media="(max-width: 960px)"
              srcSet={`${BASE_URL}assets/IMAGEN%20PRINCIPAL%20MOBILE.jpg.jpeg`}
            />
            <motion.img
              src={`${BASE_URL}assets/IMAGEN%20PRINCIPAL.jpg.jpg`}
              alt="Día del sorteo: Viernes 17hs - Viví una experiencia MG Lover. Te llevamos a la despedida de una leyenda."
              className="hero-banner-img"
              fetchPriority="high"
              decoding="async"
              style={{ y: heroParallaxY }}
              initial={{ scale: 1.06, opacity: 0.9 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: EASE }}
            />
          </picture>

          <motion.button
            type="button"
            className="hero-banner-cta"
            onClick={scrollToForm}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: EASE }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Quiero participar"
          >
            <span className="cta-shine-sweep" aria-hidden="true" />
            <img
              src={`${BASE_URL}assets/boton-quiero-participar.webp`}
              alt="Quiero participar"
              decoding="async"
            />
          </motion.button>
        </section>

        {/* =========================================
            SECCIÓN 2: EXPERIENCIA ÚNICA (TIMELINE)
            ========================================= */}
        <section id="premio" className="experience-section" aria-label="Detalle del sorteo">
          <div className="ref-container">
            <motion.div
              className="exp-header"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: EASE }}
            >
              <img
                src={`${BASE_URL}assets/titulo-sorteo.webp`}
                alt="Sorteamos 4 entradas y una puede ser tuya"
                className="exp-title-img"
                loading="lazy"
                decoding="async"
              />
              <p className="exp-match-meta">
                <span>
                  <strong>DÍA DE PARTIDO:</strong> Domingo 20/12
                </span>
                <span className="exp-meta-gap" aria-hidden="true" />
                <span>
                  <strong>UBICACIÓN:</strong> Platea Media
                </span>
              </p>
            </motion.div>

            <motion.div
              className="timeline-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.18, delayChildren: 0.18 } },
              }}
            >
              <motion.div
                className="timeline-connector"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.25, ease: EASE }}
                aria-hidden="true"
              />

              {TIMELINE_STEPS.map((step, idx) => (
                <motion.article
                  className="timeline-item"
                  key={step.num}
                  variants={{
                    hidden: { opacity: 0, y: 26 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.78, ease: EASE } },
                  }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                >
                  {(idx === 0 || idx === 2) && (
                    <motion.span
                      className="timeline-mobile-connector"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.65,
                        delay: idx === 0 ? 0.25 : 0.6,
                        ease: EASE,
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="timeline-num">{step.num}</div>
                  <div className="timeline-icon">
                    <img src={step.iconSrc} alt={step.iconAlt} loading="lazy" decoding="async" />
                  </div>
                  <h3 className="timeline-heading">{step.title}</h3>
                  <span className="timeline-divider" aria-hidden="true" />
                  <p className="timeline-desc">{step.desc}</p>
                </motion.article>
              ))}
            </motion.div>

            <div className="exp-requirements">
              <p>
                <span className="req-line">
                  <strong>Requisitos:</strong> Ser un MG Lover
                </span>
                <span className="req-sep" aria-hidden="true">|</span>
                <span className="req-line">
                  Si sos VIP LOVER, <strong>triplicás</strong> tus chances!
                </span>
              </p>
              <button
                type="button"
                className="terms-link"
                onClick={() => setModalOpen(true)}
              >
                Términos y condiciones
              </button>
            </div>
          </div>
        </section>

        {/* =========================================
            SECCIÓN 3: COLLAGE INFERIOR + FORMULARIO
            ========================================= */}
        <section className="bottom-collage" id="participar" ref={formSectionRef}>
          <picture className="bottom-collage-picture" aria-hidden="true">
            <source
              media="(max-width: 960px)"
              srcSet={`${BASE_URL}assets/IMAGEN%20FINAL%20MOBILE.png`}
            />
            <img
              src={`${BASE_URL}assets/IMAGEN%20FINAL.png`}
              alt=""
              className="bottom-collage-bg"
              loading="lazy"
              decoding="async"
            />
          </picture>

          <div className="ref-container collage-content">
            <div className="collage-spacer" aria-hidden="true" />
            <div className="collage-form-wrap">
              <SorteoForm
                onOpenBases={() => setModalOpen(true)}
                basesAcceptSignal={basesAcceptSignal}
                onSuccess={() => launchConfetti(confettiRef.current)}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="ref-container footer-inner">
          <div className="footer-brand">
            <img
              src={`${BASE_URL}assets/logo-mi-gusto-negro.webp`}
              alt="Mi Gusto"
              className="footer-logo"
              loading="lazy"
              decoding="async"
            />
            <div className="footer-legal">
              <p>© 2026 Mi Gusto. Todos los derechos reservados.</p>
              <p className="footer-sub">
                Promoción sin obligación de compra · Válida en Argentina para mayores de 18 años.
              </p>
              <p className="footer-sub">
                Desarrollado por el Departamento de Sistemas de Mi Gusto.
              </p>
            </div>
          </div>

          <div className="footer-right">
            <div className="footer-socials" aria-label="Redes sociales de Mi Gusto">
              <a
                href="https://www.instagram.com/migustoar/?hl=es"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Instagram de Mi Gusto"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://x.com/migustoar?lang=es"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="X de Mi Gusto"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@migustoar?lang=es"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="TikTok de Mi Gusto"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <BasesModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAccept={handleAcceptModal}
      />

      <canvas id="confetti-canvas" ref={confettiRef} aria-hidden="true" />
    </MotionConfig>
  );
}
