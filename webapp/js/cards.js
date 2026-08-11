/* ============================================================
   cards.js – Karteikarten und Formelblatt
   ============================================================ */

const KARTEN = [
  // --- Grundbegriffe ---
  { k: "Grundbegriffe", f: "Kosten – Definition (drei Merkmale)", b: "Bewerteter, <b>betriebszweckbezogener</b> und <b>periodenbezogener</b> Verbrauch von Gütern und Dienstleistungen. Merkmale: Güterverbrauch – Leistungsbezogenheit – Bewertung." },
  { k: "Grundbegriffe", f: "Zweckaufwand", b: "Betriebsbedingter Aufwand → wird in der KLR zu <b>Grundkosten</b> (in gleicher Höhe)." },
  { k: "Grundbegriffe", f: "Neutraler Aufwand – drei Arten", b: "<b>betriebsfremd</b> (Spende, Wohnhaus), <b>periodenfremd</b> (Steuernachzahlung Vorjahr), <b>außerordentlich</b> (Brandschaden, Verlust Anlagenabgang). Geht <i>nicht</i> in die KLR." },
  { k: "Grundbegriffe", f: "Anderskosten – Definition + 3 Beispiele", b: "In der FIBU vorhanden, in der KLR aber <b>in anderer Höhe</b>.<br>Beispiele: kalk. Abschreibung, kalk. Zinsen (FK-Anteil), kalk. Wagnisse." },
  { k: "Grundbegriffe", f: "Zusatzkosten – Definition + 3 Beispiele", b: "In der FIBU <b>gar nicht</b> vorhanden.<br>Beispiele: kalk. Unternehmerlohn, kalk. Zinsen auf das Eigenkapital, kalk. Miete für private Räume." },
  { k: "Grundbegriffe", f: "Die drei Stufen der KLR", b: "1. <b>Kostenartenrechnung</b> – welche Kosten?<br>2. <b>Kostenstellenrechnung</b> – wo entstanden? (BAB)<br>3. <b>Kostenträgerrechnung</b> – wofür? (Kalkulation)" },
  { k: "Grundbegriffe", f: "FIBU ↔ KLR – vier Unterschiede", b: "Adressat: extern ↔ intern<br>Grundlage: HGB-Pflicht ↔ freiwillig<br>Rechengrößen: Aufwand/Ertrag ↔ Kosten/Leistungen<br>Ergebnis: Jahresüberschuss ↔ Betriebsergebnis<br>Zeitraum: Jahr ↔ Monat/Quartal" },
  { k: "Grundbegriffe", f: "Einzelkosten ↔ Gemeinkosten", b: "<b>Einzelkosten</b>: dem Kostenträger direkt zurechenbar (Fertigungsmaterial, Fertigungslöhne, SEK).<br><b>Gemeinkosten</b>: nur über Schlüssel/Zuschlagssätze zurechenbar (Miete, Hilfslöhne, Energie)." },
  { k: "Grundbegriffe", f: "Produktivität ↔ Wirtschaftlichkeit", b: "<b>Produktivität</b> = Mengenverhältnis (Ausbringung ÷ Einsatzmenge).<br><b>Wirtschaftlichkeit</b> = Wertverhältnis (Leistungen ÷ Kosten), dimensionslos, daher auch bei heterogenen Gütern anwendbar." },

  // --- Ergebnistabelle ---
  { k: "Ergebnistabelle", f: "Abstimmungsgleichung", b: "<b>Gesamtergebnis RK I = neutrales Ergebnis + Betriebsergebnis</b><br>Der Beweis, dass die Tabelle stimmt – immer hinschreiben." },
  { k: "Ergebnistabelle", f: "Aufbau von RK II", b: "(a) unternehmensbezogene Abgrenzung<br>(b) kostenrechnerische Korrekturen<br>(c) Betriebsergebnisrechnung<br>(a) + (b) zusammen = <b>neutrales Ergebnis</b>" },
  { k: "Ergebnistabelle", f: "Ergebnis der kostenrechnerischen Korrekturen", b: "<b>verrechnete Kosten − betriebliche Aufwendungen</b><br>Sind die kalkulatorischen Kosten höher, steigt das neutrale Ergebnis um genau diesen Betrag – nur so geht die Abstimmung auf." },
  { k: "Ergebnistabelle", f: "Wo erscheinen Zusatzkosten?", b: "In RK I <b>gar nicht</b> (kein Aufwand!). Nur in Spalte (b) rechts als verrechnete Kosten und in Spalte (c) als Kosten." },
  { k: "Ergebnistabelle", f: "Wirtschaftlichkeit W′ – Formel und Deutung", b: "W′ = Leistungen ÷ Kosten<br>W′ &gt; 1 wirtschaftlich (Betriebsgewinn) · W′ = 1 Kostendeckung · W′ &lt; 1 unwirtschaftlich (Betriebsverlust)" },
  { k: "Ergebnistabelle", f: "Eigenkapitalrentabilität", b: "JÜ · 100 ÷ Ø Eigenkapital, mit Ø EK = (EK Anfang + EK Ende) ÷ 2.<br>Vergleichsmaßstab: Kapitalmarktzins + Risikoprämie." },

  // --- Kalkulatorische Kosten ---
  { k: "Kalkulatorische Kosten", f: "Kalkulatorische Abschreibung – Formel", b: "geschätzter <b>Wiederbeschaffungswert</b> ÷ <b>betriebsgewöhnliche</b> Nutzungsdauer<br>(nicht AK ÷ steuerliche ND wie in der FIBU)" },
  { k: "Kalkulatorische Kosten", f: "Nominelle ↔ substanzielle Kapitalerhaltung", b: "<b>Nominell</b> (FIBU): der gezahlte Euro-Betrag kommt zurück – bei Preissteigerung zu wenig für den Ersatz.<br><b>Substanziell</b> (KLR): über den Wiederbeschaffungswert wird so viel verdient, dass die Anlage tatsächlich ersetzt werden kann." },
  { k: "Kalkulatorische Kosten", f: "Betriebsnotwendiges Kapital", b: "betriebsnotw. AV + betriebsnotw. UV = betriebsnotw. Vermögen<br>− <b>Abzugskapital</b> (zinsloses FK) = <b>betriebsnotwendiges Kapital</b>" },
  { k: "Kalkulatorische Kosten", f: "Was gehört zum Abzugskapital?", b: "Zinslos überlassenes Fremdkapital: Verbindlichkeiten aus LuL (Lieferantenkredite), erhaltene Anzahlungen, Rückstellungen. Dafür sind keine Zinsen zu erwirtschaften." },
  { k: "Kalkulatorische Kosten", f: "Nicht betriebsnotwendiges Vermögen – Beispiele", b: "Vermietetes Wohnhaus, Wertpapierdepot, ungenutzte Grundstücke, stillgelegte Anlagen. Wird bei den kalk. Zinsen <b>nicht</b> angesetzt." },
  { k: "Kalkulatorische Kosten", f: "Kalkulatorischer Unternehmerlohn – warum?", b: "Bei Einzelunternehmen/PersGes erhält der Inhaber kein Gehalt (Gewinnverwendung, kein Aufwand). Seine Arbeitsleistung muss aber im Preis enthalten sein. Ansatz: Gehalt eines vergleichbaren angestellten Geschäftsführers. Bei einer GmbH entfällt der Ansatz." },
  { k: "Kalkulatorische Kosten", f: "Welches Wagnis darf NICHT angesetzt werden?", b: "Das <b>allgemeine Unternehmerwagnis</b> (Konjunktur, technischer Wandel, Gesamtinsolvenz) – es wird durch den Gewinn abgegolten. Ansetzbar sind nur <b>Einzelwagnisse</b>: Bestände-, Anlagen-, Fertigungs-, Gewährleistungs-, Vertriebs-, Entwicklungswagnis." },

  // --- Kostenverläufe ---
  { k: "Kostenverläufe", f: "Kostenauflösung – Zwei-Punkt-Verfahren", b: "kv = (K₂ − K₁) ÷ (x₂ − x₁)<br>Kf = K₁ − kv · x₁<br>K(x) = Kf + kv · x<br><i>Probe immer mit dem zweiten Punkt.</i>" },
  { k: "Kostenverläufe", f: "Fixkostendegression", b: "Die Fixkosten bleiben insgesamt konstant, die <b>Stückfixkosten sinken</b> mit steigender Menge (kf = Kf ÷ x). Die variablen Stückkosten bleiben bei proportionalem Verlauf konstant." },
  { k: "Kostenverläufe", f: "Sprungfixe Kosten", b: "Bleiben innerhalb eines Beschäftigungsintervalls konstant und springen dann auf ein neues Niveau (zweite Schicht, weitere Maschine, zusätzlicher Meister)." },
  { k: "Kostenverläufe", f: "Break-Even-Menge", b: "x_BE = Kf ÷ (p − kv) = Kf ÷ db<br>Zielgewinn: x = (Kf + G) ÷ db<br>Sicherheitskoeffizient = (x_ist − x_BE) · 100 ÷ x_ist" },
  { k: "Kostenverläufe", f: "Gewinnmaximum im nichtlinearen Fall", b: "G(x) = E(x) − K(x), dann G′(x) = 0 → x_opt.<br>Ökonomisch: <b>Grenzerlös = Grenzkosten</b> (Cournot-Punkt). Kontrolle mit G″(x) &lt; 0." },
  { k: "Kostenverläufe", f: "Kritische Menge bei der Verfahrenswahl", b: "K₁(x) = K₂(x) nach x auflösen.<br><b>Unterhalb</b> gewinnt das Verfahren mit den niedrigeren <b>Fixkosten</b>, <b>oberhalb</b> das mit den niedrigeren <b>variablen</b> Kosten." },

  // --- BAB ---
  { k: "BAB", f: "Die vier Gemeinkostenzuschlagssätze", b: "MGKZ = MGK · 100 ÷ Fertigungsmaterial<br>FGKZ = FGK · 100 ÷ Fertigungslöhne<br>VwGKZ = VwGK · 100 ÷ <b>HK des Umsatzes</b><br>VtGKZ = VtGK · 100 ÷ <b>HK des Umsatzes</b>" },
  { k: "BAB", f: "Herstellkosten der Erzeugung → des Umsatzes", b: "HK der Erzeugung − Bestandsmehrung + Bestandsminderung = <b>HK des Umsatzes</b><br>Grund: Was auf Lager ging, gehört nicht in den Umsatz dieser Periode." },
  { k: "BAB", f: "Wozu dient der BAB?", b: "1. Verteilung der Gemeinkosten auf die Kostenstellen (wo entstanden?)<br>2. Umlage der Hilfs- auf die Hauptkostenstellen<br>3. Bildung der Zuschlagssätze für die Kalkulation<br>4. Wirtschaftlichkeitskontrolle je Kostenstelle" },
  { k: "BAB", f: "Verfahren der innerbetrieblichen Leistungsverrechnung", b: "<b>Anbauverfahren</b> (Blockumlage, ohne gegenseitige Leistungen) · <b>Stufenleiterverfahren</b> (Treppenverfahren, feste Reihenfolge) · <b>Gleichungsverfahren</b> (mathematisch exakt, berücksichtigt gegenseitigen Austausch)" },
  { k: "BAB", f: "Maschinenstundensatz – Formel und Zweck", b: "MSS = maschinenabhängige Gemeinkosten ÷ Maschinenlaufstunden.<br>Zweck: Bei kapitalintensiver Fertigung versagt der Fertigungslohn als Bezugsgröße – ein Automat würde sonst zu billig kalkuliert." },

  // --- Kalkulation ---
  { k: "Kalkulation", f: "Kalkulationsschema (Kurzform)", b: "FM + MGK = Materialkosten<br>FL + FGK + SEK = Fertigungskosten<br>= <b>Herstellkosten</b><br>+ VwGK + VtGK + SEK Vertrieb = <b>Selbstkosten</b><br>+ Gewinn = Barverkaufspreis<br>+ Skonto/Provision = Zielverkaufspreis<br>+ Rabatt = <b>Listenverkaufspreis</b>" },
  { k: "Kalkulation", f: "Hundertsatz oder im Hundert?", b: "<b>Gewinn</b>: Hundertsatz – wird auf die Selbstkosten (= 100 %) aufgeschlagen.<br><b>Skonto, Provision, Rabatt</b>: im Hundert – sie sind im Endpreis (= 100 %) enthalten.<br>ZVP = BVP · 100 ÷ (100 − Skonto% − Provision%)" },
  { k: "Kalkulation", f: "Rückwärtskalkulation – wo dreht sich die Logik?", b: "Auf dem Rückweg wird der <b>Gewinn im Hundert</b> herausgerechnet (SK = BVP · 100 ÷ (100 + g)), während Rabatt und Skonto als <b>Hundertsatz vom höheren Preis</b> abgezogen werden." },
  { k: "Kalkulation", f: "Differenzkalkulation", b: "Preis und Kosten sind gegeben, gesucht ist der Gewinn:<br>Gewinn = Barverkaufspreis − Selbstkosten<br>Gewinnsatz = Gewinn · 100 ÷ Selbstkosten" },
  { k: "Kalkulation", f: "Äquivalenzziffernkalkulation – Ablauf", b: "1. RE = Menge × Äquivalenzziffer<br>2. Σ RE bilden<br>3. k_RE = Gesamtkosten ÷ Σ RE<br>4. Kosten je Sorte = k_RE × RE<br>5. Stückkosten = k_RE × Äquivalenzziffer" },
  { k: "Kalkulation", f: "Welches Kalkulationsverfahren wann?", b: "Massenfertigung → Divisionskalkulation<br>Sortenfertigung → Äquivalenzziffernkalkulation<br>Serien-/Einzelfertigung → Zuschlagskalkulation<br>Kuppelproduktion → Restwert-/Verteilungsmethode" },
  { k: "Kalkulation", f: "Grenzen der Vollkostenrechnung", b: "Proportionalisierung der Fixkosten · falsche kurzfristige Preisuntergrenzen · Fixkostendegressionsfalle (Todesspirale) · falsche Programmentscheidungen · willkürliche Schlüsselung der Gemeinkosten." },

  // --- Teilkostenrechnung ---
  { k: "Teilkostenrechnung", f: "Deckungsbeitrag – Formeln", b: "db = p − kv<br>DB = db · x = Umsatz − variable Kosten<br>Betriebsergebnis = DB − Kf<br>DB-Quote = db · 100 ÷ p" },
  { k: "Teilkostenrechnung", f: "Warum ist der db Grundlage kurzfristiger Entscheidungen?", b: "Kurzfristig sind die Fixkosten nicht beeinflussbar (sunk costs) – sie fallen an, ob produziert wird oder nicht. Entscheidungsrelevant ist nur, was sich ändert: Erlöse und variable Kosten." },
  { k: "Teilkostenrechnung", f: "Fixkostenschichtung (mehrstufige DBR)", b: "DB I − erzeugnisfixe Kosten = DB II<br>DB II − erzeugnisgruppenfixe Kosten = DB III<br>DB III − unternehmensfixe Kosten = <b>Betriebsergebnis</b>" },
  { k: "Teilkostenrechnung", f: "Welcher DB entscheidet über die Elimination eines Produkts?", b: "Der <b>DB II</b> – nur die erzeugnisfixen Kosten entfallen mit dem Produkt. Gruppen- und unternehmensfixe Kosten bleiben und müssten von den übrigen Produkten getragen werden. Zusätzlich müssen die Fixkosten <b>abbaufähig</b> sein." },
  { k: "Teilkostenrechnung", f: "Optimales Produktionsprogramm – Ablauf bei Engpass", b: "1. absoluter db je Stück<br>2. Engpassbeanspruchung je Stück<br>3. <b>relativer db</b> = db ÷ Engpassbeanspruchung<br>4. Rangfolge fallend<br>5. Kapazität der Reihe nach vergeben<br>6. Σ DB − Kf = Betriebsergebnis" },
  { k: "Teilkostenrechnung", f: "Absoluter oder relativer db?", b: "<b>Ohne Engpass</b> entscheidet der absolute db.<br><b>Mit Engpass</b> entscheidet der relative db (db je Engpasseinheit). Bei mehreren Engpässen: lineare Optimierung." },
  { k: "Teilkostenrechnung", f: "Vorzüge der Teilkostenrechnung", b: "Keine willkürliche Fixkostenschlüsselung · richtige kurzfristige Entscheidungen · Break-Even- und Sensitivitätsanalysen möglich · Erfolgsbeitrag je Produkt sichtbar · geringerer Aufwand." },
  { k: "Teilkostenrechnung", f: "Nachteile der Teilkostenrechnung", b: "Ungeeignet für die langfristige Preisfindung · handelsrechtlich unzulässig für die Bestandsbewertung · Trennung fix/variabel praktisch schwierig · Gefahr dauerhaft zu niedriger Preise." },

  // --- Entscheidungen ---
  { k: "Entscheidungen", f: "Die drei Preisuntergrenzen", b: "<b>langfristig</b>: p = k (volle Selbstkosten)<br><b>kurzfristig, freie Kapazität</b>: p = kv<br><b>kurzfristig, Engpass</b>: p = kv + entgangener db (Opportunitätskosten)" },
  { k: "Entscheidungen", f: "Zusatzauftrag – Entscheidungsregel", b: "Bei freier Kapazität annehmen, wenn p &gt; kv (db &gt; 0).<br>Ergebniswirkung = db · Menge − zusätzliche Fixkosten [− entgangener DB bei Verdrängung]." },
  { k: "Entscheidungen", f: "Make-or-Buy – Grundregel", b: "Verglichen wird der Bezugspreis mit den <b>variablen</b> Herstellkosten (nicht mit den vollen Selbstkosten). Bei ausgelasteter Kapazität: Vergleichswert = kv + entgangener db." },
  { k: "Entscheidungen", f: "Make-or-Buy – kritische Menge", b: "Wenn Fixkosten abbaufähig sind:<br>x_krit = Kf(abbaufähig) ÷ (Bezugspreis − kv)<br>Oberhalb lohnt die Eigenfertigung, unterhalb der Fremdbezug." },
  { k: "Entscheidungen", f: "Qualitative Faktoren bei Make-or-Buy", b: "Lieferantenabhängigkeit, Qualitätssicherung, Know-how-Verlust, Lieferzuverlässigkeit, Beschäftigungssicherung, Geheimhaltung. Dafür gibt es eigene Punkte." },

  // --- Plankostenrechnung ---
  { k: "Plankostenrechnung", f: "Zweck der Plankostenrechnung", b: "<b>Wirtschaftlichkeitskontrolle.</b> Sie setzt Sollvorgaben, schaltet über feste Verrechnungspreise die Preisabweichung aus und zerlegt die Abweichung in Beschäftigungs- und Verbrauchsabweichung – verantwortungsgerechte Kostenkontrolle je Kostenstelle." },
  { k: "Plankostenrechnung", f: "Die Formeln der PKR", b: "PKVS = K_plan ÷ x_plan<br>K_plan,verr = PKVS · x_ist<br>K_soll = Kf + kv · x_ist<br>GA = K_plan,verr − K_ist<br>BA = K_plan,verr − K_soll<br>VA = K_soll − K_ist<br><b>Probe: GA = BA + VA</b>" },
  { k: "Plankostenrechnung", f: "Warum ist die BA nicht zurechenbar?", b: "Sie entsteht nur durch die <b>Proportionalisierung der Fixkosten</b>. Die Beschäftigung wird von außen bestimmt (Absatzlage, Auftragseingang) – der Kostenstellenleiter kann sie nicht beeinflussen. Die BA ist kein Mehrverbrauch, sondern ein Verrechnungsfehler des Vollkostensystems." },
  { k: "Plankostenrechnung", f: "Was misst die Verbrauchsabweichung?", b: "Echte <b>Unwirtschaftlichkeit</b>: Mehr- oder Minderverbrauch gegenüber den Sollkosten bei der Ist-Beschäftigung. Ursachen: Ausschuss, Materialqualität, Störungen, Überstunden. Vom Kostenstellenleiter <b>zu verantworten</b>." },
  { k: "Plankostenrechnung", f: "Nachteil der starren PKR", b: "Keine Trennung in fixe und variable Kosten → die Gesamtabweichung lässt sich nicht zerlegen. Man erfährt nicht, ob unwirtschaftlich gearbeitet wurde oder ob nur die Beschäftigung abwich." },
  { k: "Plankostenrechnung", f: "Wie wird die Preisabweichung ausgeschaltet?", b: "Die Ist-Kosten werden mit <b>festen Verrechnungspreisen</b> (Planpreisen) bewertet. Preisabweichung = (Ist-Preis − Plan-Preis) × Ist-Menge – sie ist vom Kostenstellenleiter nicht beeinflussbar." }
];

const FORMELN = [
  { g: "Ergebnistabelle", items: [
    ["Abstimmung", "Gesamtergebnis RK I = neutrales Ergebnis + Betriebsergebnis"],
    ["Gesamtergebnis RK I", "Erträge − Aufwendungen"],
    ["Abgrenzungsergebnis (a)", "neutrale Erträge − neutrale Aufwendungen"],
    ["Kostenrechnerische Korrekturen (b)", "verrechnete Kosten − betriebliche Aufwendungen"],
    ["Betriebsergebnis (c)", "Leistungen − Kosten"],
    ["Wirtschaftlichkeit", "W′ = Leistungen ÷ Kosten"],
    ["EK-Rentabilität", "JÜ · 100 ÷ Ø Eigenkapital"],
    ["Ø Eigenkapital", "(EK Anfang + EK Ende) ÷ 2"],
    ["Umsatzrentabilität", "JÜ · 100 ÷ Umsatzerlöse"]
  ]},
  { g: "Kalkulatorische Kosten", items: [
    ["Kalk. Abschreibung", "Wiederbeschaffungswert ÷ betriebsgewöhnliche Nutzungsdauer"],
    ["Bilanzielle Abschreibung", "Anschaffungskosten ÷ steuerliche Nutzungsdauer"],
    ["Betriebsnotwendiges Kapital", "betriebsnotw. AV + betriebsnotw. UV − Abzugskapital"],
    ["Kalk. Zinsen", "betriebsnotwendiges Kapital × kalk. Zinssatz"],
    ["Wagniszuschlagssatz", "Ø Ist-Verluste · 100 ÷ Bezugsgröße"],
    ["Kalk. Wagniskosten", "Bezugsgröße der Periode × Wagniszuschlagssatz"]
  ]},
  { g: "Kostenverläufe", items: [
    ["Kostenauflösung", "kv = ΔK ÷ Δx  ·  Kf = K₁ − kv · x₁"],
    ["Kostenfunktion", "K(x) = Kf + kv · x"],
    ["Stückkosten", "k = K(x) ÷ x = Kf/x + kv"],
    ["Break-Even-Menge", "x = Kf ÷ (p − kv)"],
    ["Menge für Zielgewinn", "x = (Kf + G) ÷ (p − kv)"],
    ["Sicherheitskoeffizient", "(x_ist − x_BE) · 100 ÷ x_ist"],
    ["Gewinnmaximum (nichtlinear)", "G(x) = E(x) − K(x) → G′(x) = 0"],
    ["Kritische Menge (Verfahrenswahl)", "K₁(x) = K₂(x) nach x auflösen"]
  ]},
  { g: "BAB und Kostenstellen", items: [
    ["MGK-Zuschlagssatz", "MGK · 100 ÷ Fertigungsmaterial"],
    ["FGK-Zuschlagssatz", "FGK · 100 ÷ Fertigungslöhne"],
    ["VwGK-/VtGK-Zuschlagssatz", "· 100 ÷ Herstellkosten des UMSATZES"],
    ["HK der Erzeugung", "FM + MGK + FL + FGK + SEK Fertigung"],
    ["HK des Umsatzes", "HK der Erzeugung − Bestandsmehrung + Bestandsminderung"],
    ["Maschinenstundensatz", "maschinenabhängige Kosten ÷ Maschinenlaufstunden"]
  ]},
  { g: "Kalkulation", items: [
    ["Materialkosten", "FM + MGK"],
    ["Fertigungskosten", "FL + FGK + SEK Fertigung"],
    ["Herstellkosten", "Materialkosten + Fertigungskosten"],
    ["Selbstkosten", "HK + VwGK + VtGK + SEK Vertrieb"],
    ["Barverkaufspreis", "Selbstkosten · (100 + Gewinn%) ÷ 100"],
    ["Zielverkaufspreis", "BVP · 100 ÷ (100 − Skonto% − Provision%)"],
    ["Listenverkaufspreis", "ZVP · 100 ÷ (100 − Rabatt%)"],
    ["Gewinn (Differenzkalkulation)", "Barverkaufspreis − Selbstkosten"],
    ["Äquivalenzziffern", "RE = Menge × ÄZ  ·  k_RE = K ÷ ΣRE  ·  k_i = k_RE × ÄZ_i"]
  ]},
  { g: "Teilkostenrechnung", items: [
    ["Stückdeckungsbeitrag", "db = p − kv"],
    ["Gesamtdeckungsbeitrag", "DB = db · x = Umsatz − variable Kosten"],
    ["Betriebsergebnis", "Σ DB − Kf"],
    ["DB-Quote", "db · 100 ÷ p"],
    ["Relativer Deckungsbeitrag", "db ÷ Engpassbeanspruchung je Stück"],
    ["Fixkostenschichtung", "DB I − Kf(Erzeugnis) = DB II − Kf(Gruppe) = DB III − Kf(Unternehmen) = Betriebsergebnis"]
  ]},
  { g: "Entscheidungsrechnungen", items: [
    ["Preisuntergrenze langfristig", "p = k (volle Selbstkosten)"],
    ["Preisuntergrenze kurzfristig", "p = kv"],
    ["Preisuntergrenze bei Engpass", "p = kv + entgangener db"],
    ["Zusatzauftrag", "Ergebnisänderung = db · Menge − zusätzliche Fixkosten"],
    ["Make-or-Buy", "Eigenfertigung, wenn kv < Bezugspreis"],
    ["Kritische Menge Make-or-Buy", "x = Kf(abbaufähig) ÷ (Bezugspreis − kv)"]
  ]},
  { g: "Plankostenrechnung", items: [
    ["Plankostenverrechnungssatz", "PKVS = K_plan ÷ x_plan"],
    ["Verrechnete Plankosten", "K_plan,verr = PKVS · x_ist"],
    ["Sollkosten", "K_soll = Kf + kv · x_ist"],
    ["Gesamtabweichung", "GA = K_plan,verr − K_ist"],
    ["Beschäftigungsabweichung", "BA = K_plan,verr − K_soll"],
    ["Verbrauchsabweichung", "VA = K_soll − K_ist"],
    ["Probe", "GA = BA + VA"],
    ["Preisabweichung", "(Ist-Preis − Plan-Preis) × Ist-Menge"]
  ]}
];
