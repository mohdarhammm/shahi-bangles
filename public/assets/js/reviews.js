(async()=>{
const k=document.querySelector('[data-k]')?.dataset.k,main=document.getElementById('detail');
if(!k||!main)return;
const sec=document.createElement('section');sec.className='sec rev';
const h=document.createElement('h2');h.textContent='Customer reviews';sec.append(h);
const list=document.createElement('div');sec.append(list);
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
try{const rs=await fetch('/api/reviews?k='+k).then(r=>r.json());
 if(!rs.length){const p=document.createElement('p');p.textContent='No reviews yet for this design.';list.append(p)}
 for(const r of rs){const d=document.createElement('div');d.className='rv1';const s=document.createElement('b'),t=document.createElement('p'),n=document.createElement('small');
  s.textContent=stars(r.rating);t.textContent=r.text;n.textContent=r.name+' · verified buyer';d.append(s,t,n);list.append(d)}}catch(e){}
const det=document.createElement('details');const sm=document.createElement('summary');sm.textContent='Bought this design? Write a review';det.append(sm);
const f=document.createElement('div');f.className='rvf';
const mk=(id,ph,tag='input')=>{const e=document.createElement(tag);e.id='rv'+id;e.placeholder=ph;e.setAttribute('aria-label',ph);return e};
const rt=document.createElement('select');rt.id='rvrate';rt.setAttribute('aria-label','Rating');
for(let i=5;i>=1;i--)rt.add(new Option(stars(i),i));
const go=document.createElement('button');go.className='btn';go.type='button';go.textContent='Send review';
const msg=document.createElement('p');msg.setAttribute('role','status');
f.append(mk('id','Order number (order_…)'),mk('ph','Mobile number used for the order'),mk('nm','Your name'),rt,mk('tx','Your review','textarea'),go,msg);det.append(f);sec.append(det);main.append(sec);
go.onclick=async()=>{go.disabled=true;msg.textContent='Sending…';
 try{const r=await fetch('/api/review',{method:'POST',body:JSON.stringify({k,id:rvid.value.trim(),phone:rvph.value,name:rvnm.value,rating:rt.value,text:rvtx.value})}),j=await r.json();
  msg.textContent=r.ok?'Thank you. Your review will appear after we check it.':j.error}catch(e){msg.textContent='Could not send. Please try again.'}go.disabled=false};
})();
