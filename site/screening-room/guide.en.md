# How a film lights a screening room

The input is the B2W Cinema Albums film. The output is a fixed-camera shot lasting 34.23 seconds. The projected image, light on the walls and reflections in the foreground all share the same timebase.

## Start with one frame

Download the production kit and run this command from the extracted folder. `screening-room.blend` contains the room, screen, projector and fixed camera. A test card is included at `source-frames/frame_00001.jpg`. Substitute your Blender executable path if it is not on your PATH.

```sh
blender -b screening-room.blend -o //review/check_ -F PNG -f 1
```

The sample should show colored bars on the screen and their reflections on the floor. This checks Blender, the image path and the scene. The kit provides an empty room and a test card. Bring your own footage, audio and audience assets.

## 01 Inspect the source and extract frames

Probe the source before picking output settings. Ours was 1920 × 1080 at 60 fps with 2,054 frames. The commands below assume a 16:9 source with constant frame rate. When changing the film, start with a fresh `source-frames` directory and set the first frame and sequence length in Blender. For variable frame rate, preserve the timestamps or convert to an agreed constant rate.

```sh
ffprobe -v error -show_streams -show_format input.mp4
ffmpeg -i input.mp4 -map 0:v:0 -fps_mode passthrough \
  -q:v 2 -start_number 1 source-frames/frame_%05d.jpg
```

## 02 Build the room and align the projector

1. In Blender, build a black-box room around 18 × 22 × 7 m. The matte white screen is 12 m wide and 6.75 m tall, roughly 10 cm above the floor. Use matte dark-gray walls and ceiling, and a glossy black floor with subtle bump.
2. Set the camera in the left foreground, about 1.6 m high, and try a 27 mm focal length. Keep the entire screen, three viewers and a long foreground reflection in frame.
3. Use the image sequence as the overhead spotlight's color. Intersect the ray with the screen plane in projector coordinates and convert that hit to UVs. Set samples outside the frame to black. Use a test card with four marked corners to catch flips and spill.

Lock the camera and render one bright, one dark and one saturated frame in Cycles. Check wall bounce and reflections in the bright frame, white edge speckles in the dark frame, and color correspondence in the saturated frame. Our sample took around 60 seconds per frame. Multiplying that by 2,054 gave an estimate for a full path-traced render.

## 03 Precompute the lighting for the locked camera

A full Cycles render can write a numbered PNG per frame. Our final used a precomputed alternative. With the camera fixed, each image pixel's response to the projected image can be measured once and reused.

1. **Calibrate light transport.** `calibrate.py` renders black, white and coordinate patterns for the baseline, light response and screen mask. `tiles.py` measures diffuse bounce from an 8 × 6 grid. `mirror.py` records where the glossy floor samples the screen. Start each script from a clean scene and save its output to the same calibration folder.
2. **Sample each new frame.** OpenCV applies a perspective mapping to the four screen corners. The floor samples different levels of blur, while walls and ceiling mix color from the lighting zones. NumPy and Numba composite in linear light before AgX tone mapping. The screen matte follows four continuous edges to remove bright edge speckles.
3. **Composite the audience.** Render the people and their floor mirrors separately in Cycles, with coverage and contact shadows. `compose.py` tints the audience layer from the current projected frame and composites it back into the room. Dynamic occlusion and indirect light are approximated in this path.

With all maps and character layers ready, compositing and encoding took about three and a half minutes. That excludes calibration, character rendering and iteration. The fast-render scripts use this case's dimensions, frame rate, screen coordinates and directory layout. Recalibrate and update the parameters if you change the camera, screen or floor.

## 04 Tune the audience at playback speed

The two front viewers use rigged models. In an earlier cut, the man in black reached while turning and leaning forward. The release keeps a small head and shoulder reaction. The viewer on the right is a Volograms volumetric capture. The original take is about seven seconds long. Quiet standing and arm-lowering sections were retimed and reused with a transition in a darker section. Each mesh stays paired with its original texture. People and mirrored poses use the same edit map. Check shoe contact and silhouettes at normal speed.

## 05 Encode and verify

This example assumes a numbered render sequence at 60 fps and compatible AAC audio. Set the frame rate and filename padding to match your own sequence. If the source audio cannot be copied into MP4, use `-c:a aac` and record the conversion.

```sh
ffmpeg -framerate 60 -start_number 1 -i render/frame_%04d.png \
  -i input.mp4 -map 0:v:0 -map '1:a:0?' -c:v libx264 -crf 18 \
  -pix_fmt yuv420p -c:a copy -movflags +faststart screening-room.mp4
ffprobe -v error -show_streams screening-room.mp4
ffmpeg -v error -xerror -i screening-room.mp4 -f null -
ffmpeg -v error -i screening-room.mp4 -map 0:a:0 -c copy -f hash -hash sha256 -
```

Check the frame count, duration and aspect ratio. If you copied the audio, compare the source and output audio hashes. Watch the finished film at normal speed, then pause on a dark frame, a screen edge, the viewers' shoes and the ending. Check for missing or corrupt frames on resumes. Keep the project, scripts, sample frames and timing notes.

## Files and credits

- The kit includes the empty scene, calibration and compositing scripts, and a test card. The template renders on its own. The final fast composite needs source images, character passes and calibration maps.
- Room and projector inspiration comes from [@aidoga_lab's post](https://x.com/aidoga_lab/status/2129766587033129291). The projected film and audio are from [B2W Cinema Albums](https://opc8838-hub.github.io/movie/work/cinema-albums.html). The rear viewer is from the [Volograms sample](https://github.com/Volograms/vol_libs/tree/main/examples/example_vologram/vologram_video).
