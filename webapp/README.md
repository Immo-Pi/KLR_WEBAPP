# KLR Lern-App

Lokale WebApp zum Lernen für die Nachschreibeklausur **Kosten- und Leistungsrechnung** (Prof. Theis, DHBW).
Sie setzt den Lernplan aus `Lernplan-KLR-Nachschreibeklausur.pdf` als interaktiven Lerntracker mit Übungsgenerator um.

---

## Starten

`index.html` doppelklicken. Das war's – kein Node, kein Server, keine Installation, keine Internetverbindung nötig.

**Wichtig:** Den Ordner `webapp` nicht aus `KLR_FIBU` herausziehen. Die Materiallinks zeigen relativ auf die PDFs und Word-Dateien in `../KLR/` und `../FIBU/` und funktionieren sonst nicht mehr.

Falls oben eine gelbe Warnung erscheint („Dein Browser speichert hier nichts dauerhaft"), blockiert der Browser `localStorage` bei direkt geöffneten Dateien. Abhilfe:

- einen anderen Browser probieren (Chrome und Firefox funktionieren zuverlässig), **oder**
- den Ordner über einen lokalen Server öffnen, z. B. im Terminal:
  ```
  cd webapp
  python -m http.server 8000
  ```
  dann `http://localhost:8000` aufrufen, **oder**
- den Fortschritt regelmäßig über *Einstellungen → Als Datei exportieren* sichern.

---

## Die acht Bereiche

| Bereich | Was es tut |
|---|---|
| **Übersicht** | Fortschritt in Prozent, Tage bis zur Klausur, Aufgabenstatistik, der heutige Lerntag mit Direkteinstieg, Balken je Woche, Prioritätenliste für den Fall, dass die Zeit knapp wird |
| **Lernplan** | Die 4 Wochen als aufklappbares Akkordeon mit allen 28 Tagen. Kästchen links hakt ab, Klick auf die Zeile öffnet den Tag |
| **Tagesansicht** | Ausführliche Theorie zum Thema, Links zu den passenden Materialien, Knöpfe zu den Übungen des Tages, Blättern zu Vor- und Folgetag |
| **Übungen** | 28 Aufgabentypen, nach Wochen gruppiert, mit persönlicher Trefferquote je Typ |
| **Karteikarten** | 59 Karten in 9 Kategorien, filterbar; Klick deckt die Rückseite auf |
| **Formeln** | Das komplette Formelblatt aus dem Lernplan, 58 Formeln in 8 Gruppen |
| **Fehlerjournal** | Notizen nach Kategorie (Verständnislücke, Schema, Rechenfehler, Flüchtigkeit, Zeitproblem) – die Arbeitsgrundlage für den Fehleranalyse-Tag |
| **Timer** | Klausur-Stoppuhr mit Voreinstellungen 20/45/90/120 Minuten. Nach Ablauf läuft sie negativ weiter, damit du siehst, wie weit du über der Zeit lagst. Darunter die Klausurtaktik |

---

## Die Übungsaufgaben

Jede Aufgabe erscheint als **vollständiges Formular zum Ausfüllen** – so wie das Aufgabenblatt in der Klausur. Nichts muss vorher auf Papier abgeschrieben werden: Ergebnistabelle, Betriebsabrechnungsbogen und Kalkulationsschema stehen als leere Raster da, du trägst direkt ein. Insgesamt sind es **449 auszufüllende Felder** über alle 28 Aufgabentypen.

Jede Aufgabe wird bei **jedem Aufruf mit neuen Zufallszahlen** erzeugt – du kannst denselben Typ beliebig oft rechnen, ohne die Lösung auswendig zu können. Nach *Prüfen* wird jede Zelle einzeln grün oder rot markiert; ein Mouseover über ein rotes Feld zeigt den richtigen Wert. Bei Fehlern erscheint automatisch der **vollständige Rechenweg mit allen Zwischenschritten**.

**Klausurstreng geprüft.** Felder, die leer bleiben müssen, werden als Fehler gewertet, wenn du sie befüllst – genau das ist die eigentliche Prüfungsleistung bei der Ergebnistabelle. Die Rückmeldung trennt beides: „*x* von *y* Pflichtfeldern richtig" und, falls zutreffend, „*z* Felder befüllt, die leer bleiben müssen".

Zahlen dürfen deutsch (`1.234,56`) oder englisch (`1234.56`) eingegeben werden, mit oder ohne `€`/`%`. Die Toleranzen sind so gesetzt, dass **kaufmännisch auf zwei Nachkommastellen gerundete Zwischenwerte immer akzeptiert werden** – du darfst also so rechnen wie in der Klausur, Zeile für Zeile mit gerundeten Beträgen.

Beispiel Ergebnistabelle: 13 Kontenzeilen × 8 Spalten plus Summen-, Saldo- und Abschlusszeile, dazu die Abstimmung. 56 Pflichtfelder, 78 Felder müssen leer bleiben. Der Saldo gehört – wie in der Kontenform – jeweils auf die kleinere Seite.

| Woche | Aufgabentypen |
|---|---|
| **1** | Theoriefragen · Begriffe zuordnen (Aufwand ↔ Kosten) · Ergebnistabelle: Spaltenzuordnung · **Ergebnistabelle rechnen** · Kennzahlen |
| **2** | Kalkulatorische Abschreibung · Betriebsnotwendiges Kapital / kalk. Zinsen · Kalkulatorische Wagnisse · Kostenauflösung · Break-Even-Analyse · Wahl des Fertigungsverfahrens · Gewinnmaximum (nichtlinear) · **BAB-Zuschlagssätze** · Herstellkosten Erzeugung ↔ Umsatz · **Mehrstufiger BAB** · Maschinenstundensatz |
| **3** | **Zuschlagskalkulation vorwärts** · Rückwärtskalkulation · Differenzkalkulation · Äquivalenzziffernkalkulation · Deckungsbeitragsrechnung · Mehrstufige DBR · **Optimales Produktionsprogramm** |
| **4** | Preisuntergrenzen · Zusatzauftrag · Make-or-Buy · Starre Plankostenrechnung · **Flexible PKR / Abweichungsanalyse** |

**Fett** = die vier Prüfungsschwerpunkte, die laut Lernplan den größten Teil der Punkte abdecken.

---

## Termine anpassen

Unter *Einstellungen* lassen sich **erster Lerntag** und **Klausurtermin** frei setzen. Alle 28 Tage verschieben sich automatisch mit dem Startdatum, der Countdown richtet sich nach dem Klausurtermin.

Voreingestellt: Start **11.08.2026**, Klausur **08.09.2026**.

---

## Daten und Sicherung

Alles wird ausschließlich lokal im Browser gespeichert (`localStorage`, Schlüssel `klr_lernapp_v1`) – nichts verlässt deinen Rechner. Gespeichert werden: abgehakte Tage, Aufgabenstatistik, Fehlerjournal, Termine, Timer-Voreinstellung und Hell/Dunkel-Modus.

- **Export/Import** unter *Einstellungen* schreibt bzw. liest eine JSON-Datei – praktisch beim Browserwechsel oder als Sicherung.
- **Zurücksetzen** ist dreistufig möglich: nur die Häkchen, nur die Statistik, oder alles.
- Der Fortschritt hängt am Browser. Ein anderer Browser oder ein privates Fenster startet bei null.

---

## Aufbau

```
webapp/
├── index.html          Grundgerüst, alle Bereiche als <section>
├── README.md           diese Datei
├── css/
│   └── style.css       Dark Mode (umschaltbar über ◐ oben rechts)
└── js/
    ├── storage.js      localStorage, Datumsrechnung, Zahlenparser
    ├── gitter.js       Zellenhelfer für die Formulare (T, IN, NIX, SEL, Z, H, saldo)
    ├── plan.js         die 28 Lerntage mit Theorie + Materialverweise (MAT)
    ├── cards.js        Karteikarten (KARTEN) und Formelblatt (FORMELN)
    ├── generators.js   Aufgaben Woche 1 und 2
    ├── generators2.js  Aufgaben Woche 3 und 4 + AUFGABEN_META
    └── app.js          Oberfläche, Gitter-Rendering und Prüfung
```

Bewusst ohne Frameworks, ohne Build-Schritt und ohne ES-Module – nur so lässt sich die Seite direkt per `file://` öffnen. Reihenfolge der `<script>`-Tags in `index.html` daher nicht vertauschen.

---

## Anpassen

**Theorie eines Tages ändern:** in `plan.js` den passenden Eintrag suchen (`off: 0` = 11.08., `off: 27` = letzter Tag) und das Feld `theorie` bearbeiten. Erlaubt sind normales HTML plus die Klassen `formula` (Monospace-Block) und `hint` (gelb hervorgehobener Kasten).

**Karteikarte ergänzen:** in `cards.js` ein Objekt an `KARTEN` anhängen:
```js
{ k: "Kategorie", f: "Vorderseite", b: "Rückseite (HTML erlaubt)" }
```
Eine neue Kategorie erscheint automatisch als Filterknopf.

**Aufgabentyp ergänzen:** in `generators2.js` eine Funktion an `GEN` anhängen, die dieses Objekt zurückgibt:
```js
GEN.mein_typ = () => ({
  titel: "Überschrift",
  frage: "<p>Aufgabentext als HTML</p>",
  gitter: [{
    titel: "Mein Formular",
    hinweis: "optionaler Hinweis über der Tabelle",
    breit: true,                                  // waagerecht scrollbar
    kopf: [[ H('Position'), H('Betrag in €', 1, 1, 'num') ]],
    zeilen: [
      Z('Umsatzerlöse',    [ IN('a', 12000) ]),   // Pflichtfeld
      Z('− Fixkosten',     [ NIX('b') ]),         // muss LEER bleiben
      Z('= Ergebnis',      [ IN('c', 4000) ], 'erg')
    ]
  }],
  felder: [ { k:'e', label:'Entscheidung', type:'select', options:[…], sol:'…' } ],
  schritte: [ { t: "1. Schritt", b: "Rechenweg als Text" } ]
});
```
Zellenhelfer aus `gitter.js`: `T` (fester Text), `N` (feste Zahl), `IN` (Betrag), `INP` (Prozentwert), `INE` (Stück-/Einheitswert), `NIX` (muss leer bleiben), `SEL` (Auswahl), `X` (gesperrte Zelle). Zeilenklassen: `sum`, `erg`, `abschluss`. `saldoZellen(präfix, links, rechts)` erzeugt Summen-, Saldo- und Abschlusszeile für eine Kontenform.

Danach in `AUFGABEN_META` eintragen (`{ name, woche, prio }`) – dann taucht der Typ in der Übungsübersicht auf. Über das Feld `aufgaben: ['mein_typ']` in `plan.js` lässt er sich zusätzlich einem Lerntag zuordnen. Weitere Hilfen: `R.int/step/pick/shuffle` für Zufallszahlen, `nf()`/`eur()`/`pct()` fürs Formatieren.

---

## Geprüft

Die Rechenlogik wurde automatisiert verifiziert:

- 7.000 generierte Aufgaben (28 Typen × 250 Durchläufe) ohne Ausnahme, ohne `NaN`, mit eindeutigen Feldschlüsseln und zum Tabellenkopf passenden Zeilenbreiten
- Ergebnistabelle: Spaltensummen, Salden, Abschlusssummen und Abstimmung **unabhängig nachgerechnet**; zusätzlich wird geprüft, dass jede Kontenzeile nur eines der sechs zulässigen Belegungsmuster hat
- mehrstufiger BAB: Spaltensummen, Umlage der Hilfskostenstelle, Endsummen und die Zuschlagsbasen (Verwaltung und Vertrieb müssen auf den Herstellkosten des **Umsatzes** liegen)
- Kalkulation vorwärts und rückwärts: jede Stufe gegengerechnet, inklusive Proben, dass der Gewinn *vom Hundert* und Skonto/Rabatt *im Hundert* gerechnet sind
- optimales Produktionsprogramm: Rangfolge, Kapazität, und die Lösung schlägt 15.000 zufällig erzeugte Alternativprogramme. Aufgaben, bei denen die gelehrte Rangfolgemethode durch Rundungseffekte nicht exakt optimal wäre, werden gar nicht erst erzeugt
- Plankostenrechnung: `GA = BA + VA` hält in allen Durchläufen
- **Rundungsfestigkeit:** 400 Durchläufe simulieren, dass jeder Zwischenwert kaufmännisch auf zwei Stellen gerundet weiterverwendet wird – alle Folgewerte bleiben innerhalb der Toleranz
- alle 19 Materiallinks zeigen auf tatsächlich vorhandene Dateien
- Oberflächentest im simulierten Browser: alle 28 Tagesansichten, 44 Tabellen mit 450 Feldern ausgefüllt, alle 27 Musterlösungen als richtig gewertet, falsche Eingaben als falsch, fälschlich befüllte Leerfelder erkannt, gerundete Eingaben in 100 von 100 Fällen akzeptiert

---

## Zum Schluss

> **Wichtigste Regel des Lernplans:** KLR wird durch Rechnen gelernt, nicht durch Lesen. Rechne jede Aufgabe erst selbst zu Ende, bevor du die Lösung ansiehst. Wenn du an einem Tag zu wenig Zeit hast, streiche die Theorie – nie die Übung.

Die generierten Aufgaben ersetzen nicht das Rechnen der Originalaufgaben aus Skript, Vorlesungsunterlagen und Altklausur. Sie sind dafür da, dass du jeden Aufgabentyp so oft üben kannst, bis der Ablauf ohne Nachdenken sitzt.
