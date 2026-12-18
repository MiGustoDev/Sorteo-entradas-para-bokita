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
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="modal-header">
              <h3 id="modal-title">Bases y condiciones — Sorteo “Despedida de una leyenda”</h3>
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
                <strong>1. Definiciones:</strong> En estas bases y condiciones: <strong>a) Organizador:</strong> LA HONORIA ALIMENTOS S.A., CUIT 30-71558654-8, con domicilio legal en Arturo Illia 275, Bella Vista, partido de San Miguel, provincia de Buenos Aires. <strong>b) Bases:</strong> las presentes bases y condiciones. <strong>c) Sorteo:</strong> el sorteo promocional denominado “Adiós Apache”, regulado por estas Bases. <strong>d) MG Lovers:</strong> el club de beneficios de Mi Gusto, de registro gratuito. <strong>e) Landing:</strong> el sitio web http://www.migusto.com.ar/ladespedida, donde se encuentra el formulario de inscripción y se publican estas Bases. <strong>f) Evento:</strong> el partido de despedida de Carlos Tevez, denominado “Adiós Apache”, previsto para el domingo 20 de diciembre de 2026 en el Estadio. <strong>g) Estadio:</strong> Estadio Alberto J. Armando (La Bombonera), Brandsen 805, CABA. <strong>h) Local:</strong> Mi Gusto de Puerto Madero, Pierina Dealessi 1176, CABA. <strong>i) Participante:</strong> toda persona que cumpla los requisitos de la cláusula 4 y complete correctamente el formulario dentro del plazo. <strong>j) Premio:</strong> el descripto en la cláusula 7. <strong>k) Ganador:</strong> el Participante seleccionado para recibir un Premio o que lo reemplace como Suplente. <strong>l) Suplente:</strong> el Participante seleccionado para reemplazar a un Ganador, según orden de sorteo.
              </p>
              <p>
                <strong>2. Aceptación de las Bases:</strong> La participación en el Sorteo implica el conocimiento y la aceptación de estas Bases, sin perjuicio de los derechos que las normas de defensa del consumidor reconocen a los Participantes.
              </p>
              <p>
                <strong>3. Vigencia y alcance geográfico:</strong> La inscripción estará abierta desde el viernes 18 de diciembre de 2026 a las 12:00 h hasta el viernes 18 de diciembre de 2026 a las 15:59 h, hora oficial argentina. No se considerarán inscripciones recibidas fuera de ese plazo. El Sorteo tiene alcance en la Ciudad Autónoma de Buenos Aires y el Gran Buenos Aires.
              </p>
              <p>
                <strong>4. Requisitos para participar:</strong> Podrán participar exclusivamente personas humanas que, al completar el formulario: tengan 18 años o más; estén registradas en MG Lovers (cualquiera sea su categoría); tengan domicilio en la República Argentina; y acepten estas Bases. El registro en MG Lovers es gratuito, sin obligación de compra y puede realizarse hasta el cierre de la inscripción. No podrán participar personal del Organizador (ni ex empleados de los últimos 30 días), proveedores vinculados ni sus cónyuges, convivientes o parientes hasta segundo grado.
              </p>
              <p>
                <strong>5. Mecánica de participación:</strong> Para participar, el interesado deberá completar el formulario de la Landing con datos verdaderos y propios. La participación es gratuita y sin obligación de compra. Se permite una sola inscripción por persona (en caso de duplicados se considerará únicamente la primera). Todos los Participantes tendrán las mismas chances de ganar.
              </p>
              <p>
                <strong>6. Sorteo, Ganadores y Suplentes:</strong> El Sorteo se realizará el viernes 18 de diciembre de 2026 a las 17:00 h, en forma aleatoria. Se seleccionarán cuatro (4) Ganadores y cuatro (4) Suplentes. Los Ganadores se anunciarán en @migustoar y serán contactados por WhatsApp o mensaje directo de Instagram. Cada Ganador deberá confirmar la aceptación del Premio hasta el sábado 19 de diciembre de 2026 a las 12:00 h y enviar DNI y fecha de nacimiento para verificar identidad, edad y gestionar traslado y seguros. Si no responde o no cumple requisitos, el Premio pasará al Suplente en orden (con plazo mínimo de 2 horas para confirmar).
              </p>
              <p>
                <strong>7. Premios:</strong> Se sortearán cuatro (4) Premios, uno por Ganador. Cada Premio consiste en: una (1) entrada individual, sector platea media, para asistir al Evento; y el traslado de ida desde el Local hasta el Estadio el día del Evento. El Premio es personal e intransferible, no incluye acompañante ni traslado de regreso, y no puede canjearse por dinero ni venderse.
              </p>
              <p>
                <strong>8. Entrega del Premio y traslado:</strong> Los Ganadores deberán presentarse el domingo 20 de diciembre de 2026 a las 13:00 h en el Local (Pierina Dealessi 1176, Puerto Madero) con su DNI. La entrada es digital y se entregará mediante la aplicación oficial del Evento (requiere teléfono compatible con batería, internet y la app instalada). El traslado en combi partirá en horario; quien no llegue a tiempo perderá el traslado y deberá coordinar la entrega de la entrada por WhatsApp antes del inicio del Evento.
              </p>
              <p>
                <strong>9. Premios no adjudicados y publicación de resultados:</strong> Si agotada la lista de Suplentes quedaran Premios sin adjudicar, las entradas quedarán en poder del Organizador. Dentro de los diez (10) días hábiles de finalizado el Sorteo se publicará la nómina definitiva de Ganadores en @migustoar y en la Landing.
              </p>
              <p>
                <strong>10. Evento:</strong> El Evento es organizado por terceros ajenos al Organizador. Si se reprogramara, la entrada será válida para la nueva fecha; si se cancelara, el Organizador lo comunicará sin obligación de reemplazo por dinero u otro bien, sin perjuicio de los derechos que reconozca la ley.
              </p>
              <p>
                <strong>11. Contenido promocional y uso de imagen:</strong> Al aceptar el Premio, el Ganador autoriza gratuitamente (art. 53 CCyC) a captar y difundir su imagen, voz y nombre con fines publicitarios de Mi Gusto en Argentina e internet por el plazo de dos (2) años desde el Evento. Podrá revocar esta autorización hacia el futuro escribiendo a marketing@migusto.com.ar.
              </p>
              <p>
                <strong>12. Datos personales:</strong> Los datos serán tratados por LA HONORIA ALIMENTOS S.A. (Arturo Illia 275, Bella Vista, San Miguel) para administrar el Sorteo, entregar Premios y cumplir obligaciones legales. El titular podrá ejercer sus derechos de acceso, rectificación, actualización y supresión escribiendo a marketing@migusto.com.ar (Ley N° 25.326 — Agencia de Acceso a la Información Pública).
              </p>
              <p>
                <strong>13. Descalificación:</strong> El Organizador podrá excluir a quien incumpla estas Bases, brinde datos falsos o utilice medios automáticos o fraudulentos.
              </p>
              <p>
                <strong>14. Fallas técnicas y plataformas de terceros:</strong> El Organizador no se responsabiliza por fallas de conexión o servicios de terceros. El Sorteo no está patrocinado, avalado ni administrado por Instagram, WhatsApp ni Meta.
              </p>
              <p>
                <strong>15. Modificaciones:</strong> El Organizador podrá modificar o suspender el Sorteo por caso fortuito, fuerza mayor o causas no imputables, comunicándolo en la Landing y en @migustoar.
              </p>
              <p>
                <strong>16. Consultas, ley aplicable y jurisdicción:</strong> Consultas a marketing@migusto.com.ar. Rigen las leyes de la República Argentina y los tribunales ordinarios competentes según las normas de defensa del consumidor.
              </p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-submit" onClick={onAccept}>
                Entendido
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
