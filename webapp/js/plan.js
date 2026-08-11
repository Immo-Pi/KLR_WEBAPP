/* ============================================================
   plan.js – Der 4-Wochen-Lernplan mit kompakten Lerninhalten
   Quelle: Lernplan-KLR-Nachschreibeklausur.pdf (Prof. Theis, DHBW)
   ============================================================ */

const MAT = {
  skript:   { name: "Skript-KLR.pdf",                          file: "../KLR/Skript-KLR.pdf" },
  vl7:      { name: "Siebte Vorlesung vom 01.04.26.pdf",       file: "../KLR/Siebte%20Vorlesung%20vom%2001.04.26.pdf" },
  vl6:      { name: "Sechste Vorlesung vom 26.03.26.docx",     file: "../KLR/Sechste%20Vorlesung%20vom%2026.03.26.docx" },
  vl5:      { name: "Fünfte Vorlesung vom 19.03.26.docx",      file: "../KLR/F%C3%BCnfte%20Vorlesung%20vom%2019.03.26.docx" },
  vl4:      { name: "Vierte Vorlesung vom 12.03.26.docx",      file: "../KLR/Vierte%20Vorlesung%20vom%2012.03.26.docx" },
  vl3:      { name: "Dritte Vorlesung vom 05.03.26.docx",      file: "../KLR/Dritte%20Vorlesung%20vom%2005.03.26.docx" },
  vl2:      { name: "Zweite Vorlesung vom 26.02.26.pdf",       file: "../KLR/Zweite%20Vorlesung%20vom%2026.02.26.pdf" },
  vl1:      { name: "Erste Vorlesung vom 19.02.26-1.pdf",      file: "../KLR/Erste%20Vorlesung%20vom%2019.02.26-1.pdf" },
  glied:    { name: "KLR-Gliederung.pdf (Prüfungsumfang)",     file: "../KLR/KLR-Gliederung.pdf" },
  ergtab:   { name: "Ergebnistabelle-Wiederholung.docx",       file: "../KLR/Ergebnistabelle-Wiederholung.docx" },
  kalkkost: { name: "Kalkulatorische Kosten-Übersicht-1.pdf",  file: "../KLR/Kalkulatorische%20Kosten-%C3%9Cbersicht-1.pdf" },
  kostart:  { name: "Kostenartenrechnung-Aufgaben-1-1.pdf",    file: "../KLR/Kostenartenrechnung-Aufgaben-1-1.pdf" },
  einf:     { name: "Einführungsbeispiel-1-1.pdf (BAB)",       file: "../KLR/Einf%C3%BChrungsbeispiel-1-1.pdf" },
  verfahren:{ name: "AB-Wahl des Fertigungsverfahrens-1.pdf",  file: "../KLR/AB-Wahl%20des%20Fertigungsverfahrens-1.pdf" },
  tkr:      { name: "Einführung TKR19032020.pdf",              file: "../KLR/Einf%C3%BChrung%20TKR19032020.pdf" },
  plan:     { name: "Aufgabensammlung PLANKOSTENRECHNUNG.doc", file: "../KLR/Aufgabensammlung%20zur%20PLANKOSTENRECHNUNG.doc" },
  lernplan: { name: "Lernplan-KLR-Nachschreibeklausur.pdf",    file: "../Lernplan-KLR-Nachschreibeklausur.pdf" },
  altklausur:{name: "Altklausur 2013 (Fotos-Ordner)",          file: "../FIBU/Theis%20-%20Klausur%20KLR%20-%202013%20-%20WWI12AMB/" },
  altk2004: { name: "Klausur ABWL/KLR 2004 (PDF)",             file: "../FIBU/BA_MA_Theis_ABWL_KLR_2004_Semester_3.pdf" }
};

const PLAN = [
{
  nr: 1, titel: "Grundlagen und Abgrenzungsrechnung",
  ziel: "Du verstehst, wofür die KLR überhaupt da ist, und kannst eine Ergebnistabelle selbstständig aufstellen. Das ist das mit Abstand häufigste Klausurthema.",
  tage: [
  {
    off: 0, thema: "Aufgaben und Systeme der KLR",
    kurz: "Skript Kapitel 1–2. Die 6 Aufgaben der KLR und die 4 Systeme. FIBU ↔ KLR abgrenzen.",
    theorie: `
<p><b>Warum reicht die Finanzbuchhaltung nicht aus?</b> Die FIBU ist <i>externes</i> Rechnungswesen: gesetzlich vorgeschrieben (HGB), stichtagsbezogen, adressiert an Gläubiger, Finanzamt und Anteilseigner. Sie rechnet mit <b>Aufwand und Ertrag</b> und endet im <b>Jahresüberschuss</b>. Für interne Entscheidungen ist sie ungeeignet: Sie sagt nicht, was ein einzelnes Produkt kostet, wo im Betrieb Geld verloren geht oder welchen Preis du mindestens verlangen musst.</p>
<p>Die KLR ist <i>internes</i> Rechnungswesen: freiwillig, formfrei, kurzfristig (Monat/Quartal), rechnet mit <b>Kosten und Leistungen</b> und endet im <b>Betriebsergebnis</b>. Sie erfasst nur das, was mit dem eigentlichen Betriebszweck zu tun hat – dafür aber vollständig, also auch Werte, die in der FIBU gar nicht auftauchen (z. B. der Lohn des Einzelunternehmers).</p>
<h3>Die Aufgaben der KLR</h3>
<ul>
<li><b>Kalkulation</b> der Selbstkosten je Erzeugnis (Preisfindung, Angebote)</li>
<li><b>Kurzfristige Erfolgsrechnung</b> – Betriebsergebnis, Erfolg je Produkt</li>
<li><b>Bewertung</b> von Halb- und Fertigerzeugnissen für die Bilanz (Bestandsbewertung)</li>
<li><b>Kontrolle der Wirtschaftlichkeit</b> – Soll-Ist-Vergleiche, Abweichungsanalyse</li>
<li><b>Bereitstellung von Entscheidungsgrundlagen</b> – Zusatzauftrag, Make-or-Buy, Programmplanung</li>
<li><b>Preisuntergrenzen</b> bestimmen</li>
</ul>
<h3>Die drei Stufen der KLR</h3>
<div class="formula">Kostenartenrechnung   → WELCHE Kosten sind entstanden?
Kostenstellenrechnung → WO sind sie entstanden?   (BAB)
Kostenträgerrechnung  → WOFÜR sind sie entstanden? (Kalkulation)</div>
<h3>Die Systeme</h3>
<ul>
<li><b>Vollkostenrechnung (VKR)</b> – alle Kosten werden auf die Kostenträger verteilt, auch die fixen. Basis für Kalkulation und Bestandsbewertung, aber gefährlich bei kurzfristigen Entscheidungen.</li>
<li><b>Teilkostenrechnung (TKR)</b> – nur die variablen Kosten werden dem Produkt zugerechnet, die Fixkosten als Block. Basis für alle kurzfristigen Entscheidungen (Deckungsbeitrag).</li>
<li><b>Prozesskostenrechnung</b> – verteilt Gemeinkosten verursachungsgerechter über Prozesse/Cost Driver statt über pauschale Zuschlagssätze.</li>
<li><b>Plankostenrechnung (PKR)</b> – zukunftsbezogen; vergleicht Plan- mit Ist-Kosten und zerlegt die Abweichung.</li>
</ul>
<p>Zusätzlich unterscheidet man nach dem <b>Zeitbezug</b>: Istkostenrechnung (Vergangenheit), Normalkostenrechnung (Durchschnitt mehrerer Perioden), Plankostenrechnung (Zukunft).</p>
<div class="hint"><b>Klausurtipp:</b> Die Gegenüberstellung FIBU ↔ KLR ist eine klassische Theoriefrage mit sicheren Punkten. Lerne mindestens vier Unterscheidungsmerkmale: Adressat, Rechtsgrundlage, Rechengrößen, Zeitraum, Ergebnisgröße.</div>`,
    material: [MAT.skript, MAT.glied, MAT.vl1],
    aufgaben: ["theorie_grundlagen"]
  },
  {
    off: 1, thema: "Grundbegriffe: Aufwand ↔ Kosten",
    kurz: "Die Begriffspaare sauber lernen – ohne sie verstehst du die Ergebnistabelle nicht.",
    theorie: `
<p><b>Kosten</b> = bewerteter, <i>betriebszweckbezogener</i>, <i>periodenbezogener</i> Verbrauch von Gütern und Dienstleistungen. Merke die drei Merkmale: Güterverbrauch – Leistungsbezogenheit – Bewertung.</p>
<h3>Aufwand aufteilen</h3>
<div class="formula">Gesamter Aufwand (FIBU)
├── Neutraler Aufwand   → geht NICHT in die KLR
│     ├── betriebsfremd    (Spende, Verlust aus Wertpapieren, Wohnhaus)
│     ├── periodenfremd    (Steuernachzahlung für Vorjahre)
│     └── außerordentlich  (Brandschaden, Verlust Anlagenabgang)
└── Zweckaufwand        → wird zu GRUNDKOSTEN (wertgleich in beiden)</div>
<h3>Kosten aufteilen</h3>
<div class="formula">Gesamte Kosten (KLR)
├── Grundkosten     = Zweckaufwand, gleiche Höhe wie in der FIBU
└── Kalkulatorische Kosten (Anderskosten + Zusatzkosten)
      ├── ANDERSKOSTEN – in der FIBU vorhanden, in der KLR in ANDERER HÖHE
      │     z. B. kalk. Abschreibung, kalk. Zinsen (auf FK-Teil), kalk. Wagnisse
      └── ZUSATZKOSTEN – in der FIBU GAR NICHT vorhanden
            z. B. kalk. Unternehmerlohn, kalk. EK-Zinsen, kalk. Miete (eigenes Gebäude)</div>
<p><b>Die Eselsbrücke:</b> Anderskosten = "gibt's schon, aber <i>anders</i>". Zusatzkosten = "gibt's nur <i>zusätzlich</i> in der KLR".</p>
<h3>Spiegelbildlich auf der Ertragsseite</h3>
<ul>
<li><b>Zweckertrag</b> → wird zu <b>Grundleistung</b> (Umsatzerlöse, Bestandserhöhung an Fertigerzeugnissen, aktivierte Eigenleistungen)</li>
<li><b>Neutraler Ertrag</b> → betriebsfremd (Mieterträge aus vermietetem Wohnhaus), periodenfremd (Auflösung Rückstellung), außerordentlich (Gewinn aus Anlagenverkauf)</li>
<li><b>Andersleistungen / Zusatzleistungen</b> – selten, aber es gibt sie (z. B. selbst erstellte Anlagen zu kalkulatorischen Werten)</li>
</ul>
<div class="hint"><b>Häufige Klausurfalle:</b> "Verlust aus dem Abgang von Anlagevermögen" ist <i>außerordentlich</i> → neutral. Die <i>planmäßige</i> Abschreibung derselben Anlage ist dagegen Zweckaufwand → Basis für Anderskosten. Nicht verwechseln.</div>
<p><b>Heutige Übung:</b> Schreib dir eine eigene DIN-A4-Übersicht mit beiden Schemata. Handschriftlich – das prägt sich deutlich besser ein als Lesen.</p>`,
    material: [MAT.skript, MAT.kostart],
    aufgaben: ["begriffe_zuordnung"]
  },
  {
    off: 2, thema: "Ergebnistabelle – Aufbau",
    kurz: "Nur den Aufbau verstehen: RK I, RK II (a/b/c). Schema leer aufmalen und Spaltenüberschriften auswendig lernen.",
    theorie: `
<p>Die Ergebnistabelle überführt das <b>Gesamtergebnis der GuV</b> in das <b>Betriebsergebnis der KLR</b>. Sie ist das Bindeglied zwischen beiden Rechenkreisen und in Theis-Klausuren der wahrscheinlichste Aufgabentyp.</p>
<h3>Das Grundschema</h3>
<div class="formula">┌── RK I ──┐┌──────────── RK II: Abgrenzungsrechnung ──────────────┐
│  GuV     ││ (a) Unternehmens-  (b) Kostenrechn.  (c) Betriebs- │
│ Gesamt-  ││     bezogene           Korrekturen       ergebnis- │
│ ergebnis ││     Abgrenzung                           rechnung  │
│ Aufw|Ertr││  Aufw | Ertrag    betr.Aufw|verr.Kost  Kosten|Leist│
└──────────┘└─────────────────────────────────────────────────────┘
             └──── zusammen: NEUTRALES ERGEBNIS ────┘</div>
<h3>Wohin gehört welche Zeile?</h3>
<ul>
<li><b>Zweckaufwand = Grundkosten</b> (Material, Löhne, Gehälter): RK I links, direkt in Spalte (c) als <i>Kosten</i>. Spalte (a) und (b) bleiben leer.</li>
<li><b>Neutraler Aufwand/Ertrag</b>: RK I und Spalte (a). Kommt in (c) <i>nicht</i> vor.</li>
<li><b>Anderskosten</b> (z. B. Abschreibungen): RK I links mit dem <i>bilanziellen</i> Wert; dieser Wert nochmal in (b) unter "betriebliche Aufwendungen"; der <i>kalkulatorische</i> Wert in (b) unter "verrechnete Kosten" <b>und</b> in (c) als Kosten.</li>
<li><b>Zusatzkosten</b> (kalk. Unternehmerlohn): in RK I gar nicht! Nur in (b) rechts als verrechnete Kosten und in (c) als Kosten.</li>
</ul>
<h3>Die vier Ergebnisse</h3>
<div class="formula">Gesamtergebnis (RK I)      = Erträge − Aufwendungen
Abgrenzungsergebnis (a)    = neutrale Erträge − neutrale Aufwendungen
Kostenrechn. Korrekturen(b)= verrechnete Kosten − betriebliche Aufwendungen
Neutrales Ergebnis         = Ergebnis (a) + Ergebnis (b)
Betriebsergebnis (c)       = Leistungen − Kosten</div>
<div class="hint"><b>Merke die Vorzeichenlogik in Spalte (b):</b> Sind die kalkulatorischen Kosten <i>höher</i> als der bilanzielle Aufwand, wird das Betriebsergebnis stärker belastet als die GuV. Damit die Abstimmung aufgeht, muss das neutrale Ergebnis um genau diesen Betrag <i>steigen</i>. Deshalb: verrechnete Kosten <b>minus</b> betriebliche Aufwendungen.</div>
<p><b>Heutige Aufgabe:</b> Male dir das Schema einmal leer auf ein Blatt Papier und lerne die Spaltenüberschriften auswendig. Erst dann morgen rechnen.</p>`,
    material: [MAT.vl7, MAT.ergtab, MAT.skript],
    aufgaben: ["ergebnistabelle_zuordnung"]
  },
  {
    off: 3, thema: "Ergebnistabelle – erste Übung",
    kurz: "Aufg. 453 komplett selbst rechnen (Vorlage abdecken!), dann mit der Lösung vergleichen. Jede Abweichung notieren.",
    prio: true,
    theorie: `
<p>Heute wird gerechnet, nicht gelesen. Vorgehen bei jeder Ergebnistabellen-Aufgabe:</p>
<ol>
<li><b>Alle Zeilen klassifizieren</b>, bevor du eine einzige Zahl schreibst. Geh die Positionsliste durch und schreib an den Rand: G (Grundkosten), N (neutral), A (Anderskosten), Z (Zusatzkosten).</li>
<li><b>RK I ausfüllen</b> und Gesamtergebnis bilden. Das ist deine Kontrollzahl.</li>
<li><b>Spalte (a)</b> mit den neutralen Positionen füllen.</li>
<li><b>Spalte (b)</b>: links der bilanzielle Betrag, rechts der kalkulatorische.</li>
<li><b>Spalte (c)</b>: Grundkosten + kalkulatorische Kosten gegen Grundleistungen.</li>
<li><b>Abstimmen.</b> Geht die Probe nicht auf, hast du eine Zeile falsch zugeordnet – rechne nicht weiter, sondern such den Fehler.</li>
</ol>
<div class="formula">PROBE: Gesamtergebnis RK I = neutrales Ergebnis + Betriebsergebnis</div>
<div class="hint">Deck die Musterlösung wirklich ab. Der Lerneffekt entsteht beim Selbstrechnen, nicht beim Nachvollziehen. Wenn du feststeckst: nur den <i>nächsten</i> Schritt in der Lösung ansehen, nicht die ganze Tabelle.</div>`,
    material: [MAT.vl7, MAT.skript],
    aufgaben: ["ergebnistabelle"]
  },
  {
    off: 4, thema: "Abstimmung und Kennzahlen",
    kurz: "Abstimmung als Beweis. Wirtschaftlichkeit und EK-Rentabilität berechnen und interpretieren.",
    theorie: `
<p>Die Abstimmung ist nicht Beiwerk, sondern der <b>Beweis</b>, dass deine Tabelle stimmt. In der Klausur gibt es dafür meist eigene Punkte – schreib sie immer hin, auch wenn nicht ausdrücklich danach gefragt wird.</p>
<div class="formula">Gesamtergebnis RK I = neutrales Ergebnis + Betriebsergebnis</div>
<h3>Wirtschaftlichkeit</h3>
<div class="formula">W′ = Leistungen ÷ Kosten</div>
<ul>
<li><b>W′ &gt; 1</b> → die Leistungen übersteigen die Kosten, der Betriebsprozess arbeitet wirtschaftlich. Es entsteht ein positives Betriebsergebnis.</li>
<li><b>W′ = 1</b> → Kostendeckung, kein Betriebsgewinn.</li>
<li><b>W′ &lt; 1</b> → unwirtschaftlich, Betriebsverlust.</li>
</ul>
<p>Die Kennzahl ist dimensionslos und erlaubt Vergleiche zwischen Perioden oder Betrieben. Ein Wert von 1,08 heißt: Je eingesetztem Euro Kosten werden 1,08 € Leistung erzeugt.</p>
<h3>Eigenkapitalrentabilität</h3>
<div class="formula">EK-Rentabilität = Jahresüberschuss · 100 ÷ Ø Eigenkapital
Ø Eigenkapital = (EK Anfang + EK Ende) ÷ 2</div>
<p>Sie misst die Verzinsung des eingesetzten Eigenkapitals. Vergleichsmaßstab ist der <b>Kapitalmarktzins zuzüglich einer Risikoprämie</b>: Liegt die EK-Rentabilität darunter, hätte sich der Eigentümer das Geld besser verzinst angelegt – genau das ist die Begründung für die kalkulatorischen Zinsen.</p>
<p>Weitere Kennzahlen, die auftauchen können:</p>
<div class="formula">Gesamtkapitalrentabilität = (JÜ + Fremdkapitalzinsen) · 100 ÷ Ø Gesamtkapital
Umsatzrentabilität        = JÜ · 100 ÷ Umsatzerlöse
Produktivität             = Ausbringungsmenge ÷ Faktoreinsatzmenge (mengenmäßig!)</div>
<div class="hint"><b>Abgrenzung Produktivität ↔ Wirtschaftlichkeit:</b> Produktivität ist ein <i>Mengen</i>verhältnis (Stück je Stunde), Wirtschaftlichkeit ein <i>Wert</i>verhältnis (€ je €). Das wird gern verwechselt.</div>`,
    material: [MAT.skript, MAT.vl7],
    aufgaben: ["kennzahlen"]
  },
  {
    off: 5, thema: "Übung Ergebnistabelle II (unter Zeitdruck)",
    kurz: "Ergebnistabelle-Wiederholung.docx bzw. Aufg. 623 rechnen – max. 45 Minuten, Stoppuhr läuft.",
    prio: true,
    theorie: `
<p>Heute geht es um <b>Tempo</b>. Stell den Klausur-Timer auf 45 Minuten und rechne die Aufgabe ohne Unterbrechung durch. Kein Nachschlagen, kein Handy.</p>
<h3>Zeitfresser, die du vermeiden solltest</h3>
<ul>
<li><b>Zu spätes Klassifizieren.</b> Erst alle Positionen einordnen, dann rechnen – Hin- und Herspringen kostet die meiste Zeit.</li>
<li><b>Zu saubere Tabelle.</b> In der Klausur zählt der Inhalt, nicht das Lineal. Zeichne zügig.</li>
<li><b>Rechnen ohne Zwischensummen.</b> Bilde Spaltensummen sofort, nicht erst am Ende.</li>
</ul>
<h3>Nach der Übung: ehrlich auswerten</h3>
<p>Notiere jeden Fehler im <b>Fehlerjournal</b> dieser App und kategorisiere ihn: Zuordnungsfehler, Rechenfehler, Flüchtigkeitsfehler oder Verständnislücke. Nur die letzte Kategorie erfordert erneutes Lernen – die anderen drei löst man durch Wiederholung und Sorgfalt.</p>
<div class="hint">Wenn du die 45 Minuten deutlich reißt: Das ist normal beim ersten Mal. Wiederhole dieselbe Aufgabe am Puffertag und miss erneut.</div>`,
    material: [MAT.ergtab, MAT.vl7],
    aufgaben: ["ergebnistabelle"]
  },
  {
    off: 6, thema: "Puffer", puffer: true,
    kurz: "Offene Punkte aus Woche 1 nacharbeiten. Falls alles sitzt: frei nehmen.",
    theorie: `
<p><b>Puffertag.</b> Kein neuer Stoff. Nutze ihn für genau eine dieser drei Optionen:</p>
<ul>
<li><b>Nacharbeiten</b>, was in Woche 1 offen geblieben ist – schau ins Fehlerjournal.</li>
<li><b>Wiederholen</b>: Ergebnistabelle noch einmal von Null, dann liegt der Ablauf sicher.</li>
<li><b>Pause.</b> Wenn Woche 1 sitzt, ist Erholung die produktivere Wahl. Der Plan hat vier solcher Tage – geplante Pausen sind Teil des Lernens, keine Faulheit.</li>
</ul>
<h3>Selbsttest Woche 1</h3>
<p>Kannst du diese fünf Fragen ohne Unterlagen beantworten?</p>
<ol>
<li>Nenne vier Unterschiede zwischen FIBU und KLR.</li>
<li>Was ist der Unterschied zwischen Anderskosten und Zusatzkosten? Je ein Beispiel.</li>
<li>Wie lauten die drei Teile von RK II?</li>
<li>Wie lautet die Abstimmungsgleichung?</li>
<li>Was bedeutet W′ = 0,94?</li>
</ol>
<p>Wenn du bei mehr als einer Frage zögerst, arbeite den entsprechenden Tag heute nochmal durch.</p>`,
    material: [MAT.glied],
    aufgaben: ["ergebnistabelle", "begriffe_zuordnung"]
  }]
},
{
  nr: 2, titel: "Kalkulatorische Kosten, Kostenverläufe, BAB",
  ziel: "Du kannst kalkulatorische Kosten berechnen und einen mehrstufigen Betriebsabrechnungsbogen ausfüllen.",
  tage: [
  {
    off: 7, thema: "Kalkulatorische Abschreibungen und Zinsen",
    kurz: "Wiederbeschaffungswert ÷ betriebsgewöhnliche Nutzungsdauer. Betriebsnotwendiges Kapital ermitteln.",
    prio: true,
    theorie: `
<h3>Kalkulatorische Abschreibung</h3>
<div class="formula">kalk. AfA p.a. = geschätzter Wiederbeschaffungswert ÷ betriebsgewöhnliche Nutzungsdauer</div>
<p>Der Unterschied zur FIBU liegt in <b>beiden</b> Größen:</p>
<table class="dt"><tr><th></th><th>FIBU (bilanziell)</th><th>KLR (kalkulatorisch)</th></tr>
<tr><td>Basis</td><td>Anschaffungskosten</td><td>Wiederbeschaffungswert</td></tr>
<tr><td>Dauer</td><td>steuerliche ND (AfA-Tabelle)</td><td>betriebsgewöhnliche ND</td></tr>
<tr><td>Ende</td><td>Abschreibung endet bei 0 €</td><td>läuft weiter, solange die Anlage genutzt wird</td></tr>
<tr><td>Ziel</td><td>nominelle Kapitalerhaltung</td><td>substanzielle Kapitalerhaltung</td></tr></table>
<p><b>Nominelle Kapitalerhaltung</b> heißt: Es wird der in Euro <i>gezahlte</i> Betrag zurückverdient. Bei steigenden Preisen reicht das nicht, um die Anlage zu ersetzen. <b>Substanzielle Kapitalerhaltung</b> heißt: Es wird so viel verdient, dass die Maschine am Ende der Nutzungsdauer <i>tatsächlich ersetzt</i> werden kann. Deshalb der Wiederbeschaffungswert.</p>
<h3>Kalkulatorische Zinsen</h3>
<div class="formula">kalk. Zinsen = betriebsnotwendiges Kapital × kalk. Zinssatz</div>
<p>Angesetzt wird das Kapital, das im Betrieb <i>gebunden</i> ist – unabhängig davon, ob es Eigen- oder Fremdkapital ist. Der EK-Anteil ist Zusatzkosten (in der FIBU kein Aufwand), der FK-Anteil Anderskosten.</p>
<div class="formula">  betriebsnotwendiges Anlagevermögen
+ betriebsnotwendiges Umlaufvermögen
= betriebsnotwendiges Vermögen
− Abzugskapital
= BETRIEBSNOTWENDIGES KAPITAL</div>
<p><b>Nicht betriebsnotwendig</b> und daher herauszurechnen: das vermietete Wohnhaus, das Wertpapierdepot, ungenutzte Grundstücke, stillgelegte Anlagen.</p>
<p><b>Abzugskapital</b> = zinslos überlassenes Fremdkapital. Typisch: Lieferantenkredite (Verbindlichkeiten aus LuL), erhaltene Anzahlungen, Rückstellungen. Es wird abgezogen, weil dafür ja keine Zinsen zu verdienen sind.</p>
<div class="hint"><b>Bewertung des AV:</b> Abnutzbares Anlagevermögen wird häufig mit dem <i>halben</i> Wiederbeschaffungswert angesetzt (Durchschnittswertmethode – über die Nutzungsdauer ist im Mittel die Hälfte gebunden). Nicht abnutzbares AV (Grundstücke) mit dem vollen Wert. Achte auf die Angabe in der Aufgabe.</div>`,
    material: [MAT.kalkkost, MAT.skript],
    aufgaben: ["kalk_abschreibung", "kalk_zinsen"]
  },
  {
    off: 8, thema: "Kalk. Unternehmerlohn, Wagnisse, Miete",
    kurz: "Restliche kalkulatorische Kostenarten. Zu jeder: Anderskosten oder Zusatzkosten? Warum ansetzen?",
    theorie: `
<h3>Kalkulatorischer Unternehmerlohn – Zusatzkosten</h3>
<p>Bei Einzelunternehmen und Personengesellschaften erhält der Inhaber <b>kein Gehalt</b>; sein Einkommen ist Gewinnverwendung, kein Aufwand. Für die Kalkulation wäre das eine Lücke: Sein Arbeitseinsatz ist eine echte Leistung und muss im Preis enthalten sein. Angesetzt wird das <b>Gehalt eines vergleichbaren angestellten Geschäftsführers</b>. Bei einer GmbH entfällt der Ansatz – dort ist das Geschäftsführergehalt bereits Aufwand.</p>
<h3>Kalkulatorische Miete – Zusatzkosten</h3>
<p>Nutzt der Unternehmer <b>eigene Privaträume</b> betrieblich, entsteht kein Mietaufwand. Angesetzt wird die ortsübliche Vergleichsmiete. Begründung: Vergleichbarkeit mit Betrieben, die anmieten müssen.</p>
<h3>Kalkulatorische Wagnisse – Anderskosten</h3>
<p>Zu unterscheiden:</p>
<ul>
<li><b>Allgemeines Unternehmerwagnis</b> (Konjunktur, technischer Wandel, Gesamtinsolvenz) → <b>nicht</b> ansetzbar, wird durch den Gewinn abgegolten.</li>
<li><b>Einzelwagnisse</b> → ansetzbar, weil kalkulierbar: Beständewagnis (Schwund, Verderb), Anlagenwagnis (Bruch, Ausschuss), Fertigungswagnis (Nacharbeit), Gewährleistungswagnis, Vertriebswagnis (Forderungsausfall), Entwicklungswagnis.</li>
</ul>
<div class="formula">Wagniszuschlagssatz = Ø Ist-Verluste vergangener Jahre · 100 ÷ Bezugsgröße
kalk. Wagniskosten  = Bezugsgröße der Periode × Wagniszuschlagssatz</div>
<p>Der Sinn: Statt in einem Jahr einen hohen Ausfall zu buchen und in anderen gar keinen, wird der Durchschnitt gleichmäßig auf alle Perioden verteilt – die Kalkulation wird stabil.</p>
<h3>Übersicht zum Auswendiglernen</h3>
<table class="dt"><tr><th>Kostenart</th><th>Typ</th><th>Warum?</th></tr>
<tr><td>Kalk. Abschreibung</td><td>Anders</td><td>substanzielle Kapitalerhaltung</td></tr>
<tr><td>Kalk. Zinsen (FK-Anteil)</td><td>Anders</td><td>tatsächliche Kapitalbindung statt Buchzins</td></tr>
<tr><td>Kalk. Zinsen (EK-Anteil)</td><td>Zusatz</td><td>Opportunität: entgangene Anlagezinsen</td></tr>
<tr><td>Kalk. Unternehmerlohn</td><td>Zusatz</td><td>Arbeitsleistung des Inhabers</td></tr>
<tr><td>Kalk. Miete</td><td>Zusatz</td><td>Nutzung privater Räume</td></tr>
<tr><td>Kalk. Wagnisse</td><td>Anders</td><td>Verstetigung von Einzelrisiken</td></tr></table>
<p><b>Danach:</b> Verorte alle kalkulatorischen Kosten noch einmal in der Ergebnistabelle, Spalte „kostenrechnerische Korrekturen". Zusatzkosten stehen dort <i>nur</i> auf der rechten Seite – links steht nichts, weil es in der FIBU keinen Gegenposten gibt.</p>`,
    material: [MAT.kalkkost, MAT.skript],
    aufgaben: ["kalk_wagnis", "begriffe_zuordnung"]
  },
  {
    off: 9, thema: "Kostenverläufe und Kostenfunktion",
    kurz: "Fixe / variable / sprungfixe / Mischkosten. Kostenauflösung mit dem Zwei-Punkt-Verfahren.",
    theorie: `
<h3>Kostenverläufe</h3>
<ul>
<li><b>Fixe Kosten (K<sub>f</sub>)</b> – bleiben bei Beschäftigungsänderung <i>insgesamt</i> gleich (Miete, Gehälter, Abschreibung nach Zeit). Die <b>Stückfixkosten sinken</b> mit steigender Menge → <b>Fixkostendegression</b>.</li>
<li><b>Sprungfixe Kosten</b> – bleiben innerhalb eines Intervalls konstant und springen dann (zweite Schicht, weitere Maschine).</li>
<li><b>Variable Kosten (K<sub>v</sub>)</b> – ändern sich mit der Beschäftigung. Bei <i>proportionalem</i> Verlauf sind die variablen Stückkosten k<sub>v</sub> konstant. Daneben: degressiv (Rabattstaffeln), progressiv (Überstundenzuschläge), regressiv (Heizkosten bei voller Halle).</li>
<li><b>Mischkosten</b> – enthalten beide Bestandteile (Stromrechnung: Grundgebühr + Arbeitspreis). Sie müssen <b>aufgelöst</b> werden.</li>
</ul>
<h3>Kostenauflösung – Zwei-Punkt-Verfahren (mathematisch)</h3>
<div class="formula">kv = (K₂ − K₁) ÷ (x₂ − x₁)      [variable Stückkosten]
Kf = K₁ − kv · x₁               [Fixkosten, Probe mit Punkt 2!]
K(x) = Kf + kv · x              [Gesamtkostenfunktion]
k(x) = K(x) ÷ x = Kf/x + kv     [Stückkostenfunktion]</div>
<p>Weitere Verfahren, die man kennen sollte: das <b>buchtechnische</b> Verfahren (Zerlegung anhand von Erfahrungswerten je Kostenart), das <b>grafische</b> Verfahren (Streupunktdiagramm mit Ausgleichsgerade) und die <b>Regressionsrechnung</b> (Methode der kleinsten Quadrate – genauer, weil alle Punkte einfließen).</p>
<div class="hint"><b>Kontrolle:</b> Setze deinen K<sub>f</sub>-Wert in den <i>zweiten</i> Punkt ein. Kommt K₂ heraus, stimmt die Auflösung. Diese Probe kostet zehn Sekunden und rettet regelmäßig Punkte.</div>
<h3>Stückkosten im Blick behalten</h3>
<div class="formula">k  = Gesamtkosten ÷ Menge        (Stückkosten)
kf = Fixkosten ÷ Menge          (Stückfixkosten – sinken!)
kv = variable Kosten ÷ Menge    (konstant bei proportionalem Verlauf)</div>`,
    material: [MAT.kostart, MAT.skript],
    aufgaben: ["kostenaufloesung"]
  },
  {
    off: 10, thema: "Break-Even und Gewinnmaximum",
    kurz: "Break-Even-Menge, nichtlineares Gewinnmaximum (G′ = 0), kritische Menge bei der Verfahrenswahl.",
    prio: true,
    theorie: `
<h3>Break-Even-Analyse (linearer Fall)</h3>
<div class="formula">Gewinnschwelle:  x_BE = Kf ÷ (p − kv) = Kf ÷ db
Zielgewinn G:    x    = (Kf + G) ÷ (p − kv)
Umsatz im BE:    U_BE = x_BE · p
Sicherheitskoeffizient = (x_ist − x_BE) · 100 ÷ x_ist  [in %]</div>
<p>Interpretation: Die Break-Even-Menge ist erreicht, wenn die Summe der Deckungsbeiträge genau die Fixkosten deckt. Ab dem nächsten Stück ist jeder Deckungsbeitrag Gewinn.</p>
<h3>Wie verändert sich der Break-Even?</h3>
<ul>
<li>Preis <b>sinkt</b> → db sinkt → Break-Even <b>steigt</b> (man muss mehr verkaufen)</li>
<li>Variable Stückkosten <b>steigen</b> → db sinkt → Break-Even <b>steigt</b></li>
<li>Fixkosten <b>steigen</b> → Break-Even <b>steigt</b> proportional</li>
<li>Fixkosten <b>sinken</b> (Outsourcing) → Break-Even sinkt, das Unternehmen wird krisenfester</li>
</ul>
<h3>Gewinnmaximum im nichtlinearen Fall</h3>
<p>Wenn Preis-Absatz-Funktion und/oder Kostenfunktion nicht linear sind:</p>
<div class="formula">1. Erlösfunktion:   E(x) = p(x) · x
2. Gewinnfunktion:  G(x) = E(x) − K(x)
3. Ableiten:        G′(x) = E′(x) − K′(x)
4. Nullsetzen:      G′(x) = 0  →  x_opt        (Grenzerlös = Grenzkosten!)
5. Preis einsetzen: p_opt = p(x_opt)
6. Gewinn:          G(x_opt)</div>
<p>Die ökonomische Aussage dahinter: Das Gewinnmaximum liegt dort, wo der <b>Grenzerlös den Grenzkosten entspricht</b> (Cournot-Punkt). Prüfe bei Bedarf mit G″(x) &lt; 0, dass es ein Maximum und kein Minimum ist.</p>
<h3>Wahl des Fertigungsverfahrens – kritische Menge</h3>
<div class="formula">K₁(x) = K₂(x)
Kf₁ + kv₁·x = Kf₂ + kv₂·x
x_krit = (Kf₂ − Kf₁) ÷ (kv₁ − kv₂)</div>
<p><b>Interpretation:</b> Unterhalb der kritischen Menge ist das Verfahren mit den <i>niedrigeren Fixkosten</i> günstiger (Handarbeit, gemietete Maschine). Oberhalb gewinnt das Verfahren mit den <i>niedrigeren variablen Kosten</i> (Automat, hohe Fixkosten). Diese Aussage gehört in jede Antwort – die reine Zahl bringt selten die volle Punktzahl.</p>`,
    material: [MAT.verfahren, MAT.vl7, MAT.skript],
    aufgaben: ["breakeven", "verfahrenswahl", "gewinnmaximum"]
  },
  {
    off: 11, thema: "BAB – Grundaufbau",
    kurz: "Gemeinkosten über Verteilungsschlüssel auf Kostenstellen verteilen, Zuschlagssätze bilden.",
    prio: true,
    theorie: `
<h3>Warum überhaupt ein BAB?</h3>
<p><b>Einzelkosten</b> lassen sich einem Kostenträger direkt zurechnen (Fertigungsmaterial, Fertigungslöhne, Sondereinzelkosten). <b>Gemeinkosten</b> nicht – Miete, Hilfslöhne, Energie fallen für den ganzen Betrieb an. Der Betriebsabrechnungsbogen löst dieses Problem in zwei Schritten: Er verteilt die Gemeinkosten zunächst auf die <b>Kostenstellen</b> (wo sind sie entstanden?) und bildet dort <b>Zuschlagssätze</b>, mit denen sie anschließend auf die <b>Kostenträger</b> weitergerechnet werden.</p>
<h3>Der Ablauf</h3>
<ol>
<li><b>Zeile für Zeile verteilen:</b> Jede Gemeinkostenart wird mit einem sachgerechten Verteilungsschlüssel auf die Kostenstellen aufgeteilt (Miete nach m², Energie nach kWh, Gehälter nach Mitarbeiterzahl).</li>
<li><b>Spaltensummen</b> bilden → Gemeinkosten je Kostenstelle.</li>
<li><b>Zuschlagssätze</b> berechnen.</li>
</ol>
<h3>Die vier Hauptkostenstellen und ihre Zuschlagssätze</h3>
<div class="formula">MGKZ  = Materialgemeinkosten   · 100 ÷ Fertigungsmaterial
FGKZ  = Fertigungsgemeinkosten · 100 ÷ Fertigungslöhne
VwGKZ = Verwaltungsgemeinkosten· 100 ÷ Herstellkosten des Umsatzes
VtGKZ = Vertriebsgemeinkosten  · 100 ÷ Herstellkosten des Umsatzes</div>
<div class="hint"><b>Die häufigste Fehlerquelle der ganzen Klausur:</b> Verwaltung und Vertrieb beziehen sich auf die <b>Herstellkosten des UMSATZES</b>, nicht auf die der Erzeugung. Wer hier die falsche Basis nimmt, verliert die Folgepunkte in der ganzen Aufgabe.</div>
<h3>Herstellkosten der Erzeugung ↔ des Umsatzes</h3>
<div class="formula">  Fertigungsmaterial + Materialgemeinkosten
+ Fertigungslöhne   + Fertigungsgemeinkosten  (+ SEK Fertigung)
= HERSTELLKOSTEN DER ERZEUGUNG
− Bestandsmehrung  /  + Bestandsminderung  (Fertig- u. Halberzeugnisse)
= HERSTELLKOSTEN DES UMSATZES</div>
<p>Die Logik: Produziert wurde mehr, als verkauft wurde (Bestandsmehrung) → die Kosten der auf Lager gegangenen Stücke gehören nicht in den Umsatz dieser Periode, also abziehen. Bei Bestandsminderung wurde aus dem Lager verkauft → hinzurechnen.</p>`,
    material: [MAT.einf, MAT.vl7],
    aufgaben: ["bab_zuschlagssaetze", "hk_umsatz"]
  },
  {
    off: 12, thema: "Mehrstufiger BAB",
    kurz: "Umlage der Hilfs- auf die Hauptkostenstellen, dann Zuschlagssätze. Maschinenstundensatz.",
    prio: true,
    theorie: `
<h3>Kostenstellenarten</h3>
<ul>
<li><b>Hauptkostenstellen</b> – arbeiten unmittelbar am Kostenträger: Material, Fertigung, Verwaltung, Vertrieb.</li>
<li><b>Hilfs-/Nebenkostenstellen</b> – erbringen Leistungen für andere Kostenstellen: Reparaturwerkstatt, Fuhrpark, Energieerzeugung, Werkskantine. Ihre Kosten werden <b>umgelegt</b>.</li>
</ul>
<h3>Innerbetriebliche Leistungsverrechnung</h3>
<p>Verfahren, die du kennen solltest:</p>
<ul>
<li><b>Anbauverfahren (Blockumlage)</b> – Hilfskostenstellen liefern nur an Hauptkostenstellen, gegenseitige Leistungen bleiben unberücksichtigt. Einfach, ungenau.</li>
<li><b>Stufenleiterverfahren (Treppenverfahren)</b> – Umlage in einer festen Reihenfolge; jede Hilfsstelle gibt an alle <i>nachfolgenden</i> Stellen ab. Das ist der Standardfall im BAB.</li>
<li><b>Gleichungsverfahren (mathematisches Verfahren)</b> – berücksichtigt den gegenseitigen Leistungsaustausch vollständig über ein Gleichungssystem. Genau, aber aufwendig.</li>
</ul>
<h3>Ablauf im mehrstufigen BAB</h3>
<div class="formula">1. Primäre Gemeinkosten auf ALLE Stellen verteilen (auch Hilfsstellen)
2. Zwischensumme je Stelle
3. Hilfskostenstellen der Reihe nach umlegen (Schlüssel beachten)
4. Endsumme je Hauptkostenstelle
5. Zuschlagssätze berechnen</div>
<h3>Maschinenstundensatz</h3>
<div class="formula">MSS = maschinenabhängige Gemeinkosten ÷ Maschinenlaufstunden</div>
<p>Sinnvoll bei kapitalintensiver Fertigung, wo die Fertigungslöhne als Bezugsgröße versagen: Ein hochautomatisierter Arbeitsplatz verursacht hohe Gemeinkosten bei minimalem Lohn – ein prozentualer Zuschlag auf die Löhne würde ihn systematisch zu billig kalkulieren. Maschinenabhängig sind kalk. Abschreibung, kalk. Zinsen der Maschine, Energie, Instandhaltung, Raumkosten. Die <b>restlichen</b> Fertigungsgemeinkosten werden weiterhin prozentual auf die Restfertigungslöhne verrechnet.</p>
<div class="formula">Fertigungskosten je Auftrag = Fertigungslohn + Rest-FGK-Zuschlag
                            + Maschinenstundensatz · Laufzeit</div>`,
    material: [MAT.vl7, MAT.einf],
    aufgaben: ["bab_mehrstufig", "maschinenstundensatz"]
  },
  {
    off: 13, thema: "Puffer", puffer: true,
    kurz: "Nacharbeiten. Der BAB braucht erfahrungsgemäß eine zweite Runde – plane ihn hier ruhig nochmal ein.",
    theorie: `
<p><b>Puffertag.</b> Empfehlung des Lernplans: Rechne den mehrstufigen BAB heute ein zweites Mal. Er ist rechnerisch der aufwendigste Aufgabentyp und wird beim zweiten Durchgang deutlich schneller.</p>
<h3>Selbsttest Woche 2</h3>
<ol>
<li>Warum wird kalkulatorisch vom Wiederbeschaffungswert abgeschrieben?</li>
<li>Wie berechnest du das betriebsnotwendige Kapital? Was gehört zum Abzugskapital?</li>
<li>Löse auf: K(2.000) = 46.000 €, K(3.000) = 58.000 €. Wie lautet K(x)?</li>
<li>Auf welche Basis beziehen sich VwGKZ und VtGKZ?</li>
<li>Wann ist ein Maschinenstundensatz sinnvoller als ein prozentualer FGK-Zuschlag?</li>
</ol>
<p class="empty">Lösung zu 3: kv = 12.000/1.000 = 12 €/St.; Kf = 46.000 − 12·2.000 = 22.000 €; K(x) = 22.000 + 12x.</p>`,
    material: [MAT.einf, MAT.kalkkost],
    aufgaben: ["bab_mehrstufig", "kalk_zinsen", "kostenaufloesung"]
  }]
},
{
  nr: 3, titel: "Kalkulation und Teilkostenrechnung",
  ziel: "Du beherrschst das Kalkulationsschema in alle Richtungen und steigst in die Deckungsbeitragsrechnung ein.",
  tage: [
  {
    off: 14, thema: "Zuschlagskalkulation (Vorwärts)",
    kurz: "Das Kalkulationsschema auswendig lernen. Hundertsatz vs. im Hundert.",
    prio: true,
    theorie: `
<h3>Das Kalkulationsschema – auswendig!</h3>
<div class="formula">      Fertigungsmaterial (FM)
  +   Materialgemeinkosten (MGKZ % von FM)
  = MATERIALKOSTEN
      Fertigungslöhne (FL)
  +   Fertigungsgemeinkosten (FGKZ % von FL)
  +   Sondereinzelkosten der Fertigung
  = FERTIGUNGSKOSTEN
  = HERSTELLKOSTEN (Material- + Fertigungskosten)
  +   Verwaltungsgemeinkosten (VwGKZ % der HK)
  +   Vertriebsgemeinkosten  (VtGKZ % der HK)
  +   Sondereinzelkosten des Vertriebs
  = SELBSTKOSTEN
  +   Gewinnzuschlag            (% VON den Selbstkosten – Hundertsatz)
  = BARVERKAUFSPREIS
  +   Kundenskonto              (% IM Zielverkaufspreis – im Hundert)
  +   Vertreterprovision        (% IM Zielverkaufspreis – im Hundert)
  = ZIELVERKAUFSPREIS
  +   Kundenrabatt              (% IM Listenverkaufspreis – im Hundert)
  = LISTENVERKAUFSPREIS (netto)</div>
<h3>Hundertsatz oder „im Hundert"? Die entscheidende Unterscheidung</h3>
<p><b>Gewinn = Hundertsatz.</b> Der Gewinn wird <i>auf</i> die Selbstkosten aufgeschlagen. Die Selbstkosten sind 100 %.</p>
<div class="formula">Barverkaufspreis = Selbstkosten · (100 + Gewinn%) ÷ 100</div>
<p><b>Skonto, Provision, Rabatt = im Hundert.</b> Diese Abzüge sind bereits <i>im</i> Endpreis enthalten – der Kunde zieht sie ab. Der Zielverkaufspreis ist also 100 %, und der Barverkaufspreis entspricht (100 − Skonto% − Provision%).</p>
<div class="formula">Zielverkaufspreis  = Barverkaufspreis · 100 ÷ (100 − Skonto% − Provision%)
Listenverkaufspreis= Zielverkaufspreis · 100 ÷ (100 − Rabatt%)</div>
<div class="hint"><b>Kontrollrechnung:</b> Rechne vom Listenpreis rückwärts: Listenpreis − Rabatt% davon = Zielpreis; Zielpreis − Skonto% davon = Barpreis. Kommst du auf deinen Barverkaufspreis, hast du richtig gerechnet. Wer stattdessen „Barpreis + 3 % Skonto" rechnet, liegt systematisch zu niedrig – das ist der Klassiker unter den Kalkulationsfehlern.</div>`,
    material: [MAT.vl7, MAT.skript],
    aufgaben: ["kalkulation_vorwaerts"]
  },
  {
    off: 15, thema: "Nach-, Rückwärts-, Differenzkalkulation",
    kurz: "Die drei Varianten rechnen: Ist-Zuschlagssätze, vom Marktpreis rückwärts, verbleibender Gewinn.",
    theorie: `
<p>Alle drei Varianten benutzen <b>dasselbe Schema</b> – nur die Unbekannte wandert an eine andere Stelle. Wer das Schema sicher kann, kann alle drei.</p>
<h3>1. Nachkalkulation (Ist-Kalkulation)</h3>
<p>Nach Auftragsabschluss: Mit den <i>tatsächlichen</i> Ist-Zuschlagssätzen (aus dem BAB der Periode) nachrechnen und mit der Vorkalkulation vergleichen. Ergebnis: Über- oder Unterdeckung, also die Antwort auf „Hat sich der Auftrag gelohnt?".</p>
<h3>2. Rückwärtskalkulation</h3>
<p><b>Gegeben:</b> der am Markt durchsetzbare Listenverkaufspreis. <b>Gesucht:</b> Wie viel darf das Fertigungsmaterial höchstens kosten? Vorgehen: Schema von unten nach oben abarbeiten.</p>
<div class="formula">Listenverkaufspreis
− Rabatt (% VOM Listenpreis)      = Zielverkaufspreis
− Skonto/Provision (% VOM Ziel-VP)= Barverkaufspreis
− Gewinn (im Hundert! : (100+g)·100) = Selbstkosten
− VwGK − VtGK                     = Herstellkosten
− Fertigungskosten                = Materialkosten
Materialkosten · 100 ÷ (100 + MGKZ) = zulässiges Fertigungsmaterial</div>
<div class="hint"><b>Achtung, jetzt dreht sich die Logik um:</b> Auf dem Rückweg ist der <i>Gewinn</i> im Barverkaufspreis enthalten (also i.H.-Rechnung), während Rabatt und Skonto vom jeweils höheren Preis abgezogen werden (also Hundertsatz-Rechnung). Genau umgekehrt zur Vorwärtskalkulation.</div>
<h3>3. Differenzkalkulation</h3>
<p><b>Gegeben:</b> Verkaufspreis <i>und</i> Kosten. <b>Gesucht:</b> Welcher Gewinn bleibt übrig? Man rechnet von oben bis zu den Selbstkosten und von unten bis zum Barverkaufspreis; die Differenz ist der Gewinn.</p>
<div class="formula">Gewinn      = Barverkaufspreis − Selbstkosten
Gewinnsatz  = Gewinn · 100 ÷ Selbstkosten</div>
<p>Typische Fragestellung: „Der Konkurrent bietet zu 890 € an. Können wir mitgehen und welche Gewinnmarge bleibt?"</p>`,
    material: [MAT.vl7, MAT.skript],
    aufgaben: ["kalkulation_rueckwaerts", "kalkulation_differenz"]
  },
  {
    off: 16, thema: "Äquivalenzziffern + Grenzen der Vollkostenrechnung",
    kurz: "Äquivalenzziffernkalkulation bei Sortenfertigung. Danach die Grenzen der VKR als Theoriefrage.",
    theorie: `
<h3>Welches Kalkulationsverfahren wann?</h3>
<table class="dt"><tr><th>Fertigungstyp</th><th>Verfahren</th></tr>
<tr><td>Massenfertigung, ein Produkt</td><td>Divisionskalkulation</td></tr>
<tr><td>Massenfertigung mit Lagerbestand</td><td>mehrstufige Divisionskalkulation</td></tr>
<tr><td>Sortenfertigung (ähnliche Produkte)</td><td><b>Äquivalenzziffernkalkulation</b></td></tr>
<tr><td>Serien-/Einzelfertigung</td><td>Zuschlagskalkulation</td></tr>
<tr><td>Kuppelproduktion</td><td>Restwert- / Verteilungsmethode</td></tr></table>
<h3>Äquivalenzziffernkalkulation</h3>
<p>Idee: Bei Sortenfertigung (gleiches Grundprodukt in Varianten – Papier in verschiedenen Stärken, Bier in verschiedenen Sorten) stehen die Kosten der Sorten in einem <i>festen Verhältnis</i>. Dieses Verhältnis wird als Äquivalenzziffer abgebildet.</p>
<div class="formula">1. Rechnungseinheiten:  RE_i = Menge_i × Äquivalenzziffer_i
2. Summe:               ΣRE
3. Kosten je RE:        k_RE = Gesamtkosten ÷ ΣRE
4. Kosten je Sorte:     K_i  = k_RE × RE_i
5. Stückkosten:         k_i  = k_RE × Äquivalenzziffer_i</div>
<p>Kontrolle: Die Summe aller Sortenkosten muss wieder die Gesamtkosten ergeben.</p>
<h3>Grenzen der Vollkostenrechnung – die Brücke zur TKR</h3>
<ul>
<li><b>Proportionalisierung der Fixkosten.</b> Fixkosten werden über Zuschlagssätze wie variable Kosten behandelt. Dadurch erscheinen die Stückkosten mengenabhängig, obwohl der Fixkostenblock unverändert bleibt.</li>
<li><b>Falsche Preisuntergrenzen.</b> Wer die vollen Selbstkosten als kurzfristige Preisuntergrenze nimmt, lehnt Aufträge ab, die trotz Preis unter Selbstkosten einen positiven Deckungsbeitrag bringen – und verzichtet damit auf Gewinn.</li>
<li><b>Die Fixkostendegressionsfalle</b> (Todesspirale): Sinkt die Absatzmenge, steigen die Stückkosten, daraufhin wird der Preis erhöht, worauf die Menge weiter sinkt.</li>
<li><b>Falsche Programmentscheidungen.</b> Ein Produkt erscheint als Verlustbringer und wird eliminiert – die Fixkosten bleiben aber und verteilen sich nun auf weniger Produkte. Das Gesamtergebnis verschlechtert sich.</li>
<li><b>Willkürliche Schlüsselung.</b> Gemeinkostenumlagen sind selten verursachungsgerecht.</li>
</ul>
<p>Trotzdem bleibt die VKR unverzichtbar für die <b>langfristige</b> Preisfindung (alle Kosten müssen irgendwann gedeckt sein) und für die <b>Bestandsbewertung</b> in der Bilanz.</p>`,
    material: [MAT.vl7, MAT.skript],
    aufgaben: ["aequivalenzziffern"]
  },
  {
    off: 17, thema: "Einstieg Teilkostenrechnung",
    kurz: "Deckungsbeitrag verstehen. Break-Even im Einproduktunternehmen. Wirkung von Preis- und Kostenänderungen.",
    prio: true,
    theorie: `
<h3>Der Deckungsbeitrag</h3>
<div class="formula">db = p − kv                       Stückdeckungsbeitrag
DB = db · x  =  Umsatz − Kv       Gesamtdeckungsbeitrag
Betriebsergebnis = DB − Kf</div>
<p><b>Was sagt der Deckungsbeitrag aus?</b> Er ist der Betrag, den ein Produkt zur Deckung der Fixkosten und – nach deren vollständiger Deckung – zum Gewinn beiträgt. Er ist deshalb die Grundlage aller <i>kurzfristigen</i> Entscheidungen: Kurzfristig sind die Fixkosten ohnehin nicht beeinflussbar, sie fallen an, ob produziert wird oder nicht. Entscheidungsrelevant ist nur, was sich <i>ändert</i> – und das sind die variablen Kosten.</p>
<div class="hint"><b>Merksatz:</b> Solange der Deckungsbeitrag positiv ist, ist der Auftrag kurzfristig vorteilhaft – selbst wenn der Preis unter den vollen Selbstkosten liegt.</div>
<h3>Einstufige Deckungsbeitragsrechnung (Direct Costing)</h3>
<div class="formula">    Umsatzerlöse
  − variable Kosten
  = DECKUNGSBEITRAG
  − Fixkosten (als ein Block)
  = BETRIEBSERGEBNIS</div>
<h3>Break-Even in der TKR</h3>
<div class="formula">x_BE = Kf ÷ db        (Menge)
U_BE = Kf ÷ (db ÷ p) = Kf ÷ DB-Quote   (Umsatz)
DB-Quote (Deckungsgrad) = db · 100 ÷ p   [%]</div>
<h3>Durchspielen: Was passiert wenn …</h3>
<table class="dt"><tr><th>Änderung</th><th>db</th><th>Break-Even</th></tr>
<tr><td>Preis sinkt</td><td>sinkt</td><td>steigt</td></tr>
<tr><td>Preis steigt</td><td>steigt</td><td>sinkt</td></tr>
<tr><td>variable Stückkosten steigen</td><td>sinkt</td><td>steigt</td></tr>
<tr><td>Fixkosten steigen</td><td>unverändert</td><td>steigt</td></tr>
<tr><td>Menge steigt</td><td>unverändert</td><td>unverändert</td></tr></table>
<h3>Vorzüge und Nachteile gegenüber der VKR</h3>
<p><b>Vorzüge:</b> keine Fixkostenschlüsselung, damit keine Willkür; richtige kurzfristige Entscheidungen; einfache Break-Even- und Sensitivitätsanalysen; Erfolgsbeitrag je Produkt sichtbar.<br>
<b>Nachteile:</b> nicht geeignet für die langfristige Preisfindung (Fixkosten müssen gedeckt werden); handelsrechtlich unzulässig für die Bestandsbewertung; die Trennung fix/variabel ist in der Praxis nicht immer eindeutig; Gefahr, dauerhaft zu niedrige Preise zu akzeptieren.</p>`,
    material: [MAT.tkr, MAT.vl5],
    aufgaben: ["deckungsbeitrag", "breakeven"]
  },
  {
    off: 18, thema: "Mehrstufige DBR und Fixkostenschichtung",
    kurz: "DB-Rechnung im Mehrproduktunternehmen. DB I / II / III und warum sie für Programmentscheidungen wichtig sind.",
    theorie: `
<p>Die einstufige DBR behandelt alle Fixkosten als einen Block. Das ist zu grob, wenn man wissen will, ob eine Produktgruppe oder ein ganzes Werk abgeschafft werden sollte. Die <b>mehrstufige DBR (Fixkostendeckungsrechnung)</b> zerlegt den Fixkostenblock danach, welcher Bezugsebene er zurechenbar ist.</p>
<div class="formula">    Umsatzerlöse
  − variable Kosten
  = DECKUNGSBEITRAG I
  − ERZEUGNISFIXE Kosten        (Spezialmaschine nur für Produkt A)
  = DECKUNGSBEITRAG II
  − ERZEUGNISGRUPPENFIXE Kosten (Fertigungshalle der Produktgruppe)
  = DECKUNGSBEITRAG III
  − BEREICHS-/UNTERNEHMENSFIXE Kosten (Geschäftsführung, Zentrale)
  = BETRIEBSERGEBNIS</div>
<h3>Warum das für Entscheidungen entscheidend ist</h3>
<p>Die Frage „Soll Produkt A eliminiert werden?" beantwortet nicht der DB I, sondern der <b>DB II</b>. Denn beim Wegfall von A entfallen zwar die variablen Kosten <i>und</i> die erzeugnisfixen Kosten (die Spezialmaschine kann verkauft werden) – aber die gruppen- und unternehmensfixen Kosten bleiben und müssen dann von den übrigen Produkten getragen werden.</p>
<div class="hint"><b>Entscheidungsregel:</b> Ist der DB II eines Produkts negativ, verschlechtert das Produkt das Gesamtergebnis → eliminieren (sofern die zugehörigen Fixkosten tatsächlich <i>abbaufähig</i> sind). Ist der DB II positiv, aber der „Gewinn" nach Vollkostenrechnung negativ, muss das Produkt <b>bleiben</b> – es trägt zur Deckung der übrigen Fixkosten bei.</div>
<h3>Abbaufähige und nicht abbaufähige Fixkosten</h3>
<p>Der Punkt, an dem die meisten Klausurantworten hängen bleiben: Fixkosten sind nur dann entscheidungsrelevant, wenn sie durch die Entscheidung tatsächlich wegfallen. Eine für zehn Jahre gemietete Halle ist auch nach Elimination des Produkts zu bezahlen – sie ist <i>nicht abbaufähig</i> und darf die Entscheidung nicht beeinflussen (Prinzip der Entscheidungsrelevanz; „sunk costs" bleiben außen vor).</p>`,
    material: [MAT.tkr, MAT.vl5, MAT.vl6],
    aufgaben: ["dbr_mehrstufig"]
  },
  {
    off: 19, thema: "Optimales Produktionsprogramm",
    kurz: "Klassiker mit hoher Punktzahl: relativer db, Rangfolge, Kapazität vergeben. Aufg. 584 und 586.",
    prio: true,
    theorie: `
<p>Der punktträchtigste Aufgabentyp der Teilkostenrechnung. Das Vorgehen ist immer identisch – lerne es als festen Ablauf.</p>
<h3>Fall 1: Kein Engpass (freie Kapazität)</h3>
<p>Alle Produkte mit <b>positivem absolutem db</b> werden bis zur Absatzhöchstmenge produziert. Produkte mit negativem db fliegen raus. Fertig.</p>
<h3>Fall 2: Ein Engpass</h3>
<div class="formula">1. absoluter db je Stück:  db = p − kv
2. Engpassbeanspruchung je Stück feststellen (z. B. Fertigungsminuten)
3. RELATIVER db = db ÷ Engpassbeanspruchung je Stück
   (= Deckungsbeitrag je Engpasseinheit, z. B. € je Maschinenminute)
4. Rangfolge nach FALLENDEM relativem db
5. Kapazität der Reihe nach vergeben, bis sie erschöpft ist
   (jeweils bis zur Absatzhöchstmenge des Produkts)
6. Betriebsergebnis = Σ DB der eingeplanten Mengen − Kf</div>
<div class="hint"><b>Der Merksatz:</b> Ohne Engpass entscheidet der <b>absolute</b> db – mit Engpass der <b>relative</b>. Wer im Engpassfall nach dem absoluten db sortiert, bekommt eine falsche Rangfolge und verliert die gesamte Folgerechnung.</div>
<h3>Die Restmenge sauber berechnen</h3>
<p>Beim Produkt, das die Kapazität aufbraucht, gilt:</p>
<div class="formula">Restmenge = verbleibende Kapazität ÷ Engpassbeanspruchung je Stück</div>
<p>Immer <b>abrunden</b> auf ganze Stück – man kann kein halbes Produkt fertigen. Prüfe zum Schluss, dass die Summe der beanspruchten Kapazität die verfügbare nicht übersteigt.</p>
<h3>Typische Zusatzfragen</h3>
<ul>
<li><b>„Welches Produkt wird nicht/nur teilweise gefertigt?"</b> → das mit dem niedrigsten relativen db.</li>
<li><b>„Wie hoch ist der entgangene DB?"</b> → nicht gefertigte Menge × absoluter db. Das ist gleichzeitig die Grundlage der Opportunitätskosten für morgen.</li>
<li><b>„Lohnt sich eine Kapazitätserweiterung?"</b> → Zusätzliche Kapazität wird zum relativen db des nächsten Produkts in der Rangfolge bewertet; das ist die Obergrenze dessen, was die Erweiterung je Engpasseinheit kosten darf.</li>
<li><b>Bei zwei oder mehr Engpässen</b> reicht die Rangfolge nicht mehr – dann ist ein lineares Optimierungsproblem zu lösen (grafisch bei zwei Produkten, Simplex sonst).</li>
</ul>`,
    material: [MAT.vl5, MAT.tkr, MAT.skript],
    aufgaben: ["optimales_programm"]
  },
  {
    off: 20, thema: "Puffer", puffer: true,
    kurz: "Nacharbeiten. Optimales Produktionsprogramm ggf. ein zweites Mal rechnen.",
    theorie: `
<p><b>Puffertag.</b> Empfehlung: Rechne das optimale Produktionsprogramm ein zweites Mal – es bringt in der Klausur überdurchschnittlich viele Punkte und der Ablauf muss sitzen, ohne dass du nachdenken musst.</p>
<h3>Selbsttest Woche 3</h3>
<ol>
<li>Nenne das Kalkulationsschema von FM bis Listenverkaufspreis aus dem Kopf.</li>
<li>Warum wird Skonto „im Hundert" gerechnet, der Gewinn aber „vom Hundert"?</li>
<li>Nenne drei Grenzen der Vollkostenrechnung.</li>
<li>Ein Produkt hat p = 80 €, kv = 55 €, Engpassbeanspruchung 5 Min. Wie hoch ist der relative db?</li>
<li>Wann darf ein Produkt trotz negativen „Gewinns" nicht eliminiert werden?</li>
</ol>
<p class="empty">Lösung zu 4: db = 25 €; relativer db = 25 ÷ 5 = 5 € je Minute.</p>`,
    material: [MAT.vl5, MAT.tkr],
    aufgaben: ["optimales_programm", "kalkulation_vorwaerts"]
  }]
},
{
  nr: 4, titel: "Entscheidungsrechnungen, Plankostenrechnung, Probeklausur",
  ziel: "Die letzten Themen abschließen und einmal komplett unter Klausurbedingungen rechnen.",
  tage: [
  {
    off: 21, thema: "Preisuntergrenzen",
    kurz: "Langfristige PU = volle Selbstkosten. Kurzfristige PU = kv, bei Engpass zzgl. entgangenem db.",
    prio: true,
    theorie: `
<h3>Die drei Preisuntergrenzen</h3>
<div class="formula">LANGFRISTIG:                p = k  (volle Selbstkosten)
KURZFRISTIG, freie Kapazität:  p = kv
KURZFRISTIG, Engpass:       p = kv + entgangener db (Opportunitätskosten)</div>
<h3>Langfristige Preisuntergrenze</h3>
<p>Auf Dauer müssen <b>alle</b> Kosten gedeckt sein, einschließlich der kalkulatorischen Abschreibungen. Nur dann bleibt die Substanz erhalten und Ersatzinvestitionen sind möglich. Unterhalb der vollen Selbstkosten zehrt das Unternehmen von seiner Substanz.</p>
<h3>Kurzfristige Preisuntergrenze bei freier Kapazität</h3>
<p>Die Fixkosten fallen ohnehin an – sie sind kurzfristig nicht entscheidungsrelevant. Jeder Preis oberhalb der variablen Stückkosten liefert einen positiven Deckungsbeitrag und verbessert damit das Ergebnis gegenüber der Ablehnung des Auftrags.</p>
<h3>Kurzfristige Preisuntergrenze bei ausgelasteter Kapazität</h3>
<p>Jetzt kostet der Zusatzauftrag mehr als nur die variablen Kosten: Er <b>verdrängt</b> bisherige Produktion. Der Deckungsbeitrag, der dadurch verloren geht, ist ein echter Kostenbestandteil – <b>Opportunitätskosten</b>.</p>
<div class="formula">p_min = kv (des Zusatzauftrags)
      + entgangener DB der verdrängten Produkte ÷ Menge des Zusatzauftrags</div>
<p>Verdrängt wird immer das Produkt mit dem <b>niedrigsten relativen db</b> – die Verbindung zum optimalen Produktionsprogramm von gestern.</p>
<div class="hint"><b>Rechenweg bei Verdrängung:</b> (1) Wie viele Engpasseinheiten braucht der Zusatzauftrag? (2) Welches Produkt wird verdrängt und um wie viele Stück? (3) Entgangener DB = verdrängte Stück × deren absoluter db. (4) Diesen Betrag auf die Stückzahl des Zusatzauftrags umlegen und zu kv addieren.</div>
<h3>Sonderfälle</h3>
<ul>
<li><b>Erweiterungsinvestition:</b> Werden für den Auftrag zusätzliche Fixkosten ausgelöst (neue Maschine, Zusatzschicht), sind diese sehr wohl entscheidungsrelevant – sie fallen nur wegen dieses Auftrags an. Sie werden auf die Auftragsmenge umgelegt.</li>
<li><b>Preisuntergrenze bei Eigenfertigung:</b> Vergleich mit dem Bezugspreis → siehe Make-or-Buy morgen.</li>
<li><b>Vorsicht bei Dauerkunden:</b> Kurzfristige Sonderpreise können den regulären Preis untergraben. In der Klausur gehört dieser qualitative Hinweis in die Schlussbemerkung.</li>
</ul>`,
    material: [MAT.vl5, MAT.tkr, MAT.skript],
    aufgaben: ["preisuntergrenze"]
  },
  {
    off: 22, thema: "Zusatzauftrag und Make-or-Buy",
    kurz: "Zusatzauftrag annehmen, wenn db > 0. Eigenfertigung ↔ Fremdbezug inkl. entgangener Deckungsbeiträge.",
    theorie: `
<h3>Zusatzauftrag</h3>
<p><b>Entscheidungsregel bei freier Kapazität:</b> annehmen, wenn p &gt; kv, also db &gt; 0.</p>
<div class="formula">Ergebnisänderung = (p − kv) · Zusatzmenge − zusätzliche Fixkosten
                 [− entgangener DB bei Verdrängung]</div>
<p>Voraussetzungen, die man nennen sollte: freie Kapazität vorhanden, keine Rückwirkung auf das bestehende Preisgefüge, keine zusätzlichen Fixkosten, Auftrag ist einmalig/abgrenzbar.</p>
<h3>Make-or-Buy (Eigenfertigung oder Fremdbezug)</h3>
<p><b>Grundregel bei freier Kapazität:</b> Verglichen wird der <b>Bezugspreis</b> mit den <b>variablen Herstellkosten</b> der Eigenfertigung – nicht mit den vollen Selbstkosten! Die Fixkosten fallen bei Fremdbezug ja weiter an, solange sie nicht abbaufähig sind.</p>
<div class="formula">Eigenfertigung vorteilhaft, wenn:  kv(eigen) < Bezugspreis
Kostenvorteil = (Bezugspreis − kv) · Menge</div>
<p><b>Bei ausgelasteter Kapazität</b> kommt wieder der entgangene Deckungsbeitrag hinzu: Die Eigenfertigung belegt Kapazität, die sonst anderweitig Deckungsbeiträge erwirtschaften würde.</p>
<div class="formula">Vergleichswert Eigenfertigung = kv + entgangener db je Stück
Fremdbezug vorteilhaft, wenn: Bezugspreis < kv + entgangener db</div>
<h3>Wenn Fixkosten abbaufähig sind</h3>
<p>Kann bei Fremdbezug tatsächlich eine Maschine verkauft oder ein Mietvertrag gekündigt werden, sind diese Fixkosten entscheidungsrelevant und in den Vergleich einzubeziehen. Dann existiert eine <b>kritische Menge</b>:</p>
<div class="formula">Kf(abbaufähig) + kv · x = Bezugspreis · x
x_krit = Kf ÷ (Bezugspreis − kv)</div>
<p>Oberhalb der kritischen Menge lohnt die Eigenfertigung, unterhalb der Fremdbezug.</p>
<div class="hint"><b>Qualitative Faktoren</b> gehören in jede Make-or-Buy-Antwort: Abhängigkeit vom Lieferanten, Qualitätssicherung, Know-how-Verlust, Lieferzuverlässigkeit, Beschäftigungssicherung, Geheimhaltung. Dafür gibt es regelmäßig eigene Punkte.</div>`,
    material: [MAT.vl5, MAT.skript],
    aufgaben: ["zusatzauftrag", "make_or_buy"]
  },
  {
    off: 23, thema: "Starre Plankostenrechnung",
    kurz: "PKVS, verrechnete Plankosten, Gesamtabweichung. Beispiel S. 598 / Aufg. 606 nachrechnen.",
    prio: true,
    theorie: `
<h3>Zweck der Plankostenrechnung</h3>
<p>Die Ist- und Normalkostenrechnung schauen zurück und sagen nur, <i>was</i> war – nicht, ob es gut war. Die Plankostenrechnung setzt <b>Sollvorgaben</b> und ermöglicht damit echte <b>Wirtschaftlichkeitskontrolle</b>: Sie zerlegt die Abweichung in Bestandteile und ordnet sie Verantwortlichen zu.</p>
<h3>Ausschaltung der Preisabweichung</h3>
<p>Vor jeder Analyse werden die Ist-Kosten mit <b>festen Verrechnungspreisen</b> (= Planpreisen) bewertet. Damit sind Preisschwankungen am Beschaffungsmarkt herausgerechnet – der Kostenstellenleiter kann sie nicht beeinflussen, also dürfen sie seine Abweichung nicht verzerren.</p>
<div class="formula">Preisabweichung = (Ist-Preis − Plan-Preis) × Ist-Menge</div>
<h3>Starre Plankostenrechnung</h3>
<div class="formula">Plankostenverrechnungssatz:  PKVS = K_plan ÷ x_plan
Verrechnete Plankosten:      K_plan,verr = PKVS · x_ist
Gesamtabweichung:            GA = K_plan,verr − K_ist</div>
<p><b>Vorzeichenkonvention:</b> Ein <b>negatives</b> Ergebnis bedeutet, dass die Ist-Kosten höher sind als die verrechneten Plankosten → <b>ungünstige</b> Abweichung (Kostenüberschreitung). Positiv = günstig. Achte in der Klausur darauf, wie die Aufgabe die Differenz definiert, und schreibe das Vorzeichen mit einer klaren Bezeichnung („Überschreitung"/„Unterschreitung") dazu.</p>
<h3>Der entscheidende Nachteil der starren PKR</h3>
<p>Die Plankosten werden <b>nicht</b> in fixe und variable Bestandteile getrennt. Damit werden die Fixkosten bei der Verrechnung wie variable Kosten behandelt (<b>Proportionalisierung</b>). Die Gesamtabweichung lässt sich deshalb <i>nicht</i> weiter zerlegen – man weiß nicht, ob unwirtschaftlich gearbeitet wurde oder ob nur die Beschäftigung anders ausgefallen ist. Für die Kostenkontrolle ist die starre PKR daher nur begrenzt brauchbar; sie eignet sich für die Kalkulation.</p>
<div class="hint">Die starre PKR ist die Vorstufe. Ihr einziger echter Aussagewert ist: „Insgesamt waren wir teurer/billiger als geplant." Warum – das beantwortet erst die flexible PKR morgen.</div>`,
    material: [MAT.vl6, MAT.plan],
    aufgaben: ["pkr_starr"]
  },
  {
    off: 24, thema: "Flexible PKR und Abweichungsanalyse",
    kurz: "Sollkosten, Beschäftigungsabweichung, Verbrauchsabweichung. Aufg. 607/609 rechnen.",
    prio: true,
    theorie: `
<p>Die flexible Plankostenrechnung trennt die Plankosten in einen <b>fixen</b> und einen <b>variablen</b> Teil und kann die Gesamtabweichung dadurch aufspalten.</p>
<div class="formula">SOLLKOSTEN: K_soll = Kf + kv · x_ist
            (die Kosten, die bei der IST-Beschäftigung hätten anfallen dürfen)

GA = K_plan,verr − K_ist            Gesamtabweichung
BA = K_plan,verr − K_soll           Beschäftigungsabweichung
VA = K_soll      − K_ist            Verbrauchsabweichung
                                     ---------------------
Probe:  GA = BA + VA</div>
<h3>Beschäftigungsabweichung</h3>
<p>Sie entsteht ausschließlich durch die <b>Proportionalisierung der Fixkosten</b>: Bei einer Ist-Beschäftigung unter der Planbeschäftigung werden weniger Fixkosten verrechnet, als tatsächlich anfallen → <b>Fixkostenunterdeckung</b>, die Abweichung ist ungünstig.</p>
<div class="formula">BA = Kf · (x_ist ÷ x_plan) − Kf   =  −Kf · (1 − x_ist/x_plan)
   [alternative Berechnung, führt zum selben Ergebnis]</div>
<p><b>Warum ist sie dem Kostenstellenleiter nicht zurechenbar?</b> Weil die Beschäftigung von außen vorgegeben wird – durch Absatzlage, Auftragseingang, Produktionsplanung. Der Kostenstellenleiter kann die Auslastung nicht bestimmen und ist für die Unterdeckung der Fixkosten daher nicht verantwortlich. Die BA ist außerdem <b>keine echte Abweichung</b> im Sinne von Mehrverbrauch, sondern ein reiner <b>Verrechnungsfehler</b> des Systems.</p>
<h3>Verbrauchsabweichung</h3>
<p>Sie vergleicht, was bei der tatsächlichen Beschäftigung hätte anfallen <i>dürfen</i>, mit dem, was tatsächlich angefallen ist. Sie erfasst also Mehr- oder Minderverbrauch an Material, Energie, Zeit – <b>echte Unwirtschaftlichkeit</b>. Diese Abweichung ist vom Kostenstellenleiter <b>zu verantworten</b> und ist der eigentliche Zweck der Plankostenrechnung.</p>
<p>Mögliche Ursachen, die man in der Klausur nennen kann: Ausschuss, Materialqualität, Maschinenstörungen, ungeplante Überstunden, ineffiziente Arbeitsabläufe – aber auch Planungsfehler beim Ansatz der Sollkosten.</p>
<h3>Übersicht der Systeme</h3>
<table class="dt"><tr><th></th><th>Starre PKR</th><th>Flexible PKR (Vollkosten)</th><th>Grenzplankostenrechnung</th></tr>
<tr><td>Kostenspaltung</td><td>nein</td><td>ja</td><td>ja</td></tr>
<tr><td>BA ermittelbar</td><td>nein</td><td>ja</td><td>entfällt (Kf nicht verrechnet)</td></tr>
<tr><td>VA ermittelbar</td><td>nein</td><td>ja</td><td>ja</td></tr>
<tr><td>Basis</td><td>Vollkosten</td><td>Vollkosten</td><td>Teilkosten</td></tr></table>
<div class="hint"><b>Immer die Probe rechnen:</b> BA + VA muss die Gesamtabweichung ergeben. Das ist eine Zehn-Sekunden-Kontrolle, die einen Vorzeichenfehler sofort aufdeckt.</div>`,
    material: [MAT.vl6, MAT.plan],
    aufgaben: ["pkr_flexibel"]
  },
  {
    off: 25, thema: "Probeklausur",
    kurz: "Altklausur 2013 komplett und am Stück unter Zeitbedingungen. Kein Skript, nur Taschenrechner und Formelblatt.",
    prio: true,
    theorie: `
<p><b>Heute wird geschrieben, nicht gelernt.</b> Simuliere die Klausur so realistisch wie möglich:</p>
<ul>
<li>Kein Skript, keine App, keine Notizen – nur Taschenrechner und dein selbst geschriebenes Formelblatt (falls in der Klausur erlaubt).</li>
<li>Handy weg, ein Stück am Stück, kein Pausieren.</li>
<li>Timer in dieser App auf die reale Klausurdauer stellen.</li>
<li>Auf Papier schreiben, nicht am Rechner.</li>
</ul>
<h3>Klausurtaktik</h3>
<ol>
<li><b>Erst alle Aufgaben überfliegen</b> und die Punktzahlen notieren. Die Reihenfolge der Bearbeitung bestimmst du.</li>
<li><b>Mit dem sichersten Thema beginnen</b> – das gibt Punkte und Sicherheit.</li>
<li><b>Zeitbudget je Aufgabe</b> aus den Punkten ableiten (z. B. 90 Min. / 90 Punkte = 1 Min. je Punkt) und einhalten. Wenn die Zeit reißt: abbrechen, weitergehen, später zurückkommen.</li>
<li><b>Rechenweg immer aufschreiben</b>, auch bei falschem Ergebnis – Folgefehler werden meist nicht doppelt bestraft, aber nur, wenn der Weg erkennbar ist.</li>
<li><b>Theoriefragen nicht am Ende lassen.</b> Sie sind schnelle Punkte; wenn die Zeit knapp wird, verlierst du dort am meisten.</li>
<li><b>Einheiten und Vorzeichen</b> hinschreiben. Ein „ungünstig"/„Überschreitung" hinter der Abweichung kostet nichts und bringt Punkte.</li>
</ol>
<h3>Danach: ehrlich korrigieren</h3>
<p>Nimm die Lösungen und korrigiere streng. Trage jeden Fehler ins <b>Fehlerjournal</b> dieser App ein und kategorisiere ihn. Morgen arbeitest du gezielt an diesen Kategorien.</p>`,
    material: [MAT.altklausur, MAT.altk2004],
    aufgaben: []
  },
  {
    off: 26, thema: "Fehleranalyse und Theoriefragen",
    kurz: "Gezielt die Aufgabentypen wiederholen, die schiefgingen. Dazu alle Theoriefragen durchgehen.",
    theorie: `
<p>Zwei Blöcke heute: erst die Fehler aus der Probeklausur, dann die Theoriefragen.</p>
<h3>Block 1: Fehler aufarbeiten</h3>
<p>Geh dein Fehlerjournal durch und ordne jeden Eintrag einer Kategorie zu:</p>
<ul>
<li><b>Verständnislücke</b> → Thema in dieser App nochmal lesen und eine Aufgabe dazu rechnen.</li>
<li><b>Schema nicht sicher</b> → das Schema dreimal aus dem Kopf aufschreiben.</li>
<li><b>Rechenfehler</b> → langsamer rechnen, Zwischenergebnisse notieren, Proben machen.</li>
<li><b>Flüchtigkeitsfehler</b> (falsche Basis, Vorzeichen, Einheit) → Checkliste für die Klausur anlegen.</li>
<li><b>Zeitproblem</b> → die betroffene Aufgabe nochmal mit Timer rechnen.</li>
</ul>
<h3>Block 2: Die Theoriefragen aus dem Lernplan</h3>
<p>Beantworte jede Frage schriftlich in drei bis fünf Sätzen. Erst danach die Karteikarten in dieser App zur Kontrolle nutzen.</p>
<ol>
<li>Warum reicht die FIBU nicht aus? Abgrenzung externes ↔ internes Rechnungswesen.</li>
<li>Warum werden kalkulatorische Kosten angesetzt, obwohl sie in der FIBU nicht (so) vorkommen?</li>
<li>Unterschied nominelle ↔ substanzielle Kapitalerhaltung bei der Abschreibung.</li>
<li>Wozu dient der BAB? Warum sind Gemeinkosten überhaupt ein Problem?</li>
<li>Bedeutung und Grenzen der Vollkostenrechnung.</li>
<li>Vorzüge und Nachteile der Teilkostenrechnung gegenüber der Vollkostenrechnung.</li>
<li>Was sagt der Deckungsbeitrag aus? Warum ist er Grundlage kurzfristiger Entscheidungen?</li>
<li>Warum ist die Beschäftigungsabweichung dem Kostenstellenleiter nicht zurechenbar?</li>
<li>Was ist der eigentliche Zweck der Plankostenrechnung?</li>
</ol>
<div class="hint">Theoriefragen sind die günstigsten Punkte der Klausur: kein Rechenrisiko, kein Folgefehler. Wer sie sicher beantworten kann, hat einen Puffer für die Rechenaufgaben.</div>`,
    material: [MAT.skript, MAT.glied],
    aufgaben: ["theorie_grundlagen"]
  },
  {
    off: 27, thema: "Leichte Wiederholung", puffer: true,
    kurz: "Nur noch Formelblatt und Schemata durchsehen. Kein neuer Stoff mehr. Früh schlafen.",
    theorie: `
<p><b>Kein neuer Stoff.</b> Heute geht es nur noch darum, das Vorhandene abrufbar zu halten. Alles, was du heute zum ersten Mal lernst, verdrängt eher etwas anderes, als dass es hilft.</p>
<h3>Programm für heute</h3>
<ol>
<li><b>Formelblatt</b> einmal komplett durchlesen (Reiter „Formeln" in dieser App).</li>
<li><b>Vier Schemata</b> je einmal blanko aus dem Kopf aufschreiben:
  <ul><li>Ergebnistabelle (Spaltenüberschriften + die vier Ergebnisse)</li>
  <li>BAB (Stellen + Zuschlagssätze mit Basis)</li>
  <li>Kalkulationsschema (FM bis Listenverkaufspreis)</li>
  <li>Abweichungsanalyse (GA, BA, VA und die Probe)</li></ul></li>
<li><b>Karteikarten</b> einmal durchklicken.</li>
<li>Materialien für morgen zurechtlegen: Taschenrechner (Batterie!), Stifte, Lineal, Ausweis, Formelblatt.</li>
<li><b>Früh schlafen.</b> Schlaf ist an dieser Stelle messbar wertvoller als eine weitere Lernstunde.</li>
</ol>
<h3>Wenn die Zeit knapp wird – die Prioritätenliste</h3>
<p>Diese vier Aufgabentypen decken erfahrungsgemäß den größten Teil der Punkte ab:</p>
<ol><li><b>Ergebnistabelle</b></li><li><b>BAB und Zuschlagskalkulation</b></li><li><b>Optimales Produktionsprogramm</b></li><li><b>Abweichungsanalyse Plankostenrechnung</b></li></ol>
<div class="hint">Viel Erfolg. Du hast vier Wochen gerechnet – der Stoff ist da. In der Klausur zählt jetzt Ruhe: Aufgabe lesen, Schema hinschreiben, Zahlen einsetzen.</div>`,
    material: [MAT.lernplan],
    aufgaben: []
  }]
}];

/* Wochendaten für Kopfzeile */
const WEEK_RANGE = [[0,6],[7,13],[14,20],[21,27]];
