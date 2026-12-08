"""Cut a short, silent, web-sized highlight loop from a long screen recording.

Usage: python scripts/make-demo-clip.py <input.mp4> <out.mp4> <poster.jpg> start:len [start:len ...]
Env:   SPEED (default 2)         playback speed-up
       CROP="x,y,w,h"            crop in source pixels (e.g. to drop browser chrome)
       WIDTH (default 960)       output width; height follows the aspect ratio
Requires PyAV + Pillow."""
import os, sys, av
from fractions import Fraction

src, out, poster, *segs = sys.argv[1:]
speed = float(os.environ.get("SPEED", "2"))
crop = tuple(int(v) for v in os.environ["CROP"].split(",")) if os.environ.get("CROP") else None
FPS = 20
inp = av.open(src); vs = inp.streams.video[0]
cw, ch = (crop[2], crop[3]) if crop else (vs.width, vs.height)
W = int(os.environ.get("WIDTH", "960")); W -= W % 2
H = int(W * ch / cw); H -= H % 2
o = av.open(out, "w")
vo = o.add_stream("libx264", rate=FPS); vo.width, vo.height, vo.pix_fmt = W, H, "yuv420p"
vo.options = {"crf": "29", "preset": "slow", "movflags": "faststart"}
n = 0; first = None
for seg in segs:
    start, length = map(float, seg.split(":"))
    inp.seek(int(start * 1e6)); next_t = start; step = speed / FPS
    for f in inp.decode(video=0):
        t = float(f.pts * vs.time_base)
        if t < start: continue
        if t > start + length: break
        if t + 1e-6 < next_t: continue
        next_t += step
        img = f.to_image()
        if crop: img = img.crop((crop[0], crop[1], crop[0] + crop[2], crop[1] + crop[3]))
        img = img.resize((W, H))
        if first is None: first = img.copy()
        fr = av.VideoFrame.from_image(img)
        fr.pts = n; fr.time_base = Fraction(1, FPS); n += 1
        for p in vo.encode(fr): o.mux(p)
for p in vo.encode(): o.mux(p)
o.close(); first.convert("RGB").save(poster, quality=80)
print("frames", n, "sec", n / FPS)
