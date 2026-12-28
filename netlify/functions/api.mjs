import {getStore} from '@netlify/blobs';
import crypto from 'crypto';
import P from '../catalog.mjs';
export const config={path:'/api/*'};
const json=(d,status=200)=>Response.json(d,{status});
const hmac=(s,k)=>crypto.createHmac('sha256',k).update(s).digest('hex');
const same=(a,b)=>{const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&crypto.timingSafeEqual(x,y)};
const db=(n='orders')=>getStore({name:n,consistency:'strong'});
const rid=()=>Date.now().toString(36)+crypto.randomBytes(4).toString('hex');
const fee=()=>/^\d+$/.test(process.env.DELIVERY_FEE||'')?+process.env.DELIVERY_FEE:null;
const ready=()=>fee()!==null&&!!process.env.RAZORPAY_KEY_ID&&!!process.env.RAZORPAY_KEY_SECRET;

async function alertOwner(subject,text,key){
  const {RESEND_API_KEY:k,ALERT_EMAIL:to,ALERT_FROM:from='onboarding@resend.dev'}=process.env;
  if(!k||!to)return;
  try{
    const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+k,'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify({from,to,subject,text})});
    if(!r.ok)console.error('alert failed',r.status);
  }catch(e){console.error('alert failed',e.message)}
}
const orderText=o=>`${o.id}\n${o.name}, ${o.phone}\n${o.address}\n\n${o.items.map(i=>`${i.qty} x ${i.name} [${i.k}], ${i.bangles} bangles, size ${i.size}`).join('\n')}`;
async function paid(id,paymentId){
  const o=await db().get(id,{type:'json'});
  if(!o)return false;
  if(o.payment!=='paid'){
    await db().setJSON(id,{...o,payment:'paid',paymentId,paidAt:new Date().toISOString()});
    await alertOwner(`New paid order: Rs ${o.total}`,orderText(o),o.id);
  }
  return true;
}
async function create(b){
  if(!ready())return json({error:'Online payment is not set up yet. Please order on WhatsApp.'},503);
  const name=String(b.name||'').trim().slice(0,80),address=String(b.address||'').trim().slice(0,500),phone=String(b.phone||'').replace(/\D/g,'').slice(-10);
  if(!name||address.length<10||phone.length!==10)return json({error:'Enter your name, full address and 10-digit mobile number.'},400);
  if(!Array.isArray(b.items)||!b.items.length||b.items.length>50)return json({error:'Your cart is empty or too large.'},400);
  const items=[];
  for(const l of b.items){
    const x=P.find(p=>p.k===l?.k);
    if(!x||![24,36,48,72].includes(l.n)||!Number.isInteger(l.q)||l.q<1||l.q>100)return json({error:'Please remove and re-add the items in your cart.'},400);
    items.push({k:x.k,name:x.nm,size:String(l.s).slice(0,30),bangles:l.n,qty:l.q,price:Math.round(x.p*l.n/12)});
  }
  const total=items.reduce((a,i)=>a+i.price*i.qty,fee());
  const r=await fetch('https://api.razorpay.com/v1/orders',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Basic '+Buffer.from(process.env.RAZORPAY_KEY_ID+':'+process.env.RAZORPAY_KEY_SECRET).toString('base64')},body:JSON.stringify({amount:total*100,currency:'INR'})});
  if(!r.ok)return json({error:'Payment could not be started. Please try again.'},502);
  const {id}=await r.json();
  await db().setJSON(id,{id,created:new Date().toISOString(),name,phone,address,items,delivery:fee(),total,payment:'unpaid',status:'new'});
  return json({id,amount:total*100,key:process.env.RAZORPAY_KEY_ID});
}
export default async req=>{
  const route=new URL(req.url).pathname.replace('/api/',''),m=req.method;
  if(route==='config')return json({ready:ready(),fee:fee()});
  if(route==='webhook'&&m==='POST'){
    const raw=await req.text(),k=process.env.RAZORPAY_WEBHOOK_SECRET;
    if(!k||!same(hmac(raw,k),req.headers.get('x-razorpay-signature')))return json({error:'bad signature'},401);
    const e=JSON.parse(raw);
    if(e.event==='order.paid')await paid(e.payload.order.entity.id,e.payload.payment.entity.id);
    return json({ok:true});
  }
  if(route==='admin'){
    const pw=process.env.ADMIN_PASSWORD;
    if(!pw||!same(req.headers.get('x-admin-password'),pw))return json({error:'Wrong password'},401);
    const view=new URL(req.url).searchParams.get('view');
    if(m==='POST'){
      const d=await req.json();
      if(d.type==='review'){
        const st=db('reviews'),r=await st.get(String(d.key),{type:'json'});
        if(!r)return json({error:'Invalid'},400);
        if(d.approve)await st.setJSON(d.key,{...r,approved:true});else await st.delete(d.key);
        return json({ok:true});
      }
      const {id,status,tracking=''}=d,o=await db().get(String(id),{type:'json'});
      if(!o||!['new','packed','shipped','delivered','cancelled'].includes(status))return json({error:'Invalid'},400);
      await db().setJSON(o.id,{...o,status,tracking:String(tracking).trim().slice(0,100)});return json({ok:true});
    }
    const st=db(view==='reviews'?'reviews':view==='enquiries'?'enquiries':'orders');
    const {blobs}=await st.list();
    const all=await Promise.all(blobs.map(async x=>({key:x.key,...await st.get(x.key,{type:'json'})})));
    return json(all.filter(x=>x.created).sort((a,b)=>b.created.localeCompare(a.created)));
  }
  if(route==='reviews'&&m==='GET'){
    const k=new URL(req.url).searchParams.get('k')||'';
    if(!P.some(p=>p.k===k))return json([]);
    const st=db('reviews'),{blobs}=await st.list({prefix:k+'_'});
    const all=await Promise.all(blobs.map(x=>st.get(x.key,{type:'json'})));
    return json(all.filter(r=>r?.approved).sort((a,b)=>b.created.localeCompare(a.created)).slice(0,20).map(r=>({name:r.name,rating:r.rating,text:r.text,created:r.created})));
  }
  if(m!=='POST')return json({error:'Not found'},404);
  const b=await req.json().catch(()=>({}));
  if(route==='order')return create(b);
  if(route==='enquiry'){
    if(b.website)return json({ok:true});
    const e={shop:String(b.shop||'').trim().slice(0,100),name:String(b.name||'').trim().slice(0,80),phone:String(b.phone||'').replace(/\D/g,'').slice(-10),city:String(b.city||'').trim().slice(0,80),need:String(b.need||'').trim().slice(0,1000)};
    if(!e.name||e.phone.length!==10||!e.city||e.need.length<5)return json({error:'Please fill in your name, mobile number, city and what you need.'},400);
    const id='e_'+rid();
    await db('enquiries').setJSON(id,{...e,created:new Date().toISOString()});
    await alertOwner('New wholesale enquiry: '+(e.shop||e.name),`${e.shop}\n${e.name}, ${e.phone}\n${e.city}\n\n${e.need}`,id);
    return json({ok:true});
  }
  if(route==='review'){
    const o=/^order_\w+$/.test(b.id)?await db().get(b.id,{type:'json'}):null,k=String(b.k||'');
    if(!o||o.payment!=='paid'||o.phone!==String(b.phone||'').replace(/\D/g,'').slice(-10)||!o.items.some(i=>i.k===k))return json({error:'We could not find a paid order with this number, mobile and design.'},404);
    const rating=+b.rating,text=String(b.text||'').trim().slice(0,600),name=String(b.name||o.name).trim().slice(0,60);
    if(!(rating>=1&&rating<=5)||!Number.isInteger(rating)||text.length<5)return json({error:'Give a star rating and write a few words.'},400);
    const key=k+'_'+o.id,st=db('reviews');
    if(await st.get(key,{type:'json'}))return json({error:'You have already reviewed this design for this order.'},409);
    await st.setJSON(key,{name,rating,text,created:new Date().toISOString(),approved:false});
    await alertOwner('New review to approve: '+k,`${name} gave ${rating}/5\n${text}`,key);
    return json({ok:true});
  }
  if(route==='track'){
    const o=/^order_\w+$/.test(b.id)?await db().get(b.id,{type:'json'}):null;
    if(!o||o.phone!==String(b.phone||'').replace(/\D/g,'').slice(-10))return json({error:'No order found. Check the order number and mobile number.'},404);
    return json({status:o.status,payment:o.payment,tracking:o.tracking||''});
  }
  if(route==='verify'){
    const k=process.env.RAZORPAY_KEY_SECRET;
    if(!k||!same(hmac(b.razorpay_order_id+'|'+b.razorpay_payment_id,k),b.razorpay_signature)||!await paid(b.razorpay_order_id,b.razorpay_payment_id))return json({error:'Payment could not be verified.'},400);
    return json({ok:true});
  }
  return json({error:'Not found'},404);
};
