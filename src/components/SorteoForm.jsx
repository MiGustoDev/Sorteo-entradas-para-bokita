import { useEffect, useState } from 'react';

const STORAGE_KEY = 'mg_sorteo_boca_leads_v1';

// Configurá acá tu webhook de N8N, Make, Google Sheets o API propia.
// También podés usar VITE_WEBHOOK_URL en un archivo .env
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || '';

const INITIAL_FORM = {
  nombre: '',
  dni: '',
  whatsapp: '',
  email: '',
  zona: '',
  empanada: '',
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

  useEffect(() => {
    if (basesAcceptSignal <= 0) return;
    setForm((prev) => ({ ...prev, bases: true }));
    setErrors((prev) => (prev.bases ? { ...prev, bases: '' } : prev));
  }, [basesAcceptSignal]);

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
      empanada: form.empanada || 'No especificada',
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
        await new Promise((r) => setTimeout(r, 600));
      }

      saveLeadLocally(payload);
      setSubmittedLead(payload);
      onSuccess?.();
    } catch (err) {
      console.error(err);
      setErrors({ bases: 'Hubo un problema al registrar tus datos. Intentá nuevamente.' });
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedLead(null);
  }

  if (submittedLead) {
    const firstName = submittedLead.nombre.split(' ')[0];
    const shareText = encodeURIComponent(
      `¡Ya estoy participando en el sorteo de Mi Gusto por 4 entradas para ver a Boca! 🥟💙💛 Sumate vos también acá: ${window.location.href}`
    );

    return (
      <div className="form-card">
        <div className="success-state">
          <div className="success-icon">🎉</div>
          <h2>¡YA ESTÁS PARTICIPANDO!</h2>
          <p className="success-name">
            Mucha suerte, <strong>{firstName}</strong>.
          </p>
          <div className="ticket-code-box">
            <span className="code-label">TU CÓDIGO DE PARTICIPACIÓN</span>
            <span className="code-value">{submittedLead.codigo}</span>
          </div>
          <p className="success-info">
            Guardá este código. Anunciaremos al ganador en las redes oficiales de{' '}
            <strong>Mi Gusto</strong> y te avisaremos por WhatsApp y Email.
          </p>
          <div className="success-actions">
            <a
              href={`https://wa.me/?text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              Compartir con amigos por WhatsApp
            </a>
            <button type="button" className="btn-secondary" onClick={handleReset}>
              Registrar otra persona
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="form-header">
        <h2>Participá ahora</h2>
        <p>Completá tus datos reales. Si ganás, te contactamos por WhatsApp y Email.</p>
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
            <span className="error-msg">{errors.nombre || ''}</span>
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
              placeholder="Ej: 38123456"
              maxLength={10}
              required
            />
            <span className="error-msg">{errors.dni || ''}</span>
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
              placeholder="Ej: 11 5555-1234"
              autoComplete="tel"
              required
            />
            <span className="error-msg">{errors.whatsapp || ''}</span>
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
            <span className="error-msg">{errors.email || ''}</span>
          </div>
        </div>

        <div className="form-row two-cols">
          <div className={`field ${errors.zona ? 'has-error' : ''}`}>
            <label htmlFor="zona">
              Zona / Localidad <span className="req">*</span>
            </label>
            <select
              id="zona"
              name="zona"
              value={form.zona}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Seleccioná tu zona
              </option>
              <option value="CABA">CABA</option>
              <option value="GBA Norte">GBA Norte</option>
              <option value="GBA Oeste">GBA Oeste</option>
              <option value="GBA Sur">GBA Sur</option>
              <option value="Interior">Interior del país</option>
            </select>
            <span className="error-msg">{errors.zona || ''}</span>
          </div>

          <div className="field">
            <label htmlFor="empanada">Tu sabor favorito</label>
            <select
              id="empanada"
              name="empanada"
              value={form.empanada}
              onChange={handleChange}
            >
              <option value="">Elegí uno (opcional)</option>
              <option value="Matambre a la Pizza">Matambre a la Pizza</option>
              <option value="Vacio y Provolone">Vacío y Provolone</option>
              <option value="Mexican Pibil Pork">Mexican Pibil Pork</option>
              <option value="Carne Cortada a Cuchillo">Carne Cortada a Cuchillo</option>
              <option value="Jamon y Queso">Jamón y Queso</option>
              <option value="Cheeseburger">Cheeseburger</option>
              <option value="Otro">Otro sabor</option>
            </select>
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
              y autorizo a Mi Gusto a contactarme por este sorteo y novedades.
            </span>
          </label>
          <span className="error-msg">{errors.bases || ''}</span>
        </div>

        <button
          type="submit"
          className={`btn-submit ${loading ? 'loading' : ''}`}
          disabled={loading}
        >
          <span className="btn-text">QUIERO MIS 4 ENTRADAS</span>
          <span className="btn-loader" aria-hidden="true" />
        </button>

        <p className="form-footnote">
          🔒 Tus datos están protegidos. Sin obligación de compra.
        </p>
      </form>
    </div>
  );
}
