import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import Countdown from './components/Countdown.jsx';
import TicketPass from './components/TicketPass.jsx';
import SorteoForm from './components/SorteoForm.jsx';
import BasesModal from './components/BasesModal.jsx';
import { launchConfetti } from './utils/confetti.js';

const SORTEO_END_DATE =
  import.meta.env.VITE_SORTEO_END_DATE || '2026-12-23T23:59:59-03:00';

const MARQUEE_ITEMS = [
  'MI GUSTO × BOCA JUNIORS',
  'SORTEO OFICIAL',
  '4 PLATEAS EN LA BOMBONERA',
  '+1 DOCENA DE EMPANADAS',
  'SIN OBLIGACIÓN DE COMPRA',
];

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [basesAcceptSignal, setBasesAcceptSignal] = useState(0);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const confettiRef = useRef(null);
  const formSectionRef = useRef(null);

  const sorteoEndDate = useMemo(() => new Date(SORTEO_END_DATE), []);

  const { scrollY } = useScroll();
  const watermarkX = useTransform(scrollY, [0, 800], [0, -90]);

  useEffect(() => {
    function onScroll() {
      if (!formSectionRef.current) return;
      const rect = formSectionRef.current.getBoundingClientRect();
      setShowStickyCta(rect.bottom < 80);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleAcceptModal() {
    setBasesAcceptSignal((n) => n + 1);
    setModalOpen(false);
  }

  function scrollToForm() {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const firstInput = formSectionRef.current?.querySelector('input');
    if (firstInput) {
      setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Top kinetic ticker */}
      <div className="top-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {MARQUEE_ITEMS.map((item) => (
                <span className="marquee-item" key={`${dup}-${item}`}>
                  <span>{item}</span>
                  <span className="marquee-dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Header */}
      <motion.header
        className="site-header"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      >
        <div className="container header-inner">
          <a href="#" className="brand" aria-label="Mi Gusto">
            <img
              src="/assets/logo-mi-gusto-negro.png"
              alt="Mi Gusto"
              className="brand-logo"
            />
          </a>
          <div className="header-badge">
            <span className="pulse-dot" aria-hidden="true" />
            <span>EDICIÓN XENEIZE · ×4 ENTRADAS</span>
          </div>
        </div>
      </motion.header>

      <main className="page-main">
        {/* Stadium watermark */}
        <motion.div
          className="stadium-watermark"
          style={{ x: watermarkX }}
          aria-hidden="true"
        >
          LA BOMBONERA · AZUL Y ORO · LA BOMBONERA
        </motion.div>

        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <motion.div
                className="eyebrow"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
              >
                <span className="stripe-gold" aria-hidden="true" />
                <span>MI GUSTO TE LLEVA A LA BOMBONERA</span>
              </motion.div>

              <h1 className="hero-title">
                <span className="title-line-mask">
                  <motion.span
                    className="title-line"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
                  >
                    GANÁ <span className="text-gold">4 ENTRADAS</span>
                  </motion.span>
                </span>
                <span className="title-line-mask">
                  <motion.span
                    className="title-line"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.6, delay: 0.21, ease: EASE_OUT_EXPO }}
                  >
                    PARA VER A BOCA
                  </motion.span>
                </span>
              </h1>

              <motion.p
                className="hero-subtitle"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26, ease: EASE_OUT_EXPO }}
              >
                Vos, 3 amigos y una docena de empanadas Mi Gusto para la previa.
                Completá tus datos en 45 segundos y quedás participando.
              </motion.p>

              <TicketPass />

              <Countdown targetDate={sorteoEndDate} />
            </div>

            <div className="form-wrapper" id="participar" ref={formSectionRef}>
              <SorteoForm
                onOpenBases={() => setModalOpen(true)}
                basesAcceptSignal={basesAcceptSignal}
                onSuccess={() => launchConfetti(confettiRef.current)}
              />
            </div>
          </div>
        </section>

        {/* Bento Grid: El Combo Xeneize */}
        <section className="bento-section" aria-labelledby="bento-title">
          <div className="container">
            <motion.div
              className="section-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            >
              <span className="section-kicker">EL PREMIO COMPLETO</span>
              <h2 id="bento-title">Un solo ganador se lleva todo</h2>
            </motion.div>

            <motion.div
              className="bento-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1 } },
              }}
            >
              <motion.article
                className="bento-card bento-card-white bento-featured"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
                  },
                }}
              >
                <div className="bento-top">
                  <span className="bento-tag bento-tag-navy">PREMIO MAYOR</span>
                  <span className="bento-big-num">04</span>
                </div>
                <h3>Plateas en La Bombonera</h3>
                <p>
                  Cuatro ubicaciones juntas para vos y 3 acompañantes en el próximo
                  partido de local de Boca Juniors.
                </p>
              </motion.article>

              <motion.article
                className="bento-card bento-card-gold"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
                  },
                }}
              >
                <div className="bento-top">
                  <span className="bento-tag bento-tag-navy">LA PREVIA</span>
                  <span className="bento-big-num">+12</span>
                </div>
                <h3>1 Docena Mi Gusto</h3>
                <p>
                  Empanadas artesanales de tus sabores favoritos para disfrutar antes de
                  salir a la cancha.
                </p>
              </motion.article>

              <motion.article
                className="bento-card bento-card-navy"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
                  },
                }}
              >
                <div className="bento-top">
                  <span className="bento-tag bento-tag-gold">SORTEO OFICIAL</span>
                  <span className="bento-big-num">100%</span>
                </div>
                <h3>Código único al instante</h3>
                <p>
                  Al anotarte recibís tu código de participación. Anunciamos al ganador
                  en redes y lo contactamos por WhatsApp.
                </p>
              </motion.article>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img
              src="/assets/logo-mi-gusto-negro.png"
              alt="Mi Gusto"
              className="footer-logo"
            />
            <p>© 2026 Mi Gusto. Todos los derechos reservados.</p>
          </div>
          <div className="footer-links">
            <button
              type="button"
              className="link-btn link-btn-light"
              onClick={() => setModalOpen(true)}
            >
              Bases y Condiciones
            </button>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <AnimatePresence>
        {showStickyCta && (
          <motion.div
            className="sticky-mobile-cta"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          >
            <button type="button" className="sticky-cta-btn" onClick={scrollToForm}>
              <span>QUIERO MIS 4 ENTRADAS</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <BasesModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAccept={handleAcceptModal}
      />

      <canvas id="confetti-canvas" ref={confettiRef} aria-hidden="true" />
    </MotionConfig>
  );
}
