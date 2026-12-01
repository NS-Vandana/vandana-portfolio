#!/usr/bin/env python3
"""QA for the transparent character clips in public/video. Run BEFORE shipping a new or re-encoded clip:
    python tools/qa_clips.py            # needs ffmpeg + numpy + pillow
Writes a contact sheet per clip to tools/qa/ and prints (a) frame-to-frame spikes (blur / morphing / ghosting)
and (b) the loop-seam difference. LOOK AT THE SHEETS: hands, arms and face must be sharp in every tile."""
import glob, os, subprocess, numpy as np
os.makedirs("tools/qa", exist_ok=True)
LOOPS = set()   # no clip loops any more: everything plays once and holds the last frame (natural motion)   # clips played with loop=true; the others play once, so their seam is irrelevant
for path in sorted(glob.glob("public/video/*.webm")):
    name = os.path.basename(path)[:-5]
    info = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip().split(",")
    w, h = int(info[0]), int(info[1])
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-c:v", "libvpx-vp9", "-i", path, "-vf", f"scale=160:{int(round(160 * h / w))},format=rgba", "-f", "rawvideo", "-pix_fmt", "rgba", "-"], capture_output=True).stdout
    sh = int(round(160 * h / w)); fr = np.frombuffer(raw, dtype=np.uint8).reshape(-1, sh, 160, 4).astype(np.float32); n = len(fr)
    pm = (fr[..., :3] * fr[..., 3:4] / 255.0).reshape(n, -1)
    step = np.abs(np.diff(pm, axis=0)).mean(1); med = np.median(step) + 1e-6
    spikes = [i for i, s in enumerate(step) if s > 3 * med and s > 1.5]
    seam = float(np.abs(pm[0] - pm[-1]).mean())
    seam_txt = f"loop seam diff {seam:.2f} ({'OK' if seam < 4 else 'CHECK: visible jump?'})" if name in LOOPS else "plays once"
    print(f"{name}: {n} frames | {seam_txt} | motion spikes at frames {spikes[:12] or 'none'}")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-c:v", "libvpx-vp9", "-i", path, "-f", "lavfi", "-i", f"color=c=0x0a2430:s={w}x{h}:r=24", "-filter_complex",
                    f"[1:v][0:v]overlay=shortest=1,select='not(mod(n,{max(1, n // 18)}))',scale=220:-1,tile=6x3", "-frames:v", "1", "-vsync", "0", f"tools/qa/{name}.png"])
print("Contact sheets: tools/qa/*.png  (open them and check hands/arms/face in every tile)")
