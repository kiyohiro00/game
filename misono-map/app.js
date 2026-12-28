var vu="188";var _u=0,yc=1,yu=2;var is=1,Mu=2,Ys=3,Js=0,fn=1,Fe=2,ss=0,Na=1,Fa=2,Mc=3,Sc=4,$r=5;var ki=100,Su=101,wu=102,Eu=103,Tu=104,Au=200,Qr=201,Ru=202,Cu=203,Pu=204,to=205,Iu=206,Lu=207,Du=208,Nu=209,Fu=210,Uu=211,Ou=212,ku=213,zu=214,Bu=0,Hu=1,Gu=2,wc=3,Wu=4,Vu=5,qu=6,Xu=7,ju=0,Ku=1,Yu=2,Un=0,Ec=1,Tc=2,Ac=3,Rc=4,Cc=5,Pc=6,Ic=7;var as=301,zi=302,Ua=303,Oa=304,eo=1000,rs=1001,Ju=1002,An=1003,no=1004;var Lc=1005;var xn=1006,Zu=1007;var Jn=1008;var bn=1009,$u=1010,Qu=1011,ka=1012,Dc=1013,oi=1014,On=1015,kn=1016,Nc=1017,Fc=1018,os=1020,td=35902,ed=35899,nd=1021,id=1022,Rn=1023,cs=1026,Si=1027,Zs=1028,za=1029,ls=1030,Uc=1031;var Oc=1033,io=33776,so=33777,ao=33778,ro=33779,kc=35840,zc=35841,Bc=35842,Hc=35843,Gc=36196,Wc=37492,Vc=37496,qc=37488,Xc=37489,oo=37490,jc=37491,Kc=37808,Yc=37809,Jc=37810,Zc=37811,$c=37812,Qc=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,al=37819,rl=37820,ol=37821,cl=36492,ll=36494,hl=36495,ul=36283,dl=36284,co=36285,fl=36286;var pl=0,sd=1,Zn="",Bi="srgb",ml="srgb-linear",gl="linear",ke="srgb";var ad=512,rd=513,od=514,xl=515,cd=516,ld=517,bl=518,vl=519;var _l="300 es",yl=2000;function Ip(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Lp.Float16Array=Float16Array;function Dp(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ca(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function hd(){let t=Ca("canvas");return t.style.display="block",t}var Nh={},js=null;function Ml(...t){let e="THREE."+t.shift();if(js)js("log",e,...t);else console.log(e,...t)}function ud(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function de(...t){t=ud(t);let e="THREE."+t.shift();if(js)js("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function ue(...t){t=ud(t);let e="THREE."+t.shift();if(js)js("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Nn(...t){let e=t.join(" ");if(e in Nh)return;Nh[e]=!0,de(...t)}function dd(t,e,n){return new Promise(function(i,s){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var fd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class wi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}var un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xo=Math.PI/180,Pa=180/Math.PI;function Ba(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[t&255]+un[t>>8&255]+un[t>>16&255]+un[t>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function _e(t,e,n){return Math.max(e,Math.min(n,t))}function Np(t,e){return(t%e+e)%e}function jo(t,e,n){return(1-n)*t+n*e}function lo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Sl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Sl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Up(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Sl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class te{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,r){let o=n[i+0],l=n[i+1],c=n[i+2],f=n[i+3],p=s[a+0],h=s[a+1],x=s[a+2],m=s[a+3];if(f!==m||o!==p||l!==h||c!==x){let y=o*p+l*h+c*x+f*m;if(y<0)p=-p,h=-h,x=-x,m=-m,y=-y;let d=1-r;if(y<0.9995){let u=Math.acos(y),b=Math.sin(u);d=Math.sin(d*u)/b,r=Math.sin(r*u)/b,o=o*d+p*r,l=l*d+h*r,c=c*d+x*r,f=f*d+m*r}else{o=o*d+p*r,l=l*d+h*r,c=c*d+x*r,f=f*d+m*r;let u=1/Math.sqrt(o*o+l*l+c*c+f*f);o*=u,l*=u,c*=u,f*=u}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,a){let r=n[i],o=n[i+1],l=n[i+2],c=n[i+3],f=s[a],p=s[a+1],h=s[a+2],x=s[a+3];return t[e]=r*x+c*f+o*h-l*p,t[e+1]=o*x+c*p+l*f-r*h,t[e+2]=l*x+c*h+r*p-o*f,t[e+3]=c*x-r*f-o*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:a}=t,{cos:r,sin:o}=Math,l=r(n/2),c=r(i/2),f=r(s/2),p=o(n/2),h=o(i/2),x=o(s/2);switch(a){case"XYZ":this._x=p*c*f+l*h*x,this._y=l*h*f-p*c*x,this._z=l*c*x+p*h*f,this._w=l*c*f-p*h*x;break;case"YXZ":this._x=p*c*f+l*h*x,this._y=l*h*f-p*c*x,this._z=l*c*x-p*h*f,this._w=l*c*f+p*h*x;break;case"ZXY":this._x=p*c*f-l*h*x,this._y=l*h*f+p*c*x,this._z=l*c*x+p*h*f,this._w=l*c*f-p*h*x;break;case"ZYX":this._x=p*c*f-l*h*x,this._y=l*h*f+p*c*x,this._z=l*c*x-p*h*f,this._w=l*c*f+p*h*x;break;case"YZX":this._x=p*c*f+l*h*x,this._y=l*h*f+p*c*x,this._z=l*c*x-p*h*f,this._w=l*c*f-p*h*x;break;case"XZY":this._x=p*c*f-l*h*x,this._y=l*h*f-p*c*x,this._z=l*c*x+p*h*f,this._w=l*c*f+p*h*x;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10],p=n+r+f;if(p>0){let h=0.5/Math.sqrt(p+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(a-i)*h}else if(n>r&&n>f){let h=2*Math.sqrt(1+n-r-f);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+a)/h,this._z=(s+l)/h}else if(r>f){let h=2*Math.sqrt(1+r-n-f);this._w=(s-l)/h,this._x=(i+a)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+f-n-r);this._w=(a-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,{_x:r,_y:o,_z:l,_w:c}=e;return this._x=n*c+a*r+i*l-s*o,this._y=i*c+a*o+s*r-n*l,this._z=s*c+a*l+n*o-i*r,this._w=a*c-n*r-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:a}=t,r=this.dot(t);if(r<0)n=-n,i=-i,s=-s,a=-a,r=-r;let o=1-e;if(r<0.9995){let l=Math.acos(r),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:a,z:r,w:o}=t,l=2*(a*i-r*n),c=2*(r*e-s*i),f=2*(s*n-a*e);return this.x=e+o*l+a*f-r*c,this.y=n+o*c+r*l-s*f,this.z=i+o*f+s*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:a,y:r,z:o}=e;return this.x=i*o-s*r,this.y=s*a-n*o,this.z=n*r-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ko=new J,Fh=new zn;class be{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,a,r,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l)}set(t,e,n,i,s,a,r,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[3],o=n[6],l=n[1],c=n[4],f=n[7],p=n[2],h=n[5],x=n[8],m=i[0],y=i[3],d=i[6],u=i[1],b=i[4],v=i[7],_=i[2],A=i[5],T=i[8];return s[0]=a*m+r*u+o*_,s[3]=a*y+r*b+o*A,s[6]=a*d+r*v+o*T,s[1]=l*m+c*u+f*_,s[4]=l*y+c*b+f*A,s[7]=l*d+c*v+f*T,s[2]=p*m+h*u+x*_,s[5]=p*y+h*b+x*A,s[8]=p*d+h*v+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8];return e*a*c-e*r*l-n*s*c+n*r*o+i*s*l-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=c*a-r*l,p=r*o-c*s,h=l*s-a*o,x=e*f+n*p+i*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return t[0]=f*m,t[1]=(i*l-c*n)*m,t[2]=(r*n-i*a)*m,t[3]=p*m,t[4]=(c*e-i*o)*m,t[5]=(i*s-r*e)*m,t[6]=h*m,t[7]=(n*o-l*e)*m,t[8]=(a*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,r){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*a+l*r)+a+t,-i*l,i*o,-i*(-l*a+o*r)+r+e,0,0,1),this}scale(t,e){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Yo=new be,Uh=new be().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Oh=new be().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Op(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,a,r){if(this.enabled===!1||a===r||!a||!r)return s;if(this.spaces[a].transfer==="srgb")s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b);if(this.spaces[a].primaries!==this.spaces[r].primaries)s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ);if(this.spaces[r].transfer==="srgb")s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b);return s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Uh,fromXYZ:Oh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Uh,fromXYZ:Oh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var Se=Op();function Mi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Xs(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Ls;class wl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Ls===void 0)Ls=Ca("canvas");Ls.width=t.width,Ls.height=t.height;let i=Ls.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Mi(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Mi(e[n]/255)*255);else e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var kp=0;class Ha{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ba(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,r=i.length;a<r;a++)if(i[a].isDataTexture)s.push(Jo(i[a].image));else s.push(Jo(i[a]))}else s=Jo(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Jo(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return wl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return de("Texture: Unable to serialize Texture."),{}}var zp=0,Zo=new J;class $e extends wi{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,r=1023,o=1009,l=$e.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ba(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=o,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=300;$e.DEFAULT_ANISOTROPY=1;class Ae{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=0.01,r=0.1,o=t.elements,l=o[0],c=o[4],f=o[8],p=o[1],h=o[5],x=o[9],m=o[2],y=o[6],d=o[10];if(Math.abs(c-p)<0.01&&Math.abs(f-m)<0.01&&Math.abs(x-y)<0.01){if(Math.abs(c+p)<0.1&&Math.abs(f+m)<0.1&&Math.abs(x+y)<0.1&&Math.abs(l+h+d-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(h+1)/2,_=(d+1)/2,A=(c+p)/4,T=(f+m)/4,g=(x+y)/4;if(b>v&&b>_)if(b<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(b),i=A/n,s=T/n;else if(v>_)if(v<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(v),n=A/i,s=g/i;else if(_<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(_),n=T/s,i=g/s;return this.set(n,i,s,e),this}let u=Math.sqrt((y-x)*(y-x)+(f-m)*(f-m)+(p-c)*(p-c));if(Math.abs(u)<0.001)u=1;return this.x=(y-x)/u,this.y=(f-m)/u,this.z=(p-c)/u,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class El extends wi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new $e({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let r=this.textures[s],o=r.images?r.images[0]:r.image;if(o.width=t,o.height=e,o.depth=n,r.isData3DTexture!==!0)r.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ha(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends El{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class $s extends $e{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tl extends $e{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ee{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,a,r,o,l,c,f,p,h,x,m,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,a,r,o,l,c,f,p,h,x,m,y)}set(t,e,n,i,s,a,r,o,l,c,f,p,h,x,m,y){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=s,d[5]=a,d[9]=r,d[13]=o,d[2]=l,d[6]=c,d[10]=f,d[14]=p,d[3]=h,d[7]=x,d[11]=m,d[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ds.setFromMatrixColumn(t,0).length(),s=1/Ds.setFromMatrixColumn(t,1).length(),a=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,a=Math.cos(n),r=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=a*c,h=a*f,x=r*c,m=r*f;e[0]=o*c,e[4]=-o*f,e[8]=l,e[1]=h+x*l,e[5]=p-m*l,e[9]=-r*o,e[2]=m-p*l,e[6]=x+h*l,e[10]=a*o}else if(t.order==="YXZ"){let p=o*c,h=o*f,x=l*c,m=l*f;e[0]=p+m*r,e[4]=x*r-h,e[8]=a*l,e[1]=a*f,e[5]=a*c,e[9]=-r,e[2]=h*r-x,e[6]=m+p*r,e[10]=a*o}else if(t.order==="ZXY"){let p=o*c,h=o*f,x=l*c,m=l*f;e[0]=p-m*r,e[4]=-a*f,e[8]=x+h*r,e[1]=h+x*r,e[5]=a*c,e[9]=m-p*r,e[2]=-a*l,e[6]=r,e[10]=a*o}else if(t.order==="ZYX"){let p=a*c,h=a*f,x=r*c,m=r*f;e[0]=o*c,e[4]=x*l-h,e[8]=p*l+m,e[1]=o*f,e[5]=m*l+p,e[9]=h*l-x,e[2]=-l,e[6]=r*o,e[10]=a*o}else if(t.order==="YZX"){let p=a*o,h=a*l,x=r*o,m=r*l;e[0]=o*c,e[4]=m-p*f,e[8]=x*f+h,e[1]=f,e[5]=a*c,e[9]=-r*c,e[2]=-l*c,e[6]=h*f+x,e[10]=p-m*f}else if(t.order==="XZY"){let p=a*o,h=a*l,x=r*o,m=r*l;e[0]=o*c,e[4]=-f,e[8]=l*c,e[1]=p*f+m,e[5]=a*c,e[9]=h*f-x,e[2]=x*f-h,e[6]=r*c,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,Hp)}lookAt(t,e,n){let i=this.elements;if(En.subVectors(t,e),En.lengthSq()===0)En.z=1;if(En.normalize(),Di.crossVectors(n,En),Di.lengthSq()===0){if(Math.abs(n.z)===1)En.x+=0.0001;else En.z+=0.0001;En.normalize(),Di.crossVectors(n,En)}return Di.normalize(),br.crossVectors(En,Di),i[0]=Di.x,i[4]=br.x,i[8]=En.x,i[1]=Di.y,i[5]=br.y,i[9]=En.y,i[2]=Di.z,i[6]=br.z,i[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],r=n[4],o=n[8],l=n[12],c=n[1],f=n[5],p=n[9],h=n[13],x=n[2],m=n[6],y=n[10],d=n[14],u=n[3],b=n[7],v=n[11],_=n[15],A=i[0],T=i[4],g=i[8],M=i[12],w=i[1],N=i[5],S=i[9],L=i[13],C=i[2],P=i[6],B=i[10],I=i[14],E=i[3],D=i[7],F=i[11],k=i[15];return s[0]=a*A+r*w+o*C+l*E,s[4]=a*T+r*N+o*P+l*D,s[8]=a*g+r*S+o*B+l*F,s[12]=a*M+r*L+o*I+l*k,s[1]=c*A+f*w+p*C+h*E,s[5]=c*T+f*N+p*P+h*D,s[9]=c*g+f*S+p*B+h*F,s[13]=c*M+f*L+p*I+h*k,s[2]=x*A+m*w+y*C+d*E,s[6]=x*T+m*N+y*P+d*D,s[10]=x*g+m*S+y*B+d*F,s[14]=x*M+m*L+y*I+d*k,s[3]=u*A+b*w+v*C+_*E,s[7]=u*T+b*N+v*P+_*D,s[11]=u*g+b*S+v*B+_*F,s[15]=u*M+b*L+v*I+_*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],r=t[5],o=t[9],l=t[13],c=t[2],f=t[6],p=t[10],h=t[14],x=t[3],m=t[7],y=t[11],d=t[15],u=o*h-l*p,b=r*h-l*f,v=r*p-o*f,_=a*h-l*c,A=a*p-o*c,T=a*f-r*c;return e*(m*u-y*b+d*v)-n*(x*u-y*_+d*A)+i*(x*b-m*_+d*T)-s*(x*v-m*A+y*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],r=t[9],o=t[2],l=t[6],c=t[10];return e*(a*c-r*l)-n*(s*c-r*o)+i*(s*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],r=t[5],o=t[6],l=t[7],c=t[8],f=t[9],p=t[10],h=t[11],x=t[12],m=t[13],y=t[14],d=t[15],u=e*r-n*a,b=e*o-i*a,v=e*l-s*a,_=n*o-i*r,A=n*l-s*r,T=i*l-s*o,g=c*m-f*x,M=c*y-p*x,w=c*d-h*x,N=f*y-p*m,S=f*d-h*m,L=p*d-h*y,C=u*L-b*S+v*N+_*w-A*M+T*g;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=(r*L-o*S+l*N)*P,t[1]=(i*S-n*L-s*N)*P,t[2]=(m*T-y*A+d*_)*P,t[3]=(p*A-f*T-h*_)*P,t[4]=(o*w-a*L-l*M)*P,t[5]=(e*L-i*w+s*M)*P,t[6]=(y*v-x*T-d*b)*P,t[7]=(c*T-p*v+h*b)*P,t[8]=(a*S-r*w+l*g)*P,t[9]=(n*w-e*S-s*g)*P,t[10]=(x*A-m*v+d*u)*P,t[11]=(f*v-c*A-h*u)*P,t[12]=(r*M-a*N-o*g)*P,t[13]=(e*N-n*M+i*g)*P,t[14]=(m*b-x*_-y*u)*P,t[15]=(c*_-f*b+p*u)*P,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:a,y:r,z:o}=t,l=s*a,c=s*r;return this.set(l*a+n,l*r-i*o,l*o+i*r,0,l*r+i*o,c*r+n,c*o-i*a,0,l*o-i*r,c*o+i*a,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:a,_z:r,_w:o}=e,l=s+s,c=a+a,f=r+r,p=s*l,h=s*c,x=s*f,m=a*c,y=a*f,d=r*f,u=o*l,b=o*c,v=o*f,{x:_,y:A,z:T}=n;return i[0]=(1-(m+d))*_,i[1]=(h+v)*_,i[2]=(x-b)*_,i[3]=0,i[4]=(h-v)*A,i[5]=(1-(p+d))*A,i[6]=(y+u)*A,i[7]=0,i[8]=(x+b)*T,i[9]=(y-u)*T,i[10]=(1-(p+m))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Ds.set(i[0],i[1],i[2]).length(),r=Ds.set(i[4],i[5],i[6]).length(),o=Ds.set(i[8],i[9],i[10]).length();if(s<0)a=-a;Xn.copy(this);let l=1/a,c=1/r,f=1/o;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=c,Xn.elements[5]*=c,Xn.elements[6]*=c,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,e.setFromRotationMatrix(Xn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2*s/(e-t),f=2*s/(n-i),p=(e+t)/(e-t),h=(n+i)/(n-i),x,m;if(o)x=s/(a-s),m=a*s/(a-s);else if(r===2000)x=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(r===2001)x=-a/(a-s),m=-a*s/(a-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,r=2000,o=!1){let l=this.elements,c=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),h=-(n+i)/(n-i),x,m;if(o)x=1/(a-s),m=a/(a-s);else if(r===2000)x=-2/(a-s),m=-(a+s)/(a-s);else if(r===2001)x=-1/(a-s),m=-s/(a-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=x,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Ds=new J,Xn=new Ee,Bp=new J(0,0,0),Hp=new J(1,1,1),Di=new J,br=new J,En=new J,kh=new Ee,zh=new zn;class Fn{constructor(t=0,e=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],r=i[8],o=i[1],l=i[5],c=i[9],f=i[2],p=i[6],h=i[10];switch(e){case"XYZ":if(this._y=Math.asin(_e(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,s);else this._x=Math.atan2(p,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-_e(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(r,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-f,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(p,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-a,l);break;case"YZX":if(this._z=Math.asin(_e(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,s);else this._x=0,this._y=Math.atan2(r,h);break;case"XZY":if(this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(p,l),this._y=Math.atan2(r,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Ga{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Gp=0,Bh=new J,Ns=new zn,gi=new Ee,vr=new J,ya=new J,Wp=new J,Vp=new zn,Hh=new J(1,0,0),Gh=new J(0,1,0),Wh=new J(0,0,1),Vh={type:"added"},qp={type:"removed"},Fs={type:"childadded",child:null},$o={type:"childremoved",child:null},Qo=!0,tc=!0;class Ie extends wi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();let t=new J,e=new Fn,n=new zn,i=new J(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new be}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Qo,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Hh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Bh.copy(t).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)vr.copy(t);else vr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)gi.lookAt(ya,vr,this.up);else gi.lookAt(vr,ya,this.up);if(this.quaternion.setFromRotationMatrix(gi),i)gi.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(gi),this.quaternion.premultiply(Ns.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return ue("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null;else ue("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),$o.child=t,this.dispatchEvent($o),$o.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld);return t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((r)=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((r)=>({...r})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(r,o){if(r[o.uuid]===void 0)r[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let o=r.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let f=o[l];s(t.shapes,f)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let o=0,l=this.material.length;o<l;o++)r.push(s(t.materials,this.material[o]));i.material=r}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let o=this.animations[r];i.animations.push(s(t.animations,o))}}if(e){let r=a(t.geometries),o=a(t.materials),l=a(t.textures),c=a(t.images),f=a(t.shapes),p=a(t.skeletons),h=a(t.animations),x=a(t.nodes);if(r.length>0)n.geometries=r;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(f.length>0)n.shapes=f;if(p.length>0)n.skeletons=p;if(h.length>0)n.animations=h;if(x.length>0)n.nodes=x}return n.object=i,n;function a(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc=t}}Ie.DEFAULT_UP=new J(0,1,0);class We extends Ie{constructor(){super();this.isGroup=!0,this.type="Group"}}var Xp={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,a=null,r=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let y=e.getJointPose(m,n),d=this._getHandJoint(l,m);if(y!==null)d.matrix.fromArray(y.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=y.radius;d.visible=y!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=c.position.distanceTo(f.position),h=0.02,x=0.005;if(l.inputState.pinching&&p>h+x)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&p<=h-x)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(r!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity)r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity);else r.hasLinearVelocity=!1;if(i.angularVelocity)r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity);else r.hasAngularVelocity=!1;this.dispatchEvent(Xp)}}}if(r!==null)r.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=a!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function ec(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Se.workingColorSpace){if(t=Np(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ec(a,s,t+0.3333333333333333),this.g=ec(a,s,t),this.b=ec(a,s,t-0.3333333333333333)}return Se.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)de("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(a===6)return this.setHex(parseInt(s,16),e);else de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=pd[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else de("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Se.workingToColorSpace(dn.copy(this),t),Math.round(_e(dn.r*255,0,255))*65536+Math.round(_e(dn.g*255,0,255))*256+Math.round(_e(dn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(dn.copy(this),e);let{r:n,g:i,b:s}=dn,a=Math.max(n,i,s),r=Math.min(n,i,s),o,l,c=(r+a)/2;if(r===a)o=0,l=0;else{let f=a-r;switch(l=c<=0.5?f/(a+r):f/(2-a-r),a){case n:o=(i-s)/f+(i<s?6:0);break;case i:o=(s-n)/f+2;break;case s:o=(n-i)/f+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t="srgb"){Se.workingToColorSpace(dn.copy(this),t);let{r:e,g:n,b:i}=dn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(jn),t.getHSL(Ji),jn.s===0)jn.h=Ji.h;if(Ji.s===0)Ji.h=jn.h;let n=jo(jn.h,Ji.h,e),i=jo(jn.s,Ji.s,e),s=jo(jn.l,Ji.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var dn=new $t;$t.NAMES=pd;class hs extends Ie{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var Kn=new J,xi=new J,nc=new J,bi=new J,Us=new J,Os=new J,qh=new J,ic=new J,sc=new J,ac=new J,rc=new Ae,oc=new Ae,cc=new Ae;class yi{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Kn.subVectors(i,e),xi.subVectors(n,e),nc.subVectors(t,e);let a=Kn.dot(Kn),r=Kn.dot(xi),o=Kn.dot(nc),l=xi.dot(xi),c=xi.dot(nc),f=a*l-r*r;if(f===0)return s.set(0,0,0),null;let p=1/f,h=(l*o-r*c)*p,x=(a*c-r*o)*p;return s.set(1-h-x,x,h)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,bi)===null)return!1;return bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,i,s,a,r,o){if(this.getBarycoord(t,e,n,i,bi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,bi.x),o.addScaledVector(a,bi.y),o.addScaledVector(r,bi.z),o}static getInterpolatedAttribute(t,e,n,i,s,a){return rc.setScalar(0),oc.setScalar(0),cc.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(rc,s.x),a.addScaledVector(oc,s.y),a.addScaledVector(cc,s.z),a}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),xi.subVectors(t,e),Kn.cross(xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Kn.cross(xi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return yi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,r;Us.subVectors(i,n),Os.subVectors(s,n),ic.subVectors(t,n);let o=Us.dot(ic),l=Os.dot(ic);if(o<=0&&l<=0)return e.copy(n);sc.subVectors(t,i);let c=Us.dot(sc),f=Os.dot(sc);if(c>=0&&f<=c)return e.copy(i);let p=o*f-c*l;if(p<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(Us,a);ac.subVectors(t,s);let h=Us.dot(ac),x=Os.dot(ac);if(x>=0&&h<=x)return e.copy(s);let m=h*l-o*x;if(m<=0&&l>=0&&x<=0)return r=l/(l-x),e.copy(n).addScaledVector(Os,r);let y=c*x-h*f;if(y<=0&&f-c>=0&&h-x>=0)return qh.subVectors(s,i),r=(f-c)/(f-c+(h-x)),e.copy(i).addScaledVector(qh,r);let d=1/(y+m+p);return a=m*d,r=p*d,e.copy(n).addScaledVector(Us,a).addScaledVector(Os,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Cn{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=s.count;a<r;a++){if(t.isMesh===!0)t.getVertexPosition(a,Yn);else Yn.fromBufferAttribute(s,a);Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();_r.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();_r.copy(n.boundingBox)}_r.applyMatrix4(t.matrixWorld),this.union(_r)}}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Ma),yr.subVectors(this.max,Ma),ks.subVectors(t.a,Ma),zs.subVectors(t.b,Ma),Bs.subVectors(t.c,Ma),!lc(jp,ks,zs,Bs,yr))return!1;Ni.subVectors(zs,ks),Fi.subVectors(Bs,zs),Zi.subVectors(ks,Bs);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-Zi.z,Zi.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,Zi.z,0,-Zi.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-Zi.y,Zi.x,0];if(!lc(e,ks,zs,Bs,yr))return!1;return Mr.crossVectors(Ni,Fi),e=[Mr.x,Mr.y,Mr.z],lc(e,ks,zs,Bs,yr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Yn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var vi=[new J,new J,new J,new J,new J,new J,new J,new J],Yn=new J,_r=new Cn,ks=new J,zs=new J,Bs=new J,Ni=new J,Fi=new J,Zi=new J,Ma=new J,yr=new J,Mr=new J,$i=new J,jp=[1,0,0,0,1,0,0,0,1];function lc(t,e,n,i,s){for(let a=0,r=t.length-3;a<=r;a+=3){$i.fromArray(t,a);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=n.dot($i),f=i.dot($i);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ke=new J,Sr=new te,Kp=0;class on extends wi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Sl(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Up(t,this.array)}}class Qs extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ta extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Yp=new Cn,Sa=new J,hc=new J;class Ei{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Yp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Sa,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(hc)),this.expandByPoint(Sa.copy(t.center).sub(hc));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Jp=0,Dn=new Ee,uc=new Ie,Hs=new J,Tn=new Cn,wa=new Cn,si=new J,wr=new J,Er=new J;class Re extends wi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Ip(t))?ta:Qs)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new be().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Cn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Tn.setFromBufferAttribute(s),this.morphTargetsRelative)wr.addVectors(this.boundingBox.min,Tn.min),Er.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(wr),this.boundingBox.expandByPoint(Er);else this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ei;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let r=e[s];if(wa.setFromBufferAttribute(r),this.morphTargetsRelative)wr.addVectors(Tn.min,wa.min),Er.addVectors(Tn.max,wa.max),Tn.expandByPoint(wr),Tn.expandByPoint(Er);else Tn.expandByPoint(wa.min),Tn.expandByPoint(wa.max)}Tn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)si.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(si));if(e)for(let s=0,a=e.length;s<a;s++){let r=e[s],o=this.morphTargetsRelative;for(let l=0,c=r.count;l<c;l++){if(si.fromBufferAttribute(r,l),o)Hs.fromBufferAttribute(t,l),si.add(Hs);i=Math.max(i,n.distanceToSquared(si))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,a=this.getAttribute("tangent");if(a===void 0||a.count!==n.count)a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a);let r=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)r[M]=new J,o[M]=new J;let c=new J,f=new J,p=new J,h=new te,x=new te,m=new te,y=new J,d=new J;function u(M,w,N){l[M]=l[w]=l[N]=1,c.fromBufferAttribute(n,M),f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,N),h.fromBufferAttribute(s,M),x.fromBufferAttribute(s,w),m.fromBufferAttribute(s,N),f.sub(c),p.sub(c),x.sub(h),m.sub(h);let S=1/(x.x*m.y-m.x*x.y);if(!isFinite(S))return;y.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(S),d.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(S),r[M].add(y),r[w].add(y),r[N].add(y),o[M].add(d),o[w].add(d),o[N].add(d)}let b=this.groups;if(b.length===0)b=[{start:0,count:t.count}];for(let M=0,w=b.length;M<w;++M){let N=b[M],{start:S,count:L}=N;for(let C=S,P=Math.min(t.count,S+L);C<P;C+=3)u(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new J,_=new J,A=new J,T=new J;function g(M){A.fromBufferAttribute(i,M),T.copy(A);let w=r[M];if(v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),v.lengthSq()===0){if(Math.abs(T.x)<0.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(T,v).normalize()}_.crossVectors(T,w);let S=_.dot(o[M])<0?-1:1;a.setXYZW(M,v.x,v.y,v.z,S)}for(let M=0,w=n.count;M<w;++M)if(l[M])g(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let i=new J,s=new J,a=new J,r=new J,o=new J,l=new J,c=new J,f=new J;if(t)for(let p=0,h=t.count;p<h;p+=3){let x=t.getX(p+0),m=t.getX(p+1),y=t.getX(p+2);i.fromBufferAttribute(e,x),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,y),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),r.add(c),o.add(c),l.add(c),n.setXYZ(x,r.x,r.y,r.z),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),c.subVectors(a,s),f.subVectors(i,s),c.cross(f),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(r,o){let{array:l,itemSize:c,normalized:f}=r,p=new l.constructor(o.length*c),h=0,x=0;for(let m=0,y=o.length;m<y;m++){if(r.isInterleavedBufferAttribute)h=o[m]*r.data.stride+r.offset;else h=o[m]*c;for(let d=0;d<c;d++)p[x++]=l[h++]}return new on(p,c,f)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Re,n=this.index.array,i=this.attributes;for(let r in i){let o=i[r],l=t(o,n);e.setAttribute(r,l)}let s=this.morphAttributes;for(let r in s){let o=[],l=s[r];for(let c=0,f=l.length;c<f;c++){let p=l[c],h=t(p,n);o.push(h)}e.morphAttributes[r]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,o=a.length;r<o;r++){let l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let f=0,p=l.length;f<p;f++){let h=l[f];c.push(h.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;if(a.length>0)t.data.groups=JSON.parse(JSON.stringify(a));let r=this.boundingSphere;if(r!==null)t.data.boundingSphere=r.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],f=s[l];for(let p=0,h=f.length;p<h;p++)c.push(f[p].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let r=t.boundingBox;if(r!==null)this.boundingBox=r.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var dc=new J,Zp=new J,$p=new be;class ri{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=dc.subVectors(n,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(dc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let a=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(a<0||a>1))return null;return e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),i=this.coplanarPoint(dc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var Qp=0;class Ti extends wi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ba(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let a=[];for(let r in s){let o=s[r];delete o.metadata,a.push(o)}return a}if(e){let s=i(t.textures),a=i(t.images);if(s.length>0)n.textures=s;if(a.length>0)n.images=a}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new $t().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new ri().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new te().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var _i=new J,fc=new J,Tr=new J,Ar=new J;class Hi{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return _i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){fc.copy(t).add(e).multiplyScalar(0.5),Tr.copy(e).sub(t).normalize(),Ar.copy(this.origin).sub(fc);let s=t.distanceTo(e)*0.5,a=-this.direction.dot(Tr),r=Ar.dot(this.direction),o=-Ar.dot(Tr),l=Ar.lengthSq(),c=Math.abs(1-a*a),f,p,h,x;if(c>0)if(f=a*o-r,p=a*r-o,x=s*c,f>=0)if(p>=-x)if(p<=x){let m=1/c;f*=m,p*=m,h=f*(f+a*p+2*r)+p*(a*f+p+2*o)+l}else p=s,f=Math.max(0,-(a*p+r)),h=-f*f+p*(p+2*o)+l;else p=-s,f=Math.max(0,-(a*p+r)),h=-f*f+p*(p+2*o)+l;else if(p<=-x)f=Math.max(0,-(-a*s+r)),p=f>0?-s:Math.min(Math.max(-s,-o),s),h=-f*f+p*(p+2*o)+l;else if(p<=x)f=0,p=Math.min(Math.max(-s,-o),s),h=p*(p+2*o)+l;else f=Math.max(0,-(a*s+r)),p=f>0?s:Math.min(Math.max(-s,-o),s),h=-f*f+p*(p+2*o)+l;else p=a>0?-s:s,f=Math.max(0,-(a*p+r)),h=-f*f+p*(p+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,f);if(i)i.copy(fc).addScaledVector(Tr,p);return h}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),i=_i.dot(_i)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),r=n-a,o=n+a;if(o<0)return null;if(r<0)return this.at(o,e);return this.at(r,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,a,r,o,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,p=this.origin;if(l>=0)n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l;else n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l;if(c>=0)s=(t.min.y-p.y)*c,a=(t.max.y-p.y)*c;else s=(t.max.y-p.y)*c,a=(t.min.y-p.y)*c;if(n>a||s>i)return null;if(s>n||isNaN(n))n=s;if(a<i||isNaN(i))i=a;if(f>=0)r=(t.min.z-p.z)*f,o=(t.max.z-p.z)*f;else r=(t.max.z-p.z)*f,o=(t.min.z-p.z)*f;if(n>o||r>i)return null;if(r>n||n!==n)n=r;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,r=this.direction,{x:o,y:l,z:c}=r,f=t.x-a.x,p=t.y-a.y,h=t.z-a.z,x=e.x-a.x,m=e.y-a.y,y=e.z-a.z,d=n.x-a.x,u=n.y-a.y,b=n.z-a.z,v=Math.abs(o),_=Math.abs(l),A=Math.abs(c),T,g,M,w,N,S,L,C,P,B,I,E;if(v>=_&&v>=A)if(M=o,S=f,P=x,E=d,o>=0)T=l,g=c,w=p,N=h,L=m,C=y,B=u,I=b;else T=c,g=l,w=h,N=p,L=y,C=m,B=b,I=u;else if(_>=A)if(M=l,S=p,P=m,E=u,l>=0)T=c,g=o,w=h,N=f,L=y,C=x,B=b,I=d;else T=o,g=c,w=f,N=h,L=x,C=y,B=d,I=b;else if(M=c,S=h,P=y,E=b,c>=0)T=o,g=l,w=f,N=p,L=x,C=m,B=d,I=u;else T=l,g=o,w=p,N=f,L=m,C=x,B=u,I=d;if(M===0)return null;let D=T/M,F=g/M,k=1/M,H=w-D*S,V=N-F*S,z=L-D*P,it=C-F*P,st=B-D*E,et=I-F*E,ot=st*it-et*z,xt=H*et-V*st,Gt=z*V-it*H;if(i){if(ot<0||xt<0||Gt<0)return null}else if((ot<0||xt<0||Gt<0)&&(ot>0||xt>0||Gt>0))return null;let Mt=ot+xt+Gt;if(Mt===0)return null;let It=k*(ot*S+xt*P+Gt*E);if(Mt>0?It<0:It>0)return null;return this.at(It/Mt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $n extends Ti{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Xh=new Ee,Qi=new Hi,Rr=new Ei,jh=new J,Cr=new J,Pr=new J,Ir=new J,Kh=new J,Yh=new J,Jh=new J,Lr=new te,Dr=new te,Nr=new te,pc=new Ae,Fr=new Ae,Zh=new J,Ur=new J;class pe extends Ie{constructor(t=new Re,e=new $n){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],a=i.morphAttributes[t],r=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Fr.setScalar(0);for(let l=0,c=a.length;l<c;l++){let f=o[l];if(f===0)continue;if(pc.fromBufferAttribute(a[l],e),r)Fr.addScaledVector(pc,f);else Fr.addScaledVector(pc.sub(n),f)}n.add(Fr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Qi.copy(t.ray).recast(t.near),Rr.containsPoint(Qi.origin)===!1){if(Qi.intersectSphere(Rr,jh)===null)return;if(Qi.origin.distanceToSquared(jh)>(t.far-t.near)**2)return}if(Xh.copy(s).invert(),Qi.copy(t.ray).applyMatrix4(Xh),n.boundingBox!==null){if(Qi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Qi)}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,r=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,{groups:p,drawRange:h}=s;if(r!==null)if(Array.isArray(a))for(let x=0,m=p.length;x<m;x++){let y=p[x],d=a[y.materialIndex],u=Math.max(y.start,h.start),b=Math.min(r.count,Math.min(y.start+y.count,h.start+h.count));for(let v=u,_=b;v<_;v+=3){let A=r.getX(v),T=r.getX(v+1),g=r.getX(v+2);if(i=Or(this,d,t,n,l,c,f,A,T,g),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let x=Math.max(0,h.start),m=Math.min(r.count,h.start+h.count);for(let y=x,d=m;y<d;y+=3){let u=r.getX(y),b=r.getX(y+1),v=r.getX(y+2);if(i=Or(this,a,t,n,l,c,f,u,b,v),i)i.faceIndex=Math.floor(y/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,m=p.length;x<m;x++){let y=p[x],d=a[y.materialIndex],u=Math.max(y.start,h.start),b=Math.min(o.count,Math.min(y.start+y.count,h.start+h.count));for(let v=u,_=b;v<_;v+=3){let A=v,T=v+1,g=v+2;if(i=Or(this,d,t,n,l,c,f,A,T,g),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let x=Math.max(0,h.start),m=Math.min(o.count,h.start+h.count);for(let y=x,d=m;y<d;y+=3){let u=y,b=y+1,v=y+2;if(i=Or(this,a,t,n,l,c,f,u,b,v),i)i.faceIndex=Math.floor(y/3),e.push(i)}}}}function tm(t,e,n,i,s,a,r,o){let l;if(e.side===1)l=i.intersectTriangle(r,a,s,!0,o);else l=i.intersectTriangle(s,a,r,e.side===0,o);if(l===null)return null;Ur.copy(o),Ur.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Ur);if(c<n.near||c>n.far)return null;return{distance:c,point:Ur.clone(),object:t}}function Or(t,e,n,i,s,a,r,o,l,c){t.getVertexAttribute("position",o,Cr),t.getVertexAttribute("position",l,Pr),t.getVertexAttribute("position",c,Ir);let f=tm(t,e,n,i,Cr,Pr,Ir,Zh);if(f){let p=new J;if(yi.getBarycoord(Zh,Cr,Pr,Ir,p),s)t.getVertexAttribute("uv",o,Lr),t.getVertexAttribute("uv",l,Dr),t.getVertexAttribute("uv",c,Nr),f.uv=new te().addScaledVector(Lr,p.x).addScaledVector(Dr,p.y).addScaledVector(Nr,p.z);if(a)t.getVertexAttribute("uv1",o,Lr),t.getVertexAttribute("uv1",l,Dr),t.getVertexAttribute("uv1",c,Nr),f.uv1=new te().addScaledVector(Lr,p.x).addScaledVector(Dr,p.y).addScaledVector(Nr,p.z);if(r){if(t.getVertexAttribute("normal",o,Kh),t.getVertexAttribute("normal",l,Yh),t.getVertexAttribute("normal",c,Jh),f.normal=new J().addScaledVector(Kh,p.x).addScaledVector(Yh,p.y).addScaledVector(Jh,p.z),f.normal.dot(i.direction)>0)f.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new J,materialIndex:0};yi.getNormal(Cr,Pr,Ir,h.normal),f.face=h,f.barycoord=p}return f}class ci extends $e{constructor(t=null,e=1,n=1,i,s,a,r,o,l=1003,c=1003,f,p){super(null,a,r,o,l,c,i,s,f,p);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oi extends on{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Gs=new Ee,$h=new Ee,kr=[],Qh=new Cn,em=new Ee,Ea=new pe,Ta=new Ei;class an extends pe{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,em)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Cn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Qh.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ei;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Ta.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),t.ray.intersectsSphere(Ta)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Gs),$h.multiplyMatrices(n,Gs),Ea.matrixWorld=$h,Ea.raycast(t,kr);for(let a=0,r=kr.length;a<r;a++){let o=kr[a];o.instanceId=s,o.object=this,e.push(o)}kr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ci(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let r=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return s[o]=r,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ts=new Ei,nm=new te(0.5,0.5),zr=new J;class es{constructor(t=new ri,e=new ri,n=new ri,i=new ri,s=new ri,a=new ri){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(s),r[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],f=s[5],p=s[6],h=s[7],x=s[8],m=s[9],y=s[10],d=s[11],u=s[12],b=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-a,h-c,d-x,_-u).normalize(),i[1].setComponents(l+a,h+c,d+x,_+u).normalize(),i[2].setComponents(l+r,h+f,d+m,_+b).normalize(),i[3].setComponents(l-r,h-f,d-m,_-b).normalize(),n)i[4].setComponents(o,p,y,v).normalize(),i[5].setComponents(l-o,h-p,d-y,_-v).normalize();else if(i[4].setComponents(l-o,h-p,d-y,_-v).normalize(),e===2000)i[5].setComponents(l+o,h+p,d+y,_+v).normalize();else if(e===2001)i[5].setComponents(o,p,y,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=nm.distanceTo(t.center);return ts.radius=0.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(zr.x=i.normal.x>0?t.max.x:t.min.x,zr.y=i.normal.y>0?t.max.y:t.min.y,zr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var tu=new Ee;class ho{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(tu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new es;n[i].setFromProjectionMatrix(tu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new es;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new ho().copy(this)}}class us extends Ti{constructor(t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}var Jr=new J,Zr=new J,eu=new Ee,Aa=new Hi,Br=new Ei,mc=new J,nu=new J;class Al extends Ie{constructor(t=new Re,e=new us){super();this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Jr.fromBufferAttribute(e,i-1),Zr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jr.distanceTo(Zr);t.setAttribute("lineDistance",new re(n,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Br.copy(n.boundingSphere),Br.applyMatrix4(i),Br.radius+=s,t.ray.intersectsSphere(Br)===!1)return;eu.copy(i).invert(),Aa.copy(t.ray).applyMatrix4(eu);let r=s/i.getMaxScaleOnAxis(),o=r*r,l=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let m=h,y=x-1;m<y;m+=l){let d=c.getX(m),u=c.getX(m+1),b=Hr(this,t,Aa,o,d,u,m);if(b)e.push(b)}if(this.isLineLoop){let m=c.getX(x-1),y=c.getX(h),d=Hr(this,t,Aa,o,m,y,x-1);if(d)e.push(d)}}else{let h=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let m=h,y=x-1;m<y;m+=l){let d=Hr(this,t,Aa,o,m,m+1,m);if(d)e.push(d)}if(this.isLineLoop){let m=Hr(this,t,Aa,o,x-1,h,x-1);if(m)e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Hr(t,e,n,i,s,a,r){let o=t.geometry.attributes.position;if(Jr.fromBufferAttribute(o,s),Zr.fromBufferAttribute(o,a),n.distanceSqToSegment(Jr,Zr,mc,nu)>i)return;mc.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(mc);if(c<e.near||c>e.far)return;return{distance:c,point:nu.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var iu=new J,su=new J;class ds extends Al{constructor(t,e){super(t,e);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)iu.fromBufferAttribute(e,i),su.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+iu.distanceTo(su);t.setAttribute("lineDistance",new re(n,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Va extends Ti{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var au=new Ee,xc=new Hi,Gr=new Ei,Wr=new J;class uo extends Ie{constructor(t=new Re,e=new Va){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=s,t.ray.intersectsSphere(Gr)===!1)return;au.copy(i).invert(),xc.copy(t.ray).applyMatrix4(au);let r=s/i.getMaxScaleOnAxis(),o=r*r,l=n.index,f=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),h=Math.min(l.count,a.start+a.count);for(let x=p,m=h;x<m;x++){let y=l.getX(x);Wr.fromBufferAttribute(f,y),ru(Wr,y,o,i,t,e,this)}}else{let p=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let x=p,m=h;x<m;x++)Wr.fromBufferAttribute(f,x),ru(Wr,x,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function ru(t,e,n,i,s,a,r){let o=xc.distanceSqToPoint(t);if(o<n){let l=new J;xc.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class fo extends $e{constructor(t=[],e=301,n,i,s,a,r,o,l,c){super(t,e,n,i,s,a,r,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gi extends $e{constructor(t,e,n,i,s,a,r,o,l){super(t,e,n,i,s,a,r,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class li extends $e{constructor(t,e,n=1014,i,s,a,r=1003,o=1003,l,c=1026,f=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,i,s,a,r,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ha(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class po extends li{constructor(t,e=1014,n=301,i,s,a=1003,r=1003,o,l=1026){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,i,s,a,r,o,l);this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class mo extends $e{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class hi extends Re{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let r=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let o=[],l=[],c=[],f=[],p=0,h=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,s,4),x("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(f,2));function x(m,y,d,u,b,v,_,A,T,g,M){let w=v/T,N=_/g,S=v/2,L=_/2,C=A/2,P=T+1,B=g+1,I=0,E=0,D=new J;for(let F=0;F<B;F++){let k=F*N-L;for(let H=0;H<P;H++){let V=H*w-S;D[m]=V*u,D[y]=k*b,D[d]=C,l.push(D.x,D.y,D.z),D[m]=0,D[y]=0,D[d]=A>0?1:-1,c.push(D.x,D.y,D.z),f.push(H/T),f.push(1-F/g),I+=1}}for(let F=0;F<g;F++)for(let k=0;k<T;k++){let H=p+k+P*F,V=p+k+P*(F+1),z=p+(k+1)+P*(F+1),it=p+(k+1)+P*F;o.push(H,V,it),o.push(V,z,it),E+=6}r.addGroup(h,E,M),h+=E,p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class fs extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],r=[],o=[],l=new J,c=new te;a.push(0,0,0),r.push(0,0,1),o.push(0.5,0.5);for(let f=0,p=3;f<=e;f++,p+=3){let h=n+f/e*i;l.x=t*Math.cos(h),l.y=t*Math.sin(h),a.push(l.x,l.y,l.z),r.push(0,0,1),c.x=(a[p]/t+1)/2,c.y=(a[p+1]/t+1)/2,o.push(c.x,c.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}function im(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,a=md(t,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i)a=cm(t,e,a,n);if(t.length>80*n){o=t[0],l=t[1];let f=o,p=l;for(let h=n;h<s;h+=n){let x=t[h],m=t[h+1];if(x<o)o=x;if(m<l)l=m;if(x>f)f=x;if(m>p)p=m}c=Math.max(f-o,p-l),c=c!==0?32767/c:0}return Ia(a,r,n,o,l,c,0),r}function md(t,e,n,i,s){let a;if(s===vm(t,e,n,i)>0)for(let r=e;r<n;r+=i)a=ou(r/i|0,t[r],t[r+1],a);else for(let r=n-i;r>=e;r-=i)a=ou(r/i|0,t[r],t[r+1],a);if(a&&Ks(a,a.next))Da(a),a=a.next;return a}function ns(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Ks(n,n.next)||Ge(n.prev,n,n.next)===0)){if(Da(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ia(t,e,n,i,s,a,r){if(!t)return;if(!r&&a)fm(t,i,s,a);let o=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(a?am(t,i,s,a):sm(t)){e.push(l.i,t.i,c.i),Da(t),t=c.next,o=c.next;continue}if(t=c,t===o){if(!r)Ia(ns(t),e,n,i,s,a,1);else if(r===1)t=rm(ns(t),e),Ia(t,e,n,i,s,a,2);else if(r===2)om(t,e,n,i,s,a);break}}}function sm(t){let e=t.prev,n=t,i=t.next;if(Ge(e,n,i)>=0)return!1;let s=e.x,a=n.x,r=i.x,o=e.y,l=n.y,c=i.y,f=Math.min(s,a,r),p=Math.min(o,l,c),h=Math.max(s,a,r),x=Math.max(o,l,c),m=i.next;while(m!==e){if(m.x>=f&&m.x<=h&&m.y>=p&&m.y<=x&&Ra(s,o,a,l,r,c,m.x,m.y)&&Ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function am(t,e,n,i){let s=t.prev,a=t,r=t.next;if(Ge(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,f=s.y,p=a.y,h=r.y,x=Math.min(o,l,c),m=Math.min(f,p,h),y=Math.max(o,l,c),d=Math.max(f,p,h),u=bc(x,m,e,n,i),b=bc(y,d,e,n,i),{prevZ:v,nextZ:_}=t;while(v&&v.z>=u&&_&&_.z<=b){if(v.x>=x&&v.x<=y&&v.y>=m&&v.y<=d&&v!==s&&v!==r&&Ra(o,f,l,p,c,h,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,_.x>=x&&_.x<=y&&_.y>=m&&_.y<=d&&_!==s&&_!==r&&Ra(o,f,l,p,c,h,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(v&&v.z>=u){if(v.x>=x&&v.x<=y&&v.y>=m&&v.y<=d&&v!==s&&v!==r&&Ra(o,f,l,p,c,h,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(_&&_.z<=b){if(_.x>=x&&_.x<=y&&_.y>=m&&_.y<=d&&_!==s&&_!==r&&Ra(o,f,l,p,c,h,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rm(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Ks(i,s)&&xd(i,n,n.next,s)&&La(i,s)&&La(s,i))e.push(i.i,n.i,s.i),Da(n),Da(n.next),n=t=s;n=n.next}while(n!==t);return ns(n)}function om(t,e,n,i,s,a){let r=t;do{let o=r.next.next;while(o!==r.prev){if(r.i!==o.i&&gm(r,o)){let l=bd(r,o);r=ns(r,r.next),l=ns(l,l.next),Ia(r,e,n,i,s,a,0),Ia(l,e,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==t)}function cm(t,e,n,i){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*i,l=a<r-1?e[a+1]*i:t.length,c=md(t,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(mm(c))}s.sort(lm);for(let a=0;a<s.length;a++)n=hm(s[a],n);return n}function lm(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function hm(t,e){let n=um(t,e);if(!n)return e;let i=bd(n,t);return ns(i,i.next),ns(n,n.next)}function um(t,e){let n=e,{x:i,y:s}=t,a=-1/0,r;if(Ks(t,n))return n;do{if(Ks(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>a){if(a=p,r=n.x<n.next.x?n:n.next,p===i)return r}}n=n.next}while(n!==e);if(!r)return null;let o=r,l=r.x,c=r.y,f=1/0;n=r;do{if(i>=n.x&&n.x>=l&&i!==n.x&&gd(s<c?i:a,s,l,c,s<c?a:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);if(La(n,t)&&(p<f||p===f&&(n.x>r.x||n.x===r.x&&dm(r,n))))r=n,f=p}n=n.next}while(n!==o);return r}function dm(t,e){return Ge(t.prev,t,e.prev)<0&&Ge(e.next,t,t.next)<0}function fm(t,e,n,i){let s=t;do{if(s.z===0)s.z=bc(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,pm(s)}function pm(t){let e,n=1;do{let i=t,s;t=null;let a=null;e=0;while(i){e++;let r=i,o=0;for(let c=0;c<n;c++)if(o++,r=r.nextZ,!r)break;let l=n;while(o>0||l>0&&r){if(o!==0&&(l===0||!r||i.z<=r.z))s=i,i=i.nextZ,o--;else s=r,r=r.nextZ,l--;if(a)a.nextZ=s;else t=s;s.prevZ=a,a=s}i=r}a.nextZ=null,n*=2}while(e>1);return t}function bc(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function mm(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function gd(t,e,n,i,s,a,r,o){return(s-r)*(e-o)>=(t-r)*(a-o)&&(t-r)*(i-o)>=(n-r)*(e-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function Ra(t,e,n,i,s,a,r,o){return!(t===r&&e===o)&&gd(t,e,n,i,s,a,r,o)}function gm(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!xm(t,e)&&(La(t,e)&&La(e,t)&&bm(t,e)&&(Ge(t.prev,t,e.prev)||Ge(t,e.prev,e))||Ks(t,e)&&Ge(t.prev,t,t.next)>0&&Ge(e.prev,e,e.next)>0)}function Ge(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ks(t,e){return t.x===e.x&&t.y===e.y}function xd(t,e,n,i){let s=qr(Ge(t,e,n)),a=qr(Ge(t,e,i)),r=qr(Ge(n,i,t)),o=qr(Ge(n,i,e));if(s!==a&&r!==o)return!0;if(s===0&&Vr(t,n,e))return!0;if(a===0&&Vr(t,i,e))return!0;if(r===0&&Vr(n,t,i))return!0;if(o===0&&Vr(n,e,i))return!0;return!1}function Vr(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function qr(t){return t>0?1:t<0?-1:0}function xm(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&xd(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function La(t,e){return Ge(t.prev,t,t.next)<0?Ge(t,e,t.next)>=0&&Ge(t,t.prev,e)>=0:Ge(t,e,t.prev)<0||Ge(t,t.next,e)<0}function bm(t,e){let n=t,i=!1,s=(t.x+e.x)/2,a=(t.y+e.y)/2;do{if(n.y>a!==n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function bd(t,e){let n=vc(t.i,t.x,t.y),i=vc(e.i,e.x,e.y),s=t.next,a=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function ou(t,e,n,i){let s=vc(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Da(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function vc(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vm(t,e,n,i){let s=0;for(let a=e,r=n-i;a<n;a+=i)s+=(t[r]-t[a])*(t[a+1]+t[r+1]),r=a;return s}class vd{static triangulate(t,e,n=2){return im(t,e,n)}}class Ai{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Ai.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];cu(t),lu(n,t);let a=t.length;e.forEach(cu);for(let o=0;o<e.length;o++)i.push(a),a+=e[o].length,lu(n,e[o]);let r=vd.triangulate(n,i);for(let o=0;o<r.length;o+=3)s.push(r.slice(o,o+3));return s}}function cu(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function lu(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Ri extends Re{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,r=Math.floor(n),o=Math.floor(i),l=r+1,c=o+1,f=t/r,p=e/o,h=[],x=[],m=[],y=[];for(let d=0;d<c;d++){let u=d*p-a;for(let b=0;b<l;b++){let v=b*f-s;x.push(v,-u,0),m.push(0,0,1),y.push(b/r),y.push(1-d/o)}}for(let d=0;d<o;d++)for(let u=0;u<r;u++){let b=u+l*d,v=u+l*(d+1),_=u+1+l*(d+1),A=u+1+l*d;h.push(b,v,A),h.push(v,_,A)}this.setIndex(h),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(m,3)),this.setAttribute("uv",new re(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.width,t.height,t.widthSegments,t.heightSegments)}}class qa extends Re{constructor(t=0.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let r=[],o=[],l=[],c=[],f=t,p=(e-t)/i,h=new J,x=new te;for(let m=0;m<=i;m++){for(let y=0;y<=n;y++){let d=s+y/n*a;h.x=f*Math.cos(d),h.y=f*Math.sin(d),o.push(h.x,h.y,h.z),l.push(0,0,1),x.x=(h.x/e+1)/2,x.y=(h.y/e+1)/2,c.push(x.x,x.y)}f+=p}for(let m=0;m<i;m++){let y=m*(n+1);for(let d=0;d<n;d++){let u=d+y,b=u,v=u+n+1,_=u+n+2,A=u+1;r.push(b,v,A),r.push(v,_,A)}}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xa extends Re{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,r=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+r,Math.PI),l=0,c=[],f=new J,p=new J,h=[],x=[],m=[],y=[];for(let d=0;d<=n;d++){let u=[],b=d/n,v=a+b*r,_=t*Math.cos(v),A=Math.sqrt(t*t-_*_),T=0;if(d===0&&a===0)T=0.5/e;else if(d===n&&o===Math.PI)T=-0.5/e;for(let g=0;g<=e;g++){let M=g/e,w=i+M*s;f.x=-A*Math.cos(w),f.y=_,f.z=A*Math.sin(w),x.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),y.push(M+T,1-b),u.push(l++)}c.push(u)}for(let d=0;d<n;d++)for(let u=0;u<e;u++){let b=c[d][u+1],v=c[d][u],_=c[d+1][u],A=c[d+1][u+1];if(d!==0||a>0)h.push(b,v,A);if(d!==n-1||o<Math.PI)h.push(v,_,A)}this.setIndex(h),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(m,3)),this.setAttribute("uv",new re(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function ps(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(hu(s))if(s.isRenderTargetTexture)de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[n][i]=a}else e[n][i]=s.slice();else e[n][i]=s}}return e}function pn(t){let e={};for(let n=0;n<t.length;n++){let i=ps(t[n]);for(let s in i)e[s]=i[s]}return e}function hu(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function _m(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Rl(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return Se.workingColorSpace}var _d={clone:ps,merge:pn},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends Ti{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;if(a&&a.isTexture)e.uniforms[i]={type:"t",value:a.toJSON(t).uuid};else if(a&&a.isColor)e.uniforms[i]={type:"c",value:a.getHex()};else if(a&&a.isVector2)e.uniforms[i]={type:"v2",value:a.toArray()};else if(a&&a.isVector3)e.uniforms[i]={type:"v3",value:a.toArray()};else if(a&&a.isVector4)e.uniforms[i]={type:"v4",value:a.toArray()};else if(a&&a.isMatrix3)e.uniforms[i]={type:"m3",value:a.toArray()};else if(a&&a.isMatrix4)e.uniforms[i]={type:"m4",value:a.toArray()};else e.uniforms[i]={value:a}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(i.value);break;case"v2":this.uniforms[n].value=new te().fromArray(i.value);break;case"v3":this.uniforms[n].value=new J().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(i.value);break;case"m3":this.uniforms[n].value=new be().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Cl extends Sn{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ye extends Ti{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ea extends ye{constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){if(this._diffuseRoughness>0!==t>0)this.version++;this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get reflectivity(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+0.4*t)/(1-0.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){if(this._retroreflectivity>0!==t>0)this.version++;this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Pl extends Ti{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Il extends Ti{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ws(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Xr(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class ms{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let r=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let r=e[1];if(t<r)n=2,s=r;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}while(n<a){let r=n+a>>>1;if(t<e[r])a=r;else n=r+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ll extends ms{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,r=i[s],o=i[a];if(r===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,r=2*e-n;break;case 2402:s=i.length-2,r=e+i[s]-i[s+1];break;default:s=t,r=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,o=2*n-e;break;case 2402:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-r),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,x=(n-e)/(i-e),m=x*x,y=m*x,d=-p*y+2*p*m-p*x,u=(1+p)*y+(-1.5-2*p)*m+(-0.5+p)*x+1,b=(-1-h)*y+(1.5+h)*m+0.5*x,v=h*y-h*m;for(let _=0;_!==r;++_)s[_]=d*a[c+_]+u*a[l+_]+b*a[o+_]+v*a[f+_];return s}}class Dl extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=(n-e)/(i-e),f=1-c;for(let p=0;p!==r;++p)s[p]=a[l+p]*f+a[o+p]*c;return s}}class Nl extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Fl extends ms{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=t*r,l=o-r,c=this.inTangents,f=this.outTangents;if(!c||!f){let x=(n-e)/(i-e),m=1-x;for(let y=0;y!==r;++y)s[y]=a[l+y]*m+a[o+y]*x;return s}let p=r*2,h=t-1;for(let x=0;x!==r;++x){let m=a[l+x],y=a[o+x],d=h*p+x*2,u=f[d],b=f[d+1],v=t*p+x*2,_=c[v],A=c[v+1],T=wm(n,e,u,_,i);s[x]=yd(T,m,b,A,y)}return s}}function yd(t,e,n,i,s){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*s}function Sm(t,e,n,i,s){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(s-i)}function wm(t,e,n,i,s){let a=(t-e)/(s-e);for(let r=0;r<8;r++){let o=yd(a,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=Sm(a,e,n,i,s);if(Math.abs(l)<0.0000000001)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class Bn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Xr(t.settings))n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Xr(this.settings))uu(this.settings.inTangents,t),uu(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Xr(this.settings))du(this.settings.inTangents,t),du(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;while(s!==i&&n[s]<t)++s;while(a!==-1&&n[a]>e)--a;if(++a,s!==0||a!==i){if(s>=a)a=Math.max(a,1),s=a-1;let r=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*r,a*r)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)ue("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ue("KeyframeTrack: Track is empty.",this),t=!1;let a=null;for(let r=0;r!==s;r++){let o=n[r];if(typeof o==="number"&&isNaN(o)){ue("KeyframeTrack: Time is not a valid number.",this,r,o),t=!1;break}if(a!==null&&a>o){ue("KeyframeTrack: Out of order keys.",this,r,o,a),t=!1;break}a=o}if(i!==void 0){if(Dp(i))for(let r=0,o=i.length;r!==o;++r){let l=i[r];if(isNaN(l)){ue("KeyframeTrack: Value is not a valid number.",this,r,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let r=1;r<s;++r){let o=!1,l=t[r],c=t[r+1];if(l!==c&&(r!==1||l!==t[0]))if(!i){let f=r*n,p=f-n,h=f+n;for(let x=0;x!==n;++x){let m=e[f+x];if(m!==e[p+x]||m!==e[h+x]){o=!0;break}}}else o=!0;if(o){if(r!==a){t[a]=t[r];let f=r*n,p=a*n;for(let h=0;h!==n;++h)e[p+h]=e[f+h]}++a}}if(s>0){t[a]=t[s];for(let r=s*n,o=a*n,l=0;l!==n;++l)e[o+l]=e[r+l];++a}if(a!==t.length)this.times=t.slice(0,a),this.values=e.slice(0,a*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Xr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function uu(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function du(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=2301;class gs extends Bn{constructor(t,e,n){super(t,e,n)}}gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=2300;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ul extends Bn{constructor(t,e,n,i){super(t,e,n,i)}}Ul.prototype.ValueTypeName="color";class Ol extends Bn{constructor(t,e,n,i){super(t,e,n,i)}}Ol.prototype.ValueTypeName="number";class kl extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,r=this.valueSize,o=(n-e)/(i-e),l=t*r;for(let c=l+r;l!==c;l+=4)zn.slerpFlat(s,0,a,l-r,a,l,o);return s}}class go extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}}go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends Bn{constructor(t,e,n){super(t,e,n)}}xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=2300;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class zl extends Bn{constructor(t,e,n,i){super(t,e,n,i)}}zl.prototype.ValueTypeName="vector";class Bl{constructor(t,e,n){let i=this,s=!1,a=0,r=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(r++,s===!1){if(i.onStart!==void 0)i.onStart(c,a,r)}s=!0},this.itemEnd=function(c){if(a++,i.onProgress!==void 0)i.onProgress(c,a,r);if(a===r){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);if(f!==-1)l.splice(f,2);return this},this.getHandler=function(c){for(let f=0,p=l.length;f<p;f+=2){let h=l[f],x=l[f+1];if(h.global)h.lastIndex=0;if(h.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Md=new Bl;class Hl{constructor(t){if(this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";class ja extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class xo extends ja{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var gc=new Ee,fu=new J,pu=new J;class bo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(fu),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,r=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,1,0,0,0,0,1);else e.set(0.5*a,0,0,0.5*a+o,0,0.5*r,0,0.5*r+l,0,0,0.5,0.5,0,0,0,1);e.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var jr=new J,Kr=new zn,ai=new J;class vo extends Ie{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(jr,Kr,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(jr,Kr,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(jr,Kr,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(jr,Kr,ai.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Ui=new J,mu=new te,gu=new te;class gn extends vo{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xo*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Xo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,i,s,a){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xo*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=a;s+=a.offsetX*i/o,e-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let r=this.filmOffset;if(r!==0)s+=t*r/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Sd extends bo{constructor(){super(new gn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Pa*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;if(n!==e.fov||i!==e.aspect||s!==e.far)e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix();super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class _o extends ja{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Sd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);if(e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture)e.object.map=this.map.toJSON(t).uuid;return e.object.shadow=this.shadow.toJSON(),e}}class na extends vo{constructor(t=-1,e=1,n=1,i=-1,s=0.1,a=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,r=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,r-=c*this.view.offsetY,o=r-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class wd extends bo{constructor(){super(new na(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ka extends ja{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new wd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class yo extends Re{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}var Vs=-90,qs=1;class Ya extends Ie{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(Vs,qs,t,e);i.layers=this.layers,this.add(i);let s=new gn(Vs,qs,t,e);s.layers=this.layers,this.add(s);let a=new gn(Vs,qs,t,e);a.layers=this.layers,this.add(a);let r=new gn(Vs,qs,t,e);r.layers=this.layers,this.add(r);let o=new gn(Vs,qs,t,e);o.layers=this.layers,this.add(o);let l=new gn(Vs,qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,r,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,a,r,o,l,c]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(t.isWebGLRenderer===!0)y=t.state.buffers.depth.getReversed();else y=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,2,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,3,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,i),y&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(f,p,h),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Gl extends gn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Wl="\\[\\]\\.:\\/",Em=new RegExp("["+Wl+"]","g"),Vl="[^"+Wl+"]",Tm="[^"+Wl.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Vl),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),Im=new RegExp("^"+Am+Rm+Cm+Pm+"$"),Lm=["material","materials","bones","map"],Yr=["__proto__","constructor","prototype"];class Ed{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ne{constructor(t,e,n){this.path=e,this.parsedPath=n||Ne.parseTrackName(e),this.node=Ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ne(t,e,n);else return new Ne.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Lm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let r=s[a];if(r.name===e||r.uuid===e)return r;let o=n(r.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ne.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yr.includes(n)||Yr.includes(e.objectIndex)||Yr.includes(i)||Yr.includes(s)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let r=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)r=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)r=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(a[s]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else if(a.fromArray!==void 0&&a.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=a;else if(Array.isArray(a))o=this.BindingType.EntireArray,this.resolvedProperty=a;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ne.Composite=Ed;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new Float32Array(1);var xu=new Ee;class Mo{constructor(t,e,n=0,i=1/0){this.ray=new Hi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(t,e=!0,n=[]){return _c(t,this,n,e),n.sort(bu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)_c(t[i],this,n,e);return n.sort(bu),n}}function bu(t,e){return t.distance-e.distance}function _c(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let a=t.children;for(let r=0,o=a.length;r<o;r++)_c(a[r],e,n,!0)}}class Td{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function ql(t,e,n,i){let s=Dm(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Dm(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)de("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Kd(){let t=null,e=!1,n=null,i=null;function s(a,r){i=t.requestAnimationFrame(s),n(a,r)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function Nm(t){let e=new WeakMap;function n(l,c){let{array:f,usage:p}=l,h=f.byteLength,x=t.createBuffer();t.bindBuffer(c,x),t.bufferData(c,f,p),l.onUploadCallback();let m;if(f instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=t.HALF_FLOAT;else if(f instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=t.SHORT;else if(f instanceof Uint32Array)m=t.UNSIGNED_INT;else if(f instanceof Int32Array)m=t.INT;else if(f instanceof Int8Array)m=t.BYTE;else if(f instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let{array:p,updateRanges:h}=c;if(t.bindBuffer(f,l),h.length===0)t.bufferSubData(f,0,p);else{h.sort(s);let x=0;for(let m=1;m<h.length;m++){let y=h[x],d=h[m];if(d.start<=y.start+y.count+1)y.count=Math.max(y.count,d.start+d.count-y.start);else++x,h[x]=d}h.length=x+1;for(let m=0,y=h.length;m<y;m++){let d=h[m];t.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let p=e.get(l);if(!p||p.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,n(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:a,remove:r,update:o}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T0=`#ifdef USE_ANISOTROPY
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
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
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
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
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,tx=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,ax=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ox=`#define TOON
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
}`,cx=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,dx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Fm,alphahash_pars_fragment:Um,alphamap_fragment:Om,alphamap_pars_fragment:km,alphatest_fragment:zm,alphatest_pars_fragment:Bm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:Vm,begin_vertex:qm,beginnormal_vertex:Xm,bsdfs:jm,iridescence_fragment:Km,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Qm,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:a0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:c0,emissivemap_pars_fragment:l0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:d0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:x0,fog_pars_vertex:b0,fog_fragment:v0,fog_pars_fragment:_0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:w0,lights_pars_begin:E0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:L0,lights_fragment_begin:D0,lights_fragment_maps:N0,lights_fragment_end:F0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:B0,map_fragment:H0,map_pars_fragment:G0,map_particle_fragment:W0,map_particle_pars_fragment:V0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:X0,morphinstance_vertex:j0,morphcolor_vertex:K0,morphnormal_vertex:Y0,morphtarget_pars_vertex:J0,morphtarget_vertex:Z0,normal_fragment_begin:$0,normal_fragment_maps:Q0,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:cg,packing:lg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:bg,shadowmask_pars_fragment:vg,skinbase_vertex:_g,skinning_pars_vertex:yg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:wg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Fg,backgroundCube_vert:Ug,backgroundCube_frag:Og,cube_vert:kg,cube_frag:zg,depth_vert:Bg,depth_frag:Hg,distance_vert:Gg,distance_frag:Wg,equirect_vert:Vg,equirect_frag:qg,linedashed_vert:Xg,linedashed_frag:jg,meshbasic_vert:Kg,meshbasic_frag:Yg,meshlambert_vert:Jg,meshlambert_frag:Zg,meshmatcap_vert:$g,meshmatcap_frag:Qg,meshnormal_vert:tx,meshnormal_frag:ex,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:ax,meshtoon_vert:rx,meshtoon_frag:ox,points_vert:cx,points_frag:lx,shadow_vert:hx,shadow_frag:ux,sprite_vert:dx,sprite_frag:fx};class To extends vn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new fo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hi(5,5,5),s=new Sn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ss});s.uniforms.tEquirect.value=e;let a=new pe(i,s),r=e.minFilter;if(e.minFilter===Jn)e.minFilter=xn;return new Ya(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Yl{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new pe(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===as||t.mapping===zi){if(this._cubemapMaterial===null)this._cubemapMaterial=Rd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Ad(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Ad(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Eo(t,e,n){return new To(t,{minFilter:Jn,generateMipmaps:e,type:kn,colorSpace:ml,depthBuffer:n})}function sa(t,e,n){return new Sn({name:t,uniforms:e,vertexShader:me.cube_vert,fragmentShader:n,side:fn,blending:ss,depthTest:!1,depthWrite:!1})}function Ad(t){return sa(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(t){return sa(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var px=256,Cd=256,mx=512;class Yd{constructor(t){this._cubeMapGenerator=new Yl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(lo(6/s),16),px),r=Math.min(2*a,Cd),o=2/r,l=2/a,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==a)n.dispose(),n=null;if(n===null)n=Eo(a,!1,!1),n.texture.minFilter=xn;let f=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=gx();let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-0.5/(c*c),p.level.value=Math.log2(f.width/r),p.sourceSize.value=r,p.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===as||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(lo(i),Cd),mx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Eo(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function gx(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new te(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},di={basic:{uniforms:pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:pn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:pn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:pn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new $t(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:pn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:pn([Wt.points,Wt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:pn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:pn([Wt.common,Wt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:pn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:pn([Wt.sprite,Wt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:pn([Wt.common,Wt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:pn([Wt.lights,Wt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};di.physical={uniforms:pn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var So={r:0,b:0,g:0},xx=new Ee,Jd=new be;Jd.set(-1,0,0,0,1,0,0,0,1);function bx(t,e,n,i,s,a){let r=new $t(0),o=s===!0?0:1,l,c,f=null,p=0,h=null,x=new WeakMap,m=null;function y(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let g=T.mapping;if((g===as||g===zi||g===Ua||g===Oa)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=d(A);else T=e.get(T)}return T}function d(A){let T=A.background,g=x.get(A);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},x.set(A,g);let M=A.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==M){let w=T.image;if(!(w&&(T.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;if(m===null)m=new Yd(t);if(g.renderTarget=m.fromTexture(T,M,g.renderTarget),g.texture!==T){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);T.addEventListener("dispose",g.onTextureDispose),g.texture=T}g.version=T.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function u(A){let T=!1,g=y(A);if(g===null)v(r,o);else if(g&&g.isColor)v(g,1),T=!0;let M=t.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,a);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function b(A,T){let g=y(T);if(g&&g.isCubeTexture){if(c===void 0)c=new pe(new hi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ps(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Jd);if(c.material.toneMapped=Se.getTransfer(g.colorSpace)!==ke,f!==g||p!==g.version||h!==t.toneMapping)c.material.needsUpdate=!0,f=g,p=g.version,h=t.toneMapping;c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new pe(new Ri(2,2),new Sn({name:"BackgroundMaterial",uniforms:ps(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Se.getTransfer(g.colorSpace)!==ke,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),f!==g||p!==g.version||h!==t.toneMapping)l.material.needsUpdate=!0,f=g,p=g.version,h=t.toneMapping;l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)}}function v(A,T){A.getRGB(So,Rl(t)),n.buffers.color.setClear(So.r,So.g,So.b,T,a)}function _(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(x=new WeakMap,m!==null)m.dispose(),m=null}return{getClearColor:function(){return r},setClearColor:function(A,T=1){r.set(A),o=T,v(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,v(r,o)},render:u,addToRenderList:b,dispose:_}}function vx(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(S,L,C,P,B){let I=!1,E=p(S,P,C,L);if(a!==E)a=E,c(a.object);if(I=x(S,P,C,B),I)m(S,P,C,B);if(B!==null)e.update(B,t.ELEMENT_ARRAY_BUFFER);if(I||r){if(r=!1,_(S,L,C,P),B!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer)}}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function f(S){return t.deleteVertexArray(S)}function p(S,L,C,P){let B=P.wireframe===!0,I=i[L.id];if(I===void 0)I={},i[L.id]=I;let E=S.isInstancedMesh===!0?S.id:0,D=I[E];if(D===void 0)D={},I[E]=D;let F=D[C.id];if(F===void 0)F={},D[C.id]=F;let k=F[B];if(k===void 0)k=h(l()),F[B]=k;return k}function h(S){let L=[],C=[],P=[];for(let B=0;B<n;B++)L[B]=0,C[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:P,object:S,attributes:{},index:null}}function x(S,L,C,P){let B=a.attributes,I=L.attributes,E=0,D=C.getAttributes();for(let F in D)if(D[F].location>=0){let H=B[F],V=I[F];if(V===void 0){if(F==="instanceMatrix"&&S.instanceMatrix)V=S.instanceMatrix;if(F==="instanceColor"&&S.instanceColor)V=S.instanceColor}if(H===void 0)return!0;if(H.attribute!==V)return!0;if(V&&H.data!==V.data)return!0;E++}if(a.attributesNum!==E)return!0;if(a.index!==P)return!0;return!1}function m(S,L,C,P){let B={},I=L.attributes,E=0,D=C.getAttributes();for(let F in D)if(D[F].location>=0){let H=I[F];if(H===void 0){if(F==="instanceMatrix"&&S.instanceMatrix)H=S.instanceMatrix;if(F==="instanceColor"&&S.instanceColor)H=S.instanceColor}let V={};if(V.attribute=H,H&&H.data)V.data=H.data;B[F]=V,E++}a.attributes=B,a.attributesNum=E,a.index=P}function y(){let S=a.newAttributes;for(let L=0,C=S.length;L<C;L++)S[L]=0}function d(S){u(S,0)}function u(S,L){let C=a.newAttributes,P=a.enabledAttributes,B=a.attributeDivisors;if(C[S]=1,P[S]===0)t.enableVertexAttribArray(S),P[S]=1;if(B[S]!==L)t.vertexAttribDivisor(S,L),B[S]=L}function b(){let S=a.newAttributes,L=a.enabledAttributes;for(let C=0,P=L.length;C<P;C++)if(L[C]!==S[C])t.disableVertexAttribArray(C),L[C]=0}function v(S,L,C,P,B,I,E){if(E===!0)t.vertexAttribIPointer(S,L,C,B,I);else t.vertexAttribPointer(S,L,C,P,B,I)}function _(S,L,C,P){y();let B=P.attributes,I=C.getAttributes(),E=L.defaultAttributeValues;for(let D in I){let F=I[D];if(F.location>=0){let k=B[D];if(k===void 0){if(D==="instanceMatrix"&&S.instanceMatrix)k=S.instanceMatrix;if(D==="instanceColor"&&S.instanceColor)k=S.instanceColor}if(k!==void 0){let H=k.normalized,V=k.itemSize,z=e.get(k);if(z===void 0)continue;let{buffer:it,type:st,bytesPerElement:et}=z,ot=st===t.INT||st===t.UNSIGNED_INT||k.gpuType===Dc;if(k.isInterleavedBufferAttribute){let xt=k.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Mt=k.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let It=0;It<F.locationSize;It++)u(F.location+It,xt.meshPerAttribute);if(S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0)P._maxInstanceCount=xt.meshPerAttribute*xt.count}else for(let It=0;It<F.locationSize;It++)d(F.location+It);t.bindBuffer(t.ARRAY_BUFFER,it);for(let It=0;It<F.locationSize;It++)v(F.location+It,V/F.locationSize,st,H,Gt*et,(Mt+V/F.locationSize*It)*et,ot)}else{if(k.isInstancedBufferAttribute){for(let xt=0;xt<F.locationSize;xt++)u(F.location+xt,k.meshPerAttribute);if(S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0)P._maxInstanceCount=k.meshPerAttribute*k.count}else for(let xt=0;xt<F.locationSize;xt++)d(F.location+xt);t.bindBuffer(t.ARRAY_BUFFER,it);for(let xt=0;xt<F.locationSize;xt++)v(F.location+xt,V/F.locationSize,st,H,V*et,V/F.locationSize*xt*et,ot)}}else if(E!==void 0){let H=E[D];if(H!==void 0)switch(H.length){case 2:t.vertexAttrib2fv(F.location,H);break;case 3:t.vertexAttrib3fv(F.location,H);break;case 4:t.vertexAttrib4fv(F.location,H);break;default:t.vertexAttrib1fv(F.location,H)}}}}b()}function A(){w();for(let S in i){let L=i[S];for(let C in L){let P=L[C];for(let B in P){let I=P[B];for(let E in I)f(I[E].object),delete I[E];delete P[B]}}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let C in L){let P=L[C];for(let B in P){let I=P[B];for(let E in I)f(I[E].object),delete I[E];delete P[B]}}delete i[S.id]}function g(S){for(let L in i){let C=i[L];for(let P in C){let B=C[P];if(B[S.id]===void 0)continue;let I=B[S.id];for(let E in I)f(I[E].object),delete I[E];delete B[S.id]}}}function M(S){for(let L in i){let C=i[L],P=S.isInstancedMesh===!0?S.id:0,B=C[P];if(B===void 0)continue;for(let I in B){let E=B[I];for(let D in E)f(E[D].object),delete E[D];delete B[I]}if(delete C[P],Object.keys(C).length===0)delete i[L]}}function w(){if(N(),r=!0,a===s)return;a=s,c(a.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:N,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:d,disableUnusedAttributes:b}}function _x(t,e,n){let i;function s(l){i=l}function a(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){if(f===0)return;t.drawArraysInstanced(i,l,c,f),n.update(c,i,f)}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let x=0;x<f;x++)h+=c[x];n.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function yx(t,e,n,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){if(g!==Rn&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let M=g===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(g!==bn&&g!==On&&!M&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);if(f!==c)de("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f;let p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;if(n.reversedDepthBuffer===!0&&p===!1)de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&p===!0)de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),d=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:A,samples:T}}function Mx(t){let e=this,n=null,i=0,s=!1,a=!1,r=new ri,o=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let x=p.length!==0||h||i!==0||s;return s=h,i=p.length,x},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,h){n=f(p,h,0)},this.setState=function(p,h,x){let{clippingPlanes:m,clipIntersection:y,clipShadows:d}=p,u=t.get(p);if(!s||m===null||m.length===0||a&&!d)if(a)f(null);else c();else{let b=a?0:i,v=b*4,_=u.clippingState||null;l.value=_,_=f(m,h,v,x);for(let A=0;A!==v;++A)_[A]=n[A];u.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function f(p,h,x,m){let y=p!==null?p.length:0,d=null;if(y!==0){if(d=l.value,m!==!0||d===null){let u=x+y*4,b=h.matrixWorldInverse;if(o.getNormalMatrix(b),d===null||d.length<u)d=new Float32Array(u);for(let v=0,_=x;v!==y;++v,_+=4)r.copy(p[v]).applyMatrix4(b,o),r.normal.toArray(d,_),d[_+3]=r.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var Pd=256,Sx=3,wx=20,Zd=256,$d=16,Ex=3,Tx=new J,Ax=new $t;class ia{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:a=256,position:r=Tx}=s,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:f,autoClearColor:p,autoClearDepth:h,autoClearStencil:x}=o,m=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,m===null)t.background=o.getClearColor(Ax);let y=new Ya(n,i,c);if(y.position.copy(r),y.update(o,t),o.autoClear=f,o.autoClearColor=p,o.autoClearDepth=h,o.autoClearStencil=x,t.background=m,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pd,lo(t))}_fromTexture(t,e){if(t.mapping===as||t.mapping===zi)this._setSize(t.image.length===0?Pd:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Eo(t,!1,!1),n=Math.log2(t)-Sx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Eo(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Rx(),this._integrationMaterial=Cx();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/$d);for(let a=0;a<=n;a++){let r=ia.lodToRoughness(a,n);if(a>n-Ex)s.roughness.value=r,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=r>0?Math.log2(e)+0.5*Math.log2(6/(Zd*Math.pow(r,4)))+0.5:0;i.roughness.value=r,i.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Px();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Rx(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function Cx(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function Px(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wx}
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
	`)}function Ix(t){let e=new WeakMap,n=new WeakMap,i=null;function s(h,x=!1){if(h===null||h===void 0)return null;if(x)return r(h);return a(h)}function a(h){if(h&&h.isTexture){let x=h.mapping;if(x===Ua||x===Oa)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new To(m.height);return y.fromEquirectangularTexture(t,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,m=x===Ua||x===Oa,y=x===as||x===zi;if(m||y){let d=n.get(h),u=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u){if(i===null)i=new ia(t);return d=m?i.fromEquirectangular(h,d):i.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,n.set(h,d),d.texture}else if(d!==void 0)return d.texture;else{let b=h.image;if(m&&b&&b.height>0||y&&b&&l(b)){if(i===null)i=new ia(t);return d=m?i.fromEquirectangular(h):i.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,n.set(h,d),h.addEventListener("dispose",f),d.texture}else return null}}}return h}function o(h,x){if(x===Ua)h.mapping=as;else if(x===Oa)h.mapping=zi;return h}function l(h){let x=0,m=6;for(let y=0;y<m;y++)if(h[y]!==void 0)x++;return x===m}function c(h){let x=h.target;x.removeEventListener("dispose",c);let m=e.get(x);if(m!==void 0)e.delete(x),m.dispose()}function f(h){let x=h.target;x.removeEventListener("dispose",f);let m=n.get(x);if(m!==void 0)n.delete(x),m.dispose()}function p(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:p}}function Lx(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Nn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Dx(t,e,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry((m)=>delete s[m]);function o(m){l(m.target)}function l(m){if(m.index!==null)e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete s[m.id],r.unregister(m);let y=a.get(m);if(y)e.remove(y),a.delete(m);if(i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;n.memory.geometries--}function c(m,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),r.register(y,y.id,y),n.memory.geometries++,y}function f(m){let y=m.attributes;for(let d in y)e.update(y[d],t.ARRAY_BUFFER)}function p(m){let y=m.index,d=m.attributes.position,u=0;if(d===void 0)return;let b=y!==null?y.count:d.count-1,_=new(d.count>=65535?ta:Qs)(Math.ceil(b/3)*6,1),A=_.array;if(y!==null){let g=y.array;u=y.version;for(let M=0,w=0;M<b;M+=3){let N=g[M+0],S=g[M+1],L=g[M+2];A[w++]=N,A[w++]=S,A[w++]=S,A[w++]=L,A[w++]=L,A[w++]=N}}else{u=d.version;for(let g=0,M=0;g<b;g+=3){let w=g+0,N=g+1,S=g+2;A[M++]=w,A[M++]=N,A[M++]=N,A[M++]=S,A[M++]=S,A[M++]=w}}_.version=u;let T=a.get(m);if(T)e.remove(T);a.set(m,_)}function h(m){let y=a.get(m);if(y){let d=m.index;if(d!==null){if(y.version<d.version)p(m)}}else p(m);return a.get(m)}function x(){for(let m in s){let y=s[m].deref();if(y!==void 0)l(y)}}return{get:c,update:f,getWireframeAttribute:h,dispose:x}}function Nx(t,e,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,h){t.drawElements(i,h,a,p*r),n.update(h,i,1)}function c(p,h,x){if(x===0)return;t.drawElementsInstanced(i,h,a,p*r,x),n.update(h,i,x)}function f(p,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,p,0,x);let y=0;for(let d=0;d<x;d++)y+=h[d];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Fx(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:ue("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Ux(t,e,n){let i=new WeakMap,s=new Ae;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==p){let w=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",w)};if(h!==void 0)h.texture.dispose();let x=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;if(x===!0)v=1;if(m===!0)v=2;if(y===!0)v=3;let _=o.attributes.position.count*v,A=1;if(_>e.maxTextureSize)A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize;let T=new Float32Array(_*A*4*p),g=new $s(T,_,A,p);g.type=On,g.needsUpdate=!0;let M=v*4;for(let N=0;N<p;N++){let S=d[N],L=u[N],C=b[N],P=_*A*4*N;for(let B=0;B<S.count;B++){let I=B*M;if(x===!0)s.fromBufferAttribute(S,B),T[P+I+0]=s.x,T[P+I+1]=s.y,T[P+I+2]=s.z,T[P+I+3]=0;if(m===!0)s.fromBufferAttribute(L,B),T[P+I+4]=s.x,T[P+I+5]=s.y,T[P+I+6]=s.z,T[P+I+7]=0;if(y===!0)s.fromBufferAttribute(C,B),T[P+I+8]=s.x,T[P+I+9]=s.y,T[P+I+10]=s.z,T[P+I+11]=C.itemSize===4?s.w:1}}h={count:p,texture:g,size:new te(_,A)},i.set(o,h),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let x=0;for(let y=0;y<c.length;y++)x+=c[y];let m=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:a}}function Ox(t,e,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,h=e.get(c,p);if(a.get(h)!==f)e.update(h),a.set(h,f);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(a.get(c)!==f){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);a.set(c,f)}}if(c.isSkinnedMesh){let x=c.skeleton;if(a.get(x)!==f)x.update(),a.set(x,f)}return h}function o(){a=new WeakMap}function l(c){let f=c.target;if(f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null)n.remove(f.instanceColor)}return{update:r,dispose:o}}var kx={[Ec]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function zx(t,e,n,i,s,a){let r=new vn(e,n,{type:t,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Re;f.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new re([0,2,0,0,2,0],2));let p=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new pe(f,p),x=new na(-1,1,1,-1,0,1),m=null,y=null,d=!1,u,b=null,v=[],_=!1,A=performance.now();this.setSize=function(T,g){if(r.setSize(T,g),o!==null)o.setSize(T,g);if(l!==null)l.setSize(T,g);for(let M=0;M<v.length;M++){let w=v[M];if(w.setSize)w.setSize(T,g)}},this.setEffects=function(T){v=T,_=v.length>0&&v[0].isRenderPass===!0;let{width:g,height:M}=r;if(v.length>0&&o===null)o=new vn(g,M,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(g,M,{type:kn,depthBuffer:!1,stencilBuffer:!1});let w=s===!0&&v.some((N)=>N.needsDepthTexture===!0);if(w!==(r.depthTexture!==null)){if(w===!0&&c===null){if(c=new li(g,M),a===!0)c.format=Si,c.type=os}r.dispose(),r.depthTexture=w?c:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w}for(let N=0;N<v.length;N++){let S=v[N];if(S.setSize)S.setSize(g,M);if(w&&S.needsDepthTexture===!0&&S.setDepthTexture)S.setDepthTexture(c)}},this.begin=function(T,g){if(d)return!1;if(T.toneMapping===Un&&v.length===0)return!1;if(b=g,g!==null){let{width:M,height:w}=g;if(r.width!==M||r.height!==w)this.setSize(M,w)}if(_===!1)T.setRenderTarget(r);return u=T.toneMapping,T.toneMapping=Un,!0},this.hasRenderPass=function(){return _},this.end=function(T){T.toneMapping=u,d=!0;let g=performance.now(),M=(g-A)/1000;A=g;let w=r,N=o;for(let S=0;S<v.length;S++){let L=v[S];if(L.enabled===!1)continue;if(L.render(T,N,w,M),L.needsSwap!==!1)w=N,N=N===o?l:o}if(m!==T.outputColorSpace||y!==T.toneMapping){if(m=T.outputColorSpace,y=T.toneMapping,p.defines={},Se.getTransfer(m)===ke)p.defines.SRGB_TRANSFER="";let S=kx[y];if(S)p.defines[S]="";p.needsUpdate=!0}p.uniforms.tDiffuse.value=w.texture,T.setRenderTarget(b),T.render(h,x),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){if(r.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();f.dispose(),p.dispose()}}var Qd=new $e,tf=new li(1,1),ef=new po(1),nf=new $s,sf=new Tl,af=new fo,Id=[],Ld=[],Dd=new Float32Array(16),Nd=new Float32Array(9),Fd=new Float32Array(4);function aa(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,a=Id[s];if(a===void 0)a=new Float32Array(s),Id[s]=a;if(e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(a,o)}return a}function Qe(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function tn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ao(t,e){let n=Ld[e];if(n===void 0)n=new Int32Array(e),Ld[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Bx(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Hx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Qe(n,e))return;t.uniform2fv(this.addr,e),tn(n,e)}}function Gx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Qe(n,e))return;t.uniform3fv(this.addr,e),tn(n,e)}}function Wx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Qe(n,e))return;t.uniform4fv(this.addr,e),tn(n,e)}}function Vx(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qe(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(Qe(n,i))return;Fd.set(i),t.uniformMatrix2fv(this.addr,!1,Fd),tn(n,i)}}function qx(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qe(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(Qe(n,i))return;Nd.set(i),t.uniformMatrix3fv(this.addr,!1,Nd),tn(n,i)}}function Xx(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qe(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(Qe(n,i))return;Dd.set(i),t.uniformMatrix4fv(this.addr,!1,Dd),tn(n,i)}}function jx(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Kx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Qe(n,e))return;t.uniform2iv(this.addr,e),tn(n,e)}}function Yx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Qe(n,e))return;t.uniform3iv(this.addr,e),tn(n,e)}}function Jx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Qe(n,e))return;t.uniform4iv(this.addr,e),tn(n,e)}}function Zx(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function $x(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Qe(n,e))return;t.uniform2uiv(this.addr,e),tn(n,e)}}function Qx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Qe(n,e))return;t.uniform3uiv(this.addr,e),tn(n,e)}}function tb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Qe(n,e))return;t.uniform4uiv(this.addr,e),tn(n,e)}}function Ro(t){if(t.version===0)t.compareFunction=vl,t.needsUpdate=!0;return t}function eb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_2D_SHADOW)a=Ro(tf);else a=Qd;n.setTexture2D(e||a,s)}function nb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||sf,s)}function ib(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=Ro(ef);else a=af;n.setTextureCube(e||a,s)}function sb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||nf,s)}function ab(t){switch(t){case 5126:return Bx;case 35664:return Hx;case 35665:return Gx;case 35666:return Wx;case 35674:return Vx;case 35675:return qx;case 35676:return Xx;case 5124:case 35670:return jx;case 35667:case 35671:return Kx;case 35668:case 35672:return Yx;case 35669:case 35673:return Jx;case 5125:return Zx;case 36294:return $x;case 36295:return Qx;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}function rb(t,e){t.uniform1fv(this.addr,e)}function ob(t,e){let n=aa(e,this.size,2);t.uniform2fv(this.addr,n)}function cb(t,e){let n=aa(e,this.size,3);t.uniform3fv(this.addr,n)}function lb(t,e){let n=aa(e,this.size,4);t.uniform4fv(this.addr,n)}function hb(t,e){let n=aa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ub(t,e){let n=aa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function db(t,e){let n=aa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function fb(t,e){t.uniform1iv(this.addr,e)}function pb(t,e){t.uniform2iv(this.addr,e)}function mb(t,e){t.uniform3iv(this.addr,e)}function gb(t,e){t.uniform4iv(this.addr,e)}function xb(t,e){t.uniform1uiv(this.addr,e)}function bb(t,e){t.uniform2uiv(this.addr,e)}function vb(t,e){t.uniform3uiv(this.addr,e)}function _b(t,e){t.uniform4uiv(this.addr,e)}function yb(t,e,n){let i=this.cache,s=e.length,a=Ao(n,s);if(!Qe(i,a))t.uniform1iv(this.addr,a),tn(i,a);let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Ro(tf);else r=Qd;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||r,a[o])}function Mb(t,e,n){let i=this.cache,s=e.length,a=Ao(n,s);if(!Qe(i,a))t.uniform1iv(this.addr,a),tn(i,a);for(let r=0;r!==s;++r)n.setTexture3D(e[r]||sf,a[r])}function Sb(t,e,n){let i=this.cache,s=e.length,a=Ao(n,s);if(!Qe(i,a))t.uniform1iv(this.addr,a),tn(i,a);let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Ro(ef);else r=af;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||r,a[o])}function wb(t,e,n){let i=this.cache,s=e.length,a=Ao(n,s);if(!Qe(i,a))t.uniform1iv(this.addr,a),tn(i,a);for(let r=0;r!==s;++r)n.setTexture2DArray(e[r]||nf,a[r])}function Eb(t){switch(t){case 5126:return rb;case 35664:return ob;case 35665:return cb;case 35666:return lb;case 35674:return hb;case 35675:return ub;case 35676:return db;case 5124:case 35670:return fb;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return xb;case 36294:return bb;case 36295:return vb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}class rf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ab(e.type)}}class of{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eb(e.type)}}class cf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let r=i[s];r.setValue(t,e[r.id],n)}}}var Xl=/(\w+)(\])?(\[|\.)?/g;function Ud(t,e){t.seq.push(e),t.map[e.id]=e}function Tb(t,e,n){let i=t.name,s=i.length;Xl.lastIndex=0;while(!0){let a=Xl.exec(i),r=Xl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l)o=o|0;if(c===void 0||c==="["&&r+2===s){Ud(n,c===void 0?new rf(o,t,e):new of(o,t,e));break}else{let p=n.map[o];if(p===void 0)p=new cf(o),Ud(n,p);n=p}}}class $a{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),o=t.getUniformLocation(e,r.name);Tb(r,o,this)}let i=[],s=[];for(let a of this.seq)if(a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(a);else s.push(a);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let r=e[s],o=n[r.id];if(o.needsUpdate!==!1)r.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];if(a.id in e)n.push(a)}return n}}function Od(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Ab=37297,Rb=0;function Cb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var kd=new be;function Pb(t){Se._getMatrix(kd,Se.workingColorSpace,t);let e=`mat3( ${kd.elements.map((n)=>n.toFixed(4))} )`;switch(Se.getTransfer(t)){case gl:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function zd(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+Cb(t.getShaderSource(e),o)}else return a}function Ib(t,e){let n=Pb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lb={[Ec]:"Linear",[Tc]:"Reinhard",[Ac]:"Cineon",[Rc]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Cc]:"Custom"};function Db(t,e){let n=Lb[e];if(n===void 0)return de("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var wo=new J;function Nb(){Se.getLuminanceCoefficients(wo);let t=wo.x.toFixed(4),e=wo.y.toFixed(4),n=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Fb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function Ub(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Ob(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=t.getActiveAttrib(e,s),r=a.name,o=1;if(a.type===t.FLOAT_MAT2)o=2;if(a.type===t.FLOAT_MAT3)o=3;if(a.type===t.FLOAT_MAT4)o=4;n[r]={type:a.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function Za(t){return t!==""}function Bd(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(t){return t.replace(kb,zb)}function zb(t,e){let n=me[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kl(n)}var Bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(t){return t.replace(Bb,Hb)}function Hb(t,e,n,i){let s="";for(let a=parseInt(e);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Wd(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Gb={[is]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Wb(t){return Gb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vb={[zi]:"ENVMAP_MODE_REFRACTION"};function qb(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Vb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xb={[ju]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function jb(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Xb[t.combine]||"ENVMAP_BLENDING_NONE"}function Kb(t,e,n,i){let s=t.getContext(),{defines:a,vertexShader:r,fragmentShader:o}=n,l=Wb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=qb(n),p=jb(n),h=Fb(n),x=Ub(a),m=s.createProgram(),y,d,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Za).join(`
`),y.length>0)y+=`
`;if(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Za).join(`
`),d.length>0)d+=`
`}else y=[Wd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),d=[Wd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Un?"#define TONE_MAPPING":"",n.toneMapping!==Un?me.tonemapping_pars_fragment:"",n.toneMapping!==Un?Db("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Ib("linearToOutputTexel",n.outputColorSpace),Nb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Za).join(`
`);if(r=Kl(r),r=Bd(r,n),r=Hd(r,n),o=Kl(o),o=Bd(o,n),o=Hd(o,n),r=Gd(r),o=Gd(o),n.isRawShaderMaterial!==!0)u=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",n.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d;let b=u+y+r,v=u+d+o,_=Od(s,s.VERTEX_SHADER,b),A=Od(s,s.FRAGMENT_SHADER,v);if(s.attachShader(m,_),s.attachShader(m,A),n.index0AttributeName!==void 0)s.bindAttribLocation(m,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(m,0,"position");s.linkProgram(m);function T(N){if(t.debug.checkShaderErrors){let S=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(_)||"",C=s.getShaderInfoLog(A)||"",P=S.trim(),B=L.trim(),I=C.trim(),E=!0,D=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(E=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,m,_,A);else{let F=zd(s,_,"vertex"),k=zd(s,A,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+P+`
`+F+`
`+k)}else if(P!=="")de("WebGLProgram: Program Info Log:",P);else if(B===""||I==="")D=!1;if(D)N.diagnostics={runnable:E,programLog:P,vertexShader:{log:B,prefix:y},fragmentShader:{log:I,prefix:d}}}s.deleteShader(_),s.deleteShader(A),g=new $a(s,m),M=Ob(s,m)}let g;this.getUniforms=function(){if(g===void 0)T(this);return g};let M;this.getAttributes=function(){if(M===void 0)T(this);return M};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=s.getProgramParameter(m,Ab);return w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=A,this}var Yb=0;class lf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new hf(t),e.set(t,n);return n}}class hf{constructor(t){this.id=Yb++,this.code=t,this.usedTimes=0}}function Jb(t){return t===ls||t===oo||t===co}function Zb(t,e,n,i,s,a){let r=new Ga,o=new lf,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function m(g,M,w,N,S,L){let C=N.fog,P=S.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?N.environment:null,I=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,E=e.get(g.envMap||B,I),D=h[g.type],F=i.precision;if(g.precision!==null){if(F=i.getMaxPrecision(g.precision),F!==g.precision)de("WebGLProgram.getParameters:",g.precision,"not supported, using",F,"instead.")}let k=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=k!==void 0?k.length:0,V=0;if(P.morphAttributes.position!==void 0)V=1;if(P.morphAttributes.normal!==void 0)V=2;if(P.morphAttributes.color!==void 0)V=3;let z,it,st,et;if(D){let kt=di[D];z=kt.vertexShader,it=kt.fragmentShader}else{z=g.vertexShader,it=g.fragmentShader;let kt=o.getVertexShaderStage(g),he=o.getFragmentShaderStage(g);o.update(g,kt,he),st=kt.id,et=he.id}let ot=t.getRenderTarget(),xt=t.state.buffers.depth.getReversed(),Gt=S.isInstancedMesh===!0,Mt=S.isBatchedMesh===!0,It=!!g.map,Y=!!g.matcap,mt=!!E,vt=mt&&E.isPMREMTexture===!0,dt=!!g.aoMap,St=!!g.lightMap,Pt=!!g.bumpMap&&g.wireframe===!1,Ft=!!g.normalMap,Ut=!!g.displacementMap,Nt=!!g.emissiveMap,Jt=!!g.metalnessMap,Xt=!!g.roughnessMap,W=g.anisotropy>0,ce=g.clearcoat>0,X=g.diffuseRoughness>0,K=g.dispersion>0,Q=g.retroreflectivity>0,ut=g.iridescence>0,nt=g.sheen>0,yt=g.transmission>0,wt=W&&!!g.anisotropyMap,O=ce&&!!g.clearcoatMap,R=ce&&!!g.clearcoatNormalMap,q=ce&&!!g.clearcoatRoughnessMap,at=X&&!!g.diffuseRoughnessMap,ht=ut&&!!g.iridescenceMap,bt=ut&&!!g.iridescenceThicknessMap,gt=nt&&!!g.sheenColorMap,tt=nt&&!!g.sheenRoughnessMap,ct=!!g.specularMap,Tt=!!g.specularColorMap,qt=!!g.specularIntensityMap,G=yt&&!!g.transmissionMap,ft=yt&&!!g.thicknessMap,_t=!!g.gradientMap,Dt=!!g.alphaMap,Et=g.alphaTest>0,At=!!g.alphaHash,Ot=!!g.extensions,Ct=Un;if(g.toneMapped){if(ot===null||ot.isXRRenderTarget===!0)Ct=t.toneMapping}let le=vt?E.isCompressedCubeTexture?E.image[0].mipmaps:E.mipmaps:null,jt={shaderID:D,shaderType:g.type,shaderName:g.name,vertexShader:z,fragmentShader:it,defines:g.defines,customVertexShaderID:st,customFragmentShaderID:et,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:F,batching:Mt,batchingColor:Mt&&S._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&S.instanceColor!==null,instancingMorph:Gt&&S.morphTexture!==null,outputColorSpace:ot===null?t.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:It,matcap:Y,envMap:mt,envMapMode:mt&&E.mapping,envMapPMREM:vt,envMapMaxLod:vt?le.length-1:null,envMapSize:vt?le[0].width:null,aoMap:dt,lightMap:St,bumpMap:Pt,normalMap:Ft,displacementMap:Ut,emissiveMap:Nt,normalMapObjectSpace:Ft&&g.normalMapType===sd,normalMapTangentSpace:Ft&&g.normalMapType===pl,packedNormalMap:Ft&&g.normalMapType===pl&&Jb(g.normalMap.format),metalnessMap:Jt,roughnessMap:Xt,anisotropy:W,anisotropyMap:wt,clearcoat:ce,clearcoatMap:O,clearcoatNormalMap:R,clearcoatRoughnessMap:q,diffuseRoughness:X,diffuseRoughnessMap:at,dispersion:K,retroreflection:Q,iridescence:ut,iridescenceMap:ht,iridescenceThicknessMap:bt,sheen:nt,sheenColorMap:gt,sheenRoughnessMap:tt,specularMap:ct,specularColorMap:Tt,specularIntensityMap:qt,transmission:yt,transmissionMap:G,thicknessMap:ft,gradientMap:_t,opaque:g.transparent===!1&&g.blending===Na&&g.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Et,alphaHash:At,combine:g.combine,mapUv:It&&x(g.map.channel),aoMapUv:dt&&x(g.aoMap.channel),lightMapUv:St&&x(g.lightMap.channel),bumpMapUv:Pt&&x(g.bumpMap.channel),normalMapUv:Ft&&x(g.normalMap.channel),displacementMapUv:Ut&&x(g.displacementMap.channel),emissiveMapUv:Nt&&x(g.emissiveMap.channel),metalnessMapUv:Jt&&x(g.metalnessMap.channel),roughnessMapUv:Xt&&x(g.roughnessMap.channel),anisotropyMapUv:wt&&x(g.anisotropyMap.channel),clearcoatMapUv:O&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&x(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&x(g.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&x(g.sheenRoughnessMap.channel),specularMapUv:ct&&x(g.specularMap.channel),specularColorMapUv:Tt&&x(g.specularColorMap.channel),specularIntensityMapUv:qt&&x(g.specularIntensityMap.channel),transmissionMapUv:G&&x(g.transmissionMap.channel),thicknessMapUv:ft&&x(g.thicknessMap.channel),alphaMapUv:Dt&&x(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ft||W),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!P.attributes.uv&&(It||Dt),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&Ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xt,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:V,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter((kt)=>kt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ct,decodeVideoTexture:It&&g.map.isVideoTexture===!0&&Se.getTransfer(g.map.colorSpace)===ke,decodeVideoTextureEmissive:Nt&&g.emissiveMap.isVideoTexture===!0&&Se.getTransfer(g.emissiveMap.colorSpace)===ke,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Fe,flipSided:g.side===fn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function y(g){let M=[];if(g.shaderID)M.push(g.shaderID);else M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let w in g.defines)M.push(w),M.push(g.defines[w]);if(g.isRawShaderMaterial===!1)d(M,g),u(M,g);return M.push(g.customProgramCacheKey),M.join()}function d(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function u(g,M){if(r.disableAll(),M.instancing)r.enable(0);if(M.instancingColor)r.enable(1);if(M.instancingMorph)r.enable(2);if(M.matcap)r.enable(3);if(M.envMap)r.enable(4);if(M.normalMapObjectSpace)r.enable(5);if(M.normalMapTangentSpace)r.enable(6);if(M.clearcoat)r.enable(7);if(M.iridescence)r.enable(8);if(M.alphaTest)r.enable(9);if(M.vertexColors)r.enable(10);if(M.vertexAlphas)r.enable(11);if(M.vertexUv1s)r.enable(12);if(M.vertexUv2s)r.enable(13);if(M.vertexUv3s)r.enable(14);if(M.vertexTangents)r.enable(15);if(M.anisotropy)r.enable(16);if(M.alphaHash)r.enable(17);if(M.batching)r.enable(18);if(M.dispersion)r.enable(19);if(M.retroreflection)r.enable(24);if(M.diffuseRoughness)r.enable(25);if(M.batchingColor)r.enable(20);if(M.gradientMap)r.enable(21);if(M.packedNormalMap)r.enable(22);if(M.vertexNormals)r.enable(23);if(g.push(r.mask),r.disableAll(),M.fog)r.enable(0);if(M.useFog)r.enable(1);if(M.flatShading)r.enable(2);if(M.logarithmicDepthBuffer)r.enable(3);if(M.reversedDepthBuffer)r.enable(4);if(M.skinning)r.enable(5);if(M.morphTargets)r.enable(6);if(M.morphNormals)r.enable(7);if(M.morphColors)r.enable(8);if(M.premultipliedAlpha)r.enable(9);if(M.shadowMapEnabled)r.enable(10);if(M.doubleSided)r.enable(11);if(M.flipSided)r.enable(12);if(M.useDepthPacking)r.enable(13);if(M.dithering)r.enable(14);if(M.transmission)r.enable(15);if(M.sheen)r.enable(16);if(M.opaque)r.enable(17);if(M.pointsUvs)r.enable(18);if(M.decodeVideoTexture)r.enable(19);if(M.decodeVideoTextureEmissive)r.enable(20);if(M.alphaToCoverage)r.enable(21);if(M.numLightProbeGrids>0)r.enable(22);if(M.hasPositionAttribute)r.enable(23);g.push(r.mask)}function b(g){let M=h[g.type],w;if(M){let N=di[M];w=_d.clone(N.uniforms)}else w=g.uniforms;return w}function v(g,M){let w=f.get(M);if(w!==void 0)++w.usedTimes;else w=new Kb(t,M,g,s),c.push(w),f.set(M,w);return w}function _(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:b,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:T}}function $b(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);if(o===void 0)o={},t.set(r,o);return o}function i(r){t.delete(r)}function s(r,o,l){t.get(r)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:a}}function Qb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Vd(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function qd(){let t=[],e=0,n=[],i=[],s=[];function a(){e=0,n.length=0,i.length=0,s.length=0}function r(h){let x=0;if(h.isInstancedMesh)x+=2;if(h.isSkinnedMesh)x+=1;return x}function o(h,x,m,y,d,u){let b=t[e];if(b===void 0)b={id:h.id,object:h,geometry:x,material:m,materialVariant:r(h),groupOrder:y,renderOrder:h.renderOrder,z:d,group:u},t[e]=b;else b.id=h.id,b.object=h,b.geometry=x,b.material=m,b.materialVariant=r(h),b.groupOrder=y,b.renderOrder=h.renderOrder,b.z=d,b.group=u;return e++,b}function l(h,x,m,y,d,u,b){if(b.reversedDepth===!0)d=-d;let v=o(h,x,m,y,d,u);if(m.transmission>0)i.push(v);else if(m.transparent===!0)s.push(v);else n.push(v)}function c(h,x,m,y,d,u){let b=o(h,x,m,y,d,u);if(m.transmission>0)i.unshift(b);else if(m.transparent===!0)s.unshift(b);else n.unshift(b)}function f(h,x){if(n.length>1)n.sort(h||Qb);if(i.length>1)i.sort(x||Vd);if(s.length>1)s.sort(x||Vd)}function p(){for(let h=e,x=t.length;h<x;h++){let m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function tv(){let t=new WeakMap;function e(i,s){let a=t.get(i),r;if(a===void 0)r=new qd,t.set(i,[r]);else if(s>=a.length)r=new qd,a.push(r);else r=a[s];return r}function n(){t=new WeakMap}return{get:e,dispose:n}}function ev(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new J,color:new $t};break;case"SpotLight":n={position:new J,direction:new J,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new $t,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":n={color:new $t,position:new J,halfWidth:new J,halfHeight:new J};break}return t[e.id]=n,n}}}function nv(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var iv=0;function sv(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function av(t){let e=new ev,n=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,a=new Ee,r=new Ee;function o(c){let f=0,p=0,h=0,x=0,m=0,y=0,d=0,u=0,b=0,v=0,_=0,A=0,T=0,g=0,M=0,w=0;c.sort(sv);for(let S=0,L=c.length;S<L;S++){let C=c[S],{color:P,intensity:B,distance:I}=C,E=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===ls)E=C.shadow.map.texture;else E=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)f+=P.r*B,p+=P.g*B,h+=P.b*B;else if(C.isSunLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,k=n.get(C);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[m]=k,i.sunShadowMap[m]=E;let H=F.getViewportCount();for(let V=0;V<H;V++)i.sunShadowMatrix[y+V]=F.getMatrix(V),i.sunShadowCascade[y+V]=F._cascadeData[V];y+=H,m++}i.sun[x]=D,x++}else if(C.isDirectionalLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,k=n.get(C);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=E,i.directionalShadowMatrix[d]=C.shadow.matrix,A++}i.directional[d]=D,d++}else if(C.isSpotLight){let D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(P).multiplyScalar(B),D.distance=I,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,i.spot[b]=D;let F=C.shadow;if(C.map){if(i.spotLightMap[M]=C.map,M++,F.updateMatrices(C),C.castShadow)w++}if(i.spotLightMatrix[b]=F.matrix,C.castShadow){let k=n.get(C);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,i.spotShadow[b]=k,i.spotShadowMap[b]=E,g++}b++}else if(C.isRectAreaLight){let D=e.get(C);D.color.copy(P).multiplyScalar(B),D.halfWidth.set(C.width*0.5,0,0),D.halfHeight.set(0,C.height*0.5,0),i.rectArea[v]=D,v++}else if(C.isPointLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let F=C.shadow,k=n.get(C);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,i.pointShadow[u]=k,i.pointShadowMap[u]=E,i.pointShadowMatrix[u]=C.shadow.matrix,T++}i.point[u]=D,u++}else if(C.isHemisphereLight){let D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(B),D.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[_]=D,_++}}if(v>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Wt.LTC_FLOAT_1,i.rectAreaLTC2=Wt.LTC_FLOAT_2;else i.rectAreaLTC1=Wt.LTC_HALF_1,i.rectAreaLTC2=Wt.LTC_HALF_2;i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=h;let N=i.hash;if(N.sunLength!==x||N.directionalLength!==d||N.pointLength!==u||N.spotLength!==b||N.rectAreaLength!==v||N.hemiLength!==_||N.numSunShadows!==m||N.numDirectionalShadows!==A||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==M)i.sun.length=x,i.directional.length=d,i.spot.length=b,i.rectArea.length=v,i.point.length=u,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,N.sunLength=x,N.directionalLength=d,N.pointLength=u,N.spotLength=b,N.rectAreaLength=v,N.hemiLength=_,N.numSunShadows=m,N.numDirectionalShadows=A,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=M,i.version=iv++}function l(c,f){let p=0,h=0,x=0,m=0,y=0,d=0,u=f.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let _=c[b];if(_.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(u),p++}else if(_.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),h++}else if(_.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),m++}else if(_.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(u),r.identity(),a.copy(_.matrixWorld),a.premultiply(u),r.extractRotation(a),A.halfWidth.set(_.width*0.5,0,0),A.halfHeight.set(0,_.height*0.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),y++}else if(_.isPointLight){let A=i.point[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(u),x++}else if(_.isHemisphereLight){let A=i.hemi[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(u),d++}}}return{setup:o,setupView:l,state:i}}function Xd(t){let e=new av(t),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){if(p.isLightProbeGrid)s.push(p);else n.push(p)}function o(p){i.push(p)}function l(){e.setup(n),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function rv(t){let e=new WeakMap;function n(s,a=0){let r=e.get(s),o;if(r===void 0)o=new Xd(t),e.set(s,[o]);else if(a>=r.length)o=new Xd(t),r.push(o);else o=r[a];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,lv=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],hv=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],jd=new Ee,Ja=new J,jl=new J;function uv(t,e,n){let i=new es,s=new te,a=new te,r=new Ae,o=new Pl,l=new Il,c={},f=n.maxTextureSize,p={[Js]:fn,[fn]:Js,[Fe]:Fe},h=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:ov,fragmentShader:cv}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new on(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new pe(m,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let u=this.type;this.render=function(T,g,M){if(d.enabled===!1)return;if(d.autoUpdate===!1&&d.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Mu)de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is;let w=t.getRenderTarget(),N=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),L=t.state;if(L.setBlending(ss),L.buffers.depth.getReversed()===!0)L.buffers.color.setClear(0,0,0,0);else L.buffers.color.setClear(1,1,1,1);L.buffers.depth.setTest(!0),L.setScissorTest(!1);let C=u!==this.type;if(C)g.traverse(function(P){if(P.material)if(Array.isArray(P.material))P.material.forEach((B)=>B.needsUpdate=!0);else P.material.needsUpdate=!0});for(let P=0,B=T.length;P<B;P++){let I=T[P],E=I.shadow;if(E===void 0){de("WebGLShadowMap:",I,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let D=E.getFrameExtents();if(s.multiply(D),a.copy(E.mapSize),s.x>f||s.y>f){if(s.x>f)a.x=Math.floor(f/D.x),s.x=a.x*D.x,E.mapSize.x=a.x;if(s.y>f)a.y=Math.floor(f/D.y),s.y=a.y*D.y,E.mapSize.y=a.y}let F=t.state.buffers.depth.getReversed();if(E.camera._reversedDepth=F,E.map===null||C===!0){if(E.map!==null){if(E.map.depthTexture!==null)E.map.depthTexture.dispose(),E.map.depthTexture=null;E.map.dispose()}if(this.type===Ys){if(I.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new vn(s.x,s.y,{format:ls,type:kn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),E.map.texture.name=I.name+".shadowMap",E.map.depthTexture=new li(s.x,s.y,On),E.map.depthTexture.name=I.name+".shadowMapDepth",E.map.depthTexture.format=cs,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=An,E.map.depthTexture.magFilter=An}else{if(I.isPointLight)E.map=new To(s.x),E.map.depthTexture=new po(s.x,oi);else E.map=new vn(s.x,s.y),E.map.depthTexture=new li(s.x,s.y,oi);if(E.map.depthTexture.name=I.name+".shadowMap",E.map.depthTexture.format=cs,this.type===is)E.map.depthTexture.compareFunction=F?bl:xl,E.map.depthTexture.minFilter=xn,E.map.depthTexture.magFilter=xn;else E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=An,E.map.depthTexture.magFilter=An}E.camera.updateProjectionMatrix()}if(E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y))E.map.setSize(s.x,s.y);let k=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();if(I.isPointLight!==!0)E.updateMatrices(I,M);let H=(E.camera.layers.mask&4294967294)!==0?E.camera.layers:M.layers;for(let V=0;V<k;V++){let z=E.getCamera(V);if(I.isPointLight){let{camera:it,matrix:st}=E,et=I.distance||it.far;if(et!==it.far)it.far=et,it.updateProjectionMatrix();Ja.setFromMatrixPosition(I.matrixWorld),it.position.copy(Ja),jl.copy(it.position),jl.add(lv[V]),it.up.copy(hv[V]),it.lookAt(jl),it.updateMatrixWorld(),st.makeTranslation(-Ja.x,-Ja.y,-Ja.z),jd.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),E._frustum.setFromProjectionMatrix(jd,it.coordinateSystem,it.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)t.setRenderTarget(E.map,V),t.clear();else{if(V===0)t.setRenderTarget(E.map),t.clear();let it=E.getViewport(V);r.set(a.x*it.x,a.y*it.y,a.x*it.z,a.y*it.w),L.viewport(r)}i=E.getFrustum(V),_(g,M,z,I,H,this.type)}if(E.isPointLightShadow!==!0&&this.type===Ys)b(E,M);E.needsUpdate=!1}u=this.type,d.needsUpdate=!1,t.setRenderTarget(w,N,S)};function b(T,g){let M=e.update(y);if(h.defines.VSM_SAMPLES!==T.blurSamples)h.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new vn(s.x,s.y,{format:ls,type:kn});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(g,null,M,h,y,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(g,null,M,x,y,null)}function v(T,g,M,w){let N=null,S=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)N=S;else if(N=M.isPointLight===!0?l:o,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=N.uuid,C=g.uuid,P=c[L];if(P===void 0)P={},c[L]=P;let B=P[C];if(B===void 0)B=N.clone(),P[C]=B,g.addEventListener("dispose",A);N=B}if(N.visible=g.visible,N.wireframe=g.wireframe,w===Ys)N.side=g.shadowSide!==null?g.shadowSide:g.side;else N.side=g.shadowSide!==null?g.shadowSide:p[g.side];if(N.alphaMap=g.alphaMap,N.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,N.map=g.map,N.clipShadows=g.clipShadows,N.clippingPlanes=g.clippingPlanes,N.clipIntersection=g.clipIntersection,N.displacementMap=g.displacementMap,N.displacementScale=g.displacementScale,N.displacementBias=g.displacementBias,N.wireframeLinewidth=g.wireframeLinewidth,N.linewidth=g.linewidth,M.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let L=t.properties.get(N);L.light=M}return N}function _(T,g,M,w,N,S){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&S===Ys)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let P=e.update(T),B=T.material;if(Array.isArray(B)){let I=P.groups;for(let E=0,D=I.length;E<D;E++){let F=I[E],k=B[F.materialIndex];if(k&&k.visible){let H=v(T,k,w,S);T.onBeforeShadow(t,T,g,M,P,H,F),t.renderBufferDirect(M,null,P,H,T,F),T.onAfterShadow(t,T,g,M,P,H,F)}}}else if(B.visible){let I=v(T,B,w,S);T.onBeforeShadow(t,T,g,M,P,I,null),t.renderBufferDirect(M,null,P,I,T,null),T.onAfterShadow(t,T,g,M,P,I,null)}}}let C=T.children;for(let P=0,B=C.length;P<B;P++)_(C[P],g,M,w,N,S)}function A(T){T.target.removeEventListener("dispose",A);for(let M in c){let w=c[M],N=T.target.uuid;if(N in w)w[N].dispose(),delete w[N]}}}function dv(t,e){function n(){let G=!1,ft=new Ae,_t=null,Dt=new Ae(0,0,0,0);return{setMask:function(Et){if(_t!==Et&&!G)t.colorMask(Et,Et,Et,Et),_t=Et},setLocked:function(Et){G=Et},setClear:function(Et,At,Ot,Ct,le){if(le===!0)Et*=Ct,At*=Ct,Ot*=Ct;if(ft.set(Et,At,Ot,Ct),Dt.equals(ft)===!1)t.clearColor(Et,At,Ot,Ct),Dt.copy(ft)},reset:function(){G=!1,_t=null,Dt.set(-1,0,0,0)}}}function i(){let G=!1,ft=!1,_t=null,Dt=null,Et=null;return{setReversed:function(At){if(ft!==At){let Ot=e.get("EXT_clip_control");if(At)Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT);else Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);ft=At;let Ct=Et;Et=null,this.setClear(Ct)}},getReversed:function(){return ft},setTest:function(At){if(At)xt(t.DEPTH_TEST);else Gt(t.DEPTH_TEST)},setMask:function(At){if(_t!==At&&!G)t.depthMask(At),_t=At},setFunc:function(At){if(ft)At=fd[At];if(Dt!==At){switch(At){case Bu:t.depthFunc(t.NEVER);break;case Hu:t.depthFunc(t.ALWAYS);break;case Gu:t.depthFunc(t.LESS);break;case wc:t.depthFunc(t.LEQUAL);break;case Wu:t.depthFunc(t.EQUAL);break;case Vu:t.depthFunc(t.GEQUAL);break;case qu:t.depthFunc(t.GREATER);break;case Xu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Dt=At}},setLocked:function(At){G=At},setClear:function(At){if(Et!==At){if(Et=At,ft)At=1-At;t.clearDepth(At)}},reset:function(){G=!1,_t=null,Dt=null,Et=null,ft=!1}}}function s(){let G=!1,ft=null,_t=null,Dt=null,Et=null,At=null,Ot=null,Ct=null,le=null;return{setTest:function(jt){if(!G)if(jt)xt(t.STENCIL_TEST);else Gt(t.STENCIL_TEST)},setMask:function(jt){if(ft!==jt&&!G)t.stencilMask(jt),ft=jt},setFunc:function(jt,kt,he){if(_t!==jt||Dt!==kt||Et!==he)t.stencilFunc(jt,kt,he),_t=jt,Dt=kt,Et=he},setOp:function(jt,kt,he){if(At!==jt||Ot!==kt||Ct!==he)t.stencilOp(jt,kt,he),At=jt,Ot=kt,Ct=he},setLocked:function(jt){G=jt},setClear:function(jt){if(le!==jt)t.clearStencil(jt),le=jt},reset:function(){G=!1,ft=null,_t=null,Dt=null,Et=null,At=null,Ot=null,Ct=null,le=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},h={},x=new WeakMap,m=[],y=null,d=!1,u=null,b=null,v=null,_=null,A=null,T=null,g=null,M=new $t(0,0,0),w=0,N=!1,S=null,L=null,C=null,P=null,B=null,I=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,D=0,F=t.getParameter(t.VERSION);if(F.indexOf("WebGL")!==-1)D=parseFloat(/^WebGL (\d)/.exec(F)[1]),E=D>=1;else if(F.indexOf("OpenGL ES")!==-1)D=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),E=D>=2;let k=null,H={},V=t.getParameter(t.SCISSOR_BOX),z=t.getParameter(t.VIEWPORT),it=new Ae().fromArray(V),st=new Ae().fromArray(z);function et(G,ft,_t,Dt){let Et=new Uint8Array(4),At=t.createTexture();t.bindTexture(G,At),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ot=0;Ot<_t;Ot++)if(G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY)t.texImage3D(ft,0,t.RGBA,1,1,Dt,0,t.RGBA,t.UNSIGNED_BYTE,Et);else t.texImage2D(ft+Ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Et);return At}let ot={};ot[t.TEXTURE_2D]=et(t.TEXTURE_2D,t.TEXTURE_2D,1),ot[t.TEXTURE_CUBE_MAP]=et(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[t.TEXTURE_2D_ARRAY]=et(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ot[t.TEXTURE_3D]=et(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),xt(t.DEPTH_TEST),r.setFunc(wc),Ft(!1),Ut(yc),xt(t.CULL_FACE),St(ss);function xt(G){if(f[G]!==!0)t.enable(G),f[G]=!0}function Gt(G){if(f[G]!==!1)t.disable(G),f[G]=!1}function Mt(G,ft){if(G===t.FRAMEBUFFER){if(h[t.DRAW_FRAMEBUFFER]===ft&&h[t.READ_FRAMEBUFFER]===ft)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,ft),h[t.DRAW_FRAMEBUFFER]=ft,h[t.READ_FRAMEBUFFER]=ft,!0}if(h[G]===ft)return!1;return t.bindFramebuffer(G,ft),h[G]=ft,!0}function It(G){if(G===t.FRAMEBUFFER)G=t.DRAW_FRAMEBUFFER;return h[G]||null}function Y(G,ft){let _t=m,Dt=!1;if(G){if(_t=x.get(ft),_t===void 0)_t=[],x.set(ft,_t);let Et=G.textures;if(_t.length!==Et.length||_t[0]!==t.COLOR_ATTACHMENT0){for(let At=0,Ot=Et.length;At<Ot;At++)_t[At]=t.COLOR_ATTACHMENT0+At;_t.length=Et.length,Dt=!0}}else if(_t[0]!==t.BACK)_t[0]=t.BACK,Dt=!0;if(Dt)t.drawBuffers(_t)}function mt(G){if(y!==G)return t.useProgram(G),y=G,!0;return!1}let vt={[ki]:t.FUNC_ADD,[Su]:t.FUNC_SUBTRACT,[wu]:t.FUNC_REVERSE_SUBTRACT};vt[Eu]=t.MIN,vt[Tu]=t.MAX;let dt={[Au]:t.ZERO,[Qr]:t.ONE,[Ru]:t.SRC_COLOR,[Pu]:t.SRC_ALPHA,[Fu]:t.SRC_ALPHA_SATURATE,[Du]:t.DST_COLOR,[Iu]:t.DST_ALPHA,[Cu]:t.ONE_MINUS_SRC_COLOR,[to]:t.ONE_MINUS_SRC_ALPHA,[Nu]:t.ONE_MINUS_DST_COLOR,[Lu]:t.ONE_MINUS_DST_ALPHA,[Uu]:t.CONSTANT_COLOR,[Ou]:t.ONE_MINUS_CONSTANT_COLOR,[ku]:t.CONSTANT_ALPHA,[zu]:t.ONE_MINUS_CONSTANT_ALPHA};function St(G,ft,_t,Dt,Et,At,Ot,Ct,le,jt){if(G===ss){if(d===!0)Gt(t.BLEND),d=!1;return}if(d===!1)xt(t.BLEND),d=!0;if(G!==$r){if(G!==u||jt!==N){if(b!==ki||A!==ki)t.blendEquation(t.FUNC_ADD),b=ki,A=ki;if(jt)switch(G){case Na:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fa:t.blendFunc(t.ONE,t.ONE);break;case Mc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Sc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ue("WebGLState: Invalid blending: ",G);break}else switch(G){case Na:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Mc:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",G);break}v=null,_=null,T=null,g=null,M.set(0,0,0),w=0,u=G,N=jt}return}if(Et=Et||ft,At=At||_t,Ot=Ot||Dt,ft!==b||Et!==A)t.blendEquationSeparate(vt[ft],vt[Et]),b=ft,A=Et;if(_t!==v||Dt!==_||At!==T||Ot!==g)t.blendFuncSeparate(dt[_t],dt[Dt],dt[At],dt[Ot]),v=_t,_=Dt,T=At,g=Ot;if(Ct.equals(M)===!1||le!==w)t.blendColor(Ct.r,Ct.g,Ct.b,le),M.copy(Ct),w=le;u=G,N=!1}function Pt(G,ft){G.side===Fe?Gt(t.CULL_FACE):xt(t.CULL_FACE);let _t=G.side===fn;if(ft)_t=!_t;Ft(_t),G.blending===Na&&G.transparent===!1?St(ss):St(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),a.setMask(G.colorWrite);let Dt=G.stencilWrite;if(o.setTest(Dt),Dt)o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass);Jt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?xt(t.SAMPLE_ALPHA_TO_COVERAGE):Gt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(G){if(S!==G){if(G)t.frontFace(t.CW);else t.frontFace(t.CCW);S=G}}function Ut(G){if(G!==_u){if(xt(t.CULL_FACE),G!==L)if(G===yc)t.cullFace(t.BACK);else if(G===yu)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Gt(t.CULL_FACE);L=G}function Nt(G){if(G!==C){if(E)t.lineWidth(G);C=G}}function Jt(G,ft,_t){if(G){if(xt(t.POLYGON_OFFSET_FILL),P!==ft||B!==_t){if(P=ft,B=_t,r.getReversed())ft=-ft,_t=-_t;t.polygonOffset(ft,_t)}}else Gt(t.POLYGON_OFFSET_FILL)}function Xt(G){if(G)xt(t.SCISSOR_TEST);else Gt(t.SCISSOR_TEST)}function W(G){if(G===void 0)G=t.TEXTURE0+I-1;if(k!==G)t.activeTexture(G),k=G}function ce(G,ft,_t){if(_t===void 0)if(k===null)_t=t.TEXTURE0+I-1;else _t=k;let Dt=H[_t];if(Dt===void 0)Dt={type:void 0,texture:void 0},H[_t]=Dt;if(Dt.type!==G||Dt.texture!==ft){if(k!==_t)t.activeTexture(_t),k=_t;t.bindTexture(G,ft||ot[G]),Dt.type=G,Dt.texture=ft}}function X(){let G=H[k];if(G!==void 0&&G.type!==void 0)t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0}function K(){try{t.compressedTexImage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function Q(){try{t.compressedTexImage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function ut(){try{t.texSubImage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function nt(){try{t.texSubImage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function yt(){try{t.compressedTexSubImage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function wt(){try{t.compressedTexSubImage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function O(){try{t.texStorage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function R(){try{t.texStorage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function q(){try{t.texImage2D(...arguments)}catch(G){ue("WebGLState:",G)}}function at(){try{t.texImage3D(...arguments)}catch(G){ue("WebGLState:",G)}}function ht(G){if(p[G]!==void 0)return p[G];else return t.getParameter(G)}function bt(G,ft){if(p[G]!==ft)t.pixelStorei(G,ft),p[G]=ft}function gt(G){if(it.equals(G)===!1)t.scissor(G.x,G.y,G.z,G.w),it.copy(G)}function tt(G){if(st.equals(G)===!1)t.viewport(G.x,G.y,G.z,G.w),st.copy(G)}function ct(G,ft){let _t=c.get(ft);if(_t===void 0)_t=new WeakMap,c.set(ft,_t);let Dt=_t.get(G);if(Dt===void 0)Dt=t.getUniformBlockIndex(ft,G.name),t.uniformBlockBinding(ft,Dt,Dt),_t.set(G,Dt)}function Tt(G,ft,_t){let Et=c.get(ft).get(G);if(l[Et]!==_t)t.bindBufferBase(t.UNIFORM_BUFFER,Et,_t),l[Et]=_t}function qt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},p={},k=null,H={},h={},l={},x=new WeakMap,m=[],y=null,d=!1,u=null,b=null,v=null,_=null,A=null,T=null,g=null,M=new $t(0,0,0),w=0,N=!1,S=null,L=null,C=null,P=null,B=null,it.set(0,0,t.canvas.width,t.canvas.height),st.set(0,0,t.canvas.width,t.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:xt,disable:Gt,bindFramebuffer:Mt,getBoundFramebuffer:It,drawBuffers:Y,useProgram:mt,setBlending:St,setMaterial:Pt,setFlipSided:Ft,setCullFace:Ut,setLineWidth:Nt,setPolygonOffset:Jt,setScissorTest:Xt,activeTexture:W,bindTexture:ce,unbindTexture:X,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:q,texImage3D:at,pixelStorei:bt,getParameter:ht,updateUBOMapping:ct,uniformBlockBinding:Tt,texStorage2D:O,texStorage3D:R,texSubImage2D:ut,texSubImage3D:nt,compressedTexSubImage2D:yt,compressedTexSubImage3D:wt,scissor:gt,viewport:tt,reset:qt}}function fv(t,e,n,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,f=new WeakMap,p=new Set,h,x=new WeakMap,m=new Set,y=new FinalizationRegistry((O)=>m.delete(O)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(O){}function u(O,R){return d?new OffscreenCanvas(O,R):Ca("canvas")}function b(O,R,q){let at=1,ht=wt(O);if(ht.width>q||ht.height>q)at=q/Math.max(ht.width,ht.height);if(at<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let bt=Math.floor(at*ht.width),gt=Math.floor(at*ht.height);if(h===void 0)h=u(bt,gt);let tt=R?u(bt,gt):h;return tt.width=bt,tt.height=gt,tt.getContext("2d").drawImage(O,0,0,bt,gt),de("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+bt+"x"+gt+")."),tt}else{if("data"in O)de("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+").");return O}return O}function v(O){if(O.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return O.generateMipmaps}function _(O){t.generateMipmap(O)}function A(O){if(O.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(O.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function T(O,R,q,at,ht,bt=!1){if(O!==null){if(t[O]!==void 0)return t[O];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let gt;if(at){if(gt=e.get("EXT_texture_norm16"),!gt)de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let tt=R;if(R===t.RED){if(q===t.FLOAT)tt=t.R32F;if(q===t.HALF_FLOAT)tt=t.R16F;if(q===t.UNSIGNED_BYTE)tt=t.R8;if(q===t.UNSIGNED_SHORT&&gt)tt=gt.R16_EXT;if(q===t.SHORT&&gt)tt=gt.R16_SNORM_EXT}if(R===t.RED_INTEGER){if(q===t.UNSIGNED_BYTE)tt=t.R8UI;if(q===t.UNSIGNED_SHORT)tt=t.R16UI;if(q===t.UNSIGNED_INT)tt=t.R32UI;if(q===t.BYTE)tt=t.R8I;if(q===t.SHORT)tt=t.R16I;if(q===t.INT)tt=t.R32I}if(R===t.RG){if(q===t.FLOAT)tt=t.RG32F;if(q===t.HALF_FLOAT)tt=t.RG16F;if(q===t.UNSIGNED_BYTE)tt=t.RG8;if(q===t.UNSIGNED_SHORT&&gt)tt=gt.RG16_EXT;if(q===t.SHORT&&gt)tt=gt.RG16_SNORM_EXT}if(R===t.RG_INTEGER){if(q===t.UNSIGNED_BYTE)tt=t.RG8UI;if(q===t.UNSIGNED_SHORT)tt=t.RG16UI;if(q===t.UNSIGNED_INT)tt=t.RG32UI;if(q===t.BYTE)tt=t.RG8I;if(q===t.SHORT)tt=t.RG16I;if(q===t.INT)tt=t.RG32I}if(R===t.RGB_INTEGER){if(q===t.UNSIGNED_BYTE)tt=t.RGB8UI;if(q===t.UNSIGNED_SHORT)tt=t.RGB16UI;if(q===t.UNSIGNED_INT)tt=t.RGB32UI;if(q===t.BYTE)tt=t.RGB8I;if(q===t.SHORT)tt=t.RGB16I;if(q===t.INT)tt=t.RGB32I}if(R===t.RGBA_INTEGER){if(q===t.UNSIGNED_BYTE)tt=t.RGBA8UI;if(q===t.UNSIGNED_SHORT)tt=t.RGBA16UI;if(q===t.UNSIGNED_INT)tt=t.RGBA32UI;if(q===t.BYTE)tt=t.RGBA8I;if(q===t.SHORT)tt=t.RGBA16I;if(q===t.INT)tt=t.RGBA32I}if(R===t.RGB){if(q===t.UNSIGNED_SHORT&&gt)tt=gt.RGB16_EXT;if(q===t.SHORT&&gt)tt=gt.RGB16_SNORM_EXT;if(q===t.UNSIGNED_INT_5_9_9_9_REV)tt=t.RGB9_E5;if(q===t.UNSIGNED_INT_10F_11F_11F_REV)tt=t.R11F_G11F_B10F}if(R===t.RGBA){let ct=bt?gl:Se.getTransfer(ht);if(q===t.FLOAT)tt=t.RGBA32F;if(q===t.HALF_FLOAT)tt=t.RGBA16F;if(q===t.UNSIGNED_BYTE)tt=ct===ke?t.SRGB8_ALPHA8:t.RGBA8;if(q===t.UNSIGNED_SHORT&&gt)tt=gt.RGBA16_EXT;if(q===t.SHORT&&gt)tt=gt.RGBA16_SNORM_EXT;if(q===t.UNSIGNED_SHORT_4_4_4_4)tt=t.RGBA4;if(q===t.UNSIGNED_SHORT_5_5_5_1)tt=t.RGB5_A1}if(tt===t.R16F||tt===t.R32F||tt===t.RG16F||tt===t.RG32F||tt===t.RGBA16F||tt===t.RGBA32F)e.get("EXT_color_buffer_float");return tt}function g(O,R){let q;if(O){if(R===null||R===oi||R===os)q=t.DEPTH24_STENCIL8;else if(R===On)q=t.DEPTH32F_STENCIL8;else if(R===ka)q=t.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===oi||R===os)q=t.DEPTH_COMPONENT24;else if(R===On)q=t.DEPTH_COMPONENT32F;else if(R===ka)q=t.DEPTH_COMPONENT16;return q}function M(O,R){if(v(O)===!0||O.isFramebufferTexture&&O.minFilter!==An&&O.minFilter!==xn)return Math.log2(Math.max(R.width,R.height))+1;else if(O.mipmaps.length>0)return O.mipmaps.length;else if(O.isCompressedTexture&&Array.isArray(O.image))return R.mipmaps.length;else return 1}function w(O){let R=new WeakRef(O);i.get(O).__ref=R,m.add(R),y.register(O,R,R)}function N(O){let R=i.get(O).__ref;if(R===void 0)return;m.delete(R),y.unregister(R)}function S(O){C(O.target)}function L(O){P(O.target)}function C(O){if(O.removeEventListener("dispose",S),N(O),I(O),O.isVideoTexture)f.delete(O);if(O.isHTMLTexture)p.delete(O)}function P(O){O.removeEventListener("dispose",L),N(O),D(O)}function B(){for(let O of m){let R=O.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)P(R);else C(R)}m.clear(),p.clear()}function I(O){let R=i.get(O);if(R.__webglInit===void 0)return;let q=O.source,at=x.get(q);if(at){let ht=at[R.__cacheKey];if(ht.usedTimes--,ht.usedTimes===0)E(O);if(Object.keys(at).length===0)x.delete(q)}i.remove(O)}function E(O){let R=i.get(O);t.deleteTexture(R.__webglTexture);let q=O.source,at=x.get(q);delete at[R.__cacheKey],r.memory.textures--}function D(O){let R=i.get(O);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let q=O.depthTexture;if(q&&q.renderTarget===O)C(q);if(O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(R.__webglFramebuffer[ht]))for(let bt=0;bt<R.__webglFramebuffer[ht].length;bt++)t.deleteFramebuffer(R.__webglFramebuffer[ht][bt]);else t.deleteFramebuffer(R.__webglFramebuffer[ht]);if(R.__webglDepthbuffer)t.deleteRenderbuffer(R.__webglDepthbuffer[ht])}else{if(Array.isArray(R.__webglFramebuffer))for(let ht=0;ht<R.__webglFramebuffer.length;ht++)t.deleteFramebuffer(R.__webglFramebuffer[ht]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)t.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)t.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let ht=0;ht<R.__webglColorRenderbuffer.length;ht++)if(R.__webglColorRenderbuffer[ht])t.deleteRenderbuffer(R.__webglColorRenderbuffer[ht])}if(R.__webglDepthRenderbuffer)t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let at=O.textures;for(let ht=0,bt=at.length;ht<bt;ht++){let gt=i.get(at[ht]);if(gt.__webglTexture)t.deleteTexture(gt.__webglTexture),r.memory.textures--;i.remove(at[ht])}i.remove(O)}let F=0;function k(){F=0}function H(){return F}function V(O){F=O}function z(){let O=F;if(O>=s.maxTextures)de("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures);return F+=1,O}function it(O){let R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.mipmapsAutoUpdate),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function st(O,R){let q=i.get(O);if(O.isVideoTexture)nt(O);if(O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&q.__version!==O.version){let at=O.image;if(at===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{St(q,O,R);return}}else if(O.isExternalTexture)q.__webglTexture=O.sourceTexture?O.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+R)}function et(O,R){let q=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&q.__version!==O.version){St(q,O,R);return}else if(O.isExternalTexture)q.__webglTexture=O.sourceTexture?O.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+R)}function ot(O,R){let q=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&q.__version!==O.version){St(q,O,R);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+R)}function xt(O,R){let q=i.get(O);if(O.version>0&&q.__version!==O.version){Pt(q,O,R);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+R)}let Gt={[eo]:t.REPEAT,[rs]:t.CLAMP_TO_EDGE,[Ju]:t.MIRRORED_REPEAT},Mt={[An]:t.NEAREST,[no]:t.NEAREST_MIPMAP_NEAREST,[Lc]:t.NEAREST_MIPMAP_LINEAR,[xn]:t.LINEAR,[Zu]:t.LINEAR_MIPMAP_NEAREST,[Jn]:t.LINEAR_MIPMAP_LINEAR},It={[ad]:t.NEVER,[vl]:t.ALWAYS,[rd]:t.LESS,[xl]:t.LEQUAL,[od]:t.EQUAL,[bl]:t.GEQUAL,[cd]:t.GREATER,[ld]:t.NOTEQUAL};function Y(O,R){let{magFilter:q,minFilter:at}=R;if(R.type===On&&R.format!==cs&&R.format!==Si&&e.has("OES_texture_float_linear")===!1){if(q!==An||at!==An&&at!==no)Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");q=An,at=at!==An&&at!==xn&&R.mipmaps.length>0?no:An}if(t.texParameteri(O,t.TEXTURE_WRAP_S,Gt[R.wrapS]),t.texParameteri(O,t.TEXTURE_WRAP_T,Gt[R.wrapT]),O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY)t.texParameteri(O,t.TEXTURE_WRAP_R,Gt[R.wrapR]);if(t.texParameteri(O,t.TEXTURE_MAG_FILTER,Mt[q]),t.texParameteri(O,t.TEXTURE_MIN_FILTER,Mt[at]),R.compareFunction)t.texParameteri(O,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(O,t.TEXTURE_COMPARE_FUNC,It[R.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===An)return;if(R.minFilter!==Lc&&R.minFilter!==Jn)return;if(R.type===On&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let ht=e.get("EXT_texture_filter_anisotropic");t.texParameterf(O,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function mt(O,R){let q=!1;if(O.__webglInit===void 0)O.__webglInit=!0,R.addEventListener("dispose",S),w(R);let at=R.source,ht=x.get(at);if(ht===void 0)ht={},x.set(at,ht);let bt=it(R);if(bt!==O.__cacheKey){if(ht[bt]===void 0)ht[bt]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,q=!0;ht[bt].usedTimes++;let gt=ht[O.__cacheKey];if(gt!==void 0){if(ht[O.__cacheKey].usedTimes--,gt.usedTimes===0)E(R)}O.__cacheKey=bt,O.__webglTexture=ht[bt].texture}return q}function vt(O,R,q){return Math.floor(Math.floor(O/q)/R)}function dt(O,R,q,at){let bt=O.updateRanges;if(bt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,R.width,R.height,q,at,R.data);else{bt.sort((qt,G)=>qt.start-G.start);let gt=0;for(let qt=1;qt<bt.length;qt++){let G=bt[gt],ft=bt[qt],_t=G.start+G.count,Dt=vt(ft.start,R.width,4),Et=vt(G.start,R.width,4);if(ft.start<=_t+1&&Dt===Et&&vt(ft.start+ft.count-1,R.width,4)===Dt)G.count=Math.max(G.count,ft.start+ft.count-G.start);else++gt,bt[gt]=ft}bt.length=gt+1;let tt=n.getParameter(t.UNPACK_ROW_LENGTH),ct=n.getParameter(t.UNPACK_SKIP_PIXELS),Tt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,R.width);for(let qt=0,G=bt.length;qt<G;qt++){let ft=bt[qt],_t=Math.floor(ft.start/4),Dt=Math.ceil(ft.count/4),Et=_t%R.width,At=Math.floor(_t/R.width),Ot=Dt,Ct=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(t.UNPACK_SKIP_ROWS,At),n.texSubImage2D(t.TEXTURE_2D,0,Et,At,Ot,1,q,at,R.data)}O.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,tt),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(t.UNPACK_SKIP_ROWS,Tt)}}function St(O,R,q){let at=t.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)at=t.TEXTURE_2D_ARRAY;if(R.isData3DTexture)at=t.TEXTURE_3D;let ht=mt(O,R),bt=R.source;n.bindTexture(at,O.__webglTexture,t.TEXTURE0+q);let gt=i.get(bt);if(bt.version!==gt.__version||ht===!0){if(n.activeTexture(t.TEXTURE0+q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ct=Se.getPrimaries(Se.workingColorSpace),le=R.colorSpace===Zn?null:Se.getPrimaries(R.colorSpace),jt=R.colorSpace===Zn||Ct===le?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}n.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment);let ct=b(R.image,!1,s.maxTextureSize);ct=yt(R,ct);let Tt=a.convert(R.format,R.colorSpace),qt=a.convert(R.type),G=T(R.internalFormat,Tt,qt,R.normalized,R.colorSpace,R.isVideoTexture);Y(at,R);let ft,_t=R.mipmaps,Dt=R.isVideoTexture!==!0,Et=gt.__version===void 0||ht===!0,At=bt.dataReady,Ot=M(R,ct);if(R.isDepthTexture){if(G=g(R.format===Si,R.type),Et)if(Dt)n.texStorage2D(t.TEXTURE_2D,1,G,ct.width,ct.height);else n.texImage2D(t.TEXTURE_2D,0,G,ct.width,ct.height,0,Tt,qt,null)}else if(R.isDataTexture)if(_t.length>0){if(Dt&&Et)n.texStorage2D(t.TEXTURE_2D,Ot,G,_t[0].width,_t[0].height);for(let Ct=0,le=_t.length;Ct<le;Ct++)if(ft=_t[Ct],Dt){if(At)n.texSubImage2D(t.TEXTURE_2D,Ct,0,0,ft.width,ft.height,Tt,qt,ft.data)}else n.texImage2D(t.TEXTURE_2D,Ct,G,ft.width,ft.height,0,Tt,qt,ft.data);R.generateMipmaps=!1}else if(Dt){if(Et)n.texStorage2D(t.TEXTURE_2D,Ot,G,ct.width,ct.height);if(At)dt(R,ct,Tt,qt)}else n.texImage2D(t.TEXTURE_2D,0,G,ct.width,ct.height,0,Tt,qt,ct.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(Dt&&Et)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ot,G,_t[0].width,_t[0].height,ct.depth);for(let Ct=0,le=_t.length;Ct<le;Ct++)if(ft=_t[Ct],R.format!==Rn)if(Tt!==null)if(Dt){if(At)if(R.layerUpdates.size>0){let jt=ql(ft.width,ft.height,R.format,R.type);for(let kt of R.layerUpdates){let he=ft.data.subarray(kt*jt/ft.data.BYTES_PER_ELEMENT,(kt+1)*jt/ft.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Ct,0,0,kt,ft.width,ft.height,1,Tt,he)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Ct,0,0,0,ft.width,ft.height,ct.depth,Tt,ft.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Ct,G,ft.width,ft.height,ct.depth,0,ft.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Dt){if(At)n.texSubImage3D(t.TEXTURE_2D_ARRAY,Ct,0,0,0,ft.width,ft.height,ct.depth,Tt,qt,ft.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,Ct,G,ft.width,ft.height,ct.depth,0,Tt,qt,ft.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(Dt&&Et)n.texStorage2D(t.TEXTURE_2D,Ot,G,_t[0].width,_t[0].height);for(let Ct=0,le=_t.length;Ct<le;Ct++)if(ft=_t[Ct],R.format!==Rn)if(Tt!==null)if(Dt){if(At)n.compressedTexSubImage2D(t.TEXTURE_2D,Ct,0,0,ft.width,ft.height,Tt,ft.data)}else n.compressedTexImage2D(t.TEXTURE_2D,Ct,G,ft.width,ft.height,0,ft.data);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Dt){if(At)n.texSubImage2D(t.TEXTURE_2D,Ct,0,0,ft.width,ft.height,Tt,qt,ft.data)}else n.texImage2D(t.TEXTURE_2D,Ct,G,ft.width,ft.height,0,Tt,qt,ft.data)}else if(R.isDataArrayTexture)if(Dt){if(Et)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ot,G,ct.width,ct.height,ct.depth);if(At)if(R.layerUpdates.size>0){let Ct=ql(ct.width,ct.height,R.format,R.type);for(let le of R.layerUpdates){let jt=ct.data.subarray(le*Ct/ct.data.BYTES_PER_ELEMENT,(le+1)*Ct/ct.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,le,ct.width,ct.height,1,Tt,qt,jt)}R.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,qt,ct.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,G,ct.width,ct.height,ct.depth,0,Tt,qt,ct.data);else if(R.isData3DTexture)if(Dt){if(Et)n.texStorage3D(t.TEXTURE_3D,Ot,G,ct.width,ct.height,ct.depth);if(At)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,qt,ct.data)}else n.texImage3D(t.TEXTURE_3D,0,G,ct.width,ct.height,ct.depth,0,Tt,qt,ct.data);else if(R.isFramebufferTexture){if(Et)if(Dt)n.texStorage2D(t.TEXTURE_2D,Ot,G,ct.width,ct.height);else{let Ct=ct.width,le=ct.height;for(let jt=0;jt<Ot;jt++)n.texImage2D(t.TEXTURE_2D,jt,G,Ct,le,0,Tt,qt,null),Ct>>=1,le>>=1}}else if(R.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let Ct=t.canvas;if(Ct.getAttribute("content")!=="drawable")Ct.setAttribute("content","drawable");if(!ct.hasAttribute("drawable"))ct.setAttribute("drawable","");if(ct.parentNode!==Ct){Ct.appendChild(ct),p.add(R),Ct.onpaint=(he)=>{let De=he.changedElements;for(let rn of p)if(De.includes(rn.image))rn.needsUpdate=!0},Ct.requestPaint();return}let le;try{le=Ct.getElementImageDefaultSize(ct)}catch(he){if(he.name!=="InvalidStateError")throw he;Ct.requestPaint();return}let jt=Math.ceil(le.width),kt=Math.ceil(le.height);if(jt===0||kt===0)return;if(Et||O.__width!==jt||O.__height!==kt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,jt,kt,0,t.RGBA,t.UNSIGNED_BYTE,null),O.__width=jt,O.__height=kt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,ct,{width:jt,height:kt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Dt&&Et){let Ct=wt(_t[0]);n.texStorage2D(t.TEXTURE_2D,Ot,G,Ct.width,Ct.height)}for(let Ct=0,le=_t.length;Ct<le;Ct++)if(ft=_t[Ct],Dt){if(At)n.texSubImage2D(t.TEXTURE_2D,Ct,0,0,Tt,qt,ft)}else n.texImage2D(t.TEXTURE_2D,Ct,G,Tt,qt,ft);R.generateMipmaps=!1}else if(Dt){if(Et){let Ct=wt(ct);n.texStorage2D(t.TEXTURE_2D,Ot,G,Ct.width,Ct.height)}if(At)n.texSubImage2D(t.TEXTURE_2D,0,0,0,Tt,qt,ct)}else n.texImage2D(t.TEXTURE_2D,0,G,Tt,qt,ct);if(v(R)&&R.mipmapsAutoUpdate===!0)_(at);if(gt.__version=bt.version,R.onUpdate)R.onUpdate(R)}O.__version=R.version}function Pt(O,R,q){if(R.image.length!==6)return;let at=mt(O,R),ht=R.source;n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+q);let bt=i.get(ht);if(ht.version!==bt.__version||at===!0){n.activeTexture(t.TEXTURE0+q);let gt=Se.getPrimaries(Se.workingColorSpace),tt=R.colorSpace===Zn?null:Se.getPrimaries(R.colorSpace),ct=R.colorSpace===Zn||gt===tt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Tt=R.isCompressedTexture||R.image[0].isCompressedTexture,qt=R.image[0]&&R.image[0].isDataTexture,G=[];for(let kt=0;kt<6;kt++){if(!Tt&&!qt)G[kt]=b(R.image[kt],!0,s.maxCubemapSize);else G[kt]=qt?R.image[kt].image:R.image[kt];G[kt]=yt(R,G[kt])}let ft=G[0],_t=a.convert(R.format,R.colorSpace),Dt=a.convert(R.type),Et=T(R.internalFormat,_t,Dt,R.normalized,R.colorSpace),At=R.isVideoTexture!==!0,Ot=bt.__version===void 0||at===!0,Ct=ht.dataReady,le=M(R,ft);Y(t.TEXTURE_CUBE_MAP,R);let jt;if(R.isDepthTexture){if(Et=g(R.format===Si,R.type),Ot)if(At)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Et,ft.width,ft.height);else for(let kt=0;kt<6;kt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Et,ft.width,ft.height,0,_t,Dt,null)}else if(Tt){if(At&&Ot)n.texStorage2D(t.TEXTURE_CUBE_MAP,le,Et,ft.width,ft.height);for(let kt=0;kt<6;kt++){jt=G[kt].mipmaps;for(let he=0;he<jt.length;he++){let De=jt[he];if(R.format!==Rn)if(_t!==null)if(At){if(Ct)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he,0,0,De.width,De.height,_t,De.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he,Et,De.width,De.height,0,De.data);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(At){if(Ct)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he,0,0,De.width,De.height,_t,Dt,De.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he,Et,De.width,De.height,0,_t,Dt,De.data)}}}else{if(jt=R.mipmaps,At&&Ot){if(jt.length>0)le++;let kt=wt(G[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,le,Et,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(qt){if(At){if(Ct)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,G[kt].width,G[kt].height,_t,Dt,G[kt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Et,G[kt].width,G[kt].height,0,_t,Dt,G[kt].data);for(let he=0;he<jt.length;he++){let rn=jt[he].image[kt].image;if(At){if(Ct)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he+1,0,0,rn.width,rn.height,_t,Dt,rn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he+1,Et,rn.width,rn.height,0,_t,Dt,rn.data)}}else{if(At){if(Ct)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,_t,Dt,G[kt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Et,_t,Dt,G[kt]);for(let he=0;he<jt.length;he++){let De=jt[he];if(At){if(Ct)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he+1,0,0,_t,Dt,De.image[kt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he+1,Et,_t,Dt,De.image[kt])}}}if(v(R)&&R.mipmapsAutoUpdate===!0)_(t.TEXTURE_CUBE_MAP);if(bt.__version=ht.version,R.onUpdate)R.onUpdate(R)}O.__version=R.version}function Ft(O,R,q,at,ht,bt){let gt=a.convert(q.format,q.colorSpace),tt=a.convert(q.type),ct=T(q.internalFormat,gt,tt,q.normalized,q.colorSpace),Tt=i.get(R),qt=i.get(q);if(qt.__renderTarget=R,!Tt.__hasExternalTextures){let G=Math.max(1,R.width>>bt),ft=Math.max(1,R.height>>bt);if(ht===t.TEXTURE_3D||ht===t.TEXTURE_2D_ARRAY)n.texImage3D(ht,bt,ct,G,ft,R.depth,0,gt,tt,null);else n.texImage2D(ht,bt,ct,G,ft,0,gt,tt,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,O),ut(R))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,at,ht,qt.__webglTexture,0,Q(R));else if(ht===t.TEXTURE_2D||ht>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,at,ht,qt.__webglTexture,bt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ut(O,R,q){if(t.bindRenderbuffer(t.RENDERBUFFER,O),R.depthBuffer){let at=R.depthTexture,ht=at&&at.isDepthTexture?at.type:null,bt=g(R.stencilBuffer,ht),gt=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(ut(R))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Q(R),bt,R.width,R.height);else if(q)t.renderbufferStorageMultisample(t.RENDERBUFFER,Q(R),bt,R.width,R.height);else t.renderbufferStorage(t.RENDERBUFFER,bt,R.width,R.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,gt,t.RENDERBUFFER,O)}else{let at=R.textures;for(let ht=0;ht<at.length;ht++){let bt=at[ht],gt=a.convert(bt.format,bt.colorSpace),tt=a.convert(bt.type),ct=T(bt.internalFormat,gt,tt,bt.normalized,bt.colorSpace);if(ut(R))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Q(R),ct,R.width,R.height);else if(q)t.renderbufferStorageMultisample(t.RENDERBUFFER,Q(R),ct,R.width,R.height);else t.renderbufferStorage(t.RENDERBUFFER,ct,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Nt(O,R,q){let at=R.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(R.depthTexture);ht.__renderTarget=R;let bt=at?R.depthTexture.image[0]:R.depthTexture.image;if(!ht.__webglTexture||bt.width!==R.width||bt.height!==R.height)bt.width=R.width,bt.height=R.height,R.depthTexture.needsUpdate=!0;if(at)xt(R.depthTexture,0);else st(R.depthTexture,0);let gt=ht.__webglTexture,tt=Q(R),ct=at?t.TEXTURE_CUBE_MAP_POSITIVE_X+q:t.TEXTURE_2D,Tt=R.depthTexture.format===Si?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(R.depthTexture.format===cs)if(ut(R))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Tt,ct,gt,0,tt);else t.framebufferTexture2D(t.FRAMEBUFFER,Tt,ct,gt,0);else if(R.depthTexture.format===Si)if(ut(R))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Tt,ct,gt,0,tt);else t.framebufferTexture2D(t.FRAMEBUFFER,Tt,ct,gt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(O){let R=i.get(O),q=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){let at=O.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(at){let ht=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,at.removeEventListener("dispose",ht)};at.addEventListener("dispose",ht),R.__depthDisposeCallback=ht}R.__boundDepthTexture=at}if(O.depthTexture&&!R.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)Nt(R.__webglFramebuffer[at],O,at);else if(O.texture.mipmaps.length>0)Nt(R.__webglFramebuffer[0],O,0);else Nt(R.__webglFramebuffer,O,0);else if(q){R.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[at]),R.__webglDepthbuffer[at]===void 0)R.__webglDepthbuffer[at]=t.createRenderbuffer(),Ut(R.__webglDepthbuffer[at],O,!1);else{let ht=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,bt=R.__webglDepthbuffer[at];t.bindRenderbuffer(t.RENDERBUFFER,bt),t.framebufferRenderbuffer(t.FRAMEBUFFER,ht,t.RENDERBUFFER,bt)}}else{if(O.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),Ut(R.__webglDepthbuffer,O,!1);else{let ht=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,bt=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,bt),t.framebufferRenderbuffer(t.FRAMEBUFFER,ht,t.RENDERBUFFER,bt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xt(O,R,q){let at=i.get(O);if(R!==void 0)Ft(at.__webglFramebuffer,O,O.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(q!==void 0)Jt(O)}function W(O){let R=O.texture,q=i.get(O),at=i.get(R);O.addEventListener("dispose",L),w(O);let ht=O.textures,bt=O.isWebGLCubeRenderTarget===!0,gt=ht.length>1;if(!gt){if(at.__webglTexture===void 0)at.__webglTexture=t.createTexture();at.__version=R.version,r.memory.textures++}if(bt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(R.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let ct=0;ct<R.mipmaps.length;ct++)q.__webglFramebuffer[tt][ct]=t.createFramebuffer()}else q.__webglFramebuffer[tt]=t.createFramebuffer()}else{if(R.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<R.mipmaps.length;tt++)q.__webglFramebuffer[tt]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(gt)for(let tt=0,ct=ht.length;tt<ct;tt++){let Tt=i.get(ht[tt]);if(Tt.__webglTexture===void 0)Tt.__webglTexture=t.createTexture(),r.memory.textures++}if(O.samples>0&&ut(O)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<ht.length;tt++){let ct=ht[tt];q.__webglColorRenderbuffer[tt]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let Tt=a.convert(ct.format,ct.colorSpace),qt=a.convert(ct.type),G=T(ct.internalFormat,Tt,qt,ct.normalized,ct.colorSpace,O.isXRRenderTarget===!0),ft=Q(O);t.renderbufferStorageMultisample(t.RENDERBUFFER,ft,G,O.width,O.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+tt,t.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),O.depthBuffer)q.__webglDepthRenderbuffer=t.createRenderbuffer(),Ut(q.__webglDepthRenderbuffer,O,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(bt){n.bindTexture(t.TEXTURE_CUBE_MAP,at.__webglTexture),Y(t.TEXTURE_CUBE_MAP,R);for(let tt=0;tt<6;tt++)if(R.mipmaps.length>0)for(let ct=0;ct<R.mipmaps.length;ct++)Ft(q.__webglFramebuffer[tt][ct],O,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ct);else Ft(q.__webglFramebuffer[tt],O,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);if(v(R))_(t.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);n.unbindTexture()}else if(gt){for(let tt=0,ct=ht.length;tt<ct;tt++){let Tt=ht[tt],qt=i.get(Tt),G=t.TEXTURE_2D;if(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)G=O.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(G,qt.__webglTexture),Y(G,Tt),Ft(q.__webglFramebuffer,O,Tt,t.COLOR_ATTACHMENT0+tt,G,0),v(Tt))_(G)}n.unbindTexture()}else{let tt=t.TEXTURE_2D;if(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)tt=O.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(tt,at.__webglTexture),Y(tt,R),R.mipmaps.length>0)for(let ct=0;ct<R.mipmaps.length;ct++)Ft(q.__webglFramebuffer[ct],O,R,t.COLOR_ATTACHMENT0,tt,ct);else Ft(q.__webglFramebuffer,O,R,t.COLOR_ATTACHMENT0,tt,0);if(v(R))_(tt);else if(R.mipmaps.length>0)t.texParameteri(tt,t.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);n.unbindTexture()}if(O.depthBuffer)Jt(O)}function ce(O){let R=O.textures;for(let q=0,at=R.length;q<at;q++){let ht=R[q];if(v(ht)&&ht.mipmapsAutoUpdate===!0){let bt=A(O),gt=i.get(ht).__webglTexture;n.bindTexture(bt,gt),_(bt),n.unbindTexture()}}}let X=[];function K(O){if(O.samples>0){if(ut(O)===!1){let{textures:R,width:q,height:at}=O,ht=t.COLOR_BUFFER_BIT,bt=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=i.get(O),tt=R.length>1;if(tt)for(let Tt=0;Tt<R.length;Tt++)n.bindFramebuffer(t.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,gt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Tt=0;Tt<R.length;Tt++){if(O.resolveDepthBuffer){if(O.depthBuffer)ht|=t.DEPTH_BUFFER_BIT;if(O.stencilBuffer&&O.resolveStencilBuffer)ht|=t.STENCIL_BUFFER_BIT}if(tt){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,gt.__webglColorRenderbuffer[Tt]);let qt=i.get(R[Tt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,qt,0)}if(t.blitFramebuffer(0,0,q,at,0,0,q,at,ht,t.NEAREST),l===!0){if(X.length=0,X.push(t.COLOR_ATTACHMENT0+Tt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1)X.push(bt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,X)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),tt)for(let Tt=0;Tt<R.length;Tt++){n.bindFramebuffer(t.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tt,t.RENDERBUFFER,gt.__webglColorRenderbuffer[Tt]);let qt=i.get(R[Tt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,gt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Tt,t.TEXTURE_2D,qt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let R=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function Q(O){return Math.min(s.maxSamples,O.samples)}function ut(O){let R=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function nt(O){let R=r.render.frame;if(f.get(O)!==R)f.set(O,R),O.update()}function yt(O,R){let{colorSpace:q,format:at,type:ht}=O;if(O.isCompressedTexture===!0||O.isVideoTexture===!0)return R;if(q!==ml&&q!==Zn)if(Se.getTransfer(q)===ke){if(at!==Rn||ht!==bn)de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ue("WebGLTextures: Unsupported texture color space:",q);return R}function wt(O){if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement)c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height;else if(typeof VideoFrame<"u"&&O instanceof VideoFrame)c.width=O.displayWidth,c.height=O.displayHeight;else c.width=O.width,c.height=O.height;return c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.getTextureUnits=H,this.setTextureUnits=V,this.setTexture2D=st,this.setTexture2DArray=et,this.setTexture3D=ot,this.setTextureCube=xt,this.rebindTextures=Xt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=ut,this.dispose=B}function pv(t,e){function n(i,s=Zn){let a,r=Se.getTransfer(s);if(i===bn)return t.UNSIGNED_BYTE;if(i===Nc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Fc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===td)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ed)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===$u)return t.BYTE;if(i===Qu)return t.SHORT;if(i===ka)return t.UNSIGNED_SHORT;if(i===Dc)return t.INT;if(i===oi)return t.UNSIGNED_INT;if(i===On)return t.FLOAT;if(i===kn)return t.HALF_FLOAT;if(i===nd)return t.ALPHA;if(i===id)return t.RGB;if(i===Rn)return t.RGBA;if(i===cs)return t.DEPTH_COMPONENT;if(i===Si)return t.DEPTH_STENCIL;if(i===Zs)return t.RED;if(i===za)return t.RED_INTEGER;if(i===ls)return t.RG;if(i===Uc)return t.RG_INTEGER;if(i===Oc)return t.RGBA_INTEGER;if(i===io||i===so||i===ao||i===ro)if(r===ke)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===zc||i===Bc||i===Hc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===kc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Vc||i===qc||i===Xc||i===oo||i===jc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Gc||i===Wc)return r===ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Vc)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===qc)return a.COMPRESSED_R11_EAC;if(i===Xc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===oo)return a.COMPRESSED_RG11_EAC;if(i===jc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kc||i===Yc||i===Jc||i===Zc||i===$c||i===Qc||i===tl||i===el||i===nl||i===il||i===sl||i===al||i===rl||i===ol)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Kc)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zc)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qc)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return r===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cl||i===ll||i===hl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===cl)return r===ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===dl||i===co||i===fl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ul)return a.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===co)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===os)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`;class uf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ri(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class df extends wi{constructor(t,e){super();let n=this,i=null,s=1,a=null,r="local-floor",o=1,l=null,c=null,f=null,p=null,h=null,x=null,m=typeof XRWebGLBinding<"u",y=new uf,d={},u=e.getContextAttributes(),b=null,v=null,_=[],A=[],T=new te,g=null,M=null,w=new gn;w.viewport=new Ae;let N=new gn;N.viewport=new Ae;let S=[w,N],L=new Gl,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let it=_[z];if(it===void 0)it=new Wa,_[z]=it;return it.getTargetRaySpace()},this.getControllerGrip=function(z){let it=_[z];if(it===void 0)it=new Wa,_[z]=it;return it.getGripSpace()},this.getHand=function(z){let it=_[z];if(it===void 0)it=new Wa,_[z]=it;return it.getHandSpace()};function B(z){let it=A.indexOf(z.inputSource);if(it===-1)return;let st=_[it];if(st!==void 0)st.update(z.inputSource,z.frame,l||a),st.dispatchEvent({type:z.type,data:z.inputSource})}function I(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",E);for(let z=0;z<_.length;z++){let it=A[z];if(it===null)continue;A[z]=null,_[z].disconnect(it)}C=null,P=null,y.reset();for(let z in d)delete d[z];if(t.setRenderTarget(b),h=null,p=null,f=null,i=null,v=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(T.width,T.height,!1),M!==null){let z=M.camera;z.fov=M.fov,z.zoom=M.zoom,z.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){if(s=z,n.isPresenting===!0)de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){if(r=z,n.isPresenting===!0)de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){if(f===null&&m)f=new XRWebGLBinding(i,e);return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",I),i.addEventListener("inputsourceschange",E),u.xrCompatible!==!0)await e.makeXRCompatible();if(g=t.getPixelRatio(),t.getSize(T),!(m&&("createProjectionLayer"in XRWebGLBinding.prototype))){let st={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new vn(h.framebufferWidth,h.framebufferHeight,{format:Rn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let st=null,et=null,ot=null;if(u.depth)ot=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=u.stencil?Si:cs,et=u.stencil?os:oi;let xt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(xt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new vn(p.textureWidth,p.textureHeight,{format:Rn,type:bn,depthTexture:new li(p.textureWidth,p.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(r),V.setContext(i),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function E(z){for(let it=0;it<z.removed.length;it++){let st=z.removed[it],et=A.indexOf(st);if(et>=0)A[et]=null,_[et].disconnect(st)}for(let it=0;it<z.added.length;it++){let st=z.added[it],et=A.indexOf(st);if(et===-1){for(let xt=0;xt<_.length;xt++)if(xt>=A.length){A.push(st),et=xt;break}else if(A[xt]===null){A[xt]=st,et=xt;break}if(et===-1)break}let ot=_[et];if(ot)ot.connect(st)}}function D(z,it){if(it===null)z.matrixWorld.copy(z.matrix);else z.matrixWorld.multiplyMatrices(it.matrixWorld,z.matrix);z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let{near:it,far:st}=z;if(y.texture!==null){if(y.depthNear>0)it=y.depthNear;if(y.depthFar>0)st=y.depthFar}if(L.near=N.near=w.near=it,L.far=N.far=w.far=st,C!==L.near||P!==L.far)i.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,P=L.far;L.layers.mask=z.layers.mask|6,w.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let et=z.parent,ot=L.cameras;D(L,et);for(let xt=0;xt<ot.length;xt++)D(ot[xt],et);if(L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),M===null&&z.isPerspectiveCamera)M={camera:z,fov:z.fov,zoom:z.zoom};F(z,L,et)};function F(z,it,st){if(st===null)z.matrix.copy(it.matrixWorld);else z.matrix.copy(st.matrixWorld),z.matrix.invert(),z.matrix.multiply(it.matrixWorld);if(z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(it.projectionMatrix),z.projectionMatrixInverse.copy(it.projectionMatrixInverse),z.isPerspectiveCamera)z.fov=Pa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1}this.getCamera=function(){return L},this.getFoveation=function(){if(p===null&&h===null)return;return o},this.setFoveation=function(z){if(o=z,p!==null)p.fixedFoveation=z;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=z},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(L)},this.getCameraTexture=function(z){return d[z]};let k=null;function H(z,it){if(c=it.getViewerPose(l||a),x=it,c!==null){let st=c.views;if(h!==null)t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v);let et=!1;if(st.length!==L.cameras.length)L.cameras.length=0,et=!0;for(let Mt=0;Mt<st.length;Mt++){let It=st[Mt],Y=null;if(h!==null)Y=h.getViewport(It);else{let vt=f.getViewSubImage(p,It);if(Y=vt.viewport,Mt===0)t.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(v)}let mt=S[Mt];if(mt===void 0)mt=new gn,mt.layers.enable(Mt),mt.viewport=new Ae,S[Mt]=mt;if(mt.matrix.fromArray(It.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(It.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Y.x,Y.y,Y.width,Y.height),Mt===0)L.matrix.copy(mt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);if(et===!0)L.cameras.push(mt)}let ot=i.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let Mt=f.getDepthInformation(st[0]);if(Mt&&Mt.isValid&&Mt.texture)y.init(Mt,i.renderState)}if(ot&&ot.includes("camera-access")&&m){t.state.unbindTexture(),f=n.getBinding();for(let Mt=0;Mt<st.length;Mt++){let It=st[Mt].camera;if(It){let Y=d[It];if(!Y)Y=new mo,d[It]=Y;let mt=f.getCameraImage(It);Y.sourceTexture=mt}}}}for(let st=0;st<_.length;st++){let et=A[st],ot=_[st];if(et!==null&&ot!==void 0)ot.update(et,it,l||a)}if(k)k(z,it);if(it.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:it});x=null}let V=new Kd;V.setAnimationLoop(H),this.setAnimationLoop=function(z){k=z},this.dispose=function(){}}}var xv=new Ee,ff=new be;ff.set(-1,0,0,0,1,0,0,0,1);function bv(t,e){function n(d,u){if(d.matrixAutoUpdate===!0)d.updateMatrix();u.value.copy(d.matrix)}function i(d,u){if(u.color.getRGB(d.fogColor.value,Rl(t)),u.isFog)d.fogNear.value=u.near,d.fogFar.value=u.far;else if(u.isFogExp2)d.fogDensity.value=u.density}function s(d,u,b,v,_){if(u.isNodeMaterial)u.uniformsNeedUpdate=!1;else if(u.isMeshBasicMaterial)a(d,u);else if(u.isMeshLambertMaterial){if(a(d,u),u.envMap)d.envMapIntensity.value=u.envMapIntensity}else if(u.isMeshToonMaterial)a(d,u),p(d,u);else if(u.isMeshPhongMaterial){if(a(d,u),f(d,u),u.envMap)d.envMapIntensity.value=u.envMapIntensity}else if(u.isMeshStandardMaterial){if(a(d,u),h(d,u),u.isMeshPhysicalMaterial)x(d,u,_)}else if(u.isMeshMatcapMaterial)a(d,u),m(d,u);else if(u.isMeshDepthMaterial)a(d,u);else if(u.isMeshDistanceMaterial)a(d,u),y(d,u);else if(u.isMeshNormalMaterial)a(d,u);else if(u.isLineBasicMaterial){if(r(d,u),u.isLineDashedMaterial)o(d,u)}else if(u.isPointsMaterial)l(d,u,b,v);else if(u.isSpriteMaterial)c(d,u);else if(u.isShadowMaterial)d.color.value.copy(u.color),d.opacity.value=u.opacity;else if(u.isShaderMaterial)u.uniformsNeedUpdate=!1}function a(d,u){if(d.opacity.value=u.opacity,u.color)d.diffuse.value.copy(u.color);if(u.emissive)d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity);if(u.map)d.map.value=u.map,n(u.map,d.mapTransform);if(u.alphaMap)d.alphaMap.value=u.alphaMap,n(u.alphaMap,d.alphaMapTransform);if(u.bumpMap){if(d.bumpMap.value=u.bumpMap,n(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===fn)d.bumpScale.value*=-1}if(u.normalMap){if(d.normalMap.value=u.normalMap,n(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===fn)d.normalScale.value.negate()}if(u.displacementMap)d.displacementMap.value=u.displacementMap,n(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias;if(u.emissiveMap)d.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,d.emissiveMapTransform);if(u.specularMap)d.specularMap.value=u.specularMap,n(u.specularMap,d.specularMapTransform);if(u.alphaTest>0)d.alphaTest.value=u.alphaTest;let b=e.get(u),{envMap:v,envMapRotation:_}=b;if(v){if(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)d.envMapRotation.value.premultiply(ff);d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio}if(u.lightMap)d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,d.lightMapTransform);if(u.aoMap)d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,d.aoMapTransform)}function r(d,u){if(d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map)d.map.value=u.map,n(u.map,d.mapTransform)}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,b,v){if(d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*b,d.scale.value=v*0.5,u.map)d.map.value=u.map,n(u.map,d.uvTransform);if(u.alphaMap)d.alphaMap.value=u.alphaMap,n(u.alphaMap,d.alphaMapTransform);if(u.alphaTest>0)d.alphaTest.value=u.alphaTest}function c(d,u){if(d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map)d.map.value=u.map,n(u.map,d.mapTransform);if(u.alphaMap)d.alphaMap.value=u.alphaMap,n(u.alphaMap,d.alphaMapTransform);if(u.alphaTest>0)d.alphaTest.value=u.alphaTest}function f(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,0.0001)}function p(d,u){if(u.gradientMap)d.gradientMap.value=u.gradientMap}function h(d,u){if(d.metalness.value=u.metalness,u.metalnessMap)d.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,d.metalnessMapTransform);if(d.roughness.value=u.roughness,u.roughnessMap)d.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,d.roughnessMapTransform);if(u.envMap)d.envMapIntensity.value=u.envMapIntensity}function x(d,u,b){if(d.ior.value=u.ior,u.diffuseRoughness>0){if(d.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap)d.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,d.diffuseRoughnessMapTransform)}if(u.sheen>0){if(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap)d.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,d.sheenColorMapTransform);if(u.sheenRoughnessMap)d.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,d.sheenRoughnessMapTransform)}if(u.clearcoat>0){if(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap)d.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,d.clearcoatMapTransform);if(u.clearcoatRoughnessMap)d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform);if(u.clearcoatNormalMap){if(d.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===fn)d.clearcoatNormalScale.value.negate()}}if(u.dispersion>0)d.dispersion.value=u.dispersion;if(u.retroreflectivity>0)d.retroreflectivity.value=u.retroreflectivity;if(u.iridescence>0){if(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap)d.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,d.iridescenceMapTransform);if(u.iridescenceThicknessMap)d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform)}if(u.transmission>0){if(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap)d.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,d.transmissionMapTransform);if(d.thickness.value=u.thickness,u.thicknessMap)d.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,d.thicknessMapTransform);d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)}if(u.anisotropy>0){if(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap)d.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,d.anisotropyMapTransform)}if(d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap)d.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,d.specularColorMapTransform);if(u.specularIntensityMap)d.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,d.specularIntensityMapTransform)}function m(d,u){if(u.matcap)d.matcap.value=u.matcap}function y(d,u){let b=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vv(t,e,n,i){let s={},a={};function r(b,v){let _=v.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,v){let _=s[b.id];if(_===void 0)m(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",d);let A=v.program;i.updateUBOMapping(b,A);let T=e.render.frame;if(a[b.id]!==T)c(b),a[b.id]=T}function l(b){let v=t.createBuffer(),{__size:_,usage:A}=b;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,_,A),t.bindBuffer(t.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],{uniforms:_,__cache:A}=b;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let T=0,g=_.length;T<g;T++){let M=_[T];if(Array.isArray(M))for(let w=0,N=M.length;w<N;w++)f(M[w],T,w,A);else f(M,T,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(b,v,_,A){if(h(b,v,_,A)===!0){let{__offset:T,value:g}=b;if(Array.isArray(g)){let M=0;for(let w=0;w<g.length;w++){let N=g[w],S=y(N,!0);p(N,b.__data,M),M+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,b.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,b.__data)}}function p(b,v,_){if(typeof b==="number"||typeof b==="boolean")v[_]=b;else if(b.isMatrix3)v[_]=b.elements[0],v[_+1]=b.elements[1],v[_+2]=b.elements[2],v[_+3]=0,v[_+4]=b.elements[3],v[_+5]=b.elements[4],v[_+6]=b.elements[5],v[_+7]=0,v[_+8]=b.elements[6],v[_+9]=b.elements[7],v[_+10]=b.elements[8],v[_+11]=0;else if(ArrayBuffer.isView(b))v.set(b.subarray(0,v.length-_),_);else b.toArray(v,_)}function h(b,v,_,A){let T=b.value,g=v+"_"+_;if(Array.isArray(T)){if(A[g]===void 0)A[g]=[];let M=A[g],w=!1;for(let N=0;N<T.length;N++)if(x(T[N],M,N)===!0)w=!0;return w}return x(T,A,g)}function x(b,v,_){if(v[_]===void 0){if(typeof b==="number"||typeof b==="boolean")v[_]=b;else if(ArrayBuffer.isView(b))v[_]=b.slice();else v[_]=b.clone();return!0}else{let A=v[_];if(typeof b==="number"||typeof b==="boolean"){if(A!==b)return v[_]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(b){let v=b.uniforms,_=0,A=16;for(let g=0,M=v.length;g<M;g++){let w=Array.isArray(v[g])?v[g]:[v[g]];for(let N=0,S=w.length;N<S;N++){let L=w[N],C=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(v[g])||Array.isArray(L.value),B=_;for(let E=0,D=C.length;E<D;E++){let F=C[E],k=y(F,P),H=_%A,V=H%k.boundary,z=H+V;if(_+=V,z!==0&&A-z<k.storage)_+=A-z;if(E===0)B=_;_+=k.storage}let I=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new I((_-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let T=_%A;if(T>0)_+=A-T;return b.__size=_,b.__cache={},this}function y(b,v){let _={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")_.boundary=4,_.storage=4;else if(b.isVector2)_.boundary=8,_.storage=8;else if(b.isVector3||b.isColor)_.boundary=16,_.storage=12;else if(b.isVector4)_.boundary=16,_.storage=16;else if(b.isMatrix3)_.boundary=16,_.storage=48;else if(b.isMatrix4)_.boundary=16,_.storage=64;else if(b.isTexture)de("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))_.boundary=16,_.storage=b.byteLength;else de("WebGLRenderer: Unsupported uniform value type.",b);if(v===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function d(b){let v=b.target;v.removeEventListener("dispose",d),t.deleteBuffer(s[v.id]),delete s[v.id],delete a[v.id]}function u(){for(let b in s)t.deleteBuffer(s[b]);s={},a={}}return{bind:r,update:o,dispose:u}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function yv(){if(ui===null)ui=new ci(_v,16,16,ls,kn),ui.name="DFG_LUT",ui.minFilter=xn,ui.magFilter=xn,ui.wrapS=rs,ui.wrapT=rs,ui.generateMipmaps=!1,ui.needsUpdate=!0;return ui}class Jl{constructor(t={}){let{canvas:e=hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=bn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let m=h,y=new Set([Oc,Uc,za]),d=new Set([bn,oi,ka,os,Nc,Fc]),u=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,A=null,T=[],g=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,S=null,L=null,C=null,P=null;this._outputColorSpace=Bi;let B=0,I=0,E=null,D=-1,F=null,k=new Ae,H=new Ae,V=null,z=new $t(0),it=0,{width:st,height:et}=e,ot=1,xt=null,Gt=null,Mt=new Ae(0,0,st,et),It=new Ae(0,0,st,et),Y=!1,mt=new es,vt=new ho,dt=!1,St=!1,Pt=new Ee,Ft=new J,Ut=new Ae,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Xt(){return E===null?ot:1}let W=n;function ce(U,j){return e.getContext(U,j)}let X,K,Q,ut,nt,yt,wt,O,R,q,at,ht,bt,gt,tt,ct,Tt,qt,G,ft,_t,Dt,Et;try{let U={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${vu}`);if(e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",jt,!1),W===null){if(W=ce("webgl2",U),W===null)if(ce("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(U){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),ue("WebGLRenderer: "+U.message),U}function At(){if(X=new Lx(W),X.init(),_t=new pv(W,X),K=new yx(W,X,t,_t),Q=new dv(W,X),K.reversedDepthBuffer&&p)Q.buffers.depth.setReversed(!0);L=W.createFramebuffer(),C=W.createFramebuffer(),P=W.createFramebuffer(),ut=new Fx(W),nt=new $b,yt=new fv(W,X,Q,nt,K,_t,ut),wt=new Ix(w),O=new Nm(W),Dt=new vx(W,O),R=new Dx(W,O,ut,Dt),q=new Ox(W,R,O,Dt,ut),qt=new Ux(W,K,yt),tt=new Mx(nt),at=new Zb(w,wt,X,K,Dt,tt),ht=new bv(w,nt),bt=new tv,gt=new rv(X),Tt=new bx(w,wt,Q,q,x,o),ct=new uv(w,q,K),Et=new vv(W,ut,K,Q),G=new _x(W,X,ut),ft=new Nx(W,X,ut),ut.programs=at.programs,w.capabilities=K,w.extensions=X,w.properties=nt,w.renderLists=bt,w.shadowMap=ct,w.state=Q,w.info=ut}if(m!==bn)M=new zx(m,e.width,e.height,r,i,s);let Ot=new df(w,W);this.xr=Ot,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let U=X.get("WEBGL_lose_context");if(U)U.loseContext()},this.forceContextRestore=function(){let U=X.get("WEBGL_lose_context");if(U)U.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(U){if(U===void 0||U===ot)return;ot=U,this.setSize(st,et,!1)},this.getSize=function(U){return U.set(st,et)},this.setSize=function(U,j,pt=!0){if(Ot.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}if(st=U,et=j,e.width=Math.floor(U*ot),e.height=Math.floor(j*ot),pt===!0)e.style.width=U+"px",e.style.height=j+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,U,j)},this.getDrawingBufferSize=function(U){return U.set(st*ot,et*ot).floor()},this.setDrawingBufferSize=function(U,j,pt){if(st=U,et=j,ot=pt,e.width=Math.floor(U*pt),e.height=Math.floor(j*pt),M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,U,j)},this.setEffects=function(U){if(m===bn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let j=0;j<U.length;j++)if(U[j].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(k)},this.getViewport=function(U){return U.copy(Mt)},this.setViewport=function(U,j,pt,rt){if(U.isVector4)Mt.set(U.x,U.y,U.z,U.w);else Mt.set(U,j,pt,rt);Q.viewport(k.copy(Mt).multiplyScalar(Xt()).round())},this.getScissor=function(U){return U.copy(It)},this.setScissor=function(U,j,pt,rt){if(U.isVector4)It.set(U.x,U.y,U.z,U.w);else It.set(U,j,pt,rt);Q.scissor(H.copy(It).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(U){Q.setScissorTest(Y=U)},this.setOpaqueSort=function(U){xt=U},this.setTransparentSort=function(U){Gt=U},this.getClearColor=function(U){return U.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(U=!0,j=!0,pt=!0){let rt=0;if(U){let lt=!1;if(E!==null){let zt=E.texture.format;lt=y.has(zt)}if(lt){let zt=E.texture.type,Kt=d.has(zt),Bt=Tt.getClearColor(),Vt=Tt.getClearAlpha(),{r:se,g:ge,b:Me}=Bt;if(Kt)u[0]=se,u[1]=ge,u[2]=Me,u[3]=Vt,W.clearBufferuiv(W.COLOR,0,u);else b[0]=se,b[1]=ge,b[2]=Me,b[3]=Vt,W.clearBufferiv(W.COLOR,0,b)}else rt|=W.COLOR_BUFFER_BIT}if(j)rt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(pt)rt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(rt!==0)W.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),S=U},this.dispose=function(){if(e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),M!==null)M.dispose();Tt.dispose(),bt.dispose(),gt.dispose(),yt.dispose(),nt.dispose(),wt.dispose(),q.dispose(),R.dispose(),Dt.dispose(),Et.dispose(),at.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ji),Ot.removeEventListener("sessionend",va),ni.stop()};function Ct(U){U.preventDefault(),Ml("WebGLRenderer: Context Lost."),N=!0}function le(){Ml("WebGLRenderer: Context Restored."),N=!1;let U=ut.autoReset,j=ct.enabled,pt=ct.autoUpdate,rt=ct.needsUpdate,lt=ct.type;At(),ut.autoReset=U,ct.enabled=j,ct.autoUpdate=pt,ct.needsUpdate=rt,ct.type=lt}function jt(U){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function kt(U){let j=U.target;j.removeEventListener("dispose",kt),he(j)}function he(U){De(U),nt.remove(U)}function De(U){let j=nt.get(U).programs;if(j!==void 0){if(j.forEach(function(pt){at.releaseProgram(pt)}),U.isShaderMaterial||U.isNodeMaterial)at.releaseShaderCache(U)}}this.renderBufferDirect=function(U,j,pt,rt,lt,zt){if(j===null)j=Nt;let Kt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Bt=Rp(U,j,pt,rt,lt);Q.setMaterial(rt,Kt);let Vt=pt.index,se=1;if(rt.wireframe===!0){if(Vt=R.getWireframeAttribute(pt),Vt===void 0)return;se=2}let ge=pt.drawRange,Me=pt.attributes.position,Zt=ge.start*se,ve=(ge.start+ge.count)*se;if(zt!==null)Zt=Math.max(Zt,zt.start*se),ve=Math.min(ve,(zt.start+zt.count)*se);if(Vt!==null)Zt=Math.max(Zt,0),ve=Math.min(ve,Vt.count);else if(Me!==void 0&&Me!==null)Zt=Math.max(Zt,0),ve=Math.min(ve,Me.count);let Ve=ve-Zt;if(Ve<0||Ve===1/0)return;Dt.setup(lt,rt,Bt,pt,Vt);let ze,Oe=G;if(Vt!==null)ze=O.get(Vt),Oe=ft,Oe.setIndex(ze);if(lt.isMesh)if(rt.wireframe===!0)Q.setLineWidth(rt.wireframeLinewidth*Xt()),Oe.setMode(W.LINES);else Oe.setMode(W.TRIANGLES);else if(lt.isLine){let ln=rt.linewidth;if(ln===void 0)ln=1;if(Q.setLineWidth(ln*Xt()),lt.isLineSegments)Oe.setMode(W.LINES);else if(lt.isLineLoop)Oe.setMode(W.LINE_LOOP);else Oe.setMode(W.LINE_STRIP)}else if(lt.isPoints)Oe.setMode(W.POINTS);else if(lt.isSprite)Oe.setMode(W.TRIANGLES);if(lt.isBatchedMesh)if(!X.get("WEBGL_multi_draw")){let{_multiDrawStarts:ln,_multiDrawCounts:Yt,_multiDrawCount:mn}=lt,Pe=Vt?O.get(Vt).bytesPerElement:1,Ki=nt.get(rt).currentProgram.getUniforms();for(let hn=0;hn<mn;hn++)Ki.setValue(W,"_gl_DrawID",hn),Oe.render(ln[hn]/Pe,Yt[hn])}else Oe.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else if(lt.isInstancedMesh)Oe.renderInstances(Zt,Ve,lt.count);else if(pt.isInstancedBufferGeometry){let ln=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Yt=Math.min(pt.instanceCount,ln);Oe.renderInstances(Zt,Ve,Yt)}else Oe.render(Zt,Ve)};function rn(U,j,pt,rt){if(S!==null&&U.isNodeMaterial)S.setObject(rt,U);if(dt===!0)tt.setState(U,pt,!1);if(U.transparent===!0&&U.side===Fe&&U.forceSinglePass===!1)U.side=fn,U.needsUpdate=!0,_a(U,j,rt),U.side=Js,U.needsUpdate=!0,_a(U,j,rt),U.side=Fe;else _a(U,j,rt)}this.compile=function(U,j,pt=null){if(pt===null)pt=U;if(S!==null)S.renderStart(U,j,pt);if(A=gt.get(pt),A.init(j),g.push(A),pt.traverseVisible(function(lt){if(lt.isLight&&lt.layers.test(j.layers)){if(A.pushLight(lt),lt.castShadow)A.pushShadow(lt)}}),U!==pt)U.traverseVisible(function(lt){if(lt.isLight&&lt.layers.test(j.layers)){if(A.pushLight(lt),lt.castShadow)A.pushShadow(lt)}});if(A.setupLights(),S!==null)S.updateLights(A.state.lightsArray);if(St=this.localClippingEnabled,dt=tt.init(this.clippingPlanes,St),dt===!0)tt.setGlobalState(this.clippingPlanes,j);if(S!==null)ct.render(A.state.shadowsArray,pt,j);let rt=new Set;if(U.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let zt=lt.material;if(zt)if(Array.isArray(zt))for(let Kt=0;Kt<zt.length;Kt++){let Bt=zt[Kt];rn(Bt,pt,j,lt),rt.add(Bt)}else rn(zt,pt,j,lt),rt.add(zt)}),A=g.pop(),S!==null)S.renderEnd();return rt},this.compileAsync=function(U,j,pt=null){let rt=this.compile(U,j,pt);return new Promise((lt)=>{function zt(){if(rt.forEach(function(Kt){let Vt=nt.get(Kt).currentProgram;if(Vt===void 0||Vt.isReady())rt.delete(Kt)}),rt.size===0){lt(U);return}setTimeout(zt,10)}if(X.get("KHR_parallel_shader_compile")!==null)zt();else setTimeout(zt,10)})};let ei=null;function Xi(U){if(ei)ei(U)}function ji(){ni.stop()}function va(){ni.start()}let ni=new Kd;if(ni.setAnimationLoop(Xi),typeof self<"u")ni.setContext(self);this.setAnimationLoop=function(U){ei=U,Ot.setAnimationLoop(U),U===null?ni.stop():ni.start()},Ot.addEventListener("sessionstart",ji),Ot.addEventListener("sessionend",va),this.render=function(U,j){if(j!==void 0&&j.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(S!==null)S.renderStart(U,j);let pt=Ot.enabled===!0&&Ot.isPresenting===!0,rt=M!==null&&(E===null||pt)&&M.begin(w,E);if(U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(Ot.enabled===!0&&Ot.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Ot.cameraAutoUpdate===!0)Ot.updateCamera(j);j=Ot.getCamera()}if(U.isScene===!0)U.onBeforeRender(w,U,j,E);if(A=gt.get(U,g.length),A.init(j),A.state.textureUnits=yt.getTextureUnits(),g.push(A),Pt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera)vt.setFromArrayCamera(j);else mt.setFromProjectionMatrix(Pt,yl,j.reversedDepth);if(St=this.localClippingEnabled,dt=tt.init(this.clippingPlanes,St),_=bt.get(U,T.length),_.init(),T.push(_),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let Kt=w.xr.getDepthSensingMesh();if(Kt!==null)Is(Kt,j,-1/0,w.sortObjects)}if(Is(U,j,0,w.sortObjects),_.finish(),S!==null)S.updateLights(A.state.lightsArray);if(w.sortObjects===!0)_.sort(xt,Gt);if(Jt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Jt)Tt.addToRenderList(_,U);if(this.info.autoReset===!0)this.info.reset();if(dt===!0)tt.beginShadows();let lt=A.state.shadowsArray;if(ct.render(lt,U,j),dt===!0)tt.endShadows();if((rt&&M.hasRenderPass())===!1){let Kt=_.opaque,Bt=_.transmissive;if(A.setupLights(),j.isArrayCamera){let Vt=j.cameras;if(Bt.length>0)for(let se=0,ge=Vt.length;se<ge;se++){let Me=Vt[se];Ah(Kt,Bt,U,Me)}if(Jt)Tt.render(U);for(let se=0,ge=Vt.length;se<ge;se++){let Me=Vt[se];Th(_,U,Me,Me.viewport)}}else{if(Bt.length>0)Ah(Kt,Bt,U,j);if(Jt)Tt.render(U);Th(_,U,j)}}if(E!==null&&I===0)yt.updateMultisampleRenderTarget(E),yt.updateRenderTargetMipmap(E);if(rt)M.end(w);if(U.isScene===!0)U.onAfterRender(w,U,j);if(Dt.resetDefaultState(),D=-1,F=null,g.pop(),g.length>0){if(A=g[g.length-1],yt.setTextureUnits(A.state.textureUnits),dt===!0)tt.setGlobalState(w.clippingPlanes,A.state.camera)}else A=null;if(T.pop(),T.length>0)_=T[T.length-1];else _=null;if(S!==null)S.renderEnd()};function Is(U,j,pt,rt){if(U.visible===!1)return;if(U.layers.test(j.layers)){if(U.isGroup)pt=U.renderOrder;else if(U.isLOD){if(U.autoUpdate===!0)U.update(j)}else if(U.isLight){if(A.pushLight(U),U.castShadow)A.pushShadow(U)}else if(U.isSprite){let Kt=j.isArrayCamera?vt:mt;if(!U.frustumCulled||U.intersectsFrustum(Kt)){if(rt)Ut.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Pt);let Bt=q.update(U),Vt=U.material;if(Vt.visible)_.push(U,Bt,Vt,pt,Ut.z,null,j)}}else if(U.isMesh||U.isLine||U.isPoints){let Kt=j.isArrayCamera?vt:mt;if(!U.frustumCulled||U.intersectsFrustum(Kt)){let Bt=q.update(U),Vt=U.material;if(rt){if(U.boundingSphere!==void 0){if(U.boundingSphere===null)U.computeBoundingSphere();Ut.copy(U.boundingSphere.center)}else{if(Bt.boundingSphere===null)Bt.computeBoundingSphere();Ut.copy(Bt.boundingSphere.center)}Ut.applyMatrix4(U.matrixWorld).applyMatrix4(Pt)}if(Array.isArray(Vt)){let se=Bt.groups;for(let ge=0,Me=se.length;ge<Me;ge++){let Zt=se[ge],ve=Vt[Zt.materialIndex];if(ve&&ve.visible)_.push(U,Bt,ve,pt,Ut.z,Zt,j)}}else if(Vt.visible)_.push(U,Bt,Vt,pt,Ut.z,null,j)}}}let zt=U.children;for(let Kt=0,Bt=zt.length;Kt<Bt;Kt++)Is(zt[Kt],j,pt,rt)}function Th(U,j,pt,rt){let{opaque:lt,transmissive:zt,transparent:Kt}=U;if(A.setupLightsView(pt),dt===!0)tt.setGlobalState(w.clippingPlanes,pt);if(rt)Q.viewport(k.copy(rt));if(lt.length>0)gr(lt,j,pt);if(zt.length>0)gr(zt,j,pt);if(Kt.length>0)gr(Kt,j,pt);Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ah(U,j,pt,rt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[rt.id]===void 0){let Zt=X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[rt.id]=new vn(1,1,{generateMipmaps:!0,type:Zt?kn:bn,minFilter:Jn,samples:Math.max(4,K.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let zt=A.state.transmissionRenderTarget[rt.id],Kt=rt.viewport||k;zt.setSize(Kt.z*w.transmissionResolutionScale,Kt.w*w.transmissionResolutionScale);let Bt=w.getRenderTarget(),Vt=w.getActiveCubeFace(),se=w.getActiveMipmapLevel();if(w.setRenderTarget(zt),w.getClearColor(z),it=w.getClearAlpha(),it<1)w.setClearColor(16777215,0.5);if(w.clear(),Jt)Tt.render(pt);let ge=w.toneMapping;w.toneMapping=Un;let Me=rt.viewport;if(rt.viewport!==void 0)rt.viewport=void 0;if(A.setupLightsView(rt),dt===!0)tt.setGlobalState(w.clippingPlanes,rt);if(gr(U,pt,rt),yt.updateMultisampleRenderTarget(zt),yt.updateRenderTargetMipmap(zt),X.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ve=0,Ve=j.length;ve<Ve;ve++){let ze=j[ve],{object:Oe,geometry:ln,material:Yt,group:mn}=ze;if(Yt.side===Fe&&Oe.layers.test(rt.layers)){let Pe=Yt.side;Yt.side=fn,Yt.needsUpdate=!0,Rh(Oe,pt,rt,ln,Yt,mn),Yt.side=Pe,Yt.needsUpdate=!0,Zt=!0}}if(Zt===!0)yt.updateMultisampleRenderTarget(zt),yt.updateRenderTargetMipmap(zt)}if(w.setRenderTarget(Bt,Vt,se),w.setClearColor(z,it),Me!==void 0)rt.viewport=Me;w.toneMapping=ge}function gr(U,j,pt){let rt=j.isScene===!0?j.overrideMaterial:null;for(let lt=0,zt=U.length;lt<zt;lt++){let Kt=U[lt],{object:Bt,geometry:Vt,group:se}=Kt,ge=Kt.material;if(ge.allowOverride===!0&&rt!==null)ge=rt;if(Bt.layers.test(pt.layers))Rh(Bt,j,pt,Vt,ge,se)}}function Rh(U,j,pt,rt,lt,zt){if(S!==null&&lt.isNodeMaterial)S.setObject(U,lt);if(U.onBeforeRender(w,j,pt,rt,lt,zt),U.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),lt.onBeforeRender(w,j,pt,rt,U,zt),lt.transparent===!0&&lt.side===Fe&&lt.forceSinglePass===!1)lt.side=fn,lt.needsUpdate=!0,w.renderBufferDirect(pt,j,rt,lt,U,zt),lt.side=Js,lt.needsUpdate=!0,w.renderBufferDirect(pt,j,rt,lt,U,zt),lt.side=Fe;else w.renderBufferDirect(pt,j,rt,lt,U,zt);U.onAfterRender(w,j,pt,rt,lt,zt)}function Ch(U){let j=0;for(let pt of U)if(pt.texture!==null)j++;return j}function _a(U,j,pt){if(j.isScene!==!0)j=Nt;let rt=nt.get(U),lt=A.state.lights,zt=A.state.shadowsArray,Kt=lt.state.version,Bt=at.getParameters(U,lt.state,zt,j,pt,A.state.lightProbeGridArray),Vt=at.getProgramCacheKey(Bt),se=rt.programs;rt.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?j.environment:null,rt.fog=j.fog;let ge=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;if(rt.envMap=wt.get(U.envMap||rt.environment,ge),rt.envMapRotation=rt.environment!==null&&U.envMap===null?j.environmentRotation:U.envMapRotation,se===void 0)U.addEventListener("dispose",kt),se=new Map,rt.programs=se,rt.programVariants=new Map;let Me=se.get(Vt);if(Me!==void 0){if(rt.currentProgram===Me&&rt.lightsStateVersion===Kt)return Ih(U,Bt),Me}else{if(Bt.uniforms=at.getUniforms(U),S!==null&&U.isNodeMaterial)S.build(U,pt,Bt);U.onBeforeCompile(Bt,w),Me=at.acquireProgram(Bt,Vt),se.set(Vt,Me),rt.uniforms=Bt.uniforms}let Zt=rt.uniforms;if(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)Zt.clippingPlanes=tt.uniform;if(Ih(U,Bt),rt.needsLights=Pp(U),rt.lightsStateVersion=Kt,rt.needsLights)Zt.ambientLightColor.value=lt.state.ambient,Zt.sunLights.value=lt.state.sun,Zt.sunLightShadows.value=lt.state.sunShadow,Zt.directionalLights.value=lt.state.directional,Zt.directionalLightShadows.value=lt.state.directionalShadow,Zt.spotLights.value=lt.state.spot,Zt.spotLightShadows.value=lt.state.spotShadow,Zt.rectAreaLights.value=lt.state.rectArea,Zt.ltc_1.value=lt.state.rectAreaLTC1,Zt.ltc_2.value=lt.state.rectAreaLTC2,Zt.pointLights.value=lt.state.point,Zt.pointLightShadows.value=lt.state.pointShadow,Zt.hemisphereLights.value=lt.state.hemi,Zt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Zt.sunShadowCascade.value=lt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=lt.state.spotLightMatrix,Zt.spotLightMap.value=lt.state.spotLightMap,Zt.pointShadowMatrix.value=lt.state.pointShadowMatrix;return rt.numLightProbeGrids=Ch(A.state.lightProbeGridArray),rt.currentProgram=Me,rt.uniformsList=null,Me}function Ap(U,j,pt,rt,lt){let zt=nt.get(U),Kt=zt.currentProgram.id+","+rt+","+lt,Bt=zt.programVariants.get(Kt);if(Bt===void 0)Bt=_a(U,j,pt),zt.programVariants.set(Kt,Bt);else zt.currentProgram=Bt,zt.uniformsList=null,zt.outputColorSpace=rt,zt.toneMapping=lt;return Bt}function Ph(U){if(U.uniformsList===null){let j=U.currentProgram.getUniforms();U.uniformsList=$a.seqWithValue(j.seq,U.uniforms)}return U.uniformsList}function Ih(U,j){let pt=nt.get(U);pt.outputColorSpace=j.outputColorSpace,pt.batching=j.batching,pt.batchingColor=j.batchingColor,pt.instancing=j.instancing,pt.instancingColor=j.instancingColor,pt.instancingMorph=j.instancingMorph,pt.skinning=j.skinning,pt.morphTargets=j.morphTargets,pt.morphNormals=j.morphNormals,pt.morphColors=j.morphColors,pt.morphTargetsCount=j.morphTargetsCount,pt.numClippingPlanes=j.numClippingPlanes,pt.numIntersection=j.numClipIntersection,pt.vertexAlphas=j.vertexAlphas,pt.vertexTangents=j.vertexTangents,pt.toneMapping=j.toneMapping}function Rp(U,j,pt,rt,lt){if(j.isScene!==!0)j=Nt;yt.resetTextureUnits();let zt=j.fog,Kt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?j.environment:null,Bt=E===null?w.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Se.workingColorSpace,Vt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,se=wt.get(rt.envMap||Kt,Vt),ge=rt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Me=!!pt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Zt=!!pt.morphAttributes.position,ve=!!pt.morphAttributes.normal,Ve=!!pt.morphAttributes.color,ze=Un;if(rt.toneMapped){if(E===null||E.isXRRenderTarget===!0)ze=w.toneMapping}let Oe=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,ln=Oe!==void 0?Oe.length:0,Yt=nt.get(rt),mn=A.state.lights;if(dt===!0){if(St===!0||U!==F){let Be=U===F&&rt.id===D;tt.setState(rt,U,Be)}}let Pe=!1,Ki=!1;if(rt.version===Yt.__version){if(Yt.needsLights&&Yt.lightsStateVersion!==mn.state.version)Pe=!0;else if(lt.isBatchedMesh&&Yt.batching===!1)Pe=!0;else if(!lt.isBatchedMesh&&Yt.batching===!0)Pe=!0;else if(lt.isBatchedMesh&&Yt.batchingColor===!0&&lt._colorsTexture===null)Pe=!0;else if(lt.isBatchedMesh&&Yt.batchingColor===!1&&lt._colorsTexture!==null)Pe=!0;else if(lt.isInstancedMesh&&Yt.instancing===!1)Pe=!0;else if(!lt.isInstancedMesh&&Yt.instancing===!0)Pe=!0;else if(lt.isSkinnedMesh&&Yt.skinning===!1)Pe=!0;else if(!lt.isSkinnedMesh&&Yt.skinning===!0)Pe=!0;else if(lt.isInstancedMesh&&Yt.instancingColor===!0&&lt.instanceColor===null)Pe=!0;else if(lt.isInstancedMesh&&Yt.instancingColor===!1&&lt.instanceColor!==null)Pe=!0;else if(lt.isInstancedMesh&&Yt.instancingMorph===!0&&lt.morphTexture===null)Pe=!0;else if(lt.isInstancedMesh&&Yt.instancingMorph===!1&&lt.morphTexture!==null)Pe=!0;else if(Yt.envMap!==se)Pe=!0;else if(rt.fog===!0&&Yt.fog!==zt)Pe=!0;else if(Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==tt.numPlanes||Yt.numIntersection!==tt.numIntersection))Pe=!0;else if(Yt.vertexAlphas!==ge)Pe=!0;else if(Yt.vertexTangents!==Me)Pe=!0;else if(Yt.morphTargets!==Zt)Pe=!0;else if(Yt.morphNormals!==ve)Pe=!0;else if(Yt.morphColors!==Ve)Pe=!0;else if(Yt.morphTargetsCount!==ln)Pe=!0;else if(Yt.numLightProbeGrids!==Ch(A.state.lightProbeGridArray))Pe=!0;else if(Yt.outputColorSpace!==Bt||Yt.toneMapping!==ze)Ki=!0}else Pe=!0,Yt.__version=rt.version;let hn=Yt.currentProgram;if(Pe===!0||Ki===!0){if(hn=Ki===!0?Ap(rt,j,lt,Bt,ze):_a(rt,j,lt),S&&rt.isNodeMaterial)S.onUpdateProgram(rt,hn,Yt)}let xr=!1,Li=!1,Yi=!1,Te=hn.getUniforms(),sn=Yt.uniforms;if(Q.useProgram(hn.program))xr=!0,Li=!0,Yi=!0;if(rt.id!==D)D=rt.id,Li=!0;if(xr||F!==U){if(Q.buffers.depth.getReversed()&&U.reversedDepth!==!0)U._reversedDepth=!0,U.updateProjectionMatrix();Te.setValue(W,"projectionMatrix",U.projectionMatrix),Te.setValue(W,"viewMatrix",U.matrixWorldInverse);let Ze=Te.map.cameraPosition;if(Ze!==void 0)Ze.setValue(W,Ft.setFromMatrixPosition(U.matrixWorld));if(K.logarithmicDepthBuffer)Te.setValue(W,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2));if(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)Te.setValue(W,"isOrthographic",U.isOrthographicCamera===!0);if(F!==U)F=U,Li=!0,Yi=!0}if(Yt.needsLights){if(mn.state.sunShadowMap.length>0)Te.setValue(W,"sunShadowMap",mn.state.sunShadowMap,yt);if(mn.state.directionalShadowMap.length>0)Te.setValue(W,"directionalShadowMap",mn.state.directionalShadowMap,yt);if(mn.state.spotShadowMap.length>0)Te.setValue(W,"spotShadowMap",mn.state.spotShadowMap,yt);if(mn.state.pointShadowMap.length>0)Te.setValue(W,"pointShadowMap",mn.state.pointShadowMap,yt)}if(lt.isSkinnedMesh){Te.setOptional(W,lt,"bindMatrix"),Te.setOptional(W,lt,"bindMatrixInverse");let Be=lt.skeleton;if(Be){if(Be.boneTexture===null)Be.computeBoneTexture();Te.setValue(W,"boneTexture",Be.boneTexture,yt)}}if(lt.isBatchedMesh){if(Te.setOptional(W,lt,"batchingTexture"),Te.setValue(W,"batchingTexture",lt._matricesTexture,yt),Te.setOptional(W,lt,"batchingIdTexture"),Te.setValue(W,"batchingIdTexture",lt._indirectTexture,yt),Te.setOptional(W,lt,"batchingColorTexture"),lt._colorsTexture!==null)Te.setValue(W,"batchingColorTexture",lt._colorsTexture,yt)}let qn=pt.morphAttributes;if(qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)qt.update(lt,pt,hn);if(Li||Yt.receiveShadow!==lt.receiveShadow)Yt.receiveShadow=lt.receiveShadow,Te.setValue(W,"receiveShadow",lt.receiveShadow);if((rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&j.environment!==null)sn.envMapIntensity.value=j.environmentIntensity;if(sn.dfgLUT!==void 0)sn.dfgLUT.value=yv();if(Li){if(Te.setValue(W,"toneMappingExposure",w.toneMappingExposure),Yt.needsLights)Cp(sn,Yi);if(zt&&rt.fog===!0)ht.refreshFogUniforms(sn,zt);if(ht.refreshMaterialUniforms(sn,rt,ot,et,A.state.transmissionRenderTarget[U.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Be=v,Ze=0;for(let ii of A.state.lightProbeGridArray){if(ii.texture===null)continue;Be.textures[Ze]=ii.texture,Be.min[Ze]=ii.boundingBox.min,Be.max[Ze]=ii.boundingBox.max,Be.resolution[Ze]=ii.resolution,Be.intensity[Ze]=ii.intensity,Ze++}for(let ii in Be)Be[ii].length=Ze;sn.probesSH.value=Be.textures,sn.probesMin.value=Be.min,sn.probesMax.value=Be.max,sn.probesResolution.value=Be.resolution,sn.probesIntensity.value=Be.intensity}$a.upload(W,Ph(Yt),sn,yt)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0)$a.upload(W,Ph(Yt),sn,yt),rt.uniformsNeedUpdate=!1;if(rt.isSpriteMaterial)Te.setValue(W,"center",lt.center);if(Te.setValue(W,"modelViewMatrix",lt.modelViewMatrix),Te.setValue(W,"normalMatrix",lt.normalMatrix),Te.setValue(W,"modelMatrix",lt.matrixWorld),rt.uniformsGroups!==void 0){let Be=rt.uniformsGroups;for(let Ze=0,ii=Be.length;Ze<ii;Ze++){let Dh=Be[Ze];Et.update(Dh,hn),Et.bind(Dh,hn)}}return hn}function Cp(U,j){U.ambientLightColor.needsUpdate=j,U.sunLights.needsUpdate=j,U.sunLightShadows.needsUpdate=j,U.directionalLights.needsUpdate=j,U.directionalLightShadows.needsUpdate=j,U.pointLights.needsUpdate=j,U.pointLightShadows.needsUpdate=j,U.spotLights.needsUpdate=j,U.spotLightShadows.needsUpdate=j,U.rectAreaLights.needsUpdate=j,U.hemisphereLights.needsUpdate=j}function Pp(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,j,pt){let rt=nt.get(U);if(rt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1)rt.__useRenderToTexture=!1;nt.get(U.texture).__webglTexture=j,nt.get(U.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:pt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,j){let pt=nt.get(U);pt.__webglFramebuffer=j,pt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(U,j=0,pt=0){E=U,B=j,I=pt;let rt=null,lt=!1,zt=!1;if(U){let Bt=nt.get(U);if(Bt.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(W.FRAMEBUFFER,Bt.__webglFramebuffer),k.copy(U.viewport),H.copy(U.scissor),V=U.scissorTest,Q.viewport(k),Q.scissor(H),Q.setScissorTest(V),D=-1;return}else if(Bt.__webglFramebuffer===void 0)yt.setupRenderTarget(U);else if(Bt.__hasExternalTextures)yt.rebindTextures(U,nt.get(U.texture).__webglTexture,nt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ge=U.depthTexture;if(Bt.__boundDepthTexture!==ge){if(ge!==null&&nt.has(ge)&&(U.width!==ge.image.width||U.height!==ge.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(U)}}let Vt=U.texture;if(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)zt=!0;let se=nt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget){if(Array.isArray(se[j]))rt=se[j][pt];else rt=se[j];lt=!0}else if(U.samples>0&&yt.useMultisampledRTT(U)===!1)rt=nt.get(U).__webglMultisampledFramebuffer;else if(Array.isArray(se))rt=se[pt];else rt=se;k.copy(U.viewport),H.copy(U.scissor),V=U.scissorTest}else k.copy(Mt).multiplyScalar(ot).round(),H.copy(It).multiplyScalar(ot).round(),V=Y;if(pt!==0)rt=L;if(Q.bindFramebuffer(W.FRAMEBUFFER,rt))Q.drawBuffers(U,rt);if(Q.viewport(k),Q.scissor(H),Q.setScissorTest(V),lt){let Bt=nt.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+j,Bt.__webglTexture,pt)}else if(zt){let Bt=j;for(let Vt=0;Vt<U.textures.length;Vt++){let se=nt.get(U.textures[Vt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Vt,se.__webglTexture,pt,Bt)}}else if(U!==null&&pt!==0){let Bt=nt.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Bt.__webglTexture,pt)}D=-1};function Lh(U){let j=nt.get(U);if(j.__readFormat!==U.format||j.__readType!==U.type)j.__readFormat=U.format,j.__readType=U.type,j.__formatReadable=K.textureFormatReadable(U.format),j.__typeReadable=K.textureTypeReadable(U.type);return j}if(this.readRenderTargetPixels=function(U,j,pt,rt,lt,zt,Kt,Bt=0){if(!(U&&U.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=nt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Kt!==void 0)Vt=Vt[Kt];if(Array.isArray(Vt))Vt=Vt[0];if(Vt){let se=Q.getBoundFramebuffer(W.READ_FRAMEBUFFER);Q.bindFramebuffer(W.READ_FRAMEBUFFER,Vt);try{let ge=U.textures[Bt],{format:Me,type:Zt}=ge;if(U.textures.length>1)W.readBuffer(W.COLOR_ATTACHMENT0+Bt);let ve=Lh(ge);if(ve.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=U.width-rt&&(pt>=0&&pt<=U.height-lt))W.readPixels(j,pt,rt,lt,_t.convert(Me),_t.convert(Zt),zt)}finally{Q.bindFramebuffer(W.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(U,j,pt,rt,lt,zt,Kt,Bt=0){if(!(U&&U.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=nt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Kt!==void 0)Vt=Vt[Kt];if(Array.isArray(Vt))Vt=Vt[0];if(Vt)if(j>=0&&j<=U.width-rt&&(pt>=0&&pt<=U.height-lt)){let se=Q.getBoundFramebuffer(W.READ_FRAMEBUFFER);Q.bindFramebuffer(W.READ_FRAMEBUFFER,Vt);let ge=U.textures[Bt],{format:Me,type:Zt}=ge;if(U.textures.length>1)W.readBuffer(W.COLOR_ATTACHMENT0+Bt);let ve=Lh(ge);if(ve.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ve),W.bufferData(W.PIXEL_PACK_BUFFER,zt.byteLength,W.STREAM_READ),W.readPixels(j,pt,rt,lt,_t.convert(Me),_t.convert(Zt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Q.bindFramebuffer(W.READ_FRAMEBUFFER,se);let ze=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await dd(W,ze,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ve),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,zt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ve),W.deleteSync(ze),zt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,j=null,pt=0){let rt=Math.pow(2,-pt),lt=Math.floor(U.image.width*rt),zt=Math.floor(U.image.height*rt),Kt=j!==null?j.x:0,Bt=j!==null?j.y:0;yt.setTexture2D(U,0),Q.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,pt,0,0,Kt,Bt,lt,zt),Q.unbindTexture()},this.copyTextureToTexture=function(U,j,pt=null,rt=null,lt=0,zt=0){let Kt,Bt,Vt,se,ge,Me,Zt,ve,Ve,ze=U.isCompressedTexture?U.mipmaps[zt]:U.image;if(pt!==null)Kt=pt.max.x-pt.min.x,Bt=pt.max.y-pt.min.y,Vt=pt.isBox3?pt.max.z-pt.min.z:1,se=pt.min.x,ge=pt.min.y,Me=pt.isBox3?pt.min.z:0;else{let Te=Math.pow(2,-lt);if(Kt=Math.floor(U.width*Te),Bt=Math.floor(U.height*Te),U.isDataArrayTexture)Vt=ze.depth;else if(U.isData3DTexture)Vt=Math.floor(ze.depth*Te);else Vt=1;se=0,ge=0,Me=0}if(rt!==null)Zt=rt.x,ve=rt.y,Ve=rt.z;else Zt=0,ve=0,Ve=0;let Oe=_t.convert(j.format),ln=_t.convert(j.type),Yt;if(j.isData3DTexture)yt.setTexture3D(j,0),Yt=W.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)yt.setTexture2DArray(j,0),Yt=W.TEXTURE_2D_ARRAY;else yt.setTexture2D(j,0),Yt=W.TEXTURE_2D;Q.activeTexture(W.TEXTURE0),Q.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),Q.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Q.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment);let mn=Q.getParameter(W.UNPACK_ROW_LENGTH),Pe=Q.getParameter(W.UNPACK_IMAGE_HEIGHT),Ki=Q.getParameter(W.UNPACK_SKIP_PIXELS),hn=Q.getParameter(W.UNPACK_SKIP_ROWS),xr=Q.getParameter(W.UNPACK_SKIP_IMAGES);Q.pixelStorei(W.UNPACK_ROW_LENGTH,ze.width),Q.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ze.height),Q.pixelStorei(W.UNPACK_SKIP_PIXELS,se),Q.pixelStorei(W.UNPACK_SKIP_ROWS,ge),Q.pixelStorei(W.UNPACK_SKIP_IMAGES,Me);let Li=U.isDataArrayTexture||U.isData3DTexture,Yi=j.isDataArrayTexture||j.isData3DTexture;if(U.isDepthTexture){let Te=nt.get(U),sn=nt.get(j),qn=nt.get(Te.__renderTarget),Be=nt.get(sn.__renderTarget);Q.bindFramebuffer(W.READ_FRAMEBUFFER,qn.__webglFramebuffer),Q.bindFramebuffer(W.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ze=0;Ze<Vt;Ze++){if(Li)W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nt.get(U).__webglTexture,lt,Me+Ze),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nt.get(j).__webglTexture,zt,Ve+Ze);W.blitFramebuffer(se,ge,se+Kt,ge+Bt,Zt,ve,Zt+Kt,ve+Bt,W.DEPTH_BUFFER_BIT,W.NEAREST)}Q.bindFramebuffer(W.READ_FRAMEBUFFER,null),Q.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(lt!==0||U.isRenderTargetTexture||nt.has(U)){let Te=nt.get(U),sn=nt.get(j);Q.bindFramebuffer(W.READ_FRAMEBUFFER,C),Q.bindFramebuffer(W.DRAW_FRAMEBUFFER,P);for(let qn=0;qn<Vt;qn++){if(Li)W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Te.__webglTexture,lt,Me+qn);else W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Te.__webglTexture,lt);if(Yi)W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,sn.__webglTexture,zt,Ve+qn);else W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,sn.__webglTexture,zt);if(lt!==0)W.blitFramebuffer(se,ge,se+Kt,ge+Bt,Zt,ve,Zt+Kt,ve+Bt,W.COLOR_BUFFER_BIT,W.NEAREST);else if(Yi)W.copyTexSubImage3D(Yt,zt,Zt,ve,Ve+qn,se,ge,Kt,Bt);else W.copyTexSubImage2D(Yt,zt,Zt,ve,se,ge,Kt,Bt)}Q.bindFramebuffer(W.READ_FRAMEBUFFER,null),Q.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Yi)if(U.isDataTexture||U.isData3DTexture)W.texSubImage3D(Yt,zt,Zt,ve,Ve,Kt,Bt,Vt,Oe,ln,ze.data);else if(j.isCompressedArrayTexture)W.compressedTexSubImage3D(Yt,zt,Zt,ve,Ve,ze.width,ze.height,Vt,Oe,ze.data);else W.texSubImage3D(Yt,zt,Zt,ve,Ve,Kt,Bt,Vt,Oe,ln,ze);else if(U.isDataTexture)W.texSubImage2D(W.TEXTURE_2D,zt,Zt,ve,Kt,Bt,Oe,ln,ze.data);else if(U.isCompressedTexture)W.compressedTexSubImage2D(W.TEXTURE_2D,zt,Zt,ve,ze.width,ze.height,Oe,ze.data);else W.texSubImage2D(W.TEXTURE_2D,zt,Zt,ve,Kt,Bt,Oe,ln,ze);if(Q.pixelStorei(W.UNPACK_ROW_LENGTH,mn),Q.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Pe),Q.pixelStorei(W.UNPACK_SKIP_PIXELS,Ki),Q.pixelStorei(W.UNPACK_SKIP_ROWS,hn),Q.pixelStorei(W.UNPACK_SKIP_IMAGES,xr),zt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0)W.generateMipmap(Yt);Q.unbindTexture()},this.initRenderTarget=function(U){if(nt.get(U).__webglFramebuffer===void 0)yt.setupRenderTarget(U)},this.initTexture=function(U){if(U.isCubeTexture)yt.setTextureCube(U,0);else if(U.isData3DTexture)yt.setTexture3D(U,0);else if(U.isDataArrayTexture||U.isCompressedArrayTexture)yt.setTexture2DArray(U,0);else yt.setTexture2D(U,0);Q.unbindTexture()},this.resetState=function(){B=0,I=0,E=null,Q.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}var Z={},Lt=(t,e,n)=>Math.max(e,Math.min(n,t)),Ht=(t,e,n)=>t+(e-t)*n,_n=(t,e,n)=>{let i=Lt((n-t)/(e-t),0,1);return i*i*(3-2*i)},en=(t)=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function ne(t,e){let{NX:n,NZ:i,region:s}=Z.map,a=Z.H,r=Lt((t-s.x0)/(s.x1-s.x0)*(n-1),0,n-1.001),o=Lt((e-s.z0)/(s.z1-s.z0)*(i-1),0,i-1.001),l=r|0,c=o|0,f=r-l,p=o-c,h=c*n+l,x=a[h],m=a[h+1],y=a[h+n],d=a[h+n+1];return f+p<1?x+(m-x)*f+(y-x)*p:d+(y-d)*(1-f)+(m-d)*(1-p)}class we{constructor(t={}){this.p=[],this.n=[],this.c=[],this.i=[],this.x={},this.size=t;for(let e in t)this.x[e]=[];this.col=[1,1,1],this.cur={}}get count(){return this.p.length/3}v(t,e,n,i,s,a,r){this.p.push(t,e,n),this.n.push(i,s,a),this.c.push(this.col[0],this.col[1],this.col[2]);for(let o in this.size){let l=r&&r[o]||this.cur[o];for(let c=0;c<this.size[o];c++)this.x[o].push(l?l[c]:0)}return this.p.length/3-1}quad(t,e,n,i,s){let a=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],l=i[0]-t[0],c=i[1]-t[1],f=i[2]-t[2],p=r*f-o*c,h=o*l-a*f,x=a*c-r*l,m=Math.hypot(p,h,x)||1;p/=m,h/=m,x/=m;let y=this.count;return[t,e,n,i].forEach((d,u)=>this.v(d[0],d[1],d[2],p,h,x,s&&s[u])),this.i.push(y,y+1,y+2,y,y+2,y+3),this}tri(t,e,n,i){let s=e[0]-t[0],a=e[1]-t[1],r=e[2]-t[2],o=n[0]-t[0],l=n[1]-t[1],c=n[2]-t[2],f=a*c-r*l,p=r*o-s*c,h=s*l-a*o,x=Math.hypot(f,p,h)||1;f/=x,p/=x,h/=x;let m=this.count;return[t,e,n].forEach((y,d)=>this.v(y[0],y[1],y[2],f,p,h,i&&i[d])),this.i.push(m,m+1,m+2),this}box(t,e,n,i,s,a,r=0,o=!1){let l=Math.cos(r),c=Math.sin(r),f=(m,y,d)=>[t+m*l-y*c,e+d,n+m*c+y*l],p=i/2,h=a/2,x=[f(-p,-h,0),f(p,-h,0),f(p,h,0),f(-p,h,0),f(-p,-h,s),f(p,-h,s),f(p,h,s),f(-p,h,s)];if(this.quad(x[3],x[2],x[6],x[7]),this.quad(x[1],x[0],x[4],x[5]),this.quad(x[2],x[1],x[5],x[6]),this.quad(x[0],x[3],x[7],x[4]),this.quad(x[7],x[6],x[5],x[4]),o)this.quad(x[0],x[1],x[2],x[3]);return this}bar(t,e,n=0.05,i=n){let s=new J(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=new J(0,1,0);if(Math.abs(s.y)>0.95)a.set(1,0,0);let r=new J().crossVectors(s,a).normalize(),o=new J().crossVectors(r,s),l=(f,p,h,x)=>[f[0]+r.x*p*x+o.x*h*x,f[1]+r.y*p*x+o.y*h*x,f[2]+r.z*p*x+o.z*h*x],c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let f=0;f<4;f++){let[p,h]=c[f],[x,m]=c[(f+1)%4];this.quad(l(e,p,h,i),l(e,x,m,i),l(t,x,m,n),l(t,p,h,n))}return this}cyl(t,e,n,i,s,a=10,r=i,o=!0){let l=this.count;for(let c=0;c<=a;c++){let f=c/a*Math.PI*2,p=Math.cos(f),h=Math.sin(f);this.v(t+p*i,e,n+h*i,p,0,h),this.v(t+p*r,e+s,n+h*r,p,0,h)}for(let c=0;c<a;c++){let f=l+c*2;this.i.push(f,f+1,f+2,f+1,f+3,f+2)}if(o){let c=this.v(t,e+s,n,0,1,0),f=this.count;for(let p=0;p<=a;p++){let h=p/a*Math.PI*2;this.v(t+Math.cos(h)*r,e+s,n+Math.sin(h)*r,0,1,0)}for(let p=0;p<a;p++)this.i.push(c,f+p+1,f+p)}return this}geo(){let t=new Re;t.setAttribute("position",new re(this.p,3)),t.setAttribute("normal",new re(this.n,3)),t.setAttribute("color",new re(this.c,3));for(let e in this.size)t.setAttribute(e,new re(this.x[e],this.size[e]));return t.setIndex(this.count>65535?new ta(this.i,1):new Qs(this.i,1)),t.computeBoundingSphere(),t}}var bs=(t,e,n)=>{let i=(s)=>s<=0.04045?s/12.92:((s+0.055)/1.055)**2.4;return[i(t/255),i(e/255),i(n/255)]},In=(t)=>bs(t>>16&255,t>>8&255,t&255),vs=(t,e,n)=>{let i=!1;for(let s=0,a=n.length-1;s<n.length;a=s++)if(n[s][1]>e!==n[a][1]>e&&t<(n[a][0]-n[s][0])*(e-n[s][1])/(n[a][1]-n[s][1])+n[s][0])i=!i;return i},xe={uTime:{value:0},uNight:{value:0},uPhoto:{value:0},tLight:{value:null},uLR:{value:new Ae(0,0,1,1)},uCam:{value:new J}};function Ln(t,e,n,i={}){let s=document.createElement("canvas");s.width=t,s.height=e,n(s.getContext("2d"),t,e);let a=new Gi(s);return a.colorSpace=Bi,a.anisotropy=8,Object.assign(a,i),a}var Mv=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}`,Ye={uSun:{value:new J(0,1,0)},uZen:{value:new $t},uHor:{value:new $t},uGlow:{value:new $t},uSunC:{value:new $t},uCloud:{value:0.5},uStar:{value:0},uTime:xe.uTime,uDisk:{value:1},uGray:{value:0}},xf=new Sn({side:fn,depthWrite:!1,depthTest:!1,uniforms:Ye,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Mv+`
varying vec3 vD;uniform vec3 uSun,uZen,uHor,uGlow,uSunC;uniform float uCloud,uTime,uStar,uDisk,uGray;
void main(){vec3 d=normalize(vD);float y=max(d.y,0.);float mu=dot(d,uSun);
 vec3 c=mix(uHor,uZen,1.-exp(-y*3.6));c+=uGlow*(pow(max(mu,0.),6.)*.35+pow(max(mu,0.),48.)*.7)*exp(-y*1.6);
 if(d.y>.015){vec2 q=d.xz/(d.y+.12);vec2 w=vec2(uTime*.0025,uTime*.0012);float n=fbm(q*1.15+w+fbm(q*.6)*.9);float m=smoothstep(1.-uCloud*.62,1.12-uCloud*.36,n+.12);
  float n2=fbm(q*1.15+w+uSun.xz*.16+fbm(q*.6)*.9);float lit=clamp(.55+(n-n2)*2.6,0.,1.);vec3 cc=mix(uHor*.72+uZen*.18,uSunC*.92+uHor*.25,lit);cc+=uGlow*pow(max(mu,0.),10.)*.5;
  float ci=smoothstep(.5,.95,fbm(vec2(q.x*.5,q.y*2.1)+w*.5))*.28;c=mix(c,uSunC*.55+uHor*.5,ci*smoothstep(.02,.3,d.y));c=mix(c,cc,m*smoothstep(.015,.16,d.y)*.93);}
 if(uStar>0.&&d.y>0.){vec2 s=vec2(atan(d.z,d.x)*90.,d.y*140.);float r=h21(floor(s));float g=length(fract(s)-.5);c+=uStar*step(.985,r)*smoothstep(.22,.0,g)*(.4+.6*h21(floor(s)+7.))*smoothstep(0.,.3,d.y);}
 c+=uSunC*uDisk*smoothstep(.99985,.99995,mu)*18.;
 if(uGray>0.){float l=dot(c,vec3(.25,.65,.10));c=mix(c,l*vec3(1.03,1.,.97),uGray);}
 gl_FragColor=vec4(c,1.);}`}),ra=new pe(new Xa(1,48,32),xf);ra.frustumCulled=!1;ra.renderOrder=-10;var Je=new Ka(16777215,3);Je.castShadow=!0;Je.shadow.mapSize.set(4096,4096);Je.shadow.bias=-0.0004;Je.shadow.radius=2.2;var cn=new Ka(16777215,0);cn.castShadow=!0;cn.shadow.mapSize.set(4096,4096);cn.shadow.bias=-0.0006;cn.shadow.normalBias=1.1;cn.shadow.radius=1.3;cn.shadow.autoUpdate=!1;{let e=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;if(!e.test(me.lights_fragment_begin))console.error("light chunk changed");me.lights_fragment_begin=me.lights_fragment_begin.replace(e,`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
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
#endif`);let n="spotLight = spotLights[ i ];",i=me.lights_fragment_begin.indexOf(n),s=me.lights_fragment_begin.indexOf("RE_Direct( directLight",i);if(i<0||s<0)console.error("light chunk changed");else me.lights_fragment_begin=me.lights_fragment_begin.slice(0,s)+"if ( directLight.visible ) "+me.lights_fragment_begin.slice(s)}var Io=new xo(16777215,8947848,0),pf,mf,gf="",Ql=new hs,th=new pe(ra.geometry,xf);th.scale.setScalar(50);th.frustumCulled=!1;Ql.add(th);var eh=new pe(new fs(60,24).rotateX(-Math.PI/2),new $n({color:7829367}));eh.position.y=-1.2;Ql.add(eh);var Ue={hour:9.6,cloud:0.42,fogC:new $t,sunDir:new J,day:1},He=(t,e,n)=>new $t(t,e,n),Co=[[-14,He(0.007,0.012,0.03),He(0.04,0.042,0.058),He(0,0,0),He(0.02,0.03,0.06)],[-6,He(0.018,0.032,0.085),He(0.11,0.085,0.1),He(0.18,0.06,0.03),He(0.1,0.08,0.1)],[0,He(0.075,0.14,0.32),He(0.58,0.34,0.22),He(0.95,0.32,0.08),He(1,0.42,0.18)],[7,He(0.11,0.23,0.53),He(0.68,0.56,0.45),He(0.75,0.38,0.14),He(1.2,0.82,0.5)],[22,He(0.1,0.245,0.62),He(0.6,0.7,0.8),He(0.38,0.28,0.16),He(1.25,1.12,0.94)],[60,He(0.085,0.23,0.62),He(0.56,0.69,0.84),He(0.28,0.24,0.18),He(1.25,1.2,1.1)]];function nh(t,e,n,i=Ue.cloud){Ue.hour=n,Ue.cloud=i;let s=35.9*Math.PI/180,a=-4*Math.PI/180,r=(n-11.68)*15*Math.PI/180,o=Math.sin(s)*Math.sin(a)+Math.cos(s)*Math.cos(a)*Math.cos(r),l=-Math.cos(a)*Math.sin(r),c=Math.cos(s)*Math.sin(a)-Math.sin(s)*Math.cos(a)*Math.cos(r),f=Math.asin(o)*180/Math.PI;Ue.sunDir.set(l,o,-c).normalize(),Ue.el=f;let p=0;while(p<Co.length-2&&f>Co[p+1][0])p++;let h=Co[p],x=Co[p+1],m=Lt((f-h[0])/(x[0]-h[0]),0,1),y=(_)=>h[_].clone().lerp(x[_],m);Ye.uSun.value.copy(Ue.sunDir),Ye.uZen.value.copy(y(1)),Ye.uHor.value.copy(y(2)),Ye.uGlow.value.copy(y(3)),Ye.uSunC.value.copy(y(4)),Ye.uCloud.value=i;let d=i>0.7?(i-0.7)/0.3:0;if(d){let _=He(0.46,0.5,0.55).multiplyScalar(_n(-8,20,f));Ye.uZen.value.lerp(_,d*0.8),Ye.uHor.value.lerp(_.clone().multiplyScalar(1.25),d*0.7)}Ye.uStar.value=_n(-5,-11,f)*0.8;let u=_n(4,-5,f);xe.uNight.value=u,Ue.day=1-u;let b=_n(-1.5,9,f);if(Je.color.setRGB(1,Ht(0.55,0.955,_n(0,24,f)),Ht(0.26,0.87,_n(0,28,f))),Je.intensity=5*b*(1-d*0.72),f<-3)Ue.sunDir.set(-0.35,0.8,0.45).normalize(),Je.color.setRGB(0.55,0.68,1),Je.intensity=0.34*u;Io.color.copy(Ye.uZen.value).lerp(Ye.uHor.value,0.5),Io.groundColor.setRGB(0.2,0.19,0.17),Io.intensity=0.16+u*0.5;{let _=cn.shadow.camera;_.left=_.bottom=-2050,_.right=_.top=2050,_.near=10,_.far=5200,_.updateProjectionMatrix(),cn.target.position.set(90,0,55),cn.position.copy(cn.target.position).addScaledVector(Ue.sunDir,2600),cn.updateMatrixWorld(),cn.target.updateMatrixWorld(),cn.shadow.needsUpdate=!0}Ue.fogC.copy(Ye.uHor.value).lerp(Ye.uZen.value,0.06);let v=n.toFixed(2)+i.toFixed(2);if(v!==gf){gf=v,eh.material.color.setRGB(0.3,0.3,0.28).multiplyScalar(0.1+b*0.9),Ye.uDisk.value=0,Ye.uGray.value=0.52*(1-u),pf||=new ia(t);let _=pf.fromScene(Ql,0,0.1,100);Ye.uDisk.value=1,Ye.uGray.value=0,e.environment=_.texture,mf?.dispose(),mf=_,e.environmentIntensity=1.02}}function bf(t){t.add(ra,Je,Je.target,cn,cn.target,Io)}var Zl=new J,Po=new J,$l=new J;function vf(t,e){let n=Je.shadow.camera;if(e=Math.pow(1.18,Math.round(Math.log(e)/Math.log(1.18))),n.right!==e)n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=10,n.far=2600,n.updateProjectionMatrix(),Je.shadow.normalBias=e*0.0011;let i=e*2/Je.shadow.mapSize.x;Po.crossVectors(Je.up,Ue.sunDir).normalize(),$l.crossVectors(Ue.sunDir,Po);let s=Math.round(t.dot(Po)/i)*i,a=Math.round(t.dot($l)/i)*i,r=t.dot(Ue.sunDir);Zl.copy(Po).multiplyScalar(s).addScaledVector($l,a).addScaledVector(Ue.sunDir,r),Je.target.position.copy(Zl),Je.position.copy(Zl).addScaledVector(Ue.sunDir,1300),Je.target.updateMatrixWorld(),Je.updateMatrixWorld()}var Sv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ih=new pe(new Ri(2,2));ih.frustumCulled=!1;var _f=new hs;_f.add(ih);var wv=new na(-1,1,1,-1,0,1),Qa=(t,e)=>new Sn({vertexShader:Sv,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});class sh{constructor(t){this.r=t,this.samples=4,this.ao=!0;let e=(n={})=>new vn(4,4,{type:kn,...n});this.main=e({samples:this.samples}),this.main.depthTexture=new li(4,4,oi),this.aoA=new vn(4,4,{format:Rn}),this.aoB=this.aoA.clone(),this.bl=[0,1,2,3,4].map(()=>e()),this.bu=[0,1,2,3].map(()=>e()),this.mAO=Qa(`varying vec2 v;uniform sampler2D tD;uniform vec2 uPx;uniform vec4 uP;uniform mat4 uIP;
float lz(vec2 p){float d=texture2D(tD,p).r;float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 vp(vec2 p){float z=lz(p);return vec3((p*2.-1.)*uP.zw*z,-z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float d=texture2D(tD,v).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec3 P=vp(v);
 vec3 r=vp(v+vec2(uPx.x,0.))-P,l=P-vp(v-vec2(uPx.x,0.)),u=vp(v+vec2(0.,uPx.y))-P,b=P-vp(v-vec2(0.,uPx.y));
 vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
 float R=clamp(.5+(-P.z)*.022,.5,16.);float sr=R/(-P.z)/uP.w*.5;sr=clamp(sr,uPx.y*3.,.22);float ph=ign(gl_FragCoord.xy)*6.2831,s=0.;const int K=14;
 for(int i=0;i<K;i++){float t=(float(i)+.5)/float(K);float a=ph+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*sr*sqrt(t);o.x*=uP.w/uP.z;vec3 q=vp(v+o)-P;float L=length(q);s+=max(0.,dot(q,N)/(L+1e-4)-.09)*smoothstep(R*1.6,R*.35,L);}
 gl_FragColor=vec4(vec3(clamp(1.-s/float(K)*1.9,0.,1.)),1.);}`,{tD:{value:null},uPx:{value:new te},uP:{value:new Ae},uIP:{value:new Ee}}),this.mBlur=Qa(`varying vec2 v;uniform sampler2D tA,tD;uniform vec2 uPx;uniform vec4 uP;float lz(vec2 p){float z=texture2D(tD,p).r*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
void main(){float z=lz(v),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 o=(vec2(i,j)+.5)*uPx;float q=lz(v+o);float k=exp(-abs(q-z)/(z*.012+.05));s+=texture2D(tA,v+o).r*k;w+=k;}gl_FragColor=vec4(vec3(s/max(w,1e-3)),1.);}`,{tA:{value:null},tD:{value:null},uPx:{value:new te},uP:{value:new Ae}}),this.mDown=Qa(`varying vec2 v;uniform sampler2D tA;uniform vec2 uPx;uniform float uT;vec3 f(vec2 o){vec3 c=min(texture2D(tA,v+o*uPx).rgb,vec3(30.));if(uT>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uT,uT*2.2,l);}return c;}
void main(){gl_FragColor=vec4((f(vec2(-1,-1))+f(vec2(1,-1))+f(vec2(-1,1))+f(vec2(1,1))+f(vec2(0.))*2.)/6.,1.);}`,{tA:{value:null},uPx:{value:new te},uT:{value:0}}),this.mUp=Qa("varying vec2 v;uniform sampler2D tA,tB;uniform vec2 uPx;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tA,v+vec2(i,j)*uPx).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(c/16.+texture2D(tB,v).rgb,1.);}",{tA:{value:null},tB:{value:null},uPx:{value:new te}}),this.mFin=Qa(`varying vec2 v;uniform sampler2D tC,tD,tA,tB;uniform vec4 uP;uniform vec3 uFog,uCamP,uSun,uGlow;uniform mat4 uIV;uniform float uExp,uBloom,uHaze,uAO,uT;
float lz(float d){float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(tC,v).rgb;float d=texture2D(tD,v).r;
 if(d<.99999){float z=lz(d);vec3 q=vec3((v*2.-1.)*uP.zw*z,-z);float L=length(q);c*=mix(1.,texture2D(tA,v).r,uAO*smoothstep(4500.,1500.,L));vec3 D=mat3(uIV)*(q/L);
  float H=140.,y0=uCamP.y,y1=uCamP.y+D.y*L;float dy=(y1-y0)/H;float k=abs(dy)>.001?(exp(-max(y0,0.)/H)-exp(-max(y1,0.)/H))/dy:exp(-max(y0,0.)/H);float f=1.-exp(-L*uHaze*(k*.9+.16));vec3 fc=uFog+uGlow*pow(max(dot(D,uSun),0.),8.)*.35;c=mix(c,fc,clamp(f,0.,1.));}
 c+=texture2D(tB,v).rgb*uBloom;c=aces(c*uExp);c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.16);vec2 w=v-.5;c*=1.-dot(w,w)*.30;
 c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*913.+uT)-.5)/255.;gl_FragColor=vec4(c,1.);}`,{tC:{value:null},tD:{value:null},tA:{value:null},tB:{value:null},uP:{value:new Ae},uFog:{value:new $t},uGlow:Ye.uGlow,uSun:Ye.uSun,uCamP:{value:new J},uIV:{value:new Ee},uExp:{value:1},uBloom:{value:0.05},uHaze:{value:0.0002},uAO:{value:0.72},uT:{value:0}}),this.white=new ci(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e);let n=t>>1,i=e>>1;this.aoA.setSize(n,i),this.aoB.setSize(n,i),this.bl.forEach((s,a)=>s.setSize(Math.max(2,t>>a+1),Math.max(2,e>>a+1))),this.bu.forEach((s,a)=>s.setSize(Math.max(2,t>>a+1),Math.max(2,e>>a+1)))}pass(t,e){ih.material=t,this.r.setRenderTarget(e),this.r.render(_f,wv)}render(t,e){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(t,e);let i=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let s=Math.tan(e.fov*Math.PI/360),a=[e.near,e.far,s*e.aspect,s],r=this.main.depthTexture;if(this.ao){let c=this.mAO.uniforms;c.tD.value=r,c.uPx.value.set(1/this.w,1/this.h),c.uP.value.set(...a),this.pass(this.mAO,this.aoA);let f=this.mBlur.uniforms;f.tA.value=this.aoA.texture,f.tD.value=r,f.uPx.value.set(2/this.w,2/this.h),f.uP.value.set(...a),this.pass(this.mBlur,this.aoB)}let o=this.main;this.bl.forEach((c,f)=>{let p=this.mDown.uniforms;p.tA.value=o.texture,p.uPx.value.set(1/o.width,1/o.height),p.uT.value=f?0:Ht(1.6,0.55,xe.uNight.value),this.pass(this.mDown,c),o=c});for(let c=3;c>=0;c--){let f=this.mUp.uniforms;f.tA.value=o.texture,f.tB.value=this.bl[c].texture,f.uPx.value.set(1/o.width,1/o.height),this.pass(this.mUp,this.bu[c]),o=this.bu[c]}let l=this.mFin.uniforms;l.tC.value=this.main.texture,l.tD.value=r,l.tA.value=this.ao?this.aoB.texture:this.white,l.tB.value=o.texture,l.uP.value.set(...a),l.uFog.value.copy(Ue.fogC),l.uCamP.value.copy(e.position),l.uIV.value.copy(e.matrixWorld),l.uExp.value=Ht(1.04,2.1,xe.uNight.value)*(1+0.34*_n(16,2,Ue.el)*(1-xe.uNight.value)),l.uBloom.value=Ht(0.035,0.12,xe.uNight.value),l.uHaze.value=0.00021+Math.max(0,Ue.cloud-0.6)*0.0011,l.uT.value=xe.uTime.value%10,this.pass(this.mFin,null),n.shadowMap.autoUpdate=i}}var ah=`
float h21(vec2 p){p=mod(p,509.);p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;function yf(t,e){let{region:n,NX:i,NZ:s}=Z.map,a=Z.H,r=n.x1-n.x0,o=n.z1-n.z0,l=new We;t.add(l);let c=Z.trench,f=Array.from({length:13},(L,C)=>new te(...(c?c.pts[Math.min(C,c.cut)]:[1e6,1e6]).slice(0,2))),p=e.g.map((L,C)=>{let P=new ye({map:L,roughness:0.95,metalness:0});return P.customProgramCacheKey=()=>"ground"+C,P.onBeforeCompile=(B)=>{Object.assign(B.uniforms,{tPaint:{value:e.paint},tMask:{value:e.mask},uR:{value:new Ae(n.x0,n.z0,r,o)},uT:{value:f}},xe),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tPaint,tMask;uniform vec4 uR;uniform float uTime,uPhoto,uNight;float gWater,gRough,gRoad;vec2 gN;uniform vec2 uT[13];uniform sampler2D tLight;
`+ah).replace("#include <map_fragment>",`
${C===3&&c?`if(vW.x>380.&&vW.x<520.&&vW.z>630.&&vW.z<835.&&uPhoto<.5){for(int i=${c.from};i<12;i++){vec2 a=uT[i],e=uT[i+1]-a,w=vW.xz-a;float t=dot(w,e)/dot(e,e);if(t>=0.&&t<=1.&&abs(w.x*e.y-w.y*e.x)/length(e)<${(c.half+0.3).toFixed(2)})discard;}}`:""}
${C===0?"if(length((vW.xz-vec2(-620.5,-566.))/vec2(117.,114.))<1.&&uPhoto<.5)discard;":""}
vec2 q=vW.xz,guv=(q-uR.xy)/uR.zw;float dist=length(vViewPosition);vec3 b=texture2D(map,vMapUv).rgb;vec4 ms=texture2D(tMask,guv);
float sd=(ms.r*255.-128.)/127.*8.;gWater=smoothstep(.45,.6,ms.b)*(1.-uPhoto);b*=vec3(1.10,1.02,.86);float veg=ms.g;gRoad=smoothstep(-.25,.25,sd);
float nr=smoothstep(170.,20.,dist)*(1.-uPhoto),n2=smoothstep(45.,6.,dist)*(1.-uPhoto);
float a1=vn(q*1.7),a2=vn(q*9.),a3=vn(q*41.),a4=vn(q*.23);float lum=dot(b,vec3(.3,.59,.11));
{float l=dot(b,vec3(.3,.59,.11));float sat=(max(b.r,max(b.g,b.b))-min(b.r,min(b.g,b.b)))/max(l,.01);b=mix(b,l*vec3(1.02,1.,.965),gRoad*(1.-clamp(veg*1.6,0.,1.))*.8*smoothstep(1.,.35,sat));}
// 近くでは、写真に焼き込まれた影や車の色むらをならす
if(nr>0.){vec3 bl=texture2D(map,vMapUv,3.6).rgb;float l0=dot(b,vec3(.3,.59,.11)),l1=dot(bl,vec3(.3,.59,.11));float hard=(1.-smoothstep(.12,.40,veg))*(1.-gWater);float tone=clamp(mix(l0,l1,.65),.105,.42);tone=mix(.215,tone,.62);vec3 chroma=bl/max(l1,.02);chroma=mix(vec3(1.03,1.,.94),clamp(chroma,vec3(.8),vec3(1.25)),.22);b=mix(b,tone*chroma,hard*nr*(1.-gRoad*.35)*.88);
float gl=dot(b,vec3(.3,.59,.11));vec3 gc=clamp(mix(gl,l1,.4),.045,.22)*mix(vec3(.98,1.12,.42),vec3(1.22,1.05,.62),smoothstep(.02,.16,bl.r-bl.g*.86));b=mix(b,gc,smoothstep(.15,.45,veg)*(1.-gWater)*nr*.62);}
// 草地と土
float gr=clamp(veg*1.5,0.,1.)*(1.-gWater);vec3 gb=b*(.70+.36*a1+.42*a2*a3+.12*a4);gb=mix(gb,gb*vec3(1.08,1.05,.78),a4*.5);b=mix(b,gb,gr*nr);
// 舗装のざらつき・ひび・補修あと
float pv=(1.-gr)*(1.-gWater);float n3=smoothstep(26.,4.,dist)*(1.-uPhoto);float grain=.94+.10*a2;if(n3>0.){float g1=h21(floor(q*52.)),g2=h21(floor(q*23.)+3.);grain*=mix(1.,mix(.80,1.22,g1*.6+g2*.4),n3*gRoad);if(gRoad<.5&&sd<-.3){vec2 t=q*vec2(5.,10.);t.x+=.5*mod(floor(t.y),2.);vec2 e=abs(fract(t)-.5);float j=smoothstep(.43,.49,max(e.x,e.y));grain*=mix(1.,(.90+.2*h21(floor(t)))*(1.-.30*j),n3*.8);}}float patchy=.93+.12*vn(q*.45)+.05*a1;b=mix(b,b*grain*patchy,pv*max(nr*.75,n2));
if(gRoad>.01){
 // 道路端のコンクリート側溝
 float gut=smoothstep(.02,.10,sd)*smoothstep(.62,.50,sd);b=mix(b,vec3(.36,.355,.34)*(.85+.2*a2),gut*nr*(1.-gr)*.8);b*=1.-.35*smoothstep(.09,.0,abs(sd-.56))*nr*(1.-gr);}
// 白線：近くは線の形状（buildMarks）、遠くは同じ線を焼いた絵
float P=texture2D(tPaint,guv).r;b=mix(b,vec3(.70,.70,.68),clamp(P*1.25,0.,1.)*mix(.85,smoothstep(170.,420.,dist),1.-uPhoto)*(1.-gWater));
// 川と池
if(gWater>.001){vec3 wc=mix(vec3(.035,.055,.045),b*.55,.35);b=mix(b,wc,gWater);}
diffuseColor.rgb*=b;gRough=mix(mix(.96,.86,pv),.07,gWater);gN=vec2(0.);
if(gWater>.001){float e=.35;vec2 w=q*.55+vec2(uTime*.10,uTime*.07),w2=q*1.9-vec2(uTime*.16,-uTime*.12);float f0=vn(w)+.35*vn(w2);gN=vec2(vn(w+vec2(e,0.))+.35*vn(w2+vec2(e,0.))-f0,vn(w+vec2(0.,e))+.35*vn(w2+vec2(0.,e))-f0)*.20*gWater*smoothstep(900.,60.,dist);}
else{float s=n2*(.05+.16*gr);gN=vec2(vn(q*23.+vec2(.4,0.))-vn(q*23.),vn(q*23.+vec2(0.,.4))-vn(q*23.))*s*(gr>.3?1.:.5);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=(diffuseColor.rgb+.02)*texture2D(tLight,(vW.xz-uR.xy)/uR.zw).rgb*uNight*1.9;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(-gN.x,0.,-gN.y,0.)).xyz);")},P}),h=10,x=(i-1)/h,m=(s-1)/h,y=r/(i-1),d=o/(s-1),u=(L,C)=>{let P=a[C*i+Math.max(0,L-1)],B=a[C*i+Math.min(i-1,L+1)],I=a[Math.max(0,C-1)*i+L],E=a[Math.min(s-1,C+1)*i+L],D=(P-B)/(2*y),F=(I-E)/(2*d),k=Math.hypot(D,1,F);return[D/k,1/k,F/k]};for(let L=0;L<h;L++)for(let C=0;C<h;C++){let P=C*x,B=L*m,I=[],E=[],D=[],F=[],k=C<h/2?0:1,H=L<h/2?0:1,V=x+1;for(let st=0;st<=m;st++)for(let et=0;et<=x;et++){let ot=P+et,xt=B+st;I.push(n.x0+ot*y,a[xt*i+ot],n.z0+xt*d),E.push(...u(ot,xt)),D.push(ot/(i-1)*2-k,xt/(s-1)*2-H)}for(let st=0;st<m;st++)for(let et=0;et<x;et++){let ot=st*V+et;F.push(ot,ot+V,ot+1,ot+1,ot+V,ot+V+1)}let z=new Re;z.setAttribute("position",new re(I,3)),z.setAttribute("normal",new re(E,3)),z.setAttribute("uv",new re(D,2)),z.setIndex(F);let it=new pe(z,p[H*2+k]);it.receiveShadow=!0,it.matrixAutoUpdate=!1,l.add(it)}let b=Z.far,v=b.N,_=[],A=[],T=[],g=Z.farH;for(let L=0;L<v;L++)for(let C=0;C<v;C++){let P=b.x0+(b.x1-b.x0)*C/(v-1),B=b.z0+(b.z1-b.z0)*L/(v-1),I=P>n.x0-160&&P<n.x1+160&&B>n.z0-160&&B<n.z1+160;_.push(P,I?ne(P,B)-(P>n.x0&&P<n.x1&&B>n.z0&&B<n.z1?9:0.6):g[L*v+C]/100,B),A.push(C/(v-1),L/(v-1))}for(let L=0;L<v-1;L++)for(let C=0;C<v-1;C++){let P=L*v+C;T.push(P,P+v,P+1,P+1,P+v,P+v+1)}let M=new Re;M.setAttribute("position",new re(_,3)),M.setAttribute("uv",new re(A,2)),M.setIndex(T),M.computeVertexNormals();let w=new ye({map:e.far,roughness:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4});w.onBeforeCompile=(L)=>{Object.assign(L.uniforms,xe),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uNight;`+ah).replace("#include <emissivemap_fragment>","if(uNight>0.){float ds=length(vViewPosition),k=max(1.,ds/1500.);vec2 a=vW.xz/22.,c=floor(a),f=fract(a)-.5-(vec2(h21(c+3.),h21(c+8.))-.5)*.6;float town=smoothstep(.10,.30,dot(diffuseColor.rgb,vec3(.33)))*(.3+vn(vW.xz/260.));float on=step(1.-.42*town,h21(c));float px=length(fwidth(a));totalEmissiveRadiance+=mix(vec3(1.,.70,.40),vec3(.85,.92,1.),step(.7,h21(c+5.)))*on*smoothstep(.10+px,.02,length(f))*uNight*3.2*min(1.,.09/max(px,.01));}").replace("#include <map_fragment>",`if(vW.x>${(n.x0+1).toFixed(1)}&&vW.x<${(n.x1-1).toFixed(1)}&&vW.z>${(n.z0+1).toFixed(1)}&&vW.z<${(n.z1-1).toFixed(1)})discard;
#include <map_fragment>`)};let N=new pe(M,w);l.add(N);let S=new pe(new qa(6500,42000,48).rotateX(-Math.PI/2),new ye({color:6056536,roughness:1}));return S.position.y=-11,l.add(S),l}function Mf(t){let e=Z.marks,n=e.length/5,s=new Map,a=[0.66,0.66,0.64],r=[0.36,0.355,0.34],o=(f,p)=>{let h=Math.floor(f/300)+","+Math.floor(p/300),x=s.get(h);if(!x)s.set(h,x={x:(Math.floor(f/300)+0.5)*300,z:(Math.floor(p/300)+0.5)*300,p:[],n:[],c:[],i:[]});return x};for(let f=0;f<n;f++){let p=e[f*5]/20,h=e[f*5+1]/20,x=e[f*5+2]/20,m=e[f*5+3]/20,y=e[f*5+4]/100,d=Math.hypot(x-p,m-h);if(d<0.3)continue;let u=(x-p)/d,b=(m-h)/d,v=o((p+x)/2,(h+m)/2),_=Math.max(1,Math.ceil(d/3)),A=Math.abs(y)/2,T=y<0,g=T?0.15:0.022,M=(L,C,P,B,I,E,D)=>(v.p.push(L,C,P),v.n.push(B,I,E),v.c.push(...D),v.p.length/3-1),w=(L,C,P,B)=>v.i.push(L,C,P,L,P,B),N=T?r:a,S=null;for(let L=0;L<=_;L++){let C=d*L/_,P=p+u*C,B=h+b*C,I=P-b*A,E=B+u*A,D=P+b*A,F=B-u*A,k=ne(I,E),H=ne(D,F),V=[M(I,k+g,E,0,1,0,N),M(D,H+g,F,0,1,0,N)];if(T)V.push(M(I,k-0.05,E,-b,0,u,N),M(I,k+g,E,-b,0,u,N),M(D,H-0.05,F,b,0,-u,N),M(D,H+g,F,b,0,-u,N));if(S){if(w(S[0],V[0],V[1],S[1]),T)w(S[2],V[2],V[3],S[3]),w(V[4],S[4],S[5],V[5])}S=V}}let l=new ye({vertexColors:!0,roughness:0.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),c=[];l.onBeforeCompile=(f)=>{Object.assign(f.uniforms,xe),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;`+ah).replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;").replace("#include <color_fragment>",`#include <color_fragment>
float wr=vn(vW.xz*3.1)*.6+vn(vW.xz*17.)*.4;diffuseColor.rgb*=.72+.42*wr;`)};for(let f of s.values()){let p=new Re;p.setAttribute("position",new re(f.p,3)),p.setAttribute("normal",new re(f.n,3)),p.setAttribute("color",new re(f.c,3)),p.setIndex(f.i),p.computeBoundingSphere();let h=new pe(p,l);h.receiveShadow=!0,h.matrixAutoUpdate=!1,t.add(h),c.push([h,f.x,f.z])}return(f)=>{for(let[p,h,x]of c)p.visible=xe.uPhoto.value<0.5&&Math.hypot(f.position.x-h,f.position.y,f.position.z-x)<640}}function Sf(t){let e=Z.map.region,n=e.x1-e.x0,i=e.z1-e.z0,s=t?1024:2048,a=document.createElement("canvas");a.width=a.height=s;let r=a.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,s,s),r.globalCompositeOperation="lighter";let o=(m)=>(m-e.x0)/n*s,l=(m)=>(m-e.z0)/i*s,c=(m,y,d,[u,b,v],_)=>{let A=o(m),T=l(y),g=d/n*s,M=r.createRadialGradient(A,T,0,A,T,g);for(let[w,N]of[[0,1],[0.12,0.86],[0.3,0.46],[0.55,0.16],[0.8,0.04],[1,0]])M.addColorStop(w,`rgba(${u},${b},${v},${(N*_).toFixed(3)})`);r.fillStyle=M,r.fillRect(A-g,T-g,g*2,g*2)},f=[255,205,140],p=[225,236,255];for(let m of Z.lamps)c(m[0],m[2],m[4]>0.8?30:15,m[4]>0.8?f:p,m[4]>0.8?0.62:0.34);for(let m of Z.map.poi)if(/convenience|supermarket|restaurant|fast_food|cafe|fuel|car|clothes|mall|bank|pharmacy|chemist|doityourself|electronics/.test(m[3]||""))c(m[1],m[2],/convenience|fuel|supermarket/.test(m[3])?26:17,p,/convenience|fuel|supermarket/.test(m[3])?0.55:0.26);for(let[m,y,d,u]of[[258,455,46,0.5],[360,372,44,0.5],[300,470,40,0.5],[318,520,34,0.4],[-620,-440,60,0.4],[-500,-566,60,0.4],[-740,-566,60,0.4],[-620,-700,60,0.4]])c(m,y,d,p,u);((m,y,d,u,b,v,_)=>{for(let A=m;A<=d;A+=b)for(let T=y;T<=u;T+=b)if(!Z.hit(A,T))c(A,T,v,p,_)})(470,640,760,860,44,34,0.28);for(let m of Z.map.roads)if(/^motorway/.test(m.t)&&!m.b){let y=0;for(let d=1;d<m.p.length;d++){let u=m.p[d-1],b=m.p[d],v=Math.hypot(b[0]-u[0],b[1]-u[1]);if(y+=v,y>38)y=0,c(b[0],b[1],30,f,0.34)}}if(Z.tollB){let m=Z.tollB;for(let y of m.r)c(y[0],y[1],46,p,0.4);for(let y=0;y<m.r.length;y++){let d=m.r[y],u=m.r[(y+1)%m.r.length],b=Math.hypot(u[0]-d[0],u[1]-d[1]),v=Math.floor(b/16);for(let _=1;_<v;_++)c(Ht(d[0],u[0],_/v),Ht(d[1],u[1],_/v),30,p,0.5)}}let x=new Gi(a);return x.flipY=!1,x.colorSpace=Zn,x.anisotropy=4,xe.tLight.value=x,xe.uLR.value.set(e.x0,e.z0,n,i),a}var Lo=["住宅","共同住宅","店舗等併用住宅","作業所併用住宅","商業施設","商業系複合施設","業務施設","宿泊施設","文教厚生施設","官公庁施設","運輸倉庫施設","工場","供給処理施設","農林漁業用施設","用途不明"],rh={house:[[1,0,2,4,0,5,6,3],[1,0,2,1,0,5,3,0]],houseB:[[0,5,0,1,6,0,0,3],[0,1,0,5,0,0,3,0]],blank:[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]],aptS:[[7,8,7,7,8,7,7,8],[7,8,7,7,8,7,7,8]],aptN:[[9,9,9,9,9,9,9,9],[9,9,9,9,9,9,9,9]],aptE:[[10,10,11,10,10,10,11,10],[10,10,11,10,10,11,10,10]],shop:[[15,16,15,14,15,16,15,14],[14,12,14,14,12,14,12,14]],shopB:[[14,14,17,14,14,12,14,14],[14,14,14,12,14,14,14,14]],office:[[15,12,15,12,13,12,15,12],[12,12,12,12,12,12,12,12]],glass:[[13,13,13,13,13,13,13,13],[13,13,13,13,13,13,13,13]],factory:[[18,20,18,19,18,20,18,18],[18,19,18,18,19,18,18,18]],school:[[21,21,21,22,21,21,21,21],[21,21,21,21,21,21,21,22]],logi:[[20,20,14,20,20,20,14,20],[14,14,12,14,14,12,14,14]],mall:[[15,23,16,23,23,15,23,23],[23,23,23,23,23,23,23,23]],deck:[[24,24,24,24,24,24,24,24],[24,24,24,24,24,24,24,24]],sta:[[15,25,13,13,25,13,15,25],[26,25,26,26,25,26,26,26]],staP:[[25,25,25,25,25,25,25,25],[25,25,25,25,25,25,25,25]],green:[[27,27,27,27,27,27,27,27],[27,27,27,27,27,27,27,27]],panel:[[14,14,14,14,14,14,14,14],[14,14,14,14,14,14,14,14]],conc:[[22,22,22,22,22,22,22,22],[22,22,22,22,22,22,22,22]],hotel:[[15,15,14,15,13,15,14,15],[11,11,11,11,11,11,11,11]]},tr=Object.fromEntries(Object.keys(rh).map((t,e)=>[t,e])),Ev=[15328472,15789542,14274493,14998731,13617339,15987180,13220253,14341839,12037536,15524559,15260096,12567492,10129283,16118766,8091250,14075310],Tv=[15855593,15131094,14208445,15395044,13220003,14605528],Av=[15921904,15197663,14672612,16119025,13880770,12896459],Rv=[14672868,13620952,15132127,12832208,14211280,12175051,15329766],wf=[[62,64,70],[78,74,72],[96,92,90],[58,62,66],[104,84,74]];function Cv(t){let e=Object.keys(rh).length,n=new Uint8Array(16*e);Object.values(rh).forEach((a,r)=>{n.set(a[0],r*16),n.set(a[1],r*16+8)});let i=new ci(n,16,e,za,bn);i.internalFormat="R8UI",i.unpackAlignment=1,i.needsUpdate=!0;let s=new ye({vertexColors:!0,roughness:0.85});return s.onBeforeCompile=(a)=>{Object.assign(a.uniforms,{tF:{value:t.fac},tS:{value:i}},xe),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
float lit=step(h31(vec3(cell+5.,vS.y*13.)),vS.z);gE=gG*lit*uNight;gC=mix(vec3(1.,.72,.42),vec3(.95,.95,1.),step(.62,h31(vec3(cell.yx,vS.y*5.))));gC*=(.35+.9*dot(alb,vec3(.33)))*(.75+.5*(1.-f.y));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86,.07,gG);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gC*gE*1.5;if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vL-uLR.xy)/uLR.zw).rgb*uNight*1.5*exp(-max(vU.y-.6,0.)*.55);")},s}function Pv(){let t=new ye({vertexColors:!0,roughness:0.78});return t.onBeforeCompile=(e)=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aR;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
float fw=fwidth(vR.y)+fwidth(vR.x),k=smoothstep(.22,.03,fw);
if(vR.z<.5){float r=vR.y/.19,rw=floor(r);float e=smoothstep(.16,.0,fract(r));float j=smoothstep(.03,.0,abs(fract(vR.x/.45+hh(vec2(rw,1.))*3.)-.5)-.47+.03);diffuseColor.rgb*=mix(1.,(.9+.2*hh(vec2(rw,floor(vR.x/.45+hh(vec2(rw,1.))*3.))))*(1.-.38*e)*(1.-.12*j),k);}
else if(vR.z<1.5){float j=smoothstep(.07,.0,abs(fract(vR.x/.42)-.5)*.42);diffuseColor.rgb*=mix(1.,1.-.32*j+.14*smoothstep(.0,.05,abs(fract(vR.x/.42+.08)-.5)*.42)*0.,k);}
else if(vR.z<2.5){vec2 q=vec2(vR.x/.29,vR.y/.27);float w=.62+.38*abs(sin(q.x*3.14159));float e=smoothstep(.2,.0,fract(q.y));diffuseColor.rgb*=mix(.85,w*(1.-.35*e),k);}
else if(vR.z<3.5){vec2 q=vec2(vR.x/1.0,vR.y/1.6);vec2 g=abs(fract(q)-.5);float e=smoothstep(.475,.49,max(g.x,g.y));vec2 c=abs(fract(q*vec2(6.,10.))-.5);diffuseColor.rgb=mix(vec3(.012,.02,.05)*(1.+.8*smoothstep(.44,.5,max(c.x,c.y))),vec3(.35),e);}
else{float n=hh(floor(vR.xy*1.3))*.05+hh(floor(vR.xy*7.))*.04;diffuseColor.rgb*=.94+n;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vR.z>2.5&&vR.z<3.5?.12:vR.z>.5&&vR.z<1.5?.5:.82;")},t}var Iv=(t,e,n)=>(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);function Lv(t,e){let n=t.length,i=[];for(let s=0;s<n;s++){let a=t[(s+n-1)%n],r=t[s],o=t[(s+1)%n],l=r[0]-a[0],c=r[1]-a[1],f=o[0]-r[0],p=o[1]-r[1],h=Math.hypot(l,c)||1,x=Math.hypot(f,p)||1,m=[c/h,-l/h],y=[p/x,-f/x],d=m[0]+y[0],u=m[1]+y[1],b=d*d+u*u,v=b>0.2?2/b:1;i.push([r[0]+d*e*Math.min(v,1.6),r[1]+u*e*Math.min(v,1.6)])}return i}function Dv(t,e){let n=0,i=0;for(let g=0;g<t.length;g++){let M=t[g],w=t[(g+1)%t.length],N=w[0]-M[0],S=w[1]-M[1],L=Math.hypot(N,S),C=Math.atan2(S,N)*4;n+=L*Math.cos(C),i+=L*Math.sin(C)}let s=Math.atan2(i,n)/4,a=Math.cos(s),r=Math.sin(s),o=t.map((g)=>[g[0]*a+g[1]*r,-g[0]*r+g[1]*a]),l=1e9,c=-1e9,f=1e9,p=-1e9;for(let g of o)l=Math.min(l,g[0]),c=Math.max(c,g[0]),f=Math.min(f,g[1]),p=Math.max(p,g[1]);let h=c-l,x=p-f,m=[],y=(g,M,w,N)=>{let S=(g+M)/2,L=(w+N)/2;m.push({x:S*a-L*r,z:S*r+L*a,w:M-g,d:N-w,a:s,u0:g,u1:M,v0:w,v1:N})};if(e/(h*x)>0.9)return y(l,c,f,p),{R:m,cover:1};let d=Math.max(0.35,Math.max(h,x)/44),u=Math.ceil(h/d),b=Math.ceil(x/d),v=new Uint8Array(u*b);for(let g=0;g<b;g++)for(let M=0;M<u;M++)v[g*u+M]=vs(l+(M+0.5)*d,f+(g+0.5)*d,o)?1:0;let _=0,A=0;for(let g of v)_+=g;let T=v.slice();for(let g=0;g<3;g++){let M=new Int32Array(u+1),w=0,N=null;for(let B=0;B<b;B++){for(let E=0;E<u;E++)M[E]=v[B*u+E]?M[E]+1:0;let I=[];for(let E=0;E<=u;E++){let D=E<u?M[E]:0,F=E;while(I.length&&I.at(-1)[1]>=D){let[k,H]=I.pop(),V=H*(E-k);if(V>w)w=V,N=[k,E,B-H+1,B+1];F=k}I.push([F,D])}}if(!N||w<_*0.09||(N[1]-N[0])*d<1.8||(N[3]-N[2])*d<1.8)break;A+=w;for(let B=N[2];B<N[3];B++)for(let I=N[0];I<N[1];I++)v[B*u+I]=0;let[S,L,C,P]=N;if(g){let B=(F,k,H,V)=>{for(let z=H;z<V;z++)for(let it=F;it<k;it++)if(it<0||z<0||it>=u||z>=b||!T[z*u+it])return!1;return!0},I=m[0],E=Math.round((I.u1-I.u0)/2/d),D=Math.round((I.v1-I.v0)/2/d);if(l+S*d>=I.u1-d)for(let F=0;F<E&&B(S-1,S,C,P);F++)S--;else if(l+L*d<=I.u0+d)for(let F=0;F<E&&B(L,L+1,C,P);F++)L++;else if(f+C*d>=I.v1-d)for(let F=0;F<D&&B(S,L,C-1,C);F++)C--;else if(f+P*d<=I.v0+d)for(let F=0;F<D&&B(S,L,P,P+1);F++)P++}y(l+S*d,Math.min(c,l+L*d),f+C*d,Math.min(p,f+P*d))}return{R:m,cover:A/_}}function Ef(t,e,n){let i=Z.b,s=[],a=Cv(e),r=Pv(),o=new Map,c=new We;t.add(c),Z.wallMat=a,Z.roofMat=r;let f=(d,u)=>{let b=Math.floor(d/330)+","+Math.floor(u/330),v=o.get(b);if(!v)v={w:new we({aUv:2,aS:4}),r:new we({aR:3}),p:[new we({uv:2}),new we({uv:2}),new we({uv:2}),new we({uv:2})],ws:[],rs:[],ps:[[],[],[],[]]},o.set(b,v);return v},p=Z.map.region,h=Z.map.parkb||[];for(let d=0;d<i.length;d++){let u=i[d],b=u.r,v=b.length,_=0;u.cx=0,u.cz=0;for(let dt=0;dt<v;dt++){let St=b[dt],Pt=b[(dt+1)%v];_+=St[0]*Pt[1]-Pt[0]*St[1],u.cx+=St[0]/v,u.cz+=St[1]/v}_=Math.abs(_)/2,u.a=_,u.gy=u.g,u.top=u.g+u.h;let A=n(u);if(A===!0){u.hide=!0;continue}let T=f(u.cx,u.cz),{w:g,r:M}=T,w=en(d*7919+13),N=w(),S=u.h,L=u.g-0.5,C=u.use;T.ws.push(g.count,d),T.rs.push(M.count,d);let P=A||null;if(!P&&h.some((dt)=>Math.hypot(dt[0]-u.cx,dt[1]-u.cz)<14&&_>300))P="deck";if(!P)if(_<=26||S<2.6)P="shed";else if([0,3,14].includes(C)&&_<300&&S<11.5)P="house";else if(C===2&&_<170&&S<10.5)P="house";else if(C===1||C===2&&(u.st>=4||S>12))P=S<9.2&&_<420?"aptL":"apt";else if(C===7)P="hotel";else if(C===13)P=S<5.5?"green":"factory";else if(C===8)P=_>420?"school":_<230&&S<8?"house":"office";else if(C===6||C===9||C===5)P="office";else if(C===4||C===2)P="shop";else if(_>3500&&S>12)P="logi";else if(C===14)P=_<420&&S>7?"office":_>600?"shop":"house";else P="factory";u.kind=P;let B=(dt)=>In(dt[w()*dt.length|0]),I=P==="house"||P==="shed"?B(Ev):P==="aptL"||P==="apt"||P==="hotel"?B(Tv):P==="factory"||P==="logi"?B(Rv):P==="school"?In(15328472):P==="mall"?In(14469038):P==="deck"?In(14605526):P==="sta"?In(15790318):B(Av);if(u.wall)I=In(u.wall);let E=u.isNew?wf[w()*5|0]:u.rc;if(P==="house"&&!u.isNew){if((E[0]+E[1]+E[2])/3>175)E=E.map((St)=>St*0.8);if(E[1]>E[0]*1.15&&E[1]>E[2]*1.1)E=wf[w()*5|0]}let D=bs(E[0],E[1],E[2]).map((dt)=>Lt(dt*1.02,0.012,0.8)),F=P==="house"||P==="aptL"&&w()<0.75||P==="shed"&&_>12&&S>2.4&&w()<0.4,k=S,H=null,V=0,z=0;if(F){if(H=Dv(b,_),H.cover<0.66||!H.R.length||Math.min(H.R[0].w,H.R[0].d)<2.2)H=null;if(H){let dt=w();if(V=dt<0.42?0:dt<0.78?1:2,_>170)V=dt<0.5?0:1;z=V===2?0.14+w()*0.14:0.36+w()*0.2;let St=Math.min(H.R[0].w,H.R[0].d),Pt=V===2?St*z:St/2*z,Ft=Math.max(0.5,Math.min(2.7,S-2.5));if(Pt>Ft)z*=Ft/Pt,Pt=Ft;k=S-Pt}}let it={house:"house",shed:C===13?"green":"blank",aptL:"house",apt:"aptE",hotel:"hotel",green:"green",factory:"factory",school:"school",office:"office",shop:"shop",logi:"logi",mall:"mall",deck:"deck",sta:"sta",staP:"staP"}[P],st=u.st||Math.max(1,Math.round(S/3.1)),et=k/st;if(et<2.35)st=Math.max(1,Math.round(k/2.7));if(et>4.6&&!["shop","factory","logi","mall","sta","green"].includes(P))st=Math.max(1,Math.round(k/3.4));if(P==="logi")st=Math.max(2,Math.round(S/6.5));if(P==="mall")st=3;if(P==="sta")st=3;if(P==="shed"||P==="green")st=1;let ot={house:2.7,aptL:2.9,apt:3.3,hotel:3,factory:4.6,school:4.2,logi:6,mall:5.5,deck:6,sta:4.4,staP:4.4,office:3.3,shop:3.4,shed:2.7,green:3}[P],xt={house:0.42,aptL:0.5,apt:0.56,hotel:0.5,shop:0.85,office:0.55,school:0.12,mall:0.95,sta:0.95,deck:0.6}[P]??0.22,Gt=!H&&_>45&&S>4&&!["green","shed"].includes(P),Mt=Gt?S:k,It=-1,Y=0;for(let dt=0;dt<v;dt++){let St=b[dt],Pt=b[(dt+1)%v],Ft=Pt[0]-St[0],Ut=Pt[1]-St[1],Nt=Math.hypot(Ft,Ut),Jt=Ft/Nt;if(Nt*(Jt+0.25)>Y)Y=Nt*(Jt+0.25),It=dt}g.col=I;let mt=0;for(let dt=0;dt<v;dt++){let St=b[dt],Pt=b[(dt+1)%v],Ft=Pt[0]-St[0],Ut=Pt[1]-St[1],Nt=Math.hypot(Ft,Ut);if(Nt<0.02)continue;let Jt=-Ut/Nt,Xt=Ft/Nt,W=it;if(P==="apt")W=Nt<3.2?"aptE":Xt>0.35||Xt>-0.25&&Jt>0.75&&Nt>14?"aptS":Xt<-0.35&&Nt>8?"aptN":"aptE";if((P==="house"||P==="aptL")&&Xt<-0.2)W="houseB";if(P==="shop"&&dt!==It&&Nt<60&&w()<0.55)W="shopB";if(P==="office"&&Nt<7)W="panel";if(P==="sta"&&Nt<10)W="staP";if(Nt<1.5)W=P==="apt"?"aptE":P==="sta"||P==="mall"?"staP":P==="factory"?"factory":"blank";let ce=Nt<1.5?Nt/ot:Math.max(1,Math.round(Nt/ot)),X=Nt<1.5?0.02:0,K=[tr[W],(N*91+dt*0.137)%1,xt,st];K[1]=W==="house"||W==="houseB"?N:K[1],g.cur.aS=K;let Q=-0.5/(Mt/st),ut=u.g-0.5;if(g.quad([St[0],ut,St[1]],[Pt[0],ut,Pt[1]],[Pt[0],u.g+Mt,Pt[1]],[St[0],u.g+Mt,St[1]],[{aUv:[X,Q]},{aUv:[X+ce,Q]},{aUv:[X+ce,st]},{aUv:[X,st]}]),mt+=Nt,P==="apt"&&W==="aptS"&&Nt>4.5||P==="aptL"&&Xt>0.5&&Nt>5||P==="house"&&dt===It&&Nt>6&&st>=2&&w()<0.5){let nt=P==="apt"?1.55:P==="aptL"?1.2:1,yt=Mt/st,wt=Math.atan2(Ut,Ft),O=P!=="house",R=O?Nt-0.1:Math.min(4.2,Nt*0.5),q=O?0:(w()-0.5)*(Nt-R)*0.8,at=(St[0]+Pt[0])/2+Ft/Nt*q,ht=(St[1]+Pt[1])/2+Ut/Nt*q;g.cur.aUv=[0.2,0.2],g.cur.aS=[tr.panel,N,0,9];let bt=P==="apt"?S>25?w()<0.85:w()<0.45:w()<0.2;for(let gt=P==="apt"&&S>25?1:1;gt<st;gt++){let tt=u.g+gt*yt;if(g.col=[I[0]*0.92,I[1]*0.92,I[2]*0.92],g.box(at+Jt*nt/2,tt-0.2,ht+Xt*nt/2,R,0.2,nt,wt,!0),g.col=bt?[0.46,0.58,0.55]:gt<3&&S>30?[0.3,0.38,0.47]:I,g.box(at+Jt*(nt-0.06),tt,ht+Xt*(nt-0.06),R,1.12,0.08,wt),g.box(at-Ft/Nt*(R/2-0.04)+Jt*nt/2,tt,ht-Ut/Nt*(R/2-0.04)+Xt*nt/2,0.08,1.12,nt,wt),g.box(at+Ft/Nt*(R/2-0.04)+Jt*nt/2,tt,ht+Ut/Nt*(R/2-0.04)+Xt*nt/2,0.08,1.12,nt,wt),bt)g.col=[0.8,0.8,0.8],g.box(at+Jt*(nt-0.06),tt+1.12,ht+Xt*(nt-0.06),R,0.06,0.1,wt)}if(P==="apt"){g.col=I;let gt=Math.max(1,Math.round(Nt/7));for(let tt=0;tt<=gt;tt++){let ct=-Nt/2+0.15+(Nt-0.3)*tt/gt;g.box(at+Ft/Nt*ct+Jt*nt*0.5,u.g,ht+Ut/Nt*ct+Xt*nt*0.5,0.28,Mt,nt+0.05,wt)}g.col=[I[0]*0.92,I[1]*0.92,I[2]*0.92],g.box(at+Jt*nt/2,u.g+Mt-0.18,ht+Xt*nt/2,R,0.18,nt,wt,!0)}g.col=I}if(P==="shop"&&dt===It&&Nt>6){g.cur.aUv=[0.2,0.2],g.cur.aS=[tr.panel,N,0,9];let nt=[13120812,2056104,15305498,2850122,3355443,11542332,1269132];g.col=In(nt[w()*nt.length|0]);let yt=Math.atan2(Ut,Ft);g.box((St[0]+Pt[0])/2+Jt*0.15,u.g+Math.min(Mt-1.1,3.5),(St[1]+Pt[1])/2+Xt*0.15,Nt*0.96,0.95,0.3,yt,!0),g.col=I}}let vt=u.g+(Gt?S-0.65:k);if(!H){let dt=Ai.triangulateShape(b.map((Xt)=>new te(Xt[0],Xt[1])),[]),St=_>160&&S<27&&!u.isNew&&P!=="green",Pt=Gt?Lv(b,0.22):b,Ft=u.cx<(p.x0+p.x1)/2?0:1,Ut=u.cz<(p.z0+p.z1)/2?0:1,Nt=St?T.p[Ut*2+Ft]:M;if(St)T.ps[Ut*2+Ft].push(Nt.count,d);Nt.col=St?[1,1,1]:P==="green"?[0.62,0.68,0.64]:D;let Jt=Nt.count;for(let Xt of Pt)Nt.v(Xt[0],vt,Xt[1],0,1,0,St?{uv:[(Xt[0]-p.x0)/(p.x1-p.x0)*2-Ft,(Xt[1]-p.z0)/(p.z1-p.z0)*2-Ut]}:{aR:[Xt[0],Xt[1],4]});for(let Xt of dt){let[W,ce,X]=Xt;if(Iv(b[W],b[ce],b[X])>0)Nt.i.push(Jt+W,Jt+X,Jt+ce);else Nt.i.push(Jt+W,Jt+ce,Jt+X)}if(Gt){g.cur.aUv=[0.2,0.2],g.cur.aS=[tr.panel,N,0,9],g.col=[I[0]*0.9,I[1]*0.9,I[2]*0.9];let Xt=u.g+S;for(let W=0;W<v;W++){let ce=(W+1)%v,X=b[W],K=b[ce],Q=Pt[ce],ut=Pt[W];g.quad([X[0],Xt,X[1]],[K[0],Xt,K[1]],[Q[0],Xt,Q[1]],[ut[0],Xt,ut[1]]),g.quad([Q[0],vt,Q[1]],[ut[0],vt,ut[1]],[ut[0],Xt,ut[1]],[Q[0],Xt,Q[1]])}if((P==="apt"||P==="hotel")&&_>90&&S>11){g.col=[0.62,0.62,0.6];let W=1+(w()*3|0);for(let ce=0;ce<W;ce++){let X=[u.cx+(w()-0.5)*5,u.cz+(w()-0.5)*5];if(vs(X[0],X[1],b))g.box(X[0],vt,X[1],1.6+w()*2,1.1+w()*1.4,1.4+w()*1.5,Math.atan2(b[1][1]-b[0][1],b[1][0]-b[0][0]))}}}}else{let dt=u.use===0&&_>130&&w()<0.5?2:w()<0.72?0:1,St=V!==2&&w()<0.2;H.R.forEach((Pt,Ft)=>{let Ut=Pt.w>=Pt.d,Nt=Ut?Pt.w:Pt.d,Jt=Ut?Pt.d:Pt.w,Xt=Pt.a+(Ut?0:Math.PI/2),W=Math.cos(Xt),ce=Math.sin(Xt),X=(Et,At,Ot)=>[Pt.x+Et*W-Ot*ce,u.g+At,Pt.z+Et*ce+Ot*W],K=P==="shed"?0.15:0.42,Q=0.16,ut=Nt/2,nt=Jt/2;M.col=D;let yt=(Et,At)=>{let Ot=(Ct)=>({aR:[Ct[0],Ct[1],dt]});M.quad(Et[0],Et[1],Et[2],Et[3],At.map(Ot))},wt=(Et)=>[Et[0],Et[1]-0.16,Et[2]],O=(Et)=>{let At=M.col;M.col=[At[0]*0.55+0.05,At[1]*0.55+0.05,At[2]*0.55+0.05],M.cur.aR=[0,0,9];for(let Ot=0;Ot<Et.length;Ot++){let Ct=Et[Ot],le=Et[(Ot+1)%Et.length];M.quad(wt(Ct),wt(le),le,Ct)}M.col=[0.55,0.53,0.5],M.col=At};if(g.cur.aUv=[0.2,0.2],g.cur.aS=[tr.blank,0,0,9],g.col=I,V===2){let Et=Jt*z,At=k-K*z,Ot=k+Et+K*z,Ct=Math.sin(Xt)*0+Math.cos(Xt)>=0?1:-1,le=X(-ut-K,Ct>0?Ot:At,-nt-K),jt=X(ut+K,Ct>0?Ot:At,-nt-K),kt=X(ut+K,Ct>0?At:Ot,nt+K),he=X(-ut-K,Ct>0?At:Ot,nt+K);yt([he,kt,jt,le],[[0,Jt],[Nt,Jt],[Nt,0],[0,0]]),O([he,kt,jt,le]);let De=-Ct*nt,rn=Ct*nt,ei=k+Et-0.1,Xi=[X(-ut,k,De),X(ut,k,De),X(ut,ei,De),X(-ut,ei,De)];if(Ct>0)g.quad(Xi[1],Xi[0],Xi[3],Xi[2]);else g.quad(...Xi);for(let ji of[-1,1]){let va=X(ji*ut,k,rn),ni=X(ji*ut,k,De),Is=X(ji*ut,ei,De);if(ji*Ct>0)g.tri(va,ni,Is);else g.tri(ni,va,Is)}return}let R=nt*z,q=k-K*z,at=k+R,ht=V===1&&Nt>Jt*0.9&&Ft===0,bt=ht?Math.max(0,ut-nt):ut+K*0.7,gt=nt+K,tt=ht?ut+K:ut+K*0.7,ct=Math.hypot(gt,R+K*z),Tt=X(-tt,q,gt),qt=X(tt,q,gt),G=X(tt,q,-gt),ft=X(-tt,q,-gt),_t=X(-bt,at,0),Dt=X(bt,at,0);if(yt([Tt,qt,Dt,_t],[[-tt,ct],[tt,ct],[bt,0],[-bt,0]]),yt([G,ft,_t,Dt],[[-tt,ct],[tt,ct],[bt,0],[-bt,0]]),ht)M.tri(qt,G,Dt,[{aR:[-gt,ct,dt]},{aR:[gt,ct,dt]},{aR:[0,0,dt]}]),M.tri(ft,Tt,_t,[{aR:[-gt,ct,dt]},{aR:[gt,ct,dt]},{aR:[0,0,dt]}]),O([Tt,qt,G,ft]);else{O([Tt,qt,Dt,_t].slice(0,2).concat([G,ft]));let Et=M.col;M.col=[0.62,0.6,0.57],M.cur.aR=[0,0,9];for(let At of[[qt,Dt,G],[ft,_t,Tt]])M.quad(wt(At[0]),wt(At[1]),At[1],At[0]),M.quad(wt(At[1]),wt(At[2]),At[2],At[1]);M.col=Et,g.tri(X(ut,k,nt),X(ut,k,-nt),X(ut,at-0.12,0)),g.tri(X(-ut,k,-nt),X(-ut,k,nt),X(-ut,at-0.12,0))}if(M.col=[0.5,0.48,0.45],M.cur.aR=[0,0,9],M.quad(wt(ft),wt(G),wt(qt),wt(Tt)),M.col=D,St&&Ft===0&&Nt>6){let Et=Math.cos(Xt)>=0?1:-1,At=Math.min(ht?bt*2+1.2:Nt-1.6,7),Ot=(he)=>[gt*he,q+(at-q)*(1-he)+0.1],[Ct,le]=Ot(0.86),[jt,kt]=Ot(0.18);if(At>2.5){let he=At/2,De=[X(-he*Et,le,Ct*Et),X(he*Et,le,Ct*Et),X(he*Et,kt,jt*Et),X(-he*Et,kt,jt*Et)],rn=ct*0.68;M.quad(...De,[[0,0],[At,0],[At,rn],[0,rn]].map((ei)=>({aR:[Math.round(At)/At*ei[0],ei[1],3]})))}}})}g.cur.aUv=[0,0]}let x=e.g.map((d)=>{let u=new ye({map:d,roughness:0.9});return u.onBeforeCompile=(b)=>{b.fragmentShader=b.fragmentShader.replace("#include <map_fragment>","vec3 pc=texture2D(map,vMapUv).rgb*vec3(1.10,1.02,.86);float pl=dot(pc,vec3(.3,.59,.11));float bs=smoothstep(.10,.55,(pc.b-pc.r)/(pl+.01))*smoothstep(.16,.03,pl);pc=mix(pc,vec3(.17,.17,.165)+pl*.9,bs*.62);pc=mix(pc,vec3(pl),.25);diffuseColor.rgb*=pc;")},u});for(let d of o.values()){let u=(b,v,_)=>{if(!b.i.length)return;let A=new pe(b.geo(),v);A.castShadow=A.receiveShadow=!0,A.matrixAutoUpdate=!1,A.userData.idx=_,c.add(A),s.push(A)};u(d.w,a,d.ws),u(d.r,r,d.rs),d.p.forEach((b,v)=>u(b,x[v],d.ps[v]))}let m=24,y=new Map;return i.forEach((d,u)=>{if(d.hide&&!d.solid)return;let b=1e9,v=-1e9,_=1e9,A=-1e9;for(let T of d.r)b=Math.min(b,T[0]),v=Math.max(v,T[0]),_=Math.min(_,T[1]),A=Math.max(A,T[1]);for(let T=Math.floor(b/m);T<=Math.floor(v/m);T++)for(let g=Math.floor(_/m);g<=Math.floor(A/m);g++){let M=T+","+g;if(!y.has(M))y.set(M,[]);y.get(M).push(u)}}),Z.hit=(d,u)=>{for(let b of y.get(Math.floor(d/m)+","+Math.floor(u/m))||[])if(vs(d,u,i[b].r))return i[b];return null},Z.blocks=(d,u,b)=>{let v=new Set;for(let _=Math.floor((d-b)/m);_<=Math.floor((d+b)/m);_++)for(let A=Math.floor((u-b)/m);A<=Math.floor((u+b)/m);A++)for(let T of y.get(_+","+A)||[])v.add(i[T]);return[...v]},Z.extraPick=[],Z.pick=(d)=>{let u=d.intersectObjects([...s,...Z.extraPick],!1)[0];if(!u)return null;if(u.object.userData.b)return{b:u.object.userData.b,i:-1,p:u.point};let b=u.object.userData.idx,v=u.face.a,_=-1;for(let A=0;A<b.length;A+=2){if(b[A]>v)break;_=b[A+1]}return _<0?null:{b:i[_],i:_,p:u.point}},{grp:c,list:s}}var _s=(t)=>new ye({vertexColors:!0,roughness:0.85,...t}),No=(t,e)=>{let n=t[Math.max(0,e-1)],i=t[Math.min(t.length-1,e+1)],s=Math.hypot(i[0]-n[0],i[1]-n[1])||1;return[(i[0]-n[0])/s,(i[1]-n[1])/s]},Af=(t,e,n,i)=>{let s=new us({color:t,transparent:!0,opacity:e,depthWrite:!1});return s.customProgramCacheKey=()=>"wire"+n+"_"+i,s.onBeforeCompile=(a)=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying float vZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vZ=-mvPosition.z;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vZ;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a*=smoothstep(${i.toFixed(1)},${n.toFixed(1)},vZ);`)},s},er=(t,e,n,i=420)=>{let s=new Map;return{at(a,r){let o=Math.floor(a/i)+","+Math.floor(r/i);if(!s.has(o))s.set(o,new we(n));return s.get(o)},done(a={}){let r=[];for(let o of s.values()){if(!o.i.length)continue;let l=new pe(o.geo(),e);l.castShadow=a.cast!==!1,l.receiveShadow=!0,l.matrixAutoUpdate=!1,t.add(l),r.push(l)}return r}}};function Nv(){let t=(r)=>Math.round(r[0]*2)+","+Math.round(r[1]*2),e=new Map,n=new Set,i=new Map,s=(r)=>{let o=t(r);if(!e.has(o))e.set(o,{p:[],to:[]});return e.get(o).p.push(r),o};for(let r of Z.map.roads)if(r.b)r.p.forEach((o,l)=>{let c=s(o);if(l){let f=r.p[l-1],p=t(f),h=Math.hypot(o[0]-f[0],o[1]-f[1]);e.get(c).to.push([p,h]),e.get(p).to.push([c,h])}});for(let r of Z.map.roads)if(!r.b)for(let o of r.p)n.add(t(o));let a=[...e].filter(([r,o])=>n.has(r)&&(o.to.length===1||o.p.some((l)=>Z.map.roads.some((c)=>c.b&&(c.p[0]===l||c.p.at(-1)===l))))).map(([r])=>r);for(let r of a){let o=new Map([[r,0]]),l=[r],c=1e9;while(l.length){let x=l.shift(),m=o.get(x);if(m>90)continue;for(let[y,d]of e.get(x).to)if(m+d<(o.get(y)??1e9)){if(o.set(y,m+d),l.push(y),a.includes(y))c=Math.min(c,m+d)}}let f=e.get(r).p[0],p=f[2]+0.07-ne(f[0],f[1]);if(p<0.06)continue;let h=Math.min(Math.max(8,p/0.075),c*0.45);for(let[x,m]of o)if(m<h)i.set(x,Math.max(i.get(x)||0,p*(1-m/h)))}for(let[r,o]of i)for(let l of e.get(r).p)l[2]=Math.max(l[2]-o,ne(l[0],l[1])-0.07)}function Rf(t){Nv();let e=er(t,_s({roughness:0.9}));Z.decks=[];let n=[0.062,0.064,0.068],i=[0.42,0.415,0.4],s=[0.75,0.75,0.73];for(let a of Z.map.roads){if(!a.b)continue;let r=a.p,o=r.length,l=a.w+(a.w>4?0.8:0),c=a.w<=3.5,f=c?0.45:1,p=e.at(r[o>>1][0],r[o>>1][1]),h=1e9;for(let d of r)h=Math.min(h,ne(d[0],d[1]));let x=r.map((d,u)=>{let[b,v]=No(r,u);return{x:d[0],y:d[2]+0.12,z:d[1],nx:v,nz:-b}}),m=(d,u,b)=>[d.x+d.nx*u,d.y+b,d.z+d.nz*u];for(let d=0;d<o-1;d++){let u=x[d],b=x[d+1],v=l/2;Z.decks.push([u.x,u.z,b.x,b.z,u.y,b.y,v]),p.col=c?[0.34,0.33,0.31]:n,p.quad(m(u,v,0),m(b,v,0),m(b,-v,0),m(u,-v,0)),p.quad(m(u,-v,0),m(b,-v,0),m(b,v,0),m(u,v,0)),p.i.splice(-6),p.col=i,p.quad(m(u,v,-f),m(u,v,0),m(b,v,0),m(b,v,-f)),p.quad(m(b,-v,-f),m(b,-v,0),m(u,-v,0),m(u,-v,-f)),p.quad(m(u,-v,-f),m(b,-v,-f),m(b,v,-f),m(u,v,-f)),p.quad(m(u,v,-f),m(b,v,-f),m(b,-v,-f),m(u,-v,-f));for(let _ of[-1,1]){let A=c?1.15:0.95,T=_*v,g=_*(v-0.22);p.col=c?[0.5,0.56,0.58]:i;let M=m(u,T,-0.1),w=m(b,T,-0.1),N=m(b,T,A),S=m(u,T,A),L=m(u,g,0),C=m(b,g,0),P=m(b,g,A),B=m(u,g,A);if(_>0)p.quad(M,S,N,w),p.quad(C,P,B,L),p.quad(B,P,N,S);else p.quad(w,N,S,M),p.quad(L,B,P,C),p.quad(S,N,P,B)}if(!c){p.col=s;let _=(A,T)=>{let g=m(u,A+0.08,0.02),M=m(b,A+0.08,0.02),w=m(b,A-0.08,0.02),N=m(u,A-0.08,0.02);if(!T||d%2)p.quad(g,M,w,N)};if(_(v-0.75),_(-v+0.75),a.l!==1&&l>6)_(0,a.o)}}let y=14;for(let d=1;d<o-1;d++){y+=Math.hypot(r[d][0]-r[d-1][0],r[d][1]-r[d-1][1]);let u=ne(r[d][0],r[d][1]);if(y>24&&x[d].y-u>2.6){if(Z.map.rails.some((T)=>T.p.some((g)=>Math.hypot(g[0]-r[d][0],g[1]-r[d][1])<4)))continue;y=0;let[v,_]=No(r,d),A=Math.atan2(_,v);if(p.col=[0.4,0.395,0.38],c)p.cyl(r[d][0],u-0.5,r[d][1],0.35,x[d].y-u-f+0.5,10);else p.box(r[d][0],u-0.5,r[d][1],1.5,x[d].y-u-f+0.5-0.8,Math.min(l*0.5,4.5),A),p.box(r[d][0],x[d].y-f-0.85,r[d][1],1.9,0.9,l*0.92,A,!0)}}}e.done(),Z.deckAt=(a,r,o)=>{let l=null;for(let c of Z.decks){let f=c[2]-c[0],p=c[3]-c[1],h=f*f+p*p,x=((a-c[0])*f+(r-c[1])*p)/h;if(x<0||x>1)continue;if(Math.abs((a-c[0])*p-(r-c[1])*f)/Math.sqrt(h)>c[6])continue;let y=c[4]+(c[5]-c[4])*x;if(Math.abs(y-o)<1.6&&(l===null||y>l))l=y}return l}}var nr=(t,e)=>ne(t,e)+0.32-(Z.trenchDepth?Z.trenchDepth(t,e):0);function Cf(t){let e=er(t,_s({roughness:0.5,metalness:0.5}),{},500),n=er(t,_s({roughness:0.95}),{},500);for(let r of Z.map.rails){if(r.t&&r.l<-1)continue;let o=r.p,l=0;for(let c=0;c<o.length-1;c++){let f=o[c],p=o[c+1],h=p[0]-f[0],x=p[1]-f[1],m=Math.hypot(h,x);if(m<0.05)continue;let y=h/m,d=x/m,u=e.at(f[0],f[1]),b=n.at(f[0],f[1]),v=nr(f[0],f[1]),_=nr(p[0],p[1]);u.col=[0.34,0.3,0.27];for(let A of[-0.55,0.55])u.bar([f[0]-d*A,v,f[1]+y*A],[p[0]-d*A,_,p[1]+y*A],0.05);b.col=[0.3,0.28,0.25];for(let A=0.7-l%0.7;A<m;A+=0.7){let T=A/m;b.box(f[0]+h*T,v+(_-v)*T-0.24,f[1]+x*T,0.2,0.16,2,Math.atan2(x,h))}l+=m}}e.done({cast:!1}),n.done({cast:!1});let i=er(t,_s({roughness:0.5,metalness:0.4}),{},500),s=Z.map.rails.filter((r)=>!r.y&&!r.t),a=0;i.at(0,0);for(let r of s)for(let o=1;o<r.p.length;o++){let l=r.p[o-1],c=r.p[o];if(a+=Math.hypot(c[0]-l[0],c[1]-l[1]),a<38)continue;a=0;let f=Math.hypot(c[0]-l[0],c[1]-l[1]),p=(c[0]-l[0])/f,h=(c[1]-l[1])/f,x=nr(c[0],c[1])-0.3,m=i.at(c[0],c[1]);if(Z.hit?.(c[0],c[1]))continue;m.col=[0.5,0.55,0.53];let y=(d,u)=>[c[0]-h*d,x+u,c[1]+p*d];m.bar(y(-4.4,0),y(-4.4,6.4),0.13),m.bar(y(4.4,0),y(4.4,6.4),0.13),m.bar(y(-4.4,6.3),y(4.4,6.3),0.1),m.bar(y(-4.4,5.8),y(4.4,5.8),0.07)}i.done()}var oh;function Pf(){if(oh)return oh;let t=Ln(2048,360,(h,x,m)=>{let y=h.createLinearGradient(0,0,0,m);y.addColorStop(0,"#c4c9cc"),y.addColorStop(0.5,"#d6dadc"),y.addColorStop(1,"#a9aeb1"),h.fillStyle=y,h.fillRect(0,0,x,m),h.fillStyle="#00000018";for(let d=10;d<m;d+=26)h.fillRect(0,d,x,2);h.fillStyle="#0f9c9a",h.fillRect(0,26,x,20),h.fillStyle="#1d4c9c",h.fillRect(0,48,x,6),h.fillStyle="#0f9c9a",h.fillRect(0,214,x,18),h.fillStyle="#ffffff",h.fillRect(0,232,x,5);for(let d=0;d<4;d++){let u=x*(d+0.5)/4-74;h.fillStyle="#b4babd",h.fillRect(u,62,148,270),h.fillStyle="#7c8488",h.fillRect(u+73,62,2,270),h.fillRect(u,62,2,270),h.fillRect(u+146,62,2,270),h.fillStyle="#17242c",h.fillRect(u+12,82,52,112),h.fillRect(u+84,82,52,112),h.fillStyle="#0f9c9a",h.fillRect(u,214,148,18)}for(let d=0;d<3;d++){let u=x*(d+1)/4-146;h.fillStyle="#17242c",h.fillRect(u,84,140,100),h.fillRect(u+152,84,140,100)}}),e=Ln(512,640,(h,x,m)=>{h.fillStyle="#d2d6d8",h.fillRect(0,0,x,m),h.fillStyle="#0c1216",h.beginPath(),h.moveTo(50,60),h.lineTo(462,60),h.lineTo(486,350),h.lineTo(26,350),h.fill(),h.fillStyle="#0f9c9a",h.fillRect(0,372,x,40),h.fillStyle="#1d4c9c",h.fillRect(0,416,x,12),h.fillStyle="#f7a81b",h.font="bold 40px sans-serif",h.textAlign="center",h.fillText("浦和美園",x/2,104),h.fillStyle="#fffdf0";for(let y of[66,402])h.fillRect(y,452,44,26);h.fillStyle="#777",h.fillRect(60,560,x-120,60)}),n=new we({uv:2}),i=new we({uv:2}),s=new we,a=19.4,r=1.4,o=1,l=3.7,c=a/2;n.quad([-c,o,r],[c,o,r],[c,l,r],[-c,l,r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),n.quad([c,o,-r],[-c,o,-r],[-c,l,-r],[c,l,-r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),s.col=[0.32,0.33,0.34],s.quad([-c,l,r],[c,l,r],[c,l+0.32,r*0.62],[-c,l+0.32,r*0.62]),s.quad([c,l,-r],[-c,l,-r],[-c,l+0.32,-r*0.62],[c,l+0.32,-r*0.62]),s.quad([-c,l+0.32,r*0.62],[c,l+0.32,r*0.62],[c,l+0.32,-r*0.62],[-c,l+0.32,-r*0.62]),s.col=[0.5,0.5,0.5],s.box(-3.5,l+0.3,0,4,0.32,1.8),s.box(3.5,l+0.3,0,4,0.32,1.8),s.col=[0.07,0.07,0.075],s.box(0,0.45,0,10,0.55,2.2);for(let h of[-6.7,6.7])s.box(h,0.1,0,3.4,0.75,1.9);s.col=[0.45,0.46,0.47],s.quad([-c,o,-r],[-c,o,r],[-c,l+0.2,r],[-c,l+0.2,-r]),s.quad([c,o,r],[c,o,-r],[c,l+0.2,-r],[c,l+0.2,r]),s.quad([-c,o,-r],[c,o,-r],[c,o,r],[-c,o,r]),i.quad([c+0.55,o-0.1,r],[c+0.55,o-0.1,-r],[c+0.2,l+0.25,-r],[c+0.2,l+0.25,r],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),i.quad([c,o,r],[c+0.55,o-0.1,r],[c+0.2,l+0.25,r],[c,l,r],[{uv:[0.02,0.55]},{uv:[0.02,0.55]},{uv:[0.02,0.05]},{uv:[0.02,0.05]}]),i.quad([c+0.55,o-0.1,-r],[c,o,-r],[c,l,-r],[c+0.2,l+0.25,-r],[{uv:[0.02,0.55]},{uv:[0.02,0.55]},{uv:[0.02,0.05]},{uv:[0.02,0.05]}]),t.flipY=e.flipY=!1,t.needsUpdate=e.needsUpdate=!0;let f=new ye({map:t,roughness:0.32,metalness:0.35,emissiveMap:t,emissive:0}),p=new ye({map:e,roughness:0.3,emissiveMap:e,emissive:0});return oh={side:n.geo(),front:i.geo(),body:s.geo(),ms:f,mf:p,mb:_s({roughness:0.6})}}function Tf(t,e){let n=Pf(),i=[];for(let s=0;s<e;s++){let a=new We;for(let[r,o]of[[n.side,n.ms],[n.body,n.mb]]){let l=new pe(r,o);l.castShadow=l.receiveShadow=!0,a.add(l)}if(s===0||s===e-1){let r=new pe(n.front,n.mf);if(r.castShadow=!0,s===e-1)r.rotation.y=Math.PI;a.add(r)}t.add(a),i.push(a)}return i}var Do=(t)=>{let e=[0];for(let n=1;n<t.length;n++)e.push(e[n-1]+Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]));return{p:t,s:e,L:e.at(-1),at(n){let i=1;while(i<e.length-1&&e[i]<n)i++;let s=(n-e[i-1])/(e[i]-e[i-1]||1),a=t[i-1],r=t[i];return[a[0]+(r[0]-a[0])*s,a[1]+(r[1]-a[1])*s]}}};function If(t){let e=Z.map.rails.filter((c)=>!c.y&&!(c.t&&c.l<-1)).map((c)=>c.p.map((f)=>[f[0],f[1]])),n=(c)=>c[0].toFixed(0)+","+c[1].toFixed(0),i=[];while(e.length){let c=e.shift(),f=!0;while(f){f=!1;for(let p=0;p<e.length;p++){let h=e[p],x=c.at(-1),m=c[0],y=(d,u)=>Math.hypot(d[0]-u[0],d[1]-u[1])<1.2;if(y(h[0],x))c=c.concat(h.slice(1));else if(y(h.at(-1),x))c=c.concat(h.slice().reverse().slice(1));else if(y(h.at(-1),m))c=h.concat(c.slice(1));else if(y(h[0],m))c=h.slice().reverse().concat(c.slice(1));else continue;e.splice(p,1),f=!0;break}}i.push(c)}if(i.sort((c,f)=>Do(f).L-Do(c).L),Z.railChains=i,Z.trench)for(let c of i.slice(0,2)){let f=c[0][1]>c.at(-1)[1],p=f?c[0]:c.at(-1),h=[p[0]+Z.trench.dir[0]*165,p[1]+Z.trench.dir[1]*165];if(f)c.unshift(h);else c.push(h)}let s=(c,f,p,h=0)=>c.forEach((x,m)=>{let y=p-m*20,d=f.at(Lt(y+6.7,0,f.L)),u=f.at(Lt(y-6.7,0,f.L)),b=(d[0]+u[0])/2,v=(d[1]+u[1])/2,_=nr(d[0],d[1]),A=nr(u[0],u[1]);x.position.set(b,(_+A)/2-0.1,v),x.rotation.set(0,-Math.atan2(d[1]-u[1],d[0]-u[0]),0),x.rotateZ(Math.atan2(_-A,13.4)),x.visible=y>14&&y<f.L-2}),a=[];i.slice(0,2).forEach((c,f)=>{if(c[0][1]<c.at(-1)[1])c.reverse();let p=Do(c),h=Tf(t,6),x=p.L*0.8,m=1e9;for(let y=0;y<p.L;y+=4){let d=p.at(y),u=Math.hypot(d[0]-318,d[1]-517);if(u<m)m=u,x=y+58}a.push({P:p,g:h,stop:x,t:f*70,k:f})});let r=170;Z.trains=a;let o=Z.map.rails.filter((c)=>c.y==="yard").map((c)=>Do(c.p.map((f)=>[f[0],f[1]]))).filter((c)=>c.L>95).sort((c,f)=>f.L-c.L),l=en(42);return o.slice(0,11).forEach((c,f)=>{if(f%4===3)return;let p=Math.min(6,Math.floor((c.L-24)/20));if(p>2)s(Tf(t,p),c,Math.min(c.L-14,p*20+10+l()*12))}),(c)=>{for(let p of a){p.t=(p.t+c)%r;let{t:h,stop:x}=p,m=-140,y,d=(u)=>1-(1-u)*(1-u);if(h<34)y=m+(x-m)*d(h/34);else if(h<74)y=x;else if(h<112){let u=(h-74)/38;y=x+(m-x)*u*u}else y=m;s(p.g,p.P,y)}let f=Pf();f.ms.emissive.setScalar(xe.uNight.value*0.55),f.mf.emissive.setScalar(xe.uNight.value*0.5)}}function Lf(t){let e=Z.map,n=er(t,_s({roughness:0.8}),{},420),i=new ye({color:15658734,emissive:16767392,emissiveIntensity:0}),s=[],a=[],r=en(5),o=/^(trunk|secondary|tertiary|trunk_link)$/,l=/^(residential|unclassified)$/,c=[],f=(g,M,w)=>{for(let N of c)if((N[0]-g)**2+(N[1]-M)**2<w*w)return!1;return!0};for(let g of e.roads){if(g.b)continue;let M=o.test(g.t),w=l.test(g.t);if(!M&&!w)continue;let N=M?20:12+r()*14,S=1,L=null,C=M?36:31;for(let P=1;P<g.p.length;P++){let B=g.p[P-1],I=g.p[P],E=Math.hypot(I[0]-B[0],I[1]-B[1]);if(E<0.1)continue;let D=(I[0]-B[0])/E,F=(I[1]-B[1])/E;if(N+=E,N<C)continue;if(N=0,M){let k=g.w/2+1,H=g.o?1:S=-S,V=I[0]+F*k*H,z=I[1]-D*k*H;if(Z.hit(V,z)||!f(V,z,16))continue;c.push([V,z]);let it=ne(V,z),st=n.at(V,z);st.col=[0.45,0.47,0.47],st.cyl(V,it,z,0.11,8.4,6,0.07);let et=-F*H,ot=D*H;st.bar([V,it+8.3,z],[V+et*1.9,it+8.9,z+ot*1.9],0.05),st.col=[0.6,0.6,0.6],st.box(V+et*2.2,it+8.84,z+ot*2.2,0.8,0.12,0.28,Math.atan2(ot,et)),s.push([V+et*2.2,it+8.82,z+ot*2.2,Math.atan2(ot,et),1])}else{let H=I[0]+F*3.1,V=I[1]-D*3.1;if(Z.hit(H,V)||!f(H,V,14)){L=null;continue}c.push([H,V]);let z=ne(H,V),it=n.at(H,V);it.col=[0.4,0.39,0.37],it.cyl(H,z,V,0.17,11.2,7,0.11);let st=(ot,xt)=>[H+F*ot,z+xt,V-D*ot];if(it.col=[0.36,0.36,0.36],it.bar(st(-0.9,10.6),st(0.9,10.6),0.045),it.bar(st(-0.8,9.9),st(0.8,9.9),0.045),r()<0.33)it.col=[0.47,0.48,0.47],it.cyl(H+F*0.45,z+8.4,V-D*0.45,0.24,0.85,8);if(r()<0.5)it.col=[0.6,0.6,0.6],it.box(H-F*0.5,z+5.6,V+D*0.5,0.5,0.1,0.2,Math.atan2(D,-F)),s.push([H-F*0.5,z+5.58,V+D*0.5,0,0.55]);let et=[st(-0.8,10.68),st(0,10.68),st(0.8,10.68),st(-0.6,9.95),st(0.6,9.95),st(0.2,7.2)];if(L&&Math.hypot(L[0][0]-et[0][0],L[0][2]-et[0][2])<46)for(let ot=0;ot<et.length;ot++){let xt=L[ot],Gt=et[ot],Mt=ot>4?0.8:0.45;for(let Y=0;Y<5;Y++)for(let mt of[Y/5,(Y+1)/5])a.push(xt[0]+(Gt[0]-xt[0])*mt,xt[1]+(Gt[1]-xt[1])*mt-Mt*4*mt*(1-mt),xt[2]+(Gt[2]-xt[2])*mt)}L=et}}}let p=[];Z.sigs=[];for(let[g,M]of e.signals){let w=1e9,N=null,S=0;for(let B of e.roads){if(/foot|cycle|path|steps|pedes|service/.test(B.t))continue;for(let I=0;I<B.p.length;I++){let E=Math.hypot(B.p[I][0]-g,B.p[I][1]-M);if(E<w)w=E,N=B,S=I}}if(!N||w>12)continue;let[L,C]=No(N.p,S),P=Math.abs(L)>Math.abs(C)?0:1;for(let B of[1,-1]){let I=Math.min(7.5,N.w/2+1.4),E=g+C*I*B,D=M-L*I*B;if(!f(E,D,3)||Z.hit(E,D))continue;c.push([E,D]);let F=ne(E,D),k=n.at(E,D);k.col=[0.52,0.53,0.52],k.cyl(E,F,D,0.12,6.4,7,0.09);let H=-C*B,V=L*B;k.bar([E,F+5.9,D],[E+H*3.6,F+5.9,D+V*3.6],0.05);let z=E+H*3.2,it=D+V*3.2,st=Math.atan2(V,H),et=-L*B,ot=-C*B;k.col=[0.62,0.64,0.63],k.box(z,F+5.65,it,1.25,0.46,0.2,st);for(let xt=0;xt<3;xt++)p.push({x:z+H*(xt-1)*0.38*1+et*0.13,y:F+5.88,z:it+V*(xt-1)*0.38+ot*0.13,a:Math.atan2(et,ot),k:B>0?2-xt:2-xt,hd:P})}}let h=new an(new fs(0.155,12),new $n({side:Fe}),Math.max(1,p.length)),x=new Ie;p.forEach((g,M)=>{x.position.set(g.x,g.y,g.z),x.rotation.set(0,g.a,0),x.updateMatrix(),h.setMatrixAt(M,x.matrix)}),h.count=p.length,t.add(h);let m=-1,y=[new $t(0,1.1,0.75),new $t(1.9,1.05,0),new $t(2.2,0.08,0.05)],d=new $t(0.03,0.035,0.03);Z.phase=(g,M)=>{let w=(M+(g?26:0))%52;return w<21?0:w<24?1:2};let u=new an(new hi(0.66,0.05,0.22),i,Math.max(1,s.length));s.forEach((g,M)=>{x.position.set(g[0],g[1],g[2]),x.rotation.set(0,-g[3],0),x.updateMatrix(),u.setMatrixAt(M,x.matrix)}),t.add(u),Z.lamps=s;let b=new Re;b.setAttribute("position",new re(s.flatMap((g)=>[g[0],g[1]+0.1,g[2]]),3));let v=new Va({color:16763016,size:2.6,sizeAttenuation:!1,map:Ln(32,32,(g)=>{let M=g.createRadialGradient(16,16,0,16,16,16);M.addColorStop(0,"#fff"),M.addColorStop(0.45,"#bbb"),M.addColorStop(1,"#000"),g.fillStyle=M,g.fillRect(0,0,32,32)}),transparent:!0,depthWrite:!1,blending:Fa}),_=new uo(b,v);_.frustumCulled=!1,t.add(_),Z.poles=c,n.done();let A=new Re;A.setAttribute("position",new re(a,3));let T=new ds(A,Af(1776928,0.8,18,120));return t.add(T),(g,M,w)=>{i.emissiveIntensity=xe.uNight.value*9,_.visible=xe.uNight.value>0.05&&w.position.y>30,v.opacity=xe.uNight.value*0.8,T.visible=w.position.y<260;let N=Math.floor(M*2);if(N!==m){if(m=N,p.forEach((S,L)=>h.setColorAt(L,Z.phase(S.hd,M)===S.k?y[S.k]:d)),h.instanceColor)h.instanceColor.needsUpdate=!0}}}function Df(t){let e=new we,n=Z.map.towers,i=[];e.col=[0.56,0.58,0.58];let s=[];for(let[r,o]of n){let l=0;for(let b of Z.map.power)for(let v=0;v<b.length;v++)if(Math.hypot(b[v][0]-r,b[v][1]-o)<8){let[_,A]=No(b,v);l=Math.atan2(A,_)}let c=ne(r,o),f=44,p=Math.cos(l),h=Math.sin(l),x=(b,v,_)=>[r+b*p-v*h,c+_,o+b*h+v*p],m=(b)=>b<28?3.6-2.6*b/28:1-0.55*(b-28)/16,y=[0,6.5,12.5,18,23,28,32,36,40,f],d=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let b=0;b<y.length-1;b++){let v=y[b],_=y[b+1],A=m(v),T=m(_);for(let g=0;g<4;g++){let[M,w]=d[g],[N,S]=d[(g+1)%4];e.bar(x(M*A,w*A,v),x(M*T,w*T,_),0.1),e.bar(x(M*A,w*A,v),x(N*T,S*T,_),0.045),e.bar(x(N*A,S*A,v),x(M*T,w*T,_),0.045),e.bar(x(M*T,w*T,_),x(N*T,S*T,_),0.045)}}let u=[];for(let[b,v]of[[29.5,5.4],[34.5,4.9],[39.5,4.4]])for(let _ of[-1,1]){for(let A of[-1,1])e.bar(x(A*m(b),_*m(b),b),x(0,_*v,b),0.06),e.bar(x(A*m(b+1.6),_*m(b+1.6),b+1.6),x(0,_*v,b),0.05);e.bar(x(0,_*v,b),x(0,_*v,b-1.6),0.07),u.push(x(0,_*v,b-1.6))}u.push(x(0,0,f)),s.push({x:r,z:o,arms:u,dir:l})}for(let r of Z.map.power){let o=r.map((l)=>s.find((c)=>Math.hypot(c.x-l[0],c.z-l[1])<8)).filter(Boolean);for(let l=1;l<o.length;l++){let c=o[l-1],f=o[l],p=Math.hypot(c.x-f.x,c.z-f.z),h=p*p/9000+1,x=Math.cos(c.dir-f.dir)<0;for(let m=0;m<7;m++){let y=c.arms[m],d=f.arms[m===6?6:x?m^1:m];for(let b=0;b<18;b++)for(let v of[b/18,(b+1)/18])i.push(y[0]+(d[0]-y[0])*v,y[1]+(d[1]-y[1])*v-h*4*v*(1-v),y[2]+(d[2]-y[2])*v)}}}if(e.i.length){let r=new pe(e.geo(),_s({roughness:0.5,metalness:0.5}));r.castShadow=!0,t.add(r)}let a=new Re;a.setAttribute("position",new re(i,3)),t.add(new ds(a,Af(3422267,0.6,90,700)))}function Nf(t){let n=Ln(512,512,(i,s)=>{let a=en(t);i.clearRect(0,0,s,s);for(let r=0;r<3400;r++){let o=a()*6.283,l=Math.sqrt(a()),c=l*(196+34*Math.sin(o*5+t)),f=256+Math.cos(o)*c,p=256+Math.sin(o)*c,h=6+a()*7.5,x=Lt(112+a()*120+(256-p)*0.12,60,255)|0;i.save(),i.translate(f,p),i.rotate(a()*6.283),i.fillStyle=`rgb(${x},${x},${x*0.84|0})`,i.beginPath(),i.ellipse(0,0,h,h*0.44,0,0,6.283),i.fill(),i.restore()}});return n.generateMipmaps=!0,n}function Ff(t,e,n,i){let s=en(t),a=new we({uv:2}),r=new we({uv:2}),o=new J,l=new J,c=new J,f=new J(0,1,0);for(let p=0;p<e;p++){let h=(p+0.5)/e,x=Math.acos(1-1.75*h),m=p*2.39996+s()*0.5,y=0.6+s()*0.22;o.set(Math.sin(x)*Math.cos(m)*y,Math.cos(x)*y*0.82,Math.sin(x)*Math.sin(m)*y);let d=o.clone().normalize().add(new J(s()-0.5,s()*0.5,s()-0.5).multiplyScalar(0.9)).normalize();l.set(-d.z,0,d.x).normalize().applyAxisAngle(d,s()*6.28),c.crossVectors(d,l);let u=n*(0.8+s()*0.45);o.add(f);let b=a.count,v=o.clone().sub(f).normalize();v.y+=0.35,v.normalize();let _=0.62+0.38*Lt((o.y-0.35)/1.2,0,1);a.col=[_,_,_];for(let[A,T]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.v(o.x+(l.x*A+c.x*T)*u,o.y+(l.y*A+c.y*T)*u,o.z+(l.z*A+c.z*T)*u,v.x,v.y,v.z,{uv:[A*0.5+0.5,T*0.5+0.5]});a.i.push(b,b+1,b+2,b,b+2,b+3)}if(i)r.col=[0.2,0.155,0.115],r.cur.uv=[0.5,0.5],r.cyl(0,-0.12,0,0.042,0.75,8,0.028,!1),r.bar([0,0.5,0],[0.28,0.95,0.1],0.025,0.012),r.bar([0,0.48,0],[-0.22,0.98,-0.16],0.025,0.012),r.bar([0,0.55,0],[0.02,1.1,0.22],0.022,0.01);return[a.geo(),i?r.geo():null]}function Uf(t){let e=[Nf(3),Nf(8)],i=[],s=[];for(let y=0;y<3;y++)i.push(Ff(11+y,64,0.31,!0)),s.push(Ff(31+y,13,0.62,!1));let a=(y)=>{let d=new ye({map:y,alphaTest:0.38,side:Fe,vertexColors:!0,roughness:0.9,alphaToCoverage:!0});return d.onBeforeCompile=(u)=>{Object.assign(u.uniforms,xe),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float pp=instanceMatrix[3].x*.31+instanceMatrix[3].z*.17;transformed.xz+=vec2(sin(uTime*1.1+pp+position.y*2.),cos(uTime*.9+pp*1.3+position.x*2.))*.018*max(0.,position.y-.3);
#endif`),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(.9,1.,.5)*pow(max(dot(normalize(vViewPosition),-directionalLights[0].direction),0.),3.)*.35*directionalLights[0].color*.3;")},d},r=e.map(a),o=new ye({vertexColors:!0,roughness:1}),l=300,c=new Map,f=new Ie,p=new $t,h=en(77),x=[];for(let y of Z.trees){let[d,u,b]=y;if(Z.hit(d,u)||Z.noTree?.(d,u))continue;let v=Math.floor(d/l)+","+Math.floor(u/l),_=h()*3|0,A=c.get(v);if(!A)c.set(v,A=Array.from({length:3},()=>[]));A[_].push(y),x.push(y)}let m=[];for(let[y,d]of c){let[u,b]=y.split(",").map(Number);d.forEach((v,_)=>{if(!v.length)return;let A=r[_%2],T=new an(i[_][0],A,v.length),g=new an(s[_][0],A,v.length),M=new an(i[_][1],o,v.length);v.forEach((w,N)=>{let[S,L,C,P,B,I,E]=w,D=Lt(C*(1.75+h()*0.7),2.2,E?13:9.5)/1.85;f.position.set(S,ne(S,L),L),f.rotation.set(0,h()*6.28,0);let F=C*(1.12+h()*0.15);f.scale.set(F,D*1.05,F),f.updateMatrix(),T.setMatrixAt(N,f.matrix);let k=bs(P,B,I),H=(k[0]+k[1]+k[2])/3||0.02,V=0.15+h()*0.06,z=h()*0.25;p.setRGB(Lt(k[0]/H*V*(0.78+z),0.03,0.3),Lt(k[1]/H*V*1.12,0.05,0.34),Lt(k[2]/H*V*0.52,0.012,0.12)),T.setColorAt(N,p)}),g.instanceMatrix=M.instanceMatrix=T.instanceMatrix,g.instanceColor=T.instanceColor;for(let w of[T,g,M])w.castShadow=w.receiveShadow=!0,w.computeBoundingSphere(),t.add(w);m.push({x:(u+0.5)*l,z:(b+0.5)*l,A:T,F:g,T:M})})}return Z.treeCount=x.length,(y)=>{for(let d of m){let u=Math.hypot(y.position.x-d.x,y.position.y,y.position.z-d.z),b=u<430;d.A.visible=d.T.visible=b,d.F.visible=!b}}}function Of(t,e,n){let{region:i,NX:s,NZ:a}=Z.map,o=n?8000:42000,l=en(77),c=[],f=[],p=[];for(let u=0;u<6;u++){let b=u/6*6.283+l()*0.8,v=l()*0.11,_=Math.cos(b)*v,A=Math.sin(b)*v,T=l()*6.283,g=Math.cos(T),M=Math.sin(T),w=0.05+l()*0.1,N=0.7+l()*0.3,S=0.008+l()*0.006,L=c.length/3;for(let[C,P]of[[0,1],[0.45,0.85],[0.8,0.5]])for(let B of[-1,1])c.push(_-M*S*P*B+g*w*C*C,N*C,A+g*S*P*B+M*w*C*C),f.push(C);c.push(_+g*w,N,A+M*w),f.push(1),p.push(L,L+1,L+2,L+1,L+3,L+2,L+2,L+3,L+4,L+3,L+5,L+4,L+4,L+5,L+6)}let h=new yo;h.setAttribute("position",new re(c,3)),h.setAttribute("normal",new re(c.map((u,b)=>b%3===1?1:0),3)),h.setAttribute("aT",new re(f,1)),h.setIndex(p);let x=new Float32Array(o*4);for(let u=0;u<o;u++)x[u*4]=l()*46,x[u*4+1]=l()*46,x[u*4+2]=l()*6.283,x[u*4+3]=l();h.setAttribute("aO",new Oi(x,4)),h.instanceCount=o;let m=new ci(Z.H,s,a,Zs,On);m.needsUpdate=!0;let y=new ye({roughness:0.9,side:Fe});y.onBeforeCompile=(u)=>{Object.assign(u.uniforms,{tH:{value:m},tMask:{value:e.mask},tMini:{value:e.mini}},xe),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aO;attribute float aT;uniform highp sampler2D tH;uniform sampler2D tMask,tMini;uniform vec4 uLR;uniform vec3 uCam;uniform float uTime;varying vec3 vG;varying float vT;
float hgt(vec2 p){vec2 u=clamp((p-uLR.xy)/uLR.zw,0.,.9999)*vec2(${s-1}.,${a-1}.);ivec2 i=ivec2(u);vec2 f=u-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}`).replace("#include <begin_vertex>",`
vec2 gp=mod(aO.xy-uCam.xz,46.)-23.+uCam.xz,gu=(gp-uLR.xy)/uLR.zw;vec4 mk=textureLod(tMask,gu,0.);float sd=(mk.r*255.-128.)/127.*8.;
float gd=length(gp-uCam.xz);float k=smoothstep(.40,.62,mk.g+aO.w*.10)*step(sd,-.5)*(1.-step(.4,mk.b))*smoothstep(23.,13.799999999999999,gd+aO.w*3.);k*=step(0.,gu.x)*step(gu.x,1.)*step(0.,gu.y)*step(gu.y,1.);
float c0=cos(aO.z),s0=sin(aO.z);vec3 q=position;q.xz=mat2(c0,s0,-s0,c0)*q.xz*(1.+.5*aO.w);q.y*=k*(.10+.17*aO.w*aO.w+.06*sin(gp.x*.37)*sin(gp.y*.29));q.xz*=step(.02,k);
float wd=sin(uTime*1.7+gp.x*.5+gp.y*.31)*.5+sin(uTime*3.9+gp.x*1.7)*.2;q.x+=wd*.05*aT*aT*k;vec3 transformed=vec3(gp.x+q.x,hgt(gp)+q.y-.015,gp.y+q.z);
vec3 gb=textureLod(tMini,gu,1.).rgb*vec3(1.10,1.02,.86);float gl=clamp(dot(gb,vec3(.3,.59,.11)),.05,.22);vG=gl*mix(vec3(.80,1.24,.36),vec3(1.30,1.08,.56),clamp(smoothstep(.80,1.,aO.w)*.6+smoothstep(.04,.18,gb.r-gb.g*.86)*.7,0.,1.))*(.8+.5*aO.w);vT=aT;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying float vT;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;`).replace("#include <color_fragment>","diffuseColor.rgb=vG*(.42+1.05*vT);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;")};let d=new pe(h,y);return d.frustumCulled=!1,d.receiveShadow=!0,t.add(d),(u)=>{xe.uCam.value.copy(u.position),d.visible=(Z.alt??99)<26&&xe.uPhoto.value<0.5}}function kf(t){let e=new we({aT:2}),n={sedan:{L:4.5,W:0.875,h:1.45,belt:0.92,st:[[-1.35,-0.75,0.28,1.05]]},kei:{L:3.4,W:0.74,h:1.72,belt:0.98,st:[[-1.62,-1.45,0.62,1.12]]},van:{L:4.7,W:0.86,h:1.84,belt:1.05,st:[[-2.2,-2,0.95,1.68]]},suv:{L:4.45,W:0.91,h:1.62,belt:1.02,st:[[-1.98,-1.55,0.28,1]]},truck:{L:6,W:1,h:2.1,belt:1.25,st:[[1.35,1.4,2.35,2.75]]},bus:{L:10.4,W:1.24,h:3,belt:1.3,st:[[-5.1,-5.05,4.95,5.12]]}}[t],{L:i,W:s,h:a,belt:r}=n,[o,l,c,f]=n.st[0],p=i/2,h=[0.012,0.016,0.02],x=[1,1,1],m=[0.018,0.018,0.019],y=t==="sedan"||t==="suv"?0.8:t==="van"?0.95:t==="kei"?0.98:r,d=t==="sedan"?0.96:r,u=[[-p,s*0.84,0.42,r*0.8],[-p+0.1,s*0.97,0.27,d*0.97],[o,s,0.24,r],[f,s,0.24,r],[p-0.34,s*0.98,0.25,y],[p-0.08,s*0.92,0.28,y*0.86],[p,s*0.78,0.38,y*0.66]],b=(T,g,M)=>{e.col=T,e.cur.aT=[g,M]};for(let T=0;T<u.length-1;T++){let g=u[T],M=u[T+1];for(let w of[1,-1]){let N=(C,P,B=1)=>[C[0],P,C[1]*B*w],S=(C,P,B,I)=>w>0?e.quad(C,P,B,I):e.quad(P,C,I,B);b(m,0,0),S(N(g,g[2],0.93),N(M,M[2],0.93),N(M,M[2]+0.14),N(g,g[2]+0.14)),b(x,1,0);let L=(C)=>C[2]+(C[3]-C[2])*0.62;S(N(g,g[2]+0.14),N(M,M[2]+0.14),N(M,L(M),1),N(g,L(g),1)),S(N(g,L(g)),N(M,L(M)),N(M,M[3],0.95),N(g,g[3],0.95))}b(x,1,0),e.quad([g[0],g[3],g[1]*0.95],[M[0],M[3],M[1]*0.95],[M[0],M[3],-M[1]*0.95],[g[0],g[3],-g[1]*0.95])}{let T=u[0],g=u.at(-1);b(x,1,0),e.quad([T[0],T[2],-T[1]],[T[0],T[2],T[1]],[T[0],T[3],T[1]*0.95],[T[0],T[3],-T[1]*0.95]),b([0.05,0.05,0.055],0,0),e.quad([g[0],g[2],g[1]],[g[0],g[2],-g[1]],[g[0],g[3],-g[1]*0.95],[g[0],g[3],g[1]*0.95])}let v=(T,g,M,w,N,S)=>{for(let L of[1,-1])b(S,0,N),e.box(T,g,L*(s*0.74),0.1,w,M,0)};if(v(p-0.06,y*0.62,0.34,0.13,1,[0.8,0.8,0.78]),v(-p+0.02,r*0.66,0.26,0.16,2,[0.35,0.01,0.01]),b([0.7,0.7,0.68],0,0),e.box(p+0.01,0.42,0,0.02,0.16,0.33),e.box(-p-0.01,0.55,0,0.02,0.16,0.33),t==="truck"){b(x,1,0),e.box((c+f)/2-0.55,r,0,1.35,a-r,s*1.9),b(h,0,0),e.box(f-0.47,r+0.1,0,0.08,a-r-0.25,s*1.75);for(let T of[1,-1])e.box(f-1,r+0.12,T*s*0.955,0.75,a-r-0.3,0.03);b([0.72,0.73,0.73],0,0),e.box(-1.05,0.85,0,3.8,2.1,s*2.06,0,!0)}else{let T=t==="bus"?0.97:t==="van"||t==="kei"?0.86:0.78,g=r,M=a-0.05,w=[[o,g,s*0.95],[l,M,s*T],[c,M,s*T],[f,g,s*0.95]];for(let L of[1,-1]){let C=(D)=>[w[D][0],w[D][1],w[D][2]*L],P=(D,F,k,H)=>L>0?e.quad(D,F,k,H):e.quad(F,D,H,k);b(t==="bus"?x:h,t==="bus"?1:0,0),P(C(0),C(3),C(2),C(1));let B=(D,F,k)=>D.map((H,V)=>Ht(H,F[V],k)),I=(D)=>[D[0],D[1],D[2]+0.008*L],E=(D,F)=>{b(x,1,0),P(I(B(C(0),C(3),D-F)),I(B(C(0),C(3),D+F)),I(B(C(1),C(2),D+F)),I(B(C(1),C(2),D-F)))};if(t!=="bus"){if(E(0.5,0.018),t!=="sedan")E(0.24,0.03);b(x,1,0),P(I(B(C(1),C(0),0.1)),I(B(C(2),C(3),0.1)),I(C(2)),I(C(1))),P(I(C(0)),I(B(C(0),C(3),0.07)),I(B(C(1),C(2),0.05)),I(C(1))),P(I(B(C(0),C(3),0.955)),I(C(3)),I(C(2)),I(B(C(1),C(2),0.97)))}else{b(h,0,0);for(let D=0;D<6;D++){let F=0.03+D*0.16;P(I(B(B(C(0),C(1),0.12),B(C(3),C(2),0.12),F)),I(B(B(C(0),C(1),0.12),B(C(3),C(2),0.12),F+0.145)),I(B(B(C(0),C(1),0.68),B(C(3),C(2),0.68),F+0.145)),I(B(B(C(0),C(1),0.68),B(C(3),C(2),0.68),F)))}b([0.12,0.42,0.12],0,0),P([-p+0.1,0.55,s*L+0.012*L],[p-0.1,0.55,s*L+0.012*L],[p-0.1,0.95,s*L+0.012*L],[-p+0.1,0.95,s*L+0.012*L])}}let N=(L,C)=>[w[L][0],w[L][1],w[L][2]*C];b(h,0,0),e.quad(N(3,1),N(3,-1),N(2,-1),N(2,1)),e.quad(N(0,-1),N(0,1),N(1,1),N(1,-1)),b(x,1,0);let S=(l+c)/2;for(let L of[1,-1]){let C=[[l,M,s*T*L],[c,M,s*T*L],[c-0.1,a,s*T*0.78*L],[l+0.1,a,s*T*0.78*L]];if(L>0)e.quad(...C);else e.quad(C[1],C[0],C[3],C[2])}if(e.quad([l+0.1,a,s*T*0.78],[c-0.1,a,s*T*0.78],[c-0.1,a,-s*T*0.78],[l+0.1,a,-s*T*0.78]),e.quad([c,M,s*T],[c,M,-s*T],[c-0.1,a,-s*T*0.78],[c-0.1,a,s*T*0.78]),e.quad([l,M,-s*T],[l,M,s*T],[l+0.1,a,s*T*0.78],[l+0.1,a,-s*T*0.78]),t!=="bus")for(let L of[1,-1])e.box(f-0.22,r,L*(s+0.1),0.14,0.14,0.18)}let _=t==="bus"?0.48:t==="truck"?0.4:t==="kei"?0.28:0.325,A=t==="bus"?[-2.7,3.1]:t==="truck"?[-1.7,1.9]:[-p+0.82,p-0.84];for(let T of A)for(let g of[1,-1]){let M=g*(s+0.012),w=g*(s-0.22),S=e.count;for(let L=0;L<12;L++){let C=L/12*6.2832,P=(L+1)/12*6.2832,B=(I,E,D)=>[T+Math.cos(I)*E,_+Math.sin(I)*E,D];if(b(m,0,0),g>0)e.quad(B(C,_,M),B(C,_,w),B(P,_,w),B(P,_,M)),e.quad(B(C,_*0.64,M),B(C,_,M),B(P,_,M),B(P,_*0.64,M));else e.quad(B(P,_,M),B(P,_,w),B(C,_,w),B(C,_,M)),e.quad(B(P,_*0.64,M),B(P,_,M),B(C,_,M),B(C,_*0.64,M));if(b(L%2?[0.38,0.39,0.4]:[0.2,0.2,0.21],0,0),g>0)e.tri([T,_,M],B(C,_*0.64,M),B(P,_*0.64,M));else e.tri([T,_,M],B(P,_*0.64,M),B(C,_*0.64,M))}}return b(m,0,0),e.box(0,0.22,0,i*0.9,0.05,s*1.7,0,!0),e.geo()}function Fv(){let t=new we({aT:2});return t.cur.aT=[1,0],t.box(0,0.3,0,4.3,0.65,1.72),t.cur.aT=[0,0],t.col=[0.02,0.025,0.03],t.box(-0.2,0.95,0,2.5,0.48,1.5),t.col=[1,1,1],t.cur.aT=[1,0],t.box(-0.25,1.43,0,1.6,0.04,1.42),t.cur.aT=[0,0],t.col=[0.02,0.02,0.02],t.box(0,0,0,3.6,0.3,1.7),t.geo()}function zf(t){let e=new ea({vertexColors:!0,roughness:0.34,metalness:0.1,clearcoat:0.8,clearcoatRoughness:0.06});return e.customProgramCacheKey=()=>"car"+t,e.onBeforeCompile=(n)=>{n.uniforms.uNight=xe.uNight,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aT;varying vec2 vT;`).replace("#include <color_vertex>",`vColor=vec4(1.);vColor.rgb=color;vT=aT;
#ifdef USE_INSTANCING_COLOR
vColor.rgb=mix(color,color*instanceColor,aT.x);
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vT;uniform float uNight;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vT.x>.5?.36:(dot(vColor.rgb,vec3(1.))<.052?.08:.5);").replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${t?"1.":"0."}*(vT.y>1.5?vec3(1.6,.03,.02)*(.12+uNight*1.6):vT.y>.5?vec3(1.,.93,.78)*(uNight*9.):vec3(0.));`)},e}var Bf=["sedan","kei","van","suv","truck","bus"],Fo=(()=>{let t,e=16,n=(s,a)=>s*4096+a,i=(s)=>Math.floor(s/16)+2048;return(s,a)=>{if(!t){t=new Map;for(let o of Z.map.roads)if(ch[o.t]&&!o.b)for(let l=1;l<o.p.length;l++){let c=o.p[l-1],f=o.p[l];for(let p=i(Math.min(c[0],f[0])-8);p<=i(Math.max(c[0],f[0])+8);p++)for(let h=i(Math.min(c[1],f[1])-8);h<=i(Math.max(c[1],f[1])+8);h++){let x=n(p,h);t.has(x)?t.get(x).push([c,f]):t.set(x,[[c,f]])}}}let r=9;for(let[o,l]of t.get(n(i(s),i(a)))||[]){let c=l[0]-o[0],f=l[1]-o[1],p=Lt(((s-o[0])*c+(a-o[1])*f)/(c*c+f*f||1),0,1);r=Math.min(r,Math.hypot(o[0]+c*p-s,o[1]+f*p-a))}return r}})();function Hf(t){let e=(x,m,y)=>{let d=Math.cos(y),u=Math.sin(y);for(let b of[-2.1,0,2.1])for(let v of[-0.84,0.84])if(Fo(x+b*d-v*u,m+b*u+v*d)<1.6)return!0;return!1},n=Bf.slice(0,4).map(kf),i=Fv(),s=zf(!1),a=260,r=new Map,o=en(9),l=new Ie,c=new $t,f=0;Z.parkedAt=[];for(let x of Z.cars){let[m,y]=x,d=Z.hit(m,y);if(m>272&&m<402&&y>-312&&y<-182)continue;if(d&&!["deck","mall"].includes(d.kind))continue;if(!d&&e(m,y,x[2]*Math.PI/180))continue;let u=Math.floor(m/260)+","+Math.floor(y/260);if(!r.has(u))r.set(u,[[],[],[],[]]);let b=o();if(r.get(u)[b<0.3?0:b<0.55?1:b<0.8?2:3].push([x,d]),!d)Z.parkedAt.push([m,y,x[2]*Math.PI/180]);f++}let p=[];for(let[x,m]of r){let[y,d]=x.split(",").map(Number);m.forEach((u,b)=>{if(!u.length)return;let v=new an(n[b],s,u.length),_=new an(i,s,u.length);u.forEach(([A,T],g)=>{let[M,w,N,S,L,C]=A;l.position.set(M,T?T.top-0.62:ne(M,w),w),l.rotation.set(0,-N*Math.PI/180+(o()<0.5?Math.PI:0),0),l.updateMatrix(),v.setMatrixAt(g,l.matrix);let P=bs(S,L,C),B=Math.max(...P),I=Math.min(...P),E=B?(B-I)/B:0,D=P;if(E<0.35){let F=(P[0]+P[1]+P[2])/3;D=F>0.42?[0.62,0.62,0.61]:F>0.16?[0.36,0.37,0.39]:[0.022,0.023,0.027]}else D=P.map((F)=>Lt(F*1.1,0.01,0.7));c.setRGB(...D),v.setColorAt(g,c)}),_.instanceMatrix=v.instanceMatrix,_.instanceColor=v.instanceColor;for(let A of[v,_])A.castShadow=A.receiveShadow=!0,A.computeBoundingSphere(),t.add(A);p.push({x:(y+0.5)*260,z:(d+0.5)*260,A:v,F:_})})}Z.parkedCount=f;let h={on:!0};return h.update=(x)=>{for(let m of p){let y=Math.hypot(x.position.x-m.x,x.position.y,x.position.z-m.z),d=y<300;m.A.visible=h.on&&d,m.F.visible=h.on&&!d&&y<2600}},h}var ch={trunk:5,motorway:9,motorway_link:2,trunk_link:3,secondary:4,tertiary:3.2,tertiary_link:2,unclassified:1.4,residential:0.5},Uv={trunk:15,motorway:21,motorway_link:12,trunk_link:11,secondary:13,tertiary:11.5,tertiary_link:9,unclassified:9,residential:6.5};function Ov(){let t=(o)=>Math.round(o[0]*2)+","+Math.round(o[1]*2),e=new Map,n=Z.map.roads.filter((o)=>ch[o.t]&&o.p.length>1);for(let o of n)o.p.forEach((l,c)=>{let f=t(l);e.set(f,(e.get(f)||0)+(c===0||c===o.p.length-1?2:1))});let i=[],s=new Map,a=Z.map.signals,r=(o,l,c)=>{let f=Math.max(1,l.o?l.l||1:Math.max(1,Math.round((l.l||(l.w>11?4:2))/2))),p=(T)=>l.o?(f===1?0:(f-1)/2-T)*3.2:l.w<5?l.w*0.22:(f-T-0.5)*Math.min(3.2,l.w/2/f),h=o.map((T)=>[T[0],T[1],l.b?T[2]+0.14:ne(T[0],T[1])+0.03]),x=[0];for(let T=1;T<h.length;T++)x.push(x[T-1]+Math.hypot(h[T][0]-h[T-1][0],h[T][1]-h[T-1][1]));let m=x.at(-1);if(m<0.5)return;let y=h.at(-2),d=h.at(-1),u=h[0],b=h[1],v=Math.hypot(d[0]-y[0],d[1]-y[1])||1,_=Math.hypot(b[0]-u[0],b[1]-u[1])||1,A={p:h,S:x,L:m,r:l,lanes:f,off:p,w:ch[l.t],v:Uv[l.t],k0:t(o[0]),k1:t(o.at(-1)),od:[(d[0]-y[0])/v,(d[1]-y[1])/v],id:[(b[0]-u[0])/_,(b[1]-u[1])/_],cars:[]};if(m>24){if(a.find((g)=>Math.hypot(g[0]-d[0],g[1]-d[1])<16))A.sig=Math.abs(A.od[0])>Math.abs(A.od[1])?0:1}if(A.trim0=Math.min(6,m*0.3),A.trim1=Math.min(A.sig!==void 0?9:6,m*0.3),i.push(A),!s.has(A.k0))s.set(A.k0,[]);s.get(A.k0).push(A)};for(let o of n){let l=0;for(let c=1;c<o.p.length;c++)if(c===o.p.length-1||e.get(t(o.p[c]))>1){let f=o.p.slice(l,c+1);if(r(f,o),!o.o)r(f.slice().reverse(),o,!0);l=c}}return{E:i,from:s}}var oa=(t,e,n,i)=>{let s=1,a=t.S;while(s<a.length-1&&a[s]<e)s++;let r=t.p[s-1],o=t.p[s],l=a[s]-a[s-1]||1,c=Lt((e-a[s-1])/l,0,1),f=(o[0]-r[0])/l,p=(o[1]-r[1])/l,h=t.off(n);return i[0]=r[0]+(o[0]-r[0])*c+p*h,i[1]=r[2]+(o[2]-r[2])*c,i[2]=r[1]+(o[1]-r[1])*c-f*h,i[3]=f,i[4]=p,i};function Gf(t,e=420){let{E:n,from:i}=Ov(),s=en(21),a=n.filter((w)=>w.w>=1.4&&w.L>20),r=a.reduce((w,N)=>w+N.L*N.w,0),o=()=>{let w=s()*r;for(let N of a)if(w-=N.L*N.w,w<0)return N;return a[0]},l=(w)=>{let N=(i.get(w.k1)||[]).filter((P)=>!(P.k1===w.k0&&P.r===w.r));if(!N.length)return null;let S=0,L=N.map((P)=>{let B=P.id[0]*w.od[0]+P.id[1]*w.od[1],I=B<-0.55?0.001:(0.12+(B+1)*0.5)**2.5*P.w;return S+=I,I}),C=s()*S;for(let P=0;P<N.length;P++)if(C-=L[P],C<=0)return N[P];return N.at(-1)},c=[[0.62,0.62,0.61],[0.62,0.62,0.61],[0.58,0.58,0.57],[0.02,0.021,0.025],[0.02,0.021,0.025],[0.34,0.35,0.37],[0.5,0.51,0.53],[0.03,0.06,0.16],[0.38,0.02,0.02],[0.16,0.11,0.07],[0.1,0.22,0.3],[0.55,0.47,0.32]],f=[4.5,3.4,4.7,4.45,6,10.4],p=zf(!0),h=[],x=[0,0,0,0,0,0],m=new Ie,y=new $t;for(let w=0;w<e;w++){let N=s(),S=N<0.26?0:N<0.5?1:N<0.72?2:N<0.88?3:N<0.97?4:5,L=o();h.push({k:S,i:x[S]++,e:L,s:s()*L.L,lane:s()*L.lanes|0,v:L.v*0.7,c:S===5?[0.72,0.76,0.7]:S===4?[0.7,0.72,0.74]:c[s()*c.length|0],n:l(L),con:0,vf:0.85+s()*0.3,y:null,dg:0,dodge:0,wt:0})}let d=Bf.map((w,N)=>{let S=new an(kf(w),p,Math.max(1,x[N]));return S.count=x[N],S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,t.add(S),S});for(let w of h)y.setRGB(...w.c),d[w.k].setColorAt(w.i,y);let u=[],b=[],v=[],_=[],A={on:!0,cars:h,E:n,ob:null},T=[0.9,0.76,0.88,0.93,1.05,1.26],g=(w,N)=>{let S=A.ob,L=S.x-w.x,C=S.z-w.z;if(!(Math.abs(L)+Math.abs(C)<60)||Math.abs(S.y-w.py)>3)return w.dodge=w.wt=0,null;let P=Math.cos(w.h),B=Math.sin(w.h),I=L*P-C*B,E=L*B+C*P,D=Math.abs(Math.cos(S.h-w.h)),F=Math.abs(Math.sin(S.h-w.h)),k=D*S.hl+F*S.hw+f[w.k]/2,H=D*S.hw+F*S.hl+T[w.k]+0.25;if(w.dodge)if(I<-k-1.5||Math.abs(S.v)>1.5)w.dodge=0;else return[1e9,0,3];if(I<0||I-k>45||Math.abs(E)>H)return w.wt=0,null;if(w.wt=w.v<0.5&&Math.abs(S.v)<0.3&&I-k<8?w.wt+N:0,w.wt>2.5){let V=w.dg+E+H+0.15;if(V<4.6&&!h.some((z)=>{if(z===w||Math.cos(z.h-w.h)>-0.3)return!1;let it=z.x-w.x,st=z.z-w.z,et=it*P-st*B;return et>0&&et<40&&Math.abs(it*B+st*P-V)<2.4}))w.dodge=V;else w.wt=1.5}return[Math.max(0.01,I-k),S.v*Math.cos(S.h-w.h),1e9]},M=(w)=>{let N=w.e;if(w.con){let S=Lt(w.con/w.cl,0,1),L=1-S,C=(z,it,st)=>it*it*it*w.P[st]+3*it*it*z*w.A[st]+3*it*z*z*w.B[st]+z*z*z*w.Q[st],P=C(S,L,0),B=C(S,L,1),I=C(S,L,2),E=0.02,D=Math.min(1,S+0.02),F=D-0.02,k=C(D,1-D,0)-C(F,1-F,0),H=C(D,1-D,2)-C(F,1-F,2),V=C(D,1-D,1)-C(F,1-F,1);w.x=P,w.py=B,w.z=I,w.h=Math.atan2(-H,k),w.pi=Math.atan2(V,Math.hypot(k,H)||1)}else{let S=f[w.k]*0.3;oa(N,w.s+S,w.lane,u),oa(N,w.s-S,w.lane,b);let L=u[0]-b[0],C=u[2]-b[2];if(w.x=(u[0]+b[0])/2,w.py=(u[1]+b[1])/2,w.z=(u[2]+b[2])/2,Math.hypot(L,C)>0.3)w.h=Math.atan2(-C,L),w.pi=Math.atan2(u[1]-b[1],Math.hypot(L,C));else w.h=Math.atan2(-u[4],u[3]),w.pi=0}if(w.dg)w.x+=Math.sin(w.h)*w.dg,w.z+=Math.cos(w.h)*w.dg;m.position.set(w.x,w.py,w.z),m.rotation.set(0,w.h-(w.tw||0),w.pi,"YZX"),m.updateMatrix(),d[w.k].setMatrixAt(w.i,m.matrix)};return A.update=(w,N)=>{if(d.forEach((S)=>S.visible=A.on&&S.count>0),!A.on)return;w=Math.min(w,0.1);for(let S of n)S.cars.length=0;for(let S of h)if(!S.con)S.e.cars.push(S);for(let S of n)if(S.cars.length>1)S.cars.sort((L,C)=>C.s-L.s);for(let S of h){let L=S.e,C=1e9,P=0;if(!S.con){for(let V of L.cars)if(V!==S&&V.lane===S.lane&&V.s>S.s){let z=V.s-S.s-(f[V.k]+f[S.k])/2;if(z<C)C=z,P=V.v}let H=L.L-L.trim1-S.s;if(L.sig!==void 0&&Z.phase(L.sig,N)>0&&H>-1&&H-f[S.k]/2<C){if(!(Z.phase(L.sig,N)===1&&H<S.v*1.4))C=Math.max(0.01,H-f[S.k]/2+1.6),P=0}if(S.n&&C>1e8){for(let V of S.n.cars)if(V.lane===Math.min(S.lane,S.n.lanes-1)){let z=H+L.trim1+V.s-(f[V.k]+f[S.k])/2;if(z<C&&z>-2)C=z,P=V.v}}}let B=L.v*S.vf;if(A.ob&&S.x!==void 0){let H=g(S,w);if(H){if(H[0]<C)C=H[0],P=H[1];B=Math.min(B,H[2])}let V=Lt(S.dodge-S.dg,-S.v*w,S.v*w);S.dg=Math.abs(S.dodge-S.dg)<0.004?S.dodge:S.dg+V,S.tw=Ht(S.tw||0,Math.atan(V/Math.max(0.02,S.v*w))*0.6,1-Math.exp(-w*5))}if(S.n){let H=1-(S.n.id[0]*L.od[0]+S.n.id[1]*L.od[1]),V=S.con?0:L.L-L.trim1-S.s;if(H>0.15){let z=H>0.7?4.2:7.5;B=Math.min(B,Math.sqrt(z*z+4.4*Math.max(0,V)))}}let I=2.2,E=S.v-P,D=I+Math.max(0,S.v*1.25+S.v*E/(2*Math.sqrt(4.16))),F=1.7*(1-(S.v/B)**4-(C<1e8?(D/Math.max(C,0.4))**2:0));F=Lt(F,-7,1.8),S.v=Math.max(0,S.v+F*w);let k=S.v*w;if(S.con){if(S.con+=k,S.con>=S.cl){let H=S.con-S.cl;S.e=S.ne,S.lane=S.nl,S.s=S.e.trim0+H,S.con=0,S.n=l(S.e)}}else if(S.s+=k,S.s>=L.L-L.trim1){let H=S.n;if(!H){let V=o();S.e=V,S.s=s()*V.L*0.5,S.lane=s()*V.lanes|0,S.n=l(V)}else{let V=Math.min(S.lane,H.lanes-1);oa(L,L.L-L.trim1,S.lane,v),oa(H,H.trim0,V,_);let z=Math.hypot(v[0]-_[0],v[2]-_[2]),it=z*0.38;S.P=[v[0],v[1],v[2]],S.Q=[_[0],_[1],_[2]],S.A=[v[0]+v[3]*it,v[1],v[2]+v[4]*it],S.B=[_[0]-_[3]*it,_[1],_[2]-_[4]*it],S.cl=Math.max(0.5,z*1.06),S.con=0.001,S.ne=H,S.nl=V}}M(S)}d.forEach((S)=>{S.instanceMatrix.needsUpdate=!0})},A}function kv(){let t=new we({aL:2}),n=(l,c,f,p)=>{t.col=l,t.cur.aL=c;let h=t.count;p.forEach(([x,m,y,d=0],u)=>{let b=p[Math.max(0,u-1)],v=p[Math.min(p.length-1,u+1)],_=(b[1]-v[1])/Math.max(0.02,v[0]-b[0]);for(let A=0;A<=10;A++){let T=A/10*6.2832,g=Math.cos(T),M=Math.sin(T),w=g/m,N=M/y,S=Math.hypot(w,N),L=Lt(_,-3,3),C=Math.hypot(1,L);t.v(d+g*m,x,f+M*y,w/S/C,L/C,N/S/C)}});for(let x=0;x<p.length-1;x++)for(let m=0;m<10;m++){let y=h+x*11+m;t.i.push(y,y+10+1,y+1,y+1,y+10+1,y+10+2)}},i=[1,1,1],s=[0.5,0.5,0.95],a=[0.52,0.34,0.24],r=[0.018,0.014,0.012],o=[0.04,0.04,0.045];for(let l of[1,-1])n(s,[l,0.88],l*0.085,[[0.07,0.05,0.048],[0.3,0.056,0.054,-0.01],[0.48,0.062,0.06],[0.7,0.078,0.076],[0.9,0.092,0.088]]),n(o,[l,0.88],l*0.088,[[0,0.125,0.046,0.045],[0.045,0.122,0.046,0.045],[0.085,0.07,0.042,0.01],[0.1,0.02,0.02,0]]),n(i,[-2*l,1.4],l*0.186,[[0.98,0.036,0.036,0.03],[1.15,0.044,0.043,0.01],[1.32,0.052,0.05],[1.42,0.046,0.044],[1.45,0.015,0.015]]),n(a,[-2*l,1.4],l*0.186,[[0.8,0.012,0.01,0.05],[0.84,0.034,0.018,0.05],[0.92,0.03,0.024,0.04],[0.99,0.028,0.028,0.03]]);return n(i,[0,0],0,[[0.86,0.105,0.165],[0.95,0.108,0.165],[1.08,0.102,0.15],[1.24,0.118,0.172],[1.36,0.11,0.196],[1.43,0.08,0.158],[1.47,0.05,0.06]]),n(a,[0,0],0,[[1.44,0.046,0.046],[1.5,0.046,0.046,0.008],[1.52,0.062,0.054,0.018],[1.56,0.08,0.066,0.014],[1.62,0.09,0.074,0.006],[1.68,0.086,0.072],[1.72,0.05,0.045]]),n(r,[0,0],0,[[1.53,0.05,0.07,-0.045],[1.6,0.07,0.082,-0.035],[1.65,0.09,0.084,-0.018],[1.7,0.092,0.08,-0.008],[1.735,0.066,0.058,-0.008],[1.75,0.008,0.008,-0.008]]),t.geo()}function Wf(t,e=260){let n=Z.map.roads.filter((m)=>/footway|pedestrian|path/.test(m.t)&&!m.b&&m.p.length>1),i=en(31),s=[[288,440,150,5],[600,760,230,3],[-600,-420,260,1.6],[120,250,300,1.2]],a=n.map((m)=>{let y=0;for(let b=1;b<m.p.length;b++)y+=Math.hypot(m.p[b][0]-m.p[b-1][0],m.p[b][1]-m.p[b-1][1]);let d=m.p[m.p.length>>1],u=0.12;for(let b of s)u+=b[3]*Math.exp(-(((d[0]-b[0])**2+(d[1]-b[1])**2)/(b[2]*b[2])));return{r:m,l:y,w:y*u}}).filter((m)=>m.l>12),r=a.reduce((m,y)=>m+y.w,0),o=new an(kv(),new ye({vertexColors:!0,roughness:0.9}),e),l=new Oi(new Float32Array(e),1);o.geometry.setAttribute("aP",l),o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,t.add(o),o.material.onBeforeCompile=(m)=>{m.uniforms.uTime=xe.uTime,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aL;attribute float aP;uniform float uTime;`).replace("#include <color_vertex>","vColor=vec4(1.);float hp=fract(aP*7.31);vColor.rgb=color.r>.9?instanceColor.rgb:color.b>.9?(hp<.35?vec3(.035,.05,.10):hp<.65?vec3(.02,.02,.024):hp<.82?vec3(.36,.30,.21):vec3(.14,.15,.16)):color;").replace("#include <begin_vertex>",`#include <begin_vertex>
if(aL.y>0.){float an=sin(uTime*6.4+aP)*(abs(aL.x)>1.5?.42:.5)*sign(aL.x);float y=transformed.y-aL.y;transformed.x+=-y*sin(an);transformed.y=aL.y+y*cos(an);}transformed.y+=abs(sin(uTime*6.4+aP))*.03;`)};let c=new $t,f=[15921906,2106412,2968184,11086635,11580600,7043666,13219994,3817286,13908024,8360875],p=[];for(let m=0;m<e;m++){let y=i()*r,d=a[0];for(let u of a)if(y-=u.w,y<0){d=u;break}p.push({s:d,d:i()*d.l,dir:i()<0.5?1:-1,v:1.05+i()*0.5,o:(i()-0.5)*1.8,k:0.93+i()*0.14}),l.array[m]=i()*6.28,c.setRGB(...In(f[i()*f.length|0])),o.setColorAt(m,c)}let h=new Ie,x={on:!0,ob:null};return x.update=(m,y,d)=>{if(o.visible=x.on&&d.position.y<420,!o.visible)return;p.forEach((u,b)=>{if(u.d+=u.dir*u.v*m,u.d>u.s.l||u.d<0)u.dir*=-1,u.d=Lt(u.d,0,u.s.l);let v=u.s.r.p,_=x.ob,A=u.d,T=1,g=0;for(;T<v.length;T++){if(g=Math.hypot(v[T][0]-v[T-1][0],v[T][1]-v[T-1][1]),A<=g||T===v.length-1)break;A-=g}let M=v[T-1],w=v[T],N=Lt(A/(g||1),0,1),S=(w[0]-M[0])/(g||1),L=(w[1]-M[1])/(g||1),C=M[0]+(w[0]-M[0])*N+L*u.o,P=M[1]+(w[1]-M[1])*N-S*u.o;if(_){let B=C-_.x,I=P-_.z,E=Math.cos(_.h),D=Math.sin(_.h),F=B*E-I*D,k=B*D+I*E,H=Math.abs(B)+Math.abs(I)<40&&F<_.hl+1+Math.max(0,_.v*1.3)&&F>-_.hl-1+Math.min(0,_.v*1.3)&&Math.abs(k)<_.hw+0.9,V=H?(_.hw+0.9)*(k<0?-1:1)-k:0,z=1-Math.exp(-m*(H?9:1.5));u.ax=Ht(u.ax||0,V*D,z),u.az=Ht(u.az||0,V*E,z),C+=u.ax,P+=u.az}h.position.set(C,ne(C,P),P),h.rotation.set(0,Math.atan2(-L*u.dir,S*u.dir),0),h.scale.setScalar(Z.hit(C,P)?0:u.k),h.updateMatrix(),o.setMatrixAt(b,h.matrix)}),o.instanceMatrix.needsUpdate=!0},x}var Kf='"BIZ UDPGothic","Hiragino Sans","Yu Gothic UI",Meiryo,sans-serif',ir=(t)=>new ye({vertexColors:!0,roughness:0.8,...t});var hh=[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}],ys=(t,e=0.9,n={})=>{let i=new ye({map:t,roughness:0.55,emissiveMap:t,emissive:16777215,emissiveIntensity:0,...n});return Yf.push([i,e]),i},Yf=[],Jf=()=>{for(let[t,e]of Yf)t.emissiveIntensity=xe.uNight.value*e},Oo=(t,e,n)=>Ln(t,e,n,{flipY:!1,generateMipmaps:!0,minFilter:Jn});function Zf(t){let e=(i,s,a)=>Math.hypot(t.cx-i,t.cz-s)<a;if(t.cx>-775&&t.cx<-472&&t.cz>-712&&t.cz<-422&&t.a>900)return t.solid=!0,!0;if(Math.hypot(t.cx+620,t.cz+566)<330&&t.a<700&&t.h<9&&t.cx>-850&&t.cz<-372)return t.wall=15000284,"staP";let n=Z.map.toll;if(n?.length&&Math.hypot(t.cx-n.reduce((i,s)=>i+s[0],0)/n.length,t.cz-n.reduce((i,s)=>i+s[1],0)/n.length)<40&&t.a>500&&t.h<12)return Z.tollB=t,!0;if(t.use===10&&t.a<420&&t.h<16)t.wall??=15132646;if(t.use===10){if(e(288.2,453.1,3))return t.solid=!0,Z.sta=t,!0;if(e(323.9,528.8,3)||e(306.8,424.9,3)||e(300.4,450.7,3)||e(331.5,493.8,3)||e(292.9,511.6,3))return!0;if(e(314.1,474.6,3))return"staP";if(e(260.1,464.8,3))return!0;if(t.a<420&&t.h<16)return"staP"}if(e(605.2,832.5,5)||t.use===4&&t.a>6000)return"mall";if(e(583.2,683.4,4)||e(452.2,622.2,4))return!0;return!1}function $f(){let t=Z.map.rails.filter((u)=>!u.y&&!u.t),e=t.find((u)=>Math.hypot(u.p[0][0]-493,u.p[0][1]-825)<4),n=t.find((u)=>Math.hypot(u.p.at(-1)[0]-497,u.p.at(-1)[1]-824)<4);if(!e||!n){Z.trench=null;return}let i=e.p.slice().reverse(),s=n.p,a=[],r=0,o=12,l=(u,b)=>{let v=[0];for(let g=1;g<u.length;g++)v.push(v[g-1]+Math.hypot(u[g][0]-u[g-1][0],u[g][1]-u[g-1][1]));let _=b*v.at(-1),A=1;while(A<v.length-1&&v[A]<_)A++;let T=(_-v[A-1])/(v[A]-v[A-1]||1);return[u[A-1][0]+(u[A][0]-u[A-1][0])*T,u[A-1][1]+(u[A][1]-u[A-1][1])*T]};for(let u=0;u<=o;u++){let b=l(i,u/o),v=l(s,u/o);a.push([(b[0]+v[0])/2,(b[1]+v[1])/2,Math.hypot(b[0]-v[0],b[1]-v[1])])}let c=a.length,f=a[c-1],p=a[c-2],h=Math.hypot(f[0]-p[0],f[1]-p[1]),x=[(f[0]-p[0])/h,(f[1]-p[1])/h],m=a.map((u)=>u.slice());m.push([f[0]+x[0]*170,f[1]+x[1]*170,4]);let y=0;for(let u=1;u<c;u++)y+=Math.hypot(a[u][0]-a[u-1][0],a[u][1]-a[u-1][1]);let d=0;m.forEach((u,b)=>{if(b&&b<c)d+=Math.hypot(u[0]-m[b-1][0],u[1]-m[b-1][1]);let v=b>=c?1:d/y;u[2]=7.4*Lt((v-0.3)/0.7,0,1)**1.15}),Z.trench={pts:m,cut:c-1,half:5,dir:x,end:f,from:Math.floor(o*0.3)},Z.trenchDepth=(u,b)=>{if(u<380||u>640||b<630||b>1010)return 0;let v=9,_=0;for(let A=0;A<m.length-1;A++){let T=m[A],g=m[A+1],M=g[0]-T[0],w=g[1]-T[1],N=Lt(((u-T[0])*M+(b-T[1])*w)/(M*M+w*w),0,1),S=Math.hypot(u-T[0]-M*N,b-T[1]-w*N);if(S<v)v=S,_=T[2]+(g[2]-T[2])*N}return v<7?_:0}}function zv(t){let e=Z.trench;if(!e)return;let n=new we,i=[0.4,0.39,0.365],s=[0.17,0.155,0.14],a=e.pts,r=e.half+0.25,o=(d)=>{let u=a[Math.max(0,d-1)],b=a[Math.min(a.length-1,d+1)],v=Math.hypot(b[0]-u[0],b[1]-u[1]);return[(b[1]-u[1])/v,-(b[0]-u[0])/v]};for(let d=e.from;d<e.cut;d++){let u=a[d],b=a[d+1],v=o(d),_=o(d+1),A=(S)=>ne(S[0],S[1]),T=(S,L,C,P)=>[S[0]+L[0]*C,P,S[1]+L[1]*C],g=A(u),M=A(b),w=g-u[2]-0.02,N=M-b[2]-0.02;n.col=s,n.quad(T(u,v,r,w),T(b,_,r,N),T(b,_,-r,N),T(u,v,-r,w));for(let S of[1,-1]){let L=(E,D,F,k)=>T(E,D,F*S,k),C=(E,D,F,k)=>S>0?n.quad(E,D,F,k):n.quad(D,E,k,F);n.col=i;let P=1.05;C(L(b,_,r,N),L(u,v,r,w),L(u,v,r,g+P),L(b,_,r,M+P)),C(L(u,v,r+0.35,g-0.6),L(b,_,r+0.35,M-0.6),L(b,_,r+0.35,M+P),L(u,v,r+0.35,g+P)),C(L(b,_,r,M+P),L(u,v,r,g+P),L(u,v,r+0.35,g+P),L(b,_,r+0.35,M+P)),n.col=[0.3,0.36,0.34];let B=Math.hypot(b[0]-u[0],b[1]-u[1]),I=Math.round(B/2.4);for(let E=0;E<I;E++){let D=E/I,F=Ht(u[0]+v[0]*(r+0.17)*S,b[0]+_[0]*(r+0.17)*S,D),k=Ht(u[1]+v[1]*(r+0.17)*S,b[1]+_[1]*(r+0.17)*S,D),H=Ht(g,M,D)+P;n.bar([F,H,k],[F,H+1.2,k],0.03)}for(let E of[0.15,0.65,1.18])n.bar(L(u,v,r+0.17,g+P+E),L(b,_,r+0.17,M+P+E),0.022)}}let l=a[e.cut],c=o(e.cut),f=ne(l[0],l[1]),p=f-l[2],h=(d,u)=>[l[0]+c[0]*d,u,l[1]+c[1]*d];n.col=i,n.quad(h(-r,p+5.4),h(r,p+5.4),h(r,f+1.05),h(-r,f+1.05)),n.quad(h(r,p+5.4),h(-r,p+5.4),h(-r,f+1.05),h(r,f+1.05)),n.col=[0.004,0.004,0.005];let x=e.dir,m=(d,u)=>[l[0]+c[0]*d+x[0]*30,u,l[1]+c[1]*d+x[1]*30];n.quad(m(-r,p),m(r,p),m(r,p+6),m(-r,p+6)),n.quad(m(r,p),m(-r,p),m(-r,p+6),m(r,p+6));for(let d of[1,-1])n.quad(h(r*d,p),m(r*d,p),m(r*d,p+6),h(r*d,p+6)),n.quad(m(r*d,p),h(r*d,p),h(r*d,p+6),m(r*d,p+6));n.quad(h(-r,p+5.4),m(-r,p+5.4),m(r,p+5.4),h(r,p+5.4)),n.quad(h(-r,p),h(r,p),m(r,p),m(-r,p)),n.quad(h(-r,p),m(-r,p),m(r,p),h(r,p));let y=new pe(n.geo(),ir({roughness:0.95,side:Fe}));y.castShadow=y.receiveShadow=!0,t.add(y)}var dh="#1c4fa3";function Bv(t,e,n){let i=Math.min(20,4096/t);return Oo(Math.round(t*i),Math.round(e*i),(s,a,r)=>{let o=en(t*97|0);s.scale(i,i),s.fillStyle="#e9ebec",s.fillRect(0,0,t,e);for(let c=0;c<t;c+=3.6)for(let f=0;f<e;f+=1.2)s.fillStyle=`rgba(${o()<0.5?"255,255,255":"150,160,170"},${0.05+o()*0.09})`,s.fillRect(c,f,3.6,1.2);s.fillStyle="rgba(90,98,106,.55)";for(let c=0;c<t;c+=3.6)s.fillRect(c,0,0.045,e);for(let c=0;c<e;c+=1.2)s.fillRect(0,c,t,0.035);let l=s.createLinearGradient(0,0,0,e);l.addColorStop(0,"rgba(120,120,110,.16)"),l.addColorStop(0.12,"rgba(120,120,110,0)"),l.addColorStop(0.75,"rgba(120,120,110,0)"),l.addColorStop(1,"rgba(90,90,80,.2)"),s.fillStyle=l,s.fillRect(0,0,t,e),n(s,t,e)})}var Gn=(t,e,n,i,s,a=dh,r="bold",o="left")=>{t.fillStyle=a,t.font=`${r} ${s}px ${Kf}`,t.textAlign=o,t.fillText(e,n,i)},Uo=(t,e,n,i)=>{t.save(),t.translate(e,n),t.transform(1,0,-0.22,1,0,0),t.scale(1.5,1),Gn(t,"SR",0,0,i,dh,"900"),t.restore()},Hn=(t,e,n,i,s=1.35)=>{t.fillStyle="#8f999f",t.fillRect(e-0.12,n-0.12,i+0.24,s+0.24),t.fillStyle="#1f2f3a",t.fillRect(e,n,i,s);for(let a=e;a<e+i;a+=1.8)t.fillStyle=`rgba(120,160,185,${0.18+a*7.3%1*0.25})`,t.fillRect(a+0.06,n+0.05,1.68,s-0.1),t.fillStyle="#a9b1b5",t.fillRect(a,n,0.08,s);t.fillStyle="#a9b1b5",t.fillRect(e,n+s*0.32,i,0.06)},Vf=(t,e,n,i,s)=>{t.fillStyle="#5d676e",t.fillRect(e,n,i,s),t.fillStyle="rgba(0,0,0,.25)";for(let a=n;a<n+s;a+=0.22)t.fillRect(e,a,i,0.05)},qf=(t,e,n,i,s)=>{let a=t.createLinearGradient(0,n,0,n+s);a.addColorStop(0,"#12181c"),a.addColorStop(1,"#39434a"),t.fillStyle=a,t.fillRect(e,n,i,s);for(let r=e+1;r<e+i-0.5;r+=2.4)t.fillStyle="rgba(190,210,220,.13)",t.fillRect(r,n+0.4,1.9,s-0.4)},lh=(t,e,n,i=1)=>{Gn(t,"浦和美園駅",e,n,2.05*i),Gn(t,"Urawa-misono Sta.",e+0.05,n+1.35*i,0.98*i)},Xf=(t,e,n,i,s,a)=>{t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip();let r=t.createLinearGradient(e,n,e,n+s);if(a)r.addColorStop(0,"#1d3b22"),r.addColorStop(1,"#3f7f37");else r.addColorStop(0,"#c9a57c"),r.addColorStop(1,"#6d4a30");t.fillStyle=r,t.fillRect(e,n,i,s);for(let p=0;p<7;p++)t.fillStyle=a?`rgba(120,190,90,${p%2?0.12:0.02})`:`rgba(60,36,20,${p%2?0.13:0.03})`,t.beginPath(),t.moveTo(e+i*(p/7),n+s*0.45),t.lineTo(e+i*((p+1)/7),n+s*0.45),t.lineTo(e+i*(p*0.24-0.1),n+s),t.lineTo(e+i*((p-1)*0.24-0.1),n+s),t.fill();t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=0.13,t.beginPath(),t.ellipse(e+i*0.62,n+s*0.8,i*0.34,s*0.13,-0.05,0,7),t.stroke();let o=e+i*(a?0.24:0.62),l=n+s*(a?0.32:0.36),c=Math.min(i,s)*0.17,f=t.createRadialGradient(o-c*0.3,l-c*0.4,c*0.1,o,l,c);f.addColorStop(0,"#fff"),f.addColorStop(1,a?"#b9bdb6":"#c8ab86"),t.fillStyle=f,t.beginPath(),t.arc(o,l,c,0,7),t.fill(),t.fillStyle=a?"#222":"#4a3020";for(let p=0;p<6;p++){let h=p*1.2566+0.3,x=p?c*0.72:0;t.beginPath();for(let m=0;m<5;m++){let y=h+m*1.2566;t.lineTo(o+Math.cos(h)*x+Math.cos(y)*c*0.24,l+Math.sin(h)*x+Math.sin(y)*c*0.24)}t.fill()}Gn(t,"2002",e+i-0.5,n+s-0.55,s*0.17,"#fff","900","right"),t.restore()};function Hv(t,e){let n=Z.sta;if(!n)return;let i=ne(288,453)-0.05,s=n.h,a=i+s,r=Z.map.region,o=new We;t.add(o);let l=(E,D,F,k,H,V,z=0,it=0.16)=>{let st=Math.hypot(F-E,k-D),et=new we({uv:2});et.quad([E,i+z-0.4,D],[F,i+z-0.4,k],[F,i+z+H,k],[E,i+z+H,D],hh);let ot=new pe(et.geo(),ys(Bv(st,H,V),it,{roughness:0.5}));return ot.castShadow=ot.receiveShadow=!0,ot.userData.b=n,o.add(ot),Z.extraPick.push(ot),ot},c=(E,D,F)=>{E.fillStyle="#aeb3b5",E.fillRect(0,F-5.4,D,0.5)};l(241.9,416.7,272,469,s,(E,D)=>{c(E,D,s),Xf(E,12,2.2,9.5,12.4,!1),Uo(E,26,7.6,3.1),lh(E,35.5,6.4),Hn(E,48.5,4.4,11.8),Hn(E,36,9.6,24);for(let F=2;F<D-4;F+=6.2)qf(E,F,s-4.7,5.2,4.7)}),l(272,469,299.1,516.5,s,(E,D)=>{c(E,D,s),Hn(E,0,4.4,40),Hn(E,0,9.6,16);for(let F=1;F<D-24;F+=6.2)qf(E,F,s-4.7,5.2,4.7)}),l(299.1,516.5,330.6,498.4,s,(E,D)=>{Uo(E,4.2,7.4,3),Hn(E,13.5,4.6,5),lh(E,21,6,0.92),Hn(E,6.5,10.2,20),Hn(E,32.6,5.2,1.7)}),l(330.6,498.4,317.4,485.3,s,(E,D)=>{c(E,D,s),Hn(E,3,5,12),Hn(E,3,10.2,12)}),l(317.4,485.3,290.1,437.4,s,(E,D)=>{c(E,D,s),Hn(E,3,4.4,40),Hn(E,3,9.6,36);for(let F=1;F<D-4;F+=5.8)Vf(E,F,s-4.7,4.9,4.7)}),l(290.1,437.4,269.2,401.1,s,(E,D)=>{c(E,D,s),Uo(E,1,7,2.6),lh(E,8.8,6,0.9),Xf(E,21.5,2.4,15,8.4,!0);for(let F=1;F<D-4;F+=5.8)Vf(E,F,s-4.7,4.9,4.7)}),l(269.2,401.1,241.9,416.7,s,(E,D)=>{Uo(E,5,7.6,3),Hn(E,16,4.4,10),E.fillStyle="#12181c",E.fillRect(3,s-6.2,D-6,6.2)});let f=[[241.9,416.7],[272,469],[299.1,516.5],[330.6,498.4],[317.4,485.3],[290.1,437.4],[269.2,401.1]],p=new we({uv:2}),h=1,x=1,m=(E)=>[(E[0]-r.x0)/(r.x1-r.x0)*2-h,(E[1]-r.z0)/(r.z1-r.z0)*2-x];for(let E of f)p.v(E[0],a-0.7,E[1],0,1,0,{uv:m(E)});for(let E of Ai.triangulateShape(f.map((D)=>new te(D[0],D[1])),[])){let[D,F,k]=E.map((V)=>f[V]),H=(F[0]-D[0])*(k[1]-D[1])-(F[1]-D[1])*(k[0]-D[0])<0;p.i.push(E[0],E[H?1:2],E[H?2:1])}let y=new pe(p.geo(),new ye({map:e.g[x*2+h],roughness:0.9}));y.receiveShadow=!0,o.add(y);let d=new we,u=Math.atan2(99.80000000000001,57.20000000000002),b=[0.8,0.82,0.83],v=Math.cos(u),_=Math.sin(u),A=(E,D,F)=>[255.5+v*E-_*D,i+F,409+_*E+v*D];d.col=[0.78,0.79,0.79];for(let E=0;E<f.length;E++){let D=f[E],F=f[(E+1)%f.length];d.bar([D[0],a-0.02,D[1]],[F[0],a-0.02,F[1]],0.16),d.quad([F[0],a-0.8,F[1]],[D[0],a-0.8,D[1]],[D[0],a,D[1]],[F[0],a,F[1]])}d.col=[0.7,0.71,0.7];for(let[E,D,F,k,H]of[[27,5,9,1.5,2],[27,1,9,1.5,1.4],[33,5,2.2,1.8,6],[36,-1,8,1.4,2.4],[40,5,8,1.6,1.6],[96,2,10,1.4,1.5],[102,2,4,1.6,4],[102,-5,2,1.2,2]]){let V=A(E,D,s-0.7);d.box(V[0],V[1],V[2],F,k,H,u)}d.col=[0.03,0.045,0.09];for(let E=0;E<4;E++){let D=A(79+E*4.2,0,s-0.1),F=Math.cos(u),k=Math.sin(u);d.box(D[0],D[1],D[2],3.4,0.08,17,u,!0)}d.col=[0.55,0.56,0.57];for(let[E,D,F]of[[62,3,9],[68,3,8.4],[74,5,9.5],[112,-9,5]]){let k=A(E,D,s-0.7);d.cyl(k[0],k[1],k[2],0.1,F,6,0.05);for(let H=0;H<3;H++)d.box(k[0],k[1]+F*0.6+H*0.9,k[2],0.5,0.7,0.5,u)}let T=(E,D,F,k,H,V=4.5)=>{let z=Math.hypot(D[0]-E[0],D[1]-E[1]),it=(D[0]-E[0])/z,st=(D[1]-E[1])/z,et=(Mt,It,Y)=>[E[0]+it*Mt-st*It,i+Y,E[1]+st*Mt+it*It],ot=F/2,xt=(Mt)=>Mt<V?k:Ht(k,H,(Mt-V)/(z-V));for(let Mt of[1,-1]){let It=(mt,vt,dt,St)=>Mt>0?d.quad(mt,vt,dt,St):d.quad(vt,mt,St,dt),Y=Math.round(z/2.2);for(let mt=0;mt<Y;mt++){let vt=z*mt/Y,dt=z*(mt+1)/Y,St=(Ut)=>Math.max(-0.3,xt(Ut)-3.3),Pt=xt(vt),Ft=xt(dt);if(d.col=b,It(et(vt,ot*Mt,-0.3),et(dt,ot*Mt,-0.3),et(dt,ot*Mt,Math.max(0,St(dt)+1)),et(vt,ot*Mt,Math.max(0,St(vt)+1))),vt>=V-1)d.col=[0.06,0.09,0.11],It(et(vt,ot*Mt,Math.max(0,St(vt)+1)),et(dt,ot*Mt,Math.max(0,St(dt)+1)),et(dt,ot*Mt,Ft-0.5),et(vt,ot*Mt,Pt-0.5)),d.col=[0.62,0.65,0.67],d.bar(et(dt,ot*Mt,Math.max(0,St(dt)+1)),et(dt,ot*Mt,Ft-0.5),0.06);d.col=b,It(et(vt,ot*Mt,Pt-0.5),et(dt,ot*Mt,Ft-0.5),et(dt,ot*Mt,Ft),et(vt,ot*Mt,Pt))}}let Gt=6;for(let Mt=0;Mt<Gt;Mt++){let It=-ot+F*Mt/Gt,Y=-ot+F*(Mt+1)/Gt,mt=(vt)=>0.9*(1-(vt/ot)**2);d.col=[0.66,0.7,0.73],d.quad(et(V,Y,k+mt(Y)),et(z,Y,H+mt(Y)),et(z,It,H+mt(It)),et(V,It,k+mt(It))),d.quad(et(0,Y,k+mt(Y)),et(V,Y,k+mt(Y)),et(V,It,k+mt(It)),et(0,It,k+mt(It))),d.col=b,d.quad(et(0,It,k-0.9),et(0,Y,k-0.9),et(0,Y,k+mt(Y)),et(0,It,k+mt(It)))}d.col=[0.3,0.31,0.32];for(let Mt of[1,-1]){let It=et(0.3,(ot-0.5)*Mt,0);d.box(It[0],i-0.3,It[2],0.8,k-0.6,1,Math.atan2(st,it))}return d.col=[0.012,0.014,0.017],d.quad(et(0.6,-ot+0.8,-0.2),et(0.6,ot-0.8,-0.2),et(0.6,ot-0.8,k-0.9),et(0.6,-ot+0.8,k-0.9)),et};T([341.2,507.4],[327,482.6],5,4.2,14.2),T([277,483.6],[292,509.2],5.4,4.2,14.2),T([308.8,536.6],[296.6,515.2],5,4.2,14.2);for(let[E,D,F]of[[[327,482.6],[321.6,484],14.2],[[292,509.2],[297.5,513.5],14.2]])d.col=b,d.box((E[0]+D[0])/2,i+7.2,(E[1]+D[1])/2,6.5,F-6.4,6.4,u,!0);let g=[301.5,515.1],M=[323.3,502.7],w=[343.5,544.1],N=[327.5,553.3],S=(E,D,F)=>[Ht(Ht(g[0],M[0],E),Ht(N[0],w[0],E),D),i+F,Ht(Ht(g[1],M[1],E),Ht(N[1],w[1],E),D)];d.col=[0.8,0.81,0.8];for(let E=0;E<=14;E++)d.bar(S(0,E/14,7),S(1,E/14,7),0.13);for(let E=0;E<=8;E++)d.bar(S(E/8,0,6.8),S(E/8,1,6.8),0.11);for(let E=0;E<=5;E++)for(let D of[0,0.44,0.58,1]){let F=S(D,E/5,0);d.cyl(F[0],i-0.3,F[2],0.22,7.2,8)}d.col=[0.84,0.85,0.84];for(let[E,D]of[[0,0.16],[0.4,0.62]])d.quad(S(E,1,7.25),S(D,1,7.25),S(D,0,7.25),S(E,0,7.25)),d.quad(S(E,0,7.15),S(D,0,7.15),S(D,1,7.15),S(E,1,7.15));{let E=[S(0.36,0,0),S(0.7,0,0)],D=[S(0.42,0.95,0),S(0.62,0.95,0)],F=i+1.35,k=(V)=>[V[0],F,V[2]],H=(V)=>[V[0],i-0.1,V[2]];d.col=[0.47,0.46,0.43],d.quad(k(D[0]),k(D[1]),k(E[1]),k(E[0])),d.col=[0.36,0.355,0.34],d.quad(H(E[0]),H(D[0]),k(D[0]),k(E[0])),d.quad(H(D[1]),H(E[1]),k(E[1]),k(D[1])),d.quad(H(D[0]),H(D[1]),k(D[1]),k(D[0])),d.col=[0.7,0.5,0.05];for(let[V,z,it]of[[E[0],D[0],1],[E[1],D[1],-1]])d.bar([V[0]+it*1.1,F-0.02,V[2]-it*0.6],[z[0]+it*1,F-0.02,z[2]-it*0.55],0.035,0.035)}d.col=[0.86,0.87,0.86];{let E=[288,402.5],D=[326,446.5],F=[294,408],k=[313.5,444],H=Math.hypot(k[0]-F[0],k[1]-F[1]),V=(k[0]-F[0])/H,z=(k[1]-F[1])/H,et=(ot,xt,Gt)=>[F[0]+V*ot-z*xt,i+Gt,F[1]+z*ot+V*xt];for(let ot=0;ot<11;ot++){let xt=H*ot/11,Gt=H*(ot+1)/11;d.col=[0.8,0.81,0.81];for(let It of[-1.2,1.2]){let Y=et(xt,It,0);d.cyl(Y[0],i-0.1,Y[2],0.06,2.9,6)}d.col=[0.88,0.885,0.87];for(let It=0;It<6;It++){let Y=(Ut)=>2.75+Math.sin(Ut*Math.PI)*0.75,mt=It/6,vt=(It+1)/6,dt=et(Ht(xt,Gt,mt),2.1,Y(mt)),St=et(Ht(xt,Gt,vt),2.1,Y(vt)),Pt=et(Ht(xt,Gt,vt),-2.1,Y(vt)),Ft=et(Ht(xt,Gt,mt),-2.1,Y(mt));d.quad(dt,St,Pt,Ft),d.quad(Ft,Pt,St,dt)}if(ot%4===1||ot%4===2)for(let It of[1,-1]){let Y=et((xt+Gt)/2,2.1*It,2.9),mt=et((xt+Gt)/2+(ot%4===1?0.9:-0.9),3.8*It,5.7),vt=et(xt+0.3,0.8400000000000001*It,3.3),dt=et(Gt-0.3,0.8400000000000001*It,3.3);d.tri(vt,Y,mt),d.tri(mt,Y,vt),d.tri(Y,dt,mt),d.tri(mt,dt,Y),d.tri(vt,mt,dt),d.tri(dt,mt,vt)}}}{d.col=[0.85,0.855,0.85];let E=[249,445],D=[271.3,484.4],F=Math.atan2(D[1]-E[1],D[0]-E[0]),k=Math.hypot(D[0]-E[0],D[1]-E[1]);d.box((E[0]+D[0])/2,i+2.75,(E[1]+D[1])/2,k,0.22,2.4,F,!0);for(let H=0;H<=9;H++)d.cyl(Ht(E[0],D[0],H/9),i-0.1,Ht(E[1],D[1],H/9),0.07,2.9,6)}let L=new pe(d.geo(),ir({roughness:0.55}));L.castShadow=L.receiveShadow=!0,o.add(L);let C=Oo(1024,128,(E,D,F)=>{E.fillStyle="#15181b",E.fillRect(0,0,D,F),E.fillStyle=dh,E.fillRect(24,18,190,92),E.save(),E.translate(48,92),E.scale(1.3,1),Gn(E,"SR",0,0,78,"#fff","900"),E.restore(),Gn(E,"浦和美園駅",250,70,58,"#fff"),Gn(E,"Urawa-misono Sta.",252,108,30,"#fff","normal"),E.fillStyle="#f3c300",E.fillRect(880,24,80,80),Gn(E,"入口",920,78,32,"#15181b","bold","center")}),P=ys(C,1.1),B=new we({uv:2});for(let[E,D,F,k]of[[341.2,507.4,0.496,0.868],[277,483.6,-0.505,-0.863],[308.8,536.6,0.495,0.869]]){let V=F,z=k,it=z,st=-V,et=i+3.35,xt=[E+V*0.06-it*2.1,et,D+z*0.06-st*2.1],Gt=[E+V*0.06+it*2.1,et,D+z*0.06+st*2.1];B.quad(xt,Gt,[Gt[0],et+0.6,Gt[2]],[xt[0],et+0.6,xt[2]],hh)}let I=new pe(B.geo(),P);o.add(I)}var Gv=[[/マクドナルド/,"#c8102e","#ffc72c"],[/セブン/,"#ffffff","#e4571b","#0a7d4b"],[/ファミリーマート/,"#ffffff","#0b8f4a","#1267b4"],[/ローソン/,"#1b6fb8","#ffffff"],[/スシロー/,"#d3202a","#ffffff"],[/ユニクロ/,"#e01b22","#ffffff"],[/^GU/,"#103a8f","#ffffff"],[/ヤマダ/,"#ffffff","#c8161d"],[/洋服の青山/,"#ffffff","#0b4da2","#2e9e4f"],[/ケーズ/,"#e8501e","#ffffff"],[/カインズ/,"#0d6b3e","#ffffff"],[/しまむら/,"#d9232e","#ffffff"],[/西松屋/,"#f7a6c0","#ffffff"],[/イエローハット/,"#ffd400","#d8121b"],[/AUTOBACS/i,"#f26a1b","#ffffff"],[/りそな/,"#0a8a3c","#ffffff"],[/郵便局/,"#d8121b","#ffffff"],[/COSMO|コスモ石油/,"#ffffff","#e2001a"],[/エネオス/,"#e85b10","#ffffff"],[/トヨペット|カローラ/,"#111417","#ffffff"],[/LEXUS|メルセデス|アウディ|GR/,"#111417","#e9e9e9"],[/シャトレーゼ/,"#ffffff","#a01c2c"],[/からやま/,"#ffcf00","#c4161c"],[/薬局|クスリ|ドラッグ/,"#ffffff","#1a7f3c"],[/歯科|クリニック|医院|病院/,"#ffffff","#2869a6"],[/扇屋|焼肉|ラー|らあめん|満洲|かつ|吉粋|ステーキ|あみやき|庄や/,"#8f1a16","#ffffff"],[/ダイハツ/,"#d3131b","#ffffff"],[/スズキ/,"#ffffff","#0f3c8a"],[/マツダ/,"#1b1d20","#ffffff"],[/Honda/,"#ffffff","#cc1126"]],jf=[["#ffffff","#1f5fa8"],["#ffffff","#c8352c"],["#1f5fa8","#ffffff"],["#2b7d4a","#ffffff"],["#ffffff","#333333"],["#333a40","#ffffff"],["#ffffff","#b0561b"]];function Wv(t){let e=/shop|fast_food|restaurant|bank|clinic|pharmacy|convenience|supermarket|dentist|doctors|fuel|post_office|cafe|pub|car_repair|car_rental|veterinary|prep_school|childcare|kindergarten|funeral_hall|storage_rental|sports_centre|retail/,n=Z.map.poi.filter((u)=>e.test(u[3])&&!/駐車場|サイクル|駅/.test(u[0])&&!(u[1]>520&&u[1]<720&&u[2]>640&&u[2]<1010&&!/エネ|花月/.test(u[0]))),i=6,s=680,a=100,r=Math.ceil(n.length/6),o=4080,l=r*100,c=Oo(4080,l,(u)=>{n.forEach((b,v)=>{let _=v%6*680,A=(v/6|0)*100,T=Gv.find((N)=>N[0].test(b[0])),g=T?T.slice(1):jf[v*7%jf.length];if(u.fillStyle=g[0],u.fillRect(_,A,680,100),g[2])u.fillStyle=g[2],u.fillRect(_,A,680,13),u.fillRect(_,A+100-13,680,13);u.fillStyle=g[1];let M=b[0].replace(/\s*(さいたま|浦和)?(市)?(浦和)?美園.*(店|支店|出張所)$/,"").replace(/（.*?）|\(.*?\)/g,"").slice(0,18)||b[0],w=62;do u.font=`bold ${w}px ${Kf}`,w-=2;while(u.measureText(M).width>640&&w>18);u.textAlign="center",u.textBaseline="middle",u.fillText(M,_+340,A+50+3),u.textBaseline="alphabetic"})}),f=new we({uv:2}),p=new we,h=Z.map.roads.filter((u)=>/trunk|second|tert|uncl|resid/.test(u.t)&&!u.b),x=new Set,m=(u,b)=>{let v=1e9;for(let _ of h)for(let A of _.p){let T=(A[0]-u)**2+(A[1]-b)**2;if(T<v)v=T}return Math.sqrt(v)};n.forEach((u,b)=>{let v=Z.hit(u[1],u[2]);if(!v){for(let[st,et]of[[5,0],[-5,0],[0,5],[0,-5],[9,9],[-9,9],[9,-9],[-9,-9],[14,0],[-14,0],[0,14],[0,-14]])if(v=Z.hit(u[1]+st,u[2]+et),v)break}if(!v||v.a<25||v.solid)return;let _=-1e9,A=null;if(v.r.forEach((st,et)=>{let ot=v.r[(et+1)%v.r.length],xt=Math.hypot(ot[0]-st[0],ot[1]-st[1]);if(xt<3.2)return;let Gt=-(ot[1]-st[1])/xt,Mt=(ot[0]-st[0])/xt,It=(st[0]+ot[0])/2,Y=(st[1]+ot[1])/2,mt=Math.min(xt,16)*0.5-m(It+Gt*4,Y+Mt*4);if(mt>_)_=mt,A=[It,Y,Gt,Mt,xt]}),!A)return;let[T,g,M,w,N]=A,S=v.cx.toFixed(0)+v.cz.toFixed(0),L=0;while(x.has(S+L))L++;x.add(S+L);let C=Math.min(N*0.9,/歯科|クリニ|医院|保育|薬局/.test(u[0])?5.2:8.5),P=C*100/680,B=v.g+Math.min(v.h-P-0.15,3.35+L*(P+0.25));if(B<v.g+2)return;let I=0.34,E=w,D=-M,F=[T+M*I-E*C/2,B,g+w*I-D*C/2],k=[T+M*I+E*C/2,B,g+w*I+D*C/2],H=b%6/6,V=H+0.16666666666666666,z=(b/6|0)/r,it=z+1/r;f.quad(F,k,[k[0],B+P,k[2]],[F[0],B+P,F[2]],[{uv:[H,it]},{uv:[V,it]},{uv:[V,z]},{uv:[H,z]}]),p.col=[0.35,0.36,0.37],p.box(T+M*(I-0.17),B-0.05,g+w*(I-0.17),C+0.1,P+0.1,0.3,Math.atan2(D,E),!0)});let y=new pe(f.geo(),ys(c,1.25));y.receiveShadow=!0,t.add(y);let d=new pe(p.geo(),ir());d.castShadow=!0,t.add(d)}var uh=(t,e,n,i,s,a,r,o,l,c=1.3,f=40)=>{let p=Oo(Math.round(r*f),Math.round(o*f),(d)=>{d.scale(f,f),l(d,r,o)}),h=new we({uv:2}),x=a,m=-s;h.quad([e-x*r/2,n,i-m*r/2],[e+x*r/2,n,i+m*r/2],[e+x*r/2,n+o,i+m*r/2],[e-x*r/2,n+o,i-m*r/2],hh);let y=new pe(h.geo(),ys(p,c));return y.castShadow=!0,t.add(y),y};function Qf(t,e,n){let i=1e9,s=null;return t.r.forEach((a,r)=>{let o=t.r[(r+1)%t.r.length],l=o[0]-a[0],c=o[1]-a[1],f=Math.hypot(l,c);if(f<4)return;let p=Lt(((e-a[0])*l+(n-a[1])*c)/(f*f),0.12,0.88),h=a[0]+l*p,x=a[1]+c*p,m=Math.hypot(h-e,x-n);if(m<i)i=m,s=[h-c/f*0.25,x+l/f*0.25,-c/f,l/f,f]}),s}function Vv(t){let e=Z.hit(605,832);if(!e)return;let n=e.g+e.h,i="#b5177b",s=(f,p,h)=>{f.fillStyle=i,f.fillRect(0,0,p,h),Gn(f,"AEON",p/2,h*0.74,h*0.66,"#fff","900","center")},a=(f,p,h)=>{f.fillStyle="#15151a",f.fillRect(0,0,p,h),Gn(f,"AEON CINEMA",p/2,h*0.68,h*0.5,"#fff","bold","center")};for(let[f,p,h,x,m,y]of[[660,800,11,4.2,s,-5.6],[560,690,11,4.2,s,-5.6],[690,900,11,4.2,s,-5.6],[575,700,12,2.6,a,-4.5],[530,720,10,3.8,s,-5.4],[560,830,11,4.2,s,-5.6],[640,960,11,4.2,s,-5.6],[600,905,12,2.6,a,-4.5],[630,745,9,2.4,(d,u,b)=>{d.fillStyle="#d3202a",d.fillRect(0,0,u,b),Gn(d,"専門店街",u/2,b*0.72,b*0.6,"#fff","bold","center")},-5]]){let d=Qf(e,f,p);if(d)uh(t,d[0],n+y,d[1],d[2],d[3],h,x,m)}let r=new we;r.col=In(13216140),r.box(622,n-0.6,742,12,6.2,5,1.05);let o=new pe(r.geo(),ir());o.castShadow=!0,t.add(o);let l=Math.cos(1.05),c=Math.sin(1.05);for(let f of[1,-1])uh(t,622-c*2.6*f,n+1.2,742+l*2.6*f,-c*f,l*f,10,3.6,s)}function qv(t){let e=Z.hit(406,352)||Z.hit(402,354);if(!e)return;let n=e.g+e.h,i=(s,a,r)=>{s.fillStyle="#12408f",s.fillRect(0,0,a,r),Gn(s,"東横INN",a/2,r*0.74,r*0.62,"#fff","900","center")};for(let[s,a]of[[380,370],[406,385],[430,340],[400,320]]){let r=Qf(e,s,a);if(r)uh(t,r[0],n-3.4,r[1],r[2],r[3],Math.min(9.5,r[4]*0.85),2.3,i,1.6)}}function Xv(t){let e=Z.tollB;if(!e)return;let n=new we,i=e.r.length,s=0,a=null;e.r.forEach((g,M)=>{let w=e.r[(M+1)%i],N=Math.hypot(w[0]-g[0],w[1]-g[1]);if(N>s)s=N,a=Math.atan2(w[1]-g[1],w[0]-g[0])});let r=Math.cos(a),o=Math.sin(a),l=e.r.map((g)=>[g[0]*r+g[1]*o,-g[0]*o+g[1]*r]),c=Math.min(...l.map((g)=>g[0])),f=Math.max(...l.map((g)=>g[0])),p=Math.min(...l.map((g)=>g[1])),h=Math.max(...l.map((g)=>g[1])),x=f-c,m=h-p,y=(c+f)/2,d=(p+h)/2,u=(g,M)=>[g*r-M*o,g*o+M*r],b=e.g,v=Math.max(6.4,e.h),_=(g,M,w,N,S,L,C)=>{let P=u(g,M);n.box(P[0],w,P[1],N,S,L,a,C)};n.col=[0.78,0.79,0.78],_(y,d,b+v-1.1,x,1.1,m,!0),n.col=[0.09,0.33,0.19],_(y,d,b+v-0.75,x+0.15,0.42,m+0.15,!0);let A=Math.round(x/6.2);for(let g=0;g<=A;g++){let M=c+1.6+(x-3.2)*g/A;n.col=[0.52,0.52,0.5],_(M,d,b-0.1,1.7,0.32,26),n.col=[0.8,0.7,0.08],_(M,d-13.4,b-0.1,1.2,1,0.7),_(M,d+13.4,b-0.1,1.2,1,0.7),n.col=[0.72,0.74,0.74],_(M,d,b+0.2,1.5,2.5,2.8),n.col=[0.05,0.08,0.1],_(M,d,b+1.25,1.56,0.95,2.3),n.col=[0.6,0.62,0.62];for(let w of[-1,1])_(M,d+w*m*0.34,b,0.38,v-1,0.38);if(g<A){let w=M+(x-3.2)/A/2;n.col=g%3===1?[0.1,0.28,0.62]:[0.42,0.16,0.5];for(let N of[-1,1])_(w,d+N*(m/2+0.12),b+v-2.2,2.6,0.95,0.12,!0);n.col=[0.02,0.55,0.22];for(let N of[-1,1])_(w+1.9,d+N*(m/2+0.12),b+v-2.1,0.7,0.7,0.12,!0)}}let T=new pe(n.geo(),ir());T.castShadow=T.receiveShadow=!0,t.add(T)}function tp(t,e){Hv(t,e),zv(t),Wv(t),Vv(t),qv(t),Xv(t)}var fi=-620.5,ca=-565.7,ko=11,Ci=5.78,ep=[-667,-574];function np(t,e){let n=new We,i=Z.stdBin,s={roughness:0.72,side:Fe};t.add(n),Z.stdGroup=n;let a=(I,E,D=!0)=>{let F=new pe(I,E);return F.castShadow=D,F.receiveShadow=!0,n.add(F),F},r=160,o=2,l=-782,c=-700,f=new Float32Array(r*140).fill(-1),p=[0.8,0.8,0.78];for(let I of Z.std){let E=new Float32Array(i,I.pos,I.n*3),D=I.uv>=0?new Float32Array(i,I.uv,I.n*2):null,F=[],k=[];for(let V=0;V<I.n;V+=3){let z=E.subarray(V*3,V*3+9),it=Math.max(z[1],z[4],z[7]),st=Math.min(z[1],z[4],z[7]),et=(z[0]+z[3]+z[6])/3,ot=z[3]-z[0],xt=z[4]-z[1],Gt=z[5]-z[2],Mt=z[6]-z[0],It=z[7]-z[1],Y=z[8]-z[2],mt=xt*Y-Gt*It,vt=Gt*Mt-ot*Y,dt=ot*It-xt*Mt,St=Math.hypot(mt,vt,dt)||1,Pt=Math.abs(et-fi)>44;if(Pt&&Math.abs(vt/St)<0.12&&it>29)continue;for(let Ft=0;Ft<9;Ft++)F.push(z[Ft]);if(D)for(let Ft=0;Ft<6;Ft++)k.push(D[V*2+Ft]);if(Pt&&st>27){let Ft=(z[5]-z[8])*(z[0]-z[6])+(z[6]-z[3])*(z[2]-z[8]);if(Math.abs(Ft)<0.001)continue;let Ut=Math.max(0,Math.floor((Math.min(z[0],z[3],z[6])-l)/o)),Nt=Math.min(r-1,Math.ceil((Math.max(z[0],z[3],z[6])-l)/o)),Jt=Math.max(0,Math.floor((Math.min(z[2],z[5],z[8])-c)/o)),Xt=Math.min(139,Math.ceil((Math.max(z[2],z[5],z[8])-c)/o));for(let W=Jt;W<=Xt;W++)for(let ce=Ut;ce<=Nt;ce++){let X=l+ce*o,K=c+W*o,Q=((z[5]-z[8])*(X-z[6])+(z[6]-z[3])*(K-z[8]))/Ft,ut=((z[8]-z[2])*(X-z[6])+(z[0]-z[6])*(K-z[8]))/Ft,nt=1-Q-ut;if(Q>=-0.02&&ut>=-0.02&&nt>=-0.02)f[W*r+ce]=Math.max(f[W*r+ce],Q*z[1]+ut*z[4]+nt*z[7])}}}let H=new Re;if(H.setAttribute("position",new re(F,3)),D)H.setAttribute("uv",new re(k,2));H.computeVertexNormals(),a(H,I.t?new ye({map:e[I.t],...s}):new ye({color:13816525,...s}))}let h=(I,E)=>{let D=Lt((I-l)/o,0,r-1.01),F=Lt((E-c)/o,0,138.99),k=D|0,H=F|0,V=D-k,z=F-H,it=0,st=0;for(let[et,ot,xt]of[[k,H,(1-V)*(1-z)],[k+1,H,V*(1-z)],[k,H+1,(1-V)*z],[k+1,H+1,V*z]]){let Gt=f[ot*r+et];if(Gt>0)it+=Gt*(xt+0.0001),st+=xt+0.0001}return st>0.02?it/st:-1},x=Ln(1024,1400,(I,E,D)=>{let F=E/100,k=(st)=>E/2+st*F,H=(st)=>D/2+st*F;I.fillStyle="#3f7a35",I.fillRect(0,0,E,D);for(let st=-10;st<10;st++)I.fillStyle=st%2?"#4b8c3c":"#3d7a33",I.fillRect(k(-37),H(st*5.83),74*F,5.83*F);let V=en(4);for(let st=0;st<9000;st++)I.fillStyle=`rgba(${V()<0.5?"20,50,15":"160,200,110"},.06)`,I.fillRect(V()*E,V()*D,3,7);I.strokeStyle="rgba(255,255,255,.93)",I.lineWidth=0.16*F;let z=(st,et,ot,xt)=>I.strokeRect(k(st),H(et),ot*F,xt*F),it=(st,et,ot,xt,Gt)=>{I.beginPath(),I.arc(k(st),H(et),ot*F,xt,Gt),I.stroke()};z(-34,-52.5,68,105),I.beginPath(),I.moveTo(k(-34),H(0)),I.lineTo(k(34),H(0)),I.stroke(),it(0,0,9.15,0,7);for(let st of[-1,1]){let et=st*52.5;z(-20.16,st<0?et:et-16.5,40.32,16.5),z(-9.16,st<0?et:et-5.5,18.32,5.5),it(0,et-st*11,9.15,st<0?0.64:Math.PI+0.64,st<0?Math.PI-0.64:2*Math.PI-0.64)}},{flipY:!1});{let I=new we({uv:2});I.quad([fi-47,Ci,ca+72],[fi+47,Ci,ca+72],[fi+47,Ci,ca-72],[fi-47,Ci,ca-72],[{uv:[0.03,0.996]},{uv:[0.97,0.996]},{uv:[0.97,0.004]},{uv:[0.03,0.004]}]),a(I.geo(),new ye({map:x,roughness:0.95}),!1)}let m=new we,y=new we({uv:2});for(let I of[-1,1]){let E=ca+I*52.5;m.col=[0.9,0.9,0.9];for(let D of[-3.66,3.66])m.cyl(fi+D,Ci,E,0.06,2.44,6);m.bar([fi-3.66,Ci+2.44,E],[fi+3.66,Ci+2.44,E],0.06);for(let D=0;D<=12;D++){let F=fi-3.66+D*0.61;m.col=[0.7,0.7,0.7],m.bar([F,Ci+2.4,E],[F,Ci,E+I*2],0.012)}}let d=(I,E,D,F)=>{let k=Math.sin(I),H=-Math.cos(I),V=(Math.abs(k/E)**F+Math.abs(H/D)**F)**(-1/F);return[fi+k*V,ca+H*V]},u=(I)=>{let E=Math.abs(Math.sin(I));return _n(0.36,0.93,E)},b=[[0,6.9,7.1,1],[0.02,7.4,7.6,0],[0.29,11.2,13.4,0],[0.295,11.6,16.2,1],[0.33,12.2,16.4,2],[0.57,16.6,26,0],[0.575,16.9,29.6,1],[0.6,17.2,29.8,2],[0.955,23,42,0],[1,23,42,2]],v=64,_=(I)=>d(I,122,119,2.1),A=(I)=>d(I,45.6,70.5,6);for(let I of[-1,1]){let D=Math.PI-0.3,F=(Y,mt)=>{let vt=I*Ht(0.3,D,Y/v),dt=A(vt),St=_(vt),[Pt,Ft,Ut]=b[mt],Nt=u(vt);return[Ht(dt[0],St[0],Pt),Ht(Ft,Ut,Nt),Ht(dt[1],St[1],Pt)]},k=0;for(let Y=0;Y<v;Y++){let mt=F(Y,5),vt=F(Y+1,5),dt=Math.hypot(mt[0]-vt[0],mt[2]-vt[2]);for(let St=0;St<b.length-1;St++){let Pt=F(Y,St),Ft=F(Y+1,St),Ut=F(Y+1,St+1),Nt=F(Y,St+1),Jt=b[St+1][3],Xt=b[St][0]*80,W=b[St+1][0]*80,ce=St<2?0:St<5?1:2,X=[[k,Xt],[k+dt,Xt],[k+dt,W],[k,W]].map((K)=>({uv:[K[0]/64,Jt===0?(ce*86+(K[1]-[1.6,26.4,48][ce])/28*84+1)/260:0.999]}));if(y.col=Jt===0?[1,1,1]:[0.6,0.6,0.58],I>0)y.quad(Pt,Nt,Ut,Ft,[X[0],X[3],X[2],X[1]]);else y.quad(Pt,Ft,Ut,Nt,X)}k+=dt}let H=(Y,mt,vt)=>{let dt=I*Ht(0.3,D,Y/v),St=d(dt,122+vt,119+vt,2.1),Pt=Ht(ko-0.3,Ht(24.2,43.2,u(dt)),mt);return[St[0],Pt,St[1]]},V=[[0,0],[0.16,0],[0.17,-2.2],[0.27,-2.2],[0.28,0],[0.56,0],[0.8,4.6],[0.93,8.4],[1,8.8]];for(let Y=0;Y<v;Y++){let mt=Math.abs(Y+0.5-v/2)/v,vt=mt<0.13;for(let Ut=0;Ut<V.length-1;Ut++){let Nt=H(Y,...V[Ut]),Jt=H(Y+1,...V[Ut]),Xt=H(Y+1,...V[Ut+1]),W=H(Y,...V[Ut+1]),ce=Ut===2;if(m.col=ce?[0.05,0.06,0.07]:Ut===1||Ut===3?[0.55,0.55,0.53]:Ut>4&&Ut<7?[0.62,0.615,0.59]:p,vt&&(Ut===4||Ut===0))m.col=[0.1,0.2,0.36];if(I>0)m.quad(Jt,Nt,W,Xt);else m.quad(Nt,Jt,Xt,W)}let dt=H(Y,1,8.8),St=H(Y+1,1,8.8),Pt=F(Y+1,9),Ft=F(Y,9);if(m.col=p,I>0)m.quad(St,dt,Ft,Pt);else m.quad(dt,St,Pt,Ft);if(Y%2===0){let Ut=H(Y,0.5,0.05),Nt=H(Y,0.93,8.2),Jt=H(Y,0.93,1.5);m.col=[0.84,0.84,0.82],m.bar(Ut,Nt,0.42,0.3);let Xt=I*Ht(0.3,D,Y/v);for(let W=0;W<3;W++){let ce=0.56+W*0.12,X=ce+0.12,K=(Q)=>Q<0.8?(Q-0.56)/0.24*4.6:4.6+(Q-0.8)/0.13*3.8;m.tri(H(Y,ce,K(ce)),H(Y,X,K(X)),H(Y,ce,K(ce)+1.4+W)),m.tri(H(Y,X,K(X)),H(Y,ce,K(ce)),H(Y,ce,K(ce)+1.4+W))}}if(vt&&Y%1===0){m.col=[0.55,0.6,0.64];for(let Ut of[0.28,0.37,0.46,0.56])m.bar(H(Y,Ut,0.06),H(Y+1,Ut,0.06),0.07);m.bar(H(Y,0.28,0.06),H(Y,0.56,0.06),0.07)}if(!vt&&Y%8===3){m.col=[0.13,0.15,0.17];for(let Ut of[0.34,0.42,0.5]){let Nt=H(Y,Ut,0),Jt=H(Y+1,Ut,0),Xt=H(Y+1,Ut,3.2),W=H(Y,Ut,3.2);m.quad(Nt,Jt,Xt,W),m.quad(W,Xt,Jt,Nt),m.bar([W[0],W[1]+1,W[2]],[Xt[0],Xt[1]+1,Xt[2]],0.05)}m.bar(H(Y,0.3,3.1),H(Y,0.52,3.1),0.16),m.bar(H(Y+1,0.3,3.1),H(Y+1,0.52,3.1),0.16)}}m.col=[0.5,0.45,0.38];for(let Y=0;Y<v;Y++){let mt=(Ft,Ut)=>{let Nt=I*Ht(0.3,D,Ft/v),Jt=d(Nt,Ut,Ut-1.5,2);return[Jt[0],ko-0.06,Jt[1]]},vt=mt(Y,118),dt=mt(Y+1,118),St=mt(Y+1,139),Pt=mt(Y,139);if(I>0)m.quad(vt,Pt,St,dt);else m.quad(dt,St,Pt,vt)}let z=I<0?ep[0]:ep[1],it=I<0?-688:-683,st=I<0?-443:-449,et=36,ot=12,xt=[],Gt=(Y)=>{let mt=z;for(let vt=1;vt<110;vt++){let dt=z+I*vt,St=Math.round((dt-l)/o),Pt=Math.round((Y-c)/o);if(f[Pt*r+St]>0)mt=dt;else if(vt>3)break}return mt};for(let Y=0;Y<=et;Y++)xt.push(Gt(Ht(it,st,Y/et)));for(let Y=0;Y<2;Y++)for(let mt=1;mt<et;mt++)xt[mt]=(xt[mt-1]+xt[mt]*2+xt[mt+1])/4;let Mt=(Y,mt,vt)=>{let dt=Ht(it,st,Y/et),St=Ht(z+I*0.6,xt[Y]-I*0.4,mt),Pt=h(St,dt);if(Pt<0)Pt=h(Ht(St,z,0.06),dt);if(Pt<0)Pt=40;return[St,Pt-vt,dt]},It=(Y,mt)=>1.1+(2+4.6*Math.sin(Math.PI*Lt(Y/et,0.04,0.96)))*(1-0.72*mt);for(let Y=0;Y<et;Y++)for(let mt=0;mt<ot;mt++){let vt=mt/ot,dt=(mt+1)/ot,St=Mt(Y,vt,0.9),Pt=Mt(Y+1,vt,0.9),Ft=Mt(Y+1,dt,0.9),Ut=Mt(Y,dt,0.9);if(m.col=mt%2?[0.62,0.62,0.57]:[0.55,0.55,0.5],I>0)m.quad(Ut,Ft,Pt,St);else m.quad(St,Pt,Ft,Ut)}m.col=[0.33,0.35,0.35];for(let Y=0;Y<=et;Y++){if(Math.abs(xt[Y]-z)<5)continue;for(let mt=0;mt<ot;mt++){let vt=mt/ot,dt=(mt+1)/ot,St=Mt(Y,vt,It(Y,vt)),Pt=Mt(Y,dt,It(Y,dt)),Ft=Mt(Y,(vt+dt)/2,1);if(m.bar(St,Pt,0.16),m.bar(St,Ft,0.1),m.bar(Ft,Pt,0.1),Y<et&&mt%2===0){let Ut=Mt(Y+1,vt,It(Y+1,vt));m.bar(St,Ut,0.14),m.bar(St,Mt(Y+0.5|0,vt,1),0.08),m.bar(Mt(Y,vt,1),Ut,0.09)}}}for(let Y=0;Y<et;Y++){m.col=[0.72,0.74,0.75];let mt=Mt(Y,1,-0.12),vt=Mt(Y+1,1,-0.12),dt=Mt(Y+1,1,1.5),St=Mt(Y,1,1.5);m.quad(mt,vt,dt,St),m.quad(St,dt,vt,mt);let Pt=Mt(Y,0,-0.1),Ft=Mt(Y+1,0,-0.1),Ut=Mt(Y+1,0,1.6),Nt=Mt(Y,0,1.6);m.col=[0.45,0.52,0.56],m.quad(Pt,Ft,Ut,Nt),m.quad(Nt,Ut,Ft,Pt)}for(let Y=4;Y<et-3;Y++)for(let mt=0;mt<3;mt++){let vt=Mt(Y,0,2.3),dt=Mt(Y+1,0,2.3),St=Ht(vt[0],dt[0],mt/3)-I*0.5,Pt=Ht(vt[1],dt[1],mt/3),Ft=Ht(vt[2],dt[2],mt/3);Z.flood||=[],Z.flood.push([St,Pt,Ft,-I])}m.col=[0.36,0.38,0.39];for(let Y of[1,et-1]){let mt=Mt(Y,0.1,1.5),vt=Ht(it,st,Y/et);for(let[dt,St]of[[0,0],[I*5,0],[0,Y===1?7:-7],[I*5,Y===1?7:-7]])m.bar([mt[0]+dt,ko-0.2,vt+St],[mt[0]+dt,Mt(Lt(Y+(St?Y===1?1:-1:0),0,et),0.15,2)[1],vt+St],0.55);for(let dt=ko+4;dt<mt[1]-5;dt+=5)m.bar([mt[0],dt,vt],[mt[0]+I*5,dt+5,vt],0.22),m.bar([mt[0]+I*5,dt,vt],[mt[0],dt+5,vt],0.22),m.bar([mt[0],dt,vt],[mt[0]+I*5,dt,vt],0.22)}for(let Y=5;Y<v-4;Y+=3){let mt=H(Y,1,3),vt=null,dt=1e9;for(let[St,Pt]of[[0,0.72],[0,0.9]]){let Ft=Lt(Math.round((mt[2]-it)/(st-it)*et)+St,1,et-1),Ut=Lt((mt[0]-z)/(xt[Ft]-z),0.1,0.97),Nt=Mt(Ft,Lt(Ut+(Pt-0.8)*0.5,0.05,0.97),It(Ft,Ut));m.col=[0.4,0.42,0.43],m.bar(mt,Nt,0.3);let Jt=Math.hypot(Nt[0]-mt[0],Nt[2]-mt[2]);if(Jt<dt)dt=Jt,vt=Nt}}}let T=Ln(1024,1024,(I,E,D)=>{let F=en(12);I.fillStyle="#9aa0a1",I.fillRect(0,0,E,D);let k=E/64,H=D/260;for(let V=0;V<3;V++){let z=V*86;for(let st=0;st<8;st++){let et=st*8,ot=F(),xt=V===0?[34,58,104]:ot<0.3?[58,142,104]:ot<0.66?[70,104,150]:[150,164,172];for(let Gt=0;Gt<22;Gt++)for(let Mt=0;Mt<14;Mt++){let It=0.82+F()*0.3;I.fillStyle=`rgb(${xt.map((Y)=>Y*It|0).join()})`,I.fillRect((et+0.8+Mt*0.47)*k,(z+2+Gt*82/22)*H,0.41*k,2.3109090909090906*H)}}}},{flipY:!1});T.wrapS=eo;let g=(I)=>(I.onBeforeCompile=(E)=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <map_fragment>",`if(abs(vQ.x+620.5)<46.2)discard;
#include <map_fragment>`)},I);a(y.geo(),g(new ye({map:T,vertexColors:!0,roughness:0.8,side:Fe}))),a(m.geo(),new ye({vertexColors:!0,roughness:0.62,side:Fe}));let M=new ye({color:15265006,emissive:15397631,emissiveIntensity:0}),w=new an(new hi(0.5,0.75,1.5),M,Z.flood.length),N=new Ie;Z.flood.forEach((I,E)=>{N.position.set(I[0],I[1],I[2]),N.rotation.set(0,0,I[3]*-0.7),N.updateMatrix(),w.setMatrixAt(E,N.matrix)}),n.add(w),Z.floodMat=M;let S='"BIZ UDPGothic","Hiragino Sans",Meiryo,sans-serif',L=(I,E,D,F,k,H,V)=>{let z=new pe(new Ri(k,H),V);if(z.position.set(I,E,D),F<0)z.rotation.y=Math.PI;return n.add(z),z},C=Ln(1024,72,(I,E,D)=>{I.fillStyle="#d0d1cc",I.fillRect(0,0,E,D),I.fillStyle="#20282d",I.font=`900 58px ${S}`,I.textAlign="center",I.fillText("SAITAMA STADIUM 2002",E/2,58,E-20)});Z.stdSign=L(-620.5,21.6,-445.4,1,27,1.9,ys(C,0.5));let P=Ln(1024,420,(I,E,D)=>{let F=I.createLinearGradient(0,0,E,0);F.addColorStop(0,"#a30f1c"),F.addColorStop(1,"#d81f2e"),I.fillStyle=F,I.fillRect(0,0,E,D),I.fillStyle="#fff",I.textAlign="center",I.font=`900 96px ${S}`,I.fillText("SAITAMA",E/2,180),I.fillText("STADIUM 2002",E/2,300,E-60)}),B=ys(P,1.6,{roughness:0.3});Z.vis=[L(-620.5,33.2,-681.6,1,25,9.6,B),L(-620.5,32,-454.4,-1,25,9.6,B)]}var la=[{id:"station",name:"浦和美園駅",kind:"埼玉高速鉄道の終点",x:288,z:453,up:25,text:"埼玉高速鉄道の終点。ホームは地上にあり、南へ出た電車は500mほど先で地下へ潜ります。",view:{x:292,z:462,d:210,yaw:0.55,pitch:0.42},walk:[352,424,1.75,1.8,0.1]},{id:"stadium",name:"埼玉スタジアム2002",kind:"サッカー専用スタジアム",x:-617,z:-565,up:62,text:"2002年のワールドカップで使われた、国内最大級のサッカー専用スタジアム。",rows:[["収容","約63,700人"],["開場","2001年"]],view:{x:-615,z:-560,d:430,yaw:0.7,pitch:0.42},walk:[-585,-372,0.15,1.8,0.1]},{id:"aeon",name:"イオンモール浦和美園",kind:"大型ショッピングモール",x:605,z:830,up:30,text:"全長300mを超える大型モール。屋上と北側の立体駐車場も再現しています。",view:{x:610,z:830,d:430,yaw:0.95,pitch:0.48},walk:[702,742,1.1,1.8,0.08]},{id:"depot",name:"浦和美園車両基地",kind:"電車の車庫",x:4,z:141,up:14,text:"埼玉高速鉄道の車両基地。2000系が並ぶ線路の横を、スタジアムへの歩行者専用道が通ります。",view:{x:10,z:130,d:260,yaw:0.9,pitch:0.45},walk:[152,232,0.98,1.8,0.02]},{id:"condo",name:"マンション街",kind:"美園の高層住宅",x:560,z:100,up:62,text:"駅の北東に並ぶ高層マンション。ベランダのガラスまで作っています。",view:{x:560,z:100,d:380,yaw:0.5,pitch:0.34},walk:[430,205,-0.8,1.8,0.16]},{id:"toll",name:"東北自動車道 浦和料金所",kind:"高速道路の本線料金所",x:-345,z:520,up:14,text:"東北自動車道の起点近くにある本線料金所です。",view:{x:-345,z:520,d:260,yaw:0.45,pitch:0.4}},{id:"river",name:"綾瀬川のほとり",kind:"川と田んぼ",x:1050,z:-520,up:6,text:"街の東を流れる綾瀬川。区画整理の街並みから、田んぼの風景へ切り替わります。",view:{x:1050,z:-520,d:420,yaw:0.4,pitch:0.35}},{id:"r463",name:"国道463号と店の並び",kind:"ロードサイド",x:960,z:1000,up:14,text:"東西に走る国道463号の沿道に、大型店が並びます。",view:{x:960,z:1000,d:260,yaw:0.3,pitch:0.4}}],fh=[{name:"浦和美園",text:"高さも建物の形も、国の3D都市データと航空写真から起こした実寸の街です。",a:{x:180,z:250,d:1250,yaw:0.75,pitch:0.46},b:{yaw:1.15,d:1080},T:9},{name:"浦和美園駅",text:"埼玉高速鉄道の終点。白い駅舎の南から、地上のホームに電車が入ってきます。",a:{x:300,z:480,d:175,yaw:0.35,pitch:0.3,up:6},b:{yaw:1,d:150},T:11},{name:"マンション街",text:"駅の北東に並ぶ高層住宅。",a:{x:555,z:110,d:330,yaw:0.2,pitch:0.22,up:14},b:{yaw:0.75},T:9},{name:"イオンモール浦和美園",text:"南北300m超の大型モール。屋上も駐車場になっています。",a:{x:610,z:800,d:360,yaw:1.5,pitch:0.34,up:6},b:{yaw:1,d:320},T:10},{name:"車両基地とスタジアム通り",text:"試合の日は、線路沿いの歩行者専用道が人で埋まります。",a:{x:60,z:160,d:190,yaw:1,pitch:0.26,up:4},b:{x:-90,z:10},T:11},{name:"埼玉スタジアム2002",text:"約6万3,700人を収容する、サッカー専用スタジアム。",a:{x:-615,z:-555,d:370,yaw:0.55,pitch:0.2,up:14},b:{yaw:1.35,pitch:0.42,d:330},T:14}];function ip(){let t=document.querySelector("#labels"),e=[],n=(c,f,p,h,x,m,y)=>{let d=document.createElement("div");d.className="lb "+f,d.innerHTML="<span></span>",d.firstChild.textContent=c,t.append(d);let u={e:d,x:p,y:h,z:x,pr:m,far:y,on:!1,w:0};return e.push(u),u};for(let c of la)n(c.name,"big",c.x,ne(c.x,c.z)+c.up,c.z,0,5200);{let c=n("キャンピングカー","big",0,0,0,0,1600);Z.camperLabel=(f,p)=>{c.x=f.x,c.y=f.y+3.1,c.z=f.z,c.far=p?0:1600}}let i=new Set(la.map((c)=>c.name)),s=/transit|bicycle|artwork|grandstand|parking|^etc$|^yes$|station$/,a={neighbourhood:[1,2400,"area"],quarter:[1,2400,"area"],school:[2,1000,""],university:[2,1100,""],park:[3,700,"green"],mall:[2,900,""],supermarket:[3,600,""],hotel:[3,800,""],library:[3,500,""],fire_station:[3,600,""],place_of_worship:[4,380,""],pitch:[4,420,"green"]};for(let[c,f,p,h]of Z.map.poi){if(s.test(h)||i.has(c)||/イオンモール|スタンド$|\(/.test(c))continue;i.add(c);let[x,m,y]=a[h]||[5,240,""],d=Z.hit(f,p);n(c,y,f,(d?d.g+d.h:ne(f,p))+(y==="area"?40:2.5),p,x,m)}let r=new J,o=[],l=0;Z.labels=(c,f,p,h,x)=>{if(document.body.classList.contains("nolabel")||document.body.classList.contains("clean"))return;if(l++%6===0){o.length=0;let y=[];for(let b of e){let v=Math.hypot(b.x-c.position.x,b.y-c.position.y,b.z-c.position.z);b.d=v,b.want=!1;let _=b.far;if(h==="walk")_=Math.min(_,b.pr===0?900:170);if(v>_||b.e.classList.contains("area")&&(v<260||h==="walk"))continue;if(r.set(b.x,b.y,b.z).project(c),r.z>1||Math.abs(r.x)>1.05||r.y>0.96||r.y<-1)continue;if(x<60){let A=!1,T=Math.min(40,v/4|0);for(let g=1;g<T;g++){let M=g/T,w=c.position.x+(b.x-c.position.x)*M,N=c.position.z+(b.z-c.position.z)*M,S=c.position.y+(b.y-c.position.y)*M,L=Z.hit(w,N);if(L&&L.g+L.h>S+0.5&&Math.hypot(w-b.x,N-b.z)>25){A=!0;break}}if(A)continue}y.push(b)}y.sort((b,v)=>b.pr-v.pr||b.d-v.d);let d=0,u=f<760?14:34;for(let b of y){if(d>=u)break;r.set(b.x,b.y,b.z).project(c);let v=(r.x*0.5+0.5)*f,_=(0.5-r.y*0.5)*p,A=(b.w||=b.e.offsetWidth||90)/2+5,T=b.pr?24:34;if(o.some((g)=>Math.abs(g[0]-v)<g[2]+A&&Math.abs(g[1]-_)<(g[3]+T)/2+2))continue;o.push([v,_,A,T]),b.want=!0,d++}}for(let y of e){if(y.want!==y.on)y.on=y.want,y.e.classList.toggle("on",y.on);if(y.on)r.set(y.x,y.y,y.z).project(c),y.e.style.transform=`translate(${((r.x*0.5+0.5)*f).toFixed(1)}px,${((0.5-r.y*0.5)*p).toFixed(1)}px) translate(-50%,-100%)`}}}var zo=function(){var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(e):o(t),a,r=WebAssembly.instantiate(s,{}).then(function(u){a=u.instance,a.exports.__wasm_call_ctors()});function o(u){var b=new Uint8Array(u.length);for(var v=0;v<u.length;++v){var _=u.charCodeAt(v);b[v]=_>96?_-97:_>64?_-39:_+4}var A=0;for(var v=0;v<u.length;++v)b[A++]=b[v]<60?i[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,A)}function l(u,b,v,_,A,T,g){var M=u.exports.sbrk,w=_+3&-4,N=M(w*A),S=M(T.length),L=new Uint8Array(u.exports.memory.buffer);L.set(T,S);var C=b(N,_,A,S,T.length);if(C==0&&g)g(N,w,A);if(v.set(L.subarray(N,N+_*A)),M(N-M(0)),C!=0)throw Error("Malformed buffer data: "+C)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],h=0;function x(u){var b={object:new Worker(u),pending:0,requests:{}};return b.object.onmessage=function(v){var _=v.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function m(u){var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+d.name+";"+l.toString()+d.toString(),v=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(v);for(var A=p.length;A<u;++A)p[A]=x(_);for(var A=u;A<p.length;++A)p[A].object.postMessage({});p.length=u,URL.revokeObjectURL(_)}function y(u,b,v,_,A){var T=p[0];for(var g=1;g<p.length;++g)if(p[g].pending<T.pending)T=p[g];return new Promise(function(M,w){var N=new Uint8Array(v),S=++h;T.pending+=u,T.requests[S]={resolve:M,reject:w},T.object.postMessage({id:S,count:u,size:b,source:N,mode:_,filter:A},[N.buffer])})}function d(u){var b=u.data;self.ready.then(function(v){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);l(v,v.exports[b.mode],_,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(A){self.postMessage({id:b.id,count:b.count,action:"reject",value:A})}})}return{ready:r,supported:!0,useWorkers:function(u){m(u)},decodeVertexBuffer:function(u,b,v,_,A){l(a,a.exports.meshopt_decodeVertexBuffer,u,b,v,_,a.exports[c[A]])},decodeIndexBuffer:function(u,b,v,_){l(a,a.exports.meshopt_decodeIndexBuffer,u,b,v,_)},decodeIndexSequence:function(u,b,v,_){l(a,a.exports.meshopt_decodeIndexSequence,u,b,v,_)},decodeGltfBuffer:function(u,b,v,_,A,T){l(a,a.exports[f[A]],u,b,v,_,a.exports[c[T]])},decodeGltfBufferAsync:function(u,b,v,_,A){if(p.length>0)return y(u,b,v,f[_],c[A]);return r.then(function(){var T=new Uint8Array(u*b);return l(a,a.exports[f[_]],T,u,b,v,a.exports[c[A]]),T})}}}();var Xe=2.65,jv=0.308,Ss=0.7075,Ms={head:{value:0},brake:{value:0},inn:{value:1},clear:{value:0}};function Kv(t){let e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i=(a)=>new Uint8Array(t,4+e+a[0],a[1]),s={};for(let[a,r]of Object.entries(n.parts)){let o=(u,b)=>{let v=new Uint8Array(r.nv*b);return zo.decodeVertexBuffer(v,r.nv,b,i(u)),v.buffer},l=(u)=>{let b=new Uint32Array(u[2]);return zo.decodeIndexBuffer(new Uint8Array(b.buffer),u[2],4,i(u)),new on(b,1)},c=new Uint16Array(o(r.p,8)),f=new Int8Array(o(r.n,4)),p=new Uint8Array(o(r.c,4)),h=new Float32Array(r.nv*3),x=new Float32Array(r.nv*3),m=new Uint8Array(r.nv*4),y=new Uint8Array(r.nv*4);for(let u=0;u<r.nv;u++){let b=n.mats[c[u*4+3]];for(let v=0;v<3;v++)h[u*3+v]=r.lo[v]+c[u*4+v]*r.sc,x[u*3+v]=b.c[v],y[u*4+v]=p[u*4+v];if(m.set([b.r*255,b.m*255,b.k*255,b.e*60],u*4),y[u*4+3]=(b.a??1)*255,b.e===1&&h[u*3]>0)m[u*4+3]=0}let d={position:new on(h,3),normal:new on(f,4,!0),color:new on(x,3),aM:new on(m,4,!0),aL:new on(y,4,!0)};s[a]=r.i.map((u)=>{let b=new Re;for(let v in d)b.setAttribute(v,d[v]);return b.setIndex(l(u)),b.computeBoundingSphere(),b}),s[a].at=r.at,s[a].lo=r.lo}return{parts:s,quads:n.quads}}var Yv="varying vec4 vM,vL;uniform float uNight,uHead,uBrake,uInn,uClear;";function ph(t,e,n){return t.customProgramCacheKey=()=>"camper"+e,t.onBeforeCompile=(i)=>{Object.assign(i.uniforms,{uNight:xe.uNight,uHead:Ms.head,uBrake:Ms.brake,uInn:Ms.inn,uClear:Ms.clear}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aM,aL;varying vec4 vM,vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=aM;vL=aL;`),i.fragmentShader=n(i.fragmentShader.replace("#include <common>",`#include <common>
`+Yv).replace("#include <roughnessmap_fragment>","float roughnessFactor=vM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"))},t}var Jv=()=>ph(new ea({vertexColors:!0,clearcoat:1,clearcoatRoughness:0.05,side:Fe}),"body",(t)=>t.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=vM.z;`).replace("#include <aomap_fragment>","float vao=vL.r;reflectedLight.indirectDiffuse*=vao;{float so=computeSpecularOcclusion(saturate(dot(geometryNormal,geometryViewDir)),vao,material.roughness);reflectedLight.indirectSpecular*=so;clearcoatSpecularIndirect*=so;}").replace("#include <emissivemap_fragment>","float kd=vM.w*4.25;if(kd>1.5)totalEmissiveRadiance+=vec3(1.7,.03,.02)*(.03+uHead*.75+uBrake*2.6);else if(kd>.5)totalEmissiveRadiance+=vec3(1.,.95,.84)*uHead*7.;")),Zv=()=>ph(new ye({vertexColors:!0,side:Fe}),"inside",(t)=>t.replace("#include <aomap_fragment>","vec3 bk=vL.rgb*vL.rgb*4.;reflectedLight.directDiffuse*=.55;reflectedLight.indirectDiffuse=diffuseColor.rgb*bk*uInn;reflectedLight.indirectSpecular*=mix(min(1.,dot(bk,vec3(.6)))*.35,.8,step(.95,vM.y)*step(vM.x,.05));").replace("#include <emissivemap_fragment>","if(vM.w*4.25>2.5)totalEmissiveRadiance+=vec3(1.,.72,.42)*uNight*1.2;")),$v=()=>ph(new ye({color:0,transparent:!0,depthWrite:!1,side:Fe,forceSinglePass:!0,blending:$r,blendSrc:Qr,blendDst:to,blendEquation:ki}),"glass",(e)=>e.replace("float roughnessFactor=vM.x;","float roughnessFactor=.03;diffuseColor.a=vL.a*(1.-uClear*.75);").replace("#include <aomap_fragment>","float rf=1.-uClear*.93;reflectedLight.indirectSpecular*=rf;reflectedLight.directSpecular*=rf;"));async function sp(t,e,n){await zo.ready;let{parts:i,quads:s}=Kv(e),a=new We,r=new We,o={body:Jv(),inside:Zv(),glass:$v()},l=[],c=[];t.add(a),a.add(r);let f=(I)=>{let E=new We;return E.rotation.y=Math.PI,E.position.x=Xe/2,I.add(E),E},p=f(r),h=(I,E,D={})=>{let F=new pe(I,E);return F.castShadow=F.receiveShadow=!0,Object.assign(F,D)},x=h(i.body[0],o.body),m=h(i.inside[0],o.inside,{castShadow:!1}),y=h(i.glass[0],o.glass,{castShadow:!1,receiveShadow:!1,renderOrder:3});p.add(x,m,y);let d=new an(i.wheel[0],o.body,4);d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,a.add(d);let u=new We,b=new J(0.78,0.62,0).normalize(),v=h(i.steer[0],o.inside,{castShadow:!1});u.position.set(...i.steer.at),u.add(v),p.add(u);let _=(I,E)=>{let D=new Re;D.setAttribute("position",new re(I.flatMap((k)=>k.slice(0,3)),3)),D.setAttribute("uv",new re(I.flatMap((k)=>[k[3],-k[4]]),2));let F=new pe(D,E);return p.add(F),F},A={tM:{value:n.mini},uC:{value:new te},uA:{value:0},uS:{value:new te},uK:{value:1}},T=_(s.screen,new Sn({side:Fe,uniforms:A,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D tM;uniform vec2 uC,uS;uniform float uA,uK;void main(){vec2 p=(v-vec2(.5,.38))*vec2(1.,.56);float c=cos(uA),s=sin(uA);vec2 q=vec2(p.x*c-p.y*s,p.x*s+p.y*c);vec3 m=texture2D(tM,uC+q*uS).rgb;m=mix(vec3(dot(m,vec3(.3,.6,.1))),m,.7)*1.5+.05;vec2 a=p*22.;float t=max(abs(a.x)*1.7+a.y-.55,-a.y-.55+abs(a.x)*.7);m=mix(m,vec3(1.),smoothstep(.22,.12,t));m=mix(m,vec3(.85,.06,.04),smoothstep(.06,-.02,t));gl_FragColor=vec4(m*uK,1.);}"})),g=document.createElement("canvas");g.width=512,g.height=224;let M=g.getContext("2d"),w=new Gi(g);w.colorSpace=Bi;let N=_(s.gauge.map((I)=>[I[0]+0.019,I[1]+0.0058,I[2],I[3],I[4]]),new $n({map:w,side:Fe})),S="",L=(I,E,D)=>{let F=Math.round(I)+E+Math.floor(D*60);if(F===S)return;S=F;let k=M,H=150,V=122,z=92,it=(et)=>(140+et/140*260)*Math.PI/180;k.fillStyle="#050607",k.fillRect(0,0,512,224),k.strokeStyle=k.fillStyle="#e9eef0",k.textAlign="center",k.textBaseline="middle",k.font="bold 17px sans-serif";for(let et=0;et<=140;et+=10){let ot=it(et),xt=et%20?7:13;if(k.lineWidth=et%20?2:4,k.beginPath(),k.moveTo(H+Math.cos(ot)*z,V+Math.sin(ot)*z),k.lineTo(H+Math.cos(ot)*(z-xt),V+Math.sin(ot)*(z-xt)),k.stroke(),et%20===0)k.fillText(et,H+Math.cos(ot)*(z-28),V+Math.sin(ot)*(z-28))}let st=it(Math.min(140,I));k.strokeStyle="#ff5a36",k.lineWidth=5,k.beginPath(),k.moveTo(H,V),k.lineTo(H+Math.cos(st)*(z-10),V+Math.sin(st)*(z-10)),k.stroke(),k.fillStyle="#15181a",k.beginPath(),k.arc(H,V,13,0,7),k.fill(),k.fillStyle="#e9eef0",k.font="bold 58px sans-serif",k.fillText(E,380,92),k.font="26px sans-serif",k.fillText(`${Math.floor(D)}:${String(Math.floor(D%1*60)).padStart(2,"0")}`,380,158),w.needsUpdate=!0},C=new Ie,P=new Cn().setFromBufferAttribute(i.body[0].attributes.position),B={root:a,body:r,front:Xe/2-P.min.x,back:P.max.x-Xe/2,height:P.max.y,light:Ms,tris:i.body[0].index.count/3,wheels(I,E,D){for(let F=0;F<4;F++){let k=F<2,H=F%2?1:-1;C.position.set(k?Xe/2:-Xe/2,jv+I[F],H*Ss),C.rotation.set(0,(H<0?Math.PI:0)+(k?E:0),H<0?D:-D,"YXZ"),C.updateMatrix(),d.setMatrixAt(F,C.matrix)}d.instanceMatrix.needsUpdate=!0,v.quaternion.setFromAxisAngle(b,E*9)},lod(I,E){let D=I>55?1:0;if(x.geometry!==i.body[D])x.geometry=i.body[D],d.geometry=i.wheel[D],y.geometry=i.glass[D];m.visible=v.visible=I<40,T.visible=N.visible=I<14,Ms.clear.value=Ht(Ms.clear.value,E?1:0,0.2),a.visible=I<2600},dash(I,E,D,F,k,H,V,z){A.uC.value.set((I-D.x0)/(D.x1-D.x0),(E-D.z0)/(D.z1-D.z0)),A.uS.value.set(190/(D.x1-D.x0),-190/(D.z1-D.z0)),A.uA.value=F-Math.PI/2,A.uK.value=0.12+z*0.75,N.material.color.setScalar(0.15+z*0.7),L(k,H,V)}};return B.wheels([0,0,0,0],0,0),B}var ap=(t)=>(t%=2*Math.PI,t>Math.PI?t-2*Math.PI:t<-Math.PI?t+2*Math.PI:t),Bo=(t)=>{let e=new Map,n=(s,a)=>s*4096+a,i=(s)=>Math.floor(s/t)+2048;return{add(s,a,r,o=a,l=r){for(let c=i(a);c<=i(o);c++)for(let f=i(r);f<=i(l);f++){let p=n(c,f);e.has(p)?e.get(p).push(s):e.set(p,[s])}},near(s,a,r,o){for(let l=i(s-r);l<=i(s+r);l++)for(let c=i(a-r);c<=i(a+r);c++){let f=e.get(n(l,c));if(f){for(let p of f)if(!o.includes(p))o.push(p)}}return o},cell(s,a){return e.get(n(i(s),i(a)))}}};function rp(t,e,n){let i=Z.map.region,a=(t.front-t.back)/2,r=(t.front+t.back)/2,h={x:0,y:0,z:0,h:0,v:0,st:0,a:0,roll:0,gear:"P",on:!1,hit:0,out:0},x={view:0,d:9.2,yaw:0,off:0,offp:0,hold:0},m=[0,0,0,0],y=[0,0,0,0],d={y:0,vy:0,p:0,vp:0,r:0,vr:0},u=()=>Math.cos(h.h),b=()=>-Math.sin(h.h),v=Bo(24),_=Bo(12),A=Bo(12);for(let X of Z.decks){let K=X[6];v.add(X,Math.min(X[0],X[2])-K,Math.min(X[1],X[3])-K,Math.max(X[0],X[2])+K,Math.max(X[1],X[3])+K)}let T=(X,K,Q,ut=0)=>{let nt=X[2]-X[0],yt=X[3]-X[1],wt=nt*nt+yt*yt||1,O=((K-X[0])*nt+(Q-X[1])*yt)/wt,R=Math.sqrt(wt),q=ut?0:0.7;if(O*R<-q||O*R>R+q||Math.abs((K-X[0])*yt-(Q-X[1])*nt)/R>X[6]-ut)return null;return X[4]+(X[5]-X[4])*Lt(O,0,1)},g=(X,K,Q)=>{let ut=ne(X,K);for(let nt of v.cell(X,K)||[]){let yt=T(nt,X,K);if(yt!==null&&yt>ut&&yt-Q<0.5)ut=yt}return ut},M=(()=>{let X;return(K,Q)=>{if(!X){let wt=document.createElement("canvas");wt.width=1344,wt.height=1408;let O=wt.getContext("2d",{willReadFrequently:!0});O.drawImage(e.mask.image,0,0,1344,1408);let R=O.getImageData(0,0,1344,1408).data,q=1892352,at=new Uint8Array(q),ht=new Uint8Array(q),bt=new Uint8Array(q);for(let gt=0;gt<q;gt++)at[gt]=R[gt*4],ht[gt]=R[gt*4+1],bt[gt]=R[gt*4+2];X={W:1344,H:1408,r:at,g:ht,b:bt}}let ut=Lt((Q-i.z0)/(i.z1-i.z0)*X.H|0,0,X.H-1)*X.W+Lt((K-i.x0)/(i.x1-i.x0)*X.W|0,0,X.W-1);return[(X.r[ut]-128)/16,X.b[ut]/255,X.g[ut]/255]}})();{let X=Bo(24);for(let K of Z.map.roads)if(!K.b)for(let Q=1;Q<K.p.length;Q++){let ut=K.p[Q-1],nt=K.p[Q],yt=K.w/2;X.add([ut[0],ut[1],nt[0],nt[1],ne(ut[0],ut[1]),ne(nt[0],nt[1]),yt],Math.min(ut[0],nt[0])-yt,Math.min(ut[1],nt[1])-yt,Math.max(ut[0],nt[0])+yt,Math.max(ut[1],nt[1])+yt)}for(let K of Z.decks){let Q=K[2]-K[0],ut=K[3]-K[1],nt=Math.hypot(Q,ut);if(nt<0.05)continue;let yt=ut/nt,wt=-Q/nt,O=Math.ceil(nt/2.5);for(let R of[-1,1])for(let q=0;q<O;q++){let at=(ct)=>[K[0]+Q*ct+yt*R*(K[6]-0.11),K[1]+ut*ct+wt*R*(K[6]-0.11)],ht=at(q/O),bt=at((q+1)/O),gt=at((q+0.5)/O),tt=K[4]+(K[5]-K[4])*(q+0.5)/O;if((v.cell(gt[0],gt[1])||[]).some((ct)=>{if(ct===K)return!1;let Tt=T(ct,gt[0],gt[1],0.5);return Tt!==null&&Math.abs(Tt-tt)<1})||(X.cell(gt[0],gt[1])||[]).some((ct)=>{let Tt=T(ct,gt[0],gt[1]);return Tt!==null&&Math.abs(Tt-tt)<1}))continue;_.add([ht[0],ht[1],bt[0],bt[1],tt],gt[0],gt[1])}}}for(let[X,K]of Z.poles)if(M(X,K)[0]<0.4&&Fo(X,K)>1.7)A.add([X,K,0.16],X,K);for(let[X,K,Q]of Z.trees)if(!Z.hit(X,K)&&!Z.noTree(X,K)&&M(X,K)[0]<-0.3&&Fo(X,K)>1.7)A.add([X,K,Lt(Q*0.06,0.08,0.3)],X,K);for(let[X,K]of Z.map.towers)for(let Q of[-1,1])for(let ut of[-1,1])A.add([X+Q*3.3,K+ut*3.3,0.3],X+Q*3.3,K+ut*3.3);for(let[X,K,Q]of Z.parkedAt){let ut=Math.cos(Q),nt=Math.sin(Q),yt=(wt,O)=>[X+wt*ut-O*nt,K+wt*nt+O*ut];A.add({r:[yt(-2.1,-0.84),yt(2.1,-0.84),yt(2.1,0.84),yt(-2.1,0.84)]},X,K)}let w=0,N=(X,K,Q,ut,nt,yt=0,wt=0)=>{let O=X-h.x,R=K-h.z,q=O*ut-R*Q,at=1+q*q/2.4,ht=Math.min(nt,0.5)/at;h.x+=ht*Q,h.z+=ht*ut,h.h-=ht*q/2.4;let bt=Q*u()+ut*b(),gt=h.v*bt-yt*Q-wt*ut;if(gt<0)h.v-=gt*bt*1.12,w=Math.max(w,-gt*Math.abs(bt))},S=(X,K)=>{let Q=X-h.x,ut=K-h.z,nt=u(),yt=b();return[Q*nt+ut*yt-a,ut*nt-Q*yt]},L=(X,K)=>{let Q=u(),ut=b();return[h.x+(X+a)*Q-K*ut,h.z+(X+a)*ut+K*Q]},C=(X,K,Q=0)=>{let[ut,nt]=S(X,K);if(Math.abs(ut)>=r+Q||Math.abs(nt)>=0.94+Q)return!1;let yt=r+Q-Math.abs(ut),wt=0.94+Q-Math.abs(nt),O=u(),R=b();if(yt<wt){let at=-Math.sign(ut)||1;return[O*at,R*at,yt]}let q=-Math.sign(nt)||1;return[-R*q,O*q,wt]},P=[[1,1],[1,0.5],[1,0],[1,-0.5],[1,-1],[0.5,-1],[0,-1],[-0.5,-1],[-1,-1],[-1,0],[-1,1],[-0.5,1],[0,1],[0.5,1]],B=(X,K,Q)=>{let ut=null;for(let[nt,yt]of P){let[wt,O]=L(nt*r,yt*0.94);if(!vs(wt,O,X))continue;let R=1e9,q;for(let at=0,ht=X.length-1;at<X.length;ht=at++){let bt=X[ht][0],gt=X[ht][1],tt=X[at][0]-bt,ct=X[at][1]-gt,Tt=Lt(((wt-bt)*tt+(O-gt)*ct)/(tt*tt+ct*ct||1),0,1),qt=bt+tt*Tt-wt,G=gt+ct*Tt-O,ft=Math.hypot(qt,G);if(ft<R)R=ft,q=[qt/(ft||1),G/(ft||1)]}if(!ut||R>ut[4])ut=[wt,O,q[0],q[1],R]}for(let[nt,yt]of X){let wt=C(nt,yt);if(wt&&(!ut||wt[2]>ut[4]))ut=[nt,yt,wt[0],wt[1],wt[2]]}if(ut)N(...ut,K,Q)},I=[2.25,1.7,2.35,2.22,3,5.2],E=[0.88,0.74,0.86,0.91,1.03,1.24],D=[],F=[],k=[],H=[],V=()=>{D=Z.blocks(h.x,h.z,4),F=A.near(h.x,h.z,4,[]),k=_.near(h.x,h.z,4,[]),H=n.on?n.cars.filter((X)=>Math.abs(X.x-h.x)+Math.abs(X.z-h.z)<13&&Math.abs(X.py-h.y)<2.5):[]},z=()=>{for(let X=0;X<3;X++){for(let K of H){let Q=Math.cos(K.h),ut=-Math.sin(K.h),nt=I[K.k],yt=E[K.k],wt=(at,ht)=>[K.x+at*Q-ht*ut,K.z+at*ut+ht*Q],O=w;w=0;let{x:R,z:q}=h;if(B([wt(-nt,-yt),wt(nt,-yt),wt(nt,yt),wt(-nt,yt)],K.v*Q,K.v*ut),h.x!==R||h.z!==q)K.v*=0.4;w=Math.max(w,O)}for(let K of F)if(K.r){if(Math.abs(K.r[0][0]-h.x)+Math.abs(K.r[0][1]-h.z)<12)B(K.r)}else{let Q=C(K[0],K[1],K[2]);if(Q)N(K[0],K[1],Q[0],Q[1],Q[2])}for(let K of k){if(h.y<K[4]-1||h.y>K[4]+1.2)continue;let Q=K[2]-K[0],ut=K[3]-K[1],nt=!1;for(let gt=0;gt<=4&&!nt;gt++)nt=!!C(K[0]+Q*gt/4,K[1]+ut*gt/4,0.1);if(!nt)continue;let yt=Math.hypot(Q,ut),wt=ut/yt,O=-Q/yt,R=L(0,0),q=(R[0]-K[0])*wt+(R[1]-K[1])*O;if(q<0)q=-q,wt=-wt,O=-O;let at=wt*u()+O*b(),ht=-wt*b()+O*u(),bt=Math.abs(at)*r+Math.abs(ht)*0.94+0.1-q;if(bt>0)N(...L(-Math.sign(at)*r,-Math.sign(ht)*0.94),wt,O,bt)}for(let K of D)B(K.r)}},it=(X)=>{let K=X<2?Xe/2:-Xe/2,Q=X%2?Ss:-Ss;return[h.x+u()*K-b()*Q,h.z+b()*K+u()*Q]},st=()=>{for(let X=0;X<4;X++){let[K,Q]=it(X);if(K<i.x0+4||K>i.x1-4||Q<i.z0+4||Q>i.z1-4)return h.out=1,!0;let ut=g(K,Q,m[X]);if(m[X]-ut>1.1||ut-m[X]>0.8)return!0;if(ut-ne(K,Q)<0.3){if(Z.trenchDepth?.(K,Q)>0.2)return!0;let nt=M(K,Q);if(nt[1]>0.6&&nt[0]<-0.4)return!0}}return!1},et=()=>[0,1,2,3].map(it).map(([K,Q],ut)=>g(K,Q,m[ut]));function ot(X,K){if(X<=0)return;let Q=h.v,ut=h.v>=0?1:-1,nt=0,yt=0;if(h.out=0,h.v>0.4)nt=K.gas,yt=K.brake;else if(h.v<-0.4)nt=-K.brake,yt=K.gas;else nt=K.gas-K.brake;let wt=Math.atan2((m[0]+m[1]-m[2]-m[3])/2,Xe),O=M(h.x,h.z),R=m[0]-ne(...it(0))>0.3?0:(1-_n(-0.6,0.1,O[0]))*_n(0.2,0.5,O[2]),q=Math.abs(h.v),at=nt>=0?nt*Math.min(6300,64000/Math.max(q,1)):nt*Math.min(4200,16000/Math.max(q,1))*(h.v<-6?0:1);at-=ut*Math.min(1,q*2)*(290+1.55*q*q+R*(500+130*q)+(nt?0:420)),at-=19404*Math.sin(wt);let ht=(yt*7.2+(K.hand?5:0))*X;if(h.v+=at/1980*X,h.v=Math.abs(h.v)<ht?0:h.v-Math.sign(h.v)*ht,!nt&&Math.abs(h.v)<0.25)h.v=0;let bt=Math.min(0.62,Math.atan(Xe*4.4/Math.max(1,h.v*h.v))),gt=-K.steer*bt,tt=(Math.abs(gt)<Math.abs(h.st)?1.5:0.95)*X*(K.fine?2:1);h.st=Lt(h.st+Lt(gt-h.st,-tt,tt),-Math.max(bt,Math.abs(h.st)-1.8*X),Math.max(bt,Math.abs(h.st)-1.8*X)),V(),w=0;let ct=Lt(Math.ceil(Math.abs(h.v)*X/0.22),1,5),Tt=X/ct;for(let qt=0;qt<ct;qt++){let{x:G,z:ft,h:_t}=h,Dt=h.x-u()*Xe/2+u()*h.v*Tt,Et=h.z-b()*Xe/2+b()*h.v*Tt;if(h.h+=h.v*Math.tan(h.st)/Xe*Tt,h.x=Dt+u()*Xe/2,h.z=Et+b()*Xe/2,h.v||H.length)z();if(st()){h.x=G,h.z=ft,h.h=_t,w=Math.max(w,Math.abs(h.v)),h.v*=-0.12;break}}h.h=ap(h.h),h.roll+=h.v*X/0.308,h.a=Ht(h.a,(h.v-Q)/X,1-Math.exp(-X*10)),h.hit=Math.max(h.hit*Math.exp(-X*6),Math.min(1,w/8)),h.brake=yt>0.05||K.hand,h.gear=h.v<-0.2||nt<0&&h.v<=0.2?"R":h.v>0.2||nt>0?"D":"P",xt(X,R)}function xt(X,K=0){let Q=et(),ut=K*Math.min(1,Math.abs(h.v)/6)*0.022;for(let at=0;at<4;at++){let ht=h.roll*0.308+(at>1?Xe:0),bt=Q[at]+ut*(Math.sin(ht*2.7+at*2.1)+Math.sin(ht*5.3+at));if(m[at]>bt+0.02){if(y[at]+=9.8*X,m[at]=Math.max(bt,m[at]-Math.max(y[at]*X,(m[at]-bt)*(1-Math.exp(-X*26)))),m[at]<=bt+0.02)y[at]=0}else y[at]=0,m[at]=Ht(m[at],bt,1-Math.exp(-X*30))}let nt=(m[0]+m[1]+m[2]+m[3])/4,yt=Math.atan2(m[0]+m[1]-m[2]-m[3],2*Xe),wt=Math.atan2(m[0]+m[2]-m[1]-m[3],4*Ss),O=h.v*h.v*Math.tan(h.st)/Xe;h.y=nt,h.pitch=yt,h.bank=wt;let R=Math.max(1,Math.ceil(X/0.012)),q=X/R;for(let at=0;at<R;at++)d.vy+=((nt-d.y)*120-d.vy*9)*q,d.y+=d.vy*q,d.vp+=((yt+h.a*0.0085-d.p)*95-d.vp*8)*q,d.p+=d.vp*q,d.vr+=((wt+O*0.0135-d.r)*70-d.vr*7)*q,d.r+=d.vr*q;d.y=Lt(d.y,nt-0.09,nt+0.12),Mt()}let Gt=new Fn(0,0,0,"YZX");function Mt(){t.root.position.set(h.x,h.y,h.z),Gt.set(h.bank,h.h,h.pitch),t.root.quaternion.setFromEuler(Gt),t.body.position.y=d.y-h.y,t.body.rotation.set(d.r-h.bank,0,d.p-h.pitch,"YZX");let X=Math.cos(h.bank);t.wheels([0,1,2,3].map((K)=>(m[K]-h.y-(K<2?1:-1)*Math.tan(h.pitch)*Xe/2+(K%2?1:-1)*Math.tan(h.bank)*Ss)*X),h.st,h.roll)}function It(X,K,Q,ut){h.x=X,h.z=K,h.h=Q,h.v=h.st=h.a=0,ut??=ne(X,K);for(let nt=0;nt<4;nt++)m[nt]=g(...it(nt),ut+0.3),y[nt]=0;h.y=d.y=(m[0]+m[1]+m[2]+m[3])/4,d.vy=d.vp=d.vr=0,d.p=Math.atan2(m[0]+m[1]-m[2]-m[3],2*Xe),d.r=Math.atan2(m[0]+m[2]-m[1]-m[3],4*Ss),xt(0.016),x.yaw=h.h-Math.PI/2,x.off=x.offp=0}let Y=(X,K,Q,ut)=>{let nt={...h};h.x=X,h.z=K,h.h=Q,h.y=ut;for(let wt=0;wt<4;wt++)m[wt]=ut;V(),h.v=0,z();let yt=Math.hypot(h.x-X,h.z-K)<0.02&&!st();if(yt){let wt=[0,1,2,3].map((O)=>g(...it(O),ut+0.3));yt=Math.abs(wt[0]+wt[2]-wt[1]-wt[3])<0.3&&Math.abs(wt[0]+wt[3]-wt[1]-wt[2])<0.16}return Object.assign(h,nt),yt};function mt(X=h.x,K=h.z,Q=h.h){let ut=[],nt=[];for(let wt of n.E){if(wt.L<7)continue;for(let O=1;O<wt.L;O+=5){oa(wt,O,0,nt);let R=Math.hypot(nt[0]-X,nt[2]-K);if(R<260)ut.push([R+(nt[3]*Math.cos(Q)-nt[4]*Math.sin(Q)<0?5:0),nt[0],nt[2],Math.atan2(-nt[4],nt[3]),nt[1]])}}ut.sort((wt,O)=>wt[0]-O[0]);let yt=[...m];for(let wt of ut.slice(0,160))if(Y(wt[1],wt[2],wt[3],wt[4]))return It(wt[1],wt[2],wt[3],wt[4]),!0;return yt.forEach((wt,O)=>{m[O]=wt}),!1}let vt=new J,dt=new zn,St=new zn,Pt=new Fn(0,0,0,"YXZ");function Ft(X,K){if(x.hold=Math.max(0,x.hold-X),x.hold<=0&&Math.abs(h.v)>1.5){let tt=1-Math.exp(-X*2.2);x.off=Ht(x.off,0,tt),x.offp=Ht(x.offp,0,tt)}let Q=h.hit*0.05,ut=xe.uTime.value;if(x.view)return t.root.updateMatrixWorld(!0),vt.set(Xe/2-0.97,1.54,0.385),t.body.localToWorld(vt),t.body.getWorldQuaternion(dt),Pt.set(-0.07+Lt(x.offp,-0.9,0.9),-Math.PI/2+x.off+h.st*0.25,0),dt.multiply(St.setFromEuler(Pt)),Pt.setFromQuaternion(dt),{p:vt,yaw:Pt.y,pitch:Pt.x+Math.sin(ut*60)*Q*0.3,roll:Pt.z,fov:K<1?78:64,near:0.1};let nt=h.h-Math.PI/2;x.yaw+=ap(nt-x.yaw)*(1-Math.exp(-X*Lt(1+Math.abs(h.v)*0.35,1,4.5)));let yt=x.yaw+x.off,wt=Lt(0.17-x.offp,-0.02,1.2),O=Math.cos(wt),R=Math.sin(yt)*O,q=Math.cos(yt)*O,at=Math.sin(wt),ht=d.y+1.9,bt=x.d*(K<1?1.5:1);for(let tt=2.5;tt<bt;tt+=0.5){let ct=h.x+R*tt,Tt=h.z+q*tt,qt=ht+at*tt,G=Z.hit(ct,Tt);if(G&&G.g+G.h>qt-0.3){bt=Math.max(3.2,tt-0.7);break}}x.dd=x.dd===void 0||bt<x.dd?bt:Ht(x.dd,bt,1-Math.exp(-X*3)),bt=x.dd,vt.set(h.x+R*bt,ht+at*bt,h.z+q*bt);let gt=1e9;for(let tt of v.cell(vt.x,vt.z)||[]){let ct=T(tt,vt.x,vt.z);if(ct!==null){if(ct<ht+0.5)vt.y=Math.max(vt.y,ct+0.6);else if(ct-1.3<vt.y)gt=Math.min(gt,ct-1.4)}}return vt.y=Math.max(Math.min(vt.y,gt),ne(Lt(vt.x,i.x0,i.x1),Lt(vt.z,i.z0,i.z1))+0.6),{p:vt,yaw:yt,pitch:Math.atan2(ht-vt.y,Math.hypot(h.x-vt.x,h.z-vt.z))-0.075+Math.sin(ut*60)*Q*0.25,roll:0,fov:52+Math.abs(h.v)*0.22,near:null}}let Ut=new Ee,Nt=new Hi,Jt=new Cn(new J(-t.back,0,-0.94),new J(t.front,t.height,0.94)),Xt=new J,W=new _o(16773596,0,75,0.52,0.85,1.6);W.position.set(t.front-0.1,1.9,0),W.target.position.set(t.front+15,0,0),t.root.add(W,W.target);function ce(X){let K=xe.uNight.value,Q=h.on&&K>0.15?1:0,ut=X.position.distanceTo(t.root.position),nt=h.on&&x.view===1;if(t.light.head.value=Q,t.light.brake.value=h.on&&h.brake?1:0,t.light.inn.value=Ht(nt?2.6:0.9,nt?0.16:0.1,K)*(1-0.35*_n(16,2,Ue.el)*(1-K)),W.intensity=Q*620,t.lod(ut,nt),ut<14)t.dash(h.x,h.z,i,h.h,Math.abs(h.v)*3.6,h.gear,Ue.hour,1-K)}return{S:h,C:x,update:ot,settle:xt,place:It,toRoad:mt,camera:Ft,show:ce,collide:z,support:g,clearAt:Y,get obstacle(){return{x:h.x+u()*a,z:h.z+b()*a,y:h.y,h:h.h,v:h.v,hl:r,hw:0.94}},pick(X){Ut.copy(t.root.matrixWorld).invert(),Nt.copy(X.ray).applyMatrix4(Ut);let K=Nt.intersectBox(Jt,Xt);return K?K.distanceTo(Nt.origin):null}}}var Qt=(t)=>document.querySelector(t),fp="data/",pp=new URLSearchParams(location.search),As=matchMedia("(pointer:coarse)").matches,Mn=pp.has("lite")||As&&Math.min(screen.width,screen.height)<900,qi=Qt("#view"),wn,mp=(t,e="")=>{Qt("#load").classList.add("err"),Qt("#lmsg").textContent=t,Qt("#lsub").textContent=e};try{wn=new Jl({canvas:qi,antialias:!1,powerPreference:"high-performance"})}catch(t){throw mp("3D表示を始められませんでした","ブラウザの設定で「ハードウェアアクセラレーション」を有効にしてから、開き直してください。"),t}wn.shadowMap.enabled=!0;wn.shadowMap.type=is;wn.toneMapping=Un;wn.info.autoReset=!1;var Qv=wn.capabilities.maxTextureSize,qe=new hs,ee=new gn(46,1,1,30000);ee.rotation.order="YXZ";var xa=new sh(wn);if(Mn)xa.main.samples=2,xa.ao=!1,Je.shadow.mapSize.set(2048,2048),cn.shadow.mapSize.set(2048,2048);var hr=0,gp=19600000,vh=(t)=>{let e=Lt(hr/gp,0,1);if(Qt("#lbar").style.transform=`scaleX(${e*0.9})`,Qt("#lpct").textContent=Math.round(e*90),t)Qt("#lmsg").textContent=t};async function Wi(t){let e;for(let o=0;;o++)try{if(e=await fetch(fp+t),!e.ok)throw Error(t+" "+e.status);break}catch(l){if(o>1)throw l;await new Promise((c)=>setTimeout(c,600))}if(!e.body){let o=await e.arrayBuffer();return hr+=o.byteLength,vh(),o}let n=e.body.getReader(),i=[],s=0;for(;;){let{done:o,value:l}=await n.read();if(o)break;i.push(l),s+=l.length,hr+=l.length,vh()}let a=new Uint8Array(s),r=0;for(let o of i)a.set(o,r),r+=o.length;return a.buffer}var sr=async(t)=>JSON.parse(new TextDecoder().decode(await Wi(t)));async function Wn(t,e=1e9){let n=new Blob([await Wi(t)],{type:"image/webp"}),i={imageOrientation:"none",colorSpaceConversion:"none",premultiplyAlpha:"none"},s=await createImageBitmap(n,i),a=Math.min(e,Qv);if(Math.max(s.width,s.height)>a){let r=a/Math.max(s.width,s.height),o=await createImageBitmap(s,{...i,resizeWidth:Math.round(s.width*r),resizeHeight:Math.round(s.height*r),resizeQuality:"high"});s.close(),s=o}return s}var ws=(t,e={})=>{let n=new $e(t);return n.flipY=!1,n.generateMipmaps=!0,n.minFilter=Jn,n.magFilter=xn,n.anisotropy=Mn?4:wn.capabilities.getMaxAnisotropy(),n.wrapS=n.wrapT=rs,Object.assign(n,e),n.needsUpdate=!0,n},t1=()=>new Promise((t)=>{let e=new MessageChannel;e.port1.onmessage=t,e.port2.postMessage(0)}),ha=Bi,op=Zn,yn={},pi=[],xp={},da,ur,_h,Ce;async function e1(){vh("地図データを受信中");let t=Mn?1408:1e9,[e,n,i,s,a,r,o,l,c,f,p,h,x,m,y,d,u,b,v,_,A,T,g]=await Promise.all([sr("map.json"),Wi("terrain.bin"),Wi("bldg.bin"),sr("trees.json"),sr("cars.json"),sr("far.json"),Wi("far.bin"),sr("std.json"),Wi("std.bin"),Wn("g00.webp",t),Wn("g01.webp",t),Wn("g10.webp",t),Wn("g11.webp",t),Wn("paint.webp",Mn?2816:1e9),Wn("mask.webp",Mn?1408:1e9),Wn("far.webp",Mn?1024:1e9),Wn("std0.webp",Mn?1024:1e9),Wn("std1.webp"),Wn("fac.webp"),Wn("fac_m.webp"),Wi("marks.bin"),Wn("mini.webp"),Wi("camper.bin")]);Z.map=e,Z.marks=new Int16Array(A),Z.trees=s,Z.cars=a,Z.far=r,Z.farH=new Int16Array(o),Z.std=l,Z.stdBin=c;let M=new Int16Array(n);Z.H=new Float32Array(M.length);for(let N=0;N<M.length;N++)Z.H[N]=M[N]/100;yn.g=[f,p,h,x].map((N)=>ws(N,{colorSpace:ha})),yn.paint=ws(m,{colorSpace:op,format:Zs}),yn.mask=ws(y,{colorSpace:op,anisotropy:4}),yn.far=ws(d,{colorSpace:ha}),yn.mini=ws(T,{colorSpace:ha}),yn.std0=ws(u,{colorSpace:ha}),yn.std1=ws(b,{colorSpace:ha});{let S=document.createElement("canvas");S.width=256,S.height=7168;let L=S.getContext("2d",{willReadFrequently:!0});L.drawImage(_,0,0);let C=L.getImageData(0,0,256,7168).data;L.clearRect(0,0,256,7168),L.drawImage(v,0,0);let P=L.getImageData(0,0,256,7168).data,B=new Uint8Array(P.length);B.set(P);for(let E=3;E<B.length;E+=4)B[E]=C[E-3];let I=new $s(B,256,256,28);I.format=Rn,I.type=bn,I.colorSpace=ha,I.generateMipmaps=!0,I.minFilter=Jn,I.magFilter=xn,I.anisotropy=Mn?2:8,I.wrapS=I.wrapT=rs,I.needsUpdate=!0,yn.fac=I}{let[N]=new Int32Array(i,0,1),S=new Int16Array(i,8,N*10),L=new Int16Array(i,8+N*20),C=0;Z.b=[];for(let P=0;P<N;P++){let B=P*10,I=[];for(let k=0;k<S[B];k++,C+=2)I.push([L[C]/20,L[C+1]/20]);let E=0,D=0,F=0;I.forEach((k,H)=>{let V=I[(H+1)%I.length];E+=k[0]/I.length,D+=k[1]/I.length,F+=k[0]*V[1]-V[0]*k[1]}),Z.b.push({r:I,h:S[B+1]/10,g:S[B+2]/10,use:S[B+3],st:S[B+4],rc:[S[B+5],S[B+6],S[B+7]],isNew:!!S[B+8],cx:E,cz:D,a:Math.abs(F)/2})}}Z.noTree=(N,S)=>Z.trenchDepth&&Z.trenchDepth(N,S)>0.3||Math.hypot(N+620,S+566)<128||N>262&&N<408&&S>-345&&S<-175;let w=async(N,S)=>{Qt("#lmsg").textContent=N,await t1();let L=performance.now(),C=await S();return xp[N]=Math.round(performance.now()-L),hr+=(gp-hr)*0.18,C};if(bf(qe),nh(wn,qe,Ue.hour,Ue.cloud),$f(),await w("地面を敷いています",()=>{yf(qe,yn);let N=Mf(qe);pi.push((S,L,C)=>N(C))}),await w("建物 7,979棟 を建てています",()=>Ef(qe,yn,Zf)),await w("スタジアムを置いています",()=>{np(qe,yn),pi.push(()=>{Z.floodMat.emissiveIntensity=xe.uNight.value*26})}),await w("橋と線路をかけています",()=>{Rf(qe),Cf(qe),pi.push(If(qe))}),await w("電柱と信号を立てています",()=>{pi.push(Lf(qe)),Df(qe)}),await w("駅とお店を仕上げています",()=>{tp(qe,yn),Sf(Mn)}),await w("木を植えています",()=>{let N=Uf(qe);pi.push((L,C,P)=>N(P));let S=Of(qe,yn,Mn);pi.push((L,C,P)=>S(P))}),await w("車と人を配置しています",()=>{_h=Hf(qe),pi.push((N,S,L)=>_h.update(L)),da=Gf(qe,Mn?160:420),pi.push((N,S)=>da.update(N,S)),ur=Wf(qe,Mn?90:260),pi.push((N,S,L)=>ur.update(N,S,L))}),await w("キャンピングカーを用意しています",async()=>{Ce=rp(await sp(qe,g,yn),yn,da),Ce.place(...n1)}),ip(),g1(),ga(),vp(0),await w("光を計算しています",()=>{Eh(0.016)}),Qt("#lbar").style.transform="scaleX(1)",Qt("#lpct").textContent=100,fr=!0,Qt("#load").classList.add("off"),document.body.classList.add("ready"),setTimeout(()=>Qt("#load").remove(),900),requestAnimationFrame(Tp),!pp.has("at"))p1()}var n1=[333.6,597.7,2.12],ae="orbit",fr=!1,Le=null,ie=null,fa=1,pa=1;var fe={x:300,z:420,y:6,d:900,yaw:0.6,pitch:0.62},oe={...fe},Rt={x:330,y:8,z:520,yaw:0,pitch:0,vy:0},je={},Qn={x:0,y:0},bp=(t)=>{let e=Math.cos(t.pitch);return{p:new J(t.x+t.d*Math.sin(t.yaw)*e,t.y+t.d*Math.sin(t.pitch),t.z+t.d*Math.cos(t.yaw)*e),yaw:t.yaw,pitch:-t.pitch}},Ii=(t)=>(t%=2*Math.PI,t>Math.PI?t-2*Math.PI:t<-Math.PI?t+2*Math.PI:t),ma=(t)=>{let e=Z.map.region;t.x=Lt(t.x,e.x0,e.x1),t.z=Lt(t.z,e.z0,e.z1)};function Rs(t,e){if(t={d:400,yaw:oe.yaw,pitch:0.5,...t},t.y??=ne(Lt(t.x,Z.map.region.x0,Z.map.region.x1),Lt(t.z,Z.map.region.z0,Z.map.region.z1))+(t.up||0),ae!=="orbit"){let s=ee.position,a=-Math.max(0.12,Rt.pitch*-1),r=Lt(-Rt.pitch,0.12,1.4),o=Lt((s.y-ne(s.x,s.z))/Math.sin(r),12,1200);Object.assign(fe,{d:o,yaw:Rt.yaw,pitch:r,x:s.x-o*Math.sin(Rt.yaw)*Math.cos(r),z:s.z-o*Math.cos(Rt.yaw)*Math.cos(r),y:s.y-o*Math.sin(r)}),mi("orbit",!0)}let n={...fe},i=Math.hypot(t.x-n.x,t.z-n.z);t.yaw=n.yaw+Ii(t.yaw-n.yaw),Le={t:0,T:e||Lt(1.3+i/900+Math.abs(Math.log(t.d/n.d))*0.4,1.2,4.2),f:(s)=>{let a=s*s*s*(s*(s*6-15)+10),r=Math.sin(Math.PI*a)*Lt(i*0.5-Math.min(n.d,t.d)*0.35,0,900);for(let o of["x","z","y","yaw","pitch"])fe[o]=Ht(n[o],t[o],a);fe.d=Math.exp(Ht(Math.log(n.d),Math.log(t.d),a))+r,fe.pitch=Lt(fe.pitch+r/5000,0.02,1.5),Object.assign(oe,fe)}}}var i1=()=>Z._rf||=Z.map.roads.filter((t)=>!t.b&&!/motorway|trunk/.test(t.t));function yh(t,e){let n=1e9,i=[t,e,0];for(let s of i1())for(let a=1;a<s.p.length;a++){let r=s.p[a],o=s.p[a-1],l=(r[0]-t)**2+(r[1]-e)**2;if(l<n&&!Z.hit(r[0],r[1]))n=l,i=[r[0],r[1],Math.atan2(-(r[0]-o[0]),-(r[1]-o[1]))]}return i}var pr=1.62,s1=(t,e,n)=>{let i=ne(t,e),s=Z.deckAt(t,e,n-pr);return s!==null&&s>i?s:i};function dr(t,e,n,i=1.8,s=0.02){let a=ee.position.clone(),r=ee.rotation.y,o=ee.rotation.x,l=new J(t,ne(t,e)+pr,e);mi("walk",!0);let c=r+Ii(n-r);Le={t:0,T:i,f:(f)=>{let p=f*f*(3-2*f);Rt.x=Ht(a.x,l.x,p),Rt.z=Ht(a.z,l.z,p),Rt.y=Ht(a.y,l.y,1-(1-p)**1.6),Rt.yaw=Ht(r,c,p),Rt.pitch=Ht(o,s,p)}}}function mi(t,e){if(t===ae&&!ie)return;if(ie&&t!=="tour")ti();let n=ae;if(n==="drive")_p();if(!e){if(t==="walk"){if(n==="drive"){let s=Ce.S,a=[1,-1].map((r)=>[s.x+Math.sin(s.h)*1.9*r,s.z+Math.cos(s.h)*1.9*r]).find((r)=>!Z.hit(...r));if(a){dr(a[0],a[1],s.h-Math.PI/2);return}}let i=n==="orbit"?yh(fe.x,fe.z):yh(Rt.x,Rt.z);dr(i[0],i[1],Math.abs(Ii(i[2]-ee.rotation.y))<1.6?i[2]:i[2]+Math.PI);return}if(t==="fly"){if(Rt.x=ee.position.x,Rt.y=ee.position.y,Rt.z=ee.position.z,Rt.yaw=ee.rotation.y,Rt.pitch=ee.rotation.x,n==="walk"){let i=Rt.y;Le={t:0,T:1.4,f:(s)=>{Rt.y=i+45*s*s*(3-2*s),Rt.pitch=Ht(Rt.pitch,-0.32,s*0.1)}}}}if(t==="orbit"){let i=Rt.x-Math.sin(Rt.yaw)*60,s=Rt.z-Math.cos(Rt.yaw)*60;ae=n,Rs({x:i,z:s,d:340,pitch:0.62,yaw:Rt.yaw}),Vn();return}if(t==="tour"){d1();return}if(t==="drive"){a1();return}}ae=t,Vn()}function Vn(){document.body.dataset.mode=ie?"tour":ae;for(let e of document.querySelectorAll("[data-m]"))e.setAttribute("aria-pressed",e.dataset.m===(ie?"tour":ae));let t={orbit:As?"1本指で移動・2本指で拡大／回転":"ドラッグで移動・右ドラッグで回転・ホイールで拡大・建物をクリックで情報",walk:As?"左の丸で歩く・画面をなぞって見回す":"WASD／矢印キーで歩く・Shiftで走る・ドラッグで見回す",fly:As?"左の丸で前後左右・画面をなぞって向きを変える":"WASDで移動・E／Qで上下・Shiftで加速・ドラッグで見回す",tour:"名所をめぐっています",drive:As?"左の丸でハンドル・右のペダルで進む／止まる":"WASD／矢印キーで運転・Sで止まる／バック・ドラッグで見回す"}[ie?"tour":ae];Qt("#hint").textContent=t,or=ie?0.01:7}var or=0,cp=(t,e,n)=>{let i=Z.hit(t,e);return!i||i.g+i.h<n-pr-0.4};function vp(t){if(Le){if(Le.t+=t,Le.f(Lt(Le.t/Le.T,0,1)),Le.t>=Le.T){let r=Le;Le=null,r.end?.()}}let e=(je.KeyD||je.ArrowRight?1:0)-(je.KeyA||je.ArrowLeft?1:0)+Qn.x,n=(je.KeyW||je.ArrowUp?1:0)-(je.KeyS||je.ArrowDown?1:0)-Qn.y,i=je.ShiftLeft||je.ShiftRight;if(Ce){if(ae==="drive"&&!ie&&!Le)Ce.update(t,{gas:Math.max(n>0&&!Qn.y?n:0,Ps.gas),brake:Math.max(n<0&&!Qn.y?-n:0,Ps.brake),steer:Lt(e,-1,1),hand:je.Space,fine:!!Qn.x});else Ce.settle(t);da.ob=ur.ob=Ce.obstacle}if(ie)f1(t);else if(ae==="orbit"&&!Le){if(e||n){let o=oe.d*0.7*t*(i?2:1);oe.x+=(Math.cos(oe.yaw)*e-Math.sin(oe.yaw)*n)*o,oe.z+=(-Math.sin(oe.yaw)*e-Math.cos(oe.yaw)*n)*o}oe.yaw+=((je.KeyQ?1:0)-(je.KeyE?1:0))*t,ma(oe),oe.y=Ht(oe.y,ne(oe.x,oe.z),1-Math.exp(-t*4));let r=1-Math.exp(-t*11);for(let o in fe)fe[o]=Ht(fe[o],oe[o],r)}else if((ae==="walk"||ae==="fly")&&!Le){let r=ae==="walk"?i?6.4:2.4:(i?95:32)*Lt((Rt.y-ne(Rt.x,Rt.z))/60,0.5,2.2),o=Math.hypot(e,n),l=o>1?1/o:1;nn.x=Ht(nn.x,e*l*r,1-Math.exp(-t*8)),nn.z=Ht(nn.z,n*l*r,1-Math.exp(-t*8));let c=Math.sin(Rt.yaw),f=Math.cos(Rt.yaw);if(ae==="walk"){let p=(f*nn.x-c*nn.z)*t,h=(-c*nn.x-f*nn.z)*t;if(cp(Rt.x+p+Math.sign(p)*0.4,Rt.z,Rt.y))Rt.x+=p;if(cp(Rt.x,Rt.z+h+Math.sign(h)*0.4,Rt.y))Rt.z+=h;ma(Rt);let m=s1(Rt.x,Rt.z,Rt.y)+pr;lp+=Math.hypot(nn.x,nn.z)*t*2.1,Rt.y=Ht(Rt.y,m,1-Math.exp(-t*12))}else{let p=Math.cos(Rt.pitch),h=(je.KeyE||je.Space?1:0)-(je.KeyQ?1:0);Rt.x+=(f*nn.x-c*p*nn.z)*t,Rt.z+=(-c*nn.x-f*p*nn.z)*t,Rt.y+=(Math.sin(Rt.pitch)*nn.z+h*r*0.6)*t,ma(Rt),Rt.y=Lt(Rt.y,ne(Rt.x,Rt.z)+1.7,2200)}}if(ae==="orbit"||ie){fe.pitch=Lt(fe.pitch,0.015,1.53);let r=bp(fe);ee.position.copy(r.p),ee.position.y=Math.max(ee.position.y,ne(Lt(r.p.x,-1200,1380),Lt(r.p.z,-1290,1400))+1.8),ee.rotation.set(r.pitch,r.yaw,0)}else if(ae==="drive"){let r=Ce.camera(t,ee.aspect);if(Le){let o=Le.k,l=Le.s;Rt.x=Ht(l.x,r.p.x,o),Rt.y=Ht(l.y,r.p.y,o),Rt.z=Ht(l.z,r.p.z,o),Rt.yaw=l.yaw+Ii(r.yaw-l.yaw)*o,Rt.pitch=Ht(l.pitch,r.pitch,o)}else Object.assign(Rt,{x:r.p.x,y:r.p.y,z:r.p.z,yaw:r.yaw,pitch:r.pitch});Ce.fov=r.fov,Ce.near=Le?null:r.near,ee.position.set(Rt.x,Rt.y,Rt.z),ee.rotation.set(Rt.pitch,Rt.yaw,Le?0:r.roll)}else ee.position.set(Rt.x,Rt.y+(ae==="walk"?Math.sin(lp*2)*0.022*Lt(Math.hypot(nn.x,nn.z),0,1.5):0),Rt.z),ee.rotation.set(Rt.pitch,Rt.yaw,0);let s=ee.position.y-ne(Lt(ee.position.x,Z.map.region.x0,Z.map.region.x1),Lt(ee.position.z,Z.map.region.z0,Z.map.region.z1)),a=ie?46:ae==="walk"?62:ae==="drive"?Ce.fov:46;if(Math.abs(ee.fov-a)>0.05)ee.fov=Ht(ee.fov,a,1-Math.exp(-t*4));ee.near=ae==="drive"&&!ie&&Ce.near||Lt(s*0.06,0.18,24),ee.far=26000,ee.updateProjectionMatrix(),ee.updateMatrixWorld(),xe.uCam.value.copy(ee.position),Z.alt=s}var nn={x:0,z:0},lp=0,Ps={gas:0,brake:0};function a1(){if(ae==="orbit")Rt.x=ee.position.x,Rt.y=ee.position.y,Rt.z=ee.position.z,Rt.yaw=ee.rotation.y,Rt.pitch=ee.rotation.x;mr();let t={...Rt},e=Ce.S,n=Math.hypot(t.x-e.x,t.z-e.z),i=Lt(1.4+n/500,1.4,3.6);ae="drive",e.on=!0,e.gear="P",Ce.C.yaw=e.h-Math.PI/2,Ce.C.off=Ce.C.offp=0,Ce.C.dd=void 0,Le={t:0,T:i,s:t,k:0,f(s){this.k=s*s*s*(s*(s*6-15)+10)}},Vn()}function _p(){let t=Ce.S;t.on=!1,t.v=0,t.gear="P",Ps.gas=Ps.brake=0,Qn.x=Qn.y=0}function yp(){let t=Ce.C;t.view^=1,t.off=t.offp=0,Qt("#dSeat").setAttribute("aria-pressed",!!t.view)}var mh=0,Mp=(t,e=3.5)=>{Qt("#hint").textContent=t,or=e};function Mh(t,e){if(!Ce.toRoad(t,e))Mp("近くに置ける道路がありません。別の場所を選んでください");else Ce.C.dd=void 0}function r1(t){let e=Ce.S,n=String(Math.round(Math.abs(e.v)*3.6));if(Qt("#spd").textContent!==n)Qt("#spd").textContent=n;if(Qt("#gear").textContent!==e.gear)Qt("#gear").textContent=e.gear;if(mh-=t,e.out&&mh<0)mh=6,Mp("ここから先は地図の外です")}var Cs=new Map,cr=0,Wo=0,Ts=null,ua=new Mo,Vo=new te,Sh=(t,e)=>{Vo.set(t/fa*2-1,1-e/pa*2),ua.setFromCamera(Vo,ee);let n=ua.ray;if(n.direction.y>-0.004)return null;let i=(n.origin.y-fe.y)/-n.direction.y;for(let s=0;s<4;s++){let a=n.at(i,new J);i+=(a.y-ne(a.x,a.z))/-n.direction.y}return n.at(i,new J)};qi.addEventListener("pointerdown",(t)=>{if(!fr)return;if(qi.setPointerCapture(t.pointerId),Cs.set(t.pointerId,[t.clientX,t.clientY]),Cs.size===1)cr=0,Wo=t.button;if(Ts=null,Le&&ae==="orbit"&&!ie)Le=null,Object.assign(oe,fe)});qi.addEventListener("pointermove",(t)=>{let e=Cs.get(t.pointerId);if(!e)return;let n=t.clientX-e[0],i=t.clientY-e[1];if(cr+=Math.abs(n)+Math.abs(i),ie)if(cr>14)ti(),Vn();else{e[0]=t.clientX,e[1]=t.clientY;return}if(Cs.size===1){if(ae==="orbit"){if(Wo===2||Wo===1||t.ctrlKey||t.shiftKey)oe.yaw-=n*0.0052,oe.pitch=Lt(oe.pitch+i*0.0042,0.03,1.53);else if(cr>4){let s=Sh(e[0],e[1]),a=Sh(t.clientX,t.clientY);if(s&&a){let r=Math.hypot(s.x-a.x,s.z-a.z),o=oe.d*0.16,l=r>o?o/r:1;oe.x+=(s.x-a.x)*l,oe.z+=(s.z-a.z)*l,fe.x+=(s.x-a.x)*l,fe.z+=(s.z-a.z)*l,ma(oe),ma(fe),ee.position.copy(bp(fe).p),ee.updateMatrixWorld()}}}else if(ae==="drive"){let s=As?0.0062:0.0046,a=Ce.C;a.off=Ii(a.off+(a.view?1:-1)*n*s),a.offp=Lt(a.offp+(a.view?1:-1)*i*s*0.8,-1,1),a.hold=1.6}else{let s=(As?0.0052:0.0036)*(ee.fov/60);Rt.yaw+=n*s,Rt.pitch=Lt(Rt.pitch+i*s,-1.45,1.4)}e[0]=t.clientX,e[1]=t.clientY}else{e[0]=t.clientX,e[1]=t.clientY;let[s,a]=[...Cs.values()],r={d:Math.hypot(s[0]-a[0],s[1]-a[1]),a:Math.atan2(a[1]-s[1],a[0]-s[0]),y:(s[1]+a[1])/2};if(Ts&&ae==="orbit")oe.d=Lt(oe.d*Ts.d/Math.max(20,r.d),18,4200),oe.yaw+=Ii(r.a-Ts.a),oe.pitch=Lt(oe.pitch+(r.y-Ts.y)*0.004,0.03,1.53);Ts=r}});var Sp=(t)=>{if(!Cs.delete(t.pointerId))return;if(Ts=null,t.type==="pointerup"&&cr<6&&!Cs.size&&Wo===0)h1(t.clientX,t.clientY)};qi.addEventListener("pointerup",Sp);qi.addEventListener("pointercancel",Sp);qi.addEventListener("contextmenu",(t)=>t.preventDefault());qi.addEventListener("wheel",(t)=>{if(t.preventDefault(),!fr)return;if(ie)ti(),Vn();let e=Lt(t.deltaY*(t.deltaMode?30:1),-240,240);if(ae==="orbit"){if(Le)Le=null,Object.assign(oe,fe);let n=Math.exp(e*0.0016),i=oe.d;oe.d=Lt(oe.d*n,18,4200);let s=Sh(t.clientX,t.clientY);if(s&&e<0){let a=1-oe.d/i;oe.x+=(s.x-oe.x)*a,oe.z+=(s.z-oe.z)*a,ma(oe)}}else if(ae==="fly"){let n=-e*0.05*Lt(Rt.y/60,0.3,3);Rt.x-=Math.sin(Rt.yaw)*Math.cos(Rt.pitch)*n,Rt.z-=Math.cos(Rt.yaw)*Math.cos(Rt.pitch)*n,Rt.y=Math.max(ne(Rt.x,Rt.z)+1.7,Rt.y+Math.sin(Rt.pitch)*n)}else if(ae==="drive")Ce.C.d=Lt(Ce.C.d*Math.exp(e*0.0014),6,26)},{passive:!1});addEventListener("keydown",(t)=>{if(t.target.matches?.("input,select,textarea"))return;if(je[t.code]=!0,/Arrow|Space/.test(t.code))t.preventDefault();if(ie&&/Key[WASD]|Arrow|Escape/.test(t.code))ti(),Vn();if(t.repeat||t.ctrlKey||t.metaKey)return;if(t.code==="Digit1")mi("orbit");if(t.code==="Digit2")mi("walk");if(t.code==="Digit3")mi("fly");if(t.code==="Digit4")mi("tour");if(t.code==="Digit5")mi("drive");if(ae==="drive"&&!Le){if(t.code==="KeyC")yp();if(t.code==="KeyR")Mh()}if(t.code==="Escape")mr(),Go();if(t.code==="KeyH")document.body.classList.toggle("clean")});addEventListener("keyup",(t)=>{je[t.code]=!1});addEventListener("blur",()=>{for(let t in je)je[t]=!1});{let t=Qt("#stick"),e=Qt("#knob"),n=null,i=(a)=>{let r=t.getBoundingClientRect(),o=r.width/2,l=(a.clientX-r.left-o)/o,c=(a.clientY-r.top-o)/o,f=Math.hypot(l,c);if(f>1)l/=f,c/=f;Qn.x=Math.abs(l)<0.12?0:l,Qn.y=Math.abs(c)<0.12?0:c,e.style.transform=`translate(${l*o*0.6}px,${c*o*0.6}px)`};t.addEventListener("pointerdown",(a)=>{n=a.pointerId,t.setPointerCapture(n),i(a)}),t.addEventListener("pointermove",(a)=>{if(a.pointerId===n)i(a)});let s=()=>{n=null,Qn.x=Qn.y=0,e.style.transform=""};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}for(let[t,e]of[["#pGas","gas"],["#pBrake","brake"]]){let n=Qt(t);n.addEventListener("pointerdown",(i)=>{n.setPointerCapture(i.pointerId),Ps[e]=1,n.classList.add("on")});for(let i of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(i,()=>{Ps[e]=0,n.classList.remove("on")});n.addEventListener("contextmenu",(i)=>i.preventDefault())}var Ho=new We;qe.add(Ho);var o1=new $n({color:16761370,transparent:!0,opacity:0.34,depthWrite:!1,side:Fe}),c1=new us({color:16765514,transparent:!0,opacity:0.95});function ba(t){while(Ho.children.length)Ho.children.pop().geometry.dispose();if(!t)return;let e=[],n=[],i=t.r.length,s=t.g-0.2,a=t.g+t.h+0.5,r=0,o=0;t.r.forEach((p)=>{r+=p[0]/i,o+=p[1]/i});let l=t.r.map((p)=>{let h=p[0]-r,x=p[1]-o,m=Math.hypot(h,x)||1;return[p[0]+h/m*0.5,p[1]+x/m*0.5]});for(let p=0;p<i;p++){let h=l[p],x=l[(p+1)%i];e.push(h[0],s,h[1],x[0],s,x[1],x[0],a,x[1],h[0],s,h[1],x[0],a,x[1],h[0],a,h[1]),n.push(h[0],a,h[1],x[0],a,x[1],h[0],s,h[1],h[0],a,h[1])}for(let p of Ai.triangulateShape(l.map((h)=>new te(...h)),[]))for(let h of p)e.push(l[h][0],a,l[h][1]);let c=new Re;c.setAttribute("position",new re(e,3));let f=new Re;f.setAttribute("position",new re(n,3)),Ho.add(new pe(c,o1),new ds(f,c1))}function l1(t){return Z._names||=(()=>{let e=new Map;for(let n of Z.map.poi){if(/^(transit|quarter|neighbourhood|parking|bicycle_rental|park|pitch|playground|artwork)$/.test(n[3]))continue;let i=Z.hit(n[1],n[2]);if(i){if(!e.has(i))e.set(i,[]);if(!e.get(i).includes(n[0]))e.get(i).push(n[0])}}return e})(),Z._names.get(t)||[]}function h1(t,e){if(ae==="drive")return;Vo.set(t/fa*2-1,1-e/pa*2),ua.setFromCamera(Vo,ee);let n=Z.pick(ua),i=ae==="drive"?null:Ce.pick(ua);if(i!==null&&(!n||i<n.p.distanceTo(ee.position)))return u1();if(ae==="drive")return;if(!n){if(Z.stdGroup&&ua.intersectObject(Z.stdGroup,!0)[0])return wh(la.find((r)=>r.id==="stadium"));return mr()}if(n.b===Z.sta)return ba(n.b),wh(la.find((r)=>r.id==="station"),!0);let s=n.b,a=l1(s);ba(s),qo(a[0]||(s.use===14?"建物":Lo[s.use].replace("施設","")),a.length>1?a.slice(1,6).join("、"):"",[["用途",Lo[s.use]],["高さ",s.h.toFixed(1)+" m"],["階数",s.st&&s.st<80?s.st+" 階":"データなし"],["建築面積",Math.round(s.a).toLocaleString()+" m²"]],"国土交通省 PLATEAU（さいたま市 2025年度）の建物データ")}function qo(t,e,n,i,s){let a=Qt("#card");a.hidden=!1,Qt("#cT").textContent=t,Qt("#cS").textContent=e||"",Qt("#cS").hidden=!e;let r=Qt("#cD");r.replaceChildren();for(let[l,c]of n){let f=document.createElement("dt"),p=document.createElement("dd");f.textContent=l,p.textContent=c,r.append(f,p)}Qt("#cN").textContent=i||"";let o=Qt("#cA");o.replaceChildren();for(let[l,c]of s||[]){let f=document.createElement("button");f.textContent=l,f.onclick=c,o.append(f)}}function u1(){ba(null),qo("アレンH ミライ","マツダ ボンゴトラックがベースの、軽快なキャンピングカーです。この街を運転して回れます。",[["全長","4,620 mm"],["全幅","1,880 mm"],["全高","2,740 mm"],["乗る人数","6人"]],"",[["運転する",()=>mi("drive")],["室内を見る",()=>open("../alen-camper/","_blank","noopener")]])}function mr(){Qt("#card").hidden=!0,ba(null)}function wh(t,e){if(!e)ba(null);qo(t.name,t.text,t.rows||[],"",[["上から見る",()=>Rs(t.view)],...t.walk?[["地上に立つ",()=>dr(...t.walk)]]:[]])}function d1(){if(ae==="drive")_p();if(ae!=="orbit"){let t=ee.position;Object.assign(fe,{x:t.x-Math.sin(Rt.yaw)*80,z:t.z-Math.cos(Rt.yaw)*80,y:ne(t.x,t.z),d:100,yaw:Rt.yaw,pitch:0.3})}ae="orbit",Le=null,mr(),ie={i:-1,t:0},Object.assign(oe,fe),wp(),Vn()}function wp(){ie.i=(ie.i+1)%fh.length,ie.t=0;let t=fh[ie.i];ie.a={...fe},ie.b={up:0,...t.a},ie.c={...ie.b,...t.b};for(let i of["b","c"])ie[i].y=ne(ie[i].x,ie[i].z)+(ie[i].up||0);ie.b.yaw=ie.a.yaw+Ii(ie.b.yaw-ie.a.yaw),ie.c.yaw=ie.b.yaw+(t.b.yaw===void 0?0:t.b.yaw-t.a.yaw);let e=Math.hypot(ie.a.x-ie.b.x,ie.a.z-ie.b.z);ie.T1=Lt(2.2+e/420,2.6,5.5),ie.T2=t.T||9,ie.dist=e;let n=Qt("#cap");n.classList.remove("on"),setTimeout(()=>{if(!ie)return;Qt("#capT").textContent=t.name,Qt("#capS").textContent=t.text,n.classList.add("on")},ie.T1*700)}function f1(t){let e=ie;if(e.t+=t,e.t<e.T1){let n=e.t/e.T1,i=n*n*n*(n*(n*6-15)+10),s=Math.sin(Math.PI*i)*Lt(e.dist*0.45,0,520);for(let a of["x","z","y","yaw","pitch"])fe[a]=Ht(e.a[a],e.b[a],i);fe.d=Math.exp(Ht(Math.log(e.a.d),Math.log(e.b.d),i))+s,fe.pitch=Math.min(1.4,fe.pitch+s/2600)}else{let n=(e.t-e.T1)/e.T2,i=n<1?n*(1-0*n):1;for(let s of["x","z","y","yaw","pitch","d"])fe[s]=Ht(e.b[s],e.c[s],i);if(n>=1)wp()}Object.assign(oe,fe)}function ti(){ie=null,Qt("#cap").classList.remove("on"),Object.assign(oe,fe),oe.y=ne(oe.x,oe.z)}function p1(){Object.assign(fe,{x:60,z:40,y:6,d:2100,yaw:0.95,pitch:0.52}),Object.assign(oe,fe),Rs({x:205,z:330,d:620,yaw:0.62,pitch:0.4},5)}var Vi=null,m1=(t)=>`${Math.floor(t)}:${String(Math.floor(t%1*60+0.001)).padStart(2,"0")}`;function lr(t,e){nh(wn,qe,t,e??Ue.cloud),Qt("#tm").textContent=m1(t),Qt("#time").value=t;for(let n of document.querySelectorAll("[data-h]"))n.setAttribute("aria-pressed",Math.abs(+n.dataset.h-t)<0.02)}var Go=()=>{for(let t of["#pPlace","#pView"])Qt(t).hidden=!0;for(let t of["#bPlace","#bView"])Qt(t).setAttribute("aria-expanded",!1)};function g1(){for(let a of document.querySelectorAll("[data-m]"))a.onclick=()=>{if(a.blur(),a.dataset.m==="tour"&&ie)ti(),Vn();else mi(a.dataset.m)};for(let[a,r]of[["#bPlace","#pPlace"],["#bView","#pView"]])Qt(a).onclick=()=>{let o=Qt(r).hidden;Go(),Qt(r).hidden=!o,Qt(a).setAttribute("aria-expanded",o)};let t=Qt("#places");for(let a of la){let r=document.createElement("li"),o=document.createElement("button");o.innerHTML="<b></b><span></span>",o.firstChild.textContent=a.name,o.lastChild.textContent=a.kind,o.onclick=()=>{if(ie)ti();if(wh(a),Rs(a.view),innerWidth<760)Go()},r.append(o),t.append(r)}let e=Qt("#find"),n=Qt("#found");e.oninput=()=>{let a=e.value.trim().toLowerCase();if(n.replaceChildren(),t.hidden=!!a,!a)return;let r=Z.map.poi.filter((o)=>o[0].toLowerCase().includes(a)&&o[3]!=="transit").slice(0,14);for(let o of r){let l=document.createElement("li"),c=document.createElement("button");c.innerHTML="<b></b>",c.firstChild.textContent=o[0],c.onclick=()=>{if(ie)ti();Rs({x:o[1],z:o[2],d:130,pitch:0.55,yaw:fe.yaw});let f=Z.hit(o[1],o[2]);if(ba(f),f)qo(o[0],"",[["用途",Lo[f.use]],["高さ",f.h.toFixed(1)+" m"]],"");if(innerWidth<760)Go()},l.append(c),n.append(l)}if(!r.length){let o=document.createElement("li");o.className="none",o.textContent="見つかりませんでした。店名や施設名の一部で試してください。",n.append(o)}},Qt("#time").oninput=(a)=>{Vi=null,lr(+a.target.value)};for(let a of document.querySelectorAll("[data-h]"))a.onclick=()=>{let r=Ue.hour,o=+a.dataset.h;Vi={a:r,z:o,t:0}};Qt("#cloud").oninput=(a)=>lr(Ue.hour,+a.target.value);let i=Qt("#lay");if(i.onchange=()=>{let a=(r)=>i.querySelector(`[name=${r}]`).checked;document.body.classList.toggle("nolabel",!a("label")),da.on=_h.on=a("car"),ur.on=a("people"),xe.uPhoto.value=a("photo")?1:0,xa.ao=a("fine")&&!Mn,Ep=a("fine")?1:0.7,ga()},Mn)i.querySelector("[name=fine]").checked=!1;Qt("#cX").onclick=mr,Qt("#zin").onclick=()=>hp(0.62),Qt("#zout").onclick=()=>hp(1.6),Qt("#north").onclick=()=>{if(ae==="orbit")oe.yaw=fe.yaw+Ii(-fe.yaw);else{let a=Rt.yaw,r=Ii(-a);Le={t:0,T:0.6,f:(o)=>{Rt.yaw=a+r*o*o*(3-2*o)}}}};let s=Qt("#mini");s.style.backgroundImage=`url(${fp}mini.webp)`,s.onclick=(a)=>{let r=s.getBoundingClientRect(),o=Z.map.region,l=o.x0+(a.clientX-r.left)/r.width*(o.x1-o.x0),c=o.z0+(a.clientY-r.top)/r.height*(o.z1-o.z0);if(ie)ti();if(ae==="drive")Mh(l,c);else if(ae==="walk"){let f=yh(l,c);dr(f[0],f[1],f[2])}else Rs({x:l,z:c,d:ae==="orbit"?fe.d:400,yaw:fe.yaw,pitch:Lt(fe.pitch,0.3,1.2)})},Qt("#dSeat").onclick=(a)=>{a.currentTarget.blur(),yp()},Qt("#dRoad").onclick=(a)=>{a.currentTarget.blur(),Mh()},Vn(),lr(Ue.hour)}var hp=(t)=>{if(ie)ti(),Vn();if(ae==="orbit")oe.d=Lt(oe.d*t,18,4200);else if(ae==="fly")Rt.y=Math.max(ne(Rt.x,Rt.z)+2,Rt.y*t)},Ep=1,Pi=1;function ga(){fa=innerWidth,pa=innerHeight;let t=Math.min(devicePixelRatio||1,Mn?1.25:1.5)*Ep*Pi,e=Math.max(2,Math.round(fa*t)),n=Math.max(2,Math.round(pa*t));wn.setPixelRatio(1),wn.setSize(e,n,!1),xa.size(e,n),ee.aspect=fa/pa,ee.updateProjectionMatrix()}addEventListener("resize",()=>fr&&ga());var Es=new J,ar=new J,up=0;function Eh(t){if(xe.uTime.value+=t,Vi){Vi.t+=t/2.2;let i=Lt(Vi.t,0,1),s=i*i*(3-2*i);if(lr(Ht(Vi.a,Vi.z,s)),i>=1)Vi=null}vp(t);for(let i of pi)i(t,xe.uTime.value,ee);if(Jf(),Ce){if(Ce.show(ee),Z.camperLabel?.(Ce.S,ae==="drive"&&!ie),ae==="drive")r1(t)}ee.getWorldDirection(ar);let e=ae==="orbit"||ie,n;if(e){if(Es.set(fe.x,fe.y,fe.z),n=Lt(fe.d*1,70,1500),fe.pitch<0.35)Es.addScaledVector(ar.setY(0).normalize(),0)}else{let i=Z.alt;n=Lt(70+i*1.3,75,900),ar.y=0,ar.normalize(),Es.copy(ee.position).addScaledVector(ar,n*0.62),Es.y=ne(Lt(Es.x,-1200,1390),Lt(Es.z,-1300,1410))}if(vf(Es,n),ra.position.copy(ee.position),wn.info.reset(),xa.render(qe,ee),Z.labels?.(ee,fa,pa,ae==="drive"?"walk":ae,Z.alt),(up+=t)>0.08){up=0;let i=Z.map.region,s=ae==="drive"?Ce.S:ae==="orbit"?fe:Rt,{x:a,z:r}=s;Qt("#me").style.left=(a-i.x0)/(i.x1-i.x0)*100+"%",Qt("#me").style.top=(r-i.z0)/(i.z1-i.z0)*100+"%",Qt("#me").style.transform=`translate(-50%,-50%) rotate(${ae==="drive"?Math.PI/2-Ce.S.h:-ee.rotation.y}rad)`,Qt("#north i").style.transform=`rotate(${ee.rotation.y}rad)`}if(or>0)or-=t,Qt("#hint").classList.toggle("on",or>0)}var dp=0,gh=0,xh=0,rr=null,bh=0;function Tp(t){requestAnimationFrame(Tp);let e=(t-dp)/1000;if(dp=t,e>0&&e<0.5){if(gh+=e,++xh===50){let n=gh/xh;if(Z.fps=1/n,bh--,rr){if(n>rr.f*0.93)Pi=rr.a,bh=40,ga();rr=null}else if(n>0.03&&Pi>0.55&&bh<=0&&!document.hidden)rr={f:n,a:Pi},Pi=Math.max(0.55,Pi*0.8),ga();else if(n<0.0135&&Pi<1)Pi=Math.min(1,Pi*1.06),ga();gh=xh=0}}Eh(Lt(e,0,0.066))}window.__map={D:Z,U:xe,O:fe,G:oe,P:Rt,cam:ee,scene:qe,renderer:wn,pipe:xa,state:Ue,timing:xp,step:Eh,setMode:mi,flyTo:Rs,goWalk:dr,applyTime:lr,get tour(){return ie},get mode(){return ae},get traffic(){return da},get people(){return ur},get drive(){return Ce},keys:je,pedal:Ps,look(t){if(Le=null,ie)ti();ae="orbit",Vn(),Object.assign(fe,{y:ne(t.x,t.z)+(t.up||0)},t),Object.assign(oe,fe)},stand(t,e,n,i=0,s){if(Le=null,ie)ti();ae=s?"fly":"walk",Vn(),Object.assign(Rt,{x:t,z:e,yaw:n,pitch:i,y:s??ne(t,e)+pr}),nn.x=nn.z=0,ee.fov=ae==="walk"?62:46},stop(){fr=!1}};e1().catch((t)=>{console.error(t),mp("地図を開けませんでした","通信が切れている可能性があります。ページを読み込み直してください。（"+t.message+"）")});
