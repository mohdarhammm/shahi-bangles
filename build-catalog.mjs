import fs from 'fs';
const P=new Function(fs.readFileSync('public/assets/js/data.js','utf8')+';return P')();
fs.writeFileSync('netlify/catalog.mjs','export default '+JSON.stringify(P));
