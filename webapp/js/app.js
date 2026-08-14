/* ============================================================
   app.js – Oberfläche und Ablaufsteuerung
   ============================================================ */

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let aktuelleAufgabe = null;   // { genId, data, geprueft }

/* ============================================================
   Start
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (S.theme === 'light') document.body.classList.add('light');
  bindeNavigation();
  renderKopf();
  renderDashboard();
  renderPlan();
  renderUebungsliste();
  renderKarten();
  renderFormeln();
  renderJournal();
  renderEinstellungen();
  timerAnzeigen();
  speicherWarnung();
});

/* Warnt, wenn der Browser das Speichern blockiert. */
function speicherWarnung() {
  if (SPEICHER_OK) return;
  const d = document.createElement('div');
  d.className = 'card';
  d.style.cssText = 'border-color:var(--warn);margin:0 20px';
  d.innerHTML = `<b style="color:var(--warn)">Achtung: Dein Browser speichert hier nichts dauerhaft.</b>
    <p style="margin:6px 0 0;font-size:13.5px">Häkchen und Notizen gelten nur für diese Sitzung. Abhilfe: die App über einen lokalen Server öffnen,
    einen anderen Browser probieren – oder deinen Stand regelmäßig über <b>Einstellungen → Als Datei exportieren</b> sichern.</p>`;
  document.querySelector('main').prepend(d);
}

function bindeNavigation() {
  $$('nav.tabs button').forEach(b => b.addEventListener('click', () => zeige(b.dataset.view)));
  $('#themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('light');
    S.theme = document.body.classList.contains('light') ? 'light' : 'dark';
    save();
  });
}

function zeige(view) {
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
  $$('nav.tabs button').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  if (window.scrollTo) window.scrollTo(0, 0);
}

/* ============================================================
   Kopfzeile
   ============================================================ */
function renderKopf() {
  const d = tageBis(S.klausur);
  const el = $('#countdown');
  if (d > 1) el.innerHTML = `Klausur in <b>${d} Tagen</b> · ${fmtDatumLang(parseISO(S.klausur))}`;
  else if (d === 1) el.innerHTML = `Klausur <b>morgen</b>`;
  else if (d === 0) el.innerHTML = `<b>Heute ist Klausur.</b> Viel Erfolg!`;
  else el.innerHTML = `Klausurtermin liegt zurück`;
}

/* ============================================================
   Dashboard
   ============================================================ */
function alleTage() {
  return PLAN.flatMap(w => w.tage.map(t => ({ ...t, woche: w.nr })));
}

function renderDashboard() {
  const tage = alleTage();
  const erledigt = tage.filter(t => S.done[t.off]).length;
  const proz = Math.round(erledigt * 100 / tage.length);
  const ht = heutigerTag();
  const dTage = tageBis(S.klausur);

  let vers = 0, rich = 0;
  Object.values(S.stats).forEach(s => { vers += s.versuche || 0; rich += s.richtig || 0; });
  const quote = vers ? Math.round(rich * 100 / vers) : 0;

  $('#dashStats').innerHTML = `
    <div class="stat"><div class="k">${proz} %</div><div class="l">Lernplan erledigt</div>
      <div class="bar${proz === 100 ? ' ok' : ''}"><i style="width:${proz}%"></i></div>
      <div class="l" style="text-transform:none;letter-spacing:0;margin-top:6px">${erledigt} von ${tage.length} Tagen</div></div>
    <div class="stat"><div class="k">${dTage >= 0 ? dTage : '–'}</div><div class="l">Tage bis zur Klausur</div>
      <div class="l" style="text-transform:none;letter-spacing:0;margin-top:6px">${fmtDatumLang(parseISO(S.klausur))}</div></div>
    <div class="stat"><div class="k">${vers}</div><div class="l">Gerechnete Aufgaben</div>
      <div class="l" style="text-transform:none;letter-spacing:0;margin-top:6px">${vers ? quote + ' % vollständig richtig' : 'noch keine Aufgabe gerechnet'}</div></div>
    <div class="stat"><div class="k">${S.journal.length}</div><div class="l">Einträge im Fehlerjournal</div>
      <div class="l" style="text-transform:none;letter-spacing:0;margin-top:6px">${S.journal.length ? 'zum Wiederholen' : 'noch nichts notiert'}</div></div>`;

  const box = $('#dashHeute');
  if (ht >= 0) {
    const t = tage.find(x => x.off === ht);
    box.innerHTML = `<div class="ddate">Heute · ${fmtDatumLang(datumFuer(ht))} · Woche ${t.woche}</div>
      <h2 style="margin:4px 0 6px">${esc(t.thema)}</h2>
      <div style="color:var(--text-dim);font-size:14px">${esc(t.kurz)}</div>
      <div class="row" style="margin-top:14px">
        <button class="btn" onclick="oeffneTag(${ht})">Zum Lerntag</button>
        ${t.aufgaben && t.aufgaben.length ? `<button class="btn ghost" onclick="starteAufgabe('${t.aufgaben[0]}')">Übung starten</button>` : ''}
        <button class="btn ghost" onclick="toggleTag(${ht});renderDashboard();renderPlan()">${S.done[ht] ? 'Als offen markieren' : 'Als erledigt abhaken'}</button>
      </div>`;
  } else {
    const diff = Math.round((heute() - parseISO(S.start)) / 86400000);
    box.innerHTML = diff < 0
      ? `<p>Der Lernplan startet am <b>${fmtDatumLang(parseISO(S.start))}</b>, also in ${-diff} Tagen. Du kannst schon jetzt in den Übungen stöbern oder das Startdatum in den Einstellungen anpassen.</p>`
      : `<p>Der geplante Zeitraum ist abgeschlossen. Wiederhole gezielt über die Übungen und dein Fehlerjournal – oder verschiebe das Startdatum in den Einstellungen.</p>`;
  }

  $('#dashWochen').innerHTML = PLAN.map(w => {
    const e = w.tage.filter(t => S.done[t.off]).length;
    const p = Math.round(e * 100 / w.tage.length);
    return `<div class="stat"><div style="font-weight:600;font-size:14px">Woche ${w.nr}</div>
      <div style="font-size:12.5px;color:var(--text-dim);margin:3px 0 8px;min-height:34px">${esc(w.titel)}</div>
      <div class="bar${p === 100 ? ' ok' : ''}"><i style="width:${p}%"></i></div>
      <div class="l" style="margin-top:6px">${e}/${w.tage.length} Tage</div></div>`;
  }).join('');

  $('#dashPrio').innerHTML = `
    <p style="margin-top:0">Diese vier Aufgabentypen decken erfahrungsgemäß den größten Teil der Punkte ab. Wenn die Zeit knapp wird, in dieser Reihenfolge:</p>
    <ol style="margin:0 0 10px;padding-left:20px;line-height:2">
      <li><b>Ergebnistabelle</b> <button class="btn sm ghost" onclick="starteAufgabe('ergebnistabelle')">rechnen</button></li>
      <li><b>BAB und Zuschlagskalkulation</b> <button class="btn sm ghost" onclick="starteAufgabe('bab_mehrstufig')">rechnen</button></li>
      <li><b>Optimales Produktionsprogramm</b> <button class="btn sm ghost" onclick="starteAufgabe('optimales_programm')">rechnen</button></li>
      <li><b>Abweichungsanalyse Plankostenrechnung</b> <button class="btn sm ghost" onclick="starteAufgabe('pkr_flexibel')">rechnen</button></li>
    </ol>`;
}

/* ============================================================
   Lernplan
   ============================================================ */
function renderPlan() {
  const ht = heutigerTag();
  $('#planListe').innerHTML = PLAN.map(w => {
    const e = w.tage.filter(t => S.done[t.off]).length;
    const offen = w.tage.some(t => t.off === ht) || (ht < 0 && w.nr === 1);
    const von = fmtDatum(datumFuer(w.tage[0].off)), bis = fmtDatum(datumFuer(w.tage[w.tage.length - 1].off));
    return `<section class="week${offen ? ' open' : ''}">
      <header onclick="this.parentNode.classList.toggle('open')">
        <span class="chev">▶</span>
        <div style="flex:1">
          <div class="wtitle">Woche ${w.nr} · ${esc(w.titel)}</div>
          <div class="wmeta">${von} – ${bis} · ${e}/${w.tage.length} Tage erledigt</div>
        </div>
        <div class="bar" style="width:90px;margin:0"><i style="width:${Math.round(e * 100 / w.tage.length)}%"></i></div>
      </header>
      <div class="wgoal"><b>Ziel:</b> ${esc(w.ziel)}</div>
      <div class="days">${w.tage.map(t => tagZeile(t, ht)).join('')}</div>
    </section>`;
  }).join('');
}

function tagZeile(t, ht) {
  const d = datumFuer(t.off);
  const cls = (S.done[t.off] ? ' done' : '') + (t.off === ht ? ' today' : '');
  return `<div class="day${cls}" onclick="oeffneTag(${t.off})">
    <div class="chk" onclick="event.stopPropagation();toggleTag(${t.off});renderPlan();renderDashboard()">✓</div>
    <div class="dmain">
      <div class="ddate">Tag ${t.off + 1} · ${fmtDatum(d)}${t.off === ht ? ' · HEUTE' : ''}</div>
      <div class="dtitle">${esc(t.thema)}</div>
      <div class="dtags">
        ${t.puffer ? '<span class="tag puffer">Puffer</span>' : ''}
        ${t.prio ? '<span class="badge-prio">Prüfungsschwerpunkt</span>' : ''}
        ${(t.aufgaben || []).length ? `<span class="tag ue">${t.aufgaben.length} Übung${t.aufgaben.length > 1 ? 'en' : ''}</span>` : ''}
        ${(t.material || []).length ? `<span class="tag">${t.material.length} Material${t.material.length > 1 ? 'ien' : ''}</span>` : ''}
      </div>
    </div></div>`;
}

function toggleTag(off) {
  if (S.done[off]) delete S.done[off]; else S.done[off] = true;
  save();
}

/* ============================================================
   Tagesansicht
   ============================================================ */
function oeffneTag(off) {
  const t = alleTage().find(x => x.off === off);
  if (!t) return;
  const d = datumFuer(off);
  $('#tagInhalt').innerHTML = `
    <button class="btn ghost sm back" onclick="zeige('plan')">← Zurück zum Lernplan</button>
    <div class="ddate">Tag ${off + 1} von 28 · ${fmtDatumLang(d)} · Woche ${t.woche}</div>
    <h1>${esc(t.thema)}</h1>
    <p class="sub">${esc(t.kurz)}</p>
    <div class="row" style="margin-bottom:20px">
      <button class="btn${S.done[off] ? ' ghost' : ''}" onclick="toggleTag(${off});oeffneTag(${off});renderPlan();renderDashboard()">
        ${S.done[off] ? '✓ Erledigt – rückgängig machen' : 'Tag als erledigt abhaken'}</button>
      ${off > 0 ? `<button class="btn ghost sm" onclick="oeffneTag(${off - 1})">← Vortag</button>` : ''}
      ${off < 27 ? `<button class="btn ghost sm" onclick="oeffneTag(${off + 1})">Folgetag →</button>` : ''}
    </div>
    <div class="card theory">${t.theorie}</div>
    ${(t.material || []).length ? `<div class="card"><h3 style="margin-top:0">Material zu diesem Tag</h3>
      <ul class="matlist">${t.material.map(m => `<li><a href="${m.file}" target="_blank"><span class="ic">↗</span>${esc(m.name)}</a></li>`).join('')}</ul>
      <p style="font-size:12.5px;color:var(--text-faint);margin:10px 0 0">Öffnet die Datei aus deinem KLR_FIBU-Ordner. Manche Browser laden .docx- und .doc-Dateien herunter, statt sie anzuzeigen.</p></div>` : ''}
    ${(t.aufgaben || []).length ? `<div class="card"><h3 style="margin-top:0">Übungsaufgaben für heute</h3>
      <div class="row">${t.aufgaben.map(a => `<button class="btn" onclick="starteAufgabe('${a}')">${esc((AUFGABEN_META[a] || {}).name || a)}</button>`).join('')}</div>
      <p style="font-size:12.5px;color:var(--text-faint);margin:12px 0 0">Jede Aufgabe wird bei jedem Aufruf mit neuen Zahlen erzeugt – du kannst sie beliebig oft rechnen.</p></div>`
      : `<div class="card"><p class="empty" style="margin:0">Für diesen Tag ist keine generierte Übung vorgesehen – arbeite mit den Materialien bzw. der Altklausur.</p></div>`}`;
  zeige('tag');
}

/* ============================================================
   Übungsübersicht
   ============================================================ */
function renderUebungsliste() {
  const nachWoche = { 1: [], 2: [], 3: [], 4: [] };
  Object.entries(AUFGABEN_META).forEach(([id, m]) => nachWoche[m.woche].push([id, m]));
  $('#uebungsListe').innerHTML = [1, 2, 3, 4].map(w => `
    <h3>Woche ${w} · ${esc(PLAN[w - 1].titel)}</h3>
    <div class="grid c2">${nachWoche[w].map(([id, m]) => {
      const st = S.stats[id];
      return `<div class="card" style="margin:0;cursor:pointer" onclick="starteAufgabe('${id}')">
        <div style="font-weight:600">${esc(m.name)} ${m.prio ? '<span class="badge-prio">Schwerpunkt</span>' : ''}</div>
        <div style="font-size:12.5px;color:var(--text-dim);margin-top:5px">
          ${st ? `${st.versuche}× gerechnet · ${Math.round((st.felderRichtig || 0) * 100 / Math.max(1, st.felderGesamt || 1))} % der Felder richtig` : 'noch nicht gerechnet'}
        </div></div>`;
    }).join('')}</div>`).join('');
}

/* ============================================================
   Aufgabe anzeigen
   ============================================================ */
function starteAufgabe(genId) {
  const gen = GEN[genId];
  if (!gen) { alert('Aufgabentyp nicht gefunden: ' + genId); return; }
  aktuelleAufgabe = { genId, data: gen(), geprueft: false };
  zeichneAufgabe();
  zeige('uebung');
}

/* Alle Eingabezellen der aktuellen Aufgabe (Gitter + Einzelfelder) */
function alleZellen() {
  const out = [];
  ((aktuelleAufgabe.data.gitter) || []).forEach(g =>
    g.zeilen.forEach(z => z.zellen.forEach(c => { if (c.k) out.push(c); })));
  return out;
}

function zeichneAufgabe() {
  const { genId, data } = aktuelleAufgabe;
  const meta = AUFGABEN_META[genId] || { name: data.titel };
  const zellen = alleZellen();
  const pflicht = zellen.filter(c => c.sol !== null).length + (data.felder || []).length;

  $('#aufgabeInhalt').innerHTML = `
    <button class="btn ghost sm back" onclick="zeige('uebungen')">← Zurück zur Aufgabenübersicht</button>
    <h1>${esc(data.titel)}</h1>
    <p class="sub">${esc(meta.name)}${meta.prio ? ' · Prüfungsschwerpunkt' : ''} · Zahlen werden bei jedem Aufruf neu erzeugt</p>
    <div class="card task-q">${data.frage}</div>
    ${(data.gitter || []).map(gitterHtml).join('')}
    ${(data.felder || []).length ? `<div class="card"><h3 style="margin-top:0">Beurteilung</h3>
      <div class="answers">${data.felder.map(feldHtml).join('')}</div></div>` : ''}
    ${pflicht ? `<div class="card"><div class="row">
        <button class="btn" onclick="pruefeAufgabe()">Prüfen</button>
        <button class="btn ghost" onclick="zeigeLoesung()">Lösungsweg anzeigen</button>
        <button class="btn ghost" onclick="starteAufgabe('${genId}')">Neue Zahlen</button>
        <button class="btn ghost" onclick="leereGitter()">Eingaben löschen</button>
        <span id="score" class="scorebadge" style="display:none"></span>
      </div>
      <p style="font-size:12.5px;color:var(--text-faint);margin:12px 0 0">
        ${pflicht} auszufüllende Felder. Mit <b>Tab</b> springst du zum nächsten. Zahlen deutsch (1.234,56) oder englisch (1234.56) – erst am Ende runden.
        <b>Klausurstreng:</b> Felder, die leer bleiben müssen, werden als Fehler gewertet, wenn du sie befüllst.</p>
      </div>`
      : `<div class="card"><div class="row">
        <button class="btn" onclick="zeigeLoesung()">Musterantwort anzeigen</button>
        <button class="btn ghost" onclick="starteAufgabe('${genId}')">Nächste Frage</button></div></div>`}
    <div id="loesung"></div>
    <div class="card"><h3 style="margin-top:0">Fehler notieren</h3>
      <div class="row">
        <input type="text" id="jNotiz" placeholder="Was ist schiefgegangen? (z. B. VwGKZ auf HK der Erzeugung bezogen)" style="flex:1;min-width:240px">
        <select id="jKat" style="width:auto">
          <option>Verständnislücke</option><option>Schema nicht sicher</option>
          <option>Rechenfehler</option><option>Flüchtigkeitsfehler</option><option>Zeitproblem</option>
        </select>
        <button class="btn ghost" onclick="journalAusAufgabe(this)">Ins Journal</button>
      </div></div>`;
}

function gitterHtml(g) {
  const kopf = (g.kopf || []).map(r => '<tr>' + r.map(h =>
    `<th${h.cs > 1 ? ` colspan="${h.cs}"` : ''}${h.rs > 1 ? ` rowspan="${h.rs}"` : ''}${h.cls ? ` class="${h.cls}"` : ''}>${esc(h.t)}</th>`).join('') + '</tr>').join('');
  const body = g.zeilen.map(z =>
    `<tr${z.cls ? ` class="${z.cls}"` : ''}><th class="rowlab">${esc(z.label)}</th>${z.zellen.map(zelleHtml).join('')}</tr>`).join('');
  return `<div class="card">
    <h3 style="margin-top:0">${esc(g.titel)}</h3>
    ${g.hinweis ? `<p class="ghinweis">${esc(g.hinweis)}</p>` : ''}
    <div class="gwrap"><table class="gitter${g.breit ? ' breit' : ''}">
      ${kopf ? '<thead>' + kopf + '</thead>' : ''}<tbody>${body}</tbody></table></div></div>`;
}

function zelleHtml(c) {
  if (c.x) return '<td class="gesperrt"></td>';
  if (c.k && c.opts) return `<td class="gsel"><select id="f_${c.k}">
    <option value=""></option>${c.opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></td>`;
  if (c.k) return `<td class="gin"><input type="text" id="f_${c.k}" inputmode="decimal" autocomplete="off" spellcheck="false"></td>`;
  return `<td${c.cls ? ` class="${c.cls}"` : ''}>${c.t !== undefined ? esc(c.t) : ''}</td>`;
}

function feldHtml(fd) {
  if (fd.type === 'select') {
    return `<div class="ansfield" id="fw_${fd.k}">
      <label class="fl">${esc(fd.label)}</label>
      <select id="f_${fd.k}"><option value="">– bitte wählen –</option>
        ${fd.options.map(o => `<option>${esc(o)}</option>`).join('')}</select>
      <div class="fb"></div></div>`;
  }
  return `<div class="ansfield" id="fw_${fd.k}">
    <label class="fl">${esc(fd.label)}${fd.unit ? ' <span style="color:var(--text-faint)">in ' + esc(fd.unit) + '</span>' : ''}</label>
    <input type="text" id="f_${fd.k}" inputmode="decimal" autocomplete="off">
    <div class="fb"></div></div>`;
}

function leereGitter() {
  $$('#aufgabeInhalt input, #aufgabeInhalt select').forEach(el => {
    if (el.id && el.id.indexOf('f_') === 0) { el.value = ''; el.classList.remove('ok', 'bad'); el.title = ''; }
  });
  $$('#aufgabeInhalt .ansfield').forEach(w => { w.classList.remove('correct', 'wrong'); const f = w.querySelector('.fb'); if (f) f.textContent = ''; });
  const sc = $('#score'); if (sc) sc.style.display = 'none';
}

/* ============================================================
   Klausurstrenge Prüfung
   ============================================================ */
function pruefeAufgabe() {
  const { genId, data } = aktuelleAufgabe;
  let pflicht = 0, richtig = 0, offen = 0, falschBefuellt = 0;

  const zeigeZahl = sol => nf(sol, Number.isInteger(sol) ? 0 : 2);

  alleZellen().forEach(c => {
    const el = $('#f_' + c.k);
    if (!el) return;
    el.classList.remove('ok', 'bad');
    el.title = '';
    const roh = (el.value || '').trim();

    if (c.opts) {
      if (c.sol === null) { if (roh) { el.classList.add('bad'); el.title = 'Dieses Feld muss leer bleiben'; falschBefuellt++; } return; }
      pflicht++;
      if (!roh) { offen++; return; }
      if (roh === c.sol) { el.classList.add('ok'); richtig++; }
      else { el.classList.add('bad'); el.title = 'Richtig: ' + c.sol; }
      return;
    }

    if (c.sol === null) {
      if (roh) { el.classList.add('bad'); el.title = 'Dieses Feld muss leer bleiben'; falschBefuellt++; }
      return;
    }

    pflicht++;
    const v = parseZahl(roh);
    if (isNaN(v)) { offen++; el.title = 'noch nicht ausgefüllt'; return; }
    if (Math.abs(v - c.sol) <= (c.tol || 0.51)) { el.classList.add('ok'); richtig++; }
    else { el.classList.add('bad'); el.title = 'Richtig: ' + zeigeZahl(c.sol); }
  });

  (data.felder || []).forEach(fd => {
    const el = $('#f_' + fd.k), wrap = $('#fw_' + fd.k);
    if (!el || !wrap) return;
    const fb = wrap.querySelector('.fb');
    wrap.classList.remove('correct', 'wrong');
    pflicht++;
    const roh = (el.value || '').trim();
    if (!roh) { fb.textContent = 'noch nicht beantwortet'; offen++; return; }
    const ok = fd.type === 'select'
      ? roh === fd.sol
      : Math.abs(parseZahl(roh) - fd.sol) <= (fd.tol || 0.51);
    if (ok) { wrap.classList.add('correct'); fb.textContent = 'richtig'; richtig++; }
    else { wrap.classList.add('wrong'); fb.textContent = 'falsch – richtig: ' + (fd.type === 'select' ? fd.sol : zeigeZahl(fd.sol)); }
  });

  const sc = $('#score');
  sc.style.display = '';
  sc.innerHTML = `<b>${richtig} von ${pflicht}</b> Pflichtfeldern richtig`
    + (offen ? ` · ${offen} noch offen` : '')
    + (falschBefuellt ? ` · <span style="color:var(--err)">${falschBefuellt} Feld${falschBefuellt > 1 ? 'er' : ''} befüllt, das leer bleiben muss</span>` : '');
  sc.style.borderColor = (richtig === pflicht && !falschBefuellt) ? 'var(--ok)' : (richtig === 0 ? 'var(--err)' : 'var(--warn)');

  if (!aktuelleAufgabe.geprueft) {
    aktuelleAufgabe.geprueft = true;
    const st = S.stats[genId] || { versuche: 0, richtig: 0, felderGesamt: 0, felderRichtig: 0 };
    st.versuche++; st.felderGesamt += pflicht; st.felderRichtig += richtig;
    if (richtig === pflicht && !falschBefuellt) st.richtig++;
    S.stats[genId] = st;
    save();
    renderDashboard(); renderUebungsliste();
  }
  if (richtig < pflicht || falschBefuellt) zeigeLoesung();
}

function zeigeLoesung() {
  const { data } = aktuelleAufgabe;
  $('#loesung').innerHTML = `<div class="card"><h3 style="margin-top:0">Lösungsweg Schritt für Schritt</h3>
    <div class="steps">${data.schritte.map(s => `<div class="step"><div class="st">${esc(s.t)}</div><div class="sb">${esc(s.b)}</div></div>`).join('')}</div></div>`;
  const el = $('#loesung');
  if (el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function journalAusAufgabe(btn) {
  const txt = $('#jNotiz').value.trim();
  if (!txt) { $('#jNotiz').focus(); return; }
  const meta = AUFGABEN_META[aktuelleAufgabe.genId] || {};
  S.journal.unshift({
    id: Date.now(), datum: toISO(heute()),
    thema: meta.name || aktuelleAufgabe.data.titel,
    kategorie: $('#jKat').value, text: txt
  });
  save();
  $('#jNotiz').value = '';
  renderJournal(); renderDashboard();
  if (btn) { const alt = btn.textContent; btn.textContent = '✓ Gespeichert'; setTimeout(() => btn.textContent = alt, 1600); }
}

/* ============================================================
   Karteikarten
   ============================================================ */
let kartenSet = [], kartenPos = 0, kartenOffen = false;

function renderKarten() {
  const kats = ['Alle', ...Array.from(new Set(KARTEN.map(k => k.k)))];
  $('#kartenFilter').innerHTML = kats.map(k =>
    `<button class="btn sm ${k === 'Alle' ? '' : 'ghost'}" data-kat="${esc(k)}" onclick="waehleKategorie('${esc(k)}')">${esc(k)}</button>`).join('');
  waehleKategorie('Alle');
}

function waehleKategorie(kat) {
  $$('#kartenFilter button').forEach(b => b.classList.toggle('ghost', b.dataset.kat !== kat));
  kartenSet = (kat === 'Alle' ? KARTEN.slice() : KARTEN.filter(k => k.k === kat)).sort(() => Math.random() - 0.5);
  kartenPos = 0; kartenOffen = false;
  zeichneKarte();
}

function zeichneKarte() {
  if (!kartenSet.length) { $('#kartenBox').innerHTML = '<p class="empty">Keine Karten in dieser Kategorie.</p>'; return; }
  const k = kartenSet[kartenPos];
  $('#kartenBox').innerHTML = `
    <div class="flash" onclick="kartenOffen=!kartenOffen;zeichneKarte()">
      <div>
        <div class="tag" style="margin-bottom:12px;display:inline-block">${esc(k.k)}</div>
        <div class="front">${esc(k.f)}</div>
        ${kartenOffen ? `<div class="back">${k.b}</div>` : '<div class="tapme">Klicken zum Aufdecken</div>'}
      </div>
    </div>
    <div class="row" style="margin-top:12px;justify-content:space-between">
      <button class="btn ghost sm" onclick="karteWechseln(-1)">← Zurück</button>
      <span style="font-size:13px;color:var(--text-dim)">Karte ${kartenPos + 1} von ${kartenSet.length}</span>
      <button class="btn sm" onclick="karteWechseln(1)">Weiter →</button>
    </div>`;
}

function karteWechseln(d) {
  kartenPos = (kartenPos + d + kartenSet.length) % kartenSet.length;
  kartenOffen = false;
  zeichneKarte();
}

/* ============================================================
   Formelblatt
   ============================================================ */
function renderFormeln() {
  $('#formelListe').innerHTML = FORMELN.map(g => `<div class="card">
    <h3 style="margin-top:0">${esc(g.g)}</h3>
    <table class="dt"><tbody>${g.items.map(it =>
      `<tr><td style="width:40%">${esc(it[0])}</td><td style="font-family:var(--mono);font-size:13px">${esc(it[1])}</td></tr>`).join('')}</tbody></table>
    </div>`).join('');
}

/* ============================================================
   Fehlerjournal
   ============================================================ */
function renderJournal() {
  const box = $('#journalListe');
  if (!S.journal.length) { box.innerHTML = '<p class="empty">Noch keine Einträge. Notiere hier nach jeder Übung, was schiefgegangen ist – am Tag der Fehleranalyse arbeitest du diese Liste durch.</p>'; return; }
  const nachKat = {};
  S.journal.forEach(j => { (nachKat[j.kategorie] = nachKat[j.kategorie] || []).push(j); });
  box.innerHTML = Object.entries(nachKat).map(([kat, eintraege]) => `
    <h3>${esc(kat)} <span class="tag">${eintraege.length}</span></h3>
    ${eintraege.map(j => `<div class="jrow">
      <button class="jdel" onclick="journalLoeschen(${j.id})" title="Eintrag löschen">×</button>
      <div>${esc(j.text)}</div>
      <div class="jmeta">${esc(j.thema)} · ${fmtDatumLang(parseISO(j.datum))}</div>
    </div>`).join('')}`).join('');
}

function journalNeu() {
  const t = $('#jnText').value.trim();
  if (!t) { $('#jnText').focus(); return; }
  S.journal.unshift({ id: Date.now(), datum: toISO(heute()), thema: $('#jnThema').value.trim() || 'Allgemein', kategorie: $('#jnKat').value, text: t });
  save(); $('#jnText').value = ''; $('#jnThema').value = '';
  renderJournal(); renderDashboard();
}
function journalLoeschen(id) {
  S.journal = S.journal.filter(j => j.id !== id);
  save(); renderJournal(); renderDashboard();
}

/* ============================================================
   Timer
   ============================================================ */
let tState = { rest: 0, lauf: false, iv: null };

function timerAnzeigen() {
  if (!tState.rest) tState.rest = (S.timerMin || 45) * 60;
  const v = Math.abs(tState.rest);
  $('#timerDisplay').textContent = (tState.rest < 0 ? '−' : '') + String(Math.floor(v / 60)).padStart(2, '0') + ':' + String(v % 60).padStart(2, '0');
  $('#timerDisplay').classList.toggle('over', tState.rest <= 0);
  $('#btnTimer').textContent = tState.lauf ? 'Pause' : 'Start';
}

function timerToggle() {
  tState.lauf = !tState.lauf;
  if (tState.lauf) tState.iv = setInterval(() => { tState.rest--; timerAnzeigen(); }, 1000);
  else clearInterval(tState.iv);
  timerAnzeigen();
}
function timerReset() {
  clearInterval(tState.iv); tState.lauf = false;
  const m = parseInt($('#timerMin').value, 10);
  tState.rest = (isFinite(m) && m > 0 ? m : 45) * 60;
  S.timerMin = isFinite(m) && m > 0 ? m : 45; save();
  timerAnzeigen();
}
function timerSet(m) { $('#timerMin').value = m; timerReset(); }

/* ============================================================
   Einstellungen
   ============================================================ */
function renderEinstellungen() {
  $('#setStart').value = S.start;
  $('#setKlausur').value = S.klausur;
  $('#timerMin').value = S.timerMin || 45;
}

function speichereEinstellungen() {
  const s = $('#setStart').value, k = $('#setKlausur').value;
  if (s) S.start = s;
  if (k) S.klausur = k;
  save();
  renderKopf(); renderDashboard(); renderPlan();
  const b = $('#btnSetSave'); b.textContent = '✓ Gespeichert';
  setTimeout(() => b.textContent = 'Termine speichern', 1600);
}

function alleTageZuruecksetzen() {
  if (!confirm('Alle Häkchen im Lernplan zurücksetzen? Fehlerjournal und Statistik bleiben erhalten.')) return;
  S.done = {}; save(); renderPlan(); renderDashboard();
}
function statistikZuruecksetzen() {
  if (!confirm('Aufgabenstatistik zurücksetzen?')) return;
  S.stats = {}; save(); renderUebungsliste(); renderDashboard();
}
function allesZuruecksetzen() {
  if (!confirm('WIRKLICH alles löschen? Fortschritt, Statistik und Fehlerjournal gehen verloren.')) return;
  resetAll();
  renderKopf(); renderDashboard(); renderPlan(); renderUebungsliste(); renderJournal(); renderEinstellungen();
}

function exportieren() {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'klr-lernfortschritt-' + toISO(heute()) + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
}

function importieren(input) {
  const file = input.files[0];
  if (!file) return;
  const fr = new FileReader();
  fr.onload = () => {
    try {
      S = Object.assign(JSON.parse(JSON.stringify(DEFAULTS)), JSON.parse(fr.result));
      save();
      renderKopf(); renderDashboard(); renderPlan(); renderUebungsliste(); renderJournal(); renderEinstellungen();
      alert('Fortschritt erfolgreich geladen.');
    } catch (e) { alert('Die Datei konnte nicht gelesen werden.'); }
  };
  fr.readAsText(file);
  input.value = '';
}
