import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function BasesModal({ isOpen, onClose, onAccept }) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="modal-header">
              <h3 id="modal-title">Bases y Condiciones del Sorteo</h3>
              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Cerrar"
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              <p>
                <strong>1. Organizador:</strong> Promoción organizada por Mi Gusto, válida en la República Argentina para mayores de 18 años.
              </p>
              <p>
                <strong>2. Vigencia:</strong> Se podrá participar hasta la fecha y hora indicada en el contador de esta página.
              </p>
              <p>
                <strong>3. Premio:</strong> 1 (un) ganador se llevará 4 (cuatro) entradas para asistir al próximo partido de local de Boca Juniors, más 1 (una) docena de empanadas Mi Gusto.
              </p>
              <p>
                <strong>4. Participación:</strong> Sin obligación de compra. Se permite una (1) inscripción por DNI. Los datos ingresados deben ser verídicos para acreditar identidad al retirar las entradas.
              </p>
              <p>
                <strong>5. Selección y contacto:</strong> El ganador será seleccionado de forma aleatoria entre todos los participantes registrados y contactado vía WhatsApp y correo electrónico. Si no responde dentro de las 24 horas, se procederá a contactar a un suplente.
              </p>
              <p>
                <strong>6. Datos personales:</strong> Los datos recolectados serán utilizados para la gestión del sorteo y comunicaciones comerciales de Mi Gusto, conforme a la Ley 25.326 de Protección de Datos Personales.
              </p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-submit" onClick={onAccept}>
                Entendido y aceptar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
