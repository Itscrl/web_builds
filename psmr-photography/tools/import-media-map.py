"""Read the Excel URL tracker without changing it; validate and export build CSV."""
from pathlib import Path
import csv, io, json, zipfile, xml.etree.ElementTree as ET
from datetime import datetime, timezone

folder=Path(__file__).resolve().parents[1]
source=folder/'media-url-map.xlsx'
target=folder/'media-url-map.csv'
ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
expected=[a['file'] for a in json.loads((folder/'reference/selected-images.json').read_text(encoding='utf-8'))]
with zipfile.ZipFile(source) as book:
    strings=[]
    if 'xl/sharedStrings.xml' in book.namelist():
        strings=[''.join(e.itertext()) for e in ET.fromstring(book.read('xl/sharedStrings.xml')).findall('s:si',ns)]
    rows=[]
    for row in ET.fromstring(book.read('xl/worksheets/sheet1.xml')).findall('.//s:sheetData/s:row',ns):
        cells={}
        for cell in row.findall('s:c',ns):
            v=cell.find('s:v',ns);inline=cell.find('s:is',ns)
            text=v.text if v is not None else ''.join(inline.itertext()) if inline is not None else ''
            if cell.get('t')=='s':text=strings[int(text)]
            cells[''.join(c for c in cell.get('r','') if c.isalpha())]=text.strip()
        values=[cells.get('A',''),cells.get('B','')]
        if any(values):rows.append(values)
assert rows[0]==['filename','public_url'],'Unexpected workbook header'
mapping=dict(rows[1:])
assert len(rows)==13 and len(mapping)==12 and set(mapping)==set(expected),'Workbook must contain all 12 expected filenames exactly once'
assert all(mapping.values()),'Missing public URLs'
backup=folder/'qa/media-url-map.before-xlsx-import.csv'
if target.exists() and not backup.exists():backup.write_bytes(target.read_bytes())
with target.open('w',newline='',encoding='utf-8') as f:
    writer=csv.writer(f);writer.writerow(rows[0]);writer.writerows((name,mapping[name]) for name in expected)
(folder/'qa/media-import.json').write_text(json.dumps({'source':source.name,'destination':target.name,'imageCount':12,'sourceWorkbookModified':False,'importedAtUTC':datetime.now(timezone.utc).isoformat()},indent=2),encoding='utf-8')
print('Imported 12 public URLs. Original workbook preserved.')
