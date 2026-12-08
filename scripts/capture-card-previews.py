from pathlib import Path
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import sys, tempfile, subprocess, time, json, base64
import imageio_ffmpeg
SITE=Path(__file__).resolve().parents[1]/'site'
SLUGS='oddball dither-ascii video-compare creatorstudio focuswheel gradienttype glyphrelay wordgather focusportal rapidsequence colorcanvas terminalbrand phrasebuild searchtyping textswell construct crash snap'.split()
FF=imageio_ffmpeg.get_ffmpeg_exe()
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def motion_score(path):
    raw=subprocess.check_output([FF,'-loglevel','error','-i',str(path),'-vf','fps=2,scale=160:90','-f','rawvideo','-pix_fmt','rgb24','-'])
    size=160*90*3; frames=[Image.frombytes('RGB',(160,90),raw[i:i+size]) for i in range(0,len(raw),size) if len(raw[i:i+size])==size]
    score=max(sum(ImageStat.Stat(ImageChops.difference(a,b)).mean)/3 for a in frames for b in frames)
    assert score>.7,f'{path.name}: encoded video is static ({score:.3f})'
    return score

def capture(browser, base, slug, route):
    page=browser.new_page(viewport={'width':1440,'height':900},locale='zh-CN',device_scale_factor=1)
    try:
        page.goto(base+route,wait_until='domcontentloaded',timeout=45000)
        page.wait_for_timeout(1800)
        if slug=='video-compare':
            for i, demo in enumerate(('hand-catch/previews/hand-catch-card.mp4','prism-road/previews/prism-road-card.mp4')):
                page.locator('input[data-video-file]').nth(i).set_input_files(str(SITE/demo))
                page.wait_for_timeout(1800)
        candidates=page.locator('canvas:visible')
        if not candidates.count(): page.wait_for_selector('canvas:visible',timeout=18000)
        canvas=max(candidates.all(),key=lambda el:(lambda b:b['width']*b['height'] if b else 0)(el.bounding_box()))
        box=canvas.bounding_box(); assert box and box['width']>100 and box['height']>100,box
        if slug=='video-compare':
            page.wait_for_function("window.VideoCompare && VideoCompare.getScheme().rows.every(r=>r.media)",timeout=20000)
        for selector in ['#replay','#replayButton','#restartPreview','#replayBtn','#playButton','#playBtn','#playPause','#playToggle']:
            btn=page.locator(selector).first
            if btn.is_visible():
                btn.click(timeout=2000); break
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp); frames=[]; start=time.monotonic()
            for i in range(60):
                if slug in ('construct','crash','oddball','dither-ascii','video-compare'):
                    data=canvas.evaluate("c=>c.toDataURL('image/jpeg',0.9).split(',')[1]")
                    (root/f'{i:03}.jpg').write_bytes(base64.b64decode(data))
                else:
                    page.screenshot(path=str(root/f'{i:03}.jpg'),type='jpeg',quality=85,clip=box,timeout=10000)
                if i in (0,15,30,45,59):
                    with Image.open(root/f'{i:03}.jpg') as im: frames.append(im.convert('RGB').resize((160,90)))
                delay=start+(i+1)/12-time.monotonic()
                if delay>0: time.sleep(delay)
            diffs=[sum(ImageStat.Stat(ImageChops.difference(a,b)).mean)/3 for a in frames for b in frames]
            assert max(diffs)>.7, f'static capture: {max(diffs):.3f}'
            out=SITE/'assets/previews'/f'{slug}-card.mp4'; temp=root/'card.mp4'
            for crf in (29,32,35):
                subprocess.run([FF,'-hide_banner','-loglevel','error','-y','-framerate','12','-i',str(root/'%03d.jpg'),'-vf','scale=min(480\\,iw):-2:out_range=tv,fps=24,format=yuv420p','-an','-c:v','libx264','-pix_fmt','yuv420p','-color_range','tv','-profile:v','main','-preset','slow','-crf',str(crf),'-movflags','+faststart',str(temp)],check=True)
                if temp.stat().st_size<=320_000:break
            assert temp.stat().st_size<=350_000,f'Capture exceeds preview budget: {slug}'
            score=motion_score(temp); out.write_bytes(temp.read_bytes()); print(slug, 'motion',round(score,2),'bytes',out.stat().st_size,flush=True)
    finally: page.close()

def main():
    if '--validate-only' in sys.argv:
        for slug in SLUGS:
            path=SITE/'assets/previews'/f'{slug}-card.mp4'; print(slug,round(motion_score(path),2),path.stat().st_size)
        return
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(SITE))); Thread(target=server.serve_forever,daemon=True).start()
    routes={e['id']:e['href'] for e in json.loads((SITE/'cellmotion-catalog.json').read_text(encoding='utf8'))['effects']}
    errors=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,args=['--autoplay-policy=no-user-gesture-required'])
        for slug in sys.argv[1:] or SLUGS:
            try: capture(browser,f'http://127.0.0.1:{server.server_port}/',slug,routes[slug])
            except Exception as e: errors.append(slug); print(slug,'FAILED',str(e),flush=True)
        browser.close()
    server.shutdown()
    if errors: raise SystemExit('Failed: '+', '.join(errors))
if __name__=='__main__': main()
