// ============================================================
// Google Apps Script — Dashboard Kinh Doanh Yolo Life Group
// BẢN MỚI: đọc ?gid= động — 1 deployment dùng cho MỌI tháng.
// ============================================================
// Hướng dẫn deploy (chỉ cần làm 1 LẦN, các tháng sau khỏi làm lại):
//   1. Mở Google Sheet → Tiện ích mở rộng → Apps Script
//   2. Xóa hết code cũ, paste toàn bộ file này vào → Lưu
//   3. Triển khai → Triển khai mới → Ứng dụng web
//   4. Thực thi: Tôi | Quyền truy cập: Bất kỳ ai
//   5. Copy URL → mở dashboard, bấm nút T.7 → paste URL vào
//
// Dashboard tự gắn ?gid=<id tab> khi gọi:
//   - Tháng 6: gid=902422841
//   - Tháng 7: gid=892591036
//   (gid = số sau "gid=" trên thanh địa chỉ khi mở tab đó trong Google Sheet)
// Tháng mới chỉ cần thêm 1 dòng vào MONTHS trong index.html — KHÔNG cần deploy lại.
// ============================================================

const SPREADSHEET_ID = '1JOmSS1HDcjokgxYbbk2T2368IrLd_nN2FZzggD2mvpM';
const DEFAULT_GID = 892591036; // tab mặc định khi không truyền gid — Tháng 7

function doGet(e) {
  try {
    var gid = DEFAULT_GID;
    if (e && e.parameter && e.parameter.gid && !isNaN(Number(e.parameter.gid))) {
      gid = Number(e.parameter.gid);
    }

    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = findSheetByGid(ss, gid);
    if (!sheet) sheet = ss.getSheets()[0];

    var lastRow = sheet.getLastRow();
    var lastCol = Math.max(sheet.getLastColumn(), 35); // đảm bảo đủ 31 cột ngày

    var data = sheet.getRange(1, 1, lastRow, lastCol).getValues();

    var result = {
      success: true,
      sheetName: sheet.getName(),
      gid: sheet.getSheetId(),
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
  var result = JSON.parse(doGet({ parameter: { gid: String(DEFAULT_GID) } }).getContent());
  Logger.log('Success: ' + result.success);
  Logger.log('Sheet: ' + result.sheetName + ' (gid ' + result.gid + ')');
  Logger.log('Rows: ' + result.rows + ' | Cols: ' + result.cols);
  Logger.log('Row 1: ' + JSON.stringify(result.data[0].slice(0, 10)));
  Logger.log('Row 2: ' + JSON.stringify(result.data[1].slice(0, 10)));
}
