"use strict";

const { randomUUID } = require("node:crypto");
const { transact } = require("./placements-server");

const fields = [
  ["firstName", "first name", 100],
  ["lastName", "last name", 100],
  ["institution", "educational institution", 160],
  ["country", "country of origin", 100],
  ["specialization", "field of specialization", 120],
  ["group", "group", 100],
  ["duration", "internship duration", 100]
];

const specialtyKey = value => value.trim().normalize("NFC").replace(/\s+/g, " ").toLowerCase();

function validateStudent(body) {
  return Object.fromEntries(fields.map(([key, label, limit]) => {
    const value = typeof body?.[key] === "string" ? body[key].trim() : "";
    if (!value || value.length > limit) {
      throw Error(`Enter a valid ${label} (1–${limit} characters).`);
    }
    return [key, value];
  }));
}

function setupStudents(db, send, log) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS students (
      id TEXT PRIMARY KEY,
      firstName TEXT NOT NULL,
      lastName TEXT NOT NULL,
      institution TEXT NOT NULL,
      country TEXT NOT NULL,
      specialization TEXT NOT NULL,
      "group" TEXT NOT NULL,
      duration TEXT NOT NULL
    );
  `);
  const list = db.prepare("SELECT * FROM students ORDER BY lastName COLLATE NOCASE, firstName COLLATE NOCASE, id");
  const get = db.prepare("SELECT * FROM students WHERE id = ?");
  const insert = db.prepare(
    'INSERT INTO students(firstName,lastName,institution,country,specialization,"group",duration,id) VALUES (?,?,?,?,?,?,?,?)'
  );
  const update = db.prepare(
    'UPDATE students SET firstName=?,lastName=?,institution=?,country=?,specialization=?,"group"=?,duration=? WHERE id=?'
  );

  let activeStudents;
  let activeStudent;
  const available = "NOT EXISTS (SELECT 1 FROM student_archive a WHERE a.studentId=students.id)";
  const listActive = () => activeStudents ??= db.prepare(
    `SELECT * FROM students WHERE ${available} ORDER BY lastName COLLATE NOCASE, firstName COLLATE NOCASE, id`
  );
  const findActive = () => activeStudent ??= db.prepare(`SELECT * FROM students WHERE id=? AND ${available}`);
  let positionQuery;
  const positions = () => positionQuery ??= db.prepare(`
    SELECT positions.id, positions.title, positions.specialization, positions.openings, positions.status, partners.name AS partner
    FROM position_availability positions JOIN partners ON partners.id = positions.partnerId
    ORDER BY positions.title COLLATE NOCASE, partners.name COLLATE NOCASE
  `);
  let placedStudents;
  function withMatches(students) {
    placedStudents ??= db.prepare("SELECT DISTINCT studentId FROM placements WHERE studentId IS NOT NULL");
    const placed = new Set(placedStudents.all().map(row => row.studentId));
    const index = new Map();
    for (const position of positions().all()) {
      const key = specialtyKey(position.specialization || position.title);
      let entry = index.get(key);
      if (!entry) {
        entry = { openPlaces: 0, matches: [] };
        index.set(key, entry);
      }
      const open = position.status === "Open" && position.openings > 0;
      if (open) entry.openPlaces += position.openings;
      entry.matches.push({ id: position.id, title: position.title, partner: position.partner, openings: open ? position.openings : 0 });
    }
    return students.map(student => {
      const entry = index.get(specialtyKey(student.specialization));
      return {
        ...student,
        hasPlacement: placed.has(student.id),
        openPlaces: entry?.openPlaces ?? 0,
        matches: entry?.matches.toSorted((a, b) => b.openings - a.openings) ?? []
      };
    }).sort((a, b) => b.openPlaces - a.openPlaces || b.matches.length - a.matches.length ||
      a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName));
  }

  // Called by the server only after checking the staff session.
  async function handleStudents(req, res, pathname, readBody, actor) {
    const route = pathname.match(/^\/api\/students(?:\/([a-f0-9-]{36}))?$/);
    if (!route) return send(res, 404, {error: "Student route not found"});
    const id = route[1];
    if (req.method === "GET") {
      if (!id) return send(res, 200, withMatches(listActive().all()));
      const student = findActive().get(id);
      return student ? send(res, 200, withMatches([student])[0]) : send(res, 404, {error: "Student not found"});
    }

    const creating = req.method === "POST" && !id;
    const editing = req.method === "PUT" && id;
    if (!creating && !editing) return send(res, 405, {error: "Method not allowed"});
    const body = await readBody(req);
    let student;
    try {
      student = validateStudent(body);
    } catch (error) {
      return send(res, 400, {error: error.message});
    }
    const studentId = id || randomUUID();
    const result = transact(db, () => {
      if (!creating && !findActive().get(studentId)) return {changes:0};
      const written = (creating ? insert : update).run(...Object.values(student), studentId);
      if(written.changes && typeof body.notes==='string') db.prepare('UPDATE students SET notes=? WHERE id=?').run(body.notes.slice(0,10000),studentId);
      if (written.changes) log(actor, creating ? "Student created" : "Student updated", studentId, student.firstName + " " + student.lastName);
      return written;
    });
    if (!result.changes) return send(res, 404, {error: "Student not found"});
    return send(res, creating ? 201 : 200, withMatches([get.get(studentId)])[0]);
  }
  return {
    handleStudents,
    list: () => list.all(),
    validate: validateStudent,
    insert: (student, id) => insert.run(...Object.values(student), id)
  };
}

module.exports = { setupStudents };
