"use strict";

// MD HELLAS Placement Manager — SQLite-backed shared workspace.
// Open via server.js, not Live Server or file://.
const $ = (id) => document.getElementById(id);
let partners = [];
let positions = [];
let dataRevision = 0;
let renderedSnapshot = null;
let placementAnalytics = null;
let analyticsRevision = 0;
async function api(method, resource, data) {
  const user=window.MDHAuth?.user;
  const options={method,credentials:'same-origin',headers:{}};
  if(data!==undefined){options.headers['Content-Type']='application/json';options.body=JSON.stringify(data);}
  if(window.MDHAuth?.guest && method!=='GET') throw Error('Visitor mode is read-only. Please sign in.');
  const response=await fetch('/api/'+(window.MDHAuth?.guest && resource==='data'?'public/data':resource),options);
  const body=await response.json().catch(()=>({}));
  if (response.status === 503 && body.code === 'MAINTENANCE') {
    if (user === window.MDHAuth?.user) window.MDHAuth?.maintenance();
    throw Error(body.error);
  }
  if(response.status===401){
    if(user && user===window.MDHAuth?.user) window.MDHAuth.expire();
    throw Error('Session expired. Sign in again.');
  }
  if(!response.ok)throw Error(body.error||`Server error (${response.status})`);
  return body;
}
async function loadFromServer() {
  const user = window.MDHAuth?.user;
  const guest = window.MDHAuth?.guest;
  if (user?.mustChangePassword) return;
  const revision = ++dataRevision;
  const isCurrent = () => revision === dataRevision &&
    user === window.MDHAuth?.user && guest === window.MDHAuth?.guest;
  try {
    const data = await api('GET', 'data');
    if (!isCurrent()) return;
    const nextPartners = Array.isArray(data.partners) ? data.partners : [];
    const nextPositions = Array.isArray(data.positions) ? data.positions : [];
    const snapshot = JSON.stringify([nextPartners, nextPositions]);
    $('server-banner').hidden = true;
    if (snapshot !== renderedSnapshot) {
      partners = nextPartners;
      positions = nextPositions;
      renderedSnapshot = snapshot;
      refresh();
    }
    if (!$('students-page').hidden) window.MDHStudents?.load();
    if (!$("analytics-page").hidden) loadPlacementAnalytics();
    if (!$("dashboard-page").hidden) window.MDHPlacements?.loadDashboardReminders();
  } catch (error) {
    if (!isCurrent()) return;
    uiMessage($('server-banner'), 'Could not connect to shared SQLite database: {0}. Run node server.js and open http://localhost:3000.', () => translateUiError(error.message));
    $('server-banner').hidden = false;
    notify("{0}", true, () => translateUiError(error.message));
  }
}
let editingPartnerId = null;
let editingPositionId = null;
let toastTimer;

function notify(message, isError = false, ...args) {
  const toast = $("toast");
  uiMessage(toast, message, ...args);
  toast.classList.toggle("error", isError);
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
}

function setFeedback(id, message, isError = false) {
  const element = $(id);
  if (typeof message === "function") uiMessage(element, "{0}", message);
  else element.textContent = message;
  element.classList.toggle("error-text", isError);
}

function getPartner(id) {
  return partners.find(item => String(item.id) === String(id));
}
function partnerName(id) {
  return getPartner(id)?.name || "Unknown partner";
}
function totalOpenings() {
  return positions.reduce((sum, item) => sum + (item.status === 'Filled' ? 0 : Math.max(0, Number(item.openings) || 0)), 0);
}
function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = String(text);
  if (className) element.className = className;
  return element;
}
function actionButton(label, type, callback) {
  const button = make("button", label, type === "delete" ? "table-action danger" : "table-action");
  button.type = "button";
  button.addEventListener("click", callback);
  return button;
}
function emptyRow(columns, message) {
  const row = document.createElement("tr");
  const cell = make("td", message, "empty-row");
  cell.colSpan = columns;
  row.append(cell);
  return row;
}
function statusPill(position) {
  const available = position.status !== 'Filled' && Number(position.openings) > 0;
  return make('span', available ? 'Open' : 'Filled', available ? 'status-pill available' : 'status-pill full');
}

const pageLabels = {
  "student-archive": "Internship archive", placements: "Internship calendar", history: "Change history",
  applications: "Applications", dashboard: "Dashboard", partners: "Partners", positions: "Job Positions", students: "Students / Interns", analytics: "Analytics",
  "partners-table": "Partner Directory", "positions-table": "Position Directory", "openings-table": "Available Openings"
};
function showPage(name) {
  if (['students','student-archive','placements','history','applications'].includes(name) && (!window.MDHAuth?.user || window.MDHAuth.user.mustChangePassword)) return;
  if (name === 'history' && window.MDHAuth?.user?.role === 'employee') return;
  if(window.MDHAuth?.guest && name==='partners') name='partners-table';
  if(window.MDHAuth?.guest && name==='positions') name='positions-table';
  const destination = $(`${name}-page`);
  if (!destination) {
    console.warn(`Unknown page requested: ${name}`);
    return;
  }
  document.querySelectorAll(".page").forEach(page => { page.hidden = page !== destination; });
  document.querySelectorAll(".nav-btn").forEach(button => {
    const selected = button.dataset.page === name ||
      (name === "partners-table" && button.dataset.page === "partners") ||
      (name === "positions-table" && button.dataset.page === "positions") ||
      (name === "openings-table" && button.dataset.page === "positions");
    button.classList.toggle("active", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  $("current-page-label").textContent = pageLabels[name] || name;
  if (name.endsWith("table")) renderTables();
  if (name === "analytics") {
    renderAnalytics();
    loadPlacementAnalytics();
  }
  if (name === "dashboard") {window.MDHPlacements?.loadDashboardReminders(); window.MDHDocuments?.count();}
  if (name === "student-archive") window.MDHStudentArchive?.load();
  if (name === "placements") window.MDHPlacements?.load();
  if (name === "history") window.MDHPlacements?.loadHistory();
  if(name === "applications") window.MDHDocuments?.applications();
  if (name === "students") window.MDHStudents?.load();
  window.scrollTo(0,0);
}

function renderCounts() {
  const values = {
    partnersCount: partners.length, positionsCount: positions.length, openingsCount: totalOpenings(),
    "snapshot-partners": partners.length, "snapshot-positions": positions.length,
    "snapshot-openings": totalOpenings(), analyticsPartnersCount: partners.length,
    analyticsPositionsCount: positions.length, analyticsOpeningsCount: totalOpenings()
  };
  Object.entries(values).forEach(([id, value]) => { if ($(id)) $(id).textContent = value; });
  uiMessage($("partner-list-count"), "{0} records", partners.length);
  uiMessage($("position-list-count"), "{0} records", positions.length);
}

function renderPartners() {
  const target = $("partners-list");
  target.replaceChildren();
  if (!partners.length) target.append(make("div", "No partners registered yet. Add your first partner above.", "empty-state"));
  for (const partner of partners) {
    const card = make("article", undefined, "record-card");
    const avatar = make("div", String(partner.name || "?").charAt(0).toUpperCase(), "record-avatar");
    const details = make("div", undefined, "record-details");
    details.append(make("h3", partner.name || "Unnamed partner"),
      make("p", `${partner.sector || "—"} · ${partner.city || "—"}`),
      make("small", `${partner.contact || "—"} · ${partner.email || "—"}`));
    const actions = make("div", undefined, "record-actions");
    if(!window.MDHAuth?.guest) actions.append(actionButton("Edit", "edit", () => beginPartnerEdit(partner.id)));
    if(!window.MDHAuth?.guest && window.MDHAuth?.user?.role!=="employee")actions.append(actionButton("Delete", "delete", () => deletePartner(partner.id)));
    card.append(avatar, details, actions);
    target.append(card);
  }
}

function renderPositions() {
  const target = $("positions-list");
  target.replaceChildren();
  if (!positions.length) target.append(make("div", "No positions yet. Register a partner, then add a position.", "empty-state"));
  for (const position of positions) {
    const card = make("article", undefined, "record-card");
    const avatar = make("div", "◇", "record-avatar coral-avatar");
    const details = make("div", undefined, "record-details");
    details.append(make("h3", position.title || "Untitled position"),
      uiMessage(make("p"), "Company: {0}", partnerName(position.partnerId)),
      make("small"));
    details.lastChild.append(uiMessage(make("span"), "Open places: {0}",
      position.status === "Filled" ? 0 : Number(position.openings) || 0),
      " · ", uiMessage(make("span"), position.status || "Open"));
    const actions = make("div", undefined, "record-actions");
    if (window.MDHAuth?.user && !window.MDHAuth.user.mustChangePassword) {
      if (position.status === "Open" && position.openings > 0) {
        actions.append(actionButton("Assign intern", "edit", () => window.MDHPlacements.open({positionId: position.id})));
      }
      actions.append(actionButton("Matching students", "edit", () => {
        window.MDHStudents.selectPosition(position);
        showPage("students");
      }));
    }
    if(!window.MDHAuth?.guest) actions.append(actionButton("Edit", "edit", () => beginPositionEdit(position.id)));
    if(!window.MDHAuth?.guest && window.MDHAuth?.user?.role!=="employee")actions.append(actionButton("Delete", "delete", () => deletePosition(position.id)));
    card.append(avatar, details, actions);
    target.append(card);
  }
}

function populatePartnerOptions() {
  const select = $("position-partner");
  const previousValue = select.value;
  select.replaceChildren();
  const option = make("option", "Select Partner");
  option.value = "";
  select.append(option);
  partners.forEach(partner => {
    const entry = make("option", partner.name || "Unnamed partner");
    entry.value = String(partner.id);
    select.append(entry);
  });
  if (partners.some(p => String(p.id) === previousValue)) select.value = previousValue;
}

function resetPartnerForm() {
  editingPartnerId = null;
  $("partner-form").reset();
  $("partner-form-title").textContent = "Add a new partner";
  $("partner-submit").textContent = "+ Add Partner";
  $("partner-cancel").hidden = true;
}
function resetPositionForm() {
  editingPositionId = null;
  $("position-form").reset();
  $("position-form-title").textContent = "Add a new position";
  $("position-submit").textContent = "+ Add Position";
  $("position-cancel").hidden = true;
}
function beginPartnerEdit(id) {
  const partner = getPartner(id);
  if (!partner) return;
  editingPartnerId = String(id);
  for (const field of ["name", "sector", "city", "contact", "email", "notes"]) {
    $("partner-form").elements.namedItem(field).value = partner[field] || "";
  }
  $("partner-form-title").textContent = "Edit partner";
  $("partner-submit").textContent = "Save Changes";
  $("partner-cancel").hidden = false;
  setFeedback("partner-feedback", "Editing an existing partner.");
  showPage("partners");
  window.MDHDocuments?.list("partners",id);
}
function beginPositionEdit(id) {
  const position = positions.find(p => String(p.id) === String(id));
  if (!position || $("position-submit").disabled) return;
  editingPositionId = String(id);
  populatePartnerOptions();
  $("position-partner").value = String(position.partnerId);
  $("position-title").value = position.title || "";
  $("position-specialization").value = position.specialization || "";
  $("position-openings").value = Number(position.capacity ?? position.openings) || 0;
  $("position-status").value = position.status || "Open";
  $("position-form-title").textContent = "Edit position";
  $("position-submit").textContent = "Save Changes";
  $("position-cancel").hidden = false;
  setFeedback("position-feedback", "Editing an existing position.");
  showPage("positions");
}
async function savePartnerForm(event) {
  event.preventDefault();
  const form = $('partner-form');
  const data = {};
  for (const field of ['name','sector','city','contact','email']) data[field] = form.elements.namedItem(field).value.trim();
  if (Object.values(data).some(v => !v) || !form.reportValidity()) return;
  data.notes=form.elements.notes.value;
  try {
    const old = editingPartnerId;
    const saved=await api(old ? 'PUT' : 'POST', old ? 'partners/' + encodeURIComponent(old) : 'partners', data);
    try { await window.MDHDocuments.upload("partners",saved.id); } catch(e) { alert("Partner saved; document upload failed: "+e.message); }
    resetPartnerForm();
    await loadFromServer();
    setFeedback('partner-feedback','Partner saved in SQLite.');
    notify('Partner saved successfully');
  } catch (error) { setFeedback('partner-feedback',()=>translateUiError(error.message),true); notify("{0}",true,()=>translateUiError(error.message)); }
}
async function savePositionForm(event) {
  event.preventDefault();
  const user = window.MDHAuth?.user;
  const submit = $("position-submit");
  const cancel = $("position-cancel");
  if (!user || submit.disabled) return;
  const data = {
    partnerId:$('position-partner').value,
    title:$('position-title').value.trim(),
    specialization:$('position-specialization').value.trim(),
    openings:Number($('position-openings').value),
    status:$('position-status').value
  };
  if (!getPartner(data.partnerId) || !data.title || !Number.isInteger(data.openings) || data.openings < 0 || data.openings > 100000) {
    setFeedback('position-feedback','Choose a partner, title and 0–100000 openings.',true); return;
  }
  submit.disabled = cancel.disabled = true;
  try {
    const old = editingPositionId;
    await api(old ? 'PUT' : 'POST', old ? 'positions/' + encodeURIComponent(old) : 'positions', data);
    if (user !== window.MDHAuth.user) return;
    resetPositionForm();
    await loadFromServer();
    if (user !== window.MDHAuth.user) return;
    setFeedback('position-feedback','Position saved in SQLite.');
    notify('Position saved successfully');
  } catch (error) {
    if (user === window.MDHAuth.user) setFeedback("position-feedback", () => translateUiError(error.message), true);
  } finally {
    submit.disabled = cancel.disabled = false;
  }
}
async function deletePartner(id) {
  const partner = getPartner(id);
  if(!partner) return;
  const related = positions.filter(p => String(p.partnerId) === String(id)).length;
  if (!confirm(formatUiMessage("Delete {0}?", partner.name) +
    (related ? " " + formatUiMessage("This will also delete {0} positions.", related) : ""))) return;
  try {
    await api('DELETE','partners/' + encodeURIComponent(id));
    if(editingPartnerId === String(id)) resetPartnerForm();
    await loadFromServer(); notify('Partner deleted');
  } catch(error) { notify("{0}",true,()=>translateUiError(error.message)); }
}
async function deletePosition(id) {
  const position = positions.find(p => String(p.id) === String(id));
  if(!position || !confirm(formatUiMessage("Delete position “{0}”?", position.title))) return;
  try {
    await api('DELETE','positions/' + encodeURIComponent(id));
    if(editingPositionId === String(id)) resetPositionForm();
    await loadFromServer(); notify('Position deleted');
  } catch(error) { notify("{0}",true,()=>translateUiError(error.message)); }
}

function createCell(row, content) {
  const cell = document.createElement("td");
  if (content instanceof Node) cell.append(content);
  else cell.textContent = String(content ?? "—");
  row.append(cell);
  return cell;
}
function renderTables() {
  const partnerQuery = $("partners-search").value.trim().toLocaleLowerCase();
  const positionQuery = $("positions-search").value.trim().toLocaleLowerCase();
  const openingQuery = $("openings-search").value.trim().toLocaleLowerCase();
  const pTarget = $("partners-table-body");
  const jTarget = $("positions-table-body");
  const oTarget = $("openings-table-body");
  pTarget.replaceChildren();
  jTarget.replaceChildren();
  oTarget.replaceChildren();

  const matchingPartners = partners.filter(p => [p.name, p.sector, p.city, p.contact, p.email]
    .some(value => String(value || "").toLocaleLowerCase().includes(partnerQuery)));
  for (const p of matchingPartners) {
    const row = document.createElement("tr");
    [p.name, p.sector, p.city, p.contact, p.email].forEach(value => createCell(row, value));
    const actions = make("div", undefined, "table-actions");
    if (window.MDHAuth?.user) {
      actions.append(actionButton("Edit", "edit", () => beginPartnerEdit(p.id)));
      if (window.MDHAuth.user.role !== "employee") {
        actions.append(actionButton("Delete", "delete", () => deletePartner(p.id)));
      }
    }
    createCell(row, actions);
    pTarget.append(row);
  }
  if (!matchingPartners.length) pTarget.append(emptyRow(6, "No matching partner businesses."));
  uiMessage($("partners-table-status"), "Showing {0} of {1} partners", matchingPartners.length, partners.length);

  const matchingPositions = positions.filter(p => [p.title, partnerName(p.partnerId)]
    .some(value => String(value || "").toLocaleLowerCase().includes(positionQuery)));
  for (const p of matchingPositions) {
    const row = document.createElement("tr");
    createCell(row, p.title || "Untitled position");
    createCell(row, partnerName(p.partnerId));
    createCell(row, Math.max(0, Number(p.openings) || 0));
    createCell(row, statusPill(p));
    const actions = make("div", undefined, "table-actions");
    if (window.MDHAuth?.user) {
      actions.append(actionButton("Edit", "edit", () => beginPositionEdit(p.id)));
      if (window.MDHAuth.user.role !== "employee") {
        actions.append(actionButton("Delete", "delete", () => deletePosition(p.id)));
      }
    }
    createCell(row, actions);
    jTarget.append(row);
  }
  if (!matchingPositions.length) jTarget.append(emptyRow(5, "No matching job positions."));
  uiMessage($("positions-table-status"), "Showing {0} of {1} positions", matchingPositions.length, positions.length);

  const cityFilter = $('filter-city').value;
  const sectorFilter = $('filter-sector').value;
  const statusFilter = $('filter-status').value;
  const matchingOpenings = positions.filter(p => {
    const partner = getPartner(p.partnerId);
    const matchesSearch = [p.title, partner?.name].some(v => String(v || '').toLowerCase().includes(openingQuery));
    const matchesCity = !cityFilter || partner?.city === cityFilter;
    const matchesSector = !sectorFilter || partner?.sector === sectorFilter;
    const isOpen = p.status !== 'Filled' && Number(p.openings) > 0;
    const matchesStatus = statusFilter === 'All' || (statusFilter === 'Open' ? isOpen : !isOpen);
    return matchesSearch && matchesCity && matchesSector && matchesStatus;
  });
  for (const p of matchingOpenings) {
    const row = document.createElement('tr');
    createCell(row, partnerName(p.partnerId));
    createCell(row, p.title);
    createCell(row, p.status === 'Filled' ? 0 : p.openings);
    createCell(row, statusPill(p));
    oTarget.append(row);
  }
  if (!matchingOpenings.length) oTarget.append(emptyRow(4,'No placements match these filters.'));
  const availableRoles = matchingOpenings.filter(p => p.status !== 'Filled' && Number(p.openings)>0);
  const total = availableRoles.reduce((s,p)=>s+Number(p.openings),0);
  const distinctPartners = new Set(availableRoles.map(p=>String(p.partnerId))).size;
  uiMessage($('openings-table-status'), "Showing {0} positions · {1} available places across {2} partners", matchingOpenings.length, total, distinctPartners);
  const summary = new Map();
  for (const p of availableRoles) {
    const key=p.title.trim().toLocaleLowerCase();
    if(!summary.has(key)) summary.set(key,{title:p.title, openings:0, partners:new Set()});
    const entry=summary.get(key); entry.openings += Number(p.openings); entry.partners.add(String(p.partnerId));
  }
  const overview=$('capacity-overview');
  overview.replaceChildren();
  for(const role of [...summary.values()].sort((a,b)=>b.openings-a.openings)) {
    const chip=make('div',undefined,'capacity-chip');
    chip.append(make('strong', role.title), uiMessage(make('small'), 'Open places: {0}', role.openings),
      uiMessage(make('small'), 'Partners: {0}', role.partners.size));
    overview.append(chip);
  }
  if(!summary.size) overview.append(make('p','No available places with these filters.','muted'));
}
function renderBars(chart, entries, emptyMessage) {
  chart.replaceChildren();
  const total = entries.reduce((sum, {count}) => sum + count, 0);
  if (!total) {
    chart.append(uiMessage(make("p", undefined, "empty-state"), emptyMessage));
    return;
  }
  for (const {name, count, translate, style} of entries) {
    const heading = make("div", undefined, "sector-heading");
    const label = make("span");
    if (translate) uiMessage(label, name);
    else {
      label.textContent = name;
      label.setAttribute("data-no-translate", "");
    }
    const share = count / total * 100;
    heading.append(label, make("strong", `${count} · ${Math.round(share)}%`));
    const track = make("div", undefined, "sector-track");
    track.setAttribute("aria-hidden", "true");
    const fill = make("div", undefined, style ? `sector-fill ${style}` : "sector-fill");
    fill.style.width = `${share}%`;
    track.append(fill);
    const row = make("div", undefined, "sector-row");
    row.append(heading, track);
    chart.append(row);
  }
}

function renderAnalytics() {
  const sectors = new Map();
  for (const partner of partners) {
    const sector = partner.sector || "";
    sectors.set(sector, (sectors.get(sector) || 0) + 1);
  }
  const entries = Array.from(sectors, ([sector, count]) =>
    ({name: sector || "Unspecified sector", count, translate: !sector})
  ).sort((a, b) => b.count - a.count);
  renderBars($("sector-chart"), entries, "Add partners to display sector analytics.");
}

function renderInternSectors() {
  if (!placementAnalytics) return;
  const period = $("analytics-month").value
    ? `${$("analytics-year").value}-${$("analytics-month").value}`
    : `${$("analytics-year").value}-`;
  const totals = new Map();
  for (const {month, sector, count} of placementAnalytics.activity) {
    if (month.startsWith(period)) totals.set(sector, (totals.get(sector) || 0) + count);
  }
  const entries = Array.from(totals, ([sector, count]) =>
    ({name: sector || "Unspecified sector", count, translate: !sector})
  ).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  renderBars($("intern-sector-chart"), entries, "No intern assignments in this period.");
}

async function loadPlacementAnalytics() {
  const user = window.MDHAuth?.user;
  $("placement-analytics").hidden = !user || user.mustChangePassword;
  if ($("placement-analytics").hidden) return;
  const revision = ++analyticsRevision;
  const current = () => window.MDHAuth?.user === user && revision === analyticsRevision;
  const feedback = $("analytics-chart-feedback");
  try {
    const data = await api("GET", "analytics");
    if (!current()) return;
    feedback.hidden = true;
    if (JSON.stringify(data) === JSON.stringify(placementAnalytics)) return;
    placementAnalytics = data;
    renderBars($("application-status-chart"), (data.applications||[]).map(r=>({name:r.status,count:r.count,translate:true})), "No applications yet.");
    const thisYear = String(new Date().getFullYear());
    const select = $("analytics-year");
    const selected = select.value || thisYear;
    const years = new Set([thisYear, ...data.activity.map(row => row.month.slice(0, 4))]);
    select.replaceChildren(...[...years].sort().reverse().map(year => new Option(year, year)));
    select.value = years.has(selected) ? selected : thisYear;
    renderInternSectors();
    renderBars($("occupancy-chart"), [
      {name: "Occupied places", count: data.occupancy.occupied, translate: true},
      {name: "Available places", count: data.occupancy.available, translate: true, style: "sector-fill-available"}
    ], "No capacity in open positions.");
  } catch (error) {
    if (!current()) return;
    uiMessage(feedback, "Could not load placement charts. {0}", () => translateUiError(error.message));
    feedback.hidden = false;
  }
}

function updateFilterOptions() {
  for (const [id,key] of [['filter-city','city'],['filter-sector','sector']]) {
    const select=$(id); const selected=select.value;
    select.replaceChildren();
    const all=make('option',key==='city'?'All cities':'All sectors'); all.value=''; select.append(all);
    for(const v of [...new Set(partners.map(p=>p[key]).filter(Boolean))].sort()) {
      const option=make('option',v); option.value=v; select.append(option);
    }
    if([...select.options].some(o=>o.value===selected)) select.value=selected;
  }
}
function refresh() {
  updateFilterOptions();
  renderCounts();
  renderPartners();
  renderPositions();
  populatePartnerOptions();
  renderTables();
  renderAnalytics();
}

function downloadFile(filename, contents, mime) {
  const url = URL.createObjectURL(new Blob([contents], { type: mime }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  notify("Exported {0}", false, filename);
}
function csvValue(value) {
  // Quoting every cell prevents accidental spreadsheet formula evaluation.
  let data = String(value ?? "");
  if (/^[\s]*[=+\-@\t\r]/.test(data)) data = "'" + data;
  return '"' + data.replace(/"/g, '""') + '"';
}
function exportCsv(filename, headers, rows) {
  const csv = [headers, ...rows].map(row => row.map(csvValue).join(",")).join("\r\n");
  downloadFile(filename, "\uFEFF" + csv, "text/csv;charset=utf-8");
}
function initialize() {
  $("analytics-year").addEventListener("change", renderInternSectors);
  const monthSelect = $("analytics-month");
  monthSelect.append(uiMessage(new Option("", ""), "All months"));
  for (let month = 0; month < 12; month++) {
    const option = new Option("", String(month + 1).padStart(2, "0"));
    monthSelect.append(uiMessage(option, "{0}", () =>
      new Intl.DateTimeFormat(appLanguage, {month: "long", timeZone: "UTC"}).format(new Date(Date.UTC(2000, month)))
    ));
  }
  monthSelect.addEventListener("change", renderInternSectors);
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-page], [data-go]");
    if (trigger) showPage(trigger.dataset.page || trigger.dataset.go);
  });
  $("partner-form").addEventListener("submit", savePartnerForm);
  $("position-form").addEventListener("submit", savePositionForm);
  $("partner-cancel").addEventListener("click", () => { resetPartnerForm(); setFeedback("partner-feedback", "Editing cancelled."); });
  $("position-cancel").addEventListener("click", () => { resetPositionForm(); setFeedback("position-feedback", "Editing cancelled."); });
  ['partners-search','positions-search','openings-search'].forEach(id => $(id).addEventListener('input',renderTables));
  ['filter-city','filter-sector','filter-status'].forEach(id => $(id).addEventListener('change',renderTables));
  $('clear-filters').addEventListener('click',()=>{
    $('openings-search').value=''; $('filter-city').value=''; $('filter-sector').value=''; $('filter-status').value='Open'; renderTables();
  });
  $('import-local').addEventListener('click',async()=>{
    try {
      const oldPartners=JSON.parse(localStorage.getItem('partners') || '[]');
      const oldPositions=JSON.parse(localStorage.getItem('positions') || '[]');
      if(!Array.isArray(oldPartners) || !Array.isArray(oldPositions)) throw Error('Old records have an invalid format');
      if(!oldPartners.length && !oldPositions.length) return notify('No old browser records found',true);
      if(!confirm(formatUiMessage("Import {0} partners and {1} positions from this browser? Existing SQLite records will not be overwritten.", oldPartners.length, oldPositions.length))) return;
      const result=await api('POST','import',{partners:oldPartners,positions:oldPositions});
      await loadFromServer();
      notify("Imported {0} partners and {1} positions", false, result.partnersImported, result.positionsImported);
    } catch(error) { notify('Import failed: {0}', true, () => translateUiError(error.message)); }
  });
  $("export-json").addEventListener("click", () => {
    downloadFile("md-hellas-backup.json", JSON.stringify({ exportedAt: new Date().toISOString(), partners, positions: positions.map(p => ({...p, openings:p.capacity ?? p.openings})) }, null, 2), "application/json");
  });
  $("export-partners-csv").addEventListener("click", () => exportCsv("md-hellas-partners.csv",
    ["Business", "Sector", "City", "Contact", "Email"],
    partners.map(p => [p.name, p.sector, p.city, p.contact, p.email])));
  $("export-positions-csv").addEventListener("click", () => exportCsv("md-hellas-positions.csv",
    ["Job Title", "Partner", "Available Openings", "Status"],
    positions.map(p => [p.title, partnerName(p.partnerId), p.openings, p.status])));
  refresh();
  showPage('dashboard');
  window.MDHReload=loadFromServer;
  window.MDHClear=()=>{
    dataRevision++;
    renderedSnapshot = null;
    analyticsRevision++;
    placementAnalytics = null;
    $("placement-analytics").hidden = true;
    $("analytics-chart-feedback").hidden = true;
    $("intern-sector-chart").replaceChildren();
    $("occupancy-chart").replaceChildren();
    $("application-status-chart").replaceChildren();
    $("analytics-year").replaceChildren();
    $("analytics-month").value = "";
    window.MDHWorkbook?.clear();
    window.MDHPlacements?.clear();
    window.MDHStudentArchive?.clear();
    $('server-banner').hidden = true;
    partners=[];
    positions=[];
    resetPartnerForm();
    resetPositionForm();
    window.MDHStudents?.clear();
    showPage('dashboard');
    refresh();
  };
  window.MDHAuth?.start().then(ok=>{if(ok)loadFromServer();});
  // Changes from other employees become visible without reloading the page.
  setInterval(() => { if (document.hidden) return;
    if (window.MDHAuth?.user || window.MDHAuth?.guest) loadFromServer();
    const user = window.MDHAuth?.user;
    if (!window.MDHAuth?.guest && (!user || user.role === "developer" || user.mustChangePassword)) {
      window.MDHAuth?.refreshStatus().catch(() => {});
    }
    if (!$("placements-page").hidden) window.MDHPlacements?.load();
    if (!$("history-page").hidden) window.MDHPlacements?.loadHistory();
  }, 15000);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize);
else initialize();
