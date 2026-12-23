var J5="188";var Q5=0,KK=1,Z5=2;var n9=1,K5=2,yJ=3,hJ=0,U8=1,g6=2,s9=0,I7=1,L7=2,$K=3,YK=4,$5=5;var bJ=100,Y5=101,H5=102,U5=103,X5=104,W5=200,G5=201,E5=202,N5=203,F5=204,O5=205,D5=206,R5=207,V5=208,q5=209,B5=210,I5=211,L5=212,M5=213,_5=214,A5=0,C5=1,k5=2,HK=3,P5=4,T5=5,w5=6,z5=7,S5=0,j5=1,v5=2,k8=0,UK=1,XK=2,WK=3,GK=4,EK=5,NK=6,FK=7;var i9=301,S9=302,M7=303,_7=304,bQ=1000,o9=1001,f5=1002,B8=1003,xQ=1004;var OK=1005;var E8=1006,y5=1007;var g8=1008;var N8=1009,h5=1010,b5=1011,A7=1012,DK=1013,t8=1014,P8=1015,T8=1016,RK=1017,VK=1018,a9=1020,x5=35902,g5=35899,p5=1021,m5=1022,I8=1023,r9=1026,O9=1027,xJ=1028,C7=1029,t9=1030,qK=1031;var BK=1033,gQ=33776,pQ=33777,mQ=33778,lQ=33779,IK=35840,LK=35841,MK=35842,_K=35843,AK=36196,CK=37492,kK=37496,PK=37488,TK=37489,dQ=37490,wK=37491,zK=37808,SK=37809,jK=37810,vK=37811,fK=37812,yK=37813,hK=37814,bK=37815,xK=37816,gK=37817,pK=37818,mK=37819,lK=37820,dK=37821,uK=36492,cK=36494,nK=36495,sK=36283,iK=36284,uQ=36285,oK=36286;var aK=0,l5=1,p8="",gJ="srgb",rK="srgb-linear",tK="linear",j6="srgb";var d5=512,u5=513,c5=514,eK=515,n5=516,s5=517,J$=518,Q$=519;var Z$="300 es",K$=2000;function XX(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var WX={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")WX.Float16Array=Float16Array;function GX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function R7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function i5(){let J=R7("canvas");return J.style.display="block",J}var DY={},vJ=null;function $$(...J){let Q="THREE."+J.shift();if(vJ)vJ("log",Q,...J);else console.log(Q,...J)}function o5(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let Z=J[1];if(Z&&Z.isStackTrace)J[0]+=" "+Z.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function H6(...J){J=o5(J);let Q="THREE."+J.shift();if(vJ)vJ("warn",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.warn(Z.getError(Q));else console.warn(Q,...J)}}function Y6(...J){J=o5(J);let Q="THREE."+J.shift();if(vJ)vJ("error",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.error(Z.getError(Q));else console.error(Q,...J)}}function C8(...J){let Q=J.join(" ");if(Q in DY)return;DY[Q]=!0,H6(...J)}function a5(J,Q,Z){return new Promise(function(K,$){function Y(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:$();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Z);break;default:K()}}setTimeout(Y,Z)})}var r5={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class D9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let K=Z[J];if(K!==void 0){let $=K.indexOf(Q);if($!==-1)K.splice($,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let K=Z.slice(0);for(let $=0,Y=K.length;$<Y;$++)K[$].call(this,J);J.target=null}}}var Y8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var TZ=Math.PI/180,fQ=180/Math.PI;function k7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(Y8[J&255]+Y8[J>>8&255]+Y8[J>>16&255]+Y8[J>>24&255]+"-"+Y8[Q&255]+Y8[Q>>8&255]+"-"+Y8[Q>>16&15|64]+Y8[Q>>24&255]+"-"+Y8[Z&63|128]+Y8[Z>>8&255]+"-"+Y8[Z>>16&255]+Y8[Z>>24&255]+Y8[K&255]+Y8[K>>8&255]+Y8[K>>16&255]+Y8[K>>24&255]).toLowerCase()}function q6(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function EX(J,Q){return(J%Q+Q)%Q}function wZ(J,Q,Z){return(1-Z)*J+Z*Q}function cQ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function Y$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function NX(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let Z=Y$(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/Z,-1)}function FX(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let Z=Y$(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*Z)}class r0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*Z+K[6],this.y=K[1]*Q+K[4]*Z+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=q6(this.x,J.x,Q.x),this.y=q6(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=q6(this.x,J,Q),this.y=q6(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(q6(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(q6(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),K=Math.sin(Q),$=this.x-J.x,Y=this.y-J.y;return this.x=$*Z-Y*K+J.x,this.y=$*K+Y*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class R9{constructor(J=0,Q=0,Z=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=K}static slerpFlat(J,Q,Z,K,$,Y,H){let U=Z[K+0],W=Z[K+1],X=Z[K+2],G=Z[K+3],F=$[Y+0],D=$[Y+1],V=$[Y+2],R=$[Y+3];if(G!==R||U!==F||W!==D||X!==V){let L=U*F+W*D+X*V+G*R;if(L<0)F=-F,D=-D,V=-V,R=-R,L=-L;let E=1-H;if(L<0.9995){let N=Math.acos(L),q=Math.sin(N);E=Math.sin(E*N)/q,H=Math.sin(H*N)/q,U=U*E+F*H,W=W*E+D*H,X=X*E+V*H,G=G*E+R*H}else{U=U*E+F*H,W=W*E+D*H,X=X*E+V*H,G=G*E+R*H;let N=1/Math.sqrt(U*U+W*W+X*X+G*G);U*=N,W*=N,X*=N,G*=N}}J[Q]=U,J[Q+1]=W,J[Q+2]=X,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,Z,K,$,Y){let H=Z[K],U=Z[K+1],W=Z[K+2],X=Z[K+3],G=$[Y],F=$[Y+1],D=$[Y+2],V=$[Y+3];return J[Q]=H*V+X*G+U*D-W*F,J[Q+1]=U*V+X*F+W*G-H*D,J[Q+2]=W*V+X*D+H*F-U*G,J[Q+3]=X*V-H*G-U*F-W*D,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,K){return this._x=J,this._y=Q,this._z=Z,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:K,_z:$,_order:Y}=J,H=Math.cos,U=Math.sin,W=H(Z/2),X=H(K/2),G=H($/2),F=U(Z/2),D=U(K/2),V=U($/2);switch(Y){case"XYZ":this._x=F*X*G+W*D*V,this._y=W*D*G-F*X*V,this._z=W*X*V+F*D*G,this._w=W*X*G-F*D*V;break;case"YXZ":this._x=F*X*G+W*D*V,this._y=W*D*G-F*X*V,this._z=W*X*V-F*D*G,this._w=W*X*G+F*D*V;break;case"ZXY":this._x=F*X*G-W*D*V,this._y=W*D*G+F*X*V,this._z=W*X*V+F*D*G,this._w=W*X*G-F*D*V;break;case"ZYX":this._x=F*X*G-W*D*V,this._y=W*D*G+F*X*V,this._z=W*X*V-F*D*G,this._w=W*X*G+F*D*V;break;case"YZX":this._x=F*X*G+W*D*V,this._y=W*D*G+F*X*V,this._z=W*X*V-F*D*G,this._w=W*X*G-F*D*V;break;case"XZY":this._x=F*X*G-W*D*V,this._y=W*D*G-F*X*V,this._z=W*X*V+F*D*G,this._w=W*X*G+F*D*V;break;default:H6("Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,K=Math.sin(Z);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],K=Q[4],$=Q[8],Y=Q[1],H=Q[5],U=Q[9],W=Q[2],X=Q[6],G=Q[10],F=Z+H+G;if(F>0){let D=0.5/Math.sqrt(F+1);this._w=0.25/D,this._x=(X-U)*D,this._y=($-W)*D,this._z=(Y-K)*D}else if(Z>H&&Z>G){let D=2*Math.sqrt(1+Z-H-G);this._w=(X-U)/D,this._x=0.25*D,this._y=(K+Y)/D,this._z=($+W)/D}else if(H>G){let D=2*Math.sqrt(1+H-Z-G);this._w=($-W)/D,this._x=(K+Y)/D,this._y=0.25*D,this._z=(U+X)/D}else{let D=2*Math.sqrt(1+G-Z-H);this._w=(Y-K)/D,this._x=($+W)/D,this._y=(U+X)/D,this._z=0.25*D}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(q6(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let K=Math.min(1,Q/Z);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:K,_z:$,_w:Y}=J,H=Q._x,U=Q._y,W=Q._z,X=Q._w;return this._x=Z*X+Y*H+K*W-$*U,this._y=K*X+Y*U+$*H-Z*W,this._z=$*X+Y*W+Z*U-K*H,this._w=Y*X-Z*H-K*U-$*W,this._onChangeCallback(),this}slerp(J,Q){let{_x:Z,_y:K,_z:$,_w:Y}=J,H=this.dot(J);if(H<0)Z=-Z,K=-K,$=-$,Y=-Y,H=-H;let U=1-Q;if(H<0.9995){let W=Math.acos(H),X=Math.sin(W);U=Math.sin(U*W)/X,Q=Math.sin(Q*W)/X,this._x=this._x*U+Z*Q,this._y=this._y*U+K*Q,this._z=this._z*U+$*Q,this._w=this._w*U+Y*Q,this._onChangeCallback()}else this._x=this._x*U+Z*Q,this._y=this._y*U+K*Q,this._z=this._z*U+$*Q,this._w=this._w*U+Y*Q,this.normalize();return this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),K=Math.sqrt(1-Z),$=Math.sqrt(Z);return this.set(K*Math.sin(J),K*Math.cos(J),$*Math.sin(Q),$*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class s{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,Z=0){this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(RY.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(RY.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,K=this.z,$=J.elements;return this.x=$[0]*Q+$[3]*Z+$[6]*K,this.y=$[1]*Q+$[4]*Z+$[7]*K,this.z=$[2]*Q+$[5]*Z+$[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,K=this.z,$=J.elements,Y=1/($[3]*Q+$[7]*Z+$[11]*K+$[15]);return this.x=($[0]*Q+$[4]*Z+$[8]*K+$[12])*Y,this.y=($[1]*Q+$[5]*Z+$[9]*K+$[13])*Y,this.z=($[2]*Q+$[6]*Z+$[10]*K+$[14])*Y,this}applyQuaternion(J){let Q=this.x,Z=this.y,K=this.z,$=J.x,Y=J.y,H=J.z,U=J.w,W=2*(Y*K-H*Z),X=2*(H*Q-$*K),G=2*($*Z-Y*Q);return this.x=Q+U*W+Y*G-H*X,this.y=Z+U*X+H*W-$*G,this.z=K+U*G+$*X-Y*W,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,K=this.z,$=J.elements;return this.x=$[0]*Q+$[4]*Z+$[8]*K,this.y=$[1]*Q+$[5]*Z+$[9]*K,this.z=$[2]*Q+$[6]*Z+$[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=q6(this.x,J.x,Q.x),this.y=q6(this.y,J.y,Q.y),this.z=q6(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=q6(this.x,J,Q),this.y=q6(this.y,J,Q),this.z=q6(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(q6(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:K,z:$}=J,Y=Q.x,H=Q.y,U=Q.z;return this.x=K*U-$*H,this.y=$*Y-Z*U,this.z=Z*H-K*Y,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return zZ.copy(this).projectOnVector(J),this.sub(zZ)}reflect(J){return this.sub(zZ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(q6(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,K=this.z-J.z;return Q*Q+Z*Z+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let K=Math.sin(Q)*J;return this.x=K*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=K*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var zZ=new s,RY=new R9;class N6{static{this.prototype.isMatrix3=!0}constructor(J,Q,Z,K,$,Y,H,U,W){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,K,$,Y,H,U,W)}set(J,Q,Z,K,$,Y,H,U,W){let X=this.elements;return X[0]=J,X[1]=K,X[2]=H,X[3]=Q,X[4]=$,X[5]=U,X[6]=Z,X[7]=Y,X[8]=W,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,K=Q.elements,$=this.elements,Y=Z[0],H=Z[3],U=Z[6],W=Z[1],X=Z[4],G=Z[7],F=Z[2],D=Z[5],V=Z[8],R=K[0],L=K[3],E=K[6],N=K[1],q=K[4],I=K[7],M=K[2],k=K[5],C=K[8];return $[0]=Y*R+H*N+U*M,$[3]=Y*L+H*q+U*k,$[6]=Y*E+H*I+U*C,$[1]=W*R+X*N+G*M,$[4]=W*L+X*q+G*k,$[7]=W*E+X*I+G*C,$[2]=F*R+D*N+V*M,$[5]=F*L+D*q+V*k,$[8]=F*E+D*I+V*C,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],$=J[3],Y=J[4],H=J[5],U=J[6],W=J[7],X=J[8];return Q*Y*X-Q*H*W-Z*$*X+Z*H*U+K*$*W-K*Y*U}invert(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],$=J[3],Y=J[4],H=J[5],U=J[6],W=J[7],X=J[8],G=X*Y-H*W,F=H*U-X*$,D=W*$-Y*U,V=Q*G+Z*F+K*D;if(V===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/V;return J[0]=G*R,J[1]=(K*W-X*Z)*R,J[2]=(H*Z-K*Y)*R,J[3]=F*R,J[4]=(X*Q-K*U)*R,J[5]=(K*$-H*Q)*R,J[6]=D*R,J[7]=(Z*U-W*Q)*R,J[8]=(Y*Q-Z*$)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,K,$,Y,H){let U=Math.cos($),W=Math.sin($);return this.set(Z*U,Z*W,-Z*(U*Y+W*H)+Y+J,-K*W,K*U,-K*(-W*Y+U*H)+H+Q,0,0,1),this}scale(J,Q){return C8("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(SZ.makeScale(J,Q)),this}rotate(J){return C8("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(SZ.makeRotation(-J)),this}translate(J,Q){return C8("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(SZ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let K=0;K<9;K++)if(Q[K]!==Z[K])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var SZ=new N6,VY=new N6().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),qY=new N6().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function OX(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function($,Y,H){if(this.enabled===!1||Y===H||!Y||!H)return $;if(this.spaces[Y].transfer==="srgb")$.r=N9($.r),$.g=N9($.g),$.b=N9($.b);if(this.spaces[Y].primaries!==this.spaces[H].primaries)$.applyMatrix3(this.spaces[Y].toXYZ),$.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")$.r=jJ($.r),$.g=jJ($.g),$.b=jJ($.b);return $},workingToColorSpace:function($,Y){return this.convert($,this.workingColorSpace,Y)},colorSpaceToWorking:function($,Y){return this.convert($,Y,this.workingColorSpace)},getPrimaries:function($){return this.spaces[$].primaries},getTransfer:function($){if($==="")return"linear";return this.spaces[$].transfer},getToneMappingMode:function($){return this.spaces[$].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function($,Y=this.workingColorSpace){return $.fromArray(this.spaces[Y].luminanceCoefficients)},define:function($){Object.assign(this.spaces,$)},_getMatrix:function($,Y,H){return $.copy(this.spaces[H].fromXYZ).multiply(this.spaces[Y].toXYZ)},_getDrawingBufferColorSpace:function($){return this.spaces[$].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function($=this.workingColorSpace){return this.spaces[$].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:VY,fromXYZ:qY,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:VY,fromXYZ:qY,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var I6=OX();function N9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function jJ(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var qJ;class H${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(qJ===void 0)qJ=R7("canvas");qJ.width=J.width,qJ.height=J.height;let K=qJ.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);Z=qJ}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=R7("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let K=Z.getImageData(0,0,J.width,J.height),$=K.data;for(let Y=0;Y<$.length;Y++)$[Y]=N9($[Y]/255)*255;return Z.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(N9(Q[Z]/255)*255);else Q[Z]=N9(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return H6("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var DX=0;class P7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DX++}),this.uuid=k7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},K=this.data;if(K!==null){let $;if(Array.isArray(K)){$=[];for(let Y=0,H=K.length;Y<H;Y++)if(K[Y].isDataTexture)$.push(jZ(K[Y].image));else $.push(jZ(K[Y]))}else $=jZ(K);Z.url=$}if(!Q)J.images[this.uuid]=Z;return Z}}function jZ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return H$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return H6("Texture: Unable to serialize Texture."),{}}var RX=0,vZ=new s;class s6 extends D9{constructor(J=s6.DEFAULT_IMAGE,Q=s6.DEFAULT_MAPPING,Z=1001,K=1001,$=1006,Y=1008,H=1023,U=1009,W=s6.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:RX++}),this.uuid=k7(),this.name="",this.source=new P7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=K,this.magFilter=$,this.minFilter=Y,this.anisotropy=W,this.format=H,this.internalFormat=null,this.type=U,this.offset=new r0(0,0),this.repeat=new r0(1,1),this.center=new r0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new N6,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vZ).x}get height(){return this.source.getSize(vZ).y}get depth(){return this.source.getSize(vZ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){H6(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){H6(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&Z&&(K.isVector2&&Z.isVector2))K.copy(Z);else if(K&&Z&&(K.isVector3&&Z.isVector3))K.copy(Z);else if(K&&Z&&(K.isMatrix3&&Z.isMatrix3))K.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}s6.DEFAULT_IMAGE=null;s6.DEFAULT_MAPPING=300;s6.DEFAULT_ANISOTROPY=1;class k6{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,Z=0,K=1){this.x=J,this.y=Q,this.z=Z,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,K){return this.x=J,this.y=Q,this.z=Z,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,K=this.z,$=this.w,Y=J.elements;return this.x=Y[0]*Q+Y[4]*Z+Y[8]*K+Y[12]*$,this.y=Y[1]*Q+Y[5]*Z+Y[9]*K+Y[13]*$,this.z=Y[2]*Q+Y[6]*Z+Y[10]*K+Y[14]*$,this.w=Y[3]*Q+Y[7]*Z+Y[11]*K+Y[15]*$,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=q6(J.w,-1,1);this.w=2*Math.acos(Q);let Z=Math.sqrt(1-Q*Q);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,K,$,Y=0.01,H=0.1,U=J.elements,W=U[0],X=U[4],G=U[8],F=U[1],D=U[5],V=U[9],R=U[2],L=U[6],E=U[10];if(Math.abs(X-F)<0.01&&Math.abs(G-R)<0.01&&Math.abs(V-L)<0.01){if(Math.abs(X+F)<0.1&&Math.abs(G+R)<0.1&&Math.abs(V+L)<0.1&&Math.abs(W+D+E-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let q=(W+1)/2,I=(D+1)/2,M=(E+1)/2,k=(X+F)/4,C=(G+R)/4,O=(V+L)/4;if(q>I&&q>M)if(q<0.01)Z=0,K=0.707106781,$=0.707106781;else Z=Math.sqrt(q),K=k/Z,$=C/Z;else if(I>M)if(I<0.01)Z=0.707106781,K=0,$=0.707106781;else K=Math.sqrt(I),Z=k/K,$=O/K;else if(M<0.01)Z=0.707106781,K=0.707106781,$=0;else $=Math.sqrt(M),Z=C/$,K=O/$;return this.set(Z,K,$,Q),this}let N=Math.sqrt((L-V)*(L-V)+(G-R)*(G-R)+(F-X)*(F-X));if(Math.abs(N)<0.001)N=1;return this.x=(L-V)/N,this.y=(G-R)/N,this.z=(F-X)/N,this.w=Math.acos((W+D+E-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=q6(this.x,J.x,Q.x),this.y=q6(this.y,J.y,Q.y),this.z=q6(this.z,J.z,Q.z),this.w=q6(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=q6(this.x,J,Q),this.y=q6(this.y,J,Q),this.z=q6(this.z,J,Q),this.w=q6(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(q6(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class U$ extends D9{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new k6(0,0,J,Q),this.scissorTest=!1,this.viewport=new k6(0,0,J,Q),this.textures=[];let K=Z.count;for(let $=0;$<K;$++)this.textures[$]=new s6({width:J,height:Q,depth:Z.depth}),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveColorBuffer=Z.resolveColorBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.storeMultisampledColorBuffer=Z.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Z.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Z.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview,this.useArrayDepthTexture=Z.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let $=0,Y=this.textures.length;$<Y;$++){let H=this.textures[$],U=H.images?H.images[0]:H.image;if(U.width=J,U.height=Q,U.depth=Z,H.isData3DTexture!==!0)H.isArrayTexture=U.depth>1}let K=this._depthTexture;if(this.textures.length===0&&K!==null&&K.renderTarget===this)K.image.width=J,K.image.height=Q,K.image.depth=Z;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new P7(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class F8 extends U${constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class pJ extends s6{constructor(J=null,Q=1,Z=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class X$ extends s6{constructor(J=null,Q=1,Z=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class C6{static{this.prototype.isMatrix4=!0}constructor(J,Q,Z,K,$,Y,H,U,W,X,G,F,D,V,R,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,K,$,Y,H,U,W,X,G,F,D,V,R,L)}set(J,Q,Z,K,$,Y,H,U,W,X,G,F,D,V,R,L){let E=this.elements;return E[0]=J,E[4]=Q,E[8]=Z,E[12]=K,E[1]=$,E[5]=Y,E[9]=H,E[13]=U,E[2]=W,E[6]=X,E[10]=G,E[14]=F,E[3]=D,E[7]=V,E[11]=R,E[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new C6().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),Z.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,Z=J.elements,K=1/BJ.setFromMatrixColumn(J,0).length(),$=1/BJ.setFromMatrixColumn(J,1).length(),Y=1/BJ.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*K,Q[1]=Z[1]*K,Q[2]=Z[2]*K,Q[3]=0,Q[4]=Z[4]*$,Q[5]=Z[5]*$,Q[6]=Z[6]*$,Q[7]=0,Q[8]=Z[8]*Y,Q[9]=Z[9]*Y,Q[10]=Z[10]*Y,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,K=J.y,$=J.z,Y=Math.cos(Z),H=Math.sin(Z),U=Math.cos(K),W=Math.sin(K),X=Math.cos($),G=Math.sin($);if(J.order==="XYZ"){let F=Y*X,D=Y*G,V=H*X,R=H*G;Q[0]=U*X,Q[4]=-U*G,Q[8]=W,Q[1]=D+V*W,Q[5]=F-R*W,Q[9]=-H*U,Q[2]=R-F*W,Q[6]=V+D*W,Q[10]=Y*U}else if(J.order==="YXZ"){let F=U*X,D=U*G,V=W*X,R=W*G;Q[0]=F+R*H,Q[4]=V*H-D,Q[8]=Y*W,Q[1]=Y*G,Q[5]=Y*X,Q[9]=-H,Q[2]=D*H-V,Q[6]=R+F*H,Q[10]=Y*U}else if(J.order==="ZXY"){let F=U*X,D=U*G,V=W*X,R=W*G;Q[0]=F-R*H,Q[4]=-Y*G,Q[8]=V+D*H,Q[1]=D+V*H,Q[5]=Y*X,Q[9]=R-F*H,Q[2]=-Y*W,Q[6]=H,Q[10]=Y*U}else if(J.order==="ZYX"){let F=Y*X,D=Y*G,V=H*X,R=H*G;Q[0]=U*X,Q[4]=V*W-D,Q[8]=F*W+R,Q[1]=U*G,Q[5]=R*W+F,Q[9]=D*W-V,Q[2]=-W,Q[6]=H*U,Q[10]=Y*U}else if(J.order==="YZX"){let F=Y*U,D=Y*W,V=H*U,R=H*W;Q[0]=U*X,Q[4]=R-F*G,Q[8]=V*G+D,Q[1]=G,Q[5]=Y*X,Q[9]=-H*X,Q[2]=-W*X,Q[6]=D*G+V,Q[10]=F-R*G}else if(J.order==="XZY"){let F=Y*U,D=Y*W,V=H*U,R=H*W;Q[0]=U*X,Q[4]=-G,Q[8]=W*X,Q[1]=F*G+R,Q[5]=Y*X,Q[9]=D*G-V,Q[2]=V*G-D,Q[6]=H*X,Q[10]=R*G+F}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(VX,J,qX)}lookAt(J,Q,Z){let K=this.elements;if(V8.subVectors(J,Q),V8.lengthSq()===0)V8.z=1;if(V8.normalize(),k9.crossVectors(Z,V8),k9.lengthSq()===0){if(Math.abs(Z.z)===1)V8.x+=0.0001;else V8.z+=0.0001;V8.normalize(),k9.crossVectors(Z,V8)}return k9.normalize(),ZQ.crossVectors(V8,k9),K[0]=k9.x,K[4]=ZQ.x,K[8]=V8.x,K[1]=k9.y,K[5]=ZQ.y,K[9]=V8.y,K[2]=k9.z,K[6]=ZQ.z,K[10]=V8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,K=Q.elements,$=this.elements,Y=Z[0],H=Z[4],U=Z[8],W=Z[12],X=Z[1],G=Z[5],F=Z[9],D=Z[13],V=Z[2],R=Z[6],L=Z[10],E=Z[14],N=Z[3],q=Z[7],I=Z[11],M=Z[15],k=K[0],C=K[4],O=K[8],B=K[12],_=K[1],j=K[5],z=K[9],f=K[13],T=K[2],S=K[6],g=K[10],y=K[14],A=K[3],h=K[7],v=K[11],x=K[15];return $[0]=Y*k+H*_+U*T+W*A,$[4]=Y*C+H*j+U*S+W*h,$[8]=Y*O+H*z+U*g+W*v,$[12]=Y*B+H*f+U*y+W*x,$[1]=X*k+G*_+F*T+D*A,$[5]=X*C+G*j+F*S+D*h,$[9]=X*O+G*z+F*g+D*v,$[13]=X*B+G*f+F*y+D*x,$[2]=V*k+R*_+L*T+E*A,$[6]=V*C+R*j+L*S+E*h,$[10]=V*O+R*z+L*g+E*v,$[14]=V*B+R*f+L*y+E*x,$[3]=N*k+q*_+I*T+M*A,$[7]=N*C+q*j+I*S+M*h,$[11]=N*O+q*z+I*g+M*v,$[15]=N*B+q*f+I*y+M*x,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],K=J[8],$=J[12],Y=J[1],H=J[5],U=J[9],W=J[13],X=J[2],G=J[6],F=J[10],D=J[14],V=J[3],R=J[7],L=J[11],E=J[15],N=U*D-W*F,q=H*D-W*G,I=H*F-U*G,M=Y*D-W*X,k=Y*F-U*X,C=Y*G-H*X;return Q*(R*N-L*q+E*I)-Z*(V*N-L*M+E*k)+K*(V*q-R*M+E*C)-$*(V*I-R*k+L*C)}determinantAffine(){let J=this.elements,Q=J[0],Z=J[4],K=J[8],$=J[1],Y=J[5],H=J[9],U=J[2],W=J[6],X=J[10];return Q*(Y*X-H*W)-Z*($*X-H*U)+K*($*W-Y*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],$=J[3],Y=J[4],H=J[5],U=J[6],W=J[7],X=J[8],G=J[9],F=J[10],D=J[11],V=J[12],R=J[13],L=J[14],E=J[15],N=Q*H-Z*Y,q=Q*U-K*Y,I=Q*W-$*Y,M=Z*U-K*H,k=Z*W-$*H,C=K*W-$*U,O=X*R-G*V,B=X*L-F*V,_=X*E-D*V,j=G*L-F*R,z=G*E-D*R,f=F*E-D*L,T=N*f-q*z+I*j+M*_-k*B+C*O;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return J[0]=(H*f-U*z+W*j)*S,J[1]=(K*z-Z*f-$*j)*S,J[2]=(R*C-L*k+E*M)*S,J[3]=(F*k-G*C-D*M)*S,J[4]=(U*_-Y*f-W*B)*S,J[5]=(Q*f-K*_+$*B)*S,J[6]=(L*I-V*C-E*q)*S,J[7]=(X*C-F*I+D*q)*S,J[8]=(Y*z-H*_+W*O)*S,J[9]=(Z*_-Q*z-$*O)*S,J[10]=(V*k-R*I+E*N)*S,J[11]=(G*I-X*k-D*N)*S,J[12]=(H*B-Y*j-U*O)*S,J[13]=(Q*j-Z*B+K*O)*S,J[14]=(R*q-V*M-L*N)*S,J[15]=(X*M-G*q+F*N)*S,this}scale(J){let Q=this.elements,Z=J.x,K=J.y,$=J.z;return Q[0]*=Z,Q[4]*=K,Q[8]*=$,Q[1]*=Z,Q[5]*=K,Q[9]*=$,Q[2]*=Z,Q[6]*=K,Q[10]*=$,Q[3]*=Z,Q[7]*=K,Q[11]*=$,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,K))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),K=Math.sin(Q),$=1-Z,Y=J.x,H=J.y,U=J.z,W=$*Y,X=$*H;return this.set(W*Y+Z,W*H-K*U,W*U+K*H,0,W*H+K*U,X*H+Z,X*U-K*Y,0,W*U-K*H,X*U+K*Y,$*U*U+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,K,$,Y){return this.set(1,Z,$,0,J,1,Y,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,Z){let K=this.elements,$=Q._x,Y=Q._y,H=Q._z,U=Q._w,W=$+$,X=Y+Y,G=H+H,F=$*W,D=$*X,V=$*G,R=Y*X,L=Y*G,E=H*G,N=U*W,q=U*X,I=U*G,M=Z.x,k=Z.y,C=Z.z;return K[0]=(1-(R+E))*M,K[1]=(D+I)*M,K[2]=(V-q)*M,K[3]=0,K[4]=(D-I)*k,K[5]=(1-(F+E))*k,K[6]=(L+N)*k,K[7]=0,K[8]=(V+q)*C,K[9]=(L-N)*C,K[10]=(1-(F+R))*C,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,Z){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let $=this.determinantAffine();if($===0)return Z.set(1,1,1),Q.identity(),this;let Y=BJ.set(K[0],K[1],K[2]).length(),H=BJ.set(K[4],K[5],K[6]).length(),U=BJ.set(K[8],K[9],K[10]).length();if($<0)Y=-Y;y8.copy(this);let W=1/Y,X=1/H,G=1/U;return y8.elements[0]*=W,y8.elements[1]*=W,y8.elements[2]*=W,y8.elements[4]*=X,y8.elements[5]*=X,y8.elements[6]*=X,y8.elements[8]*=G,y8.elements[9]*=G,y8.elements[10]*=G,Q.setFromRotationMatrix(y8),Z.x=Y,Z.y=H,Z.z=U,this}makePerspective(J,Q,Z,K,$,Y,H=2000,U=!1){let W=this.elements,X=2*$/(Q-J),G=2*$/(Z-K),F=(Q+J)/(Q-J),D=(Z+K)/(Z-K),V,R;if(U)V=$/(Y-$),R=Y*$/(Y-$);else if(H===2000)V=-(Y+$)/(Y-$),R=-2*Y*$/(Y-$);else if(H===2001)V=-Y/(Y-$),R=-Y*$/(Y-$);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return W[0]=X,W[4]=0,W[8]=F,W[12]=0,W[1]=0,W[5]=G,W[9]=D,W[13]=0,W[2]=0,W[6]=0,W[10]=V,W[14]=R,W[3]=0,W[7]=0,W[11]=-1,W[15]=0,this}makeOrthographic(J,Q,Z,K,$,Y,H=2000,U=!1){let W=this.elements,X=2/(Q-J),G=2/(Z-K),F=-(Q+J)/(Q-J),D=-(Z+K)/(Z-K),V,R;if(U)V=1/(Y-$),R=Y/(Y-$);else if(H===2000)V=-2/(Y-$),R=-(Y+$)/(Y-$);else if(H===2001)V=-1/(Y-$),R=-$/(Y-$);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return W[0]=X,W[4]=0,W[8]=0,W[12]=F,W[1]=0,W[5]=G,W[9]=0,W[13]=D,W[2]=0,W[6]=0,W[10]=V,W[14]=R,W[3]=0,W[7]=0,W[11]=0,W[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let K=0;K<16;K++)if(Q[K]!==Z[K])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var BJ=new s,y8=new C6,VX=new s(0,0,0),qX=new s(1,1,1),k9=new s,ZQ=new s,V8=new s,BY=new C6,IY=new R9;class F9{constructor(J=0,Q=0,Z=0,K=F9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,K=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let K=J.elements,$=K[0],Y=K[4],H=K[8],U=K[1],W=K[5],X=K[9],G=K[2],F=K[6],D=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(q6(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-X,D),this._z=Math.atan2(-Y,$);else this._x=Math.atan2(F,W),this._z=0;break;case"YXZ":if(this._x=Math.asin(-q6(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(H,D),this._z=Math.atan2(U,W);else this._y=Math.atan2(-G,$),this._z=0;break;case"ZXY":if(this._x=Math.asin(q6(F,-1,1)),Math.abs(F)<0.9999999)this._y=Math.atan2(-G,D),this._z=Math.atan2(-Y,W);else this._y=0,this._z=Math.atan2(U,$);break;case"ZYX":if(this._y=Math.asin(-q6(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(F,D),this._z=Math.atan2(U,$);else this._x=0,this._z=Math.atan2(-Y,W);break;case"YZX":if(this._z=Math.asin(q6(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-X,W),this._y=Math.atan2(-G,$);else this._x=0,this._y=Math.atan2(H,D);break;case"XZY":if(this._z=Math.asin(-q6(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(F,W),this._y=Math.atan2(H,$);else this._x=Math.atan2(-X,D),this._y=0;break;default:H6("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return BY.makeRotationFromQuaternion(J),this.setFromRotationMatrix(BY,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return IY.setFromEuler(this),this.setFromQuaternion(IY,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}F9.DEFAULT_ORDER="XYZ";class T7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var BX=0,LY=new s,IJ=new R9,H9=new C6,KQ=new s,X7=new s,IX=new s,LX=new R9,MY=new s(1,0,0),_Y=new s(0,1,0),AY=new s(0,0,1),CY={type:"added"},MX={type:"removed"},LJ={type:"childadded",child:null},fZ={type:"childremoved",child:null},yZ=!0,hZ=!0;class f6 extends D9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:BX++}),this.uuid=k7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=f6.DEFAULT_UP.clone();let J=new s,Q=new F9,Z=new R9,K=new s(1,1,1);function $(){Z.setFromEuler(Q,!1)}function Y(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange($),Z._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new C6},normalMatrix:{value:new N6}}),this.matrix=new C6,this.matrixWorld=new C6,this.matrixAutoUpdate=yZ,this.matrixWorldAutoUpdate=hZ,this.matrixWorldNeedsUpdate=!1,this.layers=new T7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return IJ.setFromAxisAngle(J,Q),this.quaternion.multiply(IJ),this}rotateOnWorldAxis(J,Q){return IJ.setFromAxisAngle(J,Q),this.quaternion.premultiply(IJ),this}rotateX(J){return this.rotateOnAxis(MY,J)}rotateY(J){return this.rotateOnAxis(_Y,J)}rotateZ(J){return this.rotateOnAxis(AY,J)}translateOnAxis(J,Q){return LY.copy(J).applyQuaternion(this.quaternion),this.position.add(LY.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(MY,J)}translateY(J){return this.translateOnAxis(_Y,J)}translateZ(J){return this.translateOnAxis(AY,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(H9.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)KQ.copy(J);else KQ.set(J,Q,Z);let K=this.parent;if(this.updateWorldMatrix(!0,!1),X7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)H9.lookAt(X7,KQ,this.up);else H9.lookAt(KQ,X7,this.up);if(this.quaternion.setFromRotationMatrix(H9),K)H9.extractRotation(K.matrixWorld),IJ.setFromRotationMatrix(H9),this.quaternion.premultiply(IJ.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return Y6("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(CY),LJ.child=J,this.dispatchEvent(LJ),LJ.child=null;else Y6("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(MX),fZ.child=J,this.dispatchEvent(fZ),fZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),H9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),H9.multiply(J.parent.matrixWorld);return J.applyMatrix4(H9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(CY),LJ.child=J,this.dispatchEvent(LJ),LJ.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,K=this.children.length;Z<K;Z++){let Y=this.children[Z].getObjectByProperty(J,Q);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let K=this.children;for(let $=0,Y=K.length;$<Y;$++)K[$].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X7,J,IX),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X7,LX,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:Z,z:K}=J,$=this.matrix.elements;$[12]+=Q-$[0]*Q-$[4]*Z-$[8]*K,$[13]+=Z-$[1]*Q-$[5]*Z-$[9]*K,$[14]+=K-$[2]*Q-$[6]*Z-$[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q,Z=!1){let K=this.parent;if(J===!0&&K!==null){if(K.updateWorldMatrix(!0,!1)===!0)Z=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Z){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Z=!0}if(Q===!0){let $=this.children;for(let Y=0,H=$.length;Y<H;Y++)$[Y].updateWorldMatrix(!1,!0,Z)}return Z}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,K.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)K.count=this.count;if(this.isInstancedMesh){if(K.type="InstancedMesh",K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)K.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((H)=>({...H})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function $(H,U){if(H[U.uuid]===void 0)H[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=$(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let U=H.shapes;if(Array.isArray(U))for(let W=0,X=U.length;W<X;W++){let G=U[W];$(J.shapes,G)}else $(J.shapes,U)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)$(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let U=0,W=this.material.length;U<W;U++)H.push($(J.materials,this.material[U]));K.material=H}else K.material=$(J.materials,this.material);if(this.children.length>0){K.children=[];for(let H=0;H<this.children.length;H++)K.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let H=0;H<this.animations.length;H++){let U=this.animations[H];K.animations.push($(J.animations,U))}}if(Q){let H=Y(J.geometries),U=Y(J.materials),W=Y(J.textures),X=Y(J.images),G=Y(J.shapes),F=Y(J.skeletons),D=Y(J.animations),V=Y(J.nodes);if(H.length>0)Z.geometries=H;if(U.length>0)Z.materials=U;if(W.length>0)Z.textures=W;if(X.length>0)Z.images=X;if(G.length>0)Z.shapes=G;if(F.length>0)Z.skeletons=F;if(D.length>0)Z.animations=D;if(V.length>0)Z.nodes=V}return Z.object=K,Z;function Y(H){let U=[];for(let W in H){let X=H[W];delete X.metadata,U.push(X)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let K=J.children[Z];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return C8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yZ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){C8('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yZ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return C8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hZ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){C8('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hZ=J}}f6.DEFAULT_UP=new s(0,1,0);class J8 extends f6{constructor(){super();this.isGroup=!0,this.type="Group"}}var _X={type:"move"};class w7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new J8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new J8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new s,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new s;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new J8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new s,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new s,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let K=null,$=null,Y=null,H=this._targetRay,U=this._grip,W=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(W&&J.hand){Y=!0;for(let R of J.hand.values()){let L=Q.getJointPose(R,Z),E=this._getHandJoint(W,R);if(L!==null)E.matrix.fromArray(L.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=L.radius;E.visible=L!==null}let X=W.joints["index-finger-tip"],G=W.joints["thumb-tip"],F=X.position.distanceTo(G.position),D=0.02,V=0.005;if(W.inputState.pinching&&F>D+V)W.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!W.inputState.pinching&&F<=D-V)W.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if($=Q.getPose(J.gripSpace,Z),$!==null){if(U.matrix.fromArray($.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,$.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy($.linearVelocity);else U.hasLinearVelocity=!1;if($.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy($.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(K=Q.getPose(J.targetRaySpace,Z),K===null&&$!==null)K=$;if(K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(_X)}}}if(H!==null)H.visible=K!==null;if(U!==null)U.visible=$!==null;if(W!==null)W.visible=Y!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new J8;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var t5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},h8={h:0,s:0,l:0},g9={h:0,s:0,l:0};function bZ(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class i0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,I6.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,K=I6.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,I6.colorSpaceToWorking(this,K),this}setHSL(J,Q,Z,K=I6.workingColorSpace){if(J=EX(J,1),Q=q6(Q,0,1),Z=q6(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let $=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,Y=2*Z-$;this.r=bZ(Y,$,J+0.3333333333333333),this.g=bZ(Y,$,J),this.b=bZ(Y,$,J-0.3333333333333333)}return I6.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function Z($){if($===void 0)return;if(parseFloat($)<1)H6("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let $,Y=K[1],H=K[2];switch(Y){case"rgb":case"rgba":if($=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z($[4]),this.setRGB(Math.min(255,parseInt($[1],10))/255,Math.min(255,parseInt($[2],10))/255,Math.min(255,parseInt($[3],10))/255,Q);if($=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z($[4]),this.setRGB(Math.min(100,parseFloat($[1]))/100,Math.min(100,parseFloat($[2]))/100,Math.min(100,parseFloat($[3]))/100,Q);break;case"hsl":case"hsla":if($=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z($[4]),this.setHSL(parseFloat($[1])/360,parseFloat($[2])/100,parseFloat($[3])/100,Q);break;default:H6("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let $=K[1],Y=$.length;if(Y===3)return this.setRGB(parseInt($.charAt(0),16)/15,parseInt($.charAt(1),16)/15,parseInt($.charAt(2),16)/15,Q);else if(Y===6)return this.setHex(parseInt($,16),Q);else H6("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=t5[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else H6("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=N9(J.r),this.g=N9(J.g),this.b=N9(J.b),this}copyLinearToSRGB(J){return this.r=jJ(J.r),this.g=jJ(J.g),this.b=jJ(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return I6.workingToColorSpace(H8.copy(this),J),Math.round(q6(H8.r*255,0,255))*65536+Math.round(q6(H8.g*255,0,255))*256+Math.round(q6(H8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=I6.workingColorSpace){I6.workingToColorSpace(H8.copy(this),Q);let{r:Z,g:K,b:$}=H8,Y=Math.max(Z,K,$),H=Math.min(Z,K,$),U,W,X=(H+Y)/2;if(H===Y)U=0,W=0;else{let G=Y-H;switch(W=X<=0.5?G/(Y+H):G/(2-Y-H),Y){case Z:U=(K-$)/G+(K<$?6:0);break;case K:U=($-Z)/G+2;break;case $:U=(Z-K)/G+4;break}U/=6}return J.h=U,J.s=W,J.l=X,J}getRGB(J,Q=I6.workingColorSpace){return I6.workingToColorSpace(H8.copy(this),Q),J.r=H8.r,J.g=H8.g,J.b=H8.b,J}getStyle(J="srgb"){I6.workingToColorSpace(H8.copy(this),J);let{r:Q,g:Z,b:K}=H8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(K*255)})`}offsetHSL(J,Q,Z){return this.getHSL(h8),this.setHSL(h8.h+J,h8.s+Q,h8.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){if(this.getHSL(h8),J.getHSL(g9),h8.s===0)h8.h=g9.h;if(g9.s===0)g9.h=h8.h;let Z=wZ(h8.h,g9.h,Q),K=wZ(h8.s,g9.s,Q),$=wZ(h8.l,g9.l,Q);return this.setHSL(Z,K,$),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,K=this.b,$=J.elements;return this.r=$[0]*Q+$[3]*Z+$[6]*K,this.g=$[1]*Q+$[4]*Z+$[7]*K,this.b=$[2]*Q+$[5]*Z+$[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var H8=new i0;i0.NAMES=t5;class e9 extends f6{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new F9,this.environmentIntensity=1,this.environmentRotation=new F9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var b8=new s,U9=new s,xZ=new s,X9=new s,MJ=new s,_J=new s,kY=new s,gZ=new s,pZ=new s,mZ=new s,lZ=new k6,dZ=new k6,uZ=new k6;class E9{constructor(J=new s,Q=new s,Z=new s){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,K){K.subVectors(Z,Q),b8.subVectors(J,Q),K.cross(b8);let $=K.lengthSq();if($>0)return K.multiplyScalar(1/Math.sqrt($));return K.set(0,0,0)}static getBarycoord(J,Q,Z,K,$){b8.subVectors(K,Q),U9.subVectors(Z,Q),xZ.subVectors(J,Q);let Y=b8.dot(b8),H=b8.dot(U9),U=b8.dot(xZ),W=U9.dot(U9),X=U9.dot(xZ),G=Y*W-H*H;if(G===0)return $.set(0,0,0),null;let F=1/G,D=(W*U-H*X)*F,V=(Y*X-H*U)*F;return $.set(1-D-V,V,D)}static containsPoint(J,Q,Z,K){if(this.getBarycoord(J,Q,Z,K,X9)===null)return!1;return X9.x>=0&&X9.y>=0&&X9.x+X9.y<=1}static getInterpolation(J,Q,Z,K,$,Y,H,U){if(this.getBarycoord(J,Q,Z,K,X9)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector($,X9.x),U.addScaledVector(Y,X9.y),U.addScaledVector(H,X9.z),U}static getInterpolatedAttribute(J,Q,Z,K,$,Y){return lZ.setScalar(0),dZ.setScalar(0),uZ.setScalar(0),lZ.fromBufferAttribute(J,Q),dZ.fromBufferAttribute(J,Z),uZ.fromBufferAttribute(J,K),Y.setScalar(0),Y.addScaledVector(lZ,$.x),Y.addScaledVector(dZ,$.y),Y.addScaledVector(uZ,$.z),Y}static isFrontFacing(J,Q,Z,K){return b8.subVectors(Z,Q),U9.subVectors(J,Q),b8.cross(U9).dot(K)<0}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,K){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,Z,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return b8.subVectors(this.c,this.b),U9.subVectors(this.a,this.b),b8.cross(U9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return E9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return E9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,K,$){return E9.getInterpolation(J,this.a,this.b,this.c,Q,Z,K,$)}containsPoint(J){return E9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return E9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,K=this.b,$=this.c,Y,H;MJ.subVectors(K,Z),_J.subVectors($,Z),gZ.subVectors(J,Z);let U=MJ.dot(gZ),W=_J.dot(gZ);if(U<=0&&W<=0)return Q.copy(Z);pZ.subVectors(J,K);let X=MJ.dot(pZ),G=_J.dot(pZ);if(X>=0&&G<=X)return Q.copy(K);let F=U*G-X*W;if(F<=0&&U>=0&&X<=0&&U-X>0)return Y=U/(U-X),Q.copy(Z).addScaledVector(MJ,Y);mZ.subVectors(J,$);let D=MJ.dot(mZ),V=_J.dot(mZ);if(V>=0&&D<=V)return Q.copy($);let R=D*W-U*V;if(R<=0&&W>=0&&V<=0)return H=W/(W-V),Q.copy(Z).addScaledVector(_J,H);let L=X*V-D*G;if(L<=0&&G-X>=0&&D-V>=0)return kY.subVectors($,K),H=(G-X)/(G-X+(D-V)),Q.copy(K).addScaledVector(kY,H);let E=1/(L+R+F);return Y=R*E,H=F*E,Q.copy(Z).addScaledVector(MJ,Y).addScaledVector(_J,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class V9{constructor(J=new s(1/0,1/0,1/0),Q=new s(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(x8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(x8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=x8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let $=Z.getAttribute("position");if(Q===!0&&$!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let Y=0,H=$.count;Y<H;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,x8);else x8.fromBufferAttribute($,Y);x8.applyMatrix4(J.matrixWorld),this.expandByPoint(x8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();$Q.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();$Q.copy(Z.boundingBox)}$Q.applyMatrix4(J.matrixWorld),this.union($Q)}}let K=J.children;for(let $=0,Y=K.length;$<Y;$++)this.expandByObject(K[$],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,x8),x8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(W7),YQ.subVectors(this.max,W7),AJ.subVectors(J.a,W7),CJ.subVectors(J.b,W7),kJ.subVectors(J.c,W7),!cZ(AX,AJ,CJ,kJ,YQ))return!1;P9.subVectors(CJ,AJ),T9.subVectors(kJ,CJ),p9.subVectors(AJ,kJ);let Q=[0,-P9.z,P9.y,0,-T9.z,T9.y,0,-p9.z,p9.y,P9.z,0,-P9.x,T9.z,0,-T9.x,p9.z,0,-p9.x,-P9.y,P9.x,0,-T9.y,T9.x,0,-p9.y,p9.x,0];if(!cZ(Q,AJ,CJ,kJ,YQ))return!1;return HQ.crossVectors(P9,T9),Q=[HQ.x,HQ.y,HQ.z],cZ(Q,AJ,CJ,kJ,YQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,x8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(x8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return W9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),W9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),W9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),W9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),W9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),W9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),W9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),W9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(W9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var W9=[new s,new s,new s,new s,new s,new s,new s,new s],x8=new s,$Q=new V9,AJ=new s,CJ=new s,kJ=new s,P9=new s,T9=new s,p9=new s,W7=new s,YQ=new s,HQ=new s,m9=new s,AX=[1,0,0,0,1,0,0,0,1];function cZ(J,Q,Z,K,$){for(let Y=0,H=J.length-3;Y<=H;Y+=3){m9.fromArray(J,Y);let U=$.x*Math.abs(m9.x)+$.y*Math.abs(m9.y)+$.z*Math.abs(m9.z),W=Q.dot(m9),X=Z.dot(m9),G=K.dot(m9);if(Math.max(-Math.max(W,X,G),Math.min(W,X,G))>U)return!1}return!0}var d6=new s,UQ=new r0,CX=0;class r8 extends D9{constructor(J,Q,Z=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:CX++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?Y$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let K=0,$=this.itemSize;K<$;K++)this.array[J+K]=Q.array[Z+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)UQ.fromBufferAttribute(this,Q),UQ.applyMatrix3(J),this.setXY(Q,UQ.x,UQ.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)d6.fromBufferAttribute(this,Q),d6.applyMatrix3(J),this.setXYZ(Q,d6.x,d6.y,d6.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)d6.fromBufferAttribute(this,Q),d6.applyMatrix4(J),this.setXYZ(Q,d6.x,d6.y,d6.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)d6.fromBufferAttribute(this,Q),d6.applyNormalMatrix(J),this.setXYZ(Q,d6.x,d6.y,d6.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)d6.fromBufferAttribute(this,Q),d6.transformDirection(J),this.setXYZ(Q,d6.x,d6.y,d6.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=K,this}setXYZW(J,Q,Z,K,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=K,this.array[J+3]=$,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):NX(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):FX(J,this.array)}}class mJ extends r8{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class lJ extends r8{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class U6 extends r8{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var kX=new V9,G7=new s,nZ=new s;class q9{constructor(J=new s,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else kX.setFromPoints(J).getCenter(Z);let K=0;for(let $=0,Y=J.length;$<Y;$++)K=Math.max(K,Z.distanceToSquared(J[$]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;G7.subVectors(J,this.center);let Q=G7.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),K=(Z-this.radius)*0.5;this.center.addScaledVector(G7,K/Z),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else nZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(G7.copy(J.center).add(nZ)),this.expandByPoint(G7.copy(J.center).sub(nZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var PX=0,A8=new C6,sZ=new f6,PJ=new s,q8=new V9,E7=new V9,i8=new s,XQ=new s,WQ=new s;class z6 extends D9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PX++}),this.uuid=k7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((XX(J))?lJ:mJ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let $=new N6().getNormalMatrix(J);Z.applyNormalMatrix($),Z.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return A8.makeRotationFromQuaternion(J),this.applyMatrix4(A8),this}rotateX(J){return A8.makeRotationX(J),this.applyMatrix4(A8),this}rotateY(J){return A8.makeRotationY(J),this.applyMatrix4(A8),this}rotateZ(J){return A8.makeRotationZ(J),this.applyMatrix4(A8),this}translate(J,Q,Z){return A8.makeTranslation(J,Q,Z),this.applyMatrix4(A8),this}scale(J,Q,Z){return A8.makeScale(J,Q,Z),this.applyMatrix4(A8),this}lookAt(J){return sZ.lookAt(J),sZ.updateMatrix(),this.applyMatrix4(sZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(PJ).negate(),this.translate(PJ.x,PJ.y,PJ.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let K=0,$=J.length;K<$;K++){let Y=J[K];Z.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new U6(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let K=0;K<Z;K++){let $=J[K];Q.setXYZ(K,$.x,$.y,$.z||0)}if(J.length>Q.count)H6("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new V9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){Y6("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new s(-1/0,-1/0,-1/0),new s(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let $=Q[Z];if(q8.setFromBufferAttribute($),this.morphTargetsRelative)XQ.addVectors(this.boundingBox.min,q8.min),WQ.addVectors(this.boundingBox.max,q8.max),this.boundingBox.expandByPoint(XQ),this.boundingBox.expandByPoint(WQ);else this.boundingBox.expandByPoint(q8.min),this.boundingBox.expandByPoint(q8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Y6('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new q9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){Y6("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new s,1/0);return}if(J){let Z=this.boundingSphere.center;if(q8.setFromBufferAttribute(J),Q)for(let $=0,Y=Q.length;$<Y;$++){let H=Q[$];if(E7.setFromBufferAttribute(H),this.morphTargetsRelative)XQ.addVectors(q8.min,E7.min),WQ.addVectors(q8.max,E7.max),q8.expandByPoint(XQ),q8.expandByPoint(WQ);else q8.expandByPoint(E7.min),q8.expandByPoint(E7.max)}q8.getCenter(Z);let K=0;for(let $=0,Y=J.count;$<Y;$++)i8.fromBufferAttribute(J,$),K=Math.max(K,Z.distanceToSquared(i8));if(Q)for(let $=0,Y=Q.length;$<Y;$++){let H=Q[$],U=this.morphTargetsRelative;for(let W=0,X=H.count;W<X;W++){if(i8.fromBufferAttribute(H,W),U)PJ.fromBufferAttribute(J,W),i8.add(PJ);K=Math.max(K,Z.distanceToSquared(i8))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))Y6('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){Y6("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:K,uv:$}=Q,Y=this.getAttribute("tangent");if(Y===void 0||Y.count!==Z.count)Y=new r8(new Float32Array(4*Z.count),4),this.setAttribute("tangent",Y);let H=[],U=[],W=new Uint8Array(Z.count);for(let B=0;B<Z.count;B++)H[B]=new s,U[B]=new s;let X=new s,G=new s,F=new s,D=new r0,V=new r0,R=new r0,L=new s,E=new s;function N(B,_,j){W[B]=W[_]=W[j]=1,X.fromBufferAttribute(Z,B),G.fromBufferAttribute(Z,_),F.fromBufferAttribute(Z,j),D.fromBufferAttribute($,B),V.fromBufferAttribute($,_),R.fromBufferAttribute($,j),G.sub(X),F.sub(X),V.sub(D),R.sub(D);let z=1/(V.x*R.y-R.x*V.y);if(!isFinite(z))return;L.copy(G).multiplyScalar(R.y).addScaledVector(F,-V.y).multiplyScalar(z),E.copy(F).multiplyScalar(V.x).addScaledVector(G,-R.x).multiplyScalar(z),H[B].add(L),H[_].add(L),H[j].add(L),U[B].add(E),U[_].add(E),U[j].add(E)}let q=this.groups;if(q.length===0)q=[{start:0,count:J.count}];for(let B=0,_=q.length;B<_;++B){let j=q[B],z=j.start,f=j.count;for(let T=z,S=Math.min(J.count,z+f);T<S;T+=3)N(J.getX(T+0),J.getX(T+1),J.getX(T+2))}let I=new s,M=new s,k=new s,C=new s;function O(B){k.fromBufferAttribute(K,B),C.copy(k);let _=H[B];if(I.copy(_),I.sub(k.multiplyScalar(k.dot(_))).normalize(),I.lengthSq()===0){if(Math.abs(C.x)<0.9)I.set(1,0,0);else I.set(0,1,0);I.crossVectors(C,I).normalize()}M.crossVectors(C,_);let z=M.dot(U[B])<0?-1:1;Y.setXYZW(B,I.x,I.y,I.z,z)}for(let B=0,_=Z.count;B<_;++B)if(W[B])O(B);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0||Z.count!==Q.count)Z=new r8(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let F=0,D=Z.count;F<D;F++)Z.setXYZ(F,0,0,0);let K=new s,$=new s,Y=new s,H=new s,U=new s,W=new s,X=new s,G=new s;if(J)for(let F=0,D=J.count;F<D;F+=3){let V=J.getX(F+0),R=J.getX(F+1),L=J.getX(F+2);K.fromBufferAttribute(Q,V),$.fromBufferAttribute(Q,R),Y.fromBufferAttribute(Q,L),X.subVectors(Y,$),G.subVectors(K,$),X.cross(G),H.fromBufferAttribute(Z,V),U.fromBufferAttribute(Z,R),W.fromBufferAttribute(Z,L),H.add(X),U.add(X),W.add(X),Z.setXYZ(V,H.x,H.y,H.z),Z.setXYZ(R,U.x,U.y,U.z),Z.setXYZ(L,W.x,W.y,W.z)}else for(let F=0,D=Q.count;F<D;F+=3)K.fromBufferAttribute(Q,F+0),$.fromBufferAttribute(Q,F+1),Y.fromBufferAttribute(Q,F+2),X.subVectors(Y,$),G.subVectors(K,$),X.cross(G),Z.setXYZ(F+0,X.x,X.y,X.z),Z.setXYZ(F+1,X.x,X.y,X.z),Z.setXYZ(F+2,X.x,X.y,X.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)i8.fromBufferAttribute(J,Q),i8.normalize(),J.setXYZ(Q,i8.x,i8.y,i8.z)}toNonIndexed(){function J(H,U){let{array:W,itemSize:X,normalized:G}=H,F=new W.constructor(U.length*X),D=0,V=0;for(let R=0,L=U.length;R<L;R++){if(H.isInterleavedBufferAttribute)D=U[R]*H.data.stride+H.offset;else D=U[R]*X;for(let E=0;E<X;E++)F[V++]=W[D++]}return new r8(F,X,G)}if(this.index===null)return H6("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new z6,Z=this.index.array,K=this.attributes;for(let H in K){let U=K[H],W=J(U,Z);Q.setAttribute(H,W)}let $=this.morphAttributes;for(let H in $){let U=[],W=$[H];for(let X=0,G=W.length;X<G;X++){let F=W[X],D=J(F,Z);U.push(D)}Q.morphAttributes[H]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let H=0,U=Y.length;H<U;H++){let W=Y[H];Q.addGroup(W.start,W.count,W.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let W in U)if(U[W]!==void 0)J[W]=U[W];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let U in Z){let W=Z[U];J.data.attributes[U]=W.toJSON(J.data)}let K={},$=!1;for(let U in this.morphAttributes){let W=this.morphAttributes[U],X=[];for(let G=0,F=W.length;G<F;G++){let D=W[G];X.push(D.toJSON(J.data))}if(X.length>0)K[U]=X,$=!0}if($)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let K=J.attributes;for(let W in K){let X=K[W];this.setAttribute(W,X.clone(Q))}let $=J.morphAttributes;for(let W in $){let X=[],G=$[W];for(let F=0,D=G.length;F<D;F++)X.push(G[F].clone(Q));this.morphAttributes[W]=X}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let W=0,X=Y.length;W<X;W++){let G=Y[W];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var iZ=new s,TX=new s,wX=new N6;class a8{constructor(J=new s(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,K){return this.normal.set(J,Q,Z),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let K=iZ.subVectors(Z,Q).cross(TX.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,Z=!0){let K=J.delta(iZ),$=this.normal.dot(K);if($===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let Y=-(J.start.dot(this.normal)+this.constant)/$;if(Z===!0&&(Y<0||Y>1))return null;return Q.copy(J.start).addScaledVector(K,Y)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||wX.getNormalMatrix(J),K=this.coplanarPoint(iZ).applyMatrix4(J),$=this.normal.applyMatrix3(Z).normalize();return this.constant=-K.dot($),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var zX=0;class B9 extends D9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:zX++}),this.uuid=k7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){H6(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){H6(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set(Z);else if(K&&K.isVector2&&(Z&&Z.isVector2)||K&&K.isEuler&&(Z&&Z.isEuler)||K&&K.isVector3&&(Z&&Z.isVector3))K.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,Z.blending=this.blending,Z.side=this.side,Z.shadowSide=this.shadowSide,Z.vertexColors=this.vertexColors,Z.opacity=this.opacity,Z.transparent=this.transparent,Z.blendSrc=this.blendSrc,Z.blendDst=this.blendDst,Z.blendEquation=this.blendEquation,Z.blendSrcAlpha=this.blendSrcAlpha,Z.blendDstAlpha=this.blendDstAlpha,Z.blendEquationAlpha=this.blendEquationAlpha,Z.blendColor=this.blendColor.getHex(),Z.blendAlpha=this.blendAlpha,Z.depthFunc=this.depthFunc,Z.depthTest=this.depthTest,Z.depthWrite=this.depthWrite,Z.colorWrite=this.colorWrite,Z.clipIntersection=this.clipIntersection,Z.clipShadows=this.clipShadows,Z.stencilWriteMask=this.stencilWriteMask,Z.stencilFunc=this.stencilFunc,Z.stencilRef=this.stencilRef,Z.stencilFuncMask=this.stencilFuncMask,Z.stencilFail=this.stencilFail,Z.stencilZFail=this.stencilZFail,Z.stencilZPass=this.stencilZPass,Z.stencilWrite=this.stencilWrite,Z.polygonOffset=this.polygonOffset,Z.polygonOffsetFactor=this.polygonOffsetFactor,Z.polygonOffsetUnits=this.polygonOffsetUnits,Z.dithering=this.dithering,Z.alphaTest=this.alphaTest,Z.alphaHash=this.alphaHash,Z.alphaToCoverage=this.alphaToCoverage,Z.premultipliedAlpha=this.premultipliedAlpha,Z.forceSinglePass=this.forceSinglePass,Z.allowOverride=this.allowOverride,Z.visible=this.visible,Z.toneMapped=this.toneMapped,Z.name=this.name,this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Z.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Z.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Z.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Z.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Z.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Z.clippingPlanes=this.clippingPlanes.map(($)=>$.toJSON());if(this.rotation!==void 0)Z.rotation=this.rotation;if(this.depthPacking!==void 0)Z.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Z.linewidth=this.linewidth;if(this.linecap!==void 0)Z.linecap=this.linecap;if(this.linejoin!==void 0)Z.linejoin=this.linejoin;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.wireframe!==void 0)Z.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Z.flatShading=this.flatShading;if(this.fog!==void 0)Z.fog=this.fog;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function K($){let Y=[];for(let H in $){let U=$[H];delete U.metadata,Y.push(U)}return Y}if(Q){let $=K(J.textures),Y=K(J.images);if($.length>0)Z.textures=$;if(Y.length>0)Z.images=Y}return Z}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new i0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((Z)=>new a8().fromJSON(Z));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let Z=J.normalScale;if(Array.isArray(Z)===!1)Z=[Z,Z];this.normalScale=new r0().fromArray(Z)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new r0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let K=Q.length;Z=Array(K);for(let $=0;$!==K;++$)Z[$]=Q[$].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var G9=new s,oZ=new s,GQ=new s,EQ=new s;class dJ{constructor(J=new s,Q=new s(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,G9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=G9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return G9.copy(this.origin).addScaledVector(this.direction,Q),G9.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,K){oZ.copy(J).add(Q).multiplyScalar(0.5),GQ.copy(Q).sub(J).normalize(),EQ.copy(this.origin).sub(oZ);let $=J.distanceTo(Q)*0.5,Y=-this.direction.dot(GQ),H=EQ.dot(this.direction),U=-EQ.dot(GQ),W=EQ.lengthSq(),X=Math.abs(1-Y*Y),G,F,D,V;if(X>0)if(G=Y*U-H,F=Y*H-U,V=$*X,G>=0)if(F>=-V)if(F<=V){let R=1/X;G*=R,F*=R,D=G*(G+Y*F+2*H)+F*(Y*G+F+2*U)+W}else F=$,G=Math.max(0,-(Y*F+H)),D=-G*G+F*(F+2*U)+W;else F=-$,G=Math.max(0,-(Y*F+H)),D=-G*G+F*(F+2*U)+W;else if(F<=-V)G=Math.max(0,-(-Y*$+H)),F=G>0?-$:Math.min(Math.max(-$,-U),$),D=-G*G+F*(F+2*U)+W;else if(F<=V)G=0,F=Math.min(Math.max(-$,-U),$),D=F*(F+2*U)+W;else G=Math.max(0,-(Y*$+H)),F=G>0?$:Math.min(Math.max(-$,-U),$),D=-G*G+F*(F+2*U)+W;else F=Y>0?-$:$,G=Math.max(0,-(Y*F+H)),D=-G*G+F*(F+2*U)+W;if(Z)Z.copy(this.origin).addScaledVector(this.direction,G);if(K)K.copy(oZ).addScaledVector(GQ,F);return D}intersectSphere(J,Q){if(J.radius<0)return null;G9.subVectors(J.center,this.origin);let Z=G9.dot(this.direction),K=G9.dot(G9)-Z*Z,$=J.radius*J.radius;if(K>$)return null;let Y=Math.sqrt($-K),H=Z-Y,U=Z+Y;if(U<0)return null;if(H<0)return this.at(U,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,K,$,Y,H,U,W=1/this.direction.x,X=1/this.direction.y,G=1/this.direction.z,F=this.origin;if(W>=0)Z=(J.min.x-F.x)*W,K=(J.max.x-F.x)*W;else Z=(J.max.x-F.x)*W,K=(J.min.x-F.x)*W;if(X>=0)$=(J.min.y-F.y)*X,Y=(J.max.y-F.y)*X;else $=(J.max.y-F.y)*X,Y=(J.min.y-F.y)*X;if(Z>Y||$>K)return null;if($>Z||isNaN(Z))Z=$;if(Y<K||isNaN(K))K=Y;if(G>=0)H=(J.min.z-F.z)*G,U=(J.max.z-F.z)*G;else H=(J.max.z-F.z)*G,U=(J.min.z-F.z)*G;if(Z>U||H>K)return null;if(H>Z||Z!==Z)Z=H;if(U<K||K!==K)K=U;if(K<0)return null;return this.at(Z>=0?Z:K,Q)}intersectsBox(J){return this.intersectBox(J,G9)!==null}intersectTriangle(J,Q,Z,K,$){let Y=this.origin,H=this.direction,U=H.x,W=H.y,X=H.z,G=J.x-Y.x,F=J.y-Y.y,D=J.z-Y.z,V=Q.x-Y.x,R=Q.y-Y.y,L=Q.z-Y.z,E=Z.x-Y.x,N=Z.y-Y.y,q=Z.z-Y.z,I=Math.abs(U),M=Math.abs(W),k=Math.abs(X),C,O,B,_,j,z,f,T,S,g,y,A;if(I>=M&&I>=k)if(B=U,z=G,S=V,A=E,U>=0)C=W,O=X,_=F,j=D,f=R,T=L,g=N,y=q;else C=X,O=W,_=D,j=F,f=L,T=R,g=q,y=N;else if(M>=k)if(B=W,z=F,S=R,A=N,W>=0)C=X,O=U,_=D,j=G,f=L,T=V,g=q,y=E;else C=U,O=X,_=G,j=D,f=V,T=L,g=E,y=q;else if(B=X,z=D,S=L,A=q,X>=0)C=U,O=W,_=G,j=F,f=V,T=R,g=E,y=N;else C=W,O=U,_=F,j=G,f=R,T=V,g=N,y=E;if(B===0)return null;let h=C/B,v=O/B,x=1/B,d=_-h*z,c=j-v*z,p=f-h*S,Q0=T-v*S,r=g-h*A,o=y-v*A,Z0=r*Q0-o*p,X0=d*o-c*r,b0=p*c-Q0*d;if(K){if(Z0<0||X0<0||b0<0)return null}else if((Z0<0||X0<0||b0<0)&&(Z0>0||X0>0||b0>0))return null;let N0=Z0+X0+b0;if(N0===0)return null;let L0=x*(Z0*z+X0*S+b0*A);if(N0>0?L0<0:L0>0)return null;return this.at(L0/N0,$)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class I9 extends B9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new F9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var PY=new C6,l9=new dJ,NQ=new q9,TY=new s,FQ=new s,OQ=new s,DQ=new s,wY=new s,zY=new s,SY=new s,RQ=new r0,VQ=new r0,qQ=new r0,aZ=new k6,BQ=new k6,jY=new s,IQ=new s;class G6 extends f6{constructor(J=new z6,Q=new I9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,Y=K.length;$<Y;$++){let H=K[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=$}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,Z){let K=this.geometry,$=K.attributes[J],Y=K.morphAttributes[J],H=K.morphTargetsRelative;Z.fromBufferAttribute($,Q);let U=this.morphTargetInfluences;if(Y&&U){BQ.setScalar(0);for(let W=0,X=Y.length;W<X;W++){let G=U[W];if(G===0)continue;if(aZ.fromBufferAttribute(Y[W],Q),H)BQ.addScaledVector(aZ,G);else BQ.addScaledVector(aZ.sub(Z),G)}Z.add(BQ)}return Z}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.material,$=this.matrixWorld;if(K===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(NQ.copy(Z.boundingSphere),NQ.applyMatrix4($),l9.copy(J.ray).recast(J.near),NQ.containsPoint(l9.origin)===!1){if(l9.intersectSphere(NQ,TY)===null)return;if(l9.origin.distanceToSquared(TY)>(J.far-J.near)**2)return}if(PY.copy($).invert(),l9.copy(J.ray).applyMatrix4(PY),Z.boundingBox!==null){if(l9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,l9)}_computeIntersections(J,Q,Z){let K,$=this.geometry,Y=this.material,H=$.index,U=$.attributes.position,W=$.attributes.uv,X=$.attributes.uv1,G=$.attributes.normal,F=$.groups,D=$.drawRange;if(H!==null)if(Array.isArray(Y))for(let V=0,R=F.length;V<R;V++){let L=F[V],E=Y[L.materialIndex],N=Math.max(L.start,D.start),q=Math.min(H.count,Math.min(L.start+L.count,D.start+D.count));for(let I=N,M=q;I<M;I+=3){let k=H.getX(I),C=H.getX(I+1),O=H.getX(I+2);if(K=LQ(this,E,J,Z,W,X,G,k,C,O),K)K.faceIndex=Math.floor(I/3),K.face.materialIndex=L.materialIndex,Q.push(K)}}else{let V=Math.max(0,D.start),R=Math.min(H.count,D.start+D.count);for(let L=V,E=R;L<E;L+=3){let N=H.getX(L),q=H.getX(L+1),I=H.getX(L+2);if(K=LQ(this,Y,J,Z,W,X,G,N,q,I),K)K.faceIndex=Math.floor(L/3),Q.push(K)}}else if(U!==void 0)if(Array.isArray(Y))for(let V=0,R=F.length;V<R;V++){let L=F[V],E=Y[L.materialIndex],N=Math.max(L.start,D.start),q=Math.min(U.count,Math.min(L.start+L.count,D.start+D.count));for(let I=N,M=q;I<M;I+=3){let k=I,C=I+1,O=I+2;if(K=LQ(this,E,J,Z,W,X,G,k,C,O),K)K.faceIndex=Math.floor(I/3),K.face.materialIndex=L.materialIndex,Q.push(K)}}else{let V=Math.max(0,D.start),R=Math.min(U.count,D.start+D.count);for(let L=V,E=R;L<E;L+=3){let N=L,q=L+1,I=L+2;if(K=LQ(this,Y,J,Z,W,X,G,N,q,I),K)K.faceIndex=Math.floor(L/3),Q.push(K)}}}}function SX(J,Q,Z,K,$,Y,H,U){let W;if(Q.side===1)W=K.intersectTriangle(H,Y,$,!0,U);else W=K.intersectTriangle($,Y,H,Q.side===0,U);if(W===null)return null;IQ.copy(U),IQ.applyMatrix4(J.matrixWorld);let X=Z.ray.origin.distanceTo(IQ);if(X<Z.near||X>Z.far)return null;return{distance:X,point:IQ.clone(),object:J}}function LQ(J,Q,Z,K,$,Y,H,U,W,X){J.getVertexAttribute("position",U,FQ),J.getVertexAttribute("position",W,OQ),J.getVertexAttribute("position",X,DQ);let G=SX(J,Q,Z,K,FQ,OQ,DQ,jY);if(G){let F=new s;if(E9.getBarycoord(jY,FQ,OQ,DQ,F),$)J.getVertexAttribute("uv",U,RQ),J.getVertexAttribute("uv",W,VQ),J.getVertexAttribute("uv",X,qQ),G.uv=new r0().addScaledVector(RQ,F.x).addScaledVector(VQ,F.y).addScaledVector(qQ,F.z);if(Y)J.getVertexAttribute("uv1",U,RQ),J.getVertexAttribute("uv1",W,VQ),J.getVertexAttribute("uv1",X,qQ),G.uv1=new r0().addScaledVector(RQ,F.x).addScaledVector(VQ,F.y).addScaledVector(qQ,F.z);if(H){if(J.getVertexAttribute("normal",U,wY),J.getVertexAttribute("normal",W,zY),J.getVertexAttribute("normal",X,SY),G.normal=new s().addScaledVector(wY,F.x).addScaledVector(zY,F.y).addScaledVector(SY,F.z),G.normal.dot(K.direction)>0)G.normal.multiplyScalar(-1)}let D={a:U,b:W,c:X,normal:new s,materialIndex:0};E9.getNormal(FQ,OQ,DQ,D.normal),G.face=D,G.barycoord=F}return G}class e8 extends s6{constructor(J=null,Q=1,Z=1,K,$,Y,H,U,W=1003,X=1003,G,F){super(null,Y,H,U,W,X,K,$,G,F);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class z9 extends r8{constructor(J,Q,Z,K=1){super(J,Q,Z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var TJ=new C6,vY=new C6,MQ=[],fY=new V9,jX=new C6,N7=new G6,F7=new q9;class X8 extends G6{constructor(J,Q,Z){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new z9(new Float32Array(Z*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=Z,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<Z;K++)this.setMatrixAt(K,jX)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new V9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,TJ),fY.copy(J.boundingBox).applyMatrix4(TJ),this.boundingBox.union(fY)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new q9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Z=0;Z<Q;Z++)this.getMatrixAt(Z,TJ),F7.copy(J.boundingSphere).applyMatrix4(TJ),this.boundingSphere.union(F7)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let Z=Q.morphTargetInfluences,K=this.morphTexture.source.data.data,$=Z.length+1,Y=J*$+1;for(let H=0;H<Z.length;H++)Z[H]=K[Y+H]}raycast(J,Q){let Z=this.matrixWorld,K=this.count;if(N7.geometry=this.geometry,N7.material=this.material,N7.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(F7.copy(this.boundingSphere),F7.applyMatrix4(Z),J.ray.intersectsSphere(F7)===!1)return;for(let $=0;$<K;$++){this.getMatrixAt($,TJ),vY.multiplyMatrices(Z,TJ),N7.matrixWorld=vY,N7.raycast(J,MQ);for(let Y=0,H=MQ.length;Y<H;Y++){let U=MQ[Y];U.instanceId=$,U.object=this,Q.push(U)}MQ.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new z9(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let Z=Q.morphTargetInfluences,K=Z.length+1;if(this.morphTexture===null)this.morphTexture=new e8(new Float32Array(K*this.count),K,this.count,1028,1015);let $=this.morphTexture.source.data.data,Y=0;for(let W=0;W<Z.length;W++)Y+=Z[W];let H=this.geometry.morphTargetsRelative?1:1-Y,U=K*J;return $[U]=H,$.set(Z,U+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var d9=new q9,vX=new r0(0.5,0.5),_Q=new s;class u9{constructor(J=new a8,Q=new a8,Z=new a8,K=new a8,$=new a8,Y=new a8){this.planes=[J,Q,Z,K,$,Y]}set(J,Q,Z,K,$,Y){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy(Z),H[3].copy(K),H[4].copy($),H[5].copy(Y),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let K=this.planes,$=J.elements,Y=$[0],H=$[1],U=$[2],W=$[3],X=$[4],G=$[5],F=$[6],D=$[7],V=$[8],R=$[9],L=$[10],E=$[11],N=$[12],q=$[13],I=$[14],M=$[15];if(K[0].setComponents(W-Y,D-X,E-V,M-N).normalize(),K[1].setComponents(W+Y,D+X,E+V,M+N).normalize(),K[2].setComponents(W+H,D+G,E+R,M+q).normalize(),K[3].setComponents(W-H,D-G,E-R,M-q).normalize(),Z)K[4].setComponents(U,F,L,I).normalize(),K[5].setComponents(W-U,D-F,E-L,M-I).normalize();else if(K[4].setComponents(W-U,D-F,E-L,M-I).normalize(),Q===2000)K[5].setComponents(W+U,D+F,E+L,M+I).normalize();else if(Q===2001)K[5].setComponents(U,F,L,I).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();d9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();d9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(d9)}intersectsSprite(J){d9.center.set(0,0,0);let Q=vX.distanceTo(J.center);return d9.radius=0.7071067811865476+Q,d9.applyMatrix4(J.matrixWorld),this.intersectsSphere(d9)}intersectsSphere(J){let Q=this.planes,Z=J.center,K=-J.radius;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(Z)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let K=Q[Z];if(_Q.x=K.normal.x>0?J.max.x:J.min.x,_Q.y=K.normal.y>0?J.max.y:J.min.y,_Q.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(_Q)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var yY=new C6;class nQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,Z=this._frustums;for(let K=0;K<Q.length;K++){let $=Q[K];if(yY.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Z[K]===void 0)Z[K]=new u9;Z[K].setFromProjectionMatrix(yY,$.coordinateSystem,$.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,Z=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new u9;Q[K].copy(Z[K])}return this._count=J._count,this}clone(){return new nQ().copy(this)}}class JJ extends B9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new i0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var yQ=new s,hQ=new s,hY=new C6,O7=new dJ,AQ=new q9,rZ=new s,bY=new s;class W$ extends f6{constructor(J=new z6,Q=new JJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[0];for(let K=1,$=Q.count;K<$;K++)yQ.fromBufferAttribute(Q,K-1),hQ.fromBufferAttribute(Q,K),Z[K]=Z[K-1],Z[K]+=yQ.distanceTo(hQ);J.setAttribute("lineDistance",new U6(Z,1))}else H6("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.matrixWorld,$=J.params.Line.threshold,Y=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(AQ.copy(Z.boundingSphere),AQ.applyMatrix4(K),AQ.radius+=$,J.ray.intersectsSphere(AQ)===!1)return;hY.copy(K).invert(),O7.copy(J.ray).applyMatrix4(hY);let H=$/K.getMaxScaleOnAxis(),U=H*H,W=this.isLineSegments?2:1,X=Z.index,F=Z.attributes.position;if(X!==null){let D=Math.max(0,Y.start),V=Math.min(X.count,Y.start+Y.count);for(let R=D,L=V-1;R<L;R+=W){let E=X.getX(R),N=X.getX(R+1),q=CQ(this,J,O7,U,E,N,R);if(q)Q.push(q)}if(this.isLineLoop){let R=X.getX(V-1),L=X.getX(D),E=CQ(this,J,O7,U,R,L,V-1);if(E)Q.push(E)}}else{let D=Math.max(0,Y.start),V=Math.min(F.count,Y.start+Y.count);for(let R=D,L=V-1;R<L;R+=W){let E=CQ(this,J,O7,U,R,R+1,R);if(E)Q.push(E)}if(this.isLineLoop){let R=CQ(this,J,O7,U,V-1,D,V-1);if(R)Q.push(R)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,Y=K.length;$<Y;$++){let H=K[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=$}}}}}function CQ(J,Q,Z,K,$,Y,H){let U=J.geometry.attributes.position;if(yQ.fromBufferAttribute(U,$),hQ.fromBufferAttribute(U,Y),Z.distanceSqToSegment(yQ,hQ,rZ,bY)>K)return;rZ.applyMatrix4(J.matrixWorld);let X=Q.ray.origin.distanceTo(rZ);if(X<Q.near||X>Q.far)return;return{distance:X,point:bY.clone().applyMatrix4(J.matrixWorld),index:H,face:null,faceIndex:null,barycoord:null,object:J}}var xY=new s,gY=new s;class QJ extends W${constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[];for(let K=0,$=Q.count;K<$;K+=2)xY.fromBufferAttribute(Q,K),gY.fromBufferAttribute(Q,K+1),Z[K]=K===0?0:Z[K-1],Z[K+1]=Z[K]+xY.distanceTo(gY);J.setAttribute("lineDistance",new U6(Z,1))}else H6("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class z7 extends B9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new i0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var pY=new C6,eZ=new dJ,kQ=new q9,PQ=new s;class sQ extends f6{constructor(J=new z6,Q=new z7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.matrixWorld,$=J.params.Points.threshold,Y=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(kQ.copy(Z.boundingSphere),kQ.applyMatrix4(K),kQ.radius+=$,J.ray.intersectsSphere(kQ)===!1)return;pY.copy(K).invert(),eZ.copy(J.ray).applyMatrix4(pY);let H=$/K.getMaxScaleOnAxis(),U=H*H,W=Z.index,G=Z.attributes.position;if(W!==null){let F=Math.max(0,Y.start),D=Math.min(W.count,Y.start+Y.count);for(let V=F,R=D;V<R;V++){let L=W.getX(V);PQ.fromBufferAttribute(G,L),mY(PQ,L,U,K,J,Q,this)}}else{let F=Math.max(0,Y.start),D=Math.min(G.count,Y.start+Y.count);for(let V=F,R=D;V<R;V++)PQ.fromBufferAttribute(G,V),mY(PQ,V,U,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let $=0,Y=K.length;$<Y;$++){let H=K[$].name||String($);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=$}}}}}function mY(J,Q,Z,K,$,Y,H){let U=eZ.distanceSqToPoint(J);if(U<Z){let W=new s;eZ.closestPointToPoint(J,W),W.applyMatrix4(K);let X=$.ray.origin.distanceTo(W);if(X<$.near||X>$.far)return;Y.push({distance:X,distanceToRay:Math.sqrt(U),point:W,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class iQ extends s6{constructor(J=[],Q=301,Z,K,$,Y,H,U,W,X){super(J,Q,Z,K,$,Y,H,U,W,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class uJ extends s6{constructor(J,Q,Z,K,$,Y,H,U,W){super(J,Q,Z,K,$,Y,H,U,W);this.isCanvasTexture=!0,this.needsUpdate=!0}}class J9 extends s6{constructor(J,Q,Z=1014,K,$,Y,H=1003,U=1003,W,X=1026,G=1){if(X!==1026&&X!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let F={width:J,height:Q,depth:G};super(F,K,$,Y,H,U,X,Z,W);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new P7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class oQ extends J9{constructor(J,Q=1014,Z=301,K,$,Y=1003,H=1003,U,W=1026){let X={width:J,height:J,depth:1},G=[X,X,X,X,X,X];super(J,J,Q,Z,K,$,Y,H,U,W);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class aQ extends s6{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class Q9 extends z6{constructor(J=1,Q=1,Z=1,K=1,$=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:K,heightSegments:$,depthSegments:Y};let H=this;K=Math.floor(K),$=Math.floor($),Y=Math.floor(Y);let U=[],W=[],X=[],G=[],F=0,D=0;V("z","y","x",-1,-1,Z,Q,J,Y,$,0),V("z","y","x",1,-1,Z,Q,-J,Y,$,1),V("x","z","y",1,1,J,Z,Q,K,Y,2),V("x","z","y",1,-1,J,Z,-Q,K,Y,3),V("x","y","z",1,-1,J,Q,Z,K,$,4),V("x","y","z",-1,-1,J,Q,-Z,K,$,5),this.setIndex(U),this.setAttribute("position",new U6(W,3)),this.setAttribute("normal",new U6(X,3)),this.setAttribute("uv",new U6(G,2));function V(R,L,E,N,q,I,M,k,C,O,B){let _=I/C,j=M/O,z=I/2,f=M/2,T=k/2,S=C+1,g=O+1,y=0,A=0,h=new s;for(let v=0;v<g;v++){let x=v*j-f;for(let d=0;d<S;d++){let c=d*_-z;h[R]=c*N,h[L]=x*q,h[E]=T,W.push(h.x,h.y,h.z),h[R]=0,h[L]=0,h[E]=k>0?1:-1,X.push(h.x,h.y,h.z),G.push(d/C),G.push(1-v/O),y+=1}}for(let v=0;v<O;v++)for(let x=0;x<C;x++){let d=F+x+S*v,c=F+x+S*(v+1),p=F+(x+1)+S*(v+1),Q0=F+(x+1)+S*v;U.push(d,c,Q0),U.push(c,p,Q0),A+=6}H.addGroup(D,A,B),D+=A,F+=y}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class ZJ extends z6{constructor(J=1,Q=32,Z=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:Z,thetaLength:K},Q=Math.max(3,Q);let $=[],Y=[],H=[],U=[],W=new s,X=new r0;Y.push(0,0,0),H.push(0,0,1),U.push(0.5,0.5);for(let G=0,F=3;G<=Q;G++,F+=3){let D=Z+G/Q*K;W.x=J*Math.cos(D),W.y=J*Math.sin(D),Y.push(W.x,W.y,W.z),H.push(0,0,1),X.x=(Y[F]/J+1)/2,X.y=(Y[F+1]/J+1)/2,U.push(X.x,X.y)}for(let G=1;G<=Q;G++)$.push(G,G+1,0);this.setIndex($),this.setAttribute("position",new U6(Y,3)),this.setAttribute("normal",new U6(H,3)),this.setAttribute("uv",new U6(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new ZJ(J.radius,J.segments,J.thetaStart,J.thetaLength)}}function fX(J,Q,Z=2){let K=Q&&Q.length,$=K?Q[0]*Z:J.length,Y=e5(J,0,$,Z,!0),H=[];if(!Y||Y.next===Y.prev)return H;let U,W,X;if(K)Y=gX(J,Q,Y,Z);if(J.length>80*Z){U=J[0],W=J[1];let G=U,F=W;for(let D=Z;D<$;D+=Z){let V=J[D],R=J[D+1];if(V<U)U=V;if(R<W)W=R;if(V>G)G=V;if(R>F)F=R}X=Math.max(G-U,F-W),X=X!==0?32767/X:0}return V7(Y,H,Z,U,W,X,0),H}function e5(J,Q,Z,K,$){let Y;if($===aX(J,Q,Z,K)>0)for(let H=Q;H<Z;H+=K)Y=lY(H/K|0,J[H],J[H+1],Y);else for(let H=Z-K;H>=Q;H-=K)Y=lY(H/K|0,J[H],J[H+1],Y);if(Y&&fJ(Y,Y.next))B7(Y),Y=Y.next;return Y}function c9(J,Q){if(!J)return J;if(!Q)Q=J;let Z=J,K;do if(K=!1,!Z.steiner&&(fJ(Z,Z.next)||x6(Z.prev,Z,Z.next)===0)){if(B7(Z),Z=Q=Z.prev,Z===Z.next)break;K=!0}else Z=Z.next;while(K||Z!==Q);return Q}function V7(J,Q,Z,K,$,Y,H){if(!J)return;if(!H&&Y)uX(J,K,$,Y);let U=J;while(J.prev!==J.next){let{prev:W,next:X}=J;if(Y?hX(J,K,$,Y):yX(J)){Q.push(W.i,J.i,X.i),B7(J),J=X.next,U=X.next;continue}if(J=X,J===U){if(!H)V7(c9(J),Q,Z,K,$,Y,1);else if(H===1)J=bX(c9(J),Q),V7(J,Q,Z,K,$,Y,2);else if(H===2)xX(J,Q,Z,K,$,Y);break}}}function yX(J){let Q=J.prev,Z=J,K=J.next;if(x6(Q,Z,K)>=0)return!1;let $=Q.x,Y=Z.x,H=K.x,U=Q.y,W=Z.y,X=K.y,G=Math.min($,Y,H),F=Math.min(U,W,X),D=Math.max($,Y,H),V=Math.max(U,W,X),R=K.next;while(R!==Q){if(R.x>=G&&R.x<=D&&R.y>=F&&R.y<=V&&D7($,U,Y,W,H,X,R.x,R.y)&&x6(R.prev,R,R.next)>=0)return!1;R=R.next}return!0}function hX(J,Q,Z,K){let $=J.prev,Y=J,H=J.next;if(x6($,Y,H)>=0)return!1;let U=$.x,W=Y.x,X=H.x,G=$.y,F=Y.y,D=H.y,V=Math.min(U,W,X),R=Math.min(G,F,D),L=Math.max(U,W,X),E=Math.max(G,F,D),N=JK(V,R,Q,Z,K),q=JK(L,E,Q,Z,K),I=J.prevZ,M=J.nextZ;while(I&&I.z>=N&&M&&M.z<=q){if(I.x>=V&&I.x<=L&&I.y>=R&&I.y<=E&&I!==$&&I!==H&&D7(U,G,W,F,X,D,I.x,I.y)&&x6(I.prev,I,I.next)>=0)return!1;if(I=I.prevZ,M.x>=V&&M.x<=L&&M.y>=R&&M.y<=E&&M!==$&&M!==H&&D7(U,G,W,F,X,D,M.x,M.y)&&x6(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(I&&I.z>=N){if(I.x>=V&&I.x<=L&&I.y>=R&&I.y<=E&&I!==$&&I!==H&&D7(U,G,W,F,X,D,I.x,I.y)&&x6(I.prev,I,I.next)>=0)return!1;I=I.prevZ}while(M&&M.z<=q){if(M.x>=V&&M.x<=L&&M.y>=R&&M.y<=E&&M!==$&&M!==H&&D7(U,G,W,F,X,D,M.x,M.y)&&x6(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bX(J,Q){let Z=J;do{let K=Z.prev,$=Z.next.next;if(!fJ(K,$)&&QH(K,Z,Z.next,$)&&q7(K,$)&&q7($,K))Q.push(K.i,Z.i,$.i),B7(Z),B7(Z.next),Z=J=$;Z=Z.next}while(Z!==J);return c9(Z)}function xX(J,Q,Z,K,$,Y){let H=J;do{let U=H.next.next;while(U!==H.prev){if(H.i!==U.i&&sX(H,U)){let W=ZH(H,U);H=c9(H,H.next),W=c9(W,W.next),V7(H,Q,Z,K,$,Y,0),V7(W,Q,Z,K,$,Y,0);return}U=U.next}H=H.next}while(H!==J)}function gX(J,Q,Z,K){let $=[];for(let Y=0,H=Q.length;Y<H;Y++){let U=Q[Y]*K,W=Y<H-1?Q[Y+1]*K:J.length,X=e5(J,U,W,K,!1);if(X===X.next)X.steiner=!0;$.push(nX(X))}$.sort(pX);for(let Y=0;Y<$.length;Y++)Z=mX($[Y],Z);return Z}function pX(J,Q){let Z=J.x-Q.x;if(Z===0){if(Z=J.y-Q.y,Z===0){let K=(J.next.y-J.y)/(J.next.x-J.x),$=(Q.next.y-Q.y)/(Q.next.x-Q.x);Z=K-$}}return Z}function mX(J,Q){let Z=lX(J,Q);if(!Z)return Q;let K=ZH(Z,J);return c9(K,K.next),c9(Z,Z.next)}function lX(J,Q){let Z=Q,K=J.x,$=J.y,Y=-1/0,H;if(fJ(J,Z))return Z;do{if(fJ(J,Z.next))return Z.next;else if($<=Z.y&&$>=Z.next.y&&Z.next.y!==Z.y){let F=Z.x+($-Z.y)*(Z.next.x-Z.x)/(Z.next.y-Z.y);if(F<=K&&F>Y){if(Y=F,H=Z.x<Z.next.x?Z:Z.next,F===K)return H}}Z=Z.next}while(Z!==Q);if(!H)return null;let U=H,W=H.x,X=H.y,G=1/0;Z=H;do{if(K>=Z.x&&Z.x>=W&&K!==Z.x&&JH($<X?K:Y,$,W,X,$<X?Y:K,$,Z.x,Z.y)){let F=Math.abs($-Z.y)/(K-Z.x);if(q7(Z,J)&&(F<G||F===G&&(Z.x>H.x||Z.x===H.x&&dX(H,Z))))H=Z,G=F}Z=Z.next}while(Z!==U);return H}function dX(J,Q){return x6(J.prev,J,Q.prev)<0&&x6(Q.next,J,J.next)<0}function uX(J,Q,Z,K){let $=J;do{if($.z===0)$.z=JK($.x,$.y,Q,Z,K);$.prevZ=$.prev,$.nextZ=$.next,$=$.next}while($!==J);$.prevZ.nextZ=null,$.prevZ=null,cX($)}function cX(J){let Q,Z=1;do{let K=J,$;J=null;let Y=null;Q=0;while(K){Q++;let H=K,U=0;for(let X=0;X<Z;X++)if(U++,H=H.nextZ,!H)break;let W=Z;while(U>0||W>0&&H){if(U!==0&&(W===0||!H||K.z<=H.z))$=K,K=K.nextZ,U--;else $=H,H=H.nextZ,W--;if(Y)Y.nextZ=$;else J=$;$.prevZ=Y,Y=$}K=H}Y.nextZ=null,Z*=2}while(Q>1);return J}function JK(J,Q,Z,K,$){return J=(J-Z)*$|0,Q=(Q-K)*$|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function nX(J){let Q=J,Z=J;do{if(Q.x<Z.x||Q.x===Z.x&&Q.y<Z.y)Z=Q;Q=Q.next}while(Q!==J);return Z}function JH(J,Q,Z,K,$,Y,H,U){return($-H)*(Q-U)>=(J-H)*(Y-U)&&(J-H)*(K-U)>=(Z-H)*(Q-U)&&(Z-H)*(Y-U)>=($-H)*(K-U)}function D7(J,Q,Z,K,$,Y,H,U){return!(J===H&&Q===U)&&JH(J,Q,Z,K,$,Y,H,U)}function sX(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!iX(J,Q)&&(q7(J,Q)&&q7(Q,J)&&oX(J,Q)&&(x6(J.prev,J,Q.prev)||x6(J,Q.prev,Q))||fJ(J,Q)&&x6(J.prev,J,J.next)>0&&x6(Q.prev,Q,Q.next)>0)}function x6(J,Q,Z){return(Q.y-J.y)*(Z.x-Q.x)-(Q.x-J.x)*(Z.y-Q.y)}function fJ(J,Q){return J.x===Q.x&&J.y===Q.y}function QH(J,Q,Z,K){let $=wQ(x6(J,Q,Z)),Y=wQ(x6(J,Q,K)),H=wQ(x6(Z,K,J)),U=wQ(x6(Z,K,Q));if($!==Y&&H!==U)return!0;if($===0&&TQ(J,Z,Q))return!0;if(Y===0&&TQ(J,K,Q))return!0;if(H===0&&TQ(Z,J,K))return!0;if(U===0&&TQ(Z,Q,K))return!0;return!1}function TQ(J,Q,Z){return Q.x<=Math.max(J.x,Z.x)&&Q.x>=Math.min(J.x,Z.x)&&Q.y<=Math.max(J.y,Z.y)&&Q.y>=Math.min(J.y,Z.y)}function wQ(J){return J>0?1:J<0?-1:0}function iX(J,Q){let Z=J;do{if(Z.i!==J.i&&Z.next.i!==J.i&&Z.i!==Q.i&&Z.next.i!==Q.i&&QH(Z,Z.next,J,Q))return!0;Z=Z.next}while(Z!==J);return!1}function q7(J,Q){return x6(J.prev,J,J.next)<0?x6(J,Q,J.next)>=0&&x6(J,J.prev,Q)>=0:x6(J,Q,J.prev)<0||x6(J,J.next,Q)<0}function oX(J,Q){let Z=J,K=!1,$=(J.x+Q.x)/2,Y=(J.y+Q.y)/2;do{if(Z.y>Y!==Z.next.y>Y&&Z.next.y!==Z.y&&$<(Z.next.x-Z.x)*(Y-Z.y)/(Z.next.y-Z.y)+Z.x)K=!K;Z=Z.next}while(Z!==J);return K}function ZH(J,Q){let Z=QK(J.i,J.x,J.y),K=QK(Q.i,Q.x,Q.y),$=J.next,Y=Q.prev;return J.next=Q,Q.prev=J,Z.next=$,$.prev=Z,K.next=Z,Z.prev=K,Y.next=K,K.prev=Y,K}function lY(J,Q,Z,K){let $=QK(J,Q,Z);if(!K)$.prev=$,$.next=$;else $.next=K.next,$.prev=K,K.next.prev=$,K.next=$;return $}function B7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function QK(J,Q,Z){return{i:J,x:Q,y:Z,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function aX(J,Q,Z,K){let $=0;for(let Y=Q,H=Z-K;Y<Z;Y+=K)$+=(J[H]-J[Y])*(J[Y+1]+J[H+1]),H=Y;return $}class KH{static triangulate(J,Q,Z=2){return fX(J,Q,Z)}}class L9{static area(J){let Q=J.length,Z=0;for(let K=Q-1,$=0;$<Q;K=$++)Z+=J[K].x*J[$].y-J[$].x*J[K].y;return Z*0.5}static isClockWise(J){return L9.area(J)<0}static triangulateShape(J,Q){let Z=[],K=[],$=[];dY(J),uY(Z,J);let Y=J.length;Q.forEach(dY);for(let U=0;U<Q.length;U++)K.push(Y),Y+=Q[U].length,uY(Z,Q[U]);let H=KH.triangulate(Z,K);for(let U=0;U<H.length;U+=3)$.push(H.slice(U,U+3));return $}}function dY(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function uY(J,Q){for(let Z=0;Z<Q.length;Z++)J.push(Q[Z].x),J.push(Q[Z].y)}class M9 extends z6{constructor(J=1,Q=1,Z=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:K};let $=J/2,Y=Q/2,H=Math.floor(Z),U=Math.floor(K),W=H+1,X=U+1,G=J/H,F=Q/U,D=[],V=[],R=[],L=[];for(let E=0;E<X;E++){let N=E*F-Y;for(let q=0;q<W;q++){let I=q*G-$;V.push(I,-N,0),R.push(0,0,1),L.push(q/H),L.push(1-E/U)}}for(let E=0;E<U;E++)for(let N=0;N<H;N++){let q=N+W*E,I=N+W*(E+1),M=N+1+W*(E+1),k=N+1+W*E;D.push(q,I,k),D.push(I,M,k)}this.setIndex(D),this.setAttribute("position",new U6(V,3)),this.setAttribute("normal",new U6(R,3)),this.setAttribute("uv",new U6(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M9(J.width,J.height,J.widthSegments,J.heightSegments)}}class S7 extends z6{constructor(J=0.5,Q=1,Z=32,K=1,$=0,Y=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:Z,phiSegments:K,thetaStart:$,thetaLength:Y},Z=Math.max(3,Z),K=Math.max(1,K);let H=[],U=[],W=[],X=[],G=J,F=(Q-J)/K,D=new s,V=new r0;for(let R=0;R<=K;R++){for(let L=0;L<=Z;L++){let E=$+L/Z*Y;D.x=G*Math.cos(E),D.y=G*Math.sin(E),U.push(D.x,D.y,D.z),W.push(0,0,1),V.x=(D.x/Q+1)/2,V.y=(D.y/Q+1)/2,X.push(V.x,V.y)}G+=F}for(let R=0;R<K;R++){let L=R*(Z+1);for(let E=0;E<Z;E++){let N=E+L,q=N,I=N+Z+1,M=N+Z+2,k=N+1;H.push(q,I,k),H.push(I,M,k)}}this.setIndex(H),this.setAttribute("position",new U6(U,3)),this.setAttribute("normal",new U6(W,3)),this.setAttribute("uv",new U6(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S7(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class j7 extends z6{constructor(J=1,Q=32,Z=16,K=0,$=Math.PI*2,Y=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:K,phiLength:$,thetaStart:Y,thetaLength:H},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let U=Math.min(Y+H,Math.PI),W=0,X=[],G=new s,F=new s,D=[],V=[],R=[],L=[];for(let E=0;E<=Z;E++){let N=[],q=E/Z,I=Y+q*H,M=J*Math.cos(I),k=Math.sqrt(J*J-M*M),C=0;if(E===0&&Y===0)C=0.5/Q;else if(E===Z&&U===Math.PI)C=-0.5/Q;for(let O=0;O<=Q;O++){let B=O/Q,_=K+B*$;G.x=-k*Math.cos(_),G.y=M,G.z=k*Math.sin(_),V.push(G.x,G.y,G.z),F.copy(G).normalize(),R.push(F.x,F.y,F.z),L.push(B+C,1-q),N.push(W++)}X.push(N)}for(let E=0;E<Z;E++)for(let N=0;N<Q;N++){let q=X[E][N+1],I=X[E][N],M=X[E+1][N],k=X[E+1][N+1];if(E!==0||Y>0)D.push(q,I,k);if(E!==Z-1||U<Math.PI)D.push(I,M,k)}this.setIndex(D),this.setAttribute("position",new U6(V,3)),this.setAttribute("normal",new U6(R,3)),this.setAttribute("uv",new U6(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new j7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}function KJ(J){let Q={};for(let Z in J){Q[Z]={};for(let K in J[Z]){let $=J[Z][K];if(cY($))if($.isRenderTargetTexture)H6("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][K]=null;else Q[Z][K]=$.clone();else if(Array.isArray($))if(cY($[0])){let Y=[];for(let H=0,U=$.length;H<U;H++)Y[H]=$[H].clone();Q[Z][K]=Y}else Q[Z][K]=$.slice();else Q[Z][K]=$}}return Q}function W8(J){let Q={};for(let Z=0;Z<J.length;Z++){let K=KJ(J[Z]);for(let $ in K)Q[$]=K[$]}return Q}function cY(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function rX(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function G$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return I6.workingColorSpace}var $H={clone:KJ,merge:W8},tX=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eX=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class w8 extends B9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tX,this.fragmentShader=eX,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=KJ(J.uniforms),this.uniformsGroups=rX(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let Y=this.uniforms[K].value;if(Y&&Y.isTexture)Q.uniforms[K]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Q.uniforms[K]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Q.uniforms[K]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Q.uniforms[K]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Q.uniforms[K]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Q.uniforms[K]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Q.uniforms[K]={type:"m4",value:Y.toArray()};else Q.uniforms[K]={value:Y}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let K in this.extensions)if(this.extensions[K]===!0)Z[K]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let Z in J.uniforms){let K=J.uniforms[Z];switch(this.uniforms[Z]={},K.type){case"t":this.uniforms[Z].value=Q[K.value]||null;break;case"c":this.uniforms[Z].value=new i0().setHex(K.value);break;case"v2":this.uniforms[Z].value=new r0().fromArray(K.value);break;case"v3":this.uniforms[Z].value=new s().fromArray(K.value);break;case"v4":this.uniforms[Z].value=new k6().fromArray(K.value);break;case"m3":this.uniforms[Z].value=new N6().fromArray(K.value);break;case"m4":this.uniforms[Z].value=new C6().fromArray(K.value);break;default:this.uniforms[Z].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let Z in J.extensions)this.extensions[Z]=J.extensions[Z];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class E$ extends w8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _6 extends B9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new r0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new F9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class rQ extends _6{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new r0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new i0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new i0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new i0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return q6(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return C8('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){C8('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class N$ extends B9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class F$ extends B9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function wJ(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function zQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class $J{constructor(J,Q,Z,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,K=Q[Z],$=Q[Z-1];Z:{J:{let Y;Q:{K:if(!(J<K)){for(let H=Z+2;;){if(K===void 0){if(J<$)break K;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===H)break;if($=K,K=Q[++Z],J<K)break J}Y=Q.length;break Q}if(!(J>=$)){let H=Q[1];if(J<H)Z=2,$=H;for(let U=Z-2;;){if($===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===U)break;if(K=$,$=Q[--Z-1],J>=$)break J}Y=Z,Z=0;break Q}break Z}while(Z<Y){let H=Z+Y>>>1;if(J<Q[H])Y=H;else Z=H+1}if(K=Q[Z],$=Q[Z-1],$===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,$,K)}return this.interpolate_(Z,$,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,K=this.valueSize,$=J*K;for(let Y=0;Y!==K;++Y)Q[Y]=Z[$+Y];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class O$ extends $J{constructor(J,Q,Z,K){super(J,Q,Z,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let K=this.parameterPositions,$=J-2,Y=J+1,H=K[$],U=K[Y];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:$=J,H=2*Q-Z;break;case 2402:$=K.length-2,H=Q+K[$]-K[$+1];break;default:$=J,H=Z}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,U=2*Z-Q;break;case 2402:Y=1,U=Z+K[1]-K[0];break;default:Y=J-1,U=Q}let W=(Z-Q)*0.5,X=this.valueSize;this._weightPrev=W/(Q-H),this._weightNext=W/(U-Z),this._offsetPrev=$*X,this._offsetNext=Y*X}interpolate_(J,Q,Z,K){let $=this.resultBuffer,Y=this.sampleValues,H=this.valueSize,U=J*H,W=U-H,X=this._offsetPrev,G=this._offsetNext,F=this._weightPrev,D=this._weightNext,V=(Z-Q)/(K-Q),R=V*V,L=R*V,E=-F*L+2*F*R-F*V,N=(1+F)*L+(-1.5-2*F)*R+(-0.5+F)*V+1,q=(-1-D)*L+(1.5+D)*R+0.5*V,I=D*L-D*R;for(let M=0;M!==H;++M)$[M]=E*Y[X+M]+N*Y[W+M]+q*Y[U+M]+I*Y[G+M];return $}}class D$ extends $J{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J,Q,Z,K){let $=this.resultBuffer,Y=this.sampleValues,H=this.valueSize,U=J*H,W=U-H,X=(Z-Q)/(K-Q),G=1-X;for(let F=0;F!==H;++F)$[F]=Y[W+F]*G+Y[U+F]*X;return $}}class R$ extends $J{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class V$ extends $J{interpolate_(J,Q,Z,K){let $=this.resultBuffer,Y=this.sampleValues,H=this.valueSize,U=J*H,W=U-H,X=this.inTangents,G=this.outTangents;if(!X||!G){let V=(Z-Q)/(K-Q),R=1-V;for(let L=0;L!==H;++L)$[L]=Y[W+L]*R+Y[U+L]*V;return $}let F=H*2,D=J-1;for(let V=0;V!==H;++V){let R=Y[W+V],L=Y[U+V],E=D*F+V*2,N=G[E],q=G[E+1],I=J*F+V*2,M=X[I],k=X[I+1],C=QW(Z,Q,N,M,K);$[V]=YH(C,R,q,k,L)}return $}}function YH(J,Q,Z,K,$){let Y=1-J;return Y*Y*Y*Q+3*Y*Y*J*Z+3*Y*J*J*K+J*J*J*$}function JW(J,Q,Z,K,$){let Y=1-J;return 3*Y*Y*(Z-Q)+6*Y*J*(K-Z)+3*J*J*($-K)}function QW(J,Q,Z,K,$){let Y=(J-Q)/($-Q);for(let H=0;H<8;H++){let U=YH(Y,Q,Z,K,$)-J;if(Math.abs(U)<0.0000000001)break;let W=JW(Y,Q,Z,K,$);if(Math.abs(W)<0.0000000001)break;Y=Math.max(0,Math.min(1,Y-U/W))}return Y}class z8{constructor(J,Q,Z,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=wJ(Q,this.TimeBufferType),this.values=wJ(Z,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:wJ(J.times,Array),values:wJ(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)Z.interpolation=K;if(zQ(J.settings))Z.settings={inTangents:wJ(J.settings.inTangents,Array),outTangents:wJ(J.settings.outTangents,Array)}}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new R$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new D$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new O$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new V$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return H6("KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]+=J;if(zQ(this.settings))nY(this.settings.inTangents,J),nY(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]*=J;if(zQ(this.settings))sY(this.settings.inTangents,J),sY(this.settings.outTangents,J)}return this}trim(J,Q){let Z=this.times,K=Z.length,$=0,Y=K-1;while($!==K&&Z[$]<J)++$;while(Y!==-1&&Z[Y]>Q)--Y;if(++Y,$!==0||Y!==K){if($>=Y)Y=Math.max(Y,1),$=Y-1;let H=this.getValueSize();this.times=Z.slice($,Y),this.values=this.values.slice($*H,Y*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)Y6("KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,K=this.values,$=Z.length;if($===0)Y6("KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let H=0;H!==$;H++){let U=Z[H];if(typeof U==="number"&&isNaN(U)){Y6("KeyframeTrack: Time is not a valid number.",this,H,U),J=!1;break}if(Y!==null&&Y>U){Y6("KeyframeTrack: Out of order keys.",this,H,U,Y),J=!1;break}Y=U}if(K!==void 0){if(GX(K))for(let H=0,U=K.length;H!==U;++H){let W=K[H];if(isNaN(W)){Y6("KeyframeTrack: Value is not a valid number.",this,H,W),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),K=this.getInterpolation()===2302,$=J.length-1,Y=1;for(let H=1;H<$;++H){let U=!1,W=J[H],X=J[H+1];if(W!==X&&(H!==1||W!==J[0]))if(!K){let G=H*Z,F=G-Z,D=G+Z;for(let V=0;V!==Z;++V){let R=Q[G+V];if(R!==Q[F+V]||R!==Q[D+V]){U=!0;break}}}else U=!0;if(U){if(H!==Y){J[Y]=J[H];let G=H*Z,F=Y*Z;for(let D=0;D!==Z;++D)Q[F+D]=Q[G+D]}++Y}}if($>0){J[Y]=J[$];for(let H=$*Z,U=Y*Z,W=0;W!==Z;++W)Q[U+W]=Q[H+W];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Q.slice(0,Y*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,zQ(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function nY(J,Q){for(let Z=0,K=J.length;Z!==K;Z+=2)J[Z]+=Q}function sY(J,Q){for(let Z=0,K=J.length;Z!==K;Z+=2)J[Z]*=Q}z8.prototype.ValueTypeName="";z8.prototype.TimeBufferType=Float32Array;z8.prototype.ValueBufferType=Float32Array;z8.prototype.DefaultInterpolation=2301;class YJ extends z8{constructor(J,Q,Z){super(J,Q,Z)}}YJ.prototype.ValueTypeName="bool";YJ.prototype.ValueBufferType=Array;YJ.prototype.DefaultInterpolation=2300;YJ.prototype.InterpolantFactoryMethodLinear=void 0;YJ.prototype.InterpolantFactoryMethodSmooth=void 0;class q$ extends z8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}q$.prototype.ValueTypeName="color";class B$ extends z8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}B$.prototype.ValueTypeName="number";class I$ extends $J{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J,Q,Z,K){let $=this.resultBuffer,Y=this.sampleValues,H=this.valueSize,U=(Z-Q)/(K-Q),W=J*H;for(let X=W+H;W!==X;W+=4)R9.slerpFlat($,0,Y,W-H,Y,W,U);return $}}class tQ extends z8{constructor(J,Q,Z,K){super(J,Q,Z,K)}InterpolantFactoryMethodLinear(J){return new I$(this.times,this.values,this.getValueSize(),J)}}tQ.prototype.ValueTypeName="quaternion";tQ.prototype.InterpolantFactoryMethodSmooth=void 0;class HJ extends z8{constructor(J,Q,Z){super(J,Q,Z)}}HJ.prototype.ValueTypeName="string";HJ.prototype.ValueBufferType=Array;HJ.prototype.DefaultInterpolation=2300;HJ.prototype.InterpolantFactoryMethodLinear=void 0;HJ.prototype.InterpolantFactoryMethodSmooth=void 0;class L$ extends z8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}L$.prototype.ValueTypeName="vector";class M${constructor(J,Q,Z){let K=this,$=!1,Y=0,H=0,U=void 0,W=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this._abortController=null,this.itemStart=function(X){if(H++,$===!1){if(K.onStart!==void 0)K.onStart(X,Y,H)}$=!0},this.itemEnd=function(X){if(Y++,K.onProgress!==void 0)K.onProgress(X,Y,H);if(Y===H){if($=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(X){if(K.onError!==void 0)K.onError(X)},this.resolveURL=function(X){if(X=X.normalize("NFC"),U)return U(X);return X},this.setURLModifier=function(X){return U=X,this},this.addHandler=function(X,G){return W.push(X,G),this},this.removeHandler=function(X){let G=W.indexOf(X);if(G!==-1)W.splice(G,2);return this},this.getHandler=function(X){for(let G=0,F=W.length;G<F;G+=2){let D=W[G],V=W[G+1];if(D.global)D.lastIndex=0;if(D.test(X))return V}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var HH=new M$;class _${constructor(J){if(this.manager=J!==void 0?J:HH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(K,$){Z.load(J,K,Q,$)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}_$.DEFAULT_MATERIAL_NAME="__DEFAULT";class eQ extends f6{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new i0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class JZ extends eQ{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(f6.DEFAULT_UP),this.updateMatrix(),this.groundColor=new i0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var tZ=new C6,iY=new s,oY=new s;class A${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new r0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new C6,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new u9,this._frameExtents=new r0(1,1),this._viewportCount=1,this._viewports=[new k6(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;iY.setFromMatrixPosition(J.matrixWorld),Q.position.copy(iY),oY.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(oY),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,Z,K){tZ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(tZ,J.coordinateSystem,J.reversedDepth);let $=this._frameExtents,Y=K?K.z/$.x:1,H=K?K.w/$.y:1,U=K?K.x/$.x:0,W=K?K.y/$.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*Y,0,0,0.5*Y+U,0,0.5*H,0,0.5*H+W,0,0,1,0,0,0,0,1);else Q.set(0.5*Y,0,0,0.5*Y+U,0,0.5*H,0,0.5*H+W,0,0,0.5,0.5,0,0,0,1);Q.multiply(tZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var SQ=new s,jQ=new R9,o8=new s;class QZ extends f6{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new C6,this.projectionMatrix=new C6,this.projectionMatrixInverse=new C6,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(SQ,jQ,o8),o8.x===1&&o8.y===1&&o8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(SQ,jQ,o8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,Z=!1){let K=super.updateWorldMatrix(J,Q,Z);if(this.matrixWorld.decompose(SQ,jQ,o8),o8.x===1&&o8.y===1&&o8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(SQ,jQ,o8.set(1,1,1)).invert();return K}clone(){return new this.constructor().copy(this)}}var w9=new s,aY=new r0,rY=new r0;class D8 extends QZ{constructor(J=50,Q=1,Z=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=fQ*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(TZ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return fQ*2*Math.atan(Math.tan(TZ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){w9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(w9.x,w9.y).multiplyScalar(-J/w9.z),w9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(w9.x,w9.y).multiplyScalar(-J/w9.z)}getViewSize(J,Q){return this.getViewBounds(J,aY,rY),Q.subVectors(rY,aY)}setViewOffset(J,Q,Z,K,$,Y){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=K,this.view.width=$,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(TZ*0.5*this.fov)/this.zoom,Z=2*Q,K=this.aspect*Z,$=-0.5*K,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:W}=Y;$+=Y.offsetX*K/U,Q-=Y.offsetY*Z/W,K*=Y.width/U,Z*=Y.height/W}let H=this.filmOffset;if(H!==0)$+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective($,$+K,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class cJ extends QZ{constructor(J=-1,Q=1,Z=1,K=-1,$=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=K,this.near=$,this.far=Y,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,K,$,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=K,this.view.width=$,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,K=(this.top+this.bottom)/2,$=Z-J,Y=Z+J,H=K+Q,U=K-Q;if(this.view!==null&&this.view.enabled){let W=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;$+=W*this.view.offsetX,Y=$+W*this.view.width,H-=X*this.view.offsetY,U=H-X*this.view.height}this.projectionMatrix.makeOrthographic($,Y,H,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class UH extends A${constructor(){super(new cJ(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class v7 extends eQ{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(f6.DEFAULT_UP),this.updateMatrix(),this.target=new f6,this.shadow=new UH}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}class ZZ extends z6{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(J){return super.copy(J),this.instanceCount=J.instanceCount,this}toJSON(){let J=super.toJSON();return J.instanceCount=this.instanceCount,J.isInstancedBufferGeometry=!0,J}}var zJ=-90,SJ=1;class f7 extends f6{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new D8(zJ,SJ,J,Q);K.layers=this.layers,this.add(K);let $=new D8(zJ,SJ,J,Q);$.layers=this.layers,this.add($);let Y=new D8(zJ,SJ,J,Q);Y.layers=this.layers,this.add(Y);let H=new D8(zJ,SJ,J,Q);H.layers=this.layers,this.add(H);let U=new D8(zJ,SJ,J,Q);U.layers=this.layers,this.add(U);let W=new D8(zJ,SJ,J,Q);W.layers=this.layers,this.add(W)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,K,$,Y,H,U]=Q;for(let W of Q)this.remove(W);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),$.up.set(0,0,-1),$.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),$.up.set(0,0,1),$.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let W of Q)this.add(W),W.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[$,Y,H,U,W,X]=this.children,G=J.getRenderTarget(),F=J.getActiveCubeFace(),D=J.getActiveMipmapLevel(),V=J.xr.enabled;J.xr.enabled=!1;let R=Z.texture.mipmapsAutoUpdate;Z.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget(Z,0,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,$),J.setRenderTarget(Z,1,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(Z,2,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(Z,3,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget(Z,4,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),Z.texture.mipmapsAutoUpdate=R,J.setRenderTarget(Z,5,K),L&&J.autoClear===!1)J.clearDepth();J.render(Q,X),J.setRenderTarget(G,F,D),J.xr.enabled=V,Z.texture.needsPMREMUpdate=!0}}class C$ extends D8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var k$="\\[\\]\\.:\\/",ZW=new RegExp("["+k$+"]","g"),P$="[^"+k$+"]",KW="[^"+k$.replace("\\.","")+"]",$W=/((?:WC+[\/:])*)/.source.replace("WC",P$),YW=/(WCOD+)?/.source.replace("WCOD",KW),HW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",P$),UW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",P$),XW=new RegExp("^"+$W+YW+HW+UW+"$"),WW=["material","materials","bones","map"],vQ=["__proto__","constructor","prototype"];class XH{constructor(J,Q,Z){let K=Z||w6.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,K=this._bindings[Z];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let K=this._targetGroup.nCachedObjects_,$=Z.length;K!==$;++K)Z[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class w6{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||w6.parseTrackName(Q),this.node=w6.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new w6(J,Q,Z);else return new w6.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(ZW,"")}static parseTrackName(J){let Q=XW.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let $=Z.nodeName.substring(K+1);if(WW.indexOf($)!==-1)Z.nodeName=Z.nodeName.substring(0,K),Z.objectName=$}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function($){for(let Y=0;Y<$.length;Y++){let H=$[Y];if(H.name===Q||H.uuid===Q)return H;let U=Z(H.children);if(U)return U}return null},K=Z(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let K=0,$=Z.length;K!==$;++K)J[Q++]=Z[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let K=0,$=Z.length;K!==$;++K)Z[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let K=0,$=Z.length;K!==$;++K)Z[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let K=0,$=Z.length;K!==$;++K)Z[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,K=Q.propertyName,$=Q.propertyIndex;if(!J)J=w6.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){H6("PropertyBinding: No target node found for track: "+this.path+".");return}if(vQ.includes(Z)||vQ.includes(Q.objectIndex)||vQ.includes(K)||vQ.includes($)){Y6("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(Z){let W=Q.objectIndex;switch(Z){case"materials":if(!J.material){Y6("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){Y6("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){Y6("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===W){W=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){Y6("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){Y6("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){Y6("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(W!==void 0){if(J[W]===void 0){Y6("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[W]}}let Y=J[K];if(Y===void 0){let W=Q.nodeName;Y6("PropertyBinding: Trying to update property for track: "+W+"."+K+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if($!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){Y6("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){Y6("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[$]!==void 0)$=J.morphTargetDictionary[$]}if(Y[$]===void 0){Y6("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=$}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))U=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=K;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}w6.Composite=XH;w6.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};w6.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};w6.prototype.GetterByBindingType=[w6.prototype._getValue_direct,w6.prototype._getValue_array,w6.prototype._getValue_arrayElement,w6.prototype._getValue_toArray];w6.prototype.SetterByBindingTypeAndVersioning=[[w6.prototype._setValue_direct,w6.prototype._setValue_direct_setNeedsUpdate,w6.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[w6.prototype._setValue_array,w6.prototype._setValue_array_setNeedsUpdate,w6.prototype._setValue_array_setMatrixWorldNeedsUpdate],[w6.prototype._setValue_arrayElement,w6.prototype._setValue_arrayElement_setNeedsUpdate,w6.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[w6.prototype._setValue_fromArray,w6.prototype._setValue_fromArray_setNeedsUpdate,w6.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bO=new Float32Array(1);var tY=new C6;class KZ{constructor(J,Q,Z=0,K=1/0){this.ray=new dJ(J,Q),this.near=Z,this.far=K,this.camera=null,this.layers=new T7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else Y6("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return tY.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tY),this}intersectObject(J,Q=!0,Z=[]){return ZK(J,this,Z,Q),Z.sort(eY),Z}intersectObjects(J,Q=!0,Z=[]){for(let K=0,$=J.length;K<$;K++)ZK(J[K],this,Z,Q);return Z.sort(eY),Z}}function eY(J,Q){return J.distance-Q.distance}function ZK(J,Q,Z,K){let $=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,Z)===!1)$=!1}if($===!0&&K===!0){let Y=J.children;for(let H=0,U=Y.length;H<U;H++)ZK(Y[H],Q,Z,!0)}}class WH{static{this.prototype.isMatrix2=!0}constructor(J,Q,Z,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,Z,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let Z=0;Z<4;Z++)this.elements[Z]=J[Z+Q];return this}set(J,Q,Z,K){let $=this.elements;return $[0]=J,$[2]=Q,$[1]=Z,$[3]=K,this}}function T$(J,Q,Z,K){let $=GW(K);switch(Z){case 1021:return J*Q;case 1028:return J*Q/$.components*$.byteLength;case 1029:return J*Q/$.components*$.byteLength;case 1030:return J*Q*2/$.components*$.byteLength;case 1031:return J*Q*2/$.components*$.byteLength;case 1022:return J*Q*3/$.components*$.byteLength;case 1023:return J*Q*4/$.components*$.byteLength;case 1033:return J*Q*4/$.components*$.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function GW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)H6("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function SH(){let J=null,Q=!1,Z=null,K=null;function $(Y,H){K=J.requestAnimationFrame($),Z(Y,H)}return{start:function(){if(Q===!0)return;if(Z===null)return;if(J===null)return;K=J.requestAnimationFrame($),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(Y){Z=Y},setContext:function(Y){J=Y}}}function EW(J){let Q=new WeakMap;function Z(W,X){let{array:G,usage:F}=W,D=G.byteLength,V=J.createBuffer();J.bindBuffer(X,V),J.bufferData(X,G,F),W.onUploadCallback();let R;if(G instanceof Float32Array)R=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)R=J.HALF_FLOAT;else if(G instanceof Uint16Array)R=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)R=J.SHORT;else if(G instanceof Uint32Array)R=J.UNSIGNED_INT;else if(G instanceof Int32Array)R=J.INT;else if(G instanceof Int8Array)R=J.BYTE;else if(G instanceof Uint8Array)R=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)R=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:V,type:R,bytesPerElement:G.BYTES_PER_ELEMENT,version:W.version,size:D}}function K(W,X,G){let{array:F,updateRanges:D}=X;if(J.bindBuffer(G,W),D.length===0)J.bufferSubData(G,0,F);else{D.sort($);let V=0;for(let R=1;R<D.length;R++){let L=D[V],E=D[R];if(E.start<=L.start+L.count+1)L.count=Math.max(L.count,E.start+E.count-L.start);else++V,D[V]=E}D.length=V+1;for(let R=0,L=D.length;R<L;R++){let E=D[R];J.bufferSubData(G,E.start*F.BYTES_PER_ELEMENT,F,E.start,E.count)}X.clearUpdateRanges()}X.onUploadCallback()}function $(W,X){return W.start-X.start}function Y(W){if(W.isInterleavedBufferAttribute)W=W.data;return Q.get(W)}function H(W){if(W.isInterleavedBufferAttribute)W=W.data;let X=Q.get(W);if(X)J.deleteBuffer(X.buffer),Q.delete(W)}function U(W,X){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let F=Q.get(W);if(!F||F.version<W.version)Q.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let G=Q.get(W);if(G===void 0)Q.set(W,Z(W,X));else if(G.version<W.version){if(G.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(G.buffer,W,X),G.version=W.version}}return{get:Y,remove:H,update:U}}var NW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FW=`#ifdef USE_ALPHAHASH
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
#endif`,OW=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DW=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RW=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VW=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qW=`#ifdef USE_AOMAP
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
#endif`,BW=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IW=`#ifdef USE_BATCHING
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
#endif`,LW=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,MW=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_W=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AW=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,CW=`#ifdef USE_IRIDESCENCE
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
#endif`,kW=`#ifdef USE_BUMPMAP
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
#endif`,PW=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,TW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zW=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,SW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yW=`#define PI 3.141592653589793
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
} // validated`,hW=`vec3 transformedNormal = objectNormal;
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
#endif`,bW=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xW=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gW=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pW=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mW="gl_FragColor = linearToOutputTexel( gl_FragColor );",lW=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dW=`#ifdef USE_ENVMAP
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
#endif`,uW=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cW=`#ifdef USE_ENVMAP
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
#endif`,nW=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sW=`#ifdef USE_ENVMAP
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
#endif`,iW=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oW=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aW=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rW=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tW=`#ifdef USE_GRADIENTMAP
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
}`,eW=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,QG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZG=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,KG=`#ifdef USE_ANISOTROPY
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
#endif`,$G=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XG=`PhysicalMaterial material;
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
#endif`,WG=`uniform sampler2D dfgLUT;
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
}`,GG=`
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
#endif`,EG=`#if defined( RE_IndirectDiffuse )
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
#endif`,NG=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FG=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,OG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DG=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VG=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qG=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BG=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IG=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LG=`#if defined( USE_POINTS_UV )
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
#endif`,MG=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_G=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AG=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CG=`#if defined( USE_MORPHCOLORS )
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
#endif`,kG=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PG=`#ifdef USE_MORPHTARGETS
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
#endif`,TG=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wG=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zG=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,SG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jG=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vG=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fG=`#ifdef USE_NORMALMAP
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
#endif`,yG=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hG=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bG=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xG=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gG=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pG=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mG=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lG=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dG=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uG=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cG=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nG=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sG=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iG=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oG=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,aG=`float getShadowMask() {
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
}`,rG=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tG=`#ifdef USE_SKINNING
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
#endif`,eG=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JE=`#ifdef USE_SKINNING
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
#endif`,QE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ZE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$E=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YE=`#ifdef USE_TRANSMISSION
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
#endif`,HE=`#ifdef USE_TRANSMISSION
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
#endif`,UE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,EE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NE=`uniform sampler2D t2D;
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
}`,FE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OE=`uniform float backgroundBlurriness;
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
}`,DE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VE=`#include <common>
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
}`,qE=`#if DEPTH_PACKING == 3200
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
}`,BE=`#define DISTANCE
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
}`,IE=`#define DISTANCE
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
}`,LE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ME=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_E=`uniform float scale;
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
}`,AE=`uniform vec3 diffuse;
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
}`,CE=`#include <common>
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
}`,kE=`uniform vec3 diffuse;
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
}`,PE=`#define LAMBERT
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
}`,TE=`#define LAMBERT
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
}`,wE=`#define MATCAP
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
}`,zE=`#define MATCAP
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
}`,SE=`#define NORMAL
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
}`,jE=`#define NORMAL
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
}`,vE=`#define PHONG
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
}`,fE=`#define PHONG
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
}`,yE=`#define STANDARD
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
}`,hE=`#define STANDARD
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
}`,bE=`#define TOON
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
}`,xE=`#define TOON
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
}`,gE=`uniform float size;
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
}`,pE=`uniform vec3 diffuse;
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
}`,mE=`#include <common>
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
}`,lE=`uniform vec3 color;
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
}`,dE=`uniform float rotation;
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
}`,uE=`uniform vec3 diffuse;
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
}`,O6={alphahash_fragment:NW,alphahash_pars_fragment:FW,alphamap_fragment:OW,alphamap_pars_fragment:DW,alphatest_fragment:RW,alphatest_pars_fragment:VW,aomap_fragment:qW,aomap_pars_fragment:BW,batching_pars_vertex:IW,batching_vertex:LW,begin_vertex:MW,beginnormal_vertex:_W,bsdfs:AW,iridescence_fragment:CW,bumpmap_pars_fragment:kW,clipping_planes_fragment:PW,clipping_planes_pars_fragment:TW,clipping_planes_pars_vertex:wW,clipping_planes_vertex:zW,color_fragment:SW,color_pars_fragment:jW,color_pars_vertex:vW,color_vertex:fW,common:yW,defaultnormal_vertex:hW,displacementmap_pars_vertex:bW,displacementmap_vertex:xW,emissivemap_fragment:gW,emissivemap_pars_fragment:pW,colorspace_fragment:mW,colorspace_pars_fragment:lW,envmap_fragment:dW,envmap_common_pars_fragment:uW,envmap_pars_fragment:cW,envmap_pars_vertex:nW,envmap_physical_pars_fragment:KG,envmap_vertex:sW,fog_vertex:iW,fog_pars_vertex:oW,fog_fragment:aW,fog_pars_fragment:rW,gradientmap_pars_fragment:tW,lightmap_pars_fragment:eW,lights_lambert_fragment:JG,lights_lambert_pars_fragment:QG,lights_pars_begin:ZG,lights_toon_fragment:$G,lights_toon_pars_fragment:YG,lights_phong_fragment:HG,lights_phong_pars_fragment:UG,lights_physical_fragment:XG,lights_physical_pars_fragment:WG,lights_fragment_begin:GG,lights_fragment_maps:EG,lights_fragment_end:NG,lightprobes_pars_fragment:FG,logdepthbuf_fragment:OG,logdepthbuf_pars_fragment:DG,logdepthbuf_pars_vertex:RG,logdepthbuf_vertex:VG,map_fragment:qG,map_pars_fragment:BG,map_particle_fragment:IG,map_particle_pars_fragment:LG,metalnessmap_fragment:MG,metalnessmap_pars_fragment:_G,morphinstance_vertex:AG,morphcolor_vertex:CG,morphnormal_vertex:kG,morphtarget_pars_vertex:PG,morphtarget_vertex:TG,normal_fragment_begin:wG,normal_fragment_maps:zG,normal_pars_fragment:SG,normal_pars_vertex:jG,normal_vertex:vG,normalmap_pars_fragment:fG,clearcoat_normal_fragment_begin:yG,clearcoat_normal_fragment_maps:hG,clearcoat_pars_fragment:bG,iridescence_pars_fragment:xG,opaque_fragment:gG,packing:pG,premultiplied_alpha_fragment:mG,project_vertex:lG,dithering_fragment:dG,dithering_pars_fragment:uG,roughnessmap_fragment:cG,roughnessmap_pars_fragment:nG,shadowmap_pars_fragment:sG,shadowmap_pars_vertex:iG,shadowmap_vertex:oG,shadowmask_pars_fragment:aG,skinbase_vertex:rG,skinning_pars_vertex:tG,skinning_vertex:eG,skinnormal_vertex:JE,specularmap_fragment:QE,specularmap_pars_fragment:ZE,tonemapping_fragment:KE,tonemapping_pars_fragment:$E,transmission_fragment:YE,transmission_pars_fragment:HE,uv_pars_fragment:UE,uv_pars_vertex:XE,uv_vertex:WE,worldpos_vertex:GE,background_vert:EE,background_frag:NE,backgroundCube_vert:FE,backgroundCube_frag:OE,cube_vert:DE,cube_frag:RE,depth_vert:VE,depth_frag:qE,distance_vert:BE,distance_frag:IE,equirect_vert:LE,equirect_frag:ME,linedashed_vert:_E,linedashed_frag:AE,meshbasic_vert:CE,meshbasic_frag:kE,meshlambert_vert:PE,meshlambert_frag:TE,meshmatcap_vert:wE,meshmatcap_frag:zE,meshnormal_vert:SE,meshnormal_frag:jE,meshphong_vert:vE,meshphong_frag:fE,meshphysical_vert:yE,meshphysical_frag:hE,meshtoon_vert:bE,meshtoon_frag:xE,points_vert:gE,points_frag:pE,shadow_vert:mE,shadow_frag:lE,sprite_vert:dE,sprite_frag:uE};class UZ extends F8{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},K=[Z,Z,Z,Z,Z,Z];this.texture=new iQ(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new Q9(5,5,5),$=new w8({name:"CubemapFromEquirect",uniforms:KJ(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:U8,blending:s9});$.uniforms.tEquirect.value=Q;let Y=new G6(K,$),H=Q.minFilter;if(Q.minFilter===g8)Q.minFilter=E8;return new f7(1,10,this).update(J,Y),Q.minFilter=H,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Q=!0,Z=!0,K=!0){let $=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Q,Z,K);J.setRenderTarget($)}}class j${constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new f7(1,10,null),this._boxMesh=new G6(new Q9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let Z;if(J.mapping===i9||J.mapping===S9){if(this._cubemapMaterial===null)this._cubemapMaterial=EH(this._name);Z=this._cubemapMaterial,Z.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=GH(this._name);Z=this._equirectMaterial}return Z.uniforms.envMap.value=J,this.render(Q,0,Z),Q}render(J,Q,Z){let K=this._boxMesh,$=this._cubeCamera;K.material=Z,$.renderTarget=J,$.activeMipmapLevel=Q;let Y=J.width>>Q;J.viewport.set(0,0,Y,Y),$.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=EH(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=GH(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function HZ(J,Q,Z){return new UZ(J,{minFilter:g8,generateMipmaps:Q,type:T8,colorSpace:rK,depthBuffer:Z})}function sJ(J,Q,Z){return new w8({name:J,uniforms:Q,vertexShader:O6.cube_vert,fragmentShader:Z,side:U8,blending:s9,depthTest:!1,depthWrite:!1})}function GH(J){return sJ(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function EH(J){return sJ(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cE=256,NH=256,nE=512;class jH{constructor(J){this._cubeMapGenerator=new j$(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,Z=null){let K=Q*9-1,$=(K<0?Math.max(K+1,0):Math.pow(2,K))/64,Y=Math.min(Math.max(cQ(6/$),16),cE),H=Math.min(2*Y,NH),U=2/H,W=2/Y,X=Math.max(Math.sqrt(Math.max($*$-W*W/3-U*U/6,0)),0.25*W);if(Z!==null&&Z.width!==Y)Z.dispose(),Z=null;if(Z===null)Z=HZ(Y,!1,!1),Z.texture.minFilter=E8;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=sE();let F=this._blurMaterial.uniforms;return F.envMap.value=G.texture,F.falloff.value=-0.5/(X*X),F.level.value=Math.log2(G.width/H),F.sourceSize.value=H,F.radius.value=Y>16?Math.ceil(4*X/U):0,this._cubeMapGenerator.render(Z,0,this._blurMaterial),Z}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,K=J.mapping===i9||J.mapping===S9?Q[0].width||Q[0].image.width:Q.width/8,$=Math.min(Math.max(cQ(K),NH),nE);if(this._sourceTarget!==null&&this._sourceTarget.width!==$)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=HZ($,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function sE(){return sJ("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var h0={common:{diffuse:{value:new i0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new N6},alphaMap:{value:null},alphaMapTransform:{value:new N6},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new N6}},envmap:{envMap:{value:null},envMapRotation:{value:new N6},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new N6}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new N6}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new N6},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new N6},normalScale:{value:new r0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new N6},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new N6}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new N6}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new N6}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new i0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new N6},alphaTest:{value:0},uvTransform:{value:new N6}},sprite:{diffuse:{value:new i0(16777215)},opacity:{value:1},center:{value:new r0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new N6},alphaMap:{value:null},alphaMapTransform:{value:new N6},alphaTest:{value:0}}},K9={basic:{uniforms:W8([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.fog]),vertexShader:O6.meshbasic_vert,fragmentShader:O6.meshbasic_frag},lambert:{uniforms:W8([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,h0.lights,{emissive:{value:new i0(0)},envMapIntensity:{value:1}}]),vertexShader:O6.meshlambert_vert,fragmentShader:O6.meshlambert_frag},phong:{uniforms:W8([h0.common,h0.specularmap,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,h0.lights,{emissive:{value:new i0(0)},specular:{value:new i0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:O6.meshphong_vert,fragmentShader:O6.meshphong_frag},standard:{uniforms:W8([h0.common,h0.envmap,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.roughnessmap,h0.metalnessmap,h0.fog,h0.lights,{emissive:{value:new i0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:O6.meshphysical_vert,fragmentShader:O6.meshphysical_frag},toon:{uniforms:W8([h0.common,h0.aomap,h0.lightmap,h0.emissivemap,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.gradientmap,h0.fog,h0.lights,{emissive:{value:new i0(0)}}]),vertexShader:O6.meshtoon_vert,fragmentShader:O6.meshtoon_frag},matcap:{uniforms:W8([h0.common,h0.bumpmap,h0.normalmap,h0.displacementmap,h0.fog,{matcap:{value:null}}]),vertexShader:O6.meshmatcap_vert,fragmentShader:O6.meshmatcap_frag},points:{uniforms:W8([h0.points,h0.fog]),vertexShader:O6.points_vert,fragmentShader:O6.points_frag},dashed:{uniforms:W8([h0.common,h0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:O6.linedashed_vert,fragmentShader:O6.linedashed_frag},depth:{uniforms:W8([h0.common,h0.displacementmap]),vertexShader:O6.depth_vert,fragmentShader:O6.depth_frag},normal:{uniforms:W8([h0.common,h0.bumpmap,h0.normalmap,h0.displacementmap,{opacity:{value:1}}]),vertexShader:O6.meshnormal_vert,fragmentShader:O6.meshnormal_frag},sprite:{uniforms:W8([h0.sprite,h0.fog]),vertexShader:O6.sprite_vert,fragmentShader:O6.sprite_frag},background:{uniforms:{uvTransform:{value:new N6},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:O6.background_vert,fragmentShader:O6.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new N6}},vertexShader:O6.backgroundCube_vert,fragmentShader:O6.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:O6.cube_vert,fragmentShader:O6.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:O6.equirect_vert,fragmentShader:O6.equirect_frag},distance:{uniforms:W8([h0.common,h0.displacementmap,{referencePosition:{value:new s},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:O6.distance_vert,fragmentShader:O6.distance_frag},shadow:{uniforms:W8([h0.lights,h0.fog,{color:{value:new i0(0)},opacity:{value:1}}]),vertexShader:O6.shadow_vert,fragmentShader:O6.shadow_frag}};K9.physical={uniforms:W8([K9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new N6},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new N6},clearcoatNormalScale:{value:new r0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new N6},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new N6},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new N6},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new N6},sheen:{value:0},sheenColor:{value:new i0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new N6},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new N6},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new N6},transmissionSamplerSize:{value:new r0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new N6},attenuationDistance:{value:0},attenuationColor:{value:new i0(0)},specularColor:{value:new i0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new N6},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new N6},anisotropyVector:{value:new r0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new N6}}]),vertexShader:O6.meshphysical_vert,fragmentShader:O6.meshphysical_frag};var $Z={r:0,b:0,g:0},iE=new C6,vH=new N6;vH.set(-1,0,0,0,1,0,0,0,1);function oE(J,Q,Z,K,$,Y){let H=new i0(0),U=$===!0?0:1,W,X,G=null,F=0,D=null,V=new WeakMap,R=null;function L(k){let C=k.isScene===!0?k.background:null;if(C&&C.isTexture){let O=C.mapping;if((O===i9||O===S9||O===M7||O===_7)&&k.backgroundBlurriness>0&&C.isPMREMTexture===!1)C=E(k);else C=Q.get(C)}return C}function E(k){let C=k.background,O=V.get(k);if(O===void 0)O={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){O.texture.removeEventListener("dispose",O.onTextureDispose),O.texture=null,O.renderTarget.dispose(),O.renderTarget=null}},V.set(k,O);let B=k.backgroundBlurriness;if(O.texture!==C||O.version!==C.pmremVersion||O.blurriness!==B){let _=C.image;if(!(_&&(C.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;if(R===null)R=new jH(J);if(O.renderTarget=R.fromTexture(C,B,O.renderTarget),O.texture!==C){if(O.texture!==null)O.texture.removeEventListener("dispose",O.onTextureDispose);C.addEventListener("dispose",O.onTextureDispose),O.texture=C}O.version=C.pmremVersion,O.blurriness=B}return O.renderTarget.texture}function N(k){let C=!1,O=L(k);if(O===null)I(H,U);else if(O&&O.isColor)I(O,1),C=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")Z.buffers.color.setClear(0,0,0,1,Y);else if(B==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||C)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function q(k,C){let O=L(C);if(O&&O.isCubeTexture){if(X===void 0)X=new G6(new Q9(1,1,1),new w8({name:"BackgroundCubeMaterial",uniforms:KJ(K9.backgroundCube.uniforms),vertexShader:K9.backgroundCube.vertexShader,fragmentShader:K9.backgroundCube.fragmentShader,side:U8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),X.geometry.deleteAttribute("uv"),X.onBeforeRender=function(B,_,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(X.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(X);if(X.material.uniforms.envMap.value=O,X.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,X.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,X.material.uniforms.backgroundRotation.value.setFromMatrix4(iE.makeRotationFromEuler(C.backgroundRotation)).transpose(),O.isRenderTargetTexture===!1)X.material.uniforms.backgroundRotation.value.premultiply(vH);if(X.material.toneMapped=I6.getTransfer(O.colorSpace)!==j6,G!==O||F!==O.version||D!==J.toneMapping)X.material.needsUpdate=!0,G=O,F=O.version,D=J.toneMapping;X.layers.enableAll(),k.unshift(X,X.geometry,X.material,0,0,null)}else if(O&&O.isTexture){if(W===void 0)W=new G6(new M9(2,2),new w8({name:"BackgroundMaterial",uniforms:KJ(K9.background.uniforms),vertexShader:K9.background.vertexShader,fragmentShader:K9.background.fragmentShader,side:hJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),W.geometry.deleteAttribute("normal"),Object.defineProperty(W.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(W);if(W.material.uniforms.t2D.value=O,W.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,W.material.toneMapped=I6.getTransfer(O.colorSpace)!==j6,O.matrixAutoUpdate===!0)O.updateMatrix();if(W.material.uniforms.uvTransform.value.copy(O.matrix),G!==O||F!==O.version||D!==J.toneMapping)W.material.needsUpdate=!0,G=O,F=O.version,D=J.toneMapping;W.layers.enableAll(),k.unshift(W,W.geometry,W.material,0,0,null)}}function I(k,C){k.getRGB($Z,G$(J)),Z.buffers.color.setClear($Z.r,$Z.g,$Z.b,C,Y)}function M(){if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(W!==void 0)W.geometry.dispose(),W.material.dispose(),W=void 0;if(V=new WeakMap,R!==null)R.dispose(),R=null}return{getClearColor:function(){return H},setClearColor:function(k,C=1){H.set(k),U=C,I(H,U)},getClearAlpha:function(){return U},setClearAlpha:function(k){U=k,I(H,U)},render:N,addToRenderList:q,dispose:M}}function aE(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},$=D(null),Y=$,H=!1;function U(z,f,T,S,g){let y=!1,A=F(z,S,T,f);if(Y!==A)Y=A,X(Y.object);if(y=V(z,S,T,g),y)R(z,S,T,g);if(g!==null)Q.update(g,J.ELEMENT_ARRAY_BUFFER);if(y||H){if(H=!1,M(z,f,T,S),g!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(g).buffer)}}function W(){return J.createVertexArray()}function X(z){return J.bindVertexArray(z)}function G(z){return J.deleteVertexArray(z)}function F(z,f,T,S){let g=S.wireframe===!0,y=K[f.id];if(y===void 0)y={},K[f.id]=y;let A=z.isInstancedMesh===!0?z.id:0,h=y[A];if(h===void 0)h={},y[A]=h;let v=h[T.id];if(v===void 0)v={},h[T.id]=v;let x=v[g];if(x===void 0)x=D(W()),v[g]=x;return x}function D(z){let f=[],T=[],S=[];for(let g=0;g<Z;g++)f[g]=0,T[g]=0,S[g]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:f,enabledAttributes:T,attributeDivisors:S,object:z,attributes:{},index:null}}function V(z,f,T,S){let g=Y.attributes,y=f.attributes,A=0,h=T.getAttributes();for(let v in h)if(h[v].location>=0){let d=g[v],c=y[v];if(c===void 0){if(v==="instanceMatrix"&&z.instanceMatrix)c=z.instanceMatrix;if(v==="instanceColor"&&z.instanceColor)c=z.instanceColor}if(d===void 0)return!0;if(d.attribute!==c)return!0;if(c&&d.data!==c.data)return!0;A++}if(Y.attributesNum!==A)return!0;if(Y.index!==S)return!0;return!1}function R(z,f,T,S){let g={},y=f.attributes,A=0,h=T.getAttributes();for(let v in h)if(h[v].location>=0){let d=y[v];if(d===void 0){if(v==="instanceMatrix"&&z.instanceMatrix)d=z.instanceMatrix;if(v==="instanceColor"&&z.instanceColor)d=z.instanceColor}let c={};if(c.attribute=d,d&&d.data)c.data=d.data;g[v]=c,A++}Y.attributes=g,Y.attributesNum=A,Y.index=S}function L(){let z=Y.newAttributes;for(let f=0,T=z.length;f<T;f++)z[f]=0}function E(z){N(z,0)}function N(z,f){let{newAttributes:T,enabledAttributes:S,attributeDivisors:g}=Y;if(T[z]=1,S[z]===0)J.enableVertexAttribArray(z),S[z]=1;if(g[z]!==f)J.vertexAttribDivisor(z,f),g[z]=f}function q(){let{newAttributes:z,enabledAttributes:f}=Y;for(let T=0,S=f.length;T<S;T++)if(f[T]!==z[T])J.disableVertexAttribArray(T),f[T]=0}function I(z,f,T,S,g,y,A){if(A===!0)J.vertexAttribIPointer(z,f,T,g,y);else J.vertexAttribPointer(z,f,T,S,g,y)}function M(z,f,T,S){L();let g=S.attributes,y=T.getAttributes(),A=f.defaultAttributeValues;for(let h in y){let v=y[h];if(v.location>=0){let x=g[h];if(x===void 0){if(h==="instanceMatrix"&&z.instanceMatrix)x=z.instanceMatrix;if(h==="instanceColor"&&z.instanceColor)x=z.instanceColor}if(x!==void 0){let{normalized:d,itemSize:c}=x,p=Q.get(x);if(p===void 0)continue;let{buffer:Q0,type:r,bytesPerElement:o}=p,Z0=r===J.INT||r===J.UNSIGNED_INT||x.gpuType===DK;if(x.isInterleavedBufferAttribute){let X0=x.data,b0=X0.isInterleavedBuffer===!0?X0.stride:X0.itemSize,N0=x.offset;if(X0.isInstancedInterleavedBuffer||X0.isInstancedBufferAttribute){for(let L0=0;L0<v.locationSize;L0++)N(v.location+L0,X0.meshPerAttribute);if(z.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=X0.meshPerAttribute*X0.count}else for(let L0=0;L0<v.locationSize;L0++)E(v.location+L0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let L0=0;L0<v.locationSize;L0++)I(v.location+L0,c/v.locationSize,r,d,b0*o,(N0+c/v.locationSize*L0)*o,Z0)}else{if(x.isInstancedBufferAttribute){for(let X0=0;X0<v.locationSize;X0++)N(v.location+X0,x.meshPerAttribute);if(z.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=x.meshPerAttribute*x.count}else for(let X0=0;X0<v.locationSize;X0++)E(v.location+X0);J.bindBuffer(J.ARRAY_BUFFER,Q0);for(let X0=0;X0<v.locationSize;X0++)I(v.location+X0,c/v.locationSize,r,d,c*o,c/v.locationSize*X0*o,Z0)}}else if(A!==void 0){let d=A[h];if(d!==void 0)switch(d.length){case 2:J.vertexAttrib2fv(v.location,d);break;case 3:J.vertexAttrib3fv(v.location,d);break;case 4:J.vertexAttrib4fv(v.location,d);break;default:J.vertexAttrib1fv(v.location,d)}}}}q()}function k(){_();for(let z in K){let f=K[z];for(let T in f){let S=f[T];for(let g in S){let y=S[g];for(let A in y)G(y[A].object),delete y[A];delete S[g]}}delete K[z]}}function C(z){if(K[z.id]===void 0)return;let f=K[z.id];for(let T in f){let S=f[T];for(let g in S){let y=S[g];for(let A in y)G(y[A].object),delete y[A];delete S[g]}}delete K[z.id]}function O(z){for(let f in K){let T=K[f];for(let S in T){let g=T[S];if(g[z.id]===void 0)continue;let y=g[z.id];for(let A in y)G(y[A].object),delete y[A];delete g[z.id]}}}function B(z){for(let f in K){let T=K[f],S=z.isInstancedMesh===!0?z.id:0,g=T[S];if(g===void 0)continue;for(let y in g){let A=g[y];for(let h in A)G(A[h].object),delete A[h];delete g[y]}if(delete T[S],Object.keys(T).length===0)delete K[f]}}function _(){if(j(),H=!0,Y===$)return;Y=$,X(Y.object)}function j(){$.geometry=null,$.program=null,$.wireframe=!1}return{setup:U,reset:_,resetDefaultState:j,dispose:k,releaseStatesOfGeometry:C,releaseStatesOfObject:B,releaseStatesOfProgram:O,initAttributes:L,enableAttribute:E,disableUnusedAttributes:q}}function rE(J,Q,Z){let K;function $(W){K=W}function Y(W,X){J.drawArrays(K,W,X),Z.update(X,K,1)}function H(W,X,G){if(G===0)return;J.drawArraysInstanced(K,W,X,G),Z.update(X,K,G)}function U(W,X,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,W,0,X,0,G);let D=0;for(let V=0;V<G;V++)D+=X[V];Z.update(D,K,1)}this.setMode=$,this.render=Y,this.renderInstances=H,this.renderMultiDraw=U}function tE(J,Q,Z,K){let $;function Y(){if($!==void 0)return $;if(Q.has("EXT_texture_filter_anisotropic")===!0){let O=Q.get("EXT_texture_filter_anisotropic");$=J.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else $=0;return $}function H(O){if(O!==I8&&K.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(O){let B=O===T8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(O!==N8&&O!==P8&&!B&&K.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function W(O){if(O==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";O="mediump"}if(O==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=Z.precision!==void 0?Z.precision:"highp",G=W(X);if(G!==X)H6("WebGLRenderer:",X,"not supported, using",G,"instead."),X=G;let F=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),D=Z.logarithmicDepthBuffer===!0&&F===!1;if(Z.reversedDepthBuffer===!0&&F===!1)H6("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Z.logarithmicDepthBuffer===!0&&F===!0)H6("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let V=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),N=J.getParameter(J.MAX_VERTEX_ATTRIBS),q=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),I=J.getParameter(J.MAX_VARYING_VECTORS),M=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),k=J.getParameter(J.MAX_SAMPLES),C=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:W,textureFormatReadable:H,textureTypeReadable:U,precision:X,logarithmicDepthBuffer:D,reversedDepthBuffer:F,maxTextures:V,maxVertexTextures:R,maxTextureSize:L,maxCubemapSize:E,maxAttributes:N,maxVertexUniforms:q,maxVaryings:I,maxFragmentUniforms:M,maxSamples:k,samples:C}}function eE(J){let Q=this,Z=null,K=0,$=!1,Y=!1,H=new a8,U=new N6,W={value:null,needsUpdate:!1};this.uniform=W,this.numPlanes=0,this.numIntersection=0,this.init=function(F,D){let V=F.length!==0||D||K!==0||$;return $=D,K=F.length,V},this.beginShadows=function(){Y=!0,G(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(F,D){Z=G(F,D,0)},this.setState=function(F,D,V){let{clippingPlanes:R,clipIntersection:L,clipShadows:E}=F,N=J.get(F);if(!$||R===null||R.length===0||Y&&!E)if(Y)G(null);else X();else{let q=Y?0:K,I=q*4,M=N.clippingState||null;W.value=M,M=G(R,D,I,V);for(let k=0;k!==I;++k)M[k]=Z[k];N.clippingState=M,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=q}};function X(){if(W.value!==Z)W.value=Z,W.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function G(F,D,V,R){let L=F!==null?F.length:0,E=null;if(L!==0){if(E=W.value,R!==!0||E===null){let N=V+L*4,q=D.matrixWorldInverse;if(U.getNormalMatrix(q),E===null||E.length<N)E=new Float32Array(N);for(let I=0,M=V;I!==L;++I,M+=4)H.copy(F[I]).applyMatrix4(q,U),H.normal.toArray(E,M),E[M+3]=H.constant}W.value=E,W.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,E}}var FH=256,JN=3,QN=20,fH=256,yH=16,ZN=3,KN=new s,$N=new i0;class nJ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new j$(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,Z=0.1,K=100,$={}){let{size:Y=256,position:H=KN}=$,U=this._renderer;this._setSize(Y);let W=this._allocateTarget(),X=this._getSourceTarget(!0);if(Q>0)X.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:F,autoClearDepth:D,autoClearStencil:V}=U,R=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,R===null)J.background=U.getClearColor($N);let L=new f7(Z,K,X);if(L.position.copy(H),L.update(U,J),U.autoClear=G,U.autoClearColor=F,U.autoClearDepth=D,U.autoClearStencil=V,J.background=R,Q>0)X.texture.mipmapsAutoUpdate=!0,this._blur(W,Q);return this._applyPMREM(W),W}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(FH,cQ(J))}_fromTexture(J,Q){if(J.mapping===i9||J.mapping===S9)this._setSize(J.image.length===0?FH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let Z=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM(Z),Z}_allocateTarget(){let J=this._cubeSize,Q=HZ(J,!1,!1),Z=Math.log2(J)-JN;for(let K=0;K<=Z;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,Z=this._sourceTarget;if(Z===null||Z.width!==Q||J&&Z.depthBuffer===!1){if(Z!==null)Z.dispose();this._sourceTarget=HZ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=YN(),this._integrationMaterial=HN();let Q=this._cubeSize,Z=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let $=this._integrationMaterial.uniforms;$.envMap.value=this._sourceTarget.texture,$.sourceLod.value=Math.log2(Q/yH);for(let Y=0;Y<=Z;Y++){let H=nJ.lodToRoughness(Y,Z);if(Y>Z-ZN)$.roughness.value=H,this._cubeMapGenerator.render(J,Y,this._integrationMaterial);else{let U=H>0?Math.log2(Q)+0.5*Math.log2(6/(fH*Math.pow(H,4)))+0.5:0;K.roughness.value=H,K.lodBias.value=U,this._cubeMapGenerator.render(J,Y,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=UN();let Z=this._blurMaterial,K=Z.uniforms,$=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=$.texture,this._cubeMapGenerator.render(J,0,Z),K.envMap.value=J.texture,this._cubeMapGenerator.render($,0,Z)}}function YN(){return sJ("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fH}u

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
	`)}function HN(){return sJ("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yH}},`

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
	`)}function UN(){return sJ("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${QN}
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
	`)}function XN(J){let Q=new WeakMap,Z=new WeakMap,K=null;function $(D,V=!1){if(D===null||D===void 0)return null;if(V)return H(D);return Y(D)}function Y(D){if(D&&D.isTexture){let V=D.mapping;if(V===M7||V===_7)if(Q.has(D)){let R=Q.get(D).texture;return U(R,D.mapping)}else{let R=D.image;if(R&&R.height>0){let L=new UZ(R.height);return L.fromEquirectangularTexture(J,D),Q.set(D,L),D.addEventListener("dispose",X),U(L.texture,D.mapping)}else return null}}return D}function H(D){if(D&&D.isTexture&&D.isPMREMTexture!==!0){let V=D.mapping,R=V===M7||V===_7,L=V===i9||V===S9;if(R||L){let E=Z.get(D),N=E!==void 0?E.texture.pmremVersion:0;if(D.isRenderTargetTexture&&D.pmremVersion!==N){if(K===null)K=new nJ(J);return E=R?K.fromEquirectangular(D,E):K.fromCubemap(D,E),E.texture.pmremVersion=D.pmremVersion,Z.set(D,E),E.texture}else if(E!==void 0)return E.texture;else{let q=D.image;if(R&&q&&q.height>0||L&&q&&W(q)){if(K===null)K=new nJ(J);return E=R?K.fromEquirectangular(D):K.fromCubemap(D),E.texture.pmremVersion=D.pmremVersion,Z.set(D,E),D.addEventListener("dispose",G),E.texture}else return null}}}return D}function U(D,V){if(V===M7)D.mapping=i9;else if(V===_7)D.mapping=S9;return D}function W(D){let V=0,R=6;for(let L=0;L<R;L++)if(D[L]!==void 0)V++;return V===R}function X(D){let V=D.target;V.removeEventListener("dispose",X);let R=Q.get(V);if(R!==void 0)Q.delete(V),R.dispose()}function G(D){let V=D.target;V.removeEventListener("dispose",G);let R=Z.get(V);if(R!==void 0)Z.delete(V),R.dispose()}function F(){if(Q=new WeakMap,Z=new WeakMap,K!==null)K.dispose(),K=null}return{get:$,dispose:F}}function WN(J){let Q={};function Z(K){if(Q[K]!==void 0)return Q[K];let $=J.getExtension(K);return Q[K]=$,$}return{has:function(K){return Z(K)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(K){let $=Z(K);if($===null)C8("WebGLRenderer: "+K+" extension not supported.");return $}}}function GN(J,Q,Z,K){let $={},Y=new WeakMap,H=new FinalizationRegistry((R)=>delete $[R]);function U(R){W(R.target)}function W(R){if(R.index!==null)Q.remove(R.index);for(let E in R.attributes)Q.remove(R.attributes[E]);R.removeEventListener("dispose",U),delete $[R.id],H.unregister(R);let L=Y.get(R);if(L)Q.remove(L),Y.delete(R);if(K.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0)delete R._maxInstanceCount;Z.memory.geometries--}function X(R,L){if($[L.id]!==void 0)return L;return L.addEventListener("dispose",U),$[L.id]=new WeakRef(L),H.register(L,L.id,L),Z.memory.geometries++,L}function G(R){let L=R.attributes;for(let E in L)Q.update(L[E],J.ARRAY_BUFFER)}function F(R){let L=R.index,E=R.attributes.position,N=0;if(E===void 0)return;let q=L!==null?L.count:E.count-1,M=new(E.count>=65535?lJ:mJ)(Math.ceil(q/3)*6,1),k=M.array;if(L!==null){let O=L.array;N=L.version;for(let B=0,_=0;B<q;B+=3){let j=O[B+0],z=O[B+1],f=O[B+2];k[_++]=j,k[_++]=z,k[_++]=z,k[_++]=f,k[_++]=f,k[_++]=j}}else{N=E.version;for(let O=0,B=0;O<q;O+=3){let _=O+0,j=O+1,z=O+2;k[B++]=_,k[B++]=j,k[B++]=j,k[B++]=z,k[B++]=z,k[B++]=_}}M.version=N;let C=Y.get(R);if(C)Q.remove(C);Y.set(R,M)}function D(R){let L=Y.get(R);if(L){let E=R.index;if(E!==null){if(L.version<E.version)F(R)}}else F(R);return Y.get(R)}function V(){for(let R in $){let L=$[R].deref();if(L!==void 0)W(L)}}return{get:X,update:G,getWireframeAttribute:D,dispose:V}}function EN(J,Q,Z){let K;function $(F){K=F}let Y,H;function U(F){Y=F.type,H=F.bytesPerElement}function W(F,D){J.drawElements(K,D,Y,F*H),Z.update(D,K,1)}function X(F,D,V){if(V===0)return;J.drawElementsInstanced(K,D,Y,F*H,V),Z.update(D,K,V)}function G(F,D,V){if(V===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,D,0,Y,F,0,V);let L=0;for(let E=0;E<V;E++)L+=D[E];Z.update(L,K,1)}this.setMode=$,this.setIndex=U,this.render=W,this.renderInstances=X,this.renderMultiDraw=G}function NN(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function K(Y,H,U){switch(Z.calls++,H){case J.TRIANGLES:Z.triangles+=U*(Y/3);break;case J.LINES:Z.lines+=U*(Y/2);break;case J.LINE_STRIP:Z.lines+=U*(Y-1);break;case J.LINE_LOOP:Z.lines+=U*Y;break;case J.POINTS:Z.points+=U*Y;break;default:Y6("WebGLInfo: Unknown draw mode:",H);break}}function $(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:$,update:K}}function FN(J,Q,Z){let K=new WeakMap,$=new k6;function Y(H,U,W){let X=H.morphTargetInfluences,G=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,F=G!==void 0?G.length:0,D=K.get(U);if(D===void 0||D.count!==F){let _=function(){O.dispose(),K.delete(U),U.removeEventListener("dispose",_)};if(D!==void 0)D.texture.dispose();let V=U.morphAttributes.position!==void 0,R=U.morphAttributes.normal!==void 0,L=U.morphAttributes.color!==void 0,E=U.morphAttributes.position||[],N=U.morphAttributes.normal||[],q=U.morphAttributes.color||[],I=0;if(V===!0)I=1;if(R===!0)I=2;if(L===!0)I=3;let M=U.attributes.position.count*I,k=1;if(M>Q.maxTextureSize)k=Math.ceil(M/Q.maxTextureSize),M=Q.maxTextureSize;let C=new Float32Array(M*k*4*F),O=new pJ(C,M,k,F);O.type=P8,O.needsUpdate=!0;let B=I*4;for(let j=0;j<F;j++){let z=E[j],f=N[j],T=q[j],S=M*k*4*j;for(let g=0;g<z.count;g++){let y=g*B;if(V===!0)$.fromBufferAttribute(z,g),C[S+y+0]=$.x,C[S+y+1]=$.y,C[S+y+2]=$.z,C[S+y+3]=0;if(R===!0)$.fromBufferAttribute(f,g),C[S+y+4]=$.x,C[S+y+5]=$.y,C[S+y+6]=$.z,C[S+y+7]=0;if(L===!0)$.fromBufferAttribute(T,g),C[S+y+8]=$.x,C[S+y+9]=$.y,C[S+y+10]=$.z,C[S+y+11]=T.itemSize===4?$.w:1}}D={count:F,texture:O,size:new r0(M,k)},K.set(U,D),U.addEventListener("dispose",_)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)W.getUniforms().setValue(J,"morphTexture",H.morphTexture,Z);else{let V=0;for(let L=0;L<X.length;L++)V+=X[L];let R=U.morphTargetsRelative?1:1-V;W.getUniforms().setValue(J,"morphTargetBaseInfluence",R),W.getUniforms().setValue(J,"morphTargetInfluences",X)}W.getUniforms().setValue(J,"morphTargetsTexture",D.texture,Z),W.getUniforms().setValue(J,"morphTargetsTextureSize",D.size)}return{update:Y}}function ON(J,Q,Z,K,$){let Y=new WeakMap;function H(X){let G=$.render.frame,F=X.geometry,D=Q.get(X,F);if(Y.get(D)!==G)Q.update(D),Y.set(D,G);if(X.isInstancedMesh){if(X.hasEventListener("dispose",W)===!1)X.addEventListener("dispose",W);if(Y.get(X)!==G){if(Z.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)Z.update(X.instanceColor,J.ARRAY_BUFFER);Y.set(X,G)}}if(X.isSkinnedMesh){let V=X.skeleton;if(Y.get(V)!==G)V.update(),Y.set(V,G)}return D}function U(){Y=new WeakMap}function W(X){let G=X.target;if(G.removeEventListener("dispose",W),K.releaseStatesOfObject(G),Z.remove(G.instanceMatrix),G.instanceColor!==null)Z.remove(G.instanceColor)}return{update:H,dispose:U}}var DN={[UK]:"LINEAR_TONE_MAPPING",[XK]:"REINHARD_TONE_MAPPING",[WK]:"CINEON_TONE_MAPPING",[GK]:"ACES_FILMIC_TONE_MAPPING",[NK]:"AGX_TONE_MAPPING",[FK]:"NEUTRAL_TONE_MAPPING",[EK]:"CUSTOM_TONE_MAPPING"};function RN(J,Q,Z,K,$,Y){let H=new F8(Q,Z,{type:J,depthBuffer:$,stencilBuffer:Y,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,W=null,X=null,G=new z6;G.setAttribute("position",new U6([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new U6([0,2,0,0,2,0],2));let F=new E$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),D=new G6(G,F),V=new cJ(-1,1,1,-1,0,1),R=null,L=null,E=!1,N,q=null,I=[],M=!1,k=performance.now();this.setSize=function(C,O){if(H.setSize(C,O),U!==null)U.setSize(C,O);if(W!==null)W.setSize(C,O);for(let B=0;B<I.length;B++){let _=I[B];if(_.setSize)_.setSize(C,O)}},this.setEffects=function(C){I=C,M=I.length>0&&I[0].isRenderPass===!0;let{width:O,height:B}=H;if(I.length>0&&U===null)U=new F8(O,B,{type:T8,depthBuffer:!1,stencilBuffer:!1}),W=new F8(O,B,{type:T8,depthBuffer:!1,stencilBuffer:!1});let _=$===!0&&I.some((j)=>j.needsDepthTexture===!0);if(_!==(H.depthTexture!==null)){if(_===!0&&X===null){if(X=new J9(O,B),Y===!0)X.format=O9,X.type=a9}H.dispose(),H.depthTexture=_?X:null,H.resolveDepthBuffer=_,H.storeMultisampledDepthBuffer=_}for(let j=0;j<I.length;j++){let z=I[j];if(z.setSize)z.setSize(O,B);if(_&&z.needsDepthTexture===!0&&z.setDepthTexture)z.setDepthTexture(X)}},this.begin=function(C,O){if(E)return!1;if(C.toneMapping===k8&&I.length===0)return!1;if(q=O,O!==null){let{width:B,height:_}=O;if(H.width!==B||H.height!==_)this.setSize(B,_)}if(M===!1)C.setRenderTarget(H);return N=C.toneMapping,C.toneMapping=k8,!0},this.hasRenderPass=function(){return M},this.end=function(C){C.toneMapping=N,E=!0;let O=performance.now(),B=(O-k)/1000;k=O;let _=H,j=U;for(let z=0;z<I.length;z++){let f=I[z];if(f.enabled===!1)continue;if(f.render(C,j,_,B),f.needsSwap!==!1)_=j,j=j===U?W:U}if(R!==C.outputColorSpace||L!==C.toneMapping){if(R=C.outputColorSpace,L=C.toneMapping,F.defines={},I6.getTransfer(R)===j6)F.defines.SRGB_TRANSFER="";let z=DN[L];if(z)F.defines[z]="";F.needsUpdate=!0}F.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(q),C.render(D,V),q=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){if(H.dispose(),U!==null)U.dispose();if(W!==null)W.dispose();if(X!==null)X.dispose();G.dispose(),F.dispose()}}var hH=new s6,bH=new J9(1,1),xH=new oQ(1),gH=new pJ,pH=new X$,mH=new iQ,OH=[],DH=[],RH=new Float32Array(16),VH=new Float32Array(9),qH=new Float32Array(4);function iJ(J,Q,Z){let K=J[0];if(K<=0||K>0)return J;let $=Q*Z,Y=OH[$];if(Y===void 0)Y=new Float32Array($),OH[$]=Y;if(Q!==0){K.toArray(Y,0);for(let H=1,U=0;H!==Q;++H)U+=Z,J[H].toArray(Y,U)}return Y}function i6(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,K=J.length;Z<K;Z++)if(J[Z]!==Q[Z])return!1;return!0}function o6(J,Q){for(let Z=0,K=Q.length;Z<K;Z++)J[Z]=Q[Z]}function XZ(J,Q){let Z=DH[Q];if(Z===void 0)Z=new Int32Array(Q),DH[Q]=Z;for(let K=0;K!==Q;++K)Z[K]=J.allocateTextureUnit();return Z}function VN(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function qN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(i6(Z,Q))return;J.uniform2fv(this.addr,Q),o6(Z,Q)}}function BN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(i6(Z,Q))return;J.uniform3fv(this.addr,Q),o6(Z,Q)}}function IN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(i6(Z,Q))return;J.uniform4fv(this.addr,Q),o6(Z,Q)}}function LN(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(i6(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),o6(Z,Q)}else{if(i6(Z,K))return;qH.set(K),J.uniformMatrix2fv(this.addr,!1,qH),o6(Z,K)}}function MN(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(i6(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),o6(Z,Q)}else{if(i6(Z,K))return;VH.set(K),J.uniformMatrix3fv(this.addr,!1,VH),o6(Z,K)}}function _N(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(i6(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),o6(Z,Q)}else{if(i6(Z,K))return;RH.set(K),J.uniformMatrix4fv(this.addr,!1,RH),o6(Z,K)}}function AN(J,Q){let Z=this.cache;if(Q=Number(Q),Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function CN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(i6(Z,Q))return;J.uniform2iv(this.addr,Q),o6(Z,Q)}}function kN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(i6(Z,Q))return;J.uniform3iv(this.addr,Q),o6(Z,Q)}}function PN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(i6(Z,Q))return;J.uniform4iv(this.addr,Q),o6(Z,Q)}}function TN(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function wN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(i6(Z,Q))return;J.uniform2uiv(this.addr,Q),o6(Z,Q)}}function zN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(i6(Z,Q))return;J.uniform3uiv(this.addr,Q),o6(Z,Q)}}function SN(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(i6(Z,Q))return;J.uniform4uiv(this.addr,Q),o6(Z,Q)}}function WZ(J){if(J.version===0)J.compareFunction=Q$,J.needsUpdate=!0;return J}function jN(J,Q,Z){let K=this.cache,$=Z.allocateTextureUnit();if(K[0]!==$)J.uniform1i(this.addr,$),K[0]=$;let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=WZ(bH);else Y=hH;Z.setTexture2D(Q||Y,$)}function vN(J,Q,Z){let K=this.cache,$=Z.allocateTextureUnit();if(K[0]!==$)J.uniform1i(this.addr,$),K[0]=$;Z.setTexture3D(Q||pH,$)}function fN(J,Q,Z){let K=this.cache,$=Z.allocateTextureUnit();if(K[0]!==$)J.uniform1i(this.addr,$),K[0]=$;let Y;if(this.type===J.SAMPLER_CUBE_SHADOW)Y=WZ(xH);else Y=mH;Z.setTextureCube(Q||Y,$)}function yN(J,Q,Z){let K=this.cache,$=Z.allocateTextureUnit();if(K[0]!==$)J.uniform1i(this.addr,$),K[0]=$;Z.setTexture2DArray(Q||gH,$)}function hN(J){switch(J){case 5126:return VN;case 35664:return qN;case 35665:return BN;case 35666:return IN;case 35674:return LN;case 35675:return MN;case 35676:return _N;case 5124:case 35670:return AN;case 35667:case 35671:return CN;case 35668:case 35672:return kN;case 35669:case 35673:return PN;case 5125:return TN;case 36294:return wN;case 36295:return zN;case 36296:return SN;case 35678:case 36198:case 36298:case 36306:case 35682:return jN;case 35679:case 36299:case 36307:return vN;case 35680:case 36300:case 36308:case 36293:return fN;case 36289:case 36303:case 36311:case 36292:return yN}}function bN(J,Q){J.uniform1fv(this.addr,Q)}function xN(J,Q){let Z=iJ(Q,this.size,2);J.uniform2fv(this.addr,Z)}function gN(J,Q){let Z=iJ(Q,this.size,3);J.uniform3fv(this.addr,Z)}function pN(J,Q){let Z=iJ(Q,this.size,4);J.uniform4fv(this.addr,Z)}function mN(J,Q){let Z=iJ(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function lN(J,Q){let Z=iJ(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function dN(J,Q){let Z=iJ(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function uN(J,Q){J.uniform1iv(this.addr,Q)}function cN(J,Q){J.uniform2iv(this.addr,Q)}function nN(J,Q){J.uniform3iv(this.addr,Q)}function sN(J,Q){J.uniform4iv(this.addr,Q)}function iN(J,Q){J.uniform1uiv(this.addr,Q)}function oN(J,Q){J.uniform2uiv(this.addr,Q)}function aN(J,Q){J.uniform3uiv(this.addr,Q)}function rN(J,Q){J.uniform4uiv(this.addr,Q)}function tN(J,Q,Z){let K=this.cache,$=Q.length,Y=XZ(Z,$);if(!i6(K,Y))J.uniform1iv(this.addr,Y),o6(K,Y);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=WZ(bH);else H=hH;for(let U=0;U!==$;++U)Z.setTexture2D(Q[U]||H,Y[U])}function eN(J,Q,Z){let K=this.cache,$=Q.length,Y=XZ(Z,$);if(!i6(K,Y))J.uniform1iv(this.addr,Y),o6(K,Y);for(let H=0;H!==$;++H)Z.setTexture3D(Q[H]||pH,Y[H])}function JF(J,Q,Z){let K=this.cache,$=Q.length,Y=XZ(Z,$);if(!i6(K,Y))J.uniform1iv(this.addr,Y),o6(K,Y);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=WZ(xH);else H=mH;for(let U=0;U!==$;++U)Z.setTextureCube(Q[U]||H,Y[U])}function QF(J,Q,Z){let K=this.cache,$=Q.length,Y=XZ(Z,$);if(!i6(K,Y))J.uniform1iv(this.addr,Y),o6(K,Y);for(let H=0;H!==$;++H)Z.setTexture2DArray(Q[H]||gH,Y[H])}function ZF(J){switch(J){case 5126:return bN;case 35664:return xN;case 35665:return gN;case 35666:return pN;case 35674:return mN;case 35675:return lN;case 35676:return dN;case 5124:case 35670:return uN;case 35667:case 35671:return cN;case 35668:case 35672:return nN;case 35669:case 35673:return sN;case 5125:return iN;case 36294:return oN;case 36295:return aN;case 36296:return rN;case 35678:case 36198:case 36298:case 36306:case 35682:return tN;case 35679:case 36299:case 36307:return eN;case 35680:case 36300:case 36308:case 36293:return JF;case 36289:case 36303:case 36311:case 36292:return QF}}class lH{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=hN(Q.type)}}class dH{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=ZF(Q.type)}}class uH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let K=this.seq;for(let $=0,Y=K.length;$!==Y;++$){let H=K[$];H.setValue(J,Q[H.id],Z)}}}var w$=/(\w+)(\])?(\[|\.)?/g;function BH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function KF(J,Q,Z){let K=J.name,$=K.length;w$.lastIndex=0;while(!0){let Y=w$.exec(K),H=w$.lastIndex,U=Y[1],W=Y[2]==="]",X=Y[3];if(W)U=U|0;if(X===void 0||X==="["&&H+2===$){BH(Z,X===void 0?new lH(U,J,Q):new dH(U,J,Q));break}else{let F=Z.map[U];if(F===void 0)F=new uH(U),BH(Z,F);Z=F}}}class b7{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let Y=0;Y<Z;++Y){let H=J.getActiveUniform(Q,Y),U=J.getUniformLocation(Q,H.name);KF(H,U,this)}let K=[],$=[];for(let Y of this.seq)if(Y.type===J.SAMPLER_2D_SHADOW||Y.type===J.SAMPLER_CUBE_SHADOW||Y.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(Y);else $.push(Y);if(K.length>0)this.seq=K.concat($)}setValue(J,Q,Z,K){let $=this.map[Q];if($!==void 0)$.setValue(J,Z,K)}setOptional(J,Q,Z){let K=Q[Z];if(K!==void 0)this.setValue(J,Z,K)}static upload(J,Q,Z,K){for(let $=0,Y=Q.length;$!==Y;++$){let H=Q[$],U=Z[H.id];if(U.needsUpdate!==!1)H.setValue(J,U.value,K)}}static seqWithValue(J,Q){let Z=[];for(let K=0,$=J.length;K!==$;++K){let Y=J[K];if(Y.id in Q)Z.push(Y)}return Z}}function IH(J,Q,Z){let K=J.createShader(Q);return J.shaderSource(K,Z),J.compileShader(K),K}var $F=37297,YF=0;function HF(J,Q){let Z=J.split(`
`),K=[],$=Math.max(Q-6,0),Y=Math.min(Q+6,Z.length);for(let H=$;H<Y;H++){let U=H+1;K.push(`${U===Q?">":" "} ${U}: ${Z[H]}`)}return K.join(`
`)}var LH=new N6;function UF(J){I6._getMatrix(LH,I6.workingColorSpace,J);let Q=`mat3( ${LH.elements.map((Z)=>Z.toFixed(4))} )`;switch(I6.getTransfer(J)){case tK:return[Q,"LinearTransferOETF"];case j6:return[Q,"sRGBTransferOETF"];default:return H6("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function MH(J,Q,Z){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),Y=(J.getShaderInfoLog(Q)||"").trim();if(K&&Y==="")return"";let H=/ERROR: 0:(\d+)/.exec(Y);if(H){let U=parseInt(H[1]);return Z.toUpperCase()+`

`+Y+`

`+HF(J.getShaderSource(Q),U)}else return Y}function XF(J,Q){let Z=UF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( ${Z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WF={[UK]:"Linear",[XK]:"Reinhard",[WK]:"Cineon",[GK]:"ACESFilmic",[NK]:"AgX",[FK]:"Neutral",[EK]:"Custom"};function GF(J,Q){let Z=WF[Q];if(Z===void 0)return H6("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var YZ=new s;function EF(){I6.getLuminanceCoefficients(YZ);let J=YZ.x.toFixed(4),Q=YZ.y.toFixed(4),Z=YZ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function NF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(h7).join(`
`)}function FF(J){let Q=[];for(let Z in J){let K=J[Z];if(K===!1)continue;Q.push("#define "+Z+" "+K)}return Q.join(`
`)}function OF(J,Q){let Z={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let $=0;$<K;$++){let Y=J.getActiveAttrib(Q,$),H=Y.name,U=1;if(Y.type===J.FLOAT_MAT2)U=2;if(Y.type===J.FLOAT_MAT3)U=3;if(Y.type===J.FLOAT_MAT4)U=4;Z[H]={type:Y.type,location:J.getAttribLocation(Q,H),locationSize:U}}return Z}function h7(J){return J!==""}function _H(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function AH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var DF=/^[ \t]*#include +<([\w\d./]+)>/gm;function S$(J){return J.replace(DF,RF)}function RF(J,Q){let Z=O6[Q];if(Z===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return S$(Z)}var VF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function CH(J){return J.replace(VF,qF)}function qF(J,Q,Z,K){let $="";for(let Y=parseInt(Q);Y<parseInt(Z);Y++)$+=K.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return $}function kH(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var BF={[n9]:"SHADOWMAP_TYPE_PCF",[yJ]:"SHADOWMAP_TYPE_VSM"};function IF(J){return BF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var LF={[S9]:"ENVMAP_MODE_REFRACTION"};function MF(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return LF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _F={[S5]:"ENVMAP_BLENDING_MULTIPLY",[j5]:"ENVMAP_BLENDING_MIX",[v5]:"ENVMAP_BLENDING_ADD"};function AF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return _F[J.combine]||"ENVMAP_BLENDING_NONE"}function CF(J,Q,Z,K){let $=J.getContext(),Y=Z.defines,H=Z.vertexShader,U=Z.fragmentShader,W=IF(Z),X=Z.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=MF(Z),F=AF(Z),D=NF(Z),V=FF(Y),R=$.createProgram(),L,E,N=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V].filter(h7).join(`
`),L.length>0)L+=`
`;if(E=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V].filter(h7).join(`
`),E.length>0)E+=`
`}else L=[kH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+G:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Z.diffuseRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexNormals?"#define HAS_NORMAL":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+W:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(h7).join(`
`),E=[kH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,V,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+X:"",Z.envMap?"#define "+G:"",Z.envMap?"#define "+F:"",Z.envMapPMREM?"#define ENVMAP_MAX_LOD "+Z.envMapMaxLod+".0":"",Z.envMapPMREM?"#define ENVMAP_SIZE "+Z.envMapSize+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.retroreflection?"#define USE_RETROREFLECTION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas||Z.batchingColor?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+W:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==k8?"#define TONE_MAPPING":"",Z.toneMapping!==k8?O6.tonemapping_pars_fragment:"",Z.toneMapping!==k8?GF("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",O6.colorspace_pars_fragment,XF("linearToOutputTexel",Z.outputColorSpace),EF(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(h7).join(`
`);if(H=S$(H),H=_H(H,Z),H=AH(H,Z),U=S$(U),U=_H(U,Z),U=AH(U,Z),H=CH(H),U=CH(U),Z.isRawShaderMaterial!==!0)N=`#version 300 es
`,L=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,E=["#define varying in",Z.glslVersion===Z$?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===Z$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let q=N+L+H,I=N+E+U,M=IH($,$.VERTEX_SHADER,q),k=IH($,$.FRAGMENT_SHADER,I);if($.attachShader(R,M),$.attachShader(R,k),Z.index0AttributeName!==void 0)$.bindAttribLocation(R,0,Z.index0AttributeName);else if(Z.hasPositionAttribute===!0)$.bindAttribLocation(R,0,"position");$.linkProgram(R);function C(j){if(J.debug.checkShaderErrors){let z=$.getProgramInfoLog(R)||"",f=$.getShaderInfoLog(M)||"",T=$.getShaderInfoLog(k)||"",S=z.trim(),g=f.trim(),y=T.trim(),A=!0,h=!0;if($.getProgramParameter(R,$.LINK_STATUS)===!1)if(A=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError($,R,M,k);else{let v=MH($,M,"vertex"),x=MH($,k,"fragment");Y6("WebGLProgram: Shader Error "+$.getError()+" - VALIDATE_STATUS "+$.getProgramParameter(R,$.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+S+`
`+v+`
`+x)}else if(S!=="")H6("WebGLProgram: Program Info Log:",S);else if(g===""||y==="")h=!1;if(h)j.diagnostics={runnable:A,programLog:S,vertexShader:{log:g,prefix:L},fragmentShader:{log:y,prefix:E}}}$.deleteShader(M),$.deleteShader(k),O=new b7($,R),B=OF($,R)}let O;this.getUniforms=function(){if(O===void 0)C(this);return O};let B;this.getAttributes=function(){if(B===void 0)C(this);return B};let _=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=$.getProgramParameter(R,$F);return _},this.destroy=function(){K.releaseStatesOfProgram(this),$.deleteProgram(R),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=YF++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=M,this.fragmentShader=k,this}var kF=0;class cH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,Z){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new nH(J),Q.set(J,Z);return Z}}class nH{constructor(J){this.id=kF++,this.code=J,this.usedTimes=0}}function PF(J){return J===t9||J===dQ||J===uQ}function TF(J,Q,Z,K,$,Y){let H=new T7,U=new cH,W=new Set,X=[],G=new Map,F=K.logarithmicDepthBuffer,D={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function V(O){if(W.add(O),O===0)return"uv";return`uv${O}`}function R(O,B,_,j,z,f){let T=j.fog,S=z.geometry,g=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?j.environment:null,y=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,A=Q.get(O.envMap||g,y),h=D[O.type],v=K.precision;if(O.precision!==null){if(v=K.getMaxPrecision(O.precision),v!==O.precision)H6("WebGLProgram.getParameters:",O.precision,"not supported, using",v,"instead.")}let x=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,d=x!==void 0?x.length:0,c=0;if(S.morphAttributes.position!==void 0)c=1;if(S.morphAttributes.normal!==void 0)c=2;if(S.morphAttributes.color!==void 0)c=3;let p,Q0,r,o;if(h){let j0=K9[h];p=j0.vertexShader,Q0=j0.fragmentShader}else{p=O.vertexShader,Q0=O.fragmentShader;let j0=U.getVertexShaderStage(O),$6=U.getFragmentShaderStage(O);U.update(O,j0,$6),r=j0.id,o=$6.id}let Z0=J.getRenderTarget(),X0=J.state.buffers.depth.getReversed(),b0=z.isInstancedMesh===!0,N0=z.isBatchedMesh===!0,L0=!!O.map,n=!!O.matcap,Y0=!!A,O0=Y0&&A.isPMREMTexture===!0,$0=!!O.aoMap,F0=!!O.lightMap,_0=!!O.bumpMap&&O.wireframe===!1,k0=!!O.normalMap,z0=!!O.displacementMap,A0=!!O.emissiveMap,n0=!!O.metalnessMap,g0=!!O.roughnessMap,l=O.anisotropy>0,X6=O.clearcoat>0,w0=O.diffuseRoughness>0,o0=O.dispersion>0,B0=O.retroreflectivity>0,u0=O.iridescence>0,P0=O.sheen>0,t0=O.transmission>0,M6=l&&!!O.anisotropyMap,b=X6&&!!O.clearcoatMap,P=X6&&!!O.clearcoatNormalMap,i=X6&&!!O.clearcoatRoughnessMap,G0=w0&&!!O.diffuseRoughnessMap,W0=u0&&!!O.iridescenceMap,I0=u0&&!!O.iridescenceThicknessMap,q0=P0&&!!O.sheenColorMap,J0=P0&&!!O.sheenRoughnessMap,U0=!!O.specularMap,C0=!!O.specularColorMap,c0=!!O.specularIntensityMap,m=t0&&!!O.transmissionMap,H0=t0&&!!O.thicknessMap,E0=!!O.gradientMap,M0=!!O.alphaMap,D0=O.alphaTest>0,R0=!!O.alphaHash,S0=!!O.extensions,V0=k8;if(O.toneMapped){if(Z0===null||Z0.isXRRenderTarget===!0)V0=J.toneMapping}let K6=O0?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,p0={shaderID:h,shaderType:O.type,shaderName:O.name,vertexShader:p,fragmentShader:Q0,defines:O.defines,customVertexShaderID:r,customFragmentShaderID:o,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:v,batching:N0,batchingColor:N0&&z._colorsTexture!==null,instancing:b0,instancingColor:b0&&z.instanceColor!==null,instancingMorph:b0&&z.morphTexture!==null,outputColorSpace:Z0===null?J.outputColorSpace:Z0.isXRRenderTarget===!0?Z0.texture.colorSpace:I6.workingColorSpace,alphaToCoverage:!!O.alphaToCoverage,map:L0,matcap:n,envMap:Y0,envMapMode:Y0&&A.mapping,envMapPMREM:O0,envMapMaxLod:O0?K6.length-1:null,envMapSize:O0?K6[0].width:null,aoMap:$0,lightMap:F0,bumpMap:_0,normalMap:k0,displacementMap:z0,emissiveMap:A0,normalMapObjectSpace:k0&&O.normalMapType===l5,normalMapTangentSpace:k0&&O.normalMapType===aK,packedNormalMap:k0&&O.normalMapType===aK&&PF(O.normalMap.format),metalnessMap:n0,roughnessMap:g0,anisotropy:l,anisotropyMap:M6,clearcoat:X6,clearcoatMap:b,clearcoatNormalMap:P,clearcoatRoughnessMap:i,diffuseRoughness:w0,diffuseRoughnessMap:G0,dispersion:o0,retroreflection:B0,iridescence:u0,iridescenceMap:W0,iridescenceThicknessMap:I0,sheen:P0,sheenColorMap:q0,sheenRoughnessMap:J0,specularMap:U0,specularColorMap:C0,specularIntensityMap:c0,transmission:t0,transmissionMap:m,thicknessMap:H0,gradientMap:E0,opaque:O.transparent===!1&&O.blending===I7&&O.alphaToCoverage===!1,alphaMap:M0,alphaTest:D0,alphaHash:R0,combine:O.combine,mapUv:L0&&V(O.map.channel),aoMapUv:$0&&V(O.aoMap.channel),lightMapUv:F0&&V(O.lightMap.channel),bumpMapUv:_0&&V(O.bumpMap.channel),normalMapUv:k0&&V(O.normalMap.channel),displacementMapUv:z0&&V(O.displacementMap.channel),emissiveMapUv:A0&&V(O.emissiveMap.channel),metalnessMapUv:n0&&V(O.metalnessMap.channel),roughnessMapUv:g0&&V(O.roughnessMap.channel),anisotropyMapUv:M6&&V(O.anisotropyMap.channel),clearcoatMapUv:b&&V(O.clearcoatMap.channel),clearcoatNormalMapUv:P&&V(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:i&&V(O.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G0&&V(O.diffuseRoughnessMap.channel),iridescenceMapUv:W0&&V(O.iridescenceMap.channel),iridescenceThicknessMapUv:I0&&V(O.iridescenceThicknessMap.channel),sheenColorMapUv:q0&&V(O.sheenColorMap.channel),sheenRoughnessMapUv:J0&&V(O.sheenRoughnessMap.channel),specularMapUv:U0&&V(O.specularMap.channel),specularColorMapUv:C0&&V(O.specularColorMap.channel),specularIntensityMapUv:c0&&V(O.specularIntensityMap.channel),transmissionMapUv:m&&V(O.transmissionMap.channel),thicknessMapUv:H0&&V(O.thicknessMap.channel),alphaMapUv:M0&&V(O.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(k0||l),vertexNormals:!!S.attributes.normal,vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!S.attributes.uv&&(L0||M0),fog:!!T,useFog:O.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:O.wireframe===!1&&(O.flatShading===!0||S.attributes.normal===void 0&&k0===!1&&(O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isMeshPhysicalMaterial)),sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:F,reversedDepthBuffer:X0,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:d,morphTextureStride:c,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:f.filter((j0)=>j0.texture!==null).length,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:O.dithering,shadowMapEnabled:J.shadowMap.enabled&&_.length>0,shadowMapType:J.shadowMap.type,toneMapping:V0,decodeVideoTexture:L0&&O.map.isVideoTexture===!0&&I6.getTransfer(O.map.colorSpace)===j6,decodeVideoTextureEmissive:A0&&O.emissiveMap.isVideoTexture===!0&&I6.getTransfer(O.emissiveMap.colorSpace)===j6,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===g6,flipSided:O.side===U8,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:S0&&O.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(S0&&O.extensions.multiDraw===!0||N0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return p0.vertexUv1s=W.has(1),p0.vertexUv2s=W.has(2),p0.vertexUv3s=W.has(3),W.clear(),p0}function L(O){let B=[];if(O.shaderID)B.push(O.shaderID);else B.push(O.customVertexShaderID),B.push(O.customFragmentShaderID);if(O.defines!==void 0)for(let _ in O.defines)B.push(_),B.push(O.defines[_]);if(O.isRawShaderMaterial===!1)E(B,O),N(B,O);return B.push(O.customProgramCacheKey),B.join()}function E(O,B){O.push(B.precision),O.push(B.outputColorSpace),O.push(B.envMapMode),O.push(B.envMapPMREM),O.push(B.envMapMaxLod),O.push(B.envMapSize),O.push(B.mapUv),O.push(B.alphaMapUv),O.push(B.lightMapUv),O.push(B.aoMapUv),O.push(B.bumpMapUv),O.push(B.normalMapUv),O.push(B.displacementMapUv),O.push(B.emissiveMapUv),O.push(B.metalnessMapUv),O.push(B.roughnessMapUv),O.push(B.anisotropyMapUv),O.push(B.clearcoatMapUv),O.push(B.clearcoatNormalMapUv),O.push(B.clearcoatRoughnessMapUv),O.push(B.diffuseRoughnessMapUv),O.push(B.iridescenceMapUv),O.push(B.iridescenceThicknessMapUv),O.push(B.sheenColorMapUv),O.push(B.sheenRoughnessMapUv),O.push(B.specularMapUv),O.push(B.specularColorMapUv),O.push(B.specularIntensityMapUv),O.push(B.transmissionMapUv),O.push(B.thicknessMapUv),O.push(B.combine),O.push(B.fogExp2),O.push(B.sizeAttenuation),O.push(B.morphTargetsCount),O.push(B.numSunLights),O.push(B.numDirLights),O.push(B.numPointLights),O.push(B.numSpotLights),O.push(B.numSpotLightMaps),O.push(B.numHemiLights),O.push(B.numRectAreaLights),O.push(B.numSunLightShadows),O.push(B.numDirLightShadows),O.push(B.numPointLightShadows),O.push(B.numSpotLightShadows),O.push(B.numSpotLightShadowsWithMaps),O.push(B.numLightProbeGrids),O.push(B.shadowMapType),O.push(B.toneMapping),O.push(B.numClippingPlanes),O.push(B.numClipIntersection),O.push(B.depthPacking)}function N(O,B){if(H.disableAll(),B.instancing)H.enable(0);if(B.instancingColor)H.enable(1);if(B.instancingMorph)H.enable(2);if(B.matcap)H.enable(3);if(B.envMap)H.enable(4);if(B.normalMapObjectSpace)H.enable(5);if(B.normalMapTangentSpace)H.enable(6);if(B.clearcoat)H.enable(7);if(B.iridescence)H.enable(8);if(B.alphaTest)H.enable(9);if(B.vertexColors)H.enable(10);if(B.vertexAlphas)H.enable(11);if(B.vertexUv1s)H.enable(12);if(B.vertexUv2s)H.enable(13);if(B.vertexUv3s)H.enable(14);if(B.vertexTangents)H.enable(15);if(B.anisotropy)H.enable(16);if(B.alphaHash)H.enable(17);if(B.batching)H.enable(18);if(B.dispersion)H.enable(19);if(B.retroreflection)H.enable(24);if(B.diffuseRoughness)H.enable(25);if(B.batchingColor)H.enable(20);if(B.gradientMap)H.enable(21);if(B.packedNormalMap)H.enable(22);if(B.vertexNormals)H.enable(23);if(O.push(H.mask),H.disableAll(),B.fog)H.enable(0);if(B.useFog)H.enable(1);if(B.flatShading)H.enable(2);if(B.logarithmicDepthBuffer)H.enable(3);if(B.reversedDepthBuffer)H.enable(4);if(B.skinning)H.enable(5);if(B.morphTargets)H.enable(6);if(B.morphNormals)H.enable(7);if(B.morphColors)H.enable(8);if(B.premultipliedAlpha)H.enable(9);if(B.shadowMapEnabled)H.enable(10);if(B.doubleSided)H.enable(11);if(B.flipSided)H.enable(12);if(B.useDepthPacking)H.enable(13);if(B.dithering)H.enable(14);if(B.transmission)H.enable(15);if(B.sheen)H.enable(16);if(B.opaque)H.enable(17);if(B.pointsUvs)H.enable(18);if(B.decodeVideoTexture)H.enable(19);if(B.decodeVideoTextureEmissive)H.enable(20);if(B.alphaToCoverage)H.enable(21);if(B.numLightProbeGrids>0)H.enable(22);if(B.hasPositionAttribute)H.enable(23);O.push(H.mask)}function q(O){let B=D[O.type],_;if(B){let j=K9[B];_=$H.clone(j.uniforms)}else _=O.uniforms;return _}function I(O,B){let _=G.get(B);if(_!==void 0)++_.usedTimes;else _=new CF(J,B,O,$),X.push(_),G.set(B,_);return _}function M(O){if(--O.usedTimes===0){let B=X.indexOf(O);X[B]=X[X.length-1],X.pop(),G.delete(O.cacheKey),O.destroy()}}function k(O){U.remove(O)}function C(){U.dispose()}return{getParameters:R,getProgramCacheKey:L,getUniforms:q,acquireProgram:I,releaseProgram:M,releaseShaderCache:k,programs:X,dispose:C}}function wF(){let J=new WeakMap;function Q(H){return J.has(H)}function Z(H){let U=J.get(H);if(U===void 0)U={},J.set(H,U);return U}function K(H){J.delete(H)}function $(H,U,W){J.get(H)[U]=W}function Y(){J=new WeakMap}return{has:Q,get:Z,remove:K,update:$,dispose:Y}}function zF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function PH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function TH(){let J=[],Q=0,Z=[],K=[],$=[];function Y(){Q=0,Z.length=0,K.length=0,$.length=0}function H(D){let V=0;if(D.isInstancedMesh)V+=2;if(D.isSkinnedMesh)V+=1;return V}function U(D,V,R,L,E,N){let q=J[Q];if(q===void 0)q={id:D.id,object:D,geometry:V,material:R,materialVariant:H(D),groupOrder:L,renderOrder:D.renderOrder,z:E,group:N},J[Q]=q;else q.id=D.id,q.object=D,q.geometry=V,q.material=R,q.materialVariant=H(D),q.groupOrder=L,q.renderOrder=D.renderOrder,q.z=E,q.group=N;return Q++,q}function W(D,V,R,L,E,N,q){if(q.reversedDepth===!0)E=-E;let I=U(D,V,R,L,E,N);if(R.transmission>0)K.push(I);else if(R.transparent===!0)$.push(I);else Z.push(I)}function X(D,V,R,L,E,N){let q=U(D,V,R,L,E,N);if(R.transmission>0)K.unshift(q);else if(R.transparent===!0)$.unshift(q);else Z.unshift(q)}function G(D,V){if(Z.length>1)Z.sort(D||zF);if(K.length>1)K.sort(V||PH);if($.length>1)$.sort(V||PH)}function F(){for(let D=Q,V=J.length;D<V;D++){let R=J[D];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:Z,transmissive:K,transparent:$,init:Y,push:W,unshift:X,finish:F,sort:G}}function SF(){let J=new WeakMap;function Q(K,$){let Y=J.get(K),H;if(Y===void 0)H=new TH,J.set(K,[H]);else if($>=Y.length)H=new TH,Y.push(H);else H=Y[$];return H}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function jF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={direction:new s,color:new i0};break;case"SpotLight":Z={position:new s,direction:new s,color:new i0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new s,color:new i0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new s,skyColor:new i0,groundColor:new i0};break;case"RectAreaLight":Z={color:new i0,position:new s,halfWidth:new s,halfHeight:new s};break}return J[Q.id]=Z,Z}}}function vF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var fF=0;function yF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function hF(J){let Q=new jF,Z=vF(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},$=new s,Y=new C6,H=new C6;function U(X){let G=0,F=0,D=0,V=0,R=0,L=0,E=0,N=0,q=0,I=0,M=0,k=0,C=0,O=0,B=0,_=0;X.sort(yF);for(let z=0,f=X.length;z<f;z++){let T=X[z],S=T.color,g=T.intensity,y=T.distance,A=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===t9)A=T.shadow.map.texture;else A=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)G+=S.r*g,F+=S.g*g,D+=S.b*g;else if(T.isSunLight){let h=Q.get(T);if(h.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let v=T.shadow,x=Z.get(T);x.shadowIntensity=v.intensity,x.shadowBias=v.bias,x.shadowNormalBias=v.normalBias,x.shadowRadius=v.radius,x.shadowMapSize.copy(v.mapSize).multiply(v.getFrameExtents()),K.sunShadow[R]=x,K.sunShadowMap[R]=A;let d=v.getViewportCount();for(let c=0;c<d;c++)K.sunShadowMatrix[L+c]=v.getMatrix(c),K.sunShadowCascade[L+c]=v._cascadeData[c];L+=d,R++}K.sun[V]=h,V++}else if(T.isDirectionalLight){let h=Q.get(T);if(h.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let v=T.shadow,x=Z.get(T);x.shadowIntensity=v.intensity,x.shadowBias=v.bias,x.shadowNormalBias=v.normalBias,x.shadowRadius=v.radius,x.shadowMapSize=v.mapSize,K.directionalShadow[E]=x,K.directionalShadowMap[E]=A,K.directionalShadowMatrix[E]=T.shadow.matrix,k++}K.directional[E]=h,E++}else if(T.isSpotLight){let h=Q.get(T);h.position.setFromMatrixPosition(T.matrixWorld),h.color.copy(S).multiplyScalar(g),h.distance=y,h.coneCos=Math.cos(T.angle),h.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),h.decay=T.decay,K.spot[q]=h;let v=T.shadow;if(T.map){if(K.spotLightMap[B]=T.map,B++,v.updateMatrices(T),T.castShadow)_++}if(K.spotLightMatrix[q]=v.matrix,T.castShadow){let x=Z.get(T);x.shadowIntensity=v.intensity,x.shadowBias=v.bias,x.shadowNormalBias=v.normalBias,x.shadowRadius=v.radius,x.shadowMapSize=v.mapSize,K.spotShadow[q]=x,K.spotShadowMap[q]=A,O++}q++}else if(T.isRectAreaLight){let h=Q.get(T);h.color.copy(S).multiplyScalar(g),h.halfWidth.set(T.width*0.5,0,0),h.halfHeight.set(0,T.height*0.5,0),K.rectArea[I]=h,I++}else if(T.isPointLight){let h=Q.get(T);if(h.color.copy(T.color).multiplyScalar(T.intensity),h.distance=T.distance,h.decay=T.decay,T.castShadow){let v=T.shadow,x=Z.get(T);x.shadowIntensity=v.intensity,x.shadowBias=v.bias,x.shadowNormalBias=v.normalBias,x.shadowRadius=v.radius,x.shadowMapSize=v.mapSize,x.shadowCameraNear=v.camera.near,x.shadowCameraFar=v.camera.far,K.pointShadow[N]=x,K.pointShadowMap[N]=A,K.pointShadowMatrix[N]=T.shadow.matrix,C++}K.point[N]=h,N++}else if(T.isHemisphereLight){let h=Q.get(T);h.skyColor.copy(T.color).multiplyScalar(g),h.groundColor.copy(T.groundColor).multiplyScalar(g),K.hemi[M]=h,M++}}if(I>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=h0.LTC_FLOAT_1,K.rectAreaLTC2=h0.LTC_FLOAT_2;else K.rectAreaLTC1=h0.LTC_HALF_1,K.rectAreaLTC2=h0.LTC_HALF_2;K.ambient[0]=G,K.ambient[1]=F,K.ambient[2]=D;let j=K.hash;if(j.sunLength!==V||j.directionalLength!==E||j.pointLength!==N||j.spotLength!==q||j.rectAreaLength!==I||j.hemiLength!==M||j.numSunShadows!==R||j.numDirectionalShadows!==k||j.numPointShadows!==C||j.numSpotShadows!==O||j.numSpotMaps!==B)K.sun.length=V,K.directional.length=E,K.spot.length=q,K.rectArea.length=I,K.point.length=N,K.hemi.length=M,K.sunShadow.length=R,K.sunShadowMap.length=R,K.sunShadowMatrix.length=L,K.sunShadowCascade.length=L,K.directionalShadow.length=k,K.directionalShadowMap.length=k,K.directionalShadowMatrix.length=k,K.pointShadow.length=C,K.pointShadowMap.length=C,K.pointShadowMatrix.length=C,K.spotShadow.length=O,K.spotShadowMap.length=O,K.spotLightMatrix.length=O+B-_,K.spotLightMap.length=B,K.numSpotLightShadowsWithMaps=_,j.sunLength=V,j.directionalLength=E,j.pointLength=N,j.spotLength=q,j.rectAreaLength=I,j.hemiLength=M,j.numSunShadows=R,j.numDirectionalShadows=k,j.numPointShadows=C,j.numSpotShadows=O,j.numSpotMaps=B,K.version=fF++}function W(X,G){let F=0,D=0,V=0,R=0,L=0,E=0,N=G.matrixWorldInverse;for(let q=0,I=X.length;q<I;q++){let M=X[q];if(M.isSunLight){let k=K.sun[F];k.direction.setFromMatrixPosition(M.matrixWorld),k.direction.transformDirection(N),F++}else if(M.isDirectionalLight){let k=K.directional[D];k.direction.setFromMatrixPosition(M.matrixWorld),$.setFromMatrixPosition(M.target.matrixWorld),k.direction.sub($),k.direction.transformDirection(N),D++}else if(M.isSpotLight){let k=K.spot[R];k.position.setFromMatrixPosition(M.matrixWorld),k.position.applyMatrix4(N),k.direction.setFromMatrixPosition(M.matrixWorld),$.setFromMatrixPosition(M.target.matrixWorld),k.direction.sub($),k.direction.transformDirection(N),R++}else if(M.isRectAreaLight){let k=K.rectArea[L];k.position.setFromMatrixPosition(M.matrixWorld),k.position.applyMatrix4(N),H.identity(),Y.copy(M.matrixWorld),Y.premultiply(N),H.extractRotation(Y),k.halfWidth.set(M.width*0.5,0,0),k.halfHeight.set(0,M.height*0.5,0),k.halfWidth.applyMatrix4(H),k.halfHeight.applyMatrix4(H),L++}else if(M.isPointLight){let k=K.point[V];k.position.setFromMatrixPosition(M.matrixWorld),k.position.applyMatrix4(N),V++}else if(M.isHemisphereLight){let k=K.hemi[E];k.direction.setFromMatrixPosition(M.matrixWorld),k.direction.transformDirection(N),E++}}}return{setup:U,setupView:W,state:K}}function wH(J){let Q=new hF(J),Z=[],K=[],$=[];function Y(F){G.camera=F,Z.length=0,K.length=0,$.length=0}function H(F){if(F.isLightProbeGrid)$.push(F);else Z.push(F)}function U(F){K.push(F)}function W(){Q.setup(Z),$.sort((F,D)=>F.priority-D.priority||F.id-D.id)}function X(F){Q.setupView(Z,F)}let G={lightsArray:Z,shadowsArray:K,lightProbeGridArray:$,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:Y,state:G,setupLights:W,setupLightsView:X,pushLight:H,pushShadow:U}}function bF(J){let Q=new WeakMap;function Z($,Y=0){let H=Q.get($),U;if(H===void 0)U=new wH(J),Q.set($,[U]);else if(Y>=H.length)U=new wH(J),H.push(U);else U=H[Y];return U}function K(){Q=new WeakMap}return{get:Z,dispose:K}}var xF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gF=`uniform sampler2D shadow_pass;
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
}`,pF=[new s(1,0,0),new s(-1,0,0),new s(0,1,0),new s(0,-1,0),new s(0,0,1),new s(0,0,-1)],mF=[new s(0,-1,0),new s(0,-1,0),new s(0,0,1),new s(0,0,-1),new s(0,-1,0),new s(0,-1,0)],zH=new C6,y7=new s,z$=new s;function lF(J,Q,Z){let K=new u9,$=new r0,Y=new r0,H=new k6,U=new N$,W=new F$,X={},G=Z.maxTextureSize,F={[hJ]:U8,[U8]:hJ,[g6]:g6},D=new w8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new r0},radius:{value:4}},vertexShader:xF,fragmentShader:gF}),V=D.clone();V.defines.HORIZONTAL_PASS=1;let R=new z6;R.setAttribute("position",new r8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new G6(R,D),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n9;let N=this.type;this.render=function(C,O,B){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(C.length===0)return;if(this.type===K5)H6("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=n9;let _=J.getRenderTarget(),j=J.getActiveCubeFace(),z=J.getActiveMipmapLevel(),f=J.state;if(f.setBlending(s9),f.buffers.depth.getReversed()===!0)f.buffers.color.setClear(0,0,0,0);else f.buffers.color.setClear(1,1,1,1);f.buffers.depth.setTest(!0),f.setScissorTest(!1);let T=N!==this.type;if(T)O.traverse(function(S){if(S.material)if(Array.isArray(S.material))S.material.forEach((g)=>g.needsUpdate=!0);else S.material.needsUpdate=!0});for(let S=0,g=C.length;S<g;S++){let y=C[S],A=y.shadow;if(A===void 0){H6("WebGLShadowMap:",y,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;$.copy(A.mapSize);let h=A.getFrameExtents();if($.multiply(h),Y.copy(A.mapSize),$.x>G||$.y>G){if($.x>G)Y.x=Math.floor(G/h.x),$.x=Y.x*h.x,A.mapSize.x=Y.x;if($.y>G)Y.y=Math.floor(G/h.y),$.y=Y.y*h.y,A.mapSize.y=Y.y}let v=J.state.buffers.depth.getReversed();if(A.camera._reversedDepth=v,A.map===null||T===!0){if(A.map!==null){if(A.map.depthTexture!==null)A.map.depthTexture.dispose(),A.map.depthTexture=null;A.map.dispose()}if(this.type===yJ){if(y.isPointLight){H6("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new F8($.x,$.y,{format:t9,type:T8,minFilter:E8,magFilter:E8,generateMipmaps:!1}),A.map.texture.name=y.name+".shadowMap",A.map.depthTexture=new J9($.x,$.y,P8),A.map.depthTexture.name=y.name+".shadowMapDepth",A.map.depthTexture.format=r9,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=B8,A.map.depthTexture.magFilter=B8}else{if(y.isPointLight)A.map=new UZ($.x),A.map.depthTexture=new oQ($.x,t8);else A.map=new F8($.x,$.y),A.map.depthTexture=new J9($.x,$.y,t8);if(A.map.depthTexture.name=y.name+".shadowMap",A.map.depthTexture.format=r9,this.type===n9)A.map.depthTexture.compareFunction=v?J$:eK,A.map.depthTexture.minFilter=E8,A.map.depthTexture.magFilter=E8;else A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=B8,A.map.depthTexture.magFilter=B8}A.camera.updateProjectionMatrix()}if(A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==$.x||A.map.height!==$.y))A.map.setSize($.x,$.y);let x=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();if(y.isPointLight!==!0)A.updateMatrices(y,B);let d=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:B.layers;for(let c=0;c<x;c++){let p=A.getCamera(c);if(y.isPointLight){let{camera:Q0,matrix:r}=A,o=y.distance||Q0.far;if(o!==Q0.far)Q0.far=o,Q0.updateProjectionMatrix();y7.setFromMatrixPosition(y.matrixWorld),Q0.position.copy(y7),z$.copy(Q0.position),z$.add(pF[c]),Q0.up.copy(mF[c]),Q0.lookAt(z$),Q0.updateMatrixWorld(),r.makeTranslation(-y7.x,-y7.y,-y7.z),zH.multiplyMatrices(Q0.projectionMatrix,Q0.matrixWorldInverse),A._frustum.setFromProjectionMatrix(zH,Q0.coordinateSystem,Q0.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)J.setRenderTarget(A.map,c),J.clear();else{if(c===0)J.setRenderTarget(A.map),J.clear();let Q0=A.getViewport(c);H.set(Y.x*Q0.x,Y.y*Q0.y,Y.x*Q0.z,Y.y*Q0.w),f.viewport(H)}K=A.getFrustum(c),M(O,B,p,y,d,this.type)}if(A.isPointLightShadow!==!0&&this.type===yJ)q(A,B);A.needsUpdate=!1}N=this.type,E.needsUpdate=!1,J.setRenderTarget(_,j,z)};function q(C,O){let B=Q.update(L);if(D.defines.VSM_SAMPLES!==C.blurSamples)D.defines.VSM_SAMPLES=C.blurSamples,V.defines.VSM_SAMPLES=C.blurSamples,D.needsUpdate=!0,V.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new F8($.x,$.y,{format:t9,type:T8});else if(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)C.mapPass.setSize(C.map.width,C.map.height);D.uniforms.shadow_pass.value=C.map.depthTexture,D.uniforms.resolution.value.set(C.map.width,C.map.height),D.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(O,null,B,D,L,null),V.uniforms.shadow_pass.value=C.mapPass.texture,V.uniforms.resolution.value.set(C.map.width,C.map.height),V.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(O,null,B,V,L,null)}function I(C,O,B,_){let j=null,z=B.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)j=z;else if(j=B.isPointLight===!0?W:U,J.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let f=j.uuid,T=O.uuid,S=X[f];if(S===void 0)S={},X[f]=S;let g=S[T];if(g===void 0)g=j.clone(),S[T]=g,O.addEventListener("dispose",k);j=g}if(j.visible=O.visible,j.wireframe=O.wireframe,_===yJ)j.side=O.shadowSide!==null?O.shadowSide:O.side;else j.side=O.shadowSide!==null?O.shadowSide:F[O.side];if(j.alphaMap=O.alphaMap,j.alphaTest=O.alphaToCoverage===!0?0.5:O.alphaTest,j.map=O.map,j.clipShadows=O.clipShadows,j.clippingPlanes=O.clippingPlanes,j.clipIntersection=O.clipIntersection,j.displacementMap=O.displacementMap,j.displacementScale=O.displacementScale,j.displacementBias=O.displacementBias,j.wireframeLinewidth=O.wireframeLinewidth,j.linewidth=O.linewidth,B.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let f=J.properties.get(j);f.light=B}return j}function M(C,O,B,_,j,z){if(C.visible===!1)return;if(C.layers.test(j)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&z===yJ)&&(!C.frustumCulled||C.intersectsFrustum(K))){C.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,C.matrixWorld);let S=Q.update(C),g=C.material;if(Array.isArray(g)){let y=S.groups;for(let A=0,h=y.length;A<h;A++){let v=y[A],x=g[v.materialIndex];if(x&&x.visible){let d=I(C,x,_,z);C.onBeforeShadow(J,C,O,B,S,d,v),J.renderBufferDirect(B,null,S,d,C,v),C.onAfterShadow(J,C,O,B,S,d,v)}}}else if(g.visible){let y=I(C,g,_,z);C.onBeforeShadow(J,C,O,B,S,y,null),J.renderBufferDirect(B,null,S,y,C,null),C.onAfterShadow(J,C,O,B,S,y,null)}}}let T=C.children;for(let S=0,g=T.length;S<g;S++)M(T[S],O,B,_,j,z)}function k(C){C.target.removeEventListener("dispose",k);for(let B in X){let _=X[B],j=C.target.uuid;if(j in _)_[j].dispose(),delete _[j]}}}function dF(J,Q){function Z(){let m=!1,H0=new k6,E0=null,M0=new k6(0,0,0,0);return{setMask:function(D0){if(E0!==D0&&!m)J.colorMask(D0,D0,D0,D0),E0=D0},setLocked:function(D0){m=D0},setClear:function(D0,R0,S0,V0,K6){if(K6===!0)D0*=V0,R0*=V0,S0*=V0;if(H0.set(D0,R0,S0,V0),M0.equals(H0)===!1)J.clearColor(D0,R0,S0,V0),M0.copy(H0)},reset:function(){m=!1,E0=null,M0.set(-1,0,0,0)}}}function K(){let m=!1,H0=!1,E0=null,M0=null,D0=null;return{setReversed:function(R0){if(H0!==R0){let S0=Q.get("EXT_clip_control");if(R0)S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.ZERO_TO_ONE_EXT);else S0.clipControlEXT(S0.LOWER_LEFT_EXT,S0.NEGATIVE_ONE_TO_ONE_EXT);H0=R0;let V0=D0;D0=null,this.setClear(V0)}},getReversed:function(){return H0},setTest:function(R0){if(R0)X0(J.DEPTH_TEST);else b0(J.DEPTH_TEST)},setMask:function(R0){if(E0!==R0&&!m)J.depthMask(R0),E0=R0},setFunc:function(R0){if(H0)R0=r5[R0];if(M0!==R0){switch(R0){case A5:J.depthFunc(J.NEVER);break;case C5:J.depthFunc(J.ALWAYS);break;case k5:J.depthFunc(J.LESS);break;case HK:J.depthFunc(J.LEQUAL);break;case P5:J.depthFunc(J.EQUAL);break;case T5:J.depthFunc(J.GEQUAL);break;case w5:J.depthFunc(J.GREATER);break;case z5:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}M0=R0}},setLocked:function(R0){m=R0},setClear:function(R0){if(D0!==R0){if(D0=R0,H0)R0=1-R0;J.clearDepth(R0)}},reset:function(){m=!1,E0=null,M0=null,D0=null,H0=!1}}}function $(){let m=!1,H0=null,E0=null,M0=null,D0=null,R0=null,S0=null,V0=null,K6=null;return{setTest:function(p0){if(!m)if(p0)X0(J.STENCIL_TEST);else b0(J.STENCIL_TEST)},setMask:function(p0){if(H0!==p0&&!m)J.stencilMask(p0),H0=p0},setFunc:function(p0,j0,$6){if(E0!==p0||M0!==j0||D0!==$6)J.stencilFunc(p0,j0,$6),E0=p0,M0=j0,D0=$6},setOp:function(p0,j0,$6){if(R0!==p0||S0!==j0||V0!==$6)J.stencilOp(p0,j0,$6),R0=p0,S0=j0,V0=$6},setLocked:function(p0){m=p0},setClear:function(p0){if(K6!==p0)J.clearStencil(p0),K6=p0},reset:function(){m=!1,H0=null,E0=null,M0=null,D0=null,R0=null,S0=null,V0=null,K6=null}}}let Y=new Z,H=new K,U=new $,W={},X=new WeakMap,G={},F={},D={},V=new WeakMap,R=[],L=null,E=!1,N=null,q=null,I=null,M=null,k=null,C=null,O=null,B=new i0(0,0,0),_=0,j=!1,z=null,f=null,T=null,S=null,g=null,y=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,h=0,v=J.getParameter(J.VERSION);if(v.indexOf("WebGL")!==-1)h=parseFloat(/^WebGL (\d)/.exec(v)[1]),A=h>=1;else if(v.indexOf("OpenGL ES")!==-1)h=parseFloat(/^OpenGL ES (\d)/.exec(v)[1]),A=h>=2;let x=null,d={},c=J.getParameter(J.SCISSOR_BOX),p=J.getParameter(J.VIEWPORT),Q0=new k6().fromArray(c),r=new k6().fromArray(p);function o(m,H0,E0,M0){let D0=new Uint8Array(4),R0=J.createTexture();J.bindTexture(m,R0),J.texParameteri(m,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(m,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let S0=0;S0<E0;S0++)if(m===J.TEXTURE_3D||m===J.TEXTURE_2D_ARRAY)J.texImage3D(H0,0,J.RGBA,1,1,M0,0,J.RGBA,J.UNSIGNED_BYTE,D0);else J.texImage2D(H0+S0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,D0);return R0}let Z0={};Z0[J.TEXTURE_2D]=o(J.TEXTURE_2D,J.TEXTURE_2D,1),Z0[J.TEXTURE_CUBE_MAP]=o(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z0[J.TEXTURE_2D_ARRAY]=o(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),Z0[J.TEXTURE_3D]=o(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),H.setClear(1),U.setClear(0),X0(J.DEPTH_TEST),H.setFunc(HK),k0(!1),z0(KK),X0(J.CULL_FACE),F0(s9);function X0(m){if(G[m]!==!0)J.enable(m),G[m]=!0}function b0(m){if(G[m]!==!1)J.disable(m),G[m]=!1}function N0(m,H0){if(m===J.FRAMEBUFFER){if(D[J.DRAW_FRAMEBUFFER]===H0&&D[J.READ_FRAMEBUFFER]===H0)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,H0),D[J.DRAW_FRAMEBUFFER]=H0,D[J.READ_FRAMEBUFFER]=H0,!0}if(D[m]===H0)return!1;return J.bindFramebuffer(m,H0),D[m]=H0,!0}function L0(m){if(m===J.FRAMEBUFFER)m=J.DRAW_FRAMEBUFFER;return D[m]||null}function n(m,H0){let E0=R,M0=!1;if(m){if(E0=V.get(H0),E0===void 0)E0=[],V.set(H0,E0);let D0=m.textures;if(E0.length!==D0.length||E0[0]!==J.COLOR_ATTACHMENT0){for(let R0=0,S0=D0.length;R0<S0;R0++)E0[R0]=J.COLOR_ATTACHMENT0+R0;E0.length=D0.length,M0=!0}}else if(E0[0]!==J.BACK)E0[0]=J.BACK,M0=!0;if(M0)J.drawBuffers(E0)}function Y0(m){if(L!==m)return J.useProgram(m),L=m,!0;return!1}let O0={[bJ]:J.FUNC_ADD,[Y5]:J.FUNC_SUBTRACT,[H5]:J.FUNC_REVERSE_SUBTRACT};O0[U5]=J.MIN,O0[X5]=J.MAX;let $0={[W5]:J.ZERO,[G5]:J.ONE,[E5]:J.SRC_COLOR,[F5]:J.SRC_ALPHA,[B5]:J.SRC_ALPHA_SATURATE,[V5]:J.DST_COLOR,[D5]:J.DST_ALPHA,[N5]:J.ONE_MINUS_SRC_COLOR,[O5]:J.ONE_MINUS_SRC_ALPHA,[q5]:J.ONE_MINUS_DST_COLOR,[R5]:J.ONE_MINUS_DST_ALPHA,[I5]:J.CONSTANT_COLOR,[L5]:J.ONE_MINUS_CONSTANT_COLOR,[M5]:J.CONSTANT_ALPHA,[_5]:J.ONE_MINUS_CONSTANT_ALPHA};function F0(m,H0,E0,M0,D0,R0,S0,V0,K6,p0){if(m===s9){if(E===!0)b0(J.BLEND),E=!1;return}if(E===!1)X0(J.BLEND),E=!0;if(m!==$5){if(m!==N||p0!==j){if(q!==bJ||k!==bJ)J.blendEquation(J.FUNC_ADD),q=bJ,k=bJ;if(p0)switch(m){case I7:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case L7:J.blendFunc(J.ONE,J.ONE);break;case $K:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case YK:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:Y6("WebGLState: Invalid blending: ",m);break}else switch(m){case I7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case L7:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case $K:Y6("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case YK:Y6("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Y6("WebGLState: Invalid blending: ",m);break}I=null,M=null,C=null,O=null,B.set(0,0,0),_=0,N=m,j=p0}return}if(D0=D0||H0,R0=R0||E0,S0=S0||M0,H0!==q||D0!==k)J.blendEquationSeparate(O0[H0],O0[D0]),q=H0,k=D0;if(E0!==I||M0!==M||R0!==C||S0!==O)J.blendFuncSeparate($0[E0],$0[M0],$0[R0],$0[S0]),I=E0,M=M0,C=R0,O=S0;if(V0.equals(B)===!1||K6!==_)J.blendColor(V0.r,V0.g,V0.b,K6),B.copy(V0),_=K6;N=m,j=!1}function _0(m,H0){m.side===g6?b0(J.CULL_FACE):X0(J.CULL_FACE);let E0=m.side===U8;if(H0)E0=!E0;k0(E0),m.blending===I7&&m.transparent===!1?F0(s9):F0(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),H.setFunc(m.depthFunc),H.setTest(m.depthTest),H.setMask(m.depthWrite),Y.setMask(m.colorWrite);let M0=m.stencilWrite;if(U.setTest(M0),M0)U.setMask(m.stencilWriteMask),U.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),U.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass);n0(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?X0(J.SAMPLE_ALPHA_TO_COVERAGE):b0(J.SAMPLE_ALPHA_TO_COVERAGE)}function k0(m){if(z!==m){if(m)J.frontFace(J.CW);else J.frontFace(J.CCW);z=m}}function z0(m){if(m!==Q5){if(X0(J.CULL_FACE),m!==f)if(m===KK)J.cullFace(J.BACK);else if(m===Z5)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else b0(J.CULL_FACE);f=m}function A0(m){if(m!==T){if(A)J.lineWidth(m);T=m}}function n0(m,H0,E0){if(m){if(X0(J.POLYGON_OFFSET_FILL),S!==H0||g!==E0){if(S=H0,g=E0,H.getReversed())H0=-H0,E0=-E0;J.polygonOffset(H0,E0)}}else b0(J.POLYGON_OFFSET_FILL)}function g0(m){if(m)X0(J.SCISSOR_TEST);else b0(J.SCISSOR_TEST)}function l(m){if(m===void 0)m=J.TEXTURE0+y-1;if(x!==m)J.activeTexture(m),x=m}function X6(m,H0,E0){if(E0===void 0)if(x===null)E0=J.TEXTURE0+y-1;else E0=x;let M0=d[E0];if(M0===void 0)M0={type:void 0,texture:void 0},d[E0]=M0;if(M0.type!==m||M0.texture!==H0){if(x!==E0)J.activeTexture(E0),x=E0;J.bindTexture(m,H0||Z0[m]),M0.type=m,M0.texture=H0}}function w0(){let m=d[x];if(m!==void 0&&m.type!==void 0)J.bindTexture(m.type,null),m.type=void 0,m.texture=void 0}function o0(){try{J.compressedTexImage2D(...arguments)}catch(m){Y6("WebGLState:",m)}}function B0(){try{J.compressedTexImage3D(...arguments)}catch(m){Y6("WebGLState:",m)}}function u0(){try{J.texSubImage2D(...arguments)}catch(m){Y6("WebGLState:",m)}}function P0(){try{J.texSubImage3D(...arguments)}catch(m){Y6("WebGLState:",m)}}function t0(){try{J.compressedTexSubImage2D(...arguments)}catch(m){Y6("WebGLState:",m)}}function M6(){try{J.compressedTexSubImage3D(...arguments)}catch(m){Y6("WebGLState:",m)}}function b(){try{J.texStorage2D(...arguments)}catch(m){Y6("WebGLState:",m)}}function P(){try{J.texStorage3D(...arguments)}catch(m){Y6("WebGLState:",m)}}function i(){try{J.texImage2D(...arguments)}catch(m){Y6("WebGLState:",m)}}function G0(){try{J.texImage3D(...arguments)}catch(m){Y6("WebGLState:",m)}}function W0(m){if(F[m]!==void 0)return F[m];else return J.getParameter(m)}function I0(m,H0){if(F[m]!==H0)J.pixelStorei(m,H0),F[m]=H0}function q0(m){if(Q0.equals(m)===!1)J.scissor(m.x,m.y,m.z,m.w),Q0.copy(m)}function J0(m){if(r.equals(m)===!1)J.viewport(m.x,m.y,m.z,m.w),r.copy(m)}function U0(m,H0){let E0=X.get(H0);if(E0===void 0)E0=new WeakMap,X.set(H0,E0);let M0=E0.get(m);if(M0===void 0)M0=J.getUniformBlockIndex(H0,m.name),J.uniformBlockBinding(H0,M0,M0),E0.set(m,M0)}function C0(m,H0,E0){let D0=X.get(H0).get(m);if(W[D0]!==E0)J.bindBufferBase(J.UNIFORM_BUFFER,D0,E0),W[D0]=E0}function c0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},F={},x=null,d={},D={},W={},V=new WeakMap,R=[],L=null,E=!1,N=null,q=null,I=null,M=null,k=null,C=null,O=null,B=new i0(0,0,0),_=0,j=!1,z=null,f=null,T=null,S=null,g=null,Q0.set(0,0,J.canvas.width,J.canvas.height),r.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),H.reset(),U.reset()}return{buffers:{color:Y,depth:H,stencil:U},enable:X0,disable:b0,bindFramebuffer:N0,getBoundFramebuffer:L0,drawBuffers:n,useProgram:Y0,setBlending:F0,setMaterial:_0,setFlipSided:k0,setCullFace:z0,setLineWidth:A0,setPolygonOffset:n0,setScissorTest:g0,activeTexture:l,bindTexture:X6,unbindTexture:w0,compressedTexImage2D:o0,compressedTexImage3D:B0,texImage2D:i,texImage3D:G0,pixelStorei:I0,getParameter:W0,updateUBOMapping:U0,uniformBlockBinding:C0,texStorage2D:b,texStorage3D:P,texSubImage2D:u0,texSubImage3D:P0,compressedTexSubImage2D:t0,compressedTexSubImage3D:M6,scissor:q0,viewport:J0,reset:c0}}function uF(J,Q,Z,K,$,Y,H){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,W=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new r0,G=new WeakMap,F=new Set,D,V=new WeakMap,R=new Set,L=new FinalizationRegistry((b)=>R.delete(b)),E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(b){}function N(b,P){return E?new OffscreenCanvas(b,P):R7("canvas")}function q(b,P,i){let G0=1,W0=M6(b);if(W0.width>i||W0.height>i)G0=i/Math.max(W0.width,W0.height);if(G0<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let I0=Math.floor(G0*W0.width),q0=Math.floor(G0*W0.height);if(D===void 0)D=N(I0,q0);let J0=P?N(I0,q0):D;return J0.width=I0,J0.height=q0,J0.getContext("2d").drawImage(b,0,0,I0,q0),H6("WebGLRenderer: Texture has been resized from ("+W0.width+"x"+W0.height+") to ("+I0+"x"+q0+")."),J0}else{if("data"in b)H6("WebGLRenderer: Image in DataTexture is too big ("+W0.width+"x"+W0.height+").");return b}return b}function I(b){if(b.type===P8&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return b.generateMipmaps}function M(b){J.generateMipmap(b)}function k(b){if(b.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(b.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function C(b,P,i,G0,W0,I0=!1){if(b!==null){if(J[b]!==void 0)return J[b];H6("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q0;if(G0){if(q0=Q.get("EXT_texture_norm16"),!q0)H6("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J0=P;if(P===J.RED){if(i===J.FLOAT)J0=J.R32F;if(i===J.HALF_FLOAT)J0=J.R16F;if(i===J.UNSIGNED_BYTE)J0=J.R8;if(i===J.UNSIGNED_SHORT&&q0)J0=q0.R16_EXT;if(i===J.SHORT&&q0)J0=q0.R16_SNORM_EXT}if(P===J.RED_INTEGER){if(i===J.UNSIGNED_BYTE)J0=J.R8UI;if(i===J.UNSIGNED_SHORT)J0=J.R16UI;if(i===J.UNSIGNED_INT)J0=J.R32UI;if(i===J.BYTE)J0=J.R8I;if(i===J.SHORT)J0=J.R16I;if(i===J.INT)J0=J.R32I}if(P===J.RG){if(i===J.FLOAT)J0=J.RG32F;if(i===J.HALF_FLOAT)J0=J.RG16F;if(i===J.UNSIGNED_BYTE)J0=J.RG8;if(i===J.UNSIGNED_SHORT&&q0)J0=q0.RG16_EXT;if(i===J.SHORT&&q0)J0=q0.RG16_SNORM_EXT}if(P===J.RG_INTEGER){if(i===J.UNSIGNED_BYTE)J0=J.RG8UI;if(i===J.UNSIGNED_SHORT)J0=J.RG16UI;if(i===J.UNSIGNED_INT)J0=J.RG32UI;if(i===J.BYTE)J0=J.RG8I;if(i===J.SHORT)J0=J.RG16I;if(i===J.INT)J0=J.RG32I}if(P===J.RGB_INTEGER){if(i===J.UNSIGNED_BYTE)J0=J.RGB8UI;if(i===J.UNSIGNED_SHORT)J0=J.RGB16UI;if(i===J.UNSIGNED_INT)J0=J.RGB32UI;if(i===J.BYTE)J0=J.RGB8I;if(i===J.SHORT)J0=J.RGB16I;if(i===J.INT)J0=J.RGB32I}if(P===J.RGBA_INTEGER){if(i===J.UNSIGNED_BYTE)J0=J.RGBA8UI;if(i===J.UNSIGNED_SHORT)J0=J.RGBA16UI;if(i===J.UNSIGNED_INT)J0=J.RGBA32UI;if(i===J.BYTE)J0=J.RGBA8I;if(i===J.SHORT)J0=J.RGBA16I;if(i===J.INT)J0=J.RGBA32I}if(P===J.RGB){if(i===J.UNSIGNED_SHORT&&q0)J0=q0.RGB16_EXT;if(i===J.SHORT&&q0)J0=q0.RGB16_SNORM_EXT;if(i===J.UNSIGNED_INT_5_9_9_9_REV)J0=J.RGB9_E5;if(i===J.UNSIGNED_INT_10F_11F_11F_REV)J0=J.R11F_G11F_B10F}if(P===J.RGBA){let U0=I0?tK:I6.getTransfer(W0);if(i===J.FLOAT)J0=J.RGBA32F;if(i===J.HALF_FLOAT)J0=J.RGBA16F;if(i===J.UNSIGNED_BYTE)J0=U0===j6?J.SRGB8_ALPHA8:J.RGBA8;if(i===J.UNSIGNED_SHORT&&q0)J0=q0.RGBA16_EXT;if(i===J.SHORT&&q0)J0=q0.RGBA16_SNORM_EXT;if(i===J.UNSIGNED_SHORT_4_4_4_4)J0=J.RGBA4;if(i===J.UNSIGNED_SHORT_5_5_5_1)J0=J.RGB5_A1}if(J0===J.R16F||J0===J.R32F||J0===J.RG16F||J0===J.RG32F||J0===J.RGBA16F||J0===J.RGBA32F)Q.get("EXT_color_buffer_float");return J0}function O(b,P){let i;if(b){if(P===null||P===t8||P===a9)i=J.DEPTH24_STENCIL8;else if(P===P8)i=J.DEPTH32F_STENCIL8;else if(P===A7)i=J.DEPTH24_STENCIL8,H6("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(P===null||P===t8||P===a9)i=J.DEPTH_COMPONENT24;else if(P===P8)i=J.DEPTH_COMPONENT32F;else if(P===A7)i=J.DEPTH_COMPONENT16;return i}function B(b,P){if(I(b)===!0||b.isFramebufferTexture&&b.minFilter!==B8&&b.minFilter!==E8)return Math.log2(Math.max(P.width,P.height))+1;else if(b.mipmaps.length>0)return b.mipmaps.length;else if(b.isCompressedTexture&&Array.isArray(b.image))return P.mipmaps.length;else return 1}function _(b){let P=new WeakRef(b);K.get(b).__ref=P,R.add(P),L.register(b,P,P)}function j(b){let P=K.get(b).__ref;if(P===void 0)return;R.delete(P),L.unregister(P)}function z(b){T(b.target)}function f(b){S(b.target)}function T(b){if(b.removeEventListener("dispose",z),j(b),y(b),b.isVideoTexture)G.delete(b);if(b.isHTMLTexture)F.delete(b)}function S(b){b.removeEventListener("dispose",f),j(b),h(b)}function g(){for(let b of R){let P=b.deref();if(P===void 0)continue;if(P.isRenderTarget===!0)S(P);else T(P)}R.clear(),F.clear()}function y(b){let P=K.get(b);if(P.__webglInit===void 0)return;let i=b.source,G0=V.get(i);if(G0){let W0=G0[P.__cacheKey];if(W0.usedTimes--,W0.usedTimes===0)A(b);if(Object.keys(G0).length===0)V.delete(i)}K.remove(b)}function A(b){let P=K.get(b);J.deleteTexture(P.__webglTexture);let i=b.source,G0=V.get(i);delete G0[P.__cacheKey],H.memory.textures--}function h(b){let P=K.get(b);if(P.__depthDisposeCallback)P.__depthDisposeCallback();let i=b.depthTexture;if(i&&i.renderTarget===b)T(i);if(b.isWebGLCubeRenderTarget)for(let W0=0;W0<6;W0++){if(Array.isArray(P.__webglFramebuffer[W0]))for(let I0=0;I0<P.__webglFramebuffer[W0].length;I0++)J.deleteFramebuffer(P.__webglFramebuffer[W0][I0]);else J.deleteFramebuffer(P.__webglFramebuffer[W0]);if(P.__webglDepthbuffer)J.deleteRenderbuffer(P.__webglDepthbuffer[W0])}else{if(Array.isArray(P.__webglFramebuffer))for(let W0=0;W0<P.__webglFramebuffer.length;W0++)J.deleteFramebuffer(P.__webglFramebuffer[W0]);else J.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer)J.deleteRenderbuffer(P.__webglDepthbuffer);if(P.__webglMultisampledFramebuffer)J.deleteFramebuffer(P.__webglMultisampledFramebuffer);if(P.__webglColorRenderbuffer){for(let W0=0;W0<P.__webglColorRenderbuffer.length;W0++)if(P.__webglColorRenderbuffer[W0])J.deleteRenderbuffer(P.__webglColorRenderbuffer[W0])}if(P.__webglDepthRenderbuffer)J.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let G0=b.textures;for(let W0=0,I0=G0.length;W0<I0;W0++){let q0=K.get(G0[W0]);if(q0.__webglTexture)J.deleteTexture(q0.__webglTexture),H.memory.textures--;K.remove(G0[W0])}K.remove(b)}let v=0;function x(){v=0}function d(){return v}function c(b){v=b}function p(){let b=v;if(b>=$.maxTextures)H6("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+$.maxTextures);return v+=1,b}function Q0(b){let P=[];return P.push(b.wrapS),P.push(b.wrapT),P.push(b.wrapR||0),P.push(b.magFilter),P.push(b.minFilter),P.push(b.anisotropy),P.push(b.internalFormat),P.push(b.format),P.push(b.type),P.push(b.generateMipmaps),P.push(b.mipmapsAutoUpdate),P.push(b.premultiplyAlpha),P.push(b.flipY),P.push(b.unpackAlignment),P.push(b.colorSpace),P.join()}function r(b,P){let i=K.get(b);if(b.isVideoTexture)P0(b);if(b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&i.__version!==b.version){let G0=b.image;if(G0===null)H6("WebGLRenderer: Texture marked for update but no image data found.");else if(G0.complete===!1)H6("WebGLRenderer: Texture marked for update but image is incomplete");else{F0(i,b,P);return}}else if(b.isExternalTexture)i.__webglTexture=b.sourceTexture?b.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,i.__webglTexture,J.TEXTURE0+P)}function o(b,P){let i=K.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&i.__version!==b.version){F0(i,b,P);return}else if(b.isExternalTexture)i.__webglTexture=b.sourceTexture?b.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D_ARRAY,i.__webglTexture,J.TEXTURE0+P)}function Z0(b,P){let i=K.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&i.__version!==b.version){F0(i,b,P);return}Z.bindTexture(J.TEXTURE_3D,i.__webglTexture,J.TEXTURE0+P)}function X0(b,P){let i=K.get(b);if(b.version>0&&i.__version!==b.version){_0(i,b,P);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,i.__webglTexture,J.TEXTURE0+P)}let b0={[bQ]:J.REPEAT,[o9]:J.CLAMP_TO_EDGE,[f5]:J.MIRRORED_REPEAT},N0={[B8]:J.NEAREST,[xQ]:J.NEAREST_MIPMAP_NEAREST,[OK]:J.NEAREST_MIPMAP_LINEAR,[E8]:J.LINEAR,[y5]:J.LINEAR_MIPMAP_NEAREST,[g8]:J.LINEAR_MIPMAP_LINEAR},L0={[d5]:J.NEVER,[Q$]:J.ALWAYS,[u5]:J.LESS,[eK]:J.LEQUAL,[c5]:J.EQUAL,[J$]:J.GEQUAL,[n5]:J.GREATER,[s5]:J.NOTEQUAL};function n(b,P){let{magFilter:i,minFilter:G0}=P;if(P.type===P8&&P.format!==r9&&P.format!==O9&&Q.has("OES_texture_float_linear")===!1){if(i!==B8||G0!==B8&&G0!==xQ)C8("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");i=B8,G0=G0!==B8&&G0!==E8&&P.mipmaps.length>0?xQ:B8}if(J.texParameteri(b,J.TEXTURE_WRAP_S,b0[P.wrapS]),J.texParameteri(b,J.TEXTURE_WRAP_T,b0[P.wrapT]),b===J.TEXTURE_3D||b===J.TEXTURE_2D_ARRAY)J.texParameteri(b,J.TEXTURE_WRAP_R,b0[P.wrapR]);if(J.texParameteri(b,J.TEXTURE_MAG_FILTER,N0[i]),J.texParameteri(b,J.TEXTURE_MIN_FILTER,N0[G0]),P.compareFunction)J.texParameteri(b,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(b,J.TEXTURE_COMPARE_FUNC,L0[P.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===B8)return;if(P.minFilter!==OK&&P.minFilter!==g8)return;if(P.type===P8&&Q.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||K.get(P).__currentAnisotropy){let W0=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(b,W0.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,$.getMaxAnisotropy())),K.get(P).__currentAnisotropy=P.anisotropy}}}function Y0(b,P){let i=!1;if(b.__webglInit===void 0)b.__webglInit=!0,P.addEventListener("dispose",z),_(P);let G0=P.source,W0=V.get(G0);if(W0===void 0)W0={},V.set(G0,W0);let I0=Q0(P);if(I0!==b.__cacheKey){if(W0[I0]===void 0)W0[I0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,i=!0;W0[I0].usedTimes++;let q0=W0[b.__cacheKey];if(q0!==void 0){if(W0[b.__cacheKey].usedTimes--,q0.usedTimes===0)A(P)}b.__cacheKey=I0,b.__webglTexture=W0[I0].texture}return i}function O0(b,P,i){return Math.floor(Math.floor(b/i)/P)}function $0(b,P,i,G0){let I0=b.updateRanges;if(I0.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,P.width,P.height,i,G0,P.data);else{I0.sort((c0,m)=>c0.start-m.start);let q0=0;for(let c0=1;c0<I0.length;c0++){let m=I0[q0],H0=I0[c0],E0=m.start+m.count,M0=O0(H0.start,P.width,4),D0=O0(m.start,P.width,4);if(H0.start<=E0+1&&M0===D0&&O0(H0.start+H0.count-1,P.width,4)===M0)m.count=Math.max(m.count,H0.start+H0.count-m.start);else++q0,I0[q0]=H0}I0.length=q0+1;let J0=Z.getParameter(J.UNPACK_ROW_LENGTH),U0=Z.getParameter(J.UNPACK_SKIP_PIXELS),C0=Z.getParameter(J.UNPACK_SKIP_ROWS);Z.pixelStorei(J.UNPACK_ROW_LENGTH,P.width);for(let c0=0,m=I0.length;c0<m;c0++){let H0=I0[c0],E0=Math.floor(H0.start/4),M0=Math.ceil(H0.count/4),D0=E0%P.width,R0=Math.floor(E0/P.width),S0=M0,V0=1;Z.pixelStorei(J.UNPACK_SKIP_PIXELS,D0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,R0),Z.texSubImage2D(J.TEXTURE_2D,0,D0,R0,S0,1,i,G0,P.data)}b.clearUpdateRanges(),Z.pixelStorei(J.UNPACK_ROW_LENGTH,J0),Z.pixelStorei(J.UNPACK_SKIP_PIXELS,U0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,C0)}}function F0(b,P,i){let G0=J.TEXTURE_2D;if(P.isDataArrayTexture||P.isCompressedArrayTexture)G0=J.TEXTURE_2D_ARRAY;if(P.isData3DTexture)G0=J.TEXTURE_3D;let W0=Y0(b,P),I0=P.source;Z.bindTexture(G0,b.__webglTexture,J.TEXTURE0+i);let q0=K.get(I0);if(I0.version!==q0.__version||W0===!0){if(Z.activeTexture(J.TEXTURE0+i),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let V0=I6.getPrimaries(I6.workingColorSpace),K6=P.colorSpace===p8?null:I6.getPrimaries(P.colorSpace),p0=P.colorSpace===p8||V0===K6?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,p0)}Z.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment);let U0=q(P.image,!1,$.maxTextureSize);U0=t0(P,U0);let C0=Y.convert(P.format,P.colorSpace),c0=Y.convert(P.type),m=C(P.internalFormat,C0,c0,P.normalized,P.colorSpace,P.isVideoTexture);n(G0,P);let H0,E0=P.mipmaps,M0=P.isVideoTexture!==!0,D0=q0.__version===void 0||W0===!0,R0=I0.dataReady,S0=B(P,U0);if(P.isDepthTexture){if(m=O(P.format===O9,P.type),D0)if(M0)Z.texStorage2D(J.TEXTURE_2D,1,m,U0.width,U0.height);else Z.texImage2D(J.TEXTURE_2D,0,m,U0.width,U0.height,0,C0,c0,null)}else if(P.isDataTexture)if(E0.length>0){if(M0&&D0)Z.texStorage2D(J.TEXTURE_2D,S0,m,E0[0].width,E0[0].height);for(let V0=0,K6=E0.length;V0<K6;V0++)if(H0=E0[V0],M0){if(R0)Z.texSubImage2D(J.TEXTURE_2D,V0,0,0,H0.width,H0.height,C0,c0,H0.data)}else Z.texImage2D(J.TEXTURE_2D,V0,m,H0.width,H0.height,0,C0,c0,H0.data);P.generateMipmaps=!1}else if(M0){if(D0)Z.texStorage2D(J.TEXTURE_2D,S0,m,U0.width,U0.height);if(R0)$0(P,U0,C0,c0)}else Z.texImage2D(J.TEXTURE_2D,0,m,U0.width,U0.height,0,C0,c0,U0.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){if(M0&&D0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,S0,m,E0[0].width,E0[0].height,U0.depth);for(let V0=0,K6=E0.length;V0<K6;V0++)if(H0=E0[V0],P.format!==I8)if(C0!==null)if(M0){if(R0)if(P.layerUpdates.size>0){let p0=T$(H0.width,H0.height,P.format,P.type);for(let j0 of P.layerUpdates){let $6=H0.data.subarray(j0*p0/H0.data.BYTES_PER_ELEMENT,(j0+1)*p0/H0.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,V0,0,0,j0,H0.width,H0.height,1,C0,$6)}}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,V0,0,0,0,H0.width,H0.height,U0.depth,C0,H0.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,V0,m,H0.width,H0.height,U0.depth,0,H0.data,0,0);else H6("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(M0){if(R0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,V0,0,0,0,H0.width,H0.height,U0.depth,C0,c0,H0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,V0,m,H0.width,H0.height,U0.depth,0,C0,c0,H0.data);if(P.layerUpdates.size>0)P.clearLayerUpdates()}else{if(M0&&D0)Z.texStorage2D(J.TEXTURE_2D,S0,m,E0[0].width,E0[0].height);for(let V0=0,K6=E0.length;V0<K6;V0++)if(H0=E0[V0],P.format!==I8)if(C0!==null)if(M0){if(R0)Z.compressedTexSubImage2D(J.TEXTURE_2D,V0,0,0,H0.width,H0.height,C0,H0.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,V0,m,H0.width,H0.height,0,H0.data);else H6("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(M0){if(R0)Z.texSubImage2D(J.TEXTURE_2D,V0,0,0,H0.width,H0.height,C0,c0,H0.data)}else Z.texImage2D(J.TEXTURE_2D,V0,m,H0.width,H0.height,0,C0,c0,H0.data)}else if(P.isDataArrayTexture)if(M0){if(D0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,S0,m,U0.width,U0.height,U0.depth);if(R0)if(P.layerUpdates.size>0){let V0=T$(U0.width,U0.height,P.format,P.type);for(let K6 of P.layerUpdates){let p0=U0.data.subarray(K6*V0/U0.data.BYTES_PER_ELEMENT,(K6+1)*V0/U0.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,K6,U0.width,U0.height,1,C0,c0,p0)}P.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,U0.width,U0.height,U0.depth,C0,c0,U0.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,m,U0.width,U0.height,U0.depth,0,C0,c0,U0.data);else if(P.isData3DTexture)if(M0){if(D0)Z.texStorage3D(J.TEXTURE_3D,S0,m,U0.width,U0.height,U0.depth);if(R0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,U0.width,U0.height,U0.depth,C0,c0,U0.data)}else Z.texImage3D(J.TEXTURE_3D,0,m,U0.width,U0.height,U0.depth,0,C0,c0,U0.data);else if(P.isFramebufferTexture){if(D0)if(M0)Z.texStorage2D(J.TEXTURE_2D,S0,m,U0.width,U0.height);else{let{width:V0,height:K6}=U0;for(let p0=0;p0<S0;p0++)Z.texImage2D(J.TEXTURE_2D,p0,m,V0,K6,0,C0,c0,null),V0>>=1,K6>>=1}}else if(P.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let V0=J.canvas;if(V0.getAttribute("content")!=="drawable")V0.setAttribute("content","drawable");if(!U0.hasAttribute("drawable"))U0.setAttribute("drawable","");if(U0.parentNode!==V0){V0.appendChild(U0),F.add(P),V0.onpaint=($6)=>{let T6=$6.changedElements;for(let Q8 of F)if(T6.includes(Q8.image))Q8.needsUpdate=!0},V0.requestPaint();return}let K6;try{K6=V0.getElementImageDefaultSize(U0)}catch($6){if($6.name!=="InvalidStateError")throw $6;V0.requestPaint();return}let p0=Math.ceil(K6.width),j0=Math.ceil(K6.height);if(p0===0||j0===0)return;if(D0||b.__width!==p0||b.__height!==j0)Z.texImage2D(J.TEXTURE_2D,0,J.RGBA8,p0,j0,0,J.RGBA,J.UNSIGNED_BYTE,null),b.__width=p0,b.__height=j0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,U0,{width:p0,height:j0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(E0.length>0){if(M0&&D0){let V0=M6(E0[0]);Z.texStorage2D(J.TEXTURE_2D,S0,m,V0.width,V0.height)}for(let V0=0,K6=E0.length;V0<K6;V0++)if(H0=E0[V0],M0){if(R0)Z.texSubImage2D(J.TEXTURE_2D,V0,0,0,C0,c0,H0)}else Z.texImage2D(J.TEXTURE_2D,V0,m,C0,c0,H0);P.generateMipmaps=!1}else if(M0){if(D0){let V0=M6(U0);Z.texStorage2D(J.TEXTURE_2D,S0,m,V0.width,V0.height)}if(R0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,C0,c0,U0)}else Z.texImage2D(J.TEXTURE_2D,0,m,C0,c0,U0);if(I(P)&&P.mipmapsAutoUpdate===!0)M(G0);if(q0.__version=I0.version,P.onUpdate)P.onUpdate(P)}b.__version=P.version}function _0(b,P,i){if(P.image.length!==6)return;let G0=Y0(b,P),W0=P.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+i);let I0=K.get(W0);if(W0.version!==I0.__version||G0===!0){Z.activeTexture(J.TEXTURE0+i);let q0=I6.getPrimaries(I6.workingColorSpace),J0=P.colorSpace===p8?null:I6.getPrimaries(P.colorSpace),U0=P.colorSpace===p8||q0===J0?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,P.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Z.pixelStorei(J.UNPACK_ALIGNMENT,P.unpackAlignment),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,U0);let C0=P.isCompressedTexture||P.image[0].isCompressedTexture,c0=P.image[0]&&P.image[0].isDataTexture,m=[];for(let j0=0;j0<6;j0++){if(!C0&&!c0)m[j0]=q(P.image[j0],!0,$.maxCubemapSize);else m[j0]=c0?P.image[j0].image:P.image[j0];m[j0]=t0(P,m[j0])}let H0=m[0],E0=Y.convert(P.format,P.colorSpace),M0=Y.convert(P.type),D0=C(P.internalFormat,E0,M0,P.normalized,P.colorSpace),R0=P.isVideoTexture!==!0,S0=I0.__version===void 0||G0===!0,V0=W0.dataReady,K6=B(P,H0);n(J.TEXTURE_CUBE_MAP,P);let p0;if(P.isDepthTexture){if(D0=O(P.format===O9,P.type),S0)if(R0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,1,D0,H0.width,H0.height);else for(let j0=0;j0<6;j0++)Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,0,D0,H0.width,H0.height,0,E0,M0,null)}else if(C0){if(R0&&S0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,K6,D0,H0.width,H0.height);for(let j0=0;j0<6;j0++){p0=m[j0].mipmaps;for(let $6=0;$6<p0.length;$6++){let T6=p0[$6];if(P.format!==I8)if(E0!==null)if(R0){if(V0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,$6,0,0,T6.width,T6.height,E0,T6.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,$6,D0,T6.width,T6.height,0,T6.data);else H6("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(R0){if(V0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,$6,0,0,T6.width,T6.height,E0,M0,T6.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,$6,D0,T6.width,T6.height,0,E0,M0,T6.data)}}}else{if(p0=P.mipmaps,R0&&S0){if(p0.length>0)K6++;let j0=M6(m[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,K6,D0,j0.width,j0.height)}for(let j0=0;j0<6;j0++)if(c0){if(R0){if(V0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,0,0,0,m[j0].width,m[j0].height,E0,M0,m[j0].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,0,D0,m[j0].width,m[j0].height,0,E0,M0,m[j0].data);for(let $6=0;$6<p0.length;$6++){let Q8=p0[$6].image[j0].image;if(R0){if(V0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,$6+1,0,0,Q8.width,Q8.height,E0,M0,Q8.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,$6+1,D0,Q8.width,Q8.height,0,E0,M0,Q8.data)}}else{if(R0){if(V0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,0,0,0,E0,M0,m[j0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,0,D0,E0,M0,m[j0]);for(let $6=0;$6<p0.length;$6++){let T6=p0[$6];if(R0){if(V0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,$6+1,0,0,E0,M0,T6.image[j0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+j0,$6+1,D0,E0,M0,T6.image[j0])}}}if(I(P)&&P.mipmapsAutoUpdate===!0)M(J.TEXTURE_CUBE_MAP);if(I0.__version=W0.version,P.onUpdate)P.onUpdate(P)}b.__version=P.version}function k0(b,P,i,G0,W0,I0){let q0=Y.convert(i.format,i.colorSpace),J0=Y.convert(i.type),U0=C(i.internalFormat,q0,J0,i.normalized,i.colorSpace),C0=K.get(P),c0=K.get(i);if(c0.__renderTarget=P,!C0.__hasExternalTextures){let m=Math.max(1,P.width>>I0),H0=Math.max(1,P.height>>I0);if(W0===J.TEXTURE_3D||W0===J.TEXTURE_2D_ARRAY)Z.texImage3D(W0,I0,U0,m,H0,P.depth,0,q0,J0,null);else Z.texImage2D(W0,I0,U0,m,H0,0,q0,J0,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,b),u0(P))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,W0,c0.__webglTexture,0,B0(P));else if(W0===J.TEXTURE_2D||W0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&W0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,G0,W0,c0.__webglTexture,I0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function z0(b,P,i){if(J.bindRenderbuffer(J.RENDERBUFFER,b),P.depthBuffer){let G0=P.depthTexture,W0=G0&&G0.isDepthTexture?G0.type:null,I0=O(P.stencilBuffer,W0),q0=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(u0(P))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,B0(P),I0,P.width,P.height);else if(i)J.renderbufferStorageMultisample(J.RENDERBUFFER,B0(P),I0,P.width,P.height);else J.renderbufferStorage(J.RENDERBUFFER,I0,P.width,P.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,q0,J.RENDERBUFFER,b)}else{let G0=P.textures;for(let W0=0;W0<G0.length;W0++){let I0=G0[W0],q0=Y.convert(I0.format,I0.colorSpace),J0=Y.convert(I0.type),U0=C(I0.internalFormat,q0,J0,I0.normalized,I0.colorSpace);if(u0(P))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,B0(P),U0,P.width,P.height);else if(i)J.renderbufferStorageMultisample(J.RENDERBUFFER,B0(P),U0,P.width,P.height);else J.renderbufferStorage(J.RENDERBUFFER,U0,P.width,P.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function A0(b,P,i){let G0=P.isWebGLCubeRenderTarget===!0;if(Z.bindFramebuffer(J.FRAMEBUFFER,b),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W0=K.get(P.depthTexture);W0.__renderTarget=P;let I0=G0?P.depthTexture.image[0]:P.depthTexture.image;if(!W0.__webglTexture||I0.width!==P.width||I0.height!==P.height)I0.width=P.width,I0.height=P.height,P.depthTexture.needsUpdate=!0;if(G0)X0(P.depthTexture,0);else r(P.depthTexture,0);let q0=W0.__webglTexture,J0=B0(P),U0=G0?J.TEXTURE_CUBE_MAP_POSITIVE_X+i:J.TEXTURE_2D,C0=P.depthTexture.format===O9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(P.depthTexture.format===r9)if(u0(P))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,C0,U0,q0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,C0,U0,q0,0);else if(P.depthTexture.format===O9)if(u0(P))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,C0,U0,q0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,C0,U0,q0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function n0(b){let P=K.get(b),i=b.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==b.depthTexture){let G0=b.depthTexture;if(P.__depthDisposeCallback)P.__depthDisposeCallback();if(G0){let W0=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,G0.removeEventListener("dispose",W0)};G0.addEventListener("dispose",W0),P.__depthDisposeCallback=W0}P.__boundDepthTexture=G0}if(b.depthTexture&&!P.__autoAllocateDepthBuffer)if(i)for(let G0=0;G0<6;G0++)A0(P.__webglFramebuffer[G0],b,G0);else if(b.texture.mipmaps.length>0)A0(P.__webglFramebuffer[0],b,0);else A0(P.__webglFramebuffer,b,0);else if(i){P.__webglDepthbuffer=[];for(let G0=0;G0<6;G0++)if(Z.bindFramebuffer(J.FRAMEBUFFER,P.__webglFramebuffer[G0]),P.__webglDepthbuffer[G0]===void 0)P.__webglDepthbuffer[G0]=J.createRenderbuffer(),z0(P.__webglDepthbuffer[G0],b,!1);else{let W0=b.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,I0=P.__webglDepthbuffer[G0];J.bindRenderbuffer(J.RENDERBUFFER,I0),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,I0)}}else{if(b.texture.mipmaps.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,P.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,P.__webglFramebuffer);if(P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=J.createRenderbuffer(),z0(P.__webglDepthbuffer,b,!1);else{let W0=b.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,I0=P.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,I0),J.framebufferRenderbuffer(J.FRAMEBUFFER,W0,J.RENDERBUFFER,I0)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function g0(b,P,i){let G0=K.get(b);if(P!==void 0)k0(G0.__webglFramebuffer,b,b.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(i!==void 0)n0(b)}function l(b){let P=b.texture,i=K.get(b),G0=K.get(P);b.addEventListener("dispose",f),_(b);let W0=b.textures,I0=b.isWebGLCubeRenderTarget===!0,q0=W0.length>1;if(!q0){if(G0.__webglTexture===void 0)G0.__webglTexture=J.createTexture();G0.__version=P.version,H.memory.textures++}if(I0){i.__webglFramebuffer=[];for(let J0=0;J0<6;J0++)if(P.mipmaps.length>0){i.__webglFramebuffer[J0]=[];for(let U0=0;U0<P.mipmaps.length;U0++)i.__webglFramebuffer[J0][U0]=J.createFramebuffer()}else i.__webglFramebuffer[J0]=J.createFramebuffer()}else{if(P.mipmaps.length>0){i.__webglFramebuffer=[];for(let J0=0;J0<P.mipmaps.length;J0++)i.__webglFramebuffer[J0]=J.createFramebuffer()}else i.__webglFramebuffer=J.createFramebuffer();if(q0)for(let J0=0,U0=W0.length;J0<U0;J0++){let C0=K.get(W0[J0]);if(C0.__webglTexture===void 0)C0.__webglTexture=J.createTexture(),H.memory.textures++}if(b.samples>0&&u0(b)===!1){i.__webglMultisampledFramebuffer=J.createFramebuffer(),i.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let J0=0;J0<W0.length;J0++){let U0=W0[J0];i.__webglColorRenderbuffer[J0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,i.__webglColorRenderbuffer[J0]);let C0=Y.convert(U0.format,U0.colorSpace),c0=Y.convert(U0.type),m=C(U0.internalFormat,C0,c0,U0.normalized,U0.colorSpace,b.isXRRenderTarget===!0),H0=B0(b);J.renderbufferStorageMultisample(J.RENDERBUFFER,H0,m,b.width,b.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+J0,J.RENDERBUFFER,i.__webglColorRenderbuffer[J0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),b.depthBuffer)i.__webglDepthRenderbuffer=J.createRenderbuffer(),z0(i.__webglDepthRenderbuffer,b,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(I0){Z.bindTexture(J.TEXTURE_CUBE_MAP,G0.__webglTexture),n(J.TEXTURE_CUBE_MAP,P);for(let J0=0;J0<6;J0++)if(P.mipmaps.length>0)for(let U0=0;U0<P.mipmaps.length;U0++)k0(i.__webglFramebuffer[J0][U0],b,P,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,U0);else k0(i.__webglFramebuffer[J0],b,P,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0);if(I(P))M(J.TEXTURE_CUBE_MAP);else if(P.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,P.mipmaps.length-1);Z.unbindTexture()}else if(q0){for(let J0=0,U0=W0.length;J0<U0;J0++){let C0=W0[J0],c0=K.get(C0),m=J.TEXTURE_2D;if(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)m=b.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(m,c0.__webglTexture),n(m,C0),k0(i.__webglFramebuffer,b,C0,J.COLOR_ATTACHMENT0+J0,m,0),I(C0))M(m)}Z.unbindTexture()}else{let J0=J.TEXTURE_2D;if(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)J0=b.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(J0,G0.__webglTexture),n(J0,P),P.mipmaps.length>0)for(let U0=0;U0<P.mipmaps.length;U0++)k0(i.__webglFramebuffer[U0],b,P,J.COLOR_ATTACHMENT0,J0,U0);else k0(i.__webglFramebuffer,b,P,J.COLOR_ATTACHMENT0,J0,0);if(I(P))M(J0);else if(P.mipmaps.length>0)J.texParameteri(J0,J.TEXTURE_MAX_LEVEL,P.mipmaps.length-1);Z.unbindTexture()}if(b.depthBuffer)n0(b)}function X6(b){let P=b.textures;for(let i=0,G0=P.length;i<G0;i++){let W0=P[i];if(I(W0)&&W0.mipmapsAutoUpdate===!0){let I0=k(b),q0=K.get(W0).__webglTexture;Z.bindTexture(I0,q0),M(I0),Z.unbindTexture()}}}let w0=[];function o0(b){if(b.samples>0){if(u0(b)===!1){let{textures:P,width:i,height:G0}=b,W0=J.COLOR_BUFFER_BIT,I0=b.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,q0=K.get(b),J0=P.length>1;if(J0)for(let C0=0;C0<P.length;C0++)Z.bindFramebuffer(J.FRAMEBUFFER,q0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+C0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,q0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+C0,J.TEXTURE_2D,null,0);if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,q0.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,q0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,q0.__webglFramebuffer);for(let C0=0;C0<P.length;C0++){if(b.resolveDepthBuffer){if(b.depthBuffer)W0|=J.DEPTH_BUFFER_BIT;if(b.stencilBuffer&&b.resolveStencilBuffer)W0|=J.STENCIL_BUFFER_BIT}if(J0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,q0.__webglColorRenderbuffer[C0]);let c0=K.get(P[C0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,c0,0)}if(J.blitFramebuffer(0,0,i,G0,0,0,i,G0,W0,J.NEAREST),W===!0){if(w0.length=0,w0.push(J.COLOR_ATTACHMENT0+C0),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1)w0.push(I0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,w0)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J0)for(let C0=0;C0<P.length;C0++){Z.bindFramebuffer(J.FRAMEBUFFER,q0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+C0,J.RENDERBUFFER,q0.__webglColorRenderbuffer[C0]);let c0=K.get(P[C0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,q0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+C0,J.TEXTURE_2D,c0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,q0.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&W){let P=b.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[P])}}}function B0(b){return Math.min($.maxSamples,b.samples)}function u0(b){let P=K.get(b);return b.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function P0(b){let P=H.render.frame;if(G.get(b)!==P)G.set(b,P),b.update()}function t0(b,P){let{colorSpace:i,format:G0,type:W0}=b;if(b.isCompressedTexture===!0||b.isVideoTexture===!0)return P;if(i!==rK&&i!==p8)if(I6.getTransfer(i)===j6){if(G0!==I8||W0!==N8)H6("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Y6("WebGLTextures: Unsupported texture color space:",i);return P}function M6(b){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement)X.width=b.naturalWidth||b.width,X.height=b.naturalHeight||b.height;else if(typeof VideoFrame<"u"&&b instanceof VideoFrame)X.width=b.displayWidth,X.height=b.displayHeight;else X.width=b.width,X.height=b.height;return X}this.allocateTextureUnit=p,this.resetTextureUnits=x,this.getTextureUnits=d,this.setTextureUnits=c,this.setTexture2D=r,this.setTexture2DArray=o,this.setTexture3D=Z0,this.setTextureCube=X0,this.rebindTextures=g0,this.setupRenderTarget=l,this.updateRenderTargetMipmap=X6,this.updateMultisampleRenderTarget=o0,this.setupDepthRenderbuffer=n0,this.setupFrameBufferTexture=k0,this.useMultisampledRTT=u0,this.dispose=g}function cF(J,Q){function Z(K,$=p8){let Y,H=I6.getTransfer($);if(K===N8)return J.UNSIGNED_BYTE;if(K===RK)return J.UNSIGNED_SHORT_4_4_4_4;if(K===VK)return J.UNSIGNED_SHORT_5_5_5_1;if(K===x5)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===g5)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===h5)return J.BYTE;if(K===b5)return J.SHORT;if(K===A7)return J.UNSIGNED_SHORT;if(K===DK)return J.INT;if(K===t8)return J.UNSIGNED_INT;if(K===P8)return J.FLOAT;if(K===T8)return J.HALF_FLOAT;if(K===p5)return J.ALPHA;if(K===m5)return J.RGB;if(K===I8)return J.RGBA;if(K===r9)return J.DEPTH_COMPONENT;if(K===O9)return J.DEPTH_STENCIL;if(K===xJ)return J.RED;if(K===C7)return J.RED_INTEGER;if(K===t9)return J.RG;if(K===qK)return J.RG_INTEGER;if(K===BK)return J.RGBA_INTEGER;if(K===gQ||K===pQ||K===mQ||K===lQ)if(H===j6)if(Y=Q.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if(K===gQ)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===pQ)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===mQ)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===lQ)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Q.get("WEBGL_compressed_texture_s3tc"),Y!==null){if(K===gQ)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===pQ)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===mQ)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===lQ)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===IK||K===LK||K===MK||K===_K)if(Y=Q.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if(K===IK)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===LK)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===MK)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===_K)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===AK||K===CK||K===kK||K===PK||K===TK||K===dQ||K===wK)if(Y=Q.get("WEBGL_compressed_texture_etc"),Y!==null){if(K===AK||K===CK)return H===j6?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if(K===kK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC;if(K===PK)return Y.COMPRESSED_R11_EAC;if(K===TK)return Y.COMPRESSED_SIGNED_R11_EAC;if(K===dQ)return Y.COMPRESSED_RG11_EAC;if(K===wK)return Y.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===zK||K===SK||K===jK||K===vK||K===fK||K===yK||K===hK||K===bK||K===xK||K===gK||K===pK||K===mK||K===lK||K===dK)if(Y=Q.get("WEBGL_compressed_texture_astc"),Y!==null){if(K===zK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===SK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===jK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===vK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===fK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===yK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===hK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===bK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===xK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===gK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===pK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===mK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===lK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===dK)return H===j6?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===uK||K===cK||K===nK)if(Y=Q.get("EXT_texture_compression_bptc"),Y!==null){if(K===uK)return H===j6?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===cK)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===nK)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===sK||K===iK||K===uQ||K===oK)if(Y=Q.get("EXT_texture_compression_rgtc"),Y!==null){if(K===sK)return Y.COMPRESSED_RED_RGTC1_EXT;if(K===iK)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===uQ)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===oK)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===a9)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:Z}}var nF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sF=`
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

}`;class sH{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new aQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new w8({vertexShader:nF,fragmentShader:sF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new G6(new M9(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iH extends D9{constructor(J,Q){super();let Z=this,K=null,$=1,Y=null,H="local-floor",U=1,W=null,X=null,G=null,F=null,D=null,V=null,R=typeof XRWebGLBinding<"u",L=new sH,E={},N=Q.getContextAttributes(),q=null,I=null,M=[],k=[],C=new r0,O=null,B=null,_=new D8;_.viewport=new k6;let j=new D8;j.viewport=new k6;let z=[_,j],f=new C$,T=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(p){let Q0=M[p];if(Q0===void 0)Q0=new w7,M[p]=Q0;return Q0.getTargetRaySpace()},this.getControllerGrip=function(p){let Q0=M[p];if(Q0===void 0)Q0=new w7,M[p]=Q0;return Q0.getGripSpace()},this.getHand=function(p){let Q0=M[p];if(Q0===void 0)Q0=new w7,M[p]=Q0;return Q0.getHandSpace()};function g(p){let Q0=k.indexOf(p.inputSource);if(Q0===-1)return;let r=M[Q0];if(r!==void 0)r.update(p.inputSource,p.frame,W||Y),r.dispatchEvent({type:p.type,data:p.inputSource})}function y(){K.removeEventListener("select",g),K.removeEventListener("selectstart",g),K.removeEventListener("selectend",g),K.removeEventListener("squeeze",g),K.removeEventListener("squeezestart",g),K.removeEventListener("squeezeend",g),K.removeEventListener("end",y),K.removeEventListener("inputsourceschange",A);for(let p=0;p<M.length;p++){let Q0=k[p];if(Q0===null)continue;k[p]=null,M[p].disconnect(Q0)}T=null,S=null,L.reset();for(let p in E)delete E[p];if(J.setRenderTarget(q),D=null,F=null,G=null,K=null,I=null,c.stop(),Z.isPresenting=!1,J.setPixelRatio(O),J.setSize(C.width,C.height,!1),B!==null){let p=B.camera;p.fov=B.fov,p.zoom=B.zoom,p.updateProjectionMatrix(),B=null}Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(p){if($=p,Z.isPresenting===!0)H6("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(p){if(H=p,Z.isPresenting===!0)H6("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return W||Y},this.setReferenceSpace=function(p){W=p},this.getBaseLayer=function(){return F!==null?F:D},this.getBinding=function(){if(G===null&&R)G=new XRWebGLBinding(K,Q);return G},this.getFrame=function(){return V},this.getSession=function(){return K},this.setSession=async function(p){if(K=p,K!==null){if(q=J.getRenderTarget(),K.addEventListener("select",g),K.addEventListener("selectstart",g),K.addEventListener("selectend",g),K.addEventListener("squeeze",g),K.addEventListener("squeezestart",g),K.addEventListener("squeezeend",g),K.addEventListener("end",y),K.addEventListener("inputsourceschange",A),N.xrCompatible!==!0)await Q.makeXRCompatible();if(O=J.getPixelRatio(),J.getSize(C),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let r={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:$};D=new XRWebGLLayer(K,Q,r),K.updateRenderState({baseLayer:D}),J.setPixelRatio(1),J.setSize(D.framebufferWidth,D.framebufferHeight,!1),I=new F8(D.framebufferWidth,D.framebufferHeight,{format:I8,type:N8,colorSpace:J.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:D.ignoreDepthValues===!1,resolveStencilBuffer:D.ignoreDepthValues===!1,storeMultisampledDepthBuffer:D.ignoreDepthValues===!1,storeMultisampledStencilBuffer:D.ignoreDepthValues===!1})}else{let r=null,o=null,Z0=null;if(N.depth)Z0=N.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,r=N.stencil?O9:r9,o=N.stencil?a9:t8;let X0={colorFormat:Q.RGBA8,depthFormat:Z0,scaleFactor:$};G=this.getBinding(),F=G.createProjectionLayer(X0),K.updateRenderState({layers:[F]}),J.setPixelRatio(1),J.setSize(F.textureWidth,F.textureHeight,!1),I=new F8(F.textureWidth,F.textureHeight,{format:I8,type:N8,depthTexture:new J9(F.textureWidth,F.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:N.stencil,colorSpace:J.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(U),W=null,Y=await K.requestReferenceSpace(H),c.setContext(K),c.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function A(p){for(let Q0=0;Q0<p.removed.length;Q0++){let r=p.removed[Q0],o=k.indexOf(r);if(o>=0)k[o]=null,M[o].disconnect(r)}for(let Q0=0;Q0<p.added.length;Q0++){let r=p.added[Q0],o=k.indexOf(r);if(o===-1){for(let X0=0;X0<M.length;X0++)if(X0>=k.length){k.push(r),o=X0;break}else if(k[X0]===null){k[X0]=r,o=X0;break}if(o===-1)break}let Z0=M[o];if(Z0)Z0.connect(r)}}function h(p,Q0){if(Q0===null)p.matrixWorld.copy(p.matrix);else p.matrixWorld.multiplyMatrices(Q0.matrixWorld,p.matrix);p.matrixWorldInverse.copy(p.matrixWorld).invert()}this.updateCamera=function(p){if(K===null)return;let{near:Q0,far:r}=p;if(L.texture!==null){if(L.depthNear>0)Q0=L.depthNear;if(L.depthFar>0)r=L.depthFar}if(f.near=j.near=_.near=Q0,f.far=j.far=_.far=r,T!==f.near||S!==f.far)K.updateRenderState({depthNear:f.near,depthFar:f.far}),T=f.near,S=f.far;f.layers.mask=p.layers.mask|6,_.layers.mask=f.layers.mask&-5,j.layers.mask=f.layers.mask&-3;let o=p.parent,Z0=f.cameras;h(f,o);for(let X0=0;X0<Z0.length;X0++)h(Z0[X0],o);if(f.projectionMatrix.copy(_.projectionMatrix),f.projectionMatrixInverse.copy(_.projectionMatrixInverse),B===null&&p.isPerspectiveCamera)B={camera:p,fov:p.fov,zoom:p.zoom};v(p,f,o)};function v(p,Q0,r){if(r===null)p.matrix.copy(Q0.matrixWorld);else p.matrix.copy(r.matrixWorld),p.matrix.invert(),p.matrix.multiply(Q0.matrixWorld);if(p.matrix.decompose(p.position,p.quaternion,p.scale),p.updateMatrixWorld(!0),p.projectionMatrix.copy(Q0.projectionMatrix),p.projectionMatrixInverse.copy(Q0.projectionMatrixInverse),p.isPerspectiveCamera)p.fov=fQ*2*Math.atan(1/p.projectionMatrix.elements[5]),p.zoom=1}this.getCamera=function(){return f},this.getFoveation=function(){if(F===null&&D===null)return;return U},this.setFoveation=function(p){if(U=p,F!==null)F.fixedFoveation=p;if(D!==null&&D.fixedFoveation!==void 0)D.fixedFoveation=p},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(f)},this.getCameraTexture=function(p){return E[p]};let x=null;function d(p,Q0){if(X=Q0.getViewerPose(W||Y),V=Q0,X!==null){let r=X.views;if(D!==null)J.setRenderTargetFramebuffer(I,D.framebuffer),J.setRenderTarget(I);let o=!1;if(r.length!==f.cameras.length)f.cameras.length=0,o=!0;for(let N0=0;N0<r.length;N0++){let L0=r[N0],n=null;if(D!==null)n=D.getViewport(L0);else{let O0=G.getViewSubImage(F,L0);if(n=O0.viewport,N0===0)J.setRenderTargetTextures(I,O0.colorTexture,O0.depthStencilTexture),J.setRenderTarget(I)}let Y0=z[N0];if(Y0===void 0)Y0=new D8,Y0.layers.enable(N0),Y0.viewport=new k6,z[N0]=Y0;if(Y0.matrix.fromArray(L0.transform.matrix),Y0.matrix.decompose(Y0.position,Y0.quaternion,Y0.scale),Y0.projectionMatrix.fromArray(L0.projectionMatrix),Y0.projectionMatrixInverse.copy(Y0.projectionMatrix).invert(),Y0.viewport.set(n.x,n.y,n.width,n.height),N0===0)f.matrix.copy(Y0.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale);if(o===!0)f.cameras.push(Y0)}let Z0=K.enabledFeatures;if(Z0&&Z0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&R){G=Z.getBinding();let N0=G.getDepthInformation(r[0]);if(N0&&N0.isValid&&N0.texture)L.init(N0,K.renderState)}if(Z0&&Z0.includes("camera-access")&&R){J.state.unbindTexture(),G=Z.getBinding();for(let N0=0;N0<r.length;N0++){let L0=r[N0].camera;if(L0){let n=E[L0];if(!n)n=new aQ,E[L0]=n;let Y0=G.getCameraImage(L0);n.sourceTexture=Y0}}}}for(let r=0;r<M.length;r++){let o=k[r],Z0=M[r];if(o!==null&&Z0!==void 0)Z0.update(o,Q0,W||Y)}if(x)x(p,Q0);if(Q0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:Q0});V=null}let c=new SH;c.setAnimationLoop(d),this.setAnimationLoop=function(p){x=p},this.dispose=function(){}}}var iF=new C6,oH=new N6;oH.set(-1,0,0,0,1,0,0,0,1);function oF(J,Q){function Z(E,N){if(E.matrixAutoUpdate===!0)E.updateMatrix();N.value.copy(E.matrix)}function K(E,N){if(N.color.getRGB(E.fogColor.value,G$(J)),N.isFog)E.fogNear.value=N.near,E.fogFar.value=N.far;else if(N.isFogExp2)E.fogDensity.value=N.density}function $(E,N,q,I,M){if(N.isNodeMaterial)N.uniformsNeedUpdate=!1;else if(N.isMeshBasicMaterial)Y(E,N);else if(N.isMeshLambertMaterial){if(Y(E,N),N.envMap)E.envMapIntensity.value=N.envMapIntensity}else if(N.isMeshToonMaterial)Y(E,N),F(E,N);else if(N.isMeshPhongMaterial){if(Y(E,N),G(E,N),N.envMap)E.envMapIntensity.value=N.envMapIntensity}else if(N.isMeshStandardMaterial){if(Y(E,N),D(E,N),N.isMeshPhysicalMaterial)V(E,N,M)}else if(N.isMeshMatcapMaterial)Y(E,N),R(E,N);else if(N.isMeshDepthMaterial)Y(E,N);else if(N.isMeshDistanceMaterial)Y(E,N),L(E,N);else if(N.isMeshNormalMaterial)Y(E,N);else if(N.isLineBasicMaterial){if(H(E,N),N.isLineDashedMaterial)U(E,N)}else if(N.isPointsMaterial)W(E,N,q,I);else if(N.isSpriteMaterial)X(E,N);else if(N.isShadowMaterial)E.color.value.copy(N.color),E.opacity.value=N.opacity;else if(N.isShaderMaterial)N.uniformsNeedUpdate=!1}function Y(E,N){if(E.opacity.value=N.opacity,N.color)E.diffuse.value.copy(N.color);if(N.emissive)E.emissive.value.copy(N.emissive).multiplyScalar(N.emissiveIntensity);if(N.map)E.map.value=N.map,Z(N.map,E.mapTransform);if(N.alphaMap)E.alphaMap.value=N.alphaMap,Z(N.alphaMap,E.alphaMapTransform);if(N.bumpMap){if(E.bumpMap.value=N.bumpMap,Z(N.bumpMap,E.bumpMapTransform),E.bumpScale.value=N.bumpScale,N.side===U8)E.bumpScale.value*=-1}if(N.normalMap){if(E.normalMap.value=N.normalMap,Z(N.normalMap,E.normalMapTransform),E.normalScale.value.copy(N.normalScale),N.side===U8)E.normalScale.value.negate()}if(N.displacementMap)E.displacementMap.value=N.displacementMap,Z(N.displacementMap,E.displacementMapTransform),E.displacementScale.value=N.displacementScale,E.displacementBias.value=N.displacementBias;if(N.emissiveMap)E.emissiveMap.value=N.emissiveMap,Z(N.emissiveMap,E.emissiveMapTransform);if(N.specularMap)E.specularMap.value=N.specularMap,Z(N.specularMap,E.specularMapTransform);if(N.alphaTest>0)E.alphaTest.value=N.alphaTest;let q=Q.get(N),I=q.envMap,M=q.envMapRotation;if(I){if(E.envMap.value=I,E.envMapRotation.value.setFromMatrix4(iF.makeRotationFromEuler(M)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)E.envMapRotation.value.premultiply(oH);E.reflectivity.value=N.reflectivity,E.ior.value=N.ior,E.refractionRatio.value=N.refractionRatio}if(N.lightMap)E.lightMap.value=N.lightMap,E.lightMapIntensity.value=N.lightMapIntensity,Z(N.lightMap,E.lightMapTransform);if(N.aoMap)E.aoMap.value=N.aoMap,E.aoMapIntensity.value=N.aoMapIntensity,Z(N.aoMap,E.aoMapTransform)}function H(E,N){if(E.diffuse.value.copy(N.color),E.opacity.value=N.opacity,N.map)E.map.value=N.map,Z(N.map,E.mapTransform)}function U(E,N){E.dashSize.value=N.dashSize,E.totalSize.value=N.dashSize+N.gapSize,E.scale.value=N.scale}function W(E,N,q,I){if(E.diffuse.value.copy(N.color),E.opacity.value=N.opacity,E.size.value=N.size*q,E.scale.value=I*0.5,N.map)E.map.value=N.map,Z(N.map,E.uvTransform);if(N.alphaMap)E.alphaMap.value=N.alphaMap,Z(N.alphaMap,E.alphaMapTransform);if(N.alphaTest>0)E.alphaTest.value=N.alphaTest}function X(E,N){if(E.diffuse.value.copy(N.color),E.opacity.value=N.opacity,E.rotation.value=N.rotation,N.map)E.map.value=N.map,Z(N.map,E.mapTransform);if(N.alphaMap)E.alphaMap.value=N.alphaMap,Z(N.alphaMap,E.alphaMapTransform);if(N.alphaTest>0)E.alphaTest.value=N.alphaTest}function G(E,N){E.specular.value.copy(N.specular),E.shininess.value=Math.max(N.shininess,0.0001)}function F(E,N){if(N.gradientMap)E.gradientMap.value=N.gradientMap}function D(E,N){if(E.metalness.value=N.metalness,N.metalnessMap)E.metalnessMap.value=N.metalnessMap,Z(N.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=N.roughness,N.roughnessMap)E.roughnessMap.value=N.roughnessMap,Z(N.roughnessMap,E.roughnessMapTransform);if(N.envMap)E.envMapIntensity.value=N.envMapIntensity}function V(E,N,q){if(E.ior.value=N.ior,N.diffuseRoughness>0){if(E.diffuseRoughness.value=N.diffuseRoughness,N.diffuseRoughnessMap)E.diffuseRoughnessMap.value=N.diffuseRoughnessMap,Z(N.diffuseRoughnessMap,E.diffuseRoughnessMapTransform)}if(N.sheen>0){if(E.sheenColor.value.copy(N.sheenColor).multiplyScalar(N.sheen),E.sheenRoughness.value=N.sheenRoughness,N.sheenColorMap)E.sheenColorMap.value=N.sheenColorMap,Z(N.sheenColorMap,E.sheenColorMapTransform);if(N.sheenRoughnessMap)E.sheenRoughnessMap.value=N.sheenRoughnessMap,Z(N.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(N.clearcoat>0){if(E.clearcoat.value=N.clearcoat,E.clearcoatRoughness.value=N.clearcoatRoughness,N.clearcoatMap)E.clearcoatMap.value=N.clearcoatMap,Z(N.clearcoatMap,E.clearcoatMapTransform);if(N.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=N.clearcoatRoughnessMap,Z(N.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(N.clearcoatNormalMap){if(E.clearcoatNormalMap.value=N.clearcoatNormalMap,Z(N.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(N.clearcoatNormalScale),N.side===U8)E.clearcoatNormalScale.value.negate()}}if(N.dispersion>0)E.dispersion.value=N.dispersion;if(N.retroreflectivity>0)E.retroreflectivity.value=N.retroreflectivity;if(N.iridescence>0){if(E.iridescence.value=N.iridescence,E.iridescenceIOR.value=N.iridescenceIOR,E.iridescenceThicknessMinimum.value=N.iridescenceThicknessMinimum,E.iridescenceThicknessMaximum.value=N.iridescenceThicknessMaximum,N.iridescenceMap)E.iridescenceMap.value=N.iridescenceMap,Z(N.iridescenceMap,E.iridescenceMapTransform);if(N.iridescenceThicknessMap)E.iridescenceThicknessMap.value=N.iridescenceThicknessMap,Z(N.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(N.transmission>0){if(E.transmission.value=N.transmission,E.transmissionSamplerMap.value=q.texture,E.transmissionSamplerSize.value.set(q.width,q.height),N.transmissionMap)E.transmissionMap.value=N.transmissionMap,Z(N.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=N.thickness,N.thicknessMap)E.thicknessMap.value=N.thicknessMap,Z(N.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=N.attenuationDistance,E.attenuationColor.value.copy(N.attenuationColor)}if(N.anisotropy>0){if(E.anisotropyVector.value.set(N.anisotropy*Math.cos(N.anisotropyRotation),N.anisotropy*Math.sin(N.anisotropyRotation)),N.anisotropyMap)E.anisotropyMap.value=N.anisotropyMap,Z(N.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=N.specularIntensity,E.specularColor.value.copy(N.specularColor),N.specularColorMap)E.specularColorMap.value=N.specularColorMap,Z(N.specularColorMap,E.specularColorMapTransform);if(N.specularIntensityMap)E.specularIntensityMap.value=N.specularIntensityMap,Z(N.specularIntensityMap,E.specularIntensityMapTransform)}function R(E,N){if(N.matcap)E.matcap.value=N.matcap}function L(E,N){let q=Q.get(N).light;E.referencePosition.value.setFromMatrixPosition(q.matrixWorld),E.nearDistance.value=q.shadow.camera.near,E.farDistance.value=q.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:$}}function aF(J,Q,Z,K){let $={},Y={};function H(q,I){let M=I.program;K.uniformBlockBinding(q,M,$[q.id])}function U(q,I){let M=$[q.id];if(M===void 0)R(q),M=W(q),$[q.id]=M,q.addEventListener("dispose",E);let k=I.program;K.updateUBOMapping(q,k);let C=Q.render.frame;if(Y[q.id]!==C)X(q),Y[q.id]=C}function W(q){let I=J.createBuffer(),M=q.__size,k=q.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,M,k),J.bindBuffer(J.UNIFORM_BUFFER,null),I}function X(q){let I=$[q.id],M=q.uniforms,k=q.__cache;J.bindBuffer(J.UNIFORM_BUFFER,I);for(let C=0,O=M.length;C<O;C++){let B=M[C];if(Array.isArray(B))for(let _=0,j=B.length;_<j;_++)G(B[_],C,_,k);else G(B,C,0,k)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(q,I,M,k){if(D(q,I,M,k)===!0){let{__offset:C,value:O}=q;if(Array.isArray(O)){let B=0;for(let _=0;_<O.length;_++){let j=O[_],z=L(j,!0);F(j,q.__data,B),B+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else F(O,q.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,C,q.__data)}}function F(q,I,M){if(typeof q==="number"||typeof q==="boolean")I[M]=q;else if(q.isMatrix3)I[M]=q.elements[0],I[M+1]=q.elements[1],I[M+2]=q.elements[2],I[M+3]=0,I[M+4]=q.elements[3],I[M+5]=q.elements[4],I[M+6]=q.elements[5],I[M+7]=0,I[M+8]=q.elements[6],I[M+9]=q.elements[7],I[M+10]=q.elements[8],I[M+11]=0;else if(ArrayBuffer.isView(q))I.set(q.subarray(0,I.length-M),M);else q.toArray(I,M)}function D(q,I,M,k){let C=q.value,O=I+"_"+M;if(Array.isArray(C)){if(k[O]===void 0)k[O]=[];let B=k[O],_=!1;for(let j=0;j<C.length;j++)if(V(C[j],B,j)===!0)_=!0;return _}return V(C,k,O)}function V(q,I,M){if(I[M]===void 0){if(typeof q==="number"||typeof q==="boolean")I[M]=q;else if(ArrayBuffer.isView(q))I[M]=q.slice();else I[M]=q.clone();return!0}else{let k=I[M];if(typeof q==="number"||typeof q==="boolean"){if(k!==q)return I[M]=q,!0}else if(ArrayBuffer.isView(q))return!0;else if(k.equals(q)===!1)return k.copy(q),!0}return!1}function R(q){let I=q.uniforms,M=0,k=16;for(let O=0,B=I.length;O<B;O++){let _=Array.isArray(I[O])?I[O]:[I[O]];for(let j=0,z=_.length;j<z;j++){let f=_[j],T=Array.isArray(f.value)?f.value:[f.value],S=Array.isArray(I[O])||Array.isArray(f.value),g=M;for(let A=0,h=T.length;A<h;A++){let v=T[A],x=L(v,S),d=M%k,c=d%x.boundary,p=d+c;if(M+=c,p!==0&&k-p<x.storage)M+=k-p;if(A===0)g=M;M+=x.storage}let y=f.type==="int"?Int32Array:f.type==="uint"?Uint32Array:Float32Array;f.__data=new y((M-g)/Float32Array.BYTES_PER_ELEMENT),f.__offset=g}}let C=M%k;if(C>0)M+=k-C;return q.__size=M,q.__cache={},this}function L(q,I){let M={boundary:0,storage:0};if(typeof q==="number"||typeof q==="boolean")M.boundary=4,M.storage=4;else if(q.isVector2)M.boundary=8,M.storage=8;else if(q.isVector3||q.isColor)M.boundary=16,M.storage=12;else if(q.isVector4)M.boundary=16,M.storage=16;else if(q.isMatrix3)M.boundary=16,M.storage=48;else if(q.isMatrix4)M.boundary=16,M.storage=64;else if(q.isTexture)H6("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(q))M.boundary=16,M.storage=q.byteLength;else H6("WebGLRenderer: Unsupported uniform value type.",q);if(I===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function E(q){let I=q.target;I.removeEventListener("dispose",E),J.deleteBuffer($[I.id]),delete $[I.id],delete Y[I.id]}function N(){for(let q in $)J.deleteBuffer($[q]);$={},Y={}}return{bind:H,update:U,dispose:N}}var rF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Z9=null;function tF(){if(Z9===null)Z9=new e8(rF,16,16,t9,T8),Z9.name="DFG_LUT",Z9.minFilter=E8,Z9.magFilter=E8,Z9.wrapS=o9,Z9.wrapT=o9,Z9.generateMipmaps=!1,Z9.needsUpdate=!0;return Z9}class v${constructor(J={}){let{canvas:Q=i5(),context:Z=null,depth:K=!0,stencil:$=!1,alpha:Y=!1,antialias:H=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:W=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:F=!1,outputBufferType:D=N8}=J;this.isWebGLRenderer=!0;let V;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");V=Z.getContextAttributes().alpha}else V=Y;let R=D,L=new Set([BK,qK,C7]),E=new Set([N8,t8,A7,a9,RK,VK]),N=new Uint32Array(4),q=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,k=null,C=[],O=[],B=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=k8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,j=!1,z=null,f=null,T=null,S=null;this._outputColorSpace=gJ;let g=0,y=0,A=null,h=-1,v=null,x=new k6,d=new k6,c=null,p=new i0(0),Q0=0,r=Q.width,o=Q.height,Z0=1,X0=null,b0=null,N0=new k6(0,0,r,o),L0=new k6(0,0,r,o),n=!1,Y0=new u9,O0=new nQ,$0=!1,F0=!1,_0=new C6,k0=new s,z0=new k6,A0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},n0=!1;function g0(){return A===null?Z0:1}let l=Z;function X6(w,u){return Q.getContext(w,u)}let w0,o0,B0,u0,P0,t0,M6,b,P,i,G0,W0,I0,q0,J0,U0,C0,c0,m,H0,E0,M0,D0;try{let w={alpha:!0,depth:K,stencil:$,antialias:H,premultipliedAlpha:U,preserveDrawingBuffer:W,powerPreference:X,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${J5}`);if(Q.addEventListener("webglcontextlost",V0,!1),Q.addEventListener("webglcontextrestored",K6,!1),Q.addEventListener("webglcontextcreationerror",p0,!1),l===null){if(l=X6("webgl2",w),l===null)if(X6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}R0()}catch(w){throw Q.removeEventListener("webglcontextlost",V0,!1),Q.removeEventListener("webglcontextrestored",K6,!1),Q.removeEventListener("webglcontextcreationerror",p0,!1),Y6("WebGLRenderer: "+w.message),w}function R0(){if(w0=new WN(l),w0.init(),E0=new cF(l,w0),o0=new tE(l,w0,J,E0),B0=new dF(l,w0),o0.reversedDepthBuffer&&F)B0.buffers.depth.setReversed(!0);f=l.createFramebuffer(),T=l.createFramebuffer(),S=l.createFramebuffer(),u0=new NN(l),P0=new wF,t0=new uF(l,w0,B0,P0,o0,E0,u0),M6=new XN(_),b=new EW(l),M0=new aE(l,b),P=new GN(l,b,u0,M0),i=new ON(l,P,b,M0,u0),c0=new FN(l,o0,t0),J0=new eE(P0),G0=new TF(_,M6,w0,o0,M0,J0),W0=new oF(_,P0),I0=new SF,q0=new bF(w0),C0=new oE(_,M6,B0,i,V,U),U0=new lF(_,i,o0),D0=new aF(l,u0,o0,B0),m=new rE(l,w0,u0),H0=new EN(l,w0,u0),u0.programs=G0.programs,_.capabilities=o0,_.extensions=w0,_.properties=P0,_.renderLists=I0,_.shadowMap=U0,_.state=B0,_.info=u0}if(R!==N8)B=new RN(R,Q.width,Q.height,H,K,$);let S0=new iH(_,l);this.xr=S0,this.getContext=function(){return l},this.getContextAttributes=function(){return l.getContextAttributes()},this.forceContextLoss=function(){let w=w0.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=w0.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Z0},this.setPixelRatio=function(w){if(w===void 0||w===Z0)return;Z0=w,this.setSize(r,o,!1)},this.getSize=function(w){return w.set(r,o)},this.setSize=function(w,u,K0=!0){if(S0.isPresenting){H6("WebGLRenderer: Can't change size while VR device is presenting.");return}if(r=w,o=u,Q.width=Math.floor(w*Z0),Q.height=Math.floor(u*Z0),K0===!0)Q.style.width=w+"px",Q.style.height=u+"px";if(B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,w,u)},this.getDrawingBufferSize=function(w){return w.set(r*Z0,o*Z0).floor()},this.setDrawingBufferSize=function(w,u,K0){if(r=w,o=u,Z0=K0,Q.width=Math.floor(w*K0),Q.height=Math.floor(u*K0),B!==null)B.setSize(Q.width,Q.height);this.setViewport(0,0,w,u)},this.setEffects=function(w){if(R===N8){Y6("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let u=0;u<w.length;u++)if(w[u].isOutputPass===!0){H6("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(x)},this.getViewport=function(w){return w.copy(N0)},this.setViewport=function(w,u,K0,a){if(w.isVector4)N0.set(w.x,w.y,w.z,w.w);else N0.set(w,u,K0,a);B0.viewport(x.copy(N0).multiplyScalar(g0()).round())},this.getScissor=function(w){return w.copy(L0)},this.setScissor=function(w,u,K0,a){if(w.isVector4)L0.set(w.x,w.y,w.z,w.w);else L0.set(w,u,K0,a);B0.scissor(d.copy(L0).multiplyScalar(g0()).round())},this.getScissorTest=function(){return n},this.setScissorTest=function(w){B0.setScissorTest(n=w)},this.setOpaqueSort=function(w){X0=w},this.setTransparentSort=function(w){b0=w},this.getClearColor=function(w){return w.copy(C0.getClearColor())},this.setClearColor=function(){C0.setClearColor(...arguments)},this.getClearAlpha=function(){return C0.getClearAlpha()},this.setClearAlpha=function(){C0.setClearAlpha(...arguments)},this.clear=function(w=!0,u=!0,K0=!0){let a=0;if(w){let e=!1;if(A!==null){let v0=A.texture.format;e=L.has(v0)}if(e){let v0=A.texture.type,l0=E.has(v0),f0=C0.getClearColor(),x0=C0.getClearAlpha(),a0=f0.r,W6=f0.g,B6=f0.b;if(l0)N[0]=a0,N[1]=W6,N[2]=B6,N[3]=x0,l.clearBufferuiv(l.COLOR,0,N);else q[0]=a0,q[1]=W6,q[2]=B6,q[3]=x0,l.clearBufferiv(l.COLOR,0,q)}else a|=l.COLOR_BUFFER_BIT}if(u)a|=l.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K0)a|=l.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(a!==0)l.clear(a)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",V0,!1),Q.removeEventListener("webglcontextrestored",K6,!1),Q.removeEventListener("webglcontextcreationerror",p0,!1),B!==null)B.dispose();C0.dispose(),I0.dispose(),q0.dispose(),t0.dispose(),P0.dispose(),M6.dispose(),i.dispose(),P.dispose(),M0.dispose(),D0.dispose(),G0.dispose(),S0.dispose(),S0.removeEventListener("sessionstart",h9),S0.removeEventListener("sessionend",H7),n8.stop()};function V0(w){w.preventDefault(),$$("WebGLRenderer: Context Lost."),j=!0}function K6(){$$("WebGLRenderer: Context Restored."),j=!1;let w=u0.autoReset,u=U0.enabled,K0=U0.autoUpdate,a=U0.needsUpdate,e=U0.type;R0(),u0.autoReset=w,U0.enabled=u,U0.autoUpdate=K0,U0.needsUpdate=a,U0.type=e}function p0(w){Y6("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j0(w){let u=w.target;u.removeEventListener("dispose",j0),$6(u)}function $6(w){T6(w),P0.remove(w)}function T6(w){let u=P0.get(w).programs;if(u!==void 0){if(u.forEach(function(K0){G0.releaseProgram(K0)}),w.isShaderMaterial||w.isNodeMaterial)G0.releaseShaderCache(w)}}this.renderBufferDirect=function(w,u,K0,a,e,v0){if(u===null)u=A0;let l0=e.isMesh&&e.matrixWorld.determinantAffine()<0,f0=YX(w,u,K0,a,e);B0.setMaterial(a,l0);let x0=K0.index,a0=1;if(a.wireframe===!0){if(x0=P.getWireframeAttribute(K0),x0===void 0)return;a0=2}let W6=K0.drawRange,B6=K0.attributes.position,s0=W6.start*a0,V6=(W6.start+W6.count)*a0;if(v0!==null)s0=Math.max(s0,v0.start*a0),V6=Math.min(V6,(v0.start+v0.count)*a0);if(x0!==null)s0=Math.max(s0,0),V6=Math.min(V6,x0.count);else if(B6!==void 0&&B6!==null)s0=Math.max(s0,0),V6=Math.min(V6,B6.count);let p6=V6-s0;if(p6<0||p6===1/0)return;M0.setup(e,a,f0,K0,x0);let v6,S6=m;if(x0!==null)v6=b.get(x0),S6=H0,S6.setIndex(v6);if(e.isMesh)if(a.wireframe===!0)B0.setLineWidth(a.wireframeLinewidth*g0()),S6.setMode(l.LINES);else S6.setMode(l.TRIANGLES);else if(e.isLine){let K8=a.linewidth;if(K8===void 0)K8=1;if(B0.setLineWidth(K8*g0()),e.isLineSegments)S6.setMode(l.LINES);else if(e.isLineLoop)S6.setMode(l.LINE_LOOP);else S6.setMode(l.LINE_STRIP)}else if(e.isPoints)S6.setMode(l.POINTS);else if(e.isSprite)S6.setMode(l.TRIANGLES);if(e.isBatchedMesh)if(!w0.get("WEBGL_multi_draw")){let{_multiDrawStarts:K8,_multiDrawCounts:d0,_multiDrawCount:G8}=e,P6=x0?b.get(x0).bytesPerElement:1,b9=P0.get(a).currentProgram.getUniforms();for(let $8=0;$8<G8;$8++)b9.setValue(l,"_gl_DrawID",$8),S6.render(K8[$8]/P6,d0[$8])}else S6.renderMultiDraw(e._multiDrawStarts,e._multiDrawCounts,e._multiDrawCount);else if(e.isInstancedMesh)S6.renderInstances(s0,p6,e.count);else if(K0.isInstancedBufferGeometry){let K8=K0._maxInstanceCount!==void 0?K0._maxInstanceCount:1/0,d0=Math.min(K0.instanceCount,K8);S6.renderInstances(s0,p6,d0)}else S6.render(s0,p6)};function Q8(w,u,K0,a){if(z!==null&&w.isNodeMaterial)z.setObject(a,w);if($0===!0)J0.setState(w,K0,!1);if(w.transparent===!0&&w.side===g6&&w.forceSinglePass===!1)w.side=U8,w.needsUpdate=!0,U7(w,u,a),w.side=hJ,w.needsUpdate=!0,U7(w,u,a),w.side=g6;else U7(w,u,a)}this.compile=function(w,u,K0=null){if(K0===null)K0=w;if(z!==null)z.renderStart(w,u,K0);if(k=q0.get(K0),k.init(u),O.push(k),K0.traverseVisible(function(e){if(e.isLight&&e.layers.test(u.layers)){if(k.pushLight(e),e.castShadow)k.pushShadow(e)}}),w!==K0)w.traverseVisible(function(e){if(e.isLight&&e.layers.test(u.layers)){if(k.pushLight(e),e.castShadow)k.pushShadow(e)}});if(k.setupLights(),z!==null)z.updateLights(k.state.lightsArray);if(F0=this.localClippingEnabled,$0=J0.init(this.clippingPlanes,F0),$0===!0)J0.setGlobalState(this.clippingPlanes,u);if(z!==null)U0.render(k.state.shadowsArray,K0,u);let a=new Set;if(w.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let v0=e.material;if(v0)if(Array.isArray(v0))for(let l0=0;l0<v0.length;l0++){let f0=v0[l0];Q8(f0,K0,u,e),a.add(f0)}else Q8(v0,K0,u,e),a.add(v0)}),k=O.pop(),z!==null)z.renderEnd();return a},this.compileAsync=function(w,u,K0=null){let a=this.compile(w,u,K0);return new Promise((e)=>{function v0(){if(a.forEach(function(l0){let x0=P0.get(l0).currentProgram;if(x0===void 0||x0.isReady())a.delete(l0)}),a.size===0){e(w);return}setTimeout(v0,10)}if(w0.get("KHR_parallel_shader_compile")!==null)v0();else setTimeout(v0,10)})};let c8=null;function y9(w){if(c8)c8(w)}function h9(){n8.stop()}function H7(){n8.start()}let n8=new SH;if(n8.setAnimationLoop(y9),typeof self<"u")n8.setContext(self);this.setAnimationLoop=function(w){c8=w,S0.setAnimationLoop(w),w===null?n8.stop():n8.start()},S0.addEventListener("sessionstart",h9),S0.addEventListener("sessionend",H7),this.render=function(w,u){if(u!==void 0&&u.isCamera!==!0){Y6("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(z!==null)z.renderStart(w,u);let K0=S0.enabled===!0&&S0.isPresenting===!0,a=B!==null&&(A===null||K0)&&B.begin(_,A);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(u.parent===null&&u.matrixWorldAutoUpdate===!0)u.updateMatrixWorld();if(S0.enabled===!0&&S0.isPresenting===!0&&(B===null||B.isCompositing()===!1)){if(S0.cameraAutoUpdate===!0)S0.updateCamera(u);u=S0.getCamera()}if(w.isScene===!0)w.onBeforeRender(_,w,u,A);if(k=q0.get(w,O.length),k.init(u),k.state.textureUnits=t0.getTextureUnits(),O.push(k),_0.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),u.isArrayCamera)O0.setFromArrayCamera(u);else Y0.setFromProjectionMatrix(_0,K$,u.reversedDepth);if(F0=this.localClippingEnabled,$0=J0.init(this.clippingPlanes,F0),M=I0.get(w,C.length),M.init(),C.push(M),this.info.render.frame++,S0.enabled===!0&&S0.isPresenting===!0){let l0=_.xr.getDepthSensingMesh();if(l0!==null)VJ(l0,u,-1/0,_.sortObjects)}if(VJ(w,u,0,_.sortObjects),M.finish(),z!==null)z.updateLights(k.state.lightsArray);if(_.sortObjects===!0)M.sort(X0,b0);if(n0=S0.enabled===!1||S0.isPresenting===!1||S0.hasDepthSensing()===!1,n0)C0.addToRenderList(M,w);if(this.info.autoReset===!0)this.info.reset();if($0===!0)J0.beginShadows();let e=k.state.shadowsArray;if(U0.render(e,w,u),$0===!0)J0.endShadows();if((a&&B.hasRenderPass())===!1){let{opaque:l0,transmissive:f0}=M;if(k.setupLights(),u.isArrayCamera){let x0=u.cameras;if(f0.length>0)for(let a0=0,W6=x0.length;a0<W6;a0++){let B6=x0[a0];XY(l0,f0,w,B6)}if(n0)C0.render(w);for(let a0=0,W6=x0.length;a0<W6;a0++){let B6=x0[a0];UY(M,w,B6,B6.viewport)}}else{if(f0.length>0)XY(l0,f0,w,u);if(n0)C0.render(w);UY(M,w,u)}}if(A!==null&&y===0)t0.updateMultisampleRenderTarget(A),t0.updateRenderTargetMipmap(A);if(a)B.end(_);if(w.isScene===!0)w.onAfterRender(_,w,u);if(M0.resetDefaultState(),h=-1,v=null,O.pop(),O.length>0){if(k=O[O.length-1],t0.setTextureUnits(k.state.textureUnits),$0===!0)J0.setGlobalState(_.clippingPlanes,k.state.camera)}else k=null;if(C.pop(),C.length>0)M=C[C.length-1];else M=null;if(z!==null)z.renderEnd()};function VJ(w,u,K0,a){if(w.visible===!1)return;if(w.layers.test(u.layers)){if(w.isGroup)K0=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(u)}else if(w.isLight){if(k.pushLight(w),w.castShadow)k.pushShadow(w)}else if(w.isSprite){let l0=u.isArrayCamera?O0:Y0;if(!w.frustumCulled||w.intersectsFrustum(l0)){if(a)z0.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_0);let f0=i.update(w),x0=w.material;if(x0.visible)M.push(w,f0,x0,K0,z0.z,null,u)}}else if(w.isMesh||w.isLine||w.isPoints){let l0=u.isArrayCamera?O0:Y0;if(!w.frustumCulled||w.intersectsFrustum(l0)){let f0=i.update(w),x0=w.material;if(a){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();z0.copy(w.boundingSphere.center)}else{if(f0.boundingSphere===null)f0.computeBoundingSphere();z0.copy(f0.boundingSphere.center)}z0.applyMatrix4(w.matrixWorld).applyMatrix4(_0)}if(Array.isArray(x0)){let a0=f0.groups;for(let W6=0,B6=a0.length;W6<B6;W6++){let s0=a0[W6],V6=x0[s0.materialIndex];if(V6&&V6.visible)M.push(w,f0,V6,K0,z0.z,s0,u)}}else if(x0.visible)M.push(w,f0,x0,K0,z0.z,null,u)}}}let v0=w.children;for(let l0=0,f0=v0.length;l0<f0;l0++)VJ(v0[l0],u,K0,a)}function UY(w,u,K0,a){let{opaque:e,transmissive:v0,transparent:l0}=w;if(k.setupLightsView(K0),$0===!0)J0.setGlobalState(_.clippingPlanes,K0);if(a)B0.viewport(x.copy(a));if(e.length>0)JQ(e,u,K0);if(v0.length>0)JQ(v0,u,K0);if(l0.length>0)JQ(l0,u,K0);B0.buffers.depth.setTest(!0),B0.buffers.depth.setMask(!0),B0.buffers.color.setMask(!0),B0.setPolygonOffset(!1)}function XY(w,u,K0,a){if((K0.isScene===!0?K0.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[a.id]===void 0){let s0=w0.has("EXT_color_buffer_half_float")||w0.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[a.id]=new F8(1,1,{generateMipmaps:!0,type:s0?T8:N8,minFilter:g8,samples:Math.max(4,o0.samples),stencilBuffer:$,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:I6.workingColorSpace})}let v0=k.state.transmissionRenderTarget[a.id],l0=a.viewport||x;v0.setSize(l0.z*_.transmissionResolutionScale,l0.w*_.transmissionResolutionScale);let f0=_.getRenderTarget(),x0=_.getActiveCubeFace(),a0=_.getActiveMipmapLevel();if(_.setRenderTarget(v0),_.getClearColor(p),Q0=_.getClearAlpha(),Q0<1)_.setClearColor(16777215,0.5);if(_.clear(),n0)C0.render(K0);let W6=_.toneMapping;_.toneMapping=k8;let B6=a.viewport;if(a.viewport!==void 0)a.viewport=void 0;if(k.setupLightsView(a),$0===!0)J0.setGlobalState(_.clippingPlanes,a);if(JQ(w,K0,a),t0.updateMultisampleRenderTarget(v0),t0.updateRenderTargetMipmap(v0),w0.has("WEBGL_multisampled_render_to_texture")===!1){let s0=!1;for(let V6=0,p6=u.length;V6<p6;V6++){let v6=u[V6],{object:S6,geometry:K8,material:d0,group:G8}=v6;if(d0.side===g6&&S6.layers.test(a.layers)){let P6=d0.side;d0.side=U8,d0.needsUpdate=!0,WY(S6,K0,a,K8,d0,G8),d0.side=P6,d0.needsUpdate=!0,s0=!0}}if(s0===!0)t0.updateMultisampleRenderTarget(v0),t0.updateRenderTargetMipmap(v0)}if(_.setRenderTarget(f0,x0,a0),_.setClearColor(p,Q0),B6!==void 0)a.viewport=B6;_.toneMapping=W6}function JQ(w,u,K0){let a=u.isScene===!0?u.overrideMaterial:null;for(let e=0,v0=w.length;e<v0;e++){let l0=w[e],{object:f0,geometry:x0,group:a0}=l0,W6=l0.material;if(W6.allowOverride===!0&&a!==null)W6=a;if(f0.layers.test(K0.layers))WY(f0,u,K0,x0,W6,a0)}}function WY(w,u,K0,a,e,v0){if(z!==null&&e.isNodeMaterial)z.setObject(w,e);if(w.onBeforeRender(_,u,K0,a,e,v0),w.modelViewMatrix.multiplyMatrices(K0.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),e.onBeforeRender(_,u,K0,a,w,v0),e.transparent===!0&&e.side===g6&&e.forceSinglePass===!1)e.side=U8,e.needsUpdate=!0,_.renderBufferDirect(K0,u,a,e,w,v0),e.side=hJ,e.needsUpdate=!0,_.renderBufferDirect(K0,u,a,e,w,v0),e.side=g6;else _.renderBufferDirect(K0,u,a,e,w,v0);w.onAfterRender(_,u,K0,a,e,v0)}function GY(w){let u=0;for(let K0 of w)if(K0.texture!==null)u++;return u}function U7(w,u,K0){if(u.isScene!==!0)u=A0;let a=P0.get(w),e=k.state.lights,v0=k.state.shadowsArray,l0=e.state.version,f0=G0.getParameters(w,e.state,v0,u,K0,k.state.lightProbeGridArray),x0=G0.getProgramCacheKey(f0),a0=a.programs;a.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?u.environment:null,a.fog=u.fog;let W6=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(a.envMap=M6.get(w.envMap||a.environment,W6),a.envMapRotation=a.environment!==null&&w.envMap===null?u.environmentRotation:w.envMapRotation,a0===void 0)w.addEventListener("dispose",j0),a0=new Map,a.programs=a0,a.programVariants=new Map;let B6=a0.get(x0);if(B6!==void 0){if(a.currentProgram===B6&&a.lightsStateVersion===l0)return NY(w,f0),B6}else{if(f0.uniforms=G0.getUniforms(w),z!==null&&w.isNodeMaterial)z.build(w,K0,f0);w.onBeforeCompile(f0,_),B6=G0.acquireProgram(f0,x0),a0.set(x0,B6),a.uniforms=f0.uniforms}let s0=a.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)s0.clippingPlanes=J0.uniform;if(NY(w,f0),a.needsLights=UX(w),a.lightsStateVersion=l0,a.needsLights)s0.ambientLightColor.value=e.state.ambient,s0.sunLights.value=e.state.sun,s0.sunLightShadows.value=e.state.sunShadow,s0.directionalLights.value=e.state.directional,s0.directionalLightShadows.value=e.state.directionalShadow,s0.spotLights.value=e.state.spot,s0.spotLightShadows.value=e.state.spotShadow,s0.rectAreaLights.value=e.state.rectArea,s0.ltc_1.value=e.state.rectAreaLTC1,s0.ltc_2.value=e.state.rectAreaLTC2,s0.pointLights.value=e.state.point,s0.pointLightShadows.value=e.state.pointShadow,s0.hemisphereLights.value=e.state.hemi,s0.sunShadowMatrix.value=e.state.sunShadowMatrix,s0.sunShadowCascade.value=e.state.sunShadowCascade,s0.directionalShadowMatrix.value=e.state.directionalShadowMatrix,s0.spotLightMatrix.value=e.state.spotLightMatrix,s0.spotLightMap.value=e.state.spotLightMap,s0.pointShadowMatrix.value=e.state.pointShadowMatrix;return a.numLightProbeGrids=GY(k.state.lightProbeGridArray),a.currentProgram=B6,a.uniformsList=null,B6}function $X(w,u,K0,a,e){let v0=P0.get(w),l0=v0.currentProgram.id+","+a+","+e,f0=v0.programVariants.get(l0);if(f0===void 0)f0=U7(w,u,K0),v0.programVariants.set(l0,f0);else v0.currentProgram=f0,v0.uniformsList=null,v0.outputColorSpace=a,v0.toneMapping=e;return f0}function EY(w){if(w.uniformsList===null){let u=w.currentProgram.getUniforms();w.uniformsList=b7.seqWithValue(u.seq,w.uniforms)}return w.uniformsList}function NY(w,u){let K0=P0.get(w);K0.outputColorSpace=u.outputColorSpace,K0.batching=u.batching,K0.batchingColor=u.batchingColor,K0.instancing=u.instancing,K0.instancingColor=u.instancingColor,K0.instancingMorph=u.instancingMorph,K0.skinning=u.skinning,K0.morphTargets=u.morphTargets,K0.morphNormals=u.morphNormals,K0.morphColors=u.morphColors,K0.morphTargetsCount=u.morphTargetsCount,K0.numClippingPlanes=u.numClippingPlanes,K0.numIntersection=u.numClipIntersection,K0.vertexAlphas=u.vertexAlphas,K0.vertexTangents=u.vertexTangents,K0.toneMapping=u.toneMapping}function YX(w,u,K0,a,e){if(u.isScene!==!0)u=A0;t0.resetTextureUnits();let v0=u.fog,l0=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?u.environment:null,f0=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:I6.workingColorSpace,x0=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,a0=M6.get(a.envMap||l0,x0),W6=a.vertexColors===!0&&!!K0.attributes.color&&K0.attributes.color.itemSize===4,B6=!!K0.attributes.tangent&&(!!a.normalMap||a.anisotropy>0),s0=!!K0.morphAttributes.position,V6=!!K0.morphAttributes.normal,p6=!!K0.morphAttributes.color,v6=k8;if(a.toneMapped){if(A===null||A.isXRRenderTarget===!0)v6=_.toneMapping}let S6=K0.morphAttributes.position||K0.morphAttributes.normal||K0.morphAttributes.color,K8=S6!==void 0?S6.length:0,d0=P0.get(a),G8=k.state.lights;if($0===!0){if(F0===!0||w!==v){let h6=w===v&&a.id===h;J0.setState(a,w,h6)}}let P6=!1,b9=!1;if(a.version===d0.__version){if(d0.needsLights&&d0.lightsStateVersion!==G8.state.version)P6=!0;else if(e.isBatchedMesh&&d0.batching===!1)P6=!0;else if(!e.isBatchedMesh&&d0.batching===!0)P6=!0;else if(e.isBatchedMesh&&d0.batchingColor===!0&&e._colorsTexture===null)P6=!0;else if(e.isBatchedMesh&&d0.batchingColor===!1&&e._colorsTexture!==null)P6=!0;else if(e.isInstancedMesh&&d0.instancing===!1)P6=!0;else if(!e.isInstancedMesh&&d0.instancing===!0)P6=!0;else if(e.isSkinnedMesh&&d0.skinning===!1)P6=!0;else if(!e.isSkinnedMesh&&d0.skinning===!0)P6=!0;else if(e.isInstancedMesh&&d0.instancingColor===!0&&e.instanceColor===null)P6=!0;else if(e.isInstancedMesh&&d0.instancingColor===!1&&e.instanceColor!==null)P6=!0;else if(e.isInstancedMesh&&d0.instancingMorph===!0&&e.morphTexture===null)P6=!0;else if(e.isInstancedMesh&&d0.instancingMorph===!1&&e.morphTexture!==null)P6=!0;else if(d0.envMap!==a0)P6=!0;else if(a.fog===!0&&d0.fog!==v0)P6=!0;else if(d0.numClippingPlanes!==void 0&&(d0.numClippingPlanes!==J0.numPlanes||d0.numIntersection!==J0.numIntersection))P6=!0;else if(d0.vertexAlphas!==W6)P6=!0;else if(d0.vertexTangents!==B6)P6=!0;else if(d0.morphTargets!==s0)P6=!0;else if(d0.morphNormals!==V6)P6=!0;else if(d0.morphColors!==p6)P6=!0;else if(d0.morphTargetsCount!==K8)P6=!0;else if(d0.numLightProbeGrids!==GY(k.state.lightProbeGridArray))P6=!0;else if(d0.outputColorSpace!==f0||d0.toneMapping!==v6)b9=!0}else P6=!0,d0.__version=a.version;let $8=d0.currentProgram;if(P6===!0||b9===!0){if($8=b9===!0?$X(a,u,e,f0,v6):U7(a,u,e),z&&a.isNodeMaterial)z.onUpdateProgram(a,$8,d0)}let QQ=!1,C9=!1,x9=!1,A6=$8.getUniforms(),e6=d0.uniforms;if(B0.useProgram($8.program))QQ=!0,C9=!0,x9=!0;if(a.id!==h)h=a.id,C9=!0;if(QQ||v!==w){if(B0.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();A6.setValue(l,"projectionMatrix",w.projectionMatrix),A6.setValue(l,"viewMatrix",w.matrixWorldInverse);let n6=A6.map.cameraPosition;if(n6!==void 0)n6.setValue(l,k0.setFromMatrixPosition(w.matrixWorld));if(o0.logarithmicDepthBuffer)A6.setValue(l,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(a.isMeshPhongMaterial||a.isMeshToonMaterial||a.isMeshLambertMaterial||a.isMeshBasicMaterial||a.isMeshStandardMaterial||a.isShaderMaterial)A6.setValue(l,"isOrthographic",w.isOrthographicCamera===!0);if(v!==w)v=w,C9=!0,x9=!0}if(d0.needsLights){if(G8.state.sunShadowMap.length>0)A6.setValue(l,"sunShadowMap",G8.state.sunShadowMap,t0);if(G8.state.directionalShadowMap.length>0)A6.setValue(l,"directionalShadowMap",G8.state.directionalShadowMap,t0);if(G8.state.spotShadowMap.length>0)A6.setValue(l,"spotShadowMap",G8.state.spotShadowMap,t0);if(G8.state.pointShadowMap.length>0)A6.setValue(l,"pointShadowMap",G8.state.pointShadowMap,t0)}if(e.isSkinnedMesh){A6.setOptional(l,e,"bindMatrix"),A6.setOptional(l,e,"bindMatrixInverse");let h6=e.skeleton;if(h6){if(h6.boneTexture===null)h6.computeBoneTexture();A6.setValue(l,"boneTexture",h6.boneTexture,t0)}}if(e.isBatchedMesh){if(A6.setOptional(l,e,"batchingTexture"),A6.setValue(l,"batchingTexture",e._matricesTexture,t0),A6.setOptional(l,e,"batchingIdTexture"),A6.setValue(l,"batchingIdTexture",e._indirectTexture,t0),A6.setOptional(l,e,"batchingColorTexture"),e._colorsTexture!==null)A6.setValue(l,"batchingColorTexture",e._colorsTexture,t0)}let f8=K0.morphAttributes;if(f8.position!==void 0||f8.normal!==void 0||f8.color!==void 0)c0.update(e,K0,$8);if(C9||d0.receiveShadow!==e.receiveShadow)d0.receiveShadow=e.receiveShadow,A6.setValue(l,"receiveShadow",e.receiveShadow);if((a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial)&&a.envMap===null&&u.environment!==null)e6.envMapIntensity.value=u.environmentIntensity;if(e6.dfgLUT!==void 0)e6.dfgLUT.value=tF();if(C9){if(A6.setValue(l,"toneMappingExposure",_.toneMappingExposure),d0.needsLights)HX(e6,x9);if(v0&&a.fog===!0)W0.refreshFogUniforms(e6,v0);if(W0.refreshMaterialUniforms(e6,a,Z0,o,k.state.transmissionRenderTarget[w.id]),d0.needsLights&&d0.numLightProbeGrids>0){let h6=I,n6=0;for(let s8 of k.state.lightProbeGridArray){if(s8.texture===null)continue;h6.textures[n6]=s8.texture,h6.min[n6]=s8.boundingBox.min,h6.max[n6]=s8.boundingBox.max,h6.resolution[n6]=s8.resolution,h6.intensity[n6]=s8.intensity,n6++}for(let s8 in h6)h6[s8].length=n6;e6.probesSH.value=h6.textures,e6.probesMin.value=h6.min,e6.probesMax.value=h6.max,e6.probesResolution.value=h6.resolution,e6.probesIntensity.value=h6.intensity}b7.upload(l,EY(d0),e6,t0)}if(a.isShaderMaterial&&a.uniformsNeedUpdate===!0)b7.upload(l,EY(d0),e6,t0),a.uniformsNeedUpdate=!1;if(a.isSpriteMaterial)A6.setValue(l,"center",e.center);if(A6.setValue(l,"modelViewMatrix",e.modelViewMatrix),A6.setValue(l,"normalMatrix",e.normalMatrix),A6.setValue(l,"modelMatrix",e.matrixWorld),a.uniformsGroups!==void 0){let h6=a.uniformsGroups;for(let n6=0,s8=h6.length;n6<s8;n6++){let OY=h6[n6];D0.update(OY,$8),D0.bind(OY,$8)}}return $8}function HX(w,u){w.ambientLightColor.needsUpdate=u,w.sunLights.needsUpdate=u,w.sunLightShadows.needsUpdate=u,w.directionalLights.needsUpdate=u,w.directionalLightShadows.needsUpdate=u,w.pointLights.needsUpdate=u,w.pointLightShadows.needsUpdate=u,w.spotLights.needsUpdate=u,w.spotLightShadows.needsUpdate=u,w.rectAreaLights.needsUpdate=u,w.hemisphereLights.needsUpdate=u}function UX(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,u,K0){let a=P0.get(w);if(a.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,a.__autoAllocateDepthBuffer===!1)a.__useRenderToTexture=!1;P0.get(w.texture).__webglTexture=u,P0.get(w.depthTexture).__webglTexture=a.__autoAllocateDepthBuffer?void 0:K0,a.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,u){let K0=P0.get(w);K0.__webglFramebuffer=u,K0.__useDefaultFramebuffer=u===void 0},this.setRenderTarget=function(w,u=0,K0=0){A=w,g=u,y=K0;let a=null,e=!1,v0=!1;if(w){let f0=P0.get(w);if(f0.__useDefaultFramebuffer!==void 0){B0.bindFramebuffer(l.FRAMEBUFFER,f0.__webglFramebuffer),x.copy(w.viewport),d.copy(w.scissor),c=w.scissorTest,B0.viewport(x),B0.scissor(d),B0.setScissorTest(c),h=-1;return}else if(f0.__webglFramebuffer===void 0)t0.setupRenderTarget(w);else if(f0.__hasExternalTextures)t0.rebindTextures(w,P0.get(w.texture).__webglTexture,P0.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let W6=w.depthTexture;if(f0.__boundDepthTexture!==W6){if(W6!==null&&P0.has(W6)&&(w.width!==W6.image.width||w.height!==W6.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");t0.setupDepthRenderbuffer(w)}}let x0=w.texture;if(x0.isData3DTexture||x0.isDataArrayTexture||x0.isCompressedArrayTexture)v0=!0;let a0=P0.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(a0[u]))a=a0[u][K0];else a=a0[u];e=!0}else if(w.samples>0&&t0.useMultisampledRTT(w)===!1)a=P0.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(a0))a=a0[K0];else a=a0;x.copy(w.viewport),d.copy(w.scissor),c=w.scissorTest}else x.copy(N0).multiplyScalar(Z0).round(),d.copy(L0).multiplyScalar(Z0).round(),c=n;if(K0!==0)a=f;if(B0.bindFramebuffer(l.FRAMEBUFFER,a))B0.drawBuffers(w,a);if(B0.viewport(x),B0.scissor(d),B0.setScissorTest(c),e){let f0=P0.get(w.texture);l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+u,f0.__webglTexture,K0)}else if(v0){let f0=u;for(let x0=0;x0<w.textures.length;x0++){let a0=P0.get(w.textures[x0]);l.framebufferTextureLayer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+x0,a0.__webglTexture,K0,f0)}}else if(w!==null&&K0!==0){let f0=P0.get(w.texture);l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,f0.__webglTexture,K0)}h=-1};function FY(w){let u=P0.get(w);if(u.__readFormat!==w.format||u.__readType!==w.type)u.__readFormat=w.format,u.__readType=w.type,u.__formatReadable=o0.textureFormatReadable(w.format),u.__typeReadable=o0.textureTypeReadable(w.type);return u}if(this.readRenderTargetPixels=function(w,u,K0,a,e,v0,l0,f0=0){if(!(w&&w.isWebGLRenderTarget)){Y6("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let x0=P0.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&l0!==void 0)x0=x0[l0];if(Array.isArray(x0))x0=x0[0];if(x0){let a0=B0.getBoundFramebuffer(l.READ_FRAMEBUFFER);B0.bindFramebuffer(l.READ_FRAMEBUFFER,x0);try{let W6=w.textures[f0],B6=W6.format,s0=W6.type;if(w.textures.length>1)l.readBuffer(l.COLOR_ATTACHMENT0+f0);let V6=FY(W6);if(V6.__formatReadable===!1){Y6("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(V6.__typeReadable===!1){Y6("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(u>=0&&u<=w.width-a&&(K0>=0&&K0<=w.height-e))l.readPixels(u,K0,a,e,E0.convert(B6),E0.convert(s0),v0)}finally{B0.bindFramebuffer(l.READ_FRAMEBUFFER,a0)}}},this.readRenderTargetPixelsAsync=async function(w,u,K0,a,e,v0,l0,f0=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let x0=P0.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&l0!==void 0)x0=x0[l0];if(Array.isArray(x0))x0=x0[0];if(x0)if(u>=0&&u<=w.width-a&&(K0>=0&&K0<=w.height-e)){let a0=B0.getBoundFramebuffer(l.READ_FRAMEBUFFER);B0.bindFramebuffer(l.READ_FRAMEBUFFER,x0);let W6=w.textures[f0],B6=W6.format,s0=W6.type;if(w.textures.length>1)l.readBuffer(l.COLOR_ATTACHMENT0+f0);let V6=FY(W6);if(V6.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(V6.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let p6=l.createBuffer();l.bindBuffer(l.PIXEL_PACK_BUFFER,p6),l.bufferData(l.PIXEL_PACK_BUFFER,v0.byteLength,l.STREAM_READ),l.readPixels(u,K0,a,e,E0.convert(B6),E0.convert(s0),0),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),B0.bindFramebuffer(l.READ_FRAMEBUFFER,a0);let v6=l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0);return l.flush(),await a5(l,v6,4),l.bindBuffer(l.PIXEL_PACK_BUFFER,p6),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,v0),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),l.deleteBuffer(p6),l.deleteSync(v6),v0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,u=null,K0=0){let a=Math.pow(2,-K0),e=Math.floor(w.image.width*a),v0=Math.floor(w.image.height*a),l0=u!==null?u.x:0,f0=u!==null?u.y:0;t0.setTexture2D(w,0),B0.activeTexture(l.TEXTURE0),l.copyTexSubImage2D(l.TEXTURE_2D,K0,0,0,l0,f0,e,v0),B0.unbindTexture()},this.copyTextureToTexture=function(w,u,K0=null,a=null,e=0,v0=0){let l0,f0,x0,a0,W6,B6,s0,V6,p6,v6=w.isCompressedTexture?w.mipmaps[v0]:w.image;if(K0!==null)l0=K0.max.x-K0.min.x,f0=K0.max.y-K0.min.y,x0=K0.isBox3?K0.max.z-K0.min.z:1,a0=K0.min.x,W6=K0.min.y,B6=K0.isBox3?K0.min.z:0;else{let A6=Math.pow(2,-e);if(l0=Math.floor(w.width*A6),f0=Math.floor(w.height*A6),w.isDataArrayTexture)x0=v6.depth;else if(w.isData3DTexture)x0=Math.floor(v6.depth*A6);else x0=1;a0=0,W6=0,B6=0}if(a!==null)s0=a.x,V6=a.y,p6=a.z;else s0=0,V6=0,p6=0;let S6=E0.convert(u.format),K8=E0.convert(u.type),d0;if(u.isData3DTexture)t0.setTexture3D(u,0),d0=l.TEXTURE_3D;else if(u.isDataArrayTexture||u.isCompressedArrayTexture)t0.setTexture2DArray(u,0),d0=l.TEXTURE_2D_ARRAY;else t0.setTexture2D(u,0),d0=l.TEXTURE_2D;B0.activeTexture(l.TEXTURE0),B0.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,u.flipY),B0.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),B0.pixelStorei(l.UNPACK_ALIGNMENT,u.unpackAlignment);let G8=B0.getParameter(l.UNPACK_ROW_LENGTH),P6=B0.getParameter(l.UNPACK_IMAGE_HEIGHT),b9=B0.getParameter(l.UNPACK_SKIP_PIXELS),$8=B0.getParameter(l.UNPACK_SKIP_ROWS),QQ=B0.getParameter(l.UNPACK_SKIP_IMAGES);B0.pixelStorei(l.UNPACK_ROW_LENGTH,v6.width),B0.pixelStorei(l.UNPACK_IMAGE_HEIGHT,v6.height),B0.pixelStorei(l.UNPACK_SKIP_PIXELS,a0),B0.pixelStorei(l.UNPACK_SKIP_ROWS,W6),B0.pixelStorei(l.UNPACK_SKIP_IMAGES,B6);let C9=w.isDataArrayTexture||w.isData3DTexture,x9=u.isDataArrayTexture||u.isData3DTexture;if(w.isDepthTexture){let A6=P0.get(w),e6=P0.get(u),f8=P0.get(A6.__renderTarget),h6=P0.get(e6.__renderTarget);B0.bindFramebuffer(l.READ_FRAMEBUFFER,f8.__webglFramebuffer),B0.bindFramebuffer(l.DRAW_FRAMEBUFFER,h6.__webglFramebuffer);for(let n6=0;n6<x0;n6++){if(C9)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,P0.get(w).__webglTexture,e,B6+n6),l.framebufferTextureLayer(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,P0.get(u).__webglTexture,v0,p6+n6);l.blitFramebuffer(a0,W6,a0+l0,W6+f0,s0,V6,s0+l0,V6+f0,l.DEPTH_BUFFER_BIT,l.NEAREST)}B0.bindFramebuffer(l.READ_FRAMEBUFFER,null),B0.bindFramebuffer(l.DRAW_FRAMEBUFFER,null)}else if(e!==0||w.isRenderTargetTexture||P0.has(w)){let A6=P0.get(w),e6=P0.get(u);B0.bindFramebuffer(l.READ_FRAMEBUFFER,T),B0.bindFramebuffer(l.DRAW_FRAMEBUFFER,S);for(let f8=0;f8<x0;f8++){if(C9)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,A6.__webglTexture,e,B6+f8);else l.framebufferTexture2D(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,A6.__webglTexture,e);if(x9)l.framebufferTextureLayer(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,e6.__webglTexture,v0,p6+f8);else l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e6.__webglTexture,v0);if(e!==0)l.blitFramebuffer(a0,W6,a0+l0,W6+f0,s0,V6,s0+l0,V6+f0,l.COLOR_BUFFER_BIT,l.NEAREST);else if(x9)l.copyTexSubImage3D(d0,v0,s0,V6,p6+f8,a0,W6,l0,f0);else l.copyTexSubImage2D(d0,v0,s0,V6,a0,W6,l0,f0)}B0.bindFramebuffer(l.READ_FRAMEBUFFER,null),B0.bindFramebuffer(l.DRAW_FRAMEBUFFER,null)}else if(x9)if(w.isDataTexture||w.isData3DTexture)l.texSubImage3D(d0,v0,s0,V6,p6,l0,f0,x0,S6,K8,v6.data);else if(u.isCompressedArrayTexture)l.compressedTexSubImage3D(d0,v0,s0,V6,p6,v6.width,v6.height,x0,S6,v6.data);else l.texSubImage3D(d0,v0,s0,V6,p6,l0,f0,x0,S6,K8,v6);else if(w.isDataTexture)l.texSubImage2D(l.TEXTURE_2D,v0,s0,V6,l0,f0,S6,K8,v6.data);else if(w.isCompressedTexture)l.compressedTexSubImage2D(l.TEXTURE_2D,v0,s0,V6,v6.width,v6.height,S6,v6.data);else l.texSubImage2D(l.TEXTURE_2D,v0,s0,V6,l0,f0,S6,K8,v6);if(B0.pixelStorei(l.UNPACK_ROW_LENGTH,G8),B0.pixelStorei(l.UNPACK_IMAGE_HEIGHT,P6),B0.pixelStorei(l.UNPACK_SKIP_PIXELS,b9),B0.pixelStorei(l.UNPACK_SKIP_ROWS,$8),B0.pixelStorei(l.UNPACK_SKIP_IMAGES,QQ),v0===0&&u.generateMipmaps===!0&&u.mipmapsAutoUpdate===!0)l.generateMipmap(d0);B0.unbindTexture()},this.initRenderTarget=function(w){if(P0.get(w).__webglFramebuffer===void 0)t0.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)t0.setTextureCube(w,0);else if(w.isData3DTexture)t0.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)t0.setTexture2DArray(w,0);else t0.setTexture2D(w,0);B0.unbindTexture()},this.resetState=function(){g=0,y=0,A=null,B0.reset(),M0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return K$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=I6._getDrawingBufferColorSpace(J),Q.unpackColorSpace=I6._getUnpackColorSpace()}}var t={},y0=(J,Q,Z)=>Math.max(Q,Math.min(Z,J)),m0=(J,Q,Z)=>J+(Q-J)*Z,l8=(J,Q,Z)=>{let K=y0((Z-J)/(Q-J),0,1);return K*K*(3-2*K)},a6=(J)=>()=>{J|=0,J=J+1831565813|0;let Q=Math.imul(J^J>>>15,1|J);return Q=Q+Math.imul(Q^Q>>>7,61|Q)^Q,((Q^Q>>>14)>>>0)/4294967296};function F6(J,Q){let{NX:Z,NZ:K,region:$}=t.map,Y=t.H,H=y0((J-$.x0)/($.x1-$.x0)*(Z-1),0,Z-1.001),U=y0((Q-$.z0)/($.z1-$.z0)*(K-1),0,K-1.001),W=H|0,X=U|0,G=H-W,F=U-X,D=X*Z+W,V=Y[D],R=Y[D+1],L=Y[D+Z],E=Y[D+Z+1];return G+F<1?V+(R-V)*G+(L-V)*F:E+(L-E)*(1-G)+(R-E)*(1-F)}class L6{constructor(J={}){this.p=[],this.n=[],this.c=[],this.i=[],this.x={},this.size=J;for(let Q in J)this.x[Q]=[];this.col=[1,1,1],this.cur={}}get count(){return this.p.length/3}v(J,Q,Z,K,$,Y,H){this.p.push(J,Q,Z),this.n.push(K,$,Y),this.c.push(this.col[0],this.col[1],this.col[2]);for(let U in this.size){let W=H&&H[U]||this.cur[U];for(let X=0;X<this.size[U];X++)this.x[U].push(W?W[X]:0)}return this.p.length/3-1}quad(J,Q,Z,K,$){let Y=Q[0]-J[0],H=Q[1]-J[1],U=Q[2]-J[2],W=K[0]-J[0],X=K[1]-J[1],G=K[2]-J[2],F=H*G-U*X,D=U*W-Y*G,V=Y*X-H*W,R=Math.hypot(F,D,V)||1;F/=R,D/=R,V/=R;let L=this.count;return[J,Q,Z,K].forEach((E,N)=>this.v(E[0],E[1],E[2],F,D,V,$&&$[N])),this.i.push(L,L+1,L+2,L,L+2,L+3),this}tri(J,Q,Z,K){let $=Q[0]-J[0],Y=Q[1]-J[1],H=Q[2]-J[2],U=Z[0]-J[0],W=Z[1]-J[1],X=Z[2]-J[2],G=Y*X-H*W,F=H*U-$*X,D=$*W-Y*U,V=Math.hypot(G,F,D)||1;G/=V,F/=V,D/=V;let R=this.count;return[J,Q,Z].forEach((L,E)=>this.v(L[0],L[1],L[2],G,F,D,K&&K[E])),this.i.push(R,R+1,R+2),this}box(J,Q,Z,K,$,Y,H=0,U=!1){let W=Math.cos(H),X=Math.sin(H),G=(R,L,E)=>[J+R*W-L*X,Q+E,Z+R*X+L*W],F=K/2,D=Y/2,V=[G(-F,-D,0),G(F,-D,0),G(F,D,0),G(-F,D,0),G(-F,-D,$),G(F,-D,$),G(F,D,$),G(-F,D,$)];if(this.quad(V[3],V[2],V[6],V[7]),this.quad(V[1],V[0],V[4],V[5]),this.quad(V[2],V[1],V[5],V[6]),this.quad(V[0],V[3],V[7],V[4]),this.quad(V[7],V[6],V[5],V[4]),U)this.quad(V[0],V[1],V[2],V[3]);return this}bar(J,Q,Z=0.05,K=Z){let $=new s(Q[0]-J[0],Q[1]-J[1],Q[2]-J[2]).normalize(),Y=new s(0,1,0);if(Math.abs($.y)>0.95)Y.set(1,0,0);let H=new s().crossVectors($,Y).normalize(),U=new s().crossVectors(H,$),W=(G,F,D,V)=>[G[0]+H.x*F*V+U.x*D*V,G[1]+H.y*F*V+U.y*D*V,G[2]+H.z*F*V+U.z*D*V],X=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let G=0;G<4;G++){let[F,D]=X[G],[V,R]=X[(G+1)%4];this.quad(W(Q,F,D,K),W(Q,V,R,K),W(J,V,R,Z),W(J,F,D,Z))}return this}cyl(J,Q,Z,K,$,Y=10,H=K,U=!0){let W=this.count;for(let X=0;X<=Y;X++){let G=X/Y*Math.PI*2,F=Math.cos(G),D=Math.sin(G);this.v(J+F*K,Q,Z+D*K,F,0,D),this.v(J+F*H,Q+$,Z+D*H,F,0,D)}for(let X=0;X<Y;X++){let G=W+X*2;this.i.push(G,G+1,G+2,G+1,G+3,G+2)}if(U){let X=this.v(J,Q+$,Z,0,1,0),G=this.count;for(let F=0;F<=Y;F++){let D=F/Y*Math.PI*2;this.v(J+Math.cos(D)*H,Q+$,Z+Math.sin(D)*H,0,1,0)}for(let F=0;F<Y;F++)this.i.push(X,G+F+1,G+F)}return this}geo(){let J=new z6;J.setAttribute("position",new U6(this.p,3)),J.setAttribute("normal",new U6(this.n,3)),J.setAttribute("color",new U6(this.c,3));for(let Q in this.size)J.setAttribute(Q,new U6(this.x[Q],this.size[Q]));return J.setIndex(this.count>65535?new lJ(this.i,1):new mJ(this.i,1)),J.computeBoundingSphere(),J}}var UJ=(J,Q,Z)=>{let K=($)=>$<=0.04045?$/12.92:(($+0.055)/1.055)**2.4;return[K(J/255),K(Q/255),K(Z/255)]},L8=(J)=>UJ(J>>16&255,J>>8&255,J&255),x7=(J,Q,Z)=>{let K=!1;for(let $=0,Y=Z.length-1;$<Z.length;Y=$++)if(Z[$][1]>Q!==Z[Y][1]>Q&&J<(Z[Y][0]-Z[$][0])*(Q-Z[$][1])/(Z[Y][1]-Z[$][1])+Z[$][0])K=!K;return K},D6={uTime:{value:0},uNight:{value:0},uPhoto:{value:0},tLight:{value:null},uLR:{value:new k6(0,0,1,1)},uCam:{value:new s}};function M8(J,Q,Z,K={}){let $=document.createElement("canvas");$.width=J,$.height=Q,Z($.getContext("2d"),J,Q);let Y=new uJ($);return Y.colorSpace=gJ,Y.anisotropy=8,Object.assign(Y,K),Y}var eF=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}`,u6={uSun:{value:new s(0,1,0)},uZen:{value:new i0},uHor:{value:new i0},uGlow:{value:new i0},uSunC:{value:new i0},uCloud:{value:0.5},uStar:{value:0},uTime:D6.uTime,uDisk:{value:1},uGray:{value:0}},eH=new w8({side:U8,depthWrite:!1,depthTest:!1,uniforms:u6,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:eF+`
varying vec3 vD;uniform vec3 uSun,uZen,uHor,uGlow,uSunC;uniform float uCloud,uTime,uStar,uDisk,uGray;
void main(){vec3 d=normalize(vD);float y=max(d.y,0.);float mu=dot(d,uSun);
 vec3 c=mix(uHor,uZen,1.-exp(-y*3.6));c+=uGlow*(pow(max(mu,0.),6.)*.35+pow(max(mu,0.),48.)*.7)*exp(-y*1.6);
 if(d.y>.015){vec2 q=d.xz/(d.y+.12);vec2 w=vec2(uTime*.0025,uTime*.0012);float n=fbm(q*1.15+w+fbm(q*.6)*.9);float m=smoothstep(1.-uCloud*.62,1.12-uCloud*.36,n+.12);
  float n2=fbm(q*1.15+w+uSun.xz*.16+fbm(q*.6)*.9);float lit=clamp(.55+(n-n2)*2.6,0.,1.);vec3 cc=mix(uHor*.72+uZen*.18,uSunC*.92+uHor*.25,lit);cc+=uGlow*pow(max(mu,0.),10.)*.5;
  float ci=smoothstep(.5,.95,fbm(vec2(q.x*.5,q.y*2.1)+w*.5))*.28;c=mix(c,uSunC*.55+uHor*.5,ci*smoothstep(.02,.3,d.y));c=mix(c,cc,m*smoothstep(.015,.16,d.y)*.93);}
 if(uStar>0.&&d.y>0.){vec2 s=vec2(atan(d.z,d.x)*90.,d.y*140.);float r=h21(floor(s));float g=length(fract(s)-.5);c+=uStar*step(.985,r)*smoothstep(.22,.0,g)*(.4+.6*h21(floor(s)+7.))*smoothstep(0.,.3,d.y);}
 c+=uSunC*uDisk*smoothstep(.99985,.99995,mu)*18.;
 if(uGray>0.){float l=dot(c,vec3(.25,.65,.10));c=mix(c,l*vec3(1.03,1.,.97),uGray);}
 gl_FragColor=vec4(c,1.);}`}),oJ=new G6(new j7(1,48,32),eH);oJ.frustumCulled=!1;oJ.renderOrder=-10;var c6=new v7(16777215,3);c6.castShadow=!0;c6.shadow.mapSize.set(4096,4096);c6.shadow.bias=-0.0004;c6.shadow.radius=2.2;var Z8=new v7(16777215,0);Z8.castShadow=!0;Z8.shadow.mapSize.set(4096,4096);Z8.shadow.bias=-0.0006;Z8.shadow.normalBias=1.1;Z8.shadow.radius=1.3;Z8.shadow.autoUpdate=!1;{let Q=/#if \( NUM_DIR_LIGHTS > 0 \) && defined\( RE_Direct \)[\s\S]*?#pragma unroll_loop_end\s*#endif/;if(!Q.test(O6.lights_fragment_begin))console.error("light chunk changed");O6.lights_fragment_begin=O6.lights_fragment_begin.replace(Q,`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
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
#endif`)}var NZ=new JZ(16777215,8947848,0),aH,rH,tH="",h$=new e9,b$=new G6(oJ.geometry,eH);b$.scale.setScalar(50);b$.frustumCulled=!1;h$.add(b$);var x$=new G6(new ZJ(60,24).rotateX(-Math.PI/2),new I9({color:7829367}));x$.position.y=-1.2;h$.add(x$);var y6={hour:9.6,cloud:0.42,fogC:new i0,sunDir:new s,day:1},b6=(J,Q,Z)=>new i0(J,Q,Z),GZ=[[-14,b6(0.007,0.012,0.03),b6(0.04,0.042,0.058),b6(0,0,0),b6(0.02,0.03,0.06)],[-6,b6(0.018,0.032,0.085),b6(0.11,0.085,0.1),b6(0.18,0.06,0.03),b6(0.1,0.08,0.1)],[0,b6(0.075,0.14,0.32),b6(0.58,0.34,0.22),b6(0.95,0.32,0.08),b6(1,0.42,0.18)],[7,b6(0.11,0.23,0.53),b6(0.68,0.56,0.45),b6(0.75,0.38,0.14),b6(1.2,0.82,0.5)],[22,b6(0.1,0.245,0.62),b6(0.6,0.7,0.8),b6(0.38,0.28,0.16),b6(1.25,1.12,0.94)],[60,b6(0.085,0.23,0.62),b6(0.56,0.69,0.84),b6(0.28,0.24,0.18),b6(1.25,1.2,1.1)]];function g$(J,Q,Z,K=y6.cloud){y6.hour=Z,y6.cloud=K;let $=35.9*Math.PI/180,Y=-4*Math.PI/180,H=(Z-11.68)*15*Math.PI/180,U=Math.sin($)*Math.sin(Y)+Math.cos($)*Math.cos(Y)*Math.cos(H),W=-Math.cos(Y)*Math.sin(H),X=Math.cos($)*Math.sin(Y)-Math.sin($)*Math.cos(Y)*Math.cos(H),G=Math.asin(U)*180/Math.PI;y6.sunDir.set(W,U,-X).normalize(),y6.el=G;let F=0;while(F<GZ.length-2&&G>GZ[F+1][0])F++;let D=GZ[F],V=GZ[F+1],R=y0((G-D[0])/(V[0]-D[0]),0,1),L=(M)=>D[M].clone().lerp(V[M],R);u6.uSun.value.copy(y6.sunDir),u6.uZen.value.copy(L(1)),u6.uHor.value.copy(L(2)),u6.uGlow.value.copy(L(3)),u6.uSunC.value.copy(L(4)),u6.uCloud.value=K;let E=K>0.7?(K-0.7)/0.3:0;if(E){let M=b6(0.46,0.5,0.55).multiplyScalar(l8(-8,20,G));u6.uZen.value.lerp(M,E*0.8),u6.uHor.value.lerp(M.clone().multiplyScalar(1.25),E*0.7)}u6.uStar.value=l8(-5,-11,G)*0.8;let N=l8(4,-5,G);D6.uNight.value=N,y6.day=1-N;let q=l8(-1.5,9,G);if(c6.color.setRGB(1,m0(0.55,0.955,l8(0,24,G)),m0(0.26,0.87,l8(0,28,G))),c6.intensity=5*q*(1-E*0.72),G<-3)y6.sunDir.set(-0.35,0.8,0.45).normalize(),c6.color.setRGB(0.55,0.68,1),c6.intensity=0.34*N;NZ.color.copy(u6.uZen.value).lerp(u6.uHor.value,0.5),NZ.groundColor.setRGB(0.2,0.19,0.17),NZ.intensity=0.16+N*0.5;{let M=Z8.shadow.camera;M.left=M.bottom=-2050,M.right=M.top=2050,M.near=10,M.far=5200,M.updateProjectionMatrix(),Z8.target.position.set(90,0,55),Z8.position.copy(Z8.target.position).addScaledVector(y6.sunDir,2600),Z8.updateMatrixWorld(),Z8.target.updateMatrixWorld(),Z8.shadow.needsUpdate=!0}y6.fogC.copy(u6.uHor.value).lerp(u6.uZen.value,0.06);let I=Z.toFixed(2)+K.toFixed(2);if(I!==tH){tH=I,x$.material.color.setRGB(0.3,0.3,0.28).multiplyScalar(0.1+q*0.9),u6.uDisk.value=0,u6.uGray.value=0.52*(1-N),aH||=new nJ(J);let M=aH.fromScene(h$,0,0.1,100);u6.uDisk.value=1,u6.uGray.value=0,Q.environment=M.texture,rH?.dispose(),rH=M,Q.environmentIntensity=1.02}}function JU(J){J.add(oJ,c6,c6.target,Z8,Z8.target,NZ)}var f$=new s,EZ=new s,y$=new s;function QU(J,Q){let Z=c6.shadow.camera;if(Q=Math.pow(1.18,Math.round(Math.log(Q)/Math.log(1.18))),Z.right!==Q)Z.left=-Q,Z.right=Q,Z.top=Q,Z.bottom=-Q,Z.near=10,Z.far=2600,Z.updateProjectionMatrix(),c6.shadow.normalBias=Q*0.0011;let K=Q*2/c6.shadow.mapSize.x;EZ.crossVectors(c6.up,y6.sunDir).normalize(),y$.crossVectors(y6.sunDir,EZ);let $=Math.round(J.dot(EZ)/K)*K,Y=Math.round(J.dot(y$)/K)*K,H=J.dot(y6.sunDir);f$.copy(EZ).multiplyScalar($).addScaledVector(y$,Y).addScaledVector(y6.sunDir,H),c6.target.position.copy(f$),c6.position.copy(f$).addScaledVector(y6.sunDir,1300),c6.target.updateMatrixWorld(),c6.updateMatrixWorld()}var JO="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",p$=new G6(new M9(2,2));p$.frustumCulled=!1;var ZU=new e9;ZU.add(p$);var QO=new cJ(-1,1,1,-1,0,1),g7=(J,Q)=>new w8({vertexShader:JO,fragmentShader:J,uniforms:Q,depthTest:!1,depthWrite:!1,toneMapped:!1});class m${constructor(J){this.r=J,this.samples=4,this.ao=!0;let Q=(Z={})=>new F8(4,4,{type:T8,...Z});this.main=Q({samples:this.samples}),this.main.depthTexture=new J9(4,4,t8),this.aoA=new F8(4,4,{format:I8}),this.aoB=this.aoA.clone(),this.bl=[0,1,2,3,4].map(()=>Q()),this.bu=[0,1,2,3].map(()=>Q()),this.mAO=g7(`varying vec2 v;uniform sampler2D tD;uniform vec2 uPx;uniform vec4 uP;uniform mat4 uIP;
float lz(vec2 p){float d=texture2D(tD,p).r;float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 vp(vec2 p){float z=lz(p);return vec3((p*2.-1.)*uP.zw*z,-z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float d=texture2D(tD,v).r;if(d>=.99999){gl_FragColor=vec4(1.);return;}vec3 P=vp(v);
 vec3 r=vp(v+vec2(uPx.x,0.))-P,l=P-vp(v-vec2(uPx.x,0.)),u=vp(v+vec2(0.,uPx.y))-P,b=P-vp(v-vec2(0.,uPx.y));
 vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
 float R=clamp(.5+(-P.z)*.022,.5,16.);float sr=R/(-P.z)/uP.w*.5;sr=clamp(sr,uPx.y*3.,.22);float ph=ign(gl_FragCoord.xy)*6.2831,s=0.;const int K=14;
 for(int i=0;i<K;i++){float t=(float(i)+.5)/float(K);float a=ph+float(i)*2.39996;vec2 o=vec2(cos(a),sin(a))*sr*sqrt(t);o.x*=uP.w/uP.z;vec3 q=vp(v+o)-P;float L=length(q);s+=max(0.,dot(q,N)/(L+1e-4)-.09)*smoothstep(R*1.6,R*.35,L);}
 gl_FragColor=vec4(vec3(clamp(1.-s/float(K)*1.9,0.,1.)),1.);}`,{tD:{value:null},uPx:{value:new r0},uP:{value:new k6},uIP:{value:new C6}}),this.mBlur=g7(`varying vec2 v;uniform sampler2D tA,tD;uniform vec2 uPx;uniform vec4 uP;float lz(vec2 p){float z=texture2D(tD,p).r*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
void main(){float z=lz(v),s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 o=(vec2(i,j)+.5)*uPx;float q=lz(v+o);float k=exp(-abs(q-z)/(z*.012+.05));s+=texture2D(tA,v+o).r*k;w+=k;}gl_FragColor=vec4(vec3(s/max(w,1e-3)),1.);}`,{tA:{value:null},tD:{value:null},uPx:{value:new r0},uP:{value:new k6}}),this.mDown=g7(`varying vec2 v;uniform sampler2D tA;uniform vec2 uPx;uniform float uT;vec3 f(vec2 o){vec3 c=min(texture2D(tA,v+o*uPx).rgb,vec3(30.));if(uT>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uT,uT*2.2,l);}return c;}
void main(){gl_FragColor=vec4((f(vec2(-1,-1))+f(vec2(1,-1))+f(vec2(-1,1))+f(vec2(1,1))+f(vec2(0.))*2.)/6.,1.);}`,{tA:{value:null},uPx:{value:new r0},uT:{value:0}}),this.mUp=g7("varying vec2 v;uniform sampler2D tA,tB;uniform vec2 uPx;void main(){vec3 c=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=texture2D(tA,v+vec2(i,j)*uPx).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(c/16.+texture2D(tB,v).rgb,1.);}",{tA:{value:null},tB:{value:null},uPx:{value:new r0}}),this.mFin=g7(`varying vec2 v;uniform sampler2D tC,tD,tA,tB;uniform vec4 uP;uniform vec3 uFog,uCamP,uSun,uGlow;uniform mat4 uIV;uniform float uExp,uBloom,uHaze,uAO,uT;
float lz(float d){float z=d*2.-1.;return 2.*uP.x*uP.y/(uP.y+uP.x-z*(uP.y-uP.x));}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(tC,v).rgb;float d=texture2D(tD,v).r;
 if(d<.99999){float z=lz(d);vec3 q=vec3((v*2.-1.)*uP.zw*z,-z);float L=length(q);c*=mix(1.,texture2D(tA,v).r,uAO*smoothstep(4500.,1500.,L));vec3 D=mat3(uIV)*(q/L);
  float H=140.,y0=uCamP.y,y1=uCamP.y+D.y*L;float dy=(y1-y0)/H;float k=abs(dy)>.001?(exp(-max(y0,0.)/H)-exp(-max(y1,0.)/H))/dy:exp(-max(y0,0.)/H);float f=1.-exp(-L*uHaze*(k*.9+.16));vec3 fc=uFog+uGlow*pow(max(dot(D,uSun),0.),8.)*.35;c=mix(c,fc,clamp(f,0.,1.));}
 c+=texture2D(tB,v).rgb*uBloom;c=aces(c*uExp);c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.16);vec2 w=v-.5;c*=1.-dot(w,w)*.30;
 c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*913.+uT)-.5)/255.;gl_FragColor=vec4(c,1.);}`,{tC:{value:null},tD:{value:null},tA:{value:null},tB:{value:null},uP:{value:new k6},uFog:{value:new i0},uGlow:u6.uGlow,uSun:u6.uSun,uCamP:{value:new s},uIV:{value:new C6},uExp:{value:1},uBloom:{value:0.05},uHaze:{value:0.0002},uAO:{value:0.72},uT:{value:0}}),this.white=new e8(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0}size(J,Q){this.w=J,this.h=Q,this.main.setSize(J,Q);let Z=J>>1,K=Q>>1;this.aoA.setSize(Z,K),this.aoB.setSize(Z,K),this.bl.forEach(($,Y)=>$.setSize(Math.max(2,J>>Y+1),Math.max(2,Q>>Y+1))),this.bu.forEach(($,Y)=>$.setSize(Math.max(2,J>>Y+1),Math.max(2,Q>>Y+1)))}pass(J,Q){p$.material=J,this.r.setRenderTarget(Q),this.r.render(ZU,QO)}render(J,Q){let Z=this.r;Z.setRenderTarget(this.main),Z.clear(),Z.render(J,Q);let K=Z.shadowMap.autoUpdate;Z.shadowMap.autoUpdate=!1;let $=Math.tan(Q.fov*Math.PI/360),Y=[Q.near,Q.far,$*Q.aspect,$],H=this.main.depthTexture;if(this.ao){let X=this.mAO.uniforms;X.tD.value=H,X.uPx.value.set(1/this.w,1/this.h),X.uP.value.set(...Y),this.pass(this.mAO,this.aoA);let G=this.mBlur.uniforms;G.tA.value=this.aoA.texture,G.tD.value=H,G.uPx.value.set(2/this.w,2/this.h),G.uP.value.set(...Y),this.pass(this.mBlur,this.aoB)}let U=this.main;this.bl.forEach((X,G)=>{let F=this.mDown.uniforms;F.tA.value=U.texture,F.uPx.value.set(1/U.width,1/U.height),F.uT.value=G?0:m0(1.6,0.55,D6.uNight.value),this.pass(this.mDown,X),U=X});for(let X=3;X>=0;X--){let G=this.mUp.uniforms;G.tA.value=U.texture,G.tB.value=this.bl[X].texture,G.uPx.value.set(1/U.width,1/U.height),this.pass(this.mUp,this.bu[X]),U=this.bu[X]}let W=this.mFin.uniforms;W.tC.value=this.main.texture,W.tD.value=H,W.tA.value=this.ao?this.aoB.texture:this.white,W.tB.value=U.texture,W.uP.value.set(...Y),W.uFog.value.copy(y6.fogC),W.uCamP.value.copy(Q.position),W.uIV.value.copy(Q.matrixWorld),W.uExp.value=m0(1.04,2.1,D6.uNight.value)*(1+0.34*l8(16,2,y6.el)*(1-D6.uNight.value)),W.uBloom.value=m0(0.035,0.12,D6.uNight.value),W.uHaze.value=0.00021+Math.max(0,y6.cloud-0.6)*0.0011,W.uT.value=D6.uTime.value%10,this.pass(this.mFin,null),Z.shadowMap.autoUpdate=K}}var l$=`
float h21(vec2 p){p=mod(p,509.);p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;function KU(J,Q){let{region:Z,NX:K,NZ:$}=t.map,Y=t.H,H=Z.x1-Z.x0,U=Z.z1-Z.z0,W=new J8;J.add(W);let X=t.trench,G=Array.from({length:13},(f,T)=>new r0(...(X?X.pts[Math.min(T,X.cut)]:[1e6,1e6]).slice(0,2))),F=Q.g.map((f,T)=>{let S=new _6({map:f,roughness:0.95,metalness:0});return S.customProgramCacheKey=()=>"ground"+T,S.onBeforeCompile=(g)=>{Object.assign(g.uniforms,{tPaint:{value:Q.paint},tMask:{value:Q.mask},uR:{value:new k6(Z.x0,Z.z0,H,U)},uT:{value:G}},D6),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tPaint,tMask;uniform vec4 uR;uniform float uTime,uPhoto,uNight;float gWater,gRough,gRoad;vec2 gN;uniform vec2 uT[13];uniform sampler2D tLight;
`+l$).replace("#include <map_fragment>",`
${T===3&&X?`if(vW.x>380.&&vW.x<520.&&vW.z>630.&&vW.z<835.&&uPhoto<.5){for(int i=${X.from};i<12;i++){vec2 a=uT[i],e=uT[i+1]-a,w=vW.xz-a;float t=dot(w,e)/dot(e,e);if(t>=0.&&t<=1.&&abs(w.x*e.y-w.y*e.x)/length(e)<${(X.half+0.3).toFixed(2)})discard;}}`:""}
${T===0?"if(length((vW.xz-vec2(-620.5,-566.))/vec2(117.,114.))<1.&&uPhoto<.5)discard;":""}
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
else{float s=n2*(.05+.16*gr);gN=vec2(vn(q*23.+vec2(.4,0.))-vn(q*23.),vn(q*23.+vec2(0.,.4))-vn(q*23.))*s*(gr>.3?1.:.5);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=(diffuseColor.rgb+.02)*texture2D(tLight,(vW.xz-uR.xy)/uR.zw).rgb*uNight*1.9;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(-gN.x,0.,-gN.y,0.)).xyz);")},S}),D=10,V=(K-1)/D,R=($-1)/D,L=H/(K-1),E=U/($-1),N=(f,T)=>{let S=Y[T*K+Math.max(0,f-1)],g=Y[T*K+Math.min(K-1,f+1)],y=Y[Math.max(0,T-1)*K+f],A=Y[Math.min($-1,T+1)*K+f],h=(S-g)/(2*L),v=(y-A)/(2*E),x=Math.hypot(h,1,v);return[h/x,1/x,v/x]};for(let f=0;f<D;f++)for(let T=0;T<D;T++){let S=T*V,g=f*R,y=[],A=[],h=[],v=[],x=T<D/2?0:1,d=f<D/2?0:1,c=V+1;for(let r=0;r<=R;r++)for(let o=0;o<=V;o++){let Z0=S+o,X0=g+r;y.push(Z.x0+Z0*L,Y[X0*K+Z0],Z.z0+X0*E),A.push(...N(Z0,X0)),h.push(Z0/(K-1)*2-x,X0/($-1)*2-d)}for(let r=0;r<R;r++)for(let o=0;o<V;o++){let Z0=r*c+o;v.push(Z0,Z0+c,Z0+1,Z0+1,Z0+c,Z0+c+1)}let p=new z6;p.setAttribute("position",new U6(y,3)),p.setAttribute("normal",new U6(A,3)),p.setAttribute("uv",new U6(h,2)),p.setIndex(v);let Q0=new G6(p,F[d*2+x]);Q0.receiveShadow=!0,Q0.matrixAutoUpdate=!1,W.add(Q0)}let q=t.far,I=q.N,M=[],k=[],C=[],O=t.farH;for(let f=0;f<I;f++)for(let T=0;T<I;T++){let S=q.x0+(q.x1-q.x0)*T/(I-1),g=q.z0+(q.z1-q.z0)*f/(I-1),y=S>Z.x0-160&&S<Z.x1+160&&g>Z.z0-160&&g<Z.z1+160;M.push(S,y?F6(S,g)-(S>Z.x0&&S<Z.x1&&g>Z.z0&&g<Z.z1?9:0.6):O[f*I+T]/100,g),k.push(T/(I-1),f/(I-1))}for(let f=0;f<I-1;f++)for(let T=0;T<I-1;T++){let S=f*I+T;C.push(S,S+I,S+1,S+1,S+I,S+I+1)}let B=new z6;B.setAttribute("position",new U6(M,3)),B.setAttribute("uv",new U6(k,2)),B.setIndex(C),B.computeVertexNormals();let _=new _6({map:Q.far,roughness:1,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4});_.onBeforeCompile=(f)=>{Object.assign(f.uniforms,D6),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uNight;`+l$).replace("#include <emissivemap_fragment>","if(uNight>0.){float ds=length(vViewPosition),k=max(1.,ds/1500.);vec2 a=vW.xz/22.,c=floor(a),f=fract(a)-.5-(vec2(h21(c+3.),h21(c+8.))-.5)*.6;float town=smoothstep(.10,.30,dot(diffuseColor.rgb,vec3(.33)))*(.3+vn(vW.xz/260.));float on=step(1.-.42*town,h21(c));float px=length(fwidth(a));totalEmissiveRadiance+=mix(vec3(1.,.70,.40),vec3(.85,.92,1.),step(.7,h21(c+5.)))*on*smoothstep(.10+px,.02,length(f))*uNight*3.2*min(1.,.09/max(px,.01));}").replace("#include <map_fragment>",`if(vW.x>${(Z.x0+1).toFixed(1)}&&vW.x<${(Z.x1-1).toFixed(1)}&&vW.z>${(Z.z0+1).toFixed(1)}&&vW.z<${(Z.z1-1).toFixed(1)})discard;
#include <map_fragment>`)};let j=new G6(B,_);W.add(j);let z=new G6(new S7(6500,42000,48).rotateX(-Math.PI/2),new _6({color:6056536,roughness:1}));return z.position.y=-11,W.add(z),W}function $U(J){let Q=t.marks,Z=Q.length/5,$=new Map,Y=[0.66,0.66,0.64],H=[0.36,0.355,0.34],U=(G,F)=>{let D=Math.floor(G/300)+","+Math.floor(F/300),V=$.get(D);if(!V)$.set(D,V={x:(Math.floor(G/300)+0.5)*300,z:(Math.floor(F/300)+0.5)*300,p:[],n:[],c:[],i:[]});return V};for(let G=0;G<Z;G++){let F=Q[G*5]/20,D=Q[G*5+1]/20,V=Q[G*5+2]/20,R=Q[G*5+3]/20,L=Q[G*5+4]/100,E=Math.hypot(V-F,R-D);if(E<0.3)continue;let N=(V-F)/E,q=(R-D)/E,I=U((F+V)/2,(D+R)/2),M=Math.max(1,Math.ceil(E/3)),k=Math.abs(L)/2,C=L<0,O=C?0.15:0.022,B=(f,T,S,g,y,A,h)=>{return I.p.push(f,T,S),I.n.push(g,y,A),I.c.push(...h),I.p.length/3-1},_=(f,T,S,g)=>I.i.push(f,T,S,f,S,g),j=C?H:Y,z=null;for(let f=0;f<=M;f++){let T=E*f/M,S=F+N*T,g=D+q*T,y=S-q*k,A=g+N*k,h=S+q*k,v=g-N*k,x=F6(y,A),d=F6(h,v),c=[B(y,x+O,A,0,1,0,j),B(h,d+O,v,0,1,0,j)];if(C)c.push(B(y,x-0.05,A,-q,0,N,j),B(y,x+O,A,-q,0,N,j),B(h,d-0.05,v,q,0,-N,j),B(h,d+O,v,q,0,-N,j));if(z){if(_(z[0],c[0],c[1],z[1]),C)_(z[2],c[2],c[3],z[3]),_(c[4],z[4],z[5],c[5])}z=c}}let W=new _6({vertexColors:!0,roughness:0.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),X=[];W.onBeforeCompile=(G)=>{Object.assign(G.uniforms,D6),G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;`+l$).replace("#include <emissivemap_fragment>","if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vW.xz-uLR.xy)/uLR.zw).rgb*uNight*1.9;").replace("#include <color_fragment>",`#include <color_fragment>
float wr=vn(vW.xz*3.1)*.6+vn(vW.xz*17.)*.4;diffuseColor.rgb*=.72+.42*wr;`)};for(let G of $.values()){let F=new z6;F.setAttribute("position",new U6(G.p,3)),F.setAttribute("normal",new U6(G.n,3)),F.setAttribute("color",new U6(G.c,3)),F.setIndex(G.i),F.computeBoundingSphere();let D=new G6(F,W);D.receiveShadow=!0,D.matrixAutoUpdate=!1,J.add(D),X.push([D,G.x,G.z])}return(G)=>{for(let[F,D,V]of X)F.visible=D6.uPhoto.value<0.5&&Math.hypot(G.position.x-D,G.position.y,G.position.z-V)<640}}function YU(J){let Q=t.map.region,Z=Q.x1-Q.x0,K=Q.z1-Q.z0,$=J?1024:2048,Y=document.createElement("canvas");Y.width=Y.height=$;let H=Y.getContext("2d");H.fillStyle="#000",H.fillRect(0,0,$,$),H.globalCompositeOperation="lighter";let U=(R)=>(R-Q.x0)/Z*$,W=(R)=>(R-Q.z0)/K*$,X=(R,L,E,[N,q,I],M)=>{let k=U(R),C=W(L),O=E/Z*$,B=H.createRadialGradient(k,C,0,k,C,O);for(let[_,j]of[[0,1],[0.12,0.86],[0.3,0.46],[0.55,0.16],[0.8,0.04],[1,0]])B.addColorStop(_,`rgba(${N},${q},${I},${(j*M).toFixed(3)})`);H.fillStyle=B,H.fillRect(k-O,C-O,O*2,O*2)},G=[255,205,140],F=[225,236,255];for(let R of t.lamps)X(R[0],R[2],R[4]>0.8?30:15,R[4]>0.8?G:F,R[4]>0.8?0.62:0.34);for(let R of t.map.poi)if(/convenience|supermarket|restaurant|fast_food|cafe|fuel|car|clothes|mall|bank|pharmacy|chemist|doityourself|electronics/.test(R[3]||""))X(R[1],R[2],/convenience|fuel|supermarket/.test(R[3])?26:17,F,/convenience|fuel|supermarket/.test(R[3])?0.55:0.26);for(let[R,L,E,N]of[[258,455,46,0.5],[360,372,44,0.5],[300,470,40,0.5],[318,520,34,0.4],[-620,-440,60,0.4],[-500,-566,60,0.4],[-740,-566,60,0.4],[-620,-700,60,0.4]])X(R,L,E,F,N);((R,L,E,N,q,I,M)=>{for(let k=R;k<=E;k+=q)for(let C=L;C<=N;C+=q)if(!t.hit(k,C))X(k,C,I,F,M)})(470,640,760,860,44,34,0.28);for(let R of t.map.roads)if(/^motorway/.test(R.t)&&!R.b){let L=0;for(let E=1;E<R.p.length;E++){let N=R.p[E-1],q=R.p[E],I=Math.hypot(q[0]-N[0],q[1]-N[1]);if(L+=I,L>38)L=0,X(q[0],q[1],30,G,0.34)}}if(t.tollB){let R=t.tollB;for(let L of R.r)X(L[0],L[1],46,F,0.4);for(let L=0;L<R.r.length;L++){let E=R.r[L],N=R.r[(L+1)%R.r.length],q=Math.hypot(N[0]-E[0],N[1]-E[1]),I=Math.floor(q/16);for(let M=1;M<I;M++)X(m0(E[0],N[0],M/I),m0(E[1],N[1],M/I),30,F,0.5)}}let V=new uJ(Y);return V.flipY=!1,V.colorSpace=p8,V.anisotropy=4,D6.tLight.value=V,D6.uLR.value.set(Q.x0,Q.z0,Z,K),Y}var FZ=["住宅","共同住宅","店舗等併用住宅","作業所併用住宅","商業施設","商業系複合施設","業務施設","宿泊施設","文教厚生施設","官公庁施設","運輸倉庫施設","工場","供給処理施設","農林漁業用施設","用途不明"],d$={house:[[1,0,2,4,0,5,6,3],[1,0,2,1,0,5,3,0]],houseB:[[0,5,0,1,6,0,0,3],[0,1,0,5,0,0,3,0]],blank:[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]],aptS:[[7,8,7,7,8,7,7,8],[7,8,7,7,8,7,7,8]],aptN:[[9,9,9,9,9,9,9,9],[9,9,9,9,9,9,9,9]],aptE:[[10,10,11,10,10,10,11,10],[10,10,11,10,10,11,10,10]],shop:[[15,16,15,14,15,16,15,14],[14,12,14,14,12,14,12,14]],shopB:[[14,14,17,14,14,12,14,14],[14,14,14,12,14,14,14,14]],office:[[15,12,15,12,13,12,15,12],[12,12,12,12,12,12,12,12]],glass:[[13,13,13,13,13,13,13,13],[13,13,13,13,13,13,13,13]],factory:[[18,20,18,19,18,20,18,18],[18,19,18,18,19,18,18,18]],school:[[21,21,21,22,21,21,21,21],[21,21,21,21,21,21,21,22]],logi:[[20,20,14,20,20,20,14,20],[14,14,12,14,14,12,14,14]],mall:[[15,23,16,23,23,15,23,23],[23,23,23,23,23,23,23,23]],deck:[[24,24,24,24,24,24,24,24],[24,24,24,24,24,24,24,24]],sta:[[15,25,13,13,25,13,15,25],[26,25,26,26,25,26,26,26]],staP:[[25,25,25,25,25,25,25,25],[25,25,25,25,25,25,25,25]],green:[[27,27,27,27,27,27,27,27],[27,27,27,27,27,27,27,27]],panel:[[14,14,14,14,14,14,14,14],[14,14,14,14,14,14,14,14]],conc:[[22,22,22,22,22,22,22,22],[22,22,22,22,22,22,22,22]],hotel:[[15,15,14,15,13,15,14,15],[11,11,11,11,11,11,11,11]]},p7=Object.fromEntries(Object.keys(d$).map((J,Q)=>[J,Q])),ZO=[15328472,15789542,14274493,14998731,13617339,15987180,13220253,14341839,12037536,15524559,15260096,12567492,10129283,16118766,8091250,14075310],KO=[15855593,15131094,14208445,15395044,13220003,14605528],$O=[15921904,15197663,14672612,16119025,13880770,12896459],YO=[14672868,13620952,15132127,12832208,14211280,12175051,15329766],HU=[[62,64,70],[78,74,72],[96,92,90],[58,62,66],[104,84,74]];function HO(J){let Q=Object.keys(d$).length,Z=new Uint8Array(16*Q);Object.values(d$).forEach((Y,H)=>{Z.set(Y[0],H*16),Z.set(Y[1],H*16+8)});let K=new e8(Z,16,Q,C7,N8);K.internalFormat="R8UI",K.unpackAlignment=1,K.needsUpdate=!0;let $=new _6({vertexColors:!0,roughness:0.85});return $.onBeforeCompile=(Y)=>{Object.assign(Y.uniforms,{tF:{value:J.fac},tS:{value:K}},D6),Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aUv;attribute vec4 aS;varying vec2 vU;flat varying vec4 vS;varying float vH;varying vec2 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aUv;vS=aS;vH=position.y;vL=position.xz+normal.xz*2.2;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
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
float lit=step(h31(vec3(cell+5.,vS.y*13.)),vS.z);gE=gG*lit*uNight;gC=mix(vec3(1.,.72,.42),vec3(.95,.95,1.),step(.62,h31(vec3(cell.yx,vS.y*5.))));gC*=(.35+.9*dot(alb,vec3(.33)))*(.75+.5*(1.-f.y));`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.86,.07,gG);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gC*gE*1.5;if(uNight>0.)totalEmissiveRadiance+=diffuseColor.rgb*texture2D(tLight,(vL-uLR.xy)/uLR.zw).rgb*uNight*1.5*exp(-max(vU.y-.6,0.)*.55);")},$}function UO(){let J=new _6({vertexColors:!0,roughness:0.78});return J.onBeforeCompile=(Q)=>{Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aR;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
float fw=fwidth(vR.y)+fwidth(vR.x),k=smoothstep(.22,.03,fw);
if(vR.z<.5){float r=vR.y/.19,rw=floor(r);float e=smoothstep(.16,.0,fract(r));float j=smoothstep(.03,.0,abs(fract(vR.x/.45+hh(vec2(rw,1.))*3.)-.5)-.47+.03);diffuseColor.rgb*=mix(1.,(.9+.2*hh(vec2(rw,floor(vR.x/.45+hh(vec2(rw,1.))*3.))))*(1.-.38*e)*(1.-.12*j),k);}
else if(vR.z<1.5){float j=smoothstep(.07,.0,abs(fract(vR.x/.42)-.5)*.42);diffuseColor.rgb*=mix(1.,1.-.32*j+.14*smoothstep(.0,.05,abs(fract(vR.x/.42+.08)-.5)*.42)*0.,k);}
else if(vR.z<2.5){vec2 q=vec2(vR.x/.29,vR.y/.27);float w=.62+.38*abs(sin(q.x*3.14159));float e=smoothstep(.2,.0,fract(q.y));diffuseColor.rgb*=mix(.85,w*(1.-.35*e),k);}
else if(vR.z<3.5){vec2 q=vec2(vR.x/1.0,vR.y/1.6);vec2 g=abs(fract(q)-.5);float e=smoothstep(.475,.49,max(g.x,g.y));vec2 c=abs(fract(q*vec2(6.,10.))-.5);diffuseColor.rgb=mix(vec3(.012,.02,.05)*(1.+.8*smoothstep(.44,.5,max(c.x,c.y))),vec3(.35),e);}
else{float n=hh(floor(vR.xy*1.3))*.05+hh(floor(vR.xy*7.))*.04;diffuseColor.rgb*=.94+n;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vR.z>2.5&&vR.z<3.5?.12:vR.z>.5&&vR.z<1.5?.5:.82;")},J}var XO=(J,Q,Z)=>(Q[0]-J[0])*(Z[1]-J[1])-(Q[1]-J[1])*(Z[0]-J[0]);function WO(J,Q){let Z=J.length,K=[];for(let $=0;$<Z;$++){let Y=J[($+Z-1)%Z],H=J[$],U=J[($+1)%Z],W=H[0]-Y[0],X=H[1]-Y[1],G=U[0]-H[0],F=U[1]-H[1],D=Math.hypot(W,X)||1,V=Math.hypot(G,F)||1,R=[X/D,-W/D],L=[F/V,-G/V],E=R[0]+L[0],N=R[1]+L[1],q=E*E+N*N,I=q>0.2?2/q:1;K.push([H[0]+E*Q*Math.min(I,1.6),H[1]+N*Q*Math.min(I,1.6)])}return K}function GO(J,Q){let Z=0,K=0;for(let O=0;O<J.length;O++){let B=J[O],_=J[(O+1)%J.length],j=_[0]-B[0],z=_[1]-B[1],f=Math.hypot(j,z),T=Math.atan2(z,j)*4;Z+=f*Math.cos(T),K+=f*Math.sin(T)}let $=Math.atan2(K,Z)/4,Y=Math.cos($),H=Math.sin($),U=J.map((O)=>[O[0]*Y+O[1]*H,-O[0]*H+O[1]*Y]),W=1e9,X=-1e9,G=1e9,F=-1e9;for(let O of U)W=Math.min(W,O[0]),X=Math.max(X,O[0]),G=Math.min(G,O[1]),F=Math.max(F,O[1]);let D=X-W,V=F-G,R=[],L=(O,B,_,j)=>{let z=(O+B)/2,f=(_+j)/2;R.push({x:z*Y-f*H,z:z*H+f*Y,w:B-O,d:j-_,a:$,u0:O,u1:B,v0:_,v1:j})};if(Q/(D*V)>0.9)return L(W,X,G,F),{R,cover:1};let E=Math.max(0.35,Math.max(D,V)/44),N=Math.ceil(D/E),q=Math.ceil(V/E),I=new Uint8Array(N*q);for(let O=0;O<q;O++)for(let B=0;B<N;B++)I[O*N+B]=x7(W+(B+0.5)*E,G+(O+0.5)*E,U)?1:0;let M=0,k=0;for(let O of I)M+=O;let C=I.slice();for(let O=0;O<3;O++){let B=new Int32Array(N+1),_=0,j=null;for(let g=0;g<q;g++){for(let A=0;A<N;A++)B[A]=I[g*N+A]?B[A]+1:0;let y=[];for(let A=0;A<=N;A++){let h=A<N?B[A]:0,v=A;while(y.length&&y.at(-1)[1]>=h){let[x,d]=y.pop(),c=d*(A-x);if(c>_)_=c,j=[x,A,g-d+1,g+1];v=x}y.push([v,h])}}if(!j||_<M*0.09||(j[1]-j[0])*E<1.8||(j[3]-j[2])*E<1.8)break;k+=_;for(let g=j[2];g<j[3];g++)for(let y=j[0];y<j[1];y++)I[g*N+y]=0;let[z,f,T,S]=j;if(O){let g=(v,x,d,c)=>{for(let p=d;p<c;p++)for(let Q0=v;Q0<x;Q0++)if(Q0<0||p<0||Q0>=N||p>=q||!C[p*N+Q0])return!1;return!0},y=R[0],A=Math.round((y.u1-y.u0)/2/E),h=Math.round((y.v1-y.v0)/2/E);if(W+z*E>=y.u1-E)for(let v=0;v<A&&g(z-1,z,T,S);v++)z--;else if(W+f*E<=y.u0+E)for(let v=0;v<A&&g(f,f+1,T,S);v++)f++;else if(G+T*E>=y.v1-E)for(let v=0;v<h&&g(z,f,T-1,T);v++)T--;else if(G+S*E<=y.v0+E)for(let v=0;v<h&&g(z,f,S,S+1);v++)S++}L(W+z*E,Math.min(X,W+f*E),G+T*E,Math.min(F,G+S*E))}return{R,cover:k/M}}function UU(J,Q,Z){let K=t.b,$=[],Y=HO(Q),H=UO(),U=new Map,X=new J8;J.add(X),t.wallMat=Y,t.roofMat=H;let G=(E,N)=>{let q=Math.floor(E/330)+","+Math.floor(N/330),I=U.get(q);if(!I)I={w:new L6({aUv:2,aS:4}),r:new L6({aR:3}),p:[new L6({uv:2}),new L6({uv:2}),new L6({uv:2}),new L6({uv:2})],ws:[],rs:[],ps:[[],[],[],[]]},U.set(q,I);return I},F=t.map.region,D=t.map.parkb||[];for(let E=0;E<K.length;E++){let N=K[E],q=N.r,I=q.length,M=0;N.cx=0,N.cz=0;for(let $0=0;$0<I;$0++){let F0=q[$0],_0=q[($0+1)%I];M+=F0[0]*_0[1]-_0[0]*F0[1],N.cx+=F0[0]/I,N.cz+=F0[1]/I}M=Math.abs(M)/2,N.a=M,N.gy=N.g,N.top=N.g+N.h;let k=Z(N);if(k===!0){N.hide=!0;continue}let C=G(N.cx,N.cz),O=C.w,B=C.r,_=a6(E*7919+13),j=_(),z=N.h,f=N.g-0.5,T=N.use;C.ws.push(O.count,E),C.rs.push(B.count,E);let S=k||null;if(!S&&D.some(($0)=>Math.hypot($0[0]-N.cx,$0[1]-N.cz)<14&&M>300))S="deck";if(!S)if(M<=26||z<2.6)S="shed";else if([0,3,14].includes(T)&&M<300&&z<11.5)S="house";else if(T===2&&M<170&&z<10.5)S="house";else if(T===1||T===2&&(N.st>=4||z>12))S=z<9.2&&M<420?"aptL":"apt";else if(T===7)S="hotel";else if(T===13)S=z<5.5?"green":"factory";else if(T===8)S=M>420?"school":M<230&&z<8?"house":"office";else if(T===6||T===9||T===5)S="office";else if(T===4||T===2)S="shop";else if(M>3500&&z>12)S="logi";else if(T===14)S=M<420&&z>7?"office":M>600?"shop":"house";else S="factory";N.kind=S;let g=($0)=>L8($0[_()*$0.length|0]),y=S==="house"||S==="shed"?g(ZO):S==="aptL"||S==="apt"||S==="hotel"?g(KO):S==="factory"||S==="logi"?g(YO):S==="school"?L8(15328472):S==="mall"?L8(14469038):S==="deck"?L8(14605526):S==="sta"?L8(15790318):g($O);if(N.wall)y=L8(N.wall);let A=N.isNew?HU[_()*5|0]:N.rc;if(S==="house"&&!N.isNew){if((A[0]+A[1]+A[2])/3>175)A=A.map((F0)=>F0*0.8);if(A[1]>A[0]*1.15&&A[1]>A[2]*1.1)A=HU[_()*5|0]}let h=UJ(A[0],A[1],A[2]).map(($0)=>y0($0*1.02,0.012,0.8)),v=S==="house"||S==="aptL"&&_()<0.75||S==="shed"&&M>12&&z>2.4&&_()<0.4,x=z,d=null,c=0,p=0;if(v){if(d=GO(q,M),d.cover<0.66||!d.R.length||Math.min(d.R[0].w,d.R[0].d)<2.2)d=null;if(d){let $0=_();if(c=$0<0.42?0:$0<0.78?1:2,M>170)c=$0<0.5?0:1;p=c===2?0.14+_()*0.14:0.36+_()*0.2;let F0=Math.min(d.R[0].w,d.R[0].d),_0=c===2?F0*p:F0/2*p,k0=Math.max(0.5,Math.min(2.7,z-2.5));if(_0>k0)p*=k0/_0,_0=k0;x=z-_0}}let Q0={house:"house",shed:T===13?"green":"blank",aptL:"house",apt:"aptE",hotel:"hotel",green:"green",factory:"factory",school:"school",office:"office",shop:"shop",logi:"logi",mall:"mall",deck:"deck",sta:"sta",staP:"staP"}[S],r=N.st||Math.max(1,Math.round(z/3.1)),o=x/r;if(o<2.35)r=Math.max(1,Math.round(x/2.7));if(o>4.6&&!["shop","factory","logi","mall","sta","green"].includes(S))r=Math.max(1,Math.round(x/3.4));if(S==="logi")r=Math.max(2,Math.round(z/6.5));if(S==="mall")r=3;if(S==="sta")r=3;if(S==="shed"||S==="green")r=1;let Z0={house:2.7,aptL:2.9,apt:3.3,hotel:3,factory:4.6,school:4.2,logi:6,mall:5.5,deck:6,sta:4.4,staP:4.4,office:3.3,shop:3.4,shed:2.7,green:3}[S],X0={house:0.42,aptL:0.5,apt:0.56,hotel:0.5,shop:0.85,office:0.55,school:0.12,mall:0.95,sta:0.95,deck:0.6}[S]??0.22,b0=!d&&M>45&&z>4&&!["green","shed"].includes(S),N0=b0?z:x,L0=-1,n=0;for(let $0=0;$0<I;$0++){let F0=q[$0],_0=q[($0+1)%I],k0=_0[0]-F0[0],z0=_0[1]-F0[1],A0=Math.hypot(k0,z0),n0=k0/A0;if(A0*(n0+0.25)>n)n=A0*(n0+0.25),L0=$0}O.col=y;let Y0=0;for(let $0=0;$0<I;$0++){let F0=q[$0],_0=q[($0+1)%I],k0=_0[0]-F0[0],z0=_0[1]-F0[1],A0=Math.hypot(k0,z0);if(A0<0.02)continue;let n0=-z0/A0,g0=k0/A0,l=Q0;if(S==="apt")l=A0<3.2?"aptE":g0>0.35||g0>-0.25&&n0>0.75&&A0>14?"aptS":g0<-0.35&&A0>8?"aptN":"aptE";if((S==="house"||S==="aptL")&&g0<-0.2)l="houseB";if(S==="shop"&&$0!==L0&&A0<60&&_()<0.55)l="shopB";if(S==="office"&&A0<7)l="panel";if(S==="sta"&&A0<10)l="staP";if(A0<1.5)l=S==="apt"?"aptE":S==="sta"||S==="mall"?"staP":S==="factory"?"factory":"blank";let X6=A0<1.5?A0/Z0:Math.max(1,Math.round(A0/Z0)),w0=A0<1.5?0.02:0,o0=[p7[l],(j*91+$0*0.137)%1,X0,r];o0[1]=l==="house"||l==="houseB"?j:o0[1],O.cur.aS=o0;let B0=-0.5/(N0/r),u0=N.g-0.5;if(O.quad([F0[0],u0,F0[1]],[_0[0],u0,_0[1]],[_0[0],N.g+N0,_0[1]],[F0[0],N.g+N0,F0[1]],[{aUv:[w0,B0]},{aUv:[w0+X6,B0]},{aUv:[w0+X6,r]},{aUv:[w0,r]}]),Y0+=A0,S==="apt"&&l==="aptS"&&A0>4.5||S==="aptL"&&g0>0.5&&A0>5||S==="house"&&$0===L0&&A0>6&&r>=2&&_()<0.5){let P0=S==="apt"?1.55:S==="aptL"?1.2:1,t0=N0/r,M6=Math.atan2(z0,k0),b=S!=="house",P=b?A0-0.1:Math.min(4.2,A0*0.5),i=b?0:(_()-0.5)*(A0-P)*0.8,G0=(F0[0]+_0[0])/2+k0/A0*i,W0=(F0[1]+_0[1])/2+z0/A0*i;O.cur.aUv=[0.2,0.2],O.cur.aS=[p7.panel,j,0,9];let I0=S==="apt"?z>25?_()<0.85:_()<0.45:_()<0.2;for(let q0=S==="apt"&&z>25?1:1;q0<r;q0++){let J0=N.g+q0*t0;if(O.col=[y[0]*0.92,y[1]*0.92,y[2]*0.92],O.box(G0+n0*P0/2,J0-0.2,W0+g0*P0/2,P,0.2,P0,M6,!0),O.col=I0?[0.46,0.58,0.55]:q0<3&&z>30?[0.3,0.38,0.47]:y,O.box(G0+n0*(P0-0.06),J0,W0+g0*(P0-0.06),P,1.12,0.08,M6),O.box(G0-k0/A0*(P/2-0.04)+n0*P0/2,J0,W0-z0/A0*(P/2-0.04)+g0*P0/2,0.08,1.12,P0,M6),O.box(G0+k0/A0*(P/2-0.04)+n0*P0/2,J0,W0+z0/A0*(P/2-0.04)+g0*P0/2,0.08,1.12,P0,M6),I0)O.col=[0.8,0.8,0.8],O.box(G0+n0*(P0-0.06),J0+1.12,W0+g0*(P0-0.06),P,0.06,0.1,M6)}if(S==="apt"){O.col=y;let q0=Math.max(1,Math.round(A0/7));for(let J0=0;J0<=q0;J0++){let U0=-A0/2+0.15+(A0-0.3)*J0/q0;O.box(G0+k0/A0*U0+n0*P0*0.5,N.g,W0+z0/A0*U0+g0*P0*0.5,0.28,N0,P0+0.05,M6)}O.col=[y[0]*0.92,y[1]*0.92,y[2]*0.92],O.box(G0+n0*P0/2,N.g+N0-0.18,W0+g0*P0/2,P,0.18,P0,M6,!0)}O.col=y}if(S==="shop"&&$0===L0&&A0>6){O.cur.aUv=[0.2,0.2],O.cur.aS=[p7.panel,j,0,9];let P0=[13120812,2056104,15305498,2850122,3355443,11542332,1269132];O.col=L8(P0[_()*P0.length|0]);let t0=Math.atan2(z0,k0);O.box((F0[0]+_0[0])/2+n0*0.15,N.g+Math.min(N0-1.1,3.5),(F0[1]+_0[1])/2+g0*0.15,A0*0.96,0.95,0.3,t0,!0),O.col=y}}let O0=N.g+(b0?z-0.65:x);if(!d){let $0=L9.triangulateShape(q.map((g0)=>new r0(g0[0],g0[1])),[]),F0=M>160&&z<27&&!N.isNew&&S!=="green",_0=b0?WO(q,0.22):q,k0=N.cx<(F.x0+F.x1)/2?0:1,z0=N.cz<(F.z0+F.z1)/2?0:1,A0=F0?C.p[z0*2+k0]:B;if(F0)C.ps[z0*2+k0].push(A0.count,E);A0.col=F0?[1,1,1]:S==="green"?[0.62,0.68,0.64]:h;let n0=A0.count;for(let g0 of _0)A0.v(g0[0],O0,g0[1],0,1,0,F0?{uv:[(g0[0]-F.x0)/(F.x1-F.x0)*2-k0,(g0[1]-F.z0)/(F.z1-F.z0)*2-z0]}:{aR:[g0[0],g0[1],4]});for(let g0 of $0){let[l,X6,w0]=g0;if(XO(q[l],q[X6],q[w0])>0)A0.i.push(n0+l,n0+w0,n0+X6);else A0.i.push(n0+l,n0+X6,n0+w0)}if(b0){O.cur.aUv=[0.2,0.2],O.cur.aS=[p7.panel,j,0,9],O.col=[y[0]*0.9,y[1]*0.9,y[2]*0.9];let g0=N.g+z;for(let l=0;l<I;l++){let X6=(l+1)%I,w0=q[l],o0=q[X6],B0=_0[X6],u0=_0[l];O.quad([w0[0],g0,w0[1]],[o0[0],g0,o0[1]],[B0[0],g0,B0[1]],[u0[0],g0,u0[1]]),O.quad([B0[0],O0,B0[1]],[u0[0],O0,u0[1]],[u0[0],g0,u0[1]],[B0[0],g0,B0[1]])}if((S==="apt"||S==="hotel")&&M>90&&z>11){O.col=[0.62,0.62,0.6];let l=1+(_()*3|0);for(let X6=0;X6<l;X6++){let w0=[N.cx+(_()-0.5)*5,N.cz+(_()-0.5)*5];if(x7(w0[0],w0[1],q))O.box(w0[0],O0,w0[1],1.6+_()*2,1.1+_()*1.4,1.4+_()*1.5,Math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]))}}}}else{let $0=N.use===0&&M>130&&_()<0.5?2:_()<0.72?0:1,F0=c!==2&&_()<0.2;d.R.forEach((_0,k0)=>{let z0=_0.w>=_0.d,A0=z0?_0.w:_0.d,n0=z0?_0.d:_0.w,g0=_0.a+(z0?0:Math.PI/2),l=Math.cos(g0),X6=Math.sin(g0),w0=(D0,R0,S0)=>[_0.x+D0*l-S0*X6,N.g+R0,_0.z+D0*X6+S0*l],o0=S==="shed"?0.15:0.42,B0=0.16,u0=A0/2,P0=n0/2;B.col=h;let t0=(D0,R0)=>{let S0=(V0)=>({aR:[V0[0],V0[1],$0]});B.quad(D0[0],D0[1],D0[2],D0[3],R0.map(S0))},M6=(D0)=>[D0[0],D0[1]-0.16,D0[2]],b=(D0)=>{let R0=B.col;B.col=[R0[0]*0.55+0.05,R0[1]*0.55+0.05,R0[2]*0.55+0.05],B.cur.aR=[0,0,9];for(let S0=0;S0<D0.length;S0++){let V0=D0[S0],K6=D0[(S0+1)%D0.length];B.quad(M6(V0),M6(K6),K6,V0)}B.col=[0.55,0.53,0.5],B.col=R0};if(O.cur.aUv=[0.2,0.2],O.cur.aS=[p7.blank,0,0,9],O.col=y,c===2){let D0=n0*p,R0=x-o0*p,S0=x+D0+o0*p,V0=Math.sin(g0)*0+Math.cos(g0)>=0?1:-1,K6=w0(-u0-o0,V0>0?S0:R0,-P0-o0),p0=w0(u0+o0,V0>0?S0:R0,-P0-o0),j0=w0(u0+o0,V0>0?R0:S0,P0+o0),$6=w0(-u0-o0,V0>0?R0:S0,P0+o0);t0([$6,j0,p0,K6],[[0,n0],[A0,n0],[A0,0],[0,0]]),b([$6,j0,p0,K6]);let T6=-V0*P0,Q8=V0*P0,c8=x+D0-0.1,y9=[w0(-u0,x,T6),w0(u0,x,T6),w0(u0,c8,T6),w0(-u0,c8,T6)];if(V0>0)O.quad(y9[1],y9[0],y9[3],y9[2]);else O.quad(...y9);for(let h9 of[-1,1]){let H7=w0(h9*u0,x,Q8),n8=w0(h9*u0,x,T6),VJ=w0(h9*u0,c8,T6);if(h9*V0>0)O.tri(H7,n8,VJ);else O.tri(n8,H7,VJ)}return}let P=P0*p,i=x-o0*p,G0=x+P,W0=c===1&&A0>n0*0.9&&k0===0,I0=W0?Math.max(0,u0-P0):u0+o0*0.7,q0=P0+o0,J0=W0?u0+o0:u0+o0*0.7,U0=Math.hypot(q0,P+o0*p),C0=w0(-J0,i,q0),c0=w0(J0,i,q0),m=w0(J0,i,-q0),H0=w0(-J0,i,-q0),E0=w0(-I0,G0,0),M0=w0(I0,G0,0);if(t0([C0,c0,M0,E0],[[-J0,U0],[J0,U0],[I0,0],[-I0,0]]),t0([m,H0,E0,M0],[[-J0,U0],[J0,U0],[I0,0],[-I0,0]]),W0)B.tri(c0,m,M0,[{aR:[-q0,U0,$0]},{aR:[q0,U0,$0]},{aR:[0,0,$0]}]),B.tri(H0,C0,E0,[{aR:[-q0,U0,$0]},{aR:[q0,U0,$0]},{aR:[0,0,$0]}]),b([C0,c0,m,H0]);else{b([C0,c0,M0,E0].slice(0,2).concat([m,H0]));let D0=B.col;B.col=[0.62,0.6,0.57],B.cur.aR=[0,0,9];for(let R0 of[[c0,M0,m],[H0,E0,C0]])B.quad(M6(R0[0]),M6(R0[1]),R0[1],R0[0]),B.quad(M6(R0[1]),M6(R0[2]),R0[2],R0[1]);B.col=D0,O.tri(w0(u0,x,P0),w0(u0,x,-P0),w0(u0,G0-0.12,0)),O.tri(w0(-u0,x,-P0),w0(-u0,x,P0),w0(-u0,G0-0.12,0))}if(B.col=[0.5,0.48,0.45],B.cur.aR=[0,0,9],B.quad(M6(H0),M6(m),M6(c0),M6(C0)),B.col=h,F0&&k0===0&&A0>6){let D0=Math.cos(g0)>=0?1:-1,R0=Math.min(W0?I0*2+1.2:A0-1.6,7),S0=($6)=>[q0*$6,i+(G0-i)*(1-$6)+0.1],[V0,K6]=S0(0.86),[p0,j0]=S0(0.18);if(R0>2.5){let $6=R0/2,T6=[w0(-$6*D0,K6,V0*D0),w0($6*D0,K6,V0*D0),w0($6*D0,j0,p0*D0),w0(-$6*D0,j0,p0*D0)],Q8=U0*0.68;B.quad(...T6,[[0,0],[R0,0],[R0,Q8],[0,Q8]].map((c8)=>({aR:[Math.round(R0)/R0*c8[0],c8[1],3]})))}}})}O.cur.aUv=[0,0]}let V=Q.g.map((E)=>{let N=new _6({map:E,roughness:0.9});return N.onBeforeCompile=(q)=>{q.fragmentShader=q.fragmentShader.replace("#include <map_fragment>","vec3 pc=texture2D(map,vMapUv).rgb*vec3(1.10,1.02,.86);float pl=dot(pc,vec3(.3,.59,.11));float bs=smoothstep(.10,.55,(pc.b-pc.r)/(pl+.01))*smoothstep(.16,.03,pl);pc=mix(pc,vec3(.17,.17,.165)+pl*.9,bs*.62);pc=mix(pc,vec3(pl),.25);diffuseColor.rgb*=pc;")},N});for(let E of U.values()){let N=(q,I,M)=>{if(!q.i.length)return;let k=new G6(q.geo(),I);k.castShadow=k.receiveShadow=!0,k.matrixAutoUpdate=!1,k.userData.idx=M,X.add(k),$.push(k)};N(E.w,Y,E.ws),N(E.r,H,E.rs),E.p.forEach((q,I)=>N(q,V[I],E.ps[I]))}let R=24,L=new Map;return K.forEach((E,N)=>{if(E.hide&&!E.solid)return;let q=1e9,I=-1e9,M=1e9,k=-1e9;for(let C of E.r)q=Math.min(q,C[0]),I=Math.max(I,C[0]),M=Math.min(M,C[1]),k=Math.max(k,C[1]);for(let C=Math.floor(q/R);C<=Math.floor(I/R);C++)for(let O=Math.floor(M/R);O<=Math.floor(k/R);O++){let B=C+","+O;if(!L.has(B))L.set(B,[]);L.get(B).push(N)}}),t.hit=(E,N)=>{for(let q of L.get(Math.floor(E/R)+","+Math.floor(N/R))||[])if(x7(E,N,K[q].r))return K[q];return null},t.extraPick=[],t.pick=(E)=>{let N=E.intersectObjects([...$,...t.extraPick],!1)[0];if(!N)return null;if(N.object.userData.b)return{b:N.object.userData.b,i:-1,p:N.point};let q=N.object.userData.idx,I=N.face.a,M=-1;for(let k=0;k<q.length;k+=2){if(q[k]>I)break;M=q[k+1]}return M<0?null:{b:K[M],i:M,p:N.point}},{grp:X,list:$}}var XJ=(J)=>new _6({vertexColors:!0,roughness:0.85,...J}),DZ=(J,Q)=>{let Z=J[Math.max(0,Q-1)],K=J[Math.min(J.length-1,Q+1)],$=Math.hypot(K[0]-Z[0],K[1]-Z[1])||1;return[(K[0]-Z[0])/$,(K[1]-Z[1])/$]},WU=(J,Q,Z,K)=>{let $=new JJ({color:J,transparent:!0,opacity:Q,depthWrite:!1});return $.customProgramCacheKey=()=>"wire"+Z+"_"+K,$.onBeforeCompile=(Y)=>{Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying float vZ;`).replace("#include <project_vertex>",`#include <project_vertex>
vZ=-mvPosition.z;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying float vZ;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a*=smoothstep(${K.toFixed(1)},${Z.toFixed(1)},vZ);`)},$},m7=(J,Q,Z,K=420)=>{let $=new Map;return{at(Y,H){let U=Math.floor(Y/K)+","+Math.floor(H/K);if(!$.has(U))$.set(U,new L6(Z));return $.get(U)},done(Y={}){let H=[];for(let U of $.values()){if(!U.i.length)continue;let W=new G6(U.geo(),Q);W.castShadow=Y.cast!==!1,W.receiveShadow=!0,W.matrixAutoUpdate=!1,J.add(W),H.push(W)}return H}}};function GU(J){let Q=m7(J,XJ({roughness:0.9}));t.decks=[];let Z=[0.062,0.064,0.068],K=[0.42,0.415,0.4],$=[0.75,0.75,0.73];for(let Y of t.map.roads){if(!Y.b)continue;let H=Y.p,U=H.length,W=Y.w+(Y.w>4?0.8:0),X=Y.w<=3.5,G=X?0.45:1,F=Q.at(H[U>>1][0],H[U>>1][1]),D=1e9;for(let E of H)D=Math.min(D,F6(E[0],E[1]));let V=H.map((E,N)=>{let[q,I]=DZ(H,N);return{x:E[0],y:E[2]+0.12,z:E[1],nx:I,nz:-q}}),R=(E,N,q)=>[E.x+E.nx*N,E.y+q,E.z+E.nz*N];for(let E=0;E<U-1;E++){let N=V[E],q=V[E+1],I=W/2;t.decks.push([N.x,N.z,q.x,q.z,N.y,q.y,I]),F.col=X?[0.34,0.33,0.31]:Z,F.quad(R(N,I,0),R(q,I,0),R(q,-I,0),R(N,-I,0)),F.quad(R(N,-I,0),R(q,-I,0),R(q,I,0),R(N,I,0)),F.i.splice(-6),F.col=K,F.quad(R(N,I,-G),R(N,I,0),R(q,I,0),R(q,I,-G)),F.quad(R(q,-I,-G),R(q,-I,0),R(N,-I,0),R(N,-I,-G)),F.quad(R(N,-I,-G),R(q,-I,-G),R(q,I,-G),R(N,I,-G)),F.quad(R(N,I,-G),R(q,I,-G),R(q,-I,-G),R(N,-I,-G));for(let M of[-1,1]){let k=X?1.15:0.95,C=M*I,O=M*(I-0.22);F.col=X?[0.5,0.56,0.58]:K;let B=R(N,C,-0.1),_=R(q,C,-0.1),j=R(q,C,k),z=R(N,C,k),f=R(N,O,0),T=R(q,O,0),S=R(q,O,k),g=R(N,O,k);if(M>0)F.quad(B,z,j,_),F.quad(T,S,g,f),F.quad(g,S,j,z);else F.quad(_,j,z,B),F.quad(f,g,S,T),F.quad(z,j,S,g)}if(!X){F.col=$;let M=(k,C)=>{let O=R(N,k+0.08,0.02),B=R(q,k+0.08,0.02),_=R(q,k-0.08,0.02),j=R(N,k-0.08,0.02);if(!C||E%2)F.quad(O,B,_,j)};if(M(I-0.75),M(-I+0.75),Y.l!==1&&W>6)M(0,Y.o)}}let L=14;for(let E=1;E<U-1;E++){L+=Math.hypot(H[E][0]-H[E-1][0],H[E][1]-H[E-1][1]);let N=F6(H[E][0],H[E][1]);if(L>24&&V[E].y-N>2.6){if(t.map.rails.some((C)=>C.p.some((O)=>Math.hypot(O[0]-H[E][0],O[1]-H[E][1])<4)))continue;L=0;let[I,M]=DZ(H,E),k=Math.atan2(M,I);if(F.col=[0.4,0.395,0.38],X)F.cyl(H[E][0],N-0.5,H[E][1],0.35,V[E].y-N-G+0.5,10);else F.box(H[E][0],N-0.5,H[E][1],1.5,V[E].y-N-G+0.5-0.8,Math.min(W*0.5,4.5),k),F.box(H[E][0],V[E].y-G-0.85,H[E][1],1.9,0.9,W*0.92,k,!0)}}}Q.done(),t.deckAt=(Y,H,U)=>{let W=null;for(let X of t.decks){let G=X[2]-X[0],F=X[3]-X[1],D=G*G+F*F,V=((Y-X[0])*G+(H-X[1])*F)/D;if(V<0||V>1)continue;if(Math.abs((Y-X[0])*F-(H-X[1])*G)/Math.sqrt(D)>X[6])continue;let L=X[4]+(X[5]-X[4])*V;if(Math.abs(L-U)<1.6&&(W===null||L>W))W=L}return W}}var l7=(J,Q)=>F6(J,Q)+0.32-(t.trenchDepth?t.trenchDepth(J,Q):0);function EU(J){let Q=m7(J,XJ({roughness:0.5,metalness:0.5}),{},500),Z=m7(J,XJ({roughness:0.95}),{},500);for(let H of t.map.rails){if(H.t&&H.l<-1)continue;let U=H.p,W=0;for(let X=0;X<U.length-1;X++){let G=U[X],F=U[X+1],D=F[0]-G[0],V=F[1]-G[1],R=Math.hypot(D,V);if(R<0.05)continue;let L=D/R,E=V/R,N=Q.at(G[0],G[1]),q=Z.at(G[0],G[1]),I=l7(G[0],G[1]),M=l7(F[0],F[1]);N.col=[0.34,0.3,0.27];for(let k of[-0.55,0.55])N.bar([G[0]-E*k,I,G[1]+L*k],[F[0]-E*k,M,F[1]+L*k],0.05);q.col=[0.3,0.28,0.25];for(let k=0.7-W%0.7;k<R;k+=0.7){let C=k/R;q.box(G[0]+D*C,I+(M-I)*C-0.24,G[1]+V*C,0.2,0.16,2,Math.atan2(V,D))}W+=R}}Q.done({cast:!1}),Z.done({cast:!1});let K=m7(J,XJ({roughness:0.5,metalness:0.4}),{},500),$=t.map.rails.filter((H)=>!H.y&&!H.t),Y=0;K.at(0,0);for(let H of $)for(let U=1;U<H.p.length;U++){let W=H.p[U-1],X=H.p[U];if(Y+=Math.hypot(X[0]-W[0],X[1]-W[1]),Y<38)continue;Y=0;let G=Math.hypot(X[0]-W[0],X[1]-W[1]),F=(X[0]-W[0])/G,D=(X[1]-W[1])/G,V=l7(X[0],X[1])-0.3,R=K.at(X[0],X[1]);if(t.hit?.(X[0],X[1]))continue;R.col=[0.5,0.55,0.53];let L=(E,N)=>[X[0]-D*E,V+N,X[1]+F*E];R.bar(L(-4.4,0),L(-4.4,6.4),0.13),R.bar(L(4.4,0),L(4.4,6.4),0.13),R.bar(L(-4.4,6.3),L(4.4,6.3),0.1),R.bar(L(-4.4,5.8),L(4.4,5.8),0.07)}K.done()}var u$;function NU(){if(u$)return u$;let J=M8(2048,360,(D,V,R)=>{let L=D.createLinearGradient(0,0,0,R);L.addColorStop(0,"#c4c9cc"),L.addColorStop(0.5,"#d6dadc"),L.addColorStop(1,"#a9aeb1"),D.fillStyle=L,D.fillRect(0,0,V,R),D.fillStyle="#00000018";for(let E=10;E<R;E+=26)D.fillRect(0,E,V,2);D.fillStyle="#0f9c9a",D.fillRect(0,26,V,20),D.fillStyle="#1d4c9c",D.fillRect(0,48,V,6),D.fillStyle="#0f9c9a",D.fillRect(0,214,V,18),D.fillStyle="#ffffff",D.fillRect(0,232,V,5);for(let E=0;E<4;E++){let N=V*(E+0.5)/4-74;D.fillStyle="#b4babd",D.fillRect(N,62,148,270),D.fillStyle="#7c8488",D.fillRect(N+73,62,2,270),D.fillRect(N,62,2,270),D.fillRect(N+146,62,2,270),D.fillStyle="#17242c",D.fillRect(N+12,82,52,112),D.fillRect(N+84,82,52,112),D.fillStyle="#0f9c9a",D.fillRect(N,214,148,18)}for(let E=0;E<3;E++){let N=V*(E+1)/4-146;D.fillStyle="#17242c",D.fillRect(N,84,140,100),D.fillRect(N+152,84,140,100)}}),Q=M8(512,640,(D,V,R)=>{D.fillStyle="#d2d6d8",D.fillRect(0,0,V,R),D.fillStyle="#0c1216",D.beginPath(),D.moveTo(50,60),D.lineTo(462,60),D.lineTo(486,350),D.lineTo(26,350),D.fill(),D.fillStyle="#0f9c9a",D.fillRect(0,372,V,40),D.fillStyle="#1d4c9c",D.fillRect(0,416,V,12),D.fillStyle="#f7a81b",D.font="bold 40px sans-serif",D.textAlign="center",D.fillText("浦和美園",V/2,104),D.fillStyle="#fffdf0";for(let L of[66,402])D.fillRect(L,452,44,26);D.fillStyle="#777",D.fillRect(60,560,V-120,60)}),Z=new L6({uv:2}),K=new L6({uv:2}),$=new L6,Y=19.4,H=1.4,U=1,W=3.7,X=Y/2;Z.quad([-X,U,H],[X,U,H],[X,W,H],[-X,W,H],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),Z.quad([X,U,-H],[-X,U,-H],[-X,W,-H],[X,W,-H],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),$.col=[0.32,0.33,0.34],$.quad([-X,W,H],[X,W,H],[X,W+0.32,H*0.62],[-X,W+0.32,H*0.62]),$.quad([X,W,-H],[-X,W,-H],[-X,W+0.32,-H*0.62],[X,W+0.32,-H*0.62]),$.quad([-X,W+0.32,H*0.62],[X,W+0.32,H*0.62],[X,W+0.32,-H*0.62],[-X,W+0.32,-H*0.62]),$.col=[0.5,0.5,0.5],$.box(-3.5,W+0.3,0,4,0.32,1.8),$.box(3.5,W+0.3,0,4,0.32,1.8),$.col=[0.07,0.07,0.075],$.box(0,0.45,0,10,0.55,2.2);for(let D of[-6.7,6.7])$.box(D,0.1,0,3.4,0.75,1.9);$.col=[0.45,0.46,0.47],$.quad([-X,U,-H],[-X,U,H],[-X,W+0.2,H],[-X,W+0.2,-H]),$.quad([X,U,H],[X,U,-H],[X,W+0.2,-H],[X,W+0.2,H]),$.quad([-X,U,-H],[X,U,-H],[X,U,H],[-X,U,H]),K.quad([X+0.55,U-0.1,H],[X+0.55,U-0.1,-H],[X+0.2,W+0.25,-H],[X+0.2,W+0.25,H],[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}]),K.quad([X,U,H],[X+0.55,U-0.1,H],[X+0.2,W+0.25,H],[X,W,H],[{uv:[0.02,0.55]},{uv:[0.02,0.55]},{uv:[0.02,0.05]},{uv:[0.02,0.05]}]),K.quad([X+0.55,U-0.1,-H],[X,U,-H],[X,W,-H],[X+0.2,W+0.25,-H],[{uv:[0.02,0.55]},{uv:[0.02,0.55]},{uv:[0.02,0.05]},{uv:[0.02,0.05]}]),J.flipY=Q.flipY=!1,J.needsUpdate=Q.needsUpdate=!0;let G=new _6({map:J,roughness:0.32,metalness:0.35,emissiveMap:J,emissive:0}),F=new _6({map:Q,roughness:0.3,emissiveMap:Q,emissive:0});return u$={side:Z.geo(),front:K.geo(),body:$.geo(),ms:G,mf:F,mb:XJ({roughness:0.6})}}function XU(J,Q){let Z=NU(),K=[];for(let $=0;$<Q;$++){let Y=new J8;for(let[H,U]of[[Z.side,Z.ms],[Z.body,Z.mb]]){let W=new G6(H,U);W.castShadow=W.receiveShadow=!0,Y.add(W)}if($===0||$===Q-1){let H=new G6(Z.front,Z.mf);if(H.castShadow=!0,$===Q-1)H.rotation.y=Math.PI;Y.add(H)}J.add(Y),K.push(Y)}return K}var OZ=(J)=>{let Q=[0];for(let Z=1;Z<J.length;Z++)Q.push(Q[Z-1]+Math.hypot(J[Z][0]-J[Z-1][0],J[Z][1]-J[Z-1][1]));return{p:J,s:Q,L:Q.at(-1),at(Z){let K=1;while(K<Q.length-1&&Q[K]<Z)K++;let $=(Z-Q[K-1])/(Q[K]-Q[K-1]||1),Y=J[K-1],H=J[K];return[Y[0]+(H[0]-Y[0])*$,Y[1]+(H[1]-Y[1])*$]}}};function FU(J){let Q=t.map.rails.filter((X)=>!X.y&&!(X.t&&X.l<-1)).map((X)=>X.p.map((G)=>[G[0],G[1]])),Z=(X)=>X[0].toFixed(0)+","+X[1].toFixed(0),K=[];while(Q.length){let X=Q.shift(),G=!0;while(G){G=!1;for(let F=0;F<Q.length;F++){let D=Q[F],V=X.at(-1),R=X[0],L=(E,N)=>Math.hypot(E[0]-N[0],E[1]-N[1])<1.2;if(L(D[0],V))X=X.concat(D.slice(1));else if(L(D.at(-1),V))X=X.concat(D.slice().reverse().slice(1));else if(L(D.at(-1),R))X=D.concat(X.slice(1));else if(L(D[0],R))X=D.slice().reverse().concat(X.slice(1));else continue;Q.splice(F,1),G=!0;break}}K.push(X)}if(K.sort((X,G)=>OZ(G).L-OZ(X).L),t.railChains=K,t.trench)for(let X of K.slice(0,2)){let G=X[0][1]>X.at(-1)[1],F=G?X[0]:X.at(-1),D=[F[0]+t.trench.dir[0]*165,F[1]+t.trench.dir[1]*165];if(G)X.unshift(D);else X.push(D)}let $=(X,G,F,D=0)=>X.forEach((V,R)=>{let L=F-R*20,E=G.at(y0(L+6.7,0,G.L)),N=G.at(y0(L-6.7,0,G.L)),q=(E[0]+N[0])/2,I=(E[1]+N[1])/2,M=l7(E[0],E[1]),k=l7(N[0],N[1]);V.position.set(q,(M+k)/2-0.1,I),V.rotation.set(0,-Math.atan2(E[1]-N[1],E[0]-N[0]),0),V.rotateZ(Math.atan2(M-k,13.4)),V.visible=L>14&&L<G.L-2}),Y=[];K.slice(0,2).forEach((X,G)=>{if(X[0][1]<X.at(-1)[1])X.reverse();let F=OZ(X),D=XU(J,6),V=F.L*0.8,R=1e9;for(let L=0;L<F.L;L+=4){let E=F.at(L),N=Math.hypot(E[0]-318,E[1]-517);if(N<R)R=N,V=L+58}Y.push({P:F,g:D,stop:V,t:G*70,k:G})});let H=170;t.trains=Y;let U=t.map.rails.filter((X)=>X.y==="yard").map((X)=>OZ(X.p.map((G)=>[G[0],G[1]]))).filter((X)=>X.L>95).sort((X,G)=>G.L-X.L),W=a6(42);return U.slice(0,11).forEach((X,G)=>{if(G%4===3)return;let F=Math.min(6,Math.floor((X.L-24)/20));if(F>2)$(XU(J,F),X,Math.min(X.L-14,F*20+10+W()*12))}),(X)=>{for(let F of Y){F.t=(F.t+X)%H;let{t:D,stop:V}=F,R=-140,L,E=(N)=>1-(1-N)*(1-N);if(D<34)L=R+(V-R)*E(D/34);else if(D<74)L=V;else if(D<112){let N=(D-74)/38;L=V+(R-V)*N*N}else L=R;$(F.g,F.P,L)}let G=NU();G.ms.emissive.setScalar(D6.uNight.value*0.55),G.mf.emissive.setScalar(D6.uNight.value*0.5)}}function OU(J){let Q=t.map,Z=m7(J,XJ({roughness:0.8}),{},420),K=new _6({color:15658734,emissive:16767392,emissiveIntensity:0}),$=[],Y=[],H=a6(5),U=/^(trunk|secondary|tertiary|trunk_link)$/,W=/^(residential|unclassified)$/,X=[],G=(O,B,_)=>{for(let j of X)if((j[0]-O)**2+(j[1]-B)**2<_*_)return!1;return!0};for(let O of Q.roads){if(O.b)continue;let B=U.test(O.t),_=W.test(O.t);if(!B&&!_)continue;let j=B?20:12+H()*14,z=1,f=null,T=B?36:31;for(let S=1;S<O.p.length;S++){let g=O.p[S-1],y=O.p[S],A=Math.hypot(y[0]-g[0],y[1]-g[1]);if(A<0.1)continue;let h=(y[0]-g[0])/A,v=(y[1]-g[1])/A;if(j+=A,j<T)continue;if(j=0,B){let x=O.w/2+1,d=O.o?1:z=-z,c=y[0]+v*x*d,p=y[1]-h*x*d;if(t.hit(c,p)||!G(c,p,16))continue;X.push([c,p]);let Q0=F6(c,p),r=Z.at(c,p);r.col=[0.45,0.47,0.47],r.cyl(c,Q0,p,0.11,8.4,6,0.07);let o=-v*d,Z0=h*d;r.bar([c,Q0+8.3,p],[c+o*1.9,Q0+8.9,p+Z0*1.9],0.05),r.col=[0.6,0.6,0.6],r.box(c+o*2.2,Q0+8.84,p+Z0*2.2,0.8,0.12,0.28,Math.atan2(Z0,o)),$.push([c+o*2.2,Q0+8.82,p+Z0*2.2,Math.atan2(Z0,o),1])}else{let d=y[0]+v*3.1,c=y[1]-h*3.1;if(t.hit(d,c)||!G(d,c,14)){f=null;continue}X.push([d,c]);let p=F6(d,c),Q0=Z.at(d,c);Q0.col=[0.4,0.39,0.37],Q0.cyl(d,p,c,0.17,11.2,7,0.11);let r=(Z0,X0)=>[d+v*Z0,p+X0,c-h*Z0];if(Q0.col=[0.36,0.36,0.36],Q0.bar(r(-0.9,10.6),r(0.9,10.6),0.045),Q0.bar(r(-0.8,9.9),r(0.8,9.9),0.045),H()<0.33)Q0.col=[0.47,0.48,0.47],Q0.cyl(d+v*0.45,p+8.4,c-h*0.45,0.24,0.85,8);if(H()<0.5)Q0.col=[0.6,0.6,0.6],Q0.box(d-v*0.5,p+5.6,c+h*0.5,0.5,0.1,0.2,Math.atan2(h,-v)),$.push([d-v*0.5,p+5.58,c+h*0.5,0,0.55]);let o=[r(-0.8,10.68),r(0,10.68),r(0.8,10.68),r(-0.6,9.95),r(0.6,9.95),r(0.2,7.2)];if(f&&Math.hypot(f[0][0]-o[0][0],f[0][2]-o[0][2])<46)for(let Z0=0;Z0<o.length;Z0++){let X0=f[Z0],b0=o[Z0],N0=Z0>4?0.8:0.45;for(let n=0;n<5;n++)for(let Y0 of[n/5,(n+1)/5])Y.push(X0[0]+(b0[0]-X0[0])*Y0,X0[1]+(b0[1]-X0[1])*Y0-N0*4*Y0*(1-Y0),X0[2]+(b0[2]-X0[2])*Y0)}f=o}}}let F=[];t.sigs=[];for(let[O,B]of Q.signals){let _=1e9,j=null,z=0;for(let g of Q.roads){if(/foot|cycle|path|steps|pedes|service/.test(g.t))continue;for(let y=0;y<g.p.length;y++){let A=Math.hypot(g.p[y][0]-O,g.p[y][1]-B);if(A<_)_=A,j=g,z=y}}if(!j||_>12)continue;let[f,T]=DZ(j.p,z),S=Math.abs(f)>Math.abs(T)?0:1;for(let g of[1,-1]){let y=Math.min(7.5,j.w/2+1.4),A=O+T*y*g,h=B-f*y*g;if(!G(A,h,3)||t.hit(A,h))continue;X.push([A,h]);let v=F6(A,h),x=Z.at(A,h);x.col=[0.52,0.53,0.52],x.cyl(A,v,h,0.12,6.4,7,0.09);let d=-T*g,c=f*g;x.bar([A,v+5.9,h],[A+d*3.6,v+5.9,h+c*3.6],0.05);let p=A+d*3.2,Q0=h+c*3.2,r=Math.atan2(c,d),o=-f*g,Z0=-T*g;x.col=[0.62,0.64,0.63],x.box(p,v+5.65,Q0,1.25,0.46,0.2,r);for(let X0=0;X0<3;X0++)F.push({x:p+d*(X0-1)*0.38*1+o*0.13,y:v+5.88,z:Q0+c*(X0-1)*0.38+Z0*0.13,a:Math.atan2(o,Z0),k:g>0?2-X0:2-X0,hd:S})}}let D=new X8(new ZJ(0.155,12),new I9({side:g6}),Math.max(1,F.length)),V=new f6;F.forEach((O,B)=>{V.position.set(O.x,O.y,O.z),V.rotation.set(0,O.a,0),V.updateMatrix(),D.setMatrixAt(B,V.matrix)}),D.count=F.length,J.add(D);let R=-1,L=[new i0(0,1.1,0.75),new i0(1.9,1.05,0),new i0(2.2,0.08,0.05)],E=new i0(0.03,0.035,0.03);t.phase=(O,B)=>{let _=(B+(O?26:0))%52;return _<21?0:_<24?1:2};let N=new X8(new Q9(0.66,0.05,0.22),K,Math.max(1,$.length));$.forEach((O,B)=>{V.position.set(O[0],O[1],O[2]),V.rotation.set(0,-O[3],0),V.updateMatrix(),N.setMatrixAt(B,V.matrix)}),J.add(N),t.lamps=$;let q=new z6;q.setAttribute("position",new U6($.flatMap((O)=>[O[0],O[1]+0.1,O[2]]),3));let I=new z7({color:16763016,size:2.6,sizeAttenuation:!1,map:M8(32,32,(O)=>{let B=O.createRadialGradient(16,16,0,16,16,16);B.addColorStop(0,"#fff"),B.addColorStop(0.45,"#bbb"),B.addColorStop(1,"#000"),O.fillStyle=B,O.fillRect(0,0,32,32)}),transparent:!0,depthWrite:!1,blending:L7}),M=new sQ(q,I);M.frustumCulled=!1,J.add(M),Z.done();let k=new z6;k.setAttribute("position",new U6(Y,3));let C=new QJ(k,WU(1776928,0.8,18,120));return J.add(C),(O,B,_)=>{K.emissiveIntensity=D6.uNight.value*9,M.visible=D6.uNight.value>0.05&&_.position.y>30,I.opacity=D6.uNight.value*0.8,C.visible=_.position.y<260;let j=Math.floor(B*2);if(j!==R){if(R=j,F.forEach((z,f)=>D.setColorAt(f,t.phase(z.hd,B)===z.k?L[z.k]:E)),D.instanceColor)D.instanceColor.needsUpdate=!0}}}function DU(J){let Q=new L6,Z=t.map.towers,K=[];Q.col=[0.56,0.58,0.58];let $=[];for(let[H,U]of Z){let W=0;for(let q of t.map.power)for(let I=0;I<q.length;I++)if(Math.hypot(q[I][0]-H,q[I][1]-U)<8){let[M,k]=DZ(q,I);W=Math.atan2(k,M)}let X=F6(H,U),G=44,F=Math.cos(W),D=Math.sin(W),V=(q,I,M)=>[H+q*F-I*D,X+M,U+q*D+I*F],R=(q)=>q<28?3.6-2.6*q/28:1-0.55*(q-28)/16,L=[0,6.5,12.5,18,23,28,32,36,40,G],E=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let q=0;q<L.length-1;q++){let I=L[q],M=L[q+1],k=R(I),C=R(M);for(let O=0;O<4;O++){let[B,_]=E[O],[j,z]=E[(O+1)%4];Q.bar(V(B*k,_*k,I),V(B*C,_*C,M),0.1),Q.bar(V(B*k,_*k,I),V(j*C,z*C,M),0.045),Q.bar(V(j*k,z*k,I),V(B*C,_*C,M),0.045),Q.bar(V(B*C,_*C,M),V(j*C,z*C,M),0.045)}}let N=[];for(let[q,I]of[[29.5,5.4],[34.5,4.9],[39.5,4.4]])for(let M of[-1,1]){for(let k of[-1,1])Q.bar(V(k*R(q),M*R(q),q),V(0,M*I,q),0.06),Q.bar(V(k*R(q+1.6),M*R(q+1.6),q+1.6),V(0,M*I,q),0.05);Q.bar(V(0,M*I,q),V(0,M*I,q-1.6),0.07),N.push(V(0,M*I,q-1.6))}N.push(V(0,0,G)),$.push({x:H,z:U,arms:N,dir:W})}for(let H of t.map.power){let U=H.map((W)=>$.find((X)=>Math.hypot(X.x-W[0],X.z-W[1])<8)).filter(Boolean);for(let W=1;W<U.length;W++){let X=U[W-1],G=U[W],F=Math.hypot(X.x-G.x,X.z-G.z),D=F*F/9000+1,V=Math.cos(X.dir-G.dir)<0;for(let R=0;R<7;R++){let L=X.arms[R],E=G.arms[R===6?6:V?R^1:R];for(let q=0;q<18;q++)for(let I of[q/18,(q+1)/18])K.push(L[0]+(E[0]-L[0])*I,L[1]+(E[1]-L[1])*I-D*4*I*(1-I),L[2]+(E[2]-L[2])*I)}}}if(Q.i.length){let H=new G6(Q.geo(),XJ({roughness:0.5,metalness:0.5}));H.castShadow=!0,J.add(H)}let Y=new z6;Y.setAttribute("position",new U6(K,3)),J.add(new QJ(Y,WU(3422267,0.6,90,700)))}function RU(J){let Z=M8(512,512,(K,$)=>{let Y=a6(J);K.clearRect(0,0,$,$);for(let H=0;H<3400;H++){let U=Y()*6.283,W=Math.sqrt(Y()),X=W*(196+34*Math.sin(U*5+J)),G=256+Math.cos(U)*X,F=256+Math.sin(U)*X,D=6+Y()*7.5,V=y0(112+Y()*120+(256-F)*0.12,60,255)|0;K.save(),K.translate(G,F),K.rotate(Y()*6.283),K.fillStyle=`rgb(${V},${V},${V*0.84|0})`,K.beginPath(),K.ellipse(0,0,D,D*0.44,0,0,6.283),K.fill(),K.restore()}});return Z.generateMipmaps=!0,Z}function VU(J,Q,Z,K){let $=a6(J),Y=new L6({uv:2}),H=new L6({uv:2}),U=new s,W=new s,X=new s,G=new s(0,1,0);for(let F=0;F<Q;F++){let D=(F+0.5)/Q,V=Math.acos(1-1.75*D),R=F*2.39996+$()*0.5,L=0.6+$()*0.22;U.set(Math.sin(V)*Math.cos(R)*L,Math.cos(V)*L*0.82,Math.sin(V)*Math.sin(R)*L);let E=U.clone().normalize().add(new s($()-0.5,$()*0.5,$()-0.5).multiplyScalar(0.9)).normalize();W.set(-E.z,0,E.x).normalize().applyAxisAngle(E,$()*6.28),X.crossVectors(E,W);let N=Z*(0.8+$()*0.45);U.add(G);let q=Y.count,I=U.clone().sub(G).normalize();I.y+=0.35,I.normalize();let M=0.62+0.38*y0((U.y-0.35)/1.2,0,1);Y.col=[M,M,M];for(let[k,C]of[[-1,-1],[1,-1],[1,1],[-1,1]])Y.v(U.x+(W.x*k+X.x*C)*N,U.y+(W.y*k+X.y*C)*N,U.z+(W.z*k+X.z*C)*N,I.x,I.y,I.z,{uv:[k*0.5+0.5,C*0.5+0.5]});Y.i.push(q,q+1,q+2,q,q+2,q+3)}if(K)H.col=[0.2,0.155,0.115],H.cur.uv=[0.5,0.5],H.cyl(0,-0.12,0,0.042,0.75,8,0.028,!1),H.bar([0,0.5,0],[0.28,0.95,0.1],0.025,0.012),H.bar([0,0.48,0],[-0.22,0.98,-0.16],0.025,0.012),H.bar([0,0.55,0],[0.02,1.1,0.22],0.022,0.01);return[Y.geo(),K?H.geo():null]}function qU(J){let Q=[RU(3),RU(8)],K=[],$=[];for(let L=0;L<3;L++)K.push(VU(11+L,64,0.31,!0)),$.push(VU(31+L,13,0.62,!1));let Y=(L)=>{let E=new _6({map:L,alphaTest:0.38,side:g6,vertexColors:!0,roughness:0.9,alphaToCoverage:!0});return E.onBeforeCompile=(N)=>{Object.assign(N.uniforms,D6),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float pp=instanceMatrix[3].x*.31+instanceMatrix[3].z*.17;transformed.xz+=vec2(sin(uTime*1.1+pp+position.y*2.),cos(uTime*.9+pp*1.3+position.x*2.))*.018*max(0.,position.y-.3);
#endif`),N.fragmentShader=N.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(.9,1.,.5)*pow(max(dot(normalize(vViewPosition),-directionalLights[0].direction),0.),3.)*.35*directionalLights[0].color*.3;")},E},H=Q.map(Y),U=new _6({vertexColors:!0,roughness:1}),W=300,X=new Map,G=new f6,F=new i0,D=a6(77),V=[];for(let L of t.trees){let[E,N,q]=L;if(t.hit(E,N)||t.noTree?.(E,N))continue;let I=Math.floor(E/W)+","+Math.floor(N/W),M=D()*3|0,k=X.get(I);if(!k)X.set(I,k=Array.from({length:3},()=>[]));k[M].push(L),V.push(L)}let R=[];for(let[L,E]of X){let[N,q]=L.split(",").map(Number);E.forEach((I,M)=>{if(!I.length)return;let k=H[M%2],C=new X8(K[M][0],k,I.length),O=new X8($[M][0],k,I.length),B=new X8(K[M][1],U,I.length);I.forEach((_,j)=>{let[z,f,T,S,g,y,A]=_,h=y0(T*(1.75+D()*0.7),2.2,A?13:9.5)/1.85;G.position.set(z,F6(z,f),f),G.rotation.set(0,D()*6.28,0);let v=T*(1.12+D()*0.15);G.scale.set(v,h*1.05,v),G.updateMatrix(),C.setMatrixAt(j,G.matrix);let x=UJ(S,g,y),d=(x[0]+x[1]+x[2])/3||0.02,c=0.15+D()*0.06,p=D()*0.25;F.setRGB(y0(x[0]/d*c*(0.78+p),0.03,0.3),y0(x[1]/d*c*1.12,0.05,0.34),y0(x[2]/d*c*0.52,0.012,0.12)),C.setColorAt(j,F)}),O.instanceMatrix=B.instanceMatrix=C.instanceMatrix,O.instanceColor=C.instanceColor;for(let _ of[C,O,B])_.castShadow=_.receiveShadow=!0,_.computeBoundingSphere(),J.add(_);R.push({x:(N+0.5)*W,z:(q+0.5)*W,A:C,F:O,T:B})})}return t.treeCount=V.length,(L)=>{for(let E of R){let N=Math.hypot(L.position.x-E.x,L.position.y,L.position.z-E.z),q=N<430;E.A.visible=E.T.visible=q,E.F.visible=!q}}}function BU(J,Q,Z){let{region:K,NX:$,NZ:Y}=t.map,U=Z?8000:42000,W=a6(77),X=[],G=[],F=[];for(let N=0;N<6;N++){let q=N/6*6.283+W()*0.8,I=W()*0.11,M=Math.cos(q)*I,k=Math.sin(q)*I,C=W()*6.283,O=Math.cos(C),B=Math.sin(C),_=0.05+W()*0.1,j=0.7+W()*0.3,z=0.008+W()*0.006,f=X.length/3;for(let[T,S]of[[0,1],[0.45,0.85],[0.8,0.5]])for(let g of[-1,1])X.push(M-B*z*S*g+O*_*T*T,j*T,k+O*z*S*g+B*_*T*T),G.push(T);X.push(M+O*_,j,k+B*_),G.push(1),F.push(f,f+1,f+2,f+1,f+3,f+2,f+2,f+3,f+4,f+3,f+5,f+4,f+4,f+5,f+6)}let D=new ZZ;D.setAttribute("position",new U6(X,3)),D.setAttribute("normal",new U6(X.map((N,q)=>q%3===1?1:0),3)),D.setAttribute("aT",new U6(G,1)),D.setIndex(F);let V=new Float32Array(U*4);for(let N=0;N<U;N++)V[N*4]=W()*46,V[N*4+1]=W()*46,V[N*4+2]=W()*6.283,V[N*4+3]=W();D.setAttribute("aO",new z9(V,4)),D.instanceCount=U;let R=new e8(t.H,$,Y,xJ,P8);R.needsUpdate=!0;let L=new _6({roughness:0.9,side:g6});L.onBeforeCompile=(N)=>{Object.assign(N.uniforms,{tH:{value:R},tMask:{value:Q.mask},tMini:{value:Q.mini}},D6),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aO;attribute float aT;uniform highp sampler2D tH;uniform sampler2D tMask,tMini;uniform vec4 uLR;uniform vec3 uCam;uniform float uTime;varying vec3 vG;varying float vT;
float hgt(vec2 p){vec2 u=clamp((p-uLR.xy)/uLR.zw,0.,.9999)*vec2(${$-1}.,${Y-1}.);ivec2 i=ivec2(u);vec2 f=u-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}`).replace("#include <begin_vertex>",`
vec2 gp=mod(aO.xy-uCam.xz,46.)-23.+uCam.xz,gu=(gp-uLR.xy)/uLR.zw;vec4 mk=textureLod(tMask,gu,0.);float sd=(mk.r*255.-128.)/127.*8.;
float gd=length(gp-uCam.xz);float k=smoothstep(.40,.62,mk.g+aO.w*.10)*step(sd,-.5)*(1.-step(.4,mk.b))*smoothstep(23.,13.799999999999999,gd+aO.w*3.);k*=step(0.,gu.x)*step(gu.x,1.)*step(0.,gu.y)*step(gu.y,1.);
float c0=cos(aO.z),s0=sin(aO.z);vec3 q=position;q.xz=mat2(c0,s0,-s0,c0)*q.xz*(1.+.5*aO.w);q.y*=k*(.10+.17*aO.w*aO.w+.06*sin(gp.x*.37)*sin(gp.y*.29));q.xz*=step(.02,k);
float wd=sin(uTime*1.7+gp.x*.5+gp.y*.31)*.5+sin(uTime*3.9+gp.x*1.7)*.2;q.x+=wd*.05*aT*aT*k;vec3 transformed=vec3(gp.x+q.x,hgt(gp)+q.y-.015,gp.y+q.z);
vec3 gb=textureLod(tMini,gu,1.).rgb*vec3(1.10,1.02,.86);float gl=clamp(dot(gb,vec3(.3,.59,.11)),.05,.22);vG=gl*mix(vec3(.80,1.24,.36),vec3(1.30,1.08,.56),clamp(smoothstep(.80,1.,aO.w)*.6+smoothstep(.04,.18,gb.r-gb.g*.86)*.7,0.,1.))*(.8+.5*aO.w);vT=aT;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying float vT;uniform sampler2D tLight;uniform vec4 uLR;uniform float uNight;`).replace("#include <color_fragment>","diffuseColor.rgb=vG*(.42+1.05*vT);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;")};let E=new G6(D,L);return E.frustumCulled=!1,E.receiveShadow=!0,J.add(E),(N)=>{D6.uCam.value.copy(N.position),E.visible=(t.alt??99)<26&&D6.uPhoto.value<0.5}}function LU(J){let Q=new L6({aT:2}),Z={sedan:{L:4.5,W:0.875,h:1.45,belt:0.92,st:[[-1.35,-0.75,0.28,1.05]]},kei:{L:3.4,W:0.74,h:1.72,belt:0.98,st:[[-1.62,-1.45,0.62,1.12]]},van:{L:4.7,W:0.86,h:1.84,belt:1.05,st:[[-2.2,-2,0.95,1.68]]},suv:{L:4.45,W:0.91,h:1.62,belt:1.02,st:[[-1.98,-1.55,0.28,1]]},truck:{L:6,W:1,h:2.1,belt:1.25,st:[[1.35,1.4,2.35,2.75]]},bus:{L:10.4,W:1.24,h:3,belt:1.3,st:[[-5.1,-5.05,4.95,5.12]]}}[J],{L:K,W:$,h:Y,belt:H}=Z,[U,W,X,G]=Z.st[0],F=K/2,D=[0.012,0.016,0.02],V=[1,1,1],R=[0.018,0.018,0.019],L=J==="sedan"||J==="suv"?0.8:J==="van"?0.95:J==="kei"?0.98:H,E=J==="sedan"?0.96:H,N=[[-F,$*0.84,0.42,H*0.8],[-F+0.1,$*0.97,0.27,E*0.97],[U,$,0.24,H],[G,$,0.24,H],[F-0.34,$*0.98,0.25,L],[F-0.08,$*0.92,0.28,L*0.86],[F,$*0.78,0.38,L*0.66]],q=(C,O,B)=>{Q.col=C,Q.cur.aT=[O,B]};for(let C=0;C<N.length-1;C++){let O=N[C],B=N[C+1];for(let _ of[1,-1]){let j=(T,S,g=1)=>[T[0],S,T[1]*g*_],z=(T,S,g,y)=>_>0?Q.quad(T,S,g,y):Q.quad(S,T,y,g);q(R,0,0),z(j(O,O[2],0.93),j(B,B[2],0.93),j(B,B[2]+0.14),j(O,O[2]+0.14)),q(V,1,0);let f=(T)=>T[2]+(T[3]-T[2])*0.62;z(j(O,O[2]+0.14),j(B,B[2]+0.14),j(B,f(B),1),j(O,f(O),1)),z(j(O,f(O)),j(B,f(B)),j(B,B[3],0.95),j(O,O[3],0.95))}q(V,1,0),Q.quad([O[0],O[3],O[1]*0.95],[B[0],B[3],B[1]*0.95],[B[0],B[3],-B[1]*0.95],[O[0],O[3],-O[1]*0.95])}{let C=N[0],O=N.at(-1);q(V,1,0),Q.quad([C[0],C[2],-C[1]],[C[0],C[2],C[1]],[C[0],C[3],C[1]*0.95],[C[0],C[3],-C[1]*0.95]),q([0.05,0.05,0.055],0,0),Q.quad([O[0],O[2],O[1]],[O[0],O[2],-O[1]],[O[0],O[3],-O[1]*0.95],[O[0],O[3],O[1]*0.95])}let I=(C,O,B,_,j,z)=>{for(let f of[1,-1])q(z,0,j),Q.box(C,O,f*($*0.74),0.1,_,B,0)};if(I(F-0.06,L*0.62,0.34,0.13,1,[0.8,0.8,0.78]),I(-F+0.02,H*0.66,0.26,0.16,2,[0.35,0.01,0.01]),q([0.7,0.7,0.68],0,0),Q.box(F+0.01,0.42,0,0.02,0.16,0.33),Q.box(-F-0.01,0.55,0,0.02,0.16,0.33),J==="truck"){q(V,1,0),Q.box((X+G)/2-0.55,H,0,1.35,Y-H,$*1.9),q(D,0,0),Q.box(G-0.47,H+0.1,0,0.08,Y-H-0.25,$*1.75);for(let C of[1,-1])Q.box(G-1,H+0.12,C*$*0.955,0.75,Y-H-0.3,0.03);q([0.72,0.73,0.73],0,0),Q.box(-1.05,0.85,0,3.8,2.1,$*2.06,0,!0)}else{let C=J==="bus"?0.97:J==="van"||J==="kei"?0.86:0.78,O=H,B=Y-0.05,_=[[U,O,$*0.95],[W,B,$*C],[X,B,$*C],[G,O,$*0.95]];for(let f of[1,-1]){let T=(h)=>[_[h][0],_[h][1],_[h][2]*f],S=(h,v,x,d)=>f>0?Q.quad(h,v,x,d):Q.quad(v,h,d,x);q(J==="bus"?V:D,J==="bus"?1:0,0),S(T(0),T(3),T(2),T(1));let g=(h,v,x)=>h.map((d,c)=>m0(d,v[c],x)),y=(h)=>[h[0],h[1],h[2]+0.008*f],A=(h,v)=>{q(V,1,0),S(y(g(T(0),T(3),h-v)),y(g(T(0),T(3),h+v)),y(g(T(1),T(2),h+v)),y(g(T(1),T(2),h-v)))};if(J!=="bus"){if(A(0.5,0.018),J!=="sedan")A(0.24,0.03);q(V,1,0),S(y(g(T(1),T(0),0.1)),y(g(T(2),T(3),0.1)),y(T(2)),y(T(1))),S(y(T(0)),y(g(T(0),T(3),0.07)),y(g(T(1),T(2),0.05)),y(T(1))),S(y(g(T(0),T(3),0.955)),y(T(3)),y(T(2)),y(g(T(1),T(2),0.97)))}else{q(D,0,0);for(let h=0;h<6;h++){let v=0.03+h*0.16;S(y(g(g(T(0),T(1),0.12),g(T(3),T(2),0.12),v)),y(g(g(T(0),T(1),0.12),g(T(3),T(2),0.12),v+0.145)),y(g(g(T(0),T(1),0.68),g(T(3),T(2),0.68),v+0.145)),y(g(g(T(0),T(1),0.68),g(T(3),T(2),0.68),v)))}q([0.12,0.42,0.12],0,0),S([-F+0.1,0.55,$*f+0.012*f],[F-0.1,0.55,$*f+0.012*f],[F-0.1,0.95,$*f+0.012*f],[-F+0.1,0.95,$*f+0.012*f])}}let j=(f,T)=>[_[f][0],_[f][1],_[f][2]*T];q(D,0,0),Q.quad(j(3,1),j(3,-1),j(2,-1),j(2,1)),Q.quad(j(0,-1),j(0,1),j(1,1),j(1,-1)),q(V,1,0);let z=(W+X)/2;for(let f of[1,-1]){let T=[[W,B,$*C*f],[X,B,$*C*f],[X-0.1,Y,$*C*0.78*f],[W+0.1,Y,$*C*0.78*f]];if(f>0)Q.quad(...T);else Q.quad(T[1],T[0],T[3],T[2])}if(Q.quad([W+0.1,Y,$*C*0.78],[X-0.1,Y,$*C*0.78],[X-0.1,Y,-$*C*0.78],[W+0.1,Y,-$*C*0.78]),Q.quad([X,B,$*C],[X,B,-$*C],[X-0.1,Y,-$*C*0.78],[X-0.1,Y,$*C*0.78]),Q.quad([W,B,-$*C],[W,B,$*C],[W+0.1,Y,$*C*0.78],[W+0.1,Y,-$*C*0.78]),J!=="bus")for(let f of[1,-1])Q.box(G-0.22,H,f*($+0.1),0.14,0.14,0.18)}let M=J==="bus"?0.48:J==="truck"?0.4:J==="kei"?0.28:0.325,k=J==="bus"?[-2.7,3.1]:J==="truck"?[-1.7,1.9]:[-F+0.82,F-0.84];for(let C of k)for(let O of[1,-1]){let B=O*($+0.012),_=O*($-0.22),z=Q.count;for(let f=0;f<12;f++){let T=f/12*6.2832,S=(f+1)/12*6.2832,g=(y,A,h)=>[C+Math.cos(y)*A,M+Math.sin(y)*A,h];if(q(R,0,0),O>0)Q.quad(g(T,M,B),g(T,M,_),g(S,M,_),g(S,M,B)),Q.quad(g(T,M*0.64,B),g(T,M,B),g(S,M,B),g(S,M*0.64,B));else Q.quad(g(S,M,B),g(S,M,_),g(T,M,_),g(T,M,B)),Q.quad(g(S,M*0.64,B),g(S,M,B),g(T,M,B),g(T,M*0.64,B));if(q(f%2?[0.38,0.39,0.4]:[0.2,0.2,0.21],0,0),O>0)Q.tri([C,M,B],g(T,M*0.64,B),g(S,M*0.64,B));else Q.tri([C,M,B],g(S,M*0.64,B),g(T,M*0.64,B))}}return q(R,0,0),Q.box(0,0.22,0,K*0.9,0.05,$*1.7,0,!0),Q.geo()}function EO(){let J=new L6({aT:2});return J.cur.aT=[1,0],J.box(0,0.3,0,4.3,0.65,1.72),J.cur.aT=[0,0],J.col=[0.02,0.025,0.03],J.box(-0.2,0.95,0,2.5,0.48,1.5),J.col=[1,1,1],J.cur.aT=[1,0],J.box(-0.25,1.43,0,1.6,0.04,1.42),J.cur.aT=[0,0],J.col=[0.02,0.02,0.02],J.box(0,0,0,3.6,0.3,1.7),J.geo()}function MU(J){let Q=new rQ({vertexColors:!0,roughness:0.34,metalness:0.1,clearcoat:0.8,clearcoatRoughness:0.06});return Q.customProgramCacheKey=()=>"car"+J,Q.onBeforeCompile=(Z)=>{Z.uniforms.uNight=D6.uNight,Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aT;varying vec2 vT;`).replace("#include <color_vertex>",`vColor=vec4(1.);vColor.rgb=color;vT=aT;
#ifdef USE_INSTANCING_COLOR
vColor.rgb=mix(color,color*instanceColor,aT.x);
#endif`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vT;uniform float uNight;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vT.x>.5?.36:(dot(vColor.rgb,vec3(1.))<.052?.08:.5);").replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=${J?"1.":"0."}*(vT.y>1.5?vec3(1.6,.03,.02)*(.12+uNight*1.6):vT.y>.5?vec3(1.,.93,.78)*(uNight*9.):vec3(0.));`)},Q}var _U=["sedan","kei","van","suv","truck","bus"];function AU(J){let Q=_U.slice(0,4).map(LU),Z=EO(),K=MU(!1),Y=new Map,H=a6(9),U=new f6,W=new i0,X=0;for(let D of t.cars){let[V,R]=D,L=t.hit(V,R);if(V>272&&V<402&&R>-312&&R<-182)continue;if(L&&!["deck","mall"].includes(L.kind))continue;let E=Math.floor(V/260)+","+Math.floor(R/260);if(!Y.has(E))Y.set(E,[[],[],[],[]]);let N=H();Y.get(E)[N<0.3?0:N<0.55?1:N<0.8?2:3].push([D,L]),X++}let G=[];for(let[D,V]of Y){let[R,L]=D.split(",").map(Number);V.forEach((E,N)=>{if(!E.length)return;let q=new X8(Q[N],K,E.length),I=new X8(Z,K,E.length);E.forEach(([M,k],C)=>{let[O,B,_,j,z,f]=M;U.position.set(O,k?k.top-0.62:F6(O,B),B),U.rotation.set(0,-_*Math.PI/180+(H()<0.5?Math.PI:0),0),U.updateMatrix(),q.setMatrixAt(C,U.matrix);let T=UJ(j,z,f),S=Math.max(...T),g=Math.min(...T),y=S?(S-g)/S:0,A=T;if(y<0.35){let h=(T[0]+T[1]+T[2])/3;A=h>0.42?[0.62,0.62,0.61]:h>0.16?[0.36,0.37,0.39]:[0.022,0.023,0.027]}else A=T.map((h)=>y0(h*1.1,0.01,0.7));W.setRGB(...A),q.setColorAt(C,W)}),I.instanceMatrix=q.instanceMatrix,I.instanceColor=q.instanceColor;for(let M of[q,I])M.castShadow=M.receiveShadow=!0,M.computeBoundingSphere(),J.add(M);G.push({x:(R+0.5)*260,z:(L+0.5)*260,A:q,F:I})})}t.parkedCount=X;let F={on:!0};return F.update=(D)=>{for(let V of G){let R=Math.hypot(D.position.x-V.x,D.position.y,D.position.z-V.z),L=R<300;V.A.visible=F.on&&L,V.F.visible=F.on&&!L&&R<2600}},F}var IU={trunk:5,motorway:9,motorway_link:2,trunk_link:3,secondary:4,tertiary:3.2,tertiary_link:2,unclassified:1.4,residential:0.5},NO={trunk:15,motorway:21,motorway_link:12,trunk_link:11,secondary:13,tertiary:11.5,tertiary_link:9,unclassified:9,residential:6.5};function FO(){let J=(U)=>Math.round(U[0]*2)+","+Math.round(U[1]*2),Q=new Map,Z=t.map.roads.filter((U)=>IU[U.t]&&U.p.length>1);for(let U of Z)U.p.forEach((W,X)=>{let G=J(W);Q.set(G,(Q.get(G)||0)+(X===0||X===U.p.length-1?2:1))});let K=[],$=new Map,Y=t.map.signals,H=(U,W,X)=>{let G=Math.max(1,W.o?W.l||1:Math.max(1,Math.round((W.l||(W.w>11?4:2))/2))),F=(C)=>W.o?(G===1?0:(G-1)/2-C)*3.2:W.w<5?W.w*0.22:(G-C-0.5)*Math.min(3.2,W.w/2/G),D=U.map((C)=>[C[0],C[1],W.b?C[2]+0.14:F6(C[0],C[1])+0.03]),V=[0];for(let C=1;C<D.length;C++)V.push(V[C-1]+Math.hypot(D[C][0]-D[C-1][0],D[C][1]-D[C-1][1]));let R=V.at(-1);if(R<0.5)return;let L=D.at(-2),E=D.at(-1),N=D[0],q=D[1],I=Math.hypot(E[0]-L[0],E[1]-L[1])||1,M=Math.hypot(q[0]-N[0],q[1]-N[1])||1,k={p:D,S:V,L:R,r:W,lanes:G,off:F,w:IU[W.t],v:NO[W.t],k0:J(U[0]),k1:J(U.at(-1)),od:[(E[0]-L[0])/I,(E[1]-L[1])/I],id:[(q[0]-N[0])/M,(q[1]-N[1])/M],cars:[]};if(R>24){if(Y.find((O)=>Math.hypot(O[0]-E[0],O[1]-E[1])<16))k.sig=Math.abs(k.od[0])>Math.abs(k.od[1])?0:1}if(k.trim0=Math.min(6,R*0.3),k.trim1=Math.min(k.sig!==void 0?9:6,R*0.3),K.push(k),!$.has(k.k0))$.set(k.k0,[]);$.get(k.k0).push(k)};for(let U of Z){let W=0;for(let X=1;X<U.p.length;X++)if(X===U.p.length-1||Q.get(J(U.p[X]))>1){let G=U.p.slice(W,X+1);if(H(G,U),!U.o)H(G.slice().reverse(),U,!0);W=X}}return{E:K,from:$}}var RZ=(J,Q,Z,K)=>{let $=1,Y=J.S;while($<Y.length-1&&Y[$]<Q)$++;let H=J.p[$-1],U=J.p[$],W=Y[$]-Y[$-1]||1,X=y0((Q-Y[$-1])/W,0,1),G=(U[0]-H[0])/W,F=(U[1]-H[1])/W,D=J.off(Z);return K[0]=H[0]+(U[0]-H[0])*X+F*D,K[1]=H[2]+(U[2]-H[2])*X,K[2]=H[1]+(U[1]-H[1])*X-G*D,K[3]=G,K[4]=F,K};function CU(J,Q=420){let{E:Z,from:K}=FO(),$=a6(21),Y=Z.filter((O)=>O.w>=1.4&&O.L>20),H=Y.reduce((O,B)=>O+B.L*B.w,0),U=()=>{let O=$()*H;for(let B of Y)if(O-=B.L*B.w,O<0)return B;return Y[0]},W=(O)=>{let B=(K.get(O.k1)||[]).filter((f)=>!(f.k1===O.k0&&f.r===O.r));if(!B.length)return null;let _=0,j=B.map((f)=>{let T=f.id[0]*O.od[0]+f.id[1]*O.od[1],S=T<-0.55?0.001:(0.12+(T+1)*0.5)**2.5*f.w;return _+=S,S}),z=$()*_;for(let f=0;f<B.length;f++)if(z-=j[f],z<=0)return B[f];return B.at(-1)},X=[[0.62,0.62,0.61],[0.62,0.62,0.61],[0.58,0.58,0.57],[0.02,0.021,0.025],[0.02,0.021,0.025],[0.34,0.35,0.37],[0.5,0.51,0.53],[0.03,0.06,0.16],[0.38,0.02,0.02],[0.16,0.11,0.07],[0.1,0.22,0.3],[0.55,0.47,0.32]],G=[4.5,3.4,4.7,4.45,6,10.4],F=MU(!0),D=[],V=[0,0,0,0,0,0],R=new f6,L=new i0;for(let O=0;O<Q;O++){let B=$(),_=B<0.26?0:B<0.5?1:B<0.72?2:B<0.88?3:B<0.97?4:5,j=U();D.push({k:_,i:V[_]++,e:j,s:$()*j.L,lane:$()*j.lanes|0,v:j.v*0.7,c:_===5?[0.72,0.76,0.7]:_===4?[0.7,0.72,0.74]:X[$()*X.length|0],n:W(j),con:0,vf:0.85+$()*0.3,y:null})}let E=_U.map((O,B)=>{let _=new X8(LU(O),F,Math.max(1,V[B]));return _.count=V[B],_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,J.add(_),_});for(let O of D)L.setRGB(...O.c),E[O.k].setColorAt(O.i,L);let N=[],q=[],I=[],M=[],k={on:!0,cars:D,E:Z},C=(O)=>{let B=O.e;if(O.con){let _=y0(O.con/O.cl,0,1),j=1-_,z=(d,c,p)=>c*c*c*O.P[p]+3*c*c*d*O.A[p]+3*c*d*d*O.B[p]+d*d*d*O.Q[p],f=z(_,j,0),T=z(_,j,1),S=z(_,j,2),g=0.02,y=Math.min(1,_+0.02),A=y-0.02,h=z(y,1-y,0)-z(A,1-A,0),v=z(y,1-y,2)-z(A,1-A,2),x=z(y,1-y,1)-z(A,1-A,1);O.x=f,O.py=T,O.z=S,O.h=Math.atan2(-v,h),O.pi=Math.atan2(x,Math.hypot(h,v)||1)}else{let _=G[O.k]*0.3;RZ(B,O.s+_,O.lane,N),RZ(B,O.s-_,O.lane,q);let j=N[0]-q[0],z=N[2]-q[2];if(O.x=(N[0]+q[0])/2,O.py=(N[1]+q[1])/2,O.z=(N[2]+q[2])/2,Math.hypot(j,z)>0.3)O.h=Math.atan2(-z,j),O.pi=Math.atan2(N[1]-q[1],Math.hypot(j,z));else O.h=Math.atan2(-N[4],N[3]),O.pi=0}R.position.set(O.x,O.py,O.z),R.rotation.set(0,O.h,O.pi,"YZX"),R.updateMatrix(),E[O.k].setMatrixAt(O.i,R.matrix)};return k.update=(O,B)=>{if(E.forEach((_)=>_.visible=k.on&&_.count>0),!k.on)return;O=Math.min(O,0.1);for(let _ of Z)_.cars.length=0;for(let _ of D)if(!_.con)_.e.cars.push(_);for(let _ of Z)if(_.cars.length>1)_.cars.sort((j,z)=>z.s-j.s);for(let _ of D){let j=_.e,z=1e9,f=0;if(!_.con){for(let x of j.cars)if(x!==_&&x.lane===_.lane&&x.s>_.s){let d=x.s-_.s-(G[x.k]+G[_.k])/2;if(d<z)z=d,f=x.v}let v=j.L-j.trim1-_.s;if(j.sig!==void 0&&t.phase(j.sig,B)>0&&v>-1&&v-G[_.k]/2<z){if(!(t.phase(j.sig,B)===1&&v<_.v*1.4))z=Math.max(0.01,v-G[_.k]/2+1.6),f=0}if(_.n&&z>1e8){for(let x of _.n.cars)if(x.lane===Math.min(_.lane,_.n.lanes-1)){let d=v+j.trim1+x.s-(G[x.k]+G[_.k])/2;if(d<z&&d>-2)z=d,f=x.v}}}let T=j.v*_.vf;if(_.n){let v=1-(_.n.id[0]*j.od[0]+_.n.id[1]*j.od[1]),x=_.con?0:j.L-j.trim1-_.s;if(v>0.15){let d=v>0.7?4.2:7.5;T=Math.min(T,Math.sqrt(d*d+4.4*Math.max(0,x)))}}let S=2.2,g=_.v-f,y=S+Math.max(0,_.v*1.25+_.v*g/(2*Math.sqrt(4.16))),A=1.7*(1-(_.v/T)**4-(z<1e8?(y/Math.max(z,0.4))**2:0));A=y0(A,-7,1.8),_.v=Math.max(0,_.v+A*O);let h=_.v*O;if(_.con){if(_.con+=h,_.con>=_.cl){let v=_.con-_.cl;_.e=_.ne,_.lane=_.nl,_.s=_.e.trim0+v,_.con=0,_.n=W(_.e)}}else if(_.s+=h,_.s>=j.L-j.trim1){let v=_.n;if(!v){let x=U();_.e=x,_.s=$()*x.L*0.5,_.lane=$()*x.lanes|0,_.n=W(x)}else{let x=Math.min(_.lane,v.lanes-1);RZ(j,j.L-j.trim1,_.lane,I),RZ(v,v.trim0,x,M);let d=Math.hypot(I[0]-M[0],I[2]-M[2]),c=d*0.38;_.P=[I[0],I[1],I[2]],_.Q=[M[0],M[1],M[2]],_.A=[I[0]+I[3]*c,I[1],I[2]+I[4]*c],_.B=[M[0]-M[3]*c,M[1],M[2]-M[4]*c],_.cl=Math.max(0.5,d*1.06),_.con=0.001,_.ne=v,_.nl=x}}C(_)}E.forEach((_)=>{_.instanceMatrix.needsUpdate=!0})},k}function OO(){let J=new L6({aL:2}),Z=(W,X,G,F)=>{J.col=W,J.cur.aL=X;let D=J.count;F.forEach(([V,R,L,E=0],N)=>{let q=F[Math.max(0,N-1)],I=F[Math.min(F.length-1,N+1)],M=(q[1]-I[1])/Math.max(0.02,I[0]-q[0]);for(let k=0;k<=10;k++){let C=k/10*6.2832,O=Math.cos(C),B=Math.sin(C),_=O/R,j=B/L,z=Math.hypot(_,j),f=y0(M,-3,3),T=Math.hypot(1,f);J.v(E+O*R,V,G+B*L,_/z/T,f/T,j/z/T)}});for(let V=0;V<F.length-1;V++)for(let R=0;R<10;R++){let L=D+V*11+R;J.i.push(L,L+10+1,L+1,L+1,L+10+1,L+10+2)}},K=[1,1,1],$=[0.5,0.5,0.95],Y=[0.52,0.34,0.24],H=[0.018,0.014,0.012],U=[0.04,0.04,0.045];for(let W of[1,-1])Z($,[W,0.88],W*0.085,[[0.07,0.05,0.048],[0.3,0.056,0.054,-0.01],[0.48,0.062,0.06],[0.7,0.078,0.076],[0.9,0.092,0.088]]),Z(U,[W,0.88],W*0.088,[[0,0.125,0.046,0.045],[0.045,0.122,0.046,0.045],[0.085,0.07,0.042,0.01],[0.1,0.02,0.02,0]]),Z(K,[-2*W,1.4],W*0.186,[[0.98,0.036,0.036,0.03],[1.15,0.044,0.043,0.01],[1.32,0.052,0.05],[1.42,0.046,0.044],[1.45,0.015,0.015]]),Z(Y,[-2*W,1.4],W*0.186,[[0.8,0.012,0.01,0.05],[0.84,0.034,0.018,0.05],[0.92,0.03,0.024,0.04],[0.99,0.028,0.028,0.03]]);return Z(K,[0,0],0,[[0.86,0.105,0.165],[0.95,0.108,0.165],[1.08,0.102,0.15],[1.24,0.118,0.172],[1.36,0.11,0.196],[1.43,0.08,0.158],[1.47,0.05,0.06]]),Z(Y,[0,0],0,[[1.44,0.046,0.046],[1.5,0.046,0.046,0.008],[1.52,0.062,0.054,0.018],[1.56,0.08,0.066,0.014],[1.62,0.09,0.074,0.006],[1.68,0.086,0.072],[1.72,0.05,0.045]]),Z(H,[0,0],0,[[1.53,0.05,0.07,-0.045],[1.6,0.07,0.082,-0.035],[1.65,0.09,0.084,-0.018],[1.7,0.092,0.08,-0.008],[1.735,0.066,0.058,-0.008],[1.75,0.008,0.008,-0.008]]),J.geo()}function kU(J,Q=260){let Z=t.map.roads.filter((R)=>/footway|pedestrian|path/.test(R.t)&&!R.b&&R.p.length>1),K=a6(31),$=[[288,440,150,5],[600,760,230,3],[-600,-420,260,1.6],[120,250,300,1.2]],Y=Z.map((R)=>{let L=0;for(let q=1;q<R.p.length;q++)L+=Math.hypot(R.p[q][0]-R.p[q-1][0],R.p[q][1]-R.p[q-1][1]);let E=R.p[R.p.length>>1],N=0.12;for(let q of $)N+=q[3]*Math.exp(-(((E[0]-q[0])**2+(E[1]-q[1])**2)/(q[2]*q[2])));return{r:R,l:L,w:L*N}}).filter((R)=>R.l>12),H=Y.reduce((R,L)=>R+L.w,0),U=new X8(OO(),new _6({vertexColors:!0,roughness:0.9}),Q),W=new z9(new Float32Array(Q),1);U.geometry.setAttribute("aP",W),U.castShadow=!0,U.receiveShadow=!0,U.frustumCulled=!1,J.add(U),U.material.onBeforeCompile=(R)=>{R.uniforms.uTime=D6.uTime,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aL;attribute float aP;uniform float uTime;`).replace("#include <color_vertex>","vColor=vec4(1.);float hp=fract(aP*7.31);vColor.rgb=color.r>.9?instanceColor.rgb:color.b>.9?(hp<.35?vec3(.035,.05,.10):hp<.65?vec3(.02,.02,.024):hp<.82?vec3(.36,.30,.21):vec3(.14,.15,.16)):color;").replace("#include <begin_vertex>",`#include <begin_vertex>
if(aL.y>0.){float an=sin(uTime*6.4+aP)*(abs(aL.x)>1.5?.42:.5)*sign(aL.x);float y=transformed.y-aL.y;transformed.x+=-y*sin(an);transformed.y=aL.y+y*cos(an);}transformed.y+=abs(sin(uTime*6.4+aP))*.03;`)};let X=new i0,G=[15921906,2106412,2968184,11086635,11580600,7043666,13219994,3817286,13908024,8360875],F=[];for(let R=0;R<Q;R++){let L=K()*H,E=Y[0];for(let N of Y)if(L-=N.w,L<0){E=N;break}F.push({s:E,d:K()*E.l,dir:K()<0.5?1:-1,v:1.05+K()*0.5,o:(K()-0.5)*1.8,k:0.93+K()*0.14}),W.array[R]=K()*6.28,X.setRGB(...L8(G[K()*G.length|0])),U.setColorAt(R,X)}let D=new f6,V={on:!0};return V.update=(R,L,E)=>{if(U.visible=V.on&&E.position.y<420,!U.visible)return;F.forEach((N,q)=>{if(N.d+=N.dir*N.v*R,N.d>N.s.l||N.d<0)N.dir*=-1,N.d=y0(N.d,0,N.s.l);let I=N.s.r.p,M=N.d,k=1,C=0;for(;k<I.length;k++){if(C=Math.hypot(I[k][0]-I[k-1][0],I[k][1]-I[k-1][1]),M<=C||k===I.length-1)break;M-=C}let O=I[k-1],B=I[k],_=y0(M/(C||1),0,1),j=(B[0]-O[0])/(C||1),z=(B[1]-O[1])/(C||1),f=O[0]+(B[0]-O[0])*_+z*N.o,T=O[1]+(B[1]-O[1])*_-j*N.o;D.position.set(f,F6(f,T),T),D.rotation.set(0,Math.atan2(-z*N.dir,j*N.dir),0),D.scale.setScalar(t.hit(f,T)?0:N.k),D.updateMatrix(),U.setMatrixAt(q,D.matrix)}),U.instanceMatrix.needsUpdate=!0},V}var SU='"BIZ UDPGothic","Hiragino Sans","Yu Gothic UI",Meiryo,sans-serif',d7=(J)=>new _6({vertexColors:!0,roughness:0.8,...J});var n$=[{uv:[0,1]},{uv:[1,1]},{uv:[1,0]},{uv:[0,0]}],WJ=(J,Q=0.9,Z={})=>{let K=new _6({map:J,roughness:0.55,emissiveMap:J,emissive:16777215,emissiveIntensity:0,...Z});return jU.push([K,Q]),K},jU=[],vU=()=>{for(let[J,Q]of jU)J.emissiveIntensity=D6.uNight.value*Q},qZ=(J,Q,Z)=>M8(J,Q,Z,{flipY:!1,generateMipmaps:!0,minFilter:g8});function fU(J){let Q=(K,$,Y)=>Math.hypot(J.cx-K,J.cz-$)<Y;if(J.cx>-775&&J.cx<-472&&J.cz>-712&&J.cz<-422&&J.a>900)return J.solid=!0,!0;if(Math.hypot(J.cx+620,J.cz+566)<330&&J.a<700&&J.h<9&&J.cx>-850&&J.cz<-372)return J.wall=15000284,"staP";let Z=t.map.toll;if(Z?.length&&Math.hypot(J.cx-Z.reduce((K,$)=>K+$[0],0)/Z.length,J.cz-Z.reduce((K,$)=>K+$[1],0)/Z.length)<40&&J.a>500&&J.h<12)return t.tollB=J,!0;if(J.use===10&&J.a<420&&J.h<16)J.wall??=15132646;if(J.use===10){if(Q(288.2,453.1,3))return J.solid=!0,t.sta=J,!0;if(Q(323.9,528.8,3)||Q(306.8,424.9,3)||Q(300.4,450.7,3)||Q(331.5,493.8,3)||Q(292.9,511.6,3))return!0;if(Q(314.1,474.6,3))return"staP";if(Q(260.1,464.8,3))return!0;if(J.a<420&&J.h<16)return"staP"}if(Q(605.2,832.5,5)||J.use===4&&J.a>6000)return"mall";if(Q(583.2,683.4,4)||Q(452.2,622.2,4))return!0;return!1}function yU(){let J=t.map.rails.filter((N)=>!N.y&&!N.t),Q=J.find((N)=>Math.hypot(N.p[0][0]-493,N.p[0][1]-825)<4),Z=J.find((N)=>Math.hypot(N.p.at(-1)[0]-497,N.p.at(-1)[1]-824)<4);if(!Q||!Z){t.trench=null;return}let K=Q.p.slice().reverse(),$=Z.p,Y=[],H=0,U=12,W=(N,q)=>{let I=[0];for(let O=1;O<N.length;O++)I.push(I[O-1]+Math.hypot(N[O][0]-N[O-1][0],N[O][1]-N[O-1][1]));let M=q*I.at(-1),k=1;while(k<I.length-1&&I[k]<M)k++;let C=(M-I[k-1])/(I[k]-I[k-1]||1);return[N[k-1][0]+(N[k][0]-N[k-1][0])*C,N[k-1][1]+(N[k][1]-N[k-1][1])*C]};for(let N=0;N<=U;N++){let q=W(K,N/U),I=W($,N/U);Y.push([(q[0]+I[0])/2,(q[1]+I[1])/2,Math.hypot(q[0]-I[0],q[1]-I[1])])}let X=Y.length,G=Y[X-1],F=Y[X-2],D=Math.hypot(G[0]-F[0],G[1]-F[1]),V=[(G[0]-F[0])/D,(G[1]-F[1])/D],R=Y.map((N)=>N.slice());R.push([G[0]+V[0]*170,G[1]+V[1]*170,4]);let L=0;for(let N=1;N<X;N++)L+=Math.hypot(Y[N][0]-Y[N-1][0],Y[N][1]-Y[N-1][1]);let E=0;R.forEach((N,q)=>{if(q&&q<X)E+=Math.hypot(N[0]-R[q-1][0],N[1]-R[q-1][1]);let I=q>=X?1:E/L;N[2]=7.4*y0((I-0.3)/0.7,0,1)**1.15}),t.trench={pts:R,cut:X-1,half:5,dir:V,end:G,from:Math.floor(U*0.3)},t.trenchDepth=(N,q)=>{if(N<380||N>640||q<630||q>1010)return 0;let I=9,M=0;for(let k=0;k<R.length-1;k++){let C=R[k],O=R[k+1],B=O[0]-C[0],_=O[1]-C[1],j=y0(((N-C[0])*B+(q-C[1])*_)/(B*B+_*_),0,1),z=Math.hypot(N-C[0]-B*j,q-C[1]-_*j);if(z<I)I=z,M=C[2]+(O[2]-C[2])*j}return I<7?M:0}}function DO(J){let Q=t.trench;if(!Q)return;let Z=new L6,K=[0.4,0.39,0.365],$=[0.17,0.155,0.14],Y=Q.pts,H=Q.half+0.25,U=(E)=>{let N=Y[Math.max(0,E-1)],q=Y[Math.min(Y.length-1,E+1)],I=Math.hypot(q[0]-N[0],q[1]-N[1]);return[(q[1]-N[1])/I,-(q[0]-N[0])/I]};for(let E=Q.from;E<Q.cut;E++){let N=Y[E],q=Y[E+1],I=U(E),M=U(E+1),k=(z)=>F6(z[0],z[1]),C=(z,f,T,S)=>[z[0]+f[0]*T,S,z[1]+f[1]*T],O=k(N),B=k(q),_=O-N[2]-0.02,j=B-q[2]-0.02;Z.col=$,Z.quad(C(N,I,H,_),C(q,M,H,j),C(q,M,-H,j),C(N,I,-H,_));for(let z of[1,-1]){let f=(A,h,v,x)=>C(A,h,v*z,x),T=(A,h,v,x)=>z>0?Z.quad(A,h,v,x):Z.quad(h,A,x,v);Z.col=K;let S=1.05;T(f(q,M,H,j),f(N,I,H,_),f(N,I,H,O+S),f(q,M,H,B+S)),T(f(N,I,H+0.35,O-0.6),f(q,M,H+0.35,B-0.6),f(q,M,H+0.35,B+S),f(N,I,H+0.35,O+S)),T(f(q,M,H,B+S),f(N,I,H,O+S),f(N,I,H+0.35,O+S),f(q,M,H+0.35,B+S)),Z.col=[0.3,0.36,0.34];let g=Math.hypot(q[0]-N[0],q[1]-N[1]),y=Math.round(g/2.4);for(let A=0;A<y;A++){let h=A/y,v=m0(N[0]+I[0]*(H+0.17)*z,q[0]+M[0]*(H+0.17)*z,h),x=m0(N[1]+I[1]*(H+0.17)*z,q[1]+M[1]*(H+0.17)*z,h),d=m0(O,B,h)+S;Z.bar([v,d,x],[v,d+1.2,x],0.03)}for(let A of[0.15,0.65,1.18])Z.bar(f(N,I,H+0.17,O+S+A),f(q,M,H+0.17,B+S+A),0.022)}}let W=Y[Q.cut],X=U(Q.cut),G=F6(W[0],W[1]),F=G-W[2],D=(E,N)=>[W[0]+X[0]*E,N,W[1]+X[1]*E];Z.col=K,Z.quad(D(-H,F+5.4),D(H,F+5.4),D(H,G+1.05),D(-H,G+1.05)),Z.quad(D(H,F+5.4),D(-H,F+5.4),D(-H,G+1.05),D(H,G+1.05)),Z.col=[0.004,0.004,0.005];let V=Q.dir,R=(E,N)=>[W[0]+X[0]*E+V[0]*30,N,W[1]+X[1]*E+V[1]*30];Z.quad(R(-H,F),R(H,F),R(H,F+6),R(-H,F+6)),Z.quad(R(H,F),R(-H,F),R(-H,F+6),R(H,F+6));for(let E of[1,-1])Z.quad(D(H*E,F),R(H*E,F),R(H*E,F+6),D(H*E,F+6)),Z.quad(R(H*E,F),D(H*E,F),D(H*E,F+6),R(H*E,F+6));Z.quad(D(-H,F+5.4),R(-H,F+5.4),R(H,F+5.4),D(H,F+5.4)),Z.quad(D(-H,F),D(H,F),R(H,F),R(-H,F)),Z.quad(D(-H,F),R(-H,F),R(H,F),D(H,F));let L=new G6(Z.geo(),d7({roughness:0.95,side:g6}));L.castShadow=L.receiveShadow=!0,J.add(L)}var i$="#1c4fa3";function RO(J,Q,Z){let K=Math.min(20,4096/J);return qZ(Math.round(J*K),Math.round(Q*K),($,Y,H)=>{let U=a6(J*97|0);$.scale(K,K),$.fillStyle="#e9ebec",$.fillRect(0,0,J,Q);for(let X=0;X<J;X+=3.6)for(let G=0;G<Q;G+=1.2)$.fillStyle=`rgba(${U()<0.5?"255,255,255":"150,160,170"},${0.05+U()*0.09})`,$.fillRect(X,G,3.6,1.2);$.fillStyle="rgba(90,98,106,.55)";for(let X=0;X<J;X+=3.6)$.fillRect(X,0,0.045,Q);for(let X=0;X<Q;X+=1.2)$.fillRect(0,X,J,0.035);let W=$.createLinearGradient(0,0,0,Q);W.addColorStop(0,"rgba(120,120,110,.16)"),W.addColorStop(0.12,"rgba(120,120,110,0)"),W.addColorStop(0.75,"rgba(120,120,110,0)"),W.addColorStop(1,"rgba(90,90,80,.2)"),$.fillStyle=W,$.fillRect(0,0,J,Q),Z($,J,Q)})}var j8=(J,Q,Z,K,$,Y=i$,H="bold",U="left")=>{J.fillStyle=Y,J.font=`${H} ${$}px ${SU}`,J.textAlign=U,J.fillText(Q,Z,K)},VZ=(J,Q,Z,K)=>{J.save(),J.translate(Q,Z),J.transform(1,0,-0.22,1,0,0),J.scale(1.5,1),j8(J,"SR",0,0,K,i$,"900"),J.restore()},S8=(J,Q,Z,K,$=1.35)=>{J.fillStyle="#8f999f",J.fillRect(Q-0.12,Z-0.12,K+0.24,$+0.24),J.fillStyle="#1f2f3a",J.fillRect(Q,Z,K,$);for(let Y=Q;Y<Q+K;Y+=1.8)J.fillStyle=`rgba(120,160,185,${0.18+Y*7.3%1*0.25})`,J.fillRect(Y+0.06,Z+0.05,1.68,$-0.1),J.fillStyle="#a9b1b5",J.fillRect(Y,Z,0.08,$);J.fillStyle="#a9b1b5",J.fillRect(Q,Z+$*0.32,K,0.06)},PU=(J,Q,Z,K,$)=>{J.fillStyle="#5d676e",J.fillRect(Q,Z,K,$),J.fillStyle="rgba(0,0,0,.25)";for(let Y=Z;Y<Z+$;Y+=0.22)J.fillRect(Q,Y,K,0.05)},TU=(J,Q,Z,K,$)=>{let Y=J.createLinearGradient(0,Z,0,Z+$);Y.addColorStop(0,"#12181c"),Y.addColorStop(1,"#39434a"),J.fillStyle=Y,J.fillRect(Q,Z,K,$);for(let H=Q+1;H<Q+K-0.5;H+=2.4)J.fillStyle="rgba(190,210,220,.13)",J.fillRect(H,Z+0.4,1.9,$-0.4)},c$=(J,Q,Z,K=1)=>{j8(J,"浦和美園駅",Q,Z,2.05*K),j8(J,"Urawa-misono Sta.",Q+0.05,Z+1.35*K,0.98*K)},wU=(J,Q,Z,K,$,Y)=>{J.save(),J.beginPath(),J.rect(Q,Z,K,$),J.clip();let H=J.createLinearGradient(Q,Z,Q,Z+$);if(Y)H.addColorStop(0,"#1d3b22"),H.addColorStop(1,"#3f7f37");else H.addColorStop(0,"#c9a57c"),H.addColorStop(1,"#6d4a30");J.fillStyle=H,J.fillRect(Q,Z,K,$);for(let F=0;F<7;F++)J.fillStyle=Y?`rgba(120,190,90,${F%2?0.12:0.02})`:`rgba(60,36,20,${F%2?0.13:0.03})`,J.beginPath(),J.moveTo(Q+K*(F/7),Z+$*0.45),J.lineTo(Q+K*((F+1)/7),Z+$*0.45),J.lineTo(Q+K*(F*0.24-0.1),Z+$),J.lineTo(Q+K*((F-1)*0.24-0.1),Z+$),J.fill();J.strokeStyle="rgba(255,255,255,.75)",J.lineWidth=0.13,J.beginPath(),J.ellipse(Q+K*0.62,Z+$*0.8,K*0.34,$*0.13,-0.05,0,7),J.stroke();let U=Q+K*(Y?0.24:0.62),W=Z+$*(Y?0.32:0.36),X=Math.min(K,$)*0.17,G=J.createRadialGradient(U-X*0.3,W-X*0.4,X*0.1,U,W,X);G.addColorStop(0,"#fff"),G.addColorStop(1,Y?"#b9bdb6":"#c8ab86"),J.fillStyle=G,J.beginPath(),J.arc(U,W,X,0,7),J.fill(),J.fillStyle=Y?"#222":"#4a3020";for(let F=0;F<6;F++){let D=F*1.2566+0.3,V=F?X*0.72:0;J.beginPath();for(let R=0;R<5;R++){let L=D+R*1.2566;J.lineTo(U+Math.cos(D)*V+Math.cos(L)*X*0.24,W+Math.sin(D)*V+Math.sin(L)*X*0.24)}J.fill()}j8(J,"2002",Q+K-0.5,Z+$-0.55,$*0.17,"#fff","900","right"),J.restore()};function VO(J,Q){let Z=t.sta;if(!Z)return;let K=F6(288,453)-0.05,$=Z.h,Y=K+$,H=t.map.region,U=new J8;J.add(U);let W=(A,h,v,x,d,c,p=0,Q0=0.16)=>{let r=Math.hypot(v-A,x-h),o=new L6({uv:2});o.quad([A,K+p-0.4,h],[v,K+p-0.4,x],[v,K+p+d,x],[A,K+p+d,h],n$);let Z0=new G6(o.geo(),WJ(RO(r,d,c),Q0,{roughness:0.5}));return Z0.castShadow=Z0.receiveShadow=!0,Z0.userData.b=Z,U.add(Z0),t.extraPick.push(Z0),Z0},X=(A,h,v)=>{A.fillStyle="#aeb3b5",A.fillRect(0,v-5.4,h,0.5)};W(241.9,416.7,272,469,$,(A,h)=>{X(A,h,$),wU(A,12,2.2,9.5,12.4,!1),VZ(A,26,7.6,3.1),c$(A,35.5,6.4),S8(A,48.5,4.4,11.8),S8(A,36,9.6,24);for(let v=2;v<h-4;v+=6.2)TU(A,v,$-4.7,5.2,4.7)}),W(272,469,299.1,516.5,$,(A,h)=>{X(A,h,$),S8(A,0,4.4,40),S8(A,0,9.6,16);for(let v=1;v<h-24;v+=6.2)TU(A,v,$-4.7,5.2,4.7)}),W(299.1,516.5,330.6,498.4,$,(A,h)=>{VZ(A,4.2,7.4,3),S8(A,13.5,4.6,5),c$(A,21,6,0.92),S8(A,6.5,10.2,20),S8(A,32.6,5.2,1.7)}),W(330.6,498.4,317.4,485.3,$,(A,h)=>{X(A,h,$),S8(A,3,5,12),S8(A,3,10.2,12)}),W(317.4,485.3,290.1,437.4,$,(A,h)=>{X(A,h,$),S8(A,3,4.4,40),S8(A,3,9.6,36);for(let v=1;v<h-4;v+=5.8)PU(A,v,$-4.7,4.9,4.7)}),W(290.1,437.4,269.2,401.1,$,(A,h)=>{X(A,h,$),VZ(A,1,7,2.6),c$(A,8.8,6,0.9),wU(A,21.5,2.4,15,8.4,!0);for(let v=1;v<h-4;v+=5.8)PU(A,v,$-4.7,4.9,4.7)}),W(269.2,401.1,241.9,416.7,$,(A,h)=>{VZ(A,5,7.6,3),S8(A,16,4.4,10),A.fillStyle="#12181c",A.fillRect(3,$-6.2,h-6,6.2)});let G=[[241.9,416.7],[272,469],[299.1,516.5],[330.6,498.4],[317.4,485.3],[290.1,437.4],[269.2,401.1]],F=new L6({uv:2}),D=1,V=1,R=(A)=>[(A[0]-H.x0)/(H.x1-H.x0)*2-D,(A[1]-H.z0)/(H.z1-H.z0)*2-V];for(let A of G)F.v(A[0],Y-0.7,A[1],0,1,0,{uv:R(A)});for(let A of L9.triangulateShape(G.map((h)=>new r0(h[0],h[1])),[])){let[h,v,x]=A.map((c)=>G[c]),d=(v[0]-h[0])*(x[1]-h[1])-(v[1]-h[1])*(x[0]-h[0])<0;F.i.push(A[0],A[d?1:2],A[d?2:1])}let L=new G6(F.geo(),new _6({map:Q.g[V*2+D],roughness:0.9}));L.receiveShadow=!0,U.add(L);let E=new L6,N=Math.atan2(99.80000000000001,57.20000000000002),q=[0.8,0.82,0.83],I=Math.cos(N),M=Math.sin(N),k=(A,h,v)=>[255.5+I*A-M*h,K+v,409+M*A+I*h];E.col=[0.78,0.79,0.79];for(let A=0;A<G.length;A++){let h=G[A],v=G[(A+1)%G.length];E.bar([h[0],Y-0.02,h[1]],[v[0],Y-0.02,v[1]],0.16),E.quad([v[0],Y-0.8,v[1]],[h[0],Y-0.8,h[1]],[h[0],Y,h[1]],[v[0],Y,v[1]])}E.col=[0.7,0.71,0.7];for(let[A,h,v,x,d]of[[27,5,9,1.5,2],[27,1,9,1.5,1.4],[33,5,2.2,1.8,6],[36,-1,8,1.4,2.4],[40,5,8,1.6,1.6],[96,2,10,1.4,1.5],[102,2,4,1.6,4],[102,-5,2,1.2,2]]){let c=k(A,h,$-0.7);E.box(c[0],c[1],c[2],v,x,d,N)}E.col=[0.03,0.045,0.09];for(let A=0;A<4;A++){let h=k(79+A*4.2,0,$-0.1),v=Math.cos(N),x=Math.sin(N);E.box(h[0],h[1],h[2],3.4,0.08,17,N,!0)}E.col=[0.55,0.56,0.57];for(let[A,h,v]of[[62,3,9],[68,3,8.4],[74,5,9.5],[112,-9,5]]){let x=k(A,h,$-0.7);E.cyl(x[0],x[1],x[2],0.1,v,6,0.05);for(let d=0;d<3;d++)E.box(x[0],x[1]+v*0.6+d*0.9,x[2],0.5,0.7,0.5,N)}let C=(A,h,v,x,d,c=4.5)=>{let p=Math.hypot(h[0]-A[0],h[1]-A[1]),Q0=(h[0]-A[0])/p,r=(h[1]-A[1])/p,o=(N0,L0,n)=>[A[0]+Q0*N0-r*L0,K+n,A[1]+r*N0+Q0*L0],Z0=v/2,X0=(N0)=>N0<c?x:m0(x,d,(N0-c)/(p-c));for(let N0 of[1,-1]){let L0=(Y0,O0,$0,F0)=>N0>0?E.quad(Y0,O0,$0,F0):E.quad(O0,Y0,F0,$0),n=Math.round(p/2.2);for(let Y0=0;Y0<n;Y0++){let O0=p*Y0/n,$0=p*(Y0+1)/n,F0=(z0)=>Math.max(-0.3,X0(z0)-3.3),_0=X0(O0),k0=X0($0);if(E.col=q,L0(o(O0,Z0*N0,-0.3),o($0,Z0*N0,-0.3),o($0,Z0*N0,Math.max(0,F0($0)+1)),o(O0,Z0*N0,Math.max(0,F0(O0)+1))),O0>=c-1)E.col=[0.06,0.09,0.11],L0(o(O0,Z0*N0,Math.max(0,F0(O0)+1)),o($0,Z0*N0,Math.max(0,F0($0)+1)),o($0,Z0*N0,k0-0.5),o(O0,Z0*N0,_0-0.5)),E.col=[0.62,0.65,0.67],E.bar(o($0,Z0*N0,Math.max(0,F0($0)+1)),o($0,Z0*N0,k0-0.5),0.06);E.col=q,L0(o(O0,Z0*N0,_0-0.5),o($0,Z0*N0,k0-0.5),o($0,Z0*N0,k0),o(O0,Z0*N0,_0))}}let b0=6;for(let N0=0;N0<b0;N0++){let L0=-Z0+v*N0/b0,n=-Z0+v*(N0+1)/b0,Y0=(O0)=>0.9*(1-(O0/Z0)**2);E.col=[0.66,0.7,0.73],E.quad(o(c,n,x+Y0(n)),o(p,n,d+Y0(n)),o(p,L0,d+Y0(L0)),o(c,L0,x+Y0(L0))),E.quad(o(0,n,x+Y0(n)),o(c,n,x+Y0(n)),o(c,L0,x+Y0(L0)),o(0,L0,x+Y0(L0))),E.col=q,E.quad(o(0,L0,x-0.9),o(0,n,x-0.9),o(0,n,x+Y0(n)),o(0,L0,x+Y0(L0)))}E.col=[0.3,0.31,0.32];for(let N0 of[1,-1]){let L0=o(0.3,(Z0-0.5)*N0,0);E.box(L0[0],K-0.3,L0[2],0.8,x-0.6,1,Math.atan2(r,Q0))}return E.col=[0.012,0.014,0.017],E.quad(o(0.6,-Z0+0.8,-0.2),o(0.6,Z0-0.8,-0.2),o(0.6,Z0-0.8,x-0.9),o(0.6,-Z0+0.8,x-0.9)),o};C([341.2,507.4],[327,482.6],5,4.2,14.2),C([277,483.6],[292,509.2],5.4,4.2,14.2),C([308.8,536.6],[296.6,515.2],5,4.2,14.2);for(let[A,h,v]of[[[327,482.6],[321.6,484],14.2],[[292,509.2],[297.5,513.5],14.2]])E.col=q,E.box((A[0]+h[0])/2,K+7.2,(A[1]+h[1])/2,6.5,v-6.4,6.4,N,!0);let O=[301.5,515.1],B=[323.3,502.7],_=[343.5,544.1],j=[327.5,553.3],z=(A,h,v)=>[m0(m0(O[0],B[0],A),m0(j[0],_[0],A),h),K+v,m0(m0(O[1],B[1],A),m0(j[1],_[1],A),h)];E.col=[0.8,0.81,0.8];for(let A=0;A<=14;A++)E.bar(z(0,A/14,7),z(1,A/14,7),0.13);for(let A=0;A<=8;A++)E.bar(z(A/8,0,6.8),z(A/8,1,6.8),0.11);for(let A=0;A<=5;A++)for(let h of[0,0.44,0.58,1]){let v=z(h,A/5,0);E.cyl(v[0],K-0.3,v[2],0.22,7.2,8)}E.col=[0.84,0.85,0.84];for(let[A,h]of[[0,0.16],[0.4,0.62]])E.quad(z(A,1,7.25),z(h,1,7.25),z(h,0,7.25),z(A,0,7.25)),E.quad(z(A,0,7.15),z(h,0,7.15),z(h,1,7.15),z(A,1,7.15));{let A=[z(0.36,0,0),z(0.7,0,0)],h=[z(0.42,0.95,0),z(0.62,0.95,0)],v=K+1.35,x=(c)=>[c[0],v,c[2]],d=(c)=>[c[0],K-0.1,c[2]];E.col=[0.47,0.46,0.43],E.quad(x(h[0]),x(h[1]),x(A[1]),x(A[0])),E.col=[0.36,0.355,0.34],E.quad(d(A[0]),d(h[0]),x(h[0]),x(A[0])),E.quad(d(h[1]),d(A[1]),x(A[1]),x(h[1])),E.quad(d(h[0]),d(h[1]),x(h[1]),x(h[0])),E.col=[0.7,0.5,0.05];for(let[c,p,Q0]of[[A[0],h[0],1],[A[1],h[1],-1]])E.bar([c[0]+Q0*1.1,v-0.02,c[2]-Q0*0.6],[p[0]+Q0*1,v-0.02,p[2]-Q0*0.55],0.035,0.035)}E.col=[0.86,0.87,0.86];{let A=[288,402.5],h=[326,446.5],v=[294,408],x=[313.5,444],d=Math.hypot(x[0]-v[0],x[1]-v[1]),c=(x[0]-v[0])/d,p=(x[1]-v[1])/d,o=(Z0,X0,b0)=>[v[0]+c*Z0-p*X0,K+b0,v[1]+p*Z0+c*X0];for(let Z0=0;Z0<11;Z0++){let X0=d*Z0/11,b0=d*(Z0+1)/11;E.col=[0.8,0.81,0.81];for(let L0 of[-1.2,1.2]){let n=o(X0,L0,0);E.cyl(n[0],K-0.1,n[2],0.06,2.9,6)}E.col=[0.88,0.885,0.87];for(let L0=0;L0<6;L0++){let n=(z0)=>2.75+Math.sin(z0*Math.PI)*0.75,Y0=L0/6,O0=(L0+1)/6,$0=o(m0(X0,b0,Y0),2.1,n(Y0)),F0=o(m0(X0,b0,O0),2.1,n(O0)),_0=o(m0(X0,b0,O0),-2.1,n(O0)),k0=o(m0(X0,b0,Y0),-2.1,n(Y0));E.quad($0,F0,_0,k0),E.quad(k0,_0,F0,$0)}if(Z0%4===1||Z0%4===2)for(let L0 of[1,-1]){let n=o((X0+b0)/2,2.1*L0,2.9),Y0=o((X0+b0)/2+(Z0%4===1?0.9:-0.9),3.8*L0,5.7),O0=o(X0+0.3,0.8400000000000001*L0,3.3),$0=o(b0-0.3,0.8400000000000001*L0,3.3);E.tri(O0,n,Y0),E.tri(Y0,n,O0),E.tri(n,$0,Y0),E.tri(Y0,$0,n),E.tri(O0,Y0,$0),E.tri($0,Y0,O0)}}}{E.col=[0.85,0.855,0.85];let A=[249,445],h=[271.3,484.4],v=Math.atan2(h[1]-A[1],h[0]-A[0]),x=Math.hypot(h[0]-A[0],h[1]-A[1]);E.box((A[0]+h[0])/2,K+2.75,(A[1]+h[1])/2,x,0.22,2.4,v,!0);for(let d=0;d<=9;d++)E.cyl(m0(A[0],h[0],d/9),K-0.1,m0(A[1],h[1],d/9),0.07,2.9,6)}let f=new G6(E.geo(),d7({roughness:0.55}));f.castShadow=f.receiveShadow=!0,U.add(f);let T=qZ(1024,128,(A,h,v)=>{A.fillStyle="#15181b",A.fillRect(0,0,h,v),A.fillStyle=i$,A.fillRect(24,18,190,92),A.save(),A.translate(48,92),A.scale(1.3,1),j8(A,"SR",0,0,78,"#fff","900"),A.restore(),j8(A,"浦和美園駅",250,70,58,"#fff"),j8(A,"Urawa-misono Sta.",252,108,30,"#fff","normal"),A.fillStyle="#f3c300",A.fillRect(880,24,80,80),j8(A,"入口",920,78,32,"#15181b","bold","center")}),S=WJ(T,1.1),g=new L6({uv:2});for(let[A,h,v,x]of[[341.2,507.4,0.496,0.868],[277,483.6,-0.505,-0.863],[308.8,536.6,0.495,0.869]]){let c=v,p=x,Q0=p,r=-c,o=K+3.35,X0=[A+c*0.06-Q0*2.1,o,h+p*0.06-r*2.1],b0=[A+c*0.06+Q0*2.1,o,h+p*0.06+r*2.1];g.quad(X0,b0,[b0[0],o+0.6,b0[2]],[X0[0],o+0.6,X0[2]],n$)}let y=new G6(g.geo(),S);U.add(y)}var qO=[[/マクドナルド/,"#c8102e","#ffc72c"],[/セブン/,"#ffffff","#e4571b","#0a7d4b"],[/ファミリーマート/,"#ffffff","#0b8f4a","#1267b4"],[/ローソン/,"#1b6fb8","#ffffff"],[/スシロー/,"#d3202a","#ffffff"],[/ユニクロ/,"#e01b22","#ffffff"],[/^GU/,"#103a8f","#ffffff"],[/ヤマダ/,"#ffffff","#c8161d"],[/洋服の青山/,"#ffffff","#0b4da2","#2e9e4f"],[/ケーズ/,"#e8501e","#ffffff"],[/カインズ/,"#0d6b3e","#ffffff"],[/しまむら/,"#d9232e","#ffffff"],[/西松屋/,"#f7a6c0","#ffffff"],[/イエローハット/,"#ffd400","#d8121b"],[/AUTOBACS/i,"#f26a1b","#ffffff"],[/りそな/,"#0a8a3c","#ffffff"],[/郵便局/,"#d8121b","#ffffff"],[/COSMO|コスモ石油/,"#ffffff","#e2001a"],[/エネオス/,"#e85b10","#ffffff"],[/トヨペット|カローラ/,"#111417","#ffffff"],[/LEXUS|メルセデス|アウディ|GR/,"#111417","#e9e9e9"],[/シャトレーゼ/,"#ffffff","#a01c2c"],[/からやま/,"#ffcf00","#c4161c"],[/薬局|クスリ|ドラッグ/,"#ffffff","#1a7f3c"],[/歯科|クリニック|医院|病院/,"#ffffff","#2869a6"],[/扇屋|焼肉|ラー|らあめん|満洲|かつ|吉粋|ステーキ|あみやき|庄や/,"#8f1a16","#ffffff"],[/ダイハツ/,"#d3131b","#ffffff"],[/スズキ/,"#ffffff","#0f3c8a"],[/マツダ/,"#1b1d20","#ffffff"],[/Honda/,"#ffffff","#cc1126"]],zU=[["#ffffff","#1f5fa8"],["#ffffff","#c8352c"],["#1f5fa8","#ffffff"],["#2b7d4a","#ffffff"],["#ffffff","#333333"],["#333a40","#ffffff"],["#ffffff","#b0561b"]];function BO(J){let Q=/shop|fast_food|restaurant|bank|clinic|pharmacy|convenience|supermarket|dentist|doctors|fuel|post_office|cafe|pub|car_repair|car_rental|veterinary|prep_school|childcare|kindergarten|funeral_hall|storage_rental|sports_centre|retail/,Z=t.map.poi.filter((N)=>Q.test(N[3])&&!/駐車場|サイクル|駅/.test(N[0])&&!(N[1]>520&&N[1]<720&&N[2]>640&&N[2]<1010&&!/エネ|花月/.test(N[0]))),K=6,$=680,Y=100,H=Math.ceil(Z.length/6),U=4080,W=H*100,X=qZ(4080,W,(N)=>{Z.forEach((q,I)=>{let M=I%6*680,k=(I/6|0)*100,C=qO.find((j)=>j[0].test(q[0])),O=C?C.slice(1):zU[I*7%zU.length];if(N.fillStyle=O[0],N.fillRect(M,k,680,100),O[2])N.fillStyle=O[2],N.fillRect(M,k,680,13),N.fillRect(M,k+100-13,680,13);N.fillStyle=O[1];let B=q[0].replace(/\s*(さいたま|浦和)?(市)?(浦和)?美園.*(店|支店|出張所)$/,"").replace(/（.*?）|\(.*?\)/g,"").slice(0,18)||q[0],_=62;do N.font=`bold ${_}px ${SU}`,_-=2;while(N.measureText(B).width>640&&_>18);N.textAlign="center",N.textBaseline="middle",N.fillText(B,M+340,k+50+3),N.textBaseline="alphabetic"})}),G=new L6({uv:2}),F=new L6,D=t.map.roads.filter((N)=>/trunk|second|tert|uncl|resid/.test(N.t)&&!N.b),V=new Set,R=(N,q)=>{let I=1e9;for(let M of D)for(let k of M.p){let C=(k[0]-N)**2+(k[1]-q)**2;if(C<I)I=C}return Math.sqrt(I)};Z.forEach((N,q)=>{let I=t.hit(N[1],N[2]);if(!I){for(let[r,o]of[[5,0],[-5,0],[0,5],[0,-5],[9,9],[-9,9],[9,-9],[-9,-9],[14,0],[-14,0],[0,14],[0,-14]])if(I=t.hit(N[1]+r,N[2]+o),I)break}if(!I||I.a<25||I.solid)return;let M=-1e9,k=null;if(I.r.forEach((r,o)=>{let Z0=I.r[(o+1)%I.r.length],X0=Math.hypot(Z0[0]-r[0],Z0[1]-r[1]);if(X0<3.2)return;let b0=-(Z0[1]-r[1])/X0,N0=(Z0[0]-r[0])/X0,L0=(r[0]+Z0[0])/2,n=(r[1]+Z0[1])/2,Y0=Math.min(X0,16)*0.5-R(L0+b0*4,n+N0*4);if(Y0>M)M=Y0,k=[L0,n,b0,N0,X0]}),!k)return;let[C,O,B,_,j]=k,z=I.cx.toFixed(0)+I.cz.toFixed(0),f=0;while(V.has(z+f))f++;V.add(z+f);let T=Math.min(j*0.9,/歯科|クリニ|医院|保育|薬局/.test(N[0])?5.2:8.5),S=T*100/680,g=I.g+Math.min(I.h-S-0.15,3.35+f*(S+0.25));if(g<I.g+2)return;let y=0.34,A=_,h=-B,v=[C+B*y-A*T/2,g,O+_*y-h*T/2],x=[C+B*y+A*T/2,g,O+_*y+h*T/2],d=q%6/6,c=d+0.16666666666666666,p=(q/6|0)/H,Q0=p+1/H;G.quad(v,x,[x[0],g+S,x[2]],[v[0],g+S,v[2]],[{uv:[d,Q0]},{uv:[c,Q0]},{uv:[c,p]},{uv:[d,p]}]),F.col=[0.35,0.36,0.37],F.box(C+B*(y-0.17),g-0.05,O+_*(y-0.17),T+0.1,S+0.1,0.3,Math.atan2(h,A),!0)});let L=new G6(G.geo(),WJ(X,1.25));L.receiveShadow=!0,J.add(L);let E=new G6(F.geo(),d7());E.castShadow=!0,J.add(E)}var s$=(J,Q,Z,K,$,Y,H,U,W,X=1.3,G=40)=>{let F=qZ(Math.round(H*G),Math.round(U*G),(E)=>{E.scale(G,G),W(E,H,U)}),D=new L6({uv:2}),V=Y,R=-$;D.quad([Q-V*H/2,Z,K-R*H/2],[Q+V*H/2,Z,K+R*H/2],[Q+V*H/2,Z+U,K+R*H/2],[Q-V*H/2,Z+U,K-R*H/2],n$);let L=new G6(D.geo(),WJ(F,X));return L.castShadow=!0,J.add(L),L};function hU(J,Q,Z){let K=1e9,$=null;return J.r.forEach((Y,H)=>{let U=J.r[(H+1)%J.r.length],W=U[0]-Y[0],X=U[1]-Y[1],G=Math.hypot(W,X);if(G<4)return;let F=y0(((Q-Y[0])*W+(Z-Y[1])*X)/(G*G),0.12,0.88),D=Y[0]+W*F,V=Y[1]+X*F,R=Math.hypot(D-Q,V-Z);if(R<K)K=R,$=[D-X/G*0.25,V+W/G*0.25,-X/G,W/G,G]}),$}function IO(J){let Q=t.hit(605,832);if(!Q)return;let Z=Q.g+Q.h,K="#b5177b",$=(G,F,D)=>{G.fillStyle=K,G.fillRect(0,0,F,D),j8(G,"AEON",F/2,D*0.74,D*0.66,"#fff","900","center")},Y=(G,F,D)=>{G.fillStyle="#15151a",G.fillRect(0,0,F,D),j8(G,"AEON CINEMA",F/2,D*0.68,D*0.5,"#fff","bold","center")};for(let[G,F,D,V,R,L]of[[660,800,11,4.2,$,-5.6],[560,690,11,4.2,$,-5.6],[690,900,11,4.2,$,-5.6],[575,700,12,2.6,Y,-4.5],[530,720,10,3.8,$,-5.4],[560,830,11,4.2,$,-5.6],[640,960,11,4.2,$,-5.6],[600,905,12,2.6,Y,-4.5],[630,745,9,2.4,(E,N,q)=>{E.fillStyle="#d3202a",E.fillRect(0,0,N,q),j8(E,"専門店街",N/2,q*0.72,q*0.6,"#fff","bold","center")},-5]]){let E=hU(Q,G,F);if(E)s$(J,E[0],Z+L,E[1],E[2],E[3],D,V,R)}let H=new L6;H.col=L8(13216140),H.box(622,Z-0.6,742,12,6.2,5,1.05);let U=new G6(H.geo(),d7());U.castShadow=!0,J.add(U);let W=Math.cos(1.05),X=Math.sin(1.05);for(let G of[1,-1])s$(J,622-X*2.6*G,Z+1.2,742+W*2.6*G,-X*G,W*G,10,3.6,$)}function LO(J){let Q=t.hit(406,352)||t.hit(402,354);if(!Q)return;let Z=Q.g+Q.h,K=($,Y,H)=>{$.fillStyle="#12408f",$.fillRect(0,0,Y,H),j8($,"東横INN",Y/2,H*0.74,H*0.62,"#fff","900","center")};for(let[$,Y]of[[380,370],[406,385],[430,340],[400,320]]){let H=hU(Q,$,Y);if(H)s$(J,H[0],Z-3.4,H[1],H[2],H[3],Math.min(9.5,H[4]*0.85),2.3,K,1.6)}}function MO(J){let Q=t.tollB;if(!Q)return;let Z=new L6,K=Q.r.length,$=0,Y=null;Q.r.forEach((O,B)=>{let _=Q.r[(B+1)%K],j=Math.hypot(_[0]-O[0],_[1]-O[1]);if(j>$)$=j,Y=Math.atan2(_[1]-O[1],_[0]-O[0])});let H=Math.cos(Y),U=Math.sin(Y),W=Q.r.map((O)=>[O[0]*H+O[1]*U,-O[0]*U+O[1]*H]),X=Math.min(...W.map((O)=>O[0])),G=Math.max(...W.map((O)=>O[0])),F=Math.min(...W.map((O)=>O[1])),D=Math.max(...W.map((O)=>O[1])),V=G-X,R=D-F,L=(X+G)/2,E=(F+D)/2,N=(O,B)=>[O*H-B*U,O*U+B*H],q=Q.g,I=Math.max(6.4,Q.h),M=(O,B,_,j,z,f,T)=>{let S=N(O,B);Z.box(S[0],_,S[1],j,z,f,Y,T)};Z.col=[0.78,0.79,0.78],M(L,E,q+I-1.1,V,1.1,R,!0),Z.col=[0.09,0.33,0.19],M(L,E,q+I-0.75,V+0.15,0.42,R+0.15,!0);let k=Math.round(V/6.2);for(let O=0;O<=k;O++){let B=X+1.6+(V-3.2)*O/k;Z.col=[0.52,0.52,0.5],M(B,E,q-0.1,1.7,0.32,26),Z.col=[0.8,0.7,0.08],M(B,E-13.4,q-0.1,1.2,1,0.7),M(B,E+13.4,q-0.1,1.2,1,0.7),Z.col=[0.72,0.74,0.74],M(B,E,q+0.2,1.5,2.5,2.8),Z.col=[0.05,0.08,0.1],M(B,E,q+1.25,1.56,0.95,2.3),Z.col=[0.6,0.62,0.62];for(let _ of[-1,1])M(B,E+_*R*0.34,q,0.38,I-1,0.38);if(O<k){let _=B+(V-3.2)/k/2;Z.col=O%3===1?[0.1,0.28,0.62]:[0.42,0.16,0.5];for(let j of[-1,1])M(_,E+j*(R/2+0.12),q+I-2.2,2.6,0.95,0.12,!0);Z.col=[0.02,0.55,0.22];for(let j of[-1,1])M(_+1.9,E+j*(R/2+0.12),q+I-2.1,0.7,0.7,0.12,!0)}}let C=new G6(Z.geo(),d7());C.castShadow=C.receiveShadow=!0,J.add(C)}function bU(J,Q){VO(J,Q),DO(J),BO(J),IO(J),LO(J),MO(J)}var $9=-620.5,aJ=-565.7,BZ=11,_9=5.78,xU=[-667,-574];function gU(J,Q){let Z=new J8,K=t.stdBin,$={roughness:0.72,side:g6};J.add(Z),t.stdGroup=Z;let Y=(y,A,h=!0)=>{let v=new G6(y,A);return v.castShadow=h,v.receiveShadow=!0,Z.add(v),v},H=160,U=2,W=-782,X=-700,G=new Float32Array(H*140).fill(-1),F=[0.8,0.8,0.78];for(let y of t.std){let A=new Float32Array(K,y.pos,y.n*3),h=y.uv>=0?new Float32Array(K,y.uv,y.n*2):null,v=[],x=[];for(let c=0;c<y.n;c+=3){let p=A.subarray(c*3,c*3+9),Q0=Math.max(p[1],p[4],p[7]),r=Math.min(p[1],p[4],p[7]),o=(p[0]+p[3]+p[6])/3,Z0=p[3]-p[0],X0=p[4]-p[1],b0=p[5]-p[2],N0=p[6]-p[0],L0=p[7]-p[1],n=p[8]-p[2],Y0=X0*n-b0*L0,O0=b0*N0-Z0*n,$0=Z0*L0-X0*N0,F0=Math.hypot(Y0,O0,$0)||1,_0=Math.abs(o-$9)>44;if(_0&&Math.abs(O0/F0)<0.12&&Q0>29)continue;for(let k0=0;k0<9;k0++)v.push(p[k0]);if(h)for(let k0=0;k0<6;k0++)x.push(h[c*2+k0]);if(_0&&r>27){let k0=(p[5]-p[8])*(p[0]-p[6])+(p[6]-p[3])*(p[2]-p[8]);if(Math.abs(k0)<0.001)continue;let z0=Math.max(0,Math.floor((Math.min(p[0],p[3],p[6])-W)/U)),A0=Math.min(H-1,Math.ceil((Math.max(p[0],p[3],p[6])-W)/U)),n0=Math.max(0,Math.floor((Math.min(p[2],p[5],p[8])-X)/U)),g0=Math.min(139,Math.ceil((Math.max(p[2],p[5],p[8])-X)/U));for(let l=n0;l<=g0;l++)for(let X6=z0;X6<=A0;X6++){let w0=W+X6*U,o0=X+l*U,B0=((p[5]-p[8])*(w0-p[6])+(p[6]-p[3])*(o0-p[8]))/k0,u0=((p[8]-p[2])*(w0-p[6])+(p[0]-p[6])*(o0-p[8]))/k0,P0=1-B0-u0;if(B0>=-0.02&&u0>=-0.02&&P0>=-0.02)G[l*H+X6]=Math.max(G[l*H+X6],B0*p[1]+u0*p[4]+P0*p[7])}}}let d=new z6;if(d.setAttribute("position",new U6(v,3)),h)d.setAttribute("uv",new U6(x,2));d.computeVertexNormals(),Y(d,y.t?new _6({map:Q[y.t],...$}):new _6({color:13816525,...$}))}let D=(y,A)=>{let h=y0((y-W)/U,0,H-1.01),v=y0((A-X)/U,0,138.99),x=h|0,d=v|0,c=h-x,p=v-d,Q0=0,r=0;for(let[o,Z0,X0]of[[x,d,(1-c)*(1-p)],[x+1,d,c*(1-p)],[x,d+1,(1-c)*p],[x+1,d+1,c*p]]){let b0=G[Z0*H+o];if(b0>0)Q0+=b0*(X0+0.0001),r+=X0+0.0001}return r>0.02?Q0/r:-1},V=M8(1024,1400,(y,A,h)=>{let v=A/100,x=(r)=>A/2+r*v,d=(r)=>h/2+r*v;y.fillStyle="#3f7a35",y.fillRect(0,0,A,h);for(let r=-10;r<10;r++)y.fillStyle=r%2?"#4b8c3c":"#3d7a33",y.fillRect(x(-37),d(r*5.83),74*v,5.83*v);let c=a6(4);for(let r=0;r<9000;r++)y.fillStyle=`rgba(${c()<0.5?"20,50,15":"160,200,110"},.06)`,y.fillRect(c()*A,c()*h,3,7);y.strokeStyle="rgba(255,255,255,.93)",y.lineWidth=0.16*v;let p=(r,o,Z0,X0)=>y.strokeRect(x(r),d(o),Z0*v,X0*v),Q0=(r,o,Z0,X0,b0)=>{y.beginPath(),y.arc(x(r),d(o),Z0*v,X0,b0),y.stroke()};p(-34,-52.5,68,105),y.beginPath(),y.moveTo(x(-34),d(0)),y.lineTo(x(34),d(0)),y.stroke(),Q0(0,0,9.15,0,7);for(let r of[-1,1]){let o=r*52.5;p(-20.16,r<0?o:o-16.5,40.32,16.5),p(-9.16,r<0?o:o-5.5,18.32,5.5),Q0(0,o-r*11,9.15,r<0?0.64:Math.PI+0.64,r<0?Math.PI-0.64:2*Math.PI-0.64)}},{flipY:!1});{let y=new L6({uv:2});y.quad([$9-47,_9,aJ+72],[$9+47,_9,aJ+72],[$9+47,_9,aJ-72],[$9-47,_9,aJ-72],[{uv:[0.03,0.996]},{uv:[0.97,0.996]},{uv:[0.97,0.004]},{uv:[0.03,0.004]}]),Y(y.geo(),new _6({map:V,roughness:0.95}),!1)}let R=new L6,L=new L6({uv:2});for(let y of[-1,1]){let A=aJ+y*52.5;R.col=[0.9,0.9,0.9];for(let h of[-3.66,3.66])R.cyl($9+h,_9,A,0.06,2.44,6);R.bar([$9-3.66,_9+2.44,A],[$9+3.66,_9+2.44,A],0.06);for(let h=0;h<=12;h++){let v=$9-3.66+h*0.61;R.col=[0.7,0.7,0.7],R.bar([v,_9+2.4,A],[v,_9,A+y*2],0.012)}}let E=(y,A,h,v)=>{let x=Math.sin(y),d=-Math.cos(y),c=(Math.abs(x/A)**v+Math.abs(d/h)**v)**(-1/v);return[$9+x*c,aJ+d*c]},N=(y)=>{let A=Math.abs(Math.sin(y));return l8(0.36,0.93,A)},q=[[0,6.9,7.1,1],[0.02,7.4,7.6,0],[0.29,11.2,13.4,0],[0.295,11.6,16.2,1],[0.33,12.2,16.4,2],[0.57,16.6,26,0],[0.575,16.9,29.6,1],[0.6,17.2,29.8,2],[0.955,23,42,0],[1,23,42,2]],I=64,M=(y)=>E(y,122,119,2.1),k=(y)=>E(y,45.6,70.5,6);for(let y of[-1,1]){let h=Math.PI-0.3,v=(n,Y0)=>{let O0=y*m0(0.3,h,n/I),$0=k(O0),F0=M(O0),[_0,k0,z0]=q[Y0],A0=N(O0);return[m0($0[0],F0[0],_0),m0(k0,z0,A0),m0($0[1],F0[1],_0)]},x=0;for(let n=0;n<I;n++){let Y0=v(n,5),O0=v(n+1,5),$0=Math.hypot(Y0[0]-O0[0],Y0[2]-O0[2]);for(let F0=0;F0<q.length-1;F0++){let _0=v(n,F0),k0=v(n+1,F0),z0=v(n+1,F0+1),A0=v(n,F0+1),n0=q[F0+1][3],g0=q[F0][0]*80,l=q[F0+1][0]*80,X6=F0<2?0:F0<5?1:2,w0=[[x,g0],[x+$0,g0],[x+$0,l],[x,l]].map((o0)=>({uv:[o0[0]/64,n0===0?(X6*86+(o0[1]-[1.6,26.4,48][X6])/28*84+1)/260:0.999]}));if(L.col=n0===0?[1,1,1]:[0.6,0.6,0.58],y>0)L.quad(_0,A0,z0,k0,[w0[0],w0[3],w0[2],w0[1]]);else L.quad(_0,k0,z0,A0,w0)}x+=$0}let d=(n,Y0,O0)=>{let $0=y*m0(0.3,h,n/I),F0=E($0,122+O0,119+O0,2.1),_0=m0(BZ-0.3,m0(24.2,43.2,N($0)),Y0);return[F0[0],_0,F0[1]]},c=[[0,0],[0.16,0],[0.17,-2.2],[0.27,-2.2],[0.28,0],[0.56,0],[0.8,4.6],[0.93,8.4],[1,8.8]];for(let n=0;n<I;n++){let Y0=Math.abs(n+0.5-I/2)/I,O0=Y0<0.13;for(let z0=0;z0<c.length-1;z0++){let A0=d(n,...c[z0]),n0=d(n+1,...c[z0]),g0=d(n+1,...c[z0+1]),l=d(n,...c[z0+1]),X6=z0===2;if(R.col=X6?[0.05,0.06,0.07]:z0===1||z0===3?[0.55,0.55,0.53]:z0>4&&z0<7?[0.62,0.615,0.59]:F,O0&&(z0===4||z0===0))R.col=[0.1,0.2,0.36];if(y>0)R.quad(n0,A0,l,g0);else R.quad(A0,n0,g0,l)}let $0=d(n,1,8.8),F0=d(n+1,1,8.8),_0=v(n+1,9),k0=v(n,9);if(R.col=F,y>0)R.quad(F0,$0,k0,_0);else R.quad($0,F0,_0,k0);if(n%2===0){let z0=d(n,0.5,0.05),A0=d(n,0.93,8.2),n0=d(n,0.93,1.5);R.col=[0.84,0.84,0.82],R.bar(z0,A0,0.42,0.3);let g0=y*m0(0.3,h,n/I);for(let l=0;l<3;l++){let X6=0.56+l*0.12,w0=X6+0.12,o0=(B0)=>B0<0.8?(B0-0.56)/0.24*4.6:4.6+(B0-0.8)/0.13*3.8;R.tri(d(n,X6,o0(X6)),d(n,w0,o0(w0)),d(n,X6,o0(X6)+1.4+l)),R.tri(d(n,w0,o0(w0)),d(n,X6,o0(X6)),d(n,X6,o0(X6)+1.4+l))}}if(O0&&n%1===0){R.col=[0.55,0.6,0.64];for(let z0 of[0.28,0.37,0.46,0.56])R.bar(d(n,z0,0.06),d(n+1,z0,0.06),0.07);R.bar(d(n,0.28,0.06),d(n,0.56,0.06),0.07)}if(!O0&&n%8===3){R.col=[0.13,0.15,0.17];for(let z0 of[0.34,0.42,0.5]){let A0=d(n,z0,0),n0=d(n+1,z0,0),g0=d(n+1,z0,3.2),l=d(n,z0,3.2);R.quad(A0,n0,g0,l),R.quad(l,g0,n0,A0),R.bar([l[0],l[1]+1,l[2]],[g0[0],g0[1]+1,g0[2]],0.05)}R.bar(d(n,0.3,3.1),d(n,0.52,3.1),0.16),R.bar(d(n+1,0.3,3.1),d(n+1,0.52,3.1),0.16)}}R.col=[0.5,0.45,0.38];for(let n=0;n<I;n++){let Y0=(k0,z0)=>{let A0=y*m0(0.3,h,k0/I),n0=E(A0,z0,z0-1.5,2);return[n0[0],BZ-0.06,n0[1]]},O0=Y0(n,118),$0=Y0(n+1,118),F0=Y0(n+1,139),_0=Y0(n,139);if(y>0)R.quad(O0,_0,F0,$0);else R.quad($0,F0,_0,O0)}let p=y<0?xU[0]:xU[1],Q0=y<0?-688:-683,r=y<0?-443:-449,o=36,Z0=12,X0=[],b0=(n)=>{let Y0=p;for(let O0=1;O0<110;O0++){let $0=p+y*O0,F0=Math.round(($0-W)/U),_0=Math.round((n-X)/U);if(G[_0*H+F0]>0)Y0=$0;else if(O0>3)break}return Y0};for(let n=0;n<=o;n++)X0.push(b0(m0(Q0,r,n/o)));for(let n=0;n<2;n++)for(let Y0=1;Y0<o;Y0++)X0[Y0]=(X0[Y0-1]+X0[Y0]*2+X0[Y0+1])/4;let N0=(n,Y0,O0)=>{let $0=m0(Q0,r,n/o),F0=m0(p+y*0.6,X0[n]-y*0.4,Y0),_0=D(F0,$0);if(_0<0)_0=D(m0(F0,p,0.06),$0);if(_0<0)_0=40;return[F0,_0-O0,$0]},L0=(n,Y0)=>1.1+(2+4.6*Math.sin(Math.PI*y0(n/o,0.04,0.96)))*(1-0.72*Y0);for(let n=0;n<o;n++)for(let Y0=0;Y0<Z0;Y0++){let O0=Y0/Z0,$0=(Y0+1)/Z0,F0=N0(n,O0,0.9),_0=N0(n+1,O0,0.9),k0=N0(n+1,$0,0.9),z0=N0(n,$0,0.9);if(R.col=Y0%2?[0.62,0.62,0.57]:[0.55,0.55,0.5],y>0)R.quad(z0,k0,_0,F0);else R.quad(F0,_0,k0,z0)}R.col=[0.33,0.35,0.35];for(let n=0;n<=o;n++){if(Math.abs(X0[n]-p)<5)continue;for(let Y0=0;Y0<Z0;Y0++){let O0=Y0/Z0,$0=(Y0+1)/Z0,F0=N0(n,O0,L0(n,O0)),_0=N0(n,$0,L0(n,$0)),k0=N0(n,(O0+$0)/2,1);if(R.bar(F0,_0,0.16),R.bar(F0,k0,0.1),R.bar(k0,_0,0.1),n<o&&Y0%2===0){let z0=N0(n+1,O0,L0(n+1,O0));R.bar(F0,z0,0.14),R.bar(F0,N0(n+0.5|0,O0,1),0.08),R.bar(N0(n,O0,1),z0,0.09)}}}for(let n=0;n<o;n++){R.col=[0.72,0.74,0.75];let Y0=N0(n,1,-0.12),O0=N0(n+1,1,-0.12),$0=N0(n+1,1,1.5),F0=N0(n,1,1.5);R.quad(Y0,O0,$0,F0),R.quad(F0,$0,O0,Y0);let _0=N0(n,0,-0.1),k0=N0(n+1,0,-0.1),z0=N0(n+1,0,1.6),A0=N0(n,0,1.6);R.col=[0.45,0.52,0.56],R.quad(_0,k0,z0,A0),R.quad(A0,z0,k0,_0)}for(let n=4;n<o-3;n++)for(let Y0=0;Y0<3;Y0++){let O0=N0(n,0,2.3),$0=N0(n+1,0,2.3),F0=m0(O0[0],$0[0],Y0/3)-y*0.5,_0=m0(O0[1],$0[1],Y0/3),k0=m0(O0[2],$0[2],Y0/3);t.flood||=[],t.flood.push([F0,_0,k0,-y])}R.col=[0.36,0.38,0.39];for(let n of[1,o-1]){let Y0=N0(n,0.1,1.5),O0=m0(Q0,r,n/o);for(let[$0,F0]of[[0,0],[y*5,0],[0,n===1?7:-7],[y*5,n===1?7:-7]])R.bar([Y0[0]+$0,BZ-0.2,O0+F0],[Y0[0]+$0,N0(y0(n+(F0?n===1?1:-1:0),0,o),0.15,2)[1],O0+F0],0.55);for(let $0=BZ+4;$0<Y0[1]-5;$0+=5)R.bar([Y0[0],$0,O0],[Y0[0]+y*5,$0+5,O0],0.22),R.bar([Y0[0]+y*5,$0,O0],[Y0[0],$0+5,O0],0.22),R.bar([Y0[0],$0,O0],[Y0[0]+y*5,$0,O0],0.22)}for(let n=5;n<I-4;n+=3){let Y0=d(n,1,3),O0=null,$0=1e9;for(let[F0,_0]of[[0,0.72],[0,0.9]]){let k0=y0(Math.round((Y0[2]-Q0)/(r-Q0)*o)+F0,1,o-1),z0=y0((Y0[0]-p)/(X0[k0]-p),0.1,0.97),A0=N0(k0,y0(z0+(_0-0.8)*0.5,0.05,0.97),L0(k0,z0));R.col=[0.4,0.42,0.43],R.bar(Y0,A0,0.3);let n0=Math.hypot(A0[0]-Y0[0],A0[2]-Y0[2]);if(n0<$0)$0=n0,O0=A0}}}let C=M8(1024,1024,(y,A,h)=>{let v=a6(12);y.fillStyle="#9aa0a1",y.fillRect(0,0,A,h);let x=A/64,d=h/260;for(let c=0;c<3;c++){let p=c*86;for(let r=0;r<8;r++){let o=r*8,Z0=v(),X0=c===0?[34,58,104]:Z0<0.3?[58,142,104]:Z0<0.66?[70,104,150]:[150,164,172];for(let b0=0;b0<22;b0++)for(let N0=0;N0<14;N0++){let L0=0.82+v()*0.3;y.fillStyle=`rgb(${X0.map((n)=>n*L0|0).join()})`,y.fillRect((o+0.8+N0*0.47)*x,(p+2+b0*82/22)*d,0.41*x,2.3109090909090906*d)}}}},{flipY:!1});C.wrapS=bQ;let O=(y)=>{return y.onBeforeCompile=(A)=>{A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <map_fragment>",`if(abs(vQ.x+620.5)<46.2)discard;
#include <map_fragment>`)},y};Y(L.geo(),O(new _6({map:C,vertexColors:!0,roughness:0.8,side:g6}))),Y(R.geo(),new _6({vertexColors:!0,roughness:0.62,side:g6}));let B=new _6({color:15265006,emissive:15397631,emissiveIntensity:0}),_=new X8(new Q9(0.5,0.75,1.5),B,t.flood.length),j=new f6;t.flood.forEach((y,A)=>{j.position.set(y[0],y[1],y[2]),j.rotation.set(0,0,y[3]*-0.7),j.updateMatrix(),_.setMatrixAt(A,j.matrix)}),Z.add(_),t.floodMat=B;let z='"BIZ UDPGothic","Hiragino Sans",Meiryo,sans-serif',f=(y,A,h,v,x,d,c)=>{let p=new G6(new M9(x,d),c);if(p.position.set(y,A,h),v<0)p.rotation.y=Math.PI;return Z.add(p),p},T=M8(1024,72,(y,A,h)=>{y.fillStyle="#d0d1cc",y.fillRect(0,0,A,h),y.fillStyle="#20282d",y.font=`900 58px ${z}`,y.textAlign="center",y.fillText("SAITAMA STADIUM 2002",A/2,58,A-20)});t.stdSign=f(-620.5,21.6,-445.4,1,27,1.9,WJ(T,0.5));let S=M8(1024,420,(y,A,h)=>{let v=y.createLinearGradient(0,0,A,0);v.addColorStop(0,"#a30f1c"),v.addColorStop(1,"#d81f2e"),y.fillStyle=v,y.fillRect(0,0,A,h),y.fillStyle="#fff",y.textAlign="center",y.font=`900 96px ${z}`,y.fillText("SAITAMA",A/2,180),y.fillText("STADIUM 2002",A/2,300,A-60)}),g=WJ(S,1.6,{roughness:0.3});t.vis=[f(-620.5,33.2,-681.6,1,25,9.6,g),f(-620.5,32,-454.4,-1,25,9.6,g)]}var rJ=[{id:"station",name:"浦和美園駅",kind:"埼玉高速鉄道の終点",x:288,z:453,up:25,text:"埼玉高速鉄道の終点。ホームは地上にあり、南へ出た電車は500mほど先で地下へ潜ります。",view:{x:292,z:462,d:210,yaw:0.55,pitch:0.42},walk:[352,424,1.75,1.8,0.1]},{id:"stadium",name:"埼玉スタジアム2002",kind:"サッカー専用スタジアム",x:-617,z:-565,up:62,text:"2002年のワールドカップで使われた、国内最大級のサッカー専用スタジアム。",rows:[["収容","約63,700人"],["開場","2001年"]],view:{x:-615,z:-560,d:430,yaw:0.7,pitch:0.42},walk:[-585,-372,0.15,1.8,0.1]},{id:"aeon",name:"イオンモール浦和美園",kind:"大型ショッピングモール",x:605,z:830,up:30,text:"全長300mを超える大型モール。屋上と北側の立体駐車場も再現しています。",view:{x:610,z:830,d:430,yaw:0.95,pitch:0.48},walk:[702,742,1.1,1.8,0.08]},{id:"depot",name:"浦和美園車両基地",kind:"電車の車庫",x:4,z:141,up:14,text:"埼玉高速鉄道の車両基地。2000系が並ぶ線路の横を、スタジアムへの歩行者専用道が通ります。",view:{x:10,z:130,d:260,yaw:0.9,pitch:0.45},walk:[152,232,0.98,1.8,0.02]},{id:"condo",name:"マンション街",kind:"美園の高層住宅",x:560,z:100,up:62,text:"駅の北東に並ぶ高層マンション。ベランダのガラスまで作っています。",view:{x:560,z:100,d:380,yaw:0.5,pitch:0.34},walk:[430,205,-0.8,1.8,0.16]},{id:"toll",name:"東北自動車道 浦和料金所",kind:"高速道路の本線料金所",x:-345,z:520,up:14,text:"東北自動車道の起点近くにある本線料金所です。",view:{x:-345,z:520,d:260,yaw:0.45,pitch:0.4}},{id:"river",name:"綾瀬川のほとり",kind:"川と田んぼ",x:1050,z:-520,up:6,text:"街の東を流れる綾瀬川。区画整理の街並みから、田んぼの風景へ切り替わります。",view:{x:1050,z:-520,d:420,yaw:0.4,pitch:0.35}},{id:"r463",name:"国道463号と店の並び",kind:"ロードサイド",x:960,z:1000,up:14,text:"東西に走る国道463号の沿道に、大型店が並びます。",view:{x:960,z:1000,d:260,yaw:0.3,pitch:0.4}}],o$=[{name:"浦和美園",text:"高さも建物の形も、国の3D都市データと航空写真から起こした実寸の街です。",a:{x:180,z:250,d:1250,yaw:0.75,pitch:0.46},b:{yaw:1.15,d:1080},T:9},{name:"浦和美園駅",text:"埼玉高速鉄道の終点。白い駅舎の南から、地上のホームに電車が入ってきます。",a:{x:300,z:480,d:175,yaw:0.35,pitch:0.3,up:6},b:{yaw:1,d:150},T:11},{name:"マンション街",text:"駅の北東に並ぶ高層住宅。",a:{x:555,z:110,d:330,yaw:0.2,pitch:0.22,up:14},b:{yaw:0.75},T:9},{name:"イオンモール浦和美園",text:"南北300m超の大型モール。屋上も駐車場になっています。",a:{x:610,z:800,d:360,yaw:1.5,pitch:0.34,up:6},b:{yaw:1,d:320},T:10},{name:"車両基地とスタジアム通り",text:"試合の日は、線路沿いの歩行者専用道が人で埋まります。",a:{x:60,z:160,d:190,yaw:1,pitch:0.26,up:4},b:{x:-90,z:10},T:11},{name:"埼玉スタジアム2002",text:"約6万3,700人を収容する、サッカー専用スタジアム。",a:{x:-615,z:-555,d:370,yaw:0.55,pitch:0.2,up:14},b:{yaw:1.35,pitch:0.42,d:330},T:14}];function pU(){let J=document.querySelector("#labels"),Q=[],Z=(X,G,F,D,V,R,L)=>{let E=document.createElement("div");E.className="lb "+G,E.innerHTML="<span></span>",E.firstChild.textContent=X,J.append(E),Q.push({e:E,x:F,y:D,z:V,pr:R,far:L,on:!1,w:0})};for(let X of rJ)Z(X.name,"big",X.x,F6(X.x,X.z)+X.up,X.z,0,5200);let K=new Set(rJ.map((X)=>X.name)),$=/transit|bicycle|artwork|grandstand|parking|^etc$|^yes$|station$/,Y={neighbourhood:[1,2400,"area"],quarter:[1,2400,"area"],school:[2,1000,""],university:[2,1100,""],park:[3,700,"green"],mall:[2,900,""],supermarket:[3,600,""],hotel:[3,800,""],library:[3,500,""],fire_station:[3,600,""],place_of_worship:[4,380,""],pitch:[4,420,"green"]};for(let[X,G,F,D]of t.map.poi){if($.test(D)||K.has(X)||/イオンモール|スタンド$|\(/.test(X))continue;K.add(X);let[V,R,L]=Y[D]||[5,240,""],E=t.hit(G,F);Z(X,L,G,(E?E.g+E.h:F6(G,F))+(L==="area"?40:2.5),F,V,R)}let H=new s,U=[],W=0;t.labels=(X,G,F,D,V)=>{if(document.body.classList.contains("nolabel")||document.body.classList.contains("clean"))return;if(W++%6===0){U.length=0;let L=[];for(let q of Q){let I=Math.hypot(q.x-X.position.x,q.y-X.position.y,q.z-X.position.z);q.d=I,q.want=!1;let M=q.far;if(D==="walk")M=Math.min(M,q.pr===0?900:170);if(I>M||q.e.classList.contains("area")&&(I<260||D==="walk"))continue;if(H.set(q.x,q.y,q.z).project(X),H.z>1||Math.abs(H.x)>1.05||H.y>0.96||H.y<-1)continue;if(V<60){let k=!1,C=Math.min(40,I/4|0);for(let O=1;O<C;O++){let B=O/C,_=X.position.x+(q.x-X.position.x)*B,j=X.position.z+(q.z-X.position.z)*B,z=X.position.y+(q.y-X.position.y)*B,f=t.hit(_,j);if(f&&f.g+f.h>z+0.5&&Math.hypot(_-q.x,j-q.z)>25){k=!0;break}}if(k)continue}L.push(q)}L.sort((q,I)=>q.pr-I.pr||q.d-I.d);let E=0,N=G<760?14:34;for(let q of L){if(E>=N)break;H.set(q.x,q.y,q.z).project(X);let I=(H.x*0.5+0.5)*G,M=(0.5-H.y*0.5)*F,k=(q.w||=q.e.offsetWidth||90)/2+5,C=q.pr?24:34;if(U.some((O)=>Math.abs(O[0]-I)<O[2]+k&&Math.abs(O[1]-M)<(O[3]+C)/2+2))continue;U.push([I,M,k,C]),q.want=!0,E++}}for(let L of Q){if(L.want!==L.on)L.on=L.want,L.e.classList.toggle("on",L.on);if(L.on)H.set(L.x,L.y,L.z).project(X),L.e.style.transform=`translate(${((H.x*0.5+0.5)*G).toFixed(1)}px,${((0.5-H.y*0.5)*F).toFixed(1)}px) translate(-50%,-100%)`}}}var J6=(J)=>document.querySelector(J),sU="data/",iU=new URLSearchParams(location.search),J7=matchMedia("(pointer:coarse)").matches,O8=iU.has("lite")||J7&&Math.min(screen.width,screen.height)<900,f9=J6("#view"),R8,oU=(J,Q="")=>{J6("#load").classList.add("err"),J6("#lmsg").textContent=J,J6("#lsub").textContent=Q};try{R8=new v$({canvas:f9,antialias:!1,powerPreference:"high-performance"})}catch(J){throw oU("3D表示を始められませんでした","ブラウザの設定で「ハードウェアアクセラレーション」を有効にしてから、開き直してください。"),J}R8.shadowMap.enabled=!0;R8.shadowMap.type=n9;R8.toneMapping=k8;R8.info.autoReset=!1;var _O=R8.capabilities.maxTextureSize,l6=new e9,E6=new D8(46,1,1,30000);E6.rotation.order="YXZ";var Y7=new m$(R8);if(O8)Y7.main.samples=2,Y7.ao=!1,c6.shadow.mapSize.set(2048,2048),Z8.shadow.mapSize.set(2048,2048);var a7=0,aU=19000000,e$=(J)=>{let Q=y0(a7/aU,0,1);if(J6("#lbar").style.transform=`scaleX(${Q*0.9})`,J6("#lpct").textContent=Math.round(Q*90),J)J6("#lmsg").textContent=J};async function NJ(J){let Q;for(let U=0;;U++)try{if(Q=await fetch(sU+J),!Q.ok)throw Error(J+" "+Q.status);break}catch(W){if(U>1)throw W;await new Promise((X)=>setTimeout(X,600))}if(!Q.body){let U=await Q.arrayBuffer();return a7+=U.byteLength,e$(),U}let Z=Q.body.getReader(),K=[],$=0;for(;;){let{done:U,value:W}=await Z.read();if(U)break;K.push(W),$+=W.length,a7+=W.length,e$()}let Y=new Uint8Array($),H=0;for(let U of K)Y.set(U,H),H+=U.length;return Y.buffer}var u7=async(J)=>JSON.parse(new TextDecoder().decode(await NJ(J)));async function v8(J,Q=1e9){let Z=new Blob([await NJ(J)],{type:"image/webp"}),K={imageOrientation:"none",colorSpaceConversion:"none",premultiplyAlpha:"none"},$=await createImageBitmap(Z,K),Y=Math.min(Q,_O);if(Math.max($.width,$.height)>Y){let H=Y/Math.max($.width,$.height),U=await createImageBitmap($,{...K,resizeWidth:Math.round($.width*H),resizeHeight:Math.round($.height*H),resizeQuality:"high"});$.close(),$=U}return $}var GJ=(J,Q={})=>{let Z=new s6(J);return Z.flipY=!1,Z.generateMipmaps=!0,Z.minFilter=g8,Z.magFilter=E8,Z.anisotropy=O8?4:R8.capabilities.getMaxAnisotropy(),Z.wrapS=Z.wrapT=o9,Object.assign(Z,Q),Z.needsUpdate=!0,Z},AO=()=>new Promise((J)=>{let Q=new MessageChannel;Q.port1.onmessage=J,Q.port2.postMessage(0)}),tJ=gJ,mU=p8,_8={},Y9=[],rU={},_Z,JY,QY;async function CO(){e$("地図データを受信中");let J=O8?1408:1e9,[Q,Z,K,$,Y,H,U,W,X,G,F,D,V,R,L,E,N,q,I,M,k,C]=await Promise.all([u7("map.json"),NJ("terrain.bin"),NJ("bldg.bin"),u7("trees.json"),u7("cars.json"),u7("far.json"),NJ("far.bin"),u7("std.json"),NJ("std.bin"),v8("g00.webp",J),v8("g01.webp",J),v8("g10.webp",J),v8("g11.webp",J),v8("paint.webp",O8?2816:1e9),v8("mask.webp",O8?1408:1e9),v8("far.webp",O8?1024:1e9),v8("std0.webp",O8?1024:1e9),v8("std1.webp"),v8("fac.webp"),v8("fac_m.webp"),NJ("marks.bin"),v8("mini.webp")]);t.map=Q,t.marks=new Int16Array(k),t.trees=$,t.cars=Y,t.far=H,t.farH=new Int16Array(U),t.std=W,t.stdBin=X;let O=new Int16Array(Z);t.H=new Float32Array(O.length);for(let _=0;_<O.length;_++)t.H[_]=O[_]/100;_8.g=[G,F,D,V].map((_)=>GJ(_,{colorSpace:tJ})),_8.paint=GJ(R,{colorSpace:mU,format:xJ}),_8.mask=GJ(L,{colorSpace:mU,anisotropy:4}),_8.far=GJ(E,{colorSpace:tJ}),_8.mini=GJ(C,{colorSpace:tJ}),_8.std0=GJ(N,{colorSpace:tJ}),_8.std1=GJ(q,{colorSpace:tJ});{let j=document.createElement("canvas");j.width=256,j.height=7168;let z=j.getContext("2d",{willReadFrequently:!0});z.drawImage(M,0,0);let f=z.getImageData(0,0,256,7168).data;z.clearRect(0,0,256,7168),z.drawImage(I,0,0);let T=z.getImageData(0,0,256,7168).data,S=new Uint8Array(T.length);S.set(T);for(let y=3;y<S.length;y+=4)S[y]=f[y-3];let g=new pJ(S,256,256,28);g.format=I8,g.type=N8,g.colorSpace=tJ,g.generateMipmaps=!0,g.minFilter=g8,g.magFilter=E8,g.anisotropy=O8?2:8,g.wrapS=g.wrapT=o9,g.needsUpdate=!0,_8.fac=g}{let[_]=new Int32Array(K,0,1),j=new Int16Array(K,8,_*10),z=new Int16Array(K,8+_*20),f=0;t.b=[];for(let T=0;T<_;T++){let S=T*10,g=[];for(let v=0;v<j[S];v++,f+=2)g.push([z[f]/20,z[f+1]/20]);let y=0,A=0,h=0;g.forEach((v,x)=>{let d=g[(x+1)%g.length];y+=v[0]/g.length,A+=v[1]/g.length,h+=v[0]*d[1]-d[0]*v[1]}),t.b.push({r:g,h:j[S+1]/10,g:j[S+2]/10,use:j[S+3],st:j[S+4],rc:[j[S+5],j[S+6],j[S+7]],isNew:!!j[S+8],cx:y,cz:A,a:Math.abs(h)/2})}}t.noTree=(_,j)=>t.trenchDepth&&t.trenchDepth(_,j)>0.3||Math.hypot(_+620,j+566)<128||_>262&&_<408&&j>-345&&j<-175;let B=async(_,j)=>{J6("#lmsg").textContent=_,await AO();let z=performance.now(),f=await j();return rU[_]=Math.round(performance.now()-z),a7+=(aU-a7)*0.18,f};if(JU(l6),g$(R8,l6,y6.hour,y6.cloud),yU(),await B("地面を敷いています",()=>{KU(l6,_8);let _=$U(l6);Y9.push((j,z,f)=>_(f))}),await B("建物 7,979棟 を建てています",()=>UU(l6,_8,fU)),await B("スタジアムを置いています",()=>{gU(l6,_8),Y9.push(()=>{t.floodMat.emissiveIntensity=D6.uNight.value*26})}),await B("橋と線路をかけています",()=>{GU(l6),EU(l6),Y9.push(FU(l6))}),await B("電柱と信号を立てています",()=>{Y9.push(OU(l6)),DU(l6)}),await B("駅とお店を仕上げています",()=>{bU(l6,_8),YU(O8)}),await B("木を植えています",()=>{let _=qU(l6);Y9.push((z,f,T)=>_(T));let j=BU(l6,_8,O8);Y9.push((z,f,T)=>j(T))}),await B("車と人を配置しています",()=>{QY=AU(l6),Y9.push((_,j,z)=>QY.update(z)),_Z=CU(l6,O8?160:420),Y9.push((_,j)=>_Z.update(_,j)),JY=kU(l6,O8?90:260),Y9.push((_,j,z)=>JY.update(_,j,z))}),pU(),hO(),$7(),eU(0),await B("光を計算しています",()=>{HY(0.016)}),J6("#lbar").style.transform="scaleX(1)",J6("#lpct").textContent=100,t7=!0,J6("#load").classList.add("off"),document.body.classList.add("ready"),setTimeout(()=>J6("#load").remove(),900),requestAnimationFrame(KX),!iU.has("at"))fO()}var R6="orbit",t7=!1,m6=null,e0=null,Q7=1,Z7=1;var Z6={x:300,z:420,y:6,d:900,yaw:0.6,pitch:0.62},Q6={...Z6},T0={x:330,y:8,z:520,yaw:0,pitch:0,vy:0},t6={},eJ={x:0,y:0},tU=(J)=>{let Q=Math.cos(J.pitch);return{p:new s(J.x+J.d*Math.sin(J.yaw)*Q,J.y+J.d*Math.sin(J.pitch),J.z+J.d*Math.cos(J.yaw)*Q),yaw:J.yaw,pitch:-J.pitch}},RJ=(J)=>{return J%=2*Math.PI,J>Math.PI?J-2*Math.PI:J<-Math.PI?J+2*Math.PI:J},K7=(J)=>{let Q=t.map.region;J.x=y0(J.x,Q.x0,Q.x1),J.z=y0(J.z,Q.z0,Q.z1)};function OJ(J,Q){if(J={d:400,yaw:Q6.yaw,pitch:0.5,...J},J.y??=F6(y0(J.x,t.map.region.x0,t.map.region.x1),y0(J.z,t.map.region.z0,t.map.region.z1))+(J.up||0),R6!=="orbit"){let $=E6.position,Y=-Math.max(0.12,T0.pitch*-1),H=y0(-T0.pitch,0.12,1.4),U=y0(($.y-F6($.x,$.z))/Math.sin(H),12,1200);Object.assign(Z6,{d:U,yaw:T0.yaw,pitch:H,x:$.x-U*Math.sin(T0.yaw)*Math.cos(H),z:$.z-U*Math.cos(T0.yaw)*Math.cos(H),y:$.y-U*Math.sin(H)}),v9("orbit",!0)}let Z={...Z6},K=Math.hypot(J.x-Z.x,J.z-Z.z);J.yaw=Z.yaw+RJ(J.yaw-Z.yaw),m6={t:0,T:Q||y0(1.3+K/900+Math.abs(Math.log(J.d/Z.d))*0.4,1.2,4.2),f:($)=>{let Y=$*$*$*($*($*6-15)+10),H=Math.sin(Math.PI*Y)*y0(K*0.5-Math.min(Z.d,J.d)*0.35,0,900);for(let U of["x","z","y","yaw","pitch"])Z6[U]=m0(Z[U],J[U],Y);Z6.d=Math.exp(m0(Math.log(Z.d),Math.log(J.d),Y))+H,Z6.pitch=y0(Z6.pitch+H/5000,0.02,1.5),Object.assign(Q6,Z6)}}}var kO=()=>t._rf||=t.map.roads.filter((J)=>!J.b&&!/motorway|trunk/.test(J.t));function ZY(J,Q){let Z=1e9,K=[J,Q,0];for(let $ of kO())for(let Y=1;Y<$.p.length;Y++){let H=$.p[Y],U=$.p[Y-1],W=(H[0]-J)**2+(H[1]-Q)**2;if(W<Z&&!t.hit(H[0],H[1]))Z=W,K=[H[0],H[1],Math.atan2(-(H[0]-U[0]),-(H[1]-U[1]))]}return K}var e7=1.62,PO=(J,Q,Z)=>{let K=F6(J,Q),$=t.deckAt(J,Q,Z-e7);return $!==null&&$>K?$:K};function kZ(J,Q,Z,K=1.8,$=0.02){let Y=E6.position.clone(),H=E6.rotation.y,U=E6.rotation.x,W=new s(J,F6(J,Q)+e7,Q);v9("walk",!0);let X=H+RJ(Z-H);m6={t:0,T:K,f:(G)=>{let F=G*G*(3-2*G);T0.x=m0(Y.x,W.x,F),T0.z=m0(Y.z,W.z,F),T0.y=m0(Y.y,W.y,1-(1-F)**1.6),T0.yaw=m0(H,X,F),T0.pitch=m0(U,$,F)}}}function v9(J,Q){if(J===R6&&!e0)return;if(e0&&J!=="tour")d8();let Z=R6;if(!Q){if(J==="walk"){let K=Z==="orbit"?ZY(Z6.x,Z6.z):ZY(T0.x,T0.z);kZ(K[0],K[1],Math.abs(RJ(K[2]-E6.rotation.y))<1.6?K[2]:K[2]+Math.PI);return}if(J==="fly"){if(T0.x=E6.position.x,T0.y=E6.position.y,T0.z=E6.position.z,T0.yaw=E6.rotation.y,T0.pitch=E6.rotation.x,Z==="walk"){let K=T0.y;m6={t:0,T:1.4,f:($)=>{T0.y=K+45*$*$*(3-2*$),T0.pitch=m0(T0.pitch,-0.32,$*0.1)}}}}if(J==="orbit"){let K=T0.x-Math.sin(T0.yaw)*60,$=T0.z-Math.cos(T0.yaw)*60;R6=Z,OJ({x:K,z:$,d:340,pitch:0.62,yaw:T0.yaw}),u8();return}if(J==="tour"){jO();return}}R6=J,u8()}function u8(){document.body.dataset.mode=e0?"tour":R6;for(let Q of document.querySelectorAll("[data-m]"))Q.setAttribute("aria-pressed",Q.dataset.m===(e0?"tour":R6));let J={orbit:J7?"1本指で移動・2本指で拡大／回転":"ドラッグで移動・右ドラッグで回転・ホイールで拡大・建物をクリックで情報",walk:J7?"左の丸で歩く・画面をなぞって見回す":"WASD／矢印キーで歩く・Shiftで走る・ドラッグで見回す",fly:J7?"左の丸で前後左右・画面をなぞって向きを変える":"WASDで移動・E／Qで上下・Shiftで加速・ドラッグで見回す",tour:"名所をめぐっています"}[e0?"tour":R6];J6("#hint").textContent=J,IZ=e0?0.01:7}var IZ=0,lU=(J,Q,Z)=>{let K=t.hit(J,Q);return!K||K.g+K.h<Z-e7-0.4};function eU(J){if(m6){if(m6.t+=J,m6.f(y0(m6.t/m6.T,0,1)),m6.t>=m6.T){let H=m6;m6=null,H.end?.()}}let Q=(t6.KeyD||t6.ArrowRight?1:0)-(t6.KeyA||t6.ArrowLeft?1:0)+eJ.x,Z=(t6.KeyW||t6.ArrowUp?1:0)-(t6.KeyS||t6.ArrowDown?1:0)-eJ.y,K=t6.ShiftLeft||t6.ShiftRight;if(e0)vO(J);else if(R6==="orbit"&&!m6){if(Q||Z){let U=Q6.d*0.7*J*(K?2:1);Q6.x+=(Math.cos(Q6.yaw)*Q-Math.sin(Q6.yaw)*Z)*U,Q6.z+=(-Math.sin(Q6.yaw)*Q-Math.cos(Q6.yaw)*Z)*U}Q6.yaw+=((t6.KeyQ?1:0)-(t6.KeyE?1:0))*J,K7(Q6),Q6.y=m0(Q6.y,F6(Q6.x,Q6.z),1-Math.exp(-J*4));let H=1-Math.exp(-J*11);for(let U in Z6)Z6[U]=m0(Z6[U],Q6[U],H)}else if((R6==="walk"||R6==="fly")&&!m6){let H=R6==="walk"?K?6.4:2.4:(K?95:32)*y0((T0.y-F6(T0.x,T0.z))/60,0.5,2.2),U=Math.hypot(Q,Z),W=U>1?1/U:1;r6.x=m0(r6.x,Q*W*H,1-Math.exp(-J*8)),r6.z=m0(r6.z,Z*W*H,1-Math.exp(-J*8));let X=Math.sin(T0.yaw),G=Math.cos(T0.yaw);if(R6==="walk"){let F=(G*r6.x-X*r6.z)*J,D=(-X*r6.x-G*r6.z)*J;if(lU(T0.x+F+Math.sign(F)*0.4,T0.z,T0.y))T0.x+=F;if(lU(T0.x,T0.z+D+Math.sign(D)*0.4,T0.y))T0.z+=D;K7(T0);let R=PO(T0.x,T0.z,T0.y)+e7;dU+=Math.hypot(r6.x,r6.z)*J*2.1,T0.y=m0(T0.y,R,1-Math.exp(-J*12))}else{let F=Math.cos(T0.pitch),D=(t6.KeyE||t6.Space?1:0)-(t6.KeyQ?1:0);T0.x+=(G*r6.x-X*F*r6.z)*J,T0.z+=(-X*r6.x-G*F*r6.z)*J,T0.y+=(Math.sin(T0.pitch)*r6.z+D*H*0.6)*J,K7(T0),T0.y=y0(T0.y,F6(T0.x,T0.z)+1.7,2200)}}if(R6==="orbit"||e0){Z6.pitch=y0(Z6.pitch,0.015,1.53);let H=tU(Z6);E6.position.copy(H.p),E6.position.y=Math.max(E6.position.y,F6(y0(H.p.x,-1200,1380),y0(H.p.z,-1290,1400))+1.8),E6.rotation.set(H.pitch,H.yaw,0)}else E6.position.set(T0.x,T0.y+(R6==="walk"?Math.sin(dU*2)*0.022*y0(Math.hypot(r6.x,r6.z),0,1.5):0),T0.z),E6.rotation.set(T0.pitch,T0.yaw,0);let $=E6.position.y-F6(y0(E6.position.x,t.map.region.x0,t.map.region.x1),y0(E6.position.z,t.map.region.z0,t.map.region.z1)),Y=R6==="walk"?62:46;if(Math.abs(E6.fov-Y)>0.05)E6.fov=m0(E6.fov,Y,1-Math.exp(-J*4));E6.near=y0($*0.06,0.18,24),E6.far=26000,E6.updateProjectionMatrix(),E6.updateMatrixWorld(),D6.uCam.value.copy(E6.position),t.alt=$}var r6={x:0,z:0},dU=0,DJ=new Map,s7=0,AZ=0,FJ=null,i7=new KZ,CZ=new r0,KY=(J,Q)=>{CZ.set(J/Q7*2-1,1-Q/Z7*2),i7.setFromCamera(CZ,E6);let Z=i7.ray;if(Z.direction.y>-0.004)return null;let K=(Z.origin.y-Z6.y)/-Z.direction.y;for(let $=0;$<4;$++){let Y=Z.at(K,new s);K+=(Y.y-F6(Y.x,Y.z))/-Z.direction.y}return Z.at(K,new s)};f9.addEventListener("pointerdown",(J)=>{if(!t7)return;if(f9.setPointerCapture(J.pointerId),DJ.set(J.pointerId,[J.clientX,J.clientY]),DJ.size===1)s7=0,AZ=J.button;if(FJ=null,m6&&R6==="orbit"&&!e0)m6=null,Object.assign(Q6,Z6)});f9.addEventListener("pointermove",(J)=>{let Q=DJ.get(J.pointerId);if(!Q)return;let Z=J.clientX-Q[0],K=J.clientY-Q[1];if(s7+=Math.abs(Z)+Math.abs(K),e0)if(s7>14)d8(),u8();else{Q[0]=J.clientX,Q[1]=J.clientY;return}if(DJ.size===1){if(R6==="orbit"){if(AZ===2||AZ===1||J.ctrlKey||J.shiftKey)Q6.yaw-=Z*0.0052,Q6.pitch=y0(Q6.pitch+K*0.0042,0.03,1.53);else if(s7>4){let $=KY(Q[0],Q[1]),Y=KY(J.clientX,J.clientY);if($&&Y){let H=Math.hypot($.x-Y.x,$.z-Y.z),U=Q6.d*0.16,W=H>U?U/H:1;Q6.x+=($.x-Y.x)*W,Q6.z+=($.z-Y.z)*W,Z6.x+=($.x-Y.x)*W,Z6.z+=($.z-Y.z)*W,K7(Q6),K7(Z6),E6.position.copy(tU(Z6).p),E6.updateMatrixWorld()}}}else{let $=(J7?0.0052:0.0036)*(E6.fov/60);T0.yaw+=Z*$,T0.pitch=y0(T0.pitch+K*$,-1.45,1.4)}Q[0]=J.clientX,Q[1]=J.clientY}else{Q[0]=J.clientX,Q[1]=J.clientY;let[$,Y]=[...DJ.values()],H={d:Math.hypot($[0]-Y[0],$[1]-Y[1]),a:Math.atan2(Y[1]-$[1],Y[0]-$[0]),y:($[1]+Y[1])/2};if(FJ&&R6==="orbit")Q6.d=y0(Q6.d*FJ.d/Math.max(20,H.d),18,4200),Q6.yaw+=RJ(H.a-FJ.a),Q6.pitch=y0(Q6.pitch+(H.y-FJ.y)*0.004,0.03,1.53);FJ=H}});var JX=(J)=>{if(!DJ.delete(J.pointerId))return;if(FJ=null,J.type==="pointerup"&&s7<6&&!DJ.size&&AZ===0)SO(J.clientX,J.clientY)};f9.addEventListener("pointerup",JX);f9.addEventListener("pointercancel",JX);f9.addEventListener("contextmenu",(J)=>J.preventDefault());f9.addEventListener("wheel",(J)=>{if(J.preventDefault(),!t7)return;if(e0)d8(),u8();let Q=y0(J.deltaY*(J.deltaMode?30:1),-240,240);if(R6==="orbit"){if(m6)m6=null,Object.assign(Q6,Z6);let Z=Math.exp(Q*0.0016),K=Q6.d;Q6.d=y0(Q6.d*Z,18,4200);let $=KY(J.clientX,J.clientY);if($&&Q<0){let Y=1-Q6.d/K;Q6.x+=($.x-Q6.x)*Y,Q6.z+=($.z-Q6.z)*Y,K7(Q6)}}else if(R6==="fly"){let Z=-Q*0.05*y0(T0.y/60,0.3,3);T0.x-=Math.sin(T0.yaw)*Math.cos(T0.pitch)*Z,T0.z-=Math.cos(T0.yaw)*Math.cos(T0.pitch)*Z,T0.y=Math.max(F6(T0.x,T0.z)+1.7,T0.y+Math.sin(T0.pitch)*Z)}},{passive:!1});addEventListener("keydown",(J)=>{if(J.target.matches?.("input,select,textarea"))return;if(t6[J.code]=!0,/Arrow|Space/.test(J.code))J.preventDefault();if(e0&&/Key[WASD]|Arrow|Escape/.test(J.code))d8(),u8();if(J.repeat||J.ctrlKey||J.metaKey)return;if(J.code==="Digit1")v9("orbit");if(J.code==="Digit2")v9("walk");if(J.code==="Digit3")v9("fly");if(J.code==="Digit4")v9("tour");if(J.code==="Escape")PZ(),MZ();if(J.code==="KeyH")document.body.classList.toggle("clean")});addEventListener("keyup",(J)=>{t6[J.code]=!1});addEventListener("blur",()=>{for(let J in t6)t6[J]=!1});{let J=J6("#stick"),Q=J6("#knob"),Z=null,K=(Y)=>{let H=J.getBoundingClientRect(),U=H.width/2,W=(Y.clientX-H.left-U)/U,X=(Y.clientY-H.top-U)/U,G=Math.hypot(W,X);if(G>1)W/=G,X/=G;eJ.x=Math.abs(W)<0.12?0:W,eJ.y=Math.abs(X)<0.12?0:X,Q.style.transform=`translate(${W*U*0.6}px,${X*U*0.6}px)`};J.addEventListener("pointerdown",(Y)=>{Z=Y.pointerId,J.setPointerCapture(Z),K(Y)}),J.addEventListener("pointermove",(Y)=>{if(Y.pointerId===Z)K(Y)});let $=()=>{Z=null,eJ.x=eJ.y=0,Q.style.transform=""};J.addEventListener("pointerup",$),J.addEventListener("pointercancel",$)}var LZ=new J8;l6.add(LZ);var TO=new I9({color:16761370,transparent:!0,opacity:0.34,depthWrite:!1,side:g6}),wO=new JJ({color:16765514,transparent:!0,opacity:0.95});function r7(J){while(LZ.children.length)LZ.children.pop().geometry.dispose();if(!J)return;let Q=[],Z=[],K=J.r.length,$=J.g-0.2,Y=J.g+J.h+0.5,H=0,U=0;J.r.forEach((F)=>{H+=F[0]/K,U+=F[1]/K});let W=J.r.map((F)=>{let D=F[0]-H,V=F[1]-U,R=Math.hypot(D,V)||1;return[F[0]+D/R*0.5,F[1]+V/R*0.5]});for(let F=0;F<K;F++){let D=W[F],V=W[(F+1)%K];Q.push(D[0],$,D[1],V[0],$,V[1],V[0],Y,V[1],D[0],$,D[1],V[0],Y,V[1],D[0],Y,D[1]),Z.push(D[0],Y,D[1],V[0],Y,V[1],D[0],$,D[1],D[0],Y,D[1])}for(let F of L9.triangulateShape(W.map((D)=>new r0(...D)),[]))for(let D of F)Q.push(W[D][0],Y,W[D][1]);let X=new z6;X.setAttribute("position",new U6(Q,3));let G=new z6;G.setAttribute("position",new U6(Z,3)),LZ.add(new G6(X,TO),new QJ(G,wO))}function zO(J){return t._names||=(()=>{let Q=new Map;for(let Z of t.map.poi){if(/^(transit|quarter|neighbourhood|parking|bicycle_rental|park|pitch|playground|artwork)$/.test(Z[3]))continue;let K=t.hit(Z[1],Z[2]);if(K){if(!Q.has(K))Q.set(K,[]);if(!Q.get(K).includes(Z[0]))Q.get(K).push(Z[0])}}return Q})(),t._names.get(J)||[]}function SO(J,Q){if(R6!=="orbit"&&!J7&&R6!=="walk"&&R6!=="fly")return;CZ.set(J/Q7*2-1,1-Q/Z7*2),i7.setFromCamera(CZ,E6);let Z=t.pick(i7);if(!Z){if(t.stdGroup&&i7.intersectObject(t.stdGroup,!0)[0])return $Y(rJ.find((Y)=>Y.id==="stadium"));return PZ()}if(Z.b===t.sta)return r7(Z.b),$Y(rJ.find((Y)=>Y.id==="station"),!0);let K=Z.b,$=zO(K);r7(K),YY($[0]||(K.use===14?"建物":FZ[K.use].replace("施設","")),$.length>1?$.slice(1,6).join("、"):"",[["用途",FZ[K.use]],["高さ",K.h.toFixed(1)+" m"],["階数",K.st&&K.st<80?K.st+" 階":"データなし"],["建築面積",Math.round(K.a).toLocaleString()+" m²"]],"国土交通省 PLATEAU（さいたま市 2025年度）の建物データ")}function YY(J,Q,Z,K,$){let Y=J6("#card");Y.hidden=!1,J6("#cT").textContent=J,J6("#cS").textContent=Q||"",J6("#cS").hidden=!Q;let H=J6("#cD");H.replaceChildren();for(let[W,X]of Z){let G=document.createElement("dt"),F=document.createElement("dd");G.textContent=W,F.textContent=X,H.append(G,F)}J6("#cN").textContent=K||"";let U=J6("#cA");U.replaceChildren();for(let[W,X]of $||[]){let G=document.createElement("button");G.textContent=W,G.onclick=X,U.append(G)}}function PZ(){J6("#card").hidden=!0,r7(null)}function $Y(J,Q){if(!Q)r7(null);YY(J.name,J.text,J.rows||[],"",[["上から見る",()=>OJ(J.view)],...J.walk?[["地上に立つ",()=>kZ(...J.walk)]]:[]])}function jO(){if(R6!=="orbit"){let J=E6.position;Object.assign(Z6,{x:J.x-Math.sin(T0.yaw)*80,z:J.z-Math.cos(T0.yaw)*80,y:F6(J.x,J.z),d:100,yaw:T0.yaw,pitch:0.3})}R6="orbit",m6=null,PZ(),e0={i:-1,t:0},Object.assign(Q6,Z6),QX(),u8()}function QX(){e0.i=(e0.i+1)%o$.length,e0.t=0;let J=o$[e0.i];e0.a={...Z6},e0.b={up:0,...J.a},e0.c={...e0.b,...J.b};for(let K of["b","c"])e0[K].y=F6(e0[K].x,e0[K].z)+(e0[K].up||0);e0.b.yaw=e0.a.yaw+RJ(e0.b.yaw-e0.a.yaw),e0.c.yaw=e0.b.yaw+(J.b.yaw===void 0?0:J.b.yaw-J.a.yaw);let Q=Math.hypot(e0.a.x-e0.b.x,e0.a.z-e0.b.z);e0.T1=y0(2.2+Q/420,2.6,5.5),e0.T2=J.T||9,e0.dist=Q;let Z=J6("#cap");Z.classList.remove("on"),setTimeout(()=>{if(!e0)return;J6("#capT").textContent=J.name,J6("#capS").textContent=J.text,Z.classList.add("on")},e0.T1*700)}function vO(J){let Q=e0;if(Q.t+=J,Q.t<Q.T1){let Z=Q.t/Q.T1,K=Z*Z*Z*(Z*(Z*6-15)+10),$=Math.sin(Math.PI*K)*y0(Q.dist*0.45,0,520);for(let Y of["x","z","y","yaw","pitch"])Z6[Y]=m0(Q.a[Y],Q.b[Y],K);Z6.d=Math.exp(m0(Math.log(Q.a.d),Math.log(Q.b.d),K))+$,Z6.pitch=Math.min(1.4,Z6.pitch+$/2600)}else{let Z=(Q.t-Q.T1)/Q.T2,K=Z<1?Z*(1-0*Z):1;for(let $ of["x","z","y","yaw","pitch","d"])Z6[$]=m0(Q.b[$],Q.c[$],K);if(Z>=1)QX()}Object.assign(Q6,Z6)}function d8(){e0=null,J6("#cap").classList.remove("on"),Object.assign(Q6,Z6),Q6.y=F6(Q6.x,Q6.z)}function fO(){Object.assign(Z6,{x:60,z:40,y:6,d:2100,yaw:0.95,pitch:0.52}),Object.assign(Q6,Z6),OJ({x:205,z:330,d:620,yaw:0.62,pitch:0.4},5)}var j9=null,yO=(J)=>`${Math.floor(J)}:${String(Math.floor(J%1*60+0.001)).padStart(2,"0")}`;function o7(J,Q){g$(R8,l6,J,Q??y6.cloud),J6("#tm").textContent=yO(J),J6("#time").value=J;for(let Z of document.querySelectorAll("[data-h]"))Z.setAttribute("aria-pressed",Math.abs(+Z.dataset.h-J)<0.02)}var MZ=()=>{for(let J of["#pPlace","#pView"])J6(J).hidden=!0;for(let J of["#bPlace","#bView"])J6(J).setAttribute("aria-expanded",!1)};function hO(){for(let Y of document.querySelectorAll("[data-m]"))Y.onclick=()=>{if(Y.blur(),Y.dataset.m==="tour"&&e0)d8(),u8();else v9(Y.dataset.m)};for(let[Y,H]of[["#bPlace","#pPlace"],["#bView","#pView"]])J6(Y).onclick=()=>{let U=J6(H).hidden;MZ(),J6(H).hidden=!U,J6(Y).setAttribute("aria-expanded",U)};let J=J6("#places");for(let Y of rJ){let H=document.createElement("li"),U=document.createElement("button");U.innerHTML="<b></b><span></span>",U.firstChild.textContent=Y.name,U.lastChild.textContent=Y.kind,U.onclick=()=>{if(e0)d8();if($Y(Y),OJ(Y.view),innerWidth<760)MZ()},H.append(U),J.append(H)}let Q=J6("#find"),Z=J6("#found");Q.oninput=()=>{let Y=Q.value.trim().toLowerCase();if(Z.replaceChildren(),J.hidden=!!Y,!Y)return;let H=t.map.poi.filter((U)=>U[0].toLowerCase().includes(Y)&&U[3]!=="transit").slice(0,14);for(let U of H){let W=document.createElement("li"),X=document.createElement("button");X.innerHTML="<b></b>",X.firstChild.textContent=U[0],X.onclick=()=>{if(e0)d8();OJ({x:U[1],z:U[2],d:130,pitch:0.55,yaw:Z6.yaw});let G=t.hit(U[1],U[2]);if(r7(G),G)YY(U[0],"",[["用途",FZ[G.use]],["高さ",G.h.toFixed(1)+" m"]],"");if(innerWidth<760)MZ()},W.append(X),Z.append(W)}if(!H.length){let U=document.createElement("li");U.className="none",U.textContent="見つかりませんでした。店名や施設名の一部で試してください。",Z.append(U)}},J6("#time").oninput=(Y)=>{j9=null,o7(+Y.target.value)};for(let Y of document.querySelectorAll("[data-h]"))Y.onclick=()=>{let H=y6.hour,U=+Y.dataset.h;j9={a:H,z:U,t:0}};J6("#cloud").oninput=(Y)=>o7(y6.hour,+Y.target.value);let K=J6("#lay");if(K.onchange=()=>{let Y=(H)=>K.querySelector(`[name=${H}]`).checked;document.body.classList.toggle("nolabel",!Y("label")),_Z.on=QY.on=Y("car"),JY.on=Y("people"),D6.uPhoto.value=Y("photo")?1:0,Y7.ao=Y("fine")&&!O8,ZX=Y("fine")?1:0.7,$7()},O8)K.querySelector("[name=fine]").checked=!1;J6("#cX").onclick=PZ,J6("#zin").onclick=()=>uU(0.62),J6("#zout").onclick=()=>uU(1.6),J6("#north").onclick=()=>{if(R6==="orbit")Q6.yaw=Z6.yaw+RJ(-Z6.yaw);else{let Y=T0.yaw,H=RJ(-Y);m6={t:0,T:0.6,f:(U)=>{T0.yaw=Y+H*U*U*(3-2*U)}}}};let $=J6("#mini");$.style.backgroundImage=`url(${sU}mini.webp)`,$.onclick=(Y)=>{let H=$.getBoundingClientRect(),U=t.map.region,W=U.x0+(Y.clientX-H.left)/H.width*(U.x1-U.x0),X=U.z0+(Y.clientY-H.top)/H.height*(U.z1-U.z0);if(e0)d8();if(R6==="walk"){let G=ZY(W,X);kZ(G[0],G[1],G[2])}else OJ({x:W,z:X,d:R6==="orbit"?Z6.d:400,yaw:Z6.yaw,pitch:y0(Z6.pitch,0.3,1.2)})},u8(),o7(y6.hour)}var uU=(J)=>{if(e0)d8(),u8();if(R6==="orbit")Q6.d=y0(Q6.d*J,18,4200);else if(R6==="fly")T0.y=Math.max(F6(T0.x,T0.z)+2,T0.y*J)},ZX=1,A9=1;function $7(){Q7=innerWidth,Z7=innerHeight;let J=Math.min(devicePixelRatio||1,O8?1.25:1.5)*ZX*A9,Q=Math.max(2,Math.round(Q7*J)),Z=Math.max(2,Math.round(Z7*J));R8.setPixelRatio(1),R8.setSize(Q,Z,!1),Y7.size(Q,Z),E6.aspect=Q7/Z7,E6.updateProjectionMatrix()}addEventListener("resize",()=>t7&&$7());var EJ=new s,c7=new s,cU=0;function HY(J){if(D6.uTime.value+=J,j9){j9.t+=J/2.2;let K=y0(j9.t,0,1),$=K*K*(3-2*K);if(o7(m0(j9.a,j9.z,$)),K>=1)j9=null}eU(J);for(let K of Y9)K(J,D6.uTime.value,E6);vU(),E6.getWorldDirection(c7);let Q=R6==="orbit"||e0,Z;if(Q){if(EJ.set(Z6.x,Z6.y,Z6.z),Z=y0(Z6.d*1,70,1500),Z6.pitch<0.35)EJ.addScaledVector(c7.setY(0).normalize(),0)}else{let K=t.alt;Z=y0(70+K*1.3,75,900),c7.y=0,c7.normalize(),EJ.copy(E6.position).addScaledVector(c7,Z*0.62),EJ.y=F6(y0(EJ.x,-1200,1390),y0(EJ.z,-1300,1410))}if(QU(EJ,Z),oJ.position.copy(E6.position),R8.info.reset(),Y7.render(l6,E6),t.labels?.(E6,Q7,Z7,R6,t.alt),(cU+=J)>0.08){cU=0;let K=t.map.region,$=R6==="orbit"?Z6.x:T0.x,Y=R6==="orbit"?Z6.z:T0.z;J6("#me").style.left=($-K.x0)/(K.x1-K.x0)*100+"%",J6("#me").style.top=(Y-K.z0)/(K.z1-K.z0)*100+"%",J6("#me").style.transform=`translate(-50%,-50%) rotate(${-E6.rotation.y}rad)`,J6("#north i").style.transform=`rotate(${E6.rotation.y}rad)`}if(IZ>0)IZ-=J,J6("#hint").classList.toggle("on",IZ>0)}var nU=0,a$=0,r$=0,n7=null,t$=0;function KX(J){requestAnimationFrame(KX);let Q=(J-nU)/1000;if(nU=J,Q>0&&Q<0.5){if(a$+=Q,++r$===50){let Z=a$/r$;if(t.fps=1/Z,t$--,n7){if(Z>n7.f*0.93)A9=n7.a,t$=40,$7();n7=null}else if(Z>0.03&&A9>0.55&&t$<=0&&!document.hidden)n7={f:Z,a:A9},A9=Math.max(0.55,A9*0.8),$7();else if(Z<0.0135&&A9<1)A9=Math.min(1,A9*1.06),$7();a$=r$=0}}HY(y0(Q,0,0.066))}window.__map={D:t,U:D6,O:Z6,G:Q6,P:T0,cam:E6,scene:l6,renderer:R8,pipe:Y7,state:y6,timing:rU,step:HY,setMode:v9,flyTo:OJ,goWalk:kZ,applyTime:o7,get tour(){return e0},get mode(){return R6},get traffic(){return _Z},look(J){if(m6=null,e0)d8();R6="orbit",u8(),Object.assign(Z6,{y:F6(J.x,J.z)+(J.up||0)},J),Object.assign(Q6,Z6)},stand(J,Q,Z,K=0,$){if(m6=null,e0)d8();R6=$?"fly":"walk",u8(),Object.assign(T0,{x:J,z:Q,yaw:Z,pitch:K,y:$??F6(J,Q)+e7}),r6.x=r6.z=0,E6.fov=R6==="walk"?62:46},stop(){t7=!1}};CO().catch((J)=>{console.error(J),oU("地図を開けませんでした","通信が切れている可能性があります。ページを読み込み直してください。（"+J.message+"）")});
