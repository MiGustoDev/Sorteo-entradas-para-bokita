import { useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import SorteoForm from './components/SorteoForm.jsx';
import BasesModal from './components/BasesModal.jsx';
import { launchConfetti } from './utils/confetti.js';

const EASE = [0.22, 1, 0.36, 1];

const TIMELINE_STEPS = [
  {
    num: '01',
    title: 'Previa en\nMi Gusto',
    desc: 'La previa empieza con nosotros.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 6v10a4 4 0 0 1-4 4v14" />
        <path d="M9 6v7M17 6v7a4 4 0 0 1-4 4" />
        <path d="M27 6v28M27 6c3.5 0 5 3.5 5 8s-1.5 7-5 7" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Almuerzo',
    desc: 'La mejor comida para un gran día.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 18c0-6 5.4-10 12-10s12 4 12 10H8z" />
        <path d="M7 22h26M8 26h24" />
        <path d="M9 26v2a4 4 0 0 0 4 4h14a4 4 0 0 0 4-4v-2" />
        <circle cx="15" cy="13" r="0.8" fill="currentColor" />
        <circle cx="21" cy="12" r="0.8" fill="currentColor" />
        <circle cx="25" cy="14" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Kit de prensa\nexclusivo',
    desc: 'Viví el evento con un kit especial de recuerdo.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="11" y="10" width="18" height="24" rx="2" />
        <path d="M17 10V7a3 3 0 0 1 6 0v3" />
        <circle cx="20" cy="19" r="3" />
        <path d="M15 26c1.2-2 8.8-2 10 0" />
        <line x1="15" y1="30" x2="25" y2="30" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Traslado +\nPlatea Media',
    desc: 'Nos encargamos del traslado de Mi Gusto a la cancha.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="12" width="30" height="16" rx="3" />
        <line x1="5" y1="21" x2="35" y2="21" />
        <line x1="13" y1="12" x2="13" y2="21" />
        <line x1="21" y1="12" x2="21" y2="21" />
        <line x1="29" y1="12" x2="29" y2="21" />
        <circle cx="12" cy="29" r="3" fill="#FFFFFF" />
        <circle cx="28" cy="29" r="3" fill="#FFFFFF" />
      </svg>
    ),
  },
];

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [basesAcceptSignal, setBasesAcceptSignal] = useState(0);
  const confettiRef = useRef(null);
  const formSectionRef = useRef(null);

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
              src="/assets/logo-mi-gusto-negro.png"
              alt="Mi Gusto"
              className="brand-logo"
            />
          </a>
          <nav className="header-nav" aria-label="Navegación principal">
            <button
              type="button"
              className="header-link header-link-btn"
              onClick={() => setModalOpen(true)}
            >
              Bases
            </button>
            <button
              type="button"
              className="header-cta"
              onClick={scrollToForm}
            >
              <span>Participar</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </nav>
        </div>
      </motion.header>

      <main className="landing-shell">
        {/* =========================================
            SECCIÓN 1: IMAGEN HERO + BOTÓN ENCIMA
            ========================================= */}
        <section className="hero-banner">
          <img
            src="/assets/IMAGEN%20PRINCIPAL.jpg.jpeg"
            alt="Sorteo Experiencia Exclusiva - Viví una experiencia MG Lover. Te llevamos a la despedida de una leyenda."
            className="hero-banner-img"
          />

          <motion.button
            type="button"
            className="hero-banner-cta"
            onClick={scrollToForm}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: EASE }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Quiero participar"
          >
            <img
              src="/assets/BOTON%20QUIERO%20PARTICIPAR.png"
              alt="Quiero participar"
            />
          </motion.button>
        </section>

        {/* =========================================
            SECCIÓN 2: EXPERIENCIA ÚNICA (TIMELINE)
            ========================================= */}
        <section id="premio" className="experience-section" aria-labelledby="exp-title">
          <div className="ref-container">
            <motion.div
              className="exp-header"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <h2 id="exp-title" className="exp-title">
                <span className="exp-title-top">Podés ser parte de una</span>
                <span className="exp-title-main">EXPERIENCIA ÚNICA.</span>
              </h2>
            </motion.div>

            <motion.div
              className="timeline-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.09 } },
              }}
            >
              <div className="timeline-connector" aria-hidden="true" />

              {TIMELINE_STEPS.map((step) => (
                <motion.article
                  className="timeline-item"
                  key={step.num}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                  }}
                >
                  <div className="timeline-num">{step.num}</div>
                  <div className="timeline-icon">{step.icon}</div>
                  <h3 className="timeline-heading">{step.title}</h3>
                  <span className="timeline-divider" aria-hidden="true" />
                  <p className="timeline-desc">{step.desc}</p>
                </motion.article>
              ))}
            </motion.div>

            <div className="exp-requirements">
              <p>
                <strong>Requisitos:</strong> Ser un MG Lover
                <span className="req-sep" aria-hidden="true">|</span>
                Si sos VIP LOVER, <strong>triplicás</strong> tus chances!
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
          <img
            src="/assets/IMAGEN%20FINAL.png"
            alt=""
            className="bottom-collage-bg"
            aria-hidden="true"
          />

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
              src="/assets/logo-mi-gusto-negro.png"
              alt="Mi Gusto"
              className="footer-logo"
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

            <button
              type="button"
              className="terms-link terms-link-light"
              onClick={() => setModalOpen(true)}
            >
              Bases y Condiciones
            </button>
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
