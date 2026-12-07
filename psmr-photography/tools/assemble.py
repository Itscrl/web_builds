from pathlib import Path
import json,base64
ROOT=Path(__file__).resolve().parents[1]
data=json.loads((ROOT/'reference/selected-images.json').read_text())
labels={'wedding':'Weddings','birthday':'Birthdays & debuts','event':'Private & corporate events','business':'Product & business'}
gallery=''.join(f'<figure class="photo" data-category="{a["category"]}" data-reveal><button data-photo="{a["number"]}" aria-haspopup="dialog"><span class="photo-frame"><img src="images/{a["file"]}" width="{a["width"]}" height="{a["height"]}" alt="" loading="lazy"></span><span class="photo-caption">{labels[a["category"]]} <span>{a["number"]:02d} <b aria-hidden="true">↗</b></span></span></button></figure>' for a in data)
body=(ROOT/'source.html').read_text(encoding='utf-8').replace('__GALLERY__',gallery)
(ROOT/'body.html').write_text(body,encoding='utf-8')
head='''<script>if(new URLSearchParams(location.search).get('motion')==='on')document.documentElement.dataset.psmrMotion='full';</script>'''
(ROOT/'head.html').write_text(head,encoding='utf-8')
(ROOT/'index.html').write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#283d32"><title>PSMR Photography — Your story, as it felt.</title><meta name="description" content="Natural, meaningful photography for weddings, birthdays, events and businesses. Explore PSMR Photography and inquire about your next occasion.">'+head+'<link rel="stylesheet" href="styles.css"></head><body>'+body+'<script src="app.js"></script></body></html>',encoding='utf-8')
(ROOT/'IMAGE_INDEX.html').write_text('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PSMR upload images</title><style>body{font:16px Arial;background:#f4f0e8;padding:25px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px}figure{margin:0;background:white;padding:14px}img{width:100%;height:220px;object-fit:contain}figcaption{padding:12px 0}</style><h1>12 images to upload</h1><p>Match the exact filename in media-url-map.csv to the uploaded public URL.</p><main>'+''.join(f'<figure><img src="images/{a["file"]}" alt="{labels[a["category"]]}"><figcaption>{a["file"]}</figcaption></figure>' for a in data)+'</main></html>',encoding='utf-8')
print('Assembled one page and image index.')
