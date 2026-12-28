# Run once after you buy a domain:  python3 set_domain.py https://yourdomain.com
import sys,glob,re,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'public'))
d=sys.argv[1].rstrip('/');urls=[]
for f in glob.glob('*.html'):
    if f in ('admin.html','404.html','wishlist.html','track.html'): continue
    s=open(f,encoding='utf-8').read()
    u=d+'/'+('' if f=='index.html' else f);urls.append(u)
    if 'rel="canonical"' in s: continue
    m=re.search(r'assets/img/p/\w+\.jpg',s) if f.startswith('bangle-') else None
    img=d+'/'+(m.group() if m else 'assets/img/hero.jpg')
    s=s.replace('</head>',f'<link rel="canonical" href="{u}">\n<meta property="og:url" content="{u}">\n<meta property="og:image" content="{img}">\n</head>')
    s=s.replace('"@type": "Product",',f'"@type": "Product", "image": "{img}",')
    s=s.replace('"item": "','"item": "'+d+'/')
    s=s.replace('"@type": "Store",',f'"@type": "Store", "url": "{d}/", "image": "{d}/assets/img/hero.jpg",')
    open(f,'w',encoding='utf-8').write(s)
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{u}</loc></url>' for u in urls)+'</urlset>')
open('robots.txt','w').write(f'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: {d}/sitemap.xml\n')
