// 建物用の頂点バッファと、壁・屋根・窓をまとめて描く1つの材質
import * as THREE from 'three';
import { U } from './util.js';

// 壁と屋根の素材（bwall.webp の並び順）: [横m, 縦m, 凹凸の深さm, 粗さ]
export const M = { stucco: 0, line: 1, brick: 2, stone: 3, wood: 4, plain: 5, tile: 6, alc: 7, conc: 8, panel: 9, kaku: 10, tin: 11, clap: 12, block: 13, slate: 14, kawara: 15, ftile: 16, seam: 17, deck: 18, sheet: 19, ashlar: 20, plaster: 21, brick2: 22, rib: 23, flat: 24 };
const SZ = [[1.8, 1.8, .003, .93], [1.96, 1.96, .006, .85], [1.99, 1.99, .008, .85], [2, 2, .010, .86], [1.2, 1.2, .010, .72], [1.82, 1.82, .006, .82], [1, 1, .004, .42], [1.8, 1.8, .008, .88], [2.71, 2.71, .004, .82], [1.82, 1.82, .008, .5], [2, 2, .022, .5], [1.8, 1.8, .018, .7], [1.82, 1.82, .02, .85], [1.6, 1.6, .008, .92], [1.82, 1.82, .008, .82], [2.12, 1.88, .05, .5], [1.84, 1.68, .02, .55], [1.82, 1.82, .03, .42], [2, 2, .13, .5], [2.4, 2.4, .003, .9], [2, 2, .008, .8], [2, 2, .003, .92], [1.8, 1.8, .006, .8], [1.8, 1.8, .012, .5]];
// 開口部など、式で描く面
export const T = { slide: 64, fix: 65, frost: 66, shut: 67, glass: 68, office: 69, door: 70, sdoor: 71, roll: 72, dock: 73, gpanel: 74, bars: 75, ac: 76, lamp: 77, louver: 78, plain: 79, sign: 80, hang: 81 };

export class Geo {
  constructor(n = 2048) { this.n = 0; this.m = 0; this.cap = n; this.icap = n * 2; this.p = new Float32Array(n * 3); this.o = new Int8Array(n * 4); this.c = new Uint8Array(n * 4); this.t = new Float32Array(n * 2); this.k = new Uint8Array(n * 4); this.w = new Uint16Array(n * 2); this.i = new Uint32Array(n * 2); this.col(1, 1, 1); this.K = 24; this.S = 0; this.A = 0; this.B = 0; this.W = 0; this.H = 0; this.D = 90; }
  grow(k) { if (this.n + k > this.cap) { const c = this.cap = Math.max(this.cap * 2, this.n + k); for (const [f, s, T_] of [['p', 3, Float32Array], ['o', 4, Int8Array], ['c', 4, Uint8Array], ['t', 2, Float32Array], ['k', 4, Uint8Array], ['w', 2, Uint16Array]]) { const a = new T_(c * s); a.set(this[f]); this[f] = a; } } if (this.m + k * 3 > this.icap) { this.icap = Math.max(this.icap * 2, this.m + k * 3); const a = new Uint32Array(this.icap); a.set(this.i); this.i = a; } }
  col(r, g, b) { this.r = Math.sqrt(r < 0 ? 0 : r > 1 ? 1 : r) * 255; this.g = Math.sqrt(g < 0 ? 0 : g > 1 ? 1 : g) * 255; this.b = Math.sqrt(b < 0 ? 0 : b > 1 ? 1 : b) * 255; return this; }
  c3(c, k = 1) { return this.col(c[0] * k, c[1] * k, c[2] * k); }
  mat(K, S = 0, A = 0, B = 0, W = 0, H = 0) { this.K = K; this.S = S & 255; this.A = A; this.B = B; this.W = W; this.H = H; return this; }
  v(x, y, z, nx, ny, nz, u, v) { const n = this.n++, a = n * 3, b = n * 4, c = n * 2; this.p[a] = x; this.p[a + 1] = y; this.p[a + 2] = z; this.o[b] = nx * 127; this.o[b + 1] = ny * 127; this.o[b + 2] = nz * 127; this.c[b] = this.r; this.c[b + 1] = this.g; this.c[b + 2] = this.b; this.c[b + 3] = this.D; this.t[c] = u; this.t[c + 1] = v; this.k[b] = this.K; this.k[b + 1] = this.S; this.k[b + 2] = this.A; this.k[b + 3] = this.B; this.w[c] = this.W; this.w[c + 1] = this.H; return n; }
  // 表から見て反時計回りの4点。t は 8 個の数（各点の u,v）
  quad(a, b, c, d, t) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2]; let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    this.grow(4); const o = this.n; if (!t) { const L = Math.hypot(ux, uy, uz), H = Math.hypot(wx, wy, wz); t = [0, 0, L, 0, L, H, 0, H]; } this.v(a[0], a[1], a[2], nx, ny, nz, t[0], t[1]); this.v(b[0], b[1], b[2], nx, ny, nz, t[2], t[3]); this.v(c[0], c[1], c[2], nx, ny, nz, t[4], t[5]); this.v(d[0], d[1], d[2], nx, ny, nz, t[6], t[7]); this.tri3(o, o + 1, o + 2); this.tri3(o, o + 2, o + 3); return this;
  }
  tri(a, b, c, t) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2]; let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; this.grow(3); const o = this.n; t ||= [0, 0, 1, 0, .5, 1]; this.v(a[0], a[1], a[2], nx, ny, nz, t[0], t[1]); this.v(b[0], b[1], b[2], nx, ny, nz, t[2], t[3]); this.v(c[0], c[1], c[2], nx, ny, nz, t[4], t[5]); this.tri3(o, o + 1, o + 2); return this; }
  tri3(a, b, c) { this.i[this.m++] = a; this.i[this.m++] = b; this.i[this.m++] = c; }
  // 壁の枠 e（始点・右向き・外向き）の上に置く面。 s=右へ, o=外へ, y=高さ, v0=模様の高さの基準
  face(e, s0, s1, y0, y1, o = 0, v0 = 0, u0 = 0) { const X = e.x + e.nx * o, Z = e.z + e.nz * o; this.grow(4); const n = this.n, ax = X + e.tx * s0, az = Z + e.tz * s0, bx = X + e.tx * s1, bz = Z + e.tz * s1; this.v(ax, y0, az, e.nx, 0, e.nz, s0 + u0, y0 - v0); this.v(bx, y0, bz, e.nx, 0, e.nz, s1 + u0, y0 - v0); this.v(bx, y1, bz, e.nx, 0, e.nz, s1 + u0, y1 - v0); this.v(ax, y1, az, e.nx, 0, e.nz, s0 + u0, y1 - v0); this.tri3(n, n + 1, n + 2); this.tri3(n, n + 2, n + 3); return this; }
  // 開口部: 面の中の座標は左下が 0,0
  open(e, s, y, w, h, o, K, S, A = 0, B = 0) { const X = e.x + e.nx * o, Z = e.z + e.nz * o; this.mat(K, S, A, B, Math.round(w * 100), Math.round(h * 100)); this.grow(4); const n = this.n, ax = X + e.tx * s, az = Z + e.tz * s, bx = ax + e.tx * w, bz = az + e.tz * w; this.v(ax, y, az, e.nx, 0, e.nz, 0, 0); this.v(bx, y, bz, e.nx, 0, e.nz, w, 0); this.v(bx, y + h, bz, e.nx, 0, e.nz, w, h); this.v(ax, y + h, az, e.nx, 0, e.nz, 0, h); this.tri3(n, n + 1, n + 2); this.tri3(n, n + 2, n + 3); return this; }
  // 枠 e に沿った箱。f: 1前 2左 4右 8上 16下 32後ろ
  box(e, s0, s1, o0, o1, y0, y1, f = 15, v0 = y0) {
    const P = (s, o, y) => [e.x + e.tx * s + e.nx * o, y, e.z + e.tz * s + e.nz * o], a = y0 - v0, b = y1 - v0;
    if (f & 1) this.face(e, s0, s1, y0, y1, o1, v0); if (f & 32) this.quad(P(s1, o0, y0), P(s0, o0, y0), P(s0, o0, y1), P(s1, o0, y1), [s1, a, s0, a, s0, b, s1, b]);
    if (f & 2) this.quad(P(s0, o0, y0), P(s0, o1, y0), P(s0, o1, y1), P(s0, o0, y1), [o0, a, o1, a, o1, b, o0, b]); if (f & 4) this.quad(P(s1, o1, y0), P(s1, o0, y0), P(s1, o0, y1), P(s1, o1, y1), [o1, a, o0, a, o0, b, o1, b]);
    if (f & 8) this.quad(P(s0, o1, y1), P(s1, o1, y1), P(s1, o0, y1), P(s0, o0, y1), [s0, o1, s1, o1, s1, o0, s0, o0]); if (f & 16) this.quad(P(s0, o0, y0), P(s1, o0, y0), P(s1, o1, y0), P(s0, o1, y0), [s0, o0, s1, o0, s1, o1, s0, o1]); return this;
  }
  // 2点を結ぶ角棒（4面）
  bar(a, b, r, r2 = r) { let dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l; let ux = 0, uy = 1, uz = 0; if (Math.abs(dy) > .9) { ux = 1; uy = 0; } let sx = dy * uz - dz * uy, sy = dz * ux - dx * uz, sz = dx * uy - dy * ux; const m = Math.hypot(sx, sy, sz); sx /= m; sy /= m; sz /= m; const tx = sy * dz - sz * dy, ty = sz * dx - sx * dz, tz = sx * dy - sy * dx, P = (q, i, j) => [q[0] + sx * i * r + tx * j * r2, q[1] + sy * i * r + ty * j * r2, q[2] + sz * i * r + tz * j * r2]; const K = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let k = 0; k < 4; k++) { const [i, j] = K[k], [p, q] = K[(k + 1) % 4]; this.quad(P(a, i, j), P(a, p, q), P(b, p, q), P(b, i, j)); } return this; }
  geo(cut) {
    const g = new THREE.BufferGeometry(), n = this.n, A = (a, s, z) => new THREE.BufferAttribute(a.slice(0, n * s), s, z); g.setAttribute('position', A(this.p, 3)); g.setAttribute('normal', A(this.o, 4, true)); g.setAttribute('color', A(this.c, 4, true)); g.setAttribute('aT', A(this.t, 2)); g.setAttribute('aK', A(this.k, 4)); g.setAttribute('aW', A(this.w, 2));
    g.setIndex(new THREE.BufferAttribute(n > 65535 ? this.i.slice(0, this.m) : new Uint16Array(this.i.subarray(0, this.m)), 1)); g.computeBoundingSphere(); return g;
  }
}

const GL = /* glsl */`
precision highp sampler2DArray;varying vec2 vT;flat varying vec4 vK;varying vec2 vW;varying vec3 vQ;uniform sampler2DArray tB;uniform sampler2D tP;uniform vec2 uPS;uniform vec4 uSz[24];uniform float uNight;uniform sampler2D tLight;uniform vec4 uLR;
float gGl,gR,gMt;vec2 gDH;vec3 gE,gTl;
float h1(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float st(float d,float w){return clamp(d/w+.5,0.,1.);}
// 長方形の内側（ふちはなめらかに）
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=min(p-a,b-p)/w+.5;return clamp(min(q.x,1.),0.,1.)*clamp(min(q.y,1.),0.,1.);}
// 窓の奥: カーテン・ブラインド・部屋
vec3 room(vec2 q,vec2 sz,float s,float w,out float lit){float a=h1(s*1.7+.3),b=h1(s*3.1+9.),fw=clamp(1.-w*14.,0.,1.);float k=sin(q.x*38.+sin(q.x*7.+s)*2.3+s)*.5+.5;
 vec3 dark=mix(vec3(.030,.030,.032),vec3(.085,.078,.070),clamp(q.y/sz.y,0.,1.)*.7);dark*=1.+.8*step(.72,vn(q*vec2(1.7,1.3)+s));
 vec3 lace=vec3(.40,.40,.39)*(.80+.24*k*fw),dr=mix(mix(vec3(.42,.36,.28),vec3(.30,.31,.33),step(.4,b)),mix(vec3(.46,.42,.36),vec3(.20,.25,.27),step(.8,b)),step(.65,b))*(.55+.5*k*fw);
 vec3 c;lit=1.;float e=min(q.x,sz.x-q.x);if(a<.46){c=lace;}else if(a<.70){float d=sz.x*(.14+.12*b);c=mix(mix(dark,lace,.55*step(b,.6)+.12),dr,step(e,d));}else if(a<.80){float l=fract(q.y*22.);c=mix(vec3(.42,.41,.38)*(.62+.5*l*fw+.25*(1.-fw)),dark,step(q.y,sz.y*(b*.7)));}else if(a<.9){c=dr;}else{c=dark;lit=.55;}
 return c;}
void surf(vec3 col,float dirt){
 int K=int(vK.x+.5);vec2 p=vT,fwv=max(fwidth(p),vec2(1e-4));float fw=max(fwv.x,fwv.y),s=vK.y+floor(vK.z/16.)*7.13;gGl=0.;gMt=0.;gE=vec3(0.);gDH=vec2(0.);gTl=vec3(0.);
 if(K<25){vec3 a=col;gR=.85;
  if(K<24){vec4 z=uSz[K];vec2 uv=p/z.xy,dx=dFdx(uv),dy=dFdy(uv);vec4 t=textureGrad(tB,vec3(uv,float(K)),dx,dy);gR=z.w;vec3 m=t.rgb*2.174;
   if(fw<.03){float f=smoothstep(.03,.008,fw)*z.z;gDH=vec2(textureGrad(tB,vec3(uv+dx,float(K)),dx,dy).a-t.a,textureGrad(tB,vec3(uv+dy,float(K)),dx,dy).a-t.a)*f;}
   if(K>=14&&K<20){if(vK.w<.5){vec2 q=vW/65535.;a=textureGrad(tP,q,dFdx(q),dFdy(q)).rgb;}float mx=max(a.r,max(a.g,a.b)),sa=(mx-min(a.r,min(a.g,a.b)))/max(mx,.01);a=mix(vec3(dot(a,vec3(.3,.59,.11))),a,smoothstep(.02,.42,sa)*.75+.15);a*=vec3(1.03,1.,.96)*mix(.56,1.,smoothstep(.08,.55,a.g));a*=m*(.93+.14*vn(p*.45+vK.y));gMt=K==17||K==18?.12:0.;if(K==15)gR=.46;}
   else{if(K==1||K==2||K==3||K==5||K==22||K==4){float r=floor(p.y/.455),c=p.x/3.03+vK.y*.13+(K==5||K==1?0.:r*.5);a*=1.+.035*(h2(vec2(floor(c),r))-.5);if(K!=4&&K!=2){float j=abs(fract(c)-.5)*3.03;a*=1.-.22*st(j-1.5095,max(fwv.x,.004))*smoothstep(.05,.01,fw);}}
    a*=m;}}
  float y=p.y,fd=vK.w*.02;
  if(K<14||K>=20){
   if(vK.w>.5&&y<fd){vec2 uv=p/2.71;a=vec3(.33,.325,.31)*textureGrad(tB,vec3(uv,8.),dFdx(uv),dFdy(uv)).rgb*2.174;gR=.92;gDH=vec2(0.);a*=1.-.45*st(y-fd+.03,max(fwv.y,.004));}
   float n=vn(vec2(p.x*1.6,p.y*.5)+vK.y),n2=vn(vec2(p.x*5.,p.y*.35+vK.y)),d=dirt;
   a*=1.-d*(.16*smoothstep(.55,.95,n2)*smoothstep(-.2,2.,y)+.10*(n-.5));
   float sp=smoothstep(.55+.5*n,0.,y)*(.18+.5*d);a=mix(a,vec3(.12,.105,.082),sp*.42);
  }
  gTl=a;return;}
 vec2 S=vW/100.;vec3 a=col;float e0=.045;vec2 q=p;float x=p.x,y=p.y;
 // 視線の傾きぶんだけ奥の絵をずらす
 vec3 V=normalize(vQ-cameraPosition);vec3 N0=normalize(cross(dFdx(vQ),dFdy(vQ)));vec3 Tn=normalize(vec3(-N0.z,0.,N0.x)+1e-5);if(dot(Tn,dFdx(vQ))*dFdx(p.x)+dot(Tn,dFdy(vQ))*dFdy(p.x)<0.)Tn=-Tn;float nv=max(abs(dot(V,N0)),.12);vec2 pr=vec2(dot(V,Tn),V.y)/nv;float li=step(h1(vK.y*2.3+vK.z),vK.w/255.);vec3 warm=mix(vec3(1.,.66,.34),mix(vec3(1.,.82,.60),vec3(.86,.95,1.),step(.86,h1(s*5.))),step(.55,h1(s*4.1)));
 if(K==64||K==65||K==66||K==68||K==69){float f=.05,nP=1.,sW=.036;
  if(K==64)nP=S.x>2.9?4.:2.;if(K==68)nP=max(1.,floor(S.x/1.45+.5));if(K==69)nP=max(1.,floor(S.x/1.1+.5));if(K==68)f=.07;
  float pw=(S.x-2.*f)/nP,i=clamp(floor((x-f)/pw),0.,nP-1.),lx=x-f-i*pw;vec2 g=vec2(lx,y-f);vec2 gs=vec2(pw,S.y-2.*f);
  float bt=(K==64&&S.y>1.7)?.075:.036;float in_=bx(g,vec2(sW,bt),gs-vec2(sW,.036),fwv);if(K==68&&S.y>2.75){in_*=1.-st(.03-abs(y-2.35),fwv.y);}if(K==64&&S.y>1.7&&h1(s*9.)>.75)in_*=1.-st(.022-abs(y-S.y*.42),fwv.y);
  vec3 fr=col*(.82+.3*st(lx-.006,fwv.x)*st(gs.x-.006-lx,fwv.x));float lit,w0=fwv.x;vec3 r;
  if(K==68){ // 店のガラス: 奥の棚と天井の明かり
   vec2 u=p+pr*2.2,u2=p+pr*.5;float fz=clamp(1.-w0*9.,0.,1.);vec3 it;
   if(vK.z>.5){it=mix(vec3(.20,.17,.135),vec3(.30,.27,.22),step(.5,fract(u.x*.31)));it*=.75+.35*smoothstep(0.,2.4,u.y);it=mix(it,vec3(.16,.15,.14),step(u.y,.05));}
   else{float sh=floor(u.y/.36),cx=floor(u.x/.11+sh*3.),gn=floor(u.x/1.2);float t1=h2(vec2(cx,sh));vec3 g3=mix(vec3(.24,.22,.19),mix(vec3(.13+.30*t1),vec3(.10+.42*t1,.10+.36*h2(vec2(cx,sh+9.)),.09+.32*h2(vec2(cx,sh+17.))),.42),.7*fz);it=mix(vec3(.20,.19,.17),g3*(.45+.7*fract(u.y/.36)),step(.06,fract(u.y/.36))*step(u.y,1.62)*step(.10,u.y)*step(.12,fract(u.x/1.2)));
    float rg=step(.45,h1(gn*3.+vK.y))*step(u2.y,1.25);vec3 g4=vec3(.12+.36*h2(vec2(floor(u2.x/.09),floor(u2.y/.31))),.13+.28*h2(vec2(floor(u2.x/.09),floor(u2.y/.31)+5.)),.12+.24*t1);it=mix(it,g4*.8,rg*step(.3,fract(u2.x*.21+.1*vK.y))*.75*fz);}
   it=mix(it,vec3(.34,.335,.32),step(2.35,u.y));it=mix(it,vec3(1.),step(.70,fract(u.x*.40))*step(.55,fract(u.y*1.7+.2))*step(2.35,u.y));r=it*.34;lit=1.;
   float po=h2(vec2(i,vK.y));if(po>.72&&y<2.1){vec2 c=vec2(pw*.5,.95+.35*h1(po*77.));float b=bx(g,c-vec2(.32,.42),c+vec2(.32,.42),fwv);vec3 pc=mix(vec3(.72,.70,.66),mix(vec3(.45,.13,.10),vec3(.12,.24,.36),step(.5,h1(po*31.))),step(.35,abs(fract(g.y*3.1)-.5)*2.)*.85);r=mix(r,pc*.7,b*step(.72,po)*(1.-step(.5,vK.z)));}
   gE=(it*1.35+vec3(.035,.032,.027))*uNight*step(.02,vK.w)*in_*(vK.z>.5?.8:1.);li=0.;}
  else if(K==69){float b=h2(vec2(i,vK.y+3.));vec2 u=g+pr*.12;float bl=step(gs.y*(.25+.75*b),u.y);r=mix(vec3(.045,.05,.055),vec3(.40,.40,.38)*(.75+.25*fract(u.y*18.)),bl);lit=1.;}
  else if(K==66){r=vec3(.40,.43,.42)*(.90+.2*vn(p*60.))*(.85+.25*h1(s));lit=1.;}
  else r=room(clamp(vec2(x-f,y-f)+pr*.09,vec2(0.),S-2.*f),S-2.*f,s,fwv.x,lit);
  r*=.62+.38*smoothstep(0.,.18,S.y-f-y);r*=.75+.25*smoothstep(0.,.10,min(x,S.x-x));
  a=mix(fr,r,in_);gGl=in_*(K==66?.25:1.);gR=mix(.42,K==66?.35:.04,in_);gMt=0.;gTl=vec3((h1(s+i*3.7)-.5)*.022,(h1(s+i*9.1)-.5)*.016,0.);
  if(li>0.)gE=in_*lit*warm*(r*1.6+.12)*uNight*1.5;gDH=vec2(0.);gE+=vec3(0.);
  vec3 tl=gTl;gTl=a;gDH=tl.xy;return;}
 gR=.6;
 if(K==67){float l=fract(y/.045);a=col*(.80+.24*l)*(1.-.35*st(l*.045-.040,max(fwv.y,.003)));a=mix(col*.9,a,bx(p,vec2(.04,.05),S-vec2(.04,.02),fwv));gR=.5;}
 else if(K==70){float f=.05;float in_=bx(p,vec2(f,.02),S-vec2(f),fwv);float dw=min(S.x-2.*f,.92),hx=x-f;vec3 d=col;float g1=h1(s*2.),side=step(dw+.02,hx);
  float gl=0.;if(g1<.45){gl=bx(vec2(hx,y),vec2(dw*.5-.05,.35),vec2(dw*.5+.05,S.y-.4),fwv);d*=1.-.25*st(.006-abs(fract(hx/.11)-.5)*.11,fwv.x);}else if(g1<.8){gl=bx(vec2(hx,y),vec2(dw-.26,.35),vec2(dw-.17,S.y-.4),fwv);d*=1.-.18*st(.006-abs(fract(y/.32)-.5)*.32,fwv.y);}else{vec2 c=vec2(fract(hx/(dw*.5))*dw*.5,fract((y-.12)/.92)*.92);float pn=bx(c,vec2(.07,.07),vec2(dw*.5-.07,.85),fwv)-bx(c,vec2(.09,.09),vec2(dw*.5-.09,.83),fwv);d*=1.-.3*pn;}
  d*=.92+.16*vn(vec2(hx*42.,y*2.6)+vK.y);float hd=bx(vec2(hx,y),vec2(dw-.10,.72),vec2(dw-.065,1.42),fwv);d=mix(d,vec3(.42),hd);gl=max(gl,side*bx(vec2(hx,y),vec2(dw+.05,.15),vec2(S.x-2.*f-.03,S.y-.15),fwv));
  a=mix(vec3(.30,.30,.30)*step(.2,g1)+vec3(.05),d*(1.-.8*st(.006-abs(hx-dw-.01),fwv.x)),in_);a=mix(a,vec3(.20,.22,.22),gl);gGl=gl*in_*.5;gR=mix(.5,.2,gl);gE=gl*in_*vec3(1.,.74,.45)*uNight*.9*step(.25,h1(s*7.));}
 else if(K==71){vec3 d=col;float in_=bx(p,vec2(.05,.01),S-vec2(.05,.05),fwv);d*=1.-.3*st(.004-abs(x-.13),fwv.x)*0.;float hd=bx(p,vec2(S.x-.17,.92),vec2(S.x-.09,1.16),fwv);d=mix(d,vec3(.45),hd);d=mix(d,vec3(.08),bx(p,vec2(S.x*.5-.02,1.42),vec2(S.x*.5+.02,1.46),fwv));d=mix(d,vec3(.32),bx(p,vec2(S.x*.5-.14,.86),vec2(S.x*.5+.14,.93),fwv));a=mix(vec3(.34,.34,.33),d,in_);gR=.45;}
 else if(K==72){float l=fract(y/.085);a=col*(.86+.18*sin(l*6.283));a*=1.-.5*st(.09-abs(y-.05),fwv.y)*.4;a=mix(vec3(.30,.31,.31),a,bx(p,vec2(.07,0.),S-vec2(.07,.0),fwv));a=mix(a,col*.72,st(y-S.y+.32,fwv.y));gR=.48;}
 else if(K==73){float f=.30;float in_=bx(p,vec2(f,0.),S-vec2(f,f),fwv);float l=fract(y/.56);vec3 d=col*(1.-.4*st(.012-l*.56,fwv.y));float wy=floor(y/.56);d=mix(d,vec3(.05,.07,.08),step(wy,2.5)*step(1.5,wy)*bx(vec2(fract(x/.8)*.8,l*.56),vec2(.12,.14),vec2(.68,.42),fwv));a=mix(vec3(.022),d,in_);a=mix(a,vec3(.60,.47,.05),(1.-in_)*step(y,1.1)*step(.5,fract((x+y)*2.2)));gR=.6;}
 else if(K==74){float f=.04;float in_=bx(p,vec2(0.,.06),S-vec2(0.,.06),fwv);float m=st(.02-abs(fract(x/1.25)-.5)*1.25,fwv.x);a=mix(vec3(.50,.51,.51),col*(.9+.12*y),in_*(1.-m));gGl=in_*(1.-m)*.5;gR=mix(.4,.22,in_);}
 else if(K==75){float w=.018,l=abs(fract(x/.115)-.5)*.115;float b=st(w*.5-l+.0,fwv.x);b=max(b,1.-bx(p,vec2(-1.,.09),vec2(S.x+1.,S.y-.05),fwv));if(fw<.035){if(b<.45)discard;a=col;}else a=mix(col*.32,col,mix(.34,b,smoothstep(.08,.035,fw)));gR=.4;}
 else if(K==76){vec2 c=p-vec2(S.x*.40,S.y*.52);float r=length(c),R=min(S.y*.40,S.x*.34);float g=st(R-r,fw);float ri=abs(fract(r/.026)-.5);a=mix(col,mix(vec3(.05),col*.75,step(.28,ri)*smoothstep(.02,.004,fw)+.32*smoothstep(.004,.02,fw)),g);a=mix(a,vec3(.12),st(.035-r,fw)*.8);a*=1.-.25*bx(p,vec2(S.x*.80,.06),vec2(S.x*.805,S.y-.06),fwv);gR=.55;}
 else if(K==77){a=vec3(.80);gE=mix(vec3(1.,.86,.66),vec3(.9,.97,1.),step(.5,vK.z))*uNight*(vK.w/255.)*5.;gR=.3;}
 else if(K==81){float f=.05,pw=(S.x-2.*f)*.5;float i=step(pw,x-f),lx=x-f-i*pw;vec2 g=vec2(lx,y-.04);float in_=bx(g,vec2(.045,.34),vec2(pw-.045,S.y-.10),fwv);float br=st(.009-abs(fract(lx/.105)-.5)*.105,fwv.x);br=max(br,st(.012-abs(y-S.y*.62),fwv.y));vec3 gl=vec3(.36,.38,.37)*(.9+.2*vn(p*60.));a=mix(col*(.85+.2*step(.34,y)),mix(gl,col,br*.85),in_);gGl=in_*(1.-br)*.3;gR=mix(.42,.3,in_);gE=in_*(1.-br)*vec3(1.,.74,.45)*uNight*.8*step(.35,h1(s*7.));}
 else if(K==78){float l=fract(y/.06);a=col*(.35+.75*l);a=mix(col,a,bx(p,vec2(.04),S-vec2(.04),fwv));}
 else if(K==80){vec2 g=p/S;float k=h1(s*3.);a=col;if(k<.35)a=mix(a,vec3(.78),step(.78,g.y)+step(g.y,.12));else if(k<.6)a=mix(a,vec3(.78),step(.68,g.x)*step(g.x,.70));gE=a*uNight*1.1*vK.w/255.;gR=.4;}
 else{gR=vK.w>.5?vK.w/255.:.6;gMt=vK.z>.5?.3:0.;}
 gTl=a;}
`;

export function buildingMaterial(tex) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 }); const sz = SZ.map((a) => new THREE.Vector4(...a));
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tB: { value: tex.bwall }, tP: { value: tex.broof }, uSz: { value: sz } }, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aT;attribute vec4 aK;attribute vec2 aW;varying vec2 vT;flat varying vec4 vK;varying vec2 vW;varying vec3 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvT=aT;vK=aK;vW=aW;vQ=position;').replace('#include <project_vertex>', '#include <project_vertex>\nif(aK.x>63.)gl_Position.z-=6e-7*gl_Position.w;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GL).replace('#include <color_fragment>', 'surf(vColor.rgb*vColor.rgb,vColor.a);diffuseColor.rgb=gTl;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gMt;')
      .replace('#include <normal_fragment_maps>', /* glsl */`if(gGl>0.){vec3 t=normalize(dFdx(-vViewPosition));normal=normalize(normal+(t-normal*dot(t,normal))*gDH.x+vec3(0.,1.,0.)*gDH.y);}else if(gDH.x!=0.||gDH.y!=0.){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 g=sign(dt)*(gDH.x*r1+gDH.y*r2);normal=normalize(abs(dt)*normal-g);}`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gE;if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vQ.xz+normalize(cross(dFdx(vQ),dFdy(vQ))).xz*2.2-uLR.xy)/uLR.zw).rgb*uNight*1.5*exp(-max(vT.y-1.8,0.)*.18)*step(vK.x,63.5);')
      // ガラスの映り込み: 空と、向かいの家並みの影
      .replace('#include <lights_fragment_end>', /* glsl */`#include <lights_fragment_end>
if(gR>.75)reflectedLight.indirectSpecular*=.4;
#ifdef ENVMAP_TYPE_PMREM
if(gGl>0.){vec3 wr=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(wr.x,wr.z);vec2 ho=vQ.xz*.06;float sk=.10+.16*h1(floor(az*7.+ho.x*.7+ho.y)+3.)+.05*h1(floor(az*31.+ho.y*2.));float up=smoothstep(sk-.012,sk+.012,wr.y);vec3 ev=textureLod(envMap,envMapRotation*vec3(wr.x,max(wr.y,.05),wr.z),roughnessToMip(.05)).rgb*envMapIntensity;ev=mix(ev*vec3(.20,.21,.20)*(.55+.9*h1(floor(az*13.+ho.x))),ev,up);float fr=.11+.78*pow(1.-clamp(dot(geometryViewDir,normal),0.,1.),4.);totalEmissiveRadiance+=ev*fr*min(gGl,1.);reflectedLight.indirectSpecular*=1.-min(gGl,1.);}
#endif`);
  }; return m;
}
// 4x6 に並んだ素材の絵から、色+高さのテクスチャ配列を作る
export function wallArray(col, hgt, lite, aniso) {
  const n = 24, P = lite ? 256 : 512, c = document.createElement('canvas'), W = P * 4, H = P * 6; c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(hgt, 0, 0, W, H); const a = x.getImageData(0, 0, W, H).data; x.clearRect(0, 0, W, H); x.drawImage(col, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, o = new Uint8Array(P * P * 4 * n);
  for (let k = 0; k < n; k++) { const X = (k % 4) * P, Y = (k >> 2) * P; for (let j = 0; j < P; j++) { let q = ((Y + P - 1 - j) * W + X) * 4, w = (k * P * P + j * P) * 4; for (let i = 0; i < P; i++, q += 4, w += 4) { o[w] = d[q]; o[w + 1] = d[q + 1]; o[w + 2] = d[q + 2]; o[w + 3] = a[q]; } } }
  const t = new THREE.DataArrayTexture(o, P, P, n); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = aniso; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t;
}
