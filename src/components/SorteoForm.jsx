import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const STORAGE_KEY = 'mg_sorteo_boca_leads_v1';
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || '';

const ZONAS = ['CABA', 'GBA Norte', 'GBA Oeste', 'GBA Sur', 'Interior'];

const INITIAL_FORM = {
  nombre: '',
  dni: '',
  whatsapp: '',
  email: '',
  zona: '',
  bases: false,
};

function getSavedLeads() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveLeadLocally(lead) {
  const leads = getSavedLeads();
  leads.push(lead);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

function generateCode() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join('');
  return `MG-BOCA-${suffix}`;
}

export default function SorteoForm({ onOpenBases, basesAcceptSignal = 0, onSuccess }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (basesAcceptSignal <= 0) return;
    setForm((prev) => ({ ...prev, bases: true }));
    setErrors((prev) => (prev.bases ? { ...prev, bases: '' } : prev));
  }, [basesAcceptSignal]);

  const progress = useMemo(() => {
    let completed = 0;
    if (form.nombre.trim().length >= 3) completed++;
    const dniLen = form.dni.replace(/\D/g, '').length;
    if (dniLen >= 7 && dniLen <= 8) completed++;
    if (form.whatsapp.replace(/\D/g, '').length >= 8) completed++;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) completed++;
    if (form.zona) completed++;
    if (form.bases) completed++;
    return Math.round((completed / 6) * 100);
  }, [form]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    let nextVal = type === 'checkbox' ? checked : value;
    if (name === 'dni') {
      nextVal = value.replace(/[^\d.]/g, '');
    }
    setForm((prev) => ({ ...prev, [name]: nextVal }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSelectZona(zona) {
    setForm((prev) => ({ ...prev, zona }));
    if (errors.zona) {
      setErrors((prev) => ({ ...prev, zona: '' }));
    }
  }

  function validate(data) {
    const nextErrors = {};

    if (!data.nombre || data.nombre.trim().length < 3) {
      nextErrors.nombre = 'Ingresá tu nombre y apellido.';
    }

    const dniClean = data.dni.replace(/\D/g, '');
    if (dniClean.length < 7 || dniClean.length > 8) {
      nextErrors.dni = 'Ingresá un DNI válido (7 u 8 dígitos).';
    } else if (getSavedLeads().some((l) => l.dni === dniClean)) {
      nextErrors.dni = 'Este DNI ya está registrado en el sorteo.';
    }

    const phoneClean = data.whatsapp.replace(/\D/g, '');
    if (phoneClean.length < 8) {
      nextErrors.whatsapp = 'Ingresá un número de WhatsApp válido.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      nextErrors.email = 'Ingresá un correo electrónico válido.';
    }

    if (!data.zona) {
      nextErrors.zona = 'Seleccioná tu zona.';
    }

    if (!data.bases) {
      nextErrors.bases = 'Debés aceptar las Bases y Condiciones.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      nombre: form.nombre.trim(),
      dni: form.dni.replace(/\D/g, ''),
      whatsapp: form.whatsapp.trim(),
      email: form.email.trim().toLowerCase(),
      zona: form.zona,
      bases: form.bases,
      codigo: generateCode(),
      fechaRegistro: new Date().toISOString(),
      origen: window.location.href,
    };

    if (!validate(payload)) return;

    setLoading(true);
    try {
      if (WEBHOOK_URL) {
        const res = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Error al enviar al servidor');
      } else {
        await new Promise((r) => setTimeout(r, 550));
      }

      saveLeadLocally(payload);
      setSubmittedLead(payload);
      setCopied(false);
      onSuccess?.();
    } catch (err) {
      console.error(err);
      setErrors({ bases: 'Hubo un problema al registrar tus datos. Intentá nuevamente.' });
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyCode() {
    if (!submittedLead) return;
    try {
      await navigator.clipboard.writeText(submittedLead.codigo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedLead(null);
    setCopied(false);
  }

  return (
    <motion.div
      className="form-card"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="form-progress-track" aria-hidden="true">
        <motion.div
          className="form-progress-bar"
          initial={{ width: 0 }}
          animate={{ width: submittedLead ? '100%' : `${progress}%` }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <AnimatePresence mode="wait">
        {submittedLead ? (
          <motion.div
            key="success"
            className="success-state"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="success-badge-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <span className="success-kicker">INSCRIPCIÓN CONFIRMADA</span>
            <h2>¡YA ESTÁS ADENTRO!</h2>
            <p className="success-name">
              Mucha suerte, <strong>{submittedLead.nombre.split(' ')[0]}</strong>.
            </p>

            <div className="ticket-code-box">
              <span className="code-label">TU CÓDIGO DE PARTICIPACIÓN</span>
              <span className="code-value">{submittedLead.codigo}</span>
              <button
                type="button"
                className="btn-copy-code"
                onClick={handleCopyCode}
              >
                {copied ? 'Código copiado ✓' : 'Copiar código'}
              </button>
            </div>

            <p className="success-info">
              Guardá tu código. Anunciaremos al ganador en las redes oficiales de{' '}
              <strong>Mi Gusto</strong> y te contactaremos por WhatsApp y Email.
            </p>

            <div className="success-actions">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Ya estoy participando en el sorteo de Mi Gusto por 4 entradas para ver a Boca en La Bombonera. Sumate acá: ${window.location.href}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-submit"
              >
                <span>COMPARTIR POR WHATSAPP</span>
              </a>

              <a
                href="https://www.instagram.com/migustoar/?hl=es"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-instagram-follow"
              >
                Seguir a @migustoar en Instagram
              </a>

              <button type="button" className="btn-text-subtle" onClick={handleReset}>
                Registrar otro DNI
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="form-header">
              <div className="form-header-top">
                <span className="form-kicker">ANOTATE EN 45 SEG</span>
                <span className="form-pct">{progress}%</span>
              </div>
              <h2>Participá por las 4 plateas</h2>
              <p>Completá tus datos reales para validar tu identidad si salís sorteado.</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className={`field ${errors.nombre ? 'has-error' : ''}`}>
                  <label htmlFor="nombre">
                    Nombre y Apellido <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="Ej: Juan Pérez"
                    autoComplete="name"
                    required
                  />
                  {errors.nombre && <span className="error-msg">{errors.nombre}</span>}
                </div>
              </div>

              <div className="form-row two-cols">
                <div className={`field ${errors.dni ? 'has-error' : ''}`}>
                  <label htmlFor="dni">
                    DNI <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="dni"
                    name="dni"
                    inputMode="numeric"
                    value={form.dni}
                    onChange={handleChange}
                    placeholder="38123456"
                    maxLength={10}
                    required
                  />
                  {errors.dni && <span className="error-msg">{errors.dni}</span>}
                </div>

                <div className={`field ${errors.whatsapp ? 'has-error' : ''}`}>
                  <label htmlFor="whatsapp">
                    WhatsApp <span className="req">*</span>
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={form.whatsapp}
                    onChange={handleChange}
                    placeholder="11 5555-1234"
                    autoComplete="tel"
                    required
                  />
                  {errors.whatsapp && <span className="error-msg">{errors.whatsapp}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="email">
                    Correo electrónico <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tuemail@ejemplo.com"
                    autoComplete="email"
                    required
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className={`field ${errors.zona ? 'has-error' : ''}`}>
                  <span className="field-label">
                    Zona / Localidad <span className="req">*</span>
                  </span>
                  <div className="zona-pills" role="radiogroup" aria-label="Zona o Localidad">
                    {ZONAS.map((z) => (
                      <button
                        key={z}
                        type="button"
                        role="radio"
                        aria-checked={form.zona === z}
                        className={`zona-pill ${form.zona === z ? 'active' : ''}`}
                        onClick={() => handleSelectZona(z)}
                      >
                        {z}
                      </button>
                    ))}
                  </div>
                  {errors.zona && <span className="error-msg">{errors.zona}</span>}
                </div>
              </div>

              <div className="form-row">
                <label className="checkbox-field">
                  <input
                    type="checkbox"
                    id="bases"
                    name="bases"
                    checked={form.bases}
                    onChange={handleChange}
                    required
                  />
                  <span>
                    Acepto las{' '}
                    <button type="button" className="link-btn" onClick={onOpenBases}>
                      Bases y Condiciones
                    </button>{' '}
                    y autorizo a Mi Gusto a contactarme por este sorteo.
                  </span>
                </label>
                {errors.bases && <span className="error-msg">{errors.bases}</span>}
              </div>

              <motion.button
                type="submit"
                className={`btn-submit ${loading ? 'loading' : ''}`}
                disabled={loading}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
              >
                <span className="btn-shine" aria-hidden="true" />
                <span className="btn-text">QUIERO MIS 4 ENTRADAS</span>
                <span className="btn-loader" aria-hidden="true" />
              </motion.button>

              <p className="form-footnote">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Tus datos están protegidos · Sin obligación de compra</span>
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
