/* ============================================================
   storage.js – Zustand, localStorage, Datums- und Zahlenhilfen
   ============================================================ */

const KEY = 'klr_lernapp_v1';

const DEFAULTS = {
  start: '2026-08-11',
  klausur: '2026-09-08',
  theme: 'dark',
  done: {},          // { "0": true, ... }  Lerntag erledigt
  stats: {},         // { genId: { versuche, richtig, felderGesamt, felderRichtig } }
  journal: [],       // [{ id, datum, thema, kategorie, text }]
  cards: {},         // { kartenIndex: { box, last } }
  timerMin: 45
};

let S = load();
let SPEICHER_OK = pruefeSpeicher();

/* Manche Browser sperren localStorage bei direkt geöffneten Dateien (file://).
   Dann läuft die App weiter, der Fortschritt gilt aber nur für diese Sitzung. */
function pruefeSpeicher() {
  try {
    localStorage.setItem('__klr_test__', '1');
    localStorage.removeItem('__klr_test__');
    return true;
  } catch (e) { return false; }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULTS));
    return Object.assign(JSON.parse(JSON.stringify(DEFAULTS)), JSON.parse(raw));
  } catch (e) {
    console.warn('Konnte gespeicherten Fortschritt nicht lesen:', e);
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { console.warn('Speichern fehlgeschlagen:', e); }
}

function resetAll() {
  S = JSON.parse(JSON.stringify(DEFAULTS));
  save();
}

/* ---------- Datum ---------- */
const WOCHENTAG = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

function parseISO(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function toISO(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function addDays(d, n) {
  const x = new Date(d.getTime());
  x.setDate(x.getDate() + n);
  return x;
}
function datumFuer(off) {
  return addDays(parseISO(S.start), off);
}
function fmtDatum(d) {
  return WOCHENTAG[d.getDay()] + ' ' + String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.';
}
function fmtDatumLang(d) {
  return WOCHENTAG[d.getDay()] + ', ' + String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
}
function heute() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
function tageBis(iso) {
  return Math.round((parseISO(iso) - heute()) / 86400000);
}
/* Index des heutigen Lerntags, oder -1 */
function heutigerTag() {
  const diff = Math.round((heute() - parseISO(S.start)) / 86400000);
  return (diff >= 0 && diff <= 27) ? diff : -1;
}

/* ---------- Zahlen ---------- */
/* Akzeptiert 1.234,56 · 1234,56 · 1234.56 · 1 234,56 · -1.234 */
function parseZahl(txt) {
  if (txt === null || txt === undefined) return NaN;
  let s = String(txt).trim().replace(/[€%\s ]/g, '');
  if (!s) return NaN;
  const hatKomma = s.indexOf(',') >= 0;
  const hatPunkt = s.indexOf('.') >= 0;
  if (hatKomma && hatPunkt) {
    s = s.replace(/\./g, '').replace(',', '.');           // 1.234,56
  } else if (hatKomma) {
    s = s.replace(',', '.');                               // 1234,56
  } else if (hatPunkt) {
    if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); // 1.234 = Tausender
  }
  const n = Number(s);
  return isFinite(n) ? n : NaN;
}
