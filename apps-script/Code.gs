// Deploy as a web app: execute as owner, access "Anyone".
function doPost(event) {
  const data = event.parameter;
  const name = String(data.name || '').trim().replace(/\s+/g, ' ');
  const answers = ['Да, планирую быть!', 'Пока не могу сказать точно', 'К сожалению, не смогу'];
  const validName = /^(?:\p{L}+(?:-\p{L}+)* ){2}\p{L}+(?:-\p{L}+)*$/u;
  if (!validName.test(name) || name.length > 150 || !answers.includes(data.attendance) ||
      !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(data.id || '')) {
    return json({ error: 'invalid' });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sheet = SpreadsheetApp.openById('1LejTq7Jn6wc1d6R2P639eUCuZZ-8rfpt7JCSojI9jtc')
      .getSheetById(1121520034);
    const lastRow = sheet.getLastRow();
    if (!lastRow) sheet.appendRow(['Дата и время ответа', 'ФИО', 'Участие', 'ID отправки']);
    const duplicate = lastRow && sheet.getRange(1, 4, lastRow, 1)
      .createTextFinder(data.id).matchEntireCell(true).findNext();
    if (!duplicate) sheet.appendRow([new Date(), name, data.attendance, data.id]);
    SpreadsheetApp.flush();
    return json({ id: data.id });
  } finally {
    lock.releaseLock();
  }
}

function json(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
