// Edit your WhatsApp number here: country code first, digits only, no +
const WA="918287109762";
// Products: k = code, nm = name, t = style, p = price (INR), i = image, u = page
const P=[
 {
  "k": "P047",
  "nm": "Turquoise Cut",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P047.jpg",
  "u": "bangle-turquoise-cut.html"
 },
 {
  "k": "P048",
  "nm": "Gold Cut",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P048.jpg",
  "u": "bangle-gold-cut.html"
 },
 {
  "k": "P044",
  "nm": "Black Gold Dot",
  "t": "Dotted",
  "p": 450,
  "i": "assets/img/p/P044.jpg",
  "u": "bangle-black-gold-dot.html"
 },
 {
  "k": "P045",
  "nm": "Royal Blue",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P045.jpg",
  "u": "bangle-royal-blue.html"
 },
 {
  "k": "P004",
  "nm": "Midnight Navy",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P004.jpg",
  "u": "bangle-midnight-navy.html"
 },
 {
  "k": "M010",
  "nm": "Champagne Studded",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/M010.jpg",
  "u": "bangle-champagne-studded.html"
 },
 {
  "k": "P043",
  "nm": "Olive Green",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P043.jpg",
  "u": "bangle-olive-green.html"
 },
 {
  "k": "M006",
  "nm": "Silver Grey",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/M006.jpg",
  "u": "bangle-silver-grey.html"
 },
 {
  "k": "P041",
  "nm": "Sand Dotted",
  "t": "Dotted",
  "p": 450,
  "i": "assets/img/p/P041.jpg",
  "u": "bangle-sand-dotted.html"
 },
 {
  "k": "P010",
  "nm": "Charcoal Gold Dot",
  "t": "Dotted",
  "p": 450,
  "i": "assets/img/p/P010.jpg",
  "u": "bangle-charcoal-gold-dot.html"
 },
 {
  "k": "P008",
  "nm": "Indigo Ribbed",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P008.jpg",
  "u": "bangle-indigo-ribbed.html"
 },
 {
  "k": "P042",
  "nm": "Emerald Green",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P042.jpg",
  "u": "bangle-emerald-green.html"
 },
 {
  "k": "P040",
  "nm": "Crystal Gold",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P040.jpg",
  "u": "bangle-crystal-gold.html"
 },
 {
  "k": "M005",
  "nm": "Silver Cut",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/M005.jpg",
  "u": "bangle-silver-cut.html"
 },
 {
  "k": "P014",
  "nm": "Rose Gold Glitter",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P014.jpg",
  "u": "bangle-rose-gold-glitter.html"
 },
 {
  "k": "P039",
  "nm": "Slate Grey",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P039.jpg",
  "u": "bangle-slate-grey.html"
 },
 {
  "k": "P012",
  "nm": "Green Gold Dot",
  "t": "Dotted",
  "p": 450,
  "i": "assets/img/p/P012.jpg",
  "u": "bangle-green-gold-dot.html"
 },
 {
  "k": "P050",
  "nm": "Saffron",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P050.jpg",
  "u": "bangle-saffron.html"
 },
 {
  "k": "P017",
  "nm": "Antique Gold",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P017.jpg",
  "u": "bangle-antique-gold.html"
 },
 {
  "k": "P038",
  "nm": "Navy Matte",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P038.jpg",
  "u": "bangle-navy-matte.html"
 },
 {
  "k": "M004",
  "nm": "Honey Gold",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/M004.jpg",
  "u": "bangle-honey-gold.html"
 },
 {
  "k": "P036",
  "nm": "Multicolour Twist",
  "t": "Multicolour",
  "p": 480,
  "i": "assets/img/p/P036.jpg",
  "u": "bangle-multicolour-twist.html"
 },
 {
  "k": "P037",
  "nm": "Graphite",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P037.jpg",
  "u": "bangle-graphite.html"
 },
 {
  "k": "P003",
  "nm": "Bronze Gold",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P003.jpg",
  "u": "bangle-bronze-gold.html"
 },
 {
  "k": "P007",
  "nm": "Aqua",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P007.jpg",
  "u": "bangle-aqua.html"
 },
 {
  "k": "M003",
  "nm": "Champagne Cut",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/M003.jpg",
  "u": "bangle-champagne-cut.html"
 },
 {
  "k": "P035",
  "nm": "Blush Pink",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P035.jpg",
  "u": "bangle-blush-pink.html"
 },
 {
  "k": "P031",
  "nm": "Golden Twist",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P031.jpg",
  "u": "bangle-golden-twist.html"
 },
 {
  "k": "P052",
  "nm": "Navy Silver Dot",
  "t": "Dotted",
  "p": 450,
  "i": "assets/img/p/P052.jpg",
  "u": "bangle-navy-silver-dot.html"
 },
 {
  "k": "P033",
  "nm": "Steel Grey Cut",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P033.jpg",
  "u": "bangle-steel-grey-cut.html"
 },
 {
  "k": "P029",
  "nm": "Blue Floral",
  "t": "Multicolour",
  "p": 480,
  "i": "assets/img/p/P029.jpg",
  "u": "bangle-blue-floral.html"
 },
 {
  "k": "P030",
  "nm": "Navy Gold Dot",
  "t": "Dotted",
  "p": 450,
  "i": "assets/img/p/P030.jpg",
  "u": "bangle-navy-gold-dot.html"
 },
 {
  "k": "P002",
  "nm": "Lavender Dot",
  "t": "Dotted",
  "p": 450,
  "i": "assets/img/p/P002.jpg",
  "u": "bangle-lavender-dot.html"
 },
 {
  "k": "M002",
  "nm": "Silver Dotted",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/M002.jpg",
  "u": "bangle-silver-dotted.html"
 },
 {
  "k": "P028",
  "nm": "Amber Gold",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P028.jpg",
  "u": "bangle-amber-gold.html"
 },
 {
  "k": "P026",
  "nm": "Orange",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P026.jpg",
  "u": "bangle-orange.html"
 },
 {
  "k": "P027",
  "nm": "Cobalt Navy",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P027.jpg",
  "u": "bangle-cobalt-navy.html"
 },
 {
  "k": "P024",
  "nm": "Lime Yellow",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P024.jpg",
  "u": "bangle-lime-yellow.html"
 },
 {
  "k": "P025",
  "nm": "Antique Bronze",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P025.jpg",
  "u": "bangle-antique-bronze.html"
 },
 {
  "k": "M001",
  "nm": "Ivory Gold",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/M001.jpg",
  "u": "bangle-ivory-gold.html"
 },
 {
  "k": "P016",
  "nm": "Violet",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P016.jpg",
  "u": "bangle-violet.html"
 },
 {
  "k": "P020",
  "nm": "Ocean Blue Glitter",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P020.jpg",
  "u": "bangle-ocean-blue-glitter.html"
 },
 {
  "k": "P021",
  "nm": "Forest Green",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P021.jpg",
  "u": "bangle-forest-green.html"
 },
 {
  "k": "P022",
  "nm": "Hot Pink",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P022.jpg",
  "u": "bangle-hot-pink.html"
 },
 {
  "k": "P023",
  "nm": "Black Silver Dot",
  "t": "Dotted",
  "p": 450,
  "i": "assets/img/p/P023.jpg",
  "u": "bangle-black-silver-dot.html"
 },
 {
  "k": "P018",
  "nm": "Smoke Grey",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P018.jpg",
  "u": "bangle-smoke-grey.html"
 },
 {
  "k": "P005",
  "nm": "Sky Blue",
  "t": "Plain",
  "p": 350,
  "i": "assets/img/p/P005.jpg",
  "u": "bangle-sky-blue.html"
 },
 {
  "k": "P019",
  "nm": "Deep Indigo",
  "t": "Textured",
  "p": 420,
  "i": "assets/img/p/P019.jpg",
  "u": "bangle-deep-indigo.html"
 },
 {
  "k": "P053",
  "nm": "kuch bhi",
  "t": "Plain",
  "p": 50,
  "i": "assets/img/p/P053.webp",
  "u": "bangle-kuch-bhi.html"
 }
];
// Bangles per set offered. Price of a pack = price of 12 x (bangles / 12). To give bulk discounts, change price() in app.js and the option labels in the HTML pages.
const PACKS=[24,36,48,72];
