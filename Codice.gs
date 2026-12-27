
Editor
Codice.gs
Index.html
.

12345678910111213141516171819202122232425262728293031323334
const SPREADSHEET_ID = '1YzLwn_KqJa_BM_hAo91ChpLBfze2tdVGsWamSygB4cU';
const SHEET_NAME = 'Database_Unificato';
const MAX_RESULTS = 50;

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Archivio Reduci 1945')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}


Progetto senza titolo - Editor progetto - Apps Script
