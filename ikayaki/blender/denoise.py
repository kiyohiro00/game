"""ライトマップの粒を OpenImageDenoise で消す(bpy とは別のプロセスで動かす)  python denoise.py bake_x.npy ..."""
import sys, numpy as np, cv2, oidn
for f in sys.argv[1:]:
    a = np.load(f).astype(np.float32); c = np.ascontiguousarray(a[..., :3]); m = a[..., 3] > .5 if a.shape[2] > 3 else np.ones(c.shape[:2], bool); k3 = np.ones((3, 3), np.uint8)
    for _ in range(24):                                        # 図形の外側へにじませる
        k = cv2.dilate(m.astype(np.uint8), k3) > 0
        if (k == m).all(): break
        s = cv2.blur(c*m[..., None], (3, 3)); w = cv2.blur(m.astype(np.float32), (3, 3)); q = k & ~m; c[q] = (s/np.maximum(w, 1e-6)[..., None])[q]; m = k
    S = 24.; x = np.ascontiguousarray(np.clip(c/S, 0, 1)**(1/2.2)); r = np.zeros_like(x); dev = oidn.NewDevice(); oidn.CommitDevice(dev); fl = oidn.NewFilter(dev, 'RT')        # 明るい所がつぶれないよう, 縮めて曲線を掛けてから
    for k, a_ in (('color', x), ('output', r)): oidn.SetSharedFilterImage(fl, k, a_, oidn.FORMAT_FLOAT3, x.shape[1], x.shape[0])
    oidn.CommitFilter(fl); oidn.ExecuteFilter(fl); r = np.clip(r, 0, 1)**2.2*S; print('denoise', f, c.shape, 'mean', c.mean(), r.mean()); np.save(f[:-4]+'_dn.npy', r)
