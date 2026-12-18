/**
 * MI GUSTO × BOCA JUNIORS — GOOGLE APPS SCRIPT (BACKEND PARA GOOGLE SHEETS)
 *
 * INSTRUCCIONES:
 * 1. Creá un Google Sheet nuevo.
 * 2. Andá a Extensiones → Apps Script.
 * 3. Pegá este código y guardá.
 * 4. Cambiá ADMIN_SECRET por tu clave privada.
 * 5. Tocá "Implementar" → "Nueva implementación" → Tipo: "Aplicación web":
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 6. Copiá la URL terminada en /exec y pegala en .env como VITE_SHEETS_WEBAPP_URL.
 */

const SHEET_NAME = 'Participantes';
const ADMIN_SECRET = 'MI_GUSTO_BOCA_2026'; // ⚠️ Cambiá esta clave antes de publicar

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Fecha',
      'Nombre',
      'DNI',
      'Telefono',
      'Email',
      'Sucursal',
      'Codigo',
    ]);
    sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * POST: Registrar nuevo participante
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const data = JSON.parse(e.postData.contents || '{}');
    const dni = String(data.dni || '').replace(/\D/g, '');

    if (!data.nombre || !dni || !data.telefono || !data.email || !data.sucursal) {
      return jsonResponse({ ok: false, error: 'Faltan campos obligatorios.' });
    }

    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();

    // Búsqueda rápida de DNI duplicado en columna C (DNI)
    if (lastRow > 1) {
      const dniRange = sheet.getRange(2, 3, lastRow - 1, 1);
      const found = dniRange.createTextFinder(dni).matchEntireCell(true).findNext();
      if (found) {
        return jsonResponse({
          ok: false,
          code: 'DUPLICATE_DNI',
          error: 'Este DNI ya está registrado en el sorteo.',
        });
      }
    }

    sheet.appendRow([
      data.fechaRegistro || new Date().toISOString(),
      data.nombre,
      dni,
      String(data.telefono),
      String(data.email).toLowerCase(),
      String(data.sucursal),
      String(data.codigo || ''),
    ]);

    return jsonResponse({ ok: true, codigo: data.codigo });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/**
 * GET: Consultas del panel /ganador (protegidas con ADMIN_SECRET)
 * - ?action=count&secret=...
 * - ?action=draw&secret=...&cantidad=3
 */
function doGet(e) {
  const params = (e && e.parameter) || {};
  const action = params.action || '';
  const secret = params.secret || '';

  if (secret !== ADMIN_SECRET) {
    return jsonResponse({ ok: false, error: 'Clave de administrador incorrecta.' });
  }

  const sheet = getOrCreateSheet();
  const total = Math.max(0, sheet.getLastRow() - 1);

  if (action === 'count') {
    return jsonResponse({ ok: true, total: total });
  }

  if (action === 'draw') {
    if (total === 0) {
      return jsonResponse({ ok: true, winners: [] });
    }

    const cantidad = Math.max(1, Math.min(Number(params.cantidad) || 3, Math.min(10, total)));
    const pickedRows = {};
    const winners = [];

    // Elegimos índices de fila al azar sin leer toda la planilla en memoria
    while (winners.length < cantidad) {
      const rowNum = 2 + Math.floor(Math.random() * total);
      if (pickedRows[rowNum]) continue;
      pickedRows[rowNum] = true;

      const row = sheet.getRange(rowNum, 1, 1, 7).getValues()[0];
      winners.push({
        fechaRegistro: row[0],
        nombre: String(row[1] || ''),
        dni: String(row[2] || ''),
        telefono: String(row[3] || ''),
        email: String(row[4] || ''),
        sucursal: String(row[5] || ''),
        codigo: String(row[6] || ''),
      });
    }

    // Muestra de hasta 80 nombres reales al azar para la animación de ruleta en /ganador
    const pool = [];
    const poolLimit = Math.min(80, total);
    const step = Math.max(1, Math.floor(total / poolLimit));
    for (let i = 0; i < poolLimit; i++) {
      const r = 2 + ((i * step + Math.floor(Math.random() * step)) % total);
      const vals = sheet.getRange(r, 2, 1, 6).getValues()[0];
      pool.push({
        nombre: String(vals[0] || ''),
        codigo: String(vals[5] || ''),
      });
    }

    return jsonResponse({ ok: true, total: total, winners: winners, pool: pool });
  }

  return jsonResponse({ ok: false, error: 'Acción no válida.' });
}
