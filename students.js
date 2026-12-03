"use strict";

(function () {
  let students = [];
  let editingId = null;
  let requestVersion = 0;
  let saving = false;
  let matchingPositionId = null;
  const normalize = value => value.trim().normalize("NFC").replace(/\s+/g, " ").toLowerCase();

  function matchingPositions(student, expanded) {
    const cell = make("td");
    if (!student.matches.length) {
      cell.textContent = "No matches";
      return cell;
    }
    const details = make("details");
    details.open = expanded;
    details.append(uiMessage(make("summary"), "Open places: {0} · Matching positions: {1}", student.openPlaces, student.matches.length));
    const list = make("ul");
    for (const position of student.matches) {
      const item = make("li");
      const label = make("span", `${position.title} · ${position.partner} · `);
      label.setAttribute("data-no-translate", "");
      item.append(label, position.openings ? uiMessage(make("span"), "Open places: {0}", position.openings) : make("span", "Filled"));
      list.append(item);
    }
    details.append(list);
    cell.append(details);
    return cell;
  }

  function render() {
    const search = normalize($("students-search").value);
    const specialty = $("students-specialization").value;
    const table = $("students-table-body");
    const expanded = new Set(
      Array.from(table.querySelectorAll("details[open]"), details => details.closest("tr").dataset.studentId)
    );
    const visible = students.filter(student =>
      (!specialty || normalize(student.specialization) === specialty) &&
      (!matchingPositionId || student.matches.some(position => position.id === matchingPositionId)) &&
      normalize(`${student.firstName} ${student.lastName} ${student.specialization}`).includes(search)
    );
    const rows = visible.map(student => {
      const row = document.createElement("tr");
      row.dataset.studentId = student.id;
      const values = [
        `${student.firstName} ${student.lastName}`, student.institution, student.country,
        student.specialization, student.group, student.duration
      ];
      for (const value of values) {
        const cell = make("td", value);
        cell.setAttribute("data-no-translate", "");
        row.append(cell);
      }
      const actions = make("td");
      actions.append(actionButton("Actions", "edit", () => openActions(student)));
      row.append(matchingPositions(student, expanded.has(student.id)), actions);
      return row;
    });
    table.replaceChildren(
      ...(rows.length ? rows : [emptyRow(8, "No students found.")])
    );
    $("students-count").textContent = `${visible.length} / ${students.length}`;
  }

  function setStudents(records) {
    if (JSON.stringify(students) === JSON.stringify(records) && $("students-count").textContent) return;
    students = records;
    const select = $("students-specialization");
    const previous = select.value;
    const specialties = new Map(records.map(student => [normalize(student.specialization), student.specialization]));
    const all = make("option", "All specializations");
    all.value = "";
    select.replaceChildren(all);
    for (const [value, name] of [...specialties].sort((a, b) => a[1].localeCompare(b[1]))) {
      const option = make("option", name);
      option.value = value;
      option.setAttribute("data-no-translate", "");
      select.append(option);
    }
    if (specialties.has(previous)) select.value = previous;
    render();
  }

  async function load() {
    const user = window.MDHAuth.user;
    if (!user || user.mustChangePassword || saving) return;
    const version = ++requestVersion;
    try {
      const records = await api("GET", "students");
      if (version === requestVersion && user === window.MDHAuth.user) setStudents(records);
    } catch (error) {
      if (version === requestVersion) setFeedback("student-feedback", () => translateUiError(error.message), true);
    }
  }

  function resetForm() {
    editingId = null;
    $("student-form").reset();
    $("student-form-title").textContent = "Add a student";
    $("student-submit").textContent = "Add student";
    $("student-cancel").hidden = true;
  }

  function startEditing(student) {
    if (saving) return;
    editingId = student.id;
    const form = $("student-form");
    for (const input of form.querySelectorAll("input[name],textarea[name]")) input.value = student[input.name] || "";
    window.MDHDocuments?.list("students",student.id);
    $("student-form-title").textContent = "Edit student";
    $("student-submit").textContent = "Save Changes";
    $("student-cancel").hidden = false;
    setFeedback("student-feedback", "");
    form.elements.firstName.focus();
  }

  async function save(event) {
    event.preventDefault();
    const user = window.MDHAuth.user;
    if (!user || user.mustChangePassword || saving) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const id = editingId;
    const version = ++requestVersion;
    saving = true;
    $("student-submit").disabled = true;
    $("student-cancel").disabled = true;
    try {
      const saved = await api(id ? "PUT" : "POST", id ? `students/${id}` : "students", data);
      try { await window.MDHDocuments.upload("students",saved.id); } catch(e) { alert("Student saved; document upload failed: "+e.message); }
      if (version !== requestVersion || user !== window.MDHAuth.user) return;
      setStudents([...students.filter(student => student.id !== saved.id), saved].sort(
        (a, b) => b.openPlaces - a.openPlaces || b.matches.length - a.matches.length ||
          a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName)
      ));
      resetForm();
      setFeedback("student-feedback", id ? "Student updated." : "Student added.");
    } catch (error) {
      if (version === requestVersion) setFeedback("student-feedback", () => translateUiError(error.message), true);
    } finally {
      if (version === requestVersion) enableForm();
    }
  }

  function openActions(student) {
    const dialog = $("student-action-dialog");
    const buttons = $("student-action-buttons");
    $("student-action-name").textContent = `${student.firstName} ${student.lastName}`;
    const add = (label, type, run) => buttons.append(actionButton(label, type, () => {
      dialog.close();
      run();
    }));
    buttons.replaceChildren();
    add("Edit", "edit", () => startEditing(student));
    add("Assign intern", "edit", () =>
      window.MDHPlacements.open({studentId: student.id, positionId: matchingPositionId}));
    add("Archive internship", "edit", () => window.MDHStudentArchive.open(student));
    if (!student.hasPlacement) add("Delete", "delete", () => deleteStudent(student));
    dialog.showModal();
  }

  async function deleteStudent(student) {
    const user = window.MDHAuth?.user;
    if (!user || user.mustChangePassword || saving ||
        !confirm(formatUiMessage("Permanently delete {0}?", `${student.firstName} ${student.lastName}`))) return;
    setFeedback("student-delete-feedback", "");
    saving = true;
    const version = ++requestVersion;
    $("student-submit").disabled = true;
    $("student-cancel").disabled = true;
    try {
      await api("DELETE", `students/${student.id}`);
      if (version !== requestVersion || user !== window.MDHAuth.user) return;
      if (editingId === student.id) resetForm();
      setStudents(students.filter(row => row.id !== student.id));
      setFeedback("student-delete-feedback", "Student deleted");
    } catch (error) {
      if (version === requestVersion) setFeedback("student-delete-feedback", error.message === "Method not allowed" ?
        "Restart the server with the current project files and try again." : () => translateUiError(error.message), true);
    } finally {
      if (version === requestVersion) enableForm();
    }
  }

  function enableForm() {
    saving = false;
    $("student-submit").disabled = false;
    $("student-cancel").disabled = false;
  }

  function selectPosition(position) {
    matchingPositionId = position?.id ?? null;
    const filter = $("student-position-filter");
    filter.hidden = !position;
    filter.classList.toggle("toolbar", Boolean(position));
    uiMessage($("student-position-label"), position ? "Matching students for: {0}" : "",
      position ? `${position.title} · ${partnerName(position.partnerId)}` : "");
    if (position) {
      $("students-search").value = "";
      $("students-specialization").value = "";
    }
    render();
  }

  function clear() {
    $("student-action-dialog").close();
    $("student-action-buttons").replaceChildren();
    $("student-action-name").textContent = "";
    setFeedback("student-delete-feedback", "");
    requestVersion++;
    enableForm();
    resetForm();
    selectPosition(null);
    $("students-search").value = "";
    $("students-count").textContent = "";
    setStudents([]);
    setFeedback("student-feedback", "");
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("student-form").addEventListener("submit", save);
    $("student-cancel").addEventListener("click", () => {
      resetForm();
      setFeedback("student-feedback", "");
    });
    $("students-search").addEventListener("input", render);
    $("students-specialization").addEventListener("change", render);
    $("student-position-clear").addEventListener("click", () => selectPosition(null));
  });
  window.MDHStudents = { load, clear, selectPosition };
})();
