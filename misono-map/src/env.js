// 空・太陽・影・画面処理（周囲の陰り、かすみ、にじみ、色）
import * as THREE from 'three';
import { U, clamp, lerp, smooth } from './util.js';

const NOISE = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}`;
const skyU = { uSun: { value: new THREE.Vector3(0, 1, 0) }, uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uSunC: { value: new THREE.Color() }, uCloud: { value: .5 }, uStar: { value: 0 }, uTime: U.uTime, uDisk: { value: 1 }, uGray: { value: 0 } };
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: skyU,
  vertexShader: `varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
  fragmentShader: NOISE + /* glsl */`
varying vec3 vD;uniform vec3 uSun,uZen,uHor,uGlow,uSunC;uniform float uCloud,uTime,uStar,uDisk,uGray;
void main(){vec3 d=normalize(vD);float y=max(d.y,0.);float mu=dot(d,uSun);
 vec3 c=mix(uHor,uZen,1.-exp(-y*3.6));c+=uGlow*(pow(max(mu,0.),6.)*.35+pow(max(mu,0.),48.)*.7)*exp(-y*1.6);
 if(d.y>.015){vec2 q=d.xz/(d.y+.12);vec2 w=vec2(uTime*.0025,uTime*.0012);float n=fbm(q*1.15+w+fbm(q*.6)*.9);float m=smoothstep(1.-uCloud*.62,1.12-uCloud*.36,n+.12);
  float n2=fbm(q*1.15+w+uSun.xz*.16+fbm(q*.6)*.9);float lit=clamp(.55+(n-n2)*2.6,0.,1.);vec3 cc=mix(uHor*.72+uZen*.18,uSunC*.92+uHor*.25,lit);cc+=uGlow*pow(max(mu,0.),10.)*.5;
  float ci=smoothstep(.5,.95,fbm(vec2(q.x*.5,q.y*2.1)+w*.5))*.28;c=mix(c,uSunC*.55+uHor*.5,ci*smoothstep(.02,.3,d.y));c=mix(c,cc,m*smoothstep(.015,.16,d.y)*.93);}
 if(uStar>0.&&d.y>0.){vec2 s=vec2(atan(d.z,d.x)*90.,d.y*140.);float r=h21(floor(s));float g=length(fract(s)-.5);c+=uStar*step(.985,r)*smoothstep(.22,.0,g)*(.4+.6*h21(floor(s)+7.))*smoothstep(0.,.3,d.y);}
 c+=uSunC*uDisk*smoothstep(.99985,.99995,mu)*18.;
 if(uGray>0.){float l=dot(c,vec3(.25,.65,.10));c=mix(c,l*vec3(1.03,1.,.97),uGray);}
 gl_FragColor=vec4(c,1.);}`,
});
export const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), skyMat); sky.frustumCulled = false; sky.renderOrder = -10;

export const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.radius = 2.2;
// 2段目：街全体をおおう影。動かないので、太陽が動いたときだけ描き直す
export const sun2 = new THREE.DirectionalLight(0xffffff, 0); sun2.castShadow = true; sun2.shadow.mapSize.set(4096, 4096); sun2.shadow.bias = -0.0006; sun2.shadow.normalBias = 1.1; sun2.shadow.radius = 1.3; sun2.shadow.autoUpdate = false;
{ const k = 'lights_fragment_begin', re = /#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;
  if (!re.test(THREE.ShaderChunk[k])) console.error('light chunk changed');
  THREE.ShaderChunk[k] = THREE.ShaderChunk[k].replace(re, `#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
  DirectionalLight directionalLight = directionalLights[ 0 ]; getDirectionalLightInfo( directionalLight, directLight );
  #if defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 1 )
  if ( receiveShadow ) { DirectionalLightShadow d0 = directionalLightShadows[ 0 ], d1 = directionalLightShadows[ 1 ]; vec2 e2 = abs( vDirectionalShadowCoord[ 0 ].xy - .5 ); float ed = smoothstep( .40, .485, max( e2.x, e2.y ) ), s0 = 1., s1 = 1.;
    if ( ed < 1. ) s0 = getShadow( directionalShadowMap[ 0 ], d0.shadowMapSize, d0.shadowIntensity, d0.shadowBias, d0.shadowRadius, vDirectionalShadowCoord[ 0 ] );
    if ( ed > 0. ) s1 = getShadow( directionalShadowMap[ 1 ], d1.shadowMapSize, d1.shadowIntensity, d1.shadowBias, d1.shadowRadius, vDirectionalShadowCoord[ 1 ] );
    directLight.color *= mix( s0, s1, ed ); }
  #elif defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 )
  if ( receiveShadow ) { DirectionalLightShadow d0 = directionalLightShadows[ 0 ]; directLight.color *= getShadow( directionalShadowMap[ 0 ], d0.shadowMapSize, d0.shadowIntensity, d0.shadowBias, d0.shadowRadius, vDirectionalShadowCoord[ 0 ] ); }
  #endif
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`);
  // キャンピングカーの前照灯（スポットライト）は、点いているときだけ計算する
  const s = 'spotLight = spotLights[ i ];', i = THREE.ShaderChunk[k].indexOf(s), j = THREE.ShaderChunk[k].indexOf('RE_Direct( directLight', i); if (i < 0 || j < 0) console.error('light chunk changed'); else THREE.ShaderChunk[k] = THREE.ShaderChunk[k].slice(0, j) + 'if ( directLight.visible ) ' + THREE.ShaderChunk[k].slice(j); }
const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 0);
let pm, envRT, lastKey = '';
const envScene = new THREE.Scene(); const envSky = new THREE.Mesh(sky.geometry, skyMat); envSky.scale.setScalar(50); envSky.frustumCulled = false; envScene.add(envSky);
const envGround = new THREE.Mesh(new THREE.CircleGeometry(60, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x777777 })); envGround.position.y = -1.2; envScene.add(envGround);

export const state = { hour: 9.6, cloud: .42, fogC: new THREE.Color(), sunDir: new THREE.Vector3(), day: 1 };
const C = (r, g, b) => new THREE.Color(r, g, b);
// 太陽の高さ(度)ごとの空の色（リニア）
const KEY = [
  [-14, C(.007, .012, .030), C(.040, .042, .058), C(0, 0, 0), C(.02, .03, .06)],
  [-6, C(.018, .032, .085), C(.11, .085, .10), C(.18, .06, .03), C(.10, .08, .10)],
  [0, C(.075, .14, .32), C(.58, .34, .22), C(.95, .32, .08), C(1.0, .42, .18)],
  [7, C(.11, .23, .53), C(.68, .56, .45), C(.75, .38, .14), C(1.2, .82, .5)],
  [22, C(.10, .245, .62), C(.60, .70, .80), C(.38, .28, .16), C(1.25, 1.12, .94)],
  [60, C(.085, .23, .62), C(.56, .69, .84), C(.28, .24, .18), C(1.25, 1.2, 1.1)]];
export function setTime(renderer, scene, hour, cloud = state.cloud) {
  state.hour = hour; state.cloud = cloud; const lat = 35.9 * Math.PI / 180, dec = -4 * Math.PI / 180, ha = (hour - 11.68) * 15 * Math.PI / 180;
  const sy = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha), e = -Math.cos(dec) * Math.sin(ha), n = Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(ha);
  const el = Math.asin(sy) * 180 / Math.PI; state.sunDir.set(e, sy, -n).normalize(); state.el = el;
  let k = 0; while (k < KEY.length - 2 && el > KEY[k + 1][0]) k++; const a = KEY[k], b = KEY[k + 1], t = clamp((el - a[0]) / (b[0] - a[0]), 0, 1); const mix = (i) => a[i].clone().lerp(b[i], t);
  skyU.uSun.value.copy(state.sunDir); skyU.uZen.value.copy(mix(1)); skyU.uHor.value.copy(mix(2)); skyU.uGlow.value.copy(mix(3)); skyU.uSunC.value.copy(mix(4)); skyU.uCloud.value = cloud;
  const gray = cloud > .7 ? (cloud - .7) / .3 : 0; if (gray) { const g = C(.46, .5, .55).multiplyScalar(smooth(-8, 20, el)); skyU.uZen.value.lerp(g, gray * .8); skyU.uHor.value.lerp(g.clone().multiplyScalar(1.25), gray * .7); }
  skyU.uStar.value = smooth(-5, -11, el) * .8; const night = smooth(4, -5, el); U.uNight.value = night; state.day = 1 - night;
  const up = smooth(-1.5, 9, el); sun.color.setRGB(1.0, lerp(.55, .955, smooth(0, 24, el)), lerp(.26, .87, smooth(0, 28, el)));
  sun.intensity = 5.0 * up * (1 - gray * .72); if (el < -3) { state.sunDir.set(-.35, .8, .45).normalize(); sun.color.setRGB(.55, .68, 1); sun.intensity = .34 * night; }
  hemi.color.copy(skyU.uZen.value).lerp(skyU.uHor.value, .5); hemi.groundColor.setRGB(.2, .19, .17); hemi.intensity = .16 + night * .5;
  { const c = sun2.shadow.camera, w = 2050; c.left = c.bottom = -w; c.right = c.top = w; c.near = 10; c.far = 5200; c.updateProjectionMatrix(); sun2.target.position.set(90, 0, 55); sun2.position.copy(sun2.target.position).addScaledVector(state.sunDir, 2600); sun2.updateMatrixWorld(); sun2.target.updateMatrixWorld(); sun2.shadow.needsUpdate = true; }
  state.fogC.copy(skyU.uHor.value).lerp(skyU.uZen.value, .06);
  const key = hour.toFixed(2) + cloud.toFixed(2); if (key !== lastKey) { lastKey = key; envGround.material.color.setRGB(.30, .30, .28).multiplyScalar(.1 + up * .9); skyU.uDisk.value = 0; skyU.uGray.value = .52 * (1 - night); pm ||= new THREE.PMREMGenerator(renderer); const rt = pm.fromScene(envScene, 0, .1, 100); skyU.uDisk.value = 1; skyU.uGray.value = 0; scene.environment = rt.texture; envRT?.dispose(); envRT = rt; scene.environmentIntensity = 1.02; }
}
export function initEnv(scene) { scene.add(sky, sun, sun.target, sun2, sun2.target, hemi); }

// 影の範囲はカメラが見ている場所と距離に合わせる
const tmp = new THREE.Vector3(), sx = new THREE.Vector3(), sy_ = new THREE.Vector3();
export function fitShadow(focus, size) {
  const c = sun.shadow.camera; size = Math.pow(1.18, Math.round(Math.log(size) / Math.log(1.18)));
  if (c.right !== size) { c.left = -size; c.right = size; c.top = size; c.bottom = -size; c.near = 10; c.far = 2600; c.updateProjectionMatrix(); sun.shadow.normalBias = size * .0011; sun.shadow.bias = -(.07 + size * .0008) / 2590; }
  const tx = size * 2 / sun.shadow.mapSize.x; sx.crossVectors(sun.up, state.sunDir).normalize(); sy_.crossVectors(state.sunDir, sx);
  const a = Math.round(focus.dot(sx) / tx) * tx, b = Math.round(focus.dot(sy_) / tx) * tx, d = focus.dot(state.sunDir);
  tmp.copy(sx).multiplyScalar(a).addScaledVector(sy_, b).addScaledVector(state.sunDir, d); sun.target.position.copy(tmp); sun.position.copy(tmp).addScaledVector(state.sunDir, 1300); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
}

// ---- 画面処理 ----
const VS = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const qs = new THREE.Scene(); qs.add(quad); const qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const mat = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
export class Pipeline {
  constructor(r) {
    this.r = r; this.samples = 4; this.ao = true; const T = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, ...o });
    this.main = T({ samples: this.samples }); this.main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.aoA = new THREE.WebGLRenderTarget(4, 4, { format: THREE.RGBAFormat }); this.aoB = this.aoA.clone(); this.bl = [0, 1, 2, 3, 4].map(() => T()); this.bu = [0, 1, 2, 3].map(() => T());
    this.mAO = mat(/* glsl */`varying vec2 v;uniform sampler2D tD;uniform vec2 uPx;uniform vec4 uP;uniform mat4 uIP;
float lz(vec2 p){float d=texture2D(tD,p).r;float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 vp(vec2 p){p=(floor(p/uPx)+.5)*uPx;float z=lz(p);return vec3((p*2.-1.)*uP.zw*z,-z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float d=texture2D(tD,v).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec2 c=v+uPx*.25;vec3 P=vp(c);
 vec3 r=vp(c+vec2(uPx.x,0.))-P,l=P-vp(c-vec2(uPx.x,0.)),u=vp(c+vec2(0.,uPx.y))-P,b=P-vp(c-vec2(0.,uPx.y));
 vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
 float R=clamp(.5+(-P.z)*.022,.5,16.);float sr=R/(-P.z)/uP.w*.5;sr=clamp(sr,uPx.y*3.,.22);float ph=ign(gl_FragCoord.xy)*6.2831,s=0.;const int K=14;
 for(int i=0;i<K;i++){float t=(float(i)+.5)/float(K);float a=ph+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*sr*sqrt(t);o.x*=uP.w/uP.z;vec3 q=vp(c+o)-P;float L=length(q);s+=max(0.,dot(q,N)/(L+1e-4)-.09)*smoothstep(R*1.6,R*.35,L);}
 gl_FragColor=vec4(vec3(clamp(1.-s/float(K)*1.9,0.,1.)),1.);}`, { tD: { value: null }, uPx: { value: new THREE.Vector2() }, uP: { value: new THREE.Vector4() }, uIP: { value: new THREE.Matrix4() } });
    this.mBlur = mat(/* glsl */`varying vec2 v;uniform sampler2D tA,tD;uniform vec2 uPx;uniform vec4 uP;float lz(vec2 p){float z=texture2D(tD,p).r*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
void main(){float z=lz(v),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 o=(vec2(i,j)+.5)*uPx;float q=lz(v+o);float k=exp(-abs(q-z)/(z*.012+.05));s+=texture2D(tA,v+o).r*k;w+=k;}gl_FragColor=vec4(vec3(s/max(w,1e-3)),1.);}`, { tA: { value: null }, tD: { value: null }, uPx: { value: new THREE.Vector2() }, uP: { value: new THREE.Vector4() } });
    this.mDown = mat(/* glsl */`varying vec2 v;uniform sampler2D tA;uniform vec2 uPx;uniform float uT;vec3 f(vec2 o){vec3 c=min(texture2D(tA,v+o*uPx).rgb,vec3(30.));if(uT>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uT,uT*2.2,l);}return c;}
void main(){gl_FragColor=vec4((f(vec2(-1,-1))+f(vec2(1,-1))+f(vec2(-1,1))+f(vec2(1,1))+f(vec2(0.))*2.)/6.,1.);}`, { tA: { value: null }, uPx: { value: new THREE.Vector2() }, uT: { value: 0 } });
    this.mUp = mat(/* glsl */`varying vec2 v;uniform sampler2D tA,tB;uniform vec2 uPx;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tA,v+vec2(i,j)*uPx).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(c/16.+texture2D(tB,v).rgb,1.);}`, { tA: { value: null }, tB: { value: null }, uPx: { value: new THREE.Vector2() } });
    this.mFin = mat(/* glsl */`varying vec2 v;uniform sampler2D tC,tD,tA,tB;uniform vec4 uP;uniform vec3 uFog,uCamP,uSun,uGlow;uniform mat4 uIV;uniform float uExp,uBloom,uHaze,uAO,uT;
float lz(float d){float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(tC,v).rgb;float d=texture2D(tD,v).r;
 if(d<.99999){float z=lz(d);vec3 q=vec3((v*2.-1.)*uP.zw*z,-z);float L=length(q);c*=mix(1.,texture2D(tA,v).r,uAO*smoothstep(4500.,1500.,L));vec3 D=mat3(uIV)*(q/L);
  float H=140.,y0=uCamP.y,y1=uCamP.y+D.y*L;float dy=(y1-y0)/H;float k=abs(dy)>.001?(exp(-max(y0,0.)/H)-exp(-max(y1,0.)/H))/dy:exp(-max(y0,0.)/H);float f=1.-exp(-L*uHaze*(k*.9+.16));vec3 fc=uFog+uGlow*pow(max(dot(D,uSun),0.),8.)*.35;c=mix(c,fc,clamp(f,0.,1.));}
 c+=texture2D(tB,v).rgb*uBloom;c=aces(c*uExp);c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.16);vec2 w=v-.5;c*=1.-dot(w,w)*.30;
 c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*913.+uT)-.5)/255.;gl_FragColor=vec4(c,1.);}`,
      { tC: { value: null }, tD: { value: null }, tA: { value: null }, tB: { value: null }, uP: { value: new THREE.Vector4() }, uFog: { value: new THREE.Color() }, uGlow: skyU.uGlow, uSun: skyU.uSun, uCamP: { value: new THREE.Vector3() }, uIV: { value: new THREE.Matrix4() }, uExp: { value: 1 }, uBloom: { value: .05 }, uHaze: { value: .0002 }, uAO: { value: .72 }, uT: { value: 0 } });
    this.white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.white.needsUpdate = true;
  }
  size(w, h) { this.w = w; this.h = h; this.main.setSize(w, h); const a = w >> 1, b = h >> 1; this.aoA.setSize(a, b); this.aoB.setSize(a, b); this.bl.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); this.bu.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); }
  pass(m, rt) { quad.material = m; this.r.setRenderTarget(rt); this.r.render(qs, qc); }
  render(scene, cam) {
    const r = this.r; r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); const auto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    const ty = Math.tan(cam.fov * Math.PI / 360), P = [cam.near, cam.far, ty * cam.aspect, ty], D = this.main.depthTexture;
    if (this.ao) { const m = this.mAO.uniforms; m.tD.value = D; m.uPx.value.set(1 / this.w, 1 / this.h); m.uP.value.set(...P); this.pass(this.mAO, this.aoA); const b = this.mBlur.uniforms; b.tA.value = this.aoA.texture; b.tD.value = D; b.uPx.value.set(2 / this.w, 2 / this.h); b.uP.value.set(...P); this.pass(this.mBlur, this.aoB); }
    let src = this.main; this.bl.forEach((t, i) => { const u = this.mDown.uniforms; u.tA.value = src.texture; u.uPx.value.set(1 / src.width, 1 / src.height); u.uT.value = i ? 0 : lerp(1.6, .55, U.uNight.value); this.pass(this.mDown, t); src = t; });
    for (let i = 3; i >= 0; i--) { const u = this.mUp.uniforms; u.tA.value = src.texture; u.tB.value = this.bl[i].texture; u.uPx.value.set(1 / src.width, 1 / src.height); this.pass(this.mUp, this.bu[i]); src = this.bu[i]; }
    const f = this.mFin.uniforms; f.tC.value = this.main.texture; f.tD.value = D; f.tA.value = this.ao ? this.aoB.texture : this.white; f.tB.value = src.texture; f.uP.value.set(...P); f.uFog.value.copy(state.fogC); f.uCamP.value.copy(cam.position); f.uIV.value.copy(cam.matrixWorld); f.uExp.value = lerp(1.04, 2.1, U.uNight.value) * (1 + .34 * smooth(16, 2, state.el) * (1 - U.uNight.value)); f.uBloom.value = lerp(.035, .12, U.uNight.value); f.uHaze.value = .00021 + Math.max(0, state.cloud - .6) * .0011; f.uT.value = U.uTime.value % 10;
    this.pass(this.mFin, null); r.shadowMap.autoUpdate = auto;
  }
}
