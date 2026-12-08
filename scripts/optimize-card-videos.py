from pathlib import Path
import json, subprocess, tempfile, re, os, shutil, sys
import imageio_ffmpeg
SITE=Path(__file__).resolve().parents[1]/'site'
FF=imageio_ffmpeg.get_ffmpeg_exe()
PROBE=os.environ.get('CM_FFPROBE') or shutil.which('ffprobe') or 'E:/\u89c6\u9891\u62c6\u89e3/tools/ffprobe.exe'

def valid(path,width=480,hard=350000):
    if not Path(PROBE).is_file() and not shutil.which(PROBE):return False
    streams=json.loads(subprocess.check_output([PROBE,'-v','error','-show_streams','-of','json',str(path)]))['streams']
    v=streams[0];data=path.read_bytes()
    return len(streams)==1 and v['codec_name']=='h264' and v['profile']=='Main' and v['pix_fmt']=='yuv420p' and v['r_frame_rate']=='24/1' and v['width']<=width and v['width']%2==0 and v['height']%2==0 and 0<=data.find(b'moov')<data.find(b'mdat') and len(data)<=hard


def optimize(path, width=480, target=220_000, hard=350_000):
    before=path.stat().st_size
    if valid(path,width,hard): print(path.relative_to(SITE),before,"already compliant",flush=True);return
    with tempfile.TemporaryDirectory() as tmp:
        out=Path(tmp)/'video.mp4'
        def encode(crf,more=()):
            subprocess.run([FF,'-hide_banner','-loglevel','error','-y','-i',str(path),'-vf',f'scale=min({width}\\,iw):-2:out_range=tv,fps=24,format=yuv420p','-an','-c:v','libx264','-pix_fmt','yuv420p','-color_range','tv','-profile:v','main','-preset','slow','-crf',str(crf),*more,'-movflags','+faststart',str(out)],check=True)
        for crf in (29,32,35):
            encode(crf)
            if out.stat().st_size<=target: break
        if out.stat().st_size>hard:
            probe=subprocess.run([FF,'-hide_banner','-i',str(path)],capture_output=True,text=True).stderr
            h,m,s=map(float,re.search(r'Duration: (\d+):(\d+):([\d.]+)',probe).groups()); duration=h*3600+m*60+s
            rate=max(12,int(target*7.4/duration/1000)); encode(35,['-maxrate',f'{rate}k','-bufsize',f'{rate*2}k'])
        if out.stat().st_size>hard: raise RuntimeError(f'{path}: size {out.stat().st_size} exceeds {hard}')
        path.write_bytes(out.read_bytes())
    print(path.relative_to(SITE),before,'->',path.stat().st_size,flush=True)

def main():
    catalog=json.loads((SITE/'cellmotion-catalog.json').read_text(encoding='utf8'))
    ready=[e for e in catalog['effects'] if e['status']=='ready']; assert all(e.get('video') for e in ready), 'Capture missing ready previews before optimizing'
    paths={SITE/e['video'].split('?')[0] for e in ready}
    if '--validate-only' in sys.argv:
        for path in sorted(paths):assert valid(path,480,550000),path
        print('PASS',len(paths),'H264 Main / yuv420p / 24fps / faststart / dimensions / size');return
    for path in sorted(paths): optimize(path)
    for name,width,target in [('hero-web.mp4',1280,1_050_000),('hero-mobile.mp4',720,550_000)]:
        optimize(SITE/'assets/cellmotion'/name,width,target,target+50_000)
    for path in (SITE/'assets/cellmotion/cases').glob('*.mp4'):
        with tempfile.TemporaryDirectory() as tmp:
            out=Path(tmp)/'case.mp4'; subprocess.run([FF,'-loglevel','error','-y','-i',str(path),'-c','copy','-movflags','+faststart',str(out)],check=True); path.write_bytes(out.read_bytes())
if __name__=='__main__': main()
