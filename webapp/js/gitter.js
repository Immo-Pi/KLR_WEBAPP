/* ============================================================
   gitter.js – Zellenhelfer und Formatierung für die Aufgabengitter
   Jede Aufgabe liefert `gitter: [ {titel, hinweis, kopf, zeilen} ]`
   ============================================================ */

/* ---------- Zufall und Formatierung ---------- */
const R = {
  int: (a, b) => Math.floor(Math.random() * (b - a + 1)) + a,
  step: (a, b, s) => (Math.floor(Math.random() * ((b - a) / s + 1)) * s) + a,
  pick: arr => arr[Math.floor(Math.random() * arr.length)],
  shuffle: arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
};
const r2 = n => Math.round(n * 100) / 100;
const nf = (n, d = 2) => Number(n).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
const eur = (n, d = 2) => nf(n, d) + ' €';
const pct = (n, d = 2) => nf(n, d) + ' %';

/* ---------- Kopfzeilen ---------- */
/* H(Text, colspan, rowspan, Klasse) */
const H = (t, cs, rs, cls) => ({ t, cs: cs || 1, rs: rs || 1, cls: cls || '' });

/* ---------- Zellen ---------- */
/* T   vorgegebener Text (nicht editierbar)
   N   vorgegebene Zahl
   IN  Eingabefeld mit Zahlenlösung           – Toleranz 0,51 (Beträge)
   INP Eingabefeld für Prozentwerte           – Toleranz 0,06
   INE Eingabefeld für Stück-/Einheitswerte   – Toleranz 0,011
   NIX Eingabefeld, das LEER bleiben muss     – klausurstreng
   SEL Auswahlfeld
   X   gesperrte Zelle (kein Eingabefeld)                                */
const T   = (t, cls) => ({ t: t, cls: cls || '' });
const N   = (v, d)   => ({ t: nf(v, d === undefined ? 0 : d), cls: 'num' });
const IN  = (k, sol, tol) => ({ k, sol: (sol === null || sol === undefined) ? null : r2(sol), tol: tol || 0.51 });
const INP = (k, sol) => IN(k, sol, 0.06);
const INE = (k, sol) => IN(k, sol, 0.011);
const NIX = k => ({ k, sol: null });
const SEL = (k, sol, opts) => ({ k, sol, opts });
const X   = () => ({ x: true });

/* Zeile: Z(Beschriftung, [Zellen], Klasse)
   Klassen: 'sum' (Summenzeile), 'erg' (Ergebniszeile), 'abschluss' */
const Z = (label, zellen, cls) => ({ label, zellen, cls: cls || '' });

/* ---------- Saldo-Logik für Kontenform ----------
   Der Saldo wird immer auf der KLEINEREN Seite eingetragen,
   danach sind beide Abschlusssummen gleich.
   Rückgabe: { links, rechts, abschluss }  (null = Feld bleibt leer)   */
function saldo(links, rechts) {
  const d = r2(rechts - links);
  if (Math.abs(d) < 0.005) return { links: null, rechts: null, abschluss: r2(links) };
  return d > 0
    ? { links: d, rechts: null, abschluss: r2(rechts) }
    : { links: null, rechts: -d, abschluss: r2(links) };
}

/* Baut aus einer Kontenform-Spalte die drei Abschlusszeilen-Zellen */
function saldoZellen(praefix, links, rechts) {
  const s = saldo(links, rechts);
  return {
    summe: [IN(praefix + '_sl', links), IN(praefix + '_sr', rechts)],
    saldo: [IN(praefix + '_dl', s.links), IN(praefix + '_dr', s.rechts)],
    abschluss: [IN(praefix + '_al', s.abschluss), IN(praefix + '_ar', s.abschluss)],
    ergebnis: r2(rechts - links)
  };
}

/* Einfaches Schema-Gitter: Zeilen aus [Beschriftung, Lösung] */
function schema(titel, hinweis, zeilen, praefix, spalte) {
  return {
    titel, hinweis,
    kopf: [[H('Position'), H(spalte || 'Betrag in €', 1, 1, 'num')]],
    zeilen: zeilen.map((z, i) => Z(z[0],
      [z[1] === undefined ? X() : (z[2] === 'p' ? INP(praefix + i, z[1]) : z[2] === 'e' ? INE(praefix + i, z[1]) : IN(praefix + i, z[1]))],
      z[3] || ''))
  };
}

if (typeof module !== 'undefined') module.exports = { R, r2, nf, eur, pct, H, T, N, IN, INP, INE, NIX, SEL, X, Z, saldo, saldoZellen, schema };
