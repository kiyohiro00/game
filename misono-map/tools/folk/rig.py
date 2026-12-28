# 骨組みと動き：もとの80本の骨を22本にまとめ、歩き・立ち姿を「休みの姿勢からの回転」として焼く
import numpy as np
K = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'L Clavicle', 'L UpperArm', 'L Forearm', 'L Hand', 'R Clavicle', 'R UpperArm', 'R Forearm', 'R Hand',
     'L Thigh', 'L Calf', 'L Foot', 'L Toe0', 'R Thigh', 'R Calf', 'R Foot', 'R Toe0']
PAR = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 3, 10, 11, 12, 0, 14, 15, 16, 0, 18, 19, 20, 13]   # 23本目は右手に提げた鞄
KI = {n: i for i, n in enumerate(K + ['Bag'])}

def bone_map(bones, par):  # もとの骨 → 残す骨の番号
    out = []
    for i in range(len(bones)):
        j = i
        while bones[j] not in KI: j = par[j]
        out.append(KI[bones[j]])
    return np.array(out)

def rot(ax, a):
    ax = np.asarray(ax, float) / np.linalg.norm(ax); x, y, z = ax; c, s = np.cos(a), np.sin(a); C = 1 - c
    return np.array([[c + x * x * C, x * y * C - z * s, x * z * C + y * s], [y * x * C + z * s, c + y * y * C, y * z * C - x * s], [z * x * C - y * s, z * y * C + x * s, c + z * z * C]])

def quat(R):  # 回転行列(...,3,3) → (x,y,z,w)
    R = np.asarray(R); m = R.reshape(-1, 3, 3); q = np.empty((len(m), 4)); t = np.trace(m, axis1=1, axis2=2)
    for i, a in enumerate(m):
        k = int(np.argmax([a[0, 0], a[1, 1], a[2, 2], t[i]]))
        if k == 3: q[i] = [a[2, 1] - a[1, 2], a[0, 2] - a[2, 0], a[1, 0] - a[0, 1], 1 + t[i]]
        else:
            j, l = (k + 1) % 3, (k + 2) % 3; v = np.empty(4); v[k] = 1 + 2 * a[k, k] - t[i]; v[j] = a[j, k] + a[k, j]; v[l] = a[l, k] + a[k, l]; v[3] = a[l, j] - a[j, l]; q[i] = v
    q /= np.linalg.norm(q, axis=1, keepdims=True); return q.reshape(R.shape[:-2] + (4,))
def unquat(q):
    x, y, z, w = np.moveaxis(q / np.linalg.norm(q, axis=-1, keepdims=True), -1, 0)
    return np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1).reshape(q.shape[:-1] + (3, 3))
def nlerp(a, b, t):
    s = np.sign((a * b).sum(-1, keepdims=True)); s[s == 0] = 1; q = a * (1 - t) + b * s * t; return q / np.linalg.norm(q, axis=-1, keepdims=True)

def clip(f, rest, n, loop=True):
    """動き f を、休みの向き rest(22,3,3) からの回転 Q[n,22] と腰の位置 P[n,3] と1周で進む距離にする"""
    z = np.load(f); ia = {b: i for i, b in enumerate(z['bones'])}; ix = [ia[b] for b in K]; R = z['R'][:, ix]; H = z['H'][:, ia['Pelvis']]; F = len(R) - (1 if loop else 0)
    Q = quat(np.einsum('fbij,bkj->fbik', R, rest))
    for i in range(1, len(Q)): s = np.sign((Q[i] * Q[i - 1]).sum(-1, keepdims=True)); Q[i] *= np.where(s == 0, 1, s)
    D = H[-1] - H[0]; t = np.arange(n) * F / n; a = t.astype(int); b = np.minimum(a + 1, len(R) - 1); u = (t - a)[:, None]
    P = H[a] * (1 - u) + H[b] * u; P = P - np.outer(t / F, [D[0], 0, 0]) - [H[0, 0], 0, H[:F, 2].mean()]
    return nlerp(Q[a], Q[b], u[..., None]), P, float(D[0]), (len(R) - 1) / 30

def fk(Q, P, J):  # Q[n,22,4] P[n,3] J[22,3] → 回転行列と骨の位置
    R = unquat(Q); X = np.empty(Q.shape[:-1] + (3,)); X[:, 0] = P
    for i in range(1, Q.shape[1]): p = PAR[i]; X[:, i] = X[:, p] + R[:, p] @ (J[i] - J[p])
    return R, X
def skin(V, W, J, R, X):  # 1コマぶんの変形
    o = np.zeros_like(V)
    for b in range(min(W.shape[1], len(J))):
        w = W[:, b]; m = w > 0
        if m.any(): o[m] += w[m, None] * ((V[m] - J[b]) @ R[b].T + X[b])
    return o
def lock(Q, X, D, V, W, J):
    """接地している足が地面に対して止まるよう、腰の前後の位置を1コマずつ直す。→ 直した腰の位置, 1周の距離, 残るすべり(m/コマ)"""
    n = len(Q); R, H = fk(Q, X, J); A = np.array([skin(V, W, J, R[i], H[i]) for i in range(n)]); B = np.roll(A, -1, 0); d = B - A; v = np.full((n, 2), np.nan)
    for i in range(n):
        g = (A[i, :, 1] < .014) & (B[i, :, 1] < .014)
        if not g.any(): continue
        e = d[i, g][:, [0, 2]] + [D / n, 0]; r = np.hypot(*e.T); k = np.argsort(r)[:max(3, len(r) // 12)]; v[i] = d[i, g][k][:, [0, 2]].mean(0)
    v[np.isnan(v[:, 0])] = [-D / n, 0]; v = (np.roll(v, 1, 0) + 2 * v + np.roll(v, -1, 0)) / 4; D2 = -v[:, 0].sum(); c = np.zeros((n, 2)); c[1:] = np.cumsum(-v - [D2 / n, 0], 0)[:-1]; c -= np.linspace(0, 1, n, endpoint=False)[:, None] * [0, -v[:, 1].sum()]; c -= c.mean(0)
    X = X.copy(); X[:, 0] += c[:, 0]; X[:, 2] += c[:, 1] * .8; R, H = fk(Q, X, J); A = np.array([skin(V, W, J, R[i], H[i]) for i in range(n)]); d = np.roll(A, -1, 0) - A; o = []
    for i in range(n):
        g = (A[i, :, 1] < .014) & (np.roll(A, -1, 0)[i, :, 1] < .014)
        if g.any(): o.append(np.sort(np.hypot(*(d[i, g][:, [0, 2]] + [D2 / n, 0]).T))[:3].mean())
    return X, D2, float(np.mean(o)), float(np.abs(c[:, 0]).max())
