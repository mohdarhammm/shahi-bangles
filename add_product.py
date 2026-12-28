# Adds one bangle design to the site. Works without internet. Needs Python 3.
import os,re,json,shutil,time,urllib.parse
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def read(f): return open(f,encoding='utf-8').read()
STYLES=['Plain','Textured','Dotted','Multicolour']
COLOURS=['Gold & Beige','Silver & Grey','Black','Navy & Indigo','Blue & Aqua','Green','Pink','Orange & Saffron','Purple','Multicolour']

js=read('public/assets/js/data.js')
at=js.index('[',js.index('const P='))
P,n=json.JSONDecoder().raw_decode(js[at:])

def pick(label,items):
    print('\n'+label)
    for i,x in enumerate(items,1): print(f'  {i}. {x}')
    while True:
        a=input('Type the number: ').strip()
        if a.isdigit() and 0<int(a)<=len(items): return items[int(a)-1]

while True:
    name=' '.join(input('Design name (English): ').split())
    slug='bangle-'+re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-')+'.html'
    if re.fullmatch(r'[A-Za-z0-9 -]{2,40}',name) and re.search('[a-z0-9]',slug[7:-5]) and not os.path.exists('public/'+slug): break
    print('Use 2 to 40 letters or numbers, and a name you have not used before.')
style=pick('Style',STYLES)
colour=pick('Colour group',COLOURS)
while True:
    a=input('\nPrice in rupees for a set of 24: ').strip()
    if a.isdigit() and int(a)>0: price=int(a);break
while True:
    photo=input('Drag the square photo here, then press Enter: ').strip().strip('"\'')
    ext=os.path.splitext(photo)[1].lower()
    if os.path.isfile(photo) and ext in ('.jpg','.jpeg','.png','.webp'): break
    print('File not found, or not a jpg, png or webp.')

code='P%03d'%(max(int(p['k'][1:]) for p in P)+1)
img=f'assets/img/p/{code}{ext}'
old=next(p for p in P if p['t']==style)
oprice=round(old['p']*2)
esc=lambda s:s.replace('&','&amp;')
ocol=re.search(r'<dt>Colour</dt><dd>(.*?)</dd>',read('public/'+old['u']))[1]

# product page: copy a page of the same style and swap the details
page=read('public/'+old['u'])
cut=page.index('<h2',page.index('<div class="dt">'))
def swap(t):
    for a,b in [(old['u'],slug),(old['i'],img),(f'<dt>Colour</dt><dd>{ocol}</dd>','<dt>Colour</dt><dd>\0</dd>'),(old['nm'],name),
                (urllib.parse.quote(old['nm']),urllib.parse.quote(name)),(old['k'],code),
                (f'₹{oprice}',f'₹{price}'),(f'"price": {oprice}',f'"price": {price}'),('\0',esc(colour))]:
        t=t.replace(a,b)
    return t
page=swap(page[:cut])+page[cut:]

card=re.search(r'<article class="card"(?:(?!</article>).)*?href="%s".*?</article>'%re.escape(old['u']),read('public/products.html'),re.S)[0]
card=card.replace(f'data-c="{ocol}"','data-c="\1"').replace(f'₹{oprice}',f'₹{price}')
for a,b in [(old['u'],slug),(old['i'],img),(old['nm'],name),(old['k'],code),('\1',esc(colour))]: card=card.replace(a,b)

edits={'public/'+slug:page}
for f in ['public/products.html',f'public/{style.lower()}-bangles.html']:
    s=read(f);i=s.rindex('</article>')+10;edits[f]=s[:i]+'\n'+card+s[i:]
P.append({'k':code,'nm':name,'t':style,'p':price//2 if price%2==0 else price/2,'i':img,'u':slug})
edits['public/assets/js/data.js']=js[:at]+json.dumps(P,indent=1,ensure_ascii=False)+js[at+n:]
edits['netlify/catalog.mjs']='export default '+json.dumps(P,separators=(',',':'),ensure_ascii=False)
if os.path.exists('public/sitemap.xml'):
    s=read('public/sitemap.xml');m=re.search(r'<loc>([^<]*?)/'+re.escape(old['u']),s)
    if m: edits['public/sitemap.xml']=s.replace('</urlset>',f'<url><loc>{m[1]}/{slug}</loc></url></urlset>')

backup=time.strftime('backups/%Y%m%d-%H%M%S')
for f in edits:
    if os.path.exists(f):
        os.makedirs(os.path.dirname(f'{backup}/{f}'),exist_ok=True);shutil.copy(f,f'{backup}/{f}')
shutil.copy(photo,'public/'+img)
for f,s in edits.items(): open(f,'w',encoding='utf-8').write(s)
print(f'\nAdded {name} ({code}). Open public/products.html to check it. Upload the site when you are online.')
