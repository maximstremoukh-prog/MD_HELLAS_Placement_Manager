"use strict";

const {randomUUID} = require("node:crypto");
const {transact} = require("./placements-server");

function setupStudentArchive(db, log) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS student_archive (
      studentId TEXT PRIMARY KEY REFERENCES students(id) ON DELETE RESTRICT,
      activities TEXT NOT NULL,
      actualDuration TEXT NOT NULL,
      archivedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS student_ratings (
      id TEXT PRIMARY KEY,
      studentId TEXT NOT NULL REFERENCES student_archive(studentId),
      reviewerId TEXT NOT NULL REFERENCES users(id),
      score INTEGER NOT NULL CHECK(score BETWEEN 100 AND 500),
      review TEXT NOT NULL DEFAULT '',
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS ratings_by_student ON student_ratings(studentId);
  `);
  if (!db.prepare("PRAGMA table_info(student_ratings)").all().some(column => column.name === "review")) {
    db.exec("ALTER TABLE student_ratings ADD COLUMN review TEXT NOT NULL DEFAULT ''");
  }
  const getStudent = db.prepare("SELECT * FROM students WHERE id=?");
  const archived = db.prepare("SELECT 1 FROM student_archive WHERE studentId=?");
  const placement = db.prepare("SELECT 1 FROM placements WHERE studentId=? LIMIT 1");
  const active = db.prepare("SELECT 1 FROM placements WHERE studentId=? AND status='Active'");
  const remove = db.prepare("DELETE FROM students WHERE id=?");
  const saveArchive = db.prepare("INSERT INTO student_archive(studentId,activities,actualDuration) VALUES(?,?,?)");
  const saveRating = db.prepare("INSERT INTO student_ratings(id,studentId,reviewerId,score,review) VALUES(?,?,?,?,?)");
  const list = db.prepare(`
    SELECT s.id, s.firstName, s.lastName, s.institution, s.country, s.specialization, s."group",
      a.activities, a.actualDuration, a.archivedAt, p.partnerName, p.positionTitle, p.startsOn, p.endsOn,
      AVG(r.score) / 100.0 AS average, COUNT(r.id) AS ratingCount
    FROM student_archive a JOIN students s ON s.id=a.studentId
    LEFT JOIN placements p ON p.id=(
      SELECT id FROM placements WHERE studentId=a.studentId AND status='Completed' ORDER BY endsOn DESC, rowid DESC LIMIT 1
    )
    LEFT JOIN student_ratings r ON r.studentId=a.studentId
    GROUP BY s.id
    ORDER BY average DESC NULLS LAST, s.lastName COLLATE NOCASE, s.firstName COLLATE NOCASE, s.id
  `);
  const ratings = db.prepare(`
    SELECT r.studentId, r.score / 100.0 AS score, r.createdAt, r.review, u.name AS reviewer
    FROM student_ratings r JOIN users u ON u.id=r.reviewerId ORDER BY r.rowid DESC
  `);

  function archiveStudent(id, body, actor) {
    const activities = typeof body.activities === "string" ? body.activities.trim() : "";
    const duration = typeof body.actualDuration === "string" ? body.actualDuration.trim() : "";
    if (!activities || activities.length > 2000 || !duration || duration.length > 100) {
      return {code:400, error:"Enter the work performed and the actual internship duration."};
    }
    return transact(db, () => {
      const student = getStudent.get(id);
      if (!student) return {code:404, error:"Student not found"};
      if (archived.get(id)) return {code:409, error:"This student is already archived."};
      if (active.get(id)) return {code:409, error:"Close the active placement before archiving this student."};
      saveArchive.run(id, activities, duration);
      log(actor, "Student archived", id, student.firstName + " " + student.lastName);
      return {code:201, data:{id}};
    });
  }

  function deleteStudent(id, actor) {
    return transact(db, () => {
      const student = getStudent.get(id);
      if (!student) return {code:404, error:"Student not found"};
      if (archived.get(id) || placement.get(id)) {
        return {code:409, error:"Students with placement history must be archived."};
      }
      remove.run(id);
      log(actor, "Student deleted", id);
      return {code:200, data:{ok:true}};
    });
  }

  function rateStudent(id, body, actor) {
    const text = typeof body.score === "string" || typeof body.score === "number" ? String(body.score).trim().replace(",", ".") : "";
    const score = Math.round(Number(text) * 100);
    if (!/^[1-5](?:\.\d{1,2})?$/.test(text) || score < 100 || score > 500) {
      return {code:400, error:"Enter a rating from 1 to 5 with up to two decimal places."};
    }
    if (body.review !== undefined && (typeof body.review !== "string" || body.review.length > 2000)) {
      return {code:400, error:"The review must be text of up to 2000 characters."};
    }
    const review = body.review?.trim() ?? "";
    return transact(db, () => {
      if (!archived.get(id)) return {code:404, error:"Archived student not found."};
      saveRating.run(randomUUID(), id, actor, score, review);
      log(actor, "Student rated", id, text + " / 5");
      return {code:201, data:{score:score / 100}};
    });
  }

  function rankedStudents() {
    const byStudent = new Map();
    for (const rating of ratings.all()) {
      if (!byStudent.has(rating.studentId)) byStudent.set(rating.studentId, []);
      byStudent.get(rating.studentId).push(rating);
    }
    return list.all().map(row => ({...row, ratings:byStudent.get(row.id) ?? []}));
  }

  return {archiveStudent, deleteStudent, rateStudent, rankedStudents};
}

module.exports = {setupStudentArchive};
