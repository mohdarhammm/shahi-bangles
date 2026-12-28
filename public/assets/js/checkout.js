(async()=>{
const c=await fetch('/api/config').then(r=>r.json()).catch(()=>({}));
if(!c.ready)return;
const btn=document.createElement('button');btn.className='btn buy';btn.type='button';btn.textContent='Pay online';
$("send").before(btn);
document.querySelector('#cfoot .note').textContent=(c.fee?`Delivery ${R(c.fee)} is added at payment.`:'Free delivery.')+' Wholesale and custom orders: use WhatsApp.';
const post=(u,d)=>fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(async r=>{const j=await r.json();if(!r.ok)throw Error(j.error);return j});
btn.onclick=async()=>{
  btn.disabled=true;
  try{
    if(!window.Razorpay)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=ok;s.onerror=()=>no(Error('Could not load payment. Check your internet.'));document.head.append(s)});
    const name=$("nm").value,phone=$("ph").value,address=$("ad").value;
    const o=await post('/api/order',{name,phone,address,items:cart.map(l=>({k:l.k,s:l.s,n:l.n,q:l.q}))});
    $("dlg").close();
    new Razorpay({key:o.key,order_id:o.id,amount:o.amount,currency:'INR',name:'Shahi Bangles',prefill:{name,contact:phone},
      handler:async p=>{try{await post('/api/verify',p);cart=[];draw();alert('Payment received. Your order number is '+o.id+'. Note it down to track your order.')}catch(e){alert('We could not confirm your payment. Please do not pay again. WhatsApp us with order number '+o.id)}}}).open();
  }catch(e){alert(e.message)}
  btn.disabled=false;
};
})();
