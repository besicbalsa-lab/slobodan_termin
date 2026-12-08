'use strict';
function createModel(data){
  const {units,example,seed}=data;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const nights=q=>(Date.parse(q.departure+'T00:00:00Z')-Date.parse(q.arrival+'T00:00:00Z'))/86400000;
  const validDate=s=>{if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const date=new Date(s+'T00:00:00Z');return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===s;};
  const valid=q=>q&&validDate(q.arrival)&&validDate(q.departure)&&q.arrival<q.departure&&Number.isInteger(q.guests)&&q.guests>0&&q.guests<=30;
  const overlaps=(a,b)=>a.arrival<b.departure&&b.arrival<a.departure;
  const free=(q,bookings)=>valid(q)?units.filter(u=>(!q.city||q.city===u.city)&&u.capacity>=q.guests&&!bookings.some(b=>b.unit===u.id&&overlaps(b,q))).sort((a,b)=>a.rate-b.rate):[];
  const date=s=>{const [y,m,d]=s.split('-');return Number(d)+'. '+Number(m)+'. '+y+'.';};
  const money=n=>new Intl.NumberFormat('de-DE').format(n)+' €';
  const nightText=n=>n+' '+(n%10===1&&n%100!==11?'noć':'noći');
  const range=q=>date(q.arrival)+' – '+date(q.departure);
  const offer=(u,q)=>'Poštovani, za traženi boravak ('+range(q)+') možemo Vam ponuditi smještaj „'+u.name+'” u mjestu '+u.city+'. Broj osoba: '+q.guests+'. Ukupna cijena za '+nightText(nights(q))+' je '+money(u.rate*nights(q))+'. Javite nam da li želite da potvrdite rezervaciju.';
  function commit(list,u,q,guest){
    if(!guest.trim()||guest.trim().length>65||!free(q,list).some(item=>item.id===u.id))return null;
    return [...list,{unit:u.id,arrival:q.arrival,departure:q.departure,guests:q.guests,guest:guest.trim()}];
  }
  function cards(q,bookings){
 const matches=free(q,bookings);
 const heading='<div class="summary"><div><small>Rezultat pretrage</small><h2>Slobodne jedinice ('+matches.length+')</h2></div><p>'+range(q)+' · '+q.guests+' os.</p></div>';
 const groups=Object.entries(properties).map(([id,p])=>{
   const choices=matches.filter(u=>u.prop===id);
   if(!choices.length)return '';
   const rooms=choices.map(u=>'<article class="unit"><input type="checkbox" class="pick" data-pick="'+u.id+'" aria-label="Uključi '+esc(u.name)+' u ponudu"><img src="'+u.photos[0]+'" alt="" loading="lazy"><div><b>'+u.label+'</b><p>'+u.size+' m² · do '+u.capacity+' os. · '+u.beds+'</p></div><div class="price"><strong>'+money(nights(q)*u.rate)+'</strong><span>'+money(u.rate)+' / noć</span></div><button class="outline" data-offer="'+u.id+'">Pojedinačna ponuda</button></article>').join('');
   return '<section class="group"><small>'+p.area+'</small><h3>'+p.name+'</h3>'+rooms+'</section>';
 }).join('');
 return heading+(groups||'<p class="empty">Nema slobodnog smještaja za ovaj upit.</p>');
}
  function detail(u,q){
    return '<small>Ponuda za gosta</small><h2>'+u.name+'</h2><p>'+u.area+' · '+range(q)+' · '+q.guests+' os.</p><div class="bill"><span>'+nightText(nights(q))+' × '+money(u.rate)+'</span><strong>'+money(nights(q)*u.rate)+'</strong></div><label>Poruka za gosta<textarea rows="4" id="msg" readonly>'+esc(offer(u,q))+'</textarea></label><button type="button" id="copy" class="outline">Kopiraj ponudu</button><span id="copy-result" role="status"></span><form id="confirmation"><label>Ime gosta<input maxlength="65" id="guest" placeholder="Npr. Ana Marković" required></label><p>Potvrdom zauzimaš ovaj termin.</p><button class="primary">Potvrdi rezervaciju</button></form>';
  }
  function ledger(list){
    return list.slice().sort((a,b)=>a.arrival.localeCompare(b.arrival)).map(b=>{const u=units.find(item=>item.id===b.unit);return '<article class="unit ledger"><div><h3>'+u.name+'</h3><p>'+esc(b.guest)+' · '+u.city+' · '+b.guests+' os.</p></div><div>'+range(b)+'</div><strong>'+money(nights(b)*u.rate)+'</strong></article>';}).join('')||'<div class="empty">Nema rezervacija.</div>';
  }
  return {units,example,seed,free,valid,commit,cards,detail,ledger,overlaps,nights,offer};
}
function startApp(model) {
  const el=id=>document.getElementById(id);
  const storageKey='slobodan-termin-portfolio-v1';
  let memory=model.seed.slice(), hasStorage=true, query={...model.example};
  try {localStorage.getItem(storageKey);}catch {hasStorage=false;el('memory-warning').textContent='Ovaj pregled čuva izmjene do zatvaranja stranice. Preuzmi aplikaciju za lokalnu evidenciju.';el('memory-warning').hidden=false;}
  function bookings() {
    if(!hasStorage)return memory;
    const raw=localStorage.getItem(storageKey);
    if(raw===null)return model.seed.slice();
    const list=JSON.parse(raw);
    if(!Array.isArray(list)||!list.every(b=>model.valid(b)&&model.units.some(u=>u.id===b.unit&&u.capacity>=b.guests)&&typeof b.guest==='string'&&b.guest.trim()))throw Error('Evidencija nije ispravna.');
    return list;
  }
  function save(list){if(hasStorage)localStorage.setItem(storageKey,JSON.stringify(list));else memory=list;}
  function change(fn){return hasStorage&&navigator.locks?navigator.locks.request(storageKey,fn):Promise.resolve().then(fn);}
  function notice(text){el('notice').textContent=text;el('notice').hidden=false;}
  const pick=selection();
function selection(){
 const ids=new Set();
 function update(){
   el('count').textContent=ids.size?'Odabrano za ponudu: '+ids.size:'Označi apartmane za ponudu.';
   el('make').disabled=!ids.size;
 }
 function refresh(){
   const boxes=[...el('results').querySelectorAll('[data-pick]')];
   for(const id of ids)if(!boxes.some(b=>b.dataset.pick===id))ids.delete(id);
   boxes.forEach(box=>box.checked=ids.has(box.dataset.pick));update();
 }
 el('results').addEventListener('change',e=>{const id=e.target.dataset.pick;if(!id)return;if(e.target.checked)ids.add(id);else ids.delete(id);update();});
 el('make').onclick=()=>{
   let available;try{available=model.free(query,bookings());}catch{notice('Evidencija nije dostupna.');return;}
   const chosen=available.filter(u=>ids.has(u.id));if(!chosen.length||chosen.length!==ids.size){render();notice('Provjeri izbor. Raspoloživost se promijenila.');return;}
   const url=new URL('ponuda.html',location.href);url.hash=new URLSearchParams({v:'1',od:query.arrival,do:query.departure,os:String(query.guests),izbor:chosen.map(u=>u.id+'~'+u.rate).join(',')}).toString();
   el('share-url').value=url.href;el('visit').href=url.href;el('explain').textContent='Broj ponuđenih jedinica: '+chosen.length+'. Gost može pogledati fotografije i poslati upit. Termin se zauzima kada potvrdiš rezervaciju.';
   el('local').hidden=location.protocol!=='file:'&&!['localhost','127.0.0.1'].includes(location.hostname);
   el('share-note').textContent='';el('share').showModal();
 };
 el('copy-url').onclick=async()=>{try{await navigator.clipboard.writeText(el('share-url').value);el('share-note').textContent='Link je kopiran.';}catch{el('share-url').select();el('share-note').textContent='Link je označen za kopiranje.';}};
 el('exit-share').onclick=()=>el('share').close();
 return {refresh,clear:()=>{ids.clear();update();}};
}
function render(){
    try{const list=bookings();el('results').innerHTML=model.cards(query,list);el('ledger').innerHTML=model.ledger(list);pick.refresh();}
    catch{el('results').textContent='Evidencija se ne može učitati. Provjeri dozvole ili vrati početne demo podatke.';el('ledger').textContent=el('results').textContent;}
  }
  function showLedger(show){
    el('bookings').hidden=!show;el('search').hidden=show;
    el('search-tab').removeAttribute('aria-current');el('ledger-tab').removeAttribute('aria-current');
    el(show?'ledger-tab':'search-tab').setAttribute('aria-current','page');render();
  }
  function example(){
    pick.clear();query={...model.example};for(const k of Object.keys(query))el(k).value=query[k];
    el('invalid').hidden=true;el('notice').hidden=true;showLedger(false);
  }
  el('filters').onsubmit=e=>{
    e.preventDefault();const q={city:el('city').value,arrival:el('arrival').value,departure:el('departure').value,guests:Number(el('guests').value)};
    el('invalid').hidden=model.valid(q);if(!el('invalid').hidden)return;
    el('notice').hidden=true;pick.clear();query=q;render();
  };
  function openOffer(u){
    const stay={...query};el('detail').innerHTML=model.detail(u,stay);el('modal').showModal();
    el('copy').onclick=async()=>{
      const msg=el('msg');
      try{await navigator.clipboard.writeText(msg.value);el('copy-result').textContent='Ponuda je kopirana.';}
      catch{msg.focus();msg.select();let ok=false;try{ok=document.execCommand('copy');}catch{}el('copy-result').textContent=ok?'Ponuda je kopirana.':'Označeno za ručno kopiranje.';}
    };
    el('guest').oninput=()=>el('guest').setCustomValidity('');
    el('confirmation').onsubmit=async e=>{
      e.preventDefault();const name=el('guest').value.trim();
      if(!name){el('guest').setCustomValidity('Upiši ime gosta.');el('guest').reportValidity();return;}
      try{
        const saved=await change(()=>{const updated=model.commit(bookings(),u,stay,name);if(!updated)return false;save(updated);return true;});
        el('modal').close();render();notice(saved?'Rezervacija je potvrđena. '+u.name+' je upisan u evidenciju.':'Termin je u međuvremenu zauzet. Pretraga je osvježena.');
      }catch{el('copy-result').textContent='Upis nije uspio. Provjeri dozvolu za čuvanje podataka.';}
    };
  }
  el('results').onclick=e=>{const button=e.target.closest('[data-offer]');if(button)openOffer(model.units.find(u=>u.id===button.dataset.offer));};
  el('example').onclick=example;el('search-tab').onclick=()=>showLedger(false);el('ledger-tab').onclick=()=>showLedger(true);
  el('close').onclick=()=>el('modal').close();
  el('restore').onclick=()=>el('reset-dialog').showModal();el('keep').onclick=()=>el('reset-dialog').close();
  el('reset').onclick=async()=>{try{await change(()=>save(model.seed.slice()));example();notice('Početni demo podaci su vraćeni.');}catch{notice('Podaci nijesu vraćeni. Provjeri lokalnu memoriju.');}el('reset-dialog').close();};
  window.addEventListener('storage',e=>{if(!e.key||e.key===storageKey)render();});
  render();
}
startApp(createModel({units:listings,example:{city:'Kotor',arrival:'2027-07-16',departure:'2027-07-23',guests:2},seed:[]}));
