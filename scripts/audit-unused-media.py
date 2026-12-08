from pathlib import Path
import hashlib,subprocess,shutil,tempfile,json
from collections import defaultdict
ROOT=Path(__file__).resolve().parents[1];SITE=ROOT/'site'
NAMES=['hero-11s.mp4','continuation-card.mp4','dotresolve-card.mp4','glyphreveal-card.mp4','mistlift-card.mp4','sproutshift-card.mp4','typecascade-card.mp4','letterpulse-1620x1080.mp4','curvedgallery-portraits-demo.mp4','NotoSansSC-vf.ttf']
# Exact names, including tests/docs, must be unreferenced. Dynamic video aliases in catalog/gallery were also reviewed.
def main():
    backup=Path(tempfile.gettempdir())/'cellmotion-perf-20261208-backup';backup.mkdir(exist_ok=True)
    for name in NAMES:
        result=subprocess.run(['git','grep','-Il','-F',name,'--',':!docs/tasks/**',':!scripts/audit-unused-media.py'],cwd=ROOT,capture_output=True,text=True)
        if result.returncode not in (0,1): raise RuntimeError(result.stderr)
        if result.stdout: print('KEEP',name,result.stdout.strip());continue
        for p in SITE.rglob(name):
            dest=backup/p.relative_to(SITE);dest.parent.mkdir(parents=True,exist_ok=True);shutil.move(str(p),str(dest));print('MOVED',p.relative_to(SITE))
    pairs={
        'construct/resources/gifs/0.gif':'crash_resources/images/1.gif',
        'construct/resources/gifs/1.gif':'images/6flowers.gif',
        'construct/resources/gifs/2.gif':'images/1cruise.gif',
        'construct/resources/gifs/4.gif':'images/4moon.gif',
        'construct/resources/gifs/7.gif':'images/13waves.gif',
        'crash_resources/images/3.gif':'images/1cruise.gif',
    }
    for old,new in pairs.items():
        source=SITE/old; duplicate=SITE/new
        if not source.exists(): continue
        assert hashlib.md5(source.read_bytes()).digest()==hashlib.md5(duplicate.read_bytes()).digest(),old
        # These exact references and the construct numeric preload loop were audited.
        for relative in ('construct/sketch.js','sketch_crash.js','crash.html'):
            p=SITE/relative; text=p.read_text(encoding='utf8'); changed=text.replace(old,new)
            if relative=='construct/sketch.js':
                changed=changed.replace('i === 7 ? "images/13waves.gif" : "construct/resources/gifs/" + i + ".gif"','({0:"crash_resources/images/1.gif",1:"images/6flowers.gif",2:"images/1cruise.gif",4:"images/4moon.gif",7:"images/13waves.gif"})[i] || "construct/resources/gifs/" + i + ".gif"')
                changed=changed.replace('loadImage("construct/resources/gifs/" + i + ".gif")','loadImage(({0:"crash_resources/images/1.gif",1:"images/6flowers.gif",2:"images/1cruise.gif",4:"images/4moon.gif",7:"images/13waves.gif"})[i] || "construct/resources/gifs/" + i + ".gif")')
            if changed!=text:p.write_text(changed,encoding='utf8')
        dest=backup/old;dest.parent.mkdir(parents=True,exist_ok=True);shutil.move(str(source),str(dest));print('MOVED duplicate',old,'->',new)
    media=json.loads((SITE/'assets/cellmotion/home-media.json').read_text(encoding='utf8'))
    current=set(media['posters'].values())
    for p in (SITE/'assets/cellmotion/thumbnails').glob('*.webp'):
        rel=p.relative_to(SITE).as_posix()
        if rel in current:continue
        check=subprocess.run(['git','grep','-Il','-F',p.name,'--',':!docs/tasks/**'],cwd=ROOT,capture_output=True,text=True)
        if check.returncode==1:
            dest=backup/rel;dest.parent.mkdir(parents=True,exist_ok=True);shutil.move(str(p),str(dest));print('MOVED obsolete thumbnail',rel)
    groups=defaultdict(list)
    for p in SITE.rglob('*.gif'):groups[hashlib.md5(p.read_bytes()).hexdigest()].append(p.relative_to(SITE).as_posix())
    duplicates=[v for v in groups.values() if len(v)>1]
    print('Remaining GIF duplicates:',duplicates)
if __name__=='__main__':main()
