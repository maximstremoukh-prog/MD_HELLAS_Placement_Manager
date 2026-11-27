"use strict";

window.MDHWorkbook = (() => {
  const schemas = {
    students: {
      headers: ["First name", "Last name", "Educational institution", "Country of origin", "Specialization", "Group", "Internship duration"],
      fields: ["firstName", "lastName", "institution", "country", "specialization", "group", "duration"]
    },
    partners: {
      headers: ["Business name", "Sector", "City", "Contact person", "Email"],
      fields: ["name", "sector", "city", "contact", "email"]
    },
    positions: {
      headers: ["Partner business", "Job title", "Specialization", "Available openings", "Status"],
      fields: ["partner", "title", "specialization", "openings", "status"]
    }
  };
  const xlsxMime = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  const controls = ["students-excel-link", "excel-type", "excel-file", "excel-template", "excel-export", "excel-check"];
  let reviewed = null;
  let revision = 0;

  function feedback(message, error = false, ...args) {
    const el = $("excel-feedback");
    uiMessage(el, message, ...args);
    el.classList.toggle("error-text", error);
  }

  function busy(value) {
    for (const id of controls) $(id).disabled = value;
    $("excel-import").disabled = value || !reviewed;
  }

  function resetReview() {
    reviewed = null;
    $("excel-import").disabled = true;
    $("excel-errors").replaceChildren();
    $("excel-errors").hidden = true;
    feedback("");
  }

  function clear() {
    revision++;
    resetReview();
    $("excel-file").value = "";
    $("excel-panel").hidden = true;
    busy(false);
  }

  function updateAccess() {
    const user = window.MDHAuth?.user;
    $("excel-panel").hidden = !user || user.mustChangePassword;
  }

  function showIssues(errors) {
    $("excel-errors").replaceChildren(...errors.map(issue =>
      uiMessage(document.createElement("li"), "Excel row {0}: {1}", issue.row, () => translateUiError(issue.message))
    ));
    $("excel-errors").hidden = !errors.length;
  }

  async function run(task) {
    const user = window.MDHAuth?.user;
    if (!user || user.mustChangePassword || $("excel-type").disabled) return;
    const version = ++revision;
    const current = () => revision === version && window.MDHAuth?.user === user;
    busy(true);
    try {
      await task($("excel-type").value, current);
    } catch (error) {
      if (current()) feedback("Excel operation failed: {0}", true, () => translateUiError(error.message));
    } finally {
      if (current()) busy(false);
    }
  }

  async function exportWorkbook(type, current, template) {
    const {headers, fields} = schemas[type];
    const rows = [headers.slice()];
    if (!template && type === "students") {
      const records = await api("GET", "students");
      rows[0].push("Open places", "Matching positions");
      for (const record of records) {
        rows.push([...fields.map(field => record[field]), record.openPlaces, record.matches.length]);
      }
    } else if (!template) {
      const records = await api("GET", "data");
      const names = new Map(records.partners.map(partner => [partner.id, partner.name]));
      for (const record of records[type]) {
        rows.push(fields.map(field => field === "partner" ? names.get(record.partnerId) ?? "" :
          field === "openings" ? record.capacity ?? record.openings : record[field]));
      }
    }
    if (!current()) return;
    const contents = await window.MDHXlsx.write(rows);
    if (current()) downloadFile(`md-hellas-${type}${template ? "-template" : ""}.xlsx`, contents, xlsxMime);
  }

  async function checkFile(type, current) {
    resetReview();
    const file = $("excel-file").files[0];
    if (!file) return feedback("Choose an Excel file first.", true);
    const {headers, fields} = schemas[type];
    const parsed = await window.MDHXlsx.read(file, headers);
    if (!parsed.length) return feedback("The Excel worksheet has no data rows.", true);
    if (!current()) return;
    const rows = parsed.map(({rowNumber, values}) => ({
      ...Object.fromEntries(fields.map((field, index) => [field, values[index]])), rowNumber
    }));
    const result = await api("POST", "workbook/import", {type, rows, preview: true});
    if (!current()) return;
    showIssues(result.errors);
    if (result.errors.length) return feedback("Correct the listed rows and check the file again.", true);
    if (result.added > 0) reviewed = {type, rows};
    feedback("Ready to import: {0} · Duplicates skipped: {1}", false, result.added, result.skipped);
  }

  async function importFile(_type, current) {
    if (!reviewed) return;
    const batch = reviewed;
    resetReview();
    const result = await api("POST", "workbook/import", {...batch, preview: false});
    if (!current()) return;
    showIssues(result.errors);
    if (result.errors.length) return feedback("Correct the listed rows and check the file again.", true);
    $("excel-file").value = "";
    feedback("Imported: {0} · Duplicates skipped: {1}", false, result.added, result.skipped);
    await loadFromServer();
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("excel-type").addEventListener("change", resetReview);
    $("excel-file").addEventListener("change", resetReview);
    $("students-excel-link").addEventListener("click", () => {
      $("excel-type").value = "students";
      $("excel-file").value = "";
      resetReview();
      requestAnimationFrame(() => $("excel-panel").scrollIntoView({block: "start"}));
    });
    $("excel-template").addEventListener("click", () => run((type, current) => exportWorkbook(type, current, true)));
    $("excel-export").addEventListener("click", () => run((type, current) => exportWorkbook(type, current, false)));
    $("excel-check").addEventListener("click", () => run(checkFile));
    $("excel-import").addEventListener("click", () => run(importFile));
    updateAccess();
  });

  return {clear, updateAccess};
})();
