import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const STORAGE_KEY = 'mg_sorteo_boca_leads_v1';
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || '';

const SUCURSALES = [
  'Ballester',
  'Balvanera',
  'Barrancas de Belgrano',
  'Caballito',
  'Belgrano',
  'Bella Vista',
  'Campana',
  'Cañitas',
  'Del Viso',
  'Devoto',
  'Don Torcuato',
  'Escobar',
  'Floresta',
  'Florida',
  'Gral. Pacheco',
  'Hurlingham',
  'Ituzaingó',
  'José C. Paz',
  'Los Polvorines',
  'Martinez',
  'Maschwitz',
  'Mataderos',
  'Merlo',
  'Moreno',
  'Muñiz',
  'Munro',
  'Palermo',
  'Paternal',
  'Pilar Centro',
  'Pilar Cruce Derqui',
  'Puerto Madero',
  'San Fernando',
  'San Martin',
  'San Miguel',
  'Tigre',
  'Tortugas Norte',
  'Villa Adelina',
  'Villa Crespo',
  'Villa Urquiza',
  'Vicente Lopez',
];

const INITIAL_FORM = {
  nombre: '',
  dni: '',
  telefono: '',
  email: '',
  sucursal: '',
  mayorEdad: false,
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
  const [sucursalOpen, setSucursalOpen] = useState(false);
  const sucursalRef = useRef(null);

  useEffect(() => {
    if (!sucursalOpen) return;
    function handleOutside(e) {
      if (sucursalRef.current && !sucursalRef.current.contains(e.target)) {
        setSucursalOpen(false);
      }
    }
    function handleKey(e) {
      if (e.key === 'Escape') setSucursalOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [sucursalOpen]);

  function handleSelectSucursal(sucursal) {
    setForm((prev) => ({ ...prev, sucursal }));
    setSucursalOpen(false);
    if (errors.sucursal) {
      setErrors((prev) => ({ ...prev, sucursal: '' }));
    }
  }

  useEffect(() => {
    if (basesAcceptSignal <= 0) return;
    setForm((prev) => ({ ...prev, bases: true }));
    setErrors((prev) => (prev.bases ? { ...prev, bases: '' } : prev));
  }, [basesAcceptSignal]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    let nextVal = type === 'checkbox' ? checked : value;
    if (name === 'dni') {
      nextVal = value.replace(/\D/g, '').slice(0, 8);
    } else if (name === 'telefono') {
      nextVal = value.replace(/[^\d+\-\s]/g, '').slice(0, 18);
    }
    setForm((prev) => ({ ...prev, [name]: nextVal }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function getFieldError(name, value, checkDuplicateDni = true) {
    if (name === 'nombre') {
      if (!value || value.trim().length < 3) return 'Ingresá tu nombre y apellido.';
    } else if (name === 'dni') {
      const dniClean = String(value || '').replace(/\D/g, '');
      if (dniClean.length < 7 || dniClean.length > 8) {
        return 'Ingresá un DNI válido (7 u 8 dígitos).';
      }
      if (checkDuplicateDni && getSavedLeads().some((l) => l.dni === dniClean)) {
        return 'Este DNI ya está registrado en el sorteo.';
      }
    } else if (name === 'telefono') {
      const phoneClean = String(value || '').replace(/\D/g, '');
      if (phoneClean.length < 10 || phoneClean.length > 15) {
        return 'Ingresá un teléfono válido (ej: 11 5555-1234).';
      }
    } else if (name === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim())) {
        return 'Ingresá un correo electrónico válido.';
      }
    } else if (name === 'sucursal') {
      if (!value) return 'Seleccioná una sucursal.';
    } else if (name === 'mayorEdad') {
      if (!value) return 'Debés confirmar que sos mayor de 18 años.';
    } else if (name === 'bases') {
      if (!value) return 'Debés aceptar los Términos y condiciones.';
    }
    return '';
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    const msg = getFieldError(name, value);
    if (msg) {
      setErrors((prev) => ({ ...prev, [name]: msg }));
    }
  }

  function validate(data) {
    const nextErrors = {};
    const fields = ['nombre', 'dni', 'telefono', 'email', 'sucursal', 'mayorEdad', 'bases'];
    for (const field of fields) {
      const msg = getFieldError(field, data[field]);
      if (msg) nextErrors[field] = msg;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      nombre: form.nombre.trim(),
      dni: form.dni.replace(/\D/g, ''),
      telefono: form.telefono.trim(),
      email: form.email.trim().toLowerCase(),
      sucursal: form.sucursal,
      mayorEdad: form.mayorEdad,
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
      className="ref-form-card"
      initial={{ opacity: 0, y: 56 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence mode="wait">
        {submittedLead ? (
          <motion.div
            key="success"
            className="success-state"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="success-badge-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3>¡Ya estás participando!</h3>
            <p className="success-name">
              Mucha suerte, <strong>{submittedLead.nombre.split(' ')[0]}</strong>.
            </p>
            <div className="ticket-code-box">
              <span className="code-label">TU CÓDIGO DE PARTICIPACIÓN</span>
              <span className="code-value">{submittedLead.codigo}</span>
              <button type="button" className="btn-copy-code" onClick={handleCopyCode}>
                {copied ? 'Código copiado ✓' : 'Copiar código'}
              </button>
            </div>
            <div className="success-actions">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Ya estoy participando en el sorteo Experiencia MG Lover de Mi Gusto. Sumate acá: ${window.location.href}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-gold"
              >
                <span>COMPARTIR POR WHATSAPP</span>
                <span aria-hidden="true">→</span>
              </a>
              <button type="button" className="btn-text-subtle" onClick={handleReset}>
                Registrar otro DNI
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="ref-form-title">Completá y participá</h2>

            <form onSubmit={handleSubmit} noValidate>
              <div className={`ref-field ${errors.nombre ? 'has-error' : ''}`}>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Nombre y apellido"
                  aria-label="Nombre y apellido"
                  autoComplete="name"
                  required
                />
                {errors.nombre && <span className="ref-error">{errors.nombre}</span>}
              </div>

              <div className={`ref-field ${errors.dni ? 'has-error' : ''}`}>
                <input
                  type="text"
                  id="dni"
                  name="dni"
                  inputMode="numeric"
                  value={form.dni}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="DNI"
                  aria-label="DNI"
                  maxLength={8}
                  required
                />
                {errors.dni && <span className="ref-error">{errors.dni}</span>}
              </div>

              <div className={`ref-field ${errors.telefono ? 'has-error' : ''}`}>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  inputMode="tel"
                  value={form.telefono}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Teléfono"
                  aria-label="Teléfono"
                  autoComplete="tel"
                  maxLength={18}
                  required
                />
                {errors.telefono && <span className="ref-error">{errors.telefono}</span>}
              </div>

              <div className={`ref-field ${errors.email ? 'has-error' : ''}`}>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Email"
                  aria-label="Email"
                  autoComplete="email"
                  required
                />
                {errors.email && <span className="ref-error">{errors.email}</span>}
              </div>

              <div className={`ref-field ref-select-wrap ${errors.sucursal ? 'has-error' : ''}`} ref={sucursalRef}>
                <button
                  type="button"
                  id="sucursal"
                  className={`ref-select-trigger ${form.sucursal ? '' : 'is-placeholder'} ${sucursalOpen ? 'is-open' : ''}`}
                  aria-haspopup="listbox"
                  aria-expanded={sucursalOpen}
                  aria-label="Sucursal"
                  onClick={() => setSucursalOpen((o) => !o)}
                >
                  <span>{form.sucursal || 'Sucursal'}</span>
                  <svg
                    className="ref-select-chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <AnimatePresence>
                  {sucursalOpen && (
                    <motion.ul
                      className="ref-select-menu"
                      role="listbox"
                      aria-label="Sucursal"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                    >
                      {SUCURSALES.map((s) => (
                        <li key={s} role="option" aria-selected={form.sucursal === s}>
                          <button
                            type="button"
                            className={`ref-select-option ${form.sucursal === s ? 'is-selected' : ''}`}
                            onClick={() => handleSelectSucursal(s)}
                          >
                            <span>{s}</span>
                            {form.sucursal === s && (
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            )}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>

                {errors.sucursal && <span className="ref-error">{errors.sucursal}</span>}
              </div>

              <label className="ref-checkbox">
                <input
                  type="checkbox"
                  id="mayorEdad"
                  name="mayorEdad"
                  checked={form.mayorEdad}
                  onChange={handleChange}
                  required
                />
                <span>Soy mayor de 18 años</span>
              </label>
              {errors.mayorEdad && (
                <span className="ref-error ref-error-block">{errors.mayorEdad}</span>
              )}

              <label className="ref-checkbox">
                <input
                  type="checkbox"
                  id="bases"
                  name="bases"
                  checked={form.bases}
                  onChange={handleChange}
                  required
                />
                <span>
                  Acepto los{' '}
                  <button type="button" className="ref-link-inline" onClick={onOpenBases}>
                    Términos y condiciones
                  </button>
                </span>
              </label>
              {errors.bases && <span className="ref-error ref-error-block">{errors.bases}</span>}

              <motion.button
                type="submit"
                className={`btn-img-cta btn-img-cta-full ${loading ? 'loading' : ''}`}
                disabled={loading}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                aria-label="Quiero participar"
              >
                <img
                  src="/assets/BOTON%20QUIERO%20PARTICIPAR.png"
                  alt="Quiero participar"
                />
              </motion.button>

              <p className="ref-form-footnote">
                Una experiencia única te está esperando.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
