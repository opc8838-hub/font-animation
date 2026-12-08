from pathlib import Path
from PIL import Image
import hashlib,json
SITE=Path(__file__).resolve().parents[1]/'site'

def main():
    catalog=json.loads((SITE/'cellmotion-catalog.json').read_text(encoding='utf8')); posters={}; old=new=0
    for e in catalog['effects']:
        url=e.get('poster'); source=url.split('?')[0] if url else ''
        if not source or source.lower().endswith('.svg'): continue
        path=SITE/source; data=path.read_bytes(); old+=len(data)
        dest=f'assets/cellmotion/thumbnails/{e["id"]}-{hashlib.sha256(data).hexdigest()[:10]}-480.webp'; out=SITE/dest; out.parent.mkdir(parents=True,exist_ok=True)
        with Image.open(path) as im:
            im=im.convert('RGBA' if 'A' in im.getbands() else 'RGB'); im=im.resize((480,round(im.height*480/im.width)),Image.Resampling.LANCZOS)
            for q in (80,75,65,55):
                im.save(out,quality=q,method=6)
                if out.stat().st_size<=40_000: break
        assert out.stat().st_size<=80_000,out
        posters[url]=posters[source]=dest; new+=out.stat().st_size
    (SITE/'assets/cellmotion/home-media.json').write_text(json.dumps({'posters':posters},indent=2)+'\n',encoding='utf8')
    print('Posters:',len(set(posters.values())),old,'->',new)
    for path in (SITE/'assets/backgrounds/paper-series').glob('Paper-*.png'):
        if path.stem not in ('Paper-1','Paper-2','Paper-3'): continue
        with Image.open(path) as im:
            im=im.convert('RGB').resize((1200,round(im.height*1200/im.width)),Image.Resampling.LANCZOS); out=path.with_suffix('.webp')
            for q in (82,78,72,65,55,48,40,32):
                im.save(out,quality=q,method=6)
                if out.stat().st_size<=250_000: break
            assert out.stat().st_size<=250_000,out
            print(path.name,path.stat().st_size,'->',out.stat().st_size)
if __name__=='__main__': main()
