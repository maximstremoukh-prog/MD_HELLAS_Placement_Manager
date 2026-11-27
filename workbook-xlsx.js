"use strict";

window.MDHXlsx = (() => {
  const spreadsheet = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
  const packageRels = "http://schemas.openxmlformats.org/package/2006/relationships";
  const officeRels = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const maxXmlBytes = 8_000_000;
  const escapeXml = value => String(value ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "")
    .replace(/_x([0-9a-f]{4})_/gi, "_x005F_x$1_")
    .replace(/[&<>"']/g, char => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"})[char]);
  const excelText = value => value.replace(/_x([0-9a-f]{4})_/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
  const elements = (node, tag) => [...node.getElementsByTagNameNS("*", tag)];

  async function write(rows) {
    const zip = new JSZip();
    zip.file("[Content_Types].xml", '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>');
    zip.file("_rels/.rels", `<Relationships xmlns="${packageRels}"><Relationship Id="rId1" Type="${officeRels}/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
    zip.file("xl/_rels/workbook.xml.rels", `<Relationships xmlns="${packageRels}"><Relationship Id="rId1" Type="${officeRels}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`);
    zip.file("xl/workbook.xml", `<workbook xmlns="${spreadsheet}" xmlns:r="${officeRels}"><sheets><sheet name="MD Hellas" sheetId="1" r:id="rId1"/></sheets></workbook>`);
    const data = rows.map((row, index) => {
      const cells = row.map((value, col) => {
        const ref = String.fromCharCode(65 + col) + (index + 1);
        if (typeof value === "number") return `<c r="${ref}"><v>${value}</v></c>`;
        // Text stays text in Excel, including values that start with "=".
        return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${escapeXml(value)}</t></is></c>`;
      });
      return `<row r="${index + 1}">${cells.join("")}</row>`;
    });
    const end = String.fromCharCode(64 + rows[0].length) + rows.length;
    zip.file("xl/worksheets/sheet1.xml", `<worksheet xmlns="${spreadsheet}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="${rows[0].length}" width="23" customWidth="1"/></cols><sheetData>${data.join("")}</sheetData><autoFilter ref="A1:${end}"/></worksheet>`);
    return zip.generateAsync({type: "uint8array", compression: "DEFLATE"});
  }

  async function readXml(zip, path) {
    const entry = zip.file(path);
    if (!entry) throw Error("The Excel workbook is missing a required part.");
    const xml = await new Promise((resolve, reject) => {
      const chunks = [];
      const stream = entry.internalStream("uint8array");
      const decoder = new TextDecoder("utf-8", {fatal: true});
      let bytes = 0;
      stream.on("data", chunk => {
        try {
          bytes += chunk.length;
          if (bytes > maxXmlBytes) throw Error("The Excel worksheet is too large.");
          chunks.push(decoder.decode(chunk, {stream: true}));
        } catch (error) {
          stream.pause();
          reject(error);
        }
      }).on("error", reject).on("end", () => {
        try { resolve(chunks.join("") + decoder.decode()); }
        catch (error) { reject(error); }
      }).resume();
    });
    if (/<!(?:DOCTYPE|ENTITY)\b/i.test(xml)) throw Error("Invalid Excel XML.");
    const parsed = new DOMParser().parseFromString(xml, "application/xml");
    if (elements(parsed, "parsererror").length) throw Error("Invalid Excel XML.");
    return parsed;
  }

  function textOf(node) {
    return excelText(elements(node, "t").filter(text => text.parentElement.localName !== "rPh")
      .map(text => text.textContent).join(""));
  }

  function cellValue(cell, shared) {
    if (elements(cell, "f").length) throw Error("Replace formulas with values before importing.");
    const type = cell.getAttribute("t");
    const raw = elements(cell, "v")[0]?.textContent ?? "";
    if (type === "inlineStr") return textOf(cell);
    if (type === "s") {
      if (!/^\d+$/.test(raw) || shared[Number(raw)] === undefined) throw Error("Invalid Excel cell value.");
      return shared[Number(raw)];
    }
    if (raw && ![null, "n", "str"].includes(type)) throw Error("Use text or numbers in the import columns.");
    return raw;
  }

  async function read(file, headers) {
    if (!/\.xlsx$/i.test(file.name) || file.size > 2_000_000) {
      throw Error("Choose an .xlsx file up to 2 MB.");
    }
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const workbook = await readXml(zip, "xl/workbook.xml");
    const relationships = await readXml(zip, "xl/_rels/workbook.xml.rels");
    const firstSheet = elements(workbook, "sheet")[0];
    const id = firstSheet?.getAttributeNS(officeRels, "id") || firstSheet?.getAttribute("r:id");
    const relation = elements(relationships, "Relationship").find(item => item.getAttribute("Id") === id);
    const target = relation?.getAttribute("Target") ?? "";
    const sheetPath = target.startsWith("/") ? target.slice(1) : "xl/" + target;
    if (relation?.getAttribute("TargetMode") === "External" || !/^xl\/worksheets\/[\w.-]+\.xml$/.test(sheetPath)) {
      throw Error("No supported worksheet was found.");
    }
    const sheet = await readXml(zip, sheetPath);
    const shared = zip.file("xl/sharedStrings.xml")
      ? elements(await readXml(zip, "xl/sharedStrings.xml"), "si").map(textOf) : [];
    const rows = elements(sheet, "row");
    if (!rows.length || (rows[0].getAttribute("r") || "1") !== "1") throw Error("Put the column headers in row 1.");
    const columns = new Map();
    for (const cell of elements(rows[0], "c")) {
      const header = cellValue(cell, shared).trim().toLowerCase();
      if (!headers.some(label => label.toLowerCase() === header)) continue;
      const column = /^[A-Z]+/.exec(cell.getAttribute("r") ?? "")?.[0];
      if (!column || columns.has(header)) throw Error("Each import column must appear once.");
      columns.set(header, column);
    }
    if (headers.some(header => !columns.has(header.toLowerCase()))) {
      throw Error("The worksheet headers do not match the selected template.");
    }
    const mapped = [];
    for (const [index, row] of rows.slice(1).entries()) {
      const rowNumber = Number(row.getAttribute("r")) || index + 2;
      const cells = new Map(elements(row, "c").map(cell => [/^[A-Z]+/.exec(cell.getAttribute("r") ?? "")?.[0], cell]));
      const values = headers.map(header => {
        const cell = cells.get(columns.get(header.toLowerCase()));
        try { return cell ? cellValue(cell, shared).trim() : ""; }
        catch (error) { throw Error(`Excel row ${rowNumber}: ${error.message}`); }
      });
      if (values.some(Boolean)) mapped.push({rowNumber, values});
      if (mapped.length > 200) throw Error("Select a worksheet with 1–200 data rows.");
    }
    return mapped;
  }

  return {write, read};
})();
