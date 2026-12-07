/* Semillita · Copia de seguridad (zona de adultos), temporadas (Navidad y Carnaval) y plan del día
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
  luces:'<path d="M2 6 Q12 13 22 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><g fill="currentColor"><rect x="5" y="8" width="3" height="2.6" rx=".8"/><ellipse cx="6.5" cy="14.5" rx="2.8" ry="3.8"/><rect x="10.5" y="9.6" width="3" height="2.6" rx=".8"/><ellipse cx="12" cy="16" rx="2.8" ry="3.8"/><rect x="16" y="8" width="3" height="2.6" rx=".8"/><ellipse cx="17.5" cy="14.5" rx="2.8" ry="3.8"/></g>',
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

/* =========================================================
   2. TEMPORADAS (Navidad; Carnaval vendrá en la fase 4)
   - season(): 'navidad', 'carnaval' o null. Automática: Navidad del 1 de diciembre al 6 de enero (Día de Reyes),
     Carnaval en febrero. Se puede fijar en la zona de adultos (S.settings.season: auto, navidad, carnaval, none).
   - TEMP[s]: nombre, pieza del ícono, fechas y saludo de cada temporada.
   - Navidad: juguete «Arbolito de Navidad», guirnalda y sección especial en el inicio, gorro navideño para el
     animalito (ACC.gorroNav) y para el niño (acc.cabeza 'navidad'), 6 stickers (st_nav_…) y lámina para colorear.
   - Lo de temporada solo se ofrece en su temporada; si el niño lo tiene puesto, puede quitárselo después.
   ========================================================= */
function season(){
  const o=(S.settings&&S.settings.season)||'auto'; if (o!=='auto') return o==='none'?null:o;
  const d=new Date(), m=d.getMonth()+1, day=d.getDate();
  if (m===12 || (m===1 && day<=6)) return 'navidad';
  if (m===2) return 'carnaval';
  return null;
}
const TEMP={
  navidad:{n:'Navidad', ic:'nav_arbol', fechas:'del 1 de diciembre al 6 de enero',
    hola:p=>`¡Feliz Navidad, ${esc(p.name)}! Soy ${mname(p.avatar)}. ¿Decoramos el arbolito?`}
};
window.season=season; window.TEMP=TEMP;

(function(){
const {K,P,Pn,C,E,R,F,D,L,Lo,svg,bola,estrella}=PLANO_KIT, PL=window.PLANO;
const ROJO='#EE8A86', ORO=K.amarillo, PINO=K.verde;
const ARBOL='M150 30 L206 108 H178 L230 180 H196 L254 262 H46 L104 180 H70 L122 108 H94Z';
const ARBOL_DER='M150 30 L206 108 H178 L230 180 H196 L254 262 H150Z';

/* ---------- piezas planas ---------- */
Object.assign(PL,{
  nav_arbol:()=>svg(`${R(44,80,12,12,2,K.cafe)}${P('M50 8 L70 34 H60 L78 58 H66 L86 82 H14 L34 58 H22 L40 34 H30Z',PINO)}${F('M50 8 L70 34 H60 L78 58 H66 L86 82 H50Z',shade(PINO,-.08))}${Pn('M50 8 L70 34 H60 L78 58 H66 L86 82 H14 L34 58 H22 L40 34 H30Z',PINO)}${bola(42,46,4.5,ROJO,2)}${bola(60,66,4.5,K.azul,2)}${bola(34,72,4.5,ORO,2)}${bola(56,38,4,K.ros,2)}${estrella(50,10,10,4.5,ORO)}`),
  nav_bola:(c=ROJO)=>svg(`${R(43,8,14,12,3,ORO)}${bola(50,56,34,c,10)}${L('M22 50 Q50 64 78 50',shade(c,.45),3.4)}${L('M26 66 Q50 78 74 66',shade(c,.45),2.4)}`),
  nav_campana:()=>svg(`${P('M50 16 Q26 18 26 50 Q26 68 14 78 H86 Q74 68 74 50 Q74 18 50 16Z',ORO)}${F('M50 16 Q74 18 74 50 Q74 68 86 78 H56 Q62 60 60 40 Q58 22 50 16Z',shade(ORO,-.08))}${Pn('M50 16 Q26 18 26 50 Q26 68 14 78 H86 Q74 68 74 50 Q74 18 50 16Z',ORO)}${C(50,84,8,shade(ORO,-.15))}${P('M50 16 Q34 2 28 12 Q36 22 50 16Z',ROJO)}${P('M50 16 Q66 2 72 12 Q64 22 50 16Z',ROJO)}${C(50,16,5,ROJO)}`),
  nav_baston:()=>svg(`${Lo('M62 92 V36 Q62 14 44 14 Q28 14 28 32','#FFFFFF',13)}<path d="M62 92 V36 Q62 14 44 14 Q28 14 28 32" fill="none" stroke="${ROJO}" stroke-width="13" stroke-dasharray="7 9"/>`),
  nav_regalo:()=>svg(`${R(16,42,68,48,4,K.cielo)}${R(10,30,80,16,4,shade(K.cielo,-.06))}${R(44,30,12,60,1,ROJO)}${P('M50 30 Q30 8 22 20 Q28 32 50 30Z',ROJO)}${P('M50 30 Q70 8 78 20 Q72 32 50 30Z',ROJO)}${C(50,29,5,shade(ROJO,-.1))}`),
  nav_estrella:()=>svg(estrella(50,52,44,19,ORO)+estrella(50,52,22,10,shade(ORO,.4))),
  nav_frutas:()=>svg(`${[[60,40],[68,34],[74,42],[64,48],[72,50],[80,36]].map(([x,y])=>C(x,y,6,K.lav)).join('')}${L('M70 30 Q72 22 78 20',K.cafe,2.4)}${C(34,44,15,ROJO)}${L('M34 30 Q34 24 38 22',K.cafe,2.6)}<g transform="translate(38 24) rotate(-30)">${E(6,0,7,3.6,K.hoja)}</g>${C(52,50,12,'#F2C46B')}${P('M8 56 H92 Q88 88 50 88 Q12 88 8 56Z',K.madera)}${L('M18 66 H82',shade(K.madera,-.15),2)}`),
  nav_camello:()=>svg(`${estrella(16,14,9,4,ORO)}${[[30,64],[40,66],[58,66],[68,64]].map(([x,y])=>R(x-3,y,7,26,3,shade(K.madera,-.08))).join('')}${E(48,60,30,15,K.madera)}${P('M32 52 Q42 26 56 50Z',K.madera)}${P('M72 58 Q82 40 78 24 L88 22 Q94 40 84 62Z',K.madera)}${E(88,22,9,6,K.madera)}${D(90,20,1.6,K.tinta)}${R(34,46,30,14,3,ROJO)}${L('M36 60 V64 M42 60 V64 M48 60 V64 M54 60 V64 M60 60 V64',ORO,2)}${P('M40 46 L42 36 L46 42 L49 34 L52 42 L56 36 L58 46Z',ORO)}`),
  nav_gorro:()=>svg(`${P('M14 74 C14 40 40 22 62 24 Q86 28 94 54 Q96 62 90 66 Q84 52 72 50 Q84 60 84 74Z',ROJO)}${R(8,68,82,16,8,'#FFFFFF')}${C(90,68,8,'#FFFFFF')}`)
});
window.TOY_ILU.arbolito='nav_arbol';
[['🎄','nav_arbol'],['🎁','nav_regalo'],['🔔','nav_campana']].forEach(([e,n])=>{ if(!window.ILU_EMO[e]) window.ILU_EMO[e]=n; });

/* ---------- gorro navideño ---------- */
/* animalito: espacio de 200 (BASE cabeza 100,56 en 21-animales.js) */
ACC.gorroNav=['hat','Gorro navideño',1,`${P('M62 62 C62 30 84 16 106 18 Q134 22 148 46 Q152 54 148 60 Q140 46 126 44 Q138 52 142 62Z',ROJO)}${R(56,54,92,14,7,'#FFFFFF')}${C(150,58,8,'#FFFFFF')}`,'navidad'];
/* «Mi amigo»: lo de otra temporada no se ofrece, salvo que ya lo tenga puesto (así se lo puede quitar) */
const _vFriendT=vFriend;
vFriend=function(...a){ const p=prof(), s=season(), puesto=new Set(Object.values((p&&p.outfit)||{}));
  const fuera=Object.entries(ACC).filter(([k,x])=>x[4] && x[4]!==s && !puesto.has(k)), guardo={};
  fuera.forEach(([k,x])=>{ guardo[k]=x; delete ACC[k]; });
  try{ return _vFriendT.apply(this,a); } finally { Object.assign(ACC,guardo); } };
/* «Mi personaje»: el gorro del niño, igual */
const NINO_TEMP=window.NINO_TEMP={navidad:[['cabeza','navidad','Gorro navideño']]};
if (window.VIEWS.miNino){ const _mn=window.VIEWS.miNino;
  window.VIEWS.miNino=function(...a){ const p=prof(), s=season(), acc=(p&&p.nino&&p.nino.acc)||{}, puestos=[];
    Object.entries(NINO_TEMP).forEach(([t,l])=>l.forEach(([r,k,n])=>{ const lista=NINO_OPC.acc[r];
      if ((t===s || acc[r]===k) && !lista.some(x=>x[0]===k)){ lista.push([k,n,1]); puestos.push([lista,k]); } }));
    try{ return _mn.apply(this,a); } finally { puestos.forEach(([lista,k])=>lista.splice(lista.findIndex(x=>x[0]===k),1)); } };
}

/* ---------- stickers de Navidad ---------- */
const NAV_STK=['st_nav_arbol','st_nav_regalo','st_nav_campana','st_nav_estrella','st_nav_frutas','st_nav_camello'];
if (!STK.includes(NAV_STK[0])){ STK_PAGES.push(['Navidad',STK.length]); STK.push(...NAV_STK); }
Object.assign(window.STK_NOMBRE=window.STK_NOMBRE||{},{st_nav_arbol:'Arbolito de Navidad',st_nav_regalo:'Regalo',st_nav_campana:'Campana',
  st_nav_estrella:'Estrella de Belén',st_nav_frutas:'Uvas y manzanas de Navidad',st_nav_camello:'Camello de los Reyes Magos'});
const STK_TEMP=window.STK_TEMP={navidad:NAV_STK}, todosTemp=()=>Object.values(STK_TEMP).flat();
/* los stickers de temporada solo salen en su temporada (la mitad de las veces, mientras falten) */
const conSTK=(lista,fn)=>{ const copia=STK.slice(); STK.length=0; STK.push(...lista); try{ return fn(); } finally { STK.length=0; STK.push(...copia); } };
const _giveT=giveSticker;
giveSticker=function(prob=1){
  const p=prof(); if(!p || Math.random()>prob) return; const mios=p.stickers||[], s=season();
  const libres=(STK_TEMP[s]||[]).filter(x=>!mios.includes(x));
  if (libres.length && Math.random()<.5) return conSTK(libres,()=>_giveT(1));
  const tt=todosTemp(); return conSTK(STK.filter(x=>!tt.includes(x)),()=>_giveT(1));
};

/* ---------- lámina para colorear ---------- */
if (typeof COLORING!=='undefined') COLORING.arbolito=['Arbolito',`<path d="M150 22 L200 92 H174 L222 160 H190 L246 236 H54 L110 160 H78 L126 92 H100Z"/><polygon points="${STAR(150,24,20,9)}"/><rect x="132" y="236" width="36" height="34"/><circle cx="130" cy="130" r="9"/><circle cx="170" cy="112" r="9"/><circle cx="118" cy="198" r="10"/><circle cx="180" cy="190" r="10"/><circle cx="150" cy="160" r="9"/><rect x="40" y="246" width="44" height="34" rx="4"/><path d="M62 246v34M40 262h44"/><rect x="212" y="252" width="40" height="28" rx="4"/><path d="M232 252v28"/><path d="M0 280H300"/>`];

/* ---------- juguete: Arbolito de Navidad ---------- */
const BOLAS=[['roja','rojas',ROJO],['dorada','doradas',ORO],['azul','azules',K.azul],['rosada','rosadas',K.ros],['morada','moradas',K.lav]];
const COSAS={campana:['Campana','nav_campana',40],baston:['Bastón de dulce','nav_baston',40],regalo:['Regalo','nav_regalo',50],estrella:['Estrella','nav_estrella',58]};
/* «Noche de paz» (Franz Gruber, 1818, dominio público): [frecuencia, tiempos] */
const NOCHE=(()=>{ const G=392,A=440,E=329.63,D5=587.33,B=493.88,C5=523.25;
  return [[G,1.5],[A,.5],[G,1],[E,3],[G,1.5],[A,.5],[G,1],[E,3],[D5,2],[D5,1],[B,3],[C5,2],[C5,1],[G,3],[A,2],[A,1],[C5,1.5],[B,.5],[A,1],[G,1.5],[A,.5],[G,1],[E,3]]; })();
const luces=()=>[[100,100,200,100],[78,172,222,172],[56,252,244,252]].map(([x1,y1,x2,y2],r)=>{
  let s=Pn(`M${x1} ${y1-6} Q150 ${y1+18} ${x2} ${y2-6}`,shade(PINO,-.3));
  for(let i=0;i<=8;i++){ const t=i/8, x=x1+(x2-x1)*t, y=(1-t)*(1-t)*(y1-6)+2*(1-t)*t*(y1+18)+t*t*(y2-6), c=[ORO,ROJO,K.cielo,K.ros][(i+r)%4];
    s+=`<g${RM?'':` style="animation:twinkle ${(1.2+((i+r)%3)*.4).toFixed(1)}s ${((i%4)*.2).toFixed(1)}s infinite"`}>${E(+x.toFixed(1),+(y+5).toFixed(1),4.5,6,c)}</g>`; }
  return s; }).join('');

function toyArbolito(root){
  const lv=LV(); let sel={b:0}, puestos=[], meta=null, encendidas=false, musica=[];
  const estrellitas=Array.from({length:7},(_,i)=>`<span class="abs" style="left:${8+i*13}%;top:${10+(i*37)%60}%;width:12px;height:12px${RM?'':`;animation:twinkle ${2+i%3}s ${(i*.3).toFixed(1)}s infinite`}">${svg(estrella(50,50,46,20,'#FFF6E6'))}</span>`).join('');
  addHTML(root, `<div id="az" class="abs" style="inset:0 0 var(--tbar-h) 0;overflow:hidden;background:#FBEFD9;touch-action:manipulation">
      <div class="abs" aria-hidden="true" style="left:5%;top:6%;width:24%;max-width:140px;aspect-ratio:3/4;background:#5B6AA8;border:6px solid ${K.madera};border-radius:var(--r-sm);overflow:hidden">${estrellitas}<span class="abs" style="right:8%;top:8%;width:30%">${ilu('luna','100%')}</span></div>
      <div class="abs" aria-hidden="true" style="left:0;right:0;bottom:0;height:20%;background:${K.madera};border-top:3px solid ${shade(K.madera,-.2)}"></div>
      <svg id="tr" class="abs" viewBox="0 0 300 330" aria-hidden="true" style="left:50%;bottom:6%;transform:translateX(-50%);height:84%;max-width:94%">
        ${R(134,258,32,34,4,K.cafe)}${R(98,282,104,14,5,shade(ROJO,-.08))}${P('M106 296 H194 L184 328 H116Z',ROJO)}
        ${P(ARBOL,PINO)}${F(ARBOL_DER,shade(PINO,-.08))}${Pn(ARBOL,PINO)}
        <g id="lt"></g><path id="pst" d="M${STAR(150,30,26,11).replace(/ /g,' L')}Z" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="4 4"/></svg>
      <div id="gl" class="abs" role="status" style="top:12px;right:12px;max-width:62%;background:var(--card);border:var(--bw) solid var(--line);border-radius:var(--r-md);padding:var(--s-2) var(--s-3);font-weight:800;font-size:var(--fs-sm);display:none;z-index:4"></div></div>
    <div class="tbar">${BOLAS.map((b,i)=>`<button data-b="${i}" aria-label="Bola ${b[0]}" class="${i?'':'on'}">${ilu('nav_bola','1.2em',b[2])}</button>`).join('')}${Object.entries(COSAS).map(([k,c])=>`<button data-c="${k}" aria-label="${c[0]}">${ilu(c[1],'1.2em')}</button>`).join('')}<span class="sep"></span><button id="lz" aria-label="Luces">${kic('luces')}</button><button id="ms" aria-label="Canción">${kic('musica')}</button><button id="cl" aria-label="Quitar los adornos">${kic('reiniciar')}</button></div>`);
  const az=root.querySelector('#az'), tr=root.querySelector('#tr'), gl=root.querySelector('#gl');
  scenePet(root,{at:'right:3%;bottom:calc(var(--tbar-h) + 4px)',size:56,prop:ilu('nav_regalo','100%'),cls:'pet-navidad'});
  const cuenta=()=>{ const c={}; puestos.forEach(p=>c[p.k]=(c[p.k]||0)+1); return c; };
  function nuevaMeta(){ if (lv<2) return; gl.style.display='block';
    if (lv===2){ const a=pick(BOLAS), b=pick(BOLAS.filter(x=>x!==a)), na=rnd(2,4), nb=rnd(1,3);
      meta={txt:`Pon ${na} bolas ${a[1]} y ${nb} ${nb>1?'bolas '+b[1]:'bola '+b[0]}`, ok:'¡Arbolito listo!', test:c=>(c[a[0]]||0)>=na && (c[b[0]]||0)>=nb}; }
    else { const n=pick([6,8,10,12]), a=pick(BOLAS);
      meta={txt:`Pon ${n} adornos en total. La mitad, bolas ${a[1]}`, ok:`¡Exacto! ${n/2} es la mitad de ${n}`, test:c=>puestos.length===n && (c[a[0]]||0)===n/2}; }
    gl.textContent=meta.txt; tsay(meta.txt); }
  const revisar=()=>{ if (meta && meta.test(cuenta())){ const m=meta; meta=null; sparks(gl,8); win(m.ok); setTimeout(nuevaMeta,2800); } };
  /* punta del árbol en la pantalla (viewBox 300×330, centrado) */
  const punta=()=>{ const r=tr.getBoundingClientRect(), a=az.getBoundingClientRect(), e=Math.min(r.width/300,r.height/330);
    return {x:r.left-a.left+(r.width-300*e)/2+150*e, y:r.top-a.top+(r.height-330*e)/2+30*e}; };
  function poner(x,y){
    let k, pieza, tam=34, color;
    if (sel.c){ const c=COSAS[sel.c]; k=sel.c; pieza=c[1]; tam=c[2]; }
    else { const b=BOLAS[sel.b]; k=b[0]; pieza='nav_bola'; color=b[2]; }
    if (k==='estrella'){ puestos.filter(p=>p.k==='estrella').forEach(quitar); const q=punta(); x=q.x; y=q.y; root.querySelector('#pst').style.display='none'; tsay('¡La estrella va en la punta!'); }
    const el=document.createElement('div'); el.className='abs'; el.setAttribute('aria-hidden','true');
    el.style.cssText=`left:${x-tam/2}px;top:${y-tam/2}px;width:${tam}px;height:${tam}px;z-index:2`;
    el.innerHTML=ilu(pieza,'100%',color); az.appendChild(el);
    if (!RM && el.animate) el.animate([{transform:'scale(.3)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.7},{transform:'scale(1)'}],{duration:320,easing:'ease-out'});
    const p={el,k}; puestos.push(p); popS();
    el.addEventListener('pointerdown',ev=>{ ev.stopPropagation(); quitar(p); note(300,.1,'sine',.06); });
    revisar();
  }
  function quitar(p){ p.el.remove(); const i=puestos.indexOf(p); if(i>=0) puestos.splice(i,1); if (p.k==='estrella') root.querySelector('#pst').style.display=''; }
  az.addEventListener('pointerdown',e=>{ if (e.target.closest('#gl')) return; const q=rel(az,e); poner(q.x,q.y); });
  const marcar=b=>root.querySelectorAll('[data-b],[data-c]').forEach(x=>x.classList.toggle('on',x===b));
  root.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click',()=>{ sel={b:+b.dataset.b}; marcar(b); tsay(`Bola ${BOLAS[sel.b][0]}`); }));
  root.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>{ sel={c:b.dataset.c}; marcar(b); tsay(COSAS[sel.c][0]); }));
  root.querySelector('#lz').addEventListener('click',e=>{ encendidas=!encendidas; e.currentTarget.classList.toggle('on',encendidas);
    root.querySelector('#lt').innerHTML=encendidas?luces():''; if (encendidas) react('happy'); tsay(encendidas?'¡Luces encendidas!':'Luces apagadas'); });
  root.querySelector('#ms').addEventListener('click',()=>{ musica.forEach(clearTimeout); musica=[]; let t=0;
    NOCHE.forEach(([f,d])=>{ musica.push(setTimeout(()=>{ note(f,d*.4+.3,'triangle',.16); note(f*2,.4,'sine',.03); dance(); },t)); t+=d*380; });
    tsay('Noche de paz'); });
  root.querySelector('#cl').addEventListener('click',()=>{ puestos.slice().forEach(quitar); tsay('Arbolito sin adornos'); });
  setTimeout(nuevaMeta,2600);
  return ()=>musica.forEach(clearTimeout);
}
TOYS.push({id:'arbolito', name:'Arbolito de Navidad', icon:'🎄', c:'mint', season:'navidad', hidden:true, open:toyArbolito,
  hi:'¡Decora el arbolito! Elige un adorno y toca donde lo quieras poner.', hi2:'¡Decora el arbolito y cumple el reto!'});

/* ---------- inicio: guirnalda, saludo y sección especial ---------- */
const DECO=window.TEMP_DECO={}; const guirnalda=s=>{ if (s!=='navidad') return DECO[s]?DECO[s]():'';
  let b=''; for(let i=0;i<16;i++){ const x=12+i*25, y=10+Math.abs(Math.sin(i*1.05))*12, c=[ROJO,ORO,K.hoja,K.cielo][i%4];
    b+=`<g${RM?'':` style="animation:twinkle ${(1.4+(i%3)*.5).toFixed(1)}s ${((i%4)*.25).toFixed(2)}s infinite"`}>${R(x-2,y-1,4,4,1,K.grisO)}${E(x,y+8,5,7,c)}</g>`; }
  return `<div class="temporada-deco" aria-hidden="true"><svg viewBox="0 0 400 34" preserveAspectRatio="none" style="width:100%;height:30px;display:block;margin:0 0 var(--s-1)">${L('M0 6 Q50 28 100 8 T200 8 T300 8 T400 6',K.grisO,1.6)}${b}</svg></div>`; };
const _vHomeT=vHome;
vHome=function(...a){
  const s=season(), p=prof(), saludar=!!(s && TEMP[s] && p && !greeted);
  if (saludar) greeted=true;                        /* el saludo de temporada reemplaza al normal */
  const r=_vHomeT.apply(this,a);
  const hero=app.querySelector('.hero'); if (!s || !TEMP[s] || !p || !hero) return r;
  hero.insertAdjacentHTML('beforebegin', guirnalda(s));
  const hi=TEMP[s].hola(p), bub=hero.querySelector('.bubble'); if (bub) bub.innerHTML=hi;
  if (saludar) setTimeout(()=>speak(hi),500);
  const st=TOYS.filter(t=>t.season===s);
  const pri=app.querySelector('.h-sec.first'); if (st.length && pri) pri.classList.remove('first');   /* la sección especial pasa a ser la primera */
  if (st.length) hero.insertAdjacentHTML('afterend', `<h2 class="h-sec first">${ilu(TEMP[s].ic,'1.1em')} Especial de ${TEMP[s].n}</h2><div class="toys">${st.map(t=>`<button class="toytile bg-${t.c}" data-ts="${t.id}"><span class="ic">${toyIcon(t,'1.25em')}</span><b>${t.name}</b></button>`).join('')}</div>`);
  bind('[data-ts]', el=>go({name:'toy',toy:el.dataset.ts}));
  return r;
};

/* ---------- zona de adultos: elegir la temporada ---------- */
const _vAdultsT=vAdults;
vAdults=function(...a){
  const r=_vAdultsT.apply(this,a);
  const bk=app.querySelector('#bkc'); if (!bk) return r;
  const o=S.settings.season||'auto', ops=[['auto','Automática'],...Object.entries(TEMP).map(([k,t])=>[k,t.n]),['none','Ninguna']];
  bk.insertAdjacentHTML('afterend', `<div class="card" style="margin-bottom:var(--s-4)"><h3 style="font-size:var(--fs-md);margin-bottom:var(--s-2)">${ilu('nav_arbol','1.2em')} Temporadas</h3>
    <div class="grades">${ops.map(([k,n])=>`<button class="chip ${o===k?'on':''}" data-season="${k}" aria-pressed="${o===k}">${n}</button>`).join('')}</div>
    <p class="muted" style="font-size:var(--fs-xs);margin:var(--s-2) 0 0">Automática: ${Object.values(TEMP).map(t=>`${t.n} ${t.fechas}`).join('; ')}. Trae juegos, stickers y ropa especiales.</p></div>`);
  bind('[data-season]', el=>{ S.settings.season=el.dataset.season; save(); render(); });
  return r;
};
})();

/* =========================================================
   3. PLAN DEL DÍA
   - Cada día, para cada niño, 3 actividades: Crear, Pensar y Explorar. Se eligen entre los juguetes que menos ha
     usado (p.toyTime) y que estén disponibles (los de temporada, solo en su temporada).
   - Se guarda en p.plan = {d, items:[{c,id}], done:[], bonus} (campo opcional). El día es el local.
   - Una actividad se marca al jugarla 45 s o al cumplir un reto (win). Al completar las 3: 5 puntos, un sticker
     y p.planDias +1 (medallas «Mi plan» y «Constante»). Sin reloj a la vista ni avisos de «te falta».
   ========================================================= */
(function(){
const {K,P,C,R,F,D,L,svg,estrella}=PLANO_KIT, PL=window.PLANO;
PL.plan_cal=()=>svg(`${R(12,18,76,70,8,'#FFFFFF')}${R(12,18,76,20,8,K.coral)}${F('M12 30 H88 V38 H12Z',K.coral)}${R(28,10,8,16,4,K.grisO)}${R(64,10,8,16,4,K.grisO)}${[[30,52],[50,52],[70,52],[30,70],[50,70]].map(([x,y])=>D(x,y,4.5,K.gris)).join('')}${C(70,70,9,K.menta)}${L('M65 70 L69 74 L76 66',shade(K.verde,-.3),3)}`);
const diaLocal=()=>{ const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const PLAN_CAT={
  crear:{n:'Crear', ic:'ic_paint', ids:['paint','music','blocks','mix','pizza','arbolito']},
  pensar:{n:'Pensar', ic:'ic_idea', ids:['code','maze','hanoi','sudoku','slide','balance','tangram','shapes','sort','beads','clock','trace','camino']},
  explorar:{n:'Explorar', ic:'lupa', ids:['garden','aqua','farm','weather','lab','maps','body','shop','bubble']}
};
window.PLAN_CAT=PLAN_CAT;
const disponible=id=>{ const T=TOYS.find(t=>t.id===id); return !!T && (T.season ? T.season===season() : !T.hidden); };
function getPlan(p){
  const hoy=diaLocal();
  if (p.plan && p.plan.d===hoy && p.plan.items.every(it=>TOYS.some(t=>t.id===it.id))) return p.plan;
  const tt=p.toyTime||{};
  const items=Object.keys(PLAN_CAT).map(c=>{ const ids=PLAN_CAT[c].ids.filter(disponible).sort((a,b)=>(tt[a]||0)-(tt[b]||0));
    const pocos=ids.slice(0,Math.max(2,Math.ceil(ids.length/3))); return pocos.length?{c,id:pick(pocos)}:null; }).filter(Boolean);
  p.plan={d:hoy, items, done:[], bonus:false}; save(); return p.plan;
}
function markPlan(id){
  const p=prof(); if (!p || !p.plan || p.plan.d!==diaLocal()) return; const pl=p.plan;
  if (!pl.items.some(it=>it.id===id) || pl.done.includes(id)) return;
  pl.done.push(id); save(); toast(`${kic('check')} ¡Actividad del plan lista!`);
  if (pl.done.length===pl.items.length && !pl.bonus){ pl.bonus=true; p.planDias=(p.planDias||0)+1; save();
    setTimeout(()=>{ addXP(5); giveSticker(1); speak('¡Completaste el plan de hoy! Mañana hay uno nuevo.'); },1600); }
}
window.getPlan=getPlan; window.markPlan=markPlan;
/* 45 s dentro de un juguete del plan */
let toyIni=0;
const _goP=go; go=function(...a){ const v=a[0]; toyIni = v && v.name==='toy' ? (view && view.name==='toy' && view.toy===v.toy && toyIni ? toyIni : Date.now()) : 0; return _goP.apply(this,a); };
setInterval(()=>{ try{ if (toyIni && view && view.name==='toy' && Date.now()-toyIni>=45000) markPlan(view.toy); }catch(e){} },5000);
const _winP=win; win=function(...a){ try{ if (view && view.name==='toy') markPlan(view.toy); }catch(e){} return _winP.apply(this,a); };

/* medallas */
if (window.MEDALLAS && !MEDALLAS.some(m=>m[0]==='plan')) MEDALLAS.push(
  ['plan','Mi plan','Completa el plan del día','plan_cal',p=>(p.planDias||0)>=1],
  ['constante','Constante','Completa el plan del día 5 veces','girasol',p=>(p.planDias||0)>=5]);

/* tarjeta del inicio, justo debajo del saludo */
function planCard(p){
  const pl=getPlan(p), n=pl.done.length, tot=pl.items.length;
  return `<div class="card plan-hoy" style="margin:0 0 var(--s-5);padding:var(--s-4)">
    <div class="row" style="margin-bottom:var(--s-3)">${ilu('plan_cal','1.5em')}<b style="font-size:var(--fs-md)">Plan de hoy</b><div class="sp"></div><span style="font-weight:800;color:#5A566B;font-size:var(--fs-sm)">${n} de ${tot}</span></div>
    <div style="display:grid;grid-template-columns:repeat(${tot},1fr);gap:var(--s-2)">${pl.items.map(it=>{ const T=TOYS.find(t=>t.id===it.id), ok=pl.done.includes(it.id), C=PLAN_CAT[it.c];
      return `<button class="bg-${T.c}" data-plan="${it.id}" aria-label="${C.n}: ${T.name}${ok?', listo':''}" style="position:relative;border-radius:var(--r-lg);padding:var(--s-2) var(--s-1) var(--s-3);display:flex;flex-direction:column;align-items:center;gap:var(--s-1);box-shadow:var(--sh-btn);border:var(--bw) solid rgba(74,70,88,.06);min-height:var(--tap)">
        <small style="font-weight:800;font-size:var(--fs-2xs);color:#5A566B;display:flex;align-items:center;gap:2px">${ilu(C.ic,'1.3em')} ${C.n}</small>
        <span style="font-size:var(--fs-4xl);line-height:1${ok?';opacity:.55':''}">${toyIcon(T,'1em')}</span>
        <b style="font-size:var(--fs-xs);text-align:center;line-height:1.15">${T.name}</b>
        ${ok?`<span style="position:absolute;top:-8px;right:-6px;width:28px;height:28px;border-radius:50%;background:var(--c-menta);display:grid;place-items:center;box-shadow:var(--sh-1);color:var(--ink)">${kic('check','16px')}</span>`:''}</button>`; }).join('')}</div>
    <p class="muted" style="font-size:var(--fs-xs);margin:var(--s-3) 0 0;font-weight:600">${pl.bonus?'¡Plan completo! Mañana hay uno nuevo.':'Juega cada uno un ratito o cumple un reto para marcarlo.'}</p></div>`;
}
const _vHomeP=vHome;
vHome=function(...a){
  const r=_vHomeP.apply(this,a), p=prof(), hero=app.querySelector('.hero');
  if (!p || !hero) return r;
  hero.insertAdjacentHTML('afterend', planCard(p));
  bind('[data-plan]', el=>go({name:'toy',toy:el.dataset.plan}));
  return r;
};
})();

/* =========================================================
   4. CARNAVAL (febrero)
   - Juguete «Mi careta»: pintar una careta de diablo cojuelo por partes y ponerle espejitos, cascabeles y estrellas.
     Retos: nivel 2, color de los cuernos y cantidad de espejitos; nivel 3, simetría (los mismos espejitos a cada lado).
   - Banderines y saludo en el inicio, careta para el animalito (ACC.caretaCar) y para el niño (acc.cara 'carnaval'),
     6 stickers (st_car_…: diablo cojuelo, lechón de Santiago, vejiga, cascabeles, serpentinas, tambora) y lámina.
   ========================================================= */
TEMP.carnaval={n:'Carnaval', ic:'car_diablo', fechas:'en febrero',
  hola:p=>`¡Llegó el Carnaval, ${esc(p.name)}! Soy ${mname(p.avatar)}. ¿Hacemos una careta de diablo cojuelo?`};
(function(){
const {K,P,Pn,C,E,R,F,D,L,Lo,svg,bola,estrella}=PLANO_KIT, PL=window.PLANO;
const ROJO='#EE8A86', ORO=K.amarillo, ESPEJO='#DCEFFB';
const evenodd=s=>s.replace('<path','<path fill-rule="evenodd"');
const hueco=(x,y,rx,ry)=>`M${x-rx} ${y} a${rx} ${ry} 0 1 0 ${2*rx} 0 a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`;

/* ---------- piezas planas ---------- */
Object.assign(PL,{
  car_diablo:()=>svg(`${P('M28 32 Q10 12 18 2 Q26 18 40 24Z',ORO)}${P('M72 32 Q90 12 82 2 Q74 18 60 24Z',ORO)}${evenodd(P(`M20 44 Q20 88 50 92 Q80 88 80 44 Q80 22 50 22 Q20 22 20 44Z ${hueco(37,48,8,6)} ${hueco(63,48,8,6)}`,ROJO))}${P('M34 68 Q50 84 66 68 Q50 74 34 68Z','#FFFFFF')}${C(50,32,4,ESPEJO)}${C(28,64,3.4,ESPEJO)}${C(72,64,3.4,ESPEJO)}${E(50,58,5,4,shade(ROJO,-.15))}`),
  car_lechon:()=>svg(`${[[16,40,-40],[26,26,-25],[40,18,-8],[60,18,8],[74,26,25],[84,40,40]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})">${P(`M${x-5} ${y+6} L${x} ${y-14} L${x+5} ${y+6}Z`,ORO)}</g>`).join('')}${evenodd(P(`M18 52 Q18 90 50 92 Q82 90 82 52 Q82 30 50 30 Q18 30 18 52Z ${hueco(36,52,7,5)} ${hueco(64,52,7,5)}`,K.azul))}${E(50,70,13,9,K.ros)}${D(45,70,2.4,shade(K.ros,-.35))}${D(55,70,2.4,shade(K.ros,-.35))}${C(50,40,3.4,ESPEJO)}`),
  car_vejiga:()=>svg(`${L('M50 70 Q56 84 48 96',K.cafe,2.6)}${P('M50 8 Q80 10 80 40 Q80 66 50 70 Q20 66 20 40 Q20 10 50 8Z','#F3E3C3')}${L('M34 26 Q42 20 50 22',shade('#F3E3C3',.5),3)}${R(44,66,12,7,3,ROJO)}`),
  car_cascabeles:()=>svg(`${L('M8 30 Q50 52 92 30',ROJO,5)}${[[26,58],[50,66],[74,58]].map(([x,y])=>`${L(`M${x} ${y-18} V${y-12}`,K.grisO,2)}${bola(x,y,12,ORO,4)}${L(`M${x-7} ${y+5} H${x+7}`,shade(ORO,-.35),2.4)}${D(x-7,y+5,1.8,shade(ORO,-.35))}${D(x+7,y+5,1.8,shade(ORO,-.35))}`).join('')}`),
  car_serpentinas:()=>svg(`${Lo('M12 80 Q24 60 18 48 Q12 36 26 30 Q40 24 34 12','#F5B8D0',5)}${Lo('M48 88 Q62 70 52 58 Q42 46 58 38 Q72 30 64 14',K.cielo,5)}${Lo('M80 82 Q92 66 84 54 Q76 42 90 34',ORO,5)}${[[30,64,K.lav],[70,24,ROJO],[44,24,K.menta],[88,16,K.ros],[16,16,ORO],[66,62,K.lav]].map(([x,y,c])=>R(x-3,y-3,6,6,1,c)).join('')}`),
  car_tambora:()=>svg(`${L('M18 14 L36 34 M82 14 L64 34',K.cafe,4)}${R(14,34,72,46,8,K.madera)}${E(14,57,7,23,'#FFF6E6')}${E(86,57,7,23,'#FFF6E6')}${L('M20 36 L34 78 L48 36 L62 78 L76 36',ROJO,2.6)}`)
});
window.TOY_ILU.careta='car_diablo';
if (!window.ILU_EMO['🎭']) window.ILU_EMO['🎭']='car_diablo';

/* ---------- careta del animalito (ojos en 82/118, 100 en el espacio de 200) y del niño ---------- */
ACC.caretaCar=['eyes','Careta de carnaval',1,`${evenodd(P(`M54 100 Q56 82 82 84 Q100 88 118 84 Q144 82 146 100 Q140 118 118 114 Q100 110 82 114 Q60 118 54 100Z ${hueco(82,100,10,7)} ${hueco(118,100,10,7)}`,ORO))}${P('M64 88 Q50 70 60 58 Q64 76 74 86Z',ROJO)}${P('M136 88 Q150 70 140 58 Q136 76 126 86Z',ROJO)}${C(100,91,3.2,ESPEJO)}`,'carnaval'];
window.NINO_TEMP.carnaval=[['cara','carnaval','Careta de carnaval']];

/* ---------- stickers ---------- */
const CAR_STK=['st_car_diablo','st_car_lechon','st_car_vejiga','st_car_cascabeles','st_car_serpentinas','st_car_tambora'];
if (!STK.includes(CAR_STK[0])){ STK_PAGES.push(['Carnaval',STK.length]); STK.push(...CAR_STK); }
window.STK_TEMP.carnaval=CAR_STK;
Object.assign(window.STK_NOMBRE,{st_car_diablo:'Diablo cojuelo',st_car_lechon:'Lechón de Santiago',st_car_vejiga:'Vejiga del diablo cojuelo',
  st_car_cascabeles:'Cascabeles del disfraz',st_car_serpentinas:'Serpentinas y confeti',st_car_tambora:'Tambora'});

/* ---------- lámina para colorear ---------- */
if (typeof COLORING!=='undefined') COLORING.careta=['Careta de carnaval',`<path d="M40 130 Q150 60 260 130 Q240 220 150 206 Q60 220 40 130Z"/><ellipse cx="108" cy="138" rx="26" ry="16"/><ellipse cx="192" cy="138" rx="26" ry="16"/><path d="M70 92 Q60 40 88 20 Q90 60 104 82"/><path d="M230 92 Q240 40 212 20 Q210 60 196 82"/><path d="M128 178 Q150 196 172 178"/><circle cx="150" cy="104" r="8"/><path d="M60 170 l-20 30 M240 170 l20 30"/><circle cx="36" cy="208" r="8"/><circle cx="264" cy="208" r="8"/>`];

/* ---------- banderines del inicio ---------- */
const banderines=(alto=30)=>{ let b=''; for(let i=0;i<20;i++){ const x=i*20, c=[ROJO,ORO,K.azul,K.verde,K.lav][i%5];
    b+=`<g${RM?'':` style="transform-box:fill-box;transform-origin:50% 0;animation:swayR ${(2+(i%3)*.4).toFixed(1)}s ${((i%4)*.2).toFixed(1)}s ease-in-out infinite alternate"`}>${P(`M${x+2} 6 L${x+10} 30 L${x+18} 6Z`,c)}</g>`; }
  return `<svg viewBox="0 0 400 34" preserveAspectRatio="none" aria-hidden="true" style="width:100%;height:${alto}px;display:block">${L('M0 6 H400',K.grisO,1.6)}${b}</svg>`; };
window.TEMP_DECO.carnaval=()=>`<div class="temporada-deco" aria-hidden="true" style="margin:0 0 var(--s-1)">${banderines()}</div>`;

/* ---------- juguete: Mi careta ---------- */
const COLORES=[['roja',ROJO],['amarilla',ORO],['azul',K.azul],['verde',K.verde],['morada',K.lav],['blanca','#FFFFFF']];
const PLURAL={roja:'rojos',amarilla:'amarillos',azul:'azules',verde:'verdes',morada:'morados',blanca:'blancos'};
const ZONAS={
  cuernos:['los cuernos','M96 92 Q44 44 66 8 Q80 54 122 72Z M204 92 Q256 44 234 8 Q220 54 178 72Z',ORO],
  cara:['la cara',`M60 120 Q60 256 150 266 Q240 256 240 120 Q240 64 150 64 Q60 64 60 120Z ${hueco(112,136,24,15)} ${hueco(188,136,24,15)}`,ROJO],
  mejillas:['los cachetes',`${hueco(94,190,17,17)} ${hueco(206,190,17,17)}`,K.ros],
  nariz:['la nariz',hueco(150,176,20,14),shade(ROJO,-.15)],
  boca:['la boca','M98 212 Q150 262 202 212 Q150 230 98 212Z','#FFFFFF']
};
const ADORNOS={espejito:['Espejito','espejito'],cascabel:['Cascabel','cascabel'],estrella:['Estrella','estrella']};
const adornoSVG=(k,x,y)=>`<g class="adorno" data-k="${k}" data-x="${Math.round(x)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${
  k==='espejito'?C(0,0,9,'#C9D6E2')+C(0,0,6,ESPEJO)+L('M-3 -2 L1 -5','#FFFFFF',1.6)
  :k==='cascabel'?bola(0,0,9,ORO,3)+L('M-5 3.5 H5',shade(ORO,-.35),1.8)+D(-5,3.5,1.3,shade(ORO,-.35))+D(5,3.5,1.3,shade(ORO,-.35))
  :estrella(0,0,11,5,ORO)}</g>`;
const RITMO=[[98,.16],[0,0],[147,.1],[98,.12],[0,0],[147,.1],[196,.1],[147,.1]];

function toyCareta(root){
  const lv=LV(); let sel={c:0}, meta=null, musica=[];
  addHTML(root, `<div id="cz" class="abs" style="inset:0 0 var(--tbar-h) 0;overflow:hidden;background:#FFF1E2">
      <div class="abs" aria-hidden="true" style="left:0;right:0;top:0">${banderines(34)}</div>
      <div class="abs" aria-hidden="true" style="left:0;right:0;bottom:0;height:14%;background:#F3DCC0;border-top:3px solid ${shade('#F3DCC0',-.15)}"></div>
      <svg id="mk" class="abs" viewBox="0 0 300 280" style="left:50%;top:46%;transform:translate(-50%,-50%);width:min(92%,460px);max-height:76%;touch-action:manipulation" aria-label="Careta para pintar">
        ${Object.entries(ZONAS).map(([z,[,d,c]])=>`<path data-z="${z}" data-c="" d="${d}" fill="${c}" fill-rule="evenodd" stroke="${shade(c,-.32)}" stroke-width="2.4" stroke-linejoin="round" style="cursor:pointer"/>`).join('')}
        <path d="M118 218 V230 M134 222 V236 M150 224 V238 M166 222 V236 M182 218 V230" stroke="#D9DDE6" stroke-width="2" stroke-linecap="round" pointer-events="none"/>
        <g id="ad"></g></svg>
      <div id="gl" class="abs" role="status" style="top:44px;left:12px;right:12px;margin:auto;width:max-content;max-width:calc(100% - 24px);background:var(--card);border:var(--bw) solid var(--line);border-radius:var(--r-md);padding:var(--s-2) var(--s-3);font-weight:800;font-size:var(--fs-sm);display:none;z-index:4;text-align:center"></div></div>
    <div class="tbar">${COLORES.map(([n,c],i)=>`<button data-col="${i}" aria-label="Color ${n}" class="${i?'':'on'}"><span style="display:block;width:1.3em;height:1.3em;border-radius:50%;background:${c};border:2px solid ${shade(c,-.32)}"></span></button>`).join('')}<span class="sep"></span>${Object.entries(ADORNOS).map(([k,[n]])=>`<button data-ad="${k}" aria-label="${n}"><svg viewBox="-12 -12 24 24" style="width:1.3em;height:1.3em">${adornoSVG(k,0,0)}</svg></button>`).join('')}<span class="sep"></span><button id="ms" aria-label="Ritmo de carnaval">${kic('musica')}</button><button id="cl" aria-label="Empezar de nuevo">${kic('reiniciar')}</button></div>`);
  const mk=root.querySelector('#mk'), ad=root.querySelector('#ad'), gl=root.querySelector('#gl');
  scenePet(root,{at:'right:3%;bottom:calc(var(--tbar-h) + 4px)',size:54,prop:ilu('car_vejiga','100%'),cls:'pet-carnaval'});
  const color=z=>mk.querySelector(`[data-z="${z}"]`).dataset.c;
  const adornos=k=>[...ad.querySelectorAll(`.adorno${k?`[data-k="${k}"]`:''}`)];
  function nuevaMeta(){ if (lv<2) return; gl.style.display='block';
    if (lv===2){ const c=pick(COLORES), n=rnd(2,4);
      meta={txt:`Pinta los cuernos ${PLURAL[c[0]]} y pon ${n} espejitos`, ok:'¡Qué careta tan bonita!', test:()=>color('cuernos')===c[0] && adornos('espejito').length>=n}; }
    else { const n=rnd(2,4);
      meta={txt:`Pon ${n} espejitos de cada lado. ¡Que los dos lados queden iguales!`, ok:'¡Simetría! Los dos lados son iguales', test:()=>{ const e=adornos('espejito'); return e.filter(a=>+a.dataset.x<150).length===n && e.filter(a=>+a.dataset.x>150).length===n; }}; }
    gl.textContent=meta.txt; tsay(meta.txt); }
  const revisar=()=>{ if (meta && meta.test()){ const m=meta; meta=null; sparks(gl,8); react('happy'); win(m.ok); setTimeout(nuevaMeta,2800); } };
  const punto=e=>{ const pt=mk.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY; return pt.matrixTransform(mk.getScreenCTM().inverse()); };
  mk.addEventListener('pointerdown',e=>{
    const a=e.target.closest('.adorno'); if (a){ a.remove(); note(300,.1,'sine',.06); revisar(); return; }
    if (sel.a){ const q=punto(e); ad.insertAdjacentHTML('beforeend',adornoSVG(sel.a,q.x,q.y)); popS();
      const g=ad.lastElementChild; if (!RM && g.animate) g.animate([{opacity:0},{opacity:1}],{duration:200}); revisar(); return; }
    const z=e.target.closest('[data-z]'); if (!z) return; const [n,c]=COLORES[sel.c];
    z.setAttribute('fill',c); z.setAttribute('stroke',shade(c,-.32)); z.dataset.c=n; note(520+sel.c*60,.15,'sine',.1);
    tsay(`${ZONAS[z.dataset.z][0][0].toUpperCase()+ZONAS[z.dataset.z][0].slice(1)}: ${n}`); revisar(); });
  const marcar=b=>root.querySelectorAll('[data-col],[data-ad]').forEach(x=>x.classList.toggle('on',x===b));
  root.querySelectorAll('[data-col]').forEach(b=>b.addEventListener('click',()=>{ sel={c:+b.dataset.col}; marcar(b); tsay(`Color ${COLORES[sel.c][0]}`); }));
  root.querySelectorAll('[data-ad]').forEach(b=>b.addEventListener('click',()=>{ sel={a:b.dataset.ad}; marcar(b); tsay(`${ADORNOS[sel.a][0]}: toca la careta para ponerlo`); }));
  root.querySelector('#ms').addEventListener('click',()=>{ musica.forEach(clearTimeout); musica=[]; let t=0;
    for (let v=0;v<4;v++) RITMO.forEach(([f,d])=>{ if (f) musica.push(setTimeout(()=>{ note(f,d,'triangle',.2); note(f*4,.05,'square',.02); },t)); t+=190; });
    musica.push(setTimeout(dance,0)); tsay('¡A gozar el carnaval!'); });
  root.querySelector('#cl').addEventListener('click',()=>{ ad.innerHTML=''; mk.querySelectorAll('[data-z]').forEach(z=>{ const c=ZONAS[z.dataset.z][2]; z.setAttribute('fill',c); z.setAttribute('stroke',shade(c,-.32)); z.dataset.c=''; }); tsay('Careta nueva'); });
  setTimeout(nuevaMeta,2600);
  return ()=>musica.forEach(clearTimeout);
}
TOYS.push({id:'careta', name:'Mi careta', icon:'🎭', c:'rose', season:'carnaval', hidden:true, open:toyCareta,
  hi:'¡Llegó el Carnaval! Elige un color y toca una parte de la careta. También puedes ponerle espejitos.', hi2:'¡Pinta tu careta de diablo cojuelo y cumple el reto!'});
if (window.PLAN_CAT) PLAN_CAT.crear.ids.push('careta');
})();
