import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  isSheetsConfigured,
  obtenerTotalParticipantes,
  sortearGanadores,
} from '../lib/sheets.js';
import { launchConfetti } from '../utils/confetti.js';

const STORAGE_KEY = 'mg_sorteo_boca_leads_v1';
const ADMIN_SECRET_KEY = 'mg_sorteo_boca_admin_secret_v1';
const BASE_URL = import.meta.env.BASE_URL || '/';

function getLocalLeads() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function pickRandomLocal(leads, count) {
  const pool = [...leads];
  const result = [];
  const total = Math.min(count, pool.length);
  for (let i = 0; i < total; i++) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    const idx = arr[0] % pool.length;
    result.push(pool.splice(idx, 1)[0]);
  }
  return {
    winners: result,
    pool: leads.slice(0, 80).map((l) => ({ nombre: l.nombre, codigo: l.codigo })),
  };
}

function maskDni(dni = '') {
  if (dni.length < 4) return '••••';
  return `••••${dni.slice(-3)}`;
}

export default function GanadorPage() {
  const [secret, setSecret] = useState(() => {
    try {
      return localStorage.getItem(ADMIN_SECRET_KEY) || '';
    } catch {
      return '';
    }
  });
  const [authorized, setAuthorized] = useState(!isSheetsConfigured);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [totalParticipantes, setTotalParticipantes] = useState(() =>
    isSheetsConfigured ? null : getLocalLeads().length
  );
  const [ganadoresCount, setGanadoresCount] = useState(4);
  const [suplentesCount, setSuplentesCount] = useState(4);
  const [hidePrivate, setHidePrivate] = useState(true);

  const [rouletteItem, setRouletteItem] = useState(null);
  const [roulettePhase, setRoulettePhase] = useState(''); // 'fast' | 'slow' | ''
  const [drawing, setDrawing] = useState(false);
  const [drawError, setDrawError] = useState('');
  const [results, setResults] = useState([]);

  const confettiRef = useRef(null);

  // Auto-login si la clave ya estaba guardada en localStorage
  useEffect(() => {
    if (!isSheetsConfigured || authorized) return;
    const saved = secret.trim();
    if (!saved) return;

    let cancelled = false;
    setAuthLoading(true);
    obtenerTotalParticipantes(saved)
      .then((total) => {
        if (cancelled) return;
        setTotalParticipantes(total);
        setAuthorized(true);
      })
      .catch(() => {
        if (cancelled) return;
        try {
          localStorage.removeItem(ADMIN_SECRET_KEY);
        } catch {}
        setSecret('');
      })
      .finally(() => {
        if (!cancelled) setAuthLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    const cleanSecret = secret.trim();
    if (!cleanSecret) {
      setAuthError('Ingresá la clave de administrador.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      const total = await obtenerTotalParticipantes(cleanSecret);
      try {
        localStorage.setItem(ADMIN_SECRET_KEY, cleanSecret);
      } catch {}
      setTotalParticipantes(total);
      setAuthorized(true);
    } catch (err) {
      setAuthError(err.message || 'Clave incorrecta.');
    } finally {
      setAuthLoading(false);
    }
  }

  async function runRouletteAnimation(pool, finalWinner) {
    const items =
      pool && pool.length > 0
        ? pool
        : [{ nombre: finalWinner.nombre, codigo: finalWinner.codigo }];

    // 48 pasos: empieza muy rápido (45ms) y frena progresivamente hasta 340ms
    const totalTicks = 48;
    for (let i = 0; i < totalTicks; i++) {
      const progress = i / (totalTicks - 1);
      const isSlow = progress > 0.68;
      setRoulettePhase(isSlow ? 'slow' : 'fast');

      const item =
        i === totalTicks - 1
          ? { nombre: finalWinner.nombre, codigo: finalWinner.codigo }
          : items[i % items.length];

      setRouletteItem(item);

      // Curva cúbica de desaceleración tipo ruleta real
      const delay = Math.round(45 + Math.pow(progress, 3) * 310);
      await new Promise((r) => setTimeout(r, delay));
    }

    // Pausa dramática breve sobre el primer ganador antes de abrir todos los resultados
    await new Promise((r) => setTimeout(r, 450));
    setRouletteItem(null);
    setRoulettePhase('');
  }

  async function handleDraw() {
    setDrawError('');
    setResults([]);
    setDrawing(true);

    const cantidad = ganadoresCount + suplentesCount;

    try {
      const { winners, pool } = isSheetsConfigured
        ? await sortearGanadores(secret.trim(), cantidad)
        : pickRandomLocal(getLocalLeads(), cantidad);

      if (!winners || winners.length === 0) {
        setDrawError('No hay participantes registrados todavía.');
        return;
      }

      // Mezclamos el pool con los ganadores para que pasen nombres reales
      const combinedPool = [...pool, ...winners].filter((x) => x && x.nombre);
      await runRouletteAnimation(combinedPool, winners[0]);

      setResults(winners);
      launchConfetti(confettiRef.current);
    } catch (err) {
      setRouletteItem(null);
      setRoulettePhase('');
      setDrawError(err.message || 'Error al realizar el sorteo.');
    } finally {
      setDrawing(false);
    }
  }

  const ganadores = results.slice(0, ganadoresCount);
  const suplentes = results.slice(ganadoresCount);

  return (
    <div className="ganador-page">
      <header className="ganador-header">
        <a href={BASE_URL} className="ganador-brand" aria-label="Volver a la landing">
          <img
            src={`${BASE_URL}assets/logo-mi-gusto-negro.webp`}
            alt="Mi Gusto"
            className="ganador-logo"
          />
        </a>
        <span className="ganador-pill">
          {isSheetsConfigured ? 'SORTEO OFICIAL · EN VIVO' : 'MODO DEMO (LOCALSTORAGE)'}
        </span>
      </header>

      <main className="ganador-main">
        {!authorized ? (
          <div className="ganador-card ganador-login">
            <span className="ganador-kicker">PANEL PRIVADO · /LADESPEDIDA/GANADOR</span>
            <h1>Sorteo “Despedida de una leyenda”</h1>
            <p>Ingresá la clave de administrador para acceder al sorteador.</p>

            <form onSubmit={handleLogin} className="ganador-login-form">
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Clave de administrador"
                autoFocus
              />
              {authError && <span className="ganador-error">{authError}</span>}
              <button type="submit" className="ganador-btn-primary" disabled={authLoading}>
                {authLoading ? 'Verificando...' : 'Ingresar al sorteador'}
              </button>
            </form>
          </div>
        ) : (
          <div className="ganador-stage">
            <div className="ganador-topbar">
              <div>
                <span className="ganador-kicker">MI GUSTO · ADIÓS APACHE</span>
                <h1>Elección de Ganadores</h1>
              </div>

              <div className="ganador-stat">
                <span className="ganador-stat-label">PARTICIPANTES</span>
                <strong className="ganador-stat-value">
                  {totalParticipantes !== null
                    ? totalParticipantes.toLocaleString('es-AR')
                    : '—'}
                </strong>
              </div>
            </div>

            <div className="ganador-controls">
              <label className="ganador-select-wrap">
                <span>Ganadores:</span>
                <select
                  value={ganadoresCount}
                  onChange={(e) => setGanadoresCount(Number(e.target.value))}
                  disabled={drawing}
                >
                  <option value={1}>1 ganador</option>
                  <option value={2}>2 ganadores</option>
                  <option value={4}>4 ganadores (Bases)</option>
                </select>
              </label>

              <label className="ganador-select-wrap">
                <span>Suplentes:</span>
                <select
                  value={suplentesCount}
                  onChange={(e) => setSuplentesCount(Number(e.target.value))}
                  disabled={drawing}
                >
                  <option value={0}>Sin suplentes</option>
                  <option value={2}>2 suplentes</option>
                  <option value={4}>4 suplentes (Bases)</option>
                </select>
              </label>

              <label className="ganador-toggle">
                <input
                  type="checkbox"
                  checked={hidePrivate}
                  onChange={(e) => setHidePrivate(e.target.checked)}
                />
                <span>Modo En Vivo (ocultar DNI, tel y email)</span>
              </label>

              <button
                type="button"
                className="ganador-btn-primary"
                onClick={handleDraw}
                disabled={drawing || totalParticipantes === 0}
              >
                {drawing
                  ? 'Sorteando...'
                  : results.length > 0
                  ? 'Volver a sortear'
                  : 'SORTEAR GANADORES'}
              </button>
            </div>

            {drawError && <p className="ganador-error">{drawError}</p>}

            <AnimatePresence mode="wait">
              {rouletteItem && (
                <motion.div
                  key="roulette-stage"
                  className={`roulette-box ${roulettePhase === 'slow' ? 'is-slow' : ''}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="roulette-status">
                    {roulettePhase === 'slow'
                      ? '🔥 FRENANDO...'
                      : `🎲 MEZCLANDO ${
                          totalParticipantes
                            ? totalParticipantes.toLocaleString('es-AR')
                            : ''
                        } PARTICIPANTES...`}
                  </span>

                  <div className="roulette-window">
                    <div className="roulette-name">{rouletteItem.nombre}</div>
                    {rouletteItem.codigo && (
                      <div className="roulette-code">{rouletteItem.codigo}</div>
                    )}
                  </div>
                </motion.div>
              )}

              {ganadores.length > 0 && !rouletteItem && (
                <motion.div
                  key="winner-box"
                  className="ganador-results"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="ganador-suplentes-grid" style={{ marginBottom: 28 }}>
                    {ganadores.map((g, idx) => (
                      <div
                        key={g.codigo || idx}
                        className="ganador-winner-card"
                        style={{ marginBottom: 0 }}
                      >
                        <span className="ganador-crown">🏆 GANADOR #{idx + 1}</span>
                        <h2 className="ganador-name" style={{ fontSize: '1.65rem' }}>
                          {g.nombre}
                        </h2>
                        <div className="ganador-code" style={{ fontSize: '1.15rem' }}>
                          {g.codigo}
                        </div>

                        <div className="ganador-meta">
                          {g.sucursal && (
                            <span>
                              <strong>Sucursal:</strong> {g.sucursal}
                            </span>
                          )}
                          <span>
                            <strong>DNI:</strong> {hidePrivate ? maskDni(g.dni) : g.dni}
                          </span>
                          {!hidePrivate && (
                            <>
                              <span>
                                <strong>Tel:</strong> {g.telefono}
                              </span>
                              <span>
                                <strong>Email:</strong> {g.email}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {suplentes.length > 0 && (
                    <div className="ganador-suplentes">
                      <h3>Suplentes</h3>
                      <div className="ganador-suplentes-grid">
                        {suplentes.map((s, idx) => (
                          <div key={s.codigo || idx} className="ganador-suplente-card">
                            <span className="suplente-badge">Suplente #{idx + 1}</span>
                            <strong>{s.nombre}</strong>
                            <span className="suplente-code">{s.codigo}</span>
                            {s.sucursal && (
                              <span className="suplente-meta">Sucursal: {s.sucursal}</span>
                            )}
                            <span className="suplente-meta">
                              DNI: {hidePrivate ? maskDni(s.dni) : s.dni}
                            </span>
                            {!hidePrivate && (
                              <span className="suplente-meta">
                                {s.telefono} · {s.email}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </main>

      <canvas id="confetti-canvas" ref={confettiRef} aria-hidden="true" />
    </div>
  );
}
