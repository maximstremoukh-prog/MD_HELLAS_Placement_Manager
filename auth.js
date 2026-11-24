"use strict";
(function(){
  const $=id=>document.getElementById(id);
  let user=null, boot=false, guest=false;
  async function request(path,method='GET',body){
    const response=await fetch('/api/auth/'+path,{method,credentials:'same-origin',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw Error(data.error||'Request failed');return data;
  }
  function show(message=''){$('auth-screen').hidden=false;$('auth-message').textContent=message;}
  function hide(){$('auth-screen').hidden=true;$('auth-message').textContent='';}
  function setSetup(enabled){boot=enabled;$('auth-heading').textContent=enabled?'Create first Developer account':'Sign in';$('auth-submit').textContent=enabled?'Create Developer account':'Sign in';$('setup-key-label').hidden=!enabled;$('auth-name-label').hidden=!enabled;$('auth-password').autocomplete=enabled?'new-password':'current-password';}
  const roleTitle={developer:'Developer',owner:'Owner',administrator:'Administrator',employee:'Employee'};
  function closePanels(){$('team-panel').hidden=true;$('change-password-panel').hidden=true;}
  function refreshUser(u){guest=false;document.body.classList.remove("is-guest");$("visitor-bar").hidden=true;$("guest-login").hidden=true;$("auth-logout").hidden=false;$("auth-password-nav").hidden=false;user=u;$('auth-person').textContent=u?`${u.name} · ${roleTitle[u.role]}`:'';$('auth-users-nav').hidden=!u||!['developer','owner','administrator'].includes(u.role);$('import-local').hidden=!!u&&!['developer','owner'].includes(u.role); hide();if(u.mustChangePassword){closePanels();$('change-password-panel').hidden=false;show('Please change the temporary password first, using the Change password section after sign-in.');$('auth-screen').hidden=true;}}
  function enterGuest(){
    user=null; guest=true;
    document.body.classList.add('is-guest');
    $('visitor-bar').hidden=false;
    $('auth-person').textContent='Visitor · View only';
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
    window.MDHClear?.();try{const status=await request('status');setSetup(status.needsSetup);}catch{setSetup(false);}show();
  }
  async function start(){
    try {const r=await request('me');refreshUser(r.user);return true;}
    catch {user=null;try{const s=await request('status');setSetup(s.needsSetup);}catch{}show();return false;}
  }
  async function loadUsers(){
    const data=await request('users');const root=$('users-table');root.replaceChildren();
    const table=document.createElement('table');table.className='team-table';
    const head=document.createElement('tr');for(const t of ['Name','Email','Role','Status','Action']){const th=document.createElement('th');th.textContent=t;head.append(th);}table.append(head);
    for(const row of data.users){const tr=document.createElement('tr');for(const t of [row.name,row.email,roleTitle[row.role],row.active?'Active':'Disabled']){const td=document.createElement('td');td.textContent=t;tr.append(td);}
      const td=document.createElement('td');if(row.id!==user.id && row.role!=='developer' && (user.role==='developer'||(user.role==='owner'&&['administrator','employee'].includes(row.role))||(user.role==='administrator'&&row.role==='employee'))){
        const b=document.createElement('button');b.type='button';b.textContent=row.active?'Disable':'Enable';b.addEventListener('click',async()=>{if(!confirm(`${row.active?'Disable':'Enable'} ${row.name}?`))return;try{await request('users/'+encodeURIComponent(row.id),'PATCH',{active:!row.active});await loadUsers();}catch(e){$('team-feedback').textContent=e.message;}});td.append(b);
      }tr.append(td);table.append(tr);
    }root.append(table);
  }
  function showTeam(){closePanels();$('team-panel').hidden=false;const roles=user.role==='developer'?['owner','administrator','employee']:user.role==='owner'?['administrator','employee']:['employee'];const select=$('new-user-role');select.replaceChildren();for(const role of roles){const o=document.createElement('option');o.value=role;o.textContent=roleTitle[role];select.append(o);}loadUsers().catch(e=>$('team-feedback').textContent=e.message);}
  document.addEventListener('DOMContentLoaded',()=>{
    // Remove legacy shared API keys from browser storage.
    sessionStorage.removeItem('md-hellas-key');
    $('guest-entry').addEventListener('click',enterGuest);
    $('guest-login').addEventListener('click',guestToLogin);
    $('visitor-sign-in').addEventListener('click',guestToLogin);
    $('auth-form').addEventListener('submit',async e=>{e.preventDefault();$('auth-message').textContent='';const b={email:$('auth-email').value.trim(),password:$('auth-password').value};
      try{if(boot){b.name=$('auth-name').value.trim();b.setupKey=$('auth-setup-key').value;}
        const r=await request(boot?'setup':'login','POST',b);refreshUser(r.user);$('auth-form').reset();await window.MDHReload?.();
      }catch(err){show(err.message);}
    });
    $('auth-logout').addEventListener('click',async()=>{try{await request('logout','POST');}catch{}user=null;window.MDHClear?.();closePanels();setSetup(false);show();});
    $('auth-users-nav').addEventListener('click',showTeam);
    $('auth-password-nav').addEventListener('click',()=>{closePanels();$('change-password-panel').hidden=false;});
    $('create-user-form').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));try{await request('users','POST',data);e.target.reset();$('team-feedback').textContent='Account created. Share the temporary password securely with the staff member.';await loadUsers();}catch(err){$('team-feedback').textContent=err.message;}});
    $('change-password-form').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));try{const r=await request('password','POST',data);refreshUser(r.user);$('password-feedback').textContent='Password changed successfully.';e.target.reset();closePanels();await window.MDHReload?.();}catch(err){$('password-feedback').textContent=err.message;}});
  });
  window.MDHAuth={start,show,get user(){return user;},get guest(){return guest;}};
})();
