#!/usr/bin/env python3
"""Video QA gate: run `python tools/seam_check.py` (needs ffmpeg + numpy) after changing ANY clip in public/video.
Fails if a loop seam or the intro->loop handoff jumps more than max(2.0, 1.5 x the clip's normal frame-to-frame change)."""
import subprocess, sys, numpy as np
def dec(p, size="394:349"):
    w, h = map(int, size.split(":"))
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-c:v", "libvpx-vp9", "-i", p, "-vf", f"scale={size},format=rgba", "-f", "rawvideo", "-pix_fmt", "rgba", "-"], capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.uint8).reshape(-1, h, w, 4)
pm = lambda x: x[..., :3].astype(np.float32) * (x[..., 3:4] / 255.0)
d = lambda a, b: float(np.abs(pm(a) - pm(b)).mean())
bad = 0
def check(name, diff, step):
    global bad; limit = max(2.0, 1.5 * step); ok = diff <= limit; bad += not ok
    print(f"{'PASS' if ok else 'FAIL'}  {name}: jump {diff:.2f} (limit {limit:.2f}, normal step {step:.2f})")
V = "public/video/"
I, P = dec(V + "present-intro.webm"), dec(V + "present-loop.webm")
step = float(np.median([d(P[i], P[i + 1]) for i in range(len(P) - 1)]))
check("present: intro -> loop handoff", d(I[-1], P[0]), step); check("present: loop wrap", d(P[-1], P[0]), step)
S = dec(V + "signoff.webm", "280:345"); step = float(np.median([d(S[i], S[i + 1]) for i in range(len(S) - 1)]))
check("signoff: loop wrap", d(S[-1], S[0]), step)
sys.exit(1 if bad else 0)
