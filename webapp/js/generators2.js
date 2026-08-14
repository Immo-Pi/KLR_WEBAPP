/* ============================================================
   generators2.js – Aufgabengeneratoren, Teil 2
   BAB, Kalkulation, Teilkostenrechnung, Plankostenrechnung
   ============================================================ */

/* ---------- BAB ---------- */

GEN.bab_zuschlagssaetze = () => {
  const fm = R.step(300, 700, 10) * 1000;
  const fl = R.step(180, 450, 10) * 1000;
  const mgk = Math.round(fm * R.step(8, 22, 1) / 100);
  const fgk = Math.round(fl * R.step(80, 190, 5) / 100);
  const best = R.step(-60, 60, 5) * 1000;
  const hke = fm + mgk + fl + fgk;
  const hku = hke - best;
  const vwgk = Math.round(hku * R.step(6, 16, 1) / 100);
  const vtgk = Math.round(hku * R.step(5, 14, 1) / 100);
  const sk = hku + vwgk + vtgk;

  return {
    titel: "BAB – Gemeinkostenzuschlagssätze und Selbstkosten",
    frage: `<p>Der Betriebsabrechnungsbogen weist aus: Fertigungsmaterial <b>${eur(fm, 0)}</b>, Materialgemeinkosten <b>${eur(mgk, 0)}</b>, Fertigungslöhne <b>${eur(fl, 0)}</b>, Fertigungsgemeinkosten <b>${eur(fgk, 0)}</b>, Verwaltungsgemeinkosten <b>${eur(vwgk, 0)}</b>, Vertriebsgemeinkosten <b>${eur(vtgk, 0)}</b>. Die Bestände an Fertigerzeugnissen haben sich um <b>${eur(Math.abs(best), 0)}</b> ${best >= 0 ? 'erhöht' : 'vermindert'}.</p>`,
    gitter: [{
      titel: "Selbstkosten des Umsatzes",
      hinweis: "Achte auf die Bezugsbasis: Verwaltung und Vertrieb rechnen von den Herstellkosten des UMSATZES.",
      kopf: [[H('Position'), H('Zuschlagssatz in %', 1, 1, 'num'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Fertigungsmaterial', [NIX('p0'), IN('b0', fm)]),
        Z('+ Materialgemeinkosten', [INP('p1', mgk * 100 / fm), IN('b1', mgk)]),
        Z('Fertigungslöhne', [NIX('p2'), IN('b2', fl)]),
        Z('+ Fertigungsgemeinkosten', [INP('p3', fgk * 100 / fl), IN('b3', fgk)]),
        Z('= Herstellkosten der Erzeugung', [NIX('p4'), IN('b4', hke)], 'sum'),
        Z(best >= 0 ? '− Bestandsmehrung' : '+ Bestandsminderung', [NIX('p5'), IN('b5', Math.abs(best))]),
        Z('= Herstellkosten des Umsatzes', [NIX('p6'), IN('b6', hku)], 'erg'),
        Z('+ Verwaltungsgemeinkosten', [INP('p7', vwgk * 100 / hku), IN('b7', vwgk)]),
        Z('+ Vertriebsgemeinkosten', [INP('p8', vtgk * 100 / hku), IN('b8', vtgk)]),
        Z('= Selbstkosten des Umsatzes', [NIX('p9'), IN('b9', sk)], 'abschluss')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Material- und Fertigungszuschlag", b: `MGKZ = ${nf(mgk, 0)} · 100 ÷ ${nf(fm, 0)} = ${pct(mgk * 100 / fm)}\nFGKZ = ${nf(fgk, 0)} · 100 ÷ ${nf(fl, 0)} = ${pct(fgk * 100 / fl)}` },
      { t: "2. Herstellkosten der Erzeugung", b: `${nf(fm, 0)} + ${nf(mgk, 0)} + ${nf(fl, 0)} + ${nf(fgk, 0)} = ${eur(hke, 0)}` },
      { t: "3. Herstellkosten des Umsatzes", b: `${nf(hke, 0)} ${best >= 0 ? '− ' + nf(best, 0) : '+ ' + nf(-best, 0)} = ${eur(hku, 0)}` },
      { t: "4. Verwaltungs- und Vertriebszuschlag", b: `Basis ist die HK DES UMSATZES (${nf(hku, 0)} €)!\nVwGKZ = ${nf(vwgk, 0)} · 100 ÷ ${nf(hku, 0)} = ${pct(vwgk * 100 / hku)}\nVtGKZ = ${nf(vtgk, 0)} · 100 ÷ ${nf(hku, 0)} = ${pct(vtgk * 100 / hku)}` },
      { t: "5. Selbstkosten", b: `${nf(hku, 0)} + ${nf(vwgk, 0)} + ${nf(vtgk, 0)} = ${eur(sk, 0)}` }
    ]
  };
};

GEN.bab_mehrstufig = () => {
  const stellen = ["Reparatur (Hilfsstelle)", "Material", "Fertigung", "Verwaltung", "Vertrieb"];
  const arten = ["Hilfslöhne", "Gehälter", "Energie", "Kalk. Abschreibungen", "Sonstige Gemeinkosten"];
  const M = arten.map(() => stellen.map(() => R.step(4, 60, 2) * 1000));
  const primaer = stellen.map((_, j) => M.reduce((a, row) => a + row[j], 0));
  let sch = [R.int(10, 25), R.int(35, 55), R.int(8, 20)];
  sch.push(100 - sch[0] - sch[1] - sch[2]);
  const umlage = sch.map(s => primaer[0] * s / 100);
  const end = [1, 2, 3, 4].map((j, i) => primaer[j] + umlage[i]);

  const fm = R.step(300, 700, 10) * 1000;
  const fl = R.step(150, 400, 10) * 1000;
  const best = R.step(-40, 40, 5) * 1000;
  const hke = fm + end[0] + fl + end[1];
  const hku = hke - best;
  const basis = [fm, fl, hku, hku];
  const saetze = end.map((v, i) => v * 100 / basis[i]);

  return {
    titel: "Mehrstufiger Betriebsabrechnungsbogen",
    frage: `<p>Die primären Gemeinkosten sind bereits auf die Kostenstellen verteilt (siehe Tabelle). Die Kosten der Hilfskostenstelle <b>Reparatur</b> werden umgelegt: Material <b>${sch[0]} %</b>, Fertigung <b>${sch[1]} %</b>, Verwaltung <b>${sch[2]} %</b>, Vertrieb <b>${sch[3]} %</b>.</p>
<p>Einzelkosten der Periode: Fertigungsmaterial <b>${eur(fm, 0)}</b>, Fertigungslöhne <b>${eur(fl, 0)}</b>. Die Bestände an Fertigerzeugnissen haben sich um <b>${eur(Math.abs(best), 0)}</b> ${best >= 0 ? 'erhöht' : 'vermindert'}.</p>`,
    gitter: [{
      titel: "Betriebsabrechnungsbogen",
      hinweis: "Nach der Umlage ist die Hilfskostenstelle entlastet – ihre Endsumme bleibt leer.",
      breit: true,
      kopf: [[H('Gemeinkostenart'), ...stellen.map(s => H(s, 1, 1, 'num'))]],
      zeilen: [
        ...arten.map((a, i) => Z(a, M[i].map(v => N(v)))),
        Z('Summe der primären Gemeinkosten', primaer.map((v, j) => IN('ps' + j, v)), 'sum'),
        Z('Umlage der Hilfskostenstelle Reparatur', [IN('u0', primaer[0]), ...umlage.map((v, j) => IN('u' + (j + 1), v))]),
        Z('Endsumme je Hauptkostenstelle', [NIX('e0'), ...end.map((v, j) => IN('e' + (j + 1), v))], 'erg'),
        Z('Zuschlagsgrundlage', [NIX('g0'), ...basis.map((v, j) => IN('g' + (j + 1), v))]),
        Z('Gemeinkostenzuschlagssatz in %', [NIX('z0'), ...saetze.map((v, j) => INP('z' + (j + 1), v))], 'abschluss')
      ]
    }, {
      titel: "Zuschlagsgrundlage für Verwaltung und Vertrieb",
      hinweis: "Diese Rechnung musst du vor den Zuschlagssätzen der letzten beiden Stellen machen.",
      kopf: [[H('Position'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Fertigungsmaterial', [IN('h0', fm)]),
        Z('+ Materialgemeinkosten', [IN('h1', end[0])]),
        Z('+ Fertigungslöhne', [IN('h2', fl)]),
        Z('+ Fertigungsgemeinkosten', [IN('h3', end[1])]),
        Z('= Herstellkosten der Erzeugung', [IN('h4', hke)], 'sum'),
        Z(best >= 0 ? '− Bestandsmehrung' : '+ Bestandsminderung', [IN('h5', Math.abs(best))]),
        Z('= Herstellkosten des Umsatzes', [IN('h6', hku)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Primäre Spaltensummen", b: stellen.map((s, j) => `${s.padEnd(26)} ${nf(primaer[j], 0)}`).join('\n') },
      { t: "2. Umlage der Hilfskostenstelle", b: `Umzulegen: ${eur(primaer[0], 0)}\n\nMaterial   ${String(sch[0]).padStart(3)} %  →  ${eur(umlage[0], 2)}\nFertigung  ${String(sch[1]).padStart(3)} %  →  ${eur(umlage[1], 2)}\nVerwaltung ${String(sch[2]).padStart(3)} %  →  ${eur(umlage[2], 2)}\nVertrieb   ${String(sch[3]).padStart(3)} %  →  ${eur(umlage[3], 2)}\n-------------------------------------------\nSumme      100 %  →  ${eur(umlage.reduce((a, b) => a + b, 0), 2)} ✓` },
      { t: "3. Endsummen", b: [1, 2, 3, 4].map((j, i) => `${stellen[j].padEnd(12)} ${nf(primaer[j], 0)} + ${nf(umlage[i], 2)} = ${eur(end[i], 2)}`).join('\n') },
      { t: "4. Herstellkosten", b: `HK der Erzeugung = ${nf(fm, 0)} + ${nf(end[0], 2)} + ${nf(fl, 0)} + ${nf(end[1], 2)} = ${eur(hke, 2)}\nHK des Umsatzes  = ${nf(hke, 2)} ${best >= 0 ? '− ' + nf(best, 0) : '+ ' + nf(-best, 0)} = ${eur(hku, 2)}` },
      { t: "5. Zuschlagssätze", b: `MGKZ  = ${nf(end[0], 2)} · 100 ÷ ${nf(fm, 0)}  = ${pct(saetze[0])}\nFGKZ  = ${nf(end[1], 2)} · 100 ÷ ${nf(fl, 0)}  = ${pct(saetze[1])}\nVwGKZ = ${nf(end[2], 2)} · 100 ÷ ${nf(hku, 2)} = ${pct(saetze[2])}\nVtGKZ = ${nf(end[3], 2)} · 100 ÷ ${nf(hku, 2)} = ${pct(saetze[3])}\n\nVerwaltung und Vertrieb IMMER auf die HK des Umsatzes beziehen.` }
    ]
  };
};

GEN.maschinenstundensatz = () => {
  const posten = [
    ["Kalkulatorische Abschreibung", R.step(40, 120, 5) * 1000],
    ["Kalkulatorische Zinsen", R.step(8, 30, 2) * 1000],
    ["Energiekosten", R.step(10, 40, 2) * 1000],
    ["Instandhaltung", R.step(6, 28, 2) * 1000],
    ["Raumkosten", R.step(5, 20, 1) * 1000]
  ];
  const summe = posten.reduce((a, p) => a + p[1], 0);
  const std = R.step(1200, 2400, 100);
  const mss = summe / std;
  const restFL = R.step(120, 300, 10) * 1000;
  const restFGK = R.step(60, 180, 5) * 1000;
  const restPct = restFGK * 100 / restFL;
  const aFL = R.step(200, 900, 50);
  const laufzeit = R.step(5, 40, 1);
  const aRest = aFL * restPct / 100, aMSS = mss * laufzeit;
  const fkAuftrag = aFL + aRest + aMSS;

  return {
    titel: "Maschinenstundensatz",
    frage: `<p>Ein Fertigungsplatz läuft <b>${nf(std, 0)} Stunden</b> im Jahr. Die restlichen Fertigungsgemeinkosten betragen <b>${eur(restFGK, 0)}</b> bei Restfertigungslöhnen von <b>${eur(restFL, 0)}</b>. Ein Auftrag verursacht <b>${eur(aFL, 0)}</b> Fertigungslohn und <b>${nf(laufzeit, 0)} Maschinenstunden</b>.</p>`,
    gitter: [{
      titel: "Maschinenabhängige Gemeinkosten",
      kopf: [[H('Kostenart'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        ...posten.map((p, i) => Z(p[0], [N(p[1])])),
        Z('= Summe der maschinenabhängigen Kosten', [IN('m_sum', summe)], 'sum'),
        Z('÷ Maschinenlaufstunden', [INE('m_std', std)]),
        Z('= Maschinenstundensatz in €/Stunde', [INE('m_mss', mss)], 'erg')
      ]
    }, {
      titel: "Kalkulation der Fertigungskosten des Auftrags",
      kopf: [[H('Position'), H('%', 1, 1, 'num'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Fertigungslohn', [NIX('a_p0'), IN('a_b0', aFL)]),
        Z('+ Restgemeinkostenzuschlag', [INP('a_p1', restPct), IN('a_b1', aRest)]),
        Z(`+ Maschinenkosten (${nf(laufzeit, 0)} Std. × MSS)`, [NIX('a_p2'), IN('a_b2', aMSS)]),
        Z('= Fertigungskosten des Auftrags', [NIX('a_p3'), IN('a_b3', fkAuftrag, 1.01)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Maschinenabhängige Kosten", b: posten.map(p => `${p[0].padEnd(28)} ${nf(p[1], 0)}`).join('\n') + `\n---------------------------------------\nSumme                        ${eur(summe, 0)}` },
      { t: "2. Maschinenstundensatz", b: `MSS = ${nf(summe, 0)} ÷ ${nf(std, 0)} Std. = ${eur(mss)} je Maschinenstunde` },
      { t: "3. Restgemeinkostenzuschlag", b: `${nf(restFGK, 0)} · 100 ÷ ${nf(restFL, 0)} = ${pct(restPct)}\n\nDie maschinenUNabhängigen Gemeinkosten werden weiterhin prozentual\nauf die Fertigungslöhne verrechnet.` },
      { t: "4. Fertigungskosten des Auftrags", b: `  Fertigungslohn                ${nf(aFL, 2)}\n+ Rest-FGK ${nf(restPct, 2)} %          ${nf(aRest, 2)}\n+ MSS ${nf(mss, 2)} × ${nf(laufzeit, 0)} Std.    ${nf(aMSS, 2)}\n= Fertigungskosten              ${eur(fkAuftrag)}\n\nSinn des MSS: Bei kapitalintensiver Fertigung versagt der Fertigungslohn\nals Bezugsgröße – ein Automat verursacht hohe Gemeinkosten bei minimalem\nLohn und würde sonst systematisch zu billig kalkuliert.` }
    ]
  };
};

/* ---------- Kalkulation ---------- */

GEN.kalkulation_vorwaerts = () => {
  const fm = R.step(200, 900, 10);
  const mgkz = R.step(6, 20, 1);
  const fl = R.step(150, 600, 10);
  const fgkz = R.step(90, 220, 5);
  const sekF = R.step(0, 120, 10);
  const vwgkz = R.step(6, 16, 1);
  const vtgkz = R.step(5, 14, 1);
  const sekV = R.step(0, 60, 5);
  const gew = R.step(8, 25, 1);
  const skonto = R.pick([2, 3]);
  const prov = R.pick([0, 3, 5]);
  const rabatt = R.pick([10, 15, 20, 25]);

  const mgk = fm * mgkz / 100, mk = fm + mgk;
  const fgk = fl * fgkz / 100, fk = fl + fgk + sekF;
  const hk = mk + fk;
  const vwgk = hk * vwgkz / 100, vtgk = hk * vtgkz / 100;
  const sk = hk + vwgk + vtgk + sekV;
  const gewBetrag = sk * gew / 100;
  const bvp = sk + gewBetrag;
  const zvp = bvp * 100 / (100 - skonto - prov);
  const skBetrag = zvp * skonto / 100, provBetrag = zvp * prov / 100;
  const lvp = zvp * 100 / (100 - rabatt);
  const rabBetrag = lvp * rabatt / 100;

  return {
    titel: "Zuschlagskalkulation (Vorwärtskalkulation)",
    frage: `<p>Für einen Auftrag gelten: Fertigungsmaterial <b>${eur(fm, 0)}</b>, MGK <b>${nf(mgkz, 0)} %</b>, Fertigungslöhne <b>${eur(fl, 0)}</b>, FGK <b>${nf(fgkz, 0)} %</b>, Sondereinzelkosten der Fertigung <b>${eur(sekF, 0)}</b>, VwGK <b>${nf(vwgkz, 0)} %</b>, VtGK <b>${nf(vtgkz, 0)} %</b>, Sondereinzelkosten des Vertriebs <b>${eur(sekV, 0)}</b>, Gewinn <b>${nf(gew, 0)} %</b>, Kundenskonto <b>${nf(skonto, 0)} %</b>, Vertreterprovision <b>${nf(prov, 0)} %</b>, Kundenrabatt <b>${nf(rabatt, 0)} %</b>.</p>
<p>Ermittle den Listenverkaufspreis (netto).</p>`,
    gitter: [{
      titel: "Kalkulationsschema",
      hinweis: "Der Gewinn ist ein Hundertsatz von den Selbstkosten. Skonto, Provision und Rabatt sind im Hundert enthalten.",
      kopf: [[H('Position'), H('%', 1, 1, 'num'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Fertigungsmaterial', [NIX('p0'), IN('b0', fm, 0.11)]),
        Z('+ Materialgemeinkosten', [INP('p1', mgkz), IN('b1', mgk, 0.11)]),
        Z('= Materialkosten', [NIX('p2'), IN('b2', mk, 0.11)], 'sum'),
        Z('Fertigungslöhne', [NIX('p3'), IN('b3', fl, 0.11)]),
        Z('+ Fertigungsgemeinkosten', [INP('p4', fgkz), IN('b4', fgk, 0.11)]),
        Z('+ Sondereinzelkosten der Fertigung', [NIX('p5'), IN('b5', sekF, 0.11)]),
        Z('= Fertigungskosten', [NIX('p6'), IN('b6', fk, 0.11)], 'sum'),
        Z('= Herstellkosten', [NIX('p7'), IN('b7', hk, 0.11)], 'erg'),
        Z('+ Verwaltungsgemeinkosten', [INP('p8', vwgkz), IN('b8', vwgk, 0.11)]),
        Z('+ Vertriebsgemeinkosten', [INP('p9', vtgkz), IN('b9', vtgk, 0.11)]),
        Z('+ Sondereinzelkosten des Vertriebs', [NIX('p10'), IN('b10', sekV, 0.11)]),
        Z('= Selbstkosten', [NIX('p11'), IN('b11', sk, 0.11)], 'erg'),
        Z('+ Gewinnzuschlag (vom Hundert)', [INP('p12', gew), IN('b12', gewBetrag, 0.11)]),
        Z('= Barverkaufspreis', [NIX('p13'), IN('b13', bvp, 0.11)], 'erg'),
        Z('+ Kundenskonto (im Hundert)', [INP('p14', skonto), IN('b14', skBetrag, 0.11)]),
        Z('+ Vertreterprovision (im Hundert)', [INP('p15', prov), IN('b15', provBetrag, 0.11)]),
        Z('= Zielverkaufspreis', [NIX('p16'), IN('b16', zvp, 0.11)], 'erg'),
        Z('+ Kundenrabatt (im Hundert)', [INP('p17', rabatt), IN('b17', rabBetrag, 0.11)]),
        Z('= Listenverkaufspreis', [NIX('p18'), IN('b18', lvp, 0.11)], 'abschluss')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Material- und Fertigungskosten", b: `  Fertigungsmaterial   ${nf(fm, 2)}\n+ MGK ${nf(mgkz, 0)} %             ${nf(mgk, 2)}\n= Materialkosten       ${nf(mk, 2)}\n\n  Fertigungslöhne      ${nf(fl, 2)}\n+ FGK ${nf(fgkz, 0)} %            ${nf(fgk, 2)}\n+ SEK Fertigung        ${nf(sekF, 2)}\n= Fertigungskosten     ${nf(fk, 2)}` },
      { t: "2. Herstell- und Selbstkosten", b: `= HERSTELLKOSTEN       ${nf(hk, 2)}\n+ VwGK ${nf(vwgkz, 0)} % der HK    ${nf(vwgk, 2)}\n+ VtGK ${nf(vtgkz, 0)} % der HK    ${nf(vtgk, 2)}\n+ SEK Vertrieb         ${nf(sekV, 2)}\n= SELBSTKOSTEN         ${nf(sk, 2)}` },
      { t: "3. Gewinn – Hundertsatz!", b: `Der Gewinn wird AUF die Selbstkosten aufgeschlagen (SK = 100 %):\nGewinn = ${nf(sk, 2)} × ${nf(gew, 0)} % = ${eur(gewBetrag)}\nBarverkaufspreis = ${nf(sk, 2)} + ${nf(gewBetrag, 2)} = ${eur(bvp)}` },
      { t: "4. Skonto und Provision – im Hundert!", b: `Beide sind IM Zielverkaufspreis enthalten (ZVP = 100 %):\nZVP = ${nf(bvp, 2)} × 100 ÷ (100 − ${nf(skonto, 0)} − ${nf(prov, 0)}) = ${eur(zvp)}\n\nSkonto     = ${nf(zvp, 2)} × ${nf(skonto, 0)} % = ${eur(skBetrag)}\nProvision  = ${nf(zvp, 2)} × ${nf(prov, 0)} % = ${eur(provBetrag)}\n\nFALSCH wäre: BVP + ${nf(skonto + prov, 0)} % → ergäbe nur ${eur(bvp * (100 + skonto + prov) / 100)}` },
      { t: "5. Rabatt – im Hundert!", b: `LVP = ${nf(zvp, 2)} × 100 ÷ (100 − ${nf(rabatt, 0)}) = ${eur(lvp)}\nRabatt = ${nf(lvp, 2)} × ${nf(rabatt, 0)} % = ${eur(rabBetrag)}\n\nPROBE rückwärts:\n${nf(lvp, 2)} − ${nf(rabBetrag, 2)} = ${nf(zvp, 2)} ✓\n${nf(zvp, 2)} − ${nf(skBetrag + provBetrag, 2)} = ${nf(bvp, 2)} ✓` }
    ]
  };
};

GEN.kalkulation_rueckwaerts = () => {
  const rabatt = R.pick([10, 15, 20]);
  const skonto = R.pick([2, 3]);
  const gew = R.step(8, 20, 1);
  const vwgkz = R.step(6, 14, 1);
  const vtgkz = R.step(5, 12, 1);
  const fl = R.step(120, 400, 10);
  const fgkz = R.step(90, 180, 5);
  const mgkz = R.step(6, 18, 1);

  const fmZiel = R.step(150, 600, 10);
  const hk0 = fmZiel * (100 + mgkz) / 100 + fl * (100 + fgkz) / 100;
  const sk0 = hk0 * (100 + vwgkz + vtgkz) / 100;
  const bvp0 = sk0 * (100 + gew) / 100;
  const zvp0 = bvp0 * 100 / (100 - skonto);
  const lvp = Math.round(zvp0 * 100 / (100 - rabatt) / 10) * 10;

  const rabBetrag = lvp * rabatt / 100;
  const zvp = lvp - rabBetrag;
  const skBetrag = zvp * skonto / 100;
  const bvp = zvp - skBetrag;
  const sk = bvp * 100 / (100 + gew);
  const gewBetrag = bvp - sk;
  const hk = sk * 100 / (100 + vwgkz + vtgkz);
  const vwgk = hk * vwgkz / 100, vtgk = hk * vtgkz / 100;
  const fgk = fl * fgkz / 100, fk = fl + fgk;
  const mk = hk - fk;
  const fmMax = mk * 100 / (100 + mgkz);
  const mgk = mk - fmMax;

  return {
    titel: "Rückwärtskalkulation",
    frage: `<p>Am Markt ist ein <b>Listenverkaufspreis von ${eur(lvp, 0)}</b> durchsetzbar. Üblich sind <b>${nf(rabatt, 0)} % Rabatt</b> und <b>${nf(skonto, 0)} % Skonto</b>. Der Betrieb kalkuliert mit <b>${nf(gew, 0)} % Gewinn</b>, <b>${nf(vwgkz, 0)} % VwGK</b> und <b>${nf(vtgkz, 0)} % VtGK</b> (jeweils von den Herstellkosten). Die Fertigungslöhne betragen <b>${eur(fl, 0)}</b> bei <b>${nf(fgkz, 0)} % FGK</b>, der Materialgemeinkostenzuschlag beträgt <b>${nf(mgkz, 0)} %</b>.</p>
<p>Wie viel darf das Fertigungsmaterial höchstens kosten?</p>`,
    gitter: [{
      titel: "Kalkulationsschema von unten nach oben",
      hinweis: "Achtung: Auf dem Rückweg dreht sich die Logik um. Rabatt und Skonto werden vom jeweils höheren Preis abgezogen, der Gewinn dagegen im Hundert herausgerechnet.",
      kopf: [[H('Position'), H('%', 1, 1, 'num'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Listenverkaufspreis', [NIX('p0'), IN('b0', lvp, 0.11)]),
        Z('− Kundenrabatt (vom Listenpreis)', [INP('p1', rabatt), IN('b1', rabBetrag, 0.11)]),
        Z('= Zielverkaufspreis', [NIX('p2'), IN('b2', zvp, 0.11)], 'sum'),
        Z('− Kundenskonto (vom Zielpreis)', [INP('p3', skonto), IN('b3', skBetrag, 0.11)]),
        Z('= Barverkaufspreis', [NIX('p4'), IN('b4', bvp, 0.11)], 'sum'),
        Z('− Gewinn (im Hundert herausrechnen)', [INP('p5', gew), IN('b5', gewBetrag, 0.11)]),
        Z('= Selbstkosten', [NIX('p6'), IN('b6', sk, 0.11)], 'erg'),
        Z('− Verwaltungsgemeinkosten', [INP('p7', vwgkz), IN('b7', vwgk, 0.11)]),
        Z('− Vertriebsgemeinkosten', [INP('p8', vtgkz), IN('b8', vtgk, 0.11)]),
        Z('= Herstellkosten', [NIX('p9'), IN('b9', hk, 0.11)], 'erg'),
        Z('− Fertigungslöhne', [NIX('p10'), IN('b10', fl, 0.11)]),
        Z('− Fertigungsgemeinkosten', [INP('p11', fgkz), IN('b11', fgk, 0.11)]),
        Z('= Materialkosten', [NIX('p12'), IN('b12', mk, 0.11)], 'erg'),
        Z('− Materialgemeinkosten', [INP('p13', mgkz), IN('b13', mgk, 0.11)]),
        Z('= Zulässiges Fertigungsmaterial', [NIX('p14'), IN('b14', fmMax, 0.11)], 'abschluss')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Rabatt abziehen – Hundertsatz vom Listenpreis", b: `Rabatt = ${nf(lvp, 0)} × ${nf(rabatt, 0)} % = ${eur(rabBetrag)}\nZVP    = ${nf(lvp, 0)} − ${nf(rabBetrag, 2)} = ${eur(zvp)}` },
      { t: "2. Skonto abziehen", b: `Skonto = ${nf(zvp, 2)} × ${nf(skonto, 0)} % = ${eur(skBetrag)}\nBVP    = ${eur(bvp)}` },
      { t: "3. Gewinn herausrechnen – jetzt im Hundert!", b: `Der Gewinn ist IM Barverkaufspreis enthalten (SK = 100 %, BVP = ${nf(100 + gew, 0)} %):\nSK = ${nf(bvp, 2)} × 100 ÷ ${nf(100 + gew, 0)} = ${eur(sk)}\nGewinn = ${nf(bvp, 2)} − ${nf(sk, 2)} = ${eur(gewBetrag)}` },
      { t: "4. Verwaltung und Vertrieb herausrechnen", b: `HK = ${nf(sk, 2)} × 100 ÷ (100 + ${nf(vwgkz, 0)} + ${nf(vtgkz, 0)}) = ${eur(hk)}\nVwGK = ${nf(hk, 2)} × ${nf(vwgkz, 0)} % = ${eur(vwgk)}\nVtGK = ${nf(hk, 2)} × ${nf(vtgkz, 0)} % = ${eur(vtgk)}` },
      { t: "5. Fertigungskosten abziehen", b: `FGK = ${nf(fl, 0)} × ${nf(fgkz, 0)} % = ${eur(fgk)}\nFK  = ${nf(fl, 0)} + ${nf(fgk, 2)} = ${eur(fk)}\nMK  = ${nf(hk, 2)} − ${nf(fk, 2)} = ${eur(mk)}` },
      { t: "6. Zulässiges Fertigungsmaterial", b: `FM = ${nf(mk, 2)} × 100 ÷ (100 + ${nf(mgkz, 0)}) = ${eur(fmMax)}\n\nAntwort: Das Fertigungsmaterial darf höchstens ${eur(fmMax)} kosten,\nwenn der Marktpreis gehalten und die Gewinnmarge erreicht werden soll.` }
    ]
  };
};

GEN.kalkulation_differenz = () => {
  const sk = R.step(400, 1600, 10);
  const lvp = R.step(Math.ceil(sk * 1.5 / 10) * 10, Math.ceil(sk * 2.2 / 10) * 10, 10);
  const rabatt = R.pick([10, 15, 20]);
  const skonto = R.pick([2, 3]);
  const rabBetrag = lvp * rabatt / 100;
  const zvp = lvp - rabBetrag;
  const skBetrag = zvp * skonto / 100;
  const bvp = zvp - skBetrag;
  const gewinn = bvp - sk;
  const gsatz = gewinn * 100 / sk;

  return {
    titel: "Differenzkalkulation",
    frage: `<p>Die Selbstkosten eines Erzeugnisses betragen <b>${eur(sk, 0)}</b>. Der Wettbewerb zwingt zu einem Listenverkaufspreis von <b>${eur(lvp, 0)}</b>. Kunden erhalten <b>${nf(rabatt, 0)} % Rabatt</b> und <b>${nf(skonto, 0)} % Skonto</b>. Welcher Gewinn bleibt?</p>`,
    gitter: [{
      titel: "Differenzkalkulation",
      kopf: [[H('Position'), H('%', 1, 1, 'num'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Listenverkaufspreis', [NIX('p0'), IN('b0', lvp, 0.11)]),
        Z('− Kundenrabatt', [INP('p1', rabatt), IN('b1', rabBetrag, 0.11)]),
        Z('= Zielverkaufspreis', [NIX('p2'), IN('b2', zvp, 0.11)], 'sum'),
        Z('− Kundenskonto', [INP('p3', skonto), IN('b3', skBetrag, 0.11)]),
        Z('= Barverkaufspreis', [NIX('p4'), IN('b4', bvp, 0.11)], 'sum'),
        Z('− Selbstkosten', [NIX('p5'), IN('b5', sk, 0.11)]),
        Z('= Gewinn je Stück', [INP('p6', gsatz), IN('b6', gewinn, 0.11)], 'erg')
      ]
    }],
    felder: [{ k: 'd_ent', label: 'Beurteilung des Auftrags', type: 'select', sol: gewinn > 0 ? 'Auch nach Vollkosten vorteilhaft' : 'Nach Vollkosten ein Verlust', options: ['Auch nach Vollkosten vorteilhaft', 'Nach Vollkosten ein Verlust'] }],
    schritte: [
      { t: "1. Von unten nach oben rechnen", b: `Listenverkaufspreis  ${nf(lvp, 2)}\n− Rabatt ${nf(rabatt, 0)} %        ${nf(rabBetrag, 2)}\n= Zielverkaufspreis  ${nf(zvp, 2)}\n− Skonto ${nf(skonto, 0)} %         ${nf(skBetrag, 2)}\n= Barverkaufspreis   ${eur(bvp)}` },
      { t: "2. Gewinn als Differenz", b: `Gewinn = Barverkaufspreis − Selbstkosten\n       = ${nf(bvp, 2)} − ${nf(sk, 0)} = ${eur(gewinn)}` },
      { t: "3. Gewinnsatz", b: `${nf(gewinn, 2)} · 100 ÷ ${nf(sk, 0)} = ${pct(gsatz)}\n\n${gewinn > 0 ? 'Der Auftrag ist auch nach Vollkosten vorteilhaft.' : 'Nach Vollkosten entsteht ein Verlust – kurzfristig kann der Auftrag\ntrotzdem sinnvoll sein, wenn der Preis über den variablen Kosten liegt.'}` }
    ]
  };
};

GEN.aequivalenzziffern = () => {
  const namen = ["Sorte A", "Sorte B", "Sorte C", "Sorte D"];
  const az = R.shuffle([0.8, 1.0, 1.2, 1.5]);
  const mengen = namen.map(() => R.step(200, 1800, 50));
  const re = mengen.map((m, i) => m * az[i]);
  const sumRE = re.reduce((a, b) => a + b, 0);
  /* Kosten je Rechnungseinheit glatt wählen und die Gesamtkosten daraus
     ableiten – sonst driften die Sortenkosten beim Runden auseinander. */
  const kRE = R.step(48, 240, 1) / 4;
  const gk = r2(sumRE * kRE);
  const kSorte = re.map(v => v * kRE);
  const kStk = az.map(z => kRE * z);
  const sumMenge = mengen.reduce((a, b) => a + b, 0);

  return {
    titel: "Äquivalenzziffernkalkulation",
    frage: `<p>Ein Betrieb der Sortenfertigung hat in der Periode Gesamtkosten von <b>${eur(gk, 0)}</b>. Ermittle die Kosten je Rechnungseinheit, die Kosten je Sorte und die Stückkosten.</p>`,
    gitter: [{
      titel: "Äquivalenzziffernrechnung",
      breit: true,
      kopf: [[H('Sorte'), H('Menge in Stück', 1, 1, 'num'), H('Äquivalenzziffer', 1, 1, 'num'),
              H('Rechnungseinheiten', 1, 1, 'num'), H('Kosten je Sorte in €', 1, 1, 'num'), H('Stückkosten in €', 1, 1, 'num')]],
      zeilen: [
        ...namen.map((n, i) => Z(n, [N(mengen[i]), T(nf(az[i], 1), 'num'), IN('re' + i, re[i], 1.01), IN('ks' + i, kSorte[i]), INE('st' + i, kStk[i])])),
        Z('Summe', [IN('s_m', sumMenge, 1.01), X(), IN('s_re', sumRE, 1.01), IN('s_k', gk), X()], 'sum')
      ]
    }, {
      titel: "Kosten je Rechnungseinheit",
      kopf: [[H('Schritt'), H('Rechnung'), H('Ergebnis', 1, 1, 'num')]],
      zeilen: [
        Z('Gesamtkosten', [T('gegeben', 'mono'), IN('r_gk', gk)]),
        Z('÷ Summe der Rechnungseinheiten', [T('Σ RE', 'mono'), IN('r_re', sumRE, 1.01)]),
        Z('= Kosten je Rechnungseinheit in €', [T('K ÷ Σ RE', 'mono'), INE('r_kre', kRE)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Rechnungseinheiten bilden", b: namen.map((n, i) => `${n}: ${nf(mengen[i], 0)} × ${nf(az[i], 1)} = ${nf(re[i], 0)} RE`).join('\n') + `\n-----------------------------------\nΣ RE = ${nf(sumRE, 0)}` },
      { t: "2. Kosten je Rechnungseinheit", b: `k_RE = ${nf(gk, 0)} ÷ ${nf(sumRE, 0)} = ${eur(kRE)}` },
      { t: "3. Kosten je Sorte", b: namen.map((n, i) => `${n}: ${nf(re[i], 0)} RE × ${nf(kRE, 2)} = ${eur(kSorte[i])}`).join('\n') + `\n-----------------------------------\nΣ = ${eur(kSorte.reduce((a, b) => a + b, 0), 0)}  (= Gesamtkosten ✓)` },
      { t: "4. Stückkosten je Sorte", b: namen.map((n, i) => `${n}: ${nf(kRE, 2)} × ${nf(az[i], 1)} = ${eur(kStk[i])} je Stück`).join('\n') }
    ]
  };
};

/* ---------- Teilkostenrechnung ---------- */

GEN.deckungsbeitrag = () => {
  const p = R.step(30, 200, 5);
  const kv = R.step(12, Math.max(18, p - 12), 1);
  const x = R.step(1000, 8000, 500);
  const kf = R.step(20, 300, 10) * 1000;
  const db = p - kv, DB = db * x, be = DB - kf;
  const quote = db * 100 / p, xbe = kf / db;

  return {
    titel: "Deckungsbeitragsrechnung (einstufig)",
    frage: `<p>Ein Einproduktunternehmen verkauft <b>${nf(x, 0)} Stück</b> zu <b>${eur(p, 0)}</b>. Die variablen Stückkosten betragen <b>${eur(kv, 0)}</b>, die Fixkosten <b>${eur(kf, 0)}</b>.</p>`,
    gitter: [{
      titel: "Kurzfristige Erfolgsrechnung",
      kopf: [[H('Position'), H('je Stück in €', 1, 1, 'num'), H('gesamt in €', 1, 1, 'num')]],
      zeilen: [
        Z('Umsatzerlöse', [INE('s_p', p), IN('g_u', x * p)]),
        Z('− Variable Kosten', [INE('s_kv', kv), IN('g_kv', x * kv)]),
        Z('= Deckungsbeitrag', [INE('s_db', db), IN('g_db', DB)], 'sum'),
        Z('− Fixkosten', [X(), IN('g_kf', kf)]),
        Z('= Betriebsergebnis', [X(), IN('g_be', be)], 'erg')
      ]
    }, {
      titel: "Kennzahlen",
      kopf: [[H('Kennzahl'), H('Formel'), H('Wert', 1, 1, 'num')]],
      zeilen: [
        Z('Deckungsbeitragsquote in %', [T('db · 100 ÷ p', 'mono'), INP('k_q', quote)]),
        Z('Break-Even-Menge in Stück', [T('Kf ÷ db', 'mono'), IN('k_xbe', xbe, 1.01)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Stückdeckungsbeitrag", b: `db = p − kv = ${nf(p, 0)} − ${nf(kv, 0)} = ${eur(db, 0)}` },
      { t: "2. Kurzfristige Erfolgsrechnung", b: `  Umsatzerlöse     ${nf(x, 0)} × ${nf(p, 0)} = ${nf(x * p, 0)}\n− variable Kosten  ${nf(x, 0)} × ${nf(kv, 0)} = ${nf(x * kv, 0)}\n= DECKUNGSBEITRAG                ${nf(DB, 0)}\n− Fixkosten                      ${nf(kf, 0)}\n= BETRIEBSERGEBNIS               ${eur(be, 0)}` },
      { t: "3. Kennzahlen", b: `DB-Quote = ${nf(db, 0)} · 100 ÷ ${nf(p, 0)} = ${pct(quote)}\nVon jedem Umsatzeuro bleiben ${nf(quote, 2)} Cent zur Deckung der Fixkosten.\n\nx_BE = ${nf(kf, 0)} ÷ ${nf(db, 0)} = ${nf(xbe, 2)} Stück\n${be > 0 ? 'Die Ist-Menge liegt darüber → Gewinnzone.' : 'Die Ist-Menge liegt darunter → Verlustzone.'}` }
    ]
  };
};

GEN.dbr_mehrstufig = () => {
  const prod = ["A", "B", "C"];
  const p = prod.map(() => R.step(40, 160, 5));
  const kvv = p.map(v => R.step(Math.round(v * 0.4), Math.round(v * 0.8), 1));
  const x = prod.map(() => R.step(1000, 6000, 500));
  const efix = prod.map(() => R.step(10, 90, 5) * 1000);
  const gfix = R.step(30, 120, 5) * 1000;
  const ufix = R.step(60, 220, 10) * 1000;

  const um = prod.map((_, i) => p[i] * x[i]);
  const vk = prod.map((_, i) => kvv[i] * x[i]);
  const db1 = prod.map((_, i) => um[i] - vk[i]);
  const db2 = db1.map((v, i) => v - efix[i]);
  const sum = a => a.reduce((q, b) => q + b, 0);
  const sumDB2 = sum(db2);
  const db3 = sumDB2 - gfix;
  const be = db3 - ufix;

  return {
    titel: "Mehrstufige Deckungsbeitragsrechnung",
    frage: `<p>Die drei Erzeugnisse gehören zu einer Produktgruppe. Absatzmengen: A <b>${nf(x[0], 0)}</b>, B <b>${nf(x[1], 0)}</b>, C <b>${nf(x[2], 0)}</b> Stück. Preise: <b>${eur(p[0], 0)}</b> / <b>${eur(p[1], 0)}</b> / <b>${eur(p[2], 0)}</b>. Variable Stückkosten: <b>${eur(kvv[0], 0)}</b> / <b>${eur(kvv[1], 0)}</b> / <b>${eur(kvv[2], 0)}</b>. Erzeugnisfixe Kosten: <b>${eur(efix[0], 0)}</b> / <b>${eur(efix[1], 0)}</b> / <b>${eur(efix[2], 0)}</b>.</p>
<p>Erzeugnisgruppenfixe Kosten <b>${eur(gfix, 0)}</b>, unternehmensfixe Kosten <b>${eur(ufix, 0)}</b>.</p>`,
    gitter: [{
      titel: "Fixkostendeckungsrechnung",
      hinweis: "Gruppen- und unternehmensfixe Kosten lassen sich den Produkten nicht zurechnen – dort bleiben die Produktspalten leer.",
      breit: true,
      kopf: [[H('Position'), ...prod.map(n => H('Erzeugnis ' + n, 1, 1, 'num')), H('Summe', 1, 1, 'num')]],
      zeilen: [
        Z('Umsatzerlöse', [...um.map((v, i) => IN('u' + i, v)), IN('u_s', sum(um))]),
        Z('− Variable Kosten', [...vk.map((v, i) => IN('v' + i, v)), IN('v_s', sum(vk))]),
        Z('= Deckungsbeitrag I', [...db1.map((v, i) => IN('d1' + i, v)), IN('d1_s', sum(db1))], 'sum'),
        Z('− Erzeugnisfixe Kosten', [...efix.map((v, i) => IN('f' + i, v)), IN('f_s', sum(efix))]),
        Z('= Deckungsbeitrag II', [...db2.map((v, i) => IN('d2' + i, v)), IN('d2_s', sumDB2)], 'erg'),
        Z('− Erzeugnisgruppenfixe Kosten', [X(), X(), X(), IN('gf', gfix)]),
        Z('= Deckungsbeitrag III', [X(), X(), X(), IN('d3', db3)], 'erg'),
        Z('− Unternehmensfixe Kosten', [X(), X(), X(), IN('uf', ufix)]),
        Z('= Betriebsergebnis', [X(), X(), X(), IN('be', be)], 'abschluss')
      ]
    }],
    felder: [{
      k: 'dbr_ent',
      label: 'Welche Größe entscheidet über die Elimination eines Produkts?',
      type: 'select', sol: 'Deckungsbeitrag II',
      options: ['Deckungsbeitrag I', 'Deckungsbeitrag II', 'Deckungsbeitrag III', 'Gewinn nach Vollkosten']
    }],
    schritte: [
      { t: "1. Deckungsbeitrag I", b: prod.map((n, i) => `${n}: (${nf(p[i], 0)} − ${nf(kvv[i], 0)}) × ${nf(x[i], 0)} = ${eur(db1[i], 0)}`).join('\n') },
      { t: "2. Deckungsbeitrag II", b: prod.map((n, i) => `${n}: ${nf(db1[i], 0)} − ${nf(efix[i], 0)} = ${eur(db2[i], 0)}`).join('\n') + `\n-----------------------------------\nΣ DB II = ${eur(sumDB2, 0)}` },
      { t: "3. Bis zum Betriebsergebnis", b: `Σ DB II                       ${nf(sumDB2, 0)}\n− erzeugnisgruppenfixe Kosten ${nf(gfix, 0)}\n= DECKUNGSBEITRAG III         ${nf(db3, 0)}\n− unternehmensfixe Kosten     ${nf(ufix, 0)}\n= BETRIEBSERGEBNIS            ${eur(be, 0)}` },
      { t: "4. Interpretation", b: `Für die Frage „Produkt eliminieren?" ist der DB II maßgeblich –\nnur die erzeugnisfixen Kosten entfallen mit dem Produkt.\n${db2.some(v => v < 0) ? 'Produkt ' + prod[db2.indexOf(Math.min(...db2))] + ' hat den niedrigsten DB II. Ist er negativ UND sind die\nerzeugnisfixen Kosten abbaufähig, sollte das Produkt entfallen.' : 'Alle drei Produkte haben einen positiven DB II und tragen zur Deckung\nder gruppen- und unternehmensfixen Kosten bei – keines darf entfallen.'}\n\nNicht abbaufähige Fixkosten (langfristige Mietverträge) dürfen die\nEntscheidung NICHT beeinflussen.` }
    ]
  };
};

/* Belegt die Kapazität in der übergebenen Reihenfolge und liefert Mengen + DB */
function _programmVergeben(reihenfolge, kap, min, max, db) {
  let rest = kap;
  const m = [0, 0, 0, 0];
  reihenfolge.forEach(i => {
    const q = Math.min(max[i], Math.floor(rest / min[i]));
    m[i] = q > 0 ? q : 0;
    rest -= m[i] * min[i];
  });
  return { menge: m, db: m.reduce((a, q, i) => a + q * db[i], 0) };
}

/* Alle 24 Reihenfolgen durchspielen – nur wenn die Rangfolge nach relativem db
   tatsächlich die beste ist, taugt die Aufgabe als Übung. */
function _istGreedyOptimal(idx, kap, min, max, db) {
  const best = _programmVergeben(idx, kap, min, max, db).db;
  const perms = [];
  const bau = (rest, akt) => { if (!rest.length) { perms.push(akt); return; } rest.forEach((v, j) => bau(rest.filter((_, k) => k !== j), akt.concat(v))); };
  bau([0, 1, 2, 3], []);
  return perms.every(pm => _programmVergeben(pm, kap, min, max, db).db <= best + 1e-9);
}

GEN.optimales_programm = () => {
  const namen = ["A", "B", "C", "D"];
  let p, kvv, min, max, kf, db, rel, idx, bedarf, kap, versuch = 0;
  do {
    p = namen.map(() => R.step(50, 200, 5));
    kvv = p.map(v => R.step(Math.round(v * 0.35), Math.round(v * 0.75), 1));
    min = namen.map(() => R.step(2, 12, 1));
    max = namen.map(() => R.step(500, 3000, 100));
    kf = R.step(50, 250, 10) * 1000;
    db = namen.map((_, i) => p[i] - kvv[i]);
    rel = namen.map((_, i) => db[i] / min[i]);
    idx = namen.map((_, i) => i).sort((a, b) => rel[b] - rel[a]);
    bedarf = namen.reduce((a, _, i) => a + max[i] * min[i], 0);
    kap = Math.round(bedarf * R.int(55, 85) / 100 / 100) * 100;
    versuch++;
  } while (versuch < 60 && (
    /* Rangfolge muss eindeutig sein und die gelehrte Methode optimal */
    new Set(rel.map(v => v.toFixed(6))).size < 4 ||
    !_istGreedyOptimal(idx, kap, min, max, db)
  ));

  const menge = _programmVergeben(idx, kap, min, max, db).menge;
  const rang = namen.map(() => 0);
  idx.forEach((i, r) => { rang[i] = r + 1; });
  const verbrauch = namen.map((_, i) => menge[i] * min[i]);
  const dbGes = namen.map((_, i) => menge[i] * db[i]);
  const sum = a => a.reduce((q, b) => q + b, 0);
  const DB = sum(dbGes), be = DB - kf;
  const RANGOPT = ['1', '2', '3', '4'];

  return {
    titel: "Optimales Produktionsprogramm bei einem Engpass",
    frage: `<p>Vier Erzeugnisse durchlaufen dieselbe Engpassmaschine mit einer Kapazität von <b>${nf(kap, 0)} Minuten</b> je Periode. Die Fixkosten betragen <b>${eur(kf, 0)}</b>.</p>
<p>Preise: ${namen.map((n, i) => `${n} <b>${eur(p[i], 0)}</b>`).join(', ')}. Variable Stückkosten: ${namen.map((n, i) => `${n} <b>${eur(kvv[i], 0)}</b>`).join(', ')}. Maschinenminuten je Stück: ${namen.map((n, i) => `${n} <b>${nf(min[i], 0)}</b>`).join(', ')}. Absatzhöchstmengen: ${namen.map((n, i) => `${n} <b>${nf(max[i], 0)}</b>`).join(', ')} Stück.</p>`,
    gitter: [{
      titel: "Rangfolge nach relativem Deckungsbeitrag",
      hinweis: "Ohne Engpass entscheidet der absolute db – mit Engpass der relative.",
      breit: true,
      kopf: [[H('Position'), ...namen.map(n => H('Erzeugnis ' + n, 1, 1, 'num')), H('Summe', 1, 1, 'num')]],
      zeilen: [
        Z('Preis je Stück in €', [...p.map((v, i) => INE('p' + i, v)), X()]),
        Z('− Variable Stückkosten in €', [...kvv.map((v, i) => INE('k' + i, v)), X()]),
        Z('= Absoluter db in €/Stück', [...db.map((v, i) => INE('d' + i, v)), X()], 'sum'),
        Z('Engpassminuten je Stück', [...min.map((v, i) => INE('m' + i, v)), X()]),
        Z('Relativer db in €/Minute', [...rel.map((v, i) => INE('r' + i, v)), X()], 'erg'),
        Z('Rangfolge', [...namen.map((n, i) => SEL('g' + i, RANGOPT[rang[i] - 1], RANGOPT)), X()]),
        Z('Absatzhöchstmenge in Stück', [...max.map((v, i) => IN('x' + i, v, 1.01)), X()]),
        Z('Produktionsmenge in Stück', [...menge.map((v, i) => IN('q' + i, v, 0.51)), X()], 'erg'),
        Z('Beanspruchte Minuten', [...verbrauch.map((v, i) => IN('c' + i, v, 1.01)), IN('c_s', sum(verbrauch), 1.01)]),
        Z('Deckungsbeitrag gesamt in €', [...dbGes.map((v, i) => IN('t' + i, v, 1.01)), IN('t_s', DB, 1.01)], 'abschluss')
      ]
    }, {
      titel: "Betriebsergebnis",
      kopf: [[H('Position'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Summe der Deckungsbeiträge', [IN('e_db', DB, 1.01)]),
        Z('− Fixkosten', [IN('e_kf', kf)]),
        Z('= Betriebsergebnis', [IN('e_be', be, 1.01)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Absoluter Deckungsbeitrag", b: namen.map((n, i) => `${n}: ${nf(p[i], 0)} − ${nf(kvv[i], 0)} = ${eur(db[i], 0)}`).join('\n') },
      { t: "2. Engpass prüfen", b: `Bedarf bei voller Absatzmenge:\n${namen.map((n, i) => `${n}: ${nf(max[i], 0)} × ${nf(min[i], 0)} = ${nf(max[i] * min[i], 0)} Min.`).join('\n')}\n-----------------------------------\nΣ = ${nf(bedarf, 0)} Min.  >  Kapazität ${nf(kap, 0)} Min.\n→ Engpass. Der RELATIVE db entscheidet.` },
      { t: "3. Relativer db und Rangfolge", b: namen.map((n, i) => `${n}: ${nf(db[i], 0)} ÷ ${nf(min[i], 0)} = ${eur(rel[i])} je Minute  → Rang ${rang[i]}`).join('\n') + `\n\nRangfolge: ${idx.map(i => namen[i]).join(' > ')}` },
      { t: "4. Kapazität vergeben", b: (() => {
          let r = kap, out = '';
          idx.forEach(i => {
            const m = menge[i];
            out += `${namen[i]}: min(${nf(max[i], 0)} Stück; ${nf(r, 0)} ÷ ${nf(min[i], 0)} = ${nf(Math.floor(r / min[i]), 0)}) = ${nf(m, 0)} Stück\n     verbraucht ${nf(m * min[i], 0)} Min. → Rest ${nf(r - m * min[i], 0)} Min.\n`;
            r -= m * min[i];
          });
          return out + `\nGenutzte Kapazität: ${nf(kap - r, 0)} von ${nf(kap, 0)} Min.`;
        })() },
      { t: "5. Ergebnis", b: namen.map((n, i) => `${n}: ${nf(menge[i], 0)} × ${nf(db[i], 0)} = ${eur(dbGes[i], 0)}`).join('\n') + `\n-----------------------------------\nΣ DB           ${nf(DB, 0)}\n− Fixkosten    ${nf(kf, 0)}\n= Betriebsergebnis ${eur(be, 0)}` }
    ]
  };
};

/* ---------- Entscheidungsrechnungen ---------- */

GEN.preisuntergrenze = () => {
  const kv = R.step(20, 90, 1);
  const kfStk = R.step(10, 60, 1);
  const k = kv + kfStk;
  const menge = R.step(200, 1500, 50);
  const engMin = R.step(2, 10, 1);
  const dbVerdraengt = R.step(3, 12, 1);
  const opp = dbVerdraengt * engMin;
  const pEng = kv + opp;

  return {
    titel: "Preisuntergrenzen",
    frage: `<p>Für ein Erzeugnis betragen die variablen Stückkosten <b>${eur(kv, 0)}</b> und die anteiligen Fixkosten <b>${eur(kfStk, 0)}</b> je Stück. Ein Kunde fragt <b>${nf(menge, 0)} Stück</b> an. Jedes Stück beansprucht <b>${nf(engMin, 0)} Minuten</b> der Engpassmaschine; das verdrängte Produkt erwirtschaftet <b>${eur(dbVerdraengt, 0)} je Minute</b>.</p>`,
    gitter: [{
      titel: "Die drei Preisuntergrenzen",
      kopf: [[H('Situation'), H('Formel'), H('Preisuntergrenze in €/Stück', 1, 1, 'num')]],
      zeilen: [
        Z('Langfristig', [T('p = k (volle Selbstkosten)', 'mono'), INE('pu_l', k)]),
        Z('Kurzfristig, freie Kapazität', [T('p = kv', 'mono'), INE('pu_k', kv)]),
        Z('Kurzfristig, ausgelastete Kapazität', [T('p = kv + entgangener db', 'mono'), INE('pu_e', pEng)], 'erg')
      ]
    }, {
      titel: "Opportunitätskosten des Zusatzauftrags",
      kopf: [[H('Position'), H('Wert', 1, 1, 'num')]],
      zeilen: [
        Z('Engpassminuten je Stück', [INE('o_min', engMin)]),
        Z('× relativer db des verdrängten Produkts in €/Min.', [INE('o_db', dbVerdraengt)]),
        Z('= entgangener db je Stück in €', [INE('o_stk', opp)], 'sum'),
        Z('Benötigte Engpassminuten insgesamt', [IN('o_ges_min', engMin * menge, 1.01)]),
        Z('= Entgangener Deckungsbeitrag insgesamt in €', [IN('o_ges', opp * menge, 1.01)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Langfristige Preisuntergrenze", b: `p = volle Selbstkosten = ${nf(kv, 0)} + ${nf(kfStk, 0)} = ${eur(k, 0)}\n\nAuf Dauer müssen alle Kosten gedeckt sein – nur dann bleibt die Substanz\nerhalten und Ersatzinvestitionen sind möglich.` },
      { t: "2. Kurzfristige Preisuntergrenze bei freier Kapazität", b: `p = kv = ${eur(kv, 0)}\n\nDie Fixkosten fallen ohnehin an und sind kurzfristig nicht\nentscheidungsrelevant. Jeder Preis über kv liefert einen positiven\nDeckungsbeitrag und verbessert das Ergebnis.` },
      { t: "3. Opportunitätskosten", b: `Je Stück werden ${nf(engMin, 0)} Engpassminuten belegt.\nJede Minute erwirtschaftet sonst ${eur(dbVerdraengt, 0)} Deckungsbeitrag.\n\nEntgangener db je Stück = ${nf(engMin, 0)} × ${nf(dbVerdraengt, 0)} = ${eur(opp, 0)}\nInsgesamt: ${nf(opp, 0)} × ${nf(menge, 0)} Stück = ${eur(opp * menge, 0)}` },
      { t: "4. Preisuntergrenze bei Engpass", b: `p = kv + entgangener db = ${nf(kv, 0)} + ${nf(opp, 0)} = ${eur(pEng, 0)}\n\nUnter diesem Preis verschlechtert der Auftrag das Betriebsergebnis,\nweil er wertvollere Produktion verdrängt.\nVerdrängt wird immer das Produkt mit dem NIEDRIGSTEN relativen db.` }
    ]
  };
};

GEN.zusatzauftrag = () => {
  const p = R.step(30, 120, 1);
  const kv = R.step(15, Math.max(20, p - 5), 1);
  const kfStk = R.step(8, 40, 1);
  const menge = R.step(500, 4000, 100);
  const zusatzKf = R.pick([0, 0, R.step(5, 40, 5) * 1000]);
  const db = p - kv, dbGes = db * menge, aend = dbGes - zusatzKf;
  const vollk = kv + kfStk;

  return {
    titel: "Zusatzauftrag bei freier Kapazität",
    frage: `<p>Ein Kunde bietet für <b>${nf(menge, 0)} Stück</b> einen Preis von <b>${eur(p, 0)}</b> je Stück. Die variablen Stückkosten betragen <b>${eur(kv, 0)}</b>, die vollen Selbstkosten <b>${eur(vollk, 0)}</b> je Stück. Es besteht freie Kapazität.${zusatzKf > 0 ? ` Für den Auftrag fallen zusätzliche Fixkosten von <b>${eur(zusatzKf, 0)}</b> an (Sonderwerkzeug).` : ''}</p>`,
    gitter: [{
      titel: "Beurteilung nach Voll- und Teilkosten",
      hinweis: "Die Vollkostensicht führt hier in die Irre – rechne beide, um den Unterschied zu sehen.",
      kopf: [[H('Position'), H('nach Vollkosten', 1, 1, 'num'), H('nach Teilkosten', 1, 1, 'num')]],
      zeilen: [
        Z('Preis je Stück in €', [INE('v_p', p), INE('t_p', p)]),
        Z('− Kosten je Stück in €', [INE('v_k', vollk), INE('t_k', kv)]),
        Z('= Ergebnis je Stück in €', [INE('v_e', p - vollk), INE('t_e', db)], 'sum'),
        Z('× Auftragsmenge in Stück', [X(), IN('t_m', menge, 1.01)]),
        Z('= Gesamtdeckungsbeitrag in €', [X(), IN('t_dbg', dbGes, 1.01)], 'erg')
      ]
    }, {
      titel: "Wirkung auf das Betriebsergebnis",
      kopf: [[H('Position'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Gesamtdeckungsbeitrag des Auftrags', [IN('w_db', dbGes, 1.01)]),
        Z('− Zusätzliche Fixkosten', [zusatzKf > 0 ? IN('w_kf', zusatzKf) : NIX('w_kf')]),
        Z('= Veränderung des Betriebsergebnisses', [IN('w_ae', aend, 1.01)], 'erg')
      ]
    }],
    felder: [{ k: 'z_ent', label: 'Entscheidung', type: 'select', sol: aend > 0 ? 'Auftrag annehmen' : 'Auftrag ablehnen', options: ['Auftrag annehmen', 'Auftrag ablehnen'] }],
    schritte: [
      { t: "1. Vollkostensicht wäre falsch", b: `${nf(p, 0)} − ${nf(vollk, 0)} = ${eur(p - vollk, 0)} je Stück\n${p < vollk ? '→ scheinbar ein Verlustauftrag. Diese Sicht führt in die Irre,\n  weil die Fixkosten ohnehin anfallen (sunk costs).' : '→ auch nach Vollkosten vorteilhaft.'}` },
      { t: "2. Teilkostensicht (richtig)", b: `db = p − kv = ${nf(p, 0)} − ${nf(kv, 0)} = ${eur(db, 0)}\nGesamt-DB = ${nf(db, 0)} × ${nf(menge, 0)} = ${eur(dbGes, 0)}` },
      { t: "3. Ergebniswirkung", b: `Gesamtdeckungsbeitrag       ${nf(dbGes, 0)}\n${zusatzKf > 0 ? '− zusätzliche Fixkosten     ' + nf(zusatzKf, 0) + '\n' : ''}= Änderung Betriebsergebnis ${eur(aend, 0)}\n\n→ ${aend > 0 ? 'ANNEHMEN. Das Betriebsergebnis verbessert sich um ' + eur(aend, 0) + '.' : 'ABLEHNEN. Das Betriebsergebnis verschlechtert sich.'}` },
      { t: "4. Voraussetzungen nennen (Punkte!)", b: `• freie Kapazität vorhanden (keine Verdrängung)\n• keine Rückwirkung auf das bestehende Preisgefüge\n• Auftrag ist einmalig und abgrenzbar\n• bei Engpass: zusätzlich die entgangenen Deckungsbeiträge einrechnen` }
    ]
  };
};

GEN.make_or_buy = () => {
  const kvE = R.step(20, 70, 1);
  const bezug = kvE + R.step(-8, 18, 1);
  const kfAbbau = R.step(10, 60, 5) * 1000;
  const menge = R.step(2000, 9000, 500);
  const gesamtEigen = kfAbbau + kvE * menge;
  const gesamtFremd = bezug * menge;
  const xkrit = bezug > kvE ? kfAbbau / (bezug - kvE) : null;

  return {
    titel: "Make-or-Buy (Eigenfertigung oder Fremdbezug)",
    frage: `<p>Ein Bauteil wird bisher selbst gefertigt: variable Stückkosten <b>${eur(kvE, 0)}</b>, abbaufähige Fixkosten <b>${eur(kfAbbau, 0)}</b> je Periode (die Spezialmaschine könnte verkauft werden). Ein Lieferant bietet zu <b>${eur(bezug, 0)}</b> je Stück an. Bedarf: <b>${nf(menge, 0)} Stück</b>.</p>`,
    gitter: [{
      titel: "Kostenvergleich bei der Bedarfsmenge",
      kopf: [[H('Position'), H('Eigenfertigung', 1, 1, 'num'), H('Fremdbezug', 1, 1, 'num')]],
      zeilen: [
        Z('Kosten je Stück in €', [INE('e_k', kvE), INE('f_k', bezug)]),
        Z('× Menge in Stück', [IN('e_m', menge, 1.01), IN('f_m', menge, 1.01)]),
        Z('= Variable/bezogene Kosten in €', [IN('e_v', kvE * menge), IN('f_v', bezug * menge)], 'sum'),
        Z('+ Abbaufähige Fixkosten in €', [IN('e_f', kfAbbau), NIX('f_f')]),
        Z('= Gesamtkosten in €', [IN('e_g', gesamtEigen), IN('f_g', gesamtFremd)], 'erg'),
        Z('Kostenvorteil der günstigeren Alternative in €', [IN('vor', Math.abs(gesamtEigen - gesamtFremd)), X()], 'abschluss')
      ]
    }, ...(xkrit !== null ? [{
      titel: "Kritische Menge",
      kopf: [[H('Schritt'), H('Rechnung'), H('Ergebnis', 1, 1, 'num')]],
      zeilen: [
        Z('Abbaufähige Fixkosten', [T('Kf', 'mono'), IN('x_kf', kfAbbau)]),
        Z('÷ Differenz Bezugspreis − kv', [T('p − kv', 'mono'), INE('x_d', bezug - kvE)]),
        Z('= Kritische Menge in Stück', [T('Kf ÷ (p − kv)', 'mono'), IN('x_x', xkrit, 1.01)], 'erg')
      ]
    }] : [])],
    felder: [{ k: 'mb_ent', label: 'Entscheidung', type: 'select', sol: gesamtEigen < gesamtFremd ? 'Eigenfertigung' : 'Fremdbezug', options: ['Eigenfertigung', 'Fremdbezug'] }],
    schritte: [
      { t: "1. Kostenvergleich", b: `Eigenfertigung: ${nf(kfAbbau, 0)} + ${nf(kvE, 0)} × ${nf(menge, 0)} = ${eur(gesamtEigen, 0)}\nFremdbezug   : ${nf(bezug, 0)} × ${nf(menge, 0)} = ${eur(gesamtFremd, 0)}\n---------------------------------------------------\nVorteil ${gesamtEigen < gesamtFremd ? 'Eigenfertigung' : 'Fremdbezug'}: ${eur(Math.abs(gesamtEigen - gesamtFremd), 0)}` },
      { t: "2. Kritische Menge", b: xkrit !== null
          ? `Kf + kv · x = Bezugspreis · x\n${nf(kfAbbau, 0)} = (${nf(bezug, 0)} − ${nf(kvE, 0)}) · x\nx_krit = ${nf(kfAbbau, 0)} ÷ ${nf(bezug - kvE, 0)} = ${nf(xkrit, 2)} Stück\n\nOberhalb lohnt die Eigenfertigung, unterhalb der Fremdbezug.\nBedarf ${nf(menge, 0)} Stück ${menge > xkrit ? '>' : '<'} x_krit → ${menge > xkrit ? 'Eigenfertigung' : 'Fremdbezug'}.`
          : `Der Bezugspreis (${eur(bezug, 0)}) liegt UNTER den variablen Stückkosten der\nEigenfertigung (${eur(kvE, 0)}). Es gibt keine kritische Menge –\nder Fremdbezug ist bei jeder Menge günstiger.` },
      { t: "3. Wichtige Einschränkungen", b: `• Verglichen wird mit den VARIABLEN Kosten der Eigenfertigung, nicht mit\n  den vollen Selbstkosten – nicht abbaufähige Fixkosten bleiben außen vor.\n• Bei ausgelasteter Kapazität kommt der entgangene db der verdrängten\n  Produkte als Opportunitätskosten hinzu.\n• Qualitative Faktoren: Lieferantenabhängigkeit, Qualität, Know-how-Verlust,\n  Lieferzuverlässigkeit, Beschäftigungssicherung, Geheimhaltung.` }
    ]
  };
};

/* ---------- Plankostenrechnung ---------- */

GEN.pkr_starr = () => {
  const xplan = R.step(1000, 5000, 100);
  /* Der Verrechnungssatz wird glatt gewählt, damit beim Weiterrechnen mit einem
     auf zwei Stellen gerundeten PKVS keine Abweichung entsteht. */
  const pkvs = R.step(20, 90, 1) + R.pick([0, 0.25, 0.5, 0.75]);
  const kplan = pkvs * xplan;
  const xist = Math.round(xplan * R.int(70, 118) / 100 / 10) * 10;
  const kverr = pkvs * xist;
  const kist = Math.round(kverr * R.int(92, 112) / 100 / 10) * 10;
  const ga = kverr - kist;

  return {
    titel: "Starre Plankostenrechnung",
    frage: `<p>Kostenstelle: Planbeschäftigung <b>${nf(xplan, 0)} Stück</b>, Plankosten <b>${eur(kplan, 0)}</b>. Tatsächlich gefertigt wurden <b>${nf(xist, 0)} Stück</b>; die Ist-Kosten (zu festen Verrechnungspreisen) betrugen <b>${eur(kist, 0)}</b>.</p>`,
    gitter: [{
      titel: "Abweichungsermittlung",
      hinweis: "Ungünstige Abweichungen mit Minuszeichen.",
      kopf: [[H('Größe'), H('Formel'), H('Wert', 1, 1, 'num')]],
      zeilen: [
        Z('Plankosten', [T('gegeben', 'mono'), IN('s_kp', kplan)]),
        Z('÷ Planbeschäftigung in Stück', [T('x_plan', 'mono'), IN('s_xp', xplan, 1.01)]),
        Z('= Plankostenverrechnungssatz in €/Stück', [T('K_plan ÷ x_plan', 'mono'), INE('s_pkvs', pkvs)], 'sum'),
        Z('× Ist-Beschäftigung in Stück', [T('x_ist', 'mono'), IN('s_xi', xist, 1.01)]),
        Z('= Verrechnete Plankosten', [T('PKVS · x_ist', 'mono'), IN('s_kv', kverr, 1.01)], 'erg'),
        Z('− Ist-Kosten', [T('K_ist', 'mono'), IN('s_ki', kist)]),
        Z('= Gesamtabweichung', [T('K_plan,verr − K_ist', 'mono'), IN('s_ga', ga, 1.01)], 'abschluss')
      ]
    }],
    felder: [{ k: 'pk_b', label: 'Beurteilung der Gesamtabweichung', type: 'select', sol: ga < 0 ? 'ungünstig – Kostenüberschreitung' : 'günstig – Kostenunterschreitung', options: ['günstig – Kostenunterschreitung', 'ungünstig – Kostenüberschreitung'] }],
    schritte: [
      { t: "1. Plankostenverrechnungssatz", b: `PKVS = ${nf(kplan, 0)} ÷ ${nf(xplan, 0)} = ${eur(pkvs)} je Stück` },
      { t: "2. Verrechnete Plankosten", b: `K_plan,verr = ${nf(pkvs, 2)} × ${nf(xist, 0)} = ${eur(kverr, 2)}` },
      { t: "3. Gesamtabweichung", b: `GA = ${nf(kverr, 2)} − ${nf(kist, 0)} = ${eur(ga, 2)}\n\n→ ${ga < 0 ? 'UNGÜNSTIG (Kostenüberschreitung): Die Ist-Kosten liegen über den\n  verrechneten Plankosten.' : 'GÜNSTIG (Kostenunterschreitung): Die Ist-Kosten liegen unter den\n  verrechneten Plankosten.'}` },
      { t: "4. Grenze der starren PKR", b: `Die Plankosten werden NICHT in fixe und variable Bestandteile getrennt.\nDadurch werden die Fixkosten wie variable Kosten verrechnet\n(Proportionalisierung), und die Gesamtabweichung lässt sich nicht in\nBeschäftigungs- und Verbrauchsabweichung zerlegen.\n\nMan weiß also nicht, OB unwirtschaftlich gearbeitet wurde oder ob nur die\nBeschäftigung anders ausgefallen ist.` }
    ]
  };
};

GEN.pkr_flexibel = () => {
  const xplan = R.step(1000, 5000, 100);
  const kv = R.step(8, 40, 1);
  /* Fixkosten als glatter Betrag je Stück ansetzen – so ist auch der
     Verrechnungssatz glatt und das Weiterrechnen bleibt exakt. */
  const kfStk = R.step(10, 45, 1) + R.pick([0, 0.5]);
  const kf = kfStk * xplan;
  const kplan = kf + kv * xplan;
  const xist = Math.round(xplan * R.int(70, 115) / 100 / 10) * 10;
  const pkvs = kplan / xplan;
  const kverr = pkvs * xist;
  const ksoll = kf + kv * xist;
  const kist = Math.round(ksoll * R.int(93, 110) / 100 / 10) * 10;
  const ga = kverr - kist, ba = kverr - ksoll, va = ksoll - kist;

  return {
    titel: "Flexible Plankostenrechnung – Abweichungsanalyse",
    frage: `<p>Kostenstelle „Fertigung II": Planbeschäftigung <b>${nf(xplan, 0)} Stück</b>, fixe Plankosten <b>${eur(kf, 0)}</b>, variable Plankosten <b>${eur(kv, 0)}</b> je Stück, Plankosten gesamt <b>${eur(kplan, 0)}</b>. Ist-Beschäftigung <b>${nf(xist, 0)} Stück</b>, Ist-Kosten (zu Planpreisen) <b>${eur(kist, 0)}</b>.</p>`,
    gitter: [{
      titel: "Vorbereitende Rechnung",
      kopf: [[H('Größe'), H('Formel'), H('Wert', 1, 1, 'num')]],
      zeilen: [
        Z('Plankostenverrechnungssatz in €/Stück', [T('K_plan ÷ x_plan', 'mono'), INE('v_pkvs', pkvs)]),
        Z('davon variabel in €/Stück', [T('kv', 'mono'), INE('v_kv', kv)]),
        Z('davon fix in €/Stück', [T('Kf ÷ x_plan', 'mono'), INE('v_kfs', kf / xplan)]),
        Z('Verrechnete Plankosten', [T('PKVS · x_ist', 'mono'), IN('v_kverr', kverr, 1.01)], 'erg'),
        Z('Sollkosten', [T('Kf + kv · x_ist', 'mono'), IN('v_ksoll', ksoll, 1.01)], 'erg'),
        Z('Ist-Kosten', [T('gegeben', 'mono'), IN('v_kist', kist)])
      ]
    }, {
      titel: "Abweichungsanalyse",
      hinweis: "Ungünstige Abweichungen mit Minuszeichen. Die Probe muss aufgehen.",
      kopf: [[H('Abweichung'), H('Formel'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Gesamtabweichung', [T('K_plan,verr − K_ist', 'mono'), IN('a_ga', ga, 1.01)]),
        Z('Beschäftigungsabweichung', [T('K_plan,verr − K_soll', 'mono'), IN('a_ba', ba, 1.01)], 'erg'),
        Z('Verbrauchsabweichung', [T('K_soll − K_ist', 'mono'), IN('a_va', va, 1.01)], 'erg'),
        Z('Probe: BA + VA', [T('muss die GA ergeben', 'mono'), IN('a_pr', ga, 1.01)], 'abschluss')
      ]
    }],
    felder: [
      { k: 'f_ba', label: 'Die Beschäftigungsabweichung ist …', type: 'select', sol: 'nicht vom Kostenstellenleiter zu verantworten', options: ['vom Kostenstellenleiter zu verantworten', 'nicht vom Kostenstellenleiter zu verantworten'] },
      { k: 'f_va', label: 'Die Verbrauchsabweichung ist …', type: 'select', sol: 'vom Kostenstellenleiter zu verantworten', options: ['vom Kostenstellenleiter zu verantworten', 'nicht vom Kostenstellenleiter zu verantworten'] }
    ],
    schritte: [
      { t: "1. Plankostenverrechnungssatz", b: `PKVS = ${nf(kplan, 0)} ÷ ${nf(xplan, 0)} = ${eur(pkvs)} je Stück\ndarin: ${eur(kv, 0)} variabel + ${eur(kf / xplan)} fix` },
      { t: "2. Verrechnete Plankosten", b: `K_plan,verr = ${nf(pkvs, 2)} × ${nf(xist, 0)} = ${eur(kverr, 2)}\n\nHier werden die Fixkosten proportional mitverrechnet – genau daraus\nentsteht die Beschäftigungsabweichung.` },
      { t: "3. Sollkosten", b: `K_soll = Kf + kv · x_ist = ${nf(kf, 0)} + ${nf(kv, 0)} × ${nf(xist, 0)} = ${eur(ksoll, 0)}\n\nDas sind die Kosten, die bei der Ist-Beschäftigung hätten anfallen DÜRFEN.` },
      { t: "4. Die drei Abweichungen", b: `GA = ${nf(kverr, 2)} − ${nf(kist, 0)} = ${eur(ga, 2)}\nBA = ${nf(kverr, 2)} − ${nf(ksoll, 0)} = ${eur(ba, 2)}\nVA = ${nf(ksoll, 0)} − ${nf(kist, 0)} = ${eur(va, 2)}\n\nPROBE: ${nf(ba, 2)} + ${nf(va, 2)} = ${nf(ba + va, 2)} = GA ✓` },
      { t: "5. Interpretation", b: `Beschäftigungsabweichung ${eur(ba, 2)} – ${ba < 0 ? 'FixkostenUNTERdeckung: Die Ist-Beschäftigung\nliegt unter der Planbeschäftigung.' : 'FixkostenÜBERdeckung: Die Ist-Beschäftigung\nliegt über der Planbeschäftigung.'}\nNICHT zurechenbar: Die Beschäftigung wird von außen bestimmt (Absatzlage),\nund die BA ist kein Mehrverbrauch, sondern ein Verrechnungsfehler des\nVollkostensystems.\n\nVerbrauchsabweichung ${eur(va, 2)} – ${va < 0 ? 'echte UNWIRTSCHAFTLICHKEIT: mehr verbraucht\nals bei der Ist-Beschäftigung zulässig (Ausschuss, Störungen, Überstunden).' : 'wirtschaftliches Arbeiten: weniger verbraucht\nals bei der Ist-Beschäftigung zulässig.'}\nSie IST zu verantworten und ist der eigentliche Zweck der PKR.` }
    ]
  };
};

/* ============================================================
   Metadaten für die Aufgabenübersicht
   ============================================================ */
const AUFGABEN_META = {
  theorie_grundlagen: { name: "Theoriefragen", woche: 1 },
  begriffe_zuordnung: { name: "Begriffe: Aufwand ↔ Kosten", woche: 1 },
  ergebnistabelle_zuordnung: { name: "Ergebnistabelle: Spaltenzuordnung", woche: 1 },
  ergebnistabelle: { name: "Ergebnistabelle rechnen", woche: 1, prio: true },
  kennzahlen: { name: "Kennzahlen", woche: 1 },
  kalk_abschreibung: { name: "Kalkulatorische Abschreibung", woche: 2 },
  kalk_zinsen: { name: "Betriebsnotw. Kapital / kalk. Zinsen", woche: 2 },
  kalk_wagnis: { name: "Kalkulatorische Wagnisse", woche: 2 },
  kostenaufloesung: { name: "Kostenauflösung", woche: 2 },
  breakeven: { name: "Break-Even-Analyse", woche: 2 },
  verfahrenswahl: { name: "Wahl des Fertigungsverfahrens", woche: 2 },
  gewinnmaximum: { name: "Gewinnmaximum (nichtlinear)", woche: 2 },
  bab_zuschlagssaetze: { name: "BAB – Zuschlagssätze", woche: 2, prio: true },
  hk_umsatz: { name: "Herstellkosten Erzeugung ↔ Umsatz", woche: 2 },
  bab_mehrstufig: { name: "Mehrstufiger BAB", woche: 2, prio: true },
  maschinenstundensatz: { name: "Maschinenstundensatz", woche: 2 },
  kalkulation_vorwaerts: { name: "Zuschlagskalkulation vorwärts", woche: 3, prio: true },
  kalkulation_rueckwaerts: { name: "Rückwärtskalkulation", woche: 3 },
  kalkulation_differenz: { name: "Differenzkalkulation", woche: 3 },
  aequivalenzziffern: { name: "Äquivalenzziffernkalkulation", woche: 3 },
  deckungsbeitrag: { name: "Deckungsbeitragsrechnung", woche: 3 },
  dbr_mehrstufig: { name: "Mehrstufige DBR", woche: 3 },
  optimales_programm: { name: "Optimales Produktionsprogramm", woche: 3, prio: true },
  preisuntergrenze: { name: "Preisuntergrenzen", woche: 4 },
  zusatzauftrag: { name: "Zusatzauftrag", woche: 4 },
  make_or_buy: { name: "Make-or-Buy", woche: 4 },
  pkr_starr: { name: "Starre Plankostenrechnung", woche: 4 },
  pkr_flexibel: { name: "Flexible PKR / Abweichungsanalyse", woche: 4, prio: true }
};

if (typeof module !== 'undefined') module.exports = { GEN, AUFGABEN_META };
