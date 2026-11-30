"use strict";

const { randomUUID } = require("node:crypto");

function transact(db, operation) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = operation();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

function setupPlacements(db, log) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS placements (
      id TEXT PRIMARY KEY,
      studentId TEXT REFERENCES students(id) ON DELETE SET NULL,
      positionId TEXT REFERENCES positions(id) ON DELETE SET NULL,
      studentName TEXT NOT NULL,
      positionTitle TEXT NOT NULL,
      partnerName TEXT NOT NULL,
      startsOn TEXT NOT NULL,
      endsOn TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Active' CHECK(status IN ('Active','Completed','Cancelled')),
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE UNIQUE INDEX IF NOT EXISTS active_placement_per_student ON placements(studentId) WHERE status='Active';
    CREATE INDEX IF NOT EXISTS active_placements_by_position ON placements(positionId) WHERE status='Active';
    CREATE VIEW IF NOT EXISTS position_availability AS
      SELECT p.id, p.partnerId, p.title, p.specialization, p.status, p.createdAt,
        p.openings AS capacity,
        COUNT(a.id) AS assigned,
        MAX(0, p.openings - COUNT(a.id)) AS openings
      FROM positions p LEFT JOIN placements a ON a.positionId=p.id AND a.status='Active'
      GROUP BY p.id;
  `);
  if (!db.prepare("PRAGMA table_info(placements)").all().some(column => column.name === "sector")) {
    transact(db, () => db.exec(`
      ALTER TABLE placements ADD COLUMN sector TEXT;
      UPDATE placements SET sector = (
        SELECT NULLIF(TRIM(b.sector), '') FROM positions p JOIN partners b ON b.id = p.partnerId
        WHERE p.id = placements.positionId
      );
    `));
  }
  const sectorActivity = db.prepare(`
    SELECT SUBSTR(startsOn, 1, 7) AS month, sector, COUNT(*) AS count
    FROM placements
    WHERE status IN ('Active', 'Completed')
    GROUP BY month, sector ORDER BY month DESC
  `);
  const occupancy = db.prepare(`
    SELECT COALESCE(SUM(assigned), 0) AS occupied,
      COALESCE(SUM(openings), 0) AS available
    FROM position_availability WHERE status = 'Open'
  `);
  const student = db.prepare("SELECT * FROM students WHERE id=?");
  let archivedStudent;
  const position = db.prepare(`
    SELECT p.*, partners.name AS partnerName, NULLIF(TRIM(partners.sector), '') AS sector FROM position_availability p
    JOIN partners ON partners.id=p.partnerId WHERE p.id=?
  `);
  const active = db.prepare("SELECT id FROM placements WHERE studentId=? AND status='Active'");
  const insert = db.prepare(`
    INSERT INTO placements(id,studentId,positionId,studentName,positionTitle,partnerName,startsOn,endsOn,sector)
    VALUES (?,?,?,?,?,?,?,?,?)
  `);
  const get = db.prepare("SELECT * FROM placements WHERE id=?");
  const list = db.prepare(`
    SELECT a.*,
      COALESCE(s.firstName || ' ' || s.lastName, a.studentName) AS currentStudentName,
      COALESCE(p.title, a.positionTitle) AS currentPositionTitle,
      COALESCE(b.name, a.partnerName) AS currentPartnerName
    FROM placements a LEFT JOIN students s ON s.id=a.studentId
    LEFT JOIN positions p ON p.id=a.positionId LEFT JOIN partners b ON b.id=p.partnerId
    ORDER BY a.startsOn, a.id
  `);
  const transition = db.prepare("UPDATE placements SET status=? WHERE id=? AND status='Active'");
  const forPartner = db.prepare(`
    SELECT 1 FROM placements a JOIN positions p ON p.id=a.positionId
    WHERE a.status='Active' AND p.partnerId=? LIMIT 1
  `);
  const validDate = value => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value < "0001-01-01") return false;
    const date = new Date(value + "T00:00:00Z");
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  };

  function assign(body, actor) {
    const { studentId, positionId, startsOn, endsOn } = body;
    if (!validDate(startsOn) || !validDate(endsOn) || startsOn > endsOn) {
      return {code: 400, error: "Enter valid start and end dates."};
    }
    if (typeof studentId !== "string" || typeof positionId !== "string") {
      return {code: 400, error: "Select a student and a position."};
    }
    return transact(db, () => {
      const s = student.get(studentId);
      const p = position.get(positionId);
      if (!s || !p) return {code: 404, error: "Student or position not found."};
      archivedStudent ??= db.prepare("SELECT 1 FROM student_archive WHERE studentId=?");
      if (archivedStudent.get(studentId)) return {code:409, error:"This student is already archived."};
      if (active.get(studentId)) return {code: 409, error: "This student already has an active placement."};
      if (p.status !== "Open" || !p.openings) return {code: 409, error: "This position has no available places."};
      const id = randomUUID();
      const name = s.firstName + " " + s.lastName;
      insert.run(id, studentId, positionId, name, p.title, p.partnerName, startsOn, endsOn, p.sector);
      log(actor, "Placement created", id, `${name} · ${p.title} · ${startsOn} – ${endsOn}`);
      return {code: 201, data: get.get(id)};
    });
  }

  function changeStatus(id, status, actor) {
    if (!["Completed", "Cancelled"].includes(status)) return {code: 400, error: "Invalid placement status."};
    return transact(db, () => {
      const record = get.get(id);
      if (!record) return {code: 404, error: "Placement not found."};
      if (record.status === status) return {code: 200, data: record};
      if (!transition.run(status, id).changes) return {code: 409, error: "This placement is already closed."};
      log(actor, status === "Completed" ? "Placement completed" : "Placement cancelled", id,
        `${record.studentName} · ${record.positionTitle}`);
      return {code: 200, data: get.get(id)};
    });
  }

  return {
    list: () => list.all(), assign, changeStatus, forPartner,
    analytics: () => ({activity: sectorActivity.all(), occupancy: occupancy.get()})
  };
}

module.exports = { setupPlacements, transact };
