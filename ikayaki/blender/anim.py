"""動き: 64秒でひとまわり。焼く・たれを塗る・皿へ移す / 迎える・お金を受け取る・手渡す・おじぎ / 歩いて来て買って食べながら去る"""
import numpy as np, json, os
import human as H
from human import euler, rot, nrm, fr, quat
from scipy.interpolate import PchipInterpolator
T = 64.; FPS = 15
A = lambda *v: np.array(v, float)
ss = lambda x: (lambda c: c*c*c*(c*(c*6-15)+10))(np.clip(x, 0, 1))
def keys(t, K, per=True):
    """K: [(時刻, 値)] を滑らかにつなぐ。per: 64秒で一周"""
    ts = [k[0] for k in K]; vs = [np.asarray(k[1], float) for k in K]
    if per: ts = [ts[-1]-T]+ts+[ts[0]+T]; vs = [vs[-1]]+vs+[vs[0]]
    i = int(np.clip(np.searchsorted(ts, t, 'right')-1, 0, len(ts)-2)); a = ss((t-ts[i])/max(ts[i+1]-ts[i], 1e-6)); return vs[i]*(1-a)+vs[i+1]*a
def bump(t, a, b, r=.5): return ss((t-a)/r)*(1-ss((t-b)/r))
def wob(t, s, k): return sum(np.sin(2*np.pi*t*n/T+s*(i*2.1+1))*w for i, (n, w) in enumerate(((3, .5), (7, .3), (13, .2))))*k       # 周期の合うゆらぎ
def hand(pos, f, p, curl=.4, thumb=(.3, .3), elbow=None):
    d = dict(pos=np.asarray(pos, float), f=nrm(np.asarray(f, float)), p=np.asarray(p, float), curl=np.full(4, curl) if np.isscalar(curl) else np.asarray(curl, float), thumb=np.asarray(thumb, float)); return {**d, **({'elbow': np.asarray(elbow, float)} if elbow is not None else {})}
def hkeys(t, K):
    out = {}
    for k in ('pos', 'f', 'p', 'curl', 'thumb', 'elbow'):
        if k in K[0][1]: out[k] = keys(t, [(a, b.get(k, K[0][1][k])) for a, b in K])
    out['pos'] = out['pos']+A(0, 0, 0); return out
FIST = (.95, .98, 1., 1.); PINCH = (.62, .72, .85, .95)

# ---- 手に持つ物の置き場所 -------------------------------------------
def frame(pos, y, z=(0, 0, 1)): y = nrm(np.asarray(y, float)); x = nrm(np.cross(y, z)); return np.asarray(pos, float), np.stack([x, y, np.cross(x, y)], 1)
DH = nrm(A(.36, 1., -.06))
REST = dict(geso=frame((.189+.135, .155+.125, .990), -DH), sugata=frame((.610+.130, .178+.140, .996), -DH), ika=frame((-.586+.110, .150+.135, .984), -DH), brush=frame((1.165, .445, 1.035), (-.10, .28, -1.)), bill=frame((0, .7, .6), (0, 1, 0)))
GRILL = dict(sugata=frame((.735, .705, .945), (-.02, -1., -.01)), geso=frame((.55, .70, .945), (-.02, -1, -.01)))

# ---- 女性: 迎える・受け取る・取って渡す・おじぎ ---------------------
def w_base(sd): sg = 1 if sd == 'l' else -1; return hand((-.070+sg*.205, .835, .938), (sg*.10, -.90, -.42), (-sg*.05, -.3, -1), (.45, .5, .55, .6), (.3, .3), (sg*.05, 1., 0))
def pick(x, y, z): return hand((x+.0, y+.045, z+.105), (-.10, -.25, -1), (1, -.25, -.0), FIST, (.7, .5), (-.6, .7, .1))
def woman(h, t):
    B = {s: w_base(s) for s in 'lr'}; g, s2, k = (REST[n][0] for n in ('geso', 'sugata', 'ika')); up = lambda q: hand(q, (.25, -1, .15), (1, .25, -.1), FIST, (.7, .5), (-.7, .6, -.4)); mid = hand((.03, .50, 1.09), (.35, -.9, .1), (1, .3, -.2), FIST, (.7, .5), (-.7, .6, -.4))
    wave = [(4.2, B['r']), (5.1, hand((-.30, .62, 1.30), (-.1, -.55, .8), (.05, -1, -.4), .18, (.1, .1), (-.8, .5, -.6))), (5.5, hand((-.25, .60, 1.27), (-.1, -.85, .5), (.05, -1, -.9), .22, (.1, .1), (-.8, .5, -.6))), (5.9, hand((-.30, .62, 1.30), (-.1, -.55, .8), (.05, -1, -.4), .18, (.1, .1), (-.8, .5, -.6))), (6.3, hand((-.25, .60, 1.27), (-.1, -.85, .5), (.05, -1, -.9), .22, (.1, .1), (-.8, .5, -.6))), (7.3, B['r'])]
    def sale(t0, q, x): return [(t0, B['r']), (t0+1.0, {**pick(*q), 'curl': A(.25, .3, .35, .4), 'pos': pick(*q)['pos']+A(0, .01, .05)}), (t0+1.45, {**pick(*q), 'curl': A(*FIST)}), (t0+1.8, pick(*q)), (t0+2.5, mid), (t0+3.4, up((x, .150, 1.155))), (t0+4.4, up((x, .150, 1.155))), (t0+4.7, {**up((x, .165, 1.17)), 'curl': A(.3, .35, .4, .4)}), (t0+5.7, B['r'])]
    R = wave+sale(15.6, g, .17)+sale(21.8, s2, -.02)+sale(44.4, k, .02)+[(58.2, B['r']), (59.4, {**pick(*k), 'curl': A(.35, .4, .45, .5)}), (60.2, pick(k[0]+.03, k[1], k[2])), (61.0, pick(k[0]-.01, k[1]+.01, k[2])), (62.2, B['r'])]
    def pay(t0, x): return [(t0, B['l']), (t0+.45, hand((x*.5+.13, .52, 1.05), (-.05, -1, -.1), (-1, -.2, -.1), .25, (.2, .2), (.8, .6, -.4))), (t0+1.0, hand((x, .155, 1.11), (-.15, -1, .05), (-.2, 0, 1), .22, (.2, .2), (.8, .6, -.4))), (t0+1.7, hand((x, .155, 1.11), (-.15, -1, .05), (-.2, 0, 1), .55, (.5, .5), (.8, .6, -.4))), (t0+2.5, hand((.26, .72, .98), (.1, -.6, -.7), (-.5, -.2, -.6), .6, (.5, .5), (.6, 1, 0))), (t0+3.2, hand((.27, .86, .80), (.1, -.2, -1), (-.8, -.2, -.2), .5, (.4, .4), (.4, 1, 0))), (t0+4.3, B['l'])]
    L = pay(11.6, .15)+pay(40.6, .05); lean = 0.
    for a in (15.6, 21.8, 44.4): lean = max(lean, bump(t, a+.15, a+4.4, 1.))
    for a in (11.6, 40.6): lean = max(lean, .72*bump(t, a, a+1.6, .9))
    lean = max(lean, .35*bump(t, 58.3, 61.2, .9)); bow = sum(bump(t, a, b, .55)*k_ for a, b, k_ in ((9.2, 10.0, .30), (27.3, 28.3, .50), (38.9, 39.7, .28), (50.0, 51.0, .5))); br = np.sin(2*np.pi*t*17/T)
    look = keys(t, [(0, A(.12, .02)), (2.4, A(-.45, 0)), (4.4, A(.40, .02)), (8.6, A(.05, .02)), (11.4, A(.06, .10)), (14, A(.10, .34)), (15.6, A(.16, .30)), (18.4, A(.12, .10)), (21.4, A(-.04, .06)), (23, A(.38, .32)), (24.8, A(-.05, .08)), (28.6, A(-.02, .02)), (31, A(-.55, .02)), (33.6, A(.35, .06)), (37, A(-.30, .02)), (40.4, A(-.10, .08)), (43.2, A(.1, .34)), (45.4, A(-.40, .34)), (47.8, A(-.12, .08)), (51.4, A(-.05, .02)), (54, A(.35, .02)), (57, A(.45, .10)), (59.8, A(-.36, .34)), (62.4, A(-.1, .04))])
    P = dict(pelvis=A(-.070+wob(t, 1, .010), 1.015-.060*lean+.045*bow, h.h('pelvis')[2]-.020-.030*lean), pyaw=wob(t, 4, .03), pitch=.05+.26*lean+.30*bow, spine=(.05+.50*lean+.35*bow+.008*br, look[0]*.18+wob(t, 2, .03), wob(t, 6, .02)), head=(look[0]+wob(t, 3, .02), look[1]-.04*lean+.55*bow, .02+wob(t, 5, .03)), gaze=(.10*np.sign(look[0])*min(1, abs(look[0])*3), .06), **{f'foot_{s}': dict(pos=A(sg*.1, 1.09, h.h('foot_'+s)[2]), yaw=sg*.15) for s, sg in (('l', 1), ('r', -1))})
    P['hand_r'], P['hand_l'] = hkeys(t, R), hkeys(t, L); return P

# ---- 焼き手: 串を返す・たれを塗る・焼けたら皿へ ----------------------
TURN = [2, 5, 8, 11]; TX = lambda j: .345+.0265*j
C0 = hand((.770, .690, 1.045), (.10, -.80, -.62), (.75, -.15, -.55), (.62, .7, .75, .8), (.7, .4), (-.55, .8, -.45))
def c_left(t): return hand((.985+wob(t, 3, .012), .665+wob(t, 5, .008), 1.085+wob(t, 1, .010)), (-.62, -.72, -.10), (-.62, .55, -.10), FIST, (.75, .55), (.6, .8, -.6))
def turnk(t0, j): x = TX(j); g = lambda dx, dz, tw, c=PINCH: hand((x-.012+dx, .815, 1.012+dz), (.05, -.62, -.80), rot((0, -1, 0), tw)@A(.8, -.35, -.35), c, (.75, .55), (-.55, .8, -.35)); return [(t0, g(0, .04, 0, (.35, .45, .5, .55))), (t0+.45, g(0, 0, 0)), (t0+.9, g(0, .012, .5)), (t0+1.45, g(0, .004, 1.7)), (t0+1.8, g(0, .035, 1.5, (.35, .45, .5, .55)))]
def brushk(t0):
    b = lambda x, y, z, f=(.12, -.80, -.55): hand((x, y, z), f, (.55, -.25, -.75), PINCH, (.75, .5), (-.55, .8, -.3)); K = [(t0, b(1.13, .56, 1.21, (.3, -.7, -.7))), (t0+.5, b(1.155, .52, 1.150, (.3, -.6, -.8))), (t0+1.1, b(1.06, .60, 1.23))]
    for i, x in enumerate((.98, .90, .80, .70, .60, .50, .42)): K += [(t0+1.7+i*.62, b(x-.05, .655, 1.085)), (t0+1.7+i*.62+.31, b(x-.06, .715, 1.085))]
    return K+[(t0+6.6, b(1.04, .60, 1.23)), (t0+7.2, b(1.155, .52, 1.150, (.3, -.6, -.8))), (t0+7.8, b(1.10, .60, 1.20))]
def movek(t0, n): (g, _), (r, _) = GRILL[n], REST[n]; q = lambda p, dz, c=PINCH: hand(p+A(0, .035, .060+dz), (.05, -.55, -.84), (.8, -.30, -.35), c, (.75, .55), (-.55, .8, -.35)); return [(t0, q(g, .05, (.3, .4, .5, .55))), (t0+.5, q(g, 0)), (t0+1.0, q(g, .10)), (t0+1.9, q((g+r)/2+A(0, -.02, .12), .05)), (t0+2.7, q(r, .03)), (t0+3.1, q(r, .0)), (t0+3.5, q(r, .06, (.3, .4, .5, .55)))]
CK = [(0.2, C0)]+turnk(1.0, 2)+turnk(3.6, 5)+turnk(6.2, 8)+turnk(8.8, 11)+[(11.4, C0)]+brushk(12.4)+[(21.4, C0)]+turnk(22.6, 2)+turnk(25.2, 5)+turnk(27.8, 8)+[(30.4, C0), (32.0, C0)]+turnk(33.2, 11)+[(35.6, C0), (36.6, C0)]+movek(38.0, 'sugata')+movek(42.4, 'geso')+[(47.0, C0)]+brushk(48.0)+[(56.6, C0)]+turnk(57.4, 5)+turnk(59.8, 8)+[(62.0, C0)]
def cook(h, t):
    P = dict(pelvis=A(.955+wob(t, 2, .012), 1.17, h.h('pelvis')[2]-.035), pyaw=wob(t, 7, .03), pitch=.28, foot_l=dict(pos=A(1.08, 1.23, h.h('foot_l')[2]), yaw=.15), foot_r=dict(pos=A(.83, 1.23, h.h('foot_r')[2]), yaw=-.15)); R = hkeys(t, CK); L = c_left(t); rx = R['pos'][0]; far = np.clip((.62-R['pos'][1])/.35, 0, 1); talk = bump(t, 9.4, 11.0, .7)+bump(t, 36.0, 37.4, .7); hx = np.clip((rx-.80)*.9, -.45, .45); P['spine'] = (.40+.16*far-.10*talk+.008*np.sin(2*np.pi*t*15/T), (rx-.80)*.35, -.13); P['head'] = (hx*(1-talk)-.42*talk*np.sign(1), .72+.06*far-.42*talk+wob(t, 4, .03), .02+wob(t, 1, .03)); P['gaze'] = (0, .12*(1-talk)); P['hand_r'], P['hand_l'] = R, L; return P

# ---- 奥の男性: 腰かけて串を整え, ときどき顔を上げる ------------------
def old(h, t):
    up = bump(t, 7.5, 13, 1.)+bump(t, 28, 32, 1.)+bump(t, 47, 53, 1.); w = np.sin(2*np.pi*t*24/T)*(1-up); P = dict(pelvis=A(-1.31, 1.52, .52), pyaw=.15, pitch=.26, spine=(.36-.06*up+.01*np.sin(2*np.pi*t*14/T), .10, .05+wob(t, 2, .02)), head=(.62+.10*up+wob(t, 1, .05), .02-.10*up+wob(t, 3, .03), .10+.04*up), gaze=(.12+.1*up, .05), knee=.05)
    for sd, sg in (('l', 1), ('r', -1)): P['foot_'+sd] = dict(pos=A(-1.31+sg*.14, 1.14, h.h('foot_'+sd)[2]), yaw=sg*.1)
    P['hand_l'] = hand((-1.16+.010*w, 1.13, .70), (-.62, -.72, .1), (-.35, .3, -.8), .75, (.6, .5), (.8, .4, -.4)); P['hand_r'] = hand((-1.36+.035*w, 1.12+.012*w, .71+.012*w), (.55, -.75, .1), (.35, .3, -.8), .8, (.7, .5), (-.8, .4, -.4)); return P

# ---- 歩く人 ----------------------------------------------------------
class Walk:
    """経路 [(時刻, x, y, 向き)]。歩幅に合わせて足を地面へ固定する"""
    def __init__(s, K, pace=1.32):
        t = A(*[k[0] for k in K]); s.fx, s.fy = PchipInterpolator(t, [k[1] for k in K]), PchipInterpolator(t, [k[2] for k in K]); s.K = K; s.t0, s.t1 = t[0], t[-1]; g = np.linspace(s.t0, s.t1, 1600); d = np.r_[0, np.cumsum(np.hypot(np.diff(s.fx(g)), np.diff(s.fy(g))))]; s.g, s.d = g, d; s.pace = pace
    def at(s, t):
        t = np.clip(t, s.t0, s.t1); e = .05; v = A(s.fx(min(t+e, s.t1))-s.fx(max(t-e, s.t0)), s.fy(min(t+e, s.t1))-s.fy(max(t-e, s.t0)))/(2*e); sp = np.hypot(*v); ph = np.interp(t, s.g, s.d)/s.pace; k = s.K; i = int(np.clip(np.searchsorted([q[0] for q in k], t, 'right')-1, 0, len(k)-2)); a = ss((t-k[i][0])/(k[i+1][0]-k[i][0])); return A(s.fx(t), s.fy(t)), k[i][3]*(1-a)+k[i+1][3]*a, sp, ph
def walker(h, W, t, seed=0, look=None, reach=None, lean=0., eat=0., hold=None, arms=None):
    pos, yaw, sp, ph = W.at(t); w = np.clip(sp/.55, 0, 1); w = w*w*(3-2*w); f = euler(yaw); st = W.pace/2; hz = h.h('pelvis')[2]; P = dict(pyaw=yaw+w*.10*np.sin(2*np.pi*ph)); c = A(pos[0], pos[1], 0); lag = A(0, 0, 0); amp = min(1, sp/1.0)
    P['pelvis'] = c+A(0, 0, hz-.012-w*(.022-.016*np.cos(4*np.pi*ph+.5)))+f@A(w*.018*np.sin(2*np.pi*ph), -.17*lean, -.02*lean)+f@A(wob(t, seed, .012)*(1-w), 0, 0); P['pitch'] = .03*w+.20*lean
    for sd, sg, o in (('l', 1, 0.), ('r', -1, .5)):
        u = (ph+o) % 1.; an = h.h('foot_'+sd)[2]; stance = .60
        if u < stance: q = u/stance; fwd = st*.60*(1-2*q)*1.; lift = 0; pit = -.30*(1-ss(q/.16))+.60*ss((q-.62)/.38); toe = -.45*ss((q-.68)/.32); zz = .075*ss((q-.62)/.38)
        else: q = (u-stance)/(1-stance); fwd = st*.60*(-1+2*ss(q)*.9+.2*q); pit = .60*(1-ss(q/.55))-.30*ss((q-.55)/.45); toe = -.45*(1-ss(q/.3)); zz = .075*(1-ss(q/.6))+.055*np.sin(np.pi*q)
        F0 = A(sg*.095, .03, an); F1 = A(sg*.075, .03-fwd*amp, an+zz*amp); F = F0*(1-w)+F1*w; P['foot_'+sd] = dict(pos=c+f@F, yaw=yaw+sg*.12, pitch=pit*w*amp, toe=toe*w*amp)
        sw = -np.cos(2*np.pi*(ph+o)-.3)*w*amp; S = h.h('upperarm_'+sd); L = (h.r['arm'+sd]['lu']+h.r['arm'+sd]['ll'])*(.965-.05*w); an_ = .06+.34*sw*(1 if sw > 0 else .75); hp = A(S[0]+sg*(.085+.01*w), -np.sin(an_)*L, S[2]-np.cos(an_)*L+.0); P['hand_'+sd] = hand(P['pelvis']*[1, 1, 0]+f@hp-A(0, 0, .02*w), f@A(sg*.05, -.12-.5*np.sin(an_), -1), f@A(-sg, .25, 0), .34, (.25, .25), f@A(sg*.35, 1, 0))
    P['spine'] = (.03+.03*w+.38*lean+.01*np.sin(2*np.pi*t*16/T+seed), -.10*w*np.sin(2*np.pi*ph)*1.2, 0); lk = look if look is not None else A(0, .05); P['head'] = (yaw+lk[0]+wob(t, seed+3, .03), lk[1]+wob(t, seed, .02), 0); P['gaze'] = (np.clip(lk[0]*.3, -.2, .2), .05)
    if reach:                                                # 手を世界座標の目標へ
        for sd, (a, H_) in reach.items():
            if a > 0: b = P['hand_'+sd]; P['hand_'+sd] = {k: b[k]*(1-a)+H_.get(k, b[k])*a for k in b}
    if hold: 
        sd, a, up = hold; sg = 1 if sd == 'l' else -1; ch = P['pelvis']+A(0, 0, .30)+f@A(sg*.17, -.27, 0); mo = P['pelvis']+f@A(sg*.055, -.215-.03*w, (h.jc['joint-mouth'][2] if 'joint-mouth' in h.jc else h.h('head')[2])-hz-.095); q = ch*(1-up)+mo*up; T_ = hand(q, f@A(-sg*.55, -.75, .30+.3*up), f@A(-sg*.8, .55, -.1), FIST, (.75, .55), f@A(sg*.45, .5, -.9)); b = P['hand_'+sd]; P['hand_'+sd] = {k: b[k]*(1-a)+T_[k]*a for k in b}; P['head'] = (P['head'][0], P['head'][1]+.10*up, 0)
    return P
PI = np.pi
W1 = Walk([(0, 10.5, -2.05, -PI/2), (6.6, 2.4, -1.75, -PI/2), (8.6, .55, -1.06, -PI*.94), (9.6, .27, -.90, -PI), (28.6, .27, -.90, -PI), (30.2, -.55, -1.35, -PI*.60), (39.0, -10.5, -2.1, -PI/2)])
W2 = Walk([(0, 11.6, -2.6, -PI/2), (7.4, 2.2, -2.2, -PI/2), (9.6, .02, -1.12, -PI*.9), (10.6, -.24, -.92, -PI), (28.2, -.24, -.92, -PI), (30.2, -1.35, -1.7, -PI*.58), (38.6, -11.0, -2.7, -PI/2)])
W3 = Walk([(0, -11.5, -1.9, PI/2), (6.6, -4.4, -1.8, PI/2), (8.4, -3.55, -1.32, PI*.95), (34.0, -3.55, -1.32, PI), (35.2, -3.0, -1.62, PI*.58), (38.0, -.32, -1.08, PI*.9), (39.0, -.05, -.90, PI), (51.6, -.05, -.90, PI), (53.0, .75, -1.45, PI*.6), (61.4, 11.5, -2.2, PI/2)])
W4 = Walk([(34.0, 11., -2.75, -PI/2), (43.6, .7, -2.35, -PI/2), (53.6, -10.8, -2.6, -PI/2)])
def rs(pos, sd='r', fist=False): sg = 1 if sd == 'l' else -1; return hand(pos, (sg*-.15, 1, .08), (sg*1., .15, .1) if fist else (0, .1, 1), FIST if fist else .25, (.75, .55) if fist else (.2, .2), (-sg*.5, -.5, -.8))
def eatc(t, t0, t1): return sum(bump(t, a, a+.9, .45) for a in np.arange(t0, t1, 3.4))
def guest1(h, t):
    lk = keys(t, [(0, A(.25, .05)), (6, A(-.35, .05)), (9.5, A(-.10, .38)), (11, A(.12, .10)), (13.5, A(.10, .32)), (16, A(.0, .40)), (18.5, A(.10, .20)), (22, A(-.35, .12)), (26, A(.15, .10)), (28, A(-.45, .05)), (30.5, A(.1, .10)), (39, A(0, .05))], False)
    pt = bump(t, 10.2, 11.4, .5); pay = bump(t, 11.6, 13.1, .75); tk = bump(t, 18.3, 20.2, .8)*(1 if t < 20.3 else 1-ss((t-20.2)/.6)); P = walker(h, W1, t, 1, lk, dict(l=(max(pay, 0), rs(A(.15, -.05, 1.095), 'l')), r=(max(pt, 0), hand(A(.52, -.34, 1.16), (.35, 1, -.35), (.2, -.3, -1), (.05, .9, .95, 1), (.6, .5), (-.6, -.4, -.7)))) if t < 16 else dict(r=(tk, rs(A(.22, -.035, 1.110), 'r', True))), .85*max(pay, tk, .4*pt), hold=('r', ss((t-20.0)/.9), np.clip(eatc(t, 22.4, 38), 0, 1)) if t > 20. else None); return P
def guest2(h, t):
    lk = keys(t, [(0, A(-.25, .02)), (7, A(-.40, .05)), (10.5, A(.15, .35)), (13, A(-.35, .12)), (16.5, A(-.05, .34)), (20.5, A(-.30, .15)), (23.5, A(.10, .30)), (26, A(.05, .15)), (28, A(.35, .05)), (31, A(-.3, .1)), (39, A(0, .05))], False)
    tk = bump(t, 24.5, 26.4, .8)*(1 if t < 26.5 else 1-ss((t-26.4)/.6)); return walker(h, W2, t, 5, lk, dict(r=(tk, rs(A(-.015, -.045, 1.110), 'r', True))), .85*tk, hold=('r', ss((t-26.2)/.9), np.clip(eatc(t, 29.6, 38), 0, 1)) if t > 26.2 else None)
def guest3(h, t):
    lk = keys(t, [(0, A(.0, .05)), (8.5, A(.1, .30)), (13, A(-.25, .10)), (18, A(.15, .32)), (24, A(.3, .05)), (29, A(-.1, .28)), (33, A(.45, .05)), (38.5, A(-.1, .32)), (40.5, A(.05, .10)), (44, A(.12, .36)), (47.5, A(.05, .16)), (50.5, A(0, .25)), (53, A(.1, .1)), (61, A(0, .05))], False)
    pay = bump(t, 40.6, 42.1, .75); tk = bump(t, 47.1, 49.0, .8)*(1 if t < 49.1 else 1-ss((t-49.0)/.6)); return walker(h, W3, t, 8, lk, dict(l=(pay, rs(A(-.01, -.06, 1.095), 'l')), r=(tk, rs(A(.06, -.045, 1.110), 'r', True))), .9*max(pay, tk)+.5*bump(t, 50.4, 51.0, .5), hold=('r', ss((t-48.8)/.9), 0.) if t > 48.8 else None)
def guest4(h, t):
    lk = keys(t, [(34, A(0, .08)), (40, A(.5, .05)), (45, A(.95, .05)), (48, A(.4, .05)), (54, A(0, .08))], False); return walker(h, W4, t, 11, lk)
SPAN = dict(woman=(0, T), cook=(0, T), old=(0, T), guest1=(0, 39), guest2=(0, 38.6), guest3=(0, 61.4), guest4=(34, 53.6))
FN = dict(woman=woman, cook=cook, old=old, guest1=guest1, guest2=guest2, guest3=guest3, guest4=guest4)

# ---- 持つ物の動き ----------------------------------------------------
def ingrip(h, RX, sd, dy, tilt=0., pinch=False):
    """握った手から見た物の位置と向き。dy: 握る所から物の原点までのずれ"""
    p, F = h.grip(sd, RX); th = F[:, 2]*(1 if sd == 'r' else -1); f, n = F[:, 0], F[:, 1]
    if pinch: y = nrm(f*.80+n*.35+th*.10); p = p+f*.028
    else: y = nrm(th*np.cos(tilt)+f*np.sin(tilt))
    return frame(p-y*dy, y, n)
def lerpf(a, b, k):
    if k <= 0: return a
    if k >= 1: return b
    qa, qb = quat(a[1]), quat(b[1]); qb = qb if qa@qb > 0 else -qb; q = nrm(qa*(1-k)+qb*k); x, y, z, w = q; R = A(1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w), 2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w), 2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)).reshape(3, 3); return a[0]*(1-k)+b[0]*k, R
def props(hs, RX, t):
    """t の時の物: 名前 → (位置, 回転, 見えるか)"""
    o = {}; C, W = hs['cook'], hs['woman']; h_ = lambda n, sd, *a, **k: ingrip(hs[n], RX[n], sd, *a, **k); o['bundle'] = (*h_('cook', 'l', -.02, .1), 1)
    def sale(n, t0, g, back):
        r = REST[n]; w = h_('woman', 'r', .035, .35); 
        if t < t0+1.45: a = (*r, 1)
        elif t < t0+4.45: a = (*lerpf(r, w, ss((t-t0-1.45)/.45)), 1)
        elif t < SPAN[g][1]-.2: a = (*lerpf(w, h_(g, 'r', -.030, .30), ss((t-t0-4.45)/.45)), 1)
        else: a = (*r, 0)
        if back and t >= back+.5:                              # 焼き手が鉄板から皿へ移す
            q = h_('cook', 'r', .0, pinch=True); a = (*(lerpf(GRILL[n], q, ss((t-back-.5)/.3)) if t < back+2.9 else lerpf(q, r, ss((t-back-2.9)/.3))), 1)
        return a
    o['geso'] = sale('geso', 15.6, 'guest1', None if t < 40 else 42.4); o['sugata'] = sale('sugata', 21.8, 'guest2', None if t < 38.4 else 38.0); o['ika'] = sale('ika', 44.4, 'guest3', None) if t < 59.3 else (*REST['ika'], int(t > 60.1))
    b = REST['brush']
    for t0 in (12.4, 48.0):
        if t0+.45 < t < t0+7.4: q = h_('cook', 'r', -.02, pinch=True); b = lerpf(lerpf(REST['brush'], q, ss((t-t0-.45)/.3)), REST['brush'], ss((t-t0-7.1)/.3))
    o['brush'] = (*b, 1); v = (*REST['bill'], 0)
    for t0, g in ((11.6, 'guest1'), (40.6, 'guest3')):
        if t0-.1 < t < t0+3.2:
            def fl(n, sd): p, F = hs[n].grip(sd, RX[n]); return p+F[:, 0]*.075-F[:, 1]*.004, np.stack([F[:, 0], F[:, 2], -F[:, 1]], 1)
            v = (*lerpf(fl(g, 'l'), fl('woman', 'l'), ss((t-t0-1.35)/.4)), 1)
    o['grill'] = (np.zeros(3), np.eye(3), 1); o['bill'] = v; tn = {}
    for t0, j in [(1., 2), (3.6, 5), (6.2, 8), (8.8, 11), (22.6, 2), (25.2, 5), (27.8, 8), (33.2, 11), (57.4, 5), (59.8, 8)]: tn[j] = tn.get(j, 0)+np.pi*ss((t-t0-.5)/1.0)
    for j in TURN: a = tn.get(j, 0); up = .016*np.sin(np.pi*(a/np.pi % 1)); y = nrm(A(-.02, -1, -.0)); p, F = frame((TX(j)+.004, .455+.15+.085, .9415+up), y); o[f'turn{j}'] = (p, rot(y, a)@F, 1)
    return o
def solve(hs, t):
    RX = {}
    for n, h in hs.items(): a, b = SPAN[n]; RX[n] = h.pose(FN[n](h, float(np.clip(t, a, b))))
    return RX, props(hs, RX, t)
def on(n, t): return SPAN[n][0] <= t <= SPAN[n][1]
def export(hs, out, extra=None):
    """15コマ/秒の骨の回転を int16 で書き出す"""
    N = int(T*FPS); names = list(hs); Q = {n: np.zeros((N, H.NB, 4)) for n in names}; X = {n: np.zeros((N, 3)) for n in names}; pr = {}
    for i in range(N):
        t = i/FPS; RX, po = solve(hs, t)
        for n in names:
            R, x = RX[n]; X[n][i] = x[H.BI['pelvis']]
            for b, k in H.BI.items(): p = H.PAR[b]; q = quat(R[H.BI[p]].T@R[k] if p else R[k]); Q[n][i, k] = -q if i and q@Q[n][i-1, k] < 0 else q
        for k, (p, R, v) in po.items():
            d = pr.setdefault(k, []); q = quat(R); q = -q if d and q@d[-1][3:7] < 0 else q; d.append(np.r_[p, q, v])
    buf, meta, off = [], dict(T=T, fps=FPS, frames=N, bones=H.BONES, parent=[H.BI[H.PAR[b]] if H.PAR[b] else -1 for b in H.BONES], actors={}, props={}), 0
    def put(a): nonlocal off; a = np.round(np.clip(a, -1, 1)*32767).astype('<i2').ravel(); buf.append(a); o = off; off += len(a); return o
    for n in names:
        tr = {}
        for k, b in enumerate(H.BONES): q = Q[n][:, k]; mv = np.abs(q-q[0]).max() > .002; tr[b] = [put(q) if mv else put(q[:1]), int(mv)]
        meta['actors'][n] = dict(rot=tr, pos=put(X[n]/16), span=SPAN[n])
    for k, d in pr.items(): d = np.array(d); meta['props'][k] = dict(pos=put(d[:, :3]/16), rot=put(d[:, 3:7]), vis=[int(v) for v in d[:, 7]] if d[:, 7].min() < 1 else 1)
    if extra: meta['game'] = extra(put)
    np.concatenate(buf).tofile(out+'/anim.bin'); json.dump(meta, open(out+'/anim.json', 'w'), separators=(',', ':')); print('anim', off*2/1e6, 'MB', len(names)); return Q, X, pr
