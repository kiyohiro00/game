// 描画：HDRで描き → 濡れた床の映り込み(SSR) → 接触陰影(AO) → ブルーム → 遠景ぼけ → 現像
import * as T from '../lib/three.module.js';
import { LIT, NOISE, addBlend, mixBlend } from './mat.js';
const VERT = 'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (frag, u) => new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: 'precision highp float;varying vec2 uv0;\n' + frag, uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])), depthTest: false, depthWrite: false, toneMapped: false, blending: T.NoBlending });
const DEPTH = `uniform sampler2D tDepth;uniform vec2 clip;uniform vec2 tanHalf;
 float lin(vec2 u){float z=texture2D(tDepth,u).x*2.-1.;return 2.*clip.x*clip.y/(clip.y+clip.x-z*(clip.y-clip.x));}
 vec3 view(vec2 u){float d=lin(u);return vec3((u*2.-1.)*tanHalf*d,-d);}`;
const IGN = 'float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}';
export class Renderer {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.autoClear = true; r.info.autoReset = true;
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(30, 16/9, 0.3, 260); this.cam.position.set(0, 2, 12);
    this.key = new T.DirectionalLight(0xffffff, 1); this.key.castShadow = true; Object.assign(this.key.shadow.camera, { left: -9, right: 9, top: 8, bottom: -7, near: 1, far: 40 }); this.key.shadow.bias = -0.0007; this.key.shadow.normalBias = 0.018; this.scene.add(this.key, this.key.target); this.keyDir = new T.Vector3(-0.3, 1, 0.55);
    this.fog = this.scene.fog = new T.FogExp2(0x0a1018, 0.012);
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.ps = new T.Scene(); this.ps.add(this.quad); this.pc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const RT = (o = {}) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, ...o }); this.RT = RT;
    this.mips = Array.from({ length: 6 }, () => RT()); this.ups = Array.from({ length: 5 }, () => RT()); this.ao = [RT({ type: T.UnsignedByteType }), RT({ type: T.UnsignedByteType })]; this.ssr = RT(); this.dofA = RT(); this.dofB = RT();
    this.clip = new T.Vector2(); this.tan = new T.Vector2(); const C = { tDepth: null, clip: this.clip, tanHalf: this.tan };
    this.mDown = pass(`uniform sampler2D tMap;uniform vec2 px;uniform float first;
     vec3 s(vec2 o){vec3 c=min(texture2D(tMap,uv0+o*px).rgb,vec3(30.));if(first>.5){float m=max(c.r,max(c.g,c.b));c*=smoothstep(.75,2.2,m);c/=1.+m*.06;}return c;}
     void main(){vec3 c=s(vec2(0.))*.125+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625+(s(vec2(-2.,-2.))+s(vec2(2.,-2.))+s(vec2(-2.,2.))+s(vec2(2.,2.)))*.03125;gl_FragColor=vec4(c,1.);}`, { tMap: null, px: new T.Vector2(), first: 0 });
    this.mUp = pass(`uniform sampler2D tMap,tBase;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(tMap,uv0+vec2(float(x),float(y))*px).rgb*w;}gl_FragColor=vec4(texture2D(tBase,uv0).rgb+c*.74,1.);}`, { tMap: null, tBase: null, px: new T.Vector2() });
    this.mAO = pass(DEPTH + IGN + `uniform vec2 res;const float radius=.42;
     void main(){float d0=lin(uv0);if(d0>40.){gl_FragColor=vec4(1.);return;}vec2 e=1./res;vec3 p=view(uv0),r=view(uv0+vec2(e.x,0.)),l=view(uv0-vec2(e.x,0.)),u=view(uv0+vec2(0.,e.y)),b=view(uv0-vec2(0.,e.y));
      vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(u.z-p.z)<abs(p.z-b.z)?u-p:p-b;vec3 n=normalize(cross(dx,dy));float phi=6.2831853*ign(gl_FragCoord.xy),sum=0.;vec2 sc=min(radius/(tanHalf*2.*d0),vec2(.2));
      for(int i=0;i<12;i++){float q=(float(i)+.5)/12.,t=float(i)*2.39996323+phi;vec3 v=view(uv0+vec2(cos(t),sin(t))*q*sc)-p;float L=dot(v,v);sum+=max(0.,dot(v,n)-.002*d0)/(L+radius*radius*.012)*smoothstep(radius*1.5,radius*.55,sqrt(L));}
      gl_FragColor=vec4(vec3(clamp(1.-sum*radius*.14,0.,1.)),1.);}`, { ...C, res: new T.Vector2() });
    this.mAOb = pass(DEPTH + `uniform sampler2D tMap;uniform vec2 dir;void main(){float d0=lin(uv0),s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 u=uv0+dir*float(i);float k=exp(-float(i*i)*.12)*exp(-abs(lin(u)-d0)*4.);s+=texture2D(tMap,u).x*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`, { ...C, tMap: null, dir: new T.Vector2() });
    this.mSSR = pass(DEPTH + IGN + NOISE + `uniform sampler2D tMap;uniform mat4 iV;uniform vec3 vUp,sky;uniform float time,rain;
     void main(){vec4 c0=texture2D(tMap,uv0);float wet=1.-c0.a;if(wet<.03){gl_FragColor=vec4(0.);return;}
      vec3 P=view(uv0),I=normalize(P);vec3 W=(iV*vec4(P,1.)).xyz;vec2 q=W.xz;float rp=0.;vec2 g=vec2(n2(q*2.2+time*.05)-.5,n2(q*2.2+31.)-.5)*.035;
      if(rain>.0)for(int i=0;i<2;i++){vec2 a=q*3.+float(i)*17.3,ce=floor(a),fr=fract(a)-.5;float h=h21(ce+float(i)*9.),t=fract(time*1.3+h);vec2 o=fr-(vec2(h21(ce+3.),h21(ce+7.))-.5)*.5;float d=length(o),k=sin((d-t*.6)*34.)*smoothstep(.12,.0,abs(d-t*.55))*(1.-t);g+=normalize(o+1e-4)*k*.10*rain;}
      vec3 vX=normalize((vec4(1.,0.,0.,0.)*iV).xyz),N=normalize(vUp+(vec4(g.x,0.,g.y,0.)*iV).xyz);vec3 R=reflect(I,N);float fr=.06+.94*pow(1.-max(0.,dot(-I,N)),3.);
      float t=.06,st=.09*(1.+.5*ign(gl_FragCoord.xy));vec3 col=sky;float hit=0.;float pt=0.;
      for(int i=0;i<STEPS;i++){pt=t;t+=st;st*=1.17;vec3 S=P+R*t;if(S.z>-.2)break;vec2 u=(S.xy/(-S.z)/tanHalf)*.5+.5;if(u.x<.0||u.x>1.||u.y>1.||u.y<0.)break;float ds=lin(u),dz=-S.z-ds;if(dz>.02&&dz<.35+st*1.6){float a=pt,b=t;for(int k=0;k<4;k++){float m=(a+b)*.5;vec3 Q=P+R*m;vec2 w=(Q.xy/(-Q.z)/tanHalf)*.5+.5;if(-Q.z-lin(w)>.0)b=m;else a=m;}S=P+R*b;u=(S.xy/(-S.z)/tanHalf)*.5+.5;col=min(texture2D(tMap,u).rgb,vec3(12.));hit=1.;vec2 ed=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(1.),vec2(.94),u);col=mix(sky,col,ed.x*ed.y);break;}}
      if(hit<.5&&R.z<-.04){vec2 u=(R.xy/(-R.z)/tanHalf)*.5+.5;float d=0.;for(int k=0;k<3;k++){d=lin(clamp(u,.002,.998));vec3 S=P+R*max(0.,(d+P.z)/(-R.z));u=(S.xy/max(.1,-S.z)/tanHalf)*.5+.5;}if(d>18.){vec2 ed=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(1.),vec2(.94),u);col=mix(sky,min(texture2D(tMap,clamp(u,.002,.998)).rgb,vec3(12.)),ed.x*ed.y);}}
      gl_FragColor=vec4(col*fr*wet*1.15,1.);}`.replace('STEPS', '26'), { ...C, tMap: null, iV: new T.Matrix4(), vUp: new T.Vector3(), sky: new T.Vector3(), time: 0, rain: 0 });
    const COC = 'uniform float focus,far0,far1;float coc(vec2 u){return smoothstep(far0,far1,lin(u)-focus);}';
    this.mDofA = pass(DEPTH + COC + 'uniform sampler2D tMap;void main(){gl_FragColor=vec4(min(texture2D(tMap,uv0).rgb,vec3(9.)),coc(uv0));}', { ...C, tMap: null, focus: 12, far0: 12, far1: 120 });
    this.mDofB = pass(IGN + `uniform sampler2D tMap;uniform vec2 px;uniform float size;void main(){vec4 c0=texture2D(tMap,uv0);vec3 s=c0.rgb;float w=1.,phi=6.2831853*ign(gl_FragCoord.xy);for(int i=0;i<26;i++){float r=sqrt((float(i)+.5)/26.),t=float(i)*2.39996323+phi;vec4 c=texture2D(tMap,uv0+vec2(cos(t),sin(t))*r*size*px);float k=c.a*(1.+.6*min(3.,max(c.r,max(c.g,c.b))));s+=c.rgb*k;w+=k;}gl_FragColor=vec4(s/w,c0.a);}`, { tMap: null, px: new T.Vector2(), size: 7 });
    this.mOut = pass(DEPTH + COC + `uniform sampler2D tMap,tAO,tBloom,tSSR,tDof;uniform float useAO,useDof,useSSR,bloom,exposure,time,vig,fade,desat,slow,hurt;uniform vec3 lift,gain,fadeC;uniform vec2 res;
     vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;vec3 u=x*(x+.0245786)-.000090537,v=x*(.983729*x+.4329510)+.238081;return clamp(b*(u/v),0.,1.);}
     float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
     void main(){vec2 q=uv0-.5;float r2=dot(q,q);vec2 ca=q*r2*(.003+.012*slow+.02*hurt);vec4 m=texture2D(tMap,uv0);vec3 c=vec3(texture2D(tMap,uv0+ca).r,m.g,texture2D(tMap,uv0-ca).b);
      if(useAO>.5)c*=mix(1.,texture2D(tAO,uv0).x,.85*(1.-smoothstep(1.,3.,dot(c,vec3(.33)))));
      if(useSSR>.5)c+=texture2D(tSSR,uv0).rgb*step(.03,1.-m.a);
      if(useDof>.5){vec4 b=texture2D(tDof,uv0);c=mix(c,b.rgb,smoothstep(.02,.4,coc(uv0)));}
      c+=texture2D(tBloom,uv0).rgb*bloom;c*=exposure;c=max(c,0.)*gain;c=aces(c*1.35);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.08-desat);c+=lift*(1.-l)*(1.-l);
      c*=1.-vig*smoothstep(.10,.62,r2*1.15);c=mix(c,vec3(.24,.012,.01)*(.35+l),hurt*.62*smoothstep(.10,.50,r2));c=mix(fadeC,c,fade);
      c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(gl_FragCoord.xy+fract(time)*517.)-.5)*.026*(1.-.5*l);gl_FragColor=vec4(c,1.);}`,
      { ...C, focus: 12, far0: 12, far1: 120, tMap: null, tAO: null, tBloom: null, tSSR: null, tDof: null, useAO: 1, useDof: 1, useSSR: 1, bloom: 0.2, exposure: 1, time: 0, vig: 0.5, fade: 1, desat: 0, slow: 0, hurt: 0, lift: new T.Vector3(0.004, 0.007, 0.013), gain: new T.Vector3(1, 1, 1), fadeC: new T.Vector3(0, 0, 0), res: new T.Vector2() });
    this.q = { ao: 1, dof: 1, ssr: 1, msaa: 4, shadow: 2048 }; this.W = this.H = 0; this.main = null; this.out = this.mOut.uniforms;
  }
  setQuality(q) { Object.assign(this.q, q); this.key.shadow.mapSize.set(this.q.shadow, this.q.shadow); if (this.key.shadow.map) { this.key.shadow.map.dispose(); this.key.shadow.map = null; } if (this.main) { this.main.dispose(); this.main = null; } if (this.W) this.size(this.W, this.H); }
  size(w, h) {
    w = Math.max(4, w|0); h = Math.max(4, h|0); this.W = w; this.H = h; this.r.setPixelRatio(1); this.r.setSize(w, h, false);
    if (!this.main) this.main = this.RT({ depthBuffer: true, depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType), samples: this.q.msaa });
    this.main.setSize(w, h); const hw = Math.max(2, w >> 1), hh = Math.max(2, h >> 1); this.ao.forEach(t => t.setSize(hw, hh)); this.ssr.setSize(Math.max(2, Math.round(w*0.66)), Math.max(2, Math.round(h*0.66))); const tw = Math.max(2, Math.round(w/3)), th = Math.max(2, Math.round(h/3)); this.dofA.setSize(tw, th); this.dofB.setSize(tw, th);
    this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); this.ups.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
    this.cam.aspect = w/h; this.cam.updateProjectionMatrix();
  }
  blit(m, t) { this.quad.material = m; this.r.setRenderTarget(t); this.r.render(this.ps, this.pc); }
  render(time, focusDist) {
    const r = this.r, cam = this.cam, q = this.q; cam.updateMatrixWorld(); r.setRenderTarget(this.main); r.setClearColor(0x000000, 1); r.render(this.scene, cam);
    this.clip.set(cam.near, cam.far); this.tan.y = Math.tan(cam.fov*Math.PI/360); this.tan.x = this.tan.y*cam.aspect; const D = this.main.depthTexture, S = this.main.texture, o = this.out;
    if (q.ao) { this.mAO.uniforms.tDepth.value = D; this.mAO.uniforms.res.value.set(this.ao[0].width, this.ao[0].height); this.blit(this.mAO, this.ao[0]); const u = this.mAOb.uniforms; u.tDepth.value = D; u.tMap.value = this.ao[0].texture; u.dir.value.set(1/this.ao[0].width, 0); this.blit(this.mAOb, this.ao[1]); u.tMap.value = this.ao[1].texture; u.dir.value.set(0, 1/this.ao[0].height); this.blit(this.mAOb, this.ao[0]); }
    const wet = LIT.uWet.value > 0.02; if (q.ssr && wet) { const u = this.mSSR.uniforms; u.tDepth.value = D; u.tMap.value = S; u.iV.value.copy(cam.matrixWorld); u.vUp.value.set(0, 1, 0).transformDirection(cam.matrixWorldInverse); u.time.value = time; this.blit(this.mSSR, this.ssr); }
    let src = this.main; this.mips.forEach((m, i) => { const u = this.mDown.uniforms; u.tMap.value = src.texture; u.px.value.set(1/src.width, 1/src.height); u.first.value = i ? 0 : 1; this.blit(this.mDown, m); src = m; }); let up = this.mips[5]; for (let i = 4; i >= 0; i--) { const u = this.mUp.uniforms; u.tMap.value = up.texture; u.tBase.value = this.mips[i].texture; u.px.value.set(1/up.width, 1/up.height); this.blit(this.mUp, this.ups[i]); up = this.ups[i]; }
    if (q.dof) { for (const m of [this.mDofA, this.mOut]) m.uniforms.focus.value = focusDist; this.mDofA.uniforms.tDepth.value = D; this.mDofA.uniforms.tMap.value = S; this.blit(this.mDofA, this.dofA); const u = this.mDofB.uniforms; u.tMap.value = this.dofA.texture; u.px.value.set(1/this.dofA.width, 1/this.dofA.height); u.size.value = this.H/1080*2.6; this.blit(this.mDofB, this.dofB); }
    o.tDepth.value = D; o.tMap.value = S; o.tAO.value = this.ao[0].texture; o.tBloom.value = this.ups[0].texture; o.tSSR.value = this.ssr.texture; o.tDof.value = this.dofB.texture; o.useAO.value = q.ao; o.useDof.value = q.dof; o.useSSR.value = q.ssr && wet ? 1 : 0; o.time.value = time; this.blit(this.mOut, null);
  }
  keyFollow(x, y) { const s = 18/this.q.shadow, X = Math.round(x/s)*s, Y = Math.round(y/s)*s; this.key.target.position.set(X, Y, 0); this.key.position.set(X, Y, 0).addScaledVector(this.keyDir.clone().normalize(), 20); this.key.target.updateMatrixWorld(); }
}
// ── 粒：煙・息・火花・水しぶき・埃 ──
export class Particles {
  constructor(scene, n = 420) {
    this.n = n; this.p = Array.from({ length: n }, () => ({ life: 0 })); this.i = 0; this.sets = ['mix', 'add'].map((k) => {
      const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new T.InstancedBufferAttribute(new Float32Array(n*4), 4), b = new T.InstancedBufferAttribute(new Float32Array(n*4), 4), c = new T.InstancedBufferAttribute(new Float32Array(n*4), 4); [a, b, c].forEach(x => x.setUsage(T.DynamicDrawUsage)); g.setAttribute('iA', a); g.setAttribute('iB', b); g.setAttribute('iC', c); g.instanceCount = 0;
      const m = new T.ShaderMaterial({ ...(k === 'mix' ? mixBlend : addBlend), vertexShader: `attribute vec4 iA,iB,iC;varying vec2 q;varying vec4 vC;varying float vT,vS;void main(){q=position.xy;vC=iB;vT=iC.x;vS=iC.w;vec4 c=viewMatrix*vec4(iA.xyz,1.);vec2 d=iC.yz;float l=length(d);vec2 a=l>.001?d/l:vec2(1.,0.);vec2 p=position.xy*iA.w;p.x*=1.+l;c.xy+=vec2(a.x*p.x-a.y*p.y,a.y*p.x+a.x*p.y);gl_Position=projectionMatrix*c;}`,
        fragmentShader: NOISE + `varying vec2 q;varying vec4 vC;varying float vT,vS;void main(){float r=length(q);if(r>1.)discard;float a=vT<.5?pow(1.-r,1.6)*(.35+.9*n2(q*2.2+vS*17.)):vT<1.5?pow(1.-r,2.2)*1.6:smoothstep(1.,.55,r)*(.35+.65*smoothstep(.2,.95,r));gl_FragColor=vec4(vC.rgb,vC.a*a);}` });
      const me = new T.Mesh(g, m); me.frustumCulled = false; me.renderOrder = k === 'mix' ? 8 : 9; scene.add(me); return { a, b, c, g }; });
  }
  add(o) { const p = this.p[this.i = (this.i + 1)%this.n]; Object.assign(p, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, drag: 0, s0: 0.05, s1: 0.1, c: [1, 1, 1], a: 0.5, type: 0, add: false, st: 0, bounce: null, seed: Math.random(), fadeIn: 0.1 }, o); p.max = p.life; return p; }
  update(dt, W) {
    const cnt = [0, 0]; for (const p of this.p) { if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) continue; const k = Math.exp(-p.drag*dt); p.vx *= k; p.vy = p.vy*k - p.g*dt; p.vz *= k; p.x += p.vx*dt; p.y += p.vy*dt; p.z += p.vz*dt; if (p.bounce !== null && p.vy < 0) { const g = W.ground(p.x, p.y + 0.15, 0.3); if (p.y < g + 0.02) { p.y = g + 0.02; p.vy *= -p.bounce; p.vx *= 0.6; } }
      const u = 1 - p.life/p.max, s = this.sets[p.add ? 1 : 0], i = cnt[p.add ? 1 : 0]++, j = i*4; s.a.array[j] = p.x; s.a.array[j + 1] = p.y; s.a.array[j + 2] = p.z; s.a.array[j + 3] = p.s0 + (p.s1 - p.s0)*Math.sqrt(u); s.b.array[j] = p.c[0]; s.b.array[j + 1] = p.c[1]; s.b.array[j + 2] = p.c[2]; s.b.array[j + 3] = p.a*Math.min(1, u/p.fadeIn)*(1 - u*u); s.c.array[j] = p.type; s.c.array[j + 1] = p.vx*p.st; s.c.array[j + 2] = p.vy*p.st; s.c.array[j + 3] = p.seed; }
    this.sets.forEach((s, k) => { s.g.instanceCount = cnt[k]; s.a.needsUpdate = s.b.needsUpdate = s.c.needsUpdate = true; });
  }
}
// ── 雨（カメラのまわりを巡回する筋） ──
export function makeRain(n = 900) {
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const s = new Float32Array(n*4); for (let i = 0; i < n*4; i++) s[i] = Math.random(); g.setAttribute('iS', new T.InstancedBufferAttribute(s, 4)); g.instanceCount = n;
  const m = new T.ShaderMaterial({ ...addBlend, uniforms: { uT: LIT.uTime, uC: { value: new T.Vector3() }, uWind: { value: 0 }, uA: { value: 1 }, uFl: LIT.uFlash, uCol: { value: new T.Color(0.34, 0.42, 0.52) } }, vertexShader: `attribute vec4 iS;uniform float uT,uWind;uniform vec3 uC;varying float vA,vY;void main(){vec3 box=vec3(26.,15.,15.);float sp=15.+iS.w*5.;vec3 o=vec3(iS.x*box.x+uT*uWind*(.8+.4*iS.w),iS.y*box.y-uT*sp,iS.z*box.z);vec3 b=uC-box*vec3(.5,.5,.72);vec3 p=mod(o-b,box)+b;vec3 d=normalize(vec3(uWind,-sp,0.));float L=.32+.35*iS.w;p-=d*position.y*L;vec4 v=viewMatrix*vec4(p,1.);v.x+=position.x*(.0028+.0012*iS.z);vA=smoothstep(.6,3.,-v.z)*(.35+.65*iS.w);vY=position.y;gl_Position=projectionMatrix*v;}`,
    fragmentShader: 'uniform float uA,uFl;uniform vec3 uCol;varying float vA,vY;void main(){gl_FragColor=vec4(uCol*(1.+uFl*8.),vA*uA*.30*smoothstep(0.,.3,vY)*smoothstep(1.,.5,vY));}' });
  const me = new T.Mesh(g, m); me.frustumCulled = false; me.renderOrder = 10; return me;
}
// ── 光の筋（ランプ・懐中電灯） ──
let coneGeo = null;
export function lightCone(len, r0, r1, color, k = 0.12) {
  if (!coneGeo) { coneGeo = new T.CylinderGeometry(1, 1, 1, 28, 1, true); coneGeo.translate(0, -0.5, 0); }
  const m = new T.ShaderMaterial({ ...addBlend, side: T.DoubleSide, uniforms: { uL: { value: len }, uR: { value: new T.Vector2(r0, r1) }, uCol: { value: new T.Color(...color) }, uK: { value: k }, uY: { value: -1e4 }, uT: LIT.uTime }, vertexShader: `uniform float uL;uniform vec2 uR;varying vec3 vP,vN,vV;varying float vT;void main(){vT=-position.y;float r=mix(uR.x,uR.y,vT);vec3 p=vec3(position.x*r,position.y*uL,position.z*r);vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*vec3(position.x,(uR.y-uR.x)/uL,position.z));vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: NOISE + `uniform vec3 uCol;uniform float uK,uT,uY;varying vec3 vP,vN,vV;varying float vT;void main(){float e=pow(min(1.,abs(dot(normalize(vN),normalize(vV)))+1e-4),1.7);float n=.65+.7*n3(vP*vec3(1.1,.9,1.1)+vec3(uT*.12,uT*.05,0.));gl_FragColor=vec4(uCol,uK*e*pow(max(0.,1.-vT),1.5)*smoothstep(0.,.03,vT)*n*smoothstep(uY-.02,uY+.22,vP.y));}` });
  const me = new T.Mesh(coneGeo, m); me.renderOrder = 7; me.frustumCulled = false; return me;
}
let glowTex = null;
export function glow(size, color, k = 1) {
  if (!glowTex) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.12, 'rgba(255,255,255,.55)'); r.addColorStop(0.4, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); glowTex = new T.CanvasTexture(c); }
  const m = new T.SpriteMaterial({ map: glowTex, color: new T.Color(...color).multiplyScalar(k), ...addBlend, fog: false }); const s = new T.Sprite(m); s.scale.set(size, size, 1); s.renderOrder = 7; return s;
}
// ── 割れたガラス ──
export class Shards {
  constructor(scene, n = 170) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0.6, 0, -0.5, -0.4, 0, 0.55, -0.25, 0], 3)); g.computeVertexNormals(); this.m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ color: 0xa9c4d6, roughness: 0.08, metalness: 0.85, side: T.DoubleSide, envMapIntensity: 2.2, emissive: 0x24323d }), n); this.m.frustumCulled = false; this.n = n; this.s = Array.from({ length: n }, () => ({ on: false })); this.i = 0; this.M = new T.Matrix4(); this.q = new T.Quaternion(); this.e = new T.Euler(); this.sc = new T.Vector3(); this.p = new T.Vector3(); this.m.count = n; for (let i = 0; i < n; i++) this.m.setMatrixAt(i, this.M.makeScale(0, 0, 0)); scene.add(this.m); this.live = 0; }
  burst(x0, y0, x1, y1, vx, vy, n = 70) { for (let k = 0; k < n; k++) { const s = this.s[this.i = (this.i + 1)%this.n]; Object.assign(s, { on: true, x: x0 + Math.random()*(x1 - x0), y: y0 + Math.random()*(y1 - y0), z: (Math.random() - 0.5)*2.2, vx: vx*(0.3 + Math.random()*0.9) + (Math.random() - 0.5)*2, vy: vy + (Math.random() - 0.35)*3, vz: (Math.random() - 0.5)*3.5, a: Math.random()*6, b: Math.random()*6, wa: (Math.random() - 0.5)*18, wb: (Math.random() - 0.5)*18, sz: 0.05 + Math.random()**2*0.26, t: 5 + Math.random()*3 }); } this.live = 9; }
  update(dt, W) { if (this.live <= 0) return; this.live -= dt; this.s.forEach((s, i) => { if (!s.on) return; s.t -= dt; s.vy -= 15*dt; s.x += s.vx*dt; s.y += s.vy*dt; s.z += s.vz*dt; s.a += s.wa*dt; s.b += s.wb*dt; if (s.vy < 0) { const g = W.ground(s.x, s.y + 0.2, 0.5); if (s.y < g + 0.015) { s.y = g + 0.015; if (s.vy < -2.5) { s.vy *= -0.28; s.vx *= 0.5; s.vz *= 0.5; s.wa *= 0.5; s.wb *= 0.5; } else { s.vx = s.vz = s.vy = s.wa = s.wb = 0; s.a += (Math.PI/2 - s.a)*0.3; } } } if (s.t <= 0 || s.y < W.minY) s.on = false; const k = s.on ? s.sz*Math.min(1, s.t) : 0; this.M.compose(this.p.set(s.x, s.y, s.z), this.q.setFromEuler(this.e.set(s.a, s.b, 0)), this.sc.set(k, k, k)); this.m.setMatrixAt(i, this.M); }); this.m.instanceMatrix.needsUpdate = true; }
}
// ── 遠景：写真の街並みを大きな幕に張り、手前に実物のビルを置く ──
export function backdrop(tex, o = {}) {
  const w = o.w || 230, h = w*2/3, g = new T.PlaneGeometry(w*2, h, 1, 1), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i)*2); tex.wrapS = T.MirroredRepeatWrapping;
  const m = new T.ShaderMaterial({ depthWrite: false, uniforms: { t: { value: tex }, k: { value: o.k ?? 1 }, tint: { value: new T.Color(...(o.tint || [1, 1, 1])) }, off: { value: 0 }, fl: LIT.uFlash, t2: { value: tex }, mx: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}', fragmentShader: 'uniform sampler2D t,t2;uniform float k,off,fl,mx;uniform vec3 tint;varying vec2 u;void main(){vec2 q=u;q.x+=off;q.y=clamp(q.y,.004,.996);vec3 c=texture2D(t,q).rgb;if(mx>.001)c=mix(c,texture2D(t2,q).rgb,mx);gl_FragColor=vec4(c*tint*k+fl*vec3(.25,.3,.42)*smoothstep(.45,1.,q.y),1.);}' });
  const me = new T.Mesh(g, m); me.renderOrder = -10; me.frustumCulled = false; me.userData.h = h; me.userData.w = w; return me;
}
