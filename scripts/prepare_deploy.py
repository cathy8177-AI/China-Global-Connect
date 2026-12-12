from pathlib import Path
from urllib.parse import quote
import os, html, datetime
root=Path(__file__).resolve().parent.parent
owner=os.getenv('OWNER_NAME','USERNAME')
repo=os.getenv('REPO_NAME','china-global-connect')
base=os.getenv('CUSTOM_SITE_URL','').rstrip('/')
if not base:
    base=f'https://{owner}.github.io'+('' if repo.lower()==f'{owner}.github.io'.lower() else f'/{quote(repo)}')
urls=sorted(str(p.relative_to(root)).replace('index.html','') for p in root.rglob('*.html') if not any(part.startswith('.') for part in p.relative_to(root).parts))
# Keep URLs as filesystem-friendly folder paths when index.html is present.
from xml.sax.saxutils import escape
xml=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for rel in urls:
    xml.append(f'<url><loc>{escape(base+"/"+rel)}</loc></url>')
xml.append('</urlset>')
(root/'sitemap.xml').write_text('\n'.join(xml),encoding='utf-8')
(root/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n',encoding='utf-8')
(root/'feed.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>China–Global Connect</title><description>Verified research updates. No published studies yet.</description><link>'+html.escape(base+'/')+'</link><language>en</language></channel></rss>',encoding='utf-8')
print('Prepared public site URL:',base,'Pages:',len(urls))
