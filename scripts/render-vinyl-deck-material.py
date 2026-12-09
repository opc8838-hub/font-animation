import json
import os
import sys
from pathlib import Path

args = sys.argv[sys.argv.index('--') + 1:]
source, manifest_path, destination, hdri = map(Path, args[:4])
finish = args[4]
full_scale = float(args[5]) if len(args) > 5 else 3.0
samples = int(args[6]) if len(args) > 6 else 96
manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
destination.mkdir(parents=True, exist_ok=True)
os.environ['DECK_WORK'] = str(destination)
sys.argv = [str(source), '--', finish, str(destination)]
scene = source.read_text(encoding='utf-8')
scene = scene[:scene.index('S.render.image_settings.file_format')]
scene = scene.replace("sc = 600 / (mxx - mnx); M = 104", "sc = 700 / (mxx - mnx); M = 110")
scene = scene.replace("bpy.data.images.load(os.path.join(ROOT, 'assets/cover.jpg'))", "bpy.data.images.new('unused_cover', 4, 4)")
scene = scene.replace("os.path.join(ROOT, 'r4', 'reclut.exr')", "os.path.join(OUT, 'reclut.exr')")
scene = scene.replace("'/Applications/Blender.app/Contents/Resources/5.3/datafiles/studiolights/world/studio.exr'", repr(hdri.as_posix()))
scene = scene.replace("cpf = bpy.context.preferences.addons['cycles'].preferences; cpf.compute_device_type = 'METAL'; cpf.get_devices()\nfor d in cpf.devices: d.use = d.type == 'METAL'\nS.cycles.device = 'GPU'", "S.cycles.device = 'CPU'")
scene = scene.replace("os.environ.get('LOOK', 'AgX - Punchy')", "os.environ.get('LOOK', 'AgX - Medium High Contrast')")
scene = scene.replace("noRec.collection_objects[0].light_linking.link_state = 'EXCLUDE'", "record_light_membership = noRec.collection_objects[0]\nrecord_light_membership.light_linking.link_state = 'EXCLUDE'")
env = {'__name__': '__main__'}
exec(compile(scene, str(source), 'exec'), env)
S, pc, project = (env[k] for k in ('S', 'PC', 'px'))
rr = env['RR']
zt = env['zt']
# Match the original artboard projection, then take exactly the same crop as the XL asset manifest.
point = project((pc[0], pc[1], zt))
x = project((pc[0] + rr, pc[1], zt))
y = project((pc[0], pc[1] - rr, zt))
expected = manifest['platter']['matrix']
differences = [((x[0]-point[0])*1.5, (x[1]-point[1])*1.5), ((y[0]-point[0])*1.5,(y[1]-point[1])*1.5)]
for got,want in zip([p for pair in differences for p in pair],expected[:4]):
    assert abs(got-want)<0.025,(got,want)
ox = round((point[0]*3 - expected[4]*2)/2)*2
oy = round((point[1]*3 - expected[5]*2)/2)*2
w, h = [manifest['stage'][k]*2 for k in ('w','h')]
side = round(1080*full_scale)
factor = full_scale/3
left, top = round(ox * factor), round(oy * factor)
width, height = round(w*factor), round(h*factor)
print('Canonical Crop', left,top,width,height,'artboard',side,flush=True)
for ob in env['yaw'].children_recursive:
    if ob.type in ('MESH','CURVE','FONT'):
        ob.hide_render = True
env['record'].hide_render = True
S.render.resolution_x = S.render.resolution_y = side
S.render.resolution_percentage = 100
S.render.use_border = True
S.render.use_crop_to_border = True
S.render.border_min_x = (left+.01)/side
S.render.border_max_x = (left+width+.01)/side
S.render.border_min_y = (side-top-height+.01)/side
S.render.border_max_y = (side-top+.01)/side
S.cycles.samples = samples
S.cycles.adaptive_threshold = 0.023
S.render.threads_mode = 'FIXED'
S.render.threads = min(12, os.cpu_count() or 4)
S.render.image_settings.file_format = 'PNG'
S.render.image_settings.color_mode = 'RGBA'
S.render.filepath = str(destination / 'deck.png')
env['bpy'].ops.render.render(write_still=True)
