"""Cut a short, silent, web-sized highlight loop from a long screen recording.
Usage: python scripts/make-demo-clip.py <input.mp4> <out.mp4> <poster.jpg> start:len [start:len ...]
Each segment is sped up 2x. Requires PyAV + Pillow."""
import sys, av
from fractions import Fraction
src, out, poster, *segs = sys.argv[1:]
inp = av.open(src); vs = inp.streams.video[0]
o = av.open(out, "w"); W, H, FPS = 960, 540, 20
vo = o.add_stream("libx264", rate=FPS); vo.width, vo.height, vo.pix_fmt = W, H, "yuv420p"
vo.options = {"crf": "29", "preset": "slow", "movflags": "faststart"}
n = 0; first = None
for seg in segs:
    start, length = map(float, seg.split(":"))
    inp.seek(int(start * 1e6)); next_t = start; step = 2.0 / FPS
    for f in inp.decode(video=0):
        t = float(f.pts * vs.time_base)
        if t < start: continue
        if t > start + length: break
        if t + 1e-6 < next_t: continue
        next_t += step
        fr = f.reformat(width=W, height=H, format="yuv420p")
        if first is None: first = fr.to_image()
        fr.pts = n; fr.time_base = Fraction(1, FPS); n += 1
        for p in vo.encode(fr): o.mux(p)
for p in vo.encode(): o.mux(p)
o.close(); first.save(poster, quality=80)
print("frames", n, "sec", n / FPS)
