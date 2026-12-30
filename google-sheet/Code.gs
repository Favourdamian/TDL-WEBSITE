// Copies bookings from The Damian Label website into this Google Sheet.
// Setup: paste the key below, save, choose "setup" at the top and click Run.
const SITE = "https://www.thedamianlabel.com";
const KEY = "PASTE_GOOGLE_SHEET_KEY_HERE";
const TAB = "Bookings";

// Run once. Copies everything now, then again every 10 minutes.
function setup() {
  syncBookings();
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === "syncBookings")
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("syncBookings").timeBased().everyMinutes(10).create();
}

// Updates known bookings and adds new ones. Never removes a row, so orders deleted
// in the owner portal stay here. Your own columns to the right are left alone.
function syncBookings() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    const response = UrlFetchApp.fetch(SITE + "/api/sheet-export", {
      headers: { Authorization: "Bearer " + KEY.trim() },
      muteHttpExceptions: true
    });
    if (response.getResponseCode() !== 200) {
      throw new Error("The website answered " + response.getResponseCode() + ": " + response.getContentText().slice(0, 200));
    }
    const data = JSON.parse(response.getContentText());
    const width = data.headers.length;

    const file = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = file.getSheetByName(TAB) || file.insertSheet(TAB);
    if (sheet.getMaxColumns() < width) sheet.insertColumnsAfter(sheet.getMaxColumns(), width - sheet.getMaxColumns());
    sheet.getRange(1, 1, 1, width).setValues([data.headers]).setFontWeight("bold");
    sheet.setFrozenRows(1);

    const last = sheet.getLastRow();
    const rowOf = {};
    if (last > 1) {
      sheet.getRange(2, 1, last - 1, 1).getValues().forEach((r, i) => { if (r[0]) rowOf[r[0]] = i + 2; });
    }

    const current = last > 1 ? sheet.getRange(2, 1, last - 1, width).getValues() : [];
    const added = [];
    data.rows.forEach((row) => {
      const at = rowOf[row[0]];
      if (!at) added.push(row.map(asCell));
      else if (row.some((v, i) => String(v) !== String(current[at - 2][i]))) {
        sheet.getRange(at, 1, 1, width).setValues([row.map(asCell)]);
      }
    });
    if (added.length) {
      const needed = last + added.length - sheet.getMaxRows();
      if (needed > 0) sheet.insertRowsAfter(sheet.getMaxRows(), needed);
      sheet.getRange(last + 1, 1, added.length, width).setValues(added);
    }
  } finally {
    lock.releaseLock();
  }
}

// The leading ' makes Sheets keep text exactly as typed: phone numbers keep their first 0,
// and nothing a customer types can run as a formula
function asCell(value) {
  return typeof value === "string" && value !== "" ? "'" + value : value;
}
