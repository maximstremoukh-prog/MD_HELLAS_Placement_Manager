"use strict";

// MD HELLAS Placement Manager — SQLite-backed shared workspace.
// Open via server.js, not Live Server or file://.
const $ = (id) => document.getElementById(id);
let partners = [];
let positions = [];
let accessToken = sessionStorage.getItem('md-hellas-key') || '';
let requesting = false;
let connectionAvailable = false;
function setConnectionStatus(connected) {
  connectionAvailable = connected;
  const badge = document.querySelector('.top-pill');
  if (!badge) return;
  badge.classList.toggle('disconnected', !connected);
  badge.lastChild.textContent = connected ? ' Connected to SQLite' : ' Database offline';
}


async function api(method, resource, data) {
  const options = { method, headers: { 'X-App-Token': accessToken } };
  if (data !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(data);
  }
  let response = await fetch('/api/' + resource, options);
  if (response.status === 401) {
    const key = window.prompt('Enter the MD HELLAS server access key:');
    if (key === null) throw Error('Access key is required');
    accessToken = key;
    sessionStorage.setItem('md-hellas-key', key);
    options.headers['X-App-Token'] = key;
    response = await fetch('/api/' + resource, options);
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(body.error || `Server error (${response.status})`);
  return body;
}
async function loadFromServer() {
  if (requesting) return;
  requesting = true;
  try {
    const data = await api('GET', 'data');
    partners = Array.isArray(data.partners) ? data.partners : [];
    positions = Array.isArray(data.positions) ? data.positions : [];
    $('server-banner').hidden = true;
    setConnectionStatus(true);
    refresh();
  } catch (error) {
    setConnectionStatus(false);
    $('server-banner').textContent = 'Could not connect to shared SQLite database: ' + error.message + '. Run node server.js and open http://localhost:3000.';
    $('server-banner').hidden = false;
    notify(error.message, true);
  } finally {
    requesting = false;
  }
}
let editingPartnerId = null;
let editingPositionId = null;
let toastTimer;

function notify(message, isError = false) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
}

function setFeedback(id, message, isError = false) {
  const element = $(id);
  element.textContent = message;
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
function openPositionCount() {
  return positions.filter(item => item.status !== 'Filled' && Number(item.openings) > 0).length;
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
  dashboard: "Dashboard", partners: "Partners", positions: "Job Positions", analytics: "Analytics",
  "partners-table": "Partner Directory", "positions-table": "Position Directory", "openings-table": "Available Openings"
};
function showPage(name) {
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
  if (name === "positions") populatePartnerOptions();
  if (name.endsWith("table")) renderTables();
  if (name === "analytics") renderAnalytics();
  window.scrollTo(0,0);
}

function renderCounts() {
  const values = {
    partnersCount: partners.length, positionsCount: openPositionCount(), openingsCount: totalOpenings(),
    "snapshot-partners": partners.length, "snapshot-positions": positions.length,
    "snapshot-openings": totalOpenings(), analyticsPartnersCount: partners.length,
    analyticsPositionsCount: positions.length, analyticsOpeningsCount: totalOpenings()
  };
  Object.entries(values).forEach(([id, value]) => { if ($(id)) $(id).textContent = value; });
  $("partner-list-count").textContent = `${partners.length} records`;
  $("position-list-count").textContent = `${positions.length} records`;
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
    actions.append(actionButton("Edit", "edit", () => beginPartnerEdit(partner.id)),
      actionButton("Delete", "delete", () => deletePartner(partner.id)));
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
      make("p", `Company: ${partnerName(position.partnerId)}`),
      make("small", `${position.status === 'Filled' ? 0 : Number(position.openings) || 0} available places · ${position.status || 'Open'}`));
    const actions = make("div", undefined, "record-actions");
    actions.append(actionButton("Edit", "edit", () => beginPositionEdit(position.id)),
      actionButton("Delete", "delete", () => deletePosition(position.id)));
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
  for (const field of ["name", "sector", "city", "contact", "email"]) {
    $("partner-form").elements.namedItem(field).value = partner[field] || "";
  }
  $("partner-form-title").textContent = "Edit partner";
  $("partner-submit").textContent = "Save Changes";
  $("partner-cancel").hidden = false;
  setFeedback("partner-feedback", "Editing an existing partner.");
  showPage("partners");
}
function beginPositionEdit(id) {
  const position = positions.find(p => String(p.id) === String(id));
  if (!position) return;
  editingPositionId = String(id);
  populatePartnerOptions();
  $("position-partner").value = String(position.partnerId);
  $("position-title").value = position.title || "";
  $("position-openings").value = Number(position.openings) || 0;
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
  try {
    const old = editingPartnerId;
    await api(old ? 'PUT' : 'POST', old ? 'partners/' + encodeURIComponent(old) : 'partners', data);
    resetPartnerForm();
    await loadFromServer();
    setFeedback('partner-feedback','Partner saved in SQLite.');
    notify('Partner saved successfully');
  } catch (error) { setFeedback('partner-feedback',error.message,true); notify(error.message,true); }
}
async function savePositionForm(event) {
  event.preventDefault();
  const data = {
    partnerId:$('position-partner').value,
    title:$('position-title').value.trim(),
    openings:Number($('position-openings').value),
    status:$('position-status').value
  };
  if (!getPartner(data.partnerId) || !data.title || !Number.isInteger(data.openings) || data.openings < 0 || data.openings > 100000) {
    setFeedback('position-feedback','Choose a partner, title and 0–100000 openings.',true); return;
  }
  try {
    const old = editingPositionId;
    await api(old ? 'PUT' : 'POST', old ? 'positions/' + encodeURIComponent(old) : 'positions', data);
    resetPositionForm();
    await loadFromServer();
    setFeedback('position-feedback','Position saved in SQLite.');
    notify('Position saved successfully');
  } catch(error) { setFeedback('position-feedback',error.message,true); notify(error.message,true); }
}
async function deletePartner(id) {
  const partner = getPartner(id);
  if(!partner) return;
  const related = positions.filter(p => String(p.partnerId) === String(id)).length;
  if (!confirm(`Delete ${partner.name}?${related ? ` This will also delete ${related} positions.` : ''}`)) return;
  try {
    await api('DELETE','partners/' + encodeURIComponent(id));
    if(editingPartnerId === String(id)) resetPartnerForm();
    await loadFromServer(); notify('Partner deleted');
  } catch(error) { notify(error.message,true); }
}
async function deletePosition(id) {
  const position = positions.find(p => String(p.id) === String(id));
  if(!position || !confirm(`Delete position “${position.title}”?`)) return;
  try {
    await api('DELETE','positions/' + encodeURIComponent(id));
    if(editingPositionId === String(id)) resetPositionForm();
    await loadFromServer(); notify('Position deleted');
  } catch(error) { notify(error.message,true); }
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
    actions.append(actionButton("Edit", "edit", () => beginPartnerEdit(p.id)),
      actionButton("Delete", "delete", () => deletePartner(p.id)));
    createCell(row, actions);
    pTarget.append(row);
  }
  if (!matchingPartners.length) pTarget.append(emptyRow(6, "No matching partner businesses."));
  $("partners-table-status").textContent = `Showing ${matchingPartners.length} of ${partners.length} partners`;

  const matchingPositions = positions.filter(p => [p.title, partnerName(p.partnerId)]
    .some(value => String(value || "").toLocaleLowerCase().includes(positionQuery)));
  for (const p of matchingPositions) {
    const row = document.createElement("tr");
    createCell(row, p.title || "Untitled position");
    createCell(row, partnerName(p.partnerId));
    createCell(row, p.status === 'Filled' ? 0 : Math.max(0, Number(p.openings) || 0));
    createCell(row, statusPill(p));
    const actions = make("div", undefined, "table-actions");
    actions.append(actionButton("Edit", "edit", () => beginPositionEdit(p.id)),
      actionButton("Delete", "delete", () => deletePosition(p.id)));
    createCell(row, actions);
    jTarget.append(row);
  }
  if (!matchingPositions.length) jTarget.append(emptyRow(5, "No matching job positions."));
  $("positions-table-status").textContent = `Showing ${matchingPositions.length} of ${positions.length} positions`;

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
  $('openings-table-status').textContent = `Showing ${matchingOpenings.length} positions · ${total} available places across ${distinctPartners} partners`;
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
    chip.append(make('strong',`${role.title}: ${role.openings} places`),make('small',`${role.partners.size} partner${role.partners.size===1?'':'s'}`));
    overview.append(chip);
  }
  if(!summary.size) overview.append(make('p','No available places with these filters.','muted'));
}
function renderAnalytics() {
  const chart = $("sector-chart");
  chart.replaceChildren();
  if (!partners.length) {
    chart.append(make("div", "Add partners to display sector analytics.", "empty-state"));
    return;
  }
  const sectors = new Map();
  for (const partner of partners) {
    const sector = String(partner.sector || "Unspecified");
    sectors.set(sector, (sectors.get(sector) || 0) + 1);
  }
  [...sectors.entries()].sort((a, b) => b[1] - a[1]).forEach(([name, count]) => {
    const row = make("div", undefined, "sector-row");
    const heading = make("div", undefined, "sector-heading");
    heading.append(make("span", name), make("strong", `${count} · ${Math.round(count / partners.length * 100)}%`));
    const track = make("div", undefined, "sector-track");
    const fill = make("div", undefined, "sector-fill");
    fill.style.width = `${count / partners.length * 100}%`;
    track.append(fill);
    row.append(heading, track);
    chart.append(row);
  });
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
  notify(`Exported ${filename}`);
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
  $("today-label").textContent = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date());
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
      if(!confirm(`Import ${oldPartners.length} partners and ${oldPositions.length} positions from this browser? Existing SQLite records will not be overwritten.`)) return;
      const result=await api('POST','import',{partners:oldPartners,positions:oldPositions});
      await loadFromServer();
      notify(`Imported ${result.partnersImported} partners and ${result.positionsImported} positions`);
    } catch(error) { notify('Import failed: ' + error.message,true); }
  });
  $("export-json").addEventListener("click", () => {
    downloadFile("md-hellas-backup.json", JSON.stringify({ exportedAt: new Date().toISOString(), partners, positions }, null, 2), "application/json");
  });
  $("export-partners-csv").addEventListener("click", () => exportCsv("md-hellas-partners.csv",
    ["Business", "Sector", "City", "Contact", "Email"],
    partners.map(p => [p.name, p.sector, p.city, p.contact, p.email])));
  $("export-positions-csv").addEventListener("click", () => exportCsv("md-hellas-positions.csv",
    ["Job Title", "Partner", "Available Openings", "Status"],
    positions.map(p => [p.title, partnerName(p.partnerId), p.status === 'Filled' ? 0 : p.openings, p.status])));
  setConnectionStatus(false);
  refresh();
  showPage('dashboard');
  loadFromServer();
  // Changes from other employees become visible without reloading the page.
  setInterval(() => { if(!document.hidden) loadFromServer(); }, 15000);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize);
else initialize();
