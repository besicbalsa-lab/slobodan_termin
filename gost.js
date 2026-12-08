'use strict';
function guest(){
 const el=id=>document.getElementById(id);
 const money=n=>new Intl.NumberFormat('de-DE').format(n)+' €';
 const fmt=d=>new Intl.DateTimeFormat('sr-Latn-ME',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
 const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 let slides=[],photoIndex=0, title='';
 function parse(){
   const p=new URLSearchParams(location.hash.slice(1)),start=p.get('od'),end=p.get('do'),guests=Number(p.get('os'));
   const dateOK=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
   if(p.get('v')!=='1'||!dateOK(start)||!dateOK(end)||end<=start||!Number.isInteger(guests)||guests<1||guests>30)return null;
   const nights=(Date.parse(end)-Date.parse(start))/86400000,items=[],seen=new Set();
   const raw=(p.get('izbor')||'').split(',');
   if(raw.length>listings.length)return null;
   for(const part of raw){const pair=part.split('~'),[id,rate]=pair,u=listings.find(x=>x.id===id);if(pair.length!==2||!u||u.capacity<guests||seen.has(id)||!/^\d{1,5}$/.test(rate)||Number(rate)<=0)return null;seen.add(id);items.push({...u,rate:Number(rate)});}
   return {start,end,nights,guests,items};
 }
 function changePhoto(i){photoIndex=(i+slides.length)%slides.length;el('full-photo').src=slides[photoIndex];el('full-photo').alt=title+' · fotografija '+(photoIndex+1);el('photo-num').textContent=(photoIndex+1)+' / '+slides.length;}
 function openGallery(u){slides=u.photos;title=u.name;el('gallery-title').textContent=title;el('back').disabled=el('forward').disabled=slides.length<2;changePhoto(0);el('gallery').showModal();}
 function interest(u,o){
   const text='Pozdrav! Zanima me '+u.name+' za period '+fmt(o.start)+' – '+fmt(o.end)+' Broj osoba: '+o.guests+'. Ukupan iznos u oglednoj ponudi je '+money(u.rate*o.nights)+'. Možete li potvrditi dostupnost?';
   el('reply').value=text;el('copy-state').textContent='';el('whatsapp').href='https://wa.me/'+(typeof businessPhone==='string'?businessPhone:'')+'?text='+encodeURIComponent(text);el('question').showModal();
 }
 function room(u,o){
   const card=make('article','room'),photo=make('button','photo'),img=make('img');img.src=u.photos[0];img.alt=u.name;img.loading='lazy';photo.setAttribute('aria-label','Otvori galeriju za '+u.name);photo.append(img,make('span','',u.photos.length+' foto'));photo.onclick=()=>openGallery(u);
   const body=make('div','inside');body.append(make('h3','',u.label),make('p','',u.size+' m² · do '+u.capacity+' odraslih'),make('p','',u.beds));const price=make('div','fare');price.append(make('strong','',money(u.rate*o.nights)),make('span','','za cijeli boravak'));const btn=make('button','green','Zanima me ovaj smještaj');btn.onclick=()=>interest(u,o);
   body.append(price,make('p','',o.nights+' × '+money(u.rate)+' po noći'),btn);card.append(photo,body);return card;
 }
 function render(){
   const o=parse(),main=el('offer');main.replaceChildren();
   if(!o){const err=make('section','invalid');err.append(make('h1','','Ponuda nije dostupna'),make('p','','Otvorite kompletan link koji vam je poslao domaćin. Ako ste ga već otvorili, zatražite novi link.'));main.append(err);return;}
   const top=make('div','top');top.append(make('p','eyebrow','Ogledna ponuda za boravak'),make('h1','','Vaš izbor smještaja'),make('p','meta',fmt(o.start)+' – '+fmt(o.end)+' · '+o.nights+' noći · '+o.guests+' os.'));
   main.append(top);const ids=[...new Set(o.items.map(u=>u.prop))];const nav=make('nav','stays');if(ids.length>1)top.append(nav);
   for(const id of ids){const p=properties[id],items=o.items.filter(u=>u.prop===id),section=make('section','property'),head=make('div','property-head'),intro=make('div');section.id='objekat-'+id;
     const jump=make('button','ghost',p.name);jump.onclick=()=>section.scrollIntoView({behavior:'smooth'});nav.append(jump);
     intro.append(make('p','eyebrow',p.address),make('h2','',p.name),make('p','lead',p.desc));
     const cover=make('img','cover-photo');cover.src=items[0].photos.at(-1);cover.alt='Fotografija objekta '+p.name;head.append(intro,cover);section.append(head);
     const grid=make('div','rooms');for(const u of items)grid.append(room(u,o));section.append(grid);main.append(section);
   }
 }
 el('gallery-close').onclick=()=>el('gallery').close();el('qclose').onclick=()=>el('question').close();
 el('back').onclick=()=>changePhoto(photoIndex-1);el('forward').onclick=()=>changePhoto(photoIndex+1);
 el('gallery').addEventListener('keydown',e=>{if(e.key==='ArrowRight')changePhoto(photoIndex+1);if(e.key==='ArrowLeft')changePhoto(photoIndex-1);});
 el('copytext').onclick=async()=>{try{await navigator.clipboard.writeText(el('reply').value);el('copy-state').textContent='Upit je kopiran.';}catch{el('reply').select();el('copy-state').textContent='Tekst je označen za kopiranje.';}};
 window.addEventListener('hashchange',render);render();
}
guest();
