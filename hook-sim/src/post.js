// HDR描画 → 接触陰影(AO) → ブルーム → 背景ボケ → 現像(トーンマップ) までの自前パイプライン。
import * as T from 'three';

// three標準の影を、遮蔽物までの距離で半影が広がる PCSS に差し替える（平行光1灯だけに使う）。
export function installSoftShadows(){
 const key='shadowmap_pars_fragment',src=T.ShaderChunk[key];
 const a=src.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),b=src.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )');
 const body=`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
   float phi=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float zr=shadowCoord.z,sum=0.,cnt=0.;vec2 px=1./shadowMapSize;float wide=30.*px.x;
   for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.),t=float(i)*2.39996323+phi;float d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+wide*r*vec2(cos(t),sin(t))));if(d<zr-.0004){sum+=d;cnt+=1.;}}
   if(cnt>.5){
     float pen=clamp((zr-sum/cnt)*shadowRadius,1.3*px.x,wide);shadow=0.;
     for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),t=float(i)*2.39996323+phi;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+pen*r*vec2(cos(t),sin(t)),zr);}
     shadow/=22.;
   }
  `;
 if(a>0&&b>a)T.ShaderChunk[key]=src.slice(0,a)+body+src.slice(b)
}

const VERT='varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass=(frag,uniforms,defines={})=>new T.ShaderMaterial({vertexShader:VERT,fragmentShader:'precision highp float;varying vec2 uv0;\n'+frag,uniforms:Object.fromEntries(Object.entries(uniforms).map(([k,value])=>[k,{value}])),defines,depthTest:false,depthWrite:false,toneMapped:false});
const DEPTH=`uniform sampler2D tDepth;uniform vec2 clip;uniform vec2 tanHalf;
 float lin(vec2 u){float z=texture2D(tDepth,u).x*2.-1.;return 2.*clip.x*clip.y/(clip.y+clip.x-z*(clip.y-clip.x));}
 vec3 view(vec2 u){float d=lin(u);return vec3((u*2.-1.)*tanHalf*d,-d);}`;

export function createPost(renderer){
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),stage=new T.Scene();stage.add(quad);quad.frustumCulled=false;
 const RT=(o={})=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,...o});
 let main=null,samples=-1;
 const ao=[RT({type:T.UnsignedByteType}),RT({type:T.UnsignedByteType})],mips=Array.from({length:6},()=>RT()),ups=Array.from({length:5},()=>RT()),blur=RT(),soft=RT(),small=RT();
 const clip=new T.Vector2(),tanHalf=new T.Vector2();
 const mAO=pass(DEPTH+`uniform vec2 res;uniform float radius;
  void main(){float d0=lin(uv0);if(d0>clip.y*.96){gl_FragColor=vec4(1.);return;}
   vec2 e=1./res;vec3 p=view(uv0),r=view(uv0+vec2(e.x,0.)),l=view(uv0-vec2(e.x,0.)),u=view(uv0+vec2(0.,e.y)),b=view(uv0-vec2(0.,e.y));
   vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(u.z-p.z)<abs(p.z-b.z)?u-p:p-b;vec3 n=normalize(cross(dx,dy));
   float phi=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float sum=0.;
   vec2 scale=radius/(tanHalf*2.*d0);scale=min(scale,vec2(.22));
   for(int i=0;i<18;i++){float q=(float(i)+.5)/18.,t=float(i)*2.39996323+phi;vec2 o=vec2(cos(t),sin(t))*q*scale;
     vec3 v=view(uv0+o)-p;float len2=dot(v,v);sum+=max(0.,dot(v,n)-.0012*d0)/(len2+radius*radius*.012)*smoothstep(radius*1.5,radius*.55,sqrt(len2));}
   gl_FragColor=vec4(vec3(clamp(1.-sum*radius*.1,0.,1.)),1.);}`,{tDepth:null,clip,tanHalf,res:new T.Vector2(),radius:80});
 const mAOBlur=pass(DEPTH+`uniform sampler2D tMap;uniform vec2 dir;
  void main(){float d0=lin(uv0),s=0.,w=0.;for(int i=-4;i<=4;i++){vec2 u=uv0+dir*float(i);float k=exp(-float(i*i)*.09)*exp(-abs(lin(u)-d0)*.09);s+=texture2D(tMap,u).x*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`,{tDepth:null,clip,tanHalf,tMap:null,dir:new T.Vector2()});
 const mDown=pass(`uniform sampler2D tMap;uniform vec2 px;uniform float first;
  vec3 s(vec2 o){vec3 c=min(texture2D(tMap,uv0+o*px).rgb,vec3(24.));if(first>.5){float m=max(c.r,max(c.g,c.b));c*=smoothstep(1.15,2.6,m);c/=1.+max(c.r,max(c.g,c.b))*.09;}return c;}
  void main(){vec3 c=s(vec2(0.))*.125+(s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.125+(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,-2.))+s(vec2(0.,2.)))*.0625+(s(vec2(-2.,-2.))+s(vec2(2.,-2.))+s(vec2(-2.,2.))+s(vec2(2.,2.)))*.03125;gl_FragColor=vec4(c,1.);}`,{tMap:null,px:new T.Vector2(),first:0});
 const mUp=pass(`uniform sampler2D tMap,tBase;uniform vec2 px;
  void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(x==0?2.:1.)*(y==0?2.:1.)/16.;c+=texture2D(tMap,uv0+vec2(float(x),float(y))*px).rgb*w;}gl_FragColor=vec4(texture2D(tBase,uv0).rgb+c*.82,1.);}`,{tMap:null,tBase:null,px:new T.Vector2()});
 const COC=`uniform float focus,far0,far1;float coc(vec2 u){float d=lin(u)-focus;return smoothstep(far0,far1,d);}`;
 const mCopy=pass(DEPTH+COC+`uniform sampler2D tMap;void main(){vec3 c=min(texture2D(tMap,uv0).rgb,vec3(14.));gl_FragColor=vec4(c,coc(uv0));}`,{tDepth:null,clip,tanHalf,tMap:null,focus:1000,far0:400,far1:1800});
 const mBokeh=pass(`uniform sampler2D tMap;uniform vec2 px;uniform float size;
  void main(){vec4 c0=texture2D(tMap,uv0);vec3 s=c0.rgb;float w=1.;float phi=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   for(int i=0;i<48;i++){float r=sqrt((float(i)+.5)/48.),t=float(i)*2.39996323+phi;vec4 c=texture2D(tMap,uv0+vec2(cos(t),sin(t))*r*size*px);float k=c.a*(1.+.5*min(3.,max(c.r,max(c.g,c.b))));s+=c.rgb*k;w+=k;}
   gl_FragColor=vec4(s/w,c0.a);}`,{tMap:null,px:new T.Vector2(),size:14});
 const mSoft=pass(`uniform sampler2D tMap;uniform vec2 px;void main(){vec4 s=vec4(0.);float w=0.;for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){vec4 c=texture2D(tMap,uv0+vec2(float(x),float(y))*px*1.25);float k=(.04+c.a)*exp(-float(x*x+y*y)*.22);s+=c*k;w+=k;}gl_FragColor=s/w;}`,{tMap:null,px:new T.Vector2()});
 const mOut=pass(DEPTH+COC+`uniform sampler2D tMap,tAO,tBloom,tBlur;uniform float useAO,useDOF,bloom,exposure,time,vignette,dim;uniform vec2 res;
  vec3 neutral(vec3 c){float s=.8-.04,d=.15;float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<s)return c;float k=1.-s,n=1.-k*k/(p+k-s);c*=n/p;float g=1.-1./(d*(p-n)+1.);return mix(c,vec3(n),g);}
  float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  void main(){vec2 q=uv0-.5;float r2=dot(q,q);vec2 ca=q*r2*.0014;
   vec3 c=vec3(texture2D(tMap,uv0+ca).r,texture2D(tMap,uv0).g,texture2D(tMap,uv0-ca).b);
   if(useAO>.5){float a=texture2D(tAO,uv0).x,l=dot(c,vec3(.25,.6,.15));a=mix(a,1.,smoothstep(1.3,3.2,l));c*=mix(vec3(a),pow(vec3(a),vec3(.86,.93,1.)),.7);}
   if(useDOF>.5){vec4 b=texture2D(tBlur,uv0);c=mix(c,b.rgb,smoothstep(.02,.35,coc(uv0)));}
   c+=texture2D(tBloom,uv0).rgb*bloom;c*=exposure;
   c=neutral(max(c,0.));c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.06);
   c*=1.-vignette*smoothstep(.16,.62,r2);
   c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
   c=mix(c,smoothstep(0.,1.,c),.13);
   c+=(hash(gl_FragCoord.xy+fract(time)*517.)-.5)*.013;gl_FragColor=vec4(c,1.);}`,
  {tDepth:null,clip,tanHalf,focus:1000,far0:400,far1:1800,tMap:null,tAO:null,tBloom:null,tBlur:null,useAO:1,useDOF:0,bloom:.5,exposure:1,time:0,vignette:.34,dim:0,res:new T.Vector2()});
 function blit(mat,target){quad.material=mat;renderer.setRenderTarget(target);renderer.render(stage,cam)}
 let W=0,H=0;
 function size(w,h,msaa){
  if(main&&w===W&&h===H&&msaa===samples)return;W=w;H=h;
  if(!main||msaa!==samples){main?.dispose();samples=msaa;const depth=new T.DepthTexture(w,h,T.UnsignedIntType);main=RT({depthBuffer:true,depthTexture:depth,samples:msaa})}
  main.setSize(w,h);const hw=Math.max(2,w>>1),hh=Math.max(2,h>>1);
  ao.forEach(t=>t.setSize(hw,hh));const qw=Math.max(2,Math.round(w/3)),qh=Math.max(2,Math.round(h/3));blur.setSize(qw,qh);soft.setSize(qw,qh);small.setSize(qw,qh);
  mips.forEach((m,i)=>m.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))));ups.forEach((m,i)=>m.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))))
 }
 function render(scene,camera,o){
  renderer.setRenderTarget(main);renderer.render(scene,camera);
  clip.set(camera.near,camera.far);tanHalf.y=Math.tan(camera.fov*Math.PI/360);tanHalf.x=tanHalf.y*camera.aspect;
  const depth=main.depthTexture,u=mOut.uniforms;
  if(o.ao){
    mAO.uniforms.tDepth.value=depth;mAO.uniforms.res.value.set(ao[0].width,ao[0].height);mAO.uniforms.radius.value=o.aoRadius||80;blit(mAO,ao[0]);
    mAOBlur.uniforms.tDepth.value=depth;mAOBlur.uniforms.tMap.value=ao[0].texture;mAOBlur.uniforms.dir.value.set(1/ao[0].width,0);blit(mAOBlur,ao[1]);
    mAOBlur.uniforms.tMap.value=ao[1].texture;mAOBlur.uniforms.dir.value.set(0,1/ao[0].height);blit(mAOBlur,ao[0])
  }
  let src=main;mips.forEach((m,i)=>{mDown.uniforms.tMap.value=src.texture;mDown.uniforms.px.value.set(1/src.width,1/src.height);mDown.uniforms.first.value=i?0:1;blit(mDown,m);src=m});
  let up=mips[5];for(let i=4;i>=0;i--){mUp.uniforms.tMap.value=up.texture;mUp.uniforms.tBase.value=mips[i].texture;mUp.uniforms.px.value.set(1/up.width,1/up.height);blit(mUp,ups[i]);up=ups[i]}
  if(o.dof){
    for(const m of [mCopy,mOut]){m.uniforms.focus.value=o.focus;m.uniforms.far0.value=o.far0;m.uniforms.far1.value=o.far1}
    mCopy.uniforms.tDepth.value=depth;mCopy.uniforms.tMap.value=main.texture;blit(mCopy,small);
    mBokeh.uniforms.tMap.value=small.texture;mBokeh.uniforms.px.value.set(1/small.width,1/small.height);mBokeh.uniforms.size.value=o.dof*H/1500;blit(mBokeh,blur);mSoft.uniforms.tMap.value=blur.texture;mSoft.uniforms.px.value.set(1/blur.width,1/blur.height);blit(mSoft,soft)
  }
  u.tDepth.value=depth;u.tMap.value=main.texture;u.tAO.value=ao[0].texture;u.tBloom.value=ups[0].texture;u.tBlur.value=soft.texture;
  u.useAO.value=o.ao?1:0;u.useDOF.value=o.dof?1:0;u.bloom.value=o.bloom??.1;u.exposure.value=o.exposure??1;u.time.value=o.time||0;u.vignette.value=o.vignette??.34;
  blit(mOut,null)
 }
 return {size,render,get target(){return main}}
}
