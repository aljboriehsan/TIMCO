"""Composite the site recording onto the phone's green screen.
usage: composite.py bg.mp4 site_dir out.mp4"""
import sys, subprocess, glob
import cv2, numpy as np

bg_path, site_dir, out_path = sys.argv[1:4]
cap = cv2.VideoCapture(bg_path)
frames = []
while True:
    ok, f = cap.read()
    if not ok: break
    frames.append(f)
sites = sorted(glob.glob(site_dir + '/*.png'))
n = min(len(frames), len(sites))

def order(pts):
    s = pts.sum(1); d = np.diff(pts, axis=1).ravel()
    return np.array([pts[np.argmin(s)], pts[np.argmin(d)], pts[np.argmax(s)], pts[np.argmax(d)]], np.float32)  # tl, tr, br, bl

quads = []
for f in frames[:n]:
    hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV)
    m = cv2.inRange(hsv, (40, 80, 80), (85, 255, 255))
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cs, key=cv2.contourArea)
    quads.append(order(cv2.boxPoints(cv2.minAreaRect(c))))
quads = np.array(quads)
# temporal smoothing of the corners (removes detection jitter)
k = 5
pad = np.concatenate([quads[:1].repeat(k // 2, 0), quads, quads[-1:].repeat(k // 2, 0)])
quads = np.array([pad[i:i + k].mean(0) for i in range(n)])

proc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '1080x1920', '-r', '30', '-i', '-',
                         '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out_path], stdin=subprocess.PIPE)
for i in range(n):
    f = frames[i].astype(np.float32)
    site = cv2.imread(sites[i])
    h, w = site.shape[:2]
    q = quads[i]
    c = q.mean(0); q = c + (q - c) * 1.03  # slightly larger: rounded corners are filled by the mask
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), q.astype(np.float32))
    warped = cv2.warpPerspective(site, M, (1080, 1920), flags=cv2.INTER_AREA).astype(np.float32)
    b, g, r = f[..., 0], f[..., 1], f[..., 2]
    green = g - np.maximum(r, b)
    alpha = np.clip((green - 25) / 45, 0, 1)
    alpha = cv2.GaussianBlur(alpha, (3, 3), 0)[..., None]
    # despill: remove green cast on edge pixels around the screen
    near = cv2.dilate((alpha[..., 0] > 0.02).astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool)
    f[..., 1] = np.where(near, np.minimum(g, np.maximum(r, b) + 4), g)
    out = f * (1 - alpha) + warped * alpha
    proc.stdin.write(np.clip(out, 0, 255).astype(np.uint8).tobytes())
proc.stdin.close(); proc.wait()
print('frames', n, 'screen size', np.linalg.norm(quads[0][1] - quads[0][0]).round(), np.linalg.norm(quads[0][3] - quads[0][0]).round())
