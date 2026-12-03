"use strict";
(function(){
  const $=id=>document.getElementById(id);
  let user=null, boot=false, guest=false;
  let maintenance = null;
  let maintenanceSaving = false;
  let maintenanceRevision = 0;

  function paintMaintenance() {
    $('maintenance-notice').hidden = maintenance !== true;
    $('guest-entry').hidden = maintenance === true;
    $('apply-entry').hidden = maintenance === true;
    $('guest-entry-note').hidden = maintenance === true;
    const button = $('maintenance-toggle');
    button.hidden = user?.role !== 'developer' || user.mustChangePassword;
    button.disabled = maintenance === null || maintenanceSaving;
    button.setAttribute('aria-pressed', String(maintenance === true));
    uiMessage(button, maintenance ? 'Disable maintenance mode' : 'Enable maintenance mode');
  }

  function applyMaintenance(enabled) {
    maintenance = enabled;
    if (enabled && (guest || (user && user.role !== 'developer'))) endSession();
    paintMaintenance();
  }

  async function refreshStatus() {
    const revision = maintenanceRevision;
    const status = await request('status');
    if (!maintenanceSaving && revision === maintenanceRevision) applyMaintenance(status.maintenance === true);
    return status;
  }

  async function toggleMaintenance() {
    if (user?.role !== 'developer' || maintenance === null || maintenanceSaving) return;
    const actor = user;
    maintenanceRevision++;
    maintenanceSaving = true;
    paintMaintenance();
    try {
      const result = await api('PUT', 'maintenance', {enabled: !maintenance});
      if (actor === user) applyMaintenance(result.maintenance);
    } catch (error) {
      if (actor === user) notify('{0}', true, () => translateUiError(error.message));
    } finally {
      maintenanceSaving = false;
      paintMaintenance();
    }
  }
  async function request(path,method='GET',body){
    const response=await fetch('/api/auth/'+path,{method,credentials:'same-origin',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
    const data=await response.json().catch(()=>({}));
    if (response.status === 503 && data.code === 'MAINTENANCE') applyMaintenance(true);
    if (!response.ok) {
      const error = Error(data.error || 'Request failed');
      error.code = data.code;
      throw error;
    }
    return data;
  }
  function show(message=''){
    $('auth-screen').hidden=false;
    if (message) uiMessage($('auth-message'), "{0}", () => translateUiError(message));
    else $('auth-message').textContent='';
  }
  function hide(){$('auth-screen').hidden=true;$('auth-message').textContent='';}
  function setSetup(enabled){boot=enabled;$('auth-heading').textContent=enabled?'Create first Developer account':'Sign in';$('auth-submit').textContent=enabled?'Create Developer account':'Sign in';$('setup-key-label').hidden=!enabled;$('auth-name-label').hidden=!enabled;$('auth-password').autocomplete=enabled?'new-password':'current-password';}
  const roleTitle={developer:'Developer',owner:'Owner',administrator:'Administrator',employee:'Employee'};
  function closePanels(){$('team-panel').hidden=true;$('change-password-panel').hidden=true;}
  function setStaffNavigation(visible) {
    $('student-archive-nav').hidden = !visible;
    $('applications-nav').hidden = !visible;
    $('dashboard-applications-link').hidden = !visible;
    if(!visible) for(const id of ['applications-list','partners-doc-list','students-doc-list']) $(id).replaceChildren();
    $('students-archive-link').hidden = !visible;
    $('placements-nav').hidden = !visible;
    $('dashboard-calendar-link').hidden = !visible;
    const showHistory = visible && user.role !== 'employee';
    $('history-nav').hidden = !showHistory;
    $('dashboard-history-link').hidden = !showHistory;
  }

  function refreshUser(nextUser) {
    user=nextUser;
    guest=false;
    const pending=user.mustChangePassword;
    document.body.classList.remove('is-guest');
    document.body.classList.toggle('must-change-password',pending);
    $('visitor-bar').hidden=true;
    $('guest-login').hidden=true;
    $('auth-logout').hidden=false;
    $('auth-password-nav').hidden=pending;
    const role = document.createElement('span');
    uiMessage(role, roleTitle[user.role]);
    $('auth-person').replaceChildren(`${user.name} · `, role);
    $('auth-users-nav').hidden=pending || !['developer','owner','administrator'].includes(user.role);
    $('import-local').hidden=!['developer','owner'].includes(user.role);
    $('students-nav').hidden=pending;
    window.MDHWorkbook?.clear();
    window.MDHWorkbook?.updateAccess();
    setStaffNavigation(!pending);
    paintMaintenance();
    hide();
    if(pending){
      closePanels();
      $('change-password-panel').hidden=false;
      $('password-feedback').textContent='Choose a new password to access the workspace.';
      $('change-password-form').elements.oldPassword.focus();
    }
  }
  function enterGuest(){
    if (maintenance === true) return;
    user=null; guest=true;
    document.body.classList.remove('must-change-password');
    document.body.classList.add('is-guest');
    $('students-nav').hidden=true;
    setStaffNavigation(false);
    $('visitor-bar').hidden=false;
    uiMessage($('auth-person'), 'Visitor · View only');
    $('auth-users-nav').hidden=true;
    $('auth-password-nav').hidden=true;
    $('auth-logout').hidden=true;
    $('guest-login').hidden=false;
    $('team-panel').hidden=true;
    $('change-password-panel').hidden=true;
    hide();
    window.MDHClear?.();
    window.MDHReload?.();
  }
  async function guestToLogin(){
    guest=false;document.body.classList.remove('is-guest');$('visitor-bar').hidden=true;
    window.MDHClear?.();try{const status=await refreshStatus();setSetup(status.needsSetup);}catch{setSetup(false);}show();
  }
  async function start(){
    try {const r=await request('me');refreshUser(r.user);await refreshStatus().catch(()=>{});return Boolean(user);}
    catch {user=null;try{const s=await refreshStatus();setSetup(s.needsSetup);show();}catch{show('Open this app from the Node server to sign in.');}return false;}
  }
  async function loadUsers(){
    const manager=user;
    const data=await request('users');
    if (manager!==user) return;
    const root=$('users-table');root.replaceChildren();
    const table=document.createElement('table');table.className='team-table';
    const head=document.createElement('tr');for(const t of ['Name','Email','Role','Status','Action']){const th=document.createElement('th');th.textContent=t;head.append(th);}table.append(head);
    for(const row of data.users){const tr=document.createElement('tr');for(const t of [row.name,row.email,roleTitle[row.role],row.active?'Active':'Disabled']){const td=document.createElement('td');td.textContent=t;tr.append(td);}
      const td=document.createElement('td');if(row.id!==user.id && row.role!=='developer' && (user.role==='developer'||(user.role==='owner'&&['administrator','employee'].includes(row.role))||(user.role==='administrator'&&row.role==='employee'))){
        const b=document.createElement('button');b.type='button';b.textContent=row.active?'Disable':'Enable';b.addEventListener('click',async()=>{if(!confirm(`${translateText(row.active?'Disable':'Enable')} ${row.name}?`))return;try{await request('users/'+encodeURIComponent(row.id),'PATCH',{active:!row.active});await loadUsers();}catch(e){uiMessage($('team-feedback'), '{0}', () => translateUiError(e.message));}});td.append(b);
      }tr.append(td);table.append(tr);
    }root.append(table);
  }
  function showTeam(){closePanels();$('team-panel').hidden=false;const roles=user.role==='developer'?['owner','administrator','employee']:user.role==='owner'?['administrator','employee']:['employee'];const select=$('new-user-role');select.replaceChildren();for(const role of roles){const o=document.createElement('option');o.value=role;o.textContent=roleTitle[role];select.append(o);}select.value='employee';$('team-feedback').textContent='';loadUsers().catch(e=>uiMessage($('team-feedback'), '{0}', () => translateUiError(e.message)));}
  document.addEventListener('DOMContentLoaded',()=>{
    // Remove legacy shared API keys from browser storage.
    sessionStorage.removeItem('md-hellas-key');
    $('maintenance-toggle').addEventListener('click', toggleMaintenance);
    $('guest-entry').addEventListener('click',enterGuest);
    $('guest-login').addEventListener('click',guestToLogin);
    $('visitor-sign-in').addEventListener('click',guestToLogin);
    $('auth-form').addEventListener('submit',async e=>{e.preventDefault();$('auth-message').textContent='';const b={email:$('auth-email').value.trim(),password:$('auth-password').value};
      try{if(boot){b.name=$('auth-name').value.trim();b.setupKey=$('auth-setup-key').value;}
        const r=await request(boot?'setup':'login','POST',b);refreshUser(r.user);$('auth-form').reset();if(r.user.role === 'developer') await refreshStatus().catch(()=>{});if(!r.user.mustChangePassword)await window.MDHReload?.();
      }catch(err){show(err.code === 'MAINTENANCE' ? '' : err.message);}
    });
    $('auth-logout').addEventListener('click',async()=>{
      try { await request('logout','POST'); }
      catch (error) { notify("{0}", true, () => translateUiError(error.message)); return; }
      endSession();
    });
    $('auth-users-nav').addEventListener('click',showTeam);
    $('auth-password-nav').addEventListener('click',()=>{closePanels();$('change-password-panel').hidden=false;});
    $('create-user-form').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const submit=e.target.querySelector('button[type=submit]');submit.disabled=true;try{await request('users','POST',data);e.target.reset();$('new-user-role').value='employee';$('team-feedback').textContent='Account created. Share the temporary password securely with the staff member.';await loadUsers();}catch(err){uiMessage($('team-feedback'), '{0}', () => translateUiError(err.message));}finally{submit.disabled=false;}});
    $('change-password-form').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));try{const r=await request('password','POST',data);refreshUser(r.user);$('password-feedback').textContent='Password changed successfully.';e.target.reset();closePanels();await window.MDHReload?.();}catch(err){uiMessage($('password-feedback'), '{0}', () => translateUiError(err.message));}});
  });
  function endSession(message = "") {
    user = null;
    guest = false;
    document.body.classList.remove('must-change-password', 'is-guest');
    $('students-nav').hidden = true;
    setStaffNavigation(false);
    window.MDHClear?.();
    closePanels();
    $('users-table').replaceChildren();
    $('create-user-form').reset();
    $('change-password-form').reset();
    setSetup(false);
    paintMaintenance();
    show(message);
  }
  window.MDHAuth={start, refreshStatus, maintenance:()=>applyMaintenance(true), expire:()=>endSession('Session expired. Sign in again.'),get user(){return user;},get guest(){return guest;}};
})();
