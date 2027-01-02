"""ゲーム用の動き。店の人とお客さんの, 短い動きと姿勢を別々に焼いて, 画面の側でつなぐ。お客さんは原点で -Y を向く"""
import numpy as np, json
import human as H, anim as N
from anim import A, hand, hkeys, keys, bump, ss, FIST, PINCH, frame, ingrip
FPS = 15; PI = np.pi
SLOT = [.930, .811, .692, .573, .454, .335]; SY, SZ = .565, .925      # 鉄板の6か所(画面の左から)
HOLD = .195                                                           # いかの原点から, 串の握る所まで
def lw(T): return lambda t, s, k: sum(np.sin(2*PI*t*n/T+s*(i*2.1+1))*w for i, (n, w) in enumerate(((1, .6), (2, .4))))*k
# ---- 女性 ------------------------------------------------------------
WX = .02
def wbase(sd): sg = 1 if sd == 'l' else -1; return hand((WX+sg*.185, .815, .945), (sg*.10, -.90, -.42), (-sg*.05, -.3, -1), (.45, .5, .55, .6), (.3, .3), (sg*.05, 1., 0))
def wpose(h, t, T, lean=0., bow=0., look=(0, .05), L=None, R=None, yaw=0., wob=True):
    w = lw(T) if wob else (lambda *a: 0.); P = dict(pelvis=A(WX+w(t, 1, .010), .985-.055*lean+.05*bow, h.h('pelvis')[2]-.020-.03*lean), pyaw=yaw+w(t, 4, .03), pitch=.05+.24*lean+.34*bow, spine=(.05+.44*lean+.42*bow+.008*np.sin(2*PI*t/T*2), yaw*.8+look[0]*.18+w(t, 2, .03), w(t, 6, .02)), head=(yaw+look[0]+w(t, 3, .03), look[1]-.04*lean+.60*bow, .02+w(t, 5, .03)), gaze=(0, .05), **{f'foot_{s}': dict(pos=A(WX+sg*.1, 1.06, h.h('foot_'+s)[2]), yaw=sg*.15) for s, sg in (('l', 1), ('r', -1))})
    P['hand_l'] = L or wbase('l'); P['hand_r'] = R or wbase('r'); return P
def w_idle(h, t): lk = keys(t, [(0, A(.35, .05)), (1.8, A(.30, .03)), (2.6, A(.70, .34)), (4.0, A(.62, .30)), (4.8, A(.20, .02)), (6.2, A(-.15, .04)), (7.2, A(.30, .05))], False) if t < 7.2 else A(.35-.05*(8-t)/.8, .05); return wpose(h, t, 8., look=lk)
take = lambda: hand((.315, .560, 1.095), (.55, -.80, .10), (-.35, -.1, -.9), FIST, (.7, .5), (.75, .5, -.5)); give = lambda: hand((.345, .215, 1.135), (.28, -1, .20), (-.9, .25, -.35), FIST, (.7, .5), (.8, .5, -.4))
def w_take(h, t): return wpose(h, 0, 8., lean=.35, yaw=.22, look=(.35, .30), L=take(), wob=False)
def w_give(h, t): return wpose(h, 0, 8., lean=.95, yaw=.16, look=(.28, .06), L=give(), wob=False)
def w_bag(h, t): return wpose(h, 0, 8., lean=.62, yaw=.20, look=(.30, .22), L=hand((.335, .375, 1.300), (.45, -.85, .05), (-.75, -.1, -.5), FIST, (.7, .5), (.8, .5, -.4)), R=hand((.215, .445, 1.195), (.75, -.55, -.25), (.25, -.15, -1), PINCH, (.6, .4), (-.6, .6, -.5)), wob=False)      # 袋の口を広げて持つ
def w_bagout(h, t): return wpose(h, 0, 8., lean=.95, yaw=.16, look=(.28, .06), L=hand((.335, .270, 1.285), (.28, -1, .10), (-.9, .25, -.35), FIST, (.7, .5), (.8, .5, -.4)), wob=False)
def w_recv(h, t): return wpose(h, 0, 8., lean=.95, yaw=.16, look=(.28, .12), L=hand((.345, .215, 1.110), (.28, -1, .10), (-.15, .15, 1), (.25, .22, .25, .3), (.3, .2), (.8, .4, -.6)), wob=False)      # 手のひらを上に: お代を受け取る, お釣りをわたす
def w_bow(h, t): b = bump(t, .15, 1.35, .55); f = lambda sg: hand((WX+sg*.055, .735+.03*b, .955-.02*b), (-sg*.25, -.45, -.85), (0, .9, -.4), (.2, .22, .25, .3), (.2, .2), (sg*.9, .6, 0)); k = ss(t/.4)*(1-ss((t-1.7)/.4)); m = lambda a, c: {q: a[q]*(1-k)+c[q]*k for q in a}; return wpose(h, 0, 8., bow=1.05*b, look=(.35*(1-k)+.30*k, .05), L=m(wbase('l'), f(1)), R=m(wbase('r'), f(-1)), wob=False)
def w_nod(h, t): return wpose(h, 0, 8., bow=.34*bump(t, .1, .55, .4), look=(.35, .05), wob=False)
def w_wave(h, t):
    a = [(0, wbase('r')), (.5, hand((WX-.235, .60, 1.30), (-.1, -.55, .8), (.05, -1, -.4), .18, (.1, .1), (-.8, .5, -.6))), (.8, hand((WX-.185, .58, 1.27), (-.1, -.85, .5), (.05, -1, -.9), .22, (.1, .1), (-.8, .5, -.6))), (1.1, hand((WX-.235, .60, 1.30), (-.1, -.55, .8), (.05, -1, -.4), .18, (.1, .1), (-.8, .5, -.6))), (1.4, hand((WX-.185, .58, 1.27), (-.1, -.85, .5), (.05, -1, -.9), .22, (.1, .1), (-.8, .5, -.6))), (2.1, wbase('r'))]; R = {k: keys(t, [(b, c[k]) for b, c in a], False) if t < 2.1 else a[-1][1][k] for k in a[0][1]}; return wpose(h, 0, 8., look=(.35, .0), R=R, wob=False)
# ---- 焼き手: 鉄板の左はしに立ち, トングで返す --------------------------
CX = 1.285
def cbody(h, t, R, far=0., wob=True, talk=0.):
    w = lw(8.) if wob else (lambda *a: 0.); tw = -.10-.42*far; P = dict(pelvis=A(CX-.05*far+w(t, 2, .010), 1.13-.05*far, h.h('pelvis')[2]-.035), pyaw=-.12-.22*far+w(t, 7, .03), pitch=.24+.10*far, foot_l=dict(pos=A(CX+.13, 1.20, h.h('foot_l')[2]), yaw=.10), foot_r=dict(pos=A(CX-.13, 1.17, h.h('foot_r')[2]), yaw=-.25)); P['spine'] = (.34+.22*far+.008*np.sin(2*PI*t/8*2), tw, .04+.10*far); P['head'] = (-.42-.42*far+w(t, 3, .03)+.1*talk, .62-.10*far-.35*talk+w(t, 4, .03), .02); P['gaze'] = (0, .10); P['hand_r'] = R
    P['hand_l'] = hand((CX+.035+w(t, 3, .010), .700+w(t, 5, .008), 1.075+w(t, 1, .008)), (-.62, -.72, -.10), (-.62, .55, -.10), FIST, (.75, .55), (.6, .8, -.6)); return P
REST = lambda t=0., w=None: hand((1.065+(w(t, 2, .012) if w else 0), .735, 1.120+(w(t, 4, .010) if w else 0)), (-.25, -.72, -.62), (.75, -.25, -.50), PINCH, (.75, .5), (-.6, .8, -.3))
def c_idle(h, t): return cbody(h, t, REST(t, lw(8.)), .0, talk=bump(t, 4.2, 5.8, .8))
def c_nod(h, t): P = cbody(h, 0, REST(), 0., False); y, p, r = P['head']; P['head'] = (y-.20*bump(t, .1, 1.1, .3), p-.15*bump(t, 0, 1.2, .3)+.22*abs(np.sin(2*PI*t*1.1))*bump(t, .1, 1.1, .3), r); return P
def c_no(h, t): P = cbody(h, 0, REST(), 0., False); y, p, r = P['head']; P['head'] = (y-.15+.15*(1-bump(t, .1, 1.5, .3))+.26*np.sin(2*PI*t*1.5)*bump(t, .1, 1.5, .3), p, r+.08*bump(t, .1, 1.5, .3)); return P
# ---- 遊ぶ人の右手(画面の手前から出る)。腕だけを映す ------------------
def me(h, x, R): P = dict(pelvis=A(x+.245, 1.555, h.h('pelvis')[2]-.20), pyaw=.10, pitch=.34, spine=(.30, .10, 0), head=(0, 0, 0), gaze=(0, 0), hand_r=R, hand_l=hand((x+.50, 1.25, .95), (0, -1, 0), (0, 0, -1), .5, (.5, .4), (.6, .6, -.5))); [P.__setitem__(f'foot_{sd}', dict(pos=A(x+.245+sg*.13, 1.58, h.h('foot_'+sd)[2]), yaw=0)) for sd, sg in (('l', 1), ('r', -1))]; return P
def mhand(x, dz, tw=0.): return hand((x-.004, .790, 1.050+dz), (.04, -.86, -.50), H.rot((0, -1, 0), tw)@A(.10, 0, -.95), PINCH, (.75, .5), (-.9, .3, .1))
def mpress(k): return lambda h, t: me(h, SLOT[k], mhand(SLOT[k], 0.))
def mlift(k): return lambda h, t: me(h, SLOT[k], mhand(SLOT[k], .085, -.5))
def m_rest(h, t): return me(h, .36+.006*np.sin(2*PI*t/4), hand((.34, 1.03, 1.005+.006*np.sin(2*PI*t/4)), (.10, -.90, -.30), (.35, .1, -.9), PINCH, (.75, .5), (-.9, .3, -.2)))
# ---- お客さん --------------------------------------------------------
STAND = N.Walk([(0, 0, 0, 0), (100, 0, 1e-6, 0)]); GO = N.Walk([(0, 0, 0, 0), (20, 0, -24., 0)]); STEP = 1.32/1.2       # 1.2 m/秒, 1歩きが 1.1 秒
def g_idle(seed): return lambda h, t: N.walker(h, STAND, t, seed, keys(t, [(0, A(.05, .10)), (2.2, A(.02, .22)), (3.4, A(-.34, .06)), (4.8, A(-.28, .04)), (5.8, A(.24, .10)), (7.0, A(.05, .24)), (8, A(.05, .10))], False))
def g_walk(h, t): P = N.walker(h, GO, 5*STEP+t, 0, A(0, .06)); y = GO.at(5*STEP+t)[0][1]; P['pelvis'] = P['pelvis']-A(0, y, 0); [P.__setitem__(k, {**P[k], 'pos': P[k]['pos']-A(0, y, 0)}) for k in ('hand_l', 'hand_r', 'foot_l', 'foot_r')]; return P
def g_imp(h, t):                                                    # 待ちくたびれて腕の時計を見る
    a = bump(t, .4, 2.4, .8); z = h.h('pelvis')[2]; P = N.walker(h, STAND, t, 2, A(.22*a-.25*bump(t, 3.0, 3.6, .3), .08+.42*a), dict(l=(a, hand((.045, -.26, z+.335), (-1, -.12, .05), (.1, -.25, -1), .55, (.5, .4), (.8, .2, -.7))))); f = P['foot_r']; k = max(0, np.sin(2*PI*t*2.5)); P['foot_r'] = {**f, 'pitch': -.30*k*(1-a*.3)}; P['spine'] = (P['spine'][0], .08*np.sin(2*PI*t/4), .05*np.sin(2*PI*t/4)); return P
def g_reach(h, t): return N.walker(h, STAND, 0, 0, A(-.05, .22), dict(r=(1., hand((-.06, -.52, 1.13), (.15, -1, .10), (.95, -.1, .1), FIST, (.75, .55), (-.5, .5, -.8)))), .9)
def g_pay(h, t): return N.walker(h, STAND, 0, 0, A(.05, .24), dict(l=(1., hand((.04, -.52, 1.13), (-.15, -1, .06), (-.25, .1, -1), (.55, .6, .7, .8), (.6, .5), (.5, .5, -.8)))), .9)      # お金を出す, お釣りを受け取る
def g_bagh(h, t): S = h.h('upperarm_r'); L = h.r['armr']['lu']+h.r['armr']['ll']; return N.walker(h, STAND, 0, 0, A(0, .08), dict(r=(1., hand((S[0]-.085, -.085, S[2]-.955*L-.012), (.05, -.30, -1), (1, -.10, 0), FIST, (.75, .55), (-.5, .9, .1)))))      # 袋をさげる
def g_hold(h, t): return N.walker(h, STAND, 0, 0, A(0, .08), hold=('r', 1., 0.))
def g_eat(h, t): return N.walker(h, STAND, 0, 0, A(0, .02), hold=('r', 1., .10))
def g_happy(h, t):                                                  # ひと口食べて, うなずいて, 空いた手を上げる
    e = .12*bump(t, .0, .55, .45); j = bump(t, .85, 1.6, .6); P = N.walker(h, STAND, 0, 0, A(0, .10+.16*abs(np.sin(2*PI*t*1.3))*bump(t, .9, 1.9, .3)), dict(l=(j, hand((.24, -.20, 1.34), (.1, -.35, 1), (-.2, -1, -.2), .22, (.1, .1), (.8, .4, -.5)))), hold=('r', 1., e)); P['pelvis'] = P['pelvis']+A(0, 0, -.018+.018*np.cos(2*PI*t*1.3*2))*j; return P
def g_angry(h, t):                                                  # 身を乗り出して, 手をふりながら文句を言う
    k = ss(t/.6)*(1-ss((t-1.9)/.6)); s = np.sin(2*PI*t*2.2); P = N.walker(h, STAND, 0, 0, A(.22*np.sin(2*PI*t*1.3)*k, .02), dict(l=(k, hand((.17, -.40+.03*s, 1.20+.055*s), (-.15, -1, .25), (-.2, -.1, -1), (.05, .95, .98, 1), (.6, .5), (.8, .4, -.5)))), .55*k, hold=('r', 1., -.35*k)); P['pelvis'] = P['pelvis']+A(.012*np.sin(2*PI*t*2.6), 0, 0)*k; return P
CLIPS = dict(woman=dict(idle=(w_idle, 8., 1), take=(w_take, 0, 0), give=(w_give, 0, 0), bag=(w_bag, 0, 0), bagout=(w_bagout, 0, 0), recv=(w_recv, 0, 0), bow=(w_bow, 2.1, 0), nod=(w_nod, 1.1, 0), wave=(w_wave, 2.1, 0)),
    cook=dict(idle=(c_idle, 8., 1), nod=(c_nod, 1.3, 0), no=(c_no, 1.7, 0)), me=dict(rest=(m_rest, 4., 1), **{f'press{k}': (mpress(k), 0, 0) for k in range(6)}, **{f'lift{k}': (mlift(k), 0, 0) for k in range(6)}),
    **{f'guest{i}': dict(idle=(g_idle(i), 8., 1), walk=(g_walk, STEP, 1), imp=(g_imp, 4., 1), reach=(g_reach, 0, 0), pay=(g_pay, 0, 0), bagh=(g_bagh, 0, 0), hold=(g_hold, 0, 0), eat=(g_eat, 0, 0), happy=(g_happy, 2.2, 0), angry=(g_angry, 2.5, 0)) for i in range(1, 7)})
GRIP = dict(tongs=('cook', 'r', -.060, 0., True), bundle=('cook', 'l', -.02, .1, False), give=('woman', 'l', 0., .35, False), eat=('guest1', 'r', 0., .30, False), wl=('woman', 'l', 0., 0., False), gr=('guest1', 'r', 0., 0., False), gl=('guest1', 'l', 0., 0., False), wm=('woman', 'l', 0., 0., True), gm=('guest1', 'l', 0., 0., True))      # wl・gr・gl: 握った手の中, wm・gm: 指先(お金)
def local(h, n, sd, dy, tilt, pinch):
    """握った物の, 手の骨から見た位置と向き"""
    RX = h.pose(CLIPS[n]['idle'][0](h, 0.)); p, R = ingrip(h, RX, sd, dy, tilt, pinch); i = H.BI['hand_'+sd]; Rb, X = RX[0][i], RX[1][i]; return [*(Rb.T@(p-X)).tolist(), *H.quat(Rb.T@R).tolist()]
def export(hs, put, fps=FPS):
    """put(配列) → 位置。動かない骨は1コマだけにする"""
    M = dict(fps=fps, slot=SLOT, sy=SY, sz=SZ, hold=HOLD, clips={}, grip={})
    for n, C in CLIPS.items():
        h = hs['cook' if n == 'me' else n]; M['clips'][n] = {}
        for c, (fn, T, loop) in C.items():
            K = max(1, int(round(T*fps))); ts = np.arange(K)*(T/K) if loop else np.linspace(0, T, K); Q = np.zeros((K, H.NB, 4)); X = np.zeros((K, 3))
            for i, t in enumerate(ts):
                R, x = h.pose(fn(h, float(t))); X[i] = x[H.BI['pelvis']]
                for b, k in H.BI.items(): p = H.PAR[b]; q = H.quat(R[H.BI[p]].T@R[k] if p else R[k]); Q[i, k] = -q if i and q@Q[i-1, k] < 0 else q
            tr = []
            for k in range(H.NB): q = Q[:, k]; mv = K > 1 and np.abs(q-q[0]).max() > .003; tr += [put(q) if mv else put(q[:1]), int(mv)]      # 骨の順に [位置, 動くか]
            M['clips'][n][c] = dict(n=K, T=T, loop=loop, rot=tr, pos=put(X/16))
    for k, (n, *a) in GRIP.items(): M['grip'][k] = dict(bone='hand_'+a[0], x=local(hs[n], n, *a))
    return M
