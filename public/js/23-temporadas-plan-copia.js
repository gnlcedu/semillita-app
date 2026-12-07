/* Semillita · Copia de seguridad (zona de adultos)
   Tomado de «Semillita mejoras» (v0.5) y adaptado a la v0.6. Más adelante: temporadas y plan del día.
   Se carga después de 18-plataformas.js y antes de 07-aprender-adultos.js.
   - backupData(): texto JSON con todo S (perfiles, personaje, rasgos, stickers, medallas, camino…) y los dibujos
     de la galería (claves semillita.gal.*).
   - restoreData(txt): revisa la copia y reemplaza el progreso. Devuelve null si salió bien o el texto del error.
   - El formato de semillita.v1 no cambia: solo se agrega S.settings.lastBackup (opcional). */
window.VIEWS = window.VIEWS || {};
const todayK = () => new Date().toISOString().slice(0,10);

/* íconos monocromos para los botones de la copia */
Object.assign(window.PLANO_MONO,{
  descargar:'<path d="M12 4v10M7.5 9.8L12 14.3l4.5-4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 16v3h14v-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  subir:'<path d="M12 15V5M7.5 9.5L12 5l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 16v3h14v-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  copiar:'<rect x="8" y="8" width="11" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  pegar:'<rect x="5" y="5" width="14" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="9" y="3" width="6" height="4" rx="1.5" fill="currentColor"/><path d="M9 12h6M9 16h4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
});

/* ---------- 1. Copia de seguridad ---------- */
const BK_GAL='semillita.gal.';
function backupData(){
  const gal={};
  try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k && k.startsWith(BK_GAL)) gal[k]=localStorage.getItem(k); } }catch(e){}
  return JSON.stringify({app:'semillita', v:1, fecha:new Date().toISOString(), S, gal});
}
/* lee el texto y lo revisa sin tocar nada; devuelve {d} o {err} */
function leerCopia(txt){
  let d; try{ d=JSON.parse(String(txt||'').trim()); }catch(e){ return {err:'Ese texto no es una copia válida.'}; }
  if (!d || d.app!=='semillita' || !d.S || typeof d.S!=='object' || !Array.isArray(d.S.profiles)) return {err:'Esa copia no es de Semillita.'};
  return {d};
}
function restoreData(txt){
  const r=leerCopia(txt); if (r.err) return r.err;
  const d=r.d, n=d.S;
  n.settings = n.settings && typeof n.settings==='object' ? n.settings : {unlockAll:false, voice:true};
  n.progress = n.progress && typeof n.progress==='object' ? n.progress : {};
  if (n.current && !n.profiles.some(p=>p.id===n.current)) n.current=null;
  S=n; save();
  try{ Object.entries(d.gal||{}).forEach(([k,v])=>{ if (k.startsWith(BK_GAL) && typeof v==='string') localStorage.setItem(k,v); }); }catch(e){}
  return null;
}
function resumenCopia(d){
  const f=Date.parse(d.fecha), n=d.S.profiles.length;
  const nombres=d.S.profiles.map(p=>esc(p.name||'')).filter(Boolean).join(', ');
  return `Copia del <b>${isNaN(f)?'día desconocido':new Date(f).toLocaleDateString('es-DO',{day:'numeric',month:'long',year:'numeric'})}</b> con ${n} ${n===1?'perfil':'perfiles'}${nombres?` (${nombres})`:''}.`;
}
function backupCard(){
  const last=S.settings.lastBackup, t=last?Date.parse(last):NaN, days=isNaN(t)?null:Math.floor((Date.now()-t)/864e5);
  const viejo = days===null || days>14;
  const cuando = days===null ? 'Todavía no has hecho ninguna copia.' : `Última copia: ${days===0?'hoy':days===1?'ayer':'hace '+days+' días'}.`;
  return `<div class="card" id="bkc" style="margin-bottom:var(--s-4)"><h3 style="font-size:var(--fs-md);margin-bottom:var(--s-2)">💾 Copia de seguridad</h3>
    <p class="muted" style="font-size:var(--fs-sm);margin:0 0 var(--s-3)">Guarda todo en un archivo: perfiles, personaje, animalito, estrellas, stickers, medallas, lecturas y dibujos. Úsala si cambias de celular o si se borran los datos del navegador.</p>
    <p role="status" style="font-weight:800;font-size:var(--fs-sm);margin:0 0 var(--s-3);${viejo?'background:var(--butter);border-radius:var(--r-sm);padding:var(--s-2) var(--s-3)':''}">${cuando}${viejo?' Te recomendamos hacer una ahora.':''}</p>
    <div class="grades">
      <button class="chip" id="bk-dl">${kic('descargar')} Descargar archivo</button>
      <button class="chip" id="bk-cp">${kic('copiar')} Copiar texto</button>
      <label class="chip" style="cursor:pointer">${kic('subir')} Restaurar archivo<input type="file" id="bk-fi" accept=".json,.txt,application/json,text/plain" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none"></label>
      <button class="chip" id="bk-ps">${kic('pegar')} Pegar texto</button>
    </div>
    <p class="muted" id="bk-msg" role="status" style="font-size:var(--fs-sm);font-weight:700;margin:var(--s-2) 0 0"></p><div id="bk-area"></div></div>`;
}
function bindBackup(){
  const card=app.querySelector('#bkc'); if (!card) return;
  const $=s=>card.querySelector(s), msg=h=>{ $('#bk-msg').innerHTML=h; };
  const mark=()=>{ S.settings.lastBackup=new Date().toISOString(); save(); };
  const area=$('#bk-area');
  const mostrarTexto=t=>{ area.innerHTML=`<textarea readonly aria-label="Texto de la copia" style="width:100%;height:110px;margin-top:var(--s-3);font-size:var(--fs-2xs);border-radius:var(--r-sm);border:var(--bw) solid var(--line-2);padding:var(--s-2)">${esc(t)}</textarea>`;
    const ta=area.querySelector('textarea'); ta.focus(); ta.select(); mark(); msg('Selecciona todo el texto, cópialo y guárdalo en una nota, un correo o WhatsApp.'); };
  /* paso de confirmación antes de reemplazar */
  const confirmar=txt=>{ const r=leerCopia(txt); if (r.err){ msg(r.err); return; }
    area.innerHTML=`<div class="card" style="margin-top:var(--s-3);background:var(--butter);border-color:var(--butterD)"><p style="margin:0 0 var(--s-2);font-size:var(--fs-sm)">${resumenCopia(r.d)}</p>
      <p style="margin:0 0 var(--s-3);font-size:var(--fs-sm);font-weight:700">El progreso que hay ahora en este dispositivo se reemplaza por el de la copia.</p>
      <div class="grades"><button class="btn" id="bk-ok">Restaurar esta copia</button><button class="chip" id="bk-no">Cancelar</button></div></div>`;
    msg('');
    area.querySelector('#bk-no').addEventListener('click',()=>{ area.innerHTML=''; msg('No se cambió nada.'); });
    area.querySelector('#bk-ok').addEventListener('click',()=>{ const err=restoreData(txt); if (err){ msg(err); return; }
      toast('✅ Progreso restaurado'); go({name:'profiles'}); }); };
  $('#bk-dl').addEventListener('click',()=>{
    try{ const b=new Blob([backupData()],{type:'application/json'}), a=document.createElement('a');
      a.href=URL.createObjectURL(b); a.download=`semillita-copia-${todayK()}.json`; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000); mark();
      msg('Listo. Busca el archivo en «Descargas». Si no aparece, usa «Copiar texto».'); }
    catch(e){ msg('No se pudo descargar aquí. Usa «Copiar texto».'); } });
  $('#bk-cp').addEventListener('click',()=>{ const t=backupData();
    try{ navigator.clipboard.writeText(t).then(()=>{ mark(); msg('Copiado. Pégalo en una nota, un correo o WhatsApp para guardarlo.'); }, ()=>mostrarTexto(t)); }
    catch(e){ mostrarTexto(t); } });
  $('#bk-fi').addEventListener('change',e=>{ const f=e.target.files&&e.target.files[0]; if(!f) return;
    const r=new FileReader(); r.onload=()=>confirmar(r.result); r.onerror=()=>msg('No se pudo leer el archivo.'); r.readAsText(f); e.target.value=''; });
  $('#bk-ps').addEventListener('click',()=>{
    area.innerHTML=`<textarea id="bk-tx" aria-label="Texto de la copia" placeholder="Pega aquí el texto de tu copia" style="width:100%;height:110px;margin-top:var(--s-3);font-size:var(--fs-xs);border-radius:var(--r-sm);border:var(--bw) solid var(--line-2);padding:var(--s-2)"></textarea><button class="btn soft full" id="bk-chk" style="margin-top:var(--s-2)">Revisar copia</button>`;
    area.querySelector('#bk-tx').focus();
    area.querySelector('#bk-chk').addEventListener('click',()=>confirmar(area.querySelector('#bk-tx').value)); });
}

/* ---------- zona de adultos: tarjeta de copia después de los ajustes ---------- */
const _vAdultsBk=vAdults;
vAdults=function(){
  _vAdultsBk();
  const first=app.querySelector('.top + .card'); if (!first) return;
  first.insertAdjacentHTML('afterend', backupCard());
  bindBackup();
};
