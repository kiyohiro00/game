// 材質と照明。動くもの（人・小道具）は近くの灯り6個を直接計算し、動かない背景は焼き付けた明るさを使う。
import * as T from '../lib/three.module.js';
export const NL = 6;
export const LIT = {
  uLp: { value: Array.from({ length: NL }, () => new T.Vector4(0, -999, 0, 1)) },   // 視点座標での位置と届く距離
  uLc: { value: Array.from({ length: NL }, () => new T.Vector3()) },
  uRim: { value: new T.Color(0.10, 0.14, 0.20) }, uTime: { value: 0 }, uWet: { value: 0 }, uFlash: { value: 0 }, uAmb: { value: new T.Color(0.02, 0.025, 0.035) },
  uDp: { value: Array.from({ length: 4 }, () => new T.Vector4(0, -999, 0, 1)) }, uDc: { value: Array.from({ length: 4 }, () => new T.Vector3()) }, uDd: { value: Array.from({ length: 4 }, () => new T.Vector4(0, -1, 0, -2)) },
  uFill: { value: new T.Color(0.1, 0.12, 0.14) }, uHurt: { value: 0 }, uPlayer: { value: new T.Vector3() },
};
const NOISE = `
 float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
export { NOISE };
const ND = 4;
const DYN_DECL = `uniform vec4 uDp[${ND}];uniform vec3 uDc[${ND}];uniform vec4 uDd[${ND}];
 vec3 dynL(int i,vec3 P,out vec3 dir){vec3 lv=uDp[i].xyz-P;float d2=dot(lv,lv),R=uDp[i].w;dir=normalize(lv);float f=max(0.,1.-d2/(R*R));f*=f/(1.+d2*.10);if(uDd[i].w>-1.5){float c=dot(-dir,uDd[i].xyz);f*=smoothstep(uDd[i].w,mix(uDd[i].w,1.,.45),c);}return uDc[i]*f;}`;
const DYN_LIT = `for(int i=0;i<${ND};i++){vec3 dr;vec3 c=dynL(i,geometryPosition,dr);if(c.x+c.y+c.z>.001){IncidentLight dl;dl.direction=dr;dl.color=c;dl.visible=true;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}}`;
const LIGHTS_DECL = `uniform vec4 uLp[${NL}];uniform vec3 uLc[${NL}];uniform vec3 uRim,uAmb,uFill;uniform float uTime,uFlash;` + DYN_DECL;
const LIGHTS_LOOP = `
 for(int i=0;i<${NL};i++){vec3 lv=uLp[i].xyz-geometryPosition;float d2=dot(lv,lv),R=uLp[i].w;float f=max(0.,1.-d2/(R*R));f*=f/(1.+d2*.55);
   if(f>0.001){IncidentLight dl;dl.direction=normalize(lv);dl.color=uLc[i]*f;dl.visible=true;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}}` + DYN_LIT;
const bind = (sh, extra) => { for (const k in LIT) sh.uniforms[k] = LIT[k]; if (extra) Object.assign(sh.uniforms, extra); };

// ── 人体（肌・髪・布・革を頂点の材質番号で描き分ける） ──
export function humanMaterial(face, opt = {}) {
  const m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0 }), U = { uFace: { value: face }, uTint: { value: new T.Color(opt.tint ?? 0xffffff) }, uWetC: { value: 0 }, uGlow: { value: opt.glow ?? 1 } };
  m.userData.U = U; m.envMapIntensity = 0.9;
  m.onBeforeCompile = (sh) => { bind(sh, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aCol,aMat;varying vec3 vRest,vCol,vRN;varying vec2 vMat;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest=position;vRN=normal;vCol=aCol.rgb*aCol.rgb;vMat=vec2(aMat.x*255.,aMat.y);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
 varying vec3 vRest,vCol,vRN;varying vec2 vMat;uniform sampler2D uFace;uniform vec3 uTint;uniform float uWetC,uGlow;float gM,gR,gGlow;${LIGHTS_DECL}${NOISE}
 float hgt(vec3 p){float px=clamp(length(fwidth(p))*260.,0.,1.);
   if(gM>1.5&&gM<3.5)return (n3(p*vec3(70.,52.,70.))*.0011+n3(p*150.)*.0006*(1.-px));
   if(gM>.5&&gM<1.5)return n3(vec3(atan(p.x,p.z+.02)*70.,p.y*26.,1.))*.0022*(1.-px*.7);
   if(gM>4.5&&gM<5.5)return n3(p*230.)*.0004*(1.-px);return n3(p*420.)*.00012*(1.-px);}`)
      .replace('#include <color_fragment>', `gM=floor(vMat.x+.5);gR=vMat.y;gGlow=0.;vec3 bc=vCol;
 if(gM<.5&&vRest.y>1.48){vec2 fu=vec2(.5+vRest.x*3.97*(1.+.5*smoothstep(1.592,1.572,vRest.y)*smoothstep(1.525,1.545,vRest.y)),1.-(.48+(1.6245-vRest.y)*4.263));
   float w=smoothstep(.25,.62,vRN.z)*smoothstep(.045,.10,fu.y)*smoothstep(.80,.74,fu.y)*smoothstep(.225,.175,abs(fu.x-.5));
   bc=mix(bc,texture2D(uFace,fu).rgb,w);}
 float ax=abs(vRest.x),sl=(ax-.175-vRest.y+1.405)*.70711;
 if(gM>1.5&&gM<2.5){float yk=vRest.y-1.302+.25*max(0.,ax-.10);vec3 navy=vec3(.017,.024,.033);
   if(yk>0.&&sl<.055)bc=navy*(.8+.4*n3(vRest*30.));else if(ax>.155&&sl>.0&&sl<.055)bc=navy;
   if(abs(yk)<.0022&&sl<.05)bc*=.25;if(sl>.372&&sl<.392){bc=vec3(.60,.64,.66);gM=6.;gR=.3;}
   if(vRest.y<.868||sl>.492){bc=navy*(.7+.5*smoothstep(-.3,.6,sin((sl>.4?atan(vRest.z+.015,vRest.x)*30.:vRest.x*420.+vRest.z*420.))));gR=.9;}
   if(vRest.z>.05&&ax<.0045){bc=vec3(.02);gR=.4;}
   float pk=abs((ax-.115)*.8+(vRest.y-.985)*.45);if(vRest.z>.03&&pk<.003&&abs(vRest.y-.985)<.065)bc*=.18;}
 else if(gM>3.5&&gM<4.5){if(vRest.y<.031){bc=vec3(.62,.59,.52)*(vRest.y<.008?.4:1.);if(abs(vRest.y-.022)<.0014)bc*=.45;}
   else if(vRest.z<-.052)bc=vec3(.55,.14,.015);else if(vRest.z>.04&&vRest.z<.12&&abs(ax-.112)<.021&&vRN.y>.35)bc=vec3(.52,.49,.43);else if(abs(vRest.z-.02+.35*(vRest.y-.05))<.008&&vRest.y<.075)bc=vec3(.55,.53,.5);}
 else if(gM>7.5&&gM<8.5){if(vRest.z<-.10&&abs(vRest.y-1.238)<.012){bc=vec3(.66,.70,.72);gR=.3;gM=6.;}else if(vRest.z<-.215&&length(vRest.xy-vec2(.05,1.335))<.011)gM=7.;else gM=5.;}
 else if(gM>8.5&&gM<9.5){if(abs(vRest.y-1.195)<.013){bc=vec3(.68,.72,.62);gR=.3;gM=6.;}else gM=3.;}
 else if(gM>9.5){if(vRest.z>.03&&vRest.y>1.20&&ax<(vRest.y-1.20)*.26)bc=vec3(.05,.21,.24);else if(vRest.z>.03&&ax<.003)bc*=.4;gM=3.;}
 if(gM>1.5&&gM<4.5)bc*=.86+.28*n3(vRest*vec3(330.,330.,330.))*(1.-clamp(length(fwidth(vRest))*260.,0.,1.));
 if(gM>1.5)bc*=uTint;bc*=1.-.35*uWetC*step(1.5,gM);gR=mix(gR,gR*.45,uWetC*(gM<.5?.5:.8));
 if(gM>6.5)gGlow=1.;diffuseColor.rgb=bc;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=gR;')
      .replace('#include <normal_fragment_maps>', `{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float h0=hgt(vRest),hx=hgt(vRest+dFdx(vRest))-h0,hy=hgt(vRest+dFdy(vRest))-h0;vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2));}`)
      .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\n' + LIGHTS_LOOP)
      .replace('#include <opaque_fragment>', `
 float nv=max(0.,dot(normal,normalize(vViewPosition)));
 float rim=pow(1.-nv,3.2);outgoingLight+=uRim*rim*(gM<.5?.55:gM<1.5?.35:.8)*(.6+.4*normal.y)*(1.+uFlash*6.);
 outgoingLight+=uAmb*diffuseColor.rgb*(1.+.5*normal.y)+uFlash*vec3(.5,.6,.8)*diffuseColor.rgb*max(0.,normal.y*.6+.3);
 outgoingLight+=diffuseColor.rgb*uFill*(.25+.75*nv)*(.75+.25*normal.y);
 if(gM<.5){float w=0.;outgoingLight+=diffuseColor.rgb*vec3(.55,.16,.08)*dot(reflectedLight.directDiffuse,vec3(.33))*.35;}
 if(gM>5.5&&gM<6.5)outgoingLight+=diffuseColor.rgb*pow(nv,1.5)*(uLc[0]+uLc[1])*.05;
 outgoingLight+=gGlow*uGlow*vec3(3.,.35,.08)*(.55+.45*step(.0,sin(uTime*5.)));
 #include <opaque_fragment>
 gl_FragColor.a=1.;`);
  };
  m.customProgramCacheKey = () => 'human';
  return m;
}
// ── 動く小道具 ──
export function propMaterial(o = {}) {
  const { det = 0, wet = 0, ...std } = o, m = new T.MeshStandardMaterial(std);
  m.onBeforeCompile = (sh) => { bind(sh);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${LIGHTS_DECL}`)
      .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\n' + LIGHTS_LOOP)
      .replace('#include <opaque_fragment>', `outgoingLight+=uAmb*diffuseColor.rgb+uFlash*vec3(.5,.6,.8)*diffuseColor.rgb*.5+diffuseColor.rgb*uFill*.4*(.4+.6*max(0.,dot(normal,normalize(vViewPosition))));outgoingLight+=uRim*pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.)*.25;
 #include <opaque_fragment>\n${o.transparent ? '' : `gl_FragColor.a=${(1 - wet).toFixed(2)};`}`);
  };
  m.customProgramCacheKey = () => 'prop' + (o.transparent ? 't' : '') + wet;
  return m;
}
// ── 背景（焼き付け照明） ── aLm: 焼いた明るさ（sqrt/4 で保存）
export function staticMaterial(o = {}) {
  const { wet = 0, tex2 = 0, emis = null, emisK = 1, dirt = 0.5, tint = 0xffffff, bump = 0.6, ...std } = o;
  const m = new T.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...std });
  const U = { uWetK: { value: wet }, uDirt: { value: dirt }, uEm: { value: emisK }, uBump: { value: bump } }; m.userData.U = U; m.envMapIntensity = o.envMapIntensity ?? 0.6;
  m.onBeforeCompile = (sh) => { bind(sh, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aLm;attribute vec3 aTint;varying vec3 vLm,vWp,vWn,vTi;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLm=aLm*aLm*16.;vTi=aTint*aTint;vWp=position;vWn=normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
 varying vec3 vLm,vWp,vWn,vTi;uniform float uWetK,uDirt,uEm,uBump,uWet;uniform vec3 uAmb,uFill;uniform float uTime,uFlash;${NOISE}${DYN_DECL}\nfloat gWet;`)
      .replace('#include <map_fragment>', `
 #ifdef USE_MAP
 vec4 tx=texture2D(map,vMapUv);${tex2 ? 'vec3 t2=texture2D(map,vMapUv*.237+.31).rgb;float tl=dot(t2,vec3(.33));tx.rgb*=mix(1.,tl/' + tex2.toFixed(3) + ',.55);' : ''}
 diffuseColor*=tx;
 #endif
 diffuseColor.rgb*=vTi;
 float dn=n2(vWp.xy*.55+vWp.z*.7)*.6+n2(vWp.xy*2.3+vWp.z*1.9)*.4;diffuseColor.rgb*=1.-uDirt*(.55*dn+.25*n2(vWp.xz*1.3));
 float up=smoothstep(.55,.9,vWn.y);float pud=smoothstep(.42,.62,n2(vWp.xz*.75)+.25*n2(vWp.xz*2.9));
 gWet=uWetK*max(uWet,.0)*up*(.35+.65*pud);diffuseColor.rgb*=1.-.42*gWet;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.06,gWet);')
      .replace('#include <normal_fragment_maps>', `
 #ifdef USE_MAP
 if(uBump>0.){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float px=clamp(length(fwidth(vMapUv))*90.,0.,1.);vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);float h0=dot(texture2D(map,vMapUv).rgb,vec3(.33)),hx=dot(texture2D(map,vMapUv+du).rgb,vec3(.33))-h0,hy=dot(texture2D(map,vMapUv+dv).rgb,vec3(.33))-h0;
 vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(hx*r1+hy*r2)*uBump*.022*(1.-px)*(1.-gWet));}
 #endif`)
      .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\nreflectedLight.indirectDiffuse+=(vLm+uAmb*(1.+vWn.y*.5)+uFill*(.10+.42*max(0.,vWn.z)+.30*max(0.,vWn.y))*smoothstep(1.395,1.25,vWp.z)*smoothstep(-9.,-3.,vWp.z)+uFlash*vec3(.5,.6,.8)*(.35+.65*max(0.,vWn.y)))*BRDF_Lambert(material.diffuseColor)*3.14159;\n' + DYN_LIT)
      .replace('#include <opaque_fragment>', `${emis ? `outgoingLight+=${emis};` : ''}
 #include <opaque_fragment>
 gl_FragColor.a=1.-.92*gWet;`);
  };
  m.customProgramCacheKey = () => 'static' + (tex2 || 0) + (emis || '');
  return m;
}
// 光をたす描画。アルファ（濡れ具合の記録）には触らない
export const addBlend = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendEquation: T.AddEquation, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor };
export const mixBlend = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor };
