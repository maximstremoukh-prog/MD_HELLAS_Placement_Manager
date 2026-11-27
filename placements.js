"use strict";

window.MDHPlacements = (() => {
  let records = [];
  let preset = {};
  let loading = false;
  let writing = false;
  let revision = 0;
  let historyRevision = 0;
  let reminderRevision = 0;
  const accountActions = {
    initial_setup: "Initial setup", login: "Sign in", password_change: "Password changed",
    user_create: "Account created", user_enable: "Account enabled", user_disable: "Account disabled"
  };
  const form = () => $("placement-form");
  const signedIn = () => window.MDHAuth?.user && !window.MDHAuth.user.mustChangePassword;
  const calendarDateStyle = {dateStyle: "medium", timeZone: "UTC"};
  const calendarDate = day => new Date(day + "T00:00:00Z");

  function localDay() {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    return `${today.getFullYear()}-${month}-${String(today.getDate()).padStart(2, "0")}`;
  }

  function inSevenDays(today) {
    const end = new Date(today + "T00:00:00Z");
    end.setUTCDate(end.getUTCDate() + 7);
    return end.toISOString().slice(0, 10);
  }

  function clear() {
    revision++;
    historyRevision++;
    reminderRevision++;
    $("dashboard-reminders").hidden = true;
    $("placement-month").value = "";
    records = [];
    preset = {};
    loading = writing = false;
    form().reset();
    for (const name of ["studentId", "positionId"]) form().elements[name].replaceChildren();
    for (const id of ["placement-rows", "placement-reminders", "history-rows"]) $(id).replaceChildren();
    for (const id of ["placement-feedback", "history-feedback"]) setFeedback(id, "");
    setBusy(false);
  }

  function optionList(select, placeholder, values, preferred) {
    const selected = preferred ?? select.value;
    const empty = make("option", placeholder);
    empty.value = "";
    const options = values.map(([id, label]) => {
      const option = make("option", label);
      option.value = id;
      option.setAttribute("data-no-translate", "");
      return option;
    });
    select.replaceChildren(empty, ...options);
    if (values.some(([id]) => id === selected)) select.value = selected;
  }

  function setBusy(value) {
    form().querySelector("button[type=submit]").disabled = value;
    for (const button of $("placement-rows").querySelectorAll("button")) button.disabled = value;
  }

  function labelFor(record) {
    return `${record.currentStudentName} · ${record.currentPositionTitle} · ${record.currentPartnerName}`;
  }

  function reminderEvents(placements) {
    const today = localDay();
    const soon = inSevenDays(today);
    const events = [];
    for (const record of placements) {
      if (record.status !== "Active") continue;
      if (record.startsOn >= today && record.startsOn <= soon) {
        events.push([record.startsOn, "Internship starts: {0} · {1}", record]);
      }
      if (record.endsOn <= soon) {
        events.push([record.endsOn, record.endsOn < today ? "End date passed: {0} · {1}" : "Internship ends: {0} · {1}", record]);
      }
    }
    return events.sort((a, b) => a[0].localeCompare(b[0]));
  }

  function showDashboardReminders(events) {
    const button = $("dashboard-reminders");
    button.hidden = !events.length || !signedIn();
    if (!button.hidden) uiMessage(button, "Internship reminders: {0}", events.length);
  }

  async function loadDashboardReminders() {
    if (!signedIn()) return;
    const current = ++reminderRevision;
    const user = window.MDHAuth.user;
    try {
      const placements = await api("GET", "placements");
      if (current === reminderRevision && user === window.MDHAuth.user) {
        showDashboardReminders(reminderEvents(placements));
      }
    } catch {
      if (current === reminderRevision) $("dashboard-reminders").hidden = true;
    }
  }

  function renderReminders() {
    const events = reminderEvents(records);
    showDashboardReminders(events);
    $("placement-reminders").replaceChildren(...(events.length ? events.map(([date, key, record]) =>
      uiMessage(make("li"), key, () => new Intl.DateTimeFormat(appLanguage, calendarDateStyle).format(calendarDate(date)), labelFor(record))
    ) : [make("li", "No upcoming reminders.")]));
  }

  function render() {
    renderReminders();
    const month = $("placement-month").value || localDay().slice(0, 7);
    const rows = records.filter(record => record.startsOn.slice(0, 7) <= month &&
      record.endsOn.slice(0, 7) >= month).map(record => {
      const row = make("tr");
      row.append(make("td", record.currentStudentName),
        make("td", `${record.currentPositionTitle} · ${record.currentPartnerName}`),
        uiDate(make("td"), calendarDate(record.startsOn), calendarDateStyle),
        uiDate(make("td"), calendarDate(record.endsOn), calendarDateStyle));
      const status = make("td");
      status.append(make("span", record.status === "Active" ? "Active" :
        record.status === "Completed" ? "Completed" : "Cancelled", "status-pill"));
      const actions = make("td", undefined, "table-actions");
      if (record.status === "Active") {
        actions.append(
          actionButton("Complete placement", "edit", () => closePlacement(record, "Completed")),
          actionButton("Cancel placement", "delete", () => closePlacement(record, "Cancelled"))
        );
      }
      row.append(status, actions);
      return row;
    });
    $("placement-rows").replaceChildren(...(rows.length ? rows : [emptyRow(6, "No placements this month.")]));
    setBusy(writing || loading);
  }

  async function load() {
    if (!signedIn() || loading || writing) return;
    const user = window.MDHAuth.user;
    const current = ++revision;
    const valid = () => revision === current && window.MDHAuth.user === user;
    loading = true;
    setBusy(true);
    try {
      const [placementList, studentList, data] = await Promise.all([
        api("GET", "placements"), api("GET", "students"), api("GET", "data")
      ]);
      if (!valid()) return;
      records = placementList;
      const assigned = new Set(records.filter(row => row.status === "Active").map(row => row.studentId));
      const names = new Map(data.partners.map(partner => [partner.id, partner.name]));
      optionList(form().elements.studentId, "Select a student",
        studentList.filter(row => !assigned.has(row.id)).map(row =>
          [row.id, `${row.firstName} ${row.lastName} · ${row.specialization}`]), preset.studentId);
      optionList(form().elements.positionId, "Select a position",
        data.positions.filter(row => row.status === "Open" && row.openings > 0).map(row =>
          [row.id, `${row.title} · ${names.get(row.partnerId)} · ${row.openings}`]), preset.positionId);
      preset = {};
      if (!$("placement-month").value) $("placement-month").value = localDay().slice(0, 7);
      render();
    } catch (error) {
      if (valid()) setFeedback("placement-feedback", () => translateUiError(error.message), true);
    } finally {
      if (valid()) {
        loading = false;
        setBusy(false);
      }
    }
  }

  function open(selection) {
    if (!signedIn() || writing) return;
    preset = selection;
    setFeedback("placement-feedback", "");
    showPage("placements");
  }

  async function mutate(method, route, data, message) {
    if (!signedIn() || writing || loading) return;
    const current = ++revision;
    writing = true;
    setBusy(true);
    try {
      await api(method, route, data);
      if (current !== revision) return;
      if (method === "POST") {
        form().reset();
        $("placement-month").value = data.startsOn.slice(0, 7);
      }
      setFeedback("placement-feedback", message);
    } catch (error) {
      if (current === revision) setFeedback("placement-feedback", () => translateUiError(error.message), true);
    } finally {
      if (current === revision) {
        writing = false;
        await Promise.all([load(), loadFromServer()]);
      }
    }
  }

  function closePlacement(record, status) {
    const prompt = status === "Completed" ? "Complete this placement?" : "Cancel this placement?";
    if (confirm(translateText(prompt))) {
      mutate("PATCH", `placements/${record.id}`, {status},
        status === "Completed" ? "Placement completed" : "Placement cancelled");
    }
  }

  async function loadHistory() {
    if (!signedIn() || window.MDHAuth.user.role === "employee") return;
    const current = ++historyRevision;
    try {
      const list = await api("GET", "history");
      if (current !== historyRevision) return;
      const rows = list.map(event => {
        const row = make("tr");
        const time = new Date(event.createdAt.replace(" ", "T") + "Z");
        row.append(
          uiDate(make("td"), time, {dateStyle: "medium", timeStyle: "short"}),
          make("td", event.actor ?? "—"),
          uiMessage(make("td"), accountActions[event.action] ?? event.action),
          make("td", event.summary ?? "—")
        );
        return row;
      });
      $("history-rows").replaceChildren(...(rows.length ? rows : [emptyRow(4, "No changes yet.")]));
      setFeedback("history-feedback", "");
    } catch (error) {
      if (current === historyRevision) setFeedback("history-feedback", () => translateUiError(error.message), true);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    form().addEventListener("submit", event => {
      event.preventDefault();
      mutate("POST", "placements", Object.fromEntries(new FormData(form())), "Placement created");
    });
    $("placement-month").addEventListener("change", render);
  });

  return {clear, load, loadHistory, loadDashboardReminders, open};
})();
