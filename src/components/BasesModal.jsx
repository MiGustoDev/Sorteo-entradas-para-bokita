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
              <h3 id="modal-title">
                Bases y condiciones - Sorteo “Despedida de una leyenda”
              </h3>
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
              <section className="legal-clause">
                <h4>1. Definiciones</h4>
                <p>
                  En estas bases y condiciones, los siguientes términos tendrán el significado que se indica a continuación:
                </p>
                <ol type="a" className="legal-list">
                  <li>
                    <strong>Organizador:</strong> LA HONORIA ALIMENTOS S.A., CUIT 30-71558654-8, con domicilio legal en Arturo Illia 275, localidad de Bella Vista, partido de San Miguel, provincia de Buenos Aires.
                  </li>
                  <li>
                    <strong>Bases:</strong> las presentes bases y condiciones.
                  </li>
                  <li>
                    <strong>Sorteo:</strong> el sorteo promocional denominado “Adiós Apache”, regulado por estas Bases.
                  </li>
                  <li>
                    <strong>MG Lovers:</strong> el club de beneficios de Mi Gusto, de registro gratuito.
                  </li>
                  <li>
                    <strong>Landing:</strong> el sitio web{' '}
                    <a
                      href="https://www.migusto.com.ar/ladespedida"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      http://www.migusto.com.ar/ladespedida
                    </a>
                    , donde se encuentra el formulario de inscripción y se publican estas Bases.
                  </li>
                  <li>
                    <strong>Evento:</strong> el partido de despedida de Carlos Tevez, denominado “Adiós Apache”, previsto para el domingo 20 de diciembre de 2026 en el Estadio.
                  </li>
                  <li>
                    <strong>Estadio:</strong> el Estadio Alberto J. Armando (La Bombonera), ubicado en Brandsen 805, Ciudad Autónoma de Buenos Aires.
                  </li>
                  <li>
                    <strong>Local:</strong> el local Mi Gusto de Puerto Madero, ubicado en Pierina Dealessi 1176, Ciudad Autónoma de Buenos Aires.
                  </li>
                  <li>
                    <strong>Participante:</strong> toda persona que cumpla los requisitos de la cláusula 4 y complete correctamente el formulario de la Landing dentro del plazo de inscripción.
                  </li>
                  <li>
                    <strong>Premio:</strong> el descripto en la cláusula 7.
                  </li>
                  <li>
                    <strong>Ganador:</strong> el Participante que resulte seleccionado en el Sorteo para recibir un Premio o que lo reemplace como Suplente.
                  </li>
                  <li>
                    <strong>Suplente:</strong> el Participante seleccionado en el Sorteo para reemplazar a un Ganador, según el orden en que haya salido sorteado.
                  </li>
                </ol>
              </section>

              <section className="legal-clause">
                <h4>2. Aceptación de las Bases</h4>
                <p>
                  La participación en el Sorteo implica el conocimiento y la aceptación de estas Bases, sin perjuicio de los derechos que las normas de defensa del consumidor reconocen a los Participantes.
                </p>
              </section>

              <section className="legal-clause">
                <h4>3. Vigencia y alcance geográfico</h4>
                <p>
                  La inscripción estará abierta desde el viernes 18 de diciembre de 2026 a las 12:00 h hasta el viernes 18 de diciembre de 2026 a las 15:59 h, hora oficial argentina. No se considerarán las inscripciones recibidas fuera de ese plazo.
                </p>
                <p>
                  El Sorteo tiene alcance en la Ciudad Autónoma de Buenos Aires y el Gran Buenos Aires.
                </p>
              </section>

              <section className="legal-clause">
                <h4>4. Requisitos para participar</h4>
                <p>
                  Podrán participar exclusivamente las personas humanas que, al momento de completar el formulario:
                </p>
                <ul className="legal-list">
                  <li>tengan 18 años o más;</li>
                  <li>estén registradas en MG Lovers, cualquiera sea su categoría;</li>
                  <li>tengan domicilio en la República Argentina;</li>
                  <li>acepten estas Bases.</li>
                </ul>
                <p>
                  El registro en MG Lovers es gratuito, no requiere comprar productos ni contratar servicios y puede realizarse hasta el cierre de la inscripción.
                </p>
                <p>
                  No podrán participar el personal del Organizador, quienes hayan dejado de serlo dentro de los treinta (30) días anteriores al inicio de la inscripción, el personal de los proveedores vinculados al Sorteo ni las personas que hayan intervenido en la organización del Sorteo, ni sus cónyuges, convivientes o parientes hasta el segundo grado.
                </p>
              </section>

              <section className="legal-clause">
                <h4>5. Mecánica de participación</h4>
                <p>
                  Para participar, el interesado deberá completar el formulario de la Landing con su nombre completo, teléfono, correo electrónico y categoría de MG Lovers. Los datos deben ser verdaderos y propios.
                </p>
                <p>
                  La participación es gratuita y sin obligación de compra. Cada persona podrá inscribirse una sola vez; si hubiera más de una inscripción de la misma persona, se considerará únicamente la primera. Todos los Participantes tendrán las mismas chances de ganar: la categoría de MG Lovers y el historial de consumo no otorgan chances adicionales.
                </p>
              </section>

              <section className="legal-clause">
                <h4>6. Sorteo, Ganadores y Suplentes</h4>
                <p>
                  El Sorteo se realizará el viernes 18 de diciembre de 2026 a las 17:00 h, entre todos los Participantes, en forma aleatoria y mediante la herramienta de sorteo. Se seleccionarán cuatro (4) Ganadores y cuatro (4) Suplentes. El Organizador conservará el registro de los Participantes y del resultado. El Sorteo podrá ser grabado, o realizarse ante dos (2) testigos o ante escribano público, a elección del Organizador. La selección quedará sujeta a que el Organizador verifique el cumplimiento de los requisitos de estas Bases.
                </p>
                <p>
                  La probabilidad de ganar depende de la cantidad de Participantes. A modo de ejemplo, si hubiera 1.000 Participantes, la probabilidad de cada uno de resultar Ganador sería de 4 en 1.000 (0,4%).
                </p>
                <p>
                  Los Ganadores se anunciarán en la cuenta oficial de Instagram @migustoar y serán contactados por WhatsApp, al teléfono informado en el formulario, o por mensaje directo de Instagram desde esa misma cuenta. El Organizador no solicitará en ningún caso pagos, claves ni datos bancarios. Es responsabilidad del Participante informar correctamente sus datos y estar atento a los medios de contacto indicados.
                </p>
                <p>
                  Cada Ganador deberá confirmar por el mismo medio que acepta el Premio y que asistirá al Evento, hasta el sábado 19 de diciembre de 2026 a las 12:00 h, y enviar su número de DNI y fecha de nacimiento para verificar su identidad y edad y gestionar el traslado y, en su caso, los seguros.
                </p>
                <p>
                  Si un Ganador no responde en ese plazo, informa que no puede asistir, rechaza el Premio o no cumple los requisitos de estas Bases, perderá el derecho al Premio y este se asignará al Suplente que siga en orden. El Suplente deberá confirmar dentro del plazo que se le indique al contactarlo, que no será inferior a dos (2) horas.
                </p>
              </section>

              <section className="legal-clause">
                <h4>7. Premios</h4>
                <p>
                  Se sortearán cuatro (4) Premios, uno por Ganador. Cada Premio consiste en:
                </p>
                <ul className="legal-list">
                  <li>una (1) entrada individual, sector platea media, para asistir al Evento; y</li>
                  <li>el traslado de ida, desde el Local hasta el Estadio, el día del Evento.</li>
                </ul>
                <p>
                  El Premio es personal e intransferible, no incluye acompañante y no puede canjearse por dinero ni por otros bienes o servicios. Queda prohibida la venta de la entrada. Una vez entregada, el Organizador no reemplazará la entrada que el Ganador pierda, transfiera o no pueda utilizar por causas que no sean imputables al Organizador.
                </p>
                <p>
                  El traslado de regreso no está incluido. Son a cargo del Ganador los gastos para llegar al Local y para regresar desde el Estadio, los consumos, los impuestos que por ley le correspondan y todo otro gasto no mencionado expresamente en esta cláusula.
                </p>
              </section>

              <section className="legal-clause">
                <h4>8. Entrega del Premio y traslado</h4>
                <p>
                  Los Ganadores deberán presentarse el domingo 20 de diciembre de 2026 a las 13:00 h en el Local, con su DNI. Allí se les entregará la entrada, firmarán la constancia de recepción y serán trasladados en combi al Estadio por una empresa de transporte contratada por el Organizador.
                </p>
                <p>
                  La entrada es digital y se entregará por medio de la aplicación oficial del Evento. El Ganador deberá concurrir con un teléfono compatible, con batería, conexión a internet y la aplicación instalada, según las indicaciones que recibirá al confirmar el Premio.
                </p>
                <p>
                  El Organizador no estará obligado a demorar la salida de la combi. El Ganador que no llegue a horario perderá el traslado y deberá coordinar la entrega de la entrada por WhatsApp antes del inicio del Evento; si no lo hace, perderá el derecho al Premio.
                </p>
              </section>

              <section className="legal-clause">
                <h4>9. Premios no adjudicados y publicación de resultados</h4>
                <p>
                  Si agotada la lista de Suplentes quedaran Premios sin adjudicar, las entradas quedarán en poder del Organizador.
                </p>
                <p>
                  Dentro de los diez (10) días hábiles de finalizado el Sorteo, el Organizador publicará en @migustoar y en la Landing la nómina definitiva de Ganadores y, en su caso, el destino de los Premios no adjudicados. La nómina, las constancias de recepción y la de los Premios no adjudicados se conservarán durante tres (3) años.
                </p>
              </section>

              <section className="legal-clause">
                <h4>10. Evento</h4>
                <p>
                  El Evento es organizado y producido por terceros ajenos al Organizador, que determinan su fecha, horario, programación, participantes y condiciones de ingreso y permanencia en el Estadio. El Ganador deberá cumplir esas condiciones; si se le negara el ingreso o la permanencia por su propio incumplimiento, por el ejercicio del derecho de admisión o por tener restringida la concurrencia a espectáculos deportivos, no tendrá derecho a un nuevo Premio ni a compensación.
                </p>
                <p>
                  El Organizador no interviene en el desarrollo del Evento ni en el regreso de los Ganadores, por lo que no responderá por los hechos ocurridos en esas instancias que le sean ajenos.
                </p>
                <p>
                  Si el Evento se reprogramara, la entrada será válida para la nueva fecha según las condiciones que fije su organizador, y el Organizador informará a los Ganadores cómo se realizará el traslado. Si el Evento se cancelara, el Organizador lo comunicará a los Ganadores y no estará obligado a reemplazar el Premio por dinero u otro bien, sin perjuicio de los derechos que les reconozca la ley.
                </p>
              </section>

              <section className="legal-clause">
                <h4>11. Contenido promocional y uso de imagen</h4>
                <p>
                  El Sorteo tiene fines promocionales, por lo que se generará contenido en foto, audio y video con los Ganadores.
                </p>
                <p>
                  Al aceptar el Premio, el Ganador autoriza al Organizador, en forma gratuita y en los términos del artículo 53 del Código Civil y Comercial de la Nación, a captar su imagen y su voz con motivo del Sorteo y a difundirlas, junto con su nombre, con fines publicitarios y promocionales de Mi Gusto, en redes sociales, sitios web, aplicación, locales y demás medios de comunicación, en la República Argentina e internet, por el plazo de dos (2) años desde el Evento. El contenido no podrá utilizarse en forma que afecte el honor o la dignidad del Ganador. La autorización se ratificará por escrito al momento de la entrega del Premio, y el Organizador podrá condicionar la entrega a su firma. El Ganador garantiza que no ha cedido a terceros derechos de exclusividad sobre su imagen, voz o nombre que impidan esta autorización.
                </p>
                <p>
                  El Ganador podrá revocar esta autorización escribiendo a{' '}
                  <a href="mailto:marketing@migusto.com.ar">marketing@migusto.com.ar</a>. La revocación tendrá efecto hacia el futuro.
                </p>
              </section>

              <section className="legal-clause">
                <h4>12. Datos personales</h4>
                <p>
                  Los datos del formulario serán tratados por el Organizador, con domicilio en Arturo Illia 275, Bella Vista, partido de San Miguel, provincia de Buenos Aires, para administrar el Sorteo, verificar los requisitos, contactar a los Participantes, entregar los Premios y cumplir obligaciones legales. Completar los datos es voluntario, pero sin ellos no es posible participar. Si fueran inexactos, la inscripción podrá ser descartada.
                </p>
                <p>
                  El Participante consiente que, si resulta Ganador, se publique su nombre y apellido en la Landing y en @migustoar, y que sus datos se comuniquen a la empresa de transporte, a la aseguradora y al organizador del Evento, en la medida necesaria para entregar el Premio. Los datos no se utilizarán para enviar publicidad, salvo que el Participante lo autorice por separado; esa autorización no es condición para participar.
                </p>
                <p>
                  El titular de los datos podrá ejercer sus derechos de acceso, rectificación, actualización y supresión escribiendo a{' '}
                  <a href="mailto:marketing@migusto.com.ar">marketing@migusto.com.ar</a>. El derecho de acceso es gratuito a intervalos no inferiores a seis (6) meses, salvo que se acredite un interés legítimo (art. 14, inc. 3, Ley 25.326).
                </p>
                <p>
                  LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.
                </p>
              </section>

              <section className="legal-clause">
                <h4>13. Descalificación</h4>
                <p>
                  El Organizador podrá excluir del Sorteo, o dejar sin efecto la asignación de un Premio, a quien no cumpla los requisitos de estas Bases, brinde datos falsos o de terceros, o utilice medios automáticos o fraudulentos para participar, tales como programas informáticos o robots, sin perjuicio de las acciones legales que correspondan.
                </p>
              </section>

              <section className="legal-clause">
                <h4>14. Fallas técnicas y plataformas de terceros</h4>
                <p>
                  El Organizador no será responsable por las fallas de conexión, dispositivos o servicios de terceros que impidan completar la inscripción, siempre que no le sean atribuibles.
                </p>
                <p>
                  El Sorteo no está patrocinado, avalado ni administrado por Instagram, WhatsApp ni Meta, ni asociado a ellos. Los Participantes proporcionan su información al Organizador y no a esas plataformas.
                </p>
              </section>

              <section className="legal-clause">
                <h4>15. Modificaciones</h4>
                <p>
                  El Organizador podrá modificar o suspender el Sorteo por caso fortuito, fuerza mayor o causas que no le sean imputables, y lo comunicará en la Landing y en @migustoar. Las modificaciones no afectarán los derechos ya adquiridos por los Participantes. Las situaciones no previstas en estas Bases serán resueltas por el Organizador conforme a la normativa vigente y comunicadas a los Participantes.
                </p>
              </section>

              <section className="legal-clause">
                <h4>16. Consultas, ley aplicable y jurisdicción</h4>
                <p>
                  Las consultas podrán dirigirse a{' '}
                  <a href="mailto:marketing@migusto.com.ar">marketing@migusto.com.ar</a>. Estas Bases se rigen por las leyes de la República Argentina. Toda controversia se someterá a los tribunales ordinarios que resulten competentes según las normas de defensa del consumidor.
                </p>
              </section>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn-submit" onClick={onAccept}>
                Acepto las bases y condiciones
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
