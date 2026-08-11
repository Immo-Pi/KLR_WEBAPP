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
 
Jede Aufgabe wird bei **jedem Aufruf mit neuen Zufallszahlen** erzeugt – du kannst denselben Typ beliebig oft rechnen, ohne die Lösung auswendig zu können. Nach *Prüfen* wird jedes Feld einzeln als richtig oder falsch markiert; bei Fehlern erscheint automatisch der **vollständige Rechenweg mit allen Zwischenschritten**.
 
Zahlen dürfen deutsch (`1.234,56`) oder englisch (`1234.56`) eingegeben werden, mit oder ohne `€`/`%`. Rundungstoleranzen sind eingebaut – runde also erst am Ende.
 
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
    ├── plan.js         die 28 Lerntage mit Theorie + Materialverweise (MAT)
    ├── cards.js        Karteikarten (KARTEN) und Formelblatt (FORMELN)
    ├── generators.js   die 28 Aufgabengeneratoren (GEN) + AUFGABEN_META
    └── app.js          Oberfläche und Ablaufsteuerung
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
 
**Aufgabentyp ergänzen:** in `generators.js` eine Funktion an `GEN` anhängen, die dieses Objekt zurückgibt:
```js
GEN.mein_typ = () => ({
  titel:   "Überschrift",
  frage:   "<p>Aufgabentext als HTML</p>",
  felder:  [ f('k1', 'Beschriftung', loesungswert, '€') ],   // oder Auswahlfeld:
            // { k:'k2', label:'…', type:'select', options:[…], sol:'…' }
  schritte: [ { t: "1. Schritt", b: "Rechenweg als Text" } ]
});
```
Danach in `AUFGABEN_META` eintragen (`{ name, woche, prio }`) – dann taucht der Typ in der Übungsübersicht auf. Über das Feld `aufgaben: ['mein_typ']` in `plan.js` lässt er sich zusätzlich einem Lerntag zuordnen. Hilfsfunktionen: `R.int/step/pick/shuffle` für Zufallszahlen, `f()`/`fp()`/`fs()` für Felder, `nf()`/`eur()`/`pct()` fürs Formatieren, `tbl()` für Tabellen.
 
---
 
## Geprüft
 
Die Rechenlogik wurde automatisiert verifiziert, bevor die App fertig war:
 
- 8.400 generierte Aufgaben (28 Typen × 300 Durchläufe) ohne Ausnahme, ohne `NaN` und mit plausiblen Wertebereichen
- Ergebnistabelle, mehrstufiger BAB, Kalkulationskette, Äquivalenzziffern, optimales Produktionsprogramm und Abweichungsanalyse wurden **unabhängig nachgerechnet** – nicht nur gegen sich selbst geprüft
- die Abstimmungen halten in allen Durchläufen: `Gesamtergebnis = neutrales Ergebnis + Betriebsergebnis` und `GA = BA + VA`
- das optimale Produktionsprogramm schlägt 12.000 zufällig erzeugte Alternativprogramme
- die Kalkulation wurde rückwärts gegengerechnet, um den klassischen „im Hundert"-Fehler auszuschließen
- alle 19 Materiallinks zeigen auf tatsächlich vorhandene Dateien
- Oberflächentest im simulierten Browser: alle 28 Tagesansichten, alle 27 Musterlösungen werden als richtig gewertet, falsche Eingaben als falsch, 11 Zahlenformate, Karteikarten, Journal, Timer, Terminverschiebung und Speicherung
---
 
## Zum Schluss
 
> **Wichtigste Regel des Lernplans:** KLR wird durch Rechnen gelernt, nicht durch Lesen. Rechne jede Aufgabe erst selbst zu Ende, bevor du die Lösung ansiehst. Wenn du an einem Tag zu wenig Zeit hast, streiche die Theorie – nie die Übung.
 
Die generierten Aufgaben ersetzen nicht das Rechnen der Originalaufgaben aus Skript, Vorlesungsunterlagen und Altklausur. Sie sind dafür da, dass du jeden Aufgabentyp so oft üben kannst, bis der Ablauf ohne Nachdenken sitzt.
