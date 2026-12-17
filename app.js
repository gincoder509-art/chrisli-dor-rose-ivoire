'use strict';
const products=[
  {id:'vaniy',cat:'cakes',name:'Gato vaniy',img:'vanilla',desc:'Egzanp gato vaniy ak krèm, pou yon fèt.',opts:[{key:'s',name:'6 pòsyon',price:2000},{key:'l',name:'12 pòsyon',price:3500}]},
  {id:'chokola',cat:'cakes',name:'Gato chokola',img:'chocolate',desc:'Egzanp gato chokola ak ganach, pou pataje.',opts:[{key:'s',name:'6 pòsyon',price:2400},{key:'l',name:'12 pòsyon',price:4000}]},
  {id:'pen',cat:'bread',name:'Ti pen pou pataje',img:null,desc:'Egzanp pen pou dejene. Imaj pwodwi a poko disponib.',opts:[{key:'u',name:'4 moso',price:300}]},
  {id:'kwasan',cat:'pastry',name:'Kwasan bè',img:'croissant',desc:'Egzanp kwasan bè pou dejene.',opts:[{key:'u',name:'2 moso',price:400},{key:'p',name:'4 moso',price:750}]},
];
const categories={cakes:'Gato pou tout okazyon',bread:'Pen pou chak jou',pastry:'Patisri pou pataje'};
const key='chrisli-rose-demo-1', max=12, fmt=new Intl.NumberFormat('fr-FR');
const $=s=>document.querySelector(s);
const toHTG=n=>fmt.format(n)+' HTG';
const detail=$('#detail'), cart=$('#cart'), message=$('#message');
const galleryLabels={gato:'Gato',pen:'Pen',patisri:'Patisri'};
let galleryItems=[], galleryTrigger=null;
function galleryOption(id,k){
 if(typeof id!=='string'||!id.startsWith('gal-')||k!=='u')return null;
 const idx=Number(id.slice(4)), it=galleryItems[idx];
 if(!it)return null;
 return {key:'u',name:'Foto ilistrasyon · Demo',price:null,p:{id,name:it.alt,cat:it.category}};
}
function option(id,k){const p=products.find(x=>x.id===id);const o=p?.opts.find(x=>x.key===k);return o?{...o,p}:galleryOption(id,k);}
let data=restore(), category='cakes', lastProduct=null, messageBack=false, dateValue='', liveTimer;
function restore(){
 try{const saved=JSON.parse(localStorage.getItem(key));if(!Array.isArray(saved))return [];
 return saved.filter(i=>i&&option(i.id,i.k)&&Number.isInteger(i.qty)&&i.qty>=1&&i.qty<=max).slice(0,40);
 }catch{return [];}
}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{} badge();}
function announce(s){clearTimeout(liveTimer);$('#live').textContent=s;liveTimer=setTimeout(()=>$('#live').textContent='',2600);}
function badge(){const n=data.reduce((a,b)=>a+b.qty,0);$('#badge').hidden=!n;$('#badge').textContent=n;$('#bag-open').setAttribute('aria-label','Panye a, '+n+' atik');}
function galleryOrderMessage(it){
 return ['Sa se yon tès ki soti nan yon demo. Pri ak pwodwi yo se egzanp.','','Bonjou, mwen ta renmen komande atik sa a:','• '+it.alt,'Kategori: '+(galleryLabels[it.category]||it.category),'Kantite: 1','Pri a konfime nan boutik la.','(Demo: pa gen kòmann reyèl.)'].join('\n');
}
function galleryWaUrl(it){return 'https://wa.me/50937619400?text='+encodeURIComponent(galleryOrderMessage(it));}
function addGalleryToCart(index){
 const it=galleryItems[index];if(!it)return;
 const id='gal-'+index, row=data.find(i=>i.id===id&&i.k==='u');
 if(row){if(row.qty>=max){announce('Ou ka mete jiska '+max+' pou menm atik la.');return;}row.qty+=1;}
 else data.push({id,k:'u',qty:1});
 save();announce(it.alt+' ajoute nan panye a.');
}
function photo(p, cls=''){return p.img?'<img class="'+cls+'" src="assets/'+p.img+'.webp" alt="" width="404" height="314">':'<div class="no-photo" aria-hidden="true">Pen</div>';}
function show(categoryKey,scroll=false){category=categoryKey;$('#collection-title').textContent=categories[categoryKey];
 document.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===categoryKey)));
 $('#items').innerHTML=products.filter(p=>p.cat===category).map(p=>'<article class="card">'+photo(p)+'<h3>'+p.name+'</h3><button class="solid" type="button" data-product="'+p.id+'" aria-label="Gade '+p.name+' (egzanp)">Egzanp</button></article>').join('');
 if(scroll){$('#koleksyon').focus({preventScroll:true});$('#koleksyon').scrollIntoView({block:'start'});}
}
function stepHTML(q,label){return '<div class="step" aria-label="'+label+'"><button type="button" data-step="-1" aria-label="Diminye kantite" '+(q<=1?'disabled':'')+'>−</button><output>'+q+'</output><button type="button" data-step="1" aria-label="Ogmante kantite" '+(q>=max?'disabled':'')+'>+</button></div>';}
function openProduct(id,trigger){
 const p=products.find(x=>x.id===id);if(!p)return;lastProduct=trigger;
 let count=1, chosen=p.opts[0].key;
 $('#product').innerHTML=photo(p,'detail-img')+'<h2 class="detail-title" id="product-title">'+p.name+'</h2><p class="note">'+p.desc+'</p><div class="field"><label for="product-opt">Fòma</label><select id="product-opt">'+p.opts.map(o=>'<option value="'+o.key+'">'+o.name+' · '+toHTG(o.price)+'</option>').join('')+'</select></div><div class="field"><span>Kantite</span><div id="product-step">'+stepHTML(1,'Kantite')+'</div></div><p id="product-price" class="price" aria-live="polite"></p><div class="product-actions"><button class="solid" id="add" type="button">Ajoute nan panye a</button></div>';
 const price=()=>{$('#product-price').textContent=toHTG(option(id,chosen).price*count)+' (egzanp)'};
 $('#product-opt').onchange=e=>{chosen=e.target.value;price();};
 $('#product-step').onclick=e=>{
  const b=e.target.closest('button[data-step]');if(!b)return;const delta=Number(b.dataset.step);
  count=Math.max(1,Math.min(max,count+delta));$('#product-step').innerHTML=stepHTML(count,'Kantite');price();
  const next=$('#product-step [data-step="'+delta+'"]');(next.disabled?$('#product-step button:not(:disabled)'):next)?.focus();
 };
 $('#add').onclick=()=>{
  const row=data.find(i=>i.id===id&&i.k===chosen);const remaining=max-(row?.qty??0);
  if(count>remaining){announce('Ou ka mete jiska '+max+' pou menm fòma a.');return;}
  if(row)row.qty+=count;else data.push({id,k:chosen,qty:count});
  save();detail.close();announce(p.name+' nan panye a.');
 };
 price();detail.showModal();detail.querySelector('[data-close]').focus();
}
function renderCart(keep=null){
 const dest=$('#cart-body');
 if(!data.length){dest.innerHTML='<p class="note">Panye a vid pou kounye a.</p><button type="button" class="solid full" id="resume">Kontinye gade katalòg la</button>';$('#resume').onclick=()=>{cart.close();$('#koleksyon').focus();};$('#resume').focus();return;}
 let total=0, pending=0;
 dest.innerHTML='<ul class="cart-list">'+data.map((i,j)=>{const x=option(i.id,i.k);const hasPrice=x.price!=null;const sub=hasPrice?x.price*i.qty:null;if(hasPrice)total+=sub;else pending+=i.qty;return '<li class="cart-row" data-row="'+j+'"><div><strong>'+x.p.name+'</strong><small>'+x.name+' · '+(hasPrice?toHTG(x.price):'Pri a konfime')+'</small></div><strong>'+(hasPrice?toHTG(sub):'Pri a konfime')+'</strong>'+stepHTML(i.qty,'Kantite '+x.p.name)+'<button class="remove" type="button" aria-label="Retire '+x.p.name+'" data-remove>Retire</button></li>';}).join('')+'</ul><p class="cart-total"><span>Total egzanp</span><strong id="total">'+toHTG(total)+'</strong></p>'+(pending?'<p class="note">Atik galri yo : pri a konfime (pa gen pri nan demo a).</p>':'')+'<div class="field"><label for="wanted">Dat ou ta renmen an (si w vle)</label><input type="date" id="wanted"></div><p class="note">Boutik la ta bezwen konfime dat la ak pri a.</p><button type="button" class="solid full" id="preview">Prepare mesaj WhatsApp la</button>';
 $('#wanted').value=dateValue;$('#wanted').oninput=e=>dateValue=e.target.value;
 $('#preview').onclick=()=>openPreview(total);
 if(keep){const row=dest.querySelector('[data-row="'+keep.row+'"]');const b=row?.querySelector(keep.selector);(b&&!b.disabled?b:row?.querySelector('button:not(:disabled)')??$('#preview'))?.focus();}
}
function openPreview(total){
 const lines=data.map(i=>{const x=option(i.id,i.k);const amount=x.price==null?'Pri a konfime':toHTG(i.qty*x.price);return '• '+i.qty+' × '+x.p.name+' ('+x.name+') · '+amount;});
 const pending=data.some(i=>option(i.id,i.k).price==null);
 $('#draft').value=['Sa se yon tès ki soti nan yon demo. Pri ak pwodwi yo se egzanp.','','Bonjou, mwen ta renmen mande sou pwodwi sa yo:',...lines,'Total egzanp: '+toHTG(total),...(pending?['Atik galri yo: pri a konfime.']:[]),...(dateValue?['Dat mwen ta renmen an: '+dateValue]:[]),'Èske nou ka konfime disponiblite ak pri a?','(Demo: pa gen kòmann reyèl.)'].join('\n');
 $('#whatsapp-open').href='https://wa.me/50937619400?text='+encodeURIComponent($('#draft').value);
 $('#copy-info').textContent='';messageBack=true;cart.close();message.showModal();message.querySelector('[data-close]').focus();
}
function copy(){
 const draft=$('#draft');const success=()=>$('#copy-info').textContent='Mesaj la kopye.';
 const fallback=()=>{draft.focus();draft.select();try{if(document.execCommand('copy')){success();return;}}catch{}$('#copy-info').textContent='Mesaj la seleksyone. Kopye li dirèkteman.';};
 if(navigator.clipboard)navigator.clipboard.writeText(draft.value).then(success,fallback);else fallback();
}
document.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.cat)));
$('.hero-link').onclick=()=>show('cakes');
$('.more-link').onclick=()=>show('pastry',true);
$('#items').onclick=e=>{const b=e.target.closest('[data-product]');if(b)openProduct(b.dataset.product,b);};
$('#bag-open').onclick=()=>{cart.showModal();renderCart();if(data.length)$('#cart-title').focus();};
$('#cart-body').onclick=e=>{
 const b=e.target.closest('button'), row=b?.closest('[data-row]');if(!row)return;const j=Number(row.dataset.row);
 if(b.hasAttribute('data-remove')){data.splice(j,1);save();renderCart({row:Math.min(j,data.length-1),selector:'[data-remove]'});return;}
 if(b.dataset.step){data[j].qty=Math.max(1,Math.min(max,data[j].qty+Number(b.dataset.step)));save();renderCart({row:j,selector:'[data-step="'+b.dataset.step+'"]'});}
};
for(const d of [detail,cart,message]){
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});
}
detail.addEventListener('close',()=>lastProduct?.focus());cart.addEventListener('close',()=>{if(!message.open)$('#bag-open').focus();});
message.addEventListener('close',()=>{if(!messageBack)return;messageBack=false;cart.showModal();renderCart();$('#preview')?.focus();});
$('#copy').onclick=copy;
show('cakes');badge();

/* Galerie filtrable 18 photos illustratives (manifeste local gallery.json) */
function renderGallery(cat='all'){
 const list=galleryItems.filter(it=>cat==='all'||it.category===cat);
 const grid=$('#gallery-grid');grid.replaceChildren();
 list.forEach(it=>{
  const index=galleryItems.indexOf(it);
  const fig=document.createElement('figure');fig.className='gallery-item';
  const btn=document.createElement('button');btn.type='button';btn.className='gallery-open';btn.dataset.gallery=String(index);btn.setAttribute('aria-label','Agrandi foto: '+it.alt);
  const img=document.createElement('img');img.src=it.src;img.alt=it.alt;img.width=it.width;img.height=it.height;img.loading='lazy';img.decoding='async';
  btn.append(img);fig.append(btn);
  const cap=document.createElement('figcaption');cap.textContent=it.alt;fig.append(cap);
  const actions=document.createElement('div');actions.className='gallery-actions';
  const add=document.createElement('button');add.type='button';add.className='gallery-add';add.dataset.gadd=String(index);add.textContent='Ajoute panye';add.setAttribute('aria-label','Ajoute '+it.alt+' nan panye a');
  const order=document.createElement('a');order.className='gallery-order';order.href=galleryWaUrl(it);order.target='_blank';order.rel='noopener noreferrer';order.textContent='Komande dirèk';order.setAttribute('aria-label','Komande dirèk sou WhatsApp pou '+it.alt);
  actions.append(add,order);fig.append(actions);
  grid.append(fig);
 });
 $('#gallery-count').textContent=list.length+' foto ilistrasyon';
}
function openGallery(index,trigger){
 const it=galleryItems[index];if(!it)return;galleryTrigger=trigger;
 const large=$('#gallery-large');large.src=it.src;large.alt=it.alt;large.width=it.width;large.height=it.height;
 $('#gallery-caption').textContent=it.alt;
 $('#gallery-dialog').showModal();$('#gallery-close').focus();
}
document.querySelectorAll('[data-gcat]').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('[data-gcat]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 renderGallery(b.dataset.gcat);
}));
$('#gallery-grid').onclick=e=>{const add=e.target.closest('.gallery-add');if(add){e.preventDefault();addGalleryToCart(Number(add.dataset.gadd));return;}const b=e.target.closest('.gallery-open');if(b)openGallery(Number(b.dataset.gallery),b);};
$('#gallery-close').onclick=()=>$('#gallery-dialog').close();
$('#gallery-dialog').addEventListener('click',e=>{if(e.target!==$('#gallery-dialog'))return;const r=$('#gallery-dialog').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#gallery-dialog').close();});
$('#gallery-dialog').addEventListener('close',()=>{if(galleryTrigger)galleryTrigger.focus();});
fetch('gallery.json').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json();}).then(items=>{
 if(!Array.isArray(items))throw new Error('manifeste invalide');
 galleryItems=items;renderGallery('all');data=restore();save();
}).catch(()=>{$('#gallery-error').hidden=false;});
