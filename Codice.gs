/**
 * Mensa — form genitori → foglio «Feedback menù mensa (Risposte)»
 * Dove va: quel foglio → Estensioni → Apps Script. Due file: Codice.gs (questo) e index.html.
 * Pubblicazione: Distribuisci → Nuova distribuzione → App web · Esegui come: me · Chi può accedere: Chiunque
 * L'URL che ne esce è già il form (lo serve doGet) E riceve le risposte (salva / doPost).
 */

const SCHEDA = 'Risposte dal sito';   // scheda separata da quella del vecchio Google Form
const AVVISA_EMAIL = '';              // la tua email per ricevere un avviso a ogni risposta (vuoto = niente avvisi)

// Serve la pagina del form
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('La mensa: dicci la tua')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// Chiamata dalla pagina (google.script.run.salva)
function salva(p) {
  p = p || {};
  if (p.sito) return { ok: true };                       // honeypot: bot, non salvo
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SCHEDA);
  if (!sh) {
    sh = ss.insertSheet(SCHEDA);
    sh.appendRow(['Data e ora', 'Voto (1-10)', 'Argomenti', 'Segnalazioni / criticità', 'Cosa funziona', 'Nome', 'Cellulare', 'Pagina']);
    sh.setFrozenRows(1);
    sh.getRange('1:1').setFontWeight('bold');
    sh.setColumnWidths(4, 2, 340);
  }
  const voto = Number(pulisci(p.voto));
  const riga = [
    new Date(),
    isNaN(voto) || !voto ? '' : voto,
    pulisci(p.argomenti),
    pulisci(p.criticita),
    pulisci(p.funziona),
    pulisci(p.nome),
    pulisci(p.telefono),
    pulisci(p.pagina)
  ];
  sh.appendRow(riga);

  if (AVVISA_EMAIL) {
    MailApp.sendEmail({
      to: AVVISA_EMAIL,
      subject: 'Mensa: nuova risposta (voto ' + riga[1] + ')',
      body: 'Voto: ' + riga[1] + '\nArgomenti: ' + riga[2] + '\n\nSegnalazioni:\n' + riga[3] + '\n\nCosa funziona:\n' + riga[4] +
            '\n\nNome: ' + riga[5] + '\nCellulare: ' + riga[6] + '\n\nFoglio: ' + ss.getUrl()
    });
  }
  return { ok: true };
}

// Riceve il form se la pagina è ospitata fuori da Google (fetch POST)
function doPost(e) {
  try {
    return json(salva((e && e.parameter) || {}));
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function pulisci(v) {
  let s = String(v == null ? '' : v).trim().slice(0, 4000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;                   // niente formule iniettate nel foglio
  return s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Prova dall'editor: seleziona testLocale → Esegui → guarda la scheda «Risposte dal sito»
function testLocale() {
  salva({ voto: '8', argomenti: 'Porzioni, Prezzo', criticita: 'riga di prova, cancellala', funziona: 'prova', nome: '', telefono: '', pagina: 'editor' });
}
