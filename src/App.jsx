import { useMemo, useRef, useState } from 'react';
import Countdown from './components/Countdown.jsx';
import SorteoForm from './components/SorteoForm.jsx';
import BasesModal from './components/BasesModal.jsx';
import { launchConfetti } from './utils/confetti.js';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [acceptedFromModal, setAcceptedFromModal] = useState(false);
  const confettiRef = useRef(null);

  // Fecha de cierre del sorteo (por defecto: 7 días desde ahora)
  const sorteoEndDate = useMemo(
    () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    []
  );

  function handleAcceptModal() {
    setAcceptedFromModal(true);
    setModalOpen(false);
  }

  return (
    <>
      <div className="bg-glow bg-glow-blue" aria-hidden="true" />
      <div className="bg-glow bg-glow-gold" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="brand" aria-label="Mi Gusto">
            <img
              src="/assets/logo-mi-gusto-negro.png"
              alt="Mi Gusto"
              className="brand-logo"
            />
          </a>
          <div className="header-badge">
            <span className="pulse-dot" />
            SORTEO OFICIAL · 4 ENTRADAS
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="stripe-gold" />
                MI GUSTO TE LLEVA A LA BOMBONERA
              </div>

              <h1 className="hero-title">
                GANÁ <span className="text-gold">4 ENTRADAS</span>
                <br />
                PARA VER A <span className="text-boca">BOCA</span>
              </h1>

              <p className="hero-subtitle">
                Viví la fiesta Xeneize con tus amigos o familia. Completá el formulario en menos de 1 minuto y participá por{' '}
                <strong>4 plateas</strong> para el próximo partido de local.
              </p>

              <div className="ticket-preview">
                <div className="ticket-left">
                  <span className="ticket-tag">PREMIO PRINCIPAL</span>
                  <div className="ticket-qty">×4 ENTRADAS</div>
                  <p className="ticket-desc">
                    Acceso para vos y 3 acompañantes · Estadio Alberto J. Armando
                  </p>
                </div>
                <div className="ticket-divider" aria-hidden="true" />
                <div className="ticket-right">
                  <span className="ticket-stars">★★★★★</span>
                  <span className="ticket-brand">AZUL Y ORO</span>
                  <span className="ticket-bonus">+ 1 Docena Mi Gusto</span>
                </div>
              </div>

              <Countdown targetDate={sorteoEndDate} />
            </div>

            <div className="form-wrapper">
              <SorteoForm
                onOpenBases={() => setModalOpen(true)}
                basesAcceptedFromModal={acceptedFromModal}
                onSuccess={() => launchConfetti(confettiRef.current)}
              />
            </div>
          </div>
        </section>

        <section className="steps-section">
          <div className="container">
            <div className="section-header">
              <span className="section-kicker">SÚPER FÁCIL</span>
              <h2>¿Cómo participar del sorteo?</h2>
            </div>

            <div className="steps-grid">
              <article className="step-card">
                <div className="step-num">01</div>
                <h3>Completá tus datos</h3>
                <p>
                  Ingresá tu nombre, DNI, WhatsApp y email en el formulario de arriba. Te lleva menos de un minuto.
                </p>
              </article>

              <article className="step-card">
                <div className="step-num">02</div>
                <h3>Recibí tu código</h3>
                <p>
                  Al confirmar tu inscripción generamos tu número único de participación para el sorteo oficial.
                </p>
              </article>

              <article className="step-card">
                <div className="step-num">03</div>
                <h3>¡Alentá a Boca!</h3>
                <p>
                  Si salís sorteado, te contactamos de inmediato para entregarte tus 4 entradas + previa Mi Gusto.
                </p>
              </article>
            </div>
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
              className="link-btn"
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
    </>
  );
}
