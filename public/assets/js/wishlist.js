(()=>{
const KEY='sb_wishlist';
const get=()=>{try{return JSON.parse(localStorage.getItem(KEY))?.filter(k=>P.some(p=>p.k===k))||[]}catch(e){return[]}};
const put=l=>{try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}};
const has=k=>get().includes(k);
function toggle(k){const l=get(),i=l.indexOf(k);i<0?l.push(k):l.splice(i,1);put(l);refresh()}
function mkBtn(k,name){
  const b=document.createElement('button');b.type='button';b.className='wl';b.dataset.wl=k;
  b.onclick=e=>{e.preventDefault();e.stopPropagation();toggle(k)};b.dataset.name=name;return b}
function refresh(){
  const l=get();
  document.querySelectorAll('[data-wl]').forEach(b=>{const on=l.includes(b.dataset.wl);
    b.textContent=on?'♥':'♡';b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
    b.setAttribute('aria-label',(on?'Remove ':'Save ')+b.dataset.name+(on?' from wishlist':' to wishlist'))});
  document.querySelectorAll('.wlc').forEach(c=>c.textContent=l.length);
  if(window.renderWishlist)renderWishlist()}
function decorate(root){
  let n=0;
  root.querySelectorAll?.('.card:not([data-wd])').forEach(c=>{const k=c.querySelector('.add')?.dataset.k||P.find(p=>p.u===c.querySelector('a.thumb')?.getAttribute('href'))?.k;if(!k)return;c.dataset.wd=1;
    c.append(mkBtn(k,c.querySelector('h3')?.textContent||k));n++});
  const dn=root.querySelector?.('.dt:not([data-wd]) #dn[data-k]');
  if(dn){const dt=dn.closest('.dt');dt.dataset.wd=1;dt.append(mkBtn(dn.dataset.k,document.querySelector('h1')?.textContent||dn.dataset.k));n++}
  return n}
const link=document.createElement('a');link.className='wl-link';link.href='wishlist.html';link.innerHTML='<span class="sr">Wishlist</span> ♥ <span class="wlc">0</span>';
const cart=document.getElementById('open');cart?.before(link);
decorate(document);
new MutationObserver(m=>{let c=0;m.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType===1&&!n.matches('.wl'))c+=decorate(n.matches('.card')?n.parentNode:n)}));if(c)refresh()}).observe(document.body,{childList:true,subtree:true});
window.addEventListener('storage',refresh);
refresh();

// wishlist page
const box=document.getElementById('wlist');
if(box){
  window.renderWishlist=()=>{
    const l=get();box.textContent='';
    document.getElementById('wlempty').hidden=l.length>0;document.getElementById('wlact').hidden=!l.length;
    for(const k of l){const p=P.find(x=>x.k===k),a=document.createElement('article');a.className='wli';
      const im=document.createElement('img');im.src=p.i;im.alt=p.nm+' metal bangles set';im.width=96;im.height=96;
      const d=document.createElement('div'),n=document.createElement('a'),m=document.createElement('small'),v=document.createElement('a'),r=document.createElement('button');
      n.href=p.u;n.className='tl';n.textContent=p.nm;m.textContent=`${p.t} · ₹${p.p*2} per set of 24 · code ${p.k}`;
      v.href=p.u;v.className='btn';v.textContent='View and order';r.type='button';r.textContent='Remove';r.onclick=()=>toggle(k);
      const h=document.createElement('h2');h.append(n);d.append(h,m,document.createElement('br'),v,' ',r);a.append(im,d);box.append(a)}};
  document.getElementById('wlsend').onclick=()=>{const l=get();if(!l.length)return;
    const t='Hi, I like these bangles from your website:\n'+l.map((k,i)=>{const p=P.find(x=>x.k===k);return `${i+1}. ${p.nm} (${p.k}) ${location.origin}/${p.u}`}).join('\n')+'\nPlease tell me about sizes and delivery.';
    window.open(wa(t),'_blank')};
  document.getElementById('wlclear').onclick=()=>confirm('Remove all saved designs?')&&(put([]),refresh());
  renderWishlist();
}
})();
