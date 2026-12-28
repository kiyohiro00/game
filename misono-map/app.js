var qu="188";var Xu=0,Dl=1,Ku=2;var Ns=1,ju=2,Da=3,Na=0,Nn=1,Fe=2,Fs=0,Tr=1,Ar=2,Nl=3,Fl=4,Jo=5;var fs=100,Yu=101,Ju=102,Zu=103,$u=104,Qu=200,Zo=201,td=202,ed=203,nd=204,$o=205,id=206,sd=207,ad=208,rd=209,od=210,cd=211,ld=212,hd=213,fd=214,ud=0,dd=1,pd=2,Ul=3,md=4,gd=5,xd=6,bd=7,vd=0,_d=1,yd=2,fi=0,zl=1,kl=2,Ol=3,Bl=4,Hl=5,Gl=6,Wl=7;var Us=301,us=302,Rr=303,Cr=304,ds=1000,Fa=1001,Md=1002,ii=1003,Qo=1004;var Vl=1005;var rn=1006,Sd=1007;var Sn=1008;var Gn=1009,wd=1010,Ed=1011,Pr=1012,ql=1013,Ni=1014,Yn=1015,Fn=1016,Xl=1017,Kl=1018,zs=1020,Td=35902,Ad=35899,Rd=1021,Cd=1022,an=1023,ks=1026,$i=1027,Ua=1028,jl=1029,Os=1030,Yl=1031;var Jl=1033,tc=33776,ec=33777,nc=33778,ic=33779,Zl=35840,$l=35841,Ql=35842,th=35843,eh=36196,nh=37492,ih=37496,sh=37488,ah=37489,sc=37490,rh=37491,oh=37808,ch=37809,lh=37810,hh=37811,fh=37812,uh=37813,dh=37814,ph=37815,mh=37816,gh=37817,xh=37818,bh=37819,vh=37820,_h=37821,yh=36492,Mh=36494,Sh=36495,wh=36283,Eh=36284,ac=36285,Th=36286;var Ah=0,Pd=1,Wn="",Vn="srgb",Rh="srgb-linear",Ch="linear",je="srgb";var Ld=512,Id=513,Dd=514,Ph=515,Nd=516,Fd=517,Lh=518,Ih=519;var za=35048;var Dh="300 es",Nh=2000;function M0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var S0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")S0.Float16Array=Float16Array;function w0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function _r(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Ud(){let t=_r("canvas");return t.style.display="block",t}var au={},La=null;function yr(...t){let e="THREE."+t.shift();if(La)La("log",e,...t);else console.log(e,...t)}function zd(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ue(...t){t=zd(t);let e="THREE."+t.shift();if(La)La("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function pe(...t){t=zd(t);let e="THREE."+t.shift();if(La)La("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function li(...t){let e=t.join(" ");if(e in au)return;au[e]=!0,ue(...t)}function kd(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Od={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Qi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sl=Math.PI/180,Mr=180/Math.PI;function Bs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[t&255]+In[t>>8&255]+In[t>>16&255]+In[t>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[n&63|128]+In[n>>8&255]+"-"+In[n>>16&255]+In[n>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function Pe(t,e,n){return Math.max(e,Math.min(n,t))}function E0(t,e){return(t%e+e)%e}function al(t,e,n){return(1-n)*t+n*e}function rc(t){return Math.pow(2,Math.floor(Math.log2(t)))}function oc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bd(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=oc(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Hd(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=oc(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class Kt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],f=n[i+1],h=n[i+2],c=n[i+3],u=s[a+0],l=s[a+1],g=s[a+2],p=s[a+3];if(c!==p||o!==u||f!==l||h!==g){let v=o*u+f*l+h*g+c*p;if(v<0)u=-u,l=-l,g=-g,p=-p,v=-v;let d=1-r;if(v<0.9995){let m=Math.acos(v),x=Math.sin(m);d=Math.sin(d*m)/x,r=Math.sin(r*m)/x,o=o*d+u*r,f=f*d+l*r,h=h*d+g*r,c=c*d+p*r}else{o=o*d+u*r,f=f*d+l*r,h=h*d+g*r,c=c*d+p*r;let m=1/Math.sqrt(o*o+f*f+h*h+c*c);o*=m,f*=m,h*=m,c*=m}}t[e]=o,t[e+1]=f,t[e+2]=h,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],f=n[i+2],h=n[i+3],c=s[a],u=s[a+1],l=s[a+2],g=s[a+3];return t[e]=r*g+h*c+o*l-f*u,t[e+1]=o*g+h*u+f*c-r*l,t[e+2]=f*g+h*l+r*u-o*c,t[e+3]=h*g-r*c-o*u-f*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,f=r(n/2),h=r(i/2),c=r(s/2),u=o(n/2),l=o(i/2),g=o(s/2);switch(a){case"XYZ":this._x=u*h*c+f*l*g,this._y=f*l*c-u*h*g,this._z=f*h*g+u*l*c,this._w=f*h*c-u*l*g;break;case"YXZ":this._x=u*h*c+f*l*g,this._y=f*l*c-u*h*g,this._z=f*h*g-u*l*c,this._w=f*h*c+u*l*g;break;case"ZXY":this._x=u*h*c-f*l*g,this._y=f*l*c+u*h*g,this._z=f*h*g+u*l*c,this._w=f*h*c-u*l*g;break;case"ZYX":this._x=u*h*c-f*l*g,this._y=f*l*c+u*h*g,this._z=f*h*g-u*l*c,this._w=f*h*c+u*l*g;break;case"YZX":this._x=u*h*c+f*l*g,this._y=f*l*c+u*h*g,this._z=f*h*g-u*l*c,this._w=f*h*c-u*l*g;break;case"XZY":this._x=u*h*c-f*l*g,this._y=f*l*c-u*h*g,this._z=f*h*g+u*l*c,this._w=f*h*c+u*l*g;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],f=e[2],h=e[6],c=e[10],u=n+r+c;if(u>0){let l=0.5/Math.sqrt(u+1);this._w=0.25/l,this._x=(h-o)*l,this._y=(s-f)*l,this._z=(a-i)*l}else if(n>r&&n>c){let l=2*Math.sqrt(1+n-r-c);this._w=(h-o)/l,this._x=0.25*l,this._y=(i+a)/l,this._z=(s+f)/l}else if(r>c){let l=2*Math.sqrt(1+r-n-c);this._w=(s-f)/l,this._x=(i+a)/l,this._y=0.25*l,this._z=(o+h)/l}else{let l=2*Math.sqrt(1+c-n-r);this._w=(a-i)/l,this._x=(s+f)/l,this._y=(o+h)/l,this._z=0.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:f,_w:h}=e;return this._x=n*h+a*r+i*f-s*o,this._y=i*h+a*o+s*r-n*f,this._z=s*h+a*f+n*o-i*r,this._w=a*h-n*r-i*o-s*f,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let f=Math.acos(r),h=Math.sin(f);o=Math.sin(o*f)/h,e=Math.sin(e*f)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class st{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,f=2*(a*i-r*n),h=2*(r*e-s*i),c=2*(s*n-a*e);return this.x=e+o*f+a*c-r*h,this.y=n+o*h+r*f-s*c,this.z=i+o*c+s*h-a*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var rl=new st,ru=new Jn;class be{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,f){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,f)}set(t,e,n,i,s,a,r,o,f){let h=this.elements;return h[0]=t,h[1]=i,h[2]=r,h[3]=e,h[4]=s,h[5]=o,h[6]=n,h[7]=a,h[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],f=n[1],h=n[4],c=n[7],u=n[2],l=n[5],g=n[8],p=i[0],v=i[3],d=i[6],m=i[1],x=i[4],_=i[7],y=i[2],w=i[5],C=i[8];return s[0]=a*p+r*m+o*y,s[3]=a*v+r*x+o*w,s[6]=a*d+r*_+o*C,s[1]=f*p+h*m+c*y,s[4]=f*v+h*x+c*w,s[7]=f*d+h*_+c*C,s[2]=u*p+l*m+g*y,s[5]=u*v+l*x+g*w,s[8]=u*d+l*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],f=t[7],h=t[8];return e*a*h-e*r*f-n*s*h+n*r*o+i*s*f-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],f=t[7],h=t[8],c=h*a-r*f,u=r*o-h*s,l=f*s-a*o,g=e*c+n*u+i*l;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=c*p,t[1]=(i*f-h*n)*p,t[2]=(r*n-i*a)*p,t[3]=u*p,t[4]=(h*e-i*o)*p,t[5]=(i*s-r*e)*p,t[6]=l*p,t[7]=(n*o-f*e)*p,t[8]=(a*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),f=Math.sin(s);return this.set(n*o,n*f,-n*(o*a+f*r)+a+t,-i*f,i*o,-i*(-f*a+o*r)+r+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var ol=new be,ou=new be().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),cu=new be().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function T0(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=Pa(s.r),s.g=Pa(s.g),s.b=Pa(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:ou,fromXYZ:cu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:ou,fromXYZ:cu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var Ne=T0();function Ji(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Pa(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var ga;class Fh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(ga===void 0)ga=_r("canvas");ga.width=t.width,ga.height=t.height;let i=ga.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=ga}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Ji(e[n]/255)*255);else e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var A0=0;class Lr{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(cl(i[a].image));else s.push(cl(i[a]))}else s=cl(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function cl(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Fh.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return ue("Texture: Unable to serialize Texture."),{}}var R0=0,ll=new st;class nn extends Qi{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,f=nn.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Bs(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=f,this.format=r,this.internalFormat=null,this.type=o,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=300;nn.DEFAULT_ANISOTROPY=1;class Le{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,f=o[0],h=o[4],c=o[8],u=o[1],l=o[5],g=o[9],p=o[2],v=o[6],d=o[10];if(Math.abs(h-u)<0.01&&Math.abs(c-p)<0.01&&Math.abs(g-v)<0.01){if(Math.abs(h+u)<0.1&&Math.abs(c+p)<0.1&&Math.abs(g+v)<0.1&&Math.abs(f+l+d-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(f+1)/2,_=(l+1)/2,y=(d+1)/2,w=(h+u)/4,C=(c+p)/4,b=(g+v)/4;if(x>_&&x>y)if(x<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(x),i=w/n,s=C/n;else if(_>y)if(_<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(_),n=w/i,s=b/i;else if(y<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(y),n=C/s,i=b/s;return this.set(n,i,s,e),this}let m=Math.sqrt((v-g)*(v-g)+(c-p)*(c-p)+(u-h)*(u-h));if(Math.abs(m)<0.001)m=1;return this.x=(v-g)/m,this.y=(c-p)/m,this.z=(u-h)/m,this.w=Math.acos((f+l+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uh extends Qi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new nn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let r=this.textures[s],o=r.images?r.images[0]:r.image;if(o.width=t,o.height=e,o.depth=n,r.isData3DTexture!==!0)r.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Uh{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class ps extends nn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zh extends nn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Te{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,f,h,c,u,l,g,p,v){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,f,h,c,u,l,g,p,v)}set(t,e,n,i,s,a,r,o,f,h,c,u,l,g,p,v){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=s,d[5]=a,d[9]=r,d[13]=o,d[2]=f,d[6]=h,d[10]=c,d[14]=u,d[3]=l,d[7]=g,d[11]=p,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/xa.setFromMatrixColumn(t,0).length(),s=1/xa.setFromMatrixColumn(t,1).length(),a=1/xa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),f=Math.sin(i),h=Math.cos(s),c=Math.sin(s);if(t.order==="XYZ"){let u=a*h,l=a*c,g=r*h,p=r*c;e[0]=o*h,e[4]=-o*c,e[8]=f,e[1]=l+g*f,e[5]=u-p*f,e[9]=-r*o,e[2]=p-u*f,e[6]=g+l*f,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,l=o*c,g=f*h,p=f*c;e[0]=u+p*r,e[4]=g*r-l,e[8]=a*f,e[1]=a*c,e[5]=a*h,e[9]=-r,e[2]=l*r-g,e[6]=p+u*r,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,l=o*c,g=f*h,p=f*c;e[0]=u-p*r,e[4]=-a*c,e[8]=g+l*r,e[1]=l+g*r,e[5]=a*h,e[9]=p-u*r,e[2]=-a*f,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,l=a*c,g=r*h,p=r*c;e[0]=o*h,e[4]=g*f-l,e[8]=u*f+p,e[1]=o*c,e[5]=p*f+u,e[9]=l*f-g,e[2]=-f,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,l=a*f,g=r*o,p=r*f;e[0]=o*h,e[4]=p-u*c,e[8]=g*c+l,e[1]=c,e[5]=a*h,e[9]=-r*h,e[2]=-f*h,e[6]=l*c+g,e[10]=u-p*c}else if(t.order==="XZY"){let u=a*o,l=a*f,g=r*o,p=r*f;e[0]=o*h,e[4]=-c,e[8]=f*h,e[1]=u*c+p,e[5]=a*h,e[9]=l*c-g,e[2]=g*c-l,e[6]=r*h,e[10]=p*c+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,P0)}lookAt(t,e,n){let i=this.elements;if(ei.subVectors(t,e),ei.lengthSq()===0)ei.z=1;if(ei.normalize(),os.crossVectors(n,ei),os.lengthSq()===0){if(Math.abs(n.z)===1)ei.x+=0.0001;else ei.z+=0.0001;ei.normalize(),os.crossVectors(n,ei)}return os.normalize(),go.crossVectors(ei,os),i[0]=os.x,i[4]=go.x,i[8]=ei.x,i[1]=os.y,i[5]=go.y,i[9]=ei.y,i[2]=os.z,i[6]=go.z,i[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],f=n[12],h=n[1],c=n[5],u=n[9],l=n[13],g=n[2],p=n[6],v=n[10],d=n[14],m=n[3],x=n[7],_=n[11],y=n[15],w=i[0],C=i[4],b=i[8],A=i[12],I=i[1],k=i[5],P=i[9],N=i[13],D=i[2],z=i[6],E=i[10],T=i[14],M=i[3],S=i[7],R=i[11],L=i[15];return s[0]=a*w+r*I+o*D+f*M,s[4]=a*C+r*k+o*z+f*S,s[8]=a*b+r*P+o*E+f*R,s[12]=a*A+r*N+o*T+f*L,s[1]=h*w+c*I+u*D+l*M,s[5]=h*C+c*k+u*z+l*S,s[9]=h*b+c*P+u*E+l*R,s[13]=h*A+c*N+u*T+l*L,s[2]=g*w+p*I+v*D+d*M,s[6]=g*C+p*k+v*z+d*S,s[10]=g*b+p*P+v*E+d*R,s[14]=g*A+p*N+v*T+d*L,s[3]=m*w+x*I+_*D+y*M,s[7]=m*C+x*k+_*z+y*S,s[11]=m*b+x*P+_*E+y*R,s[15]=m*A+x*N+_*T+y*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],f=t[13],h=t[2],c=t[6],u=t[10],l=t[14],g=t[3],p=t[7],v=t[11],d=t[15],m=o*l-f*u,x=r*l-f*c,_=r*u-o*c,y=a*l-f*h,w=a*u-o*h,C=a*c-r*h;return e*(p*m-v*x+d*_)-n*(g*m-v*y+d*w)+i*(g*x-p*y+d*C)-s*(g*_-p*w+v*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],f=t[6],h=t[10];return e*(a*h-r*f)-n*(s*h-r*o)+i*(s*f-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],f=t[7],h=t[8],c=t[9],u=t[10],l=t[11],g=t[12],p=t[13],v=t[14],d=t[15],m=e*r-n*a,x=e*o-i*a,_=e*f-s*a,y=n*o-i*r,w=n*f-s*r,C=i*f-s*o,b=h*p-c*g,A=h*v-u*g,I=h*d-l*g,k=c*v-u*p,P=c*d-l*p,N=u*d-l*v,D=m*N-x*P+_*k+y*I-w*A+C*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return t[0]=(r*N-o*P+f*k)*z,t[1]=(i*P-n*N-s*k)*z,t[2]=(p*C-v*w+d*y)*z,t[3]=(u*w-c*C-l*y)*z,t[4]=(o*I-a*N-f*A)*z,t[5]=(e*N-i*I+s*A)*z,t[6]=(v*_-g*C-d*x)*z,t[7]=(h*C-u*_+l*x)*z,t[8]=(a*P-r*I+f*b)*z,t[9]=(n*I-e*P-s*b)*z,t[10]=(g*w-p*_+d*m)*z,t[11]=(c*_-h*w-l*m)*z,t[12]=(r*A-a*k-o*b)*z,t[13]=(e*k-n*A+i*b)*z,t[14]=(p*x-g*y-v*m)*z,t[15]=(h*y-c*x+u*m)*z,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,f=s*a,h=s*r;return this.set(f*a+n,f*r-i*o,f*o+i*r,0,f*r+i*o,h*r+n,h*o-i*a,0,f*o-i*r,h*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,f=s+s,h=a+a,c=r+r,u=s*f,l=s*h,g=s*c,p=a*h,v=a*c,d=r*c,m=o*f,x=o*h,_=o*c,{x:y,y:w,z:C}=n;return i[0]=(1-(p+d))*y,i[1]=(l+_)*y,i[2]=(g-x)*y,i[3]=0,i[4]=(l-_)*w,i[5]=(1-(u+d))*w,i[6]=(v+m)*w,i[7]=0,i[8]=(g+x)*C,i[9]=(v-m)*C,i[10]=(1-(u+p))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=xa.set(i[0],i[1],i[2]).length(),r=xa.set(i[4],i[5],i[6]).length(),o=xa.set(i[8],i[9],i[10]).length();if(s<0)a=-a;vi.copy(this);let f=1/a,h=1/r,c=1/o;return vi.elements[0]*=f,vi.elements[1]*=f,vi.elements[2]*=f,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=c,vi.elements[9]*=c,vi.elements[10]*=c,e.setFromRotationMatrix(vi),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let f=this.elements,h=2*s/(e-t),c=2*s/(n-i),u=(e+t)/(e-t),l=(n+i)/(n-i),g,p;if(o)g=s/(a-s),p=a*s/(a-s);else if(r===2000)g=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(r===2001)g=-a/(a-s),p=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return f[0]=h,f[4]=0,f[8]=u,f[12]=0,f[1]=0,f[5]=c,f[9]=l,f[13]=0,f[2]=0,f[6]=0,f[10]=g,f[14]=p,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let f=this.elements,h=2/(e-t),c=2/(n-i),u=-(e+t)/(e-t),l=-(n+i)/(n-i),g,p;if(o)g=1/(a-s),p=a/(a-s);else if(r===2000)g=-2/(a-s),p=-(a+s)/(a-s);else if(r===2001)g=-1/(a-s),p=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return f[0]=h,f[4]=0,f[8]=0,f[12]=u,f[1]=0,f[5]=c,f[9]=0,f[13]=l,f[2]=0,f[6]=0,f[10]=g,f[14]=p,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var xa=new st,vi=new Te,C0=new st(0,0,0),P0=new st(1,1,1),os=new st,go=new st,ei=new st,lu=new Te,hu=new Jn;class hi{constructor(t=0,e=0,n=0,i=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],f=i[5],h=i[9],c=i[2],u=i[6],l=i[10];switch(e){case"XYZ":if(this._y=Math.asin(Pe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-h,l),this._z=Math.atan2(-a,s);else this._x=Math.atan2(u,f),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(r,l),this._z=Math.atan2(o,f);else this._y=Math.atan2(-c,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Pe(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-c,l),this._z=Math.atan2(-a,f);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Pe(c,-1,1)),Math.abs(c)<0.9999999)this._x=Math.atan2(u,l),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,f);break;case"YZX":if(this._z=Math.asin(Pe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,f),this._y=Math.atan2(-c,s);else this._x=0,this._y=Math.atan2(r,l);break;case"XZY":if(this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(u,f),this._y=Math.atan2(r,s);else this._x=Math.atan2(-h,l),this._y=0;break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Ir{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var L0=0,fu=new st,ba=new Jn,Wi=new Te,xo=new st,ur=new st,I0=new st,D0=new Jn,uu=new st(1,0,0),du=new st(0,1,0),pu=new st(0,0,1),mu={type:"added"},N0={type:"removed"},va={type:"childadded",child:null},hl={type:"childremoved",child:null},fl=!0,ul=!0;class Be extends Qi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();let t=new st,e=new hi,n=new Jn,i=new st(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new be}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=fl,this.matrixWorldAutoUpdate=ul,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ba.setFromAxisAngle(t,e),this.quaternion.multiply(ba),this}rotateOnWorldAxis(t,e){return ba.setFromAxisAngle(t,e),this.quaternion.premultiply(ba),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)xo.copy(t);else xo.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Wi.lookAt(ur,xo,this.up);else Wi.lookAt(xo,ur,this.up);if(this.quaternion.setFromRotationMatrix(Wi),i)Wi.extractRotation(i.matrixWorld),ba.setFromRotationMatrix(Wi),this.quaternion.premultiply(ba.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return pe("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),va.child=t,this.dispatchEvent(va),va.child=null;else pe("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),hl.child=t,this.dispatchEvent(hl),hl.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld);return t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),va.child=t,this.dispatchEvent(va),va.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let f=0,h=o.length;f<h;f++){let c=o[f];s(t.shapes,c)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,f=this.material.length;o<f;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),f=a(t.textures),h=a(t.images),c=a(t.shapes),u=a(t.skeletons),l=a(t.animations),g=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(f.length>0)n.textures=f;if(h.length>0)n.images=h;if(c.length>0)n.shapes=c;if(u.length>0)n.skeletons=u;if(l.length>0)n.animations=l;if(g.length>0)n.nodes=g}return n.object=i,n;function a(r){let o=[];for(let f in r){let h=r[f];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul=t}}Be.DEFAULT_UP=new st(0,1,0);class We extends Be{constructor(){super();this.isGroup=!0,this.type="Group"}}var F0={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){a=!0;for(let p of t.hand.values()){let v=e.getJointPose(p,n),d=this._getHandJoint(f,p);if(v!==null)d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius;d.visible=v!==null}let h=f.joints["index-finger-tip"],c=f.joints["thumb-tip"],u=h.position.distanceTo(c.position),l=0.02,g=0.005;if(f.inputState.pinching&&u>l+g)f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!f.inputState.pinching&&u<=l-g)f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(F0)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(f!==null)f.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function dl(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ne.workingColorSpace){if(t=E0(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=dl(a,s,t+0.3333333333333333),this.g=dl(a,s,t),this.b=dl(a,s,t-0.3333333333333333)}return Ne.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ue("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Gd[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else ue("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Ne.workingToColorSpace(Dn.copy(this),t),Math.round(Pe(Dn.r*255,0,255))*65536+Math.round(Pe(Dn.g*255,0,255))*256+Math.round(Pe(Dn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Dn.copy(this),e);let{r:n,g:i,b:s}=Dn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,f,h=(r+a)/2;if(r===a)o=0,f=0;else{let c=a-r;switch(f=h<=0.5?c/(a+r):c/(2-a-r),a){case n:o=(i-s)/c+(i<s?6:0);break;case i:o=(s-n)/c+2;break;case s:o=(n-i)/c+4;break}o/=6}return t.h=o,t.s=f,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t="srgb"){Ne.workingToColorSpace(Dn.copy(this),t);let{r:e,g:n,b:i}=Dn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(_i),t.getHSL(Rs),_i.s===0)_i.h=Rs.h;if(Rs.s===0)Rs.h=_i.h;let n=al(_i.h,Rs.h,e),i=al(_i.s,Rs.s,e),s=al(_i.l,Rs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Dn=new $t;$t.NAMES=Gd;class Hs extends Be{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var yi=new st,Vi=new st,pl=new st,qi=new st,_a=new st,ya=new st,gu=new st,ml=new st,gl=new st,xl=new st,bl=new Le,vl=new Le,_l=new Le;class ji{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),yi.subVectors(t,e),i.cross(yi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){yi.subVectors(i,e),Vi.subVectors(n,e),pl.subVectors(t,e);let a=yi.dot(yi),r=yi.dot(Vi),o=yi.dot(pl),f=Vi.dot(Vi),h=Vi.dot(pl),c=a*f-r*r;if(c===0)return s.set(0,0,0),null;let u=1/c,l=(f*o-r*h)*u,g=(a*h-r*o)*u;return s.set(1-l-g,g,l)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,qi)===null)return!1;return qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,qi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,qi.x),o.addScaledVector(a,qi.y),o.addScaledVector(r,qi.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return bl.setScalar(0),vl.setScalar(0),_l.setScalar(0),bl.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(bl,s.x),a.addScaledVector(vl,s.y),a.addScaledVector(_l,s.z),a}static isFrontFacing(t,e,n,i){return yi.subVectors(n,e),Vi.subVectors(t,e),yi.cross(Vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),yi.cross(Vi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return ji.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ji.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ji.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ji.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ji.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;_a.subVectors(i,n),ya.subVectors(s,n),ml.subVectors(t,n);let o=_a.dot(ml),f=ya.dot(ml);if(o<=0&&f<=0)return e.copy(n);gl.subVectors(t,i);let h=_a.dot(gl),c=ya.dot(gl);if(h>=0&&c<=h)return e.copy(i);let u=o*c-h*f;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(_a,a);xl.subVectors(t,s);let l=_a.dot(xl),g=ya.dot(xl);if(g>=0&&l<=g)return e.copy(s);let p=l*f-o*g;if(p<=0&&f>=0&&g<=0)return r=f/(f-g),e.copy(n).addScaledVector(ya,r);let v=h*g-l*c;if(v<=0&&c-h>=0&&l-g>=0)return gu.subVectors(s,i),r=(c-h)/(c-h+(l-g)),e.copy(i).addScaledVector(gu,r);let d=1/(v+p+u);return a=p*d,r=u*d,e.copy(n).addScaledVector(_a,a).addScaledVector(ya,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class si{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mi.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,Mi);else Mi.fromBufferAttribute(s,a);Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();bo.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();bo.copy(n.boundingBox)}bo.applyMatrix4(t.matrixWorld),this.union(bo)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(dr),vo.subVectors(this.max,dr),Ma.subVectors(t.a,dr),Sa.subVectors(t.b,dr),wa.subVectors(t.c,dr),!yl(U0,Ma,Sa,wa,vo))return!1;cs.subVectors(Sa,Ma),ls.subVectors(wa,Sa),Cs.subVectors(Ma,wa);let e=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Cs.z,Cs.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Cs.z,0,-Cs.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Cs.y,Cs.x,0];if(!yl(e,Ma,Sa,wa,vo))return!1;return _o.crossVectors(cs,ls),e=[_o.x,_o.y,_o.z],yl(e,Ma,Sa,wa,vo)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Mi).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Xi=[new st,new st,new st,new st,new st,new st,new st,new st],Mi=new st,bo=new si,Ma=new st,Sa=new st,wa=new st,cs=new st,ls=new st,Cs=new st,dr=new st,vo=new st,_o=new st,Ps=new st,U0=[1,0,0,0,1,0,0,0,1];function yl(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){Ps.fromArray(t,a);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),f=e.dot(Ps),h=n.dot(Ps),c=i.dot(Ps);if(Math.max(-Math.max(f,h,c),Math.min(f,h,c))>o)return!1}return!0}var un=new st,yo=new Kt,z0=0;class Ae extends Qi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hd(t,this.array)}}class ka extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oa extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}var k0=new si,pr=new st,Ml=new st;class Xn{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else k0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(pr,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Ml)),this.expandByPoint(pr.copy(t.center).sub(Ml));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var O0=0,ci=new Te,Sl=new Be,Ea=new st,ni=new si,mr=new si,Li=new st,Mo=new st,So=new st;class ye extends Qi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((M0(t))?Oa:ka)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new be().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new si;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(ni.setFromBufferAttribute(s),this.morphTargetsRelative)Mo.addVectors(this.boundingBox.min,ni.min),So.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(So);else this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Xn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if(mr.setFromBufferAttribute(r),this.morphTargetsRelative)Mo.addVectors(ni.min,mr.min),So.addVectors(ni.max,mr.max),ni.expandByPoint(Mo),ni.expandByPoint(So);else ni.expandByPoint(mr.min),ni.expandByPoint(mr.max)}ni.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Li.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Li));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let f=0,h=r.count;f<h;f++){if(Li.fromBufferAttribute(r,f),o)Ea.fromBufferAttribute(t,f),Li.add(Ea);i=Math.max(i,n.distanceToSquared(Li))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],f=new Uint8Array(n.count);for(let A=0;A<n.count;A++)r[A]=new st,o[A]=new st;let h=new st,c=new st,u=new st,l=new Kt,g=new Kt,p=new Kt,v=new st,d=new st;function m(A,I,k){f[A]=f[I]=f[k]=1,h.fromBufferAttribute(n,A),c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,k),l.fromBufferAttribute(s,A),g.fromBufferAttribute(s,I),p.fromBufferAttribute(s,k),c.sub(h),u.sub(h),g.sub(l),p.sub(l);let P=1/(g.x*p.y-p.x*g.y);if(!isFinite(P))return;v.copy(c).multiplyScalar(p.y).addScaledVector(u,-g.y).multiplyScalar(P),d.copy(u).multiplyScalar(g.x).addScaledVector(c,-p.x).multiplyScalar(P),r[A].add(v),r[I].add(v),r[k].add(v),o[A].add(d),o[I].add(d),o[k].add(d)}let x=this.groups;if(x.length===0)x=[{start:0,count:t.count}];for(let A=0,I=x.length;A<I;++A){let k=x[A],{start:P,count:N}=k;for(let D=P,z=Math.min(t.count,P+N);D<z;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new st,y=new st,w=new st,C=new st;function b(A){w.fromBufferAttribute(i,A),C.copy(w);let I=r[A];if(_.copy(I),_.sub(w.multiplyScalar(w.dot(I))).normalize(),_.lengthSq()===0){if(Math.abs(C.x)<0.9)_.set(1,0,0);else _.set(0,1,0);_.crossVectors(C,_).normalize()}y.crossVectors(C,I);let P=y.dot(o[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,I=n.count;A<I;++A)if(f[A])b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,l=n.count;u<l;u++)n.setXYZ(u,0,0,0);let i=new st,s=new st,a=new st,r=new st,o=new st,f=new st,h=new st,c=new st;if(t)for(let u=0,l=t.count;u<l;u+=3){let g=t.getX(u+0),p=t.getX(u+1),v=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),h.subVectors(a,s),c.subVectors(i,s),h.cross(c),r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,p),f.fromBufferAttribute(n,v),r.add(h),o.add(h),f.add(h),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,f.x,f.y,f.z)}else for(let u=0,l=e.count;u<l;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),c.subVectors(i,s),h.cross(c),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(r,o){let{array:f,itemSize:h,normalized:c}=r,u=new f.constructor(o.length*h),l=0,g=0;for(let p=0,v=o.length;p<v;p++){if(r.isInterleavedBufferAttribute)l=o[p]*r.data.stride+r.offset;else l=o[p]*h;for(let d=0;d<h;d++)u[g++]=f[l++]}return new Ae(u,h,c)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new ye,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],f=t(o,n);e.setAttribute(r,f)}let s=this.morphAttributes;for(let r in s){let o=[],f=s[r];for(let h=0,c=f.length;h<c;h++){let u=f[h],l=t(u,n);o.push(l)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let f=a[r];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let f in o)if(o[f]!==void 0)t[f]=o[f];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let f=n[o];t.data.attributes[o]=f.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let f=this.morphAttributes[o],h=[];for(let c=0,u=f.length;c<u;c++){let l=f[c];h.push(l.toJSON(t.data))}if(h.length>0)i[o]=h,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let f in i){let h=i[f];this.setAttribute(f,h.clone(e))}let s=t.morphAttributes;for(let f in s){let h=[],c=s[f];for(let u=0,l=c.length;u<l;u++)h.push(c[u].clone(e));this.morphAttributes[f]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let f=0,h=a.length;f<h;f++){let c=a[f];this.addGroup(c.start,c.count,c.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nr{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};let e=xu(this.array);if(t.arrayBuffers[e]===void 0)t.arrayBuffers[e]=this.array.slice(0).buffer;let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};let e=xu(this.array);if(t.arrayBuffers[e]===void 0)t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function xu(t){if(t.buffer._uuid===void 0)t.buffer._uuid=Bs();if(t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer._uuid;return t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var Bn=new st;class ms{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){if(this.normalized)e=this._normalize(e);return this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];if(this.normalized)e=this._denormalize(e);return e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)e=this._denormalize(e);return e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)e=this._denormalize(e);return e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)e=this._denormalize(e);return e}setXY(t,e,n){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t=t*this.data.stride+this.offset,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new ms(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hd(t,this.data.array)}}var wl=new st,B0=new st,H0=new be;class Di{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wl.subVectors(n,e).cross(B0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(wl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||H0.getNormalMatrix(t),i=this.coplanarPoint(wl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var G0=0;class ts extends Qi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new $t().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Di().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Kt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Ki=new st,El=new st,wo=new st,Eo=new st;class gs{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){El.copy(t).add(e).multiplyScalar(0.5),wo.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(El);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(wo),r=Eo.dot(this.direction),o=-Eo.dot(wo),f=Eo.lengthSq(),h=Math.abs(1-a*a),c,u,l,g;if(h>0)if(c=a*o-r,u=a*r-o,g=s*h,c>=0)if(u>=-g)if(u<=g){let p=1/h;c*=p,u*=p,l=c*(c+a*u+2*r)+u*(a*c+u+2*o)+f}else u=s,c=Math.max(0,-(a*u+r)),l=-c*c+u*(u+2*o)+f;else u=-s,c=Math.max(0,-(a*u+r)),l=-c*c+u*(u+2*o)+f;else if(u<=-g)c=Math.max(0,-(-a*s+r)),u=c>0?-s:Math.min(Math.max(-s,-o),s),l=-c*c+u*(u+2*o)+f;else if(u<=g)c=0,u=Math.min(Math.max(-s,-o),s),l=u*(u+2*o)+f;else c=Math.max(0,-(a*s+r)),u=c>0?s:Math.min(Math.max(-s,-o),s),l=-c*c+u*(u+2*o)+f;else u=a>0?-s:s,c=Math.max(0,-(a*u+r)),l=-c*c+u*(u+2*o)+f;if(n)n.copy(this.origin).addScaledVector(this.direction,c);if(i)i.copy(El).addScaledVector(wo,u);return l}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let n=Ki.dot(this.direction),i=Ki.dot(Ki)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,f=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;if(f>=0)n=(t.min.x-u.x)*f,i=(t.max.x-u.x)*f;else n=(t.max.x-u.x)*f,i=(t.min.x-u.x)*f;if(h>=0)s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h;else s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(c>=0)r=(t.min.z-u.z)*c,o=(t.max.z-u.z)*c;else r=(t.max.z-u.z)*c,o=(t.min.z-u.z)*c;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:f,z:h}=r,c=t.x-a.x,u=t.y-a.y,l=t.z-a.z,g=e.x-a.x,p=e.y-a.y,v=e.z-a.z,d=n.x-a.x,m=n.y-a.y,x=n.z-a.z,_=Math.abs(o),y=Math.abs(f),w=Math.abs(h),C,b,A,I,k,P,N,D,z,E,T,M;if(_>=y&&_>=w)if(A=o,P=c,z=g,M=d,o>=0)C=f,b=h,I=u,k=l,N=p,D=v,E=m,T=x;else C=h,b=f,I=l,k=u,N=v,D=p,E=x,T=m;else if(y>=w)if(A=f,P=u,z=p,M=m,f>=0)C=h,b=o,I=l,k=c,N=v,D=g,E=x,T=d;else C=o,b=h,I=c,k=l,N=g,D=v,E=d,T=x;else if(A=h,P=l,z=v,M=x,h>=0)C=o,b=f,I=c,k=u,N=g,D=p,E=d,T=m;else C=f,b=o,I=u,k=c,N=p,D=g,E=m,T=d;if(A===0)return null;let S=C/A,R=b/A,L=1/A,F=I-S*P,B=k-R*P,U=N-S*z,V=D-R*z,W=E-S*M,X=T-R*M,j=W*V-X*U,et=F*X-B*W,gt=U*B-V*F;if(i){if(j<0||et<0||gt<0)return null}else if((j<0||et<0||gt<0)&&(j>0||et>0||gt>0))return null;let ct=j+et+gt;if(ct===0)return null;let tt=L*(j*P+et*z+gt*M);if(ct>0?tt<0:tt>0)return null;return this.at(tt/ct,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wi extends ts{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var bu=new Te,Ls=new gs,To=new Xn,vu=new st,Ao=new st,Ro=new st,Co=new st,_u=new st,yu=new st,Mu=new st,Po=new Kt,Lo=new Kt,Io=new Kt,Tl=new Le,Do=new Le,Su=new st,No=new st;class se extends Be{constructor(t=new ye,e=new wi){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],a=i.morphAttributes[t],r=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Do.setScalar(0);for(let f=0,h=a.length;f<h;f++){let c=o[f];if(c===0)continue;if(Tl.fromBufferAttribute(a[f],e),r)Do.addScaledVector(Tl,c);else Do.addScaledVector(Tl.sub(n),c)}n.add(Do)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(To.copy(n.boundingSphere),To.applyMatrix4(s),Ls.copy(t.ray).recast(t.near),To.containsPoint(Ls.origin)===!1){if(Ls.intersectSphere(To,vu)===null)return;if(Ls.origin.distanceToSquared(vu)>(t.far-t.near)**2)return}if(bu.copy(s).invert(),Ls.copy(t.ray).applyMatrix4(bu),n.boundingBox!==null){if(Ls.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Ls)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,f=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,{groups:u,drawRange:l}=s;if(r!==null)if(Array.isArray(a))for(let g=0,p=u.length;g<p;g++){let v=u[g],d=a[v.materialIndex],m=Math.max(v.start,l.start),x=Math.min(r.count,Math.min(v.start+v.count,l.start+l.count));for(let _=m,y=x;_<y;_+=3){let w=r.getX(_),C=r.getX(_+1),b=r.getX(_+2);if(i=Fo(this,d,t,n,f,h,c,w,C,b),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i)}}else{let g=Math.max(0,l.start),p=Math.min(r.count,l.start+l.count);for(let v=g,d=p;v<d;v+=3){let m=r.getX(v),x=r.getX(v+1),_=r.getX(v+2);if(i=Fo(this,a,t,n,f,h,c,m,x,_),i)i.faceIndex=Math.floor(v/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,p=u.length;g<p;g++){let v=u[g],d=a[v.materialIndex],m=Math.max(v.start,l.start),x=Math.min(o.count,Math.min(v.start+v.count,l.start+l.count));for(let _=m,y=x;_<y;_+=3){let w=_,C=_+1,b=_+2;if(i=Fo(this,d,t,n,f,h,c,w,C,b),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i)}}else{let g=Math.max(0,l.start),p=Math.min(o.count,l.start+l.count);for(let v=g,d=p;v<d;v+=3){let m=v,x=v+1,_=v+2;if(i=Fo(this,a,t,n,f,h,c,m,x,_),i)i.faceIndex=Math.floor(v/3),e.push(i)}}}}function W0(t,e,n,i,s,a,r,o){let f;if(e.side===1)f=i.intersectTriangle(r,a,s,!0,o);else f=i.intersectTriangle(s,a,r,e.side===0,o);if(f===null)return null;No.copy(o),No.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(No);if(h<n.near||h>n.far)return null;return{distance:h,point:No.clone(),object:t}}function Fo(t,e,n,i,s,a,r,o,f,h){t.getVertexAttribute("position",o,Ao),t.getVertexAttribute("position",f,Ro),t.getVertexAttribute("position",h,Co);let c=W0(t,e,n,i,Ao,Ro,Co,Su);if(c){let u=new st;if(ji.getBarycoord(Su,Ao,Ro,Co,u),s)t.getVertexAttribute("uv",o,Po),t.getVertexAttribute("uv",f,Lo),t.getVertexAttribute("uv",h,Io),c.uv=new Kt().addScaledVector(Po,u.x).addScaledVector(Lo,u.y).addScaledVector(Io,u.z);if(a)t.getVertexAttribute("uv1",o,Po),t.getVertexAttribute("uv1",f,Lo),t.getVertexAttribute("uv1",h,Io),c.uv1=new Kt().addScaledVector(Po,u.x).addScaledVector(Lo,u.y).addScaledVector(Io,u.z);if(r){if(t.getVertexAttribute("normal",o,_u),t.getVertexAttribute("normal",f,yu),t.getVertexAttribute("normal",h,Mu),c.normal=new st().addScaledVector(_u,u.x).addScaledVector(yu,u.y).addScaledVector(Mu,u.z),c.normal.dot(i.direction)>0)c.normal.multiplyScalar(-1)}let l={a:o,b:f,c:h,normal:new st,materialIndex:0};ji.getNormal(Ao,Ro,Co,l.normal),c.face=l,c.barycoord=u}return c}class Kn extends nn{constructor(t=null,e=1,n=1,i,s,a,r,o,f=1003,h=1003,c,u){super(null,a,r,o,f,h,i,s,c,u);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi extends Ae{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Ta=new Te,wu=new Te,Uo=[],Eu=new si,V0=new Te,gr=new se,xr=new Xn;class wn extends se{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,V0)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new si;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ta),Eu.copy(t.boundingBox).applyMatrix4(Ta),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Xn;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ta),xr.copy(t.boundingSphere).applyMatrix4(Ta),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Ta),wu.multiplyMatrices(n,Ta),gr.matrixWorld=wu,gr.raycast(t,Uo);for(let a=0,r=Uo.length;a<r;a++){let o=Uo[a];o.instanceId=s,o.object=this,e.push(o)}Uo.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Kn(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let f=0;f<n.length;f++)a+=n[f];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Is=new Xn,q0=new Kt(0.5,0.5),zo=new st;class Si{constructor(t=new Di,e=new Di,n=new Di,i=new Di,s=new Di,a=new Di){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],f=s[3],h=s[4],c=s[5],u=s[6],l=s[7],g=s[8],p=s[9],v=s[10],d=s[11],m=s[12],x=s[13],_=s[14],y=s[15];if(i[0].setComponents(f-a,l-h,d-g,y-m).normalize(),i[1].setComponents(f+a,l+h,d+g,y+m).normalize(),i[2].setComponents(f+r,l+c,d+p,y+x).normalize(),i[3].setComponents(f-r,l-c,d-p,y-x).normalize(),n)i[4].setComponents(o,u,v,_).normalize(),i[5].setComponents(f-o,l-u,d-v,y-_).normalize();else if(i[4].setComponents(f-o,l-u,d-v,y-_).normalize(),e===2000)i[5].setComponents(f+o,l+u,d+v,y+_).normalize();else if(e===2001)i[5].setComponents(o,u,v,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=q0.distanceTo(t.center);return Is.radius=0.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(zo.x=i.normal.x>0?t.max.x:t.min.x,zo.y=i.normal.y>0?t.max.y:t.min.y,zo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Tu=new Te;class cc{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Tu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Si;n[i].setFromProjectionMatrix(Tu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Si;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new cc().copy(this)}}class Gs extends ts{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var jo=new st,Yo=new st,Au=new Te,br=new gs,ko=new Xn,Al=new st,Ru=new st;class kh extends Be{constructor(t=new ye,e=new Gs){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)jo.fromBufferAttribute(e,i-1),Yo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=jo.distanceTo(Yo);t.setAttribute("lineDistance",new Qt(n,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ko.copy(n.boundingSphere),ko.applyMatrix4(i),ko.radius+=s,t.ray.intersectsSphere(ko)===!1)return;Au.copy(i).invert(),br.copy(t.ray).applyMatrix4(Au);let r=s/i.getMaxScaleOnAxis(),o=r*r,f=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let l=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let p=l,v=g-1;p<v;p+=f){let d=h.getX(p),m=h.getX(p+1),x=Oo(this,t,br,o,d,m,p);if(x)e.push(x)}if(this.isLineLoop){let p=h.getX(g-1),v=h.getX(l),d=Oo(this,t,br,o,p,v,g-1);if(d)e.push(d)}}else{let l=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let p=l,v=g-1;p<v;p+=f){let d=Oo(this,t,br,o,p,p+1,p);if(d)e.push(d)}if(this.isLineLoop){let p=Oo(this,t,br,o,g-1,l,g-1);if(p)e.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Oo(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(jo.fromBufferAttribute(o,s),Yo.fromBufferAttribute(o,a),n.distanceSqToSegment(jo,Yo,Al,Ru)>i)return;Al.applyMatrix4(t.matrixWorld);let h=e.ray.origin.distanceTo(Al);if(h<e.near||h>e.far)return;return{distance:h,point:Ru.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var Cu=new st,Pu=new st;class Ws extends kh{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Cu.fromBufferAttribute(e,i),Pu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cu.distanceTo(Pu);t.setAttribute("lineDistance",new Qt(n,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fr extends ts{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Lu=new Te,Cl=new gs,Bo=new Xn,Ho=new st;class lc extends Be{constructor(t=new ye,e=new Fr){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=s,t.ray.intersectsSphere(Bo)===!1)return;Lu.copy(i).invert(),Cl.copy(t.ray).applyMatrix4(Lu);let r=s/i.getMaxScaleOnAxis(),o=r*r,f=n.index,c=n.attributes.position;if(f!==null){let u=Math.max(0,a.start),l=Math.min(f.count,a.start+a.count);for(let g=u,p=l;g<p;g++){let v=f.getX(g);Ho.fromBufferAttribute(c,v),Iu(Ho,v,o,i,t,e,this)}}else{let u=Math.max(0,a.start),l=Math.min(c.count,a.start+a.count);for(let g=u,p=l;g<p;g++)Ho.fromBufferAttribute(c,g),Iu(Ho,g,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Iu(t,e,n,i,s,a,r){let o=Cl.distanceSqToPoint(t);if(o<n){let f=new st;Cl.closestPointToPoint(t,f),f.applyMatrix4(i);let h=s.ray.origin.distanceTo(f);if(h<s.near||h>s.far)return;a.push({distance:h,distanceToRay:Math.sqrt(o),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class hc extends nn{constructor(t=[],e=301,n,i,s,a,r,o,f,h){super(t,e,n,i,s,a,r,o,f,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xs extends nn{constructor(t,e,n,i,s,a,r,o,f){super(t,e,n,i,s,a,r,o,f);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fi extends nn{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,f,h=1026,c=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:c};super(u,i,s,a,r,o,h,n,f);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class fc extends Fi{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,f=1026){let h={width:t,height:t,depth:1},c=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,r,o,f);this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class uc extends nn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ui extends ye{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],f=[],h=[],c=[],u=0,l=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(c,2));function g(p,v,d,m,x,_,y,w,C,b,A){let I=_/C,k=y/b,P=_/2,N=y/2,D=w/2,z=C+1,E=b+1,T=0,M=0,S=new st;for(let R=0;R<E;R++){let L=R*k-N;for(let F=0;F<z;F++){let B=F*I-P;S[p]=B*m,S[v]=L*x,S[d]=D,f.push(S.x,S.y,S.z),S[p]=0,S[v]=0,S[d]=w>0?1:-1,h.push(S.x,S.y,S.z),c.push(F/C),c.push(1-R/b),T+=1}}for(let R=0;R<b;R++)for(let L=0;L<C;L++){let F=u+L+z*R,B=u+L+z*(R+1),U=u+(L+1)+z*(R+1),V=u+(L+1)+z*R;o.push(F,B,V),o.push(B,U,V),M+=6}r.addGroup(l,M,A),l+=M,u+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Vs extends ye{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],r=[],o=[],f=new st,h=new Kt;a.push(0,0,0),r.push(0,0,1),o.push(0.5,0.5);for(let c=0,u=3;c<=e;c++,u+=3){let l=n+c/e*i;f.x=t*Math.cos(l),f.y=t*Math.sin(l),a.push(f.x,f.y,f.z),r.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let c=1;c<=e;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}function X0(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,a=Wd(t,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,f,h;if(i)a=Z0(t,e,a,n);if(t.length>80*n){o=t[0],f=t[1];let c=o,u=f;for(let l=n;l<s;l+=n){let g=t[l],p=t[l+1];if(g<o)o=g;if(p<f)f=p;if(g>c)c=g;if(p>u)u=p}h=Math.max(c-o,u-f),h=h!==0?32767/h:0}return Sr(a,r,n,o,f,h,0),r}function Wd(t,e,n,i,s){let a;if(s===cg(t,e,n,i)>0)for(let r=e;r<n;r+=i)a=Du(r/i|0,t[r],t[r+1],a);else for(let r=n-i;r>=e;r-=i)a=Du(r/i|0,t[r],t[r+1],a);if(a&&Ia(a,a.next))Er(a),a=a.next;return a}function Ds(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Ia(n,n.next)||en(n.prev,n,n.next)===0)){if(Er(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Sr(t,e,n,i,s,a,r){if(!t)return;if(!r&&a)ng(t,i,s,a);let o=t;while(t.prev!==t.next){let f=t.prev,h=t.next;if(a?j0(t,i,s,a):K0(t)){e.push(f.i,t.i,h.i),Er(t),t=h.next,o=h.next;continue}if(t=h,t===o){if(!r)Sr(Ds(t),e,n,i,s,a,1);else if(r===1)t=Y0(Ds(t),e),Sr(t,e,n,i,s,a,2);else if(r===2)J0(t,e,n,i,s,a);break}}}function K0(t){let e=t.prev,n=t,i=t.next;if(en(e,n,i)>=0)return!1;let s=e.x,a=n.x,r=i.x,o=e.y,f=n.y,h=i.y,c=Math.min(s,a,r),u=Math.min(o,f,h),l=Math.max(s,a,r),g=Math.max(o,f,h),p=i.next;while(p!==e){if(p.x>=c&&p.x<=l&&p.y>=u&&p.y<=g&&vr(s,o,a,f,r,h,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function j0(t,e,n,i){let s=t.prev,a=t,r=t.next;if(en(s,a,r)>=0)return!1;let o=s.x,f=a.x,h=r.x,c=s.y,u=a.y,l=r.y,g=Math.min(o,f,h),p=Math.min(c,u,l),v=Math.max(o,f,h),d=Math.max(c,u,l),m=Pl(g,p,e,n,i),x=Pl(v,d,e,n,i),{prevZ:_,nextZ:y}=t;while(_&&_.z>=m&&y&&y.z<=x){if(_.x>=g&&_.x<=v&&_.y>=p&&_.y<=d&&_!==s&&_!==r&&vr(o,c,f,u,h,l,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;if(_=_.prevZ,y.x>=g&&y.x<=v&&y.y>=p&&y.y<=d&&y!==s&&y!==r&&vr(o,c,f,u,h,l,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(_&&_.z>=m){if(_.x>=g&&_.x<=v&&_.y>=p&&_.y<=d&&_!==s&&_!==r&&vr(o,c,f,u,h,l,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.prevZ}while(y&&y.z<=x){if(y.x>=g&&y.x<=v&&y.y>=p&&y.y<=d&&y!==s&&y!==r&&vr(o,c,f,u,h,l,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Y0(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Ia(i,s)&&qd(i,n,n.next,s)&&wr(i,s)&&wr(s,i))e.push(i.i,n.i,s.i),Er(n),Er(n.next),n=t=s;n=n.next}while(n!==t);return Ds(n)}function J0(t,e,n,i,s,a){let r=t;do{let o=r.next.next;while(o!==r.prev){if(r.i!==o.i&&ag(r,o)){let f=Xd(r,o);r=Ds(r,r.next),f=Ds(f,f.next),Sr(r,e,n,i,s,a,0),Sr(f,e,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==t)}function Z0(t,e,n,i){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*i,f=a<r-1?e[a+1]*i:t.length,h=Wd(t,o,f,i,!1);if(h===h.next)h.steiner=!0;s.push(sg(h))}s.sort($0);for(let a=0;a<s.length;a++)n=Q0(s[a],n);return n}function $0(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Q0(t,e){let n=tg(t,e);if(!n)return e;let i=Xd(n,t);return Ds(i,i.next),Ds(n,n.next)}function tg(t,e){let n=e,{x:i,y:s}=t,a=-1/0,r;if(Ia(t,n))return n;do{if(Ia(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>a){if(a=u,r=n.x<n.next.x?n:n.next,u===i)return r}}n=n.next}while(n!==e);if(!r)return null;let o=r,f=r.x,h=r.y,c=1/0;n=r;do{if(i>=n.x&&n.x>=f&&i!==n.x&&Vd(s<h?i:a,s,f,h,s<h?a:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(wr(n,t)&&(u<c||u===c&&(n.x>r.x||n.x===r.x&&eg(r,n))))r=n,c=u}n=n.next}while(n!==o);return r}function eg(t,e){return en(t.prev,t,e.prev)<0&&en(e.next,t,t.next)<0}function ng(t,e,n,i){let s=t;do{if(s.z===0)s.z=Pl(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,ig(s)}function ig(t){let e,n=1;do{let i=t,s;t=null;let a=null;e=0;while(i){e++;let r=i,o=0;for(let h=0;h<n;h++)if(o++,r=r.nextZ,!r)break;let f=n;while(o>0||f>0&&r){if(o!==0&&(f===0||!r||i.z<=r.z))s=i,i=i.nextZ,o--;else s=r,r=r.nextZ,f--;if(a)a.nextZ=s;else t=s;s.prevZ=a,a=s}i=r}a.nextZ=null,n*=2}while(e>1);return t}function Pl(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function sg(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Vd(t,e,n,i,s,a,r,o){return(s-r)*(e-o)>=(t-r)*(a-o)&&(t-r)*(i-o)>=(n-r)*(e-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function vr(t,e,n,i,s,a,r,o){return!(t===r&&e===o)&&Vd(t,e,n,i,s,a,r,o)}function ag(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!rg(t,e)&&(wr(t,e)&&wr(e,t)&&og(t,e)&&(en(t.prev,t,e.prev)||en(t,e.prev,e))||Ia(t,e)&&en(t.prev,t,t.next)>0&&en(e.prev,e,e.next)>0)}function en(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ia(t,e){return t.x===e.x&&t.y===e.y}function qd(t,e,n,i){let s=Wo(en(t,e,n)),a=Wo(en(t,e,i)),r=Wo(en(n,i,t)),o=Wo(en(n,i,e));if(s!==a&&r!==o)return!0;if(s===0&&Go(t,n,e))return!0;if(a===0&&Go(t,i,e))return!0;if(r===0&&Go(n,t,i))return!0;if(o===0&&Go(n,e,i))return!0;return!1}function Go(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Wo(t){return t>0?1:t<0?-1:0}function rg(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&qd(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function wr(t,e){return en(t.prev,t,t.next)<0?en(t,e,t.next)>=0&&en(t,t.prev,e)>=0:en(t,e,t.prev)<0||en(t,t.next,e)<0}function og(t,e){let n=t,i=!1,s=(t.x+e.x)/2,a=(t.y+e.y)/2;do{if(n.y>a!==n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function Xd(t,e){let n=Ll(t.i,t.x,t.y),i=Ll(e.i,e.x,e.y),s=t.next,a=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function Du(t,e,n,i){let s=Ll(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Er(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Ll(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(t,e,n,i){let s=0;for(let a=e,r=n-i;a<n;a+=i)s+=(t[r]-t[a])*(t[a+1]+t[r+1]),r=a;return s}class Kd{static triangulate(t,e,n=2){return X0(t,e,n)}}class es{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return es.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Nu(t),Fu(n,t);let a=t.length;e.forEach(Nu);for(let o=0;o<e.length;o++)i.push(a),a+=e[o].length,Fu(n,e[o]);let r=Kd.triangulate(n,i);for(let o=0;o<r.length;o+=3)s.push(r.slice(o,o+3));return s}}function Nu(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Fu(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Ei extends ye{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),f=r+1,h=o+1,c=t/r,u=e/o,l=[],g=[],p=[],v=[];for(let d=0;d<h;d++){let m=d*u-a;for(let x=0;x<f;x++){let _=x*c-s;g.push(_,-m,0),p.push(0,0,1),v.push(x/r),v.push(1-d/o)}}for(let d=0;d<o;d++)for(let m=0;m<r;m++){let x=m+f*d,_=m+f*(d+1),y=m+1+f*(d+1),w=m+1+f*d;l.push(x,_,w),l.push(_,y,w)}this.setIndex(l),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ur extends ye{constructor(t=0.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let r=[],o=[],f=[],h=[],c=t,u=(e-t)/i,l=new st,g=new Kt;for(let p=0;p<=i;p++){for(let v=0;v<=n;v++){let d=s+v/n*a;l.x=c*Math.cos(d),l.y=c*Math.sin(d),o.push(l.x,l.y,l.z),f.push(0,0,1),g.x=(l.x/e+1)/2,g.y=(l.y/e+1)/2,h.push(g.x,g.y)}c+=u}for(let p=0;p<i;p++){let v=p*(n+1);for(let d=0;d<n;d++){let m=d+v,x=m,_=m+n+1,y=m+n+2,w=m+1;r.push(x,_,w),r.push(_,y,w)}}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zr extends ye{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),f=0,h=[],c=new st,u=new st,l=[],g=[],p=[],v=[];for(let d=0;d<=n;d++){let m=[],x=d/n,_=a+x*r,y=t*Math.cos(_),w=Math.sqrt(t*t-y*y),C=0;if(d===0&&a===0)C=0.5/e;else if(d===n&&o===Math.PI)C=-0.5/e;for(let b=0;b<=e;b++){let A=b/e,I=i+A*s;c.x=-w*Math.cos(I),c.y=y,c.z=w*Math.sin(I),g.push(c.x,c.y,c.z),u.copy(c).normalize(),p.push(u.x,u.y,u.z),v.push(A+C,1-x),m.push(f++)}h.push(m)}for(let d=0;d<n;d++)for(let m=0;m<e;m++){let x=h[d][m+1],_=h[d][m],y=h[d+1][m],w=h[d+1][m+1];if(d!==0||a>0)l.push(x,_,w);if(d!==n-1||o<Math.PI)l.push(_,y,w)}this.setIndex(l),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function qs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Uu(s))if(s.isRenderTargetTexture)ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Un(t){let e={};for(let n=0;n<t.length;n++){let i=qs(t[n]);for(let s in i)e[s]=i[s]}return e}function Uu(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function lg(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Oh(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return Ne.workingColorSpace}var jd={clone:qs,merge:Un},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends ts{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(i.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new st().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new be().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Bh extends Zn{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ve extends ts{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ba extends ve{constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){if(this._diffuseRoughness>0!==t>0)this.version++;this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get reflectivity(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+0.4*t)/(1-0.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){if(this._retroreflectivity>0!==t>0)this.version++;this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ha extends ts{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hh extends ts{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Aa(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Vo(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Xs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Gh extends Xs{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let f=(n-e)*0.5,h=this.valueSize;this._weightPrev=f/(e-r),this._weightNext=f/(o-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,f=o-r,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,l=this._weightNext,g=(n-e)/(i-e),p=g*g,v=p*g,d=-u*v+2*u*p-u*g,m=(1+u)*v+(-1.5-2*u)*p+(-0.5+u)*g+1,x=(-1-l)*v+(1.5+l)*p+0.5*g,_=l*v-l*p;for(let y=0;y!==r;++y)s[y]=d*a[h+y]+m*a[f+y]+x*a[o+y]+_*a[c+y];return s}}class Wh extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,f=o-r,h=(n-e)/(i-e),c=1-h;for(let u=0;u!==r;++u)s[u]=a[f+u]*c+a[o+u]*h;return s}}class Vh extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class qh extends Xs{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,f=o-r,h=this.inTangents,c=this.outTangents;if(!h||!c){let g=(n-e)/(i-e),p=1-g;for(let v=0;v!==r;++v)s[v]=a[f+v]*p+a[o+v]*g;return s}let u=r*2,l=t-1;for(let g=0;g!==r;++g){let p=a[f+g],v=a[o+g],d=l*u+g*2,m=c[d],x=c[d+1],_=t*u+g*2,y=h[_],w=h[_+1],C=dg(n,e,m,y,i);s[g]=Yd(C,p,x,w,v)}return s}}function Yd(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function ug(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function dg(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=Yd(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let f=ug(a,e,n,i,s);if(Math.abs(f)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/f))}return a}class ui{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Vo(t.settings))n.settings={inTangents:Aa(t.settings.inTangents,Array),outTangents:Aa(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qh(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Vo(this.settings))zu(this.settings.inTangents,t),zu(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Vo(this.settings))ku(this.settings.inTangents,t),ku(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)pe("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)pe("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){pe("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){pe("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(w0(i))for(let r=0,o=i.length;r!==o;++r){let f=i[r];if(isNaN(f)){pe("KeyframeTrack: Value is not a valid number.",this,r,f),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,f=t[r],h=t[r+1];if(f!==h&&(r!==1||f!==t[0]))if(!i){let c=r*n,u=c-n,l=c+n;for(let g=0;g!==n;++g){let p=e[c+g];if(p!==e[u+g]||p!==e[l+g]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let c=r*n,u=a*n;for(let l=0;l!==n;++l)e[u+l]=e[c+l]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,f=0;f!==n;++f)e[o+f]=e[r+f];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Vo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function zu(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function ku(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=2301;class Ks extends ui{constructor(t,e,n){super(t,e,n)}}Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=2300;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Xh extends ui{constructor(t,e,n,i){super(t,e,n,i)}}Xh.prototype.ValueTypeName="color";class Kh extends ui{constructor(t,e,n,i){super(t,e,n,i)}}Kh.prototype.ValueTypeName="number";class jh extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),f=t*r;for(let h=f+r;f!==h;f+=4)Jn.slerpFlat(s,0,a,f-r,a,f,o);return s}}class dc extends ui{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new jh(this.times,this.values,this.getValueSize(),t)}}dc.prototype.ValueTypeName="quaternion";dc.prototype.InterpolantFactoryMethodSmooth=void 0;class js extends ui{constructor(t,e,n){super(t,e,n)}}js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=2300;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class Yh extends ui{constructor(t,e,n,i){super(t,e,n,i)}}Yh.prototype.ValueTypeName="vector";class Jh{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(h,a,r)}s=!0},this.itemEnd=function(h){if(a++,i.onProgress!==void 0)i.onProgress(h,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(h=h.normalize("NFC"),o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return f.push(h,c),this},this.removeHandler=function(h){let c=f.indexOf(h);if(c!==-1)f.splice(c,2);return this},this.getHandler=function(h){for(let c=0,u=f.length;c<u;c+=2){let l=f[c],g=f[c+1];if(l.global)l.lastIndex=0;if(l.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Jd=new Jh;class Zh{constructor(t){if(this.manager=t!==void 0?t:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Zh.DEFAULT_MATERIAL_NAME="__DEFAULT";class kr extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class pc extends kr{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var Rl=new Te,Ou=new st,Bu=new st;class mc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,f=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+f,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+f,0,0,0.5,0.5,0,0,0,1);e.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var qo=new st,Xo=new Jn,Ii=new st;class gc extends Be{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(qo,Xo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(qo,Xo,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(qo,Xo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(qo,Xo,Ii.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var hs=new st,Hu=new Kt,Gu=new Kt;class Hn extends gc{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sl*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(sl*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,Gu),e.subVectors(Gu,Hu)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sl*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:f}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/f,i*=a.width/o,n*=a.height/f}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Zd extends mc{constructor(){super(new Hn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Mr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;if(n!==e.fov||i!==e.aspect||s!==e.far)e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class xc extends kr{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Zd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);if(e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture)e.object.map=this.map.toJSON(t).uuid;return e.object.shadow=this.shadow.toJSON(),e}}class Ga extends gc{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,a=s+f*this.view.width,r-=h*this.view.offsetY,o=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class $d extends mc{constructor(){super(new Ga(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Or extends kr{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new $d}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Wa extends ye{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class bc extends Nr{constructor(t,e,n=1){super(t,e);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}var Ra=-90,Ca=1;class Br extends Be{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Hn(Ra,Ca,t,e);i.layers=this.layers,this.add(i);let s=new Hn(Ra,Ca,t,e);s.layers=this.layers,this.add(s);let a=new Hn(Ra,Ca,t,e);a.layers=this.layers,this.add(a);let r=new Hn(Ra,Ca,t,e);r.layers=this.layers,this.add(r);let o=new Hn(Ra,Ca,t,e);o.layers=this.layers,this.add(o);let f=new Hn(Ra,Ca,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let f of e)this.remove(f);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,f,h]=this.children,c=t.getRenderTarget(),u=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;if(t.isWebGLRenderer===!0)v=t.state.buffers.depth.getReversed();else v=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,f),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,i),v&&t.autoClear===!1)t.clearDepth();t.render(e,h),t.setRenderTarget(c,u,l),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $h extends Hn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Qh="\\[\\]\\.:\\/",pg=new RegExp("["+Qh+"]","g"),tf="[^"+Qh+"]",mg="[^"+Qh.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",tf),xg=/(WCOD+)?/.source.replace("WCOD",mg),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),_g=new RegExp("^"+gg+xg+bg+vg+"$"),yg=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"];class Qd{constructor(t,e,n){let i=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ge{constructor(t,e,n){this.path=e,this.parsedPath=n||Ge.parseTrackName(e),this.node=Ge.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ge(t,e,n);else return new Ge.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(t){let e=_g.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(yg.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ge.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(e.objectIndex)||Ko.includes(i)||Ko.includes(s)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=e.objectIndex;switch(n){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===f){f=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(f!==void 0){if(t[f]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let a=t[i];if(a===void 0){let f=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+f+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(a[s]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ge.Composite=Qd;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var Wu=new Te;class vc{constructor(t,e,n=0,i=1/0){this.ray=new gs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,n=[]){return Il(t,this,n,e),n.sort(Vu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Il(t[i],this,n,e);return n.sort(Vu),n}}function Vu(t,e){return t.distance-e.distance}function Il(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let a=t.children;for(let r=0,o=a.length;r<o;r++)Il(a[r],e,n,!0)}}class tp{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}var Yi=Mg();function Mg(){let t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),s=new Uint32Array(512);for(let f=0;f<256;++f){let h=f-127;if(h<-27)i[f]=0,i[f|256]=32768,s[f]=24,s[f|256]=24;else if(h<-14)i[f]=1024>>-h-14,i[f|256]=1024>>-h-14|32768,s[f]=-h-1,s[f|256]=-h-1;else if(h<=15)i[f]=h+15<<10,i[f|256]=h+15<<10|32768,s[f]=13,s[f|256]=13;else if(h<128)i[f]=31744,i[f|256]=64512,s[f]=24,s[f|256]=24;else i[f]=31744,i[f|256]=64512,s[f]=13,s[f|256]=13}let a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let f=1;f<1024;++f){let h=f<<13,c=0;while((h&8388608)===0)h<<=1,c-=8388608;h&=-8388609,c+=947912704,a[f]=h|c}for(let f=1024;f<2048;++f)a[f]=939524096+(f-1024<<13);for(let f=1;f<31;++f)r[f]=f<<23;r[31]=1199570944,r[32]=2147483648;for(let f=33;f<63;++f)r[f]=2147483648+(f-32<<23);r[63]=3347054592;for(let f=1;f<64;++f)if(f!==32)o[f]=1024;return{floatView:e,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function Sg(t){if(Math.abs(t)>65504)ue("DataUtils.toHalfFloat(): Value out of range.");t=Pe(t,-65504,65504),Yi.floatView[0]=t;let e=Yi.uint32View[0],n=e>>23&511;return Yi.baseTable[n]+((e&8388607)>>Yi.shiftTable[n])}function wg(t){let e=t>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[e]+(t&1023)]+Yi.exponentTable[e],Yi.floatView[0]}class Va{static toHalfFloat(t){return Sg(t)}static fromHalfFloat(t){return wg(t)}}function ef(t,e,n,i){let s=Eg(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Eg(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ue("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Mp(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function Tg(t){let e=new WeakMap;function n(f,h){let{array:c,usage:u}=f,l=c.byteLength,g=t.createBuffer();t.bindBuffer(h,g),t.bufferData(h,c,u),f.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:f.version,size:l}}function i(f,h,c){let{array:u,updateRanges:l}=h;if(t.bindBuffer(c,f),l.length===0)t.bufferSubData(c,0,u);else{l.sort(s);let g=0;for(let p=1;p<l.length;p++){let v=l[g],d=l[p];if(d.start<=v.start+v.count+1)v.count=Math.max(v.count,d.start+d.count-v.start);else++g,l[g]=d}l.length=g+1;for(let p=0,v=l.length;p<v;p++){let d=l[p];t.bufferSubData(c,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(f,h){return f.start-h.start}function a(f){if(f.isInterleavedBufferAttribute)f=f.data;return e.get(f)}function r(f){if(f.isInterleavedBufferAttribute)f=f.data;let h=e.get(f);if(h)t.deleteBuffer(h.buffer),e.delete(f)}function o(f,h){if(f.isInterleavedBufferAttribute)f=f.data;if(f.isGLBufferAttribute){let u=e.get(f);if(!u||u.version<f.version)e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let c=e.get(f);if(c===void 0)e.set(f,n(f,h));else if(c.version<f.version){if(c.size!==f.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,f,h),c.version=f.version}}return{get:a,remove:r,update:o}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bx=`#ifdef USE_ANISOTROPY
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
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
#endif`,wx=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,u1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,p1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A1=`uniform sampler2D t2D;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform float backgroundBlurriness;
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`#include <common>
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
}`,D1=`#if DEPTH_PACKING == 3200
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
}`,N1=`#define DISTANCE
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
}`,F1=`#define DISTANCE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`uniform float scale;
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,V1=`#define MATCAP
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
}`,q1=`#define MATCAP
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
}`,X1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,Y1=`#define PHONG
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
}`,J1=`#define STANDARD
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
}`,Z1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,Q1=`#define TOON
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
}`,tb=`uniform float size;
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
}`,eb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,sb=`uniform float rotation;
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
}`,ab=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Lg,alphatest_pars_fragment:Ig,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Fg,batching_vertex:Ug,begin_vertex:zg,beginnormal_vertex:kg,bsdfs:Og,iridescence_fragment:Bg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:qg,color_fragment:Xg,color_pars_fragment:Kg,color_pars_vertex:jg,color_vertex:Yg,common:Jg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:$g,displacementmap_vertex:Qg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:ax,envmap_pars_fragment:rx,envmap_pars_vertex:ox,envmap_physical_pars_fragment:bx,envmap_vertex:cx,fog_vertex:lx,fog_pars_vertex:hx,fog_fragment:fx,fog_pars_fragment:ux,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:_x,lights_phong_fragment:yx,lights_phong_pars_fragment:Mx,lights_physical_fragment:Sx,lights_physical_pars_fragment:wx,lights_fragment_begin:Ex,lights_fragment_maps:Tx,lights_fragment_end:Ax,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Lx,logdepthbuf_vertex:Ix,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Fx,map_particle_pars_fragment:Ux,metalnessmap_fragment:zx,metalnessmap_pars_fragment:kx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Wx,normal_fragment_begin:Vx,normal_fragment_maps:qx,normal_pars_fragment:Xx,normal_pars_vertex:Kx,normal_vertex:jx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Qx,opaque_fragment:t1,packing:e1,premultiplied_alpha_fragment:n1,project_vertex:i1,dithering_fragment:s1,dithering_pars_fragment:a1,roughnessmap_fragment:r1,roughnessmap_pars_fragment:o1,shadowmap_pars_fragment:c1,shadowmap_pars_vertex:l1,shadowmap_vertex:h1,shadowmask_pars_fragment:f1,skinbase_vertex:u1,skinning_pars_vertex:d1,skinning_vertex:p1,skinnormal_vertex:m1,specularmap_fragment:g1,specularmap_pars_fragment:x1,tonemapping_fragment:b1,tonemapping_pars_fragment:v1,transmission_fragment:_1,transmission_pars_fragment:y1,uv_pars_fragment:M1,uv_pars_vertex:S1,uv_vertex:w1,worldpos_vertex:E1,background_vert:T1,background_frag:A1,backgroundCube_vert:R1,backgroundCube_frag:C1,cube_vert:P1,cube_frag:L1,depth_vert:I1,depth_frag:D1,distance_vert:N1,distance_frag:F1,equirect_vert:U1,equirect_frag:z1,linedashed_vert:k1,linedashed_frag:O1,meshbasic_vert:B1,meshbasic_frag:H1,meshlambert_vert:G1,meshlambert_frag:W1,meshmatcap_vert:V1,meshmatcap_frag:q1,meshnormal_vert:X1,meshnormal_frag:K1,meshphong_vert:j1,meshphong_frag:Y1,meshphysical_vert:J1,meshphysical_frag:Z1,meshtoon_vert:$1,meshtoon_frag:Q1,points_vert:tb,points_frag:eb,shadow_vert:nb,shadow_frag:ib,sprite_vert:sb,sprite_frag:ab};class Sc extends qn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ui(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Fs});s.uniforms.tEquirect.value=e;let a=new se(i,s),r=e.minFilter;if(e.minFilter===Sn)e.minFilter=rn;return new Br(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class rf{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Br(1,10,null),this._boxMesh=new se(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Us||t.mapping===us){if(this._cubemapMaterial===null)this._cubemapMaterial=np(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ep(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=np(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Mc(t,e,n){return new Sc(t,{minFilter:Sn,generateMipmaps:e,type:Fn,colorSpace:Rh,depthBuffer:n})}function Xa(t,e,n){return new Zn({name:t,uniforms:e,vertexShader:fe.cube_vert,fragmentShader:n,side:Nn,blending:Fs,depthTest:!1,depthWrite:!1})}function ep(t){return Xa(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(t){return Xa(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rb=256,ip=256,ob=512;class Sp{constructor(t){this._cubeMapGenerator=new rf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(rc(6/s),16),rb),r=Math.min(2*a,ip),o=2/r,f=2/a,h=Math.max(Math.sqrt(Math.max(s*s-f*f/3-o*o/6,0)),0.25*f);if(n!==null&&n.width!==a)n.dispose(),n=null;if(n===null)n=Mc(a,!1,!1),n.texture.minFilter=rn;let c=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=cb();let u=this._blurMaterial.uniforms;return u.envMap.value=c.texture,u.falloff.value=-0.5/(h*h),u.level.value=Math.log2(c.width/r),u.sourceSize.value=r,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Us||t.mapping===us?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(rc(i),ip),ob);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Mc(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function cb(){return Xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Kt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},ki={basic:{uniforms:Un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Un([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Un([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Un([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Un([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Un([Wt.points,Wt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Un([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Un([Wt.common,Wt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Un([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Un([Wt.sprite,Wt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Un([Wt.common,Wt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Un([Wt.lights,Wt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ki.physical={uniforms:Un([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var _c={r:0,b:0,g:0},lb=new Te,wp=new be;wp.set(-1,0,0,0,1,0,0,0,1);function hb(t,e,n,i,s,a){let r=new $t(0),o=s===!0?0:1,f,h,c=null,u=0,l=null,g=new WeakMap,p=null;function v(w){let C=w.isScene===!0?w.background:null;if(C&&C.isTexture){let b=C.mapping;if((b===Us||b===us||b===Rr||b===Cr)&&w.backgroundBlurriness>0&&C.isPMREMTexture===!1)C=d(w);else C=e.get(C)}return C}function d(w){let C=w.background,b=g.get(w);if(b===void 0)b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},g.set(w,b);let A=w.backgroundBlurriness;if(b.texture!==C||b.version!==C.pmremVersion||b.blurriness!==A){let I=C.image;if(!(I&&(C.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;if(p===null)p=new Sp(t);if(b.renderTarget=p.fromTexture(C,A,b.renderTarget),b.texture!==C){if(b.texture!==null)b.texture.removeEventListener("dispose",b.onTextureDispose);C.addEventListener("dispose",b.onTextureDispose),b.texture=C}b.version=C.pmremVersion,b.blurriness=A}return b.renderTarget.texture}function m(w){let C=!1,b=v(w);if(b===null)_(r,o);else if(b&&b.isColor)_(b,1),C=!0;let A=t.xr.getEnvironmentBlendMode();if(A==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(A==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||C)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function x(w,C){let b=v(C);if(b&&b.isCubeTexture){if(h===void 0)h=new se(new Ui(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:qs(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h);if(h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lb.makeRotationFromEuler(C.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1)h.material.uniforms.backgroundRotation.value.premultiply(wp);if(h.material.toneMapped=Ne.getTransfer(b.colorSpace)!==je,c!==b||u!==b.version||l!==t.toneMapping)h.material.needsUpdate=!0,c=b,u=b.version,l=t.toneMapping;h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)}else if(b&&b.isTexture){if(f===void 0)f=new se(new Ei(2,2),new Zn({name:"BackgroundMaterial",uniforms:qs(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Na,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f);if(f.material.uniforms.t2D.value=b,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.toneMapped=Ne.getTransfer(b.colorSpace)!==je,b.matrixAutoUpdate===!0)b.updateMatrix();if(f.material.uniforms.uvTransform.value.copy(b.matrix),c!==b||u!==b.version||l!==t.toneMapping)f.material.needsUpdate=!0,c=b,u=b.version,l=t.toneMapping;f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)}}function _(w,C){w.getRGB(_c,Oh(t)),n.buffers.color.setClear(_c.r,_c.g,_c.b,C,a)}function y(){if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0;if(f!==void 0)f.geometry.dispose(),f.material.dispose(),f=void 0;if(g=new WeakMap,p!==null)p.dispose(),p=null}return{getClearColor:function(){return r},setClearColor:function(w,C=1){r.set(w),o=C,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(r,o)},render:m,addToRenderList:x,dispose:y}}function fb(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=l(null),a=s,r=!1;function o(P,N,D,z,E){let T=!1,M=u(P,z,D,N);if(a!==M)a=M,h(a.object);if(T=g(P,z,D,E),T)p(P,z,D,E);if(E!==null)e.update(E,t.ELEMENT_ARRAY_BUFFER);if(T||r){if(r=!1,y(P,N,D,z),E!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(E).buffer)}}function f(){return t.createVertexArray()}function h(P){return t.bindVertexArray(P)}function c(P){return t.deleteVertexArray(P)}function u(P,N,D,z){let E=z.wireframe===!0,T=i[N.id];if(T===void 0)T={},i[N.id]=T;let M=P.isInstancedMesh===!0?P.id:0,S=T[M];if(S===void 0)S={},T[M]=S;let R=S[D.id];if(R===void 0)R={},S[D.id]=R;let L=R[E];if(L===void 0)L=l(f()),R[E]=L;return L}function l(P){let N=[],D=[],z=[];for(let E=0;E<n;E++)N[E]=0,D[E]=0,z[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:z,object:P,attributes:{},index:null}}function g(P,N,D,z){let E=a.attributes,T=N.attributes,M=0,S=D.getAttributes();for(let R in S)if(S[R].location>=0){let F=E[R],B=T[R];if(B===void 0){if(R==="instanceMatrix"&&P.instanceMatrix)B=P.instanceMatrix;if(R==="instanceColor"&&P.instanceColor)B=P.instanceColor}if(F===void 0)return!0;if(F.attribute!==B)return!0;if(B&&F.data!==B.data)return!0;M++}if(a.attributesNum!==M)return!0;if(a.index!==z)return!0;return!1}function p(P,N,D,z){let E={},T=N.attributes,M=0,S=D.getAttributes();for(let R in S)if(S[R].location>=0){let F=T[R];if(F===void 0){if(R==="instanceMatrix"&&P.instanceMatrix)F=P.instanceMatrix;if(R==="instanceColor"&&P.instanceColor)F=P.instanceColor}let B={};if(B.attribute=F,F&&F.data)B.data=F.data;E[R]=B,M++}a.attributes=E,a.attributesNum=M,a.index=z}function v(){let P=a.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function d(P){m(P,0)}function m(P,N){let D=a.newAttributes,z=a.enabledAttributes,E=a.attributeDivisors;if(D[P]=1,z[P]===0)t.enableVertexAttribArray(P),z[P]=1;if(E[P]!==N)t.vertexAttribDivisor(P,N),E[P]=N}function x(){let P=a.newAttributes,N=a.enabledAttributes;for(let D=0,z=N.length;D<z;D++)if(N[D]!==P[D])t.disableVertexAttribArray(D),N[D]=0}function _(P,N,D,z,E,T,M){if(M===!0)t.vertexAttribIPointer(P,N,D,E,T);else t.vertexAttribPointer(P,N,D,z,E,T)}function y(P,N,D,z){v();let E=z.attributes,T=D.getAttributes(),M=N.defaultAttributeValues;for(let S in T){let R=T[S];if(R.location>=0){let L=E[S];if(L===void 0){if(S==="instanceMatrix"&&P.instanceMatrix)L=P.instanceMatrix;if(S==="instanceColor"&&P.instanceColor)L=P.instanceColor}if(L!==void 0){let F=L.normalized,B=L.itemSize,U=e.get(L);if(U===void 0)continue;let{buffer:V,type:W,bytesPerElement:X}=U,j=W===t.INT||W===t.UNSIGNED_INT||L.gpuType===ql;if(L.isInterleavedBufferAttribute){let et=L.data,gt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,ct=L.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let tt=0;tt<R.locationSize;tt++)m(R.location+tt,et.meshPerAttribute);if(P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=et.meshPerAttribute*et.count}else for(let tt=0;tt<R.locationSize;tt++)d(R.location+tt);t.bindBuffer(t.ARRAY_BUFFER,V);for(let tt=0;tt<R.locationSize;tt++)_(R.location+tt,B/R.locationSize,W,F,gt*X,(ct+B/R.locationSize*tt)*X,j)}else{if(L.isInstancedBufferAttribute){for(let et=0;et<R.locationSize;et++)m(R.location+et,L.meshPerAttribute);if(P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=L.meshPerAttribute*L.count}else for(let et=0;et<R.locationSize;et++)d(R.location+et);t.bindBuffer(t.ARRAY_BUFFER,V);for(let et=0;et<R.locationSize;et++)_(R.location+et,B/R.locationSize,W,F,B*X,B/R.locationSize*et*X,j)}}else if(M!==void 0){let F=M[S];if(F!==void 0)switch(F.length){case 2:t.vertexAttrib2fv(R.location,F);break;case 3:t.vertexAttrib3fv(R.location,F);break;case 4:t.vertexAttrib4fv(R.location,F);break;default:t.vertexAttrib1fv(R.location,F)}}}}x()}function w(){I();for(let P in i){let N=i[P];for(let D in N){let z=N[D];for(let E in z){let T=z[E];for(let M in T)c(T[M].object),delete T[M];delete z[E]}}delete i[P]}}function C(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let D in N){let z=N[D];for(let E in z){let T=z[E];for(let M in T)c(T[M].object),delete T[M];delete z[E]}}delete i[P.id]}function b(P){for(let N in i){let D=i[N];for(let z in D){let E=D[z];if(E[P.id]===void 0)continue;let T=E[P.id];for(let M in T)c(T[M].object),delete T[M];delete E[P.id]}}}function A(P){for(let N in i){let D=i[N],z=P.isInstancedMesh===!0?P.id:0,E=D[z];if(E===void 0)continue;for(let T in E){let M=E[T];for(let S in M)c(M[S].object),delete M[S];delete E[T]}if(delete D[z],Object.keys(D).length===0)delete i[N]}}function I(){if(k(),r=!0,a===s)return;a=s,h(a.object)}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:k,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:d,disableUnusedAttributes:x}}function ub(t,e,n){let i;function s(f){i=f}function a(f,h){t.drawArrays(i,f,h),n.update(h,i,1)}function r(f,h,c){if(c===0)return;t.drawArraysInstanced(i,f,h,c),n.update(h,i,c)}function o(f,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,h,0,c);let l=0;for(let g=0;g<c;g++)l+=h[g];n.update(l,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function db(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){if(b!==an&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(b){let A=b===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(b!==Gn&&b!==Yn&&!A&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function f(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",c=f(h);if(c!==h)ue("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),d=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),C=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:w,samples:C}}function pb(t){let e=this,n=null,i=0,s=!1,a=!1,r=new Di,o=new be,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let g=u.length!==0||l||i!==0||s;return s=l,i=u.length,g},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,l){n=c(u,l,0)},this.setState=function(u,l,g){let{clippingPlanes:p,clipIntersection:v,clipShadows:d}=u,m=t.get(u);if(!s||p===null||p.length===0||a&&!d)if(a)c(null);else h();else{let x=a?0:i,_=x*4,y=m.clippingState||null;f.value=y,y=c(p,l,_,g);for(let w=0;w!==_;++w)y[w]=n[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){if(f.value!==n)f.value=n,f.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function c(u,l,g,p){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=f.value,p!==!0||d===null){let m=g+v*4,x=l.matrixWorldInverse;if(o.getNormalMatrix(x),d===null||d.length<m)d=new Float32Array(m);for(let _=0,y=g;_!==v;++_,y+=4)r.copy(u[_]).applyMatrix4(x,o),r.normal.toArray(d,y),d[y+3]=r.constant}f.value=d,f.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}var sp=256,mb=3,gb=20,Ep=256,Tp=16,xb=3,bb=new st,vb=new $t;class qa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=bb}=s,o=this._renderer;this._setSize(a);let f=this._allocateTarget(),h=this._getSourceTarget(!0);if(e>0)h.texture.mipmapsAutoUpdate=!1;let{autoClear:c,autoClearColor:u,autoClearDepth:l,autoClearStencil:g}=o,p=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,p===null)t.background=o.getClearColor(vb);let v=new Br(n,i,h);if(v.position.copy(r),v.update(o,t),o.autoClear=c,o.autoClearColor=u,o.autoClearDepth=l,o.autoClearStencil=g,t.background=p,e>0)h.texture.mipmapsAutoUpdate=!0,this._blur(f,e);return this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sp,rc(t))}_fromTexture(t,e){if(t.mapping===Us||t.mapping===us)this._setSize(t.image.length===0?sp:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mc(t,!1,!1),n=Math.log2(t)-mb;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Mc(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=_b(),this._integrationMaterial=yb();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Tp);for(let a=0;a<=n;a++){let r=qa.lodToRoughness(a,n);if(a>n-xb)s.roughness.value=r,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/(Ep*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Mb();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function _b(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function yb(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function Mb(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gb}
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
	`)}function Sb(t){let e=new WeakMap,n=new WeakMap,i=null;function s(l,g=!1){if(l===null||l===void 0)return null;if(g)return r(l);return a(l)}function a(l){if(l&&l.isTexture){let g=l.mapping;if(g===Rr||g===Cr)if(e.has(l)){let p=e.get(l).texture;return o(p,l.mapping)}else{let p=l.image;if(p&&p.height>0){let v=new Sc(p.height);return v.fromEquirectangularTexture(t,l),e.set(l,v),l.addEventListener("dispose",h),o(v.texture,l.mapping)}else return null}}return l}function r(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let g=l.mapping,p=g===Rr||g===Cr,v=g===Us||g===us;if(p||v){let d=n.get(l),m=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==m){if(i===null)i=new qa(t);return d=p?i.fromEquirectangular(l,d):i.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,n.set(l,d),d.texture}else if(d!==void 0)return d.texture;else{let x=l.image;if(p&&x&&x.height>0||v&&x&&f(x)){if(i===null)i=new qa(t);return d=p?i.fromEquirectangular(l):i.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,n.set(l,d),l.addEventListener("dispose",c),d.texture}else return null}}}return l}function o(l,g){if(g===Rr)l.mapping=Us;else if(g===Cr)l.mapping=us;return l}function f(l){let g=0,p=6;for(let v=0;v<p;v++)if(l[v]!==void 0)g++;return g===p}function h(l){let g=l.target;g.removeEventListener("dispose",h);let p=e.get(g);if(p!==void 0)e.delete(g),p.dispose()}function c(l){let g=l.target;g.removeEventListener("dispose",c);let p=n.get(g);if(p!==void 0)n.delete(g),p.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function wb(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)li("WebGLRenderer: "+i+" extension not supported.");return s}}}function Eb(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((p)=>delete s[p]);function o(p){f(p.target)}function f(p){if(p.index!==null)e.remove(p.index);for(let d in p.attributes)e.remove(p.attributes[d]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);let v=a.get(p);if(v)e.remove(v),a.delete(p);if(i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;n.memory.geometries--}function h(p,v){if(s[v.id]!==void 0)return v;return v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),n.memory.geometries++,v}function c(p){let v=p.attributes;for(let d in v)e.update(v[d],t.ARRAY_BUFFER)}function u(p){let v=p.index,d=p.attributes.position,m=0;if(d===void 0)return;let x=v!==null?v.count:d.count-1,y=new(d.count>=65535?Oa:ka)(Math.ceil(x/3)*6,1),w=y.array;if(v!==null){let b=v.array;m=v.version;for(let A=0,I=0;A<x;A+=3){let k=b[A+0],P=b[A+1],N=b[A+2];w[I++]=k,w[I++]=P,w[I++]=P,w[I++]=N,w[I++]=N,w[I++]=k}}else{m=d.version;for(let b=0,A=0;b<x;b+=3){let I=b+0,k=b+1,P=b+2;w[A++]=I,w[A++]=k,w[A++]=k,w[A++]=P,w[A++]=P,w[A++]=I}}y.version=m;let C=a.get(p);if(C)e.remove(C);a.set(p,y)}function l(p){let v=a.get(p);if(v){let d=p.index;if(d!==null){if(v.version<d.version)u(p)}}else u(p);return a.get(p)}function g(){for(let p in s){let v=s[p].deref();if(v!==void 0)f(v)}}return{get:h,update:c,getWireframeAttribute:l,dispose:g}}function Tb(t,e,n){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function f(u,l){t.drawElements(i,l,a,u*r),n.update(l,i,1)}function h(u,l,g){if(g===0)return;t.drawElementsInstanced(i,l,a,u*r,g),n.update(l,i,g)}function c(u,l,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,a,u,0,g);let v=0;for(let d=0;d<g;d++)v+=l[d];n.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=f,this.renderInstances=h,this.renderMultiDraw=c}function Ab(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:pe("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Rb(t,e,n){let i=new WeakMap,s=new Le;function a(r,o,f){let h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,l=i.get(o);if(l===void 0||l.count!==u){let I=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",I)};if(l!==void 0)l.texture.dispose();let g=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;if(g===!0)_=1;if(p===!0)_=2;if(v===!0)_=3;let y=o.attributes.position.count*_,w=1;if(y>e.maxTextureSize)w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize;let C=new Float32Array(y*w*4*u),b=new ps(C,y,w,u);b.type=Yn,b.needsUpdate=!0;let A=_*4;for(let k=0;k<u;k++){let P=d[k],N=m[k],D=x[k],z=y*w*4*k;for(let E=0;E<P.count;E++){let T=E*A;if(g===!0)s.fromBufferAttribute(P,E),C[z+T+0]=s.x,C[z+T+1]=s.y,C[z+T+2]=s.z,C[z+T+3]=0;if(p===!0)s.fromBufferAttribute(N,E),C[z+T+4]=s.x,C[z+T+5]=s.y,C[z+T+6]=s.z,C[z+T+7]=0;if(v===!0)s.fromBufferAttribute(D,E),C[z+T+8]=s.x,C[z+T+9]=s.y,C[z+T+10]=s.z,C[z+T+11]=D.itemSize===4?s.w:1}}l={count:u,texture:b,size:new Kt(y,w)},i.set(o,l),o.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)f.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let g=0;for(let v=0;v<h.length;v++)g+=h[v];let p=o.morphTargetsRelative?1:1-g;f.getUniforms().setValue(t,"morphTargetBaseInfluence",p),f.getUniforms().setValue(t,"morphTargetInfluences",h)}f.getUniforms().setValue(t,"morphTargetsTexture",l.texture,n),f.getUniforms().setValue(t,"morphTargetsTextureSize",l.size)}return{update:a}}function Cb(t,e,n,i,s){let a=new WeakMap;function r(h){let c=s.render.frame,u=h.geometry,l=e.get(h,u);if(a.get(l)!==c)e.update(l),a.set(l,c);if(h.isInstancedMesh){if(h.hasEventListener("dispose",f)===!1)h.addEventListener("dispose",f);if(a.get(h)!==c){if(n.update(h.instanceMatrix,t.ARRAY_BUFFER),h.instanceColor!==null)n.update(h.instanceColor,t.ARRAY_BUFFER);a.set(h,c)}}if(h.isSkinnedMesh){let g=h.skeleton;if(a.get(g)!==c)g.update(),a.set(g,c)}return l}function o(){a=new WeakMap}function f(h){let c=h.target;if(c.removeEventListener("dispose",f),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:o}}var Pb={[zl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Ol]:"CINEON_TONE_MAPPING",[Bl]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function Lb(t,e,n,i,s,a){let r=new qn(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,f=null,h=null,c=new ye;c.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new Bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new se(c,u),g=new Ga(-1,1,1,-1,0,1),p=null,v=null,d=!1,m,x=null,_=[],y=!1,w=performance.now();this.setSize=function(C,b){if(r.setSize(C,b),o!==null)o.setSize(C,b);if(f!==null)f.setSize(C,b);for(let A=0;A<_.length;A++){let I=_[A];if(I.setSize)I.setSize(C,b)}},this.setEffects=function(C){_=C,y=_.length>0&&_[0].isRenderPass===!0;let{width:b,height:A}=r;if(_.length>0&&o===null)o=new qn(b,A,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),f=new qn(b,A,{type:Fn,depthBuffer:!1,stencilBuffer:!1});let I=s===!0&&_.some((k)=>k.needsDepthTexture===!0);if(I!==(r.depthTexture!==null)){if(I===!0&&h===null){if(h=new Fi(b,A),a===!0)h.format=$i,h.type=zs}r.dispose(),r.depthTexture=I?h:null,r.resolveDepthBuffer=I,r.storeMultisampledDepthBuffer=I}for(let k=0;k<_.length;k++){let P=_[k];if(P.setSize)P.setSize(b,A);if(I&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(h)}},this.begin=function(C,b){if(d)return!1;if(C.toneMapping===fi&&_.length===0)return!1;if(x=b,b!==null){let{width:A,height:I}=b;if(r.width!==A||r.height!==I)this.setSize(A,I)}if(y===!1)C.setRenderTarget(r);return m=C.toneMapping,C.toneMapping=fi,!0},this.hasRenderPass=function(){return y},this.end=function(C){C.toneMapping=m,d=!0;let b=performance.now(),A=(b-w)/1000;w=b;let I=r,k=o;for(let P=0;P<_.length;P++){let N=_[P];if(N.enabled===!1)continue;if(N.render(C,k,I,A),N.needsSwap!==!1)I=k,k=k===o?f:o}if(p!==C.outputColorSpace||v!==C.toneMapping){if(p=C.outputColorSpace,v=C.toneMapping,u.defines={},Ne.getTransfer(p)===je)u.defines.SRGB_TRANSFER="";let P=Pb[v];if(P)u.defines[P]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,C.setRenderTarget(x),C.render(l,g),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(f!==null)f.dispose();if(h!==null)h.dispose();c.dispose(),u.dispose()}}var Ap=new nn,Rp=new Fi(1,1),Cp=new fc(1),Pp=new ps,Lp=new zh,Ip=new hc,ap=[],rp=[],op=new Float32Array(16),cp=new Float32Array(9),lp=new Float32Array(4);function Ka(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=ap[s];if(a===void 0)a=new Float32Array(s),ap[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function xn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function bn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function wc(t,e){let n=rp[e];if(n===void 0)n=new Int32Array(e),rp[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Ib(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Db(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(xn(n,e))return;t.uniform2fv(this.addr,e),bn(n,e)}}function Nb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(xn(n,e))return;t.uniform3fv(this.addr,e),bn(n,e)}}function Fb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(xn(n,e))return;t.uniform4fv(this.addr,e),bn(n,e)}}function Ub(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(xn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),bn(n,e)}else{if(xn(n,i))return;lp.set(i),t.uniformMatrix2fv(this.addr,!1,lp),bn(n,i)}}function zb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(xn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),bn(n,e)}else{if(xn(n,i))return;cp.set(i),t.uniformMatrix3fv(this.addr,!1,cp),bn(n,i)}}function kb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(xn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),bn(n,e)}else{if(xn(n,i))return;op.set(i),t.uniformMatrix4fv(this.addr,!1,op),bn(n,i)}}function Ob(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Bb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(xn(n,e))return;t.uniform2iv(this.addr,e),bn(n,e)}}function Hb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(xn(n,e))return;t.uniform3iv(this.addr,e),bn(n,e)}}function Gb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(xn(n,e))return;t.uniform4iv(this.addr,e),bn(n,e)}}function Wb(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Vb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(xn(n,e))return;t.uniform2uiv(this.addr,e),bn(n,e)}}function qb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(xn(n,e))return;t.uniform3uiv(this.addr,e),bn(n,e)}}function Xb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(xn(n,e))return;t.uniform4uiv(this.addr,e),bn(n,e)}}function Ec(t){if(t.version===0)t.compareFunction=Ih,t.needsUpdate=!0;return t}function Kb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=Ec(Rp);else a=Ap;n.setTexture2D(e||a,s)}function jb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Lp,s)}function Yb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=Ec(Cp);else a=Ip;n.setTextureCube(e||a,s)}function Jb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Pp,s)}function Zb(t){switch(t){case 5126:return Ib;case 35664:return Db;case 35665:return Nb;case 35666:return Fb;case 35674:return Ub;case 35675:return zb;case 35676:return kb;case 5124:case 35670:return Ob;case 35667:case 35671:return Bb;case 35668:case 35672:return Hb;case 35669:case 35673:return Gb;case 5125:return Wb;case 36294:return Vb;case 36295:return qb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return Jb}}function $b(t,e){t.uniform1fv(this.addr,e)}function Qb(t,e){let n=Ka(e,this.size,2);t.uniform2fv(this.addr,n)}function tv(t,e){let n=Ka(e,this.size,3);t.uniform3fv(this.addr,n)}function ev(t,e){let n=Ka(e,this.size,4);t.uniform4fv(this.addr,n)}function nv(t,e){let n=Ka(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function iv(t,e){let n=Ka(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function sv(t,e){let n=Ka(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function av(t,e){t.uniform1iv(this.addr,e)}function rv(t,e){t.uniform2iv(this.addr,e)}function ov(t,e){t.uniform3iv(this.addr,e)}function cv(t,e){t.uniform4iv(this.addr,e)}function lv(t,e){t.uniform1uiv(this.addr,e)}function hv(t,e){t.uniform2uiv(this.addr,e)}function fv(t,e){t.uniform3uiv(this.addr,e)}function uv(t,e){t.uniform4uiv(this.addr,e)}function dv(t,e,n){let i=this.cache,s=e.length,a=wc(n,s);if(!xn(i,a))t.uniform1iv(this.addr,a),bn(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Ec(Rp);else r=Ap;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function pv(t,e,n){let i=this.cache,s=e.length,a=wc(n,s);if(!xn(i,a))t.uniform1iv(this.addr,a),bn(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||Lp,a[r])}function mv(t,e,n){let i=this.cache,s=e.length,a=wc(n,s);if(!xn(i,a))t.uniform1iv(this.addr,a),bn(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Ec(Cp);else r=Ip;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function gv(t,e,n){let i=this.cache,s=e.length,a=wc(n,s);if(!xn(i,a))t.uniform1iv(this.addr,a),bn(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||Pp,a[r])}function xv(t){switch(t){case 5126:return $b;case 35664:return Qb;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return av;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return hv;case 36295:return fv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}class Dp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zb(e.type)}}class Np{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}}class Fp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var nf=/(\w+)(\])?(\[|\.)?/g;function hp(t,e){t.seq.push(e),t.map[e.id]=e}function bv(t,e,n){let i=t.name,s=i.length;nf.lastIndex=0;while(!0){let a=nf.exec(i),r=nf.lastIndex,o=a[1],f=a[2]==="]",h=a[3];if(f)o=o|0;if(h===void 0||h==="["&&r+2===s){hp(n,h===void 0?new Dp(o,t,e):new Np(o,t,e));break}else{let u=n.map[o];if(u===void 0)u=new Fp(o),hp(n,u);n=u}}}class Wr{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);bv(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function fp(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var vv=37297,_v=0;function yv(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var up=new be;function Mv(t){Ne._getMatrix(up,Ne.workingColorSpace,t);let e=`mat3( ${up.elements.map((n)=>n.toFixed(4))} )`;switch(Ne.getTransfer(t)){case Ch:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function dp(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+yv(t.getShaderSource(e),o)}else return a}function Sv(t,e){let n=Mv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[zl]:"Linear",[kl]:"Reinhard",[Ol]:"Cineon",[Bl]:"ACESFilmic",[Gl]:"AgX",[Wl]:"Neutral",[Hl]:"Custom"};function Ev(t,e){let n=wv[e];if(n===void 0)return ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var yc=new st;function Tv(){Ne.getLuminanceCoefficients(yc);let t=yc.x.toFixed(4),e=yc.y.toFixed(4),n=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Av(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Rv(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Cv(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function Gr(t){return t!==""}function pp(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mp(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(t){return t.replace(Pv,Lv)}function Lv(t,e){let n=fe[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return af(n)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(t){return t.replace(Iv,Dv)}function Dv(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function xp(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Nv={[Ns]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function Fv(t){return Nv[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uv={[us]:"ENVMAP_MODE_REFRACTION"};function zv(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Uv[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kv={[vd]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function Ov(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return kv[t.combine]||"ENVMAP_BLENDING_NONE"}function Bv(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,f=Fv(n),h=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=zv(n),u=Ov(n),l=Av(n),g=Rv(a),p=s.createProgram(),v,d,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Gr).join(`
`),v.length>0)v+=`
`;if(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Gr).join(`
`),d.length>0)d+=`
`}else v=[xp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+f:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),d=[xp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+f:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==fi?"#define TONE_MAPPING":"",n.toneMapping!==fi?fe.tonemapping_pars_fragment:"",n.toneMapping!==fi?Ev("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Sv("linearToOutputTexel",n.outputColorSpace),Tv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Gr).join(`
`);if(r=af(r),r=pp(r,n),r=mp(r,n),o=af(o),o=pp(o,n),o=mp(o,n),r=gp(r),o=gp(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,v=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",n.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d;let x=m+v+r,_=m+d+o,y=fp(s,s.VERTEX_SHADER,x),w=fp(s,s.FRAGMENT_SHADER,_);if(s.attachShader(p,y),s.attachShader(p,w),n.index0AttributeName!==void 0)s.bindAttribLocation(p,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(p,0,"position");s.linkProgram(p);function C(k){if(t.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(w)||"",z=P.trim(),E=N.trim(),T=D.trim(),M=!0,S=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(M=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,p,y,w);else{let R=dp(s,y,"vertex"),L=dp(s,w,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+z+`
`+R+`
`+L)}else if(z!=="")ue("WebGLProgram: Program Info Log:",z);else if(E===""||T==="")S=!1;if(S)k.diagnostics={runnable:M,programLog:z,vertexShader:{log:E,prefix:v},fragmentShader:{log:T,prefix:d}}}s.deleteShader(y),s.deleteShader(w),b=new Wr(s,p),A=Cv(s,p)}let b;this.getUniforms=function(){if(b===void 0)C(this);return b};let A;this.getAttributes=function(){if(A===void 0)C(this);return A};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(I===!1)I=s.getProgramParameter(p,vv);return I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var Hv=0;class Up{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new zp(t),e.set(t,n);return n}}class zp{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}}function Gv(t){return t===Os||t===sc||t===ac}function Wv(t,e,n,i,s,a){let r=new Ir,o=new Up,f=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){if(f.add(b),b===0)return"uv";return`uv${b}`}function p(b,A,I,k,P,N){let D=k.fog,z=P.geometry,E=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,T=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,M=e.get(b.envMap||E,T),S=l[b.type],R=i.precision;if(b.precision!==null){if(R=i.getMaxPrecision(b.precision),R!==b.precision)ue("WebGLProgram.getParameters:",b.precision,"not supported, using",R,"instead.")}let L=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,F=L!==void 0?L.length:0,B=0;if(z.morphAttributes.position!==void 0)B=1;if(z.morphAttributes.normal!==void 0)B=2;if(z.morphAttributes.color!==void 0)B=3;let U,V,W,X;if(S){let Gt=ki[S];U=Gt.vertexShader,V=Gt.fragmentShader}else{U=b.vertexShader,V=b.fragmentShader;let Gt=o.getVertexShaderStage(b),Ee=o.getFragmentShaderStage(b);o.update(b,Gt,Ee),W=Gt.id,X=Ee.id}let j=t.getRenderTarget(),et=t.state.buffers.depth.getReversed(),gt=P.isInstancedMesh===!0,ct=P.isBatchedMesh===!0,tt=!!b.map,K=!!b.matcap,rt=!!M,nt=rt&&M.isPMREMTexture===!0,dt=!!b.aoMap,wt=!!b.lightMap,Tt=!!b.bumpMap&&b.wireframe===!1,It=!!b.normalMap,Nt=!!b.displacementMap,oe=!!b.emissiveMap,_e=!!b.metalnessMap,Ue=!!b.roughnessMap,q=b.anisotropy>0,Ft=b.clearcoat>0,Q=b.diffuseRoughness>0,at=b.dispersion>0,ot=b.retroreflectivity>0,bt=b.iridescence>0,lt=b.sheen>0,Rt=b.transmission>0,Ct=q&&!!b.anisotropyMap,G=Ft&&!!b.clearcoatMap,O=Ft&&!!b.clearcoatNormalMap,Z=Ft&&!!b.clearcoatRoughnessMap,ht=Q&&!!b.diffuseRoughnessMap,ft=bt&&!!b.iridescenceMap,_t=bt&&!!b.iridescenceThicknessMap,St=lt&&!!b.sheenColorMap,ut=lt&&!!b.sheenRoughnessMap,xt=!!b.specularMap,Lt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,J=Rt&&!!b.transmissionMap,yt=Rt&&!!b.thicknessMap,At=!!b.gradientMap,Dt=!!b.alphaMap,Bt=b.alphaTest>0,Vt=!!b.alphaHash,Xt=!!b.extensions,Ut=fi;if(b.toneMapped){if(j===null||j.isXRRenderTarget===!0)Ut=t.toneMapping}let we=nt?M.isCompressedCubeTexture?M.image[0].mipmaps:M.mipmaps:null,ne={shaderID:S,shaderType:b.type,shaderName:b.name,vertexShader:U,fragmentShader:V,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:R,batching:ct,batchingColor:ct&&P._colorsTexture!==null,instancing:gt,instancingColor:gt&&P.instanceColor!==null,instancingMorph:gt&&P.morphTexture!==null,outputColorSpace:j===null?t.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:tt,matcap:K,envMap:rt,envMapMode:rt&&M.mapping,envMapPMREM:nt,envMapMaxLod:nt?we.length-1:null,envMapSize:nt?we[0].width:null,aoMap:dt,lightMap:wt,bumpMap:Tt,normalMap:It,displacementMap:Nt,emissiveMap:oe,normalMapObjectSpace:It&&b.normalMapType===Pd,normalMapTangentSpace:It&&b.normalMapType===Ah,packedNormalMap:It&&b.normalMapType===Ah&&Gv(b.normalMap.format),metalnessMap:_e,roughnessMap:Ue,anisotropy:q,anisotropyMap:Ct,clearcoat:Ft,clearcoatMap:G,clearcoatNormalMap:O,clearcoatRoughnessMap:Z,diffuseRoughness:Q,diffuseRoughnessMap:ht,dispersion:at,retroreflection:ot,iridescence:bt,iridescenceMap:ft,iridescenceThicknessMap:_t,sheen:lt,sheenColorMap:St,sheenRoughnessMap:ut,specularMap:xt,specularColorMap:Lt,specularIntensityMap:Zt,transmission:Rt,transmissionMap:J,thicknessMap:yt,gradientMap:At,opaque:b.transparent===!1&&b.blending===Tr&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Bt,alphaHash:Vt,combine:b.combine,mapUv:tt&&g(b.map.channel),aoMapUv:dt&&g(b.aoMap.channel),lightMapUv:wt&&g(b.lightMap.channel),bumpMapUv:Tt&&g(b.bumpMap.channel),normalMapUv:It&&g(b.normalMap.channel),displacementMapUv:Nt&&g(b.displacementMap.channel),emissiveMapUv:oe&&g(b.emissiveMap.channel),metalnessMapUv:_e&&g(b.metalnessMap.channel),roughnessMapUv:Ue&&g(b.roughnessMap.channel),anisotropyMapUv:Ct&&g(b.anisotropyMap.channel),clearcoatMapUv:G&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:O&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&g(b.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ut&&g(b.sheenRoughnessMap.channel),specularMapUv:xt&&g(b.specularMap.channel),specularColorMapUv:Lt&&g(b.specularColorMap.channel),specularIntensityMapUv:Zt&&g(b.specularIntensityMap.channel),transmissionMapUv:J&&g(b.transmissionMap.channel),thicknessMapUv:yt&&g(b.thicknessMap.channel),alphaMapUv:Dt&&g(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(It||q),vertexNormals:!!z.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(tt||Dt),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||z.attributes.normal===void 0&&It===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:B,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter((Gt)=>Gt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ut,decodeVideoTexture:tt&&b.map.isVideoTexture===!0&&Ne.getTransfer(b.map.colorSpace)===je,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(b.emissiveMap.colorSpace)===je,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Fe,flipSided:b.side===Nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&b.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ne.vertexUv1s=f.has(1),ne.vertexUv2s=f.has(2),ne.vertexUv3s=f.has(3),f.clear(),ne}function v(b){let A=[];if(b.shaderID)A.push(b.shaderID);else A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let I in b.defines)A.push(I),A.push(b.defines[I]);if(b.isRawShaderMaterial===!1)d(A,b),m(A,b);return A.push(b.customProgramCacheKey),A.join()}function d(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapPMREM),b.push(A.envMapMaxLod),b.push(A.envMapSize),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.diffuseRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.numSunLights),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numSunLightShadows),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbeGrids),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function m(b,A){if(r.disableAll(),A.instancing)r.enable(0);if(A.instancingColor)r.enable(1);if(A.instancingMorph)r.enable(2);if(A.matcap)r.enable(3);if(A.envMap)r.enable(4);if(A.normalMapObjectSpace)r.enable(5);if(A.normalMapTangentSpace)r.enable(6);if(A.clearcoat)r.enable(7);if(A.iridescence)r.enable(8);if(A.alphaTest)r.enable(9);if(A.vertexColors)r.enable(10);if(A.vertexAlphas)r.enable(11);if(A.vertexUv1s)r.enable(12);if(A.vertexUv2s)r.enable(13);if(A.vertexUv3s)r.enable(14);if(A.vertexTangents)r.enable(15);if(A.anisotropy)r.enable(16);if(A.alphaHash)r.enable(17);if(A.batching)r.enable(18);if(A.dispersion)r.enable(19);if(A.retroreflection)r.enable(24);if(A.diffuseRoughness)r.enable(25);if(A.batchingColor)r.enable(20);if(A.gradientMap)r.enable(21);if(A.packedNormalMap)r.enable(22);if(A.vertexNormals)r.enable(23);if(b.push(r.mask),r.disableAll(),A.fog)r.enable(0);if(A.useFog)r.enable(1);if(A.flatShading)r.enable(2);if(A.logarithmicDepthBuffer)r.enable(3);if(A.reversedDepthBuffer)r.enable(4);if(A.skinning)r.enable(5);if(A.morphTargets)r.enable(6);if(A.morphNormals)r.enable(7);if(A.morphColors)r.enable(8);if(A.premultipliedAlpha)r.enable(9);if(A.shadowMapEnabled)r.enable(10);if(A.doubleSided)r.enable(11);if(A.flipSided)r.enable(12);if(A.useDepthPacking)r.enable(13);if(A.dithering)r.enable(14);if(A.transmission)r.enable(15);if(A.sheen)r.enable(16);if(A.opaque)r.enable(17);if(A.pointsUvs)r.enable(18);if(A.decodeVideoTexture)r.enable(19);if(A.decodeVideoTextureEmissive)r.enable(20);if(A.alphaToCoverage)r.enable(21);if(A.numLightProbeGrids>0)r.enable(22);if(A.hasPositionAttribute)r.enable(23);b.push(r.mask)}function x(b){let A=l[b.type],I;if(A){let k=ki[A];I=jd.clone(k.uniforms)}else I=b.uniforms;return I}function _(b,A){let I=c.get(A);if(I!==void 0)++I.usedTimes;else I=new Bv(t,A,b,s),h.push(I),c.set(A,I);return I}function y(b){if(--b.usedTimes===0){let A=h.indexOf(b);h[A]=h[h.length-1],h.pop(),c.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function C(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:C}}function Vv(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,f){t.get(r)[o]=f}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function qv(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function bp(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function vp(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(l){let g=0;if(l.isInstancedMesh)g+=2;if(l.isSkinnedMesh)g+=1;return g}function o(l,g,p,v,d,m){let x=t[e];if(x===void 0)x={id:l.id,object:l,geometry:g,material:p,materialVariant:r(l),groupOrder:v,renderOrder:l.renderOrder,z:d,group:m},t[e]=x;else x.id=l.id,x.object=l,x.geometry=g,x.material=p,x.materialVariant=r(l),x.groupOrder=v,x.renderOrder=l.renderOrder,x.z=d,x.group=m;return e++,x}function f(l,g,p,v,d,m,x){if(x.reversedDepth===!0)d=-d;let _=o(l,g,p,v,d,m);if(p.transmission>0)i.push(_);else if(p.transparent===!0)s.push(_);else n.push(_)}function h(l,g,p,v,d,m){let x=o(l,g,p,v,d,m);if(p.transmission>0)i.unshift(x);else if(p.transparent===!0)s.unshift(x);else n.unshift(x)}function c(l,g){if(n.length>1)n.sort(l||qv);if(i.length>1)i.sort(g||bp);if(s.length>1)s.sort(g||bp)}function u(){for(let l=e,g=t.length;l<g;l++){let p=t[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:f,unshift:h,finish:u,sort:c}}function Xv(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new vp,t.set(i,[r]);else if(s>=a.length)r=new vp,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function Kv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new st,color:new $t};break;case"SpotLight":n={position:new st,direction:new st,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new st,color:new $t,distance:0,decay:0};break;case"HemisphereLight":n={direction:new st,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":n={color:new $t,position:new st,halfWidth:new st,halfHeight:new st};break}return t[e.id]=n,n}}}function jv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Yv=0;function Jv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Zv(t){let e=new Kv,n=jv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new st,a=new Te,r=new Te;function o(h){let c=0,u=0,l=0,g=0,p=0,v=0,d=0,m=0,x=0,_=0,y=0,w=0,C=0,b=0,A=0,I=0;h.sort(Jv);for(let P=0,N=h.length;P<N;P++){let D=h[P],{color:z,intensity:E,distance:T}=D,M=null;if(D.shadow&&D.shadow.map)if(D.shadow.map.texture.format===Os)M=D.shadow.map.texture;else M=D.shadow.map.depthTexture||D.shadow.map.texture;if(D.isAmbientLight)c+=z.r*E,u+=z.g*E,l+=z.b*E;else if(D.isSunLight){let S=e.get(D);if(S.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let R=D.shadow,L=n.get(D);L.shadowIntensity=R.intensity,L.shadowBias=R.bias,L.shadowNormalBias=R.normalBias,L.shadowRadius=R.radius,L.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),i.sunShadow[p]=L,i.sunShadowMap[p]=M;let F=R.getViewportCount();for(let B=0;B<F;B++)i.sunShadowMatrix[v+B]=R.getMatrix(B),i.sunShadowCascade[v+B]=R._cascadeData[B];v+=F,p++}i.sun[g]=S,g++}else if(D.isDirectionalLight){let S=e.get(D);if(S.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let R=D.shadow,L=n.get(D);L.shadowIntensity=R.intensity,L.shadowBias=R.bias,L.shadowNormalBias=R.normalBias,L.shadowRadius=R.radius,L.shadowMapSize=R.mapSize,i.directionalShadow[d]=L,i.directionalShadowMap[d]=M,i.directionalShadowMatrix[d]=D.shadow.matrix,w++}i.directional[d]=S,d++}else if(D.isSpotLight){let S=e.get(D);S.position.setFromMatrixPosition(D.matrixWorld),S.color.copy(z).multiplyScalar(E),S.distance=T,S.coneCos=Math.cos(D.angle),S.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),S.decay=D.decay,i.spot[x]=S;let R=D.shadow;if(D.map){if(i.spotLightMap[A]=D.map,A++,R.updateMatrices(D),D.castShadow)I++}if(i.spotLightMatrix[x]=R.matrix,D.castShadow){let L=n.get(D);L.shadowIntensity=R.intensity,L.shadowBias=R.bias,L.shadowNormalBias=R.normalBias,L.shadowRadius=R.radius,L.shadowMapSize=R.mapSize,i.spotShadow[x]=L,i.spotShadowMap[x]=M,b++}x++}else if(D.isRectAreaLight){let S=e.get(D);S.color.copy(z).multiplyScalar(E),S.halfWidth.set(D.width*0.5,0,0),S.halfHeight.set(0,D.height*0.5,0),i.rectArea[_]=S,_++}else if(D.isPointLight){let S=e.get(D);if(S.color.copy(D.color).multiplyScalar(D.intensity),S.distance=D.distance,S.decay=D.decay,D.castShadow){let R=D.shadow,L=n.get(D);L.shadowIntensity=R.intensity,L.shadowBias=R.bias,L.shadowNormalBias=R.normalBias,L.shadowRadius=R.radius,L.shadowMapSize=R.mapSize,L.shadowCameraNear=R.camera.near,L.shadowCameraFar=R.camera.far,i.pointShadow[m]=L,i.pointShadowMap[m]=M,i.pointShadowMatrix[m]=D.shadow.matrix,C++}i.point[m]=S,m++}else if(D.isHemisphereLight){let S=e.get(D);S.skyColor.copy(D.color).multiplyScalar(E),S.groundColor.copy(D.groundColor).multiplyScalar(E),i.hemi[y]=S,y++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2;else i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2;i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=l;let k=i.hash;if(k.sunLength!==g||k.directionalLength!==d||k.pointLength!==m||k.spotLength!==x||k.rectAreaLength!==_||k.hemiLength!==y||k.numSunShadows!==p||k.numDirectionalShadows!==w||k.numPointShadows!==C||k.numSpotShadows!==b||k.numSpotMaps!==A)i.sun.length=g,i.directional.length=d,i.spot.length=x,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+A-I,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=I,k.sunLength=g,k.directionalLength=d,k.pointLength=m,k.spotLength=x,k.rectAreaLength=_,k.hemiLength=y,k.numSunShadows=p,k.numDirectionalShadows=w,k.numPointShadows=C,k.numSpotShadows=b,k.numSpotMaps=A,i.version=Yv++}function f(h,c){let u=0,l=0,g=0,p=0,v=0,d=0,m=c.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let y=h[x];if(y.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=i.directional[l];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),l++}else if(y.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),w.halfWidth.set(y.width*0.5,0,0),w.halfHeight.set(0,y.height*0.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){let w=i.point[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let w=i.hemi[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:o,setupView:f,state:i}}function _p(t){let e=new Zv(t),n=[],i=[],s=[];function a(u){c.camera=u,n.length=0,i.length=0,s.length=0}function r(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function f(){e.setup(n),s.sort((u,l)=>u.priority-l.priority||u.id-l.id)}function h(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:f,setupLightsView:h,pushLight:r,pushShadow:o}}function $v(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new _p(t),e.set(s,[o]);else if(a>=r.length)o=new _p(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,e_=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],n_=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],yp=new Te,Hr=new st,sf=new st;function i_(t,e,n){let i=new Si,s=new Kt,a=new Kt,r=new Le,o=new Ha,f=new Hh,h={},c=n.maxTextureSize,u={[Na]:Nn,[Nn]:Na,[Fe]:Fe},l=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Qv,fragmentShader:t_}),g=l.clone();g.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new Ae(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new se(p,l),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let m=this.type;this.render=function(C,b,A){if(d.enabled===!1)return;if(d.autoUpdate===!1&&d.needsUpdate===!1)return;if(C.length===0)return;if(this.type===ju)ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns;let I=t.getRenderTarget(),k=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),N=t.state;if(N.setBlending(Fs),N.buffers.depth.getReversed()===!0)N.buffers.color.setClear(0,0,0,0);else N.buffers.color.setClear(1,1,1,1);N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==this.type;if(D)b.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((E)=>E.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,E=C.length;z<E;z++){let T=C[z],M=T.shadow;if(M===void 0){ue("WebGLShadowMap:",T,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;s.copy(M.mapSize);let S=M.getFrameExtents();if(s.multiply(S),a.copy(M.mapSize),s.x>c||s.y>c){if(s.x>c)a.x=Math.floor(c/S.x),s.x=a.x*S.x,M.mapSize.x=a.x;if(s.y>c)a.y=Math.floor(c/S.y),s.y=a.y*S.y,M.mapSize.y=a.y}let R=t.state.buffers.depth.getReversed();if(M.camera._reversedDepth=R,M.map===null||D===!0){if(M.map!==null){if(M.map.depthTexture!==null)M.map.depthTexture.dispose(),M.map.depthTexture=null;M.map.dispose()}if(this.type===Da){if(T.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}M.map=new qn(s.x,s.y,{format:Os,type:Fn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),M.map.texture.name=T.name+".shadowMap",M.map.depthTexture=new Fi(s.x,s.y,Yn),M.map.depthTexture.name=T.name+".shadowMapDepth",M.map.depthTexture.format=ks,M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=ii,M.map.depthTexture.magFilter=ii}else{if(T.isPointLight)M.map=new Sc(s.x),M.map.depthTexture=new fc(s.x,Ni);else M.map=new qn(s.x,s.y),M.map.depthTexture=new Fi(s.x,s.y,Ni);if(M.map.depthTexture.name=T.name+".shadowMap",M.map.depthTexture.format=ks,this.type===Ns)M.map.depthTexture.compareFunction=R?Lh:Ph,M.map.depthTexture.minFilter=rn,M.map.depthTexture.magFilter=rn;else M.map.depthTexture.compareFunction=null,M.map.depthTexture.minFilter=ii,M.map.depthTexture.magFilter=ii}M.camera.updateProjectionMatrix()}if(M.map.isWebGLCubeRenderTarget!==!0&&(M.map.width!==s.x||M.map.height!==s.y))M.map.setSize(s.x,s.y);let L=M.map.isWebGLCubeRenderTarget?6:M.getViewportCount();if(T.isPointLight!==!0)M.updateMatrices(T,A);let F=(M.camera.layers.mask&4294967294)!==0?M.camera.layers:A.layers;for(let B=0;B<L;B++){let U=M.getCamera(B);if(T.isPointLight){let{camera:V,matrix:W}=M,X=T.distance||V.far;if(X!==V.far)V.far=X,V.updateProjectionMatrix();Hr.setFromMatrixPosition(T.matrixWorld),V.position.copy(Hr),sf.copy(V.position),sf.add(e_[B]),V.up.copy(n_[B]),V.lookAt(sf),V.updateMatrixWorld(),W.makeTranslation(-Hr.x,-Hr.y,-Hr.z),yp.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),M._frustum.setFromProjectionMatrix(yp,V.coordinateSystem,V.reversedDepth)}if(M.map.isWebGLCubeRenderTarget)t.setRenderTarget(M.map,B),t.clear();else{if(B===0)t.setRenderTarget(M.map),t.clear();let V=M.getViewport(B);r.set(a.x*V.x,a.y*V.y,a.x*V.z,a.y*V.w),N.viewport(r)}i=M.getFrustum(B),y(b,A,U,T,F,this.type)}if(M.isPointLightShadow!==!0&&this.type===Da)x(M,A);M.needsUpdate=!1}m=this.type,d.needsUpdate=!1,t.setRenderTarget(I,k,P)};function x(C,b){let A=e.update(v);if(l.defines.VSM_SAMPLES!==C.blurSamples)l.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,l.needsUpdate=!0,g.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new qn(s.x,s.y,{format:Os,type:Fn});else if(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)C.mapPass.setSize(C.map.width,C.map.height);l.uniforms.shadow_pass.value=C.map.depthTexture,l.uniforms.resolution.value.set(C.map.width,C.map.height),l.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(b,null,A,l,v,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(b,null,A,g,v,null)}function _(C,b,A,I){let k=null,P=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)k=P;else if(k=A.isPointLight===!0?f:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=k.uuid,D=b.uuid,z=h[N];if(z===void 0)z={},h[N]=z;let E=z[D];if(E===void 0)E=k.clone(),z[D]=E,b.addEventListener("dispose",w);k=E}if(k.visible=b.visible,k.wireframe=b.wireframe,I===Da)k.side=b.shadowSide!==null?b.shadowSide:b.side;else k.side=b.shadowSide!==null?b.shadowSide:u[b.side];if(k.alphaMap=b.alphaMap,k.alphaTest=b.alphaToCoverage===!0?0.5:b.alphaTest,k.map=b.map,k.clipShadows=b.clipShadows,k.clippingPlanes=b.clippingPlanes,k.clipIntersection=b.clipIntersection,k.displacementMap=b.displacementMap,k.displacementScale=b.displacementScale,k.displacementBias=b.displacementBias,k.wireframeLinewidth=b.wireframeLinewidth,k.linewidth=b.linewidth,A.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let N=t.properties.get(k);N.light=A}return k}function y(C,b,A,I,k,P){if(C.visible===!1)return;if(C.layers.test(k)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&P===Da)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let z=e.update(C),E=C.material;if(Array.isArray(E)){let T=z.groups;for(let M=0,S=T.length;M<S;M++){let R=T[M],L=E[R.materialIndex];if(L&&L.visible){let F=_(C,L,I,P);C.onBeforeShadow(t,C,b,A,z,F,R),t.renderBufferDirect(A,null,z,F,C,R),C.onAfterShadow(t,C,b,A,z,F,R)}}}else if(E.visible){let T=_(C,E,I,P);C.onBeforeShadow(t,C,b,A,z,T,null),t.renderBufferDirect(A,null,z,T,C,null),C.onAfterShadow(t,C,b,A,z,T,null)}}}let D=C.children;for(let z=0,E=D.length;z<E;z++)y(D[z],b,A,I,k,P)}function w(C){C.target.removeEventListener("dispose",w);for(let A in h){let I=h[A],k=C.target.uuid;if(k in I)I[k].dispose(),delete I[k]}}}function s_(t,e){function n(){let J=!1,yt=new Le,At=null,Dt=new Le(0,0,0,0);return{setMask:function(Bt){if(At!==Bt&&!J)t.colorMask(Bt,Bt,Bt,Bt),At=Bt},setLocked:function(Bt){J=Bt},setClear:function(Bt,Vt,Xt,Ut,we){if(we===!0)Bt*=Ut,Vt*=Ut,Xt*=Ut;if(yt.set(Bt,Vt,Xt,Ut),Dt.equals(yt)===!1)t.clearColor(Bt,Vt,Xt,Ut),Dt.copy(yt)},reset:function(){J=!1,At=null,Dt.set(-1,0,0,0)}}}function i(){let J=!1,yt=!1,At=null,Dt=null,Bt=null;return{setReversed:function(Vt){if(yt!==Vt){let Xt=e.get("EXT_clip_control");if(Vt)Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT);else Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);yt=Vt;let Ut=Bt;Bt=null,this.setClear(Ut)}},getReversed:function(){return yt},setTest:function(Vt){if(Vt)et(t.DEPTH_TEST);else gt(t.DEPTH_TEST)},setMask:function(Vt){if(At!==Vt&&!J)t.depthMask(Vt),At=Vt},setFunc:function(Vt){if(yt)Vt=Od[Vt];if(Dt!==Vt){switch(Vt){case ud:t.depthFunc(t.NEVER);break;case dd:t.depthFunc(t.ALWAYS);break;case pd:t.depthFunc(t.LESS);break;case Ul:t.depthFunc(t.LEQUAL);break;case md:t.depthFunc(t.EQUAL);break;case gd:t.depthFunc(t.GEQUAL);break;case xd:t.depthFunc(t.GREATER);break;case bd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Dt=Vt}},setLocked:function(Vt){J=Vt},setClear:function(Vt){if(Bt!==Vt){if(Bt=Vt,yt)Vt=1-Vt;t.clearDepth(Vt)}},reset:function(){J=!1,At=null,Dt=null,Bt=null,yt=!1}}}function s(){let J=!1,yt=null,At=null,Dt=null,Bt=null,Vt=null,Xt=null,Ut=null,we=null;return{setTest:function(ne){if(!J)if(ne)et(t.STENCIL_TEST);else gt(t.STENCIL_TEST)},setMask:function(ne){if(yt!==ne&&!J)t.stencilMask(ne),yt=ne},setFunc:function(ne,Gt,Ee){if(At!==ne||Dt!==Gt||Bt!==Ee)t.stencilFunc(ne,Gt,Ee),At=ne,Dt=Gt,Bt=Ee},setOp:function(ne,Gt,Ee){if(Vt!==ne||Xt!==Gt||Ut!==Ee)t.stencilOp(ne,Gt,Ee),Vt=ne,Xt=Gt,Ut=Ee},setLocked:function(ne){J=ne},setClear:function(ne){if(we!==ne)t.clearStencil(ne),we=ne},reset:function(){J=!1,yt=null,At=null,Dt=null,Bt=null,Vt=null,Xt=null,Ut=null,we=null}}}let a=new n,r=new i,o=new s,f={},h=new WeakMap,c={},u={},l={},g=new WeakMap,p=[],v=null,d=!1,m=null,x=null,_=null,y=null,w=null,C=null,b=null,A=new $t(0,0,0),I=0,k=!1,P=null,N=null,D=null,z=null,E=null,T=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,S=0,R=t.getParameter(t.VERSION);if(R.indexOf("WebGL")!==-1)S=parseFloat(/^WebGL (\d)/.exec(R)[1]),M=S>=1;else if(R.indexOf("OpenGL ES")!==-1)S=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),M=S>=2;let L=null,F={},B=t.getParameter(t.SCISSOR_BOX),U=t.getParameter(t.VIEWPORT),V=new Le().fromArray(B),W=new Le().fromArray(U);function X(J,yt,At,Dt){let Bt=new Uint8Array(4),Vt=t.createTexture();t.bindTexture(J,Vt),t.texParameteri(J,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(J,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Xt=0;Xt<At;Xt++)if(J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY)t.texImage3D(yt,0,t.RGBA,1,1,Dt,0,t.RGBA,t.UNSIGNED_BYTE,Bt);else t.texImage2D(yt+Xt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Bt);return Vt}let j={};j[t.TEXTURE_2D]=X(t.TEXTURE_2D,t.TEXTURE_2D,1),j[t.TEXTURE_CUBE_MAP]=X(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[t.TEXTURE_2D_ARRAY]=X(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),j[t.TEXTURE_3D]=X(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),et(t.DEPTH_TEST),r.setFunc(Ul),It(!1),Nt(Dl),et(t.CULL_FACE),wt(Fs);function et(J){if(c[J]!==!0)t.enable(J),c[J]=!0}function gt(J){if(c[J]!==!1)t.disable(J),c[J]=!1}function ct(J,yt){if(J===t.FRAMEBUFFER){if(l[t.DRAW_FRAMEBUFFER]===yt&&l[t.READ_FRAMEBUFFER]===yt)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,yt),l[t.DRAW_FRAMEBUFFER]=yt,l[t.READ_FRAMEBUFFER]=yt,!0}if(l[J]===yt)return!1;return t.bindFramebuffer(J,yt),l[J]=yt,!0}function tt(J){if(J===t.FRAMEBUFFER)J=t.DRAW_FRAMEBUFFER;return l[J]||null}function K(J,yt){let At=p,Dt=!1;if(J){if(At=g.get(yt),At===void 0)At=[],g.set(yt,At);let Bt=J.textures;if(At.length!==Bt.length||At[0]!==t.COLOR_ATTACHMENT0){for(let Vt=0,Xt=Bt.length;Vt<Xt;Vt++)At[Vt]=t.COLOR_ATTACHMENT0+Vt;At.length=Bt.length,Dt=!0}}else if(At[0]!==t.BACK)At[0]=t.BACK,Dt=!0;if(Dt)t.drawBuffers(At)}function rt(J){if(v!==J)return t.useProgram(J),v=J,!0;return!1}let nt={[fs]:t.FUNC_ADD,[Yu]:t.FUNC_SUBTRACT,[Ju]:t.FUNC_REVERSE_SUBTRACT};nt[Zu]=t.MIN,nt[$u]=t.MAX;let dt={[Qu]:t.ZERO,[Zo]:t.ONE,[td]:t.SRC_COLOR,[nd]:t.SRC_ALPHA,[od]:t.SRC_ALPHA_SATURATE,[ad]:t.DST_COLOR,[id]:t.DST_ALPHA,[ed]:t.ONE_MINUS_SRC_COLOR,[$o]:t.ONE_MINUS_SRC_ALPHA,[rd]:t.ONE_MINUS_DST_COLOR,[sd]:t.ONE_MINUS_DST_ALPHA,[cd]:t.CONSTANT_COLOR,[ld]:t.ONE_MINUS_CONSTANT_COLOR,[hd]:t.CONSTANT_ALPHA,[fd]:t.ONE_MINUS_CONSTANT_ALPHA};function wt(J,yt,At,Dt,Bt,Vt,Xt,Ut,we,ne){if(J===Fs){if(d===!0)gt(t.BLEND),d=!1;return}if(d===!1)et(t.BLEND),d=!0;if(J!==Jo){if(J!==m||ne!==k){if(x!==fs||w!==fs)t.blendEquation(t.FUNC_ADD),x=fs,w=fs;if(ne)switch(J){case Tr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ar:t.blendFunc(t.ONE,t.ONE);break;case Nl:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Fl:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:pe("WebGLState: Invalid blending: ",J);break}else switch(J){case Tr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ar:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Nl:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",J);break}_=null,y=null,C=null,b=null,A.set(0,0,0),I=0,m=J,k=ne}return}if(Bt=Bt||yt,Vt=Vt||At,Xt=Xt||Dt,yt!==x||Bt!==w)t.blendEquationSeparate(nt[yt],nt[Bt]),x=yt,w=Bt;if(At!==_||Dt!==y||Vt!==C||Xt!==b)t.blendFuncSeparate(dt[At],dt[Dt],dt[Vt],dt[Xt]),_=At,y=Dt,C=Vt,b=Xt;if(Ut.equals(A)===!1||we!==I)t.blendColor(Ut.r,Ut.g,Ut.b,we),A.copy(Ut),I=we;m=J,k=!1}function Tt(J,yt){J.side===Fe?gt(t.CULL_FACE):et(t.CULL_FACE);let At=J.side===Nn;if(yt)At=!At;It(At),J.blending===Tr&&J.transparent===!1?wt(Fs):wt(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),a.setMask(J.colorWrite);let Dt=J.stencilWrite;if(o.setTest(Dt),Dt)o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass);_e(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?et(t.SAMPLE_ALPHA_TO_COVERAGE):gt(t.SAMPLE_ALPHA_TO_COVERAGE)}function It(J){if(P!==J){if(J)t.frontFace(t.CW);else t.frontFace(t.CCW);P=J}}function Nt(J){if(J!==Xu){if(et(t.CULL_FACE),J!==N)if(J===Dl)t.cullFace(t.BACK);else if(J===Ku)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else gt(t.CULL_FACE);N=J}function oe(J){if(J!==D){if(M)t.lineWidth(J);D=J}}function _e(J,yt,At){if(J){if(et(t.POLYGON_OFFSET_FILL),z!==yt||E!==At){if(z=yt,E=At,r.getReversed())yt=-yt,At=-At;t.polygonOffset(yt,At)}}else gt(t.POLYGON_OFFSET_FILL)}function Ue(J){if(J)et(t.SCISSOR_TEST);else gt(t.SCISSOR_TEST)}function q(J){if(J===void 0)J=t.TEXTURE0+T-1;if(L!==J)t.activeTexture(J),L=J}function Ft(J,yt,At){if(At===void 0)if(L===null)At=t.TEXTURE0+T-1;else At=L;let Dt=F[At];if(Dt===void 0)Dt={type:void 0,texture:void 0},F[At]=Dt;if(Dt.type!==J||Dt.texture!==yt){if(L!==At)t.activeTexture(At),L=At;t.bindTexture(J,yt||j[J]),Dt.type=J,Dt.texture=yt}}function Q(){let J=F[L];if(J!==void 0&&J.type!==void 0)t.bindTexture(J.type,null),J.type=void 0,J.texture=void 0}function at(){try{t.compressedTexImage2D(...arguments)}catch(J){pe("WebGLState:",J)}}function ot(){try{t.compressedTexImage3D(...arguments)}catch(J){pe("WebGLState:",J)}}function bt(){try{t.texSubImage2D(...arguments)}catch(J){pe("WebGLState:",J)}}function lt(){try{t.texSubImage3D(...arguments)}catch(J){pe("WebGLState:",J)}}function Rt(){try{t.compressedTexSubImage2D(...arguments)}catch(J){pe("WebGLState:",J)}}function Ct(){try{t.compressedTexSubImage3D(...arguments)}catch(J){pe("WebGLState:",J)}}function G(){try{t.texStorage2D(...arguments)}catch(J){pe("WebGLState:",J)}}function O(){try{t.texStorage3D(...arguments)}catch(J){pe("WebGLState:",J)}}function Z(){try{t.texImage2D(...arguments)}catch(J){pe("WebGLState:",J)}}function ht(){try{t.texImage3D(...arguments)}catch(J){pe("WebGLState:",J)}}function ft(J){if(u[J]!==void 0)return u[J];else return t.getParameter(J)}function _t(J,yt){if(u[J]!==yt)t.pixelStorei(J,yt),u[J]=yt}function St(J){if(V.equals(J)===!1)t.scissor(J.x,J.y,J.z,J.w),V.copy(J)}function ut(J){if(W.equals(J)===!1)t.viewport(J.x,J.y,J.z,J.w),W.copy(J)}function xt(J,yt){let At=h.get(yt);if(At===void 0)At=new WeakMap,h.set(yt,At);let Dt=At.get(J);if(Dt===void 0)Dt=t.getUniformBlockIndex(yt,J.name),t.uniformBlockBinding(yt,Dt,Dt),At.set(J,Dt)}function Lt(J,yt,At){let Bt=h.get(yt).get(J);if(f[Bt]!==At)t.bindBufferBase(t.UNIFORM_BUFFER,Bt,At),f[Bt]=At}function Zt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},u={},L=null,F={},l={},f={},g=new WeakMap,p=[],v=null,d=!1,m=null,x=null,_=null,y=null,w=null,C=null,b=null,A=new $t(0,0,0),I=0,k=!1,P=null,N=null,D=null,z=null,E=null,V.set(0,0,t.canvas.width,t.canvas.height),W.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:et,disable:gt,bindFramebuffer:ct,getBoundFramebuffer:tt,drawBuffers:K,useProgram:rt,setBlending:wt,setMaterial:Tt,setFlipSided:It,setCullFace:Nt,setLineWidth:oe,setPolygonOffset:_e,setScissorTest:Ue,activeTexture:q,bindTexture:Ft,unbindTexture:Q,compressedTexImage2D:at,compressedTexImage3D:ot,texImage2D:Z,texImage3D:ht,pixelStorei:_t,getParameter:ft,updateUBOMapping:xt,uniformBlockBinding:Lt,texStorage2D:G,texStorage3D:O,texSubImage2D:bt,texSubImage3D:lt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ct,scissor:St,viewport:ut,reset:Zt}}function a_(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Kt,c=new WeakMap,u=new Set,l,g=new WeakMap,p=new Set,v=new FinalizationRegistry((G)=>p.delete(G)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(G){}function m(G,O){return d?new OffscreenCanvas(G,O):_r("canvas")}function x(G,O,Z){let ht=1,ft=Ct(G);if(ft.width>Z||ft.height>Z)ht=Z/Math.max(ft.width,ft.height);if(ht<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let _t=Math.floor(ht*ft.width),St=Math.floor(ht*ft.height);if(l===void 0)l=m(_t,St);let ut=O?m(_t,St):l;return ut.width=_t,ut.height=St,ut.getContext("2d").drawImage(G,0,0,_t,St),ue("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+_t+"x"+St+")."),ut}else{if("data"in G)ue("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+").");return G}return G}function _(G){if(G.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return G.generateMipmaps}function y(G){t.generateMipmap(G)}function w(G){if(G.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(G.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function C(G,O,Z,ht,ft,_t=!1){if(G!==null){if(t[G]!==void 0)return t[G];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let St;if(ht){if(St=e.get("EXT_texture_norm16"),!St)ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let ut=O;if(O===t.RED){if(Z===t.FLOAT)ut=t.R32F;if(Z===t.HALF_FLOAT)ut=t.R16F;if(Z===t.UNSIGNED_BYTE)ut=t.R8;if(Z===t.UNSIGNED_SHORT&&St)ut=St.R16_EXT;if(Z===t.SHORT&&St)ut=St.R16_SNORM_EXT}if(O===t.RED_INTEGER){if(Z===t.UNSIGNED_BYTE)ut=t.R8UI;if(Z===t.UNSIGNED_SHORT)ut=t.R16UI;if(Z===t.UNSIGNED_INT)ut=t.R32UI;if(Z===t.BYTE)ut=t.R8I;if(Z===t.SHORT)ut=t.R16I;if(Z===t.INT)ut=t.R32I}if(O===t.RG){if(Z===t.FLOAT)ut=t.RG32F;if(Z===t.HALF_FLOAT)ut=t.RG16F;if(Z===t.UNSIGNED_BYTE)ut=t.RG8;if(Z===t.UNSIGNED_SHORT&&St)ut=St.RG16_EXT;if(Z===t.SHORT&&St)ut=St.RG16_SNORM_EXT}if(O===t.RG_INTEGER){if(Z===t.UNSIGNED_BYTE)ut=t.RG8UI;if(Z===t.UNSIGNED_SHORT)ut=t.RG16UI;if(Z===t.UNSIGNED_INT)ut=t.RG32UI;if(Z===t.BYTE)ut=t.RG8I;if(Z===t.SHORT)ut=t.RG16I;if(Z===t.INT)ut=t.RG32I}if(O===t.RGB_INTEGER){if(Z===t.UNSIGNED_BYTE)ut=t.RGB8UI;if(Z===t.UNSIGNED_SHORT)ut=t.RGB16UI;if(Z===t.UNSIGNED_INT)ut=t.RGB32UI;if(Z===t.BYTE)ut=t.RGB8I;if(Z===t.SHORT)ut=t.RGB16I;if(Z===t.INT)ut=t.RGB32I}if(O===t.RGBA_INTEGER){if(Z===t.UNSIGNED_BYTE)ut=t.RGBA8UI;if(Z===t.UNSIGNED_SHORT)ut=t.RGBA16UI;if(Z===t.UNSIGNED_INT)ut=t.RGBA32UI;if(Z===t.BYTE)ut=t.RGBA8I;if(Z===t.SHORT)ut=t.RGBA16I;if(Z===t.INT)ut=t.RGBA32I}if(O===t.RGB){if(Z===t.UNSIGNED_SHORT&&St)ut=St.RGB16_EXT;if(Z===t.SHORT&&St)ut=St.RGB16_SNORM_EXT;if(Z===t.UNSIGNED_INT_5_9_9_9_REV)ut=t.RGB9_E5;if(Z===t.UNSIGNED_INT_10F_11F_11F_REV)ut=t.R11F_G11F_B10F}if(O===t.RGBA){let xt=_t?Ch:Ne.getTransfer(ft);if(Z===t.FLOAT)ut=t.RGBA32F;if(Z===t.HALF_FLOAT)ut=t.RGBA16F;if(Z===t.UNSIGNED_BYTE)ut=xt===je?t.SRGB8_ALPHA8:t.RGBA8;if(Z===t.UNSIGNED_SHORT&&St)ut=St.RGBA16_EXT;if(Z===t.SHORT&&St)ut=St.RGBA16_SNORM_EXT;if(Z===t.UNSIGNED_SHORT_4_4_4_4)ut=t.RGBA4;if(Z===t.UNSIGNED_SHORT_5_5_5_1)ut=t.RGB5_A1}if(ut===t.R16F||ut===t.R32F||ut===t.RG16F||ut===t.RG32F||ut===t.RGBA16F||ut===t.RGBA32F)e.get("EXT_color_buffer_float");return ut}function b(G,O){let Z;if(G){if(O===null||O===Ni||O===zs)Z=t.DEPTH24_STENCIL8;else if(O===Yn)Z=t.DEPTH32F_STENCIL8;else if(O===Pr)Z=t.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(O===null||O===Ni||O===zs)Z=t.DEPTH_COMPONENT24;else if(O===Yn)Z=t.DEPTH_COMPONENT32F;else if(O===Pr)Z=t.DEPTH_COMPONENT16;return Z}function A(G,O){if(_(G)===!0||G.isFramebufferTexture&&G.minFilter!==ii&&G.minFilter!==rn)return Math.log2(Math.max(O.width,O.height))+1;else if(G.mipmaps.length>0)return G.mipmaps.length;else if(G.isCompressedTexture&&Array.isArray(G.image))return O.mipmaps.length;else return 1}function I(G){let O=new WeakRef(G);i.get(G).__ref=O,p.add(O),v.register(G,O,O)}function k(G){let O=i.get(G).__ref;if(O===void 0)return;p.delete(O),v.unregister(O)}function P(G){D(G.target)}function N(G){z(G.target)}function D(G){if(G.removeEventListener("dispose",P),k(G),T(G),G.isVideoTexture)c.delete(G);if(G.isHTMLTexture)u.delete(G)}function z(G){G.removeEventListener("dispose",N),k(G),S(G)}function E(){for(let G of p){let O=G.deref();if(O===void 0)continue;if(O.isRenderTarget===!0)z(O);else D(O)}p.clear(),u.clear()}function T(G){let O=i.get(G);if(O.__webglInit===void 0)return;let Z=G.source,ht=g.get(Z);if(ht){let ft=ht[O.__cacheKey];if(ft.usedTimes--,ft.usedTimes===0)M(G);if(Object.keys(ht).length===0)g.delete(Z)}i.remove(G)}function M(G){let O=i.get(G);t.deleteTexture(O.__webglTexture);let Z=G.source,ht=g.get(Z);delete ht[O.__cacheKey],r.memory.textures--}function S(G){let O=i.get(G);if(O.__depthDisposeCallback)O.__depthDisposeCallback();let Z=G.depthTexture;if(Z&&Z.renderTarget===G)D(Z);if(G.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(O.__webglFramebuffer[ft]))for(let _t=0;_t<O.__webglFramebuffer[ft].length;_t++)t.deleteFramebuffer(O.__webglFramebuffer[ft][_t]);else t.deleteFramebuffer(O.__webglFramebuffer[ft]);if(O.__webglDepthbuffer)t.deleteRenderbuffer(O.__webglDepthbuffer[ft])}else{if(Array.isArray(O.__webglFramebuffer))for(let ft=0;ft<O.__webglFramebuffer.length;ft++)t.deleteFramebuffer(O.__webglFramebuffer[ft]);else t.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer)t.deleteRenderbuffer(O.__webglDepthbuffer);if(O.__webglMultisampledFramebuffer)t.deleteFramebuffer(O.__webglMultisampledFramebuffer);if(O.__webglColorRenderbuffer){for(let ft=0;ft<O.__webglColorRenderbuffer.length;ft++)if(O.__webglColorRenderbuffer[ft])t.deleteRenderbuffer(O.__webglColorRenderbuffer[ft])}if(O.__webglDepthRenderbuffer)t.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let ht=G.textures;for(let ft=0,_t=ht.length;ft<_t;ft++){let St=i.get(ht[ft]);if(St.__webglTexture)t.deleteTexture(St.__webglTexture),r.memory.textures--;i.remove(ht[ft])}i.remove(G)}let R=0;function L(){R=0}function F(){return R}function B(G){R=G}function U(){let G=R;if(G>=s.maxTextures)ue("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures);return R+=1,G}function V(G){let O=[];return O.push(G.wrapS),O.push(G.wrapT),O.push(G.wrapR||0),O.push(G.magFilter),O.push(G.minFilter),O.push(G.anisotropy),O.push(G.internalFormat),O.push(G.format),O.push(G.type),O.push(G.generateMipmaps),O.push(G.mipmapsAutoUpdate),O.push(G.premultiplyAlpha),O.push(G.flipY),O.push(G.unpackAlignment),O.push(G.colorSpace),O.join()}function W(G,O){let Z=i.get(G);if(G.isVideoTexture)lt(G);if(G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&Z.__version!==G.version){let ht=G.image;if(ht===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(Z,G,O);return}}else if(G.isExternalTexture)Z.__webglTexture=G.sourceTexture?G.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+O)}function X(G,O){let Z=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Z.__version!==G.version){wt(Z,G,O);return}else if(G.isExternalTexture)Z.__webglTexture=G.sourceTexture?G.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+O)}function j(G,O){let Z=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&Z.__version!==G.version){wt(Z,G,O);return}n.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+O)}function et(G,O){let Z=i.get(G);if(G.version>0&&Z.__version!==G.version){Tt(Z,G,O);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+O)}let gt={[ds]:t.REPEAT,[Fa]:t.CLAMP_TO_EDGE,[Md]:t.MIRRORED_REPEAT},ct={[ii]:t.NEAREST,[Qo]:t.NEAREST_MIPMAP_NEAREST,[Vl]:t.NEAREST_MIPMAP_LINEAR,[rn]:t.LINEAR,[Sd]:t.LINEAR_MIPMAP_NEAREST,[Sn]:t.LINEAR_MIPMAP_LINEAR},tt={[Ld]:t.NEVER,[Ih]:t.ALWAYS,[Id]:t.LESS,[Ph]:t.LEQUAL,[Dd]:t.EQUAL,[Lh]:t.GEQUAL,[Nd]:t.GREATER,[Fd]:t.NOTEQUAL};function K(G,O){let{magFilter:Z,minFilter:ht}=O;if(O.type===Yn&&O.format!==ks&&O.format!==$i&&e.has("OES_texture_float_linear")===!1){if(Z!==ii||ht!==ii&&ht!==Qo)li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");Z=ii,ht=ht!==ii&&ht!==rn&&O.mipmaps.length>0?Qo:ii}if(t.texParameteri(G,t.TEXTURE_WRAP_S,gt[O.wrapS]),t.texParameteri(G,t.TEXTURE_WRAP_T,gt[O.wrapT]),G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY)t.texParameteri(G,t.TEXTURE_WRAP_R,gt[O.wrapR]);if(t.texParameteri(G,t.TEXTURE_MAG_FILTER,ct[Z]),t.texParameteri(G,t.TEXTURE_MIN_FILTER,ct[ht]),O.compareFunction)t.texParameteri(G,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(G,t.TEXTURE_COMPARE_FUNC,tt[O.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===ii)return;if(O.minFilter!==Vl&&O.minFilter!==Sn)return;if(O.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||i.get(O).__currentAnisotropy){let ft=e.get("EXT_texture_filter_anisotropic");t.texParameterf(G,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,s.getMaxAnisotropy())),i.get(O).__currentAnisotropy=O.anisotropy}}}function rt(G,O){let Z=!1;if(G.__webglInit===void 0)G.__webglInit=!0,O.addEventListener("dispose",P),I(O);let ht=O.source,ft=g.get(ht);if(ft===void 0)ft={},g.set(ht,ft);let _t=V(O);if(_t!==G.__cacheKey){if(ft[_t]===void 0)ft[_t]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,Z=!0;ft[_t].usedTimes++;let St=ft[G.__cacheKey];if(St!==void 0){if(ft[G.__cacheKey].usedTimes--,St.usedTimes===0)M(O)}G.__cacheKey=_t,G.__webglTexture=ft[_t].texture}return Z}function nt(G,O,Z){return Math.floor(Math.floor(G/Z)/O)}function dt(G,O,Z,ht){let _t=G.updateRanges;if(_t.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,O.width,O.height,Z,ht,O.data);else{_t.sort((Zt,J)=>Zt.start-J.start);let St=0;for(let Zt=1;Zt<_t.length;Zt++){let J=_t[St],yt=_t[Zt],At=J.start+J.count,Dt=nt(yt.start,O.width,4),Bt=nt(J.start,O.width,4);if(yt.start<=At+1&&Dt===Bt&&nt(yt.start+yt.count-1,O.width,4)===Dt)J.count=Math.max(J.count,yt.start+yt.count-J.start);else++St,_t[St]=yt}_t.length=St+1;let ut=n.getParameter(t.UNPACK_ROW_LENGTH),xt=n.getParameter(t.UNPACK_SKIP_PIXELS),Lt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,O.width);for(let Zt=0,J=_t.length;Zt<J;Zt++){let yt=_t[Zt],At=Math.floor(yt.start/4),Dt=Math.ceil(yt.count/4),Bt=At%O.width,Vt=Math.floor(At/O.width),Xt=Dt,Ut=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Bt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Vt),n.texSubImage2D(t.TEXTURE_2D,0,Bt,Vt,Xt,1,Z,ht,O.data)}G.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ut),n.pixelStorei(t.UNPACK_SKIP_PIXELS,xt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Lt)}}function wt(G,O,Z){let ht=t.TEXTURE_2D;if(O.isDataArrayTexture||O.isCompressedArrayTexture)ht=t.TEXTURE_2D_ARRAY;if(O.isData3DTexture)ht=t.TEXTURE_3D;let ft=rt(G,O),_t=O.source;n.bindTexture(ht,G.__webglTexture,t.TEXTURE0+Z);let St=i.get(_t);if(_t.version!==St.__version||ft===!0){if(n.activeTexture(t.TEXTURE0+Z),(typeof ImageBitmap<"u"&&O.image instanceof ImageBitmap)===!1){let Ut=Ne.getPrimaries(Ne.workingColorSpace),we=O.colorSpace===Wn?null:Ne.getPrimaries(O.colorSpace),ne=O.colorSpace===Wn||Ut===we?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,O.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}n.pixelStorei(t.UNPACK_ALIGNMENT,O.unpackAlignment);let xt=x(O.image,!1,s.maxTextureSize);xt=Rt(O,xt);let Lt=a.convert(O.format,O.colorSpace),Zt=a.convert(O.type),J=C(O.internalFormat,Lt,Zt,O.normalized,O.colorSpace,O.isVideoTexture);K(ht,O);let yt,At=O.mipmaps,Dt=O.isVideoTexture!==!0,Bt=St.__version===void 0||ft===!0,Vt=_t.dataReady,Xt=A(O,xt);if(O.isDepthTexture){if(J=b(O.format===$i,O.type),Bt)if(Dt)n.texStorage2D(t.TEXTURE_2D,1,J,xt.width,xt.height);else n.texImage2D(t.TEXTURE_2D,0,J,xt.width,xt.height,0,Lt,Zt,null)}else if(O.isDataTexture)if(At.length>0){if(Dt&&Bt)n.texStorage2D(t.TEXTURE_2D,Xt,J,At[0].width,At[0].height);for(let Ut=0,we=At.length;Ut<we;Ut++)if(yt=At[Ut],Dt){if(Vt)n.texSubImage2D(t.TEXTURE_2D,Ut,0,0,yt.width,yt.height,Lt,Zt,yt.data)}else n.texImage2D(t.TEXTURE_2D,Ut,J,yt.width,yt.height,0,Lt,Zt,yt.data);O.generateMipmaps=!1}else if(Dt){if(Bt)n.texStorage2D(t.TEXTURE_2D,Xt,J,xt.width,xt.height);if(Vt)dt(O,xt,Lt,Zt)}else n.texImage2D(t.TEXTURE_2D,0,J,xt.width,xt.height,0,Lt,Zt,xt.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){if(Dt&&Bt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Xt,J,At[0].width,At[0].height,xt.depth);for(let Ut=0,we=At.length;Ut<we;Ut++)if(yt=At[Ut],O.format!==an)if(Lt!==null)if(Dt){if(Vt)if(O.layerUpdates.size>0){let ne=ef(yt.width,yt.height,O.format,O.type);for(let Gt of O.layerUpdates){let Ee=yt.data.subarray(Gt*ne/yt.data.BYTES_PER_ELEMENT,(Gt+1)*ne/yt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Ut,0,0,Gt,yt.width,yt.height,1,Lt,Ee)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Ut,0,0,0,yt.width,yt.height,xt.depth,Lt,yt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Ut,J,yt.width,yt.height,xt.depth,0,yt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Dt){if(Vt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,Ut,0,0,0,yt.width,yt.height,xt.depth,Lt,Zt,yt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,Ut,J,yt.width,yt.height,xt.depth,0,Lt,Zt,yt.data);if(O.layerUpdates.size>0)O.clearLayerUpdates()}else{if(Dt&&Bt)n.texStorage2D(t.TEXTURE_2D,Xt,J,At[0].width,At[0].height);for(let Ut=0,we=At.length;Ut<we;Ut++)if(yt=At[Ut],O.format!==an)if(Lt!==null)if(Dt){if(Vt)n.compressedTexSubImage2D(t.TEXTURE_2D,Ut,0,0,yt.width,yt.height,Lt,yt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,Ut,J,yt.width,yt.height,0,yt.data);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Dt){if(Vt)n.texSubImage2D(t.TEXTURE_2D,Ut,0,0,yt.width,yt.height,Lt,Zt,yt.data)}else n.texImage2D(t.TEXTURE_2D,Ut,J,yt.width,yt.height,0,Lt,Zt,yt.data)}else if(O.isDataArrayTexture)if(Dt){if(Bt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Xt,J,xt.width,xt.height,xt.depth);if(Vt)if(O.layerUpdates.size>0){let Ut=ef(xt.width,xt.height,O.format,O.type);for(let we of O.layerUpdates){let ne=xt.data.subarray(we*Ut/xt.data.BYTES_PER_ELEMENT,(we+1)*Ut/xt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,we,xt.width,xt.height,1,Lt,Zt,ne)}O.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Lt,Zt,xt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,J,xt.width,xt.height,xt.depth,0,Lt,Zt,xt.data);else if(O.isData3DTexture)if(Dt){if(Bt)n.texStorage3D(t.TEXTURE_3D,Xt,J,xt.width,xt.height,xt.depth);if(Vt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Lt,Zt,xt.data)}else n.texImage3D(t.TEXTURE_3D,0,J,xt.width,xt.height,xt.depth,0,Lt,Zt,xt.data);else if(O.isFramebufferTexture){if(Bt)if(Dt)n.texStorage2D(t.TEXTURE_2D,Xt,J,xt.width,xt.height);else{let Ut=xt.width,we=xt.height;for(let ne=0;ne<Xt;ne++)n.texImage2D(t.TEXTURE_2D,ne,J,Ut,we,0,Lt,Zt,null),Ut>>=1,we>>=1}}else if(O.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let Ut=t.canvas;if(Ut.getAttribute("content")!=="drawable")Ut.setAttribute("content","drawable");if(!xt.hasAttribute("drawable"))xt.setAttribute("drawable","");if(xt.parentNode!==Ut){Ut.appendChild(xt),u.add(O),Ut.onpaint=(Ee)=>{let fn=Ee.changedElements;for(let oi of u)if(fn.includes(oi.image))oi.needsUpdate=!0},Ut.requestPaint();return}let we;try{we=Ut.getElementImageDefaultSize(xt)}catch(Ee){if(Ee.name!=="InvalidStateError")throw Ee;Ut.requestPaint();return}let ne=Math.ceil(we.width),Gt=Math.ceil(we.height);if(ne===0||Gt===0)return;if(Bt||G.__width!==ne||G.__height!==Gt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,ne,Gt,0,t.RGBA,t.UNSIGNED_BYTE,null),G.__width=ne,G.__height=Gt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,xt,{width:ne,height:Gt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(At.length>0){if(Dt&&Bt){let Ut=Ct(At[0]);n.texStorage2D(t.TEXTURE_2D,Xt,J,Ut.width,Ut.height)}for(let Ut=0,we=At.length;Ut<we;Ut++)if(yt=At[Ut],Dt){if(Vt)n.texSubImage2D(t.TEXTURE_2D,Ut,0,0,Lt,Zt,yt)}else n.texImage2D(t.TEXTURE_2D,Ut,J,Lt,Zt,yt);O.generateMipmaps=!1}else if(Dt){if(Bt){let Ut=Ct(xt);n.texStorage2D(t.TEXTURE_2D,Xt,J,Ut.width,Ut.height)}if(Vt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,Lt,Zt,xt)}else n.texImage2D(t.TEXTURE_2D,0,J,Lt,Zt,xt);if(_(O)&&O.mipmapsAutoUpdate===!0)y(ht);if(St.__version=_t.version,O.onUpdate)O.onUpdate(O)}G.__version=O.version}function Tt(G,O,Z){if(O.image.length!==6)return;let ht=rt(G,O),ft=O.source;n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+Z);let _t=i.get(ft);if(ft.version!==_t.__version||ht===!0){n.activeTexture(t.TEXTURE0+Z);let St=Ne.getPrimaries(Ne.workingColorSpace),ut=O.colorSpace===Wn?null:Ne.getPrimaries(O.colorSpace),xt=O.colorSpace===Wn||St===ut?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,O.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,O.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Lt=O.isCompressedTexture||O.image[0].isCompressedTexture,Zt=O.image[0]&&O.image[0].isDataTexture,J=[];for(let Gt=0;Gt<6;Gt++){if(!Lt&&!Zt)J[Gt]=x(O.image[Gt],!0,s.maxCubemapSize);else J[Gt]=Zt?O.image[Gt].image:O.image[Gt];J[Gt]=Rt(O,J[Gt])}let yt=J[0],At=a.convert(O.format,O.colorSpace),Dt=a.convert(O.type),Bt=C(O.internalFormat,At,Dt,O.normalized,O.colorSpace),Vt=O.isVideoTexture!==!0,Xt=_t.__version===void 0||ht===!0,Ut=ft.dataReady,we=A(O,yt);K(t.TEXTURE_CUBE_MAP,O);let ne;if(O.isDepthTexture){if(Bt=b(O.format===$i,O.type),Xt)if(Vt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Bt,yt.width,yt.height);else for(let Gt=0;Gt<6;Gt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Bt,yt.width,yt.height,0,At,Dt,null)}else if(Lt){if(Vt&&Xt)n.texStorage2D(t.TEXTURE_CUBE_MAP,we,Bt,yt.width,yt.height);for(let Gt=0;Gt<6;Gt++){ne=J[Gt].mipmaps;for(let Ee=0;Ee<ne.length;Ee++){let fn=ne[Ee];if(O.format!==an)if(At!==null)if(Vt){if(Ut)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ee,0,0,fn.width,fn.height,At,fn.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ee,Bt,fn.width,fn.height,0,fn.data);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Vt){if(Ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ee,0,0,fn.width,fn.height,At,Dt,fn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ee,Bt,fn.width,fn.height,0,At,Dt,fn.data)}}}else{if(ne=O.mipmaps,Vt&&Xt){if(ne.length>0)we++;let Gt=Ct(J[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,we,Bt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(Zt){if(Vt){if(Ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,J[Gt].width,J[Gt].height,At,Dt,J[Gt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Bt,J[Gt].width,J[Gt].height,0,At,Dt,J[Gt].data);for(let Ee=0;Ee<ne.length;Ee++){let oi=ne[Ee].image[Gt].image;if(Vt){if(Ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ee+1,0,0,oi.width,oi.height,At,Dt,oi.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ee+1,Bt,oi.width,oi.height,0,At,Dt,oi.data)}}else{if(Vt){if(Ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,At,Dt,J[Gt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Bt,At,Dt,J[Gt]);for(let Ee=0;Ee<ne.length;Ee++){let fn=ne[Ee];if(Vt){if(Ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ee+1,0,0,At,Dt,fn.image[Gt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ee+1,Bt,At,Dt,fn.image[Gt])}}}if(_(O)&&O.mipmapsAutoUpdate===!0)y(t.TEXTURE_CUBE_MAP);if(_t.__version=ft.version,O.onUpdate)O.onUpdate(O)}G.__version=O.version}function It(G,O,Z,ht,ft,_t){let St=a.convert(Z.format,Z.colorSpace),ut=a.convert(Z.type),xt=C(Z.internalFormat,St,ut,Z.normalized,Z.colorSpace),Lt=i.get(O),Zt=i.get(Z);if(Zt.__renderTarget=O,!Lt.__hasExternalTextures){let J=Math.max(1,O.width>>_t),yt=Math.max(1,O.height>>_t);if(ft===t.TEXTURE_3D||ft===t.TEXTURE_2D_ARRAY)n.texImage3D(ft,_t,xt,J,yt,O.depth,0,St,ut,null);else n.texImage2D(ft,_t,xt,J,yt,0,St,ut,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,G),bt(O))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ht,ft,Zt.__webglTexture,0,ot(O));else if(ft===t.TEXTURE_2D||ft>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ht,ft,Zt.__webglTexture,_t);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Nt(G,O,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,G),O.depthBuffer){let ht=O.depthTexture,ft=ht&&ht.isDepthTexture?ht.type:null,_t=b(O.stencilBuffer,ft),St=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(bt(O))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot(O),_t,O.width,O.height);else if(Z)t.renderbufferStorageMultisample(t.RENDERBUFFER,ot(O),_t,O.width,O.height);else t.renderbufferStorage(t.RENDERBUFFER,_t,O.width,O.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,St,t.RENDERBUFFER,G)}else{let ht=O.textures;for(let ft=0;ft<ht.length;ft++){let _t=ht[ft],St=a.convert(_t.format,_t.colorSpace),ut=a.convert(_t.type),xt=C(_t.internalFormat,St,ut,_t.normalized,_t.colorSpace);if(bt(O))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot(O),xt,O.width,O.height);else if(Z)t.renderbufferStorageMultisample(t.RENDERBUFFER,ot(O),xt,O.width,O.height);else t.renderbufferStorage(t.RENDERBUFFER,xt,O.width,O.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function oe(G,O,Z){let ht=O.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,G),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(O.depthTexture);ft.__renderTarget=O;let _t=ht?O.depthTexture.image[0]:O.depthTexture.image;if(!ft.__webglTexture||_t.width!==O.width||_t.height!==O.height)_t.width=O.width,_t.height=O.height,O.depthTexture.needsUpdate=!0;if(ht)et(O.depthTexture,0);else W(O.depthTexture,0);let St=ft.__webglTexture,ut=ot(O),xt=ht?t.TEXTURE_CUBE_MAP_POSITIVE_X+Z:t.TEXTURE_2D,Lt=O.depthTexture.format===$i?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(O.depthTexture.format===ks)if(bt(O))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Lt,xt,St,0,ut);else t.framebufferTexture2D(t.FRAMEBUFFER,Lt,xt,St,0);else if(O.depthTexture.format===$i)if(bt(O))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Lt,xt,St,0,ut);else t.framebufferTexture2D(t.FRAMEBUFFER,Lt,xt,St,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(G){let O=i.get(G),Z=G.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==G.depthTexture){let ht=G.depthTexture;if(O.__depthDisposeCallback)O.__depthDisposeCallback();if(ht){let ft=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,ht.removeEventListener("dispose",ft)};ht.addEventListener("dispose",ft),O.__depthDisposeCallback=ft}O.__boundDepthTexture=ht}if(G.depthTexture&&!O.__autoAllocateDepthBuffer)if(Z)for(let ht=0;ht<6;ht++)oe(O.__webglFramebuffer[ht],G,ht);else if(G.texture.mipmaps.length>0)oe(O.__webglFramebuffer[0],G,0);else oe(O.__webglFramebuffer,G,0);else if(Z){O.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(n.bindFramebuffer(t.FRAMEBUFFER,O.__webglFramebuffer[ht]),O.__webglDepthbuffer[ht]===void 0)O.__webglDepthbuffer[ht]=t.createRenderbuffer(),Nt(O.__webglDepthbuffer[ht],G,!1);else{let ft=G.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_t=O.__webglDepthbuffer[ht];t.bindRenderbuffer(t.RENDERBUFFER,_t),t.framebufferRenderbuffer(t.FRAMEBUFFER,ft,t.RENDERBUFFER,_t)}}else{if(G.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,O.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,O.__webglFramebuffer);if(O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=t.createRenderbuffer(),Nt(O.__webglDepthbuffer,G,!1);else{let ft=G.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_t=O.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_t),t.framebufferRenderbuffer(t.FRAMEBUFFER,ft,t.RENDERBUFFER,_t)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ue(G,O,Z){let ht=i.get(G);if(O!==void 0)It(ht.__webglFramebuffer,G,G.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(Z!==void 0)_e(G)}function q(G){let O=G.texture,Z=i.get(G),ht=i.get(O);G.addEventListener("dispose",N),I(G);let ft=G.textures,_t=G.isWebGLCubeRenderTarget===!0,St=ft.length>1;if(!St){if(ht.__webglTexture===void 0)ht.__webglTexture=t.createTexture();ht.__version=O.version,r.memory.textures++}if(_t){Z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(O.mipmaps.length>0){Z.__webglFramebuffer[ut]=[];for(let xt=0;xt<O.mipmaps.length;xt++)Z.__webglFramebuffer[ut][xt]=t.createFramebuffer()}else Z.__webglFramebuffer[ut]=t.createFramebuffer()}else{if(O.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ut=0;ut<O.mipmaps.length;ut++)Z.__webglFramebuffer[ut]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(St)for(let ut=0,xt=ft.length;ut<xt;ut++){let Lt=i.get(ft[ut]);if(Lt.__webglTexture===void 0)Lt.__webglTexture=t.createTexture(),r.memory.textures++}if(G.samples>0&&bt(G)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ut=0;ut<ft.length;ut++){let xt=ft[ut];Z.__webglColorRenderbuffer[ut]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[ut]);let Lt=a.convert(xt.format,xt.colorSpace),Zt=a.convert(xt.type),J=C(xt.internalFormat,Lt,Zt,xt.normalized,xt.colorSpace,G.isXRRenderTarget===!0),yt=ot(G);t.renderbufferStorageMultisample(t.RENDERBUFFER,yt,J,G.width,G.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.RENDERBUFFER,Z.__webglColorRenderbuffer[ut])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),G.depthBuffer)Z.__webglDepthRenderbuffer=t.createRenderbuffer(),Nt(Z.__webglDepthRenderbuffer,G,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_t){n.bindTexture(t.TEXTURE_CUBE_MAP,ht.__webglTexture),K(t.TEXTURE_CUBE_MAP,O);for(let ut=0;ut<6;ut++)if(O.mipmaps.length>0)for(let xt=0;xt<O.mipmaps.length;xt++)It(Z.__webglFramebuffer[ut][xt],G,O,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else It(Z.__webglFramebuffer[ut],G,O,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);if(_(O))y(t.TEXTURE_CUBE_MAP);else if(O.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,O.mipmaps.length-1);n.unbindTexture()}else if(St){for(let ut=0,xt=ft.length;ut<xt;ut++){let Lt=ft[ut],Zt=i.get(Lt),J=t.TEXTURE_2D;if(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)J=G.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(J,Zt.__webglTexture),K(J,Lt),It(Z.__webglFramebuffer,G,Lt,t.COLOR_ATTACHMENT0+ut,J,0),_(Lt))y(J)}n.unbindTexture()}else{let ut=t.TEXTURE_2D;if(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)ut=G.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(ut,ht.__webglTexture),K(ut,O),O.mipmaps.length>0)for(let xt=0;xt<O.mipmaps.length;xt++)It(Z.__webglFramebuffer[xt],G,O,t.COLOR_ATTACHMENT0,ut,xt);else It(Z.__webglFramebuffer,G,O,t.COLOR_ATTACHMENT0,ut,0);if(_(O))y(ut);else if(O.mipmaps.length>0)t.texParameteri(ut,t.TEXTURE_MAX_LEVEL,O.mipmaps.length-1);n.unbindTexture()}if(G.depthBuffer)_e(G)}function Ft(G){let O=G.textures;for(let Z=0,ht=O.length;Z<ht;Z++){let ft=O[Z];if(_(ft)&&ft.mipmapsAutoUpdate===!0){let _t=w(G),St=i.get(ft).__webglTexture;n.bindTexture(_t,St),y(_t),n.unbindTexture()}}}let Q=[];function at(G){if(G.samples>0){if(bt(G)===!1){let{textures:O,width:Z,height:ht}=G,ft=t.COLOR_BUFFER_BIT,_t=G.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,St=i.get(G),ut=O.length>1;if(ut)for(let Lt=0;Lt<O.length;Lt++)n.bindFramebuffer(t.FRAMEBUFFER,St.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Lt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,St.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Lt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Lt=0;Lt<O.length;Lt++){if(G.resolveDepthBuffer){if(G.depthBuffer)ft|=t.DEPTH_BUFFER_BIT;if(G.stencilBuffer&&G.resolveStencilBuffer)ft|=t.STENCIL_BUFFER_BIT}if(ut){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,St.__webglColorRenderbuffer[Lt]);let Zt=i.get(O[Lt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Zt,0)}if(t.blitFramebuffer(0,0,Z,ht,0,0,Z,ht,ft,t.NEAREST),f===!0){if(Q.length=0,Q.push(t.COLOR_ATTACHMENT0+Lt),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1)Q.push(_t);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Q)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ut)for(let Lt=0;Lt<O.length;Lt++){n.bindFramebuffer(t.FRAMEBUFFER,St.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Lt,t.RENDERBUFFER,St.__webglColorRenderbuffer[Lt]);let Zt=i.get(O[Lt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,St.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Lt,t.TEXTURE_2D,Zt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&f){let O=G.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[O])}}}function ot(G){return Math.min(s.maxSamples,G.samples)}function bt(G){let O=i.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function lt(G){let O=r.render.frame;if(c.get(G)!==O)c.set(G,O),G.update()}function Rt(G,O){let{colorSpace:Z,format:ht,type:ft}=G;if(G.isCompressedTexture===!0||G.isVideoTexture===!0)return O;if(Z!==Rh&&Z!==Wn)if(Ne.getTransfer(Z)===je){if(ht!==an||ft!==Gn)ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else pe("WebGLTextures: Unsupported texture color space:",Z);return O}function Ct(G){if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement)h.width=G.naturalWidth||G.width,h.height=G.naturalHeight||G.height;else if(typeof VideoFrame<"u"&&G instanceof VideoFrame)h.width=G.displayWidth,h.height=G.displayHeight;else h.width=G.width,h.height=G.height;return h}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.getTextureUnits=F,this.setTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=et,this.rebindTextures=Ue,this.setupRenderTarget=q,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=It,this.useMultisampledRTT=bt,this.dispose=E}function r_(t,e){function n(i,s=Wn){let a,r=Ne.getTransfer(s);if(i===Gn)return t.UNSIGNED_BYTE;if(i===Xl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===wd)return t.BYTE;if(i===Ed)return t.SHORT;if(i===Pr)return t.UNSIGNED_SHORT;if(i===ql)return t.INT;if(i===Ni)return t.UNSIGNED_INT;if(i===Yn)return t.FLOAT;if(i===Fn)return t.HALF_FLOAT;if(i===Rd)return t.ALPHA;if(i===Cd)return t.RGB;if(i===an)return t.RGBA;if(i===ks)return t.DEPTH_COMPONENT;if(i===$i)return t.DEPTH_STENCIL;if(i===Ua)return t.RED;if(i===jl)return t.RED_INTEGER;if(i===Os)return t.RG;if(i===Yl)return t.RG_INTEGER;if(i===Jl)return t.RGBA_INTEGER;if(i===tc||i===ec||i===nc||i===ic)if(r===je)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===tc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ic)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===tc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ec)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ic)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===$l||i===Ql||i===th)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Zl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===th)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eh||i===nh||i===ih||i===sh||i===ah||i===sc||i===rh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===eh||i===nh)return r===je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ih)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===sh)return a.COMPRESSED_R11_EAC;if(i===ah)return a.COMPRESSED_SIGNED_R11_EAC;if(i===sc)return a.COMPRESSED_RG11_EAC;if(i===rh)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oh||i===ch||i===lh||i===hh||i===fh||i===uh||i===dh||i===ph||i===mh||i===gh||i===xh||i===bh||i===vh||i===_h)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===oh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ph)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_h)return r===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yh||i===Mh||i===Sh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===yh)return r===je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Eh||i===ac||i===Th)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===wh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Th)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===zs)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`;class kp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new uc(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Zn({vertexShader:o_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ei(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Op extends Qi{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,f=null,h=null,c=null,u=null,l=null,g=null,p=typeof XRWebGLBinding<"u",v=new kp,d={},m=e.getContextAttributes(),x=null,_=null,y=[],w=[],C=new Kt,b=null,A=null,I=new Hn;I.viewport=new Le;let k=new Hn;k.viewport=new Le;let P=[I,k],N=new $h,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let V=y[U];if(V===void 0)V=new Dr,y[U]=V;return V.getTargetRaySpace()},this.getControllerGrip=function(U){let V=y[U];if(V===void 0)V=new Dr,y[U]=V;return V.getGripSpace()},this.getHand=function(U){let V=y[U];if(V===void 0)V=new Dr,y[U]=V;return V.getHandSpace()};function E(U){let V=w.indexOf(U.inputSource);if(V===-1)return;let W=y[V];if(W!==void 0)W.update(U.inputSource,U.frame,f||a),W.dispatchEvent({type:U.type,data:U.inputSource})}function T(){i.removeEventListener("select",E),i.removeEventListener("selectstart",E),i.removeEventListener("selectend",E),i.removeEventListener("squeeze",E),i.removeEventListener("squeezestart",E),i.removeEventListener("squeezeend",E),i.removeEventListener("end",T),i.removeEventListener("inputsourceschange",M);for(let U=0;U<y.length;U++){let V=w[U];if(V===null)continue;w[U]=null,y[U].disconnect(V)}D=null,z=null,v.reset();for(let U in d)delete d[U];if(t.setRenderTarget(x),l=null,u=null,c=null,i=null,_=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),A!==null){let U=A.camera;U.fov=A.fov,U.zoom=A.zoom,U.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){if(s=U,n.isPresenting===!0)ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){if(r=U,n.isPresenting===!0)ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(U){f=U},this.getBaseLayer=function(){return u!==null?u:l},this.getBinding=function(){if(c===null&&p)c=new XRWebGLBinding(i,e);return c},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",E),i.addEventListener("selectstart",E),i.addEventListener("selectend",E),i.addEventListener("squeeze",E),i.addEventListener("squeezestart",E),i.addEventListener("squeezeend",E),i.addEventListener("end",T),i.addEventListener("inputsourceschange",M),m.xrCompatible!==!0)await e.makeXRCompatible();if(b=t.getPixelRatio(),t.getSize(C),!(p&&("createProjectionLayer"in XRWebGLBinding.prototype))){let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};l=new XRWebGLLayer(i,e,W),i.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),_=new qn(l.framebufferWidth,l.framebufferHeight,{format:an,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let W=null,X=null,j=null;if(m.depth)j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=m.stencil?$i:ks,X=m.stencil?zs:Ni;let et={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:s};c=this.getBinding(),u=c.createProjectionLayer(et),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new qn(u.textureWidth,u.textureHeight,{format:an,type:Gn,depthTexture:new Fi(u.textureWidth,u.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),f=null,a=await i.requestReferenceSpace(r),B.setContext(i),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function M(U){for(let V=0;V<U.removed.length;V++){let W=U.removed[V],X=w.indexOf(W);if(X>=0)w[X]=null,y[X].disconnect(W)}for(let V=0;V<U.added.length;V++){let W=U.added[V],X=w.indexOf(W);if(X===-1){for(let et=0;et<y.length;et++)if(et>=w.length){w.push(W),X=et;break}else if(w[et]===null){w[et]=W,X=et;break}if(X===-1)break}let j=y[X];if(j)j.connect(W)}}function S(U,V){if(V===null)U.matrixWorld.copy(U.matrix);else U.matrixWorld.multiplyMatrices(V.matrixWorld,U.matrix);U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let{near:V,far:W}=U;if(v.texture!==null){if(v.depthNear>0)V=v.depthNear;if(v.depthFar>0)W=v.depthFar}if(N.near=k.near=I.near=V,N.far=k.far=I.far=W,D!==N.near||z!==N.far)i.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,z=N.far;N.layers.mask=U.layers.mask|6,I.layers.mask=N.layers.mask&-5,k.layers.mask=N.layers.mask&-3;let X=U.parent,j=N.cameras;S(N,X);for(let et=0;et<j.length;et++)S(j[et],X);if(N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),A===null&&U.isPerspectiveCamera)A={camera:U,fov:U.fov,zoom:U.zoom};R(U,N,X)};function R(U,V,W){if(W===null)U.matrix.copy(V.matrixWorld);else U.matrix.copy(W.matrixWorld),U.matrix.invert(),U.matrix.multiply(V.matrixWorld);if(U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse),U.isPerspectiveCamera)U.fov=Mr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1}this.getCamera=function(){return N},this.getFoveation=function(){if(u===null&&l===null)return;return o},this.setFoveation=function(U){if(o=U,u!==null)u.fixedFoveation=U;if(l!==null&&l.fixedFoveation!==void 0)l.fixedFoveation=U},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(U){return d[U]};let L=null;function F(U,V){if(h=V.getViewerPose(f||a),g=V,h!==null){let W=h.views;if(l!==null)t.setRenderTargetFramebuffer(_,l.framebuffer),t.setRenderTarget(_);let X=!1;if(W.length!==N.cameras.length)N.cameras.length=0,X=!0;for(let ct=0;ct<W.length;ct++){let tt=W[ct],K=null;if(l!==null)K=l.getViewport(tt);else{let nt=c.getViewSubImage(u,tt);if(K=nt.viewport,ct===0)t.setRenderTargetTextures(_,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(_)}let rt=P[ct];if(rt===void 0)rt=new Hn,rt.layers.enable(ct),rt.viewport=new Le,P[ct]=rt;if(rt.matrix.fromArray(tt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(tt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(K.x,K.y,K.width,K.height),ct===0)N.matrix.copy(rt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale);if(X===!0)N.cameras.push(rt)}let j=i.enabledFeatures;if(j&&j.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){c=n.getBinding();let ct=c.getDepthInformation(W[0]);if(ct&&ct.isValid&&ct.texture)v.init(ct,i.renderState)}if(j&&j.includes("camera-access")&&p){t.state.unbindTexture(),c=n.getBinding();for(let ct=0;ct<W.length;ct++){let tt=W[ct].camera;if(tt){let K=d[tt];if(!K)K=new uc,d[tt]=K;let rt=c.getCameraImage(tt);K.sourceTexture=rt}}}}for(let W=0;W<y.length;W++){let X=w[W],j=y[W];if(X!==null&&j!==void 0)j.update(X,V,f||a)}if(L)L(U,V);if(V.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:V});g=null}let B=new Mp;B.setAnimationLoop(F),this.setAnimationLoop=function(U){L=U},this.dispose=function(){}}}var l_=new Te,Bp=new be;Bp.set(-1,0,0,0,1,0,0,0,1);function h_(t,e){function n(d,m){if(d.matrixAutoUpdate===!0)d.updateMatrix();m.value.copy(d.matrix)}function i(d,m){if(m.color.getRGB(d.fogColor.value,Oh(t)),m.isFog)d.fogNear.value=m.near,d.fogFar.value=m.far;else if(m.isFogExp2)d.fogDensity.value=m.density}function s(d,m,x,_,y){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)a(d,m);else if(m.isMeshLambertMaterial){if(a(d,m),m.envMap)d.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)a(d,m),u(d,m);else if(m.isMeshPhongMaterial){if(a(d,m),c(d,m),m.envMap)d.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(a(d,m),l(d,m),m.isMeshPhysicalMaterial)g(d,m,y)}else if(m.isMeshMatcapMaterial)a(d,m),p(d,m);else if(m.isMeshDepthMaterial)a(d,m);else if(m.isMeshDistanceMaterial)a(d,m),v(d,m);else if(m.isMeshNormalMaterial)a(d,m);else if(m.isLineBasicMaterial){if(r(d,m),m.isLineDashedMaterial)o(d,m)}else if(m.isPointsMaterial)f(d,m,x,_);else if(m.isSpriteMaterial)h(d,m);else if(m.isShadowMaterial)d.color.value.copy(m.color),d.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function a(d,m){if(d.opacity.value=m.opacity,m.color)d.diffuse.value.copy(m.color);if(m.emissive)d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)d.map.value=m.map,n(m.map,d.mapTransform);if(m.alphaMap)d.alphaMap.value=m.alphaMap,n(m.alphaMap,d.alphaMapTransform);if(m.bumpMap){if(d.bumpMap.value=m.bumpMap,n(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Nn)d.bumpScale.value*=-1}if(m.normalMap){if(d.normalMap.value=m.normalMap,n(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Nn)d.normalScale.value.negate()}if(m.displacementMap)d.displacementMap.value=m.displacementMap,n(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias;if(m.emissiveMap)d.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,d.emissiveMapTransform);if(m.specularMap)d.specularMap.value=m.specularMap,n(m.specularMap,d.specularMapTransform);if(m.alphaTest>0)d.alphaTest.value=m.alphaTest;let x=e.get(m),{envMap:_,envMapRotation:y}=x;if(_){if(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)d.envMapRotation.value.premultiply(Bp);d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio}if(m.lightMap)d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,d.lightMapTransform);if(m.aoMap)d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,d.aoMapTransform)}function r(d,m){if(d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map)d.map.value=m.map,n(m.map,d.mapTransform)}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function f(d,m,x,_){if(d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=_*0.5,m.map)d.map.value=m.map,n(m.map,d.uvTransform);if(m.alphaMap)d.alphaMap.value=m.alphaMap,n(m.alphaMap,d.alphaMapTransform);if(m.alphaTest>0)d.alphaTest.value=m.alphaTest}function h(d,m){if(d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map)d.map.value=m.map,n(m.map,d.mapTransform);if(m.alphaMap)d.alphaMap.value=m.alphaMap,n(m.alphaMap,d.alphaMapTransform);if(m.alphaTest>0)d.alphaTest.value=m.alphaTest}function c(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,0.0001)}function u(d,m){if(m.gradientMap)d.gradientMap.value=m.gradientMap}function l(d,m){if(d.metalness.value=m.metalness,m.metalnessMap)d.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,d.metalnessMapTransform);if(d.roughness.value=m.roughness,m.roughnessMap)d.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,d.roughnessMapTransform);if(m.envMap)d.envMapIntensity.value=m.envMapIntensity}function g(d,m,x){if(d.ior.value=m.ior,m.diffuseRoughness>0){if(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform)}if(m.sheen>0){if(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)d.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,d.sheenColorMapTransform);if(m.sheenRoughnessMap)d.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,d.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)d.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,d.clearcoatMapTransform);if(m.clearcoatRoughnessMap)d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(d.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn)d.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)d.dispersion.value=m.dispersion;if(m.retroreflectivity>0)d.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)d.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,d.iridescenceMapTransform);if(m.iridescenceThicknessMap)d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform)}if(m.transmission>0){if(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap)d.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,d.transmissionMapTransform);if(d.thickness.value=m.thickness,m.thicknessMap)d.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,d.thicknessMapTransform);d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)d.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,d.anisotropyMapTransform)}if(d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap)d.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,d.specularColorMapTransform);if(m.specularIntensityMap)d.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,d.specularIntensityMapTransform)}function p(d,m){if(m.matcap)d.matcap.value=m.matcap}function v(d,m){let x=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f_(t,e,n,i){let s={},a={};function r(x,_){let y=_.program;i.uniformBlockBinding(x,y,s[x.id])}function o(x,_){let y=s[x.id];if(y===void 0)p(x),y=f(x),s[x.id]=y,x.addEventListener("dispose",d);let w=_.program;i.updateUBOMapping(x,w);let C=e.render.frame;if(a[x.id]!==C)h(x),a[x.id]=C}function f(x){let _=t.createBuffer(),{__size:y,usage:w}=x;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,y,w),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function h(x){let _=s[x.id],{uniforms:y,__cache:w}=x;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let C=0,b=y.length;C<b;C++){let A=y[C];if(Array.isArray(A))for(let I=0,k=A.length;I<k;I++)c(A[I],C,I,w);else c(A,C,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(x,_,y,w){if(l(x,_,y,w)===!0){let{__offset:C,value:b}=x;if(Array.isArray(b)){let A=0;for(let I=0;I<b.length;I++){let k=b[I],P=v(k,!0);u(k,x.__data,A),A+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,C,x.__data)}}function u(x,_,y){if(typeof x==="number"||typeof x==="boolean")_[y]=x;else if(x.isMatrix3)_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0;else if(ArrayBuffer.isView(x))_.set(x.subarray(0,_.length-y),y);else x.toArray(_,y)}function l(x,_,y,w){let C=x.value,b=_+"_"+y;if(Array.isArray(C)){if(w[b]===void 0)w[b]=[];let A=w[b],I=!1;for(let k=0;k<C.length;k++)if(g(C[k],A,k)===!0)I=!0;return I}return g(C,w,b)}function g(x,_,y){if(_[y]===void 0){if(typeof x==="number"||typeof x==="boolean")_[y]=x;else if(ArrayBuffer.isView(x))_[y]=x.slice();else _[y]=x.clone();return!0}else{let w=_[y];if(typeof x==="number"||typeof x==="boolean"){if(w!==x)return _[y]=x,!0}else if(ArrayBuffer.isView(x))return!0;else if(w.equals(x)===!1)return w.copy(x),!0}return!1}function p(x){let _=x.uniforms,y=0,w=16;for(let b=0,A=_.length;b<A;b++){let I=Array.isArray(_[b])?_[b]:[_[b]];for(let k=0,P=I.length;k<P;k++){let N=I[k],D=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(_[b])||Array.isArray(N.value),E=y;for(let M=0,S=D.length;M<S;M++){let R=D[M],L=v(R,z),F=y%w,B=F%L.boundary,U=F+B;if(y+=B,U!==0&&w-U<L.storage)y+=w-U;if(M===0)E=y;y+=L.storage}let T=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new T((y-E)/Float32Array.BYTES_PER_ELEMENT),N.__offset=E}}let C=y%w;if(C>0)y+=w-C;return x.__size=y,x.__cache={},this}function v(x,_){let y={boundary:0,storage:0};if(typeof x==="number"||typeof x==="boolean")y.boundary=4,y.storage=4;else if(x.isVector2)y.boundary=8,y.storage=8;else if(x.isVector3||x.isColor)y.boundary=16,y.storage=12;else if(x.isVector4)y.boundary=16,y.storage=16;else if(x.isMatrix3)y.boundary=16,y.storage=48;else if(x.isMatrix4)y.boundary=16,y.storage=64;else if(x.isTexture)ue("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(x))y.boundary=16,y.storage=x.byteLength;else ue("WebGLRenderer: Unsupported uniform value type.",x);if(_===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function d(x){let _=x.target;_.removeEventListener("dispose",d),t.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function m(){for(let x in s)t.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:m}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function d_(){if(zi===null)zi=new Kn(u_,16,16,Os,Fn),zi.name="DFG_LUT",zi.minFilter=rn,zi.magFilter=rn,zi.wrapS=Fa,zi.wrapT=Fa,zi.generateMipmaps=!1,zi.needsUpdate=!0;return zi}class of{constructor(t={}){let{canvas:e=Ud(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1,outputBufferType:l=Gn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let p=l,v=new Set([Jl,Yl,jl]),d=new Set([Gn,Ni,Pr,zs,Xl,Kl]),m=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,w=null,C=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,P=null,N=null,D=null,z=null;this._outputColorSpace=Vn;let E=0,T=0,M=null,S=-1,R=null,L=new Le,F=new Le,B=null,U=new $t(0),V=0,{width:W,height:X}=e,j=1,et=null,gt=null,ct=new Le(0,0,W,X),tt=new Le(0,0,W,X),K=!1,rt=new Si,nt=new cc,dt=!1,wt=!1,Tt=new Te,It=new st,Nt=new Le,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ue(){return M===null?j:1}let q=n;function Ft(H,it){return e.getContext(H,it)}let Q,at,ot,bt,lt,Rt,Ct,G,O,Z,ht,ft,_t,St,ut,xt,Lt,Zt,J,yt,At,Dt,Bt;try{let H={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${qu}`);if(e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",we,!1),e.addEventListener("webglcontextcreationerror",ne,!1),q===null){if(q=Ft("webgl2",H),q===null)if(Ft("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(H){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",ne,!1),pe("WebGLRenderer: "+H.message),H}function Vt(){if(Q=new wb(q),Q.init(),At=new r_(q,Q),at=new db(q,Q,t,At),ot=new s_(q,Q),at.reversedDepthBuffer&&u)ot.buffers.depth.setReversed(!0);N=q.createFramebuffer(),D=q.createFramebuffer(),z=q.createFramebuffer(),bt=new Ab(q),lt=new Vv,Rt=new a_(q,Q,ot,lt,at,At,bt),Ct=new Sb(I),G=new Tg(q),Dt=new fb(q,G),O=new Eb(q,G,bt,Dt),Z=new Cb(q,O,G,Dt,bt),Zt=new Rb(q,at,Rt),ut=new pb(lt),ht=new Wv(I,Ct,Q,at,Dt,ut),ft=new h_(I,lt),_t=new Xv,St=new $v(Q),Lt=new hb(I,Ct,ot,Z,g,o),xt=new i_(I,Z,at),Bt=new f_(q,bt,at,ot),J=new ub(q,Q,bt),yt=new Tb(q,Q,bt),bt.programs=ht.programs,I.capabilities=at,I.extensions=Q,I.properties=lt,I.renderLists=_t,I.shadowMap=xt,I.state=ot,I.info=bt}if(p!==Gn)A=new Lb(p,e.width,e.height,r,i,s);let Xt=new Op(I,q);this.xr=Xt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let H=Q.get("WEBGL_lose_context");if(H)H.loseContext()},this.forceContextRestore=function(){let H=Q.get("WEBGL_lose_context");if(H)H.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(H){if(H===void 0||H===j)return;j=H,this.setSize(W,X,!1)},this.getSize=function(H){return H.set(W,X)},this.setSize=function(H,it,vt=!0){if(Xt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}if(W=H,X=it,e.width=Math.floor(H*j),e.height=Math.floor(it*j),vt===!0)e.style.width=H+"px",e.style.height=it+"px";if(A!==null)A.setSize(e.width,e.height);this.setViewport(0,0,H,it)},this.getDrawingBufferSize=function(H){return H.set(W*j,X*j).floor()},this.setDrawingBufferSize=function(H,it,vt){if(W=H,X=it,j=vt,e.width=Math.floor(H*vt),e.height=Math.floor(it*vt),A!==null)A.setSize(e.width,e.height);this.setViewport(0,0,H,it)},this.setEffects=function(H){if(p===Gn){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(H){for(let it=0;it<H.length;it++)if(H[it].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(H||[])},this.getCurrentViewport=function(H){return H.copy(L)},this.getViewport=function(H){return H.copy(ct)},this.setViewport=function(H,it,vt,pt){if(H.isVector4)ct.set(H.x,H.y,H.z,H.w);else ct.set(H,it,vt,pt);ot.viewport(L.copy(ct).multiplyScalar(Ue()).round())},this.getScissor=function(H){return H.copy(tt)},this.setScissor=function(H,it,vt,pt){if(H.isVector4)tt.set(H.x,H.y,H.z,H.w);else tt.set(H,it,vt,pt);ot.scissor(F.copy(tt).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(H){ot.setScissorTest(K=H)},this.setOpaqueSort=function(H){et=H},this.setTransparentSort=function(H){gt=H},this.getClearColor=function(H){return H.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(H=!0,it=!0,vt=!0){let pt=0;if(H){let mt=!1;if(M!==null){let zt=M.texture.format;mt=v.has(zt)}if(mt){let zt=M.texture.type,jt=d.has(zt),kt=Lt.getClearColor(),qt=Lt.getClearAlpha(),{r:ce,g:ge,b:De}=kt;if(jt)m[0]=ce,m[1]=ge,m[2]=De,m[3]=qt,q.clearBufferuiv(q.COLOR,0,m);else x[0]=ce,x[1]=ge,x[2]=De,x[3]=qt,q.clearBufferiv(q.COLOR,0,x)}else pt|=q.COLOR_BUFFER_BIT}if(it)pt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(vt)pt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(pt!==0)q.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(H){H.setRenderer(this),P=H},this.dispose=function(){if(e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",we,!1),e.removeEventListener("webglcontextcreationerror",ne,!1),A!==null)A.dispose();Lt.dispose(),_t.dispose(),St.dispose(),Rt.dispose(),lt.dispose(),Ct.dispose(),Z.dispose(),O.dispose(),Dt.dispose(),Bt.dispose(),ht.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",Yf),Xt.removeEventListener("sessionend",Jf),Es.stop()};function Ut(H){H.preventDefault(),yr("WebGLRenderer: Context Lost."),k=!0}function we(){yr("WebGLRenderer: Context Restored."),k=!1;let H=bt.autoReset,it=xt.enabled,vt=xt.autoUpdate,pt=xt.needsUpdate,mt=xt.type;Vt(),bt.autoReset=H,xt.enabled=it,xt.autoUpdate=vt,xt.needsUpdate=pt,xt.type=mt}function ne(H){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function Gt(H){let it=H.target;it.removeEventListener("dispose",Gt),Ee(it)}function Ee(H){fn(H),lt.remove(H)}function fn(H){let it=lt.get(H).programs;if(it!==void 0){if(it.forEach(function(vt){ht.releaseProgram(vt)}),H.isShaderMaterial||H.isNodeMaterial)ht.releaseShaderCache(H)}}this.renderBufferDirect=function(H,it,vt,pt,mt,zt){if(it===null)it=oe;let jt=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,kt=v0(H,it,vt,pt,mt);ot.setMaterial(pt,jt);let qt=vt.index,ce=1;if(pt.wireframe===!0){if(qt=O.getWireframeAttribute(vt),qt===void 0)return;ce=2}let ge=vt.drawRange,De=vt.attributes.position,te=ge.start*ce,Ce=(ge.start+ge.count)*ce;if(zt!==null)te=Math.max(te,zt.start*ce),Ce=Math.min(Ce,(zt.start+zt.count)*ce);if(qt!==null)te=Math.max(te,0),Ce=Math.min(Ce,qt.count);else if(De!==void 0&&De!==null)te=Math.max(te,0),Ce=Math.min(Ce,De.count);let sn=Ce-te;if(sn<0||sn===1/0)return;Dt.setup(mt,pt,kt,vt,qt);let Ye,Ke=J;if(qt!==null)Ye=G.get(qt),Ke=yt,Ke.setIndex(Ye);if(mt.isMesh)if(pt.wireframe===!0)ot.setLineWidth(pt.wireframeLinewidth*Ue()),Ke.setMode(q.LINES);else Ke.setMode(q.TRIANGLES);else if(mt.isLine){let Pn=pt.linewidth;if(Pn===void 0)Pn=1;if(ot.setLineWidth(Pn*Ue()),mt.isLineSegments)Ke.setMode(q.LINES);else if(mt.isLineLoop)Ke.setMode(q.LINE_LOOP);else Ke.setMode(q.LINE_STRIP)}else if(mt.isPoints)Ke.setMode(q.POINTS);else if(mt.isSprite)Ke.setMode(q.TRIANGLES);if(mt.isBatchedMesh)if(!Q.get("WEBGL_multi_draw")){let{_multiDrawStarts:Pn,_multiDrawCounts:Yt,_multiDrawCount:On}=mt,Oe=qt?G.get(qt).bytesPerElement:1,Ts=lt.get(pt).currentProgram.getUniforms();for(let Ln=0;Ln<On;Ln++)Ts.setValue(q,"_gl_DrawID",Ln),Ke.render(Pn[Ln]/Oe,Yt[Ln])}else Ke.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else if(mt.isInstancedMesh)Ke.renderInstances(te,sn,mt.count);else if(vt.isInstancedBufferGeometry){let Pn=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Yt=Math.min(vt.instanceCount,Pn);Ke.renderInstances(te,sn,Yt)}else Ke.render(te,sn)};function oi(H,it,vt,pt){if(P!==null&&H.isNodeMaterial)P.setObject(pt,H);if(dt===!0)ut.setState(H,vt,!1);if(H.transparent===!0&&H.side===Fe&&H.forceSinglePass===!1)H.side=Nn,H.needsUpdate=!0,fr(H,it,pt),H.side=Na,H.needsUpdate=!0,fr(H,it,pt),H.side=Fe;else fr(H,it,pt)}this.compile=function(H,it,vt=null){if(vt===null)vt=H;if(P!==null)P.renderStart(H,it,vt);if(w=St.get(vt),w.init(it),b.push(w),vt.traverseVisible(function(mt){if(mt.isLight&&mt.layers.test(it.layers)){if(w.pushLight(mt),mt.castShadow)w.pushShadow(mt)}}),H!==vt)H.traverseVisible(function(mt){if(mt.isLight&&mt.layers.test(it.layers)){if(w.pushLight(mt),mt.castShadow)w.pushShadow(mt)}});if(w.setupLights(),P!==null)P.updateLights(w.state.lightsArray);if(wt=this.localClippingEnabled,dt=ut.init(this.clippingPlanes,wt),dt===!0)ut.setGlobalState(this.clippingPlanes,it);if(P!==null)xt.render(w.state.shadowsArray,vt,it);let pt=new Set;if(H.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let zt=mt.material;if(zt)if(Array.isArray(zt))for(let jt=0;jt<zt.length;jt++){let kt=zt[jt];oi(kt,vt,it,mt),pt.add(kt)}else oi(zt,vt,it,mt),pt.add(zt)}),w=b.pop(),P!==null)P.renderEnd();return pt},this.compileAsync=function(H,it,vt=null){let pt=this.compile(H,it,vt);return new Promise((mt)=>{function zt(){if(pt.forEach(function(jt){let qt=lt.get(jt).currentProgram;if(qt===void 0||qt.isReady())pt.delete(jt)}),pt.size===0){mt(H);return}setTimeout(zt,10)}if(Q.get("KHR_parallel_shader_compile")!==null)zt();else setTimeout(zt,10)})};let nl=null;function x0(H){if(nl)nl(H)}function Yf(){Es.stop()}function Jf(){Es.start()}let Es=new Mp;if(Es.setAnimationLoop(x0),typeof self<"u")Es.setContext(self);this.setAnimationLoop=function(H){nl=H,Xt.setAnimationLoop(H),H===null?Es.stop():Es.start()},Xt.addEventListener("sessionstart",Yf),Xt.addEventListener("sessionend",Jf),this.render=function(H,it){if(it!==void 0&&it.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(P!==null)P.renderStart(H,it);let vt=Xt.enabled===!0&&Xt.isPresenting===!0,pt=A!==null&&(M===null||vt)&&A.begin(I,M);if(H.matrixWorldAutoUpdate===!0)H.updateMatrixWorld();if(it.parent===null&&it.matrixWorldAutoUpdate===!0)it.updateMatrixWorld();if(Xt.enabled===!0&&Xt.isPresenting===!0&&(A===null||A.isCompositing()===!1)){if(Xt.cameraAutoUpdate===!0)Xt.updateCamera(it);it=Xt.getCamera()}if(H.isScene===!0)H.onBeforeRender(I,H,it,M);if(w=St.get(H,b.length),w.init(it),w.state.textureUnits=Rt.getTextureUnits(),b.push(w),Tt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera)nt.setFromArrayCamera(it);else rt.setFromProjectionMatrix(Tt,Nh,it.reversedDepth);if(wt=this.localClippingEnabled,dt=ut.init(this.clippingPlanes,wt),y=_t.get(H,C.length),y.init(),C.push(y),this.info.render.frame++,Xt.enabled===!0&&Xt.isPresenting===!0){let jt=I.xr.getDepthSensingMesh();if(jt!==null)il(jt,it,-1/0,I.sortObjects)}if(il(H,it,0,I.sortObjects),y.finish(),P!==null)P.updateLights(w.state.lightsArray);if(I.sortObjects===!0)y.sort(et,gt);if(_e=Xt.enabled===!1||Xt.isPresenting===!1||Xt.hasDepthSensing()===!1,_e)Lt.addToRenderList(y,H);if(this.info.autoReset===!0)this.info.reset();if(dt===!0)ut.beginShadows();let mt=w.state.shadowsArray;if(xt.render(mt,H,it),dt===!0)ut.endShadows();if((pt&&A.hasRenderPass())===!1){let jt=y.opaque,kt=y.transmissive;if(w.setupLights(),it.isArrayCamera){let qt=it.cameras;if(kt.length>0)for(let ce=0,ge=qt.length;ce<ge;ce++){let De=qt[ce];$f(jt,kt,H,De)}if(_e)Lt.render(H);for(let ce=0,ge=qt.length;ce<ge;ce++){let De=qt[ce];Zf(y,H,De,De.viewport)}}else{if(kt.length>0)$f(jt,kt,H,it);if(_e)Lt.render(H);Zf(y,H,it)}}if(M!==null&&T===0)Rt.updateMultisampleRenderTarget(M),Rt.updateRenderTargetMipmap(M);if(pt)A.end(I);if(H.isScene===!0)H.onAfterRender(I,H,it);if(Dt.resetDefaultState(),S=-1,R=null,b.pop(),b.length>0){if(w=b[b.length-1],Rt.setTextureUnits(w.state.textureUnits),dt===!0)ut.setGlobalState(I.clippingPlanes,w.state.camera)}else w=null;if(C.pop(),C.length>0)y=C[C.length-1];else y=null;if(P!==null)P.renderEnd()};function il(H,it,vt,pt){if(H.visible===!1)return;if(H.layers.test(it.layers)){if(H.isGroup)vt=H.renderOrder;else if(H.isLOD){if(H.autoUpdate===!0)H.update(it)}else if(H.isLight){if(w.pushLight(H),H.castShadow)w.pushShadow(H)}else if(H.isSprite){let jt=it.isArrayCamera?nt:rt;if(!H.frustumCulled||H.intersectsFrustum(jt)){if(pt)Nt.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Tt);let kt=Z.update(H),qt=H.material;if(qt.visible)y.push(H,kt,qt,vt,Nt.z,null,it)}}else if(H.isMesh||H.isLine||H.isPoints){let jt=it.isArrayCamera?nt:rt;if(!H.frustumCulled||H.intersectsFrustum(jt)){let kt=Z.update(H),qt=H.material;if(pt){if(H.boundingSphere!==void 0){if(H.boundingSphere===null)H.computeBoundingSphere();Nt.copy(H.boundingSphere.center)}else{if(kt.boundingSphere===null)kt.computeBoundingSphere();Nt.copy(kt.boundingSphere.center)}Nt.applyMatrix4(H.matrixWorld).applyMatrix4(Tt)}if(Array.isArray(qt)){let ce=kt.groups;for(let ge=0,De=ce.length;ge<De;ge++){let te=ce[ge],Ce=qt[te.materialIndex];if(Ce&&Ce.visible)y.push(H,kt,Ce,vt,Nt.z,te,it)}}else if(qt.visible)y.push(H,kt,qt,vt,Nt.z,null,it)}}}let zt=H.children;for(let jt=0,kt=zt.length;jt<kt;jt++)il(zt[jt],it,vt,pt)}function Zf(H,it,vt,pt){let{opaque:mt,transmissive:zt,transparent:jt}=H;if(w.setupLightsView(vt),dt===!0)ut.setGlobalState(I.clippingPlanes,vt);if(pt)ot.viewport(L.copy(pt));if(mt.length>0)po(mt,it,vt);if(zt.length>0)po(zt,it,vt);if(jt.length>0)po(jt,it,vt);ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function $f(H,it,vt,pt){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[pt.id]===void 0){let te=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[pt.id]=new qn(1,1,{generateMipmaps:!0,type:te?Fn:Gn,minFilter:Sn,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let zt=w.state.transmissionRenderTarget[pt.id],jt=pt.viewport||L;zt.setSize(jt.z*I.transmissionResolutionScale,jt.w*I.transmissionResolutionScale);let kt=I.getRenderTarget(),qt=I.getActiveCubeFace(),ce=I.getActiveMipmapLevel();if(I.setRenderTarget(zt),I.getClearColor(U),V=I.getClearAlpha(),V<1)I.setClearColor(16777215,0.5);if(I.clear(),_e)Lt.render(vt);let ge=I.toneMapping;I.toneMapping=fi;let De=pt.viewport;if(pt.viewport!==void 0)pt.viewport=void 0;if(w.setupLightsView(pt),dt===!0)ut.setGlobalState(I.clippingPlanes,pt);if(po(H,vt,pt),Rt.updateMultisampleRenderTarget(zt),Rt.updateRenderTargetMipmap(zt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ce=0,sn=it.length;Ce<sn;Ce++){let Ye=it[Ce],{object:Ke,geometry:Pn,material:Yt,group:On}=Ye;if(Yt.side===Fe&&Ke.layers.test(pt.layers)){let Oe=Yt.side;Yt.side=Nn,Yt.needsUpdate=!0,Qf(Ke,vt,pt,Pn,Yt,On),Yt.side=Oe,Yt.needsUpdate=!0,te=!0}}if(te===!0)Rt.updateMultisampleRenderTarget(zt),Rt.updateRenderTargetMipmap(zt)}if(I.setRenderTarget(kt,qt,ce),I.setClearColor(U,V),De!==void 0)pt.viewport=De;I.toneMapping=ge}function po(H,it,vt){let pt=it.isScene===!0?it.overrideMaterial:null;for(let mt=0,zt=H.length;mt<zt;mt++){let jt=H[mt],{object:kt,geometry:qt,group:ce}=jt,ge=jt.material;if(ge.allowOverride===!0&&pt!==null)ge=pt;if(kt.layers.test(vt.layers))Qf(kt,it,vt,qt,ge,ce)}}function Qf(H,it,vt,pt,mt,zt){if(P!==null&&mt.isNodeMaterial)P.setObject(H,mt);if(H.onBeforeRender(I,it,vt,pt,mt,zt),H.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),mt.onBeforeRender(I,it,vt,pt,H,zt),mt.transparent===!0&&mt.side===Fe&&mt.forceSinglePass===!1)mt.side=Nn,mt.needsUpdate=!0,I.renderBufferDirect(vt,it,pt,mt,H,zt),mt.side=Na,mt.needsUpdate=!0,I.renderBufferDirect(vt,it,pt,mt,H,zt),mt.side=Fe;else I.renderBufferDirect(vt,it,pt,mt,H,zt);H.onAfterRender(I,it,vt,pt,mt,zt)}function tu(H){let it=0;for(let vt of H)if(vt.texture!==null)it++;return it}function fr(H,it,vt){if(it.isScene!==!0)it=oe;let pt=lt.get(H),mt=w.state.lights,zt=w.state.shadowsArray,jt=mt.state.version,kt=ht.getParameters(H,mt.state,zt,it,vt,w.state.lightProbeGridArray),qt=ht.getProgramCacheKey(kt),ce=pt.programs;pt.environment=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?it.environment:null,pt.fog=it.fog;let ge=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap;if(pt.envMap=Ct.get(H.envMap||pt.environment,ge),pt.envMapRotation=pt.environment!==null&&H.envMap===null?it.environmentRotation:H.envMapRotation,ce===void 0)H.addEventListener("dispose",Gt),ce=new Map,pt.programs=ce,pt.programVariants=new Map;let De=ce.get(qt);if(De!==void 0){if(pt.currentProgram===De&&pt.lightsStateVersion===jt)return nu(H,kt),De}else{if(kt.uniforms=ht.getUniforms(H),P!==null&&H.isNodeMaterial)P.build(H,vt,kt);H.onBeforeCompile(kt,I),De=ht.acquireProgram(kt,qt),ce.set(qt,De),pt.uniforms=kt.uniforms}let te=pt.uniforms;if(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)te.clippingPlanes=ut.uniform;if(nu(H,kt),pt.needsLights=y0(H),pt.lightsStateVersion=jt,pt.needsLights)te.ambientLightColor.value=mt.state.ambient,te.sunLights.value=mt.state.sun,te.sunLightShadows.value=mt.state.sunShadow,te.directionalLights.value=mt.state.directional,te.directionalLightShadows.value=mt.state.directionalShadow,te.spotLights.value=mt.state.spot,te.spotLightShadows.value=mt.state.spotShadow,te.rectAreaLights.value=mt.state.rectArea,te.ltc_1.value=mt.state.rectAreaLTC1,te.ltc_2.value=mt.state.rectAreaLTC2,te.pointLights.value=mt.state.point,te.pointLightShadows.value=mt.state.pointShadow,te.hemisphereLights.value=mt.state.hemi,te.sunShadowMatrix.value=mt.state.sunShadowMatrix,te.sunShadowCascade.value=mt.state.sunShadowCascade,te.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,te.spotLightMatrix.value=mt.state.spotLightMatrix,te.spotLightMap.value=mt.state.spotLightMap,te.pointShadowMatrix.value=mt.state.pointShadowMatrix;return pt.numLightProbeGrids=tu(w.state.lightProbeGridArray),pt.currentProgram=De,pt.uniformsList=null,De}function b0(H,it,vt,pt,mt){let zt=lt.get(H),jt=zt.currentProgram.id+","+pt+","+mt,kt=zt.programVariants.get(jt);if(kt===void 0)kt=fr(H,it,vt),zt.programVariants.set(jt,kt);else zt.currentProgram=kt,zt.uniformsList=null,zt.outputColorSpace=pt,zt.toneMapping=mt;return kt}function eu(H){if(H.uniformsList===null){let it=H.currentProgram.getUniforms();H.uniformsList=Wr.seqWithValue(it.seq,H.uniforms)}return H.uniformsList}function nu(H,it){let vt=lt.get(H);vt.outputColorSpace=it.outputColorSpace,vt.batching=it.batching,vt.batchingColor=it.batchingColor,vt.instancing=it.instancing,vt.instancingColor=it.instancingColor,vt.instancingMorph=it.instancingMorph,vt.skinning=it.skinning,vt.morphTargets=it.morphTargets,vt.morphNormals=it.morphNormals,vt.morphColors=it.morphColors,vt.morphTargetsCount=it.morphTargetsCount,vt.numClippingPlanes=it.numClippingPlanes,vt.numIntersection=it.numClipIntersection,vt.vertexAlphas=it.vertexAlphas,vt.vertexTangents=it.vertexTangents,vt.toneMapping=it.toneMapping}function v0(H,it,vt,pt,mt){if(it.isScene!==!0)it=oe;Rt.resetTextureUnits();let zt=it.fog,jt=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial?it.environment:null,kt=M===null?I.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ne.workingColorSpace,qt=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial&&!pt.envMap||pt.isMeshPhongMaterial&&!pt.envMap,ce=Ct.get(pt.envMap||jt,qt),ge=pt.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,De=!!vt.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),te=!!vt.morphAttributes.position,Ce=!!vt.morphAttributes.normal,sn=!!vt.morphAttributes.color,Ye=fi;if(pt.toneMapped){if(M===null||M.isXRRenderTarget===!0)Ye=I.toneMapping}let Ke=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Pn=Ke!==void 0?Ke.length:0,Yt=lt.get(pt),On=w.state.lights;if(dt===!0){if(wt===!0||H!==R){let Je=H===R&&pt.id===S;ut.setState(pt,H,Je)}}let Oe=!1,Ts=!1;if(pt.version===Yt.__version){if(Yt.needsLights&&Yt.lightsStateVersion!==On.state.version)Oe=!0;else if(mt.isBatchedMesh&&Yt.batching===!1)Oe=!0;else if(!mt.isBatchedMesh&&Yt.batching===!0)Oe=!0;else if(mt.isBatchedMesh&&Yt.batchingColor===!0&&mt._colorsTexture===null)Oe=!0;else if(mt.isBatchedMesh&&Yt.batchingColor===!1&&mt._colorsTexture!==null)Oe=!0;else if(mt.isInstancedMesh&&Yt.instancing===!1)Oe=!0;else if(!mt.isInstancedMesh&&Yt.instancing===!0)Oe=!0;else if(mt.isSkinnedMesh&&Yt.skinning===!1)Oe=!0;else if(!mt.isSkinnedMesh&&Yt.skinning===!0)Oe=!0;else if(mt.isInstancedMesh&&Yt.instancingColor===!0&&mt.instanceColor===null)Oe=!0;else if(mt.isInstancedMesh&&Yt.instancingColor===!1&&mt.instanceColor!==null)Oe=!0;else if(mt.isInstancedMesh&&Yt.instancingMorph===!0&&mt.morphTexture===null)Oe=!0;else if(mt.isInstancedMesh&&Yt.instancingMorph===!1&&mt.morphTexture!==null)Oe=!0;else if(Yt.envMap!==ce)Oe=!0;else if(pt.fog===!0&&Yt.fog!==zt)Oe=!0;else if(Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ut.numPlanes||Yt.numIntersection!==ut.numIntersection))Oe=!0;else if(Yt.vertexAlphas!==ge)Oe=!0;else if(Yt.vertexTangents!==De)Oe=!0;else if(Yt.morphTargets!==te)Oe=!0;else if(Yt.morphNormals!==Ce)Oe=!0;else if(Yt.morphColors!==sn)Oe=!0;else if(Yt.morphTargetsCount!==Pn)Oe=!0;else if(Yt.numLightProbeGrids!==tu(w.state.lightProbeGridArray))Oe=!0;else if(Yt.outputColorSpace!==kt||Yt.toneMapping!==Ye)Ts=!0}else Oe=!0,Yt.__version=pt.version;let Ln=Yt.currentProgram;if(Oe===!0||Ts===!0){if(Ln=Ts===!0?b0(pt,it,mt,kt,Ye):fr(pt,it,mt),P&&pt.isNodeMaterial)P.onUpdateProgram(pt,Ln,Yt)}let mo=!1,rs=!1,As=!1,ze=Ln.getUniforms(),Mn=Yt.uniforms;if(ot.useProgram(Ln.program))mo=!0,rs=!0,As=!0;if(pt.id!==S)S=pt.id,rs=!0;if(mo||R!==H){if(ot.buffers.depth.getReversed()&&H.reversedDepth!==!0)H._reversedDepth=!0,H.updateProjectionMatrix();ze.setValue(q,"projectionMatrix",H.projectionMatrix),ze.setValue(q,"viewMatrix",H.matrixWorldInverse);let gn=ze.map.cameraPosition;if(gn!==void 0)gn.setValue(q,It.setFromMatrixPosition(H.matrixWorld));if(at.logarithmicDepthBuffer)ze.setValue(q,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2));if(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)ze.setValue(q,"isOrthographic",H.isOrthographicCamera===!0);if(R!==H)R=H,rs=!0,As=!0}if(Yt.needsLights){if(On.state.sunShadowMap.length>0)ze.setValue(q,"sunShadowMap",On.state.sunShadowMap,Rt);if(On.state.directionalShadowMap.length>0)ze.setValue(q,"directionalShadowMap",On.state.directionalShadowMap,Rt);if(On.state.spotShadowMap.length>0)ze.setValue(q,"spotShadowMap",On.state.spotShadowMap,Rt);if(On.state.pointShadowMap.length>0)ze.setValue(q,"pointShadowMap",On.state.pointShadowMap,Rt)}if(mt.isSkinnedMesh){ze.setOptional(q,mt,"bindMatrix"),ze.setOptional(q,mt,"bindMatrixInverse");let Je=mt.skeleton;if(Je){if(Je.boneTexture===null)Je.computeBoneTexture();ze.setValue(q,"boneTexture",Je.boneTexture,Rt)}}if(mt.isBatchedMesh){if(ze.setOptional(q,mt,"batchingTexture"),ze.setValue(q,"batchingTexture",mt._matricesTexture,Rt),ze.setOptional(q,mt,"batchingIdTexture"),ze.setValue(q,"batchingIdTexture",mt._indirectTexture,Rt),ze.setOptional(q,mt,"batchingColorTexture"),mt._colorsTexture!==null)ze.setValue(q,"batchingColorTexture",mt._colorsTexture,Rt)}let bi=vt.morphAttributes;if(bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)Zt.update(mt,vt,Ln);if(rs||Yt.receiveShadow!==mt.receiveShadow)Yt.receiveShadow=mt.receiveShadow,ze.setValue(q,"receiveShadow",mt.receiveShadow);if((pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial)&&pt.envMap===null&&it.environment!==null)Mn.envMapIntensity.value=it.environmentIntensity;if(Mn.dfgLUT!==void 0)Mn.dfgLUT.value=d_();if(rs){if(ze.setValue(q,"toneMappingExposure",I.toneMappingExposure),Yt.needsLights)_0(Mn,As);if(zt&&pt.fog===!0)ft.refreshFogUniforms(Mn,zt);if(ft.refreshMaterialUniforms(Mn,pt,j,X,w.state.transmissionRenderTarget[H.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Je=_,gn=0;for(let Pi of w.state.lightProbeGridArray){if(Pi.texture===null)continue;Je.textures[gn]=Pi.texture,Je.min[gn]=Pi.boundingBox.min,Je.max[gn]=Pi.boundingBox.max,Je.resolution[gn]=Pi.resolution,Je.intensity[gn]=Pi.intensity,gn++}for(let Pi in Je)Je[Pi].length=gn;Mn.probesSH.value=Je.textures,Mn.probesMin.value=Je.min,Mn.probesMax.value=Je.max,Mn.probesResolution.value=Je.resolution,Mn.probesIntensity.value=Je.intensity}Wr.upload(q,eu(Yt),Mn,Rt)}if(pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0)Wr.upload(q,eu(Yt),Mn,Rt),pt.uniformsNeedUpdate=!1;if(pt.isSpriteMaterial)ze.setValue(q,"center",mt.center);if(ze.setValue(q,"modelViewMatrix",mt.modelViewMatrix),ze.setValue(q,"normalMatrix",mt.normalMatrix),ze.setValue(q,"modelMatrix",mt.matrixWorld),pt.uniformsGroups!==void 0){let Je=pt.uniformsGroups;for(let gn=0,Pi=Je.length;gn<Pi;gn++){let su=Je[gn];Bt.update(su,Ln),Bt.bind(su,Ln)}}return Ln}function _0(H,it){H.ambientLightColor.needsUpdate=it,H.sunLights.needsUpdate=it,H.sunLightShadows.needsUpdate=it,H.directionalLights.needsUpdate=it,H.directionalLightShadows.needsUpdate=it,H.pointLights.needsUpdate=it,H.pointLightShadows.needsUpdate=it,H.spotLights.needsUpdate=it,H.spotLightShadows.needsUpdate=it,H.rectAreaLights.needsUpdate=it,H.hemisphereLights.needsUpdate=it}function y0(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(H,it,vt){let pt=lt.get(H);if(pt.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1)pt.__useRenderToTexture=!1;lt.get(H.texture).__webglTexture=it,lt.get(H.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:vt,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,it){let vt=lt.get(H);vt.__webglFramebuffer=it,vt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(H,it=0,vt=0){M=H,E=it,T=vt;let pt=null,mt=!1,zt=!1;if(H){let kt=lt.get(H);if(kt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(q.FRAMEBUFFER,kt.__webglFramebuffer),L.copy(H.viewport),F.copy(H.scissor),B=H.scissorTest,ot.viewport(L),ot.scissor(F),ot.setScissorTest(B),S=-1;return}else if(kt.__webglFramebuffer===void 0)Rt.setupRenderTarget(H);else if(kt.__hasExternalTextures)Rt.rebindTextures(H,lt.get(H.texture).__webglTexture,lt.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let ge=H.depthTexture;if(kt.__boundDepthTexture!==ge){if(ge!==null&&lt.has(ge)&&(H.width!==ge.image.width||H.height!==ge.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(H)}}let qt=H.texture;if(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)zt=!0;let ce=lt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget){if(Array.isArray(ce[it]))pt=ce[it][vt];else pt=ce[it];mt=!0}else if(H.samples>0&&Rt.useMultisampledRTT(H)===!1)pt=lt.get(H).__webglMultisampledFramebuffer;else if(Array.isArray(ce))pt=ce[vt];else pt=ce;L.copy(H.viewport),F.copy(H.scissor),B=H.scissorTest}else L.copy(ct).multiplyScalar(j).round(),F.copy(tt).multiplyScalar(j).round(),B=K;if(vt!==0)pt=N;if(ot.bindFramebuffer(q.FRAMEBUFFER,pt))ot.drawBuffers(H,pt);if(ot.viewport(L),ot.scissor(F),ot.setScissorTest(B),mt){let kt=lt.get(H.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+it,kt.__webglTexture,vt)}else if(zt){let kt=it;for(let qt=0;qt<H.textures.length;qt++){let ce=lt.get(H.textures[qt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+qt,ce.__webglTexture,vt,kt)}}else if(H!==null&&vt!==0){let kt=lt.get(H.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,kt.__webglTexture,vt)}S=-1};function iu(H){let it=lt.get(H);if(it.__readFormat!==H.format||it.__readType!==H.type)it.__readFormat=H.format,it.__readType=H.type,it.__formatReadable=at.textureFormatReadable(H.format),it.__typeReadable=at.textureTypeReadable(H.type);return it}if(this.readRenderTargetPixels=function(H,it,vt,pt,mt,zt,jt,kt=0){if(!(H&&H.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=lt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&jt!==void 0)qt=qt[jt];if(Array.isArray(qt))qt=qt[0];if(qt){let ce=ot.getBoundFramebuffer(q.READ_FRAMEBUFFER);ot.bindFramebuffer(q.READ_FRAMEBUFFER,qt);try{let ge=H.textures[kt],{format:De,type:te}=ge;if(H.textures.length>1)q.readBuffer(q.COLOR_ATTACHMENT0+kt);let Ce=iu(ge);if(Ce.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(it>=0&&it<=H.width-pt&&(vt>=0&&vt<=H.height-mt))q.readPixels(it,vt,pt,mt,At.convert(De),At.convert(te),zt)}finally{ot.bindFramebuffer(q.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(H,it,vt,pt,mt,zt,jt,kt=0){if(!(H&&H.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=lt.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&jt!==void 0)qt=qt[jt];if(Array.isArray(qt))qt=qt[0];if(qt)if(it>=0&&it<=H.width-pt&&(vt>=0&&vt<=H.height-mt)){let ce=ot.getBoundFramebuffer(q.READ_FRAMEBUFFER);ot.bindFramebuffer(q.READ_FRAMEBUFFER,qt);let ge=H.textures[kt],{format:De,type:te}=ge;if(H.textures.length>1)q.readBuffer(q.COLOR_ATTACHMENT0+kt);let Ce=iu(ge);if(Ce.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,sn),q.bufferData(q.PIXEL_PACK_BUFFER,zt.byteLength,q.STREAM_READ),q.readPixels(it,vt,pt,mt,At.convert(De),At.convert(te),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(q.READ_FRAMEBUFFER,ce);let Ye=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await kd(q,Ye,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,sn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,zt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(sn),q.deleteSync(Ye),zt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,it=null,vt=0){let pt=Math.pow(2,-vt),mt=Math.floor(H.image.width*pt),zt=Math.floor(H.image.height*pt),jt=it!==null?it.x:0,kt=it!==null?it.y:0;Rt.setTexture2D(H,0),ot.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,vt,0,0,jt,kt,mt,zt),ot.unbindTexture()},this.copyTextureToTexture=function(H,it,vt=null,pt=null,mt=0,zt=0){let jt,kt,qt,ce,ge,De,te,Ce,sn,Ye=H.isCompressedTexture?H.mipmaps[zt]:H.image;if(vt!==null)jt=vt.max.x-vt.min.x,kt=vt.max.y-vt.min.y,qt=vt.isBox3?vt.max.z-vt.min.z:1,ce=vt.min.x,ge=vt.min.y,De=vt.isBox3?vt.min.z:0;else{let ze=Math.pow(2,-mt);if(jt=Math.floor(H.width*ze),kt=Math.floor(H.height*ze),H.isDataArrayTexture)qt=Ye.depth;else if(H.isData3DTexture)qt=Math.floor(Ye.depth*ze);else qt=1;ce=0,ge=0,De=0}if(pt!==null)te=pt.x,Ce=pt.y,sn=pt.z;else te=0,Ce=0,sn=0;let Ke=At.convert(it.format),Pn=At.convert(it.type),Yt;if(it.isData3DTexture)Rt.setTexture3D(it,0),Yt=q.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)Rt.setTexture2DArray(it,0),Yt=q.TEXTURE_2D_ARRAY;else Rt.setTexture2D(it,0),Yt=q.TEXTURE_2D;ot.activeTexture(q.TEXTURE0),ot.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,it.flipY),ot.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),ot.pixelStorei(q.UNPACK_ALIGNMENT,it.unpackAlignment);let On=ot.getParameter(q.UNPACK_ROW_LENGTH),Oe=ot.getParameter(q.UNPACK_IMAGE_HEIGHT),Ts=ot.getParameter(q.UNPACK_SKIP_PIXELS),Ln=ot.getParameter(q.UNPACK_SKIP_ROWS),mo=ot.getParameter(q.UNPACK_SKIP_IMAGES);ot.pixelStorei(q.UNPACK_ROW_LENGTH,Ye.width),ot.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ye.height),ot.pixelStorei(q.UNPACK_SKIP_PIXELS,ce),ot.pixelStorei(q.UNPACK_SKIP_ROWS,ge),ot.pixelStorei(q.UNPACK_SKIP_IMAGES,De);let rs=H.isDataArrayTexture||H.isData3DTexture,As=it.isDataArrayTexture||it.isData3DTexture;if(H.isDepthTexture){let ze=lt.get(H),Mn=lt.get(it),bi=lt.get(ze.__renderTarget),Je=lt.get(Mn.__renderTarget);ot.bindFramebuffer(q.READ_FRAMEBUFFER,bi.__webglFramebuffer),ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let gn=0;gn<qt;gn++){if(rs)q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,lt.get(H).__webglTexture,mt,De+gn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,lt.get(it).__webglTexture,zt,sn+gn);q.blitFramebuffer(ce,ge,ce+jt,ge+kt,te,Ce,te+jt,Ce+kt,q.DEPTH_BUFFER_BIT,q.NEAREST)}ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(mt!==0||H.isRenderTargetTexture||lt.has(H)){let ze=lt.get(H),Mn=lt.get(it);ot.bindFramebuffer(q.READ_FRAMEBUFFER,D),ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,z);for(let bi=0;bi<qt;bi++){if(rs)q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ze.__webglTexture,mt,De+bi);else q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ze.__webglTexture,mt);if(As)q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Mn.__webglTexture,zt,sn+bi);else q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Mn.__webglTexture,zt);if(mt!==0)q.blitFramebuffer(ce,ge,ce+jt,ge+kt,te,Ce,te+jt,Ce+kt,q.COLOR_BUFFER_BIT,q.NEAREST);else if(As)q.copyTexSubImage3D(Yt,zt,te,Ce,sn+bi,ce,ge,jt,kt);else q.copyTexSubImage2D(Yt,zt,te,Ce,ce,ge,jt,kt)}ot.bindFramebuffer(q.READ_FRAMEBUFFER,null),ot.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(As)if(H.isDataTexture||H.isData3DTexture)q.texSubImage3D(Yt,zt,te,Ce,sn,jt,kt,qt,Ke,Pn,Ye.data);else if(it.isCompressedArrayTexture)q.compressedTexSubImage3D(Yt,zt,te,Ce,sn,Ye.width,Ye.height,qt,Ke,Ye.data);else q.texSubImage3D(Yt,zt,te,Ce,sn,jt,kt,qt,Ke,Pn,Ye);else if(H.isDataTexture)q.texSubImage2D(q.TEXTURE_2D,zt,te,Ce,jt,kt,Ke,Pn,Ye.data);else if(H.isCompressedTexture)q.compressedTexSubImage2D(q.TEXTURE_2D,zt,te,Ce,Ye.width,Ye.height,Ke,Ye.data);else q.texSubImage2D(q.TEXTURE_2D,zt,te,Ce,jt,kt,Ke,Pn,Ye);if(ot.pixelStorei(q.UNPACK_ROW_LENGTH,On),ot.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Oe),ot.pixelStorei(q.UNPACK_SKIP_PIXELS,Ts),ot.pixelStorei(q.UNPACK_SKIP_ROWS,Ln),ot.pixelStorei(q.UNPACK_SKIP_IMAGES,mo),zt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0)q.generateMipmap(Yt);ot.unbindTexture()},this.initRenderTarget=function(H){if(lt.get(H).__webglFramebuffer===void 0)Rt.setupRenderTarget(H)},this.initTexture=function(H){if(H.isCubeTexture)Rt.setTextureCube(H,0);else if(H.isData3DTexture)Rt.setTexture3D(H,0);else if(H.isDataArrayTexture||H.isCompressedArrayTexture)Rt.setTexture2DArray(H,0);else Rt.setTexture2D(H,0);ot.unbindTexture()},this.resetState=function(){E=0,T=0,M=null,ot.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}}var Y={},Et=(t,e,n)=>Math.max(e,Math.min(n,t)),Ot=(t,e,n)=>t+(e-t)*n,jn=(t,e,n)=>{let i=Et((n-t)/(e-t),0,1);return i*i*(3-2*i)},qe=(t)=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function ie(t,e){let{NX:n,NZ:i,region:s}=Y.map,a=Y.H,r=Et((t-s.x0)/(s.x1-s.x0)*(n-1),0,n-1.001),o=Et((e-s.z0)/(s.z1-s.z0)*(i-1),0,i-1.001),f=r|0,h=o|0,c=r-f,u=o-h,l=h*n+f,g=a[l],p=a[l+1],v=a[l+n],d=a[l+n+1];return c+u<1?g+(p-g)*c+(v-g)*u:d+(v-d)*(1-c)+(p-d)*(1-u)}class Xe{constructor(t={}){this.p=[],this.n=[],this.c=[],this.i=[],this.x={},this.size=t;for(let e in t)this.x[e]=[];this.col=[1,1,1],this.cur={}}get count(){return this.p.length/3}v(t,e,n,i,s,a,r){this.p.push(t,e,n),this.n.push(i,s,a),this.c.push(this.col[0],this.col[1],this.col[2]);for(let o in this.size){let f=r&&r[o]||this.cur[o];for(let h=0;h<this.size[o];h++)this.x[o].push(f?f[h]:0)}return this.p.length/3-1}quad(t,e,n,i,s){let a=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],f=i[0]-t[0],h=i[1]-t[1],c=i[2]-t[2],u=r*c-o*h,l=o*f-a*c,g=a*h-r*f,p=Math.hypot(u,l,g)||1;u/=p,l/=p,g/=p;let v=this.count;return[t,e,n,i].forEach((d,m)=>this.v(d[0],d[1],d[2],u,l,g,s&&s[m])),this.i.push(v,v+1,v+2,v,v+2,v+3),this}tri(t,e,n,i){let s=e[0]-t[0],a=e[1]-t[1],r=e[2]-t[2],o=n[0]-t[0],f=n[1]-t[1],h=n[2]-t[2],c=a*h-r*f,u=r*o-s*h,l=s*f-a*o,g=Math.hypot(c,u,l)||1;c/=g,u/=g,l/=g;let p=this.count;return[t,e,n].forEach((v,d)=>this.v(v[0],v[1],v[2],c,u,l,i&&i[d])),this.i.push(p,p+1,p+2),this}box(t,e,n,i,s,a,r=0,o=!1){let f=Math.cos(r),h=Math.sin(r),c=(p,v,d)=>[t+p*f-v*h,e+d,n+p*h+v*f],u=i/2,l=a/2,g=[c(-u,-l,0),c(u,-l,0),c(u,l,0),c(-u,l,0),c(-u,-l,s),c(u,-l,s),c(u,l,s),c(-u,l,s)];if(this.quad(g[3],g[2],g[6],g[7]),this.quad(g[1],g[0],g[4],g[5]),this.quad(g[2],g[1],g[5],g[6]),this.quad(g[0],g[3],g[7],g[4]),this.quad(g[7],g[6],g[5],g[4]),o)this.quad(g[0],g[1],g[2],g[3]);return this}bar(t,e,n=0.05,i=n){let s=new st(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=new st(0,1,0);if(Math.abs(s.y)>0.95)a.set(1,0,0);let r=new st().crossVectors(s,a).normalize(),o=new st().crossVectors(r,s),f=(c,u,l,g)=>[c[0]+r.x*u*g+o.x*l*g,c[1]+r.y*u*g+o.y*l*g,c[2]+r.z*u*g+o.z*l*g],h=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let c=0;c<4;c++){let[u,l]=h[c],[g,p]=h[(c+1)%4];this.quad(f(e,u,l,i),f(e,g,p,i),f(t,g,p,n),f(t,u,l,n))}return this}cyl(t,e,n,i,s,a=10,r=i,o=!0){let f=this.count;for(let h=0;h<=a;h++){let c=h/a*Math.PI*2,u=Math.cos(c),l=Math.sin(c);this.v(t+u*i,e,n+l*i,u,0,l),this.v(t+u*r,e+s,n+l*r,u,0,l)}for(let h=0;h<a;h++){let c=f+h*2;this.i.push(c,c+1,c+2,c+1,c+3,c+2)}if(o){let h=this.v(t,e+s,n,0,1,0),c=this.count;for(let u=0;u<=a;u++){let l=u/a*Math.PI*2;this.v(t+Math.cos(l)*r,e+s,n+Math.sin(l)*r,0,1,0)}for(let u=0;u<a;u++)this.i.push(h,c+u+1,c+u)}return this}geo(){let t=new ye;t.setAttribute("position",new Qt(this.p,3)),t.setAttribute("normal",new Qt(this.n,3)),t.setAttribute("color",new Qt(this.c,3));for(let e in this.size)t.setAttribute(e,new Qt(this.x[e],this.size[e]));return t.setIndex(this.count>65535?new Oa(this.i,1):new ka(this.i,1)),t.computeBoundingSphere(),t}}var Vr=(t,e,n)=>{let i=(s)=>s<=0.04045?s/12.92:((s+0.055)/1.055)**2.4;return[i(t/255),i(e/255),i(n/255)]},Jt=(t)=>Vr(t>>16&255,t>>8&255,t&255),Ti=(t,e,n)=>{let i=!1;for(let s=0,a=n.length-1;s<n.length;a=s++)if(n[s][1]>e!==n[a][1]>e&&t<(n[a][0]-n[s][0])*(e-n[s][1])/(n[a][1]-n[s][1])+n[s][0])i=!i;return i},he={uTime:{value:0},uNight:{value:0},uPhoto:{value:0},tLight:{value:null},uLR:{value:new Le(0,0,1,1)},uCam:{value:new st}};function An(t,e,n,i={}){let s=document.createElement("canvas");s.width=t,s.height=e,n(s.getContext("2d"),t,e);let a=new xs(s);return a.colorSpace=Vn,a.anisotropy=8,Object.assign(a,i),a}var p_=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}`,dn={uSun:{value:new st(0,1,0)},uZen:{value:new $t},uHor:{value:new $t},uGlow:{value:new $t},uSunC:{value:new $t},uCloud:{value:0.5},uStar:{value:0},uTime:he.uTime,uDisk:{value:1},uGray:{value:0}},Vp=new Zn({side:Nn,depthWrite:!1,depthTest:!1,uniforms:dn,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:p_+`
varying vec3 vD;uniform vec3 uSun,uZen,uHor,uGlow,uSunC;uniform float uCloud,uTime,uStar,uDisk,uGray;
void main(){vec3 d=normalize(vD);float y=max(d.y,0.);float mu=dot(d,uSun);
 vec3 c=mix(uHor,uZen,1.-exp(-y*3.6));c+=uGlow*(pow(max(mu,0.),6.)*.35+pow(max(mu,0.),48.)*.7)*exp(-y*1.6);
 if(d.y>.015){vec2 q=d.xz/(d.y+.12);vec2 w=vec2(uTime*.0025,uTime*.0012);float n=fbm(q*1.15+w+fbm(q*.6)*.9);float m=smoothstep(1.-uCloud*.62,1.12-uCloud*.36,n+.12);
  float n2=fbm(q*1.15+w+uSun.xz*.16+fbm(q*.6)*.9);float lit=clamp(.55+(n-n2)*2.6,0.,1.);vec3 cc=mix(uHor*.72+uZen*.18,uSunC*.92+uHor*.25,lit);cc+=uGlow*pow(max(mu,0.),10.)*.5;
  float ci=smoothstep(.5,.95,fbm(vec2(q.x*.5,q.y*2.1)+w*.5))*.28;c=mix(c,uSunC*.55+uHor*.5,ci*smoothstep(.02,.3,d.y));c=mix(c,cc,m*smoothstep(.015,.16,d.y)*.93);}
 if(uStar>0.&&d.y>0.){vec2 s=vec2(atan(d.z,d.x)*90.,d.y*140.);float r=h21(floor(s));float g=length(fract(s)-.5);c+=uStar*step(.985,r)*smoothstep(.22,.0,g)*(.4+.6*h21(floor(s)+7.))*smoothstep(0.,.3,d.y);}
 c+=uSunC*uDisk*smoothstep(.99985,.99995,mu)*18.;
 if(uGray>0.){float l=dot(c,vec3(.25,.65,.10));c=mix(c,l*vec3(1.03,1.,.97),uGray);}
 gl_FragColor=vec4(c,1.);}`}),ja=new se(new zr(1,48,32),Vp);ja.frustumCulled=!1;ja.renderOrder=-10;var on=new Or(16777215,3);on.castShadow=!0;on.shadow.mapSize.set(4096,4096);on.shadow.bias=-0.0004;on.shadow.radius=2.2;var Rn=new Or(16777215,0);Rn.castShadow=!0;Rn.shadow.mapSize.set(4096,4096);Rn.shadow.bias=-0.0006;Rn.shadow.normalBias=1.1;Rn.shadow.radius=1.3;Rn.shadow.autoUpdate=!1;{let e=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;if(!e.test(fe.lights_fragment_begin))console.error("light chunk changed");fe.lights_fragment_begin=fe.lights_fragment_begin.replace(e,`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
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
#endif`);let n="spotLight = spotLights[ i ];",i=fe.lights_fragment_begin.indexOf(n),s=fe.lights_fragment_begin.indexOf("RE_Direct( directLight",i);if(i<0||s<0)console.error("light chunk changed");else fe.lights_fragment_begin=fe.lights_fragment_begin.slice(0,s)+"if ( directLight.visible ) "+fe.lights_fragment_begin.slice(s)}var Rc=new pc(16777215,8947848,0),Hp,Gp,Wp="",hf=new Hs,ff=new se(ja.geometry,Vp);ff.scale.setScalar(50);ff.frustumCulled=!1;hf.add(ff);var uf=new se(new Vs(60,24).rotateX(-Math.PI/2),new wi({color:7829367}));uf.position.y=-1.2;hf.add(uf);var Ve={hour:9.6,cloud:0.42,fogC:new $t,sunDir:new st,day:1},Ze=(t,e,n)=>new $t(t,e,n),Tc=[[-14,Ze(0.007,0.012,0.03),Ze(0.04,0.042,0.058),Ze(0,0,0),Ze(0.02,0.03,0.06)],[-6,Ze(0.018,0.032,0.085),Ze(0.11,0.085,0.1),Ze(0.18,0.06,0.03),Ze(0.1,0.08,0.1)],[0,Ze(0.075,0.14,0.32),Ze(0.58,0.34,0.22),Ze(0.95,0.32,0.08),Ze(1,0.42,0.18)],[7,Ze(0.11,0.23,0.53),Ze(0.68,0.56,0.45),Ze(0.75,0.38,0.14),Ze(1.2,0.82,0.5)],[22,Ze(0.1,0.245,0.62),Ze(0.6,0.7,0.8),Ze(0.38,0.28,0.16),Ze(1.25,1.12,0.94)],[60,Ze(0.085,0.23,0.62),Ze(0.56,0.69,0.84),Ze(0.28,0.24,0.18),Ze(1.25,1.2,1.1)]];function df(t,e,n,i=Ve.cloud){Ve.hour=n,Ve.cloud=i;let s=35.9*Math.PI/180,a=-4*Math.PI/180,r=(n-11.68)*15*Math.PI/180,o=Math.sin(s)*Math.sin(a)+Math.cos(s)*Math.cos(a)*Math.cos(r),f=-Math.cos(a)*Math.sin(r),h=Math.cos(s)*Math.sin(a)-Math.sin(s)*Math.cos(a)*Math.cos(r),c=Math.asin(o)*180/Math.PI;Ve.sunDir.set(f,o,-h).normalize(),Ve.el=c;let u=0;while(u<Tc.length-2&&c>Tc[u+1][0])u++;let l=Tc[u],g=Tc[u+1],p=Et((c-l[0])/(g[0]-l[0]),0,1),v=(y)=>l[y].clone().lerp(g[y],p);dn.uSun.value.copy(Ve.sunDir),dn.uZen.value.copy(v(1)),dn.uHor.value.copy(v(2)),dn.uGlow.value.copy(v(3)),dn.uSunC.value.copy(v(4)),dn.uCloud.value=i;let d=i>0.7?(i-0.7)/0.3:0;if(d){let y=Ze(0.46,0.5,0.55).multiplyScalar(jn(-8,20,c));dn.uZen.value.lerp(y,d*0.8),dn.uHor.value.lerp(y.clone().multiplyScalar(1.25),d*0.7)}dn.uStar.value=jn(-5,-11,c)*0.8;let m=jn(4,-5,c);he.uNight.value=m,Ve.day=1-m;let x=jn(-1.5,9,c);if(on.color.setRGB(1,Ot(0.55,0.955,jn(0,24,c)),Ot(0.26,0.87,jn(0,28,c))),on.intensity=5*x*(1-d*0.72),c<-3)Ve.sunDir.set(-0.35,0.8,0.45).normalize(),on.color.setRGB(0.55,0.68,1),on.intensity=0.34*m;Rc.color.copy(dn.uZen.value).lerp(dn.uHor.value,0.5),Rc.groundColor.setRGB(0.2,0.19,0.17),Rc.intensity=0.16+m*0.5;{let y=Rn.shadow.camera;y.left=y.bottom=-2050,y.right=y.top=2050,y.near=10,y.far=5200,y.updateProjectionMatrix(),Rn.target.position.set(90,0,55),Rn.position.copy(Rn.target.position).addScaledVector(Ve.sunDir,2600),Rn.updateMatrixWorld(),Rn.target.updateMatrixWorld(),Rn.shadow.needsUpdate=!0}Ve.fogC.copy(dn.uHor.value).lerp(dn.uZen.value,0.06);let _=n.toFixed(2)+i.toFixed(2);if(_!==Wp){Wp=_,uf.material.color.setRGB(0.3,0.3,0.28).multiplyScalar(0.1+x*0.9),dn.uDisk.value=0,dn.uGray.value=0.52*(1-m),Hp||=new qa(t);let y=Hp.fromScene(hf,0,0.1,100);dn.uDisk.value=1,dn.uGray.value=0,e.environment=y.texture,Gp?.dispose(),Gp=y,e.environmentIntensity=1.02}}function qp(t){t.add(ja,on,on.target,Rn,Rn.target,Rc)}var cf=new st,Ac=new st,lf=new st;function Xp(t,e){let n=on.shadow.camera;if(e=Math.pow(1.18,Math.round(Math.log(e)/Math.log(1.18))),n.right!==e)n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=10,n.far=2600,n.updateProjectionMatrix(),on.shadow.normalBias=e*0.0011,on.shadow.bias=-(0.07+e*0.0008)/2590;let i=e*2/on.shadow.mapSize.x;Ac.crossVectors(on.up,Ve.sunDir).normalize(),lf.crossVectors(Ve.sunDir,Ac);let s=Math.round(t.dot(Ac)/i)*i,a=Math.round(t.dot(lf)/i)*i,r=t.dot(Ve.sunDir);cf.copy(Ac).multiplyScalar(s).addScaledVector(lf,a).addScaledVector(Ve.sunDir,r),on.target.position.copy(cf),on.position.copy(cf).addScaledVector(Ve.sunDir,1300),on.target.updateMatrixWorld(),on.updateMatrixWorld()}var m_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",pf=new se(new Ei(2,2));pf.frustumCulled=!1;var Kp=new Hs;Kp.add(pf);var g_=new Ga(-1,1,1,-1,0,1),qr=(t,e)=>new Zn({vertexShader:m_,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});class mf{constructor(t){this.r=t,this.samples=4,this.ao=!0;let e=(n={})=>new qn(4,4,{type:Fn,...n});this.main=e({samples:this.samples}),this.main.depthTexture=new Fi(4,4,Ni),this.aoA=new qn(4,4,{format:an}),this.aoB=this.aoA.clone(),this.bl=[0,1,2,3,4].map(()=>e()),this.bu=[0,1,2,3].map(()=>e()),this.mAO=qr(`varying vec2 v;uniform sampler2D tD;uniform vec2 uPx;uniform vec4 uP;uniform mat4 uIP;
float lz(vec2 p){float d=texture2D(tD,p).r;float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 vp(vec2 p){p=(floor(p/uPx)+.5)*uPx;float z=lz(p);return vec3((p*2.-1.)*uP.zw*z,-z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float d=texture2D(tD,v).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec2 c=v+uPx*.25;vec3 P=vp(c);
 vec3 r=vp(c+vec2(uPx.x,0.))-P,l=P-vp(c-vec2(uPx.x,0.)),u=vp(c+vec2(0.,uPx.y))-P,b=P-vp(c-vec2(0.,uPx.y));
 vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
 float R=clamp(.5+(-P.z)*.022,.5,16.);float sr=R/(-P.z)/uP.w*.5;sr=clamp(sr,uPx.y*3.,.22);float ph=ign(gl_FragCoord.xy)*6.2831,s=0.;const int K=14;
 for(int i=0;i<K;i++){float t=(float(i)+.5)/float(K);float a=ph+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*sr*sqrt(t);o.x*=uP.w/uP.z;vec3 q=vp(c+o)-P;float L=length(q);s+=max(0.,dot(q,N)/(L+1e-4)-.09)*smoothstep(R*1.6,R*.35,L);}
 gl_FragColor=vec4(vec3(clamp(1.-s/float(K)*1.9,0.,1.)),1.);}`,{tD:{value:null},uPx:{value:new Kt},uP:{value:new Le},uIP:{value:new Te}}),this.mBlur=qr(`varying vec2 v;uniform sampler2D tA,tD;uniform vec2 uPx;uniform vec4 uP;float lz(vec2 p){float z=texture2D(tD,p).r*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
void main(){float z=lz(v),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 o=(vec2(i,j)+.5)*uPx;float q=lz(v+o);float k=exp(-abs(q-z)/(z*.012+.05));s+=texture2D(tA,v+o).r*k;w+=k;}gl_FragColor=vec4(vec3(s/max(w,1e-3)),1.);}`,{tA:{value:null},tD:{value:null},uPx:{value:new Kt},uP:{value:new Le}}),this.mDown=qr(`varying vec2 v;uniform sampler2D tA;uniform vec2 uPx;uniform float uT;vec3 f(vec2 o){vec3 c=min(texture2D(tA,v+o*uPx).rgb,vec3(30.));if(uT>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uT,uT*2.2,l);}return c;}
void main(){gl_FragColor=vec4((f(vec2(-1,-1))+f(vec2(1,-1))+f(vec2(-1,1))+f(vec2(1,1))+f(vec2(0.))*2.)/6.,1.);}`,{tA:{value:null},uPx:{value:new Kt},uT:{value:0}}),this.mUp=qr("varying vec2 v;uniform sampler2D tA,tB;uniform vec2 uPx;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tA,v+vec2(i,j)*uPx).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(c/16.+texture2D(tB,v).rgb,1.);}",{tA:{value:null},tB:{value:null},uPx:{value:new Kt}}),this.mFin=qr(`varying vec2 v;uniform sampler2D tC,tD,tA,tB;uniform vec4 uP;uniform vec3 uFog,uCamP,uSun,uGlow;uniform mat4 uIV;uniform float uExp,uBloom,uHaze,uAO,uT;
float lz(float d){float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(tC,v).rgb;float d=texture2D(tD,v).r;
 if(d<.99999){float z=lz(d);vec3 q=vec3((v*2.-1.)*uP.zw*z,-z);float L=length(q);c*=mix(1.,texture2D(tA,v).r,uAO*smoothstep(4500.,1500.,L));vec3 D=mat3(uIV)*(q/L);
  float H=140.,y0=uCamP.y,y1=uCamP.y+D.y*L;float dy=(y1-y0)/H;float k=abs(dy)>.001?(exp(-max(y0,0.)/H)-exp(-max(y1,0.)/H))/dy:exp(-max(y0,0.)/H);float f=1.-exp(-L*uHaze*(k*.9+.16));vec3 fc=uFog+uGlow*pow(max(dot(D,uSun),0.),8.)*.35;c=mix(c,fc,clamp(f,0.,1.));}
 c+=texture2D(tB,v).rgb*uBloom;c=aces(c*uExp);c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.16);vec2 w=v-.5;c*=1.-dot(w,w)*.30;
 c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*913.+uT)-.5)/255.;gl_FragColor=vec4(c,1.);}`,{tC:{value:null},tD:{value:null},tA:{value:null},tB:{value:null},uP:{value:new Le},uFog:{value:new $t},uGlow:dn.uGlow,uSun:dn.uSun,uCamP:{value:new st},uIV:{value:new Te},uExp:{value:1},uBloom:{value:0.05},uHaze:{value:0.0002},uAO:{value:0.72},uT:{value:0}}),this.white=new Kn(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e);let n=t>>1,i=e>>1;this.aoA.setSize(n,i),this.aoB.setSize(n,i),this.bl.forEach((s,a)=>s.setSize(Math.max(2,t>>a+1),Math.max(2,e>>a+1))),this.bu.forEach((s,a)=>s.setSize(Math.max(2,t>>a+1),Math.max(2,e>>a+1)))}pass(t,e){pf.material=t,this.r.setRenderTarget(e),this.r.render(Kp,g_)}render(t,e){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(t,e);let i=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let s=Math.tan(e.fov*Math.PI/360),a=[e.near,e.far,s*e.aspect,s],r=this.main.depthTexture;if(this.ao){let h=this.mAO.uniforms;h.tD.value=r,h.uPx.value.set(1/this.w,1/this.h),h.uP.value.set(...a),this.pass(this.mAO,this.aoA);let c=this.mBlur.uniforms;c.tA.value=this.aoA.texture,c.tD.value=r,c.uPx.value.set(2/this.w,2/this.h),c.uP.value.set(...a),this.pass(this.mBlur,this.aoB)}let o=this.main;this.bl.forEach((h,c)=>{let u=this.mDown.uniforms;u.tA.value=o.texture,u.uPx.value.set(1/o.width,1/o.height),u.uT.value=c?0:Ot(1.6,0.55,he.uNight.value),this.pass(this.mDown,h),o=h});for(let h=3;h>=0;h--){let c=this.mUp.uniforms;c.tA.value=o.texture,c.tB.value=this.bl[h].texture,c.uPx.value.set(1/o.width,1/o.height),this.pass(this.mUp,this.bu[h]),o=this.bu[h]}let f=this.mFin.uniforms;f.tC.value=this.main.texture,f.tD.value=r,f.tA.value=this.ao?this.aoB.texture:this.white,f.tB.value=o.texture,f.uP.value.set(...a),f.uFog.value.copy(Ve.fogC),f.uCamP.value.copy(e.position),f.uIV.value.copy(e.matrixWorld),f.uExp.value=Ot(1.04,2.1,he.uNight.value)*(1+0.34*jn(16,2,Ve.el)*(1-he.uNight.value)),f.uBloom.value=Ot(0.035,0.12,he.uNight.value),f.uHaze.value=0.00021+Math.max(0,Ve.cloud-0.6)*0.0011,f.uT.value=he.uTime.value%10,this.pass(this.mFin,null),n.shadowMap.autoUpdate=i}}var Ya=`
float h21(vec2 p){p=mod(p,509.);p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;function jp(t,e){let{region:n,NX:i,NZ:s}=Y.map,a=Y.H,r=n.x1-n.x0,o=n.z1-n.z0,f=new We;t.add(f);let h=Y.trench,c=Array.from({length:13},(N,D)=>new Kt(...(h?h.pts[Math.min(D,h.cut)]:[1e6,1e6]).slice(0,2))),u=e.g.map((N,D)=>{let z=new ve({map:N,roughness:0.95,metalness:0});return z.customProgramCacheKey=()=>"ground"+D,z.onBeforeCompile=(E)=>{Object.assign(E.uniforms,{tPaint:{value:e.paint},tMask:{value:e.mask},uR:{value:new Le(n.x0,n.z0,r,o)},uT:{value:c},tD:{value:e.gd},tDn:{value:e.gn}},he),E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tPaint,tMask;uniform vec4 uR;uniform float uTime,uPhoto,uNight;uniform highp sampler2DArray tD,tDn;float gWater,gRough,gRoad;vec2 gN;uniform vec2 uT[13];uniform sampler2D tLight;
`+Ya).replace("#include <map_fragment>",`
${D===3&&h?`if(vW.x>380.&&vW.x<520.&&vW.z>630.&&vW.z<835.&&uPhoto<.5){for(int i=${h.from};i<12;i++){vec2 a=uT[i],e=uT[i+1]-a,w=vW.xz-a;float t=dot(w,e)/dot(e,e);if(t>=0.&&t<=1.&&abs(w.x*e.y-w.y*e.x)/length(e)<${(h.half+0.3).toFixed(2)})discard;}}`:""}
${D===0?"if(length((vW.xz-vec2(-620.5,-566.))/vec2(117.,114.))<1.&&uPhoto<.5)discard;":""}
vec2 q=vW.xz,guv=(q-uR.xy)/uR.zw;float dist=length(vViewPosition);vec3 b=texture2D(map,vMapUv).rgb;vec4 ms=texture2D(tMask,guv);
float sd=(ms.r*255.-128.)/127.*8.;gWater=smoothstep(.45,.6,ms.b)*(1.-uPhoto);b*=vec3(1.10,1.02,.86);float veg=ms.g;gRoad=smoothstep(-.25,.25,sd);
float nr=smoothstep(260.,40.,dist)*(1.-uPhoto),n2=smoothstep(45.,6.,dist)*(1.-uPhoto);
{float l=dot(b,vec3(.3,.59,.11)),bu=smoothstep(.25,.6,(b.b-b.r)/max(l,.02))*nr*(1.-gWater);vec3 bq=vec3(min(l,.3));b=mix(b,bq,bu);veg*=1.-bu;} // 青い屋根や車の色を地面に残さない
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
else gN=vec2(-dN.x,dN.y);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=(diffuseColor.rgb+.02)*texture2D(tLight,(vW.xz-uR.xy)/uR.zw).rgb*uNight*1.9;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(-gN.x,0.,-gN.y,0.)).xyz);")},z}),l=10,g=(i-1)/l,p=(s-1)/l,v=r/(i-1),d=o/(s-1),m=(N,D)=>{let z=a[D*i+Math.max(0,N-1)],E=a[D*i+Math.min(i-1,N+1)],T=a[Math.max(0,D-1)*i+N],M=a[Math.min(s-1,D+1)*i+N],S=(z-E)/(2*v),R=(T-M)/(2*d),L=Math.hypot(S,1,R);return[S/L,1/L,R/L]};for(let N=0;N<l;N++)for(let D=0;D<l;D++){let z=D*g,E=N*p,T=[],M=[],S=[],R=[],L=D<l/2?0:1,F=N<l/2?0:1,B=g+1;for(let W=0;W<=p;W++)for(let X=0;X<=g;X++){let j=z+X,et=E+W;T.push(n.x0+j*v,a[et*i+j],n.z0+et*d),M.push(...m(j,et)),S.push(j/(i-1)*2-L,et/(s-1)*2-F)}for(let W=0;W<p;W++)for(let X=0;X<g;X++){let j=W*B+X;R.push(j,j+B,j+1,j+1,j+B,j+B+1)}let U=new ye;U.setAttribute("position",new Qt(T,3)),U.setAttribute("normal",new Qt(M,3)),U.setAttribute("uv",new Qt(S,2)),U.setIndex(R);let V=new se(U,u[F*2+L]);V.receiveShadow=!0,V.matrixAutoUpdate=!1,f.add(V)}let x=Y.far,_=x.N,y=[],w=[],C=[],b=Y.farH;for(let N=0;N<_;N++)for(let D=0;D<_;D++){let z=x.x0+(x.x1-x.x0)*D/(_-1),E=x.z0+(x.z1-x.z0)*N/(_-1),T=z>n.x0-160&&z<n.x1+160&&E>n.z0-160&&E<n.z1+160;y.push(z,T?ie(z,E)-(z>n.x0&&z<n.x1&&E>n.z0&&E<n.z1?9:0.6):b[N*_+D]/100,E),w.push(D/(_-1),N/(_-1))}for(let N=0;N<_-1;N++)for(let D=0;D<_-1;D++){let z=N*_+D;C.push(z,z+_,z+1,z+1,z+_,z+_+1)}let A=new ye;A.setAttribute("position",new Qt(y,3)),A.setAttribute("uv",new Qt(w,2)),A.setIndex(C),A.computeVertexNormals();let I=new ve({map:e.far,roughness:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4});I.onBeforeCompile=(N)=>{Object.assign(N.uniforms,he),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uNight;`+Ya).replace("#include <emissivemap_fragment>","if(uNight>0.){float ds=length(vViewPosition),k=max(1.,ds/1500.);vec2 a=vW.xz/22.,c=floor(a),f=fract(a)-.5-(vec2(h21(c+3.),h21(c+8.))-.5)*.6;float town=smoothstep(.10,.30,dot(diffuseColor.rgb,vec3(.33)))*(.3+vn(vW.xz/260.));float on=step(1.-.42*town,h21(c));float px=length(fwidth(a));totalEmissiveRadiance+=mix(vec3(1.,.70,.40),vec3(.85,.92,1.),step(.7,h21(c+5.)))*on*smoothstep(.10+px,.02,length(f))*uNight*3.2*min(1.,.09/max(px,.01));}").replace("#include <map_fragment>",`if(vW.x>${(n.x0+1).toFixed(1)}&&vW.x<${(n.x1-1).toFixed(1)}&&vW.z>${(n.z0+1).toFixed(1)}&&vW.z<${(n.z1-1).toFixed(1)})discard;
#include <map_fragment>`)};let k=new se(A,I);f.add(k);let P=new se(new Ur(6500,42000,48).rotateX(-Math.PI/2),new ve({color:6056536,roughness:1}));return P.position.y=-11,f.add(P),f}function Yp(t){let e=Y.marks,n=e.length/5,s=new Map,a=[0.66,0.66,0.64],r=[0.36,0.355,0.34],o=(c,u)=>{let l=Math.floor(c/300)+","+Math.floor(u/300),g=s.get(l);if(!g)s.set(l,g={x:(Math.floor(c/300)+0.5)*300,z:(Math.floor(u/300)+0.5)*300,p:[],n:[],c:[],i:[]});return g};for(let c=0;c<n;c++){let u=e[c*5]/20,l=e[c*5+1]/20,g=e[c*5+2]/20,p=e[c*5+3]/20,v=e[c*5+4]/100,d=Math.hypot(g-u,p-l);if(d<0.3)continue;let m=(g-u)/d,x=(p-l)/d,_=o((u+g)/2,(l+p)/2),y=Math.max(1,Math.ceil(d/3)),w=Math.abs(v)/2,C=v<0,b=C?0.15:0.022,A=(N,D,z,E,T,M,S)=>(_.p.push(N,D,z),_.n.push(E,T,M),_.c.push(...S),_.p.length/3-1),I=(N,D,z,E)=>_.i.push(N,D,z,N,z,E),k=C?r:a,P=null;for(let N=0;N<=y;N++){let D=d*N/y,z=u+m*D,E=l+x*D,T=z-x*w,M=E+m*w,S=z+x*w,R=E-m*w,L=ie(T,M),F=ie(S,R),B=[A(T,L+b,M,0,1,0,k),A(S,F+b,R,0,1,0,k)];if(C)B.push(A(T,L-0.05,M,-x,0,m,k),A(T,L+b,M,-x,0,m,k),A(S,F-0.05,R,x,0,-m,k),A(S,F+b,R,x,0,-m,k));if(P){if(I(P[0],B[0],B[1],P[1]),C)I(P[2],B[2],B[3],P[3]),I(B[4],P[4],P[5],B[5])}P=B}}let f=new ve({vertexColors:!0,roughness:0.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),h=[];f.onBeforeCompile=(c)=>{Object.assign(c.uniforms,he),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;`+Ya).replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;").replace("#include <color_fragment>",`#include <color_fragment>
float wr=vn(vW.xz*3.1)*.6+vn(vW.xz*17.)*.4;diffuseColor.rgb*=.72+.42*wr;`)};for(let c of s.values()){let u=new ye;u.setAttribute("position",new Qt(c.p,3)),u.setAttribute("normal",new Qt(c.n,3)),u.setAttribute("color",new Qt(c.c,3)),u.setIndex(c.i),u.computeBoundingSphere();let l=new se(u,f);l.receiveShadow=!0,l.matrixAutoUpdate=!1,t.add(l),h.push([l,c.x,c.z])}return(c)=>{for(let[u,l,g]of h)u.visible=he.uPhoto.value<0.5&&Math.hypot(c.position.x-l,c.position.y,c.position.z-g)<640}}function Jp(t){let e=Y.map.region,n=e.x1-e.x0,i=e.z1-e.z0,s=t?1024:2048,a=document.createElement("canvas");a.width=a.height=s;let r=a.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,s,s),r.globalCompositeOperation="lighter";let o=(p)=>(p-e.x0)/n*s,f=(p)=>(p-e.z0)/i*s,h=(p,v,d,[m,x,_],y)=>{let w=o(p),C=f(v),b=d/n*s,A=r.createRadialGradient(w,C,0,w,C,b);for(let[I,k]of[[0,1],[0.12,0.86],[0.3,0.46],[0.55,0.16],[0.8,0.04],[1,0]])A.addColorStop(I,`rgba(${m},${x},${_},${(k*y).toFixed(3)})`);r.fillStyle=A,r.fillRect(w-b,C-b,b*2,b*2)},c=[255,205,140],u=[225,236,255];for(let p of Y.lamps)h(p[0],p[2],p[4]>0.8?30:15,p[4]>0.8?c:u,p[4]>0.8?0.62:0.34);for(let p of Y.map.poi)if(/convenience|supermarket|restaurant|fast_food|cafe|fuel|car|clothes|mall|bank|pharmacy|chemist|doityourself|electronics/.test(p[3]||""))h(p[1],p[2],/convenience|fuel|supermarket/.test(p[3])?26:17,u,/convenience|fuel|supermarket/.test(p[3])?0.55:0.26);for(let[p,v,d,m]of[[258,455,46,0.5],[360,372,44,0.5],[300,470,40,0.5],[318,520,34,0.4],[-620,-440,60,0.4],[-500,-566,60,0.4],[-740,-566,60,0.4],[-620,-700,60,0.4]])h(p,v,d,u,m);((p,v,d,m,x,_,y)=>{for(let w=p;w<=d;w+=x)for(let C=v;C<=m;C+=x)if(!Y.hit(w,C))h(w,C,_,u,y)})(470,640,760,860,44,34,0.28);for(let p of Y.map.roads)if(/^motorway/.test(p.t)&&!p.b){let v=0;for(let d=1;d<p.p.length;d++){let m=p.p[d-1],x=p.p[d],_=Math.hypot(x[0]-m[0],x[1]-m[1]);if(v+=_,v>38)v=0,h(x[0],x[1],30,c,0.34)}}if(Y.tollB){let p=Y.tollB;for(let v of p.r)h(v[0],v[1],46,u,0.4);for(let v=0;v<p.r.length;v++){let d=p.r[v],m=p.r[(v+1)%p.r.length],x=Math.hypot(m[0]-d[0],m[1]-d[1]),_=Math.floor(x/16);for(let y=1;y<_;y++)h(Ot(d[0],m[0],y/_),Ot(d[1],m[1],y/_),30,u,0.5)}}let g=new xs(a);return g.flipY=!1,g.colorSpace=Wn,g.anisotropy=4,he.tLight.value=g,he.uLR.value.set(e.x0,e.z0,n,i),a}var zn=function(){var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(e):o(t),a,r=WebAssembly.instantiate(s,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){var x=new Uint8Array(m.length);for(var _=0;_<m.length;++_){var y=m.charCodeAt(_);x[_]=y>96?y-97:y>64?y-39:y+4}var w=0;for(var _=0;_<m.length;++_)x[w++]=x[_]<60?i[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,w)}function f(m,x,_,y,w,C,b){var A=m.exports.sbrk,I=y+3&-4,k=A(I*w),P=A(C.length),N=new Uint8Array(m.exports.memory.buffer);N.set(C,P);var D=x(k,y,w,P,C.length);if(D==0&&b)b(k,I,w);if(_.set(N.subarray(k,k+y*w)),A(k-A(0)),D!=0)throw Error("Malformed buffer data: "+D)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],l=0;function g(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(_){var y=_.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(m){var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+d.name+";"+f.toString()+d.toString(),_=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(_);for(var w=u.length;w<m;++w)u[w]=g(y);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function v(m,x,_,y,w){var C=u[0];for(var b=1;b<u.length;++b)if(u[b].pending<C.pending)C=u[b];return new Promise(function(A,I){var k=new Uint8Array(_),P=++l;C.pending+=m,C.requests[P]={resolve:A,reject:I},C.object.postMessage({id:P,count:m,size:x,source:k,mode:y,filter:w},[k.buffer])})}function d(m){var x=m.data;self.ready.then(function(_){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);f(_,_.exports[x.mode],y,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:r,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,_,y,w){f(a,a.exports.meshopt_decodeVertexBuffer,m,x,_,y,a.exports[h[w]])},decodeIndexBuffer:function(m,x,_,y){f(a,a.exports.meshopt_decodeIndexBuffer,m,x,_,y)},decodeIndexSequence:function(m,x,_,y){f(a,a.exports.meshopt_decodeIndexSequence,m,x,_,y)},decodeGltfBuffer:function(m,x,_,y,w,C){f(a,a.exports[c[w]],m,x,_,y,a.exports[h[C]])},decodeGltfBufferAsync:function(m,x,_,y,w){if(u.length>0)return v(m,x,_,c[y],h[w]);return r.then(function(){var C=new Uint8Array(m*x);return f(a,a.exports[c[y]],C,m,x,_,a.exports[h[w]]),C})}}}();function Cc(t){let n=An(512,512,(i,s)=>{let a=qe(t);i.clearRect(0,0,s,s);for(let r=0;r<3400;r++){let o=a()*6.283,f=Math.sqrt(a()),h=f*(196+34*Math.sin(o*5+t)),c=256+Math.cos(o)*h,u=256+Math.sin(o)*h,l=6+a()*7.5,g=Et(112+a()*120+(256-u)*0.12,60,255)|0;i.save(),i.translate(c,u),i.rotate(a()*6.283),i.fillStyle=`rgb(${g},${g},${g*0.84|0})`,i.beginPath(),i.ellipse(0,0,l,l*0.44,0,0,6.283),i.fill(),i.restore()}});return n.generateMipmaps=!0,n}function Zp(t,e,n,i){let s=qe(t),a=new Xe({uv:2}),r=new Xe({uv:2}),o=new st,f=new st,h=new st,c=new st(0,1,0);for(let u=0;u<e;u++){let l=(u+0.5)/e,g=Math.acos(1-1.75*l),p=u*2.39996+s()*0.5,v=0.6+s()*0.22;o.set(Math.sin(g)*Math.cos(p)*v,Math.cos(g)*v*0.82,Math.sin(g)*Math.sin(p)*v);let d=o.clone().normalize().add(new st(s()-0.5,s()*0.5,s()-0.5).multiplyScalar(0.9)).normalize();f.set(-d.z,0,d.x).normalize().applyAxisAngle(d,s()*6.28),h.crossVectors(d,f);let m=n*(0.8+s()*0.45);o.add(c);let x=a.count,_=o.clone().sub(c).normalize();_.y+=0.35,_.normalize();let y=0.62+0.38*Et((o.y-0.35)/1.2,0,1);a.col=[y,y,y];for(let[w,C]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.v(o.x+(f.x*w+h.x*C)*m,o.y+(f.y*w+h.y*C)*m,o.z+(f.z*w+h.z*C)*m,_.x,_.y,_.z,{uv:[w*0.5+0.5,C*0.5+0.5]});a.i.push(x,x+1,x+2,x,x+2,x+3)}if(i)r.col=[0.2,0.155,0.115],r.cur.uv=[0.5,0.5],r.cyl(0,-0.12,0,0.042,0.75,8,0.028,!1),r.bar([0,0.5,0],[0.28,0.95,0.1],0.025,0.012),r.bar([0,0.48,0],[-0.22,0.98,-0.16],0.025,0.012),r.bar([0,0.55,0],[0.02,1.1,0.22],0.022,0.01);return[a.geo(),i?r.geo():null]}function $p(t){let e=[Cc(3),Cc(8)],i=[],s=[];for(let v=0;v<3;v++)i.push(Zp(11+v,64,0.31,!0)),s.push(Zp(31+v,13,0.62,!1));let a=(v)=>{let d=new ve({map:v,alphaTest:0.38,side:Fe,vertexColors:!0,roughness:0.9,alphaToCoverage:!0});return d.onBeforeCompile=(m)=>{Object.assign(m.uniforms,he),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float pp=instanceMatrix[3].x*.31+instanceMatrix[3].z*.17;transformed.xz+=vec2(sin(uTime*1.1+pp+position.y*2.),cos(uTime*.9+pp*1.3+position.x*2.))*.018*max(0.,position.y-.3);
#endif`),m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(.9,1.,.5)*pow(max(dot(normalize(vViewPosition),-directionalLights[0].direction),0.),3.)*.35*directionalLights[0].color*.3;")},d},r=e.map(a),o=new ve({vertexColors:!0,roughness:1}),f=300,h=new Map,c=new Be,u=new $t,l=qe(77),g=[];for(let v of Y.trees){let[d,m,x]=v;if(Y.hit(d,m)||Y.noTree?.(d,m))continue;let _=Math.floor(d/f)+","+Math.floor(m/f),y=l()*3|0,w=h.get(_);if(!w)h.set(_,w=Array.from({length:3},()=>[]));w[y].push(v),g.push(v)}let p=[];for(let[v,d]of h){let[m,x]=v.split(",").map(Number);d.forEach((_,y)=>{if(!_.length)return;let w=r[y%2],C=new wn(i[y][0],w,_.length),b=new wn(s[y][0],w,_.length),A=new wn(i[y][1],o,_.length);_.forEach((I,k)=>{let[P,N,D,z,E,T,M]=I,S=Et(D*(1.75+l()*0.7),2.2,M?13:9.5)/1.85;c.position.set(P,ie(P,N),N),c.rotation.set(0,l()*6.28,0);let R=D*(1.12+l()*0.15);c.scale.set(R,S*1.05,R),c.updateMatrix(),C.setMatrixAt(k,c.matrix);let L=Vr(z,E,T),F=(L[0]+L[1]+L[2])/3||0.02,B=0.15+l()*0.06,U=l()*0.25;u.setRGB(Et(L[0]/F*B*(0.78+U),0.03,0.3),Et(L[1]/F*B*1.12,0.05,0.34),Et(L[2]/F*B*0.52,0.012,0.12)),C.setColorAt(k,u)}),b.instanceMatrix=A.instanceMatrix=C.instanceMatrix,b.instanceColor=C.instanceColor;for(let I of[C,b,A])I.castShadow=I.receiveShadow=!0,I.computeBoundingSphere(),t.add(I);p.push({x:(m+0.5)*f,z:(x+0.5)*f,A:C,F:b,T:A})})}return Y.treeCount=g.length,(v)=>{for(let d of p){let m=Math.hypot(v.position.x-d.x,v.position.y,v.position.z-d.z),x=m<430;d.A.visible=d.T.visible=x,d.F.visible=!x}}}function Qp(t,e,n){let{region:i,NX:s,NZ:a}=Y.map,o=n?8000:42000,f=qe(77),h=[],c=[],u=[];for(let m=0;m<6;m++){let x=m/6*6.283+f()*0.8,_=f()*0.11,y=Math.cos(x)*_,w=Math.sin(x)*_,C=f()*6.283,b=Math.cos(C),A=Math.sin(C),I=0.05+f()*0.1,k=0.7+f()*0.3,P=0.008+f()*0.006,N=h.length/3;for(let[D,z]of[[0,1],[0.45,0.85],[0.8,0.5]])for(let E of[-1,1])h.push(y-A*P*z*E+b*I*D*D,k*D,w+b*P*z*E+A*I*D*D),c.push(D);h.push(y+b*I,k,w+A*I),c.push(1),u.push(N,N+1,N+2,N+1,N+3,N+2,N+2,N+3,N+4,N+3,N+5,N+4,N+4,N+5,N+6)}let l=new Wa;l.setAttribute("position",new Qt(h,3)),l.setAttribute("normal",new Qt(h.map((m,x)=>x%3===1?1:0),3)),l.setAttribute("aT",new Qt(c,1)),l.setIndex(u);let g=new Float32Array(o*4);for(let m=0;m<o;m++)g[m*4]=f()*46,g[m*4+1]=f()*46,g[m*4+2]=f()*6.283,g[m*4+3]=f();l.setAttribute("aO",new Zi(g,4)),l.instanceCount=o;let p=new Kn(Y.H,s,a,Ua,Yn);p.needsUpdate=!0;let v=new ve({roughness:0.9,side:Fe});v.onBeforeCompile=(m)=>{Object.assign(m.uniforms,{tH:{value:p},tMask:{value:e.mask},tMini:{value:e.mini}},he),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aO;attribute float aT;uniform highp sampler2D tH;uniform sampler2D tMask,tMini;uniform vec4 uLR;uniform vec3 uCam;uniform float uTime;varying vec3 vG;varying float vT;
float hgt(vec2 p){vec2 u=clamp((p-uLR.xy)/uLR.zw,0.,.9999)*vec2(${s-1}.,${a-1}.);ivec2 i=ivec2(u);vec2 f=u-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}`).replace("#include <begin_vertex>",`
vec2 gp=mod(aO.xy-uCam.xz,46.)-23.+uCam.xz,gu=(gp-uLR.xy)/uLR.zw;vec4 mk=textureLod(tMask,gu,0.);float sd=(mk.r*255.-128.)/127.*8.;
float gd=length(gp-uCam.xz);float k=smoothstep(.40,.62,mk.g+aO.w*.10)*step(sd,-.5)*(1.-step(.4,mk.b))*smoothstep(23.,13.799999999999999,gd+aO.w*3.);k*=step(0.,gu.x)*step(gu.x,1.)*step(0.,gu.y)*step(gu.y,1.);
float c0=cos(aO.z),s0=sin(aO.z);vec3 q=position;q.xz=mat2(c0,s0,-s0,c0)*q.xz*(1.+.5*aO.w);q.y*=k*(.10+.17*aO.w*aO.w+.06*sin(gp.x*.37)*sin(gp.y*.29));q.xz*=step(.02,k);
float wd=sin(uTime*1.7+gp.x*.5+gp.y*.31)*.5+sin(uTime*3.9+gp.x*1.7)*.2;q.x+=wd*.05*aT*aT*k;vec3 transformed=vec3(gp.x+q.x,hgt(gp)+q.y-.015,gp.y+q.z);
vec3 gb=textureLod(tMini,gu,1.).rgb*vec3(1.10,1.02,.86);float gl=clamp(dot(gb,vec3(.3,.59,.11)),.05,.22);vG=gl*mix(vec3(.80,1.24,.36),vec3(1.30,1.08,.56),clamp(smoothstep(.80,1.,aO.w)*.6+smoothstep(.04,.18,gb.r-gb.g*.86)*.7,0.,1.))*(.8+.5*aO.w);vT=aT;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying float vT;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;`).replace("#include <color_fragment>","diffuseColor.rgb=vG*(.42+1.05*vT);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;")};let d=new se(l,v);return d.frustumCulled=!1,d.receiveShadow=!0,t.add(d),(m)=>{he.uCam.value.copy(m.position),d.visible=(Y.alt??99)<26&&he.uPhoto.value<0.5}}var Oi=160,ns=8,Kr=64;var Pc=new Map,x_=(t,e)=>{let n=Y.map.region,i=Math.floor((t-n.x0)*2),s=Math.floor((e-n.z0)*2),a=Pc.get((s>>6)*512+(i>>6)),r=a?a[(s&63)*Kr+(i&63)]:0;return r>1?r/500:0};Y.inRoad=(t,e)=>{let n=Y.map.region,i=Math.floor((t-n.x0)*2),s=Math.floor((e-n.z0)*2),a=Pc.get((s>>6)*512+(i>>6));return!!a&&a[(s&63)*Kr+(i&63)]===1};var vn=(t,e)=>ie(t,e)+x_(t,e);async function em(t){await zn.ready;let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(r,o)=>new Uint8Array(t,4+e+r,o),s=Y.map.region,a=(r)=>{if(!r)return null;let[o,f,h,c,u,l]=r,g=new Uint8Array(o*8),p=new Uint32Array(f);return zn.decodeVertexBuffer(g,o,8,i(h,c)),zn.decodeIndexBuffer(new Uint8Array(p.buffer),f,4,i(u,l)),{q:new Uint16Array(g.buffer),b:g,I:p,nv:o}};Y.roads=n.map(([r,o,f,h,c])=>({x:r,z:o,b:a(f),m:a(h),d:a(c)}));for(let r of Y.roads)if(r.b){let{q:o,b:f,I:h}=r.b,c=r.x-s.x0,u=r.z-s.z0;for(let l=0;l<h.length;l+=3){let g=h[l],p=f[g*8+5];if(p>6)continue;let v=p<2||p===5,d=h[l+1],m=h[l+2],x=2/Oi,_=c*2+o[g*4]*x,y=u*2+o[g*4+1]*x,w=c*2+o[d*4]*x,C=u*2+o[d*4+1]*x,b=c*2+o[m*4]*x,A=u*2+o[m*4+1]*x,I=(w-_)*(A-y)-(b-_)*(C-y);if(Math.abs(I)<0.000001)continue;let k=Math.max(0,Math.floor(Math.min(_,w,b))),P=Math.floor(Math.max(_,w,b)),N=Math.max(0,Math.floor(Math.min(y,C,A))),D=Math.floor(Math.max(y,C,A)),z=f[g*8+4],E=f[d*8+4],T=f[m*8+4];for(let M=N;M<=D;M++)for(let S=k;S<=P;S++){let R=S+0.5,L=M+0.5,F=((R-_)*(A-y)-(b-_)*(L-y))/I,B=((w-_)*(L-y)-(R-_)*(C-y))/I;if(F<-0.02||B<-0.02||F+B>1.02)continue;let U=(M>>6)*512+(S>>6),V=Pc.get(U);if(!V)Pc.set(U,V=new Uint8Array(Kr*Kr));let W=(M&63)*Kr+(S&63);if(v){V[W]||=1;continue}V[W]=Math.max(2,z+(E-z)*F+(T-z)*B)}}}}function b_(t,e){let{region:n,NX:i,NZ:s}=Y.map,a=(n.x1-n.x0)/(i-1)*Oi,r=(n.z1-n.z0)/(s-1)*Oi,o=(t.x-n.x0)*Oi/a,f=(t.z-n.z0)*Oi/r,{q:h,b:c,I:u,nv:l}=e,p=l*2+1024,v=new Uint16Array(p*2),d=new Uint8Array(p*4),m=l,x=[],_=new Map;for(let b=0;b<l;b++){v[b*2]=h[b*4],v[b*2+1]=h[b*4+1];for(let A=0;A<4;A++)d[b*4+A]=c[b*8+4+A]}let y=(b,A,I,k)=>{let P=Math.max(0,Math.min(65535,Math.round((b-o)*a))),N=Math.max(0,Math.min(65535,Math.round((A-f)*r))),D=Math.round(I),z=d[k*4+1],E=d[k*4+2],T=(P*65536+N)*1048576+D*4096+z*256+E,M=_.get(T);if(M!==void 0)return M;if(m===p){p*=2;let S=new Uint16Array(p*2),R=new Uint8Array(p*4);S.set(v),R.set(d),v=S,d=R}return v[m*2]=P,v[m*2+1]=N,d[m*4]=D,d[m*4+1]=z,d[m*4+2]=E,d[m*4+3]=d[k*4+3],_.set(T,m),m++},w=(b,A,I)=>I===0?b[A]:I===1?b[A+1]:b[A]+b[A+1],C=(b,A,I)=>{let k=1e9,P=-1e9;for(let D=0;D<b.length;D+=3){let z=w(b,D,A);if(z<k)k=z;if(z>P)P=z}let N=(D)=>{if(A<2)C(D,A+1,I);else{let z=[];for(let E=0;E<D.length;E+=3){let T=y(D[E],D[E+1],D[E+2],I);if(z.at(-1)!==T&&z[0]!==T)z.push(T)}for(let E=2;E<z.length;E++)x.push(z[0],z[E-1],z[E])}};for(let D=Math.floor(k+0.001)+1;D<P-0.001;D++){let z=[],E=[];for(let T=0;T<b.length;T+=3){let M=(T+3)%b.length,S=w(b,T,A)-D,R=w(b,M,A)-D;if((S<=0?z:E).push(b[T],b[T+1],b[T+2]),S===0)E.push(b[T],b[T+1],b[T+2]);if(S*R<0){let L=S/(S-R),F=[b[T]+(b[M]-b[T])*L,b[T+1]+(b[M+1]-b[T+1])*L,b[T+2]+(b[M+2]-b[T+2])*L];z.push(...F),E.push(...F)}}if(z.length>8)N(z);if(b=E,b.length<9)return}N(b)};for(let b=0;b<u.length;b+=3){let A=u[b],I=u[b+1],k=u[b+2],P=o+h[A*4]/a,N=f+h[A*4+1]/r,D=o+h[I*4]/a,z=f+h[I*4+1]/r,E=o+h[k*4]/a,T=f+h[k*4+1]/r,M=Math.floor((P+D+E)/3),S=Math.floor((N+z+T)/3),R=(P+D+E+N+z+T)/3-M-S>=1,L=(F,B)=>{let U=F-M,V=B-S;return R?U<=1.001&&V<=1.001&&U+V>=0.999:U>=-0.001&&V>=-0.001&&U+V<=1.001};if(L(P,N)&&L(D,z)&&L(E,T))x.push(A,I,k);else C([P,N,c[A*8+4],D,z,c[I*8+4],E,T,c[k*8+4]],0,A)}return{X:v.slice(0,m*2),A:d.slice(0,m*4),I:m>65535?new Uint32Array(x):new Uint16Array(x)}}var tm=(t,e,n)=>{let i=new ye;if(i.setAttribute("aP",new Ae(e.X,2)),i.setAttribute("aA",new Ae(e.A,4)),n)i.setAttribute("aUV",n);i.setIndex(new Ae(e.I,1));let s=ie(t.x+164,t.z+171);return i.boundingSphere=new Xn(new st(164,s,171),245),i},Xr,v_=()=>{if(Xr)return Xr;let{NX:t,NZ:e,region:n}=Y.map,i=Y.H,s=new Float32Array(t*e*4),a=(n.x1-n.x0)/(t-1),r=(n.z1-n.z0)/(e-1);for(let o=0;o<e;o++)for(let f=0;f<t;f++){let h=o*t+f,c=(i[o*t+Math.max(0,f-1)]-i[o*t+Math.min(t-1,f+1)])/(2*a),u=(i[Math.max(0,o-1)*t+f]-i[Math.min(e-1,o+1)*t+f])/(2*r);s.set([i[h],c,u,1],h*4)}return Xr=new Kn(s,t,e,an,Yn),Xr.needsUpdate=!0,Xr},__=()=>{let{NX:t,NZ:e}=Y.map;return`
attribute vec2 aP;attribute vec4 aA;uniform highp sampler2D tG;uniform vec4 uLR;varying vec3 vW;flat varying vec4 vA;varying float vR;
vec4 hg(vec2 p){vec2 u=clamp((p-uLR.xy)/uLR.zw,0.,.99999)*vec2(${t-1}.,${e-1}.);ivec2 i=ivec2(u);vec2 f=u-vec2(i);vec4 b=texelFetch(tG,i+ivec2(1,0),0),c=texelFetch(tG,i+ivec2(0,1),0);if(f.x+f.y<1.){vec4 a=texelFetch(tG,i,0);return a+(b-a)*f.x+(c-a)*f.y;}vec4 d=texelFetch(tG,i+ivec2(1,1),0);return d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}`},y_=(t,e,n)=>(t.customProgramCacheKey=()=>e,t.onBeforeCompile=(i)=>{Object.assign(i.uniforms,he,{tG:{value:v_()}},n.uni),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+__()+(n.vh||"")).replace("#include <beginnormal_vertex>",`vec2 ro=modelMatrix[3].xz,rp=ro+aP/${Oi}.;vec4 rh=hg(rp);vA=aA;vR=aA.x/500.;vec3 objectNormal=normalize(vec3(rh.y,1.,rh.z));if(aA.y>9.5&&aA.y<11.5){float an=aA.z/256.*6.2831853;objectNormal=vec3(cos(an),0.,sin(an));}`).replace("#include <begin_vertex>","vec3 transformed=vec3(rp.x-ro.x,rh.x+vR,rp.y-ro.y);vW=vec3(rp.x,transformed.y,rp.y);"+(n.vb||"")),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
#define LUM vec3(.3,.59,.11)
varying vec3 vW;flat varying vec4 vA;varying float vR;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;float gR;vec3 gN;
`+Ya+(n.fh||"")).replace("#include <map_fragment>",n.f).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(gN,0.)).xyz);").replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;")},t),M_=(t)=>`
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
if(k==9){vec2 g=fract(r/.06)-.5;float l=length(g);gN+=(T2*g.x+B2*g.y)*2.2*smoothstep(.40,.26,l)*smoothstep(.12,.22,l)*smoothstep(28.,8.,dist);}`;function nm(t){let e=new ve({metalness:0,roughness:0.92});return e.customProgramCacheKey=()=>"road-deck",e.onBeforeCompile=(n)=>{Object.assign(n.uniforms,he,{tD:{value:t.gd},tDn:{value:t.gn}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform highp sampler2DArray tD,tDn;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;
`+Ya).replace("#include <map_fragment>","vec2 q=vW.xz;diffuseColor.rgb=.150*(.90+.12*vn(q*.23)+.10*vn(q*.047+7.))*vec3(1.01,1.,.975)*mix(vec3(1.),texture(tD,vec3(q/4.,0.)).rgb/.181,.85);").replace("#include <normal_fragment_maps>","vec2 dn=texture(tDn,vec3(q/4.,0.)).xy*2.-1.;normal=normalize(normal+(viewMatrix*vec4(dn.x*.45,0.,-dn.y*.45,0.)).xyz);").replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;")},e}function im(t){let e=[],n=[],i=[],s=new Map,a=(h,c)=>Math.floor(h/40)+","+Math.floor(c/40);for(let h of Y.decks){let c=h[6];for(let u=Math.floor((Math.min(h[0],h[2])-c)/40);u<=Math.floor((Math.max(h[0],h[2])+c)/40);u++)for(let l=Math.floor((Math.min(h[1],h[3])-c)/40);l<=Math.floor((Math.max(h[1],h[3])+c)/40);l++){let g=u+","+l;if(!s.has(g))s.set(g,[]);s.get(g).push(h)}}let r=(h,c)=>{let u=null;for(let l of s.get(a(h,c))||[]){let g=l[2]-l[0],p=l[3]-l[1],v=g*g+p*p,d=((h-l[0])*g+(c-l[1])*p)/v;if(d<-0.02||d>1.02||Math.abs((h-l[0])*p-(c-l[1])*g)/Math.sqrt(v)>l[6])continue;let m=l[4]+(l[5]-l[4])*d;if(u===null||m>u)u=m}return u};for(let h of Y.roads)if(h.d){let{q:c,b:u,I:l}=h.d;for(let g=0;g<l.length;g+=3){let p=[0,1,2].map((d)=>{let m=l[g+d],x=h.x+c[m*4]/Oi,_=h.z+c[m*4+1]/Oi;return[x,r(x,_),_,u[m*8+5]]});if(p.some((d)=>d[1]===null))continue;let v=e.length/3;for(let[d,m,x,_]of p)e.push(d,m+0.012,x),n.push(..._===8?[0.6,0.34,0.045]:[0.64,0.64,0.615]);i.push(v,v+1,v+2)}}let o=new ye;o.setAttribute("position",new Qt(e,3)),o.setAttribute("color",new Qt(n,3)),o.setAttribute("normal",new Qt(e.map((h,c)=>c%3===1?1:0),3)),o.setIndex(i);let f=new se(o,new ve({vertexColors:!0,roughness:0.72,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));return f.receiveShadow=!0,f.matrixAutoUpdate=!1,t.add(f),i.length/3}function sm(t,e,n){let i=Y.map.region,s=Y.trench,a={tD:{value:e.gd},tDn:{value:e.gn},tMask:{value:e.mask}},r=(N,D)=>({value:new Kt(N,D)}),o=Array.from({length:13},(N,D)=>new Kt(...(s?s.pts[Math.min(D,s.cut)]:[1e6,1e6]).slice(0,2))),f=`uniform sampler2D tPhoto,tMask;uniform highp sampler2DArray tD,tDn;uniform vec2 uQ;uniform vec2 uT[13];
`,h=s?`if(vW.x>380.&&vW.x<520.&&vW.z>630.&&vW.z<835.){for(int i=${s.from};i<12;i++){vec2 a=uT[i],e=uT[i+1]-a,w=vW.xz-a;float t=dot(w,e)/dot(e,e);if(t>=0.&&t<=1.&&abs(w.x*e.y-w.y*e.x)/length(e)<${(s.half+0.3).toFixed(2)})discard;}}`:"",c=(N,D,z)=>y_(new ve({metalness:0,...N}),D,z),u=(N,D)=>{N.position.set(D.x,0,D.z),N.updateMatrix(),N.matrixAutoUpdate=!1,N.receiveShadow=!0},l=e.g.map((N,D)=>c({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},"road-base",{uni:{...a,tPhoto:{value:N},uQ:r(D&1,D>>1),uT:{value:o}},fh:`uniform sampler2D tPhoto,tMask;uniform highp sampler2DArray tD,tDn;uniform vec2 uQ;uniform vec2 uT[13];
`,f:M_(h)})),g=c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6},"road-mark",{uni:a,fh:`uniform highp sampler2DArray tD,tDn;uniform sampler2D tMask;
`,f:"vec2 q=vW.xz;float dist=length(vViewPosition);float dt=texture(tD,vec3(q/4.,0.)).r/.181;float wr=vn(q*.6)*.5+vn(q*3.1)*.3+vn(q*17.)*.2;float n=smoothstep(60.,10.,dist);diffuseColor.rgb=(vA.y>7.5?vec3(.60,.34,.045):vec3(.66,.66,.635))*(.80+.22*wr)*mix(1.,dt,.35);diffuseColor.a*=mix(.90,1.-.85*smoothstep(.52,.86,wr+(.95-dt)*.9),n);gR=.72;gN=vec3(0.);"}),p=S_(),v=c({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8},"road-decal",{uni:{tDec:{value:p}},vh:"attribute vec2 aUV;varying vec2 vU;",vb:"vU=aUV;",fh:`varying vec2 vU;uniform sampler2D tDec;
`,f:"vec4 d=texture2D(tDec,vU);float wr=vn(vW.xz*3.1)*.6+vn(vW.xz*17.)*.4;diffuseColor.rgb=d.rgb*(.85+.2*wr);diffuseColor.a=d.a*(vA.w>.5?1.:mix(1.,1.-.8*smoothstep(.55,.85,wr),smoothstep(60.,10.,length(vViewPosition))));gR=vA.w>.5?.55:.72;gN=vec3(0.);"});Y.roadMats={base:l,mark:g};let d=n?380:500,m=new We;t.add(m);let x=(i.x1-i.x0)/ns,_=(i.z1-i.z0)/ns,y=Y.street,w=Y.roads.map(()=>[]),C=(N,D,z,E,T,M,S)=>{let R=Math.min(ns-1,Math.max(0,Math.floor((N-i.x0)/x))),L=Math.min(ns-1,Math.max(0,Math.floor((D-i.z0)/_)));w[L*ns+R].push([N,D,z,E,T,M,S])};for(let N of y.txt)C(N[0],N[1],N[2],3.6,N[3]*0.82,[0,0,0.5,1],0);y.hole.forEach((N,D)=>C(N[0],N[1],D*1.7%3.1,0.66,0.66,[0.5+D%2*0.25,0,0.75+D%2*0.25,0.5],1));for(let N of y.grate)C(N[0],N[1],N[2],0.5,0.42,[0.5,0.5,0.75,1],1);let b=(N,D)=>{let z=(D%ns<ns/2?0:1)+(Math.floor(D/ns)<ns/2?0:2);N.o=[];for(let[E,T,M]of[["b",l[z],0],["m",g,1]])if(N[E]){let S=new se(tm(N,b_(N,N[E])),T);u(S,N),S.renderOrder=M-9,m.add(S),N.o.push(S)}if(w[D].length){let E=[],T=[],M=[],S=[];for(let[L,F,B,U,V,W,X]of w[D]){let j=Math.cos(B),et=Math.sin(B),gt=U>2?4:1,ct=E.length/2;for(let tt=0;tt<=gt;tt++)for(let K of[-1,1]){let rt=tt/gt;E.push(Math.round((L+j*(rt-0.5)*U-et*K*V/2-N.x)*Oi),Math.round((F+et*(rt-0.5)*U+j*K*V/2-N.z)*Oi)),T.push(2,12,0,X),M.push(W[0]+(W[2]-W[0])*(K+1)/2,W[3]+(W[1]-W[3])*rt)}for(let tt=0;tt<gt;tt++){let K=ct+tt*2;S.push(K,K+2,K+1,K+1,K+2,K+3)}}let R=new se(tm(N,{X:new Uint16Array(E),A:new Uint8Array(T),I:new Uint16Array(S)},new Qt(M,2)),v);u(R,N),R.renderOrder=-7,R.userData.near=1,m.add(R),N.o.push(R)}},A=(N)=>{for(let D of N.o)m.remove(D),D.geometry.dispose();N.o=null},I=(N,D)=>Math.hypot(Math.max(N.x-D.x,0,D.x-N.x-x),D.y-8,Math.max(N.z-D.z,0,D.z-N.z-_)),k=0;return{grp:m,near(N,D,z){Y.roads.forEach((E,T)=>{if(!E.o&&I(E,{x:N,y:8,z:D})<z)b(E,T)})},all(){Y.roads.forEach((N,D)=>N.o||b(N,D))},update(N){if(!(m.visible=he.uPhoto.value<0.5))return;let z=null,E=d;if(k++,Y.roads.forEach((T,M)=>{let S=I(T,N.position);if(T.o)if(S>d*1.7)A(T);else for(let R of T.o)R.visible=S<(R.userData.near?170:d);else if(S<E)E=S,z=M}),z!==null&&(k%2||E<60))b(Y.roads[z],z)}}}function S_(){let t=An(1024,1024,(e)=>{e.clearRect(0,0,1024,1024),e.fillStyle="rgb(214,214,209)",e.textAlign="center",e.textBaseline="middle",["止","ま","れ"].forEach((i,s)=>{e.save(),e.translate(256,176+s*336),e.scale(1.62,1.18),e.font='900 250px "Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",Meiryo,sans-serif',e.lineWidth=7,e.strokeStyle=e.fillStyle,e.strokeText(i,0,0),e.fillText(i,0,0),e.restore()});let n=(i,s,a)=>{if(e.save(),e.translate(i,s),e.fillStyle="#6b6963",e.beginPath(),e.arc(0,0,126,0,7),e.fill(),e.fillStyle="#26272a",e.beginPath(),e.arc(0,0,113,0,7),e.fill(),e.fillStyle="#4b4c4e",e.beginPath(),e.arc(0,0,108,0,7),e.fill(),e.strokeStyle="#2a2b2d",e.lineWidth=6,a){for(let r=22;r<108;r+=20)e.beginPath(),e.arc(0,0,r,0,7),e.stroke();for(let r=0;r<24;r++)e.save(),e.rotate(r/24*6.2832),e.beginPath(),e.moveTo(24,0),e.lineTo(104,0),e.stroke(),e.restore()}else{e.beginPath(),e.arc(0,0,108,0,7),e.clip(),e.fillStyle="#2d2e30";for(let r=-108;r<108;r+=24)for(let o=-108;o<108;o+=24)e.fillRect(o+(Math.round(r/24)&1)*12,r,13,13);e.fillStyle="#4b4c4e",e.beginPath(),e.arc(0,0,36,0,7),e.fill(),e.strokeStyle="#2a2b2d",e.beginPath(),e.arc(0,0,28,0,7),e.stroke()}e.restore()};n(640,128,0),n(896,128,1),e.fillStyle="#77756e",e.fillRect(516,516,248,504),e.fillStyle="#1a1b1c",e.fillRect(536,540,208,456),e.fillStyle="#6a6c6d";for(let i=552;i<990;i+=32)e.fillRect(536,i,208,14);e.fillRect(634,540,12,456)});return t.generateMipmaps=!0,t.flipY=!1,t}function am(t){let e=Y.street.signs.filter((c)=>!Y.hit(c[0],c[1])),n=new Xe,i={},a=[...new Set(e.map((c)=>c[3]))],r=An(2048,256,(c)=>{a.slice(0,7).forEach((u,l)=>{i[u]=l,c.save(),c.translate(l*256+128,128),c.textAlign="center",c.textBaseline="middle";let g='"Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Yu Gothic",Meiryo,sans-serif';if(u===0){let p=(v)=>{c.beginPath(),c.moveTo(-v,-v*0.82),c.lineTo(v,-v*0.82),c.lineTo(0,v*0.98),c.closePath()};c.lineJoin="round",c.fillStyle=c.strokeStyle="#fff",c.lineWidth=16,p(112),c.fill(),c.stroke(),c.fillStyle=c.strokeStyle="#c01722",p(98),c.fill(),c.stroke(),c.fillStyle="#fff",c.font="900 52px "+g,c.fillText("止まれ",0,-36),c.font="700 26px sans-serif",c.fillText("STOP",0,12)}else if(u===1){c.fillStyle="#fff",c.beginPath(),c.moveTo(-104,112),c.lineTo(104,112),c.lineTo(104,-30),c.lineTo(0,-118),c.lineTo(-104,-30),c.fill(),c.fillStyle="#0d4ea6",c.beginPath(),c.moveTo(-96,104),c.lineTo(96,104),c.lineTo(96,-26),c.lineTo(0,-107),c.lineTo(-96,-26),c.fill(),c.fillStyle="#fff",c.beginPath(),c.moveTo(0,-84),c.lineTo(78,86),c.lineTo(-78,86),c.fill(),c.strokeStyle=c.fillStyle="#111",c.lineCap="round",c.beginPath(),c.arc(4,-34,11,0,7),c.fill(),c.lineWidth=13,c.beginPath(),c.moveTo(2,-16),c.lineTo(-2,22),c.stroke(),c.lineWidth=9,c.beginPath(),c.moveTo(-2,22),c.lineTo(22,56),c.moveTo(-2,22),c.lineTo(-20,56),c.moveTo(2,-10),c.lineTo(24,12),c.moveTo(2,-10),c.lineTo(-20,10),c.stroke(),c.fillStyle="#111";for(let p=-50;p<50;p+=26)c.fillRect(p,68,13,14)}else c.fillStyle="#fff",c.beginPath(),c.arc(0,0,122,0,7),c.fill(),c.lineWidth=24,c.strokeStyle="#c01722",c.beginPath(),c.arc(0,0,104,0,7),c.stroke(),c.fillStyle="#123f93",c.font='800 116px "Helvetica Neue",Arial,sans-serif',c.fillText(u,0,6);c.restore()}),c.fillStyle="#8f9496",c.fillRect(1792,0,256,256)});r.flipY=!1,r.generateMipmaps=!0,r.needsUpdate=!0;let o=new Xe({uv:2});for(let[c,u,l,g]of e){if(!(g in i))continue;let p=vn(c,u),v=i[g],d=Math.cos(l),m=Math.sin(l),x=g>1?0.32:0.4,_=g===0?2.25:2.5;n.col=[0.55,0.57,0.57],n.cyl(c,p-0.1,u,0.032,_+x*2+0.05,6);let y=(b,A,I)=>[c-m*b-d*I,p+_+x+A,u+d*b-m*I],w=(b,A)=>({uv:[(v+0.5+b*0.5)/8,0.5-A*0.5]}),C={uv:[0.9375,0.5]};o.quad(y(-x,-x,0.05),y(x,-x,0.05),y(x,x,0.05),y(-x,x,0.05),[w(-1,-1),w(1,-1),w(1,1),w(-1,1)])}let f=new ve({map:r,alphaTest:0.5,side:Fe,roughness:0.45,metalness:0});f.onBeforeCompile=(c)=>{Object.assign(c.uniforms,he),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <map_fragment>",`#include <map_fragment>
if(!gl_FrontFacing)diffuseColor.rgb=vec3(.42,.44,.45);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*uNight*.10;")};let h=new We;for(let[c,u]of[[o.geo(),f],[n.geo(),new ve({vertexColors:!0,roughness:0.5,metalness:0.3})]]){let l=new se(c,u);l.castShadow=l.receiveShadow=!0,l.matrixAutoUpdate=!1,h.add(l)}return t.add(h),Y.signs=e,(c)=>{h.visible=c.position.y<160&&he.uPhoto.value<0.5}}function rm(t,e){let n=Y.map.region,i=Y.shrub,s=i.length/2,r=new Map,o=qe(6),f=new Be,h=new $t,c=(w)=>{let C=qe(3),b=[],A=[],I=[],k=[],P=[],N=new st,D=new st,z=new st;for(let E=0;E<w;E++){let T=(E+0.5)/w,M=E*2.39996,S=Math.acos(1-0.98*T),R=new st(Math.sin(S)*Math.cos(M)*0.47,Math.cos(S)*0.5+0.1,Math.sin(S)*Math.sin(M)*0.47);z.set(R.x*1.7,R.y*1.1+0.15,R.z*1.7).add(new st(C()-0.5,C()-0.5,C()-0.5).multiplyScalar(0.7)).normalize(),N.set(-z.z,0.001,z.x).normalize().applyAxisAngle(z,C()*6.28),D.crossVectors(z,N);let L=0.17+C()*0.05,F=b.length/3,B=new st(R.x*1.6,0.55+R.y,R.z*1.6).normalize(),U=0.42+0.85*u(R.y/0.6);for(let[V,W]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.push(R.x+(N.x*V+D.x*W)*L,Math.max(0,R.y+(N.y*V+D.y*W)*L),R.z+(N.z*V+D.z*W)*L),A.push(B.x,B.y,B.z),I.push(U,U,U*0.92),k.push(V*0.3+0.5,W*0.3+0.5);P.push(F,F+1,F+2,F,F+2,F+3)}return l(b,A,I,k,P)},u=(w)=>Math.max(0,Math.min(1,w)),l=(w,C,b,A,I)=>{let k=new ye;return k.setAttribute("position",new Qt(w,3)),k.setAttribute("normal",new Qt(C,3)),k.setAttribute("color",new Qt(b,3)),k.setAttribute("uv",new Qt(A,2)),k.setIndex(I),k},g=()=>{let w=[0,0.6,0],C=[0,1,0],b=[1.05,1.05,0.98],A=[0.5,0.5],I=[];for(let[P,N,D]of[[0.36,0.5,0.86],[0.55,0.02,0.42]])for(let z=0;z<6;z++){let E=z/6*6.2832+P,T=Math.cos(E),M=Math.sin(E);w.push(T*P,N,M*P),C.push(T*0.8,0.6,M*0.8),b.push(D,D,D*0.92),A.push(0.5,0.5)}for(let P=0;P<6;P++){let N=(P+1)%6;I.push(0,1+N,1+P,1+P,1+N,7+P,1+N,7+N,7+P)}return l(w,C,b,A,I)},p=c(e?22:40),v=g(),d=(w)=>(w.onBeforeCompile=(C)=>{C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},w),m=d(new ve({map:Cc(5),alphaTest:0.4,alphaToCoverage:!0,vertexColors:!0,roughness:0.85,side:Fe})),x=d(new ve({vertexColors:!0,roughness:0.9}));for(let w=0;w<s;w++){let C=n.x0+i[w*2]/20,b=n.z0+i[w*2+1]/20;if(Y.hit(C,b)||Y.trenchDepth?.(C,b)>0.2)continue;let A=Math.floor(C/110)+","+Math.floor(b/110);if(!r.has(A))r.set(A,[]);r.get(A).push([C,b])}let _=[];for(let[w,C]of r){let[b,A]=w.split(",").map(Number),I=new wn(p,m,C.length),k=new wn(v,x,C.length);C.forEach(([P,N],D)=>{let z=0.78+o()*0.4,E=0.7+0.25*Math.sin(P*0.05)*Math.sin(N*0.06)+o()*0.22;f.position.set(P,vn(P,N)-0.04,N),f.rotation.set(0,o()*6.28,0),f.scale.set(z,E,z),f.updateMatrix(),I.setMatrixAt(D,f.matrix);let T=0.15+o()*0.06;h.setRGB(T*(0.6+o()*0.3),T*1.08,T*0.38),I.setColorAt(D,h)}),k.instanceMatrix=I.instanceMatrix,k.instanceColor=I.instanceColor;for(let P of[I,k])P.receiveShadow=!0,P.castShadow=P===k,P.computeBoundingSphere(),t.add(P);_.push([(b+0.5)*110,(A+0.5)*110,I,k])}let y=e?45:80;return(w)=>{let C=w.position,b=he.uPhoto.value>0.5;for(let[A,I,k,P]of _){let N=Math.hypot(Math.max(Math.abs(C.x-A)-55,0),C.y-8,Math.max(Math.abs(C.z-I)-55,0));k.visible=!b&&N<y,P.visible=!b&&!k.visible&&N<(e?380:560),P.castShadow=N<260}}}var Mt={stucco:0,line:1,brick:2,stone:3,wood:4,plain:5,tile:6,alc:7,conc:8,panel:9,kaku:10,tin:11,clap:12,block:13,slate:14,kawara:15,ftile:16,seam:17,deck:18,sheet:19,ashlar:20,plaster:21,brick2:22,rib:23,flat:24},w_=[[1.8,1.8,0.003,0.93],[1.96,1.96,0.006,0.85],[1.99,1.99,0.008,0.85],[2,2,0.01,0.86],[1.2,1.2,0.01,0.72],[1.82,1.82,0.006,0.82],[1,1,0.004,0.42],[1.8,1.8,0.008,0.88],[2.71,2.71,0.004,0.82],[1.82,1.82,0.008,0.5],[2,2,0.022,0.5],[1.8,1.8,0.018,0.7],[1.82,1.82,0.02,0.85],[1.6,1.6,0.008,0.92],[1.82,1.82,0.008,0.82],[2.12,1.88,0.05,0.5],[1.84,1.68,0.02,0.55],[1.82,1.82,0.03,0.42],[2,2,0.13,0.5],[2.4,2.4,0.003,0.9],[2,2,0.008,0.8],[2,2,0.003,0.92],[1.8,1.8,0.006,0.8],[1.8,1.8,0.012,0.5]],Ht={slide:64,fix:65,frost:66,shut:67,glass:68,office:69,door:70,sdoor:71,roll:72,dock:73,gpanel:74,bars:75,ac:76,lamp:77,louver:78,plain:79,sign:80,hang:81};class Ys{constructor(t=2048){this.n=0,this.m=0,this.cap=t,this.icap=t*2,this.p=new Float32Array(t*3),this.o=new Int8Array(t*4),this.c=new Uint8Array(t*4),this.t=new Float32Array(t*2),this.k=new Uint8Array(t*4),this.w=new Uint16Array(t*2),this.i=new Uint32Array(t*2),this.col(1,1,1),this.K=24,this.S=0,this.A=0,this.B=0,this.W=0,this.H=0,this.D=90}grow(t){if(this.n+t>this.cap){let e=this.cap=Math.max(this.cap*2,this.n+t);for(let[n,i,s]of[["p",3,Float32Array],["o",4,Int8Array],["c",4,Uint8Array],["t",2,Float32Array],["k",4,Uint8Array],["w",2,Uint16Array]]){let a=new s(e*i);a.set(this[n]),this[n]=a}}if(this.m+t*3>this.icap){this.icap=Math.max(this.icap*2,this.m+t*3);let e=new Uint32Array(this.icap);e.set(this.i),this.i=e}}col(t,e,n){return this.r=Math.sqrt(t<0?0:t>1?1:t)*255,this.g=Math.sqrt(e<0?0:e>1?1:e)*255,this.b=Math.sqrt(n<0?0:n>1?1:n)*255,this}c3(t,e=1){return this.col(t[0]*e,t[1]*e,t[2]*e)}mat(t,e=0,n=0,i=0,s=0,a=0){return this.K=t,this.S=e&255,this.A=n,this.B=i,this.W=s,this.H=a,this}v(t,e,n,i,s,a,r,o){let f=this.n++,h=f*3,c=f*4,u=f*2;return this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.o[c]=i*127,this.o[c+1]=s*127,this.o[c+2]=a*127,this.c[c]=this.r,this.c[c+1]=this.g,this.c[c+2]=this.b,this.c[c+3]=this.D,this.t[u]=r,this.t[u+1]=o,this.k[c]=this.K,this.k[c+1]=this.S,this.k[c+2]=this.A,this.k[c+3]=this.B,this.w[u]=this.W,this.w[u+1]=this.H,f}quad(t,e,n,i,s){let a=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],f=i[0]-t[0],h=i[1]-t[1],c=i[2]-t[2],u=r*c-o*h,l=o*f-a*c,g=a*h-r*f,p=Math.hypot(u,l,g)||1;u/=p,l/=p,g/=p,this.grow(4);let v=this.n;if(!s){let d=Math.hypot(a,r,o),m=Math.hypot(f,h,c);s=[0,0,d,0,d,m,0,m]}return this.v(t[0],t[1],t[2],u,l,g,s[0],s[1]),this.v(e[0],e[1],e[2],u,l,g,s[2],s[3]),this.v(n[0],n[1],n[2],u,l,g,s[4],s[5]),this.v(i[0],i[1],i[2],u,l,g,s[6],s[7]),this.tri3(v,v+1,v+2),this.tri3(v,v+2,v+3),this}tri(t,e,n,i){let s=e[0]-t[0],a=e[1]-t[1],r=e[2]-t[2],o=n[0]-t[0],f=n[1]-t[1],h=n[2]-t[2],c=a*h-r*f,u=r*o-s*h,l=s*f-a*o,g=Math.hypot(c,u,l)||1;c/=g,u/=g,l/=g,this.grow(3);let p=this.n;return i||=[0,0,1,0,0.5,1],this.v(t[0],t[1],t[2],c,u,l,i[0],i[1]),this.v(e[0],e[1],e[2],c,u,l,i[2],i[3]),this.v(n[0],n[1],n[2],c,u,l,i[4],i[5]),this.tri3(p,p+1,p+2),this}tri3(t,e,n){this.i[this.m++]=t,this.i[this.m++]=e,this.i[this.m++]=n}face(t,e,n,i,s,a=0,r=0,o=0){let f=t.x+t.nx*a,h=t.z+t.nz*a;this.grow(4);let c=this.n,u=f+t.tx*e,l=h+t.tz*e,g=f+t.tx*n,p=h+t.tz*n;return this.v(u,i,l,t.nx,0,t.nz,e+o,i-r),this.v(g,i,p,t.nx,0,t.nz,n+o,i-r),this.v(g,s,p,t.nx,0,t.nz,n+o,s-r),this.v(u,s,l,t.nx,0,t.nz,e+o,s-r),this.tri3(c,c+1,c+2),this.tri3(c,c+2,c+3),this}open(t,e,n,i,s,a,r,o,f=0,h=0){let c=t.x+t.nx*a,u=t.z+t.nz*a;this.mat(r,o,f,h,Math.round(i*100),Math.round(s*100)),this.grow(4);let l=this.n,g=c+t.tx*e,p=u+t.tz*e,v=g+t.tx*i,d=p+t.tz*i;return this.v(g,n,p,t.nx,0,t.nz,0,0),this.v(v,n,d,t.nx,0,t.nz,i,0),this.v(v,n+s,d,t.nx,0,t.nz,i,s),this.v(g,n+s,p,t.nx,0,t.nz,0,s),this.tri3(l,l+1,l+2),this.tri3(l,l+2,l+3),this}box(t,e,n,i,s,a,r,o=15,f=a){let h=(l,g,p)=>[t.x+t.tx*l+t.nx*g,p,t.z+t.tz*l+t.nz*g],c=a-f,u=r-f;if(o&1)this.face(t,e,n,a,r,s,f);if(o&32)this.quad(h(n,i,a),h(e,i,a),h(e,i,r),h(n,i,r),[n,c,e,c,e,u,n,u]);if(o&2)this.quad(h(e,i,a),h(e,s,a),h(e,s,r),h(e,i,r),[i,c,s,c,s,u,i,u]);if(o&4)this.quad(h(n,s,a),h(n,i,a),h(n,i,r),h(n,s,r),[s,c,i,c,i,u,s,u]);if(o&8)this.quad(h(e,s,r),h(n,s,r),h(n,i,r),h(e,i,r),[e,s,n,s,n,i,e,i]);if(o&16)this.quad(h(e,i,a),h(n,i,a),h(n,s,a),h(e,s,a),[e,i,n,i,n,s,e,s]);return this}bar(t,e,n,i=n){let s=e[0]-t[0],a=e[1]-t[1],r=e[2]-t[2],o=Math.hypot(s,a,r)||1;s/=o,a/=o,r/=o;let f=0,h=1,c=0;if(Math.abs(a)>0.9)f=1,h=0;let u=a*c-r*h,l=r*f-s*c,g=s*h-a*f,p=Math.hypot(u,l,g);u/=p,l/=p,g/=p;let v=l*r-g*a,d=g*s-u*r,m=u*a-l*s,x=(y,w,C)=>[y[0]+u*w*n+v*C*i,y[1]+l*w*n+d*C*i,y[2]+g*w*n+m*C*i],_=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let y=0;y<4;y++){let[w,C]=_[y],[b,A]=_[(y+1)%4];this.quad(x(t,w,C),x(t,b,A),x(e,b,A),x(e,w,C))}return this}geo(t){let e=new ye,n=this.n,i=(s,a,r)=>new Ae(s.slice(0,n*a),a,r);return e.setAttribute("position",i(this.p,3)),e.setAttribute("normal",i(this.o,4,!0)),e.setAttribute("color",i(this.c,4,!0)),e.setAttribute("aT",i(this.t,2)),e.setAttribute("aK",i(this.k,4)),e.setAttribute("aW",i(this.w,2)),e.setIndex(new Ae(n>65535?this.i.slice(0,this.m):new Uint16Array(this.i.subarray(0,this.m)),1)),e.computeBoundingSphere(),e}}var E_=`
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
`;function om(t){let e=new ve({vertexColors:!0,roughness:0.85}),n=w_.map((i)=>new Le(...i));return e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,{tB:{value:t.bwall},tP:{value:t.broof},uSz:{value:n}},he),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aT;attribute vec4 aK;attribute vec2 aW;varying vec2 vT;flat varying vec4 vK;varying vec2 vW;varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=aT;vK=aK;vW=aW;vQ=position;`).replace("#include <project_vertex>",`#include <project_vertex>
if(aK.x>63.)gl_Position.z-=6e-7*gl_Position.w;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+E_).replace("#include <color_fragment>","surf(vColor.rgb*vColor.rgb,vColor.a);diffuseColor.rgb=gTl;").replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMt;").replace("#include <normal_fragment_maps>","if(gGl>0.){vec3 t=normalize(dFdx(-vViewPosition));normal=normalize(normal+(t-normal*dot(t,normal))*gDH.x+vec3(0.,1.,0.)*gDH.y);}else if(gDH.x!=0.||gDH.y!=0.){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 g=sign(dt)*(gDH.x*r1+gDH.y*r2);normal=normalize(abs(dt)*normal-g);}").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gE;if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vQ.xz+normalize(cross(dFdx(vQ),dFdy(vQ))).xz*2.2-uLR.xy)/uLR.zw).rgb*uNight*1.5*exp(-max(vT.y-1.8,0.)*.18)*step(vK.x,63.5);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(gR>.75)reflectedLight.indirectSpecular*=.4;
#ifdef ENVMAP_TYPE_PMREM
if(gGl>0.){vec3 wr=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(wr.x,wr.z);vec2 ho=vQ.xz*.06;float sk=.10+.16*h1(floor(az*7.+ho.x*.7+ho.y)+3.)+.05*h1(floor(az*31.+ho.y*2.));float up=smoothstep(sk-.012,sk+.012,wr.y);vec3 ev=textureLod(envMap,envMapRotation*vec3(wr.x,max(wr.y,.05),wr.z),roughnessToMip(.05)).rgb*envMapIntensity;ev=mix(ev*vec3(.20,.21,.20)*(.55+.9*h1(floor(az*13.+ho.x))),ev,up);float fr=.11+.78*pow(1.-clamp(dot(geometryViewDir,normal),0.,1.),4.);totalEmissiveRadiance+=ev*fr*min(gGl,1.);reflectedLight.indirectSpecular*=1.-min(gGl,1.);}
#endif`)},e}function gf(t,e,n,i){let a=n?256:512,r=document.createElement("canvas"),o=a*4,f=a*6;r.width=o,r.height=f;let h=r.getContext("2d",{willReadFrequently:!0});h.drawImage(e,0,0,o,f);let c=h.getImageData(0,0,o,f).data;h.clearRect(0,0,o,f),h.drawImage(t,0,0,o,f);let u=h.getImageData(0,0,o,f).data,l=new Uint8Array(a*a*4*24);for(let p=0;p<24;p++){let v=p%4*a,d=(p>>2)*a;for(let m=0;m<a;m++){let x=((d+a-1-m)*o+v)*4,_=(p*a*a+m*a)*4;for(let y=0;y<a;y++,x+=4,_+=4)l[_]=u[x],l[_+1]=u[x+1],l[_+2]=u[x+2],l[_+3]=c[x]}}let g=new ps(l,a,a,24);return g.format=an,g.type=Gn,g.colorSpace=Vn,g.generateMipmaps=!0,g.minFilter=Sn,g.magFilter=rn,g.anisotropy=i,g.wrapS=g.wrapT=ds,g.needsUpdate=!0,g}var T_=["house","shed","hshop","aptL","apt","hotel","office","shop","factory","logi","school","clinic","green","farm","garage","temple","kinder","roofonly"],cm=3200,A_=2048;function xf(t){let e=new Int32Array(t,0,4),n=e[0],i=e[1],s=e[2];cm=e[3];let r=16,o=new Int16Array(t,r,n*16);r+=n*16*2;let f=new Int16Array(t,r,i*2);r+=i*4;let h=new Int16Array(t,r,s*4);r+=s*8;let c=new Uint8Array(t,r,i*2);r+=i*2;let u=new Uint8Array(t,r,s),l=[];for(let g=0,p=0,v=0;g<n;g++){let d=g*16,m=[],x=[];for(let M=0;M<o[d];M++,p++)m.push([f[p*2]/20,f[p*2+1]/20]),x.push([c[p*2]/4,c[p*2+1]/10]);let _=o[d+8]/1e4,y=Math.cos(_),w=Math.sin(_),C=m[0][0]*y+m[0][1]*w,b=-m[0][0]*w+m[0][1]*y,A=[];for(let M=0;M<o[d+5];M++,v++)A.push([u[v],C+h[v*4]/20,C+h[v*4+1]/20,b+h[v*4+2]/20,b+h[v*4+3]/20]);let I=0,k=0,P=0;m.forEach((M,S)=>{let R=m[(S+1)%m.length];I+=M[0]/m.length,k+=M[1]/m.length,P+=M[0]*R[1]-R[0]*M[1]});let N=o[d+7],D=o[d+11]&65535,z=o[d+12]&65535,E=o[d+13]&65535,T=(M)=>(M/255)**2;l.push({i:g,r:m,ed:x,parts:A,an:_,c:y,s:w,h:o[d+1]/10,g:o[d+2]/10,use:o[d+3],st:o[d+4],front:o[d+6],sty:N&7,era:N>>3&3,sub:N>>5&31,ax:o[d+9],ay:o[d+10],rc:[T(D&255),T(D>>8),T(z&255)],old:(z>>8)/255,k0:T_[E&255],fl:E>>8,grp:o[d+14],fd:o[d+15]/10,cx:I,cz:k,a:Math.abs(P)/2})}return l}var R_=(t,e=0.42)=>{let n=Jt(t),i=n[0]*0.3+n[1]*0.59+n[2]*0.11;return n.map((s)=>s+(i-s)*e)},$e=(t,e)=>t.map((n)=>R_(n,e)),Se=(t,e)=>e[t()*e.length|0],Tn=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Bi=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],$s=(t)=>t[0]*0.3+t[1]*0.59+t[2]*0.11,jr=$e([15526886,15790060,15131870,15724266,14671059,13617856,12170152,9407365,6974317,4671820,15724010,4608098,11117466,13089186,15328989,14209734,15855854,14934491,13223358,8222317]),Lc=$e([9068348,10843723,7227952,3816253,9209984,8149576,4868684,10122064]),lm=$e([15327179,14931647,15722456,14272942,15394010,13350808,14207929,15130064,15789024,13616308]),Ic=$e([11109219,12032635,9333586,12757386,10194818,8088156,11374452,13219742]),bf=$e([15130576,14472128,13616562,15328472,14011837,13221286,12896705,14272699,14933197,12168601]),hm=$e([15130576,14273973,13483423,15328472,13219734]),Ja=$e([4930350,3878953,6047542,7034692]),Dc=$e([11902854,13220259,14867664,10914674,14208960,15526111,12562072,10259066]),Nc=$e([15790316,15197663,14672612,15987180,13880770,12896459,5593180,14866888]),Yr=$e([14672868,13620952,15132127,12832208,14211280,12175051,15329766,13358025]),Ie={w:Jt(15263974),s:Jt(11120048),b:Jt(2829358),z:Jt(5981750)},Me=Jt(15329508),Cn=Jt(11843771),Fc=Jt(11052703),pn=Jt(3421754),vf=$e([7029286,9067060,4861728,3092788,10120002,7303022,3752526,8014636]),C_=$e([3948356,4473407,3487804,5591114]);function di(t,e){let n=t.length,i=[];for(let s=0;s<n;s++){let a=t[(s+n-1)%n],r=t[s],o=t[(s+1)%n],f=r[0]-a[0],h=r[1]-a[1],c=o[0]-r[0],u=o[1]-r[1],l=Math.hypot(f,h)||1,g=Math.hypot(c,u)||1,p=[h/l,-f/l],v=[u/g,-c/g],d=p[0]+v[0],m=p[1]+v[1],x=d*d+m*m,_=x>0.2?Math.min(2/x,1.7):1;i.push([r[0]+d*e*_,r[1]+m*e*_])}return i}var bs=(t,e,n=0)=>{let i=e[0]-t[0],s=e[1]-t[1],a=Math.hypot(i,s)||0.000001;return{x:t[0],z:t[1],tx:i/a,tz:s/a,nx:-s/a,nz:i/a,L:a,i:n}},vs=(t)=>t.map((e,n)=>bs(e,t[(n+1)%t.length],n)),xe=(t,e,n,i)=>[t.x+t.tx*e+t.nx*n,i,t.z+t.tz*e+t.nz*n],Qs=(t,e,n,i=0)=>{let s=xe(t,e,i,0);return{...t,x:s[0],z:s[2],L:n-e}},Js=(t,e,n,i)=>{let s=xe(t,n,i,0);return{x:s[0],z:s[2],tx:-t.tx,tz:-t.tz,nx:-t.nx,nz:-t.nz,L:n-e,i:t.i}},Zs=(t,e,n,i,s)=>{let a=xe(t,e,s>0?i:n,0),r=xe(t,e,s>0?n:i,0);return bs([a[0],a[2]],[r[0],r[2]],t.i)},cn=(t,e=Cn,n=90)=>{t.c3(e),t.mat(Ht.plain,0,1,n)},Re=(t,e,n=150)=>{t.c3(e),t.mat(Ht.plain,0,0,n)};function ai(t,e,n,i,s,a,r={}){let{G:o,N:f}=t,h=r.c||t.sash,c=r.t||(s>1?Ht.slide:Ht.fix),u=t.R()*255|0,l=t.R()*15|0;if(o)o.D=60,o.c3(h).open(e,n,i,s,a,r.o??0.012,c,u,l*16+1,r.lit??118);if(f){cn(f,h,110);let g=0.032,p=0.045+(r.o||0),v=0.05;if(f.box(e,n,n+v,0,p,i,i+a,7).box(e,n+s-v,n+s,0,p,i,i+a,7).box(e,n+v,n+s-v,0,p,i+a-v,i+a,17).box(e,n+v,n+s-v,0,p+0.012,i,i+g+0.015,9),c===Ht.slide){let d=s>2.9?4:2,m=(s-0.1)/d;for(let x=1;x<d;x++)f.box(e,n+0.05+m*x-0.018,n+0.05+m*x+0.018,0,p-0.018,i+v,i+a-v,7)}if(r.sill!==0&&a<1.8)f.box(e,n-0.03,n+s+0.03,0,0.075,i-0.03,i,15);if(r.shut)f.box(e,n-0.05,n+s+0.05,0,0.17,i+a,i+a+0.22,23),f.box(e,n-0.05,n,0,0.075,i,i+a,7).box(e,n+s,n+s+0.05,0,0.075,i,i+a,7);if(r.grid){let d=Math.round(s/0.12);for(let m=0;m<=d;m++)f.box(e,n+(s-0.02)*m/d,n+(s-0.02)*m/d+0.02,0.07,0.09,i-0.02,i+a+0.02,7);f.box(e,n,n+s,0.065,0.095,i+0.1,i+0.13,9).box(e,n,n+s,0.065,0.095,i+a-0.13,i+a-0.1,9)}if(r.hood)f.box(e,n-0.08,n+s+0.08,0,0.28,i+a+0.06,i+a+0.1,31)}}var ta=(t,e,n,i,s=0.32,a=0)=>{t.c3(Jt(14605264)),t.mat(Ht.plain,0,0,120),t.box(e,n,n+0.8,s-0.28,s,i+0.06,i+0.62,14),t.c3(Jt(14605264)).open(e,n,i+0.06,0.8,0.56,s,Ht.ac,a),Re(t,Jt(5592666)),t.box(e,n+0.08,n+0.16,s-0.28,s,i,i+0.06,7).box(e,n+0.64,n+0.72,s-0.28,s,i,i+0.06,7)},fm=(t,e,n,i,s,a)=>{Re(t,a,130),t.box(e,n,n+0.075,0,0.065,i,s,15)},_s=(t,e,n,i,s,a,r=0.05)=>{Re(t,a,110),t.box(e,n,n+0.06,r,r+0.06,i,s,47)},Uc=(t,e,n,i,s=0)=>{cn(t,pn,100),t.box(e,n,n+0.12,s,s+0.09,i,i+0.2,14),t.c3(Me).open(e,n+0.01,i+0.02,0.1,0.16,s+0.092,Ht.lamp,0,0,255)};function zc(t,e,n,i,s,a,r,o,f,h=0,c={}){let{G:u,N:l}=t,g=c.h||1.1,p=i-n,d=a-(c.drop??0.24),m=t.g,x=c.ends===0?[]:[[Zs(e,n,0,s,-1),2],[Zs(e,i,0,s,1),4]];if(u){u.D=110,u.c3(Tn(o,0.94)),u.mat(f,h,0,0),u.box(e,n,i,0,s,d,a,r===0?24:31,m);let _=a+g;if(r===0){u.face(e,n,i,d,_,s,m),u.face(Js(e,n,i,s-0.12),0,p,a,_,0,m);for(let[y,w]of x)u.face(y,0,y.L,d,_,0,m),u.face(Js(y,0,y.L,-0.12),0,y.L,a,_,0,m)}else{let y=[Ht.bars,Ht.bars,Ht.gpanel,Ht.gpanel][r],w=r===1?c.rail||Cn:r===2?Jt(10466483):c.rail||o;u.c3(w).open(e,n,a,p,g,s,y,h,0,0),u.open(Js(e,n,i,s),0,a,p,g,0,y,h,0,0);for(let[C]of x)u.open(C,0,a,C.L,g,0,y,h,0,0),u.open(Js(C,0,C.L,0),0,a,C.L,g,0,y,h,0,0)}}if(l){cn(l,c.rail||(r===0?t.sash:Cn),110);let _=a+g;l.box(e,n-0.02,i+0.02,s-0.13,s+0.02,_,_+0.035,31);for(let[y]of x)l.box(y,0,y.L,-0.13,0.02,_,_+0.035,31);if(r===0&&c.hand!==0){l.box(e,n+0.05,i-0.05,s-0.08,s-0.04,_+0.16,_+0.2,31);for(let y=0,w=Math.max(1,Math.round(p/1.2));y<=w;y++)l.box(e,n+0.05+(p-0.14)*y/w,n+0.09+(p-0.14)*y/w,s-0.08,s-0.04,_,_+0.16,39)}if(r===1||r===2)for(let y=0,w=Math.max(1,Math.round(p/1.25));y<=w;y++)l.box(e,n+(p-0.05)*y/w,n+(p-0.05)*y/w+0.05,s-0.05,s+0.008,a,_,47)}}class Za{constructor(t,e,n){this.b=t,this.E=e,this.pit=n,this.P=t.parts.filter((r)=>r[0]<8),this.sp=Math.min(n*0.55,0.22);let i=t.r,s=1e9,a=1e9;for(let r of i)s=Math.min(s,r[0]*t.c+r[1]*t.s),a=Math.min(a,-r[0]*t.s+r[1]*t.c);this.u0=s,this.v0=a}loc(t,e){return[t*this.b.c+e*this.b.s,-t*this.b.s+e*this.b.c]}w(t,e,n){let i=this.b;return[t*i.c-e*i.s,n,t*i.s+e*i.c]}ph(t,e,n){let[i,s,a,r,o]=t;if(e<s-0.06||e>a+0.06||n<r-0.06||n>o+0.06)return-1;let f=Math.max(0,Math.min(e-s,a-e)),h=Math.max(0,Math.min(n-r,o-n)),c=this.sp;switch(i){case 0:return 0.1;case 1:return Math.min(f,h)*this.pit;case 2:return h*this.pit;case 3:return f*this.pit;case 4:return Math.max(0,a-e)*c;case 5:return Math.max(0,o-n)*c;case 6:return Math.max(0,e-s)*c;default:return Math.max(0,n-r)*c}}y(t,e){let[n,i]=this.loc(t,e),s=-1;for(let a of this.P)s=Math.max(s,this.ph(a,n,i));return this.E+Math.max(0,s)}breaks(t){let e=[],[n,i]=this.loc(t.x,t.z),s=t.tx*this.b.c+t.tz*this.b.s,a=-t.tx*this.b.s+t.tz*this.b.c,r=(o,f,h)=>{if(Math.abs(f)>0.2){let c=(h-o)/f;if(c>0.05&&c<t.L-0.05)e.push(c)}};for(let[o,f,h,c,u]of this.P){if(r(n,s,f),r(n,s,h),r(i,a,c),r(i,a,u),o===2||o===1)r(i,a,(c+u)/2);if(o===3||o===1)r(n,s,(f+h)/2);if(o===1){let l=Math.min(h-f,u-c)/2;r(n,s,f+l),r(n,s,h-l),r(i,a,c+l),r(i,a,u-l)}}return e}max(t){let[e,n,i,s,a]=t;return this.E+(e===0?0.1:e===1?Math.min(i-n,a-s)/2*this.pit:e===2?(a-s)/2*this.pit:e===3?(i-n)/2*this.pit:e===4||e===6?(i-n)*this.sp:(a-s)*this.sp)}}var um=(t,e,n,i,s)=>[Et((t.ax+1+(e-i)*2)/A_,0,1)*65535,Et((t.ay+1+(n-s)*2)/cm,0,1)*65535];function $n(t,e,n,i,s){let a=e.b,r=n.length,o=n.map((b)=>e.w(b[0],b[1],b[2])),f=o[0],h=o[1],c=o[r-1],u=h[0]-f[0],l=h[1]-f[1],g=h[2]-f[2],p=c[0]-f[0],v=c[1]-f[1],d=c[2]-f[2],m=l*d-g*v,x=g*p-u*d,_=u*v-l*p,y=Math.hypot(m,x,_)||1;m/=y,x/=y,_/=y;let w=x<0?-1:1;m*=w,x*=w,_*=w,t.grow(r);let C=t.n;n.forEach((b,A)=>{if(a.ax>=0){let k=um(a,b[0],b[1],e.u0,e.v0);t.W=k[0],t.H=k[1]}let I=o[A];t.v(I[0],I[1],I[2],m,x,_,i(b),s(b))});for(let b=1;b<r-1;b++)if(w>0)t.tri3(C,C+b,C+b+1);else t.tri3(C,C+b+1,C+b)}function Jr(t,e,n,i){let{G:s,N:a,b:r}=t,{E:o,pit:f,sp:h}=e,c=t.seed,u=r.ax>=0;if(s)s.D=120,s.c3(t.roofC),s.mat(n,c,0,u?0:1);if(e.P.forEach((l,g)=>{let[p,v,d,m,x]=l,_=(v+d)/2,y=(m+x)/2,w=d-v,C=x-m,b=Math.sqrt(1+f*f),A=Math.sqrt(1+h*h),I=e.max(l);if(!s)return;let k=(N)=>N[0],P=(N)=>N[1];if(p===0){let N=o+0.1;s.mat(Mt.sheet,c,0,u?0:1),$n(s,e,[[v,x,N],[d,x,N],[d,m,N],[v,m,N]],k,P),s.mat(n,c,0,u?0:1);return}if(p===1){let N=Math.min(w,C)/2,D=w>=C?[v+N,y,I]:[_,m+N,I],z=w>=C?[d-N,y,I]:[_,x-N,I],E=[v,m,o],T=[d,m,o],M=[d,x,o],S=[v,x,o];if(w>=C)$n(s,e,[S,M,z,D],k,(R)=>(x-R[1])*b),$n(s,e,[T,E,D,z],k,(R)=>(R[1]-m)*b),$n(s,e,[M,T,z],P,(R)=>(d-R[0])*b),$n(s,e,[E,S,D],P,(R)=>(R[0]-v)*b);else $n(s,e,[M,T,D,z],P,(R)=>(d-R[0])*b),$n(s,e,[E,S,z,D],P,(R)=>(R[0]-v)*b),$n(s,e,[S,M,z],k,(R)=>(x-R[1])*b),$n(s,e,[T,E,D],k,(R)=>(R[1]-m)*b)}else if(p===2)$n(s,e,[[v,x,o],[d,x,o],[d,y,I],[v,y,I]],k,(N)=>(x-N[1])*b),$n(s,e,[[d,m,o],[v,m,o],[v,y,I],[d,y,I]],k,(N)=>(N[1]-m)*b);else if(p===3)$n(s,e,[[d,x,o],[d,m,o],[_,m,I],[_,x,I]],P,(N)=>(d-N[0])*b),$n(s,e,[[v,m,o],[v,x,o],[_,x,I],[_,m,I]],P,(N)=>(N[0]-v)*b);else{let N=(z,E)=>o+e.ph(l,z,E),D=p===4?(z)=>(d-z[0])*A:p===5?(z)=>(x-z[1])*A:p===6?(z)=>(z[0]-v)*A:(z)=>(z[1]-m)*A;$n(s,e,[[v,x,N(v,x)],[d,x,N(d,x)],[d,m,N(d,m)],[v,m,N(v,m)]],p===4||p===6?P:k,D)}}),a&&i)P_(t,e,n,i)}function P_(t,e,n,i){let{N:s,b:a}=t,r=i.ov,o=i.c||Me,f=i.g||o,h=n===Mt.kawara?0.2:0.16,c=(u,l,g,p)=>e.P.some((v,d)=>d!==p&&v[0]!==0&&e.ph(v,u,l)>=0&&e.E+e.ph(v,u,l)>g-0.02);e.P.forEach((u,l)=>{let[g,p,v,d,m]=u;if(g===0){let S=[[p,m],[v,m],[v,d],[p,d]];S.forEach((R,L)=>{let F=S[(L+1)%4],B=[(R[0]+F[0])/2,(R[1]+F[1])/2];if(c(B[0],B[1],e.E+0.1,l))return;let U=e.w(...R,0),V=e.w(...F,0),W=bs([U[0],U[2]],[V[0],V[2]]);Re(s,o,130),s.box(W,0,W.L,-r-0.02,0.02,e.E-0.1,e.E+0.16,27)});return}let x=[[p,m],[v,m],[v,d],[p,d]],_=(S)=>e.E+Math.max(0,e.ph(u,S[0],S[1]));for(let S=0;S<4;S++){let R=x[S],L=x[(S+1)%4],F=[(R[0]+L[0])/2,(R[1]+L[1])/2],B=_(R),U=_(L),V=_(F),X=e.w(...R,0),j=e.w(...L,0),et=bs([X[0],X[2]],[j[0],j[2]]),gt=Math.abs(V-e.E)<0.02&&Math.abs(B-U)<0.02,ct=-1,tt=[];for(let K=0;K<=6;K++){let rt=(K+0.5)/6,nt=R[0]+(L[0]-R[0])*rt,dt=R[1]+(L[1]-R[1])*rt,wt=K===6||c(nt,dt,_([nt,dt]),l);if(!wt&&ct<0)ct=K;if(wt&&ct>=0)tt.push([ct/6*et.L,K/6*et.L]),ct=-1}for(let[K,rt]of tt)if(gt){Re(s,o,130),s.box(et,K,rt,-0.02,0.012,e.E-h,e.E+0.01,1),Re(s,i.soffit||Tn(Me,0.9),180);let nt=(dt,wt,Tt)=>xe(et,dt,wt,Tt);s.quad(nt(K,-r-0.03,e.E-h),nt(rt,-r-0.03,e.E-h),nt(rt,0.012,e.E-h),nt(K,0.012,e.E-h)),Re(s,f,100),s.box(et,K,rt,0.012,0.115,e.E-0.13,e.E-0.035,23),cn(s,Tn(f,0.45),120),s.box(et,K,rt,0.03,0.1,e.E-0.06,e.E-0.05,8)}else{let nt=[K];if(Math.abs(V-(B+U)/2)>0.05)nt.push(et.L/2);nt.push(rt);for(let dt=0;dt<nt.length-1;dt++){let wt=nt[dt],Tt=nt[dt+1];if(Tt-wt<0.05)continue;let It=(Ue)=>{let q=Ue/et.L;return _([R[0]+(L[0]-R[0])*q,R[1]+(L[1]-R[1])*q])},Nt=It(wt),oe=It(Tt);Re(s,o,130),s.quad(xe(et,wt,0.02,Nt-h-0.03),xe(et,Tt,0.02,oe-h-0.03),xe(et,Tt,0.02,oe+0.03),xe(et,wt,0.02,Nt+0.03)),s.quad(xe(et,wt,0.02,Nt+0.03),xe(et,Tt,0.02,oe+0.03),xe(et,Tt,-0.09,oe+0.035),xe(et,wt,-0.09,Nt+0.035)),Re(s,i.soffit||Tn(Me,0.9),180);let _e=-r-0.03;s.quad(xe(et,wt,_e,Nt-h),xe(et,Tt,_e,oe-h),xe(et,Tt,0.02,oe-h),xe(et,wt,0.02,Nt-h))}}}if(g>3)return;let y=(p+v)/2,w=(d+m)/2,C=v-p,b=m-d,A=Math.min(C,b)/2,I=e.max(u),k=(S,R,L,F)=>{s.bar(S,R,L,F)},P=n===Mt.kawara||n===Mt.ftile;s.c3(Tn(t.ridge||t.roofC,P?0.8:0.85)),s.mat(P?Mt.sheet:Ht.plain,0,P?0:1,P?1:110);let N=n===Mt.kawara?0.11:0.09,D=n===Mt.kawara?0.13:0.035,z=I+D*0.6,E=g===1?C>=b?[p+A,w]:[y,d+A]:g===2?[p,w]:[y,d],T=g===1?C>=b?[v-A,w]:[y,m-A]:g===2?[v,w]:[y,m],M=(S,R,L,F)=>{let B=0,U=1;for(let V=0;V<8&&c(S[0]+(R[0]-S[0])*(B+0.02),S[1]+(R[1]-S[1])*(B+0.02),L+(F-L)*B,l);V++)B+=0.125;for(let V=0;V<8&&c(S[0]+(R[0]-S[0])*(U-0.02),S[1]+(R[1]-S[1])*(U-0.02),L+(F-L)*U,l);V++)U-=0.125;if(U-B>0.1){let V=(W)=>e.w(S[0]+(R[0]-S[0])*W,S[1]+(R[1]-S[1])*W,L+(F-L)*W);k(V(B),V(U),N,D)}};if(Math.hypot(T[0]-E[0],T[1]-E[1])>0.2){if(M(E,T,z,z),n===Mt.kawara&&g>1)for(let S of[E,T]){let R=e.w(S[0],S[1],I);s.box(bs([R[0]-a.c*0.16,R[2]-a.s*0.16],[R[0]+a.c*0.16,R[2]+a.s*0.16]),0,0.32,-0.16,0.16,I-0.1,I+0.42,47)}}if(g===1){let S=e.E+D*0.5;if(C>=b)M([p,d],E,S,z),M([p,m],E,S,z),M([v,d],T,S,z),M([v,m],T,S,z);else M([p,d],E,S,z),M([v,d],E,S,z),M([p,m],T,S,z),M([v,m],T,S,z)}})}function ea(t,e,n,i,s={}){let{G:a,b:r}=t;if(!a)return;let o=es.triangulateShape(e.map((u)=>new Kt(u[0],u[1])),[]),f=1e9,h=1e9;for(let u of r.r)f=Math.min(f,u[0]*r.c+u[1]*r.s),h=Math.min(h,-u[0]*r.s+u[1]*r.c);a.D=120,a.c3(s.c||t.roofC),a.mat(i,t.seed,0,r.ax>=0&&!s.c?0:1),a.grow(e.length);let c=a.n;for(let u of e){let l=u[0]*r.c+u[1]*r.s,g=-u[0]*r.s+u[1]*r.c,p=r.ax>=0?um(r,l,g,f,h):[0,0];a.W=p[0],a.H=p[1],a.v(u[0],n,u[1],0,1,0,s.rot?g:l,s.rot?l:g)}for(let[u,l,g]of o)if((e[l][0]-e[u][0])*(e[g][1]-e[u][1])-(e[l][1]-e[u][1])*(e[g][0]-e[u][0])>0)a.tri3(c+u,c+g,c+l);else a.tri3(c+u,c+l,c+g)}function Zr(t,e,n,i,s,a=0.2){let{G:r}=t,o=di(e,a);if(!r)return;r.D=110,e.forEach((f,h)=>{let c=(h+1)%e.length,u=e[c],l=o[c],g=o[h];if(Math.hypot(u[0]-f[0],u[1]-f[1])<0.05)return;r.c3(t.cope||Cn),r.mat(Ht.plain,0,1,120),r.quad([f[0],n,f[1]],[u[0],n,u[1]],[l[0],n,l[1]],[g[0],n,g[1]]),r.c3(Tn(s.c,0.85)),r.mat(s.k,t.seed,0,0),r.quad([l[0],n-i,l[1]],[g[0],n-i,g[1]],[g[0],n,g[1]],[l[0],n,l[1]])})}function pi(t,e,n,i,s,a={}){let{G:r}=t;if(!r||e.L<0.02)return;r.D=t.dirt;let o=t.g,f=a.fd??t.fd,h=e.i*1.37%3,c=(g,p,v,d,m)=>{if(p-g<0.01||d-v<0.01)return;r.c3(m.c),r.mat(m.k,t.seed+(m.s||0),0,v<o+0.05?f:0),r.face(e,g,p,v,d,a.o||0,o,h)};if(!a.zone)return c(0,e.L,n,i,s);let u=[0,e.L],l=[n,i];for(let g of a.zone)u.push(Et(g.s0??0,0,e.L),Et(g.s1??e.L,0,e.L)),l.push(Et(g.y0??n,n,i),Et(g.y1??i,n,i));u.sort((g,p)=>g-p),l.sort((g,p)=>g-p);for(let g=0;g<u.length-1;g++){if(u[g+1]-u[g]<0.02)continue;let p=l[0],v=null,d=(u[g]+u[g+1])/2;for(let m=0;m<l.length-1;m++){if(l[m+1]-l[m]<0.01)continue;let x=(l[m]+l[m+1])/2,_=s;for(let y of a.zone)if(d>(y.s0??-1)&&d<(y.s1??1e9)&&x>(y.y0??-1e9)&&x<(y.y1??1e9)){_=y.m;break}if(_!==v){if(v)c(u[g],u[g+1],p,l[m],v);p=l[m],v=_}}if(v)c(u[g],u[g+1],p,l.at(-1),v)}}function $r(t,e,n,i,s,a){let{G:r}=t;if(!r||e.L<0.02)return;let o=[0,...i.breaks(e).sort((p,v)=>p-v),e.L],f=1e9,h=o.map((p)=>{let v=Et(p,0.03,e.L-0.03),d=xe(e,v,-0.02,0);return i.y(d[0],d[2])-0.015}),c=[];for(let p=0;p<o.length-1;p++){if(o[p+1]-o[p]<0.02)continue;let v=(x)=>{let _=xe(e,x,-0.02,0);return i.y(_[0],_[2])-0.015},d=v(o[p]+0.012),m=v(o[p+1]-0.012);c.push([o[p],o[p+1],d,m]),f=Math.min(f,d,m)}pi(t,e,n,f,s,{zone:a});let u=s;if(a){for(let p of a)if((p.s0??0)<=0.01&&(p.s1??1e9)>=e.L-0.01&&(p.y1??1e9)>f){u=p.m;break}}r.D=t.dirt,r.c3(u.c),r.mat(u.k,t.seed+(u.s||0),0,0);let l=e.i*1.37%3,g=t.g;for(let[p,v,d,m]of c)if(Math.max(d,m)>f+0.01){let x=xe(e,p,0,f),_=xe(e,v,0,f),y=xe(e,v,0,m),w=xe(e,p,0,d);if(m-f<0.01)r.tri(x,_,w,[p+l,f-g,v+l,f-g,p+l,d-g]);else if(d-f<0.01)r.tri(x,_,y,[p+l,f-g,v+l,f-g,v+l,m-g]);else r.quad(x,_,y,w,[p+l,f-g,v+l,f-g,v+l,m-g,p+l,d-g])}return f}var _n=(t,e)=>t.b.ed[e]||[0,26];class gm{constructor(){this.m=new Map}ok(t,e,n,i,s,a=0.22){let r=this.m.get(t.i)||[];for(let[o,f,h,c]of r)if(n<f+a&&n+i>o-a&&e<c+0.08&&e+s>h-0.08)return!1;return n>=0.22&&n+i<=t.L-0.22}put(t,e,n,i,s){let a=this.m.get(t.i);if(!a)this.m.set(t.i,a=[]);a.push([n,n+i,e,e+s])}}var kc=(t)=>{let e=0;for(let[o,f,h,c,u]of t)if(o&&o<4)e=Math.max(e,o===1?Math.min(h-f,u-c)/2:o===2?(u-c)/2:(h-f)/2);if(e)return e;let[n,i,s,a,r]=t[0];return n===4||n===6?s-i:r-a};function _f(t,e){let{b:n,G:i,N:s,R:a,g:r}=t,o=n.parts.filter((q)=>q[0]<8),f=qe(Math.floor(n.cx/44)*73856093^Math.floor(n.cz/44)*19349663|0),h=n.h,c=Math.max(n.fl,Math.floor((h-(o[0]?.[0]?1.6:0.4))/2.75)>n.fl&&h/n.fl>3.9?n.fl+1:n.fl);for(let q=0;q<3;q++)f();let u=n.k0==="temple"?3:n.era>0?0:n.old>0.6?3:n.old>0.36?2:n.old<0.08&&a()<0.35?0:1,l=a()<0.45?f:a;t.style=u;let g=o.length&&o[0][0]!==0,p=g?[0.4,0.48,0.55,0.72][u]:0,v=n.r;if(p){if(v=di(n.r,p),v.some((Ft,Q)=>{let at=v[(Q+1)%v.length],ot=n.r[Q],bt=n.r[(Q+1)%v.length];return(at[0]-Ft[0])*(bt[0]-ot[0])+(at[1]-Ft[1])*(bt[1]-ot[1])<=0.01}))p=0.16,v=di(n.r,p)}let d=h,m=0.4,x=null;if(g){let q=o.some((at)=>at[0]&&at[0]<4)?1:4,Ft=kc(o),Q=c*2.85+0.35;if(q<4){m=Et((h-Q)/Ft,u===3?0.42:0.3,0.62),d=h-m*Ft;let at=c*2.42+0.42;if(d<at)d=at,m=Math.max(0.08,(h-d)/Ft);if(d>Q+0.8)d=Q+0.8,m=Math.min(0.8,(h-d)/Ft)}else{let at=Et(h-Q,Ft*0.08,Ft*0.24);d=h-at,m=0.3}if(x=new Za(n,r+d,m),q>3)x.sp=(h-d)/Ft}t.ov=p;let _=Math.max(2.45,(d-0.5)/c),y=(q)=>r+0.5+q*_,w=vs(v),C=g?null:r+h,b,A,I,k=null,P=a();if(u===0){let q=Se(l,jr),Ft=$s(q)<0.12;b={k:Se(l,[Mt.plain,Mt.plain,Mt.line,Mt.rib,Mt.stone,Mt.stucco]),c:q};let Q=l();A=Q<0.42?{k:Mt.wood,c:Se(l,Lc.slice(0,3))}:Q<0.72?{k:Se(l,[Mt.stone,Mt.brick2,Mt.plain]),c:Ft?Jt(15131870):Se(l,jr.slice(5,8))}:{k:Mt.stone,c:Se(l,Lc.slice(3))},I=P<0.5?Ie.b:P<0.85?Ie.w:Ie.s}else if(u===1)b={k:Se(l,[Mt.line,Mt.stone,Mt.plain,Mt.stucco,Mt.brick2]),c:Se(l,lm)},A={k:Se(l,[Mt.brick,Mt.brick2,Mt.stone,Mt.ashlar]),c:Se(l,Ic)},I=P<0.6?Ie.w:P<0.85?Ie.z:Ie.s;else if(u===2)b={k:l()<0.7?Mt.stucco:Mt.line,c:Se(l,bf)},A={k:Mt.brick2,c:Se(l,Ic)},I=P<0.55?Ie.z:Ie.s;else b={k:a()<0.6?Mt.plaster:Mt.stucco,c:Se(a,hm)},A={k:Mt.clap,c:Se(a,Ja)},I=P<0.6?Ie.z:Ie.s;t.sash=I,t.fd=20,t.dirt=[26,60,120,150][u];let N=n.ax>=0,D=$s(n.rc),z=u===3?D<0.33?Mt.kawara:Mt.seam:u===2?a()<0.55&&D<0.3?Mt.kawara:Mt.slate:u===1?a()<0.22?Mt.ftile:Mt.slate:o[0]?.[0]>3?Mt.seam:a()<0.72?Mt.slate:a()<0.5?Mt.ftile:Mt.seam;t.roofC=N?n.rc:n.rc,t.ridge=n.rc;let E=w[n.front]?n.front:0,T=w[E],M=-1,S=0;if(w.forEach((q,Ft)=>{let Q=q.L*(q.nz-0.25)*(_n(t,Ft)[1]<1?0.4:1);if(q.nz>0.35&&Q>S)S=Q,M=Ft}),M<0)w.forEach((q,Ft)=>{if(q.L>S&&q.nz>-0.4)S=q.L,M=Ft});let R=w[M],L=new gm,F=t.seed,B=u===3?1.74:a()<0.55?1.24:0.94,U=2.26,V=r+0.42,W=T.L<3?(T.L-B)/2:a()<0.5?0.55:T.L-B-0.55,X=T.L>B+0.5&&!e,j=c>=3&&T.L>4.6&&a()<0.6&&!e,et=0;if(j){if(et=W<T.L/2?T.L-3.1:0.4,et<W+B+0.3&&et+2.7>W-0.3)W=et>T.L/2?0.3:T.L-B-0.3;L.put(T,r,et,2.7,2.6)}if(X)L.put(T,V-0.4,W-0.25,B+0.5,U+0.6);let gt=new Map,ct=(q,Ft)=>{if(!gt.has(q))gt.set(q,[]);gt.get(q).push(Ft)},tt=y(1)-0.12;if(u===0){let q=a();if(q<0.45&&X){let Ft=Math.min(T.L,2.2+a()*1.4),Q=W<T.L/2?0:T.L-Ft;ct(E,{s0:Q,s1:Q+Ft,m:A})}else if(q<0.62&&c>1)w.forEach((Ft,Q)=>ct(Q,{y1:tt,m:A}));else if(q<0.85){let Ft=Math.min(R.L,3.4+a()*1.5),Q=a()<0.5?0:R.L-Ft;if(ct(M,{s0:Q,s1:Q+Ft,m:A}),E!==M&&T.L>3)ct(E,{s0:T.L*0.5,m:A})}}else if(u===1&&c>1){if(a()<0.62)k=a()<0.7,w.forEach((q,Ft)=>ct(Ft,{y1:tt,m:A}));else if(a()<0.5)ct(E,{s0:W<T.L/2?0:T.L*0.55,s1:W<T.L/2?T.L*0.45:T.L,m:A})}else if(u===3){if(a()<0.7){let q=a()<0.55?r+1.35:y(1)-0.3;w.forEach((Ft,Q)=>ct(Q,{y1:q,m:A}))}}let K=t.gmin-0.3;if(w.forEach((q,Ft)=>{if(x)$r(t,q,K,x,b,gt.get(Ft));else pi(t,q,K,C,b,{zone:gt.get(Ft)})}),s&&k)Re(s,I===Ie.w?Me:Tn(b.c,0.7)),w.forEach((q)=>s.box(q,-0.02,q.L+0.02,0,0.035,tt-0.07,tt+0.07,27));let rt=null,nt=u===0?Se(a,[0,0,3,1]):u===1?Se(a,[0,0,0,1]):Se(a,[1,1,3,0]),dt=u===0&&a()<0.5?A:b,wt=(q,Ft,Q,at,ot)=>{if(zc(t,q,Ft,Q,at,y(ot)-0.1,nt,nt===3?Me:dt.c,nt===0?dt.k:Mt.plain,F,{rail:nt===0?void 0:I===Ie.b?pn:Cn}),s&&nt===0&&Tt()<0.6){let bt=y(ot)-0.34;Re(s,Me)}},Tt=qe(n.i*31+5);if(c>1){for(let q of n.parts)if(q[0]===8){let[Ft,,Q]=x?x.w((q[1]+q[2])/2,(q[3]+q[4])/2,0):[0,0,0];if(!x)break;let at=null,ot=9;if(w.forEach((ft)=>{let _t=(Ft-ft.x)*ft.nx+(Q-ft.z)*ft.nz,St=(Ft-ft.x)*ft.tx+(Q-ft.z)*ft.tz;if(_t>0&&_t<ot&&St>0.3&&St<ft.L-0.3)ot=_t,at=[ft,St,_t]}),!at)continue;let[bt,lt,Rt]=at,Ct=Math.abs(bt.tx*n.c+bt.tz*n.s)>0.7,G=Ct?q[2]-q[1]:q[4]-q[3],O=(Ct?q[4]-q[3]:q[2]-q[1])/2+Rt;if(G<1.1||O>3.2)continue;let Z=Math.max(0,lt-G/2),ht=Math.min(bt.L,lt+G/2);if(bt.nz>-0.35&&bt.i!==(X?E:-1)){if(wt(bt,Z,ht,Math.min(O,2),1),rt||=[bt,Z,ht],O>1.3&&a()<0.5)dm(t,bt,Z+0.02,ht-0.02,O-0.06,y(1)-0.34,dt,null,L)}else if(bt.i!==E)dm(t,bt,Z,ht,O,r+2.7,b,z,L)}}if(!rt&&c>1&&R.L>3&&a()<(u===3?0.45:0.8)&&_n(t,M)[1]>1.2){let q=Math.min(R.L,a()<0.4?R.L:2.7+a()*2.4),Ft=q>=R.L-0.3?0:a()<0.5?0.1:R.L-q-0.1,Q=Math.min(R.L,Ft+q),at=X&&M===E&&W+B>Ft&&W<Q;if(wt(R,Ft,Q,at?1.25:0.95+a()*0.35,1),rt=[R,Ft,Q],c>2&&a()<0.5)wt(R,Ft,Q,0.95,2)}let It=(q,Ft,Q,at,ot,bt,lt={})=>{if(Q=Math.round(Q/0.091)*0.091,!L.ok(q,bt,Q,at,ot))return!1;let Rt=xe(q,Q+at/2,0,0);if(x&&bt+ot>Math.min(x.y(...Nt(q,Q)),x.y(...Nt(q,Q+at)))-0.18)return!1;if(!x&&bt+ot>C-0.3)return!1;return L.put(q,bt,Q,at,ot),ai(t,q,Q,bt,at,ot,lt),!0},Nt=(q,Ft)=>{let Q=xe(q,Ft,-0.02,0);return[Q[0],Q[2]]},oe=u===3?2.6:1.69,_e=u===0?a()<0.75:a()<0.55,Ue=[[0.64,0.8],[0.41,1.2],[0.78,0.5],[1.19,0.5],[0.64,0.64]];if(w.forEach((q,Ft)=>{if(q.L<1.35)return;let[,Q]=_n(t,Ft),at=Ft===M||q.nz>0.55,ot=q.nz<-0.5,bt=Q<0.75;for(let lt=0;lt<c;lt++){if(e&&lt===0&&Ft===E)continue;let Rt=y(lt),Ct=Rt+2+(_>2.8?0.08:0);if(bt&&a()<0.55)continue;if(at&&!bt){let G=Math.max(1,Math.min(3,Math.floor((q.L+0.3)/2.75))),O=q.L/G;for(let Z=0;Z<G;Z++){let ht=O*(Z+0.5),ft=rt&&rt[0]===q&&lt===1&&ht>rt[1]&&ht<rt[2],_t=lt===0&&Z===0&&O>3&&u!==2?2.56:oe;if(_t>O-0.6)_t=O>2.2?1.69:1.19;let St=ft||lt===0&&(Z===0||a()<0.5),ut=St?2:u===0&&a()<0.3?0.9:1.12;It(q,lt,ht-_t/2+(a()-0.5)*0.3,_t,ut,Ct-ut,{t:Ht.slide,shut:lt===0&&_e||St&&u<2&&_e,hood:u===2&&!St,sill:St?0:1})||It(q,lt,ht-0.6,1.19,1,Ct-1)}if(lt===0&&q.L>7&&a()<0.3)It(q,lt,q.L-0.9,0.41,1.2,Ct-1.2)}else{let G=Math.floor(q.L/(ot?2.3:2.9)+0.35);for(let O=0;O<G;O++){if(a()<(bt?0.5:0.16))continue;let Z=q.L/G*(O+0.5)+(a()-0.5)*0.5,ht=a();if(u===0&&ht<0.34&&!ot){let ft=a()<0.5?3:2;for(let _t=0;_t<ft;_t++)It(q,lt,Z-ft*0.3+_t*0.6,0.41,1.12,Ct-1.12,{t:Ht.fix})}else if(ot||ht<0.42){let[ft,_t]=Se(a,Ue);It(q,lt,Z-ft/2,ft,_t,Ct-_t,{t:a()<0.55?Ht.frost:ft>1?Ht.slide:Ht.fix,grid:lt===0&&u>0&&a()<0.5})}else{let ft=a()<0.5?1.69:1.19,_t=a()<0.7?0.97:1.12;It(q,lt,Z-ft/2,ft,_t,Ct-_t,{t:Ht.slide,grid:lt===0&&u>1&&a()<0.4,hood:u===2&&a()<0.5,shut:u===0&&lt===0&&a()<0.4})}}}}}),X)L_(t,T,W,B,U,V,u,A,x?x.E:C);if(j){if(i)if(i.D=60,Tt()<0.6)i.c3(Jt(12172477)).open(T,et,r+0.02,2.7,2.45,0.02,Ht.roll,F);else i.c3([0.02,0.02,0.02]).open(T,et,r+0.02,2.7,2.45,0.015,Ht.plain,0,0,230);if(s)cn(s,I,110),s.box(T,et-0.06,et+2.76,0,0.1,r+2.47,r+2.62,31)}if(e)D_(t,T,r,Math.min(3.1,y(1)-r-0.1),{awn:a()<0.6,res:1});if(x)Jr(t,x,z,{ov:p,c:u===0?I===Ie.b||$s(b.c)<0.1?pn:Me:u===1?Me:u===2?Jt(14209216):Se(Ja.length?Tt:a,Ja),g:u===0?D<0.12?pn:Me:u===1?Tt()<0.6?Me:Jt(5982782):Jt(6968904),soffit:u===3?Tn(Ja[3],1.3):void 0});else if(t.cope=u===0?pn:Cn,ea(t,di(v,0.16),C-0.28,Mt.sheet),Zr(t,v,C,0.28,b,0.16),s)Re(s,t.cope,100),w.forEach((q)=>s.box(q,-0.03,q.L+0.03,0,0.035,C-0.1,C+0.012,27));if(s)I_(t,w,L,{s:u,F:T,fi:E,S:R,si:M,Y:y,FH:_,fl:c,Rf:x,ov:p,top:C,m1:b,R:Tt,ds:W,dw:B,hasDoor:X})}function dm(t,e,n,i,s,a,r,o,f){let{G:h,N:c,g:u,R:l}=t;if(s<0.5)return;let g=t.gmin-0.3,p=[Qs(e,n,i,s),Zs(e,n,0,s,-1),Zs(e,i,0,s,1)],v=o?a-0.25:a;if(f.put(e,u,n,i-n,a-u),p.forEach((d)=>{pi(t,d,g,v,r)}),l()<0.7&&i-n>1.3)ai(t,p[0],(i-n)/2-0.32,u+1.75,0.64,0.7,{t:Ht.frost});if(o&&h){h.D=120,h.c3(t.b.rc),h.mat(o===Mt.kawara?Mt.slate:o,t.seed,0,1);let d=(x,_,y)=>xe(e,x,_,y),m=a+0.22;h.quad(d(n-0.2,s+0.25,v-0.06),d(i+0.2,s+0.25,v-0.06),d(i+0.2,0,m),d(n-0.2,0,m)),h.tri(xe(p[1],0,0,v),xe(p[1],s,0,v),d(n,0.01,m)),h.tri(xe(p[2],0,0,v),xe(p[2],s,0,v),d(i,0.01,m))}if(o&&c)Re(c,Me),c.box(e,n-0.2,i+0.2,s+0.22,s+0.26,v-0.2,v-0.04,31)}function L_(t,e,n,i,s,a,r,o,f){let{G:h,N:c,g:u,R:l}=t,g=r===3?Se(l,[Ie.z,Ie.s,Ie.z]):r===0&&l()<0.25?Jt(3092788):Se(l,vf),p=l(),v=l()*255|0;if(h)h.D=50,h.c3(g).open(e,n,a,i,s,0.03,r===3?Ht.hang:Ht.door,v);let d=(t.b.fd||9)+(t.ov||0);for(let b=0.4;b<3&&Y.inRoad;b+=0.2){let A=xe(e,n+i/2,b,0);if(Y.inRoad(A[0],A[2])){d=Math.min(d,b-0.15);break}}let m=Et(d-0.1,0.5,1.35),x=Math.min(r===3?1.1:0.85,m),_=n-0.35,y=n+i+0.35;if(h){Re(h,Jt(10328723),230),h.mat(Mt.ashlar,v,0,0),h.box(e,_-0.1,y+0.1,0,m,Math.min(t.gmin,u)-0.3,a-0.02,15,u);{let b=xe(e,(_+y)/2,m+0.5,0),A=Math.min(ie(b[0],b[2]),u),I=Et(Math.round((a-A)/0.2)-1,0,9),k=(a-A)/(I+1);for(let P=1;P<=I&&(P<3||m+P*0.28<d);P++)h.box(e,_-0.1,y+0.1,m+(P-1)*0.28,m+P*0.28,Math.min(t.gmin,A)-0.3,a-0.02-P*k,15,u)}}if(!c)return;cn(c,t.sash,110),c.box(e,n-0.06,n,0,0.07,a,a+s,7).box(e,n+i,n+i+0.06,0,0.07,a,a+s,7).box(e,n-0.06,n+i+0.06,0,0.07,a+s,a+s+0.06,31);let w=a+s+0.16;if(p<0.7){if(Re(c,r===0?t.sash===Ie.b?pn:Me:r===1?Me:Jt(6968904),110),c.box(e,_,y,0,x,w,w+(r===0?0.09:0.16),31),r===1&&p<0.3)for(let b of[_+0.02,y-0.14])c.box(e,b,b+0.12,x-0.16,x-0.04,a-0.02,w,39)}else{c.c3(o.c),c.mat(o.k,t.seed,0,0);let b=n>e.L/2?_-0.12:y;c.box(e,b,b+0.13,0,Math.min(1.15,m),u,w,39),Re(c,t.sash===Ie.b?pn:Me,110),c.box(e,_-0.12,y+0.13,0,Math.min(1.2,m+0.05),w,w+0.14,31)}Uc(c,e,n>e.L/2?n-0.28:n+i+0.14,a+1.72),Re(c,Jt(14211284),90);let C=n>e.L/2?n-0.26:n+i+0.16;if(c.box(e,C,C+0.1,0,0.03,a+1.2,a+1.36,15),t.b.fd>2.4+(t.ov||0)&&r<2&&_n(t,e.i)[1]>3&&t.Rn()<0.75){let b=m+0.95,A=n>e.L/2?n-1.1:n+i+0.3,I=1.35+t.Rn()*0.25,k=xe(e,A+0.4,b,0);if(!Y.hit?.(k[0],k[2]))c.c3(t.Rn()<0.5?o.c:Me),c.mat(t.Rn()<0.5?Mt.stucco:Mt.stone,t.seed,0,0),c.box(e,A,A+0.75,b-0.12,b,u-0.2,u+I,47,u),cn(c,r===0?pn:Cn,100),c.box(e,A+0.18,A+0.57,b,b+0.05,u+0.82,u+1,15),Re(c,Me,110),c.box(e,A+0.24,A+0.51,b,b+0.015,u+1.12,u+1.24,15),Uc(c,e,A+0.5,u+I-0.02,b-0.1)}cn(c,Jt(9079950),90),c.box(e,n-0.02,n+i+0.02,0,0.05,a-0.02,a+0.01,9)}function I_(t,e,n,i){let{N:s,g:a,b:r}=t,{s:o,F:f,fi:h,S:c,si:u,Y:l,FH:g,fl:p,Rf:v,ov:d,m1:m,R:x}=i,_=o===0&&t.sash===Ie.b?pn:Me,y=(b,A,I,k,P)=>n.ok(b,k,A,I,P,0.05);if(Re(s,t.sash===Ie.b?pn:Cn,110),e.forEach((b)=>{if(b.L>0.4)s.box(b,-0.02,b.L+0.02,-0,0.028,a+0.4,a+0.432,9)}),v){let b=e.length,A=0;e.forEach((I,k)=>{if(I.L<2.2||A>3||k===h&&I.L<4)return;let P=e[(k+b-1)%b],N=P.tx*I.nx+P.tz*I.nz>-0.5,D=0.1,z=v.E+0.02,E=xe(I,D,0,0);if(Math.abs(v.y(E[0],E[2])-v.E)>d*v.pit+0.25)return;A++,Re(s,o===0?$s(m.c)<0.12?pn:Me:o===1?Me:Jt(6968904),100),_s(s,I,D,a+0.1,z-0.28,o===0?$s(m.c)<0.12?pn:Me:Jt(9075308),0.03),s.bar(xe(I,D+0.03,0.06,z-0.3),xe(I,D+0.03,d+0.06,z-0.1),0.03)})}let w=1+(x()*2.4|0);for(let b of[...e].sort((A,I)=>(A.i===h?9:0)-(I.i===h?9:0)+(x()-0.5)*3)){if(!w)break;if(b.L<2.4||_n(t,b.i)[1]<0.55)continue;let A=x()<0.5?0.35:b.L-1.25;if(!y(b,A,0.85,a+0.1,0.6))continue;ta(s,b,A,a+0.02,0.36,x()*255|0);let I=p>1&&x()<0.6,k=A+(x()<0.5?-0.12:0.84);if(y(b,k,0.1,a+0.8,(I?g:0.8)+1.2))fm(s,b,Et(k,0.03,b.L-0.1),a+0.5,I?l(1)+2.15:a+2.55,Bi(m.c,Me,0.35));w--}e.forEach((b)=>{if(b.L<1.6)return;let A=Math.round(b.L/3.4);for(let I=0;I<A;I++)for(let k=0;k<p;k++)if(x()<0.6){let P=0.3+x()*(b.L-0.7),N=l(k)+2.12,D=xe(b,P,0,0);if(v&&v.y(D[0],D[2])<N+0.35)continue;if(!y(b,P,0.16,N,0.16))continue;Re(s,_===pn?Bi(m.c,pn,0.5):Me,120),s.box(b,P,P+0.15,0,0.075,N,N+0.15,23)}});let C=e.filter((b)=>b.i!==h&&b.L>2.5);if(C.length){let b=C[x()*C.length|0],A=b.L-0.75;if(y(b,A,0.3,a+1.5,0.5))Re(s,Jt(12435386),120),s.box(b,A,A+0.22,0,0.14,a+1.55,a+1.95,31);let I=C[x()*C.length|0],k=I.L*(0.3+x()*0.3);if(_n(t,I.i)[1]>0.9&&y(I,k,0.7,a+0.1,1.9))if(Re(s,Jt(14276300),120),o<2&&x()<0.6)s.box(I,k,k+0.63,0.08,0.75,a+0.05,a+1.9,15),ta(s,I,Math.min(I.L-0.9,k+0.72),a+0.02,0.4,9);else s.box(I,k,k+0.36,0,0.24,a+1,a+1.6,31),_s(s,I,k+0.08,a+0.3,a+1,Jt(13617853),0.04)}if(v&&v.P[0]){let b=v.P[0],A=x();if(o>0&&A<0.55){let I=v.w((b[1]+b[2])/2,(b[3]+b[4])/2,v.max(b));cn(s,Cn,110),s.bar(I,[I[0],I[1]+1.7,I[2]],0.02);let P=x()*0.4-0.2,N=Math.cos(P),D=Math.sin(P);s.bar([I[0]-N*0.9,I[1]+1.7-0.1,I[2]-D*0.9],[I[0]+N*0.9,I[1]+1.7-0.1,I[2]+D*0.9],0.013);for(let z=0;z<8;z++){let E=-0.85+z*0.24,T=0.16+z*0.012;s.bar([I[0]+N*E+D*T,I[1]+1.7-0.1,I[2]+D*E-N*T],[I[0]+N*E-D*T,I[1]+1.7-0.1,I[2]+D*E+N*T],0.006)}}else if(o===0&&A<0.6&&C.length){let I=C[0],k=xe(I,I.L*0.5,0,0),P=v.y(k[0],k[2])-0.95;Re(s,_,120),s.box(I,I.L*0.5,I.L*0.5+0.24,0,0.14,P,P+0.62,31)}}}function D_(t,e,n,i,s={}){let{G:a,N:r,R:o}=t;if(e.L<2)return;let f=o()*255|0,h=Se(o,$e([11680304,2381967,3042120,13666858,3817285,8010578,15790057,5981750])),c=0.25,u=e.L-c*2,l=o()<0.3;if(a){if(a.D=60,l&&s.res){let g=Math.max(1,Math.round(u/2.6));for(let p=0;p<g;p++)a.c3(Jt(12041148)).open(e,c+u*p/g+0.03,n+0.05,u/g-0.06,i-0.75,0.02,Ht.roll,f)}else a.c3(t.sash||Ie.s).open(e,c,n+0.08,u,i-0.72,0.02,Ht.glass,f,0,255);a.c3(h).open(e,0.06,n+i-0.6,e.L-0.12,0.62,0.1,Ht.sign,f,0,l?40:200),a.c3(h).mat(Ht.plain,0,0,120),a.box(e,0.06,e.L-0.06,0,0.098,n+i-0.6,n+i+0.02,30)}if(r){if(cn(r,t.sash||Ie.s,110),r.box(e,c-0.06,c,0,0.09,n,n+i-0.62,7).box(e,c+u,c+u+0.06,0,0.09,n,n+i-0.62,7),s.awn){let g=(v,d,m)=>xe(e,v,d,m),p=n+i-0.62;r.c3(h),r.mat(Ht.plain,0,0,230),r.quad(g(c,1.1,p-0.42),g(c+u,1.1,p-0.42),g(c+u,0.05,p),g(c,0.05,p)),r.quad(g(c,0.05,p),g(c+u,0.05,p),g(c+u,1.1,p-0.42),g(c,1.1,p-0.42)),r.box(e,c,c+u,1.09,1.11,p-0.62,p-0.42,33)}ta(r,e,Math.max(0.05,e.L-1.1),n+0.02,0.36,7)}}function N_(t){let{b:e,G:n,N:i,R:s,g:a}=t,r=e.k0==="garage",o=e.old>0.4,f=e.parts.filter((x)=>x[0]<8&&x[0]),h=!o&&e.a<40,c=h?{k:e.a<14?Mt.rib:Mt.line,c:Se(s,$e([9274488,7234133,12169892,8159104,5919048,13222838,10128248]))}:s()<0.45?{k:Mt.tin,c:Se(s,$e([10134437,8227468,9072476,11580077,6258572]))}:s()<0.5?{k:Mt.clap,c:Se(s,Ja)}:{k:Mt.kaku,c:Se(s,Yr)};t.fd=r?8:5,t.dirt=o?170:60,t.roofC=e.rc,t.sash=Ie.s;let{front:u,r:l}=e,g=null,p=a+e.h;if(f.length){l=di(e.r,0.16);let x=f.find((w)=>w[0]<4)||f[0],_=kc(f),y=Math.min(e.h*0.3,_*(x[0]>3?0.16:0.42));if(p=a+e.h-y,g=new Za(e,p,y/_),x[0]>3)g.sp=y/_}let v=vs(l),d=t.gmin-0.3;if(!g&&e.h<=3.05&&e.a>11&&e.a<42&&!o&&s()<0.62){e.open=1;let x=a+2.35;if(n){n.D=40,n.c3(Jt(9411228)),n.mat(Ht.plain,0,1,60),ea(t,e.r,x+0.1,Mt.sheet,{c:Jt(10134952)}),cn(n,t.Rn()<0.5?Jt(4869199):Cn),v.forEach((w)=>{n.face(w,0,w.L,x-0.06,x+0.1,0)});let _=di(e.r,0.14);n.c3(Jt(8226440)),n.mat(Ht.plain,0,0,140);let y=n.n;n.grow(_.length);for(let w of e.r)n.v(w[0],x,w[1],0,-1,0,0,0);for(let w=1;w<e.r.length-1;w++)n.tri3(y,y+w,y+w+1);cn(n,Jt(10133153)),_.forEach((w,C)=>{if(C>3)return;let b=bs([w[0]-0.05,w[1]],[w[0]+0.05,w[1]]);n.box(b,0,0.1,-0.05,0.05,d,x,39)})}return}v.forEach((x)=>g?$r(t,x,d,g,c):pi(t,x,d,p,c));let m=v[u]||v[0];if(m.L>1.4){let x=s()*255|0;if(r&&m.L>2.8){let _=Math.max(1,Math.floor(m.L/2.9)),y=Math.min(2.7,m.L/_-0.3);for(let w=0;w<_;w++)if(n)n.D=80,n.c3(Jt(11909562)).open(m,m.L/_*(w+0.5)-y/2,a+0.02,y,Math.min(2.35,e.h-0.45),0.02,Ht.roll,x)}else{let _=Math.min(1.7,m.L-0.4);if(n)n.D=90,n.c3(Tn(c.c,0.8)).open(m,(m.L-_)/2,a+0.08,_,Math.min(1.95,e.h-0.5),0.02,h?Ht.shut:Ht.sdoor,x)}}if(v.forEach((x,_)=>{if(_!==u&&x.L>2.6&&r&&s()<0.4)ai(t,x,x.L/2-0.6,a+1.3,1.2,0.8,{lit:20})}),g)Jr(t,g,o&&s()<0.3&&$s(e.rc)<0.3?Mt.kawara:s()<0.6?Mt.tin:Mt.seam,{ov:0.16,c:Tn(c.c,0.7),g:Jt(9079948)});else if(ea(t,e.r,p-0.02,h?Mt.sheet:Mt.kaku),i)Re(i,Tn(c.c,0.75)),v.forEach((x)=>i.box(x,-0.05,x.L+0.05,0,0.06,p-0.12,p,27))}function F_(t){let{b:e,G:n,N:i,R:s,g:a}=t,r=e.parts.filter((S)=>S[0]<8),{h:o,fl:f}=e,h=r.length&&r[0][0]!==0,c=e.era>0||e.old<0.2,u=h?0.42:0,l=u?di(e.r,u):e.r,g=o,p=null;if(h){let S=r.some((B)=>B[0]&&B[0]<4)?1:4,R=kc(r),L=f*2.85+0.3,F=Et((o-L)/R,0.12,0.5);if(g=Math.max(o-F*R,f*2.45+0.3),F=Math.max(0.05,(o-g)/R),S>3)g=o-R*0.09;if(p=new Za(e,a+g,F),S>3)p.sp=0.09}let v=(g-0.35-(h?0:0.35))/f,d=(S)=>a+0.35+S*v,m=vs(l),x=a+o,_=c?Se(s,jr):Se(s,bf),y={k:c?Se(s,[Mt.line,Mt.plain,Mt.stone]):Se(s,[Mt.stucco,Mt.alc,Mt.line]),c:_},w={k:Se(s,[Mt.brick2,Mt.stone,Mt.wood]),c:Se(s,c?Lc:Ic)};t.sash=c&&s()<0.4?Ie.b:s()<0.6?Ie.w:Ie.s,t.fd=15,t.dirt=c?40:120,t.roofC=e.rc,t.ridge=e.rc;let C=-1,b=0;m.forEach((S,R)=>{let[L,F]=_n(t,R),B=S.L*(1+S.nz*0.8)*(F<1.2?0.4:1)*(L>2.5?0.1:1);if(B>b)b=B,C=R});let A=m[C],I=-1,k=0;m.forEach((S,R)=>{if(-(S.nx*A.nx+S.nz*A.nz)>0.8&&S.L>k)k=S.L,I=R});let P=new Map;if(s()<0.55)m.forEach((S,R)=>{if(R!==C&&R!==I)P.set(R,[{s0:S.L*0.33,s1:S.L*0.67,m:w}])});if(c&&s()<0.4)m.forEach((S,R)=>P.set(R,[{y1:d(1)-0.1,m:w}]));let D=t.gmin-0.3;m.forEach((S,R)=>p?$r(t,S,D,p,y,P.get(R)):pi(t,S,D,x,y,{zone:P.get(R)}));let z=Math.max(1,Math.round(A.L/5.9)),E=A.L/z,T=Se(s,[0,1,1,3]),M=t.sash===Ie.b?pn:Cn;for(let S=0;S<z;S++)for(let R=0;R<f;R++){let L=S*E+0.25,F=E-0.5,B=d(R);if(ai(t,A,L+0.35,B+0.02,1.69,2,{t:Ht.slide,sill:0,shut:R===0&&c}),E>4.6)ai(t,A,L+F-2.1,R?B+0.02:B+0.9,1.69,R?2:1.12,{t:Ht.slide,sill:R?0:1});if(R)zc(t,A,L-0.1,L+F+0.1,1.05,B-0.05,T,T===0?_:Me,T===0?y.k:Mt.plain,t.seed,{rail:M});if(i){if(ta(i,A,L+F/2-0.1,R?B-0.05:a+0.02,0.5,S*31+R),R)_s(i,A,L+F+0.14,a+0.1,d(f-1),Me,0.02)}}if(I>=0&&k>3){let S=m[I],R=Math.max(1,Math.round(S.L/5.9)),L=S.L/R,F=_n(t,I)[1],B=Math.min(1.25,F*0.7),U=B>0.85&&(c?s()<0.45:!0),V=Se(s,vf);for(let W=0;W<R;W++)for(let X=0;X<f;X++){if(X&&!U){ai(t,S,W*L+L*0.3,d(X)+1.2,0.64,0.8,{t:Ht.frost}),ai(t,S,W*L+L*0.65,d(X)+1.2,0.64,0.8,{t:Ht.frost});continue}let j=W*L+(W%2?0.5:L-1.4),et=d(X)+0.02;if(j<0.2||j+0.9>S.L-0.1)continue;if(n)n.D=40,n.c3(V).open(S,j,et,0.88,2.02,0.02,c?Ht.door:Ht.sdoor,W*37+X*11&255),n.c3(Me).open(S,j+1.05>S.L-0.3?j-0.3:j+1,et+1.75,0.14,0.2,0.05,Ht.lamp,0,0,255);if(ai(t,S,W*L+(W%2?2.2:L-3.1),et+1.05,0.9,0.9,{t:Ht.frost,grid:X===0}),i){Re(i,Jt(13224388),120);let gt=j+(W%2?1.05:-0.62);i.box(S,gt,gt+0.5,0,0.05,et+0.1,et+1.9,15)}}if(U&&f>1){for(let W=1;W<f;W++)zc(t,S,0,S.L,B,d(W)-0.02,c?3:1,c?Me:Cn,Mt.plain,t.seed,{rail:c?Me:Jt(9080980),drop:0.2});if(n){cn(n,Jt(8357256),130);for(let W=0,X=Math.max(1,Math.round(S.L/5.9));W<=X;W++){let j=Et(S.L*W/X,0.06,S.L-0.06);n.box(S,j-0.05,j+0.05,B-0.12,B-0.02,D,d(f-1),39)}}U_(t,S,s()<0.5?-1:1,B,d,f,Jt(c?12172477:8357256))}}if(m.forEach((S,R)=>{if(R===C||R===I||S.L<3||_n(t,R)[0]>3)return;let L=Math.max(1,Math.round(S.L/4.5));for(let F=0;F<L;F++){let B=s()<0.8,U=s()<0.5?0.64:1.19;for(let V=0;V<f;V++)if(B){let W=S.L*(F+0.5)/L-U/2,X=xe(S,W,-0.02,0);if(!p||p.y(X[0],X[2])>d(V)+2.2)ai(t,S,W,d(V)+1.05,U,0.95,{})}}}),p)Jr(t,p,Mt.slate,{ov:u,c:t.sash===Ie.b?pn:Me,g:Me});else ea(t,di(l,0.2),x-0.35,Mt.sheet),Zr(t,l,x,0.35,y);if(i)Re(i,Me,100),m.forEach((S)=>{if(S.L>3)_s(i,S,0.08,a+0.1,a+g-0.2,Bi(y.c,Me,0.5),0.02)})}function U_(t,e,n,i,s,a,r){let{G:o,N:f,g:h}=t,u=n>0?e.L:0,l=(p)=>u+n*p,g=s(a-1);for(let p=1;p<a;p++){let v=p===1?t.g:s(p-1),d=s(p)-0.02,m=Math.round((d-v)/0.2),x=m*0.24,_=i-0.95-0.02,y=i-0.02,w=(b,A,I)=>xe(e,l(b),A,I),C=xe(e,l(x),i/2,0);if(Y.hit&&Y.hit(C[0],C[2]))return;if(o){cn(o,r,140);for(let b of[_,y]){let A=[w(x,b,v),w(0,b,d)];for(let k of[1,-1]){let P=[w(x,b+0.02*k,v-0.02),w(0,b+0.02*k,d-0.2),w(0,b+0.02*k,d+0.04),w(x,b+0.02*k,v+0.26)];if(k*n>0)o.quad(P[1],P[0],P[3],P[2]);else o.quad(...P)}}o.quad(w(x,y,v),w(0,y,d),w(0,_,d),w(x,_,v)),o.quad(w(x,_,v-0.02),w(0,_,d-0.02),w(0,y,d-0.02),w(x,y,v-0.02))}if(f){cn(f,r,130);for(let b=0;b<m;b++){let A=x-(b+0.5)*0.24,I=v+(d-v)*(b+1)/m;f.quad(w(A+0.13,n>0?y:_,I),w(A+0.13,n>0?_:y,I),w(A-0.13,n>0?_:y,I),w(A-0.13,n>0?y:_,I))}for(let b of[_,y]){f.bar(w(x,b,v+1),w(0,b,d+1),0.022),f.bar(w(x,b,v+0.55),w(0,b,d+0.55),0.014);for(let A=0;A<=m;A+=3){let I=x-A*0.24,k=v+(d-v)*A/m;f.bar(w(I,b,k),w(I,b,k+1),0.014)}}}}}var pm=new Map,xm=(t)=>t>0?1+0.45*t:1+0.6*t;function z_(t){let e=pm.get(t.grp);if(e)return e;let n=Y.b.filter((o)=>o.grp===t.grp),i=[];for(let o of n)vs(o.r).forEach((f,h)=>{let[c,u]=o.ed[h];if(f.L>3&&c<o.h-3)i.push([f.nx,f.nz,f.L*o.h*(0.35+Math.min(u,20)/20)*xm(f.nz)])});let s=(o,f)=>{let h=0;for(let[c,u,l]of i)if(c*o+u*f>0.8)h+=l;return h},a=1;for(let o of i)a=Math.max(a,s(o[0],o[1]));let r=n[0];for(let o of n)if(o.a>r.a)r=o;return e={n:n.length,big:r.i,S:(o,f)=>s(o,f)/a},pm.set(t.grp,e),e}function k_(t){let{b:e,G:n,N:i,R:s,g:a}=t,r=z_(e),o=qe(e.grp*977+3),{h:f,fl:h}=e,c=a+f,u=(f-0.75)/h,l=(D)=>a+0.1+D*u,g=e.r,p=vs(g),v=o()<0.6,d=Se(o,Dc),m={k:o()<0.75?Mt.tile:Mt.stucco,c:d},x={k:Mt.tile,c:o()<0.5?Se(o,Dc):Se(o,$e([7034440,5920338,9204832,4934994]))},_=Bi(Me,d,0.25),y=Se(o,f>24?[2,2,2,1]:[2,1,1,0,0]),w=o()<0.55,C=o()<0.7?2:0;t.sash=o()<0.5?Ie.s:Ie.b,t.fd=0,t.dirt=v?40:100,t.roofC=e.rc;let b=t.gmin-0.3;for(let D=0;D<4;D++)o();let A=null,I=0;p.forEach((D,z)=>{let[E,T]=_n(t,z);if(D.L<3.4||E>f-4)return;let M=D.L**1.2*xm(D.nz)*(0.6+r.S(D.nx,D.nz))*(T<2?0.5:1);if(M>I)I=M,A=D});let k=e.a<42||!A||p.every((D)=>D.L<6)&&e.a<60&&r.n>1&&I<6,P=C?[{y1:l(C)-0.1,m:x}]:null;p.forEach((D,z)=>{let[E]=_n(t,z),T=Math.max(0,Math.ceil((E-0.1)/u-0.15));if(D.L<0.04)return;let M=A?D.nx*A.nx+D.nz*A.nz:0,S=k?"side":M>0.8&&D.L>3.2?"bal":M<-0.8&&D.L>4?"cor":D.L>20?D.nz>-0.2?"bal":"cor":"side",R=(tt)=>Ti(...yf(xe(D,D.L/2,-tt-1.2,0)),g)&&Ti(...yf(xe(D,0.4,-tt-0.02,0)),g)&&Ti(...yf(xe(D,D.L-0.4,-tt-0.02,0)),g),L=S==="side"?0:(S==="bal"?[1.75,1.6,1.45,1.3,1.15]:[1.45,1.3,1.15]).find(R),F=L>0;if(S==="side"||!F||T>=h){if(pi(t,D,b,c,m,{zone:P}),E>f-2)return;if(D.L>2.2){let tt=k?1:Math.max(1,Math.min(3,Math.round(D.L/6)));if(!k||o()<0.5)for(let K=Math.max(T,k?1:0);K<h;K++)for(let rt=0;rt<tt;rt++){let nt=k?0.5:(rt+z)%2?1.2:0.7;if(D.L*(rt+0.5)/tt-nt/2>0.3)ai(t,D,D.L*(rt+0.5)/tt-nt/2,l(K)+1,nt,k?1.3:1.15,{t:Ht.fix,lit:95,det:1})}}return}let B=0.22,U=D.L-0.22,V=U-B,W=Math.max(1,Math.round(V/(S==="bal"?6.5:6.5))),X=V/W,j=Qs(D,B,U,-L),et=l(T)-0.2,gt=Tn(_,0.97);if(T>0)pi(t,D,b,et,m,{zone:P});else if(b<l(0))pi(t,{...D},b,l(0)-0.02,x);if(pi(t,{...j,i:D.i},Math.max(et,b),c-0.5,{k:Mt.stucco,c:_}),n)n.D=t.dirt,n.c3(d),n.mat(m.k,t.seed,0,0),n.face(D,0,B,et,c,0,a),n.face(D,U,D.L,et,c,0,a),n.face(Zs(D,B,-L,0,1),0,L,et,c-0.5,0,a),n.face(Zs(D,U,-L,0,-1),0,L,et,c-0.5,0,a),n.box(D,B,U,-L,0,c-0.62,c,17,a);let ct=y===2?Jt(10466483):y===1?v?Jt(5593180):Cn:d;for(let tt=T;tt<h;tt++){let K=l(tt),rt=K-a>24;if(tt&&n)n.D=90,n.c3(gt),n.mat(Mt.stucco,t.seed,0,0),n.box(D,B,U,-L,0,K-0.2,K,25,a);if(tt&&n){let nt=S==="cor",dt=nt?y===2?0:y:y;if(dt===0)n.c3(nt?_:d),n.mat(nt?Mt.stucco:m.k,t.seed,0,0),n.face(D,B,U,K,K+1.12,0,a),n.face(Js(D,B,U,-0.12),0,V,K,K+1.12,0,a),n.box(D,B,U,-0.12,0,K+1.1,K+1.12,8);else{let wt=dt===2?Ht.gpanel:Ht.bars;n.c3(dt===2?Jt(10466483):ct).open(D,B,K,V,1.12,-0.02,wt,t.seed),n.open(Js(D,B,U,-0.03),0,K,V,1.12,0,wt,t.seed)}}for(let nt=0;nt<W;nt++){let dt=nt*X,wt=nt*41+tt*17+t.seed&255;if(S==="bal"){let Tt=Math.min(2.6,X*0.42),It=Math.min(1.75,X*0.3);if(Mf(t,j,dt+0.35,K+0.02,Tt,2.05,wt,rt),Mf(t,j,dt+X-0.35-It,K+0.02,It,2.05,wt+1,rt),n){if(nt)n.D=50,n.c3(Me),n.mat(Ht.plain,0,0,150),n.box(D,B+dt-0.02,B+dt+0.02,-L,-0.05,K,K+1.9,38)}if(i&&!rt){if(ta(i,j,dt+X*0.52,K,0.42,wt),tt)Re(i,Me)}}else{let Tt=nt%2,It=Tt?0.35:X-1.25;if(n)n.D=40,n.c3(x.c).open(j,dt+It,K,0.9,2.05,0.02,Ht.sdoor,wt),n.c3(Me).open(j,dt+(Tt?1.35:X-1.6),K+1.95,0.22,0.12,0.06,Ht.lamp,0,tt%2,255);if(Mf(t,j,dt+(Tt?2.2:X-3.6),K+1,1.35,1.1,wt,rt,Ht.frost,1),i&&!rt)Re(i,Jt(10132894),130),i.box(j,dt+(Tt?1.42:X-2),dt+(Tt?1.42:X-2)+0.55,0,0.06,K,K+2.05,15)}}if(w&&S==="bal"&&n&&tt===T){n.D=t.dirt,n.c3(d),n.mat(m.k,t.seed,0,0);for(let nt=1;nt<W;nt++)if(nt%2===0||W<4)n.box(D,B+nt*X-0.3,B+nt*X+0.3,-0.5,0.06,b,c-0.1,39,a)}}if(i){cn(i,y===1?ct:Cn,100);for(let tt=Math.max(1,T);tt<h&&l(tt)-a<26;tt++)if(i.box(D,B,U,-0.09,0.02,l(tt)+1.12,l(tt)+1.17,31),y===2&&S==="bal")for(let K=1,rt=Math.round(V/1.25);K<rt;K++)i.box(D,B+V*K/rt-0.025,B+V*K/rt+0.025,-0.03,0.012,l(tt),l(tt)+1.12,47);for(let tt=0;tt<=W;tt+=2)_s(i,D,Et(B+tt*X-0.1,B,U-0.1),a,c-0.6,Bi(Me,d,0.4),-0.2)}});let N=p[e.front];if(N&&N.L>5&&!k&&r.big===e.i&&_n(t,e.front)[0]<2){let D=N.L*(0.3+o()*0.3);if(n)n.D=40,n.c3(x.c),n.mat(Mt.ashlar,t.seed,0,0),n.box(N,D-0.7,D+3.5,0,0.5,b,a+3,15,a),n.c3(Ie.b).open(N,D,a+0.05,2.8,2.45,0.52,Ht.glass,t.seed,1,255),Re(n,pn,110),n.box(N,D-0.9,D+3.7,0,2,a+2.95,a+3.2,31)}ea(t,di(g,0.2),c-0.45,Mt.sheet),t.cope=Cn,Zr(t,g,c,0.45,m)}var yf=(t)=>[t[0],t[2]];function Mf(t,e,n,i,s,a,r,o,f=Ht.slide,h){let{G:c,N:u}=t;if(c)c.D=50,c.c3(t.sash).open(e,n,i,s,a,0.012,f,r&255,r*7&240,118);if(u&&!o){if(cn(u,t.sash,110),u.box(e,n,n+0.05,0,0.05,i,i+a,7).box(e,n+s-0.05,n+s,0,0.05,i,i+a,7).box(e,n,n+s,0,0.05,i+a-0.05,i+a,17),h)for(let l=0,g=Math.round(s/0.13);l<=g;l++)u.box(e,n+(s-0.02)*l/g,n+(s-0.02)*l/g+0.02,0.06,0.08,i,i+a,7)}}function mm(t,e){let{b:n,G:i,N:s,R:a,Rn:r,g:o}=t,f=n.h,h=o+f,{fl:c,r:u}=n,l=n.parts.filter((E)=>E[0]<8&&E[0]),g=t.gmin-0.3,p=n.front,v=null,d=vs(u),m=h;if(t.roofC=n.rc,t.ridge=n.rc,t.fd=0,t.dirt=n.old>0.4?120:60,t.sash=a()<0.5?Ie.s:a()<0.5?Ie.b:Ie.w,l.length){let E=l.find((S)=>S[0]<4)||l[0],T=kc(l),M=Math.min(f*0.32,T*(E[0]>3?0.1:e==="factory"?0.22:0.42));if(v=new Za(n,h-M,M/T),E[0]>3)v.sp=M/T;m=h-M,d=vs(di(u,0.3))}let x=(m-o-(v?0.2:0.7))/c,_=(E)=>o+0.1+E*x,y=d[p]||d[0],w={shop:Nc,office:Nc,clinic:jr.slice(0,7),school:$e([15130834,15526110,14472646]),kinder:$e([15787727,15916480,15330521]),hotel:Dc,factory:Yr,logi:Yr,mall:$e([14469038]),deck:$e([14013388]),sta:$e([15132646]),staP:$e([14868956]),farm:Yr,green:$e([14870758])}[e]||Nc,C={shop:[Mt.panel,Mt.alc,Mt.rib,Mt.stucco],office:[Mt.alc,Mt.tile,Mt.panel],clinic:[Mt.plain,Mt.stucco,Mt.tile],school:[Mt.stucco,Mt.conc],kinder:[Mt.stucco,Mt.line],hotel:[Mt.tile],factory:[Mt.kaku,Mt.kaku,Mt.alc,Mt.panel,Mt.rib],logi:[Mt.panel],mall:[Mt.panel],deck:[Mt.alc],sta:[Mt.panel],staP:[Mt.panel],farm:[Mt.kaku,Mt.tin,Mt.clap],green:[Mt.stucco]}[e]||[Mt.alc],b={k:Se(a,C),c:n.wall?Jt(n.wall):Se(a,w)},A=Se(a,$e([2381967,11680304,3042120,3817285,13666858,5981750,2062982])),I=t.seed,k=(E,T)=>v?$r(t,E,g,v,b,T?.zone):pi(t,E,g,m,b,T),P=(E)=>{if(v)Jr(t,v,E||(e==="factory"||e==="farm"||e==="shop"?Mt.kaku:Mt.slate),{ov:0.3,c:Tn(b.c,0.8),g:Jt(10132896)});else{let T=Math.min(0.6,f*0.12);if(ea(t,di(u,0.22),h-T,E||(e==="factory"||e==="logi"?Mt.deck:Mt.sheet)),Zr(t,u,h,T,b,0.22),s)cn(s,t.cope||Cn,110),d.forEach((M)=>s.box(M,-0.03,M.L+0.03,0,0.05,h-0.16,h+0.015,27));O_(t,h-T)}},N=(E,T,M,S,R,L={})=>{let F=Math.max(1,Math.floor((E.L-0.5)/(T+S))),B=(E.L-F*T-(F-1)*S)/2;if(E.L<T+0.6)return;for(let U=L.f0||0;U<c;U++){if(_n(t,E.i)[0]>_(U)-o+1)continue;for(let V=0;V<F;V++){if(L.skip&&a()<L.skip)continue;ai(t,E,B+V*(T+S),_(U)+R,T,Math.min(M,x-R-0.25),{t:L.t||Ht.office,lit:L.lit??90,sill:1})}}},D=(E,T,M={})=>{let S=M.m??0.5,R=E.L-2*S;if(R<1.5)return;if(i)i.D=40,i.c3(t.sash).open(E,S,o+0.06,R,T,0.03,Ht.glass,I,e==="hotel"?1:0,255),i.c3(A).open(E,0.02,o+T+0.18,E.L-0.04,M.sh||0.8,0.16,Ht.sign,I,0,210),i.c3(A).mat(Ht.plain,0,0,110),i.box(E,0.02,E.L-0.02,0,0.158,o+T+0.18,o+T+0.18+(M.sh||0.8),30);if(s){cn(s,t.sash,100);let L=Math.max(1,Math.floor(R/1.45+0.5));for(let F=0;F<=L;F++)s.box(E,S+R*F/L-0.03,S+R*F/L+0.03,0,0.09,o+0.02,o+T+0.06,7);if(s.box(E,S,S+R,0,0.08,o,o+0.1,9).box(E,S,S+R,0,0.08,o+T,o+T+0.1,17),T>2.75)s.box(E,S,S+R,0,0.07,o+2.32,o+2.38,25);if(Re(s,Tn(A,0.9),120),M.can)s.box(E,0,E.L,0.15,1.3,o+T+0.12,o+T+0.24,31)}},z=(E)=>{if(E.L<4)return;let T=a()*(E.L-2)+0.5;if(i)i.D=60,i.c3(Jt(11120044)).open(E,T,o+0.1,0.9,2.05,0.02,Ht.sdoor,I);if(s){Re(s,Me,110),s.box(E,T-0.15,T+1.05,0,0.7,o+2.3,o+2.36,31);for(let M=0;M<1+r()*3;M++){let S=T+1.6+M*1;if(S+0.9<E.L)ta(s,E,S,o+0.02,0.45,M*40)}Uc(s,E,T+0.4,o+2.45),_s(s,E,0.12,o+0.1,m-0.4,Bi(b.c,Me,0.5),0.02)}};if(e==="shop"||e==="mall"){let E=Et(x*0.72,2.3,3.4),T=e==="mall",M=a()<0.75,S=a()<0.4;d.forEach((R,L)=>{let F=T?[{y1:o+1.1,m:{k:Mt.ashlar,c:Jt(11047548)}},{y0:h-2.2,m:{k:Mt.panel,c:Jt(12164482)}}]:L===p||a()<0.3?[{y1:o+0.3,m:{k:Mt.ashlar,c:Fc}}]:null;k(R,{zone:F});let B=_n(t,L)[1]>4&&_n(t,L)[0]<2,U=L===p||B&&M&&R.L>1.6&&R.nx*y.nx+R.nz*y.nz>0.7;if(T){if(R.L>9){let V=Math.floor(R.L/13);for(let W=0;W<V;W++)if(a()<0.5){let X=Qs(R,13*W+2,13*W+10);if(i)i.D=40,i.c3(Ie.s).open(X,0,o+0.1,8,3.6,0.04,Ht.glass,I+W*9&255,0,255),Re(i,Jt(9402982)),i.box(X,-0.4,8.4,0,2.2,o+3.8,o+4.15,31)}else if(a()<0.4&&i)i.D=80,i.c3(Jt(10193528)).open(R,13*W+4,o+0.05,4.4,4,0.04,Ht.roll,I)}return}if(U)D(R,E,{m:L===p&&R.L>2.5?0.5:0.12,can:S,sh:Et(m-o-E-0.5,0.5,1.1)});else if(B&&R.L>6&&R.nx*y.nx+R.nz*y.nz>-0.5)if(a()<0.5)D(Qs(R,0,R.L*0.5),E,{sh:0.7});else z(R);else if(R.L>4&&B)z(R);if(c>1)N(R,1.7,1.2,1.6,1,{f0:1,skip:U?0:0.4})})}else if(e==="office"||e==="clinic"){let E=a()<0.5;d.forEach((T,M)=>{k(T,{zone:M===p&&a()<0.6?[{y1:_(1)-0.1,m:{k:Mt.ashlar,c:Bi(b.c,pn,0.45)}}]:null});let[S,R]=_n(t,M);if(S>f-2||R<0.8)return;if(M===p&&T.L>5){let L=Math.min(4.4,T.L*0.45),F=T.L*(a()<0.5?0.08:0.5);if(i)i.D=40,i.c3(t.sash).open(T,F,o+0.05,L,Math.min(2.7,x-0.4),0.03,Ht.glass,I,1,220);if(s)Re(s,pn,100),s.box(T,F-0.3,F+L+0.3,0,1.3,o+Math.min(2.8,x-0.3),o+Math.min(2.8,x-0.3)+0.2,31);let B=Qs(T,F>T.L*0.3?0:F+L+0.2,F>T.L*0.3?F-0.2:T.L);if(B.i=T.i,B.L>2)ai(t,B,B.L/2-0.8,_(0)+0.95,1.6,1.3,{t:Ht.office})}else if(E)N(T,2.6,1.35,0.5,0.95,{t:Ht.office});else N(T,1.7,1.35,1.2,0.95,{t:Ht.slide,lit:100});if(M===p&&c>1)N(T,E?2.6:1.7,1.35,E?0.5:1.2,0.95,{f0:1,t:E?Ht.office:Ht.slide});if(M!==p&&T.L>5)z(T)})}else if(e==="school"||e==="kinder"){let E=e==="kinder";if(d.forEach((T,M)=>{if(k(T,{zone:E&&c>1?[{y0:_(1)-0.25,y1:_(1),m:{k:Mt.plain,c:A}}]:null}),_n(t,M)[0]>f-2||T.L<4)return;let S=T.nz>0.3;if(N(T,S?3.5:2.4,S?2:1.3,S?0.75:1.8,S?0.75:1,{t:Ht.slide,lit:40}),s&&T.L>8)for(let R=0.1;R<T.L;R+=Math.max(8,T.L/4))_s(s,T,R,o+0.1,m-0.5,Bi(b.c,Me,0.5),0.02);if(i&&S&&!E&&T.L>14){i.D=90,i.c3(Tn(b.c,0.95)),i.mat(b.k,I,0,0);for(let R=1;R<=c;R++)i.box(T,0.1,T.L-0.1,0,0.75,_(R)-0.16,_(R)-0.02,31,o)}}),s&&!v&&y.L>8)Re(s,Me)}else if(e==="hotel")d.forEach((E,T)=>{if(k(E,{zone:[{y1:_(1)-0.2,m:{k:Mt.ashlar,c:Jt(8155236)}}]}),_n(t,T)[0]>f-2)return;if(T===p&&E.L>6)D(Qs(E,E.L*0.2,E.L*0.8),Math.min(2.9,x-0.6),{m:0.2,sh:0.4});if(E.L>5)N(E,1.25,1.45,1.45,0.75,{f0:1,t:Ht.fix,lit:120})});else if(e==="factory"||e==="logi"||e==="farm"){let E=e==="logi",T=a()<0.5?A:null;d.forEach((M,S)=>{let R=[];if(E)R.push({y0:h-1.6,m:{k:Mt.panel,c:T||Tn(b.c,0.7)}});else if(T&&a()<0.5)R.push({y0:m-0.7,m:{k:b.k,c:T}});if(!E&&b.k!==Mt.kaku&&a()<0.4)R.push({y1:o+1,m:{k:Mt.conc,c:Fc}});k(M,{zone:R.length?R:null});let[L,F]=_n(t,S);if(L>f-2||M.L<3)return;let B=F>6&&M.L>6;if(E&&B){let U=Math.floor((M.L-3)/4.4);if(M.L>25){for(let V=0;V<U;V++)if(i)i.D=90,i.c3(Jt(12830921)).open(M,1.8+V*4.4,o+0.95,3.4,3.5,0.06,Ht.dock,I+V&255);if(i)Re(i,Jt(12172992),120),i.box(M,1,M.L-1,0,4.2,o+5,o+5.35,31),i.c3(Fc),i.mat(Mt.conc,I,0,0),i.box(M,1.4,M.L-1.4,0,0.25,g,o+0.95,15,o)}N(M,2.4,1.1,5.2,x*0.55,{f0:1,t:Ht.office});return}if(B&&(S===p||a()<0.45)){let U=Et(M.L*0.28,2.6,4.6),V=Math.max(1,Math.min(4,Math.floor(M.L/9))),W=Math.min(4.2,m-o-0.8);for(let X=0;X<V;X++){let j=M.L*(X+0.5)/V-U/2;if(i)i.D=120,i.c3(Bi(b.c,Jt(10133666),0.6)).open(M,j,o+0.03,U,W,0.03,Ht.roll,I);if(s){if(cn(s,Jt(9409686),120),s.box(M,j-0.12,j,0,0.12,o,o+W,7).box(M,j+U,j+U+0.12,0,0.12,o,o+W,7).box(M,j-0.12,j+U+0.12,0,0.42,o+W,o+W+0.5,31),r()<0.6)Re(s,Tn(b.c,0.8)),s.box(M,j-0.5,j+U+0.5,0,1.5,o+W+0.6,o+W+0.72,31)}}}else if(F>0.8)N(M,1.7,1,2.4,Math.min(1.5,x*0.45),{t:Ht.frost,skip:0.35,lit:30}),z(M)})}else if(e==="deck")d.forEach((E)=>{let T=Math.max(1,Math.round(f/3));for(let M=0;M<T;M++){let S=o+f*M/T;if(pi(t,E,M?S:g,S+1.25,b),i&&E.L>1)i.D=60,i.c3([0.012,0.012,0.014]).open(E,0.02,S+1.25,E.L-0.04,f/T-1.25-0.02,0,Ht.plain,0,0,240)}});else if(e==="sta"||e==="staP")d.forEach((E)=>{if(k(E),E.L>5&&f>4)N(E,3.4,1.4,0.8,x*0.4,{t:Ht.office,lit:200})});else d.forEach((E)=>k(E));P()}function O_(t,e){let{b:n,G:i,Rn:s}=t;if(!i||n.a<120||n.h<4)return;let a=Math.min(9,1+Math.floor(n.a/160*(0.5+s()))),r=bs(n.r[0],n.r[1]);for(let o=0;o<a*2&&o<14;o++){let f=n.cx+(s()-0.5)*Math.sqrt(n.a)*0.8,h=n.cz+(s()-0.5)*Math.sqrt(n.a)*0.8,c=1+s()*1.4,u=0.7+s()*0.7,l=0.9+s()*0.9;if(![[c,u],[-c,u],[c,-u],[-c,-u]].every(([p,v])=>Ti(f+(r.tx*p+r.nx*v)*0.9,h+(r.tz*p+r.nz*v)*0.9,n.r)))continue;let g={...r,x:f-r.tx*c/2,z:h-r.tz*c/2,L:c};Re(i,Jt(s()<0.7?13224128:10132892),130),i.D=40,i.box(g,0,c,-u/2,u/2,e-0.02,e+l,46),i.c3(Jt(13224128)).open(g,0,e,c,l,u/2,s()<0.5?Ht.ac:Ht.louver,o*17)}}function Sf(t,e,n,i){let s=qe(t.i*7919+13),a={b:t,G:n,N:i,R:s,Rn:qe(t.i*101+7),g:t.g,gmin:t.gmin,seed:t.i*73&255,sash:Ie.w,fd:0,dirt:60,roofC:t.rc};if(i)i.D=60;switch(e){case"house":case"temple":return _f(a);case"hshop":return _f(a,!0);case"aptL":return F_(a);case"apt":return k_(a);case"shed":case"garage":return N_(a);case"clinic":case"kinder":return t.a<150&&t.parts.length&&t.parts[0][0]?_f(a):mm(a,e);default:return mm(a,e)}}var Oc=["住宅","共同住宅","店舗等併用住宅","作業所併用住宅","商業施設","商業系複合施設","業務施設","宿泊施設","文教厚生施設","官公庁施設","運輸倉庫施設","工場","供給処理施設","農林漁業用施設","用途不明"];function bm(t,e,n,i=!1){let s=Y.b,a=[],r=om(e),f=new We,h=new Map,c=Y.map.parkb||[];t.add(f),Y.wallMat=Y.roofMat=r;for(let y of s){let w=1e9,C=-1e9,b=0;y.r.forEach((I,k)=>{let P=y.r[(k+1)%y.r.length],N=ie(I[0],I[1]);w=Math.min(w,N,ie((I[0]+P[0])/2,(I[1]+P[1])/2)),C=Math.max(C,N),b+=N}),y.gmin=w,y.g0=y.g;let A=b/y.r.length;if(y.g=Math.max(A,C-0.35),y.top=y.g+y.h,Math.abs(y.g-y.g0)>3)y.gmin=Math.min(w,y.g0)}for(let y=0;y<s.length;y++){let w=s[y],C=n(w);if(C===!0){w.hide=!0;continue}let b=C||w.k0;if(!C&&c.some((k)=>Math.hypot(k[0]-w.cx,k[1]-w.cz)<14&&w.a>300))b="deck";w.kind=b;let A=Math.floor(w.cx/330)+","+Math.floor(w.cz/330),I=h.get(A);if(!I)h.set(A,I={G:new Ys(16384),O:new Ys(16384),idx:[]});I.idx.push(I.G.n,y),Sf(w,b,I.G,null)}for(let y of h.values()){let w=y.G,{i:C,k:b,m:A}=w,I=new Uint32Array(A),k=0;for(let z=0;z<A;z+=3)if(b[C[z]*4]<64)I[k]=C[z],I[k+1]=C[z+1],I[k+2]=C[z+2],k+=3;let P=k;for(let z=0;z<A;z+=3)if(b[C[z]*4]>=64)I[k]=C[z],I[k+1]=C[z+1],I[k+2]=C[z+2],k+=3;w.i=I;let N=w.geo(),D=new se(N,r);D.castShadow=D.receiveShadow=!0,D.matrixAutoUpdate=!1,D.userData.idx=y.idx,D.onBeforeShadow=()=>N.setDrawRange(0,P),D.onAfterShadow=()=>N.setDrawRange(0,1/0),f.add(D),a.push(D),y.G=null}let u=24,l=new Map;s.forEach((y,w)=>{if(y.hide&&!y.solid)return;let C=1e9,b=-1e9,A=1e9,I=-1e9;for(let k of y.r)C=Math.min(C,k[0]),b=Math.max(b,k[0]),A=Math.min(A,k[1]),I=Math.max(I,k[1]);for(let k=Math.floor(C/u);k<=Math.floor(b/u);k++)for(let P=Math.floor(A/u);P<=Math.floor(I/u);P++){let N=k+","+P;if(!l.has(N))l.set(N,[]);l.get(N).push(w)}}),Y.hit=(y,w)=>{for(let C of l.get(Math.floor(y/u)+","+Math.floor(w/u))||[])if(Ti(y,w,s[C].r))return s[C];return null},Y.blocks=(y,w,C)=>{let b=new Set;for(let A=Math.floor((y-C)/u);A<=Math.floor((y+C)/u);A++)for(let I=Math.floor((w-C)/u);I<=Math.floor((w+C)/u);I++)for(let k of l.get(A+","+I)||[])b.add(s[k]);return[...b]},Y.extraPick=[],Y.pick=(y)=>{let w=y.intersectObjects([...a,...Y.extraPick],!1)[0];if(!w)return null;if(w.object.userData.b)return{b:w.object.userData.b,i:-1,p:w.point};let C=w.object.userData.idx,b=w.face.a,A=-1;for(let I=0;I<C.length;I+=2){if(C[I]>b)break;A=C[I+1]}return A<0?null:{b:s[A],i:A,p:w.point}};let g=48,p=i?85:130,v=new Map,d=new Map,m=new We;t.add(m);for(let y of s){if(y.hide)continue;let w=Math.floor(y.cx/g)+","+Math.floor(y.cz/g),C=d.get(w);if(!C)d.set(w,C=[]);C.push(y)}let x=null,_=(y)=>{let w=performance.now();while(x.i<x.L.length){let b=x.L[x.i++];if(Sf(b,b.kind,null,x.N),performance.now()-w>y)return!1}let C=null;if(x.N.m)C=new se(x.N.geo(),r),C.receiveShadow=!0,C.matrixAutoUpdate=!1,m.add(C);return v.set(x.k,C),x=null,!0};return Y.near=(y,w)=>{let{x:C,y:b,z:A}=y.position,I=ie(C,A),k=b-I,P=Math.sqrt(Math.max(0,p*p-k*k));if(k>p){m.visible=!1;return}m.visible=!0;let N=Math.floor((C-P)/g),D=Math.floor((C+P)/g),z=Math.floor((A-P)/g),E=Math.floor((A+P)/g),T=[];for(let F=N;F<=D;F++)for(let B=z;B<=E;B++){let U=Math.max(F*g-C,0,C-(F+1)*g),V=Math.max(B*g-A,0,A-(B+1)*g),W=Math.hypot(U,V);if(W<P)T.push([W,F+","+B])}T.sort((F,B)=>F[0]-B[0]);let M=new Set(T.map((F)=>F[1]));for(let[F,B]of v){let[U,V]=F.split(",").map(Number);if(Math.hypot(Math.max(U*g-C,0,C-(U+1)*g),Math.max(V*g-A,0,A-(V+1)*g))>P+40){if(B)m.remove(B),B.geometry.dispose();v.delete(F)}else if(B)B.visible=M.has(F)}let S=performance.now(),R=T.find(([,F])=>!v.has(F)&&d.has(F)),L=w?1e9:R&&R[0]<25?9:3;if(x&&!M.has(x.k))x=null;while(performance.now()-S<L){if(!x){let F=T.find(([,B])=>!v.has(B)&&d.has(B));if(!F)break;x={k:F[1],L:d.get(F[1]),i:0,N:new Ys(4096)}}if(!_(L))break}},Y.nearTiles=v,{grp:f,list:a}}var ys=(t)=>new ve({vertexColors:!0,roughness:0.85,...t}),Hc=(t,e)=>{let n=t[Math.max(0,e-1)],i=t[Math.min(t.length-1,e+1)],s=Math.hypot(i[0]-n[0],i[1]-n[1])||1;return[(i[0]-n[0])/s,(i[1]-n[1])/s]},_m=(t,e,n,i)=>{let s=new Gs({color:t,transparent:!0,opacity:e,depthWrite:!1});return s.customProgramCacheKey=()=>"wire"+n+"_"+i,s.onBeforeCompile=(a)=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying float vZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vZ=-mvPosition.z;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vZ;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a*=smoothstep(${i.toFixed(1)},${n.toFixed(1)},vZ);`)},s},na=(t,e,n,i=420)=>{let s=new Map;return{at(a,r){let o=Math.floor(a/i)+","+Math.floor(r/i);if(!s.has(o))s.set(o,new Xe(n));return s.get(o)},done(a={}){let r=[];for(let[o,f]of s){if(!f.i.length)continue;let h=new se(f.geo(),e);h.castShadow=a.cast!==!1,h.receiveShadow=!0,h.matrixAutoUpdate=!1,h.userData.k=o,t.add(h),r.push(h)}return r}}};function B_(){let t=(r)=>Math.round(r[0]*2)+","+Math.round(r[1]*2),e=new Map,n=new Set,i=new Map,s=(r)=>{let o=t(r);if(!e.has(o))e.set(o,{p:[],to:[]});return e.get(o).p.push(r),o};for(let r of Y.map.roads)if(r.b)r.p.forEach((o,f)=>{let h=s(o);if(f){let c=r.p[f-1],u=t(c),l=Math.hypot(o[0]-c[0],o[1]-c[1]);e.get(h).to.push([u,l]),e.get(u).to.push([h,l])}});for(let r of Y.map.roads)if(!r.b)for(let o of r.p)n.add(t(o));let a=[...e].filter(([r,o])=>n.has(r)&&(o.to.length===1||o.p.some((f)=>Y.map.roads.some((h)=>h.b&&(h.p[0]===f||h.p.at(-1)===f))))).map(([r])=>r);for(let r of a){let o=new Map([[r,0]]),f=[r],h=1e9;while(f.length){let g=f.shift(),p=o.get(g);if(p>90)continue;for(let[v,d]of e.get(g).to)if(p+d<(o.get(v)??1e9)){if(o.set(v,p+d),f.push(v),a.includes(v))h=Math.min(h,p+d)}}let c=e.get(r).p[0],u=c[2]+0.07-ie(c[0],c[1]);if(u<0.06)continue;let l=Math.min(Math.max(8,u/0.075),h*0.45);for(let[g,p]of o)if(p<l)i.set(g,Math.max(i.get(g)||0,u*(1-p/l)))}for(let[r,o]of i)for(let f of e.get(r).p)f[2]=Math.max(f[2]-o,ie(f[0],f[1])-0.07)}function ym(t,e){B_();let n=na(t,ys({roughness:0.9})),i=na(t,nm(e));Y.decks=[];let s=[0.42,0.415,0.4],a=new Map,r=(f,h,c)=>{let u=(h[0]+c[0])/2,l=(h[2]+c[2])/2,g=(h[1]+c[1])/2;if(g-ie(u,l)<0.3&&Y.inRoad?.(u,l))return!0;for(let p of a.get(Math.floor(u/40)+","+Math.floor(l/40))||[]){if(p[7]===f)continue;let v=p[2]-p[0],d=p[3]-p[1],m=v*v+d*d,x=((u-p[0])*v+(l-p[1])*d)/m;if(x<0||x>1||Math.abs((u-p[0])*d-(l-p[1])*v)/Math.sqrt(m)>p[6]+0.1)continue;if(Math.abs(p[4]+(p[5]-p[4])*x-g)<1.3)return!0}return!1},o=(f)=>{let h=f.m&&f.w>3.5&&f.m.w[1]-f.m.w[0]>f.w*0.6?f.m.w:null,c=h?(h[0]+h[1])/2:0;return{w:h?h[1]-h[0]+0.7:f.w+(f.w>4?0.8:0),Q:f.p.map((u,l)=>{let[g,p]=Hc(f.p,l);return{x:u[0]-p*c,y:u[2]+0.12,z:u[1]+g*c,nx:p,nz:-g}})}};for(let f of Y.map.roads)if(f.b){let{w:h,Q:c}=f.dk=o(f);for(let u=1;u<c.length;u++){let l=c[u-1],g=c[u],p=h/2,v=[l.x,l.z,g.x,g.z,l.y,g.y,p,f];if(Y.decks.push(v),f.w>3.5)for(let d=Math.floor((Math.min(l.x,g.x)-p)/40);d<=Math.floor((Math.max(l.x,g.x)+p)/40);d++)for(let m=Math.floor((Math.min(l.z,g.z)-p)/40);m<=Math.floor((Math.max(l.z,g.z)+p)/40);m++){let x=d+","+m;if(!a.has(x))a.set(x,[]);a.get(x).push(v)}}}for(let f of Y.map.roads){if(!f.b)continue;let{w:h,Q:c}=f.dk,u=f.p,l=u.length,g=f.w<=3.5,p=g?0.45:1,v=n.at(u[l>>1][0],u[l>>1][1]),d=(x,_,y)=>[x.x+x.nx*_,x.y+y,x.z+x.nz*_];for(let x=0;x<l-1;x++){let _=c[x],y=c[x+1],w=h/2;if(g)v.col=[0.34,0.33,0.31],v.quad(d(_,-w,0),d(y,-w,0),d(y,w,0),d(_,w,0));else i.at(u[l>>1][0],u[l>>1][1]).quad(d(_,-w,0),d(y,-w,0),d(y,w,0),d(_,w,0));v.col=s,v.quad(d(_,w,-p),d(_,w,0),d(y,w,0),d(y,w,-p)),v.quad(d(y,-w,-p),d(y,-w,0),d(_,-w,0),d(_,-w,-p)),v.quad(d(_,-w,-p),d(y,-w,-p),d(y,w,-p),d(_,w,-p)),v.quad(d(_,w,-p),d(y,w,-p),d(y,-w,-p),d(_,-w,-p));for(let C of[-1,1]){if(!g&&r(f,d(_,C*(w+0.05),0),d(y,C*(w+0.05),0)))continue;let b=g?1.15:0.95,A=C*w,I=C*(w-0.22);v.col=g?[0.5,0.56,0.58]:s;let k=d(_,A,-0.1),P=d(y,A,-0.1),N=d(y,A,b),D=d(_,A,b),z=d(_,I,0),E=d(y,I,0),T=d(y,I,b),M=d(_,I,b);if(C>0)v.quad(k,D,N,P),v.quad(E,T,M,z),v.quad(M,T,N,D);else v.quad(P,N,D,k),v.quad(z,M,T,E),v.quad(D,N,T,M)}}let m=14;for(let x=1;x<l-1;x++){m+=Math.hypot(u[x][0]-u[x-1][0],u[x][1]-u[x-1][1]);let _=ie(u[x][0],u[x][1]);if(m>24&&c[x].y-_>2.6){if(Y.map.rails.some((A)=>A.p.some((I)=>Math.hypot(I[0]-u[x][0],I[1]-u[x][1])<4)))continue;m=0;let[w,C]=Hc(u,x),b=Math.atan2(C,w);if(v.col=[0.4,0.395,0.38],g)v.cyl(u[x][0],_-0.5,u[x][1],0.35,c[x].y-_-p+0.5,10);else v.box(u[x][0],_-0.5,u[x][1],1.5,c[x].y-_-p+0.5-0.8,Math.min(h*0.5,4.5),b),v.box(u[x][0],c[x].y-p-0.85,u[x][1],1.9,0.9,h*0.92,b,!0)}}}n.done(),i.done(),im(t),Y.deckAt=(f,h,c)=>{let u=null;for(let l of Y.decks){let g=l[2]-l[0],p=l[3]-l[1],v=g*g+p*p,d=((f-l[0])*g+(h-l[1])*p)/v;if(d<0||d>1)continue;if(Math.abs((f-l[0])*p-(h-l[1])*g)/Math.sqrt(v)>l[6])continue;let x=l[4]+(l[5]-l[4])*d;if(Math.abs(x-c)<1.6&&(u===null||x>u))u=x}return u}}var Qr=(t,e)=>ie(t,e)+0.32-(Y.trenchDepth?Y.trenchDepth(t,e):0);function Mm(t){let e=na(t,ys({roughness:0.5,metalness:0.5}),{},500),n=na(t,ys({roughness:0.95}),{},160);for(let o of Y.map.rails){if(o.t&&o.l<-1)continue;let f=o.p,h=0;for(let c=0;c<f.length-1;c++){let u=f[c],l=f[c+1],g=l[0]-u[0],p=l[1]-u[1],v=Math.hypot(g,p);if(v<0.05)continue;let d=g/v,m=p/v,x=e.at(u[0],u[1]),_=n.at(u[0],u[1]),y=Qr(u[0],u[1]),w=Qr(l[0],l[1]);x.col=[0.34,0.3,0.27];for(let C of[-0.55,0.55])x.bar([u[0]-m*C,y,u[1]+d*C],[l[0]-m*C,w,l[1]+d*C],0.05);_.col=[0.3,0.28,0.25];for(let C=0.7-h%0.7;C<v;C+=0.7){let b=C/v;_.box(u[0]+g*b,y+(w-y)*b-0.24,u[1]+p*b,0.2,0.16,2,Math.atan2(p,g))}h+=v}}e.done({cast:!1});let i=n.done({cast:!1}),s=na(t,ys({roughness:0.5,metalness:0.4}),{},500),a=Y.map.rails.filter((o)=>!o.y&&!o.t),r=0;s.at(0,0);for(let o of a)for(let f=1;f<o.p.length;f++){let h=o.p[f-1],c=o.p[f];if(r+=Math.hypot(c[0]-h[0],c[1]-h[1]),r<38)continue;r=0;let u=Math.hypot(c[0]-h[0],c[1]-h[1]),l=(c[0]-h[0])/u,g=(c[1]-h[1])/u,p=Qr(c[0],c[1])-0.3,v=s.at(c[0],c[1]);if(Y.hit?.(c[0],c[1]))continue;v.col=[0.5,0.55,0.53];let d=(m,x)=>[c[0]-g*m,p+x,c[1]+l*m];v.bar(d(-4.4,0),d(-4.4,6.4),0.13),v.bar(d(4.4,0),d(4.4,6.4),0.13),v.bar(d(-4.4,6.3),d(4.4,6.3),0.1),v.bar(d(-4.4,5.8),d(4.4,5.8),0.07)}return s.done(),(o)=>{let f=o.position;for(let h of i){let c=h.geometry.boundingSphere;h.visible=Math.hypot(c.center.x-f.x,c.center.y-f.y,c.center.z-f.z)-c.radius<330}}}var wf;function Sm(){if(wf)return wf;let t=An(2048,360,(l,g,p)=>{let v=l.createLinearGradient(0,0,0,p);v.addColorStop(0,"#c4c9cc"),v.addColorStop(0.5,"#d6dadc"),v.addColorStop(1,"#a9aeb1"),l.fillStyle=v,l.fillRect(0,0,g,p),l.fillStyle="#00000018";for(let d=10;d<p;d+=26)l.fillRect(0,d,g,2);l.fillStyle="#0f9c9a",l.fillRect(0,26,g,20),l.fillStyle="#1d4c9c",l.fillRect(0,48,g,6),l.fillStyle="#0f9c9a",l.fillRect(0,214,g,18),l.fillStyle="#ffffff",l.fillRect(0,232,g,5);for(let d=0;d<4;d++){let m=g*(d+0.5)/4-74;l.fillStyle="#b4babd",l.fillRect(m,62,148,270),l.fillStyle="#7c8488",l.fillRect(m+73,62,2,270),l.fillRect(m,62,2,270),l.fillRect(m+146,62,2,270),l.fillStyle="#17242c",l.fillRect(m+12,82,52,112),l.fillRect(m+84,82,52,112),l.fillStyle="#0f9c9a",l.fillRect(m,214,148,18)}for(let d=0;d<3;d++){let m=g*(d+1)/4-146;l.fillStyle="#17242c",l.fillRect(m,84,140,100),l.fillRect(m+152,84,140,100)}}),e=An(512,640,(l,g,p)=>{l.fillStyle="#d2d6d8",l.fillRect(0,0,g,p),l.fillStyle="#0c1216",l.beginPath(),l.moveTo(50,60),l.lineTo(462,60),l.lineTo(486,350),l.lineTo(26,350),l.fill(),l.fillStyle="#0f9c9a",l.fillRect(0,372,g,40),l.fillStyle="#1d4c9c",l.fillRect(0,416,g,12),l.fillStyle="#f7a81b",l.font="bold 40px sans-serif",l.textAlign="center",l.fillText("浦和美園",g/2,104),l.fillStyle="#fffdf0";for(let v of[66,402])l.fillRect(v,452,44,26);l.fillStyle="#777",l.fillRect(60,560,g-120,60)}),n=new Xe({uv:2}),i=new Xe({uv:2}),s=new Xe,a=19.4,r=1.4,o=1,f=3.7,h=a/2;n.quad([-h,o,r],[h,o,r],[h,f,r],[-h,f,r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),n.quad([h,o,-r],[-h,o,-r],[-h,f,-r],[h,f,-r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),s.col=[0.32,0.33,0.34],s.quad([-h,f,r],[h,f,r],[h,f+0.32,r*0.62],[-h,f+0.32,r*0.62]),s.quad([h,f,-r],[-h,f,-r],[-h,f+0.32,-r*0.62],[h,f+0.32,-r*0.62]),s.quad([-h,f+0.32,r*0.62],[h,f+0.32,r*0.62],[h,f+0.32,-r*0.62],[-h,f+0.32,-r*0.62]),s.col=[0.5,0.5,0.5],s.box(-3.5,f+0.3,0,4,0.32,1.8),s.box(3.5,f+0.3,0,4,0.32,1.8),s.col=[0.07,0.07,0.075],s.box(0,0.45,0,10,0.55,2.2);for(let l of[-6.7,6.7])s.box(l,0.1,0,3.4,0.75,1.9);s.col=[0.45,0.46,0.47],s.quad([-h,o,-r],[-h,o,r],[-h,f+0.2,r],[-h,f+0.2,-r]),s.quad([h,o,r],[h,o,-r],[h,f+0.2,-r],[h,f+0.2,r]),s.quad([-h,o,-r],[h,o,-r],[h,o,r],[-h,o,r]),i.quad([h+0.55,o-0.1,r],[h+0.55,o-0.1,-r],[h+0.2,f+0.25,-r],[h+0.2,f+0.25,r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),i.quad([h,o,r],[h+0.55,o-0.1,r],[h+0.2,f+0.25,r],[h,f,r],[{uv:[0.02,0.55]},{uv:[0.02,0.55]},{uv:[0.02,0.05]},{uv:[0.02,0.05]}]),i.quad([h+0.55,o-0.1,-r],[h,o,-r],[h,f,-r],[h+0.2,f+0.25,-r],[{uv:[0.02,0.55]},{uv:[0.02,0.55]},{uv:[0.02,0.05]},{uv:[0.02,0.05]}]),t.flipY=e.flipY=!1,t.needsUpdate=e.needsUpdate=!0;let c=new ve({map:t,roughness:0.32,metalness:0.35,emissiveMap:t,emissive:0}),u=new ve({map:e,roughness:0.3,emissiveMap:e,emissive:0});return wf={side:n.geo(),front:i.geo(),body:s.geo(),ms:c,mf:u,mb:ys({roughness:0.6})}}function vm(t,e){let n=Sm(),i=[];for(let s=0;s<e;s++){let a=new We;for(let[r,o]of[[n.side,n.ms],[n.body,n.mb]]){let f=new se(r,o);f.castShadow=f.receiveShadow=!0,a.add(f)}if(s===0||s===e-1){let r=new se(n.front,n.mf);if(r.castShadow=!0,s===e-1)r.rotation.y=Math.PI;a.add(r)}t.add(a),i.push(a)}return i}var Bc=(t)=>{let e=[0];for(let n=1;n<t.length;n++)e.push(e[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));return{p:t,s:e,L:e.at(-1),at(n){let i=1;while(i<e.length-1&&e[i]<n)i++;let s=(n-e[i-1])/(e[i]-e[i-1]||1),a=t[i-1],r=t[i];return[a[0]+(r[0]-a[0])*s,a[1]+(r[1]-a[1])*s]}}};function wm(t){let e=Y.map.rails.filter((h)=>!h.y&&!(h.t&&h.l<-1)).map((h)=>h.p.map((c)=>[c[0],c[1]])),n=(h)=>h[0].toFixed(0)+","+h[1].toFixed(0),i=[];while(e.length){let h=e.shift(),c=!0;while(c){c=!1;for(let u=0;u<e.length;u++){let l=e[u],g=h.at(-1),p=h[0],v=(d,m)=>Math.hypot(d[0]-m[0],d[1]-m[1])<1.2;if(v(l[0],g))h=h.concat(l.slice(1));else if(v(l.at(-1),g))h=h.concat(l.slice().reverse().slice(1));else if(v(l.at(-1),p))h=l.concat(h.slice(1));else if(v(l[0],p))h=l.slice().reverse().concat(h.slice(1));else continue;e.splice(u,1),c=!0;break}}i.push(h)}if(i.sort((h,c)=>Bc(c).L-Bc(h).L),Y.railChains=i,Y.trench)for(let h of i.slice(0,2)){let c=h[0][1]>h.at(-1)[1],u=c?h[0]:h.at(-1),l=[u[0]+Y.trench.dir[0]*165,u[1]+Y.trench.dir[1]*165];if(c)h.unshift(l);else h.push(l)}let s=(h,c,u,l=0)=>h.forEach((g,p)=>{let v=u-p*20,d=c.at(Et(v+6.7,0,c.L)),m=c.at(Et(v-6.7,0,c.L)),x=(d[0]+m[0])/2,_=(d[1]+m[1])/2,y=Qr(d[0],d[1]),w=Qr(m[0],m[1]);g.position.set(x,(y+w)/2-0.1,_),g.rotation.set(0,-Math.atan2(d[1]-m[1],d[0]-m[0]),0),g.rotateZ(Math.atan2(y-w,13.4)),g.visible=v>14&&v<c.L-2}),a=[];i.slice(0,2).forEach((h,c)=>{if(h[0][1]<h.at(-1)[1])h.reverse();let u=Bc(h),l=vm(t,6),g=u.L*0.8,p=1e9;for(let v=0;v<u.L;v+=4){let d=u.at(v),m=Math.hypot(d[0]-318,d[1]-517);if(m<p)p=m,g=v+58}a.push({P:u,g:l,stop:g,t:c*70,k:c})});let r=170;Y.trains=a;let o=Y.map.rails.filter((h)=>h.y==="yard").map((h)=>Bc(h.p.map((c)=>[c[0],c[1]]))).filter((h)=>h.L>95).sort((h,c)=>c.L-h.L),f=qe(42);return o.slice(0,11).forEach((h,c)=>{if(c%4===3)return;let u=Math.min(6,Math.floor((h.L-24)/20));if(u>2)s(vm(t,u),h,Math.min(h.L-14,u*20+10+f()*12))}),(h)=>{for(let u of a){u.t=(u.t+h)%r;let{t:l,stop:g}=u,p=-140,v,d=(m)=>1-(1-m)*(1-m);if(l<34)v=p+(g-p)*d(l/34);else if(l<74)v=g;else if(l<112){let m=(l-74)/38;v=g+(p-g)*m*m}else v=p;s(u.g,u.P,v)}let c=Sm();c.ms.emissive.setScalar(he.uNight.value*0.55),c.mf.emissive.setScalar(he.uNight.value*0.5)}}function Em(t,e){let n=Y.map,i=na(t,ys({roughness:0.8}),{},210),s=na(t,ys({roughness:0.8}),{},210),a=new ve({color:15658734,emissive:16767392,emissiveIntensity:0}),r=[],o=[],f=qe(5),h=[],c=Y.street,u=(E,T,M)=>{for(let S of h)if((S[0]-E)**2+(S[1]-T)**2<M*M)return!1;return!0};for(let[E,T,M]of c.lamps){if(Y.hit(E,T))continue;h.push([E,T]);let S=vn(E,T),R=i.at(E,T),L=Math.cos(M),F=Math.sin(M),B=(U,V)=>[E+L*U,S+V,T+F*U];{let U=s.at(E,T);U.col=[0.42,0.44,0.44],U.cyl(E,S,T,0.11,8.1,4,0.07,!1),U.bar(B(0,8.05),B(1.9,8.82),0.06)}R.col=[0.42,0.44,0.44],R.cyl(E,S,T,0.15,0.5,10,0.13),R.cyl(E,S+0.5,T,0.095,7.6,10,0.06),R.bar(B(0,7.95),B(0.5,8.55),0.038),R.bar(B(0.5,8.55),B(1.75,8.82),0.034,0.03),R.col=[0.55,0.57,0.57],R.box(E+L*2.05,S+8.78,T+F*2.05,0.74,0.09,0.27,M,!0),r.push([E+L*2.08,S+8.76,T+F*2.08,M,1])}let l=null,g=-1;for(let[E,T,M,S]of c.poles){if(S!==g)l=null,g=S;if(Y.hit(E,T)||!u(E,T,9)){l=null;continue}h.push([E,T]);let R=vn(E,T),L=i.at(E,T),F=Math.cos(M),B=Math.sin(M),U=(W,X,j=0)=>[E+B*W+F*j,R+X,T-F*W+B*j];{let W=s.at(E,T);W.col=[0.39,0.385,0.365],W.cyl(E,R-0.1,T,0.18,11.4,4,0.11,!1),W.bar(U(-0.9,10.9),U(0.9,10.9),0.05),W.col=[0.62,0.43,0.03],W.cyl(E,R+0.55,T,0.2,1.3,4,0.2,!1)}L.col=[0.39,0.385,0.365],L.cyl(E,R-0.1,T,0.175,11.4,12,0.1),L.col=[0.62,0.43,0.03],L.cyl(E,R+0.55,T,0.18,1.3,12,0.176,!1),L.col=[0.33,0.335,0.33];for(let[W,X]of[[10.75,0.95],[10,0.85]]){L.box(...U(0,W,0.12),0.075,0.075,X*2,M);for(let j of[-X+0.08,-0.12,X-0.08])L.cyl(...U(j,W+0.075,0.12),0.035,0.13,6,0.025)}for(let W=2.6;W<9.6;W+=0.45){let X=Math.round(W/0.45)&1?1:-1;L.bar(U(0,W,X*0.12),U(0,W,X*0.3),0.009)}if(f()<0.38){L.col=[0.5,0.51,0.5],L.cyl(...U(0.46,8.25),0.235,0.86,14),L.col=[0.4,0.41,0.4],L.cyl(...U(0.46,9.11),0.245,0.05,14),L.box(...U(0.2,8.6),0.1,0.08,0.5,M);for(let W of[-0.1,0.1])L.cyl(...U(0.46,9.15,W),0.03,0.16,6,0.02)}if(f()<0.45){L.col=[0.6,0.61,0.61];let W=U(-0.5,5.55);L.bar(U(-0.1,5.4),U(-0.5,5.6),0.02),L.box(W[0],W[1],W[2],0.22,0.07,0.52,M,!0),r.push([W[0],W[1]-0.01,W[2],M+Math.PI/2,0.55])}let V=[U(-0.87,10.96,0.12),U(-0.12,10.96,0.12),U(0.87,10.96,0.12),U(-0.77,10.2,0.12),U(0.77,10.2,0.12),U(0.16,8),U(0.16,7.35),U(0.15,6.9)];if(l&&Math.hypot(l[0][0]-V[0][0],l[0][2]-V[0][2])<48)for(let W=0;W<V.length;W++){let X=l[W],j=V[W],et=W>4?0.75:0.42;for(let ct=0;ct<6;ct++)for(let tt of[ct/6,(ct+1)/6])o.push(X[0]+(j[0]-X[0])*tt,X[1]+(j[1]-X[1])*tt-et*4*tt*(1-tt),X[2]+(j[2]-X[2])*tt)}l=V}let p=[];Y.sigs=[];let v=(E,T,M,S,R)=>{if(Y.hit(E,T)||!u(E,T,1.6))return;h.push([E,T]),Y.sigs.push([E,T]);let L=vn(E,T),F=i.at(E,T),B=Math.cos(M),U=Math.sin(M),V=-U,W=B;{let gt=s.at(E,T);gt.col=[0.5,0.51,0.5],gt.cyl(E,L,T,0.12,6.5,4,0.09,!1),gt.bar([E,L+5.85,T],[E+V*(S+0.5),L+5.95,T+W*(S+0.5)],0.05),gt.col=[0.44,0.46,0.45],gt.box(E+V*S,L+5.28,T+W*S,1.22,0.42,0.11,Math.atan2(W,V),!0)}F.col=[0.5,0.51,0.5],F.cyl(E,L,T,0.16,0.35,10,0.14),F.cyl(E,L+0.35,T,0.105,6.15,10,0.085),F.bar([E,L+5.75,T],[E+V*(S+0.5),L+5.95,T+W*(S+0.5)],0.042,0.035),F.bar([E,L+5.2,T],[E+V*(S*0.45),L+5.83,T+W*(S*0.45)],0.022);let X=E+V*S,j=T+W*S,et=Math.atan2(W,V);F.col=[0.44,0.46,0.45],F.box(X-B*0.02,L+5.28,j-U*0.02,1.22,0.42,0.11,et,!0),F.bar([X,L+5.7,j],[X,L+5.95,j],0.02),F.col=[0.2,0.21,0.21];for(let gt=0;gt<3;gt++){let ct=(gt-1)*0.385,tt=X+V*ct-B*0.1,K=j+W*ct-U*0.1,rt=L+5.5;for(let nt=0;nt<6;nt++){let dt=Math.PI*(nt/6),wt=Math.PI*((nt+1)/6),Tt=(It,Nt)=>[tt+V*Math.cos(It)*0.172-B*Nt,rt+Math.sin(It)*0.172,K+W*Math.cos(It)*0.172-U*Nt];F.quad(Tt(dt,0),Tt(wt,0),Tt(wt,0.16),Tt(dt,0.16)),F.quad(Tt(dt,0.16),Tt(wt,0.16),Tt(wt,0),Tt(dt,0))}p.push({x:tt-B*0.012+B*0.02,y:rt,z:K-U*0.012+U*0.02,a:Math.atan2(-B,-U),k:gt,hd:R,r:1})}};for(let E of c.sigs)v(...E);for(let[E,T]of n.signals){if(Y.sigs.some((U)=>Math.hypot(U[0]-E,U[1]-T)<30))continue;let M=1e9,S=null,R=0;for(let U of n.roads){if(/foot|cycle|path|steps|pedes|service/.test(U.t))continue;for(let V=0;V<U.p.length;V++){let W=Math.hypot(U.p[V][0]-E,U.p[V][1]-T);if(W<M)M=W,S=U,R=V}}if(!S||M>12)continue;let[L,F]=Hc(S.p,R),B=Math.abs(L)>Math.abs(F)?0:1;for(let U of S.o?[1]:[1,-1]){let V=S.m?U>0?-S.m.w[0]:S.m.w[1]:S.w/2,W=Math.min(9,V+0.6);v(E+F*W*U+L*5*U,T-L*W*U+F*5*U,Math.atan2(F*U,L*U),Math.min(3.6,V*0.75),B)}}for(let[E,T,M,S]of c.peds||[]){if(Y.hit(E,T))continue;let R=vn(E,T),L=i.at(E,T),F=Math.cos(M),B=Math.sin(M);if(u(E,T,1.2))h.push([E,T]),L.col=[0.5,0.51,0.5],L.cyl(E,R,T,0.06,3.5,8,0.05);L.col=[0.3,0.31,0.31],L.box(E-F*0.12,R+2.45,T-B*0.12,0.16,0.78,0.36,M,!0);for(let U of[0,1])p.push({x:E-F*0.21,y:R+(U?2.64:3.02),z:T-B*0.21,a:Math.atan2(-F,-B),k:U?0:2,hd:1-S,r:0})}let d=An(256,128,(E)=>{E.fillStyle="#000",E.fillRect(0,0,256,128),E.fillStyle="#fff";for(let T=5;T<128;T+=9)for(let M=5;M<128;M+=9)if(Math.hypot(M-64,T-64)<58)E.beginPath(),E.arc(M,T,3.6,0,7),E.fill();E.translate(192,64),E.beginPath(),E.arc(0,-42,9,0,7),E.fill(),E.lineWidth=15,E.lineCap="round",E.strokeStyle="#fff",E.beginPath(),E.moveTo(0,-24),E.lineTo(0,10),E.stroke(),E.lineWidth=9,E.beginPath(),E.moveTo(-3,10),E.lineTo(-12,46),E.moveTo(3,10),E.lineTo(12,46),E.moveTo(-8,-24),E.lineTo(-16,6),E.moveTo(8,-24),E.lineTo(16,6),E.stroke()});d.generateMipmaps=!0;let m=(E)=>{let T=E?new Vs(0.152,20):new Ei(0.27,0.27),M=T.attributes.uv;for(let S=0;S<M.count;S++)M.setX(S,M.getX(S)/2+(E?0:0.5));return T},x=new Be,_=[1,0].map((E)=>{let T=p.filter((S)=>S.r===E),M=new wn(m(E),new wi({map:d}),Math.max(1,T.length));return T.forEach((S,R)=>{x.position.set(S.x,S.y,S.z),x.rotation.set(0,S.a,0),x.updateMatrix(),M.setMatrixAt(R,x.matrix)}),M.count=T.length,t.add(M),{m:M,L:T}}),y=-1,w=[new $t(0,2.2,1.5),new $t(3.4,1.9,0),new $t(3.6,0.12,0.08)],C=new $t(0.05,0.055,0.05);Y.phase=(E,T)=>{let M=(T+(E?26:0))%52;return M<21?0:M<24?1:2};let b=new wn(new Ui(0.66,0.05,0.22),a,Math.max(1,r.length));r.forEach((E,T)=>{x.position.set(E[0],E[1],E[2]),x.rotation.set(0,-E[3],0),x.updateMatrix(),b.setMatrixAt(T,x.matrix)}),t.add(b),Y.lamps=r;let A=new ye;A.setAttribute("position",new Qt(r.flatMap((E)=>[E[0],E[1]+0.1,E[2]]),3));let I=new Fr({color:16763016,size:2.6,sizeAttenuation:!1,map:An(32,32,(E)=>{let T=E.createRadialGradient(16,16,0,16,16,16);T.addColorStop(0,"#fff"),T.addColorStop(0.45,"#bbb"),T.addColorStop(1,"#000"),E.fillStyle=T,E.fillRect(0,0,32,32)}),transparent:!0,depthWrite:!1,blending:Ar}),k=new lc(A,I);k.frustumCulled=!1,t.add(k),Y.poles=h;let P=new Map(s.done({cast:!1}).map((E)=>[E.userData.k,E])),N=i.done().map((E)=>(E.geometry.computeBoundingSphere(),[E,P.get(E.userData.k),E.geometry.boundingSphere])),D=new ye;D.setAttribute("position",new Qt(o,3));let z=new Ws(D,_m(1776928,0.8,18,120));return t.add(z),(E,T,M)=>{a.emissiveIntensity=he.uNight.value*9;for(let[R,L,F]of N){let B=F.center,U=M.position,V=Math.hypot(B.x-U.x,B.y-U.y,B.z-U.z)-F.radius,W=V<(e?60:130);if(R.visible=W,L)L.visible=!W&&V<1600}k.visible=he.uNight.value>0.05&&M.position.y>30,I.opacity=he.uNight.value*0.8,z.visible=M.position.y<260;let S=Math.floor(T*2);if(S!==y){y=S;for(let{m:R,L}of _)if(L.forEach((F,B)=>{let U=Y.phase(F.hd,T);if(!F.r&&U===1)U=2;R.setColorAt(B,U===F.k?w[F.k]:C)}),R.instanceColor)R.instanceColor.needsUpdate=!0}}}function Tm(t){let e=new Xe,n=Y.map.towers,i=[];e.col=[0.56,0.58,0.58];let s=[];for(let[r,o]of n){let f=0;for(let x of Y.map.power)for(let _=0;_<x.length;_++)if(Math.hypot(x[_][0]-r,x[_][1]-o)<8){let[y,w]=Hc(x,_);f=Math.atan2(w,y)}let h=ie(r,o),c=44,u=Math.cos(f),l=Math.sin(f),g=(x,_,y)=>[r+x*u-_*l,h+y,o+x*l+_*u],p=(x)=>x<28?3.6-2.6*x/28:1-0.55*(x-28)/16,v=[0,6.5,12.5,18,23,28,32,36,40,c],d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let x=0;x<v.length-1;x++){let _=v[x],y=v[x+1],w=p(_),C=p(y);for(let b=0;b<4;b++){let[A,I]=d[b],[k,P]=d[(b+1)%4];e.bar(g(A*w,I*w,_),g(A*C,I*C,y),0.1),e.bar(g(A*w,I*w,_),g(k*C,P*C,y),0.045),e.bar(g(k*w,P*w,_),g(A*C,I*C,y),0.045),e.bar(g(A*C,I*C,y),g(k*C,P*C,y),0.045)}}let m=[];for(let[x,_]of[[29.5,5.4],[34.5,4.9],[39.5,4.4]])for(let y of[-1,1]){for(let w of[-1,1])e.bar(g(w*p(x),y*p(x),x),g(0,y*_,x),0.06),e.bar(g(w*p(x+1.6),y*p(x+1.6),x+1.6),g(0,y*_,x),0.05);e.bar(g(0,y*_,x),g(0,y*_,x-1.6),0.07),m.push(g(0,y*_,x-1.6))}m.push(g(0,0,c)),s.push({x:r,z:o,arms:m,dir:f})}for(let r of Y.map.power){let o=r.map((f)=>s.find((h)=>Math.hypot(h.x-f[0],h.z-f[1])<8)).filter(Boolean);for(let f=1;f<o.length;f++){let h=o[f-1],c=o[f],u=Math.hypot(h.x-c.x,h.z-c.z),l=u*u/9000+1,g=Math.cos(h.dir-c.dir)<0;for(let p=0;p<7;p++){let v=h.arms[p],d=c.arms[p===6?6:g?p^1:p];for(let x=0;x<18;x++)for(let _ of[x/18,(x+1)/18])i.push(v[0]+(d[0]-v[0])*_,v[1]+(d[1]-v[1])*_-l*4*_*(1-_),v[2]+(d[2]-v[2])*_)}}}if(e.i.length){let r=new se(e.geo(),ys({roughness:0.5,metalness:0.5}));r.castShadow=!0,t.add(r)}let a=new ye;a.setAttribute("position",new Qt(i,3)),t.add(new Ws(a,_m(3422267,0.6,90,700)))}var H_=42,G_=150,Ef=new Si,Am=new Te,Gc=new Xn(new st,6);function Rm(t,e,n,i){let s=e.material({moving:i}),a=e.kinds.map((r,o)=>[...r.lod,r.lod[2]].map((f,h)=>{let c=Math.max(1,h===0?Math.min(n[o],40):h===1?Math.min(n[o],260):n[o]),u=new ye;for(let p in f.attributes)u.setAttribute(p,f.attributes[p]);u.setIndex(f.index),u.boundingSphere=f.boundingSphere;let l=new wn(u,s,c);l.instanceColor=new Zi(new Float32Array(c*3),3);let g=null;if(i)g=new Zi(new Float32Array(c*4),4),g.setUsage(za),u.setAttribute("iA",g);return l.instanceMatrix.setUsage(za),l.castShadow=h<3,l.receiveShadow=!0,l.frustumCulled=!1,l.visible=!1,t.add(l),{m:l,ia:g,n:0,cap:c}}));return{sets:a,begin(r,o){for(let f of a)for(let h of f)h.n=0;r.updateMatrixWorld(),Am.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ef.setFromProjectionMatrix(Am),this.e=r.position,this.w=o,this.z=46/Math.max(20,r.fov)},put(r,o,f,h,c,u,l,g,p,v,d,m){let x=this.e,_=Math.hypot(o-x.x,f-x.y,h-x.z);if(_>45){if(Gc.center.set(o,f+1,h),Gc.radius=6+this.w,!Ef.intersectsSphere(Gc))return}let y=_/this.z,w=y<H_?0:y<G_?1:y<330?2:3,C=a[r][w];while(C.n>=C.cap&&w<3)C=a[r][++w];if(C.n>=C.cap)return;let b=C.n++,A=C.m.instanceMatrix.array,I=C.m.instanceColor.array;for(let k=0;k<16;k++)A[b*16+k]=c[u+k];if(I[b*3]=l[g],I[b*3+1]=l[g+1],I[b*3+2]=l[g+2],C.ia){let k=C.ia.array;k[b*4]=p,k[b*4+1]=v,k[b*4+2]=d,k[b*4+3]=m}},end(){for(let r of a)for(let o of r){if(o.m.visible=o.n>0,o.m.count=o.n,!o.n)continue;for(let[f,h]of[[o.m.instanceMatrix,16],[o.m.instanceColor,3],[o.ia,4]])if(f)f.clearUpdateRanges(),f.addUpdateRange(0,o.n*h),f.needsUpdate=!0}},hide(){for(let r of a)for(let o of r)o.m.visible=!1}}}var to=(t,e)=>t.kinds.map((n,i)=>[n,i]).filter(([n])=>n.use===e).map(([,n])=>n),Wc=(t)=>({keiwagon:3.2,keiold:1.4,minivan:2.2,bigvan:1,hatch:2.4,liftback:2.2,suv:2,van:0.9})[t.name]??1,Vc=(()=>{let t,e=16,n=(s,a)=>s*4096+a,i=(s)=>Math.floor(s/16)+2048;return(s,a)=>{if(!t){t=new Map;for(let o of Y.map.roads)if(Tf[o.t]&&!o.b)for(let f=1;f<o.p.length;f++){let h=o.p[f-1],c=o.p[f];for(let u=i(Math.min(h[0],c[0])-8);u<=i(Math.max(h[0],c[0])+8);u++)for(let l=i(Math.min(h[1],c[1])-8);l<=i(Math.max(h[1],c[1])+8);l++){let g=n(u,l);t.has(g)?t.get(g).push([h,c]):t.set(g,[[h,c]])}}}let r=9;for(let[o,f]of t.get(n(i(s),i(a)))||[]){let h=f[0]-o[0],c=f[1]-o[1],u=Et(((s-o[0])*h+(a-o[1])*c)/(h*h+c*c||1),0,1);r=Math.min(r,Math.hypot(o[0]+h*u-s,o[1]+c*u-a))}return r}})();function Cm(t,e,n){let i=(_,y,w)=>{let C=Math.cos(w),b=Math.sin(w);for(let A of[-2.1,0,2.1])for(let I of[-0.84,0.84])if(Y.inRoad(_+A*C-I*b,y+A*b+I*C)||Vc(_+A*C-I*b,y+A*b+I*C)<1.6)return!0;return!1},s=to(e,"car"),a=s.reduce((_,y)=>_+Wc(e.kinds[y]),0),r=e.kinds.findIndex((_)=>_.use==="truck"&&_.len<5.2),o=qe(9),f=new Be,h=[],c=e.kinds.map(()=>0);Y.parkedAt=[];for(let _ of Y.cars){let[y,w,C,b,A,I]=_,k=Y.hit(y,w);if(y>272&&y<402&&w>-312&&w<-182)continue;if(k&&!["deck","mall"].includes(k.kind))continue;if(!k&&i(y,w,C*Math.PI/180))continue;let P=o()*a,N=s[0];for(let j of s)if(P-=Wc(e.kinds[j]),P<0){N=j;break}if(r>=0&&o()<0.02)N=r;let D=e.kinds[N];c[N]++;let z=Vr(b,A,I),E=Math.max(...z),T=Math.min(...z),M=E?(E-T)/E:0,S;if(M<0.35){let j=(z[0]+z[1]+z[2])/3,et=o();S=j>0.42?et<0.8?[0.74,0.74,0.73]:[0.6,0.6,0.57]:j>0.16?et<0.6?[0.36,0.37,0.39]:[0.17,0.18,0.2]:et<0.75?[0.012,0.013,0.016]:[0.05,0.055,0.07]}else S=z.map((j)=>Et(j*1.05,0.008,0.62));let R=C*Math.PI/180,L=-R+(o()<0.3?Math.PI:0)+(o()-0.5)*0.03,F=Math.cos(L),B=Math.sin(L),U=D.len*0.3,V=D.wid*0.4,W=(j,et)=>vn(y+j*F+et*B,w-j*B+et*F),X=k?null:[W(U,-V),W(U,V),W(-U,-V),W(-U,V)];if(f.position.set(y,k?k.top-0.62:(X[0]+X[1]+X[2]+X[3])/4+0.005,w),f.rotation.set(k?0:Math.atan2(X[0]+X[2]-X[1]-X[3],4*V),L,k?0:Math.atan2(X[0]+X[1]-X[2]-X[3],4*U),"YZX"),f.updateMatrix(),h.push({k:N,x:y,y:f.position.y,z:w,m:f.matrix.toArray(),c:S}),!k)Y.parkedAt.push([y,w,R,D.len/2-0.08,D.wid/2-0.02])}let u=Rm(t,e,c,!1),l=h.length,g=new Float32Array(l*16),p=new Float32Array(l*3);h.forEach((_,y)=>{g.set(_.m,y*16),p.set(_.c,y*3)});let v=new st(1e9,0,0),d=new Jn,m=0;Y.parkedCount=l;let x={on:!0,L:h,F:u};return x.update=(_)=>{if(!x.on){u.hide(),v.x=1e9;return}let y=_.position.y<30?1.2:_.position.y*0.06;if(v.distanceTo(_.position)<y&&d.angleTo(_.quaternion)<0.05&&Math.abs(m-_.fov)<1)return;v.copy(_.position),d.copy(_.quaternion),m=_.fov,u.begin(_,10+y);let w=_.position;for(let C=0;C<l;C++){let b=h[C];if(Math.hypot(b.x-w.x,b.y-w.y,b.z-w.z)>(n?620:1000))continue;u.put(b.k,b.x,b.y,b.z,g,C*16,p,C*3)}u.end()},x}var Tf={trunk:5,motorway:9,motorway_link:2,trunk_link:3,secondary:4,tertiary:3.2,tertiary_link:2,unclassified:1.4,residential:0.5},W_={trunk:15,motorway:21,motorway_link:12,trunk_link:11,secondary:13,tertiary:11.5,tertiary_link:9,unclassified:9,residential:6.5};function V_(){let t=(c)=>Math.round(c[0]*2)+","+Math.round(c[1]*2),e=new Map,n=Y.map.roads.filter((c)=>Tf[c.t]&&c.p.length>1);for(let c of n)c.p.forEach((u,l)=>{let g=t(u);e.set(g,(e.get(g)||0)+(l===0||l===c.p.length-1?2:1))});let i=[],s=new Map,a=Y.map.signals,r=(c,u,l)=>{let g=u.m&&(l?u.m.b:u.m.f),p=g?g.length:Math.max(1,u.o?u.l||1:Math.max(1,Math.round((u.l||(u.w>11?4:2))/2))),v=g?(k)=>l?g[Math.min(k,p-1)]:-g[Math.min(k,p-1)]:(k)=>u.o?(p===1?0:(p-1)/2-k)*3.2:u.w<5?u.w*0.22:(p-k-0.5)*Math.min(3.2,u.w/2/p),d=c.map((k)=>[k[0],k[1],u.b?k[2]+0.14:ie(k[0],k[1])+0.03]),m=[0];for(let k=1;k<d.length;k++)m.push(m[k-1]+Math.hypot(d[k][0]-d[k-1][0],d[k][1]-d[k-1][1]));let x=m.at(-1);if(x<0.5)return;let _=d.at(-2),y=d.at(-1),w=d[0],C=d[1],b=Math.hypot(y[0]-_[0],y[1]-_[1])||1,A=Math.hypot(C[0]-w[0],C[1]-w[1])||1,I={p:d,S:m,L:x,r:u,lanes:p,off:v,w:Tf[u.t],v:W_[u.t],k0:t(c[0]),k1:t(c.at(-1)),od:[(y[0]-_[0])/b,(y[1]-_[1])/b],id:[(C[0]-w[0])/A,(C[1]-w[1])/A],cars:[]};if(x>24){if(o(y))I.sig=Math.abs(I.od[0])>Math.abs(I.od[1])?0:1}if(I.trim0=Math.min(6,x*0.3),I.trim1=Math.min(I.sig!==void 0?9:6,x*0.3),i.push(I),!s.has(I.k0))s.set(I.k0,[]);s.get(I.k0).push(I)},o=(c)=>a.find((u)=>Math.hypot(u[0]-c[0],u[1]-c[1])<16&&!Y.street.stops.some((l)=>l[3]&&Math.hypot(l[0]-u[0],l[1]-u[1])<34));for(let c of n){let u=0;for(let l=1;l<c.p.length;l++)if(l===c.p.length-1||e.get(t(c.p[l]))>1){let g=c.p.slice(u,l+1);if(r(g,c),!c.o)r(g.slice().reverse(),c,!0);u=l}}K_(i),q_(i);let f=(c)=>Math.max(...Array.from({length:c.lanes},(u,l)=>Math.abs(c.off(l))))+1.6,h=new Map;for(let c of i)for(let u of[c.k0,c.k1])h.has(u)?h.get(u).push(c):h.set(u,[c]);for(let c of i)for(let[u,l,g]of[[c.k0,c.id,"trim0"],[c.k1,c.od,"trim1"]]){let p=0;for(let d of h.get(u)){if(d.r===c.r)continue;let m=d.k0===u?d.id:d.od;if(Math.abs(m[0]*l[1]-m[1]*l[0])>0.45)p=Math.max(p,f(d))}let v=Math.max(c[g],Math.min(p?p+3.6:0,c.L*0.42));if(g==="trim1"){for(let d of[c.stop,c.halt])if(d!==void 0)v=Math.max(Math.min(c[g],v),Math.min(v,c.L-d-1))}c[g]=v}return{E:i,from:s}}function q_(t){let n=new Map,i=(s,a)=>Math.floor(s/30)+","+Math.floor(a/30);for(let s of t)for(let a=1;a<s.p.length;a++){let r=s.p[a-1],o=s.p[a];for(let f=Math.floor((Math.min(r[0],o[0])-9)/30);f<=Math.floor((Math.max(r[0],o[0])+9)/30);f++)for(let h=Math.floor((Math.min(r[1],o[1])-9)/30);h<=Math.floor((Math.max(r[1],o[1])+9)/30);h++){let c=f+","+h;n.has(c)?n.get(c).push([s,a]):n.set(c,[[s,a]])}}for(let[s,a,r,o]of Y.street.stops){let f=Math.cos(r),h=Math.sin(r),c=1e9,u=null;for(let[l,g]of n.get(i(s,a))||[]){let p=l.p[g-1],v=l.p[g],d=l.S[g]-l.S[g-1]||1,m=(v[0]-p[0])/d,x=(v[1]-p[1])/d;if(m*f+x*h<0.8||l.r.b)continue;let _=(s-p[0])*m+(a-p[1])*x,y=Math.abs((s-p[0])*x-(a-p[1])*m);if(_<-1||_>d+1||y>8)continue;let w=9;for(let C=0;C<l.lanes;C++)w=Math.min(w,Math.abs((s-p[0])*x-(a-p[1])*m-l.off(C)));if(w<c&&w<4.5)c=w,u=[l,l.S[g-1]+_]}if(u){let[l,g]=u;if(o)l.sig=Math.abs(f)>Math.abs(h)?0:1,l.stop=g;else l.halt=g}}for(let s of Y.zebra0=Y.walks.e.filter((a)=>a[0]===1).map((a)=>({p:a[5],busy:0,eta:9}))){let[a,r,o,f]=[s.p[0],s.p[1],s.p.at(-2),s.p.at(-1)],h=new Set;for(let[c,u]of n.get(i((a+o)/2,(r+f)/2))||[]){let l=c.p[u-1],g=c.p[u],p=g[0]-l[0],v=g[1]-l[1],d=o-a,m=f-r,x=p*m-v*d;if(Math.abs(x)<0.000001||c.r.b)continue;let _=((a-l[0])*m-(r-l[1])*d)/x,y=((a-l[0])*v-(r-l[1])*p)/x;if(_<0||_>1||y<-0.1||y>1.1||h.has(c))continue;h.add(c),(c.zeb||=[]).push([c.S[u-1]+_*(c.S[u]-c.S[u-1]),s])}}}var X_=(t,e,n)=>{let i=t.fix&&t.fix[n];if(!i)return 0;let s=Et(e/4,0,i.length-1.001),a=s|0;return i[a]+(i[a+1]-i[a])*(s-a)};function K_(t){for(let e of t){if(e.r.b||e.L<8)continue;let n=Math.ceil(e.L/4)+1;for(let i=0;i<e.lanes;i++){let s=e.off(i),a=null,r=1;for(let o=0;o<n;o++){let f=Math.min(e.L,o*4);while(r<e.S.length-1&&e.S[r]<f)r++;let h=e.p[r-1],c=e.p[r],u=e.S[r]-e.S[r-1]||1,l=(f-e.S[r-1])/u,g=(c[0]-h[0])/u,p=(c[1]-h[1])/u,v=h[0]+(c[0]-h[0])*l,d=h[1]+(c[1]-h[1])*l,m=(x)=>Y.inRoad(v+p*(x-1),d-g*(x-1))&&Y.inRoad(v+p*(x+1),d-g*(x+1));if(m(s))continue;for(let x=0.3;x<3.4;x+=0.3){let _=m(s+x)?x:m(s-x)?-x:0;if(_){(a||=new Float32Array(n))[o]=_;break}}}if(a){for(let o=0;o<2;o++){let f=a.slice();for(let h=0;h<n;h++){let c=0;for(let u=-1;u<2;u++){let l=f[Et(h+u,0,n-1)];if(Math.abs(l)>Math.abs(c))c=l}a[h]=o?(f[Math.max(0,h-1)]+f[h]*2+f[Math.min(n-1,h+1)])/4:c}}(e.fix||=[])[i]=a}}}}var ia=(t,e,n,i)=>{let s=1,a=t.S;while(s<a.length-1&&a[s]<e)s++;let r=t.p[s-1],o=t.p[s],f=a[s]-a[s-1]||1,h=Et((e-a[s-1])/f,0,1),c=(o[0]-r[0])/f,u=(o[1]-r[1])/f,l=t.off(n)+X_(t,e,n);return i[0]=r[0]+(o[0]-r[0])*h+u*l,i[1]=r[2]+(o[2]-r[2])*h,i[2]=r[1]+(o[1]-r[1])*h-c*l,i[3]=c,i[4]=u,i};function Pm(t,e,n=420){let{E:i,from:s}=V_(),a=qe(21),r=i.filter((E)=>E.w>=1.4&&E.L>20),o=r.reduce((E,T)=>E+T.L*T.w,0),f=()=>{let E=a()*o;for(let T of r)if(E-=T.L*T.w,E<0)return T;return r[0]},h=(E)=>{let T=(s.get(E.k1)||[]).filter((L)=>!(L.k1===E.k0&&L.r===E.r));if(!T.length)return null;let M=0,S=T.map((L)=>{let F=L.id[0]*E.od[0]+L.id[1]*E.od[1],B=F<-0.55?0.001:(0.12+(F+1)*0.5)**2.5*L.w;return M+=B,B}),R=a()*M;for(let L=0;L<T.length;L++)if(R-=S[L],R<=0)return T[L];return T.at(-1)},c=e.kinds,u=c.map((E)=>E.len),l=c.map((E)=>E.wid/2+0.02),g={car:to(e,"car"),taxi:to(e,"taxi"),truck:to(e,"truck"),bus:to(e,"bus")},p=g.car.reduce((E,T)=>E+Wc(c[T]),0),v=new $t,d=[],m=c.map(()=>0),x=new Be,_=new Float32Array(n*3);for(let E=0;E<n;E++){let T=a(),M=f(),S;if(T<0.05&&g.taxi.length)S=g.taxi[0];else if(T<0.15&&g.truck.length)S=g.truck[a()*g.truck.length|0];else if(T<0.175&&g.bus.length){S=g.bus[0];for(let F=0;F<8&&(M.r.w<7||/motorway/.test(M.r.t));F++)M=f()}else{let F=a()*p;S=g.car[0];for(let B of g.car)if(F-=Wc(c[B]),F<0){S=B;break}}let R=c[S].paints||[16777215],L=R[a()*R.length|0];if(v.set(Array.isArray(L)?16777215:L),Array.isArray(L))v.setRGB(...L);v.toArray(_,E*3),m[S]++,d.push({k:S,id:E,e:M,s:a()*M.L,lane:a()*M.lanes|0,v:M.v*0.7,n:h(M),con:0,vf:0.85+a()*0.3,sd:a(),roll:0,st:0,br:0,dg:0,dodge:0,wt:0,hd:0,h:0,x:0,z:0,py:0})}let y=Rm(t,e,m,!0),w=new Float32Array(n*16),C=[],b=[],A=[],I=[],k={on:!0,cars:d,E:i,ob:null,F:y,half:c.map((E)=>E.len/2-0.05),wid:c.map((E)=>E.wid/2)},P=(E,T)=>{let M=k.ob,S=M.x-E.x,R=M.z-E.z;if(!(Math.abs(S)+Math.abs(R)<60)||Math.abs(M.y-E.py)>3)return E.dodge=E.wt=0,null;let L=Math.cos(E.h),F=Math.sin(E.h),B=S*L-R*F,U=S*F+R*L,V=Math.abs(Math.cos(M.h-E.h)),W=Math.abs(Math.sin(M.h-E.h)),X=V*M.hl+W*M.hw+u[E.k]/2,j=V*M.hw+W*M.hl+l[E.k]+0.25;if(E.dodge)if(B<-X-1.5||Math.abs(M.v)>1.5)E.dodge=0;else return[1e9,0,3];if(B<0||B-X>45||Math.abs(U)>j)return E.wt=0,null;if(E.wt=E.v<0.5&&Math.abs(M.v)<0.3&&B-X<8?E.wt+T:0,E.wt>2.5){let et=E.dg+U+j+0.15;if(et<4.6&&!d.some((gt)=>{if(gt===E||Math.cos(gt.h-E.h)>-0.3)return!1;let ct=gt.x-E.x,tt=gt.z-E.z,K=ct*L-tt*F;return K>0&&K<40&&Math.abs(ct*F+tt*L-et)<2.4}))E.dodge=et;else E.wt=1.5}return[Math.max(0.01,B-X),M.v*Math.cos(M.h-E.h),1e9]},N=(E)=>{let T=E.e;if(E.con){let M=Et(E.con/E.cl,0,1),S=1-M,R=(gt,ct,tt)=>ct*ct*ct*E.P[tt]+3*ct*ct*gt*E.A[tt]+3*ct*gt*gt*E.B[tt]+gt*gt*gt*E.Q[tt],L=R(M,S,0),F=R(M,S,1),B=R(M,S,2),U=0.02,V=Math.min(1,M+0.02),W=V-0.02,X=R(V,1-V,0)-R(W,1-W,0),j=R(V,1-V,2)-R(W,1-W,2),et=R(V,1-V,1)-R(W,1-W,1);E.x=L,E.py=F,E.z=B,E.h=Math.atan2(-j,X),E.pi=Math.atan2(et,Math.hypot(X,j)||1)}else{let M=u[E.k]*0.3,S=E.h;ia(T,E.s+M,E.lane,C),ia(T,E.s-M,E.lane,b);let R=C[0]-b[0],L=C[2]-b[2];if(E.x=(C[0]+b[0])/2,E.py=(C[1]+b[1])/2,E.z=(C[2]+b[2])/2,Math.hypot(R,L)>0.3)E.h=Math.atan2(-L,R),E.pi=Math.atan2(C[1]-b[1],Math.hypot(R,L));else E.h=Math.atan2(-C[4],C[3]),E.pi=0}if(E.dg)E.x+=Math.sin(E.h)*E.dg,E.z+=Math.cos(E.h)*E.dg;x.position.set(E.x,E.py,E.z),x.rotation.set(0,E.h-(E.tw||0),E.pi,"YZX"),x.updateMatrix(),x.matrix.toArray(w,E.id*16)},D=0,z=(E,T)=>{D+=E;let M=T.position,S=M.y-ie(M.x,M.z);if(D<0.2||S>350)return;D=0;let R=0,L=[];for(let F of d){if(F.con||F.x===void 0)continue;let B=Math.hypot(F.x-M.x,F.z-M.z);if(B<600)R++;else if(B>800)L.push(F)}for(let F=0;F<4&&R<n*0.34&&L.length;F++)for(let B=0;B<8;B++){let U=L[a()*L.length|0],V=f(),W=V.L*(0.1+a()*0.7);if(c[U.k].use==="bus"&&(V.r.w<7||/motorway/.test(V.r.t)))continue;let X=a()*V.lanes|0;ia(V,W,X,C);let j=Math.hypot(C[0]-M.x,C[2]-M.z);if(j<90||j>620||V.cars.some((gt)=>gt.lane===X&&Math.abs(gt.s-W)<16))continue;if(j<420&&Ef.containsPoint(Gc.center.set(C[0],C[1]+1,C[2])))continue;let et=V.cars.find((gt)=>gt.lane===X);U.e=V,U.s=W,U.lane=X,U.v=Math.min(V.v*0.7,et?et.v:99),U.n=h(V),U.dg=U.dodge=U.wt=U.hd=0,U.ok=null,V.cars.push(U),L.splice(L.indexOf(U),1),R++;break}};return k.update=(E,T,M)=>{if(!k.on){y.hide();return}for(let S of Y.zebra||[])S.eta=9;z(E,M),E=Math.min(E,0.1);for(let S of i)S.cars.length=0;for(let S of d)if(!S.con)S.e.cars.push(S);for(let S of i)if(S.cars.length>1)S.cars.sort((R,L)=>L.s-R.s);for(let S of d){let R=S.e,L=1e9,F=0;if(!S.con){for(let nt of R.cars)if(nt!==S&&nt.lane===S.lane&&nt.s>S.s){let dt=nt.s-S.s-(u[nt.k]+u[S.k])/2;if(dt<L)L=dt,F=nt.v}let tt=R.L-R.trim1-S.s,K=u[S.k]/2,rt=(nt)=>{let dt=Math.max(0.01,nt-K+1.5);if(dt<L)L=dt,F=0};if(R.stop!==void 0){let nt=R.stop-S.s,dt=Y.phase(R.sig,T);if(nt-K>-1.2&&dt>0&&!(dt===1&&nt-K<S.v*1.4))rt(nt-0.4)}if(R.halt!==void 0&&S.ok!==R){let nt=R.halt-S.s-K;if(nt<-2)S.ok=R;else if(rt(nt+K-0.3),S.v<0.25&&nt<1.6){if(S.hd+=E,S.hd>0.9+S.sd)S.ok=R,S.hd=0}}if(R.zeb)for(let[nt,dt]of R.zeb){let wt=nt-S.s-K-2.6;if(wt<-3.4||wt>40)continue;if(dt.eta=Math.min(dt.eta,wt<0?S.v>0.5?0:9:Math.max(0,wt)/Math.max(S.v,0.4)),dt.busy>0&&wt>-0.6&&(wt>S.v*S.v/9||S.v<1))rt(wt+K)}if(R.stop===void 0&&R.sig!==void 0&&Y.phase(R.sig,T)>0&&tt>-1&&tt-u[S.k]/2<L){if(!(Y.phase(R.sig,T)===1&&tt<S.v*1.4))L=Math.max(0.01,tt-u[S.k]/2+1.6),F=0}if(S.n&&L>1e8){for(let nt of S.n.cars)if(nt.lane===Math.min(S.lane,S.n.lanes-1)){let dt=tt+R.trim1+nt.s-(u[nt.k]+u[S.k])/2;if(dt<L&&dt>-2)L=dt,F=nt.v}}}let B=R.v*S.vf;if(k.ob&&S.x!==void 0){let tt=P(S,E);if(tt){if(tt[0]<L)L=tt[0],F=tt[1];B=Math.min(B,tt[2])}let K=Et(S.dodge-S.dg,-S.v*E,S.v*E);S.dg=Math.abs(S.dodge-S.dg)<0.004?S.dodge:S.dg+K,S.tw=Ot(S.tw||0,Math.atan(K/Math.max(0.02,S.v*E))*0.6,1-Math.exp(-E*5))}if(S.n){let tt=1-(S.n.id[0]*R.od[0]+S.n.id[1]*R.od[1]),K=S.con?0:R.L-R.trim1-S.s;if(tt>0.15){let rt=tt>0.7?4.2:7.5;B=Math.min(B,Math.sqrt(rt*rt+4.4*Math.max(0,K)))}}let U=2.2,V=S.v-F,W=U+Math.max(0,S.v*1.25+S.v*V/(2*Math.sqrt(4.16))),X=1.7*(1-(S.v/B)**4-(L<1e8?(W/Math.max(L,0.4))**2:0));X=Et(X,-7,1.8),S.v=Math.max(0,S.v+X*E);let j=S.v*E,et=S.h;if(S.br=Ot(S.br,X<-0.35||S.v<0.15?1:0,1-Math.exp(-E*14)),S.roll=(S.roll+j/c[S.k].tire)%6.28318,S.con){if(S.con+=j,S.con>=S.cl){let tt=S.con-S.cl;S.e=S.ne,S.lane=S.nl,S.s=S.e.trim0+tt,S.con=0,S.n=h(S.e)}}else if(S.s+=j,S.s>=R.L-R.trim1){let tt=S.n;if(!tt){let K=f();S.e=K,S.s=a()*K.L*0.5,S.lane=a()*K.lanes|0,S.n=h(K)}else{let K=Math.min(S.lane,tt.lanes-1);ia(R,R.L-R.trim1,S.lane,A),ia(tt,tt.trim0,K,I);let rt=Math.hypot(A[0]-I[0],A[2]-I[2]),nt=rt*0.38;S.P=[A[0],A[1],A[2]],S.Q=[I[0],I[1],I[2]],S.A=[A[0]+A[3]*nt,A[1],A[2]+A[4]*nt],S.B=[I[0]-I[3]*nt,I[1],I[2]-I[4]*nt],S.cl=Math.max(0.5,rt*1.06),S.con=0.001,S.ne=tt,S.nl=K}}N(S);let gt=Math.atan2(Math.sin(S.h-et),Math.cos(S.h-et)),ct=c[S.k];if(j>0.004)S.st=Ot(S.st,Et(Math.atan(gt/j*(ct.axles[1]-ct.axles[0])),-0.6,0.6),1-Math.exp(-E*6))}y.begin(M,2);for(let S of d)y.put(S.k,S.x,S.py,S.z,w,S.id*16,_,S.id*3,S.roll,S.st,S.br,S.sd);y.end()},k}var Rf=["folk.bin","folk.webp","folk_n.webp"],Qn=(t,e=0)=>{let n=Math.imul(t+1,2654435761)^Math.imul(e+7,2246822507);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296},$a=[4150384,2898512,5599375,2303790,7309216,4869458],j_=[2830136,4933184,9075296,3356220,5988195],Qa=[1512207,1183501,1906193,986638],sa=[1512207,2759698,3810839,1183501,2365457],Y_=[1776672,2303534,2830143,4864556,5988195,4147773],qc=[14274749,2763568,9071178,7043718,12166540,10107700],J_=[10231586,7316425,13203596,5913126,9075368],Lm=[10360604,10360604,9376537,2303274],Af={suit:{w:9,t:[2106415,2829619,1776672,3882823,2501693,4869978],b:0,h:Qa,x:[2899814,7021616,3951172,5922674,8022597],a:[0.25,0,0.5,0,0,0.35,0.2],z:[0.96,1.04]},suit50:{w:7,t:[3487549,2303534,4867907,2040360],b:0,h:[2828583,4868166,1710102,6973284],x:[5974579,2833500,8223346,4018504],a:[0,0,0.7,0,0,0.5,0.15],z:[0.95,1.02]},student_m:{w:8,t:[15790576,15330802],b:[1776932,2369068,2107450],h:Qa,x:[1842724,2371658,2829099],a:[0.75,0,0,0,0,0.25,0.1],z:[0.94,1.04]},shirt:{w:8,t:[11124952,15263972,6124432,8227448,3424346,13221030,9413530,14208992,7036758],b:j_,h:Qa,x:[3813160,2237739],a:[0.3,0.3,0,0,0,0.35,0.15],z:[0.95,1.04]},tee:{w:7,t:[2500653,15131870,4478571,8096370,11880511,10134443,3099198,13677674,6967135,3820152],b:$a,h:sa,x:[2303274,5003849,3490652],a:[0.35,0.3,0,0.25,0,0,0],z:[0.96,1.04]},henley:{w:9,t:[10360604,10360604,9376537,3360607,9146258],b:$a,h:sa,x:[10360604],a:[0.25,0,0,0.25,0.5,0,0],c:Lm,z:[0.95,1.05]},elder_m:{w:6,t:[11770482,8157800,10197650,6187890,9072472,5069386,12892058],b:[4932152,5593180,3816772],h:[10525846,9078658,12236464],x:[5003848,7031364,5201267],a:[0,0.35,0,0.5,0,0.4,0.2],c:[4934210,3093568,8023126,3815996],z:[0.96,1.04]},jogger:{w:3,t:[3108784,2369067,14080733,13193263],b:[2105894,2831175],h:Qa,x:[2236962],a:[0,0,0,0.4],c:[1776672,14080733,2831175],z:[0.96,1.04]},office_f:{w:8,t:[2764088,5591631,9142392,2368811,7172736,4147807,10721936],b:0,h:sa,x:[15328992,14673388,15721436],a:[0,0.75,0,0,0,0,0.25],c:qc,z:[0.95,1.05]},tee_f:{w:9,t:[10360604,15328991,10335172,10360604,13088678,6057820,14203316,3817810,13621449],b:$a,h:sa,x:[10360604],a:[0,0.55,0,0,0.45,0,0.1],c:Lm,z:[0.95,1.05]},cardigan:{w:9,t:[9208436,3817810,12168087,7101016,10199963,13222840,8014408,6255720,10128032],b:[2368810,3814960,2830656],h:sa,x:[13616306,7032120,2895411],a:[0,0.55,0.3,0,0,0,0.25],c:qc,z:[0.95,1.05]},knit:{w:9,t:[13616564,10850182,8226708,12101002,5984085,9064266,4477535,14933200,7305823],b:$a,h:sa,x:[2763309,14867924],a:[0,0.6,0.25,0,0,0.3,0.2],c:qc,z:[0.95,1.05]},student_f:{w:8,t:[14275524,2765128,13222060],b:[2568266,3816772,2238520],h:Qa,x:[1842724,2371658],a:[0.75,0,0,0,0,0,0.15],z:[0.95,1.04]},elder_f:{w:6,t:[8088184,9207664,6055024,9729146,11113084,5200472,10129320,12167586,5588570],b:[3486522,4867647,3093565],h:[9275780,7301991,4867395],x:[13617339,12166570],a:[0,0,0.5,0.5,0,0,0.25],c:qc,z:[0.95,1.04]},boy:{w:5,t:[3104655,9411234,4156239,11553333,2831173,14210248,13081146],b:$a,h:Qa,x:[1513499,1911628],a:[0.6,0,0,0.35],c:[1447706,1911634,5913126,3099198],z:[0.86,1.06]},girl:{w:5,t:[13208218,9415108,14207375,10849461,14605010,8366234,13201503],b:$a,h:sa,x:[15526114,14472136,13226972],a:[0.6,0,0,0.3],c:J_,z:[0.86,1.08]}};function Z_(t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(o)=>new Uint8Array(t,4+e+o[0],o[1]),s=(o,f,h)=>{let c=new Uint8Array(f*h);return zn.decodeVertexBuffer(c,f,h,i(o)),c.buffer},a=(o)=>{let f=new Uint32Array(o[2]);return zn.decodeIndexBuffer(new Uint8Array(f.buffer),o[2],4,i(o)),new Ae(new Uint16Array(f),1)},r=([o,f,h,c,u],l,g)=>{let p=new Uint16Array(s(f,o,8)),v=new Int8Array(s(h,o,4)),d=new Uint8Array(s(u,o,8)),m=new Float32Array(o*3),x=new Uint8Array(o*4);for(let w=0;w<o;w++){for(let b=0;b<3;b++)m[w*3+b]=l.lo[b]+p[w*4+b]*l.sc;let C=p[w*4+3];x.set([C&3,C>>2&1,C>>3,v[w*4+3]],w*4),v[w*4+3]=0}let _={position:new Ae(m,3),normal:new Ae(v,4,!0),aK:new Ae(x,4)},y=new Nr(d,8);if(_.aI=new ms(y,3,0),_.aW=new ms(y,2,4,!0),g)_.aC=new Ae(new Uint8Array(s(c,o,4)),4,!0);else _.uv=new Ae(new Uint16Array(s(c,o,4)),2,!0);return _};return{par:n.par,v:n.v.map((o)=>{let f=r(o.a,o),h=r(o.f,o,!0),c=o.nw*o.st.length+o.ni;return{...o,geo:[[f,a(o.i[0])],[f,a(o.i[1])],[h,a(o.fi)]],J:o.J.map((u)=>u/1e4),Q:new Int16Array(s(o.q,c*n.par.length,8)),X:new Int16Array(s(o.x,c,8)),F:c}})}}function $_({par:t,v:e}){let n=t.length,i=e.reduce((l,g)=>l+g.F+g.st.length+1,0),s=n*3,a=new Uint16Array(s*i*4),r=Va.toHalfFloat,o=new Float32Array(n*9),f=new Float32Array(n*3),h=0,c=(l,g)=>{for(let p=0;p<n;p++){let v=(p*l.F+g)*4,d=1/Math.hypot(l.Q[v],l.Q[v+1],l.Q[v+2],l.Q[v+3]),m=l.Q[v]*d,x=l.Q[v+1]*d,_=l.Q[v+2]*d,y=l.Q[v+3]*d;o.set([1-2*(x*x+_*_),2*(m*x-_*y),2*(m*_+x*y),2*(m*x+_*y),1-2*(m*m+_*_),2*(x*_-m*y),2*(m*_-x*y),2*(x*_+m*y),1-2*(m*m+x*x)],p*9);let w=t[p];for(let C=0;C<3;C++)f[p*3+C]=w<0?l.X[g*4+C]/16384:f[w*3+C]+o[w*9+C*3]*(l.J[p*3]-l.J[w*3])+o[w*9+C*3+1]*(l.J[p*3+1]-l.J[w*3+1])+o[w*9+C*3+2]*(l.J[p*3+2]-l.J[w*3+2]);for(let C=0;C<3;C++){let b=p*9+C*3,A=f[p*3+C]-o[b]*l.J[p*3]-o[b+1]*l.J[p*3+1]-o[b+2]*l.J[p*3+2],I=(h*s+p*3+C)*4;a[I]=r(o[b]),a[I+1]=r(o[b+1]),a[I+2]=r(o[b+2]),a[I+3]=r(A)}}h++};for(let l of e){l.rw=l.st.map((g,p)=>{let v=h;for(let d=0;d<=l.nw;d++)c(l,p*l.nw+d%l.nw);return v}),l.ri=h;for(let g=0;g<=l.ni;g++)c(l,l.nw*l.st.length+g%l.ni)}let u=new Kn(a,s,i,an,Fn);return u.minFilter=u.magFilter=rn,u.needsUpdate=!0,u}var Q_=`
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
vec3 fkNor(vec3 n){return fkTurn(vec3(dot(fkA.xyz,n),dot(fkB.xyz,n),dot(fkC.xyz,n)));}`,ty="varying vec4 vTint;varying vec3 vSkin;varying vec2 vKR;varying float vHair;",ey="float al=1.;if(vKR.x>.5){vec2 fz=fwidth(vMapUv)*uTex;float lo=max(0.,log2(max(fz.x,fz.y)));al=tx.a*(1.+lo*.3);al=clamp((al-.42)/max(fwidth(al),.0001)+.5,0.,1.);if(al<.02)discard;}";function ny(t,e,n,i){let s={tBone:{value:t},tWho:{value:e},uBone:{value:new Kt(1/t.image.width,1/t.image.height)},uTex:{value:new Kt(n.image.width,n.image.height)}},a=(f)=>fe[f].replaceAll("varying vec2","centroid varying vec2"),r=(f,h,c,u)=>(f.customProgramCacheKey=()=>"folk"+h,f.onBeforeCompile=(l)=>{if(Object.assign(l.uniforms,s),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+Q_+(c?"attribute vec4 aC;varying vec4 vC;":"")).replace("#include <begin_vertex>",(u?"folk();":"")+"vec3 transformed=fkPos(position);"+(c?"vC=aC;":"")),!u&&!c)l.vertexShader=l.vertexShader.replace("#include <uv_pars_vertex>",a("uv_pars_vertex")),l.fragmentShader=l.fragmentShader.replace("#include <uv_pars_fragment>",a("uv_pars_fragment"));if(!u)l.vertexShader=l.vertexShader.replace("#include <beginnormal_vertex>","folk();vec3 objectNormal=fkNor(normal);");if(l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+ty+"uniform vec2 uTex;"+(c?"varying vec4 vC;":"")),u){if(!c)l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);if(vKR.x>.5&&tx.a<.4)discard;");return}l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",(c?"vec4 tx=vec4(vC.rgb*vC.rgb,vC.a);float al=1.;":"vec4 tx=texture2D(map,vMapUv);"+ey)+"float dy=max(tx.a,step(.5,vKR.x));diffuseColor=vec4(mix(tx.rgb*vSkin,tx.rgb*4.*vTint.rgb,dy),al);").replace("#include <roughnessmap_fragment>","float roughnessFactor=vKR.y;").replace("#include <normal_fragment_begin>",fe.normal_fragment_begin.replace("gl_FrontFacing ?","gl_FrontFacing||vKR.x>.5 ?")).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
float sg=vHair*dy>.5?clamp(tx.g*tx.g*12.,.05,1.6)*(1.-.55*vKR.x):.7;material.specularColor*=sg;material.specularColorBlended*=sg;`)},f),o=()=>({roughness:1,metalness:0,side:Fe,envMapIntensity:1});return{near:r(new ve({...o(),map:n,normalMap:i,normalScale:new Kt(1,1),alphaToCoverage:!0}),"near"),far:r(new ve(o()),"far",!0),dNear:r(new Ha({map:n,side:Fe}),"dn",!1,!0),dFar:r(new Ha({side:Fe}),"df",!0,!0)}}async function Im(t,e,n=260){await zn.ready;let i=Z_(e["folk.bin"]),s=i.v,a=$_(i),r=(P,N)=>{let D=new nn(P);return D.flipY=!1,D.colorSpace=N,D.generateMipmaps=!0,D.minFilter=Sn,D.anisotropy=4,D.needsUpdate=!0,D},o=s.reduce((P,N)=>P+Af[N.n].w,0),f=new Uint8Array(n),h=new Uint8Array(n*20),c=new Float32Array(n),u=new $t,l=s.map(()=>0),g=(P,N)=>P[Math.min(P.length-1,N*P.length|0)],p=(P,N,D=0,z=P)=>{if(u.setHex(N),D)u.offsetHSL((Qn(z,30)-0.5)*0.035,(Qn(z,31)-0.5)*0.08,0);u.toArray(v);for(let E=0;E<3;E++)h[P+E]=Math.round(Math.sqrt(Math.min(1,v[E]*(1+D)))*255)},v=[0,0,0];for(let P=0;P<n;P++){let N=(P*0.61803398875+0.13)%1*o,D=0;while(D<s.length-1&&(N-=Af[s[D].n].w)>0)D++;f[P]=D,d(P,D,l[D]++)}function d(P,N,D=P){let z=Af[s[N].n],E=P*20,T=(F,B)=>(D*B+Qn(N,F))%1,M=g(z.t,T(1,0.61803)),S=z.z[0]+(z.z[1]-z.z[0])*(Qn(P,2)+Qn(P,3))/2,R=(Qn(P,4)-0.5)*0.3;c[P]=S,p(E,M,R),p(E+4,z.b?g(z.b,T(5,0.75488)):M,z.b?(Qn(P,6)-0.5)*0.3:R,z.b?E+4:E),p(E+8,g(z.h,T(7,0.56984))),p(E+12,z.x?g(z.x,T(8,0.41421)):M),h[E+3]=Math.round((S-0.75)*510),h[E+7]=Math.round((0.94+Qn(P,9)*0.14-0.85)/0.3*255);let L=(z.a||[]).reduce((F,B,U)=>F|(Qn(P,20+U)<B?1<<U:0),0);h[E+11]=L&1?L&-3:L&2?L&-5:L,h[E+15]=Math.round(Qn(P,10)*255),p(E+16,g(z.c||Y_,T(14,0.73205)),(Qn(P,15)-0.5)*0.3)}let m=new Kn(h,5,n,an,Gn);m.needsUpdate=!0;let x=ny(a,m,r(e["folk.webp"],Vn),r(e["folk_n.webp"],Wn)),_=new We;_.name="folk",t.add(_);let y=s.map((P,N)=>P.geo.map(([D,z],E)=>{let T=new Wa;for(let R in D)T.setAttribute(R,D[R]);T.setIndex(z);let M=new bc(new Float32Array(Math.max(1,l[N])*8),8);M.setUsage(za),T.setAttribute("iA",new ms(M,4,0)),T.setAttribute("iB",new ms(M,4,4)),T.instanceCount=0;let S=new se(T,E<2?x.near:x.far);return S.customDepthMaterial=E<2?x.dNear:x.dFar,S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,S.visible=!1,_.add(S),{m:S,ib:M,a:M.array,n:0}})),w=new Float32Array(n*8),C=new Uint8Array(n);for(let P=0;P<n;P++)w[P*8+5]=Qn(P,11),w[P*8+6]=Qn(P,12);let b=new Si,A=new Te,I=new Xn,k={N:n,on:!0,root:_,mats:x,tris:s.map((P)=>P.geo.map((N)=>N[1].count/3)),px:null,stat:[0,0,0],kinds:s.map((P)=>({name:P.n,sex:P.sex,height:P.h,speed:P.st.at(-1)/P.sec.at(-1),stride:P.st.at(-1)})),kindOf:(P)=>f[P],set(P,N,D,z,E,T){let M=P*8;C[P]=1,w[M]=N,w[M+1]=D,w[M+2]=z,w[M+3]=E,w[M+4]=T},hide(P){C[P]=0},stand(P,N=0){let D=P*8;w[D+4]=0,w[D+7]=1,w[D+6]=Qn(P,13+N)},update(P,N){if(_.visible=k.on,!k.on)return;P=Math.min(P,0.1);for(let T of y)for(let M of T)M.n=0;k.stat.fill(0),N.updateMatrixWorld(),b.setFromProjectionMatrix(A.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));let D=N.matrixWorld.elements,z=N.projectionMatrix.elements[5]*0.5*(k.px||innerHeight*Math.min(devicePixelRatio||1,2)),E=1-Math.exp(-P*5);for(let T=0;T<n;T++){let M=T*8,S=f[T],R=s[S],L=c[T],F=w[M+4],B=1-Math.min(1,Math.max(0,(F-0.04)/0.4));if(w[M+7]+=(B*B*(3-2*B)-w[M+7])*E,w[M+7]<0.002)w[M+7]=0;if(w[M+7]>0.998)w[M+7]=1;let U=R.st.length>1&&F>1.7?1:0;if(w[M+5]=(w[M+5]+F*P/(R.st[U]*L))%1,w[M+6]=(w[M+6]+P/R.isec)%1,!C[T])continue;let V=w[M]-D[12],W=w[M+1]+0.85-D[13],X=w[M+2]-D[14],j=z*R.h*L/Math.max(0.3,Math.hypot(V,W,X));if(j<2.2)continue;if(I.center.set(w[M],w[M+1]+0.9,w[M+2]),I.radius=4.5,!b.intersectsSphere(I))continue;let et=j>150?0:j>42?1:2,gt=y[S][et],ct=gt.n++*8,tt=gt.a;k.stat[et]++,tt[ct]=w[M],tt[ct+1]=w[M+1],tt[ct+2]=w[M+2],tt[ct+3]=w[M+3],tt[ct+4]=R.rw[U]+w[M+5]*R.nw,tt[ct+5]=R.ri+w[M+6]*R.ni,tt[ct+6]=w[M+7],tt[ct+7]=T}for(let T of y)for(let M of T)if(M.m.visible=M.n>0,M.m.geometry.instanceCount=M.n,M.n)M.ib.clearUpdateRanges(),M.ib.addUpdateRange(0,M.n*8),M.ib.needsUpdate=!0},calm(P){w[P*8+6]=0},heightOf:(P)=>s[f[P]].h*c[P],phase(P,N){w[P*8+5]=N,w[P*8+7]=0},cast(P,N,D){if(f[P]=N,d(P,N),D!==void 0)h[P*20+11]=D;m.needsUpdate=!0}};return k}var iy=[[288,440,150,5],[600,760,230,3],[-600,-420,260,1.6],[120,250,300,1.2]],tr=60;async function Dm(t,e,n){let i=await Im(t,e,n),s=qe(31),{n:a,e:r}=Y.walks,o=[],f=Array.from({length:a},()=>[]),h=[],c=[],u=(P,N,D,z,E,T)=>{let M=[0];for(let V=2;V<T.length;V+=2)M.push(M.at(-1)+Math.hypot(T[V]-T[V-2],T[V+1]-T[V-1]));let S=M.at(-1);if(S<0.05)return;let R=T.length>>2<<1,L=T[R],F=T[R+1],B=0.1;for(let V of iy)B+=V[3]*Math.exp(-((L-V[0])**2+(F-V[1])**2)/(V[2]*V[2]));let U={t:P,hd:N,hw:Math.max(0.25,D-0.35),a:z,b:E,p:T,S:M,L:S,w:B,id:o.length,x:L,z:F};o.push(U),f[z].push(U),f[E].push(U),c[z]||=[T[0],T[1]],c[E]||=[T.at(-2),T.at(-1)]};for(let P of r)u(...P);let l=a,g=new Map,p=(P,N)=>Math.floor(P/8)+","+Math.floor(N/8);c.forEach((P,N)=>{let D=p(...P);g.has(D)?g.get(D).push(N):g.set(D,[N])});let v=(P,N)=>{let D=7,z=-1;for(let M=-1;M<2;M++)for(let S=-1;S<2;S++)for(let R of g.get(p(P+M*8,N+S*8))||[]){let L=Math.hypot(c[R][0]-P,c[R][1]-N);if(L<D)D=L,z=R}if(z>=0&&D<0.6)return z;let E=l++;c[E]=[P,N],f[E]=[];let T=p(P,N);if(g.has(T)?g.get(T).push(E):g.set(T,[E]),z>=0)u(0,0,0.5,z,E,[...c[z],P,N]);return E};for(let P of Y.map.roads){if(!/footway|pedestrian|path/.test(P.t)||P.b||P.p.length<2)continue;if(P.p.filter((E)=>vn(E[0],E[1])-ie(E[0],E[1])>0.01||Y.inRoad(E[0],E[1])).length>P.p.length*0.4)continue;let D=P.p[0],z=P.p.at(-1);u(0,0,1.1,v(D[0],D[1]),v(z[0],z[1]),P.p.flatMap((E)=>[E[0],E[1]]))}let d=new Map;for(let P of o)if(!P.t){let N=new Set;for(let D=0;D<P.p.length;D+=2)N.add(Math.floor(P.p[D]/tr)+","+Math.floor(P.p[D+1]/tr));for(let D of N)d.has(D)?d.get(D).push(P):d.set(D,[P])}let m=(P,N,D)=>{let z=1;while(z<P.S.length-1&&P.S[z]<N)z++;let E=P.S[z]-P.S[z-1]||1,T=Et((N-P.S[z-1])/E,0,1),M=z*2,S=(P.p[M]-P.p[M-2])/E,R=(P.p[M+1]-P.p[M-1])/E;return D[0]=P.p[M-2]+S*E*T,D[1]=P.p[M-1]+R*E*T,D[2]=S,D[3]=R,D},x=[0,0,0,0];Y.zebra=o.filter((P)=>P.t===1).map((P)=>P.z=Y.zebra0.find((N)=>N.p===P.p));for(let P=0;P<n;P++)h.push({on:!1,v0:i.kinds[i.kindOf(P)].speed||1.3,o:(s()-0.5)*1.7,x:0,z:0,h:0,v:0,ax:0,az:0,wt:0});let _={on:!0,ob:null,folk:i,P:h,E:o,focus:null},y=9,w=[],C=0,b=0,A=0,I=(P,N)=>{let D=s()*w.w;for(let[z,E]of w){if(D-=E,D>0)continue;for(let T=0;T<4;T++){let M=s()*z.L;m(z,M,x);let S=Math.hypot(x[0]-P.x,x[1]-P.z);if(N&&S<70||Y.hit(x[0],x[1]))continue;return[z,M]}return null}return null},k=(P,N,D,z)=>{let E=I(D,z);if(!E)return;P.e=E[0],P.d=E[1],P.dir=s()<0.5?1:-1,P.on=!0,P.sit=P.e.w>1.2&&s()<0.14?8+s()*60:0,m(P.e,P.d,x);let T=P.sit?Math.sign(P.o)*0.9:P.o*P.dir;if(P.x=x[0]-x[3]*T*P.e.hw,P.z=x[1]+x[2]*T*P.e.hw,P.h=P.sit?s()*6.28:Math.atan2(-x[3]*P.dir,x[2]*P.dir),P.sit){for(let M=0;M<8;M++)if(Y.inRoad(P.x+Math.cos(M*0.785)*1.9,P.z+Math.sin(M*0.785)*1.9))P.sit=0}if(P.v=P.sit?0:P.v0,P.ax=P.az=P.wt=0,P.y=null,i.set(N,P.x,vn(P.x,P.z),P.z,P.h,P.v),P.sit)i.stand(N,1)};return _.update=(P,N,D)=>{if(i.on=_.on,!_.on){i.update(P,D);return}P=Math.min(P,0.1),y+=P;let z=D.position;if(y>0.7||Math.hypot(z.x-b,z.z-A)>60){y=0,b=z.x,A=z.z;let L=Math.max(2,z.y-ie(z.x,z.z)),F=D.matrixWorld.elements,B=Math.hypot(F[8],F[10])||1,U=L<25?45:Et(L*B/Math.max(0.12,F[9]),45,420),V=z.x-F[8]/B*U,W=z.z-F[10]/B*U,X=Et(160+L*0.9,200,420);_.focus=[V,W,X],w=[],w.w=0;let j=0,et=new Set;for(let gt=Math.floor((V-X)/tr);gt<=Math.floor((V+X)/tr);gt++)for(let ct=Math.floor((W-X)/tr);ct<=Math.floor((W+X)/tr);ct++)for(let tt of d.get(gt+","+ct)||[]){if(et.has(tt)||Math.hypot(tt.x-V,tt.z-W)>X)continue;et.add(tt);let K=tt.L*tt.w;w.push([tt,K]),w.w+=K,j+=tt.L*Math.min(0.075,0.006+0.016*tt.w)}C=Math.min(n,Math.round(j))}let[E,T,M]=_.focus,S=0,R=!_.run;_.run=!0;for(let L of Y.zebra)L.busy=0;for(let L=0;L<n;L++){let F=h[L];if(F.on&&Math.hypot(F.x-E,F.z-T)>M+60)F.on=!1,i.hide(L);if(F.on&&++S>C+12&&Math.hypot(F.x-z.x,F.z-z.z)>90)F.on=!1,i.hide(L),S--}for(let L=0,F=R?n:6;L<n&&S<C&&F>0;L++)if(!h[L].on){if(k(h[L],L,z,!R),F--,h[L].on)S++}for(let L=0;L<n;L++){let F=h[L];if(!F.on)continue;let{e:B,v0:U}=F;if(F.sit){if(F.sit-=P,U=0,F.sit<0)F.sit=0}if(B.t&&!F.sit){if((F.dir>0?F.d:B.L-F.d)<0.8){if(B.t===2){if(!((N+(B.hd?0:26))%52<13))U=0}else if(B.z.busy++,B.z.eta<3.2&&F.wt<25)U=0,F.wt+=P;let ct=_.ob;if(ct&&Math.abs(ct.v)>1&&Math.hypot(ct.x-F.x,ct.z-F.z)<22)U=0}else if(U*=1.12,B.t===1)B.z.busy++}if(F.v+=Et(U-F.v,-4*P,1.6*P),F.d+=F.dir*F.v*P,F.d>B.L||F.d<0){let gt=F.dir>0?B.b:B.a,ct=f[gt].filter((K)=>K!==B),tt=null;if(ct.length){let K=0;m(B,F.dir>0?B.L:0,x);let rt=x[2]*F.dir,nt=x[3]*F.dir,dt=ct.map((Tt)=>{let It=Tt.a===gt;m(Tt,It?0:Tt.L,x);let Nt=(x[2]*rt+x[3]*nt)*(It?1:-1),oe=(Nt<-0.7?0.05:0.4+Nt*0.4+0.3)*(Tt.t?0.8:1)*(Tt.L<25&&!Tt.t?0.8:1);return K+=oe,oe}),wt=s()*K;for(let Tt=0;Tt<ct.length;Tt++)if((wt-=dt[Tt])<=0){tt=ct[Tt];break}}if(tt)F.dir=tt.a===gt?1:-1,F.e=tt,F.d=F.dir>0?0.01:tt.L-0.01,F.wt=0;else F.dir*=-1,F.d=Et(F.d,0,B.L)}m(F.e,F.d,x);let V=F.o*F.dir*F.e.hw,W=x[0]-x[3]*V,X=x[1]+x[2]*V,j=_.ob;if(j){let gt=W-j.x,ct=X-j.z,tt=Math.cos(j.h),K=Math.sin(j.h),rt=gt*tt-ct*K,nt=gt*K+ct*tt,dt=Math.abs(gt)+Math.abs(ct)<40&&rt<j.hl+1+Math.max(0,j.v*1.3)&&rt>-j.hl-1+Math.min(0,j.v*1.3)&&Math.abs(nt)<j.hw+0.9,wt=dt?F.sd||=nt<0?-1:1:F.sd=0,Tt=dt?(j.hw+0.9)*wt-nt:0,It=1-Math.exp(-P*(dt?9:1.5));if(F.ax+=(Tt*K-F.ax)*It,F.az+=(Tt*tt-F.az)*It,W+=F.ax,X+=F.az,dt)F.x+=(W-F.x)*It,F.z+=(X-F.z)*It}if(!F.sit){let gt=1-Math.exp(-P*3.2),ct=(W-F.x)*gt,tt=(X-F.z)*gt,K=Math.hypot(ct,tt),rt=(F.v*1.35+0.02)*P,nt=K>rt?rt/K:1;F.x+=ct*nt,F.z+=tt*nt;let dt=F.v>0.15?Math.atan2(-tt,ct):F.h,wt=Math.atan2(Math.sin(dt-F.h),Math.cos(dt-F.h));if(K>0.0005)F.h+=wt*(1-Math.exp(-P*5))}let et=vn(F.x,F.z);if(F.y=F.y===null||Math.abs(et-F.y)>0.6?et:F.y+(et-F.y)*(1-Math.exp(-P*12)),Y.hit(F.x,F.z))i.hide(L);else i.set(L,F.x,F.y,F.z,F.h,F.sit?0:F.v)}for(let L=0;L<n;L++){let F=h[L];if(!F.on)continue;for(let B=L+1;B<n;B++){let U=h[B];if(!U.on)continue;let V=U.x-F.x,W=U.z-F.z;if(V>0.7||V<-0.7||W>0.7||W<-0.7)continue;let X=Math.hypot(V,W);if(X>0.68)continue;let j=Math.sin(F.h),et=Math.cos(F.h),gt=V*j+W*et>=0?1:-1,ct=Math.min(0.3,0.68-X)*P*5;if(!U.sit)U.x+=j*gt*ct,U.z+=et*gt*ct;if(!F.sit)F.x-=j*gt*ct,F.z-=et*gt*ct;let tt=Math.cos(F.h-U.h)>0?1:-1;F.o=Et(F.o-gt*P*0.5,-1,1),U.o=Et(U.o+gt*tt*P*0.5,-1,1)}}i.update(P,D)},_}var Cf=["autos.bin","autos0.webp","autos1.webp","autos2.webp"],Xc=12;async function sy(t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(v)=>new Uint8Array(t,4+e+v[0],v[1]),s=n.kinds.map((v,d)=>{let m=v.lod.map((x,_)=>{let y=x.n,w=(D,z)=>{let E=new Uint8Array(y*z);return zn.decodeVertexBuffer(E,y,z,i(D)),E.buffer},C=new Int16Array(w(x.p,8)),b=new Int8Array(w(x.c,4)),A=new Float32Array(y*3),I=new Uint8Array(y*4),k=new Float32Array(y*3),P=y>65535?new Uint32Array(x.t*3):new Uint16Array(x.t*3);zn.decodeIndexBuffer(new Uint8Array(P.buffer),x.t*3,P.BYTES_PER_ELEMENT,i(x.i));for(let D=0;D<y;D++){for(let T=0;T<3;T++)A[D*3+T]=C[D*4+T]/4000;let z=C[D*4+3],E=b[D*4+3];if(I[D*4]=z&255,I[D*4+1]=z>>8&255,I[D*4+2]=d,I[D*4+3]=_,E)k.set(x.w[E-1],D*3);b[D*4+3]=0}let N=new ye;return N.setAttribute("position",new Ae(A,3)),N.setAttribute("normal",new Ae(b,4,!0)),N.setAttribute("uv",new Ae(new Uint16Array(w(x.u,4)),2,!0)),N.setAttribute("aX",new Ae(I,4)),N.setAttribute("aW",new Ae(k,3)),N.setIndex(new Ae(P,1)),N.computeBoundingSphere(),N.computeBoundingBox(),N});return{name:v.name,len:v.len,wid:v.wid,hgt:v.hgt,axles:v.axles,tire:v.tire,lod:m,use:v.use,paints:v.paints,cabin:v.cabin,side:v.side}}),[a,r,o,f]=n.normal,h=new Uint8Array(await new Response(new Blob([i([o,f])]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),c=a*r,u=new Uint16Array(c*4),l=new Int16Array(c),g=new Uint16Array(4096);for(let v=0;v<4096;v++)g[v]=Va.toHalfFloat((v-2048)/2047);for(let v=0;v<3;v++){let d=v*c*2;for(let m=0,x=0;m<r;m++)for(let _=0;_<a;_++,x++){let y=h[d+x]|h[d+c+x]<<8,w=y>>>1^-(y&1);l[x]=w+(m?_?l[x-1]+l[x-a]-l[x-a-1]:l[x-a]:_?l[x-1]:0),u[x*4+v]=g[l[x]+2048]}}for(let v=0;v<c;v++)u[v*4+3]=15360;let p=new Kn(u,a,r,an,Fn);return p.minFilter=Sn,p.magFilter=rn,p.generateMipmaps=!0,p.needsUpdate=!0,{kinds:s,tN:p,plate:n.plate,tex:n.tex}}var ay=`
attribute vec4 aX;attribute vec3 aW;varying vec2 vAu;varying vec3 vLp,vLe;flat varying vec4 vF;varying float vAo;flat varying mat3 vR;
#ifdef AUTO_MOVE
attribute vec4 iA;flat varying vec2 vM;
#endif
vec3 spin(vec3 p,bool dir){
#ifdef AUTO_MOVE
 if(aW.y>0.){if(!dir)p-=aW;float c=cos(iA.x),s=-sin(iA.x);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);if(aW.x>0.){c=cos(iA.y);s=sin(iA.y);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);}if(!dir)p+=aW;}
#endif
 return p;}`,ry=`
varying vec2 vAu;varying vec3 vLp,vLe;flat varying vec4 vF;varying float vAo;flat varying mat3 vR;uniform sampler2D tC,tS,tE,tN;uniform float uNight;uniform vec4 uK0[${Xc}],uK1[${Xc}],uK2[${Xc}];uniform float uPlate;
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
#endif`;async function Nm(t){await zn.ready;let{kinds:e,tN:n,plate:i}=await sy(t["autos.bin"]),s=(g,p)=>{let v=new nn(t[g]);return v.flipY=!1,v.colorSpace=p,v.minFilter=Sn,v.anisotropy=8,v.needsUpdate=!0,v},a=s("autos0.webp",Vn),r=s("autos1.webp",Wn),o=s("autos2.webp",Vn),f=(g)=>({value:Array.from({length:Xc},(p,v)=>{let d=e[v];return new Le(...d?g(d):[0,1,0,1])})}),h=(g,p)=>g.cabin.seats[p]??-99,c={tC:{value:a},tS:{value:r},tE:{value:o},tN:{value:n},uNight:he.uNight,uPlate:{value:i[0]},uK0:f((g)=>[g.cabin.floor,g.cabin.roof,g.cabin.dash,g.wid/2-0.1]),uK1:f((g)=>[h(g,0),h(g,1),h(g,2),g.cabin.back]),uK2:f((g)=>g.side)},u={};function l({moving:g=!1}={}){if(u[g])return u[g];let p=u[g]=new Ba({roughness:0.4,metalness:0,clearcoat:1,clearcoatRoughness:0.035,shadowSide:Fe});return p.defines={...p.defines,...g?{AUTO_MOVE:""}:{}},p.customProgramCacheKey=()=>"autos"+g,p.onBeforeCompile=(v)=>{Object.assign(v.uniforms,c);let d=(x,_)=>{if(!v.vertexShader.includes(x))console.error("autos",x);v.vertexShader=v.vertexShader.replace(x,_)},m=(x,_)=>{if(!v.fragmentShader.includes(x))console.error("autos",x);v.fragmentShader=v.fragmentShader.replace(x,_)};d("#include <common>",`#include <common>
`+ay),d("#include <beginnormal_vertex>","vec3 objectNormal=spin(normal.xyz,true);"),d("#include <begin_vertex>",`vec3 transformed=spin(position,false);vAu=uv;vLp=transformed;vAo=aX.x/255.;mat3 iM=mat3(1.);vec3 io=vec3(0.);float sd=.37;
#ifdef USE_INSTANCING
 iM=mat3(instanceMatrix);io=instanceMatrix[3].xyz;sd=fract(sin(dot(io.xz,vec2(12.9898,78.233)))*43758.5453);
#endif
#ifdef AUTO_MOVE
 vM=vec2(iA.z,iA.w);sd=iA.w;
#endif
 {vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-io;float sc=dot(iM[0],iM[0]);vLe=transpose(iM)*cl/sc;vR=normalMatrix*iM/sqrt(sc);}vF=vec4(mod(aX.y,2.),step(aX.w,.5),aX.z,sd);if(aX.y>1.5)vAu.x+=floor(sd*7.99)*uPlate;`),d("#include <common>",`#include <common>
uniform float uPlate;`),m("#include <clearcoat_pars_fragment>",`#include <clearcoat_pars_fragment>
`+ry),m("#include <map_fragment>",`vec4 aS=texture2D(tS,vAu),aC=texture2D(tC,vAu);aLens=smoothstep(.2,.45,aS.a)*(1.-smoothstep(.6,.85,aS.a));aGlass=smoothstep(.7,.92,aS.a);aPaint=aC.a;
 vec3 body=vec3(1.);
#if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)
 body=vColor.rgb;
#endif
 aTint=vec3(.90,1.,.96)*aS.b;diffuseColor.rgb=(aC.rgb+body*aPaint)*(1.-aGlass);float bl=dot(body,vec3(.3,.6,.1));float mtl=smoothstep(.10,.22,bl)*smoothstep(.62,.48,bl)*.55*aPaint;aGloss=(1.-aPaint)*(1.-aLens)*(1.-aGlass)*smoothstep(.42,.35,aS.b);float lum=dot(aC.rgb,vec3(.3,.6,.1));mtl=max(mtl,(1.-aPaint)*(1.-aGlass)*smoothstep(.16,.36,lum)*smoothstep(.345,.27,aS.b)*(1.-aLens*.4));`),m("#include <color_fragment>",""),m("#include <roughnessmap_fragment>","float roughnessFactor=mix(aS.b,.03,max(aGlass,aLens));"),m("#include <metalnessmap_fragment>","float metalnessFactor=mtl;"),m("#include <normal_fragment_maps>",`if(vF.x>.5){vec3 nO=texture2D(tN,vAu).xyz;float cv=0.;if(vF.y>.5){vec2 px=1./vec2(textureSize(tN,0));vec3 a=textureLod(tN,vAu+vec2(px.x,0.),0.).xyz-textureLod(tN,vAu-vec2(px.x,0.),0.).xyz,b=textureLod(tN,vAu+vec2(0.,px.y),0.).xyz-textureLod(tN,vAu-vec2(0.,px.y),0.).xyz;cv=smoothstep(.20,.50,sqrt(max(dot(a,a),dot(b,b))));}if(vLp.z<0.)nO.z=-nO.z;normal=normalize(mix(normalize(vR*nO),normal,cv));}
 {vec2 fw=fwidth(vAu)*vec2(textureSize(tS,0));vec2 g=(aS.rg-.502)*-3./(1.+max(0.,max(fw.x,fw.y)-1.2)*.8);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec2 ux=dFdx(vAu),uy=dFdy(vAu);float dt=ux.x*uy.y-ux.y*uy.x;if(abs(dt)>1e-14&&dot(g,g)>.0006){vec3 tu=normalize(px*uy.y-py*ux.y)*sign(dt),tv=normalize(py*ux.x-px*uy.x)*sign(dt);normal=normalize(normal+tu*g.x+tv*g.y);}}`),m("#include <clearcoat_normal_fragment_begin>","vec3 clearcoatNormal=normal;"),m("#include <clearcoat_normal_fragment_maps>",""),m("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat=max(max(smoothstep(.1,.6,aPaint),aLens),max(aGlass,aGloss*.8));`),m("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#ifdef USE_ENVMAP
 {vec3 wp=(vec4(-vViewPosition,1.)-vec4(viewMatrix[3].xyz,0.)).xyz*mat3(viewMatrix),wr=transformDirectionByInverseViewMatrix(reflect(-geometryViewDir,normal),viewMatrix);float ct=city(wr,wp);clearcoatRadiance*=ct;radiance*=mix(ct,1.,smoothstep(.1,.6,roughnessFactor));}
#endif`),m("#include <aomap_fragment>","{float ao=vAo;reflectedLight.indirectDiffuse*=ao;float nv=saturate(dot(normal,normalize(vViewPosition))),so=saturate(pow(nv+ao,exp2(-16.*max(roughnessFactor,.2)-1.))-1.+ao);so=mix(so,1.,.25);reflectedLight.indirectSpecular*=so;clearcoatSpecularIndirect*=min(1.,so*1.15);reflectedLight.directDiffuse*=smoothstep(.0,.25,ao);}"),m("#include <emissivemap_fragment>",`
#ifdef AUTO_MOVE
 {vec3 em=texture2D(tE,vAu).rgb;float on=smoothstep(.25,.6,uNight);totalEmissiveRadiance+=em.r*vec3(1.,.95,.86)*(on*11.+.0)+vec3(1.,.022,.012)*(em.g*on*1.5+em.b*vM.x*4.5);}
#endif`),m("#include <opaque_fragment>",`
#ifdef USE_ENVMAP
 if(aGlass>.01){vec3 rd=normalize(vLp-vLe);float ds=length(vViewPosition);vec3 cb=envAt(vec3(0.,1.,0.),1.)*.03;
#ifdef AUTO_MOVE
  float sd=vM.y;
#else
  float sd=0.;
#endif
  if(ds<70.){mat3 toW=transpose(mat3(viewMatrix))*vR;cb=mix(cabin(vLp,rd,toW,sd),cb,smoothstep(45.,70.,ds));}outgoingLight+=cb*aTint*aGlass*(1.-.9*pow(1.-saturate(dot(normal,normalize(vViewPosition))),5.));}
#endif
#include <opaque_fragment>`)},p}return{kinds:e,material:l}}var Om='"BIZ UDPGothic","Hiragino Sans","Yu Gothic UI",Meiryo,sans-serif',eo=(t)=>new ve({vertexColors:!0,roughness:0.8,...t});var Lf=[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}],aa=(t,e=0.9,n={})=>{let i=new ve({map:t,roughness:0.55,emissiveMap:t,emissive:16777215,emissiveIntensity:0,...n});return Bm.push([i,e]),i},Bm=[],Hm=()=>{for(let[t,e]of Bm)t.emissiveIntensity=he.uNight.value*e},jc=(t,e,n)=>An(t,e,n,{flipY:!1,generateMipmaps:!0,minFilter:Sn});function Gm(t){let e=(i,s,a)=>Math.hypot(t.cx-i,t.cz-s)<a;if(t.cx>-775&&t.cx<-472&&t.cz>-712&&t.cz<-422&&t.a>900)return t.solid=!0,!0;if(Math.hypot(t.cx+620,t.cz+566)<330&&t.a<700&&t.h<9&&t.cx>-850&&t.cz<-372)return t.wall=15000284,"staP";let n=Y.map.toll;if(n?.length&&Math.hypot(t.cx-n.reduce((i,s)=>i+s[0],0)/n.length,t.cz-n.reduce((i,s)=>i+s[1],0)/n.length)<40&&t.a>500&&t.h<12)return Y.tollB=t,!0;if(e(490,623,14)&&t.a>3000)return"deck";if(t.use===10&&Math.hypot(t.cx-290,t.cz-460)<170){if(t.a<420&&t.h<16)t.wall??=15132646;if(e(288.2,453.1,3))return t.solid=!0,Y.sta=t,!0;if(e(323.9,528.8,3)||e(306.8,424.9,3)||e(300.4,450.7,3)||e(331.5,493.8,3)||e(292.9,511.6,3))return!0;if(e(314.1,474.6,3))return"staP";if(e(260.1,464.8,3))return!0;if(t.a<420&&t.h<16)return"staP"}if(e(605.2,832.5,5)||t.use===4&&t.a>6000)return"mall";if(e(583.2,683.4,4)||e(452.2,622.2,4))return!0;return!1}function Wm(){let t=Y.map.rails.filter((m)=>!m.y&&!m.t),e=t.find((m)=>Math.hypot(m.p[0][0]-493,m.p[0][1]-825)<4),n=t.find((m)=>Math.hypot(m.p.at(-1)[0]-497,m.p.at(-1)[1]-824)<4);if(!e||!n){Y.trench=null;return}let i=e.p.slice().reverse(),s=n.p,a=[],r=0,o=12,f=(m,x)=>{let _=[0];for(let b=1;b<m.length;b++)_.push(_[b-1]+Math.hypot(m[b][0]-m[b-1][0],m[b][1]-m[b-1][1]));let y=x*_.at(-1),w=1;while(w<_.length-1&&_[w]<y)w++;let C=(y-_[w-1])/(_[w]-_[w-1]||1);return[m[w-1][0]+(m[w][0]-m[w-1][0])*C,m[w-1][1]+(m[w][1]-m[w-1][1])*C]};for(let m=0;m<=o;m++){let x=f(i,m/o),_=f(s,m/o);a.push([(x[0]+_[0])/2,(x[1]+_[1])/2,Math.hypot(x[0]-_[0],x[1]-_[1])])}let h=a.length,c=a[h-1],u=a[h-2],l=Math.hypot(c[0]-u[0],c[1]-u[1]),g=[(c[0]-u[0])/l,(c[1]-u[1])/l],p=a.map((m)=>m.slice());p.push([c[0]+g[0]*170,c[1]+g[1]*170,4]);let v=0;for(let m=1;m<h;m++)v+=Math.hypot(a[m][0]-a[m-1][0],a[m][1]-a[m-1][1]);let d=0;p.forEach((m,x)=>{if(x&&x<h)d+=Math.hypot(m[0]-p[x-1][0],m[1]-p[x-1][1]);let _=x>=h?1:d/v;m[2]=7.4*Et((_-0.3)/0.7,0,1)**1.15}),Y.trench={pts:p,cut:h-1,half:5,dir:g,end:c,from:Math.floor(o*0.3)},Y.trenchDepth=(m,x)=>{if(m<380||m>640||x<630||x>1010)return 0;let _=9,y=0;for(let w=0;w<p.length-1;w++){let C=p[w],b=p[w+1],A=b[0]-C[0],I=b[1]-C[1],k=Et(((m-C[0])*A+(x-C[1])*I)/(A*A+I*I),0,1),P=Math.hypot(m-C[0]-A*k,x-C[1]-I*k);if(P<_)_=P,y=C[2]+(b[2]-C[2])*k}return _<7?y:0}}function oy(t){let e=Y.trench;if(!e)return;let n=new Xe,i=[0.4,0.39,0.365],s=[0.17,0.155,0.14],a=e.pts,r=e.half+0.25,o=(d)=>{let m=a[Math.max(0,d-1)],x=a[Math.min(a.length-1,d+1)],_=Math.hypot(x[0]-m[0],x[1]-m[1]);return[(x[1]-m[1])/_,-(x[0]-m[0])/_]};for(let d=e.from;d<e.cut;d++){let m=a[d],x=a[d+1],_=o(d),y=o(d+1),w=(P)=>ie(P[0],P[1]),C=(P,N,D,z)=>[P[0]+N[0]*D,z,P[1]+N[1]*D],b=w(m),A=w(x),I=b-m[2]-0.02,k=A-x[2]-0.02;n.col=s,n.quad(C(m,_,r,I),C(x,y,r,k),C(x,y,-r,k),C(m,_,-r,I));for(let P of[1,-1]){let N=(M,S,R,L)=>C(M,S,R*P,L),D=(M,S,R,L)=>P>0?n.quad(M,S,R,L):n.quad(S,M,L,R);n.col=i;let z=1.05;D(N(x,y,r,k),N(m,_,r,I),N(m,_,r,b+z),N(x,y,r,A+z)),D(N(m,_,r+0.35,b-0.6),N(x,y,r+0.35,A-0.6),N(x,y,r+0.35,A+z),N(m,_,r+0.35,b+z)),D(N(x,y,r,A+z),N(m,_,r,b+z),N(m,_,r+0.35,b+z),N(x,y,r+0.35,A+z)),n.col=[0.3,0.36,0.34];let E=Math.hypot(x[0]-m[0],x[1]-m[1]),T=Math.round(E/2.4);for(let M=0;M<T;M++){let S=M/T,R=Ot(m[0]+_[0]*(r+0.17)*P,x[0]+y[0]*(r+0.17)*P,S),L=Ot(m[1]+_[1]*(r+0.17)*P,x[1]+y[1]*(r+0.17)*P,S),F=Ot(b,A,S)+z;n.bar([R,F,L],[R,F+1.2,L],0.03)}for(let M of[0.15,0.65,1.18])n.bar(N(m,_,r+0.17,b+z+M),N(x,y,r+0.17,A+z+M),0.022)}}let f=a[e.cut],h=o(e.cut),c=ie(f[0],f[1]),u=c-f[2],l=(d,m)=>[f[0]+h[0]*d,m,f[1]+h[1]*d];n.col=i,n.quad(l(-r,u+5.4),l(r,u+5.4),l(r,c+1.05),l(-r,c+1.05)),n.quad(l(r,u+5.4),l(-r,u+5.4),l(-r,c+1.05),l(r,c+1.05)),n.col=[0.004,0.004,0.005];let g=e.dir,p=(d,m)=>[f[0]+h[0]*d+g[0]*30,m,f[1]+h[1]*d+g[1]*30];n.quad(p(-r,u),p(r,u),p(r,u+6),p(-r,u+6)),n.quad(p(r,u),p(-r,u),p(-r,u+6),p(r,u+6));for(let d of[1,-1])n.quad(l(r*d,u),p(r*d,u),p(r*d,u+6),l(r*d,u+6)),n.quad(p(r*d,u),l(r*d,u),l(r*d,u+6),p(r*d,u+6));n.quad(l(-r,u+5.4),p(-r,u+5.4),p(r,u+5.4),l(r,u+5.4)),n.quad(l(-r,u),l(r,u),p(r,u),p(-r,u)),n.quad(l(-r,u),p(-r,u),p(r,u),l(r,u));let v=new se(n.geo(),eo({roughness:0.95,side:Fe}));v.castShadow=v.receiveShadow=!0,t.add(v)}var Df="#1c4fa3";function cy(t,e,n){let i=Math.min(20,4096/t);return jc(Math.round(t*i),Math.round(e*i),(s,a,r)=>{let o=qe(t*97|0);s.scale(i,i),s.fillStyle="#e9ebec",s.fillRect(0,0,t,e);for(let h=0;h<t;h+=3.6)for(let c=0;c<e;c+=1.2)s.fillStyle=`rgba(${o()<0.5?"255,255,255":"150,160,170"},${0.05+o()*0.09})`,s.fillRect(h,c,3.6,1.2);s.fillStyle="rgba(90,98,106,.55)";for(let h=0;h<t;h+=3.6)s.fillRect(h,0,0.045,e);for(let h=0;h<e;h+=1.2)s.fillRect(0,h,t,0.035);let f=s.createLinearGradient(0,0,0,e);f.addColorStop(0,"rgba(120,120,110,.16)"),f.addColorStop(0.12,"rgba(120,120,110,0)"),f.addColorStop(0.75,"rgba(120,120,110,0)"),f.addColorStop(1,"rgba(90,90,80,.2)"),s.fillStyle=f,s.fillRect(0,0,t,e),n(s,t,e)})}var gi=(t,e,n,i,s,a=Df,r="bold",o="left")=>{t.fillStyle=a,t.font=`${r} ${s}px ${Om}`,t.textAlign=o,t.fillText(e,n,i)},Kc=(t,e,n,i)=>{t.save(),t.translate(e,n),t.transform(1,0,-0.22,1,0,0),t.scale(1.5,1),gi(t,"SR",0,0,i,Df,"900"),t.restore()},mi=(t,e,n,i,s=1.35)=>{t.fillStyle="#8f999f",t.fillRect(e-0.12,n-0.12,i+0.24,s+0.24),t.fillStyle="#1f2f3a",t.fillRect(e,n,i,s);for(let a=e;a<e+i;a+=1.8)t.fillStyle=`rgba(120,160,185,${0.18+a*7.3%1*0.25})`,t.fillRect(a+0.06,n+0.05,1.68,s-0.1),t.fillStyle="#a9b1b5",t.fillRect(a,n,0.08,s);t.fillStyle="#a9b1b5",t.fillRect(e,n+s*0.32,i,0.06)},Fm=(t,e,n,i,s)=>{t.fillStyle="#5d676e",t.fillRect(e,n,i,s),t.fillStyle="rgba(0,0,0,.25)";for(let a=n;a<n+s;a+=0.22)t.fillRect(e,a,i,0.05)},Um=(t,e,n,i,s)=>{let a=t.createLinearGradient(0,n,0,n+s);a.addColorStop(0,"#12181c"),a.addColorStop(1,"#39434a"),t.fillStyle=a,t.fillRect(e,n,i,s);for(let r=e+1;r<e+i-0.5;r+=2.4)t.fillStyle="rgba(190,210,220,.13)",t.fillRect(r,n+0.4,1.9,s-0.4)},Pf=(t,e,n,i=1)=>{gi(t,"浦和美園駅",e,n,2.05*i),gi(t,"Urawa-misono Sta.",e+0.05,n+1.35*i,0.98*i)},zm=(t,e,n,i,s,a)=>{t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip();let r=t.createLinearGradient(e,n,e,n+s);if(a)r.addColorStop(0,"#1d3b22"),r.addColorStop(1,"#3f7f37");else r.addColorStop(0,"#c9a57c"),r.addColorStop(1,"#6d4a30");t.fillStyle=r,t.fillRect(e,n,i,s);for(let u=0;u<7;u++)t.fillStyle=a?`rgba(120,190,90,${u%2?0.12:0.02})`:`rgba(60,36,20,${u%2?0.13:0.03})`,t.beginPath(),t.moveTo(e+i*(u/7),n+s*0.45),t.lineTo(e+i*((u+1)/7),n+s*0.45),t.lineTo(e+i*(u*0.24-0.1),n+s),t.lineTo(e+i*((u-1)*0.24-0.1),n+s),t.fill();t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=0.13,t.beginPath(),t.ellipse(e+i*0.62,n+s*0.8,i*0.34,s*0.13,-0.05,0,7),t.stroke();let o=e+i*(a?0.24:0.62),f=n+s*(a?0.32:0.36),h=Math.min(i,s)*0.17,c=t.createRadialGradient(o-h*0.3,f-h*0.4,h*0.1,o,f,h);c.addColorStop(0,"#fff"),c.addColorStop(1,a?"#b9bdb6":"#c8ab86"),t.fillStyle=c,t.beginPath(),t.arc(o,f,h,0,7),t.fill(),t.fillStyle=a?"#222":"#4a3020";for(let u=0;u<6;u++){let l=u*1.2566+0.3,g=u?h*0.72:0;t.beginPath();for(let p=0;p<5;p++){let v=l+p*1.2566;t.lineTo(o+Math.cos(l)*g+Math.cos(v)*h*0.24,f+Math.sin(l)*g+Math.sin(v)*h*0.24)}t.fill()}gi(t,"2002",e+i-0.5,n+s-0.55,s*0.17,"#fff","900","right"),t.restore()};function ly(t,e){let n=Y.sta;if(!n)return;let i=ie(288,453)-0.05,s=n.h,a=i+s,r=Y.map.region,o=new We;t.add(o);let f=(M,S,R,L,F,B,U=0,V=0.16)=>{let W=Math.hypot(R-M,L-S),X=new Xe({uv:2});X.quad([M,i+U-0.4,S],[R,i+U-0.4,L],[R,i+U+F,L],[M,i+U+F,S],Lf);let j=new se(X.geo(),aa(cy(W,F,B),V,{roughness:0.5}));return j.castShadow=j.receiveShadow=!0,j.userData.b=n,o.add(j),Y.extraPick.push(j),j},h=(M,S,R)=>{M.fillStyle="#aeb3b5",M.fillRect(0,R-5.4,S,0.5)};f(241.9,416.7,272,469,s,(M,S)=>{h(M,S,s),zm(M,12,2.2,9.5,12.4,!1),Kc(M,26,7.6,3.1),Pf(M,35.5,6.4),mi(M,48.5,4.4,11.8),mi(M,36,9.6,24);for(let R=2;R<S-4;R+=6.2)Um(M,R,s-4.7,5.2,4.7)}),f(272,469,299.1,516.5,s,(M,S)=>{h(M,S,s),mi(M,0,4.4,40),mi(M,0,9.6,16);for(let R=1;R<S-24;R+=6.2)Um(M,R,s-4.7,5.2,4.7)}),f(299.1,516.5,330.6,498.4,s,(M,S)=>{Kc(M,4.2,7.4,3),mi(M,13.5,4.6,5),Pf(M,21,6,0.92),mi(M,6.5,10.2,20),mi(M,32.6,5.2,1.7)}),f(330.6,498.4,317.4,485.3,s,(M,S)=>{h(M,S,s),mi(M,3,5,12),mi(M,3,10.2,12)}),f(317.4,485.3,290.1,437.4,s,(M,S)=>{h(M,S,s),mi(M,3,4.4,40),mi(M,3,9.6,36);for(let R=1;R<S-4;R+=5.8)Fm(M,R,s-4.7,4.9,4.7)}),f(290.1,437.4,269.2,401.1,s,(M,S)=>{h(M,S,s),Kc(M,1,7,2.6),Pf(M,8.8,6,0.9),zm(M,21.5,2.4,15,8.4,!0);for(let R=1;R<S-4;R+=5.8)Fm(M,R,s-4.7,4.9,4.7)}),f(269.2,401.1,241.9,416.7,s,(M,S)=>{Kc(M,5,7.6,3),mi(M,16,4.4,10),M.fillStyle="#12181c",M.fillRect(3,s-6.2,S-6,6.2)});let c=[[241.9,416.7],[272,469],[299.1,516.5],[330.6,498.4],[317.4,485.3],[290.1,437.4],[269.2,401.1]],u=new Xe({uv:2}),l=1,g=1,p=(M)=>[(M[0]-r.x0)/(r.x1-r.x0)*2-l,(M[1]-r.z0)/(r.z1-r.z0)*2-g];for(let M of c)u.v(M[0],a-0.7,M[1],0,1,0,{uv:p(M)});for(let M of es.triangulateShape(c.map((S)=>new Kt(S[0],S[1])),[])){let[S,R,L]=M.map((B)=>c[B]),F=(R[0]-S[0])*(L[1]-S[1])-(R[1]-S[1])*(L[0]-S[0])<0;u.i.push(M[0],M[F?1:2],M[F?2:1])}let v=new se(u.geo(),new ve({map:e.g[g*2+l],roughness:0.9}));v.receiveShadow=!0,o.add(v);let d=new Xe,m=Math.atan2(99.80000000000001,57.20000000000002),x=[0.8,0.82,0.83],_=Math.cos(m),y=Math.sin(m),w=(M,S,R)=>[255.5+_*M-y*S,i+R,409+y*M+_*S];d.col=[0.78,0.79,0.79];for(let M=0;M<c.length;M++){let S=c[M],R=c[(M+1)%c.length];d.bar([S[0],a-0.02,S[1]],[R[0],a-0.02,R[1]],0.16),d.quad([R[0],a-0.8,R[1]],[S[0],a-0.8,S[1]],[S[0],a,S[1]],[R[0],a,R[1]])}d.col=[0.7,0.71,0.7];for(let[M,S,R,L,F]of[[27,5,9,1.5,2],[27,1,9,1.5,1.4],[33,5,2.2,1.8,6],[36,-1,8,1.4,2.4],[40,5,8,1.6,1.6],[96,2,10,1.4,1.5],[102,2,4,1.6,4],[102,-5,2,1.2,2]]){let B=w(M,S,s-0.7);d.box(B[0],B[1],B[2],R,L,F,m)}d.col=[0.03,0.045,0.09];for(let M=0;M<4;M++){let S=w(79+M*4.2,0,s-0.1),R=Math.cos(m),L=Math.sin(m);d.box(S[0],S[1],S[2],3.4,0.08,17,m,!0)}d.col=[0.55,0.56,0.57];for(let[M,S,R]of[[62,3,9],[68,3,8.4],[74,5,9.5],[112,-9,5]]){let L=w(M,S,s-0.7);d.cyl(L[0],L[1],L[2],0.1,R,6,0.05);for(let F=0;F<3;F++)d.box(L[0],L[1]+R*0.6+F*0.9,L[2],0.5,0.7,0.5,m)}let C=(M,S,R,L,F,B=4.5)=>{let U=Math.hypot(S[0]-M[0],S[1]-M[1]),V=(S[0]-M[0])/U,W=(S[1]-M[1])/U,X=(ct,tt,K)=>[M[0]+V*ct-W*tt,i+K,M[1]+W*ct+V*tt],j=R/2,et=(ct)=>ct<B?L:Ot(L,F,(ct-B)/(U-B));for(let ct of[1,-1]){let tt=(rt,nt,dt,wt)=>ct>0?d.quad(rt,nt,dt,wt):d.quad(nt,rt,wt,dt),K=Math.round(U/2.2);for(let rt=0;rt<K;rt++){let nt=U*rt/K,dt=U*(rt+1)/K,wt=(Nt)=>Math.max(-0.3,et(Nt)-3.3),Tt=et(nt),It=et(dt);if(d.col=x,tt(X(nt,j*ct,-0.3),X(dt,j*ct,-0.3),X(dt,j*ct,Math.max(0,wt(dt)+1)),X(nt,j*ct,Math.max(0,wt(nt)+1))),nt>=B-1)d.col=[0.06,0.09,0.11],tt(X(nt,j*ct,Math.max(0,wt(nt)+1)),X(dt,j*ct,Math.max(0,wt(dt)+1)),X(dt,j*ct,It-0.5),X(nt,j*ct,Tt-0.5)),d.col=[0.62,0.65,0.67],d.bar(X(dt,j*ct,Math.max(0,wt(dt)+1)),X(dt,j*ct,It-0.5),0.06);d.col=x,tt(X(nt,j*ct,Tt-0.5),X(dt,j*ct,It-0.5),X(dt,j*ct,It),X(nt,j*ct,Tt))}}let gt=6;for(let ct=0;ct<gt;ct++){let tt=-j+R*ct/gt,K=-j+R*(ct+1)/gt,rt=(nt)=>0.9*(1-(nt/j)**2);d.col=[0.66,0.7,0.73],d.quad(X(B,K,L+rt(K)),X(U,K,F+rt(K)),X(U,tt,F+rt(tt)),X(B,tt,L+rt(tt))),d.quad(X(0,K,L+rt(K)),X(B,K,L+rt(K)),X(B,tt,L+rt(tt)),X(0,tt,L+rt(tt))),d.col=x,d.quad(X(0,tt,L-0.9),X(0,K,L-0.9),X(0,K,L+rt(K)),X(0,tt,L+rt(tt)))}d.col=[0.3,0.31,0.32];for(let ct of[1,-1]){let tt=X(0.3,(j-0.5)*ct,0);d.box(tt[0],i-0.3,tt[2],0.8,L-0.6,1,Math.atan2(W,V))}return d.col=[0.012,0.014,0.017],d.quad(X(0.6,-j+0.8,-0.2),X(0.6,j-0.8,-0.2),X(0.6,j-0.8,L-0.9),X(0.6,-j+0.8,L-0.9)),X};C([341.2,507.4],[327,482.6],5,4.2,14.2),C([277,483.6],[292,509.2],5.4,4.2,14.2),C([308.8,536.6],[296.6,515.2],5,4.2,14.2);for(let[M,S,R]of[[[327,482.6],[321.6,484],14.2],[[292,509.2],[297.5,513.5],14.2]])d.col=x,d.box((M[0]+S[0])/2,i+7.2,(M[1]+S[1])/2,6.5,R-6.4,6.4,m,!0);let b=[301.5,515.1],A=[323.3,502.7],I=[343.5,544.1],k=[327.5,553.3],P=(M,S,R)=>[Ot(Ot(b[0],A[0],M),Ot(k[0],I[0],M),S),i+R,Ot(Ot(b[1],A[1],M),Ot(k[1],I[1],M),S)];d.col=[0.8,0.81,0.8];for(let M=0;M<=14;M++)d.bar(P(0,M/14,7),P(1,M/14,7),0.13);for(let M=0;M<=8;M++)d.bar(P(M/8,0,6.8),P(M/8,1,6.8),0.11);for(let M=0;M<=5;M++)for(let S of[0,0.44,0.58,1]){let R=P(S,M/5,0);d.cyl(R[0],i-0.3,R[2],0.22,7.2,8)}{let M=new Ys(256),S=[7.25,7.62,7.25,7.62,7.25,7.62,7.25],R=[0,0.18,0.36,0.52,0.67,0.84,1];M.D=40;for(let V=0;V<6;V++)for(let W=0;W<6;W++){let X=W/6,j=(W+1)/6,et=P(R[V],j,S[V]),gt=P(R[V+1],j,S[V+1]),ct=P(R[V+1],X,S[V+1]),tt=P(R[V],X,S[V]),K=[j*46,0,j*46,4,X*46,4,X*46,0],rt=(nt)=>[nt[0],nt[1]-0.12,nt[2]];M.col(0.74,0.75,0.75).mat(Mt.deck,3,0,1),M.quad(et,gt,ct,tt,K),M.col(0.6,0.61,0.61).mat(Mt.kaku,3,0,0),M.quad(rt(tt),rt(ct),rt(gt),rt(et),K)}M.col(0.7,0.71,0.71).mat(79,0,0,120);let B=[[0,0],[1,0],[1,1],[0,1]];B.forEach((V,W)=>{let X=B[(W+1)%4],j=P(...V,6.95),et=P(...X,6.95),gt=(ct)=>[ct[0],ct[1]+0.62,ct[2]];M.quad(et,j,gt(j),gt(et)),M.quad(j,et,gt(et),gt(j))});let U=new se(M.geo(),Y.wallMat);U.castShadow=U.receiveShadow=!0,o.add(U)}{let M=[P(0.36,0,0),P(0.7,0,0)],S=[P(0.42,0.95,0),P(0.62,0.95,0)],R=i+1.35,L=(B)=>[B[0],R,B[2]],F=(B)=>[B[0],i-0.1,B[2]];d.col=[0.47,0.46,0.43],d.quad(L(S[0]),L(S[1]),L(M[1]),L(M[0])),d.col=[0.36,0.355,0.34],d.quad(F(M[0]),F(S[0]),L(S[0]),L(M[0])),d.quad(F(S[1]),F(M[1]),L(M[1]),L(S[1])),d.quad(F(S[0]),F(S[1]),L(S[1]),L(S[0])),d.col=[0.7,0.5,0.05];for(let[B,U,V]of[[M[0],S[0],1],[M[1],S[1],-1]])d.bar([B[0]+V*1.1,R-0.02,B[2]-V*0.6],[U[0]+V*1,R-0.02,U[2]-V*0.55],0.035,0.035)}d.col=[0.86,0.87,0.86];{let M=[288,402.5],S=[326,446.5],R=[294,408],L=[313.5,444],F=Math.hypot(L[0]-R[0],L[1]-R[1]),B=(L[0]-R[0])/F,U=(L[1]-R[1])/F,X=(j,et,gt)=>[R[0]+B*j-U*et,i+gt,R[1]+U*j+B*et];for(let j=0;j<11;j++){let et=F*j/11,gt=F*(j+1)/11;d.col=[0.8,0.81,0.81];for(let tt of[-1.2,1.2]){let K=X(et,tt,0);d.cyl(K[0],i-0.1,K[2],0.06,2.9,6)}d.col=[0.88,0.885,0.87];for(let tt=0;tt<6;tt++){let K=(Nt)=>2.75+Math.sin(Nt*Math.PI)*0.75,rt=tt/6,nt=(tt+1)/6,dt=X(Ot(et,gt,rt),2.1,K(rt)),wt=X(Ot(et,gt,nt),2.1,K(nt)),Tt=X(Ot(et,gt,nt),-2.1,K(nt)),It=X(Ot(et,gt,rt),-2.1,K(rt));d.quad(dt,wt,Tt,It),d.quad(It,Tt,wt,dt)}if(j%4===1||j%4===2)for(let tt of[1,-1]){let K=X((et+gt)/2,2.1*tt,2.9),rt=X((et+gt)/2+(j%4===1?0.9:-0.9),3.8*tt,5.7),nt=X(et+0.3,0.8400000000000001*tt,3.3),dt=X(gt-0.3,0.8400000000000001*tt,3.3);d.tri(nt,K,rt),d.tri(rt,K,nt),d.tri(K,dt,rt),d.tri(rt,dt,K),d.tri(nt,rt,dt),d.tri(dt,rt,nt)}}}{d.col=[0.85,0.855,0.85];let M=[249,445],S=[271.3,484.4],R=Math.atan2(S[1]-M[1],S[0]-M[0]),L=Math.hypot(S[0]-M[0],S[1]-M[1]);d.box((M[0]+S[0])/2,i+2.75,(M[1]+S[1])/2,L,0.22,2.4,R,!0);for(let F=0;F<=9;F++)d.cyl(Ot(M[0],S[0],F/9),i-0.1,Ot(M[1],S[1],F/9),0.07,2.9,6)}let N=new se(d.geo(),eo({roughness:0.55}));N.castShadow=N.receiveShadow=!0,o.add(N);let D=jc(1024,128,(M,S,R)=>{M.fillStyle="#15181b",M.fillRect(0,0,S,R),M.fillStyle=Df,M.fillRect(24,18,190,92),M.save(),M.translate(48,92),M.scale(1.3,1),gi(M,"SR",0,0,78,"#fff","900"),M.restore(),gi(M,"浦和美園駅",250,70,58,"#fff"),gi(M,"Urawa-misono Sta.",252,108,30,"#fff","normal"),M.fillStyle="#f3c300",M.fillRect(880,24,80,80),gi(M,"入口",920,78,32,"#15181b","bold","center")}),z=aa(D,1.1),E=new Xe({uv:2});for(let[M,S,R,L]of[[341.2,507.4,0.496,0.868],[277,483.6,-0.505,-0.863],[308.8,536.6,0.495,0.869]]){let B=R,U=L,V=U,W=-B,X=i+3.35,et=[M+B*0.06-V*2.1,X,S+U*0.06-W*2.1],gt=[M+B*0.06+V*2.1,X,S+U*0.06+W*2.1];E.quad(et,gt,[gt[0],X+0.6,gt[2]],[et[0],X+0.6,et[2]],Lf)}let T=new se(E.geo(),z);o.add(T)}var hy=[[/マクドナルド/,"#c8102e","#ffc72c"],[/セブン/,"#ffffff","#e4571b","#0a7d4b"],[/ファミリーマート/,"#ffffff","#0b8f4a","#1267b4"],[/ローソン/,"#1b6fb8","#ffffff"],[/スシロー/,"#d3202a","#ffffff"],[/ユニクロ/,"#e01b22","#ffffff"],[/^GU/,"#103a8f","#ffffff"],[/ヤマダ/,"#ffffff","#c8161d"],[/洋服の青山/,"#ffffff","#0b4da2","#2e9e4f"],[/ケーズ/,"#e8501e","#ffffff"],[/カインズ/,"#0d6b3e","#ffffff"],[/しまむら/,"#d9232e","#ffffff"],[/西松屋/,"#f7a6c0","#ffffff"],[/イエローハット/,"#ffd400","#d8121b"],[/AUTOBACS/i,"#f26a1b","#ffffff"],[/りそな/,"#0a8a3c","#ffffff"],[/郵便局/,"#d8121b","#ffffff"],[/COSMO|コスモ石油/,"#ffffff","#e2001a"],[/エネオス/,"#e85b10","#ffffff"],[/トヨペット|カローラ/,"#111417","#ffffff"],[/LEXUS|メルセデス|アウディ|GR/,"#111417","#e9e9e9"],[/シャトレーゼ/,"#ffffff","#a01c2c"],[/からやま/,"#ffcf00","#c4161c"],[/薬局|クスリ|ドラッグ/,"#ffffff","#1a7f3c"],[/歯科|クリニック|医院|病院/,"#ffffff","#2869a6"],[/扇屋|焼肉|ラー|らあめん|満洲|かつ|吉粋|ステーキ|あみやき|庄や/,"#8f1a16","#ffffff"],[/ダイハツ/,"#d3131b","#ffffff"],[/スズキ/,"#ffffff","#0f3c8a"],[/マツダ/,"#1b1d20","#ffffff"],[/Honda/,"#ffffff","#cc1126"]],km=[["#ffffff","#1f5fa8"],["#ffffff","#c8352c"],["#1f5fa8","#ffffff"],["#2b7d4a","#ffffff"],["#ffffff","#333333"],["#333a40","#ffffff"],["#ffffff","#b0561b"]];function fy(t){let e=/shop|fast_food|restaurant|bank|clinic|pharmacy|convenience|supermarket|dentist|doctors|fuel|post_office|cafe|pub|car_repair|car_rental|veterinary|prep_school|childcare|kindergarten|funeral_hall|storage_rental|sports_centre|retail/,n=Y.map.poi.filter((m)=>e.test(m[3])&&!/駐車場|サイクル|駅/.test(m[0])&&!(m[1]>520&&m[1]<720&&m[2]>640&&m[2]<1010&&!/エネ|花月/.test(m[0]))),i=6,s=680,a=100,r=Math.ceil(n.length/6),o=4080,f=r*100,h=jc(4080,f,(m)=>{n.forEach((x,_)=>{let y=_%6*680,w=(_/6|0)*100,C=hy.find((k)=>k[0].test(x[0])),b=C?C.slice(1):km[_*7%km.length];if(m.fillStyle=b[0],m.fillRect(y,w,680,100),b[2])m.fillStyle=b[2],m.fillRect(y,w,680,13),m.fillRect(y,w+100-13,680,13);m.fillStyle=b[1];let A=x[0].replace(/\s*(さいたま|浦和)?(市)?(浦和)?美園.*(店|支店|出張所)$/,"").replace(/（.*?）|\(.*?\)/g,"").slice(0,18)||x[0],I=62;do m.font=`bold ${I}px ${Om}`,I-=2;while(m.measureText(A).width>640&&I>18);m.textAlign="center",m.textBaseline="middle",m.fillText(A,y+340,w+50+3),m.textBaseline="alphabetic"})}),c=new Xe({uv:2}),u=new Xe,l=Y.map.roads.filter((m)=>/trunk|second|tert|uncl|resid/.test(m.t)&&!m.b),g=new Set,p=(m,x)=>{let _=1e9;for(let y of l)for(let w of y.p){let C=(w[0]-m)**2+(w[1]-x)**2;if(C<_)_=C}return Math.sqrt(_)};n.forEach((m,x)=>{let _=Y.hit(m[1],m[2]);if(!_){for(let[W,X]of[[5,0],[-5,0],[0,5],[0,-5],[9,9],[-9,9],[9,-9],[-9,-9],[14,0],[-14,0],[0,14],[0,-14]])if(_=Y.hit(m[1]+W,m[2]+X),_)break}if(!_||_.a<25||_.solid)return;let y=-1e9,w=null;if(_.r.forEach((W,X)=>{let j=_.r[(X+1)%_.r.length],et=Math.hypot(j[0]-W[0],j[1]-W[1]);if(et<3.2)return;let gt=-(j[1]-W[1])/et,ct=(j[0]-W[0])/et,tt=(W[0]+j[0])/2,K=(W[1]+j[1])/2,rt=Math.min(et,16)*0.5-p(tt+gt*4,K+ct*4);if(rt>y)y=rt,w=[tt,K,gt,ct,et]}),!w)return;let[C,b,A,I,k]=w,P=_.cx.toFixed(0)+_.cz.toFixed(0),N=0;while(g.has(P+N))N++;g.add(P+N);let D=Math.min(k*0.9,/歯科|クリニ|医院|保育|薬局/.test(m[0])?5.2:8.5),z=D*100/680,E=_.g+Math.min(_.h-z-0.15,3.35+N*(z+0.25));if(E<_.g+2)return;let T=0.34,M=I,S=-A,R=[C+A*T-M*D/2,E,b+I*T-S*D/2],L=[C+A*T+M*D/2,E,b+I*T+S*D/2],F=x%6/6,B=F+0.16666666666666666,U=(x/6|0)/r,V=U+1/r;c.quad(R,L,[L[0],E+z,L[2]],[R[0],E+z,R[2]],[{uv:[F,V]},{uv:[B,V]},{uv:[B,U]},{uv:[F,U]}]),u.col=[0.35,0.36,0.37],u.box(C+A*(T-0.17),E-0.05,b+I*(T-0.17),D+0.1,z+0.1,0.3,Math.atan2(S,M),!0)});let v=new se(c.geo(),aa(h,1.25));v.receiveShadow=!0,t.add(v);let d=new se(u.geo(),eo());d.castShadow=!0,t.add(d)}var If=(t,e,n,i,s,a,r,o,f,h=1.3,c=40)=>{let u=jc(Math.round(r*c),Math.round(o*c),(d)=>{d.scale(c,c),f(d,r,o)}),l=new Xe({uv:2}),g=a,p=-s;l.quad([e-g*r/2,n,i-p*r/2],[e+g*r/2,n,i+p*r/2],[e+g*r/2,n+o,i+p*r/2],[e-g*r/2,n+o,i-p*r/2],Lf);let v=new se(l.geo(),aa(u,h));return v.castShadow=!0,t.add(v),v};function Vm(t,e,n){let i=1e9,s=null;return t.r.forEach((a,r)=>{let o=t.r[(r+1)%t.r.length],f=o[0]-a[0],h=o[1]-a[1],c=Math.hypot(f,h);if(c<4)return;let u=Et(((e-a[0])*f+(n-a[1])*h)/(c*c),0.12,0.88),l=a[0]+f*u,g=a[1]+h*u,p=Math.hypot(l-e,g-n);if(p<i)i=p,s=[l-h/c*0.25,g+f/c*0.25,-h/c,f/c,c]}),s}function uy(t){let e=Y.hit(605,832);if(!e)return;let n=e.g+e.h,i="#b5177b",s=(c,u,l)=>{c.fillStyle=i,c.fillRect(0,0,u,l),gi(c,"AEON",u/2,l*0.74,l*0.66,"#fff","900","center")},a=(c,u,l)=>{c.fillStyle="#15151a",c.fillRect(0,0,u,l),gi(c,"AEON CINEMA",u/2,l*0.68,l*0.5,"#fff","bold","center")};for(let[c,u,l,g,p,v]of[[660,800,11,4.2,s,-5.6],[560,690,11,4.2,s,-5.6],[690,900,11,4.2,s,-5.6],[575,700,12,2.6,a,-4.5],[530,720,10,3.8,s,-5.4],[560,830,11,4.2,s,-5.6],[640,960,11,4.2,s,-5.6],[600,905,12,2.6,a,-4.5],[630,745,9,2.4,(d,m,x)=>{d.fillStyle="#d3202a",d.fillRect(0,0,m,x),gi(d,"専門店街",m/2,x*0.72,x*0.6,"#fff","bold","center")},-5]]){let d=Vm(e,c,u);if(d)If(t,d[0],n+v,d[1],d[2],d[3],l,g,p)}let r=new Xe;r.col=Jt(13216140),r.box(622,n-0.6,742,12,6.2,5,1.05);let o=new se(r.geo(),eo());o.castShadow=!0,t.add(o);let f=Math.cos(1.05),h=Math.sin(1.05);for(let c of[1,-1])If(t,622-h*2.6*c,n+1.2,742+f*2.6*c,-h*c,f*c,10,3.6,s)}function dy(t){let e=Y.hit(406,352)||Y.hit(402,354);if(!e)return;let n=e.g+e.h,i=(s,a,r)=>{s.fillStyle="#12408f",s.fillRect(0,0,a,r),gi(s,"東横INN",a/2,r*0.74,r*0.62,"#fff","900","center")};for(let[s,a]of[[380,370],[406,385],[430,340],[400,320]]){let r=Vm(e,s,a);if(r)If(t,r[0],n-3.4,r[1],r[2],r[3],Math.min(9.5,r[4]*0.85),2.3,i,1.6)}}function py(t){let e=Y.tollB;if(!e)return;let n=new Xe,i=e.r.length,s=0,a=null;e.r.forEach((b,A)=>{let I=e.r[(A+1)%i],k=Math.hypot(I[0]-b[0],I[1]-b[1]);if(k>s)s=k,a=Math.atan2(I[1]-b[1],I[0]-b[0])});let r=Math.cos(a),o=Math.sin(a),f=e.r.map((b)=>[b[0]*r+b[1]*o,-b[0]*o+b[1]*r]),h=Math.min(...f.map((b)=>b[0])),c=Math.max(...f.map((b)=>b[0])),u=Math.min(...f.map((b)=>b[1])),l=Math.max(...f.map((b)=>b[1])),g=c-h,p=l-u,v=(h+c)/2,d=(u+l)/2,m=(b,A)=>[b*r-A*o,b*o+A*r],x=e.g,_=Math.max(6.4,e.h),y=(b,A,I,k,P,N,D)=>{let z=m(b,A);n.box(z[0],I,z[1],k,P,N,a,D)};n.col=[0.78,0.79,0.78],y(v,d,x+_-1.1,g,1.1,p,!0),n.col=[0.09,0.33,0.19],y(v,d,x+_-0.75,g+0.15,0.42,p+0.15,!0);let w=Math.round(g/6.2);for(let b=0;b<=w;b++){let A=h+1.6+(g-3.2)*b/w;n.col=[0.52,0.52,0.5],y(A,d,x-0.1,1.7,0.32,26),n.col=[0.8,0.7,0.08],y(A,d-13.4,x-0.1,1.2,1,0.7),y(A,d+13.4,x-0.1,1.2,1,0.7),n.col=[0.72,0.74,0.74],y(A,d,x+0.2,1.5,2.5,2.8),n.col=[0.05,0.08,0.1],y(A,d,x+1.25,1.56,0.95,2.3),n.col=[0.6,0.62,0.62];for(let I of[-1,1])y(A,d+I*p*0.34,x,0.38,_-1,0.38);if(b<w){let I=A+(g-3.2)/w/2;n.col=b%3===1?[0.1,0.28,0.62]:[0.42,0.16,0.5];for(let k of[-1,1])y(I,d+k*(p/2+0.12),x+_-2.2,2.6,0.95,0.12,!0);n.col=[0.02,0.55,0.22];for(let k of[-1,1])y(I+1.9,d+k*(p/2+0.12),x+_-2.1,0.7,0.7,0.12,!0)}}let C=new se(n.geo(),eo());C.castShadow=C.receiveShadow=!0,t.add(C)}function qm(t,e){ly(t,e),oy(t),fy(t),uy(t),dy(t),py(t)}var Hi=-620.5,er=-565.7,Yc=11,is=5.78,Xm=[-667,-574];function Km(t,e){let n=new We,i=Y.stdBin,s={roughness:0.72,side:Fe};t.add(n),Y.stdGroup=n;let a=(T,M,S=!0)=>{let R=new se(T,M);return R.castShadow=S,R.receiveShadow=!0,n.add(R),R},r=160,o=2,f=-782,h=-700,c=new Float32Array(r*140).fill(-1),u=[0.8,0.8,0.78];for(let T of Y.std){let M=new Float32Array(i,T.pos,T.n*3),S=T.uv>=0?new Float32Array(i,T.uv,T.n*2):null,R=[],L=[];for(let B=0;B<T.n;B+=3){let U=M.subarray(B*3,B*3+9),V=Math.max(U[1],U[4],U[7]),W=Math.min(U[1],U[4],U[7]),X=(U[0]+U[3]+U[6])/3,j=U[3]-U[0],et=U[4]-U[1],gt=U[5]-U[2],ct=U[6]-U[0],tt=U[7]-U[1],K=U[8]-U[2],rt=et*K-gt*tt,nt=gt*ct-j*K,dt=j*tt-et*ct,wt=Math.hypot(rt,nt,dt)||1,Tt=Math.abs(X-Hi)>44;if(Tt&&Math.abs(nt/wt)<0.12&&V>29)continue;for(let It=0;It<9;It++)R.push(U[It]);if(S)for(let It=0;It<6;It++)L.push(S[B*2+It]);if(Tt&&W>27){let It=(U[5]-U[8])*(U[0]-U[6])+(U[6]-U[3])*(U[2]-U[8]);if(Math.abs(It)<0.001)continue;let Nt=Math.max(0,Math.floor((Math.min(U[0],U[3],U[6])-f)/o)),oe=Math.min(r-1,Math.ceil((Math.max(U[0],U[3],U[6])-f)/o)),_e=Math.max(0,Math.floor((Math.min(U[2],U[5],U[8])-h)/o)),Ue=Math.min(139,Math.ceil((Math.max(U[2],U[5],U[8])-h)/o));for(let q=_e;q<=Ue;q++)for(let Ft=Nt;Ft<=oe;Ft++){let Q=f+Ft*o,at=h+q*o,ot=((U[5]-U[8])*(Q-U[6])+(U[6]-U[3])*(at-U[8]))/It,bt=((U[8]-U[2])*(Q-U[6])+(U[0]-U[6])*(at-U[8]))/It,lt=1-ot-bt;if(ot>=-0.02&&bt>=-0.02&&lt>=-0.02)c[q*r+Ft]=Math.max(c[q*r+Ft],ot*U[1]+bt*U[4]+lt*U[7])}}}let F=new ye;if(F.setAttribute("position",new Qt(R,3)),S)F.setAttribute("uv",new Qt(L,2));F.computeVertexNormals(),a(F,T.t?new ve({map:e[T.t],...s}):new ve({color:13816525,...s}))}let l=(T,M)=>{let S=Et((T-f)/o,0,r-1.01),R=Et((M-h)/o,0,138.99),L=S|0,F=R|0,B=S-L,U=R-F,V=0,W=0;for(let[X,j,et]of[[L,F,(1-B)*(1-U)],[L+1,F,B*(1-U)],[L,F+1,(1-B)*U],[L+1,F+1,B*U]]){let gt=c[j*r+X];if(gt>0)V+=gt*(et+0.0001),W+=et+0.0001}return W>0.02?V/W:-1},g=An(1024,1400,(T,M,S)=>{let R=M/100,L=(W)=>M/2+W*R,F=(W)=>S/2+W*R;T.fillStyle="#3f7a35",T.fillRect(0,0,M,S);for(let W=-10;W<10;W++)T.fillStyle=W%2?"#4b8c3c":"#3d7a33",T.fillRect(L(-37),F(W*5.83),74*R,5.83*R);let B=qe(4);for(let W=0;W<9000;W++)T.fillStyle=`rgba(${B()<0.5?"20,50,15":"160,200,110"},.06)`,T.fillRect(B()*M,B()*S,3,7);T.strokeStyle="rgba(255,255,255,.93)",T.lineWidth=0.16*R;let U=(W,X,j,et)=>T.strokeRect(L(W),F(X),j*R,et*R),V=(W,X,j,et,gt)=>{T.beginPath(),T.arc(L(W),F(X),j*R,et,gt),T.stroke()};U(-34,-52.5,68,105),T.beginPath(),T.moveTo(L(-34),F(0)),T.lineTo(L(34),F(0)),T.stroke(),V(0,0,9.15,0,7);for(let W of[-1,1]){let X=W*52.5;U(-20.16,W<0?X:X-16.5,40.32,16.5),U(-9.16,W<0?X:X-5.5,18.32,5.5),V(0,X-W*11,9.15,W<0?0.64:Math.PI+0.64,W<0?Math.PI-0.64:2*Math.PI-0.64)}},{flipY:!1});{let T=new Xe({uv:2});T.quad([Hi-47,is,er+72],[Hi+47,is,er+72],[Hi+47,is,er-72],[Hi-47,is,er-72],[{uv:[0.03,0.996]},{uv:[0.97,0.996]},{uv:[0.97,0.004]},{uv:[0.03,0.004]}]),a(T.geo(),new ve({map:g,roughness:0.95}),!1)}let p=new Xe,v=new Xe({uv:2});for(let T of[-1,1]){let M=er+T*52.5;p.col=[0.9,0.9,0.9];for(let S of[-3.66,3.66])p.cyl(Hi+S,is,M,0.06,2.44,6);p.bar([Hi-3.66,is+2.44,M],[Hi+3.66,is+2.44,M],0.06);for(let S=0;S<=12;S++){let R=Hi-3.66+S*0.61;p.col=[0.7,0.7,0.7],p.bar([R,is+2.4,M],[R,is,M+T*2],0.012)}}let d=(T,M,S,R)=>{let L=Math.sin(T),F=-Math.cos(T),B=(Math.abs(L/M)**R+Math.abs(F/S)**R)**(-1/R);return[Hi+L*B,er+F*B]},m=(T)=>{let M=Math.abs(Math.sin(T));return jn(0.36,0.93,M)},x=[[0,6.9,7.1,1],[0.02,7.4,7.6,0],[0.29,11.2,13.4,0],[0.295,11.6,16.2,1],[0.33,12.2,16.4,2],[0.57,16.6,26,0],[0.575,16.9,29.6,1],[0.6,17.2,29.8,2],[0.955,23,42,0],[1,23,42,2]],_=64,y=(T)=>d(T,122,119,2.1),w=(T)=>d(T,45.6,70.5,6);for(let T of[-1,1]){let S=Math.PI-0.3,R=(K,rt)=>{let nt=T*Ot(0.3,S,K/_),dt=w(nt),wt=y(nt),[Tt,It,Nt]=x[rt],oe=m(nt);return[Ot(dt[0],wt[0],Tt),Ot(It,Nt,oe),Ot(dt[1],wt[1],Tt)]},L=0;for(let K=0;K<_;K++){let rt=R(K,5),nt=R(K+1,5),dt=Math.hypot(rt[0]-nt[0],rt[2]-nt[2]);for(let wt=0;wt<x.length-1;wt++){let Tt=R(K,wt),It=R(K+1,wt),Nt=R(K+1,wt+1),oe=R(K,wt+1),_e=x[wt+1][3],Ue=x[wt][0]*80,q=x[wt+1][0]*80,Ft=wt<2?0:wt<5?1:2,Q=[[L,Ue],[L+dt,Ue],[L+dt,q],[L,q]].map((at)=>({uv:[at[0]/64,_e===0?(Ft*86+(at[1]-[1.6,26.4,48][Ft])/28*84+1)/260:0.999]}));if(v.col=_e===0?[1,1,1]:[0.6,0.6,0.58],T>0)v.quad(Tt,oe,Nt,It,[Q[0],Q[3],Q[2],Q[1]]);else v.quad(Tt,It,Nt,oe,Q)}L+=dt}let F=(K,rt,nt)=>{let dt=T*Ot(0.3,S,K/_),wt=d(dt,122+nt,119+nt,2.1),Tt=Ot(Yc-0.3,Ot(24.2,43.2,m(dt)),rt);return[wt[0],Tt,wt[1]]},B=[[0,0],[0.16,0],[0.17,-2.2],[0.27,-2.2],[0.28,0],[0.56,0],[0.8,4.6],[0.93,8.4],[1,8.8]];for(let K=0;K<_;K++){let rt=Math.abs(K+0.5-_/2)/_,nt=rt<0.13;for(let Nt=0;Nt<B.length-1;Nt++){let oe=F(K,...B[Nt]),_e=F(K+1,...B[Nt]),Ue=F(K+1,...B[Nt+1]),q=F(K,...B[Nt+1]),Ft=Nt===2;if(p.col=Ft?[0.05,0.06,0.07]:Nt===1||Nt===3?[0.55,0.55,0.53]:Nt>4&&Nt<7?[0.62,0.615,0.59]:u,nt&&(Nt===4||Nt===0))p.col=[0.1,0.2,0.36];if(T>0)p.quad(_e,oe,q,Ue);else p.quad(oe,_e,Ue,q)}let dt=F(K,1,8.8),wt=F(K+1,1,8.8),Tt=R(K+1,9),It=R(K,9);if(p.col=u,T>0)p.quad(wt,dt,It,Tt);else p.quad(dt,wt,Tt,It);if(K%2===0){let Nt=F(K,0.5,0.05),oe=F(K,0.93,8.2),_e=F(K,0.93,1.5);p.col=[0.84,0.84,0.82],p.bar(Nt,oe,0.42,0.3);let Ue=T*Ot(0.3,S,K/_);for(let q=0;q<3;q++){let Ft=0.56+q*0.12,Q=Ft+0.12,at=(ot)=>ot<0.8?(ot-0.56)/0.24*4.6:4.6+(ot-0.8)/0.13*3.8;p.tri(F(K,Ft,at(Ft)),F(K,Q,at(Q)),F(K,Ft,at(Ft)+1.4+q)),p.tri(F(K,Q,at(Q)),F(K,Ft,at(Ft)),F(K,Ft,at(Ft)+1.4+q))}}if(nt&&K%1===0){p.col=[0.55,0.6,0.64];for(let Nt of[0.28,0.37,0.46,0.56])p.bar(F(K,Nt,0.06),F(K+1,Nt,0.06),0.07);p.bar(F(K,0.28,0.06),F(K,0.56,0.06),0.07)}if(!nt&&K%8===3){p.col=[0.13,0.15,0.17];for(let Nt of[0.34,0.42,0.5]){let oe=F(K,Nt,0),_e=F(K+1,Nt,0),Ue=F(K+1,Nt,3.2),q=F(K,Nt,3.2);p.quad(oe,_e,Ue,q),p.quad(q,Ue,_e,oe),p.bar([q[0],q[1]+1,q[2]],[Ue[0],Ue[1]+1,Ue[2]],0.05)}p.bar(F(K,0.3,3.1),F(K,0.52,3.1),0.16),p.bar(F(K+1,0.3,3.1),F(K+1,0.52,3.1),0.16)}}p.col=[0.5,0.45,0.38];for(let K=0;K<_;K++){let rt=(It,Nt)=>{let oe=T*Ot(0.3,S,It/_),_e=d(oe,Nt,Nt-1.5,2);return[_e[0],Yc-0.06,_e[1]]},nt=rt(K,118),dt=rt(K+1,118),wt=rt(K+1,139),Tt=rt(K,139);if(T>0)p.quad(nt,Tt,wt,dt);else p.quad(dt,wt,Tt,nt)}let U=T<0?Xm[0]:Xm[1],V=T<0?-688:-683,W=T<0?-443:-449,X=36,j=12,et=[],gt=(K)=>{let rt=U;for(let nt=1;nt<110;nt++){let dt=U+T*nt,wt=Math.round((dt-f)/o),Tt=Math.round((K-h)/o);if(c[Tt*r+wt]>0)rt=dt;else if(nt>3)break}return rt};for(let K=0;K<=X;K++)et.push(gt(Ot(V,W,K/X)));for(let K=0;K<2;K++)for(let rt=1;rt<X;rt++)et[rt]=(et[rt-1]+et[rt]*2+et[rt+1])/4;let ct=(K,rt,nt)=>{let dt=Ot(V,W,K/X),wt=Ot(U+T*0.6,et[K]-T*0.4,rt),Tt=l(wt,dt);if(Tt<0)Tt=l(Ot(wt,U,0.06),dt);if(Tt<0)Tt=40;return[wt,Tt-nt,dt]},tt=(K,rt)=>1.1+(2+4.6*Math.sin(Math.PI*Et(K/X,0.04,0.96)))*(1-0.72*rt);for(let K=0;K<X;K++)for(let rt=0;rt<j;rt++){let nt=rt/j,dt=(rt+1)/j,wt=ct(K,nt,0.9),Tt=ct(K+1,nt,0.9),It=ct(K+1,dt,0.9),Nt=ct(K,dt,0.9);if(p.col=rt%2?[0.62,0.62,0.57]:[0.55,0.55,0.5],T>0)p.quad(Nt,It,Tt,wt);else p.quad(wt,Tt,It,Nt)}p.col=[0.33,0.35,0.35];for(let K=0;K<=X;K++){if(Math.abs(et[K]-U)<5)continue;for(let rt=0;rt<j;rt++){let nt=rt/j,dt=(rt+1)/j,wt=ct(K,nt,tt(K,nt)),Tt=ct(K,dt,tt(K,dt)),It=ct(K,(nt+dt)/2,1);if(p.bar(wt,Tt,0.16),p.bar(wt,It,0.1),p.bar(It,Tt,0.1),K<X&&rt%2===0){let Nt=ct(K+1,nt,tt(K+1,nt));p.bar(wt,Nt,0.14),p.bar(wt,ct(K+0.5|0,nt,1),0.08),p.bar(ct(K,nt,1),Nt,0.09)}}}for(let K=0;K<X;K++){p.col=[0.72,0.74,0.75];let rt=ct(K,1,-0.12),nt=ct(K+1,1,-0.12),dt=ct(K+1,1,1.5),wt=ct(K,1,1.5);p.quad(rt,nt,dt,wt),p.quad(wt,dt,nt,rt);let Tt=ct(K,0,-0.1),It=ct(K+1,0,-0.1),Nt=ct(K+1,0,1.6),oe=ct(K,0,1.6);p.col=[0.45,0.52,0.56],p.quad(Tt,It,Nt,oe),p.quad(oe,Nt,It,Tt)}for(let K=4;K<X-3;K++)for(let rt=0;rt<3;rt++){let nt=ct(K,0,2.3),dt=ct(K+1,0,2.3),wt=Ot(nt[0],dt[0],rt/3)-T*0.5,Tt=Ot(nt[1],dt[1],rt/3),It=Ot(nt[2],dt[2],rt/3);Y.flood||=[],Y.flood.push([wt,Tt,It,-T])}p.col=[0.36,0.38,0.39];for(let K of[1,X-1]){let rt=ct(K,0.1,1.5),nt=Ot(V,W,K/X);for(let[dt,wt]of[[0,0],[T*5,0],[0,K===1?7:-7],[T*5,K===1?7:-7]])p.bar([rt[0]+dt,Yc-0.2,nt+wt],[rt[0]+dt,ct(Et(K+(wt?K===1?1:-1:0),0,X),0.15,2)[1],nt+wt],0.55);for(let dt=Yc+4;dt<rt[1]-5;dt+=5)p.bar([rt[0],dt,nt],[rt[0]+T*5,dt+5,nt],0.22),p.bar([rt[0]+T*5,dt,nt],[rt[0],dt+5,nt],0.22),p.bar([rt[0],dt,nt],[rt[0]+T*5,dt,nt],0.22)}for(let K=5;K<_-4;K+=3){let rt=F(K,1,3),nt=null,dt=1e9;for(let[wt,Tt]of[[0,0.72],[0,0.9]]){let It=Et(Math.round((rt[2]-V)/(W-V)*X)+wt,1,X-1),Nt=Et((rt[0]-U)/(et[It]-U),0.1,0.97),oe=ct(It,Et(Nt+(Tt-0.8)*0.5,0.05,0.97),tt(It,Nt));p.col=[0.4,0.42,0.43],p.bar(rt,oe,0.3);let _e=Math.hypot(oe[0]-rt[0],oe[2]-rt[2]);if(_e<dt)dt=_e,nt=oe}}}let C=An(1024,1024,(T,M,S)=>{let R=qe(12);T.fillStyle="#9aa0a1",T.fillRect(0,0,M,S);let L=M/64,F=S/260;for(let B=0;B<3;B++){let U=B*86;for(let W=0;W<8;W++){let X=W*8,j=R(),et=B===0?[34,58,104]:j<0.3?[58,142,104]:j<0.66?[70,104,150]:[150,164,172];for(let gt=0;gt<22;gt++)for(let ct=0;ct<14;ct++){let tt=0.82+R()*0.3;T.fillStyle=`rgb(${et.map((K)=>K*tt|0).join()})`,T.fillRect((X+0.8+ct*0.47)*L,(U+2+gt*82/22)*F,0.41*L,2.3109090909090906*F)}}}},{flipY:!1});C.wrapS=ds;let b=(T)=>(T.onBeforeCompile=(M)=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <map_fragment>",`if(abs(vQ.x+620.5)<46.2)discard;
#include <map_fragment>`)},T);a(v.geo(),b(new ve({map:C,vertexColors:!0,roughness:0.8,side:Fe}))),a(p.geo(),new ve({vertexColors:!0,roughness:0.62,side:Fe}));let A=new ve({color:15265006,emissive:15397631,emissiveIntensity:0}),I=new wn(new Ui(0.5,0.75,1.5),A,Y.flood.length),k=new Be;Y.flood.forEach((T,M)=>{k.position.set(T[0],T[1],T[2]),k.rotation.set(0,0,T[3]*-0.7),k.updateMatrix(),I.setMatrixAt(M,k.matrix)}),n.add(I),Y.floodMat=A;let P='"BIZ UDPGothic","Hiragino Sans",Meiryo,sans-serif',N=(T,M,S,R,L,F,B)=>{let U=new se(new Ei(L,F),B);if(U.position.set(T,M,S),R<0)U.rotation.y=Math.PI;return n.add(U),U},D=An(1024,72,(T,M,S)=>{T.fillStyle="#d0d1cc",T.fillRect(0,0,M,S),T.fillStyle="#20282d",T.font=`900 58px ${P}`,T.textAlign="center",T.fillText("SAITAMA STADIUM 2002",M/2,58,M-20)});Y.stdSign=N(-620.5,21.6,-445.4,1,27,1.9,aa(D,0.5));let z=An(1024,420,(T,M,S)=>{let R=T.createLinearGradient(0,0,M,0);R.addColorStop(0,"#a30f1c"),R.addColorStop(1,"#d81f2e"),T.fillStyle=R,T.fillRect(0,0,M,S),T.fillStyle="#fff",T.textAlign="center",T.font=`900 96px ${P}`,T.fillText("SAITAMA",M/2,180),T.fillText("STADIUM 2002",M/2,300,M-60)}),E=aa(z,1.6,{roughness:0.3});Y.vis=[N(-620.5,33.2,-681.6,1,25,9.6,E),N(-620.5,32,-454.4,-1,25,9.6,E)]}var nr=[{id:"station",name:"浦和美園駅",kind:"埼玉高速鉄道の終点",x:288,z:453,up:25,text:"埼玉高速鉄道の終点。ホームは地上にあり、南へ出た電車は500mほど先で地下へ潜ります。",view:{x:292,z:462,d:210,yaw:0.55,pitch:0.42},walk:[352,424,1.75,1.8,0.1]},{id:"stadium",name:"埼玉スタジアム2002",kind:"サッカー専用スタジアム",x:-617,z:-565,up:62,text:"2002年のワールドカップで使われた、国内最大級のサッカー専用スタジアム。",rows:[["収容","約63,700人"],["開場","2001年"]],view:{x:-615,z:-560,d:430,yaw:0.7,pitch:0.42},walk:[-585,-372,0.15,1.8,0.1]},{id:"aeon",name:"イオンモール浦和美園",kind:"大型ショッピングモール",x:605,z:830,up:30,text:"全長300mを超える大型モール。屋上と北側の立体駐車場も再現しています。",view:{x:610,z:830,d:430,yaw:0.95,pitch:0.48},walk:[702,742,1.1,1.8,0.08]},{id:"depot",name:"浦和美園車両基地",kind:"電車の車庫",x:4,z:141,up:14,text:"埼玉高速鉄道の車両基地。2000系が並ぶ線路の横を、スタジアムへの歩行者専用道が通ります。",view:{x:10,z:130,d:260,yaw:0.9,pitch:0.45},walk:[152,232,0.98,1.8,0.02]},{id:"condo",name:"マンション街",kind:"美園の高層住宅",x:560,z:100,up:62,text:"駅の北東に並ぶ高層マンション。ベランダのガラスまで作っています。",view:{x:560,z:100,d:380,yaw:0.5,pitch:0.34},walk:[430,205,-0.8,1.8,0.16]},{id:"toll",name:"東北自動車道 浦和料金所",kind:"高速道路の本線料金所",x:-345,z:520,up:14,text:"東北自動車道の起点近くにある本線料金所です。",view:{x:-345,z:520,d:260,yaw:0.45,pitch:0.4}},{id:"river",name:"綾瀬川のほとり",kind:"川と田んぼ",x:1050,z:-520,up:6,text:"街の東を流れる綾瀬川。区画整理の街並みから、田んぼの風景へ切り替わります。",view:{x:1050,z:-520,d:420,yaw:0.4,pitch:0.35}},{id:"r463",name:"国道463号と店の並び",kind:"ロードサイド",x:960,z:1000,up:14,text:"東西に走る国道463号の沿道に、大型店が並びます。",view:{x:960,z:1000,d:260,yaw:0.3,pitch:0.4}}],Nf=[{name:"浦和美園",text:"高さも建物の形も、国の3D都市データと航空写真から起こした実寸の街です。",a:{x:180,z:250,d:1250,yaw:0.75,pitch:0.46},b:{yaw:1.15,d:1080},T:9},{name:"浦和美園駅",text:"埼玉高速鉄道の終点。白い駅舎の南から、地上のホームに電車が入ってきます。",a:{x:300,z:480,d:175,yaw:0.35,pitch:0.3,up:6},b:{yaw:1,d:150},T:11},{name:"マンション街",text:"駅の北東に並ぶ高層住宅。",a:{x:555,z:110,d:330,yaw:0.2,pitch:0.22,up:14},b:{yaw:0.75},T:9},{name:"イオンモール浦和美園",text:"南北300m超の大型モール。屋上も駐車場になっています。",a:{x:610,z:800,d:360,yaw:1.5,pitch:0.34,up:6},b:{yaw:1,d:320},T:10},{name:"車両基地とスタジアム通り",text:"試合の日は、線路沿いの歩行者専用道が人で埋まります。",a:{x:60,z:160,d:190,yaw:1,pitch:0.26,up:4},b:{x:-90,z:10},T:11},{name:"埼玉スタジアム2002",text:"約6万3,700人を収容する、サッカー専用スタジアム。",a:{x:-615,z:-555,d:370,yaw:0.55,pitch:0.2,up:14},b:{yaw:1.35,pitch:0.42,d:330},T:14}];function jm(){let t=document.querySelector("#labels"),e=[],n=(h,c,u,l,g,p,v)=>{let d=document.createElement("div");d.className="lb "+c,d.innerHTML="<span></span>",d.firstChild.textContent=h,t.append(d);let m={e:d,x:u,y:l,z:g,pr:p,far:v,on:!1,w:0};return e.push(m),m};for(let h of nr)n(h.name,"big",h.x,ie(h.x,h.z)+h.up,h.z,0,5200);{let h=n("キャンピングカー","big",0,0,0,0,1600);Y.camperLabel=(c,u)=>{h.x=c.x,h.y=c.y+3.1,h.z=c.z,h.far=u?0:1600}}let i=new Set(nr.map((h)=>h.name)),s=/transit|bicycle|artwork|grandstand|parking|^etc$|^yes$|station$/,a={neighbourhood:[1,2400,"area"],quarter:[1,2400,"area"],school:[2,1000,""],university:[2,1100,""],park:[3,700,"green"],mall:[2,900,""],supermarket:[3,600,""],hotel:[3,800,""],library:[3,500,""],fire_station:[3,600,""],place_of_worship:[4,380,""],pitch:[4,420,"green"]};for(let[h,c,u,l]of Y.map.poi){if(s.test(l)||i.has(h)||/イオンモール|スタンド$|\(/.test(h))continue;i.add(h);let[g,p,v]=a[l]||[5,240,""],d=Y.hit(c,u);n(h,v,c,(d?d.g+d.h:ie(c,u))+(v==="area"?40:2.5),u,g,p)}let r=new st,o=[],f=0;Y.labels=(h,c,u,l,g)=>{if(document.body.classList.contains("nolabel")||document.body.classList.contains("clean"))return;if(f++%6===0){o.length=0;let v=[];for(let x of e){let _=Math.hypot(x.x-h.position.x,x.y-h.position.y,x.z-h.position.z);x.d=_,x.want=!1;let y=x.far;if(l==="walk")y=Math.min(y,x.pr===0?900:170);if(_>y||x.e.classList.contains("area")&&(_<260||l==="walk"))continue;if(r.set(x.x,x.y,x.z).project(h),r.z>1||Math.abs(r.x)>1.05||r.y>0.96||r.y<-1)continue;if(g<60){let w=!1,C=Math.min(40,_/4|0);for(let b=1;b<C;b++){let A=b/C,I=h.position.x+(x.x-h.position.x)*A,k=h.position.z+(x.z-h.position.z)*A,P=h.position.y+(x.y-h.position.y)*A,N=Y.hit(I,k);if(N&&N.g+N.h>P+0.5&&Math.hypot(I-x.x,k-x.z)>25){w=!0;break}}if(w)continue}v.push(x)}v.sort((x,_)=>x.pr-_.pr||x.d-_.d);let d=0,m=c<760?14:34;for(let x of v){if(d>=m)break;r.set(x.x,x.y,x.z).project(h);let _=(r.x*0.5+0.5)*c,y=(0.5-r.y*0.5)*u,w=(x.w||=x.e.offsetWidth||90)/2+5,C=x.pr?24:34;if(o.some((b)=>Math.abs(b[0]-_)<b[2]+w&&Math.abs(b[1]-y)<(b[3]+C)/2+2))continue;o.push([_,y,w,C]),x.want=!0,d++}}for(let v of e){if(v.want!==v.on)v.on=v.want,v.e.classList.toggle("on",v.on);if(v.on)r.set(v.x,v.y,v.z).project(h),v.e.style.transform=`translate(${((r.x*0.5+0.5)*c).toFixed(1)}px,${((0.5-r.y*0.5)*u).toFixed(1)}px) translate(-50%,-100%)`}}}var ln=2.65,my=0.308,oa=0.7075,ra={head:{value:0},brake:{value:0},inn:{value:1},clear:{value:0}};function gy(t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(a)=>new Uint8Array(t,4+e+a[0],a[1]),s={};for(let[a,r]of Object.entries(n.parts)){let o=(m,x)=>{let _=new Uint8Array(r.nv*x);return zn.decodeVertexBuffer(_,r.nv,x,i(m)),_.buffer},f=(m)=>{let x=new Uint32Array(m[2]);return zn.decodeIndexBuffer(new Uint8Array(x.buffer),m[2],4,i(m)),new Ae(x,1)},h=new Uint16Array(o(r.p,8)),c=new Int8Array(o(r.n,4)),u=new Uint8Array(o(r.c,4)),l=new Float32Array(r.nv*3),g=new Float32Array(r.nv*3),p=new Uint8Array(r.nv*4),v=new Uint8Array(r.nv*4);for(let m=0;m<r.nv;m++){let x=n.mats[h[m*4+3]];for(let _=0;_<3;_++)l[m*3+_]=r.lo[_]+h[m*4+_]*r.sc,g[m*3+_]=x.c[_],v[m*4+_]=u[m*4+_];if(p.set([x.r*255,x.m*255,x.k*255,x.e*60],m*4),v[m*4+3]=(x.a??1)*255,x.e===1&&l[m*3]>0)p[m*4+3]=0}let d={position:new Ae(l,3),normal:new Ae(c,4,!0),color:new Ae(g,3),aM:new Ae(p,4,!0),aL:new Ae(v,4,!0)};s[a]=r.i.map((m)=>{let x=new ye;for(let _ in d)x.setAttribute(_,d[_]);return x.setIndex(f(m)),x.computeBoundingSphere(),x}),s[a].at=r.at,s[a].lo=r.lo}return{parts:s,quads:n.quads}}var xy="varying vec4 vM,vL;uniform float uNight,uHead,uBrake,uInn,uClear;";function Ff(t,e,n){return t.customProgramCacheKey=()=>"camper"+e,t.onBeforeCompile=(i)=>{Object.assign(i.uniforms,{uNight:he.uNight,uHead:ra.head,uBrake:ra.brake,uInn:ra.inn,uClear:ra.clear}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aM,aL;varying vec4 vM,vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=aM;vL=aL;`),i.fragmentShader=n(i.fragmentShader.replace("#include <common>",`#include <common>
`+xy).replace("#include <roughnessmap_fragment>","float roughnessFactor=vM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"))},t}var by=()=>Ff(new Ba({vertexColors:!0,clearcoat:1,clearcoatRoughness:0.05,side:Fe}),"body",(t)=>t.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=vM.z;`).replace("#include <aomap_fragment>","float vao=vL.r;reflectedLight.indirectDiffuse*=vao;{float so=computeSpecularOcclusion(saturate(dot(geometryNormal,geometryViewDir)),vao,material.roughness);reflectedLight.indirectSpecular*=so;clearcoatSpecularIndirect*=so;}").replace("#include <emissivemap_fragment>","float kd=vM.w*4.25;if(kd>1.5)totalEmissiveRadiance+=vec3(1.7,.03,.02)*(.03+uHead*.75+uBrake*2.6);else if(kd>.5)totalEmissiveRadiance+=vec3(1.,.95,.84)*uHead*7.;")),vy=()=>Ff(new ve({vertexColors:!0,side:Fe}),"inside",(t)=>t.replace("#include <aomap_fragment>","vec3 bk=vL.rgb*vL.rgb*4.;reflectedLight.directDiffuse*=.55;reflectedLight.indirectDiffuse=diffuseColor.rgb*bk*uInn;reflectedLight.indirectSpecular*=mix(min(1.,dot(bk,vec3(.6)))*.35,.8,step(.95,vM.y)*step(vM.x,.05));").replace("#include <emissivemap_fragment>","if(vM.w*4.25>2.5)totalEmissiveRadiance+=vec3(1.,.72,.42)*uNight*1.2;")),_y=()=>Ff(new ve({color:0,transparent:!0,depthWrite:!1,side:Fe,forceSinglePass:!0,blending:Jo,blendSrc:Zo,blendDst:$o,blendEquation:fs}),"glass",(e)=>e.replace("float roughnessFactor=vM.x;","float roughnessFactor=.03;diffuseColor.a=vL.a*(1.-uClear*.75);").replace("#include <aomap_fragment>","float rf=1.-uClear*.93;reflectedLight.indirectSpecular*=rf;reflectedLight.directSpecular*=rf;"));async function Ym(t,e,n){await zn.ready;let{parts:i,quads:s}=gy(e),a=new We,r=new We,o={body:by(),inside:vy(),glass:_y()},f=[],h=[];t.add(a),a.add(r);let c=(T)=>{let M=new We;return M.rotation.y=Math.PI,M.position.x=ln/2,T.add(M),M},u=c(r),l=(T,M,S={})=>{let R=new se(T,M);return R.castShadow=R.receiveShadow=!0,Object.assign(R,S)},g=l(i.body[0],o.body),p=l(i.inside[0],o.inside,{castShadow:!1}),v=l(i.glass[0],o.glass,{castShadow:!1,receiveShadow:!1,renderOrder:3});u.add(g,p,v);let d=new wn(i.wheel[0],o.body,4);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,a.add(d);let m=new We,x=new st(0.78,0.62,0).normalize(),_=l(i.steer[0],o.inside,{castShadow:!1});m.position.set(...i.steer.at),m.add(_),u.add(m);let y=(T,M)=>{let S=new ye;S.setAttribute("position",new Qt(T.flatMap((L)=>L.slice(0,3)),3)),S.setAttribute("uv",new Qt(T.flatMap((L)=>[L[3],-L[4]]),2));let R=new se(S,M);return u.add(R),R},w={tM:{value:n.mini},uC:{value:new Kt},uA:{value:0},uS:{value:new Kt},uK:{value:1}},C=y(s.screen,new Zn({side:Fe,uniforms:w,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D tM;uniform vec2 uC,uS;uniform float uA,uK;void main(){vec2 p=(v-vec2(.5,.38))*vec2(1.,.56);float c=cos(uA),s=sin(uA);vec2 q=vec2(p.x*c-p.y*s,p.x*s+p.y*c);vec3 m=texture2D(tM,uC+q*uS).rgb;m=mix(vec3(dot(m,vec3(.3,.6,.1))),m,.7)*1.5+.05;vec2 a=p*22.;float t=max(abs(a.x)*1.7+a.y-.55,-a.y-.55+abs(a.x)*.7);m=mix(m,vec3(1.),smoothstep(.22,.12,t));m=mix(m,vec3(.85,.06,.04),smoothstep(.06,-.02,t));gl_FragColor=vec4(m*uK,1.);}"})),b=document.createElement("canvas");b.width=512,b.height=224;let A=b.getContext("2d"),I=new xs(b);I.colorSpace=Vn;let k=y(s.gauge.map((T)=>[T[0]+0.019,T[1]+0.0058,T[2],T[3],T[4]]),new wi({map:I,side:Fe})),P="",N=(T,M,S)=>{let R=Math.round(T)+M+Math.floor(S*60);if(R===P)return;P=R;let L=A,F=150,B=122,U=92,V=(X)=>(140+X/140*260)*Math.PI/180;L.fillStyle="#050607",L.fillRect(0,0,512,224),L.strokeStyle=L.fillStyle="#e9eef0",L.textAlign="center",L.textBaseline="middle",L.font="bold 17px sans-serif";for(let X=0;X<=140;X+=10){let j=V(X),et=X%20?7:13;if(L.lineWidth=X%20?2:4,L.beginPath(),L.moveTo(F+Math.cos(j)*U,B+Math.sin(j)*U),L.lineTo(F+Math.cos(j)*(U-et),B+Math.sin(j)*(U-et)),L.stroke(),X%20===0)L.fillText(X,F+Math.cos(j)*(U-28),B+Math.sin(j)*(U-28))}let W=V(Math.min(140,T));L.strokeStyle="#ff5a36",L.lineWidth=5,L.beginPath(),L.moveTo(F,B),L.lineTo(F+Math.cos(W)*(U-10),B+Math.sin(W)*(U-10)),L.stroke(),L.fillStyle="#15181a",L.beginPath(),L.arc(F,B,13,0,7),L.fill(),L.fillStyle="#e9eef0",L.font="bold 58px sans-serif",L.fillText(M,380,92),L.font="26px sans-serif",L.fillText(`${Math.floor(S)}:${String(Math.floor(S%1*60)).padStart(2,"0")}`,380,158),I.needsUpdate=!0},D=new Be,z=new si().setFromBufferAttribute(i.body[0].attributes.position),E={root:a,body:r,front:ln/2-z.min.x,back:z.max.x-ln/2,height:z.max.y,light:ra,tris:i.body[0].index.count/3,wheels(T,M,S){for(let R=0;R<4;R++){let L=R<2,F=R%2?1:-1;D.position.set(L?ln/2:-ln/2,my+T[R],F*oa),D.rotation.set(0,(F<0?Math.PI:0)+(L?M:0),F<0?S:-S,"YXZ"),D.updateMatrix(),d.setMatrixAt(R,D.matrix)}d.instanceMatrix.needsUpdate=!0,_.quaternion.setFromAxisAngle(x,M*9)},lod(T,M){let S=T>55?1:0;if(g.geometry!==i.body[S])g.geometry=i.body[S],d.geometry=i.wheel[S],v.geometry=i.glass[S];p.visible=_.visible=T<40,C.visible=k.visible=T<14,ra.clear.value=Ot(ra.clear.value,M?1:0,0.2),a.visible=T<2600},dash(T,M,S,R,L,F,B,U){w.uC.value.set((T-S.x0)/(S.x1-S.x0),(M-S.z0)/(S.z1-S.z0)),w.uS.value.set(190/(S.x1-S.x0),-190/(S.z1-S.z0)),w.uA.value=R-Math.PI/2,w.uK.value=0.12+U*0.75,k.material.color.setScalar(0.15+U*0.7),N(L,F,B)}};return E.wheels([0,0,0,0],0,0),E}var Jm=(t)=>(t%=2*Math.PI,t>Math.PI?t-2*Math.PI:t<-Math.PI?t+2*Math.PI:t),Jc=(t)=>{let e=new Map,n=(s,a)=>s*4096+a,i=(s)=>Math.floor(s/t)+2048;return{add(s,a,r,o=a,f=r){for(let h=i(a);h<=i(o);h++)for(let c=i(r);c<=i(f);c++){let u=n(h,c);e.has(u)?e.get(u).push(s):e.set(u,[s])}},near(s,a,r,o){for(let f=i(s-r);f<=i(s+r);f++)for(let h=i(a-r);h<=i(a+r);h++){let c=e.get(n(f,h));if(c){for(let u of c)if(!o.includes(u))o.push(u)}}return o},cell(s,a){return e.get(n(i(s),i(a)))}}};function Zm(t,e,n){let i=Y.map.region,a=(t.front-t.back)/2,r=(t.front+t.back)/2,l={x:0,y:0,z:0,h:0,v:0,st:0,a:0,roll:0,gear:"P",on:!1,hit:0,out:0},g={view:0,d:9.2,yaw:0,off:0,offp:0,hold:0},p=[0,0,0,0],v=[0,0,0,0],d={y:0,vy:0,p:0,vp:0,r:0,vr:0},m=()=>Math.cos(l.h),x=()=>-Math.sin(l.h),_=Jc(24),y=Jc(12),w=Jc(12);for(let Q of Y.decks){let at=Q[6];_.add(Q,Math.min(Q[0],Q[2])-at,Math.min(Q[1],Q[3])-at,Math.max(Q[0],Q[2])+at,Math.max(Q[1],Q[3])+at)}let C=(Q,at,ot,bt=0)=>{let lt=Q[2]-Q[0],Rt=Q[3]-Q[1],Ct=lt*lt+Rt*Rt||1,G=((at-Q[0])*lt+(ot-Q[1])*Rt)/Ct,O=Math.sqrt(Ct),Z=bt?0:0.7;if(G*O<-Z||G*O>O+Z||Math.abs((at-Q[0])*Rt-(ot-Q[1])*lt)/O>Q[6]-bt)return null;return Q[4]+(Q[5]-Q[4])*Et(G,0,1)},b=(Q,at,ot)=>{let bt=vn(Q,at);for(let lt of _.cell(Q,at)||[]){let Rt=C(lt,Q,at);if(Rt!==null&&Rt>bt&&Rt-ot<0.5)bt=Rt}return bt},A=(()=>{let Q;return(at,ot)=>{if(!Q){let Ct=document.createElement("canvas");Ct.width=1344,Ct.height=1408;let G=Ct.getContext("2d",{willReadFrequently:!0});G.drawImage(e.mask.image,0,0,1344,1408);let O=G.getImageData(0,0,1344,1408).data,Z=1892352,ht=new Uint8Array(Z),ft=new Uint8Array(Z),_t=new Uint8Array(Z);for(let St=0;St<Z;St++)ht[St]=O[St*4],ft[St]=O[St*4+1],_t[St]=O[St*4+2];Q={W:1344,H:1408,r:ht,g:ft,b:_t}}let bt=Et((ot-i.z0)/(i.z1-i.z0)*Q.H|0,0,Q.H-1)*Q.W+Et((at-i.x0)/(i.x1-i.x0)*Q.W|0,0,Q.W-1);return[(Q.r[bt]-128)/16,Q.b[bt]/255,Q.g[bt]/255]}})();{let Q=Jc(24);for(let at of Y.map.roads)if(!at.b)for(let ot=1;ot<at.p.length;ot++){let bt=at.p[ot-1],lt=at.p[ot],Rt=at.w/2;Q.add([bt[0],bt[1],lt[0],lt[1],ie(bt[0],bt[1]),ie(lt[0],lt[1]),Rt],Math.min(bt[0],lt[0])-Rt,Math.min(bt[1],lt[1])-Rt,Math.max(bt[0],lt[0])+Rt,Math.max(bt[1],lt[1])+Rt)}for(let at of Y.decks){let ot=at[2]-at[0],bt=at[3]-at[1],lt=Math.hypot(ot,bt);if(lt<0.05)continue;let Rt=bt/lt,Ct=-ot/lt,G=Math.ceil(lt/2.5);for(let O of[-1,1])for(let Z=0;Z<G;Z++){let ht=(xt)=>[at[0]+ot*xt+Rt*O*(at[6]-0.11),at[1]+bt*xt+Ct*O*(at[6]-0.11)],ft=ht(Z/G),_t=ht((Z+1)/G),St=ht((Z+0.5)/G),ut=at[4]+(at[5]-at[4])*(Z+0.5)/G;if((_.cell(St[0],St[1])||[]).some((xt)=>{if(xt===at)return!1;let Lt=C(xt,St[0],St[1],0.5);return Lt!==null&&Math.abs(Lt-ut)<1})||(Q.cell(St[0],St[1])||[]).some((xt)=>{let Lt=C(xt,St[0],St[1]);return Lt!==null&&Math.abs(Lt-ut)<1}))continue;y.add([ft[0],ft[1],_t[0],_t[1],ut],St[0],St[1])}}}for(let[Q,at]of Y.poles)if(A(Q,at)[0]<0.4&&Vc(Q,at)>1.7)w.add([Q,at,0.16],Q,at);for(let[Q,at,ot]of Y.trees)if(!Y.hit(Q,at)&&!Y.noTree(Q,at)&&A(Q,at)[0]<-0.3&&Vc(Q,at)>1.7)w.add([Q,at,Et(ot*0.06,0.08,0.3)],Q,at);for(let[Q,at]of Y.map.towers)for(let ot of[-1,1])for(let bt of[-1,1])w.add([Q+ot*3.3,at+bt*3.3,0.3],Q+ot*3.3,at+bt*3.3);for(let[Q,at,ot,bt,lt]of Y.parkedAt){let Rt=Math.cos(ot),Ct=Math.sin(ot),G=(O,Z)=>[Q+O*Rt-Z*Ct,at+O*Ct+Z*Rt];w.add({r:[G(-bt,-lt),G(bt,-lt),G(bt,lt),G(-bt,lt)]},Q,at)}let I=0,k=(Q,at,ot,bt,lt,Rt=0,Ct=0)=>{let G=Q-l.x,O=at-l.z,Z=G*bt-O*ot,ht=1+Z*Z/2.4,ft=Math.min(lt,0.5)/ht;l.x+=ft*ot,l.z+=ft*bt,l.h-=ft*Z/2.4;let _t=ot*m()+bt*x(),St=l.v*_t-Rt*ot-Ct*bt;if(St<0)l.v-=St*_t*1.12,I=Math.max(I,-St*Math.abs(_t))},P=(Q,at)=>{let ot=Q-l.x,bt=at-l.z,lt=m(),Rt=x();return[ot*lt+bt*Rt-a,bt*lt-ot*Rt]},N=(Q,at)=>{let ot=m(),bt=x();return[l.x+(Q+a)*ot-at*bt,l.z+(Q+a)*bt+at*ot]},D=(Q,at,ot=0)=>{let[bt,lt]=P(Q,at);if(Math.abs(bt)>=r+ot||Math.abs(lt)>=0.94+ot)return!1;let Rt=r+ot-Math.abs(bt),Ct=0.94+ot-Math.abs(lt),G=m(),O=x();if(Rt<Ct){let ht=-Math.sign(bt)||1;return[G*ht,O*ht,Rt]}let Z=-Math.sign(lt)||1;return[-O*Z,G*Z,Ct]},z=[[1,1],[1,0.5],[1,0],[1,-0.5],[1,-1],[0.5,-1],[0,-1],[-0.5,-1],[-1,-1],[-1,0],[-1,1],[-0.5,1],[0,1],[0.5,1]],E=(Q,at,ot)=>{let bt=null;for(let[lt,Rt]of z){let[Ct,G]=N(lt*r,Rt*0.94);if(!Ti(Ct,G,Q))continue;let O=1e9,Z;for(let ht=0,ft=Q.length-1;ht<Q.length;ft=ht++){let _t=Q[ft][0],St=Q[ft][1],ut=Q[ht][0]-_t,xt=Q[ht][1]-St,Lt=Et(((Ct-_t)*ut+(G-St)*xt)/(ut*ut+xt*xt||1),0,1),Zt=_t+ut*Lt-Ct,J=St+xt*Lt-G,yt=Math.hypot(Zt,J);if(yt<O)O=yt,Z=[Zt/(yt||1),J/(yt||1)]}if(!bt||O>bt[4])bt=[Ct,G,Z[0],Z[1],O]}for(let[lt,Rt]of Q){let Ct=D(lt,Rt);if(Ct&&(!bt||Ct[2]>bt[4]))bt=[lt,Rt,Ct[0],Ct[1],Ct[2]]}if(bt)k(...bt,at,ot)},{half:T,wid:M}=n,S=[],R=[],L=[],F=[],B=()=>{S=Y.blocks(l.x,l.z,4),R=w.near(l.x,l.z,4,[]),L=y.near(l.x,l.z,4,[]),F=n.on?n.cars.filter((Q)=>Math.abs(Q.x-l.x)+Math.abs(Q.z-l.z)<13&&Math.abs(Q.py-l.y)<2.5):[]},U=()=>{for(let Q=0;Q<3;Q++){for(let at of F){let ot=Math.cos(at.h),bt=-Math.sin(at.h),lt=T[at.k],Rt=M[at.k],Ct=(ht,ft)=>[at.x+ht*ot-ft*bt,at.z+ht*bt+ft*ot],G=I;I=0;let{x:O,z:Z}=l;if(E([Ct(-lt,-Rt),Ct(lt,-Rt),Ct(lt,Rt),Ct(-lt,Rt)],at.v*ot,at.v*bt),l.x!==O||l.z!==Z)at.v*=0.4;I=Math.max(I,G)}for(let at of R)if(at.r){if(Math.abs(at.r[0][0]-l.x)+Math.abs(at.r[0][1]-l.z)<12)E(at.r)}else{let ot=D(at[0],at[1],at[2]);if(ot)k(at[0],at[1],ot[0],ot[1],ot[2])}for(let at of L){if(l.y<at[4]-1||l.y>at[4]+1.2)continue;let ot=at[2]-at[0],bt=at[3]-at[1],lt=!1;for(let St=0;St<=4&&!lt;St++)lt=!!D(at[0]+ot*St/4,at[1]+bt*St/4,0.1);if(!lt)continue;let Rt=Math.hypot(ot,bt),Ct=bt/Rt,G=-ot/Rt,O=N(0,0),Z=(O[0]-at[0])*Ct+(O[1]-at[1])*G;if(Z<0)Z=-Z,Ct=-Ct,G=-G;let ht=Ct*m()+G*x(),ft=-Ct*x()+G*m(),_t=Math.abs(ht)*r+Math.abs(ft)*0.94+0.1-Z;if(_t>0)k(...N(-Math.sign(ht)*r,-Math.sign(ft)*0.94),Ct,G,_t)}for(let at of S)E(at.r)}},V=(Q)=>{let at=Q<2?ln/2:-ln/2,ot=Q%2?oa:-oa;return[l.x+m()*at-x()*ot,l.z+x()*at+m()*ot]},W=()=>{for(let Q=0;Q<4;Q++){let[at,ot]=V(Q);if(at<i.x0+4||at>i.x1-4||ot<i.z0+4||ot>i.z1-4)return l.out=1,!0;let bt=b(at,ot,p[Q]);if(p[Q]-bt>1.1||bt-p[Q]>0.8)return!0;if(bt-ie(at,ot)<0.3){if(Y.trenchDepth?.(at,ot)>0.2)return!0;let lt=A(at,ot);if(lt[1]>0.6&&lt[0]<-0.4)return!0}}return!1},X=()=>[0,1,2,3].map(V).map(([at,ot],bt)=>b(at,ot,p[bt]));function j(Q,at){if(Q<=0)return;let ot=l.v,bt=l.v>=0?1:-1,lt=0,Rt=0;if(l.out=0,l.v>0.4)lt=at.gas,Rt=at.brake;else if(l.v<-0.4)lt=-at.brake,Rt=at.gas;else lt=at.gas-at.brake;let Ct=Math.atan2((p[0]+p[1]-p[2]-p[3])/2,ln),G=A(l.x,l.z),O=p[0]-ie(...V(0))>0.3?0:(1-jn(-0.6,0.1,G[0]))*jn(0.2,0.5,G[2]),Z=Math.abs(l.v),ht=lt>=0?lt*Math.min(6300,64000/Math.max(Z,1)):lt*Math.min(4200,16000/Math.max(Z,1))*(l.v<-6?0:1);ht-=bt*Math.min(1,Z*2)*(290+1.55*Z*Z+O*(500+130*Z)+(lt?0:420)),ht-=19404*Math.sin(Ct);let ft=(Rt*7.2+(at.hand?5:0))*Q;if(l.v+=ht/1980*Q,l.v=Math.abs(l.v)<ft?0:l.v-Math.sign(l.v)*ft,!lt&&Math.abs(l.v)<0.25)l.v=0;let _t=Math.min(0.62,Math.atan(ln*4.4/Math.max(1,l.v*l.v))),St=-at.steer*_t,ut=(Math.abs(St)<Math.abs(l.st)?1.5:0.95)*Q*(at.fine?2:1);l.st=Et(l.st+Et(St-l.st,-ut,ut),-Math.max(_t,Math.abs(l.st)-1.8*Q),Math.max(_t,Math.abs(l.st)-1.8*Q)),B(),I=0;let xt=Et(Math.ceil(Math.abs(l.v)*Q/0.22),1,5),Lt=Q/xt;for(let Zt=0;Zt<xt;Zt++){let{x:J,z:yt,h:At}=l,Dt=l.x-m()*ln/2+m()*l.v*Lt,Bt=l.z-x()*ln/2+x()*l.v*Lt;if(l.h+=l.v*Math.tan(l.st)/ln*Lt,l.x=Dt+m()*ln/2,l.z=Bt+x()*ln/2,l.v||F.length)U();if(W()){l.x=J,l.z=yt,l.h=At,I=Math.max(I,Math.abs(l.v)),l.v*=-0.12;break}}l.h=Jm(l.h),l.roll+=l.v*Q/0.308,l.a=Ot(l.a,(l.v-ot)/Q,1-Math.exp(-Q*10)),l.hit=Math.max(l.hit*Math.exp(-Q*6),Math.min(1,I/8)),l.brake=Rt>0.05||at.hand,l.gear=l.v<-0.2||lt<0&&l.v<=0.2?"R":l.v>0.2||lt>0?"D":"P",et(Q,O)}function et(Q,at=0){let ot=X(),bt=at*Math.min(1,Math.abs(l.v)/6)*0.022;for(let ht=0;ht<4;ht++){let ft=l.roll*0.308+(ht>1?ln:0),_t=ot[ht]+bt*(Math.sin(ft*2.7+ht*2.1)+Math.sin(ft*5.3+ht));if(p[ht]>_t+0.02){if(v[ht]+=9.8*Q,p[ht]=Math.max(_t,p[ht]-Math.max(v[ht]*Q,(p[ht]-_t)*(1-Math.exp(-Q*26)))),p[ht]<=_t+0.02)v[ht]=0}else v[ht]=0,p[ht]=Ot(p[ht],_t,1-Math.exp(-Q*30))}let lt=(p[0]+p[1]+p[2]+p[3])/4,Rt=Math.atan2(p[0]+p[1]-p[2]-p[3],2*ln),Ct=Math.atan2(p[0]+p[2]-p[1]-p[3],4*oa),G=l.v*l.v*Math.tan(l.st)/ln;l.y=lt,l.pitch=Rt,l.bank=Ct;let O=Math.max(1,Math.ceil(Q/0.012)),Z=Q/O;for(let ht=0;ht<O;ht++)d.vy+=((lt-d.y)*120-d.vy*9)*Z,d.y+=d.vy*Z,d.vp+=((Rt+l.a*0.0085-d.p)*95-d.vp*8)*Z,d.p+=d.vp*Z,d.vr+=((Ct+G*0.0135-d.r)*70-d.vr*7)*Z,d.r+=d.vr*Z;d.y=Et(d.y,lt-0.09,lt+0.12),ct()}let gt=new hi(0,0,0,"YZX");function ct(){t.root.position.set(l.x,l.y,l.z),gt.set(l.bank,l.h,l.pitch),t.root.quaternion.setFromEuler(gt),t.body.position.y=d.y-l.y,t.body.rotation.set(d.r-l.bank,0,d.p-l.pitch,"YZX");let Q=Math.cos(l.bank);t.wheels([0,1,2,3].map((at)=>(p[at]-l.y-(at<2?1:-1)*Math.tan(l.pitch)*ln/2+(at%2?1:-1)*Math.tan(l.bank)*oa)*Q),l.st,l.roll)}function tt(Q,at,ot,bt){l.x=Q,l.z=at,l.h=ot,l.v=l.st=l.a=0,bt??=vn(Q,at);for(let lt=0;lt<4;lt++)p[lt]=b(...V(lt),bt+0.3),v[lt]=0;l.y=d.y=(p[0]+p[1]+p[2]+p[3])/4,d.vy=d.vp=d.vr=0,d.p=Math.atan2(p[0]+p[1]-p[2]-p[3],2*ln),d.r=Math.atan2(p[0]+p[2]-p[1]-p[3],4*oa),et(0.016),g.yaw=l.h-Math.PI/2,g.off=g.offp=0}let K=(Q,at,ot,bt)=>{let lt={...l};l.x=Q,l.z=at,l.h=ot,l.y=bt;for(let Ct=0;Ct<4;Ct++)p[Ct]=bt;B(),l.v=0,U();let Rt=Math.hypot(l.x-Q,l.z-at)<0.02&&!W();if(Rt){let Ct=[0,1,2,3].map((G)=>b(...V(G),bt+0.3));Rt=Math.abs(Ct[0]+Ct[2]-Ct[1]-Ct[3])<0.3&&Math.abs(Ct[0]+Ct[3]-Ct[1]-Ct[2])<0.16}return Object.assign(l,lt),Rt};function rt(Q=l.x,at=l.z,ot=l.h){let bt=[],lt=[];for(let Ct of n.E){if(Ct.L<7)continue;for(let G=1;G<Ct.L;G+=5){ia(Ct,G,0,lt);let O=Math.hypot(lt[0]-Q,lt[2]-at);if(O<260)bt.push([O+(lt[3]*Math.cos(ot)-lt[4]*Math.sin(ot)<0?5:0),lt[0],lt[2],Math.atan2(-lt[4],lt[3]),lt[1]])}}bt.sort((Ct,G)=>Ct[0]-G[0]);let Rt=[...p];for(let Ct of bt.slice(0,160))if(K(Ct[1],Ct[2],Ct[3],Ct[4]))return tt(Ct[1],Ct[2],Ct[3],Ct[4]),!0;return Rt.forEach((Ct,G)=>{p[G]=Ct}),!1}let nt=new st,dt=new Jn,wt=new Jn,Tt=new hi(0,0,0,"YXZ");function It(Q,at){if(g.hold=Math.max(0,g.hold-Q),g.hold<=0&&Math.abs(l.v)>1.5){let ut=1-Math.exp(-Q*2.2);g.off=Ot(g.off,0,ut),g.offp=Ot(g.offp,0,ut)}let ot=l.hit*0.05,bt=he.uTime.value;if(g.view)return t.root.updateMatrixWorld(!0),nt.set(ln/2-0.97,1.54,0.385),t.body.localToWorld(nt),t.body.getWorldQuaternion(dt),Tt.set(-0.07+Et(g.offp,-0.9,0.9),-Math.PI/2+g.off+l.st*0.25,0),dt.multiply(wt.setFromEuler(Tt)),Tt.setFromQuaternion(dt),{p:nt,yaw:Tt.y,pitch:Tt.x+Math.sin(bt*60)*ot*0.3,roll:Tt.z,fov:at<1?78:64,near:0.1};let lt=l.h-Math.PI/2;g.yaw+=Jm(lt-g.yaw)*(1-Math.exp(-Q*Et(1+Math.abs(l.v)*0.35,1,4.5)));let Rt=g.yaw+g.off,Ct=Et(0.17-g.offp,-0.02,1.2),G=Math.cos(Ct),O=Math.sin(Rt)*G,Z=Math.cos(Rt)*G,ht=Math.sin(Ct),ft=d.y+1.9,_t=g.d*(at<1?1.5:1);for(let ut=2.5;ut<_t;ut+=0.5){let xt=l.x+O*ut,Lt=l.z+Z*ut,Zt=ft+ht*ut,J=Y.hit(xt,Lt);if(J&&J.g+J.h>Zt-0.3){_t=Math.max(3.2,ut-0.7);break}}g.dd=g.dd===void 0||_t<g.dd?_t:Ot(g.dd,_t,1-Math.exp(-Q*3)),_t=g.dd,nt.set(l.x+O*_t,ft+ht*_t,l.z+Z*_t);let St=1e9;for(let ut of _.cell(nt.x,nt.z)||[]){let xt=C(ut,nt.x,nt.z);if(xt!==null){if(xt<ft+0.5)nt.y=Math.max(nt.y,xt+0.6);else if(xt-1.3<nt.y)St=Math.min(St,xt-1.4)}}return nt.y=Math.max(Math.min(nt.y,St),ie(Et(nt.x,i.x0,i.x1),Et(nt.z,i.z0,i.z1))+0.6),{p:nt,yaw:Rt,pitch:Math.atan2(ft-nt.y,Math.hypot(l.x-nt.x,l.z-nt.z))-0.075+Math.sin(bt*60)*ot*0.25,roll:0,fov:52+Math.abs(l.v)*0.22,near:null}}let Nt=new Te,oe=new gs,_e=new si(new st(-t.back,0,-0.94),new st(t.front,t.height,0.94)),Ue=new st,q=new xc(16773596,0,75,0.52,0.85,1.6);q.position.set(t.front-0.1,1.9,0),q.target.position.set(t.front+15,0,0),t.root.add(q,q.target);function Ft(Q){let at=he.uNight.value,ot=l.on&&at>0.15?1:0,bt=Q.position.distanceTo(t.root.position),lt=l.on&&g.view===1;if(t.light.head.value=ot,t.light.brake.value=l.on&&l.brake?1:0,t.light.inn.value=Ot(lt?2.6:0.9,lt?0.16:0.1,at)*(1-0.35*jn(16,2,Ve.el)*(1-at)),q.intensity=ot*620,t.lod(bt,lt),bt<14)t.dash(l.x,l.z,i,l.h,Math.abs(l.v)*3.6,l.gear,Ve.hour,1-at)}return{S:l,C:g,update:j,settle:et,place:tt,toRoad:rt,camera:It,show:Ft,collide:U,support:b,clearAt:K,get obstacle(){return{x:l.x+m()*a,z:l.z+x()*a,y:l.y,h:l.h,v:l.v,hl:r,hw:0.94}},pick(Q){Nt.copy(t.root.matrixWorld).invert(),oe.copy(Q.ray).applyMatrix4(Nt);let at=oe.intersectBox(_e,Ue);return at?at.distanceTo(oe.origin):null}}}var ee=(t)=>document.querySelector(t),i0="data/",s0=new URLSearchParams(location.search),ua=matchMedia("(pointer:coarse)").matches,tn=s0.has("lite")||ua&&Math.min(screen.width,screen.height)<900,ws=ee("#view"),ti,a0=(t,e="")=>{ee("#load").classList.add("err"),ee("#lmsg").textContent=t,ee("#lsub").textContent=e};try{ti=new of({canvas:ws,antialias:!1,powerPreference:"high-performance"})}catch(t){throw a0("3D表示を始められませんでした","ブラウザの設定で「ハードウェアアクセラレーション」を有効にしてから、開き直してください。"),t}ti.shadowMap.enabled=!0;ti.shadowMap.type=Ns;ti.toneMapping=fi;ti.info.autoReset=!1;var yy=ti.capabilities.maxTextureSize,Qe=new Hs,ae=new Hn(46,1,1,30000);ae.rotation.order="YXZ";var lr=new mf(ti);if(tn)lr.main.samples=2,lr.ao=!1,on.shadow.mapSize.set(2048,2048),Rn.shadow.mapSize.set(2048,2048);var oo=0,r0=27700000,Gf=(t)=>{let e=Et(oo/r0,0,1);if(ee("#lbar").style.transform=`scaleX(${e*0.9})`,ee("#lpct").textContent=Math.round(e*90),t)ee("#lmsg").textContent=t};async function Ai(t){let e;for(let o=0;;o++)try{if(e=await fetch(i0+t),!e.ok)throw Error(t+" "+e.status);break}catch(f){if(o>1)throw f;await new Promise((h)=>setTimeout(h,600))}if(!e.body){let o=await e.arrayBuffer();return oo+=o.byteLength,Gf(),o}let n=e.body.getReader(),i=[],s=0;for(;;){let{done:o,value:f}=await n.read();if(o)break;i.push(f),s+=f.length,oo+=f.length,Gf()}let a=new Uint8Array(s),r=0;for(let o of i)a.set(o,r),r+=o.length;return a.buffer}var ca=async(t)=>JSON.parse(new TextDecoder().decode(await Ai(t)));async function kn(t,e=1e9){let n=new Blob([await Ai(t)],{type:"image/webp"}),i={imageOrientation:"none",colorSpaceConversion:"none",premultiplyAlpha:"none"},s=await createImageBitmap(n,i),a=Math.min(e,yy);if(Math.max(s.width,s.height)>a){let r=a/Math.max(s.width,s.height),o=await createImageBitmap(s,{...i,resizeWidth:Math.round(s.width*r),resizeHeight:Math.round(s.height*r),resizeQuality:"high"});s.close(),s=o}return s}var Ms=(t,e={})=>{let n=new nn(t);return n.flipY=!1,n.generateMipmaps=!0,n.minFilter=Sn,n.magFilter=rn,n.anisotropy=tn?4:ti.capabilities.getMaxAnisotropy(),n.wrapS=n.wrapT=Fa,Object.assign(n,e),n.needsUpdate=!0,n},My=()=>new Promise((t)=>{let e=new MessageChannel;e.port1.onmessage=t,e.port2.postMessage(0)}),la=Vn,Uf=Wn,mn={},ri=[],o0={},sr,co,Wf,ke;async function Sy(){Gf("地図データを受信中");let t=tn?1408:1e9,[e,n,i,s,a,r,o,f,h,c,u,l,g,p,v,d,m,x,_,y,w,C,b,A,I,k,P,N,D,z,...E]=await Promise.all([ca("map.json"),Ai("terrain.bin"),Ai("bldg.bin"),ca("trees.json"),ca("cars.json"),ca("far.json"),Ai("far.bin"),ca("std.json"),Ai("std.bin"),kn("g00.webp",t),kn("g01.webp",t),kn("g10.webp",t),kn("g11.webp",t),kn("paint.webp",tn?2816:1e9),kn("mask.webp",tn?1408:1e9),kn("far.webp",tn?1024:1e9),kn("std0.webp",tn?1024:1e9),kn("std1.webp"),kn("bwall.webp"),kn("bwall_h.webp"),Ai("marks.bin"),kn("mini.webp"),Ai("camper.bin"),Ai("roads.bin"),ca("street.json"),Ai("shrub.bin"),kn("gtex.webp"),kn("gtexn.webp"),ca("walks.json"),kn("broof.webp",tn?1600:1e9),...[...Cf,...Rf].map((L)=>/webp$/.test(L)?kn(L,tn?1024:1e9):Ai(L))]),T=Object.fromEntries([...Cf,...Rf].map((L,F)=>[L,E[F]]));Y.walks=D,Y.map=e,Y.marks=new Int16Array(w),Y.trees=s,Y.cars=a,Y.far=r,Y.farH=new Int16Array(o),Y.std=f,Y.stdBin=h;let M=new Int16Array(n);Y.H=new Float32Array(M.length);for(let L=0;L<M.length;L++)Y.H[L]=M[L]/100;mn.g=[c,u,l,g].map((L)=>Ms(L,{colorSpace:la})),mn.paint=Ms(p,{colorSpace:Uf,format:Ua}),mn.mask=Ms(v,{colorSpace:Uf,anisotropy:4}),mn.far=Ms(d,{colorSpace:la}),mn.mini=Ms(C,{colorSpace:la}),mn.std0=Ms(m,{colorSpace:la}),mn.std1=Ms(x,{colorSpace:la}),mn.bwall=gf(_,y,tn,tn?2:8),mn.broof=Ms(z,{colorSpace:la}),Y.b=xf(i);let S=(L,F)=>{let B=L.width,U=L.height/B,V=document.createElement("canvas");V.width=B,V.height=L.height;let W=V.getContext("2d",{willReadFrequently:!0});W.drawImage(L,0,0);let X=new ps(new Uint8Array(W.getImageData(0,0,B,L.height).data.buffer),B,B,U);return X.format=an,X.colorSpace=F?la:Uf,X.generateMipmaps=!0,X.minFilter=Sn,X.magFilter=rn,X.anisotropy=tn?2:8,X.wrapS=X.wrapT=ds,X.needsUpdate=!0,X};mn.gd=S(P,!0),mn.gn=S(N),Y.street=I,Y.shrub=new Uint16Array(k);for(let[L,F]of Object.entries(I.road))Y.map.roads[L].m=F;await em(A),Y.noTree=(L,F)=>Y.trenchDepth&&Y.trenchDepth(L,F)>0.3||Math.hypot(L+620,F+566)<128||L>262&&L<408&&F>-345&&F<-175;let R=async(L,F)=>{ee("#lmsg").textContent=L,await My();let B=performance.now(),U=await F();return o0[L]=Math.round(performance.now()-B),oo+=(r0-oo)*0.18,U};if(qp(Qe),df(ti,Qe,Ve.hour,Ve.cloud),Wm(),await R("地面を敷いています",()=>{jp(Qe,mn);let L=Yp(Qe),F=sm(Qe,mn,tn);Y.rd=F,F.near(zf[0],zf[1],260),ri.push((B,U,V)=>{L(V),F.update(V)})}),await R("建物 7,983棟 を建てています",()=>{bm(Qe,mn,Gm,tn),ri.push((L,F,B)=>Y.near(B))}),await R("スタジアムを置いています",()=>{Km(Qe,mn),ri.push(()=>{Y.floodMat.emissiveIntensity=he.uNight.value*26})}),await R("橋と線路をかけています",()=>{ym(Qe,mn);let L=Mm(Qe);ri.push((F,B,U)=>L(U)),ri.push(wm(Qe))}),await R("電柱と信号を立てています",()=>{ri.push(Em(Qe,tn)),Tm(Qe);let L=am(Qe);ri.push((F,B,U)=>L(U))}),await R("駅とお店を仕上げています",()=>{qm(Qe,mn),Jp(tn)}),await R("木を植えています",()=>{let L=$p(Qe);ri.push((U,V,W)=>L(W));let F=Qp(Qe,mn,tn),B=rm(Qe,tn);ri.push((U,V,W)=>{F(W),B(W)})}),await R("車を配置しています",async()=>{let L=await Nm(T);Wf=Cm(Qe,L,tn),ri.push((F,B,U)=>Wf.update(U)),sr=Pm(Qe,L,tn?160:420),ri.push((F,B,U)=>sr.update(F,B,U))}),await R("人を配置しています",async()=>{co=await Dm(Qe,T,tn?90:260),ri.push((L,F,B)=>co.update(L,F,B))}),await R("キャンピングカーを用意しています",async()=>{ke=Zm(await Ym(Qe,b,mn),mn,sr),ke.place(...zf)}),jm(),zy(),cr(),l0(0),await R("光を計算しています",()=>{jf(0.016)}),ee("#lbar").style.transform="scaleX(1)",ee("#lpct").textContent=100,ho=!0,ee("#load").classList.add("off"),document.body.classList.add("ready"),setTimeout(()=>ee("#load").remove(),900),requestAnimationFrame(g0),!s0.has("at"))Fy()}var zf=[333.6,597.7,2.12],le="orbit",ho=!1,He=null,re=null,ar=1,rr=1;var me={x:300,z:420,y:6,d:900,yaw:0.6,pitch:0.62},de={...me},Pt={x:330,y:8,z:520,yaw:0,pitch:0,vy:0},hn={},Ri={x:0,y:0},c0=(t)=>{let e=Math.cos(t.pitch);return{p:new st(t.x+t.d*Math.sin(t.yaw)*e,t.y+t.d*Math.sin(t.pitch),t.z+t.d*Math.cos(t.yaw)*e),yaw:t.yaw,pitch:-t.pitch}},as=(t)=>(t%=2*Math.PI,t>Math.PI?t-2*Math.PI:t<-Math.PI?t+2*Math.PI:t),or=(t)=>{let e=Y.map.region;t.x=Et(t.x,e.x0,e.x1),t.z=Et(t.z,e.z0,e.z1)};function da(t,e){if(t={d:400,yaw:de.yaw,pitch:0.5,...t},t.y??=ie(Et(t.x,Y.map.region.x0,Y.map.region.x1),Et(t.z,Y.map.region.z0,Y.map.region.z1))+(t.up||0),le!=="orbit"){let s=ae.position,a=-Math.max(0.12,Pt.pitch*-1),r=Et(-Pt.pitch,0.12,1.4),o=Et((s.y-ie(s.x,s.z))/Math.sin(r),12,1200);Object.assign(me,{d:o,yaw:Pt.yaw,pitch:r,x:s.x-o*Math.sin(Pt.yaw)*Math.cos(r),z:s.z-o*Math.cos(Pt.yaw)*Math.cos(r),y:s.y-o*Math.sin(r)}),Gi("orbit",!0)}let n={...me},i=Math.hypot(t.x-n.x,t.z-n.z);t.yaw=n.yaw+as(t.yaw-n.yaw),He={t:0,T:e||Et(1.3+i/900+Math.abs(Math.log(t.d/n.d))*0.4,1.2,4.2),f:(s)=>{let a=s*s*s*(s*(s*6-15)+10),r=Math.sin(Math.PI*a)*Et(i*0.5-Math.min(n.d,t.d)*0.35,0,900);for(let o of["x","z","y","yaw","pitch"])me[o]=Ot(n[o],t[o],a);me.d=Math.exp(Ot(Math.log(n.d),Math.log(t.d),a))+r,me.pitch=Et(me.pitch+r/5000,0.02,1.5),Object.assign(de,me)}}}var wy=()=>Y._rf||=Y.map.roads.filter((t)=>!t.b&&!/motorway|trunk/.test(t.t));function Vf(t,e){let n=1e9,i=[t,e,0];for(let s of wy())for(let a=1;a<s.p.length;a++){let r=s.p[a],o=s.p[a-1],f=(r[0]-t)**2+(r[1]-e)**2;if(f<n&&!Y.hit(r[0],r[1]))n=f,i=[r[0],r[1],Math.atan2(-(r[0]-o[0]),-(r[1]-o[1]))]}return i}var fo=1.62,Ey=(t,e,n)=>{let i=vn(t,e),s=Y.deckAt(t,e,n-fo);return s!==null&&s>i?s:i};function lo(t,e,n,i=1.8,s=0.02){let a=ae.position.clone(),r=ae.rotation.y,o=ae.rotation.x,f=new st(t,vn(t,e)+fo,e);Gi("walk",!0);let h=r+as(n-r);He={t:0,T:i,f:(c)=>{let u=c*c*(3-2*c);Pt.x=Ot(a.x,f.x,u),Pt.z=Ot(a.z,f.z,u),Pt.y=Ot(a.y,f.y,1-(1-u)**1.6),Pt.yaw=Ot(r,h,u),Pt.pitch=Ot(o,s,u)}}}function Gi(t,e){if(t===le&&!re)return;if(re&&t!=="tour")Ci();let n=le;if(n==="drive")h0();if(!e){if(t==="walk"){if(n==="drive"){let s=ke.S,a=[1,-1].map((r)=>[s.x+Math.sin(s.h)*1.9*r,s.z+Math.cos(s.h)*1.9*r]).find((r)=>!Y.hit(...r));if(a){lo(a[0],a[1],s.h-Math.PI/2);return}}let i=n==="orbit"?Vf(me.x,me.z):Vf(Pt.x,Pt.z);lo(i[0],i[1],Math.abs(as(i[2]-ae.rotation.y))<1.6?i[2]:i[2]+Math.PI);return}if(t==="fly"){if(Pt.x=ae.position.x,Pt.y=ae.position.y,Pt.z=ae.position.z,Pt.yaw=ae.rotation.y,Pt.pitch=ae.rotation.x,n==="walk"){let i=Pt.y;He={t:0,T:1.4,f:(s)=>{Pt.y=i+45*s*s*(3-2*s),Pt.pitch=Ot(Pt.pitch,-0.32,s*0.1)}}}}if(t==="orbit"){let i=Pt.x-Math.sin(Pt.yaw)*60,s=Pt.z-Math.cos(Pt.yaw)*60;le=n,da({x:i,z:s,d:340,pitch:0.62,yaw:Pt.yaw}),xi();return}if(t==="tour"){Dy();return}if(t==="drive"){Ty();return}}le=t,xi()}function xi(){document.body.dataset.mode=re?"tour":le;for(let e of document.querySelectorAll("[data-m]"))e.setAttribute("aria-pressed",e.dataset.m===(re?"tour":le));let t={orbit:ua?"1本指で移動・2本指で拡大／回転":"ドラッグで移動・右ドラッグで回転・ホイールで拡大・建物をクリックで情報",walk:ua?"左の丸で歩く・画面をなぞって見回す":"WASD／矢印キーで歩く・Shiftで走る・ドラッグで見回す",fly:ua?"左の丸で前後左右・画面をなぞって向きを変える":"WASDで移動・E／Qで上下・Shiftで加速・ドラッグで見回す",tour:"名所をめぐっています",drive:ua?"左の丸でハンドル・右のペダルで進む／止まる":"WASD／矢印キーで運転・Sで止まる／バック・ドラッグで見回す"}[re?"tour":le];ee("#hint").textContent=t,so=re?0.01:7}var so=0,$m=(t,e,n)=>{let i=Y.hit(t,e);return!i||i.g+i.h<n-fo-0.4};function l0(t){if(He){if(He.t+=t,He.f(Et(He.t/He.T,0,1)),He.t>=He.T){let r=He;He=null,r.end?.()}}let e=(hn.KeyD||hn.ArrowRight?1:0)-(hn.KeyA||hn.ArrowLeft?1:0)+Ri.x,n=(hn.KeyW||hn.ArrowUp?1:0)-(hn.KeyS||hn.ArrowDown?1:0)-Ri.y,i=hn.ShiftLeft||hn.ShiftRight;if(ke){if(le==="drive"&&!re&&!He)ke.update(t,{gas:Math.max(n>0&&!Ri.y?n:0,ma.gas),brake:Math.max(n<0&&!Ri.y?-n:0,ma.brake),steer:Et(e,-1,1),hand:hn.Space,fine:!!Ri.x});else ke.settle(t);sr.ob=co.ob=ke.obstacle}if(re)Ny(t);else if(le==="orbit"&&!He){if(e||n){let o=de.d*0.7*t*(i?2:1);de.x+=(Math.cos(de.yaw)*e-Math.sin(de.yaw)*n)*o,de.z+=(-Math.sin(de.yaw)*e-Math.cos(de.yaw)*n)*o}de.yaw+=((hn.KeyQ?1:0)-(hn.KeyE?1:0))*t,or(de),de.y=Ot(de.y,ie(de.x,de.z),1-Math.exp(-t*4));let r=1-Math.exp(-t*11);for(let o in me)me[o]=Ot(me[o],de[o],r)}else if((le==="walk"||le==="fly")&&!He){let r=le==="walk"?i?6.4:2.4:(i?95:32)*Et((Pt.y-ie(Pt.x,Pt.z))/60,0.5,2.2),o=Math.hypot(e,n),f=o>1?1/o:1;yn.x=Ot(yn.x,e*f*r,1-Math.exp(-t*8)),yn.z=Ot(yn.z,n*f*r,1-Math.exp(-t*8));let h=Math.sin(Pt.yaw),c=Math.cos(Pt.yaw);if(le==="walk"){let u=(c*yn.x-h*yn.z)*t,l=(-h*yn.x-c*yn.z)*t;if($m(Pt.x+u+Math.sign(u)*0.4,Pt.z,Pt.y))Pt.x+=u;if($m(Pt.x,Pt.z+l+Math.sign(l)*0.4,Pt.y))Pt.z+=l;or(Pt);let p=Ey(Pt.x,Pt.z,Pt.y)+fo;Qm+=Math.hypot(yn.x,yn.z)*t*2.1,Pt.y=Ot(Pt.y,p,1-Math.exp(-t*12))}else{let u=Math.cos(Pt.pitch),l=(hn.KeyE||hn.Space?1:0)-(hn.KeyQ?1:0);Pt.x+=(c*yn.x-h*u*yn.z)*t,Pt.z+=(-h*yn.x-c*u*yn.z)*t,Pt.y+=(Math.sin(Pt.pitch)*yn.z+l*r*0.6)*t,or(Pt),Pt.y=Et(Pt.y,ie(Pt.x,Pt.z)+1.7,2200)}}if(le==="orbit"||re){me.pitch=Et(me.pitch,0.015,1.53);let r=c0(me);ae.position.copy(r.p),ae.position.y=Math.max(ae.position.y,ie(Et(r.p.x,-1200,1380),Et(r.p.z,-1290,1400))+1.8),ae.rotation.set(r.pitch,r.yaw,0)}else if(le==="drive"){let r=ke.camera(t,ae.aspect);if(He){let o=He.k,f=He.s;Pt.x=Ot(f.x,r.p.x,o),Pt.y=Ot(f.y,r.p.y,o),Pt.z=Ot(f.z,r.p.z,o),Pt.yaw=f.yaw+as(r.yaw-f.yaw)*o,Pt.pitch=Ot(f.pitch,r.pitch,o)}else Object.assign(Pt,{x:r.p.x,y:r.p.y,z:r.p.z,yaw:r.yaw,pitch:r.pitch});ke.fov=r.fov,ke.near=He?null:r.near,ae.position.set(Pt.x,Pt.y,Pt.z),ae.rotation.set(Pt.pitch,Pt.yaw,He?0:r.roll)}else ae.position.set(Pt.x,Pt.y+(le==="walk"?Math.sin(Qm*2)*0.022*Et(Math.hypot(yn.x,yn.z),0,1.5):0),Pt.z),ae.rotation.set(Pt.pitch,Pt.yaw,0);let s=ae.position.y-ie(Et(ae.position.x,Y.map.region.x0,Y.map.region.x1),Et(ae.position.z,Y.map.region.z0,Y.map.region.z1)),a=re?46:le==="walk"?62:le==="drive"?ke.fov:46;if(Math.abs(ae.fov-a)>0.05)ae.fov=Ot(ae.fov,a,1-Math.exp(-t*4));ae.near=le==="drive"&&!re&&ke.near||Et(s*0.06,0.18,24),ae.far=26000,ae.updateProjectionMatrix(),ae.updateMatrixWorld(),he.uCam.value.copy(ae.position),Y.alt=s}var yn={x:0,z:0},Qm=0,ma={gas:0,brake:0};function Ty(){if(le==="orbit")Pt.x=ae.position.x,Pt.y=ae.position.y,Pt.z=ae.position.z,Pt.yaw=ae.rotation.y,Pt.pitch=ae.rotation.x;uo();let t={...Pt},e=ke.S,n=Math.hypot(t.x-e.x,t.z-e.z),i=Et(1.4+n/500,1.4,3.6);le="drive",e.on=!0,e.gear="P",ke.C.yaw=e.h-Math.PI/2,ke.C.off=ke.C.offp=0,ke.C.dd=void 0,He={t:0,T:i,s:t,k:0,f(s){this.k=s*s*s*(s*(s*6-15)+10)}},xi()}function h0(){let t=ke.S;t.on=!1,t.v=0,t.gear="P",ma.gas=ma.brake=0,Ri.x=Ri.y=0}function f0(){let t=ke.C;t.view^=1,t.off=t.offp=0,ee("#dSeat").setAttribute("aria-pressed",!!t.view)}var kf=0,u0=(t,e=3.5)=>{ee("#hint").textContent=t,so=e};function qf(t,e){if(!ke.toRoad(t,e))u0("近くに置ける道路がありません。別の場所を選んでください");else ke.C.dd=void 0}function Ay(t){let e=ke.S,n=String(Math.round(Math.abs(e.v)*3.6));if(ee("#spd").textContent!==n)ee("#spd").textContent=n;if(ee("#gear").textContent!==e.gear)ee("#gear").textContent=e.gear;if(kf-=t,e.out&&kf<0)kf=6,u0("ここから先は地図の外です")}var pa=new Map,ao=0,Qc=0,fa=null,ir=new vc,tl=new Kt,Xf=(t,e)=>{tl.set(t/ar*2-1,1-e/rr*2),ir.setFromCamera(tl,ae);let n=ir.ray;if(n.direction.y>-0.004)return null;let i=(n.origin.y-me.y)/-n.direction.y;for(let s=0;s<4;s++){let a=n.at(i,new st);i+=(a.y-ie(a.x,a.z))/-n.direction.y}return n.at(i,new st)};ws.addEventListener("pointerdown",(t)=>{if(!ho)return;if(ws.setPointerCapture(t.pointerId),pa.set(t.pointerId,[t.clientX,t.clientY]),pa.size===1)ao=0,Qc=t.button;if(fa=null,He&&le==="orbit"&&!re)He=null,Object.assign(de,me)});ws.addEventListener("pointermove",(t)=>{let e=pa.get(t.pointerId);if(!e)return;let n=t.clientX-e[0],i=t.clientY-e[1];if(ao+=Math.abs(n)+Math.abs(i),re)if(ao>14)Ci(),xi();else{e[0]=t.clientX,e[1]=t.clientY;return}if(pa.size===1){if(le==="orbit"){if(Qc===2||Qc===1||t.ctrlKey||t.shiftKey)de.yaw-=n*0.0052,de.pitch=Et(de.pitch+i*0.0042,0.03,1.53);else if(ao>4){let s=Xf(e[0],e[1]),a=Xf(t.clientX,t.clientY);if(s&&a){let r=Math.hypot(s.x-a.x,s.z-a.z),o=de.d*0.16,f=r>o?o/r:1;de.x+=(s.x-a.x)*f,de.z+=(s.z-a.z)*f,me.x+=(s.x-a.x)*f,me.z+=(s.z-a.z)*f,or(de),or(me),ae.position.copy(c0(me).p),ae.updateMatrixWorld()}}}else if(le==="drive"){let s=ua?0.0062:0.0046,a=ke.C;a.off=as(a.off+(a.view?1:-1)*n*s),a.offp=Et(a.offp+(a.view?1:-1)*i*s*0.8,-1,1),a.hold=1.6}else{let s=(ua?0.0052:0.0036)*(ae.fov/60);Pt.yaw+=n*s,Pt.pitch=Et(Pt.pitch+i*s,-1.45,1.4)}e[0]=t.clientX,e[1]=t.clientY}else{e[0]=t.clientX,e[1]=t.clientY;let[s,a]=[...pa.values()],r={d:Math.hypot(s[0]-a[0],s[1]-a[1]),a:Math.atan2(a[1]-s[1],a[0]-s[0]),y:(s[1]+a[1])/2};if(fa&&le==="orbit")de.d=Et(de.d*fa.d/Math.max(20,r.d),18,4200),de.yaw+=as(r.a-fa.a),de.pitch=Et(de.pitch+(r.y-fa.y)*0.004,0.03,1.53);fa=r}});var d0=(t)=>{if(!pa.delete(t.pointerId))return;if(fa=null,t.type==="pointerup"&&ao<6&&!pa.size&&Qc===0)Ly(t.clientX,t.clientY)};ws.addEventListener("pointerup",d0);ws.addEventListener("pointercancel",d0);ws.addEventListener("contextmenu",(t)=>t.preventDefault());ws.addEventListener("wheel",(t)=>{if(t.preventDefault(),!ho)return;if(re)Ci(),xi();let e=Et(t.deltaY*(t.deltaMode?30:1),-240,240);if(le==="orbit"){if(He)He=null,Object.assign(de,me);let n=Math.exp(e*0.0016),i=de.d;de.d=Et(de.d*n,18,4200);let s=Xf(t.clientX,t.clientY);if(s&&e<0){let a=1-de.d/i;de.x+=(s.x-de.x)*a,de.z+=(s.z-de.z)*a,or(de)}}else if(le==="fly"){let n=-e*0.05*Et(Pt.y/60,0.3,3);Pt.x-=Math.sin(Pt.yaw)*Math.cos(Pt.pitch)*n,Pt.z-=Math.cos(Pt.yaw)*Math.cos(Pt.pitch)*n,Pt.y=Math.max(ie(Pt.x,Pt.z)+1.7,Pt.y+Math.sin(Pt.pitch)*n)}else if(le==="drive")ke.C.d=Et(ke.C.d*Math.exp(e*0.0014),6,26)},{passive:!1});addEventListener("keydown",(t)=>{if(t.target.matches?.("input,select,textarea"))return;if(hn[t.code]=!0,/Arrow|Space/.test(t.code))t.preventDefault();if(re&&/Key[WASD]|Arrow|Escape/.test(t.code))Ci(),xi();if(t.repeat||t.ctrlKey||t.metaKey)return;if(t.code==="Digit1")Gi("orbit");if(t.code==="Digit2")Gi("walk");if(t.code==="Digit3")Gi("fly");if(t.code==="Digit4")Gi("tour");if(t.code==="Digit5")Gi("drive");if(le==="drive"&&!He){if(t.code==="KeyC")f0();if(t.code==="KeyR")qf()}if(t.code==="Escape")uo(),$c();if(t.code==="KeyH")document.body.classList.toggle("clean")});addEventListener("keyup",(t)=>{hn[t.code]=!1});addEventListener("blur",()=>{for(let t in hn)hn[t]=!1});{let t=ee("#stick"),e=ee("#knob"),n=null,i=(a)=>{let r=t.getBoundingClientRect(),o=r.width/2,f=(a.clientX-r.left-o)/o,h=(a.clientY-r.top-o)/o,c=Math.hypot(f,h);if(c>1)f/=c,h/=c;Ri.x=Math.abs(f)<0.12?0:f,Ri.y=Math.abs(h)<0.12?0:h,e.style.transform=`translate(${f*o*0.6}px,${h*o*0.6}px)`};t.addEventListener("pointerdown",(a)=>{n=a.pointerId,t.setPointerCapture(n),i(a)}),t.addEventListener("pointermove",(a)=>{if(a.pointerId===n)i(a)});let s=()=>{n=null,Ri.x=Ri.y=0,e.style.transform=""};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}for(let[t,e]of[["#pGas","gas"],["#pBrake","brake"]]){let n=ee(t);n.addEventListener("pointerdown",(i)=>{n.setPointerCapture(i.pointerId),ma[e]=1,n.classList.add("on")});for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,()=>{ma[e]=0,n.classList.remove("on")});n.addEventListener("contextmenu",(i)=>i.preventDefault())}var Zc=new We;Qe.add(Zc);var Ry=new wi({color:16761370,transparent:!0,opacity:0.34,depthWrite:!1,side:Fe}),Cy=new Gs({color:16765514,transparent:!0,opacity:0.95});function hr(t){while(Zc.children.length)Zc.children.pop().geometry.dispose();if(!t)return;let e=[],n=[],i=t.r.length,s=t.g-0.2,a=t.g+t.h+0.5,r=0,o=0;t.r.forEach((u)=>{r+=u[0]/i,o+=u[1]/i});let f=t.r.map((u)=>{let l=u[0]-r,g=u[1]-o,p=Math.hypot(l,g)||1;return[u[0]+l/p*0.5,u[1]+g/p*0.5]});for(let u=0;u<i;u++){let l=f[u],g=f[(u+1)%i];e.push(l[0],s,l[1],g[0],s,g[1],g[0],a,g[1],l[0],s,l[1],g[0],a,g[1],l[0],a,l[1]),n.push(l[0],a,l[1],g[0],a,g[1],l[0],s,l[1],l[0],a,l[1])}for(let u of es.triangulateShape(f.map((l)=>new Kt(...l)),[]))for(let l of u)e.push(f[l][0],a,f[l][1]);let h=new ye;h.setAttribute("position",new Qt(e,3));let c=new ye;c.setAttribute("position",new Qt(n,3)),Zc.add(new se(h,Ry),new Ws(c,Cy))}function Py(t){return Y._names||=(()=>{let e=new Map;for(let n of Y.map.poi){if(/^(transit|quarter|neighbourhood|parking|bicycle_rental|park|pitch|playground|artwork)$/.test(n[3]))continue;let i=Y.hit(n[1],n[2]);if(i){if(!e.has(i))e.set(i,[]);if(!e.get(i).includes(n[0]))e.get(i).push(n[0])}}return e})(),Y._names.get(t)||[]}function Ly(t,e){if(le==="drive")return;tl.set(t/ar*2-1,1-e/rr*2),ir.setFromCamera(tl,ae);let n=Y.pick(ir),i=le==="drive"?null:ke.pick(ir);if(i!==null&&(!n||i<n.p.distanceTo(ae.position)))return Iy();if(le==="drive")return;if(!n){if(Y.stdGroup&&ir.intersectObject(Y.stdGroup,!0)[0])return Kf(nr.find((r)=>r.id==="stadium"));return uo()}if(n.b===Y.sta)return hr(n.b),Kf(nr.find((r)=>r.id==="station"),!0);let s=n.b,a=Py(s);hr(s),el(a[0]||(s.use===14?"建物":Oc[s.use].replace("施設","")),a.length>1?a.slice(1,6).join("、"):"",[["用途",Oc[s.use]],["高さ",s.h.toFixed(1)+" m"],["階数",s.st&&s.st<80?s.st+" 階":"データなし"],["建築面積",Math.round(s.a).toLocaleString()+" m²"]],"国土交通省 PLATEAU（さいたま市 2025年度）の建物データ")}function el(t,e,n,i,s){let a=ee("#card");a.hidden=!1,ee("#cT").textContent=t,ee("#cS").textContent=e||"",ee("#cS").hidden=!e;let r=ee("#cD");r.replaceChildren();for(let[f,h]of n){let c=document.createElement("dt"),u=document.createElement("dd");c.textContent=f,u.textContent=h,r.append(c,u)}ee("#cN").textContent=i||"";let o=ee("#cA");o.replaceChildren();for(let[f,h]of s||[]){let c=document.createElement("button");c.textContent=f,c.onclick=h,o.append(c)}}function Iy(){hr(null),el("アレンH ミライ","マツダ ボンゴトラックがベースの、軽快なキャンピングカーです。この街を運転して回れます。",[["全長","4,620 mm"],["全幅","1,880 mm"],["全高","2,740 mm"],["乗る人数","6人"]],"",[["運転する",()=>Gi("drive")],["室内を見る",()=>open("../alen-camper/","_blank","noopener")]])}function uo(){ee("#card").hidden=!0,hr(null)}function Kf(t,e){if(!e)hr(null);el(t.name,t.text,t.rows||[],"",[["上から見る",()=>da(t.view)],...t.walk?[["地上に立つ",()=>lo(...t.walk)]]:[]])}function Dy(){if(le==="drive")h0();if(le!=="orbit"){let t=ae.position;Object.assign(me,{x:t.x-Math.sin(Pt.yaw)*80,z:t.z-Math.cos(Pt.yaw)*80,y:ie(t.x,t.z),d:100,yaw:Pt.yaw,pitch:0.3})}le="orbit",He=null,uo(),re={i:-1,t:0},Object.assign(de,me),p0(),xi()}function p0(){re.i=(re.i+1)%Nf.length,re.t=0;let t=Nf[re.i];re.a={...me},re.b={up:0,...t.a},re.c={...re.b,...t.b};for(let i of["b","c"])re[i].y=ie(re[i].x,re[i].z)+(re[i].up||0);re.b.yaw=re.a.yaw+as(re.b.yaw-re.a.yaw),re.c.yaw=re.b.yaw+(t.b.yaw===void 0?0:t.b.yaw-t.a.yaw);let e=Math.hypot(re.a.x-re.b.x,re.a.z-re.b.z);re.T1=Et(2.2+e/420,2.6,5.5),re.T2=t.T||9,re.dist=e;let n=ee("#cap");n.classList.remove("on"),setTimeout(()=>{if(!re)return;ee("#capT").textContent=t.name,ee("#capS").textContent=t.text,n.classList.add("on")},re.T1*700)}function Ny(t){let e=re;if(e.t+=t,e.t<e.T1){let n=e.t/e.T1,i=n*n*n*(n*(n*6-15)+10),s=Math.sin(Math.PI*i)*Et(e.dist*0.45,0,520);for(let a of["x","z","y","yaw","pitch"])me[a]=Ot(e.a[a],e.b[a],i);me.d=Math.exp(Ot(Math.log(e.a.d),Math.log(e.b.d),i))+s,me.pitch=Math.min(1.4,me.pitch+s/2600)}else{let n=(e.t-e.T1)/e.T2,i=n<1?n*(1-0*n):1;for(let s of["x","z","y","yaw","pitch","d"])me[s]=Ot(e.b[s],e.c[s],i);if(n>=1)p0()}Object.assign(de,me)}function Ci(){re=null,ee("#cap").classList.remove("on"),Object.assign(de,me),de.y=ie(de.x,de.z)}function Fy(){Object.assign(me,{x:60,z:40,y:6,d:2100,yaw:0.95,pitch:0.52}),Object.assign(de,me),da({x:205,z:330,d:620,yaw:0.62,pitch:0.4},5)}var Ss=null,Uy=(t)=>`${Math.floor(t)}:${String(Math.floor(t%1*60+0.001)).padStart(2,"0")}`;function ro(t,e){df(ti,Qe,t,e??Ve.cloud),ee("#tm").textContent=Uy(t),ee("#time").value=t;for(let n of document.querySelectorAll("[data-h]"))n.setAttribute("aria-pressed",Math.abs(+n.dataset.h-t)<0.02)}var $c=()=>{for(let t of["#pPlace","#pView"])ee(t).hidden=!0;for(let t of["#bPlace","#bView"])ee(t).setAttribute("aria-expanded",!1)};function zy(){for(let a of document.querySelectorAll("[data-m]"))a.onclick=()=>{if(a.blur(),a.dataset.m==="tour"&&re)Ci(),xi();else Gi(a.dataset.m)};for(let[a,r]of[["#bPlace","#pPlace"],["#bView","#pView"]])ee(a).onclick=()=>{let o=ee(r).hidden;$c(),ee(r).hidden=!o,ee(a).setAttribute("aria-expanded",o)};let t=ee("#places");for(let a of nr){let r=document.createElement("li"),o=document.createElement("button");o.innerHTML="<b></b><span></span>",o.firstChild.textContent=a.name,o.lastChild.textContent=a.kind,o.onclick=()=>{if(re)Ci();if(Kf(a),da(a.view),innerWidth<760)$c()},r.append(o),t.append(r)}let e=ee("#find"),n=ee("#found");e.oninput=()=>{let a=e.value.trim().toLowerCase();if(n.replaceChildren(),t.hidden=!!a,!a)return;let r=Y.map.poi.filter((o)=>o[0].toLowerCase().includes(a)&&o[3]!=="transit").slice(0,14);for(let o of r){let f=document.createElement("li"),h=document.createElement("button");h.innerHTML="<b></b>",h.firstChild.textContent=o[0],h.onclick=()=>{if(re)Ci();da({x:o[1],z:o[2],d:130,pitch:0.55,yaw:me.yaw});let c=Y.hit(o[1],o[2]);if(hr(c),c)el(o[0],"",[["用途",Oc[c.use]],["高さ",c.h.toFixed(1)+" m"]],"");if(innerWidth<760)$c()},f.append(h),n.append(f)}if(!r.length){let o=document.createElement("li");o.className="none",o.textContent="見つかりませんでした。店名や施設名の一部で試してください。",n.append(o)}},ee("#time").oninput=(a)=>{Ss=null,ro(+a.target.value)};for(let a of document.querySelectorAll("[data-h]"))a.onclick=()=>{let r=Ve.hour,o=+a.dataset.h;Ss={a:r,z:o,t:0}};ee("#cloud").oninput=(a)=>ro(Ve.hour,+a.target.value);let i=ee("#lay");if(i.onchange=()=>{let a=(r)=>i.querySelector(`[name=${r}]`).checked;document.body.classList.toggle("nolabel",!a("label")),sr.on=Wf.on=a("car"),co.on=a("people"),he.uPhoto.value=a("photo")?1:0,lr.ao=a("fine")&&!tn,m0=a("fine")?1:0.7,cr()},tn)i.querySelector("[name=fine]").checked=!1;ee("#cX").onclick=uo,ee("#zin").onclick=()=>t0(0.62),ee("#zout").onclick=()=>t0(1.6),ee("#north").onclick=()=>{if(le==="orbit")de.yaw=me.yaw+as(-me.yaw);else{let a=Pt.yaw,r=as(-a);He={t:0,T:0.6,f:(o)=>{Pt.yaw=a+r*o*o*(3-2*o)}}}};let s=ee("#mini");s.style.backgroundImage=`url(${i0}mini.webp)`,s.onclick=(a)=>{let r=s.getBoundingClientRect(),o=Y.map.region,f=o.x0+(a.clientX-r.left)/r.width*(o.x1-o.x0),h=o.z0+(a.clientY-r.top)/r.height*(o.z1-o.z0);if(re)Ci();if(le==="drive")qf(f,h);else if(le==="walk"){let c=Vf(f,h);lo(c[0],c[1],c[2])}else da({x:f,z:h,d:le==="orbit"?me.d:400,yaw:me.yaw,pitch:Et(me.pitch,0.3,1.2)})},ee("#dSeat").onclick=(a)=>{a.currentTarget.blur(),f0()},ee("#dRoad").onclick=(a)=>{a.currentTarget.blur(),qf()},xi(),ro(Ve.hour)}var t0=(t)=>{if(re)Ci(),xi();if(le==="orbit")de.d=Et(de.d*t,18,4200);else if(le==="fly")Pt.y=Math.max(ie(Pt.x,Pt.z)+2,Pt.y*t)},m0=1,ss=1;function cr(){ar=innerWidth,rr=innerHeight;let t=Math.min(devicePixelRatio||1,tn?1.25:1.5)*m0*ss,e=Math.max(2,Math.round(ar*t)),n=Math.max(2,Math.round(rr*t));ti.setPixelRatio(1),ti.setSize(e,n,!1),lr.size(e,n),ae.aspect=ar/rr,ae.updateProjectionMatrix()}addEventListener("resize",()=>ho&&cr());var ha=new st,no=new st,e0=0;function jf(t){if(he.uTime.value+=t,Ss){Ss.t+=t/2.2;let i=Et(Ss.t,0,1),s=i*i*(3-2*i);if(ro(Ot(Ss.a,Ss.z,s)),i>=1)Ss=null}l0(t);for(let i of ri)i(t,he.uTime.value,ae);if(Hm(),ke){if(ke.show(ae),Y.camperLabel?.(ke.S,le==="drive"&&!re),le==="drive")Ay(t)}ae.getWorldDirection(no);let e=le==="orbit"||re,n;if(e){if(ha.set(me.x,me.y,me.z),n=Et(me.d*1,70,1500),me.pitch<0.35)ha.addScaledVector(no.setY(0).normalize(),0)}else{let i=Y.alt;n=Et(70+i*1.3,75,900),no.y=0,no.normalize(),ha.copy(ae.position).addScaledVector(no,n*0.62),ha.y=ie(Et(ha.x,-1200,1390),Et(ha.z,-1300,1410))}if(Xp(ha,n),ja.position.copy(ae.position),ti.info.reset(),lr.render(Qe,ae),Y.labels?.(ae,ar,rr,le==="drive"?"walk":le,Y.alt),(e0+=t)>0.08){e0=0;let i=Y.map.region,s=le==="drive"?ke.S:le==="orbit"?me:Pt,{x:a,z:r}=s;ee("#me").style.left=(a-i.x0)/(i.x1-i.x0)*100+"%",ee("#me").style.top=(r-i.z0)/(i.z1-i.z0)*100+"%",ee("#me").style.transform=`translate(-50%,-50%) rotate(${le==="drive"?Math.PI/2-ke.S.h:-ae.rotation.y}rad)`,ee("#north i").style.transform=`rotate(${ae.rotation.y}rad)`}if(so>0)so-=t,ee("#hint").classList.toggle("on",so>0)}var n0=0,Of=0,Bf=0,io=null,Hf=0;function g0(t){requestAnimationFrame(g0);let e=(t-n0)/1000;if(n0=t,e>0&&e<0.5){if(Of+=e,++Bf===50){let n=Of/Bf;if(Y.fps=1/n,Hf--,io){if(n>io.f*0.93)ss=io.a,Hf=40,cr();io=null}else if(n>0.03&&ss>0.55&&Hf<=0&&!document.hidden)io={f:n,a:ss},ss=Math.max(0.55,ss*0.8),cr();else if(n<0.0135&&ss<1)ss=Math.min(1,ss*1.06),cr();Of=Bf=0}}jf(Et(e,0,0.066))}window.__map={D:Y,U:he,O:me,G:de,P:Pt,cam:ae,scene:Qe,renderer:ti,pipe:lr,state:Ve,timing:o0,step:jf,setMode:Gi,flyTo:da,goWalk:lo,applyTime:ro,get tour(){return re},get mode(){return le},get traffic(){return sr},get people(){return co},get drive(){return ke},keys:hn,pedal:ma,look(t){if(He=null,re)Ci();le="orbit",xi(),Object.assign(me,{y:ie(t.x,t.z)+(t.up||0)},t),Object.assign(de,me)},stand(t,e,n,i=0,s){if(He=null,re)Ci();le=s?"fly":"walk",xi(),Object.assign(Pt,{x:t,z:e,yaw:n,pitch:i,y:s??ie(t,e)+fo}),yn.x=yn.z=0,ae.fov=le==="walk"?62:46},stop(){ho=!1}};Sy().catch((t)=>{console.error(t),a0("地図を開けませんでした","通信が切れている可能性があります。ページを読み込み直してください。（"+t.message+"）")});
