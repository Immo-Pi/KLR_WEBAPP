/* ============================================================
   generators.js – Aufgabengeneratoren mit Zufallszahlen
   Jeder Generator liefert:
   { titel, frage (HTML), felder:[...], schritte:[{t,b}] }
   Feld: { k, label, unit, sol, tol }  |  { k, label, type:'select', options:[], sol }
   ============================================================ */

/* ---------- Hilfsfunktionen ---------- */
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
const f = (k, label, sol, unit = '€', tol = 0.51) => ({ k, label, sol: r2(sol), unit, tol });
const fp = (k, label, sol, tol = 0.06) => ({ k, label, sol: r2(sol), unit: '%', tol });
const fs = (k, label, sol, unit = 'Stück', tol = 0.51) => ({ k, label, sol: r2(sol), unit, tol });

function tbl(head, rows, alignNum = true) {
  let h = '<table><thead><tr>' + head.map((x, i) => `<th${i > 0 && alignNum ? ' class="num"' : ''}>${x}</th>`).join('') + '</tr></thead><tbody>';
  rows.forEach(rw => {
    h += '<tr>' + rw.map((x, i) => `<td${i > 0 && alignNum ? ' class="num"' : ''}>${x}</td>`).join('') + '</tr>';
  });
  return h + '</tbody></table>';
}

/* ============================================================
   WOCHE 1
   ============================================================ */

const THEORIE_POOL = [
  { q: "Warum reicht die Finanzbuchhaltung für die Unternehmenssteuerung nicht aus?",
    a: "Die FIBU ist externes Rechnungswesen: gesetzlich vorgeschrieben (HGB/Steuerrecht), an Gläubiger, Finanzamt und Anteilseigner gerichtet, jahresbezogen und auf Aufwand/Ertrag aufgebaut. Sie ist damit dokumentations- und ausschüttungsorientiert, nicht entscheidungsorientiert.\n\nSie beantwortet nicht: Was kostet ein einzelnes Erzeugnis? In welcher Kostenstelle wird unwirtschaftlich gearbeitet? Welchen Preis muss ich mindestens verlangen? Welches Produkt soll ich fördern?\n\nZudem enthält die FIBU betriebsfremde, periodenfremde und außerordentliche Bestandteile, die das Bild des eigentlichen Betriebsprozesses verzerren, und sie erfasst umgekehrt echte Kosten nicht (kalk. Unternehmerlohn, kalk. EK-Zinsen). Die KLR bereinigt genau das." },
  { q: "Warum werden kalkulatorische Kosten angesetzt, obwohl sie in der FIBU nicht (so) vorkommen?",
    a: "Ziel der KLR ist eine verursachungsgerechte und im Zeitablauf vergleichbare Kostenrechnung. Dafür müssen alle Werteverzehre erfasst werden, die der betrieblichen Leistungserstellung dienen – unabhängig davon, ob sie handelsrechtlich Aufwand sind.\n\n• Zusatzkosten (kalk. Unternehmerlohn, kalk. EK-Zinsen, kalk. Miete): Diese Leistungen werden erbracht, erzeugen aber keinen Aufwand. Ohne Ansatz wäre die Kalkulation zu niedrig und Einzelunternehmen mit Kapitalgesellschaften nicht vergleichbar.\n• Anderskosten (kalk. Abschreibung, kalk. Wagnisse, kalk. Zinsen): Der bilanzielle Wert ist durch steuer- und handelsrechtliche Wahlrechte verzerrt. Die KLR setzt stattdessen den betriebswirtschaftlich richtigen Wert an (Wiederbeschaffungswert, betriebsgewöhnliche Nutzungsdauer, durchschnittliches Wagnis).\n\nErgebnis: gleichmäßige, von Bilanzpolitik unabhängige Kosten – Voraussetzung für Preisfindung und Wirtschaftlichkeitsvergleiche." },
  { q: "Erkläre den Unterschied zwischen nomineller und substanzieller Kapitalerhaltung bei der Abschreibung.",
    a: "Nominelle Kapitalerhaltung (FIBU): Abgeschrieben wird von den Anschaffungskosten. Über die Nutzungsdauer fließt genau der nominal gezahlte Euro-Betrag zurück. Bei steigenden Preisen reicht dieser Betrag nicht aus, um die Anlage zu ersetzen – die Substanz schrumpft.\n\nSubstanzielle Kapitalerhaltung (KLR): Abgeschrieben wird vom geschätzten Wiederbeschaffungswert, verteilt auf die betriebsgewöhnliche Nutzungsdauer. Dadurch wird über die Verkaufspreise so viel verdient, dass am Ende der Nutzungsdauer tatsächlich eine gleichwertige Anlage beschafft werden kann – die Leistungsfähigkeit des Betriebs bleibt erhalten.\n\nDie Differenz zwischen kalkulatorischer und bilanzieller Abschreibung erscheint in der Ergebnistabelle in der Spalte kostenrechnerische Korrekturen." },
  { q: "Wozu dient der Betriebsabrechnungsbogen? Warum sind Gemeinkosten überhaupt ein Problem?",
    a: "Einzelkosten (Fertigungsmaterial, Fertigungslöhne, Sondereinzelkosten) lassen sich dem Kostenträger direkt zurechnen. Gemeinkosten (Miete, Hilfslöhne, Energie, Abschreibungen) entstehen für den Betrieb als Ganzes; eine direkte Zurechnung ist nicht möglich. Mit steigender Automatisierung wächst ihr Anteil, sodass eine pauschale Verteilung das Kalkulationsergebnis stark verfälschen würde.\n\nDer BAB löst das in zwei Schritten:\n1. Kostenstellenrechnung: Verteilung der Gemeinkosten über sachgerechte Verteilungsschlüssel auf die Kostenstellen (Wo sind sie entstanden?) und Umlage der Hilfs- auf die Hauptkostenstellen.\n2. Bildung von Gemeinkostenzuschlagssätzen je Hauptkostenstelle, mit denen die Gemeinkosten in der Kalkulation auf die Kostenträger weiterverrechnet werden.\n\nZusätzlich ermöglicht der BAB die Wirtschaftlichkeitskontrolle je Kostenstelle (Soll-Ist-Vergleich) und die Bewertung der Bestände." },
  { q: "Welche Bedeutung und welche Grenzen hat die Vollkostenrechnung?",
    a: "Bedeutung: Sie ist unverzichtbar für die langfristige Preisfindung (auf Dauer müssen alle Kosten gedeckt werden), für die handelsrechtliche Bestandsbewertung und für die Ermittlung der langfristigen Preisuntergrenze.\n\nGrenzen:\n• Proportionalisierung der Fixkosten – Fixkosten werden über Zuschlagssätze wie variable Kosten behandelt; die Stückkosten erscheinen mengenabhängig, obwohl der Fixkostenblock konstant ist.\n• Falsche kurzfristige Entscheidungen – Zusatzaufträge mit positivem Deckungsbeitrag werden abgelehnt, weil der Preis unter den vollen Selbstkosten liegt.\n• Fixkostendegressionsfalle: sinkende Menge → höhere Stückkosten → Preiserhöhung → weiter sinkende Menge.\n• Falsche Programmentscheidungen – ein scheinbarer Verlustbringer wird eliminiert, die Fixkosten bleiben und belasten die übrigen Produkte.\n• Willkür bei der Schlüsselung der Gemeinkosten (keine echte Verursachungsgerechtigkeit)." },
  { q: "Nenne Vorzüge und Nachteile der Teilkostenrechnung gegenüber der Vollkostenrechnung.",
    a: "Vorzüge:\n• Keine Schlüsselung der Fixkosten – keine Willkür, verursachungsgerechte Zurechnung.\n• Richtige kurzfristige Entscheidungen: Zusatzauftrag, Preisuntergrenze, Make-or-Buy, Programmplanung.\n• Break-Even- und Sensitivitätsanalysen sind unmittelbar möglich.\n• Der Erfolgsbeitrag jedes Produkts wird über den Deckungsbeitrag sichtbar.\n• Geringerer Rechenaufwand, schnellere Verfügbarkeit.\n\nNachteile:\n• Ungeeignet für die langfristige Preisfindung – langfristig müssen auch die Fixkosten gedeckt werden.\n• Handelsrechtlich unzulässig für die Bestandsbewertung (dort sind anteilige Gemeinkosten anzusetzen).\n• Die Trennung in fixe und variable Kosten ist in der Praxis nicht immer eindeutig möglich.\n• Gefahr, sich dauerhaft an zu niedrige Preise zu gewöhnen (Deckungsbeitragsdenken als Dauerlösung)." },
  { q: "Was sagt der Deckungsbeitrag aus und warum ist er die Grundlage kurzfristiger Entscheidungen?",
    a: "db = p − kv. Der Deckungsbeitrag ist der Betrag, den eine verkaufte Einheit zur Deckung der Fixkosten und – nach deren vollständiger Deckung – zum Gewinn beiträgt. Der Gesamtdeckungsbeitrag DB = db · x; Betriebsergebnis = DB − Kf.\n\nKurzfristig sind die Fixkosten nicht beeinflussbar: Sie fallen an, ob der Auftrag angenommen wird oder nicht (sunk costs). Entscheidungsrelevant ist nur, was sich durch die Entscheidung ändert – und das sind die variablen Kosten und die Erlöse. Deshalb ist jeder Auftrag mit positivem Deckungsbeitrag kurzfristig vorteilhaft, selbst wenn sein Preis unter den vollen Selbstkosten liegt.\n\nEinschränkung: Bei Kapazitätsengpass entscheidet nicht der absolute, sondern der relative Deckungsbeitrag (db je Engpasseinheit)." },
  { q: "Warum ist die Beschäftigungsabweichung dem Kostenstellenleiter nicht zurechenbar?",
    a: "BA = verrechnete Plankosten − Sollkosten. Sie entsteht ausschließlich dadurch, dass in der Vollplankostenrechnung die Fixkosten über den Plankostenverrechnungssatz proportional verrechnet werden. Weicht die Ist-Beschäftigung von der Planbeschäftigung ab, werden zu wenige (oder zu viele) Fixkosten verrechnet – es entsteht eine Fixkostenunter- bzw. -überdeckung.\n\nDie Beschäftigungshöhe wird jedoch von außen bestimmt: durch Absatzlage, Auftragseingang und Produktionsprogramm. Der Kostenstellenleiter kann sie nicht beeinflussen. Zudem ist die BA keine echte Abweichung im Sinne eines Mehrverbrauchs, sondern ein reiner Verrechnungsfehler des Vollkostensystems. Verantwortlich ist der Kostenstellenleiter nur für die Verbrauchsabweichung." },
  { q: "Was ist der eigentliche Zweck der Plankostenrechnung?",
    a: "Wirtschaftlichkeitskontrolle. Ist- und Normalkostenrechnung sind vergangenheitsorientiert und sagen nur, was war – nicht, ob es gut war, weil ein Maßstab fehlt. Die Plankostenrechnung setzt vorab Sollvorgaben (Planmengen zu Planpreisen) und vergleicht sie mit den Ist-Kosten.\n\nDurch feste Verrechnungspreise wird zunächst die nicht beeinflussbare Preisabweichung ausgeschaltet. Die flexible Plankostenrechnung zerlegt die verbleibende Gesamtabweichung in:\n• Beschäftigungsabweichung (Folge der Fixkostenproportionalisierung, nicht zu verantworten)\n• Verbrauchsabweichung (echte Unwirtschaftlichkeit, vom Kostenstellenleiter zu verantworten)\n\nDamit liefert sie den eigentlichen Zweck: eine verantwortungsgerechte Kostenkontrolle je Kostenstelle sowie Vorgabewerte für Kalkulation und Planung." },
  { q: "Grenze Produktivität und Wirtschaftlichkeit voneinander ab.",
    a: "Produktivität ist ein reines Mengenverhältnis: Ausbringungsmenge ÷ Faktoreinsatzmenge, z. B. 40 Stück je Arbeitsstunde. Sie ist nur bei gleichartigen Gütern und Faktoren aussagefähig (Teilproduktivitäten wie Arbeits- oder Materialproduktivität).\n\nWirtschaftlichkeit ist ein Wertverhältnis: W′ = Leistungen ÷ Kosten (bzw. Soll-Kosten ÷ Ist-Kosten). Sie ist dimensionslos und damit auch bei heterogenen Gütern anwendbar. W′ > 1 bedeutet wirtschaftliches Arbeiten, W′ < 1 unwirtschaftliches.\n\nErgänzend: Rentabilität setzt einen Erfolg ins Verhältnis zum eingesetzten Kapital (z. B. EK-Rentabilität = JÜ · 100 ÷ Ø EK) und ist damit eine Kapitalverzinsungsgröße, keine Prozessgröße." }
];

const GEN = {};

GEN.theorie_grundlagen = () => {
  const t = R.pick(THEORIE_POOL);
  return {
    titel: "Theoriefrage",
    offen: true,
    frage: `<p><b>${t.q}</b></p><p class="empty">Beantworte die Frage schriftlich in drei bis fünf Sätzen, bevor du die Musterantwort aufdeckst.</p>`,
    felder: [],
    schritte: [{ t: "Musterantwort", b: t.a }]
  };
};

const BEGRIFF_POOL = [
  ["Verbrauch von Fertigungsmaterial", "Grundkosten (Zweckaufwand)"],
  ["Fertigungslöhne der Produktionsmitarbeiter", "Grundkosten (Zweckaufwand)"],
  ["Gehälter der Verwaltung", "Grundkosten (Zweckaufwand)"],
  ["Stromkosten der Fertigungshalle", "Grundkosten (Zweckaufwand)"],
  ["Beiträge zur Berufsgenossenschaft", "Grundkosten (Zweckaufwand)"],
  ["Spende an einen Sportverein", "Neutraler Aufwand"],
  ["Verlust aus dem Verkauf einer Maschine", "Neutraler Aufwand"],
  ["Aufwendungen für das vermietete Wohnhaus", "Neutraler Aufwand"],
  ["Steuernachzahlung für das Vorjahr", "Neutraler Aufwand"],
  ["Schaden durch Hochwasser im Lager", "Neutraler Aufwand"],
  ["Abschreibung auf Wertpapiere des Umlaufvermögens", "Neutraler Aufwand"],
  ["Kalkulatorische Abschreibung auf Maschinen", "Anderskosten"],
  ["Kalkulatorisches Wagnis für Forderungsausfälle", "Anderskosten"],
  ["Kalkulatorische Zinsen auf das Fremdkapital", "Anderskosten"],
  ["Kalkulatorischer Unternehmerlohn (Einzelunternehmen)", "Zusatzkosten"],
  ["Kalkulatorische Zinsen auf das Eigenkapital", "Zusatzkosten"],
  ["Kalkulatorische Miete für private Betriebsräume", "Zusatzkosten"],
  ["Umsatzerlöse aus dem Verkauf von Fertigerzeugnissen", "Grundleistung (Zweckertrag)"],
  ["Bestandserhöhung an fertigen Erzeugnissen", "Grundleistung (Zweckertrag)"],
  ["Aktivierte Eigenleistung (selbst gebaute Maschine)", "Grundleistung (Zweckertrag)"],
  ["Mieterträge aus dem vermieteten Wohnhaus", "Neutraler Ertrag"],
  ["Gewinn aus dem Verkauf von Wertpapieren", "Neutraler Ertrag"],
  ["Erträge aus der Auflösung einer Rückstellung (Vorjahr)", "Neutraler Ertrag"],
  ["Versicherungsentschädigung nach einem Brand", "Neutraler Ertrag"]
];
const BEGRIFF_OPT = ["Grundkosten (Zweckaufwand)", "Neutraler Aufwand", "Anderskosten", "Zusatzkosten", "Grundleistung (Zweckertrag)", "Neutraler Ertrag"];

GEN.begriffe_zuordnung = () => {
  const items = R.shuffle(BEGRIFF_POOL).slice(0, 8);
  return {
    titel: "Begriffe zuordnen: Aufwand ↔ Kosten",
    frage: `<p>Ordne jede Position der richtigen Kategorie zu.</p>`,
    felder: items.map((it, i) => ({ k: 'b' + i, label: it[0], type: 'select', options: BEGRIFF_OPT, sol: it[1] })),
    schritte: [{
      t: "Systematik", b:
`Zweckaufwand      → Grundkosten (wertgleich in FIBU und KLR)
Neutraler Aufwand → betriebsfremd / periodenfremd / außerordentlich → NICHT in die KLR
Anderskosten      → in der FIBU vorhanden, in der KLR in anderer Höhe
Zusatzkosten      → in der FIBU überhaupt nicht vorhanden
Zweckertrag       → Grundleistung
Neutraler Ertrag  → betriebsfremd / periodenfremd / außerordentlich`
    }, { t: "Lösung", b: items.map(it => `${it[0]}  →  ${it[1]}`).join('\n') }]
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
  ["Bestandserhöhung an Fertigerzeugnissen", 0], ["Aufwendungen für Betriebsstoffe", 0],
  ["Spende an das Rote Kreuz", 1], ["Mieterträge aus dem Wohnhaus", 1],
  ["Verlust aus dem Abgang von Anlagevermögen", 1], ["Erträge aus Wertpapieren", 1],
  ["Steuernachzahlung für Vorjahre", 1],
  ["Bilanzielle Abschreibung / kalk. Abschreibung", 2], ["Zinsaufwand / kalk. Zinsen", 2],
  ["Forderungsverluste / kalk. Wagnis", 2],
  ["Kalkulatorischer Unternehmerlohn", 3], ["Kalkulatorische Miete (eigene Räume)", 3],
  ["Kalkulatorische Zinsen auf das Eigenkapital", 3]
];

GEN.ergebnistabelle_zuordnung = () => {
  const items = R.shuffle(SPALTEN_POOL).slice(0, 7);
  return {
    titel: "Ergebnistabelle: In welche Spalten gehört die Position?",
    frage: `<p>Die Ergebnistabelle besteht aus RK I (GuV) und RK II mit den Teilen (a) unternehmensbezogene Abgrenzung, (b) kostenrechnerische Korrekturen und (c) Betriebsergebnisrechnung. Wo erscheint jede Position?</p>`,
    felder: items.map((it, i) => ({ k: 's' + i, label: it[0], type: 'select', options: SPALTEN_OPT, sol: SPALTEN_OPT[it[1]] })),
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

GEN.ergebnistabelle = () => {
  const U = R.step(900, 1500, 10) * 1000;
  const B = R.step(10, 70, 5) * 1000;
  const ME = R.step(6, 24, 2) * 1000;
  const WE = R.step(3, 15, 1) * 1000;
  const MA = R.step(420, 700, 10) * 1000;
  const PA = R.step(210, 380, 10) * 1000;
  const BA = R.step(40, 90, 5) * 1000;
  const ZA = R.step(12, 34, 2) * 1000;
  const VA = R.step(3, 14, 1) * 1000;
  const SP = R.step(1, 7, 1) * 1000;
  const KA = BA + R.step(6, 28, 2) * 1000;
  const KZ = R.step(24, 52, 2) * 1000;
  const KU = R.step(60, 120, 6) * 1000;

  const ertraege = U + B + ME + WE;
  const aufw = MA + PA + BA + ZA + VA + SP;
  const gesamt = ertraege - aufw;
  const abg = (ME + WE) - (VA + SP);
  const korr = (KA + KZ + KU) - (BA + ZA);
  const neutral = abg + korr;
  const leist = U + B;
  const kosten = MA + PA + KA + KZ + KU;
  const betrieb = leist - kosten;

  const rows = [
    ["Umsatzerlöse (Ertrag)", nf(U, 0)], ["Bestandserhöhung Fertigerzeugnisse (Ertrag)", nf(B, 0)],
    ["Mieterträge vermietetes Wohnhaus (Ertrag)", nf(ME, 0)], ["Erträge aus Wertpapierverkauf (Ertrag)", nf(WE, 0)],
    ["Aufwendungen für Roh-/Hilfs-/Betriebsstoffe", nf(MA, 0)], ["Personalaufwand", nf(PA, 0)],
    ["Bilanzielle Abschreibungen", nf(BA, 0)], ["Zinsaufwand", nf(ZA, 0)],
    ["Verlust aus Anlagenabgang", nf(VA, 0)], ["Spende an gemeinnützigen Verein", nf(SP, 0)]
  ];
  const rows2 = [["Kalkulatorische Abschreibungen", nf(KA, 0)], ["Kalkulatorische Zinsen", nf(KZ, 0)], ["Kalkulatorischer Unternehmerlohn", nf(KU, 0)]];

  return {
    titel: "Ergebnistabelle vollständig aufstellen",
    frage: `<p>Aus der Buchführung der <b>Wilhelm KG</b> liegen für das Geschäftsjahr folgende Zahlen vor (in €):</p>
${tbl(["GuV-Position (RK I)", "Betrag"], rows)}
<p>Die Kostenrechnung setzt an:</p>
${tbl(["Kalkulatorische Kostenart", "Betrag"], rows2)}
<p>Erstelle die Ergebnistabelle und ermittle die vier Ergebnisse. Verluste bitte mit Minuszeichen.</p>`,
    felder: [
      f('ge', 'Gesamtergebnis RK I', gesamt),
      f('abg', 'Ergebnis der unternehmensbezogenen Abgrenzung (a)', abg),
      f('korr', 'Ergebnis der kostenrechnerischen Korrekturen (b)', korr),
      f('neu', 'Neutrales Ergebnis (a + b)', neutral),
      f('be', 'Betriebsergebnis (c)', betrieb)
    ],
    schritte: [
      { t: "1. Rechenkreis I – Gesamtergebnis", b: `Erträge   = ${nf(U,0)} + ${nf(B,0)} + ${nf(ME,0)} + ${nf(WE,0)} = ${nf(ertraege,0)} €\nAufwand   = ${nf(MA,0)} + ${nf(PA,0)} + ${nf(BA,0)} + ${nf(ZA,0)} + ${nf(VA,0)} + ${nf(SP,0)} = ${nf(aufw,0)} €\nGesamtergebnis = ${nf(ertraege,0)} − ${nf(aufw,0)} = ${eur(gesamt,0)}` },
      { t: "2. Spalte (a) – unternehmensbezogene Abgrenzung", b: `Neutrale Erträge    : Mieterträge Wohnhaus ${nf(ME,0)} + Wertpapiererträge ${nf(WE,0)} = ${nf(ME+WE,0)} €\nNeutrale Aufwendungen: Verlust Anlagenabgang ${nf(VA,0)} + Spende ${nf(SP,0)} = ${nf(VA+SP,0)} €\nAbgrenzungsergebnis = ${nf(ME+WE,0)} − ${nf(VA+SP,0)} = ${eur(abg,0)}` },
      { t: "3. Spalte (b) – kostenrechnerische Korrekturen", b: `betriebliche Aufwendungen (bilanziell): Abschreibung ${nf(BA,0)} + Zinsaufwand ${nf(ZA,0)} = ${nf(BA+ZA,0)} €\nverrechnete Kosten (kalkulatorisch)  : ${nf(KA,0)} + ${nf(KZ,0)} + ${nf(KU,0)} = ${nf(KA+KZ+KU,0)} €\n\nErgebnis = verrechnete Kosten − betriebliche Aufwendungen\n         = ${nf(KA+KZ+KU,0)} − ${nf(BA+ZA,0)} = ${eur(korr,0)}\n\n(Die kalkulatorischen Kosten sind höher → das Betriebsergebnis wird stärker\nbelastet als die GuV → das neutrale Ergebnis steigt entsprechend.)` },
      { t: "4. Neutrales Ergebnis", b: `${eur(abg,0)} + ${eur(korr,0)} = ${eur(neutral,0)}` },
      { t: "5. Spalte (c) – Betriebsergebnisrechnung", b: `Leistungen = Umsatzerlöse ${nf(U,0)} + Bestandserhöhung ${nf(B,0)} = ${nf(leist,0)} €\nKosten     = ${nf(MA,0)} + ${nf(PA,0)} + ${nf(KA,0)} + ${nf(KZ,0)} + ${nf(KU,0)} = ${nf(kosten,0)} €\nBetriebsergebnis = ${nf(leist,0)} − ${nf(kosten,0)} = ${eur(betrieb,0)}` },
      { t: "6. Abstimmung (immer hinschreiben!)", b: `Gesamtergebnis RK I = neutrales Ergebnis + Betriebsergebnis\n${eur(gesamt,0)} = ${eur(neutral,0)} + ${eur(betrieb,0)}  ✓` }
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

  const wq = leist / kosten;
  const ekD = (ekA + ekE) / 2;
  const ekr = ju * 100 / ekD;
  const umr = ju * 100 / umsatz;

  return {
    titel: "Kennzahlen: Wirtschaftlichkeit und Rentabilität",
    frage: `<p>Für das abgelaufene Geschäftsjahr liegen vor:</p>
${tbl(["Größe", "Betrag"], [
  ["Leistungen (KLR)", eur(leist, 0)], ["Kosten (KLR)", eur(kosten, 0)],
  ["Umsatzerlöse", eur(umsatz, 0)], ["Jahresüberschuss", eur(ju, 0)],
  ["Eigenkapital 01.01.", eur(ekA, 0)], ["Eigenkapital 31.12.", eur(ekE, 0)]])}
<p>Berechne die Kennzahlen (Prozentwerte auf zwei Nachkommastellen).</p>`,
    felder: [
      f('w', 'Wirtschaftlichkeit W′', wq, '', 0.006),
      f('ekd', 'Ø Eigenkapital', ekD),
      fp('ekr', 'Eigenkapitalrentabilität', ekr),
      fp('umr', 'Umsatzrentabilität', umr)
    ],
    schritte: [
      { t: "1. Wirtschaftlichkeit", b: `W′ = Leistungen ÷ Kosten = ${nf(leist,0)} ÷ ${nf(kosten,0)} = ${nf(wq,4)}\n\nInterpretation: W′ ${wq > 1 ? '> 1 → der Betriebsprozess arbeitet wirtschaftlich;\njedem Euro Kosten stehen ' + nf(wq,2) + ' € Leistung gegenüber → positives Betriebsergebnis.' : '< 1 → unwirtschaftlich; die Kosten übersteigen die Leistungen\n→ es entsteht ein Betriebsverlust.'}` },
      { t: "2. Durchschnittliches Eigenkapital", b: `Ø EK = (${nf(ekA,0)} + ${nf(ekE,0)}) ÷ 2 = ${eur(ekD,0)}` },
      { t: "3. Eigenkapitalrentabilität", b: `EK-Rentabilität = JÜ · 100 ÷ Ø EK\n                = ${nf(ju,0)} · 100 ÷ ${nf(ekD,0)} = ${pct(ekr)}\n\nVergleichsmaßstab: Kapitalmarktzins + Risikoprämie.` },
      { t: "4. Umsatzrentabilität", b: `Umsatzrentabilität = JÜ · 100 ÷ Umsatzerlöse = ${nf(ju,0)} · 100 ÷ ${nf(umsatz,0)} = ${pct(umr)}` }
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
  const bil = ak / ndSt;
  const kalk = wbw / ndB;
  const diff = kalk - bil;
  return {
    titel: "Kalkulatorische Abschreibung",
    frage: `<p>Eine Fertigungsanlage wurde für <b>${eur(ak, 0)}</b> angeschafft. Die steuerliche Nutzungsdauer beträgt <b>${ndSt} Jahre</b>, die betriebsgewöhnliche Nutzungsdauer <b>${ndB} Jahre</b>. Der Wiederbeschaffungswert wird auf <b>${eur(wbw, 0)}</b> geschätzt. Es wird linear abgeschrieben.</p>`,
    felder: [
      f('bil', 'Bilanzielle Abschreibung p.a.', bil),
      f('kalk', 'Kalkulatorische Abschreibung p.a.', kalk),
      f('diff', 'Differenz (Anderskosten-Mehrbetrag) p.a.', diff)
    ],
    schritte: [
      { t: "1. Bilanzielle Abschreibung (FIBU)", b: `Anschaffungskosten ÷ steuerliche Nutzungsdauer\n= ${nf(ak,0)} ÷ ${ndSt} = ${eur(bil)}\n\nZiel: nominelle Kapitalerhaltung – zurückverdient wird der gezahlte Betrag.` },
      { t: "2. Kalkulatorische Abschreibung (KLR)", b: `Wiederbeschaffungswert ÷ betriebsgewöhnliche Nutzungsdauer\n= ${nf(wbw,0)} ÷ ${ndB} = ${eur(kalk)}\n\nZiel: substanzielle Kapitalerhaltung – am Ende der Nutzungsdauer\nkann die Anlage tatsächlich ersetzt werden.` },
      { t: "3. Differenz", b: `${eur(kalk)} − ${eur(bil)} = ${eur(diff)}\n\nDieser Betrag erscheint in der Ergebnistabelle in der Spalte\n„kostenrechnerische Korrekturen". Die kalk. Abschreibung ist ANDERSKOSTEN\n(in der FIBU vorhanden, aber in anderer Höhe).` }
    ]
  };
};

GEN.kalk_zinsen = () => {
  const grund = R.step(200, 500, 10) * 1000;
  const masch = R.step(400, 900, 20) * 1000;
  const bga = R.step(80, 200, 10) * 1000;
  const wohn = R.step(100, 250, 10) * 1000;
  const vorr = R.step(150, 350, 10) * 1000;
  const ford = R.step(80, 220, 10) * 1000;
  const bank = R.step(20, 90, 5) * 1000;
  const wp = R.step(30, 120, 10) * 1000;
  const lul = R.step(60, 180, 10) * 1000;
  const anz = R.step(20, 90, 5) * 1000;
  const zs = R.pick([5, 5.5, 6, 6.5, 7, 7.5, 8]);

  const av = grund + masch / 2 + bga / 2;
  const uv = vorr + ford + bank;
  const verm = av + uv;
  const abzug = lul + anz;
  const bnk = verm - abzug;
  const zinsen = bnk * zs / 100;

  return {
    titel: "Betriebsnotwendiges Kapital und kalkulatorische Zinsen",
    frage: `<p>Aus der Bilanz (Werte zu Wiederbeschaffungswerten, in €):</p>
${tbl(["Position", "Wert"], [
  ["Betriebsgrundstücke (nicht abnutzbar)", nf(grund, 0)],
  ["Maschinen (abnutzbar)", nf(masch, 0)],
  ["Betriebs- und Geschäftsausstattung (abnutzbar)", nf(bga, 0)],
  ["Vermietetes Wohnhaus", nf(wohn, 0)],
  ["Vorräte", nf(vorr, 0)],
  ["Forderungen aus LuL", nf(ford, 0)],
  ["Kasse und Bankguthaben", nf(bank, 0)],
  ["Wertpapiere (Finanzanlage)", nf(wp, 0)],
  ["Verbindlichkeiten aus LuL (zinslos)", nf(lul, 0)],
  ["Erhaltene Anzahlungen (zinslos)", nf(anz, 0)]])}
<p>Das abnutzbare Anlagevermögen ist mit dem <b>halben</b> Wiederbeschaffungswert anzusetzen (Durchschnittswertmethode), das nicht abnutzbare mit dem vollen Wert. Der kalkulatorische Zinssatz beträgt <b>${nf(zs, 1)} %</b>.</p>`,
    felder: [
      f('av', 'Betriebsnotwendiges Anlagevermögen', av),
      f('uv', 'Betriebsnotwendiges Umlaufvermögen', uv),
      f('abz', 'Abzugskapital', abzug),
      f('bnk', 'Betriebsnotwendiges Kapital', bnk),
      f('z', 'Kalkulatorische Zinsen p.a.', zinsen)
    ],
    schritte: [
      { t: "1. Betriebsnotwendiges Anlagevermögen", b: `Grundstücke (nicht abnutzbar, voll)      ${nf(grund,0)}\nMaschinen ${nf(masch,0)} ÷ 2                 ${nf(masch/2,0)}\nBGA ${nf(bga,0)} ÷ 2                          ${nf(bga/2,0)}\n----------------------------------------------\n= ${eur(av,0)}\n\nNICHT betriebsnotwendig und daher NICHT angesetzt:\nvermietetes Wohnhaus ${nf(wohn,0)} €, Wertpapiere ${nf(wp,0)} €` },
      { t: "2. Betriebsnotwendiges Umlaufvermögen", b: `Vorräte ${nf(vorr,0)} + Forderungen ${nf(ford,0)} + Kasse/Bank ${nf(bank,0)}\n= ${eur(uv,0)}` },
      { t: "3. Abzugskapital", b: `Zinslos überlassenes Fremdkapital:\nVerbindlichkeiten LuL ${nf(lul,0)} + erhaltene Anzahlungen ${nf(anz,0)} = ${eur(abzug,0)}\n\nBegründung: Für dieses Kapital sind keine Zinsen zu erwirtschaften.` },
      { t: "4. Betriebsnotwendiges Kapital", b: `  betriebsnotwendiges AV      ${nf(av,0)}\n+ betriebsnotwendiges UV      ${nf(uv,0)}\n= betriebsnotwendiges Vermögen ${nf(verm,0)}\n− Abzugskapital               ${nf(abzug,0)}\n= BETRIEBSNOTWENDIGES KAPITAL  ${eur(bnk,0)}` },
      { t: "5. Kalkulatorische Zinsen", b: `${nf(bnk,0)} × ${nf(zs,1)} % = ${eur(zinsen)}\n\nDer auf das Eigenkapital entfallende Teil ist ZUSATZKOSTEN,\nder auf das verzinsliche Fremdkapital entfallende Teil ANDERSKOSTEN.` }
    ]
  };
};

GEN.kalk_wagnis = () => {
  const jahre = [1, 2, 3, 4, 5].map(() => R.step(4, 26, 1) * 1000);
  const basisJ = R.step(900, 1600, 50) * 1000;
  const basisAkt = R.step(1000, 1800, 50) * 1000;
  const sumV = jahre.reduce((a, b) => a + b, 0);
  const avgV = sumV / 5;
  const satz = avgV * 100 / basisJ;
  const kosten = basisAkt * satz / 100;
  return {
    titel: "Kalkulatorisches Wagnis",
    frage: `<p>Ein Industriebetrieb hatte in den letzten fünf Jahren folgende <b>Forderungsausfälle</b>:</p>
${tbl(["Jahr", "Ausfall"], jahre.map((v, i) => ["Jahr " + (i + 1), eur(v, 0)]))}
<p>Der durchschnittliche Jahresumsatz dieser fünf Jahre betrug <b>${eur(basisJ, 0)}</b>. Für die kommende Periode wird mit einem Umsatz von <b>${eur(basisAkt, 0)}</b> gerechnet.</p>`,
    felder: [
      f('avg', 'Durchschnittlicher Jahresausfall', avgV),
      fp('satz', 'Wagniszuschlagssatz', satz, 0.011),
      f('k', 'Kalkulatorisches Vertriebswagnis der Planperiode', kosten, '€', 5.1)
    ],
    schritte: [
      { t: "1. Durchschnittlicher Ist-Verlust", b: `(${jahre.map(v => nf(v, 0)).join(' + ')}) ÷ 5\n= ${nf(sumV,0)} ÷ 5 = ${eur(avgV,0)}` },
      { t: "2. Wagniszuschlagssatz", b: `Ø Ist-Verluste · 100 ÷ Bezugsgröße\n= ${nf(avgV,0)} · 100 ÷ ${nf(basisJ,0)} = ${pct(satz, 4)}` },
      { t: "3. Kalkulatorische Wagniskosten", b: `${nf(basisAkt,0)} × ${nf(satz,4)} % = ${eur(kosten)}\n\nSinn: Statt einzelner Ausreißerjahre wird ein gleichmäßiger Durchschnitt\nverrechnet – die Kalkulation bleibt über die Jahre stabil.\nEinzelwagnisse sind ansetzbar, das allgemeine Unternehmerwagnis NICHT.` }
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
    frage: `<p>In zwei Monaten wurden folgende Werte gemessen:</p>
${tbl(["Monat", "Menge (Stück)", "Gesamtkosten"], [
  ["Januar", nf(x1, 0), eur(K1, 0)], ["Februar", nf(x2, 0), eur(K2, 0)]], true)}
<p>Der Kostenverlauf ist linear. Ermittle die Kostenfunktion und die Kosten bei <b>${nf(x3, 0)} Stück</b>.</p>`,
    felder: [
      f('kv', 'Variable Stückkosten kv', kv, '€/St.', 0.011),
      f('kf', 'Fixkosten Kf', kf),
      f('k3', `Gesamtkosten bei ${nf(x3, 0)} Stück`, K3),
      f('st3', `Stückkosten bei ${nf(x3, 0)} Stück`, K3 / x3, '€/St.', 0.011)
    ],
    schritte: [
      { t: "1. Variable Stückkosten", b: `kv = (K₂ − K₁) ÷ (x₂ − x₁)\n   = (${nf(K2,0)} − ${nf(K1,0)}) ÷ (${nf(x2,0)} − ${nf(x1,0)})\n   = ${nf(K2-K1,0)} ÷ ${nf(x2-x1,0)} = ${eur(kv)} je Stück` },
      { t: "2. Fixkosten", b: `Kf = K₁ − kv · x₁ = ${nf(K1,0)} − ${nf(kv,2)} · ${nf(x1,0)} = ${eur(kf,0)}\n\nPROBE mit Punkt 2:  ${nf(kf,0)} + ${nf(kv,2)} · ${nf(x2,0)} = ${nf(K2,0)} ✓` },
      { t: "3. Kostenfunktion", b: `K(x) = ${nf(kf,0)} + ${nf(kv,2)} · x` },
      { t: "4. Werte bei x = " + nf(x3, 0), b: `K(${nf(x3,0)}) = ${nf(kf,0)} + ${nf(kv,2)} · ${nf(x3,0)} = ${eur(K3,0)}\nk       = ${nf(K3,0)} ÷ ${nf(x3,0)} = ${eur(K3/x3)} je Stück\n\ndavon fix ${eur(kf/x3)} und variabel ${eur(kv)} –\ndie Stückfixkosten sinken mit steigender Menge (Fixkostendegression).` }
    ]
  };
};

GEN.breakeven = () => {
  const p = R.step(40, 180, 5);
  const kv = R.step(15, Math.max(20, p - 15), 1);
  const kf = R.step(20, 200, 5) * 1000;
  const zg = R.step(10, 90, 5) * 1000;
  const xist = Math.ceil(kf / (p - kv) * (1 + R.int(20, 70) / 100));
  const db = p - kv;
  const xbe = kf / db;
  const ube = xbe * p;
  const xzg = (kf + zg) / db;
  const sk = (xist - xbe) * 100 / xist;
  return {
    titel: "Break-Even-Analyse",
    frage: `<p>Ein Einproduktunternehmen: Verkaufspreis <b>${eur(p, 0)}</b> je Stück, variable Stückkosten <b>${eur(kv, 0)}</b>, Fixkosten <b>${eur(kf, 0)}</b> je Periode. Die tatsächliche Absatzmenge beträgt <b>${nf(xist, 0)} Stück</b>.</p>`,
    felder: [
      f('db', 'Stückdeckungsbeitrag db', db, '€/St.', 0.011),
      fs('xbe', 'Break-Even-Menge', xbe, 'Stück', 1.01),
      f('ube', 'Break-Even-Umsatz', ube, '€', 60),
      fs('xzg', `Menge für einen Zielgewinn von ${eur(zg, 0)}`, xzg, 'Stück', 1.01),
      fp('sk', 'Sicherheitskoeffizient', sk, 0.11)
    ],
    schritte: [
      { t: "1. Deckungsbeitrag", b: `db = p − kv = ${nf(p,0)} − ${nf(kv,0)} = ${eur(db,0)} je Stück` },
      { t: "2. Break-Even-Menge", b: `x_BE = Kf ÷ db = ${nf(kf,0)} ÷ ${nf(db,0)} = ${nf(xbe,2)} Stück\n\nAn dieser Stelle decken die Deckungsbeiträge genau die Fixkosten;\njedes weitere Stück bringt ${eur(db,0)} Gewinn.` },
      { t: "3. Break-Even-Umsatz", b: `U_BE = x_BE · p = ${nf(xbe,2)} · ${nf(p,0)} = ${eur(ube,2)}` },
      { t: "4. Menge für den Zielgewinn", b: `x = (Kf + G) ÷ db = (${nf(kf,0)} + ${nf(zg,0)}) ÷ ${nf(db,0)} = ${nf(xzg,2)} Stück` },
      { t: "5. Sicherheitskoeffizient", b: `(x_ist − x_BE) · 100 ÷ x_ist = (${nf(xist,0)} − ${nf(xbe,2)}) · 100 ÷ ${nf(xist,0)} = ${pct(sk)}\n\nDer Absatz darf um ${pct(sk)} zurückgehen, bevor Verluste entstehen.` }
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
  return {
    titel: "Wahl des Fertigungsverfahrens – kritische Menge",
    frage: `<p>Ein Bauteil kann auf zwei Wegen gefertigt werden:</p>
${tbl(["Verfahren", "Fixkosten je Periode", "variable Stückkosten"], [
  ["I – halbautomatisch", eur(kf1, 0), eur(kv1, 0)],
  ["II – vollautomatisch", eur(kf2, 0), eur(kv2, 0)]])}
<p>Ermittle die kritische Menge und die Kostendifferenz bei ${nf(xa, 0)} bzw. ${nf(xb, 0)} Stück.</p>`,
    felder: [
      fs('xk', 'Kritische Menge', xkrit, 'Stück', 1.01),
      f('d1', `Kostenvorteil des günstigeren Verfahrens bei ${nf(xa, 0)} Stück`, Math.abs((kf1 + kv1 * xa) - (kf2 + kv2 * xa))),
      f('d2', `Kostenvorteil des günstigeren Verfahrens bei ${nf(xb, 0)} Stück`, Math.abs((kf1 + kv1 * xb) - (kf2 + kv2 * xb)))
    ],
    schritte: [
      { t: "1. Kostenfunktionen aufstellen", b: `K₁(x) = ${nf(kf1,0)} + ${nf(kv1,0)} · x\nK₂(x) = ${nf(kf2,0)} + ${nf(kv2,0)} · x` },
      { t: "2. Gleichsetzen", b: `${nf(kf1,0)} + ${nf(kv1,0)}x = ${nf(kf2,0)} + ${nf(kv2,0)}x\n${nf(kv1-kv2,0)}x = ${nf(kf2-kf1,0)}\nx_krit = ${nf(kf2-kf1,0)} ÷ ${nf(kv1-kv2,0)} = ${nf(xkrit,2)} Stück` },
      { t: `3. Vergleich bei ${nf(xa,0)} Stück`, b: `K₁ = ${nf(kf1,0)} + ${nf(kv1,0)} · ${nf(xa,0)} = ${eur(kf1+kv1*xa,0)}\nK₂ = ${nf(kf2,0)} + ${nf(kv2,0)} · ${nf(xa,0)} = ${eur(kf2+kv2*xa,0)}\n→ Verfahren I ist um ${eur(Math.abs((kf1+kv1*xa)-(kf2+kv2*xa)),0)} günstiger.` },
      { t: `4. Vergleich bei ${nf(xb,0)} Stück`, b: `K₁ = ${eur(kf1+kv1*xb,0)}\nK₂ = ${eur(kf2+kv2*xb,0)}\n→ Verfahren II ist um ${eur(Math.abs((kf1+kv1*xb)-(kf2+kv2*xb)),0)} günstiger.` },
      { t: "5. Interpretation (gehört in die Antwort!)", b: `Unterhalb der kritischen Menge von ${nf(xkrit,0)} Stück ist das Verfahren mit den\nNIEDRIGEREN FIXKOSTEN (I) vorteilhaft, oberhalb das Verfahren mit den\nNIEDRIGEREN VARIABLEN KOSTEN (II). Der Grund: Die hohen Fixkosten der\nAutomatisierung verteilen sich erst ab einer bestimmten Menge auf genug Stück.` }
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
  const E = popt * xopt;
  const K = kf + kv * xopt;
  const G = E - K;
  return {
    titel: "Gewinnmaximum (nichtlinearer Fall)",
    frage: `<p>Für ein Produkt gilt die Preis-Absatz-Funktion</p>
<div class="formula">p(x) = ${nf(a, 2)} − ${nf(b, 2)} · x</div>
<p>und die Kostenfunktion</p>
<div class="formula">K(x) = ${nf(kf, 0)} + ${nf(kv, 0)} · x</div>
<p>Bestimme die gewinnmaximale Menge, den zugehörigen Preis und den maximalen Gewinn (Cournot-Punkt).</p>`,
    felder: [
      fs('x', 'Gewinnmaximale Menge x_opt', xopt, 'Stück', 1.01),
      f('p', 'Zugehöriger Preis p_opt', popt, '€/St.', 0.06),
      f('g', 'Maximaler Gewinn', G)
    ],
    schritte: [
      { t: "1. Erlösfunktion", b: `E(x) = p(x) · x = (${nf(a,2)} − ${nf(b,2)}x) · x = ${nf(a,2)}x − ${nf(b,2)}x²` },
      { t: "2. Gewinnfunktion", b: `G(x) = E(x) − K(x)\n     = ${nf(a,2)}x − ${nf(b,2)}x² − ${nf(kf,0)} − ${nf(kv,0)}x\n     = −${nf(b,2)}x² + ${nf(a-kv,2)}x − ${nf(kf,0)}` },
      { t: "3. Ableiten und nullsetzen", b: `G′(x) = −${nf(2*b,2)}x + ${nf(a-kv,2)} = 0\n${nf(2*b,2)}x = ${nf(a-kv,2)}\nx_opt = ${nf(a-kv,2)} ÷ ${nf(2*b,2)} = ${nf(xopt,0)} Stück\n\nG″(x) = −${nf(2*b,2)} < 0 → es ist ein Maximum.\nÖkonomisch: Grenzerlös = Grenzkosten.` },
      { t: "4. Preis und Gewinn", b: `p_opt = ${nf(a,2)} − ${nf(b,2)} · ${nf(xopt,0)} = ${eur(popt)}\nE     = ${nf(popt,2)} · ${nf(xopt,0)} = ${eur(E)}\nK     = ${nf(kf,0)} + ${nf(kv,0)} · ${nf(xopt,0)} = ${eur(K)}\nG_max = ${eur(E)} − ${eur(K)} = ${eur(G)}` }
    ]
  };
};

GEN.bab_zuschlagssaetze = () => {
  const fm = R.step(300, 700, 10) * 1000;
  const fl = R.step(180, 450, 10) * 1000;
  const mgkPct = R.step(8, 22, 1);
  const fgkPct = R.step(80, 190, 5);
  const mgk = Math.round(fm * mgkPct / 100);
  const fgk = Math.round(fl * fgkPct / 100);
  const best = R.step(-60, 60, 5) * 1000;
  const hke = fm + mgk + fl + fgk;
  const hku = hke - best;
  const vwPct = R.step(6, 16, 1);
  const vtPct = R.step(5, 14, 1);
  const vwgk = Math.round(hku * vwPct / 100);
  const vtgk = Math.round(hku * vtPct / 100);
  const sk = hku + vwgk + vtgk;
  return {
    titel: "BAB – Gemeinkostenzuschlagssätze",
    frage: `<p>Der Betriebsabrechnungsbogen weist für die Periode aus:</p>
${tbl(["Position", "Betrag"], [
  ["Fertigungsmaterial (Einzelkosten)", eur(fm, 0)],
  ["Materialgemeinkosten", eur(mgk, 0)],
  ["Fertigungslöhne (Einzelkosten)", eur(fl, 0)],
  ["Fertigungsgemeinkosten", eur(fgk, 0)],
  ["Verwaltungsgemeinkosten", eur(vwgk, 0)],
  ["Vertriebsgemeinkosten", eur(vtgk, 0)],
  [best >= 0 ? "Bestandsmehrung an Fertigerzeugnissen" : "Bestandsminderung an Fertigerzeugnissen", eur(Math.abs(best), 0)]])}
<p>Berechne die Zuschlagssätze und die Selbstkosten des Umsatzes.</p>`,
    felder: [
      fp('mgkz', 'Materialgemeinkostenzuschlagssatz', mgk * 100 / fm),
      fp('fgkz', 'Fertigungsgemeinkostenzuschlagssatz', fgk * 100 / fl),
      f('hke', 'Herstellkosten der Erzeugung', hke),
      f('hku', 'Herstellkosten des Umsatzes', hku),
      fp('vwgkz', 'Verwaltungsgemeinkostenzuschlagssatz', vwgk * 100 / hku),
      fp('vtgkz', 'Vertriebsgemeinkostenzuschlagssatz', vtgk * 100 / hku),
      f('sk', 'Selbstkosten des Umsatzes', sk)
    ],
    schritte: [
      { t: "1. Material- und Fertigungszuschlag", b: `MGKZ = MGK · 100 ÷ FM = ${nf(mgk,0)} · 100 ÷ ${nf(fm,0)} = ${pct(mgk*100/fm)}\nFGKZ = FGK · 100 ÷ FL = ${nf(fgk,0)} · 100 ÷ ${nf(fl,0)} = ${pct(fgk*100/fl)}` },
      { t: "2. Herstellkosten der Erzeugung", b: `  Fertigungsmaterial        ${nf(fm,0)}\n+ Materialgemeinkosten      ${nf(mgk,0)}\n+ Fertigungslöhne           ${nf(fl,0)}\n+ Fertigungsgemeinkosten    ${nf(fgk,0)}\n= HK der Erzeugung          ${eur(hke,0)}` },
      { t: "3. Herstellkosten des Umsatzes", b: `HK der Erzeugung           ${nf(hke,0)}\n${best >= 0 ? '− Bestandsmehrung          ' + nf(Math.abs(best),0) : '+ Bestandsminderung        ' + nf(Math.abs(best),0)}\n= HK des Umsatzes          ${eur(hku,0)}\n\n${best >= 0 ? 'Es wurde mehr produziert als verkauft – die Kosten der auf Lager\ngegangenen Stücke gehören nicht in den Umsatz dieser Periode.' : 'Es wurde aus dem Lager verkauft – die Kosten der Vorperiode\nsind dem Umsatz dieser Periode zuzurechnen.'}` },
      { t: "4. Verwaltungs- und Vertriebszuschlag", b: `Basis ist die HK DES UMSATZES (${nf(hku,0)} €), nicht die der Erzeugung!\n\nVwGKZ = ${nf(vwgk,0)} · 100 ÷ ${nf(hku,0)} = ${pct(vwgk*100/hku)}\nVtGKZ = ${nf(vtgk,0)} · 100 ÷ ${nf(hku,0)} = ${pct(vtgk*100/hku)}` },
      { t: "5. Selbstkosten des Umsatzes", b: `${nf(hku,0)} + ${nf(vwgk,0)} + ${nf(vtgk,0)} = ${eur(sk,0)}` }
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
  const hke = fm + mgk + fl + fgk + sekF;
  const hku = hke - best;
  return {
    titel: "Herstellkosten der Erzeugung ↔ des Umsatzes",
    frage: `<p>Gegeben: Fertigungsmaterial <b>${eur(fm, 0)}</b>, MGK-Zuschlag <b>${nf(mgkz, 0)} %</b>, Fertigungslöhne <b>${eur(fl, 0)}</b>, FGK-Zuschlag <b>${nf(fgkz, 0)} %</b>, Sondereinzelkosten der Fertigung <b>${eur(sekF, 0)}</b>. Die Bestände an Fertigerzeugnissen haben sich um <b>${eur(Math.abs(best), 0)}</b> ${best >= 0 ? 'erhöht' : 'vermindert'}.</p>`,
    felder: [
      f('mgk', 'Materialgemeinkosten', mgk),
      f('fgk', 'Fertigungsgemeinkosten', fgk),
      f('hke', 'Herstellkosten der Erzeugung', hke),
      f('hku', 'Herstellkosten des Umsatzes', hku)
    ],
    schritte: [
      { t: "1. Gemeinkosten", b: `MGK = ${nf(fm,0)} × ${nf(mgkz,0)} % = ${eur(mgk,0)}\nFGK = ${nf(fl,0)} × ${nf(fgkz,0)} % = ${eur(fgk,0)}` },
      { t: "2. Herstellkosten der Erzeugung", b: `  FM   ${nf(fm,0)}\n+ MGK  ${nf(mgk,0)}\n+ FL   ${nf(fl,0)}\n+ FGK  ${nf(fgk,0)}\n+ SEK  ${nf(sekF,0)}\n= HKE  ${eur(hke,0)}` },
      { t: "3. Herstellkosten des Umsatzes", b: `${nf(hke,0)} ${best >= 0 ? '− ' + nf(best,0) + ' (Bestandsmehrung)' : '+ ' + nf(-best,0) + ' (Bestandsminderung)'} = ${eur(hku,0)}\n\nMerke: Nur die HK des Umsatzes sind Basis für VwGKZ und VtGKZ.` }
    ]
  };
};

GEN.bab_mehrstufig = () => {
  const stellen = ["Reparatur (Hilfsstelle)", "Material", "Fertigung", "Verwaltung", "Vertrieb"];
  const arten = ["Hilfslöhne", "Gehälter", "Energie", "Kalk. Abschreibungen", "Sonstige Gemeinkosten"];
  const M = arten.map(() => stellen.map(() => R.step(4, 60, 2) * 1000));
  const primaer = stellen.map((_, j) => M.reduce((a, row) => a + row[j], 0));
  // Umlageschlüssel der Hilfsstelle auf die 4 Hauptstellen (Summe 100)
  let sch = [R.int(10, 25), R.int(35, 55), R.int(8, 20)];
  sch.push(100 - sch[0] - sch[1] - sch[2]);
  const umlage = sch.map(s => primaer[0] * s / 100);
  const end = [1, 2, 3, 4].map((j, i) => primaer[j] + umlage[i]);

  const fm = R.step(300, 700, 10) * 1000;
  const fl = R.step(150, 400, 10) * 1000;
  const best = R.step(-40, 40, 5) * 1000;
  const hke = fm + end[0] + fl + end[1];
  const hku = hke - best;

  const rows = arten.map((a, i) => [a, ...M[i].map(v => nf(v, 0))]);
  rows.push(["<b>Summe (primär)</b>", ...primaer.map(v => '<b>' + nf(v, 0) + '</b>')]);

  return {
    titel: "Mehrstufiger BAB mit Umlage der Hilfskostenstelle",
    frage: `<p>Die primären Gemeinkosten sind bereits auf die Kostenstellen verteilt (in €):</p>
${tbl(["Gemeinkostenart", ...stellen], rows)}
<p>Die Kosten der Hilfskostenstelle <b>Reparatur</b> werden nach folgendem Schlüssel umgelegt: Material <b>${sch[0]} %</b>, Fertigung <b>${sch[1]} %</b>, Verwaltung <b>${sch[2]} %</b>, Vertrieb <b>${sch[3]} %</b>.</p>
<p>Einzelkosten der Periode: Fertigungsmaterial <b>${eur(fm, 0)}</b>, Fertigungslöhne <b>${eur(fl, 0)}</b>. Die Bestände an Fertigerzeugnissen haben sich um <b>${eur(Math.abs(best), 0)}</b> ${best >= 0 ? 'erhöht' : 'vermindert'}.</p>`,
    felder: [
      f('m', 'Endsumme Material nach Umlage', end[0]),
      f('fg', 'Endsumme Fertigung nach Umlage', end[1]),
      f('vw', 'Endsumme Verwaltung nach Umlage', end[2]),
      f('vt', 'Endsumme Vertrieb nach Umlage', end[3]),
      fp('mgkz', 'MGK-Zuschlagssatz', end[0] * 100 / fm),
      fp('fgkz', 'FGK-Zuschlagssatz', end[1] * 100 / fl),
      f('hku', 'Herstellkosten des Umsatzes', hku),
      fp('vwgkz', 'VwGK-Zuschlagssatz', end[2] * 100 / hku),
      fp('vtgkz', 'VtGK-Zuschlagssatz', end[3] * 100 / hku)
    ],
    schritte: [
      { t: "1. Primäre Spaltensummen", b: stellen.map((s, j) => `${s.padEnd(24)} ${nf(primaer[j], 0)}`).join('\n') },
      { t: "2. Umlage der Hilfskostenstelle", b: `Umzulegen: ${eur(primaer[0], 0)}\n\nMaterial     ${sch[0]} %  →  ${eur(umlage[0],0)}\nFertigung    ${sch[1]} %  →  ${eur(umlage[1],0)}\nVerwaltung   ${sch[2]} %  →  ${eur(umlage[2],0)}\nVertrieb     ${sch[3]} %  →  ${eur(umlage[3],0)}\n----------------------------------------\nSumme       100 %  →  ${eur(umlage.reduce((a,b)=>a+b,0),0)} ✓` },
      { t: "3. Endsummen je Hauptkostenstelle", b: `Material   ${nf(primaer[1],0)} + ${nf(umlage[0],0)} = ${eur(end[0],0)}\nFertigung  ${nf(primaer[2],0)} + ${nf(umlage[1],0)} = ${eur(end[1],0)}\nVerwaltung ${nf(primaer[3],0)} + ${nf(umlage[2],0)} = ${eur(end[2],0)}\nVertrieb   ${nf(primaer[4],0)} + ${nf(umlage[3],0)} = ${eur(end[3],0)}` },
      { t: "4. Zuschlagssätze Material und Fertigung", b: `MGKZ = ${nf(end[0],0)} · 100 ÷ ${nf(fm,0)} = ${pct(end[0]*100/fm)}\nFGKZ = ${nf(end[1],0)} · 100 ÷ ${nf(fl,0)} = ${pct(end[1]*100/fl)}` },
      { t: "5. Herstellkosten", b: `HK der Erzeugung = ${nf(fm,0)} + ${nf(end[0],0)} + ${nf(fl,0)} + ${nf(end[1],0)} = ${eur(hke,0)}\nHK des Umsatzes  = ${nf(hke,0)} ${best >= 0 ? '− ' + nf(best,0) : '+ ' + nf(-best,0)} = ${eur(hku,0)}` },
      { t: "6. Zuschlagssätze Verwaltung und Vertrieb", b: `Basis: HK DES UMSATZES!\nVwGKZ = ${nf(end[2],0)} · 100 ÷ ${nf(hku,0)} = ${pct(end[2]*100/hku)}\nVtGKZ = ${nf(end[3],0)} · 100 ÷ ${nf(hku,0)} = ${pct(end[3]*100/hku)}` }
    ]
  };
};

GEN.maschinenstundensatz = () => {
  const afa = R.step(40, 120, 5) * 1000;
  const zins = R.step(8, 30, 2) * 1000;
  const energie = R.step(10, 40, 2) * 1000;
  const inst = R.step(6, 28, 2) * 1000;
  const raum = R.step(5, 20, 1) * 1000;
  const std = R.step(1200, 2400, 100);
  const restFL = R.step(120, 300, 10) * 1000;
  const restFGK = R.step(60, 180, 5) * 1000;
  const summe = afa + zins + energie + inst + raum;
  const mss = summe / std;
  const restPct = restFGK * 100 / restFL;
  const auftragFL = R.step(200, 900, 50);
  const laufzeit = R.step(5, 40, 1);
  const fkAuftrag = auftragFL + auftragFL * restPct / 100 + mss * laufzeit;
  return {
    titel: "Maschinenstundensatz",
    frage: `<p>Für einen Fertigungsplatz sind folgende <b>maschinenabhängige</b> Gemeinkosten je Jahr angefallen:</p>
${tbl(["Kostenart", "Betrag"], [
  ["Kalkulatorische Abschreibung", eur(afa, 0)], ["Kalkulatorische Zinsen", eur(zins, 0)],
  ["Energiekosten", eur(energie, 0)], ["Instandhaltung", eur(inst, 0)], ["Raumkosten", eur(raum, 0)]])}
<p>Die Maschine läuft <b>${nf(std, 0)} Stunden</b> im Jahr. Die restlichen Fertigungsgemeinkosten betragen <b>${eur(restFGK, 0)}</b> bei Restfertigungslöhnen von <b>${eur(restFL, 0)}</b>.</p>
<p>Ein Auftrag verursacht <b>${eur(auftragFL, 0)}</b> Fertigungslohn und <b>${nf(laufzeit, 0)} Maschinenstunden</b>.</p>`,
    felder: [
      f('mss', 'Maschinenstundensatz', mss, '€/Std.', 0.011),
      fp('rest', 'Restgemeinkostenzuschlagssatz', restPct),
      f('fk', 'Fertigungskosten des Auftrags', fkAuftrag, '€', 1.01)
    ],
    schritte: [
      { t: "1. Maschinenabhängige Kosten", b: `${nf(afa,0)} + ${nf(zins,0)} + ${nf(energie,0)} + ${nf(inst,0)} + ${nf(raum,0)} = ${eur(summe,0)}` },
      { t: "2. Maschinenstundensatz", b: `MSS = ${nf(summe,0)} ÷ ${nf(std,0)} Std. = ${eur(mss)} je Maschinenstunde` },
      { t: "3. Restgemeinkostenzuschlag", b: `${nf(restFGK,0)} · 100 ÷ ${nf(restFL,0)} = ${pct(restPct)}\n\nDie maschinenunabhängigen Gemeinkosten werden weiterhin prozentual\nauf die Fertigungslöhne verrechnet.` },
      { t: "4. Fertigungskosten des Auftrags", b: `  Fertigungslohn                    ${nf(auftragFL,0)}\n+ Rest-FGK ${nf(restPct,2)} %              ${nf(auftragFL*restPct/100,2)}\n+ MSS ${nf(mss,2)} × ${nf(laufzeit,0)} Std.        ${nf(mss*laufzeit,2)}\n= Fertigungskosten                  ${eur(fkAuftrag)}\n\nSinn des MSS: Bei kapitalintensiver Fertigung versagt der Fertigungslohn\nals Bezugsgröße – ein Automat verursacht hohe Gemeinkosten bei\nminimalem Lohn und würde sonst systematisch zu billig kalkuliert.` }
    ]
  };
};

/* ============================================================
   WOCHE 3
   ============================================================ */

function kalkKette(fm, mgkz, fl, fgkz, sekF, vwgkz, vtgkz, sekV, gew, skonto, prov, rabatt) {
  const mgk = fm * mgkz / 100, mk = fm + mgk;
  const fgk = fl * fgkz / 100, fk = fl + fgk + sekF;
  const hk = mk + fk;
  const vwgk = hk * vwgkz / 100, vtgk = hk * vtgkz / 100;
  const sk = hk + vwgk + vtgk + sekV;
  const bvp = sk * (100 + gew) / 100;
  const zvp = bvp * 100 / (100 - skonto - prov);
  const lvp = zvp * 100 / (100 - rabatt);
  return { mgk, mk, fgk, fk, hk, vwgk, vtgk, sk, bvp, zvp, lvp };
}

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
  const c = kalkKette(fm, mgkz, fl, fgkz, sekF, vwgkz, vtgkz, sekV, gew, skonto, prov, rabatt);
  return {
    titel: "Zuschlagskalkulation (Vorwärtskalkulation)",
    frage: `<p>Für einen Auftrag gelten folgende Daten:</p>
${tbl(["Position", "Wert"], [
  ["Fertigungsmaterial", eur(fm, 0)], ["Materialgemeinkostenzuschlag", nf(mgkz, 0) + " %"],
  ["Fertigungslöhne", eur(fl, 0)], ["Fertigungsgemeinkostenzuschlag", nf(fgkz, 0) + " %"],
  ["Sondereinzelkosten der Fertigung", eur(sekF, 0)],
  ["Verwaltungsgemeinkostenzuschlag", nf(vwgkz, 0) + " %"], ["Vertriebsgemeinkostenzuschlag", nf(vtgkz, 0) + " %"],
  ["Sondereinzelkosten des Vertriebs", eur(sekV, 0)],
  ["Gewinnzuschlag", nf(gew, 0) + " %"], ["Kundenskonto", nf(skonto, 0) + " %"],
  ["Vertreterprovision", nf(prov, 0) + " %"], ["Kundenrabatt", nf(rabatt, 0) + " %"]])}
<p>Ermittle den Listenverkaufspreis (netto).</p>`,
    felder: [
      f('hk', 'Herstellkosten', c.hk, '€', 0.06),
      f('sk', 'Selbstkosten', c.sk, '€', 0.06),
      f('bvp', 'Barverkaufspreis', c.bvp, '€', 0.06),
      f('zvp', 'Zielverkaufspreis', c.zvp, '€', 0.06),
      f('lvp', 'Listenverkaufspreis', c.lvp, '€', 0.06)
    ],
    schritte: [
      { t: "1. Material- und Fertigungskosten", b: `  Fertigungsmaterial            ${nf(fm,2)}\n+ MGK ${nf(mgkz,0)} %                    ${nf(c.mgk,2)}\n= Materialkosten                ${nf(c.mk,2)}\n\n  Fertigungslöhne               ${nf(fl,2)}\n+ FGK ${nf(fgkz,0)} %                   ${nf(c.fgk,2)}\n+ SEK Fertigung                 ${nf(sekF,2)}\n= Fertigungskosten              ${nf(c.fk,2)}` },
      { t: "2. Herstellkosten und Selbstkosten", b: `= HERSTELLKOSTEN               ${nf(c.hk,2)}\n+ VwGK ${nf(vwgkz,0)} % der HK             ${nf(c.vwgk,2)}\n+ VtGK ${nf(vtgkz,0)} % der HK             ${nf(c.vtgk,2)}\n+ SEK Vertrieb                  ${nf(sekV,2)}\n= SELBSTKOSTEN                  ${nf(c.sk,2)}` },
      { t: "3. Gewinn – Hundertsatz!", b: `Der Gewinn wird AUF die Selbstkosten aufgeschlagen (SK = 100 %):\nBarverkaufspreis = ${nf(c.sk,2)} × ${nf(100+gew,0)} ÷ 100 = ${eur(c.bvp)}` },
      { t: "4. Skonto und Provision – im Hundert!", b: `Skonto und Provision sind IM Zielverkaufspreis enthalten (ZVP = 100 %):\nZVP = ${nf(c.bvp,2)} × 100 ÷ (100 − ${nf(skonto,0)} − ${nf(prov,0)}) = ${eur(c.zvp)}\n\nFALSCH wäre: BVP + ${nf(skonto+prov,0)} % → ergäbe ${eur(c.bvp*(100+skonto+prov)/100)}` },
      { t: "5. Rabatt – im Hundert!", b: `LVP = ${nf(c.zvp,2)} × 100 ÷ (100 − ${nf(rabatt,0)}) = ${eur(c.lvp)}\n\nPROBE rückwärts:\n${nf(c.lvp,2)} − ${nf(rabatt,0)} % = ${nf(c.zvp,2)} ✓\n${nf(c.zvp,2)} − ${nf(skonto+prov,0)} % = ${nf(c.bvp,2)} ✓` }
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

  /* Der Listenverkaufspreis wird aus einem plausiblen Fertigungsmaterial
     vorwärts hergeleitet und dann gerundet – so ist die Aufgabe immer lösbar
     und das gesuchte Fertigungsmaterial stets positiv. */
  const fmZiel = R.step(150, 600, 10);
  const hk0 = fmZiel * (100 + mgkz) / 100 + fl * (100 + fgkz) / 100;
  const sk0 = hk0 * (100 + vwgkz + vtgkz) / 100;
  const bvp0 = sk0 * (100 + gew) / 100;
  const zvp0 = bvp0 * 100 / (100 - skonto);
  const lvp = Math.round(zvp0 * 100 / (100 - rabatt) / 10) * 10;

  const zvp = lvp * (100 - rabatt) / 100;
  const bvp = zvp * (100 - skonto) / 100;
  const sk = bvp * 100 / (100 + gew);
  const hk = sk * 100 / (100 + vwgkz + vtgkz);
  const fk = fl * (100 + fgkz) / 100;
  const mk = hk - fk;
  const fmMax = mk * 100 / (100 + mgkz);

  return {
    titel: "Rückwärtskalkulation",
    frage: `<p>Am Markt ist für ein Erzeugnis ein <b>Listenverkaufspreis von ${eur(lvp, 0)}</b> durchsetzbar. Üblich sind <b>${nf(rabatt, 0)} % Rabatt</b> und <b>${nf(skonto, 0)} % Skonto</b>. Der Betrieb kalkuliert mit <b>${nf(gew, 0)} % Gewinn</b>, <b>${nf(vwgkz, 0)} % VwGK</b> und <b>${nf(vtgkz, 0)} % VtGK</b> (jeweils von den Herstellkosten). Die Fertigungslöhne betragen <b>${eur(fl, 0)}</b> bei <b>${nf(fgkz, 0)} % FGK</b>, der Materialgemeinkostenzuschlag beträgt <b>${nf(mgkz, 0)} %</b>.</p>
<p>Wie viel darf das Fertigungsmaterial höchstens kosten?</p>`,
    felder: [
      f('zvp', 'Zielverkaufspreis', zvp, '€', 0.06),
      f('bvp', 'Barverkaufspreis', bvp, '€', 0.06),
      f('sk', 'Selbstkosten', sk, '€', 0.06),
      f('hk', 'Herstellkosten', hk, '€', 0.06),
      f('mk', 'Materialkosten', mk, '€', 0.06),
      f('fm', 'Zulässiges Fertigungsmaterial', fmMax, '€', 0.06)
    ],
    schritte: [
      { t: "1. Rabatt abziehen – jetzt Hundertsatz vom Listenpreis", b: `ZVP = ${nf(lvp,0)} × (100 − ${nf(rabatt,0)}) ÷ 100 = ${eur(zvp)}` },
      { t: "2. Skonto abziehen", b: `BVP = ${nf(zvp,2)} × (100 − ${nf(skonto,0)}) ÷ 100 = ${eur(bvp)}` },
      { t: "3. Gewinn herausrechnen – jetzt im Hundert!", b: `Der Gewinn ist IM Barverkaufspreis enthalten (SK = 100 %, BVP = ${nf(100+gew,0)} %):\nSK = ${nf(bvp,2)} × 100 ÷ ${nf(100+gew,0)} = ${eur(sk)}\n\nAchtung: Auf dem Rückweg dreht sich die Logik um.` },
      { t: "4. Verwaltung und Vertrieb herausrechnen", b: `HK = ${nf(sk,2)} × 100 ÷ (100 + ${nf(vwgkz,0)} + ${nf(vtgkz,0)}) = ${eur(hk)}` },
      { t: "5. Fertigungskosten abziehen", b: `FK = ${nf(fl,0)} × (100 + ${nf(fgkz,0)}) ÷ 100 = ${eur(fk)}\nMK = ${nf(hk,2)} − ${nf(fk,2)} = ${eur(mk)}` },
      { t: "6. Zulässiges Fertigungsmaterial", b: `FM = ${nf(mk,2)} × 100 ÷ (100 + ${nf(mgkz,0)}) = ${eur(fmMax)}\n\nAntwort: Das Fertigungsmaterial darf höchstens ${eur(fmMax)} kosten,\nwenn der Marktpreis gehalten und die Gewinnmarge erreicht werden soll.` }
    ]
  };
};

GEN.kalkulation_differenz = () => {
  const sk = R.step(400, 1600, 10);
  const lvp = R.step(Math.ceil(sk * 1.5 / 10) * 10, Math.ceil(sk * 2.2 / 10) * 10, 10);
  const rabatt = R.pick([10, 15, 20]);
  const skonto = R.pick([2, 3]);
  const zvp = lvp * (100 - rabatt) / 100;
  const bvp = zvp * (100 - skonto) / 100;
  const gewinn = bvp - sk;
  const gsatz = gewinn * 100 / sk;
  return {
    titel: "Differenzkalkulation",
    frage: `<p>Die Selbstkosten eines Erzeugnisses betragen <b>${eur(sk, 0)}</b>. Der Wettbewerb zwingt zu einem Listenverkaufspreis von <b>${eur(lvp, 0)}</b>. Kunden erhalten <b>${nf(rabatt, 0)} % Rabatt</b> und <b>${nf(skonto, 0)} % Skonto</b>.</p>
<p>Welcher Gewinn bleibt?</p>`,
    felder: [
      f('zvp', 'Zielverkaufspreis', zvp, '€', 0.06),
      f('bvp', 'Barverkaufspreis', bvp, '€', 0.06),
      f('g', 'Gewinn je Stück', gewinn, '€', 0.06),
      fp('gs', 'Gewinnsatz (bezogen auf die Selbstkosten)', gsatz)
    ],
    schritte: [
      { t: "1. Von unten nach oben rechnen", b: `Listenverkaufspreis      ${nf(lvp,2)}\n− Rabatt ${nf(rabatt,0)} %             ${nf(lvp*rabatt/100,2)}\n= Zielverkaufspreis      ${nf(zvp,2)}\n− Skonto ${nf(skonto,0)} %              ${nf(zvp*skonto/100,2)}\n= Barverkaufspreis       ${eur(bvp)}` },
      { t: "2. Gewinn als Differenz", b: `Gewinn = Barverkaufspreis − Selbstkosten\n       = ${nf(bvp,2)} − ${nf(sk,0)} = ${eur(gewinn)}` },
      { t: "3. Gewinnsatz", b: `${nf(gewinn,2)} · 100 ÷ ${nf(sk,0)} = ${pct(gsatz)}\n\n${gewinn > 0 ? 'Der Auftrag ist auch nach Vollkosten vorteilhaft.' : 'Nach Vollkosten entsteht ein Verlust – kurzfristig kann der Auftrag\ntrotzdem sinnvoll sein, wenn der Preis über den variablen Kosten liegt.'}` }
    ]
  };
};

GEN.aequivalenzziffern = () => {
  const namen = ["Sorte A", "Sorte B", "Sorte C", "Sorte D"];
  const az = R.shuffle([0.8, 1.0, 1.2, 1.5]).slice(0, 4);
  const mengen = namen.map(() => R.step(200, 1800, 50));
  const re = mengen.map((m, i) => m * az[i]);
  const sumRE = re.reduce((a, b) => a + b, 0);
  const gk = Math.round(sumRE * R.step(12, 60, 2) / 10) * 10;
  const kRE = gk / sumRE;
  const kSorte = re.map(v => v * kRE);
  const kStk = az.map(z => kRE * z);
  return {
    titel: "Äquivalenzziffernkalkulation",
    frage: `<p>Ein Betrieb der Sortenfertigung hat in der Periode Gesamtkosten von <b>${eur(gk, 0)}</b>. Produziert wurden:</p>
${tbl(["Sorte", "Menge (Stück)", "Äquivalenzziffer"], namen.map((n, i) => [n, nf(mengen[i], 0), nf(az[i], 1)]))}
<p>Ermittle die Kosten je Rechnungseinheit und die Stückkosten je Sorte.</p>`,
    felder: [
      f('sre', 'Summe der Rechnungseinheiten', sumRE, 'RE', 1.01),
      f('kre', 'Kosten je Rechnungseinheit', kRE, '€/RE', 0.011),
      ...namen.map((n, i) => f('s' + i, 'Stückkosten ' + n, kStk[i], '€/St.', 0.011))
    ],
    schritte: [
      { t: "1. Rechnungseinheiten bilden", b: namen.map((n, i) => `${n}: ${nf(mengen[i],0)} × ${nf(az[i],1)} = ${nf(re[i],0)} RE`).join('\n') + `\n----------------------------------\nΣ RE = ${nf(sumRE,0)}` },
      { t: "2. Kosten je Rechnungseinheit", b: `k_RE = Gesamtkosten ÷ Σ RE = ${nf(gk,0)} ÷ ${nf(sumRE,0)} = ${eur(kRE)}` },
      { t: "3. Kosten je Sorte", b: namen.map((n, i) => `${n}: ${nf(re[i],0)} RE × ${nf(kRE,2)} = ${eur(kSorte[i])}`).join('\n') + `\n----------------------------------\nΣ = ${eur(kSorte.reduce((a,b)=>a+b,0),0)}  (= Gesamtkosten ✓)` },
      { t: "4. Stückkosten je Sorte", b: namen.map((n, i) => `${n}: ${nf(kRE,2)} × ${nf(az[i],1)} = ${eur(kStk[i])} je Stück`).join('\n') }
    ]
  };
};

GEN.deckungsbeitrag = () => {
  const p = R.step(30, 200, 5);
  const kv = R.step(12, Math.max(18, p - 12), 1);
  const x = R.step(1000, 8000, 500);
  const kf = R.step(20, 300, 10) * 1000;
  const db = p - kv, DB = db * x, be = DB - kf;
  const quote = db * 100 / p;
  const xbe = kf / db;
  return {
    titel: "Deckungsbeitragsrechnung (einstufig)",
    frage: `<p>Ein Einproduktunternehmen verkauft <b>${nf(x, 0)} Stück</b> zu <b>${eur(p, 0)}</b>. Die variablen Stückkosten betragen <b>${eur(kv, 0)}</b>, die Fixkosten <b>${eur(kf, 0)}</b>.</p>`,
    felder: [
      f('db', 'Stückdeckungsbeitrag', db, '€/St.', 0.011),
      f('DB', 'Gesamtdeckungsbeitrag', DB),
      f('be', 'Betriebsergebnis', be),
      fp('q', 'Deckungsbeitragsquote', quote),
      fs('xbe', 'Break-Even-Menge', xbe, 'Stück', 1.01)
    ],
    schritte: [
      { t: "1. Stückdeckungsbeitrag", b: `db = p − kv = ${nf(p,0)} − ${nf(kv,0)} = ${eur(db,0)}` },
      { t: "2. Kurzfristige Erfolgsrechnung", b: `  Umsatzerlöse    ${nf(x,0)} × ${nf(p,0)} = ${nf(x*p,0)}\n− variable Kosten ${nf(x,0)} × ${nf(kv,0)} = ${nf(x*kv,0)}\n= DECKUNGSBEITRAG              ${nf(DB,0)}\n− Fixkosten                    ${nf(kf,0)}\n= BETRIEBSERGEBNIS             ${eur(be,0)}` },
      { t: "3. Deckungsbeitragsquote", b: `db · 100 ÷ p = ${nf(db,0)} · 100 ÷ ${nf(p,0)} = ${pct(quote)}\n\nVon jedem Umsatzeuro bleiben ${nf(quote,2)} Cent zur Deckung der Fixkosten.` },
      { t: "4. Break-Even", b: `x_BE = Kf ÷ db = ${nf(kf,0)} ÷ ${nf(db,0)} = ${nf(xbe,2)} Stück\n\n${be > 0 ? 'Die Ist-Menge liegt darüber → Gewinnzone.' : 'Die Ist-Menge liegt darunter → Verlustzone.'}` }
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
  const db1 = prod.map((_, i) => (p[i] - kvv[i]) * x[i]);
  const db2 = db1.map((v, i) => v - efix[i]);
  const sumDB2 = db2.reduce((a, b) => a + b, 0);
  const db3 = sumDB2 - gfix;
  const be = db3 - ufix;
  return {
    titel: "Mehrstufige Deckungsbeitragsrechnung",
    frage: `<p>Die drei Erzeugnisse gehören zu einer Produktgruppe:</p>
${tbl(["", "A", "B", "C"], [
  ["Absatzmenge (Stück)", ...x.map(v => nf(v, 0))],
  ["Preis je Stück", ...p.map(v => eur(v, 0))],
  ["variable Stückkosten", ...kvv.map(v => eur(v, 0))],
  ["erzeugnisfixe Kosten", ...efix.map(v => eur(v, 0))]])}
<p>Erzeugnisgruppenfixe Kosten: <b>${eur(gfix, 0)}</b>. Unternehmensfixe Kosten: <b>${eur(ufix, 0)}</b>.</p>`,
    felder: [
      ...prod.map((n, i) => f('d1' + i, 'DB I Produkt ' + n, db1[i])),
      ...prod.map((n, i) => f('d2' + i, 'DB II Produkt ' + n, db2[i])),
      f('d3', 'Deckungsbeitrag III', db3),
      f('be', 'Betriebsergebnis', be)
    ],
    schritte: [
      { t: "1. Deckungsbeitrag I je Produkt", b: prod.map((n, i) => `${n}: (${nf(p[i],0)} − ${nf(kvv[i],0)}) × ${nf(x[i],0)} = ${eur(db1[i],0)}`).join('\n') },
      { t: "2. Deckungsbeitrag II (nach erzeugnisfixen Kosten)", b: prod.map((n, i) => `${n}: ${nf(db1[i],0)} − ${nf(efix[i],0)} = ${eur(db2[i],0)}`).join('\n') + `\n----------------------------------\nΣ DB II = ${eur(sumDB2,0)}` },
      { t: "3. Deckungsbeitrag III und Betriebsergebnis", b: `Σ DB II                       ${nf(sumDB2,0)}\n− erzeugnisgruppenfixe Kosten ${nf(gfix,0)}\n= DECKUNGSBEITRAG III         ${nf(db3,0)}\n− unternehmensfixe Kosten     ${nf(ufix,0)}\n= BETRIEBSERGEBNIS            ${eur(be,0)}` },
      { t: "4. Interpretation", b: `Für die Frage „Produkt eliminieren?" ist der DB II maßgeblich –\nnur die erzeugnisfixen Kosten entfallen mit dem Produkt.\n${db2.some(v => v < 0) ? 'Produkt ' + prod[db2.indexOf(Math.min(...db2))] + ' hat den niedrigsten DB II. Ist er negativ UND sind\ndie erzeugnisfixen Kosten abbaufähig, sollte das Produkt entfallen.' : 'Alle drei Produkte haben einen positiven DB II und tragen zur Deckung\nder gruppen- und unternehmensfixen Kosten bei – keines darf entfallen.'}\n\nNicht abbaufähige Fixkosten (langfristige Mietverträge) dürfen die\nEntscheidung NICHT beeinflussen.` }
    ]
  };
};

GEN.optimales_programm = () => {
  const namen = ["A", "B", "C", "D"];
  const p = namen.map(() => R.step(50, 200, 5));
  const kvv = p.map(v => R.step(Math.round(v * 0.35), Math.round(v * 0.75), 1));
  const min = namen.map(() => R.step(2, 12, 1));
  const max = namen.map(() => R.step(500, 3000, 100));
  const kf = R.step(50, 250, 10) * 1000;

  const db = namen.map((_, i) => p[i] - kvv[i]);
  const rel = namen.map((_, i) => db[i] / min[i]);
  const idx = namen.map((_, i) => i).sort((a, b) => rel[b] - rel[a]);
  const bedarf = namen.reduce((a, _, i) => a + max[i] * min[i], 0);
  const kap = Math.round(bedarf * R.int(55, 85) / 100 / 100) * 100;

  let rest = kap;
  const menge = namen.map(() => 0);
  idx.forEach(i => {
    const moeglich = Math.min(max[i], Math.floor(rest / min[i]));
    menge[i] = moeglich > 0 ? moeglich : 0;
    rest -= menge[i] * min[i];
  });
  const DB = namen.reduce((a, _, i) => a + menge[i] * db[i], 0);
  const be = DB - kf;

  return {
    titel: "Optimales Produktionsprogramm bei einem Engpass",
    frage: `<p>Vier Erzeugnisse durchlaufen dieselbe Engpassmaschine. Deren Kapazität beträgt <b>${nf(kap, 0)} Minuten</b> je Periode. Die Fixkosten betragen <b>${eur(kf, 0)}</b>.</p>
${tbl(["", "A", "B", "C", "D"], [
  ["Preis je Stück", ...p.map(v => eur(v, 0))],
  ["variable Stückkosten", ...kvv.map(v => eur(v, 0))],
  ["Maschinenminuten je Stück", ...min.map(v => nf(v, 0))],
  ["Absatzhöchstmenge (Stück)", ...max.map(v => nf(v, 0))]])}
<p>Stelle das gewinnmaximale Produktionsprogramm auf.</p>`,
    felder: [
      ...namen.map((n, i) => f('r' + i, 'Relativer db ' + n, rel[i], '€/Min.', 0.011)),
      ...namen.map((n, i) => fs('m' + i, 'Produktionsmenge ' + n, menge[i], 'Stück', 0.51)),
      f('DB', 'Gesamtdeckungsbeitrag', DB, '€', 1.01),
      f('be', 'Betriebsergebnis', be, '€', 1.01)
    ],
    schritte: [
      { t: "1. Absoluter Deckungsbeitrag", b: namen.map((n, i) => `${n}: ${nf(p[i],0)} − ${nf(kvv[i],0)} = ${eur(db[i],0)}`).join('\n') },
      { t: "2. Engpass prüfen", b: `Bedarf bei voller Absatzmenge:\n${namen.map((n, i) => `${n}: ${nf(max[i],0)} × ${nf(min[i],0)} = ${nf(max[i]*min[i],0)} Min.`).join('\n')}\n----------------------------------\nΣ = ${nf(bedarf,0)} Min.  >  Kapazität ${nf(kap,0)} Min.\n→ Es liegt ein Engpass vor. Der RELATIVE db entscheidet.` },
      { t: "3. Relativer Deckungsbeitrag und Rangfolge", b: namen.map((n, i) => `${n}: ${nf(db[i],0)} ÷ ${nf(min[i],0)} = ${eur(rel[i])} je Minute`).join('\n') + `\n\nRangfolge (fallend): ${idx.map(i => namen[i]).join(' > ')}` },
      { t: "4. Kapazität vergeben", b: (() => {
          let r = kap, out = '';
          idx.forEach(i => {
            const m = menge[i];
            out += `${namen[i]}: min(${nf(max[i],0)} Stück; ${nf(r,0)} ÷ ${nf(min[i],0)} = ${nf(Math.floor(r/min[i]),0)}) = ${nf(m,0)} Stück\n     verbraucht ${nf(m*min[i],0)} Min. → Rest ${nf(r - m*min[i],0)} Min.\n`;
            r -= m * min[i];
          });
          return out + `\nGenutzte Kapazität: ${nf(kap - r,0)} von ${nf(kap,0)} Min.`;
        })() },
      { t: "5. Ergebnis", b: namen.map((n, i) => `${n}: ${nf(menge[i],0)} × ${nf(db[i],0)} = ${eur(menge[i]*db[i],0)}`).join('\n') + `\n----------------------------------\nΣ DB          ${nf(DB,0)}\n− Fixkosten   ${nf(kf,0)}\n= Betriebsergebnis ${eur(be,0)}` },
      { t: "6. Merke", b: `Ohne Engpass entscheidet der ABSOLUTE db.\nMit Engpass entscheidet der RELATIVE db (db je Engpasseinheit).\n\nDer entgangene DB der nicht gefertigten Stücke ist gleichzeitig die\nGrundlage der Opportunitätskosten bei Zusatzaufträgen.` }
    ]
  };
};

/* ============================================================
   WOCHE 4
   ============================================================ */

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
    frage: `<p>Für ein Erzeugnis betragen die variablen Stückkosten <b>${eur(kv, 0)}</b> und die anteiligen Fixkosten <b>${eur(kfStk, 0)}</b> je Stück. Ein Kunde fragt <b>${nf(menge, 0)} Stück</b> an.</p>
<p>Jedes Stück beansprucht <b>${nf(engMin, 0)} Minuten</b> der Engpassmaschine. Das dadurch verdrängte Produkt erwirtschaftet einen relativen Deckungsbeitrag von <b>${eur(dbVerdraengt, 0)} je Minute</b>.</p>`,
    felder: [
      f('lang', 'Langfristige Preisuntergrenze', k, '€/St.', 0.011),
      f('kurz', 'Kurzfristige Preisuntergrenze bei freier Kapazität', kv, '€/St.', 0.011),
      f('opp', 'Opportunitätskosten je Stück', opp, '€/St.', 0.011),
      f('eng', 'Kurzfristige Preisuntergrenze bei Engpass', pEng, '€/St.', 0.011),
      f('dbges', 'Entgangener Deckungsbeitrag insgesamt', opp * menge)
    ],
    schritte: [
      { t: "1. Langfristige Preisuntergrenze", b: `p = volle Selbstkosten = ${nf(kv,0)} + ${nf(kfStk,0)} = ${eur(k,0)}\n\nAuf Dauer müssen alle Kosten gedeckt sein – nur dann bleibt die Substanz\nerhalten und Ersatzinvestitionen sind möglich.` },
      { t: "2. Kurzfristige Preisuntergrenze bei freier Kapazität", b: `p = kv = ${eur(kv,0)}\n\nDie Fixkosten fallen ohnehin an (sunk costs) und sind kurzfristig nicht\nentscheidungsrelevant. Jeder Preis über kv liefert einen positiven\nDeckungsbeitrag und verbessert das Ergebnis.` },
      { t: "3. Opportunitätskosten", b: `Je Stück werden ${nf(engMin,0)} Engpassminuten belegt.\nJede Minute erwirtschaftet sonst ${eur(dbVerdraengt,0)} Deckungsbeitrag.\n\nEntgangener db je Stück = ${nf(engMin,0)} × ${nf(dbVerdraengt,0)} = ${eur(opp,0)}\nInsgesamt: ${nf(opp,0)} × ${nf(menge,0)} Stück = ${eur(opp*menge,0)}` },
      { t: "4. Preisuntergrenze bei ausgelasteter Kapazität", b: `p = kv + entgangener db = ${nf(kv,0)} + ${nf(opp,0)} = ${eur(pEng,0)}\n\nUnter diesem Preis verschlechtert der Auftrag das Betriebsergebnis,\nweil er wertvollere Produktion verdrängt.` }
    ]
  };
};

GEN.zusatzauftrag = () => {
  const p = R.step(30, 120, 1);
  const kv = R.step(15, Math.max(20, p - 5), 1);
  const kfStk = R.step(8, 40, 1);
  const menge = R.step(500, 4000, 100);
  const zusatzKf = R.pick([0, 0, R.step(5, 40, 5) * 1000]);
  const db = p - kv;
  const dbGes = db * menge;
  const aend = dbGes - zusatzKf;
  const vollk = kv + kfStk;
  return {
    titel: "Zusatzauftrag bei freier Kapazität",
    frage: `<p>Ein Kunde bietet für <b>${nf(menge, 0)} Stück</b> einen Preis von <b>${eur(p, 0)}</b> je Stück. Die variablen Stückkosten betragen <b>${eur(kv, 0)}</b>, die vollen Selbstkosten <b>${eur(vollk, 0)}</b> je Stück. Es besteht freie Kapazität.${zusatzKf > 0 ? ` Für den Auftrag müssen zusätzliche Fixkosten von <b>${eur(zusatzKf, 0)}</b> (Sonderwerkzeug) aufgewendet werden.` : ''}</p>`,
    felder: [
      f('db', 'Stückdeckungsbeitrag des Auftrags', db, '€/St.', 0.011),
      f('dbg', 'Gesamtdeckungsbeitrag des Auftrags', dbGes),
      f('ae', 'Veränderung des Betriebsergebnisses', aend),
      { k: 'ent', label: 'Entscheidung', type: 'select', options: ["Auftrag annehmen", "Auftrag ablehnen"], sol: aend > 0 ? "Auftrag annehmen" : "Auftrag ablehnen" }
    ],
    schritte: [
      { t: "1. Vollkostensicht wäre falsch", b: `Nach Vollkosten: ${nf(p,0)} − ${nf(vollk,0)} = ${eur(p-vollk,0)} je Stück\n${p < vollk ? '→ scheinbar ein Verlustauftrag. Diese Sicht führt in die Irre,\n  weil die Fixkosten ohnehin anfallen.' : '→ auch nach Vollkosten vorteilhaft.'}` },
      { t: "2. Teilkostensicht (richtig)", b: `db = p − kv = ${nf(p,0)} − ${nf(kv,0)} = ${eur(db,0)}\nGesamt-DB = ${nf(db,0)} × ${nf(menge,0)} = ${eur(dbGes,0)}` },
      { t: "3. Ergebniswirkung", b: `Gesamtdeckungsbeitrag        ${nf(dbGes,0)}\n${zusatzKf > 0 ? '− zusätzliche Fixkosten       ' + nf(zusatzKf,0) + '\n' : ''}= Änderung Betriebsergebnis  ${eur(aend,0)}\n\n→ ${aend > 0 ? 'ANNEHMEN. Das Betriebsergebnis verbessert sich um ' + eur(aend,0) + '.' : 'ABLEHNEN. Das Betriebsergebnis verschlechtert sich.'}` },
      { t: "4. Voraussetzungen nennen (Punkte!)", b: `• freie Kapazität vorhanden (keine Verdrängung)\n• keine Rückwirkung auf das bestehende Preisgefüge\n• Auftrag ist einmalig und abgrenzbar\n• bei Engpass: zusätzlich die entgangenen Deckungsbeiträge einrechnen` }
    ]
  };
};

GEN.make_or_buy = () => {
  const kvE = R.step(20, 70, 1);
  const bezug = kvE + R.step(-8, 18, 1);
  const kfAbbau = R.step(10, 60, 5) * 1000;
  const menge = R.step(2000, 9000, 500);
  const vorteilKv = (bezug - kvE) * menge;
  const gesamtEigen = kfAbbau + kvE * menge;
  const gesamtFremd = bezug * menge;
  const xkrit = bezug > kvE ? kfAbbau / (bezug - kvE) : null;
  return {
    titel: "Make-or-Buy (Eigenfertigung oder Fremdbezug)",
    frage: `<p>Ein Bauteil wird bisher selbst gefertigt: variable Stückkosten <b>${eur(kvE, 0)}</b>, abbaufähige Fixkosten <b>${eur(kfAbbau, 0)}</b> je Periode (die Spezialmaschine könnte verkauft werden). Ein Lieferant bietet das Teil zu <b>${eur(bezug, 0)}</b> je Stück an. Der Bedarf beträgt <b>${nf(menge, 0)} Stück</b> je Periode.</p>`,
    felder: [
      f('ge', 'Gesamtkosten Eigenfertigung', gesamtEigen),
      f('gf', 'Gesamtkosten Fremdbezug', gesamtFremd),
      f('vor', 'Kostenvorteil der günstigeren Alternative', Math.abs(gesamtEigen - gesamtFremd)),
      ...(xkrit !== null ? [fs('xk', 'Kritische Menge', xkrit, 'Stück', 1.01)] : []),
      { k: 'ent', label: 'Entscheidung', type: 'select', options: ["Eigenfertigung", "Fremdbezug"], sol: gesamtEigen < gesamtFremd ? "Eigenfertigung" : "Fremdbezug" }
    ],
    schritte: [
      { t: "1. Kostenvergleich bei der Bedarfsmenge", b: `Eigenfertigung: ${nf(kfAbbau,0)} + ${nf(kvE,0)} × ${nf(menge,0)} = ${eur(gesamtEigen,0)}\nFremdbezug   : ${nf(bezug,0)} × ${nf(menge,0)} = ${eur(gesamtFremd,0)}\n----------------------------------------------------\nVorteil ${gesamtEigen < gesamtFremd ? 'Eigenfertigung' : 'Fremdbezug'}: ${eur(Math.abs(gesamtEigen-gesamtFremd),0)}` },
      { t: "2. Kritische Menge", b: xkrit !== null
          ? `Kf + kv · x = Bezugspreis · x\n${nf(kfAbbau,0)} = (${nf(bezug,0)} − ${nf(kvE,0)}) · x\nx_krit = ${nf(kfAbbau,0)} ÷ ${nf(bezug-kvE,0)} = ${nf(xkrit,2)} Stück\n\nOberhalb lohnt die Eigenfertigung, unterhalb der Fremdbezug.\nBedarf ${nf(menge,0)} Stück ${menge > xkrit ? '>' : '<'} x_krit → ${menge > xkrit ? 'Eigenfertigung' : 'Fremdbezug'}.`
          : `Der Bezugspreis (${eur(bezug,0)}) liegt UNTER den variablen Stückkosten der\nEigenfertigung (${eur(kvE,0)}). Es gibt keine kritische Menge –\nder Fremdbezug ist bei jeder Menge günstiger.` },
      { t: "3. Wichtige Einschränkungen", b: `• Verglichen wird mit den VARIABLEN Kosten der Eigenfertigung, nicht mit\n  den vollen Selbstkosten – nicht abbaufähige Fixkosten bleiben außen vor.\n• Bei ausgelasteter Kapazität kommt der entgangene db der verdrängten\n  Produkte als Opportunitätskosten hinzu:\n  Vergleichswert Eigenfertigung = kv + entgangener db\n• Qualitative Faktoren: Lieferantenabhängigkeit, Qualität, Know-how-Verlust,\n  Lieferzuverlässigkeit, Beschäftigungssicherung, Geheimhaltung.` }
    ]
  };
};

GEN.pkr_starr = () => {
  const xplan = R.step(1000, 5000, 100);
  const kplan = R.step(60, 300, 5) * 1000;
  const xist = Math.round(xplan * R.int(70, 118) / 100 / 10) * 10;
  const pkvs = kplan / xplan;
  const kverr = pkvs * xist;
  const kist = Math.round(kverr * R.int(92, 112) / 100 / 10) * 10;
  const ga = kverr - kist;
  return {
    titel: "Starre Plankostenrechnung",
    frage: `<p>Für eine Kostenstelle gilt: Planbeschäftigung <b>${nf(xplan, 0)} Stück</b>, Plankosten <b>${eur(kplan, 0)}</b>. Tatsächlich wurden <b>${nf(xist, 0)} Stück</b> gefertigt; die Ist-Kosten (zu festen Verrechnungspreisen) betrugen <b>${eur(kist, 0)}</b>.</p>`,
    felder: [
      f('pkvs', 'Plankostenverrechnungssatz', pkvs, '€/St.', 0.011),
      f('kverr', 'Verrechnete Plankosten', kverr, '€', 1.01),
      f('ga', 'Gesamtabweichung', ga, '€', 1.01)
    ],
    schritte: [
      { t: "1. Plankostenverrechnungssatz", b: `PKVS = K_plan ÷ x_plan = ${nf(kplan,0)} ÷ ${nf(xplan,0)} = ${eur(pkvs)} je Stück` },
      { t: "2. Verrechnete Plankosten", b: `K_plan,verr = PKVS · x_ist = ${nf(pkvs,2)} × ${nf(xist,0)} = ${eur(kverr,2)}` },
      { t: "3. Gesamtabweichung", b: `GA = K_plan,verr − K_ist = ${nf(kverr,2)} − ${nf(kist,0)} = ${eur(ga,2)}\n\n→ ${ga < 0 ? 'UNGÜNSTIG (Kostenüberschreitung): Die Ist-Kosten liegen über den\n  verrechneten Plankosten.' : 'GÜNSTIG (Kostenunterschreitung): Die Ist-Kosten liegen unter den\n  verrechneten Plankosten.'}` },
      { t: "4. Grenze der starren PKR", b: `Die Plankosten werden NICHT in fixe und variable Bestandteile getrennt.\nDadurch werden die Fixkosten wie variable Kosten verrechnet\n(Proportionalisierung), und die Gesamtabweichung lässt sich nicht in\nBeschäftigungs- und Verbrauchsabweichung zerlegen.\n\nMan weiß also nicht, OB unwirtschaftlich gearbeitet wurde oder ob\nnur die Beschäftigung anders ausgefallen ist. Für die Kostenkontrolle\nist die starre PKR daher nur begrenzt brauchbar.` }
    ]
  };
};

GEN.pkr_flexibel = () => {
  const xplan = R.step(1000, 5000, 100);
  const kv = R.step(8, 40, 1);
  const kf = R.step(30, 200, 5) * 1000;
  const kplan = kf + kv * xplan;
  const xist = Math.round(xplan * R.int(70, 115) / 100 / 10) * 10;
  const pkvs = kplan / xplan;
  const kverr = pkvs * xist;
  const ksoll = kf + kv * xist;
  const kist = Math.round(ksoll * R.int(93, 110) / 100 / 10) * 10;
  const ga = kverr - kist;
  const ba = kverr - ksoll;
  const va = ksoll - kist;
  return {
    titel: "Flexible Plankostenrechnung – Abweichungsanalyse",
    frage: `<p>Kostenstelle „Fertigung II":</p>
${tbl(["Größe", "Wert"], [
  ["Planbeschäftigung", nf(xplan, 0) + " Stück"],
  ["Fixe Plankosten", eur(kf, 0)],
  ["Variable Plankosten je Stück", eur(kv, 0)],
  ["Plankosten gesamt", eur(kplan, 0)],
  ["Ist-Beschäftigung", nf(xist, 0) + " Stück"],
  ["Ist-Kosten (zu Planpreisen)", eur(kist, 0)]])}
<p>Führe die Abweichungsanalyse durch. Ungünstige Abweichungen bitte mit Minuszeichen.</p>`,
    felder: [
      f('pkvs', 'Plankostenverrechnungssatz', pkvs, '€/St.', 0.011),
      f('kverr', 'Verrechnete Plankosten', kverr, '€', 1.01),
      f('ksoll', 'Sollkosten', ksoll, '€', 1.01),
      f('ga', 'Gesamtabweichung', ga, '€', 1.01),
      f('ba', 'Beschäftigungsabweichung', ba, '€', 1.01),
      f('va', 'Verbrauchsabweichung', va, '€', 1.01)
    ],
    schritte: [
      { t: "1. Plankostenverrechnungssatz", b: `PKVS = K_plan ÷ x_plan = ${nf(kplan,0)} ÷ ${nf(xplan,0)} = ${eur(pkvs)} je Stück\n(darin enthalten: ${eur(kv,0)} variabel + ${eur(kf/xplan)} fix)` },
      { t: "2. Verrechnete Plankosten", b: `K_plan,verr = ${nf(pkvs,2)} × ${nf(xist,0)} = ${eur(kverr,2)}\n\nAchtung: Hier werden die Fixkosten proportional mitverrechnet –\ngenau daraus entsteht die Beschäftigungsabweichung.` },
      { t: "3. Sollkosten", b: `K_soll = Kf + kv · x_ist = ${nf(kf,0)} + ${nf(kv,0)} × ${nf(xist,0)} = ${eur(ksoll,0)}\n\nDas sind die Kosten, die bei der Ist-Beschäftigung hätten anfallen DÜRFEN.` },
      { t: "4. Die drei Abweichungen", b: `GA = K_plan,verr − K_ist  = ${nf(kverr,2)} − ${nf(kist,0)} = ${eur(ga,2)}\nBA = K_plan,verr − K_soll = ${nf(kverr,2)} − ${nf(ksoll,0)} = ${eur(ba,2)}\nVA = K_soll − K_ist       = ${nf(ksoll,0)} − ${nf(kist,0)} = ${eur(va,2)}\n\nPROBE: BA + VA = ${eur(ba,2)} + ${eur(va,2)} = ${eur(ba+va,2)} = GA ✓` },
      { t: "5. Interpretation", b: `Beschäftigungsabweichung ${eur(ba,2)} – ${ba < 0 ? 'FixkostenUNTERdeckung: Die Ist-Beschäftigung liegt\nunter der Planbeschäftigung, es wurden zu wenige Fixkosten verrechnet.' : 'FixkostenÜBERdeckung: Die Ist-Beschäftigung liegt\nüber der Planbeschäftigung.'}\nSie ist dem Kostenstellenleiter NICHT zurechenbar: Die Beschäftigung wird\nvon außen bestimmt (Absatzlage), und die BA ist kein Mehrverbrauch,\nsondern ein reiner Verrechnungsfehler des Vollkostensystems.\n\nVerbrauchsabweichung ${eur(va,2)} – ${va < 0 ? 'echte UNWIRTSCHAFTLICHKEIT: Es wurde mehr\nverbraucht als bei der Ist-Beschäftigung zulässig (Ausschuss, Störungen,\nÜberstunden, Materialqualität).' : 'wirtschaftliches Arbeiten: Es wurde weniger\nverbraucht als bei der Ist-Beschäftigung zulässig.'}\nSie IST vom Kostenstellenleiter zu verantworten und ist der eigentliche\nZweck der Plankostenrechnung.` }
    ]
  };
};

/* Aufgaben-Metadaten für die Aufgabenübersicht */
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

if (typeof module !== 'undefined') module.exports = { GEN, AUFGABEN_META, R, r2, nf };
