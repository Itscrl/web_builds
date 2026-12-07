"""Check each CDN response and compare decoded pixels against the intended photo."""
from pathlib import Path
import csv,io,json,urllib.request,hashlib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops
folder=Path(__file__).resolve().parents[1]
rows=list(csv.DictReader((folder/'media-url-map.csv').open(encoding='utf-8')))
def check(row):
    name,url=row['filename'],row['public_url']
    try:
        with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30) as response:
            data=response.read();status=response.status;mime=response.headers.get('Content-Type','')
        remote=Image.open(io.BytesIO(data)).convert('RGB')
        local=Image.open(folder/'images'/name).convert('RGB')
        identical=remote.size==local.size and ImageChops.difference(remote,local).getbbox() is None
        return {'filename':name,'url':url,'status':status,'contentType':mime,'bytes':len(data),'dimensions':list(remote.size),'matchesLocalPixels':identical,'sha256':hashlib.sha256(data).hexdigest()}
    except Exception as e:return {'filename':name,'url':url,'error':str(e)}
with ThreadPoolExecutor(max_workers=6) as pool:results=list(pool.map(check,rows))
report={'checked':len(results),'accessible':sum(r.get('status')==200 for r in results),'matchingPhotos':sum(r.get('matchesLocalPixels',False) for r in results),'images':results}
(folder/'qa/public-media-check.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps({k:v for k,v in report.items() if k!='images'},indent=2))
for r in results:
    if not r.get('matchesLocalPixels'):print(r['filename'],r.get('error','Remote content differs from local file'))
if report['accessible']!=12 or report['matchingPhotos']!=12:raise SystemExit(1)
