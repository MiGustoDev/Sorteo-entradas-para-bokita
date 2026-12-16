import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function TicketPass() {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  });

  function handleMouseMove(e) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div className="ticket-stage">
      <motion.div
        ref={cardRef}
        className="ticket-pass"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="ticket-shimmer" aria-hidden="true" />
        <span className="ticket-notch ticket-notch-top" aria-hidden="true" />
        <span className="ticket-notch ticket-notch-bottom" aria-hidden="true" />

        <div className="ticket-main">
          <div className="ticket-top-row">
            <span className="ticket-tag">PREMIO PRINCIPAL</span>
            <span className="ticket-edition">EDICIÓN 2026</span>
          </div>

          <div className="ticket-qty">×4 PLATEAS</div>
          <p className="ticket-desc">
            Estadio Alberto J. Armando · Vos y 3 acompañantes
          </p>

          <div className="ticket-meta-row">
            <span>SECTOR PLATEA</span>
            <span>·</span>
            <span>PRÓXIMO LOCAL</span>
          </div>
        </div>

        <div className="ticket-perforation" aria-hidden="true" />

        <div className="ticket-stub">
          <span className="ticket-bonus-label">BONUS PREVIA</span>
          <span className="ticket-bonus-qty">+1 DOCENA</span>
          <span className="ticket-bonus-brand">EMPANADAS MI GUSTO</span>

          <svg
            className="ticket-barcode"
            viewBox="0 0 120 26"
            aria-hidden="true"
          >
            <rect x="0" y="0" width="3" height="26" />
            <rect x="6" y="0" width="2" height="26" />
            <rect x="11" y="0" width="5" height="26" />
            <rect x="19" y="0" width="2" height="26" />
            <rect x="24" y="0" width="4" height="26" />
            <rect x="31" y="0" width="2" height="26" />
            <rect x="36" y="0" width="6" height="26" />
            <rect x="45" y="0" width="2" height="26" />
            <rect x="50" y="0" width="3" height="26" />
            <rect x="56" y="0" width="5" height="26" />
            <rect x="64" y="0" width="2" height="26" />
            <rect x="69" y="0" width="4" height="26" />
            <rect x="76" y="0" width="2" height="26" />
            <rect x="81" y="0" width="5" height="26" />
            <rect x="89" y="0" width="3" height="26" />
            <rect x="95" y="0" width="2" height="26" />
            <rect x="100" y="0" width="6" height="26" />
            <rect x="109" y="0" width="3" height="26" />
            <rect x="115" y="0" width="5" height="26" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
