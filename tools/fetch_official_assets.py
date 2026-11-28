#!/usr/bin/env python3
"""Optional authorized asset retrieval. No network requests from the demo itself."""
import argparse, json, re, urllib.request, urllib.parse
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'assets'/'official'; OUT.mkdir(exist_ok=True)
manifest=json.loads((ROOT/'asset-sources.json').read_text())
p=argparse.ArgumentParser();p.add_argument('--apply',action='store_true',help='Rewrite only local product-image references to successful official downloads');p.add_argument('--max-images',type=int,default=6);a=p.parse_args()
headers={'User-Agent':'Mozilla/5.0 (compatible; FRANZ internal preview asset retrieval)'}
def get(url):
    if url.startswith('//'): url='https:'+url
    host=urllib.parse.urlparse(url).hostname or ''
    if host not in ('franzskincareusa.com','www.franzskincareusa.com','cdn.shopify.com'): raise ValueError('Unapproved host '+host)
    with urllib.request.urlopen(urllib.request.Request(url,headers=headers),timeout=30) as r:
        data=r.read(20_000_001)
        if len(data)>20_000_000: raise ValueError('Asset exceeds size limit')
        return data,r.headers.get_content_type()
def download(name,url):
    data,mime=get(url);ext={'image/jpeg':'.jpg','image/png':'.png','image/webp':'.webp','image/gif':'.gif'}.get(mime)
    if not ext: raise ValueError('Not a supported image: '+mime)
    path=OUT/(name+ext);path.write_bytes(data); print('Saved',path.relative_to(ROOT));return path
primary={}
for item in manifest['direct_urls']:
    try:
        path=download(item['name'],item['url'])
        if item['name']=='toner': primary['toner']=path
    except Exception as e: print('Skipped',item['name'],str(e))
for item in manifest['products']:
    key=item['image']
    try:
        data,_=get(item['shopify_json']);obj=json.loads(data)
        images=[i for i in obj.get('images',[]) if isinstance(i,str)]
        for i,url in enumerate(images[:max(0,a.max_images)]):
            try:
                path=download(key+'-'+str(i+1),url)
                if i==0 and key not in primary: primary[key]=path
            except Exception as e: print('Skipped image',url,str(e))
    except Exception as e: print('Skipped product',key,str(e))
if a.apply:
    for file in ROOT.rglob('*.html'):
        txt=file.read_text()
        for key,path in primary.items():
            # Preserve relative paths and update alt text to match an official photograph.
            pattern=r'(<img\b[^>]*?src="(?:\.\./)?assets/)'+re.escape(key)+r'\.svg("[^>]*>)'
            txt=re.sub(pattern,lambda m:(m.group(1)+'official/'+path.name+m.group(2)).replace('Illustrative mock packaging for ', 'Product photo for '),txt)
        file.write_text(txt)
    print('Updated available product photo references; review image selections and remove placeholder notices only after approval.')
else: print('Downloads are staged in assets/official. Use --apply after reviewing them.')
