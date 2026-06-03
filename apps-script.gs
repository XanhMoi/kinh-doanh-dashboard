// ============================================================
// Google Apps Script — Dashboard Kinh Doanh Yolo Life Group
// ============================================================
// Hướng dẫn deploy:
//   1. Mở Google Sheet Tháng 6 → Tiện ích mở rộng → Apps Script
//   2. Xóa hết code cũ, paste toàn bộ file này vào
//   3. Triển khai → Triển khai mới → Ứng dụng web
//   4. Thực thi: Tôi | Quyền truy cập: Bất kỳ ai
//   5. Copy URL → paste vào dashboard khi bấm nút T.6
// ============================================================

const SPREADSHEET_ID = '1JOmSS1HDcjokgxYbbk2T2368IrLd_nN2FZzggD2mvpM';
const TARGET_GID = 902422841; // sheet Tháng 6

function doGet(e) {
  try {
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = findSheetByGid(ss, TARGET_GID);
    if (!sheet) sheet = ss.getSheets()[0];

    var lastRow = sheet.getLastRow();
    var lastCol = Math.max(sheet.getLastColumn(), 35); // đảm bảo đủ 31 cột ngày

    var data = sheet.getRange(1, 1, lastRow, lastCol).getValues();

    var result = {
      success: true,
      sheetName: sheet.getName(),
      rows: lastRow,
      cols: lastCol,
      data: data,
      updated: new Date().toISOString()
    };

    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function findSheetByGid(ss, gid) {
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() == gid) return sheets[i];
  }
  return null;
}

// Chạy hàm này để test trong editor trước khi deploy
function testRun() {
  var result = JSON.parse(doGet(null).getContent());
  Logger.log('Success: ' + result.success);
  Logger.log('Sheet: ' + result.sheetName);
  Logger.log('Rows: ' + result.rows + ' | Cols: ' + result.cols);
  Logger.log('Row 1: ' + JSON.stringify(result.data[0].slice(0, 10)));
  Logger.log('Row 2: ' + JSON.stringify(result.data[1].slice(0, 10)));
}
