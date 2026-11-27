"use strict";

const { randomUUID } = require("node:crypto");

const fields = {
  students: ["firstName", "lastName", "institution", "country", "specialization", "group", "duration"],
  partners: ["name", "sector", "city", "contact", "email"],
  positions: ["partnerId", "title", "specialization", "openings", "status"]
};

function recordKey(type, record) {
  return JSON.stringify(fields[type].map(field =>
    String(record[field] ?? "").trim().normalize("NFC").toLowerCase()
  ));
}

function setupWorkbookImport(db, tables, log) {
  return function importWorkbook({type, rows, preview}, actor) {
    if (!Object.hasOwn(fields, type) || !Array.isArray(rows) || rows.length < 1 ||
        rows.length > 200 || typeof preview !== "boolean") {
      return {error: "Select a worksheet with 1–200 data rows."};
    }

    const table = tables[type];
    const existing = new Set(table.list().map(record => recordKey(type, record)));
    const partnersByName = new Map();
    if (type === "positions") {
      for (const partner of tables.partners.list()) {
        const name = partner.name.trim().normalize("NFC").toLowerCase();
        partnersByName.set(name, partnersByName.has(name) ? null : partner.id);
      }
    }

    const pending = [];
    const errors = [];
    let skipped = 0;
    rows.forEach((row, index) => {
      try {
        if (!row || typeof row !== "object" || Array.isArray(row)) throw Error("Invalid data row.");
        if (type === "positions") {
          const name = String(row.partner ?? "").trim().normalize("NFC").toLowerCase();
          const partnerId = partnersByName.get(name);
          if (partnerId === null) throw Error("More than one partner has this name.");
          if (!partnerId) throw Error("Add the partner first or correct its name.");
          const openings = String(row.openings ?? "").trim();
          const status = String(row.status ?? "").trim().toLowerCase();
          row = {
            ...row, partnerId,
            specialization: row.specialization ?? "",
            openings: /^\d+$/.test(openings) ? Number(openings) : NaN,
            status: status === "open" ? "Open" : status === "filled" ? "Filled" : status
          };
        }
        const record = table.validate(row);
        const key = recordKey(type, record);
        if (existing.has(key)) {
          skipped++;
          return;
        }
        existing.add(key);
        pending.push(record);
      } catch (error) {
        errors.push({row: Number.isInteger(row?.rowNumber) && row.rowNumber >= 2 ? row.rowNumber : index + 2, message: error.message});
      }
    });

    if (!preview && !errors.length && pending.length) {
      db.exec("BEGIN IMMEDIATE");
      try {
        const stamp = new Date().toISOString();
        for (const record of pending) table.insert(record, randomUUID(), stamp);
        log(actor, "Excel import", type, `${type}: ${pending.length}`);
        db.exec("COMMIT");
      } catch (error) {
        db.exec("ROLLBACK");
        throw error;
      }
    }
    return {added: errors.length ? 0 : pending.length, skipped, errors};
  };
}

module.exports = {setupWorkbookImport};
