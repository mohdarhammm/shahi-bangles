/* Shahi Bangles - shared behaviour for every page */
const $=id=>document.getElementById(id),R=n=>"₹"+n.toLocaleString("en-IN");
const wa=m=>`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
const T=["All",...new Set(P.map(x=>x.t))];let f="All",fc="All",cart=[];
try{cart=JSON.parse(localStorage.getItem("sb_cart")||"[]")}catch(e){cart=[]}
const COLS=[{n:"Gold & Beige",h:"#d6b878"},{n:"Silver & Grey",h:"#aeb2b6"},{n:"Black",h:"#1b1a19"},{n:"Navy & Indigo",h:"#24315e"},{n:"Blue & Aqua",h:"#4aa3c9"},{n:"Green",h:"#3f7d4e"},{n:"Pink",h:"#e58aa6"},{n:"Orange & Saffron",h:"#e8892b"},{n:"Purple",h:"#7b55a8"},{n:"Multicolour",h:"conic-gradient(#e0a03a,#6aa84f,#3d85c6,#a64d79,#e0a03a)"}];
const CR=[[/black/i,"Black"],[/multicolour/i,"Multicolour"],[/saffron|orange/i,"Orange & Saffron"],[/pink|rose/i,"Pink"],[/violet|lavender/i,"Purple"],[/navy|indigo|cobalt/i,"Navy & Indigo"],[/blue|aqua|turquoise/i,"Blue & Aqua"],[/green|olive|lime/i,"Green"],[/silver|grey|slate|steel|smoke|graphite|charcoal/i,"Silver & Grey"]];
const col=nm=>{const r=CR.find(c=>c[0].test(nm));return r?r[1]:"Gold & Beige"};
const COLN=()=>COLS.filter(c=>P.some(x=>col(x.nm)==c.n));

const price=(x,n)=>Math.round(x.p*n/12);
function add(k,s,pk,q){const x=P.find(y=>y.k==k);if(!x)return;const h=cart.find(l=>l.k==k&&l.s==s&&(l.n||12)==pk);h?h.q+=q:cart.push({k,nm:x.nm,i:x.i,p:price(x,pk),s,n:pk,q});draw()}
function draw(){
const n=cart.reduce((a,b)=>a+b.q,0);
$("cnt").textContent=n;
$("csub").textContent=n?n+(n==1?" set":" sets"):"Empty";
$("lines").innerHTML=cart.length?cart.map((l,k)=>`<div class="ci"><img src="${l.i}" alt="${l.nm} bangles"><div><h3>${l.nm}</h3><small>${l.n||12} bangles &middot; Size ${l.s}</small><small>${R(l.p)} per set</small><div class="qty"><button data-k="${k}" data-m="-1" aria-label="Decrease quantity">&minus;</button><span>${l.q}</span><button data-k="${k}" data-m="1" aria-label="Increase quantity">+</button></div></div><div class="pr"><b>${R(l.p*l.q)}</b><button class="rm" data-r="${k}">Remove</button></div></div>`).join(""):`<div class="empty"><h3>Your cart is empty</h3><p>Choose a design you love and it will appear here.</p><a class="btn" href="products.html" data-close="1">Shop bangles</a></div>`;
$("cfoot").hidden=!cart.length;
$("total").textContent=R(cart.reduce((a,b)=>a+b.p*b.q,0));sync();try{localStorage.setItem("sb_cart",JSON.stringify(cart))}catch(e){}}

function flash(t){const o=t.textContent;t.textContent="Added";setTimeout(()=>t.textContent=o,900)}
function tabs(){if(!$("tabs"))return;$("tabs").innerHTML=T.map(t=>`<button class="tab" aria-pressed="${t==f}" data-t="${t}">${t}</button>`).join("")+`<div class="cols" role="group" aria-label="Colour">`+COLN().map(c=>`<button class="chip" data-c="${c.n}" aria-pressed="${c.n==fc}"><i style="background:${c.h}"></i>${c.n}</button>`).join("")+`</div>`}
function grid(){let n=0;document.querySelectorAll("#grid .card").forEach(c=>{const ok=(f=="All"||c.dataset.t==f)&&(fc=="All"||c.dataset.c==fc);c.hidden=!ok;if(ok)n++});$("nores").hidden=n>0;
const u=new URL(location.href);f=="All"?u.searchParams.delete("style"):u.searchParams.set("style",f);fc=="All"?u.searchParams.delete("colour"):u.searchParams.set("colour",fc);try{history.replaceState(null,"",u)}catch(e){}
document.title=(fc!="All"?fc+" ":"")+(f=="All"?"Metal Bangles":f+" Bangles")+" – Shahi Bangles, Delhi"}
document.addEventListener("click",e=>{const t=e.target;
if(t.dataset.t){f=t.dataset.t;tabs();grid()}
const cc=t.closest&&t.closest(".chip");if(cc){fc=cc.dataset.c==fc?"All":cc.dataset.c;tabs();grid()}
if(t.classList&&t.classList.contains("add")&&t.dataset.k){add(t.dataset.k,$("s_"+t.dataset.k).value,+$("n_"+t.dataset.k).value,1);flash(t)}
if(t.dataset.d){add(t.dataset.d,$("ds").value,+$("dn").value,Math.max(1,parseInt($("dq").value)||1));flash(t)}
if(t.dataset.r){cart.splice(t.dataset.r,1);draw()}
if(t.dataset.m){const l=cart[+t.dataset.k];if(l){l.q+=+t.dataset.m;if(l.q<1)cart.splice(+t.dataset.k,1);draw()}}
if(t.dataset.close)$("dlg").close();
if(t.dataset.n){add(t.dataset.n,$("ds").value,+$("dn").value,Math.max(1,parseInt($("dq").value)||1));$("done").hidden=true;$("dlg").showModal()}
document.querySelectorAll(".dd.open").forEach(d=>{if(!d.contains(t)||t.tagName=="A")d.classList.remove("open")});
const b=t.closest&&t.closest(".dd>button");if(b)b.parentElement.classList.toggle("open")});
document.addEventListener("change",e=>{const t=e.target;
if(t.dataset&&t.dataset.pk){const x=P.find(y=>y.k==t.dataset.pk);$("pr_"+x.k).textContent=R(price(x,+t.value))}
if(t.id=="dn"){const x=P.find(y=>y.k==t.dataset.k);$("dprice").textContent=R(price(x,+t.value));$("dsub").textContent="Per set of "+t.value+" metal bangles"}});
$("open").onclick=()=>{$("done").hidden=true;draw();$("dlg").showModal()};
$("close").onclick=()=>$("dlg").close();
$("keep").onclick=()=>$("dlg").close();
$("dlg").addEventListener("click",e=>{if(e.target==$("dlg"))$("dlg").close()});
function sync(){}
$("send").onclick=()=>{
if(!cart.length){alert("Add at least one set to your cart first.");return}
const nm=$("nm").value.trim(),ad=$("ad").value.trim(),ph=$("ph").value.trim(),tot=$("total").textContent;
if(!nm||!ad){alert("Enter your name and delivery address.");return}
const ls=cart.map(l=>`${l.q} x ${l.nm} [${l.k}] (${l.n||12} bangles, size ${l.s}) - ${R(l.p*l.q)}`).join("\n");
window.open(wa("New order\n"+ls+`\nTotal: ${tot}\nName: ${nm}\nAddress: ${ad}`+(ph?"\nPhone: "+ph:"")),"_blank")};

const WH=wa("Hi, I want wholesale rates for metal bangles.");
document.querySelectorAll(".wa").forEach(a=>a.href=WH);document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa));if($("whlink"))$("whlink").href=WH;
if($("grid")){const q=new URLSearchParams(location.search);f=T.includes(q.get("style"))?q.get("style"):"All";fc=COLN().some(c=>c.n==q.get("colour"))?q.get("colour"):"All";tabs();grid()}
if($("cpl")){
/* ---- custom colours page ---- */
const h2x=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return "#"+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,"0")).join("")};
const FAMS=[["Red","RD",2,78],["Pink","PK",338,72],["Magenta","MG",312,66],["Purple","PU",280,52],["Indigo","IN",245,55],["Blue","BL",214,72],["Teal","TL",181,70],["Green","GR",135,50],["Olive","OL",72,50],["Yellow","YL",48,90],["Orange","OR",26,88],["Brown","BR",24,42]];
const LS=[92,82,72,62,52,43,34,25,17],SN=["Mist","Pastel","Soft","Light","Classic","Rich","Deep","Dark","Midnight"];
const NL=[97,88,78,66,54,44,32,20,8],NN=["White","Ivory","Silver Grey","Light Grey","Grey","Slate","Charcoal","Graphite","Black"];
const MET=[["Gold","#c9a24d","linear-gradient(135deg,#8a5a12,#f0cf7a,#a8741f)"],["Antique Gold","#a8863a","linear-gradient(135deg,#6b4e12,#cfae5a,#8a6a22)"],["Silver","#bfc3c7","linear-gradient(135deg,#8c8c94,#f4f4f8,#a9a9b3)"],["Gunmetal","#5b6168","linear-gradient(135deg,#2f3338,#8a9096,#41464c)"],["Rose Gold","#d09a8a","linear-gradient(135deg,#a8665a,#f3c5b5,#b9786a)"],["Copper","#b36b43","linear-gradient(135deg,#7a3a1d,#e29a72,#a24f2a)"],["Bronze","#8c6a3c","linear-gradient(135deg,#5a3f1c,#c29a62,#7a5a2c)"]];
let cur={hx:"#d11f1f",nm:"Red Classic",cd:"RD-05"};
function buildColours(){
let h="";
FAMS.forEach(f=>{h+=`<div class="cpf"><h3>${f[0]}</h3><div class="cps">`+LS.map((l,i)=>{const hx=h2x(f[2],f[3],l),nm=f[0]+" "+SN[i],cd=f[1]+"-"+String(i+1).padStart(2,"0");return `<button class="pc" data-hx="${hx}" data-nm="${nm}" data-cd="${cd}" style="background:${hx}" title="${nm}" aria-label="${nm}" aria-pressed="false"></button>`}).join("")+`</div></div>`});
h+=`<div class="cpf"><h3>Neutrals</h3><div class="cps">`+NL.map((l,i)=>{const hx=h2x(36,i<2?30:6,l),nm=NN[i],cd="NT-"+String(i+1).padStart(2,"0");return `<button class="pc" data-hx="${hx}" data-nm="${nm}" data-cd="${cd}" style="background:${hx}" title="${nm}" aria-label="${nm}" aria-pressed="false"></button>`}).join("")+`</div></div>`;
h+=`<div class="cpf"><h3>Metallic</h3><div class="cps mt">`+MET.map((m,i)=>`<button class="pc" data-hx="${m[1]}" data-nm="${m[0]}" data-cd="MT-0${i+1}" style="background:${m[2]}" title="${m[0]}" aria-label="${m[0]}" aria-pressed="false"></button>`).join("")+`</div></div>`;
$("cpl").innerHTML=h;
let r='<ellipse class="sh" cx="120" cy="170" rx="92" ry="12"/>';
for(let i=0;i<14;i++){const y=150-i*8;r+=`<ellipse class="b" cx="120" cy="${y}" rx="86" ry="24"/><ellipse class="h" cx="120" cy="${y-1.5}" rx="83" ry="22"/>`}
$("pvs").innerHTML=r;pickC(cur,true)}
function waC(){const q=Math.max(1,parseInt($("cpq").value)||1);$("cpwa").href=wa(`Hi, I would like bangles made in a custom colour.\nColour: ${cur.nm} (${cur.cd}) ${cur.hx}\nStyle: ${$("cps").value}\nSize: ${$("cpz").value}\nBangles per set: ${$("cpb").value}\nSets: ${q}\nPlease share the rate and minimum order.`)}
function pickC(c,init){cur=c;$("cpv").style.setProperty("--c",c.hx);$("cpn").textContent=c.nm;$("cpc2").textContent=c.cd;$("cph2").textContent=c.hx;
try{$("cpc").value=c.hx}catch(e){}
document.querySelectorAll(".pc").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.hx==c.hx&&b.dataset.nm==c.nm)));waC();
if(!init&&window.innerWidth<=900)$("cpv").scrollIntoView({behavior:"smooth",block:"start"})}
$("cpc").oninput=e=>pickC({hx:e.target.value,nm:"Your custom colour",cd:"CUSTOM"});
["cps","cpz","cpq","cpb"].forEach(i=>$(i).oninput=waC);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".pc");if(b)pickC({hx:b.dataset.hx,nm:b.dataset.nm,cd:b.dataset.cd})});
buildColours();
const _q=new URLSearchParams(location.search).get("style");if(_q&&[...$("cps").options].some(o=>o.value==_q)){$("cps").value=_q;waC()}
}
/* ---- hamburger menu ---- */
(()=>{const h=document.querySelector("header"),nv=h&&h.querySelector("nav");if(!nv)return;
const b=document.createElement("button");b.type="button";b.className="hb";b.innerHTML="<i></i><i></i><i></i>";
nv.id="sitenav";b.setAttribute("aria-controls","sitenav");
const set=o=>{h.classList.toggle("nav-open",o);b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Close menu":"Open menu");if(!o)nv.querySelectorAll(".dd.open").forEach(d=>d.classList.remove("open"))};
const m=document.createElement("a");m.className="wa mwh";m.href=WH;m.target="_blank";m.rel="noopener";m.textContent="Wholesale Enquiry";nv.append(m);
h.lastElementChild.append(b);h.classList.add("has-hb");set(false);
b.onclick=()=>set(!h.classList.contains("nav-open"));
document.addEventListener("click",e=>{if(!h.classList.contains("nav-open"))return;if(!h.contains(e.target)||e.target.closest("nav a"))set(false)});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&h.classList.contains("nav-open")){set(false);b.focus()}});
matchMedia("(min-width:1100px)").addEventListener("change",e=>{if(e.matches)set(false)})})();

const HI={"Want this design in another colour?":"यह डिज़ाइन किसी और रंग में चाहिए?","We make bangles in any colour you want.":"हम आपकी पसंद के किसी भी रंग में चूड़ियाँ बनाते हैं।","Choose your colour →":"अपना रंग चुनें →","Custom colours": "कस्टम रंग", "See all shades and order a custom colour →": "सारे शेड देखें और अपनी पसंद का रंग ऑर्डर करें →", "Any colour you want":"आपकी पसंद का कोई भी रंग", "Choose from over 100 shades, or pick your own. Tell us the colour and we will make your bangles in it.": "100 से ज़्यादा शेड में से चुनें, या अपना रंग खुद चुनें। रंग बताइए, हम आपकी चूड़ियाँ उसी रंग में बनाएँगे।", "Enquire on WhatsApp": "WhatsApp पर पूछें", "Pick any colour": "कोई भी रंग चुनें", "Style": "स्टाइल", "Size": "साइज़", "Number of sets":"सेट की संख्या","Bangles in each set":"हर सेट में चूड़ियाँ", "Colours on a screen can look slightly different from the finished bangle. Matching a saree or lehenga? Send us a photo of the fabric on WhatsApp. We confirm the shade, rate and minimum order before you pay.": "स्क्रीन पर रंग असली चूड़ी से थोड़ा अलग दिख सकता है। साड़ी या लहंगे से मिलाना है? कपड़े की फ़ोटो WhatsApp पर भेजें। भुगतान से पहले हम शेड, रेट और न्यूनतम ऑर्डर की पुष्टि करेंगे।","From our Delhi workshop":"हमारी दिल्ली वर्कशॉप से","About ▾": "हमारे बारे में ▾", "Products ▾": "उत्पाद ▾", "Contact ▾": "संपर्क ▾", "Cart (": "कार्ट (", "Who we are": "हम कौन हैं", "Size guide": "साइज़ गाइड", "Wholesale orders": "थोक ऑर्डर", "All bangles": "सभी चूड़ियाँ", "WhatsApp us": "WhatsApp करें", "Wholesale enquiry": "थोक पूछताछ", "Wholesale Enquiry": "थोक पूछताछ", "Address": "पता", "Fine metal bangles, made in Delhi.": "बेहतरीन मेटल की चूड़ियाँ, दिल्ली में बनी।", "Wholesale and retail, straight from our workshop. Buy a single set for yourself, or order in bulk for your shop, with custom colours, designs and packing.":"थोक और खुदरा, सीधे हमारी वर्कशॉप से। अपने लिए एक सेट लें, या अपनी दुकान के लिए थोक में ऑर्डर करें, अपनी पसंद के रंग, डिज़ाइन और पैकिंग के साथ।", "Shop bangles": "चूड़ियाँ देखें", "Direct from the maker": "सीधे निर्माता से", "Made in our own Delhi workshop.": "दिल्ली की हमारी अपनी वर्कशॉप में बनी।", "Retail and wholesale": "खुदरा और थोक", "Buy one set, or order in bulk for your shop.": "एक सेट लें, या अपनी दुकान के लिए थोक में ऑर्डर करें।", "Any colour you want":"आपकी पसंद का कोई भी रंग", "We make your bangles in the colour you choose.":"आप जो रंग चुनें, हम उसी में चूड़ियाँ बनाते हैं।", "Any colour you want":"आपकी पसंद का कोई भी रंग", "Match your saree, lehenga or suit. Pick a shade from our designs, or ask for any colour you like and we will make it.":"अपनी साड़ी, लहंगे या सूट से मिलाएँ। हमारे डिज़ाइनों में से रंग चुनें, या कोई भी रंग माँगें, हम बना देंगे।", "Shahi Bangles is a bangle maker based in Jafrabad, Delhi. We make our bangles in our own workshop, so there is no middleman between you and the maker.": "शाही बैंगल्स दिल्ली के जाफराबाद में स्थित चूड़ी निर्माता है। हम अपनी चूड़ियाँ अपनी ही वर्कशॉप में बनाते हैं, इसलिए आपके और निर्माता के बीच कोई बिचौलिया नहीं है।", "Shoppers buy by the set of 24, 36, 48 or 72 bangles. Shops and resellers buy by the dozen or the carton, and can ask for custom colours, designs, weights, finishes and packing.":"खरीदार 24, 36, 48 या 72 चूड़ियों के सेट में खरीदते हैं। दुकानदार और रीसेलर दर्जन या कार्टन में खरीदते हैं और अपनी पसंद के रंग, डिज़ाइन, वज़न, फ़िनिश और पैकिंग माँग सकते हैं।", "Questions about a design or an order? Message us on WhatsApp and we will reply with options and rates.": "किसी डिज़ाइन या ऑर्डर के बारे में पूछना है? WhatsApp पर संदेश करें, हम विकल्प और रेट बताएँगे।", "Buying in bulk?": "थोक में खरीदना है?", "Shops and resellers get dozen and carton rates, plus custom designs, weights and finishes made to order.": "दुकानदारों और रीसेलर्स को दर्जन और कार्टन रेट मिलते हैं, साथ में ऑर्डर पर कस्टम डिज़ाइन, वज़न और फ़िनिश।", "Ask for wholesale rates": "थोक रेट पूछें", "Products": "उत्पाद", "Click any bangle to see its full page. Choose a set of 24, 36, 48 or 72 bangles. Pick a size, add to cart, and send the order on WhatsApp.":"किसी भी चूड़ी पर क्लिक करके उसका पूरा पेज देखें। 24, 36, 48 या 72 चूड़ियों का सेट चुनें। साइज़ चुनें, कार्ट में जोड़ें और ऑर्डर WhatsApp पर भेजें।", "Need help choosing?": "चुनने में मदद चाहिए?", "Message us on WhatsApp for sizes, colours and bulk orders.": "साइज़, रंग और थोक ऑर्डर के लिए WhatsApp पर संदेश करें।", "Chat on WhatsApp": "WhatsApp पर चैट करें", "Pick a design and a size": "डिज़ाइन और साइज़ चुनें", "Add it to your cart": "कार्ट में जोड़ें", "Send the order on WhatsApp": "WhatsApp पर ऑर्डर भेजें", "We confirm and arrange delivery": "हम पुष्टि करके डिलीवरी करवाएँगे", "Shop": "खरीदारी", "Company": "कंपनी", "Contact": "संपर्क", "Home": "होम", "Ask about sizes": "साइज़ के बारे में पूछें", "Back to top ↑": "ऊपर जाएँ ↑", "Festive season: Karwa Chauth, Diwali and wedding orders, by the set or in bulk.": "त्योहारों का मौसम: करवा चौथ, दिवाली और शादी के ऑर्डर, सेट में या थोक में।", "Message us on WhatsApp to confirm delivery dates": "डिलीवरी की तारीख़ पक्की करने के लिए WhatsApp करें", "Your cart": "आपका कार्ट", "Subtotal": "कुल राशि", "Delivery charges and timing are confirmed with you on WhatsApp before you pay.": "डिलीवरी चार्ज और समय, भुगतान से पहले WhatsApp पर आपको बताया जाएगा।", "Pay online with UPI": "UPI से ऑनलाइन भुगतान करें", "Order on WhatsApp": "WhatsApp पर ऑर्डर करें", "Retail orders · instant confirmation": "खुदरा ऑर्डर · तुरंत पुष्टि", "Wholesale and custom orders · pay after we confirm": "थोक और कस्टम ऑर्डर · हमारी पुष्टि के बाद भुगतान", "Continue shopping": "खरीदारी जारी रखें"};
const ORG=new WeakMap();let lang="en";
function applyLang(l){lang=l;document.documentElement.lang=l=="hi"?"hi":"en";
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const pt=n.parentNode.tagName;if(pt=="SCRIPT"||pt=="STYLE"||n.parentNode.id=="lang")continue;
if(l=="hi"){const t=n.data.trim();if(HI[t]){ORG.set(n,n.data);n.data=n.data.replace(t,HI[t])}}else if(ORG.has(n)){n.data=ORG.get(n);ORG.delete(n)}}
$("lang").textContent=l=="hi"?"English":"हिन्दी";try{localStorage.setItem("sb_lang",l)}catch(e){}}
$("lang").onclick=()=>applyLang(lang=="hi"?"en":"hi");

draw();
try{if(localStorage.getItem("sb_lang")=="hi")applyLang("hi")}catch(e){}
if("IntersectionObserver" in window){const io=new IntersectionObserver(en=>en.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll(".trust>div,.colr,.about>div,.wh,.hero>div").forEach(el=>{el.classList.add("rv");io.observe(el)})}

/* hover zoom; uses assets/img/zoom/CODE.jpg when you add a sharper photo */
document.querySelectorAll(".zm img").forEach(i=>{const b=i.parentElement;let tried=0;
const at=e=>{const r=b.getBoundingClientRect();i.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`};
const hd=()=>{if(tried++)return;const u=i.getAttribute("src").replace("/p/","/zoom/"),t=new Image();t.onload=()=>i.src=u;t.src=u};
b.addEventListener("pointerenter",hd);b.addEventListener("pointermove",at);
if(b.classList.contains("zm")){b.addEventListener("click",e=>{at(e);b.classList.toggle("on")});b.addEventListener("pointerleave",()=>b.classList.remove("on"))}});
