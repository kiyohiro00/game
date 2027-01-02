var su="188",Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ru=0,ul=1,au=2;var is=1,ou=2,tr=3,nr=0,ln=1,Nn=2,ss=0,Lr=1,Dr=2,dl=3,fl=4,lu=5;var ir=100,cu=101,hu=102,uu=103,du=104,fu=200,pu=201,mu=202,gu=203,_u=204,bu=205,xu=206,vu=207,yu=208,Su=209,Mu=210,wu=211,Eu=212,Tu=213,Au=214,Ru=0,Cu=1,Pu=2,pl=3,Iu=4,Lu=5,Du=6,Nu=7,Fu=0,Uu=1,Ou=2,Fn=0,ml=1,gl=2,_l=3,bl=4,xl=5,vl=6,Nr=7;var rs=301,Ui=302,Fr=303,Ur=304,Or=1000,Oi=1001,ku=1002,dn=1003,Wa=1004;var yl=1005;var _n=1006,Bu=1007;var sr=1008;var jn=1009,zu=1010,Gu=1011,kr=1012,Sl=1013,ki=1014,ii=1015,si=1016,Ml=1017,wl=1018,as=1020,Hu=35902,Wu=35899,Vu=1021,qu=1022,Mi=1023,os=1026,wi=1027,Xu=1028,El=1029,ls=1030,Tl=1031;var Al=1033,Va=33776,qa=33777,Xa=33778,ja=33779,Rl=35840,Cl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Nl=37496,Fl=37488,Ul=37489,Ka=37490,Ol=37491,kl=37808,Bl=37809,zl=37810,Gl=37811,Hl=37812,Wl=37813,Vl=37814,ql=37815,Xl=37816,jl=37817,Kl=37818,Yl=37819,Jl=37820,Zl=37821,$l=36492,Ql=36494,ec=36495,tc=36283,nc=36284,Ya=36285,ic=36286;var sc=0,ju=1,Kn="",Ja="srgb",rc="srgb-linear",ac="linear",Et="srgb";var Ku=512,Yu=513,Ju=514,oc=515,Zu=516,$u=517,lc=518,cc=519;var hc="300 es",uc=2000;function Uf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Of={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Of.Float16Array=Float16Array;function kf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Qu(){let e=Qs("canvas");return e.style.display="block",e}var Sh={},er=null;function Pr(...e){let t="THREE."+e.shift();if(er)er("log",t,...e);else console.log(t,...e)}function ed(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function He(...e){e=ed(e);let t="THREE."+e.shift();if(er)er("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function qe(...e){e=ed(e);let t="THREE."+e.shift();if(er)er("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function In(...e){let t=e.join(" ");if(t in Sh)return;Sh[t]=!0,He(...e)}function td(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var nd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ri{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,Rr=Math.PI/180,ts=180/Math.PI;function Ei(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function dc(e,t){return(e%t+t)%t}function Bf(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function zf(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Cr(e,t,n){return(1-n)*e+n*t}function Gf(e,t,n,i){return Cr(e,t,1-Math.exp(-n*i))}function Hf(e,t=1){return t-Math.abs(dc(e,t*2)-t)}function Wf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Vf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function qf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Xf(e,t){return e+Math.random()*(t-e)}function jf(e){return e*(0.5-Math.random())}function Kf(e){if(e!==void 0)Mh=e;let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yf(e){return e*Rr}function Jf(e){return e*ts}function Zf(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function $f(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Br(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Qf(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),f=a((t+i)/2),p=r((t-i)/2),g=a((t-i)/2),_=r((i-t)/2),b=a((i-t)/2);switch(s){case"XYX":e.set(o*f,l*p,l*g,o*c);break;case"YZY":e.set(l*g,o*f,l*p,o*c);break;case"ZXZ":e.set(l*p,l*g,o*f,o*c);break;case"XZX":e.set(o*f,l*b,l*_,o*c);break;case"YXY":e.set(l*_,o*f,l*b,o*c);break;case"ZYZ":e.set(l*b,l*_,o*f,o*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Za(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Za(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function pc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Za(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var mc={DEG2RAD:Rr,RAD2DEG:ts,generateUUID:Ei,clamp:st,euclideanModulo:dc,mapLinear:Bf,inverseLerp:zf,lerp:Cr,damp:Gf,pingpong:Hf,smoothstep:Wf,smootherstep:Vf,randInt:qf,randFloat:Xf,randFloatSpread:jf,seededRandom:Kf,degToRad:Yf,radToDeg:Jf,isPowerOfTwo:Zf,ceilPowerOfTwo:$f,floorPowerOfTwo:Br,setQuaternionFromProperEuler:Qf,normalize:pc,denormalize:fc};class Fe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],f=n[i+3],p=s[r+0],g=s[r+1],_=s[r+2],b=s[r+3];if(f!==b||o!==p||l!==g||c!==_){let R=o*p+l*g+c*_+f*b;if(R<0)p=-p,g=-g,_=-_,b=-b,R=-R;let h=1-a;if(R<0.9995){let u=Math.acos(R),y=Math.sin(u);h=Math.sin(h*u)/y,a=Math.sin(a*u)/y,o=o*h+p*a,l=l*h+g*a,c=c*h+_*a,f=f*h+b*a}else{o=o*h+p*a,l=l*h+g*a,c=c*h+_*a,f=f*h+b*a;let u=1/Math.sqrt(o*o+l*l+c*c+f*f);o*=u,l*=u,c*=u,f*=u}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],f=s[r],p=s[r+1],g=s[r+2],_=s[r+3];return e[t]=a*_+c*f+o*g-l*p,e[t+1]=o*_+c*p+l*f-a*g,e[t+2]=l*_+c*g+a*p-o*f,e[t+3]=c*_-a*f-o*p-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),f=a(s/2),p=o(n/2),g=o(i/2),_=o(s/2);switch(r){case"XYZ":this._x=p*c*f+l*g*_,this._y=l*g*f-p*c*_,this._z=l*c*_+p*g*f,this._w=l*c*f-p*g*_;break;case"YXZ":this._x=p*c*f+l*g*_,this._y=l*g*f-p*c*_,this._z=l*c*_-p*g*f,this._w=l*c*f+p*g*_;break;case"ZXY":this._x=p*c*f-l*g*_,this._y=l*g*f+p*c*_,this._z=l*c*_+p*g*f,this._w=l*c*f-p*g*_;break;case"ZYX":this._x=p*c*f-l*g*_,this._y=l*g*f+p*c*_,this._z=l*c*_-p*g*f,this._w=l*c*f+p*g*_;break;case"YZX":this._x=p*c*f+l*g*_,this._y=l*g*f+p*c*_,this._z=l*c*_-p*g*f,this._w=l*c*f-p*g*_;break;case"XZY":this._x=p*c*f-l*g*_,this._y=l*g*f-p*c*_,this._z=l*c*_+p*g*f,this._w=l*c*f+p*g*_;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10],p=n+a+f;if(p>0){let g=0.5/Math.sqrt(p+1);this._w=0.25/g,this._x=(c-o)*g,this._y=(s-l)*g,this._z=(r-i)*g}else if(n>a&&n>f){let g=2*Math.sqrt(1+n-a-f);this._w=(c-o)/g,this._x=0.25*g,this._y=(i+r)/g,this._z=(s+l)/g}else if(a>f){let g=2*Math.sqrt(1+a-n-f);this._w=(s-l)/g,this._x=(i+r)/g,this._y=0.25*g,this._z=(o+c)/g}else{let g=2*Math.sqrt(1+f-n-a);this._w=(r-i)/g,this._x=(s+l)/g,this._y=(o+c)/g,this._z=0.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),f=2*(s*n-r*t);return this.x=t+o*l+r*f-a*c,this.y=n+o*c+a*l-s*f,this.z=i+o*f+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zo.copy(this).projectOnVector(e),this.sub(zo)}reflect(e){return this.sub(zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var zo=new X,wh=new Ot;class $e{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],f=n[7],p=n[2],g=n[5],_=n[8],b=i[0],R=i[3],h=i[6],u=i[1],y=i[4],E=i[7],M=i[2],P=i[5],C=i[8];return s[0]=r*b+a*u+o*M,s[3]=r*R+a*y+o*P,s[6]=r*h+a*E+o*C,s[1]=l*b+c*u+f*M,s[4]=l*R+c*y+f*P,s[7]=l*h+c*E+f*C,s[2]=p*b+g*u+_*M,s[5]=p*R+g*y+_*P,s[8]=p*h+g*E+_*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],f=c*r-a*l,p=a*o-c*s,g=l*s-r*o,_=t*f+n*p+i*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=f*b,e[1]=(i*l-c*n)*b,e[2]=(a*n-i*r)*b,e[3]=p*b,e[4]=(c*t-i*o)*b,e[5]=(i*s-a*t)*b,e[6]=g*b,e[7]=(n*o-l*t)*b,e[8]=(r*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Go.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Go.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Go.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Go=new $e,Eh=new $e().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Th=new $e().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ep(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var at=ep();function Si(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function $s(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ns;class gc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ns===void 0)Ns=Qs("canvas");Ns.width=e.width,Ns.height=e.height;let i=Ns.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Si(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Si(t[n]/255)*255);else t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var tp=0;class zr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Ho(i[r].image));else s.push(Ho(i[r]))}else s=Ho(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Ho(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return gc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return He("Texture: Unable to serialize Texture."),{}}var np=0,Wo=new X;class Zt extends ri{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Zt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ei(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=300;Zt.DEFAULT_ANISOTROPY=1;class _t{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],f=o[8],p=o[1],g=o[5],_=o[9],b=o[2],R=o[6],h=o[10];if(Math.abs(c-p)<0.01&&Math.abs(f-b)<0.01&&Math.abs(_-R)<0.01){if(Math.abs(c+p)<0.1&&Math.abs(f+b)<0.1&&Math.abs(_+R)<0.1&&Math.abs(l+g+h-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,E=(g+1)/2,M=(h+1)/2,P=(c+p)/4,C=(f+b)/4,m=(_+R)/4;if(y>E&&y>M)if(y<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(y),i=P/n,s=C/n;else if(E>M)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=P/i,s=m/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=C/s,i=m/s;return this.set(n,i,s,t),this}let u=Math.sqrt((R-_)*(R-_)+(f-b)*(f-b)+(p-c)*(p-c));if(Math.abs(u)<0.001)u=1;return this.x=(R-_)/u,this.y=(f-b)/u,this.z=(p-c)/u,this.w=Math.acos((l+g+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _c extends ri{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends _c{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class $a extends Zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bc extends Zt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Je{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,f,p,g,_,b,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,f,p,g,_,b,R)}set(e,t,n,i,s,r,a,o,l,c,f,p,g,_,b,R){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=i,h[1]=s,h[5]=r,h[9]=a,h[13]=o,h[2]=l,h[6]=c,h[10]=f,h[14]=p,h[3]=g,h[7]=_,h[11]=b,h[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Fs.setFromMatrixColumn(e,0).length(),s=1/Fs.setFromMatrixColumn(e,1).length(),r=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=r*c,g=r*f,_=a*c,b=a*f;t[0]=o*c,t[4]=-o*f,t[8]=l,t[1]=g+_*l,t[5]=p-b*l,t[9]=-a*o,t[2]=b-p*l,t[6]=_+g*l,t[10]=r*o}else if(e.order==="YXZ"){let p=o*c,g=o*f,_=l*c,b=l*f;t[0]=p+b*a,t[4]=_*a-g,t[8]=r*l,t[1]=r*f,t[5]=r*c,t[9]=-a,t[2]=g*a-_,t[6]=b+p*a,t[10]=r*o}else if(e.order==="ZXY"){let p=o*c,g=o*f,_=l*c,b=l*f;t[0]=p-b*a,t[4]=-r*f,t[8]=_+g*a,t[1]=g+_*a,t[5]=r*c,t[9]=b-p*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let p=r*c,g=r*f,_=a*c,b=a*f;t[0]=o*c,t[4]=_*l-g,t[8]=p*l+b,t[1]=o*f,t[5]=b*l+p,t[9]=g*l-_,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let p=r*o,g=r*l,_=a*o,b=a*l;t[0]=o*c,t[4]=b-p*f,t[8]=_*f+g,t[1]=f,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=g*f+_,t[10]=p-b*f}else if(e.order==="XZY"){let p=r*o,g=r*l,_=a*o,b=a*l;t[0]=o*c,t[4]=-f,t[8]=l*c,t[1]=p*f+b,t[5]=r*c,t[9]=g*f-_,t[2]=_*f-g,t[6]=a*c,t[10]=b*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,n){let i=this.elements;if(Mn.subVectors(e,t),Mn.lengthSq()===0)Mn.z=1;if(Mn.normalize(),Pi.crossVectors(n,Mn),Pi.lengthSq()===0){if(Math.abs(n.z)===1)Mn.x+=0.0001;else Mn.z+=0.0001;Mn.normalize(),Pi.crossVectors(n,Mn)}return Pi.normalize(),fa.crossVectors(Mn,Pi),i[0]=Pi.x,i[4]=fa.x,i[8]=Mn.x,i[1]=Pi.y,i[5]=fa.y,i[9]=Mn.y,i[2]=Pi.z,i[6]=fa.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],f=n[5],p=n[9],g=n[13],_=n[2],b=n[6],R=n[10],h=n[14],u=n[3],y=n[7],E=n[11],M=n[15],P=i[0],C=i[4],m=i[8],S=i[12],A=i[1],D=i[5],L=i[9],G=i[13],O=i[2],B=i[6],Y=i[10],ne=i[14],H=i[3],oe=i[7],te=i[11],re=i[15];return s[0]=r*P+a*A+o*O+l*H,s[4]=r*C+a*D+o*B+l*oe,s[8]=r*m+a*L+o*Y+l*te,s[12]=r*S+a*G+o*ne+l*re,s[1]=c*P+f*A+p*O+g*H,s[5]=c*C+f*D+p*B+g*oe,s[9]=c*m+f*L+p*Y+g*te,s[13]=c*S+f*G+p*ne+g*re,s[2]=_*P+b*A+R*O+h*H,s[6]=_*C+b*D+R*B+h*oe,s[10]=_*m+b*L+R*Y+h*te,s[14]=_*S+b*G+R*ne+h*re,s[3]=u*P+y*A+E*O+M*H,s[7]=u*C+y*D+E*B+M*oe,s[11]=u*m+y*L+E*Y+M*te,s[15]=u*S+y*G+E*ne+M*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],f=e[6],p=e[10],g=e[14],_=e[3],b=e[7],R=e[11],h=e[15],u=o*g-l*p,y=a*g-l*f,E=a*p-o*f,M=r*g-l*c,P=r*p-o*c,C=r*f-a*c;return t*(b*u-R*y+h*E)-n*(_*u-R*M+h*P)+i*(_*y-b*M+h*C)-s*(_*E-b*P+R*C)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],f=e[9],p=e[10],g=e[11],_=e[12],b=e[13],R=e[14],h=e[15],u=t*a-n*r,y=t*o-i*r,E=t*l-s*r,M=n*o-i*a,P=n*l-s*a,C=i*l-s*o,m=c*b-f*_,S=c*R-p*_,A=c*h-g*_,D=f*R-p*b,L=f*h-g*b,G=p*h-g*R,O=u*G-y*L+E*D+M*A-P*S+C*m;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return e[0]=(a*G-o*L+l*D)*B,e[1]=(i*L-n*G-s*D)*B,e[2]=(b*C-R*P+h*M)*B,e[3]=(p*P-f*C-g*M)*B,e[4]=(o*A-r*G-l*S)*B,e[5]=(t*G-i*A+s*S)*B,e[6]=(R*E-_*C-h*y)*B,e[7]=(c*C-p*E+g*y)*B,e[8]=(r*L-a*A+l*m)*B,e[9]=(n*A-t*L-s*m)*B,e[10]=(_*P-b*E+h*u)*B,e[11]=(f*E-c*P-g*u)*B,e[12]=(a*S-r*D-o*m)*B,e[13]=(t*D-n*S+i*m)*B,e[14]=(b*y-_*M-R*u)*B,e[15]=(c*M-f*y+p*u)*B,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,f=a+a,p=s*l,g=s*c,_=s*f,b=r*c,R=r*f,h=a*f,u=o*l,y=o*c,E=o*f,{x:M,y:P,z:C}=n;return i[0]=(1-(b+h))*M,i[1]=(g+E)*M,i[2]=(_-y)*M,i[3]=0,i[4]=(g-E)*P,i[5]=(1-(p+h))*P,i[6]=(R+u)*P,i[7]=0,i[8]=(_+y)*C,i[9]=(R-u)*C,i[10]=(1-(p+b))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Fs.set(i[0],i[1],i[2]).length(),a=Fs.set(i[4],i[5],i[6]).length(),o=Fs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Wn.copy(this);let l=1/r,c=1/a,f=1/o;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=c,Wn.elements[5]*=c,Wn.elements[6]*=c,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,t.setFromRotationMatrix(Wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),f=2*s/(n-i),p=(t+e)/(t-e),g=(n+i)/(n-i),_,b;if(o)_=s/(r-s),b=r*s/(r-s);else if(a===2000)_=-(r+s)/(r-s),b=-2*r*s/(r-s);else if(a===2001)_=-r/(r-s),b=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),f=2/(n-i),p=-(t+e)/(t-e),g=-(n+i)/(n-i),_,b;if(o)_=1/(r-s),b=r/(r-s);else if(a===2000)_=-2/(r-s),b=-(r+s)/(r-s);else if(a===2001)_=-1/(r-s),b=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Fs=new X,Wn=new Je,ip=new X(0,0,0),sp=new X(1,1,1),Pi=new X,fa=new X,Mn=new X,Ah=new Je,Rh=new Ot;class Dn{constructor(e=0,t=0,n=0,i=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],f=i[2],p=i[6],g=i[10];switch(t){case"XYZ":if(this._y=Math.asin(st(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,g),this._z=Math.atan2(-r,s);else this._x=Math.atan2(p,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,g),this._z=Math.atan2(o,l);else this._y=Math.atan2(-f,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(st(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(-f,g),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(p,g),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(st(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s);else this._x=0,this._y=Math.atan2(a,g);break;case"XZY":if(this._z=Math.asin(-st(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(p,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,g),this._y=0;break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Qa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var rp=0,Ch=new X,Us=new Ot,_i=new Je,pa=new X,xr=new X,ap=new X,op=new Ot,Ph=new X(1,0,0),Ih=new X(0,1,0),Lh=new X(0,0,1),Dh={type:"added"},lp={type:"removed"},Os={type:"childadded",child:null},Vo={type:"childremoved",child:null},qo=!0,Xo=!0;class en extends ri{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();let e=new X,t=new Dn,n=new Ot,i=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new $e}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=qo,this.matrixWorldAutoUpdate=Xo,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)pa.copy(e);else pa.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)_i.lookAt(xr,pa,this.up);else _i.lookAt(pa,xr,this.up);if(this.quaternion.setFromRotationMatrix(_i),i)_i.extractRotation(i.matrixWorld),Us.setFromRotationMatrix(_i),this.quaternion.premultiply(Us.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return qe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),Os.child=e,this.dispatchEvent(Os),Os.child=null;else qe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld);return e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let f=o[l];s(e.shapes,f)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),f=r(e.shapes),p=r(e.skeletons),g=r(e.animations),_=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(f.length>0)n.shapes=f;if(p.length>0)n.skeletons=p;if(g.length>0)n.animations=g;if(_.length>0)n.nodes=_}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xo=e}}en.DEFAULT_UP=new X(0,1,0);class Ln extends en{constructor(){super();this.isGroup=!0,this.type="Group"}}var cp={type:"move"};class Gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let b of e.hand.values()){let R=t.getJointPose(b,n),h=this._getHandJoint(l,b);if(R!==null)h.matrix.fromArray(R.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=R.radius;h.visible=R!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=c.position.distanceTo(f.position),g=0.02,_=0.005;if(l.inputState.pinching&&p>g+_)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&p<=g-_)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(cp)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function jo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=dc(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=jo(r,s,e+0.3333333333333333),this.g=jo(r,s,e),this.b=jo(r,s,e-0.3333333333333333)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)He("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=id[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else He("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return at.workingToColorSpace(an.copy(this),e),Math.round(st(an.r*255,0,255))*65536+Math.round(st(an.g*255,0,255))*256+Math.round(st(an.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(an.copy(this),t);let{r:n,g:i,b:s}=an,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let f=r-a;switch(l=c<=0.5?f/(r+a):f/(2-r-a),r){case n:o=(i-s)/f+(i<s?6:0);break;case i:o=(s-n)/f+2;break;case s:o=(n-i)/f+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e="srgb"){at.workingToColorSpace(an.copy(this),e);let{r:t,g:n,b:i}=an;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Vn),e.getHSL(Ji),Vn.s===0)Vn.h=Ji.h;if(Ji.s===0)Ji.h=Vn.h;let n=Cr(Vn.h,Ji.h,t),i=Cr(Vn.s,Ji.s,t),s=Cr(Vn.l,Ji.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var an=new Ze;Ze.NAMES=id;class cs extends en{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var qn=new X,bi=new X,Ko=new X,xi=new X,ks=new X,Bs=new X,Nh=new X,Yo=new X,Jo=new X,Zo=new X,$o=new _t,Qo=new _t,el=new _t;class ni{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),qn.subVectors(e,t),i.cross(qn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){qn.subVectors(i,t),bi.subVectors(n,t),Ko.subVectors(e,t);let r=qn.dot(qn),a=qn.dot(bi),o=qn.dot(Ko),l=bi.dot(bi),c=bi.dot(Ko),f=r*l-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,g=(l*o-a*c)*p,_=(r*c-a*o)*p;return s.set(1-g-_,_,g)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,xi)===null)return!1;return xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,xi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,xi.x),o.addScaledVector(r,xi.y),o.addScaledVector(a,xi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return $o.setScalar(0),Qo.setScalar(0),el.setScalar(0),$o.fromBufferAttribute(e,t),Qo.fromBufferAttribute(e,n),el.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector($o,s.x),r.addScaledVector(Qo,s.y),r.addScaledVector(el,s.z),r}static isFrontFacing(e,t,n,i){return qn.subVectors(n,t),bi.subVectors(e,t),qn.cross(bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ni.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;ks.subVectors(i,n),Bs.subVectors(s,n),Yo.subVectors(e,n);let o=ks.dot(Yo),l=Bs.dot(Yo);if(o<=0&&l<=0)return t.copy(n);Jo.subVectors(e,i);let c=ks.dot(Jo),f=Bs.dot(Jo);if(c>=0&&f<=c)return t.copy(i);let p=o*f-c*l;if(p<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(ks,r);Zo.subVectors(e,s);let g=ks.dot(Zo),_=Bs.dot(Zo);if(_>=0&&g<=_)return t.copy(s);let b=g*l-o*_;if(b<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Bs,a);let R=c*_-g*f;if(R<=0&&f-c>=0&&g-_>=0)return Nh.subVectors(s,i),a=(f-c)/(f-c+(g-_)),t.copy(i).addScaledVector(Nh,a);let h=1/(R+b+p);return r=b*h,a=p*h,t.copy(n).addScaledVector(ks,r).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Bi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Xn);else Xn.fromBufferAttribute(s,r);Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ma.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ma.copy(n.boundingBox)}ma.applyMatrix4(e.matrixWorld),this.union(ma)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(vr),ga.subVectors(this.max,vr),zs.subVectors(e.a,vr),Gs.subVectors(e.b,vr),Hs.subVectors(e.c,vr),!tl(hp,zs,Gs,Hs,ga))return!1;Ii.subVectors(Gs,zs),Li.subVectors(Hs,Gs),Zi.subVectors(zs,Hs);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Zi.z,Zi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Zi.z,0,-Zi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Zi.y,Zi.x,0];if(!tl(t,zs,Gs,Hs,ga))return!1;return _a.crossVectors(Ii,Li),t=[_a.x,_a.y,_a.z],tl(t,zs,Gs,Hs,ga)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Xn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var vi=[new X,new X,new X,new X,new X,new X,new X,new X],Xn=new X,ma=new Bi,zs=new X,Gs=new X,Hs=new X,Ii=new X,Li=new X,Zi=new X,vr=new X,ga=new X,_a=new X,$i=new X,hp=[1,0,0,0,1,0,0,0,1];function tl(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){$i.fromArray(e,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=n.dot($i),f=i.dot($i);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Wt=new X,ba=new Fe,up=0;class Dt extends ri{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Za(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pc(e,this.array)}}class eo extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class to extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $t extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var dp=new Bi,yr=new X,nl=new X;class hs{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else dp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(nl)),this.expandByPoint(yr.copy(e.center).sub(nl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var fp=0,Cn=new Je,il=new en,Ws=new X,wn=new Bi,Sr=new Bi,ei=new X,xa=new X,va=new X;class fn extends ri{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Uf(e))?to:eo)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Bi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(wn.setFromBufferAttribute(s),this.morphTargetsRelative)xa.addVectors(this.boundingBox.min,wn.min),va.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(va);else this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new hs;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Sr.setFromBufferAttribute(a),this.morphTargetsRelative)xa.addVectors(wn.min,Sr.min),va.addVectors(wn.max,Sr.max),wn.expandByPoint(xa),wn.expandByPoint(va);else wn.expandByPoint(Sr.min),wn.expandByPoint(Sr.max)}wn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ei.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ei));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(ei.fromBufferAttribute(a,l),o)Ws.fromBufferAttribute(e,l),ei.add(Ws);i=Math.max(i,n.distanceToSquared(ei))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new X,o[S]=new X;let c=new X,f=new X,p=new X,g=new Fe,_=new Fe,b=new Fe,R=new X,h=new X;function u(S,A,D){l[S]=l[A]=l[D]=1,c.fromBufferAttribute(n,S),f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,D),g.fromBufferAttribute(s,S),_.fromBufferAttribute(s,A),b.fromBufferAttribute(s,D),f.sub(c),p.sub(c),_.sub(g),b.sub(g);let L=1/(_.x*b.y-b.x*_.y);if(!isFinite(L))return;R.copy(f).multiplyScalar(b.y).addScaledVector(p,-_.y).multiplyScalar(L),h.copy(p).multiplyScalar(_.x).addScaledVector(f,-b.x).multiplyScalar(L),a[S].add(R),a[A].add(R),a[D].add(R),o[S].add(h),o[A].add(h),o[D].add(h)}let y=this.groups;if(y.length===0)y=[{start:0,count:e.count}];for(let S=0,A=y.length;S<A;++S){let D=y[S],{start:L,count:G}=D;for(let O=L,B=Math.min(e.count,L+G);O<B;O+=3)u(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let E=new X,M=new X,P=new X,C=new X;function m(S){P.fromBufferAttribute(i,S),C.copy(P);let A=a[S];if(E.copy(A),E.sub(P.multiplyScalar(P.dot(A))).normalize(),E.lengthSq()===0){if(Math.abs(C.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(C,E).normalize()}M.crossVectors(C,A);let L=M.dot(o[S])<0?-1:1;r.setXYZW(S,E.x,E.y,E.z,L)}for(let S=0,A=n.count;S<A;++S)if(l[S])m(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let i=new X,s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,f=new X;if(e)for(let p=0,g=e.count;p<g;p+=3){let _=e.getX(p+0),b=e.getX(p+1),R=e.getX(p+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,R),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),a.fromBufferAttribute(n,_),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,R),a.add(c),o.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z)}else for(let p=0,g=t.count;p<g;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),c.subVectors(r,s),f.subVectors(i,s),c.cross(f),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:f}=a,p=new l.constructor(o.length*c),g=0,_=0;for(let b=0,R=o.length;b<R;b++){if(a.isInterleavedBufferAttribute)g=o[b]*a.data.stride+a.offset;else g=o[b]*c;for(let h=0;h<c;h++)p[_++]=l[g++]}return new Dt(p,c,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new fn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,f=l.length;c<f;c++){let p=l[c],g=e(p,n);o.push(g)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let f=0,p=l.length;f<p;f++){let g=l[f];c.push(g.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],f=s[l];for(let p=0,g=f.length;p<g;p++)c.push(f[p].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xc{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Fh(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Fh(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Fh(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Ei();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var un=new X;class Ir{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Za(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Ir(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pc(e,this.data.array)}}var sl=new X,pp=new X,mp=new $e;class Pn{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sl.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(sl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mp.getNormalMatrix(e),i=this.coplanarPoint(sl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var gp=0;class Ti extends ri{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ze().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Pn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Fe().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Hr extends Ti{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Vs,Mr=new X,qs=new X,Xs=new X,js=new Fe,wr=new Fe,sd=new Je,ya=new X,Er=new X,Sa=new X,Uh=new Fe,rl=new Fe,Oh=new Fe;class no extends en{constructor(e=new Hr){super();if(this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new fn;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new xc(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new Ir(n,3,0,!1)),Vs.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new Fe(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(qs.setFromMatrixScale(this.matrixWorld),sd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)qs.multiplyScalar(-Xs.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;Ma(ya.set(-0.5,-0.5,0),Xs,r,qs,i,s),Ma(Er.set(0.5,-0.5,0),Xs,r,qs,i,s),Ma(Sa.set(0.5,0.5,0),Xs,r,qs,i,s),Uh.set(0,0),rl.set(1,0),Oh.set(1,1);let a=e.ray.intersectTriangle(ya,Er,Sa,!1,Mr);if(a===null){if(Ma(Er.set(-0.5,0.5,0),Xs,r,qs,i,s),rl.set(0,1),a=e.ray.intersectTriangle(ya,Sa,Er,!1,Mr),a===null)return}let o=e.ray.origin.distanceTo(Mr);if(o<e.near||o>e.far)return;t.push({distance:o,point:Mr.clone(),uv:ni.getInterpolation(Mr,ya,Er,Sa,Uh,rl,Oh,new Fe),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Ma(e,t,n,i,s,r){if(js.subVectors(e,n).addScalar(0.5).multiply(i),s!==void 0)wr.x=r*js.x-s*js.y,wr.y=s*js.x+r*js.y;else wr.copy(js);e.copy(t),e.x+=wr.x,e.y+=wr.y,e.applyMatrix4(sd)}var yi=new X,al=new X,wa=new X,Ea=new X;class rr{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){al.copy(e).add(t).multiplyScalar(0.5),wa.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(al);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(wa),a=Ea.dot(this.direction),o=-Ea.dot(wa),l=Ea.lengthSq(),c=Math.abs(1-r*r),f,p,g,_;if(c>0)if(f=r*o-a,p=r*a-o,_=s*c,f>=0)if(p>=-_)if(p<=_){let b=1/c;f*=b,p*=b,g=f*(f+r*p+2*a)+p*(r*f+p+2*o)+l}else p=s,f=Math.max(0,-(r*p+a)),g=-f*f+p*(p+2*o)+l;else p=-s,f=Math.max(0,-(r*p+a)),g=-f*f+p*(p+2*o)+l;else if(p<=-_)f=Math.max(0,-(-r*s+a)),p=f>0?-s:Math.min(Math.max(-s,-o),s),g=-f*f+p*(p+2*o)+l;else if(p<=_)f=0,p=Math.min(Math.max(-s,-o),s),g=p*(p+2*o)+l;else f=Math.max(0,-(r*s+a)),p=f>0?s:Math.min(Math.max(-s,-o),s),g=-f*f+p*(p+2*o)+l;else p=r>0?-s:s,f=Math.max(0,-(r*p+a)),g=-f*f+p*(p+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,f);if(i)i.copy(al).addScaledVector(wa,p);return g}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),i=yi.dot(yi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,p=this.origin;if(l>=0)n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l;else n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l;if(c>=0)s=(e.min.y-p.y)*c,r=(e.max.y-p.y)*c;else s=(e.max.y-p.y)*c,r=(e.min.y-p.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(f>=0)a=(e.min.z-p.z)*f,o=(e.max.z-p.z)*f;else a=(e.max.z-p.z)*f,o=(e.min.z-p.z)*f;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,f=e.x-r.x,p=e.y-r.y,g=e.z-r.z,_=t.x-r.x,b=t.y-r.y,R=t.z-r.z,h=n.x-r.x,u=n.y-r.y,y=n.z-r.z,E=Math.abs(o),M=Math.abs(l),P=Math.abs(c),C,m,S,A,D,L,G,O,B,Y,ne,H;if(E>=M&&E>=P)if(S=o,L=f,B=_,H=h,o>=0)C=l,m=c,A=p,D=g,G=b,O=R,Y=u,ne=y;else C=c,m=l,A=g,D=p,G=R,O=b,Y=y,ne=u;else if(M>=P)if(S=l,L=p,B=b,H=u,l>=0)C=c,m=o,A=g,D=f,G=R,O=_,Y=y,ne=h;else C=o,m=c,A=f,D=g,G=_,O=R,Y=h,ne=y;else if(S=c,L=g,B=R,H=y,c>=0)C=o,m=l,A=f,D=p,G=_,O=b,Y=h,ne=u;else C=l,m=o,A=p,D=f,G=b,O=_,Y=u,ne=h;if(S===0)return null;let oe=C/S,te=m/S,re=1/S,Pe=A-oe*L,Re=D-te*L,ae=G-oe*B,he=O-te*B,Te=Y-oe*H,ze=ne-te*H,Ge=Te*he-ze*ae,Le=Pe*ze-Re*Te,pt=ae*Re-he*Pe;if(i){if(Ge<0||Le<0||pt<0)return null}else if((Ge<0||Le<0||pt<0)&&(Ge>0||Le>0||pt>0))return null;let tt=Ge+Le+pt;if(tt===0)return null;let Ke=re*(Ge*L+Le*B+pt*H);if(tt>0?Ke<0:Ke>0)return null;return this.at(Ke/tt,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wr extends Ti{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var kh=new Je,Qi=new rr,Ta=new hs,Bh=new X,Aa=new X,Ra=new X,Ca=new X,zh=new X,Gh=new X,Hh=new X,Pa=new Fe,Ia=new Fe,La=new Fe,ol=new _t,Da=new _t,Wh=new X,Na=new X;class Nt extends en{constructor(e=new fn,t=new Wr){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Da.setScalar(0);for(let l=0,c=r.length;l<c;l++){let f=o[l];if(f===0)continue;if(ol.fromBufferAttribute(r[l],t),a)Da.addScaledVector(ol,f);else Da.addScaledVector(ol.sub(n),f)}n.add(Da)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),Ta.containsPoint(Qi.origin)===!1){if(Qi.intersectSphere(Ta,Bh)===null)return;if(Qi.origin.distanceToSquared(Bh)>(e.far-e.near)**2)return}if(kh.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(kh),n.boundingBox!==null){if(Qi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Qi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,{groups:p,drawRange:g}=s;if(a!==null)if(Array.isArray(r))for(let _=0,b=p.length;_<b;_++){let R=p[_],h=r[R.materialIndex],u=Math.max(R.start,g.start),y=Math.min(a.count,Math.min(R.start+R.count,g.start+g.count));for(let E=u,M=y;E<M;E+=3){let P=a.getX(E),C=a.getX(E+1),m=a.getX(E+2);if(i=Fa(this,h,e,n,l,c,f,P,C,m),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=R.materialIndex,t.push(i)}}else{let _=Math.max(0,g.start),b=Math.min(a.count,g.start+g.count);for(let R=_,h=b;R<h;R+=3){let u=a.getX(R),y=a.getX(R+1),E=a.getX(R+2);if(i=Fa(this,r,e,n,l,c,f,u,y,E),i)i.faceIndex=Math.floor(R/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let _=0,b=p.length;_<b;_++){let R=p[_],h=r[R.materialIndex],u=Math.max(R.start,g.start),y=Math.min(o.count,Math.min(R.start+R.count,g.start+g.count));for(let E=u,M=y;E<M;E+=3){let P=E,C=E+1,m=E+2;if(i=Fa(this,h,e,n,l,c,f,P,C,m),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=R.materialIndex,t.push(i)}}else{let _=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let R=_,h=b;R<h;R+=3){let u=R,y=R+1,E=R+2;if(i=Fa(this,r,e,n,l,c,f,u,y,E),i)i.faceIndex=Math.floor(R/3),t.push(i)}}}}function _p(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Na.copy(o),Na.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Na);if(c<n.near||c>n.far)return null;return{distance:c,point:Na.clone(),object:e}}function Fa(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Aa),e.getVertexAttribute("position",l,Ra),e.getVertexAttribute("position",c,Ca);let f=_p(e,t,n,i,Aa,Ra,Ca,Wh);if(f){let p=new X;if(ni.getBarycoord(Wh,Aa,Ra,Ca,p),s)e.getVertexAttribute("uv",o,Pa),e.getVertexAttribute("uv",l,Ia),e.getVertexAttribute("uv",c,La),f.uv=new Fe().addScaledVector(Pa,p.x).addScaledVector(Ia,p.y).addScaledVector(La,p.z);if(r)e.getVertexAttribute("uv1",o,Pa),e.getVertexAttribute("uv1",l,Ia),e.getVertexAttribute("uv1",c,La),f.uv1=new Fe().addScaledVector(Pa,p.x).addScaledVector(Ia,p.y).addScaledVector(La,p.z);if(a){if(e.getVertexAttribute("normal",o,zh),e.getVertexAttribute("normal",l,Gh),e.getVertexAttribute("normal",c,Hh),f.normal=new X().addScaledVector(zh,p.x).addScaledVector(Gh,p.y).addScaledVector(Hh,p.z),f.normal.dot(i.direction)>0)f.normal.multiplyScalar(-1)}let g={a:o,b:l,c,normal:new X,materialIndex:0};ni.getNormal(Aa,Ra,Ca,g.normal),f.face=g,f.barycoord=p}return f}var Tr=new _t,Vh=new _t,qh=new _t,Xh=new _t,Ar=new _t,Ua=new X,ll=new hs,jh=new Je,cl=new rr;class us extends Nt{constructor(e,t){super(e,t);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new Bi;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new hs;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ll.copy(this.boundingSphere),ll.applyMatrix4(i),e.ray.intersectsSphere(ll)===!1)return;if(jh.copy(i).invert(),cl.copy(e.ray).applyMatrix4(jh),this.boundingBox!==null){if(cl.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,cl)}getVertexAttribute(e,t,n){if(super.getVertexAttribute(e,t,n),e==="position")this.applyBoneTransform(t,n);else if(e==="normal"||e==="tangent")Ar.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ar),n.x=Ar.x,n.y=Ar.y,n.z=Ar.z;return n}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(Vh.fromBufferAttribute(i.attributes.skinIndex,e),qh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)Tr.copy(t),t.set(0,0,0,0);else Tr.set(t.x,t.y,t.z,1),t.set(0,0,0);Tr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=qh.getComponent(s);if(r!==0){let a=Vh.getComponent(s);Xh.copy(Tr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Xh,r)}}if(t.isVector4)t.w=Tr.w;return t.applyMatrix4(this.bindMatrixInverse)}}class Vr extends en{constructor(){super();this.isBone=!0,this.type="Bone"}}class io extends Zt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,f,p){super(null,r,a,o,l,c,i,s,f,p);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Kh=new Je,bp=new Je;class qr{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:bp;Kh.multiplyMatrices(a,t[s]),Kh.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new qr(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new io(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)He("Skeleton: No bone found with UUID:",s),r=new Vr;this.bones.push(r),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class ar extends Dt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var es=new hs,xp=new Fe(0.5,0.5),Oa=new X;class ns{constructor(e=new Pn,t=new Pn,n=new Pn,i=new Pn,s=new Pn,r=new Pn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],p=s[6],g=s[7],_=s[8],b=s[9],R=s[10],h=s[11],u=s[12],y=s[13],E=s[14],M=s[15];if(i[0].setComponents(l-r,g-c,h-_,M-u).normalize(),i[1].setComponents(l+r,g+c,h+_,M+u).normalize(),i[2].setComponents(l+a,g+f,h+b,M+y).normalize(),i[3].setComponents(l-a,g-f,h-b,M-y).normalize(),n)i[4].setComponents(o,p,R,E).normalize(),i[5].setComponents(l-o,g-p,h-R,M-E).normalize();else if(i[4].setComponents(l-o,g-p,h-R,M-E).normalize(),t===2000)i[5].setComponents(l+o,g+p,h+R,M+E).normalize();else if(t===2001)i[5].setComponents(o,p,R,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=xp.distanceTo(e.center);return es.radius=0.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Oa.x=i.normal.x>0?e.max.x:e.min.x,Oa.y=i.normal.y>0?e.max.y:e.min.y,Oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Yh=new Je;class so{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Yh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ns;n[i].setFromProjectionMatrix(Yh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new ns;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new so().copy(this)}}class ro extends Zt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ao extends Zt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class zi extends Zt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,f=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class oo extends zi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lo extends Zt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gi extends fn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],f=[],p=0,g=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(f,2));function _(b,R,h,u,y,E,M,P,C,m,S){let A=E/C,D=M/m,L=E/2,G=M/2,O=P/2,B=C+1,Y=m+1,ne=0,H=0,oe=new X;for(let te=0;te<Y;te++){let re=te*D-G;for(let Pe=0;Pe<B;Pe++){let Re=Pe*A-L;oe[b]=Re*u,oe[R]=re*y,oe[h]=O,l.push(oe.x,oe.y,oe.z),oe[b]=0,oe[R]=0,oe[h]=P>0?1:-1,c.push(oe.x,oe.y,oe.z),f.push(Pe/C),f.push(1-te/m),ne+=1}}for(let te=0;te<m;te++)for(let re=0;re<C;re++){let Pe=p+re+B*te,Re=p+re+B*(te+1),ae=p+(re+1)+B*(te+1),he=p+(re+1)+B*te;o.push(Pe,Re,he),o.push(Re,ae,he),H+=6}a.addGroup(g,H,S),g+=H,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ds extends fn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,f=e/a,p=t/o,g=[],_=[],b=[],R=[];for(let h=0;h<c;h++){let u=h*p-r;for(let y=0;y<l;y++){let E=y*f-s;_.push(E,-u,0),b.push(0,0,1),R.push(y/a),R.push(1-h/o)}}for(let h=0;h<o;h++)for(let u=0;u<a;u++){let y=u+l*h,E=u+l*(h+1),M=u+1+l*(h+1),P=u+1+l*h;g.push(y,E,P),g.push(E,M,P)}this.setIndex(g),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(b,3)),this.setAttribute("uv",new $t(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xr extends fn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],f=new X,p=new X,g=[],_=[],b=[],R=[];for(let h=0;h<=n;h++){let u=[],y=h/n,E=r+y*a,M=e*Math.cos(E),P=Math.sqrt(e*e-M*M),C=0;if(h===0&&r===0)C=0.5/t;else if(h===n&&o===Math.PI)C=-0.5/t;for(let m=0;m<=t;m++){let S=m/t,A=i+S*s;f.x=-P*Math.cos(A),f.y=M,f.z=P*Math.sin(A),_.push(f.x,f.y,f.z),p.copy(f).normalize(),b.push(p.x,p.y,p.z),R.push(S+C,1-y),u.push(l++)}c.push(u)}for(let h=0;h<n;h++)for(let u=0;u<t;u++){let y=c[h][u+1],E=c[h][u],M=c[h+1][u],P=c[h+1][u+1];if(h!==0||r>0)g.push(y,E,P);if(h!==n-1||o<Math.PI)g.push(E,M,P)}this.setIndex(g),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(b,3)),this.setAttribute("uv",new $t(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class co extends Ti{constructor(e){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function fs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Jh(s))if(s.isRenderTargetTexture)He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Jh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function cn(e){let t={};for(let n=0;n<e.length;n++){let i=fs(e[n]);for(let s in i)t[s]=i[s]}return t}function Jh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return at.workingColorSpace}var rd={clone:fs,merge:cn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends Ti{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(i.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new X().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class yc extends bn{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jr extends Ti{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ho extends jr{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Sc extends Ti{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mc extends Ti{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ks(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function ka(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ps{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class wc extends ps{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,g=this._weightNext,_=(n-t)/(i-t),b=_*_,R=b*_,h=-p*R+2*p*b-p*_,u=(1+p)*R+(-1.5-2*p)*b+(-0.5+p)*_+1,y=(-1-g)*R+(1.5+g)*b+0.5*_,E=g*R-g*b;for(let M=0;M!==a;++M)s[M]=h*r[c+M]+u*r[l+M]+y*r[o+M]+E*r[f+M];return s}}class Ec extends ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),f=1-c;for(let p=0;p!==a;++p)s[p]=r[l+p]*f+r[o+p]*c;return s}}class Tc extends ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ac extends ps{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,f=this.outTangents;if(!c||!f){let _=(n-t)/(i-t),b=1-_;for(let R=0;R!==a;++R)s[R]=r[l+R]*b+r[o+R]*_;return s}let p=a*2,g=e-1;for(let _=0;_!==a;++_){let b=r[l+_],R=r[o+_],h=g*p+_*2,u=f[h],y=f[h+1],E=e*p+_*2,M=c[E],P=c[E+1],C=wp(n,t,u,M,i);s[_]=ad(C,b,y,P,R)}return s}}function ad(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Mp(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function wp(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=ad(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Mp(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class On{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(ka(e.settings))n.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ac(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(ka(this.settings))Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(ka(this.settings))$h(this.settings.inTangents,e),$h(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)qe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)qe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){qe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){qe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(kf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let f=a*n,p=f-n,g=f+n;for(let _=0;_!==n;++_){let b=t[f+_];if(b!==t[p+_]||b!==t[g+_]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let f=a*n,p=r*n;for(let g=0;g!==n;++g)t[p+g]=t[f+g]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,ka(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Zh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function $h(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=2301;class ms extends On{constructor(e,t,n){super(e,t,n)}}ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=2300;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Rc extends On{constructor(e,t,n,i){super(e,t,n,i)}}Rc.prototype.ValueTypeName="color";class Cc extends On{constructor(e,t,n,i){super(e,t,n,i)}}Cc.prototype.ValueTypeName="number";class Pc extends ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Ot.slerpFlat(s,0,r,l-a,r,l,o);return s}}class uo extends On{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}}uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends On{constructor(e,t,n){super(e,t,n)}}gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=2300;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ic extends On{constructor(e,t,n,i){super(e,t,n,i)}}Ic.prototype.ValueTypeName="vector";var Ha={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Qh(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Qh(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Qh(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class Lc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);if(f!==-1)l.splice(f,2);return this},this.getHandler=function(c){for(let f=0,p=l.length;f<p;f+=2){let g=l[f],_=l[f+1];if(g.global)g.lastIndex=0;if(g.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var od=new Lc;class Kr{constructor(e){if(this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap;class Dc extends Kr{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=Ha.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let f=Ys.get(r);if(f===void 0)f=[],Ys.set(r,f);f.push({onLoad:t,onError:i})}return r}let a=Qs("img");function o(){if(c(),t)t(this);let f=Ys.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];if(g.onLoad)g.onLoad(this)}Ys.delete(this),s.manager.itemEnd(e)}function l(f){if(c(),i)i(f);Ha.remove(`image:${e}`);let p=Ys.get(this)||[];for(let g=0;g<p.length;g++){let _=p[g];if(_.onError)_.onError(f)}Ys.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return Ha.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class fo extends Kr{constructor(e){super(e)}load(e,t,n,i){let s=new Zt,r=new Dc(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class Yr extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}var hl=new Je,eu=new X,tu=new X;class Jr{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Ba=new X,za=new Ot,ti=new X;class po extends en{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,za,ti),ti.x===1&&ti.y===1&&ti.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ba,za,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Ba,za,ti),ti.x===1&&ti.y===1&&ti.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ba,za,ti.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Di=new X,nu=new Fe,iu=new Fe;class on extends po{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Rr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,nu,iu),t.subVectors(iu,nu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ld extends Jr{constructor(){super(new on(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class mo extends Yr{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new ld}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class cd extends Jr{constructor(){super(new on(90,1,0.5,500));this.isPointLightShadow=!0}}class Zr extends Yr{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class go extends po{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class hd extends Jr{constructor(){super(new go(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class _o extends Yr{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new hd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class or extends fn{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Js=-90,Zs=1;class $r extends en{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(Js,Zs,e,t);i.layers=this.layers,this.add(i);let s=new on(Js,Zs,e,t);s.layers=this.layers,this.add(s);let r=new on(Js,Zs,e,t);r.layers=this.layers,this.add(r);let a=new on(Js,Zs,e,t);a.layers=this.layers,this.add(a);let o=new on(Js,Zs,e,t);o.layers=this.layers,this.add(o);let l=new on(Js,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let R=!1;if(e.isWebGLRenderer===!0)R=e.state.buffers.depth.getReversed();else R=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),R&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),R&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(f,p,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Nc extends on{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Fc="\\[\\]\\.:\\/",Ep=new RegExp("["+Fc+"]","g"),Uc="[^"+Fc+"]",Tp="[^"+Fc.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Rp=/(WCOD+)?/.source.replace("WCOD",Tp),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),Ip=new RegExp("^"+Ap+Rp+Cp+Pp+"$"),Lp=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"];class ud{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class St{constructor(e,t,n){this.path=t,this.parsedPath=n||St.parseTrackName(t),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new St(e,t,n);else return new St.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Lp.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=St.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(t.objectIndex)||Ga.includes(i)||Ga.includes(s)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=ud;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rx=new Float32Array(1);class Qr{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){if(this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class dd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}class bo extends ri{constructor(e,t=null){super();this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Oc(e,t,n,i){let s=Dp(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Dp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)He("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Nd(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Np(e){let t=new WeakMap;function n(l,c){let{array:f,usage:p}=l,g=f.byteLength,_=e.createBuffer();e.bindBuffer(c,_),e.bufferData(c,f,p),l.onUploadCallback();let b;if(f instanceof Float32Array)b=e.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)b=e.HALF_FLOAT;else if(f instanceof Uint16Array)b=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)b=e.SHORT;else if(f instanceof Uint32Array)b=e.UNSIGNED_INT;else if(f instanceof Int32Array)b=e.INT;else if(f instanceof Int8Array)b=e.BYTE;else if(f instanceof Uint8Array)b=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)b=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:b,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:g}}function i(l,c,f){let{array:p,updateRanges:g}=c;if(e.bindBuffer(f,l),g.length===0)e.bufferSubData(f,0,p);else{g.sort(s);let _=0;for(let b=1;b<g.length;b++){let R=g[_],h=g[b];if(h.start<=R.start+R.count+1)R.count=Math.max(R.count,h.start+h.count-R.start);else++_,g[_]=h}g.length=_+1;for(let b=0,R=g.length;b<R;b++){let h=g[b];e.bufferSubData(f,h.start*p.BYTES_PER_ELEMENT,p,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let p=t.get(l);if(!p||p.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,n(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Dm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`;var Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Gg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,t0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,r0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Fp,alphahash_pars_fragment:Up,alphamap_fragment:Op,alphamap_pars_fragment:kp,alphatest_fragment:Bp,alphatest_pars_fragment:zp,aomap_fragment:Gp,aomap_pars_fragment:Hp,batching_pars_vertex:Wp,batching_vertex:Vp,begin_vertex:qp,beginnormal_vertex:Xp,bsdfs:jp,iridescence_fragment:Kp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Qp,color_fragment:em,color_pars_fragment:tm,color_pars_vertex:nm,color_vertex:im,common:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Tm,envmap_vertex:gm,fog_vertex:_m,fog_pars_vertex:bm,fog_fragment:xm,fog_pars_fragment:vm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:Sm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:wm,lights_pars_begin:Em,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Im,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Fm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:zm,map_fragment:Gm,map_pars_fragment:Hm,map_particle_fragment:Wm,map_particle_pars_fragment:Vm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:jm,morphcolor_vertex:Km,morphnormal_vertex:Ym,morphtarget_pars_vertex:Jm,morphtarget_vertex:Zm,normal_fragment_begin:$m,normal_fragment_maps:Qm,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:_g,shadowmap_vertex:bg,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:yg,skinning_vertex:Sg,skinnormal_vertex:Mg,specularmap_fragment:wg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Fg,backgroundCube_vert:Ug,backgroundCube_frag:Og,cube_vert:kg,cube_frag:Bg,depth_vert:zg,depth_frag:Gg,distance_vert:Hg,distance_frag:Wg,equirect_vert:Vg,equirect_frag:qg,linedashed_vert:Xg,linedashed_frag:jg,meshbasic_vert:Kg,meshbasic_frag:Yg,meshlambert_vert:Jg,meshlambert_frag:Zg,meshmatcap_vert:$g,meshmatcap_frag:Qg,meshnormal_vert:e0,meshnormal_frag:t0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:a0,meshtoon_frag:o0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0};class So extends Un{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ro(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Gi(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ss});s.uniforms.tEquirect.value=t;let r=new Nt(i,s),a=t.minFilter;if(t.minFilter===sr)t.minFilter=_n;return new $r(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Gc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Nt(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===rs||e.mapping===Ui){if(this._cubemapMaterial===null)this._cubemapMaterial=pd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=fd(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function yo(e,t,n){return new So(e,{minFilter:sr,generateMipmaps:t,type:si,colorSpace:rc,depthBuffer:n})}function cr(e,t,n){return new bn({name:e,uniforms:t,vertexShader:Qe.cube_vert,fragmentShader:n,side:ln,blending:ss,depthTest:!1,depthWrite:!1})}function fd(e){return cr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pd(e){return cr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p0=256,md=256,m0=512;class Fd{constructor(e){this._cubeMapGenerator=new Gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Br(6/s),16),p0),a=Math.min(2*r,md),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=yo(r,!1,!1),n.texture.minFilter=_n;let f=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=g0();let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-0.5/(c*c),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===rs||e.mapping===Ui?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Br(i),md),m0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=yo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function g0(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Fe(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},oi={basic:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:cn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:cn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:cn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:cn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:cn([we.points,we.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:cn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:cn([we.common,we.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:cn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:cn([we.sprite,we.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:cn([we.common,we.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:cn([we.lights,we.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};oi.physical={uniforms:cn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var xo={r:0,b:0,g:0},_0=new Je,Ud=new $e;Ud.set(-1,0,0,0,1,0,0,0,1);function b0(e,t,n,i,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,f=null,p=0,g=null,_=new WeakMap,b=null;function R(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let m=C.mapping;if((m===rs||m===Ui||m===Fr||m===Ur)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1)C=h(P);else C=t.get(C)}return C}function h(P){let C=P.background,m=_.get(P);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(P,m);let S=P.backgroundBlurriness;if(m.texture!==C||m.version!==C.pmremVersion||m.blurriness!==S){let A=C.image;if(!(A&&(C.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(b===null)b=new Fd(e);if(m.renderTarget=b.fromTexture(C,S,m.renderTarget),m.texture!==C){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);C.addEventListener("dispose",m.onTextureDispose),m.texture=C}m.version=C.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function u(P){let C=!1,m=R(P);if(m===null)E(a,o);else if(m&&m.isColor)E(m,1),C=!0;let S=e.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||C)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function y(P,C){let m=R(C);if(m&&m.isCubeTexture){if(c===void 0)c=new Nt(new Gi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:fs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(C.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Ud);if(c.material.toneMapped=at.getTransfer(m.colorSpace)!==Et,f!==m||p!==m.version||g!==e.toneMapping)c.material.needsUpdate=!0,f=m,p=m.version,g=e.toneMapping;c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new Nt(new ds(2,2),new bn({name:"BackgroundMaterial",uniforms:fs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=at.getTransfer(m.colorSpace)!==Et,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),f!==m||p!==m.version||g!==e.toneMapping)l.material.needsUpdate=!0,f=m,p=m.version,g=e.toneMapping;l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)}}function E(P,C){P.getRGB(xo,vc(e)),n.buffers.color.setClear(xo.r,xo.g,xo.b,C,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(_=new WeakMap,b!==null)b.dispose(),b=null}return{getClearColor:function(){return a},setClearColor:function(P,C=1){a.set(P),o=C,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,E(a,o)},render:u,addToRenderList:y,dispose:M}}function x0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,a=!1;function o(L,G,O,B,Y){let ne=!1,H=p(L,B,O,G);if(r!==H)r=H,c(r.object);if(ne=_(L,B,O,Y),ne)b(L,B,O,Y);if(Y!==null)t.update(Y,e.ELEMENT_ARRAY_BUFFER);if(ne||a){if(a=!1,M(L,G,O,B),Y!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer)}}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function f(L){return e.deleteVertexArray(L)}function p(L,G,O,B){let Y=B.wireframe===!0,ne=i[G.id];if(ne===void 0)ne={},i[G.id]=ne;let H=L.isInstancedMesh===!0?L.id:0,oe=ne[H];if(oe===void 0)oe={},ne[H]=oe;let te=oe[O.id];if(te===void 0)te={},oe[O.id]=te;let re=te[Y];if(re===void 0)re=g(l()),te[Y]=re;return re}function g(L){let G=[],O=[],B=[];for(let Y=0;Y<n;Y++)G[Y]=0,O[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:B,object:L,attributes:{},index:null}}function _(L,G,O,B){let Y=r.attributes,ne=G.attributes,H=0,oe=O.getAttributes();for(let te in oe)if(oe[te].location>=0){let Pe=Y[te],Re=ne[te];if(Re===void 0){if(te==="instanceMatrix"&&L.instanceMatrix)Re=L.instanceMatrix;if(te==="instanceColor"&&L.instanceColor)Re=L.instanceColor}if(Pe===void 0)return!0;if(Pe.attribute!==Re)return!0;if(Re&&Pe.data!==Re.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==B)return!0;return!1}function b(L,G,O,B){let Y={},ne=G.attributes,H=0,oe=O.getAttributes();for(let te in oe)if(oe[te].location>=0){let Pe=ne[te];if(Pe===void 0){if(te==="instanceMatrix"&&L.instanceMatrix)Pe=L.instanceMatrix;if(te==="instanceColor"&&L.instanceColor)Pe=L.instanceColor}let Re={};if(Re.attribute=Pe,Pe&&Pe.data)Re.data=Pe.data;Y[te]=Re,H++}r.attributes=Y,r.attributesNum=H,r.index=B}function R(){let L=r.newAttributes;for(let G=0,O=L.length;G<O;G++)L[G]=0}function h(L){u(L,0)}function u(L,G){let O=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;if(O[L]=1,B[L]===0)e.enableVertexAttribArray(L),B[L]=1;if(Y[L]!==G)e.vertexAttribDivisor(L,G),Y[L]=G}function y(){let L=r.newAttributes,G=r.enabledAttributes;for(let O=0,B=G.length;O<B;O++)if(G[O]!==L[O])e.disableVertexAttribArray(O),G[O]=0}function E(L,G,O,B,Y,ne,H){if(H===!0)e.vertexAttribIPointer(L,G,O,Y,ne);else e.vertexAttribPointer(L,G,O,B,Y,ne)}function M(L,G,O,B){R();let Y=B.attributes,ne=O.getAttributes(),H=G.defaultAttributeValues;for(let oe in ne){let te=ne[oe];if(te.location>=0){let re=Y[oe];if(re===void 0){if(oe==="instanceMatrix"&&L.instanceMatrix)re=L.instanceMatrix;if(oe==="instanceColor"&&L.instanceColor)re=L.instanceColor}if(re!==void 0){let Pe=re.normalized,Re=re.itemSize,ae=t.get(re);if(ae===void 0)continue;let{buffer:he,type:Te,bytesPerElement:ze}=ae,Ge=Te===e.INT||Te===e.UNSIGNED_INT||re.gpuType===Sl;if(re.isInterleavedBufferAttribute){let Le=re.data,pt=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,tt=re.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let Ke=0;Ke<te.locationSize;Ke++)u(te.location+Ke,Le.meshPerAttribute);if(L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0)B._maxInstanceCount=Le.meshPerAttribute*Le.count}else for(let Ke=0;Ke<te.locationSize;Ke++)h(te.location+Ke);e.bindBuffer(e.ARRAY_BUFFER,he);for(let Ke=0;Ke<te.locationSize;Ke++)E(te.location+Ke,Re/te.locationSize,Te,Pe,pt*ze,(tt+Re/te.locationSize*Ke)*ze,Ge)}else{if(re.isInstancedBufferAttribute){for(let Le=0;Le<te.locationSize;Le++)u(te.location+Le,re.meshPerAttribute);if(L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0)B._maxInstanceCount=re.meshPerAttribute*re.count}else for(let Le=0;Le<te.locationSize;Le++)h(te.location+Le);e.bindBuffer(e.ARRAY_BUFFER,he);for(let Le=0;Le<te.locationSize;Le++)E(te.location+Le,Re/te.locationSize,Te,Pe,Re*ze,Re/te.locationSize*Le*ze,Ge)}}else if(H!==void 0){let Pe=H[oe];if(Pe!==void 0)switch(Pe.length){case 2:e.vertexAttrib2fv(te.location,Pe);break;case 3:e.vertexAttrib3fv(te.location,Pe);break;case 4:e.vertexAttrib4fv(te.location,Pe);break;default:e.vertexAttrib1fv(te.location,Pe)}}}}y()}function P(){A();for(let L in i){let G=i[L];for(let O in G){let B=G[O];for(let Y in B){let ne=B[Y];for(let H in ne)f(ne[H].object),delete ne[H];delete B[Y]}}delete i[L]}}function C(L){if(i[L.id]===void 0)return;let G=i[L.id];for(let O in G){let B=G[O];for(let Y in B){let ne=B[Y];for(let H in ne)f(ne[H].object),delete ne[H];delete B[Y]}}delete i[L.id]}function m(L){for(let G in i){let O=i[G];for(let B in O){let Y=O[B];if(Y[L.id]===void 0)continue;let ne=Y[L.id];for(let H in ne)f(ne[H].object),delete ne[H];delete Y[L.id]}}}function S(L){for(let G in i){let O=i[G],B=L.isInstancedMesh===!0?L.id:0,Y=O[B];if(Y===void 0)continue;for(let ne in Y){let H=Y[ne];for(let oe in H)f(H[oe].object),delete H[oe];delete Y[ne]}if(delete O[B],Object.keys(O).length===0)delete i[G]}}function A(){if(D(),a=!0,r===s)return;r=s,c(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:R,enableAttribute:h,disableUnusedAttributes:y}}function v0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,f){if(f===0)return;e.drawArraysInstanced(i,l,c,f),n.update(c,i,f)}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let g=0;for(let _=0;_<f;_++)g+=c[_];n.update(g,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function y0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){if(m!==Mi&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(m){let S=m===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(m!==jn&&m!==ii&&!S&&i.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);if(f!==c)He("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f;let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=n.logarithmicDepthBuffer===!0&&p===!1;if(n.reversedDepthBuffer===!0&&p===!1)He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&p===!0)He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),h=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:P,samples:C}}function S0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Pn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){let _=p.length!==0||g||i!==0||s;return s=g,i=p.length,_},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,g){n=f(p,g,0)},this.setState=function(p,g,_){let{clippingPlanes:b,clipIntersection:R,clipShadows:h}=p,u=e.get(p);if(!s||b===null||b.length===0||r&&!h)if(r)f(null);else c();else{let y=r?0:i,E=y*4,M=u.clippingState||null;l.value=M,M=f(b,g,E,_);for(let P=0;P!==E;++P)M[P]=n[P];u.clippingState=M,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=y}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function f(p,g,_,b){let R=p!==null?p.length:0,h=null;if(R!==0){if(h=l.value,b!==!0||h===null){let u=_+R*4,y=g.matrixWorldInverse;if(o.getNormalMatrix(y),h===null||h.length<u)h=new Float32Array(u);for(let E=0,M=_;E!==R;++E,M+=4)a.copy(p[E]).applyMatrix4(y,o),a.normal.toArray(h,M),h[M+3]=a.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,h}}var gd=256,M0=3,w0=20,Od=256,kd=16,E0=3,T0=new X,A0=new Ze;class lr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=T0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:f,autoClearColor:p,autoClearDepth:g,autoClearStencil:_}=o,b=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null)e.background=o.getClearColor(A0);let R=new $r(n,i,c);if(R.position.copy(a),R.update(o,e),o.autoClear=f,o.autoClearColor=p,o.autoClearDepth=g,o.autoClearStencil=_,e.background=b,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,Br(e))}_fromTexture(e,t){if(e.mapping===rs||e.mapping===Ui)this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yo(e,!1,!1),n=Math.log2(e)-M0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=yo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=R0(),this._integrationMaterial=C0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/kd);for(let r=0;r<=n;r++){let a=lr.lodToRoughness(r,n);if(r>n-E0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Od*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=P0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function R0(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Od}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C0(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function P0(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function I0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(g,_=!1){if(g===null||g===void 0)return null;if(_)return a(g);return r(g)}function r(g){if(g&&g.isTexture){let _=g.mapping;if(_===Fr||_===Ur)if(t.has(g)){let b=t.get(g).texture;return o(b,g.mapping)}else{let b=g.image;if(b&&b.height>0){let R=new So(b.height);return R.fromEquirectangularTexture(e,g),t.set(g,R),g.addEventListener("dispose",c),o(R.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let _=g.mapping,b=_===Fr||_===Ur,R=_===rs||_===Ui;if(b||R){let h=n.get(g),u=h!==void 0?h.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==u){if(i===null)i=new lr(e);return h=b?i.fromEquirectangular(g,h):i.fromCubemap(g,h),h.texture.pmremVersion=g.pmremVersion,n.set(g,h),h.texture}else if(h!==void 0)return h.texture;else{let y=g.image;if(b&&y&&y.height>0||R&&y&&l(y)){if(i===null)i=new lr(e);return h=b?i.fromEquirectangular(g):i.fromCubemap(g),h.texture.pmremVersion=g.pmremVersion,n.set(g,h),g.addEventListener("dispose",f),h.texture}else return null}}}return g}function o(g,_){if(_===Fr)g.mapping=rs;else if(_===Ur)g.mapping=Ui;return g}function l(g){let _=0,b=6;for(let R=0;R<b;R++)if(g[R]!==void 0)_++;return _===b}function c(g){let _=g.target;_.removeEventListener("dispose",c);let b=t.get(_);if(b!==void 0)t.delete(_),b.dispose()}function f(g){let _=g.target;_.removeEventListener("dispose",f);let b=n.get(_);if(b!==void 0)n.delete(_),b.dispose()}function p(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:p}}function L0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)In("WebGLRenderer: "+i+" extension not supported.");return s}}}function D0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((b)=>delete s[b]);function o(b){l(b.target)}function l(b){if(b.index!==null)t.remove(b.index);for(let h in b.attributes)t.remove(b.attributes[h]);b.removeEventListener("dispose",o),delete s[b.id],a.unregister(b);let R=r.get(b);if(R)t.remove(R),r.delete(b);if(i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0)delete b._maxInstanceCount;n.memory.geometries--}function c(b,R){if(s[R.id]!==void 0)return R;return R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),n.memory.geometries++,R}function f(b){let R=b.attributes;for(let h in R)t.update(R[h],e.ARRAY_BUFFER)}function p(b){let R=b.index,h=b.attributes.position,u=0;if(h===void 0)return;let y=R!==null?R.count:h.count-1,M=new(h.count>=65535?to:eo)(Math.ceil(y/3)*6,1),P=M.array;if(R!==null){let m=R.array;u=R.version;for(let S=0,A=0;S<y;S+=3){let D=m[S+0],L=m[S+1],G=m[S+2];P[A++]=D,P[A++]=L,P[A++]=L,P[A++]=G,P[A++]=G,P[A++]=D}}else{u=h.version;for(let m=0,S=0;m<y;m+=3){let A=m+0,D=m+1,L=m+2;P[S++]=A,P[S++]=D,P[S++]=D,P[S++]=L,P[S++]=L,P[S++]=A}}M.version=u;let C=r.get(b);if(C)t.remove(C);r.set(b,M)}function g(b){let R=r.get(b);if(R){let h=b.index;if(h!==null){if(R.version<h.version)p(b)}}else p(b);return r.get(b)}function _(){for(let b in s){let R=s[b].deref();if(R!==void 0)l(R)}}return{get:c,update:f,getWireframeAttribute:g,dispose:_}}function N0(e,t,n){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,g){e.drawElements(i,g,r,p*a),n.update(g,i,1)}function c(p,g,_){if(_===0)return;e.drawElementsInstanced(i,g,r,p*a,_),n.update(g,i,_)}function f(p,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,p,0,_);let R=0;for(let h=0;h<_;h++)R+=g[h];n.update(R,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function F0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function U0(e,t,n){let i=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,g=i.get(o);if(g===void 0||g.count!==p){let A=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(g!==void 0)g.texture.dispose();let _=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;if(_===!0)E=1;if(b===!0)E=2;if(R===!0)E=3;let M=o.attributes.position.count*E,P=1;if(M>t.maxTextureSize)P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize;let C=new Float32Array(M*P*4*p),m=new $a(C,M,P,p);m.type=ii,m.needsUpdate=!0;let S=E*4;for(let D=0;D<p;D++){let L=h[D],G=u[D],O=y[D],B=M*P*4*D;for(let Y=0;Y<L.count;Y++){let ne=Y*S;if(_===!0)s.fromBufferAttribute(L,Y),C[B+ne+0]=s.x,C[B+ne+1]=s.y,C[B+ne+2]=s.z,C[B+ne+3]=0;if(b===!0)s.fromBufferAttribute(G,Y),C[B+ne+4]=s.x,C[B+ne+5]=s.y,C[B+ne+6]=s.z,C[B+ne+7]=0;if(R===!0)s.fromBufferAttribute(O,Y),C[B+ne+8]=s.x,C[B+ne+9]=s.y,C[B+ne+10]=s.z,C[B+ne+11]=O.itemSize===4?s.w:1}}g={count:p,texture:m,size:new Fe(M,P)},i.set(o,g),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let _=0;for(let R=0;R<c.length;R++)_+=c[R];let b=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",b),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",g.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:r}}function O0(e,t,n,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,p=c.geometry,g=t.get(c,p);if(r.get(g)!==f)t.update(g),r.set(g,f);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==f){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,f)}}if(c.isSkinnedMesh){let _=c.skeleton;if(r.get(_)!==f)_.update(),r.set(_,f)}return g}function o(){r=new WeakMap}function l(c){let f=c.target;if(f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null)n.remove(f.instanceColor)}return{update:a,dispose:o}}var k0={[ml]:"LINEAR_TONE_MAPPING",[gl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[vl]:"AGX_TONE_MAPPING",[Nr]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function B0(e,t,n,i,s,r){let a=new Un(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new fn;f.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new $t([0,2,0,0,2,0],2));let p=new yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Nt(f,p),_=new go(-1,1,1,-1,0,1),b=null,R=null,h=!1,u,y=null,E=[],M=!1,P=performance.now();this.setSize=function(C,m){if(a.setSize(C,m),o!==null)o.setSize(C,m);if(l!==null)l.setSize(C,m);for(let S=0;S<E.length;S++){let A=E[S];if(A.setSize)A.setSize(C,m)}},this.setEffects=function(C){E=C,M=E.length>0&&E[0].isRenderPass===!0;let{width:m,height:S}=a;if(E.length>0&&o===null)o=new Un(m,S,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Un(m,S,{type:si,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&E.some((D)=>D.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new zi(m,S),r===!0)c.format=wi,c.type=as}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let D=0;D<E.length;D++){let L=E[D];if(L.setSize)L.setSize(m,S);if(A&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(c)}},this.begin=function(C,m){if(h)return!1;if(C.toneMapping===Fn&&E.length===0)return!1;if(y=m,m!==null){let{width:S,height:A}=m;if(a.width!==S||a.height!==A)this.setSize(S,A)}if(M===!1)C.setRenderTarget(a);return u=C.toneMapping,C.toneMapping=Fn,!0},this.hasRenderPass=function(){return M},this.end=function(C){C.toneMapping=u,h=!0;let m=performance.now(),S=(m-P)/1000;P=m;let A=a,D=o;for(let L=0;L<E.length;L++){let G=E[L];if(G.enabled===!1)continue;if(G.render(C,D,A,S),G.needsSwap!==!1)A=D,D=D===o?l:o}if(b!==C.outputColorSpace||R!==C.toneMapping){if(b=C.outputColorSpace,R=C.toneMapping,p.defines={},at.getTransfer(b)===Et)p.defines.SRGB_TRANSFER="";let L=k0[R];if(L)p.defines[L]="";p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,C.setRenderTarget(y),C.render(g,_),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();f.dispose(),p.dispose()}}var Bd=new Zt,zd=new zi(1,1),Gd=new oo(1),Hd=new $a,Wd=new bc,Vd=new ro,_d=[],bd=[],xd=new Float32Array(16),vd=new Float32Array(9),yd=new Float32Array(4);function hr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=_d[s];if(r===void 0)r=new Float32Array(s),_d[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function qt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Xt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Mo(e,t){let n=bd[t];if(n===void 0)n=new Int32Array(t),bd[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function z0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function G0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2fv(this.addr,t),Xt(n,t)}}function H0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(qt(n,t))return;e.uniform3fv(this.addr,t),Xt(n,t)}}function W0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4fv(this.addr,t),Xt(n,t)}}function V0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xt(n,t)}else{if(qt(n,i))return;yd.set(i),e.uniformMatrix2fv(this.addr,!1,yd),Xt(n,i)}}function q0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xt(n,t)}else{if(qt(n,i))return;vd.set(i),e.uniformMatrix3fv(this.addr,!1,vd),Xt(n,i)}}function X0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xt(n,t)}else{if(qt(n,i))return;xd.set(i),e.uniformMatrix4fv(this.addr,!1,xd),Xt(n,i)}}function j0(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function K0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2iv(this.addr,t),Xt(n,t)}}function Y0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(qt(n,t))return;e.uniform3iv(this.addr,t),Xt(n,t)}}function J0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4iv(this.addr,t),Xt(n,t)}}function Z0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function $0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2uiv(this.addr,t),Xt(n,t)}}function Q0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(qt(n,t))return;e.uniform3uiv(this.addr,t),Xt(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4uiv(this.addr,t),Xt(n,t)}}function wo(e){if(e.version===0)e.compareFunction=cc,e.needsUpdate=!0;return e}function t_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=wo(zd);else r=Bd;n.setTexture2D(t||r,s)}function n_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Wd,s)}function i_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=wo(Gd);else r=Vd;n.setTextureCube(t||r,s)}function s_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Hd,s)}function r_(e){switch(e){case 5126:return z0;case 35664:return G0;case 35665:return H0;case 35666:return W0;case 35674:return V0;case 35675:return q0;case 35676:return X0;case 5124:case 35670:return j0;case 35667:case 35671:return K0;case 35668:case 35672:return Y0;case 35669:case 35673:return J0;case 5125:return Z0;case 36294:return $0;case 36295:return Q0;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function a_(e,t){e.uniform1fv(this.addr,t)}function o_(e,t){let n=hr(t,this.size,2);e.uniform2fv(this.addr,n)}function l_(e,t){let n=hr(t,this.size,3);e.uniform3fv(this.addr,n)}function c_(e,t){let n=hr(t,this.size,4);e.uniform4fv(this.addr,n)}function h_(e,t){let n=hr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u_(e,t){let n=hr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d_(e,t){let n=hr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f_(e,t){e.uniform1iv(this.addr,t)}function p_(e,t){e.uniform2iv(this.addr,t)}function m_(e,t){e.uniform3iv(this.addr,t)}function g_(e,t){e.uniform4iv(this.addr,t)}function __(e,t){e.uniform1uiv(this.addr,t)}function b_(e,t){e.uniform2uiv(this.addr,t)}function x_(e,t){e.uniform3uiv(this.addr,t)}function v_(e,t){e.uniform4uiv(this.addr,t)}function y_(e,t,n){let i=this.cache,s=t.length,r=Mo(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=wo(zd);else a=Bd;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function S_(e,t,n){let i=this.cache,s=t.length,r=Mo(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Wd,r[a])}function M_(e,t,n){let i=this.cache,s=t.length,r=Mo(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=wo(Gd);else a=Vd;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function w_(e,t,n){let i=this.cache,s=t.length,r=Mo(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),Xt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Hd,r[a])}function E_(e){switch(e){case 5126:return a_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return b_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return w_}}class qd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r_(t.type)}}class Xd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E_(t.type)}}class jd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var kc=/(\w+)(\])?(\[|\.)?/g;function Sd(e,t){e.seq.push(t),e.map[t.id]=t}function T_(e,t,n){let i=e.name,s=i.length;kc.lastIndex=0;while(!0){let r=kc.exec(i),a=kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Sd(n,c===void 0?new qd(o,e,t):new Xd(o,e,t));break}else{let p=n.map[o];if(p===void 0)p=new jd(o),Sd(n,p);n=p}}}class na{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);T_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Md(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var A_=37297,R_=0;function C_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var wd=new $e;function P_(e){at._getMatrix(wd,at.workingColorSpace,e);let t=`mat3( ${wd.elements.map((n)=>n.toFixed(4))} )`;switch(at.getTransfer(e)){case ac:return[t,"LinearTransferOETF"];case Et:return[t,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ed(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+C_(e.getShaderSource(t),o)}else return r}function I_(e,t){let n=P_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L_={[ml]:"Linear",[gl]:"Reinhard",[_l]:"Cineon",[bl]:"ACESFilmic",[vl]:"AgX",[Nr]:"Neutral",[xl]:"Custom"};function D_(e,t){let n=L_[t];if(n===void 0)return He("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vo=new X;function N_(){at.getLuminanceCoefficients(vo);let e=vo.x.toFixed(4),t=vo.y.toFixed(4),n=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function F_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function U_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function O_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ta(e){return e!==""}function Td(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ad(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(e){return e.replace(k_,B_)}function B_(e,t){let n=Qe[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zc(n)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(e){return e.replace(z_,G_)}function G_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var H_={[is]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function W_(e){return H_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V_={[Ui]:"ENVMAP_MODE_REFRACTION"};function q_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return V_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X_={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[Uu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function j_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return X_[e.combine]||"ENVMAP_BLENDING_NONE"}function K_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=W_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=q_(n),p=j_(n),g=F_(n),_=U_(r),b=s.createProgram(),R,h,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ta).join(`
`),R.length>0)R+=`
`;if(h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ta).join(`
`),h.length>0)h+=`
`}else R=[Cd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),h=[Cd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Fn?"#define TONE_MAPPING":"",n.toneMapping!==Fn?Qe.tonemapping_pars_fragment:"",n.toneMapping!==Fn?D_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,I_("linearToOutputTexel",n.outputColorSpace),N_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ta).join(`
`);if(a=zc(a),a=Td(a,n),a=Ad(a,n),o=zc(o),o=Td(o,n),o=Ad(o,n),a=Rd(a),o=Rd(o),n.isRawShaderMaterial!==!0)u=`#version 300 es
`,R=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,h=["#define varying in",n.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h;let y=u+R+a,E=u+h+o,M=Md(s,s.VERTEX_SHADER,y),P=Md(s,s.FRAGMENT_SHADER,E);if(s.attachShader(b,M),s.attachShader(b,P),n.index0AttributeName!==void 0)s.bindAttribLocation(b,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(b,0,"position");s.linkProgram(b);function C(D){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(b)||"",G=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(P)||"",B=L.trim(),Y=G.trim(),ne=O.trim(),H=!0,oe=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,b,M,P);else{let te=Ed(s,M,"vertex"),re=Ed(s,P,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+te+`
`+re)}else if(B!=="")He("WebGLProgram: Program Info Log:",B);else if(Y===""||ne==="")oe=!1;if(oe)D.diagnostics={runnable:H,programLog:B,vertexShader:{log:Y,prefix:R},fragmentShader:{log:ne,prefix:h}}}s.deleteShader(M),s.deleteShader(P),m=new na(s,b),S=O_(s,b)}let m;this.getUniforms=function(){if(m===void 0)C(this);return m};let S;this.getAttributes=function(){if(S===void 0)C(this);return S};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(b,A_);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=R_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=P,this}var Y_=0;class Kd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Yd(e),t.set(e,n);return n}}class Yd{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}}function J_(e){return e===ls||e===Ka||e===Ya}function Z_(e,t,n,i,s,r){let a=new Qa,o=new Kd,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function b(m,S,A,D,L,G){let O=D.fog,B=L.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,ne=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=t.get(m.envMap||Y,ne),oe=g[m.type],te=i.precision;if(m.precision!==null){if(te=i.getMaxPrecision(m.precision),te!==m.precision)He("WebGLProgram.getParameters:",m.precision,"not supported, using",te,"instead.")}let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Pe=re!==void 0?re.length:0,Re=0;if(B.morphAttributes.position!==void 0)Re=1;if(B.morphAttributes.normal!==void 0)Re=2;if(B.morphAttributes.color!==void 0)Re=3;let ae,he,Te,ze;if(oe){let ge=oi[oe];ae=ge.vertexShader,he=ge.fragmentShader}else{ae=m.vertexShader,he=m.fragmentShader;let ge=o.getVertexShaderStage(m),Ye=o.getFragmentShaderStage(m);o.update(m,ge,Ye),Te=ge.id,ze=Ye.id}let Ge=e.getRenderTarget(),Le=e.state.buffers.depth.getReversed(),pt=L.isInstancedMesh===!0,tt=L.isBatchedMesh===!0,Ke=!!m.map,gt=!!m.matcap,ct=!!H,At=ct&&H.isPMREMTexture===!0,It=!!m.aoMap,Vt=!!m.lightMap,vn=!!m.bumpMap&&m.wireframe===!1,Rt=!!m.normalMap,Bt=!!m.displacementMap,nn=!!m.emissiveMap,Yt=!!m.metalnessMap,yn=!!m.roughnessMap,U=m.anisotropy>0,mt=m.clearcoat>0,rt=m.diffuseRoughness>0,ht=m.dispersion>0,me=m.retroreflectivity>0,Mt=m.iridescence>0,We=m.sheen>0,Ve=m.transmission>0,Lt=U&&!!m.anisotropyMap,T=mt&&!!m.clearcoatMap,x=mt&&!!m.clearcoatNormalMap,W=mt&&!!m.clearcoatRoughnessMap,le=rt&&!!m.diffuseRoughnessMap,se=Mt&&!!m.iridescenceMap,de=Mt&&!!m.iridescenceThicknessMap,pe=We&&!!m.sheenColorMap,J=We&&!!m.sheenRoughnessMap,Q=!!m.specularMap,j=!!m.specularColorMap,Ne=!!m.specularIntensityMap,I=Ve&&!!m.transmissionMap,ee=Ve&&!!m.thicknessMap,ie=!!m.gradientMap,ce=!!m.alphaMap,xe=m.alphaTest>0,ve=!!m.alphaHash,Ae=!!m.extensions,fe=Fn;if(m.toneMapped){if(Ge===null||Ge.isXRRenderTarget===!0)fe=e.toneMapping}let Xe=At?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ce={shaderID:oe,shaderType:m.type,shaderName:m.name,vertexShader:ae,fragmentShader:he,defines:m.defines,customVertexShaderID:Te,customFragmentShaderID:ze,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:te,batching:tt,batchingColor:tt&&L._colorsTexture!==null,instancing:pt,instancingColor:pt&&L.instanceColor!==null,instancingMorph:pt&&L.morphTexture!==null,outputColorSpace:Ge===null?e.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ke,matcap:gt,envMap:ct,envMapMode:ct&&H.mapping,envMapPMREM:At,envMapMaxLod:At?Xe.length-1:null,envMapSize:At?Xe[0].width:null,aoMap:It,lightMap:Vt,bumpMap:vn,normalMap:Rt,displacementMap:Bt,emissiveMap:nn,normalMapObjectSpace:Rt&&m.normalMapType===ju,normalMapTangentSpace:Rt&&m.normalMapType===sc,packedNormalMap:Rt&&m.normalMapType===sc&&J_(m.normalMap.format),metalnessMap:Yt,roughnessMap:yn,anisotropy:U,anisotropyMap:Lt,clearcoat:mt,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:W,diffuseRoughness:rt,diffuseRoughnessMap:le,dispersion:ht,retroreflection:me,iridescence:Mt,iridescenceMap:se,iridescenceThicknessMap:de,sheen:We,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:Q,specularColorMap:j,specularIntensityMap:Ne,transmission:Ve,transmissionMap:I,thicknessMap:ee,gradientMap:ie,opaque:m.transparent===!1&&m.blending===Lr&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:xe,alphaHash:ve,combine:m.combine,mapUv:Ke&&_(m.map.channel),aoMapUv:It&&_(m.aoMap.channel),lightMapUv:Vt&&_(m.lightMap.channel),bumpMapUv:vn&&_(m.bumpMap.channel),normalMapUv:Rt&&_(m.normalMap.channel),displacementMapUv:Bt&&_(m.displacementMap.channel),emissiveMapUv:nn&&_(m.emissiveMap.channel),metalnessMapUv:Yt&&_(m.metalnessMap.channel),roughnessMapUv:yn&&_(m.roughnessMap.channel),anisotropyMapUv:Lt&&_(m.anisotropyMap.channel),clearcoatMapUv:T&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(m.sheenRoughnessMap.channel),specularMapUv:Q&&_(m.specularMap.channel),specularColorMapUv:j&&_(m.specularColorMap.channel),specularIntensityMapUv:Ne&&_(m.specularIntensityMap.channel),transmissionMapUv:I&&_(m.transmissionMap.channel),thicknessMapUv:ee&&_(m.thicknessMap.channel),alphaMapUv:ce&&_(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Rt||U),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Ke||ce),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&Rt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Le,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter((ge)=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ke&&m.map.isVideoTexture===!0&&at.getTransfer(m.map.colorSpace)===Et,decodeVideoTextureEmissive:nn&&m.emissiveMap.isVideoTexture===!0&&at.getTransfer(m.emissiveMap.colorSpace)===Et,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Nn,flipSided:m.side===ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ae&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&m.extensions.multiDraw===!0||tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function R(m){let S=[];if(m.shaderID)S.push(m.shaderID);else S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let A in m.defines)S.push(A),S.push(m.defines[A]);if(m.isRawShaderMaterial===!1)h(S,m),u(S,m);return S.push(m.customProgramCacheKey),S.join()}function h(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function u(m,S){if(a.disableAll(),S.instancing)a.enable(0);if(S.instancingColor)a.enable(1);if(S.instancingMorph)a.enable(2);if(S.matcap)a.enable(3);if(S.envMap)a.enable(4);if(S.normalMapObjectSpace)a.enable(5);if(S.normalMapTangentSpace)a.enable(6);if(S.clearcoat)a.enable(7);if(S.iridescence)a.enable(8);if(S.alphaTest)a.enable(9);if(S.vertexColors)a.enable(10);if(S.vertexAlphas)a.enable(11);if(S.vertexUv1s)a.enable(12);if(S.vertexUv2s)a.enable(13);if(S.vertexUv3s)a.enable(14);if(S.vertexTangents)a.enable(15);if(S.anisotropy)a.enable(16);if(S.alphaHash)a.enable(17);if(S.batching)a.enable(18);if(S.dispersion)a.enable(19);if(S.retroreflection)a.enable(24);if(S.diffuseRoughness)a.enable(25);if(S.batchingColor)a.enable(20);if(S.gradientMap)a.enable(21);if(S.packedNormalMap)a.enable(22);if(S.vertexNormals)a.enable(23);if(m.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reversedDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);if(S.numLightProbeGrids>0)a.enable(22);if(S.hasPositionAttribute)a.enable(23);m.push(a.mask)}function y(m){let S=g[m.type],A;if(S){let D=oi[S];A=rd.clone(D.uniforms)}else A=m.uniforms;return A}function E(m,S){let A=f.get(S);if(A!==void 0)++A.usedTimes;else A=new K_(e,S,m,s),c.push(A),f.set(S,A);return A}function M(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function P(m){o.remove(m)}function C(){o.dispose()}return{getParameters:b,getProgramCacheKey:R,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:P,programs:c,dispose:C}}function $_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Q_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Pd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Id(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(g){let _=0;if(g.isInstancedMesh)_+=2;if(g.isSkinnedMesh)_+=1;return _}function o(g,_,b,R,h,u){let y=e[t];if(y===void 0)y={id:g.id,object:g,geometry:_,material:b,materialVariant:a(g),groupOrder:R,renderOrder:g.renderOrder,z:h,group:u},e[t]=y;else y.id=g.id,y.object=g,y.geometry=_,y.material=b,y.materialVariant=a(g),y.groupOrder=R,y.renderOrder=g.renderOrder,y.z=h,y.group=u;return t++,y}function l(g,_,b,R,h,u,y){if(y.reversedDepth===!0)h=-h;let E=o(g,_,b,R,h,u);if(b.transmission>0)i.push(E);else if(b.transparent===!0)s.push(E);else n.push(E)}function c(g,_,b,R,h,u){let y=o(g,_,b,R,h,u);if(b.transmission>0)i.unshift(y);else if(b.transparent===!0)s.unshift(y);else n.unshift(y)}function f(g,_){if(n.length>1)n.sort(g||Q_);if(i.length>1)i.sort(_||Pd);if(s.length>1)s.sort(_||Pd)}function p(){for(let g=t,_=e.length;g<_;g++){let b=e[g];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function eb(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Id,e.set(i,[a]);else if(s>=r.length)a=new Id,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function tb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new X,color:new Ze};break;case"SpotLight":n={position:new X,direction:new X,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":n={color:new Ze,position:new X,halfWidth:new X,halfHeight:new X};break}return e[t.id]=n,n}}}function nb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var ib=0;function sb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function rb(e){let t=new tb,n=nb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Je,a=new Je;function o(c){let f=0,p=0,g=0,_=0,b=0,R=0,h=0,u=0,y=0,E=0,M=0,P=0,C=0,m=0,S=0,A=0;c.sort(sb);for(let L=0,G=c.length;L<G;L++){let O=c[L],{color:B,intensity:Y,distance:ne}=O,H=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===ls)H=O.shadow.map.texture;else H=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)f+=B.r*Y,p+=B.g*Y,g+=B.b*Y;else if(O.isSunLight){let oe=t.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let te=O.shadow,re=n.get(O);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[b]=re,i.sunShadowMap[b]=H;let Pe=te.getViewportCount();for(let Re=0;Re<Pe;Re++)i.sunShadowMatrix[R+Re]=te.getMatrix(Re),i.sunShadowCascade[R+Re]=te._cascadeData[Re];R+=Pe,b++}i.sun[_]=oe,_++}else if(O.isDirectionalLight){let oe=t.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let te=O.shadow,re=n.get(O);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,i.directionalShadow[h]=re,i.directionalShadowMap[h]=H,i.directionalShadowMatrix[h]=O.shadow.matrix,P++}i.directional[h]=oe,h++}else if(O.isSpotLight){let oe=t.get(O);oe.position.setFromMatrixPosition(O.matrixWorld),oe.color.copy(B).multiplyScalar(Y),oe.distance=ne,oe.coneCos=Math.cos(O.angle),oe.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),oe.decay=O.decay,i.spot[y]=oe;let te=O.shadow;if(O.map){if(i.spotLightMap[S]=O.map,S++,te.updateMatrices(O),O.castShadow)A++}if(i.spotLightMatrix[y]=te.matrix,O.castShadow){let re=n.get(O);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,i.spotShadow[y]=re,i.spotShadowMap[y]=H,m++}y++}else if(O.isRectAreaLight){let oe=t.get(O);oe.color.copy(B).multiplyScalar(Y),oe.halfWidth.set(O.width*0.5,0,0),oe.halfHeight.set(0,O.height*0.5,0),i.rectArea[E]=oe,E++}else if(O.isPointLight){let oe=t.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity),oe.distance=O.distance,oe.decay=O.decay,O.castShadow){let te=O.shadow,re=n.get(O);re.shadowIntensity=te.intensity,re.shadowBias=te.bias,re.shadowNormalBias=te.normalBias,re.shadowRadius=te.radius,re.shadowMapSize=te.mapSize,re.shadowCameraNear=te.camera.near,re.shadowCameraFar=te.camera.far,i.pointShadow[u]=re,i.pointShadowMap[u]=H,i.pointShadowMatrix[u]=O.shadow.matrix,C++}i.point[u]=oe,u++}else if(O.isHemisphereLight){let oe=t.get(O);oe.skyColor.copy(O.color).multiplyScalar(Y),oe.groundColor.copy(O.groundColor).multiplyScalar(Y),i.hemi[M]=oe,M++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2;else i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2;i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=g;let D=i.hash;if(D.sunLength!==_||D.directionalLength!==h||D.pointLength!==u||D.spotLength!==y||D.rectAreaLength!==E||D.hemiLength!==M||D.numSunShadows!==b||D.numDirectionalShadows!==P||D.numPointShadows!==C||D.numSpotShadows!==m||D.numSpotMaps!==S)i.sun.length=_,i.directional.length=h,i.spot.length=y,i.rectArea.length=E,i.point.length=u,i.hemi.length=M,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=R,i.sunShadowCascade.length=R,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,D.sunLength=_,D.directionalLength=h,D.pointLength=u,D.spotLength=y,D.rectAreaLength=E,D.hemiLength=M,D.numSunShadows=b,D.numDirectionalShadows=P,D.numPointShadows=C,D.numSpotShadows=m,D.numSpotMaps=S,i.version=ib++}function l(c,f){let p=0,g=0,_=0,b=0,R=0,h=0,u=f.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let P=i.sun[p];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(u),p++}else if(M.isDirectionalLight){let P=i.directional[g];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(u),g++}else if(M.isSpotLight){let P=i.spot[b];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(u),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(u),b++}else if(M.isRectAreaLight){let P=i.rectArea[R];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(u),a.identity(),r.copy(M.matrixWorld),r.premultiply(u),a.extractRotation(r),P.halfWidth.set(M.width*0.5,0,0),P.halfHeight.set(0,M.height*0.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),R++}else if(M.isPointLight){let P=i.point[_];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(u),_++}else if(M.isHemisphereLight){let P=i.hemi[h];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(u),h++}}}return{setup:o,setupView:l,state:i}}function Ld(e){let t=new rb(e),n=[],i=[],s=[];function r(p){f.camera=p,n.length=0,i.length=0,s.length=0}function a(p){if(p.isLightProbeGrid)s.push(p);else n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,g)=>p.priority-g.priority||p.id-g.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ab(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Ld(e),t.set(s,[o]);else if(r>=a.length)o=new Ld(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cb=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],hb=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Dd=new Je,ea=new X,Bc=new X;function ub(e,t,n){let i=new ns,s=new Fe,r=new Fe,a=new _t,o=new Sc,l=new Mc,c={},f=n.maxTextureSize,p={[nr]:ln,[ln]:nr,[Nn]:Nn},g=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:ob,fragmentShader:lb}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let b=new fn;b.setAttribute("position",new Dt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new Nt(b,g),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let u=this.type;this.render=function(C,m,S){if(h.enabled===!1)return;if(h.autoUpdate===!1&&h.needsUpdate===!1)return;if(C.length===0)return;if(this.type===ou)He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is;let A=e.getRenderTarget(),D=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),G=e.state;if(G.setBlending(ss),G.buffers.depth.getReversed()===!0)G.buffers.color.setClear(0,0,0,0);else G.buffers.color.setClear(1,1,1,1);G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=u!==this.type;if(O)m.traverse(function(B){if(B.material)if(Array.isArray(B.material))B.material.forEach((Y)=>Y.needsUpdate=!0);else B.material.needsUpdate=!0});for(let B=0,Y=C.length;B<Y;B++){let ne=C[B],H=ne.shadow;if(H===void 0){He("WebGLShadowMap:",ne,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let oe=H.getFrameExtents();if(s.multiply(oe),r.copy(H.mapSize),s.x>f||s.y>f){if(s.x>f)r.x=Math.floor(f/oe.x),s.x=r.x*oe.x,H.mapSize.x=r.x;if(s.y>f)r.y=Math.floor(f/oe.y),s.y=r.y*oe.y,H.mapSize.y=r.y}let te=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=te,H.map===null||O===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===tr){if(ne.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Un(s.x,s.y,{format:ls,type:si,minFilter:_n,magFilter:_n,generateMipmaps:!1}),H.map.texture.name=ne.name+".shadowMap",H.map.depthTexture=new zi(s.x,s.y,ii),H.map.depthTexture.name=ne.name+".shadowMapDepth",H.map.depthTexture.format=os,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn}else{if(ne.isPointLight)H.map=new So(s.x),H.map.depthTexture=new oo(s.x,ki);else H.map=new Un(s.x,s.y),H.map.depthTexture=new zi(s.x,s.y,ki);if(H.map.depthTexture.name=ne.name+".shadowMap",H.map.depthTexture.format=os,this.type===is)H.map.depthTexture.compareFunction=te?lc:oc,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let re=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(ne.isPointLight!==!0)H.updateMatrices(ne,S);let Pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Re=0;Re<re;Re++){let ae=H.getCamera(Re);if(ne.isPointLight){let{camera:he,matrix:Te}=H,ze=ne.distance||he.far;if(ze!==he.far)he.far=ze,he.updateProjectionMatrix();ea.setFromMatrixPosition(ne.matrixWorld),he.position.copy(ea),Bc.copy(he.position),Bc.add(cb[Re]),he.up.copy(hb[Re]),he.lookAt(Bc),he.updateMatrixWorld(),Te.makeTranslation(-ea.x,-ea.y,-ea.z),Dd.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Dd,he.coordinateSystem,he.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Re),e.clear();else{if(Re===0)e.setRenderTarget(H.map),e.clear();let he=H.getViewport(Re);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),G.viewport(a)}i=H.getFrustum(Re),M(m,S,ae,ne,Pe,this.type)}if(H.isPointLightShadow!==!0&&this.type===tr)y(H,S);H.needsUpdate=!1}u=this.type,h.needsUpdate=!1,e.setRenderTarget(A,D,L)};function y(C,m){let S=t.update(R);if(g.defines.VSM_SAMPLES!==C.blurSamples)g.defines.VSM_SAMPLES=C.blurSamples,_.defines.VSM_SAMPLES=C.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new Un(s.x,s.y,{format:ls,type:si});else if(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)C.mapPass.setSize(C.map.width,C.map.height);g.uniforms.shadow_pass.value=C.map.depthTexture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(m,null,S,g,R,null),_.uniforms.shadow_pass.value=C.mapPass.texture,_.uniforms.resolution.value.set(C.map.width,C.map.height),_.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(m,null,S,_,R,null)}function E(C,m,S,A){let D=null,L=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)D=L;else if(D=S.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let G=D.uuid,O=m.uuid,B=c[G];if(B===void 0)B={},c[G]=B;let Y=B[O];if(Y===void 0)Y=D.clone(),B[O]=Y,m.addEventListener("dispose",P);D=Y}if(D.visible=m.visible,D.wireframe=m.wireframe,A===tr)D.side=m.shadowSide!==null?m.shadowSide:m.side;else D.side=m.shadowSide!==null?m.shadowSide:p[m.side];if(D.alphaMap=m.alphaMap,D.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,D.map=m.map,D.clipShadows=m.clipShadows,D.clippingPlanes=m.clippingPlanes,D.clipIntersection=m.clipIntersection,D.displacementMap=m.displacementMap,D.displacementScale=m.displacementScale,D.displacementBias=m.displacementBias,D.wireframeLinewidth=m.wireframeLinewidth,D.linewidth=m.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let G=e.properties.get(D);G.light=S}return D}function M(C,m,S,A,D,L){if(C.visible===!1)return;if(C.layers.test(D)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&L===tr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let B=t.update(C),Y=C.material;if(Array.isArray(Y)){let ne=B.groups;for(let H=0,oe=ne.length;H<oe;H++){let te=ne[H],re=Y[te.materialIndex];if(re&&re.visible){let Pe=E(C,re,A,L);C.onBeforeShadow(e,C,m,S,B,Pe,te),e.renderBufferDirect(S,null,B,Pe,C,te),C.onAfterShadow(e,C,m,S,B,Pe,te)}}}else if(Y.visible){let ne=E(C,Y,A,L);C.onBeforeShadow(e,C,m,S,B,ne,null),e.renderBufferDirect(S,null,B,ne,C,null),C.onAfterShadow(e,C,m,S,B,ne,null)}}}let O=C.children;for(let B=0,Y=O.length;B<Y;B++)M(O[B],m,S,A,D,L)}function P(C){C.target.removeEventListener("dispose",P);for(let S in c){let A=c[S],D=C.target.uuid;if(D in A)A[D].dispose(),delete A[D]}}}function db(e,t){function n(){let I=!1,ee=new _t,ie=null,ce=new _t(0,0,0,0);return{setMask:function(xe){if(ie!==xe&&!I)e.colorMask(xe,xe,xe,xe),ie=xe},setLocked:function(xe){I=xe},setClear:function(xe,ve,Ae,fe,Xe){if(Xe===!0)xe*=fe,ve*=fe,Ae*=fe;if(ee.set(xe,ve,Ae,fe),ce.equals(ee)===!1)e.clearColor(xe,ve,Ae,fe),ce.copy(ee)},reset:function(){I=!1,ie=null,ce.set(-1,0,0,0)}}}function i(){let I=!1,ee=!1,ie=null,ce=null,xe=null;return{setReversed:function(ve){if(ee!==ve){let Ae=t.get("EXT_clip_control");if(ve)Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT);else Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT);ee=ve;let fe=xe;xe=null,this.setClear(fe)}},getReversed:function(){return ee},setTest:function(ve){if(ve)Le(e.DEPTH_TEST);else pt(e.DEPTH_TEST)},setMask:function(ve){if(ie!==ve&&!I)e.depthMask(ve),ie=ve},setFunc:function(ve){if(ee)ve=nd[ve];if(ce!==ve){switch(ve){case Ru:e.depthFunc(e.NEVER);break;case Cu:e.depthFunc(e.ALWAYS);break;case Pu:e.depthFunc(e.LESS);break;case pl:e.depthFunc(e.LEQUAL);break;case Iu:e.depthFunc(e.EQUAL);break;case Lu:e.depthFunc(e.GEQUAL);break;case Du:e.depthFunc(e.GREATER);break;case Nu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=ve}},setLocked:function(ve){I=ve},setClear:function(ve){if(xe!==ve){if(xe=ve,ee)ve=1-ve;e.clearDepth(ve)}},reset:function(){I=!1,ie=null,ce=null,xe=null,ee=!1}}}function s(){let I=!1,ee=null,ie=null,ce=null,xe=null,ve=null,Ae=null,fe=null,Xe=null;return{setTest:function(Ce){if(!I)if(Ce)Le(e.STENCIL_TEST);else pt(e.STENCIL_TEST)},setMask:function(Ce){if(ee!==Ce&&!I)e.stencilMask(Ce),ee=Ce},setFunc:function(Ce,ge,Ye){if(ie!==Ce||ce!==ge||xe!==Ye)e.stencilFunc(Ce,ge,Ye),ie=Ce,ce=ge,xe=Ye},setOp:function(Ce,ge,Ye){if(ve!==Ce||Ae!==ge||fe!==Ye)e.stencilOp(Ce,ge,Ye),ve=Ce,Ae=ge,fe=Ye},setLocked:function(Ce){I=Ce},setClear:function(Ce){if(Xe!==Ce)e.clearStencil(Ce),Xe=Ce},reset:function(){I=!1,ee=null,ie=null,ce=null,xe=null,ve=null,Ae=null,fe=null,Xe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,f={},p={},g={},_=new WeakMap,b=[],R=null,h=!1,u=null,y=null,E=null,M=null,P=null,C=null,m=null,S=new Ze(0,0,0),A=0,D=!1,L=null,G=null,O=null,B=null,Y=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,oe=0,te=e.getParameter(e.VERSION);if(te.indexOf("WebGL")!==-1)oe=parseFloat(/^WebGL (\d)/.exec(te)[1]),H=oe>=1;else if(te.indexOf("OpenGL ES")!==-1)oe=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),H=oe>=2;let re=null,Pe={},Re=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),he=new _t().fromArray(Re),Te=new _t().fromArray(ae);function ze(I,ee,ie,ce){let xe=new Uint8Array(4),ve=e.createTexture();e.bindTexture(I,ve),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<ie;Ae++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(ee,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,xe);else e.texImage2D(ee+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return ve}let Ge={};Ge[e.TEXTURE_2D]=ze(e.TEXTURE_2D,e.TEXTURE_2D,1),Ge[e.TEXTURE_CUBE_MAP]=ze(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[e.TEXTURE_2D_ARRAY]=ze(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ge[e.TEXTURE_3D]=ze(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Le(e.DEPTH_TEST),a.setFunc(pl),Rt(!1),Bt(ul),Le(e.CULL_FACE),Vt(ss);function Le(I){if(f[I]!==!0)e.enable(I),f[I]=!0}function pt(I){if(f[I]!==!1)e.disable(I),f[I]=!1}function tt(I,ee){if(I===e.FRAMEBUFFER){if(g[e.DRAW_FRAMEBUFFER]===ee&&g[e.READ_FRAMEBUFFER]===ee)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ee),g[e.DRAW_FRAMEBUFFER]=ee,g[e.READ_FRAMEBUFFER]=ee,!0}if(g[I]===ee)return!1;return e.bindFramebuffer(I,ee),g[I]=ee,!0}function Ke(I){if(I===e.FRAMEBUFFER)I=e.DRAW_FRAMEBUFFER;return g[I]||null}function gt(I,ee){let ie=b,ce=!1;if(I){if(ie=_.get(ee),ie===void 0)ie=[],_.set(ee,ie);let xe=I.textures;if(ie.length!==xe.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,Ae=xe.length;ve<Ae;ve++)ie[ve]=e.COLOR_ATTACHMENT0+ve;ie.length=xe.length,ce=!0}}else if(ie[0]!==e.BACK)ie[0]=e.BACK,ce=!0;if(ce)e.drawBuffers(ie)}function ct(I){if(R!==I)return e.useProgram(I),R=I,!0;return!1}let At={[ir]:e.FUNC_ADD,[cu]:e.FUNC_SUBTRACT,[hu]:e.FUNC_REVERSE_SUBTRACT};At[uu]=e.MIN,At[du]=e.MAX;let It={[fu]:e.ZERO,[pu]:e.ONE,[mu]:e.SRC_COLOR,[_u]:e.SRC_ALPHA,[Mu]:e.SRC_ALPHA_SATURATE,[yu]:e.DST_COLOR,[xu]:e.DST_ALPHA,[gu]:e.ONE_MINUS_SRC_COLOR,[bu]:e.ONE_MINUS_SRC_ALPHA,[Su]:e.ONE_MINUS_DST_COLOR,[vu]:e.ONE_MINUS_DST_ALPHA,[wu]:e.CONSTANT_COLOR,[Eu]:e.ONE_MINUS_CONSTANT_COLOR,[Tu]:e.CONSTANT_ALPHA,[Au]:e.ONE_MINUS_CONSTANT_ALPHA};function Vt(I,ee,ie,ce,xe,ve,Ae,fe,Xe,Ce){if(I===ss){if(h===!0)pt(e.BLEND),h=!1;return}if(h===!1)Le(e.BLEND),h=!0;if(I!==lu){if(I!==u||Ce!==D){if(y!==ir||P!==ir)e.blendEquation(e.FUNC_ADD),y=ir,P=ir;if(Ce)switch(I){case Lr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Dr:e.blendFunc(e.ONE,e.ONE);break;case dl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case fl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:qe("WebGLState: Invalid blending: ",I);break}else switch(I){case Lr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case dl:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",I);break}E=null,M=null,C=null,m=null,S.set(0,0,0),A=0,u=I,D=Ce}return}if(xe=xe||ee,ve=ve||ie,Ae=Ae||ce,ee!==y||xe!==P)e.blendEquationSeparate(At[ee],At[xe]),y=ee,P=xe;if(ie!==E||ce!==M||ve!==C||Ae!==m)e.blendFuncSeparate(It[ie],It[ce],It[ve],It[Ae]),E=ie,M=ce,C=ve,m=Ae;if(fe.equals(S)===!1||Xe!==A)e.blendColor(fe.r,fe.g,fe.b,Xe),S.copy(fe),A=Xe;u=I,D=!1}function vn(I,ee){I.side===Nn?pt(e.CULL_FACE):Le(e.CULL_FACE);let ie=I.side===ln;if(ee)ie=!ie;Rt(ie),I.blending===Lr&&I.transparent===!1?Vt(ss):Vt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ce=I.stencilWrite;if(o.setTest(ce),ce)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);Yt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Le(e.SAMPLE_ALPHA_TO_COVERAGE):pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(I){if(L!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);L=I}}function Bt(I){if(I!==ru){if(Le(e.CULL_FACE),I!==G)if(I===ul)e.cullFace(e.BACK);else if(I===au)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else pt(e.CULL_FACE);G=I}function nn(I){if(I!==O){if(H)e.lineWidth(I);O=I}}function Yt(I,ee,ie){if(I){if(Le(e.POLYGON_OFFSET_FILL),B!==ee||Y!==ie){if(B=ee,Y=ie,a.getReversed())ee=-ee,ie=-ie;e.polygonOffset(ee,ie)}}else pt(e.POLYGON_OFFSET_FILL)}function yn(I){if(I)Le(e.SCISSOR_TEST);else pt(e.SCISSOR_TEST)}function U(I){if(I===void 0)I=e.TEXTURE0+ne-1;if(re!==I)e.activeTexture(I),re=I}function mt(I,ee,ie){if(ie===void 0)if(re===null)ie=e.TEXTURE0+ne-1;else ie=re;let ce=Pe[ie];if(ce===void 0)ce={type:void 0,texture:void 0},Pe[ie]=ce;if(ce.type!==I||ce.texture!==ee){if(re!==ie)e.activeTexture(ie),re=ie;e.bindTexture(I,ee||Ge[I]),ce.type=I,ce.texture=ee}}function rt(){let I=Pe[re];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function ht(){try{e.compressedTexImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function Mt(){try{e.texSubImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function We(){try{e.texSubImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function Ve(){try{e.compressedTexSubImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function T(){try{e.texStorage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function x(){try{e.texStorage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function W(){try{e.texImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function le(){try{e.texImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function se(I){if(p[I]!==void 0)return p[I];else return e.getParameter(I)}function de(I,ee){if(p[I]!==ee)e.pixelStorei(I,ee),p[I]=ee}function pe(I){if(he.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),he.copy(I)}function J(I){if(Te.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),Te.copy(I)}function Q(I,ee){let ie=c.get(ee);if(ie===void 0)ie=new WeakMap,c.set(ee,ie);let ce=ie.get(I);if(ce===void 0)ce=e.getUniformBlockIndex(ee,I.name),e.uniformBlockBinding(ee,ce,ce),ie.set(I,ce)}function j(I,ee,ie){let xe=c.get(ee).get(I);if(l[xe]!==ie)e.bindBufferBase(e.UNIFORM_BUFFER,xe,ie),l[xe]=ie}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},re=null,Pe={},g={},l={},_=new WeakMap,b=[],R=null,h=!1,u=null,y=null,E=null,M=null,P=null,C=null,m=null,S=new Ze(0,0,0),A=0,D=!1,L=null,G=null,O=null,B=null,Y=null,he.set(0,0,e.canvas.width,e.canvas.height),Te.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Le,disable:pt,bindFramebuffer:tt,getBoundFramebuffer:Ke,drawBuffers:gt,useProgram:ct,setBlending:Vt,setMaterial:vn,setFlipSided:Rt,setCullFace:Bt,setLineWidth:nn,setPolygonOffset:Yt,setScissorTest:yn,activeTexture:U,bindTexture:mt,unbindTexture:rt,compressedTexImage2D:ht,compressedTexImage3D:me,texImage2D:W,texImage3D:le,pixelStorei:de,getParameter:se,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:T,texStorage3D:x,texSubImage2D:Mt,texSubImage3D:We,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Lt,scissor:pe,viewport:J,reset:Ne}}function fb(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,f=new WeakMap,p=new Set,g,_=new WeakMap,b=new Set,R=new FinalizationRegistry((T)=>b.delete(T)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function u(T,x){return h?new OffscreenCanvas(T,x):Qs("canvas")}function y(T,x,W){let le=1,se=Lt(T);if(se.width>W||se.height>W)le=W/Math.max(se.width,se.height);if(le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let de=Math.floor(le*se.width),pe=Math.floor(le*se.height);if(g===void 0)g=u(de,pe);let J=x?u(de,pe):g;return J.width=de,J.height=pe,J.getContext("2d").drawImage(T,0,0,de,pe),He("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+de+"x"+pe+")."),J}else{if("data"in T)He("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+").");return T}return T}function E(T){if(T.type===ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function M(T){e.generateMipmap(T)}function P(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function C(T,x,W,le,se,de=!1){if(T!==null){if(e[T]!==void 0)return e[T];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pe;if(le){if(pe=t.get("EXT_texture_norm16"),!pe)He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J=x;if(x===e.RED){if(W===e.FLOAT)J=e.R32F;if(W===e.HALF_FLOAT)J=e.R16F;if(W===e.UNSIGNED_BYTE)J=e.R8;if(W===e.UNSIGNED_SHORT&&pe)J=pe.R16_EXT;if(W===e.SHORT&&pe)J=pe.R16_SNORM_EXT}if(x===e.RED_INTEGER){if(W===e.UNSIGNED_BYTE)J=e.R8UI;if(W===e.UNSIGNED_SHORT)J=e.R16UI;if(W===e.UNSIGNED_INT)J=e.R32UI;if(W===e.BYTE)J=e.R8I;if(W===e.SHORT)J=e.R16I;if(W===e.INT)J=e.R32I}if(x===e.RG){if(W===e.FLOAT)J=e.RG32F;if(W===e.HALF_FLOAT)J=e.RG16F;if(W===e.UNSIGNED_BYTE)J=e.RG8;if(W===e.UNSIGNED_SHORT&&pe)J=pe.RG16_EXT;if(W===e.SHORT&&pe)J=pe.RG16_SNORM_EXT}if(x===e.RG_INTEGER){if(W===e.UNSIGNED_BYTE)J=e.RG8UI;if(W===e.UNSIGNED_SHORT)J=e.RG16UI;if(W===e.UNSIGNED_INT)J=e.RG32UI;if(W===e.BYTE)J=e.RG8I;if(W===e.SHORT)J=e.RG16I;if(W===e.INT)J=e.RG32I}if(x===e.RGB_INTEGER){if(W===e.UNSIGNED_BYTE)J=e.RGB8UI;if(W===e.UNSIGNED_SHORT)J=e.RGB16UI;if(W===e.UNSIGNED_INT)J=e.RGB32UI;if(W===e.BYTE)J=e.RGB8I;if(W===e.SHORT)J=e.RGB16I;if(W===e.INT)J=e.RGB32I}if(x===e.RGBA_INTEGER){if(W===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(W===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(W===e.UNSIGNED_INT)J=e.RGBA32UI;if(W===e.BYTE)J=e.RGBA8I;if(W===e.SHORT)J=e.RGBA16I;if(W===e.INT)J=e.RGBA32I}if(x===e.RGB){if(W===e.UNSIGNED_SHORT&&pe)J=pe.RGB16_EXT;if(W===e.SHORT&&pe)J=pe.RGB16_SNORM_EXT;if(W===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(W===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(x===e.RGBA){let Q=de?ac:at.getTransfer(se);if(W===e.FLOAT)J=e.RGBA32F;if(W===e.HALF_FLOAT)J=e.RGBA16F;if(W===e.UNSIGNED_BYTE)J=Q===Et?e.SRGB8_ALPHA8:e.RGBA8;if(W===e.UNSIGNED_SHORT&&pe)J=pe.RGBA16_EXT;if(W===e.SHORT&&pe)J=pe.RGBA16_SNORM_EXT;if(W===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(W===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function m(T,x){let W;if(T){if(x===null||x===ki||x===as)W=e.DEPTH24_STENCIL8;else if(x===ii)W=e.DEPTH32F_STENCIL8;else if(x===kr)W=e.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===ki||x===as)W=e.DEPTH_COMPONENT24;else if(x===ii)W=e.DEPTH_COMPONENT32F;else if(x===kr)W=e.DEPTH_COMPONENT16;return W}function S(T,x){if(E(T)===!0||T.isFramebufferTexture&&T.minFilter!==dn&&T.minFilter!==_n)return Math.log2(Math.max(x.width,x.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return x.mipmaps.length;else return 1}function A(T){let x=new WeakRef(T);i.get(T).__ref=x,b.add(x),R.register(T,x,x)}function D(T){let x=i.get(T).__ref;if(x===void 0)return;b.delete(x),R.unregister(x)}function L(T){O(T.target)}function G(T){B(T.target)}function O(T){if(T.removeEventListener("dispose",L),D(T),ne(T),T.isVideoTexture)f.delete(T);if(T.isHTMLTexture)p.delete(T)}function B(T){T.removeEventListener("dispose",G),D(T),oe(T)}function Y(){for(let T of b){let x=T.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)B(x);else O(x)}b.clear(),p.clear()}function ne(T){let x=i.get(T);if(x.__webglInit===void 0)return;let W=T.source,le=_.get(W);if(le){let se=le[x.__cacheKey];if(se.usedTimes--,se.usedTimes===0)H(T);if(Object.keys(le).length===0)_.delete(W)}i.remove(T)}function H(T){let x=i.get(T);e.deleteTexture(x.__webglTexture);let W=T.source,le=_.get(W);delete le[x.__cacheKey],a.memory.textures--}function oe(T){let x=i.get(T);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let W=T.depthTexture;if(W&&W.renderTarget===T)O(W);if(T.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(x.__webglFramebuffer[se]))for(let de=0;de<x.__webglFramebuffer[se].length;de++)e.deleteFramebuffer(x.__webglFramebuffer[se][de]);else e.deleteFramebuffer(x.__webglFramebuffer[se]);if(x.__webglDepthbuffer)e.deleteRenderbuffer(x.__webglDepthbuffer[se])}else{if(Array.isArray(x.__webglFramebuffer))for(let se=0;se<x.__webglFramebuffer.length;se++)e.deleteFramebuffer(x.__webglFramebuffer[se]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)e.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)e.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let se=0;se<x.__webglColorRenderbuffer.length;se++)if(x.__webglColorRenderbuffer[se])e.deleteRenderbuffer(x.__webglColorRenderbuffer[se])}if(x.__webglDepthRenderbuffer)e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let le=T.textures;for(let se=0,de=le.length;se<de;se++){let pe=i.get(le[se]);if(pe.__webglTexture)e.deleteTexture(pe.__webglTexture),a.memory.textures--;i.remove(le[se])}i.remove(T)}let te=0;function re(){te=0}function Pe(){return te}function Re(T){te=T}function ae(){let T=te;if(T>=s.maxTextures)He("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return te+=1,T}function he(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Te(T,x){let W=i.get(T);if(T.isVideoTexture)We(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){let le=T.image;if(le===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(W,T,x);return}}else if(T.isExternalTexture)W.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+x)}function ze(T,x){let W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){Vt(W,T,x);return}else if(T.isExternalTexture)W.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+x)}function Ge(T,x){let W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){Vt(W,T,x);return}n.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+x)}function Le(T,x){let W=i.get(T);if(T.version>0&&W.__version!==T.version){vn(W,T,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+x)}let pt={[Or]:e.REPEAT,[Oi]:e.CLAMP_TO_EDGE,[ku]:e.MIRRORED_REPEAT},tt={[dn]:e.NEAREST,[Wa]:e.NEAREST_MIPMAP_NEAREST,[yl]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[Bu]:e.LINEAR_MIPMAP_NEAREST,[sr]:e.LINEAR_MIPMAP_LINEAR},Ke={[Ku]:e.NEVER,[cc]:e.ALWAYS,[Yu]:e.LESS,[oc]:e.LEQUAL,[Ju]:e.EQUAL,[lc]:e.GEQUAL,[Zu]:e.GREATER,[$u]:e.NOTEQUAL};function gt(T,x){let{magFilter:W,minFilter:le}=x;if(x.type===ii&&x.format!==os&&x.format!==wi&&t.has("OES_texture_float_linear")===!1){if(W!==dn||le!==dn&&le!==Wa)In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=dn,le=le!==dn&&le!==_n&&x.mipmaps.length>0?Wa:dn}if(e.texParameteri(T,e.TEXTURE_WRAP_S,pt[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,pt[x.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,pt[x.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,tt[W]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,tt[le]),x.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Ke[x.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===dn)return;if(x.minFilter!==yl&&x.minFilter!==sr)return;if(x.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let se=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ct(T,x){let W=!1;if(T.__webglInit===void 0)T.__webglInit=!0,x.addEventListener("dispose",L),A(x);let le=x.source,se=_.get(le);if(se===void 0)se={},_.set(le,se);let de=he(x);if(de!==T.__cacheKey){if(se[de]===void 0)se[de]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,W=!0;se[de].usedTimes++;let pe=se[T.__cacheKey];if(pe!==void 0){if(se[T.__cacheKey].usedTimes--,pe.usedTimes===0)H(x)}T.__cacheKey=de,T.__webglTexture=se[de].texture}return W}function At(T,x,W){return Math.floor(Math.floor(T/W)/x)}function It(T,x,W,le){let de=T.updateRanges;if(de.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,W,le,x.data);else{de.sort((Ne,I)=>Ne.start-I.start);let pe=0;for(let Ne=1;Ne<de.length;Ne++){let I=de[pe],ee=de[Ne],ie=I.start+I.count,ce=At(ee.start,x.width,4),xe=At(I.start,x.width,4);if(ee.start<=ie+1&&ce===xe&&At(ee.start+ee.count-1,x.width,4)===ce)I.count=Math.max(I.count,ee.start+ee.count-I.start);else++pe,de[pe]=ee}de.length=pe+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),j=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let Ne=0,I=de.length;Ne<I;Ne++){let ee=de[Ne],ie=Math.floor(ee.start/4),ce=Math.ceil(ee.count/4),xe=ie%x.width,ve=Math.floor(ie/x.width),Ae=ce,fe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,ve),n.texSubImage2D(e.TEXTURE_2D,0,xe,ve,Ae,1,W,le,x.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,j)}}function Vt(T,x,W){let le=e.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)le=e.TEXTURE_2D_ARRAY;if(x.isData3DTexture)le=e.TEXTURE_3D;let se=ct(T,x),de=x.source;n.bindTexture(le,T.__webglTexture,e.TEXTURE0+W);let pe=i.get(de);if(de.version!==pe.__version||se===!0){if(n.activeTexture(e.TEXTURE0+W),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let fe=at.getPrimaries(at.workingColorSpace),Xe=x.colorSpace===Kn?null:at.getPrimaries(x.colorSpace),Ce=x.colorSpace===Kn||fe===Xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=y(x.image,!1,s.maxTextureSize);Q=Ve(x,Q);let j=r.convert(x.format,x.colorSpace),Ne=r.convert(x.type),I=C(x.internalFormat,j,Ne,x.normalized,x.colorSpace,x.isVideoTexture);gt(le,x);let ee,ie=x.mipmaps,ce=x.isVideoTexture!==!0,xe=pe.__version===void 0||se===!0,ve=de.dataReady,Ae=S(x,Q);if(x.isDepthTexture){if(I=m(x.format===wi,x.type),xe)if(ce)n.texStorage2D(e.TEXTURE_2D,1,I,Q.width,Q.height);else n.texImage2D(e.TEXTURE_2D,0,I,Q.width,Q.height,0,j,Ne,null)}else if(x.isDataTexture)if(ie.length>0){if(ce&&xe)n.texStorage2D(e.TEXTURE_2D,Ae,I,ie[0].width,ie[0].height);for(let fe=0,Xe=ie.length;fe<Xe;fe++)if(ee=ie[fe],ce){if(ve)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,ee.width,ee.height,j,Ne,ee.data)}else n.texImage2D(e.TEXTURE_2D,fe,I,ee.width,ee.height,0,j,Ne,ee.data);x.generateMipmaps=!1}else if(ce){if(xe)n.texStorage2D(e.TEXTURE_2D,Ae,I,Q.width,Q.height);if(ve)It(x,Q,j,Ne)}else n.texImage2D(e.TEXTURE_2D,0,I,Q.width,Q.height,0,j,Ne,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(ce&&xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,I,ie[0].width,ie[0].height,Q.depth);for(let fe=0,Xe=ie.length;fe<Xe;fe++)if(ee=ie[fe],x.format!==Mi)if(j!==null)if(ce){if(ve)if(x.layerUpdates.size>0){let Ce=Oc(ee.width,ee.height,x.format,x.type);for(let ge of x.layerUpdates){let Ye=ee.data.subarray(ge*Ce/ee.data.BYTES_PER_ELEMENT,(ge+1)*Ce/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,ge,ee.width,ee.height,1,j,Ye)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,Q.depth,j,ee.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,fe,I,ee.width,ee.height,Q.depth,0,ee.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ce){if(ve)n.texSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,Q.depth,j,Ne,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,fe,I,ee.width,ee.height,Q.depth,0,j,Ne,ee.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(ce&&xe)n.texStorage2D(e.TEXTURE_2D,Ae,I,ie[0].width,ie[0].height);for(let fe=0,Xe=ie.length;fe<Xe;fe++)if(ee=ie[fe],x.format!==Mi)if(j!==null)if(ce){if(ve)n.compressedTexSubImage2D(e.TEXTURE_2D,fe,0,0,ee.width,ee.height,j,ee.data)}else n.compressedTexImage2D(e.TEXTURE_2D,fe,I,ee.width,ee.height,0,ee.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ce){if(ve)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,ee.width,ee.height,j,Ne,ee.data)}else n.texImage2D(e.TEXTURE_2D,fe,I,ee.width,ee.height,0,j,Ne,ee.data)}else if(x.isDataArrayTexture)if(ce){if(xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,I,Q.width,Q.height,Q.depth);if(ve)if(x.layerUpdates.size>0){let fe=Oc(Q.width,Q.height,x.format,x.type);for(let Xe of x.layerUpdates){let Ce=Q.data.subarray(Xe*fe/Q.data.BYTES_PER_ELEMENT,(Xe+1)*fe/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Xe,Q.width,Q.height,1,j,Ne,Ce)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,j,Ne,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,j,Ne,Q.data);else if(x.isData3DTexture)if(ce){if(xe)n.texStorage3D(e.TEXTURE_3D,Ae,I,Q.width,Q.height,Q.depth);if(ve)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,j,Ne,Q.data)}else n.texImage3D(e.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,j,Ne,Q.data);else if(x.isFramebufferTexture){if(xe)if(ce)n.texStorage2D(e.TEXTURE_2D,Ae,I,Q.width,Q.height);else{let fe=Q.width,Xe=Q.height;for(let Ce=0;Ce<Ae;Ce++)n.texImage2D(e.TEXTURE_2D,Ce,I,fe,Xe,0,j,Ne,null),fe>>=1,Xe>>=1}}else if(x.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let fe=e.canvas;if(fe.getAttribute("content")!=="drawable")fe.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==fe){fe.appendChild(Q),p.add(x),fe.onpaint=(Ye)=>{let dt=Ye.changedElements;for(let sn of p)if(dt.includes(sn.image))sn.needsUpdate=!0},fe.requestPaint();return}let Xe;try{Xe=fe.getElementImageDefaultSize(Q)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;fe.requestPaint();return}let Ce=Math.ceil(Xe.width),ge=Math.ceil(Xe.height);if(Ce===0||ge===0)return;if(xe||T.__width!==Ce||T.__height!==ge)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ce,ge,0,e.RGBA,e.UNSIGNED_BYTE,null),T.__width=Ce,T.__height=ge;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Q,{width:Ce,height:ge}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&xe){let fe=Lt(ie[0]);n.texStorage2D(e.TEXTURE_2D,Ae,I,fe.width,fe.height)}for(let fe=0,Xe=ie.length;fe<Xe;fe++)if(ee=ie[fe],ce){if(ve)n.texSubImage2D(e.TEXTURE_2D,fe,0,0,j,Ne,ee)}else n.texImage2D(e.TEXTURE_2D,fe,I,j,Ne,ee);x.generateMipmaps=!1}else if(ce){if(xe){let fe=Lt(Q);n.texStorage2D(e.TEXTURE_2D,Ae,I,fe.width,fe.height)}if(ve)n.texSubImage2D(e.TEXTURE_2D,0,0,0,j,Ne,Q)}else n.texImage2D(e.TEXTURE_2D,0,I,j,Ne,Q);if(E(x)&&x.mipmapsAutoUpdate===!0)M(le);if(pe.__version=de.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function vn(T,x,W){if(x.image.length!==6)return;let le=ct(T,x),se=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+W);let de=i.get(se);if(se.version!==de.__version||le===!0){n.activeTexture(e.TEXTURE0+W);let pe=at.getPrimaries(at.workingColorSpace),J=x.colorSpace===Kn?null:at.getPrimaries(x.colorSpace),Q=x.colorSpace===Kn||pe===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let j=x.isCompressedTexture||x.image[0].isCompressedTexture,Ne=x.image[0]&&x.image[0].isDataTexture,I=[];for(let ge=0;ge<6;ge++){if(!j&&!Ne)I[ge]=y(x.image[ge],!0,s.maxCubemapSize);else I[ge]=Ne?x.image[ge].image:x.image[ge];I[ge]=Ve(x,I[ge])}let ee=I[0],ie=r.convert(x.format,x.colorSpace),ce=r.convert(x.type),xe=C(x.internalFormat,ie,ce,x.normalized,x.colorSpace),ve=x.isVideoTexture!==!0,Ae=de.__version===void 0||le===!0,fe=se.dataReady,Xe=S(x,ee);gt(e.TEXTURE_CUBE_MAP,x);let Ce;if(x.isDepthTexture){if(xe=m(x.format===wi,x.type),Ae)if(ve)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,ee.width,ee.height);else for(let ge=0;ge<6;ge++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,xe,ee.width,ee.height,0,ie,ce,null)}else if(j){if(ve&&Ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,Xe,xe,ee.width,ee.height);for(let ge=0;ge<6;ge++){Ce=I[ge].mipmaps;for(let Ye=0;Ye<Ce.length;Ye++){let dt=Ce[Ye];if(x.format!==Mi)if(ie!==null)if(ve){if(fe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,0,0,dt.width,dt.height,ie,dt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,xe,dt.width,dt.height,0,dt.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(ve){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,0,0,dt.width,dt.height,ie,ce,dt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,xe,dt.width,dt.height,0,ie,ce,dt.data)}}}else{if(Ce=x.mipmaps,ve&&Ae){if(Ce.length>0)Xe++;let ge=Lt(I[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Xe,xe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ne){if(ve){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,I[ge].width,I[ge].height,ie,ce,I[ge].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,xe,I[ge].width,I[ge].height,0,ie,ce,I[ge].data);for(let Ye=0;Ye<Ce.length;Ye++){let sn=Ce[Ye].image[ge].image;if(ve){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,0,0,sn.width,sn.height,ie,ce,sn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,xe,sn.width,sn.height,0,ie,ce,sn.data)}}else{if(ve){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ie,ce,I[ge])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,xe,ie,ce,I[ge]);for(let Ye=0;Ye<Ce.length;Ye++){let dt=Ce[Ye];if(ve){if(fe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,0,0,ie,ce,dt.image[ge])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,xe,ie,ce,dt.image[ge])}}}if(E(x)&&x.mipmapsAutoUpdate===!0)M(e.TEXTURE_CUBE_MAP);if(de.__version=se.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function Rt(T,x,W,le,se,de){let pe=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=C(W.internalFormat,pe,J,W.normalized,W.colorSpace),j=i.get(x),Ne=i.get(W);if(Ne.__renderTarget=x,!j.__hasExternalTextures){let I=Math.max(1,x.width>>de),ee=Math.max(1,x.height>>de);if(se===e.TEXTURE_3D||se===e.TEXTURE_2D_ARRAY)n.texImage3D(se,de,Q,I,ee,x.depth,0,pe,J,null);else n.texImage2D(se,de,Q,I,ee,0,pe,J,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),Mt(x))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,se,Ne.__webglTexture,0,me(x));else if(se===e.TEXTURE_2D||se>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,le,se,Ne.__webglTexture,de);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(T,x,W){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){let le=x.depthTexture,se=le&&le.isDepthTexture?le.type:null,de=m(x.stencilBuffer,se),pe=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Mt(x))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(x),de,x.width,x.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(x),de,x.width,x.height);else e.renderbufferStorage(e.RENDERBUFFER,de,x.width,x.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,T)}else{let le=x.textures;for(let se=0;se<le.length;se++){let de=le[se],pe=r.convert(de.format,de.colorSpace),J=r.convert(de.type),Q=C(de.internalFormat,pe,J,de.normalized,de.colorSpace);if(Mt(x))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(x),Q,x.width,x.height);else if(W)e.renderbufferStorageMultisample(e.RENDERBUFFER,me(x),Q,x.width,x.height);else e.renderbufferStorage(e.RENDERBUFFER,Q,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function nn(T,x,W){let le=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(x.depthTexture);se.__renderTarget=x;let de=le?x.depthTexture.image[0]:x.depthTexture.image;if(!se.__webglTexture||de.width!==x.width||de.height!==x.height)de.width=x.width,de.height=x.height,x.depthTexture.needsUpdate=!0;if(le)Le(x.depthTexture,0);else Te(x.depthTexture,0);let pe=se.__webglTexture,J=me(x),Q=le?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,j=x.depthTexture.format===wi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===os)if(Mt(x))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Q,pe,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,j,Q,pe,0);else if(x.depthTexture.format===wi)if(Mt(x))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Q,pe,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,j,Q,pe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(T){let x=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(le){let se=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),x.__depthDisposeCallback=se}x.__boundDepthTexture=le}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)nn(x.__webglFramebuffer[le],T,le);else if(T.texture.mipmaps.length>0)nn(x.__webglFramebuffer[0],T,0);else nn(x.__webglFramebuffer,T,0);else if(W){x.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[le]),x.__webglDepthbuffer[le]===void 0)x.__webglDepthbuffer[le]=e.createRenderbuffer(),Bt(x.__webglDepthbuffer[le],T,!1);else{let se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer[le];e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,de)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),Bt(x.__webglDepthbuffer,T,!1);else{let se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,de)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function yn(T,x,W){let le=i.get(T);if(x!==void 0)Rt(le.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(W!==void 0)Yt(T)}function U(T){let x=T.texture,W=i.get(T),le=i.get(x);T.addEventListener("dispose",G),A(T);let se=T.textures,de=T.isWebGLCubeRenderTarget===!0,pe=se.length>1;if(!pe){if(le.__webglTexture===void 0)le.__webglTexture=e.createTexture();le.__version=x.version,a.memory.textures++}if(de){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<x.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=e.createFramebuffer()}else W.__webglFramebuffer[J]=e.createFramebuffer()}else{if(x.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)W.__webglFramebuffer[J]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(pe)for(let J=0,Q=se.length;J<Q;J++){let j=i.get(se[J]);if(j.__webglTexture===void 0)j.__webglTexture=e.createTexture(),a.memory.textures++}if(T.samples>0&&Mt(T)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<se.length;J++){let Q=se[J];W.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let j=r.convert(Q.format,Q.colorSpace),Ne=r.convert(Q.type),I=C(Q.internalFormat,j,Ne,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),ee=me(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,I,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,W.__webglColorRenderbuffer[J])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)W.__webglDepthRenderbuffer=e.createRenderbuffer(),Bt(W.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(de){n.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),gt(e.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Rt(W.__webglFramebuffer[J][Q],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Rt(W.__webglFramebuffer[J],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);if(E(x))M(e.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}else if(pe){for(let J=0,Q=se.length;J<Q;J++){let j=se[J],Ne=i.get(j),I=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)I=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(I,Ne.__webglTexture),gt(I,j),Rt(W.__webglFramebuffer,T,j,e.COLOR_ATTACHMENT0+J,I,0),E(j))M(I)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)J=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(J,le.__webglTexture),gt(J,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Rt(W.__webglFramebuffer[Q],T,x,e.COLOR_ATTACHMENT0,J,Q);else Rt(W.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,J,0);if(E(x))M(J);else if(x.mipmaps.length>0)e.texParameteri(J,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)Yt(T)}function mt(T){let x=T.textures;for(let W=0,le=x.length;W<le;W++){let se=x[W];if(E(se)&&se.mipmapsAutoUpdate===!0){let de=P(T),pe=i.get(se).__webglTexture;n.bindTexture(de,pe),M(de),n.unbindTexture()}}}let rt=[];function ht(T){if(T.samples>0){if(Mt(T)===!1){let{textures:x,width:W,height:le}=T,se=e.COLOR_BUFFER_BIT,de=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(T),J=x.length>1;if(J)for(let j=0;j<x.length;j++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let j=0;j<x.length;j++){if(T.resolveDepthBuffer){if(T.depthBuffer)se|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)se|=e.STENCIL_BUFFER_BIT}if(J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[j]);let Ne=i.get(x[j]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ne,0)}if(e.blitFramebuffer(0,0,W,le,0,0,W,le,se,e.NEAREST),l===!0){if(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+j),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)rt.push(de);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let j=0;j<x.length;j++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,pe.__webglColorRenderbuffer[j]);let Ne=i.get(x[j]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.TEXTURE_2D,Ne,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function me(T){return Math.min(s.maxSamples,T.samples)}function Mt(T){let x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function We(T){let x=a.render.frame;if(f.get(T)!==x)f.set(T,x),T.update()}function Ve(T,x){let{colorSpace:W,format:le,type:se}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return x;if(W!==rc&&W!==Kn)if(at.getTransfer(W)===Et){if(le!==Mi||se!==jn)He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else qe("WebGLTextures: Unsupported texture color space:",W);return x}function Lt(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=ae,this.resetTextureUnits=re,this.getTextureUnits=Pe,this.setTextureUnits=Re,this.setTexture2D=Te,this.setTexture2DArray=ze,this.setTexture3D=Ge,this.setTextureCube=Le,this.rebindTextures=yn,this.setupRenderTarget=U,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Mt,this.dispose=Y}function pb(e,t){function n(i,s=Kn){let r,a=at.getTransfer(s);if(i===jn)return e.UNSIGNED_BYTE;if(i===Ml)return e.UNSIGNED_SHORT_4_4_4_4;if(i===wl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return e.BYTE;if(i===Gu)return e.SHORT;if(i===kr)return e.UNSIGNED_SHORT;if(i===Sl)return e.INT;if(i===ki)return e.UNSIGNED_INT;if(i===ii)return e.FLOAT;if(i===si)return e.HALF_FLOAT;if(i===Vu)return e.ALPHA;if(i===qu)return e.RGB;if(i===Mi)return e.RGBA;if(i===os)return e.DEPTH_COMPONENT;if(i===wi)return e.DEPTH_STENCIL;if(i===Xu)return e.RED;if(i===El)return e.RED_INTEGER;if(i===ls)return e.RG;if(i===Tl)return e.RG_INTEGER;if(i===Al)return e.RGBA_INTEGER;if(i===Va||i===qa||i===Xa||i===ja)if(a===Et)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Cl||i===Pl||i===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Nl||i===Fl||i===Ul||i===Ka||i===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Dl)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fl)return r.COMPRESSED_R11_EAC;if(i===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ka)return r.COMPRESSED_RG11_EAC;if(i===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kl||i===Bl||i===zl||i===Gl||i===Hl||i===Wl||i===Vl||i===ql||i===Xl||i===jl||i===Kl||i===Yl||i===Jl||i===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$l||i===Ql||i===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$l)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===nc||i===Ya||i===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===as)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Jd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new ds(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zd extends ri{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,f=null,p=null,g=null,_=null,b=typeof XRWebGLBinding<"u",R=new Jd,h={},u=t.getContextAttributes(),y=null,E=null,M=[],P=[],C=new Fe,m=null,S=null,A=new on;A.viewport=new _t;let D=new on;D.viewport=new _t;let L=[A,D],G=new Nc,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let he=M[ae];if(he===void 0)he=new Gr,M[ae]=he;return he.getTargetRaySpace()},this.getControllerGrip=function(ae){let he=M[ae];if(he===void 0)he=new Gr,M[ae]=he;return he.getGripSpace()},this.getHand=function(ae){let he=M[ae];if(he===void 0)he=new Gr,M[ae]=he;return he.getHandSpace()};function Y(ae){let he=P.indexOf(ae.inputSource);if(he===-1)return;let Te=M[he];if(Te!==void 0)Te.update(ae.inputSource,ae.frame,l||r),Te.dispatchEvent({type:ae.type,data:ae.inputSource})}function ne(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",H);for(let ae=0;ae<M.length;ae++){let he=P[ae];if(he===null)continue;P[ae]=null,M[ae].disconnect(he)}O=null,B=null,R.reset();for(let ae in h)delete h[ae];if(e.setRenderTarget(y),g=null,p=null,f=null,i=null,E=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(m),e.setSize(C.width,C.height,!1),S!==null){let ae=S.camera;ae.fov=S.fov,ae.zoom=S.zoom,ae.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){if(s=ae,n.isPresenting===!0)He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){if(a=ae,n.isPresenting===!0)He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){if(f===null&&b)f=new XRWebGLBinding(i,t);return f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",H),u.xrCompatible!==!0)await t.makeXRCompatible();if(m=e.getPixelRatio(),e.getSize(C),!(b&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Te={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Un(g.framebufferWidth,g.framebufferHeight,{format:Mi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Te=null,ze=null,Ge=null;if(u.depth)Ge=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=u.stencil?wi:os,ze=u.stencil?as:ki;let Le={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Le),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new Un(p.textureWidth,p.textureHeight,{format:Mi,type:jn,depthTexture:new zi(p.textureWidth,p.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Re.setContext(i),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function H(ae){for(let he=0;he<ae.removed.length;he++){let Te=ae.removed[he],ze=P.indexOf(Te);if(ze>=0)P[ze]=null,M[ze].disconnect(Te)}for(let he=0;he<ae.added.length;he++){let Te=ae.added[he],ze=P.indexOf(Te);if(ze===-1){for(let Le=0;Le<M.length;Le++)if(Le>=P.length){P.push(Te),ze=Le;break}else if(P[Le]===null){P[Le]=Te,ze=Le;break}if(ze===-1)break}let Ge=M[ze];if(Ge)Ge.connect(Te)}}function oe(ae,he){if(he===null)ae.matrixWorld.copy(ae.matrix);else ae.matrixWorld.multiplyMatrices(he.matrixWorld,ae.matrix);ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let{near:he,far:Te}=ae;if(R.texture!==null){if(R.depthNear>0)he=R.depthNear;if(R.depthFar>0)Te=R.depthFar}if(G.near=D.near=A.near=he,G.far=D.far=A.far=Te,O!==G.near||B!==G.far)i.updateRenderState({depthNear:G.near,depthFar:G.far}),O=G.near,B=G.far;G.layers.mask=ae.layers.mask|6,A.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let ze=ae.parent,Ge=G.cameras;oe(G,ze);for(let Le=0;Le<Ge.length;Le++)oe(Ge[Le],ze);if(G.projectionMatrix.copy(A.projectionMatrix),G.projectionMatrixInverse.copy(A.projectionMatrixInverse),S===null&&ae.isPerspectiveCamera)S={camera:ae,fov:ae.fov,zoom:ae.zoom};te(ae,G,ze)};function te(ae,he,Te){if(Te===null)ae.matrix.copy(he.matrixWorld);else ae.matrix.copy(Te.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(he.matrixWorld);if(ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(he.projectionMatrix),ae.projectionMatrixInverse.copy(he.projectionMatrixInverse),ae.isPerspectiveCamera)ae.fov=ts*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1}this.getCamera=function(){return G},this.getFoveation=function(){if(p===null&&g===null)return;return o},this.setFoveation=function(ae){if(o=ae,p!==null)p.fixedFoveation=ae;if(g!==null&&g.fixedFoveation!==void 0)g.fixedFoveation=ae},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(G)},this.getCameraTexture=function(ae){return h[ae]};let re=null;function Pe(ae,he){if(c=he.getViewerPose(l||r),_=he,c!==null){let Te=c.views;if(g!==null)e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E);let ze=!1;if(Te.length!==G.cameras.length)G.cameras.length=0,ze=!0;for(let tt=0;tt<Te.length;tt++){let Ke=Te[tt],gt=null;if(g!==null)gt=g.getViewport(Ke);else{let At=f.getViewSubImage(p,Ke);if(gt=At.viewport,tt===0)e.setRenderTargetTextures(E,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(E)}let ct=L[tt];if(ct===void 0)ct=new on,ct.layers.enable(tt),ct.viewport=new _t,L[tt]=ct;if(ct.matrix.fromArray(Ke.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Ke.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(gt.x,gt.y,gt.width,gt.height),tt===0)G.matrix.copy(ct.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);if(ze===!0)G.cameras.push(ct)}let Ge=i.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let tt=f.getDepthInformation(Te[0]);if(tt&&tt.isValid&&tt.texture)R.init(tt,i.renderState)}if(Ge&&Ge.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let tt=0;tt<Te.length;tt++){let Ke=Te[tt].camera;if(Ke){let gt=h[Ke];if(!gt)gt=new lo,h[Ke]=gt;let ct=f.getCameraImage(Ke);gt.sourceTexture=ct}}}}for(let Te=0;Te<M.length;Te++){let ze=P[Te],Ge=M[Te];if(ze!==null&&Ge!==void 0)Ge.update(ze,he,l||r)}if(re)re(ae,he);if(he.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:he});_=null}let Re=new Nd;Re.setAnimationLoop(Pe),this.setAnimationLoop=function(ae){re=ae},this.dispose=function(){}}}var _b=new Je,$d=new $e;$d.set(-1,0,0,0,1,0,0,0,1);function bb(e,t){function n(h,u){if(h.matrixAutoUpdate===!0)h.updateMatrix();u.value.copy(h.matrix)}function i(h,u){if(u.color.getRGB(h.fogColor.value,vc(e)),u.isFog)h.fogNear.value=u.near,h.fogFar.value=u.far;else if(u.isFogExp2)h.fogDensity.value=u.density}function s(h,u,y,E,M){if(u.isNodeMaterial)u.uniformsNeedUpdate=!1;else if(u.isMeshBasicMaterial)r(h,u);else if(u.isMeshLambertMaterial){if(r(h,u),u.envMap)h.envMapIntensity.value=u.envMapIntensity}else if(u.isMeshToonMaterial)r(h,u),p(h,u);else if(u.isMeshPhongMaterial){if(r(h,u),f(h,u),u.envMap)h.envMapIntensity.value=u.envMapIntensity}else if(u.isMeshStandardMaterial){if(r(h,u),g(h,u),u.isMeshPhysicalMaterial)_(h,u,M)}else if(u.isMeshMatcapMaterial)r(h,u),b(h,u);else if(u.isMeshDepthMaterial)r(h,u);else if(u.isMeshDistanceMaterial)r(h,u),R(h,u);else if(u.isMeshNormalMaterial)r(h,u);else if(u.isLineBasicMaterial){if(a(h,u),u.isLineDashedMaterial)o(h,u)}else if(u.isPointsMaterial)l(h,u,y,E);else if(u.isSpriteMaterial)c(h,u);else if(u.isShadowMaterial)h.color.value.copy(u.color),h.opacity.value=u.opacity;else if(u.isShaderMaterial)u.uniformsNeedUpdate=!1}function r(h,u){if(h.opacity.value=u.opacity,u.color)h.diffuse.value.copy(u.color);if(u.emissive)h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity);if(u.map)h.map.value=u.map,n(u.map,h.mapTransform);if(u.alphaMap)h.alphaMap.value=u.alphaMap,n(u.alphaMap,h.alphaMapTransform);if(u.bumpMap){if(h.bumpMap.value=u.bumpMap,n(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===ln)h.bumpScale.value*=-1}if(u.normalMap){if(h.normalMap.value=u.normalMap,n(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===ln)h.normalScale.value.negate()}if(u.displacementMap)h.displacementMap.value=u.displacementMap,n(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias;if(u.emissiveMap)h.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,h.emissiveMapTransform);if(u.specularMap)h.specularMap.value=u.specularMap,n(u.specularMap,h.specularMapTransform);if(u.alphaTest>0)h.alphaTest.value=u.alphaTest;let y=t.get(u),{envMap:E,envMapRotation:M}=y;if(E){if(h.envMap.value=E,h.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)h.envMapRotation.value.premultiply($d);h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio}if(u.lightMap)h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,h.lightMapTransform);if(u.aoMap)h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,h.aoMapTransform)}function a(h,u){if(h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map)h.map.value=u.map,n(u.map,h.mapTransform)}function o(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function l(h,u,y,E){if(h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*y,h.scale.value=E*0.5,u.map)h.map.value=u.map,n(u.map,h.uvTransform);if(u.alphaMap)h.alphaMap.value=u.alphaMap,n(u.alphaMap,h.alphaMapTransform);if(u.alphaTest>0)h.alphaTest.value=u.alphaTest}function c(h,u){if(h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map)h.map.value=u.map,n(u.map,h.mapTransform);if(u.alphaMap)h.alphaMap.value=u.alphaMap,n(u.alphaMap,h.alphaMapTransform);if(u.alphaTest>0)h.alphaTest.value=u.alphaTest}function f(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,0.0001)}function p(h,u){if(u.gradientMap)h.gradientMap.value=u.gradientMap}function g(h,u){if(h.metalness.value=u.metalness,u.metalnessMap)h.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,h.metalnessMapTransform);if(h.roughness.value=u.roughness,u.roughnessMap)h.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,h.roughnessMapTransform);if(u.envMap)h.envMapIntensity.value=u.envMapIntensity}function _(h,u,y){if(h.ior.value=u.ior,u.diffuseRoughness>0){if(h.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap)h.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,h.diffuseRoughnessMapTransform)}if(u.sheen>0){if(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap)h.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,h.sheenColorMapTransform);if(u.sheenRoughnessMap)h.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,h.sheenRoughnessMapTransform)}if(u.clearcoat>0){if(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap)h.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,h.clearcoatMapTransform);if(u.clearcoatRoughnessMap)h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform);if(u.clearcoatNormalMap){if(h.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ln)h.clearcoatNormalScale.value.negate()}}if(u.dispersion>0)h.dispersion.value=u.dispersion;if(u.retroreflectivity>0)h.retroreflectivity.value=u.retroreflectivity;if(u.iridescence>0){if(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap)h.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,h.iridescenceMapTransform);if(u.iridescenceThicknessMap)h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform)}if(u.transmission>0){if(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap)h.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,h.transmissionMapTransform);if(h.thickness.value=u.thickness,u.thicknessMap)h.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,h.thicknessMapTransform);h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)}if(u.anisotropy>0){if(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap)h.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,h.anisotropyMapTransform)}if(h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap)h.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,h.specularColorMapTransform);if(u.specularIntensityMap)h.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,h.specularIntensityMapTransform)}function b(h,u){if(u.matcap)h.matcap.value=u.matcap}function R(h,u){let y=t.get(u).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xb(e,t,n,i){let s={},r={};function a(y,E){let M=E.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];if(M===void 0)b(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",h);let P=E.program;i.updateUBOMapping(y,P);let C=t.render.frame;if(r[y.id]!==C)c(y),r[y.id]=C}function l(y){let E=e.createBuffer(),{__size:M,usage:P}=y;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,M,P),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],{uniforms:M,__cache:P}=y;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let C=0,m=M.length;C<m;C++){let S=M[C];if(Array.isArray(S))for(let A=0,D=S.length;A<D;A++)f(S[A],C,A,P);else f(S,C,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(y,E,M,P){if(g(y,E,M,P)===!0){let{__offset:C,value:m}=y;if(Array.isArray(m)){let S=0;for(let A=0;A<m.length;A++){let D=m[A],L=R(D,!0);p(D,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,C,y.__data)}}function p(y,E,M){if(typeof y==="number"||typeof y==="boolean")E[M]=y;else if(y.isMatrix3)E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0;else if(ArrayBuffer.isView(y))E.set(y.subarray(0,E.length-M),M);else y.toArray(E,M)}function g(y,E,M,P){let C=y.value,m=E+"_"+M;if(Array.isArray(C)){if(P[m]===void 0)P[m]=[];let S=P[m],A=!1;for(let D=0;D<C.length;D++)if(_(C[D],S,D)===!0)A=!0;return A}return _(C,P,m)}function _(y,E,M){if(E[M]===void 0){if(typeof y==="number"||typeof y==="boolean")E[M]=y;else if(ArrayBuffer.isView(y))E[M]=y.slice();else E[M]=y.clone();return!0}else{let P=E[M];if(typeof y==="number"||typeof y==="boolean"){if(P!==y)return E[M]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(P.equals(y)===!1)return P.copy(y),!0}return!1}function b(y){let E=y.uniforms,M=0,P=16;for(let m=0,S=E.length;m<S;m++){let A=Array.isArray(E[m])?E[m]:[E[m]];for(let D=0,L=A.length;D<L;D++){let G=A[D],O=Array.isArray(G.value)?G.value:[G.value],B=Array.isArray(E[m])||Array.isArray(G.value),Y=M;for(let H=0,oe=O.length;H<oe;H++){let te=O[H],re=R(te,B),Pe=M%P,Re=Pe%re.boundary,ae=Pe+Re;if(M+=Re,ae!==0&&P-ae<re.storage)M+=P-ae;if(H===0)Y=M;M+=re.storage}let ne=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ne((M-Y)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Y}}let C=M%P;if(C>0)M+=P-C;return y.__size=M,y.__cache={},this}function R(y,E){let M={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")M.boundary=4,M.storage=4;else if(y.isVector2)M.boundary=8,M.storage=8;else if(y.isVector3||y.isColor)M.boundary=16,M.storage=12;else if(y.isVector4)M.boundary=16,M.storage=16;else if(y.isMatrix3)M.boundary=16,M.storage=48;else if(y.isMatrix4)M.boundary=16,M.storage=64;else if(y.isTexture)He("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))M.boundary=16,M.storage=y.byteLength;else He("WebGLRenderer: Unsupported uniform value type.",y);if(E===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function h(y){let E=y.target;E.removeEventListener("dispose",h),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:u}}var vb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function yb(){if(ai===null)ai=new io(vb,16,16,ls,si),ai.name="DFG_LUT",ai.minFilter=_n,ai.magFilter=_n,ai.wrapS=Oi,ai.wrapT=Oi,ai.generateMipmaps=!1,ai.needsUpdate=!0;return ai}class Hc{constructor(e={}){let{canvas:t=Qu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:g=jn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let b=g,R=new Set([Al,Tl,El]),h=new Set([jn,ki,kr,as,Ml,wl]),u=new Uint32Array(4),y=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,P=null,C=[],m=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,G=null,O=null,B=null;this._outputColorSpace=Ja;let Y=0,ne=0,H=null,oe=-1,te=null,re=new _t,Pe=new _t,Re=null,ae=new Ze(0),he=0,{width:Te,height:ze}=t,Ge=1,Le=null,pt=null,tt=new _t(0,0,Te,ze),Ke=new _t(0,0,Te,ze),gt=!1,ct=new ns,At=new so,It=!1,Vt=!1,vn=new Je,Rt=new X,Bt=new _t,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function yn(){return H===null?Ge:1}let U=n;function mt(v,F){return t.getContext(v,F)}let rt,ht,me,Mt,We,Ve,Lt,T,x,W,le,se,de,pe,J,Q,j,Ne,I,ee,ie,ce,xe;try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${su}`);if(t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),U===null){if(U=mt("webgl2",v),U===null)if(mt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(v){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),qe("WebGLRenderer: "+v.message),v}function ve(){if(rt=new L0(U),rt.init(),ie=new pb(U,rt),ht=new y0(U,rt,e,ie),me=new db(U,rt),ht.reversedDepthBuffer&&p)me.buffers.depth.setReversed(!0);G=U.createFramebuffer(),O=U.createFramebuffer(),B=U.createFramebuffer(),Mt=new F0(U),We=new $_,Ve=new fb(U,rt,me,We,ht,ie,Mt),Lt=new I0(A),T=new Np(U),ce=new x0(U,T),x=new D0(U,T,Mt,ce),W=new O0(U,x,T,ce,Mt),Ne=new U0(U,ht,Ve),J=new S0(We),le=new Z_(A,Lt,rt,ht,ce,J),se=new bb(A,We),de=new eb,pe=new ab(rt),j=new b0(A,Lt,me,W,_,o),Q=new ub(A,W,ht),xe=new xb(U,Mt,ht,me),I=new v0(U,rt,Mt),ee=new N0(U,rt,Mt),Mt.programs=le.programs,A.capabilities=ht,A.extensions=rt,A.properties=We,A.renderLists=de,A.shadowMap=Q,A.state=me,A.info=Mt}if(b!==jn)S=new B0(b,t.width,t.height,a,i,s);let Ae=new Zd(A,U);this.xr=Ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=rt.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=rt.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return Ge},this.setPixelRatio=function(v){if(v===void 0||v===Ge)return;Ge=v,this.setSize(Te,ze,!1)},this.getSize=function(v){return v.set(Te,ze)},this.setSize=function(v,F,K=!0){if(Ae.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Te=v,ze=F,t.width=Math.floor(v*Ge),t.height=Math.floor(F*Ge),K===!0)t.style.width=v+"px",t.style.height=F+"px";if(S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,v,F)},this.getDrawingBufferSize=function(v){return v.set(Te*Ge,ze*Ge).floor()},this.setDrawingBufferSize=function(v,F,K){if(Te=v,ze=F,Ge=K,t.width=Math.floor(v*K),t.height=Math.floor(F*K),S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,v,F)},this.setEffects=function(v){if(b===jn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let F=0;F<v.length;F++)if(v[F].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(re)},this.getViewport=function(v){return v.copy(tt)},this.setViewport=function(v,F,K,q){if(v.isVector4)tt.set(v.x,v.y,v.z,v.w);else tt.set(v,F,K,q);me.viewport(re.copy(tt).multiplyScalar(yn()).round())},this.getScissor=function(v){return v.copy(Ke)},this.setScissor=function(v,F,K,q){if(v.isVector4)Ke.set(v.x,v.y,v.z,v.w);else Ke.set(v,F,K,q);me.scissor(Pe.copy(Ke).multiplyScalar(yn()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(v){me.setScissorTest(gt=v)},this.setOpaqueSort=function(v){Le=v},this.setTransparentSort=function(v){pt=v},this.getClearColor=function(v){return v.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(v=!0,F=!0,K=!0){let q=0;if(v){let V=!1;if(H!==null){let _e=H.texture.format;V=R.has(_e)}if(V){let _e=H.texture.type,Ie=h.has(_e),be=j.getClearColor(),Me=j.getClearAlpha(),{r:Ue,g:Be,b:nt}=be;if(Ie)u[0]=Ue,u[1]=Be,u[2]=nt,u[3]=Me,U.clearBufferuiv(U.COLOR,0,u);else y[0]=Ue,y[1]=Be,y[2]=nt,y[3]=Me,U.clearBufferiv(U.COLOR,0,y)}else q|=U.COLOR_BUFFER_BIT}if(F)q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K)q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(q!==0)U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),L=v},this.dispose=function(){if(t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),S!==null)S.dispose();j.dispose(),de.dispose(),pe.dispose(),Ve.dispose(),We.dispose(),Lt.dispose(),W.dispose(),x.dispose(),ce.dispose(),xe.dispose(),le.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Jn),Ae.removeEventListener("sessionend",pr),Ct.stop()};function fe(v){v.preventDefault(),Pr("WebGLRenderer: Context Lost."),D=!0}function Xe(){Pr("WebGLRenderer: Context Restored."),D=!1;let v=Mt.autoReset,F=Q.enabled,K=Q.autoUpdate,q=Q.needsUpdate,V=Q.type;ve(),Mt.autoReset=v,Q.enabled=F,Q.autoUpdate=K,Q.needsUpdate=q,Q.type=V}function Ce(v){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ge(v){let F=v.target;F.removeEventListener("dispose",ge),Ye(F)}function Ye(v){dt(v),We.remove(v)}function dt(v){let F=We.get(v).programs;if(F!==void 0){if(F.forEach(function(K){le.releaseProgram(K)}),v.isShaderMaterial||v.isNodeMaterial)le.releaseShaderCache(v)}}this.renderBufferDirect=function(v,F,K,q,V,_e){if(F===null)F=nn;let Ie=V.isMesh&&V.matrixWorld.determinantAffine()<0,be=Ps(v,F,K,q,V);me.setMaterial(q,Ie);let Me=K.index,Ue=1;if(q.wireframe===!0){if(Me=x.getWireframeAttribute(K),Me===void 0)return;Ue=2}let Be=K.drawRange,nt=K.attributes.position,De=Be.start*Ue,it=(Be.start+Be.count)*Ue;if(_e!==null)De=Math.max(De,_e.start*Ue),it=Math.min(it,(_e.start+_e.count)*Ue);if(Me!==null)De=Math.max(De,0),it=Math.min(it,Me.count);else if(nt!==void 0&&nt!==null)De=Math.max(De,0),it=Math.min(it,nt.count);let wt=it-De;if(wt<0||wt===1/0)return;ce.setup(V,q,be,K,Me);let ft,xt=I;if(Me!==null)ft=T.get(Me),xt=ee,xt.setIndex(ft);if(V.isMesh)if(q.wireframe===!0)me.setLineWidth(q.wireframeLinewidth*yn()),xt.setMode(U.LINES);else xt.setMode(U.TRIANGLES);else if(V.isLine){let zt=q.linewidth;if(zt===void 0)zt=1;if(me.setLineWidth(zt*yn()),V.isLineSegments)xt.setMode(U.LINES);else if(V.isLineLoop)xt.setMode(U.LINE_LOOP);else xt.setMode(U.LINE_STRIP)}else if(V.isPoints)xt.setMode(U.POINTS);else if(V.isSprite)xt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(!rt.get("WEBGL_multi_draw")){let{_multiDrawStarts:zt,_multiDrawCounts:ye,_multiDrawCount:Jt}=V,ut=Me?T.get(Me).bytesPerElement:1,mi=We.get(q).currentProgram.getUniforms();for(let Gt=0;Gt<Jt;Gt++)mi.setValue(U,"_gl_DrawID",Gt),xt.render(zt[Gt]/ut,ye[Gt])}else xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)xt.renderInstances(De,wt,V.count);else if(K.isInstancedBufferGeometry){let zt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ye=Math.min(K.instanceCount,zt);xt.renderInstances(De,wt,ye)}else xt.render(De,wt)};function sn(v,F,K,q){if(L!==null&&v.isNodeMaterial)L.setObject(q,v);if(It===!0)J.setState(v,K,!1);if(v.transparent===!0&&v.side===Nn&&v.forceSinglePass===!1)v.side=ln,v.needsUpdate=!0,Hn(v,F,q),v.side=nr,v.needsUpdate=!0,Hn(v,F,q),v.side=Nn;else Hn(v,F,q)}this.compile=function(v,F,K=null){if(K===null)K=v;if(L!==null)L.renderStart(v,F,K);if(P=pe.get(K),P.init(F),m.push(P),K.traverseVisible(function(V){if(V.isLight&&V.layers.test(F.layers)){if(P.pushLight(V),V.castShadow)P.pushShadow(V)}}),v!==K)v.traverseVisible(function(V){if(V.isLight&&V.layers.test(F.layers)){if(P.pushLight(V),V.castShadow)P.pushShadow(V)}});if(P.setupLights(),L!==null)L.updateLights(P.state.lightsArray);if(Vt=this.localClippingEnabled,It=J.init(this.clippingPlanes,Vt),It===!0)J.setGlobalState(this.clippingPlanes,F);if(L!==null)Q.render(P.state.shadowsArray,K,F);let q=new Set;if(v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _e=V.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let be=_e[Ie];sn(be,K,F,V),q.add(be)}else sn(_e,K,F,V),q.add(_e)}),P=m.pop(),L!==null)L.renderEnd();return q},this.compileAsync=function(v,F,K=null){let q=this.compile(v,F,K);return new Promise((V)=>{function _e(){if(q.forEach(function(Ie){let Me=We.get(Ie).currentProgram;if(Me===void 0||Me.isReady())q.delete(Ie)}),q.size===0){V(v);return}setTimeout(_e,10)}if(rt.get("KHR_parallel_shader_compile")!==null)_e();else setTimeout(_e,10)})};let Gn=null;function pi(v){if(Gn)Gn(v)}function Jn(){Ct.stop()}function pr(){Ct.start()}let Ct=new Nd;if(Ct.setAnimationLoop(pi),typeof self<"u")Ct.setContext(self);this.setAnimationLoop=function(v){Gn=v,Ae.setAnimationLoop(v),v===null?Ct.stop():Ct.start()},Ae.addEventListener("sessionstart",Jn),Ae.addEventListener("sessionend",pr),this.render=function(v,F){if(F!==void 0&&F.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(L!==null)L.renderStart(v,F);let K=Ae.enabled===!0&&Ae.isPresenting===!0,q=S!==null&&(H===null||K)&&S.begin(A,H);if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(Ae.enabled===!0&&Ae.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ae.cameraAutoUpdate===!0)Ae.updateCamera(F);F=Ae.getCamera()}if(v.isScene===!0)v.onBeforeRender(A,v,F,H);if(P=pe.get(v,m.length),P.init(F),P.state.textureUnits=Ve.getTextureUnits(),m.push(P),vn.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)At.setFromArrayCamera(F);else ct.setFromProjectionMatrix(vn,uc,F.reversedDepth);if(Vt=this.localClippingEnabled,It=J.init(this.clippingPlanes,Vt),M=de.get(v,C.length),M.init(),C.push(M),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Ie=A.xr.getDepthSensingMesh();if(Ie!==null)Ts(Ie,F,-1/0,A.sortObjects)}if(Ts(v,F,0,A.sortObjects),M.finish(),L!==null)L.updateLights(P.state.lightsArray);if(A.sortObjects===!0)M.sort(Le,pt);if(Yt=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,Yt)j.addToRenderList(M,v);if(this.info.autoReset===!0)this.info.reset();if(It===!0)J.beginShadows();let V=P.state.shadowsArray;if(Q.render(V,v,F),It===!0)J.endShadows();if((q&&S.hasRenderPass())===!1){let Ie=M.opaque,be=M.transmissive;if(P.setupLights(),F.isArrayCamera){let Me=F.cameras;if(be.length>0)for(let Ue=0,Be=Me.length;Ue<Be;Ue++){let nt=Me[Ue];mr(Ie,be,v,nt)}if(Yt)j.render(v);for(let Ue=0,Be=Me.length;Ue<Be;Ue++){let nt=Me[Ue];As(M,v,nt,nt.viewport)}}else{if(be.length>0)mr(Ie,be,v,F);if(Yt)j.render(v);As(M,v,F)}}if(H!==null&&ne===0)Ve.updateMultisampleRenderTarget(H),Ve.updateRenderTargetMipmap(H);if(q)S.end(A);if(v.isScene===!0)v.onAfterRender(A,v,F);if(ce.resetDefaultState(),oe=-1,te=null,m.pop(),m.length>0){if(P=m[m.length-1],Ve.setTextureUnits(P.state.textureUnits),It===!0)J.setGlobalState(A.clippingPlanes,P.state.camera)}else P=null;if(C.pop(),C.length>0)M=C[C.length-1];else M=null;if(L!==null)L.renderEnd()};function Ts(v,F,K,q){if(v.visible===!1)return;if(v.layers.test(F.layers)){if(v.isGroup)K=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(F)}else if(v.isLight){if(P.pushLight(v),v.castShadow)P.pushShadow(v)}else if(v.isSprite){let Ie=F.isArrayCamera?At:ct;if(!v.frustumCulled||v.intersectsFrustum(Ie)){if(q)Bt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(vn);let be=W.update(v),Me=v.material;if(Me.visible)M.push(v,be,Me,K,Bt.z,null,F)}}else if(v.isMesh||v.isLine||v.isPoints){let Ie=F.isArrayCamera?At:ct;if(!v.frustumCulled||v.intersectsFrustum(Ie)){let be=W.update(v),Me=v.material;if(q){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Bt.copy(v.boundingSphere.center)}else{if(be.boundingSphere===null)be.computeBoundingSphere();Bt.copy(be.boundingSphere.center)}Bt.applyMatrix4(v.matrixWorld).applyMatrix4(vn)}if(Array.isArray(Me)){let Ue=be.groups;for(let Be=0,nt=Ue.length;Be<nt;Be++){let De=Ue[Be],it=Me[De.materialIndex];if(it&&it.visible)M.push(v,be,it,K,Bt.z,De,F)}}else if(Me.visible)M.push(v,be,Me,K,Bt.z,null,F)}}}let _e=v.children;for(let Ie=0,be=_e.length;Ie<be;Ie++)Ts(_e[Ie],F,K,q)}function As(v,F,K,q){let{opaque:V,transmissive:_e,transparent:Ie}=v;if(P.setupLightsView(K),It===!0)J.setGlobalState(A.clippingPlanes,K);if(q)me.viewport(re.copy(q));if(V.length>0)Rs(V,F,K);if(_e.length>0)Rs(_e,F,K);if(Ie.length>0)Rs(Ie,F,K);me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function mr(v,F,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[q.id]===void 0){let De=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[q.id]=new Un(1,1,{generateMipmaps:!0,type:De?si:jn,minFilter:sr,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let _e=P.state.transmissionRenderTarget[q.id],Ie=q.viewport||re;_e.setSize(Ie.z*A.transmissionResolutionScale,Ie.w*A.transmissionResolutionScale);let be=A.getRenderTarget(),Me=A.getActiveCubeFace(),Ue=A.getActiveMipmapLevel();if(A.setRenderTarget(_e),A.getClearColor(ae),he=A.getClearAlpha(),he<1)A.setClearColor(16777215,0.5);if(A.clear(),Yt)j.render(K);let Be=A.toneMapping;A.toneMapping=Fn;let nt=q.viewport;if(q.viewport!==void 0)q.viewport=void 0;if(P.setupLightsView(q),It===!0)J.setGlobalState(A.clippingPlanes,q);if(Rs(v,K,q),Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e),rt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let it=0,wt=F.length;it<wt;it++){let ft=F[it],{object:xt,geometry:zt,material:ye,group:Jt}=ft;if(ye.side===Nn&&xt.layers.test(q.layers)){let ut=ye.side;ye.side=ln,ye.needsUpdate=!0,gn(xt,K,q,zt,ye,Jt),ye.side=ut,ye.needsUpdate=!0,De=!0}}if(De===!0)Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e)}if(A.setRenderTarget(be,Me,Ue),A.setClearColor(ae,he),nt!==void 0)q.viewport=nt;A.toneMapping=Be}function Rs(v,F,K){let q=F.isScene===!0?F.overrideMaterial:null;for(let V=0,_e=v.length;V<_e;V++){let Ie=v[V],{object:be,geometry:Me,group:Ue}=Ie,Be=Ie.material;if(Be.allowOverride===!0&&q!==null)Be=q;if(be.layers.test(K.layers))gn(be,F,K,Me,Be,Ue)}}function gn(v,F,K,q,V,_e){if(L!==null&&V.isNodeMaterial)L.setObject(v,V);if(v.onBeforeRender(A,F,K,q,V,_e),v.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(A,F,K,q,v,_e),V.transparent===!0&&V.side===Nn&&V.forceSinglePass===!1)V.side=ln,V.needsUpdate=!0,A.renderBufferDirect(K,F,q,V,v,_e),V.side=nr,V.needsUpdate=!0,A.renderBufferDirect(K,F,q,V,v,_e),V.side=Nn;else A.renderBufferDirect(K,F,q,V,v,_e);v.onAfterRender(A,F,K,q,V,_e)}function Cs(v){let F=0;for(let K of v)if(K.texture!==null)F++;return F}function Hn(v,F,K){if(F.isScene!==!0)F=nn;let q=We.get(v),V=P.state.lights,_e=P.state.shadowsArray,Ie=V.state.version,be=le.getParameters(v,V.state,_e,F,K,P.state.lightProbeGridArray),Me=le.getProgramCacheKey(be),Ue=q.programs;q.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let Be=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;if(q.envMap=Lt.get(v.envMap||q.environment,Be),q.envMapRotation=q.environment!==null&&v.envMap===null?F.environmentRotation:v.envMapRotation,Ue===void 0)v.addEventListener("dispose",ge),Ue=new Map,q.programs=Ue,q.programVariants=new Map;let nt=Ue.get(Me);if(nt!==void 0){if(q.currentProgram===nt&&q.lightsStateVersion===Ie)return Zn(v,be),nt}else{if(be.uniforms=le.getUniforms(v),L!==null&&v.isNodeMaterial)L.build(v,K,be);v.onBeforeCompile(be,A),nt=le.acquireProgram(be,Me),Ue.set(Me,nt),q.uniforms=be.uniforms}let De=q.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)De.clippingPlanes=J.uniform;if(Zn(v,be),q.needsLights=Sn(v),q.lightsStateVersion=Ie,q.needsLights)De.ambientLightColor.value=V.state.ambient,De.sunLights.value=V.state.sun,De.sunLightShadows.value=V.state.sunShadow,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.sunShadowMatrix.value=V.state.sunShadowMatrix,De.sunShadowCascade.value=V.state.sunShadowCascade,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix;return q.numLightProbeGrids=Cs(P.state.lightProbeGridArray),q.currentProgram=nt,q.uniformsList=null,nt}function gr(v,F,K,q,V){let _e=We.get(v),Ie=_e.currentProgram.id+","+q+","+V,be=_e.programVariants.get(Ie);if(be===void 0)be=Hn(v,F,K),_e.programVariants.set(Ie,be);else _e.currentProgram=be,_e.uniformsList=null,_e.outputColorSpace=q,_e.toneMapping=V;return be}function _r(v){if(v.uniformsList===null){let F=v.currentProgram.getUniforms();v.uniformsList=na.seqWithValue(F.seq,v.uniforms)}return v.uniformsList}function Zn(v,F){let K=We.get(v);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Ps(v,F,K,q,V){if(F.isScene!==!0)F=nn;Ve.resetTextureUnits();let _e=F.fog,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,be=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:at.workingColorSpace,Me=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ue=Lt.get(q.envMap||Ie,Me),Be=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,nt=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!K.morphAttributes.position,it=!!K.morphAttributes.normal,wt=!!K.morphAttributes.color,ft=Fn;if(q.toneMapped){if(H===null||H.isXRRenderTarget===!0)ft=A.toneMapping}let xt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,zt=xt!==void 0?xt.length:0,ye=We.get(q),Jt=P.state.lights;if(It===!0){if(Vt===!0||v!==te){let vt=v===te&&q.id===oe;J.setState(q,v,vt)}}let ut=!1,mi=!1;if(q.version===ye.__version){if(ye.needsLights&&ye.lightsStateVersion!==Jt.state.version)ut=!0;else if(V.isBatchedMesh&&ye.batching===!1)ut=!0;else if(!V.isBatchedMesh&&ye.batching===!0)ut=!0;else if(V.isBatchedMesh&&ye.batchingColor===!0&&V._colorsTexture===null)ut=!0;else if(V.isBatchedMesh&&ye.batchingColor===!1&&V._colorsTexture!==null)ut=!0;else if(V.isInstancedMesh&&ye.instancing===!1)ut=!0;else if(!V.isInstancedMesh&&ye.instancing===!0)ut=!0;else if(V.isSkinnedMesh&&ye.skinning===!1)ut=!0;else if(!V.isSkinnedMesh&&ye.skinning===!0)ut=!0;else if(V.isInstancedMesh&&ye.instancingColor===!0&&V.instanceColor===null)ut=!0;else if(V.isInstancedMesh&&ye.instancingColor===!1&&V.instanceColor!==null)ut=!0;else if(V.isInstancedMesh&&ye.instancingMorph===!0&&V.morphTexture===null)ut=!0;else if(V.isInstancedMesh&&ye.instancingMorph===!1&&V.morphTexture!==null)ut=!0;else if(ye.envMap!==Ue)ut=!0;else if(q.fog===!0&&ye.fog!==_e)ut=!0;else if(ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==J.numPlanes||ye.numIntersection!==J.numIntersection))ut=!0;else if(ye.vertexAlphas!==Be)ut=!0;else if(ye.vertexTangents!==nt)ut=!0;else if(ye.morphTargets!==De)ut=!0;else if(ye.morphNormals!==it)ut=!0;else if(ye.morphColors!==wt)ut=!0;else if(ye.morphTargetsCount!==zt)ut=!0;else if(ye.numLightProbeGrids!==Cs(P.state.lightProbeGridArray))ut=!0;else if(ye.outputColorSpace!==be||ye.toneMapping!==ft)mi=!0}else ut=!0,ye.__version=q.version;let Gt=ye.currentProgram;if(ut===!0||mi===!0){if(Gt=mi===!0?gr(q,F,V,be,ft):Hn(q,F,V),L&&q.isNodeMaterial)L.onUpdateProgram(q,Gt,ye)}let Ls=!1,$n=!1,Qn=!1,ot=Gt.getUniforms(),Ut=ye.uniforms;if(me.useProgram(Gt.program))Ls=!0,$n=!0,Qn=!0;if(q.id!==oe)oe=q.id,$n=!0;if(Ls||te!==v){if(me.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();ot.setValue(U,"projectionMatrix",v.projectionMatrix),ot.setValue(U,"viewMatrix",v.matrixWorldInverse);let Pt=ot.map.cameraPosition;if(Pt!==void 0)Pt.setValue(U,Rt.setFromMatrixPosition(v.matrixWorld));if(ht.logarithmicDepthBuffer)ot.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)ot.setValue(U,"isOrthographic",v.isOrthographicCamera===!0);if(te!==v)te=v,$n=!0,Qn=!0}if(ye.needsLights){if(Jt.state.sunShadowMap.length>0)ot.setValue(U,"sunShadowMap",Jt.state.sunShadowMap,Ve);if(Jt.state.directionalShadowMap.length>0)ot.setValue(U,"directionalShadowMap",Jt.state.directionalShadowMap,Ve);if(Jt.state.spotShadowMap.length>0)ot.setValue(U,"spotShadowMap",Jt.state.spotShadowMap,Ve);if(Jt.state.pointShadowMap.length>0)ot.setValue(U,"pointShadowMap",Jt.state.pointShadowMap,Ve)}if(V.isSkinnedMesh){ot.setOptional(U,V,"bindMatrix"),ot.setOptional(U,V,"bindMatrixInverse");let vt=V.skeleton;if(vt){if(vt.boneTexture===null)vt.computeBoneTexture();ot.setValue(U,"boneTexture",vt.boneTexture,Ve)}}if(V.isBatchedMesh){if(ot.setOptional(U,V,"batchingTexture"),ot.setValue(U,"batchingTexture",V._matricesTexture,Ve),ot.setOptional(U,V,"batchingIdTexture"),ot.setValue(U,"batchingIdTexture",V._indirectTexture,Ve),ot.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null)ot.setValue(U,"batchingColorTexture",V._colorsTexture,Ve)}let hn=K.morphAttributes;if(hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)Ne.update(V,K,Gt);if($n||ye.receiveShadow!==V.receiveShadow)ye.receiveShadow=V.receiveShadow,ot.setValue(U,"receiveShadow",V.receiveShadow);if((q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null)Ut.envMapIntensity.value=F.environmentIntensity;if(Ut.dfgLUT!==void 0)Ut.dfgLUT.value=yb();if($n){if(ot.setValue(U,"toneMappingExposure",A.toneMappingExposure),ye.needsLights)br(Ut,Qn);if(_e&&q.fog===!0)se.refreshFogUniforms(Ut,_e);if(se.refreshMaterialUniforms(Ut,q,Ge,ze,P.state.transmissionRenderTarget[v.id]),ye.needsLights&&ye.numLightProbeGrids>0){let vt=E,Pt=0;for(let Tn of P.state.lightProbeGridArray){if(Tn.texture===null)continue;vt.textures[Pt]=Tn.texture,vt.min[Pt]=Tn.boundingBox.min,vt.max[Pt]=Tn.boundingBox.max,vt.resolution[Pt]=Tn.resolution,vt.intensity[Pt]=Tn.intensity,Pt++}for(let Tn in vt)vt[Tn].length=Pt;Ut.probesSH.value=vt.textures,Ut.probesMin.value=vt.min,Ut.probesMax.value=vt.max,Ut.probesResolution.value=vt.resolution,Ut.probesIntensity.value=vt.intensity}na.upload(U,_r(ye),Ut,Ve)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0)na.upload(U,_r(ye),Ut,Ve),q.uniformsNeedUpdate=!1;if(q.isSpriteMaterial)ot.setValue(U,"center",V.center);if(ot.setValue(U,"modelViewMatrix",V.modelViewMatrix),ot.setValue(U,"normalMatrix",V.normalMatrix),ot.setValue(U,"modelMatrix",V.matrixWorld),q.uniformsGroups!==void 0){let vt=q.uniformsGroups;for(let Pt=0,Tn=vt.length;Pt<Tn;Pt++){let gi=vt[Pt];xe.update(gi,Gt),xe.bind(gi,Gt)}}return Gt}function br(v,F){v.ambientLightColor.needsUpdate=F,v.sunLights.needsUpdate=F,v.sunLightShadows.needsUpdate=F,v.directionalLights.needsUpdate=F,v.directionalLightShadows.needsUpdate=F,v.pointLights.needsUpdate=F,v.pointLightShadows.needsUpdate=F,v.spotLights.needsUpdate=F,v.spotLightShadows.needsUpdate=F,v.rectAreaLights.needsUpdate=F,v.hemisphereLights.needsUpdate=F}function Sn(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(v,F,K){let q=We.get(v);if(q.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1)q.__useRenderToTexture=!1;We.get(v.texture).__webglTexture=F,We.get(v.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,F){let K=We.get(v);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(v,F=0,K=0){H=v,Y=F,ne=K;let q=null,V=!1,_e=!1;if(v){let be=We.get(v);if(be.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,be.__webglFramebuffer),re.copy(v.viewport),Pe.copy(v.scissor),Re=v.scissorTest,me.viewport(re),me.scissor(Pe),me.setScissorTest(Re),oe=-1;return}else if(be.__webglFramebuffer===void 0)Ve.setupRenderTarget(v);else if(be.__hasExternalTextures)Ve.rebindTextures(v,We.get(v.texture).__webglTexture,We.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Be=v.depthTexture;if(be.__boundDepthTexture!==Be){if(Be!==null&&We.has(Be)&&(v.width!==Be.image.width||v.height!==Be.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(v)}}let Me=v.texture;if(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)_e=!0;let Ue=We.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Ue[F]))q=Ue[F][K];else q=Ue[F];V=!0}else if(v.samples>0&&Ve.useMultisampledRTT(v)===!1)q=We.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Ue))q=Ue[K];else q=Ue;re.copy(v.viewport),Pe.copy(v.scissor),Re=v.scissorTest}else re.copy(tt).multiplyScalar(Ge).round(),Pe.copy(Ke).multiplyScalar(Ge).round(),Re=gt;if(K!==0)q=G;if(me.bindFramebuffer(U.FRAMEBUFFER,q))me.drawBuffers(v,q);if(me.viewport(re),me.scissor(Pe),me.setScissorTest(Re),V){let be=We.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,K)}else if(_e){let be=F;for(let Me=0;Me<v.textures.length;Me++){let Ue=We.get(v.textures[Me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Me,Ue.__webglTexture,K,be)}}else if(v!==null&&K!==0){let be=We.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,K)}oe=-1};function Is(v){let F=We.get(v);if(F.__readFormat!==v.format||F.__readType!==v.type)F.__readFormat=v.format,F.__readType=v.type,F.__formatReadable=ht.textureFormatReadable(v.format),F.__typeReadable=ht.textureTypeReadable(v.type);return F}if(this.readRenderTargetPixels=function(v,F,K,q,V,_e,Ie,be=0){if(!(v&&v.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=We.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ie!==void 0)Me=Me[Ie];if(Array.isArray(Me))Me=Me[0];if(Me){let Ue=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,Me);try{let Be=v.textures[be],{format:nt,type:De}=Be;if(v.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+be);let it=Is(Be);if(it.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=v.width-q&&(K>=0&&K<=v.height-V))U.readPixels(F,K,q,V,ie.convert(nt),ie.convert(De),_e)}finally{me.bindFramebuffer(U.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(v,F,K,q,V,_e,Ie,be=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=We.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ie!==void 0)Me=Me[Ie];if(Array.isArray(Me))Me=Me[0];if(Me)if(F>=0&&F<=v.width-q&&(K>=0&&K<=v.height-V)){let Ue=me.getBoundFramebuffer(U.READ_FRAMEBUFFER);me.bindFramebuffer(U.READ_FRAMEBUFFER,Me);let Be=v.textures[be],{format:nt,type:De}=Be;if(v.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+be);let it=Is(Be);if(it.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(F,K,q,V,ie.convert(nt),ie.convert(De),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(U.READ_FRAMEBUFFER,Ue);let ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await td(U,ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(wt),U.deleteSync(ft),_e}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,F=null,K=0){let q=Math.pow(2,-K),V=Math.floor(v.image.width*q),_e=Math.floor(v.image.height*q),Ie=F!==null?F.x:0,be=F!==null?F.y:0;Ve.setTexture2D(v,0),me.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Ie,be,V,_e),me.unbindTexture()},this.copyTextureToTexture=function(v,F,K=null,q=null,V=0,_e=0){let Ie,be,Me,Ue,Be,nt,De,it,wt,ft=v.isCompressedTexture?v.mipmaps[_e]:v.image;if(K!==null)Ie=K.max.x-K.min.x,be=K.max.y-K.min.y,Me=K.isBox3?K.max.z-K.min.z:1,Ue=K.min.x,Be=K.min.y,nt=K.isBox3?K.min.z:0;else{let ot=Math.pow(2,-V);if(Ie=Math.floor(v.width*ot),be=Math.floor(v.height*ot),v.isDataArrayTexture)Me=ft.depth;else if(v.isData3DTexture)Me=Math.floor(ft.depth*ot);else Me=1;Ue=0,Be=0,nt=0}if(q!==null)De=q.x,it=q.y,wt=q.z;else De=0,it=0,wt=0;let xt=ie.convert(F.format),zt=ie.convert(F.type),ye;if(F.isData3DTexture)Ve.setTexture3D(F,0),ye=U.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Ve.setTexture2DArray(F,0),ye=U.TEXTURE_2D_ARRAY;else Ve.setTexture2D(F,0),ye=U.TEXTURE_2D;me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Jt=me.getParameter(U.UNPACK_ROW_LENGTH),ut=me.getParameter(U.UNPACK_IMAGE_HEIGHT),mi=me.getParameter(U.UNPACK_SKIP_PIXELS),Gt=me.getParameter(U.UNPACK_SKIP_ROWS),Ls=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,ft.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Ue),me.pixelStorei(U.UNPACK_SKIP_ROWS,Be),me.pixelStorei(U.UNPACK_SKIP_IMAGES,nt);let $n=v.isDataArrayTexture||v.isData3DTexture,Qn=F.isDataArrayTexture||F.isData3DTexture;if(v.isDepthTexture){let ot=We.get(v),Ut=We.get(F),hn=We.get(ot.__renderTarget),vt=We.get(Ut.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,hn.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Pt=0;Pt<Me;Pt++){if($n)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(v).__webglTexture,V,nt+Pt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(F).__webglTexture,_e,wt+Pt);U.blitFramebuffer(Ue,Be,Ue+Ie,Be+be,De,it,De+Ie,it+be,U.DEPTH_BUFFER_BIT,U.NEAREST)}me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||We.has(v)){let ot=We.get(v),Ut=We.get(F);me.bindFramebuffer(U.READ_FRAMEBUFFER,O),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let hn=0;hn<Me;hn++){if($n)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.__webglTexture,V,nt+hn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ot.__webglTexture,V);if(Qn)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,_e,wt+hn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,_e);if(V!==0)U.blitFramebuffer(Ue,Be,Ue+Ie,Be+be,De,it,De+Ie,it+be,U.COLOR_BUFFER_BIT,U.NEAREST);else if(Qn)U.copyTexSubImage3D(ye,_e,De,it,wt+hn,Ue,Be,Ie,be);else U.copyTexSubImage2D(ye,_e,De,it,Ue,Be,Ie,be)}me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Qn)if(v.isDataTexture||v.isData3DTexture)U.texSubImage3D(ye,_e,De,it,wt,Ie,be,Me,xt,zt,ft.data);else if(F.isCompressedArrayTexture)U.compressedTexSubImage3D(ye,_e,De,it,wt,ft.width,ft.height,Me,xt,ft.data);else U.texSubImage3D(ye,_e,De,it,wt,Ie,be,Me,xt,zt,ft);else if(v.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,_e,De,it,Ie,be,xt,zt,ft.data);else if(v.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,_e,De,it,ft.width,ft.height,xt,ft.data);else U.texSubImage2D(U.TEXTURE_2D,_e,De,it,Ie,be,xt,zt,ft);if(me.pixelStorei(U.UNPACK_ROW_LENGTH,Jt),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut),me.pixelStorei(U.UNPACK_SKIP_PIXELS,mi),me.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),me.pixelStorei(U.UNPACK_SKIP_IMAGES,Ls),_e===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)U.generateMipmap(ye);me.unbindTexture()},this.initRenderTarget=function(v){if(We.get(v).__webglFramebuffer===void 0)Ve.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)Ve.setTextureCube(v,0);else if(v.isData3DTexture)Ve.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)Ve.setTexture2DArray(v,0);else Ve.setTexture2D(v,0);me.unbindTexture()},this.resetState=function(){Y=0,ne=0,H=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return uc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}var ef={type:"change"},Vc={type:"start"},nf={type:"end"},Eo=new rr,tf=new Pn,Sb=Math.cos(70*mc.DEG2RAD),jt=new X,xn=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wc=0.000001;class qc extends bo{constructor(e,t=null){super(e,t);if(this.state=bt.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Ot,this._lastTargetPosition=new X,this._quat=new Ot().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qr,this._sphericalDelta=new Qr,this._scale=1,this._panOffset=new X,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new X,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wb.bind(this),this._onPointerDown=Mb.bind(this),this._onPointerUp=Eb.bind(this),this._onContextMenu=Lb.bind(this),this._onMouseWheel=Rb.bind(this),this._onKeyDown=Cb.bind(this),this._onTouchStart=Pb.bind(this),this._onTouchMove=Ib.bind(this),this._onMouseDown=Tb.bind(this),this._onMouseMove=Ab.bind(this),this._interceptControlDown=Db.bind(this),this._interceptControlUp=Nb.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){if(this.state=bt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab")this.domElement.style.cursor=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ef),this.update(),this.state=bt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;if(jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===bt.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=xn;else if(n>Math.PI)n-=xn;if(i<-Math.PI)i+=xn;else if(i>Math.PI)i-=xn;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=jt.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new X(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(Eo.origin.copy(this.object.position),Eo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eo.direction))<Sb)this.object.lookAt(this.target);else tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eo.intersectPlane(tf,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Wc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wc||this._lastTargetPosition.distanceToSquared(this.target)>Wc)return this.dispatchEvent(ef),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return xn/60*this.autoRotateSpeed*e;else return xn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){if(this.screenSpacePanning===!0)jt.setFromMatrixColumn(t,1);else jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt);jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;jt.copy(i).sub(this.target);let s=jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);t=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);t=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);t=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);t=!0;break}if(t)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=0.5*(e.pageX+n.x),s=0.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=0.5*(e.pageX+t.x),i=0.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*0.5,a=(e.pageY+t.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];if(t===void 0)t=new Fe,this._pointerPositions[e.pointerId]=t;t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function Mb(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function wb(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Eb(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nf),this.state=bt.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Tb(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=bt.DOLLY;break;case Ni.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=bt.ROTATE}break;case Ni.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=bt.PAN}break;default:this.state=bt.NONE}if(this.state!==bt.NONE)this.dispatchEvent(Vc)}function Ab(e){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Rb(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE)return;e.preventDefault(),this.dispatchEvent(Vc),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(nf)}function Cb(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function Pb(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1){this.state=bt.NONE;break}this._handleTouchStartRotate(e),this.state=bt.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1){this.state=bt.NONE;break}this._handleTouchStartPan(e),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=bt.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}if(this.state!==bt.NONE)this.dispatchEvent(Vc)}function Ib(e){switch(this._trackPointer(e),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=bt.NONE}}function Lb(e){if(this.enabled===!1)return;e.preventDefault()}function Db(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Nb(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var To=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(t):o(e),r,a=WebAssembly.instantiate(s,{}).then(function(u){r=u.instance,r.exports.__wasm_call_ctors()});function o(u){var y=new Uint8Array(u.length);for(var E=0;E<u.length;++E){var M=u.charCodeAt(E);y[E]=M>96?M-97:M>64?M-39:M+4}var P=0;for(var E=0;E<u.length;++E)y[P++]=y[E]<60?i[y[E]]:(y[E]-60)*64+y[++E];return y.buffer.slice(0,P)}function l(u,y,E,M,P,C,m){var S=u.exports.sbrk,A=M+3&-4,D=S(A*P),L=S(C.length),G=new Uint8Array(u.exports.memory.buffer);G.set(C,L);var O=y(D,M,P,L,C.length);if(O==0&&m)m(D,A,P);if(E.set(G.subarray(D,D+M*P)),S(D-S(0)),O!=0)throw Error("Malformed buffer data: "+O)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],g=0;function _(u){var y={object:new Worker(u),pending:0,requests:{}};return y.object.onmessage=function(E){var M=E.data;y.pending-=M.count,y.requests[M.id][M.action](M.value),delete y.requests[M.id]},y}function b(u){var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+h.name+";"+l.toString()+h.toString(),E=new Blob([y],{type:"text/javascript"}),M=URL.createObjectURL(E);for(var P=p.length;P<u;++P)p[P]=_(M);for(var P=u;P<p.length;++P)p[P].object.postMessage({});p.length=u,URL.revokeObjectURL(M)}function R(u,y,E,M,P){var C=p[0];for(var m=1;m<p.length;++m)if(p[m].pending<C.pending)C=p[m];return new Promise(function(S,A){var D=new Uint8Array(E),L=++g;C.pending+=u,C.requests[L]={resolve:S,reject:A},C.object.postMessage({id:L,count:u,size:y,source:D,mode:M,filter:P},[D.buffer])})}function h(u){var y=u.data;self.ready.then(function(E){if(!y.id)return self.close();try{var M=new Uint8Array(y.count*y.size);l(E,E.exports[y.mode],M,y.count,y.size,y.source,E.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:M},[M.buffer])}catch(P){self.postMessage({id:y.id,count:y.count,action:"reject",value:P})}})}return{ready:a,supported:!0,useWorkers:function(u){b(u)},decodeVertexBuffer:function(u,y,E,M,P){l(r,r.exports.meshopt_decodeVertexBuffer,u,y,E,M,r.exports[c[P]])},decodeIndexBuffer:function(u,y,E,M){l(r,r.exports.meshopt_decodeIndexBuffer,u,y,E,M)},decodeIndexSequence:function(u,y,E,M){l(r,r.exports.meshopt_decodeIndexSequence,u,y,E,M)},decodeGltfBuffer:function(u,y,E,M,P,C){l(r,r.exports[f[P]],u,y,E,M,r.exports[c[C]])},decodeGltfBufferAsync:function(u,y,E,M,P){if(p.length>0)return R(u,y,E,f[M],c[P]);return a.then(function(){var C=new Uint8Array(u*y);return l(r,r.exports[f[M]],C,u,y,E,r.exports[c[P]]),C})}}}();var sf={id:"title",eye:[0.06,-2.5,1.5],at:[0.03,0.35,1.02],fov:54,ar:0.9},rf={id:"title",eye:[-0.66,-2.55,1.5],at:[-0.62,0.35,1.26],fov:50,ar:1.2},_s=[{id:"photo",name:"写真の位置",eye:[0.561,-6.824,1.482],at:[0.5,-0.2,1.1],fov:58,wide:33,ar:0.75,tour:1},{id:"near",name:"屋台の前",eye:[0.15,-2.75,1.55],at:[0.02,0.35,1.22],fov:50,ar:1,tour:1},{id:"food",name:"料理",eye:[-0.1,-0.42,1.5],at:[0.06,0.2,0.93],fov:46,ar:1,tour:1},{id:"cook",name:"焼き手",eye:[0.42,-0.42,1.5],at:[0.8,0.85,1.1],fov:44,ar:0.9,tour:1},{id:"sell",name:"売り手",eye:[-1,-0.6,1.52],at:[0.05,0.5,1.14],fov:46,ar:1,tour:1},{id:"buy",name:"お客さん",eye:[-1.75,-2.25,1.62],at:[0.15,-0.35,1.18],fov:46,ar:0.9,tour:1},{id:"back",name:"屋台の中から",eye:[-0.72,1.38,1.58],at:[0.42,-0.55,1.12],fov:56,ar:1,tour:1}],Xc=[[4,7.4,"「いらっしゃい」と道ゆく人に手をふる"],[11.4,15,"お代を受け取る"],[15.4,20.8,"ゲソ串を1本とって手わたす"],[21.6,27,"姿焼きを手わたす"],[32.4,38.6,"焼けた串を皿へ移す"],[40.4,43.4,"次のお客さんのお代を受け取る"],[44.2,49.6,"いか串を手わたす"],[50,52,"おじぎをして見送る"]];function af(){let e,t,n,i,s,r=!1,a=0,o=0,l=0,c=0,f=()=>{e=new(window.AudioContext||window.webkitAudioContext),t=e.createGain(),t.gain.value=0;let A=e.createDynamicsCompressor();t.connect(A).connect(e.destination);let D=s=e.createBuffer(1,e.sampleRate*4,e.sampleRate),L=D.getChannelData(0),G=0.5;for(let ne=0;ne<L.length;ne++){if(ne%220===0)G=G*0.86+Math.random()*0.14+(Math.random()<0.02?0.25:0);L[ne]=(Math.random()*2-1)*G}let O=e.createBufferSource();O.buffer=D,O.loop=!0;let B=e.createBiquadFilter();B.type="highpass",B.frequency.value=2600;let Y=e.createBiquadFilter();Y.type="lowpass",Y.frequency.value=9000,n=e.createGain(),n.gain.value=0,O.connect(B).connect(Y).connect(n).connect(t),O.start(),i=e.createGain(),i.gain.value=0.5,i.connect(t)},p=(A)=>{let D=e.currentTime+Math.random()*0.1,L=e.createBufferSource(),G=220+Math.random()*500|0,O=e.createBuffer(1,G,e.sampleRate),B=O.getChannelData(0);for(let H=0;H<G;H++)B[H]=(Math.random()*2-1)*Math.exp(-H/G*6);let Y=e.createGain();Y.gain.value=A;let ne=e.createBiquadFilter();ne.type="bandpass",ne.frequency.value=1800+Math.random()*3500,L.buffer=O,L.connect(ne).connect(Y).connect(t),L.start(D)},g=(A,D,L,G,O)=>{A.gain.setValueAtTime(0.0001,D),A.gain.exponentialRampToValueAtTime(L,D+G),A.gain.exponentialRampToValueAtTime(0.0001,D+G+O)},_=(A,D,L,G,O="sine",B=0,Y=t)=>{let ne=e.createOscillator(),H=e.createGain();if(ne.type=O,ne.frequency.setValueAtTime(A,D),B)ne.frequency.exponentialRampToValueAtTime(B,D+L);return g(H,D,G,0.006,L),ne.connect(H).connect(Y),ne.start(D),ne.stop(D+L+0.05),ne},b=(A,D,L,G,O="highpass",B=t)=>{let Y=e.createBufferSource(),ne=e.createGain(),H=e.createBiquadFilter();Y.buffer=s,H.type=O,H.frequency.value=G,g(ne,A,L,0.012,D),Y.connect(H).connect(ne).connect(B),Y.start(A,Math.random()*3),Y.stop(A+D+0.1)},R=(A,D,L=t)=>{_(150,A,0.34,D,"sine",52,L),b(A,0.07,D*0.5,700,"lowpass",L)},h=(A,D,L=t)=>{for(let[G,O]of[[2150,1],[3370,0.6],[4890,0.35]])_(G,A,0.16,D*O,"sine",0,L)},u=[587,659,784,880,988,1175,1319,1568],y={place:(A)=>{b(A,0.75,0.42,2400),b(A,0.18,0.25,900,"bandpass")},flip:(A)=>{b(A,0.5,0.32,2900),_(190,A,0.07,0.12,"triangle",120)},coin:(A)=>{_(2637,A,0.09,0.07),_(3520,A+0.07,0.28,0.07)},tick:(A)=>{_(1400,A,0.05,0.05,"triangle")},ready:(A)=>{_(988,A,0.1,0.09,"triangle"),_(1319,A+0.1,0.22,0.09,"triangle")},no:(A)=>{_(294,A,0.12,0.11,"triangle"),_(262,A+0.13,0.2,0.11,"triangle")},bag:(A)=>{[0,0.11,0.2,0.33].forEach((D,L)=>b(A+D,0.1,0.09+0.03*(L%2),4200))},good:(A,D=1)=>{let L=Math.min(D-1,5);_(u[L],A,0.16,0.13,"triangle"),_(u[L+2],A+0.09,0.3,0.13,"triangle")},ok:(A)=>_(523,A,0.16,0.1,"triangle"),bad:(A)=>{_(233,A,0.2,0.12,"sawtooth",208),_(196,A+0.2,0.38,0.13,"sawtooth",156)},life:(A)=>{b(A,0.35,0.22,500,"lowpass"),_(330,A,0.5,0.1,"triangle",110)},heal:(A)=>[0,2,4,5].forEach((D,L)=>_(u[D],A+L*0.09,0.3,0.1,"triangle")),bell:(A)=>{R(A,0.5),R(A+0.28,0.5),h(A+0.56,0.06),R(A+0.56,0.6)},end:(A)=>{[0,0.22,0.44].forEach((D)=>R(A+D,0.55)),[2,4,5,7].forEach((D,L)=>_(u[D],A+0.7+L*0.13,0.5,0.11,"triangle"))},fail:(A)=>{R(A,0.5),[5,3,2,0].forEach((D,L)=>_(u[D]/2,A+0.3+L*0.22,0.5,0.11,"triangle"))}},E=["5-545-32","3-23532-","5-675-54","2-3-2---"],M="x.xxx.x.",P="x-x-xx-x",C=(A,D,L)=>{let G=e.createOscillator(),O=e.createGain(),B=e.createOscillator(),Y=e.createGain();G.type="sine",G.frequency.setValueAtTime(A*0.97,D),G.frequency.exponentialRampToValueAtTime(A,D+0.05),B.frequency.value=5.8,Y.gain.value=A*0.012,B.connect(Y).connect(G.frequency),O.gain.setValueAtTime(0.0001,D),O.gain.exponentialRampToValueAtTime(0.055,D+0.04),O.gain.setValueAtTime(0.055,D+L*0.7),O.gain.exponentialRampToValueAtTime(0.0001,D+L),G.connect(O).connect(i),G.start(D),B.start(D),G.stop(D+L+0.02),B.stop(D+L+0.02),b(D,L*0.8,0.01,A*2,"bandpass",i)},m=(A)=>{let D=e.currentTime;if(l<D)l=D+0.06;while(l<D+0.25){let L=0.235-0.05*A,G=o%8,O=(o/8|0)%8,B=l+(G%2?0.02:0);if(M[G]==="x")R(B,G?0.09:0.17,i);if(P[G]==="x")h(B,0.007,i);if(O<4||O>5){let Y=E[O%4],ne=Y[G];if(ne!=="-"){let H=1;while(Y[G+H]==="-")H++;C(u[+ne]*(O>5?0.5:1),B,L*H*0.95)}}l+=L,o++}};return{get on(){return r},set(A){if(!e){if(!A)return;f()}r=A,e.resume(),t.gain.setTargetAtTime(A?1:0,e.currentTime,0.12)},hush(A){if(e&&r)t.gain.setTargetAtTime(A?0:1,e.currentTime,0.08)},fx(A,D){if(r)y[A]?.(e.currentTime+0.005,D)},update(A,D){if(!r)return;let L=1/(1+A*A*0.55),G=[12.4,48].some((O)=>D>O&&D<O+3.2)?1.9:1;if(n.gain.setTargetAtTime(0.2*L*G,e.currentTime,0.3),performance.now()>a)a=performance.now()+40+Math.random()*260,p(0.5*L*Math.random())},game(A,D,L){if(!r)return;if(n.gain.setTargetAtTime(L?0:0.012+0.026*A,e.currentTime,0.2),L)return;if(A&&performance.now()>a)a=performance.now()+(60+Math.random()*420)/Math.sqrt(A),p(0.28*Math.random());m(Math.max(0,Math.min(1,(D-3)/5)))}}}var bs=6;var jc=4;var Kt=[{id:"sugata",name:"姿焼",price:800,heat:1},{id:"geso",name:"ゲソ",price:800,heat:1.12},{id:"teri",name:"てり焼",price:700,heat:0.95}],Kc=[1000,500,100],Fb=[0.88,1,1.15,1.15,1,0.88],Ai={raw:0.55,good:0.8,over:1.06,burnt:1.28,coal:1.65},xs=[{name:"1日目",T:110,rate:0.125,gap:[11.2,7],size:[0.72,0.28,0],wait:48,just:0.3,big:0,odd:0},{name:"2日目",T:120,rate:0.13333333333333333,gap:[10.2,7],size:[0.52,0.38,0.1],wait:46,just:0.25,big:0.12,odd:0},{name:"3日目",T:130,rate:0.14285714285714285,gap:[10.4,7.1],size:[0.43,0.38,0.19],wait:50,just:0.18,big:0.14,odd:0.14}],Ub=[{want:[0],cash:1000},{want:[1],cash:800},{want:[0,2],cash:2000}],Wi=(e)=>e<Ai.raw?"raw":e<Ai.good?"under":e<=Ai.over?"good":e<Ai.burnt?"over":"burnt",Hi=(e)=>{let t=e.map(Wi);return t.includes("burnt")?"burnt":t.includes("raw")?"raw":t.every((n)=>n==="good")?"good":t.includes("over")?"over":"under"},ia=(e)=>e.reduce((t,n)=>t+n,0),of=(e)=>ia(e.map((t)=>Kt[t].price)),Ao=(e)=>Kc.flatMap((t)=>{let n=e/t|0;return e-=n*t,Array(n).fill(t)});function Ob(e,t,n){let i=Math.ceil(e/1000)*1000,s=n();if(s<t.just||i===e)return e;if(s<t.just+t.big&&Ao(5000-e).length<=6)return 5000;if(s>1-t.odd&&e%1000!==500)return e+500;return i}function kb(e,t){let n=[e];for(let i of[-100,100,700,-700,800,-800,200].map((s)=>[t(),s]).sort((s,r)=>s[0]-r[0]))if(n.length<3&&e+i[1]>=600&&!n.includes(e+i[1]))n.push(e+i[1]);return n.sort((i,s)=>i-s)}function lf(e,t=Math.random){let n=xs[e],i={day:e,t:0,sel:0,slots:Array(6).fill(null),queue:[],stock:[],life:5,money:0,combo:0,best:0,over:null,closing:!1,events:[],n:{sold:0,guests:0,good:0,raw:0,burnt:0,tired:0,full:0,short:0,much:0,slip:0,waste:0}},s=0,r=0,a=2,o=0,l=(h,u={})=>i.events.push({type:h,...u}),c=(h)=>{if(i.life--,i.combo=0,l("life",{why:h,life:i.life}),i.life<=0&&!i.over)i.over="fail",l("over",{ok:!1})},f=(h)=>i.queue.splice(i.queue.indexOf(h),1),p=(h,u)=>h.want.findIndex((y,E)=>y===u&&!h.got[E]),g=(h)=>h.got.every(Boolean);i.cur=()=>{let h=i.queue[0];return h&&h.eta<=0?h:null},i.doing=()=>{let h=i.cur();return!h?"":h.st==="order"?g(h)?"pack":"cook":h.t>0?"busy":h.st},i.need=()=>{let h=Kt.map(()=>0);for(let u of i.queue)if(u.eta<=0)u.want.forEach((y,E)=>u.got[E]||h[y]++);for(let u of[...i.slots,...i.stock])if(u)h[u.kind]--;return h};let _=(h,u,y)=>{let E=p(h,u.kind);h.got[E]=u,l("fill",{c:h,j:E,x:u,from:y,full:g(h)})};i.pick=(h)=>{if(Kt[h])i.sel=h},i.tap=(h)=>{if(i.over)return;let u=i.slots[h];if(!u)return i.slots[h]={id:++s,kind:i.sel,d:[0,0],side:0,t:0},l("place",{i:h,kind:i.sel}),"place";if(!u.side)return u.side=1,l("flip",{i:h,q:Wi(u.d[0])}),"flip";if(Math.max(...u.d)>=Ai.coal)return i.drop(h);let y=i.cur();if(y?.st==="order"&&p(y,u.kind)>=0)return i.slots[h]=null,l("lift",{i:h,x:u,q:Hi(u.d)}),_(y,u,{slot:h}),"fill";if(i.stock.length<4)return i.slots[h]=null,i.stock.push(u),l("lift",{i:h,x:u,q:Hi(u.d)}),l("stock",{i:h,x:u}),"stock";return l("wait",{i:h}),"wait"};let b=(h)=>(i.n.waste++,i.money-=200,l("waste",h),"waste");i.drop=(h)=>{let u=i.slots[h];if(!u||i.over)return;return i.slots[h]=null,b({i:h,x:u})},i.toss=(h)=>{let u=i.stock[h];if(!u||i.over)return;return i.stock.splice(h,1),b({x:u})},i.undo=(h)=>{let u=i.cur(),y=u?.got[h];if(!y||u.st!=="order"||i.over)return;return u.got[h]=null,b({x:y})},i.pack=(h)=>{let u=i.cur();if(i.over||i.doing()!=="pack")return;if(u.want.length>1!==!!h)return u.wait=Math.max(1,u.wait-3),i.n.slip++,l("nopack",{c:u,bag:h}),"no";let y=u.got.map((M)=>Hi(M.d)),E=y.find((M)=>M==="raw"||M==="burnt");if(l("hand",{c:u,bag:!!h,bad:E,q:y}),E)return f(u),i.n[E]++,c(E),E;return u.st="price",u.t=0.5,u.total=of(u.want),u.opts=kb(u.total,t),"hand"},i.price=(h)=>{let u=i.cur();if(i.over||i.doing()!=="price"||u.no.includes(h))return;if(h!==u.total)return u.no.push(h),u.slip=1,i.combo=0,i.n.slip++,l("noprice",{c:u,v:h}),"no";return u.st="pay",u.t=1,l("price",{c:u}),"pay"},i.coin=(h)=>{let u=i.cur();if(i.over||i.doing()!=="change"||u.hand.length>=14)return;return u.hand.push(h),u.hand.sort((y,E)=>E-y),l("coin",{c:u,v:h}),"coin"},i.back=()=>{let h=i.cur();if(i.doing()!=="change"||!h.hand.length)return;return h.hand=[],l("back",{c:h}),"back"},i.change=()=>{let h=i.cur();if(i.over||i.doing()!=="change")return;let u=ia(h.hand)-(h.cash-h.total);if(!h.hand.length)return l("nochange",{c:h}),"no";if(u<0)return h.slip=1,i.n.short++,R(h,u),c("short"),"short";if(u>0)h.slip=1,i.n.much++,i.money-=u,i.combo=0;return R(h,u),u?"much":"done"};let R=(h,u=0)=>{let y=0,E=h.got.map((P)=>Hi(P.d)),M=[];f(h),i.money+=h.total,i.n.sold+=E.length,i.n.guests++;for(let P of E)if(P==="good"){if(i.n.good++,!h.slip){if(i.combo++,i.best=Math.max(i.best,i.combo),y+=100+Math.min(i.combo-1,10)*10,i.combo%8===0)M.push(1)}}else i.combo=0;i.money+=y,l("done",{c:h,d:u,tip:y,q:E,combo:i.combo});for(let P of M)if(i.life<5)i.life++,l("heal",{life:i.life})};return i.step=(h)=>{if(i.over)return;i.t+=h,i.slots.forEach((y,E)=>{if(y)y.t+=h,y.d[y.side]=Math.min(2,y.d[y.side]+h*n.rate*Fb[E]*Kt[y.kind].heat)});for(let y of[...i.queue]){if(y.eta>0){y.eta-=h;continue}if(y.st!=="order")continue;if(y.wait-=h,y.wait<=0){f(y);for(let E of y.got)if(E)if(i.stock.length<4)i.stock.push(E),l("stock",{x:E});else l("gone",{x:E});if(i.n.tired++,l("tired",{c:y}),c("tired"),i.over)return}}if(i.t>=n.T&&!i.closing)i.closing=!0,l("closing");if(!i.closing&&(a-=h)<=0){let y=Math.min(1,i.t/n.T*1.15);if(a=(n.gap[0]+(n.gap[1]-n.gap[0])*y)*(0.65+0.7*t()),i.queue.length>=8){if(i.n.full++,l("full"),c("full"),a+=5,i.over)return}else{let E=e?null:Ub[r],M=t(),P=M<n.size[0]?1:M<n.size[0]+n.size[1]?2:3,C=E?[...E.want]:Array.from({length:P},()=>t()*Kt.length|0).sort(),m=of(C);r++;let S={id:++s,want:C,got:C.map(()=>null),st:"order",t:0,no:[],hand:[],slip:0,total:m,cash:E?E.cash:Ob(m,n,t),wait:n.wait,max:n.wait,eta:2.2};i.queue.push(S),l("come",{c:S})}}let u=i.cur();if(u){if(u.t>0&&(u.t-=h)<=0&&u.st==="pay")if(u.cash===u.total)l("paid",{c:u,just:!0}),R(u);else u.st="change",u.t=0,l("paid",{c:u});else if(u.st==="order"&&(o-=h)<=0){let y=i.stock.findIndex((E)=>p(u,E.kind)>=0);if(y>=0)o=0.35,_(u,i.stock.splice(y,1)[0],{stock:y})}}if(i.closing&&!i.queue.length)i.over="ok",l("over",{ok:!0})},i.clock=()=>{let h=1080+Math.min(1,i.t/n.T)*180;return`${h/60|0}:${String(h%60|0).padStart(2,"0")}`},i}var je=(e)=>document.getElementById(e),li=(e,t,n)=>Math.min(n,Math.max(t,e)),Co=(e)=>e*e*(3-2*e),Yc=(e,t,n)=>Co(li((e-t)/(n-t),0,1)),ur=(e)=>(e<0?"−":"")+"¥"+Math.abs(e).toLocaleString("ja-JP"),cf=[[0.4,-0.86],[0.76,-1.32],[0.1,-1.42],[1.2,-1.66],[0.46,-1.92],[-0.2,-2],[0.94,-2.3],[1.62,-2.24]],Jc=[[1.04,-0.9],[-0.16,-0.92]],Bb=(e)=>{let t=li((innerWidth/innerHeight-0.55)/0.95,0,1);return[(cf[e][0]-0.5)*(1+0.62*t)+0.5+(e?0.05*t:0),cf[e][1]]},Vi={good:["うまい！","ちょうどいい！","これは絶品！","香ばしい！"],under:["少し早いかな…","もう少し焼いてほしいな"],over:["ちょっと焼きすぎかな","少しかたいかな…"],raw:["生だよ、これ！","まだ生じゃないか！"],burnt:["こげてるよ！","真っ黒じゃないか！"],tired:["もう待てない！","いつまで待たせるんだ"],short:["お釣りが足りないよ！","あれ、少ないよ！"],much:["あれ、多くない？"],noprice:["えっ、ちがうんじゃない？","あれ、合ってる？"],full:["並びすぎ、やめとこう"]},zb={raw:"生焼けのクレーム",burnt:"焼きすぎのクレーム",tired:"待ちくたびれて帰った",full:"行列があふれて帰った",short:"お釣りが足りないクレーム"},Zc=(e)=>`<svg class="ki" viewBox="0 0 44 24" aria-hidden="true"><use href="#k${e}"/></svg>`,Ro={good:"ちょうどいい",under:"少し早い",over:"少し焼きすぎ",raw:"生",burnt:"焦げ"},hf={good:"◎",under:"○",over:"○",raw:"生",burnt:"焦"},uf=(e)=>Kt.map((t,n)=>[t.name,e.filter((i)=>i===n).length]).filter((t)=>t[1]).map((t)=>t[0]+(e.length>1?`${t[1]}本`:"")).join("と"),Gb={raw:"生",under:"まだ",over:"急げ",burnt:"焦げ"},df=(e)=>{let t=li((e-0.55)/0.95,0,1),n=(i,s)=>i.map((r,a)=>r+(s[a]-r)*t);return{eye:n([0.67,1.6,1.74],[0.6,1.42,1.69]),at:n([0.64,0.1,1.06],[0.52,0.1,1]),fov:68-4*t}};function ff(e){let{root:t,over:n,cam:i,AN:s,AD:r,actors:a,props:o,lods:l,squid:c,mkActor:f,B:p,calm:g,coarse:_,snd:b,onEnd:R}=e,h=s.game,u=h.fps,y=X,E=(d,w,N)=>N.set(r[d+w*4]/32767,r[d+w*4+1]/32767,r[d+w*4+2]/32767,r[d+w*4+3]/32767),M=new Ot,P=new Ot,C=new y,m=new y,S=new y,A=new Ot,D=new Je,L=new Je,G=new y(1,1,1),O=s.bones.map((d,w)=>/_r$/.test(d)&&!/thigh|calf|foot|ball|eye/.test(d)?w:-1).filter((d)=>d>=0),B=(d)=>d[Math.random()*d.length|0];class Y{constructor(d,w){this.a=d,this.bones=d.bones,this.clips=w,this.q0=d.bones.map(()=>new Ot),this.p0=new y,this.pel=d.bones[s.bones.indexOf("pelvis")],this.k=1,this.carry=0,this.c=null}play(d,w=0.25,N=1,z){if(this.c===d&&!z){this.sp=N;return}if(this.c)this.bones.forEach((k,Z)=>this.q0[Z].copy(k.quaternion)),this.p0.copy(this.pel.position);this.k=this.c&&w?0:1,this.fade=w,this.c=d,this.t=0,this.sp=N}step(d){let w=this.clips[this.c];if(!w)return;this.t+=d*this.sp,this.k=Math.min(1,this.k+d/(this.fade||1));let N=0,z=0,k=0;if(w.n>1){let Ee=w.loop?this.t/w.T*w.n:Math.min(this.t/w.T,1)*(w.n-1);if(N=Math.floor(Ee),k=Ee-N,w.loop)N%=w.n,z=(N+1)%w.n;else z=Math.min(N+1,w.n-1)}let Z=Co(this.k),ue=this.carry>0&&this.clips[this.hk||"hold"];if(this.bones.forEach((Ee,yt)=>{let Oe=w.rot[yt*2];if(w.rot[yt*2+1])E(Oe,N,M),E(Oe,z,P),M.slerp(P,k);else E(Oe,0,M);Ee.quaternion.copy(M).normalize()}),ue)for(let Ee of O)E(ue.rot[Ee*2],0,M),this.bones[Ee].quaternion.slerp(M.normalize(),this.carry);if(Z<1)this.bones.forEach((Ee,yt)=>{M.copy(Ee.quaternion),Ee.quaternion.copy(this.q0[yt]).slerp(M,Z)});let Se=(Ee,yt)=>r[w.pos+Ee*3+yt]/32767*16;if(this.pel.position.set(Se(N,0)+(Se(z,0)-Se(N,0))*k,Se(N,1)+(Se(z,1)-Se(N,1))*k,Se(N,2)+(Se(z,2)-Se(N,2))*k),Z<1)this.pel.position.lerpVectors(this.p0,m.copy(this.pel.position),Z)}}let ne={};for(let[d,w]of Object.entries(h.grip))ne[d]={i:s.bones.indexOf(w.bone),m:new Je().compose(new y(...w.x.slice(0,3)),new Ot(...w.x.slice(3)).normalize(),G)};let H=new Je().makeRotationZ(Math.PI).multiply(new Je().makeTranslation(0,-h.hold,0.0005)),oe=(d,w,N)=>{let z=d.bones[ne[w].i];if(z.updateWorldMatrix(!0,!1),D.copy(t.matrixWorld).invert().multiply(z.matrixWorld).multiply(ne[w].m),N)D.multiply(H);return D},te=0.0135,re=[],Pe=[],Re=[],ae=new Dn,he=(d,w,N)=>{let z=d.find((k)=>!k.on&&(!N||N(k)));if(!z)z=w(),t.add(z.g),d.push(z);return z.on=z.g.visible=!0,z.fly=z.hold=null,z},Te=(d)=>{d.on=d.g.visible=!1,d.fly=d.hold=null},ze=(d)=>{let w=he(re,()=>{let N={uD:{value:new Fe},uK:{value:0}},z=new Ln,k=new Nt(c.geo[0],c.mat(N)),Z=new Nt(c.stick,c.stickMat);return k.position.z=Z.position.z=-te,k.castShadow=k.receiveShadow=Z.castShadow=!0,z.add(k,Z),{g:z,u:N,b:k}});return w.b.geometry=c.geo[d],w.kind=d,w.spin=0,w.turned=0,w},Ge=()=>he(Pe,()=>({g:o.shopbag.clone()})),Le=(d)=>he(Re,()=>{let w=o[{1000:"bill",5000:"bill5",500:"coin5",100:"coin1"}[d]].clone();if(d<1000)w.scale.setScalar(1.5);return{g:w,v:d}},(w)=>w.v===d),pt=(d,w)=>{let N=w[0]*0.7+w[1]*0.6;d.u.uD.value.set(w[0]+0.3*Math.min(1,w[1]),w[1]+0.34*Math.min(1,w[0])),d.u.uK.value=Yc(N,0.15,0.95)},tt=(d,w)=>{if(d.fly){let N=d.fly;N.t+=w;let z=Co(li(N.t/N.T,0,1));if(N.to(m,P),d.g.position.lerpVectors(N.p,m,z),d.g.position.z+=Math.sin(Math.PI*z)*N.h,d.g.quaternion.copy(N.q).slerp(P,z),N.t>=N.T)d.fly=null,N.then?.()}else if(d.hold)d.hold(d.g.position,d.g.quaternion)},Ke=(d,w,N,z,k)=>{d.fly={t:0,T:w,h:N,p:d.g.position.clone(),q:d.g.quaternion.clone(),to:z,then:k},d.hold=null},gt=(d,w,N,z,k)=>Ke(d,w,N,z,()=>{d.hold=z,k?.()}),ct=(d,w)=>(N,z)=>{oe(d,w,!0).decompose(N,z,C)},At=(d,w,N,z=0,k=0)=>(Z,ue)=>{Z.set(d,w,N),ue.setFromEuler(ae.set(0,z,k))},It=(d,w,N)=>(z,k)=>{oe(d,w).decompose(z,k,C),k.setFromEuler(ae.set(0,0,N()))},Vt=(d,w,N)=>(z,k)=>{let Z=(w-(N-1)/2)*0.052;A.setFromEuler(ae.set(Math.PI/2+(w%2?0.16:-0.1),0,0)),k.setFromAxisAngle(S.set(0,1,0),Z*5.2).multiply(A),k.premultiply(d.g.quaternion),z.set(Z,w%2?0.012:-0.008,-0.19).applyQuaternion(d.g.quaternion).add(d.g.position)},vn=new Je().makeRotationZ(Math.PI/2).premultiply(new Je().makeTranslation(0,0.03,0)),Rt=(d,w,N)=>(z,k)=>{L.copy(oe(d,w)).multiply(vn),L.decompose(z,k,C),z.z+=0.004*N,z.x+=0.01*N},Bt=(d)=>[h.slot[d],h.sy,h.sz+te],nn=[0.05,-0.03,0.02,-0.02,0.04,-0.05],Yt=(d)=>[0.735+0.07*d,0.215,0.958+te],yn=(d)=>[0.4+0.074*d,0.215,0.962+te],U=[],mt,rt,ht,me,Mt={guest1:"#33506e",guest2:"#6d4a2f",guest3:"#3b4a3c",guest4:"#5b3346",guest5:"#5a4a78",guest6:"#c9a13b"},We=()=>{if(U.length)return;for(let w=0;w<2;w++)for(let N of Object.keys(l)){let z=f(N),k=w?Mt[N]:null;for(let ue of l[N]){let Se=ue.mat;if(k&&/knit|parka|coat|hood|shirt/.test(ue.name)&&!Se.map)Se=Se.clone(),Se.onBeforeCompile=ue.mat.onBeforeCompile,Se.customProgramCacheKey=ue.mat.customProgramCacheKey,Se.color.set(k);let Ee=new us(ue.geo,Se);Ee.bind(z.sk,new Je),Ee.frustumCulled=!1,Ee.castShadow=/knit|parka|coat|hood|shirt|pants|skin/.test(ue.name),Ee.receiveShadow=!/lash|brow|hair|eye|lens/.test(ue.name),z.g.add(Ee)}z.g.visible=!1;let Z=new Y(z,h.clips[N]);U.push(Object.assign(Z,{g:z.g,free:!0,h:z.tall||1.66}))}U.sort(()=>Math.random()-0.5),mt=Object.assign(new Y(a.woman,h.clips.woman),{g:{position:new y(0.26,0.34,0)},h:1.2}),rt=new Y(a.cook,h.clips.cook),ht=new Y(f("cook"),h.clips.me);let d=new Set(O);for(let w of[...a.cook.g.children]){if(!w.isSkinnedMesh)continue;let N=w.geometry,z=N.attributes.skinIndex,k=N.attributes.skinWeight,Z=z.count,ue=new Uint8Array(Z),Se=N.index.array,Ee=[];for(let ke=0;ke<Z;ke++){let lt=0;for(let Ht=0;Ht<4;Ht++)if(d.has(z.array[ke*4+Ht]))lt+=k.array[ke*4+Ht];ue[ke]=lt>115||N.attributes.position.array[ke*3]<-0.05&&/samue$|shirt/.test(w.material.name)&&N.attributes.position.array[ke*3+2]>1.05}for(let ke=0;ke<Se.length;ke+=3)if(ue[Se[ke]]&&ue[Se[ke+1]]&&ue[Se[ke+2]])Ee.push(Se[ke],Se[ke+1],Se[ke+2]);if(Ee.length<90)continue;let yt=new fn;for(let ke in N.attributes)yt.setAttribute(ke,N.attributes[ke]);yt.setIndex(Ee);let Oe=new us(yt,w.material);Oe.bind(ht.a.sk,new Je),Oe.frustumCulled=!1,Oe.castShadow=Oe.receiveShadow=!0,ht.a.g.add(Oe)}me=o.tongs.clone(),t.add(me),ht.a.g.visible=me.visible=!1},Ve=(d,w,N)=>{let z=(w-d.rotation.z)%(2*Math.PI);if(z>Math.PI)z-=2*Math.PI;if(z<-Math.PI)z+=2*Math.PI;d.rotation.z+=z*Math.min(1,N)},Lt=(d,w,N,z,k)=>{let Z=w-d.g.position.x,ue=N-d.g.position.y,Se=Math.hypot(Z,ue);if(Se<0.03)return d.v=0,!0;d.v=Math.min(z,(d.v||0)+3.2*k,0.35+Se*2.6);let Ee=Math.min(Se,d.v*k);return d.g.position.x+=Z/Se*Ee,d.g.position.y+=ue/Se*Ee,Ve(d.g,Math.atan2(Z,-ue),k*9),d.play("walk",0.22,li(d.v/1.2,0.45,1.6)),!1},T=(d,w="queue")=>{let N=U.find((k)=>k.free);if(!N)return null;U.splice(U.indexOf(N),1),U.push(N);let z=Math.random()<0.5?-1:1;return Object.assign(N,{free:!1,c:d,st:w,sd:z,carry:0,sq:null,bag:null,act:null,v:1.4,tm:0,next:null}),N.c=null,N.g.visible=!0,N.g.position.set(0.5+z*(4.6+Math.random()*0.5),-2.55-Math.random()*0.5,0),N.g.rotation.z=Math.atan2(-z,0.2),N.play("walk",0),N},x=(d)=>{let w=Jc.map(([z,k])=>U.filter((Z)=>Z!==d&&!Z.free&&Z.to&&/side|react/.test(Z.st)&&Math.hypot(Z.to[0]-z,Z.to[1]-k)<0.3).length),N=w[0]===w[1]?mr++%2:w[0]<w[1]?0:1;return[Jc[N][0]+(N?-1:1)*0.5*w[N],Jc[N][1]-0.12*w[N]]},W=(d)=>Math.PI+Math.atan2(d.g.position.x-0.3,1.1-d.g.position.y)*0.55,le=(d)=>{if(d.sq)Te(d.sq);if(d.bag)d.bag.in.forEach(Te),Te(d.bag);d.sq=d.bag=null},se=(d,w)=>{d.tm+=w;let N=d.g,z=(k,Z)=>{if(d.st=k,d.tm=0,Z)d.play(Z,0.22,1,!0)};if(d.st==="queue"){let k=j.queue.indexOf(d.who),Z=Bb(li(k+(U.some((ue)=>!ue.free&&ue.st==="desk")?1:0),0,7));if(k>=0&&Lt(d,Z[0],Z[1],d.who.eta>0?1.75:1.15,w)){if(Ve(N,W(d),w*7),!d.asked&&!k&&d.who.eta<=0)d.asked=!0,Zn(d,`${uf(d.who.want)}ください`,"",2.6);if(d.act)d.play(d.act,0.22);else d.play(d.who.st==="order"&&d.who.wait/d.who.max<0.42?"imp":"idle",0.35)}}else if(d.st==="desk")Ve(N,W(d),w*9),d.play(d.act||"idle",0.24);else if(d.st==="side"){if(Lt(d,d.to[0],d.to[1],1.5,w)||d.tm>1.6)z("react",d.mood),Zn(d,d.line,d.mood==="angry"?"bad":d.mood==="happy"?"good":"")}else if(d.st==="react"){if(Ve(N,W(d),w*8),d.tm>(d.mood==="angry"?2.4:d.mood==="happy"?2.1:1.3))z("leave")}else if(d.st==="peek"){if(Lt(d,d.to[0],d.to[1],1.5,w)){if(Ve(N,W(d),w*8),d.play("idle",0.3),!d.next)d.next=1,Zn(d,Vi.full[0],"bad"),d.tm=0;if(d.tm>1.4)d.st="leave"}}else if(d.st==="leave"){if(Lt(d,0.5+d.sd*5.4,-2.9,1.3,w))d.free=!0,N.visible=!1,le(d)}else if(d.st==="pass"){if(Lt(d,0.5-d.sd*5.6,d.lane,1.1,w))d.free=!0,N.visible=!1}d.hk=d.bag?"bagh":"hold",d.carry+=((d.bag||d.sq&&d.st!=="react"?1:0)-d.carry)*Math.min(1,w*8),d.step(w)},de=je("game"),pe=je("heads"),J=[],Q={w:1,h:1},j=null,Ne=!1,I=!1,ee=[],ie={},ce=new Map,xe=0,ve=0,Ae=0,fe=0,Xe=0,Ce=[],ge=0,Ye=0,dt=null,sn=0,Gn=-1,pi=[],Jn=[],pr="",Ct={},Ts=4,As="",mr=0,Rs=(d)=>{let w=innerWidth,N=innerHeight,z=je("dock").getBoundingClientRect(),k=(yt,Oe)=>(C.copy(p(yt,Oe,h.sz)).project(d),[(C.x*0.5+0.5)*w,(-C.y*0.5+0.5)*N]),Z=k(h.slot[0],0.795),ue=k(h.slot[5],0.795),Se=Math.abs(ue[0]-Z[0])/10,Ee=w>N?[Math.max(0,z.right+10-(Math.min(Z[0],k(h.slot[0],0.42)[0])-Se/2)),0]:[0,Math.max(0,Math.max(Z[1],ue[1])+66+8-z.top)];return de.style.setProperty("--gt",N-k(h.slot[2],0.42)[1]+Ee[1]+"px"),Ee},gn=(d,w,N)=>(C.copy(p(d,w,N)).project(i),[(C.x*0.5+0.5)*Q.w,(-C.y*0.5+0.5)*Q.h,C.z]),Cs=(d,w,N,z)=>{let k=0,Z=!1,ue=()=>{clearTimeout(k),d.classList.remove("hold")};d.addEventListener("pointerdown",(Se)=>{if(Se.button)return;if(Se.preventDefault(),Z=!1,ue(),w())d.classList.add("hold"),k=setTimeout(()=>{Z=!0,ue(),z()},650);else Z=!0,N()}),d.addEventListener("pointerup",(Se)=>{if(Se.button)return;if(ue(),!Z)N();Z=!0}),d.addEventListener("pointercancel",()=>{ue(),Z=!0}),d.addEventListener("pointerleave",ue),d.addEventListener("contextmenu",(Se)=>{if(Se.preventDefault(),Se.pointerType==="mouse")ue(),Z=!0,z()}),d.addEventListener("click",(Se)=>{if(Se.detail===0)N()})},Hn=()=>Ne&&!I&&j&&!j.over,gr=(d)=>{if(Hn())j.tap(d),Be()},_r=(d)=>{if(Hn())j.drop(d),Be()};for(let d=0;d<bs;d++){let w=document.createElement("button");w.className="slot",w.innerHTML=`<i class="key">${d+1}</i><span class="tag"></span><span class="bar"><i class="mk"></i></span><span class="f1"></span>`,J.push({b:w,tag:w.querySelector(".tag"),bar:w.querySelector(".bar"),mk:w.querySelector(".mk"),f1:w.querySelector(".f1"),s:"",x:-1}),je("slots").append(w),Cs(w,()=>j?.slots[d],()=>gr(d),()=>_r(d))}let Zn=(d,w,N="",z=1.9)=>{let k=document.createElement("p");k.className="say "+N,k.textContent=w,pe.append(k),Jn.push({e:k,p:d,t:0,T:z})},Ps=(d,w,N)=>{let z=document.createElement("b");z.className="pop "+N,z.textContent=w;let k=gn(...d.length?d:[h.slot[d],h.sy-0.02,h.sz+0.1]);z.style.left=k[0]+"px",z.style.top=k[1]+"px",pe.append(z),setTimeout(()=>z.remove(),950)},br=0,Sn=(d,w="",N=2.2)=>{let z=je("note");z.textContent=d,z.className="on "+w,br=N},Is=()=>{let d=je("lan");d.setAttribute("aria-label",`評判の提灯 のこり${j.life}`),[...d.children].forEach((w,N)=>w.classList.toggle("off",N>=j.life))},v=(d,w)=>ee.push({t:d,fn:w}),F=(d,w)=>{let N=++fe,z=(k,Z,ue)=>v(k,()=>{if(fe===N)ht.play(Z,ue)});if(ht.play("press"+d,0.1),ve=w==="place"?0.42:0.72,w!=="place"){if(z(0.11,"lift"+d,0.12),w==="flip")z(0.31,"press"+d,0.13)}},K=(d)=>{if(rt.c==="idle"||d==="no")rt.play(d,0.25,1,!0),Ae=d==="no"?1.7:1.3},q=(...d)=>Ce.push(...d),V=(d,w,N=0.18)=>{mt.play(d,N,1,!0),xe=w},_e=(d,w,N)=>{d.st="side",d.act=null,d.tm=0,d.to=x(d),d.mood=w,d.line=N},Ie=(d)=>d<1000?Ao(d).slice(0,3):d===5000?[5000]:Ao(d).slice(0,4),be=(d,w,N,z)=>Ie(N).forEach((k,Z)=>{let ue=Le(k);d(Z)(ue.g.position,ue.g.quaternion),ue.hold=d(Z),v(0.24+Z*0.05,()=>gt(ue,0.2,0.03,w(Z),()=>v(0.22,()=>{if(Te(ue),!Z)z?.()})))}),Me=(d,w,N)=>{let z=d.c,k=()=>{if(w.act=null,d.bad)_e(w,"angry",B(Vi[d.bad])),b.fx("bad"),K("no"),v(0.7,()=>V("bow",1.9,0.3))};if(!d.bag){let ue=N[0];q(()=>(V("take",1),gt(ue,0.3,0.1,ct(mt,"give")),0.32),()=>(V("give",0.8,0.28),w.act="reach",0.3),()=>(gt(ue,0.18,0.02,ct(w,"eat")),w.sq=ue,0.24),()=>(k(),0.05));return}let Z=Ge();Z.in=N,Z.g.visible=!1,q(()=>(V("bag",2),b.fx("bag"),v(0.14,()=>{Z.hold=It(mt,"wl",()=>0.2),Z.g.visible=!0}),N.forEach((ue,Se)=>v(0.2+Se*0.13,()=>gt(ue,0.26,0.16,Vt(Z,Se,N.length)))),0.46+0.13*N.length),()=>(V("bagout",0.9,0.26),w.act="reach",0.3),()=>(gt(Z,0.2,0.02,It(w,"gr",()=>w.g.rotation.z+Math.PI/2)),w.bag=Z,0.24),()=>(k(),0.05))},Ue=(d)=>{let w=T(d);if(!w)return;w.who=d,w.asked=!1;let N=document.createElement("div");N.className="req",N.innerHTML=`<i class="ring"></i>${d.want.map(Zc).join("")}`,pe.append(N),pi.push({b:N,c:d,p:w,v:-1,r:N.firstChild,k:[...N.children].slice(1)})},Be=()=>{for(let d of j.events.splice(0))xt(d)},nt=()=>j.stock.forEach((d,w)=>{let N=ce.get(d.id);if(N&&N.rack!==w)N.rack=w,Ke(N,0.36,N.fly?0.1:0.05,At(...Yt(w),N.turned?Math.PI:0,0.05*(w-1)))}),De=(d)=>{let w=ce.get(d.id);return ce.delete(d.id),w},it={good:"いい焼き色！",under:"少し早い",over:"焼きすぎ気味",raw:"まだ生！",burnt:"こげてる！"},wt=(d)=>d==="good"?"good":d==="raw"||d==="burnt"?"bad":"",ft=(d)=>U.find((w)=>!w.free&&w.who===d),xt=(d)=>{if(d.type==="place"){let w=ze(d.kind),[N,z,k]=Bt(d.i);ce.set(j.slots[d.i].id,w),ie[d.i]=w,w.rack=-1,w.g.position.set(N+0.05,z+0.42,k+0.2),w.g.quaternion.identity(),pt(w,[0,0]),Ke(w,g?0.01:0.24,0.02,At(N,z,k,0,nn[d.i]),()=>{b.fx("place"),Jt(d.i,1)}),F(d.i,"place"),Ct.place=1}else if(d.type==="flip"){let w=ie[d.i];w.spin=0.001,F(d.i,"flip"),v(0.3,()=>{b.fx("flip"),Jt(d.i,0.8)}),Ps(d.i,{good:"いい焼き色！",under:"まあまあ",over:"焼きすぎ気味",raw:"まだ生！",burnt:"こげた！"}[d.q],wt(d.q)),Ct.flip=1}else if(d.type==="lift"){if(delete ie[d.i],F(d.i,"lift"),Ps(d.i,it[d.q],wt(d.q)),b.fx(d.q==="good"?"good":"ok",1),d.q==="good")K("nod");Ct.take=1}else if(d.type==="stock"){if(nt(),!Ct.stock)Ct.stock=1,Sn(`注文にない分は皿へ（${jc}本まで）`,"",3)}else if(d.type==="fill"){let w=ce.get(d.x.id);if(w.rack=-1,Ke(w,0.36,0.1,At(...yn(d.j),w.turned?Math.PI:0,0.04*(1-d.j))),nt(),d.full)b.fx("ready")}else if(d.type==="wait")Sn("皿がいっぱい。いらない分は長押しで捨てられます","bad",2);else if(d.type==="gone"){let w=De(d.x);if(w)Te(w)}else if(d.type==="waste"){let w=De(d.x);if(d.i!==void 0)delete ie[d.i],F(d.i,"lift");let N=w.g.position;Ps([N.x,N.y,N.z+0.08],"捨てた −¥200","bad"),Ke(w,0.4,0.18,At(N.x+0.1,1.35,0.85,2),()=>Te(w)),nt(),b.fx("ok"),zt()}else if(d.type==="nopack"){let w=ft(d.c);if(w)Zn(w,d.bag?"1本だし、袋はいらないよ":"袋に入れてほしいな","bad");b.fx("no")}else if(d.type==="hand"){let w=ft(d.c),N=d.c.got.map(De);if(!w){N.forEach((z)=>z&&Te(z));return}if(Ct[d.bag?"bag":"bare"]=1,d.bad)w.who=null,w.st="desk";Me(d,w,N)}else if(d.type==="noprice"){let w=ft(d.c);if(w)Zn(w,B(Vi.noprice),"bad");b.fx("no"),je("combo").classList.remove("on")}else if(d.type==="price"){Ct.price=1;let w=ft(d.c);if(!w)return;q(()=>(Zn(mt,`${d.c.total.toLocaleString("ja-JP")}円です`,"her",1.5),V("nod",0.5,0.2),0.24),()=>(w.act="pay",V("recv",0.95,0.26),be((N)=>Rt(w,"gm",N),(N)=>Rt(mt,"wm",N),d.c.cash,()=>b.fx("coin")),0.62),()=>(w.act=null,0.02))}else if(d.type==="paid"){if(!d.just){let w=ft(d.c);if(w)Zn(w,`${d.c.cash.toLocaleString("ja-JP")}円で`,"",1.6)}}else if(d.type==="coin"||d.type==="back")b.fx("tick");else if(d.type==="nochange")Sn("お釣りをのせてから、わたします","",1.6),b.fx("no");else if(d.type==="done"){let w=d.c,N=ft(w),z=ia(w.hand);if(z)Ct.change=1;let k=d.q.every((Se)=>Se==="good"),Z=d.q.find((Se)=>Se!=="good"),ue=!d.d;if(d.combo>=3)je("combo").textContent=`${d.combo}連続 ちょうどいい`,je("combo").classList.add("on");else je("combo").classList.remove("on");if(zt(),!N)return;if(N.who=null,N.st="desk",z)q(()=>(V("recv",1,0.2),N.act="pay",be((Se)=>Rt(mt,"wm",Se),(Se)=>Rt(N,"gm",Se),z,()=>b.fx("coin")),0.58));q(()=>{if(V("nod",1,0.25),_e(N,d.d<0?"angry":ue&&k?"happy":N.bag?"idle":"eat",d.d<0?B(Vi.short):d.d>0?Vi.much[0]:k?B(Vi.good):B(Vi[Z])),Ps([N.g.position.x,N.g.position.y,1.3],`+${ur(w.total)}`+(d.tip?`　おひねり ${ur(d.tip)}`:""),d.tip?"good":""),d.d<0)b.fx("bad"),v(0.8,()=>V("bow",1.9,0.3));else if(b.fx(ue&&k?"good":"ok",d.combo),d.d>0)Sn(`お釣りを${ur(d.d)}多くわたしてしまった`,"bad",2.4);return 0.15})}else if(d.type==="come")Ue(d.c);else if(d.type==="tired"){let w=U.find((N)=>N.who===d.c);if(w)w.who=null,w.st="side",w.tm=0.6,w.to=x(w),w.mood="angry",w.line=B(Vi.tired);if(b.fx("bad"),!Ce.length)V("bow",1.9,0.3)}else if(d.type==="full"){let w=T(null,"peek");if(w)w.to=[2.2*(w.sd>0?1:-0.45)+0.2,-2.5]}else if(d.type==="life")Is(),je("combo").classList.remove("on"),Sn(`${zb[d.why]}。提灯が1つ消えた`,"bad",2.8),b.fx("life"),sn=g?0:0.5,je("lan").classList.remove("hit"),je("lan").offsetWidth,je("lan").classList.add("hit");else if(d.type==="heal")Is(),Sn("評判が戻って、提灯が1つともった","good"),b.fx("heal");else if(d.type==="closing")Sn("店じまいの時間。並んでいる人に手わたそう","",3),b.fx("bell");else if(d.type==="over"){if(Gn=d.ok?2.2:2.6,b.fx(d.ok?"end":"fail"),!d.ok)Sn("評判の提灯が全部消えた…","bad",3)}},zt=()=>{je("cash").textContent=ur(Ye+j.money)},ye=(()=>{let d=bs*9,w=new or,N=new Float32Array(d*4);w.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),w.setIndex([0,1,2,0,2,3]);for(let Z=0;Z<d;Z++)N.set([Math.random(),Math.random(),(Z%9+Math.random()*0.6)/9,Z/9|0],Z*4);w.setAttribute("r",new ar(N,4)),w.instanceCount=d;let z=new bn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:new Float32Array(bs)},c:{value:new Float32Array(bs)},x:{value:new Float32Array(h.slot)}},vertexShader:`attribute vec4 r; uniform float t, k[6], c[6], x[6]; varying vec2 u; varying float a, d; varying float w;
      void main(){ int i=int(r.w+.5); float n=fract(t/1.7+r.z), h=n*(.34+.2*r.x); d=c[i]; vec3 p=vec3(x[i]+(r.x-.5)*.05+sin(t*.9+r.y*9.+h*7.)*.03*n, .945+h, -(.50+r.y*.13)+.05*n*n); float s=.030+.11*n, q=r.y*6.28+t*.3; vec2 e=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=e*s; gl_Position=projectionMatrix*v; u=position.xy; a=k[i]*smoothstep(0.,.1,n)*pow(1.-n,1.4); w=r.x*30.+r.z*50.; }`,fragmentShader:`uniform float t; varying vec2 u; varying float a, d, w; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
      void main(){ float r=1.-smoothstep(.1,1.,length(u)), o=a*r*r*smoothstep(.2,.8,n(u*2.3+w-vec2(0.,t*.5))); if(o<.003) discard; gl_FragColor=vec4(mix(vec3(1.,.90,.78)*.75, vec3(.20,.18,.17), d), o*mix(.55,.85,d)); }`}),k=new Nt(w,z);return k.frustumCulled=!1,k.renderOrder=6,n.add(k),k.visible=!1,{o:k,u:z.uniforms,b:new Float32Array(bs)}})(),Jt=(d,w)=>{ye.b[d]=Math.max(ye.b[d],w)},ut=0,mi=(d)=>{let w=I?0:d;if(ut+=w,w&&j){if(Gn<0){j.step(w),Be();for(let z of j.queue)if(!U.some((k)=>k.who===z))Ue(z)}for(let z of[...ee])if((z.t-=w)<=0)ee.splice(ee.indexOf(z),1),z.fn()}for(Xe-=w;w&&Xe<=0&&Ce.length;)Xe+=Ce.shift()()*(Ce.length>4?0.6:1);if(!Ce.length)Xe=Math.max(Xe,0);if(xe-=w,ve-=w,xe<=0&&mt.c!=="idle"&&mt.c!=="wave")mt.play("idle",0.45);if(mt.c==="wave"&&mt.t>2.1)mt.play("idle",0.4);if(Ae-=w,ve<=0&&ht.c!=="rest")ht.play("rest",0.4);if(Ae<=0&&rt.c!=="idle")rt.play("idle",0.4);mt.step(w),rt.step(w),ht.step(w);let N=innerWidth>innerHeight*0.8;a.cook.g.visible=N,a.woman.g.visible=N||mt.c!=="idle"||mt.k<1;for(let z of U)if(!z.free)se(z,w);if(!_&&w&&(Ts-=w)<0){if(Ts=7+Math.random()*9,U.filter((z)=>z.free).length>4){let z=T(null,"pass");if(z)z.lane=-3.3-Math.random()*0.7,z.g.position.y=z.lane}}for(let[z,k,Z]of[["tongs",rt,o.tongs],["bundle",rt,o.bundle],["tongs",ht,me]])Z.visible=k===ht||N,oe(k,z).decompose(Z.position,Z.quaternion,C);for(let z=0;z<bs;z++){let k=j?.slots[z],Z=ie[z],ue=0,Se=0;if(k&&Z){if(Z.turned=k.side,pt(Z,k.d),Z.spin){Z.spin=Math.min(1,Z.spin+w/(g?0.05:0.36));let yt=Co(Z.spin),Oe=Bt(z);if(Z.g.position.set(Oe[0],Oe[1],Oe[2]+Math.sin(Math.PI*yt)*0.085),Z.g.quaternion.setFromEuler(new Dn(0,Math.PI*yt,nn[z])),Z.spin>=1)Z.spin=0}let Ee=k.d[k.side];ue=Yc(Ee,1.08,1.45),Se=0.1+0.25*Yc(Ee,0.2,0.8)+0.75*ue}ye.b[z]=Math.max(0,ye.b[z]-w*1.1),ye.u.k.value[z]+=(Math.max(Se,ye.b[z])-ye.u.k.value[z])*Math.min(1,w*6),ye.u.c.value[z]+=(ue-ye.u.c.value[z])*Math.min(1,w*4)}ye.u.t.value=ut;for(let z of[Pe,re,Re])for(let k of z)if(k.on)tt(k,w);if(Gt(w),Gn>0&&w){if(Gn-=w,Gn<=0)Gn=0,Lf()}},Gt=(d)=>{Q.w=innerWidth,Q.h=innerHeight;let w=(k)=>gn(h.slot[k],0.42,h.sz)[0]+gn(h.slot[k],0.795,h.sz)[0],N=Math.floor(Math.abs(w(5)-w(0))/10);J.forEach((k,Z)=>{let ue=gn(h.slot[Z],0.42,h.sz),Se=gn(h.slot[Z],0.795,h.sz),Ee=j?.slots[Z],yt=Ee?[Ee.side,Wi(Ee.d[Ee.side]),Ee.side&&Wi(Ee.d[0]),Math.max(...Ee.d)>=Ai.coal].join():"-",Oe=Math.round((ue[0]+Se[0])/2),ke=Math.round(Math.min(ue[1],Se[1])),lt=Math.max(64,Math.round(Math.abs(Se[1]-ue[1])+(Q.w>Q.h?46:66))),Ht=Oe+","+ke+","+lt+","+(N|0);if(k.geo!==Ht)k.geo=Ht,Object.assign(k.b.style,{left:Oe-N/2+"px",top:ke+"px",width:N+"px",height:lt+"px"});if(k.s!==yt){k.s=yt;let An=Ee&&Wi(Ee.d[Ee.side]),Qt=Ee&&Math.max(...Ee.d)>=Ai.coal;k.b.className="slot "+(Ee?(Qt?"coal ":"")+An:"empty");let Ds=!Ee?"置く":Qt?"捨てる":An==="good"?Ee.side?"上げる":"返す":Gb[An];k.tag.textContent=Ds,k.b.setAttribute("aria-label",`${Z+1}番 `+(Ee?`${Kt[Ee.kind].name} ${Ee.side?"うら":"おもて"}を焼いている ${An==="good"?"食べごろ、"+Ds:Ds}`:"あいている。いかを置く"));let Rn=Ee?.side?Wi(Ee.d[0]):"";k.f1.textContent=Rn?{good:"◎",under:"○",over:"○",raw:"生",burnt:"焦"}[Rn]:"",k.f1.className="f1 "+Rn}if(Ee){let An=Math.min(1,Ee.d[Ee.side]/Ai.coal),Qt=Math.round(An*200)/2;if(k.x!==Qt)k.x=Qt,k.mk.style.left=Qt+"%"}});let z=[];pi.sort((k,Z)=>j.queue.indexOf(k.c)-j.queue.indexOf(Z.c));for(let k of[...pi]){let{p:Z,c:ue}=k;if(Z.who!==ue){k.b.remove(),pi.splice(pi.indexOf(k),1);continue}let Se=li(ue.wait/ue.max,0,1),Ee=Q.h>Q.w,yt=gn(Z.g.position.x,Z.g.position.y,Z.h+(Ee?-0.42:0.2)),Oe=Math.round(Se*60),ke=j.queue.indexOf(ue)?li(1.1-(1.2-Z.g.position.y)*0.125,0.6,0.8):0.92,lt=(k.w||=k.b.offsetWidth)/2*ke+3,Ht=20*ke,An=Math.max(yt[1],Ee?110:26),Qt=li(yt[0],lt,Q.w-lt);if(ue.eta<=0){let Rn=()=>z.find((Yi)=>Math.abs(Yi[1]-An)<Yi[3]+Ht&&Math.abs(Yi[0]-Qt)<Yi[2]+lt-1),Ci=Rn();if(Ci){let Yi=Qt<Ci[0]?-1:1,vh=(Ff)=>{for(let yh=0;yh<5&&(Ci=Rn());yh++)Qt=Ci[0]+Ff*(Ci[2]+lt);return!Ci&&Qt>=lt&&Qt<=Q.w-lt},Nf=Qt;if(!vh(Yi)){if(Qt=Nf,!vh(-Yi))Qt=-999}}z.push([Qt,An,lt,Ht])}if(k.b.style.transform=`translate(${Qt.toFixed(1)}px,${An.toFixed(1)}px) translate(-50%,-50%) scale(${ke.toFixed(2)})`,k.b.style.opacity=ue.eta>0||ue.st!=="order"||Jn.some((Rn)=>Rn.p===Z)?0:1,k.b.style.zIndex=20-j.queue.indexOf(ue),k.v!==Oe)k.v=Oe,k.r.style.setProperty("--p",Oe*6+"deg"),k.r.classList.toggle("low",Se<0.42),k.r.classList.toggle("mid",Se>=0.42&&Se<0.7);let Ds=ue.st+ue.got.map((Rn)=>+!!Rn);if(k.s!==Ds)k.s=Ds,k.k.forEach((Rn,Ci)=>Rn.classList.toggle("in",!!ue.got[Ci])),k.b.classList.toggle("till",ue.st!=="order")}for(let k of[...Jn]){if(k.t+=d,k.t>k.T||k.p.free){k.e.remove(),Jn.splice(Jn.indexOf(k),1);continue}let Z=Q.h>Q.w&&k.p!==mt,ue=gn(k.p.g.position.x,k.p.g.position.y,k.p.h+(Z?-0.35:0.2)),Se=(k.w||=k.e.offsetWidth)/2+6;k.e.classList.toggle("dn",Z),k.e.style.transform=`translate(${li(ue[0],Se,Q.w-Se).toFixed(1)}px,${Math.max(ue[1],Z?96:48).toFixed(1)}px) translate(-50%,${Z?0:-100}%)`}if(j)Pf(),If();if(br>0&&(br-=d)<=0)je("note").className="";if(j){let k=j.clock();if(k!==As)As=k,je("clk").textContent=k;let Z=j.queue.filter((ue)=>ue.eta<=0).length;if(je("line").dataset.n!==""+Z)je("line").dataset.n=Z,je("line").textContent=Z?`行列 ${Z}人`:"",je("line").classList.toggle("hot",Z>=6)}},Ls=Array.from({length:jc},(d,w)=>{let N=document.createElement("button");return N.className="stk",N.hidden=!0,N.innerHTML="<i></i>",je("slots").append(N),Cs(N,()=>!0,()=>{let z=j?.stock[w];if(z)Sn(`${Kt[z.kind].name}：${Ro[Hi(z.d)]}。長押しで捨てられます`,"",1.6)},()=>{if(Hn())j.toss(w),Be()}),{b:N,i:N.firstChild,v:""}}),$n=()=>Ls.forEach((d,w)=>{let N=j.stock[w],z=N?N.id+":"+innerWidth+":"+innerHeight:"";if(d.v===z)return;if(d.v=z,d.b.hidden=!N,!N)return;let k=Hi(N.d),Z=Yt(w),ue=gn(Z[0],0.11,Z[2]),Se=gn(Z[0],0.4,Z[2]),Ee=Math.abs(gn(Z[0]+0.035,0.2,Z[2])[0]-gn(Z[0]-0.035,0.2,Z[2])[0]);d.i.textContent=hf[k],d.b.className="stk "+wt(k),d.b.setAttribute("aria-label",`皿の${Kt[N.kind].name} ${Ro[k]}`),Object.assign(d.b.style,{left:(ue[0]+Se[0]-Ee)/2+"px",width:Ee+"px",top:ue[1]+"px",height:Math.max(40,Se[1]-ue[1])+"px"})}),Qn=Kt.map((d,w)=>{let N=document.createElement("button");return N.className="kind",N.innerHTML=`${Zc(w)}<span><b>${d.name}</b><small>${d.price}円</small></span><em></em><i class="key">${"QWE"[w]}</i>`,N.onclick=()=>ot(w),je("kinds").append(N),{b:N,n:N.querySelector("em"),v:""}}),ot=(d)=>{if(!Hn())return;j.pick(d),Ct.pick=1,b.fx("tick"),Gt(0)},Ut=(d)=>()=>{if(Hn())d(),Be(),Gt(0)},hn="",vt="",Pt=[],Tn=(d,w,N,z,k)=>{let Z=document.createElement("button");if(Z.className="chip2 "+(d?wt(w):"none"),Z.innerHTML=`${Zc(N)}<i>${d?hf[w]:""}</i>`,Z.setAttribute("aria-label",z),d)Cs(Z,()=>!0,()=>Sn(`${Kt[d.kind].name}：${Ro[w]}。長押しで捨てられます`,"",1.6),k);else Z.disabled=!0;return Z},gi=(d,w,N,z)=>{let k=document.createElement("button");if(k.className="act "+w,k.innerHTML=d+`<i class="key">${"ASDFG"[Pt.length]}</i>`,z)k.setAttribute("aria-label",z);return k.onclick=Ut(N),Pt.push(k),k},Pf=()=>{let d=j.cur(),w=j.doing(),N=j.need(),z=[d?.id,d?.got.map((Oe)=>Oe?.id),d?.st].join();if($n(),Qn.forEach((Oe,ke)=>{let lt=`${j.sel===ke}|${Math.max(0,N[ke])}`;if(Oe.v!==lt)Oe.v=lt,Oe.b.setAttribute("aria-pressed",j.sel===ke),Oe.n.textContent=N[ke]>0?N[ke]:"",Oe.b.setAttribute("aria-label",`つぎに置くいか ${Kt[ke].name} ${Kt[ke].price}円`+(N[ke]>0?` あと${N[ke]}本いる`:""))}),z!==vt)vt=z,je("ord").replaceChildren(...d?d.want.map((Oe,ke)=>{let lt=d.got[ke],Ht=lt&&Hi(lt.d);return Tn(lt,Ht,Oe,`${Kt[Oe].name} ${lt?"のせた "+Ro[Ht]:"まだ"}`,Ut(()=>j.undo(ke)))}):[]),je("ord").hidden=!d||d.st==="change";let k=w==="cook"?Kt.map((Oe,ke)=>[Oe.name,d.want.filter((lt,Ht)=>lt===ke&&!d.got[Ht]).length-j.slots.filter((lt)=>lt?.kind===ke).length]).filter((Oe)=>Oe[1]>0):[],Z=[w,d?.id,d?.st,k,d?.no,d?.hand].join("|");if(Z===hn)return;hn=Z,Pt=[];let ue=[],Se=je("ask"),Ee="",yt="";if(!d)Ee=j.closing?"店じまいの時間です":"お客さんを待っています",yt=j.closing?"":"先に焼いて、皿に置いておけます";else if(w==="cook")Ee=`${uf(d.want)}の注文`,yt=k.length?`${k.map((Oe)=>Oe[0]+(Oe[1]>1?`${Oe[1]}本`:"")).join("と")}を鉄板に置きましょう`:"焼けるのを待っています";else if(w==="pack")Ee="そろいました。どうわたす？",ue.push(gi('<svg viewBox="0 0 24 24"><path d="M5 19L19 5M9 5.500l9.500 9.500M12 3.500l8.500 8.500"/></svg>そのまま',"w",()=>j.pack(!1),"そのままわたす"),gi('<svg viewBox="0 0 24 24"><path d="M5 9h14l-1 11.500H6zM8.500 9V7a3.500 3.500 0 0 1 7 0v2"/></svg>袋に入れる',"w",()=>j.pack(!0),"袋に入れてわたす"));else if(d.st==="price")Ee=d.want.length>1?`${d.want.map((Oe)=>Kt[Oe].price).join("＋")}は？`:"お会計はいくら？",d.opts.forEach((Oe)=>{let ke=gi(`${Oe.toLocaleString("ja-JP")}<small>円</small>`,"n",()=>j.price(Oe));ke.disabled=w==="busy"||d.no.includes(Oe),ue.push(ke)});else if(d.st==="pay")Ee=`${d.total.toLocaleString("ja-JP")}円です`,yt="お代を受け取っています";else{let Oe=ia(d.hand);Ee=`お預かり${d.cash.toLocaleString("ja-JP")}円 − ${d.total.toLocaleString("ja-JP")}円`+(j.day?"":` ＝ <b>${(d.cash-d.total).toLocaleString("ja-JP")}円</b>`);for(let lt of Kc){let Ht=d.hand.filter((An)=>An===lt).length;ue.push(gi(`<span class="m m${lt}">${lt}</span>`+(Ht?`<em>${Ht}</em>`:""),"c",()=>j.coin(lt),`${lt}円をのせる`+(Ht?` いま${Ht}枚`:"")))}let ke=gi('<svg viewBox="0 0 24 24"><path d="M8 5L4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11H9"/></svg>',"r",()=>j.back(),"お釣りをのせなおす");ke.disabled=!Oe,ue.push(ke,gi(`<span>${Oe.toLocaleString("ja-JP")}<small>円</small></span><small>わたす</small>`,"go2",()=>j.change(),`お釣り${Oe}円をわたす`))}if(Se.innerHTML=Ee,yt){let Oe=document.createElement("p");Oe.textContent=yt,ue.push(Oe)}je("act").replaceChildren(...ue),je("act").className=d?w==="busy"?d.st:w:""},If=()=>{let d="";if(!ge&&j&&!j.over){let w=j.doing(),N=j.cur(),z=j.slots.find((Z)=>Z&&Wi(Z.d[Z.side])==="good"),k=j.need().findIndex((Z)=>Z>0);if(w==="pack"&&!Ct[N.want.length>1?"bag":"bare"])d=N.want.length>1?"2本からは、袋に入れてわたします":"1本のときは、そのままわたします";else if(w==="price"&&!Ct.price)d="合計の金額をえらんで、お客さんに伝えます";else if(w==="change"&&!Ct.change)d="お金をタップしてお釣りをそろえ、わたします";else if(z&&!z.side&&!Ct.flip)d="金色になりました。もう一度タップして返します";else if(z?.side&&!Ct.take)d="うらも金色。タップして鉄板から上げます";else if(k>=0&&!Ct.place)d=j.sel===k?`鉄板の空いた所をタップして、${Kt[k].name}を置きます`:`注文は${Kt[k].name}。下のボタンで種類をえらびます`;else if(j.slots.some(Boolean)&&!Ct.take)d="帯の印が金色に入るまで待ちます"}if(d!==pr){if(pr=d,d)je("coach").textContent=d;je("coach").classList.toggle("on",!!d)}},bh=()=>{for(let d of[re,Pe,Re])d.forEach(Te);for(let d of U)d.free=!0,d.who=d.sq=d.bag=d.act=null,d.g.visible=!1;pi.forEach((d)=>d.b.remove()),Jn.forEach((d)=>d.e.remove()),pi=[],Jn=[],ee=[],ie={},ce.clear(),Ce=[],Xe=0,hn=vt="",pe.textContent="",xe=ve=0,Gn=-1,mr=0,ye.b.fill(0),ye.u.k.value.fill(0)},Bo=(d)=>{if(bh(),ge=d,!d)Ye=0,dt={best:0},Ct={};j=lf(d),As="",je("day").textContent=xs[d].name,Is(),zt(),je("res").hidden=!0,je("combo").classList.remove("on"),de.classList.remove("done"),I=!1,je("rest").hidden=!0,mt.play("wave",0.01,1,!0),rt.play("idle",0.01),ht.play("rest",0.01),b.fx("bell"),Sn(`${xs[d].name}、店をひらきました`,"",2),J[2].b.focus({preventScroll:!0})},Lf=()=>{let d=j.over==="ok",w=j.n;Ye+=j.money;for(let ke in w)dt[ke]=(dt[ke]||0)+w[ke];dt.best=Math.max(dt.best,j.best);let N=d&&ge===xs.length-1,z=!d||N,k=z?dt:w,Z=w.raw+w.burnt+w.tired+w.full+w.short,ue=0,Se=!1;try{if(ue=+localStorage.getItem("ikayaki.best")||0,z&&Ye>ue)localStorage.setItem("ikayaki.best",Ye),Se=!0}catch{}let Ee=dt.good/Math.max(1,dt.sold+dt.raw+dt.burnt+dt.short),yt=N?Ee>=0.8?"いか焼き名人":Ee>=0.5?"祭りの人気店":"一人前の焼き手":["見習い","かけだしの焼き手","あと一歩の人気店"][ge];je("rh").textContent=N?"祭りの3日間、おつかれさまでした":d?`${xs[ge].name}、店じまい`:"評判が落ちて、店じまい",je("rt").textContent=z?`称号　${yt}`:Z?`クレームなどで失った提灯 ${Z}つ`:"クレームなし。見事です";let Oe=["raw","burnt","tired","full","short"].sort((ke,lt)=>k[lt]-k[ke])[0];if(je("rl").innerHTML=[[z?"売上の合計":"今日の売上",ur(z?Ye:j.money)],["お客さん",`${k.guests}人・${k.sold}本`],["ちょうどいい",`${k.good}本（連続${z?dt.best:j.best}本）`],["生焼け／焼きすぎ",`${k.raw}／${k.burnt}`],["お釣りのまちがい",k.short+k.much+"回"],["待ちきれず帰った人",k.tired+k.full+"人"]].map(([ke,lt])=>`<div><dt>${ke}</dt><dd>${lt}</dd></div>`).join(""),je("rc").textContent=Se?"最高記録です！":z&&ue?`最高記録 ${ur(ue)}`:!z?["明日はもっと混みます。3本たのむ人や、五千円札の人も来ます。","最終日はいちばんの人出です。6か所ぜんぶ使って焼きましょう。"][ge]:"",!d)je("rc").textContent={raw:"生焼けが多めでした。帯が金色に入るまで待ちましょう。",burnt:"焼きすぎが多めでした。まん中ほど早く焼けます。",tired:"待たせすぎました。会計の間も、つぎの人の注文を焼いておきましょう。",full:"行列があふれました。一度に4本以上焼いてさばきましょう。",short:"お釣りが足りないことがありました。「お預かり − お会計」を確かめてからわたしましょう。"}[Oe]+(Se?" 最高記録です！":"");if(je("next").textContent=z?"もう一度ひらく":`${xs[ge+1].name}へ`,je("next").onclick=()=>Bo(z?0:ge+1),je("res").hidden=!1,de.classList.add("done"),je("next").focus({preventScroll:!0}),d)mt.play("wave",0.3,1,!0);R?.()},da=(d)=>{if(!Ne||!j||!je("res").hidden)return;I=d,je("rest").hidden=!d,je(d?"back":"pausebtn").focus({preventScroll:!0})},xh=(d)=>{if(!d||d.disabled)return;d.classList.add("press"),setTimeout(()=>d.classList.remove("press"),120)},Df=(d)=>{if(d.repeat||d.ctrlKey||d.metaKey||d.altKey)return;if(d.key==="Escape"||d.key==="p"){da(!I),d.preventDefault();return}let w=/^(?:Digit|Numpad)([1-6])$/.exec(d.code),N=/^Key([QWEASDFG])$/.exec(d.code)?.[1];if(w){d.preventDefault();let z=w[1]-1;xh(J[z].b),d.shiftKey?_r(z):gr(z)}else if(N){let z="QWE".indexOf(N),k=z>=0?Qn[z].b:Pt["ASDFG".indexOf(N)];if(k&&!k.disabled)xh(k),k.click()}};return je("back").onclick=()=>da(!1),je("pausebtn").onclick=()=>da(!I),{enter(){We(),Ne=!0;for(let d in a)a[d].g.visible=/woman|cook/.test(d);for(let d in o)o[d].visible=!1;ye.o.visible=ht.a.g.visible=!0,de.hidden=!1,Bo(0)},leave(){if(!Ne)return;Ne=!1,bh(),j=null,I=!1,ye.o.visible=ht.a.g.visible=me.visible=!1,de.hidden=!0;for(let d of["woman","cook"])a[d].bones.forEach((w)=>{w.userData.s=0})},frame:mi,pause:da,key:Df,build:We,tap:gr,get on(){return Ne},get S(){return j},get paused(){return I},heat:()=>{let d=0,w=0;for(let N of j?.slots||[])if(N)d++,w=Math.max(w,N.d[N.side]);return I?0:d},shake:(d)=>sn=Math.max(0,sn-d),pool:U,SQ:re,BAGS:Pe,open:Bo,flush:Be,get desk(){return Ce.length},fit:Rs,rigs:()=>({woman:mt,cook:rt,me:ht})}}var Tt=(e)=>document.getElementById(e),Hb=document.documentElement.dataset.v||"",uh=(e)=>`assets/${e}?v=${Hb}`,ca=matchMedia("(pointer: coarse)").matches,aa=matchMedia("(prefers-reduced-motion: reduce)").matches,Ri=new URLSearchParams(location.search),mn=(e,t,n)=>new X(e,n,-t),Bn=(e,t,n)=>Math.min(n,Math.max(t,e)),Wb=(e)=>e*e*(3-2*e);{let t=Qe.tonemapping_pars_fragment,n=t.indexOf("vec3 NeutralToneMapping"),s=t.indexOf("color *= toneMappingExposure;",n);if(n<0||s<0)throw Error("tonemapping");Qe.tonemapping_pars_fragment=t.slice(0,s)+"color = max(mat3(.9625, .0029, .0037, -.0602, 1.0172, .0128, -.0086, -.0027, 1.1463)*color, 0.)*toneMappingExposure;"+t.slice(s+29)}var Uo=Tt("gl"),Ft=new Hc({canvas:Uo,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Ri.has("shot")});Ft.toneMapping=Nr;Ft.toneMappingExposure=1.8660659830736148;Ft.autoClear=!1;Ft.shadowMap.enabled=!0;Ft.shadowMap.type=is;Ft.setClearColor(new Ze(0.0014,0.0015,0.0024));var et=new on(50,1,0.03,120),ha=new cs,Es=new cs,Ki=new cs,Ss=[ha,Es,Ki].map((e)=>{let t=new Ln;return t.rotation.x=-Math.PI/2,e.add(t),t}),pf=0,_f=1,sh=(e)=>{pf+=e;let t=Bn(pf/_f,0,1);Tt("lbar").style.transform=`scaleX(${t})`,Tt("pct").textContent=Math.round(t*100)+"%"};async function Vb(e,t){let n=await fetch(uh(e));if(!n.ok)throw Error(e+" "+n.status);if(!n.body){let l=await n.arrayBuffer();return sh(t),l}let i=n.body.getReader(),s=[],r=0;for(;;){let{done:l,value:c}=await i.read();if(l)break;s.push(c),r+=c.length,sh(c.length)}let a=new Uint8Array(r),o=0;for(let l of s)a.set(l,o),o+=l.length;return a.buffer}var zn=await(await fetch(uh("scene.json"))).json();_f=zn.bytes+zn.texBytes;var qb=Math.min(8,Ft.capabilities.getMaxAnisotropy()),Xi={},Xb=(e)=>new Promise((t,n)=>new fo().load(uh(`tex/${e}.webp`),(i)=>{i.wrapS=i.wrapT=Or,i.anisotropy=qb,Xi[e]=i,sh(zn.texBytes/zn.tex.length),t()},void 0,()=>n(Error("tex "+e)))),[jb]=await Promise.all([Vb("scene.bin",zn.bytes),To.ready,...zn.tex.map(Xb)]);for(let e in Xi)if(e.startsWith("lm_"))Object.assign(Xi[e],{generateMipmaps:!1,minFilter:_n,colorSpace:Kn,wrapS:Oi,wrapT:Oi});var bf=new Uint8Array(jb),Kb={Uint16Array,Int16Array,Int8Array,Uint8Array},hi=(e,t)=>{let n=new Uint8Array(t*e.s);return To.decodeVertexBuffer(n,t,e.s,bf.subarray(e.o[0],e.o[0]+e.o[1])),new(Kb[e.t]||Int16Array)(n.buffer)};function $c(e){let t=new fn,{n,a:i}=e,s=(o,l,c,f)=>{let p=hi(i[o],n),g=new Float32Array(n*l);for(let _=0;_<n;_++)for(let b=0;b<l;b++)g[_*l+b]=i[o].lo[b]+p[_*c+b]/65535*i[o].sz[b];t.setAttribute(f,new Dt(g,l))};if(s("position",3,4,"position"),s("uv",2,2,"uv"),i.uv1)s("uv1",2,2,"aLm");if(t.setAttribute("normal",new Dt(hi(i.normal,n),4,!0)),i.color){let o=hi(i.color,n),l=new Float32Array(n*3);for(let c=0;c<n;c++)for(let f=0;f<3;f++)l[c*3+f]=(o[c*4+f]/255)**2;t.setAttribute("color",new Dt(l,3))}if(i.bake)t.setAttribute("aBake",new Dt(hi(i.bake,n),4,!0));if(i.joints)t.setAttribute("skinIndex",new Dt(hi(i.joints,n),4)),t.setAttribute("skinWeight",new Dt(hi(i.weights,n),4,!0));if(i.morph){let o=hi(i.morph,n),l=new Float32Array(n*3);for(let c=0;c<n;c++)for(let f=0;f<3;f++)l[c*3+f]=o[c*4+f]/32767*i.morph.k;t.setAttribute("aLid",new Dt(l,3))}if(i.p2){let o=hi(i.p2,n),l=new Float32Array(n*3);for(let c=0;c<n;c++)for(let f=0;f<3;f++)l[c*3+f]=o[c*4+f]/32767*i.p2.k;t.setAttribute("p2",new Dt(l,3));for(let c of["n2","c0","c1","c2","c3","th"])t.setAttribute(c,new Dt(hi(i[c],n),4,!0))}let r=new Uint8Array(e.i*4);To.decodeIndexBuffer(r,e.i,4,bf.subarray(e.ix[0],e.ix[0]+e.ix[1]));let a=new Uint32Array(r.buffer);if(n<65536)a=new Uint16Array(a);return t.setIndex(new Dt(a,1)),t}var Yb=new lr(Ft),No={};for(let e of["inside","street"]){let t=Xi["env_"+e];t.colorSpace=Kn,t.generateMipmaps=!1,t.minFilter=t.magFilter=dn,t.premultiplyAlpha=!1,t.wrapS=Or,t.wrapT=Oi,t.needsUpdate=!0;let n=new cs,i=new Nt(new Xr(10,64,32),new bn({side:ln,uniforms:{t:{value:t}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; varying vec3 d;
    vec3 f(vec2 u){ vec4 c=texture2D(t,u); return c.rgb*c.rgb*c.a*c.a*32.; }
    void main(){ vec3 n=normalize(d); vec2 u=vec2(.5+atan(n.x,-n.z)/6.2831853, .5+asin(clamp(n.y,-1.,1.))/3.14159265), s=vec2(512.,256.), p=u*s-.5, w=fract(p), b=(floor(p)+.5)/s, e=1./s; gl_FragColor=vec4(mix(mix(f(b),f(b+vec2(e.x,0.)),w.x),mix(f(b+vec2(0.,e.y)),f(b+e),w.x),w.y),1.); }`}));n.add(i);let s=Ft.toneMapping;Ft.toneMapping=Fn,No[e]=Yb.fromScene(n,0,0.1,30).texture,Ft.toneMapping=s}var kn=(e,t,n)=>{if(!e.includes(t))throw Error("shader: "+t);return e.replace(t,n)},mf=Qe,Qc={},gf=(e,t,n=1)=>{if(!Xi[e])return null;let i=Array.isArray(n)?n:[n,n],s=e+i;if(Qc[s])return Qc[s];let r=i[0]===1&&i[1]===1?Xi[e]:Xi[e].clone();return r.repeat.set(...i),r.colorSpace=t?Ja:Kn,r.needsUpdate=!0,Qc[s]=r},eh={};function rh(e,t,n){let i=[e,t,n].join();if(eh[i])return eh[i];let s=zn.mats[e],r=t==="skin",a=t==="emit",o=e.startsWith("skin_"),l=r||t.startsWith("prop"),c=s.coat||s.sheen&&r||s.spec!==void 0&&Math.abs(s.spec-0.5)>0.06&&!s.metal,f={roughness:s.rough??0,metalness:s.metal??0,side:Nn,envMap:No[/^(ground|env)/.test(n||t)?"street":"inside"]};if(c)Object.assign(f,{specularIntensity:Bn((s.spec??0)/0.5,0,1),clearcoat:s.coat||0,clearcoatRoughness:Math.max(s.coat_r??0,0.03),ior:1.45});if(s.sheen&&r)Object.assign(f,{sheen:s.sheen*0.35,sheenRoughness:0.5,sheenColor:new Ze(1,1,1)});let p=c?new ho(f):new jr(f);if(p.name=e,s.tex)p.map=gf(s.tex,!0,s.rep);else if(!s.vcol)p.color.set(s.color);if(p.vertexColors=!!s.vcol,s.nor)p.normalMap=gf(s.nor,!1,s.nrep),p.normalScale.setScalar((s.ns??1)*(/knit|rib/.test(s.nor)?0.4:/pore/.test(s.nor)?0.35:1));if(s.emis){if(s.emis==="tex")p.emissiveMap=p.map,p.emissive.set(1,1,1);else p.emissive.set(s.emis);p.emissiveIntensity=s.es??0}let g=/hm_/.test(e),_=/lash|brow/.test(e);if((s.alpha??1)<1)p.transparent=!0,p.opacity=s.alpha,p.depthWrite=!1;else if(_)p.transparent=!0,p.depthWrite=!1,p.alphaTest=0.02;else if(s.atex)if(e==="eye")p.alphaTest=0.35;else p.alphaTest=g?0.32:0.5,p.alphaToCoverage=g;if(o)p.roughness=0.5,p.userData.skin=1;return p.userData.over=p.transparent&&!_,p.onBeforeCompile=(b)=>{if(!l&&!a){b.uniforms.tLm={value:n?Xi["lm_"+n]:null};let R=n?`attribute vec2 aLm; varying vec2 vLm;
`:`attribute vec4 aBake; varying vec3 vBk;
`;b.vertexShader=R+kn(b.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
`+(n?"vLm = aLm;":"vBk = aBake.rgb;")),b.fragmentShader=(n?`uniform sampler2D tLm; varying vec2 vLm;
`:`varying vec3 vBk;
`)+kn(b.fragmentShader,"#include <lights_fragment_end>",`#include <lights_fragment_end>
        vec3 bk = ${n?"texture2D(tLm, vLm).rgb":"vBk"}; bk = bk*bk*bk*${zn.lms.toFixed(1)}; float bl = dot(bk, vec3(.3, .5, .2));
        reflectedLight.directDiffuse = vec3(0.); reflectedLight.indirectDiffuse = bk*material.diffuseContribution;
        reflectedLight.indirectSpecular *= clamp(bl*2.2, .04, 1.); reflectedLight.directSpecular *= smoothstep(.02, .22, bl);`)}if(l){if(b.vertexShader=`varying float vOut;
`+kn(b.vertexShader,"#include <project_vertex>",`#include <project_vertex>
 vOut = smoothstep(-.55, -.10, (modelMatrix*vec4(transformed, 1.)).z);`),b.fragmentShader=`varying float vOut;
`+kn(b.fragmentShader,"#include <lights_fragment_begin>",kn(mf.lights_fragment_begin,"getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= vOut;")),o)b.fragmentShader=kn(b.fragmentShader,"#include <lights_physical_pars_fragment>",kn(mf.lights_physical_pars_fragment,"reflectedLight.directDiffuse += irradiance","vec3 irrS = clamp((dot(geometryNormal, directLight.direction) + vec3(.20, .08, .05))/(1. + vec3(.20, .08, .05)), 0., 1.)*directLight.color; reflectedLight.directDiffuse += irrS")),b.vertexShader=`attribute vec3 aLid; uniform float uLid;
`+kn(b.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
 transformed += aLid*uLid;`),b.uniforms.uLid=p.userData.lid||={value:0}}},p.customProgramCacheKey=()=>[l,a,!!n,o].join(),eh[i]=p}var dh=[[-0.456,0.09,1.728],[0.9,0.04,1.722]],xf=new Ze(1,0.85,0.66),Jb=new Ze(1,0.93,0.82),fh=78/(4*Math.PI)*0.2;for(let e of[ha,Ki])for(let t of dh){let n=new Zr(xf,fh,0,2);n.position.copy(mn(...t)),e.add(n)}var Zb=ca?768:1536,$b=[],Oo=(e,t,n,i,s,r=xf)=>{let a=new mo(r,i,0,n,0.25,2);if(a.position.copy(mn(...e)),a.target.position.copy(mn(...t)),s)a.castShadow=!0,a.shadow.mapSize.setScalar(Zb),a.shadow.camera.near=0.12,a.shadow.camera.far=5,a.shadow.bias=-0.002,a.shadow.normalBias=0.014,a.shadow.radius=2.2;return Es.add(a,a.target),$b.push(a),a};for(let e of dh)Oo(e,[e[0]*0.55,1.05,0.95],1.25,fh,!0);Oo([0.22,0.07,1.724],[0.1,-1.15,0.75],1.2,fh*2,!0);Oo([0,0.25,1.98],[0,0.27,0],1.38,2.85,!1).penumbra=1;for(let e of[-0.5,0.5])Oo([e,0.13,1.7],[e,0.14,0],0.92,1.05,!1).penumbra=1;{let e=new Zr(new Ze(1,0.62,0.45),0.22,0,2);e.position.copy(mn(0,0.12,0.98)),Es.add(e)}{let e=new _o(Jb,1.55);e.position.copy(mn(1.5,-8.5,5.2)),Es.add(e)}{let e=new Wr({colorWrite:!1,depthWrite:!1}),t=(i,s,r,a,o,l)=>{let c=new Nt(new Gi(a-i,o-s,l-r),e);c.position.set((i+a)/2,(s+o)/2,(r+l)/2),c.castShadow=!0,Ss[1].add(c)};t(-1.6,-0.76,1.64,1.6,-0.74,2.3),t(-1.28,0.02,0.3,1.28,0.3,0.885);let n=(i,s,r,a,o,l)=>{let c=new Nt(new ds(a,o),new co({opacity:l,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));c.position.set(i,s,r),c.receiveShadow=!0,Ss[1].add(c)};n(0,-2.3,0.012,6,3.4,0.3),n(0,0.2,0.904,2.5,0.36,0.3)}var fi={},Ms={},vf={},vs={},ah={},pn=zn.anim;function yf(e){let t=zn.actors[e],n=pn.bones.map((r)=>{let a=new Vr;return a.name=r,a}),i=t.head.map((r)=>new Je().makeTranslation(-r[0],-r[1],-r[2]));n.forEach((r,a)=>{let o=pn.parent[a];if(o>=0)n[o].add(r),r.position.set(...t.head[a].map((l,c)=>l-t.head[o][c]))});let s=new Ln;return s.add(n[pn.parent.indexOf(-1)]),Ss[1].add(s),{g:s,bones:n,sk:new qr(n,i),lids:[],tr:pn.actors[e],next:Math.random()*3,blink:-1,tall:t.head[pn.bones.indexOf("head")][2]+0.19}}for(let e in zn.actors)if(pn.actors[e])fi[e]=yf(e);for(let e of zn.meshes){if(e.kind==="squid"){let i=/^game_squid(\d)$/.exec(e.name);if(i)(vs.geo||=[])[+i[1]]=$c(e.d);else vs.stick=$c(e.d),vs.stickMat=rh(e.mat,"prop:stick");continue}let t=$c(e.d),n=rh(e.mat,e.kind==="static"?e.lm||e.name.split("_").slice(0,2).join("_"):e.kind,e.lm);if(e.lod){if(!n.userData.st)n.userData.st=1,n.envMap=No.street;(vf[e.actor]||=[]).push({geo:t,mat:n,name:e.mat});continue}if(e.kind==="skin"){let i=fi[e.actor],s=new us(t,n);if(s.bind(i.sk,new Je),s.frustumCulled=!1,s.castShadow=!/lens|lash|brow|eye|hair|strap|badge/.test(e.mat),s.receiveShadow=!/lash|brow|hair|eye|lens/.test(e.mat),i.g.add(s),n.userData.skin)i.lids.push(n);if(!e.actor.match(/woman|cook|old/)&&!n.userData.st)n.userData.st=1,n.envMap=No.street}else if(e.kind.startsWith("prop:")){let i=e.kind.slice(5),s=Ms[i]||=Ss[1].add(new Ln).children.at(-1),r=new Nt(t,n);r.castShadow=r.receiveShadow=!n.transparent,s.add(r)}else{let i=new Nt(t,n);Ss[n.userData.over?2:0].add(i),i.matrixAutoUpdate=!1,ah[e.name]=i}}vs.mat=(e)=>{let t=rh("squid","prop:squid"),n=t.clone();return n.vertexColors=!1,n.customProgramCacheKey=()=>"gsquid",n.onBeforeCompile=(i)=>{t.onBeforeCompile(i),Object.assign(i.uniforms,e),i.vertexShader=`attribute vec3 p2, n2, c0, c1, c2, c3; attribute vec4 th; uniform vec2 uD; uniform float uK; varying vec3 vC; varying float vD;
      float ss(float x, float a, float b){ x=clamp((x-a)/(b-a),0.,1.); return x*x*(3.-2.*x); }
`+kn(kn(i.vertexShader,"#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal = normalize(mix(objectNormal, n2, uK));`),"#include <begin_vertex>",`#include <begin_vertex>
      transformed += p2*uK; { float z = ss(transformed.z, .004, .020), d = mix(uD.x, uD.y, z); d += (th.x - .5)*.42*min(d, 1.); vec3 a=c0*c0, b=c1*c1, c=c2*c2, e=c3*c3; a=mix(a,b,ss(d,.10,.45)); a=mix(a,c,ss(d,.50,.90)); a=mix(a,c*vec3(.30,.22,.18),ss(d,1.04,1.32)); vC=mix(a,e,ss(d,1.34,1.66)); vD=d; }`),i.fragmentShader=`varying vec3 vC; varying float vD;
`+kn(kn(i.fragmentShader,"#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vC;`),"#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(mix(.30, .42, smoothstep(.1, .5, vD)), .85, smoothstep(1.2, 1.6, vD));`)},n};var Qb=(()=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);return[[0,1],[0.08,0.55],[0.22,0.17],[0.5,0.035],[1,0]].forEach(([i,s])=>n.addColorStop(i,`rgba(255,226,180,${s})`)),t.fillStyle=n,t.fillRect(0,0,128,128),new ao(e)})();for(let e of dh){let t=new no(new Hr({map:Qb,blending:Dr,depthWrite:!1,opacity:0.6,toneMapped:!1}));t.position.copy(mn(e[0],e[1]-0.03,e[2])),t.scale.setScalar(0.46),Ki.add(t)}var oa=(()=>{let t=new or,n=new Float32Array(216);t.setAttribute("position",new $t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);for(let r=0;r<216;r++)n[r]=Math.random();t.setAttribute("r",new ar(n,4)),t.instanceCount=54;let i=new bn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},k:{value:1}},vertexShader:`attribute vec4 r; uniform float t, k; varying vec2 u; varying float a; varying vec4 w;
    void main(){ float life=3.2+r.w*2.2, n=fract(t/life+r.z), h=n*(.62+.35*r.x); vec3 p=vec3(.30+r.x*.72, .94+h, -(.44+r.y*.32)); p.x+=sin(t*.5+r.y*9.+h*5.)*.055*n*2.+.05*n; p.z+=cos(t*.4+r.x*8.+h*4.)*.05*n*1.5+.10*n*n;
      float s=.045+.17*n; float q=r.z*6.28+t*.15*(r.x-.5); vec2 c=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=c*s*vec2(.85,1.2); gl_Position=projectionMatrix*v; u=position.xy; a=k*smoothstep(0.,.12,n)*pow(1.-n,1.5)*smoothstep(.25,.6,-v.z); w=vec4(p,r.w*40.); }`,fragmentShader:`uniform float t; varying vec2 u; varying float a; varying vec4 w; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
    void main(){ float d=1.-smoothstep(.1,1.,length(u)); float k=n(u*2.1+w.w+vec2(0.,-t*.35))*.6+n(u*4.7+w.w*1.7+vec2(0.,-t*.6))*.4; float o=a*d*d*smoothstep(.28,.85,k)*.23; if(o<.002) discard; gl_FragColor=vec4(vec3(1.,.88,.74)*.78,o); }`}),s=new Nt(t,i);return s.frustumCulled=!1,s.renderOrder=5,Ki.add(s),i})(),dr=hi({o:pn.data.o,s:8,t:"Int16Array"},pn.data.n),qi=new Ot,ci=new Ot,sa=(e,t,n)=>n.set(dr[e+t*4]/32767,dr[e+t*4+1]/32767,dr[e+t*4+2]/32767,dr[e+t*4+3]/32767),Yn=(e,t,n)=>dr[e+t*3+n]/32767*16;function oh(e,t){if((e.next-=t)<0)e.next=2.2+Math.random()*3.6,e.blink=0;let n=0;if(e.blink>=0){if(e.blink+=t,n=e.blink<0.07?e.blink/0.07:1-(e.blink-0.07)/0.13,e.blink>0.2)e.blink=-1,n=0}for(let i of e.lids)(i.userData.lid||={value:0}).value=Bn(n,0,1)}function ph(e,t){let n=e*pn.fps,i=Math.floor(n)%pn.frames,s=(i+1)%pn.frames,r=n-Math.floor(n);for(let a in fi){let o=fi[a],l=o.tr;if(o.g.visible=e>=l.span[0]&&e<=l.span[1],!o.g.visible)continue;let c=s!==0||a in{woman:1,cook:1,old:1};o.bones.forEach((f,p)=>{let[g,_]=l.rot[f.name];if(_){if(sa(g,i,qi),c){if(sa(g,s,ci),qi.dot(ci)<0)ci.set(-ci.x,-ci.y,-ci.z,-ci.w);qi.slerp(ci,r)}f.quaternion.copy(qi).normalize()}else if(!f.userData.s)f.quaternion.copy(sa(g,0,qi)).normalize(),f.userData.s=1;if(f.name==="pelvis")f.position.set(...[0,1,2].map((b)=>{let R=Yn(l.pos,i,b);return c?R+(Yn(l.pos,s,b)-R)*r:R}))}),oh(o,t)}for(let a in Ms){let o=Ms[a],l=pn.props[a];if(!l){o.visible=!1;continue}let c=Array.isArray(l.vis)?l.vis[i]:l.vis,f=Array.isArray(l.vis)?l.vis[s]:l.vis;if(o.visible=!!c,!c)continue;let p=Math.hypot(Yn(l.pos,s,0)-Yn(l.pos,i,0),Yn(l.pos,s,1)-Yn(l.pos,i,1),Yn(l.pos,s,2)-Yn(l.pos,i,2)),g=f&&p<0.5?r:0;if(o.position.set(...[0,1,2].map((_)=>Yn(l.pos,i,_)+(Yn(l.pos,s,_)-Yn(l.pos,i,_))*g)),sa(l.rot,i,qi),g)sa(l.rot,s,ci),qi.slerp(ci,g);o.quaternion.copy(qi).normalize()}}var tn=new qc(et,Uo);Object.assign(tn,{enableDamping:!0,dampingFactor:0.08,minDistance:0.28,maxDistance:9.5,rotateSpeed:0.55,zoomSpeed:0.8,panSpeed:0.7,screenSpacePanning:!0,minPolarAngle:0.35,maxPolarAngle:1.68});var ys=null,kt=null,fr=!1,lh=0,Sf=(e)=>{let t=et.aspect,n=e.wide?e.fov+(e.wide-e.fov)*Bn((t-1)/0.5,0,1):e.fov,i=Math.tan(n/2*Math.PI/180)*e.ar;return Bn(2*Math.atan(Math.max(Math.tan(n/2*Math.PI/180)*(t<e.ar?e.ar/t:1),i/Math.max(t,e.ar)*(e.fill?1:0)))*180/Math.PI,12,88)};function ji(e,t=1400){let n=e==="title"?et.aspect>1.15?rf:sf:_s.find((a)=>a.id===e);if(!n)return;ys=n,document.querySelectorAll("#views button").forEach((a)=>{let o=a.dataset.v===e;if(a.setAttribute("aria-pressed",o),o)a.scrollIntoView({inline:"center",block:"nearest",behavior:t&&!aa?"smooth":"auto"})});let i=mn(...n.eye),s=mn(...n.at),r=Sf(n);if(!t||aa){et.position.copy(i),tn.target.copy(s),et.fov=r,et.updateProjectionMatrix(),tn.update(),kt=null;return}kt={t:0,ms:t,e0:et.position.clone(),a0:tn.target.clone(),f0:et.fov,e:i,a:s,f:r}}tn.addEventListener("start",()=>{if(kt=null,fr)ko(!1)});function ko(e){if(fr=e,lh=0,Tt("tour").setAttribute("aria-pressed",e),e)ji("photo",1600)}var th=[[-4.2,4.2],[0.02,2.6],[-1.6,9.5]];function ex(){let e=et.position,t=tn.target;t.set(Bn(t.x,-3.2,3.2),Bn(t.y,0.3,2.3),Bn(t.z,-1.5,2.5)),e.set(Bn(e.x,...th[0]),Bn(e.y,0.12,th[1][1]),Bn(e.z,...th[2]))}var ws=af(),la=!0,ui=+(Ri.get("t")??0),Lo=0,Do=1,Po=0,nh=0,tx=()=>+Ri.get("px")||Math.min(devicePixelRatio||1,ca?1.75:2),di="title",En=null;function mh(){let e=innerWidth,t=innerHeight;if(Ft.setPixelRatio(tx()*Do),Ft.setSize(e,t,!1),et.aspect=e/t,di==="game")_h();else{if(di==="title"&&ys)ji("title",0);if(ys)et.fov=Sf(ys)}et.updateProjectionMatrix()}addEventListener("resize",mh);mh();for(let e of _s){let t=document.createElement("button");t.textContent=e.name,t.dataset.v=e.id,t.setAttribute("aria-pressed","false"),t.onclick=()=>{if(fr)ko(!1);ji(e.id)},Tt("views").append(t)}Tt("tour").onclick=()=>ko(!fr);var gh=(e)=>{la=e,Tt("play").setAttribute("aria-pressed",!e),Tt("play").setAttribute("aria-label",e?"動きを止める":"動かす"),Tt("play").classList.toggle("off",!e)};Tt("play").onclick=()=>gh(!la);var Mf=(e)=>{ws.set(e),Tt("sound").setAttribute("aria-pressed",e),Tt("sound").classList.toggle("off",!e)};Tt("sound").onclick=()=>{Mf(!ws.on);try{localStorage.setItem("ikayaki.sound",ws.on?1:0)}catch{}};Tt("hide").onclick=()=>{document.body.classList.add("bare")};Uo.addEventListener("pointerup",()=>document.body.classList.contains("bare")&&wf+250>performance.now()&&document.body.classList.remove("bare"));var wf=0;Uo.addEventListener("pointerdown",()=>{wf=performance.now()});var ra=Tt("shots");Tt("album").onclick=()=>{ra.showModal(),ra.querySelectorAll("img[data-src]").forEach((e)=>{e.src=e.dataset.src,e.removeAttribute("data-src")})};ra.addEventListener("click",(e)=>{if(e.target===ra||e.target.closest(".x"))ra.close()});addEventListener("keydown",(e)=>{if(di==="game")return En.key(e);if(di==="title")return;if(e.target.closest?.("button,dialog")&&e.key===" ")return;let t=+e.key;if(t>=1&&t<=_s.length)ji(_s[t-1].id);else if(e.key===" ")e.preventDefault(),gh(!la);else if(e.key==="h")document.body.classList.toggle("bare")});var ch=-1,hh=Tt("cap");function Ef(){let e=-1;if(Xc.forEach((t,n)=>{if(ui>=t[0]&&ui<t[1])e=n}),e===ch)return;if(ch=e,e>=0)hh.textContent=Xc[e][2];hh.classList.toggle("on",e>=0)}var nx=0;if(ca)Ft.shadowMap.autoUpdate=!1;function Fo(){if(ca)Ft.shadowMap.needsUpdate=nx++%2===0;Ft.clear(),Ft.render(ha,et),Ft.render(Es,et),Ft.render(Ki,et)}var Io=0,ix=Object.keys(ah).filter((e)=>/ban_front|back_front|fringe|braid/.test(e)).map((e)=>ah[e]);function _h(){let e=df(et.aspect),t=innerWidth,n=innerHeight;et.clearViewOffset(),et.position.copy(mn(...e.eye)),tn.target.copy(mn(...e.at)),et.fov=e.fov,et.lookAt(tn.target),et.updateProjectionMatrix(),et.updateMatrixWorld(),kt=null;let[i,s]=En.fit(et);et.setViewOffset(t,n,-i,s,t,n)}function ua(e,t=1600){let n=di;if(di=e,document.body.classList.remove("title","view","game","bare"),document.body.classList.add(e),tn.enabled=e==="view",fr)ko(!1);for(let i of ix)i.position.z=e==="game"?0.14:0,i.updateMatrix();if(oa.uniforms.k.value=1,Tt("title").hidden=e!=="title",e!=="view")hh.classList.remove("on"),ch=-1;if(e==="game")En.enter(),_h();else{if(n==="game")En.leave();if(et.clearViewOffset(),gh(!0),ys=null,ji(e==="title"?"title":Ri.get("view")||"photo",t),e==="title"){let i=0;try{i=+localStorage.getItem("ikayaki.best")||0}catch{}Tt("best").textContent=i?`最高記録　¥${i.toLocaleString("ja-JP")}`:""}}}var ih=0,Tf=(e)=>{if(ih)return;ih=1,Tt("fade").classList.add("on"),setTimeout(()=>{ua(e,0),requestAnimationFrame(()=>requestAnimationFrame(()=>{Tt("fade").classList.remove("on"),ih=0}))},aa?0:280)};Tt("start").onclick=()=>{let e=!0;try{e=localStorage.getItem("ikayaki.sound")!=="0"}catch{}Mf(e),Tf("game")};Tt("look").onclick=()=>ua("view");Tt("home").onclick=()=>ua("title");Tt("quit").onclick=Tt("leave").onclick=()=>Tf("title");document.addEventListener("visibilitychange",()=>{if(document.hidden&&di==="game")En.pause(!0);ws.hush(document.hidden)});En=ff({root:Ss[1],over:Ki,cam:et,AN:pn,AD:dr,actors:fi,props:Ms,lods:vf,squid:vs,mkActor:yf,B:mn,calm:aa,coarse:ca,snd:ws});var Af=(e)=>{if(!kt)return;kt.t+=e*1000;let t=Wb(Bn(kt.t/kt.ms,0,1));if(et.position.lerpVectors(kt.e0,kt.e,t),tn.target.lerpVectors(kt.a0,kt.a,t),et.fov=kt.f0+(kt.f-kt.f0)*t,et.updateProjectionMatrix(),kt.t>=kt.ms)kt=null};function Rf(e){if(!En.paused)ui=(ui+e)%pn.T;Af(e),et.lookAt(tn.target);let t=En.shake(e);if(t>0&&!kt)et.rotateZ(Math.sin(t*60)*0.012*t);et.updateMatrixWorld(),oh(fi.woman,e),oh(fi.cook,e),En.frame(e);let n=En.heat();oa.uniforms.k.value+=(0.1+n*0.13-oa.uniforms.k.value)*Math.min(1,e*2),ws.game(n,En.S?.queue.length||0,En.paused)}function Cf(e){if(requestAnimationFrame(Cf),document.hidden){Lo=e;return}let t=Math.min(0.1,(e-Lo)/1000||0);if(Lo=e,Io+=t,oa.uniforms.t.value=Io,di==="game")Rf(t);else{if(la)ui=(ui+t)%pn.T;if(Af(t),fr){lh+=t;let n=_s.filter((s)=>s.tour),i=Math.floor(lh/9)%n.length;if(ys!==n[i])ji(n[i].id,3200);if(!kt){let s=t*0.035*(i%2?-1:1),r=et.position.clone().sub(tn.target).applyAxisAngle(et.up,s);et.position.copy(tn.target).add(r)}}if(di==="title"&&!kt&&!aa){let n=mn(...ys.eye);et.position.set(n.x+Math.sin(Io*0.22)*0.22,n.y+Math.sin(Io*0.17)*0.04,n.z)}if(tn.update(),ex(),ph(ui,la?t:0),ws.update(et.position.distanceTo(mn(0.67,0.6,0.95)),ui),di==="view")Ef()}if(Fo(),t>0.034)Po++;else if(t<0.019)nh++;if(Po+nh>90){if(Po>60&&Do>0.55&&!Ri.has("px"))Do=Math.max(0.55,Do-0.15),mh();Po=nh=0}}var sx=Ri.has("shot")||Ri.has("view")||Ri.has("t");ua(sx?"view":"title",0);ph(ui,0);{let e=new Nt(vs.geo[0],vs.mat({uD:{value:new Fe},uK:{value:0}}));e.scale.setScalar(0.0001),Ss[1].add(e)}for(let e in fi)fi[e].g.visible=!0;for(let e in Ms)Ms[e].visible=!0;await Promise.all([ha,Es,Ki].map((e)=>Ft.compileAsync(e,et)));Fo();if(Ri.has("shot"))window.ika={game:En,setMode:ua,gameStep:Rf,stand:_h,go:ji,draw:Fo,cam:et,oc:tn,VIEWS:_s,R:Ft,actors:fi,props:Ms,scenes:[ha,Es,Ki],set:(e,t,n={})=>{if(ui=e,t)ji(t,0);if(n.eye)et.position.copy(mn(...n.eye)),tn.target.copy(mn(...n.at)),et.fov=n.fov,et.updateProjectionMatrix(),et.lookAt(tn.target);return ph(e,0),oa.uniforms.t.value=e+20,Ef(),Fo(),Ft.info.render.triangles}},document.body.classList.add("bare");else requestAnimationFrame((e)=>{Lo=e,Cf(e)});document.body.classList.add("ready");setTimeout(()=>Tt("load").remove(),900);
