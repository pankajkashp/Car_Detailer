var HEADERS = ["Created", "Score", "Type", "Name", "Phone", "Car", "Service", "Timeline", "Notes"];

function doPost(e) {
  var props = PropertiesService.getScriptProperties();
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "bad_json" });
  }
  if (!body || body.secret !== props.getProperty("LEAD_WEBHOOK_SECRET")) {
    return reply({ ok: false, error: "unauthorized" });
  }
  var lead = body.lead || {};
  if (!lead.name || !lead.phone) {
    return reply({ ok: false, error: "missing_fields" });
  }

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Leads") || SpreadsheetApp.getActiveSpreadsheet().insertSheet("Leads");
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.appendRow([
    lead.createdAt || new Date().toISOString(),
    lead.score || "",
    safe(lead.type),
    safe(lead.name),
    "'" + safe(lead.phone),
    safe(lead.car),
    safe(lead.service),
    safe(lead.timeline),
    safe(lead.notes),
  ]);

  var owner = props.getProperty("OWNER_EMAIL");
  if (owner) {
    MailApp.sendEmail({
      to: owner,
      subject: "[" + (lead.score || "LEAD") + "] " + (lead.type === "callback" ? "Call back: " : "Booking request: ") + safe(lead.name) + ", " + safe(lead.service || "enquiry"),
      body: [
        "Score: " + lead.score,
        "Type: " + safe(lead.type),
        "Name: " + safe(lead.name),
        "Phone: +" + safe(lead.phone),
        "Car: " + safe(lead.car),
        "Service: " + safe(lead.service),
        "Timeline: " + safe(lead.timeline),
        "Notes: " + safe(lead.notes),
        "WhatsApp: https://wa.me/" + safe(lead.phone),
      ].join("\n"),
    });
  }
  return reply({ ok: true });
}

function safe(v) {
  var s = String(v == null ? "" : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
