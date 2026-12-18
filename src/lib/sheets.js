const BASE_URL = import.meta.env.BASE_URL || '/';
const directUrl = (import.meta.env.VITE_SHEETS_WEBAPP_URL || '').trim();

// En producción (DonWeb/Ferozo) usamos el proxy PHP del mismo dominio (0 problemas de CORS).
// En desarrollo local (vite dev) usamos directo la URL de Apps Script.
const endpointUrl = import.meta.env.PROD ? `${BASE_URL}api.php` : directUrl;

export const isSheetsConfigured = Boolean(endpointUrl);

export async function insertParticipante(payload) {
  const res = await fetch(endpointUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error('Error de conexión con Google Sheets');
  }

  const data = await res.json();
  if (!data.ok) {
    const err = new Error(data.error || 'No se pudo registrar el participante.');
    if (data.code) err.code = data.code;
    throw err;
  }

  return data;
}

export async function obtenerTotalParticipantes(secret) {
  const url = `${endpointUrl}?action=count&secret=${encodeURIComponent(secret)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error de conexión con Google Sheets');

  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'Clave incorrecta');
  return data.total;
}

export async function sortearGanadores(secret, cantidad = 8) {
  const url = `${endpointUrl}?action=draw&secret=${encodeURIComponent(secret)}&cantidad=${cantidad}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error de conexión con Google Sheets');

  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'Error al realizar el sorteo');
  return {
    winners: data.winners || [],
    pool: data.pool || [],
  };
}
