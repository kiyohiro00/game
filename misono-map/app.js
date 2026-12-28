var Ju="188";var Zu=0,Yc=1,$u=2;var us=1,Qu=2,la=3,ha=0,Mn=1,Ae=2,fs=0,nr=1,ir=2,Jc=3,Zc=4,Mo=5;var Ki=100,tf=101,ef=102,nf=103,sf=104,af=200,So=201,rf=202,of=203,cf=204,wo=205,lf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,xf=214,bf=0,vf=1,_f=2,$c=3,yf=4,Mf=5,Sf=6,wf=7,Ef=0,Tf=1,Af=2,Kn=0,Qc=1,tl=2,el=3,nl=4,il=5,sl=6,al=7;var ds=301,Yi=302,sr=303,ar=304,ua=1000,ps=1001,Rf=1002,Gn=1003,Eo=1004;var rl=1005;var Qe=1006,Cf=1007;var dn=1008;var pn=1009,Pf=1010,If=1011,rr=1012,ol=1013,bi=1014,Un=1015,Sn=1016,cl=1017,ll=1018,ms=1020,Lf=35902,Df=35899,Nf=1021,Ff=1022,Ye=1023,gs=1026,Fi=1027,fa=1028,or=1029,xs=1030,hl=1031;var ul=1033,To=33776,Ao=33777,Ro=33778,Co=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,bl=37496,vl=37488,_l=37489,Po=37490,yl=37491,Ml=37808,Sl=37809,wl=37810,El=37811,Tl=37812,Al=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Nl=37820,Fl=37821,Ul=36492,kl=36494,Ol=36495,zl=36283,Bl=36284,Io=36285,Hl=36286;var Gl=0,Uf=1,In="",Wn="srgb",Wl="srgb-linear",Vl="linear",Be="srgb";var kf=512,Of=513,zf=514,ql=515,Bf=516,Hf=517,Xl=518,jl=519;var da=35048;var Kl="300 es",Yl=2000;function bm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var vm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")vm.Float16Array=Float16Array;function _m(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ja(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Gf(){let t=Ja("canvas");return t.style.display="block",t}var hu={},oa=null;function Za(...t){let e="THREE."+t.shift();if(oa)oa("log",e,...t);else console.log(e,...t)}function Wf(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function he(...t){t=Wf(t);let e="THREE."+t.shift();if(oa)oa("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function me(...t){t=Wf(t);let e="THREE."+t.shift();if(oa)oa("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Xn(...t){let e=t.join(" ");if(e in hu)return;hu[e]=!0,he(...t)}function Vf(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var qf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ui{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,$a=180/Math.PI;function bs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[t&255]+_n[t>>8&255]+_n[t>>16&255]+_n[t>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Se(t,e,n){return Math.max(e,Math.min(n,t))}function ym(t,e){return(t%e+e)%e}function yc(t,e,n){return(1-n)*t+n*e}function Lo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Do(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Do(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function jf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Do(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class Kt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=s[a+0],c=s[a+1],g=s[a+2],m=s[a+3];if(h!==m||o!==f||l!==c||u!==g){let _=o*f+l*c+u*g+h*m;if(_<0)f=-f,c=-c,g=-g,m=-m,_=-_;let d=1-r;if(_<0.9995){let p=Math.acos(_),x=Math.sin(p);d=Math.sin(d*p)/x,r=Math.sin(r*p)/x,o=o*d+f*r,l=l*d+c*r,u=u*d+g*r,h=h*d+m*r}else{o=o*d+f*r,l=l*d+c*r,u=u*d+g*r,h=h*d+m*r;let p=1/Math.sqrt(o*o+l*l+u*u+h*h);o*=p,l*=p,u*=p,h*=p}}t[e]=o,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],l=n[i+2],u=n[i+3],h=s[a],f=s[a+1],c=s[a+2],g=s[a+3];return t[e]=r*g+u*h+o*c-l*f,t[e+1]=o*g+u*f+l*h-r*c,t[e+2]=l*g+u*c+r*f-o*h,t[e+3]=u*g-r*h-o*f-l*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,l=r(n/2),u=r(i/2),h=r(s/2),f=o(n/2),c=o(i/2),g=o(s/2);switch(a){case"XYZ":this._x=f*u*h+l*c*g,this._y=l*c*h-f*u*g,this._z=l*u*g+f*c*h,this._w=l*u*h-f*c*g;break;case"YXZ":this._x=f*u*h+l*c*g,this._y=l*c*h-f*u*g,this._z=l*u*g-f*c*h,this._w=l*u*h+f*c*g;break;case"ZXY":this._x=f*u*h-l*c*g,this._y=l*c*h+f*u*g,this._z=l*u*g+f*c*h,this._w=l*u*h-f*c*g;break;case"ZYX":this._x=f*u*h-l*c*g,this._y=l*c*h+f*u*g,this._z=l*u*g-f*c*h,this._w=l*u*h+f*c*g;break;case"YZX":this._x=f*u*h+l*c*g,this._y=l*c*h+f*u*g,this._z=l*u*g-f*c*h,this._w=l*u*h-f*c*g;break;case"XZY":this._x=f*u*h-l*c*g,this._y=l*c*h-f*u*g,this._z=l*u*g+f*c*h,this._w=l*u*h+f*c*g;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],u=e[6],h=e[10],f=n+r+h;if(f>0){let c=0.5/Math.sqrt(f+1);this._w=0.25/c,this._x=(u-o)*c,this._y=(s-l)*c,this._z=(a-i)*c}else if(n>r&&n>h){let c=2*Math.sqrt(1+n-r-h);this._w=(u-o)/c,this._x=0.25*c,this._y=(i+a)/c,this._z=(s+l)/c}else if(r>h){let c=2*Math.sqrt(1+r-n-h);this._w=(s-l)/c,this._x=(i+a)/c,this._y=0.25*c,this._z=(o+u)/c}else{let c=2*Math.sqrt(1+h-n-r);this._w=(a-i)/c,this._x=(s+l)/c,this._y=(o+u)/c,this._z=0.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:l,_w:u}=e;return this._x=n*u+a*r+i*l-s*o,this._y=i*u+a*o+s*r-n*l,this._z=s*u+a*l+n*o-i*r,this._w=a*u-n*r-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let l=Math.acos(r),u=Math.sin(l);o=Math.sin(o*l)/u,e=Math.sin(e*l)/u,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,l=2*(a*i-r*n),u=2*(r*e-s*i),h=2*(s*n-a*e);return this.x=e+o*l+a*h-r*u,this.y=n+o*u+r*l-s*h,this.z=i+o*h+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mc.copy(this).projectOnVector(t),this.sub(Mc)}reflect(t){return this.sub(Mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Mc=new tt,uu=new kn;class ve{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l)}set(t,e,n,i,s,a,r,o,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=r,u[3]=e,u[4]=s,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],l=n[1],u=n[4],h=n[7],f=n[2],c=n[5],g=n[8],m=i[0],_=i[3],d=i[6],p=i[1],x=i[4],v=i[7],S=i[2],w=i[5],R=i[8];return s[0]=a*m+r*p+o*S,s[3]=a*_+r*x+o*w,s[6]=a*d+r*v+o*R,s[1]=l*m+u*p+h*S,s[4]=l*_+u*x+h*w,s[7]=l*d+u*v+h*R,s[2]=f*m+c*p+g*S,s[5]=f*_+c*x+g*w,s[8]=f*d+c*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],u=t[8];return e*a*u-e*r*l-n*s*u+n*r*o+i*s*l-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],u=t[8],h=u*a-r*l,f=r*o-u*s,c=l*s-a*o,g=e*h+n*f+i*c;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=h*m,t[1]=(i*l-u*n)*m,t[2]=(r*n-i*a)*m,t[3]=f*m,t[4]=(u*e-i*o)*m,t[5]=(i*s-r*e)*m,t[6]=c*m,t[7]=(n*o-l*e)*m,t[8]=(a*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*a+l*r)+a+t,-i*l,i*o,-i*(-l*a+o*r)+r+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Sc=new ve,fu=new ve().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),du=new ve().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Mm(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:fu,fromXYZ:du,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:fu,fromXYZ:du,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var Ee=Mm();function Di(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ra(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Xs;class Jl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Xs===void 0)Xs=Ja("canvas");Xs.width=t.width,Xs.height=t.height;let i=Xs.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ja("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Di(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Di(e[n]/255)*255);else e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Sm=0;class cr{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(wc(i[a].image));else s.push(wc(i[a]))}else s=wc(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function wc(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Jl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return he("Texture: Unable to serialize Texture."),{}}var wm=0,Ec=new tt;class Xe extends Ui{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,l=Xe.DEFAULT_ANISOTROPY,u=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=bs(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=o,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=300;Xe.DEFAULT_ANISOTROPY=1;class Re{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,l=o[0],u=o[4],h=o[8],f=o[1],c=o[5],g=o[9],m=o[2],_=o[6],d=o[10];if(Math.abs(u-f)<0.01&&Math.abs(h-m)<0.01&&Math.abs(g-_)<0.01){if(Math.abs(u+f)<0.1&&Math.abs(h+m)<0.1&&Math.abs(g+_)<0.1&&Math.abs(l+c+d-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(c+1)/2,S=(d+1)/2,w=(u+f)/4,R=(h+m)/4,b=(g+_)/4;if(x>v&&x>S)if(x<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(x),i=w/n,s=R/n;else if(v>S)if(v<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(v),n=w/i,s=b/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=R/s,i=b/s;return this.set(n,i,s,e),this}let p=Math.sqrt((_-g)*(_-g)+(h-m)*(h-m)+(f-u)*(f-u));if(Math.abs(p)<0.001)p=1;return this.x=(_-g)/p,this.y=(h-m)/p,this.z=(f-u)/p,this.w=Math.acos((l+c+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zl extends Ui{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Xe({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let r=this.textures[s],o=r.images?r.images[0]:r.image;if(o.width=t,o.height=e,o.depth=n,r.isData3DTexture!==!0)r.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Zl{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class vs extends Xe{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $l extends Xe{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ye{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,l,u,h,f,c,g,m,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l,u,h,f,c,g,m,_)}set(t,e,n,i,s,a,r,o,l,u,h,f,c,g,m,_){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=s,d[5]=a,d[9]=r,d[13]=o,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=c,d[7]=g,d[11]=m,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/js.setFromMatrixColumn(t,0).length(),s=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),l=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=a*u,c=a*h,g=r*u,m=r*h;e[0]=o*u,e[4]=-o*h,e[8]=l,e[1]=c+g*l,e[5]=f-m*l,e[9]=-r*o,e[2]=m-f*l,e[6]=g+c*l,e[10]=a*o}else if(t.order==="YXZ"){let f=o*u,c=o*h,g=l*u,m=l*h;e[0]=f+m*r,e[4]=g*r-c,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-r,e[2]=c*r-g,e[6]=m+f*r,e[10]=a*o}else if(t.order==="ZXY"){let f=o*u,c=o*h,g=l*u,m=l*h;e[0]=f-m*r,e[4]=-a*h,e[8]=g+c*r,e[1]=c+g*r,e[5]=a*u,e[9]=m-f*r,e[2]=-a*l,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let f=a*u,c=a*h,g=r*u,m=r*h;e[0]=o*u,e[4]=g*l-c,e[8]=f*l+m,e[1]=o*h,e[5]=m*l+f,e[9]=c*l-g,e[2]=-l,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let f=a*o,c=a*l,g=r*o,m=r*l;e[0]=o*u,e[4]=m-f*h,e[8]=g*h+c,e[1]=h,e[5]=a*u,e[9]=-r*u,e[2]=-l*u,e[6]=c*h+g,e[10]=f-m*h}else if(t.order==="XZY"){let f=a*o,c=a*l,g=r*o,m=r*l;e[0]=o*u,e[4]=-h,e[8]=l*u,e[1]=f*h+m,e[5]=a*u,e[9]=c*h-g,e[2]=g*h-c,e[6]=r*u,e[10]=m*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Em,t,Tm)}lookAt(t,e,n){let i=this.elements;if(Bn.subVectors(t,e),Bn.lengthSq()===0)Bn.z=1;if(Bn.normalize(),Vi.crossVectors(n,Bn),Vi.lengthSq()===0){if(Math.abs(n.z)===1)Bn.x+=0.0001;else Bn.z+=0.0001;Bn.normalize(),Vi.crossVectors(n,Bn)}return Vi.normalize(),Hr.crossVectors(Bn,Vi),i[0]=Vi.x,i[4]=Hr.x,i[8]=Bn.x,i[1]=Vi.y,i[5]=Hr.y,i[9]=Bn.y,i[2]=Vi.z,i[6]=Hr.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],l=n[12],u=n[1],h=n[5],f=n[9],c=n[13],g=n[2],m=n[6],_=n[10],d=n[14],p=n[3],x=n[7],v=n[11],S=n[15],w=i[0],R=i[4],b=i[8],T=i[12],U=i[1],z=i[5],y=i[9],C=i[13],P=i[2],L=i[6],N=i[10],I=i[14],M=i[3],E=i[7],A=i[11],D=i[15];return s[0]=a*w+r*U+o*P+l*M,s[4]=a*R+r*z+o*L+l*E,s[8]=a*b+r*y+o*N+l*A,s[12]=a*T+r*C+o*I+l*D,s[1]=u*w+h*U+f*P+c*M,s[5]=u*R+h*z+f*L+c*E,s[9]=u*b+h*y+f*N+c*A,s[13]=u*T+h*C+f*I+c*D,s[2]=g*w+m*U+_*P+d*M,s[6]=g*R+m*z+_*L+d*E,s[10]=g*b+m*y+_*N+d*A,s[14]=g*T+m*C+_*I+d*D,s[3]=p*w+x*U+v*P+S*M,s[7]=p*R+x*z+v*L+S*E,s[11]=p*b+x*y+v*N+S*A,s[15]=p*T+x*C+v*I+S*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],l=t[13],u=t[2],h=t[6],f=t[10],c=t[14],g=t[3],m=t[7],_=t[11],d=t[15],p=o*c-l*f,x=r*c-l*h,v=r*f-o*h,S=a*c-l*u,w=a*f-o*u,R=a*h-r*u;return e*(m*p-_*x+d*v)-n*(g*p-_*S+d*w)+i*(g*x-m*S+d*R)-s*(g*v-m*w+_*R)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],l=t[6],u=t[10];return e*(a*u-r*l)-n*(s*u-r*o)+i*(s*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],u=t[8],h=t[9],f=t[10],c=t[11],g=t[12],m=t[13],_=t[14],d=t[15],p=e*r-n*a,x=e*o-i*a,v=e*l-s*a,S=n*o-i*r,w=n*l-s*r,R=i*l-s*o,b=u*m-h*g,T=u*_-f*g,U=u*d-c*g,z=h*_-f*m,y=h*d-c*m,C=f*d-c*_,P=p*C-x*y+v*z+S*U-w*T+R*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(r*C-o*y+l*z)*L,t[1]=(i*y-n*C-s*z)*L,t[2]=(m*R-_*w+d*S)*L,t[3]=(f*w-h*R-c*S)*L,t[4]=(o*U-a*C-l*T)*L,t[5]=(e*C-i*U+s*T)*L,t[6]=(_*v-g*R-d*x)*L,t[7]=(u*R-f*v+c*x)*L,t[8]=(a*y-r*U+l*b)*L,t[9]=(n*U-e*y-s*b)*L,t[10]=(g*w-m*v+d*p)*L,t[11]=(h*v-u*w-c*p)*L,t[12]=(r*T-a*z-o*b)*L,t[13]=(e*z-n*T+i*b)*L,t[14]=(m*x-g*S-_*p)*L,t[15]=(u*S-h*x+f*p)*L,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,l=s*a,u=s*r;return this.set(l*a+n,l*r-i*o,l*o+i*r,0,l*r+i*o,u*r+n,u*o-i*a,0,l*o-i*r,u*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,l=s+s,u=a+a,h=r+r,f=s*l,c=s*u,g=s*h,m=a*u,_=a*h,d=r*h,p=o*l,x=o*u,v=o*h,{x:S,y:w,z:R}=n;return i[0]=(1-(m+d))*S,i[1]=(c+v)*S,i[2]=(g-x)*S,i[3]=0,i[4]=(c-v)*w,i[5]=(1-(f+d))*w,i[6]=(_+p)*w,i[7]=0,i[8]=(g+x)*R,i[9]=(_-p)*R,i[10]=(1-(f+m))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=js.set(i[0],i[1],i[2]).length(),r=js.set(i[4],i[5],i[6]).length(),o=js.set(i[8],i[9],i[10]).length();if(s<0)a=-a;ei.copy(this);let l=1/a,u=1/r,h=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,e.setFromRotationMatrix(ei),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,u=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),c=(n+i)/(n-i),g,m;if(o)g=s/(a-s),m=a*s/(a-s);else if(r===2000)g=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(r===2001)g=-a/(a-s),m=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,u=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),c=-(n+i)/(n-i),g,m;if(o)g=1/(a-s),m=a/(a-s);else if(r===2000)g=-2/(a-s),m=-(a+s)/(a-s);else if(r===2001)g=-1/(a-s),m=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var js=new tt,ei=new ye,Em=new tt(0,0,0),Tm=new tt(1,1,1),Vi=new tt,Hr=new tt,Bn=new tt,pu=new ye,mu=new kn;class jn{constructor(t=0,e=0,n=0,i=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],l=i[5],u=i[9],h=i[2],f=i[6],c=i[10];switch(e){case"XYZ":if(this._y=Math.asin(Se(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-u,c),this._z=Math.atan2(-a,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(r,c),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-h,c),this._z=Math.atan2(-a,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Se(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(f,c),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,l);break;case"YZX":if(this._z=Math.asin(Se(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(r,c);break;case"XZY":if(this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(r,s);else this._x=Math.atan2(-u,c),this._y=0;break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class lr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Am=0,gu=new tt,Ks=new kn,Ti=new ye,Gr=new tt,Ga=new tt,Rm=new tt,Cm=new kn,xu=new tt(1,0,0),bu=new tt(0,1,0),vu=new tt(0,0,1),_u={type:"added"},Pm={type:"removed"},Ys={type:"childadded",child:null},Tc={type:"childremoved",child:null},Ac=!0,Rc=!0;class De extends Ui{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();let t=new tt,e=new jn,n=new kn,i=new tt(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ye},normalMatrix:{value:new ve}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(bu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(bu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Gr.copy(t);else Gr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ti.lookAt(Ga,Gr,this.up);else Ti.lookAt(Gr,Ga,this.up);if(this.quaternion.setFromRotationMatrix(Ti),i)Ti.extractRotation(i.matrixWorld),Ks.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ks.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return me("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null;else me("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pm),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,t,Rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,l=this.material.length;o<l;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),c=a(t.animations),g=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(u.length>0)n.images=u;if(h.length>0)n.shapes=h;if(f.length>0)n.skeletons=f;if(c.length>0)n.animations=c;if(g.length>0)n.nodes=g}return n.object=i,n;function a(r){let o=[];for(let l in r){let u=r[l];delete u.metadata,o.push(u)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=t}}De.DEFAULT_UP=new tt(0,1,0);class Oe extends De{constructor(){super();this.isGroup=!0,this.type="Group"}}var Im={type:"move"};class hr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let _=e.getJointPose(m,n),d=this._getHandJoint(l,m);if(_!==null)d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius;d.visible=_!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),c=0.02,g=0.005;if(l.inputState.pinching&&f>c+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&f<=c-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(Im)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},as={h:0,s:0,l:0};function Cc(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ee.workingColorSpace){if(t=ym(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Cc(a,s,t+0.3333333333333333),this.g=Cc(a,s,t),this.b=Cc(a,s,t-0.3333333333333333)}return Ee.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)he("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Kf[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else he("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Ee.workingToColorSpace(yn.copy(this),t),Math.round(Se(yn.r*255,0,255))*65536+Math.round(Se(yn.g*255,0,255))*256+Math.round(Se(yn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(yn.copy(this),e);let{r:n,g:i,b:s}=yn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,l,u=(r+a)/2;if(r===a)o=0,l=0;else{let h=a-r;switch(l=u<=0.5?h/(a+r):h/(2-a-r),a){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t="srgb"){Ee.workingToColorSpace(yn.copy(this),t);let{r:e,g:n,b:i}=yn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(ni),t.getHSL(as),ni.s===0)ni.h=as.h;if(as.s===0)as.h=ni.h;let n=yc(ni.h,as.h,e),i=yc(ni.s,as.s,e),s=yc(ni.l,as.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var yn=new $t;$t.NAMES=Kf;class _s extends De{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var ii=new tt,Ai=new tt,Pc=new tt,Ri=new tt,Js=new tt,Zs=new tt,yu=new tt,Ic=new tt,Lc=new tt,Dc=new tt,Nc=new Re,Fc=new Re,Uc=new Re;class Ii{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ii.subVectors(t,e),i.cross(ii);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ii.subVectors(i,e),Ai.subVectors(n,e),Pc.subVectors(t,e);let a=ii.dot(ii),r=ii.dot(Ai),o=ii.dot(Pc),l=Ai.dot(Ai),u=Ai.dot(Pc),h=a*l-r*r;if(h===0)return s.set(0,0,0),null;let f=1/h,c=(l*o-r*u)*f,g=(a*u-r*o)*f;return s.set(1-c-g,g,c)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Ri)===null)return!1;return Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,Ri)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ri.x),o.addScaledVector(a,Ri.y),o.addScaledVector(r,Ri.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return Nc.setScalar(0),Fc.setScalar(0),Uc.setScalar(0),Nc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Uc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Nc,s.x),a.addScaledVector(Fc,s.y),a.addScaledVector(Uc,s.z),a}static isFrontFacing(t,e,n,i){return ii.subVectors(n,e),Ai.subVectors(t,e),ii.cross(Ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ii.cross(Ai).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Ii.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;Js.subVectors(i,n),Zs.subVectors(s,n),Ic.subVectors(t,n);let o=Js.dot(Ic),l=Zs.dot(Ic);if(o<=0&&l<=0)return e.copy(n);Lc.subVectors(t,i);let u=Js.dot(Lc),h=Zs.dot(Lc);if(u>=0&&h<=u)return e.copy(i);let f=o*h-u*l;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),e.copy(n).addScaledVector(Js,a);Dc.subVectors(t,s);let c=Js.dot(Dc),g=Zs.dot(Dc);if(g>=0&&c<=g)return e.copy(s);let m=c*l-o*g;if(m<=0&&l>=0&&g<=0)return r=l/(l-g),e.copy(n).addScaledVector(Zs,r);let _=u*g-c*h;if(_<=0&&h-u>=0&&c-g>=0)return yu.subVectors(s,i),r=(h-u)/(h-u+(c-g)),e.copy(i).addScaledVector(yu,r);let d=1/(_+m+f);return a=m*d,r=f*d,e.copy(n).addScaledVector(Js,a).addScaledVector(Zs,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Vn{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,si);else si.fromBufferAttribute(s,a);si.applyMatrix4(t.matrixWorld),this.expandByPoint(si)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Wr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Wr.copy(n.boundingBox)}Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Wa),Vr.subVectors(this.max,Wa),$s.subVectors(t.a,Wa),Qs.subVectors(t.b,Wa),ta.subVectors(t.c,Wa),!kc(Lm,$s,Qs,ta,Vr))return!1;qi.subVectors(Qs,$s),Xi.subVectors(ta,Qs),rs.subVectors($s,ta);let e=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-rs.z,rs.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,rs.z,0,-rs.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-rs.y,rs.x,0];if(!kc(e,$s,Qs,ta,Vr))return!1;return qr.crossVectors(qi,Xi),e=[qr.x,qr.y,qr.z],kc(e,$s,Qs,ta,Vr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(si).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Ci=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],si=new tt,Wr=new Vn,$s=new tt,Qs=new tt,ta=new tt,qi=new tt,Xi=new tt,rs=new tt,Wa=new tt,Vr=new tt,qr=new tt,os=new tt,Lm=[1,0,0,0,1,0,0,0,1];function kc(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){os.fromArray(t,a);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),u=n.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var $e=new tt,Xr=new Kt,Dm=0;class Te extends Ui{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Do(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.array)}}class pa extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ma extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Nm=new Vn,Va=new tt,Oc=new tt;class Dn{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Nm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Va.subVectors(t,this.center);let e=Va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Va,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Va.copy(t.center).add(Oc)),this.expandByPoint(Va.copy(t.center).sub(Oc));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Fm=0,qn=new ye,zc=new De,ea=new tt,Hn=new Vn,qa=new Vn,mi=new tt,jr=new tt,Kr=new tt;class _e extends Ui{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((bm(t))?ma:pa)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ve().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Vn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Hn.setFromBufferAttribute(s),this.morphTargetsRelative)jr.addVectors(this.boundingBox.min,Hn.min),Kr.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(Kr);else this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Dn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if(qa.setFromBufferAttribute(r),this.morphTargetsRelative)jr.addVectors(Hn.min,qa.min),Kr.addVectors(Hn.max,qa.max),Hn.expandByPoint(jr),Hn.expandByPoint(Kr);else Hn.expandByPoint(qa.min),Hn.expandByPoint(qa.max)}Hn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)mi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(mi));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let l=0,u=r.count;l<u;l++){if(mi.fromBufferAttribute(r,l),o)ea.fromBufferAttribute(t,l),mi.add(ea);i=Math.max(i,n.distanceToSquared(mi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)r[T]=new tt,o[T]=new tt;let u=new tt,h=new tt,f=new tt,c=new Kt,g=new Kt,m=new Kt,_=new tt,d=new tt;function p(T,U,z){l[T]=l[U]=l[z]=1,u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,z),c.fromBufferAttribute(s,T),g.fromBufferAttribute(s,U),m.fromBufferAttribute(s,z),h.sub(u),f.sub(u),g.sub(c),m.sub(c);let y=1/(g.x*m.y-m.x*g.y);if(!isFinite(y))return;_.copy(h).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(y),d.copy(f).multiplyScalar(g.x).addScaledVector(h,-m.x).multiplyScalar(y),r[T].add(_),r[U].add(_),r[z].add(_),o[T].add(d),o[U].add(d),o[z].add(d)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let T=0,U=x.length;T<U;++T){let z=x[T],{start:y,count:C}=z;for(let P=y,L=Math.min(t.count,y+C);P<L;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new tt,S=new tt,w=new tt,R=new tt;function b(T){w.fromBufferAttribute(i,T),R.copy(w);let U=r[T];if(v.copy(U),v.sub(w.multiplyScalar(w.dot(U))).normalize(),v.lengthSq()===0){if(Math.abs(R.x)<0.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(R,v).normalize()}S.crossVectors(R,U);let y=S.dot(o[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,y)}for(let T=0,U=n.count;T<U;++T)if(l[T])b(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,c=n.count;f<c;f++)n.setXYZ(f,0,0,0);let i=new tt,s=new tt,a=new tt,r=new tt,o=new tt,l=new tt,u=new tt,h=new tt;if(t)for(let f=0,c=t.count;f<c;f+=3){let g=t.getX(f+0),m=t.getX(f+1),_=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,_),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),r.add(u),o.add(u),l.add(u),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,c=e.count;f<c;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(r,o){let{array:l,itemSize:u,normalized:h}=r,f=new l.constructor(o.length*u),c=0,g=0;for(let m=0,_=o.length;m<_;m++){if(r.isInterleavedBufferAttribute)c=o[m]*r.data.stride+r.offset;else c=o[m]*u;for(let d=0;d<u;d++)f[g++]=l[c++]}return new Te(f,u,h)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new _e,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],l=t(o,n);e.setAttribute(r,l)}let s=this.morphAttributes;for(let r in s){let o=[],l=s[r];for(let u=0,h=l.length;u<h;u++){let f=l[u],c=t(f,n);o.push(c)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let h=0,f=l.length;h<f;h++){let c=l[h];u.push(c.toJSON(t.data))}if(u.length>0)i[o]=u,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,c=h.length;f<c;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ur{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};let e=Mu(this.array);if(t.arrayBuffers[e]===void 0)t.arrayBuffers[e]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};let e=Mu(this.array);if(t.arrayBuffers[e]===void 0)t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Mu(t){if(t.buffer._uuid===void 0)t.buffer._uuid=bs();if(t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer._uuid;return t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var Cn=new tt;class Ji{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Do(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];if(this.normalized)e=this._denormalize(e);return e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)e=this._denormalize(e);return e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)e=this._denormalize(e);return e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)e=this._denormalize(e);return e}setXY(t,e,n){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new Ji(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.data.array)}}var Bc=new tt,Um=new tt,km=new ve;class xi{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Bc.subVectors(n,e).cross(Um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Bc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||km.getNormalMatrix(t),i=this.coplanarPoint(Bc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var Om=0;class ki extends Ui{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new $t().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new xi().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Kt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Pi=new tt,Hc=new tt,Yr=new tt,Jr=new tt;class Zi{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Hc.copy(t).add(e).multiplyScalar(0.5),Yr.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(Hc);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(Yr),r=Jr.dot(this.direction),o=-Jr.dot(Yr),l=Jr.lengthSq(),u=Math.abs(1-a*a),h,f,c,g;if(u>0)if(h=a*o-r,f=a*r-o,g=s*u,h>=0)if(f>=-g)if(f<=g){let m=1/u;h*=m,f*=m,c=h*(h+a*f+2*r)+f*(a*h+f+2*o)+l}else f=s,h=Math.max(0,-(a*f+r)),c=-h*h+f*(f+2*o)+l;else f=-s,h=Math.max(0,-(a*f+r)),c=-h*h+f*(f+2*o)+l;else if(f<=-g)h=Math.max(0,-(-a*s+r)),f=h>0?-s:Math.min(Math.max(-s,-o),s),c=-h*h+f*(f+2*o)+l;else if(f<=g)h=0,f=Math.min(Math.max(-s,-o),s),c=f*(f+2*o)+l;else h=Math.max(0,-(a*s+r)),f=h>0?s:Math.min(Math.max(-s,-o),s),c=-h*h+f*(f+2*o)+l;else f=a>0?-s:s,h=Math.max(0,-(a*f+r)),c=-h*h+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Hc).addScaledVector(Yr,f);return c}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;if(l>=0)n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l;else n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l;if(u>=0)s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u;else s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(h>=0)r=(t.min.z-f.z)*h,o=(t.max.z-f.z)*h;else r=(t.max.z-f.z)*h,o=(t.min.z-f.z)*h;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:l,z:u}=r,h=t.x-a.x,f=t.y-a.y,c=t.z-a.z,g=e.x-a.x,m=e.y-a.y,_=e.z-a.z,d=n.x-a.x,p=n.y-a.y,x=n.z-a.z,v=Math.abs(o),S=Math.abs(l),w=Math.abs(u),R,b,T,U,z,y,C,P,L,N,I,M;if(v>=S&&v>=w)if(T=o,y=h,L=g,M=d,o>=0)R=l,b=u,U=f,z=c,C=m,P=_,N=p,I=x;else R=u,b=l,U=c,z=f,C=_,P=m,N=x,I=p;else if(S>=w)if(T=l,y=f,L=m,M=p,l>=0)R=u,b=o,U=c,z=h,C=_,P=g,N=x,I=d;else R=o,b=u,U=h,z=c,C=g,P=_,N=d,I=x;else if(T=u,y=c,L=_,M=x,u>=0)R=o,b=l,U=h,z=f,C=g,P=m,N=d,I=p;else R=l,b=o,U=f,z=h,C=m,P=g,N=p,I=d;if(T===0)return null;let E=R/T,A=b/T,D=1/T,F=U-E*y,G=z-A*y,B=C-E*L,X=P-A*L,j=N-E*M,J=I-A*M,et=j*X-J*B,gt=F*J-G*j,St=B*G-X*F;if(i){if(et<0||gt<0||St<0)return null}else if((et<0||gt<0||St<0)&&(et>0||gt>0||St>0))return null;let ut=et+gt+St;if(ut===0)return null;let rt=D*(et*y+gt*L+St*M);if(ut>0?rt<0:rt>0)return null;return this.at(rt/ut,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ri extends ki{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Su=new ye,cs=new Zi,Zr=new Dn,wu=new tt,$r=new tt,Qr=new tt,to=new tt,Eu=new tt,Tu=new tt,Au=new tt,eo=new Kt,no=new Kt,io=new Kt,Gc=new Re,so=new Re,Ru=new tt,ao=new tt;class ne extends De{constructor(t=new _e,e=new ri){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],a=i.morphAttributes[t],r=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){so.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=o[l];if(h===0)continue;if(Gc.fromBufferAttribute(a[l],e),r)so.addScaledVector(Gc,h);else so.addScaledVector(Gc.sub(n),h)}n.add(so)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),cs.copy(t.ray).recast(t.near),Zr.containsPoint(cs.origin)===!1){if(cs.intersectSphere(Zr,wu)===null)return;if(cs.origin.distanceToSquared(wu)>(t.far-t.near)**2)return}if(Su.copy(s).invert(),cs.copy(t.ray).applyMatrix4(Su),n.boundingBox!==null){if(cs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,cs)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,{groups:f,drawRange:c}=s;if(r!==null)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){let _=f[g],d=a[_.materialIndex],p=Math.max(_.start,c.start),x=Math.min(r.count,Math.min(_.start+_.count,c.start+c.count));for(let v=p,S=x;v<S;v+=3){let w=r.getX(v),R=r.getX(v+1),b=r.getX(v+2);if(i=ro(this,d,t,n,l,u,h,w,R,b),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let g=Math.max(0,c.start),m=Math.min(r.count,c.start+c.count);for(let _=g,d=m;_<d;_+=3){let p=r.getX(_),x=r.getX(_+1),v=r.getX(_+2);if(i=ro(this,a,t,n,l,u,h,p,x,v),i)i.faceIndex=Math.floor(_/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){let _=f[g],d=a[_.materialIndex],p=Math.max(_.start,c.start),x=Math.min(o.count,Math.min(_.start+_.count,c.start+c.count));for(let v=p,S=x;v<S;v+=3){let w=v,R=v+1,b=v+2;if(i=ro(this,d,t,n,l,u,h,w,R,b),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let g=Math.max(0,c.start),m=Math.min(o.count,c.start+c.count);for(let _=g,d=m;_<d;_+=3){let p=_,x=_+1,v=_+2;if(i=ro(this,a,t,n,l,u,h,p,x,v),i)i.faceIndex=Math.floor(_/3),e.push(i)}}}}function zm(t,e,n,i,s,a,r,o){let l;if(e.side===1)l=i.intersectTriangle(r,a,s,!0,o);else l=i.intersectTriangle(s,a,r,e.side===0,o);if(l===null)return null;ao.copy(o),ao.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(ao);if(u<n.near||u>n.far)return null;return{distance:u,point:ao.clone(),object:t}}function ro(t,e,n,i,s,a,r,o,l,u){t.getVertexAttribute("position",o,$r),t.getVertexAttribute("position",l,Qr),t.getVertexAttribute("position",u,to);let h=zm(t,e,n,i,$r,Qr,to,Ru);if(h){let f=new tt;if(Ii.getBarycoord(Ru,$r,Qr,to,f),s)t.getVertexAttribute("uv",o,eo),t.getVertexAttribute("uv",l,no),t.getVertexAttribute("uv",u,io),h.uv=new Kt().addScaledVector(eo,f.x).addScaledVector(no,f.y).addScaledVector(io,f.z);if(a)t.getVertexAttribute("uv1",o,eo),t.getVertexAttribute("uv1",l,no),t.getVertexAttribute("uv1",u,io),h.uv1=new Kt().addScaledVector(eo,f.x).addScaledVector(no,f.y).addScaledVector(io,f.z);if(r){if(t.getVertexAttribute("normal",o,Eu),t.getVertexAttribute("normal",l,Tu),t.getVertexAttribute("normal",u,Au),h.normal=new tt().addScaledVector(Eu,f.x).addScaledVector(Tu,f.y).addScaledVector(Au,f.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let c={a:o,b:l,c:u,normal:new tt,materialIndex:0};Ii.getNormal($r,Qr,to,c.normal),h.face=c,h.barycoord=f}return h}class mn extends Xe{constructor(t=null,e=1,n=1,i,s,a,r,o,l=1003,u=1003,h,f){super(null,a,r,o,l,u,i,s,h,f);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni extends Te{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var na=new ye,Cu=new ye,oo=[],Pu=new Vn,Bm=new ye,Xa=new ne,ja=new Dn;class un extends ne{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bm)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Vn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,na),Pu.copy(t.boundingBox).applyMatrix4(na),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Dn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,na),ja.copy(t.boundingSphere).applyMatrix4(na),this.boundingSphere.union(ja)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ja.copy(this.boundingSphere),ja.applyMatrix4(n),t.ray.intersectsSphere(ja)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,na),Cu.multiplyMatrices(n,na),Xa.matrixWorld=Cu,Xa.raycast(t,oo);for(let a=0,r=oo.length;a<r;a++){let o=oo[a];o.instanceId=s,o.object=this,e.push(o)}oo.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new mn(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ls=new Dn,Hm=new Kt(0.5,0.5),co=new tt;class ai{constructor(t=new xi,e=new xi,n=new xi,i=new xi,s=new xi,a=new xi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],u=s[4],h=s[5],f=s[6],c=s[7],g=s[8],m=s[9],_=s[10],d=s[11],p=s[12],x=s[13],v=s[14],S=s[15];if(i[0].setComponents(l-a,c-u,d-g,S-p).normalize(),i[1].setComponents(l+a,c+u,d+g,S+p).normalize(),i[2].setComponents(l+r,c+h,d+m,S+x).normalize(),i[3].setComponents(l-r,c-h,d-m,S-x).normalize(),n)i[4].setComponents(o,f,_,v).normalize(),i[5].setComponents(l-o,c-f,d-_,S-v).normalize();else if(i[4].setComponents(l-o,c-f,d-_,S-v).normalize(),e===2000)i[5].setComponents(l+o,c+f,d+_,S+v).normalize();else if(e===2001)i[5].setComponents(o,f,_,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Hm.distanceTo(t.center);return ls.radius=0.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(co.x=i.normal.x>0?t.max.x:t.min.x,co.y=i.normal.y>0?t.max.y:t.min.y,co.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Iu=new ye;class No{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Iu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ai;n[i].setFromProjectionMatrix(Iu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new ai;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new No().copy(this)}}class ys extends ki{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var _o=new tt,yo=new tt,Lu=new ye,Ka=new Zi,lo=new Dn,Wc=new tt,Du=new tt;class Ql extends De{constructor(t=new _e,e=new ys){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)_o.fromBufferAttribute(e,i-1),yo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=_o.distanceTo(yo);t.setAttribute("lineDistance",new Qt(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(lo.copy(n.boundingSphere),lo.applyMatrix4(i),lo.radius+=s,t.ray.intersectsSphere(lo)===!1)return;Lu.copy(i).invert(),Ka.copy(t.ray).applyMatrix4(Lu);let r=s/i.getMaxScaleOnAxis(),o=r*r,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let c=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let m=c,_=g-1;m<_;m+=l){let d=u.getX(m),p=u.getX(m+1),x=ho(this,t,Ka,o,d,p,m);if(x)e.push(x)}if(this.isLineLoop){let m=u.getX(g-1),_=u.getX(c),d=ho(this,t,Ka,o,m,_,g-1);if(d)e.push(d)}}else{let c=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=c,_=g-1;m<_;m+=l){let d=ho(this,t,Ka,o,m,m+1,m);if(d)e.push(d)}if(this.isLineLoop){let m=ho(this,t,Ka,o,g-1,c,g-1);if(m)e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function ho(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(_o.fromBufferAttribute(o,s),yo.fromBufferAttribute(o,a),n.distanceSqToSegment(_o,yo,Wc,Du)>i)return;Wc.applyMatrix4(t.matrixWorld);let u=e.ray.origin.distanceTo(Wc);if(u<e.near||u>e.far)return;return{distance:u,point:Du.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var Nu=new tt,Fu=new tt;class Ms extends Ql{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Nu.fromBufferAttribute(e,i),Fu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nu.distanceTo(Fu);t.setAttribute("lineDistance",new Qt(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fr extends ki{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Uu=new ye,qc=new Zi,uo=new Dn,fo=new tt;class Fo extends De{constructor(t=new _e,e=new fr){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(uo.copy(n.boundingSphere),uo.applyMatrix4(i),uo.radius+=s,t.ray.intersectsSphere(uo)===!1)return;Uu.copy(i).invert(),qc.copy(t.ray).applyMatrix4(Uu);let r=s/i.getMaxScaleOnAxis(),o=r*r,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),c=Math.min(l.count,a.start+a.count);for(let g=f,m=c;g<m;g++){let _=l.getX(g);fo.fromBufferAttribute(h,_),ku(fo,_,o,i,t,e,this)}}else{let f=Math.max(0,a.start),c=Math.min(h.count,a.start+a.count);for(let g=f,m=c;g<m;g++)fo.fromBufferAttribute(h,g),ku(fo,g,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function ku(t,e,n,i,s,a,r){let o=qc.distanceSqToPoint(t);if(o<n){let l=new tt;qc.closestPointToPoint(t,l),l.applyMatrix4(i);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;a.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Uo extends Xe{constructor(t=[],e=301,n,i,s,a,r,o,l,u){super(t,e,n,i,s,a,r,o,l,u);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $i extends Xe{constructor(t,e,n,i,s,a,r,o,l){super(t,e,n,i,s,a,r,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class vi extends Xe{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,l,u=1026,h=1){if(u!==1026&&u!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,i,s,a,r,o,u,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ko extends vi{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,l=1026){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,i,s,a,r,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Oo extends Xe{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _i extends _e{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],l=[],u=[],h=[],f=0,c=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function g(m,_,d,p,x,v,S,w,R,b,T){let U=v/R,z=S/b,y=v/2,C=S/2,P=w/2,L=R+1,N=b+1,I=0,M=0,E=new tt;for(let A=0;A<N;A++){let D=A*z-C;for(let F=0;F<L;F++){let G=F*U-y;E[m]=G*p,E[_]=D*x,E[d]=P,l.push(E.x,E.y,E.z),E[m]=0,E[_]=0,E[d]=w>0?1:-1,u.push(E.x,E.y,E.z),h.push(F/R),h.push(1-A/b),I+=1}}for(let A=0;A<b;A++)for(let D=0;D<R;D++){let F=f+D+L*A,G=f+D+L*(A+1),B=f+(D+1)+L*(A+1),X=f+(D+1)+L*A;o.push(F,G,X),o.push(G,B,X),M+=6}r.addGroup(c,M,T),c+=M,f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ss extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],r=[],o=[],l=new tt,u=new Kt;a.push(0,0,0),r.push(0,0,1),o.push(0.5,0.5);for(let h=0,f=3;h<=e;h++,f+=3){let c=n+h/e*i;l.x=t*Math.cos(c),l.y=t*Math.sin(c),a.push(l.x,l.y,l.z),r.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,o.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.segments,t.thetaStart,t.thetaLength)}}function Gm(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,a=Yf(t,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,u;if(i)a=jm(t,e,a,n);if(t.length>80*n){o=t[0],l=t[1];let h=o,f=l;for(let c=n;c<s;c+=n){let g=t[c],m=t[c+1];if(g<o)o=g;if(m<l)l=m;if(g>h)h=g;if(m>f)f=m}u=Math.max(h-o,f-l),u=u!==0?32767/u:0}return Qa(a,r,n,o,l,u,0),r}function Yf(t,e,n,i,s){let a;if(s===s0(t,e,n,i)>0)for(let r=e;r<n;r+=i)a=Ou(r/i|0,t[r],t[r+1],a);else for(let r=n-i;r>=e;r-=i)a=Ou(r/i|0,t[r],t[r+1],a);if(a&&ca(a,a.next))er(a),a=a.next;return a}function hs(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(ca(n,n.next)||qe(n.prev,n,n.next)===0)){if(er(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Qa(t,e,n,i,s,a,r){if(!t)return;if(!r&&a)$m(t,i,s,a);let o=t;while(t.prev!==t.next){let l=t.prev,u=t.next;if(a?Vm(t,i,s,a):Wm(t)){e.push(l.i,t.i,u.i),er(t),t=u.next,o=u.next;continue}if(t=u,t===o){if(!r)Qa(hs(t),e,n,i,s,a,1);else if(r===1)t=qm(hs(t),e),Qa(t,e,n,i,s,a,2);else if(r===2)Xm(t,e,n,i,s,a);break}}}function Wm(t){let e=t.prev,n=t,i=t.next;if(qe(e,n,i)>=0)return!1;let s=e.x,a=n.x,r=i.x,o=e.y,l=n.y,u=i.y,h=Math.min(s,a,r),f=Math.min(o,l,u),c=Math.max(s,a,r),g=Math.max(o,l,u),m=i.next;while(m!==e){if(m.x>=h&&m.x<=c&&m.y>=f&&m.y<=g&&Ya(s,o,a,l,r,u,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vm(t,e,n,i){let s=t.prev,a=t,r=t.next;if(qe(s,a,r)>=0)return!1;let o=s.x,l=a.x,u=r.x,h=s.y,f=a.y,c=r.y,g=Math.min(o,l,u),m=Math.min(h,f,c),_=Math.max(o,l,u),d=Math.max(h,f,c),p=Xc(g,m,e,n,i),x=Xc(_,d,e,n,i),{prevZ:v,nextZ:S}=t;while(v&&v.z>=p&&S&&S.z<=x){if(v.x>=g&&v.x<=_&&v.y>=m&&v.y<=d&&v!==s&&v!==r&&Ya(o,h,l,f,u,c,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,S.x>=g&&S.x<=_&&S.y>=m&&S.y<=d&&S!==s&&S!==r&&Ya(o,h,l,f,u,c,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}while(v&&v.z>=p){if(v.x>=g&&v.x<=_&&v.y>=m&&v.y<=d&&v!==s&&v!==r&&Ya(o,h,l,f,u,c,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(S&&S.z<=x){if(S.x>=g&&S.x<=_&&S.y>=m&&S.y<=d&&S!==s&&S!==r&&Ya(o,h,l,f,u,c,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function qm(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!ca(i,s)&&Zf(i,n,n.next,s)&&tr(i,s)&&tr(s,i))e.push(i.i,n.i,s.i),er(n),er(n.next),n=t=s;n=n.next}while(n!==t);return hs(n)}function Xm(t,e,n,i,s,a){let r=t;do{let o=r.next.next;while(o!==r.prev){if(r.i!==o.i&&e0(r,o)){let l=$f(r,o);r=hs(r,r.next),l=hs(l,l.next),Qa(r,e,n,i,s,a,0),Qa(l,e,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==t)}function jm(t,e,n,i){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*i,l=a<r-1?e[a+1]*i:t.length,u=Yf(t,o,l,i,!1);if(u===u.next)u.steiner=!0;s.push(t0(u))}s.sort(Km);for(let a=0;a<s.length;a++)n=Ym(s[a],n);return n}function Km(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Ym(t,e){let n=Jm(t,e);if(!n)return e;let i=$f(n,t);return hs(i,i.next),hs(n,n.next)}function Jm(t,e){let n=e,{x:i,y:s}=t,a=-1/0,r;if(ca(t,n))return n;do{if(ca(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>a){if(a=f,r=n.x<n.next.x?n:n.next,f===i)return r}}n=n.next}while(n!==e);if(!r)return null;let o=r,l=r.x,u=r.y,h=1/0;n=r;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Jf(s<u?i:a,s,l,u,s<u?a:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);if(tr(n,t)&&(f<h||f===h&&(n.x>r.x||n.x===r.x&&Zm(r,n))))r=n,h=f}n=n.next}while(n!==o);return r}function Zm(t,e){return qe(t.prev,t,e.prev)<0&&qe(e.next,t,t.next)<0}function $m(t,e,n,i){let s=t;do{if(s.z===0)s.z=Xc(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Qm(s)}function Qm(t){let e,n=1;do{let i=t,s;t=null;let a=null;e=0;while(i){e++;let r=i,o=0;for(let u=0;u<n;u++)if(o++,r=r.nextZ,!r)break;let l=n;while(o>0||l>0&&r){if(o!==0&&(l===0||!r||i.z<=r.z))s=i,i=i.nextZ,o--;else s=r,r=r.nextZ,l--;if(a)a.nextZ=s;else t=s;s.prevZ=a,a=s}i=r}a.nextZ=null,n*=2}while(e>1);return t}function Xc(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function t0(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Jf(t,e,n,i,s,a,r,o){return(s-r)*(e-o)>=(t-r)*(a-o)&&(t-r)*(i-o)>=(n-r)*(e-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function Ya(t,e,n,i,s,a,r,o){return!(t===r&&e===o)&&Jf(t,e,n,i,s,a,r,o)}function e0(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!n0(t,e)&&(tr(t,e)&&tr(e,t)&&i0(t,e)&&(qe(t.prev,t,e.prev)||qe(t,e.prev,e))||ca(t,e)&&qe(t.prev,t,t.next)>0&&qe(e.prev,e,e.next)>0)}function qe(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ca(t,e){return t.x===e.x&&t.y===e.y}function Zf(t,e,n,i){let s=mo(qe(t,e,n)),a=mo(qe(t,e,i)),r=mo(qe(n,i,t)),o=mo(qe(n,i,e));if(s!==a&&r!==o)return!0;if(s===0&&po(t,n,e))return!0;if(a===0&&po(t,i,e))return!0;if(r===0&&po(n,t,i))return!0;if(o===0&&po(n,e,i))return!0;return!1}function po(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function mo(t){return t>0?1:t<0?-1:0}function n0(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Zf(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function tr(t,e){return qe(t.prev,t,t.next)<0?qe(t,e,t.next)>=0&&qe(t,t.prev,e)>=0:qe(t,e,t.prev)<0||qe(t,t.next,e)<0}function i0(t,e){let n=t,i=!1,s=(t.x+e.x)/2,a=(t.y+e.y)/2;do{if(n.y>a!==n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function $f(t,e){let n=jc(t.i,t.x,t.y),i=jc(e.i,e.x,e.y),s=t.next,a=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function Ou(t,e,n,i){let s=jc(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function er(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function jc(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s0(t,e,n,i){let s=0;for(let a=e,r=n-i;a<n;a+=i)s+=(t[r]-t[a])*(t[a+1]+t[r+1]),r=a;return s}class Qf{static triangulate(t,e,n=2){return Gm(t,e,n)}}class Oi{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Oi.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];zu(t),Bu(n,t);let a=t.length;e.forEach(zu);for(let o=0;o<e.length;o++)i.push(a),a+=e[o].length,Bu(n,e[o]);let r=Qf.triangulate(n,i);for(let o=0;o<r.length;o+=3)s.push(r.slice(o,o+3));return s}}function zu(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Bu(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class oi extends _e{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),l=r+1,u=o+1,h=t/r,f=e/o,c=[],g=[],m=[],_=[];for(let d=0;d<u;d++){let p=d*f-a;for(let x=0;x<l;x++){let v=x*h-s;g.push(v,-p,0),m.push(0,0,1),_.push(x/r),_.push(1-d/o)}}for(let d=0;d<o;d++)for(let p=0;p<r;p++){let x=p+l*d,v=p+l*(d+1),S=p+1+l*(d+1),w=p+1+l*d;c.push(x,v,w),c.push(v,S,w)}this.setIndex(c),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}class dr extends _e{constructor(t=0.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let r=[],o=[],l=[],u=[],h=t,f=(e-t)/i,c=new tt,g=new Kt;for(let m=0;m<=i;m++){for(let _=0;_<=n;_++){let d=s+_/n*a;c.x=h*Math.cos(d),c.y=h*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),g.x=(c.x/e+1)/2,g.y=(c.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let m=0;m<i;m++){let _=m*(n+1);for(let d=0;d<n;d++){let p=d+_,x=p,v=p+n+1,S=p+n+2,w=p+1;r.push(x,v,w),r.push(v,S,w)}}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pr extends _e{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),l=0,u=[],h=new tt,f=new tt,c=[],g=[],m=[],_=[];for(let d=0;d<=n;d++){let p=[],x=d/n,v=a+x*r,S=t*Math.cos(v),w=Math.sqrt(t*t-S*S),R=0;if(d===0&&a===0)R=0.5/e;else if(d===n&&o===Math.PI)R=-0.5/e;for(let b=0;b<=e;b++){let T=b/e,U=i+T*s;h.x=-w*Math.cos(U),h.y=S,h.z=w*Math.sin(U),g.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),_.push(T+R,1-x),p.push(l++)}u.push(p)}for(let d=0;d<n;d++)for(let p=0;p<e;p++){let x=u[d][p+1],v=u[d][p],S=u[d+1][p],w=u[d+1][p+1];if(d!==0||a>0)c.push(x,v,w);if(d!==n-1||o<Math.PI)c.push(v,S,w)}this.setIndex(c),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function ws(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Hu(s))if(s.isRenderTargetTexture)he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function wn(t){let e={};for(let n=0;n<t.length;n++){let i=ws(t[n]);for(let s in i)e[s]=i[s]}return e}function Hu(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function a0(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function th(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return Ee.workingColorSpace}var td={clone:ws,merge:wn},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends ki{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(i.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ve().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class eh extends On{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class be extends ki{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ga extends be{constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){if(this._diffuseRoughness>0!==t>0)this.version++;this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+0.4*t)/(1-0.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){if(this._retroreflectivity>0!==t>0)this.version++;this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class xa extends ki{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nh extends ki{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ia(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function go(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Es{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ih extends Es{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let l=(n-e)*0.5,u=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(o-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,c=this._weightNext,g=(n-e)/(i-e),m=g*g,_=m*g,d=-f*_+2*f*m-f*g,p=(1+f)*_+(-1.5-2*f)*m+(-0.5+f)*g+1,x=(-1-c)*_+(1.5+c)*m+0.5*g,v=c*_-c*m;for(let S=0;S!==r;++S)s[S]=d*a[u+S]+p*a[l+S]+x*a[o+S]+v*a[h+S];return s}}class sh extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,u=(n-e)/(i-e),h=1-u;for(let f=0;f!==r;++f)s[f]=a[l+f]*h+a[o+f]*u;return s}}class ah extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class rh extends Es{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-e)/(i-e),m=1-g;for(let _=0;_!==r;++_)s[_]=a[l+_]*m+a[o+_]*g;return s}let f=r*2,c=t-1;for(let g=0;g!==r;++g){let m=a[l+g],_=a[o+g],d=c*f+g*2,p=h[d],x=h[d+1],v=t*f+g*2,S=u[v],w=u[v+1],R=l0(n,e,p,S,i);s[g]=ed(R,m,x,w,_)}return s}}function ed(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function c0(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function l0(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=ed(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=c0(a,e,n,i,s);if(Math.abs(l)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class Yn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(go(t.settings))n.settings={inTangents:ia(t.settings.inTangents,Array),outTangents:ia(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rh(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(go(this.settings))Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(go(this.settings))Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)me("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)me("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){me("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){me("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(_m(i))for(let r=0,o=i.length;r!==o;++r){let l=i[r];if(isNaN(l)){me("KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,l=t[r],u=t[r+1];if(l!==u&&(r!==1||l!==t[0]))if(!i){let h=r*n,f=h-n,c=h+n;for(let g=0;g!==n;++g){let m=e[h+g];if(m!==e[f+g]||m!==e[c+g]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let h=r*n,f=a*n;for(let c=0;c!==n;++c)e[f+c]=e[h+c]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,l=0;l!==n;++l)e[o+l]=e[r+l];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,go(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Gu(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Wu(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=2301;class Ts extends Yn{constructor(t,e,n){super(t,e,n)}}Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=2300;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;class oh extends Yn{constructor(t,e,n,i){super(t,e,n,i)}}oh.prototype.ValueTypeName="color";class ch extends Yn{constructor(t,e,n,i){super(t,e,n,i)}}ch.prototype.ValueTypeName="number";class lh extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),l=t*r;for(let u=l+r;l!==u;l+=4)kn.slerpFlat(s,0,a,l-r,a,l,o);return s}}class zo extends Yn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}}zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;class As extends Yn{constructor(t,e,n){super(t,e,n)}}As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=2300;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class hh extends Yn{constructor(t,e,n,i){super(t,e,n,i)}}hh.prototype.ValueTypeName="vector";class uh{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(u,a,r)}s=!0},this.itemEnd=function(u){if(a++,i.onProgress!==void 0)i.onProgress(u,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(u){if(i.onError!==void 0)i.onError(u)},this.resolveURL=function(u){if(u=u.normalize("NFC"),o)return o(u);return u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let c=l[h],g=l[h+1];if(c.global)c.lastIndex=0;if(c.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var nd=new uh;class fh{constructor(t){if(this.manager=t!==void 0?t:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}fh.DEFAULT_MATERIAL_NAME="__DEFAULT";class mr extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Bo extends mr{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var Vc=new ye,Vu=new tt,qu=new tt;class Ho{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var xo=new tt,bo=new kn,gi=new tt;class Go extends De{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(xo,bo,gi),gi.x===1&&gi.y===1&&gi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(xo,bo,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(xo,bo,gi),gi.x===1&&gi.y===1&&gi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(xo,bo,gi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ji=new tt,Xu=new Kt,ju=new Kt;class Pn extends Go{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=$a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_c*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(_c*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,ju),e.subVectors(ju,Xu)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_c*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class id extends Ho{constructor(){super(new Pn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=$a*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;if(n!==e.fov||i!==e.aspect||s!==e.far)e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Wo extends mr{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new id}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);if(e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture)e.object.map=this.map.toJSON(t).uuid;return e.object.shadow=this.shadow.toJSON(),e}}class ba extends Go{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=u*this.view.offsetY,o=r-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class sd extends Ho{constructor(){super(new ba(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class gr extends mr{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new sd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class va extends _e{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Vo extends ur{constructor(t,e,n=1){super(t,e);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}var sa=-90,aa=1;class xr extends De{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pn(sa,aa,t,e);i.layers=this.layers,this.add(i);let s=new Pn(sa,aa,t,e);s.layers=this.layers,this.add(s);let a=new Pn(sa,aa,t,e);a.layers=this.layers,this.add(a);let r=new Pn(sa,aa,t,e);r.layers=this.layers,this.add(r);let o=new Pn(sa,aa,t,e);o.layers=this.layers,this.add(o);let l=new Pn(sa,aa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(t.isWebGLRenderer===!0)_=t.state.buffers.depth.getReversed();else _=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,i),_&&t.autoClear===!1)t.clearDepth();t.render(e,u),t.setRenderTarget(h,f,c),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class dh extends Pn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var ph="\\[\\]\\.:\\/",h0=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",u0="[^"+ph.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",mh),d0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),g0=new RegExp("^"+f0+d0+p0+m0+"$"),x0=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"];class ad{constructor(t,e,n){let i=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ue{constructor(t,e,n){this.path=e,this.parsedPath=n||Ue.parseTrackName(e),this.node=Ue.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ue(t,e,n);else return new Ue.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(t){let e=g0.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(x0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ue.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(e.objectIndex)||vo.includes(i)||vo.includes(s)){me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;me("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(a[s]===void 0){me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ue.Composite=ad;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var Ku=new ye;class qo{constructor(t,e,n=0,i=1/0){this.ray=new Zi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ku),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(Yu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Kc(t[i],this,n,e);return n.sort(Yu),n}}function Yu(t,e){return t.distance-e.distance}function Kc(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let a=t.children;for(let r=0,o=a.length;r<o;r++)Kc(a[r],e,n,!0)}}class rd{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}var Li=b0();function b0(){let t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let u=l-127;if(u<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(u<-14)i[l]=1024>>-u-14,i[l|256]=1024>>-u-14|32768,s[l]=-u-1,s[l|256]=-u-1;else if(u<=15)i[l]=u+15<<10,i[l|256]=u+15<<10|32768,s[l]=13,s[l|256]=13;else if(u<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let u=l<<13,h=0;while((u&8388608)===0)u<<=1,h-=8388608;u&=-8388609,h+=947912704,a[l]=u|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:e,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function v0(t){if(Math.abs(t)>65504)he("DataUtils.toHalfFloat(): Value out of range.");t=Se(t,-65504,65504),Li.floatView[0]=t;let e=Li.uint32View[0],n=e>>23&511;return Li.baseTable[n]+((e&8388607)>>Li.shiftTable[n])}function _0(t){let e=t>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[e]+(t&1023)]+Li.exponentTable[e],Li.floatView[0]}class _a{static toHalfFloat(t){return v0(t)}static fromHalfFloat(t){return _0(t)}}function gh(t,e,n,i){let s=y0(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function y0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)he("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Rd(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function M0(t){let e=new WeakMap;function n(l,u){let{array:h,usage:f}=l,c=h.byteLength,g=t.createBuffer();t.bindBuffer(u,g),t.bufferData(u,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=t.HALF_FLOAT;else if(h instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=t.SHORT;else if(h instanceof Uint32Array)m=t.UNSIGNED_INT;else if(h instanceof Int32Array)m=t.INT;else if(h instanceof Int8Array)m=t.BYTE;else if(h instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,u,h){let{array:f,updateRanges:c}=u;if(t.bindBuffer(h,l),c.length===0)t.bufferSubData(h,0,f);else{c.sort(s);let g=0;for(let m=1;m<c.length;m++){let _=c[g],d=c[m];if(d.start<=_.start+_.count+1)_.count=Math.max(_.count,d.start+d.count-_.start);else++g,c[g]=d}c.length=g+1;for(let m=0,_=c.length;m<_;m++){let d=c[m];t.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;let u=e.get(l);if(u)t.deleteBuffer(u.buffer),e.delete(l)}function o(l,u){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=e.get(l);if(!f||f.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,u),h.version=l.version}}return{get:a,remove:r,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,j0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ANISOTROPY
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,_g=`uniform sampler2D dfgLUT;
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
}`,yg=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var _x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,zx=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,jx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,tb=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:S0,alphahash_pars_fragment:w0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:I0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:F0,iridescence_fragment:U0,bumpmap_pars_fragment:k0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:H0,color_fragment:G0,color_pars_fragment:W0,color_pars_vertex:V0,color_vertex:q0,common:X0,defaultnormal_vertex:j0,displacementmap_pars_vertex:K0,displacementmap_vertex:Y0,emissivemap_fragment:J0,emissivemap_pars_fragment:Z0,colorspace_fragment:$0,colorspace_pars_fragment:Q0,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:ag,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:cg,gradientmap_pars_fragment:lg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:bg,lights_physical_fragment:vg,lights_physical_pars_fragment:_g,lights_fragment_begin:yg,lights_fragment_maps:Mg,lights_fragment_end:Sg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Fg,morphcolor_vertex:Ug,morphnormal_vertex:kg,morphtarget_pars_vertex:Og,morphtarget_vertex:zg,normal_fragment_begin:Bg,normal_fragment_maps:Hg,normal_pars_fragment:Gg,normal_pars_vertex:Wg,normal_vertex:Vg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:Yg,opaque_fragment:Jg,packing:Zg,premultiplied_alpha_fragment:$g,project_vertex:Qg,dithering_fragment:tx,dithering_pars_fragment:ex,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:ax,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:cx,skinning_pars_vertex:lx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:fx,specularmap_pars_fragment:dx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:xx,uv_pars_fragment:bx,uv_pars_vertex:vx,uv_vertex:_x,worldpos_vertex:yx,background_vert:Mx,background_frag:Sx,backgroundCube_vert:wx,backgroundCube_frag:Ex,cube_vert:Tx,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distance_vert:Px,distance_frag:Ix,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Nx,linedashed_frag:Fx,meshbasic_vert:Ux,meshbasic_frag:kx,meshlambert_vert:Ox,meshlambert_frag:zx,meshmatcap_vert:Bx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Wx,meshphong_vert:Vx,meshphong_frag:qx,meshphysical_vert:Xx,meshphysical_frag:jx,meshtoon_vert:Kx,meshtoon_frag:Yx,points_vert:Jx,points_frag:Zx,shadow_vert:$x,shadow_frag:Qx,sprite_vert:tb,sprite_frag:eb};class Yo extends Ln{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Uo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _i(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:fs});s.uniforms.tEquirect.value=e;let a=new ne(i,s),r=e.minFilter;if(e.minFilter===dn)e.minFilter=Qe;return new xr(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class _h{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new ne(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===ds||t.mapping===Yi){if(this._cubemapMaterial===null)this._cubemapMaterial=cd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=od(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=cd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=od(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ko(t,e,n){return new Yo(t,{minFilter:dn,generateMipmaps:e,type:Sn,colorSpace:Wl,depthBuffer:n})}function Ma(t,e,n){return new On({name:t,uniforms:e,vertexShader:ce.cube_vert,fragmentShader:n,side:Mn,blending:fs,depthTest:!1,depthWrite:!1})}function od(t){return Ma(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cd(t){return Ma(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nb=256,ld=256,ib=512;class Cd{constructor(t){this._cubeMapGenerator=new _h(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Lo(6/s),16),nb),r=Math.min(2*a,ld),o=2/r,l=2/a,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==a)n.dispose(),n=null;if(n===null)n=Ko(a,!1,!1),n.texture.minFilter=Qe;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=sb();let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-0.5/(u*u),f.level.value=Math.log2(h.width/r),f.sourceSize.value=r,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ds||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Lo(i),ld),ib);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ko(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function sb(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Kt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Mi={basic:{uniforms:wn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:wn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:wn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:wn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:wn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:wn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:wn([Wt.points,Wt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:wn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:wn([Wt.common,Wt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:wn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:wn([Wt.sprite,Wt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:wn([Wt.common,Wt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:wn([Wt.lights,Wt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Mi.physical={uniforms:wn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Xo={r:0,b:0,g:0},ab=new ye,Pd=new ve;Pd.set(-1,0,0,0,1,0,0,0,1);function rb(t,e,n,i,s,a){let r=new $t(0),o=s===!0?0:1,l,u,h=null,f=0,c=null,g=new WeakMap,m=null;function _(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){let b=R.mapping;if((b===ds||b===Yi||b===sr||b===ar)&&w.backgroundBlurriness>0&&R.isPMREMTexture===!1)R=d(w);else R=e.get(R)}return R}function d(w){let R=w.background,b=g.get(w);if(b===void 0)b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},g.set(w,b);let T=w.backgroundBlurriness;if(b.texture!==R||b.version!==R.pmremVersion||b.blurriness!==T){let U=R.image;if(!(U&&(R.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;if(m===null)m=new Cd(t);if(b.renderTarget=m.fromTexture(R,T,b.renderTarget),b.texture!==R){if(b.texture!==null)b.texture.removeEventListener("dispose",b.onTextureDispose);R.addEventListener("dispose",b.onTextureDispose),b.texture=R}b.version=R.pmremVersion,b.blurriness=T}return b.renderTarget.texture}function p(w){let R=!1,b=_(w);if(b===null)v(r,o);else if(b&&b.isColor)v(b,1),R=!0;let T=t.xr.getEnvironmentBlendMode();if(T==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(T==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||R)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function x(w,R){let b=_(R);if(b&&b.isCubeTexture){if(u===void 0)u=new ne(new _i(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:ws(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u);if(u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ab.makeRotationFromEuler(R.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1)u.material.uniforms.backgroundRotation.value.premultiply(Pd);if(u.material.toneMapped=Ee.getTransfer(b.colorSpace)!==Be,h!==b||f!==b.version||c!==t.toneMapping)u.material.needsUpdate=!0,h=b,f=b.version,c=t.toneMapping;u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)}else if(b&&b.isTexture){if(l===void 0)l=new ne(new oi(2,2),new On({name:"BackgroundMaterial",uniforms:ws(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ha,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(b.colorSpace)!==Be,b.matrixAutoUpdate===!0)b.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(b.matrix),h!==b||f!==b.version||c!==t.toneMapping)l.material.needsUpdate=!0,h=b,f=b.version,c=t.toneMapping;l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)}}function v(w,R){w.getRGB(Xo,th(t)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,R,a)}function S(){if(u!==void 0)u.geometry.dispose(),u.material.dispose(),u=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,m!==null)m.dispose(),m=null}return{getClearColor:function(){return r},setClearColor:function(w,R=1){r.set(w),o=R,v(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(r,o)},render:p,addToRenderList:x,dispose:S}}function ob(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=c(null),a=s,r=!1;function o(y,C,P,L,N){let I=!1,M=f(y,L,P,C);if(a!==M)a=M,u(a.object);if(I=g(y,L,P,N),I)m(y,L,P,N);if(N!==null)e.update(N,t.ELEMENT_ARRAY_BUFFER);if(I||r){if(r=!1,S(y,C,P,L),N!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(N).buffer)}}function l(){return t.createVertexArray()}function u(y){return t.bindVertexArray(y)}function h(y){return t.deleteVertexArray(y)}function f(y,C,P,L){let N=L.wireframe===!0,I=i[C.id];if(I===void 0)I={},i[C.id]=I;let M=y.isInstancedMesh===!0?y.id:0,E=I[M];if(E===void 0)E={},I[M]=E;let A=E[P.id];if(A===void 0)A={},E[P.id]=A;let D=A[N];if(D===void 0)D=c(l()),A[N]=D;return D}function c(y){let C=[],P=[],L=[];for(let N=0;N<n;N++)C[N]=0,P[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:L,object:y,attributes:{},index:null}}function g(y,C,P,L){let N=a.attributes,I=C.attributes,M=0,E=P.getAttributes();for(let A in E)if(E[A].location>=0){let F=N[A],G=I[A];if(G===void 0){if(A==="instanceMatrix"&&y.instanceMatrix)G=y.instanceMatrix;if(A==="instanceColor"&&y.instanceColor)G=y.instanceColor}if(F===void 0)return!0;if(F.attribute!==G)return!0;if(G&&F.data!==G.data)return!0;M++}if(a.attributesNum!==M)return!0;if(a.index!==L)return!0;return!1}function m(y,C,P,L){let N={},I=C.attributes,M=0,E=P.getAttributes();for(let A in E)if(E[A].location>=0){let F=I[A];if(F===void 0){if(A==="instanceMatrix"&&y.instanceMatrix)F=y.instanceMatrix;if(A==="instanceColor"&&y.instanceColor)F=y.instanceColor}let G={};if(G.attribute=F,F&&F.data)G.data=F.data;N[A]=G,M++}a.attributes=N,a.attributesNum=M,a.index=L}function _(){let y=a.newAttributes;for(let C=0,P=y.length;C<P;C++)y[C]=0}function d(y){p(y,0)}function p(y,C){let P=a.newAttributes,L=a.enabledAttributes,N=a.attributeDivisors;if(P[y]=1,L[y]===0)t.enableVertexAttribArray(y),L[y]=1;if(N[y]!==C)t.vertexAttribDivisor(y,C),N[y]=C}function x(){let y=a.newAttributes,C=a.enabledAttributes;for(let P=0,L=C.length;P<L;P++)if(C[P]!==y[P])t.disableVertexAttribArray(P),C[P]=0}function v(y,C,P,L,N,I,M){if(M===!0)t.vertexAttribIPointer(y,C,P,N,I);else t.vertexAttribPointer(y,C,P,L,N,I)}function S(y,C,P,L){_();let N=L.attributes,I=P.getAttributes(),M=C.defaultAttributeValues;for(let E in I){let A=I[E];if(A.location>=0){let D=N[E];if(D===void 0){if(E==="instanceMatrix"&&y.instanceMatrix)D=y.instanceMatrix;if(E==="instanceColor"&&y.instanceColor)D=y.instanceColor}if(D!==void 0){let F=D.normalized,G=D.itemSize,B=e.get(D);if(B===void 0)continue;let{buffer:X,type:j,bytesPerElement:J}=B,et=j===t.INT||j===t.UNSIGNED_INT||D.gpuType===ol;if(D.isInterleavedBufferAttribute){let gt=D.data,St=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,ut=D.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let rt=0;rt<A.locationSize;rt++)p(A.location+rt,gt.meshPerAttribute);if(y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=gt.meshPerAttribute*gt.count}else for(let rt=0;rt<A.locationSize;rt++)d(A.location+rt);t.bindBuffer(t.ARRAY_BUFFER,X);for(let rt=0;rt<A.locationSize;rt++)v(A.location+rt,G/A.locationSize,j,F,St*J,(ut+G/A.locationSize*rt)*J,et)}else{if(D.isInstancedBufferAttribute){for(let gt=0;gt<A.locationSize;gt++)p(A.location+gt,D.meshPerAttribute);if(y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=D.meshPerAttribute*D.count}else for(let gt=0;gt<A.locationSize;gt++)d(A.location+gt);t.bindBuffer(t.ARRAY_BUFFER,X);for(let gt=0;gt<A.locationSize;gt++)v(A.location+gt,G/A.locationSize,j,F,G*J,G/A.locationSize*gt*J,et)}}else if(M!==void 0){let F=M[E];if(F!==void 0)switch(F.length){case 2:t.vertexAttrib2fv(A.location,F);break;case 3:t.vertexAttrib3fv(A.location,F);break;case 4:t.vertexAttrib4fv(A.location,F);break;default:t.vertexAttrib1fv(A.location,F)}}}}x()}function w(){U();for(let y in i){let C=i[y];for(let P in C){let L=C[P];for(let N in L){let I=L[N];for(let M in I)h(I[M].object),delete I[M];delete L[N]}}delete i[y]}}function R(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let P in C){let L=C[P];for(let N in L){let I=L[N];for(let M in I)h(I[M].object),delete I[M];delete L[N]}}delete i[y.id]}function b(y){for(let C in i){let P=i[C];for(let L in P){let N=P[L];if(N[y.id]===void 0)continue;let I=N[y.id];for(let M in I)h(I[M].object),delete I[M];delete N[y.id]}}}function T(y){for(let C in i){let P=i[C],L=y.isInstancedMesh===!0?y.id:0,N=P[L];if(N===void 0)continue;for(let I in N){let M=N[I];for(let E in M)h(M[E].object),delete M[E];delete N[I]}if(delete P[L],Object.keys(P).length===0)delete i[C]}}function U(){if(z(),r=!0,a===s)return;a=s,u(a.object)}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:z,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function cb(t,e,n){let i;function s(l){i=l}function a(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function r(l,u,h){if(h===0)return;t.drawArraysInstanced(i,l,u,h),n.update(u,i,h)}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let c=0;for(let g=0;g<h;g++)c+=u[g];n.update(c,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function lb(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){if(b!==Ye&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(b){let T=b===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(b!==pn&&b!==Un&&!T&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let u=n.precision!==void 0?n.precision:"highp",h=l(u);if(h!==u)he("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h;let f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),d=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),R=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:S,maxSamples:w,samples:R}}function hb(t){let e=this,n=null,i=0,s=!1,a=!1,r=new xi,o=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let g=f.length!==0||c||i!==0||s;return s=c,i=f.length,g},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,c){n=h(f,c,0)},this.setState=function(f,c,g){let{clippingPlanes:m,clipIntersection:_,clipShadows:d}=f,p=t.get(f);if(!s||m===null||m.length===0||a&&!d)if(a)h(null);else u();else{let x=a?0:i,v=x*4,S=p.clippingState||null;l.value=S,S=h(m,c,v,g);for(let w=0;w!==v;++w)S[w]=n[w];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function u(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(f,c,g,m){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,m!==!0||d===null){let p=g+_*4,x=c.matrixWorldInverse;if(o.getNormalMatrix(x),d===null||d.length<p)d=new Float32Array(p);for(let v=0,S=g;v!==_;++v,S+=4)r.copy(f[v]).applyMatrix4(x,o),r.normal.toArray(d,S),d[S+3]=r.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}var hd=256,ub=3,fb=20,Id=256,Ld=16,db=3,pb=new tt,mb=new $t;class ya{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=pb}=s,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);if(e>0)u.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:f,autoClearDepth:c,autoClearStencil:g}=o,m=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,m===null)t.background=o.getClearColor(mb);let _=new xr(n,i,u);if(_.position.copy(r),_.update(o,t),o.autoClear=h,o.autoClearColor=f,o.autoClearDepth=c,o.autoClearStencil=g,t.background=m,e>0)u.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hd,Lo(t))}_fromTexture(t,e){if(t.mapping===ds||t.mapping===Yi)this._setSize(t.image.length===0?hd:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ko(t,!1,!1),n=Math.log2(t)-ub;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ko(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=gb(),this._integrationMaterial=xb();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Ld);for(let a=0;a<=n;a++){let r=ya.lodToRoughness(a,n);if(a>n-db)s.roughness.value=r,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/(Id*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=bb();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function gb(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Id}u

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
	`)}function xb(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ld}},`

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
	`)}function bb(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fb}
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
	`)}function vb(t){let e=new WeakMap,n=new WeakMap,i=null;function s(c,g=!1){if(c===null||c===void 0)return null;if(g)return r(c);return a(c)}function a(c){if(c&&c.isTexture){let g=c.mapping;if(g===sr||g===ar)if(e.has(c)){let m=e.get(c).texture;return o(m,c.mapping)}else{let m=c.image;if(m&&m.height>0){let _=new Yo(m.height);return _.fromEquirectangularTexture(t,c),e.set(c,_),c.addEventListener("dispose",u),o(_.texture,c.mapping)}else return null}}return c}function r(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let g=c.mapping,m=g===sr||g===ar,_=g===ds||g===Yi;if(m||_){let d=n.get(c),p=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p){if(i===null)i=new ya(t);return d=m?i.fromEquirectangular(c,d):i.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,n.set(c,d),d.texture}else if(d!==void 0)return d.texture;else{let x=c.image;if(m&&x&&x.height>0||_&&x&&l(x)){if(i===null)i=new ya(t);return d=m?i.fromEquirectangular(c):i.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,n.set(c,d),c.addEventListener("dispose",h),d.texture}else return null}}}return c}function o(c,g){if(g===sr)c.mapping=ds;else if(g===ar)c.mapping=Yi;return c}function l(c){let g=0,m=6;for(let _=0;_<m;_++)if(c[_]!==void 0)g++;return g===m}function u(c){let g=c.target;g.removeEventListener("dispose",u);let m=e.get(g);if(m!==void 0)e.delete(g),m.dispose()}function h(c){let g=c.target;g.removeEventListener("dispose",h);let m=n.get(g);if(m!==void 0)n.delete(g),m.dispose()}function f(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function _b(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Xn("WebGLRenderer: "+i+" extension not supported.");return s}}}function yb(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((m)=>delete s[m]);function o(m){l(m.target)}function l(m){if(m.index!==null)e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete s[m.id],r.unregister(m);let _=a.get(m);if(_)e.remove(_),a.delete(m);if(i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;n.memory.geometries--}function u(m,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),r.register(_,_.id,_),n.memory.geometries++,_}function h(m){let _=m.attributes;for(let d in _)e.update(_[d],t.ARRAY_BUFFER)}function f(m){let _=m.index,d=m.attributes.position,p=0;if(d===void 0)return;let x=_!==null?_.count:d.count-1,S=new(d.count>=65535?ma:pa)(Math.ceil(x/3)*6,1),w=S.array;if(_!==null){let b=_.array;p=_.version;for(let T=0,U=0;T<x;T+=3){let z=b[T+0],y=b[T+1],C=b[T+2];w[U++]=z,w[U++]=y,w[U++]=y,w[U++]=C,w[U++]=C,w[U++]=z}}else{p=d.version;for(let b=0,T=0;b<x;b+=3){let U=b+0,z=b+1,y=b+2;w[T++]=U,w[T++]=z,w[T++]=z,w[T++]=y,w[T++]=y,w[T++]=U}}S.version=p;let R=a.get(m);if(R)e.remove(R);a.set(m,S)}function c(m){let _=a.get(m);if(_){let d=m.index;if(d!==null){if(_.version<d.version)f(m)}}else f(m);return a.get(m)}function g(){for(let m in s){let _=s[m].deref();if(_!==void 0)l(_)}}return{get:u,update:h,getWireframeAttribute:c,dispose:g}}function Mb(t,e,n){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,c){t.drawElements(i,c,a,f*r),n.update(c,i,1)}function u(f,c,g){if(g===0)return;t.drawElementsInstanced(i,c,a,f*r,g),n.update(c,i,g)}function h(f,c,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,a,f,0,g);let _=0;for(let d=0;d<g;d++)_+=c[d];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function Sb(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:me("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function wb(t,e,n){let i=new WeakMap,s=new Re;function a(r,o,l){let u=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,c=i.get(o);if(c===void 0||c.count!==f){let U=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",U)};if(c!==void 0)c.texture.dispose();let g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;if(g===!0)v=1;if(m===!0)v=2;if(_===!0)v=3;let S=o.attributes.position.count*v,w=1;if(S>e.maxTextureSize)w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize;let R=new Float32Array(S*w*4*f),b=new vs(R,S,w,f);b.type=Un,b.needsUpdate=!0;let T=v*4;for(let z=0;z<f;z++){let y=d[z],C=p[z],P=x[z],L=S*w*4*z;for(let N=0;N<y.count;N++){let I=N*T;if(g===!0)s.fromBufferAttribute(y,N),R[L+I+0]=s.x,R[L+I+1]=s.y,R[L+I+2]=s.z,R[L+I+3]=0;if(m===!0)s.fromBufferAttribute(C,N),R[L+I+4]=s.x,R[L+I+5]=s.y,R[L+I+6]=s.z,R[L+I+7]=0;if(_===!0)s.fromBufferAttribute(P,N),R[L+I+8]=s.x,R[L+I+9]=s.y,R[L+I+10]=s.z,R[L+I+11]=P.itemSize===4?s.w:1}}c={count:f,texture:b,size:new Kt(S,w)},i.set(o,c),o.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let g=0;for(let _=0;_<u.length;_++)g+=u[_];let m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:a}}function Eb(t,e,n,i,s){let a=new WeakMap;function r(u){let h=s.render.frame,f=u.geometry,c=e.get(u,f);if(a.get(c)!==h)e.update(c),a.set(c,h);if(u.isInstancedMesh){if(u.hasEventListener("dispose",l)===!1)u.addEventListener("dispose",l);if(a.get(u)!==h){if(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null)n.update(u.instanceColor,t.ARRAY_BUFFER);a.set(u,h)}}if(u.isSkinnedMesh){let g=u.skeleton;if(a.get(g)!==h)g.update(),a.set(g,h)}return c}function o(){a=new WeakMap}function l(u){let h=u.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:o}}var Tb={[Qc]:"LINEAR_TONE_MAPPING",[tl]:"REINHARD_TONE_MAPPING",[el]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[sl]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[il]:"CUSTOM_TONE_MAPPING"};function Ab(t,e,n,i,s,a){let r=new Ln(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new _e;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let f=new eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ne(h,f),g=new ba(-1,1,1,-1,0,1),m=null,_=null,d=!1,p,x=null,v=[],S=!1,w=performance.now();this.setSize=function(R,b){if(r.setSize(R,b),o!==null)o.setSize(R,b);if(l!==null)l.setSize(R,b);for(let T=0;T<v.length;T++){let U=v[T];if(U.setSize)U.setSize(R,b)}},this.setEffects=function(R){v=R,S=v.length>0&&v[0].isRenderPass===!0;let{width:b,height:T}=r;if(v.length>0&&o===null)o=new Ln(b,T,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(b,T,{type:Sn,depthBuffer:!1,stencilBuffer:!1});let U=s===!0&&v.some((z)=>z.needsDepthTexture===!0);if(U!==(r.depthTexture!==null)){if(U===!0&&u===null){if(u=new vi(b,T),a===!0)u.format=Fi,u.type=ms}r.dispose(),r.depthTexture=U?u:null,r.resolveDepthBuffer=U,r.storeMultisampledDepthBuffer=U}for(let z=0;z<v.length;z++){let y=v[z];if(y.setSize)y.setSize(b,T);if(U&&y.needsDepthTexture===!0&&y.setDepthTexture)y.setDepthTexture(u)}},this.begin=function(R,b){if(d)return!1;if(R.toneMapping===Kn&&v.length===0)return!1;if(x=b,b!==null){let{width:T,height:U}=b;if(r.width!==T||r.height!==U)this.setSize(T,U)}if(S===!1)R.setRenderTarget(r);return p=R.toneMapping,R.toneMapping=Kn,!0},this.hasRenderPass=function(){return S},this.end=function(R){R.toneMapping=p,d=!0;let b=performance.now(),T=(b-w)/1000;w=b;let U=r,z=o;for(let y=0;y<v.length;y++){let C=v[y];if(C.enabled===!1)continue;if(C.render(R,z,U,T),C.needsSwap!==!1)U=z,z=z===o?l:o}if(m!==R.outputColorSpace||_!==R.toneMapping){if(m=R.outputColorSpace,_=R.toneMapping,f.defines={},Ee.getTransfer(m)===Be)f.defines.SRGB_TRANSFER="";let y=Tb[_];if(y)f.defines[y]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,R.setRenderTarget(x),R.render(c,g),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(u!==null)u.dispose();h.dispose(),f.dispose()}}var Dd=new Xe,Nd=new vi(1,1),Fd=new ko(1),Ud=new vs,kd=new $l,Od=new Uo,ud=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function Sa(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=ud[s];if(a===void 0)a=new Float32Array(s),ud[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function sn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function an(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Jo(t,e){let n=fd[e];if(n===void 0)n=new Int32Array(e),fd[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Rb(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Cb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(sn(n,e))return;t.uniform2fv(this.addr,e),an(n,e)}}function Pb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(sn(n,e))return;t.uniform3fv(this.addr,e),an(n,e)}}function Ib(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(sn(n,e))return;t.uniform4fv(this.addr,e),an(n,e)}}function Lb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),an(n,e)}else{if(sn(n,i))return;md.set(i),t.uniformMatrix2fv(this.addr,!1,md),an(n,i)}}function Db(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),an(n,e)}else{if(sn(n,i))return;pd.set(i),t.uniformMatrix3fv(this.addr,!1,pd),an(n,i)}}function Nb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),an(n,e)}else{if(sn(n,i))return;dd.set(i),t.uniformMatrix4fv(this.addr,!1,dd),an(n,i)}}function Fb(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Ub(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(sn(n,e))return;t.uniform2iv(this.addr,e),an(n,e)}}function kb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(sn(n,e))return;t.uniform3iv(this.addr,e),an(n,e)}}function Ob(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(sn(n,e))return;t.uniform4iv(this.addr,e),an(n,e)}}function zb(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Bb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(sn(n,e))return;t.uniform2uiv(this.addr,e),an(n,e)}}function Hb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(sn(n,e))return;t.uniform3uiv(this.addr,e),an(n,e)}}function Gb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(sn(n,e))return;t.uniform4uiv(this.addr,e),an(n,e)}}function Zo(t){if(t.version===0)t.compareFunction=jl,t.needsUpdate=!0;return t}function Wb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=Zo(Nd);else a=Dd;n.setTexture2D(e||a,s)}function Vb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||kd,s)}function qb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=Zo(Fd);else a=Od;n.setTextureCube(e||a,s)}function Xb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Ud,s)}function jb(t){switch(t){case 5126:return Rb;case 35664:return Cb;case 35665:return Pb;case 35666:return Ib;case 35674:return Lb;case 35675:return Db;case 35676:return Nb;case 5124:case 35670:return Fb;case 35667:case 35671:return Ub;case 35668:case 35672:return kb;case 35669:case 35673:return Ob;case 5125:return zb;case 36294:return Bb;case 36295:return Hb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Xb}}function Kb(t,e){t.uniform1fv(this.addr,e)}function Yb(t,e){let n=Sa(e,this.size,2);t.uniform2fv(this.addr,n)}function Jb(t,e){let n=Sa(e,this.size,3);t.uniform3fv(this.addr,n)}function Zb(t,e){let n=Sa(e,this.size,4);t.uniform4fv(this.addr,n)}function $b(t,e){let n=Sa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Qb(t,e){let n=Sa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function tv(t,e){let n=Sa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ev(t,e){t.uniform1iv(this.addr,e)}function nv(t,e){t.uniform2iv(this.addr,e)}function iv(t,e){t.uniform3iv(this.addr,e)}function sv(t,e){t.uniform4iv(this.addr,e)}function av(t,e){t.uniform1uiv(this.addr,e)}function rv(t,e){t.uniform2uiv(this.addr,e)}function ov(t,e){t.uniform3uiv(this.addr,e)}function cv(t,e){t.uniform4uiv(this.addr,e)}function lv(t,e,n){let i=this.cache,s=e.length,a=Jo(n,s);if(!sn(i,a))t.uniform1iv(this.addr,a),an(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Zo(Nd);else r=Dd;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function hv(t,e,n){let i=this.cache,s=e.length,a=Jo(n,s);if(!sn(i,a))t.uniform1iv(this.addr,a),an(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||kd,a[r])}function uv(t,e,n){let i=this.cache,s=e.length,a=Jo(n,s);if(!sn(i,a))t.uniform1iv(this.addr,a),an(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Zo(Fd);else r=Od;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function fv(t,e,n){let i=this.cache,s=e.length,a=Jo(n,s);if(!sn(i,a))t.uniform1iv(this.addr,a),an(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||Ud,a[r])}function dv(t){switch(t){case 5126:return Kb;case 35664:return Yb;case 35665:return Jb;case 35666:return Zb;case 35674:return $b;case 35675:return Qb;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return av;case 36294:return rv;case 36295:return ov;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}class zd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jb(e.type)}}class Bd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dv(e.type)}}class Hd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var xh=/(\w+)(\])?(\[|\.)?/g;function gd(t,e){t.seq.push(e),t.map[e.id]=e}function pv(t,e,n){let i=t.name,s=i.length;xh.lastIndex=0;while(!0){let a=xh.exec(i),r=xh.lastIndex,o=a[1],l=a[2]==="]",u=a[3];if(l)o=o|0;if(u===void 0||u==="["&&r+2===s){gd(n,u===void 0?new zd(o,t,e):new Bd(o,t,e));break}else{let f=n.map[o];if(f===void 0)f=new Hd(o),gd(n,f);n=f}}}class _r{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);pv(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function xd(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var mv=37297,gv=0;function xv(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var bd=new ve;function bv(t){Ee._getMatrix(bd,Ee.workingColorSpace,t);let e=`mat3( ${bd.elements.map((n)=>n.toFixed(4))} )`;switch(Ee.getTransfer(t)){case Vl:return[e,"LinearTransferOETF"];case Be:return[e,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function vd(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+xv(t.getShaderSource(e),o)}else return a}function vv(t,e){let n=bv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _v={[Qc]:"Linear",[tl]:"Reinhard",[el]:"Cineon",[nl]:"ACESFilmic",[sl]:"AgX",[al]:"Neutral",[il]:"Custom"};function yv(t,e){let n=_v[e];if(n===void 0)return he("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var jo=new tt;function Mv(){Ee.getLuminanceCoefficients(jo);let t=jo.x.toFixed(4),e=jo.y.toFixed(4),n=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Sv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function wv(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Ev(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function vr(t){return t!==""}function _d(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(t){return t.replace(Tv,Av)}function Av(t,e){let n=ce[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(n)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(t){return t.replace(Rv,Cv)}function Cv(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Sd(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var Pv={[us]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};function Iv(t){return Pv[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lv={[Yi]:"ENVMAP_MODE_REFRACTION"};function Dv(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Lv[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nv={[Ef]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function Fv(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Nv[t.combine]||"ENVMAP_BLENDING_NONE"}function Uv(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,l=Iv(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dv(n),f=Fv(n),c=Sv(n),g=wv(a),m=s.createProgram(),_,d,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(vr).join(`
`),_.length>0)_+=`
`;if(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(vr).join(`
`),d.length>0)d+=`
`}else _=[Sd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),d=[Sd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Kn?"#define TONE_MAPPING":"",n.toneMapping!==Kn?ce.tonemapping_pars_fragment:"",n.toneMapping!==Kn?yv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,vv("linearToOutputTexel",n.outputColorSpace),Mv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vr).join(`
`);if(r=vh(r),r=_d(r,n),r=yd(r,n),o=vh(o),o=_d(o,n),o=yd(o,n),r=Md(r),o=Md(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,_=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",n.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d;let x=p+_+r,v=p+d+o,S=xd(s,s.VERTEX_SHADER,x),w=xd(s,s.FRAGMENT_SHADER,v);if(s.attachShader(m,S),s.attachShader(m,w),n.index0AttributeName!==void 0)s.bindAttribLocation(m,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(m,0,"position");s.linkProgram(m);function R(z){if(t.debug.checkShaderErrors){let y=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",L=y.trim(),N=C.trim(),I=P.trim(),M=!0,E=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(M=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,m,S,w);else{let A=vd(s,S,"vertex"),D=vd(s,w,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+L+`
`+A+`
`+D)}else if(L!=="")he("WebGLProgram: Program Info Log:",L);else if(N===""||I==="")E=!1;if(E)z.diagnostics={runnable:M,programLog:L,vertexShader:{log:N,prefix:_},fragmentShader:{log:I,prefix:d}}}s.deleteShader(S),s.deleteShader(w),b=new _r(s,m),T=Ev(s,m)}let b;this.getUniforms=function(){if(b===void 0)R(this);return b};let T;this.getAttributes=function(){if(T===void 0)R(this);return T};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(U===!1)U=s.getProgramParameter(m,mv);return U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}var kv=0;class Gd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Wd(t),e.set(t,n);return n}}class Wd{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}}function Ov(t){return t===xs||t===Po||t===Io}function zv(t,e,n,i,s,a){let r=new lr,o=new Gd,l=new Set,u=[],h=new Map,f=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){if(l.add(b),b===0)return"uv";return`uv${b}`}function m(b,T,U,z,y,C){let P=z.fog,L=y.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,I=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,M=e.get(b.envMap||N,I),E=c[b.type],A=i.precision;if(b.precision!==null){if(A=i.getMaxPrecision(b.precision),A!==b.precision)he("WebGLProgram.getParameters:",b.precision,"not supported, using",A,"instead.")}let D=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,F=D!==void 0?D.length:0,G=0;if(L.morphAttributes.position!==void 0)G=1;if(L.morphAttributes.normal!==void 0)G=2;if(L.morphAttributes.color!==void 0)G=3;let B,X,j,J;if(E){let zt=Mi[E];B=zt.vertexShader,X=zt.fragmentShader}else{B=b.vertexShader,X=b.fragmentShader;let zt=o.getVertexShaderStage(b),pe=o.getFragmentShaderStage(b);o.update(b,zt,pe),j=zt.id,J=pe.id}let et=t.getRenderTarget(),gt=t.state.buffers.depth.getReversed(),St=y.isInstancedMesh===!0,ut=y.isBatchedMesh===!0,rt=!!b.map,V=!!b.matcap,ht=!!M,ct=ht&&M.isPMREMTexture===!0,ot=!!b.aoMap,Mt=!!b.lightMap,Et=!!b.bumpMap&&b.wireframe===!1,Nt=!!b.normalMap,kt=!!b.displacementMap,Ft=!!b.emissiveMap,Zt=!!b.metalnessMap,Xt=!!b.roughnessMap,q=b.anisotropy>0,fe=b.clearcoat>0,Z=b.diffuseRoughness>0,nt=b.dispersion>0,st=b.retroreflectivity>0,xt=b.iridescence>0,it=b.sheen>0,Tt=b.transmission>0,At=q&&!!b.anisotropyMap,H=fe&&!!b.clearcoatMap,k=fe&&!!b.clearcoatNormalMap,Y=fe&&!!b.clearcoatRoughnessMap,lt=Z&&!!b.diffuseRoughnessMap,mt=xt&&!!b.iridescenceMap,yt=xt&&!!b.iridescenceThicknessMap,_t=it&&!!b.sheenColorMap,at=it&&!!b.sheenRoughnessMap,dt=!!b.specularMap,Ct=!!b.specularColorMap,qt=!!b.specularIntensityMap,W=Tt&&!!b.transmissionMap,bt=Tt&&!!b.thicknessMap,wt=!!b.gradientMap,Ut=!!b.alphaMap,Rt=b.alphaTest>0,Pt=!!b.alphaHash,Ot=!!b.extensions,Dt=Kn;if(b.toneMapped){if(et===null||et.isXRRenderTarget===!0)Dt=t.toneMapping}let de=ct?M.isCompressedCubeTexture?M.image[0].mipmaps:M.mipmaps:null,jt={shaderID:E,shaderType:b.type,shaderName:b.name,vertexShader:B,fragmentShader:X,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:A,batching:ut,batchingColor:ut&&y._colorsTexture!==null,instancing:St,instancingColor:St&&y.instanceColor!==null,instancingMorph:St&&y.morphTexture!==null,outputColorSpace:et===null?t.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:rt,matcap:V,envMap:ht,envMapMode:ht&&M.mapping,envMapPMREM:ct,envMapMaxLod:ct?de.length-1:null,envMapSize:ct?de[0].width:null,aoMap:ot,lightMap:Mt,bumpMap:Et,normalMap:Nt,displacementMap:kt,emissiveMap:Ft,normalMapObjectSpace:Nt&&b.normalMapType===Uf,normalMapTangentSpace:Nt&&b.normalMapType===Gl,packedNormalMap:Nt&&b.normalMapType===Gl&&Ov(b.normalMap.format),metalnessMap:Zt,roughnessMap:Xt,anisotropy:q,anisotropyMap:At,clearcoat:fe,clearcoatMap:H,clearcoatNormalMap:k,clearcoatRoughnessMap:Y,diffuseRoughness:Z,diffuseRoughnessMap:lt,dispersion:nt,retroreflection:st,iridescence:xt,iridescenceMap:mt,iridescenceThicknessMap:yt,sheen:it,sheenColorMap:_t,sheenRoughnessMap:at,specularMap:dt,specularColorMap:Ct,specularIntensityMap:qt,transmission:Tt,transmissionMap:W,thicknessMap:bt,gradientMap:wt,opaque:b.transparent===!1&&b.blending===nr&&b.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Rt,alphaHash:Pt,combine:b.combine,mapUv:rt&&g(b.map.channel),aoMapUv:ot&&g(b.aoMap.channel),lightMapUv:Mt&&g(b.lightMap.channel),bumpMapUv:Et&&g(b.bumpMap.channel),normalMapUv:Nt&&g(b.normalMap.channel),displacementMapUv:kt&&g(b.displacementMap.channel),emissiveMapUv:Ft&&g(b.emissiveMap.channel),metalnessMapUv:Zt&&g(b.metalnessMap.channel),roughnessMapUv:Xt&&g(b.roughnessMap.channel),anisotropyMapUv:At&&g(b.anisotropyMap.channel),clearcoatMapUv:H&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:k&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&g(b.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:at&&g(b.sheenRoughnessMap.channel),specularMapUv:dt&&g(b.specularMap.channel),specularColorMapUv:Ct&&g(b.specularColorMap.channel),specularIntensityMapUv:qt&&g(b.specularIntensityMap.channel),transmissionMapUv:W&&g(b.transmissionMap.channel),thicknessMapUv:bt&&g(b.thicknessMap.channel),alphaMapUv:Ut&&g(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Nt||q),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!L.attributes.uv&&(rt||Ut),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&Nt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:G,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter((zt)=>zt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&U.length>0,shadowMapType:t.shadowMap.type,toneMapping:Dt,decodeVideoTexture:rt&&b.map.isVideoTexture===!0&&Ee.getTransfer(b.map.colorSpace)===Be,decodeVideoTextureEmissive:Ft&&b.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(b.emissiveMap.colorSpace)===Be,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ae,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function _(b){let T=[];if(b.shaderID)T.push(b.shaderID);else T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let U in b.defines)T.push(U),T.push(b.defines[U]);if(b.isRawShaderMaterial===!1)d(T,b),p(T,b);return T.push(b.customProgramCacheKey),T.join()}function d(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function p(b,T){if(r.disableAll(),T.instancing)r.enable(0);if(T.instancingColor)r.enable(1);if(T.instancingMorph)r.enable(2);if(T.matcap)r.enable(3);if(T.envMap)r.enable(4);if(T.normalMapObjectSpace)r.enable(5);if(T.normalMapTangentSpace)r.enable(6);if(T.clearcoat)r.enable(7);if(T.iridescence)r.enable(8);if(T.alphaTest)r.enable(9);if(T.vertexColors)r.enable(10);if(T.vertexAlphas)r.enable(11);if(T.vertexUv1s)r.enable(12);if(T.vertexUv2s)r.enable(13);if(T.vertexUv3s)r.enable(14);if(T.vertexTangents)r.enable(15);if(T.anisotropy)r.enable(16);if(T.alphaHash)r.enable(17);if(T.batching)r.enable(18);if(T.dispersion)r.enable(19);if(T.retroreflection)r.enable(24);if(T.diffuseRoughness)r.enable(25);if(T.batchingColor)r.enable(20);if(T.gradientMap)r.enable(21);if(T.packedNormalMap)r.enable(22);if(T.vertexNormals)r.enable(23);if(b.push(r.mask),r.disableAll(),T.fog)r.enable(0);if(T.useFog)r.enable(1);if(T.flatShading)r.enable(2);if(T.logarithmicDepthBuffer)r.enable(3);if(T.reversedDepthBuffer)r.enable(4);if(T.skinning)r.enable(5);if(T.morphTargets)r.enable(6);if(T.morphNormals)r.enable(7);if(T.morphColors)r.enable(8);if(T.premultipliedAlpha)r.enable(9);if(T.shadowMapEnabled)r.enable(10);if(T.doubleSided)r.enable(11);if(T.flipSided)r.enable(12);if(T.useDepthPacking)r.enable(13);if(T.dithering)r.enable(14);if(T.transmission)r.enable(15);if(T.sheen)r.enable(16);if(T.opaque)r.enable(17);if(T.pointsUvs)r.enable(18);if(T.decodeVideoTexture)r.enable(19);if(T.decodeVideoTextureEmissive)r.enable(20);if(T.alphaToCoverage)r.enable(21);if(T.numLightProbeGrids>0)r.enable(22);if(T.hasPositionAttribute)r.enable(23);b.push(r.mask)}function x(b){let T=c[b.type],U;if(T){let z=Mi[T];U=td.clone(z.uniforms)}else U=b.uniforms;return U}function v(b,T){let U=h.get(T);if(U!==void 0)++U.usedTimes;else U=new Uv(t,T,b,s),u.push(U),h.set(T,U);return U}function S(b){if(--b.usedTimes===0){let T=u.indexOf(b);u[T]=u[u.length-1],u.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:v,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:R}}function Bv(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function Hv(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function wd(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Ed(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(c){let g=0;if(c.isInstancedMesh)g+=2;if(c.isSkinnedMesh)g+=1;return g}function o(c,g,m,_,d,p){let x=t[e];if(x===void 0)x={id:c.id,object:c,geometry:g,material:m,materialVariant:r(c),groupOrder:_,renderOrder:c.renderOrder,z:d,group:p},t[e]=x;else x.id=c.id,x.object=c,x.geometry=g,x.material=m,x.materialVariant=r(c),x.groupOrder=_,x.renderOrder=c.renderOrder,x.z=d,x.group=p;return e++,x}function l(c,g,m,_,d,p,x){if(x.reversedDepth===!0)d=-d;let v=o(c,g,m,_,d,p);if(m.transmission>0)i.push(v);else if(m.transparent===!0)s.push(v);else n.push(v)}function u(c,g,m,_,d,p){let x=o(c,g,m,_,d,p);if(m.transmission>0)i.unshift(x);else if(m.transparent===!0)s.unshift(x);else n.unshift(x)}function h(c,g){if(n.length>1)n.sort(c||Hv);if(i.length>1)i.sort(g||wd);if(s.length>1)s.sort(g||wd)}function f(){for(let c=e,g=t.length;c<g;c++){let m=t[c];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:u,finish:f,sort:h}}function Gv(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new Ed,t.set(i,[r]);else if(s>=a.length)r=new Ed,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function Wv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new tt,color:new $t};break;case"SpotLight":n={position:new tt,direction:new tt,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new tt,color:new $t,distance:0,decay:0};break;case"HemisphereLight":n={direction:new tt,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":n={color:new $t,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return t[e.id]=n,n}}}function Vv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var qv=0;function Xv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function jv(t){let e=new Wv,n=Vv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,a=new ye,r=new ye;function o(u){let h=0,f=0,c=0,g=0,m=0,_=0,d=0,p=0,x=0,v=0,S=0,w=0,R=0,b=0,T=0,U=0;u.sort(Xv);for(let y=0,C=u.length;y<C;y++){let P=u[y],{color:L,intensity:N,distance:I}=P,M=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===xs)M=P.shadow.map.texture;else M=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)h+=L.r*N,f+=L.g*N,c+=L.b*N;else if(P.isSunLight){let E=e.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let A=P.shadow,D=n.get(P);D.shadowIntensity=A.intensity,D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize.copy(A.mapSize).multiply(A.getFrameExtents()),i.sunShadow[m]=D,i.sunShadowMap[m]=M;let F=A.getViewportCount();for(let G=0;G<F;G++)i.sunShadowMatrix[_+G]=A.getMatrix(G),i.sunShadowCascade[_+G]=A._cascadeData[G];_+=F,m++}i.sun[g]=E,g++}else if(P.isDirectionalLight){let E=e.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let A=P.shadow,D=n.get(P);D.shadowIntensity=A.intensity,D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=M,i.directionalShadowMatrix[d]=P.shadow.matrix,w++}i.directional[d]=E,d++}else if(P.isSpotLight){let E=e.get(P);E.position.setFromMatrixPosition(P.matrixWorld),E.color.copy(L).multiplyScalar(N),E.distance=I,E.coneCos=Math.cos(P.angle),E.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),E.decay=P.decay,i.spot[x]=E;let A=P.shadow;if(P.map){if(i.spotLightMap[T]=P.map,T++,A.updateMatrices(P),P.castShadow)U++}if(i.spotLightMatrix[x]=A.matrix,P.castShadow){let D=n.get(P);D.shadowIntensity=A.intensity,D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=M,b++}x++}else if(P.isRectAreaLight){let E=e.get(P);E.color.copy(L).multiplyScalar(N),E.halfWidth.set(P.width*0.5,0,0),E.halfHeight.set(0,P.height*0.5,0),i.rectArea[v]=E,v++}else if(P.isPointLight){let E=e.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),E.distance=P.distance,E.decay=P.decay,P.castShadow){let A=P.shadow,D=n.get(P);D.shadowIntensity=A.intensity,D.shadowBias=A.bias,D.shadowNormalBias=A.normalBias,D.shadowRadius=A.radius,D.shadowMapSize=A.mapSize,D.shadowCameraNear=A.camera.near,D.shadowCameraFar=A.camera.far,i.pointShadow[p]=D,i.pointShadowMap[p]=M,i.pointShadowMatrix[p]=P.shadow.matrix,R++}i.point[p]=E,p++}else if(P.isHemisphereLight){let E=e.get(P);E.skyColor.copy(P.color).multiplyScalar(N),E.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[S]=E,S++}}if(v>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2;else i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;let z=i.hash;if(z.sunLength!==g||z.directionalLength!==d||z.pointLength!==p||z.spotLength!==x||z.rectAreaLength!==v||z.hemiLength!==S||z.numSunShadows!==m||z.numDirectionalShadows!==w||z.numPointShadows!==R||z.numSpotShadows!==b||z.numSpotMaps!==T)i.sun.length=g,i.directional.length=d,i.spot.length=x,i.rectArea.length=v,i.point.length=p,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+T-U,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=U,z.sunLength=g,z.directionalLength=d,z.pointLength=p,z.spotLength=x,z.rectAreaLength=v,z.hemiLength=S,z.numSunShadows=m,z.numDirectionalShadows=w,z.numPointShadows=R,z.numSpotShadows=b,z.numSpotMaps=T,i.version=qv++}function l(u,h){let f=0,c=0,g=0,m=0,_=0,d=0,p=h.matrixWorldInverse;for(let x=0,v=u.length;x<v;x++){let S=u[x];if(S.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let w=i.directional[c];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),c++}else if(S.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),r.identity(),a.copy(S.matrixWorld),a.premultiply(p),r.extractRotation(a),w.halfWidth.set(S.width*0.5,0,0),w.halfHeight.set(0,S.height*0.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(S.isPointLight){let w=i.point[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),g++}else if(S.isHemisphereLight){let w=i.hemi[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:i}}function Td(t){let e=new jv(t),n=[],i=[],s=[];function a(f){h.camera=f,n.length=0,i.length=0,s.length=0}function r(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),s.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function u(f){e.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function Kv(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new Td(t),e.set(s,[o]);else if(a>=r.length)o=new Td(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`,Zv=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],$v=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Ad=new ye,br=new tt,bh=new tt;function Qv(t,e,n){let i=new ai,s=new Kt,a=new Kt,r=new Re,o=new xa,l=new nh,u={},h=n.maxTextureSize,f={[ha]:Mn,[Mn]:ha,[Ae]:Ae},c=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Yv,fragmentShader:Jv}),g=c.clone();g.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new Te(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new ne(m,c),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let p=this.type;this.render=function(R,b,T){if(d.enabled===!1)return;if(d.autoUpdate===!1&&d.needsUpdate===!1)return;if(R.length===0)return;if(this.type===Qu)he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us;let U=t.getRenderTarget(),z=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),C=t.state;if(C.setBlending(fs),C.buffers.depth.getReversed()===!0)C.buffers.color.setClear(0,0,0,0);else C.buffers.color.setClear(1,1,1,1);C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=p!==this.type;if(P)b.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((N)=>N.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,N=R.length;L<N;L++){let I=R[L],M=I.shadow;if(M===void 0){he("WebGLShadowMap:",I,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;s.copy(M.mapSize);let E=M.getFrameExtents();if(s.multiply(E),a.copy(M.mapSize),s.x>h||s.y>h){if(s.x>h)a.x=Math.floor(h/E.x),s.x=a.x*E.x,M.mapSize.x=a.x;if(s.y>h)a.y=Math.floor(h/E.y),s.y=a.y*E.y,M.mapSize.y=a.y}let A=t.state.buffers.depth.getReversed();if(M.camera._reversedDepth=A,M.map===null||P===!0){if(M.map!==null){if(M.map.depthTexture!==null)M.map.depthTexture.dispose(),M.map.depthTexture=null;M.map.dispose()}if(this.type===la){if(I.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}M.map=new Ln(s.x,s.y,{format:xs,type:Sn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),M.map.texture.name=I.name+".shadowMap",M.map.depthTexture=new vi(s.x,s.y,Un),M.map.depthTexture.name=I.name+".shadowMapDepth",M.map.depthTexture.format=gs,M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=Gn,M.map.depthTexture.magFilter=Gn}else{if(I.isPointLight)M.map=new Yo(s.x),M.map.depthTexture=new ko(s.x,bi);else M.map=new Ln(s.x,s.y),M.map.depthTexture=new vi(s.x,s.y,bi);if(M.map.depthTexture.name=I.name+".shadowMap",M.map.depthTexture.format=gs,this.type===us)M.map.depthTexture.compareFunction=A?Xl:ql,M.map.depthTexture.minFilter=Qe,M.map.depthTexture.magFilter=Qe;else M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=Gn,M.map.depthTexture.magFilter=Gn}M.camera.updateProjectionMatrix()}if(M.map.isWebGLCubeRenderTarget!==!0&&(M.map.width!==s.x||M.map.height!==s.y))M.map.setSize(s.x,s.y);let D=M.map.isWebGLCubeRenderTarget?6:M.getViewportCount();if(I.isPointLight!==!0)M.updateMatrices(I,T);let F=(M.camera.layers.mask&4294967294)!==0?M.camera.layers:T.layers;for(let G=0;G<D;G++){let B=M.getCamera(G);if(I.isPointLight){let{camera:X,matrix:j}=M,J=I.distance||X.far;if(J!==X.far)X.far=J,X.updateProjectionMatrix();br.setFromMatrixPosition(I.matrixWorld),X.position.copy(br),bh.copy(X.position),bh.add(Zv[G]),X.up.copy($v[G]),X.lookAt(bh),X.updateMatrixWorld(),j.makeTranslation(-br.x,-br.y,-br.z),Ad.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),M._frustum.setFromProjectionMatrix(Ad,X.coordinateSystem,X.reversedDepth)}if(M.map.isWebGLCubeRenderTarget)t.setRenderTarget(M.map,G),t.clear();else{if(G===0)t.setRenderTarget(M.map),t.clear();let X=M.getViewport(G);r.set(a.x*X.x,a.y*X.y,a.x*X.z,a.y*X.w),C.viewport(r)}i=M.getFrustum(G),S(b,T,B,I,F,this.type)}if(M.isPointLightShadow!==!0&&this.type===la)x(M,T);M.needsUpdate=!1}p=this.type,d.needsUpdate=!1,t.setRenderTarget(U,z,y)};function x(R,b){let T=e.update(_);if(c.defines.VSM_SAMPLES!==R.blurSamples)c.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,c.needsUpdate=!0,g.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new Ln(s.x,s.y,{format:xs,type:Sn});else if(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)R.mapPass.setSize(R.map.width,R.map.height);c.uniforms.shadow_pass.value=R.map.depthTexture,c.uniforms.resolution.value.set(R.map.width,R.map.height),c.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(b,null,T,c,_,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(b,null,T,g,_,null)}function v(R,b,T,U){let z=null,y=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(y!==void 0)z=y;else if(z=T.isPointLight===!0?l:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let C=z.uuid,P=b.uuid,L=u[C];if(L===void 0)L={},u[C]=L;let N=L[P];if(N===void 0)N=z.clone(),L[P]=N,b.addEventListener("dispose",w);z=N}if(z.visible=b.visible,z.wireframe=b.wireframe,U===la)z.side=b.shadowSide!==null?b.shadowSide:b.side;else z.side=b.shadowSide!==null?b.shadowSide:f[b.side];if(z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?0.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let C=t.properties.get(z);C.light=T}return z}function S(R,b,T,U,z,y){if(R.visible===!1)return;if(R.layers.test(z)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&y===la)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let L=e.update(R),N=R.material;if(Array.isArray(N)){let I=L.groups;for(let M=0,E=I.length;M<E;M++){let A=I[M],D=N[A.materialIndex];if(D&&D.visible){let F=v(R,D,U,y);R.onBeforeShadow(t,R,b,T,L,F,A),t.renderBufferDirect(T,null,L,F,R,A),R.onAfterShadow(t,R,b,T,L,F,A)}}}else if(N.visible){let I=v(R,N,U,y);R.onBeforeShadow(t,R,b,T,L,I,null),t.renderBufferDirect(T,null,L,I,R,null),R.onAfterShadow(t,R,b,T,L,I,null)}}}let P=R.children;for(let L=0,N=P.length;L<N;L++)S(P[L],b,T,U,z,y)}function w(R){R.target.removeEventListener("dispose",w);for(let T in u){let U=u[T],z=R.target.uuid;if(z in U)U[z].dispose(),delete U[z]}}}function t1(t,e){function n(){let W=!1,bt=new Re,wt=null,Ut=new Re(0,0,0,0);return{setMask:function(Rt){if(wt!==Rt&&!W)t.colorMask(Rt,Rt,Rt,Rt),wt=Rt},setLocked:function(Rt){W=Rt},setClear:function(Rt,Pt,Ot,Dt,de){if(de===!0)Rt*=Dt,Pt*=Dt,Ot*=Dt;if(bt.set(Rt,Pt,Ot,Dt),Ut.equals(bt)===!1)t.clearColor(Rt,Pt,Ot,Dt),Ut.copy(bt)},reset:function(){W=!1,wt=null,Ut.set(-1,0,0,0)}}}function i(){let W=!1,bt=!1,wt=null,Ut=null,Rt=null;return{setReversed:function(Pt){if(bt!==Pt){let Ot=e.get("EXT_clip_control");if(Pt)Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT);else Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);bt=Pt;let Dt=Rt;Rt=null,this.setClear(Dt)}},getReversed:function(){return bt},setTest:function(Pt){if(Pt)gt(t.DEPTH_TEST);else St(t.DEPTH_TEST)},setMask:function(Pt){if(wt!==Pt&&!W)t.depthMask(Pt),wt=Pt},setFunc:function(Pt){if(bt)Pt=qf[Pt];if(Ut!==Pt){switch(Pt){case bf:t.depthFunc(t.NEVER);break;case vf:t.depthFunc(t.ALWAYS);break;case _f:t.depthFunc(t.LESS);break;case $c:t.depthFunc(t.LEQUAL);break;case yf:t.depthFunc(t.EQUAL);break;case Mf:t.depthFunc(t.GEQUAL);break;case Sf:t.depthFunc(t.GREATER);break;case wf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ut=Pt}},setLocked:function(Pt){W=Pt},setClear:function(Pt){if(Rt!==Pt){if(Rt=Pt,bt)Pt=1-Pt;t.clearDepth(Pt)}},reset:function(){W=!1,wt=null,Ut=null,Rt=null,bt=!1}}}function s(){let W=!1,bt=null,wt=null,Ut=null,Rt=null,Pt=null,Ot=null,Dt=null,de=null;return{setTest:function(jt){if(!W)if(jt)gt(t.STENCIL_TEST);else St(t.STENCIL_TEST)},setMask:function(jt){if(bt!==jt&&!W)t.stencilMask(jt),bt=jt},setFunc:function(jt,zt,pe){if(wt!==jt||Ut!==zt||Rt!==pe)t.stencilFunc(jt,zt,pe),wt=jt,Ut=zt,Rt=pe},setOp:function(jt,zt,pe){if(Pt!==jt||Ot!==zt||Dt!==pe)t.stencilOp(jt,zt,pe),Pt=jt,Ot=zt,Dt=pe},setLocked:function(jt){W=jt},setClear:function(jt){if(de!==jt)t.clearStencil(jt),de=jt},reset:function(){W=!1,bt=null,wt=null,Ut=null,Rt=null,Pt=null,Ot=null,Dt=null,de=null}}}let a=new n,r=new i,o=new s,l={},u=new WeakMap,h={},f={},c={},g=new WeakMap,m=[],_=null,d=!1,p=null,x=null,v=null,S=null,w=null,R=null,b=null,T=new $t(0,0,0),U=0,z=!1,y=null,C=null,P=null,L=null,N=null,I=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,E=0,A=t.getParameter(t.VERSION);if(A.indexOf("WebGL")!==-1)E=parseFloat(/^WebGL (\d)/.exec(A)[1]),M=E>=1;else if(A.indexOf("OpenGL ES")!==-1)E=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),M=E>=2;let D=null,F={},G=t.getParameter(t.SCISSOR_BOX),B=t.getParameter(t.VIEWPORT),X=new Re().fromArray(G),j=new Re().fromArray(B);function J(W,bt,wt,Ut){let Rt=new Uint8Array(4),Pt=t.createTexture();t.bindTexture(W,Pt),t.texParameteri(W,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(W,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ot=0;Ot<wt;Ot++)if(W===t.TEXTURE_3D||W===t.TEXTURE_2D_ARRAY)t.texImage3D(bt,0,t.RGBA,1,1,Ut,0,t.RGBA,t.UNSIGNED_BYTE,Rt);else t.texImage2D(bt+Ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Rt);return Pt}let et={};et[t.TEXTURE_2D]=J(t.TEXTURE_2D,t.TEXTURE_2D,1),et[t.TEXTURE_CUBE_MAP]=J(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[t.TEXTURE_2D_ARRAY]=J(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),et[t.TEXTURE_3D]=J(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),gt(t.DEPTH_TEST),r.setFunc($c),Nt(!1),kt(Yc),gt(t.CULL_FACE),Mt(fs);function gt(W){if(h[W]!==!0)t.enable(W),h[W]=!0}function St(W){if(h[W]!==!1)t.disable(W),h[W]=!1}function ut(W,bt){if(W===t.FRAMEBUFFER){if(c[t.DRAW_FRAMEBUFFER]===bt&&c[t.READ_FRAMEBUFFER]===bt)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,bt),c[t.DRAW_FRAMEBUFFER]=bt,c[t.READ_FRAMEBUFFER]=bt,!0}if(c[W]===bt)return!1;return t.bindFramebuffer(W,bt),c[W]=bt,!0}function rt(W){if(W===t.FRAMEBUFFER)W=t.DRAW_FRAMEBUFFER;return c[W]||null}function V(W,bt){let wt=m,Ut=!1;if(W){if(wt=g.get(bt),wt===void 0)wt=[],g.set(bt,wt);let Rt=W.textures;if(wt.length!==Rt.length||wt[0]!==t.COLOR_ATTACHMENT0){for(let Pt=0,Ot=Rt.length;Pt<Ot;Pt++)wt[Pt]=t.COLOR_ATTACHMENT0+Pt;wt.length=Rt.length,Ut=!0}}else if(wt[0]!==t.BACK)wt[0]=t.BACK,Ut=!0;if(Ut)t.drawBuffers(wt)}function ht(W){if(_!==W)return t.useProgram(W),_=W,!0;return!1}let ct={[Ki]:t.FUNC_ADD,[tf]:t.FUNC_SUBTRACT,[ef]:t.FUNC_REVERSE_SUBTRACT};ct[nf]=t.MIN,ct[sf]=t.MAX;let ot={[af]:t.ZERO,[So]:t.ONE,[rf]:t.SRC_COLOR,[cf]:t.SRC_ALPHA,[df]:t.SRC_ALPHA_SATURATE,[uf]:t.DST_COLOR,[lf]:t.DST_ALPHA,[of]:t.ONE_MINUS_SRC_COLOR,[wo]:t.ONE_MINUS_SRC_ALPHA,[ff]:t.ONE_MINUS_DST_COLOR,[hf]:t.ONE_MINUS_DST_ALPHA,[pf]:t.CONSTANT_COLOR,[mf]:t.ONE_MINUS_CONSTANT_COLOR,[gf]:t.CONSTANT_ALPHA,[xf]:t.ONE_MINUS_CONSTANT_ALPHA};function Mt(W,bt,wt,Ut,Rt,Pt,Ot,Dt,de,jt){if(W===fs){if(d===!0)St(t.BLEND),d=!1;return}if(d===!1)gt(t.BLEND),d=!0;if(W!==Mo){if(W!==p||jt!==z){if(x!==Ki||w!==Ki)t.blendEquation(t.FUNC_ADD),x=Ki,w=Ki;if(jt)switch(W){case nr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ir:t.blendFunc(t.ONE,t.ONE);break;case Jc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Zc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:me("WebGLState: Invalid blending: ",W);break}else switch(W){case nr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ir:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Jc:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",W);break}v=null,S=null,R=null,b=null,T.set(0,0,0),U=0,p=W,z=jt}return}if(Rt=Rt||bt,Pt=Pt||wt,Ot=Ot||Ut,bt!==x||Rt!==w)t.blendEquationSeparate(ct[bt],ct[Rt]),x=bt,w=Rt;if(wt!==v||Ut!==S||Pt!==R||Ot!==b)t.blendFuncSeparate(ot[wt],ot[Ut],ot[Pt],ot[Ot]),v=wt,S=Ut,R=Pt,b=Ot;if(Dt.equals(T)===!1||de!==U)t.blendColor(Dt.r,Dt.g,Dt.b,de),T.copy(Dt),U=de;p=W,z=!1}function Et(W,bt){W.side===Ae?St(t.CULL_FACE):gt(t.CULL_FACE);let wt=W.side===Mn;if(bt)wt=!wt;Nt(wt),W.blending===nr&&W.transparent===!1?Mt(fs):Mt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),a.setMask(W.colorWrite);let Ut=W.stencilWrite;if(o.setTest(Ut),Ut)o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass);Zt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?gt(t.SAMPLE_ALPHA_TO_COVERAGE):St(t.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(W){if(y!==W){if(W)t.frontFace(t.CW);else t.frontFace(t.CCW);y=W}}function kt(W){if(W!==Zu){if(gt(t.CULL_FACE),W!==C)if(W===Yc)t.cullFace(t.BACK);else if(W===$u)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else St(t.CULL_FACE);C=W}function Ft(W){if(W!==P){if(M)t.lineWidth(W);P=W}}function Zt(W,bt,wt){if(W){if(gt(t.POLYGON_OFFSET_FILL),L!==bt||N!==wt){if(L=bt,N=wt,r.getReversed())bt=-bt,wt=-wt;t.polygonOffset(bt,wt)}}else St(t.POLYGON_OFFSET_FILL)}function Xt(W){if(W)gt(t.SCISSOR_TEST);else St(t.SCISSOR_TEST)}function q(W){if(W===void 0)W=t.TEXTURE0+I-1;if(D!==W)t.activeTexture(W),D=W}function fe(W,bt,wt){if(wt===void 0)if(D===null)wt=t.TEXTURE0+I-1;else wt=D;let Ut=F[wt];if(Ut===void 0)Ut={type:void 0,texture:void 0},F[wt]=Ut;if(Ut.type!==W||Ut.texture!==bt){if(D!==wt)t.activeTexture(wt),D=wt;t.bindTexture(W,bt||et[W]),Ut.type=W,Ut.texture=bt}}function Z(){let W=F[D];if(W!==void 0&&W.type!==void 0)t.bindTexture(W.type,null),W.type=void 0,W.texture=void 0}function nt(){try{t.compressedTexImage2D(...arguments)}catch(W){me("WebGLState:",W)}}function st(){try{t.compressedTexImage3D(...arguments)}catch(W){me("WebGLState:",W)}}function xt(){try{t.texSubImage2D(...arguments)}catch(W){me("WebGLState:",W)}}function it(){try{t.texSubImage3D(...arguments)}catch(W){me("WebGLState:",W)}}function Tt(){try{t.compressedTexSubImage2D(...arguments)}catch(W){me("WebGLState:",W)}}function At(){try{t.compressedTexSubImage3D(...arguments)}catch(W){me("WebGLState:",W)}}function H(){try{t.texStorage2D(...arguments)}catch(W){me("WebGLState:",W)}}function k(){try{t.texStorage3D(...arguments)}catch(W){me("WebGLState:",W)}}function Y(){try{t.texImage2D(...arguments)}catch(W){me("WebGLState:",W)}}function lt(){try{t.texImage3D(...arguments)}catch(W){me("WebGLState:",W)}}function mt(W){if(f[W]!==void 0)return f[W];else return t.getParameter(W)}function yt(W,bt){if(f[W]!==bt)t.pixelStorei(W,bt),f[W]=bt}function _t(W){if(X.equals(W)===!1)t.scissor(W.x,W.y,W.z,W.w),X.copy(W)}function at(W){if(j.equals(W)===!1)t.viewport(W.x,W.y,W.z,W.w),j.copy(W)}function dt(W,bt){let wt=u.get(bt);if(wt===void 0)wt=new WeakMap,u.set(bt,wt);let Ut=wt.get(W);if(Ut===void 0)Ut=t.getUniformBlockIndex(bt,W.name),t.uniformBlockBinding(bt,Ut,Ut),wt.set(W,Ut)}function Ct(W,bt,wt){let Rt=u.get(bt).get(W);if(l[Rt]!==wt)t.bindBufferBase(t.UNIFORM_BUFFER,Rt,wt),l[Rt]=wt}function qt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},f={},D=null,F={},c={},l={},g=new WeakMap,m=[],_=null,d=!1,p=null,x=null,v=null,S=null,w=null,R=null,b=null,T=new $t(0,0,0),U=0,z=!1,y=null,C=null,P=null,L=null,N=null,X.set(0,0,t.canvas.width,t.canvas.height),j.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:gt,disable:St,bindFramebuffer:ut,getBoundFramebuffer:rt,drawBuffers:V,useProgram:ht,setBlending:Mt,setMaterial:Et,setFlipSided:Nt,setCullFace:kt,setLineWidth:Ft,setPolygonOffset:Zt,setScissorTest:Xt,activeTexture:q,bindTexture:fe,unbindTexture:Z,compressedTexImage2D:nt,compressedTexImage3D:st,texImage2D:Y,texImage3D:lt,pixelStorei:yt,getParameter:mt,updateUBOMapping:dt,uniformBlockBinding:Ct,texStorage2D:H,texStorage3D:k,texSubImage2D:xt,texSubImage3D:it,compressedTexSubImage2D:Tt,compressedTexSubImage3D:At,scissor:_t,viewport:at,reset:qt}}function e1(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Kt,h=new WeakMap,f=new Set,c,g=new WeakMap,m=new Set,_=new FinalizationRegistry((H)=>m.delete(H)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(H){}function p(H,k){return d?new OffscreenCanvas(H,k):Ja("canvas")}function x(H,k,Y){let lt=1,mt=At(H);if(mt.width>Y||mt.height>Y)lt=Y/Math.max(mt.width,mt.height);if(lt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let yt=Math.floor(lt*mt.width),_t=Math.floor(lt*mt.height);if(c===void 0)c=p(yt,_t);let at=k?p(yt,_t):c;return at.width=yt,at.height=_t,at.getContext("2d").drawImage(H,0,0,yt,_t),he("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+yt+"x"+_t+")."),at}else{if("data"in H)he("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+").");return H}return H}function v(H){if(H.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return H.generateMipmaps}function S(H){t.generateMipmap(H)}function w(H){if(H.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(H.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function R(H,k,Y,lt,mt,yt=!1){if(H!==null){if(t[H]!==void 0)return t[H];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let _t;if(lt){if(_t=e.get("EXT_texture_norm16"),!_t)he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let at=k;if(k===t.RED){if(Y===t.FLOAT)at=t.R32F;if(Y===t.HALF_FLOAT)at=t.R16F;if(Y===t.UNSIGNED_BYTE)at=t.R8;if(Y===t.UNSIGNED_SHORT&&_t)at=_t.R16_EXT;if(Y===t.SHORT&&_t)at=_t.R16_SNORM_EXT}if(k===t.RED_INTEGER){if(Y===t.UNSIGNED_BYTE)at=t.R8UI;if(Y===t.UNSIGNED_SHORT)at=t.R16UI;if(Y===t.UNSIGNED_INT)at=t.R32UI;if(Y===t.BYTE)at=t.R8I;if(Y===t.SHORT)at=t.R16I;if(Y===t.INT)at=t.R32I}if(k===t.RG){if(Y===t.FLOAT)at=t.RG32F;if(Y===t.HALF_FLOAT)at=t.RG16F;if(Y===t.UNSIGNED_BYTE)at=t.RG8;if(Y===t.UNSIGNED_SHORT&&_t)at=_t.RG16_EXT;if(Y===t.SHORT&&_t)at=_t.RG16_SNORM_EXT}if(k===t.RG_INTEGER){if(Y===t.UNSIGNED_BYTE)at=t.RG8UI;if(Y===t.UNSIGNED_SHORT)at=t.RG16UI;if(Y===t.UNSIGNED_INT)at=t.RG32UI;if(Y===t.BYTE)at=t.RG8I;if(Y===t.SHORT)at=t.RG16I;if(Y===t.INT)at=t.RG32I}if(k===t.RGB_INTEGER){if(Y===t.UNSIGNED_BYTE)at=t.RGB8UI;if(Y===t.UNSIGNED_SHORT)at=t.RGB16UI;if(Y===t.UNSIGNED_INT)at=t.RGB32UI;if(Y===t.BYTE)at=t.RGB8I;if(Y===t.SHORT)at=t.RGB16I;if(Y===t.INT)at=t.RGB32I}if(k===t.RGBA_INTEGER){if(Y===t.UNSIGNED_BYTE)at=t.RGBA8UI;if(Y===t.UNSIGNED_SHORT)at=t.RGBA16UI;if(Y===t.UNSIGNED_INT)at=t.RGBA32UI;if(Y===t.BYTE)at=t.RGBA8I;if(Y===t.SHORT)at=t.RGBA16I;if(Y===t.INT)at=t.RGBA32I}if(k===t.RGB){if(Y===t.UNSIGNED_SHORT&&_t)at=_t.RGB16_EXT;if(Y===t.SHORT&&_t)at=_t.RGB16_SNORM_EXT;if(Y===t.UNSIGNED_INT_5_9_9_9_REV)at=t.RGB9_E5;if(Y===t.UNSIGNED_INT_10F_11F_11F_REV)at=t.R11F_G11F_B10F}if(k===t.RGBA){let dt=yt?Vl:Ee.getTransfer(mt);if(Y===t.FLOAT)at=t.RGBA32F;if(Y===t.HALF_FLOAT)at=t.RGBA16F;if(Y===t.UNSIGNED_BYTE)at=dt===Be?t.SRGB8_ALPHA8:t.RGBA8;if(Y===t.UNSIGNED_SHORT&&_t)at=_t.RGBA16_EXT;if(Y===t.SHORT&&_t)at=_t.RGBA16_SNORM_EXT;if(Y===t.UNSIGNED_SHORT_4_4_4_4)at=t.RGBA4;if(Y===t.UNSIGNED_SHORT_5_5_5_1)at=t.RGB5_A1}if(at===t.R16F||at===t.R32F||at===t.RG16F||at===t.RG32F||at===t.RGBA16F||at===t.RGBA32F)e.get("EXT_color_buffer_float");return at}function b(H,k){let Y;if(H){if(k===null||k===bi||k===ms)Y=t.DEPTH24_STENCIL8;else if(k===Un)Y=t.DEPTH32F_STENCIL8;else if(k===rr)Y=t.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(k===null||k===bi||k===ms)Y=t.DEPTH_COMPONENT24;else if(k===Un)Y=t.DEPTH_COMPONENT32F;else if(k===rr)Y=t.DEPTH_COMPONENT16;return Y}function T(H,k){if(v(H)===!0||H.isFramebufferTexture&&H.minFilter!==Gn&&H.minFilter!==Qe)return Math.log2(Math.max(k.width,k.height))+1;else if(H.mipmaps.length>0)return H.mipmaps.length;else if(H.isCompressedTexture&&Array.isArray(H.image))return k.mipmaps.length;else return 1}function U(H){let k=new WeakRef(H);i.get(H).__ref=k,m.add(k),_.register(H,k,k)}function z(H){let k=i.get(H).__ref;if(k===void 0)return;m.delete(k),_.unregister(k)}function y(H){P(H.target)}function C(H){L(H.target)}function P(H){if(H.removeEventListener("dispose",y),z(H),I(H),H.isVideoTexture)h.delete(H);if(H.isHTMLTexture)f.delete(H)}function L(H){H.removeEventListener("dispose",C),z(H),E(H)}function N(){for(let H of m){let k=H.deref();if(k===void 0)continue;if(k.isRenderTarget===!0)L(k);else P(k)}m.clear(),f.clear()}function I(H){let k=i.get(H);if(k.__webglInit===void 0)return;let Y=H.source,lt=g.get(Y);if(lt){let mt=lt[k.__cacheKey];if(mt.usedTimes--,mt.usedTimes===0)M(H);if(Object.keys(lt).length===0)g.delete(Y)}i.remove(H)}function M(H){let k=i.get(H);t.deleteTexture(k.__webglTexture);let Y=H.source,lt=g.get(Y);delete lt[k.__cacheKey],r.memory.textures--}function E(H){let k=i.get(H);if(k.__depthDisposeCallback)k.__depthDisposeCallback();let Y=H.depthTexture;if(Y&&Y.renderTarget===H)P(Y);if(H.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(k.__webglFramebuffer[mt]))for(let yt=0;yt<k.__webglFramebuffer[mt].length;yt++)t.deleteFramebuffer(k.__webglFramebuffer[mt][yt]);else t.deleteFramebuffer(k.__webglFramebuffer[mt]);if(k.__webglDepthbuffer)t.deleteRenderbuffer(k.__webglDepthbuffer[mt])}else{if(Array.isArray(k.__webglFramebuffer))for(let mt=0;mt<k.__webglFramebuffer.length;mt++)t.deleteFramebuffer(k.__webglFramebuffer[mt]);else t.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer)t.deleteRenderbuffer(k.__webglDepthbuffer);if(k.__webglMultisampledFramebuffer)t.deleteFramebuffer(k.__webglMultisampledFramebuffer);if(k.__webglColorRenderbuffer){for(let mt=0;mt<k.__webglColorRenderbuffer.length;mt++)if(k.__webglColorRenderbuffer[mt])t.deleteRenderbuffer(k.__webglColorRenderbuffer[mt])}if(k.__webglDepthRenderbuffer)t.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let lt=H.textures;for(let mt=0,yt=lt.length;mt<yt;mt++){let _t=i.get(lt[mt]);if(_t.__webglTexture)t.deleteTexture(_t.__webglTexture),r.memory.textures--;i.remove(lt[mt])}i.remove(H)}let A=0;function D(){A=0}function F(){return A}function G(H){A=H}function B(){let H=A;if(H>=s.maxTextures)he("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures);return A+=1,H}function X(H){let k=[];return k.push(H.wrapS),k.push(H.wrapT),k.push(H.wrapR||0),k.push(H.magFilter),k.push(H.minFilter),k.push(H.anisotropy),k.push(H.internalFormat),k.push(H.format),k.push(H.type),k.push(H.generateMipmaps),k.push(H.mipmapsAutoUpdate),k.push(H.premultiplyAlpha),k.push(H.flipY),k.push(H.unpackAlignment),k.push(H.colorSpace),k.join()}function j(H,k){let Y=i.get(H);if(H.isVideoTexture)it(H);if(H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&Y.__version!==H.version){let lt=H.image;if(lt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Y,H,k);return}}else if(H.isExternalTexture)Y.__webglTexture=H.sourceTexture?H.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+k)}function J(H,k){let Y=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Y.__version!==H.version){Mt(Y,H,k);return}else if(H.isExternalTexture)Y.__webglTexture=H.sourceTexture?H.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+k)}function et(H,k){let Y=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Y.__version!==H.version){Mt(Y,H,k);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+k)}function gt(H,k){let Y=i.get(H);if(H.version>0&&Y.__version!==H.version){Et(Y,H,k);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+k)}let St={[ua]:t.REPEAT,[ps]:t.CLAMP_TO_EDGE,[Rf]:t.MIRRORED_REPEAT},ut={[Gn]:t.NEAREST,[Eo]:t.NEAREST_MIPMAP_NEAREST,[rl]:t.NEAREST_MIPMAP_LINEAR,[Qe]:t.LINEAR,[Cf]:t.LINEAR_MIPMAP_NEAREST,[dn]:t.LINEAR_MIPMAP_LINEAR},rt={[kf]:t.NEVER,[jl]:t.ALWAYS,[Of]:t.LESS,[ql]:t.LEQUAL,[zf]:t.EQUAL,[Xl]:t.GEQUAL,[Bf]:t.GREATER,[Hf]:t.NOTEQUAL};function V(H,k){let{magFilter:Y,minFilter:lt}=k;if(k.type===Un&&k.format!==gs&&k.format!==Fi&&e.has("OES_texture_float_linear")===!1){if(Y!==Gn||lt!==Gn&&lt!==Eo)Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");Y=Gn,lt=lt!==Gn&&lt!==Qe&&k.mipmaps.length>0?Eo:Gn}if(t.texParameteri(H,t.TEXTURE_WRAP_S,St[k.wrapS]),t.texParameteri(H,t.TEXTURE_WRAP_T,St[k.wrapT]),H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY)t.texParameteri(H,t.TEXTURE_WRAP_R,St[k.wrapR]);if(t.texParameteri(H,t.TEXTURE_MAG_FILTER,ut[Y]),t.texParameteri(H,t.TEXTURE_MIN_FILTER,ut[lt]),k.compareFunction)t.texParameteri(H,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(H,t.TEXTURE_COMPARE_FUNC,rt[k.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Gn)return;if(k.minFilter!==rl&&k.minFilter!==dn)return;if(k.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let mt=e.get("EXT_texture_filter_anisotropic");t.texParameterf(H,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,s.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function ht(H,k){let Y=!1;if(H.__webglInit===void 0)H.__webglInit=!0,k.addEventListener("dispose",y),U(k);let lt=k.source,mt=g.get(lt);if(mt===void 0)mt={},g.set(lt,mt);let yt=X(k);if(yt!==H.__cacheKey){if(mt[yt]===void 0)mt[yt]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,Y=!0;mt[yt].usedTimes++;let _t=mt[H.__cacheKey];if(_t!==void 0){if(mt[H.__cacheKey].usedTimes--,_t.usedTimes===0)M(k)}H.__cacheKey=yt,H.__webglTexture=mt[yt].texture}return Y}function ct(H,k,Y){return Math.floor(Math.floor(H/Y)/k)}function ot(H,k,Y,lt){let yt=H.updateRanges;if(yt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,k.width,k.height,Y,lt,k.data);else{yt.sort((qt,W)=>qt.start-W.start);let _t=0;for(let qt=1;qt<yt.length;qt++){let W=yt[_t],bt=yt[qt],wt=W.start+W.count,Ut=ct(bt.start,k.width,4),Rt=ct(W.start,k.width,4);if(bt.start<=wt+1&&Ut===Rt&&ct(bt.start+bt.count-1,k.width,4)===Ut)W.count=Math.max(W.count,bt.start+bt.count-W.start);else++_t,yt[_t]=bt}yt.length=_t+1;let at=n.getParameter(t.UNPACK_ROW_LENGTH),dt=n.getParameter(t.UNPACK_SKIP_PIXELS),Ct=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,k.width);for(let qt=0,W=yt.length;qt<W;qt++){let bt=yt[qt],wt=Math.floor(bt.start/4),Ut=Math.ceil(bt.count/4),Rt=wt%k.width,Pt=Math.floor(wt/k.width),Ot=Ut,Dt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Pt),n.texSubImage2D(t.TEXTURE_2D,0,Rt,Pt,Ot,1,Y,lt,k.data)}H.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,at),n.pixelStorei(t.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ct)}}function Mt(H,k,Y){let lt=t.TEXTURE_2D;if(k.isDataArrayTexture||k.isCompressedArrayTexture)lt=t.TEXTURE_2D_ARRAY;if(k.isData3DTexture)lt=t.TEXTURE_3D;let mt=ht(H,k),yt=k.source;n.bindTexture(lt,H.__webglTexture,t.TEXTURE0+Y);let _t=i.get(yt);if(yt.version!==_t.__version||mt===!0){if(n.activeTexture(t.TEXTURE0+Y),(typeof ImageBitmap<"u"&&k.image instanceof ImageBitmap)===!1){let Dt=Ee.getPrimaries(Ee.workingColorSpace),de=k.colorSpace===In?null:Ee.getPrimaries(k.colorSpace),jt=k.colorSpace===In||Dt===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}n.pixelStorei(t.UNPACK_ALIGNMENT,k.unpackAlignment);let dt=x(k.image,!1,s.maxTextureSize);dt=Tt(k,dt);let Ct=a.convert(k.format,k.colorSpace),qt=a.convert(k.type),W=R(k.internalFormat,Ct,qt,k.normalized,k.colorSpace,k.isVideoTexture);V(lt,k);let bt,wt=k.mipmaps,Ut=k.isVideoTexture!==!0,Rt=_t.__version===void 0||mt===!0,Pt=yt.dataReady,Ot=T(k,dt);if(k.isDepthTexture){if(W=b(k.format===Fi,k.type),Rt)if(Ut)n.texStorage2D(t.TEXTURE_2D,1,W,dt.width,dt.height);else n.texImage2D(t.TEXTURE_2D,0,W,dt.width,dt.height,0,Ct,qt,null)}else if(k.isDataTexture)if(wt.length>0){if(Ut&&Rt)n.texStorage2D(t.TEXTURE_2D,Ot,W,wt[0].width,wt[0].height);for(let Dt=0,de=wt.length;Dt<de;Dt++)if(bt=wt[Dt],Ut){if(Pt)n.texSubImage2D(t.TEXTURE_2D,Dt,0,0,bt.width,bt.height,Ct,qt,bt.data)}else n.texImage2D(t.TEXTURE_2D,Dt,W,bt.width,bt.height,0,Ct,qt,bt.data);k.generateMipmaps=!1}else if(Ut){if(Rt)n.texStorage2D(t.TEXTURE_2D,Ot,W,dt.width,dt.height);if(Pt)ot(k,dt,Ct,qt)}else n.texImage2D(t.TEXTURE_2D,0,W,dt.width,dt.height,0,Ct,qt,dt.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){if(Ut&&Rt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ot,W,wt[0].width,wt[0].height,dt.depth);for(let Dt=0,de=wt.length;Dt<de;Dt++)if(bt=wt[Dt],k.format!==Ye)if(Ct!==null)if(Ut){if(Pt)if(k.layerUpdates.size>0){let jt=gh(bt.width,bt.height,k.format,k.type);for(let zt of k.layerUpdates){let pe=bt.data.subarray(zt*jt/bt.data.BYTES_PER_ELEMENT,(zt+1)*jt/bt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Dt,0,0,zt,bt.width,bt.height,1,Ct,pe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Dt,0,0,0,bt.width,bt.height,dt.depth,Ct,bt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Dt,W,bt.width,bt.height,dt.depth,0,bt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ut){if(Pt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,Dt,0,0,0,bt.width,bt.height,dt.depth,Ct,qt,bt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,Dt,W,bt.width,bt.height,dt.depth,0,Ct,qt,bt.data);if(k.layerUpdates.size>0)k.clearLayerUpdates()}else{if(Ut&&Rt)n.texStorage2D(t.TEXTURE_2D,Ot,W,wt[0].width,wt[0].height);for(let Dt=0,de=wt.length;Dt<de;Dt++)if(bt=wt[Dt],k.format!==Ye)if(Ct!==null)if(Ut){if(Pt)n.compressedTexSubImage2D(t.TEXTURE_2D,Dt,0,0,bt.width,bt.height,Ct,bt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,Dt,W,bt.width,bt.height,0,bt.data);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ut){if(Pt)n.texSubImage2D(t.TEXTURE_2D,Dt,0,0,bt.width,bt.height,Ct,qt,bt.data)}else n.texImage2D(t.TEXTURE_2D,Dt,W,bt.width,bt.height,0,Ct,qt,bt.data)}else if(k.isDataArrayTexture)if(Ut){if(Rt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ot,W,dt.width,dt.height,dt.depth);if(Pt)if(k.layerUpdates.size>0){let Dt=gh(dt.width,dt.height,k.format,k.type);for(let de of k.layerUpdates){let jt=dt.data.subarray(de*Dt/dt.data.BYTES_PER_ELEMENT,(de+1)*Dt/dt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,de,dt.width,dt.height,1,Ct,qt,jt)}k.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ct,qt,dt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,W,dt.width,dt.height,dt.depth,0,Ct,qt,dt.data);else if(k.isData3DTexture)if(Ut){if(Rt)n.texStorage3D(t.TEXTURE_3D,Ot,W,dt.width,dt.height,dt.depth);if(Pt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ct,qt,dt.data)}else n.texImage3D(t.TEXTURE_3D,0,W,dt.width,dt.height,dt.depth,0,Ct,qt,dt.data);else if(k.isFramebufferTexture){if(Rt)if(Ut)n.texStorage2D(t.TEXTURE_2D,Ot,W,dt.width,dt.height);else{let Dt=dt.width,de=dt.height;for(let jt=0;jt<Ot;jt++)n.texImage2D(t.TEXTURE_2D,jt,W,Dt,de,0,Ct,qt,null),Dt>>=1,de>>=1}}else if(k.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let Dt=t.canvas;if(Dt.getAttribute("content")!=="drawable")Dt.setAttribute("content","drawable");if(!dt.hasAttribute("drawable"))dt.setAttribute("drawable","");if(dt.parentNode!==Dt){Dt.appendChild(dt),f.add(k),Dt.onpaint=(pe)=>{let Fe=pe.changedElements;for(let fn of f)if(Fe.includes(fn.image))fn.needsUpdate=!0},Dt.requestPaint();return}let de;try{de=Dt.getElementImageDefaultSize(dt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;Dt.requestPaint();return}let jt=Math.ceil(de.width),zt=Math.ceil(de.height);if(jt===0||zt===0)return;if(Rt||H.__width!==jt||H.__height!==zt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,jt,zt,0,t.RGBA,t.UNSIGNED_BYTE,null),H.__width=jt,H.__height=zt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,dt,{width:jt,height:zt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(wt.length>0){if(Ut&&Rt){let Dt=At(wt[0]);n.texStorage2D(t.TEXTURE_2D,Ot,W,Dt.width,Dt.height)}for(let Dt=0,de=wt.length;Dt<de;Dt++)if(bt=wt[Dt],Ut){if(Pt)n.texSubImage2D(t.TEXTURE_2D,Dt,0,0,Ct,qt,bt)}else n.texImage2D(t.TEXTURE_2D,Dt,W,Ct,qt,bt);k.generateMipmaps=!1}else if(Ut){if(Rt){let Dt=At(dt);n.texStorage2D(t.TEXTURE_2D,Ot,W,Dt.width,Dt.height)}if(Pt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ct,qt,dt)}else n.texImage2D(t.TEXTURE_2D,0,W,Ct,qt,dt);if(v(k)&&k.mipmapsAutoUpdate===!0)S(lt);if(_t.__version=yt.version,k.onUpdate)k.onUpdate(k)}H.__version=k.version}function Et(H,k,Y){if(k.image.length!==6)return;let lt=ht(H,k),mt=k.source;n.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+Y);let yt=i.get(mt);if(mt.version!==yt.__version||lt===!0){n.activeTexture(t.TEXTURE0+Y);let _t=Ee.getPrimaries(Ee.workingColorSpace),at=k.colorSpace===In?null:Ee.getPrimaries(k.colorSpace),dt=k.colorSpace===In||_t===at?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Ct=k.isCompressedTexture||k.image[0].isCompressedTexture,qt=k.image[0]&&k.image[0].isDataTexture,W=[];for(let zt=0;zt<6;zt++){if(!Ct&&!qt)W[zt]=x(k.image[zt],!0,s.maxCubemapSize);else W[zt]=qt?k.image[zt].image:k.image[zt];W[zt]=Tt(k,W[zt])}let bt=W[0],wt=a.convert(k.format,k.colorSpace),Ut=a.convert(k.type),Rt=R(k.internalFormat,wt,Ut,k.normalized,k.colorSpace),Pt=k.isVideoTexture!==!0,Ot=yt.__version===void 0||lt===!0,Dt=mt.dataReady,de=T(k,bt);V(t.TEXTURE_CUBE_MAP,k);let jt;if(k.isDepthTexture){if(Rt=b(k.format===Fi,k.type),Ot)if(Pt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Rt,bt.width,bt.height);else for(let zt=0;zt<6;zt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Rt,bt.width,bt.height,0,wt,Ut,null)}else if(Ct){if(Pt&&Ot)n.texStorage2D(t.TEXTURE_CUBE_MAP,de,Rt,bt.width,bt.height);for(let zt=0;zt<6;zt++){jt=W[zt].mipmaps;for(let pe=0;pe<jt.length;pe++){let Fe=jt[pe];if(k.format!==Ye)if(wt!==null)if(Pt){if(Dt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe,0,0,Fe.width,Fe.height,wt,Fe.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe,Rt,Fe.width,Fe.height,0,Fe.data);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Pt){if(Dt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe,0,0,Fe.width,Fe.height,wt,Ut,Fe.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe,Rt,Fe.width,Fe.height,0,wt,Ut,Fe.data)}}}else{if(jt=k.mipmaps,Pt&&Ot){if(jt.length>0)de++;let zt=At(W[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,de,Rt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(qt){if(Pt){if(Dt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,W[zt].width,W[zt].height,wt,Ut,W[zt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Rt,W[zt].width,W[zt].height,0,wt,Ut,W[zt].data);for(let pe=0;pe<jt.length;pe++){let fn=jt[pe].image[zt].image;if(Pt){if(Dt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe+1,0,0,fn.width,fn.height,wt,Ut,fn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe+1,Rt,fn.width,fn.height,0,wt,Ut,fn.data)}}else{if(Pt){if(Dt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,wt,Ut,W[zt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Rt,wt,Ut,W[zt]);for(let pe=0;pe<jt.length;pe++){let Fe=jt[pe];if(Pt){if(Dt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe+1,0,0,wt,Ut,Fe.image[zt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe+1,Rt,wt,Ut,Fe.image[zt])}}}if(v(k)&&k.mipmapsAutoUpdate===!0)S(t.TEXTURE_CUBE_MAP);if(yt.__version=mt.version,k.onUpdate)k.onUpdate(k)}H.__version=k.version}function Nt(H,k,Y,lt,mt,yt){let _t=a.convert(Y.format,Y.colorSpace),at=a.convert(Y.type),dt=R(Y.internalFormat,_t,at,Y.normalized,Y.colorSpace),Ct=i.get(k),qt=i.get(Y);if(qt.__renderTarget=k,!Ct.__hasExternalTextures){let W=Math.max(1,k.width>>yt),bt=Math.max(1,k.height>>yt);if(mt===t.TEXTURE_3D||mt===t.TEXTURE_2D_ARRAY)n.texImage3D(mt,yt,dt,W,bt,k.depth,0,_t,at,null);else n.texImage2D(mt,yt,dt,W,bt,0,_t,at,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,H),xt(k))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,lt,mt,qt.__webglTexture,0,st(k));else if(mt===t.TEXTURE_2D||mt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,lt,mt,qt.__webglTexture,yt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function kt(H,k,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,H),k.depthBuffer){let lt=k.depthTexture,mt=lt&&lt.isDepthTexture?lt.type:null,yt=b(k.stencilBuffer,mt),_t=k.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(xt(k))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,st(k),yt,k.width,k.height);else if(Y)t.renderbufferStorageMultisample(t.RENDERBUFFER,st(k),yt,k.width,k.height);else t.renderbufferStorage(t.RENDERBUFFER,yt,k.width,k.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,_t,t.RENDERBUFFER,H)}else{let lt=k.textures;for(let mt=0;mt<lt.length;mt++){let yt=lt[mt],_t=a.convert(yt.format,yt.colorSpace),at=a.convert(yt.type),dt=R(yt.internalFormat,_t,at,yt.normalized,yt.colorSpace);if(xt(k))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,st(k),dt,k.width,k.height);else if(Y)t.renderbufferStorageMultisample(t.RENDERBUFFER,st(k),dt,k.width,k.height);else t.renderbufferStorage(t.RENDERBUFFER,dt,k.width,k.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ft(H,k,Y){let lt=k.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,H),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(k.depthTexture);mt.__renderTarget=k;let yt=lt?k.depthTexture.image[0]:k.depthTexture.image;if(!mt.__webglTexture||yt.width!==k.width||yt.height!==k.height)yt.width=k.width,yt.height=k.height,k.depthTexture.needsUpdate=!0;if(lt)gt(k.depthTexture,0);else j(k.depthTexture,0);let _t=mt.__webglTexture,at=st(k),dt=lt?t.TEXTURE_CUBE_MAP_POSITIVE_X+Y:t.TEXTURE_2D,Ct=k.depthTexture.format===Fi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(k.depthTexture.format===gs)if(xt(k))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ct,dt,_t,0,at);else t.framebufferTexture2D(t.FRAMEBUFFER,Ct,dt,_t,0);else if(k.depthTexture.format===Fi)if(xt(k))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ct,dt,_t,0,at);else t.framebufferTexture2D(t.FRAMEBUFFER,Ct,dt,_t,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(H){let k=i.get(H),Y=H.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==H.depthTexture){let lt=H.depthTexture;if(k.__depthDisposeCallback)k.__depthDisposeCallback();if(lt){let mt=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,lt.removeEventListener("dispose",mt)};lt.addEventListener("dispose",mt),k.__depthDisposeCallback=mt}k.__boundDepthTexture=lt}if(H.depthTexture&&!k.__autoAllocateDepthBuffer)if(Y)for(let lt=0;lt<6;lt++)Ft(k.__webglFramebuffer[lt],H,lt);else if(H.texture.mipmaps.length>0)Ft(k.__webglFramebuffer[0],H,0);else Ft(k.__webglFramebuffer,H,0);else if(Y){k.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer[lt]),k.__webglDepthbuffer[lt]===void 0)k.__webglDepthbuffer[lt]=t.createRenderbuffer(),kt(k.__webglDepthbuffer[lt],H,!1);else{let mt=H.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yt=k.__webglDepthbuffer[lt];t.bindRenderbuffer(t.RENDERBUFFER,yt),t.framebufferRenderbuffer(t.FRAMEBUFFER,mt,t.RENDERBUFFER,yt)}}else{if(H.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer);if(k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=t.createRenderbuffer(),kt(k.__webglDepthbuffer,H,!1);else{let mt=H.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yt=k.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,yt),t.framebufferRenderbuffer(t.FRAMEBUFFER,mt,t.RENDERBUFFER,yt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xt(H,k,Y){let lt=i.get(H);if(k!==void 0)Nt(lt.__webglFramebuffer,H,H.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(Y!==void 0)Zt(H)}function q(H){let k=H.texture,Y=i.get(H),lt=i.get(k);H.addEventListener("dispose",C),U(H);let mt=H.textures,yt=H.isWebGLCubeRenderTarget===!0,_t=mt.length>1;if(!_t){if(lt.__webglTexture===void 0)lt.__webglTexture=t.createTexture();lt.__version=k.version,r.memory.textures++}if(yt){Y.__webglFramebuffer=[];for(let at=0;at<6;at++)if(k.mipmaps.length>0){Y.__webglFramebuffer[at]=[];for(let dt=0;dt<k.mipmaps.length;dt++)Y.__webglFramebuffer[at][dt]=t.createFramebuffer()}else Y.__webglFramebuffer[at]=t.createFramebuffer()}else{if(k.mipmaps.length>0){Y.__webglFramebuffer=[];for(let at=0;at<k.mipmaps.length;at++)Y.__webglFramebuffer[at]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(_t)for(let at=0,dt=mt.length;at<dt;at++){let Ct=i.get(mt[at]);if(Ct.__webglTexture===void 0)Ct.__webglTexture=t.createTexture(),r.memory.textures++}if(H.samples>0&&xt(H)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let at=0;at<mt.length;at++){let dt=mt[at];Y.__webglColorRenderbuffer[at]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let Ct=a.convert(dt.format,dt.colorSpace),qt=a.convert(dt.type),W=R(dt.internalFormat,Ct,qt,dt.normalized,dt.colorSpace,H.isXRRenderTarget===!0),bt=st(H);t.renderbufferStorageMultisample(t.RENDERBUFFER,bt,W,H.width,H.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+at,t.RENDERBUFFER,Y.__webglColorRenderbuffer[at])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),H.depthBuffer)Y.__webglDepthRenderbuffer=t.createRenderbuffer(),kt(Y.__webglDepthRenderbuffer,H,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(yt){n.bindTexture(t.TEXTURE_CUBE_MAP,lt.__webglTexture),V(t.TEXTURE_CUBE_MAP,k);for(let at=0;at<6;at++)if(k.mipmaps.length>0)for(let dt=0;dt<k.mipmaps.length;dt++)Nt(Y.__webglFramebuffer[at][dt],H,k,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else Nt(Y.__webglFramebuffer[at],H,k,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);if(v(k))S(t.TEXTURE_CUBE_MAP);else if(k.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,k.mipmaps.length-1);n.unbindTexture()}else if(_t){for(let at=0,dt=mt.length;at<dt;at++){let Ct=mt[at],qt=i.get(Ct),W=t.TEXTURE_2D;if(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)W=H.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(W,qt.__webglTexture),V(W,Ct),Nt(Y.__webglFramebuffer,H,Ct,t.COLOR_ATTACHMENT0+at,W,0),v(Ct))S(W)}n.unbindTexture()}else{let at=t.TEXTURE_2D;if(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)at=H.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(at,lt.__webglTexture),V(at,k),k.mipmaps.length>0)for(let dt=0;dt<k.mipmaps.length;dt++)Nt(Y.__webglFramebuffer[dt],H,k,t.COLOR_ATTACHMENT0,at,dt);else Nt(Y.__webglFramebuffer,H,k,t.COLOR_ATTACHMENT0,at,0);if(v(k))S(at);else if(k.mipmaps.length>0)t.texParameteri(at,t.TEXTURE_MAX_LEVEL,k.mipmaps.length-1);n.unbindTexture()}if(H.depthBuffer)Zt(H)}function fe(H){let k=H.textures;for(let Y=0,lt=k.length;Y<lt;Y++){let mt=k[Y];if(v(mt)&&mt.mipmapsAutoUpdate===!0){let yt=w(H),_t=i.get(mt).__webglTexture;n.bindTexture(yt,_t),S(yt),n.unbindTexture()}}}let Z=[];function nt(H){if(H.samples>0){if(xt(H)===!1){let{textures:k,width:Y,height:lt}=H,mt=t.COLOR_BUFFER_BIT,yt=H.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_t=i.get(H),at=k.length>1;if(at)for(let Ct=0;Ct<k.length;Ct++)n.bindFramebuffer(t.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ct,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,_t.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ct,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ct=0;Ct<k.length;Ct++){if(H.resolveDepthBuffer){if(H.depthBuffer)mt|=t.DEPTH_BUFFER_BIT;if(H.stencilBuffer&&H.resolveStencilBuffer)mt|=t.STENCIL_BUFFER_BIT}if(at){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,_t.__webglColorRenderbuffer[Ct]);let qt=i.get(k[Ct]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,qt,0)}if(t.blitFramebuffer(0,0,Y,lt,0,0,Y,lt,mt,t.NEAREST),l===!0){if(Z.length=0,Z.push(t.COLOR_ATTACHMENT0+Ct),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1)Z.push(yt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Z)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),at)for(let Ct=0;Ct<k.length;Ct++){n.bindFramebuffer(t.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ct,t.RENDERBUFFER,_t.__webglColorRenderbuffer[Ct]);let qt=i.get(k[Ct]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,_t.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ct,t.TEXTURE_2D,qt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let k=H.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[k])}}}function st(H){return Math.min(s.maxSamples,H.samples)}function xt(H){let k=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function it(H){let k=r.render.frame;if(h.get(H)!==k)h.set(H,k),H.update()}function Tt(H,k){let{colorSpace:Y,format:lt,type:mt}=H;if(H.isCompressedTexture===!0||H.isVideoTexture===!0)return k;if(Y!==Wl&&Y!==In)if(Ee.getTransfer(Y)===Be){if(lt!==Ye||mt!==pn)he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else me("WebGLTextures: Unsupported texture color space:",Y);return k}function At(H){if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement)u.width=H.naturalWidth||H.width,u.height=H.naturalHeight||H.height;else if(typeof VideoFrame<"u"&&H instanceof VideoFrame)u.width=H.displayWidth,u.height=H.displayHeight;else u.width=H.width,u.height=H.height;return u}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.getTextureUnits=F,this.setTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=J,this.setTexture3D=et,this.setTextureCube=gt,this.rebindTextures=Xt,this.setupRenderTarget=q,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=xt,this.dispose=N}function n1(t,e){function n(i,s=In){let a,r=Ee.getTransfer(s);if(i===pn)return t.UNSIGNED_BYTE;if(i===cl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Lf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Df)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pf)return t.BYTE;if(i===If)return t.SHORT;if(i===rr)return t.UNSIGNED_SHORT;if(i===ol)return t.INT;if(i===bi)return t.UNSIGNED_INT;if(i===Un)return t.FLOAT;if(i===Sn)return t.HALF_FLOAT;if(i===Nf)return t.ALPHA;if(i===Ff)return t.RGB;if(i===Ye)return t.RGBA;if(i===gs)return t.DEPTH_COMPONENT;if(i===Fi)return t.DEPTH_STENCIL;if(i===fa)return t.RED;if(i===or)return t.RED_INTEGER;if(i===xs)return t.RG;if(i===hl)return t.RG_INTEGER;if(i===ul)return t.RGBA_INTEGER;if(i===To||i===Ao||i===Ro||i===Co)if(r===Be)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===To)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===To)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ao)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ro)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Co)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===dl||i===pl||i===ml)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===fl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gl||i===xl||i===bl||i===vl||i===_l||i===Po||i===yl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===gl||i===xl)return r===Be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===bl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===vl)return a.COMPRESSED_R11_EAC;if(i===_l)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Po)return a.COMPRESSED_RG11_EAC;if(i===yl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ml||i===Sl||i===wl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Fl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ml)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===El)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Al)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Il)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return r===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===kl||i===Ol)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ul)return r===Be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ol)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zl||i===Bl||i===Io||i===Hl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===zl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Bl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Io)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ms)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`;class Vd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oo(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new oi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qd extends Ui{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,l=null,u=null,h=null,f=null,c=null,g=null,m=typeof XRWebGLBinding<"u",_=new Vd,d={},p=e.getContextAttributes(),x=null,v=null,S=[],w=[],R=new Kt,b=null,T=null,U=new Pn;U.viewport=new Re;let z=new Pn;z.viewport=new Re;let y=[U,z],C=new dh,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let X=S[B];if(X===void 0)X=new hr,S[B]=X;return X.getTargetRaySpace()},this.getControllerGrip=function(B){let X=S[B];if(X===void 0)X=new hr,S[B]=X;return X.getGripSpace()},this.getHand=function(B){let X=S[B];if(X===void 0)X=new hr,S[B]=X;return X.getHandSpace()};function N(B){let X=w.indexOf(B.inputSource);if(X===-1)return;let j=S[X];if(j!==void 0)j.update(B.inputSource,B.frame,l||a),j.dispatchEvent({type:B.type,data:B.inputSource})}function I(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",M);for(let B=0;B<S.length;B++){let X=w[B];if(X===null)continue;w[B]=null,S[B].disconnect(X)}P=null,L=null,_.reset();for(let B in d)delete d[B];if(t.setRenderTarget(x),c=null,f=null,h=null,i=null,v=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),T!==null){let B=T.camera;B.fov=T.fov,B.zoom=T.zoom,B.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){if(s=B,n.isPresenting===!0)he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){if(r=B,n.isPresenting===!0)he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:c},this.getBinding=function(){if(h===null&&m)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",I),i.addEventListener("inputsourceschange",M),p.xrCompatible!==!0)await e.makeXRCompatible();if(b=t.getPixelRatio(),t.getSize(R),!(m&&("createProjectionLayer"in XRWebGLBinding.prototype))){let j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};c=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),v=new Ln(c.framebufferWidth,c.framebufferHeight,{format:Ye,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let j=null,J=null,et=null;if(p.depth)et=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?Fi:gs,J=p.stencil?ms:bi;let gt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(gt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ln(f.textureWidth,f.textureHeight,{format:Ye,type:pn,depthTexture:new vi(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(r),G.setContext(i),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function M(B){for(let X=0;X<B.removed.length;X++){let j=B.removed[X],J=w.indexOf(j);if(J>=0)w[J]=null,S[J].disconnect(j)}for(let X=0;X<B.added.length;X++){let j=B.added[X],J=w.indexOf(j);if(J===-1){for(let gt=0;gt<S.length;gt++)if(gt>=w.length){w.push(j),J=gt;break}else if(w[gt]===null){w[gt]=j,J=gt;break}if(J===-1)break}let et=S[J];if(et)et.connect(j)}}function E(B,X){if(X===null)B.matrixWorld.copy(B.matrix);else B.matrixWorld.multiplyMatrices(X.matrixWorld,B.matrix);B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let{near:X,far:j}=B;if(_.texture!==null){if(_.depthNear>0)X=_.depthNear;if(_.depthFar>0)j=_.depthFar}if(C.near=z.near=U.near=X,C.far=z.far=U.far=j,P!==C.near||L!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,L=C.far;C.layers.mask=B.layers.mask|6,U.layers.mask=C.layers.mask&-5,z.layers.mask=C.layers.mask&-3;let J=B.parent,et=C.cameras;E(C,J);for(let gt=0;gt<et.length;gt++)E(et[gt],J);if(C.projectionMatrix.copy(U.projectionMatrix),C.projectionMatrixInverse.copy(U.projectionMatrixInverse),T===null&&B.isPerspectiveCamera)T={camera:B,fov:B.fov,zoom:B.zoom};A(B,C,J)};function A(B,X,j){if(j===null)B.matrix.copy(X.matrixWorld);else B.matrix.copy(j.matrixWorld),B.matrix.invert(),B.matrix.multiply(X.matrixWorld);if(B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse),B.isPerspectiveCamera)B.fov=$a*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(f===null&&c===null)return;return o},this.setFoveation=function(B){if(o=B,f!==null)f.fixedFoveation=B;if(c!==null&&c.fixedFoveation!==void 0)c.fixedFoveation=B},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(B){return d[B]};let D=null;function F(B,X){if(u=X.getViewerPose(l||a),g=X,u!==null){let j=u.views;if(c!==null)t.setRenderTargetFramebuffer(v,c.framebuffer),t.setRenderTarget(v);let J=!1;if(j.length!==C.cameras.length)C.cameras.length=0,J=!0;for(let ut=0;ut<j.length;ut++){let rt=j[ut],V=null;if(c!==null)V=c.getViewport(rt);else{let ct=h.getViewSubImage(f,rt);if(V=ct.viewport,ut===0)t.setRenderTargetTextures(v,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(v)}let ht=y[ut];if(ht===void 0)ht=new Pn,ht.layers.enable(ut),ht.viewport=new Re,y[ut]=ht;if(ht.matrix.fromArray(rt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(rt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(V.x,V.y,V.width,V.height),ut===0)C.matrix.copy(ht.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(J===!0)C.cameras.push(ht)}let et=i.enabledFeatures;if(et&&et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let ut=h.getDepthInformation(j[0]);if(ut&&ut.isValid&&ut.texture)_.init(ut,i.renderState)}if(et&&et.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let ut=0;ut<j.length;ut++){let rt=j[ut].camera;if(rt){let V=d[rt];if(!V)V=new Oo,d[rt]=V;let ht=h.getCameraImage(rt);V.sourceTexture=ht}}}}for(let j=0;j<S.length;j++){let J=w[j],et=S[j];if(J!==null&&et!==void 0)et.update(J,X,l||a)}if(D)D(B,X);if(X.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:X});g=null}let G=new Rd;G.setAnimationLoop(F),this.setAnimationLoop=function(B){D=B},this.dispose=function(){}}}var a1=new ye,Xd=new ve;Xd.set(-1,0,0,0,1,0,0,0,1);function r1(t,e){function n(d,p){if(d.matrixAutoUpdate===!0)d.updateMatrix();p.value.copy(d.matrix)}function i(d,p){if(p.color.getRGB(d.fogColor.value,th(t)),p.isFog)d.fogNear.value=p.near,d.fogFar.value=p.far;else if(p.isFogExp2)d.fogDensity.value=p.density}function s(d,p,x,v,S){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)a(d,p);else if(p.isMeshLambertMaterial){if(a(d,p),p.envMap)d.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)a(d,p),f(d,p);else if(p.isMeshPhongMaterial){if(a(d,p),h(d,p),p.envMap)d.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(a(d,p),c(d,p),p.isMeshPhysicalMaterial)g(d,p,S)}else if(p.isMeshMatcapMaterial)a(d,p),m(d,p);else if(p.isMeshDepthMaterial)a(d,p);else if(p.isMeshDistanceMaterial)a(d,p),_(d,p);else if(p.isMeshNormalMaterial)a(d,p);else if(p.isLineBasicMaterial){if(r(d,p),p.isLineDashedMaterial)o(d,p)}else if(p.isPointsMaterial)l(d,p,x,v);else if(p.isSpriteMaterial)u(d,p);else if(p.isShadowMaterial)d.color.value.copy(p.color),d.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function a(d,p){if(d.opacity.value=p.opacity,p.color)d.diffuse.value.copy(p.color);if(p.emissive)d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)d.map.value=p.map,n(p.map,d.mapTransform);if(p.alphaMap)d.alphaMap.value=p.alphaMap,n(p.alphaMap,d.alphaMapTransform);if(p.bumpMap){if(d.bumpMap.value=p.bumpMap,n(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Mn)d.bumpScale.value*=-1}if(p.normalMap){if(d.normalMap.value=p.normalMap,n(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Mn)d.normalScale.value.negate()}if(p.displacementMap)d.displacementMap.value=p.displacementMap,n(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias;if(p.emissiveMap)d.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,d.emissiveMapTransform);if(p.specularMap)d.specularMap.value=p.specularMap,n(p.specularMap,d.specularMapTransform);if(p.alphaTest>0)d.alphaTest.value=p.alphaTest;let x=e.get(p),{envMap:v,envMapRotation:S}=x;if(v){if(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)d.envMapRotation.value.premultiply(Xd);d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio}if(p.lightMap)d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,d.lightMapTransform);if(p.aoMap)d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,d.aoMapTransform)}function r(d,p){if(d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map)d.map.value=p.map,n(p.map,d.mapTransform)}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,v){if(d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=v*0.5,p.map)d.map.value=p.map,n(p.map,d.uvTransform);if(p.alphaMap)d.alphaMap.value=p.alphaMap,n(p.alphaMap,d.alphaMapTransform);if(p.alphaTest>0)d.alphaTest.value=p.alphaTest}function u(d,p){if(d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map)d.map.value=p.map,n(p.map,d.mapTransform);if(p.alphaMap)d.alphaMap.value=p.alphaMap,n(p.alphaMap,d.alphaMapTransform);if(p.alphaTest>0)d.alphaTest.value=p.alphaTest}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,0.0001)}function f(d,p){if(p.gradientMap)d.gradientMap.value=p.gradientMap}function c(d,p){if(d.metalness.value=p.metalness,p.metalnessMap)d.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,d.metalnessMapTransform);if(d.roughness.value=p.roughness,p.roughnessMap)d.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,d.roughnessMapTransform);if(p.envMap)d.envMapIntensity.value=p.envMapIntensity}function g(d,p,x){if(d.ior.value=p.ior,p.diffuseRoughness>0){if(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform)}if(p.sheen>0){if(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)d.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,d.sheenColorMapTransform);if(p.sheenRoughnessMap)d.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,d.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)d.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,d.clearcoatMapTransform);if(p.clearcoatRoughnessMap)d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(d.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn)d.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)d.dispersion.value=p.dispersion;if(p.retroreflectivity>0)d.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)d.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,d.iridescenceMapTransform);if(p.iridescenceThicknessMap)d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform)}if(p.transmission>0){if(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap)d.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,d.transmissionMapTransform);if(d.thickness.value=p.thickness,p.thicknessMap)d.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,d.thicknessMapTransform);d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)d.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,d.anisotropyMapTransform)}if(d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap)d.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,d.specularColorMapTransform);if(p.specularIntensityMap)d.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,d.specularIntensityMapTransform)}function m(d,p){if(p.matcap)d.matcap.value=p.matcap}function _(d,p){let x=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function o1(t,e,n,i){let s={},a={};function r(x,v){let S=v.program;i.uniformBlockBinding(x,S,s[x.id])}function o(x,v){let S=s[x.id];if(S===void 0)m(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",d);let w=v.program;i.updateUBOMapping(x,w);let R=e.render.frame;if(a[x.id]!==R)u(x),a[x.id]=R}function l(x){let v=t.createBuffer(),{__size:S,usage:w}=x;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,S,w),t.bindBuffer(t.UNIFORM_BUFFER,null),v}function u(x){let v=s[x.id],{uniforms:S,__cache:w}=x;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let R=0,b=S.length;R<b;R++){let T=S[R];if(Array.isArray(T))for(let U=0,z=T.length;U<z;U++)h(T[U],R,U,w);else h(T,R,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(x,v,S,w){if(c(x,v,S,w)===!0){let{__offset:R,value:b}=x;if(Array.isArray(b)){let T=0;for(let U=0;U<b.length;U++){let z=b[U],y=_(z,!0);f(z,x.__data,T),T+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,R,x.__data)}}function f(x,v,S){if(typeof x==="number"||typeof x==="boolean")v[S]=x;else if(x.isMatrix3)v[S]=x.elements[0],v[S+1]=x.elements[1],v[S+2]=x.elements[2],v[S+3]=0,v[S+4]=x.elements[3],v[S+5]=x.elements[4],v[S+6]=x.elements[5],v[S+7]=0,v[S+8]=x.elements[6],v[S+9]=x.elements[7],v[S+10]=x.elements[8],v[S+11]=0;else if(ArrayBuffer.isView(x))v.set(x.subarray(0,v.length-S),S);else x.toArray(v,S)}function c(x,v,S,w){let R=x.value,b=v+"_"+S;if(Array.isArray(R)){if(w[b]===void 0)w[b]=[];let T=w[b],U=!1;for(let z=0;z<R.length;z++)if(g(R[z],T,z)===!0)U=!0;return U}return g(R,w,b)}function g(x,v,S){if(v[S]===void 0){if(typeof x==="number"||typeof x==="boolean")v[S]=x;else if(ArrayBuffer.isView(x))v[S]=x.slice();else v[S]=x.clone();return!0}else{let w=v[S];if(typeof x==="number"||typeof x==="boolean"){if(w!==x)return v[S]=x,!0}else if(ArrayBuffer.isView(x))return!0;else if(w.equals(x)===!1)return w.copy(x),!0}return!1}function m(x){let v=x.uniforms,S=0,w=16;for(let b=0,T=v.length;b<T;b++){let U=Array.isArray(v[b])?v[b]:[v[b]];for(let z=0,y=U.length;z<y;z++){let C=U[z],P=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(v[b])||Array.isArray(C.value),N=S;for(let M=0,E=P.length;M<E;M++){let A=P[M],D=_(A,L),F=S%w,G=F%D.boundary,B=F+G;if(S+=G,B!==0&&w-B<D.storage)S+=w-B;if(M===0)N=S;S+=D.storage}let I=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new I((S-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let R=S%w;if(R>0)S+=w-R;return x.__size=S,x.__cache={},this}function _(x,v){let S={boundary:0,storage:0};if(typeof x==="number"||typeof x==="boolean")S.boundary=4,S.storage=4;else if(x.isVector2)S.boundary=8,S.storage=8;else if(x.isVector3||x.isColor)S.boundary=16,S.storage=12;else if(x.isVector4)S.boundary=16,S.storage=16;else if(x.isMatrix3)S.boundary=16,S.storage=48;else if(x.isMatrix4)S.boundary=16,S.storage=64;else if(x.isTexture)he("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(x))S.boundary=16,S.storage=x.byteLength;else he("WebGLRenderer: Unsupported uniform value type.",x);if(v===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function d(x){let v=x.target;v.removeEventListener("dispose",d),t.deleteBuffer(s[v.id]),delete s[v.id],delete a[v.id]}function p(){for(let x in s)t.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:p}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function l1(){if(yi===null)yi=new mn(c1,16,16,xs,Sn),yi.name="DFG_LUT",yi.minFilter=Qe,yi.magFilter=Qe,yi.wrapS=ps,yi.wrapT=ps,yi.generateMipmaps=!1,yi.needsUpdate=!0;return yi}class yh{constructor(t={}){let{canvas:e=Gf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:c=pn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=c,_=new Set([ul,hl,or]),d=new Set([pn,bi,rr,ms,cl,ll]),p=new Uint32Array(4),x=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,R=[],b=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,z=!1,y=null,C=null,P=null,L=null;this._outputColorSpace=Wn;let N=0,I=0,M=null,E=-1,A=null,D=new Re,F=new Re,G=null,B=new $t(0),X=0,{width:j,height:J}=e,et=1,gt=null,St=null,ut=new Re(0,0,j,J),rt=new Re(0,0,j,J),V=!1,ht=new ai,ct=new No,ot=!1,Mt=!1,Et=new ye,Nt=new tt,kt=new Re,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Xt(){return M===null?et:1}let q=n;function fe(O,Q){return e.getContext(O,Q)}let Z,nt,st,xt,it,Tt,At,H,k,Y,lt,mt,yt,_t,at,dt,Ct,qt,W,bt,wt,Ut,Rt;try{let O={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${Ju}`);if(e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",de,!1),e.addEventListener("webglcontextcreationerror",jt,!1),q===null){if(q=fe("webgl2",O),q===null)if(fe("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(O){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),me("WebGLRenderer: "+O.message),O}function Pt(){if(Z=new _b(q),Z.init(),wt=new n1(q,Z),nt=new lb(q,Z,t,wt),st=new t1(q,Z),nt.reversedDepthBuffer&&f)st.buffers.depth.setReversed(!0);C=q.createFramebuffer(),P=q.createFramebuffer(),L=q.createFramebuffer(),xt=new Sb(q),it=new Bv,Tt=new e1(q,Z,st,it,nt,wt,xt),At=new vb(U),H=new M0(q),Ut=new ob(q,H),k=new yb(q,H,xt,Ut),Y=new Eb(q,k,H,Ut,xt),qt=new wb(q,nt,Tt),at=new hb(it),lt=new zv(U,At,Z,nt,Ut,at),mt=new r1(U,it),yt=new Gv,_t=new Kv(Z),Ct=new rb(U,At,st,Y,g,o),dt=new Qv(U,Y,nt),Rt=new o1(q,xt,nt,st),W=new cb(q,Z,xt),bt=new Mb(q,Z,xt),xt.programs=lt.programs,U.capabilities=nt,U.extensions=Z,U.properties=it,U.renderLists=yt,U.shadowMap=dt,U.state=st,U.info=xt}if(m!==pn)T=new Ab(m,e.width,e.height,r,i,s);let Ot=new qd(U,q);this.xr=Ot,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let O=Z.get("WEBGL_lose_context");if(O)O.loseContext()},this.forceContextRestore=function(){let O=Z.get("WEBGL_lose_context");if(O)O.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(O){if(O===void 0||O===et)return;et=O,this.setSize(j,J,!1)},this.getSize=function(O){return O.set(j,J)},this.setSize=function(O,Q,vt=!0){if(Ot.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}if(j=O,J=Q,e.width=Math.floor(O*et),e.height=Math.floor(Q*et),vt===!0)e.style.width=O+"px",e.style.height=Q+"px";if(T!==null)T.setSize(e.width,e.height);this.setViewport(0,0,O,Q)},this.getDrawingBufferSize=function(O){return O.set(j*et,J*et).floor()},this.setDrawingBufferSize=function(O,Q,vt){if(j=O,J=Q,et=vt,e.width=Math.floor(O*vt),e.height=Math.floor(Q*vt),T!==null)T.setSize(e.width,e.height);this.setViewport(0,0,O,Q)},this.setEffects=function(O){if(m===pn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let Q=0;Q<O.length;Q++)if(O[Q].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(D)},this.getViewport=function(O){return O.copy(ut)},this.setViewport=function(O,Q,vt,ft){if(O.isVector4)ut.set(O.x,O.y,O.z,O.w);else ut.set(O,Q,vt,ft);st.viewport(D.copy(ut).multiplyScalar(Xt()).round())},this.getScissor=function(O){return O.copy(rt)},this.setScissor=function(O,Q,vt,ft){if(O.isVector4)rt.set(O.x,O.y,O.z,O.w);else rt.set(O,Q,vt,ft);st.scissor(F.copy(rt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(O){st.setScissorTest(V=O)},this.setOpaqueSort=function(O){gt=O},this.setTransparentSort=function(O){St=O},this.getClearColor=function(O){return O.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(O=!0,Q=!0,vt=!0){let ft=0;if(O){let pt=!1;if(M!==null){let Bt=M.texture.format;pt=_.has(Bt)}if(pt){let Bt=M.texture.type,Yt=d.has(Bt),Ht=Ct.getClearColor(),Vt=Ct.getClearAlpha(),{r:ae,g:xe,b:we}=Ht;if(Yt)p[0]=ae,p[1]=xe,p[2]=we,p[3]=Vt,q.clearBufferuiv(q.COLOR,0,p);else x[0]=ae,x[1]=xe,x[2]=we,x[3]=Vt,q.clearBufferiv(q.COLOR,0,x)}else ft|=q.COLOR_BUFFER_BIT}if(Q)ft|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(vt)ft|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(ft!==0)q.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),y=O},this.dispose=function(){if(e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),T!==null)T.dispose();Ct.dispose(),yt.dispose(),_t.dispose(),Tt.dispose(),it.dispose(),At.dispose(),Y.dispose(),k.dispose(),Ut.dispose(),Rt.dispose(),lt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ns),Ot.removeEventListener("sessionend",Ba),di.stop()};function Dt(O){O.preventDefault(),Za("WebGLRenderer: Context Lost."),z=!0}function de(){Za("WebGLRenderer: Context Restored."),z=!1;let O=xt.autoReset,Q=dt.enabled,vt=dt.autoUpdate,ft=dt.needsUpdate,pt=dt.type;Pt(),xt.autoReset=O,dt.enabled=Q,dt.autoUpdate=vt,dt.needsUpdate=ft,dt.type=pt}function jt(O){me("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function zt(O){let Q=O.target;Q.removeEventListener("dispose",zt),pe(Q)}function pe(O){Fe(O),it.remove(O)}function Fe(O){let Q=it.get(O).programs;if(Q!==void 0){if(Q.forEach(function(vt){lt.releaseProgram(vt)}),O.isShaderMaterial||O.isNodeMaterial)lt.releaseShaderCache(O)}}this.renderBufferDirect=function(O,Q,vt,ft,pt,Bt){if(Q===null)Q=Ft;let Yt=pt.isMesh&&pt.matrixWorld.determinantAffine()<0,Ht=mm(O,Q,vt,ft,pt);st.setMaterial(ft,Yt);let Vt=vt.index,ae=1;if(ft.wireframe===!0){if(Vt=k.getWireframeAttribute(vt),Vt===void 0)return;ae=2}let xe=vt.drawRange,we=vt.attributes.position,te=xe.start*ae,Me=(xe.start+xe.count)*ae;if(Bt!==null)te=Math.max(te,Bt.start*ae),Me=Math.min(Me,(Bt.start+Bt.count)*ae);if(Vt!==null)te=Math.max(te,0),Me=Math.min(Me,Vt.count);else if(we!==void 0&&we!==null)te=Math.max(te,0),Me=Math.min(Me,we.count);let Ke=Me-te;if(Ke<0||Ke===1/0)return;Ut.setup(pt,ft,Ht,vt,Vt);let He,ze=W;if(Vt!==null)He=H.get(Vt),ze=bt,ze.setIndex(He);if(pt.isMesh)if(ft.wireframe===!0)st.setLineWidth(ft.wireframeLinewidth*Xt()),ze.setMode(q.LINES);else ze.setMode(q.TRIANGLES);else if(pt.isLine){let bn=ft.linewidth;if(bn===void 0)bn=1;if(st.setLineWidth(bn*Xt()),pt.isLineSegments)ze.setMode(q.LINES);else if(pt.isLineLoop)ze.setMode(q.LINE_LOOP);else ze.setMode(q.LINE_STRIP)}else if(pt.isPoints)ze.setMode(q.POINTS);else if(pt.isSprite)ze.setMode(q.TRIANGLES);if(pt.isBatchedMesh)if(!Z.get("WEBGL_multi_draw")){let{_multiDrawStarts:bn,_multiDrawCounts:Jt,_multiDrawCount:Rn}=pt,Le=Vt?H.get(Vt).bytesPerElement:1,is=it.get(ft).currentProgram.getUniforms();for(let vn=0;vn<Rn;vn++)is.setValue(q,"_gl_DrawID",vn),ze.render(bn[vn]/Le,Jt[vn])}else ze.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else if(pt.isInstancedMesh)ze.renderInstances(te,Ke,pt.count);else if(vt.isInstancedBufferGeometry){let bn=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Jt=Math.min(vt.instanceCount,bn);ze.renderInstances(te,Ke,Jt)}else ze.render(te,Ke)};function fn(O,Q,vt,ft){if(y!==null&&O.isNodeMaterial)y.setObject(ft,O);if(ot===!0)at.setState(O,vt,!1);if(O.transparent===!0&&O.side===Ae&&O.forceSinglePass===!1)O.side=Mn,O.needsUpdate=!0,Ha(O,Q,ft),O.side=ha,O.needsUpdate=!0,Ha(O,Q,ft),O.side=Ae;else Ha(O,Q,ft)}this.compile=function(O,Q,vt=null){if(vt===null)vt=O;if(y!==null)y.renderStart(O,Q,vt);if(w=_t.get(vt),w.init(Q),b.push(w),vt.traverseVisible(function(pt){if(pt.isLight&&pt.layers.test(Q.layers)){if(w.pushLight(pt),pt.castShadow)w.pushShadow(pt)}}),O!==vt)O.traverseVisible(function(pt){if(pt.isLight&&pt.layers.test(Q.layers)){if(w.pushLight(pt),pt.castShadow)w.pushShadow(pt)}});if(w.setupLights(),y!==null)y.updateLights(w.state.lightsArray);if(Mt=this.localClippingEnabled,ot=at.init(this.clippingPlanes,Mt),ot===!0)at.setGlobalState(this.clippingPlanes,Q);if(y!==null)dt.render(w.state.shadowsArray,vt,Q);let ft=new Set;if(O.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let Bt=pt.material;if(Bt)if(Array.isArray(Bt))for(let Yt=0;Yt<Bt.length;Yt++){let Ht=Bt[Yt];fn(Ht,vt,Q,pt),ft.add(Ht)}else fn(Bt,vt,Q,pt),ft.add(Bt)}),w=b.pop(),y!==null)y.renderEnd();return ft},this.compileAsync=function(O,Q,vt=null){let ft=this.compile(O,Q,vt);return new Promise((pt)=>{function Bt(){if(ft.forEach(function(Yt){let Vt=it.get(Yt).currentProgram;if(Vt===void 0||Vt.isReady())ft.delete(Yt)}),ft.size===0){pt(O);return}setTimeout(Bt,10)}if(Z.get("KHR_parallel_shader_compile")!==null)Bt();else setTimeout(Bt,10)})};let fi=null;function es(O){if(fi)fi(O)}function ns(){di.stop()}function Ba(){di.start()}let di=new Rd;if(di.setAnimationLoop(es),typeof self<"u")di.setContext(self);this.setAnimationLoop=function(O){fi=O,Ot.setAnimationLoop(O),O===null?di.stop():di.start()},Ot.addEventListener("sessionstart",ns),Ot.addEventListener("sessionend",Ba),this.render=function(O,Q){if(Q!==void 0&&Q.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(y!==null)y.renderStart(O,Q);let vt=Ot.enabled===!0&&Ot.isPresenting===!0,ft=T!==null&&(M===null||vt)&&T.begin(U,M);if(O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Q.parent===null&&Q.matrixWorldAutoUpdate===!0)Q.updateMatrixWorld();if(Ot.enabled===!0&&Ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)){if(Ot.cameraAutoUpdate===!0)Ot.updateCamera(Q);Q=Ot.getCamera()}if(O.isScene===!0)O.onBeforeRender(U,O,Q,M);if(w=_t.get(O,b.length),w.init(Q),w.state.textureUnits=Tt.getTextureUnits(),b.push(w),Et.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera)ct.setFromArrayCamera(Q);else ht.setFromProjectionMatrix(Et,Yl,Q.reversedDepth);if(Mt=this.localClippingEnabled,ot=at.init(this.clippingPlanes,Mt),S=yt.get(O,R.length),S.init(),R.push(S),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let Yt=U.xr.getDepthSensingMesh();if(Yt!==null)qs(Yt,Q,-1/0,U.sortObjects)}if(qs(O,Q,0,U.sortObjects),S.finish(),y!==null)y.updateLights(w.state.lightsArray);if(U.sortObjects===!0)S.sort(gt,St);if(Zt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Zt)Ct.addToRenderList(S,O);if(this.info.autoReset===!0)this.info.reset();if(ot===!0)at.beginShadows();let pt=w.state.shadowsArray;if(dt.render(pt,O,Q),ot===!0)at.endShadows();if((ft&&T.hasRenderPass())===!1){let Yt=S.opaque,Ht=S.transmissive;if(w.setupLights(),Q.isArrayCamera){let Vt=Q.cameras;if(Ht.length>0)for(let ae=0,xe=Vt.length;ae<xe;ae++){let we=Vt[ae];iu(Yt,Ht,O,we)}if(Zt)Ct.render(O);for(let ae=0,xe=Vt.length;ae<xe;ae++){let we=Vt[ae];nu(S,O,we,we.viewport)}}else{if(Ht.length>0)iu(Yt,Ht,O,Q);if(Zt)Ct.render(O);nu(S,O,Q)}}if(M!==null&&I===0)Tt.updateMultisampleRenderTarget(M),Tt.updateRenderTargetMipmap(M);if(ft)T.end(U);if(O.isScene===!0)O.onAfterRender(U,O,Q);if(Ut.resetDefaultState(),E=-1,A=null,b.pop(),b.length>0){if(w=b[b.length-1],Tt.setTextureUnits(w.state.textureUnits),ot===!0)at.setGlobalState(U.clippingPlanes,w.state.camera)}else w=null;if(R.pop(),R.length>0)S=R[R.length-1];else S=null;if(y!==null)y.renderEnd()};function qs(O,Q,vt,ft){if(O.visible===!1)return;if(O.layers.test(Q.layers)){if(O.isGroup)vt=O.renderOrder;else if(O.isLOD){if(O.autoUpdate===!0)O.update(Q)}else if(O.isLight){if(w.pushLight(O),O.castShadow)w.pushShadow(O)}else if(O.isSprite){let Yt=Q.isArrayCamera?ct:ht;if(!O.frustumCulled||O.intersectsFrustum(Yt)){if(ft)kt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Et);let Ht=Y.update(O),Vt=O.material;if(Vt.visible)S.push(O,Ht,Vt,vt,kt.z,null,Q)}}else if(O.isMesh||O.isLine||O.isPoints){let Yt=Q.isArrayCamera?ct:ht;if(!O.frustumCulled||O.intersectsFrustum(Yt)){let Ht=Y.update(O),Vt=O.material;if(ft){if(O.boundingSphere!==void 0){if(O.boundingSphere===null)O.computeBoundingSphere();kt.copy(O.boundingSphere.center)}else{if(Ht.boundingSphere===null)Ht.computeBoundingSphere();kt.copy(Ht.boundingSphere.center)}kt.applyMatrix4(O.matrixWorld).applyMatrix4(Et)}if(Array.isArray(Vt)){let ae=Ht.groups;for(let xe=0,we=ae.length;xe<we;xe++){let te=ae[xe],Me=Vt[te.materialIndex];if(Me&&Me.visible)S.push(O,Ht,Me,vt,kt.z,te,Q)}}else if(Vt.visible)S.push(O,Ht,Vt,vt,kt.z,null,Q)}}}let Bt=O.children;for(let Yt=0,Ht=Bt.length;Yt<Ht;Yt++)qs(Bt[Yt],Q,vt,ft)}function nu(O,Q,vt,ft){let{opaque:pt,transmissive:Bt,transparent:Yt}=O;if(w.setupLightsView(vt),ot===!0)at.setGlobalState(U.clippingPlanes,vt);if(ft)st.viewport(D.copy(ft));if(pt.length>0)zr(pt,Q,vt);if(Bt.length>0)zr(Bt,Q,vt);if(Yt.length>0)zr(Yt,Q,vt);st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function iu(O,Q,vt,ft){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ft.id]===void 0){let te=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ft.id]=new Ln(1,1,{generateMipmaps:!0,type:te?Sn:pn,minFilter:dn,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Bt=w.state.transmissionRenderTarget[ft.id],Yt=ft.viewport||D;Bt.setSize(Yt.z*U.transmissionResolutionScale,Yt.w*U.transmissionResolutionScale);let Ht=U.getRenderTarget(),Vt=U.getActiveCubeFace(),ae=U.getActiveMipmapLevel();if(U.setRenderTarget(Bt),U.getClearColor(B),X=U.getClearAlpha(),X<1)U.setClearColor(16777215,0.5);if(U.clear(),Zt)Ct.render(vt);let xe=U.toneMapping;U.toneMapping=Kn;let we=ft.viewport;if(ft.viewport!==void 0)ft.viewport=void 0;if(w.setupLightsView(ft),ot===!0)at.setGlobalState(U.clippingPlanes,ft);if(zr(O,vt,ft),Tt.updateMultisampleRenderTarget(Bt),Tt.updateRenderTargetMipmap(Bt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Me=0,Ke=Q.length;Me<Ke;Me++){let He=Q[Me],{object:ze,geometry:bn,material:Jt,group:Rn}=He;if(Jt.side===Ae&&ze.layers.test(ft.layers)){let Le=Jt.side;Jt.side=Mn,Jt.needsUpdate=!0,su(ze,vt,ft,bn,Jt,Rn),Jt.side=Le,Jt.needsUpdate=!0,te=!0}}if(te===!0)Tt.updateMultisampleRenderTarget(Bt),Tt.updateRenderTargetMipmap(Bt)}if(U.setRenderTarget(Ht,Vt,ae),U.setClearColor(B,X),we!==void 0)ft.viewport=we;U.toneMapping=xe}function zr(O,Q,vt){let ft=Q.isScene===!0?Q.overrideMaterial:null;for(let pt=0,Bt=O.length;pt<Bt;pt++){let Yt=O[pt],{object:Ht,geometry:Vt,group:ae}=Yt,xe=Yt.material;if(xe.allowOverride===!0&&ft!==null)xe=ft;if(Ht.layers.test(vt.layers))su(Ht,Q,vt,Vt,xe,ae)}}function su(O,Q,vt,ft,pt,Bt){if(y!==null&&pt.isNodeMaterial)y.setObject(O,pt);if(O.onBeforeRender(U,Q,vt,ft,pt,Bt),O.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),pt.onBeforeRender(U,Q,vt,ft,O,Bt),pt.transparent===!0&&pt.side===Ae&&pt.forceSinglePass===!1)pt.side=Mn,pt.needsUpdate=!0,U.renderBufferDirect(vt,Q,ft,pt,O,Bt),pt.side=ha,pt.needsUpdate=!0,U.renderBufferDirect(vt,Q,ft,pt,O,Bt),pt.side=Ae;else U.renderBufferDirect(vt,Q,ft,pt,O,Bt);O.onAfterRender(U,Q,vt,ft,pt,Bt)}function au(O){let Q=0;for(let vt of O)if(vt.texture!==null)Q++;return Q}function Ha(O,Q,vt){if(Q.isScene!==!0)Q=Ft;let ft=it.get(O),pt=w.state.lights,Bt=w.state.shadowsArray,Yt=pt.state.version,Ht=lt.getParameters(O,pt.state,Bt,Q,vt,w.state.lightProbeGridArray),Vt=lt.getProgramCacheKey(Ht),ae=ft.programs;ft.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?Q.environment:null,ft.fog=Q.fog;let xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;if(ft.envMap=At.get(O.envMap||ft.environment,xe),ft.envMapRotation=ft.environment!==null&&O.envMap===null?Q.environmentRotation:O.envMapRotation,ae===void 0)O.addEventListener("dispose",zt),ae=new Map,ft.programs=ae,ft.programVariants=new Map;let we=ae.get(Vt);if(we!==void 0){if(ft.currentProgram===we&&ft.lightsStateVersion===Yt)return ou(O,Ht),we}else{if(Ht.uniforms=lt.getUniforms(O),y!==null&&O.isNodeMaterial)y.build(O,vt,Ht);O.onBeforeCompile(Ht,U),we=lt.acquireProgram(Ht,Vt),ae.set(Vt,we),ft.uniforms=Ht.uniforms}let te=ft.uniforms;if(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)te.clippingPlanes=at.uniform;if(ou(O,Ht),ft.needsLights=xm(O),ft.lightsStateVersion=Yt,ft.needsLights)te.ambientLightColor.value=pt.state.ambient,te.sunLights.value=pt.state.sun,te.sunLightShadows.value=pt.state.sunShadow,te.directionalLights.value=pt.state.directional,te.directionalLightShadows.value=pt.state.directionalShadow,te.spotLights.value=pt.state.spot,te.spotLightShadows.value=pt.state.spotShadow,te.rectAreaLights.value=pt.state.rectArea,te.ltc_1.value=pt.state.rectAreaLTC1,te.ltc_2.value=pt.state.rectAreaLTC2,te.pointLights.value=pt.state.point,te.pointLightShadows.value=pt.state.pointShadow,te.hemisphereLights.value=pt.state.hemi,te.sunShadowMatrix.value=pt.state.sunShadowMatrix,te.sunShadowCascade.value=pt.state.sunShadowCascade,te.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,te.spotLightMatrix.value=pt.state.spotLightMatrix,te.spotLightMap.value=pt.state.spotLightMap,te.pointShadowMatrix.value=pt.state.pointShadowMatrix;return ft.numLightProbeGrids=au(w.state.lightProbeGridArray),ft.currentProgram=we,ft.uniformsList=null,we}function pm(O,Q,vt,ft,pt){let Bt=it.get(O),Yt=Bt.currentProgram.id+","+ft+","+pt,Ht=Bt.programVariants.get(Yt);if(Ht===void 0)Ht=Ha(O,Q,vt),Bt.programVariants.set(Yt,Ht);else Bt.currentProgram=Ht,Bt.uniformsList=null,Bt.outputColorSpace=ft,Bt.toneMapping=pt;return Ht}function ru(O){if(O.uniformsList===null){let Q=O.currentProgram.getUniforms();O.uniformsList=_r.seqWithValue(Q.seq,O.uniforms)}return O.uniformsList}function ou(O,Q){let vt=it.get(O);vt.outputColorSpace=Q.outputColorSpace,vt.batching=Q.batching,vt.batchingColor=Q.batchingColor,vt.instancing=Q.instancing,vt.instancingColor=Q.instancingColor,vt.instancingMorph=Q.instancingMorph,vt.skinning=Q.skinning,vt.morphTargets=Q.morphTargets,vt.morphNormals=Q.morphNormals,vt.morphColors=Q.morphColors,vt.morphTargetsCount=Q.morphTargetsCount,vt.numClippingPlanes=Q.numClippingPlanes,vt.numIntersection=Q.numClipIntersection,vt.vertexAlphas=Q.vertexAlphas,vt.vertexTangents=Q.vertexTangents,vt.toneMapping=Q.toneMapping}function mm(O,Q,vt,ft,pt){if(Q.isScene!==!0)Q=Ft;Tt.resetTextureUnits();let Bt=Q.fog,Yt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?Q.environment:null,Ht=M===null?U.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ee.workingColorSpace,Vt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,ae=At.get(ft.envMap||Yt,Vt),xe=ft.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,we=!!vt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),te=!!vt.morphAttributes.position,Me=!!vt.morphAttributes.normal,Ke=!!vt.morphAttributes.color,He=Kn;if(ft.toneMapped){if(M===null||M.isXRRenderTarget===!0)He=U.toneMapping}let ze=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,bn=ze!==void 0?ze.length:0,Jt=it.get(ft),Rn=w.state.lights;if(ot===!0){if(Mt===!0||O!==A){let Ge=O===A&&ft.id===E;at.setState(ft,O,Ge)}}let Le=!1,is=!1;if(ft.version===Jt.__version){if(Jt.needsLights&&Jt.lightsStateVersion!==Rn.state.version)Le=!0;else if(pt.isBatchedMesh&&Jt.batching===!1)Le=!0;else if(!pt.isBatchedMesh&&Jt.batching===!0)Le=!0;else if(pt.isBatchedMesh&&Jt.batchingColor===!0&&pt._colorsTexture===null)Le=!0;else if(pt.isBatchedMesh&&Jt.batchingColor===!1&&pt._colorsTexture!==null)Le=!0;else if(pt.isInstancedMesh&&Jt.instancing===!1)Le=!0;else if(!pt.isInstancedMesh&&Jt.instancing===!0)Le=!0;else if(pt.isSkinnedMesh&&Jt.skinning===!1)Le=!0;else if(!pt.isSkinnedMesh&&Jt.skinning===!0)Le=!0;else if(pt.isInstancedMesh&&Jt.instancingColor===!0&&pt.instanceColor===null)Le=!0;else if(pt.isInstancedMesh&&Jt.instancingColor===!1&&pt.instanceColor!==null)Le=!0;else if(pt.isInstancedMesh&&Jt.instancingMorph===!0&&pt.morphTexture===null)Le=!0;else if(pt.isInstancedMesh&&Jt.instancingMorph===!1&&pt.morphTexture!==null)Le=!0;else if(Jt.envMap!==ae)Le=!0;else if(ft.fog===!0&&Jt.fog!==Bt)Le=!0;else if(Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==at.numPlanes||Jt.numIntersection!==at.numIntersection))Le=!0;else if(Jt.vertexAlphas!==xe)Le=!0;else if(Jt.vertexTangents!==we)Le=!0;else if(Jt.morphTargets!==te)Le=!0;else if(Jt.morphNormals!==Me)Le=!0;else if(Jt.morphColors!==Ke)Le=!0;else if(Jt.morphTargetsCount!==bn)Le=!0;else if(Jt.numLightProbeGrids!==au(w.state.lightProbeGridArray))Le=!0;else if(Jt.outputColorSpace!==Ht||Jt.toneMapping!==He)is=!0}else Le=!0,Jt.__version=ft.version;let vn=Jt.currentProgram;if(Le===!0||is===!0){if(vn=is===!0?pm(ft,Q,pt,Ht,He):Ha(ft,Q,pt),y&&ft.isNodeMaterial)y.onUpdateProgram(ft,vn,Jt)}let Br=!1,Wi=!1,ss=!1,Pe=vn.getUniforms(),hn=Jt.uniforms;if(st.useProgram(vn.program))Br=!0,Wi=!0,ss=!0;if(ft.id!==E)E=ft.id,Wi=!0;if(Br||A!==O){if(st.buffers.depth.getReversed()&&O.reversedDepth!==!0)O._reversedDepth=!0,O.updateProjectionMatrix();Pe.setValue(q,"projectionMatrix",O.projectionMatrix),Pe.setValue(q,"viewMatrix",O.matrixWorldInverse);let nn=Pe.map.cameraPosition;if(nn!==void 0)nn.setValue(q,Nt.setFromMatrixPosition(O.matrixWorld));if(nt.logarithmicDepthBuffer)Pe.setValue(q,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2));if(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)Pe.setValue(q,"isOrthographic",O.isOrthographicCamera===!0);if(A!==O)A=O,Wi=!0,ss=!0}if(Jt.needsLights){if(Rn.state.sunShadowMap.length>0)Pe.setValue(q,"sunShadowMap",Rn.state.sunShadowMap,Tt);if(Rn.state.directionalShadowMap.length>0)Pe.setValue(q,"directionalShadowMap",Rn.state.directionalShadowMap,Tt);if(Rn.state.spotShadowMap.length>0)Pe.setValue(q,"spotShadowMap",Rn.state.spotShadowMap,Tt);if(Rn.state.pointShadowMap.length>0)Pe.setValue(q,"pointShadowMap",Rn.state.pointShadowMap,Tt)}if(pt.isSkinnedMesh){Pe.setOptional(q,pt,"bindMatrix"),Pe.setOptional(q,pt,"bindMatrixInverse");let Ge=pt.skeleton;if(Ge){if(Ge.boneTexture===null)Ge.computeBoneTexture();Pe.setValue(q,"boneTexture",Ge.boneTexture,Tt)}}if(pt.isBatchedMesh){if(Pe.setOptional(q,pt,"batchingTexture"),Pe.setValue(q,"batchingTexture",pt._matricesTexture,Tt),Pe.setOptional(q,pt,"batchingIdTexture"),Pe.setValue(q,"batchingIdTexture",pt._indirectTexture,Tt),Pe.setOptional(q,pt,"batchingColorTexture"),pt._colorsTexture!==null)Pe.setValue(q,"batchingColorTexture",pt._colorsTexture,Tt)}let ti=vt.morphAttributes;if(ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)qt.update(pt,vt,vn);if(Wi||Jt.receiveShadow!==pt.receiveShadow)Jt.receiveShadow=pt.receiveShadow,Pe.setValue(q,"receiveShadow",pt.receiveShadow);if((ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&Q.environment!==null)hn.envMapIntensity.value=Q.environmentIntensity;if(hn.dfgLUT!==void 0)hn.dfgLUT.value=l1();if(Wi){if(Pe.setValue(q,"toneMappingExposure",U.toneMappingExposure),Jt.needsLights)gm(hn,ss);if(Bt&&ft.fog===!0)mt.refreshFogUniforms(hn,Bt);if(mt.refreshMaterialUniforms(hn,ft,et,J,w.state.transmissionRenderTarget[O.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ge=v,nn=0;for(let pi of w.state.lightProbeGridArray){if(pi.texture===null)continue;Ge.textures[nn]=pi.texture,Ge.min[nn]=pi.boundingBox.min,Ge.max[nn]=pi.boundingBox.max,Ge.resolution[nn]=pi.resolution,Ge.intensity[nn]=pi.intensity,nn++}for(let pi in Ge)Ge[pi].length=nn;hn.probesSH.value=Ge.textures,hn.probesMin.value=Ge.min,hn.probesMax.value=Ge.max,hn.probesResolution.value=Ge.resolution,hn.probesIntensity.value=Ge.intensity}_r.upload(q,ru(Jt),hn,Tt)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0)_r.upload(q,ru(Jt),hn,Tt),ft.uniformsNeedUpdate=!1;if(ft.isSpriteMaterial)Pe.setValue(q,"center",pt.center);if(Pe.setValue(q,"modelViewMatrix",pt.modelViewMatrix),Pe.setValue(q,"normalMatrix",pt.normalMatrix),Pe.setValue(q,"modelMatrix",pt.matrixWorld),ft.uniformsGroups!==void 0){let Ge=ft.uniformsGroups;for(let nn=0,pi=Ge.length;nn<pi;nn++){let lu=Ge[nn];Rt.update(lu,vn),Rt.bind(lu,vn)}}return vn}function gm(O,Q){O.ambientLightColor.needsUpdate=Q,O.sunLights.needsUpdate=Q,O.sunLightShadows.needsUpdate=Q,O.directionalLights.needsUpdate=Q,O.directionalLightShadows.needsUpdate=Q,O.pointLights.needsUpdate=Q,O.pointLightShadows.needsUpdate=Q,O.spotLights.needsUpdate=Q,O.spotLightShadows.needsUpdate=Q,O.rectAreaLights.needsUpdate=Q,O.hemisphereLights.needsUpdate=Q}function xm(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(O,Q,vt){let ft=it.get(O);if(ft.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1)ft.__useRenderToTexture=!1;it.get(O.texture).__webglTexture=Q,it.get(O.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:vt,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,Q){let vt=it.get(O);vt.__webglFramebuffer=Q,vt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(O,Q=0,vt=0){M=O,N=Q,I=vt;let ft=null,pt=!1,Bt=!1;if(O){let Ht=it.get(O);if(Ht.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(q.FRAMEBUFFER,Ht.__webglFramebuffer),D.copy(O.viewport),F.copy(O.scissor),G=O.scissorTest,st.viewport(D),st.scissor(F),st.setScissorTest(G),E=-1;return}else if(Ht.__webglFramebuffer===void 0)Tt.setupRenderTarget(O);else if(Ht.__hasExternalTextures)Tt.rebindTextures(O,it.get(O.texture).__webglTexture,it.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let xe=O.depthTexture;if(Ht.__boundDepthTexture!==xe){if(xe!==null&&it.has(xe)&&(O.width!==xe.image.width||O.height!==xe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(O)}}let Vt=O.texture;if(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)Bt=!0;let ae=it.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget){if(Array.isArray(ae[Q]))ft=ae[Q][vt];else ft=ae[Q];pt=!0}else if(O.samples>0&&Tt.useMultisampledRTT(O)===!1)ft=it.get(O).__webglMultisampledFramebuffer;else if(Array.isArray(ae))ft=ae[vt];else ft=ae;D.copy(O.viewport),F.copy(O.scissor),G=O.scissorTest}else D.copy(ut).multiplyScalar(et).round(),F.copy(rt).multiplyScalar(et).round(),G=V;if(vt!==0)ft=C;if(st.bindFramebuffer(q.FRAMEBUFFER,ft))st.drawBuffers(O,ft);if(st.viewport(D),st.scissor(F),st.setScissorTest(G),pt){let Ht=it.get(O.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ht.__webglTexture,vt)}else if(Bt){let Ht=Q;for(let Vt=0;Vt<O.textures.length;Vt++){let ae=it.get(O.textures[Vt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Vt,ae.__webglTexture,vt,Ht)}}else if(O!==null&&vt!==0){let Ht=it.get(O.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ht.__webglTexture,vt)}E=-1};function cu(O){let Q=it.get(O);if(Q.__readFormat!==O.format||Q.__readType!==O.type)Q.__readFormat=O.format,Q.__readType=O.type,Q.__formatReadable=nt.textureFormatReadable(O.format),Q.__typeReadable=nt.textureTypeReadable(O.type);return Q}if(this.readRenderTargetPixels=function(O,Q,vt,ft,pt,Bt,Yt,Ht=0){if(!(O&&O.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=it.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Yt!==void 0)Vt=Vt[Yt];if(Array.isArray(Vt))Vt=Vt[0];if(Vt){let ae=st.getBoundFramebuffer(q.READ_FRAMEBUFFER);st.bindFramebuffer(q.READ_FRAMEBUFFER,Vt);try{let xe=O.textures[Ht],{format:we,type:te}=xe;if(O.textures.length>1)q.readBuffer(q.COLOR_ATTACHMENT0+Ht);let Me=cu(xe);if(Me.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Q>=0&&Q<=O.width-ft&&(vt>=0&&vt<=O.height-pt))q.readPixels(Q,vt,ft,pt,wt.convert(we),wt.convert(te),Bt)}finally{st.bindFramebuffer(q.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(O,Q,vt,ft,pt,Bt,Yt,Ht=0){if(!(O&&O.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=it.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Yt!==void 0)Vt=Vt[Yt];if(Array.isArray(Vt))Vt=Vt[0];if(Vt)if(Q>=0&&Q<=O.width-ft&&(vt>=0&&vt<=O.height-pt)){let ae=st.getBoundFramebuffer(q.READ_FRAMEBUFFER);st.bindFramebuffer(q.READ_FRAMEBUFFER,Vt);let xe=O.textures[Ht],{format:we,type:te}=xe;if(O.textures.length>1)q.readBuffer(q.COLOR_ATTACHMENT0+Ht);let Me=cu(xe);if(Me.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ke),q.bufferData(q.PIXEL_PACK_BUFFER,Bt.byteLength,q.STREAM_READ),q.readPixels(Q,vt,ft,pt,wt.convert(we),wt.convert(te),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),st.bindFramebuffer(q.READ_FRAMEBUFFER,ae);let He=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Vf(q,He,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ke),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Bt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ke),q.deleteSync(He),Bt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,Q=null,vt=0){let ft=Math.pow(2,-vt),pt=Math.floor(O.image.width*ft),Bt=Math.floor(O.image.height*ft),Yt=Q!==null?Q.x:0,Ht=Q!==null?Q.y:0;Tt.setTexture2D(O,0),st.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,vt,0,0,Yt,Ht,pt,Bt),st.unbindTexture()},this.copyTextureToTexture=function(O,Q,vt=null,ft=null,pt=0,Bt=0){let Yt,Ht,Vt,ae,xe,we,te,Me,Ke,He=O.isCompressedTexture?O.mipmaps[Bt]:O.image;if(vt!==null)Yt=vt.max.x-vt.min.x,Ht=vt.max.y-vt.min.y,Vt=vt.isBox3?vt.max.z-vt.min.z:1,ae=vt.min.x,xe=vt.min.y,we=vt.isBox3?vt.min.z:0;else{let Pe=Math.pow(2,-pt);if(Yt=Math.floor(O.width*Pe),Ht=Math.floor(O.height*Pe),O.isDataArrayTexture)Vt=He.depth;else if(O.isData3DTexture)Vt=Math.floor(He.depth*Pe);else Vt=1;ae=0,xe=0,we=0}if(ft!==null)te=ft.x,Me=ft.y,Ke=ft.z;else te=0,Me=0,Ke=0;let ze=wt.convert(Q.format),bn=wt.convert(Q.type),Jt;if(Q.isData3DTexture)Tt.setTexture3D(Q,0),Jt=q.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)Tt.setTexture2DArray(Q,0),Jt=q.TEXTURE_2D_ARRAY;else Tt.setTexture2D(Q,0),Jt=q.TEXTURE_2D;st.activeTexture(q.TEXTURE0),st.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),st.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),st.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment);let Rn=st.getParameter(q.UNPACK_ROW_LENGTH),Le=st.getParameter(q.UNPACK_IMAGE_HEIGHT),is=st.getParameter(q.UNPACK_SKIP_PIXELS),vn=st.getParameter(q.UNPACK_SKIP_ROWS),Br=st.getParameter(q.UNPACK_SKIP_IMAGES);st.pixelStorei(q.UNPACK_ROW_LENGTH,He.width),st.pixelStorei(q.UNPACK_IMAGE_HEIGHT,He.height),st.pixelStorei(q.UNPACK_SKIP_PIXELS,ae),st.pixelStorei(q.UNPACK_SKIP_ROWS,xe),st.pixelStorei(q.UNPACK_SKIP_IMAGES,we);let Wi=O.isDataArrayTexture||O.isData3DTexture,ss=Q.isDataArrayTexture||Q.isData3DTexture;if(O.isDepthTexture){let Pe=it.get(O),hn=it.get(Q),ti=it.get(Pe.__renderTarget),Ge=it.get(hn.__renderTarget);st.bindFramebuffer(q.READ_FRAMEBUFFER,ti.__webglFramebuffer),st.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let nn=0;nn<Vt;nn++){if(Wi)q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,it.get(O).__webglTexture,pt,we+nn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,it.get(Q).__webglTexture,Bt,Ke+nn);q.blitFramebuffer(ae,xe,ae+Yt,xe+Ht,te,Me,te+Yt,Me+Ht,q.DEPTH_BUFFER_BIT,q.NEAREST)}st.bindFramebuffer(q.READ_FRAMEBUFFER,null),st.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(pt!==0||O.isRenderTargetTexture||it.has(O)){let Pe=it.get(O),hn=it.get(Q);st.bindFramebuffer(q.READ_FRAMEBUFFER,P),st.bindFramebuffer(q.DRAW_FRAMEBUFFER,L);for(let ti=0;ti<Vt;ti++){if(Wi)q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Pe.__webglTexture,pt,we+ti);else q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Pe.__webglTexture,pt);if(ss)q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,hn.__webglTexture,Bt,Ke+ti);else q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,hn.__webglTexture,Bt);if(pt!==0)q.blitFramebuffer(ae,xe,ae+Yt,xe+Ht,te,Me,te+Yt,Me+Ht,q.COLOR_BUFFER_BIT,q.NEAREST);else if(ss)q.copyTexSubImage3D(Jt,Bt,te,Me,Ke+ti,ae,xe,Yt,Ht);else q.copyTexSubImage2D(Jt,Bt,te,Me,ae,xe,Yt,Ht)}st.bindFramebuffer(q.READ_FRAMEBUFFER,null),st.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ss)if(O.isDataTexture||O.isData3DTexture)q.texSubImage3D(Jt,Bt,te,Me,Ke,Yt,Ht,Vt,ze,bn,He.data);else if(Q.isCompressedArrayTexture)q.compressedTexSubImage3D(Jt,Bt,te,Me,Ke,He.width,He.height,Vt,ze,He.data);else q.texSubImage3D(Jt,Bt,te,Me,Ke,Yt,Ht,Vt,ze,bn,He);else if(O.isDataTexture)q.texSubImage2D(q.TEXTURE_2D,Bt,te,Me,Yt,Ht,ze,bn,He.data);else if(O.isCompressedTexture)q.compressedTexSubImage2D(q.TEXTURE_2D,Bt,te,Me,He.width,He.height,ze,He.data);else q.texSubImage2D(q.TEXTURE_2D,Bt,te,Me,Yt,Ht,ze,bn,He);if(st.pixelStorei(q.UNPACK_ROW_LENGTH,Rn),st.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Le),st.pixelStorei(q.UNPACK_SKIP_PIXELS,is),st.pixelStorei(q.UNPACK_SKIP_ROWS,vn),st.pixelStorei(q.UNPACK_SKIP_IMAGES,Br),Bt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0)q.generateMipmap(Jt);st.unbindTexture()},this.initRenderTarget=function(O){if(it.get(O).__webglFramebuffer===void 0)Tt.setupRenderTarget(O)},this.initTexture=function(O){if(O.isCubeTexture)Tt.setTextureCube(O,0);else if(O.isData3DTexture)Tt.setTexture3D(O,0);else if(O.isDataArrayTexture||O.isCompressedArrayTexture)Tt.setTexture2DArray(O,0);else Tt.setTexture2D(O,0);st.unbindTexture()},this.resetState=function(){N=0,I=0,M=null,st.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}var K={},Lt=(t,e,n)=>Math.max(e,Math.min(n,t)),Gt=(t,e,n)=>t+(e-t)*n,Nn=(t,e,n)=>{let i=Lt((n-t)/(e-t),0,1);return i*i*(3-2*i)},je=(t)=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function oe(t,e){let{NX:n,NZ:i,region:s}=K.map,a=K.H,r=Lt((t-s.x0)/(s.x1-s.x0)*(n-1),0,n-1.001),o=Lt((e-s.z0)/(s.z1-s.z0)*(i-1),0,i-1.001),l=r|0,u=o|0,h=r-l,f=o-u,c=u*n+l,g=a[c],m=a[c+1],_=a[c+n],d=a[c+n+1];return h+f<1?g+(m-g)*h+(_-g)*f:d+(_-d)*(1-h)+(m-d)*(1-f)}class Ce{constructor(t={}){this.p=[],this.n=[],this.c=[],this.i=[],this.x={},this.size=t;for(let e in t)this.x[e]=[];this.col=[1,1,1],this.cur={}}get count(){return this.p.length/3}v(t,e,n,i,s,a,r){this.p.push(t,e,n),this.n.push(i,s,a),this.c.push(this.col[0],this.col[1],this.col[2]);for(let o in this.size){let l=r&&r[o]||this.cur[o];for(let u=0;u<this.size[o];u++)this.x[o].push(l?l[u]:0)}return this.p.length/3-1}quad(t,e,n,i,s){let a=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],l=i[0]-t[0],u=i[1]-t[1],h=i[2]-t[2],f=r*h-o*u,c=o*l-a*h,g=a*u-r*l,m=Math.hypot(f,c,g)||1;f/=m,c/=m,g/=m;let _=this.count;return[t,e,n,i].forEach((d,p)=>this.v(d[0],d[1],d[2],f,c,g,s&&s[p])),this.i.push(_,_+1,_+2,_,_+2,_+3),this}tri(t,e,n,i){let s=e[0]-t[0],a=e[1]-t[1],r=e[2]-t[2],o=n[0]-t[0],l=n[1]-t[1],u=n[2]-t[2],h=a*u-r*l,f=r*o-s*u,c=s*l-a*o,g=Math.hypot(h,f,c)||1;h/=g,f/=g,c/=g;let m=this.count;return[t,e,n].forEach((_,d)=>this.v(_[0],_[1],_[2],h,f,c,i&&i[d])),this.i.push(m,m+1,m+2),this}box(t,e,n,i,s,a,r=0,o=!1){let l=Math.cos(r),u=Math.sin(r),h=(m,_,d)=>[t+m*l-_*u,e+d,n+m*u+_*l],f=i/2,c=a/2,g=[h(-f,-c,0),h(f,-c,0),h(f,c,0),h(-f,c,0),h(-f,-c,s),h(f,-c,s),h(f,c,s),h(-f,c,s)];if(this.quad(g[3],g[2],g[6],g[7]),this.quad(g[1],g[0],g[4],g[5]),this.quad(g[2],g[1],g[5],g[6]),this.quad(g[0],g[3],g[7],g[4]),this.quad(g[7],g[6],g[5],g[4]),o)this.quad(g[0],g[1],g[2],g[3]);return this}bar(t,e,n=0.05,i=n){let s=new tt(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=new tt(0,1,0);if(Math.abs(s.y)>0.95)a.set(1,0,0);let r=new tt().crossVectors(s,a).normalize(),o=new tt().crossVectors(r,s),l=(h,f,c,g)=>[h[0]+r.x*f*g+o.x*c*g,h[1]+r.y*f*g+o.y*c*g,h[2]+r.z*f*g+o.z*c*g],u=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h=0;h<4;h++){let[f,c]=u[h],[g,m]=u[(h+1)%4];this.quad(l(e,f,c,i),l(e,g,m,i),l(t,g,m,n),l(t,f,c,n))}return this}cyl(t,e,n,i,s,a=10,r=i,o=!0){let l=this.count;for(let u=0;u<=a;u++){let h=u/a*Math.PI*2,f=Math.cos(h),c=Math.sin(h);this.v(t+f*i,e,n+c*i,f,0,c),this.v(t+f*r,e+s,n+c*r,f,0,c)}for(let u=0;u<a;u++){let h=l+u*2;this.i.push(h,h+1,h+2,h+1,h+3,h+2)}if(o){let u=this.v(t,e+s,n,0,1,0),h=this.count;for(let f=0;f<=a;f++){let c=f/a*Math.PI*2;this.v(t+Math.cos(c)*r,e+s,n+Math.sin(c)*r,0,1,0)}for(let f=0;f<a;f++)this.i.push(u,h+f+1,h+f)}return this}geo(){let t=new _e;t.setAttribute("position",new Qt(this.p,3)),t.setAttribute("normal",new Qt(this.n,3)),t.setAttribute("color",new Qt(this.c,3));for(let e in this.size)t.setAttribute(e,new Qt(this.x[e],this.size[e]));return t.setIndex(this.count>65535?new ma(this.i,1):new pa(this.i,1)),t.computeBoundingSphere(),t}}var Rs=(t,e,n)=>{let i=(s)=>s<=0.04045?s/12.92:((s+0.055)/1.055)**2.4;return[i(t/255),i(e/255),i(n/255)]},ci=(t)=>Rs(t>>16&255,t>>8&255,t&255),Cs=(t,e,n)=>{let i=!1;for(let s=0,a=n.length-1;s<n.length;a=s++)if(n[s][1]>e!==n[a][1]>e&&t<(n[a][0]-n[s][0])*(e-n[s][1])/(n[a][1]-n[s][1])+n[s][0])i=!i;return i},le={uTime:{value:0},uNight:{value:0},uPhoto:{value:0},tLight:{value:null},uLR:{value:new Re(0,0,1,1)},uCam:{value:new tt}};function gn(t,e,n,i={}){let s=document.createElement("canvas");s.width=t,s.height=e,n(s.getContext("2d"),t,e);let a=new $i(s);return a.colorSpace=Wn,a.anisotropy=8,Object.assign(a,i),a}var h1=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}`,tn={uSun:{value:new tt(0,1,0)},uZen:{value:new $t},uHor:{value:new $t},uGlow:{value:new $t},uSunC:{value:new $t},uCloud:{value:0.5},uStar:{value:0},uTime:le.uTime,uDisk:{value:1},uGray:{value:0}},Jd=new On({side:Mn,depthWrite:!1,depthTest:!1,uniforms:tn,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:h1+`
varying vec3 vD;uniform vec3 uSun,uZen,uHor,uGlow,uSunC;uniform float uCloud,uTime,uStar,uDisk,uGray;
void main(){vec3 d=normalize(vD);float y=max(d.y,0.);float mu=dot(d,uSun);
 vec3 c=mix(uHor,uZen,1.-exp(-y*3.6));c+=uGlow*(pow(max(mu,0.),6.)*.35+pow(max(mu,0.),48.)*.7)*exp(-y*1.6);
 if(d.y>.015){vec2 q=d.xz/(d.y+.12);vec2 w=vec2(uTime*.0025,uTime*.0012);float n=fbm(q*1.15+w+fbm(q*.6)*.9);float m=smoothstep(1.-uCloud*.62,1.12-uCloud*.36,n+.12);
  float n2=fbm(q*1.15+w+uSun.xz*.16+fbm(q*.6)*.9);float lit=clamp(.55+(n-n2)*2.6,0.,1.);vec3 cc=mix(uHor*.72+uZen*.18,uSunC*.92+uHor*.25,lit);cc+=uGlow*pow(max(mu,0.),10.)*.5;
  float ci=smoothstep(.5,.95,fbm(vec2(q.x*.5,q.y*2.1)+w*.5))*.28;c=mix(c,uSunC*.55+uHor*.5,ci*smoothstep(.02,.3,d.y));c=mix(c,cc,m*smoothstep(.015,.16,d.y)*.93);}
 if(uStar>0.&&d.y>0.){vec2 s=vec2(atan(d.z,d.x)*90.,d.y*140.);float r=h21(floor(s));float g=length(fract(s)-.5);c+=uStar*step(.985,r)*smoothstep(.22,.0,g)*(.4+.6*h21(floor(s)+7.))*smoothstep(0.,.3,d.y);}
 c+=uSunC*uDisk*smoothstep(.99985,.99995,mu)*18.;
 if(uGray>0.){float l=dot(c,vec3(.25,.65,.10));c=mix(c,l*vec3(1.03,1.,.97),uGray);}
 gl_FragColor=vec4(c,1.);}`}),wa=new ne(new pr(1,48,32),Jd);wa.frustumCulled=!1;wa.renderOrder=-10;var en=new gr(16777215,3);en.castShadow=!0;en.shadow.mapSize.set(4096,4096);en.shadow.bias=-0.0004;en.shadow.radius=2.2;var xn=new gr(16777215,0);xn.castShadow=!0;xn.shadow.mapSize.set(4096,4096);xn.shadow.bias=-0.0006;xn.shadow.normalBias=1.1;xn.shadow.radius=1.3;xn.shadow.autoUpdate=!1;{let e=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;if(!e.test(ce.lights_fragment_begin))console.error("light chunk changed");ce.lights_fragment_begin=ce.lights_fragment_begin.replace(e,`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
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
#endif`);let n="spotLight = spotLights[ i ];",i=ce.lights_fragment_begin.indexOf(n),s=ce.lights_fragment_begin.indexOf("RE_Direct( directLight",i);if(i<0||s<0)console.error("light chunk changed");else ce.lights_fragment_begin=ce.lights_fragment_begin.slice(0,s)+"if ( directLight.visible ) "+ce.lights_fragment_begin.slice(s)}var tc=new Bo(16777215,8947848,0),jd,Kd,Yd="",wh=new _s,Eh=new ne(wa.geometry,Jd);Eh.scale.setScalar(50);Eh.frustumCulled=!1;wh.add(Eh);var Th=new ne(new Ss(60,24).rotateX(-Math.PI/2),new ri({color:7829367}));Th.position.y=-1.2;wh.add(Th);var ke={hour:9.6,cloud:0.42,fogC:new $t,sunDir:new tt,day:1},We=(t,e,n)=>new $t(t,e,n),$o=[[-14,We(0.007,0.012,0.03),We(0.04,0.042,0.058),We(0,0,0),We(0.02,0.03,0.06)],[-6,We(0.018,0.032,0.085),We(0.11,0.085,0.1),We(0.18,0.06,0.03),We(0.1,0.08,0.1)],[0,We(0.075,0.14,0.32),We(0.58,0.34,0.22),We(0.95,0.32,0.08),We(1,0.42,0.18)],[7,We(0.11,0.23,0.53),We(0.68,0.56,0.45),We(0.75,0.38,0.14),We(1.2,0.82,0.5)],[22,We(0.1,0.245,0.62),We(0.6,0.7,0.8),We(0.38,0.28,0.16),We(1.25,1.12,0.94)],[60,We(0.085,0.23,0.62),We(0.56,0.69,0.84),We(0.28,0.24,0.18),We(1.25,1.2,1.1)]];function Ah(t,e,n,i=ke.cloud){ke.hour=n,ke.cloud=i;let s=35.9*Math.PI/180,a=-4*Math.PI/180,r=(n-11.68)*15*Math.PI/180,o=Math.sin(s)*Math.sin(a)+Math.cos(s)*Math.cos(a)*Math.cos(r),l=-Math.cos(a)*Math.sin(r),u=Math.cos(s)*Math.sin(a)-Math.sin(s)*Math.cos(a)*Math.cos(r),h=Math.asin(o)*180/Math.PI;ke.sunDir.set(l,o,-u).normalize(),ke.el=h;let f=0;while(f<$o.length-2&&h>$o[f+1][0])f++;let c=$o[f],g=$o[f+1],m=Lt((h-c[0])/(g[0]-c[0]),0,1),_=(S)=>c[S].clone().lerp(g[S],m);tn.uSun.value.copy(ke.sunDir),tn.uZen.value.copy(_(1)),tn.uHor.value.copy(_(2)),tn.uGlow.value.copy(_(3)),tn.uSunC.value.copy(_(4)),tn.uCloud.value=i;let d=i>0.7?(i-0.7)/0.3:0;if(d){let S=We(0.46,0.5,0.55).multiplyScalar(Nn(-8,20,h));tn.uZen.value.lerp(S,d*0.8),tn.uHor.value.lerp(S.clone().multiplyScalar(1.25),d*0.7)}tn.uStar.value=Nn(-5,-11,h)*0.8;let p=Nn(4,-5,h);le.uNight.value=p,ke.day=1-p;let x=Nn(-1.5,9,h);if(en.color.setRGB(1,Gt(0.55,0.955,Nn(0,24,h)),Gt(0.26,0.87,Nn(0,28,h))),en.intensity=5*x*(1-d*0.72),h<-3)ke.sunDir.set(-0.35,0.8,0.45).normalize(),en.color.setRGB(0.55,0.68,1),en.intensity=0.34*p;tc.color.copy(tn.uZen.value).lerp(tn.uHor.value,0.5),tc.groundColor.setRGB(0.2,0.19,0.17),tc.intensity=0.16+p*0.5;{let S=xn.shadow.camera;S.left=S.bottom=-2050,S.right=S.top=2050,S.near=10,S.far=5200,S.updateProjectionMatrix(),xn.target.position.set(90,0,55),xn.position.copy(xn.target.position).addScaledVector(ke.sunDir,2600),xn.updateMatrixWorld(),xn.target.updateMatrixWorld(),xn.shadow.needsUpdate=!0}ke.fogC.copy(tn.uHor.value).lerp(tn.uZen.value,0.06);let v=n.toFixed(2)+i.toFixed(2);if(v!==Yd){Yd=v,Th.material.color.setRGB(0.3,0.3,0.28).multiplyScalar(0.1+x*0.9),tn.uDisk.value=0,tn.uGray.value=0.52*(1-p),jd||=new ya(t);let S=jd.fromScene(wh,0,0.1,100);tn.uDisk.value=1,tn.uGray.value=0,e.environment=S.texture,Kd?.dispose(),Kd=S,e.environmentIntensity=1.02}}function Zd(t){t.add(wa,en,en.target,xn,xn.target,tc)}var Mh=new tt,Qo=new tt,Sh=new tt;function $d(t,e){let n=en.shadow.camera;if(e=Math.pow(1.18,Math.round(Math.log(e)/Math.log(1.18))),n.right!==e)n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=10,n.far=2600,n.updateProjectionMatrix(),en.shadow.normalBias=e*0.0011;let i=e*2/en.shadow.mapSize.x;Qo.crossVectors(en.up,ke.sunDir).normalize(),Sh.crossVectors(ke.sunDir,Qo);let s=Math.round(t.dot(Qo)/i)*i,a=Math.round(t.dot(Sh)/i)*i,r=t.dot(ke.sunDir);Mh.copy(Qo).multiplyScalar(s).addScaledVector(Sh,a).addScaledVector(ke.sunDir,r),en.target.position.copy(Mh),en.position.copy(Mh).addScaledVector(ke.sunDir,1300),en.target.updateMatrixWorld(),en.updateMatrixWorld()}var u1="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Rh=new ne(new oi(2,2));Rh.frustumCulled=!1;var Qd=new _s;Qd.add(Rh);var f1=new ba(-1,1,1,-1,0,1),yr=(t,e)=>new On({vertexShader:u1,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});class Ch{constructor(t){this.r=t,this.samples=4,this.ao=!0;let e=(n={})=>new Ln(4,4,{type:Sn,...n});this.main=e({samples:this.samples}),this.main.depthTexture=new vi(4,4,bi),this.aoA=new Ln(4,4,{format:Ye}),this.aoB=this.aoA.clone(),this.bl=[0,1,2,3,4].map(()=>e()),this.bu=[0,1,2,3].map(()=>e()),this.mAO=yr(`varying vec2 v;uniform sampler2D tD;uniform vec2 uPx;uniform vec4 uP;uniform mat4 uIP;
float lz(vec2 p){float d=texture2D(tD,p).r;float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 vp(vec2 p){p=(floor(p/uPx)+.5)*uPx;float z=lz(p);return vec3((p*2.-1.)*uP.zw*z,-z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float d=texture2D(tD,v).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec2 c=v+uPx*.25;vec3 P=vp(c);
 vec3 r=vp(c+vec2(uPx.x,0.))-P,l=P-vp(c-vec2(uPx.x,0.)),u=vp(c+vec2(0.,uPx.y))-P,b=P-vp(c-vec2(0.,uPx.y));
 vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
 float R=clamp(.5+(-P.z)*.022,.5,16.);float sr=R/(-P.z)/uP.w*.5;sr=clamp(sr,uPx.y*3.,.22);float ph=ign(gl_FragCoord.xy)*6.2831,s=0.;const int K=14;
 for(int i=0;i<K;i++){float t=(float(i)+.5)/float(K);float a=ph+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*sr*sqrt(t);o.x*=uP.w/uP.z;vec3 q=vp(c+o)-P;float L=length(q);s+=max(0.,dot(q,N)/(L+1e-4)-.09)*smoothstep(R*1.6,R*.35,L);}
 gl_FragColor=vec4(vec3(clamp(1.-s/float(K)*1.9,0.,1.)),1.);}`,{tD:{value:null},uPx:{value:new Kt},uP:{value:new Re},uIP:{value:new ye}}),this.mBlur=yr(`varying vec2 v;uniform sampler2D tA,tD;uniform vec2 uPx;uniform vec4 uP;float lz(vec2 p){float z=texture2D(tD,p).r*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
void main(){float z=lz(v),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 o=(vec2(i,j)+.5)*uPx;float q=lz(v+o);float k=exp(-abs(q-z)/(z*.012+.05));s+=texture2D(tA,v+o).r*k;w+=k;}gl_FragColor=vec4(vec3(s/max(w,1e-3)),1.);}`,{tA:{value:null},tD:{value:null},uPx:{value:new Kt},uP:{value:new Re}}),this.mDown=yr(`varying vec2 v;uniform sampler2D tA;uniform vec2 uPx;uniform float uT;vec3 f(vec2 o){vec3 c=min(texture2D(tA,v+o*uPx).rgb,vec3(30.));if(uT>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uT,uT*2.2,l);}return c;}
void main(){gl_FragColor=vec4((f(vec2(-1,-1))+f(vec2(1,-1))+f(vec2(-1,1))+f(vec2(1,1))+f(vec2(0.))*2.)/6.,1.);}`,{tA:{value:null},uPx:{value:new Kt},uT:{value:0}}),this.mUp=yr("varying vec2 v;uniform sampler2D tA,tB;uniform vec2 uPx;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tA,v+vec2(i,j)*uPx).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(c/16.+texture2D(tB,v).rgb,1.);}",{tA:{value:null},tB:{value:null},uPx:{value:new Kt}}),this.mFin=yr(`varying vec2 v;uniform sampler2D tC,tD,tA,tB;uniform vec4 uP;uniform vec3 uFog,uCamP,uSun,uGlow;uniform mat4 uIV;uniform float uExp,uBloom,uHaze,uAO,uT;
float lz(float d){float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(tC,v).rgb;float d=texture2D(tD,v).r;
 if(d<.99999){float z=lz(d);vec3 q=vec3((v*2.-1.)*uP.zw*z,-z);float L=length(q);c*=mix(1.,texture2D(tA,v).r,uAO*smoothstep(4500.,1500.,L));vec3 D=mat3(uIV)*(q/L);
  float H=140.,y0=uCamP.y,y1=uCamP.y+D.y*L;float dy=(y1-y0)/H;float k=abs(dy)>.001?(exp(-max(y0,0.)/H)-exp(-max(y1,0.)/H))/dy:exp(-max(y0,0.)/H);float f=1.-exp(-L*uHaze*(k*.9+.16));vec3 fc=uFog+uGlow*pow(max(dot(D,uSun),0.),8.)*.35;c=mix(c,fc,clamp(f,0.,1.));}
 c+=texture2D(tB,v).rgb*uBloom;c=aces(c*uExp);c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.16);vec2 w=v-.5;c*=1.-dot(w,w)*.30;
 c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*913.+uT)-.5)/255.;gl_FragColor=vec4(c,1.);}`,{tC:{value:null},tD:{value:null},tA:{value:null},tB:{value:null},uP:{value:new Re},uFog:{value:new $t},uGlow:tn.uGlow,uSun:tn.uSun,uCamP:{value:new tt},uIV:{value:new ye},uExp:{value:1},uBloom:{value:0.05},uHaze:{value:0.0002},uAO:{value:0.72},uT:{value:0}}),this.white=new mn(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e);let n=t>>1,i=e>>1;this.aoA.setSize(n,i),this.aoB.setSize(n,i),this.bl.forEach((s,a)=>s.setSize(Math.max(2,t>>a+1),Math.max(2,e>>a+1))),this.bu.forEach((s,a)=>s.setSize(Math.max(2,t>>a+1),Math.max(2,e>>a+1)))}pass(t,e){Rh.material=t,this.r.setRenderTarget(e),this.r.render(Qd,f1)}render(t,e){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(t,e);let i=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let s=Math.tan(e.fov*Math.PI/360),a=[e.near,e.far,s*e.aspect,s],r=this.main.depthTexture;if(this.ao){let u=this.mAO.uniforms;u.tD.value=r,u.uPx.value.set(1/this.w,1/this.h),u.uP.value.set(...a),this.pass(this.mAO,this.aoA);let h=this.mBlur.uniforms;h.tA.value=this.aoA.texture,h.tD.value=r,h.uPx.value.set(2/this.w,2/this.h),h.uP.value.set(...a),this.pass(this.mBlur,this.aoB)}let o=this.main;this.bl.forEach((u,h)=>{let f=this.mDown.uniforms;f.tA.value=o.texture,f.uPx.value.set(1/o.width,1/o.height),f.uT.value=h?0:Gt(1.6,0.55,le.uNight.value),this.pass(this.mDown,u),o=u});for(let u=3;u>=0;u--){let h=this.mUp.uniforms;h.tA.value=o.texture,h.tB.value=this.bl[u].texture,h.uPx.value.set(1/o.width,1/o.height),this.pass(this.mUp,this.bu[u]),o=this.bu[u]}let l=this.mFin.uniforms;l.tC.value=this.main.texture,l.tD.value=r,l.tA.value=this.ao?this.aoB.texture:this.white,l.tB.value=o.texture,l.uP.value.set(...a),l.uFog.value.copy(ke.fogC),l.uCamP.value.copy(e.position),l.uIV.value.copy(e.matrixWorld),l.uExp.value=Gt(1.04,2.1,le.uNight.value)*(1+0.34*Nn(16,2,ke.el)*(1-le.uNight.value)),l.uBloom.value=Gt(0.035,0.12,le.uNight.value),l.uHaze.value=0.00021+Math.max(0,ke.cloud-0.6)*0.0011,l.uT.value=le.uTime.value%10,this.pass(this.mFin,null),n.shadowMap.autoUpdate=i}}var Ea=`
float h21(vec2 p){p=mod(p,509.);p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;function tp(t,e){let{region:n,NX:i,NZ:s}=K.map,a=K.H,r=n.x1-n.x0,o=n.z1-n.z0,l=new Oe;t.add(l);let u=K.trench,h=Array.from({length:13},(C,P)=>new Kt(...(u?u.pts[Math.min(P,u.cut)]:[1e6,1e6]).slice(0,2))),f=e.g.map((C,P)=>{let L=new be({map:C,roughness:0.95,metalness:0});return L.customProgramCacheKey=()=>"ground"+P,L.onBeforeCompile=(N)=>{Object.assign(N.uniforms,{tPaint:{value:e.paint},tMask:{value:e.mask},uR:{value:new Re(n.x0,n.z0,r,o)},uT:{value:h},tD:{value:e.gd},tDn:{value:e.gn}},le),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tPaint,tMask;uniform vec4 uR;uniform float uTime,uPhoto,uNight;uniform highp sampler2DArray tD,tDn;float gWater,gRough,gRoad;vec2 gN;uniform vec2 uT[13];uniform sampler2D tLight;
`+Ea).replace("#include <map_fragment>",`
${P===3&&u?`if(vW.x>380.&&vW.x<520.&&vW.z>630.&&vW.z<835.&&uPhoto<.5){for(int i=${u.from};i<12;i++){vec2 a=uT[i],e=uT[i+1]-a,w=vW.xz-a;float t=dot(w,e)/dot(e,e);if(t>=0.&&t<=1.&&abs(w.x*e.y-w.y*e.x)/length(e)<${(u.half+0.3).toFixed(2)})discard;}}`:""}
${P===0?"if(length((vW.xz-vec2(-620.5,-566.))/vec2(117.,114.))<1.&&uPhoto<.5)discard;":""}
vec2 q=vW.xz,guv=(q-uR.xy)/uR.zw;float dist=length(vViewPosition);vec3 b=texture2D(map,vMapUv).rgb;vec4 ms=texture2D(tMask,guv);
float sd=(ms.r*255.-128.)/127.*8.;gWater=smoothstep(.45,.6,ms.b)*(1.-uPhoto);b*=vec3(1.10,1.02,.86);float veg=ms.g;gRoad=smoothstep(-.25,.25,sd);
float nr=smoothstep(260.,40.,dist)*(1.-uPhoto),n2=smoothstep(45.,6.,dist)*(1.-uPhoto);
float a1=vn(q*1.7),a2=vn(q*9.),a3=vn(q*41.),a4=vn(q*.23);float lum=dot(b,vec3(.3,.59,.11));
{float l=dot(b,vec3(.3,.59,.11));float sat=(max(b.r,max(b.g,b.b))-min(b.r,min(b.g,b.b)))/max(l,.01);b=mix(b,l*vec3(1.02,1.,.965),gRoad*(1.-clamp(veg*1.6,0.,1.))*.8*smoothstep(1.,.35,sat));}
// 近くでは、写真に焼き込まれた影や車の色むらをならす
if(nr>0.){vec3 bl=texture2D(map,vMapUv,3.6).rgb;float l0=dot(b,vec3(.3,.59,.11)),l1=dot(bl,vec3(.3,.59,.11));float hard=(1.-smoothstep(.12,.40,veg))*(1.-gWater);float tone=clamp(mix(l0,l1,.65),.105,.42);tone=mix(.215,tone,mix(.42,.7,smoothstep(.12,.45,veg)));vec3 chroma=bl/max(l1,.02);chroma=mix(vec3(1.03,1.,.94),clamp(chroma,vec3(.8),vec3(1.25)),.22);b=mix(b,tone*chroma,hard*nr*(1.-gRoad*.35)*.88);
float gl=dot(b,vec3(.3,.59,.11));vec3 gc=clamp(mix(gl,l1,.4),.045,.22)*mix(vec3(.98,1.12,.42),vec3(1.22,1.05,.62),smoothstep(.02,.16,bl.r-bl.g*.86));b=mix(b,gc,smoothstep(.15,.45,veg)*(1.-gWater)*nr*.62);}
// 草地と土
float gr=clamp(veg*1.5,0.,1.)*(1.-gWater);vec3 gb=b*(.70+.36*a1+.42*a2*a3+.12*a4);gb=mix(gb,gb*vec3(1.08,1.05,.78),a4*.5);b=mix(b,gb,gr*nr);
// 敷地の質感：写真の色から 草・土・砂利・舗装 を見分けて重ねる
float pv=(1.-gr)*(1.-gWater);vec2 dN=vec2(0.);float dR=.93;if(nr>0.){vec3 bl=texture2D(map,vMapUv,2.8).rgb;float ll=max(dot(bl,vec3(.3,.59,.11)),.02),wm=(bl.r-bl.b)/ll;float br=smoothstep(.30,.62,wm+(a4-.5)*.12)*(1.-gRoad),wt=smoothstep(.20,.30,ll+(a4-.5)*.06)*(1.-br)*(1.-gRoad),gv=gr,so=(1.-gr)*br*smoothstep(.16,.09,ll),gl=(1.-gr)*br*(1.-smoothstep(.16,.09,ll)),co=(1.-gr)*wt,as=max(0.,1.-gv-so-gl-co);
vec2 gx=dFdx(q),gy=dFdy(q);vec3 dt=vec3(0.),dn=vec3(0.);
#define LY(w,l,s) if(w>.02){dt+=w*textureGrad(tD,vec3(q/s,l),gx/s,gy/s).rgb;dn+=w*textureGrad(tDn,vec3(q/s,l),gx/s,gy/s).rgb;}
LY(gv,4.,2.2)LY(so,6.,1.8)LY(gl,5.,2.8)LY(co,1.,2.6)LY(as,0.,4.)
b*=mix(vec3(1.),dt/.181,nr*(gv>.5?.75:.9));dN=(dn.xy*2.-1.)*nr*(gv>.5?.9:.6);dR=mix(.93,dn.b,.7);b*=mix(1.,.90+.12*vn(q*.45)+.06*a1,nr);}
// 白線：近くは線の形状（buildMarks）、遠くは同じ線を焼いた絵
float P=texture2D(tPaint,guv).r;b=mix(b,vec3(.70,.70,.68),clamp(P*1.25,0.,1.)*mix(.85,smoothstep(170.,420.,dist),1.-uPhoto)*(1.-gWater));
// 川と池
if(gWater>.001){vec3 wc=mix(vec3(.035,.055,.045),b*.55,.35);b=mix(b,wc,gWater);}
diffuseColor.rgb*=b;gRough=mix(dR,.07,gWater);gN=vec2(0.);
if(gWater>.001){float e=.35;vec2 w=q*.55+vec2(uTime*.10,uTime*.07),w2=q*1.9-vec2(uTime*.16,-uTime*.12);float f0=vn(w)+.35*vn(w2);gN=vec2(vn(w+vec2(e,0.))+.35*vn(w2+vec2(e,0.))-f0,vn(w+vec2(0.,e))+.35*vn(w2+vec2(0.,e))-f0)*.20*gWater*smoothstep(900.,60.,dist);}
else gN=vec2(-dN.x,dN.y);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=(diffuseColor.rgb+.02)*texture2D(tLight,(vW.xz-uR.xy)/uR.zw).rgb*uNight*1.9;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(-gN.x,0.,-gN.y,0.)).xyz);")},L}),c=10,g=(i-1)/c,m=(s-1)/c,_=r/(i-1),d=o/(s-1),p=(C,P)=>{let L=a[P*i+Math.max(0,C-1)],N=a[P*i+Math.min(i-1,C+1)],I=a[Math.max(0,P-1)*i+C],M=a[Math.min(s-1,P+1)*i+C],E=(L-N)/(2*_),A=(I-M)/(2*d),D=Math.hypot(E,1,A);return[E/D,1/D,A/D]};for(let C=0;C<c;C++)for(let P=0;P<c;P++){let L=P*g,N=C*m,I=[],M=[],E=[],A=[],D=P<c/2?0:1,F=C<c/2?0:1,G=g+1;for(let j=0;j<=m;j++)for(let J=0;J<=g;J++){let et=L+J,gt=N+j;I.push(n.x0+et*_,a[gt*i+et],n.z0+gt*d),M.push(...p(et,gt)),E.push(et/(i-1)*2-D,gt/(s-1)*2-F)}for(let j=0;j<m;j++)for(let J=0;J<g;J++){let et=j*G+J;A.push(et,et+G,et+1,et+1,et+G,et+G+1)}let B=new _e;B.setAttribute("position",new Qt(I,3)),B.setAttribute("normal",new Qt(M,3)),B.setAttribute("uv",new Qt(E,2)),B.setIndex(A);let X=new ne(B,f[F*2+D]);X.receiveShadow=!0,X.matrixAutoUpdate=!1,l.add(X)}let x=K.far,v=x.N,S=[],w=[],R=[],b=K.farH;for(let C=0;C<v;C++)for(let P=0;P<v;P++){let L=x.x0+(x.x1-x.x0)*P/(v-1),N=x.z0+(x.z1-x.z0)*C/(v-1),I=L>n.x0-160&&L<n.x1+160&&N>n.z0-160&&N<n.z1+160;S.push(L,I?oe(L,N)-(L>n.x0&&L<n.x1&&N>n.z0&&N<n.z1?9:0.6):b[C*v+P]/100,N),w.push(P/(v-1),C/(v-1))}for(let C=0;C<v-1;C++)for(let P=0;P<v-1;P++){let L=C*v+P;R.push(L,L+v,L+1,L+1,L+v,L+v+1)}let T=new _e;T.setAttribute("position",new Qt(S,3)),T.setAttribute("uv",new Qt(w,2)),T.setIndex(R),T.computeVertexNormals();let U=new be({map:e.far,roughness:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4});U.onBeforeCompile=(C)=>{Object.assign(C.uniforms,le),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uNight;`+Ea).replace("#include <emissivemap_fragment>","if(uNight>0.){float ds=length(vViewPosition),k=max(1.,ds/1500.);vec2 a=vW.xz/22.,c=floor(a),f=fract(a)-.5-(vec2(h21(c+3.),h21(c+8.))-.5)*.6;float town=smoothstep(.10,.30,dot(diffuseColor.rgb,vec3(.33)))*(.3+vn(vW.xz/260.));float on=step(1.-.42*town,h21(c));float px=length(fwidth(a));totalEmissiveRadiance+=mix(vec3(1.,.70,.40),vec3(.85,.92,1.),step(.7,h21(c+5.)))*on*smoothstep(.10+px,.02,length(f))*uNight*3.2*min(1.,.09/max(px,.01));}").replace("#include <map_fragment>",`if(vW.x>${(n.x0+1).toFixed(1)}&&vW.x<${(n.x1-1).toFixed(1)}&&vW.z>${(n.z0+1).toFixed(1)}&&vW.z<${(n.z1-1).toFixed(1)})discard;
#include <map_fragment>`)};let z=new ne(T,U);l.add(z);let y=new ne(new dr(6500,42000,48).rotateX(-Math.PI/2),new be({color:6056536,roughness:1}));return y.position.y=-11,l.add(y),l}function ep(t){let e=K.marks,n=e.length/5,s=new Map,a=[0.66,0.66,0.64],r=[0.36,0.355,0.34],o=(h,f)=>{let c=Math.floor(h/300)+","+Math.floor(f/300),g=s.get(c);if(!g)s.set(c,g={x:(Math.floor(h/300)+0.5)*300,z:(Math.floor(f/300)+0.5)*300,p:[],n:[],c:[],i:[]});return g};for(let h=0;h<n;h++){let f=e[h*5]/20,c=e[h*5+1]/20,g=e[h*5+2]/20,m=e[h*5+3]/20,_=e[h*5+4]/100,d=Math.hypot(g-f,m-c);if(d<0.3)continue;let p=(g-f)/d,x=(m-c)/d,v=o((f+g)/2,(c+m)/2),S=Math.max(1,Math.ceil(d/3)),w=Math.abs(_)/2,R=_<0,b=R?0.15:0.022,T=(C,P,L,N,I,M,E)=>(v.p.push(C,P,L),v.n.push(N,I,M),v.c.push(...E),v.p.length/3-1),U=(C,P,L,N)=>v.i.push(C,P,L,C,L,N),z=R?r:a,y=null;for(let C=0;C<=S;C++){let P=d*C/S,L=f+p*P,N=c+x*P,I=L-x*w,M=N+p*w,E=L+x*w,A=N-p*w,D=oe(I,M),F=oe(E,A),G=[T(I,D+b,M,0,1,0,z),T(E,F+b,A,0,1,0,z)];if(R)G.push(T(I,D-0.05,M,-x,0,p,z),T(I,D+b,M,-x,0,p,z),T(E,F-0.05,A,x,0,-p,z),T(E,F+b,A,x,0,-p,z));if(y){if(U(y[0],G[0],G[1],y[1]),R)U(y[2],G[2],G[3],y[3]),U(G[4],y[4],y[5],G[5])}y=G}}let l=new be({vertexColors:!0,roughness:0.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),u=[];l.onBeforeCompile=(h)=>{Object.assign(h.uniforms,le),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;`+Ea).replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;").replace("#include <color_fragment>",`#include <color_fragment>
float wr=vn(vW.xz*3.1)*.6+vn(vW.xz*17.)*.4;diffuseColor.rgb*=.72+.42*wr;`)};for(let h of s.values()){let f=new _e;f.setAttribute("position",new Qt(h.p,3)),f.setAttribute("normal",new Qt(h.n,3)),f.setAttribute("color",new Qt(h.c,3)),f.setIndex(h.i),f.computeBoundingSphere();let c=new ne(f,l);c.receiveShadow=!0,c.matrixAutoUpdate=!1,t.add(c),u.push([c,h.x,h.z])}return(h)=>{for(let[f,c,g]of u)f.visible=le.uPhoto.value<0.5&&Math.hypot(h.position.x-c,h.position.y,h.position.z-g)<640}}function np(t){let e=K.map.region,n=e.x1-e.x0,i=e.z1-e.z0,s=t?1024:2048,a=document.createElement("canvas");a.width=a.height=s;let r=a.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,s,s),r.globalCompositeOperation="lighter";let o=(m)=>(m-e.x0)/n*s,l=(m)=>(m-e.z0)/i*s,u=(m,_,d,[p,x,v],S)=>{let w=o(m),R=l(_),b=d/n*s,T=r.createRadialGradient(w,R,0,w,R,b);for(let[U,z]of[[0,1],[0.12,0.86],[0.3,0.46],[0.55,0.16],[0.8,0.04],[1,0]])T.addColorStop(U,`rgba(${p},${x},${v},${(z*S).toFixed(3)})`);r.fillStyle=T,r.fillRect(w-b,R-b,b*2,b*2)},h=[255,205,140],f=[225,236,255];for(let m of K.lamps)u(m[0],m[2],m[4]>0.8?30:15,m[4]>0.8?h:f,m[4]>0.8?0.62:0.34);for(let m of K.map.poi)if(/convenience|supermarket|restaurant|fast_food|cafe|fuel|car|clothes|mall|bank|pharmacy|chemist|doityourself|electronics/.test(m[3]||""))u(m[1],m[2],/convenience|fuel|supermarket/.test(m[3])?26:17,f,/convenience|fuel|supermarket/.test(m[3])?0.55:0.26);for(let[m,_,d,p]of[[258,455,46,0.5],[360,372,44,0.5],[300,470,40,0.5],[318,520,34,0.4],[-620,-440,60,0.4],[-500,-566,60,0.4],[-740,-566,60,0.4],[-620,-700,60,0.4]])u(m,_,d,f,p);((m,_,d,p,x,v,S)=>{for(let w=m;w<=d;w+=x)for(let R=_;R<=p;R+=x)if(!K.hit(w,R))u(w,R,v,f,S)})(470,640,760,860,44,34,0.28);for(let m of K.map.roads)if(/^motorway/.test(m.t)&&!m.b){let _=0;for(let d=1;d<m.p.length;d++){let p=m.p[d-1],x=m.p[d],v=Math.hypot(x[0]-p[0],x[1]-p[1]);if(_+=v,_>38)_=0,u(x[0],x[1],30,h,0.34)}}if(K.tollB){let m=K.tollB;for(let _ of m.r)u(_[0],_[1],46,f,0.4);for(let _=0;_<m.r.length;_++){let d=m.r[_],p=m.r[(_+1)%m.r.length],x=Math.hypot(p[0]-d[0],p[1]-d[1]),v=Math.floor(x/16);for(let S=1;S<v;S++)u(Gt(d[0],p[0],S/v),Gt(d[1],p[1],S/v),30,f,0.5)}}let g=new $i(a);return g.flipY=!1,g.colorSpace=In,g.anisotropy=4,le.tLight.value=g,le.uLR.value.set(e.x0,e.z0,n,i),a}var Tn=function(){var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(e):o(t),a,r=WebAssembly.instantiate(s,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function o(p){var x=new Uint8Array(p.length);for(var v=0;v<p.length;++v){var S=p.charCodeAt(v);x[v]=S>96?S-97:S>64?S-39:S+4}var w=0;for(var v=0;v<p.length;++v)x[w++]=x[v]<60?i[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,w)}function l(p,x,v,S,w,R,b){var T=p.exports.sbrk,U=S+3&-4,z=T(U*w),y=T(R.length),C=new Uint8Array(p.exports.memory.buffer);C.set(R,y);var P=x(z,S,w,y,R.length);if(P==0&&b)b(z,U,w);if(v.set(C.subarray(z,z+S*w)),T(z-T(0)),P!=0)throw Error("Malformed buffer data: "+P)}var u={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],c=0;function g(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var S=v.data;x.pending-=S.count,x.requests[S.id][S.action](S.value),delete x.requests[S.id]},x}function m(p){var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+d.name+";"+l.toString()+d.toString(),v=new Blob([x],{type:"text/javascript"}),S=URL.createObjectURL(v);for(var w=f.length;w<p;++w)f[w]=g(S);for(var w=p;w<f.length;++w)f[w].object.postMessage({});f.length=p,URL.revokeObjectURL(S)}function _(p,x,v,S,w){var R=f[0];for(var b=1;b<f.length;++b)if(f[b].pending<R.pending)R=f[b];return new Promise(function(T,U){var z=new Uint8Array(v),y=++c;R.pending+=p,R.requests[y]={resolve:T,reject:U},R.object.postMessage({id:y,count:p,size:x,source:z,mode:S,filter:w},[z.buffer])})}function d(p){var x=p.data;self.ready.then(function(v){if(!x.id)return self.close();try{var S=new Uint8Array(x.count*x.size);l(v,v.exports[x.mode],S,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:S},[S.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:r,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,v,S,w){l(a,a.exports.meshopt_decodeVertexBuffer,p,x,v,S,a.exports[u[w]])},decodeIndexBuffer:function(p,x,v,S){l(a,a.exports.meshopt_decodeIndexBuffer,p,x,v,S)},decodeIndexSequence:function(p,x,v,S){l(a,a.exports.meshopt_decodeIndexSequence,p,x,v,S)},decodeGltfBuffer:function(p,x,v,S,w,R){l(a,a.exports[h[w]],p,x,v,S,a.exports[u[R]])},decodeGltfBufferAsync:function(p,x,v,S,w){if(f.length>0)return _(p,x,v,h[S],u[w]);return r.then(function(){var R=new Uint8Array(p*x);return l(a,a.exports[h[S]],R,p,x,v,a.exports[u[w]]),R})}}}();function ec(t){let n=gn(512,512,(i,s)=>{let a=je(t);i.clearRect(0,0,s,s);for(let r=0;r<3400;r++){let o=a()*6.283,l=Math.sqrt(a()),u=l*(196+34*Math.sin(o*5+t)),h=256+Math.cos(o)*u,f=256+Math.sin(o)*u,c=6+a()*7.5,g=Lt(112+a()*120+(256-f)*0.12,60,255)|0;i.save(),i.translate(h,f),i.rotate(a()*6.283),i.fillStyle=`rgb(${g},${g},${g*0.84|0})`,i.beginPath(),i.ellipse(0,0,c,c*0.44,0,0,6.283),i.fill(),i.restore()}});return n.generateMipmaps=!0,n}function ip(t,e,n,i){let s=je(t),a=new Ce({uv:2}),r=new Ce({uv:2}),o=new tt,l=new tt,u=new tt,h=new tt(0,1,0);for(let f=0;f<e;f++){let c=(f+0.5)/e,g=Math.acos(1-1.75*c),m=f*2.39996+s()*0.5,_=0.6+s()*0.22;o.set(Math.sin(g)*Math.cos(m)*_,Math.cos(g)*_*0.82,Math.sin(g)*Math.sin(m)*_);let d=o.clone().normalize().add(new tt(s()-0.5,s()*0.5,s()-0.5).multiplyScalar(0.9)).normalize();l.set(-d.z,0,d.x).normalize().applyAxisAngle(d,s()*6.28),u.crossVectors(d,l);let p=n*(0.8+s()*0.45);o.add(h);let x=a.count,v=o.clone().sub(h).normalize();v.y+=0.35,v.normalize();let S=0.62+0.38*Lt((o.y-0.35)/1.2,0,1);a.col=[S,S,S];for(let[w,R]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.v(o.x+(l.x*w+u.x*R)*p,o.y+(l.y*w+u.y*R)*p,o.z+(l.z*w+u.z*R)*p,v.x,v.y,v.z,{uv:[w*0.5+0.5,R*0.5+0.5]});a.i.push(x,x+1,x+2,x,x+2,x+3)}if(i)r.col=[0.2,0.155,0.115],r.cur.uv=[0.5,0.5],r.cyl(0,-0.12,0,0.042,0.75,8,0.028,!1),r.bar([0,0.5,0],[0.28,0.95,0.1],0.025,0.012),r.bar([0,0.48,0],[-0.22,0.98,-0.16],0.025,0.012),r.bar([0,0.55,0],[0.02,1.1,0.22],0.022,0.01);return[a.geo(),i?r.geo():null]}function sp(t){let e=[ec(3),ec(8)],i=[],s=[];for(let _=0;_<3;_++)i.push(ip(11+_,64,0.31,!0)),s.push(ip(31+_,13,0.62,!1));let a=(_)=>{let d=new be({map:_,alphaTest:0.38,side:Ae,vertexColors:!0,roughness:0.9,alphaToCoverage:!0});return d.onBeforeCompile=(p)=>{Object.assign(p.uniforms,le),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float pp=instanceMatrix[3].x*.31+instanceMatrix[3].z*.17;transformed.xz+=vec2(sin(uTime*1.1+pp+position.y*2.),cos(uTime*.9+pp*1.3+position.x*2.))*.018*max(0.,position.y-.3);
#endif`),p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(.9,1.,.5)*pow(max(dot(normalize(vViewPosition),-directionalLights[0].direction),0.),3.)*.35*directionalLights[0].color*.3;")},d},r=e.map(a),o=new be({vertexColors:!0,roughness:1}),l=300,u=new Map,h=new De,f=new $t,c=je(77),g=[];for(let _ of K.trees){let[d,p,x]=_;if(K.hit(d,p)||K.noTree?.(d,p))continue;let v=Math.floor(d/l)+","+Math.floor(p/l),S=c()*3|0,w=u.get(v);if(!w)u.set(v,w=Array.from({length:3},()=>[]));w[S].push(_),g.push(_)}let m=[];for(let[_,d]of u){let[p,x]=_.split(",").map(Number);d.forEach((v,S)=>{if(!v.length)return;let w=r[S%2],R=new un(i[S][0],w,v.length),b=new un(s[S][0],w,v.length),T=new un(i[S][1],o,v.length);v.forEach((U,z)=>{let[y,C,P,L,N,I,M]=U,E=Lt(P*(1.75+c()*0.7),2.2,M?13:9.5)/1.85;h.position.set(y,oe(y,C),C),h.rotation.set(0,c()*6.28,0);let A=P*(1.12+c()*0.15);h.scale.set(A,E*1.05,A),h.updateMatrix(),R.setMatrixAt(z,h.matrix);let D=Rs(L,N,I),F=(D[0]+D[1]+D[2])/3||0.02,G=0.15+c()*0.06,B=c()*0.25;f.setRGB(Lt(D[0]/F*G*(0.78+B),0.03,0.3),Lt(D[1]/F*G*1.12,0.05,0.34),Lt(D[2]/F*G*0.52,0.012,0.12)),R.setColorAt(z,f)}),b.instanceMatrix=T.instanceMatrix=R.instanceMatrix,b.instanceColor=R.instanceColor;for(let U of[R,b,T])U.castShadow=U.receiveShadow=!0,U.computeBoundingSphere(),t.add(U);m.push({x:(p+0.5)*l,z:(x+0.5)*l,A:R,F:b,T})})}return K.treeCount=g.length,(_)=>{for(let d of m){let p=Math.hypot(_.position.x-d.x,_.position.y,_.position.z-d.z),x=p<430;d.A.visible=d.T.visible=x,d.F.visible=!x}}}function ap(t,e,n){let{region:i,NX:s,NZ:a}=K.map,o=n?8000:42000,l=je(77),u=[],h=[],f=[];for(let p=0;p<6;p++){let x=p/6*6.283+l()*0.8,v=l()*0.11,S=Math.cos(x)*v,w=Math.sin(x)*v,R=l()*6.283,b=Math.cos(R),T=Math.sin(R),U=0.05+l()*0.1,z=0.7+l()*0.3,y=0.008+l()*0.006,C=u.length/3;for(let[P,L]of[[0,1],[0.45,0.85],[0.8,0.5]])for(let N of[-1,1])u.push(S-T*y*L*N+b*U*P*P,z*P,w+b*y*L*N+T*U*P*P),h.push(P);u.push(S+b*U,z,w+T*U),h.push(1),f.push(C,C+1,C+2,C+1,C+3,C+2,C+2,C+3,C+4,C+3,C+5,C+4,C+4,C+5,C+6)}let c=new va;c.setAttribute("position",new Qt(u,3)),c.setAttribute("normal",new Qt(u.map((p,x)=>x%3===1?1:0),3)),c.setAttribute("aT",new Qt(h,1)),c.setIndex(f);let g=new Float32Array(o*4);for(let p=0;p<o;p++)g[p*4]=l()*46,g[p*4+1]=l()*46,g[p*4+2]=l()*6.283,g[p*4+3]=l();c.setAttribute("aO",new Ni(g,4)),c.instanceCount=o;let m=new mn(K.H,s,a,fa,Un);m.needsUpdate=!0;let _=new be({roughness:0.9,side:Ae});_.onBeforeCompile=(p)=>{Object.assign(p.uniforms,{tH:{value:m},tMask:{value:e.mask},tMini:{value:e.mini}},le),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aO;attribute float aT;uniform highp sampler2D tH;uniform sampler2D tMask,tMini;uniform vec4 uLR;uniform vec3 uCam;uniform float uTime;varying vec3 vG;varying float vT;
float hgt(vec2 p){vec2 u=clamp((p-uLR.xy)/uLR.zw,0.,.9999)*vec2(${s-1}.,${a-1}.);ivec2 i=ivec2(u);vec2 f=u-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}`).replace("#include <begin_vertex>",`
vec2 gp=mod(aO.xy-uCam.xz,46.)-23.+uCam.xz,gu=(gp-uLR.xy)/uLR.zw;vec4 mk=textureLod(tMask,gu,0.);float sd=(mk.r*255.-128.)/127.*8.;
float gd=length(gp-uCam.xz);float k=smoothstep(.40,.62,mk.g+aO.w*.10)*step(sd,-.5)*(1.-step(.4,mk.b))*smoothstep(23.,13.799999999999999,gd+aO.w*3.);k*=step(0.,gu.x)*step(gu.x,1.)*step(0.,gu.y)*step(gu.y,1.);
float c0=cos(aO.z),s0=sin(aO.z);vec3 q=position;q.xz=mat2(c0,s0,-s0,c0)*q.xz*(1.+.5*aO.w);q.y*=k*(.10+.17*aO.w*aO.w+.06*sin(gp.x*.37)*sin(gp.y*.29));q.xz*=step(.02,k);
float wd=sin(uTime*1.7+gp.x*.5+gp.y*.31)*.5+sin(uTime*3.9+gp.x*1.7)*.2;q.x+=wd*.05*aT*aT*k;vec3 transformed=vec3(gp.x+q.x,hgt(gp)+q.y-.015,gp.y+q.z);
vec3 gb=textureLod(tMini,gu,1.).rgb*vec3(1.10,1.02,.86);float gl=clamp(dot(gb,vec3(.3,.59,.11)),.05,.22);vG=gl*mix(vec3(.80,1.24,.36),vec3(1.30,1.08,.56),clamp(smoothstep(.80,1.,aO.w)*.6+smoothstep(.04,.18,gb.r-gb.g*.86)*.7,0.,1.))*(.8+.5*aO.w);vT=aT;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying float vT;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;`).replace("#include <color_fragment>","diffuseColor.rgb=vG*(.42+1.05*vT);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;")};let d=new ne(c,_);return d.frustumCulled=!1,d.receiveShadow=!0,t.add(d),(p)=>{le.uCam.value.copy(p.position),d.visible=(K.alt??99)<26&&le.uPhoto.value<0.5}}var Si=160,zi=8,Sr=64;var nc=new Map,d1=(t,e)=>{let n=K.map.region,i=Math.floor((t-n.x0)*2),s=Math.floor((e-n.z0)*2),a=nc.get((s>>6)*512+(i>>6)),r=a?a[(s&63)*Sr+(i&63)]:0;return r>1?r/500:0};K.inRoad=(t,e)=>{let n=K.map.region,i=Math.floor((t-n.x0)*2),s=Math.floor((e-n.z0)*2),a=nc.get((s>>6)*512+(i>>6));return!!a&&a[(s&63)*Sr+(i&63)]===1};var rn=(t,e)=>oe(t,e)+d1(t,e);async function op(t){await Tn.ready;let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(r,o)=>new Uint8Array(t,4+e+r,o),s=K.map.region,a=(r)=>{if(!r)return null;let[o,l,u,h,f,c]=r,g=new Uint8Array(o*8),m=new Uint32Array(l);return Tn.decodeVertexBuffer(g,o,8,i(u,h)),Tn.decodeIndexBuffer(new Uint8Array(m.buffer),l,4,i(f,c)),{q:new Uint16Array(g.buffer),b:g,I:m,nv:o}};K.roads=n.map(([r,o,l,u,h])=>({x:r,z:o,b:a(l),m:a(u),d:a(h)}));for(let r of K.roads)if(r.b){let{q:o,b:l,I:u}=r.b,h=r.x-s.x0,f=r.z-s.z0;for(let c=0;c<u.length;c+=3){let g=u[c],m=l[g*8+5];if(m>6)continue;let _=m<2||m===5,d=u[c+1],p=u[c+2],x=2/Si,v=h*2+o[g*4]*x,S=f*2+o[g*4+1]*x,w=h*2+o[d*4]*x,R=f*2+o[d*4+1]*x,b=h*2+o[p*4]*x,T=f*2+o[p*4+1]*x,U=(w-v)*(T-S)-(b-v)*(R-S);if(Math.abs(U)<0.000001)continue;let z=Math.max(0,Math.floor(Math.min(v,w,b))),y=Math.floor(Math.max(v,w,b)),C=Math.max(0,Math.floor(Math.min(S,R,T))),P=Math.floor(Math.max(S,R,T)),L=l[g*8+4],N=l[d*8+4],I=l[p*8+4];for(let M=C;M<=P;M++)for(let E=z;E<=y;E++){let A=E+0.5,D=M+0.5,F=((A-v)*(T-S)-(b-v)*(D-S))/U,G=((w-v)*(D-S)-(A-v)*(R-S))/U;if(F<-0.02||G<-0.02||F+G>1.02)continue;let B=(M>>6)*512+(E>>6),X=nc.get(B);if(!X)nc.set(B,X=new Uint8Array(Sr*Sr));let j=(M&63)*Sr+(E&63);if(_){X[j]||=1;continue}X[j]=Math.max(2,L+(N-L)*F+(I-L)*G)}}}}function p1(t,e){let{region:n,NX:i,NZ:s}=K.map,a=(n.x1-n.x0)/(i-1)*Si,r=(n.z1-n.z0)/(s-1)*Si,o=(t.x-n.x0)*Si/a,l=(t.z-n.z0)*Si/r,{q:u,b:h,I:f,nv:c}=e,m=c*2+1024,_=new Uint16Array(m*2),d=new Uint8Array(m*4),p=c,x=[],v=new Map;for(let b=0;b<c;b++){_[b*2]=u[b*4],_[b*2+1]=u[b*4+1];for(let T=0;T<4;T++)d[b*4+T]=h[b*8+4+T]}let S=(b,T,U,z)=>{let y=Math.max(0,Math.min(65535,Math.round((b-o)*a))),C=Math.max(0,Math.min(65535,Math.round((T-l)*r))),P=Math.round(U),L=d[z*4+1],N=d[z*4+2],I=(y*65536+C)*1048576+P*4096+L*256+N,M=v.get(I);if(M!==void 0)return M;if(p===m){m*=2;let E=new Uint16Array(m*2),A=new Uint8Array(m*4);E.set(_),A.set(d),_=E,d=A}return _[p*2]=y,_[p*2+1]=C,d[p*4]=P,d[p*4+1]=L,d[p*4+2]=N,d[p*4+3]=d[z*4+3],v.set(I,p),p++},w=(b,T,U)=>U===0?b[T]:U===1?b[T+1]:b[T]+b[T+1],R=(b,T,U)=>{let z=1e9,y=-1e9;for(let P=0;P<b.length;P+=3){let L=w(b,P,T);if(L<z)z=L;if(L>y)y=L}let C=(P)=>{if(T<2)R(P,T+1,U);else{let L=[];for(let N=0;N<P.length;N+=3){let I=S(P[N],P[N+1],P[N+2],U);if(L.at(-1)!==I&&L[0]!==I)L.push(I)}for(let N=2;N<L.length;N++)x.push(L[0],L[N-1],L[N])}};for(let P=Math.floor(z+0.001)+1;P<y-0.001;P++){let L=[],N=[];for(let I=0;I<b.length;I+=3){let M=(I+3)%b.length,E=w(b,I,T)-P,A=w(b,M,T)-P;if((E<=0?L:N).push(b[I],b[I+1],b[I+2]),E===0)N.push(b[I],b[I+1],b[I+2]);if(E*A<0){let D=E/(E-A),F=[b[I]+(b[M]-b[I])*D,b[I+1]+(b[M+1]-b[I+1])*D,b[I+2]+(b[M+2]-b[I+2])*D];L.push(...F),N.push(...F)}}if(L.length>8)C(L);if(b=N,b.length<9)return}C(b)};for(let b=0;b<f.length;b+=3){let T=f[b],U=f[b+1],z=f[b+2],y=o+u[T*4]/a,C=l+u[T*4+1]/r,P=o+u[U*4]/a,L=l+u[U*4+1]/r,N=o+u[z*4]/a,I=l+u[z*4+1]/r,M=Math.floor((y+P+N)/3),E=Math.floor((C+L+I)/3),A=(y+P+N+C+L+I)/3-M-E>=1,D=(F,G)=>{let B=F-M,X=G-E;return A?B<=1.001&&X<=1.001&&B+X>=0.999:B>=-0.001&&X>=-0.001&&B+X<=1.001};if(D(y,C)&&D(P,L)&&D(N,I))x.push(T,U,z);else R([y,C,h[T*8+4],P,L,h[U*8+4],N,I,h[z*8+4]],0,T)}return{X:_.slice(0,p*2),A:d.slice(0,p*4),I:p>65535?new Uint32Array(x):new Uint16Array(x)}}var rp=(t,e,n)=>{let i=new _e;if(i.setAttribute("aP",new Te(e.X,2)),i.setAttribute("aA",new Te(e.A,4)),n)i.setAttribute("aUV",n);i.setIndex(new Te(e.I,1));let s=oe(t.x+164,t.z+171);return i.boundingSphere=new Dn(new tt(164,s,171),245),i},Mr,m1=()=>{if(Mr)return Mr;let{NX:t,NZ:e,region:n}=K.map,i=K.H,s=new Float32Array(t*e*4),a=(n.x1-n.x0)/(t-1),r=(n.z1-n.z0)/(e-1);for(let o=0;o<e;o++)for(let l=0;l<t;l++){let u=o*t+l,h=(i[o*t+Math.max(0,l-1)]-i[o*t+Math.min(t-1,l+1)])/(2*a),f=(i[Math.max(0,o-1)*t+l]-i[Math.min(e-1,o+1)*t+l])/(2*r);s.set([i[u],h,f,1],u*4)}return Mr=new mn(s,t,e,Ye,Un),Mr.needsUpdate=!0,Mr},g1=()=>{let{NX:t,NZ:e}=K.map;return`
attribute vec2 aP;attribute vec4 aA;uniform highp sampler2D tG;uniform vec4 uLR;varying vec3 vW;flat varying vec4 vA;varying float vR;
vec4 hg(vec2 p){vec2 u=clamp((p-uLR.xy)/uLR.zw,0.,.99999)*vec2(${t-1}.,${e-1}.);ivec2 i=ivec2(u);vec2 f=u-vec2(i);vec4 b=texelFetch(tG,i+ivec2(1,0),0),c=texelFetch(tG,i+ivec2(0,1),0);if(f.x+f.y<1.){vec4 a=texelFetch(tG,i,0);return a+(b-a)*f.x+(c-a)*f.y;}vec4 d=texelFetch(tG,i+ivec2(1,1),0);return d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}`},x1=(t,e,n)=>(t.customProgramCacheKey=()=>e,t.onBeforeCompile=(i)=>{Object.assign(i.uniforms,le,{tG:{value:m1()}},n.uni),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+g1()+(n.vh||"")).replace("#include <beginnormal_vertex>",`vec2 ro=modelMatrix[3].xz,rp=ro+aP/${Si}.;vec4 rh=hg(rp);vA=aA;vR=aA.x/500.;vec3 objectNormal=normalize(vec3(rh.y,1.,rh.z));if(aA.y>9.5&&aA.y<11.5){float an=aA.z/256.*6.2831853;objectNormal=vec3(cos(an),0.,sin(an));}`).replace("#include <begin_vertex>","vec3 transformed=vec3(rp.x-ro.x,rh.x+vR,rp.y-ro.y);vW=vec3(rp.x,transformed.y,rp.y);"+(n.vb||"")),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
#define LUM vec3(.3,.59,.11)
varying vec3 vW;flat varying vec4 vA;varying float vR;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;float gR;vec3 gN;
`+Ea+(n.fh||"")).replace("#include <map_fragment>",n.f).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gN,0.)).xyz);").replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;")},t),b1=(t)=>`
${t}
vec2 q=vW.xz,guv=(q-uLR.xy)/uLR.zw,puv=guv*2.-uQ;float dist=length(vViewPosition);int k=int(vA.y+.5);
vec4 ms=texture2D(tMask,guv);if(ms.b>.5&&k<2)discard;
vec3 p0=texture2D(tPhoto,puv).rgb,p3=texture2D(tPhoto,puv,3.2).rgb;float l3=dot(p3,LUM);vec3 ch=clamp(p3/max(l3,.02),vec3(.6),vec3(1.5));ch.g=min(ch.g,ch.r*1.01);ch.b=min(ch.b,ch.g*.985);
float an=k>9?vA.z/256.*6.2831853+1.5707963:vA.z/64.*3.14159265;vec2 T=vec2(cos(an),sin(an)),r=vec2(dot(q,T),dot(q,vec2(-T.y,T.x)));if(k>9)r.y=vR;
float a1=vn(q*1.7),a4=vn(q*.23),a5=vn(q*.047+7.);vec3 b;vec2 uv=r;float ly=1.,sc=2.,rough=.95,ns=.55;
if(k<2){ly=0.;sc=4.;uv=q;ns=.45;
 // アスファルト：新旧の色は写真から、近くの汚れ・補修あと・わだちは手続きで
 float t=mix(.150,clamp(l3*.80,.075,.27),.62);t*=.90+.12*a4+.10*a5;b=t*mix(vec3(1.02,1.,.965),ch,.10);
 vec2 cl=q/vec2(11.,8.),ci=floor(cl),cf=fract(cl);float h0=h21(ci+11.);if(h0>.80){vec2 c0=vec2(h21(ci+2.),h21(ci+5.))*.5+.05,sz=vec2(.10+.22*h21(ci+3.),.10+.26*h21(ci+9.));vec2 e=(cf-c0)*(c0+sz-cf);float in0=step(0.,e.x)*step(0.,e.y);vec2 ed=min(cf-c0,c0+sz-cf)*vec2(11.,8.);float sl=smoothstep(.05,.02,min(ed.x,ed.y))*in0;b*=mix(1.,.80+.25*h21(ci+4.),in0);b=mix(b,vec3(.035),sl*.6*smoothstep(50.,14.,dist));}
 float sd=(ms.r*255.-128.)/16.;b*=1.-.20*smoothstep(1.5,.3,sd)*(.4+.6*a1);rough=.92;
 if(k==1){b=mix(vec3(.265,.082,.058),vec3(.20,.085,.07),a4)*(.86+.2*a1);b=mix(b,vec3(.13),.22*smoothstep(.45,.9,vn(q*3.3)));}}
else if(k==2){ly=2.;sc=2.2;float w=smoothstep(.10,.34,ch.r-ch.b);b=clamp(l3*1.02,.15,.36)*mix(vec3(1.02,1.,.95),ch,.75);b=mix(b,b*vec3(1.10,.96,.84),w*.5);ns=.8;}
else if(k==3){ly=3.;sc=2.4;b=clamp(l3*1.05,.18,.40)*mix(vec3(1.02,1.,.95),ch,.8);ns=.7;}
else if(k==4){float g=smoothstep(-.006,.022,p3.g-max(p3.r,p3.b)*.97);ly=1.;sc=2.5;b=clamp(l3,.17,.34)*vec3(1.02,1.,.95);if(g>.5){ly=4.;uv=q;sc=2.2;b=clamp(l3,.05,.16)*mix(vec3(1.05,1.1,.55),vec3(1.3,1.,.6),a4);ns=1.;rough=1.;}}
else if(k==9){ly=1.;sc=2.5;b=vec3(.62,.40,.035)*(.80+.25*a1);vec2 f=fract(r/.3),g=fract(r/.06)-.5;float dm=smoothstep(.34,.20,length(g))*smoothstep(28.,8.,dist);b*=1.+.18*dm;b*=1.-.35*smoothstep(.485,.5,max(abs(f.x-.5),abs(f.y-.5)))*smoothstep(40.,10.,dist);}
else{ly=1.;sc=2.5;b=vec3(.335,.325,.30)*(.82+.2*a4+.12*a1);float st=k==5?2.:.6;float jt=abs(fract(r.x/st+.5)-.5)*st;b*=1.-.55*smoothstep(.014,.005,jt)*smoothstep(45.,8.,dist);if(k==5)b*=.80+.1*a1;if(k>9)b*=.62+.38*smoothstep(0.,.10,vR);if(k==11)b*=.9;ns=.5;}
vec3 dt=texture(tD,vec3(uv/sc,ly)).rgb/.181;if(ly==2.)dt=min(dt,vec3(1.12)+(dt-1.12)*.35);vec3 nr=texture(tDn,vec3(uv/sc,ly)).rgb;b*=mix(vec3(1.),dt,ly==2.||ly==3.?.95:.85);rough*=mix(.9,1.04,nr.b);
// 遠くは写真そのものの色へなじませる
vec3 ph=p0*vec3(1.10,1.02,.86);if(k<2||k==5){float l=dot(ph,LUM);ph=mix(ph,l*vec3(1.02,1.,.965),.75);}b=mix(b,ph,smoothstep(120.,440.,dist)*.92+.08*smoothstep(20.,60.,dist));
diffuseColor.rgb=b;gR=rough;nr.xy=(nr.xy*2.-1.)*ns;vec3 B2=k>9?vec3(0.,1.,0.):vec3(-T.y,0.,T.x);vec3 T2=vec3(T.x,0.,T.y);if(ly==0.||uv==q){T2=vec3(1.,0.,0.);B2=vec3(0.,0.,1.);}gN=T2*nr.x-B2*nr.y;
if(k==9){vec2 g=fract(r/.06)-.5;float l=length(g);gN+=(T2*g.x+B2*g.y)*2.2*smoothstep(.40,.26,l)*smoothstep(.12,.22,l)*smoothstep(28.,8.,dist);}`;function cp(t){let e=new be({metalness:0,roughness:0.92});return e.customProgramCacheKey=()=>"road-deck",e.onBeforeCompile=(n)=>{Object.assign(n.uniforms,le,{tD:{value:t.gd},tDn:{value:t.gn}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform highp sampler2DArray tD,tDn;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;
`+Ea).replace("#include <map_fragment>","vec2 q=vW.xz;diffuseColor.rgb=.150*(.90+.12*vn(q*.23)+.10*vn(q*.047+7.))*vec3(1.01,1.,.975)*mix(vec3(1.),texture(tD,vec3(q/4.,0.)).rgb/.181,.85);").replace("#include <normal_fragment_maps>","vec2 dn=texture(tDn,vec3(q/4.,0.)).xy*2.-1.;normal=normalize(normal+(viewMatrix*vec4(dn.x*.45,0.,-dn.y*.45,0.)).xyz);").replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;")},e}function lp(t){let e=[],n=[],i=[],s=new Map,a=(u,h)=>Math.floor(u/40)+","+Math.floor(h/40);for(let u of K.decks){let h=u[6];for(let f=Math.floor((Math.min(u[0],u[2])-h)/40);f<=Math.floor((Math.max(u[0],u[2])+h)/40);f++)for(let c=Math.floor((Math.min(u[1],u[3])-h)/40);c<=Math.floor((Math.max(u[1],u[3])+h)/40);c++){let g=f+","+c;if(!s.has(g))s.set(g,[]);s.get(g).push(u)}}let r=(u,h)=>{let f=null;for(let c of s.get(a(u,h))||[]){let g=c[2]-c[0],m=c[3]-c[1],_=g*g+m*m,d=((u-c[0])*g+(h-c[1])*m)/_;if(d<-0.02||d>1.02||Math.abs((u-c[0])*m-(h-c[1])*g)/Math.sqrt(_)>c[6])continue;let p=c[4]+(c[5]-c[4])*d;if(f===null||p>f)f=p}return f};for(let u of K.roads)if(u.d){let{q:h,b:f,I:c}=u.d;for(let g=0;g<c.length;g+=3){let m=[0,1,2].map((d)=>{let p=c[g+d],x=u.x+h[p*4]/Si,v=u.z+h[p*4+1]/Si;return[x,r(x,v),v,f[p*8+5]]});if(m.some((d)=>d[1]===null))continue;let _=e.length/3;for(let[d,p,x,v]of m)e.push(d,p+0.012,x),n.push(...v===8?[0.6,0.34,0.045]:[0.64,0.64,0.615]);i.push(_,_+1,_+2)}}let o=new _e;o.setAttribute("position",new Qt(e,3)),o.setAttribute("color",new Qt(n,3)),o.setAttribute("normal",new Qt(e.map((u,h)=>h%3===1?1:0),3)),o.setIndex(i);let l=new ne(o,new be({vertexColors:!0,roughness:0.72,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return l.receiveShadow=!0,l.matrixAutoUpdate=!1,t.add(l),i.length/3}function hp(t,e,n){let i=K.map.region,s=K.trench,a={tD:{value:e.gd},tDn:{value:e.gn},tMask:{value:e.mask}},r=(C,P)=>({value:new Kt(C,P)}),o=Array.from({length:13},(C,P)=>new Kt(...(s?s.pts[Math.min(P,s.cut)]:[1e6,1e6]).slice(0,2))),l=`uniform sampler2D tPhoto,tMask;uniform highp sampler2DArray tD,tDn;uniform vec2 uQ;uniform vec2 uT[13];
`,u=s?`if(vW.x>380.&&vW.x<520.&&vW.z>630.&&vW.z<835.){for(int i=${s.from};i<12;i++){vec2 a=uT[i],e=uT[i+1]-a,w=vW.xz-a;float t=dot(w,e)/dot(e,e);if(t>=0.&&t<=1.&&abs(w.x*e.y-w.y*e.x)/length(e)<${(s.half+0.3).toFixed(2)})discard;}}`:"",h=(C,P,L)=>x1(new be({metalness:0,...C}),P,L),f=(C,P)=>{C.position.set(P.x,0,P.z),C.updateMatrix(),C.matrixAutoUpdate=!1,C.receiveShadow=!0},c=e.g.map((C,P)=>h({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},"road-base",{uni:{...a,tPhoto:{value:C},uQ:r(P&1,P>>1),uT:{value:o}},fh:`uniform sampler2D tPhoto,tMask;uniform highp sampler2DArray tD,tDn;uniform vec2 uQ;uniform vec2 uT[13];
`,f:b1(u)})),g=h({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6},"road-mark",{uni:a,fh:`uniform highp sampler2DArray tD,tDn;uniform sampler2D tMask;
`,f:"vec2 q=vW.xz;float dist=length(vViewPosition);float dt=texture(tD,vec3(q/4.,0.)).r/.181;float wr=vn(q*.6)*.5+vn(q*3.1)*.3+vn(q*17.)*.2;float n=smoothstep(60.,10.,dist);diffuseColor.rgb=(vA.y>7.5?vec3(.60,.34,.045):vec3(.66,.66,.635))*(.80+.22*wr)*mix(1.,dt,.35);diffuseColor.a*=mix(.90,1.-.85*smoothstep(.52,.86,wr+(.95-dt)*.9),n);gR=.72;gN=vec3(0.);"}),m=v1(),_=h({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8},"road-decal",{uni:{tDec:{value:m}},vh:"attribute vec2 aUV;varying vec2 vU;",vb:"vU=aUV;",fh:`varying vec2 vU;uniform sampler2D tDec;
`,f:"vec4 d=texture2D(tDec,vU);float wr=vn(vW.xz*3.1)*.6+vn(vW.xz*17.)*.4;diffuseColor.rgb=d.rgb*(.85+.2*wr);diffuseColor.a=d.a*(vA.w>.5?1.:mix(1.,1.-.8*smoothstep(.55,.85,wr),smoothstep(60.,10.,length(vViewPosition))));gR=vA.w>.5?.55:.72;gN=vec3(0.);"});K.roadMats={base:c,mark:g};let d=n?380:500,p=new Oe;t.add(p);let x=(i.x1-i.x0)/zi,v=(i.z1-i.z0)/zi,S=K.street,w=K.roads.map(()=>[]),R=(C,P,L,N,I,M,E)=>{let A=Math.min(zi-1,Math.max(0,Math.floor((C-i.x0)/x))),D=Math.min(zi-1,Math.max(0,Math.floor((P-i.z0)/v)));w[D*zi+A].push([C,P,L,N,I,M,E])};for(let C of S.txt)R(C[0],C[1],C[2],3.6,C[3]*0.82,[0,0,0.5,1],0);S.hole.forEach((C,P)=>R(C[0],C[1],P*1.7%3.1,0.66,0.66,[0.5+P%2*0.25,0,0.75+P%2*0.25,0.5],1));for(let C of S.grate)R(C[0],C[1],C[2],0.5,0.42,[0.5,0.5,0.75,1],1);let b=(C,P)=>{let L=(P%zi<zi/2?0:1)+(Math.floor(P/zi)<zi/2?0:2);C.o=[];for(let[N,I,M]of[["b",c[L],0],["m",g,1]])if(C[N]){let E=new ne(rp(C,p1(C,C[N])),I);f(E,C),E.renderOrder=M-9,p.add(E),C.o.push(E)}if(w[P].length){let N=[],I=[],M=[],E=[];for(let[D,F,G,B,X,j,J]of w[P]){let et=Math.cos(G),gt=Math.sin(G),St=B>2?4:1,ut=N.length/2;for(let rt=0;rt<=St;rt++)for(let V of[-1,1]){let ht=rt/St;N.push(Math.round((D+et*(ht-0.5)*B-gt*V*X/2-C.x)*Si),Math.round((F+gt*(ht-0.5)*B+et*V*X/2-C.z)*Si)),I.push(2,12,0,J),M.push(j[0]+(j[2]-j[0])*(V+1)/2,j[3]+(j[1]-j[3])*ht)}for(let rt=0;rt<St;rt++){let V=ut+rt*2;E.push(V,V+2,V+1,V+1,V+2,V+3)}}let A=new ne(rp(C,{X:new Uint16Array(N),A:new Uint8Array(I),I:new Uint16Array(E)},new Qt(M,2)),_);f(A,C),A.renderOrder=-7,A.userData.near=1,p.add(A),C.o.push(A)}},T=(C)=>{for(let P of C.o)p.remove(P),P.geometry.dispose();C.o=null},U=(C,P)=>Math.hypot(Math.max(C.x-P.x,0,P.x-C.x-x),P.y-8,Math.max(C.z-P.z,0,P.z-C.z-v)),z=0;return{grp:p,near(C,P,L){K.roads.forEach((N,I)=>{if(!N.o&&U(N,{x:C,y:8,z:P})<L)b(N,I)})},all(){K.roads.forEach((C,P)=>C.o||b(C,P))},update(C){if(!(p.visible=le.uPhoto.value<0.5))return;let L=null,N=d;if(z++,K.roads.forEach((I,M)=>{let E=U(I,C.position);if(I.o)if(E>d*1.7)T(I);else for(let A of I.o)A.visible=E<(A.userData.near?170:d);else if(E<N)N=E,L=M}),L!==null&&(z%2||N<60))b(K.roads[L],L)}}}function v1(){let t=gn(1024,1024,(e)=>{e.clearRect(0,0,1024,1024),e.fillStyle="rgb(214,214,209)",e.textAlign="center",e.textBaseline="middle",["止","ま","れ"].forEach((i,s)=>{e.save(),e.translate(256,176+s*336),e.scale(1.62,1.18),e.font='900 250px "Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",Meiryo,sans-serif',e.lineWidth=7,e.strokeStyle=e.fillStyle,e.strokeText(i,0,0),e.fillText(i,0,0),e.restore()});let n=(i,s,a)=>{if(e.save(),e.translate(i,s),e.fillStyle="#6b6963",e.beginPath(),e.arc(0,0,126,0,7),e.fill(),e.fillStyle="#26272a",e.beginPath(),e.arc(0,0,113,0,7),e.fill(),e.fillStyle="#4b4c4e",e.beginPath(),e.arc(0,0,108,0,7),e.fill(),e.strokeStyle="#2a2b2d",e.lineWidth=6,a){for(let r=22;r<108;r+=20)e.beginPath(),e.arc(0,0,r,0,7),e.stroke();for(let r=0;r<24;r++)e.save(),e.rotate(r/24*6.2832),e.beginPath(),e.moveTo(24,0),e.lineTo(104,0),e.stroke(),e.restore()}else{e.beginPath(),e.arc(0,0,108,0,7),e.clip(),e.fillStyle="#2d2e30";for(let r=-108;r<108;r+=24)for(let o=-108;o<108;o+=24)e.fillRect(o+(Math.round(r/24)&1)*12,r,13,13);e.fillStyle="#4b4c4e",e.beginPath(),e.arc(0,0,36,0,7),e.fill(),e.strokeStyle="#2a2b2d",e.beginPath(),e.arc(0,0,28,0,7),e.stroke()}e.restore()};n(640,128,0),n(896,128,1),e.fillStyle="#77756e",e.fillRect(516,516,248,504),e.fillStyle="#1a1b1c",e.fillRect(536,540,208,456),e.fillStyle="#6a6c6d";for(let i=552;i<990;i+=32)e.fillRect(536,i,208,14);e.fillRect(634,540,12,456)});return t.generateMipmaps=!0,t.flipY=!1,t}function up(t){let e=K.street.signs.filter((h)=>!K.hit(h[0],h[1])),n=new Ce,i={},a=[...new Set(e.map((h)=>h[3]))],r=gn(2048,256,(h)=>{a.slice(0,7).forEach((f,c)=>{i[f]=c,h.save(),h.translate(c*256+128,128),h.textAlign="center",h.textBaseline="middle";let g='"Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Yu Gothic",Meiryo,sans-serif';if(f===0){let m=(_)=>{h.beginPath(),h.moveTo(-_,-_*0.82),h.lineTo(_,-_*0.82),h.lineTo(0,_*0.98),h.closePath()};h.lineJoin="round",h.fillStyle=h.strokeStyle="#fff",h.lineWidth=16,m(112),h.fill(),h.stroke(),h.fillStyle=h.strokeStyle="#c01722",m(98),h.fill(),h.stroke(),h.fillStyle="#fff",h.font="900 52px "+g,h.fillText("止まれ",0,-36),h.font="700 26px sans-serif",h.fillText("STOP",0,12)}else if(f===1){h.fillStyle="#fff",h.beginPath(),h.moveTo(-104,112),h.lineTo(104,112),h.lineTo(104,-30),h.lineTo(0,-118),h.lineTo(-104,-30),h.fill(),h.fillStyle="#0d4ea6",h.beginPath(),h.moveTo(-96,104),h.lineTo(96,104),h.lineTo(96,-26),h.lineTo(0,-107),h.lineTo(-96,-26),h.fill(),h.fillStyle="#fff",h.beginPath(),h.moveTo(0,-84),h.lineTo(78,86),h.lineTo(-78,86),h.fill(),h.strokeStyle=h.fillStyle="#111",h.lineCap="round",h.beginPath(),h.arc(4,-34,11,0,7),h.fill(),h.lineWidth=13,h.beginPath(),h.moveTo(2,-16),h.lineTo(-2,22),h.stroke(),h.lineWidth=9,h.beginPath(),h.moveTo(-2,22),h.lineTo(22,56),h.moveTo(-2,22),h.lineTo(-20,56),h.moveTo(2,-10),h.lineTo(24,12),h.moveTo(2,-10),h.lineTo(-20,10),h.stroke(),h.fillStyle="#111";for(let m=-50;m<50;m+=26)h.fillRect(m,68,13,14)}else h.fillStyle="#fff",h.beginPath(),h.arc(0,0,122,0,7),h.fill(),h.lineWidth=24,h.strokeStyle="#c01722",h.beginPath(),h.arc(0,0,104,0,7),h.stroke(),h.fillStyle="#123f93",h.font='800 116px "Helvetica Neue",Arial,sans-serif',h.fillText(f,0,6);h.restore()}),h.fillStyle="#8f9496",h.fillRect(1792,0,256,256)});r.flipY=!1,r.generateMipmaps=!0,r.needsUpdate=!0;let o=new Ce({uv:2});for(let[h,f,c,g]of e){if(!(g in i))continue;let m=rn(h,f),_=i[g],d=Math.cos(c),p=Math.sin(c),x=g>1?0.32:0.4,v=g===0?2.25:2.5;n.col=[0.55,0.57,0.57],n.cyl(h,m-0.1,f,0.032,v+x*2+0.05,6);let S=(b,T,U)=>[h-p*b-d*U,m+v+x+T,f+d*b-p*U],w=(b,T)=>({uv:[(_+0.5+b*0.5)/8,0.5-T*0.5]}),R={uv:[0.9375,0.5]};o.quad(S(-x,-x,0.05),S(x,-x,0.05),S(x,x,0.05),S(-x,x,0.05),[w(-1,-1),w(1,-1),w(1,1),w(-1,1)])}let l=new be({map:r,alphaTest:0.5,side:Ae,roughness:0.45,metalness:0});l.onBeforeCompile=(h)=>{Object.assign(h.uniforms,le),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <map_fragment>",`#include <map_fragment>
if(!gl_FrontFacing)diffuseColor.rgb=vec3(.42,.44,.45);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*.10;")};let u=new Oe;for(let[h,f]of[[o.geo(),l],[n.geo(),new be({vertexColors:!0,roughness:0.5,metalness:0.3})]]){let c=new ne(h,f);c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1,u.add(c)}return t.add(u),K.signs=e,(h)=>{u.visible=h.position.y<160&&le.uPhoto.value<0.5}}function fp(t,e){let n=K.map.region,i=K.shrub,s=i.length/2,r=new Map,o=je(6),l=new De,u=new $t,h=(w)=>{let R=je(3),b=[],T=[],U=[],z=[],y=[],C=new tt,P=new tt,L=new tt;for(let N=0;N<w;N++){let I=(N+0.5)/w,M=N*2.39996,E=Math.acos(1-0.98*I),A=new tt(Math.sin(E)*Math.cos(M)*0.47,Math.cos(E)*0.5+0.1,Math.sin(E)*Math.sin(M)*0.47);L.set(A.x*1.7,A.y*1.1+0.15,A.z*1.7).add(new tt(R()-0.5,R()-0.5,R()-0.5).multiplyScalar(0.7)).normalize(),C.set(-L.z,0.001,L.x).normalize().applyAxisAngle(L,R()*6.28),P.crossVectors(L,C);let D=0.17+R()*0.05,F=b.length/3,G=new tt(A.x*1.6,0.55+A.y,A.z*1.6).normalize(),B=0.42+0.85*f(A.y/0.6);for(let[X,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.push(A.x+(C.x*X+P.x*j)*D,Math.max(0,A.y+(C.y*X+P.y*j)*D),A.z+(C.z*X+P.z*j)*D),T.push(G.x,G.y,G.z),U.push(B,B,B*0.92),z.push(X*0.3+0.5,j*0.3+0.5);y.push(F,F+1,F+2,F,F+2,F+3)}return c(b,T,U,z,y)},f=(w)=>Math.max(0,Math.min(1,w)),c=(w,R,b,T,U)=>{let z=new _e;return z.setAttribute("position",new Qt(w,3)),z.setAttribute("normal",new Qt(R,3)),z.setAttribute("color",new Qt(b,3)),z.setAttribute("uv",new Qt(T,2)),z.setIndex(U),z},g=()=>{let w=[0,0.6,0],R=[0,1,0],b=[1.05,1.05,0.98],T=[0.5,0.5],U=[];for(let[y,C,P]of[[0.36,0.5,0.86],[0.55,0.02,0.42]])for(let L=0;L<6;L++){let N=L/6*6.2832+y,I=Math.cos(N),M=Math.sin(N);w.push(I*y,C,M*y),R.push(I*0.8,0.6,M*0.8),b.push(P,P,P*0.92),T.push(0.5,0.5)}for(let y=0;y<6;y++){let C=(y+1)%6;U.push(0,1+C,1+y,1+y,1+C,7+y,1+C,7+C,7+y)}return c(w,R,b,T,U)},m=h(e?22:40),_=g(),d=(w)=>(w.onBeforeCompile=(R)=>{R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},w),p=d(new be({map:ec(5),alphaTest:0.4,alphaToCoverage:!0,vertexColors:!0,roughness:0.85,side:Ae})),x=d(new be({vertexColors:!0,roughness:0.9}));for(let w=0;w<s;w++){let R=n.x0+i[w*2]/20,b=n.z0+i[w*2+1]/20;if(K.hit(R,b)||K.trenchDepth?.(R,b)>0.2)continue;let T=Math.floor(R/110)+","+Math.floor(b/110);if(!r.has(T))r.set(T,[]);r.get(T).push([R,b])}let v=[];for(let[w,R]of r){let[b,T]=w.split(",").map(Number),U=new un(m,p,R.length),z=new un(_,x,R.length);R.forEach(([y,C],P)=>{let L=0.78+o()*0.4,N=0.7+0.25*Math.sin(y*0.05)*Math.sin(C*0.06)+o()*0.22;l.position.set(y,rn(y,C)-0.04,C),l.rotation.set(0,o()*6.28,0),l.scale.set(L,N,L),l.updateMatrix(),U.setMatrixAt(P,l.matrix);let I=0.15+o()*0.06;u.setRGB(I*(0.6+o()*0.3),I*1.08,I*0.38),U.setColorAt(P,u)}),z.instanceMatrix=U.instanceMatrix,z.instanceColor=U.instanceColor;for(let y of[U,z])y.receiveShadow=!0,y.castShadow=y===z,y.computeBoundingSphere(),t.add(y);v.push([(b+0.5)*110,(T+0.5)*110,U,z])}let S=e?45:80;return(w)=>{let R=w.position,b=le.uPhoto.value>0.5;for(let[T,U,z,y]of v){let C=Math.hypot(Math.max(Math.abs(R.x-T)-55,0),R.y-8,Math.max(Math.abs(R.z-U)-55,0));z.visible=!b&&C<S,y.visible=!b&&!z.visible&&C<(e?380:560),y.castShadow=C<260}}}var ic=["住宅","共同住宅","店舗等併用住宅","作業所併用住宅","商業施設","商業系複合施設","業務施設","宿泊施設","文教厚生施設","官公庁施設","運輸倉庫施設","工場","供給処理施設","農林漁業用施設","用途不明"],Ph={house:[[1,0,2,4,0,5,6,3],[1,0,2,1,0,5,3,0]],houseB:[[0,5,0,1,6,0,0,3],[0,1,0,5,0,0,3,0]],blank:[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]],aptS:[[7,8,7,7,8,7,7,8],[7,8,7,7,8,7,7,8]],aptN:[[9,9,9,9,9,9,9,9],[9,9,9,9,9,9,9,9]],aptE:[[10,10,11,10,10,10,11,10],[10,10,11,10,10,11,10,10]],shop:[[15,16,15,14,15,16,15,14],[14,12,14,14,12,14,12,14]],shopB:[[14,14,17,14,14,12,14,14],[14,14,14,12,14,14,14,14]],office:[[15,12,15,12,13,12,15,12],[12,12,12,12,12,12,12,12]],glass:[[13,13,13,13,13,13,13,13],[13,13,13,13,13,13,13,13]],factory:[[18,20,18,19,18,20,18,18],[18,19,18,18,19,18,18,18]],school:[[21,21,21,22,21,21,21,21],[21,21,21,21,21,21,21,22]],logi:[[20,20,14,20,20,20,14,20],[14,14,12,14,14,12,14,14]],mall:[[15,23,16,23,23,15,23,23],[23,23,23,23,23,23,23,23]],deck:[[24,24,24,24,24,24,24,24],[24,24,24,24,24,24,24,24]],sta:[[15,25,13,13,25,13,15,25],[26,25,26,26,25,26,26,26]],staP:[[25,25,25,25,25,25,25,25],[25,25,25,25,25,25,25,25]],green:[[27,27,27,27,27,27,27,27],[27,27,27,27,27,27,27,27]],panel:[[14,14,14,14,14,14,14,14],[14,14,14,14,14,14,14,14]],conc:[[22,22,22,22,22,22,22,22],[22,22,22,22,22,22,22,22]],hotel:[[15,15,14,15,13,15,14,15],[11,11,11,11,11,11,11,11]]},wr=Object.fromEntries(Object.keys(Ph).map((t,e)=>[t,e])),_1=[15328472,15789542,14274493,14998731,13617339,15987180,13220253,14341839,12037536,15524559,15260096,12567492,10129283,16118766,8091250,14075310],y1=[15855593,15131094,14208445,15395044,13220003,14605528],M1=[15921904,15197663,14672612,16119025,13880770,12896459],S1=[14672868,13620952,15132127,12832208,14211280,12175051,15329766],dp=[[62,64,70],[78,74,72],[96,92,90],[58,62,66],[104,84,74]];function w1(t){let e=Object.keys(Ph).length,n=new Uint8Array(16*e);Object.values(Ph).forEach((a,r)=>{n.set(a[0],r*16),n.set(a[1],r*16+8)});let i=new mn(n,16,e,or,pn);i.internalFormat="R8UI",i.unpackAlignment=1,i.needsUpdate=!0;let s=new be({vertexColors:!0,roughness:0.85});return s.onBeforeCompile=(a)=>{Object.assign(a.uniforms,{tF:{value:t.fac},tS:{value:i}},le),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aUv;attribute vec4 aS;varying vec2 vU;flat varying vec4 vS;varying float vH;varying vec2 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aUv;vS=aS;vH=position.y;vL=position.xz+normal.xz*2.2;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;precision highp usampler2D;varying vec2 vU;flat varying vec4 vS;varying float vH;uniform sampler2DArray tF;uniform usampler2D tS;uniform float uNight;uniform sampler2D tLight;uniform vec4 uLR;varying vec2 vL;float gG,gE;vec3 gC;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}`).replace("#include <color_fragment>",`
vec2 cell=floor(vU);cell.y=min(cell.y,vS.w-1.);vec2 f=vU-cell;f=clamp(f,0.,1.);float h=h31(vec3(cell,vS.y*77.));int slot=int(h*8.);
int lay=int(texelFetch(tS,ivec2(slot+(cell.y>=1.?8:0),int(vS.x+.5)),0).r);
vec4 fc=textureGrad(tF,vec3(f.x,1.-f.y,float(lay)),dFdx(vU),-dFdy(vU));
float fw=max(fwidth(vU.x),fwidth(vU.y));vec3 tint=vColor.rgb;
// 住宅の貼り分け（濃い色の帯）
if(vS.x<1.5){float ac=step(.70,h31(vec3(cell.x,3.,vS.y*31.)))*step(.45,vS.y);tint=mix(tint,vec3(.10,.085,.075)+tint*.10,ac);}
float fixedc=smoothstep(.1,.45,fc.a);gG=smoothstep(.6,.95,fc.a);vec3 alb=fc.rgb;float grime=.93+.07*h31(vec3(floor(vU*4.),vS.y));
diffuseColor.rgb=mix(alb*tint*1.06*grime,alb,fixedc);
float lit=step(h31(vec3(cell+5.,vS.y*13.)),vS.z);gE=gG*lit*uNight;gC=mix(vec3(1.,.72,.42),vec3(.95,.95,1.),step(.62,h31(vec3(cell.yx,vS.y*5.))));gC*=(.35+.9*dot(alb,vec3(.33)))*(.75+.5*(1.-f.y));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86,.07,gG);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gC*gE*1.5;if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vL-uLR.xy)/uLR.zw).rgb*uNight*1.5*exp(-max(vU.y-.6,0.)*.55);")},s}function E1(){let t=new be({vertexColors:!0,roughness:0.78});return t.onBeforeCompile=(e)=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aR;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
float fw=fwidth(vR.y)+fwidth(vR.x),k=smoothstep(.22,.03,fw);
if(vR.z<.5){float r=vR.y/.19,rw=floor(r);float e=smoothstep(.16,.0,fract(r));float j=smoothstep(.03,.0,abs(fract(vR.x/.45+hh(vec2(rw,1.))*3.)-.5)-.47+.03);diffuseColor.rgb*=mix(1.,(.9+.2*hh(vec2(rw,floor(vR.x/.45+hh(vec2(rw,1.))*3.))))*(1.-.38*e)*(1.-.12*j),k);}
else if(vR.z<1.5){float j=smoothstep(.07,.0,abs(fract(vR.x/.42)-.5)*.42);diffuseColor.rgb*=mix(1.,1.-.32*j+.14*smoothstep(.0,.05,abs(fract(vR.x/.42+.08)-.5)*.42)*0.,k);}
else if(vR.z<2.5){vec2 q=vec2(vR.x/.29,vR.y/.27);float w=.62+.38*abs(sin(q.x*3.14159));float e=smoothstep(.2,.0,fract(q.y));diffuseColor.rgb*=mix(.85,w*(1.-.35*e),k);}
else if(vR.z<3.5){vec2 q=vec2(vR.x/1.0,vR.y/1.6);vec2 g=abs(fract(q)-.5);float e=smoothstep(.475,.49,max(g.x,g.y));vec2 c=abs(fract(q*vec2(6.,10.))-.5);diffuseColor.rgb=mix(vec3(.012,.02,.05)*(1.+.8*smoothstep(.44,.5,max(c.x,c.y))),vec3(.35),e);}
else{float n=hh(floor(vR.xy*1.3))*.05+hh(floor(vR.xy*7.))*.04;diffuseColor.rgb*=.94+n;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vR.z>2.5&&vR.z<3.5?.12:vR.z>.5&&vR.z<1.5?.5:.82;")},t}var T1=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function A1(t,e){let n=t.length,i=[];for(let s=0;s<n;s++){let a=t[(s+n-1)%n],r=t[s],o=t[(s+1)%n],l=r[0]-a[0],u=r[1]-a[1],h=o[0]-r[0],f=o[1]-r[1],c=Math.hypot(l,u)||1,g=Math.hypot(h,f)||1,m=[u/c,-l/c],_=[f/g,-h/g],d=m[0]+_[0],p=m[1]+_[1],x=d*d+p*p,v=x>0.2?2/x:1;i.push([r[0]+d*e*Math.min(v,1.6),r[1]+p*e*Math.min(v,1.6)])}return i}function R1(t,e){let n=0,i=0;for(let b=0;b<t.length;b++){let T=t[b],U=t[(b+1)%t.length],z=U[0]-T[0],y=U[1]-T[1],C=Math.hypot(z,y),P=Math.atan2(y,z)*4;n+=C*Math.cos(P),i+=C*Math.sin(P)}let s=Math.atan2(i,n)/4,a=Math.cos(s),r=Math.sin(s),o=t.map((b)=>[b[0]*a+b[1]*r,-b[0]*r+b[1]*a]),l=1e9,u=-1e9,h=1e9,f=-1e9;for(let b of o)l=Math.min(l,b[0]),u=Math.max(u,b[0]),h=Math.min(h,b[1]),f=Math.max(f,b[1]);let c=u-l,g=f-h,m=[],_=(b,T,U,z)=>{let y=(b+T)/2,C=(U+z)/2;m.push({x:y*a-C*r,z:y*r+C*a,w:T-b,d:z-U,a:s,u0:b,u1:T,v0:U,v1:z})};if(e/(c*g)>0.9)return _(l,u,h,f),{R:m,cover:1};let d=Math.max(0.35,Math.max(c,g)/44),p=Math.ceil(c/d),x=Math.ceil(g/d),v=new Uint8Array(p*x);for(let b=0;b<x;b++)for(let T=0;T<p;T++)v[b*p+T]=Cs(l+(T+0.5)*d,h+(b+0.5)*d,o)?1:0;let S=0,w=0;for(let b of v)S+=b;let R=v.slice();for(let b=0;b<3;b++){let T=new Int32Array(p+1),U=0,z=null;for(let N=0;N<x;N++){for(let M=0;M<p;M++)T[M]=v[N*p+M]?T[M]+1:0;let I=[];for(let M=0;M<=p;M++){let E=M<p?T[M]:0,A=M;while(I.length&&I.at(-1)[1]>=E){let[D,F]=I.pop(),G=F*(M-D);if(G>U)U=G,z=[D,M,N-F+1,N+1];A=D}I.push([A,E])}}if(!z||U<S*0.09||(z[1]-z[0])*d<1.8||(z[3]-z[2])*d<1.8)break;w+=U;for(let N=z[2];N<z[3];N++)for(let I=z[0];I<z[1];I++)v[N*p+I]=0;let[y,C,P,L]=z;if(b){let N=(A,D,F,G)=>{for(let B=F;B<G;B++)for(let X=A;X<D;X++)if(X<0||B<0||X>=p||B>=x||!R[B*p+X])return!1;return!0},I=m[0],M=Math.round((I.u1-I.u0)/2/d),E=Math.round((I.v1-I.v0)/2/d);if(l+y*d>=I.u1-d)for(let A=0;A<M&&N(y-1,y,P,L);A++)y--;else if(l+C*d<=I.u0+d)for(let A=0;A<M&&N(C,C+1,P,L);A++)C++;else if(h+P*d>=I.v1-d)for(let A=0;A<E&&N(y,C,P-1,P);A++)P--;else if(h+L*d<=I.v0+d)for(let A=0;A<E&&N(y,C,L,L+1);A++)L++}_(l+y*d,Math.min(u,l+C*d),h+P*d,Math.min(f,h+L*d))}return{R:m,cover:w/S}}function pp(t,e,n){let i=K.b,s=[],a=w1(e),r=E1(),o=new Map,u=new Oe;t.add(u),K.wallMat=a,K.roofMat=r;let h=(d,p)=>{let x=Math.floor(d/330)+","+Math.floor(p/330),v=o.get(x);if(!v)v={w:new Ce({aUv:2,aS:4}),r:new Ce({aR:3}),p:[new Ce({uv:2}),new Ce({uv:2}),new Ce({uv:2}),new Ce({uv:2})],ws:[],rs:[],ps:[[],[],[],[]]},o.set(x,v);return v},f=K.map.region,c=K.map.parkb||[];for(let d=0;d<i.length;d++){let p=i[d],x=p.r,v=x.length,S=0;p.cx=0,p.cz=0;for(let ot=0;ot<v;ot++){let Mt=x[ot],Et=x[(ot+1)%v];S+=Mt[0]*Et[1]-Et[0]*Mt[1],p.cx+=Mt[0]/v,p.cz+=Mt[1]/v}S=Math.abs(S)/2,p.a=S,p.gy=p.g,p.top=p.g+p.h;let w=n(p);if(w===!0){p.hide=!0;continue}let R=h(p.cx,p.cz),{w:b,r:T}=R,U=je(d*7919+13),z=U(),y=p.h,C=p.g-0.5,P=p.use;R.ws.push(b.count,d),R.rs.push(T.count,d);let L=w||null;if(!L&&c.some((ot)=>Math.hypot(ot[0]-p.cx,ot[1]-p.cz)<14&&S>300))L="deck";if(!L)if(S<=26||y<2.6)L="shed";else if([0,3,14].includes(P)&&S<300&&y<11.5)L="house";else if(P===2&&S<170&&y<10.5)L="house";else if(P===1||P===2&&(p.st>=4||y>12))L=y<9.2&&S<420?"aptL":"apt";else if(P===7)L="hotel";else if(P===13)L=y<5.5?"green":"factory";else if(P===8)L=S>420?"school":S<230&&y<8?"house":"office";else if(P===6||P===9||P===5)L="office";else if(P===4||P===2)L="shop";else if(S>3500&&y>12)L="logi";else if(P===14)L=S<420&&y>7?"office":S>600?"shop":"house";else L="factory";p.kind=L;let N=(ot)=>ci(ot[U()*ot.length|0]),I=L==="house"||L==="shed"?N(_1):L==="aptL"||L==="apt"||L==="hotel"?N(y1):L==="factory"||L==="logi"?N(S1):L==="school"?ci(15328472):L==="mall"?ci(14469038):L==="deck"?ci(14605526):L==="sta"?ci(15790318):N(M1);if(p.wall)I=ci(p.wall);let M=p.isNew?dp[U()*5|0]:p.rc;if(L==="house"&&!p.isNew){if((M[0]+M[1]+M[2])/3>175)M=M.map((Mt)=>Mt*0.8);if(M[1]>M[0]*1.15&&M[1]>M[2]*1.1)M=dp[U()*5|0]}let E=Rs(M[0],M[1],M[2]).map((ot)=>Lt(ot*1.02,0.012,0.8)),A=L==="house"||L==="aptL"&&U()<0.75||L==="shed"&&S>12&&y>2.4&&U()<0.4,D=y,F=null,G=0,B=0;if(A){if(F=R1(x,S),F.cover<0.66||!F.R.length||Math.min(F.R[0].w,F.R[0].d)<2.2)F=null;if(F){let ot=U();if(G=ot<0.42?0:ot<0.78?1:2,S>170)G=ot<0.5?0:1;B=G===2?0.14+U()*0.14:0.36+U()*0.2;let Mt=Math.min(F.R[0].w,F.R[0].d),Et=G===2?Mt*B:Mt/2*B,Nt=Math.max(0.5,Math.min(2.7,y-2.5));if(Et>Nt)B*=Nt/Et,Et=Nt;D=y-Et}}let X={house:"house",shed:P===13?"green":"blank",aptL:"house",apt:"aptE",hotel:"hotel",green:"green",factory:"factory",school:"school",office:"office",shop:"shop",logi:"logi",mall:"mall",deck:"deck",sta:"sta",staP:"staP"}[L],j=p.st||Math.max(1,Math.round(y/3.1)),J=D/j;if(J<2.35)j=Math.max(1,Math.round(D/2.7));if(J>4.6&&!["shop","factory","logi","mall","sta","green"].includes(L))j=Math.max(1,Math.round(D/3.4));if(L==="logi")j=Math.max(2,Math.round(y/6.5));if(L==="mall")j=3;if(L==="sta")j=3;if(L==="shed"||L==="green")j=1;let et={house:2.7,aptL:2.9,apt:3.3,hotel:3,factory:4.6,school:4.2,logi:6,mall:5.5,deck:6,sta:4.4,staP:4.4,office:3.3,shop:3.4,shed:2.7,green:3}[L],gt={house:0.42,aptL:0.5,apt:0.56,hotel:0.5,shop:0.85,office:0.55,school:0.12,mall:0.95,sta:0.95,deck:0.6}[L]??0.22,St=!F&&S>45&&y>4&&!["green","shed"].includes(L),ut=St?y:D,rt=-1,V=0;for(let ot=0;ot<v;ot++){let Mt=x[ot],Et=x[(ot+1)%v],Nt=Et[0]-Mt[0],kt=Et[1]-Mt[1],Ft=Math.hypot(Nt,kt),Zt=Nt/Ft;if(Ft*(Zt+0.25)>V)V=Ft*(Zt+0.25),rt=ot}b.col=I;let ht=0;for(let ot=0;ot<v;ot++){let Mt=x[ot],Et=x[(ot+1)%v],Nt=Et[0]-Mt[0],kt=Et[1]-Mt[1],Ft=Math.hypot(Nt,kt);if(Ft<0.02)continue;let Zt=-kt/Ft,Xt=Nt/Ft,q=X;if(L==="apt")q=Ft<3.2?"aptE":Xt>0.35||Xt>-0.25&&Zt>0.75&&Ft>14?"aptS":Xt<-0.35&&Ft>8?"aptN":"aptE";if((L==="house"||L==="aptL")&&Xt<-0.2)q="houseB";if(L==="shop"&&ot!==rt&&Ft<60&&U()<0.55)q="shopB";if(L==="office"&&Ft<7)q="panel";if(L==="sta"&&Ft<10)q="staP";if(Ft<1.5)q=L==="apt"?"aptE":L==="sta"||L==="mall"?"staP":L==="factory"?"factory":"blank";let fe=Ft<1.5?Ft/et:Math.max(1,Math.round(Ft/et)),Z=Ft<1.5?0.02:0,nt=[wr[q],(z*91+ot*0.137)%1,gt,j];nt[1]=q==="house"||q==="houseB"?z:nt[1],b.cur.aS=nt;let st=-0.5/(ut/j),xt=p.g-0.5;if(b.quad([Mt[0],xt,Mt[1]],[Et[0],xt,Et[1]],[Et[0],p.g+ut,Et[1]],[Mt[0],p.g+ut,Mt[1]],[{aUv:[Z,st]},{aUv:[Z+fe,st]},{aUv:[Z+fe,j]},{aUv:[Z,j]}]),ht+=Ft,L==="apt"&&q==="aptS"&&Ft>4.5||L==="aptL"&&Xt>0.5&&Ft>5||L==="house"&&ot===rt&&Ft>6&&j>=2&&U()<0.5){let it=L==="apt"?1.55:L==="aptL"?1.2:1,Tt=ut/j,At=Math.atan2(kt,Nt),H=L!=="house",k=H?Ft-0.1:Math.min(4.2,Ft*0.5),Y=H?0:(U()-0.5)*(Ft-k)*0.8,lt=(Mt[0]+Et[0])/2+Nt/Ft*Y,mt=(Mt[1]+Et[1])/2+kt/Ft*Y;b.cur.aUv=[0.2,0.2],b.cur.aS=[wr.panel,z,0,9];let yt=L==="apt"?y>25?U()<0.85:U()<0.45:U()<0.2;for(let _t=L==="apt"&&y>25?1:1;_t<j;_t++){let at=p.g+_t*Tt;if(b.col=[I[0]*0.92,I[1]*0.92,I[2]*0.92],b.box(lt+Zt*it/2,at-0.2,mt+Xt*it/2,k,0.2,it,At,!0),b.col=yt?[0.46,0.58,0.55]:_t<3&&y>30?[0.3,0.38,0.47]:I,b.box(lt+Zt*(it-0.06),at,mt+Xt*(it-0.06),k,1.12,0.08,At),b.box(lt-Nt/Ft*(k/2-0.04)+Zt*it/2,at,mt-kt/Ft*(k/2-0.04)+Xt*it/2,0.08,1.12,it,At),b.box(lt+Nt/Ft*(k/2-0.04)+Zt*it/2,at,mt+kt/Ft*(k/2-0.04)+Xt*it/2,0.08,1.12,it,At),yt)b.col=[0.8,0.8,0.8],b.box(lt+Zt*(it-0.06),at+1.12,mt+Xt*(it-0.06),k,0.06,0.1,At)}if(L==="apt"){b.col=I;let _t=Math.max(1,Math.round(Ft/7));for(let at=0;at<=_t;at++){let dt=-Ft/2+0.15+(Ft-0.3)*at/_t;b.box(lt+Nt/Ft*dt+Zt*it*0.5,p.g,mt+kt/Ft*dt+Xt*it*0.5,0.28,ut,it+0.05,At)}b.col=[I[0]*0.92,I[1]*0.92,I[2]*0.92],b.box(lt+Zt*it/2,p.g+ut-0.18,mt+Xt*it/2,k,0.18,it,At,!0)}b.col=I}if(L==="shop"&&ot===rt&&Ft>6){b.cur.aUv=[0.2,0.2],b.cur.aS=[wr.panel,z,0,9];let it=[13120812,2056104,15305498,2850122,3355443,11542332,1269132];b.col=ci(it[U()*it.length|0]);let Tt=Math.atan2(kt,Nt);b.box((Mt[0]+Et[0])/2+Zt*0.15,p.g+Math.min(ut-1.1,3.5),(Mt[1]+Et[1])/2+Xt*0.15,Ft*0.96,0.95,0.3,Tt,!0),b.col=I}}let ct=p.g+(St?y-0.65:D);if(!F){let ot=Oi.triangulateShape(x.map((Xt)=>new Kt(Xt[0],Xt[1])),[]),Mt=S>160&&y<27&&!p.isNew&&L!=="green",Et=St?A1(x,0.22):x,Nt=p.cx<(f.x0+f.x1)/2?0:1,kt=p.cz<(f.z0+f.z1)/2?0:1,Ft=Mt?R.p[kt*2+Nt]:T;if(Mt)R.ps[kt*2+Nt].push(Ft.count,d);Ft.col=Mt?[1,1,1]:L==="green"?[0.62,0.68,0.64]:E;let Zt=Ft.count;for(let Xt of Et)Ft.v(Xt[0],ct,Xt[1],0,1,0,Mt?{uv:[(Xt[0]-f.x0)/(f.x1-f.x0)*2-Nt,(Xt[1]-f.z0)/(f.z1-f.z0)*2-kt]}:{aR:[Xt[0],Xt[1],4]});for(let Xt of ot){let[q,fe,Z]=Xt;if(T1(x[q],x[fe],x[Z])>0)Ft.i.push(Zt+q,Zt+Z,Zt+fe);else Ft.i.push(Zt+q,Zt+fe,Zt+Z)}if(St){b.cur.aUv=[0.2,0.2],b.cur.aS=[wr.panel,z,0,9],b.col=[I[0]*0.9,I[1]*0.9,I[2]*0.9];let Xt=p.g+y;for(let q=0;q<v;q++){let fe=(q+1)%v,Z=x[q],nt=x[fe],st=Et[fe],xt=Et[q];b.quad([Z[0],Xt,Z[1]],[nt[0],Xt,nt[1]],[st[0],Xt,st[1]],[xt[0],Xt,xt[1]]),b.quad([st[0],ct,st[1]],[xt[0],ct,xt[1]],[xt[0],Xt,xt[1]],[st[0],Xt,st[1]])}if((L==="apt"||L==="hotel")&&S>90&&y>11){b.col=[0.62,0.62,0.6];let q=1+(U()*3|0);for(let fe=0;fe<q;fe++){let Z=[p.cx+(U()-0.5)*5,p.cz+(U()-0.5)*5];if(Cs(Z[0],Z[1],x))b.box(Z[0],ct,Z[1],1.6+U()*2,1.1+U()*1.4,1.4+U()*1.5,Math.atan2(x[1][1]-x[0][1],x[1][0]-x[0][0]))}}}}else{let ot=p.use===0&&S>130&&U()<0.5?2:U()<0.72?0:1,Mt=G!==2&&U()<0.2;F.R.forEach((Et,Nt)=>{let kt=Et.w>=Et.d,Ft=kt?Et.w:Et.d,Zt=kt?Et.d:Et.w,Xt=Et.a+(kt?0:Math.PI/2),q=Math.cos(Xt),fe=Math.sin(Xt),Z=(Rt,Pt,Ot)=>[Et.x+Rt*q-Ot*fe,p.g+Pt,Et.z+Rt*fe+Ot*q],nt=L==="shed"?0.15:0.42,st=0.16,xt=Ft/2,it=Zt/2;T.col=E;let Tt=(Rt,Pt)=>{let Ot=(Dt)=>({aR:[Dt[0],Dt[1],ot]});T.quad(Rt[0],Rt[1],Rt[2],Rt[3],Pt.map(Ot))},At=(Rt)=>[Rt[0],Rt[1]-0.16,Rt[2]],H=(Rt)=>{let Pt=T.col;T.col=[Pt[0]*0.55+0.05,Pt[1]*0.55+0.05,Pt[2]*0.55+0.05],T.cur.aR=[0,0,9];for(let Ot=0;Ot<Rt.length;Ot++){let Dt=Rt[Ot],de=Rt[(Ot+1)%Rt.length];T.quad(At(Dt),At(de),de,Dt)}T.col=[0.55,0.53,0.5],T.col=Pt};if(b.cur.aUv=[0.2,0.2],b.cur.aS=[wr.blank,0,0,9],b.col=I,G===2){let Rt=Zt*B,Pt=D-nt*B,Ot=D+Rt+nt*B,Dt=Math.sin(Xt)*0+Math.cos(Xt)>=0?1:-1,de=Z(-xt-nt,Dt>0?Ot:Pt,-it-nt),jt=Z(xt+nt,Dt>0?Ot:Pt,-it-nt),zt=Z(xt+nt,Dt>0?Pt:Ot,it+nt),pe=Z(-xt-nt,Dt>0?Pt:Ot,it+nt);Tt([pe,zt,jt,de],[[0,Zt],[Ft,Zt],[Ft,0],[0,0]]),H([pe,zt,jt,de]);let Fe=-Dt*it,fn=Dt*it,fi=D+Rt-0.1,es=[Z(-xt,D,Fe),Z(xt,D,Fe),Z(xt,fi,Fe),Z(-xt,fi,Fe)];if(Dt>0)b.quad(es[1],es[0],es[3],es[2]);else b.quad(...es);for(let ns of[-1,1]){let Ba=Z(ns*xt,D,fn),di=Z(ns*xt,D,Fe),qs=Z(ns*xt,fi,Fe);if(ns*Dt>0)b.tri(Ba,di,qs);else b.tri(di,Ba,qs)}return}let k=it*B,Y=D-nt*B,lt=D+k,mt=G===1&&Ft>Zt*0.9&&Nt===0,yt=mt?Math.max(0,xt-it):xt+nt*0.7,_t=it+nt,at=mt?xt+nt:xt+nt*0.7,dt=Math.hypot(_t,k+nt*B),Ct=Z(-at,Y,_t),qt=Z(at,Y,_t),W=Z(at,Y,-_t),bt=Z(-at,Y,-_t),wt=Z(-yt,lt,0),Ut=Z(yt,lt,0);if(Tt([Ct,qt,Ut,wt],[[-at,dt],[at,dt],[yt,0],[-yt,0]]),Tt([W,bt,wt,Ut],[[-at,dt],[at,dt],[yt,0],[-yt,0]]),mt)T.tri(qt,W,Ut,[{aR:[-_t,dt,ot]},{aR:[_t,dt,ot]},{aR:[0,0,ot]}]),T.tri(bt,Ct,wt,[{aR:[-_t,dt,ot]},{aR:[_t,dt,ot]},{aR:[0,0,ot]}]),H([Ct,qt,W,bt]);else{H([Ct,qt,Ut,wt].slice(0,2).concat([W,bt]));let Rt=T.col;T.col=[0.62,0.6,0.57],T.cur.aR=[0,0,9];for(let Pt of[[qt,Ut,W],[bt,wt,Ct]])T.quad(At(Pt[0]),At(Pt[1]),Pt[1],Pt[0]),T.quad(At(Pt[1]),At(Pt[2]),Pt[2],Pt[1]);T.col=Rt,b.tri(Z(xt,D,it),Z(xt,D,-it),Z(xt,lt-0.12,0)),b.tri(Z(-xt,D,-it),Z(-xt,D,it),Z(-xt,lt-0.12,0))}if(T.col=[0.5,0.48,0.45],T.cur.aR=[0,0,9],T.quad(At(bt),At(W),At(qt),At(Ct)),T.col=E,Mt&&Nt===0&&Ft>6){let Rt=Math.cos(Xt)>=0?1:-1,Pt=Math.min(mt?yt*2+1.2:Ft-1.6,7),Ot=(pe)=>[_t*pe,Y+(lt-Y)*(1-pe)+0.1],[Dt,de]=Ot(0.86),[jt,zt]=Ot(0.18);if(Pt>2.5){let pe=Pt/2,Fe=[Z(-pe*Rt,de,Dt*Rt),Z(pe*Rt,de,Dt*Rt),Z(pe*Rt,zt,jt*Rt),Z(-pe*Rt,zt,jt*Rt)],fn=dt*0.68;T.quad(...Fe,[[0,0],[Pt,0],[Pt,fn],[0,fn]].map((fi)=>({aR:[Math.round(Pt)/Pt*fi[0],fi[1],3]})))}}})}b.cur.aUv=[0,0]}let g=e.g.map((d)=>{let p=new be({map:d,roughness:0.9});return p.onBeforeCompile=(x)=>{x.fragmentShader=x.fragmentShader.replace("#include <map_fragment>","vec3 pc=texture2D(map,vMapUv).rgb*vec3(1.10,1.02,.86);float pl=dot(pc,vec3(.3,.59,.11));float bs=smoothstep(.10,.55,(pc.b-pc.r)/(pl+.01))*smoothstep(.16,.03,pl);pc=mix(pc,vec3(.17,.17,.165)+pl*.9,bs*.62);pc=mix(pc,vec3(pl),.25);diffuseColor.rgb*=pc;")},p});for(let d of o.values()){let p=(x,v,S)=>{if(!x.i.length)return;let w=new ne(x.geo(),v);w.castShadow=w.receiveShadow=!0,w.matrixAutoUpdate=!1,w.userData.idx=S,u.add(w),s.push(w)};p(d.w,a,d.ws),p(d.r,r,d.rs),d.p.forEach((x,v)=>p(x,g[v],d.ps[v]))}let m=24,_=new Map;return i.forEach((d,p)=>{if(d.hide&&!d.solid)return;let x=1e9,v=-1e9,S=1e9,w=-1e9;for(let R of d.r)x=Math.min(x,R[0]),v=Math.max(v,R[0]),S=Math.min(S,R[1]),w=Math.max(w,R[1]);for(let R=Math.floor(x/m);R<=Math.floor(v/m);R++)for(let b=Math.floor(S/m);b<=Math.floor(w/m);b++){let T=R+","+b;if(!_.has(T))_.set(T,[]);_.get(T).push(p)}}),K.hit=(d,p)=>{for(let x of _.get(Math.floor(d/m)+","+Math.floor(p/m))||[])if(Cs(d,p,i[x].r))return i[x];return null},K.blocks=(d,p,x)=>{let v=new Set;for(let S=Math.floor((d-x)/m);S<=Math.floor((d+x)/m);S++)for(let w=Math.floor((p-x)/m);w<=Math.floor((p+x)/m);w++)for(let R of _.get(S+","+w)||[])v.add(i[R]);return[...v]},K.extraPick=[],K.pick=(d)=>{let p=d.intersectObjects([...s,...K.extraPick],!1)[0];if(!p)return null;if(p.object.userData.b)return{b:p.object.userData.b,i:-1,p:p.point};let x=p.object.userData.idx,v=p.face.a,S=-1;for(let w=0;w<x.length;w+=2){if(x[w]>v)break;S=x[w+1]}return S<0?null:{b:i[S],i:S,p:p.point}},{grp:u,list:s}}var Ps=(t)=>new be({vertexColors:!0,roughness:0.85,...t}),ac=(t,e)=>{let n=t[Math.max(0,e-1)],i=t[Math.min(t.length-1,e+1)],s=Math.hypot(i[0]-n[0],i[1]-n[1])||1;return[(i[0]-n[0])/s,(i[1]-n[1])/s]},gp=(t,e,n,i)=>{let s=new ys({color:t,transparent:!0,opacity:e,depthWrite:!1});return s.customProgramCacheKey=()=>"wire"+n+"_"+i,s.onBeforeCompile=(a)=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying float vZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vZ=-mvPosition.z;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vZ;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a*=smoothstep(${i.toFixed(1)},${n.toFixed(1)},vZ);`)},s},Ta=(t,e,n,i=420)=>{let s=new Map;return{at(a,r){let o=Math.floor(a/i)+","+Math.floor(r/i);if(!s.has(o))s.set(o,new Ce(n));return s.get(o)},done(a={}){let r=[];for(let o of s.values()){if(!o.i.length)continue;let l=new ne(o.geo(),e);l.castShadow=a.cast!==!1,l.receiveShadow=!0,l.matrixAutoUpdate=!1,t.add(l),r.push(l)}return r}}};function C1(){let t=(r)=>Math.round(r[0]*2)+","+Math.round(r[1]*2),e=new Map,n=new Set,i=new Map,s=(r)=>{let o=t(r);if(!e.has(o))e.set(o,{p:[],to:[]});return e.get(o).p.push(r),o};for(let r of K.map.roads)if(r.b)r.p.forEach((o,l)=>{let u=s(o);if(l){let h=r.p[l-1],f=t(h),c=Math.hypot(o[0]-h[0],o[1]-h[1]);e.get(u).to.push([f,c]),e.get(f).to.push([u,c])}});for(let r of K.map.roads)if(!r.b)for(let o of r.p)n.add(t(o));let a=[...e].filter(([r,o])=>n.has(r)&&(o.to.length===1||o.p.some((l)=>K.map.roads.some((u)=>u.b&&(u.p[0]===l||u.p.at(-1)===l))))).map(([r])=>r);for(let r of a){let o=new Map([[r,0]]),l=[r],u=1e9;while(l.length){let g=l.shift(),m=o.get(g);if(m>90)continue;for(let[_,d]of e.get(g).to)if(m+d<(o.get(_)??1e9)){if(o.set(_,m+d),l.push(_),a.includes(_))u=Math.min(u,m+d)}}let h=e.get(r).p[0],f=h[2]+0.07-oe(h[0],h[1]);if(f<0.06)continue;let c=Math.min(Math.max(8,f/0.075),u*0.45);for(let[g,m]of o)if(m<c)i.set(g,Math.max(i.get(g)||0,f*(1-m/c)))}for(let[r,o]of i)for(let l of e.get(r).p)l[2]=Math.max(l[2]-o,oe(l[0],l[1])-0.07)}function xp(t,e){C1();let n=Ta(t,Ps({roughness:0.9})),i=Ta(t,cp(e));K.decks=[];let s=[0.42,0.415,0.4],a=new Map,r=(l,u,h)=>{let f=(u[0]+h[0])/2,c=(u[2]+h[2])/2,g=(u[1]+h[1])/2;if(g-oe(f,c)<0.3&&K.inRoad?.(f,c))return!0;for(let m of a.get(Math.floor(f/40)+","+Math.floor(c/40))||[]){if(m[7]===l)continue;let _=m[2]-m[0],d=m[3]-m[1],p=_*_+d*d,x=((f-m[0])*_+(c-m[1])*d)/p;if(x<0||x>1||Math.abs((f-m[0])*d-(c-m[1])*_)/Math.sqrt(p)>m[6]+0.1)continue;if(Math.abs(m[4]+(m[5]-m[4])*x-g)<1.3)return!0}return!1},o=(l)=>{let u=l.m&&l.w>3.5&&l.m.w[1]-l.m.w[0]>l.w*0.6?l.m.w:null,h=u?(u[0]+u[1])/2:0;return{w:u?u[1]-u[0]+0.7:l.w+(l.w>4?0.8:0),Q:l.p.map((f,c)=>{let[g,m]=ac(l.p,c);return{x:f[0]-m*h,y:f[2]+0.12,z:f[1]+g*h,nx:m,nz:-g}})}};for(let l of K.map.roads)if(l.b){let{w:u,Q:h}=l.dk=o(l);for(let f=1;f<h.length;f++){let c=h[f-1],g=h[f],m=u/2,_=[c.x,c.z,g.x,g.z,c.y,g.y,m,l];if(K.decks.push(_),l.w>3.5)for(let d=Math.floor((Math.min(c.x,g.x)-m)/40);d<=Math.floor((Math.max(c.x,g.x)+m)/40);d++)for(let p=Math.floor((Math.min(c.z,g.z)-m)/40);p<=Math.floor((Math.max(c.z,g.z)+m)/40);p++){let x=d+","+p;if(!a.has(x))a.set(x,[]);a.get(x).push(_)}}}for(let l of K.map.roads){if(!l.b)continue;let{w:u,Q:h}=l.dk,f=l.p,c=f.length,g=l.w<=3.5,m=g?0.45:1,_=n.at(f[c>>1][0],f[c>>1][1]),d=(x,v,S)=>[x.x+x.nx*v,x.y+S,x.z+x.nz*v];for(let x=0;x<c-1;x++){let v=h[x],S=h[x+1],w=u/2;if(g)_.col=[0.34,0.33,0.31],_.quad(d(v,-w,0),d(S,-w,0),d(S,w,0),d(v,w,0));else i.at(f[c>>1][0],f[c>>1][1]).quad(d(v,-w,0),d(S,-w,0),d(S,w,0),d(v,w,0));_.col=s,_.quad(d(v,w,-m),d(v,w,0),d(S,w,0),d(S,w,-m)),_.quad(d(S,-w,-m),d(S,-w,0),d(v,-w,0),d(v,-w,-m)),_.quad(d(v,-w,-m),d(S,-w,-m),d(S,w,-m),d(v,w,-m)),_.quad(d(v,w,-m),d(S,w,-m),d(S,-w,-m),d(v,-w,-m));for(let R of[-1,1]){if(!g&&r(l,d(v,R*(w+0.05),0),d(S,R*(w+0.05),0)))continue;let b=g?1.15:0.95,T=R*w,U=R*(w-0.22);_.col=g?[0.5,0.56,0.58]:s;let z=d(v,T,-0.1),y=d(S,T,-0.1),C=d(S,T,b),P=d(v,T,b),L=d(v,U,0),N=d(S,U,0),I=d(S,U,b),M=d(v,U,b);if(R>0)_.quad(z,P,C,y),_.quad(N,I,M,L),_.quad(M,I,C,P);else _.quad(y,C,P,z),_.quad(L,M,I,N),_.quad(P,C,I,M)}}let p=14;for(let x=1;x<c-1;x++){p+=Math.hypot(f[x][0]-f[x-1][0],f[x][1]-f[x-1][1]);let v=oe(f[x][0],f[x][1]);if(p>24&&h[x].y-v>2.6){if(K.map.rails.some((T)=>T.p.some((U)=>Math.hypot(U[0]-f[x][0],U[1]-f[x][1])<4)))continue;p=0;let[w,R]=ac(f,x),b=Math.atan2(R,w);if(_.col=[0.4,0.395,0.38],g)_.cyl(f[x][0],v-0.5,f[x][1],0.35,h[x].y-v-m+0.5,10);else _.box(f[x][0],v-0.5,f[x][1],1.5,h[x].y-v-m+0.5-0.8,Math.min(u*0.5,4.5),b),_.box(f[x][0],h[x].y-m-0.85,f[x][1],1.9,0.9,u*0.92,b,!0)}}}n.done(),i.done(),lp(t),K.deckAt=(l,u,h)=>{let f=null;for(let c of K.decks){let g=c[2]-c[0],m=c[3]-c[1],_=g*g+m*m,d=((l-c[0])*g+(u-c[1])*m)/_;if(d<0||d>1)continue;if(Math.abs((l-c[0])*m-(u-c[1])*g)/Math.sqrt(_)>c[6])continue;let x=c[4]+(c[5]-c[4])*d;if(Math.abs(x-h)<1.6&&(f===null||x>f))f=x}return f}}var Er=(t,e)=>oe(t,e)+0.32-(K.trenchDepth?K.trenchDepth(t,e):0);function bp(t){let e=Ta(t,Ps({roughness:0.5,metalness:0.5}),{},500),n=Ta(t,Ps({roughness:0.95}),{},160);for(let o of K.map.rails){if(o.t&&o.l<-1)continue;let l=o.p,u=0;for(let h=0;h<l.length-1;h++){let f=l[h],c=l[h+1],g=c[0]-f[0],m=c[1]-f[1],_=Math.hypot(g,m);if(_<0.05)continue;let d=g/_,p=m/_,x=e.at(f[0],f[1]),v=n.at(f[0],f[1]),S=Er(f[0],f[1]),w=Er(c[0],c[1]);x.col=[0.34,0.3,0.27];for(let R of[-0.55,0.55])x.bar([f[0]-p*R,S,f[1]+d*R],[c[0]-p*R,w,c[1]+d*R],0.05);v.col=[0.3,0.28,0.25];for(let R=0.7-u%0.7;R<_;R+=0.7){let b=R/_;v.box(f[0]+g*b,S+(w-S)*b-0.24,f[1]+m*b,0.2,0.16,2,Math.atan2(m,g))}u+=_}}e.done({cast:!1});let i=n.done({cast:!1}),s=Ta(t,Ps({roughness:0.5,metalness:0.4}),{},500),a=K.map.rails.filter((o)=>!o.y&&!o.t),r=0;s.at(0,0);for(let o of a)for(let l=1;l<o.p.length;l++){let u=o.p[l-1],h=o.p[l];if(r+=Math.hypot(h[0]-u[0],h[1]-u[1]),r<38)continue;r=0;let f=Math.hypot(h[0]-u[0],h[1]-u[1]),c=(h[0]-u[0])/f,g=(h[1]-u[1])/f,m=Er(h[0],h[1])-0.3,_=s.at(h[0],h[1]);if(K.hit?.(h[0],h[1]))continue;_.col=[0.5,0.55,0.53];let d=(p,x)=>[h[0]-g*p,m+x,h[1]+c*p];_.bar(d(-4.4,0),d(-4.4,6.4),0.13),_.bar(d(4.4,0),d(4.4,6.4),0.13),_.bar(d(-4.4,6.3),d(4.4,6.3),0.1),_.bar(d(-4.4,5.8),d(4.4,5.8),0.07)}return s.done(),(o)=>{let l=o.position;for(let u of i){let h=u.geometry.boundingSphere;u.visible=Math.hypot(h.center.x-l.x,h.center.y-l.y,h.center.z-l.z)-h.radius<330}}}var Ih;function vp(){if(Ih)return Ih;let t=gn(2048,360,(c,g,m)=>{let _=c.createLinearGradient(0,0,0,m);_.addColorStop(0,"#c4c9cc"),_.addColorStop(0.5,"#d6dadc"),_.addColorStop(1,"#a9aeb1"),c.fillStyle=_,c.fillRect(0,0,g,m),c.fillStyle="#00000018";for(let d=10;d<m;d+=26)c.fillRect(0,d,g,2);c.fillStyle="#0f9c9a",c.fillRect(0,26,g,20),c.fillStyle="#1d4c9c",c.fillRect(0,48,g,6),c.fillStyle="#0f9c9a",c.fillRect(0,214,g,18),c.fillStyle="#ffffff",c.fillRect(0,232,g,5);for(let d=0;d<4;d++){let p=g*(d+0.5)/4-74;c.fillStyle="#b4babd",c.fillRect(p,62,148,270),c.fillStyle="#7c8488",c.fillRect(p+73,62,2,270),c.fillRect(p,62,2,270),c.fillRect(p+146,62,2,270),c.fillStyle="#17242c",c.fillRect(p+12,82,52,112),c.fillRect(p+84,82,52,112),c.fillStyle="#0f9c9a",c.fillRect(p,214,148,18)}for(let d=0;d<3;d++){let p=g*(d+1)/4-146;c.fillStyle="#17242c",c.fillRect(p,84,140,100),c.fillRect(p+152,84,140,100)}}),e=gn(512,640,(c,g,m)=>{c.fillStyle="#d2d6d8",c.fillRect(0,0,g,m),c.fillStyle="#0c1216",c.beginPath(),c.moveTo(50,60),c.lineTo(462,60),c.lineTo(486,350),c.lineTo(26,350),c.fill(),c.fillStyle="#0f9c9a",c.fillRect(0,372,g,40),c.fillStyle="#1d4c9c",c.fillRect(0,416,g,12),c.fillStyle="#f7a81b",c.font="bold 40px sans-serif",c.textAlign="center",c.fillText("浦和美園",g/2,104),c.fillStyle="#fffdf0";for(let _ of[66,402])c.fillRect(_,452,44,26);c.fillStyle="#777",c.fillRect(60,560,g-120,60)}),n=new Ce({uv:2}),i=new Ce({uv:2}),s=new Ce,a=19.4,r=1.4,o=1,l=3.7,u=a/2;n.quad([-u,o,r],[u,o,r],[u,l,r],[-u,l,r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),n.quad([u,o,-r],[-u,o,-r],[-u,l,-r],[u,l,-r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),s.col=[0.32,0.33,0.34],s.quad([-u,l,r],[u,l,r],[u,l+0.32,r*0.62],[-u,l+0.32,r*0.62]),s.quad([u,l,-r],[-u,l,-r],[-u,l+0.32,-r*0.62],[u,l+0.32,-r*0.62]),s.quad([-u,l+0.32,r*0.62],[u,l+0.32,r*0.62],[u,l+0.32,-r*0.62],[-u,l+0.32,-r*0.62]),s.col=[0.5,0.5,0.5],s.box(-3.5,l+0.3,0,4,0.32,1.8),s.box(3.5,l+0.3,0,4,0.32,1.8),s.col=[0.07,0.07,0.075],s.box(0,0.45,0,10,0.55,2.2);for(let c of[-6.7,6.7])s.box(c,0.1,0,3.4,0.75,1.9);s.col=[0.45,0.46,0.47],s.quad([-u,o,-r],[-u,o,r],[-u,l+0.2,r],[-u,l+0.2,-r]),s.quad([u,o,r],[u,o,-r],[u,l+0.2,-r],[u,l+0.2,r]),s.quad([-u,o,-r],[u,o,-r],[u,o,r],[-u,o,r]),i.quad([u+0.55,o-0.1,r],[u+0.55,o-0.1,-r],[u+0.2,l+0.25,-r],[u+0.2,l+0.25,r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),i.quad([u,o,r],[u+0.55,o-0.1,r],[u+0.2,l+0.25,r],[u,l,r],[{uv:[0.02,0.55]},{uv:[0.02,0.55]},{uv:[0.02,0.05]},{uv:[0.02,0.05]}]),i.quad([u+0.55,o-0.1,-r],[u,o,-r],[u,l,-r],[u+0.2,l+0.25,-r],[{uv:[0.02,0.55]},{uv:[0.02,0.55]},{uv:[0.02,0.05]},{uv:[0.02,0.05]}]),t.flipY=e.flipY=!1,t.needsUpdate=e.needsUpdate=!0;let h=new be({map:t,roughness:0.32,metalness:0.35,emissiveMap:t,emissive:0}),f=new be({map:e,roughness:0.3,emissiveMap:e,emissive:0});return Ih={side:n.geo(),front:i.geo(),body:s.geo(),ms:h,mf:f,mb:Ps({roughness:0.6})}}function mp(t,e){let n=vp(),i=[];for(let s=0;s<e;s++){let a=new Oe;for(let[r,o]of[[n.side,n.ms],[n.body,n.mb]]){let l=new ne(r,o);l.castShadow=l.receiveShadow=!0,a.add(l)}if(s===0||s===e-1){let r=new ne(n.front,n.mf);if(r.castShadow=!0,s===e-1)r.rotation.y=Math.PI;a.add(r)}t.add(a),i.push(a)}return i}var sc=(t)=>{let e=[0];for(let n=1;n<t.length;n++)e.push(e[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));return{p:t,s:e,L:e.at(-1),at(n){let i=1;while(i<e.length-1&&e[i]<n)i++;let s=(n-e[i-1])/(e[i]-e[i-1]||1),a=t[i-1],r=t[i];return[a[0]+(r[0]-a[0])*s,a[1]+(r[1]-a[1])*s]}}};function _p(t){let e=K.map.rails.filter((u)=>!u.y&&!(u.t&&u.l<-1)).map((u)=>u.p.map((h)=>[h[0],h[1]])),n=(u)=>u[0].toFixed(0)+","+u[1].toFixed(0),i=[];while(e.length){let u=e.shift(),h=!0;while(h){h=!1;for(let f=0;f<e.length;f++){let c=e[f],g=u.at(-1),m=u[0],_=(d,p)=>Math.hypot(d[0]-p[0],d[1]-p[1])<1.2;if(_(c[0],g))u=u.concat(c.slice(1));else if(_(c.at(-1),g))u=u.concat(c.slice().reverse().slice(1));else if(_(c.at(-1),m))u=c.concat(u.slice(1));else if(_(c[0],m))u=c.slice().reverse().concat(u.slice(1));else continue;e.splice(f,1),h=!0;break}}i.push(u)}if(i.sort((u,h)=>sc(h).L-sc(u).L),K.railChains=i,K.trench)for(let u of i.slice(0,2)){let h=u[0][1]>u.at(-1)[1],f=h?u[0]:u.at(-1),c=[f[0]+K.trench.dir[0]*165,f[1]+K.trench.dir[1]*165];if(h)u.unshift(c);else u.push(c)}let s=(u,h,f,c=0)=>u.forEach((g,m)=>{let _=f-m*20,d=h.at(Lt(_+6.7,0,h.L)),p=h.at(Lt(_-6.7,0,h.L)),x=(d[0]+p[0])/2,v=(d[1]+p[1])/2,S=Er(d[0],d[1]),w=Er(p[0],p[1]);g.position.set(x,(S+w)/2-0.1,v),g.rotation.set(0,-Math.atan2(d[1]-p[1],d[0]-p[0]),0),g.rotateZ(Math.atan2(S-w,13.4)),g.visible=_>14&&_<h.L-2}),a=[];i.slice(0,2).forEach((u,h)=>{if(u[0][1]<u.at(-1)[1])u.reverse();let f=sc(u),c=mp(t,6),g=f.L*0.8,m=1e9;for(let _=0;_<f.L;_+=4){let d=f.at(_),p=Math.hypot(d[0]-318,d[1]-517);if(p<m)m=p,g=_+58}a.push({P:f,g:c,stop:g,t:h*70,k:h})});let r=170;K.trains=a;let o=K.map.rails.filter((u)=>u.y==="yard").map((u)=>sc(u.p.map((h)=>[h[0],h[1]]))).filter((u)=>u.L>95).sort((u,h)=>h.L-u.L),l=je(42);return o.slice(0,11).forEach((u,h)=>{if(h%4===3)return;let f=Math.min(6,Math.floor((u.L-24)/20));if(f>2)s(mp(t,f),u,Math.min(u.L-14,f*20+10+l()*12))}),(u)=>{for(let f of a){f.t=(f.t+u)%r;let{t:c,stop:g}=f,m=-140,_,d=(p)=>1-(1-p)*(1-p);if(c<34)_=m+(g-m)*d(c/34);else if(c<74)_=g;else if(c<112){let p=(c-74)/38;_=g+(m-g)*p*p}else _=m;s(f.g,f.P,_)}let h=vp();h.ms.emissive.setScalar(le.uNight.value*0.55),h.mf.emissive.setScalar(le.uNight.value*0.5)}}function yp(t){let e=K.map,n=Ta(t,Ps({roughness:0.8}),{},420),i=new be({color:15658734,emissive:16767392,emissiveIntensity:0}),s=[],a=[],r=je(5),o=[],l=K.street,u=(y,C,P)=>{for(let L of o)if((L[0]-y)**2+(L[1]-C)**2<P*P)return!1;return!0};for(let[y,C,P]of l.lamps){if(K.hit(y,C))continue;o.push([y,C]);let L=rn(y,C),N=n.at(y,C),I=Math.cos(P),M=Math.sin(P),E=(A,D)=>[y+I*A,L+D,C+M*A];N.col=[0.42,0.44,0.44],N.cyl(y,L,C,0.15,0.5,10,0.13),N.cyl(y,L+0.5,C,0.095,7.6,10,0.06),N.bar(E(0,7.95),E(0.5,8.55),0.038),N.bar(E(0.5,8.55),E(1.75,8.82),0.034,0.03),N.col=[0.55,0.57,0.57],N.box(y+I*2.05,L+8.78,C+M*2.05,0.74,0.09,0.27,P,!0),s.push([y+I*2.08,L+8.76,C+M*2.08,P,1])}let h=null,f=-1;for(let[y,C,P,L]of l.poles){if(L!==f)h=null,f=L;if(K.hit(y,C)||!u(y,C,9)){h=null;continue}o.push([y,C]);let N=rn(y,C),I=n.at(y,C),M=Math.cos(P),E=Math.sin(P),A=(F,G,B=0)=>[y+E*F+M*B,N+G,C-M*F+E*B];I.col=[0.39,0.385,0.365],I.cyl(y,N-0.1,C,0.175,11.4,12,0.1),I.col=[0.62,0.43,0.03],I.cyl(y,N+0.55,C,0.18,1.3,12,0.176,!1),I.col=[0.33,0.335,0.33];for(let[F,G]of[[10.75,0.95],[10,0.85]]){I.box(...A(0,F,0.12),0.075,0.075,G*2,P);for(let B of[-G+0.08,-0.12,G-0.08])I.cyl(...A(B,F+0.075,0.12),0.035,0.13,6,0.025)}for(let F=2.6;F<9.6;F+=0.45){let G=Math.round(F/0.45)&1?1:-1;I.bar(A(0,F,G*0.12),A(0,F,G*0.3),0.009)}if(r()<0.38){I.col=[0.5,0.51,0.5],I.cyl(...A(0.46,8.25),0.235,0.86,14),I.col=[0.4,0.41,0.4],I.cyl(...A(0.46,9.11),0.245,0.05,14),I.box(...A(0.2,8.6),0.1,0.08,0.5,P);for(let F of[-0.1,0.1])I.cyl(...A(0.46,9.15,F),0.03,0.16,6,0.02)}if(r()<0.45){I.col=[0.6,0.61,0.61];let F=A(-0.5,5.55);I.bar(A(-0.1,5.4),A(-0.5,5.6),0.02),I.box(F[0],F[1],F[2],0.22,0.07,0.52,P,!0),s.push([F[0],F[1]-0.01,F[2],P+Math.PI/2,0.55])}let D=[A(-0.87,10.96,0.12),A(-0.12,10.96,0.12),A(0.87,10.96,0.12),A(-0.77,10.2,0.12),A(0.77,10.2,0.12),A(0.16,8),A(0.16,7.35),A(0.15,6.9)];if(h&&Math.hypot(h[0][0]-D[0][0],h[0][2]-D[0][2])<48)for(let F=0;F<D.length;F++){let G=h[F],B=D[F],X=F>4?0.75:0.42;for(let J=0;J<6;J++)for(let et of[J/6,(J+1)/6])a.push(G[0]+(B[0]-G[0])*et,G[1]+(B[1]-G[1])*et-X*4*et*(1-et),G[2]+(B[2]-G[2])*et)}h=D}let c=[];K.sigs=[];let g=(y,C,P,L,N)=>{if(K.hit(y,C)||!u(y,C,1.6))return;o.push([y,C]),K.sigs.push([y,C]);let I=rn(y,C),M=n.at(y,C),E=Math.cos(P),A=Math.sin(P),D=-A,F=E;M.col=[0.5,0.51,0.5],M.cyl(y,I,C,0.16,0.35,10,0.14),M.cyl(y,I+0.35,C,0.105,6.15,10,0.085),M.bar([y,I+5.75,C],[y+D*(L+0.5),I+5.95,C+F*(L+0.5)],0.042,0.035),M.bar([y,I+5.2,C],[y+D*(L*0.45),I+5.83,C+F*(L*0.45)],0.022);let G=y+D*L,B=C+F*L,X=Math.atan2(F,D);M.col=[0.44,0.46,0.45],M.box(G-E*0.02,I+5.28,B-A*0.02,1.22,0.42,0.11,X,!0),M.bar([G,I+5.7,B],[G,I+5.95,B],0.02),M.col=[0.2,0.21,0.21];for(let j=0;j<3;j++){let J=(j-1)*0.385,et=G+D*J-E*0.1,gt=B+F*J-A*0.1,St=I+5.5;for(let ut=0;ut<6;ut++){let rt=Math.PI*(ut/6),V=Math.PI*((ut+1)/6),ht=(ct,ot)=>[et+D*Math.cos(ct)*0.172-E*ot,St+Math.sin(ct)*0.172,gt+F*Math.cos(ct)*0.172-A*ot];M.quad(ht(rt,0),ht(V,0),ht(V,0.16),ht(rt,0.16)),M.quad(ht(rt,0.16),ht(V,0.16),ht(V,0),ht(rt,0))}c.push({x:et-E*0.012+E*0.02,y:St,z:gt-A*0.012+A*0.02,a:Math.atan2(-E,-A),k:j,hd:N,r:1})}};for(let y of l.sigs)g(...y);for(let[y,C]of e.signals){if(K.sigs.some((A)=>Math.hypot(A[0]-y,A[1]-C)<30))continue;let P=1e9,L=null,N=0;for(let A of e.roads){if(/foot|cycle|path|steps|pedes|service/.test(A.t))continue;for(let D=0;D<A.p.length;D++){let F=Math.hypot(A.p[D][0]-y,A.p[D][1]-C);if(F<P)P=F,L=A,N=D}}if(!L||P>12)continue;let[I,M]=ac(L.p,N),E=Math.abs(I)>Math.abs(M)?0:1;for(let A of L.o?[1]:[1,-1]){let D=L.m?A>0?-L.m.w[0]:L.m.w[1]:L.w/2,F=Math.min(9,D+0.6);g(y+M*F*A+I*5*A,C-I*F*A+M*5*A,Math.atan2(M*A,I*A),Math.min(3.6,D*0.75),E)}}for(let[y,C,P,L]of l.peds||[]){if(K.hit(y,C))continue;let N=rn(y,C),I=n.at(y,C),M=Math.cos(P),E=Math.sin(P);if(u(y,C,1.2))o.push([y,C]),I.col=[0.5,0.51,0.5],I.cyl(y,N,C,0.06,3.5,8,0.05);I.col=[0.3,0.31,0.31],I.box(y-M*0.12,N+2.45,C-E*0.12,0.16,0.78,0.36,P,!0);for(let A of[0,1])c.push({x:y-M*0.21,y:N+(A?2.64:3.02),z:C-E*0.21,a:Math.atan2(-M,-E),k:A?0:2,hd:1-L,r:0})}let m=gn(256,128,(y)=>{y.fillStyle="#000",y.fillRect(0,0,256,128),y.fillStyle="#fff";for(let C=5;C<128;C+=9)for(let P=5;P<128;P+=9)if(Math.hypot(P-64,C-64)<58)y.beginPath(),y.arc(P,C,3.6,0,7),y.fill();y.translate(192,64),y.beginPath(),y.arc(0,-42,9,0,7),y.fill(),y.lineWidth=15,y.lineCap="round",y.strokeStyle="#fff",y.beginPath(),y.moveTo(0,-24),y.lineTo(0,10),y.stroke(),y.lineWidth=9,y.beginPath(),y.moveTo(-3,10),y.lineTo(-12,46),y.moveTo(3,10),y.lineTo(12,46),y.moveTo(-8,-24),y.lineTo(-16,6),y.moveTo(8,-24),y.lineTo(16,6),y.stroke()});m.generateMipmaps=!0;let _=(y)=>{let C=y?new Ss(0.152,20):new oi(0.27,0.27),P=C.attributes.uv;for(let L=0;L<P.count;L++)P.setX(L,P.getX(L)/2+(y?0:0.5));return C},d=new De,p=[1,0].map((y)=>{let C=c.filter((L)=>L.r===y),P=new un(_(y),new ri({map:m}),Math.max(1,C.length));return C.forEach((L,N)=>{d.position.set(L.x,L.y,L.z),d.rotation.set(0,L.a,0),d.updateMatrix(),P.setMatrixAt(N,d.matrix)}),P.count=C.length,t.add(P),{m:P,L:C}}),x=-1,v=[new $t(0,2.2,1.5),new $t(3.4,1.9,0),new $t(3.6,0.12,0.08)],S=new $t(0.05,0.055,0.05);K.phase=(y,C)=>{let P=(C+(y?26:0))%52;return P<21?0:P<24?1:2};let w=new un(new _i(0.66,0.05,0.22),i,Math.max(1,s.length));s.forEach((y,C)=>{d.position.set(y[0],y[1],y[2]),d.rotation.set(0,-y[3],0),d.updateMatrix(),w.setMatrixAt(C,d.matrix)}),t.add(w),K.lamps=s;let R=new _e;R.setAttribute("position",new Qt(s.flatMap((y)=>[y[0],y[1]+0.1,y[2]]),3));let b=new fr({color:16763016,size:2.6,sizeAttenuation:!1,map:gn(32,32,(y)=>{let C=y.createRadialGradient(16,16,0,16,16,16);C.addColorStop(0,"#fff"),C.addColorStop(0.45,"#bbb"),C.addColorStop(1,"#000"),y.fillStyle=C,y.fillRect(0,0,32,32)}),transparent:!0,depthWrite:!1,blending:ir}),T=new Fo(R,b);T.frustumCulled=!1,t.add(T),K.poles=o,n.done();let U=new _e;U.setAttribute("position",new Qt(a,3));let z=new Ms(U,gp(1776928,0.8,18,120));return t.add(z),(y,C,P)=>{i.emissiveIntensity=le.uNight.value*9,T.visible=le.uNight.value>0.05&&P.position.y>30,b.opacity=le.uNight.value*0.8,z.visible=P.position.y<260;let L=Math.floor(C*2);if(L!==x){x=L;for(let{m:N,L:I}of p)if(I.forEach((M,E)=>{let A=K.phase(M.hd,C);if(!M.r&&A===1)A=2;N.setColorAt(E,A===M.k?v[M.k]:S)}),N.instanceColor)N.instanceColor.needsUpdate=!0}}}function Mp(t){let e=new Ce,n=K.map.towers,i=[];e.col=[0.56,0.58,0.58];let s=[];for(let[r,o]of n){let l=0;for(let x of K.map.power)for(let v=0;v<x.length;v++)if(Math.hypot(x[v][0]-r,x[v][1]-o)<8){let[S,w]=ac(x,v);l=Math.atan2(w,S)}let u=oe(r,o),h=44,f=Math.cos(l),c=Math.sin(l),g=(x,v,S)=>[r+x*f-v*c,u+S,o+x*c+v*f],m=(x)=>x<28?3.6-2.6*x/28:1-0.55*(x-28)/16,_=[0,6.5,12.5,18,23,28,32,36,40,h],d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let x=0;x<_.length-1;x++){let v=_[x],S=_[x+1],w=m(v),R=m(S);for(let b=0;b<4;b++){let[T,U]=d[b],[z,y]=d[(b+1)%4];e.bar(g(T*w,U*w,v),g(T*R,U*R,S),0.1),e.bar(g(T*w,U*w,v),g(z*R,y*R,S),0.045),e.bar(g(z*w,y*w,v),g(T*R,U*R,S),0.045),e.bar(g(T*R,U*R,S),g(z*R,y*R,S),0.045)}}let p=[];for(let[x,v]of[[29.5,5.4],[34.5,4.9],[39.5,4.4]])for(let S of[-1,1]){for(let w of[-1,1])e.bar(g(w*m(x),S*m(x),x),g(0,S*v,x),0.06),e.bar(g(w*m(x+1.6),S*m(x+1.6),x+1.6),g(0,S*v,x),0.05);e.bar(g(0,S*v,x),g(0,S*v,x-1.6),0.07),p.push(g(0,S*v,x-1.6))}p.push(g(0,0,h)),s.push({x:r,z:o,arms:p,dir:l})}for(let r of K.map.power){let o=r.map((l)=>s.find((u)=>Math.hypot(u.x-l[0],u.z-l[1])<8)).filter(Boolean);for(let l=1;l<o.length;l++){let u=o[l-1],h=o[l],f=Math.hypot(u.x-h.x,u.z-h.z),c=f*f/9000+1,g=Math.cos(u.dir-h.dir)<0;for(let m=0;m<7;m++){let _=u.arms[m],d=h.arms[m===6?6:g?m^1:m];for(let x=0;x<18;x++)for(let v of[x/18,(x+1)/18])i.push(_[0]+(d[0]-_[0])*v,_[1]+(d[1]-_[1])*v-c*4*v*(1-v),_[2]+(d[2]-_[2])*v)}}}if(e.i.length){let r=new ne(e.geo(),Ps({roughness:0.5,metalness:0.5}));r.castShadow=!0,t.add(r)}let a=new _e;a.setAttribute("position",new Qt(i,3)),t.add(new Ms(a,gp(3422267,0.6,90,700)))}var P1=42,I1=150,Lh=new ai,Sp=new ye,rc=new Dn(new tt,6);function wp(t,e,n,i){let s=e.material({moving:i}),a=e.kinds.map((r,o)=>[...r.lod,r.lod[2]].map((l,u)=>{let h=Math.max(1,u===0?Math.min(n[o],40):u===1?Math.min(n[o],260):n[o]),f=new _e;for(let m in l.attributes)f.setAttribute(m,l.attributes[m]);f.setIndex(l.index),f.boundingSphere=l.boundingSphere;let c=new un(f,s,h);c.instanceColor=new Ni(new Float32Array(h*3),3);let g=null;if(i)g=new Ni(new Float32Array(h*4),4),g.setUsage(da),f.setAttribute("iA",g);return c.instanceMatrix.setUsage(da),c.castShadow=u<3,c.receiveShadow=!0,c.frustumCulled=!1,c.visible=!1,t.add(c),{m:c,ia:g,n:0,cap:h}}));return{sets:a,begin(r,o){for(let l of a)for(let u of l)u.n=0;r.updateMatrixWorld(),Sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Lh.setFromProjectionMatrix(Sp),this.e=r.position,this.w=o,this.z=46/Math.max(20,r.fov)},put(r,o,l,u,h,f,c,g,m,_,d,p){let x=this.e,v=Math.hypot(o-x.x,l-x.y,u-x.z);if(v>45){if(rc.center.set(o,l+1,u),rc.radius=6+this.w,!Lh.intersectsSphere(rc))return}let S=v/this.z,w=S<P1?0:S<I1?1:S<330?2:3,R=a[r][w];while(R.n>=R.cap&&w<3)R=a[r][++w];if(R.n>=R.cap)return;let b=R.n++,T=R.m.instanceMatrix.array,U=R.m.instanceColor.array;for(let z=0;z<16;z++)T[b*16+z]=h[f+z];if(U[b*3]=c[g],U[b*3+1]=c[g+1],U[b*3+2]=c[g+2],R.ia){let z=R.ia.array;z[b*4]=m,z[b*4+1]=_,z[b*4+2]=d,z[b*4+3]=p}},end(){for(let r of a)for(let o of r){if(o.m.visible=o.n>0,o.m.count=o.n,!o.n)continue;for(let[l,u]of[[o.m.instanceMatrix,16],[o.m.instanceColor,3],[o.ia,4]])if(l)l.clearUpdateRanges(),l.addUpdateRange(0,o.n*u),l.needsUpdate=!0}},hide(){for(let r of a)for(let o of r)o.m.visible=!1}}}var Tr=(t,e)=>t.kinds.map((n,i)=>[n,i]).filter(([n])=>n.use===e).map(([,n])=>n),oc=(t)=>({keiwagon:3.2,keiold:1.4,minivan:2.2,bigvan:1,hatch:2.4,liftback:2.2,suv:2,van:0.9})[t.name]??1,cc=(()=>{let t,e=16,n=(s,a)=>s*4096+a,i=(s)=>Math.floor(s/16)+2048;return(s,a)=>{if(!t){t=new Map;for(let o of K.map.roads)if(Dh[o.t]&&!o.b)for(let l=1;l<o.p.length;l++){let u=o.p[l-1],h=o.p[l];for(let f=i(Math.min(u[0],h[0])-8);f<=i(Math.max(u[0],h[0])+8);f++)for(let c=i(Math.min(u[1],h[1])-8);c<=i(Math.max(u[1],h[1])+8);c++){let g=n(f,c);t.has(g)?t.get(g).push([u,h]):t.set(g,[[u,h]])}}}let r=9;for(let[o,l]of t.get(n(i(s),i(a)))||[]){let u=l[0]-o[0],h=l[1]-o[1],f=Lt(((s-o[0])*u+(a-o[1])*h)/(u*u+h*h||1),0,1);r=Math.min(r,Math.hypot(o[0]+u*f-s,o[1]+h*f-a))}return r}})();function Ep(t,e){let n=(x,v,S)=>{let w=Math.cos(S),R=Math.sin(S);for(let b of[-2.1,0,2.1])for(let T of[-0.84,0.84])if(K.inRoad(x+b*w-T*R,v+b*R+T*w)||cc(x+b*w-T*R,v+b*R+T*w)<1.6)return!0;return!1},i=Tr(e,"car"),s=i.reduce((x,v)=>x+oc(e.kinds[v]),0),a=e.kinds.findIndex((x)=>x.use==="truck"&&x.len<5.2),r=je(9),o=new De,l=[],u=e.kinds.map(()=>0);K.parkedAt=[];for(let x of K.cars){let[v,S,w,R,b,T]=x,U=K.hit(v,S);if(v>272&&v<402&&S>-312&&S<-182)continue;if(U&&!["deck","mall"].includes(U.kind))continue;if(!U&&n(v,S,w*Math.PI/180))continue;let z=r()*s,y=i[0];for(let J of i)if(z-=oc(e.kinds[J]),z<0){y=J;break}if(a>=0&&r()<0.02)y=a;let C=e.kinds[y];u[y]++;let P=Rs(R,b,T),L=Math.max(...P),N=Math.min(...P),I=L?(L-N)/L:0,M;if(I<0.35){let J=(P[0]+P[1]+P[2])/3,et=r();M=J>0.42?et<0.8?[0.74,0.74,0.73]:[0.6,0.6,0.57]:J>0.16?et<0.6?[0.36,0.37,0.39]:[0.17,0.18,0.2]:et<0.75?[0.012,0.013,0.016]:[0.05,0.055,0.07]}else M=P.map((J)=>Lt(J*1.05,0.008,0.62));let E=w*Math.PI/180,A=-E+(r()<0.3?Math.PI:0)+(r()-0.5)*0.03,D=Math.cos(A),F=Math.sin(A),G=C.len*0.3,B=C.wid*0.4,X=(J,et)=>rn(v+J*D+et*F,S-J*F+et*D),j=U?null:[X(G,-B),X(G,B),X(-G,-B),X(-G,B)];if(o.position.set(v,U?U.top-0.62:(j[0]+j[1]+j[2]+j[3])/4+0.005,S),o.rotation.set(U?0:Math.atan2(j[0]+j[2]-j[1]-j[3],4*B),A,U?0:Math.atan2(j[0]+j[1]-j[2]-j[3],4*G),"YZX"),o.updateMatrix(),l.push({k:y,x:v,y:o.position.y,z:S,m:o.matrix.toArray(),c:M}),!U)K.parkedAt.push([v,S,E,C.len/2-0.08,C.wid/2-0.02])}let h=wp(t,e,u,!1),f=l.length,c=new Float32Array(f*16),g=new Float32Array(f*3);l.forEach((x,v)=>{c.set(x.m,v*16),g.set(x.c,v*3)});let m=new tt(1e9,0,0),_=new kn,d=0;K.parkedCount=f;let p={on:!0,L:l,F:h};return p.update=(x)=>{if(!p.on){h.hide(),m.x=1e9;return}let v=x.position.y<30?1.2:x.position.y*0.06;if(m.distanceTo(x.position)<v&&_.angleTo(x.quaternion)<0.05&&Math.abs(d-x.fov)<1)return;m.copy(x.position),_.copy(x.quaternion),d=x.fov,h.begin(x,10+v);let S=x.position;for(let w=0;w<f;w++){let R=l[w];if(Math.abs(R.x-S.x)+Math.abs(R.z-S.z)>3000)continue;h.put(R.k,R.x,R.y,R.z,c,w*16,g,w*3)}h.end()},p}var Dh={trunk:5,motorway:9,motorway_link:2,trunk_link:3,secondary:4,tertiary:3.2,tertiary_link:2,unclassified:1.4,residential:0.5},L1={trunk:15,motorway:21,motorway_link:12,trunk_link:11,secondary:13,tertiary:11.5,tertiary_link:9,unclassified:9,residential:6.5};function D1(){let t=(h)=>Math.round(h[0]*2)+","+Math.round(h[1]*2),e=new Map,n=K.map.roads.filter((h)=>Dh[h.t]&&h.p.length>1);for(let h of n)h.p.forEach((f,c)=>{let g=t(f);e.set(g,(e.get(g)||0)+(c===0||c===h.p.length-1?2:1))});let i=[],s=new Map,a=K.map.signals,r=(h,f,c)=>{let g=f.m&&(c?f.m.b:f.m.f),m=g?g.length:Math.max(1,f.o?f.l||1:Math.max(1,Math.round((f.l||(f.w>11?4:2))/2))),_=g?(z)=>c?g[Math.min(z,m-1)]:-g[Math.min(z,m-1)]:(z)=>f.o?(m===1?0:(m-1)/2-z)*3.2:f.w<5?f.w*0.22:(m-z-0.5)*Math.min(3.2,f.w/2/m),d=h.map((z)=>[z[0],z[1],f.b?z[2]+0.14:oe(z[0],z[1])+0.03]),p=[0];for(let z=1;z<d.length;z++)p.push(p[z-1]+Math.hypot(d[z][0]-d[z-1][0],d[z][1]-d[z-1][1]));let x=p.at(-1);if(x<0.5)return;let v=d.at(-2),S=d.at(-1),w=d[0],R=d[1],b=Math.hypot(S[0]-v[0],S[1]-v[1])||1,T=Math.hypot(R[0]-w[0],R[1]-w[1])||1,U={p:d,S:p,L:x,r:f,lanes:m,off:_,w:Dh[f.t],v:L1[f.t],k0:t(h[0]),k1:t(h.at(-1)),od:[(S[0]-v[0])/b,(S[1]-v[1])/b],id:[(R[0]-w[0])/T,(R[1]-w[1])/T],cars:[]};if(x>24){if(o(S))U.sig=Math.abs(U.od[0])>Math.abs(U.od[1])?0:1}if(U.trim0=Math.min(6,x*0.3),U.trim1=Math.min(U.sig!==void 0?9:6,x*0.3),i.push(U),!s.has(U.k0))s.set(U.k0,[]);s.get(U.k0).push(U)},o=(h)=>a.find((f)=>Math.hypot(f[0]-h[0],f[1]-h[1])<16&&!K.street.stops.some((c)=>c[3]&&Math.hypot(c[0]-f[0],c[1]-f[1])<34));for(let h of n){let f=0;for(let c=1;c<h.p.length;c++)if(c===h.p.length-1||e.get(t(h.p[c]))>1){let g=h.p.slice(f,c+1);if(r(g,h),!h.o)r(g.slice().reverse(),h,!0);f=c}}U1(i),N1(i);let l=(h)=>Math.max(...Array.from({length:h.lanes},(f,c)=>Math.abs(h.off(c))))+1.6,u=new Map;for(let h of i)for(let f of[h.k0,h.k1])u.has(f)?u.get(f).push(h):u.set(f,[h]);for(let h of i)for(let[f,c,g]of[[h.k0,h.id,"trim0"],[h.k1,h.od,"trim1"]]){let m=0;for(let d of u.get(f)){if(d.r===h.r)continue;let p=d.k0===f?d.id:d.od;if(Math.abs(p[0]*c[1]-p[1]*c[0])>0.45)m=Math.max(m,l(d))}let _=Math.max(h[g],Math.min(m?m+3.6:0,h.L*0.42));if(g==="trim1"){for(let d of[h.stop,h.halt])if(d!==void 0)_=Math.max(Math.min(h[g],_),Math.min(_,h.L-d-1))}h[g]=_}return{E:i,from:s}}function N1(t){let n=new Map,i=(s,a)=>Math.floor(s/30)+","+Math.floor(a/30);for(let s of t)for(let a=1;a<s.p.length;a++){let r=s.p[a-1],o=s.p[a];for(let l=Math.floor((Math.min(r[0],o[0])-9)/30);l<=Math.floor((Math.max(r[0],o[0])+9)/30);l++)for(let u=Math.floor((Math.min(r[1],o[1])-9)/30);u<=Math.floor((Math.max(r[1],o[1])+9)/30);u++){let h=l+","+u;n.has(h)?n.get(h).push([s,a]):n.set(h,[[s,a]])}}for(let[s,a,r,o]of K.street.stops){let l=Math.cos(r),u=Math.sin(r),h=1e9,f=null;for(let[c,g]of n.get(i(s,a))||[]){let m=c.p[g-1],_=c.p[g],d=c.S[g]-c.S[g-1]||1,p=(_[0]-m[0])/d,x=(_[1]-m[1])/d;if(p*l+x*u<0.8||c.r.b)continue;let v=(s-m[0])*p+(a-m[1])*x,S=Math.abs((s-m[0])*x-(a-m[1])*p);if(v<-1||v>d+1||S>8)continue;let w=9;for(let R=0;R<c.lanes;R++)w=Math.min(w,Math.abs((s-m[0])*x-(a-m[1])*p-c.off(R)));if(w<h&&w<4.5)h=w,f=[c,c.S[g-1]+v]}if(f){let[c,g]=f;if(o)c.sig=Math.abs(l)>Math.abs(u)?0:1,c.stop=g;else c.halt=g}}for(let s of K.zebra0=K.walks.e.filter((a)=>a[0]===1).map((a)=>({p:a[5],busy:0,eta:9}))){let[a,r,o,l]=[s.p[0],s.p[1],s.p.at(-2),s.p.at(-1)],u=new Set;for(let[h,f]of n.get(i((a+o)/2,(r+l)/2))||[]){let c=h.p[f-1],g=h.p[f],m=g[0]-c[0],_=g[1]-c[1],d=o-a,p=l-r,x=m*p-_*d;if(Math.abs(x)<0.000001||h.r.b)continue;let v=((a-c[0])*p-(r-c[1])*d)/x,S=((a-c[0])*_-(r-c[1])*m)/x;if(v<0||v>1||S<-0.1||S>1.1||u.has(h))continue;u.add(h),(h.zeb||=[]).push([h.S[f-1]+v*(h.S[f]-h.S[f-1]),s])}}}var F1=(t,e,n)=>{let i=t.fix&&t.fix[n];if(!i)return 0;let s=Lt(e/4,0,i.length-1.001),a=s|0;return i[a]+(i[a+1]-i[a])*(s-a)};function U1(t){for(let e of t){if(e.r.b||e.L<8)continue;let n=Math.ceil(e.L/4)+1;for(let i=0;i<e.lanes;i++){let s=e.off(i),a=null,r=1;for(let o=0;o<n;o++){let l=Math.min(e.L,o*4);while(r<e.S.length-1&&e.S[r]<l)r++;let u=e.p[r-1],h=e.p[r],f=e.S[r]-e.S[r-1]||1,c=(l-e.S[r-1])/f,g=(h[0]-u[0])/f,m=(h[1]-u[1])/f,_=u[0]+(h[0]-u[0])*c,d=u[1]+(h[1]-u[1])*c,p=(x)=>K.inRoad(_+m*(x-1),d-g*(x-1))&&K.inRoad(_+m*(x+1),d-g*(x+1));if(p(s))continue;for(let x=0.3;x<3.4;x+=0.3){let v=p(s+x)?x:p(s-x)?-x:0;if(v){(a||=new Float32Array(n))[o]=v;break}}}if(a){for(let o=0;o<2;o++){let l=a.slice();for(let u=0;u<n;u++){let h=0;for(let f=-1;f<2;f++){let c=l[Lt(u+f,0,n-1)];if(Math.abs(c)>Math.abs(h))h=c}a[u]=o?(l[Math.max(0,u-1)]+l[u]*2+l[Math.min(n-1,u+1)])/4:h}}(e.fix||=[])[i]=a}}}}var Is=(t,e,n,i)=>{let s=1,a=t.S;while(s<a.length-1&&a[s]<e)s++;let r=t.p[s-1],o=t.p[s],l=a[s]-a[s-1]||1,u=Lt((e-a[s-1])/l,0,1),h=(o[0]-r[0])/l,f=(o[1]-r[1])/l,c=t.off(n)+F1(t,e,n);return i[0]=r[0]+(o[0]-r[0])*u+f*c,i[1]=r[2]+(o[2]-r[2])*u,i[2]=r[1]+(o[1]-r[1])*u-h*c,i[3]=h,i[4]=f,i};function Tp(t,e,n=420){let{E:i,from:s}=D1(),a=je(21),r=i.filter((N)=>N.w>=1.4&&N.L>20),o=r.reduce((N,I)=>N+I.L*I.w,0),l=()=>{let N=a()*o;for(let I of r)if(N-=I.L*I.w,N<0)return I;return r[0]},u=(N)=>{let I=(s.get(N.k1)||[]).filter((D)=>!(D.k1===N.k0&&D.r===N.r));if(!I.length)return null;let M=0,E=I.map((D)=>{let F=D.id[0]*N.od[0]+D.id[1]*N.od[1],G=F<-0.55?0.001:(0.12+(F+1)*0.5)**2.5*D.w;return M+=G,G}),A=a()*M;for(let D=0;D<I.length;D++)if(A-=E[D],A<=0)return I[D];return I.at(-1)},h=e.kinds,f=h.map((N)=>N.len),c=h.map((N)=>N.wid/2+0.02),g={car:Tr(e,"car"),taxi:Tr(e,"taxi"),truck:Tr(e,"truck"),bus:Tr(e,"bus")},m=g.car.reduce((N,I)=>N+oc(h[I]),0),_=new $t,d=[],p=h.map(()=>0),x=new De,v=new Float32Array(n*3);for(let N=0;N<n;N++){let I=a(),M=l(),E;if(I<0.05&&g.taxi.length)E=g.taxi[0];else if(I<0.15&&g.truck.length)E=g.truck[a()*g.truck.length|0];else if(I<0.175&&g.bus.length){E=g.bus[0];for(let F=0;F<8&&(M.r.w<7||/motorway/.test(M.r.t));F++)M=l()}else{let F=a()*m;E=g.car[0];for(let G of g.car)if(F-=oc(h[G]),F<0){E=G;break}}let A=h[E].paints||[16777215],D=A[a()*A.length|0];if(_.set(Array.isArray(D)?16777215:D),Array.isArray(D))_.setRGB(...D);_.toArray(v,N*3),p[E]++,d.push({k:E,id:N,e:M,s:a()*M.L,lane:a()*M.lanes|0,v:M.v*0.7,n:u(M),con:0,vf:0.85+a()*0.3,sd:a(),roll:0,st:0,br:0,dg:0,dodge:0,wt:0,hd:0,h:0,x:0,z:0,py:0})}let S=wp(t,e,p,!0),w=new Float32Array(n*16),R=[],b=[],T=[],U=[],z={on:!0,cars:d,E:i,ob:null,F:S,half:h.map((N)=>N.len/2-0.05),wid:h.map((N)=>N.wid/2)},y=(N,I)=>{let M=z.ob,E=M.x-N.x,A=M.z-N.z;if(!(Math.abs(E)+Math.abs(A)<60)||Math.abs(M.y-N.py)>3)return N.dodge=N.wt=0,null;let D=Math.cos(N.h),F=Math.sin(N.h),G=E*D-A*F,B=E*F+A*D,X=Math.abs(Math.cos(M.h-N.h)),j=Math.abs(Math.sin(M.h-N.h)),J=X*M.hl+j*M.hw+f[N.k]/2,et=X*M.hw+j*M.hl+c[N.k]+0.25;if(N.dodge)if(G<-J-1.5||Math.abs(M.v)>1.5)N.dodge=0;else return[1e9,0,3];if(G<0||G-J>45||Math.abs(B)>et)return N.wt=0,null;if(N.wt=N.v<0.5&&Math.abs(M.v)<0.3&&G-J<8?N.wt+I:0,N.wt>2.5){let gt=N.dg+B+et+0.15;if(gt<4.6&&!d.some((St)=>{if(St===N||Math.cos(St.h-N.h)>-0.3)return!1;let ut=St.x-N.x,rt=St.z-N.z,V=ut*D-rt*F;return V>0&&V<40&&Math.abs(ut*F+rt*D-gt)<2.4}))N.dodge=gt;else N.wt=1.5}return[Math.max(0.01,G-J),M.v*Math.cos(M.h-N.h),1e9]},C=(N)=>{let I=N.e;if(N.con){let M=Lt(N.con/N.cl,0,1),E=1-M,A=(St,ut,rt)=>ut*ut*ut*N.P[rt]+3*ut*ut*St*N.A[rt]+3*ut*St*St*N.B[rt]+St*St*St*N.Q[rt],D=A(M,E,0),F=A(M,E,1),G=A(M,E,2),B=0.02,X=Math.min(1,M+0.02),j=X-0.02,J=A(X,1-X,0)-A(j,1-j,0),et=A(X,1-X,2)-A(j,1-j,2),gt=A(X,1-X,1)-A(j,1-j,1);N.x=D,N.py=F,N.z=G,N.h=Math.atan2(-et,J),N.pi=Math.atan2(gt,Math.hypot(J,et)||1)}else{let M=f[N.k]*0.3,E=N.h;Is(I,N.s+M,N.lane,R),Is(I,N.s-M,N.lane,b);let A=R[0]-b[0],D=R[2]-b[2];if(N.x=(R[0]+b[0])/2,N.py=(R[1]+b[1])/2,N.z=(R[2]+b[2])/2,Math.hypot(A,D)>0.3)N.h=Math.atan2(-D,A),N.pi=Math.atan2(R[1]-b[1],Math.hypot(A,D));else N.h=Math.atan2(-R[4],R[3]),N.pi=0}if(N.dg)N.x+=Math.sin(N.h)*N.dg,N.z+=Math.cos(N.h)*N.dg;x.position.set(N.x,N.py,N.z),x.rotation.set(0,N.h-(N.tw||0),N.pi,"YZX"),x.updateMatrix(),x.matrix.toArray(w,N.id*16)},P=0,L=(N,I)=>{P+=N;let M=I.position,E=M.y-oe(M.x,M.z);if(P<0.2||E>350)return;P=0;let A=0,D=[];for(let F of d){if(F.con||F.x===void 0)continue;let G=Math.hypot(F.x-M.x,F.z-M.z);if(G<600)A++;else if(G>800)D.push(F)}for(let F=0;F<4&&A<n*0.34&&D.length;F++)for(let G=0;G<8;G++){let B=D[a()*D.length|0],X=l(),j=X.L*(0.1+a()*0.7);if(h[B.k].use==="bus"&&(X.r.w<7||/motorway/.test(X.r.t)))continue;let J=a()*X.lanes|0;Is(X,j,J,R);let et=Math.hypot(R[0]-M.x,R[2]-M.z);if(et<90||et>620||X.cars.some((St)=>St.lane===J&&Math.abs(St.s-j)<16))continue;if(et<420&&Lh.containsPoint(rc.center.set(R[0],R[1]+1,R[2])))continue;let gt=X.cars.find((St)=>St.lane===J);B.e=X,B.s=j,B.lane=J,B.v=Math.min(X.v*0.7,gt?gt.v:99),B.n=u(X),B.dg=B.dodge=B.wt=B.hd=0,B.ok=null,X.cars.push(B),D.splice(D.indexOf(B),1),A++;break}};return z.update=(N,I,M)=>{if(!z.on){S.hide();return}for(let E of K.zebra||[])E.eta=9;L(N,M),N=Math.min(N,0.1);for(let E of i)E.cars.length=0;for(let E of d)if(!E.con)E.e.cars.push(E);for(let E of i)if(E.cars.length>1)E.cars.sort((A,D)=>D.s-A.s);for(let E of d){let A=E.e,D=1e9,F=0;if(!E.con){for(let ct of A.cars)if(ct!==E&&ct.lane===E.lane&&ct.s>E.s){let ot=ct.s-E.s-(f[ct.k]+f[E.k])/2;if(ot<D)D=ot,F=ct.v}let rt=A.L-A.trim1-E.s,V=f[E.k]/2,ht=(ct)=>{let ot=Math.max(0.01,ct-V+1.5);if(ot<D)D=ot,F=0};if(A.stop!==void 0){let ct=A.stop-E.s,ot=K.phase(A.sig,I);if(ct-V>-1.2&&ot>0&&!(ot===1&&ct-V<E.v*1.4))ht(ct-0.4)}if(A.halt!==void 0&&E.ok!==A){let ct=A.halt-E.s-V;if(ct<-2)E.ok=A;else if(ht(ct+V-0.3),E.v<0.25&&ct<1.6){if(E.hd+=N,E.hd>0.9+E.sd)E.ok=A,E.hd=0}}if(A.zeb)for(let[ct,ot]of A.zeb){let Mt=ct-E.s-V-2.6;if(Mt<-3.4||Mt>40)continue;if(ot.eta=Math.min(ot.eta,Mt<0?E.v>0.5?0:9:Math.max(0,Mt)/Math.max(E.v,0.4)),ot.busy>0&&Mt>-0.6&&(Mt>E.v*E.v/9||E.v<1))ht(Mt+V)}if(A.stop===void 0&&A.sig!==void 0&&K.phase(A.sig,I)>0&&rt>-1&&rt-f[E.k]/2<D){if(!(K.phase(A.sig,I)===1&&rt<E.v*1.4))D=Math.max(0.01,rt-f[E.k]/2+1.6),F=0}if(E.n&&D>1e8){for(let ct of E.n.cars)if(ct.lane===Math.min(E.lane,E.n.lanes-1)){let ot=rt+A.trim1+ct.s-(f[ct.k]+f[E.k])/2;if(ot<D&&ot>-2)D=ot,F=ct.v}}}let G=A.v*E.vf;if(z.ob&&E.x!==void 0){let rt=y(E,N);if(rt){if(rt[0]<D)D=rt[0],F=rt[1];G=Math.min(G,rt[2])}let V=Lt(E.dodge-E.dg,-E.v*N,E.v*N);E.dg=Math.abs(E.dodge-E.dg)<0.004?E.dodge:E.dg+V,E.tw=Gt(E.tw||0,Math.atan(V/Math.max(0.02,E.v*N))*0.6,1-Math.exp(-N*5))}if(E.n){let rt=1-(E.n.id[0]*A.od[0]+E.n.id[1]*A.od[1]),V=E.con?0:A.L-A.trim1-E.s;if(rt>0.15){let ht=rt>0.7?4.2:7.5;G=Math.min(G,Math.sqrt(ht*ht+4.4*Math.max(0,V)))}}let B=2.2,X=E.v-F,j=B+Math.max(0,E.v*1.25+E.v*X/(2*Math.sqrt(4.16))),J=1.7*(1-(E.v/G)**4-(D<1e8?(j/Math.max(D,0.4))**2:0));J=Lt(J,-7,1.8),E.v=Math.max(0,E.v+J*N);let et=E.v*N,gt=E.h;if(E.br=Gt(E.br,J<-0.35||E.v<0.15?1:0,1-Math.exp(-N*14)),E.roll=(E.roll+et/h[E.k].tire)%6.28318,E.con){if(E.con+=et,E.con>=E.cl){let rt=E.con-E.cl;E.e=E.ne,E.lane=E.nl,E.s=E.e.trim0+rt,E.con=0,E.n=u(E.e)}}else if(E.s+=et,E.s>=A.L-A.trim1){let rt=E.n;if(!rt){let V=l();E.e=V,E.s=a()*V.L*0.5,E.lane=a()*V.lanes|0,E.n=u(V)}else{let V=Math.min(E.lane,rt.lanes-1);Is(A,A.L-A.trim1,E.lane,T),Is(rt,rt.trim0,V,U);let ht=Math.hypot(T[0]-U[0],T[2]-U[2]),ct=ht*0.38;E.P=[T[0],T[1],T[2]],E.Q=[U[0],U[1],U[2]],E.A=[T[0]+T[3]*ct,T[1],T[2]+T[4]*ct],E.B=[U[0]-U[3]*ct,U[1],U[2]-U[4]*ct],E.cl=Math.max(0.5,ht*1.06),E.con=0.001,E.ne=rt,E.nl=V}}C(E);let St=Math.atan2(Math.sin(E.h-gt),Math.cos(E.h-gt)),ut=h[E.k];if(et>0.004)E.st=Gt(E.st,Lt(Math.atan(St/et*(ut.axles[1]-ut.axles[0])),-0.6,0.6),1-Math.exp(-N*6))}S.begin(M,2);for(let E of d)S.put(E.k,E.x,E.py,E.z,w,E.id*16,v,E.id*3,E.roll,E.st,E.br,E.sd);S.end()},z}var Fh=["folk.bin","folk.webp","folk_n.webp"],An=(t,e=0)=>{let n=Math.imul(t+1,2654435761)^Math.imul(e+7,2246822507);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296},Aa=[4150384,2898512,5599375,2303790,7309216,4869458],k1=[2830136,4933184,9075296,3356220,5988195],Ra=[1512207,1183501,1906193,986638],Ls=[1512207,2759698,3810839,1183501,2365457],O1=[1776672,2303534,2830143,4864556,5988195,4147773],lc=[14274749,2763568,9071178,7043718,12166540,10107700],Ap=[10231586,1447706,1911634,7316425,13203596,5913126],Rp=[11736604,11736604,11014939,2303274],Nh={suit:{w:9,t:[2106415,2829619,1776672,3882823,2501693],b:0,h:Ra,x:[2899814,7021616,3951172,5922674,8022597],a:[0.25,0,0.5,0,0,0.35,0.2],z:[0.96,1.04]},suit50:{w:7,t:[3487549,2303534,4867907,2040360],b:0,h:[2828583,4868166,1710102,6973284],x:[5974579,2833500,8223346,4018504],a:[0,0,0.7,0,0,0.5,0.15],z:[0.95,1.02]},student_m:{w:8,t:[15790576,15330802],b:[1776932,2369068,2107450],h:Ra,x:[1842724,2371658,2829099],a:[0.75,0,0,0,0,0.25,0.1],z:[0.94,1.04]},shirt:{w:8,t:[11124952,15263972,6124432,8227448,3424346,13221030],b:k1,h:Ra,x:[3813160,2237739],a:[0.3,0.3,0,0,0,0.35,0.15],z:[0.95,1.04]},tee:{w:7,t:[2500653,15131870,4478571,8096370,11880511,10134443],b:Aa,h:Ls,x:[2303274,5003849,3490652],a:[0.35,0.3,0,0.25,0,0,0],z:[0.96,1.04]},henley:{w:9,t:[11736604,11736604,11014939,3360607,9146258],b:Aa,h:Ls,x:[11736604],a:[0.25,0,0,0.25,0.5,0,0],c:Rp,z:[0.95,1.05]},elder_m:{w:6,t:[11770482,8157800,10197650,6187890],b:[4932152,5593180,3816772],h:[10525846,9078658,12236464],x:[5003848,7031364,5201267],a:[0,0.35,0,0.5,0,0.4,0.2],c:[4934210,3093568,8023126,3815996],z:[0.96,1.04]},jogger:{w:3,t:[3108784,2369067,14080733,13193263],b:[2105894,2831175],h:Ra,x:[2236962],a:[0,0,0,0.4],c:[1776672,14080733,2831175],z:[0.96,1.04]},office_f:{w:8,t:[2764088,5591631,9142392,2368811,7172736],b:0,h:Ls,x:[15328992,14673388,15721436],a:[0,0.75,0,0,0,0,0.25],c:lc,z:[0.95,1.05]},tee_f:{w:9,t:[11736604,15328991,10335172,11736604,13088678,6057820],b:Aa,h:Ls,x:[11736604],a:[0,0.55,0,0,0.45,0,0.1],c:Rp,z:[0.95,1.05]},cardigan:{w:9,t:[9208436,3817810,12168087,7101016,10199963],b:[2368810,3814960,2830656],h:Ls,x:[13616306,7032120,2895411],a:[0,0.55,0.3,0,0,0,0.25],c:lc,z:[0.95,1.05]},knit:{w:9,t:[13616564,10850182,8226708,12101002,5984085],b:Aa,h:Ls,x:[2763309,14867924],a:[0,0.6,0.25,0,0,0.3,0.2],c:lc,z:[0.95,1.05]},student_f:{w:8,t:[14275524,2765128,13222060],b:[2568266,3816772,2238520],h:Ra,x:[1842724,2371658],a:[0.75,0,0,0,0,0,0.15],z:[0.95,1.04]},elder_f:{w:6,t:[8088184,9207664,6055024,9729146],b:[3486522,4867647,3093565],h:[9275780,7301991,4867395],x:[13617339,12166570],a:[0,0,0.5,0.5,0,0,0.25],c:lc,z:[0.95,1.04]},boy:{w:5,t:[3104655,9411234,4156239,11553333,2831173],b:Aa,h:Ra,x:[1513499,1911628],a:[0.6,0,0,0.35],c:Ap,z:[0.86,1.06]},girl:{w:5,t:[13208218,9415108,14207375,10849461,14605010],b:Aa,h:Ls,x:[15526114,14472136,13226972],a:[0.6,0,0,0.3],c:Ap,z:[0.86,1.08]}};function z1(t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(o)=>new Uint8Array(t,4+e+o[0],o[1]),s=(o,l,u)=>{let h=new Uint8Array(l*u);return Tn.decodeVertexBuffer(h,l,u,i(o)),h.buffer},a=(o)=>{let l=new Uint32Array(o[2]);return Tn.decodeIndexBuffer(new Uint8Array(l.buffer),o[2],4,i(o)),new Te(new Uint16Array(l),1)},r=([o,l,u,h,f],c,g)=>{let m=new Uint16Array(s(l,o,8)),_=new Int8Array(s(u,o,4)),d=new Uint8Array(s(f,o,8)),p=new Float32Array(o*3),x=new Uint8Array(o*4);for(let w=0;w<o;w++){for(let b=0;b<3;b++)p[w*3+b]=c.lo[b]+m[w*4+b]*c.sc;let R=m[w*4+3];x.set([R&3,R>>2&1,R>>3,_[w*4+3]],w*4),_[w*4+3]=0}let v={position:new Te(p,3),normal:new Te(_,4,!0),aK:new Te(x,4)},S=new ur(d,8);if(v.aI=new Ji(S,3,0),v.aW=new Ji(S,2,4,!0),g)v.aC=new Te(new Uint8Array(s(h,o,4)),4,!0);else v.uv=new Te(new Uint16Array(s(h,o,4)),2,!0);return v};return{par:n.par,v:n.v.map((o)=>{let l=r(o.a,o),u=r(o.f,o,!0),h=o.nw*o.st.length+o.ni;return{...o,geo:[[l,a(o.i[0])],[l,a(o.i[1])],[u,a(o.fi)]],J:o.J.map((f)=>f/1e4),Q:new Int16Array(s(o.q,h*n.par.length,8)),X:new Int16Array(s(o.x,h,8)),F:h}})}}function B1({par:t,v:e}){let n=t.length,i=e.reduce((c,g)=>c+g.F+g.st.length+1,0),s=n*3,a=new Uint16Array(s*i*4),r=_a.toHalfFloat,o=new Float32Array(n*9),l=new Float32Array(n*3),u=0,h=(c,g)=>{for(let m=0;m<n;m++){let _=(m*c.F+g)*4,d=1/Math.hypot(c.Q[_],c.Q[_+1],c.Q[_+2],c.Q[_+3]),p=c.Q[_]*d,x=c.Q[_+1]*d,v=c.Q[_+2]*d,S=c.Q[_+3]*d;o.set([1-2*(x*x+v*v),2*(p*x-v*S),2*(p*v+x*S),2*(p*x+v*S),1-2*(p*p+v*v),2*(x*v-p*S),2*(p*v-x*S),2*(x*v+p*S),1-2*(p*p+x*x)],m*9);let w=t[m];for(let R=0;R<3;R++)l[m*3+R]=w<0?c.X[g*4+R]/16384:l[w*3+R]+o[w*9+R*3]*(c.J[m*3]-c.J[w*3])+o[w*9+R*3+1]*(c.J[m*3+1]-c.J[w*3+1])+o[w*9+R*3+2]*(c.J[m*3+2]-c.J[w*3+2]);for(let R=0;R<3;R++){let b=m*9+R*3,T=l[m*3+R]-o[b]*c.J[m*3]-o[b+1]*c.J[m*3+1]-o[b+2]*c.J[m*3+2],U=(u*s+m*3+R)*4;a[U]=r(o[b]),a[U+1]=r(o[b+1]),a[U+2]=r(o[b+2]),a[U+3]=r(T)}}u++};for(let c of e){c.rw=c.st.map((g,m)=>{let _=u;for(let d=0;d<=c.nw;d++)h(c,m*c.nw+d%c.nw);return _}),c.ri=u;for(let g=0;g<=c.ni;g++)h(c,c.nw*c.st.length+g%c.ni)}let f=new mn(a,s,i,Ye,Sn);return f.minFilter=f.magFilter=Qe,f.needsUpdate=!0,f}var H1=`
attribute vec4 aK,iA,iB;attribute vec3 aI;attribute vec2 aW;uniform highp sampler2D tBone,tWho;uniform vec2 uBone;varying vec4 vTint;varying vec3 vSkin;varying vec2 vKR;varying float vHair;
vec4 fkA,fkB,fkC;vec3 fkS;
vec4 fkT(float x,float r){return textureLod(tBone,vec2(x*uBone.x,(r+.5)*uBone.y),0.);}
void folk(){ivec2 w=ivec2(0,int(iB.w+.5));vec3 g=vec3(1.-aW.x-aW.y,aW);fkA=fkB=fkC=vec4(0.);
 for(int k=0;k<3;k++){if(g[k]<.004)continue;float x=aI[k]*3.+.5;if(iB.z<.999){float q=g[k]*(1.-iB.z);fkA+=q*fkT(x,iB.x);fkB+=q*fkT(x+1.,iB.x);fkC+=q*fkT(x+2.,iB.x);}if(iB.z>.001){float q=g[k]*iB.z;fkA+=q*fkT(x,iB.y);fkB+=q*fkT(x+1.,iB.y);fkC+=q*fkT(x+2.,iB.y);}}
 vec4 a=texelFetch(tWho,w,0),b=texelFetch(tWho,w+ivec2(1,0),0),c=texelFetch(tWho,w+ivec2(2,0),0),d=texelFetch(tWho,w+ivec2(3,0),0);float s=.75+a.w*.5;fkS=vec3(s*(.85+b.w*.3),s,s*(.85+b.w*.3));
 int m=int(c.w*255.+.5),i=int(aK.z+.5);if(i==8?((m>>3)&1)==1:i>0&&((m>>(i-1))&1)==0)fkS=vec3(0.);
 vec3 t=aK.x<.5?a.rgb:aK.x<1.5?b.rgb:aK.x<2.5?c.rgb:i>0&&i<8?texelFetch(tWho,w+ivec2(4,0),0).rgb:d.rgb;vTint=vec4(t*t,1.);float k=d.w*2.-1.;vSkin=vec3(1.+k*.10,1.+k*.13,1.+k*.16);vKR=vec2(aK.y,aK.w*.01);vHair=abs(aK.x-2.)<.5?1.:0.;}
vec3 fkTurn(vec3 p){float c=cos(iA.w),s=sin(iA.w);return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);}
vec3 fkPos(vec3 p){vec4 q=vec4(p,1.);return fkTurn(vec3(dot(fkA,q),dot(fkB,q),dot(fkC,q))*fkS)+iA.xyz;}
vec3 fkNor(vec3 n){return fkTurn(vec3(dot(fkA.xyz,n),dot(fkB.xyz,n),dot(fkC.xyz,n)));}`,G1="varying vec4 vTint;varying vec3 vSkin;varying vec2 vKR;varying float vHair;",W1="float al=1.;if(vKR.x>.5){vec2 fz=fwidth(vMapUv)*uTex;float lo=max(0.,log2(max(fz.x,fz.y)));al=tx.a*(1.+lo*.3);al=clamp((al-.42)/max(fwidth(al),.0001)+.5,0.,1.);if(al<.02)discard;}";function V1(t,e,n,i){let s={tBone:{value:t},tWho:{value:e},uBone:{value:new Kt(1/t.image.width,1/t.image.height)},uTex:{value:new Kt(n.image.width,n.image.height)}},a=(l)=>ce[l].replaceAll("varying vec2","centroid varying vec2"),r=(l,u,h,f)=>(l.customProgramCacheKey=()=>"folk"+u,l.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,s),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+H1+(h?"attribute vec4 aC;varying vec4 vC;":"")).replace("#include <begin_vertex>",(f?"folk();":"")+"vec3 transformed=fkPos(position);"+(h?"vC=aC;":"")),!f&&!h)c.vertexShader=c.vertexShader.replace("#include <uv_pars_vertex>",a("uv_pars_vertex")),c.fragmentShader=c.fragmentShader.replace("#include <uv_pars_fragment>",a("uv_pars_fragment"));if(!f)c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>","folk();vec3 objectNormal=fkNor(normal);");if(c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+G1+"uniform vec2 uTex;"+(h?"varying vec4 vC;":"")),f){if(!h)c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);if(vKR.x>.5&&tx.a<.4)discard;");return}c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",(h?"vec4 tx=vec4(vC.rgb*vC.rgb,vC.a);float al=1.;":"vec4 tx=texture2D(map,vMapUv);"+W1)+"float dy=max(tx.a,step(.5,vKR.x));diffuseColor=vec4(mix(tx.rgb*vSkin,tx.rgb*4.*vTint.rgb,dy),al);").replace("#include <roughnessmap_fragment>","float roughnessFactor=vKR.y;").replace("#include <normal_fragment_begin>",ce.normal_fragment_begin.replace("gl_FrontFacing ?","gl_FrontFacing||vKR.x>.5 ?")).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
float sg=vHair*dy>.5?clamp(tx.g*tx.g*12.,.05,1.6)*(1.-.55*vKR.x):.7;material.specularColor*=sg;material.specularColorBlended*=sg;`)},l),o=()=>({roughness:1,metalness:0,side:Ae,envMapIntensity:1});return{near:r(new be({...o(),map:n,normalMap:i,normalScale:new Kt(1,1),alphaToCoverage:!0}),"near"),far:r(new be(o()),"far",!0),dNear:r(new xa({map:n,side:Ae}),"dn",!1,!0),dFar:r(new xa({side:Ae}),"df",!0,!0)}}async function Cp(t,e,n=260){await Tn.ready;let i=z1(e["folk.bin"]),s=i.v,a=B1(i),r=(y,C)=>{let P=new Xe(y);return P.flipY=!1,P.colorSpace=C,P.generateMipmaps=!0,P.minFilter=dn,P.anisotropy=4,P.needsUpdate=!0,P},o=s.reduce((y,C)=>y+Nh[C.n].w,0),l=new Uint8Array(n),u=new Uint8Array(n*20),h=new Float32Array(n),f=new $t,c=s.map(()=>0),g=(y,C)=>y[Math.min(y.length-1,C*y.length|0)],m=(y,C,P=0)=>{f.setHex(C),f.toArray(_);for(let L=0;L<3;L++)u[y+L]=Math.round(Math.sqrt(Math.min(1,_[L]*(1+P)))*255)},_=[0,0,0];for(let y=0;y<n;y++){let C=(y*0.61803398875+0.13)%1*o,P=0;while(P<s.length-1&&(C-=Nh[s[P].n].w)>0)P++;l[y]=P,c[P]++,d(y,P)}function d(y,C){let P=Nh[s[C].n],L=y*20,N=g(P.t,An(y,1)),I=P.z[0]+(P.z[1]-P.z[0])*(An(y,2)+An(y,3))/2,M=(An(y,4)-0.5)*0.3;h[y]=I,m(L,N,M),m(L+4,P.b?g(P.b,An(y,5)):N,P.b?(An(y,6)-0.5)*0.3:M),m(L+8,g(P.h,An(y,7))),m(L+12,P.x?g(P.x,An(y,8)):N),u[L+3]=Math.round((I-0.75)*510),u[L+7]=Math.round((0.94+An(y,9)*0.14-0.85)/0.3*255);let E=(P.a||[]).reduce((A,D,F)=>A|(An(y,20+F)<D?1<<F:0),0);u[L+11]=E&1?E&-3:E&2?E&-5:E,u[L+15]=Math.round(An(y,10)*255),m(L+16,g(P.c||O1,An(y,14)),(An(y,15)-0.5)*0.3)}let p=new mn(u,5,n,Ye,pn);p.needsUpdate=!0;let x=V1(a,p,r(e["folk.webp"],Wn),r(e["folk_n.webp"],In)),v=new Oe;v.name="folk",t.add(v);let S=s.map((y,C)=>y.geo.map(([P,L],N)=>{let I=new va;for(let A in P)I.setAttribute(A,P[A]);I.setIndex(L);let M=new Vo(new Float32Array(Math.max(1,c[C])*8),8);M.setUsage(da),I.setAttribute("iA",new Ji(M,4,0)),I.setAttribute("iB",new Ji(M,4,4)),I.instanceCount=0;let E=new ne(I,N<2?x.near:x.far);return E.customDepthMaterial=N<2?x.dNear:x.dFar,E.castShadow=E.receiveShadow=!0,E.frustumCulled=!1,E.visible=!1,v.add(E),{m:E,ib:M,a:M.array,n:0}})),w=new Float32Array(n*8),R=new Uint8Array(n);for(let y=0;y<n;y++)w[y*8+5]=An(y,11),w[y*8+6]=An(y,12);let b=new ai,T=new ye,U=new Dn,z={N:n,on:!0,root:v,mats:x,tris:s.map((y)=>y.geo.map((C)=>C[1].count/3)),px:null,stat:[0,0,0],kinds:s.map((y)=>({name:y.n,sex:y.sex,height:y.h,speed:y.st.at(-1)/y.sec.at(-1),stride:y.st.at(-1)})),kindOf:(y)=>l[y],set(y,C,P,L,N,I){let M=y*8;R[y]=1,w[M]=C,w[M+1]=P,w[M+2]=L,w[M+3]=N,w[M+4]=I},hide(y){R[y]=0},stand(y,C=0){let P=y*8;w[P+4]=0,w[P+7]=1,w[P+6]=An(y,13+C)},update(y,C){if(v.visible=z.on,!z.on)return;y=Math.min(y,0.1);for(let I of S)for(let M of I)M.n=0;z.stat.fill(0),C.updateMatrixWorld(),b.setFromProjectionMatrix(T.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let P=C.matrixWorld.elements,L=C.projectionMatrix.elements[5]*0.5*(z.px||innerHeight*Math.min(devicePixelRatio||1,2)),N=1-Math.exp(-y*5);for(let I=0;I<n;I++){let M=I*8,E=l[I],A=s[E],D=h[I],F=w[M+4],G=1-Math.min(1,Math.max(0,(F-0.04)/0.4));if(w[M+7]+=(G*G*(3-2*G)-w[M+7])*N,w[M+7]<0.002)w[M+7]=0;if(w[M+7]>0.998)w[M+7]=1;let B=A.st.length>1&&F>1.7?1:0;if(w[M+5]=(w[M+5]+F*y/(A.st[B]*D))%1,w[M+6]=(w[M+6]+y/A.isec)%1,!R[I])continue;let X=w[M]-P[12],j=w[M+1]+0.85-P[13],J=w[M+2]-P[14],et=L*A.h*D/Math.max(0.3,Math.hypot(X,j,J));if(et<2.2)continue;if(U.center.set(w[M],w[M+1]+0.9,w[M+2]),U.radius=4.5,!b.intersectsSphere(U))continue;let gt=et>150?0:et>42?1:2,St=S[E][gt],ut=St.n++*8,rt=St.a;z.stat[gt]++,rt[ut]=w[M],rt[ut+1]=w[M+1],rt[ut+2]=w[M+2],rt[ut+3]=w[M+3],rt[ut+4]=A.rw[B]+w[M+5]*A.nw,rt[ut+5]=A.ri+w[M+6]*A.ni,rt[ut+6]=w[M+7],rt[ut+7]=I}for(let I of S)for(let M of I)if(M.m.visible=M.n>0,M.m.geometry.instanceCount=M.n,M.n)M.ib.clearUpdateRanges(),M.ib.addUpdateRange(0,M.n*8),M.ib.needsUpdate=!0},calm(y){w[y*8+6]=0},heightOf:(y)=>s[l[y]].h*h[y],phase(y,C){w[y*8+5]=C,w[y*8+7]=0},cast(y,C,P){if(l[y]=C,d(y,C),P!==void 0)u[y*20+11]=P;p.needsUpdate=!0}};return z}var q1=[[288,440,150,5],[600,760,230,3],[-600,-420,260,1.6],[120,250,300,1.2]],Ca=60;async function Pp(t,e,n){let i=await Cp(t,e,n),s=je(31),{n:a,e:r}=K.walks,o=[],l=Array.from({length:a},()=>[]),u=[],h=[],f=(y,C,P,L,N,I)=>{let M=[0];for(let X=2;X<I.length;X+=2)M.push(M.at(-1)+Math.hypot(I[X]-I[X-2],I[X+1]-I[X-1]));let E=M.at(-1);if(E<0.05)return;let A=I.length>>2<<1,D=I[A],F=I[A+1],G=0.1;for(let X of q1)G+=X[3]*Math.exp(-((D-X[0])**2+(F-X[1])**2)/(X[2]*X[2]));let B={t:y,hd:C,hw:Math.max(0.25,P-0.35),a:L,b:N,p:I,S:M,L:E,w:G,id:o.length,x:D,z:F};o.push(B),l[L].push(B),l[N].push(B),h[L]||=[I[0],I[1]],h[N]||=[I.at(-2),I.at(-1)]};for(let y of r)f(...y);let c=a,g=new Map,m=(y,C)=>Math.floor(y/8)+","+Math.floor(C/8);h.forEach((y,C)=>{let P=m(...y);g.has(P)?g.get(P).push(C):g.set(P,[C])});let _=(y,C)=>{let P=7,L=-1;for(let M=-1;M<2;M++)for(let E=-1;E<2;E++)for(let A of g.get(m(y+M*8,C+E*8))||[]){let D=Math.hypot(h[A][0]-y,h[A][1]-C);if(D<P)P=D,L=A}if(L>=0&&P<0.6)return L;let N=c++;h[N]=[y,C],l[N]=[];let I=m(y,C);if(g.has(I)?g.get(I).push(N):g.set(I,[N]),L>=0)f(0,0,0.5,L,N,[...h[L],y,C]);return N};for(let y of K.map.roads){if(!/footway|pedestrian|path/.test(y.t)||y.b||y.p.length<2)continue;if(y.p.filter((N)=>rn(N[0],N[1])-oe(N[0],N[1])>0.01||K.inRoad(N[0],N[1])).length>y.p.length*0.4)continue;let P=y.p[0],L=y.p.at(-1);f(0,0,1.1,_(P[0],P[1]),_(L[0],L[1]),y.p.flatMap((N)=>[N[0],N[1]]))}let d=new Map;for(let y of o)if(!y.t){let C=new Set;for(let P=0;P<y.p.length;P+=2)C.add(Math.floor(y.p[P]/Ca)+","+Math.floor(y.p[P+1]/Ca));for(let P of C)d.has(P)?d.get(P).push(y):d.set(P,[y])}let p=(y,C,P)=>{let L=1;while(L<y.S.length-1&&y.S[L]<C)L++;let N=y.S[L]-y.S[L-1]||1,I=Lt((C-y.S[L-1])/N,0,1),M=L*2,E=(y.p[M]-y.p[M-2])/N,A=(y.p[M+1]-y.p[M-1])/N;return P[0]=y.p[M-2]+E*N*I,P[1]=y.p[M-1]+A*N*I,P[2]=E,P[3]=A,P},x=[0,0,0,0];K.zebra=o.filter((y)=>y.t===1).map((y)=>y.z=K.zebra0.find((C)=>C.p===y.p));for(let y=0;y<n;y++)u.push({on:!1,v0:i.kinds[i.kindOf(y)].speed||1.3,o:(s()-0.5)*1.7,x:0,z:0,h:0,v:0,ax:0,az:0,wt:0});let v={on:!0,ob:null,folk:i,P:u,E:o,focus:null},S=9,w=[],R=0,b=0,T=0,U=(y,C)=>{let P=s()*w.w;for(let[L,N]of w){if(P-=N,P>0)continue;for(let I=0;I<4;I++){let M=s()*L.L;p(L,M,x);let E=Math.hypot(x[0]-y.x,x[1]-y.z);if(C&&E<70||K.hit(x[0],x[1]))continue;return[L,M]}return null}return null},z=(y,C,P,L)=>{let N=U(P,L);if(!N)return;y.e=N[0],y.d=N[1],y.dir=s()<0.5?1:-1,y.on=!0,y.sit=y.e.w>1.2&&s()<0.14?8+s()*60:0,p(y.e,y.d,x);let I=y.sit?Math.sign(y.o)*0.9:y.o*y.dir;if(y.x=x[0]-x[3]*I*y.e.hw,y.z=x[1]+x[2]*I*y.e.hw,y.h=y.sit?s()*6.28:Math.atan2(-x[3]*y.dir,x[2]*y.dir),y.sit){for(let M=0;M<8;M++)if(K.inRoad(y.x+Math.cos(M*0.785)*1.9,y.z+Math.sin(M*0.785)*1.9))y.sit=0}if(y.v=y.sit?0:y.v0,y.ax=y.az=y.wt=0,y.y=null,i.set(C,y.x,rn(y.x,y.z),y.z,y.h,y.v),y.sit)i.stand(C,1)};return v.update=(y,C,P)=>{if(i.on=v.on,!v.on){i.update(y,P);return}y=Math.min(y,0.1),S+=y;let L=P.position;if(S>0.7||Math.hypot(L.x-b,L.z-T)>60){S=0,b=L.x,T=L.z;let D=Math.max(2,L.y-oe(L.x,L.z)),F=P.matrixWorld.elements,G=Math.hypot(F[8],F[10])||1,B=D<25?45:Lt(D*G/Math.max(0.12,F[9]),45,420),X=L.x-F[8]/G*B,j=L.z-F[10]/G*B,J=Lt(160+D*0.9,200,420);v.focus=[X,j,J],w=[],w.w=0;let et=0,gt=new Set;for(let St=Math.floor((X-J)/Ca);St<=Math.floor((X+J)/Ca);St++)for(let ut=Math.floor((j-J)/Ca);ut<=Math.floor((j+J)/Ca);ut++)for(let rt of d.get(St+","+ut)||[]){if(gt.has(rt)||Math.hypot(rt.x-X,rt.z-j)>J)continue;gt.add(rt);let V=rt.L*rt.w;w.push([rt,V]),w.w+=V,et+=rt.L*Math.min(0.075,0.006+0.016*rt.w)}R=Math.min(n,Math.round(et))}let[N,I,M]=v.focus,E=0,A=!v.run;v.run=!0;for(let D of K.zebra)D.busy=0;for(let D=0;D<n;D++){let F=u[D];if(F.on&&Math.hypot(F.x-N,F.z-I)>M+60)F.on=!1,i.hide(D);if(F.on&&++E>R+12&&Math.hypot(F.x-L.x,F.z-L.z)>90)F.on=!1,i.hide(D),E--}for(let D=0,F=A?n:6;D<n&&E<R&&F>0;D++)if(!u[D].on){if(z(u[D],D,L,!A),F--,u[D].on)E++}for(let D=0;D<n;D++){let F=u[D];if(!F.on)continue;let{e:G,v0:B}=F;if(F.sit){if(F.sit-=y,B=0,F.sit<0)F.sit=0}if(G.t&&!F.sit){if((F.dir>0?F.d:G.L-F.d)<0.8){if(G.t===2){if(!((C+(G.hd?0:26))%52<13))B=0}else if(G.z.busy++,G.z.eta<3.2&&F.wt<25)B=0,F.wt+=y;let ut=v.ob;if(ut&&Math.abs(ut.v)>1&&Math.hypot(ut.x-F.x,ut.z-F.z)<22)B=0}else if(B*=1.12,G.t===1)G.z.busy++}if(F.v+=Lt(B-F.v,-4*y,1.6*y),F.d+=F.dir*F.v*y,F.d>G.L||F.d<0){let St=F.dir>0?G.b:G.a,ut=l[St].filter((V)=>V!==G),rt=null;if(ut.length){let V=0;p(G,F.dir>0?G.L:0,x);let ht=x[2]*F.dir,ct=x[3]*F.dir,ot=ut.map((Et)=>{let Nt=Et.a===St;p(Et,Nt?0:Et.L,x);let kt=(x[2]*ht+x[3]*ct)*(Nt?1:-1),Ft=(kt<-0.7?0.05:0.4+kt*0.4+0.3)*(Et.t?0.8:1)*(Et.L<25&&!Et.t?0.8:1);return V+=Ft,Ft}),Mt=s()*V;for(let Et=0;Et<ut.length;Et++)if((Mt-=ot[Et])<=0){rt=ut[Et];break}}if(rt)F.dir=rt.a===St?1:-1,F.e=rt,F.d=F.dir>0?0.01:rt.L-0.01,F.wt=0;else F.dir*=-1,F.d=Lt(F.d,0,G.L)}p(F.e,F.d,x);let X=F.o*F.dir*F.e.hw,j=x[0]-x[3]*X,J=x[1]+x[2]*X,et=v.ob;if(et){let St=j-et.x,ut=J-et.z,rt=Math.cos(et.h),V=Math.sin(et.h),ht=St*rt-ut*V,ct=St*V+ut*rt,ot=Math.abs(St)+Math.abs(ut)<40&&ht<et.hl+1+Math.max(0,et.v*1.3)&&ht>-et.hl-1+Math.min(0,et.v*1.3)&&Math.abs(ct)<et.hw+0.9,Mt=ot?F.sd||=ct<0?-1:1:F.sd=0,Et=ot?(et.hw+0.9)*Mt-ct:0,Nt=1-Math.exp(-y*(ot?9:1.5));if(F.ax+=(Et*V-F.ax)*Nt,F.az+=(Et*rt-F.az)*Nt,j+=F.ax,J+=F.az,ot)F.x+=(j-F.x)*Nt,F.z+=(J-F.z)*Nt}if(!F.sit){let St=1-Math.exp(-y*3.2),ut=(j-F.x)*St,rt=(J-F.z)*St,V=Math.hypot(ut,rt),ht=(F.v*1.35+0.02)*y,ct=V>ht?ht/V:1;F.x+=ut*ct,F.z+=rt*ct;let ot=F.v>0.15?Math.atan2(-rt,ut):F.h,Mt=Math.atan2(Math.sin(ot-F.h),Math.cos(ot-F.h));if(V>0.0005)F.h+=Mt*(1-Math.exp(-y*5))}let gt=rn(F.x,F.z);if(F.y=F.y===null||Math.abs(gt-F.y)>0.6?gt:F.y+(gt-F.y)*(1-Math.exp(-y*12)),K.hit(F.x,F.z))i.hide(D);else i.set(D,F.x,F.y,F.z,F.h,F.sit?0:F.v)}i.update(y,P)},v}var Uh=["autos.bin","autos0.webp","autos1.webp","autos2.webp"],hc=12;async function X1(t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(_)=>new Uint8Array(t,4+e+_[0],_[1]),s=n.kinds.map((_,d)=>{let p=_.lod.map((x,v)=>{let S=x.n,w=(P,L)=>{let N=new Uint8Array(S*L);return Tn.decodeVertexBuffer(N,S,L,i(P)),N.buffer},R=new Int16Array(w(x.p,8)),b=new Int8Array(w(x.c,4)),T=new Float32Array(S*3),U=new Uint8Array(S*4),z=new Float32Array(S*3),y=S>65535?new Uint32Array(x.t*3):new Uint16Array(x.t*3);Tn.decodeIndexBuffer(new Uint8Array(y.buffer),x.t*3,y.BYTES_PER_ELEMENT,i(x.i));for(let P=0;P<S;P++){for(let I=0;I<3;I++)T[P*3+I]=R[P*4+I]/4000;let L=R[P*4+3],N=b[P*4+3];if(U[P*4]=L&255,U[P*4+1]=L>>8&255,U[P*4+2]=d,U[P*4+3]=v,N)z.set(x.w[N-1],P*3);b[P*4+3]=0}let C=new _e;return C.setAttribute("position",new Te(T,3)),C.setAttribute("normal",new Te(b,4,!0)),C.setAttribute("uv",new Te(new Uint16Array(w(x.u,4)),2,!0)),C.setAttribute("aX",new Te(U,4)),C.setAttribute("aW",new Te(z,3)),C.setIndex(new Te(y,1)),C.computeBoundingSphere(),C.computeBoundingBox(),C});return{name:_.name,len:_.len,wid:_.wid,hgt:_.hgt,axles:_.axles,tire:_.tire,lod:p,use:_.use,paints:_.paints,cabin:_.cabin,side:_.side}}),[a,r,o,l]=n.normal,u=new Uint8Array(await new Response(new Blob([i([o,l])]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),h=a*r,f=new Uint16Array(h*4),c=new Int16Array(h),g=new Uint16Array(4096);for(let _=0;_<4096;_++)g[_]=_a.toHalfFloat((_-2048)/2047);for(let _=0;_<3;_++){let d=_*h*2;for(let p=0,x=0;p<r;p++)for(let v=0;v<a;v++,x++){let S=u[d+x]|u[d+h+x]<<8,w=S>>>1^-(S&1);c[x]=w+(p?v?c[x-1]+c[x-a]-c[x-a-1]:c[x-a]:v?c[x-1]:0),f[x*4+_]=g[c[x]+2048]}}for(let _=0;_<h;_++)f[_*4+3]=15360;let m=new mn(f,a,r,Ye,Sn);return m.minFilter=dn,m.magFilter=Qe,m.generateMipmaps=!0,m.needsUpdate=!0,{kinds:s,tN:m,plate:n.plate,tex:n.tex}}var j1=`
attribute vec4 aX;attribute vec3 aW;varying vec2 vAu;varying vec3 vLp,vLe;flat varying vec4 vF;varying float vAo;flat varying mat3 vR;
#ifdef AUTO_MOVE
attribute vec4 iA;flat varying vec2 vM;
#endif
vec3 spin(vec3 p,bool dir){
#ifdef AUTO_MOVE
 if(aW.y>0.){if(!dir)p-=aW;float c=cos(iA.x),s=-sin(iA.x);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);if(aW.x>0.){c=cos(iA.y);s=sin(iA.y);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);}if(!dir)p+=aW;}
#endif
 return p;}`,K1=`
varying vec2 vAu;varying vec3 vLp,vLe;flat varying vec4 vF;varying float vAo;flat varying mat3 vR;uniform sampler2D tC,tS,tE,tN;uniform float uNight;uniform vec4 uK0[${hc}],uK1[${hc}],uK2[${hc}];uniform float uPlate;
#ifdef AUTO_MOVE
flat varying vec2 vM;
#endif
float aGloss,aGlass,aLens,aPaint;vec3 aTint;
float bx(vec2 p,vec2 c,vec2 h,float r){vec2 q=abs(p-c)-h+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float hh(float x){return fract(sin(x*127.1)*43758.5453);}
// 映りこみに街並みの影を足す（空の下のほうを暗くする）
float city(vec3 d,vec3 w){float a=atan(d.z,d.x)*1.9+w.x*.013+w.z*.011,i=floor(a*2.),f=fract(a*2.);float h=mix(hh(i),hh(i+1.),smoothstep(.25,.75,f))*.12+.06+.03*sin(a*1.7);return d.y<0.?mix(.62,.85,smoothstep(0.,-.5,d.y)):mix(.40,1.,smoothstep(h-.05,h+.07,d.y));}
#ifdef USE_ENVMAP
vec3 envAt(vec3 d,float r){return textureLod(envMap,envMapRotation*d,roughnessToMip(r)).rgb*envMapIntensity;}
float egg(vec3 p,vec3 d,vec3 c,vec3 r,out vec3 n){vec3 o=(p-c)/r,e=d/r;float a=dot(e,e),b=dot(o,e),k=b*b-a*(dot(o,o)-1.);n=vec3(0.);if(k<0.)return -1.;float t=(-b-sqrt(k))/a;n=normalize((o+e*t)/r);return t;}
// 窓の奥: 座席・背もたれ・向こう側の窓を、視線をのばして求める
vec3 cabin(vec3 p,vec3 d,mat3 toW,float seed){
 int k=int(vF.z+.5);vec4 A=uK0[k],B=uK1[k],S=uK2[k];float hw=A.w,yf=A.x,yr=A.y,xd=A.z,xb=B.w;vec3 amb=envAt(vec3(0.,1.,0.),1.)*.85;float iv=vF.w;vec3 ic=iv<.45?vec3(.070,.070,.073):iv<.75?vec3(.17,.17,.175):vec3(.30,.26,.21);vec3 sg=sign(d);
 vec3 t3=vec3(((d.x>0.?xd+.75:xb)-p.x)/d.x,((d.y>0.?yr:yf)-p.y)/d.y,(sg.z*hw-p.z)/d.z);float t=min(max(t3.x,.02),min(max(t3.y,.02),max(t3.z,.02)));vec3 q=p+d*t,c;
 vec3 wd=normalize(toW*d);vec3 sky=envAt(wd,.12)*city(wd,vec3(0.));float up=smoothstep(yf,yr,q.y);
 if(t==t3.z){vec4 g=textureLod(tS,vec2(S.x+q.x*S.y,S.z+q.y*S.w),1.);c=mix(vec3(.12)*amb*(.4+up),sky*vec3(.90,1.,.96)*g.b,smoothstep(.7,.9,g.a));}
 else if(t==t3.y)c=d.y>0.?vec3(.42)*amb*.7:vec3(.03)*amb;
 else c=d.x>0.?(q.y>A.x+.62?sky*.7:vec3(.035)*amb):(q.y>yf+.72?sky*.12:vec3(.04)*amb);
 float best=t;
 for(int i=0;i<3;i++){float x=i==0?B.x:i==1?B.y:B.z;if(x<-50.)continue;float ts=(x-p.x)/d.x;if(ts<.01||ts>best)continue;vec3 s=p+d*ts;float z=abs(s.z),top=yf+.80;
  float m=min(bx(vec2(z,s.y),vec2(hw*.47,yf+.40),vec2(hw*.36,.40),.09),bx(vec2(z,s.y),vec2(hw*.47,yf+.90),vec2(.125,.085),.05));vec3 sc=ic*(.5+.9*smoothstep(yf+.2,yf+1.,s.y));
  if(m<0.){best=ts;c=sc*amb*1.25;}}
#ifdef AUTO_MOVE
 // 運転手: 頭と胴をだ円体で。暗めの色で控えめに
 {float z=hw*.47;vec3 n;float ts=egg(p,d,vec3(B.x+.17,yf+.56,z),vec3(.15,.31,.225),n);if(ts>.01&&ts<best){best=ts;vec3 cl=hh(seed*9.)<.5?vec3(.16,.17,.19):vec3(.035,.045,.07);c=cl*amb*(.55+.45*n.y);}
  ts=egg(p,d,vec3(B.x+.17,yf+.97,z),vec3(.095,.122,.078),n);if(ts>.01&&ts<best){best=ts;c=(n.x>.30+max(0.,n.y-.05)*1.3&&n.y>-.95?vec3(.20,.125,.09):vec3(.018,.015,.014))*amb*(.55+.45*n.y);}}
#endif
 {float x=B.x+.62,ts=(x-p.x)/d.x;if(ts>.01&&ts<best){vec3 s=p+d*ts;float r=length((s.yz-vec2(yf+.60,hw*.47)));if(abs(r-.175)<.014||(r<.05)||(abs(s.y-yf-.60)<.012&&r<.175)){c=vec3(.02)*amb;best=ts;}if(s.y<yf+.50){c=vec3(.035)*amb*(.5+.5*smoothstep(yf,yf+.5,s.y));}}}
 return c;}
#endif`;async function Ip(t){await Tn.ready;let{kinds:e,tN:n,plate:i}=await X1(t["autos.bin"]),s=(g,m)=>{let _=new Xe(t[g]);return _.flipY=!1,_.colorSpace=m,_.minFilter=dn,_.anisotropy=8,_.needsUpdate=!0,_},a=s("autos0.webp",Wn),r=s("autos1.webp",In),o=s("autos2.webp",Wn),l=(g)=>({value:Array.from({length:hc},(m,_)=>{let d=e[_];return new Re(...d?g(d):[0,1,0,1])})}),u=(g,m)=>g.cabin.seats[m]??-99,h={tC:{value:a},tS:{value:r},tE:{value:o},tN:{value:n},uNight:le.uNight,uPlate:{value:i[0]},uK0:l((g)=>[g.cabin.floor,g.cabin.roof,g.cabin.dash,g.wid/2-0.1]),uK1:l((g)=>[u(g,0),u(g,1),u(g,2),g.cabin.back]),uK2:l((g)=>g.side)},f={};function c({moving:g=!1}={}){if(f[g])return f[g];let m=f[g]=new ga({roughness:0.4,metalness:0,clearcoat:1,clearcoatRoughness:0.035,shadowSide:Ae});return m.defines={...m.defines,...g?{AUTO_MOVE:""}:{}},m.customProgramCacheKey=()=>"autos"+g,m.onBeforeCompile=(_)=>{Object.assign(_.uniforms,h);let d=(x,v)=>{if(!_.vertexShader.includes(x))console.error("autos",x);_.vertexShader=_.vertexShader.replace(x,v)},p=(x,v)=>{if(!_.fragmentShader.includes(x))console.error("autos",x);_.fragmentShader=_.fragmentShader.replace(x,v)};d("#include <common>",`#include <common>
`+j1),d("#include <beginnormal_vertex>","vec3 objectNormal=spin(normal.xyz,true);"),d("#include <begin_vertex>",`vec3 transformed=spin(position,false);vAu=uv;vLp=transformed;vAo=aX.x/255.;mat3 iM=mat3(1.);vec3 io=vec3(0.);float sd=.37;
#ifdef USE_INSTANCING
 iM=mat3(instanceMatrix);io=instanceMatrix[3].xyz;sd=fract(sin(dot(io.xz,vec2(12.9898,78.233)))*43758.5453);
#endif
#ifdef AUTO_MOVE
 vM=vec2(iA.z,iA.w);sd=iA.w;
#endif
 {vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-io;float sc=dot(iM[0],iM[0]);vLe=transpose(iM)*cl/sc;vR=normalMatrix*iM/sqrt(sc);}vF=vec4(mod(aX.y,2.),step(aX.w,.5),aX.z,sd);if(aX.y>1.5)vAu.x+=floor(sd*7.99)*uPlate;`),d("#include <common>",`#include <common>
uniform float uPlate;`),p("#include <clearcoat_pars_fragment>",`#include <clearcoat_pars_fragment>
`+K1),p("#include <map_fragment>",`vec4 aS=texture2D(tS,vAu),aC=texture2D(tC,vAu);aLens=smoothstep(.2,.45,aS.a)*(1.-smoothstep(.6,.85,aS.a));aGlass=smoothstep(.7,.92,aS.a);aPaint=aC.a;
 vec3 body=vec3(1.);
#if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)
 body=vColor.rgb;
#endif
 aTint=vec3(.90,1.,.96)*aS.b;diffuseColor.rgb=(aC.rgb+body*aPaint)*(1.-aGlass);float bl=dot(body,vec3(.3,.6,.1));float mtl=smoothstep(.10,.22,bl)*smoothstep(.62,.48,bl)*.55*aPaint;aGloss=(1.-aPaint)*(1.-aLens)*(1.-aGlass)*smoothstep(.42,.35,aS.b);float lum=dot(aC.rgb,vec3(.3,.6,.1));mtl=max(mtl,(1.-aPaint)*(1.-aGlass)*smoothstep(.16,.36,lum)*smoothstep(.345,.27,aS.b)*(1.-aLens*.4));`),p("#include <color_fragment>",""),p("#include <roughnessmap_fragment>","float roughnessFactor=mix(aS.b,.03,max(aGlass,aLens));"),p("#include <metalnessmap_fragment>","float metalnessFactor=mtl;"),p("#include <normal_fragment_maps>",`if(vF.x>.5){vec3 nO=texture2D(tN,vAu).xyz;float cv=0.;if(vF.y>.5){vec2 px=1./vec2(textureSize(tN,0));vec3 a=textureLod(tN,vAu+vec2(px.x,0.),0.).xyz-textureLod(tN,vAu-vec2(px.x,0.),0.).xyz,b=textureLod(tN,vAu+vec2(0.,px.y),0.).xyz-textureLod(tN,vAu-vec2(0.,px.y),0.).xyz;cv=smoothstep(.20,.50,sqrt(max(dot(a,a),dot(b,b))));}if(vLp.z<0.)nO.z=-nO.z;normal=normalize(mix(normalize(vR*nO),normal,cv));}
 {vec2 fw=fwidth(vAu)*vec2(textureSize(tS,0));vec2 g=(aS.rg-.502)*-3./(1.+max(0.,max(fw.x,fw.y)-1.2)*.8);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 ux=dFdx(vAu),uy=dFdy(vAu);float dt=ux.x*uy.y-ux.y*uy.x;if(abs(dt)>1e-14&&dot(g,g)>.0006){vec3 tu=normalize(px*uy.y-py*ux.y)*sign(dt),tv=normalize(py*ux.x-px*uy.x)*sign(dt);normal=normalize(normal+tu*g.x+tv*g.y);}}`),p("#include <clearcoat_normal_fragment_begin>","vec3 clearcoatNormal=normal;"),p("#include <clearcoat_normal_fragment_maps>",""),p("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat=max(max(smoothstep(.1,.6,aPaint),aLens),max(aGlass,aGloss*.8));`),p("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#ifdef USE_ENVMAP
 {vec3 wp=(vec4(-vViewPosition,1.)-vec4(viewMatrix[3].xyz,0.)).xyz*mat3(viewMatrix),wr=transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);float ct=city(wr,wp);clearcoatRadiance*=ct;radiance*=mix(ct,1.,smoothstep(.1,.6,roughnessFactor));}
#endif`),p("#include <aomap_fragment>","{float ao=vAo;reflectedLight.indirectDiffuse*=ao;float nv=saturate(dot(normal,normalize(vViewPosition))),so=saturate(pow(nv+ao,exp2(-16.*max(roughnessFactor,.2)-1.))-1.+ao);so=mix(so,1.,.25);reflectedLight.indirectSpecular*=so;clearcoatSpecularIndirect*=min(1.,so*1.15);reflectedLight.directDiffuse*=smoothstep(.0,.25,ao);}"),p("#include <emissivemap_fragment>",`
#ifdef AUTO_MOVE
 {vec3 em=texture2D(tE,vAu).rgb;float on=smoothstep(.25,.6,uNight);totalEmissiveRadiance+=em.r*vec3(1.,.95,.86)*(on*11.+.0)+vec3(1.,.022,.012)*(em.g*on*1.5+em.b*vM.x*4.5);}
#endif`),p("#include <opaque_fragment>",`
#ifdef USE_ENVMAP
 if(aGlass>.01){vec3 rd=normalize(vLp-vLe);float ds=length(vViewPosition);vec3 cb=envAt(vec3(0.,1.,0.),1.)*.03;
#ifdef AUTO_MOVE
  float sd=vM.y;
#else
  float sd=0.;
#endif
  if(ds<70.){mat3 toW=transpose(mat3(viewMatrix))*vR;cb=mix(cabin(vLp,rd,toW,sd),cb,smoothstep(45.,70.,ds));}outgoingLight+=cb*aTint*aGlass*(1.-.9*pow(1.-saturate(dot(normal,normalize(vViewPosition))),5.));}
#endif
#include <opaque_fragment>`)},m}return{kinds:e,material:c}}var Up='"BIZ UDPGothic","Hiragino Sans","Yu Gothic UI",Meiryo,sans-serif',Ar=(t)=>new be({vertexColors:!0,roughness:0.8,...t});var Oh=[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}],Ds=(t,e=0.9,n={})=>{let i=new be({map:t,roughness:0.55,emissiveMap:t,emissive:16777215,emissiveIntensity:0,...n});return kp.push([i,e]),i},kp=[],Op=()=>{for(let[t,e]of kp)t.emissiveIntensity=le.uNight.value*e},fc=(t,e,n)=>gn(t,e,n,{flipY:!1,generateMipmaps:!0,minFilter:dn});function zp(t){let e=(i,s,a)=>Math.hypot(t.cx-i,t.cz-s)<a;if(t.cx>-775&&t.cx<-472&&t.cz>-712&&t.cz<-422&&t.a>900)return t.solid=!0,!0;if(Math.hypot(t.cx+620,t.cz+566)<330&&t.a<700&&t.h<9&&t.cx>-850&&t.cz<-372)return t.wall=15000284,"staP";let n=K.map.toll;if(n?.length&&Math.hypot(t.cx-n.reduce((i,s)=>i+s[0],0)/n.length,t.cz-n.reduce((i,s)=>i+s[1],0)/n.length)<40&&t.a>500&&t.h<12)return K.tollB=t,!0;if(t.use===10&&t.a<420&&t.h<16)t.wall??=15132646;if(t.use===10){if(e(288.2,453.1,3))return t.solid=!0,K.sta=t,!0;if(e(323.9,528.8,3)||e(306.8,424.9,3)||e(300.4,450.7,3)||e(331.5,493.8,3)||e(292.9,511.6,3))return!0;if(e(314.1,474.6,3))return"staP";if(e(260.1,464.8,3))return!0;if(t.a<420&&t.h<16)return"staP"}if(e(605.2,832.5,5)||t.use===4&&t.a>6000)return"mall";if(e(583.2,683.4,4)||e(452.2,622.2,4))return!0;return!1}function Bp(){let t=K.map.rails.filter((p)=>!p.y&&!p.t),e=t.find((p)=>Math.hypot(p.p[0][0]-493,p.p[0][1]-825)<4),n=t.find((p)=>Math.hypot(p.p.at(-1)[0]-497,p.p.at(-1)[1]-824)<4);if(!e||!n){K.trench=null;return}let i=e.p.slice().reverse(),s=n.p,a=[],r=0,o=12,l=(p,x)=>{let v=[0];for(let b=1;b<p.length;b++)v.push(v[b-1]+Math.hypot(p[b][0]-p[b-1][0],p[b][1]-p[b-1][1]));let S=x*v.at(-1),w=1;while(w<v.length-1&&v[w]<S)w++;let R=(S-v[w-1])/(v[w]-v[w-1]||1);return[p[w-1][0]+(p[w][0]-p[w-1][0])*R,p[w-1][1]+(p[w][1]-p[w-1][1])*R]};for(let p=0;p<=o;p++){let x=l(i,p/o),v=l(s,p/o);a.push([(x[0]+v[0])/2,(x[1]+v[1])/2,Math.hypot(x[0]-v[0],x[1]-v[1])])}let u=a.length,h=a[u-1],f=a[u-2],c=Math.hypot(h[0]-f[0],h[1]-f[1]),g=[(h[0]-f[0])/c,(h[1]-f[1])/c],m=a.map((p)=>p.slice());m.push([h[0]+g[0]*170,h[1]+g[1]*170,4]);let _=0;for(let p=1;p<u;p++)_+=Math.hypot(a[p][0]-a[p-1][0],a[p][1]-a[p-1][1]);let d=0;m.forEach((p,x)=>{if(x&&x<u)d+=Math.hypot(p[0]-m[x-1][0],p[1]-m[x-1][1]);let v=x>=u?1:d/_;p[2]=7.4*Lt((v-0.3)/0.7,0,1)**1.15}),K.trench={pts:m,cut:u-1,half:5,dir:g,end:h,from:Math.floor(o*0.3)},K.trenchDepth=(p,x)=>{if(p<380||p>640||x<630||x>1010)return 0;let v=9,S=0;for(let w=0;w<m.length-1;w++){let R=m[w],b=m[w+1],T=b[0]-R[0],U=b[1]-R[1],z=Lt(((p-R[0])*T+(x-R[1])*U)/(T*T+U*U),0,1),y=Math.hypot(p-R[0]-T*z,x-R[1]-U*z);if(y<v)v=y,S=R[2]+(b[2]-R[2])*z}return v<7?S:0}}function Y1(t){let e=K.trench;if(!e)return;let n=new Ce,i=[0.4,0.39,0.365],s=[0.17,0.155,0.14],a=e.pts,r=e.half+0.25,o=(d)=>{let p=a[Math.max(0,d-1)],x=a[Math.min(a.length-1,d+1)],v=Math.hypot(x[0]-p[0],x[1]-p[1]);return[(x[1]-p[1])/v,-(x[0]-p[0])/v]};for(let d=e.from;d<e.cut;d++){let p=a[d],x=a[d+1],v=o(d),S=o(d+1),w=(y)=>oe(y[0],y[1]),R=(y,C,P,L)=>[y[0]+C[0]*P,L,y[1]+C[1]*P],b=w(p),T=w(x),U=b-p[2]-0.02,z=T-x[2]-0.02;n.col=s,n.quad(R(p,v,r,U),R(x,S,r,z),R(x,S,-r,z),R(p,v,-r,U));for(let y of[1,-1]){let C=(M,E,A,D)=>R(M,E,A*y,D),P=(M,E,A,D)=>y>0?n.quad(M,E,A,D):n.quad(E,M,D,A);n.col=i;let L=1.05;P(C(x,S,r,z),C(p,v,r,U),C(p,v,r,b+L),C(x,S,r,T+L)),P(C(p,v,r+0.35,b-0.6),C(x,S,r+0.35,T-0.6),C(x,S,r+0.35,T+L),C(p,v,r+0.35,b+L)),P(C(x,S,r,T+L),C(p,v,r,b+L),C(p,v,r+0.35,b+L),C(x,S,r+0.35,T+L)),n.col=[0.3,0.36,0.34];let N=Math.hypot(x[0]-p[0],x[1]-p[1]),I=Math.round(N/2.4);for(let M=0;M<I;M++){let E=M/I,A=Gt(p[0]+v[0]*(r+0.17)*y,x[0]+S[0]*(r+0.17)*y,E),D=Gt(p[1]+v[1]*(r+0.17)*y,x[1]+S[1]*(r+0.17)*y,E),F=Gt(b,T,E)+L;n.bar([A,F,D],[A,F+1.2,D],0.03)}for(let M of[0.15,0.65,1.18])n.bar(C(p,v,r+0.17,b+L+M),C(x,S,r+0.17,T+L+M),0.022)}}let l=a[e.cut],u=o(e.cut),h=oe(l[0],l[1]),f=h-l[2],c=(d,p)=>[l[0]+u[0]*d,p,l[1]+u[1]*d];n.col=i,n.quad(c(-r,f+5.4),c(r,f+5.4),c(r,h+1.05),c(-r,h+1.05)),n.quad(c(r,f+5.4),c(-r,f+5.4),c(-r,h+1.05),c(r,h+1.05)),n.col=[0.004,0.004,0.005];let g=e.dir,m=(d,p)=>[l[0]+u[0]*d+g[0]*30,p,l[1]+u[1]*d+g[1]*30];n.quad(m(-r,f),m(r,f),m(r,f+6),m(-r,f+6)),n.quad(m(r,f),m(-r,f),m(-r,f+6),m(r,f+6));for(let d of[1,-1])n.quad(c(r*d,f),m(r*d,f),m(r*d,f+6),c(r*d,f+6)),n.quad(m(r*d,f),c(r*d,f),c(r*d,f+6),m(r*d,f+6));n.quad(c(-r,f+5.4),m(-r,f+5.4),m(r,f+5.4),c(r,f+5.4)),n.quad(c(-r,f),c(r,f),m(r,f),m(-r,f)),n.quad(c(-r,f),m(-r,f),m(r,f),c(r,f));let _=new ne(n.geo(),Ar({roughness:0.95,side:Ae}));_.castShadow=_.receiveShadow=!0,t.add(_)}var Bh="#1c4fa3";function J1(t,e,n){let i=Math.min(20,4096/t);return fc(Math.round(t*i),Math.round(e*i),(s,a,r)=>{let o=je(t*97|0);s.scale(i,i),s.fillStyle="#e9ebec",s.fillRect(0,0,t,e);for(let u=0;u<t;u+=3.6)for(let h=0;h<e;h+=1.2)s.fillStyle=`rgba(${o()<0.5?"255,255,255":"150,160,170"},${0.05+o()*0.09})`,s.fillRect(u,h,3.6,1.2);s.fillStyle="rgba(90,98,106,.55)";for(let u=0;u<t;u+=3.6)s.fillRect(u,0,0.045,e);for(let u=0;u<e;u+=1.2)s.fillRect(0,u,t,0.035);let l=s.createLinearGradient(0,0,0,e);l.addColorStop(0,"rgba(120,120,110,.16)"),l.addColorStop(0.12,"rgba(120,120,110,0)"),l.addColorStop(0.75,"rgba(120,120,110,0)"),l.addColorStop(1,"rgba(90,90,80,.2)"),s.fillStyle=l,s.fillRect(0,0,t,e),n(s,t,e)})}var Zn=(t,e,n,i,s,a=Bh,r="bold",o="left")=>{t.fillStyle=a,t.font=`${r} ${s}px ${Up}`,t.textAlign=o,t.fillText(e,n,i)},uc=(t,e,n,i)=>{t.save(),t.translate(e,n),t.transform(1,0,-0.22,1,0,0),t.scale(1.5,1),Zn(t,"SR",0,0,i,Bh,"900"),t.restore()},Jn=(t,e,n,i,s=1.35)=>{t.fillStyle="#8f999f",t.fillRect(e-0.12,n-0.12,i+0.24,s+0.24),t.fillStyle="#1f2f3a",t.fillRect(e,n,i,s);for(let a=e;a<e+i;a+=1.8)t.fillStyle=`rgba(120,160,185,${0.18+a*7.3%1*0.25})`,t.fillRect(a+0.06,n+0.05,1.68,s-0.1),t.fillStyle="#a9b1b5",t.fillRect(a,n,0.08,s);t.fillStyle="#a9b1b5",t.fillRect(e,n+s*0.32,i,0.06)},Lp=(t,e,n,i,s)=>{t.fillStyle="#5d676e",t.fillRect(e,n,i,s),t.fillStyle="rgba(0,0,0,.25)";for(let a=n;a<n+s;a+=0.22)t.fillRect(e,a,i,0.05)},Dp=(t,e,n,i,s)=>{let a=t.createLinearGradient(0,n,0,n+s);a.addColorStop(0,"#12181c"),a.addColorStop(1,"#39434a"),t.fillStyle=a,t.fillRect(e,n,i,s);for(let r=e+1;r<e+i-0.5;r+=2.4)t.fillStyle="rgba(190,210,220,.13)",t.fillRect(r,n+0.4,1.9,s-0.4)},kh=(t,e,n,i=1)=>{Zn(t,"浦和美園駅",e,n,2.05*i),Zn(t,"Urawa-misono Sta.",e+0.05,n+1.35*i,0.98*i)},Np=(t,e,n,i,s,a)=>{t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip();let r=t.createLinearGradient(e,n,e,n+s);if(a)r.addColorStop(0,"#1d3b22"),r.addColorStop(1,"#3f7f37");else r.addColorStop(0,"#c9a57c"),r.addColorStop(1,"#6d4a30");t.fillStyle=r,t.fillRect(e,n,i,s);for(let f=0;f<7;f++)t.fillStyle=a?`rgba(120,190,90,${f%2?0.12:0.02})`:`rgba(60,36,20,${f%2?0.13:0.03})`,t.beginPath(),t.moveTo(e+i*(f/7),n+s*0.45),t.lineTo(e+i*((f+1)/7),n+s*0.45),t.lineTo(e+i*(f*0.24-0.1),n+s),t.lineTo(e+i*((f-1)*0.24-0.1),n+s),t.fill();t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=0.13,t.beginPath(),t.ellipse(e+i*0.62,n+s*0.8,i*0.34,s*0.13,-0.05,0,7),t.stroke();let o=e+i*(a?0.24:0.62),l=n+s*(a?0.32:0.36),u=Math.min(i,s)*0.17,h=t.createRadialGradient(o-u*0.3,l-u*0.4,u*0.1,o,l,u);h.addColorStop(0,"#fff"),h.addColorStop(1,a?"#b9bdb6":"#c8ab86"),t.fillStyle=h,t.beginPath(),t.arc(o,l,u,0,7),t.fill(),t.fillStyle=a?"#222":"#4a3020";for(let f=0;f<6;f++){let c=f*1.2566+0.3,g=f?u*0.72:0;t.beginPath();for(let m=0;m<5;m++){let _=c+m*1.2566;t.lineTo(o+Math.cos(c)*g+Math.cos(_)*u*0.24,l+Math.sin(c)*g+Math.sin(_)*u*0.24)}t.fill()}Zn(t,"2002",e+i-0.5,n+s-0.55,s*0.17,"#fff","900","right"),t.restore()};function Z1(t,e){let n=K.sta;if(!n)return;let i=oe(288,453)-0.05,s=n.h,a=i+s,r=K.map.region,o=new Oe;t.add(o);let l=(M,E,A,D,F,G,B=0,X=0.16)=>{let j=Math.hypot(A-M,D-E),J=new Ce({uv:2});J.quad([M,i+B-0.4,E],[A,i+B-0.4,D],[A,i+B+F,D],[M,i+B+F,E],Oh);let et=new ne(J.geo(),Ds(J1(j,F,G),X,{roughness:0.5}));return et.castShadow=et.receiveShadow=!0,et.userData.b=n,o.add(et),K.extraPick.push(et),et},u=(M,E,A)=>{M.fillStyle="#aeb3b5",M.fillRect(0,A-5.4,E,0.5)};l(241.9,416.7,272,469,s,(M,E)=>{u(M,E,s),Np(M,12,2.2,9.5,12.4,!1),uc(M,26,7.6,3.1),kh(M,35.5,6.4),Jn(M,48.5,4.4,11.8),Jn(M,36,9.6,24);for(let A=2;A<E-4;A+=6.2)Dp(M,A,s-4.7,5.2,4.7)}),l(272,469,299.1,516.5,s,(M,E)=>{u(M,E,s),Jn(M,0,4.4,40),Jn(M,0,9.6,16);for(let A=1;A<E-24;A+=6.2)Dp(M,A,s-4.7,5.2,4.7)}),l(299.1,516.5,330.6,498.4,s,(M,E)=>{uc(M,4.2,7.4,3),Jn(M,13.5,4.6,5),kh(M,21,6,0.92),Jn(M,6.5,10.2,20),Jn(M,32.6,5.2,1.7)}),l(330.6,498.4,317.4,485.3,s,(M,E)=>{u(M,E,s),Jn(M,3,5,12),Jn(M,3,10.2,12)}),l(317.4,485.3,290.1,437.4,s,(M,E)=>{u(M,E,s),Jn(M,3,4.4,40),Jn(M,3,9.6,36);for(let A=1;A<E-4;A+=5.8)Lp(M,A,s-4.7,4.9,4.7)}),l(290.1,437.4,269.2,401.1,s,(M,E)=>{u(M,E,s),uc(M,1,7,2.6),kh(M,8.8,6,0.9),Np(M,21.5,2.4,15,8.4,!0);for(let A=1;A<E-4;A+=5.8)Lp(M,A,s-4.7,4.9,4.7)}),l(269.2,401.1,241.9,416.7,s,(M,E)=>{uc(M,5,7.6,3),Jn(M,16,4.4,10),M.fillStyle="#12181c",M.fillRect(3,s-6.2,E-6,6.2)});let h=[[241.9,416.7],[272,469],[299.1,516.5],[330.6,498.4],[317.4,485.3],[290.1,437.4],[269.2,401.1]],f=new Ce({uv:2}),c=1,g=1,m=(M)=>[(M[0]-r.x0)/(r.x1-r.x0)*2-c,(M[1]-r.z0)/(r.z1-r.z0)*2-g];for(let M of h)f.v(M[0],a-0.7,M[1],0,1,0,{uv:m(M)});for(let M of Oi.triangulateShape(h.map((E)=>new Kt(E[0],E[1])),[])){let[E,A,D]=M.map((G)=>h[G]),F=(A[0]-E[0])*(D[1]-E[1])-(A[1]-E[1])*(D[0]-E[0])<0;f.i.push(M[0],M[F?1:2],M[F?2:1])}let _=new ne(f.geo(),new be({map:e.g[g*2+c],roughness:0.9}));_.receiveShadow=!0,o.add(_);let d=new Ce,p=Math.atan2(99.80000000000001,57.20000000000002),x=[0.8,0.82,0.83],v=Math.cos(p),S=Math.sin(p),w=(M,E,A)=>[255.5+v*M-S*E,i+A,409+S*M+v*E];d.col=[0.78,0.79,0.79];for(let M=0;M<h.length;M++){let E=h[M],A=h[(M+1)%h.length];d.bar([E[0],a-0.02,E[1]],[A[0],a-0.02,A[1]],0.16),d.quad([A[0],a-0.8,A[1]],[E[0],a-0.8,E[1]],[E[0],a,E[1]],[A[0],a,A[1]])}d.col=[0.7,0.71,0.7];for(let[M,E,A,D,F]of[[27,5,9,1.5,2],[27,1,9,1.5,1.4],[33,5,2.2,1.8,6],[36,-1,8,1.4,2.4],[40,5,8,1.6,1.6],[96,2,10,1.4,1.5],[102,2,4,1.6,4],[102,-5,2,1.2,2]]){let G=w(M,E,s-0.7);d.box(G[0],G[1],G[2],A,D,F,p)}d.col=[0.03,0.045,0.09];for(let M=0;M<4;M++){let E=w(79+M*4.2,0,s-0.1),A=Math.cos(p),D=Math.sin(p);d.box(E[0],E[1],E[2],3.4,0.08,17,p,!0)}d.col=[0.55,0.56,0.57];for(let[M,E,A]of[[62,3,9],[68,3,8.4],[74,5,9.5],[112,-9,5]]){let D=w(M,E,s-0.7);d.cyl(D[0],D[1],D[2],0.1,A,6,0.05);for(let F=0;F<3;F++)d.box(D[0],D[1]+A*0.6+F*0.9,D[2],0.5,0.7,0.5,p)}let R=(M,E,A,D,F,G=4.5)=>{let B=Math.hypot(E[0]-M[0],E[1]-M[1]),X=(E[0]-M[0])/B,j=(E[1]-M[1])/B,J=(ut,rt,V)=>[M[0]+X*ut-j*rt,i+V,M[1]+j*ut+X*rt],et=A/2,gt=(ut)=>ut<G?D:Gt(D,F,(ut-G)/(B-G));for(let ut of[1,-1]){let rt=(ht,ct,ot,Mt)=>ut>0?d.quad(ht,ct,ot,Mt):d.quad(ct,ht,Mt,ot),V=Math.round(B/2.2);for(let ht=0;ht<V;ht++){let ct=B*ht/V,ot=B*(ht+1)/V,Mt=(kt)=>Math.max(-0.3,gt(kt)-3.3),Et=gt(ct),Nt=gt(ot);if(d.col=x,rt(J(ct,et*ut,-0.3),J(ot,et*ut,-0.3),J(ot,et*ut,Math.max(0,Mt(ot)+1)),J(ct,et*ut,Math.max(0,Mt(ct)+1))),ct>=G-1)d.col=[0.06,0.09,0.11],rt(J(ct,et*ut,Math.max(0,Mt(ct)+1)),J(ot,et*ut,Math.max(0,Mt(ot)+1)),J(ot,et*ut,Nt-0.5),J(ct,et*ut,Et-0.5)),d.col=[0.62,0.65,0.67],d.bar(J(ot,et*ut,Math.max(0,Mt(ot)+1)),J(ot,et*ut,Nt-0.5),0.06);d.col=x,rt(J(ct,et*ut,Et-0.5),J(ot,et*ut,Nt-0.5),J(ot,et*ut,Nt),J(ct,et*ut,Et))}}let St=6;for(let ut=0;ut<St;ut++){let rt=-et+A*ut/St,V=-et+A*(ut+1)/St,ht=(ct)=>0.9*(1-(ct/et)**2);d.col=[0.66,0.7,0.73],d.quad(J(G,V,D+ht(V)),J(B,V,F+ht(V)),J(B,rt,F+ht(rt)),J(G,rt,D+ht(rt))),d.quad(J(0,V,D+ht(V)),J(G,V,D+ht(V)),J(G,rt,D+ht(rt)),J(0,rt,D+ht(rt))),d.col=x,d.quad(J(0,rt,D-0.9),J(0,V,D-0.9),J(0,V,D+ht(V)),J(0,rt,D+ht(rt)))}d.col=[0.3,0.31,0.32];for(let ut of[1,-1]){let rt=J(0.3,(et-0.5)*ut,0);d.box(rt[0],i-0.3,rt[2],0.8,D-0.6,1,Math.atan2(j,X))}return d.col=[0.012,0.014,0.017],d.quad(J(0.6,-et+0.8,-0.2),J(0.6,et-0.8,-0.2),J(0.6,et-0.8,D-0.9),J(0.6,-et+0.8,D-0.9)),J};R([341.2,507.4],[327,482.6],5,4.2,14.2),R([277,483.6],[292,509.2],5.4,4.2,14.2),R([308.8,536.6],[296.6,515.2],5,4.2,14.2);for(let[M,E,A]of[[[327,482.6],[321.6,484],14.2],[[292,509.2],[297.5,513.5],14.2]])d.col=x,d.box((M[0]+E[0])/2,i+7.2,(M[1]+E[1])/2,6.5,A-6.4,6.4,p,!0);let b=[301.5,515.1],T=[323.3,502.7],U=[343.5,544.1],z=[327.5,553.3],y=(M,E,A)=>[Gt(Gt(b[0],T[0],M),Gt(z[0],U[0],M),E),i+A,Gt(Gt(b[1],T[1],M),Gt(z[1],U[1],M),E)];d.col=[0.8,0.81,0.8];for(let M=0;M<=14;M++)d.bar(y(0,M/14,7),y(1,M/14,7),0.13);for(let M=0;M<=8;M++)d.bar(y(M/8,0,6.8),y(M/8,1,6.8),0.11);for(let M=0;M<=5;M++)for(let E of[0,0.44,0.58,1]){let A=y(E,M/5,0);d.cyl(A[0],i-0.3,A[2],0.22,7.2,8)}d.col=[0.84,0.85,0.84];for(let[M,E]of[[0,0.16],[0.4,0.62]])d.quad(y(M,1,7.25),y(E,1,7.25),y(E,0,7.25),y(M,0,7.25)),d.quad(y(M,0,7.15),y(E,0,7.15),y(E,1,7.15),y(M,1,7.15));{let M=[y(0.36,0,0),y(0.7,0,0)],E=[y(0.42,0.95,0),y(0.62,0.95,0)],A=i+1.35,D=(G)=>[G[0],A,G[2]],F=(G)=>[G[0],i-0.1,G[2]];d.col=[0.47,0.46,0.43],d.quad(D(E[0]),D(E[1]),D(M[1]),D(M[0])),d.col=[0.36,0.355,0.34],d.quad(F(M[0]),F(E[0]),D(E[0]),D(M[0])),d.quad(F(E[1]),F(M[1]),D(M[1]),D(E[1])),d.quad(F(E[0]),F(E[1]),D(E[1]),D(E[0])),d.col=[0.7,0.5,0.05];for(let[G,B,X]of[[M[0],E[0],1],[M[1],E[1],-1]])d.bar([G[0]+X*1.1,A-0.02,G[2]-X*0.6],[B[0]+X*1,A-0.02,B[2]-X*0.55],0.035,0.035)}d.col=[0.86,0.87,0.86];{let M=[288,402.5],E=[326,446.5],A=[294,408],D=[313.5,444],F=Math.hypot(D[0]-A[0],D[1]-A[1]),G=(D[0]-A[0])/F,B=(D[1]-A[1])/F,J=(et,gt,St)=>[A[0]+G*et-B*gt,i+St,A[1]+B*et+G*gt];for(let et=0;et<11;et++){let gt=F*et/11,St=F*(et+1)/11;d.col=[0.8,0.81,0.81];for(let rt of[-1.2,1.2]){let V=J(gt,rt,0);d.cyl(V[0],i-0.1,V[2],0.06,2.9,6)}d.col=[0.88,0.885,0.87];for(let rt=0;rt<6;rt++){let V=(kt)=>2.75+Math.sin(kt*Math.PI)*0.75,ht=rt/6,ct=(rt+1)/6,ot=J(Gt(gt,St,ht),2.1,V(ht)),Mt=J(Gt(gt,St,ct),2.1,V(ct)),Et=J(Gt(gt,St,ct),-2.1,V(ct)),Nt=J(Gt(gt,St,ht),-2.1,V(ht));d.quad(ot,Mt,Et,Nt),d.quad(Nt,Et,Mt,ot)}if(et%4===1||et%4===2)for(let rt of[1,-1]){let V=J((gt+St)/2,2.1*rt,2.9),ht=J((gt+St)/2+(et%4===1?0.9:-0.9),3.8*rt,5.7),ct=J(gt+0.3,0.8400000000000001*rt,3.3),ot=J(St-0.3,0.8400000000000001*rt,3.3);d.tri(ct,V,ht),d.tri(ht,V,ct),d.tri(V,ot,ht),d.tri(ht,ot,V),d.tri(ct,ht,ot),d.tri(ot,ht,ct)}}}{d.col=[0.85,0.855,0.85];let M=[249,445],E=[271.3,484.4],A=Math.atan2(E[1]-M[1],E[0]-M[0]),D=Math.hypot(E[0]-M[0],E[1]-M[1]);d.box((M[0]+E[0])/2,i+2.75,(M[1]+E[1])/2,D,0.22,2.4,A,!0);for(let F=0;F<=9;F++)d.cyl(Gt(M[0],E[0],F/9),i-0.1,Gt(M[1],E[1],F/9),0.07,2.9,6)}let C=new ne(d.geo(),Ar({roughness:0.55}));C.castShadow=C.receiveShadow=!0,o.add(C);let P=fc(1024,128,(M,E,A)=>{M.fillStyle="#15181b",M.fillRect(0,0,E,A),M.fillStyle=Bh,M.fillRect(24,18,190,92),M.save(),M.translate(48,92),M.scale(1.3,1),Zn(M,"SR",0,0,78,"#fff","900"),M.restore(),Zn(M,"浦和美園駅",250,70,58,"#fff"),Zn(M,"Urawa-misono Sta.",252,108,30,"#fff","normal"),M.fillStyle="#f3c300",M.fillRect(880,24,80,80),Zn(M,"入口",920,78,32,"#15181b","bold","center")}),L=Ds(P,1.1),N=new Ce({uv:2});for(let[M,E,A,D]of[[341.2,507.4,0.496,0.868],[277,483.6,-0.505,-0.863],[308.8,536.6,0.495,0.869]]){let G=A,B=D,X=B,j=-G,J=i+3.35,gt=[M+G*0.06-X*2.1,J,E+B*0.06-j*2.1],St=[M+G*0.06+X*2.1,J,E+B*0.06+j*2.1];N.quad(gt,St,[St[0],J+0.6,St[2]],[gt[0],J+0.6,gt[2]],Oh)}let I=new ne(N.geo(),L);o.add(I)}var $1=[[/マクドナルド/,"#c8102e","#ffc72c"],[/セブン/,"#ffffff","#e4571b","#0a7d4b"],[/ファミリーマート/,"#ffffff","#0b8f4a","#1267b4"],[/ローソン/,"#1b6fb8","#ffffff"],[/スシロー/,"#d3202a","#ffffff"],[/ユニクロ/,"#e01b22","#ffffff"],[/^GU/,"#103a8f","#ffffff"],[/ヤマダ/,"#ffffff","#c8161d"],[/洋服の青山/,"#ffffff","#0b4da2","#2e9e4f"],[/ケーズ/,"#e8501e","#ffffff"],[/カインズ/,"#0d6b3e","#ffffff"],[/しまむら/,"#d9232e","#ffffff"],[/西松屋/,"#f7a6c0","#ffffff"],[/イエローハット/,"#ffd400","#d8121b"],[/AUTOBACS/i,"#f26a1b","#ffffff"],[/りそな/,"#0a8a3c","#ffffff"],[/郵便局/,"#d8121b","#ffffff"],[/COSMO|コスモ石油/,"#ffffff","#e2001a"],[/エネオス/,"#e85b10","#ffffff"],[/トヨペット|カローラ/,"#111417","#ffffff"],[/LEXUS|メルセデス|アウディ|GR/,"#111417","#e9e9e9"],[/シャトレーゼ/,"#ffffff","#a01c2c"],[/からやま/,"#ffcf00","#c4161c"],[/薬局|クスリ|ドラッグ/,"#ffffff","#1a7f3c"],[/歯科|クリニック|医院|病院/,"#ffffff","#2869a6"],[/扇屋|焼肉|ラー|らあめん|満洲|かつ|吉粋|ステーキ|あみやき|庄や/,"#8f1a16","#ffffff"],[/ダイハツ/,"#d3131b","#ffffff"],[/スズキ/,"#ffffff","#0f3c8a"],[/マツダ/,"#1b1d20","#ffffff"],[/Honda/,"#ffffff","#cc1126"]],Fp=[["#ffffff","#1f5fa8"],["#ffffff","#c8352c"],["#1f5fa8","#ffffff"],["#2b7d4a","#ffffff"],["#ffffff","#333333"],["#333a40","#ffffff"],["#ffffff","#b0561b"]];function Q1(t){let e=/shop|fast_food|restaurant|bank|clinic|pharmacy|convenience|supermarket|dentist|doctors|fuel|post_office|cafe|pub|car_repair|car_rental|veterinary|prep_school|childcare|kindergarten|funeral_hall|storage_rental|sports_centre|retail/,n=K.map.poi.filter((p)=>e.test(p[3])&&!/駐車場|サイクル|駅/.test(p[0])&&!(p[1]>520&&p[1]<720&&p[2]>640&&p[2]<1010&&!/エネ|花月/.test(p[0]))),i=6,s=680,a=100,r=Math.ceil(n.length/6),o=4080,l=r*100,u=fc(4080,l,(p)=>{n.forEach((x,v)=>{let S=v%6*680,w=(v/6|0)*100,R=$1.find((z)=>z[0].test(x[0])),b=R?R.slice(1):Fp[v*7%Fp.length];if(p.fillStyle=b[0],p.fillRect(S,w,680,100),b[2])p.fillStyle=b[2],p.fillRect(S,w,680,13),p.fillRect(S,w+100-13,680,13);p.fillStyle=b[1];let T=x[0].replace(/\s*(さいたま|浦和)?(市)?(浦和)?美園.*(店|支店|出張所)$/,"").replace(/（.*?）|\(.*?\)/g,"").slice(0,18)||x[0],U=62;do p.font=`bold ${U}px ${Up}`,U-=2;while(p.measureText(T).width>640&&U>18);p.textAlign="center",p.textBaseline="middle",p.fillText(T,S+340,w+50+3),p.textBaseline="alphabetic"})}),h=new Ce({uv:2}),f=new Ce,c=K.map.roads.filter((p)=>/trunk|second|tert|uncl|resid/.test(p.t)&&!p.b),g=new Set,m=(p,x)=>{let v=1e9;for(let S of c)for(let w of S.p){let R=(w[0]-p)**2+(w[1]-x)**2;if(R<v)v=R}return Math.sqrt(v)};n.forEach((p,x)=>{let v=K.hit(p[1],p[2]);if(!v){for(let[j,J]of[[5,0],[-5,0],[0,5],[0,-5],[9,9],[-9,9],[9,-9],[-9,-9],[14,0],[-14,0],[0,14],[0,-14]])if(v=K.hit(p[1]+j,p[2]+J),v)break}if(!v||v.a<25||v.solid)return;let S=-1e9,w=null;if(v.r.forEach((j,J)=>{let et=v.r[(J+1)%v.r.length],gt=Math.hypot(et[0]-j[0],et[1]-j[1]);if(gt<3.2)return;let St=-(et[1]-j[1])/gt,ut=(et[0]-j[0])/gt,rt=(j[0]+et[0])/2,V=(j[1]+et[1])/2,ht=Math.min(gt,16)*0.5-m(rt+St*4,V+ut*4);if(ht>S)S=ht,w=[rt,V,St,ut,gt]}),!w)return;let[R,b,T,U,z]=w,y=v.cx.toFixed(0)+v.cz.toFixed(0),C=0;while(g.has(y+C))C++;g.add(y+C);let P=Math.min(z*0.9,/歯科|クリニ|医院|保育|薬局/.test(p[0])?5.2:8.5),L=P*100/680,N=v.g+Math.min(v.h-L-0.15,3.35+C*(L+0.25));if(N<v.g+2)return;let I=0.34,M=U,E=-T,A=[R+T*I-M*P/2,N,b+U*I-E*P/2],D=[R+T*I+M*P/2,N,b+U*I+E*P/2],F=x%6/6,G=F+0.16666666666666666,B=(x/6|0)/r,X=B+1/r;h.quad(A,D,[D[0],N+L,D[2]],[A[0],N+L,A[2]],[{uv:[F,X]},{uv:[G,X]},{uv:[G,B]},{uv:[F,B]}]),f.col=[0.35,0.36,0.37],f.box(R+T*(I-0.17),N-0.05,b+U*(I-0.17),P+0.1,L+0.1,0.3,Math.atan2(E,M),!0)});let _=new ne(h.geo(),Ds(u,1.25));_.receiveShadow=!0,t.add(_);let d=new ne(f.geo(),Ar());d.castShadow=!0,t.add(d)}var zh=(t,e,n,i,s,a,r,o,l,u=1.3,h=40)=>{let f=fc(Math.round(r*h),Math.round(o*h),(d)=>{d.scale(h,h),l(d,r,o)}),c=new Ce({uv:2}),g=a,m=-s;c.quad([e-g*r/2,n,i-m*r/2],[e+g*r/2,n,i+m*r/2],[e+g*r/2,n+o,i+m*r/2],[e-g*r/2,n+o,i-m*r/2],Oh);let _=new ne(c.geo(),Ds(f,u));return _.castShadow=!0,t.add(_),_};function Hp(t,e,n){let i=1e9,s=null;return t.r.forEach((a,r)=>{let o=t.r[(r+1)%t.r.length],l=o[0]-a[0],u=o[1]-a[1],h=Math.hypot(l,u);if(h<4)return;let f=Lt(((e-a[0])*l+(n-a[1])*u)/(h*h),0.12,0.88),c=a[0]+l*f,g=a[1]+u*f,m=Math.hypot(c-e,g-n);if(m<i)i=m,s=[c-u/h*0.25,g+l/h*0.25,-u/h,l/h,h]}),s}function t_(t){let e=K.hit(605,832);if(!e)return;let n=e.g+e.h,i="#b5177b",s=(h,f,c)=>{h.fillStyle=i,h.fillRect(0,0,f,c),Zn(h,"AEON",f/2,c*0.74,c*0.66,"#fff","900","center")},a=(h,f,c)=>{h.fillStyle="#15151a",h.fillRect(0,0,f,c),Zn(h,"AEON CINEMA",f/2,c*0.68,c*0.5,"#fff","bold","center")};for(let[h,f,c,g,m,_]of[[660,800,11,4.2,s,-5.6],[560,690,11,4.2,s,-5.6],[690,900,11,4.2,s,-5.6],[575,700,12,2.6,a,-4.5],[530,720,10,3.8,s,-5.4],[560,830,11,4.2,s,-5.6],[640,960,11,4.2,s,-5.6],[600,905,12,2.6,a,-4.5],[630,745,9,2.4,(d,p,x)=>{d.fillStyle="#d3202a",d.fillRect(0,0,p,x),Zn(d,"専門店街",p/2,x*0.72,x*0.6,"#fff","bold","center")},-5]]){let d=Hp(e,h,f);if(d)zh(t,d[0],n+_,d[1],d[2],d[3],c,g,m)}let r=new Ce;r.col=ci(13216140),r.box(622,n-0.6,742,12,6.2,5,1.05);let o=new ne(r.geo(),Ar());o.castShadow=!0,t.add(o);let l=Math.cos(1.05),u=Math.sin(1.05);for(let h of[1,-1])zh(t,622-u*2.6*h,n+1.2,742+l*2.6*h,-u*h,l*h,10,3.6,s)}function e_(t){let e=K.hit(406,352)||K.hit(402,354);if(!e)return;let n=e.g+e.h,i=(s,a,r)=>{s.fillStyle="#12408f",s.fillRect(0,0,a,r),Zn(s,"東横INN",a/2,r*0.74,r*0.62,"#fff","900","center")};for(let[s,a]of[[380,370],[406,385],[430,340],[400,320]]){let r=Hp(e,s,a);if(r)zh(t,r[0],n-3.4,r[1],r[2],r[3],Math.min(9.5,r[4]*0.85),2.3,i,1.6)}}function n_(t){let e=K.tollB;if(!e)return;let n=new Ce,i=e.r.length,s=0,a=null;e.r.forEach((b,T)=>{let U=e.r[(T+1)%i],z=Math.hypot(U[0]-b[0],U[1]-b[1]);if(z>s)s=z,a=Math.atan2(U[1]-b[1],U[0]-b[0])});let r=Math.cos(a),o=Math.sin(a),l=e.r.map((b)=>[b[0]*r+b[1]*o,-b[0]*o+b[1]*r]),u=Math.min(...l.map((b)=>b[0])),h=Math.max(...l.map((b)=>b[0])),f=Math.min(...l.map((b)=>b[1])),c=Math.max(...l.map((b)=>b[1])),g=h-u,m=c-f,_=(u+h)/2,d=(f+c)/2,p=(b,T)=>[b*r-T*o,b*o+T*r],x=e.g,v=Math.max(6.4,e.h),S=(b,T,U,z,y,C,P)=>{let L=p(b,T);n.box(L[0],U,L[1],z,y,C,a,P)};n.col=[0.78,0.79,0.78],S(_,d,x+v-1.1,g,1.1,m,!0),n.col=[0.09,0.33,0.19],S(_,d,x+v-0.75,g+0.15,0.42,m+0.15,!0);let w=Math.round(g/6.2);for(let b=0;b<=w;b++){let T=u+1.6+(g-3.2)*b/w;n.col=[0.52,0.52,0.5],S(T,d,x-0.1,1.7,0.32,26),n.col=[0.8,0.7,0.08],S(T,d-13.4,x-0.1,1.2,1,0.7),S(T,d+13.4,x-0.1,1.2,1,0.7),n.col=[0.72,0.74,0.74],S(T,d,x+0.2,1.5,2.5,2.8),n.col=[0.05,0.08,0.1],S(T,d,x+1.25,1.56,0.95,2.3),n.col=[0.6,0.62,0.62];for(let U of[-1,1])S(T,d+U*m*0.34,x,0.38,v-1,0.38);if(b<w){let U=T+(g-3.2)/w/2;n.col=b%3===1?[0.1,0.28,0.62]:[0.42,0.16,0.5];for(let z of[-1,1])S(U,d+z*(m/2+0.12),x+v-2.2,2.6,0.95,0.12,!0);n.col=[0.02,0.55,0.22];for(let z of[-1,1])S(U+1.9,d+z*(m/2+0.12),x+v-2.1,0.7,0.7,0.12,!0)}}let R=new ne(n.geo(),Ar());R.castShadow=R.receiveShadow=!0,t.add(R)}function Gp(t,e){Z1(t,e),Y1(t),Q1(t),t_(t),e_(t),n_(t)}var wi=-620.5,Pa=-565.7,dc=11,Bi=5.78,Wp=[-667,-574];function Vp(t,e){let n=new Oe,i=K.stdBin,s={roughness:0.72,side:Ae};t.add(n),K.stdGroup=n;let a=(I,M,E=!0)=>{let A=new ne(I,M);return A.castShadow=E,A.receiveShadow=!0,n.add(A),A},r=160,o=2,l=-782,u=-700,h=new Float32Array(r*140).fill(-1),f=[0.8,0.8,0.78];for(let I of K.std){let M=new Float32Array(i,I.pos,I.n*3),E=I.uv>=0?new Float32Array(i,I.uv,I.n*2):null,A=[],D=[];for(let G=0;G<I.n;G+=3){let B=M.subarray(G*3,G*3+9),X=Math.max(B[1],B[4],B[7]),j=Math.min(B[1],B[4],B[7]),J=(B[0]+B[3]+B[6])/3,et=B[3]-B[0],gt=B[4]-B[1],St=B[5]-B[2],ut=B[6]-B[0],rt=B[7]-B[1],V=B[8]-B[2],ht=gt*V-St*rt,ct=St*ut-et*V,ot=et*rt-gt*ut,Mt=Math.hypot(ht,ct,ot)||1,Et=Math.abs(J-wi)>44;if(Et&&Math.abs(ct/Mt)<0.12&&X>29)continue;for(let Nt=0;Nt<9;Nt++)A.push(B[Nt]);if(E)for(let Nt=0;Nt<6;Nt++)D.push(E[G*2+Nt]);if(Et&&j>27){let Nt=(B[5]-B[8])*(B[0]-B[6])+(B[6]-B[3])*(B[2]-B[8]);if(Math.abs(Nt)<0.001)continue;let kt=Math.max(0,Math.floor((Math.min(B[0],B[3],B[6])-l)/o)),Ft=Math.min(r-1,Math.ceil((Math.max(B[0],B[3],B[6])-l)/o)),Zt=Math.max(0,Math.floor((Math.min(B[2],B[5],B[8])-u)/o)),Xt=Math.min(139,Math.ceil((Math.max(B[2],B[5],B[8])-u)/o));for(let q=Zt;q<=Xt;q++)for(let fe=kt;fe<=Ft;fe++){let Z=l+fe*o,nt=u+q*o,st=((B[5]-B[8])*(Z-B[6])+(B[6]-B[3])*(nt-B[8]))/Nt,xt=((B[8]-B[2])*(Z-B[6])+(B[0]-B[6])*(nt-B[8]))/Nt,it=1-st-xt;if(st>=-0.02&&xt>=-0.02&&it>=-0.02)h[q*r+fe]=Math.max(h[q*r+fe],st*B[1]+xt*B[4]+it*B[7])}}}let F=new _e;if(F.setAttribute("position",new Qt(A,3)),E)F.setAttribute("uv",new Qt(D,2));F.computeVertexNormals(),a(F,I.t?new be({map:e[I.t],...s}):new be({color:13816525,...s}))}let c=(I,M)=>{let E=Lt((I-l)/o,0,r-1.01),A=Lt((M-u)/o,0,138.99),D=E|0,F=A|0,G=E-D,B=A-F,X=0,j=0;for(let[J,et,gt]of[[D,F,(1-G)*(1-B)],[D+1,F,G*(1-B)],[D,F+1,(1-G)*B],[D+1,F+1,G*B]]){let St=h[et*r+J];if(St>0)X+=St*(gt+0.0001),j+=gt+0.0001}return j>0.02?X/j:-1},g=gn(1024,1400,(I,M,E)=>{let A=M/100,D=(j)=>M/2+j*A,F=(j)=>E/2+j*A;I.fillStyle="#3f7a35",I.fillRect(0,0,M,E);for(let j=-10;j<10;j++)I.fillStyle=j%2?"#4b8c3c":"#3d7a33",I.fillRect(D(-37),F(j*5.83),74*A,5.83*A);let G=je(4);for(let j=0;j<9000;j++)I.fillStyle=`rgba(${G()<0.5?"20,50,15":"160,200,110"},.06)`,I.fillRect(G()*M,G()*E,3,7);I.strokeStyle="rgba(255,255,255,.93)",I.lineWidth=0.16*A;let B=(j,J,et,gt)=>I.strokeRect(D(j),F(J),et*A,gt*A),X=(j,J,et,gt,St)=>{I.beginPath(),I.arc(D(j),F(J),et*A,gt,St),I.stroke()};B(-34,-52.5,68,105),I.beginPath(),I.moveTo(D(-34),F(0)),I.lineTo(D(34),F(0)),I.stroke(),X(0,0,9.15,0,7);for(let j of[-1,1]){let J=j*52.5;B(-20.16,j<0?J:J-16.5,40.32,16.5),B(-9.16,j<0?J:J-5.5,18.32,5.5),X(0,J-j*11,9.15,j<0?0.64:Math.PI+0.64,j<0?Math.PI-0.64:2*Math.PI-0.64)}},{flipY:!1});{let I=new Ce({uv:2});I.quad([wi-47,Bi,Pa+72],[wi+47,Bi,Pa+72],[wi+47,Bi,Pa-72],[wi-47,Bi,Pa-72],[{uv:[0.03,0.996]},{uv:[0.97,0.996]},{uv:[0.97,0.004]},{uv:[0.03,0.004]}]),a(I.geo(),new be({map:g,roughness:0.95}),!1)}let m=new Ce,_=new Ce({uv:2});for(let I of[-1,1]){let M=Pa+I*52.5;m.col=[0.9,0.9,0.9];for(let E of[-3.66,3.66])m.cyl(wi+E,Bi,M,0.06,2.44,6);m.bar([wi-3.66,Bi+2.44,M],[wi+3.66,Bi+2.44,M],0.06);for(let E=0;E<=12;E++){let A=wi-3.66+E*0.61;m.col=[0.7,0.7,0.7],m.bar([A,Bi+2.4,M],[A,Bi,M+I*2],0.012)}}let d=(I,M,E,A)=>{let D=Math.sin(I),F=-Math.cos(I),G=(Math.abs(D/M)**A+Math.abs(F/E)**A)**(-1/A);return[wi+D*G,Pa+F*G]},p=(I)=>{let M=Math.abs(Math.sin(I));return Nn(0.36,0.93,M)},x=[[0,6.9,7.1,1],[0.02,7.4,7.6,0],[0.29,11.2,13.4,0],[0.295,11.6,16.2,1],[0.33,12.2,16.4,2],[0.57,16.6,26,0],[0.575,16.9,29.6,1],[0.6,17.2,29.8,2],[0.955,23,42,0],[1,23,42,2]],v=64,S=(I)=>d(I,122,119,2.1),w=(I)=>d(I,45.6,70.5,6);for(let I of[-1,1]){let E=Math.PI-0.3,A=(V,ht)=>{let ct=I*Gt(0.3,E,V/v),ot=w(ct),Mt=S(ct),[Et,Nt,kt]=x[ht],Ft=p(ct);return[Gt(ot[0],Mt[0],Et),Gt(Nt,kt,Ft),Gt(ot[1],Mt[1],Et)]},D=0;for(let V=0;V<v;V++){let ht=A(V,5),ct=A(V+1,5),ot=Math.hypot(ht[0]-ct[0],ht[2]-ct[2]);for(let Mt=0;Mt<x.length-1;Mt++){let Et=A(V,Mt),Nt=A(V+1,Mt),kt=A(V+1,Mt+1),Ft=A(V,Mt+1),Zt=x[Mt+1][3],Xt=x[Mt][0]*80,q=x[Mt+1][0]*80,fe=Mt<2?0:Mt<5?1:2,Z=[[D,Xt],[D+ot,Xt],[D+ot,q],[D,q]].map((nt)=>({uv:[nt[0]/64,Zt===0?(fe*86+(nt[1]-[1.6,26.4,48][fe])/28*84+1)/260:0.999]}));if(_.col=Zt===0?[1,1,1]:[0.6,0.6,0.58],I>0)_.quad(Et,Ft,kt,Nt,[Z[0],Z[3],Z[2],Z[1]]);else _.quad(Et,Nt,kt,Ft,Z)}D+=ot}let F=(V,ht,ct)=>{let ot=I*Gt(0.3,E,V/v),Mt=d(ot,122+ct,119+ct,2.1),Et=Gt(dc-0.3,Gt(24.2,43.2,p(ot)),ht);return[Mt[0],Et,Mt[1]]},G=[[0,0],[0.16,0],[0.17,-2.2],[0.27,-2.2],[0.28,0],[0.56,0],[0.8,4.6],[0.93,8.4],[1,8.8]];for(let V=0;V<v;V++){let ht=Math.abs(V+0.5-v/2)/v,ct=ht<0.13;for(let kt=0;kt<G.length-1;kt++){let Ft=F(V,...G[kt]),Zt=F(V+1,...G[kt]),Xt=F(V+1,...G[kt+1]),q=F(V,...G[kt+1]),fe=kt===2;if(m.col=fe?[0.05,0.06,0.07]:kt===1||kt===3?[0.55,0.55,0.53]:kt>4&&kt<7?[0.62,0.615,0.59]:f,ct&&(kt===4||kt===0))m.col=[0.1,0.2,0.36];if(I>0)m.quad(Zt,Ft,q,Xt);else m.quad(Ft,Zt,Xt,q)}let ot=F(V,1,8.8),Mt=F(V+1,1,8.8),Et=A(V+1,9),Nt=A(V,9);if(m.col=f,I>0)m.quad(Mt,ot,Nt,Et);else m.quad(ot,Mt,Et,Nt);if(V%2===0){let kt=F(V,0.5,0.05),Ft=F(V,0.93,8.2),Zt=F(V,0.93,1.5);m.col=[0.84,0.84,0.82],m.bar(kt,Ft,0.42,0.3);let Xt=I*Gt(0.3,E,V/v);for(let q=0;q<3;q++){let fe=0.56+q*0.12,Z=fe+0.12,nt=(st)=>st<0.8?(st-0.56)/0.24*4.6:4.6+(st-0.8)/0.13*3.8;m.tri(F(V,fe,nt(fe)),F(V,Z,nt(Z)),F(V,fe,nt(fe)+1.4+q)),m.tri(F(V,Z,nt(Z)),F(V,fe,nt(fe)),F(V,fe,nt(fe)+1.4+q))}}if(ct&&V%1===0){m.col=[0.55,0.6,0.64];for(let kt of[0.28,0.37,0.46,0.56])m.bar(F(V,kt,0.06),F(V+1,kt,0.06),0.07);m.bar(F(V,0.28,0.06),F(V,0.56,0.06),0.07)}if(!ct&&V%8===3){m.col=[0.13,0.15,0.17];for(let kt of[0.34,0.42,0.5]){let Ft=F(V,kt,0),Zt=F(V+1,kt,0),Xt=F(V+1,kt,3.2),q=F(V,kt,3.2);m.quad(Ft,Zt,Xt,q),m.quad(q,Xt,Zt,Ft),m.bar([q[0],q[1]+1,q[2]],[Xt[0],Xt[1]+1,Xt[2]],0.05)}m.bar(F(V,0.3,3.1),F(V,0.52,3.1),0.16),m.bar(F(V+1,0.3,3.1),F(V+1,0.52,3.1),0.16)}}m.col=[0.5,0.45,0.38];for(let V=0;V<v;V++){let ht=(Nt,kt)=>{let Ft=I*Gt(0.3,E,Nt/v),Zt=d(Ft,kt,kt-1.5,2);return[Zt[0],dc-0.06,Zt[1]]},ct=ht(V,118),ot=ht(V+1,118),Mt=ht(V+1,139),Et=ht(V,139);if(I>0)m.quad(ct,Et,Mt,ot);else m.quad(ot,Mt,Et,ct)}let B=I<0?Wp[0]:Wp[1],X=I<0?-688:-683,j=I<0?-443:-449,J=36,et=12,gt=[],St=(V)=>{let ht=B;for(let ct=1;ct<110;ct++){let ot=B+I*ct,Mt=Math.round((ot-l)/o),Et=Math.round((V-u)/o);if(h[Et*r+Mt]>0)ht=ot;else if(ct>3)break}return ht};for(let V=0;V<=J;V++)gt.push(St(Gt(X,j,V/J)));for(let V=0;V<2;V++)for(let ht=1;ht<J;ht++)gt[ht]=(gt[ht-1]+gt[ht]*2+gt[ht+1])/4;let ut=(V,ht,ct)=>{let ot=Gt(X,j,V/J),Mt=Gt(B+I*0.6,gt[V]-I*0.4,ht),Et=c(Mt,ot);if(Et<0)Et=c(Gt(Mt,B,0.06),ot);if(Et<0)Et=40;return[Mt,Et-ct,ot]},rt=(V,ht)=>1.1+(2+4.6*Math.sin(Math.PI*Lt(V/J,0.04,0.96)))*(1-0.72*ht);for(let V=0;V<J;V++)for(let ht=0;ht<et;ht++){let ct=ht/et,ot=(ht+1)/et,Mt=ut(V,ct,0.9),Et=ut(V+1,ct,0.9),Nt=ut(V+1,ot,0.9),kt=ut(V,ot,0.9);if(m.col=ht%2?[0.62,0.62,0.57]:[0.55,0.55,0.5],I>0)m.quad(kt,Nt,Et,Mt);else m.quad(Mt,Et,Nt,kt)}m.col=[0.33,0.35,0.35];for(let V=0;V<=J;V++){if(Math.abs(gt[V]-B)<5)continue;for(let ht=0;ht<et;ht++){let ct=ht/et,ot=(ht+1)/et,Mt=ut(V,ct,rt(V,ct)),Et=ut(V,ot,rt(V,ot)),Nt=ut(V,(ct+ot)/2,1);if(m.bar(Mt,Et,0.16),m.bar(Mt,Nt,0.1),m.bar(Nt,Et,0.1),V<J&&ht%2===0){let kt=ut(V+1,ct,rt(V+1,ct));m.bar(Mt,kt,0.14),m.bar(Mt,ut(V+0.5|0,ct,1),0.08),m.bar(ut(V,ct,1),kt,0.09)}}}for(let V=0;V<J;V++){m.col=[0.72,0.74,0.75];let ht=ut(V,1,-0.12),ct=ut(V+1,1,-0.12),ot=ut(V+1,1,1.5),Mt=ut(V,1,1.5);m.quad(ht,ct,ot,Mt),m.quad(Mt,ot,ct,ht);let Et=ut(V,0,-0.1),Nt=ut(V+1,0,-0.1),kt=ut(V+1,0,1.6),Ft=ut(V,0,1.6);m.col=[0.45,0.52,0.56],m.quad(Et,Nt,kt,Ft),m.quad(Ft,kt,Nt,Et)}for(let V=4;V<J-3;V++)for(let ht=0;ht<3;ht++){let ct=ut(V,0,2.3),ot=ut(V+1,0,2.3),Mt=Gt(ct[0],ot[0],ht/3)-I*0.5,Et=Gt(ct[1],ot[1],ht/3),Nt=Gt(ct[2],ot[2],ht/3);K.flood||=[],K.flood.push([Mt,Et,Nt,-I])}m.col=[0.36,0.38,0.39];for(let V of[1,J-1]){let ht=ut(V,0.1,1.5),ct=Gt(X,j,V/J);for(let[ot,Mt]of[[0,0],[I*5,0],[0,V===1?7:-7],[I*5,V===1?7:-7]])m.bar([ht[0]+ot,dc-0.2,ct+Mt],[ht[0]+ot,ut(Lt(V+(Mt?V===1?1:-1:0),0,J),0.15,2)[1],ct+Mt],0.55);for(let ot=dc+4;ot<ht[1]-5;ot+=5)m.bar([ht[0],ot,ct],[ht[0]+I*5,ot+5,ct],0.22),m.bar([ht[0]+I*5,ot,ct],[ht[0],ot+5,ct],0.22),m.bar([ht[0],ot,ct],[ht[0]+I*5,ot,ct],0.22)}for(let V=5;V<v-4;V+=3){let ht=F(V,1,3),ct=null,ot=1e9;for(let[Mt,Et]of[[0,0.72],[0,0.9]]){let Nt=Lt(Math.round((ht[2]-X)/(j-X)*J)+Mt,1,J-1),kt=Lt((ht[0]-B)/(gt[Nt]-B),0.1,0.97),Ft=ut(Nt,Lt(kt+(Et-0.8)*0.5,0.05,0.97),rt(Nt,kt));m.col=[0.4,0.42,0.43],m.bar(ht,Ft,0.3);let Zt=Math.hypot(Ft[0]-ht[0],Ft[2]-ht[2]);if(Zt<ot)ot=Zt,ct=Ft}}}let R=gn(1024,1024,(I,M,E)=>{let A=je(12);I.fillStyle="#9aa0a1",I.fillRect(0,0,M,E);let D=M/64,F=E/260;for(let G=0;G<3;G++){let B=G*86;for(let j=0;j<8;j++){let J=j*8,et=A(),gt=G===0?[34,58,104]:et<0.3?[58,142,104]:et<0.66?[70,104,150]:[150,164,172];for(let St=0;St<22;St++)for(let ut=0;ut<14;ut++){let rt=0.82+A()*0.3;I.fillStyle=`rgb(${gt.map((V)=>V*rt|0).join()})`,I.fillRect((J+0.8+ut*0.47)*D,(B+2+St*82/22)*F,0.41*D,2.3109090909090906*F)}}}},{flipY:!1});R.wrapS=ua;let b=(I)=>(I.onBeforeCompile=(M)=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <map_fragment>",`if(abs(vQ.x+620.5)<46.2)discard;
#include <map_fragment>`)},I);a(_.geo(),b(new be({map:R,vertexColors:!0,roughness:0.8,side:Ae}))),a(m.geo(),new be({vertexColors:!0,roughness:0.62,side:Ae}));let T=new be({color:15265006,emissive:15397631,emissiveIntensity:0}),U=new un(new _i(0.5,0.75,1.5),T,K.flood.length),z=new De;K.flood.forEach((I,M)=>{z.position.set(I[0],I[1],I[2]),z.rotation.set(0,0,I[3]*-0.7),z.updateMatrix(),U.setMatrixAt(M,z.matrix)}),n.add(U),K.floodMat=T;let y='"BIZ UDPGothic","Hiragino Sans",Meiryo,sans-serif',C=(I,M,E,A,D,F,G)=>{let B=new ne(new oi(D,F),G);if(B.position.set(I,M,E),A<0)B.rotation.y=Math.PI;return n.add(B),B},P=gn(1024,72,(I,M,E)=>{I.fillStyle="#d0d1cc",I.fillRect(0,0,M,E),I.fillStyle="#20282d",I.font=`900 58px ${y}`,I.textAlign="center",I.fillText("SAITAMA STADIUM 2002",M/2,58,M-20)});K.stdSign=C(-620.5,21.6,-445.4,1,27,1.9,Ds(P,0.5));let L=gn(1024,420,(I,M,E)=>{let A=I.createLinearGradient(0,0,M,0);A.addColorStop(0,"#a30f1c"),A.addColorStop(1,"#d81f2e"),I.fillStyle=A,I.fillRect(0,0,M,E),I.fillStyle="#fff",I.textAlign="center",I.font=`900 96px ${y}`,I.fillText("SAITAMA",M/2,180),I.fillText("STADIUM 2002",M/2,300,M-60)}),N=Ds(L,1.6,{roughness:0.3});K.vis=[C(-620.5,33.2,-681.6,1,25,9.6,N),C(-620.5,32,-454.4,-1,25,9.6,N)]}var Ia=[{id:"station",name:"浦和美園駅",kind:"埼玉高速鉄道の終点",x:288,z:453,up:25,text:"埼玉高速鉄道の終点。ホームは地上にあり、南へ出た電車は500mほど先で地下へ潜ります。",view:{x:292,z:462,d:210,yaw:0.55,pitch:0.42},walk:[352,424,1.75,1.8,0.1]},{id:"stadium",name:"埼玉スタジアム2002",kind:"サッカー専用スタジアム",x:-617,z:-565,up:62,text:"2002年のワールドカップで使われた、国内最大級のサッカー専用スタジアム。",rows:[["収容","約63,700人"],["開場","2001年"]],view:{x:-615,z:-560,d:430,yaw:0.7,pitch:0.42},walk:[-585,-372,0.15,1.8,0.1]},{id:"aeon",name:"イオンモール浦和美園",kind:"大型ショッピングモール",x:605,z:830,up:30,text:"全長300mを超える大型モール。屋上と北側の立体駐車場も再現しています。",view:{x:610,z:830,d:430,yaw:0.95,pitch:0.48},walk:[702,742,1.1,1.8,0.08]},{id:"depot",name:"浦和美園車両基地",kind:"電車の車庫",x:4,z:141,up:14,text:"埼玉高速鉄道の車両基地。2000系が並ぶ線路の横を、スタジアムへの歩行者専用道が通ります。",view:{x:10,z:130,d:260,yaw:0.9,pitch:0.45},walk:[152,232,0.98,1.8,0.02]},{id:"condo",name:"マンション街",kind:"美園の高層住宅",x:560,z:100,up:62,text:"駅の北東に並ぶ高層マンション。ベランダのガラスまで作っています。",view:{x:560,z:100,d:380,yaw:0.5,pitch:0.34},walk:[430,205,-0.8,1.8,0.16]},{id:"toll",name:"東北自動車道 浦和料金所",kind:"高速道路の本線料金所",x:-345,z:520,up:14,text:"東北自動車道の起点近くにある本線料金所です。",view:{x:-345,z:520,d:260,yaw:0.45,pitch:0.4}},{id:"river",name:"綾瀬川のほとり",kind:"川と田んぼ",x:1050,z:-520,up:6,text:"街の東を流れる綾瀬川。区画整理の街並みから、田んぼの風景へ切り替わります。",view:{x:1050,z:-520,d:420,yaw:0.4,pitch:0.35}},{id:"r463",name:"国道463号と店の並び",kind:"ロードサイド",x:960,z:1000,up:14,text:"東西に走る国道463号の沿道に、大型店が並びます。",view:{x:960,z:1000,d:260,yaw:0.3,pitch:0.4}}],Hh=[{name:"浦和美園",text:"高さも建物の形も、国の3D都市データと航空写真から起こした実寸の街です。",a:{x:180,z:250,d:1250,yaw:0.75,pitch:0.46},b:{yaw:1.15,d:1080},T:9},{name:"浦和美園駅",text:"埼玉高速鉄道の終点。白い駅舎の南から、地上のホームに電車が入ってきます。",a:{x:300,z:480,d:175,yaw:0.35,pitch:0.3,up:6},b:{yaw:1,d:150},T:11},{name:"マンション街",text:"駅の北東に並ぶ高層住宅。",a:{x:555,z:110,d:330,yaw:0.2,pitch:0.22,up:14},b:{yaw:0.75},T:9},{name:"イオンモール浦和美園",text:"南北300m超の大型モール。屋上も駐車場になっています。",a:{x:610,z:800,d:360,yaw:1.5,pitch:0.34,up:6},b:{yaw:1,d:320},T:10},{name:"車両基地とスタジアム通り",text:"試合の日は、線路沿いの歩行者専用道が人で埋まります。",a:{x:60,z:160,d:190,yaw:1,pitch:0.26,up:4},b:{x:-90,z:10},T:11},{name:"埼玉スタジアム2002",text:"約6万3,700人を収容する、サッカー専用スタジアム。",a:{x:-615,z:-555,d:370,yaw:0.55,pitch:0.2,up:14},b:{yaw:1.35,pitch:0.42,d:330},T:14}];function qp(){let t=document.querySelector("#labels"),e=[],n=(u,h,f,c,g,m,_)=>{let d=document.createElement("div");d.className="lb "+h,d.innerHTML="<span></span>",d.firstChild.textContent=u,t.append(d);let p={e:d,x:f,y:c,z:g,pr:m,far:_,on:!1,w:0};return e.push(p),p};for(let u of Ia)n(u.name,"big",u.x,oe(u.x,u.z)+u.up,u.z,0,5200);{let u=n("キャンピングカー","big",0,0,0,0,1600);K.camperLabel=(h,f)=>{u.x=h.x,u.y=h.y+3.1,u.z=h.z,u.far=f?0:1600}}let i=new Set(Ia.map((u)=>u.name)),s=/transit|bicycle|artwork|grandstand|parking|^etc$|^yes$|station$/,a={neighbourhood:[1,2400,"area"],quarter:[1,2400,"area"],school:[2,1000,""],university:[2,1100,""],park:[3,700,"green"],mall:[2,900,""],supermarket:[3,600,""],hotel:[3,800,""],library:[3,500,""],fire_station:[3,600,""],place_of_worship:[4,380,""],pitch:[4,420,"green"]};for(let[u,h,f,c]of K.map.poi){if(s.test(c)||i.has(u)||/イオンモール|スタンド$|\(/.test(u))continue;i.add(u);let[g,m,_]=a[c]||[5,240,""],d=K.hit(h,f);n(u,_,h,(d?d.g+d.h:oe(h,f))+(_==="area"?40:2.5),f,g,m)}let r=new tt,o=[],l=0;K.labels=(u,h,f,c,g)=>{if(document.body.classList.contains("nolabel")||document.body.classList.contains("clean"))return;if(l++%6===0){o.length=0;let _=[];for(let x of e){let v=Math.hypot(x.x-u.position.x,x.y-u.position.y,x.z-u.position.z);x.d=v,x.want=!1;let S=x.far;if(c==="walk")S=Math.min(S,x.pr===0?900:170);if(v>S||x.e.classList.contains("area")&&(v<260||c==="walk"))continue;if(r.set(x.x,x.y,x.z).project(u),r.z>1||Math.abs(r.x)>1.05||r.y>0.96||r.y<-1)continue;if(g<60){let w=!1,R=Math.min(40,v/4|0);for(let b=1;b<R;b++){let T=b/R,U=u.position.x+(x.x-u.position.x)*T,z=u.position.z+(x.z-u.position.z)*T,y=u.position.y+(x.y-u.position.y)*T,C=K.hit(U,z);if(C&&C.g+C.h>y+0.5&&Math.hypot(U-x.x,z-x.z)>25){w=!0;break}}if(w)continue}_.push(x)}_.sort((x,v)=>x.pr-v.pr||x.d-v.d);let d=0,p=h<760?14:34;for(let x of _){if(d>=p)break;r.set(x.x,x.y,x.z).project(u);let v=(r.x*0.5+0.5)*h,S=(0.5-r.y*0.5)*f,w=(x.w||=x.e.offsetWidth||90)/2+5,R=x.pr?24:34;if(o.some((b)=>Math.abs(b[0]-v)<b[2]+w&&Math.abs(b[1]-S)<(b[3]+R)/2+2))continue;o.push([v,S,w,R]),x.want=!0,d++}}for(let _ of e){if(_.want!==_.on)_.on=_.want,_.e.classList.toggle("on",_.on);if(_.on)r.set(_.x,_.y,_.z).project(u),_.e.style.transform=`translate(${((r.x*0.5+0.5)*h).toFixed(1)}px,${((0.5-r.y*0.5)*f).toFixed(1)}px) translate(-50%,-100%)`}}}var Je=2.65,i_=0.308,Fs=0.7075,Ns={head:{value:0},brake:{value:0},inn:{value:1},clear:{value:0}};function s_(t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(a)=>new Uint8Array(t,4+e+a[0],a[1]),s={};for(let[a,r]of Object.entries(n.parts)){let o=(p,x)=>{let v=new Uint8Array(r.nv*x);return Tn.decodeVertexBuffer(v,r.nv,x,i(p)),v.buffer},l=(p)=>{let x=new Uint32Array(p[2]);return Tn.decodeIndexBuffer(new Uint8Array(x.buffer),p[2],4,i(p)),new Te(x,1)},u=new Uint16Array(o(r.p,8)),h=new Int8Array(o(r.n,4)),f=new Uint8Array(o(r.c,4)),c=new Float32Array(r.nv*3),g=new Float32Array(r.nv*3),m=new Uint8Array(r.nv*4),_=new Uint8Array(r.nv*4);for(let p=0;p<r.nv;p++){let x=n.mats[u[p*4+3]];for(let v=0;v<3;v++)c[p*3+v]=r.lo[v]+u[p*4+v]*r.sc,g[p*3+v]=x.c[v],_[p*4+v]=f[p*4+v];if(m.set([x.r*255,x.m*255,x.k*255,x.e*60],p*4),_[p*4+3]=(x.a??1)*255,x.e===1&&c[p*3]>0)m[p*4+3]=0}let d={position:new Te(c,3),normal:new Te(h,4,!0),color:new Te(g,3),aM:new Te(m,4,!0),aL:new Te(_,4,!0)};s[a]=r.i.map((p)=>{let x=new _e;for(let v in d)x.setAttribute(v,d[v]);return x.setIndex(l(p)),x.computeBoundingSphere(),x}),s[a].at=r.at,s[a].lo=r.lo}return{parts:s,quads:n.quads}}var a_="varying vec4 vM,vL;uniform float uNight,uHead,uBrake,uInn,uClear;";function Gh(t,e,n){return t.customProgramCacheKey=()=>"camper"+e,t.onBeforeCompile=(i)=>{Object.assign(i.uniforms,{uNight:le.uNight,uHead:Ns.head,uBrake:Ns.brake,uInn:Ns.inn,uClear:Ns.clear}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aM,aL;varying vec4 vM,vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=aM;vL=aL;`),i.fragmentShader=n(i.fragmentShader.replace("#include <common>",`#include <common>
`+a_).replace("#include <roughnessmap_fragment>","float roughnessFactor=vM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"))},t}var r_=()=>Gh(new ga({vertexColors:!0,clearcoat:1,clearcoatRoughness:0.05,side:Ae}),"body",(t)=>t.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=vM.z;`).replace("#include <aomap_fragment>","float vao=vL.r;reflectedLight.indirectDiffuse*=vao;{float so=computeSpecularOcclusion(saturate(dot(geometryNormal,geometryViewDir)),vao,material.roughness);reflectedLight.indirectSpecular*=so;clearcoatSpecularIndirect*=so;}").replace("#include <emissivemap_fragment>","float kd=vM.w*4.25;if(kd>1.5)totalEmissiveRadiance+=vec3(1.7,.03,.02)*(.03+uHead*.75+uBrake*2.6);else if(kd>.5)totalEmissiveRadiance+=vec3(1.,.95,.84)*uHead*7.;")),o_=()=>Gh(new be({vertexColors:!0,side:Ae}),"inside",(t)=>t.replace("#include <aomap_fragment>","vec3 bk=vL.rgb*vL.rgb*4.;reflectedLight.directDiffuse*=.55;reflectedLight.indirectDiffuse=diffuseColor.rgb*bk*uInn;reflectedLight.indirectSpecular*=mix(min(1.,dot(bk,vec3(.6)))*.35,.8,step(.95,vM.y)*step(vM.x,.05));").replace("#include <emissivemap_fragment>","if(vM.w*4.25>2.5)totalEmissiveRadiance+=vec3(1.,.72,.42)*uNight*1.2;")),c_=()=>Gh(new be({color:0,transparent:!0,depthWrite:!1,side:Ae,forceSinglePass:!0,blending:Mo,blendSrc:So,blendDst:wo,blendEquation:Ki}),"glass",(e)=>e.replace("float roughnessFactor=vM.x;","float roughnessFactor=.03;diffuseColor.a=vL.a*(1.-uClear*.75);").replace("#include <aomap_fragment>","float rf=1.-uClear*.93;reflectedLight.indirectSpecular*=rf;reflectedLight.directSpecular*=rf;"));async function Xp(t,e,n){await Tn.ready;let{parts:i,quads:s}=s_(e),a=new Oe,r=new Oe,o={body:r_(),inside:o_(),glass:c_()},l=[],u=[];t.add(a),a.add(r);let h=(I)=>{let M=new Oe;return M.rotation.y=Math.PI,M.position.x=Je/2,I.add(M),M},f=h(r),c=(I,M,E={})=>{let A=new ne(I,M);return A.castShadow=A.receiveShadow=!0,Object.assign(A,E)},g=c(i.body[0],o.body),m=c(i.inside[0],o.inside,{castShadow:!1}),_=c(i.glass[0],o.glass,{castShadow:!1,receiveShadow:!1,renderOrder:3});f.add(g,m,_);let d=new un(i.wheel[0],o.body,4);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,a.add(d);let p=new Oe,x=new tt(0.78,0.62,0).normalize(),v=c(i.steer[0],o.inside,{castShadow:!1});p.position.set(...i.steer.at),p.add(v),f.add(p);let S=(I,M)=>{let E=new _e;E.setAttribute("position",new Qt(I.flatMap((D)=>D.slice(0,3)),3)),E.setAttribute("uv",new Qt(I.flatMap((D)=>[D[3],-D[4]]),2));let A=new ne(E,M);return f.add(A),A},w={tM:{value:n.mini},uC:{value:new Kt},uA:{value:0},uS:{value:new Kt},uK:{value:1}},R=S(s.screen,new On({side:Ae,uniforms:w,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D tM;uniform vec2 uC,uS;uniform float uA,uK;void main(){vec2 p=(v-vec2(.5,.38))*vec2(1.,.56);float c=cos(uA),s=sin(uA);vec2 q=vec2(p.x*c-p.y*s,p.x*s+p.y*c);vec3 m=texture2D(tM,uC+q*uS).rgb;m=mix(vec3(dot(m,vec3(.3,.6,.1))),m,.7)*1.5+.05;vec2 a=p*22.;float t=max(abs(a.x)*1.7+a.y-.55,-a.y-.55+abs(a.x)*.7);m=mix(m,vec3(1.),smoothstep(.22,.12,t));m=mix(m,vec3(.85,.06,.04),smoothstep(.06,-.02,t));gl_FragColor=vec4(m*uK,1.);}"})),b=document.createElement("canvas");b.width=512,b.height=224;let T=b.getContext("2d"),U=new $i(b);U.colorSpace=Wn;let z=S(s.gauge.map((I)=>[I[0]+0.019,I[1]+0.0058,I[2],I[3],I[4]]),new ri({map:U,side:Ae})),y="",C=(I,M,E)=>{let A=Math.round(I)+M+Math.floor(E*60);if(A===y)return;y=A;let D=T,F=150,G=122,B=92,X=(J)=>(140+J/140*260)*Math.PI/180;D.fillStyle="#050607",D.fillRect(0,0,512,224),D.strokeStyle=D.fillStyle="#e9eef0",D.textAlign="center",D.textBaseline="middle",D.font="bold 17px sans-serif";for(let J=0;J<=140;J+=10){let et=X(J),gt=J%20?7:13;if(D.lineWidth=J%20?2:4,D.beginPath(),D.moveTo(F+Math.cos(et)*B,G+Math.sin(et)*B),D.lineTo(F+Math.cos(et)*(B-gt),G+Math.sin(et)*(B-gt)),D.stroke(),J%20===0)D.fillText(J,F+Math.cos(et)*(B-28),G+Math.sin(et)*(B-28))}let j=X(Math.min(140,I));D.strokeStyle="#ff5a36",D.lineWidth=5,D.beginPath(),D.moveTo(F,G),D.lineTo(F+Math.cos(j)*(B-10),G+Math.sin(j)*(B-10)),D.stroke(),D.fillStyle="#15181a",D.beginPath(),D.arc(F,G,13,0,7),D.fill(),D.fillStyle="#e9eef0",D.font="bold 58px sans-serif",D.fillText(M,380,92),D.font="26px sans-serif",D.fillText(`${Math.floor(E)}:${String(Math.floor(E%1*60)).padStart(2,"0")}`,380,158),U.needsUpdate=!0},P=new De,L=new Vn().setFromBufferAttribute(i.body[0].attributes.position),N={root:a,body:r,front:Je/2-L.min.x,back:L.max.x-Je/2,height:L.max.y,light:Ns,tris:i.body[0].index.count/3,wheels(I,M,E){for(let A=0;A<4;A++){let D=A<2,F=A%2?1:-1;P.position.set(D?Je/2:-Je/2,i_+I[A],F*Fs),P.rotation.set(0,(F<0?Math.PI:0)+(D?M:0),F<0?E:-E,"YXZ"),P.updateMatrix(),d.setMatrixAt(A,P.matrix)}d.instanceMatrix.needsUpdate=!0,v.quaternion.setFromAxisAngle(x,M*9)},lod(I,M){let E=I>55?1:0;if(g.geometry!==i.body[E])g.geometry=i.body[E],d.geometry=i.wheel[E],_.geometry=i.glass[E];m.visible=v.visible=I<40,R.visible=z.visible=I<14,Ns.clear.value=Gt(Ns.clear.value,M?1:0,0.2),a.visible=I<2600},dash(I,M,E,A,D,F,G,B){w.uC.value.set((I-E.x0)/(E.x1-E.x0),(M-E.z0)/(E.z1-E.z0)),w.uS.value.set(190/(E.x1-E.x0),-190/(E.z1-E.z0)),w.uA.value=A-Math.PI/2,w.uK.value=0.12+B*0.75,z.material.color.setScalar(0.15+B*0.7),C(D,F,G)}};return N.wheels([0,0,0,0],0,0),N}var jp=(t)=>(t%=2*Math.PI,t>Math.PI?t-2*Math.PI:t<-Math.PI?t+2*Math.PI:t),pc=(t)=>{let e=new Map,n=(s,a)=>s*4096+a,i=(s)=>Math.floor(s/t)+2048;return{add(s,a,r,o=a,l=r){for(let u=i(a);u<=i(o);u++)for(let h=i(r);h<=i(l);h++){let f=n(u,h);e.has(f)?e.get(f).push(s):e.set(f,[s])}},near(s,a,r,o){for(let l=i(s-r);l<=i(s+r);l++)for(let u=i(a-r);u<=i(a+r);u++){let h=e.get(n(l,u));if(h){for(let f of h)if(!o.includes(f))o.push(f)}}return o},cell(s,a){return e.get(n(i(s),i(a)))}}};function Kp(t,e,n){let i=K.map.region,a=(t.front-t.back)/2,r=(t.front+t.back)/2,c={x:0,y:0,z:0,h:0,v:0,st:0,a:0,roll:0,gear:"P",on:!1,hit:0,out:0},g={view:0,d:9.2,yaw:0,off:0,offp:0,hold:0},m=[0,0,0,0],_=[0,0,0,0],d={y:0,vy:0,p:0,vp:0,r:0,vr:0},p=()=>Math.cos(c.h),x=()=>-Math.sin(c.h),v=pc(24),S=pc(12),w=pc(12);for(let Z of K.decks){let nt=Z[6];v.add(Z,Math.min(Z[0],Z[2])-nt,Math.min(Z[1],Z[3])-nt,Math.max(Z[0],Z[2])+nt,Math.max(Z[1],Z[3])+nt)}let R=(Z,nt,st,xt=0)=>{let it=Z[2]-Z[0],Tt=Z[3]-Z[1],At=it*it+Tt*Tt||1,H=((nt-Z[0])*it+(st-Z[1])*Tt)/At,k=Math.sqrt(At),Y=xt?0:0.7;if(H*k<-Y||H*k>k+Y||Math.abs((nt-Z[0])*Tt-(st-Z[1])*it)/k>Z[6]-xt)return null;return Z[4]+(Z[5]-Z[4])*Lt(H,0,1)},b=(Z,nt,st)=>{let xt=rn(Z,nt);for(let it of v.cell(Z,nt)||[]){let Tt=R(it,Z,nt);if(Tt!==null&&Tt>xt&&Tt-st<0.5)xt=Tt}return xt},T=(()=>{let Z;return(nt,st)=>{if(!Z){let At=document.createElement("canvas");At.width=1344,At.height=1408;let H=At.getContext("2d",{willReadFrequently:!0});H.drawImage(e.mask.image,0,0,1344,1408);let k=H.getImageData(0,0,1344,1408).data,Y=1892352,lt=new Uint8Array(Y),mt=new Uint8Array(Y),yt=new Uint8Array(Y);for(let _t=0;_t<Y;_t++)lt[_t]=k[_t*4],mt[_t]=k[_t*4+1],yt[_t]=k[_t*4+2];Z={W:1344,H:1408,r:lt,g:mt,b:yt}}let xt=Lt((st-i.z0)/(i.z1-i.z0)*Z.H|0,0,Z.H-1)*Z.W+Lt((nt-i.x0)/(i.x1-i.x0)*Z.W|0,0,Z.W-1);return[(Z.r[xt]-128)/16,Z.b[xt]/255,Z.g[xt]/255]}})();{let Z=pc(24);for(let nt of K.map.roads)if(!nt.b)for(let st=1;st<nt.p.length;st++){let xt=nt.p[st-1],it=nt.p[st],Tt=nt.w/2;Z.add([xt[0],xt[1],it[0],it[1],oe(xt[0],xt[1]),oe(it[0],it[1]),Tt],Math.min(xt[0],it[0])-Tt,Math.min(xt[1],it[1])-Tt,Math.max(xt[0],it[0])+Tt,Math.max(xt[1],it[1])+Tt)}for(let nt of K.decks){let st=nt[2]-nt[0],xt=nt[3]-nt[1],it=Math.hypot(st,xt);if(it<0.05)continue;let Tt=xt/it,At=-st/it,H=Math.ceil(it/2.5);for(let k of[-1,1])for(let Y=0;Y<H;Y++){let lt=(dt)=>[nt[0]+st*dt+Tt*k*(nt[6]-0.11),nt[1]+xt*dt+At*k*(nt[6]-0.11)],mt=lt(Y/H),yt=lt((Y+1)/H),_t=lt((Y+0.5)/H),at=nt[4]+(nt[5]-nt[4])*(Y+0.5)/H;if((v.cell(_t[0],_t[1])||[]).some((dt)=>{if(dt===nt)return!1;let Ct=R(dt,_t[0],_t[1],0.5);return Ct!==null&&Math.abs(Ct-at)<1})||(Z.cell(_t[0],_t[1])||[]).some((dt)=>{let Ct=R(dt,_t[0],_t[1]);return Ct!==null&&Math.abs(Ct-at)<1}))continue;S.add([mt[0],mt[1],yt[0],yt[1],at],_t[0],_t[1])}}}for(let[Z,nt]of K.poles)if(T(Z,nt)[0]<0.4&&cc(Z,nt)>1.7)w.add([Z,nt,0.16],Z,nt);for(let[Z,nt,st]of K.trees)if(!K.hit(Z,nt)&&!K.noTree(Z,nt)&&T(Z,nt)[0]<-0.3&&cc(Z,nt)>1.7)w.add([Z,nt,Lt(st*0.06,0.08,0.3)],Z,nt);for(let[Z,nt]of K.map.towers)for(let st of[-1,1])for(let xt of[-1,1])w.add([Z+st*3.3,nt+xt*3.3,0.3],Z+st*3.3,nt+xt*3.3);for(let[Z,nt,st,xt,it]of K.parkedAt){let Tt=Math.cos(st),At=Math.sin(st),H=(k,Y)=>[Z+k*Tt-Y*At,nt+k*At+Y*Tt];w.add({r:[H(-xt,-it),H(xt,-it),H(xt,it),H(-xt,it)]},Z,nt)}let U=0,z=(Z,nt,st,xt,it,Tt=0,At=0)=>{let H=Z-c.x,k=nt-c.z,Y=H*xt-k*st,lt=1+Y*Y/2.4,mt=Math.min(it,0.5)/lt;c.x+=mt*st,c.z+=mt*xt,c.h-=mt*Y/2.4;let yt=st*p()+xt*x(),_t=c.v*yt-Tt*st-At*xt;if(_t<0)c.v-=_t*yt*1.12,U=Math.max(U,-_t*Math.abs(yt))},y=(Z,nt)=>{let st=Z-c.x,xt=nt-c.z,it=p(),Tt=x();return[st*it+xt*Tt-a,xt*it-st*Tt]},C=(Z,nt)=>{let st=p(),xt=x();return[c.x+(Z+a)*st-nt*xt,c.z+(Z+a)*xt+nt*st]},P=(Z,nt,st=0)=>{let[xt,it]=y(Z,nt);if(Math.abs(xt)>=r+st||Math.abs(it)>=0.94+st)return!1;let Tt=r+st-Math.abs(xt),At=0.94+st-Math.abs(it),H=p(),k=x();if(Tt<At){let lt=-Math.sign(xt)||1;return[H*lt,k*lt,Tt]}let Y=-Math.sign(it)||1;return[-k*Y,H*Y,At]},L=[[1,1],[1,0.5],[1,0],[1,-0.5],[1,-1],[0.5,-1],[0,-1],[-0.5,-1],[-1,-1],[-1,0],[-1,1],[-0.5,1],[0,1],[0.5,1]],N=(Z,nt,st)=>{let xt=null;for(let[it,Tt]of L){let[At,H]=C(it*r,Tt*0.94);if(!Cs(At,H,Z))continue;let k=1e9,Y;for(let lt=0,mt=Z.length-1;lt<Z.length;mt=lt++){let yt=Z[mt][0],_t=Z[mt][1],at=Z[lt][0]-yt,dt=Z[lt][1]-_t,Ct=Lt(((At-yt)*at+(H-_t)*dt)/(at*at+dt*dt||1),0,1),qt=yt+at*Ct-At,W=_t+dt*Ct-H,bt=Math.hypot(qt,W);if(bt<k)k=bt,Y=[qt/(bt||1),W/(bt||1)]}if(!xt||k>xt[4])xt=[At,H,Y[0],Y[1],k]}for(let[it,Tt]of Z){let At=P(it,Tt);if(At&&(!xt||At[2]>xt[4]))xt=[it,Tt,At[0],At[1],At[2]]}if(xt)z(...xt,nt,st)},{half:I,wid:M}=n,E=[],A=[],D=[],F=[],G=()=>{E=K.blocks(c.x,c.z,4),A=w.near(c.x,c.z,4,[]),D=S.near(c.x,c.z,4,[]),F=n.on?n.cars.filter((Z)=>Math.abs(Z.x-c.x)+Math.abs(Z.z-c.z)<13&&Math.abs(Z.py-c.y)<2.5):[]},B=()=>{for(let Z=0;Z<3;Z++){for(let nt of F){let st=Math.cos(nt.h),xt=-Math.sin(nt.h),it=I[nt.k],Tt=M[nt.k],At=(lt,mt)=>[nt.x+lt*st-mt*xt,nt.z+lt*xt+mt*st],H=U;U=0;let{x:k,z:Y}=c;if(N([At(-it,-Tt),At(it,-Tt),At(it,Tt),At(-it,Tt)],nt.v*st,nt.v*xt),c.x!==k||c.z!==Y)nt.v*=0.4;U=Math.max(U,H)}for(let nt of A)if(nt.r){if(Math.abs(nt.r[0][0]-c.x)+Math.abs(nt.r[0][1]-c.z)<12)N(nt.r)}else{let st=P(nt[0],nt[1],nt[2]);if(st)z(nt[0],nt[1],st[0],st[1],st[2])}for(let nt of D){if(c.y<nt[4]-1||c.y>nt[4]+1.2)continue;let st=nt[2]-nt[0],xt=nt[3]-nt[1],it=!1;for(let _t=0;_t<=4&&!it;_t++)it=!!P(nt[0]+st*_t/4,nt[1]+xt*_t/4,0.1);if(!it)continue;let Tt=Math.hypot(st,xt),At=xt/Tt,H=-st/Tt,k=C(0,0),Y=(k[0]-nt[0])*At+(k[1]-nt[1])*H;if(Y<0)Y=-Y,At=-At,H=-H;let lt=At*p()+H*x(),mt=-At*x()+H*p(),yt=Math.abs(lt)*r+Math.abs(mt)*0.94+0.1-Y;if(yt>0)z(...C(-Math.sign(lt)*r,-Math.sign(mt)*0.94),At,H,yt)}for(let nt of E)N(nt.r)}},X=(Z)=>{let nt=Z<2?Je/2:-Je/2,st=Z%2?Fs:-Fs;return[c.x+p()*nt-x()*st,c.z+x()*nt+p()*st]},j=()=>{for(let Z=0;Z<4;Z++){let[nt,st]=X(Z);if(nt<i.x0+4||nt>i.x1-4||st<i.z0+4||st>i.z1-4)return c.out=1,!0;let xt=b(nt,st,m[Z]);if(m[Z]-xt>1.1||xt-m[Z]>0.8)return!0;if(xt-oe(nt,st)<0.3){if(K.trenchDepth?.(nt,st)>0.2)return!0;let it=T(nt,st);if(it[1]>0.6&&it[0]<-0.4)return!0}}return!1},J=()=>[0,1,2,3].map(X).map(([nt,st],xt)=>b(nt,st,m[xt]));function et(Z,nt){if(Z<=0)return;let st=c.v,xt=c.v>=0?1:-1,it=0,Tt=0;if(c.out=0,c.v>0.4)it=nt.gas,Tt=nt.brake;else if(c.v<-0.4)it=-nt.brake,Tt=nt.gas;else it=nt.gas-nt.brake;let At=Math.atan2((m[0]+m[1]-m[2]-m[3])/2,Je),H=T(c.x,c.z),k=m[0]-oe(...X(0))>0.3?0:(1-Nn(-0.6,0.1,H[0]))*Nn(0.2,0.5,H[2]),Y=Math.abs(c.v),lt=it>=0?it*Math.min(6300,64000/Math.max(Y,1)):it*Math.min(4200,16000/Math.max(Y,1))*(c.v<-6?0:1);lt-=xt*Math.min(1,Y*2)*(290+1.55*Y*Y+k*(500+130*Y)+(it?0:420)),lt-=19404*Math.sin(At);let mt=(Tt*7.2+(nt.hand?5:0))*Z;if(c.v+=lt/1980*Z,c.v=Math.abs(c.v)<mt?0:c.v-Math.sign(c.v)*mt,!it&&Math.abs(c.v)<0.25)c.v=0;let yt=Math.min(0.62,Math.atan(Je*4.4/Math.max(1,c.v*c.v))),_t=-nt.steer*yt,at=(Math.abs(_t)<Math.abs(c.st)?1.5:0.95)*Z*(nt.fine?2:1);c.st=Lt(c.st+Lt(_t-c.st,-at,at),-Math.max(yt,Math.abs(c.st)-1.8*Z),Math.max(yt,Math.abs(c.st)-1.8*Z)),G(),U=0;let dt=Lt(Math.ceil(Math.abs(c.v)*Z/0.22),1,5),Ct=Z/dt;for(let qt=0;qt<dt;qt++){let{x:W,z:bt,h:wt}=c,Ut=c.x-p()*Je/2+p()*c.v*Ct,Rt=c.z-x()*Je/2+x()*c.v*Ct;if(c.h+=c.v*Math.tan(c.st)/Je*Ct,c.x=Ut+p()*Je/2,c.z=Rt+x()*Je/2,c.v||F.length)B();if(j()){c.x=W,c.z=bt,c.h=wt,U=Math.max(U,Math.abs(c.v)),c.v*=-0.12;break}}c.h=jp(c.h),c.roll+=c.v*Z/0.308,c.a=Gt(c.a,(c.v-st)/Z,1-Math.exp(-Z*10)),c.hit=Math.max(c.hit*Math.exp(-Z*6),Math.min(1,U/8)),c.brake=Tt>0.05||nt.hand,c.gear=c.v<-0.2||it<0&&c.v<=0.2?"R":c.v>0.2||it>0?"D":"P",gt(Z,k)}function gt(Z,nt=0){let st=J(),xt=nt*Math.min(1,Math.abs(c.v)/6)*0.022;for(let lt=0;lt<4;lt++){let mt=c.roll*0.308+(lt>1?Je:0),yt=st[lt]+xt*(Math.sin(mt*2.7+lt*2.1)+Math.sin(mt*5.3+lt));if(m[lt]>yt+0.02){if(_[lt]+=9.8*Z,m[lt]=Math.max(yt,m[lt]-Math.max(_[lt]*Z,(m[lt]-yt)*(1-Math.exp(-Z*26)))),m[lt]<=yt+0.02)_[lt]=0}else _[lt]=0,m[lt]=Gt(m[lt],yt,1-Math.exp(-Z*30))}let it=(m[0]+m[1]+m[2]+m[3])/4,Tt=Math.atan2(m[0]+m[1]-m[2]-m[3],2*Je),At=Math.atan2(m[0]+m[2]-m[1]-m[3],4*Fs),H=c.v*c.v*Math.tan(c.st)/Je;c.y=it,c.pitch=Tt,c.bank=At;let k=Math.max(1,Math.ceil(Z/0.012)),Y=Z/k;for(let lt=0;lt<k;lt++)d.vy+=((it-d.y)*120-d.vy*9)*Y,d.y+=d.vy*Y,d.vp+=((Tt+c.a*0.0085-d.p)*95-d.vp*8)*Y,d.p+=d.vp*Y,d.vr+=((At+H*0.0135-d.r)*70-d.vr*7)*Y,d.r+=d.vr*Y;d.y=Lt(d.y,it-0.09,it+0.12),ut()}let St=new jn(0,0,0,"YZX");function ut(){t.root.position.set(c.x,c.y,c.z),St.set(c.bank,c.h,c.pitch),t.root.quaternion.setFromEuler(St),t.body.position.y=d.y-c.y,t.body.rotation.set(d.r-c.bank,0,d.p-c.pitch,"YZX");let Z=Math.cos(c.bank);t.wheels([0,1,2,3].map((nt)=>(m[nt]-c.y-(nt<2?1:-1)*Math.tan(c.pitch)*Je/2+(nt%2?1:-1)*Math.tan(c.bank)*Fs)*Z),c.st,c.roll)}function rt(Z,nt,st,xt){c.x=Z,c.z=nt,c.h=st,c.v=c.st=c.a=0,xt??=rn(Z,nt);for(let it=0;it<4;it++)m[it]=b(...X(it),xt+0.3),_[it]=0;c.y=d.y=(m[0]+m[1]+m[2]+m[3])/4,d.vy=d.vp=d.vr=0,d.p=Math.atan2(m[0]+m[1]-m[2]-m[3],2*Je),d.r=Math.atan2(m[0]+m[2]-m[1]-m[3],4*Fs),gt(0.016),g.yaw=c.h-Math.PI/2,g.off=g.offp=0}let V=(Z,nt,st,xt)=>{let it={...c};c.x=Z,c.z=nt,c.h=st,c.y=xt;for(let At=0;At<4;At++)m[At]=xt;G(),c.v=0,B();let Tt=Math.hypot(c.x-Z,c.z-nt)<0.02&&!j();if(Tt){let At=[0,1,2,3].map((H)=>b(...X(H),xt+0.3));Tt=Math.abs(At[0]+At[2]-At[1]-At[3])<0.3&&Math.abs(At[0]+At[3]-At[1]-At[2])<0.16}return Object.assign(c,it),Tt};function ht(Z=c.x,nt=c.z,st=c.h){let xt=[],it=[];for(let At of n.E){if(At.L<7)continue;for(let H=1;H<At.L;H+=5){Is(At,H,0,it);let k=Math.hypot(it[0]-Z,it[2]-nt);if(k<260)xt.push([k+(it[3]*Math.cos(st)-it[4]*Math.sin(st)<0?5:0),it[0],it[2],Math.atan2(-it[4],it[3]),it[1]])}}xt.sort((At,H)=>At[0]-H[0]);let Tt=[...m];for(let At of xt.slice(0,160))if(V(At[1],At[2],At[3],At[4]))return rt(At[1],At[2],At[3],At[4]),!0;return Tt.forEach((At,H)=>{m[H]=At}),!1}let ct=new tt,ot=new kn,Mt=new kn,Et=new jn(0,0,0,"YXZ");function Nt(Z,nt){if(g.hold=Math.max(0,g.hold-Z),g.hold<=0&&Math.abs(c.v)>1.5){let at=1-Math.exp(-Z*2.2);g.off=Gt(g.off,0,at),g.offp=Gt(g.offp,0,at)}let st=c.hit*0.05,xt=le.uTime.value;if(g.view)return t.root.updateMatrixWorld(!0),ct.set(Je/2-0.97,1.54,0.385),t.body.localToWorld(ct),t.body.getWorldQuaternion(ot),Et.set(-0.07+Lt(g.offp,-0.9,0.9),-Math.PI/2+g.off+c.st*0.25,0),ot.multiply(Mt.setFromEuler(Et)),Et.setFromQuaternion(ot),{p:ct,yaw:Et.y,pitch:Et.x+Math.sin(xt*60)*st*0.3,roll:Et.z,fov:nt<1?78:64,near:0.1};let it=c.h-Math.PI/2;g.yaw+=jp(it-g.yaw)*(1-Math.exp(-Z*Lt(1+Math.abs(c.v)*0.35,1,4.5)));let Tt=g.yaw+g.off,At=Lt(0.17-g.offp,-0.02,1.2),H=Math.cos(At),k=Math.sin(Tt)*H,Y=Math.cos(Tt)*H,lt=Math.sin(At),mt=d.y+1.9,yt=g.d*(nt<1?1.5:1);for(let at=2.5;at<yt;at+=0.5){let dt=c.x+k*at,Ct=c.z+Y*at,qt=mt+lt*at,W=K.hit(dt,Ct);if(W&&W.g+W.h>qt-0.3){yt=Math.max(3.2,at-0.7);break}}g.dd=g.dd===void 0||yt<g.dd?yt:Gt(g.dd,yt,1-Math.exp(-Z*3)),yt=g.dd,ct.set(c.x+k*yt,mt+lt*yt,c.z+Y*yt);let _t=1e9;for(let at of v.cell(ct.x,ct.z)||[]){let dt=R(at,ct.x,ct.z);if(dt!==null){if(dt<mt+0.5)ct.y=Math.max(ct.y,dt+0.6);else if(dt-1.3<ct.y)_t=Math.min(_t,dt-1.4)}}return ct.y=Math.max(Math.min(ct.y,_t),oe(Lt(ct.x,i.x0,i.x1),Lt(ct.z,i.z0,i.z1))+0.6),{p:ct,yaw:Tt,pitch:Math.atan2(mt-ct.y,Math.hypot(c.x-ct.x,c.z-ct.z))-0.075+Math.sin(xt*60)*st*0.25,roll:0,fov:52+Math.abs(c.v)*0.22,near:null}}let kt=new ye,Ft=new Zi,Zt=new Vn(new tt(-t.back,0,-0.94),new tt(t.front,t.height,0.94)),Xt=new tt,q=new Wo(16773596,0,75,0.52,0.85,1.6);q.position.set(t.front-0.1,1.9,0),q.target.position.set(t.front+15,0,0),t.root.add(q,q.target);function fe(Z){let nt=le.uNight.value,st=c.on&&nt>0.15?1:0,xt=Z.position.distanceTo(t.root.position),it=c.on&&g.view===1;if(t.light.head.value=st,t.light.brake.value=c.on&&c.brake?1:0,t.light.inn.value=Gt(it?2.6:0.9,it?0.16:0.1,nt)*(1-0.35*Nn(16,2,ke.el)*(1-nt)),q.intensity=st*620,t.lod(xt,it),xt<14)t.dash(c.x,c.z,i,c.h,Math.abs(c.v)*3.6,c.gear,ke.hour,1-nt)}return{S:c,C:g,update:et,settle:gt,place:rt,toRoad:ht,camera:Nt,show:fe,collide:B,support:b,clearAt:V,get obstacle(){return{x:c.x+p()*a,z:c.z+x()*a,y:c.y,h:c.h,v:c.v,hl:r,hw:0.94}},pick(Z){kt.copy(t.root.matrixWorld).invert(),Ft.copy(Z.ray).applyMatrix4(kt);let nt=Ft.intersectBox(Zt,Xt);return nt?nt.distanceTo(Ft.origin):null}}}var ee=(t)=>document.querySelector(t),tm="data/",em=new URLSearchParams(location.search),Hs=matchMedia("(pointer:coarse)").matches,ln=em.has("lite")||Hs&&Math.min(screen.width,screen.height)<900,ts=ee("#view"),zn,nm=(t,e="")=>{ee("#load").classList.add("err"),ee("#lmsg").textContent=t,ee("#lsub").textContent=e};try{zn=new yh({canvas:ts,antialias:!1,powerPreference:"high-performance"})}catch(t){throw nm("3D表示を始められませんでした","ブラウザの設定で「ハードウェアアクセラレーション」を有効にしてから、開き直してください。"),t}zn.shadowMap.enabled=!0;zn.shadowMap.type=us;zn.toneMapping=Kn;zn.info.autoReset=!1;var l_=zn.capabilities.maxTextureSize,Ve=new _s,ie=new Pn(46,1,1,30000);ie.rotation.order="YXZ";var Oa=new Ch(zn);if(ln)Oa.main.samples=2,Oa.ao=!1,en.shadow.mapSize.set(2048,2048),xn.shadow.mapSize.set(2048,2048);var Dr=0,im=26600000,Yh=(t)=>{let e=Lt(Dr/im,0,1);if(ee("#lbar").style.transform=`scaleX(${e*0.9})`,ee("#lpct").textContent=Math.round(e*90),t)ee("#lmsg").textContent=t};async function li(t){let e;for(let o=0;;o++)try{if(e=await fetch(tm+t),!e.ok)throw Error(t+" "+e.status);break}catch(l){if(o>1)throw l;await new Promise((u)=>setTimeout(u,600))}if(!e.body){let o=await e.arrayBuffer();return Dr+=o.byteLength,Yh(),o}let n=e.body.getReader(),i=[],s=0;for(;;){let{done:o,value:l}=await n.read();if(o)break;i.push(l),s+=l.length,Dr+=l.length,Yh()}let a=new Uint8Array(s),r=0;for(let o of i)a.set(o,r),r+=o.length;return a.buffer}var Us=async(t)=>JSON.parse(new TextDecoder().decode(await li(t)));async function Fn(t,e=1e9){let n=new Blob([await li(t)],{type:"image/webp"}),i={imageOrientation:"none",colorSpaceConversion:"none",premultiplyAlpha:"none"},s=await createImageBitmap(n,i),a=Math.min(e,l_);if(Math.max(s.width,s.height)>a){let r=a/Math.max(s.width,s.height),o=await createImageBitmap(s,{...i,resizeWidth:Math.round(s.width*r),resizeHeight:Math.round(s.height*r),resizeQuality:"high"});s.close(),s=o}return s}var ks=(t,e={})=>{let n=new Xe(t);return n.flipY=!1,n.generateMipmaps=!0,n.minFilter=dn,n.magFilter=Qe,n.anisotropy=ln?4:zn.capabilities.getMaxAnisotropy(),n.wrapS=n.wrapT=ps,Object.assign(n,e),n.needsUpdate=!0,n},h_=()=>new Promise((t)=>{let e=new MessageChannel;e.port1.onmessage=t,e.port2.postMessage(0)}),Os=Wn,Wh=In,on={},$n=[],sm={},Da,Nr,Jh,Ie;async function u_(){Yh("地図データを受信中");let t=ln?1408:1e9,[e,n,i,s,a,r,o,l,u,h,f,c,g,m,_,d,p,x,v,S,w,R,b,T,U,z,y,C,P,...L]=await Promise.all([Us("map.json"),li("terrain.bin"),li("bldg.bin"),Us("trees.json"),Us("cars.json"),Us("far.json"),li("far.bin"),Us("std.json"),li("std.bin"),Fn("g00.webp",t),Fn("g01.webp",t),Fn("g10.webp",t),Fn("g11.webp",t),Fn("paint.webp",ln?2816:1e9),Fn("mask.webp",ln?1408:1e9),Fn("far.webp",ln?1024:1e9),Fn("std0.webp",ln?1024:1e9),Fn("std1.webp"),Fn("fac.webp"),Fn("fac_m.webp"),li("marks.bin"),Fn("mini.webp"),li("camper.bin"),li("roads.bin"),Us("street.json"),li("shrub.bin"),Fn("gtex.webp"),Fn("gtexn.webp"),Us("walks.json"),...[...Uh,...Fh].map((A)=>/webp$/.test(A)?Fn(A,ln?1024:1e9):li(A))]),N=Object.fromEntries([...Uh,...Fh].map((A,D)=>[A,L[D]]));K.walks=P,K.map=e,K.marks=new Int16Array(w),K.trees=s,K.cars=a,K.far=r,K.farH=new Int16Array(o),K.std=l,K.stdBin=u;let I=new Int16Array(n);K.H=new Float32Array(I.length);for(let A=0;A<I.length;A++)K.H[A]=I[A]/100;on.g=[h,f,c,g].map((A)=>ks(A,{colorSpace:Os})),on.paint=ks(m,{colorSpace:Wh,format:fa}),on.mask=ks(_,{colorSpace:Wh,anisotropy:4}),on.far=ks(d,{colorSpace:Os}),on.mini=ks(R,{colorSpace:Os}),on.std0=ks(p,{colorSpace:Os}),on.std1=ks(x,{colorSpace:Os});{let D=document.createElement("canvas");D.width=256,D.height=7168;let F=D.getContext("2d",{willReadFrequently:!0});F.drawImage(S,0,0);let G=F.getImageData(0,0,256,7168).data;F.clearRect(0,0,256,7168),F.drawImage(v,0,0);let B=F.getImageData(0,0,256,7168).data,X=new Uint8Array(B.length);X.set(B);for(let J=3;J<X.length;J+=4)X[J]=G[J-3];let j=new vs(X,256,256,28);j.format=Ye,j.type=pn,j.colorSpace=Os,j.generateMipmaps=!0,j.minFilter=dn,j.magFilter=Qe,j.anisotropy=ln?2:8,j.wrapS=j.wrapT=ps,j.needsUpdate=!0,on.fac=j}{let[A]=new Int32Array(i,0,1),D=new Int16Array(i,8,A*10),F=new Int16Array(i,8+A*20),G=0;K.b=[];for(let B=0;B<A;B++){let X=B*10,j=[];for(let St=0;St<D[X];St++,G+=2)j.push([F[G]/20,F[G+1]/20]);let J=0,et=0,gt=0;j.forEach((St,ut)=>{let rt=j[(ut+1)%j.length];J+=St[0]/j.length,et+=St[1]/j.length,gt+=St[0]*rt[1]-rt[0]*St[1]}),K.b.push({r:j,h:D[X+1]/10,g:D[X+2]/10,use:D[X+3],st:D[X+4],rc:[D[X+5],D[X+6],D[X+7]],isNew:!!D[X+8],cx:J,cz:et,a:Math.abs(gt)/2})}}let M=(A,D)=>{let F=A.width,G=A.height/F,B=document.createElement("canvas");B.width=F,B.height=A.height;let X=B.getContext("2d",{willReadFrequently:!0});X.drawImage(A,0,0);let j=new vs(new Uint8Array(X.getImageData(0,0,F,A.height).data.buffer),F,F,G);return j.format=Ye,j.colorSpace=D?Os:Wh,j.generateMipmaps=!0,j.minFilter=dn,j.magFilter=Qe,j.anisotropy=ln?2:8,j.wrapS=j.wrapT=ua,j.needsUpdate=!0,j};on.gd=M(y,!0),on.gn=M(C),K.street=U,K.shrub=new Uint16Array(z);for(let[A,D]of Object.entries(U.road))K.map.roads[A].m=D;await op(T),K.noTree=(A,D)=>K.trenchDepth&&K.trenchDepth(A,D)>0.3||Math.hypot(A+620,D+566)<128||A>262&&A<408&&D>-345&&D<-175;let E=async(A,D)=>{ee("#lmsg").textContent=A,await h_();let F=performance.now(),G=await D();return sm[A]=Math.round(performance.now()-F),Dr+=(im-Dr)*0.18,G};if(Zd(Ve),Ah(zn,Ve,ke.hour,ke.cloud),Bp(),await E("地面を敷いています",()=>{tp(Ve,on);let A=ep(Ve),D=hp(Ve,on,ln);K.rd=D,D.near(Vh[0],Vh[1],260),$n.push((F,G,B)=>{A(B),D.update(B)})}),await E("建物 7,979棟 を建てています",()=>pp(Ve,on,zp)),await E("スタジアムを置いています",()=>{Vp(Ve,on),$n.push(()=>{K.floodMat.emissiveIntensity=le.uNight.value*26})}),await E("橋と線路をかけています",()=>{xp(Ve,on);let A=bp(Ve);$n.push((D,F,G)=>A(G)),$n.push(_p(Ve))}),await E("電柱と信号を立てています",()=>{$n.push(yp(Ve)),Mp(Ve);let A=up(Ve);$n.push((D,F,G)=>A(G))}),await E("駅とお店を仕上げています",()=>{Gp(Ve,on),np(ln)}),await E("木を植えています",()=>{let A=sp(Ve);$n.push((G,B,X)=>A(X));let D=ap(Ve,on,ln),F=fp(Ve,ln);$n.push((G,B,X)=>{D(X),F(X)})}),await E("車を配置しています",async()=>{let A=await Ip(N);Jh=Ep(Ve,A),$n.push((D,F,G)=>Jh.update(G)),Da=Tp(Ve,A,ln?160:420),$n.push((D,F,G)=>Da.update(D,F,G))}),await E("人を配置しています",async()=>{Nr=await Pp(Ve,N,ln?90:260),$n.push((A,D,F)=>Nr.update(A,D,F))}),await E("キャンピングカーを用意しています",async()=>{Ie=Kp(await Xp(Ve,b,on),on,Da),Ie.place(...Vh)}),qp(),E_(),ka(),rm(0),await E("光を計算しています",()=>{eu(0.016)}),ee("#lbar").style.transform="scaleX(1)",ee("#lpct").textContent=100,Ur=!0,ee("#load").classList.add("off"),document.body.classList.add("ready"),setTimeout(()=>ee("#load").remove(),900),requestAnimationFrame(dm),!em.has("at"))S_()}var Vh=[333.6,597.7,2.12],re="orbit",Ur=!1,Ne=null,se=null,Na=1,Fa=1;var ge={x:300,z:420,y:6,d:900,yaw:0.6,pitch:0.62},ue={...ge},It={x:330,y:8,z:520,yaw:0,pitch:0,vy:0},Ze={},hi={x:0,y:0},am=(t)=>{let e=Math.cos(t.pitch);return{p:new tt(t.x+t.d*Math.sin(t.yaw)*e,t.y+t.d*Math.sin(t.pitch),t.z+t.d*Math.cos(t.yaw)*e),yaw:t.yaw,pitch:-t.pitch}},Gi=(t)=>(t%=2*Math.PI,t>Math.PI?t-2*Math.PI:t<-Math.PI?t+2*Math.PI:t),Ua=(t)=>{let e=K.map.region;t.x=Lt(t.x,e.x0,e.x1),t.z=Lt(t.z,e.z0,e.z1)};function Gs(t,e){if(t={d:400,yaw:ue.yaw,pitch:0.5,...t},t.y??=oe(Lt(t.x,K.map.region.x0,K.map.region.x1),Lt(t.z,K.map.region.z0,K.map.region.z1))+(t.up||0),re!=="orbit"){let s=ie.position,a=-Math.max(0.12,It.pitch*-1),r=Lt(-It.pitch,0.12,1.4),o=Lt((s.y-oe(s.x,s.z))/Math.sin(r),12,1200);Object.assign(ge,{d:o,yaw:It.yaw,pitch:r,x:s.x-o*Math.sin(It.yaw)*Math.cos(r),z:s.z-o*Math.cos(It.yaw)*Math.cos(r),y:s.y-o*Math.sin(r)}),Ei("orbit",!0)}let n={...ge},i=Math.hypot(t.x-n.x,t.z-n.z);t.yaw=n.yaw+Gi(t.yaw-n.yaw),Ne={t:0,T:e||Lt(1.3+i/900+Math.abs(Math.log(t.d/n.d))*0.4,1.2,4.2),f:(s)=>{let a=s*s*s*(s*(s*6-15)+10),r=Math.sin(Math.PI*a)*Lt(i*0.5-Math.min(n.d,t.d)*0.35,0,900);for(let o of["x","z","y","yaw","pitch"])ge[o]=Gt(n[o],t[o],a);ge.d=Math.exp(Gt(Math.log(n.d),Math.log(t.d),a))+r,ge.pitch=Lt(ge.pitch+r/5000,0.02,1.5),Object.assign(ue,ge)}}}var f_=()=>K._rf||=K.map.roads.filter((t)=>!t.b&&!/motorway|trunk/.test(t.t));function Zh(t,e){let n=1e9,i=[t,e,0];for(let s of f_())for(let a=1;a<s.p.length;a++){let r=s.p[a],o=s.p[a-1],l=(r[0]-t)**2+(r[1]-e)**2;if(l<n&&!K.hit(r[0],r[1]))n=l,i=[r[0],r[1],Math.atan2(-(r[0]-o[0]),-(r[1]-o[1]))]}return i}var kr=1.62,d_=(t,e,n)=>{let i=rn(t,e),s=K.deckAt(t,e,n-kr);return s!==null&&s>i?s:i};function Fr(t,e,n,i=1.8,s=0.02){let a=ie.position.clone(),r=ie.rotation.y,o=ie.rotation.x,l=new tt(t,rn(t,e)+kr,e);Ei("walk",!0);let u=r+Gi(n-r);Ne={t:0,T:i,f:(h)=>{let f=h*h*(3-2*h);It.x=Gt(a.x,l.x,f),It.z=Gt(a.z,l.z,f),It.y=Gt(a.y,l.y,1-(1-f)**1.6),It.yaw=Gt(r,u,f),It.pitch=Gt(o,s,f)}}}function Ei(t,e){if(t===re&&!se)return;if(se&&t!=="tour")ui();let n=re;if(n==="drive")om();if(!e){if(t==="walk"){if(n==="drive"){let s=Ie.S,a=[1,-1].map((r)=>[s.x+Math.sin(s.h)*1.9*r,s.z+Math.cos(s.h)*1.9*r]).find((r)=>!K.hit(...r));if(a){Fr(a[0],a[1],s.h-Math.PI/2);return}}let i=n==="orbit"?Zh(ge.x,ge.z):Zh(It.x,It.z);Fr(i[0],i[1],Math.abs(Gi(i[2]-ie.rotation.y))<1.6?i[2]:i[2]+Math.PI);return}if(t==="fly"){if(It.x=ie.position.x,It.y=ie.position.y,It.z=ie.position.z,It.yaw=ie.rotation.y,It.pitch=ie.rotation.x,n==="walk"){let i=It.y;Ne={t:0,T:1.4,f:(s)=>{It.y=i+45*s*s*(3-2*s),It.pitch=Gt(It.pitch,-0.32,s*0.1)}}}}if(t==="orbit"){let i=It.x-Math.sin(It.yaw)*60,s=It.z-Math.cos(It.yaw)*60;re=n,Gs({x:i,z:s,d:340,pitch:0.62,yaw:It.yaw}),Qn();return}if(t==="tour"){y_();return}if(t==="drive"){p_();return}}re=t,Qn()}function Qn(){document.body.dataset.mode=se?"tour":re;for(let e of document.querySelectorAll("[data-m]"))e.setAttribute("aria-pressed",e.dataset.m===(se?"tour":re));let t={orbit:Hs?"1本指で移動・2本指で拡大／回転":"ドラッグで移動・右ドラッグで回転・ホイールで拡大・建物をクリックで情報",walk:Hs?"左の丸で歩く・画面をなぞって見回す":"WASD／矢印キーで歩く・Shiftで走る・ドラッグで見回す",fly:Hs?"左の丸で前後左右・画面をなぞって向きを変える":"WASDで移動・E／Qで上下・Shiftで加速・ドラッグで見回す",tour:"名所をめぐっています",drive:Hs?"左の丸でハンドル・右のペダルで進む／止まる":"WASD／矢印キーで運転・Sで止まる／バック・ドラッグで見回す"}[se?"tour":re];ee("#hint").textContent=t,Pr=se?0.01:7}var Pr=0,Yp=(t,e,n)=>{let i=K.hit(t,e);return!i||i.g+i.h<n-kr-0.4};function rm(t){if(Ne){if(Ne.t+=t,Ne.f(Lt(Ne.t/Ne.T,0,1)),Ne.t>=Ne.T){let r=Ne;Ne=null,r.end?.()}}let e=(Ze.KeyD||Ze.ArrowRight?1:0)-(Ze.KeyA||Ze.ArrowLeft?1:0)+hi.x,n=(Ze.KeyW||Ze.ArrowUp?1:0)-(Ze.KeyS||Ze.ArrowDown?1:0)-hi.y,i=Ze.ShiftLeft||Ze.ShiftRight;if(Ie){if(re==="drive"&&!se&&!Ne)Ie.update(t,{gas:Math.max(n>0&&!hi.y?n:0,Vs.gas),brake:Math.max(n<0&&!hi.y?-n:0,Vs.brake),steer:Lt(e,-1,1),hand:Ze.Space,fine:!!hi.x});else Ie.settle(t);Da.ob=Nr.ob=Ie.obstacle}if(se)M_(t);else if(re==="orbit"&&!Ne){if(e||n){let o=ue.d*0.7*t*(i?2:1);ue.x+=(Math.cos(ue.yaw)*e-Math.sin(ue.yaw)*n)*o,ue.z+=(-Math.sin(ue.yaw)*e-Math.cos(ue.yaw)*n)*o}ue.yaw+=((Ze.KeyQ?1:0)-(Ze.KeyE?1:0))*t,Ua(ue),ue.y=Gt(ue.y,oe(ue.x,ue.z),1-Math.exp(-t*4));let r=1-Math.exp(-t*11);for(let o in ge)ge[o]=Gt(ge[o],ue[o],r)}else if((re==="walk"||re==="fly")&&!Ne){let r=re==="walk"?i?6.4:2.4:(i?95:32)*Lt((It.y-oe(It.x,It.z))/60,0.5,2.2),o=Math.hypot(e,n),l=o>1?1/o:1;cn.x=Gt(cn.x,e*l*r,1-Math.exp(-t*8)),cn.z=Gt(cn.z,n*l*r,1-Math.exp(-t*8));let u=Math.sin(It.yaw),h=Math.cos(It.yaw);if(re==="walk"){let f=(h*cn.x-u*cn.z)*t,c=(-u*cn.x-h*cn.z)*t;if(Yp(It.x+f+Math.sign(f)*0.4,It.z,It.y))It.x+=f;if(Yp(It.x,It.z+c+Math.sign(c)*0.4,It.y))It.z+=c;Ua(It);let m=d_(It.x,It.z,It.y)+kr;Jp+=Math.hypot(cn.x,cn.z)*t*2.1,It.y=Gt(It.y,m,1-Math.exp(-t*12))}else{let f=Math.cos(It.pitch),c=(Ze.KeyE||Ze.Space?1:0)-(Ze.KeyQ?1:0);It.x+=(h*cn.x-u*f*cn.z)*t,It.z+=(-u*cn.x-h*f*cn.z)*t,It.y+=(Math.sin(It.pitch)*cn.z+c*r*0.6)*t,Ua(It),It.y=Lt(It.y,oe(It.x,It.z)+1.7,2200)}}if(re==="orbit"||se){ge.pitch=Lt(ge.pitch,0.015,1.53);let r=am(ge);ie.position.copy(r.p),ie.position.y=Math.max(ie.position.y,oe(Lt(r.p.x,-1200,1380),Lt(r.p.z,-1290,1400))+1.8),ie.rotation.set(r.pitch,r.yaw,0)}else if(re==="drive"){let r=Ie.camera(t,ie.aspect);if(Ne){let o=Ne.k,l=Ne.s;It.x=Gt(l.x,r.p.x,o),It.y=Gt(l.y,r.p.y,o),It.z=Gt(l.z,r.p.z,o),It.yaw=l.yaw+Gi(r.yaw-l.yaw)*o,It.pitch=Gt(l.pitch,r.pitch,o)}else Object.assign(It,{x:r.p.x,y:r.p.y,z:r.p.z,yaw:r.yaw,pitch:r.pitch});Ie.fov=r.fov,Ie.near=Ne?null:r.near,ie.position.set(It.x,It.y,It.z),ie.rotation.set(It.pitch,It.yaw,Ne?0:r.roll)}else ie.position.set(It.x,It.y+(re==="walk"?Math.sin(Jp*2)*0.022*Lt(Math.hypot(cn.x,cn.z),0,1.5):0),It.z),ie.rotation.set(It.pitch,It.yaw,0);let s=ie.position.y-oe(Lt(ie.position.x,K.map.region.x0,K.map.region.x1),Lt(ie.position.z,K.map.region.z0,K.map.region.z1)),a=se?46:re==="walk"?62:re==="drive"?Ie.fov:46;if(Math.abs(ie.fov-a)>0.05)ie.fov=Gt(ie.fov,a,1-Math.exp(-t*4));ie.near=re==="drive"&&!se&&Ie.near||Lt(s*0.06,0.18,24),ie.far=26000,ie.updateProjectionMatrix(),ie.updateMatrixWorld(),le.uCam.value.copy(ie.position),K.alt=s}var cn={x:0,z:0},Jp=0,Vs={gas:0,brake:0};function p_(){if(re==="orbit")It.x=ie.position.x,It.y=ie.position.y,It.z=ie.position.z,It.yaw=ie.rotation.y,It.pitch=ie.rotation.x;Or();let t={...It},e=Ie.S,n=Math.hypot(t.x-e.x,t.z-e.z),i=Lt(1.4+n/500,1.4,3.6);re="drive",e.on=!0,e.gear="P",Ie.C.yaw=e.h-Math.PI/2,Ie.C.off=Ie.C.offp=0,Ie.C.dd=void 0,Ne={t:0,T:i,s:t,k:0,f(s){this.k=s*s*s*(s*(s*6-15)+10)}},Qn()}function om(){let t=Ie.S;t.on=!1,t.v=0,t.gear="P",Vs.gas=Vs.brake=0,hi.x=hi.y=0}function cm(){let t=Ie.C;t.view^=1,t.off=t.offp=0,ee("#dSeat").setAttribute("aria-pressed",!!t.view)}var qh=0,lm=(t,e=3.5)=>{ee("#hint").textContent=t,Pr=e};function $h(t,e){if(!Ie.toRoad(t,e))lm("近くに置ける道路がありません。別の場所を選んでください");else Ie.C.dd=void 0}function m_(t){let e=Ie.S,n=String(Math.round(Math.abs(e.v)*3.6));if(ee("#spd").textContent!==n)ee("#spd").textContent=n;if(ee("#gear").textContent!==e.gear)ee("#gear").textContent=e.gear;if(qh-=t,e.out&&qh<0)qh=6,lm("ここから先は地図の外です")}var Ws=new Map,Ir=0,xc=0,Bs=null,La=new qo,bc=new Kt,Qh=(t,e)=>{bc.set(t/Na*2-1,1-e/Fa*2),La.setFromCamera(bc,ie);let n=La.ray;if(n.direction.y>-0.004)return null;let i=(n.origin.y-ge.y)/-n.direction.y;for(let s=0;s<4;s++){let a=n.at(i,new tt);i+=(a.y-oe(a.x,a.z))/-n.direction.y}return n.at(i,new tt)};ts.addEventListener("pointerdown",(t)=>{if(!Ur)return;if(ts.setPointerCapture(t.pointerId),Ws.set(t.pointerId,[t.clientX,t.clientY]),Ws.size===1)Ir=0,xc=t.button;if(Bs=null,Ne&&re==="orbit"&&!se)Ne=null,Object.assign(ue,ge)});ts.addEventListener("pointermove",(t)=>{let e=Ws.get(t.pointerId);if(!e)return;let n=t.clientX-e[0],i=t.clientY-e[1];if(Ir+=Math.abs(n)+Math.abs(i),se)if(Ir>14)ui(),Qn();else{e[0]=t.clientX,e[1]=t.clientY;return}if(Ws.size===1){if(re==="orbit"){if(xc===2||xc===1||t.ctrlKey||t.shiftKey)ue.yaw-=n*0.0052,ue.pitch=Lt(ue.pitch+i*0.0042,0.03,1.53);else if(Ir>4){let s=Qh(e[0],e[1]),a=Qh(t.clientX,t.clientY);if(s&&a){let r=Math.hypot(s.x-a.x,s.z-a.z),o=ue.d*0.16,l=r>o?o/r:1;ue.x+=(s.x-a.x)*l,ue.z+=(s.z-a.z)*l,ge.x+=(s.x-a.x)*l,ge.z+=(s.z-a.z)*l,Ua(ue),Ua(ge),ie.position.copy(am(ge).p),ie.updateMatrixWorld()}}}else if(re==="drive"){let s=Hs?0.0062:0.0046,a=Ie.C;a.off=Gi(a.off+(a.view?1:-1)*n*s),a.offp=Lt(a.offp+(a.view?1:-1)*i*s*0.8,-1,1),a.hold=1.6}else{let s=(Hs?0.0052:0.0036)*(ie.fov/60);It.yaw+=n*s,It.pitch=Lt(It.pitch+i*s,-1.45,1.4)}e[0]=t.clientX,e[1]=t.clientY}else{e[0]=t.clientX,e[1]=t.clientY;let[s,a]=[...Ws.values()],r={d:Math.hypot(s[0]-a[0],s[1]-a[1]),a:Math.atan2(a[1]-s[1],a[0]-s[0]),y:(s[1]+a[1])/2};if(Bs&&re==="orbit")ue.d=Lt(ue.d*Bs.d/Math.max(20,r.d),18,4200),ue.yaw+=Gi(r.a-Bs.a),ue.pitch=Lt(ue.pitch+(r.y-Bs.y)*0.004,0.03,1.53);Bs=r}});var hm=(t)=>{if(!Ws.delete(t.pointerId))return;if(Bs=null,t.type==="pointerup"&&Ir<6&&!Ws.size&&xc===0)v_(t.clientX,t.clientY)};ts.addEventListener("pointerup",hm);ts.addEventListener("pointercancel",hm);ts.addEventListener("contextmenu",(t)=>t.preventDefault());ts.addEventListener("wheel",(t)=>{if(t.preventDefault(),!Ur)return;if(se)ui(),Qn();let e=Lt(t.deltaY*(t.deltaMode?30:1),-240,240);if(re==="orbit"){if(Ne)Ne=null,Object.assign(ue,ge);let n=Math.exp(e*0.0016),i=ue.d;ue.d=Lt(ue.d*n,18,4200);let s=Qh(t.clientX,t.clientY);if(s&&e<0){let a=1-ue.d/i;ue.x+=(s.x-ue.x)*a,ue.z+=(s.z-ue.z)*a,Ua(ue)}}else if(re==="fly"){let n=-e*0.05*Lt(It.y/60,0.3,3);It.x-=Math.sin(It.yaw)*Math.cos(It.pitch)*n,It.z-=Math.cos(It.yaw)*Math.cos(It.pitch)*n,It.y=Math.max(oe(It.x,It.z)+1.7,It.y+Math.sin(It.pitch)*n)}else if(re==="drive")Ie.C.d=Lt(Ie.C.d*Math.exp(e*0.0014),6,26)},{passive:!1});addEventListener("keydown",(t)=>{if(t.target.matches?.("input,select,textarea"))return;if(Ze[t.code]=!0,/Arrow|Space/.test(t.code))t.preventDefault();if(se&&/Key[WASD]|Arrow|Escape/.test(t.code))ui(),Qn();if(t.repeat||t.ctrlKey||t.metaKey)return;if(t.code==="Digit1")Ei("orbit");if(t.code==="Digit2")Ei("walk");if(t.code==="Digit3")Ei("fly");if(t.code==="Digit4")Ei("tour");if(t.code==="Digit5")Ei("drive");if(re==="drive"&&!Ne){if(t.code==="KeyC")cm();if(t.code==="KeyR")$h()}if(t.code==="Escape")Or(),gc();if(t.code==="KeyH")document.body.classList.toggle("clean")});addEventListener("keyup",(t)=>{Ze[t.code]=!1});addEventListener("blur",()=>{for(let t in Ze)Ze[t]=!1});{let t=ee("#stick"),e=ee("#knob"),n=null,i=(a)=>{let r=t.getBoundingClientRect(),o=r.width/2,l=(a.clientX-r.left-o)/o,u=(a.clientY-r.top-o)/o,h=Math.hypot(l,u);if(h>1)l/=h,u/=h;hi.x=Math.abs(l)<0.12?0:l,hi.y=Math.abs(u)<0.12?0:u,e.style.transform=`translate(${l*o*0.6}px,${u*o*0.6}px)`};t.addEventListener("pointerdown",(a)=>{n=a.pointerId,t.setPointerCapture(n),i(a)}),t.addEventListener("pointermove",(a)=>{if(a.pointerId===n)i(a)});let s=()=>{n=null,hi.x=hi.y=0,e.style.transform=""};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}for(let[t,e]of[["#pGas","gas"],["#pBrake","brake"]]){let n=ee(t);n.addEventListener("pointerdown",(i)=>{n.setPointerCapture(i.pointerId),Vs[e]=1,n.classList.add("on")});for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,()=>{Vs[e]=0,n.classList.remove("on")});n.addEventListener("contextmenu",(i)=>i.preventDefault())}var mc=new Oe;Ve.add(mc);var g_=new ri({color:16761370,transparent:!0,opacity:0.34,depthWrite:!1,side:Ae}),x_=new ys({color:16765514,transparent:!0,opacity:0.95});function za(t){while(mc.children.length)mc.children.pop().geometry.dispose();if(!t)return;let e=[],n=[],i=t.r.length,s=t.g-0.2,a=t.g+t.h+0.5,r=0,o=0;t.r.forEach((f)=>{r+=f[0]/i,o+=f[1]/i});let l=t.r.map((f)=>{let c=f[0]-r,g=f[1]-o,m=Math.hypot(c,g)||1;return[f[0]+c/m*0.5,f[1]+g/m*0.5]});for(let f=0;f<i;f++){let c=l[f],g=l[(f+1)%i];e.push(c[0],s,c[1],g[0],s,g[1],g[0],a,g[1],c[0],s,c[1],g[0],a,g[1],c[0],a,c[1]),n.push(c[0],a,c[1],g[0],a,g[1],c[0],s,c[1],c[0],a,c[1])}for(let f of Oi.triangulateShape(l.map((c)=>new Kt(...c)),[]))for(let c of f)e.push(l[c][0],a,l[c][1]);let u=new _e;u.setAttribute("position",new Qt(e,3));let h=new _e;h.setAttribute("position",new Qt(n,3)),mc.add(new ne(u,g_),new Ms(h,x_))}function b_(t){return K._names||=(()=>{let e=new Map;for(let n of K.map.poi){if(/^(transit|quarter|neighbourhood|parking|bicycle_rental|park|pitch|playground|artwork)$/.test(n[3]))continue;let i=K.hit(n[1],n[2]);if(i){if(!e.has(i))e.set(i,[]);if(!e.get(i).includes(n[0]))e.get(i).push(n[0])}}return e})(),K._names.get(t)||[]}function v_(t,e){if(re==="drive")return;bc.set(t/Na*2-1,1-e/Fa*2),La.setFromCamera(bc,ie);let n=K.pick(La),i=re==="drive"?null:Ie.pick(La);if(i!==null&&(!n||i<n.p.distanceTo(ie.position)))return __();if(re==="drive")return;if(!n){if(K.stdGroup&&La.intersectObject(K.stdGroup,!0)[0])return tu(Ia.find((r)=>r.id==="stadium"));return Or()}if(n.b===K.sta)return za(n.b),tu(Ia.find((r)=>r.id==="station"),!0);let s=n.b,a=b_(s);za(s),vc(a[0]||(s.use===14?"建物":ic[s.use].replace("施設","")),a.length>1?a.slice(1,6).join("、"):"",[["用途",ic[s.use]],["高さ",s.h.toFixed(1)+" m"],["階数",s.st&&s.st<80?s.st+" 階":"データなし"],["建築面積",Math.round(s.a).toLocaleString()+" m²"]],"国土交通省 PLATEAU（さいたま市 2025年度）の建物データ")}function vc(t,e,n,i,s){let a=ee("#card");a.hidden=!1,ee("#cT").textContent=t,ee("#cS").textContent=e||"",ee("#cS").hidden=!e;let r=ee("#cD");r.replaceChildren();for(let[l,u]of n){let h=document.createElement("dt"),f=document.createElement("dd");h.textContent=l,f.textContent=u,r.append(h,f)}ee("#cN").textContent=i||"";let o=ee("#cA");o.replaceChildren();for(let[l,u]of s||[]){let h=document.createElement("button");h.textContent=l,h.onclick=u,o.append(h)}}function __(){za(null),vc("アレンH ミライ","マツダ ボンゴトラックがベースの、軽快なキャンピングカーです。この街を運転して回れます。",[["全長","4,620 mm"],["全幅","1,880 mm"],["全高","2,740 mm"],["乗る人数","6人"]],"",[["運転する",()=>Ei("drive")],["室内を見る",()=>open("../alen-camper/","_blank","noopener")]])}function Or(){ee("#card").hidden=!0,za(null)}function tu(t,e){if(!e)za(null);vc(t.name,t.text,t.rows||[],"",[["上から見る",()=>Gs(t.view)],...t.walk?[["地上に立つ",()=>Fr(...t.walk)]]:[]])}function y_(){if(re==="drive")om();if(re!=="orbit"){let t=ie.position;Object.assign(ge,{x:t.x-Math.sin(It.yaw)*80,z:t.z-Math.cos(It.yaw)*80,y:oe(t.x,t.z),d:100,yaw:It.yaw,pitch:0.3})}re="orbit",Ne=null,Or(),se={i:-1,t:0},Object.assign(ue,ge),um(),Qn()}function um(){se.i=(se.i+1)%Hh.length,se.t=0;let t=Hh[se.i];se.a={...ge},se.b={up:0,...t.a},se.c={...se.b,...t.b};for(let i of["b","c"])se[i].y=oe(se[i].x,se[i].z)+(se[i].up||0);se.b.yaw=se.a.yaw+Gi(se.b.yaw-se.a.yaw),se.c.yaw=se.b.yaw+(t.b.yaw===void 0?0:t.b.yaw-t.a.yaw);let e=Math.hypot(se.a.x-se.b.x,se.a.z-se.b.z);se.T1=Lt(2.2+e/420,2.6,5.5),se.T2=t.T||9,se.dist=e;let n=ee("#cap");n.classList.remove("on"),setTimeout(()=>{if(!se)return;ee("#capT").textContent=t.name,ee("#capS").textContent=t.text,n.classList.add("on")},se.T1*700)}function M_(t){let e=se;if(e.t+=t,e.t<e.T1){let n=e.t/e.T1,i=n*n*n*(n*(n*6-15)+10),s=Math.sin(Math.PI*i)*Lt(e.dist*0.45,0,520);for(let a of["x","z","y","yaw","pitch"])ge[a]=Gt(e.a[a],e.b[a],i);ge.d=Math.exp(Gt(Math.log(e.a.d),Math.log(e.b.d),i))+s,ge.pitch=Math.min(1.4,ge.pitch+s/2600)}else{let n=(e.t-e.T1)/e.T2,i=n<1?n*(1-0*n):1;for(let s of["x","z","y","yaw","pitch","d"])ge[s]=Gt(e.b[s],e.c[s],i);if(n>=1)um()}Object.assign(ue,ge)}function ui(){se=null,ee("#cap").classList.remove("on"),Object.assign(ue,ge),ue.y=oe(ue.x,ue.z)}function S_(){Object.assign(ge,{x:60,z:40,y:6,d:2100,yaw:0.95,pitch:0.52}),Object.assign(ue,ge),Gs({x:205,z:330,d:620,yaw:0.62,pitch:0.4},5)}var Qi=null,w_=(t)=>`${Math.floor(t)}:${String(Math.floor(t%1*60+0.001)).padStart(2,"0")}`;function Lr(t,e){Ah(zn,Ve,t,e??ke.cloud),ee("#tm").textContent=w_(t),ee("#time").value=t;for(let n of document.querySelectorAll("[data-h]"))n.setAttribute("aria-pressed",Math.abs(+n.dataset.h-t)<0.02)}var gc=()=>{for(let t of["#pPlace","#pView"])ee(t).hidden=!0;for(let t of["#bPlace","#bView"])ee(t).setAttribute("aria-expanded",!1)};function E_(){for(let a of document.querySelectorAll("[data-m]"))a.onclick=()=>{if(a.blur(),a.dataset.m==="tour"&&se)ui(),Qn();else Ei(a.dataset.m)};for(let[a,r]of[["#bPlace","#pPlace"],["#bView","#pView"]])ee(a).onclick=()=>{let o=ee(r).hidden;gc(),ee(r).hidden=!o,ee(a).setAttribute("aria-expanded",o)};let t=ee("#places");for(let a of Ia){let r=document.createElement("li"),o=document.createElement("button");o.innerHTML="<b></b><span></span>",o.firstChild.textContent=a.name,o.lastChild.textContent=a.kind,o.onclick=()=>{if(se)ui();if(tu(a),Gs(a.view),innerWidth<760)gc()},r.append(o),t.append(r)}let e=ee("#find"),n=ee("#found");e.oninput=()=>{let a=e.value.trim().toLowerCase();if(n.replaceChildren(),t.hidden=!!a,!a)return;let r=K.map.poi.filter((o)=>o[0].toLowerCase().includes(a)&&o[3]!=="transit").slice(0,14);for(let o of r){let l=document.createElement("li"),u=document.createElement("button");u.innerHTML="<b></b>",u.firstChild.textContent=o[0],u.onclick=()=>{if(se)ui();Gs({x:o[1],z:o[2],d:130,pitch:0.55,yaw:ge.yaw});let h=K.hit(o[1],o[2]);if(za(h),h)vc(o[0],"",[["用途",ic[h.use]],["高さ",h.h.toFixed(1)+" m"]],"");if(innerWidth<760)gc()},l.append(u),n.append(l)}if(!r.length){let o=document.createElement("li");o.className="none",o.textContent="見つかりませんでした。店名や施設名の一部で試してください。",n.append(o)}},ee("#time").oninput=(a)=>{Qi=null,Lr(+a.target.value)};for(let a of document.querySelectorAll("[data-h]"))a.onclick=()=>{let r=ke.hour,o=+a.dataset.h;Qi={a:r,z:o,t:0}};ee("#cloud").oninput=(a)=>Lr(ke.hour,+a.target.value);let i=ee("#lay");if(i.onchange=()=>{let a=(r)=>i.querySelector(`[name=${r}]`).checked;document.body.classList.toggle("nolabel",!a("label")),Da.on=Jh.on=a("car"),Nr.on=a("people"),le.uPhoto.value=a("photo")?1:0,Oa.ao=a("fine")&&!ln,fm=a("fine")?1:0.7,ka()},ln)i.querySelector("[name=fine]").checked=!1;ee("#cX").onclick=Or,ee("#zin").onclick=()=>Zp(0.62),ee("#zout").onclick=()=>Zp(1.6),ee("#north").onclick=()=>{if(re==="orbit")ue.yaw=ge.yaw+Gi(-ge.yaw);else{let a=It.yaw,r=Gi(-a);Ne={t:0,T:0.6,f:(o)=>{It.yaw=a+r*o*o*(3-2*o)}}}};let s=ee("#mini");s.style.backgroundImage=`url(${tm}mini.webp)`,s.onclick=(a)=>{let r=s.getBoundingClientRect(),o=K.map.region,l=o.x0+(a.clientX-r.left)/r.width*(o.x1-o.x0),u=o.z0+(a.clientY-r.top)/r.height*(o.z1-o.z0);if(se)ui();if(re==="drive")$h(l,u);else if(re==="walk"){let h=Zh(l,u);Fr(h[0],h[1],h[2])}else Gs({x:l,z:u,d:re==="orbit"?ge.d:400,yaw:ge.yaw,pitch:Lt(ge.pitch,0.3,1.2)})},ee("#dSeat").onclick=(a)=>{a.currentTarget.blur(),cm()},ee("#dRoad").onclick=(a)=>{a.currentTarget.blur(),$h()},Qn(),Lr(ke.hour)}var Zp=(t)=>{if(se)ui(),Qn();if(re==="orbit")ue.d=Lt(ue.d*t,18,4200);else if(re==="fly")It.y=Math.max(oe(It.x,It.z)+2,It.y*t)},fm=1,Hi=1;function ka(){Na=innerWidth,Fa=innerHeight;let t=Math.min(devicePixelRatio||1,ln?1.25:1.5)*fm*Hi,e=Math.max(2,Math.round(Na*t)),n=Math.max(2,Math.round(Fa*t));zn.setPixelRatio(1),zn.setSize(e,n,!1),Oa.size(e,n),ie.aspect=Na/Fa,ie.updateProjectionMatrix()}addEventListener("resize",()=>Ur&&ka());var zs=new tt,Rr=new tt,$p=0;function eu(t){if(le.uTime.value+=t,Qi){Qi.t+=t/2.2;let i=Lt(Qi.t,0,1),s=i*i*(3-2*i);if(Lr(Gt(Qi.a,Qi.z,s)),i>=1)Qi=null}rm(t);for(let i of $n)i(t,le.uTime.value,ie);if(Op(),Ie){if(Ie.show(ie),K.camperLabel?.(Ie.S,re==="drive"&&!se),re==="drive")m_(t)}ie.getWorldDirection(Rr);let e=re==="orbit"||se,n;if(e){if(zs.set(ge.x,ge.y,ge.z),n=Lt(ge.d*1,70,1500),ge.pitch<0.35)zs.addScaledVector(Rr.setY(0).normalize(),0)}else{let i=K.alt;n=Lt(70+i*1.3,75,900),Rr.y=0,Rr.normalize(),zs.copy(ie.position).addScaledVector(Rr,n*0.62),zs.y=oe(Lt(zs.x,-1200,1390),Lt(zs.z,-1300,1410))}if($d(zs,n),wa.position.copy(ie.position),zn.info.reset(),Oa.render(Ve,ie),K.labels?.(ie,Na,Fa,re==="drive"?"walk":re,K.alt),($p+=t)>0.08){$p=0;let i=K.map.region,s=re==="drive"?Ie.S:re==="orbit"?ge:It,{x:a,z:r}=s;ee("#me").style.left=(a-i.x0)/(i.x1-i.x0)*100+"%",ee("#me").style.top=(r-i.z0)/(i.z1-i.z0)*100+"%",ee("#me").style.transform=`translate(-50%,-50%) rotate(${re==="drive"?Math.PI/2-Ie.S.h:-ie.rotation.y}rad)`,ee("#north i").style.transform=`rotate(${ie.rotation.y}rad)`}if(Pr>0)Pr-=t,ee("#hint").classList.toggle("on",Pr>0)}var Qp=0,Xh=0,jh=0,Cr=null,Kh=0;function dm(t){requestAnimationFrame(dm);let e=(t-Qp)/1000;if(Qp=t,e>0&&e<0.5){if(Xh+=e,++jh===50){let n=Xh/jh;if(K.fps=1/n,Kh--,Cr){if(n>Cr.f*0.93)Hi=Cr.a,Kh=40,ka();Cr=null}else if(n>0.03&&Hi>0.55&&Kh<=0&&!document.hidden)Cr={f:n,a:Hi},Hi=Math.max(0.55,Hi*0.8),ka();else if(n<0.0135&&Hi<1)Hi=Math.min(1,Hi*1.06),ka();Xh=jh=0}}eu(Lt(e,0,0.066))}window.__map={D:K,U:le,O:ge,G:ue,P:It,cam:ie,scene:Ve,renderer:zn,pipe:Oa,state:ke,timing:sm,step:eu,setMode:Ei,flyTo:Gs,goWalk:Fr,applyTime:Lr,get tour(){return se},get mode(){return re},get traffic(){return Da},get people(){return Nr},get drive(){return Ie},keys:Ze,pedal:Vs,look(t){if(Ne=null,se)ui();re="orbit",Qn(),Object.assign(ge,{y:oe(t.x,t.z)+(t.up||0)},t),Object.assign(ue,ge)},stand(t,e,n,i=0,s){if(Ne=null,se)ui();re=s?"fly":"walk",Qn(),Object.assign(It,{x:t,z:e,yaw:n,pitch:i,y:s??oe(t,e)+kr}),cn.x=cn.z=0,ie.fov=re==="walk"?62:46},stop(){Ur=!1}};u_().catch((t)=>{console.error(t),nm("地図を開けませんでした","通信が切れている可能性があります。ページを読み込み直してください。（"+t.message+"）")});
