'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 const $=id=>document.getElementById(id);
 const theme=$('theme-toggle');
 function setTheme(value){document.documentElement.dataset.theme=value;localStorage.setItem('mdh-theme',value);theme.textContent=value==='dark'?'☀':'☾';}
 setTheme(localStorage.getItem('mdh-theme')==='dark'?'dark':'light');
 theme.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
 const pass=$('auth-password'), toggle=$('password-visibility'), meter=$('password-meter');
 function visibility(show){pass.type=show?'text':'password';toggle.setAttribute('aria-pressed',String(show));toggle.setAttribute('aria-label',typeof translateText==='function'?translateText(show?'Hide password':'Show password'):(show?'Hide password':'Show password'));toggle.textContent=show?'◌':'◉';}
 toggle.addEventListener('click',()=>visibility(pass.type==='password'));
 function updateMeter(){const setup=!$('auth-name-label').hidden;meter.hidden=!setup;const value=pass.value;const points=Number(value.length>=12)+Number(value.length>=16)+Number(/[a-z]/i.test(value)&&/\d/.test(value))+Number(/[^\w\s]/.test(value));$('meter-fill').style.width=(points*25)+'%';$('meter-fill').style.background=points>=3?'#35d6ae':points>=2?'#f4c26a':'#fb7185';}
 pass.addEventListener('input',updateMeter);new MutationObserver(updateMeter).observe($('auth-name-label'),{attributes:true,attributeFilter:['hidden']});
 $('auth-form').addEventListener('reset',()=>{visibility(false);queueMicrotask(updateMeter)});
 new MutationObserver(()=>{if($('auth-screen').hidden)visibility(false)}).observe($('auth-screen'),{attributes:true,attributeFilter:['hidden']});
 updateMeter();
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&$('auth-screen').hidden){e.preventDefault();document.querySelector('.page:not([hidden]) input[type=search]')?.focus();}});
});
