/* ============================================================
   generators.js – Aufgabengeneratoren, Teil 1 (Woche 1 und 2)
   Alle Aufgaben werden als vollständig ausfüllbare Tabelle geliefert.
   ============================================================ */

const GEN = {};

/* ============================================================
   WOCHE 1
   ============================================================ */

const THEORIE_POOL = [
  { q: "Warum reicht die Finanzbuchhaltung für die Unternehmenssteuerung nicht aus?",
    a: "Die FIBU ist externes Rechnungswesen: gesetzlich vorgeschrieben (HGB/Steuerrecht), an Gläubiger, Finanzamt und Anteilseigner gerichtet, jahresbezogen und auf Aufwand/Ertrag aufgebaut. Sie ist dokumentations- und ausschüttungsorientiert, nicht entscheidungsorientiert.\n\nSie beantwortet nicht: Was kostet ein einzelnes Erzeugnis? In welcher Kostenstelle wird unwirtschaftlich gearbeitet? Welchen Preis muss ich mindestens verlangen? Welches Produkt soll ich fördern?\n\nZudem enthält die FIBU betriebsfremde, periodenfremde und außerordentliche Bestandteile, die das Bild des Betriebsprozesses verzerren, und sie erfasst umgekehrt echte Kosten nicht (kalk. Unternehmerlohn, kalk. EK-Zinsen). Die KLR bereinigt genau das." },
  { q: "Warum werden kalkulatorische Kosten angesetzt, obwohl sie in der FIBU nicht (so) vorkommen?",
    a: "Ziel der KLR ist eine verursachungsgerechte und im Zeitablauf vergleichbare Kostenrechnung. Dafür müssen alle Werteverzehre erfasst werden, die der betrieblichen Leistungserstellung dienen – unabhängig davon, ob sie handelsrechtlich Aufwand sind.\n\n• Zusatzkosten (kalk. Unternehmerlohn, kalk. EK-Zinsen, kalk. Miete): Diese Leistungen werden erbracht, erzeugen aber keinen Aufwand. Ohne Ansatz wäre die Kalkulation zu niedrig und Einzelunternehmen mit Kapitalgesellschaften nicht vergleichbar.\n• Anderskosten (kalk. Abschreibung, kalk. Wagnisse, kalk. Zinsen): Der bilanzielle Wert ist durch steuer- und handelsrechtliche Wahlrechte verzerrt. Die KLR setzt den betriebswirtschaftlich richtigen Wert an.\n\nErgebnis: gleichmäßige, von Bilanzpolitik unabhängige Kosten – Voraussetzung für Preisfindung und Wirtschaftlichkeitsvergleiche." },
  { q: "Erkläre den Unterschied zwischen nomineller und substanzieller Kapitalerhaltung bei der Abschreibung.",
    a: "Nominelle Kapitalerhaltung (FIBU): Abgeschrieben wird von den Anschaffungskosten. Über die Nutzungsdauer fließt genau der nominal gezahlte Euro-Betrag zurück. Bei steigenden Preisen reicht das nicht, um die Anlage zu ersetzen – die Substanz schrumpft.\n\nSubstanzielle Kapitalerhaltung (KLR): Abgeschrieben wird vom geschätzten Wiederbeschaffungswert, verteilt auf die betriebsgewöhnliche Nutzungsdauer. Dadurch wird über die Verkaufspreise so viel verdient, dass am Ende der Nutzungsdauer eine gleichwertige Anlage beschafft werden kann.\n\nDie Differenz erscheint in der Ergebnistabelle in der Spalte kostenrechnerische Korrekturen." },
  { q: "Wozu dient der Betriebsabrechnungsbogen? Warum sind Gemeinkosten überhaupt ein Problem?",
    a: "Einzelkosten lassen sich dem Kostenträger direkt zurechnen. Gemeinkosten entstehen für den Betrieb als Ganzes; eine direkte Zurechnung ist nicht möglich. Mit steigender Automatisierung wächst ihr Anteil, sodass eine pauschale Verteilung das Kalkulationsergebnis stark verfälschen würde.\n\nDer BAB löst das in zwei Schritten:\n1. Kostenstellenrechnung: Verteilung der Gemeinkosten über sachgerechte Schlüssel auf die Kostenstellen und Umlage der Hilfs- auf die Hauptkostenstellen.\n2. Bildung von Zuschlagssätzen je Hauptkostenstelle für die Kalkulation.\n\nZusätzlich ermöglicht der BAB die Wirtschaftlichkeitskontrolle je Kostenstelle und die Bewertung der Bestände." },
  { q: "Welche Bedeutung und welche Grenzen hat die Vollkostenrechnung?",
    a: "Bedeutung: unverzichtbar für die langfristige Preisfindung, die handelsrechtliche Bestandsbewertung und die langfristige Preisuntergrenze.\n\nGrenzen:\n• Proportionalisierung der Fixkosten – sie werden über Zuschlagssätze wie variable Kosten behandelt.\n• Falsche kurzfristige Entscheidungen – Zusatzaufträge mit positivem Deckungsbeitrag werden abgelehnt.\n• Fixkostendegressionsfalle: sinkende Menge → höhere Stückkosten → Preiserhöhung → weiter sinkende Menge.\n• Falsche Programmentscheidungen – ein scheinbarer Verlustbringer wird eliminiert, die Fixkosten bleiben.\n• Willkür bei der Schlüsselung der Gemeinkosten." },
  { q: "Nenne Vorzüge und Nachteile der Teilkostenrechnung gegenüber der Vollkostenrechnung.",
    a: "Vorzüge:\n• Keine Schlüsselung der Fixkosten – keine Willkür.\n• Richtige kurzfristige Entscheidungen: Zusatzauftrag, Preisuntergrenze, Make-or-Buy, Programmplanung.\n• Break-Even- und Sensitivitätsanalysen unmittelbar möglich.\n• Erfolgsbeitrag jedes Produkts über den Deckungsbeitrag sichtbar.\n• Geringerer Rechenaufwand.\n\nNachteile:\n• Ungeeignet für die langfristige Preisfindung.\n• Handelsrechtlich unzulässig für die Bestandsbewertung.\n• Trennung fix/variabel praktisch nicht immer eindeutig.\n• Gefahr, sich dauerhaft an zu niedrige Preise zu gewöhnen." },
  { q: "Was sagt der Deckungsbeitrag aus und warum ist er die Grundlage kurzfristiger Entscheidungen?",
    a: "db = p − kv. Der Deckungsbeitrag ist der Betrag, den eine verkaufte Einheit zur Deckung der Fixkosten und danach zum Gewinn beiträgt. DB = db · x; Betriebsergebnis = DB − Kf.\n\nKurzfristig sind die Fixkosten nicht beeinflussbar: Sie fallen an, ob der Auftrag angenommen wird oder nicht. Entscheidungsrelevant ist nur, was sich ändert – variable Kosten und Erlöse. Deshalb ist jeder Auftrag mit positivem Deckungsbeitrag kurzfristig vorteilhaft, selbst wenn sein Preis unter den vollen Selbstkosten liegt.\n\nEinschränkung: Bei Kapazitätsengpass entscheidet der relative Deckungsbeitrag." },
  { q: "Warum ist die Beschäftigungsabweichung dem Kostenstellenleiter nicht zurechenbar?",
    a: "BA = verrechnete Plankosten − Sollkosten. Sie entsteht ausschließlich durch die Proportionalisierung der Fixkosten: Bei einer Ist-Beschäftigung unter der Planbeschäftigung werden weniger Fixkosten verrechnet, als anfallen → Fixkostenunterdeckung.\n\nDie Beschäftigungshöhe wird von außen bestimmt: Absatzlage, Auftragseingang, Produktionsprogramm. Der Kostenstellenleiter kann sie nicht beeinflussen. Zudem ist die BA keine echte Abweichung im Sinne eines Mehrverbrauchs, sondern ein reiner Verrechnungsfehler des Vollkostensystems. Verantwortlich ist er nur für die Verbrauchsabweichung." },
  { q: "Was ist der eigentliche Zweck der Plankostenrechnung?",
    a: "Wirtschaftlichkeitskontrolle. Ist- und Normalkostenrechnung sind vergangenheitsorientiert und sagen nur, was war – nicht, ob es gut war, weil ein Maßstab fehlt. Die PKR setzt vorab Sollvorgaben und vergleicht sie mit den Ist-Kosten.\n\nDurch feste Verrechnungspreise wird die nicht beeinflussbare Preisabweichung ausgeschaltet. Die flexible PKR zerlegt die Gesamtabweichung in:\n• Beschäftigungsabweichung (Folge der Fixkostenproportionalisierung, nicht zu verantworten)\n• Verbrauchsabweichung (echte Unwirtschaftlichkeit, zu verantworten)" },
  { q: "Grenze Produktivität und Wirtschaftlichkeit voneinander ab.",
    a: "Produktivität ist ein reines Mengenverhältnis: Ausbringungsmenge ÷ Faktoreinsatzmenge, z. B. 40 Stück je Arbeitsstunde. Nur bei gleichartigen Gütern aussagefähig.\n\nWirtschaftlichkeit ist ein Wertverhältnis: W′ = Leistungen ÷ Kosten. Dimensionslos und damit auch bei heterogenen Gütern anwendbar. W′ > 1 wirtschaftlich, W′ < 1 unwirtschaftlich.\n\nRentabilität setzt einen Erfolg ins Verhältnis zum eingesetzten Kapital und ist eine Kapitalverzinsungsgröße." }
];

GEN.theorie_grundlagen = () => {
  const t = R.pick(THEORIE_POOL);
  return {
    titel: "Theoriefrage",
    offen: true,
    frage: `<p><b>${t.q}</b></p><p class="empty">Beantworte die Frage schriftlich in drei bis fünf Sätzen, bevor du die Musterantwort aufdeckst.</p>`,
    gitter: [], felder: [],
    schritte: [{ t: "Musterantwort", b: t.a }]
  };
};

const BEGRIFF_POOL = [
  ["Verbrauch von Fertigungsmaterial", "Grundkosten (Zweckaufwand)"],
  ["Fertigungslöhne der Produktionsmitarbeiter", "Grundkosten (Zweckaufwand)"],
  ["Gehälter der Verwaltung", "Grundkosten (Zweckaufwand)"],
  ["Stromkosten der Fertigungshalle", "Grundkosten (Zweckaufwand)"],
  ["Beiträge zur Berufsgenossenschaft", "Grundkosten (Zweckaufwand)"],
  ["Betriebliche Steuern (Grundsteuer, Kfz-Steuer)", "Grundkosten (Zweckaufwand)"],
  ["Spende an einen Sportverein", "Neutraler Aufwand"],
  ["Verlust aus dem Verkauf einer Maschine", "Neutraler Aufwand"],
  ["Aufwendungen für das vermietete Wohnhaus", "Neutraler Aufwand"],
  ["Steuernachzahlung für das Vorjahr", "Neutraler Aufwand"],
  ["Schaden durch Hochwasser im Lager", "Neutraler Aufwand"],
  ["Abschreibung auf Wertpapiere des Anlagevermögens", "Neutraler Aufwand"],
  ["Kalkulatorische Abschreibung auf Maschinen", "Anderskosten"],
  ["Kalkulatorisches Wagnis für Forderungsausfälle", "Anderskosten"],
  ["Kalkulatorische Zinsen auf das Fremdkapital", "Anderskosten"],
  ["Kalkulatorischer Unternehmerlohn (Einzelunternehmen)", "Zusatzkosten"],
  ["Kalkulatorische Zinsen auf das Eigenkapital", "Zusatzkosten"],
  ["Kalkulatorische Miete für private Betriebsräume", "Zusatzkosten"],
  ["Umsatzerlöse aus dem Verkauf von Fertigerzeugnissen", "Grundleistung (Zweckertrag)"],
  ["Bestandserhöhung an fertigen Erzeugnissen", "Grundleistung (Zweckertrag)"],
  ["Andere aktivierte Eigenleistungen", "Grundleistung (Zweckertrag)"],
  ["Mieterträge aus dem vermieteten Wohnhaus", "Neutraler Ertrag"],
  ["Erlöse aus Anlagenabgängen", "Neutraler Ertrag"],
  ["Erträge aus der Auflösung einer Rückstellung (Vorjahr)", "Neutraler Ertrag"],
  ["Zins- und Dividendenerträge", "Neutraler Ertrag"]
];
const BEGRIFF_OPT = ["Grundkosten (Zweckaufwand)", "Neutraler Aufwand", "Anderskosten", "Zusatzkosten", "Grundleistung (Zweckertrag)", "Neutraler Ertrag"];

GEN.begriffe_zuordnung = () => {
  const items = R.shuffle(BEGRIFF_POOL).slice(0, 10);
  return {
    titel: "Begriffe zuordnen: Aufwand ↔ Kosten",
    frage: `<p>Ordne jede Position der richtigen Kategorie zu. Das ist der erste Schritt jeder Ergebnistabellen-Aufgabe – ohne saubere Klassifizierung geht die Abstimmung nicht auf.</p>`,
    gitter: [{
      titel: "Klassifizierung",
      kopf: [[H('Position'), H('Kategorie')]],
      zeilen: items.map((it, i) => Z(it[0], [SEL('b' + i, it[1], BEGRIFF_OPT)]))
    }],
    felder: [],
    schritte: [{
      t: "Systematik", b:
`Zweckaufwand      → Grundkosten (wertgleich in FIBU und KLR)
Neutraler Aufwand → betriebsfremd / periodenfremd / außerordentlich → NICHT in die KLR
Anderskosten      → in der FIBU vorhanden, in der KLR in anderer Höhe
Zusatzkosten      → in der FIBU überhaupt nicht vorhanden
Zweckertrag       → Grundleistung
Neutraler Ertrag  → betriebsfremd / periodenfremd / außerordentlich`
    }, { t: "Lösung", b: items.map(it => `${it[0]}\n   → ${it[1]}`).join('\n') }]
  };
};

const SPALTEN_OPT = [
  "RK I + Betriebsergebnis (c)",
  "RK I + unternehmensbez. Abgrenzung (a)",
  "RK I + kostenrechn. Korrekturen (b) + Betriebsergebnis (c)",
  "nur kostenrechn. Korrekturen (b) + Betriebsergebnis (c)"
];
const SPALTEN_POOL = [
  ["Aufwendungen für Rohstoffe", 0], ["Löhne", 0], ["Gehälter", 0], ["Umsatzerlöse", 0],
  ["Mehrbestand an fertigen Erzeugnissen", 0], ["Aufwendungen für Betriebsstoffe", 0],
  ["Andere aktivierte Eigenleistungen", 0], ["Soziale Abgaben", 0],
  ["Spende an das Rote Kreuz", 1], ["Mieterträge aus dem Wohnhaus", 1],
  ["Verlust aus dem Abgang von Anlagevermögen", 1], ["Erträge aus Finanzanlagen", 1],
  ["Steuernachzahlung für Vorjahre", 1], ["Abschreibungen auf Wertpapiere", 1],
  ["Bilanzielle Abschreibung / kalk. Abschreibung", 2], ["Zinsaufwand / kalk. Zinsen", 2],
  ["Forderungsverluste / kalk. Wagnis", 2],
  ["Kalkulatorischer Unternehmerlohn", 3], ["Kalkulatorische Miete (eigene Räume)", 3],
  ["Kalkulatorische Zinsen auf das Eigenkapital", 3]
];

GEN.ergebnistabelle_zuordnung = () => {
  const items = R.shuffle(SPALTEN_POOL).slice(0, 9);
  return {
    titel: "Ergebnistabelle: In welche Spalten gehört die Position?",
    frage: `<p>Die Ergebnistabelle besteht aus RK I (GuV) und RK II mit (a) unternehmensbezogener Abgrenzung, (b) kostenrechnerischen Korrekturen und (c) Betriebsergebnisrechnung. Wo erscheint jede Position?</p>`,
    gitter: [{
      titel: "Spaltenzuordnung",
      kopf: [[H('Position'), H('Erscheint in')]],
      zeilen: items.map((it, i) => Z(it[0], [SEL('s' + i, SPALTEN_OPT[it[1]], SPALTEN_OPT)]))
    }],
    felder: [],
    schritte: [{
      t: "Regel", b:
`Grundkosten / Grundleistungen : RK I  → direkt in (c). (a) und (b) bleiben leer.
Neutrale Posten               : RK I  → (a). Erscheinen NICHT in (c).
Anderskosten                  : RK I mit dem BILANZIELLEN Wert
                                (b) links = bilanzieller Wert, rechts = kalkulatorischer Wert
                                (c) = kalkulatorischer Wert
Zusatzkosten                  : in RK I gar nicht!
                                (b) nur rechts (verrechnete Kosten), (c) als Kosten`
    }, { t: "Lösung", b: items.map(it => `${it[0]}\n   → ${SPALTEN_OPT[it[1]]}`).join('\n') }]
  };
};

/* ---------- Die große Ergebnistabelle ---------- */
GEN.ergebnistabelle = () => {
  const U   = R.step(900, 1600, 10) * 1000;
  const BE  = R.step(10, 80, 5) * 1000;
  const AE  = R.step(8, 40, 2) * 1000;
  const ME  = R.step(4, 20, 1) * 1000;
  const FE  = R.step(3, 14, 1) * 1000;
  const MA  = R.step(300, 600, 10) * 1000;
  const LO  = R.step(300, 600, 10) * 1000;
  const GE  = R.step(150, 300, 10) * 1000;
  const BAb = R.step(50, 120, 5) * 1000;
  const ZA  = R.step(12, 40, 2) * 1000;
  const VA  = R.step(4, 20, 1) * 1000;
  const SP  = R.step(1, 8, 1) * 1000;
  const KA  = BAb + R.step(6, 30, 2) * 1000;
  const KZ  = ZA + R.step(8, 30, 2) * 1000;
  const KU  = R.step(60, 130, 6) * 1000;

  /* art: zweckA | neutralA | anders | zusatz | zweckE | neutralE */
  const pos = [
    { n: "5000 Umsatzerlöse für eigene Erzeugnisse", art: 'zweckE',   v: U },
    { n: "5200 Mehrbestand an fertigen Erzeugnissen", art: 'zweckE',  v: BE },
    { n: "5300 Andere aktivierte Eigenleistungen",    art: 'zweckE',  v: AE },
    { n: "5400 Mieterträge (vermietetes Wohnhaus)",   art: 'neutralE',v: ME },
    { n: "5600 Erträge aus Finanzanlagen",            art: 'neutralE',v: FE },
    { n: "6000 Aufwendungen für Rohstoffe",           art: 'zweckA',  v: MA },
    { n: "6200 Löhne",                                art: 'zweckA',  v: LO },
    { n: "6300 Gehälter",                             art: 'zweckA',  v: GE },
    { n: "6520 Abschreibungen auf Sachanlagen",       art: 'anders',  v: BAb, k: KA },
    { n: "7510 Zinsaufwendungen",                     art: 'anders',  v: ZA,  k: KZ },
    { n: "6979 Verluste aus Anlagenabgängen",         art: 'neutralA',v: VA },
    { n: "6960 Spende an gemeinnützigen Verein",      art: 'neutralA',v: SP },
    { n: "Kalkulatorischer Unternehmerlohn",          art: 'zusatz',  k: KU }
  ];

  const muster = {
    zweckA:   p => [p.v, null, null, null, null, null, p.v, null],
    neutralA: p => [p.v, null, p.v, null, null, null, null, null],
    anders:   p => [p.v, null, null, null, p.v, p.k, p.k, null],
    zusatz:   p => [null, null, null, null, null, p.k, p.k, null],
    zweckE:   p => [null, p.v, null, null, null, null, null, p.v],
    neutralE: p => [null, p.v, null, p.v, null, null, null, null]
  };
  const werte = pos.map(p => muster[p.art](p));
  const sp = i => werte.reduce((a, r) => a + (r[i] || 0), 0);
  const c = [0, 1, 2, 3, 4, 5, 6, 7].map(sp);

  const s1 = saldoZellen('rk1', c[0], c[1]);
  const s2 = saldoZellen('abg', c[2], c[3]);
  const s3 = saldoZellen('kor', c[4], c[5]);
  const s4 = saldoZellen('bet', c[6], c[7]);

  const gesamt  = s1.ergebnis, abg = s2.ergebnis, korr = s3.ergebnis, betrieb = s4.ergebnis;
  const neutral = r2(abg + korr);

  const zeilen = pos.map((p, r) =>
    Z(p.n, werte[r].map((v, i) => v === null ? NIX(`z${r}_${i}`) : IN(`z${r}_${i}`, v))));

  zeilen.push(Z('Summen', [s1.summe[0], s1.summe[1], s2.summe[0], s2.summe[1], s3.summe[0], s3.summe[1], s4.summe[0], s4.summe[1]], 'sum'));
  zeilen.push(Z('Saldo (Ergebnis der Spalte)', [s1.saldo[0], s1.saldo[1], s2.saldo[0], s2.saldo[1], s3.saldo[0], s3.saldo[1], s4.saldo[0], s4.saldo[1]], 'erg'));
  zeilen.push(Z('Abschlusssummen', [s1.abschluss[0], s1.abschluss[1], s2.abschluss[0], s2.abschluss[1], s3.abschluss[0], s3.abschluss[1], s4.abschluss[0], s4.abschluss[1]], 'abschluss'));

  const angabe = pos.filter(p => p.art !== 'zusatz')
    .map(p => `<tr><td>${p.n}</td><td class="num">${nf(p.v, 2)}</td></tr>`).join('');

  return {
    titel: "Ergebnistabelle vollständig aufstellen",
    frage: `<p>In der Finanzbuchhaltung der <b>Wilhelm KG</b> sind für die Abrechnungsperiode folgende Aufwendungen und Erträge erfasst worden (in €):</p>
<table><thead><tr><th>Konto</th><th class="num">Betrag</th></tr></thead><tbody>${angabe}</tbody></table>
<p><b>Zusatzangaben der Kostenrechnung:</b> Die kalkulatorischen Abschreibungen betragen <b>${eur(KA, 2)}</b>, die kalkulatorischen Zinsen <b>${eur(KZ, 2)}</b>. Für den mitarbeitenden Inhaber ist ein kalkulatorischer Unternehmerlohn von <b>${eur(KU, 2)}</b> anzusetzen.</p>
<p>Erstelle die Ergebnistabelle. Trage in jede Zeile die Beträge in die zutreffenden Spalten ein – Felder, die leer bleiben müssen, lässt du frei. Schließe die Tabelle mit Summen-, Saldo- und Abschlusszeile ab.</p>`,
    gitter: [{
      titel: "Ergebnistabelle",
      hinweis: "Erst klassifizieren, dann eintragen. Der Saldo steht immer auf der kleineren Seite.",
      breit: true,
      kopf: [
        [H('Position', 1, 3), H('Finanzbuchhaltung (RK I)', 2), H('Kosten- und Leistungsrechnung (RK II)', 6)],
        [H('Gesamtergebnisrechnung', 2), H('Abgrenzungsrechnung', 4), H('Betriebsergebnisrechnung', 2)],
        [H('Aufwendungen', 1, 1, 'num'), H('Erträge', 1, 1, 'num'),
         H('(a) neutrale Aufwendungen', 1, 1, 'num'), H('(a) neutrale Erträge', 1, 1, 'num'),
         H('(b) Aufwendungen lt. FIBU', 1, 1, 'num'), H('(b) verrechnete Kosten', 1, 1, 'num'),
         H('Kosten', 1, 1, 'num'), H('Leistungen', 1, 1, 'num')]
      ],
      zeilen
    }, {
      titel: "Abstimmung",
      hinweis: "Verluste mit Minuszeichen. Geht die Probe nicht auf, ist eine Zeile falsch klassifiziert.",
      kopf: [[H('Größe'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Gesamtergebnis RK I', [IN('e_ge', gesamt)]),
        Z('Ergebnis der unternehmensbezogenen Abgrenzung (a)', [IN('e_abg', abg)]),
        Z('Ergebnis der kostenrechnerischen Korrekturen (b)', [IN('e_kor', korr)]),
        Z('Neutrales Ergebnis (a + b)', [IN('e_neu', neutral)]),
        Z('Betriebsergebnis (c)', [IN('e_be', betrieb)], 'erg'),
        Z('Probe: neutrales Ergebnis + Betriebsergebnis', [IN('e_pr', gesamt)], 'abschluss')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Klassifizieren", b: pos.map(p => `${p.n}\n   → ${{ zweckA: 'Zweckaufwand → Grundkosten', neutralA: 'neutraler Aufwand', anders: 'Anderskosten', zusatz: 'Zusatzkosten', zweckE: 'Zweckertrag → Grundleistung', neutralE: 'neutraler Ertrag' }[p.art]}`).join('\n') },
      { t: "2. Rechenkreis I", b: `Σ Aufwendungen = ${nf(c[0], 2)}\nΣ Erträge      = ${nf(c[1], 2)}\nSaldo ${c[1] > c[0] ? '(auf der Aufwandsseite)' : '(auf der Ertragsseite)'} = ${nf(Math.abs(gesamt), 2)}\nGesamtergebnis = ${eur(gesamt, 2)}` },
      { t: "3. Spalte (a) – unternehmensbezogene Abgrenzung", b: `Σ neutrale Aufwendungen = ${nf(c[2], 2)}  (Verlust Anlagenabgang, Spende)\nΣ neutrale Erträge      = ${nf(c[3], 2)}  (Mieterträge, Finanzanlagen)\nAbgrenzungsergebnis = ${nf(c[3], 2)} − ${nf(c[2], 2)} = ${eur(abg, 2)}` },
      { t: "4. Spalte (b) – kostenrechnerische Korrekturen", b: `Aufwendungen lt. FIBU (bilanziell):\n  Abschreibungen ${nf(BAb, 2)} + Zinsaufwand ${nf(ZA, 2)} = ${nf(c[4], 2)}\nVerrechnete Kosten (kalkulatorisch):\n  ${nf(KA, 2)} + ${nf(KZ, 2)} + ${nf(KU, 2)} = ${nf(c[5], 2)}\n\nErgebnis = verrechnete Kosten − Aufwendungen lt. FIBU\n         = ${nf(c[5], 2)} − ${nf(c[4], 2)} = ${eur(korr, 2)}\n\nDer kalkulatorische Unternehmerlohn hat links KEINEN Gegenposten –\nin der FIBU ist er kein Aufwand.` },
      { t: "5. Neutrales Ergebnis", b: `${eur(abg, 2)} + ${eur(korr, 2)} = ${eur(neutral, 2)}` },
      { t: "6. Spalte (c) – Betriebsergebnisrechnung", b: `Σ Kosten     = ${nf(MA, 2)} + ${nf(LO, 2)} + ${nf(GE, 2)} + ${nf(KA, 2)} + ${nf(KZ, 2)} + ${nf(KU, 2)} = ${nf(c[6], 2)}\nΣ Leistungen = ${nf(U, 2)} + ${nf(BE, 2)} + ${nf(AE, 2)} = ${nf(c[7], 2)}\nBetriebsergebnis = ${eur(betrieb, 2)}` },
      { t: "7. Abstimmung", b: `Gesamtergebnis RK I = neutrales Ergebnis + Betriebsergebnis\n${eur(gesamt, 2)} = ${eur(neutral, 2)} + ${eur(betrieb, 2)}  ✓` }
    ]
  };
};

GEN.kennzahlen = () => {
  const kosten = R.step(800, 1400, 10) * 1000;
  const w = R.pick([0.94, 0.97, 1.03, 1.06, 1.09, 1.12]);
  const leist = Math.round(kosten * w);
  const ekA = R.step(400, 900, 10) * 1000;
  const ekE = ekA + R.step(20, 120, 10) * 1000;
  const ju = R.step(40, 160, 5) * 1000;
  const umsatz = leist + R.step(20, 90, 5) * 1000;
  const wq = leist / kosten, ekD = (ekA + ekE) / 2;
  const ekr = ju * 100 / ekD, umr = ju * 100 / umsatz;

  return {
    titel: "Kennzahlen: Wirtschaftlichkeit und Rentabilität",
    frage: `<p>Für das abgelaufene Geschäftsjahr liegen vor: Leistungen <b>${eur(leist, 0)}</b>, Kosten <b>${eur(kosten, 0)}</b>, Umsatzerlöse <b>${eur(umsatz, 0)}</b>, Jahresüberschuss <b>${eur(ju, 0)}</b>, Eigenkapital am 01.01. <b>${eur(ekA, 0)}</b> und am 31.12. <b>${eur(ekE, 0)}</b>.</p>`,
    gitter: [{
      titel: "Kennzahlenberechnung",
      hinweis: "Prozentwerte auf zwei Nachkommastellen.",
      kopf: [[H('Kennzahl'), H('Formel'), H('Wert', 1, 1, 'num')]],
      zeilen: [
        Z('Wirtschaftlichkeit W′', [T('Leistungen ÷ Kosten', 'mono'), IN('k_w', wq, 0.006)]),
        Z('Ø Eigenkapital', [T('(EK Anfang + EK Ende) ÷ 2', 'mono'), IN('k_ekd', ekD)]),
        Z('Eigenkapitalrentabilität in %', [T('JÜ · 100 ÷ Ø EK', 'mono'), INP('k_ekr', ekr)]),
        Z('Umsatzrentabilität in %', [T('JÜ · 100 ÷ Umsatzerlöse', 'mono'), INP('k_umr', umr)])
      ]
    }],
    felder: [{ k: 'k_int', label: 'Wie ist die Wirtschaftlichkeit zu beurteilen?', type: 'select', sol: wq > 1 ? 'wirtschaftlich – es entsteht ein Betriebsgewinn' : 'unwirtschaftlich – es entsteht ein Betriebsverlust', options: ['wirtschaftlich – es entsteht ein Betriebsgewinn', 'unwirtschaftlich – es entsteht ein Betriebsverlust'] }],
    schritte: [
      { t: "1. Wirtschaftlichkeit", b: `W′ = ${nf(leist, 0)} ÷ ${nf(kosten, 0)} = ${nf(wq, 4)}\n\n${wq > 1 ? 'W′ > 1 → wirtschaftlich; jedem Euro Kosten stehen ' + nf(wq, 2) + ' € Leistung\ngegenüber → positives Betriebsergebnis.' : 'W′ < 1 → unwirtschaftlich; die Kosten übersteigen die Leistungen\n→ Betriebsverlust.'}` },
      { t: "2. Ø Eigenkapital", b: `(${nf(ekA, 0)} + ${nf(ekE, 0)}) ÷ 2 = ${eur(ekD, 0)}` },
      { t: "3. Eigenkapitalrentabilität", b: `${nf(ju, 0)} · 100 ÷ ${nf(ekD, 0)} = ${pct(ekr)}\nVergleichsmaßstab: Kapitalmarktzins + Risikoprämie.` },
      { t: "4. Umsatzrentabilität", b: `${nf(ju, 0)} · 100 ÷ ${nf(umsatz, 0)} = ${pct(umr)}` }
    ]
  };
};

/* ============================================================
   WOCHE 2
   ============================================================ */

GEN.kalk_abschreibung = () => {
  const ak = R.step(80, 300, 10) * 1000;
  const ndSt = R.int(8, 12);
  const wbw = Math.round(ak * (1 + R.int(12, 40) / 100) / 1000) * 1000;
  const ndB = ndSt + R.int(1, 4);
  const bil = ak / ndSt, kalk = wbw / ndB, diff = kalk - bil;
  const s = saldoZellen('t', bil, kalk);

  return {
    titel: "Kalkulatorische Abschreibung",
    frage: `<p>Eine Fertigungsanlage wurde für <b>${eur(ak, 0)}</b> angeschafft. Die steuerliche Nutzungsdauer beträgt <b>${ndSt} Jahre</b>, die betriebsgewöhnliche Nutzungsdauer <b>${ndB} Jahre</b>. Der Wiederbeschaffungswert wird auf <b>${eur(wbw, 0)}</b> geschätzt. Es wird linear abgeschrieben. Die kalkulatorische Abschreibung wird über die Umsatzerlöse voll erstattet.</p>`,
    gitter: [{
      titel: "Gegenüberstellung",
      kopf: [[H('Größe'), H('Bilanzielle Abschreibung (FIBU)', 1, 1, 'num'), H('Kalkulatorische Abschreibung (KLR)', 1, 1, 'num')]],
      zeilen: [
        Z('Abschreibungsbasis', [IN('b_bas', ak), IN('k_bas', wbw)]),
        Z('Nutzungsdauer in Jahren', [INE('b_nd', ndSt), INE('k_nd', ndB)]),
        Z('Abschreibungssatz in %', [INP('b_satz', 100 / ndSt), INP('k_satz', 100 / ndB)]),
        Z('Abschreibung pro Jahr', [IN('b_afa', bil), IN('k_afa', kalk)], 'erg'),
        Z('Differenz (Anderskosten-Mehrbetrag)', [X(), IN('diff', diff)], 'abschluss')
      ]
    }, {
      titel: "Ausschnitt der Ergebnistabelle für diese Position",
      hinweis: "So wird die Anderskostenzeile eingetragen. Leere Felder freilassen.",
      breit: true,
      kopf: [
        [H('Konto', 1, 2), H('Gesamtergebnisrechnung (RK I)', 2), H('Kostenrechnerische Korrekturen', 2), H('Betriebsergebnisrechnung', 2)],
        [H('Aufwendungen', 1, 1, 'num'), H('Erträge', 1, 1, 'num'), H('Aufwendungen lt. FIBU', 1, 1, 'num'), H('verrechnete Kosten', 1, 1, 'num'), H('Kosten', 1, 1, 'num'), H('Leistungen', 1, 1, 'num')]
      ],
      zeilen: [
        Z('5000 Umsatzerlöse (Erstattung)', [NIX('e_a'), IN('e_b', kalk), NIX('e_c'), NIX('e_d'), NIX('e_e'), IN('e_f', kalk)]),
        Z('6520 Abschreibungen auf Sachanlagen', [IN('f_a', bil), NIX('f_b'), IN('f_c', bil), IN('f_d', kalk), IN('f_e', kalk), NIX('f_f')]),
        Z('Summen', [IN('g_a', bil), IN('g_b', kalk), IN('g_c', bil), IN('g_d', kalk), IN('g_e', kalk), IN('g_f', kalk)], 'sum'),
        Z('Saldo', [s.saldo[0], s.saldo[1], IN('h_c', diff), NIX('h_d'), NIX('h_e'), NIX('h_f')], 'erg'),
        Z('Abschlusssummen', [IN('i_a', kalk), IN('i_b', kalk), IN('i_c', kalk), IN('i_d', kalk), IN('i_e', kalk), IN('i_f', kalk)], 'abschluss')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Bilanzielle Abschreibung (FIBU)", b: `Anschaffungskosten ÷ steuerliche Nutzungsdauer\n= ${nf(ak, 0)} ÷ ${ndSt} = ${eur(bil)}   (${nf(100 / ndSt, 2)} % von den AK)\n\nZiel: nominelle Kapitalerhaltung – zurückverdient wird der gezahlte Betrag.` },
      { t: "2. Kalkulatorische Abschreibung (KLR)", b: `Wiederbeschaffungswert ÷ betriebsgewöhnliche Nutzungsdauer\n= ${nf(wbw, 0)} ÷ ${ndB} = ${eur(kalk)}   (${nf(100 / ndB, 2)} % vom WBW)\n\nZiel: substanzielle Kapitalerhaltung – die Anlage kann am Ende der\nNutzungsdauer tatsächlich ersetzt werden.` },
      { t: "3. Differenz", b: `${eur(kalk)} − ${eur(bil)} = ${eur(diff)}\n\nDas ist der Betrag, um den das Betriebsergebnis stärker belastet wird\nals die GuV. Er erscheint als Saldo der kostenrechnerischen Korrekturen.` },
      { t: "4. Eintragung in die Ergebnistabelle", b: `Konto 6520 steht in RK I mit dem BILANZIELLEN Wert ${nf(bil, 2)}.\nDerselbe Betrag noch einmal unter „Aufwendungen lt. FIBU".\nRechts daneben der KALKULATORISCHE Wert ${nf(kalk, 2)} als verrechnete Kosten –\nund genau dieser Wert auch in der Betriebsergebnisrechnung als Kosten.` }
    ]
  };
};

GEN.kalk_zinsen = () => {
  const grund = R.step(200, 500, 10) * 1000;
  const masch = R.step(400, 900, 20) * 1000;
  const bga   = R.step(80, 200, 10) * 1000;
  const wohn  = R.step(100, 250, 10) * 1000;
  const vorr  = R.step(150, 350, 10) * 1000;
  const ford  = R.step(80, 220, 10) * 1000;
  const bank  = R.step(20, 90, 5) * 1000;
  const wp    = R.step(30, 120, 10) * 1000;
  const lul   = R.step(60, 180, 10) * 1000;
  const anz   = R.step(20, 90, 5) * 1000;
  const zs    = R.pick([5, 5.5, 6, 6.5, 7, 7.5, 8, 9]);

  const av = grund + masch / 2 + bga / 2;
  const uv = vorr + ford + bank;
  const verm = av + uv, abzug = lul + anz, bnk = verm - abzug, zinsen = bnk * zs / 100;

  const bilanz = [
    ["Betriebsgrundstücke (nicht abnutzbar)", grund, grund, "voller Wert"],
    ["Maschinen (abnutzbar)", masch, masch / 2, "halber WBW"],
    ["Betriebs- und Geschäftsausstattung", bga, bga / 2, "halber WBW"],
    ["Vermietetes Wohnhaus", wohn, null, "nicht betriebsnotwendig"],
    ["Vorräte", vorr, vorr, "voller Wert"],
    ["Forderungen aus LuL", ford, ford, "voller Wert"],
    ["Kasse und Bankguthaben", bank, bank, "voller Wert"],
    ["Wertpapiere (Finanzanlage)", wp, null, "nicht betriebsnotwendig"]
  ];

  return {
    titel: "Betriebsnotwendiges Kapital und kalkulatorische Zinsen",
    frage: `<p>Aus der Bilanz (Werte zu Wiederbeschaffungswerten). Das <b>abnutzbare</b> Anlagevermögen ist mit dem halben Wiederbeschaffungswert anzusetzen (Durchschnittswertmethode), das nicht abnutzbare mit dem vollen Wert. Zinslos überlassenes Fremdkapital: Verbindlichkeiten aus LuL <b>${eur(lul, 0)}</b>, erhaltene Anzahlungen <b>${eur(anz, 0)}</b>. Kalkulatorischer Zinssatz: <b>${nf(zs, 1)} %</b>.</p>`,
    gitter: [{
      titel: "Schritt 1: Welche Positionen sind betriebsnotwendig?",
      hinweis: "Nicht betriebsnotwendige Positionen bleiben in der Ansatzspalte leer.",
      kopf: [[H('Bilanzposition'), H('Bilanzwert', 1, 1, 'num'), H('Ansatz betriebsnotw. Vermögen', 1, 1, 'num')]],
      zeilen: bilanz.map((b, i) => Z(b[0], [N(b[1]), b[2] === null ? NIX('bn' + i) : IN('bn' + i, b[2])]))
    }, {
      titel: "Schritt 2: Ermittlung des betriebsnotwendigen Kapitals",
      kopf: [[H('Position'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Betriebsnotwendiges Anlagevermögen', [IN('s_av', av)]),
        Z('+ Betriebsnotwendiges Umlaufvermögen', [IN('s_uv', uv)]),
        Z('= Betriebsnotwendiges Vermögen', [IN('s_verm', verm)], 'sum'),
        Z('− Abzugskapital', [IN('s_abz', abzug)]),
        Z('= Betriebsnotwendiges Kapital', [IN('s_bnk', bnk)], 'erg'),
        Z(`Kalkulatorische Zinsen (${nf(zs, 1)} %)`, [IN('s_z', zinsen)], 'abschluss')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Betriebsnotwendiges Anlagevermögen", b: `Grundstücke (nicht abnutzbar, voll)   ${nf(grund, 0)}\nMaschinen ${nf(masch, 0)} ÷ 2              ${nf(masch / 2, 0)}\nBGA ${nf(bga, 0)} ÷ 2                       ${nf(bga / 2, 0)}\n---------------------------------------------\n= ${eur(av, 0)}\n\nNICHT angesetzt: Wohnhaus ${nf(wohn, 0)} €, Wertpapiere ${nf(wp, 0)} € –\nsie dienen nicht dem Betriebszweck.` },
      { t: "2. Betriebsnotwendiges Umlaufvermögen", b: `Vorräte ${nf(vorr, 0)} + Forderungen ${nf(ford, 0)} + Kasse/Bank ${nf(bank, 0)}\n= ${eur(uv, 0)}` },
      { t: "3. Abzugskapital", b: `Verbindlichkeiten LuL ${nf(lul, 0)} + erhaltene Anzahlungen ${nf(anz, 0)} = ${eur(abzug, 0)}\n\nBegründung: Für zinslos überlassenes Kapital sind keine Zinsen zu erwirtschaften.` },
      { t: "4. Betriebsnotwendiges Kapital", b: `${nf(av, 0)} + ${nf(uv, 0)} = ${nf(verm, 0)} (Vermögen)\n${nf(verm, 0)} − ${nf(abzug, 0)} = ${eur(bnk, 0)}` },
      { t: "5. Kalkulatorische Zinsen", b: `${nf(bnk, 0)} × ${nf(zs, 1)} % = ${eur(zinsen)}\n\nDer auf das Eigenkapital entfallende Teil ist ZUSATZKOSTEN,\nder auf verzinsliches Fremdkapital entfallende Teil ANDERSKOSTEN.` }
    ]
  };
};

GEN.kalk_wagnis = () => {
  const jahre = [1, 2, 3, 4, 5].map(() => R.step(4, 26, 1) * 1000);
  const umsaetze = [1, 2, 3, 4, 5].map(() => R.step(1100, 1700, 50) * 1000);
  const basisAkt = R.step(1200, 1900, 50) * 1000;
  const sumV = jahre.reduce((a, b) => a + b, 0);
  const sumU = umsaetze.reduce((a, b) => a + b, 0);
  const avgV = sumV / 5, avgU = sumU / 5;
  const satz = avgV * 100 / avgU;
  const kosten = basisAkt * satz / 100;

  return {
    titel: "Kalkulatorisches Wagnis (Vertriebswagnis)",
    frage: `<p>Ein Industriebetrieb hatte in den letzten fünf Jahren Forderungsausfälle bei den nebenstehenden Umsätzen. Für die kommende Periode wird ein Umsatz von <b>${eur(basisAkt, 0)}</b> erwartet. Ermittle den Wagniszuschlagssatz und die kalkulatorischen Wagniskosten der Planperiode.</p>`,
    gitter: [{
      titel: "Ermittlung des Wagniszuschlagssatzes",
      kopf: [[H('Jahr'), H('Forderungsausfall', 1, 1, 'num'), H('Umsatz', 1, 1, 'num'), H('Wagnissatz in %', 1, 1, 'num')]],
      zeilen: [
        ...jahre.map((v, i) => Z('Jahr ' + (i + 1), [N(v), N(umsaetze[i]), INP('w' + i, v * 100 / umsaetze[i])])),
        Z('Summe', [IN('w_sv', sumV), IN('w_su', sumU), X()], 'sum'),
        Z('Durchschnitt', [IN('w_av', avgV), IN('w_au', avgU), INP('w_satz', satz)], 'erg')
      ]
    }, {
      titel: "Kalkulatorische Wagniskosten der Planperiode",
      kopf: [[H('Position'), H('Wert', 1, 1, 'num')]],
      zeilen: [
        Z('Geplanter Umsatz', [IN('p_u', basisAkt)]),
        Z('× Wagniszuschlagssatz in %', [INP('p_s', satz)]),
        /* Toleranz berücksichtigt, dass der Satz üblicherweise auf zwei
           Nachkommastellen gerundet weiterverwendet wird. */
        Z('= Kalkulatorisches Vertriebswagnis', [IN('p_k', kosten, basisAkt * 0.00005 + 0.51)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Durchschnitte bilden", b: `Ø Ausfall = ${nf(sumV, 0)} ÷ 5 = ${eur(avgV, 2)}\nØ Umsatz  = ${nf(sumU, 0)} ÷ 5 = ${eur(avgU, 2)}` },
      { t: "2. Wagniszuschlagssatz", b: `Ø Ist-Verluste · 100 ÷ Bezugsgröße\n= ${nf(avgV, 2)} · 100 ÷ ${nf(avgU, 2)} = ${pct(satz, 4)}` },
      { t: "3. Kalkulatorische Wagniskosten", b: `${nf(basisAkt, 0)} × ${nf(satz, 4)} % = ${eur(kosten)}\n\nSinn: Statt einzelner Ausreißerjahre wird ein gleichmäßiger Durchschnitt\nverrechnet – die Kalkulation bleibt stabil.\nEinzelwagnisse sind ansetzbar, das allgemeine Unternehmerwagnis NICHT;\nes wird durch den Gewinn abgegolten.` },
      { t: "4. Bezugsgrößen der übrigen Wagnisse", b: `Anlagewagnis          → Anschaffungskosten\nBeständewagnis        → Einstandspreis der Materialien\nFertigungswagnis      → Herstellkosten\nGewährleistungswagnis → Umsatz zu Selbstkosten\nVertriebswagnis       → Umsatz zu Selbstkosten\nEntwicklungswagnis    → Entwicklungskosten` }
    ]
  };
};

GEN.kostenaufloesung = () => {
  const kv = R.step(8, 40, 1);
  const kf = R.step(10, 60, 2) * 1000;
  const x1 = R.step(1000, 3000, 500);
  const x2 = x1 + R.step(1000, 3000, 500);
  const x3 = x2 + R.step(500, 2000, 500);
  const K1 = kf + kv * x1, K2 = kf + kv * x2, K3 = kf + kv * x3;

  return {
    titel: "Kostenauflösung (Zwei-Punkt-Verfahren)",
    frage: `<p>In zwei Monaten wurden gemessen: bei <b>${nf(x1, 0)} Stück</b> Gesamtkosten von <b>${eur(K1, 0)}</b>, bei <b>${nf(x2, 0)} Stück</b> Gesamtkosten von <b>${eur(K2, 0)}</b>. Der Kostenverlauf ist linear.</p>`,
    gitter: [{
      titel: "Kostenauflösung",
      kopf: [[H('Schritt'), H('Rechnung'), H('Ergebnis', 1, 1, 'num')]],
      zeilen: [
        Z('Δ Kosten', [T('K₂ − K₁', 'mono'), IN('a_dk', K2 - K1)]),
        Z('Δ Menge', [T('x₂ − x₁', 'mono'), INE('a_dx', x2 - x1)]),
        Z('Variable Stückkosten kv in €/Stück', [T('ΔK ÷ Δx', 'mono'), INE('a_kv', kv)]),
        Z('Fixkosten Kf', [T('K₁ − kv · x₁', 'mono'), IN('a_kf', kf)], 'erg'),
        Z('Probe mit Punkt 2: Kf + kv · x₂', [T('muss K₂ ergeben', 'mono'), IN('a_probe', K2)], 'abschluss')
      ]
    }, {
      titel: `Kostenaufstellung für ${nf(x3, 0)} Stück`,
      kopf: [[H('Größe'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Fixkosten', [IN('b_kf', kf)]),
        Z('+ Variable Kosten', [IN('b_kvges', kv * x3)]),
        Z('= Gesamtkosten K(x)', [IN('b_k', K3)], 'sum'),
        Z('Stückkosten k in €/Stück', [INE('b_k_st', K3 / x3)]),
        Z('davon Stückfixkosten kf in €/Stück', [INE('b_kf_st', kf / x3)]),
        Z('davon variable Stückkosten kv in €/Stück', [INE('b_kv_st', kv)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Variable Stückkosten", b: `kv = (K₂ − K₁) ÷ (x₂ − x₁)\n   = (${nf(K2, 0)} − ${nf(K1, 0)}) ÷ (${nf(x2, 0)} − ${nf(x1, 0)})\n   = ${nf(K2 - K1, 0)} ÷ ${nf(x2 - x1, 0)} = ${eur(kv)} je Stück` },
      { t: "2. Fixkosten", b: `Kf = K₁ − kv · x₁ = ${nf(K1, 0)} − ${nf(kv, 2)} · ${nf(x1, 0)} = ${eur(kf, 0)}\n\nPROBE mit Punkt 2: ${nf(kf, 0)} + ${nf(kv, 2)} · ${nf(x2, 0)} = ${nf(K2, 0)} ✓` },
      { t: "3. Kostenfunktion", b: `K(x) = ${nf(kf, 0)} + ${nf(kv, 2)} · x` },
      { t: `4. Werte bei x = ${nf(x3, 0)}`, b: `K = ${nf(kf, 0)} + ${nf(kv, 2)} · ${nf(x3, 0)} = ${eur(K3, 0)}\nk = ${nf(K3, 0)} ÷ ${nf(x3, 0)} = ${eur(K3 / x3)} je Stück\n  davon fix      ${eur(kf / x3)}\n  davon variabel ${eur(kv)}\n\nDie Stückfixkosten sinken mit steigender Menge (Fixkostendegression),\ndie variablen Stückkosten bleiben konstant.` }
    ]
  };
};

GEN.breakeven = () => {
  const p = R.step(40, 180, 5);
  const kv = R.step(15, Math.max(20, p - 15), 1);
  const kf = R.step(20, 200, 5) * 1000;
  const zg = R.step(10, 90, 5) * 1000;
  const db = p - kv;
  const xbe = kf / db;
  const xist = Math.ceil(xbe * (1 + R.int(20, 70) / 100));
  const ube = xbe * p, xzg = (kf + zg) / db;
  const sk = (xist - xbe) * 100 / xist;

  return {
    titel: "Break-Even-Analyse",
    frage: `<p>Ein Einproduktunternehmen: Verkaufspreis <b>${eur(p, 0)}</b> je Stück, variable Stückkosten <b>${eur(kv, 0)}</b>, Fixkosten <b>${eur(kf, 0)}</b> je Periode. Die tatsächliche Absatzmenge beträgt <b>${nf(xist, 0)} Stück</b>.</p>`,
    gitter: [{
      titel: "Break-Even-Rechnung",
      kopf: [[H('Größe'), H('Formel'), H('Wert', 1, 1, 'num')]],
      zeilen: [
        Z('Stückdeckungsbeitrag db in €/Stück', [T('p − kv', 'mono'), INE('be_db', db)]),
        Z('Deckungsbeitragsquote in %', [T('db · 100 ÷ p', 'mono'), INP('be_q', db * 100 / p)]),
        Z('Break-Even-Menge in Stück', [T('Kf ÷ db', 'mono'), IN('be_x', xbe, 1.01)], 'erg'),
        Z('Break-Even-Umsatz', [T('x_BE · p', 'mono'), IN('be_u', ube, 60)]),
        Z(`Menge für Zielgewinn ${eur(zg, 0)} in Stück`, [T('(Kf + G) ÷ db', 'mono'), IN('be_z', xzg, 1.01)]),
        Z('Sicherheitskoeffizient in %', [T('(x_ist − x_BE) · 100 ÷ x_ist', 'mono'), INP('be_s', sk)], 'abschluss')
      ]
    }, {
      titel: "Erfolgsrechnung bei der Ist-Menge",
      kopf: [[H('Position'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Umsatzerlöse', [IN('e_u', xist * p)]),
        Z('− Variable Kosten', [IN('e_kv', xist * kv)]),
        Z('= Deckungsbeitrag', [IN('e_db', xist * db)], 'sum'),
        Z('− Fixkosten', [IN('e_kf', kf)]),
        Z('= Betriebsergebnis', [IN('e_be', xist * db - kf)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Deckungsbeitrag", b: `db = p − kv = ${nf(p, 0)} − ${nf(kv, 0)} = ${eur(db, 0)} je Stück\nDB-Quote = ${nf(db, 0)} · 100 ÷ ${nf(p, 0)} = ${pct(db * 100 / p)}` },
      { t: "2. Break-Even-Menge", b: `x_BE = Kf ÷ db = ${nf(kf, 0)} ÷ ${nf(db, 0)} = ${nf(xbe, 2)} Stück\n\nHier decken die Deckungsbeiträge genau die Fixkosten;\njedes weitere Stück bringt ${eur(db, 0)} Gewinn.` },
      { t: "3. Break-Even-Umsatz und Zielgewinn", b: `U_BE = ${nf(xbe, 2)} · ${nf(p, 0)} = ${eur(ube, 2)}\nx(G) = (${nf(kf, 0)} + ${nf(zg, 0)}) ÷ ${nf(db, 0)} = ${nf(xzg, 2)} Stück` },
      { t: "4. Sicherheitskoeffizient", b: `(${nf(xist, 0)} − ${nf(xbe, 2)}) · 100 ÷ ${nf(xist, 0)} = ${pct(sk)}\n\nDer Absatz darf um ${pct(sk)} zurückgehen, bevor Verluste entstehen.` },
      { t: "5. Erfolgsrechnung", b: `  Umsatz          ${nf(xist * p, 0)}\n− variable Kosten ${nf(xist * kv, 0)}\n= Deckungsbeitrag ${nf(xist * db, 0)}\n− Fixkosten       ${nf(kf, 0)}\n= Betriebsergebnis ${eur(xist * db - kf, 0)}` }
    ]
  };
};

GEN.verfahrenswahl = () => {
  const kf1 = R.step(20, 60, 2) * 1000;
  const kf2 = kf1 + R.step(20, 90, 2) * 1000;
  const kv2 = R.step(6, 20, 1);
  const kv1 = kv2 + R.step(3, 14, 1);
  const xkrit = (kf2 - kf1) / (kv1 - kv2);
  const xa = Math.round(xkrit * 0.6 / 100) * 100;
  const xb = Math.round(xkrit * 1.5 / 100) * 100;
  const Ka1 = kf1 + kv1 * xa, Ka2 = kf2 + kv2 * xa;
  const Kb1 = kf1 + kv1 * xb, Kb2 = kf2 + kv2 * xb;

  return {
    titel: "Wahl des Fertigungsverfahrens – kritische Menge",
    frage: `<p>Ein Bauteil kann auf zwei Wegen gefertigt werden. <b>Verfahren I</b> (halbautomatisch): Fixkosten <b>${eur(kf1, 0)}</b>, variable Stückkosten <b>${eur(kv1, 0)}</b>. <b>Verfahren II</b> (vollautomatisch): Fixkosten <b>${eur(kf2, 0)}</b>, variable Stückkosten <b>${eur(kv2, 0)}</b>.</p>`,
    gitter: [{
      titel: "Kostenvergleich",
      kopf: [[H('Menge'), H('Kosten Verfahren I', 1, 1, 'num'), H('Kosten Verfahren II', 1, 1, 'num'), H('Vorteil in €', 1, 1, 'num'), H('Günstiger ist')]],
      zeilen: [
        Z(nf(xa, 0) + ' Stück', [IN('a1', Ka1), IN('a2', Ka2), IN('ad', Math.abs(Ka1 - Ka2)), SEL('as', Ka1 < Ka2 ? 'Verfahren I' : 'Verfahren II', ['Verfahren I', 'Verfahren II'])]),
        Z(nf(xb, 0) + ' Stück', [IN('b1', Kb1), IN('b2', Kb2), IN('bd', Math.abs(Kb1 - Kb2)), SEL('bs', Kb1 < Kb2 ? 'Verfahren I' : 'Verfahren II', ['Verfahren I', 'Verfahren II'])])
      ]
    }, {
      titel: "Kritische Menge",
      kopf: [[H('Schritt'), H('Rechnung'), H('Ergebnis', 1, 1, 'num')]],
      zeilen: [
        Z('Differenz der Fixkosten', [T('Kf₂ − Kf₁', 'mono'), IN('k_df', kf2 - kf1)]),
        Z('Differenz der variablen Stückkosten', [T('kv₁ − kv₂', 'mono'), INE('k_dv', kv1 - kv2)]),
        Z('Kritische Menge in Stück', [T('ΔKf ÷ Δkv', 'mono'), IN('k_x', xkrit, 1.01)], 'erg')
      ]
    }],
    felder: [{ k: 'k_int', label: 'Unterhalb der kritischen Menge ist vorteilhaft …', type: 'select', sol: 'Verfahren I – niedrigere Fixkosten', options: ['Verfahren I – niedrigere Fixkosten', 'Verfahren II – niedrigere variable Kosten'] }],
    schritte: [
      { t: "1. Kostenfunktionen", b: `K₁(x) = ${nf(kf1, 0)} + ${nf(kv1, 0)} · x\nK₂(x) = ${nf(kf2, 0)} + ${nf(kv2, 0)} · x` },
      { t: "2. Gleichsetzen", b: `${nf(kf1, 0)} + ${nf(kv1, 0)}x = ${nf(kf2, 0)} + ${nf(kv2, 0)}x\n${nf(kv1 - kv2, 0)}x = ${nf(kf2 - kf1, 0)}\nx_krit = ${nf(kf2 - kf1, 0)} ÷ ${nf(kv1 - kv2, 0)} = ${nf(xkrit, 2)} Stück` },
      { t: `3. Vergleich bei ${nf(xa, 0)} und ${nf(xb, 0)} Stück`, b: `${nf(xa, 0)} Stück: K₁ = ${nf(Ka1, 0)} · K₂ = ${nf(Ka2, 0)} → Verfahren I um ${eur(Math.abs(Ka1 - Ka2), 0)} günstiger\n${nf(xb, 0)} Stück: K₁ = ${nf(Kb1, 0)} · K₂ = ${nf(Kb2, 0)} → Verfahren II um ${eur(Math.abs(Kb1 - Kb2), 0)} günstiger` },
      { t: "4. Interpretation (gehört in die Antwort!)", b: `Unterhalb der kritischen Menge von ${nf(xkrit, 0)} Stück ist das Verfahren mit den\nNIEDRIGEREN FIXKOSTEN (I) vorteilhaft, oberhalb das mit den NIEDRIGEREN\nVARIABLEN KOSTEN (II). Grund: Die hohen Fixkosten der Automatisierung\nverteilen sich erst ab einer bestimmten Menge auf genügend Stück.` }
    ]
  };
};

GEN.gewinnmaximum = () => {
  const xopt = R.step(200, 900, 50);
  const b = R.pick([0.02, 0.05, 0.1, 0.2]);
  const kv = R.step(20, 90, 5);
  const a = kv + 2 * b * xopt;
  const kf = R.step(5, 40, 5) * 1000;
  const popt = a - b * xopt;
  const E = popt * xopt, K = kf + kv * xopt, G = E - K;

  return {
    titel: "Gewinnmaximum (nichtlinearer Fall)",
    frage: `<p>Preis-Absatz-Funktion <b>p(x) = ${nf(a, 2)} − ${nf(b, 2)} · x</b>, Kostenfunktion <b>K(x) = ${nf(kf, 0)} + ${nf(kv, 0)} · x</b>. Bestimme den Cournot-Punkt.</p>`,
    gitter: [{
      titel: "Ableitung des Gewinnmaximums",
      kopf: [[H('Schritt'), H('Term'), H('Wert', 1, 1, 'num')]],
      zeilen: [
        Z('Steigung der Gewinnfunktion (Koeffizient von x)', [T('a − kv', 'mono'), INE('g_a', a - kv)]),
        Z('Koeffizient aus der Ableitung', [T('2 · b', 'mono'), INE('g_b', 2 * b)]),
        Z('Gewinnmaximale Menge x_opt in Stück', [T('(a − kv) ÷ (2b)', 'mono'), IN('g_x', xopt, 1.01)], 'erg'),
        Z('Optimaler Preis p_opt in €/Stück', [T('a − b · x_opt', 'mono'), INE('g_p', popt)], 'erg')
      ]
    }, {
      titel: "Gewinnermittlung im Optimum",
      kopf: [[H('Position'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Erlös E = p · x', [IN('h_e', E)]),
        Z('− Fixkosten', [IN('h_kf', kf)]),
        Z('− Variable Kosten', [IN('h_kv', kv * xopt)]),
        Z('= Maximaler Gewinn', [IN('h_g', G)], 'erg')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Erlös- und Gewinnfunktion", b: `E(x) = (${nf(a, 2)} − ${nf(b, 2)}x) · x = ${nf(a, 2)}x − ${nf(b, 2)}x²\nG(x) = E(x) − K(x) = −${nf(b, 2)}x² + ${nf(a - kv, 2)}x − ${nf(kf, 0)}` },
      { t: "2. Ableiten und nullsetzen", b: `G′(x) = −${nf(2 * b, 2)}x + ${nf(a - kv, 2)} = 0\nx_opt = ${nf(a - kv, 2)} ÷ ${nf(2 * b, 2)} = ${nf(xopt, 0)} Stück\n\nG″(x) = −${nf(2 * b, 2)} < 0 → Maximum.\nÖkonomisch: Grenzerlös = Grenzkosten (Cournot-Punkt).` },
      { t: "3. Preis und Gewinn", b: `p_opt = ${nf(a, 2)} − ${nf(b, 2)} · ${nf(xopt, 0)} = ${eur(popt)}\nE     = ${eur(E)}\nK     = ${nf(kf, 0)} + ${nf(kv, 0)} · ${nf(xopt, 0)} = ${eur(K)}\nG_max = ${eur(G)}` }
    ]
  };
};

GEN.hk_umsatz = () => {
  const fm = R.step(200, 500, 10) * 1000;
  const mgkz = R.step(6, 20, 1);
  const fl = R.step(120, 320, 10) * 1000;
  const fgkz = R.step(90, 200, 5);
  const sekF = R.step(5, 40, 5) * 1000;
  const best = R.step(-50, 50, 5) * 1000;
  const mgk = fm * mgkz / 100, fgk = fl * fgkz / 100;
  const hke = fm + mgk + fl + fgk + sekF, hku = hke - best;

  return {
    titel: "Herstellkosten der Erzeugung ↔ des Umsatzes",
    frage: `<p>Fertigungsmaterial <b>${eur(fm, 0)}</b>, MGK-Zuschlag <b>${nf(mgkz, 0)} %</b>, Fertigungslöhne <b>${eur(fl, 0)}</b>, FGK-Zuschlag <b>${nf(fgkz, 0)} %</b>, Sondereinzelkosten der Fertigung <b>${eur(sekF, 0)}</b>. Die Bestände an Fertigerzeugnissen haben sich um <b>${eur(Math.abs(best), 0)}</b> ${best >= 0 ? 'erhöht' : 'vermindert'}.</p>`,
    gitter: [{
      titel: "Herstellkostenermittlung",
      kopf: [[H('Position'), H('%', 1, 1, 'num'), H('Betrag in €', 1, 1, 'num')]],
      zeilen: [
        Z('Fertigungsmaterial', [NIX('h0p'), IN('h0', fm)]),
        Z('+ Materialgemeinkosten', [INP('h1p', mgkz), IN('h1', mgk)]),
        Z('= Materialkosten', [NIX('h2p'), IN('h2', fm + mgk)], 'sum'),
        Z('Fertigungslöhne', [NIX('h3p'), IN('h3', fl)]),
        Z('+ Fertigungsgemeinkosten', [INP('h4p', fgkz), IN('h4', fgk)]),
        Z('+ Sondereinzelkosten der Fertigung', [NIX('h5p'), IN('h5', sekF)]),
        Z('= Fertigungskosten', [NIX('h6p'), IN('h6', fl + fgk + sekF)], 'sum'),
        Z('= Herstellkosten der Erzeugung', [NIX('h7p'), IN('h7', hke)], 'erg'),
        Z(best >= 0 ? '− Bestandsmehrung' : '+ Bestandsminderung', [NIX('h8p'), IN('h8', Math.abs(best))]),
        Z('= Herstellkosten des Umsatzes', [NIX('h9p'), IN('h9', hku)], 'abschluss')
      ]
    }],
    felder: [],
    schritte: [
      { t: "1. Gemeinkosten", b: `MGK = ${nf(fm, 0)} × ${nf(mgkz, 0)} % = ${eur(mgk, 2)}\nFGK = ${nf(fl, 0)} × ${nf(fgkz, 0)} % = ${eur(fgk, 2)}` },
      { t: "2. Herstellkosten der Erzeugung", b: `  FM   ${nf(fm, 0)}\n+ MGK  ${nf(mgk, 2)}\n+ FL   ${nf(fl, 0)}\n+ FGK  ${nf(fgk, 2)}\n+ SEK  ${nf(sekF, 0)}\n= HKE  ${eur(hke, 2)}` },
      { t: "3. Herstellkosten des Umsatzes", b: `${nf(hke, 2)} ${best >= 0 ? '− ' + nf(best, 0) + ' (Bestandsmehrung)' : '+ ' + nf(-best, 0) + ' (Bestandsminderung)'} = ${eur(hku, 2)}\n\n${best >= 0 ? 'Es wurde mehr produziert als verkauft – die Kosten der auf Lager\ngegangenen Stücke gehören nicht in den Umsatz dieser Periode.' : 'Es wurde aus dem Lager verkauft – die Kosten der Vorperiode sind\ndem Umsatz dieser Periode zuzurechnen.'}\n\nMerke: Nur die HK des Umsatzes sind Basis für VwGKZ und VtGKZ.` }
    ]
  };
};
