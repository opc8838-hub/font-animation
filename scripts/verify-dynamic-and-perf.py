from pathlib import Path
import hashlib, json, shutil, subprocess, tempfile, threading, sys
import imageio_ffmpeg
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]; SITE=ROOT/'site'; REPORT=ROOT/'docs/verification'; NODE=shutil.which('node') or r'D:\node\node.exe'
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def digest(root):
    return {str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file() and p.suffix in ('.css','.html')}

def baseline(ref):
    rows=[]
    with tempfile.TemporaryDirectory(prefix='cellmotion-baseline-') as tmp:
        root=Path(tmp); build=root/'site'; shutil.copytree(SITE,build)
        changes=subprocess.check_output(['git','diff','--name-only',ref,'--','site'],cwd=ROOT,text=True).splitlines()
        for name in changes:
            if not name.startswith('site/'): continue
            output=build/name[5:]
            result=subprocess.run(['git','show',f'{ref}:{name}'],cwd=ROOT,capture_output=True)
            if result.returncode==0:
                output.parent.mkdir(parents=True,exist_ok=True);output.write_bytes(result.stdout)
        script=root/'prepare.mjs';script.write_bytes(subprocess.check_output(['git','show',f'{ref}:scripts/prepare-homepage.mjs'],cwd=ROOT));subprocess.run([NODE,str(script),str(build)],check=True)
        server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(build)));threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}/'
        with sync_playwright() as p:
            browser=p.chromium.launch(headless=True,args=['--autoplay-policy=no-user-gesture-required'])
            for device,w,h in [('desktop',1440,900),('mobile',390,844)]:
                for route in ['index.html','cellmotion-components.html','cellmotion-editors.html']:
                    context=browser.new_context(viewport={'width':w,'height':h},locale='zh-CN',is_mobile=device=='mobile',device_scale_factor=1,has_touch=device=='mobile');page=context.new_page();requests=[]
                    page.on('request',lambda r:requests.append(r.url));page.goto(base+route,wait_until='domcontentloaded');page.wait_for_timeout(2500)
                    row={'device':device,'page':route,'requests':len(requests),'dictionary':sum('site-locale-dictionary.json' in r for r in requests),'domMs':round(page.evaluate('performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd')),'transferBytes':page.evaluate('performance.getEntriesByType("resource").reduce((a,x)=>a+x.transferSize,0)')}
                    selector='#recent-grid' if route=='index.html' else '#catalog-grid';page.evaluate('(s)=>document.querySelector(s).scrollIntoView({block:"start",behavior:"instant"})',selector);page.wait_for_timeout(3200)
                    row['playing']=page.evaluate('(s)=>[...document.querySelectorAll(s+" video")].filter(v=>!v.paused&&v.readyState>=2).length',selector);rows.append(row);print('BASELINE',json.dumps(row),flush=True);context.close()
            browser.close()
        server.shutdown()
    return rows

def write_baseline(ref):
    rows=baseline(ref)
    report=REPORT/'perf-report.md';text=report.read_text(encoding='utf8')
    heading='\n## Reconstructed Git baseline ('+ref+')\n\n'
    text=text.split('\n## Reconstructed Git baseline (')[0]
    text=text.replace('Before browser timings were not measured before the changes; the table above is measured asset size, not a speed multiplier.','The browser baseline below was independently reconstructed from the specified Git ref and tested with the same local HTTP/Playwright protocol. Local timing is not a production CDN speed claim.')
    text+=heading+'| Device | Page | Requests | Resource transfer bytes | Dictionary | Playing | DCL ms |\n|---|---|---:|---:|---:|---:|---:|\n'
    for r in rows: text+=f'| {r["device"]} | {r["page"]} | {r["requests"]} | {r["transferBytes"]} | {r["dictionary"]} | {r["playing"]} | {r["domMs"]} |\n'
    report.write_text(text,encoding='utf8')

def main():
    REPORT.mkdir(parents=True,exist_ok=True)
    subprocess.run([NODE,'scripts/build-cellmotion-catalog.mjs'],cwd=ROOT,check=True)
    with tempfile.TemporaryDirectory(prefix='cellmotion-verify-') as tmp:
        build=Path(tmp)/'site'; shutil.copytree(SITE,build)
        command=[NODE,'scripts/prepare-homepage.mjs',str(build)]
        subprocess.run(command,cwd=ROOT,check=True); first=digest(build); subprocess.run(command,cwd=ROOT,check=True); second=digest(build)
        assert first==second, 'Non-idempotent build: '+str([p for p in first if first[p]!=second[p]])
        server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(build)));threading.Thread(target=server.serve_forever,daemon=True).start(); base=f'http://127.0.0.1:{server.server_port}/'
        results=[]; failures=[]
        with sync_playwright() as p:
            browser=p.chromium.launch(headless=True,args=['--autoplay-policy=no-user-gesture-required'])
            for device,w,h in [('desktop',1440,900),('mobile',390,844)]:
                for route in ['index.html','cellmotion-components.html','cellmotion-editors.html','oddball.html','dither-ascii.html','video-compare.html','typecascade.html','paper-fonts.html']:
                    context=browser.new_context(viewport={'width':w,'height':h},locale='zh-CN',is_mobile=device=='mobile',device_scale_factor=1,has_touch=device=='mobile'); page=context.new_page()
                    errors=[];bad=[];requests=[]
                    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None);page.on('pageerror',lambda e:errors.append(str(e)));page.on('response',lambda r:bad.append(f'{r.status} {r.url}') if r.status>=400 else None);page.on('request',lambda r:requests.append(r.url))
                    result={'device':device,'page':route}
                    try:
                        page.goto(base+route+'?nosw=1',wait_until='domcontentloaded',timeout=45000);page.wait_for_timeout(2500)
                        result['requests']=len(requests);result['dictionary']=sum('site-locale-dictionary.json' in r for r in requests)
                        result['domMs']=round(page.evaluate('performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd'))
                        result['transferBytes']=page.evaluate('performance.getEntriesByType("resource").reduce((a,x)=>a+x.transferSize,0)')
                        if route in ['index.html','cellmotion-components.html','cellmotion-editors.html']:
                            assert not any('cellmotion-catalog.json' in r or 'home-media.json' in r for r in requests),'Build must inline catalog and media'
                            if route=='cellmotion-components.html': result['initialPlaying']=page.locator('.catalog-preview video').evaluate_all('(vs)=>vs.filter(v=>!v.paused&&v.readyState>=2).length')
                            if route=='index.html': page.screenshot(path=str(REPORT/f'{device}-home-hero.png'))
                            selector='#recent-grid' if route=='index.html' else '#catalog-grid'; page.locator(selector).wait_for();page.evaluate('(s)=>document.querySelector(s).scrollIntoView({block:"start",behavior:"instant"})',selector);page.wait_for_timeout(3200)
                            result['playing']=page.evaluate('(s)=>[...document.querySelectorAll(s+" video")].filter(v=>!v.paused&&v.readyState>=2).length',selector)
                            page.screenshot(path=str(REPORT/f'{device}-{route[:-5]}.png'))
                            if device=='desktop' and route=='cellmotion-components.html' and result.get('initialPlaying',0)<6: failures.append(f'{device} library initial playback {result.get("initialPlaying",0)}<6')
                            if device=='desktop' and route!='cellmotion-editors.html' and result['playing']<6: failures.append(f'{device} {route}: playback {result["playing"]}<6')
                            if route=='index.html':
                                button=page.locator('.site-language-toggle');sample=page.locator('.recent-section h2');before=sample.inner_text();button.click();page.wait_for_function("document.querySelector('.recent-section h2').innerText !== "+json.dumps(before));result['english']=page.locator('html').get_attribute('lang')=='en' and sum('site-locale-dictionary.json' in r for r in requests)==1;button.click();page.wait_for_timeout(800);result['chineseRestored']=page.locator('html').get_attribute('lang')=='zh-CN' and sample.inner_text()==before
                                if not(result['english'] and result['chineseRestored']):failures.append(f'{device} language switch')
                        if result['dictionary']!=0:failures.append(f'{device} {route}: dictionary requested')
                    except Exception as error: errors.append(str(error))
                    result['errors']=errors;result['bad']=bad
                    if errors or bad: failures.append(f'{device} {route}: {errors} {bad}')
                    results.append(result); print(json.dumps(result,ensure_ascii=False),flush=True);context.close()
            # A warm controlled visit caches HTML and static assets; verify the next visit offline.
            context=browser.new_context(viewport={'width':1440,'height':900},locale='zh-CN');page=context.new_page();url=base+'cellmotion-components.html'
            try:
                page.goto(url,wait_until='domcontentloaded');page.wait_for_function('navigator.serviceWorker.controller !== null',timeout=15000);page.reload(wait_until='domcontentloaded');page.wait_for_timeout(2500)
                context.set_offline(True);page.reload(wait_until='domcontentloaded');page.wait_for_selector('.catalog-card');page.wait_for_timeout(1000)
                assert page.locator('.catalog-card').count()>0
                page.wait_for_function("[...document.querySelectorAll('.catalog-preview video')].some(v=>!v.paused&&v.readyState>=2)",timeout=10000)
                sw='PASS: controlled offline component library reload'
            except Exception as error:
                sw='FAIL: '+str(error);failures.append(sw)
            finally: context.close()
            regressions=[]
            context=browser.new_context(viewport={'width':1440,'height':900},locale='zh-CN');page=context.new_page()
            try:
                page.goto(base+'index.html?nosw=1',wait_until='domcontentloaded');page.locator('#motion-ribbon').wait_for();page.evaluate("document.querySelector('#motion-ribbon').scrollIntoView({block:'center',behavior:'instant'})");page.wait_for_timeout(2500)
                count=page.locator('.ribbon-card video').evaluate_all('(vs)=>vs.filter(v=>!v.paused&&v.readyState>=2).length');assert count>=4,count
                retained=page.locator('.ribbon-card video[src]').count();page.evaluate("window.scrollTo({top:0,behavior:'instant'})");page.wait_for_timeout(600);assert page.locator('.ribbon-card video[src]').count()==retained
                regressions.append(f'PASS desktop ribbon: {count} playing videos; buffered sources retained offscreen')
            except Exception as error: failures.append(f'Ribbon: {error}')
            finally:context.close()
            for mode,limit in [('reduced',0),('saveData',4)]:
                context=browser.new_context(viewport={'width':1440,'height':900},locale='zh-CN',reduced_motion='reduce' if mode=='reduced' else 'no-preference')
                if mode=='saveData':context.add_init_script("Object.defineProperty(navigator.connection,'saveData',{value:true})")
                page=context.new_page()
                try:
                    page.goto(base+'cellmotion-components.html?nosw=1',wait_until='domcontentloaded');page.evaluate("document.querySelector('#catalog-grid').scrollIntoView({block:'start',behavior:'instant'})");page.wait_for_timeout(2200)
                    count=page.locator('.catalog-preview video').evaluate_all('(vs)=>vs.filter(v=>!v.paused).length');assert count==limit,(mode,count)
                    if mode=='saveData':
                        page.evaluate("Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))");assert page.locator('.catalog-preview video').evaluate_all('(vs)=>vs.filter(v=>!v.paused).length')==0
                        page.evaluate("Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))");page.wait_for_timeout(700);assert page.locator('.catalog-preview video').evaluate_all('(vs)=>vs.filter(v=>!v.paused).length')==4
                    regressions.append(f'PASS {mode}: {count} automatic videos; visibility resume in saveData mode')
                except Exception as error:failures.append(f'{mode} {error}')
                finally:context.close()

            # Recheck the legacy pages affected by deduplication (including numeric GIF lookup).
            for route in ('construct.html','crash.html'):
                context=browser.new_context(viewport={'width':1440,'height':900},locale='zh-CN');page=context.new_page();issues=[]
                page.on('pageerror',lambda error:issues.append(str(error)));page.on('response',lambda r:issues.append(f'{r.status} {r.url}') if r.status>=400 else None)
                try:
                    page.goto(base+route,wait_until='domcontentloaded',timeout=45000);page.wait_for_selector('canvas:visible',timeout=45000);page.wait_for_timeout(1200)
                    assert not issues,issues
                    regressions.append(f'PASS {route}: live canvas, no HTTP/page errors')
                except Exception as error: failures.append(f'{route} {error}');regressions.append(f'FAIL {route}: {error}')
                finally: context.close()
            # Execute representative real exports, keeping downloaded files in the temporary build.
            context=browser.new_context(viewport={'width':1440,'height':900},locale='zh-CN',accept_downloads=True);page=context.new_page()
            try:
                page.goto(base+'oddball.html?nosw=1',wait_until='domcontentloaded');page.wait_for_timeout(1000);page.locator('#exportShortcut').click();page.locator('#exportScale').select_option('0.5');page.locator('#exportFps').select_option('15')
                for kind in ('png','gif','mp4'):
                    with page.expect_download(timeout=120000) as info: page.locator('#'+kind).click()
                    download=info.value;path=Path(tmp)/('oddball.'+kind);download.save_as(path)
                    assert path.stat().st_size>1000
                    if kind=='png':assert path.read_bytes().startswith(b'\x89PNG')
                    elif kind=='gif':assert path.read_bytes().startswith(b'GIF')
                    else:assert path.read_bytes()[4:8]==b'ftyp'
                    regressions.append(f'PASS Oddball {kind.upper()} export: {path.stat().st_size} bytes')
                page.goto(base+'paper-type.html?nosw=1',wait_until='domcontentloaded');page.wait_for_timeout(1500);page.locator('#exportShortcut').click()
                with page.expect_download(timeout=90000) as info: page.locator('#exportPng').click()
                path=Path(tmp)/'paper-type.png';info.value.save_as(path);assert path.read_bytes().startswith(b'\x89PNG');regressions.append(f'PASS paper-type original texture PNG export: {path.stat().st_size} bytes')
            except Exception as error:failures.append(f'Export regression: {error}');regressions.append(f'FAIL export: {error}')
            finally:context.close()
            # Exercise the packed, integrity-checked WASM using a synthetic, local MPEG-4 video.
            context=browser.new_context(viewport={'width':1440,'height':900},locale='zh-CN');page=context.new_page()
            try:
                fixture=build/'verify-conversion-fixture.mp4';subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','lavfi','-i','testsrc=size=160x90:rate=12','-t','1','-c:v','mpeg4',str(fixture)],check=True)
                page.goto(base+'video-compare.html?nosw=1',wait_until='domcontentloaded')
                size=page.evaluate("""async()=>{const {convertVideo}=await import('./video-compare-transcode.js?v=20261208-perf1');const result=await convertVideo('./verify-conversion-fixture.mp4',{duration:1},()=>{});const blob=await(await fetch(result)).blob();const video=document.createElement('video');video.src=URL.createObjectURL(blob);await new Promise((resolve,reject)=>{video.onloadedmetadata=resolve;video.onerror=reject});if(video.videoWidth!==160)throw Error('Unexpected converted dimensions');return blob.size;}""")
                assert size>1000;regressions.append(f'PASS packed WASM MPEG-4 to H.264: {size} bytes, native video decodes')
            except Exception as error:failures.append(f'WASM regression: {error}');regressions.append(f'FAIL WASM: {error}')
            finally:context.close()
            browser.close()
        server.shutdown()
    report=['# CellMotion performance verification','', '## Asset measurements (bytes)','', '| Metric | Before | After |','|---|---:|---:|','| Ready previews | 47/65 | 65/65 |',f'| Card MP4 bytes | 88,684,700 | {sum((SITE/e["video"].split("?")[0]).stat().st_size for e in json.loads((SITE/"cellmotion-catalog.json").read_text(encoding="utf8"))["effects"] if e["status"]=="ready"):,} |','| Non-SVG covers | 10,529,140 | 584,790 |','| Paper PNGs / WebP | 13,481,215 | 709,088 |','| Hero desktop | 3,122,158 | 1,041,111 |','| Hero mobile | 1,671,747 | 515,134 |','| WASM | 32,232,419 | 10,227,354 (gzip) |','','Before browser timings were not measured before the changes; the table above is measured asset size, not a speed multiplier.','', '## Browser observations (initial navigation)','', '| Device | Page | Requests | Transfer bytes | Dictionary | Playing | DCL ms | Errors | HTTP errors |','|---|---|---:|---:|---:|---:|---:|---:|---:|']
    for r in results: report.append(f'| {r["device"]} | {r["page"]} | {r.get("requests","-")} | {r.get("transferBytes","-")} | {r.get("dictionary","-")} | {r.get("playing","-")} | {r.get("domMs","-")} | {len(r["errors"])} | {len(r["bad"])} |')
    report+=['','Initial component library playback: '+', '.join(f'{r["device"]}: {r.get("initialPlaying","-")}' for r in results if r['page']=='cellmotion-components.html'),'','## Service Worker','',sw,'','## Compatibility and export checks','']+['- '+r for r in regressions]+['','## Failures','']+([f'- {v}' for v in failures] or ['None'])
    previous=(REPORT/'perf-report.md'); old=previous.read_text(encoding='utf8') if previous.exists() else ''; combined='\n'.join(report)+'\n'; marker='\n## Reconstructed Git baseline (';
    if marker in old:
        combined=combined.replace('Before browser timings were not measured before the changes; the table above is measured asset size, not a speed multiplier.','The independent reconstructed Git baseline is below. Local timing is not a production CDN speed claim.')+marker+old.split(marker,1)[1]
    previous.write_text(combined,encoding='utf8')
    if failures: raise SystemExit('\n'.join(failures))
if __name__=='__main__':
    if len(sys.argv)==3 and sys.argv[1]=='--baseline-only': write_baseline(sys.argv[2])
    else: main()
