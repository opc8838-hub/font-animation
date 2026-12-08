from pathlib import Path
import json,re,sys
from fontTools.ttLib import TTFont,woff2
from fontTools import subset
SITE=Path(__file__).resolve().parents[1]/'site'
compress=woff2.brotli.compress
def fast(data,**opts):
    opts['quality']=6; return compress(data,**opts)
woff2.brotli.compress=fast

def ranges(values):
    pairs=[]
    for n in sorted(values):
        if pairs and n==pairs[-1][1]+1: pairs[-1][1]=n
        else: pairs.append([n,n])
    return ','.join(f'U+{a:X}' if a==b else f'U+{a:X}-{b:X}' for a,b in pairs)

def validate(mapping):
    for source,entry in mapping.items():
        original=TTFont(SITE/source); full=TTFont(SITE/entry['full']); cmap=original.getBestCmap(); packed=full.getBestCmap()
        assert cmap==packed and original['hmtx'].metrics==full['hmtx'].metrics,source
        if entry.get('preview'):
            sub=TTFont(SITE/entry['preview']); sc=sub.getBestCmap();assert set(sc)<=set(cmap),source
            for cp,glyph in sc.items():assert sub['hmtx'].metrics[glyph]==original['hmtx'].metrics[cmap[cp]],(source,cp)
    print('PASS font coverage and horizontal metrics:',len(mapping))

def main():
    mapfile=SITE/'assets/fonts/editor-font-map.json'; mapping=json.loads(mapfile.read_text(encoding='utf8')); outdir=SITE/'assets/fonts/woff2'; outdir.mkdir(exist_ok=True)
    if '--validate-only' in sys.argv:validate(mapping);return
    chars=set(range(0x20,0x300))
    for file in [*SITE.glob('*.html'),*SITE.glob('*.js')]:
        chars.update(map(ord,file.read_text(encoding='utf8',errors='replace')))
    sources=set(re.findall(r'url\(["\']?([^"\')]+\.(?:ttf|otf))["\']?\)',(SITE/'shared-fonts.css').read_text(encoding='utf8'),re.I))
    for src in sorted(sources):
        if src in mapping and mapping[src]['full'].endswith('.woff2'): continue
        path=SITE/src; font=TTFont(path,recalcTimestamp=False); cmap=font.getBestCmap(); full=outdir/(path.stem+'.woff2'); font.flavor='woff2'; font.save(full)
        assert TTFont(full).getBestCmap()==cmap
        used=chars & set(cmap)
        if len(cmap)>2500 and used and used!=set(cmap):
            preview=outdir/(path.stem+'-ui.woff2'); obj=TTFont(path,recalcTimestamp=False); sub=subset.Subsetter(); sub.populate(unicodes=used); sub.subset(obj); obj.flavor='woff2'; obj.save(preview); actual=set(TTFont(preview).getBestCmap()); assert used<=actual
            mapping[src]={'preview':preview.relative_to(SITE).as_posix(),'full':full.relative_to(SITE).as_posix(),'previewRange':ranges(actual),'fullRange':ranges(set(cmap)-actual)}
        else:
            mapping[src]={'full':full.relative_to(SITE).as_posix(),'fullRange':ranges(cmap)}
        mapfile.write_text(json.dumps(mapping,ensure_ascii=False)+'\n',encoding='utf8')
        print(src,path.stat().st_size,'->',full.stat().st_size,flush=True)
    validate(mapping)
if __name__=='__main__': main()
