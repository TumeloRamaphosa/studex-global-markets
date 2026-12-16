const products=[
{id:'coffee',category:'coffee',name:'The everyday coffee',detail:'Your morning ritual, ready for the pantry.',color:'#294538',label:'COFFEE',type:'bag'},
{id:'wagyu',category:'meat',name:'Wagyu for the fire',detail:'Explore the Studex Wagyu selection.',color:'#763e2d',label:'WAGYU',type:'box'},
{id:'biltong',category:'biltong',name:'Classic beef biltong',detail:'A South African favourite for the table.',color:'#a17a42',label:'BILTONG',type:'bag'},
{id:'coffee-share',category:'coffee',name:'Coffee for company',detail:'A larger pack for a well-stocked kitchen.',color:'#615940',label:'COFFEE',type:'bag'},
{id:'ankole',category:'meat',name:'The Ankole selection',detail:'Discover Studex Ankole beef for your braai.',color:'#294538',label:'ANKOLE',type:'box'},
{id:'biltong-share',category:'biltong',name:'Biltong to share',detail:'Put together a selection for your gathering.',color:'#763e2d',label:'BILTONG',type:'bag'}];
let cart={};try{const saved=JSON.parse(localStorage.getItem('kronendal-pantry-list')||'{}');for(const p of products){if(Number.isInteger(saved?.[p.id])&&saved[p.id]>0)cart[p.id]=Math.min(99,saved[p.id]);}}catch{}
const grid=document.getElementById('products'),basket=document.getElementById('basket');let toastTimer;
function art(p){const shape=p.type==='box'?'<path d="M15 62L43 36H185L202 61V226H15Z" fill="#c7b699"/><path d="M15 62H202V226H15Z" fill="#d8c9af"/><path d="M15 62L43 36H185L202 62" fill="#bba688"/>':'<path d="M47 20H173L181 60 193 232Q112 248 29 232L41 60Z" fill="#d8c9af"/><path d="M47 20H173V34H47Z" fill="#bcaa8c"/><path d="M41 60L47 34H173L181 60" fill="#e5d6bc"/><path d="M29 232L41 60 48 226Z" fill="#c0af93"/>';
return `<svg viewBox="0 0 220 260" role="img" aria-label="Illustrative ${p.category} packaging">${shape}<rect x="50" y="82" width="122" height="118" fill="${p.color}"/><text x="111" y="108" text-anchor="middle" fill="#f6f2e7" font-family="Georgia" font-size="13">KRONENDAL</text><text x="111" y="123" text-anchor="middle" fill="#f6f2e7" font-family="Georgia" font-size="9">— 1713 —</text><path d="M77 138H145" stroke="#f6f2e7" opacity=".4"/><text x="111" y="162" text-anchor="middle" fill="#f6f2e7" font-family="Georgia" font-size="19">${p.label}</text><text x="111" y="184" text-anchor="middle" fill="#f6f2e7" font-family="sans-serif" font-size="6" letter-spacing="1.5">THE PANTRY COLLECTION</text></svg>`;}
function render(filter='all'){grid.innerHTML=products.filter(p=>filter==='all'||p.category===filter).map(p=>`<article class="product"><div class="product-art"><span class="product-tag">${p.category==='meat'?'STUDEX MEAT':'THE PANTRY'}</span>${art(p)}<span class="art-caption">PACKAGING CONCEPT</span></div><div class="product-details"><span class="product-category">${p.category} / proposed range</span><h3>${p.name}</h3><p>${p.detail}</p><div class="product-bottom"><span>Price on enquiry</span><button class="add" data-add="${p.id}" aria-label="Add ${p.name} to enquiry list">Add to list ＋</button></div></div></article>`).join('');}
function notify(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600);}
function sync(){try{localStorage.setItem('kronendal-pantry-list',JSON.stringify(cart));}catch{}document.getElementById('count').textContent=Object.values(cart).reduce((a,b)=>a+b,0);const entries=products.filter(p=>cart[p.id]);document.getElementById('basket-items').innerHTML=entries.length?entries.map(p=>`<div class="basket-item"><div><h3>${p.name}</h3><p>Pack size & price to be confirmed</p></div><div class="quantity"><button data-qty="${p.id}" data-delta="-1" aria-label="Remove one ${p.name}">−</button><span>${cart[p.id]}</span><button data-qty="${p.id}" data-delta="1" aria-label="Add one ${p.name}">+</button></div></div>`).join(''):'<div class="empty">Something good belongs here.</div><p class="list-note">Explore the pantry and add your favourites.</p>';document.getElementById('basket-actions').hidden=!entries.length;document.getElementById('copy-fallback').hidden=true;}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;cart[b.dataset.add]=Math.min(99,(cart[b.dataset.add]||0)+1);sync();notify('Added to your enquiry list');});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});render(b.dataset.filter);}));
document.getElementById('open-bag').addEventListener('click',()=>basket.showModal());document.getElementById('close-bag').addEventListener('click',()=>basket.close());basket.addEventListener('click',e=>{if(e.target===basket){const r=basket.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)basket.close();}const b=e.target.closest('[data-qty]');if(!b)return;const id=b.dataset.qty;cart[id]=Math.min(99,(cart[id]||0)+Number(b.dataset.delta));if(cart[id]<=0)delete cart[id];sync();});
document.getElementById('copy-list').addEventListener('click',async()=>{const text='Hello Kronendal 1713, I would like to enquire about:\n\n'+products.filter(p=>cart[p.id]).map(p=>`${cart[p.id]} × ${p.name}`).join('\n')+'\n\nPlease confirm available products, pack sizes, prices, payment and collection or delivery options. Thank you!';try{await navigator.clipboard.writeText(text);notify('List copied — share it with the Kronendal team');}catch{const box=document.getElementById('copy-fallback');box.value=text;box.hidden=false;box.focus();box.select();notify('Select and copy your list below');}});
render();sync();

const field=id=>document.getElementById(id);
function updateCoffee(){
 const quote=field('kind').value==='Trade quote';
 field('bags').hidden=!quote;
 field('qty').disabled=!quote;
 field('draft').hidden=true;
}
field('quote').addEventListener('input',updateCoffee);
field('quote').addEventListener('change',updateCoffee);
updateCoffee();
field('quote').addEventListener('submit',event=>{
 event.preventDefault();
 const bean=field('bean').value,kind=field('kind').value,city=field('city').value.trim();
 const lines=['Hello StudEx trade team,','',kind+' for Robo Noi’r '+bean+'.','Preferred format: '+field('format').value+'.'];
 if(kind==='Trade quote')lines.push('5 kg bags per selected coffee: '+field('qty').value+'.');
 if(city)lines.push('Delivery to '+city+'.');
 lines.push('Please confirm availability, lot, price, VAT and delivery. Thank you.');
 const message=lines.join('\n');
 field('message').value=message;
 field('email').href='mailto:info@studexmeat.com?subject='+encodeURIComponent('Kronendal 1713 | '+kind+' | '+bean)+'&body='+encodeURIComponent(message);
 field('draft').hidden=false;
 field('email').focus();
});
field('copycoffee').onclick=async()=>{try{await navigator.clipboard.writeText(field('message').value);notify('Coffee enquiry copied')}catch{field('message').select();notify('Select and copy the enquiry')}};
