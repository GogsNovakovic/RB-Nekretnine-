"use strict";var BuildingViewer=(()=>{var Xc=Object.defineProperty;var op=Object.getOwnPropertyDescriptor;var ap=Object.getOwnPropertyNames;var cp=Object.prototype.hasOwnProperty;var lp=(i,e)=>{for(var t in e)Xc(i,t,{get:e[t],enumerable:!0})},hp=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of ap(e))!cp.call(i,r)&&r!==t&&Xc(i,r,{get:()=>e[r],enumerable:!(n=op(e,r))||n.enumerable});return i};var up=i=>hp(Xc({},"__esModule",{value:!0}),i);var Fy={};lp(Fy,{mountViewer:()=>Ly,preload:()=>Dy,supportsWebGL2:()=>Ny});var Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yu=0,Cl=1,vu=2;var Pl=1,Sa=2,si=3,Xn=0,Kt=1,_n=2,oi=0,er=1,Il=2,Dl=3,Ll=4,Mu=5,Pi=100,Su=101,Eu=102,Tu=103,wu=104,Au=200,Ru=201,Cu=202,Pu=203,Ko=204,$o=205,Iu=206,Du=207,Lu=208,Nu=209,Fu=210,Uu=211,zu=212,Ou=213,Bu=214,Ea=0,Ta=1,wa=2,tr=3,Aa=4,Ra=5,Ca=6,Pa=7,Nl=0,ku=1,Vu=2,vi=0,Hu=1,Gu=2,Wu=3,Ia=4,Xu=5,Da=6,La=7;var Fl=300,cr=301,lr=302,Na=303,Fa=304,ao=306,Vr=1e3,ti=1001,Jo=1002,pn=1003,qu=1004;var co=1005;var An=1006,Ua=1007;var zi=1008;var Zn=1009,Ul=1010,zl=1011,ns=1012,za=1013,Oi=1014,Kn=1015,hr=1016,Oa=1017,Ba=1018,is=1020,Ol=35902,Bl=35899,kl=1021,Vl=1022,zn=1023,Hr=1026,rs=1027,ka=1028,Va=1029,Ha=1030,Ga=1031;var Wa=1033,lo=33776,ho=33777,uo=33778,fo=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ka=36196,$a=37492,Ja=37496,ja=37808,Qa=37809,ec=37810,tc=37811,nc=37812,ic=37813,rc=37814,sc=37815,oc=37816,ac=37817,cc=37818,lc=37819,hc=37820,uc=37821,dc=36492,fc=36494,pc=36495,mc=36283,xc=36284,gc=36285,_c=36286;var Is=2300,jo=2301,Zo=2302,gl=2400,_l=2401,bl=2402;var Yu=3200,Zu=3201;var Hl=0,Ku=1,$n="",Zt="srgb",nr="srgb-linear",Ds="linear",pt="srgb";var ji=7680;var yl=519,$u=512,Ju=513,ju=514,Gl=515,Qu=516,ed=517,td=518,nd=519,vl=35044;var Wl="300 es",Wn=2e3,Ls=2001;function Xl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=Ns("canvas");return i.style.display="block",i}var Zh={},Gr=null;function ql(...i){let e="THREE."+i.shift();Gr?Gr("log",e,...i):console.log(e,...i)}function We(...i){let e="THREE."+i.shift();Gr?Gr("warn",e,...i):console.warn(e,...i)}function rt(...i){let e="THREE."+i.shift();Gr?Gr("error",e,...i):console.error(e,...i)}function Wr(...i){let e=i.join(" ");e in Zh||(Zh[e]=!0,We(...i))}function rd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,As=Math.PI/180,Xr=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Yl(i,e){return(i%e+e)%e}function dp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function fp(i,e,t){return i!==e?(t-i)/(e-i):0}function Rs(i,e,t){return(1-t)*i+t*e}function pp(i,e,t,n){return Rs(i,e,1-Math.exp(-t*n))}function mp(i,e=1){return e-Math.abs(Yl(i,e*2)-e)}function xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _p(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bp(i,e){return i+Math.random()*(e-i)}function yp(i){return i*(.5-Math.random())}function vp(i){i!==void 0&&(Kh=i);let e=Kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mp(i){return i*As}function Sp(i){return i*Xr}function Ep(i){return(i&i-1)===0&&i!==0}function Tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ap(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Br(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:As,RAD2DEG:Xr,generateUUID:ur,clamp:$e,euclideanModulo:Yl,mapLinear:dp,inverseLerp:fp,lerp:Rs,damp:pp,pingpong:mp,smoothstep:xp,smootherstep:gp,randInt:_p,randFloat:bp,randFloatSpread:yp,seededRandom:vp,degToRad:Mp,radToDeg:Sp,isPowerOfTwo:Ep,ceilPowerOfTwo:Tp,floorPowerOfTwo:wp,setQuaternionFromProperEuler:Ap,normalize:an,denormalize:Br},se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],g=s[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(u!==g||c!==f||l!==d||h!==m){let x=c*f+l*d+h*m+u*g;x<0&&(f=-f,d=-d,m=-m,g=-g,x=-x);let p=1-a;if(x<.9995){let b=Math.acos(x),_=Math.sin(b);p=Math.sin(p*b)/_,a=Math.sin(a*b)/_,c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+g*a}else{c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+g*a;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new P,$h=new mn,Je=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=r[0],x=r[3],p=r[6],b=r[1],_=r[4],y=r[7],w=r[2],E=r[5],C=r[8];return s[0]=o*g+a*b+c*w,s[3]=o*x+a*_+c*E,s[6]=o*p+a*y+c*C,s[1]=l*g+h*b+u*w,s[4]=l*x+h*_+u*E,s[7]=l*p+h*y+u*C,s[2]=f*g+d*b+m*w,s[5]=f*x+d*_+m*E,s[8]=f*p+d*y+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=t*u+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(r*l-h*n)*g,e[2]=(a*n-r*o)*g,e[3]=f*g,e[4]=(h*t-r*c)*g,e[5]=(r*s-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new Je,Jh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$n?Ds:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Wr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Wr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:e,whitePoint:n,transfer:Ds,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var ht=Rp();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,Qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Ns("canvas")),wr.width=e.width,wr.height=e.height;let r=wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Zc(r[o].image)):s.push(Zc(r[o]))}else s=Zc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Pp=0,Kc=new P,Vt=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,r=ti,s=An,o=zi,a=zn,c=Zn,l=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ur(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vr:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vr:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Fl;Vt.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,w=(p+1)/2,E=(h+f)/4,C=(u+g)/4,D=(m+x)/4;return _>y&&_>w?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=E/n,s=C/n):y>w?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=E/r,s=D/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=C/s,r=D/s),this.set(n,r,s,t),this}let b=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(x-m)/b,this.y=(u-g)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Vt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ut=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),Ao.subVectors(this.max,ys),Ar.subVectors(e.a,ys),Rr.subVectors(e.b,ys),Cr.subVectors(e.c,ys),Si.subVectors(Rr,Ar),Ei.subVectors(Cr,Rr),Zi.subVectors(Ar,Cr);let t=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Zi.z,Zi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Zi.z,0,-Zi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Zi.y,Zi.x,0];return!$c(t,Ar,Rr,Cr,Ao)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,Ar,Rr,Cr,Ao))?!1:(Ro.crossVectors(Si,Ei),t=[Ro.x,Ro.y,Ro.z],$c(t,Ar,Rr,Cr,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,wo=new Ut,Ar=new P,Rr=new P,Cr=new P,Si=new P,Ei=new P,Zi=new P,ys=new P,Ao=new P,Ro=new P,Ki=new P;function $c(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ki.fromArray(i,s);let a=r.x*Math.abs(Ki.x)+r.y*Math.abs(Ki.y)+r.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ip=new Ut,vs=new P,Jc=new P,ri=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ip.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Jc)),this.expandByPoint(vs.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=new P,jc=new P,Co=new P,Ti=new P,Qc=new P,Po=new P,el=new P,Ii=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){jc.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(jc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Co),a=Ti.dot(this.direction),c=-Ti.dot(Co),l=Ti.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(jc).addScaledVector(Co,f),d}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),r=di.dot(di)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,r,s){Qc.subVectors(t,e),Po.subVectors(n,e),el.crossVectors(Qc,Po);let o=this.direction.dot(el),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(Po.crossVectors(Ti,Po));if(c<0)return null;let l=a*this.direction.dot(Qc.cross(Ti));if(l<0||c+l>o)return null;let h=-a*Ti.dot(el);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,g,x)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,g,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,g=l*u;t[0]=f+g*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,g=l*u;t[0]=f-g*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,g=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+g,t[1]=c*u,t[5]=g*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,g=a*l;t[0]=c*h,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+g,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Lp)}lookAt(e,t,n){let r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),wi.crossVectors(n,Tn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),wi.crossVectors(n,Tn)),wi.normalize(),Io.crossVectors(Tn,wi),r[0]=wi.x,r[4]=Io.x,r[8]=Tn.x,r[1]=wi.y,r[5]=Io.y,r[9]=Tn.y,r[2]=wi.z,r[6]=Io.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],b=n[3],_=n[7],y=n[11],w=n[15],E=r[0],C=r[4],D=r[8],S=r[12],M=r[1],I=r[5],N=r[9],k=r[13],V=r[2],q=r[6],K=r[10],re=r[14],Z=r[3],ce=r[7],ue=r[11],Ee=r[15];return s[0]=o*E+a*M+c*V+l*Z,s[4]=o*C+a*I+c*q+l*ce,s[8]=o*D+a*N+c*K+l*ue,s[12]=o*S+a*k+c*re+l*Ee,s[1]=h*E+u*M+f*V+d*Z,s[5]=h*C+u*I+f*q+d*ce,s[9]=h*D+u*N+f*K+d*ue,s[13]=h*S+u*k+f*re+d*Ee,s[2]=m*E+g*M+x*V+p*Z,s[6]=m*C+g*I+x*q+p*ce,s[10]=m*D+g*N+x*K+p*ue,s[14]=m*S+g*k+x*re+p*Ee,s[3]=b*E+_*M+y*V+w*Z,s[7]=b*C+_*I+y*q+w*ce,s[11]=b*D+_*N+y*K+w*ue,s[15]=b*S+_*k+y*re+w*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+g*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+x*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],b=u*x*l-g*f*l+g*c*d-a*x*d-u*c*p+a*f*p,_=m*f*l-h*x*l-m*c*d+o*x*d+h*c*p-o*f*p,y=h*g*l-m*u*l+m*a*d-o*g*d-h*a*p+o*u*p,w=m*u*c-h*g*c-m*a*f+o*g*f+h*a*x-o*u*x,E=t*b+n*_+r*y+s*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=b*C,e[1]=(g*f*s-u*x*s-g*r*d+n*x*d+u*r*p-n*f*p)*C,e[2]=(a*x*s-g*c*s+g*r*l-n*x*l-a*r*p+n*c*p)*C,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*C,e[4]=_*C,e[5]=(h*x*s-m*f*s+m*r*d-t*x*d-h*r*p+t*f*p)*C,e[6]=(m*c*s-o*x*s-m*r*l+t*x*l+o*r*p-t*c*p)*C,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*C,e[8]=y*C,e[9]=(m*u*s-h*g*s-m*n*d+t*g*d+h*n*p-t*u*p)*C,e[10]=(o*g*s-m*a*s+m*n*l-t*g*l-o*n*p+t*a*p)*C,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*C,e[12]=w*C,e[13]=(h*g*r-m*u*r+m*n*f-t*g*f-h*n*x+t*u*x)*C,e[14]=(m*a*r-o*g*r-m*n*c+t*g*c+o*n*x-t*a*x)*C,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,g=o*h,x=o*u,p=a*u,b=c*l,_=c*h,y=c*u,w=n.x,E=n.y,C=n.z;return r[0]=(1-(g+p))*w,r[1]=(d+y)*w,r[2]=(m-_)*w,r[3]=0,r[4]=(d-y)*E,r[5]=(1-(f+p))*E,r[6]=(x+b)*E,r[7]=0,r[8]=(m+_)*C,r[9]=(x-b)*C,r[10]=(1-(f+g))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Pr.set(r[0],r[1],r[2]).length(),o=Pr.set(r[4],r[5],r[6]).length(),a=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hn.copy(this);let l=1/s,h=1/o,u=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Wn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),m,g;if(c)m=s/(o-s),g=o*s/(o-s);else if(a===Wn)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ls)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Wn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),m,g;if(c)m=1/(o-s),g=o/(o-s);else if(a===Wn)m=-2/(o-s),g=-(o+s)/(o-s);else if(a===Ls)m=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pr=new P,Hn=new it,Dp=new P(0,0,0),Lp=new P(1,1,1),wi=new P,Io=new P,Tn=new P,Qh=new it,eu=new mn,qn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,tu=new P,Ir=new mn,fi=new it,Do=new P,Ms=new P,Fp=new P,Up=new mn,nu=new P(1,0,0),iu=new P(0,1,0),ru=new P(0,0,1),su={type:"added"},zp={type:"removed"},Dr={type:"childadded",child:null},tl={type:"childremoved",child:null},en=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new qn,n=new mn,r=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new Je}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(ru,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ms,Do,this.up):fi.lookAt(Do,Ms,this.up),this.quaternion.setFromRotationMatrix(fi),r&&(fi.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(fi),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zp),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};en.DEFAULT_UP=new P(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new P,pi=new P,nl=new P,mi=new P,Lr=new P,Nr=new P,ou=new P,il=new P,rl=new P,sl=new P,ol=new Tt,al=new Tt,cl=new Tt,Ci=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Gn.subVectors(e,t),r.cross(Gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Gn.subVectors(r,t),pi.subVectors(n,t),nl.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(pi),c=Gn.dot(nl),l=pi.dot(pi),h=pi.dot(nl),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ol.setScalar(0),al.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),cl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ol,s.x),o.addScaledVector(al,s.y),o.addScaledVector(cl,s.z),o}static isFrontFacing(e,t,n,r){return Gn.subVectors(n,t),pi.subVectors(e,t),Gn.cross(pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Lr.subVectors(r,n),Nr.subVectors(s,n),il.subVectors(e,n);let c=Lr.dot(il),l=Nr.dot(il);if(c<=0&&l<=0)return t.copy(n);rl.subVectors(e,r);let h=Lr.dot(rl),u=Nr.dot(rl);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Lr,o);sl.subVectors(e,s);let d=Lr.dot(sl),m=Nr.dot(sl);if(m>=0&&d<=m)return t.copy(s);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Nr,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return ou.subVectors(s,r),a=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(ou,a);let p=1/(x+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=Yl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ll(o,s,e+1/3),this.g=ll(o,s,e),this.b=ll(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ht.workingToColorSpace(jt.copy(this),e),Math.round($e(jt.r*255,0,255))*65536+Math.round($e(jt.g*255,0,255))*256+Math.round($e(jt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(jt.copy(this),t);let n=jt.r,r=jt.g,s=jt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Zt){ht.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,r=jt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Lo);let n=Rs(Ai.h,Lo.h,t),r=Rs(Ai.s,Lo.s,t),s=Rs(Ai.l,Lo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ye;Ye.NAMES=sd;var Op=0,gi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=er,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=$o,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_i=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new P,No=new se,Bp=0,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Br(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Br(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Br(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Br(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}};var zs=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Os=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kp=0,Nn=new it,hl=new en,Fr=new P,wn=new Ut,Ss=new Ut,Xt=new P,wt=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xl(e)?Os:zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(wn.min,Ss.min),wn.expandByPoint(Xt),Xt.addVectors(wn.max,Ss.max),wn.expandByPoint(Xt)):(wn.expandByPoint(Ss.min),wn.expandByPoint(Ss.max))}wn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Xt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(e,l),Xt.add(Fr)),r=Math.max(r,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new P,c[D]=new P;let l=new P,h=new P,u=new P,f=new se,d=new se,m=new se,g=new P,x=new P;function p(D,S,M){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,D),d.fromBufferAttribute(s,S),m.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[D].add(g),a[S].add(g),a[M].add(g),c[D].add(x),c[S].add(x),c[M].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,S=b.length;D<S;++D){let M=b[D],I=M.start,N=M.count;for(let k=I,V=I+N;k<V;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new P,y=new P,w=new P,E=new P;function C(D){w.fromBufferAttribute(r,D),E.copy(w);let S=a[D];_.copy(S),_.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(E,S);let I=y.dot(c[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,I)}for(let D=0,S=b.length;D<S;++D){let M=b[D],I=M.start,N=M.count;for(let k=I,V=I+N;k<V;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new P,s=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new qt(f,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new it,$i=new Ii,Fo=new ri,cu=new P,Uo=new P,zo=new P,Oo=new P,ul=new P,Bo=new P,lu=new P,ko=new P,vt=class extends en{constructor(e=new wt,t=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(ul.fromBufferAttribute(u,e),o?Bo.addScaledVector(ul,h):Bo.addScaledVector(ul.sub(t),h))}t.add(Bo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),$i.copy(e.ray).recast(e.near),!(Fo.containsPoint($i.origin)===!1&&($i.intersectSphere(Fo,cu)===null||$i.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(au.copy(s).invert(),$i.copy(e.ray).applyMatrix4(au),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],b=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=b,w=_;y<w;y+=3){let E=a.getX(y),C=a.getX(y+1),D=a.getX(y+2);r=Vo(this,p,e,n,l,h,u,E,C,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let b=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);r=Vo(this,o,e,n,l,h,u,b,_,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],b=Math.max(x.start,d.start),_=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let y=b,w=_;y<w;y+=3){let E=y,C=y+1,D=y+2;r=Vo(this,p,e,n,l,h,u,E,C,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let b=x,_=x+1,y=x+2;r=Vo(this,o,e,n,l,h,u,b,_,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Vp(i,e,t,n,r,s,o,a){let c;if(e.side===Kt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Xn,a),c===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ko);return l<t.near||l>t.far?null:{distance:l,point:ko.clone(),object:i}}function Vo(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Uo),i.getVertexPosition(c,zo),i.getVertexPosition(l,Oo);let h=Vp(i,e,t,n,Uo,zo,Oo,lu);if(h){let u=new P;Ci.getBarycoord(lu,Uo,zo,Oo,u),r&&(h.uv=Ci.getInterpolatedAttribute(r,a,c,l,u,new se)),s&&(h.uv1=Ci.getInterpolatedAttribute(s,a,c,l,u,new se)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};Ci.getNormal(Uo,zo,Oo,f.normal),h.face=f,h.barycoord=u}return h}var Yn=class i extends wt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function m(g,x,p,b,_,y,w,E,C,D,S){let M=y/C,I=w/D,N=y/2,k=w/2,V=E/2,q=C+1,K=D+1,re=0,Z=0,ce=new P;for(let ue=0;ue<K;ue++){let Ee=ue*I-k;for(let Ze=0;Ze<q;Ze++){let et=Ze*M-N;ce[g]=et*b,ce[x]=Ee*_,ce[p]=V,l.push(ce.x,ce.y,ce.z),ce[g]=0,ce[x]=0,ce[p]=E>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ze/C),u.push(1-ue/D),re+=1}}for(let ue=0;ue<D;ue++)for(let Ee=0;Ee<C;Ee++){let Ze=f+Ee+q*ue,et=f+Ee+q*(ue+1),tt=f+(Ee+1)+q*(ue+1),lt=f+(Ee+1)+q*ue;c.push(Ze,et,lt),c.push(et,tt,lt),Z+=6}a.addGroup(d,Z,S),d+=Z,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let r in n)e[r]=n[r]}return e}function Hp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var od={clone:dr,merge:tn},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bs=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new P,hu=new se,uu=new se,Qt=class extends Bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,hu,uu),t.subVectors(uu,hu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(As*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,zr=1,na=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qt(Ur,zr,e,t);r.layers=this.layers,this.add(r);let s=new Qt(Ur,zr,e,t);s.layers=this.layers,this.add(s);let o=new Qt(Ur,zr,e,t);o.layers=this.layers,this.add(o);let a=new Qt(Ur,zr,e,t);a.layers=this.layers,this.add(a);let c=new Qt(Ur,zr,e,t);c.layers=this.layers,this.add(c);let l=new Qt(Ur,zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ks=class extends Vt{constructor(e=[],t=cr,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ia=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ks(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yn(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:oi});s.uniforms.tEquirect.value=t;let o=new vt(r,s),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=An),new na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Un=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ir=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vs=class extends Vt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=pn,h=pn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zr=class extends qt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new it,du=new it,Ho=[],fu=new Ut,qp=new it,Es=new vt,Ts=new ri,bi=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,qp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ut),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),fu.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Ts.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Or),du.multiplyMatrices(n,Or),Es.matrixWorld=du,Es.raycast(e,Ho);for(let o=0,a=Ho.length;o<a;o++){let c=Ho[o];c.instanceId=s,c.object=this,t.push(c)}Ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(r*this.count),r,this.count,ka,Kn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dl=new P,Yp=new P,Zp=new Je,Fn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dl.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zp.getNormalMatrix(e),r=this.coplanarPoint(dl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new ri,Kp=new se(.5,.5),Go=new P,Kr=class{constructor(e=new Fn,t=new Fn,n=new Fn,r=new Fn,s=new Fn,o=new Fn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],b=s[12],_=s[13],y=s[14],w=s[15];if(r[0].setComponents(l-o,d-h,p-m,w-b).normalize(),r[1].setComponents(l+o,d+h,p+m,w+b).normalize(),r[2].setComponents(l+a,d+u,p+g,w+_).normalize(),r[3].setComponents(l-a,d-u,p-g,w-_).normalize(),n)r[4].setComponents(c,f,x,y).normalize(),r[5].setComponents(l-c,d-f,p-x,w-y).normalize();else if(r[4].setComponents(l-c,d-f,p-x,w-y).normalize(),t===Wn)r[5].setComponents(l+c,d+f,p+x,w+y).normalize();else if(t===Ls)r[5].setComponents(c,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=Kp.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Go.x=r.normal.x>0?e.max.x:e.min.x,Go.y=r.normal.y>0?e.max.y:e.min.y,Go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends Vt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class extends Vt{constructor(e,t,n=Oi,r,s,o,a=pn,c=pn,l,h=Hr,u=1){if(h!==Hr&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ws=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gn=class i extends wt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,g=[],x=n/2,p=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function b(){let y=new P,w=new P,E=0,C=(t-e)/n;for(let D=0;D<=s;D++){let S=[],M=D/s,I=M*(t-e)+e;for(let N=0;N<=r;N++){let k=N/r,V=k*c+a,q=Math.sin(V),K=Math.cos(V);w.x=I*q,w.y=-M*n+x,w.z=I*K,u.push(w.x,w.y,w.z),y.set(q,C,K).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-M),S.push(m++)}g.push(S)}for(let D=0;D<r;D++)for(let S=0;S<s;S++){let M=g[S][D],I=g[S+1][D],N=g[S+1][D+1],k=g[S][D+1];(e>0||S!==0)&&(h.push(M,I,k),E+=3),(t>0||S!==s-1)&&(h.push(I,N,k),E+=3)}l.addGroup(p,E,0),p+=E}function _(y){let w=m,E=new se,C=new P,D=0,S=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,x*M,0),f.push(0,M,0),d.push(.5,.5),m++;let I=m;for(let N=0;N<=r;N++){let V=N/r*c+a,q=Math.cos(V),K=Math.sin(V);C.x=S*K,C.y=x*M,C.z=S*q,u.push(C.x,C.y,C.z),f.push(0,M,0),E.x=q*.5+.5,E.y=K*.5*M+.5,d.push(E.x,E.y),m++}for(let N=0;N<r;N++){let k=w+N,V=I+N;y===!0?h.push(V,V+1,k):h.push(V+1,V,k),D+=3}l.addGroup(p,D,y===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rr=class i extends gn{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends wt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new P,y=new P,w=new P;for(let E=0;E<t.length;E+=3)d(t[E+0],_),d(t[E+1],y),d(t[E+2],w),c(_,y,w,b)}function c(b,_,y,w){let E=w+1,C=[];for(let D=0;D<=E;D++){C[D]=[];let S=b.clone().lerp(y,D/E),M=_.clone().lerp(y,D/E),I=E-D;for(let N=0;N<=I;N++)N===0&&D===E?C[D][N]=S:C[D][N]=S.clone().lerp(M,N/I)}for(let D=0;D<E;D++)for(let S=0;S<2*(E-D)-1;S++){let M=Math.floor(S/2);S%2===0?(f(C[D][M+1]),f(C[D+1][M]),f(C[D][M])):(f(C[D][M+1]),f(C[D+1][M+1]),f(C[D+1][M]))}}function l(b){let _=new P;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(b),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let b=new P;for(let _=0;_<s.length;_+=3){b.x=s[_+0],b.y=s[_+1],b.z=s[_+2];let y=x(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;o.push(y,1-w)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let _=o[b+0],y=o[b+2],w=o[b+4],E=Math.max(_,y,w),C=Math.min(_,y,w);E>.9&&C<.1&&(_<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,_){let y=b*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let b=new P,_=new P,y=new P,w=new P,E=new se,C=new se,D=new se;for(let S=0,M=0;S<s.length;S+=9,M+=6){b.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),E.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),D.set(o[M+4],o[M+5]),w.copy(b).add(_).add(y).divideScalar(3);let I=x(w);g(E,M+0,b,I),g(C,M+2,_,I),g(D,M+4,y,I)}}function g(b,_,y,w){w<0&&b.x===1&&(o[_]=b.x-1),y.x===0&&y.z===0&&(o[_]=w/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new se:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,r=[],s=[],o=[],a=new P,c=new it;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($e(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos($e(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$r=class extends Rn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new se){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sa=class extends $r{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Wo=new P,fl=new Kl,pl=new Kl,ml=new Kl,oa=class extends Rn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new P){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Wo.subVectors(r[0],r[1]).add(r[0]),l=Wo);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Wo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),fl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,g,x),pl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,g,x),ml.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(fl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),pl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ml.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(fl.calc(c),pl.calc(c),ml.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function $p(i,e){let t=1-i;return t*t*e}function Jp(i,e){return 2*(1-i)*i*e}function jp(i,e){return i*i*e}function Cs(i,e,t,n){return $p(i,e)+Jp(i,t)+jp(i,n)}function Qp(i,e){let t=1-i;return t*t*t*e}function e0(i,e){let t=1-i;return 3*t*t*i*e}function t0(i,e){return 3*(1-i)*i*i*e}function n0(i,e){return i*i*i*e}function Ps(i,e,t,n,r){return Qp(i,e)+e0(i,t)+t0(i,n)+n0(i,r)}var Xs=class extends Rn{constructor(e=new se,t=new se,n=new se,r=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new se){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ps(e,r.x,s.x,o.x,a.x),Ps(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends Rn{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ps(e,r.x,s.x,o.x,a.x),Ps(e,r.y,s.y,o.y,a.y),Ps(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qs=class extends Rn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Rn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends Rn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Rn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y),Cs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(pu(a,c.x,l.x,h.x,u.x),pu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new se().fromArray(r))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:sa,CatmullRomCurve3:oa,CubicBezierCurve:Xs,CubicBezierCurve3:aa,EllipseCurve:$r,LineCurve:qs,LineCurve3:ca,QuadraticBezierCurve:Ys,QuadraticBezierCurve3:la,SplineCurve:Zs}),ha=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ml[r.type]().fromJSON(r))}return this}},Ks=class extends ha{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qs(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ys(this.currentPoint.clone(),new se(e,t),new se(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Xs(this.currentPoint.clone(),new se(e,t),new se(n,r),new se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new $r(e,t,n,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jr=class extends Ks{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ks().fromJSON(r))}return this}};function i0(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=ad(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=c0(i,e,s,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<r;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return $s(s,o,t,a,c,l,0),o}function ad(i,e,t,n,r){let s;if(r===b0(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=mu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=mu(o/n|0,i[o],i[o+1],s);return s&&jr(s,s.next)&&(js(s),s=s.next),s}function sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(jr(t,t.next)||Ct(t.prev,t,t.next)===0)){if(js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(i,e,t,n,r,s,o){if(!i)return;!o&&s&&f0(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?s0(i,n,r,s):r0(i)){e.push(c.i,i.i,l.i),js(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=o0(sr(i),e),$s(i,e,t,n,r,s,2)):o===2&&a0(i,e,t,n,r,s):$s(sr(i),e,t,n,r,s,1);break}}}function r0(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ws(r,a,s,c,o,l,m.x,m.y)&&Ct(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function s0(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ct(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),g=Math.max(a,c,l),x=Math.max(h,u,f),p=Sl(d,m,e,t,n),b=Sl(g,x,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=b;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==r&&_!==o&&ws(a,h,c,u,l,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==r&&y!==o&&ws(a,h,c,u,l,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==r&&_!==o&&ws(a,h,c,u,l,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==r&&y!==o&&ws(a,h,c,u,l,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function o0(i,e){let t=i;do{let n=t.prev,r=t.next.next;!jr(n,r)&&ld(n,t,t.next,r)&&Js(n,r)&&Js(r,n)&&(e.push(n.i,t.i,r.i),js(t),js(t.next),t=i=r),t=t.next}while(t!==i);return sr(t)}function a0(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x0(o,a)){let c=hd(o,a);o=sr(o,o.next),c=sr(c,c.next),$s(o,e,t,n,r,s,0),$s(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function c0(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=ad(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(m0(l))}r.sort(l0);for(let s=0;s<r.length;s++)t=h0(r[s],t);return t}function l0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function h0(i,e){let t=u0(i,e);if(!t)return e;let n=hd(t,i);return sr(n,n.next),sr(t,t.next)}function u0(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(jr(i,t))return t;do{if(jr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&cd(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Js(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&d0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function d0(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function f0(i,e,t,n){let r=i;do r.z===0&&(r.z=Sl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,p0(r)}function p0(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Sl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function m0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cd(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ws(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&cd(i,e,t,n,r,s,o,a)}function x0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!g0(i,e)&&(Js(i,e)&&Js(e,i)&&_0(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||jr(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function jr(i,e){return i.x===e.x&&i.y===e.y}function ld(i,e,t,n){let r=qo(Ct(i,e,t)),s=qo(Ct(i,e,n)),o=qo(Ct(t,n,i)),a=qo(Ct(t,n,e));return!!(r!==s&&o!==a||r===0&&Xo(i,t,e)||s===0&&Xo(i,n,e)||o===0&&Xo(t,i,n)||a===0&&Xo(t,e,n))}function Xo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qo(i){return i>0?1:i<0?-1:0}function g0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ld(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Js(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function _0(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hd(i,e){let t=El(i.i,i.x,i.y),n=El(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function mu(i,e,t,n){let r=El(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function El(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b0(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Tl=class{static triangulate(e,t,n=2){return i0(e,t,n)}},Qi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];xu(e),gu(n,e);let o=e.length;t.forEach(xu);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,gu(n,t[c]);let a=Tl.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function xu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qs=class i extends wt{constructor(e=new Jr([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:y0,_,y=!1,w,E,C,D;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,w=p.computeFrenetFrames(h,!1),E=new P,C=new P,D=new P),f||(x=0,d=0,m=0,g=0);let S=a.extractPoints(l),M=S.shape,I=S.holes;if(!Qi.isClockWise(M)){M=M.reverse();for(let Q=0,A=I.length;Q<A;Q++){let $=I[Q];Qi.isClockWise($)&&(I[Q]=$.reverse())}}function k(Q){let $=10000000000000001e-36,oe=Q[0];for(let le=1;le<=Q.length;le++){let ie=le%Q.length,Te=Q[ie],me=Te.x-oe.x,ye=Te.y-oe.y,R=me*me+ye*ye,v=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(oe.x),Math.abs(oe.y)),O=$*v*v;if(R<=O){Q.splice(ie,1),le--;continue}oe=Te}}k(M),I.forEach(k);let V=I.length,q=M;for(let Q=0;Q<V;Q++){let A=I[Q];M=M.concat(A)}function K(Q,A,$){return A||rt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(A,$)}let re=M.length;function Z(Q,A,$){let oe,le,ie,Te=Q.x-A.x,me=Q.y-A.y,ye=$.x-Q.x,R=$.y-Q.y,v=Te*Te+me*me,O=Te*R-me*ye;if(Math.abs(O)>Number.EPSILON){let Y=Math.sqrt(v),j=Math.sqrt(ye*ye+R*R),W=A.x-me/Y,Ce=A.y+Te/Y,xe=$.x-R/j,Le=$.y+ye/j,Re=((xe-W)*R-(Le-Ce)*ye)/(Te*R-me*ye);oe=W+Te*Re-Q.x,le=Ce+me*Re-Q.y;let ne=oe*oe+le*le;if(ne<=2)return new se(oe,le);ie=Math.sqrt(ne/2)}else{let Y=!1;Te>Number.EPSILON?ye>Number.EPSILON&&(Y=!0):Te<-Number.EPSILON?ye<-Number.EPSILON&&(Y=!0):Math.sign(me)===Math.sign(R)&&(Y=!0),Y?(oe=-me,le=Te,ie=Math.sqrt(v)):(oe=Te,le=me,ie=Math.sqrt(v/2))}return new se(oe/ie,le/ie)}let ce=[];for(let Q=0,A=q.length,$=A-1,oe=Q+1;Q<A;Q++,$++,oe++)$===A&&($=0),oe===A&&(oe=0),ce[Q]=Z(q[Q],q[$],q[oe]);let ue=[],Ee,Ze=ce.concat();for(let Q=0,A=V;Q<A;Q++){let $=I[Q];Ee=[];for(let oe=0,le=$.length,ie=le-1,Te=oe+1;oe<le;oe++,ie++,Te++)ie===le&&(ie=0),Te===le&&(Te=0),Ee[oe]=Z($[oe],$[ie],$[Te]);ue.push(Ee),Ze=Ze.concat(Ee)}let et;if(x===0)et=Qi.triangulateShape(q,I);else{let Q=[],A=[];for(let $=0;$<x;$++){let oe=$/x,le=d*Math.cos(oe*Math.PI/2),ie=m*Math.sin(oe*Math.PI/2)+g;for(let Te=0,me=q.length;Te<me;Te++){let ye=K(q[Te],ce[Te],ie);De(ye.x,ye.y,-le),oe===0&&Q.push(ye)}for(let Te=0,me=V;Te<me;Te++){let ye=I[Te];Ee=ue[Te];let R=[];for(let v=0,O=ye.length;v<O;v++){let Y=K(ye[v],Ee[v],ie);De(Y.x,Y.y,-le),oe===0&&R.push(Y)}oe===0&&A.push(R)}}et=Qi.triangulateShape(Q,A)}let tt=et.length,lt=m+g;for(let Q=0;Q<re;Q++){let A=f?K(M[Q],Ze[Q],lt):M[Q];y?(C.copy(w.normals[0]).multiplyScalar(A.x),E.copy(w.binormals[0]).multiplyScalar(A.y),D.copy(_[0]).add(C).add(E),De(D.x,D.y,D.z)):De(A.x,A.y,0)}for(let Q=1;Q<=h;Q++)for(let A=0;A<re;A++){let $=f?K(M[A],Ze[A],lt):M[A];y?(C.copy(w.normals[Q]).multiplyScalar($.x),E.copy(w.binormals[Q]).multiplyScalar($.y),D.copy(_[Q]).add(C).add(E),De(D.x,D.y,D.z)):De($.x,$.y,u/h*Q)}for(let Q=x-1;Q>=0;Q--){let A=Q/x,$=d*Math.cos(A*Math.PI/2),oe=m*Math.sin(A*Math.PI/2)+g;for(let le=0,ie=q.length;le<ie;le++){let Te=K(q[le],ce[le],oe);De(Te.x,Te.y,u+$)}for(let le=0,ie=I.length;le<ie;le++){let Te=I[le];Ee=ue[le];for(let me=0,ye=Te.length;me<ye;me++){let R=K(Te[me],Ee[me],oe);y?De(R.x,R.y+_[h-1].y,_[h-1].x+$):De(R.x,R.y,u+$)}}}J(),te();function J(){let Q=r.length/3;if(f){let A=0,$=re*A;for(let oe=0;oe<tt;oe++){let le=et[oe];we(le[2]+$,le[1]+$,le[0]+$)}A=h+x*2,$=re*A;for(let oe=0;oe<tt;oe++){let le=et[oe];we(le[0]+$,le[1]+$,le[2]+$)}}else{for(let A=0;A<tt;A++){let $=et[A];we($[2],$[1],$[0])}for(let A=0;A<tt;A++){let $=et[A];we($[0]+re*h,$[1]+re*h,$[2]+re*h)}}n.addGroup(Q,r.length/3-Q,0)}function te(){let Q=r.length/3,A=0;Se(q,A),A+=q.length;for(let $=0,oe=I.length;$<oe;$++){let le=I[$];Se(le,A),A+=le.length}n.addGroup(Q,r.length/3-Q,1)}function Se(Q,A){let $=Q.length;for(;--$>=0;){let oe=$,le=$-1;le<0&&(le=Q.length-1);for(let ie=0,Te=h+x*2;ie<Te;ie++){let me=re*ie,ye=re*(ie+1),R=A+oe+me,v=A+le+me,O=A+le+ye,Y=A+oe+ye;Ke(R,v,O,Y)}}}function De(Q,A,$){c.push(Q),c.push(A),c.push($)}function we(Q,A,$){ft(Q),ft(A),ft($);let oe=r.length/3,le=b.generateTopUV(n,r,oe-3,oe-2,oe-1);Oe(le[0]),Oe(le[1]),Oe(le[2])}function Ke(Q,A,$,oe){ft(Q),ft(A),ft(oe),ft(A),ft($),ft(oe);let le=r.length/3,ie=b.generateSideWallUV(n,r,le-6,le-3,le-2,le-1);Oe(ie[0]),Oe(ie[1]),Oe(ie[3]),Oe(ie[1]),Oe(ie[2]),Oe(ie[3])}function ft(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function Oe(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return v0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ml[r.type]().fromJSON(r)),new i(n,e.options)}},y0={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new se(s,o),new se(a,c),new se(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],g=e[s*3],x=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new se(o,1-c),new se(l,1-u),new se(f,1-m),new se(g,1-p)]:[new se(a,1-c),new se(h,1-u),new se(d,1-m),new se(x,1-p)]}};function v0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qr=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},eo=class i extends wt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=$e(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new P,f=new se,d=new P,m=new P,g=new P,x=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:x=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(m)}for(let b=0;b<=t;b++){let _=n+b*h*r,y=Math.sin(_),w=Math.cos(_);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*w,o.push(u.x,u.y,u.z),f.x=b/t,f.y=E/(e.length-1),a.push(f.x,f.y);let C=c[3*E+0]*y,D=c[3*E+1],S=c[3*E+0]*w;l.push(C,D,S)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let y=_+b*e.length,w=y,E=y+e.length,C=y+e.length+1,D=y+1;s.push(w,E,D),s.push(C,D,E)}this.setIndex(s),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Di=class i extends wt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let b=p*f-o;for(let _=0;_<l;_++){let y=_*u-s;m.push(y,-b,0),g.push(0,0,1),x.push(_/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let _=b+l*p,y=b+l*(p+1),w=b+1+l*(p+1),E=b+1+l*p;d.push(_,y,E),d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yi=class i extends wt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,f=new P,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let b=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(r+E*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(r+E*s)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(E+y,1-_),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],y=h[p][b],w=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&d.push(_,y,E),(p!==n-1||c<Math.PI)&&d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var to=class extends gi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ye(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var es=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},no=class extends es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ua=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},da=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function M0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fa=class extends or{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case _l:s=e,a=2*t-n;break;case bl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _l:o=e,c=2*n-t;break;case bl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,b=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,_=(-1-d)*x+(1.5+d)*g+.5*m,y=d*x-d*g;for(let w=0;w!==a;++w)s[w]=p*o[h+w]+b*o[l+w]+_*o[c+w]+y*o[u+w];return s}},pa=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},ma=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case jo:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){rt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&M0(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Zo,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[f+m]||g!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=jo;var Li=class extends Cn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Is;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};xa.prototype.ValueTypeName="color";var ga=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};ga.prototype.ValueTypeName="number";var _a=class extends or{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)mn.slerpFlat(s,0,o,l-a,o,l,c);return s}},io=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Is;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Cn{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="vector";var ya=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new ya,va=class{constructor(e){this.manager=e!==void 0?e:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},so=class extends ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xl=new it,_u=new P,bu=new P,wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ar=class extends Bs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Al=class extends wl{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ma=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $l="\\[\\]\\.:\\/",S0=new RegExp("["+$l+"]","g"),Jl="[^"+$l+"]",E0="[^"+$l.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Jl),w0=/(WCOD+)?/.source.replace("WCOD",E0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),C0=new RegExp("^"+T0+w0+A0+R0+"$"),P0=["material","materials","bones","map"],Rl=class{constructor(e,t,n){let r=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);P0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Rl;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);var Pn=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var oo=class extends ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){We("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function jl(i,e,t,n){let r=I0(n);switch(t){case kl:return i*e;case ka:return i*e/r.components*r.byteLength;case Va:return i*e/r.components*r.byteLength;case Ha:return i*e*2/r.components*r.byteLength;case Ga:return i*e*2/r.components*r.byteLength;case Vl:return i*e*3/r.components*r.byteLength;case zn:return i*e*4/r.components*r.byteLength;case Wa:return i*e*4/r.components*r.byteLength;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(e,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(e,8)/2;case Ka:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case fc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(i){switch(i){case Zn:case Ul:return{byteLength:1,components:1};case ns:case zl:case hr:return{byteLength:2,components:1};case Oa:case Ba:return{byteLength:2,components:4};case Oi:case za:case Kn:return{byteLength:4,components:1};case Ol:case Bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Nd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function O0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,cm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,lm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,zm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Om=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Sx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,sg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,og=`#define PHONG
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
}`,ag=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cg=`#define STANDARD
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
}`,lg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dg=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:B0,alphahash_pars_fragment:k0,alphamap_fragment:V0,alphamap_pars_fragment:H0,alphatest_fragment:G0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:K0,beginnormal_vertex:$0,bsdfs:J0,iridescence_fragment:j0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:em,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:rm,color_pars_fragment:sm,color_pars_vertex:om,color_vertex:am,common:cm,cube_uv_reflection_fragment:lm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:xm,envmap_fragment:gm,envmap_common_pars_fragment:_m,envmap_pars_fragment:bm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Im,envmap_vertex:vm,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:Em,fog_pars_fragment:Tm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Am,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Cm,lights_pars_begin:Pm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Nm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Um,lights_physical_pars_fragment:zm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:km,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:$m,morphinstance_vertex:Jm,morphcolor_vertex:jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:ex,morphtarget_vertex:tx,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:rx,normal_pars_vertex:sx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:cx,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:xx,dithering_pars_fragment:gx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:vx,shadowmap_vertex:Mx,shadowmask_pars_fragment:Sx,skinbase_vertex:Ex,skinning_pars_vertex:Tx,skinning_vertex:wx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Px,tonemapping_pars_fragment:Ix,transmission_fragment:Dx,transmission_pars_fragment:Lx,uv_pars_fragment:Nx,uv_pars_vertex:Fx,uv_vertex:Ux,worldpos_vertex:zx,background_vert:Ox,background_frag:Bx,backgroundCube_vert:kx,backgroundCube_frag:Vx,cube_vert:Hx,cube_frag:Gx,depth_vert:Wx,depth_frag:Xx,distanceRGBA_vert:qx,distanceRGBA_frag:Yx,equirect_vert:Zx,equirect_frag:Kx,linedashed_vert:$x,linedashed_frag:Jx,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:eg,meshlambert_frag:tg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:rg,meshnormal_frag:sg,meshphong_vert:og,meshphong_frag:ag,meshphysical_vert:cg,meshphysical_frag:lg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:dg,points_frag:fg,shadow_vert:pg,shadow_frag:mg,sprite_vert:xg,sprite_frag:gg},be={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ai={basic:{uniforms:tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:tn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:tn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:tn([be.points,be.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:tn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:tn([be.common,be.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:tn([be.sprite,be.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:tn([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:tn([be.lights,be.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ai.physical={uniforms:tn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var bc={r:0,b:0,g:0},fr=new qn,_g=new it;function bg(i,e,t,n,r,s,o){let a=new Ye(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function g(_){let y=!1,w=m(_);w===null?p(a,c):w&&w.isColor&&(p(w,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===ao)?(h===void 0&&(h=new vt(new Yn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:dr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),fr.copy(y.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(fr)),h.material.toneMapped=ht.getTransfer(w.colorSpace)!==pt,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new vt(new Di(2,2),new xn({name:"BackgroundMaterial",uniforms:dr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ht.getTransfer(w.colorSpace)!==pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(bc,Zl(i)),n.buffers.color.setClear(bc.r,bc.g,bc.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:g,addToRenderList:x,dispose:b}}function yg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(M,I,N,k,V){let q=!1,K=u(k,N,I);s!==K&&(s=K,l(s.object)),q=d(M,k,N,V),q&&m(M,k,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(M,I,N,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,N){let k=N.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let q=V[I.id];q===void 0&&(q={},V[I.id]=q);let K=q[k];return K===void 0&&(K=f(c()),q[k]=K),K}function f(M){let I=[],N=[],k=[];for(let V=0;V<t;V++)I[V]=0,N[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,I,N,k){let V=s.attributes,q=I.attributes,K=0,re=N.getAttributes();for(let Z in re)if(re[Z].location>=0){let ue=V[Z],Ee=q[Z];if(Ee===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),ue===void 0||ue.attribute!==Ee||Ee&&ue.data!==Ee.data)return!0;K++}return s.attributesNum!==K||s.index!==k}function m(M,I,N,k){let V={},q=I.attributes,K=0,re=N.getAttributes();for(let Z in re)if(re[Z].location>=0){let ue=q[Z];ue===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let Ee={};Ee.attribute=ue,ue&&ue.data&&(Ee.data=ue.data),V[Z]=Ee,K++}s.attributes=V,s.attributesNum=K,s.index=k}function g(){let M=s.newAttributes;for(let I=0,N=M.length;I<N;I++)M[I]=0}function x(M){p(M,0)}function p(M,I){let N=s.newAttributes,k=s.enabledAttributes,V=s.attributeDivisors;N[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),V[M]!==I&&(i.vertexAttribDivisor(M,I),V[M]=I)}function b(){let M=s.newAttributes,I=s.enabledAttributes;for(let N=0,k=I.length;N<k;N++)I[N]!==M[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function _(M,I,N,k,V,q,K){K===!0?i.vertexAttribIPointer(M,I,N,V,q):i.vertexAttribPointer(M,I,N,k,V,q)}function y(M,I,N,k){g();let V=k.attributes,q=N.getAttributes(),K=I.defaultAttributeValues;for(let re in q){let Z=q[re];if(Z.location>=0){let ce=V[re];if(ce===void 0&&(re==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),re==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ce!==void 0){let ue=ce.normalized,Ee=ce.itemSize,Ze=e.get(ce);if(Ze===void 0)continue;let et=Ze.buffer,tt=Ze.type,lt=Ze.bytesPerElement,J=tt===i.INT||tt===i.UNSIGNED_INT||ce.gpuType===za;if(ce.isInterleavedBufferAttribute){let te=ce.data,Se=te.stride,De=ce.offset;if(te.isInstancedInterleavedBuffer){for(let we=0;we<Z.locationSize;we++)p(Z.location+we,te.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let we=0;we<Z.locationSize;we++)x(Z.location+we);i.bindBuffer(i.ARRAY_BUFFER,et);for(let we=0;we<Z.locationSize;we++)_(Z.location+we,Ee/Z.locationSize,tt,ue,Se*lt,(De+Ee/Z.locationSize*we)*lt,J)}else{if(ce.isInstancedBufferAttribute){for(let te=0;te<Z.locationSize;te++)p(Z.location+te,ce.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let te=0;te<Z.locationSize;te++)x(Z.location+te);i.bindBuffer(i.ARRAY_BUFFER,et);for(let te=0;te<Z.locationSize;te++)_(Z.location+te,Ee/Z.locationSize,tt,ue,Ee*lt,Ee/Z.locationSize*te*lt,J)}}else if(K!==void 0){let ue=K[re];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Z.location,ue);break;case 3:i.vertexAttrib3fv(Z.location,ue);break;case 4:i.vertexAttrib4fv(Z.location,ue);break;default:i.vertexAttrib1fv(Z.location,ue)}}}}b()}function w(){D();for(let M in n){let I=n[M];for(let N in I){let k=I[N];for(let V in k)h(k[V].object),delete k[V];delete I[N]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let N in I){let k=I[N];for(let V in k)h(k[V].object),delete k[V];delete I[N]}delete n[M.id]}function C(M){for(let I in n){let N=n[I];if(N[M.id]===void 0)continue;let k=N[M.id];for(let V in k)h(k[V].object),delete k[V];delete N[M.id]}}function D(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:x,disableUnusedAttributes:b}}function vg(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Kn&&!D)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(We("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function Sg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Fn,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!r||m===null||m.length===0||s&&!x)s?h(null):l();else{let b=s?0:n,_=b*4,y=p.clippingState||null;c.value=y,y=h(m,f,_,d);for(let w=0;w!==_;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=d+g*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,y=d;_!==g;++_,y+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function Eg(i){let e=new WeakMap;function t(o,a){return a===Na?o.mapping=cr:a===Fa&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Na||a===Fa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ia(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Bi=4,dd=[.125,.215,.35,.446,.526,.582],mr=20,Tg=256,po=new ar,fd=new Ye,Ql=null,eh=0,th=0,nh=!1,wg=new P,as=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=wg}=s;Ql=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,eh,th),this._renderer.xr.enabled=nh,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:hr,format:zn,colorSpace:nr,depthBuffer:!1},r=pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ag(s)),this._blurMaterial=Cg(s,e,t),this._ggxMaterial=Rg(s,e,t)}return r}_compileMaterial(e){let t=new vt(new wt,e);this._renderer.compile(t,po)}_sceneToCubeUV(e,t,n,r,s){let c=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(fd),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new Yn,new _i({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,x=g.material,p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(fd),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));let w=this._cubeSize;ss(r,y*w,_>2?w:0,w,w),u.setRenderTarget(r),p&&u.render(g,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===cr||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;ss(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,po)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:m}=this,g=this._sizeLods[n],x=3*g*(n>m-Bi?n-m+Bi:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,ss(s,x,p,3*g,2*g),r.setRenderTarget(s),r.render(a,po),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-n,ss(e,x,p,3*g,2*g),r.setRenderTarget(e),r.render(a,po)}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[r];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*mr-1),g=s/m,x=isFinite(s)?1+Math.floor(h*g):mr;x>mr&&We(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${mr}`);let p=[],b=0;for(let C=0;C<mr;++C){let D=C/g,S=Math.exp(-D*D/2);p.push(S),C===0?b+=S:C<x&&(b+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let y=this._sizeLods[r],w=3*y*(r>_-Bi?r-_+Bi:0),E=4*(this._cubeSize-y);ss(t,w,E,3*y,2*y),c.setRenderTarget(t),c.render(u,po)}};function Ag(i){let e=[],t=[],n=[],r=i,s=i-Bi+1+dd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Bi?c=dd[o-i+Bi-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,b=new Float32Array(g*m*d),_=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let E=0;E<d;E++){let C=E%3*2/3-1,D=E>2?0:-1,S=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];b.set(S,g*m*E),_.set(f,x*m*E);let M=[E,E,E,E,E,E];y.set(M,p*m*E)}let w=new wt;w.setAttribute("position",new qt(b,g)),w.setAttribute("uv",new qt(_,x)),w.setAttribute("faceIndex",new qt(y,p)),n.push(new vt(w,null)),r>Bi&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function pd(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Rg(i,e,t){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Mc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Cg(i,e,t){let n=new Float32Array(mr),r=new P(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function md(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function xd(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Mc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Na||c===Fa,h=c===cr||c===lr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new as(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new as(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Wr("WebGLRenderer: "+n+" extension not supported."),r}}}function Dg(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let b=d.array;g=d.version;for(let _=0,y=b.length;_<y;_+=3){let w=b[_+0],E=b[_+1],C=b[_+2];f.push(w,E,E,C,C,w)}}else if(m!==void 0){let b=m.array;g=m.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let w=_+0,E=_+1,C=_+2;f.push(w,E,E,C,C,w)}}else return;let x=new(Xl(f)?Os:zs)(f,1);x.version=g;let p=s.get(u);p&&e.remove(p),s.set(u,x)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Lg(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function u(f,d,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,g,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*g[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ng(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Fg(i,e,t){let n=new WeakMap,r=new Tt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*w*4*u),C=new Fs(E,y,w,u);C.type=Kn,C.needsUpdate=!0;let D=_*4;for(let M=0;M<u;M++){let I=x[M],N=p[M],k=b[M],V=y*w*4*M;for(let q=0;q<I.count;q++){let K=q*D;d===!0&&(r.fromBufferAttribute(I,q),E[V+K+0]=r.x,E[V+K+1]=r.y,E[V+K+2]=r.z,E[V+K+3]=0),m===!0&&(r.fromBufferAttribute(N,q),E[V+K+4]=r.x,E[V+K+5]=r.y,E[V+K+6]=r.z,E[V+K+7]=0),g===!0&&(r.fromBufferAttribute(k,q),E[V+K+8]=r.x,E[V+K+9]=r.y,E[V+K+10]=r.z,E[V+K+11]=k.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new se(y,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Ug(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Fd=new Vt,gd=new Gs(1,1),Ud=new Fs,zd=new ta,Od=new ks,_d=[],bd=[],yd=new Float32Array(16),vd=new Float32Array(9),Md=new Float32Array(4);function cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=_d[r];if(s===void 0&&(s=new Float32Array(r),_d[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sc(i,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),Gt(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;vd.set(n),i.uniformMatrix3fv(this.addr,!1,vd),Gt(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),Gt(t,n)}}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(gd.compareFunction=Gl,s=gd):s=Fd,t.setTexture2D(e||s,r)}function Qg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||zd,r)}function e_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Od,r)}function t_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ud,r)}function n_(i){switch(i){case 5126:return zg;case 35664:return Og;case 35665:return Bg;case 35666:return kg;case 35674:return Vg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Kg;case 36295:return $g;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(i,e){i.uniform1fv(this.addr,e)}function r_(i,e){let t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function s_(i,e){let t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function o_(i,e){let t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function a_(i,e){let t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c_(i,e){let t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l_(i,e){let t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h_(i,e){i.uniform1iv(this.addr,e)}function u_(i,e){i.uniform2iv(this.addr,e)}function d_(i,e){i.uniform3iv(this.addr,e)}function f_(i,e){i.uniform4iv(this.addr,e)}function p_(i,e){i.uniform1uiv(this.addr,e)}function m_(i,e){i.uniform2uiv(this.addr,e)}function x_(i,e){i.uniform3uiv(this.addr,e)}function g_(i,e){i.uniform4uiv(this.addr,e)}function __(i,e,t){let n=this.cache,r=e.length,s=Sc(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Fd,s[o])}function b_(i,e,t){let n=this.cache,r=e.length,s=Sc(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||zd,s[o])}function y_(i,e,t){let n=this.cache,r=e.length,s=Sc(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Od,s[o])}function v_(i,e,t){let n=this.cache,r=e.length,s=Sc(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ud,s[o])}function M_(i){switch(i){case 5126:return i_;case 35664:return r_;case 35665:return s_;case 35666:return o_;case 35674:return a_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return x_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}var rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M_(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function Sd(i,e){i.seq.push(e),i.map[e.id]=e}function S_(i,e,t){let n=i.name,r=n.length;for(ih.lastIndex=0;;){let s=ih.exec(n),o=ih.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Sd(t,l===void 0?new rh(a,i,e):new sh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new oh(a),Sd(t,u)),t=u}}}var os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);S_(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Ed(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var E_=37297,T_=0;function w_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Td=new Je;function A_(i){ht._getMatrix(Td,ht.workingColorSpace,i);let e=`mat3( ${Td.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ds:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+w_(i.getShaderSource(e),a)}else return s}function R_(i,e){let t=A_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C_(i,e){let t;switch(e){case Hu:t="Linear";break;case Gu:t="Reinhard";break;case Wu:t="Cineon";break;case Ia:t="ACESFilmic";break;case Da:t="AgX";break;case La:t="Neutral";break;case Xu:t="Custom";break;default:We("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new P;function P_(){ht.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function D_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function mo(i){return i!==""}function Ad(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(N_,U_)}var F_=new Map;function U_(i,e){let t=Qe[e];if(t===void 0){let n=F_.get(e);if(n!==void 0)t=Qe[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(i){return i.replace(z_,O_)}function O_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function B_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function k_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case lr:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function H_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nl:e="ENVMAP_BLENDING_MULTIPLY";break;case ku:e="ENVMAP_BLENDING_MIX";break;case Vu:e="ENVMAP_BLENDING_ADD";break}return e}function G_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=B_(t),l=k_(t),h=V_(t),u=H_(t),f=G_(t),d=I_(t),m=D_(s),g=r.createProgram(),x,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(x=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==vi?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,R_("linearToOutputTexel",t.outputColorSpace),P_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),o=ah(o),o=Ad(o,t),o=Rd(o,t),a=ah(a),a=Ad(a,t),a=Rd(a,t),o=Cd(o),a=Cd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+x+o,y=b+p+a,w=Ed(r,r.VERTEX_SHADER,_),E=Ed(r,r.FRAGMENT_SHADER,y);r.attachShader(g,w),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function C(I){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(g)||"",k=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(E)||"",q=N.trim(),K=k.trim(),re=V.trim(),Z=!0,ce=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,w,E);else{let ue=wd(r,w,"vertex"),Ee=wd(r,E,"fragment");rt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+ue+`
`+Ee)}else q!==""?We("WebGLProgram: Program Info Log:",q):(K===""||re==="")&&(ce=!1);ce&&(I.diagnostics={runnable:Z,programLog:q,vertexShader:{log:K,prefix:x},fragmentShader:{log:re,prefix:p}})}r.deleteShader(w),r.deleteShader(E),D=new os(r,g),S=L_(r,g)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(g,E_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=E,this}var X_=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=X_++,this.code=e,this.usedTimes=0}};function q_(i,e,t,n,r,s,o){let a=new Us,c=new ch,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,M,I,N,k){let V=N.fog,q=k.geometry,K=S.isMeshStandardMaterial?N.environment:null,re=(S.isMeshStandardMaterial?t:e).get(S.envMap||K),Z=re&&re.mapping===ao?re.image.height:null,ce=m[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&We("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ee=ue!==void 0?ue.length:0,Ze=0;q.morphAttributes.position!==void 0&&(Ze=1),q.morphAttributes.normal!==void 0&&(Ze=2),q.morphAttributes.color!==void 0&&(Ze=3);let et,tt,lt,J;if(ce){let nt=ai[ce];et=nt.vertexShader,tt=nt.fragmentShader}else et=S.vertexShader,tt=S.fragmentShader,c.update(S),lt=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);let te=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),De=k.isInstancedMesh===!0,we=k.isBatchedMesh===!0,Ke=!!S.map,ft=!!S.matcap,Oe=!!re,Q=!!S.aoMap,A=!!S.lightMap,$=!!S.bumpMap,oe=!!S.normalMap,le=!!S.displacementMap,ie=!!S.emissiveMap,Te=!!S.metalnessMap,me=!!S.roughnessMap,ye=S.anisotropy>0,R=S.clearcoat>0,v=S.dispersion>0,O=S.iridescence>0,Y=S.sheen>0,j=S.transmission>0,W=ye&&!!S.anisotropyMap,Ce=R&&!!S.clearcoatMap,xe=R&&!!S.clearcoatNormalMap,Le=R&&!!S.clearcoatRoughnessMap,Re=O&&!!S.iridescenceMap,ne=O&&!!S.iridescenceThicknessMap,he=Y&&!!S.sheenColorMap,Ue=Y&&!!S.sheenRoughnessMap,Ne=!!S.specularMap,ve=!!S.specularColorMap,Ge=!!S.specularIntensityMap,L=j&&!!S.transmissionMap,ge=j&&!!S.thicknessMap,fe=!!S.gradientMap,pe=!!S.alphaMap,F=S.alphaTest>0,B=!!S.alphaHash,ee=!!S.extensions,_e=vi;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(_e=i.toneMapping);let Xe={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:tt,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:we,batchingColor:we&&k._colorsTexture!==null,instancing:De,instancingColor:De&&k.instanceColor!==null,instancingMorph:De&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:nr,alphaToCoverage:!!S.alphaToCoverage,map:Ke,matcap:ft,envMap:Oe,envMapMode:Oe&&re.mapping,envMapCubeUVHeight:Z,aoMap:Q,lightMap:A,bumpMap:$,normalMap:oe,displacementMap:f&&le,emissiveMap:ie,normalMapObjectSpace:oe&&S.normalMapType===Ku,normalMapTangentSpace:oe&&S.normalMapType===Hl,metalnessMap:Te,roughnessMap:me,anisotropy:ye,anisotropyMap:W,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:xe,clearcoatRoughnessMap:Le,dispersion:v,iridescence:O,iridescenceMap:Re,iridescenceThicknessMap:ne,sheen:Y,sheenColorMap:he,sheenRoughnessMap:Ue,specularMap:Ne,specularColorMap:ve,specularIntensityMap:Ge,transmission:j,transmissionMap:L,thicknessMap:ge,gradientMap:fe,opaque:S.transparent===!1&&S.blending===er&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:F,alphaHash:B,combine:S.combine,mapUv:Ke&&g(S.map.channel),aoMapUv:Q&&g(S.aoMap.channel),lightMapUv:A&&g(S.lightMap.channel),bumpMapUv:$&&g(S.bumpMap.channel),normalMapUv:oe&&g(S.normalMap.channel),displacementMapUv:le&&g(S.displacementMap.channel),emissiveMapUv:ie&&g(S.emissiveMap.channel),metalnessMapUv:Te&&g(S.metalnessMap.channel),roughnessMapUv:me&&g(S.roughnessMap.channel),anisotropyMapUv:W&&g(S.anisotropyMap.channel),clearcoatMapUv:Ce&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&g(S.sheenRoughnessMap.channel),specularMapUv:Ne&&g(S.specularMap.channel),specularColorMapUv:ve&&g(S.specularColorMap.channel),specularIntensityMapUv:Ge&&g(S.specularIntensityMap.channel),transmissionMapUv:L&&g(S.transmissionMap.channel),thicknessMapUv:ge&&g(S.thicknessMap.channel),alphaMapUv:pe&&g(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(oe||ye),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Ke||pe),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ze,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ke&&S.map.isVideoTexture===!0&&ht.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:ie&&S.emissiveMap.isVideoTexture===!0&&ht.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_n,flipSided:S.side===Kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=m[S.type],I;if(M){let N=ai[M];I=od.clone(N.uniforms)}else I=S.uniforms;return I}function w(S,M){let I;for(let N=0,k=h.length;N<k;N++){let V=h[N];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new W_(i,M,S,s),h.push(I)),I}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function D(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:D}}function Y_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Z_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,m,g,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),e++,p}function a(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Z_),n.length>1&&n.sort(f||Id),r.length>1&&r.sort(f||Id)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function K_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Dd,i.set(n,[o])):r>=s.length?(o=new Dd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ye};break;case"SpotLight":t={position:new P,direction:new P,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function J_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var j_=0;function Q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eb(i){let e=new $_,t=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let r=new P,s=new it,o=new it;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,b=0,_=0,y=0,w=0,E=0,C=0;l.sort(Q_);for(let S=0,M=l.length;S<M;S++){let I=l[S],N=I.color,k=I.intensity,V=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*k,u+=N.g*k,f+=N.b*k;else if(I.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(I.sh.coefficients[K],k);C++}else if(I.isDirectionalLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,Z=t.get(I);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=I.shadow.matrix,b++}n.directional[d]=K,d++}else if(I.isSpotLight){let K=e.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(N).multiplyScalar(k),K.distance=V,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[g]=K;let re=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,re.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[g]=re.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,n.spotShadow[g]=Z,n.spotShadowMap[g]=q,y++}g++}else if(I.isRectAreaLight){let K=e.get(I);K.color.copy(N).multiplyScalar(k),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=K,x++}else if(I.isPointLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let re=I.shadow,Z=t.get(I);Z.shadowIntensity=re.intensity,Z.shadowBias=re.bias,Z.shadowNormalBias=re.normalBias,Z.shadowRadius=re.radius,Z.shadowMapSize=re.mapSize,Z.shadowCameraNear=re.camera.near,Z.shadowCameraFar=re.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=I.shadow.matrix,_++}n.point[m]=K,m++}else if(I.isHemisphereLight){let K=e.get(I);K.skyColor.copy(I.color).multiplyScalar(k),K.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[p]=K,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==g||D.rectAreaLength!==x||D.hemiLength!==p||D.numDirectionalShadows!==b||D.numPointShadows!==_||D.numSpotShadows!==y||D.numSpotMaps!==w||D.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,D.directionalLength=d,D.pointLength=m,D.spotLength=g,D.rectAreaLength=x,D.hemiLength=p,D.numDirectionalShadows=b,D.numPointShadows=_,D.numSpotShadows=y,D.numSpotMaps=w,D.numLightProbes=C,n.version=j_++)}function c(l,h){let u=0,f=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(x),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),o.identity(),s.copy(_.matrixWorld),s.premultiply(x),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function Ld(i){let e=new eb(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function tb(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ld(i),e.set(r,[a])):s>=o.length?(a=new Ld(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ib=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rb(i,e,t){let n=new Kr,r=new se,s=new se,o=new Tt,a=new ua({depthPacking:Zu}),c=new da,l={},h=t.maxTextureSize,u={[Xn]:Kt,[Kt]:Xn,[_n]:_n},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:nb,fragmentShader:ib}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new wt;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new vt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let p=this.type;this.render=function(E,C,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(oi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=p!==si&&this.type===si,V=p===si&&this.type!==si;for(let q=0,K=E.length;q<K;q++){let re=E[q],Z=re.shadow;if(Z===void 0){We("WebGLShadowMap:",re,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let ce=Z.getFrameExtents();if(r.multiply(ce),s.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ce.x),r.x=s.x*ce.x,Z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ce.y),r.y=s.y*ce.y,Z.mapSize.y=s.y)),Z.map===null||k===!0||V===!0){let Ee=this.type!==si?{minFilter:pn,magFilter:pn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ii(r.x,r.y,Ee),Z.map.texture.name=re.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let ue=Z.getViewportCount();for(let Ee=0;Ee<ue;Ee++){let Ze=Z.getViewport(Ee);o.set(s.x*Ze.x,s.y*Ze.y,s.x*Ze.z,s.y*Ze.w),N.viewport(o),Z.updateMatrices(re,Ee),n=Z.getFrustum(),y(C,D,Z.camera,re,this.type)}Z.isPointLightShadow!==!0&&this.type===si&&b(Z,D),Z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(S,M,I)};function b(E,C){let D=e.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ii(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,D,f,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,D,d,g,null)}function _(E,C,D,S){let M=null,I=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=D.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=M.uuid,k=C.uuid,V=l[N];V===void 0&&(V={},l[N]=V);let q=V[k];q===void 0&&(q=M.clone(),V[k]=q,C.addEventListener("dispose",w)),M=q}if(M.visible=C.visible,M.wireframe=C.wireframe,S===si?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=D}return M}function y(E,C,D,S,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let k=e.update(E),V=E.material;if(Array.isArray(V)){let q=k.groups;for(let K=0,re=q.length;K<re;K++){let Z=q[K],ce=V[Z.materialIndex];if(ce&&ce.visible){let ue=_(E,ce,S,M);E.onBeforeShadow(i,E,C,D,k,ue,Z),i.renderBufferDirect(D,null,k,ue,E,Z),E.onAfterShadow(i,E,C,D,k,ue,Z)}}}else if(V.visible){let q=_(E,V,S,M);E.onBeforeShadow(i,E,C,D,k,q,null),i.renderBufferDirect(D,null,k,q,E,null),E.onAfterShadow(i,E,C,D,k,q,null)}}let N=E.children;for(let k=0,V=N.length;k<V;k++)y(N[k],C,D,S,M)}function w(E){E.target.removeEventListener("dispose",w);for(let D in l){let S=l[D],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var sb={[Ea]:Ta,[wa]:Ca,[Aa]:Pa,[tr]:Ra,[Ta]:Ea,[Ca]:wa,[Pa]:Aa,[Ra]:tr};function ob(i,e){function t(){let L=!1,ge=new Tt,fe=null,pe=new Tt(0,0,0,0);return{setMask:function(F){fe!==F&&!L&&(i.colorMask(F,F,F,F),fe=F)},setLocked:function(F){L=F},setClear:function(F,B,ee,_e,Xe){Xe===!0&&(F*=_e,B*=_e,ee*=_e),ge.set(F,B,ee,_e),pe.equals(ge)===!1&&(i.clearColor(F,B,ee,_e),pe.copy(ge))},reset:function(){L=!1,fe=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,ge=!1,fe=null,pe=null,F=null;return{setReversed:function(B){if(ge!==B){let ee=e.get("EXT_clip_control");B?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),ge=B;let _e=F;F=null,this.setClear(_e)}},getReversed:function(){return ge},setTest:function(B){B?te(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(B){fe!==B&&!L&&(i.depthMask(B),fe=B)},setFunc:function(B){if(ge&&(B=sb[B]),pe!==B){switch(B){case Ea:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=B}},setLocked:function(B){L=B},setClear:function(B){F!==B&&(ge&&(B=1-B),i.clearDepth(B),F=B)},reset:function(){L=!1,fe=null,pe=null,F=null,ge=!1}}}function r(){let L=!1,ge=null,fe=null,pe=null,F=null,B=null,ee=null,_e=null,Xe=null;return{setTest:function(nt){L||(nt?te(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(nt){ge!==nt&&!L&&(i.stencilMask(nt),ge=nt)},setFunc:function(nt,$t,Yt){(fe!==nt||pe!==$t||F!==Yt)&&(i.stencilFunc(nt,$t,Yt),fe=nt,pe=$t,F=Yt)},setOp:function(nt,$t,Yt){(B!==nt||ee!==$t||_e!==Yt)&&(i.stencilOp(nt,$t,Yt),B=nt,ee=$t,_e=Yt)},setLocked:function(nt){L=nt},setClear:function(nt){Xe!==nt&&(i.clearStencil(nt),Xe=nt)},reset:function(){L=!1,ge=null,fe=null,pe=null,F=null,B=null,ee=null,_e=null,Xe=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,b=null,_=null,y=null,w=null,E=null,C=new Ye(0,0,0),D=0,S=!1,M=null,I=null,N=null,k=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,re=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=re>=1):Z.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=re>=2);let ce=null,ue={},Ee=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),et=new Tt().fromArray(Ee),tt=new Tt().fromArray(Ze);function lt(L,ge,fe,pe){let F=new Uint8Array(4),B=i.createTexture();i.bindTexture(L,B),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<fe;ee++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(ge+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return B}let J={};J[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(tr),$(!1),oe(Cl),te(i.CULL_FACE),Q(oi);function te(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Se(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function De(L,ge){return u[L]!==ge?(i.bindFramebuffer(L,ge),u[L]=ge,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function we(L,ge){let fe=d,pe=!1;if(L){fe=f.get(ge),fe===void 0&&(fe=[],f.set(ge,fe));let F=L.textures;if(fe.length!==F.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let B=0,ee=F.length;B<ee;B++)fe[B]=i.COLOR_ATTACHMENT0+B;fe.length=F.length,pe=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,pe=!0);pe&&i.drawBuffers(fe)}function Ke(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let ft={[Pi]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};ft[Tu]=i.MIN,ft[wu]=i.MAX;let Oe={[Au]:i.ZERO,[Ru]:i.ONE,[Cu]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Pu]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(L,ge,fe,pe,F,B,ee,_e,Xe,nt){if(L===oi){g===!0&&(Se(i.BLEND),g=!1);return}if(g===!1&&(te(i.BLEND),g=!0),L!==Mu){if(L!==x||nt!==S){if((p!==Pi||y!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,y=Pi),nt)switch(L){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",L);break}else switch(L){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",L);break}b=null,_=null,w=null,E=null,C.set(0,0,0),D=0,x=L,S=nt}return}F=F||ge,B=B||fe,ee=ee||pe,(ge!==p||F!==y)&&(i.blendEquationSeparate(ft[ge],ft[F]),p=ge,y=F),(fe!==b||pe!==_||B!==w||ee!==E)&&(i.blendFuncSeparate(Oe[fe],Oe[pe],Oe[B],Oe[ee]),b=fe,_=pe,w=B,E=ee),(_e.equals(C)===!1||Xe!==D)&&(i.blendColor(_e.r,_e.g,_e.b,Xe),C.copy(_e),D=Xe),x=L,S=!1}function A(L,ge){L.side===_n?Se(i.CULL_FACE):te(i.CULL_FACE);let fe=L.side===Kt;ge&&(fe=!fe),$(fe),L.blending===er&&L.transparent===!1?Q(oi):Q(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let pe=L.stencilWrite;a.setTest(pe),pe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ie(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function oe(L){L!==yu?(te(i.CULL_FACE),L!==I&&(L===Cl?i.cullFace(i.BACK):L===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),I=L}function le(L){L!==N&&(K&&i.lineWidth(L),N=L)}function ie(L,ge,fe){L?(te(i.POLYGON_OFFSET_FILL),(k!==ge||V!==fe)&&(i.polygonOffset(ge,fe),k=ge,V=fe)):Se(i.POLYGON_OFFSET_FILL)}function Te(L){L?te(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function me(L){L===void 0&&(L=i.TEXTURE0+q-1),ce!==L&&(i.activeTexture(L),ce=L)}function ye(L,ge,fe){fe===void 0&&(ce===null?fe=i.TEXTURE0+q-1:fe=ce);let pe=ue[fe];pe===void 0&&(pe={type:void 0,texture:void 0},ue[fe]=pe),(pe.type!==L||pe.texture!==ge)&&(ce!==fe&&(i.activeTexture(fe),ce=fe),i.bindTexture(L,ge||J[L]),pe.type=L,pe.texture=ge)}function R(){let L=ue[ce];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Y(){try{i.texSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function j(){try{i.texSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function xe(){try{i.texStorage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Le(){try{i.texStorage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Re(){try{i.texImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function ne(){try{i.texImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function he(L){et.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function Ue(L){tt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),tt.copy(L))}function Ne(L,ge){let fe=l.get(ge);fe===void 0&&(fe=new WeakMap,l.set(ge,fe));let pe=fe.get(L);pe===void 0&&(pe=i.getUniformBlockIndex(ge,L.name),fe.set(L,pe))}function ve(L,ge){let pe=l.get(ge).get(L);c.get(ge)!==pe&&(i.uniformBlockBinding(ge,pe,L.__bindingPointIndex),c.set(ge,pe))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,ue={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,b=null,_=null,y=null,w=null,E=null,C=new Ye(0,0,0),D=0,S=!1,M=null,I=null,N=null,k=null,V=null,et.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:Se,bindFramebuffer:De,drawBuffers:we,useProgram:Ke,setBlending:Q,setMaterial:A,setFlipSided:$,setCullFace:oe,setLineWidth:le,setPolygonOffset:ie,setScissorTest:Te,activeTexture:me,bindTexture:ye,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:Re,texImage3D:ne,updateUBOMapping:Ne,uniformBlockBinding:ve,texStorage2D:xe,texStorage3D:Le,texSubImage2D:Y,texSubImage3D:j,compressedTexSubImage2D:W,compressedTexSubImage3D:Ce,scissor:he,viewport:Ue,reset:Ge}}function ab(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,v){return d?new OffscreenCanvas(R,v):Ns("canvas")}function g(R,v,O){let Y=1,j=ye(R);if((j.width>O||j.height>O)&&(Y=O/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let W=Math.floor(Y*j.width),Ce=Math.floor(Y*j.height);u===void 0&&(u=m(W,Ce));let xe=v?m(W,Ce):u;return xe.width=W,xe.height=Ce,xe.getContext("2d").drawImage(R,0,0,W,Ce),We("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+W+"x"+Ce+")."),xe}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function x(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,v,O,Y,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W=v;if(v===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),v===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),v===i.RGBA){let Ce=j?Ds:ht.getTransfer(Y);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=Ce===pt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function y(R,v){let O;return R?v===null||v===Oi||v===is?O=i.DEPTH24_STENCIL8:v===Kn?O=i.DEPTH32F_STENCIL8:v===ns&&(O=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Oi||v===is?O=i.DEPTH_COMPONENT24:v===Kn?O=i.DEPTH_COMPONENT32F:v===ns&&(O=i.DEPTH_COMPONENT16),O}function w(R,v){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==An?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function E(R){let v=R.target;v.removeEventListener("dispose",E),D(v),v.isVideoTexture&&h.delete(v)}function C(R){let v=R.target;v.removeEventListener("dispose",C),M(v)}function D(R){let v=n.get(R);if(v.__webglInit===void 0)return;let O=R.source,Y=f.get(O);if(Y){let j=Y[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(R),Object.keys(Y).length===0&&f.delete(O)}n.remove(R)}function S(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let O=R.source,Y=f.get(O);delete Y[v.__cacheKey],o.memory.textures--}function M(R){let v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let j=0;j<v.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(v.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=R.textures;for(let Y=0,j=O.length;Y<j;Y++){let W=n.get(O[Y]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(O[Y])}n.remove(R)}let I=0;function N(){I=0}function k(){let R=I;return R>=r.maxTextures&&We("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),I+=1,R}function V(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function q(R,v){let O=n.get(R);if(R.isVideoTexture&&Te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let Y=R.image;if(Y===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{J(O,R,v);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function K(R,v){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){J(O,R,v);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function re(R,v){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){J(O,R,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function Z(R,v){let O=n.get(R);if(R.version>0&&O.__version!==R.version){te(O,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let ce={[Vr]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},ue={[pn]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Ee={[$u]:i.NEVER,[nd]:i.ALWAYS,[Ju]:i.LESS,[Gl]:i.LEQUAL,[ju]:i.EQUAL,[td]:i.GEQUAL,[Qu]:i.GREATER,[ed]:i.NOTEQUAL};function Ze(R,v){if(v.type===Kn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===An||v.magFilter===Ua||v.magFilter===co||v.magFilter===zi||v.minFilter===An||v.minFilter===Ua||v.minFilter===co||v.minFilter===zi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ce[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ce[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ce[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ue[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ue[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pn||v.minFilter!==co&&v.minFilter!==zi||v.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function et(R,v){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",E));let Y=v.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let W=V(v);if(W!==R.__cacheKey){j[W]===void 0&&(j[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[W].usedTimes++;let Ce=j[R.__cacheKey];Ce!==void 0&&(j[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(v)),R.__cacheKey=W,R.__webglTexture=j[W].texture}return O}function tt(R,v,O){return Math.floor(Math.floor(R/O)/v)}function lt(R,v,O,Y){let W=R.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,Y,v.data);else{W.sort((ne,he)=>ne.start-he.start);let Ce=0;for(let ne=1;ne<W.length;ne++){let he=W[Ce],Ue=W[ne],Ne=he.start+he.count,ve=tt(Ue.start,v.width,4),Ge=tt(he.start,v.width,4);Ue.start<=Ne+1&&ve===Ge&&tt(Ue.start+Ue.count-1,v.width,4)===ve?he.count=Math.max(he.count,Ue.start+Ue.count-he.start):(++Ce,W[Ce]=Ue)}W.length=Ce+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ne=0,he=W.length;ne<he;ne++){let Ue=W[ne],Ne=Math.floor(Ue.start/4),ve=Math.ceil(Ue.count/4),Ge=Ne%v.width,L=Math.floor(Ne/v.width),ge=ve,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ge,L,ge,fe,O,Y,v.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function J(R,v,O){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let j=et(R,v),W=v.source;t.bindTexture(Y,R.__webglTexture,i.TEXTURE0+O);let Ce=n.get(W);if(W.version!==Ce.__version||j===!0){t.activeTexture(i.TEXTURE0+O);let xe=ht.getPrimaries(ht.workingColorSpace),Le=v.colorSpace===$n?null:ht.getPrimaries(v.colorSpace),Re=v.colorSpace===$n||xe===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ne=g(v.image,!1,r.maxTextureSize);ne=me(v,ne);let he=s.convert(v.format,v.colorSpace),Ue=s.convert(v.type),Ne=_(v.internalFormat,he,Ue,v.colorSpace,v.isVideoTexture);Ze(Y,v);let ve,Ge=v.mipmaps,L=v.isVideoTexture!==!0,ge=Ce.__version===void 0||j===!0,fe=W.dataReady,pe=w(v,ne);if(v.isDepthTexture)Ne=y(v.format===rs,v.type),ge&&(L?t.texStorage2D(i.TEXTURE_2D,1,Ne,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ne.width,ne.height,0,he,Ue,null));else if(v.isDataTexture)if(Ge.length>0){L&&ge&&t.texStorage2D(i.TEXTURE_2D,pe,Ne,Ge[0].width,Ge[0].height);for(let F=0,B=Ge.length;F<B;F++)ve=Ge[F],L?fe&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,ve.width,ve.height,he,Ue,ve.data):t.texImage2D(i.TEXTURE_2D,F,Ne,ve.width,ve.height,0,he,Ue,ve.data);v.generateMipmaps=!1}else L?(ge&&t.texStorage2D(i.TEXTURE_2D,pe,Ne,ne.width,ne.height),fe&&lt(v,ne,he,Ue)):t.texImage2D(i.TEXTURE_2D,0,Ne,ne.width,ne.height,0,he,Ue,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ne,Ge[0].width,Ge[0].height,ne.depth);for(let F=0,B=Ge.length;F<B;F++)if(ve=Ge[F],v.format!==zn)if(he!==null)if(L){if(fe)if(v.layerUpdates.size>0){let ee=jl(ve.width,ve.height,v.format,v.type);for(let _e of v.layerUpdates){let Xe=ve.data.subarray(_e*ee/ve.data.BYTES_PER_ELEMENT,(_e+1)*ee/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,_e,ve.width,ve.height,1,he,Xe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,ve.width,ve.height,ne.depth,he,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,Ne,ve.width,ve.height,ne.depth,0,ve.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,ve.width,ve.height,ne.depth,he,Ue,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,F,Ne,ve.width,ve.height,ne.depth,0,he,Ue,ve.data)}else{L&&ge&&t.texStorage2D(i.TEXTURE_2D,pe,Ne,Ge[0].width,Ge[0].height);for(let F=0,B=Ge.length;F<B;F++)ve=Ge[F],v.format!==zn?he!==null?L?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,ve.width,ve.height,he,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,F,Ne,ve.width,ve.height,0,ve.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?fe&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,ve.width,ve.height,he,Ue,ve.data):t.texImage2D(i.TEXTURE_2D,F,Ne,ve.width,ve.height,0,he,Ue,ve.data)}else if(v.isDataArrayTexture)if(L){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ne,ne.width,ne.height,ne.depth),fe)if(v.layerUpdates.size>0){let F=jl(ne.width,ne.height,v.format,v.type);for(let B of v.layerUpdates){let ee=ne.data.subarray(B*F/ne.data.BYTES_PER_ELEMENT,(B+1)*F/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,B,ne.width,ne.height,1,he,Ue,ee)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,he,Ue,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ne.width,ne.height,ne.depth,0,he,Ue,ne.data);else if(v.isData3DTexture)L?(ge&&t.texStorage3D(i.TEXTURE_3D,pe,Ne,ne.width,ne.height,ne.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,he,Ue,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ne.width,ne.height,ne.depth,0,he,Ue,ne.data);else if(v.isFramebufferTexture){if(ge)if(L)t.texStorage2D(i.TEXTURE_2D,pe,Ne,ne.width,ne.height);else{let F=ne.width,B=ne.height;for(let ee=0;ee<pe;ee++)t.texImage2D(i.TEXTURE_2D,ee,Ne,F,B,0,he,Ue,null),F>>=1,B>>=1}}else if(Ge.length>0){if(L&&ge){let F=ye(Ge[0]);t.texStorage2D(i.TEXTURE_2D,pe,Ne,F.width,F.height)}for(let F=0,B=Ge.length;F<B;F++)ve=Ge[F],L?fe&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,he,Ue,ve):t.texImage2D(i.TEXTURE_2D,F,Ne,he,Ue,ve);v.generateMipmaps=!1}else if(L){if(ge){let F=ye(ne);t.texStorage2D(i.TEXTURE_2D,pe,Ne,F.width,F.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ue,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ne,he,Ue,ne);x(v)&&p(Y),Ce.__version=W.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function te(R,v,O){if(v.image.length!==6)return;let Y=et(R,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);let W=n.get(j);if(j.version!==W.__version||Y===!0){t.activeTexture(i.TEXTURE0+O);let Ce=ht.getPrimaries(ht.workingColorSpace),xe=v.colorSpace===$n?null:ht.getPrimaries(v.colorSpace),Le=v.colorSpace===$n||Ce===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Re=v.isCompressedTexture||v.image[0].isCompressedTexture,ne=v.image[0]&&v.image[0].isDataTexture,he=[];for(let B=0;B<6;B++)!Re&&!ne?he[B]=g(v.image[B],!0,r.maxCubemapSize):he[B]=ne?v.image[B].image:v.image[B],he[B]=me(v,he[B]);let Ue=he[0],Ne=s.convert(v.format,v.colorSpace),ve=s.convert(v.type),Ge=_(v.internalFormat,Ne,ve,v.colorSpace),L=v.isVideoTexture!==!0,ge=W.__version===void 0||Y===!0,fe=j.dataReady,pe=w(v,Ue);Ze(i.TEXTURE_CUBE_MAP,v);let F;if(Re){L&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ge,Ue.width,Ue.height);for(let B=0;B<6;B++){F=he[B].mipmaps;for(let ee=0;ee<F.length;ee++){let _e=F[ee];v.format!==zn?Ne!==null?L?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee,0,0,_e.width,_e.height,Ne,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee,Ge,_e.width,_e.height,0,_e.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee,0,0,_e.width,_e.height,Ne,ve,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee,Ge,_e.width,_e.height,0,Ne,ve,_e.data)}}}else{if(F=v.mipmaps,L&&ge){F.length>0&&pe++;let B=ye(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ge,B.width,B.height)}for(let B=0;B<6;B++)if(ne){L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,he[B].width,he[B].height,Ne,ve,he[B].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ge,he[B].width,he[B].height,0,Ne,ve,he[B].data);for(let ee=0;ee<F.length;ee++){let Xe=F[ee].image[B].image;L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee+1,0,0,Xe.width,Xe.height,Ne,ve,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee+1,Ge,Xe.width,Xe.height,0,Ne,ve,Xe.data)}}else{L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Ne,ve,he[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Ge,Ne,ve,he[B]);for(let ee=0;ee<F.length;ee++){let _e=F[ee];L?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee+1,0,0,Ne,ve,_e.image[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,ee+1,Ge,Ne,ve,_e.image[B])}}}x(v)&&p(i.TEXTURE_CUBE_MAP),W.__version=j.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Se(R,v,O,Y,j,W){let Ce=s.convert(O.format,O.colorSpace),xe=s.convert(O.type),Le=_(O.internalFormat,Ce,xe,O.colorSpace),Re=n.get(v),ne=n.get(O);if(ne.__renderTarget=v,!Re.__hasExternalTextures){let he=Math.max(1,v.width>>W),Ue=Math.max(1,v.height>>W);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,W,Le,he,Ue,v.depth,0,Ce,xe,null):t.texImage2D(j,W,Le,he,Ue,0,Ce,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ie(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,ne.__webglTexture,0,le(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,ne.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(R,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let Y=v.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,W=y(v.stencilBuffer,j),Ce=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=le(v);ie(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,W,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,W,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,W,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{let Y=v.textures;for(let j=0;j<Y.length;j++){let W=Y[j],Ce=s.convert(W.format,W.colorSpace),xe=s.convert(W.type),Le=_(W.internalFormat,Ce,xe,W.colorSpace),Re=le(v);O&&ie(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Le,v.width,v.height):ie(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Le,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Le,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);let j=Y.__webglTexture,W=le(v);if(v.depthTexture.format===Hr)ie(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(v.depthTexture.format===rs)ie(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ke(R){let v=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=Y}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let Y=R.texture.mipmaps;Y&&Y.length>0?we(v.__webglFramebuffer[0],R):we(v.__webglFramebuffer,R)}else if(O){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),De(v.__webglDepthbuffer[Y],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,W)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),De(v.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(R,v,O){let Y=n.get(R);v!==void 0&&Se(Y.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ke(R)}function Oe(R){let v=R.texture,O=n.get(R),Y=n.get(v);R.addEventListener("dispose",C);let j=R.textures,W=R.isWebGLCubeRenderTarget===!0,Ce=j.length>1;if(Ce||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),W){O.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[xe]=[];for(let Le=0;Le<v.mipmaps.length;Le++)O.__webglFramebuffer[xe][Le]=i.createFramebuffer()}else O.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let xe=0;xe<v.mipmaps.length;xe++)O.__webglFramebuffer[xe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let xe=0,Le=j.length;xe<Le;xe++){let Re=n.get(j[xe]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ie(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xe=0;xe<j.length;xe++){let Le=j[xe];O.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[xe]);let Re=s.convert(Le.format,Le.colorSpace),ne=s.convert(Le.type),he=_(Le.internalFormat,Re,ne,Le.colorSpace,R.isXRRenderTarget===!0),Ue=le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,he,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,O.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),De(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,v);for(let xe=0;xe<6;xe++)if(v.mipmaps&&v.mipmaps.length>0)for(let Le=0;Le<v.mipmaps.length;Le++)Se(O.__webglFramebuffer[xe][Le],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le);else Se(O.__webglFramebuffer[xe],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);x(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let xe=0,Le=j.length;xe<Le;xe++){let Re=j[xe],ne=n.get(Re),he=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ne.__webglTexture),Ze(he,Re),Se(O.__webglFramebuffer,R,Re,i.COLOR_ATTACHMENT0+xe,he,0),x(Re)&&p(he)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Y.__webglTexture),Ze(xe,v),v.mipmaps&&v.mipmaps.length>0)for(let Le=0;Le<v.mipmaps.length;Le++)Se(O.__webglFramebuffer[Le],R,v,i.COLOR_ATTACHMENT0,xe,Le);else Se(O.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,xe,0);x(v)&&p(xe),t.unbindTexture()}R.depthBuffer&&Ke(R)}function Q(R){let v=R.textures;for(let O=0,Y=v.length;O<Y;O++){let j=v[O];if(x(j)){let W=b(R),Ce=n.get(j).__webglTexture;t.bindTexture(W,Ce),p(W),t.unbindTexture()}}}let A=[],$=[];function oe(R){if(R.samples>0){if(ie(R)===!1){let v=R.textures,O=R.width,Y=R.height,j=i.COLOR_BUFFER_BIT,W=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),xe=v.length>1;if(xe)for(let Re=0;Re<v.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Le=R.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Re=0;Re<v.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let ne=n.get(v[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,j,i.NEAREST),c===!0&&(A.length=0,$.length=0,A.push(i.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.resolveDepthBuffer===!1&&(A.push(W),$.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,A))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Re=0;Re<v.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let ne=n.get(v[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function le(R){return Math.min(r.maxSamples,R.samples)}function ie(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Te(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function me(R,v){let O=R.colorSpace,Y=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==nr&&O!==$n&&(ht.getTransfer(O)===pt?(Y!==zn||j!==Zn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",O)),v}function ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=K,this.setTexture3D=re,this.setTextureCube=Z,this.rebindTextures=ft,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ie}function cb(i,e){function t(n,r=$n){let s,o=ht.getTransfer(r);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Oa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ul)return i.BYTE;if(n===zl)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===zn)return i.RGBA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Ha)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===lo||n===ho||n===uo||n===fo)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===$a||n===Ja)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ka||n===$a)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ja)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ja||n===Qa||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ja)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===fc||n===pc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===dc)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===xc||n===gc||n===_c)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===mc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hb=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:lb,fragmentShader:hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends ni{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new hh,p={},b=t.getContextAttributes(),_=null,y=null,w=[],E=[],C=new se,D=null,S=new Qt;S.viewport=new Tt;let M=new Qt;M.viewport=new Tt;let I=[S,M],N=new Ma,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=w[J];return te===void 0&&(te=new Yr,w[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=w[J];return te===void 0&&(te=new Yr,w[J]=te),te.getGripSpace()},this.getHand=function(J){let te=w[J];return te===void 0&&(te=new Yr,w[J]=te),te.getHandSpace()};function q(J){let te=E.indexOf(J.inputSource);if(te===-1)return;let Se=w[te];Se!==void 0&&(Se.update(J.inputSource,J.frame,l||o),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function K(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",re);for(let J=0;J<w.length;J++){let te=E[J];te!==null&&(E[J]=null,w[J].disconnect(te))}k=null,V=null,x.reset();for(let J in p)delete p[J];e.setRenderTarget(_),d=null,f=null,u=null,r=null,y=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",K),r.addEventListener("inputsourceschange",re),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,De=null,we=null;b.depth&&(we=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=b.stencil?rs:Hr,De=b.stencil?is:Oi);let Ke={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ii(f.textureWidth,f.textureHeight,{format:zn,type:Zn,depthTexture:new Gs(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ii(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),lt.setContext(r),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function re(J){for(let te=0;te<J.removed.length;te++){let Se=J.removed[te],De=E.indexOf(Se);De>=0&&(E[De]=null,w[De].disconnect(Se))}for(let te=0;te<J.added.length;te++){let Se=J.added[te],De=E.indexOf(Se);if(De===-1){for(let Ke=0;Ke<w.length;Ke++)if(Ke>=E.length){E.push(Se),De=Ke;break}else if(E[Ke]===null){E[Ke]=Se,De=Ke;break}if(De===-1)break}let we=w[De];we&&we.connect(Se)}}let Z=new P,ce=new P;function ue(J,te,Se){Z.setFromMatrixPosition(te.matrixWorld),ce.setFromMatrixPosition(Se.matrixWorld);let De=Z.distanceTo(ce),we=te.projectionMatrix.elements,Ke=Se.projectionMatrix.elements,ft=we[14]/(we[10]-1),Oe=we[14]/(we[10]+1),Q=(we[9]+1)/we[5],A=(we[9]-1)/we[5],$=(we[8]-1)/we[0],oe=(Ke[8]+1)/Ke[0],le=ft*$,ie=ft*oe,Te=De/(-$+oe),me=Te*-$;if(te.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(me),J.translateZ(Te),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let ye=ft+Te,R=Oe+Te,v=le-me,O=ie+(De-me),Y=Q*Oe/R*ye,j=A*Oe/R*ye;J.projectionMatrix.makePerspective(v,O,Y,j,ye,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Ee(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let te=J.near,Se=J.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),N.near=M.near=S.near=te,N.far=M.far=S.far=Se,(k!==N.near||V!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=J.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let De=J.parent,we=N.cameras;Ee(N,De);for(let Ke=0;Ke<we.length;Ke++)Ee(we[Ke],De);we.length===2?ue(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),Ze(J,N,De)};function Ze(J,te,Se){Se===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let et=null;function tt(J,te){if(h=te.getViewerPose(l||o),m=te,h!==null){let Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let De=!1;Se.length!==N.cameras.length&&(N.cameras.length=0,De=!0);for(let Oe=0;Oe<Se.length;Oe++){let Q=Se[Oe],A=null;if(d!==null)A=d.getViewport(Q);else{let oe=u.getViewSubImage(f,Q);A=oe.viewport,Oe===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let $=I[Oe];$===void 0&&($=new Qt,$.layers.enable(Oe),$.viewport=new Tt,I[Oe]=$),$.matrix.fromArray(Q.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Q.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(A.x,A.y,A.width,A.height),Oe===0&&(N.matrix.copy($.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),De===!0&&N.cameras.push($)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Oe=u.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&x.init(Oe,r.renderState)}if(we&&we.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Se.length;Oe++){let Q=Se[Oe].camera;if(Q){let A=p[Q];A||(A=new Ws,p[Q]=A);let $=u.getCameraImage(Q);A.sourceTexture=$}}}}for(let Se=0;Se<w.length;Se++){let De=E[Se],we=w[Se];De!==null&&we!==void 0&&we.update(De,te,l||o)}et&&et(J,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let lt=new Nd;lt.setAnimationLoop(tt),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},pr=new qn,ub=new it;function db(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Zl(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,b,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),u(x,p)):p.isMeshPhongMaterial?(s(x,p),h(x,p)):p.isMeshStandardMaterial?(s(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(s(x,p),m(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),g(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,b,_):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Kt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Kt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,y=b.envMapRotation;_&&(x.envMap.value=_,pr.copy(y),pr.x*=-1,pr.y*=-1,pr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),x.envMapRotation.value.setFromMatrix4(ub.makeRotationFromEuler(pr)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,b,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*b,x.scale.value=_*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,b){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let b=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function fb(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){let y=_.program;n.uniformBlockBinding(b,y)}function l(b,_){let y=r[b.id];y===void 0&&(m(b),y=h(b),r[b.id]=y,b.addEventListener("dispose",x));let w=_.program;n.updateUBOMapping(b,w);let E=e.render.frame;s[b.id]!==E&&(f(b),s[b.id]=E)}function h(b){let _=u();b.__bindingPointIndex=_;let y=i.createBuffer(),w=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=r[b.id],y=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,C=y.length;E<C;E++){let D=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,M=D.length;S<M;S++){let I=D[S];if(d(I,E,S,w)===!0){let N=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],V=0;for(let q=0;q<k.length;q++){let K=k[q],re=g(K);typeof K=="number"||typeof K=="boolean"?(I.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,N+V,I.__data)):K.isMatrix3?(I.__data[0]=K.elements[0],I.__data[1]=K.elements[1],I.__data[2]=K.elements[2],I.__data[3]=0,I.__data[4]=K.elements[3],I.__data[5]=K.elements[4],I.__data[6]=K.elements[5],I.__data[7]=0,I.__data[8]=K.elements[6],I.__data[9]=K.elements[7],I.__data[10]=K.elements[8],I.__data[11]=0):(K.toArray(I.__data,V),V+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,y,w){let E=b.value,C=_+"_"+y;if(w[C]===void 0)return typeof E=="number"||typeof E=="boolean"?w[C]=E:w[C]=E.clone(),!0;{let D=w[C];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return w[C]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(b){let _=b.uniforms,y=0,w=16;for(let C=0,D=_.length;C<D;C++){let S=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,I=S.length;M<I;M++){let N=S[M],k=Array.isArray(N.value)?N.value:[N.value];for(let V=0,q=k.length;V<q;V++){let K=k[V],re=g(K),Z=y%w,ce=Z%re.boundary,ue=Z+ce;y+=ce,ue!==0&&w-ue<re.storage&&(y+=w-ue),N.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=re.storage}}}let E=y%w;return E>0&&(y+=w-E),b.__size=y,b.__cache={},this}function g(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",b),_}function x(b){let _=b.target;_.removeEventListener("dispose",x);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var pb=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Mi=null;function mb(){return Mi===null&&(Mi=new Vs(pb,32,32,Ha,hr),Mi.minFilter=An,Mi.magFilter=An,Mi.wrapS=ti,Mi.wrapT=ti,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var vc=class{constructor(e={}){let{canvas:t=id(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Set([Wa,Ga,Va]),g=new Set([Zn,Oi,ns,is,Oa,Ba]),x=new Uint32Array(4),p=new Int32Array(4),b=null,_=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1;this._outputColorSpace=Zt;let D=0,S=0,M=null,I=-1,N=null,k=new Tt,V=new Tt,q=null,K=new Ye(0),re=0,Z=t.width,ce=t.height,ue=1,Ee=null,Ze=null,et=new Tt(0,0,Z,ce),tt=new Tt(0,0,Z,ce),lt=!1,J=new Kr,te=!1,Se=!1,De=new it,we=new P,Ke=new Tt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Q(){return M===null?ue:1}let A=n;function $(T,U){return t.getContext(T,U)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",F,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",ee,!1),A===null){let U="webgl2";if(A=$(U,T),A===null)throw $(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let oe,le,ie,Te,me,ye,R,v,O,Y,j,W,Ce,xe,Le,Re,ne,he,Ue,Ne,ve,Ge,L,ge;function fe(){oe=new Ig(A),oe.init(),Ge=new cb(A,oe),le=new Mg(A,oe,e,Ge),ie=new ob(A,oe),le.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),Te=new Ng(A),me=new Y_,ye=new ab(A,oe,ie,me,le,Ge,Te),R=new Eg(E),v=new Pg(E),O=new O0(A),L=new yg(A,O),Y=new Dg(A,O,Te,L),j=new Ug(A,Y,O,Te),Ue=new Fg(A,le,ye),Re=new Sg(me),W=new q_(E,R,v,oe,le,L,Re),Ce=new db(E,me),xe=new K_,Le=new tb(oe),he=new bg(E,R,v,ie,j,d,c),ne=new rb(E,j,le),ge=new fb(A,Te,le,ie),Ne=new vg(A,oe,Te),ve=new Lg(A,oe,Te),Te.programs=W.programs,E.capabilities=le,E.extensions=oe,E.properties=me,E.renderLists=xe,E.shadowMap=ne,E.state=ie,E.info=Te}fe();let pe=new uh(E,A);this.xr=pe,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(T){T!==void 0&&(ue=T,this.setSize(Z,ce,!1))},this.getSize=function(T){return T.set(Z,ce)},this.setSize=function(T,U,H=!0){if(pe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,ce=U,t.width=Math.floor(T*ue),t.height=Math.floor(U*ue),H===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Z*ue,ce*ue).floor()},this.setDrawingBufferSize=function(T,U,H){Z=T,ce=U,ue=H,t.width=Math.floor(T*H),t.height=Math.floor(U*H),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(et)},this.setViewport=function(T,U,H,G){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,U,H,G),ie.viewport(k.copy(et).multiplyScalar(ue).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,U,H,G){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,U,H,G),ie.scissor(V.copy(tt).multiplyScalar(ue).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){ie.setScissorTest(lt=T)},this.setOpaqueSort=function(T){Ee=T},this.setTransparentSort=function(T){Ze=T},this.getClearColor=function(T){return T.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,H=!0){let G=0;if(T){let z=!1;if(M!==null){let de=M.texture.format;z=m.has(de)}if(z){let de=M.texture.type,Me=g.has(de),Pe=he.getClearColor(),Ae=he.getClearAlpha(),He=Pe.r,qe=Pe.g,Fe=Pe.b;Me?(x[0]=He,x[1]=qe,x[2]=Fe,x[3]=Ae,A.clearBufferuiv(A.COLOR,0,x)):(p[0]=He,p[1]=qe,p[2]=Fe,p[3]=Ae,A.clearBufferiv(A.COLOR,0,p))}else G|=A.COLOR_BUFFER_BIT}U&&(G|=A.DEPTH_BUFFER_BIT),H&&(G|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",F,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),he.dispose(),xe.dispose(),Le.dispose(),me.dispose(),R.dispose(),v.dispose(),j.dispose(),L.dispose(),ge.dispose(),W.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Vh),pe.removeEventListener("sessionend",Hh),qi.stop()};function F(T){T.preventDefault(),ql("WebGLRenderer: Context Lost."),C=!0}function B(){ql("WebGLRenderer: Context Restored."),C=!1;let T=Te.autoReset,U=ne.enabled,H=ne.autoUpdate,G=ne.needsUpdate,z=ne.type;fe(),Te.autoReset=T,ne.enabled=U,ne.autoUpdate=H,ne.needsUpdate=G,ne.type=z}function ee(T){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let U=T.target;U.removeEventListener("dispose",_e),Xe(U)}function Xe(T){nt(T),me.remove(T)}function nt(T){let U=me.get(T).programs;U!==void 0&&(U.forEach(function(H){W.releaseProgram(H)}),T.isShaderMaterial&&W.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,H,G,z,de){U===null&&(U=ft);let Me=z.isMesh&&z.matrixWorld.determinant()<0,Pe=ep(T,U,H,G,z);ie.setMaterial(G,Me);let Ae=H.index,He=1;if(G.wireframe===!0){if(Ae=Y.getWireframeAttribute(H),Ae===void 0)return;He=2}let qe=H.drawRange,Fe=H.attributes.position,st=qe.start*He,xt=(qe.start+qe.count)*He;de!==null&&(st=Math.max(st,de.start*He),xt=Math.min(xt,(de.start+de.count)*He)),Ae!==null?(st=Math.max(st,0),xt=Math.min(xt,Ae.count)):Fe!=null&&(st=Math.max(st,0),xt=Math.min(xt,Fe.count));let Nt=xt-st;if(Nt<0||Nt===1/0)return;L.setup(z,G,Pe,H,Ae);let Ft,yt=Ne;if(Ae!==null&&(Ft=O.get(Ae),yt=ve,yt.setIndex(Ft)),z.isMesh)G.wireframe===!0?(ie.setLineWidth(G.wireframeLinewidth*Q()),yt.setMode(A.LINES)):yt.setMode(A.TRIANGLES);else if(z.isLine){let Be=G.linewidth;Be===void 0&&(Be=1),ie.setLineWidth(Be*Q()),z.isLineSegments?yt.setMode(A.LINES):z.isLineLoop?yt.setMode(A.LINE_LOOP):yt.setMode(A.LINE_STRIP)}else z.isPoints?yt.setMode(A.POINTS):z.isSprite&&yt.setMode(A.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Wr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))yt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Be=z._multiDrawStarts,At=z._multiDrawCounts,dt=z._multiDrawCount,Sn=Ae?O.get(Ae).bytesPerElement:1,Tr=me.get(G).currentProgram.getUniforms();for(let En=0;En<dt;En++)Tr.setValue(A,"_gl_DrawID",En),yt.render(Be[En]/Sn,At[En])}else if(z.isInstancedMesh)yt.renderInstances(st,Nt,z.count);else if(H.isInstancedBufferGeometry){let Be=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,At=Math.min(H.instanceCount,Be);yt.renderInstances(st,Nt,At)}else yt.render(st,Nt)};function $t(T,U,H){T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,To(T,U,H),T.side=Xn,T.needsUpdate=!0,To(T,U,H),T.side=_n):To(T,U,H)}this.compile=function(T,U,H=null){H===null&&(H=T),_=Le.get(H),_.init(U),w.push(_),H.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(_.pushLight(z),z.castShadow&&_.pushShadow(z))}),T!==H&&T.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(_.pushLight(z),z.castShadow&&_.pushShadow(z))}),_.setupLights();let G=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let de=z.material;if(de)if(Array.isArray(de))for(let Me=0;Me<de.length;Me++){let Pe=de[Me];$t(Pe,H,z),G.add(Pe)}else $t(de,H,z),G.add(de)}),_=w.pop(),G},this.compileAsync=function(T,U,H=null){let G=this.compile(T,U,H);return new Promise(z=>{function de(){if(G.forEach(function(Me){me.get(Me).currentProgram.isReady()&&G.delete(Me)}),G.size===0){z(T);return}setTimeout(de,10)}oe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Yt=null;function Qf(T){Yt&&Yt(T)}function Vh(){qi.stop()}function Hh(){qi.start()}let qi=new Nd;qi.setAnimationLoop(Qf),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(T){Yt=T,pe.setAnimationLoop(T),T===null?qi.stop():qi.start()},pe.addEventListener("sessionstart",Vh),pe.addEventListener("sessionend",Hh),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(U),U=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,U,M),_=Le.get(T,w.length),_.init(U),w.push(_),De.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(De,Wn,U.reversedDepth),Se=this.localClippingEnabled,te=Re.init(this.clippingPlanes,Se),b=xe.get(T,y.length),b.init(),y.push(b),pe.enabled===!0&&pe.isPresenting===!0){let de=E.xr.getDepthSensingMesh();de!==null&&Gc(de,U,-1/0,E.sortObjects)}Gc(T,U,0,E.sortObjects),b.finish(),E.sortObjects===!0&&b.sort(Ee,Ze),Oe=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Oe&&he.addToRenderList(b,T),this.info.render.frame++,te===!0&&Re.beginShadows();let H=_.state.shadowsArray;ne.render(H,T,U),te===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=b.opaque,z=b.transmissive;if(_.setupLights(),U.isArrayCamera){let de=U.cameras;if(z.length>0)for(let Me=0,Pe=de.length;Me<Pe;Me++){let Ae=de[Me];Wh(G,z,T,Ae)}Oe&&he.render(T);for(let Me=0,Pe=de.length;Me<Pe;Me++){let Ae=de[Me];Gh(b,T,Ae,Ae.viewport)}}else z.length>0&&Wh(G,z,T,U),Oe&&he.render(T),Gh(b,T,U);M!==null&&S===0&&(ye.updateMultisampleRenderTarget(M),ye.updateRenderTargetMipmap(M)),T.isScene===!0&&T.onAfterRender(E,T,U),L.resetDefaultState(),I=-1,N=null,w.pop(),w.length>0?(_=w[w.length-1],te===!0&&Re.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?b=y[y.length-1]:b=null};function Gc(T,U,H,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){G&&Ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);let Me=j.update(T),Pe=T.material;Pe.visible&&b.push(T,Me,Pe,H,Ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let Me=j.update(T),Pe=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ke.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ke.copy(Me.boundingSphere.center)),Ke.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(Pe)){let Ae=Me.groups;for(let He=0,qe=Ae.length;He<qe;He++){let Fe=Ae[He],st=Pe[Fe.materialIndex];st&&st.visible&&b.push(T,Me,st,H,Ke.z,Fe)}}else Pe.visible&&b.push(T,Me,Pe,H,Ke.z,null)}}let de=T.children;for(let Me=0,Pe=de.length;Me<Pe;Me++)Gc(de[Me],U,H,G)}function Gh(T,U,H,G){let{opaque:z,transmissive:de,transparent:Me}=T;_.setupLightsView(H),te===!0&&Re.setGlobalState(E.clippingPlanes,H),G&&ie.viewport(k.copy(G)),z.length>0&&Eo(z,U,H),de.length>0&&Eo(de,U,H),Me.length>0&&Eo(Me,U,H),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Wh(T,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[G.id]===void 0&&(_.state.transmissionRenderTarget[G.id]=new ii(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?hr:Zn,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let de=_.state.transmissionRenderTarget[G.id],Me=G.viewport||k;de.setSize(Me.z*E.transmissionResolutionScale,Me.w*E.transmissionResolutionScale);let Pe=E.getRenderTarget(),Ae=E.getActiveCubeFace(),He=E.getActiveMipmapLevel();E.setRenderTarget(de),E.getClearColor(K),re=E.getClearAlpha(),re<1&&E.setClearColor(16777215,.5),E.clear(),Oe&&he.render(H);let qe=E.toneMapping;E.toneMapping=vi;let Fe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),_.setupLightsView(G),te===!0&&Re.setGlobalState(E.clippingPlanes,G),Eo(T,H,G),ye.updateMultisampleRenderTarget(de),ye.updateRenderTargetMipmap(de),oe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let xt=0,Nt=U.length;xt<Nt;xt++){let Ft=U[xt],{object:yt,geometry:Be,material:At,group:dt}=Ft;if(At.side===_n&&yt.layers.test(G.layers)){let Sn=At.side;At.side=Kt,At.needsUpdate=!0,Xh(yt,H,G,Be,At,dt),At.side=Sn,At.needsUpdate=!0,st=!0}}st===!0&&(ye.updateMultisampleRenderTarget(de),ye.updateRenderTargetMipmap(de))}E.setRenderTarget(Pe,Ae,He),E.setClearColor(K,re),Fe!==void 0&&(G.viewport=Fe),E.toneMapping=qe}function Eo(T,U,H){let G=U.isScene===!0?U.overrideMaterial:null;for(let z=0,de=T.length;z<de;z++){let Me=T[z],{object:Pe,geometry:Ae,group:He}=Me,qe=Me.material;qe.allowOverride===!0&&G!==null&&(qe=G),Pe.layers.test(H.layers)&&Xh(Pe,U,H,Ae,qe,He)}}function Xh(T,U,H,G,z,de){T.onBeforeRender(E,U,H,G,z,de),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(E,U,H,G,T,de),z.transparent===!0&&z.side===_n&&z.forceSinglePass===!1?(z.side=Kt,z.needsUpdate=!0,E.renderBufferDirect(H,U,G,z,T,de),z.side=Xn,z.needsUpdate=!0,E.renderBufferDirect(H,U,G,z,T,de),z.side=_n):E.renderBufferDirect(H,U,G,z,T,de),T.onAfterRender(E,U,H,G,z,de)}function To(T,U,H){U.isScene!==!0&&(U=ft);let G=me.get(T),z=_.state.lights,de=_.state.shadowsArray,Me=z.state.version,Pe=W.getParameters(T,z.state,de,U,H),Ae=W.getProgramCacheKey(Pe),He=G.programs;G.environment=T.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(T.isMeshStandardMaterial?v:R).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",_e),He=new Map,G.programs=He);let qe=He.get(Ae);if(qe!==void 0){if(G.currentProgram===qe&&G.lightsStateVersion===Me)return Yh(T,Pe),qe}else Pe.uniforms=W.getUniforms(T),T.onBeforeCompile(Pe,E),qe=W.acquireProgram(Pe,Ae),He.set(Ae,qe),G.uniforms=Pe.uniforms;let Fe=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=Re.uniform),Yh(T,Pe),G.needsLights=np(T),G.lightsStateVersion=Me,G.needsLights&&(Fe.ambientLightColor.value=z.state.ambient,Fe.lightProbe.value=z.state.probe,Fe.directionalLights.value=z.state.directional,Fe.directionalLightShadows.value=z.state.directionalShadow,Fe.spotLights.value=z.state.spot,Fe.spotLightShadows.value=z.state.spotShadow,Fe.rectAreaLights.value=z.state.rectArea,Fe.ltc_1.value=z.state.rectAreaLTC1,Fe.ltc_2.value=z.state.rectAreaLTC2,Fe.pointLights.value=z.state.point,Fe.pointLightShadows.value=z.state.pointShadow,Fe.hemisphereLights.value=z.state.hemi,Fe.directionalShadowMap.value=z.state.directionalShadowMap,Fe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Fe.spotShadowMap.value=z.state.spotShadowMap,Fe.spotLightMatrix.value=z.state.spotLightMatrix,Fe.spotLightMap.value=z.state.spotLightMap,Fe.pointShadowMap.value=z.state.pointShadowMap,Fe.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=qe,G.uniformsList=null,qe}function qh(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=os.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Yh(T,U){let H=me.get(T);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function ep(T,U,H,G,z){U.isScene!==!0&&(U=ft),ye.resetTextureUnits();let de=U.fog,Me=G.isMeshStandardMaterial?U.environment:null,Pe=M===null?E.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:nr,Ae=(G.isMeshStandardMaterial?v:R).get(G.envMap||Me),He=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,qe=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Fe=!!H.morphAttributes.position,st=!!H.morphAttributes.normal,xt=!!H.morphAttributes.color,Nt=vi;G.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Nt=E.toneMapping);let Ft=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,yt=Ft!==void 0?Ft.length:0,Be=me.get(G),At=_.state.lights;if(te===!0&&(Se===!0||T!==N)){let on=T===N&&G.id===I;Re.setState(G,T,on)}let dt=!1;G.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==At.state.version||Be.outputColorSpace!==Pe||z.isBatchedMesh&&Be.batching===!1||!z.isBatchedMesh&&Be.batching===!0||z.isBatchedMesh&&Be.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Be.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Be.instancing===!1||!z.isInstancedMesh&&Be.instancing===!0||z.isSkinnedMesh&&Be.skinning===!1||!z.isSkinnedMesh&&Be.skinning===!0||z.isInstancedMesh&&Be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Be.instancingMorph===!1&&z.morphTexture!==null||Be.envMap!==Ae||G.fog===!0&&Be.fog!==de||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Re.numPlanes||Be.numIntersection!==Re.numIntersection)||Be.vertexAlphas!==He||Be.vertexTangents!==qe||Be.morphTargets!==Fe||Be.morphNormals!==st||Be.morphColors!==xt||Be.toneMapping!==Nt||Be.morphTargetsCount!==yt)&&(dt=!0):(dt=!0,Be.__version=G.version);let Sn=Be.currentProgram;dt===!0&&(Sn=To(G,U,z));let Tr=!1,En=!1,bs=!1,Rt=Sn.getUniforms(),dn=Be.uniforms;if(ie.useProgram(Sn.program)&&(Tr=!0,En=!0,bs=!0),G.id!==I&&(I=G.id,En=!0),Tr||N!==T){ie.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Rt.setValue(A,"projectionMatrix",T.projectionMatrix),Rt.setValue(A,"viewMatrix",T.matrixWorldInverse);let fn=Rt.map.cameraPosition;fn!==void 0&&fn.setValue(A,we.setFromMatrixPosition(T.matrixWorld)),le.logarithmicDepthBuffer&&Rt.setValue(A,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Rt.setValue(A,"isOrthographic",T.isOrthographicCamera===!0),N!==T&&(N=T,En=!0,bs=!0)}if(z.isSkinnedMesh){Rt.setOptional(A,z,"bindMatrix"),Rt.setOptional(A,z,"bindMatrixInverse");let on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Rt.setValue(A,"boneTexture",on.boneTexture,ye))}z.isBatchedMesh&&(Rt.setOptional(A,z,"batchingTexture"),Rt.setValue(A,"batchingTexture",z._matricesTexture,ye),Rt.setOptional(A,z,"batchingIdTexture"),Rt.setValue(A,"batchingIdTexture",z._indirectTexture,ye),Rt.setOptional(A,z,"batchingColorTexture"),z._colorsTexture!==null&&Rt.setValue(A,"batchingColorTexture",z._colorsTexture,ye));let Ln=H.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Ue.update(z,H,Sn),(En||Be.receiveShadow!==z.receiveShadow)&&(Be.receiveShadow=z.receiveShadow,Rt.setValue(A,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(dn.envMap.value=Ae,dn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(dn.envMapIntensity.value=U.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=mb()),En&&(Rt.setValue(A,"toneMappingExposure",E.toneMappingExposure),Be.needsLights&&tp(dn,bs),de&&G.fog===!0&&Ce.refreshFogUniforms(dn,de),Ce.refreshMaterialUniforms(dn,G,ue,ce,_.state.transmissionRenderTarget[T.id]),os.upload(A,qh(Be),dn,ye)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(os.upload(A,qh(Be),dn,ye),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Rt.setValue(A,"center",z.center),Rt.setValue(A,"modelViewMatrix",z.modelViewMatrix),Rt.setValue(A,"normalMatrix",z.normalMatrix),Rt.setValue(A,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let on=G.uniformsGroups;for(let fn=0,Wc=on.length;fn<Wc;fn++){let Yi=on[fn];ge.update(Yi,Sn),ge.bind(Yi,Sn)}}return Sn}function tp(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function np(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(T,U,H){let G=me.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),me.get(T.texture).__webglTexture=U,me.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let H=me.get(T);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};let ip=A.createFramebuffer();this.setRenderTarget=function(T,U=0,H=0){M=T,D=U,S=H;let G=!0,z=null,de=!1,Me=!1;if(T){let Ae=me.get(T);if(Ae.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(A.FRAMEBUFFER,null),G=!1;else if(Ae.__webglFramebuffer===void 0)ye.setupRenderTarget(T);else if(Ae.__hasExternalTextures)ye.rebindTextures(T,me.get(T.texture).__webglTexture,me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(Ae.__boundDepthTexture!==Fe){if(Fe!==null&&me.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Me=!0);let qe=me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[U])?z=qe[U][H]:z=qe[U],de=!0):T.samples>0&&ye.useMultisampledRTT(T)===!1?z=me.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?z=qe[H]:z=qe,k.copy(T.viewport),V.copy(T.scissor),q=T.scissorTest}else k.copy(et).multiplyScalar(ue).floor(),V.copy(tt).multiplyScalar(ue).floor(),q=lt;if(H!==0&&(z=ip),ie.bindFramebuffer(A.FRAMEBUFFER,z)&&G&&ie.drawBuffers(T,z),ie.viewport(k),ie.scissor(V),ie.setScissorTest(q),de){let Ae=me.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ae.__webglTexture,H)}else if(Me){let Ae=U;for(let He=0;He<T.textures.length;He++){let qe=me.get(T.textures[He]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+He,qe.__webglTexture,H,Ae)}}else if(T!==null&&H!==0){let Ae=me.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ae.__webglTexture,H)}I=-1},this.readRenderTargetPixels=function(T,U,H,G,z,de,Me,Pe=0){if(!(T&&T.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){ie.bindFramebuffer(A.FRAMEBUFFER,Ae);try{let He=T.textures[Pe],qe=He.format,Fe=He.type;if(!le.textureFormatReadable(qe)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Fe)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&H>=0&&H<=T.height-z&&(T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Pe),A.readPixels(U,H,G,z,Ge.convert(qe),Ge.convert(Fe),de))}finally{let He=M!==null?me.get(M).__webglFramebuffer:null;ie.bindFramebuffer(A.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,U,H,G,z,de,Me,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae)if(U>=0&&U<=T.width-G&&H>=0&&H<=T.height-z){ie.bindFramebuffer(A.FRAMEBUFFER,Ae);let He=T.textures[Pe],qe=He.format,Fe=He.type;if(!le.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,st),A.bufferData(A.PIXEL_PACK_BUFFER,de.byteLength,A.STREAM_READ),T.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Pe),A.readPixels(U,H,G,z,Ge.convert(qe),Ge.convert(Fe),0);let xt=M!==null?me.get(M).__webglFramebuffer:null;ie.bindFramebuffer(A.FRAMEBUFFER,xt);let Nt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await rd(A,Nt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,st),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,de),A.deleteBuffer(st),A.deleteSync(Nt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,H=0){let G=Math.pow(2,-H),z=Math.floor(T.image.width*G),de=Math.floor(T.image.height*G),Me=U!==null?U.x:0,Pe=U!==null?U.y:0;ye.setTexture2D(T,0),A.copyTexSubImage2D(A.TEXTURE_2D,H,0,0,Me,Pe,z,de),ie.unbindTexture()};let rp=A.createFramebuffer(),sp=A.createFramebuffer();this.copyTextureToTexture=function(T,U,H=null,G=null,z=0,de=null){de===null&&(z!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=z,z=0):de=0);let Me,Pe,Ae,He,qe,Fe,st,xt,Nt,Ft=T.isCompressedTexture?T.mipmaps[de]:T.image;if(H!==null)Me=H.max.x-H.min.x,Pe=H.max.y-H.min.y,Ae=H.isBox3?H.max.z-H.min.z:1,He=H.min.x,qe=H.min.y,Fe=H.isBox3?H.min.z:0;else{let Ln=Math.pow(2,-z);Me=Math.floor(Ft.width*Ln),Pe=Math.floor(Ft.height*Ln),T.isDataArrayTexture?Ae=Ft.depth:T.isData3DTexture?Ae=Math.floor(Ft.depth*Ln):Ae=1,He=0,qe=0,Fe=0}G!==null?(st=G.x,xt=G.y,Nt=G.z):(st=0,xt=0,Nt=0);let yt=Ge.convert(U.format),Be=Ge.convert(U.type),At;U.isData3DTexture?(ye.setTexture3D(U,0),At=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ye.setTexture2DArray(U,0),At=A.TEXTURE_2D_ARRAY):(ye.setTexture2D(U,0),At=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let dt=A.getParameter(A.UNPACK_ROW_LENGTH),Sn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Tr=A.getParameter(A.UNPACK_SKIP_PIXELS),En=A.getParameter(A.UNPACK_SKIP_ROWS),bs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ft.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ft.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,He),A.pixelStorei(A.UNPACK_SKIP_ROWS,qe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Fe);let Rt=T.isDataArrayTexture||T.isData3DTexture,dn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Ln=me.get(T),on=me.get(U),fn=me.get(Ln.__renderTarget),Wc=me.get(on.__renderTarget);ie.bindFramebuffer(A.READ_FRAMEBUFFER,fn.__webglFramebuffer),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,Wc.__webglFramebuffer);for(let Yi=0;Yi<Ae;Yi++)Rt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,me.get(T).__webglTexture,z,Fe+Yi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,me.get(U).__webglTexture,de,Nt+Yi)),A.blitFramebuffer(He,qe,Me,Pe,st,xt,Me,Pe,A.DEPTH_BUFFER_BIT,A.NEAREST);ie.bindFramebuffer(A.READ_FRAMEBUFFER,null),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||me.has(T)){let Ln=me.get(T),on=me.get(U);ie.bindFramebuffer(A.READ_FRAMEBUFFER,rp),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,sp);for(let fn=0;fn<Ae;fn++)Rt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ln.__webglTexture,z,Fe+fn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ln.__webglTexture,z),dn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,on.__webglTexture,de,Nt+fn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,on.__webglTexture,de),z!==0?A.blitFramebuffer(He,qe,Me,Pe,st,xt,Me,Pe,A.COLOR_BUFFER_BIT,A.NEAREST):dn?A.copyTexSubImage3D(At,de,st,xt,Nt+fn,He,qe,Me,Pe):A.copyTexSubImage2D(At,de,st,xt,He,qe,Me,Pe);ie.bindFramebuffer(A.READ_FRAMEBUFFER,null),ie.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else dn?T.isDataTexture||T.isData3DTexture?A.texSubImage3D(At,de,st,xt,Nt,Me,Pe,Ae,yt,Be,Ft.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(At,de,st,xt,Nt,Me,Pe,Ae,yt,Ft.data):A.texSubImage3D(At,de,st,xt,Nt,Me,Pe,Ae,yt,Be,Ft):T.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,de,st,xt,Me,Pe,yt,Be,Ft.data):T.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,de,st,xt,Ft.width,Ft.height,yt,Ft.data):A.texSubImage2D(A.TEXTURE_2D,de,st,xt,Me,Pe,yt,Be,Ft);A.pixelStorei(A.UNPACK_ROW_LENGTH,dt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Sn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Tr),A.pixelStorei(A.UNPACK_SKIP_ROWS,En),A.pixelStorei(A.UNPACK_SKIP_IMAGES,bs),de===0&&U.generateMipmaps&&A.generateMipmap(At),ie.unbindTexture()},this.initRenderTarget=function(T){me.get(T).__webglFramebuffer===void 0&&ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ye.setTextureCube(T,0):T.isData3DTexture?ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ye.setTexture2DArray(T,0):ye.setTexture2D(T,0),ie.unbindTexture()},this.resetState=function(){D=0,S=0,M=null,ie.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function kd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new wt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Bd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);let m=Bd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Bd(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new qt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let g=h.getComponent(f,m);a.setComponent(f+u,m,g)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var dh=new P(0,1,0),Pt=class i{constructor(e){this.m=e}static world(){return new i(new it)}static facade(e,t,n){let r=new it().makeBasis(t.clone().normalize(),dh,n.clone().normalize());return r.setPosition(e),new i(r)}segment(e,t,n,r,s=0){let o=Math.hypot(n,r),a=new P(n/o,0,r/o),c=new P(-r/o,0,n/o),l=new it().makeBasis(a,dh,c).setPosition(e,s,t);return new i(this.m.clone().multiply(l))}offset(e,t,n){return new i(this.m.clone().multiply(new it().makeTranslation(e,t,n)))}point(e,t,n){return new P(e,t,n).applyMatrix4(this.m)}},ls=class{constructor(){this.parts=new Map;this.objects=new Map;this.path=[]}section(e,t){this.path.push(e);try{return t()}finally{this.path.pop()}}at(e,t){let n=this.path;this.path=[...e];try{return t()}finally{this.path=n}}add(e,t,n,r=!1){let s=t.index?t.toNonIndexed():t;s!==t&&t.dispose();for(let l of Object.keys(s.attributes))l==="position"||l==="normal"||l==="uv"||r&&l==="color"||s.deleteAttribute(l);s.attributes.uv||s.setAttribute("uv",new je(new Float32Array(s.attributes.position.count*2),2)),s.clearGroups(),n&&s.applyMatrix4(n.m);let o=this.path.join("/"),a=this.parts.get(o);a||this.parts.set(o,a=new Map);let c=a.get(e);c||a.set(e,c=[]),c.push(s)}addObject(e){let t=this.path.join("/"),n=this.objects.get(t);n||this.objects.set(t,n=[]),n.push(e)}build(e,t,n){let r=new Un;r.name=e;let s=new Map([["",r]]),o=a=>{let c=s.get(a);if(c)return c;let l=a.lastIndexOf("/"),h=o(l<0?"":a.slice(0,l));return c=new Un,c.name=a.slice(l+1),h.add(c),s.set(a,c),c};for(let[a,c]of this.parts){let l=o(a);for(let[h,u]of c){let f=t[h];if(!f)throw new Error(`No material for "${h}"`);let d=kd(u,!1);if(!d)throw new Error(`Could not merge geometry for "${a}/${h}"`);u.forEach(x=>x.dispose()),d.computeBoundingSphere(),d.computeBoundingBox();let m=new vt(d,f);m.name=h;let g=!n.has(h);m.castShadow=g,m.receiveShadow=g,m.matrixAutoUpdate=!1,l.add(m)}}for(let[a,c]of this.objects)o(a).add(...c);return this.parts.clear(),this.objects.clear(),r}};function xr(i,e,t,n,r,s){let o=[],a=[],c=[],l=(u,f,d)=>{for(let m of[0,1,2,0,2,3])o.push(...u[m]),a.push(...f),c.push(...d[m])};l([[i,t,s],[e,t,s],[e,n,s],[i,n,s]],[0,0,1],[[i,t],[e,t],[e,n],[i,n]]),l([[e,t,r],[i,t,r],[i,n,r],[e,n,r]],[0,0,-1],[[-e,t],[-i,t],[-i,n],[-e,n]]),l([[e,t,s],[e,t,r],[e,n,r],[e,n,s]],[1,0,0],[[-s,t],[-r,t],[-r,n],[-s,n]]),l([[i,t,r],[i,t,s],[i,n,s],[i,n,r]],[-1,0,0],[[r,t],[s,t],[s,n],[r,n]]),l([[i,n,s],[e,n,s],[e,n,r],[i,n,r]],[0,1,0],[[i,-s],[e,-s],[e,-r],[i,-r]]),l([[i,t,r],[e,t,r],[e,t,s],[i,t,s]],[0,-1,0],[[i,r],[e,r],[e,s],[i,s]]);let h=new wt;return h.setAttribute("position",new je(o,3)),h.setAttribute("normal",new je(a,3)),h.setAttribute("uv",new je(c,2)),h}function Jn(i,e){let t=new P().subVectors(i[1],i[0]).cross(new P().subVectors(i[2],i[0])).normalize(),n=[],r=[],s=[];for(let a of[0,1,2,0,2,3])n.push(i[a].x,i[a].y,i[a].z),r.push(t.x,t.y,t.z),s.push(...e[a]);let o=new wt;return o.setAttribute("position",new je(n,3)),o.setAttribute("normal",new je(r,3)),o.setAttribute("uv",new je(s,2)),o}function fh(i,e,t,n){let r=new P().subVectors(e,i).cross(new P().subVectors(t,i)).normalize(),s=new wt;return s.setAttribute("position",new je([i.x,i.y,i.z,e.x,e.y,e.z,t.x,t.y,t.z],3)),s.setAttribute("normal",new je([r.x,r.y,r.z,r.x,r.y,r.z,r.x,r.y,r.z],3)),s.setAttribute("uv",new je(n.flat(),2)),s}function ae(i,e,t,n,r,s,o,a,c){r-n<1e-5||o-s<1e-5||c-a<1e-5||i.add(e,xr(n,r,s,o,a,c),t)}function On(i,e,t,n,r,s,o){let c=o.map(g=>({u0:Math.max(g.u0,n.u0),u1:Math.min(g.u1,n.u1),v0:Math.max(g.v0,n.v0),v1:Math.min(g.v1,n.v1)})).filter(g=>g.u1-g.u0>1e-6&&g.v1-g.v0>1e-6),l=g=>[...new Set(g.map(x=>Math.round(x*1e5)/1e5))].sort((x,p)=>x-p),h=l([n.u0,n.u1,...c.flatMap(g=>[g.u0,g.u1])]),u=l([n.v0,n.v1,...c.flatMap(g=>[g.v0,g.v1])]),f=(g,x)=>{let p=(h[g]+h[g+1])/2,b=(u[x]+u[x+1])/2;return!c.some(_=>p>_.u0&&p<_.u1&&b>_.v0&&b<_.v1)},d=[],m=(g,x)=>ae(i,e,t,h[g.ia],h[g.ib],u[g.j0],u[x],r,s);for(let g=0;g<u.length-1;g++){let x=[],p=-1;for(let _=0;_<h.length-1;_++)f(_,g)?p<0&&(p=_):p>=0&&(x.push([p,_]),p=-1);p>=0&&x.push([p,h.length-1]);let b=[];for(let[_,y]of x){let w=d.findIndex(E=>E.ia===_&&E.ib===y);w>=0?(b.push(d[w]),d.splice(w,1)):b.push({ia:_,ib:y,j0:g})}d.forEach(_=>m(_,g)),d=b}d.forEach(g=>m(g,u.length-1))}function xb(i,e,t,n=10,r=!1){let s=new P().subVectors(e,i),o=s.length(),a=new gn(t,t,o,n,1,r);return a.applyQuaternion(new mn().setFromUnitVectors(dh,s.normalize())),a.translate((i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2),a}function nn(i,e,t,n,r,s=10){let o=n.map(([a,c,l])=>new P(a,c,l));for(let a=0;a<o.length-1;a++)i.add(e,xb(o[a],o[a+1],r,s,!0),t);for(let a=0;a<o.length;a++){let c=new yi(r,s,Math.max(4,s/2));c.translate(o[a].x,o[a].y,o[a].z),i.add(e,c,t)}}function In(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var gb={stucco:[2,2],siding:[2.56,2.56],plinth:[1.6,.66],paving:[1.6,1.6],oak:[2.88,1.44],tiles:[1.2,1.2],majolica:[.8,.8],zellige:[.8,.8]};function rn(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("2D canvas not available");return[t,n]}function ci(i,e,t,n,r=!0){let[s,o]=gb[i],a=(c,l)=>{let h=new Vt(c);return h.wrapS=h.wrapT=Vr,h.repeat.set(1/s,1/o),h.colorSpace=l?Zt:$n,h.anisotropy=n,h.flipY=r,h.needsUpdate=!0,h};return{map:a(e,!0),bump:t?a(t,!1):void 0,size:s}}function xo(i,e,t,n=e){return ph(i,i,e,n,t)}function ph(i,e,t,n,r){let s=Array.from({length:t*n},()=>r()),o=new Float32Array(i*e),a=c=>c*c*(3-2*c);for(let c=0;c<e;c++){let l=c/e*n,h=Math.floor(l),u=a(l-h);for(let f=0;f<i;f++){let d=f/i*t,m=Math.floor(d),g=a(d-m),x=(_,y)=>s[y%n*t+_%t|0],p=x(m,h)+(x(m+1,h)-x(m,h))*g,b=x(m,h+1)+(x(m+1,h+1)-x(m,h+1))*g;o[c*i+f]=p+(b-p)*u}}return o}function Vd(i){let t=In(11),n=xo(512,6,t),r=xo(512,24,t),[s,o]=rn(512,512),[a,c]=rn(512,512),l=o.createImageData(512,512),h=c.createImageData(512,512);for(let u=0;u<512*512;u++){let f=t(),d=236+(n[u]-.5)*10+(r[u]-.5)*8+(f-.5)*10;l.data[u*4]=d,l.data[u*4+1]=d,l.data[u*4+2]=d-1,l.data[u*4+3]=255;let m=128+(f-.5)*150+(r[u]-.5)*60;h.data[u*4]=h.data[u*4+1]=h.data[u*4+2]=m,h.data[u*4+3]=255}return o.putImageData(l,0,0),c.putImageData(h,0,0),ci("stucco",s,a,i)}function Hd(i){let r=In(23),s=xo(512,6,r,128),o=xo(512,3,r,24),[a,c]=rn(512,512),[l,h]=rn(512,512),u=c.createImageData(512,512),f=h.createImageData(512,512),d=Array.from({length:16},()=>({tone:(r()-.5)*8,warm:(r()-.5)*6,phase:Math.floor(r()*512),joints:r()<.2?[Math.floor(r()*512)]:[]}));for(let m=0;m<512;m++){let g=d[Math.floor(m/32)],x=m%32/32;for(let p=0;p<512;p++){let b=m*512+p,_=(p+g.phase)%512,y=s[m*512+_]*.6+o[m*512+_]*.4,w=o[(m+7)%512*512+_],E=142+g.tone+(y-.5)*18+w*6+g.warm,C=119+g.tone*.85+(y-.5)*15+w*5,D=105+g.tone*.8+(y-.5)*12+w*4-g.warm*.5,S=150-x*40+(y-.5)*20;x>.92?(E*=.58,C*=.58,D*=.58,S=20):x<.06&&(E*=1.08,C*=1.08,D*=1.08,S=200),g.joints.some(M=>Math.abs(p-M)<1)&&(E*=.72,C*=.72,D*=.72,S=60),u.data[b*4]=E,u.data[b*4+1]=C,u.data[b*4+2]=D,u.data[b*4+3]=255,f.data[b*4]=f.data[b*4+1]=f.data[b*4+2]=S,f.data[b*4+3]=255}}return c.putImageData(u,0,0),h.putImageData(f,0,0),ci("siding",a,l,i)}function Gd(i){let n=In(5),[r,s]=rn(512,212),[o,a]=rn(512,212);s.fillStyle="#5d5f60",s.fillRect(0,0,512,212),a.fillStyle="#202020",a.fillRect(0,0,512,212);let c=6,l=212/c;for(let u=0;u<c;u++){let f=-n()*120;for(;f<512;){let d=90+n()*70,m=118+n()*34;s.fillStyle=`rgb(${m},${m+1},${m+2})`;let g=u*l+2;for(let x of[0,-512,512])s.fillRect(f+x+2,g,d-4,l-4),a.fillStyle=`rgb(${150+n()*60},150,150)`,a.fillRect(f+x+2,g,d-4,l-4);f+=d}}let h=s.getImageData(0,0,512,212);for(let u=0;u<512*212;u++){let f=(n()-.5)*18;h.data[u*4]+=f,h.data[u*4+1]+=f,h.data[u*4+2]+=f}return s.putImageData(h,0,0),ci("plinth",r,o,i)}function Wd(i){let t=In(9),[n,r]=rn(512,512),[s,o]=rn(512,512);r.fillStyle="#6f6d6a",r.fillRect(0,0,512,512),o.fillStyle="#303030",o.fillRect(0,0,512,512);let a=512/8;for(let l=0;l<8;l++)for(let h=0;h<8;h++){let u=(h+l)%2===0;for(let f=0;f<2;f++){let d=150+t()*28;r.fillStyle=`rgb(${d+2},${d+1},${d})`,o.fillStyle=`rgb(${170+t()*50},0,0)`;let[m,g,x,p]=u?[h*a+f*a/2,l*a,a/2,a]:[h*a,l*a+f*a/2,a,a/2];r.fillRect(m+1.5,g+1.5,x-3,p-3),o.fillRect(m+1.5,g+1.5,x-3,p-3)}}let c=r.getImageData(0,0,512,512);for(let l=0;l<512*512;l++){let h=(t()-.5)*14;c.data[l*4]+=h,c.data[l*4+1]+=h,c.data[l*4+2]+=h}return r.putImageData(c,0,0),ci("paving",n,s,i)}function Xd(i){let s=In(31),o=ph(1024,512,12,160,s),a=ph(1024,512,5,32,s),[c,l]=rn(1024,512),[h,u]=rn(1024,512),f=l.createImageData(1024,512),d=u.createImageData(1024,512),m=Array.from({length:8},()=>{let g=s()*1024,x=[g];for(let b=g+1024*(.31+s()*.45);b<g+1024*.69;b+=1024*(.31+s()*.45))x.push(b);let p=x.map(b=>Math.floor(b)%1024).sort((b,_)=>b-_);return{joints:p,tones:p.map(()=>(s()-.5)*14),warm:p.map(()=>(s()-.5)*6),phase:Math.floor(s()*1024)}});for(let g=0;g<512;g++){let x=m[Math.floor(g/64)],p=g%64/64;for(let b=0;b<1024;b++){let _=g*1024+b,y=x.joints.length-1;for(let V=0;V<x.joints.length;V++)b>=x.joints[V]&&(y=V);let w=(b+x.phase)%1024,E=o[g*1024+w]*.65+a[g*1024+w]*.35,C=x.tones[y],D=x.warm[y],S=190+C+(E-.5)*22+D,M=166+C*.92+(E-.5)*19,I=136+C*.85+(E-.5)*15-D*.5,N=150+(E-.5)*30;(p<.03||x.joints.some(V=>Math.abs(b-V)<1))&&(S*=.7,M*=.68,I*=.66,N=40),f.data[_*4]=S,f.data[_*4+1]=M,f.data[_*4+2]=I,f.data[_*4+3]=255,d.data[_*4]=d.data[_*4+1]=d.data[_*4+2]=N,d.data[_*4+3]=255}}return l.putImageData(f,0,0),u.putImageData(d,0,0),ci("oak",c,h,i)}function qd(i){let t=In(47),n=xo(512,10,t),[r,s]=rn(512,512),[o,a]=rn(512,512),c=s.createImageData(512,512),l=a.createImageData(512,512),h=512/2,u=Array.from({length:4},()=>(t()-.5)*8);for(let f=0;f<512;f++)for(let d=0;d<512;d++){let m=f*512+d,g=d%h,x=f%h,p=g<1.5||x<1.5||g>h-1.5||x>h-1.5,b=u[(Math.floor(f/h)*2+Math.floor(d/h))%4],_=p?168:222+b+(n[m]-.5)*12+(t()-.5)*3;c.data[m*4]=_,c.data[m*4+1]=_-2,c.data[m*4+2]=_-6,c.data[m*4+3]=255,l.data[m*4]=l.data[m*4+1]=l.data[m*4+2]=p?30:170,l.data[m*4+3]=255}return s.putImageData(c,0,0),a.putImageData(l,0,0),ci("tiles",r,o,i)}function Yd(i){let r=In(53),[s,o]=rn(512,512),[a,c]=rn(512,512),l="#2c5592",h="#e3b13d",u="#4f8458";for(let g=0;g<4;g++)for(let x=0;x<4;x++){let p=236+(r()-.5)*8;o.fillStyle=`rgb(${p+6},${p},${p-14})`,o.fillRect(x*128,g*128,128,128)}let f=(g,x,p,b)=>{o.beginPath(),o.arc(g,x,p,0,Math.PI*2),o.fillStyle=b,o.fill()},d=(g,x,p,b,_,y)=>{o.beginPath(),o.ellipse(g,x,p,b,_,0,Math.PI*2),o.fillStyle=y,o.fill()};for(let g=0;g<=4;g++)for(let x=0;x<=4;x++)f(x*128,g*128,128*.3,l),f(x*128,g*128,128*.21,h),f(x*128,g*128,128*.07,l);for(let g=0;g<4;g++)for(let x=0;x<4;x++){let p=x*128+64,b=g*128+128/2;for(let _=0;_<4;_++){let y=Math.PI/4+_*Math.PI/2;d(p+Math.cos(y)*128*.15,b+Math.sin(y)*128*.15,128*.14,128*.065,y,l);let w=_*Math.PI/2;d(p+Math.cos(w)*128*.2,b+Math.sin(w)*128*.2,128*.085,128*.035,w,u)}f(p,b,128*.075,h),f(p,b,128*.03,l)}let m=o.getImageData(0,0,512,512);for(let g=0;g<512*512;g++){let x=(r()-.5)*10;m.data[g*4]+=x,m.data[g*4+1]+=x,m.data[g*4+2]+=x}o.putImageData(m,0,0),o.fillStyle="#cdc6b8",c.fillStyle="#b4b4b4",c.fillRect(0,0,512,512);for(let g=0;g<4;g++)o.fillRect(g*128-1,0,2,512),o.fillRect(0,g*128-1,512,2);o.fillRect(511,0,1,512),o.fillRect(0,511,512,1),c.fillStyle="#1e1e1e";for(let g=0;g<=4;g++)c.fillRect(g*128-1.5,0,3,512),c.fillRect(0,g*128-1.5,512,3);return ci("majolica",s,a,i)}function Zd(i){let r=In(61),[s,o]=rn(512,512),[a,c]=rn(512,512);o.fillStyle="#cfcac2",o.fillRect(0,0,512,512),c.fillStyle="#202020",c.fillRect(0,0,512,512);let l=1.5;for(let u=0;u<8;u++)for(let f=0;f<8;f++){let d=Math.min(255,214+r()*36),m=Math.max(0,d-18-r()*14),g=r()*Math.PI*2,x=f*64,p=u*64,b=o.createLinearGradient(x+64/2-Math.cos(g)*64/2,p+64/2-Math.sin(g)*64/2,x+64/2+Math.cos(g)*64/2,p+64/2+Math.sin(g)*64/2);b.addColorStop(0,`rgb(${d},${d},${d})`),b.addColorStop(1,`rgb(${m},${m},${m})`),o.fillStyle=b,o.fillRect(x+l,p+l,64-2*l,64-2*l);let _=150+r()*60;c.fillStyle=`rgb(${_},${_},${_})`,c.fillRect(x+l,p+l,64-2*l,64-2*l)}let h=o.getImageData(0,0,512,512);for(let u=0;u<512*512;u++){let f=(r()-.5)*6;h.data[u*4]+=f,h.data[u*4+1]+=f,h.data[u*4+2]+=f}return o.putImageData(h,0,0),ci("zellige",s,a,i)}function mh(i,e,t=e){let n=i.clone();return n.repeat.set(1/e,1/t),n.needsUpdate=!0,n}var _b=["siding","plinth","paving","oak","tiles","majolica","zellige"],gh=new Map,xh=new Map,Kd=(i,e)=>`${i}${e?"-bump":""}.webp`;async function $d(i){let e=await fetch(i);if(!e.ok)throw new Error(`${i}: HTTP ${e.status}`);let t=await e.blob();if(typeof createImageBitmap=="function")try{return await createImageBitmap(t)}catch{}let n=new Image,r=URL.createObjectURL(t);try{return n.src=r,await n.decode(),n}finally{URL.revokeObjectURL(r)}}function Jd(i,e){if(typeof location<"u"&&location.protocol==="file:")return Promise.resolve();let t=[...new Set(i)].filter(n=>_b.includes(n)).map(n=>{if(gh.has(n))return Promise.resolve();let r=xh.get(n);return r||(r=Promise.all([$d(e+Kd(n,!1)),$d(e+Kd(n,!0))]).then(([s,o])=>{gh.set(n,{map:s,bump:o})}).catch(s=>{console.warn(`Pre-rendered texture "${n}" unavailable; generating it instead.`,s)}).finally(()=>xh.delete(n)),xh.set(n,r)),r});return Promise.all(t).then(()=>{})}function jd(i,e){let t=gh.get(i);return t?ci(i,t.map,t.bump,e,!1):null}var Dn={render:{color:"#f3f1ec",roughness:.95,texture:"stucco",bumpScale:.5},renderGray:{color:"#6b6f76",roughness:.9,texture:"stucco",bumpScale:.5},wood:{color:"#ffffff",roughness:.82,texture:"siding",bumpScale:1},stone:{color:"#ffffff",roughness:.9,texture:"plinth",bumpScale:1},concrete:{color:"#74777c",roughness:.88,texture:"stucco",bumpScale:.35},terrace:{color:"#bdbbb6",roughness:.85,texture:"stucco",tile:3,bumpScale:.15},deck:{color:"#a9a8a4",roughness:.85,texture:"stucco",tile:3,bumpScale:.15},paving:{color:"#ffffff",roughness:.88,texture:"paving",bumpScale:.7},woodDark:{color:"#8c7768",roughness:.8,texture:"siding",tile:1.8,bumpScale:1},soffit:{color:"#d2b8a4",roughness:.85,texture:"siding",tile:1.6,bumpScale:.6},fascia:{color:"#b9a08d",roughness:.82,texture:"siding",tile:1.2,bumpScale:.4},frame:{color:"#734f37",roughness:.55},sill:{color:"#c9cbcc",roughness:.45,metalness:.35},steel:{color:"#c6cacd",roughness:.3,metalness:.9},darkSteel:{color:"#3c4146",roughness:.45,metalness:.7},zinc:{color:"#9ca1a6",roughness:.4,metalness:.65},aluFin:{color:"#cdbb9d",roughness:.42,metalness:.55},aluFrame:{color:"#7d8287",roughness:.48,metalness:.55},spandrel:{color:"#3d3a38",roughness:.6,metalness:.3},roof:{color:"#63282d",roughness:.55,metalness:.15,doubleSide:!0},roofRib:{color:"#6e2e33",roughness:.5,metalness:.15},chimney:{color:"#c3c1bc",roughness:.9,texture:"stucco",bumpScale:.4},glass:{color:"#6f838d",roughness:.03,metalness:.5,glass:{opacity:.8,envMapIntensity:1.45},doubleSide:!0,shadows:!1},railGlass:{color:"#eef2f3",roughness:.25,metalness:.05,glass:{opacity:.5,envMapIntensity:1},doubleSide:!0,shadows:!1},interior:{color:"#4a433d",roughness:1,vertexColors:!0,shadows:!1},interiorLit:{color:"#9a8470",roughness:1,vertexColors:!0,emissive:"#ffb46e",emissiveIntensity:.28,shadows:!1},stairInterior:{color:"#9a938a",roughness:1,vertexColors:!0,emissive:"#ffcc90",emissiveIntensity:.1,shadows:!1}};function _h(i){return new Set(Object.entries(i).filter(([,e])=>e.shadows===!1).map(([e])=>e))}var Qd=_h(Dn),bb={stucco:Vd,siding:Hd,plinth:Gd,paving:Wd,oak:Xd,tiles:qd,majolica:Yd,zellige:Zd};function ef(i){return[...new Set(Object.values(i).flatMap(e=>e.texture?[e.texture]:[]))]}function tf(i,e=Dn){let t=new Map,n=new Map,r=(a,c)=>{if(!t.has(a))try{t.set(a,jd(a,i)??bb[a](i))}catch(f){console.warn(`Texture "${a}" unavailable, using plain colour`,f),t.set(a,null)}let l=t.get(a);if(!l)return null;if(c===void 0||c===l.size)return{map:l.map,bump:l.bump};let h=`${a}@${c}`,u=n.get(h);if(!u){let f=c*l.map.repeat.x/l.map.repeat.y;u={map:mh(l.map,c,f),bump:l.bump?mh(l.bump,c,f):void 0},n.set(h,u)}return u},s=a=>{let c={color:a.color,roughness:a.roughness,metalness:a.metalness??0,side:a.doubleSide?_n:Xn,vertexColors:a.vertexColors??!1};if(a.glass)return new no({...c,transparent:!0,opacity:a.glass.opacity,envMapIntensity:a.glass.envMapIntensity,depthWrite:!1});let l=new es(c);a.emissive&&(l.emissive.set(a.emissive),l.emissiveIntensity=a.emissiveIntensity??1);let h=a.texture?r(a.texture,a.tile):null;return h&&(a.reliefOnly||(l.map=h.map),h.bump&&(l.bumpMap=h.bump,l.bumpScale=a.bumpScale??1)),l},o={};for(let[a,c]of Object.entries(e))o[a]=s(c),o[a].name=a;return o}var nf={type:"change"},yh={type:"start"},sf={type:"end"},Ec=new Ii,rf=new Fn,yb=Math.cos(70*mt.DEG2RAD),Wt=new P,yn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bh=1e-6,Tc=class extends oo{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new mn,this._lastTargetPosition=new P,this._quat=new mn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pn,this._sphericalDelta=new Pn,this._scale=1,this._panOffset=new P,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new P,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mb.bind(this),this._onPointerDown=vb.bind(this),this._onPointerUp=Sb.bind(this),this._onContextMenu=Pb.bind(this),this._onMouseWheel=wb.bind(this),this._onKeyDown=Ab.bind(this),this._onTouchStart=Rb.bind(this),this._onTouchMove=Cb.bind(this),this._onMouseDown=Eb.bind(this),this._onMouseMove=Tb.bind(this),this._interceptControlDown=Ib.bind(this),this._interceptControlUp=Db.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nf),this.update(),this.state=gt.NONE}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=yn:n>Math.PI&&(n-=yn),r<-Math.PI?r+=yn:r>Math.PI&&(r-=yn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Wt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ec.origin.copy(this.object.position),Ec.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ec.direction))<yb?this.object.lookAt(this.target):(rf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ec.intersectPlane(rf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bh||this._lastTargetPosition.distanceToSquared(this.target)>bh?(this.dispatchEvent(nf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yn/60*this.autoRotateSpeed*e:yn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Wt.copy(r).sub(this.target);let s=Wt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function vb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Mb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sf),this.state=gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Eb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(yh)}function Tb(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function wb(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(yh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sf))}function Ab(i){this.enabled!==!1&&this._handleKeyDown(i)}function Rb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(yh)}function Cb(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function Pb(i){this.enabled!==!1&&i.preventDefault()}function Ib(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Db(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var vh=mt.degToRad;function of(i,e,t){let n=new Tc(i,e);return n.enableDamping=!0,n.dampingFactor=t.damping,n.rotateSpeed=t.rotateSpeed,n.zoomSpeed=t.zoomSpeed,n.panSpeed=t.panSpeed,n.screenSpacePanning=!0,n.minDistance=t.minDistance,n.minPolarAngle=vh(t.minPolar),n.autoRotate=t.autoRotate,n.zoomToCursor=!1,n}var wc=class{constructor(e,t,n,r){this.controls=e;this.keepOut=t;this.C=r;let s=r.panSlack;this.targetMin=new P(n.min.x-s,r.minTargetY,n.min.z-s),this.targetMax=new P(n.max.x+s,n.max.y,n.max.z+s)}setMaxDistance(e){this.controls.maxDistance=e}beforeUpdate(){let e=this.C,t=this.controls.target,n=this.controls.object.position.distanceTo(t),r=mt.clamp((t.y-e.minEyeHeight)/Math.max(n,.001),-1,1);this.controls.maxPolarAngle=Math.min(vh(e.maxPolar),Math.PI/2+Math.asin(r))}afterUpdate(){let e=this.C,t=this.controls.object,n=this.controls.target,r=!1;n.clone().clamp(this.targetMin,this.targetMax).equals(n)||(n.clamp(this.targetMin,this.targetMax),r=!0);let s=t.position;s.y<e.minEyeHeight*.5&&(s.y=e.minEyeHeight*.5,r=!0);let o=this.keepOut.walls;if(o.containsPoint(s)){let c=[[s.x-o.min.x,new P(o.min.x-s.x,0,0)],[o.max.x-s.x,new P(o.max.x-s.x,0,0)],[s.z-o.min.z,new P(0,0,o.min.z-s.z)],[o.max.z-s.z,new P(0,0,o.max.z-s.z)]];this.keepOut.topExit&&c.push([o.max.y-s.y,new P(0,o.max.y-s.y,0)]),c.sort((l,h)=>l[0]-h[0]),s.add(c[0][1]),r=!0}let a=this.keepOut.roofTop(s.x,s.z);return a!==null&&s.y>o.max.y-.3&&s.y<a+e.roofClearance&&(s.y=a+e.roofClearance,r=!0),r&&t.lookAt(n),r}};function af(i,e,t,n,r){let s=new Pn,o=new P,a=(h,u,f)=>{o.copy(e.object.position).sub(e.target),s.setFromVector3(o),s.theta+=h,s.phi=mt.clamp(s.phi+u,e.minPolarAngle,e.maxPolarAngle),s.radius=mt.clamp(s.radius*f,e.minDistance,e.maxDistance),o.setFromSpherical(s),e.object.position.copy(e.target).add(o),e.object.lookAt(e.target),t()},c=vh(r.keyRotate),l=h=>{if(!(h.altKey||h.ctrlKey||h.metaKey)){switch(h.key){case"ArrowLeft":a(-c,0,1);break;case"ArrowRight":a(c,0,1);break;case"ArrowUp":a(0,-c,1);break;case"ArrowDown":a(0,c,1);break;case"+":case"=":a(0,0,1/r.keyZoom);break;case"-":case"_":a(0,0,r.keyZoom);break;case"r":case"R":case"Home":case"0":n();break;default:return}h.preventDefault()}};return i.addEventListener("keydown",l),()=>i.removeEventListener("keydown",l)}function cf(i,e){let t=new Map,n=!1,r=null,s=c=>{t.set(c.pointerId,{x:c.clientX,y:c.clientY,t:c.timeStamp}),t.size>1&&(n=!0)},o=c=>{let l=t.get(c.pointerId);if(t.delete(c.pointerId),!l)return;let h=n;if(t.size===0&&(n=!1),h||c.button>0)return;if(!(c.timeStamp-l.t<300&&Math.hypot(c.clientX-l.x,c.clientY-l.y)<10)){r=null;return}r&&c.timeStamp-r.t<380&&Math.hypot(c.clientX-r.x,c.clientY-r.y)<40?(r=null,e()):r={x:c.clientX,y:c.clientY,t:c.timeStamp}},a=c=>{t.delete(c.pointerId),t.size===0&&(n=!1)};return i.addEventListener("pointerdown",s),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",a),()=>{i.removeEventListener("pointerdown",s),i.removeEventListener("pointerup",o),i.removeEventListener("pointercancel",a)}}var lf=mt.degToRad;function Ac(i,e){let t=lf(i),n=lf(e);return new P(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n))}function Mh(i){return Ac(i.sunAzimuth,i.sunElevation)}function hf(i,e){let t=new ir,n=new xn({side:Kt,depthWrite:!1,uniforms:{zenith:{value:new Ye("#3d72b8")},sky:{value:new Ye("#8fb6dc")},horizon:{value:new Ye("#e7e3dc")},band:{value:new Ye("#5b6058")},ground:{value:new Ye("#7b786f")},sunDir:{value:e}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 zenith, sky, horizon, band, ground, sunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(horizon, sky, smoothstep(0.0, 0.25, h));
        col = mix(col, zenith, smoothstep(0.25, 0.9, h));
        // distant, featureless landscape band just above the horizon
        col = mix(col, band, (1.0 - smoothstep(0.0, 0.05, h)) * step(-0.002, h) * 0.85);
        col = mix(col, ground, smoothstep(0.0, -0.03, h));
        // sun glow
        float s = max(dot(d, normalize(sunDir)), 0.0);
        col += vec3(1.0, 0.9, 0.75) * (pow(s, 64.0) * 6.0 + pow(s, 6.0) * 0.25);
        gl_FragColor = vec4(col, 1.0);
      }`}),r=new vt(new yi(100,64,32),n);t.add(r);let s=new as(i),o=s.fromScene(t,.01);return s.dispose(),r.geometry.dispose(),n.dispose(),o.texture}function uf(i,e,t){let n=Mh(t),r=i.getCenter(new P),s=i.getBoundingSphere(new ri).radius,o=new so(t.skyColor,t.groundColor,t.fillIntensity),a=new ts(t.sunColor,t.sunIntensity);a.position.copy(r).addScaledVector(n,s*3),a.target.position.copy(r),a.castShadow=!0,a.shadow.mapSize.set(e,e);let c=new ar;c.position.copy(a.position),c.lookAt(r),c.updateMatrixWorld(!0);let l=c.matrixWorldInverse,h=new P(1/0,1/0,1/0),u=new P(-1/0,-1/0,-1/0),f=new P;for(let x=0;x<8;x++){f.set(x&1?i.max.x:i.min.x,x&2?i.max.y:i.min.y,x&4?i.max.z:i.min.z);let p=f.clone().addScaledVector(n,-f.y/n.y);for(let b of[f,p]){let _=b.clone().applyMatrix4(l);h.min(_),u.max(_)}}let d=.5,m=a.shadow.camera;m.left=h.x-d,m.right=u.x+d,m.bottom=h.y-d,m.top=u.y+d,m.near=Math.max(.1,-u.z-d),m.far=-h.z+d,m.updateProjectionMatrix(),a.shadow.bias=-3e-4,a.shadow.normalBias=.02,a.shadow.radius=t.shadowRadius;let g=new ts("#e1dfd8",t.bounceIntensity);return g.position.copy(r).add(new P(-n.x,-1,-n.z).multiplyScalar(s)),g.target.position.copy(r),{sun:a,hemi:o,bounce:g}}function df(i,e){let t=new Un;t.name="Ground";let n=(i.min.x+i.max.x)/2,r=(i.min.z+i.max.z)/2,s=new to({color:0,opacity:e.shadowOpacity,depthWrite:!1});s.onBeforeCompile=d=>{d.uniforms.uFade={value:new Tt(n,r,e.fadeInner,e.fadeOuter)},d.uniforms.uTint={value:e.tint},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGroundPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGroundPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGroundPos;
uniform vec4 uFade;
uniform float uTint;`).replace("gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );",`float fade = 1.0 - smoothstep(uFade.z, uFade.w, length(vGroundPos.xz - uFade.xy));
        float sh = opacity * (1.0 - getShadowMask());
        gl_FragColor = vec4(color, (sh + uTint * (1.0 - sh)) * fade);`)};let o=new vt(new Di(e.fadeOuter*2.2,e.fadeOuter*2.2).rotateX(-Math.PI/2),s);o.position.set(n,0,r),o.receiveShadow=!0,o.renderOrder=-2,o.name="shadowCatcher",t.add(o);let a=e.contactSpread,c=i.max.x-i.min.x+2*a,l=i.max.z-i.min.z+2*a,h=256,u=document.createElement("canvas");u.width=u.height=h;let f=u.getContext("2d");if(f){let d=f.createImageData(h,h),m=(p,b)=>{let _=Math.min(p,b-p),y=Math.min(1,Math.max(0,_/a));return y*y*(3-2*y)};for(let p=0;p<h;p++)for(let b=0;b<h;b++){let _=m((b+.5)/h*c,c)*m((p+.5)/h*l,l),y=(p*h+b)*4;d.data[y]=d.data[y+1]=d.data[y+2]=0,d.data[y+3]=Math.round(255*_)}f.putImageData(d,0,0);let g=new Hs(u),x=new vt(new Di(c,l).rotateX(-Math.PI/2),new _i({map:g,transparent:!0,opacity:e.contactOpacity,depthWrite:!1,toneMapped:!1}));x.position.set(n,.004,r),x.renderOrder=-1,x.name="contactShadow",t.add(x)}return t}function ff(i,e=.4){i.updateMatrixWorld(!0);let t=new Set,n=[],r=new P,s=o=>Math.round(o/e)+1024;return i.traverse(o=>{if(!(o instanceof vt)||o instanceof bi||!o.visible||o.parent?.name==="Interiors"||pf(o))return;let a=o.geometry.attributes.position;for(let c=0;c<a.count;c++){r.fromBufferAttribute(a,c).applyMatrix4(o.matrixWorld);let l=s(r.x)+s(r.y)*2048+s(r.z)*4194304;t.has(l)||(t.add(l),n.push(r.x,r.y,r.z))}}),new Float32Array(n)}function pf(i){for(let e=i;e;e=e.parent)if(e.userData.noFit)return!0;return!1}function mf(i){i.updateMatrixWorld(!0);let e=new Ut;return i.traverse(t=>{t instanceof vt&&!pf(t)&&e.expandByObject(t,!1)}),e}function xf(i,e,t,n,r){let s=e.clone().normalize().negate(),o=new P().crossVectors(s,new P(0,1,0));o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize();let a=new P().crossVectors(o,s).normalize(),c=Math.tan(mt.degToRad(t)/2)*(1-r),l=c*n,h=new Ut,u=new P;for(let g=0;g<i.length;g+=3)h.expandByPoint(u.set(i[g],i[g+1],i[g+2]));let f=h.getCenter(new P),d=()=>{let g=0;for(let x=0;x<i.length;x+=3){u.set(i[x]-f.x,i[x+1]-f.y,i[x+2]-f.z);let p=u.dot(o),b=u.dot(a),_=u.dot(s);g=Math.max(g,Math.abs(p)/l-_,Math.abs(b)/c-_)}return g},m=d();for(let g=0;g<6;g++){let x=1/0,p=-1/0,b=1/0,_=-1/0;for(let E=0;E<i.length;E+=3){u.set(i[E]-f.x,i[E+1]-f.y,i[E+2]-f.z);let C=m+u.dot(s),D=u.dot(o)/(C*l),S=u.dot(a)/(C*c);x=Math.min(x,D),p=Math.max(p,D),b=Math.min(b,S),_=Math.max(_,S)}let y=(x+p)/2,w=(b+_)/2;if(Math.abs(y)<.001&&Math.abs(w)<.001)break;f.addScaledVector(o,y*l*m).addScaledVector(a,w*c*m),m=d()}return{target:f,distance:m}}var jn=.07,Lb=.07,cn=.055;function ki(i,e,t,n){let{bins:r}=i,s=n.frameKey??"frame",o=-n.inset,a=o-Lb,c=n.panelWidths??Array.from({length:n.panels??1},()=>1),l=c.length;n.lining&&(ae(r,n.lining,e,t.u0,t.u0+.012,t.v0,t.v1,o,.002),ae(r,n.lining,e,t.u1-.012,t.u1,t.v0,t.v1,o,.002),ae(r,n.lining,e,t.u0,t.u1,t.v1-.012,t.v1,o,.002),n.door&&ae(r,n.lining,e,t.u0,t.u1,t.v0,t.v0+.012,o,.002));let h=n.door?.045:jn;ae(r,s,e,t.u0,t.u0+jn,t.v0,t.v1,a,o),ae(r,s,e,t.u1-jn,t.u1,t.v0,t.v1,a,o),ae(r,s,e,t.u0+jn,t.u1-jn,t.v1-jn,t.v1,a,o),ae(r,s,e,t.u0+jn,t.u1-jn,t.v0,t.v0+h,a,o);let u=t.u0+jn,f=t.u1-jn,d=t.v0+h,m=t.v1-jn,g=l>1?.07:0,x=c.reduce((y,w)=>y+w,0),p=f-u-(l-1)*g,b=u-g;for(let y=0;y<l;y++){let w=b+g;b=w+p*c[y]/x,y<l-1&&ae(r,s,e,b,b+g,d,m,a+.005,o-.005);let E=n.sliding&&y%2===1?-.025:0,C=a+.012+E,D=o-.012+E;ae(r,s,e,w,w+cn,d,m,C,D),ae(r,s,e,b-cn,b,d,m,C,D),ae(r,s,e,w+cn,b-cn,m-cn,m,C,D),ae(r,s,e,w+cn,b-cn,d,d+cn*(n.door?1.6:1),C,D);let S=(C+D)/2,M=d+cn*(n.door?1.6:1);r.add("glass",Jn([new P(w+cn,M,S),new P(b-cn,M,S),new P(b-cn,m-cn,S),new P(w+cn,m-cn,S)],[[0,0],[1,0],[1,1],[0,1]]),e)}n.sill&&ae(r,"sill",e,t.u0-.035,t.u1+.035,t.v0-.04,t.v0+.008,o,.055);let _=n.room;_&&i.bins.at(["Interiors"],()=>Rc(i,e,t.u0-.5,t.u1+.5,_.v0,_.v1,-n.wallT,-n.wallT-2.4,i.rand()<.45))}function Rc(i,e,t,n,r,s,o,a,c,l){let h=(m,g,x)=>new P(m,g,x),u=[[0,0],[1,0],[1,1],[0,1]],f=[[Jn([h(t,r,a),h(n,r,a),h(n,s,a),h(t,s,a)],u),.92],[Jn([h(t,r,o),h(n,r,o),h(n,r,a),h(t,r,a)],u),.55],[Jn([h(t,s,a),h(n,s,a),h(n,s,o),h(t,s,o)],u),1],[Jn([h(t,r,o),h(t,r,a),h(t,s,a),h(t,s,o)],u),.78],[Jn([h(n,r,a),h(n,r,o),h(n,s,o),h(n,s,a)],u),.72]],d=l??(c?"interiorLit":"interior");for(let[m,g]of f){let x=m.attributes.position.count,p=new Float32Array(x*3),b=g===.55?[.75,.6,.45]:[1,.97,.93];for(let _=0;_<x;_++)p[_*3]=g*b[0],p[_*3+1]=g*b[1],p[_*3+2]=g*b[2];m.setAttribute("color",new je(p,3)),i.bins.add(d,m,e,!0)}}function Vi(i,e,t,n){let{bins:r}=i,s=[];t.forEach((o,a)=>{let c=o.b[0]-o.a[0],l=o.b[1]-o.a[1],h=Math.hypot(c,l),u=e.segment(o.a[0],o.a[1],c,l),f=Math.max(1,Math.round(h/1.15)),d=h/f;for(let m=0;m<f;m++){let g=m*d+.012,x=(m+1)*d-.012;ae(r,"railGlass",u,g,x,o.vBot,n-.05,-.006,.006);for(let p of[g+.18,x-.18])x-g>.5&&ae(r,"steel",u,p-.03,p+.03,o.vBot+.03,o.vBot+.11,-.03,-.006)}for(let m=a===0?0:1;m<=f;m++){let g=Math.min(h-.02,Math.max(.02,m*d));nn(r,"steel",u,[[g,o.vBot+.02,-.04],[g,n,-.04]],.016,8)}a===0&&s.push([o.a[0],n,o.a[1]]),s.push([o.b[0],n,o.b[1]])}),nn(r,"steel",e,s,.022,10)}function gf(i,e,t,n,r,s,o,a){let c=r+s;ae(i.bins,"concrete",e,t,n,o-a,o,r,c),ae(i.bins,"paving",e,t+.02,n-.02,o,o+.012,r,c-.02);let l=.035;Vi(i,e,[{a:[t+l,r+.02],b:[t+l,c+.018],vBot:o+.02},{a:[t+l,c+.018],b:[n-l,c+.018],vBot:o-a+.1},{a:[n-l,c+.018],b:[n-l,r+.02],vBot:o+.02}],o+1.06)}function _f(i,e,t,n,r,s,o,a,c){let l=r+s,{bins:h}=i;ae(h,"concrete",e,t,n,o-a,o,r,l),ae(h,"concrete",e,t,t+c,o,o+1.1,r,l),ae(h,"concrete",e,n-c,n,o,o+1.1,r,l),ae(h,"paving",e,t+c,n-c,o,o+.012,r,l-.02),Vi(i,e,[{a:[t+c,l+.016],b:[n-c,l+.016],vBot:o-a+.12}],o+1.04)}function Sh(i,e,t,n,r,s=.075){let o=[[t,r,n],[t,r-.3,n],[t,r-.3-(n-s)*.75,s],[t,.32,s],[t,.12,s+.18]];nn(i.bins,"zinc",e,o,.05,12);for(let a=1.6;a<r-1.6;a+=2.2)ae(i.bins,"zinc",e,t-.065,t+.065,a,a+.035,0,s+.06)}function Eh(i,e,t,n,r,s,o,a){let{bins:c}=i,l=e.segment(t,n,0,1),h=r-n,u=a/2;ae(c,"darkSteel",l,0,h-.01,s,o,-u+.012,u-.012),ae(c,"darkSteel",l,-.005,h,o,o+.03,-u-.005,u+.005);let f=Math.round((o-s)/.155),d=(o-s)/f;for(let m=0;m<f;m++){let g=s+m*d;ae(c,"woodDark",l,0,h,g+.008,g+d,u-.02,u),ae(c,"woodDark",l,0,h,g+.008,g+d,-u,-u+.02)}}function Cc(i,e,t,n,r,s,o){let a=xr(i,e,0,1,t,n),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=(c.getZ(l)-t)/(n-t),u=r+(s-r)*h;c.setY(l,c.getY(l)>.5?u:o===void 0?-.05:u-o)}return a.computeVertexNormals(),a}var go=new P;function Bn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;go.copy(e),go[n]=0,go.normalize();let l=.5*o/(o+a),h=1-go.angleTo(i)/c;return Math.sign(go[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Pc=class i extends Yn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,g=new P,x=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[b+0]=Bn(g,l,"z","y",s,n),d[b+1]=1-Bn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[b+0]=1-Bn(g,l,"z","y",s,n),d[b+1]=1-Bn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[b+0]=1-Bn(g,l,"x","z",s,e),d[b+1]=Bn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[b+0]=1-Bn(g,l,"x","z",s,e),d[b+1]=1-Bn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[b+0]=1-Bn(g,l,"x","y",s,e),d[b+1]=1-Bn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[b+0]=Bn(g,l,"x","y",s,e),d[b+1]=1-Bn(g,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var vn=2.8000000000000003,hs=.012,us=2.1,bf=2.25,Th={sill:.9,head:2.25},ds=.012,yf=1.06,vf=78,Ic=3,wh=.006;var Fb={"+z":0,"+x":90,"-z":180,"-x":-90};function X(i,e,t,n,r,s){let o=r==="+z"||r==="-z";return{at:[(i+e)/2,(t+n)/2],w:o?e-i:n-t,d:o?n-t:e-i,rot:Fb[r],y:s}}function Ve(i,e,t,n,r=0,s){return{at:[i,e],w:t,d:n,rot:r,y:s}}var Dc=(i,e,t,n,r)=>({wall:i,side:e,key:r,a0:t,a1:n}),at=(i,e,t,n,r,s=1.2)=>({wall:i,side:e,key:r,a0:t,a1:n,v1:s}),Hi=(i,e,t,n,r)=>({wall:i,side:e,key:r,a0:t,a1:n,v0:.9,v1:1.45}),Ah=class{constructor(e,t,n,r,s,o={}){this.bins=e;this.f=t;this.w=n;this.d=r;this.rand=s;this.detail=o;this.fine=!!o.fine,this.hw=n/2,this.hd=r/2}add(e,t){this.bins.add(e,t,this.f)}box(e,t,n,r,s,o,a){if(this.detail.bevel)return this.soft(e,t,n,r,s,o,a,this.detail.bevel,1);ae(this.bins,e,this.f,t,n,r,s,o,a)}soft(e,t,n,r,s,o,a,c=.03,l=2){let h=n-t,u=s-r,f=a-o;if(h<1e-4||u<1e-4||f<1e-4)return;let d=Math.min(c,h/2,u/2,f/2)*.98;if(d<.003)return ae(this.bins,e,this.f,t,n,r,s,o,a);let m=new Pc(h,u,f,l,d);m.translate((t+n)/2,(r+s)/2,(o+a)/2),this.add(e,m)}cyl(e,t,n,r,s,o,a=20,c=r){let l=new gn(c,r,o-s,a);l.translate(t,(s+o)/2,n),this.add(e,l)}oval(e,t,n,r,s,o,a,c=1,l=28){let h=new gn(1,c,a-o,l);h.scale(r,1,s),h.translate(t,(o+a)/2,n),this.add(e,h)}disc(e,t,n,r,s,o,a=32){let c=new gn(o,o,s-r,a);c.rotateX(Math.PI/2),c.translate(t,n,(r+s)/2),this.add(e,c)}log(e,t,n,r,s,o,a=10){let c=new gn(o,o,n-t,a);c.rotateZ(Math.PI/2),c.translate((t+n)/2,r,s),this.add(e,c)}blob(e,t,n,r,s,o,a,c=1){if(this.detail.fine&&(e==="leaf"||e==="oliveLeaf"))return this.leaves(e,t,n,r,s,o,a);let l=new Qr(1,c);l.scale(s,o,a),l.translate(t,n,r),this.add(e,l)}leaves(e,t,n,r,s,o,a){let c=this.rand,l=(s+o+a)/3,h=Math.min(.09,Math.max(.028,l*.2)),u=h*(e==="oliveLeaf"?.24:.55),f=1.6,d=4*Math.PI*Math.pow((Math.pow(s*o,f)+Math.pow(s*a,f)+Math.pow(o*a,f))/3,1/f),m=Math.min(5e3,Math.ceil(1.7*d/(.5*h*u))),g=new Float32Array(m*18),x=new P,p=new P,b=new P,_=new P,y=new P,w=[new P,new P,new P,new P],E=0;for(let S=0;S<m;S++){let M=2*c()-1,I=2*Math.PI*c(),N=Math.sqrt(1-M*M),k=.8+.2*Math.sqrt(c());x.set(N*Math.cos(I),M,N*Math.sin(I)),y.set(t+s*x.x*k,n+o*x.y*k,r+a*x.z*k),x.set(x.x/s,x.y/o,x.z/a).normalize(),_.set(c()-.5,c()-.5,c()-.5),p.copy(_).cross(x).normalize().addScaledVector(x,.4+.5*c()).normalize(),b.crossVectors(p,x.clone().addScaledVector(_,.8).normalize()).normalize();let V=x.clone().multiplyScalar(u*.18);w[0].copy(y).addScaledVector(p,-h*.35),w[1].copy(y).addScaledVector(b,u/2).add(V),w[2].copy(y).addScaledVector(p,h*.65),w[3].copy(y).addScaledVector(b,-u/2).add(V);for(let q of[0,1,2,0,2,3])g[E++]=w[q].x,g[E++]=w[q].y,g[E++]=w[q].z}let C=new wt;C.setAttribute("position",new qt(g,3)),C.computeVertexNormals(),this.add(e,C);let D=new Qr(1,2);D.scale(s*.72,o*.72,a*.72),D.translate(t,n,r),this.add(e,D)}ball(e,t,n,r,s,o=10,a=7){let c=new yi(s,o,a);c.translate(t,n,r),this.add(e,c)}cone(e,t,n,r,s,o,a=5){let c=new rr(r,o-s,a);c.translate(t,(s+o)/2,n),this.add(e,c)}lathe(e,t,n,r,s=24,o=0){let a=new eo(r.map(([c,l])=>new se(c,l+o)),s);a.translate(t,0,n),this.add(e,a)}tube(e,t,n,r=8){nn(this.bins,e,this.f,t,n,r)}};function Lc(i,e,t,n,r,s,o){i.lathe(e,t,r,[[0,0],[s*.5,0],[s*.82,o*.35],[s,o]],24,n),i.lathe(e,t,r,[[s*.93,o],[s*.76,o*.4],[s*.45,o*.14],[0,o*.14]],24,n)}function Sf(i,e,t,n,r=.13){Lc(i,"ceramic",e,t,n,r,r*.48);let s=5;for(let o=0;o<s;o++){let a=o/s*Math.PI*2+i.rand()*.4;i.blob("lemon",e+Math.cos(a)*r*.45,t+r*.36,n+Math.sin(a)*r*.45,.04,.034,.034,1)}i.blob("lemon",e,t+r*.62,n,.04,.034,.034,1)}function Nc(i,e,t,n,r,s=1){i.lathe("ceramic",e,n,[[0,0],[.055*s,0],[.085*s,.07*s],[.08*s,.15*s],[.035*s,.25*s],[.012*s,.27*s],[0,.27*s]],20,t),i.cyl("brass",e,n,.007,t+.26*s,t+.36*s,8),i.cyl(r,e,n,.15*s,t+.3*s,t+.5*s,24,.11*s)}function Fc(i,e,t,n,r){let s=t;r.forEach((o,a)=>{let c=.2-a*.015,l=.14-a*.01;i.box(o,e-c/2,e+c/2,s,s+.03,n-l/2,n+l/2),s+=.03})}function Mf(i,e){let t=mt.degToRad(i.rot);return Math.abs(Math.cos(t))>.5?(e-i.at[0])*Math.cos(t):-(e-i.at[1])*Math.sin(t)}function Ub(i,e){let{hw:t,hd:n}=i,r=-n+.07;i.soft(e.headboard,-t,t,0,1.08,-n,r,.03,2),i.soft(e.frame,-t+.02,t-.02,.05,.33,r,n,.02,1),i.soft("linenWhite",-t+.06,t-.06,.33,.54,r+.02,n-.04,.05);let s=r+.52;i.soft(e.duvet,-t+.035,t-.035,.42,.59,s,n-.02,.05),i.soft(e.duvet,-t+.035,t-.035,.5,.63,s,s+.26,.05);let o=2*t>1.2?2:1,a=Math.min(.72,(2*t-.2-(o-1)*.06)/o);for(let c=0;c<o;c++){let l=o===1?0:(c-.5)*(a+.06);i.soft("linenWhite",l-a/2,l+a/2,.52,.67,r+.05,r+.46,.06),e.cushions&&i.soft(e.cushions,l-.21,l+.21,.55,.88,r+.34,r+.47,.05)}e.throw&&(i.soft(e.throw,-t+.02,t-.02,.59,.615,n-.62,n-.2,.008,1),i.box(e.throw,-t+.012,-t+.028,.36,.6,n-.62,n-.2),i.box(e.throw,t-.028,t-.012,.36,.6,n-.62,n-.2))}function zb(i,e){let{hw:t,hd:n}=i;i.soft(e.wood,-t,t,.09,.52,-n,n,.015,1);for(let r of[-1,1])for(let s of[-1,1])i.box(e.wood,r*(t-.04)-.014,r*(t-.04)+.014,0,.1,s*(n-.04)-.014,s*(n-.04)+.014);i.box(e.wood,-t+.02,t-.02,.33,.5,n,n+.012),i.ball("brass",0,.415,n+.02,.013,8,6),e.lamp&&Nc(i,-t*.3,.52,-n*.15,e.lamp,.85),e.books&&Fc(i,t*.42,.52,n*.3,e.books)}function Ob(i,e){let{hw:t,hd:n}=i,r=e.h??2.2;i.box(e.front,-t,t,0,r,-n,n-.022);let s=e.doors??Math.max(1,Math.round(2*t/.5)),o=2*t/s;for(let a=0;a<s;a++){let c=-t+a*o,l=c+o;i.box(e.front,c+.002,l-.002,.012,r-.004,n-.022,n);let h=s===1||a%2===0?l-.05:c+.05;i.box("brass",h-.008,h+.008,.85,1.35,n,n+.022)}}function Bb(i,e){let{hw:t,hd:n}=i;i.box(e.shelf??"oakFurniture",-t,t,1.74,1.77,-n,n),i.tube("brass",[[-t+.01,1.64,0],[t-.01,1.64,0]],.011);let r=-t+.07,s=0;for(;r<t-.07;){let o=.025+i.rand()*.025,c=i.rand()<.3?1.05+i.rand()*.2:.62+i.rand()*.25,l=.4+i.rand()*.08;i.fine?kb(i,e.clothes[s%e.clothes.length],r,o,c,Math.min(l,i.d)):i.soft(e.clothes[s%e.clothes.length],r-o/2,r+o/2,1.62-c,1.62,-Math.min(l,i.d)/2,Math.min(l,i.d)/2,.01,1),r+=o+.03+i.rand()*.03,s+=1+Math.floor(i.rand()*2)}for(let o=-t+.08;o+.32<t-.05;o+=.42)i.soft("rattan",o,o+.32,1.77,1.95,-n+.05,n-.05,.02,1)}function kb(i,e,t,n,r,s){let o=s/2,a=1.6,c=a-r,l=new Jr;l.moveTo(-.035,a),l.lineTo(.035,a),l.quadraticCurveTo(o*.7,a-.015,o,a-.085),l.lineTo(o*.95,a-.24),l.lineTo(o*(r>.9?1.08:1),c),l.lineTo(-o*(r>.9?1.08:1),c),l.lineTo(-o*.95,a-.24),l.lineTo(-o,a-.085),l.quadraticCurveTo(-o*.7,a-.015,-.035,a);let h=Math.min(.009,n*.3),u=new Qs(l,{depth:Math.max(.004,n-2*h),bevelEnabled:!0,bevelThickness:h,bevelSize:h*.8,bevelSegments:2,curveSegments:6});u.translate(0,0,-(n-2*h)/2),u.rotateY(Math.PI/2+(i.rand()-.5)*.25),u.translate(t,0,0),i.add(e,u),i.tube("steel",[[t,a-.005,0],[t,1.655,0],[t,1.668,.014],[t,1.655,.026]],.0025,6)}function Vb(i,e){let{hw:t,hd:n}=i,r=e.seatD??Math.min(i.d,.95),s=.08,o=.17,a=.2,c=-n,l=-n+r,h=e.chaise??0,u=e.chaiseW??.9,f=e.fabric,d=[[-t+.06,c+.06],[t-.06,c+.06],[-t+.06,(h<0?n:l)-.06],[t-.06,(h>0?n:l)-.06]];h&&d.push([h*(t-u+.06),n-.06]);for(let[w,E]of d)i.box("walnut",w-.025,w+.025,0,s+.01,E-.025,E+.025);i.soft(f,-t,t,s,.4,c,l,.03,1);let m=h<0?-t:t-u,g=h<0?-t+u:t;h&&i.soft(f,m,g,s,.4,l-.05,n,.03,1),i.soft(f,-t,t,s,.78,c,c+a,.04,2),i.soft(f,-t,-t+o,s,.62,c,h<0?n:l,.05,2),i.soft(f,t-o,t,s,.62,c,h>0?n:l,.05,2);let x=-t+o,p=t-o,b=p-x>1.9?3:2,_=(p-x)/b;for(let w=0;w<b;w++)i.soft(f,x+w*_+.005,x+(w+1)*_-.005,.4,.54,c+a,l-.01,.05,2),i.soft(f,x+w*_+.01,x+(w+1)*_-.01,.42,.86,c+a-.03,c+a+.15,.06,2);h&&i.soft(f,h<0?x+.005:m+.005,h<0?g-.005:p-.005,.4,.54,l-.005,n-.01,.05,2);let y=[x+.05,p-.49,x+.5,p-.94];(e.cushions??[]).slice(0,4).forEach((w,E)=>i.soft(w,y[E],y[E]+.44,.5,.92,c+a+.11,c+a+.26,.06,2))}function Hb(i,e){let{hw:t,hd:n}=i,r=!!e.lounge,s=r?.32:.4,o=r?.74:.86,a=r?.52:.63;for(let c of[-1,1])for(let l of[-1,1])i.cyl(e.frame,c*(t-.05),l*(n-.05),.018,0,.17,8);i.soft(e.frame,-t,t,.15,s,-n,n,.04,1),i.soft(e.frame,-t,t,.15,o,-n,-n+.08,.04,1),i.soft(e.frame,-t,-t+.07,.15,a,-n,n-.03,.03,1),i.soft(e.frame,t-.07,t,.15,a,-n,n-.03,.03,1),i.soft(e.cushion,-t+.07,t-.07,s,s+.1,-n+.08,n-.02,.04,2),i.soft(e.cushion,-t+.08,t-.08,s+.05,o-.03,-n+.07,-n+.2,.05,2)}function Gb(i,e){let{hw:t,hd:n}=i,r=e.h??.75,s=r<.5,o=s?.05:.035;if(e.round){let a=Math.min(t,n);i.cyl(e.top,0,0,a,r-o,r,40),s?i.cyl(e.legs,0,0,a*.62,0,r-o,32):(i.cyl(e.legs,0,0,.035,0,r-o,12),i.cyl(e.legs,0,0,Math.min(.26,a*.6),0,.03,28,Math.min(.2,a*.5)))}else if(i.soft(e.top,-t,t,r-o,r,-n,n,.012,1),s)for(let a of[-1,1])i.box(e.legs,a*(t-.12)-.025,a*(t-.12)+.025,0,r-o,-n+.06,n-.06);else for(let a of[-1,1])for(let c of[-1,1])i.box(e.legs,a*(t-.07)-.025,a*(t-.07)+.025,0,r-o,c*(n-.07)-.025,c*(n-.07)+.025);if(e.decor==="lemons")Sf(i,0,r,0);else if(e.decor==="vase"){i.lathe("ceramic",0,0,[[0,0],[.05,0],[.08,.08],[.06,.2],[.035,.26],[.04,.28],[0,.28]],20,r);for(let a=0;a<7;a++){let c=a*.9;i.blob("oliveLeaf",Math.cos(c)*.08,r+.34+i.rand()*.12,Math.sin(c)*.08,.07,.05,.07,0)}}else if(e.decor==="flowers"){i.lathe("ceramic",0,0,[[0,0],[.06,0],[.075,.1],[.05,.18],[.055,.2],[0,.2]],20,r);for(let a=0;a<5;a++){let c=a*1.3;i.blob("leaf",Math.cos(c)*.09,r+.24,Math.sin(c)*.09,.06,.04,.06,0)}for(let a=0;a<9;a++){let c=a*.7+i.rand(),l=.04+i.rand()*.08;i.blob(e.bloom??"bougainvillea",Math.cos(c)*l,r+.28+i.rand()*.1,Math.sin(c)*l,.055,.045,.055,0)}}else e.decor==="books"&&(Fc(i,-t*.35,r,0,["seaBlue","oatmeal","terracotta"]),Lc(i,"ceramic",t*.35,r,0,.11,.05))}function Wb(i,e){let{hw:t,hd:n}=i,r=e.stool?.66:.46,s=.017;for(let o of[-1,1])for(let a of[-1,1])i.box(e.frame,o*(t-.03)-s,o*(t-.03)+s,0,r-.04,a*(n-.03)-s,a*(n-.03)+s);if(i.soft(e.seat,-t,t,r-.045,r,-n,n,.02,1),e.stool){for(let o of[-1,1])i.box(e.frame,-t+.03,t-.03,.24,.26,o*(n-.03)-s,o*(n-.03)+s);return}for(let o of[-1,1])i.box(e.frame,o*(t-.03)-s,o*(t-.03)+s,r-.05,r+.42,-n+.013,-n+.047);i.soft(e.back??e.seat,-t+.02,t-.02,r+.15,r+.4,-n+.008,-n+.05,.015,1)}function Xb(i,e){let{hw:t,hd:n}=i;i.box(e.border??e.key,-t,t,0,.008,-n,n),e.border&&i.box(e.key,-t+.1,t-.1,0,.0095,-n+.1,n-.1)}function qb(i,e){i.cyl("brass",0,0,.14,0,.022,28),i.cyl("brass",0,0,.011,.02,1.36,8),i.cyl(e.shade,0,0,.21,1.3,1.62,28,.16)}function Yb(i,e){let{hw:t,hd:n}=i;for(let o of[-1,1])for(let a of[-1,1])i.cyl(e.wood,o*(t-.06),a*(n-.06),.02,0,.13,8);i.soft(e.wood,-t,t,.12,.62,-n,n-.02,.012,1);let r=Math.max(2,Math.round(2*t/.45)),s=2*t/r;for(let o=0;o<r;o++){let a=-t+o*s;i.box(e.front,a+.03,a+s-.03,.17,.57,n-.02,n-.004),i.ball("brass",a+(o%2===0?s-.06:.06),.37,n+.004,.012,8,6)}e.lamp&&Nc(i,-t+.22,.62,0,e.lamp),Lc(i,"potTerracotta",t-.28,.62,0,.13,.08),Fc(i,.05,.62,0,["oatmeal","seaBlue"])}function Zb(i){let{hw:e,hd:t}=i,n=i.w*.5625;i.box("blackMetal",-e,e,0,n,-t,t),i.box("screen",-e+.008,e-.008,.008,n-.008,t,t+.002)}function Kb(i,e){let{hw:t,hd:n}=i;i.soft(e.wood,-t,t,.72,.755,-n,n,.01,1);for(let r of[-1,1])for(let s of[-1,1])i.box(e.wood,r*(t-.04)-.02,r*(t-.04)+.02,0,.72,s*(n-.04)-.02,s*(n-.04)+.02);i.box(e.wood,-t+.08,t*.25,.63,.72,-n+.06,n-.03),e.lamp&&Nc(i,t-.17,.755,-n+.15,e.lamp,.8),Fc(i,-t+.2,.755,-n+.14,["terracotta","oatmeal","olive"])}function $b(i,e){let{hw:t,hd:n}=i,r=e.h,s=.035;i.box(e.frame,-t,t,0,r,-n,n);let o=(r-2*s)/e.bands.length;e.bands.forEach((a,c)=>i.box(a,-t+s,t-s,r-s-(c+1)*o,r-s-c*o,n,n+.003)),e.sun&&i.disc(e.sun,t*.3,r*.66,n+.003,n+.005,Math.min(t,r/2)*.22,28)}function Jb(i,e,t){let{hw:n,hd:r}=i,s=.9,o=.035,a=.1,c=t.overhang??0,l=-r+c,h=r-.042,u=r-.02,f=(l+r)/2;i.box("blackMetal",-n,n,0,a,l,r-.08),i.box(t.front,-n,n,a,s-o,l,h);let d=t.sink!==void 0?Mf(e,t.sink):null,m=t.hob!==void 0?Mf(e,t.hob):null,g=[],x=(p,b)=>{if(b-p<.05)return;let _=Math.max(1,Math.round((b-p)/.6));for(let y=0;y<_;y++)g.push([p+(b-p)*y/_,p+(b-p)*(y+1)/_,!1])};if(t.oven&&m!==null){let p=Math.max(-n,m-.3),b=Math.min(n,m+.3);x(-n,p),g.push([p,b,!0]),x(b,n)}else x(-n,n);for(let[p,b,_]of g){let y=(p+b)/2;_?(i.box(t.front,p+.002,b-.002,s-o-.17,s-o-.003,h,u),i.box("screen",p+.01,b-.01,a+.1,s-o-.18,h,u),i.box("steel",y-.22,y+.22,s-o-.24,s-o-.222,u,u+.03)):(i.box(t.front,p+.002,b-.002,a+.003,s-o-.003,h,u),i.box("brass",y-.1,y+.1,s-o-.07,s-o-.056,u,u+.02))}if(d===null)i.box(t.top,-n,n,s-o,s,-r,r);else{let p=d-.3,b=d+.3,_=f-.2,y=f+.2;i.box(t.top,-n,p,s-o,s,-r,r),i.box(t.top,b,n,s-o,s,-r,r),i.box(t.top,p,b,s-o,s,-r,_),i.box(t.top,p,b,s-o,s,y,r);let w=.008;i.box("steel",p,b,s-.2,s-.19,_,y),i.box("steel",p,p+w,s-.2,s-.002,_,y),i.box("steel",b-w,b,s-.2,s-.002,_,y),i.box("steel",p,b,s-.2,s-.002,_,_+w),i.box("steel",p,b,s-.2,s-.002,y-w,y),i.tube("brass",[[d,s,_-.06],[d,s+.32,_-.06],[d,s+.32,_+.1],[d,s+.25,_+.1]],.012)}if(m!==null){i.box("screen",m-.29,m+.29,s,s+.006,f-.25,f+.25);let p=[[-.15,-.12,.05],[.15,-.12,.04],[-.15,.12,.04],[.15,.12,.055]];for(let[b,_,y]of p)i.cyl("steel",m+b,f+_,y,s+.006,s+.016,16),i.cyl("blackMetal",m+b,f+_,y*.55,s+.016,s+.024,12)}}function jb(i,e){let{hw:t,hd:n}=i,r=e.h??2.2,s=n-.022;i.box(e.front,-t,t,0,r,-n,s);let o=2*t>.75?2:1,a=2*t/o,c=e.oven?[[.012,.75],[1.41,r-.004]]:e.fridge?[[.012,.86],[.89,r-.004]]:[[.012,r-.004]];for(let l=0;l<o;l++){let h=-t+l*a,u=h+a,f=o===1||l===0?u-.05:h+.05;for(let[d,m]of c){i.box(e.front,h+.002,u-.002,d,m,s,n);let g=m-d>1?d<.5?[m-.55,m-.15]:[d+.1,d+.5]:[m-.25,m-.08];i.box("brass",f-.008,f+.008,g[0],g[1],n,n+.022)}}e.oven&&(i.box("screen",-t+.01,t-.01,.78,1.38,s,n),i.box("steel",-.22,.22,1.31,1.322,n,n+.03))}function Qb(i,e){let{hw:t,hd:n}=i,r=["seaBlue","oatmeal","terracotta","olive","linen"];for(let s of e.levels){if(i.box(e.wood,-t,t,s,s+.035,-n,n),e.decor===!1)continue;let o=s+.035,a=-t+.06;for(;;){let c=i.rand();if(c<.3){if(a+.22>t)break;i.cyl("ceramic",a+.11,0,.1,o,o+.06,20),a+=.26}else if(c<.55){if(a+.1>t)break;i.cyl(i.rand()<.5?"ceramic":"potTerracotta",a+.045,0,.042,o,o+.12+i.rand()*.08,14),a+=.13}else if(c<.75){if(a+.13>t)break;i.cyl("potTerracotta",a+.06,0,.05,o,o+.1,14,.062),i.blob("leaf",a+.06,o+.16,0,.075,.07,.075),a+=.17}else{if(a+.15>t)break;for(let l=0;l<3;l++)i.box(r[Math.floor(i.rand()*r.length)],a+l*.037,a+l*.037+.033,o,o+.19+i.rand()*.05,-n+.02,n-.03);a+=.17}a+=.04}}}function ey(i,e){let{hw:t,hd:n}=i;i.box(e.key,-t,t,1.62,1.84,-n,n),i.box("brass",-t-.003,t+.003,1.62,1.645,n-.004,n+.003),i.box(e.key,-t*.6,t*.6,1.84,2.6-.002,-n,-n+i.d*.62)}function ty(i){let{hd:e}=i;i.soft("ceramic",-.18,.18,.38,.78,-e,-e+.16,.03,2),i.cyl("steel",0,-e+.08,.025,.78,.792,12),i.oval("ceramic",0,-e+.37,.17,.25,0,.38,.72),i.oval("ceramic",0,-e+.38,.185,.26,.38,.42)}function ny(i,e){let{hw:t,hd:n}=i;i.box(e.front,-t,t,.36,.8,-n,n-.02),i.box(e.front,-t+.003,t-.003,.363,.577,n-.02,n),i.box(e.front,-t+.003,t-.003,.583,.797,n-.02,n);for(let r of[.52,.74])i.box("brass",-.09,.09,r,r+.014,n,n+.02);if(i.box(e.top,-t,t,.8,.83,-n,n+.01),Lc(i,"ceramic",0,.83,.02,.2,.13),i.tube("brass",[[0,.83,-n+.05],[0,1.09,-n+.05],[0,1.09,-n+.17]],.011),e.mirror==="rect"){let r=Math.min(t-.04,.4);i.box("brass",-r-.02,r+.02,1.12,1.92,-n,-n+.012),i.box("mirror",-r,r,1.14,1.9,-n+.004,-n+.018)}else if(e.mirror!==void 0){let r=Math.min(.32,t-.04);i.disc("brass",0,1.5,-n,-n+.012,r+.02,40),i.disc("mirror",0,1.5,-n+.004,-n+.018,r,40)}}function iy(i,e){let{hw:t,hd:n}=i;i.box("ceramic",-t,t,0,.03,-n,n),i.box("steel",-.05,.05,.03,.033,-.05,.05);let r=(o,a,c,l)=>i.box("railGlass",o,a,.03,2,c,l);for(let o of e.glass)if(o==="front"){let a=Math.min(2*t-.05,Math.max(.8,2*t*.7)),l=(e.from??-1)<0?-t:t-a;r(l,l+a,n-.012,n-.004),i.box("brass",l,l+a,1.985,2,n-.016,n)}else o==="left"?(r(-t+.004,-t+.012,-n,n),i.box("brass",-t,-t+.016,1.985,2,-n,n)):(r(t-.012,t-.004,-n,n),i.box("brass",t-.016,t,1.985,2,-n,n));let s=(e.head??0)*Math.max(0,t-.25);i.tube("brass",[[s,.95,-n+.03],[s,2.05,-n+.03],[s,2.05,-n+.28]],.012),i.cyl("brass",s,-n+.28,.1,2,2.03,24),i.box("brass",s-.035,s+.035,1.05,1.15,-n,-n+.045)}function ry(i,e){let{hw:t,hd:n}=i,r=.56,s=.07;i.box("ceramic",-t,t,0,.12,-n,n),i.soft("ceramic",-t,t,0,r,-n,-n+s,.025,1),i.soft("ceramic",-t,t,0,r,n-s,n,.025,1),i.soft("ceramic",-t,-t+s,0,r,-n,n,.025,1),i.soft("ceramic",t-s,t,0,r,-n,n,.025,1);let o=e.tap??-1,a=o*(t-s/2);i.tube("brass",[[a,r,0],[a,r+.14,0],[a-o*.13,r+.14,0]],.012)}function sy(i,e){let{hw:t,hd:n}=i,r=-n+.04;for(let s of[-1,1])i.tube("brass",[[s*(t-.02),.35,r],[s*(t-.02),1.45,r]],.012);for(let s of[.45,.7,.95,1.2,1.42])i.tube("brass",[[-t+.02,s,r],[t-.02,s,r]],.008);i.soft(e.towel,-t+.06,t-.06,.78,1.23,r-.022,r+.022,.01,1)}function oy(i,e){let{hw:t,hd:n}=i;for(let r=0;r<(e.stack?2:1);r++){let s=r*.86;i.soft("appliance",-t,t,s,s+.85,-n,n,.015,1),i.disc("steel",0,s+.4,n-.002,n+.012,.19,32),i.disc("screen",0,s+.4,n,n+.016,.15,32),i.box("screen",-t+.05,t-.05,s+.74,s+.8,n,n+.004)}}function ay(i){let e=Math.min(i.hw,i.hd);i.cyl("appliance",0,0,e,.35,1.85,28),i.cyl("steel",-e*.4,0,.012,.05,.35,8),i.cyl("steel",e*.4,0,.012,.05,.35,8)}function cy(i,e){let{hw:t,hd:n}=i;i.box(e.wood,-t,-t+.02,0,2,-n,n),i.box(e.wood,t-.02,t,0,2,-n,n);for(let r=0;r<e.levels;r++){let s=.06+r*1.9/Math.max(1,e.levels-1);if(i.box(e.wood,-t,t,s-.02,s,-n,n),r===e.levels-1)break;let o=-t+.04;for(;;){let a=.26+i.rand()*.18;if(o+a>t-.03)break;i.soft(e.boxes[Math.floor(i.rand()*e.boxes.length)],o,o+a,s,s+.2+i.rand()*.12,-n+.03,n-.03,.015,1),o+=a+.03}}}function ly(i,e){let{hw:t,hd:n}=i,r=Math.min(t,n),s=e.potH??Math.min(.5,e.h*.3);if(e.type==="flowers"){i.soft(e.pot,-t,t,0,s,-n,n,.02,1),i.box("soil",-t+.03,t-.03,s-.03,s-.005,-n+.03,n-.03);for(let d=-t+.12;d<t-.08;d+=.17){let m=Math.min(.13,n+.02);i.blob("leaf",d,s+m*.55,0,m,m*.75,m,1);for(let g=0;g<5;g++){let x=i.rand()*Math.PI*2,p=g===4?"blossomWhite":"bougainvillea";i.blob(p,d+Math.cos(x)*m*.75,s+m*(.75+i.rand()*.5),Math.sin(x)*m*.75,.045,.035,.045,0)}}return}if(e.type==="lavender"){i.soft(e.pot,-t,t,0,s,-n,n,.02,1),i.box("soil",-t+.03,t-.03,s-.03,s-.005,-n+.03,n-.03);for(let d=-t+.13;d<t-.1;d+=.2){i.blob("oliveLeaf",d,s+.05,0,.1,.07,Math.min(.1,n-.02));for(let m=0;m<7;m++){let g=m*.9+i.rand(),x=.03+i.rand()*.05,p=s+e.h*(.75+i.rand()*.25);i.cone("lavender",d+Math.cos(g)*x,Math.sin(g)*x*.8,.014,s+.1,p,4)}}return}e.square?(i.soft(e.pot,-r,r,0,s,-r,r,.02,1),i.box("soil",-r+.03,r-.03,s-.03,s+.002,-r+.03,r-.03)):(i.lathe(e.pot,0,0,[[0,0],[r*.72,0],[r*.96,s*.9],[r,s],[r*.9,s],[r*.88,s-.04],[0,s-.04]],24),i.cyl("soil",0,0,r*.88,s-.04,s-.025,20));let o=e.h,a=d=>i.tube("bark",[[0,s-.03,0],[.025,s+(d-s)*.5,.01],[-.01,d,.02]],Math.max(.012,r*.08),6);if(e.type==="topiary"){let d=Math.min(r*1.15,(o-s)*.36);a(o-d*1.6),i.blob("leaf",0,o-d,0,d,d*.95,d,2);return}let c=e.type==="leafy"?.55:.68,l=s+(o-s)*c,h=Math.max(r*1.1,(o-s)*(e.type==="leafy"?.3:.27));a(l);let u=e.type==="olive"?"oliveLeaf":"leaf",f=e.type==="leafy"?14:10;for(let d=0;d<f;d++){let m=d*2.4+i.rand(),g=h*(.25+.65*i.rand()),x=h*(e.type==="leafy"?.32:.42+.25*i.rand()),p=e.type==="leafy"?.45:.8;i.blob(u,Math.cos(m)*g,l+(i.rand()-.3)*h*.9,Math.sin(m)*g,x,x*p,x,1)}if(e.type==="lemon"||e.type==="bougainvillea"){let d=e.type==="lemon"?12:30;for(let m=0;m<d;m++){let g=i.rand()*Math.PI*2,x=(i.rand()-.3)*1.2,p=h*.95,b=Math.cos(g)*Math.cos(x)*p,_=Math.sin(g)*Math.cos(x)*p,y=l+Math.sin(x)*p*.8;e.type==="lemon"?i.blob("lemon",b,y,_,.036,.03,.03,1):i.blob("bougainvillea",b,y,_,.075,.055,.075,1)}}}function hy(i){let{hw:e}=i;i.log("bark",-e+.04,e-.04,.05,-.05,.045),i.log("walnut",-e+.08,e-.02,.05,.06,.04),i.log("bark",-e+.02,e-.1,.12,0,.04)}function uy(i){let e=new it().makeRotationY(mt.degToRad(i.rot));return e.setPosition(i.at[0],.2+(i.y??0),i.at[1]),new Pt(e)}function Ef(i,e){for(let t of e){let n=new Ah(i.bins,uy(t),t.w,t.d,i.rand,i.detail);switch(t.kind){case"bed":Ub(n,t);break;case"nightstand":zb(n,t);break;case"wardrobe":Ob(n,t);break;case"rail":Bb(n,t);break;case"sofa":Vb(n,t);break;case"armchair":Hb(n,t);break;case"table":Gb(n,t);break;case"chair":Wb(n,t);break;case"rug":Xb(n,t);break;case"floorLamp":qb(n,t);break;case"lamp":Nc(n,0,0,0,t.shade);break;case"counter":Jb(n,t,t);break;case"tall":jb(n,t);break;case"shelves":Qb(n,t);break;case"hood":ey(n,t);break;case"toilet":ty(n);break;case"vanity":ny(n,t);break;case"shower":iy(n,t);break;case"bathtub":ry(n,t);break;case"towelRail":sy(n,t);break;case"washer":oy(n,t);break;case"heater":ay(n);break;case"storage":cy(n,t);break;case"sideboard":Yb(n,t);break;case"tv":Zb(n);break;case"desk":Kb(n,t);break;case"art":$b(n,t);break;case"plant":ly(n,t);break;case"logs":hy(n);break;case"bowl":Sf(n,0,0,0);break}}}var ut=(i,e,t)=>new P(i,e,t),Qn=Pt.world(),Rh=Pt.facade(ut(0,0,0),ut(0,0,-1),ut(1,0,0));function kt(i,e,t,n,r,s,o,a){ae(i,e,Qn,t,n,r,s,o,a)}function fs(i,e,t,n,r,s,o,a,c,l,h=.12){if(n-t<1e-5||s-r<1e-5||a-o<1e-5)return;let u=xr(t,n,r,s,o,a),f=u.attributes.position,d=new Float32Array(f.count*3);for(let m=0;m<f.count;m++){let g=mt.clamp((c-f.getY(m))/l,0,1),x=1-(1-h)*Math.pow(g,.8);d[m*3]=d[m*3+1]=d[m*3+2]=x}u.setAttribute("color",new je(d,3)),i.add(e,u,Qn,!0)}function Tf(i,e=80){let n=[[-e,e,-e,i.z0],[-e,e,i.z1,e],[-e,i.x0,i.z0,i.z1],[i.x1,e,i.z0,i.z1]],r=[];for(let[a,c,l,h]of n)r.push(a,-.003,l,a,-.003,h,c,-.003,h,a,-.003,l,c,-.003,h,c,-.003,l);let s=new wt;s.setAttribute("position",new je(r,3));let o=new vt(s,new _i({colorWrite:!1,side:_n}));return o.name="groundMask",o.renderOrder=-10,o.frustumCulled=!1,o.userData.noFit=!0,o}var Uc={wall:{color:"#f1e7d8",roughness:.95,texture:"stucco",bumpScale:.25},wallCap:{color:"#323232",roughness:.85},slab:{color:"#d8cdbd",roughness:.92,texture:"stucco",bumpScale:.3},oak:{color:"#ffe7c9",roughness:.55,texture:"oak",bumpScale:.35},tiles:{color:"#ffffff",roughness:.38,texture:"tiles",bumpScale:.25},paving:Dn.paving,lining:{color:"#f2eadf",roughness:.5},doorLeaf:{color:"#c19468",roughness:.55},entranceDoor:{color:"#5e3f2c",roughness:.5},threshold:{color:"#55585c",roughness:.6},hearth:{color:"#3f4144",roughness:.65},soot:{color:"#1d1c1b",roughness:1},wellWall:{color:"#ebe8e3",roughness:.95,vertexColors:!0,shadows:!1},wellStep:{color:"#c8a27a",roughness:.6,vertexColors:!0,shadows:!1},terrace:Dn.terrace,frame:Dn.frame,sill:Dn.sill,steel:Dn.steel,glass:Dn.glass,railGlass:Dn.railGlass,paintBlue:{color:"#93afc3",roughness:.95,texture:"stucco",bumpScale:.25},paintSage:{color:"#b6bba1",roughness:.95,texture:"stucco",bumpScale:.25},paintClay:{color:"#d8a58c",roughness:.95,texture:"stucco",bumpScale:.25},paintSand:{color:"#e4cfa4",roughness:.95,texture:"stucco",bumpScale:.25},stoneWall:{color:"#eee3d2",roughness:.92,texture:"plinth",reliefOnly:!0,tile:1.2,bumpScale:1.6},zelligeWhite:{color:"#f6f3ec",roughness:.2,texture:"zellige",tile:.8,bumpScale:.35},zelligeBlue:{color:"#5a8ab0",roughness:.2,texture:"zellige",tile:.8,bumpScale:.35},zelligeSage:{color:"#a9b8a0",roughness:.2,texture:"zellige",tile:.8,bumpScale:.35},zelligeClay:{color:"#d29674",roughness:.22,texture:"zellige",tile:.8,bumpScale:.35},majolica:{color:"#ffffff",roughness:.32,texture:"majolica",bumpScale:.3},linen:{color:"#e2d9c8",roughness:.96},cream:{color:"#efe7da",roughness:.96},jute:{color:"#c8ab80",roughness:1},navy:{color:"#263a5c",roughness:.92},linenWhite:{color:"#f3f0e9",roughness:.95},oatmeal:{color:"#cdbda2",roughness:.97},seaBlue:{color:"#31658a",roughness:.92},azure:{color:"#9dbfd6",roughness:.92},terracotta:{color:"#b9613d",roughness:.92},clay:{color:"#d39a7c",roughness:.94},olive:{color:"#7a8150",roughness:.92},sage:{color:"#a7ae92",roughness:.94},ochre:{color:"#cc9640",roughness:.92},bougainvillea:{color:"#b52f7a",roughness:.9},blossomWhite:{color:"#f6f2ea",roughness:.9},oakFurniture:{color:"#b98c5c",roughness:.58},walnut:{color:"#6e4931",roughness:.52},rattan:{color:"#c9a26a",roughness:.85},bark:{color:"#5f4c3c",roughness:1},travertine:{color:"#dccdb3",roughness:.5,texture:"stucco",tile:1.2,bumpScale:.2},marble:{color:"#eeebe5",roughness:.22},ceramic:{color:"#f7f6f2",roughness:.12},potTerracotta:{color:"#b4623c",roughness:.9},stonePlanter:{color:"#cbc3b3",roughness:.9,texture:"stucco",tile:1,bumpScale:.4},soil:{color:"#3a2e25",roughness:1},cabSage:{color:"#a2ab8e",roughness:.6},cabBlue:{color:"#41688a",roughness:.55},cabCream:{color:"#ece6da",roughness:.55},brass:{color:"#bf9a5f",roughness:.3,metalness:.85},blackMetal:{color:"#2e2e30",roughness:.5,metalness:.45},bistroBlue:{color:"#2f5f86",roughness:.42,metalness:.35},screen:{color:"#131416",roughness:.16,metalness:.3},mirror:{color:"#e3e9ec",roughness:.04,metalness:1},appliance:{color:"#f1f1ef",roughness:.38},leaf:{color:"#4e6c37",roughness:.85},oliveLeaf:{color:"#7f8b66",roughness:.9},lavender:{color:"#8b7cb6",roughness:.9},lemon:{color:"#e8c33b",roughness:.55}};var gr=.02,wf=.008,dy=["Stairwell"],_o=i=>i.x1-i.x0>=i.z1-i.z0;function Cf(i){return _o(i)?{f:Qn,u0:i.x0,u1:i.x1,w0:i.z0,w1:i.z1,u:e=>e}:{f:Rh,u0:-i.z1,u1:-i.z0,w0:i.x0,w1:i.x1,u:e=>-e}}function Ch(i){switch(i.kind){case"door":return{a0:i.a0,a1:i.a1,v0:0,v1:us};case"window":return{a0:i.a0,a1:i.a1,v0:i.sill??Th.sill,v1:i.head??Th.head};case"glazedDoor":return{a0:i.a0,a1:i.a1,v0:0,v1:i.head??bf};case"hole":return{a0:i.a0,a1:i.a1,v0:i.v0,v1:i.v1}}}function Af(i,e,t){let n=Cf(e),r=(e.openings??[]).map(s=>{let o=Ch(s),a=n.u(o.a0),c=n.u(o.a1);return{u0:Math.min(a,c),u1:Math.max(a,c),v0:o.v0===0?.17-.001:.2+o.v0,v1:.2+o.v1}});On(i,"wall",n.f,{u0:n.u0,u1:n.u1,v0:.17,v1:vn},n.w0,n.w1,r),ae(i,"wallCap",n.f,n.u0,n.u1,vn,vn+hs,n.w0,n.w1),t.push(new Ut(ut(e.x0,.17,e.z0),ut(e.x1,vn+hs,e.z1)))}function fy(i,e,t){let n=e.get(t.wall);if(!n)throw new Error(`Finish on unknown wall "${t.wall}"`);let r=Cf(n),s=r.u(t.a0),o=r.u(t.a1),a=.2+(t.v0??0),c=Math.min(vn,.2+(t.v1??vn-.2)),l=(n.openings??[]).map(f=>{let d=Ch(f),m=r.u(d.a0),g=r.u(d.a1);return{u0:Math.min(m,g),u1:Math.max(m,g),v0:d.v0===0?a-.001:.2+d.v0,v1:.2+d.v1}}),[h,u]=t.side>0?[r.w1,r.w1+wh]:[r.w0-wh,r.w0];On(i,t.key,r.f,{u0:Math.min(s,o),u1:Math.max(s,o),v0:a,v1:c},h,u,l)}function py(i){return _o(i)?i.out===1?{f:Pt.facade(ut(0,0,i.z1),ut(1,0,0),ut(0,0,1)),u:e=>e}:{f:Pt.facade(ut(0,0,i.z0),ut(-1,0,0),ut(0,0,-1)),u:e=>-e}:i.out===1?{f:Pt.facade(ut(i.x1,0,0),ut(0,0,-1),ut(1,0,0)),u:e=>-e}:{f:Pt.facade(ut(i.x0,0,0),ut(0,0,1),ut(-1,0,0)),u:e=>e}}function my(i,e){let t=_o(e)?e.z1-e.z0:e.x1-e.x0,n=t>=.2?.1:.03;for(let r of e.openings??[]){if(r.kind!=="window"&&r.kind!=="glazedDoor")continue;if(!e.out)throw new Error(`Wall "${e.name}" has glazing but no outside side`);let{f:s,u:o}=py(e),a=o(r.a0),c=o(r.a1),l=Ch(r),h={u0:Math.min(a,c),u1:Math.max(a,c),v0:.2+l.v0,v1:.2+l.v1};r.kind==="window"?ki(i,s,h,{inset:n,sill:!0,panels:r.panels??1,wallT:t}):ki(i,s,h,{inset:Math.min(n,.05),panels:r.panels??2,door:!0,sliding:r.sliding??!1,wallT:t})}}function xy(i,e){let t=e.axis==="x"?Qn:Rh,n=e.axis==="x"?h=>h:h=>-h,r=Math.min(n(e.a0),n(e.a1)),s=Math.max(n(e.a0),n(e.a1)),o=e.face0-wf,a=e.face1+wf,c=.2+us,l=e.entrance?"frame":"lining";ae(i,l,t,r,r+gr,.2,c,o,a),ae(i,l,t,s-gr,s,.2,c,o,a),ae(i,l,t,r,s,c-gr,c,o,a)}function gy(i,e){let t=e.entrance?.06:.04,n=e.a1-e.a0-2*gr-.006,r=e.axis==="x"?ut(1,0,0):ut(0,0,1),s=e.axis==="x"?ut(0,0,1):ut(1,0,0),o=e.hinge?e.a1-gr-.003:e.a0+gr+.003,a=e.swing>0?e.face1:e.face0,c=mt.degToRad(e.open),l=r.clone().multiplyScalar((e.hinge?-1:1)*Math.cos(c)).addScaledVector(s,e.swing*Math.sin(c)),h=(e.axis==="x"?ut(o,0,a):ut(a,0,o)).addScaledVector(s,e.swing*(t/2+.004)),u=Pt.facade(h,l,ut(-l.z,0,l.x));ae(i,e.entrance?"entranceDoor":"doorLeaf",u,0,n,.2+.008,.2+us-gr-.004,-t/2,t/2);let f=n-.065,d=.2+1;for(let m of[-1,1]){let g=m*(t/2);nn(i,"steel",u,[[f,d,g],[f,d,g+m*.05],[f-.12,d,g+m*.05]],.009,8);let x=[g,g+m*.006];ae(i,"steel",u,f-.025,f+.025,d-.025,d+.025,Math.min(...x),Math.max(...x))}}function Rf(i,e,t,n){let r=_o(e),s=r?e.z0:e.x0,o=r?e.z1:e.x1;for(let a of e.openings??[]){if(a.kind!=="door"&&a.kind!=="glazedDoor")continue;let c=t&&e.out?e.out*.02:0,l=Math.min(s,s+c),h=Math.max(o,o+c),u=t?"threshold":"oak",f=t&&a.kind==="door"?.2+.006:.2;if(r?kt(i,u,a.a0,a.a1,.17,f,l,h):kt(i,u,l,h,.17,f,a.a0,a.a1),a.kind!=="door")continue;let d=n?.doorAngle?.(e.name,a.a0)??vf,m={axis:r?"x":"z",a0:a.a0,a1:a.a1,face0:s,face1:o,swing:a.swing,hinge:a.hinge,entrance:!!a.entrance||t,open:d};xy(i,m),gy(i,m)}}function _y(i,e){let t=_o(e),n=t?e.x0:e.z0,r=t?e.x1:e.z1,s=t?e.z0:e.x0,o=t?e.z1:e.x1,a=.004,c=Math.max(1,Math.round((r-n)/.55)),l=(r-n-(c-1)*a)/c,h=(u,f,d,m,g,x,p)=>t?kt(i,u,f,d,m,g,x,p):kt(i,u,x,p,m,g,f,d);for(let u=0;u<c;u++){let f=n+u*(l+a),d=f+l;h("doorLeaf",f,d,.2+.003,.2+us,s,o);let m=u%2===0&&u<c-1?d-.05:f+.05;for(let[g,x]of[[o,1],[s,-1]]){let p=g+x*.018,b=g+x*.03;h("brass",m-.006,m+.006,.2+.85,.2+1.15,Math.min(p,b),Math.max(p,b));for(let _ of[.88,1.12])h("brass",m-.004,m+.004,.2+_-.004,.2+_+.004,Math.min(g,p),Math.max(g,p))}}}function Ph(i){return[...i.slabs,...(i.balconies??[]).map(t=>t.deck),...i.pads??[]].reduce((t,n)=>({x0:Math.min(t.x0,n.x0),x1:Math.max(t.x1,n.x1),z0:Math.min(t.z0,n.z0),z1:Math.max(t.z1,n.z1)}),{x0:1/0,x1:-1/0,z0:1/0,z1:-1/0})}var Ih=i=>{let e=Ph(i);return ut((e.x0+e.x1)/2,0,(e.z0+e.z1)/2)};function Pf(i,e,t){let n=new ls,r={bins:n,rand:In(2025),detail:t},s=[];if(n.section("Slab",()=>{for(let a of i.slabs)kt(n,"slab",a.x0,a.x1,0,.17,a.z0,a.z1)}),n.section("Floors",()=>{for(let a of i.floors)kt(n,a.key,a.x0,a.x1,.17,.2,a.z0,a.z1)}),n.section("Walls/Exterior",()=>i.exterior.forEach(a=>Af(n,a,s))),n.section("Walls/Interior",()=>i.interior.forEach(a=>Af(n,a,s))),i.finishes?.length){let a=new Map([...i.exterior,...i.interior].map(c=>[c.name,c]));n.section("Finishes",()=>i.finishes.forEach(c=>fy(n,a,c)))}n.section("Windows",()=>i.exterior.forEach(a=>my(r,a))),n.section("Doors",()=>{i.exterior.forEach(a=>Rf(n,a,!0,t)),i.interior.forEach(a=>Rf(n,a,!1,t))}),i.fronts?.length&&n.section("Fronts",()=>{for(let a of i.fronts)t?.fine?_y(n,a):kt(n,"doorLeaf",a.x0,a.x1,.2,.2+us,a.z0,a.z1)}),i.balconies?.length&&n.section("Balcony",()=>{let a=.2-ds;for(let c of i.balconies){kt(n,"paving",c.deck.x0,c.deck.x1,.17,a,c.deck.z0,c.deck.z1);let l=c.rail.slice(1).map((h,u)=>({a:c.rail[u],b:h,vBot:a+.03}));Vi(r,Qn,l,a+yf)}}),i.pads?.length&&n.section("Outside",()=>{for(let a of i.pads)kt(n,"terrace",a.x0,a.x1,0,a.top,a.z0,a.z1)}),i.extras?.(r,s),i.furniture?.length&&n.section("Furniture",()=>Ef(r,i.furniture));let o=n.build("Apartment",e,_h(Uc));return o.traverse(a=>{let c=i.evidence[a.name];c&&(a.userData.evidence=c.status),dy.includes(a.name)&&(a.userData.noFit=!0)}),o.position.copy(Ih(i)).negate(),o.updateMatrixWorld(!0),{group:o,occluders:s}}function If(i){let e=Ph(i);return new Ut(ut(e.x0,0,e.z0),ut(e.x1,0,e.z1)).translate(Ih(i).negate())}function Df(i,e){let t=e,n=Ph(i);return{walls:new Ut(ut(n.x0-t,-1,n.z0-t),ut(n.x1+t,vn+t,n.z1+t)).translate(Ih(i).negate()),roofTop:()=>null,topExit:!0}}var It={left:0,right:7.061,rear:0,front:7.074},_t={left:It.left-.25,right:It.right+.25,rear:It.rear-.25,front:It.front+.25},zc={rail:-1.045,deckOut:-1.065},hn={x0:6.06,x1:7.061,zTop:5.527,zEnd:2.616,treads:12},Oc=(i,e,t,n,r=!1)=>({kind:"door",a0:i,a1:e,swing:t,hinge:n,entrance:r});function by(i){let{bins:e}=i,t=hn,n=(t.zTop-t.zEnd)/t.treads,r=Ic/(t.treads+1),s=.2-Ic-.1,o=Ic;e.section("Stairwell",()=>{fs(e,"wellWall",t.x0,t.x0+.012,s,.005,t.zEnd,t.zTop,.2,o),fs(e,"wellWall",t.x1-.012,t.x1,s,.005,t.zEnd,t.zTop,.2,o),fs(e,"wellWall",t.x0,t.x1,s,.005,t.zEnd,t.zEnd+.012,.2,o),fs(e,"wellWall",t.x0,t.x1,s,.005,t.zTop-.012,t.zTop,.2,o);for(let l=1;l<=t.treads;l++){let h=.2-l*r;fs(e,"wellStep",t.x0+.012,t.x1-.012,h-.32,h,t.zTop-l*n,t.zTop-(l-1)*n,.2,o)}let c=t.x0+.06;nn(e,"steel",Qn,[[c,.2+.9,t.zTop-.05],[c,.2+.9-(t.treads-.5)*r,t.zEnd+.25]],.02,8),e.addObject(Tf({x0:t.x0,x1:t.x1,z0:t.zEnd,z1:t.zTop}))})}var ps=-ds,yy=[{kind:"tall",fridge:!0,front:"cabSage",...X(0,.65,0,.62,"+z")},{kind:"counter",front:"cabSage",top:"marble",hob:1.735,oven:!0,...X(.65,3.034,0,.62,"+z")},{kind:"counter",front:"cabSage",top:"marble",...X(2.43,3.034,.62,1.533,"-x")},{kind:"counter",front:"marble",top:"marble",sink:1.785,overhang:.25,...X(.76,2.303,1.51,2.36,"-z")},{kind:"hood",key:"wall",...X(1.405,2.065,0,.5,"+z")},{kind:"shelves",wood:"oakFurniture",levels:[1.45,1.85],...X(.7,1.36,0,.26,"+z")},{kind:"shelves",wood:"oakFurniture",levels:[1.45,1.85],...X(2.11,3,0,.26,"+z")},{kind:"bowl",...Ve(2.72,1,.3,.3,-90,.9)},{kind:"chair",stool:!0,seat:"rattan",frame:"walnut",...Ve(1.2,2.58,.38,.38,180)},{kind:"chair",stool:!0,seat:"rattan",frame:"walnut",...Ve(1.85,2.58,.38,.38,180)},{kind:"table",top:"oakFurniture",legs:"oakFurniture",decor:"lemons",...X(2.32,2.98,3.78,4.57,"-x")},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(2.65,3.5,.44,.46,0)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(2.65,4.85,.44,.46,180)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(2.08,3.95,.42,.44,90)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(2.08,4.4,.42,.44,90)},{kind:"rug",key:"jute",border:"navy",...X(.35,2.6,4.72,6.45,"+z")},{kind:"sofa",fabric:"cream",cushions:["navy","terracotta","navy"],...X(.55,2.45,6.14,7.04,"-z")},{kind:"table",round:!0,h:.4,top:"travertine",legs:"travertine",decor:"flowers",...X(1.14,1.86,4.96,5.68,"+z")},{kind:"armchair",frame:"rattan",cushion:"seaBlue",...X(.06,.8,4.95,5.7,"+x")},{kind:"floorLamp",shade:"linen",...Ve(.3,6.62,.42,.42)},{kind:"plant",type:"olive",pot:"potTerracotta",h:1.6,...Ve(.3,4.62,.42,.42)},{kind:"art",frame:"walnut",h:.62,bands:["azure","seaBlue","oatmeal"],sun:"ochre",...X(2.999,3.034,5.1,5.9,"-x",1.25)},{kind:"rug",key:"oatmeal",...X(5.2,5.9,6.15,6.9,"+x")},{kind:"rug",key:"jute",border:"navy",...X(3.4,5.62,1.05,2.8,"+z")},{kind:"bed",frame:"cream",headboard:"cream",duvet:"linenWhite",throw:"terracotta",cushions:"navy",...X(3.61,5.41,.006,2.1,"+z")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",books:["seaBlue","oatmeal"],...X(3.16,3.58,.02,.44,"+z")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",...X(5.44,5.86,.02,.44,"+z")},{kind:"desk",wood:"oakFurniture",lamp:"linen",...X(6,7.04,1.98,2.47,"-z")},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(6.5,1.75,.44,.46,0)},{kind:"art",frame:"oakFurniture",h:.5,bands:["clay","oatmeal"],sun:"terracotta",...X(6.2,6.9,2.456,2.491,"-z",1.3)},{kind:"plant",type:"lemon",pot:"potTerracotta",h:1.3,...Ve(6.78,.26,.38,.38)},{kind:"rail",clothes:["linenWhite","seaBlue","oatmeal","terracotta","azure","olive","linen"],...X(3.16,4.34,4.45,5,"-z")},{kind:"rail",clothes:["linen","clay","linenWhite","seaBlue","oatmeal"],...X(3.16,3.66,3.49,4.4,"+x")},{kind:"washer",...X(3.3,3.9,5.18,5.78,"+z")},{kind:"washer",...X(3.98,4.58,5.18,5.78,"+z")},{kind:"shower",glass:["left"],...X(4.466,5.02,3.478,4.22,"+x")},{kind:"toilet",...X(4.466,5.09,4.36,4.76,"+x")},{kind:"vanity",front:"walnut",top:"travertine",mirror:"round",...X(5.05,5.9,5.34,5.836,"-z")},{kind:"towelRail",towel:"terracotta",...X(4.955,5.035,5.12,5.55,"+x")},{kind:"plant",type:"olive",pot:"potTerracotta",h:1.6,...X(-.95,-.35,-.15,.45,"+x",ps)},{kind:"plant",type:"flowers",pot:"stonePlanter",h:.5,potH:.28,...X(-1.01,-.76,.75,3.4,"+x",ps)},{kind:"table",round:!0,top:"bistroBlue",legs:"bistroBlue",decor:"lemons",...X(-.95,-.35,5.25,5.85,"+x",ps)},{kind:"chair",seat:"rattan",frame:"bistroBlue",...Ve(-.65,4.86,.44,.46,0,ps)},{kind:"chair",seat:"rattan",frame:"bistroBlue",...Ve(-.65,6.24,.44,.46,180,ps)},{kind:"plant",type:"olive",pot:"potTerracotta",h:1.75,...X(-.95,-.4,6.72,7.27,"+x",ps)}],Lf={id:"one-bed",source:"Apartment floor plan/Plan 4.png",exterior:[{name:"Rear",x0:_t.left,x1:_t.right,z0:_t.rear,z1:It.rear,out:-1},{name:"Left",x0:_t.left,x1:It.left,z0:It.rear,z1:It.front,out:-1,openings:[{kind:"window",a0:.803,a1:1.71},{kind:"glazedDoor",a0:2.646,a1:4.444,panels:4},{kind:"window",a0:5.387,a1:6.301}]},{name:"Front",x0:_t.left,x1:_t.right,z0:It.front,z1:_t.front,out:1,openings:[{kind:"window",a0:1.849,a1:2.756},{kind:"window",a0:3.077,a1:3.977},{kind:"window",a0:4.298,a1:5.183}]},{name:"Right",x0:It.right,x1:_t.right,z0:It.rear,z1:It.front,out:1,openings:[{kind:"window",a0:.398,a1:1.29},{kind:"window",a0:3.095,a1:3.987},{kind:"window",a0:4.326,a1:5.203},{kind:"window",a0:5.542,a1:6.441}]}],interior:[{name:"Kitchen|Bedroom+Wardrobe",x0:3.034,x1:3.151,z0:0,z1:5.991,openings:[Oc(2.513,3.287,1,1)]},{name:"PantryTop",x0:2.303,x1:3.034,z0:1.533,z1:1.621},{name:"PantrySide",x0:2.303,x1:2.412,z0:1.621,z1:2.461},{name:"Bedroom|Wardrobe+Bathroom",x0:3.151,x1:5.936,z0:3.36,z1:3.478,openings:[Oc(3.706,4.298,1,1),Oc(5.27,5.855,1,1)]},{name:"Wardrobe|Bathroom",x0:4.349,x1:4.466,z0:3.478,z1:5.011},{name:"Wardrobe|Laundry",x0:3.151,x1:4.949,z0:5.011,z1:5.122},{name:"Laundry|Bathroom",x0:4.744,x1:4.949,z0:5.122,z1:5.991},{name:"Bathroom|Living",x0:4.949,x1:5.936,z0:5.836,z1:5.991},{name:"LaundryEnd",x0:3.151,x1:3.231,z0:5.836,z1:5.991},{name:"Stair|Rooms",x0:5.936,x1:hn.x0,z0:2.491,z1:It.front,openings:[Oc(6.087,6.979,-1,0,!0)]},{name:"Stair|Bedroom",x0:hn.x0,x1:It.right,z0:2.491,z1:hn.zEnd}],slabs:[{x0:_t.left,x1:_t.right,z0:_t.rear,z1:hn.zEnd},{x0:_t.left,x1:hn.x0,z0:hn.zEnd,z1:_t.front},{x0:hn.x0,x1:_t.right,z0:hn.zTop,z1:_t.front},{x0:hn.x1,x1:_t.right,z0:hn.zEnd,z1:hn.zTop},{x0:zc.deckOut,x1:_t.left,z0:_t.rear,z1:_t.front}],floors:[{key:"oak",x0:It.left,x1:3.151,z0:It.rear,z1:It.front},{key:"oak",x0:3.034,x1:It.right,z0:It.rear,z1:2.491},{key:"oak",x0:3.034,x1:5.936,z0:2.491,z1:3.478},{key:"oak",x0:3.151,x1:4.466,z0:3.478,z1:5.122},{key:"oak",x0:3.151,x1:4.949,z0:5.011,z1:5.991},{key:"oak",x0:3.034,x1:hn.x0,z0:5.991,z1:It.front},{key:"oak",x0:hn.x0,x1:It.right,z0:hn.zTop,z1:It.front},{key:"majolica",x0:4.466,x1:5.936,z0:3.478,z1:5.011},{key:"majolica",x0:4.949,x1:5.936,z0:5.011,z1:5.836}],balconies:[{deck:{x0:zc.deckOut,x1:_t.left,z0:_t.rear,z1:_t.front},rail:[[_t.left-.02,_t.rear+.03],[zc.rail,_t.rear+.03],[zc.rail,_t.front-.03],[_t.left-.02,_t.front-.03]]}],fronts:[{x0:2.412,x1:3.034,z0:2.431,z1:2.461},{x0:3.231,x1:4.744,z0:5.951,z1:5.991}],finishes:[Dc("Rear",1,3.151,It.right,"travertine"),Hi("Rear",1,.65,3.034,"zelligeWhite"),Hi("Kitchen|Bedroom+Wardrobe",-1,0,1.533,"zelligeWhite"),at("Bedroom|Wardrobe+Bathroom",1,4.466,5.02,"zelligeWhite",2.1),at("Wardrobe|Bathroom",1,3.478,4.22,"zelligeWhite",2.1),at("Bedroom|Wardrobe+Bathroom",1,5.02,5.936,"zelligeWhite"),at("Wardrobe|Bathroom",1,4.22,5.011,"zelligeWhite"),at("Wardrobe|Laundry",-1,4.466,4.949,"zelligeWhite"),at("Laundry|Bathroom",1,5.122,5.836,"zelligeWhite"),at("Bathroom|Living",-1,4.949,5.936,"zelligeWhite"),at("Stair|Rooms",-1,3.478,5.836,"zelligeWhite")],furniture:yy,extras:by,evidence:{Walls:{status:"observed",note:"Plan 4 wall faces; exterior walls thickened outwards to 0.25 m (estimate)"},Windows:{status:"observed",note:"Positions and the bi-fold balcony doors from Plan 4; heights are estimates"},Doors:{status:"observed",note:"Openings and swings from Plan 4"},Balcony:{status:"observed",note:"Full-length balcony from Plan 4; glass railing follows the building"},Stairwell:{status:"inferred",note:"Plan 4 shows the stair but not its direction; it is taken to go down from the entrance landing to the floor below"},Fronts:{status:"observed",note:"Pantry and laundry cupboard doors drawn closed on Plan 4"},Floors:{status:"inferred",note:"Oak; Vietri majolica tiles in the bathroom"},Finishes:{status:"inferred",note:"Scheme of the floor-plan picture (Apartment floor plan/Type A.png): stone wall behind the bed, zellige splashback and bathroom tiles"},Furniture:{status:"inferred",note:"Kitchen, island, dining table, sofa, bed, desk, bathroom fittings and laundry machines where Plan 4 draws them; the rest is a suggested layout"}}};var ct={left:0,right:7.978,rear:0,front:12.674},un={left:ct.left-.25,right:ct.right+.25,rear:ct.rear-.25,front:ct.front+.25},ei=(i,e,t,n)=>({kind:"door",a0:i,a1:e,swing:t,hinge:n}),_r=.1-.2,vy=[{kind:"tall",fridge:!0,front:"cabBlue",...X(0,.65,7.514,8.15,"+x")},{kind:"counter",front:"cabBlue",top:"marble",sink:8.56,...X(0,.62,8.15,10,"+x")},{kind:"counter",front:"cabBlue",top:"marble",hob:8.75,oven:!0,...X(2.57,3.193,7.514,9.271,"-x")},{kind:"counter",front:"cabBlue",top:"marble",overhang:.28,...X(2.57,3.47,9.271,10.37,"-x")},{kind:"hood",key:"wall",...X(2.693,3.193,8.45,9.05,"-x")},{kind:"shelves",wood:"oakFurniture",levels:[1.45,1.85],...X(1.6,2.55,7.503,7.763,"+z")},{kind:"bowl",...Ve(.31,9.6,.3,.3,90,.9)},{kind:"chair",stool:!0,seat:"rattan",frame:"walnut",...Ve(3.72,9.6,.38,.38,-90)},{kind:"chair",stool:!0,seat:"rattan",frame:"walnut",...Ve(3.72,10.1,.38,.38,-90)},{kind:"rug",key:"jute",border:"terracotta",...X(.25,2.95,10.5,12.4,"+z")},{kind:"table",top:"oakFurniture",legs:"oakFurniture",decor:"flowers",...X(.75,2.45,10.95,11.85,"+z")},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(1.2,10.7,.46,.48,0)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(2,10.7,.46,.48,0)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(1.2,12.1,.46,.48,180)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(2,12.1,.46,.48,180)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(.5,11.4,.46,.48,90)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(2.7,11.4,.46,.48,-90)},{kind:"art",frame:"walnut",h:.7,bands:["azure","seaBlue","oatmeal"],sun:"lemon",...X(0,.034,10.9,11.9,"+x",1.3)},{kind:"sideboard",wood:"oakFurniture",front:"rattan",...X(5.25,7.25,8.066,8.5,"+z")},{kind:"tv",...X(5.65,6.85,8.066,8.1,"+z",1.05)},{kind:"rug",key:"jute",...X(5.35,7.75,9.55,11.6,"+z")},{kind:"sofa",fabric:"cream",cushions:["terracotta","navy","terracotta"],chaise:-1,chaiseW:.9,seatD:.95,...X(5.55,7.85,10.55,12.2,"-z")},{kind:"table",h:.4,top:"travertine",legs:"travertine",decor:"books",...X(5.75,6.75,9.95,10.55,"+z")},{kind:"table",round:!0,h:.55,top:"travertine",legs:"walnut",...X(5.1,5.5,11.55,11.95,"-z")},{kind:"lamp",shade:"linen",...Ve(5.3,11.75,.3,.3,0,.55)},{kind:"plant",type:"olive",pot:"potTerracotta",h:1.75,...Ve(7.68,8.4,.5,.5)},{kind:"rug",key:"oatmeal",...X(4.62,5.4,12.15,12.6,"+z")},{kind:"rug",key:"seaBlue",border:"oatmeal",...X(3.5,4.25,3.6,8.6,"+z")},{kind:"rug",key:"jute",border:"navy",...X(.75,2.95,.3,2.3,"-x")},{kind:"bed",frame:"cream",headboard:"cream",duvet:"linenWhite",throw:"terracotta",cushions:"navy",...X(1.137,3.187,.5,2.1,"-x")},{kind:"nightstand",wood:"walnut",lamp:"linen",books:["seaBlue","oatmeal"],...X(2.75,3.187,.03,.47,"-x")},{kind:"nightstand",wood:"walnut",lamp:"linen",...X(2.75,3.187,2.13,2.57,"-x")},{kind:"sideboard",wood:"walnut",front:"rattan",lamp:"linen",...X(0,.5,.5,1.9,"+x")},{kind:"art",frame:"oakFurniture",h:.55,bands:["azure","seaBlue","oatmeal"],sun:"ochre",...X(0,.034,.85,1.55,"+x",1.25)},{kind:"rail",clothes:["linenWhite","seaBlue","oatmeal","terracotta","azure","olive","linen"],...X(0,.55,3.65,5.12,"+x")},{kind:"rail",clothes:["linen","clay","linenWhite","seaBlue","ochre"],...X(.6,1.55,4.62,5.171,"-z")},{kind:"vanity",front:"walnut",top:"marble",mirror:"round",...X(2.69,3.193,3.75,4.55,"-x")},{kind:"toilet",...X(2.57,3.193,4.85,5.25,"-x")},{kind:"bathtub",tap:1,...X(1.669,3.193,5.5,6.243,"-z")},{kind:"towelRail",towel:"terracotta",...X(1.669,1.749,4.6,5.1,"+x")},{kind:"storage",wood:"oakFurniture",levels:5,boxes:["rattan","linen","oatmeal"],...X(1.669,2.09,6.354,7.392,"+x")},{kind:"washer",...X(.05,.65,5.34,5.94,"+z")},{kind:"washer",...X(.72,1.32,5.34,5.94,"+z")},{kind:"shelves",wood:"oakFurniture",levels:[1.5],...X(0,1.55,5.337,5.637,"+z")},{kind:"rug",key:"jute",border:"navy",...X(5.6,7.55,.4,2.7,"-x")},{kind:"bed",frame:"linen",headboard:"linen",duvet:"linenWhite",throw:"seaBlue",cushions:"navy",...X(5.972,7.972,.75,2.35,"-x")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",...X(7.53,7.972,.28,.72,"-x")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",books:["ochre","oatmeal"],...X(7.53,7.972,2.38,2.82,"-x")},{kind:"art",frame:"oakFurniture",h:.5,bands:["linen","ochre"],sun:"terracotta",...X(7.938,7.972,1.1,2,"-x",1.35)},{kind:"desk",wood:"oakFurniture",lamp:"linen",...X(4.564,5.1,.9,2,"+x")},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(5.32,1.45,.44,.46,-90)},{kind:"plant",type:"olive",pot:"potTerracotta",h:1.4,...Ve(4.86,.32,.4,.4)},{kind:"rail",clothes:["oatmeal","seaBlue","linenWhite","azure","linen"],...X(3.3,4.45,1.5,2.06,"-z")},{kind:"vanity",front:"walnut",top:"marble",mirror:"rect",...X(4.62,5.45,4.32,4.818,"-z")},{kind:"wardrobe",front:"cabCream",doors:2,...X(5.602,6.32,4.221,4.818,"-z")},{kind:"toilet",...X(6.6,7,4.19,4.818,"-z")},{kind:"shower",glass:["front"],from:-1,...X(7.08,7.978,3.304,4.4,"-x")},{kind:"towelRail",towel:"seaBlue",...X(5.6,6.05,3.304,3.384,"+z")},{kind:"rug",key:"jute",border:"olive",...X(5.65,7.75,5.35,7.3,"-z")},{kind:"bed",frame:"rattan",headboard:"rattan",duvet:"linenWhite",throw:"olive",cushions:"clay",...X(6,7.4,5.95,7.95,"-z")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",...X(7.45,7.9,7.5,7.95,"-z")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",...X(5.5,5.95,7.5,7.95,"-z")},{kind:"desk",wood:"walnut",lamp:"linen",...X(7.42,7.978,5,5.9,"-x")},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(7.18,5.45,.44,.46,90)},{kind:"rail",clothes:["linenWhite","olive","clay","oatmeal","azure"],...X(4.6,5.15,6.1,7.95,"+x")},{kind:"rail",clothes:["olive","oatmeal","seaBlue","terracotta"],...X(3.3,4.31,12.08,12.67,"-z")},{kind:"armchair",lounge:!0,frame:"rattan",cushion:"cream",...Ve(6.35,13.45,.7,.72,0,_r)},{kind:"table",round:!0,h:.5,top:"travertine",legs:"blackMetal",decor:"lemons",...X(6.82,7.18,13.27,13.63,"+z",_r)},{kind:"armchair",lounge:!0,frame:"rattan",cushion:"cream",...Ve(7.65,13.45,.7,.72,0,_r)},{kind:"plant",type:"flowers",pot:"stonePlanter",h:.45,potH:.28,...X(4.6,5.85,13.82,14.02,"-z",_r)},{kind:"plant",type:"bougainvillea",pot:"potTerracotta",h:1.6,...Ve(3.85,13.75,.5,.5,0,_r)},{kind:"plant",type:"topiary",pot:"stonePlanter",square:!0,h:1.2,potH:.45,...Ve(4.22,13.17,.44,.44,0,_r)},{kind:"plant",type:"olive",pot:"potTerracotta",h:1.2,...Ve(-.66,6.32,.4,.4,0,_r)}],Nf={id:"three-bed",source:"Apartment floor plan/Plan 5.png",exterior:[{name:"Rear",x0:un.left,x1:un.right,z0:un.rear,z1:ct.rear,out:-1,openings:[{kind:"window",a0:.641,a1:1.481},{kind:"window",a0:1.713,a1:2.552},{kind:"window",a0:4.796,a1:5.635},{kind:"window",a0:6.917,a1:7.757}]},{name:"Left",x0:un.left,x1:ct.left,z0:ct.rear,z1:ct.front,out:-1,openings:[{kind:"window",a0:2.785,a1:3.315},ei(6.42,7.249,1,0),{kind:"window",a0:8.221,a1:8.906}]},{name:"Right",x0:ct.right,x1:un.right,z0:ct.rear,z1:ct.front,out:1,openings:[{kind:"window",a0:3.713,a1:4.409},{kind:"window",a0:5.116,a1:5.956},{kind:"window",a0:8.343,a1:9.182}]},{name:"Front",x0:un.left,x1:un.right,z0:ct.front,z1:un.front,out:1,openings:[{kind:"window",a0:.641,a1:1.481},{kind:"window",a0:1.713,a1:2.552},ei(4.552,5.459,-1,0),{kind:"window",a0:6.022,a1:6.552},{kind:"window",a0:6.785,a1:7.315}]}],interior:[{name:"Master+EnSuite+Storage+Kitchen|Hall",x0:3.193,x1:3.293,z0:0,z1:9.271,openings:[ei(2.619,3.381,-1,1),ei(6.453,7.16,1,0)]},{name:"Closet|Hall",x0:3.293,x1:4.453,z0:2.066,z1:2.177},{name:"Hall|Bedrooms",x0:4.453,x1:4.564,z0:0,z1:8.066,openings:[ei(0,.707,-1,0),ei(2.188,3.072,1,1),ei(3.403,4.099,1,0),ei(5.017,5.779,1,0)]},{name:"Bedroom2|Bath2",x0:4.564,x1:ct.right,z0:3.193,z1:3.304},{name:"Bath2|Bedroom3",x0:4.564,x1:ct.right,z0:4.818,z1:4.928},{name:"Bedroom3|Living",x0:4.564,x1:ct.right,z0:7.956,z1:8.066},{name:"LinenLeft",x0:5.492,x1:5.602,z0:4.221,z1:4.818},{name:"LinenRight",x0:6.32,x1:6.431,z0:4.221,z1:4.818},{name:"WardrobeTop",x0:4.564,x1:5.26,z0:5.978,z1:6.088},{name:"WardrobeFrontTop",x0:5.16,x1:5.26,z0:6.088,z1:6.309},{name:"WardrobeFrontEnd",x0:5.16,x1:5.26,z0:7.856,z1:7.956},{name:"Master|Wardrobe+EnSuite",x0:ct.left,x1:3.193,z0:3.503,z1:3.613,openings:[ei(.751,1.47,1,1),ei(1.768,2.475,1,0)]},{name:"Wardrobe+Laundry|EnSuite+Storage",x0:1.558,x1:1.669,z0:3.613,z1:7.392},{name:"Wardrobe|Laundry",x0:ct.left,x1:1.558,z0:5.171,z1:5.337},{name:"EnSuite|Storage",x0:1.669,x1:3.193,z0:6.243,z1:6.354},{name:"Storage|Kitchen",x0:1.558,x1:3.193,z0:7.392,z1:7.503},{name:"Laundry|Kitchen",x0:ct.left,x1:.608,z0:7.348,z1:7.514},{name:"CoatClosetLeft",x0:3.193,x1:3.293,z0:11.978,z1:ct.front},{name:"CoatClosetRight",x0:4.32,x1:4.442,z0:11.978,z1:ct.front},{name:"CoatClosetFront",x0:3.293,x1:4.32,z0:11.978,z1:12.077,openings:[ei(3.414,4.166,-1,0)]}],slabs:[{x0:un.left,x1:un.right,z0:un.rear,z1:un.front}],floors:[{key:"oak",x0:ct.left,x1:ct.right,z0:ct.rear,z1:3.304},{key:"oak",x0:ct.left,x1:1.669,z0:3.304,z1:5.337},{key:"oak",x0:1.669,x1:4.564,z0:3.304,z1:3.613},{key:"oak",x0:3.193,x1:4.564,z0:3.613,z1:ct.front},{key:"oak",x0:4.564,x1:ct.right,z0:4.818,z1:ct.front},{key:"oak",x0:1.558,x1:3.193,z0:6.243,z1:ct.front},{key:"oak",x0:ct.left,x1:1.558,z0:7.348,z1:ct.front},{key:"majolica",x0:1.669,x1:3.193,z0:3.613,z1:6.243},{key:"tiles",x0:4.564,x1:ct.right,z0:3.304,z1:4.818},{key:"tiles",x0:ct.left,x1:1.558,z0:5.337,z1:7.348}],pads:[{x0:3.525,x1:un.right,z0:un.front,z1:14.055,top:.1},{x0:-1.072,x1:un.left,z0:6.088,z1:7.47,top:.1}],fronts:[{x0:5.18,x1:5.24,z0:6.309,z1:7.856}],finishes:[Dc("Left",1,7.514,10,"stoneWall"),Hi("Master+EnSuite+Storage+Kitchen|Hall",-1,7.514,9.271,"zelligeWhite"),at("EnSuite|Storage",-1,1.669,3.193,"zelligeClay",2.1),at("Wardrobe+Laundry|EnSuite+Storage",1,5.5,6.243,"zelligeClay",2.1),at("Master+EnSuite+Storage+Kitchen|Hall",-1,5.5,6.243,"zelligeClay",2.1),at("Wardrobe+Laundry|EnSuite+Storage",1,3.613,5.5,"zelligeWhite"),at("Master+EnSuite+Storage+Kitchen|Hall",-1,3.613,5.5,"zelligeWhite"),at("Master|Wardrobe+EnSuite",1,1.669,3.193,"zelligeWhite"),at("Right",-1,3.304,4.818,"stoneWall",2.1),at("Bedroom2|Bath2",1,7.08,ct.right,"stoneWall",2.1),at("Bath2|Bedroom3",-1,7.24,ct.right,"stoneWall",2.1),at("Bedroom2|Bath2",1,4.564,7.08,"zelligeWhite"),at("Bath2|Bedroom3",-1,4.564,7.24,"zelligeWhite"),at("Hall|Bedrooms",1,3.304,4.818,"zelligeWhite")],furniture:vy,evidence:{Walls:{status:"observed",note:"Plan 5 wall faces; exterior walls thickened outwards to 0.25 m (estimate)"},Windows:{status:"observed",note:"Positions from Plan 5; heights are estimates"},Doors:{status:"observed",note:"Openings and swings from Plan 5"},Fronts:{status:"observed",note:"Bedroom 3 wardrobe with sliding doors, from Plan 5"},Outside:{status:"observed",note:"Covered porch (15\u20320\u2033 \xD7 4\u20320\u2033) and the laundry door step from Plan 5; the porch roof is not modelled"},Floors:{status:"inferred",note:"Oak throughout (Plan 5 has carpet in the bedrooms); Vietri majolica in the en-suite, porcelain tiles in the bathroom and laundry"},Finishes:{status:"inferred",note:"Suggested scheme: painted walls behind the beds, zellige splashback and bathroom tiles"},Furniture:{status:"inferred",note:"Sinks, hob, laundry machines, sanitaryware, linen cupboard and wardrobes where Plan 5 draws them; beds and loose furniture are a suggested layout"}}};var ze={left:0,leftLower:1.205,right:10.903,rear:0,notch:3.019,front:8.51},Mt={left:ze.left-.25,leftLower:ze.leftLower-.25,right:ze.right+.25,rear:ze.rear-.25,notch:ze.notch+.25,front:ze.front+.25},bt={glazingIn:9.861,glazingOut:10,rearPier:[2.347,2.842],frontPier:[7.598,7.737],rail:10.95},li={breast:{x0:7.081,x1:8.487,z1:9.251},firebox:{x0:7.533,x1:8.019,z1:8.896,height:.72},surround:{x0:7.243,x1:8.347,height:1},hearthDepth:.45},br=(i,e,t,n,r=!1)=>({kind:"door",a0:i,a1:e,swing:t,hinge:n,entrance:r});function My(i,e){let{bins:t}=i,n=li.breast,r=li.firebox,s=li.surround;t.section("Fireplace",()=>{On(t,"wall",Qn,{u0:n.x0,u1:n.x1,v0:.17,v1:vn},Mt.front,r.z1,[{u0:r.x0,u1:r.x1,v0:.17-.001,v1:.2+r.height}]),kt(t,"wall",n.x0,n.x1,.17,vn,r.z1,n.z1),kt(t,"wallCap",n.x0,n.x1,vn,vn+hs,Mt.front,n.z1),e.push(new Ut(ut(n.x0,.17,Mt.front),ut(n.x1,vn+hs,n.z1)));let o=.01,a=.2+r.height;kt(t,"soot",r.x0,r.x1,.2,a,r.z1-o,r.z1),kt(t,"soot",r.x0,r.x0+o,.2,a,ze.front,r.z1),kt(t,"soot",r.x1-o,r.x1,.2,a,ze.front,r.z1),kt(t,"soot",r.x0,r.x1,a-o,a,ze.front,r.z1);let c=.2+.035;kt(t,"hearth",s.x0,s.x1,.17,c,ze.front-li.hearthDepth,ze.front),kt(t,"hearth",r.x0,r.x1,.17,c,ze.front,r.z1),On(t,"hearth",Qn,{u0:s.x0,u1:s.x1,v0:c,v1:.2+s.height},ze.front-.025,ze.front,[{u0:r.x0,u1:r.x1,v0:c-.001,v1:a}]),kt(t,"doorLeaf",s.x0-.06,s.x1+.06,.2+s.height,.2+s.height+.05,ze.front-.17,ze.front)})}var bo=-ds,Sy=[{kind:"counter",front:"cabCream",top:"marble",sink:8.75,...X(5.537,10.283,0,.62,"+z")},{kind:"counter",front:"cabCream",top:"marble",hob:1.6,oven:!0,...X(5.537,6.157,.62,2.6,"+x")},{kind:"tall",fridge:!0,front:"cabCream",...X(10.283,10.903,0,.9,"-x")},{kind:"tall",oven:!0,front:"cabCream",...X(10.283,10.903,.9,1.8,"-x")},{kind:"hood",key:"wall",...X(5.537,6.037,1.3,1.9,"+x")},{kind:"shelves",wood:"oakFurniture",levels:[1.45,1.85],...X(6.2,7.3,0,.26,"+z")},{kind:"shelves",wood:"oakFurniture",levels:[1.45,1.85],...X(5.537,5.797,.7,1.25,"+x")},{kind:"counter",front:"marble",top:"marble",overhang:.25,...X(7.1,9.3,1.45,2.3,"-z")},{kind:"chair",stool:!0,seat:"rattan",frame:"walnut",...Ve(7.6,2.52,.38,.38,180)},{kind:"chair",stool:!0,seat:"rattan",frame:"walnut",...Ve(8.2,2.52,.38,.38,180)},{kind:"chair",stool:!0,seat:"rattan",frame:"walnut",...Ve(8.8,2.52,.38,.38,180)},{kind:"bowl",...Ve(8.5,1.9,.3,.3,0,.9)},{kind:"table",top:"oakFurniture",legs:"oakFurniture",decor:"vase",...X(7.05,9.05,3.25,4.15,"+z")},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(7.45,3,.46,.48,0)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(8.05,3,.46,.48,0)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(8.65,3,.46,.48,0)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(7.45,4.4,.46,.48,180)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(8.05,4.4,.46,.48,180)},{kind:"chair",seat:"rattan",frame:"walnut",...Ve(8.65,4.4,.46,.48,180)},{kind:"rug",key:"jute",border:"navy",...X(6.45,9.45,6.2,8,"+z")},{kind:"sofa",fabric:"cream",cushions:["navy","oatmeal","navy"],chaise:-1,chaiseW:.9,seatD:.95,...X(6.2,8.9,5.6,7.35,"+z")},{kind:"table",round:!0,h:.4,top:"travertine",legs:"travertine",decor:"flowers",bloom:"blossomWhite",...X(7.65,8.35,6.95,7.65,"+z")},{kind:"armchair",frame:"rattan",cushion:"cream",...X(9,9.75,6.85,7.6,"-x")},{kind:"floorLamp",shade:"linen",...Ve(9.15,5.8,.42,.42)},{kind:"tv",...X(7.25,8.35,8.47,8.51,"-z",1.3)},{kind:"logs",...X(7.58,7.97,8.55,8.85,"-z",.035)},{kind:"plant",type:"olive",pot:"potTerracotta",h:1.7,...Ve(5.9,8.15,.5,.5)},{kind:"art",frame:"walnut",h:.8,bands:["azure","seaBlue","oatmeal"],sun:"ochre",...X(5.537,5.571,6,7.1,"+x",1.25)},{kind:"rug",key:"jute",border:"navy",...X(.9,2.6,.35,2.4,"+x")},{kind:"bed",frame:"olive",headboard:"olive",duvet:"linenWhite",throw:"oatmeal",cushions:"navy",...X(.006,2.05,.55,2.15,"+x")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",books:["olive","oatmeal"],...X(.006,.45,.06,.5,"+x")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",...X(.006,.45,2.2,2.64,"+x")},{kind:"art",frame:"oakFurniture",h:.55,bands:["azure","seaBlue","oatmeal"],...X(.006,.04,.95,1.75,"+x",1.3)},{kind:"wardrobe",front:"cabCream",doors:2,...X(1.205,1.805,3.05,3.95,"+x")},{kind:"rug",key:"terracotta",border:"jute",...X(3,4.95,.3,2.3,"-x")},{kind:"bed",frame:"oatmeal",headboard:"oatmeal",duvet:"linenWhite",throw:"navy",cushions:"navy",...X(3.452,5.446,.45,1.85,"-x")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",...X(5.02,5.446,.02,.42,"-x")},{kind:"nightstand",wood:"oakFurniture",lamp:"linen",books:["terracotta","oatmeal"],...X(5.02,5.446,1.88,2.3,"-x")},{kind:"wardrobe",front:"cabCream",...X(2.8,4.5,2.95,3.552,"-z")},{kind:"plant",type:"lemon",pot:"potTerracotta",h:1.3,...Ve(3.05,.3,.38,.38)},{kind:"vanity",front:"walnut",top:"travertine",mirror:"round",...X(2.567,3.027,4.82,5.42,"-x")},{kind:"toilet",...X(1.205,1.83,5.8,6.2,"+x")},{kind:"shower",glass:["front"],from:1,...X(2.127,3.027,5.529,6.429,"-x")},{kind:"towelRail",towel:"olive",...X(1.205,1.285,4.85,5.35,"+x")},{kind:"bathtub",...X(1.205,1.955,6.76,8.46,"+x")},{kind:"toilet",...X(2.25,2.65,6.726,7.35,"+z")},{kind:"vanity",front:"oakFurniture",top:"travertine",mirror:"rect",...X(2.85,3.85,8.02,8.51,"-z")},{kind:"towelRail",towel:"seaBlue",...X(3.15,3.6,6.726,6.806,"+z")},{kind:"washer",stack:!0,...X(3.24,3.84,5.98,6.6,"-z")},{kind:"heater",...X(3.14,3.6,4.8,5.26,"+x")},{kind:"rug",key:"terracotta",border:"oatmeal",...X(4.35,5.15,5.9,7.9,"+z")},{kind:"rug",key:"oatmeal",...X(4.3,5.1,8.05,8.45,"+z")},{kind:"sideboard",wood:"oakFurniture",front:"rattan",lamp:"linen",...X(4.046,4.36,5.85,6.85,"+x")},{kind:"art",frame:"walnut",h:.6,bands:["clay","sage","oatmeal"],sun:"terracotta",...X(4.052,4.086,5.95,6.75,"+x",1.25)},{kind:"plant",type:"bougainvillea",pot:"potTerracotta",h:1.75,...X(10.18,10.72,2.92,3.46,"+z",bo)},{kind:"armchair",lounge:!0,frame:"rattan",cushion:"linenWhite",...Ve(10.47,4.85,.62,.66,0,bo)},{kind:"table",round:!0,h:.5,top:"travertine",legs:"blackMetal",decor:"lemons",...X(10.25,10.69,5.38,5.82,"+z",bo)},{kind:"armchair",lounge:!0,frame:"rattan",cushion:"linenWhite",...Ve(10.47,6.35,.62,.66,180,bo)},{kind:"plant",type:"lemon",pot:"potTerracotta",h:1.45,...X(10.18,10.72,6.98,7.52,"+z",bo)}],Ff={id:"two-bed",source:"Apartment floor plan/Plan 3.png (with Plans 1 and 2)",exterior:[{name:"Rear",x0:Mt.left,x1:Mt.right,z0:Mt.rear,z1:ze.rear,out:-1,openings:[{kind:"window",a0:.68,a1:1.954},{kind:"window",a0:3.923,a1:4.765},{kind:"window",a0:7.382,a1:10.116,panels:2}]},{name:"LeftUpper",x0:Mt.left,x1:ze.left,z0:ze.rear,z1:ze.notch,out:-1},{name:"Notch",x0:Mt.left,x1:Mt.leftLower,z0:ze.notch,z1:Mt.notch,out:1},{name:"LeftLower",x0:Mt.leftLower,x1:ze.leftLower,z0:ze.notch,z1:Mt.front,out:-1},{name:"Front",x0:ze.leftLower,x1:Mt.right,z0:ze.front,z1:Mt.front,out:1,openings:[br(4.193,5.181,-1,1,!0),{kind:"hole",a0:li.firebox.x0,a1:li.firebox.x1,v0:0,v1:li.firebox.height}]},{name:"RightUpper",x0:ze.right,x1:Mt.right,z0:ze.rear,z1:bt.rearPier[0],out:1},{name:"LoggiaRearPier",x0:bt.glazingIn,x1:Mt.right,z0:bt.rearPier[0],z1:bt.rearPier[1],out:1},{name:"LoggiaGlazing",x0:bt.glazingIn,x1:bt.glazingOut,z0:bt.rearPier[1],z1:bt.frontPier[0],out:1,openings:[{kind:"glazedDoor",a0:2.896,a1:4.826,panels:2,sliding:!0},{kind:"window",a0:4.888,a1:7.467,sill:.6,panels:2}]},{name:"LoggiaFrontPier",x0:bt.glazingIn,x1:Mt.right,z0:bt.frontPier[0],z1:bt.frontPier[1],out:1},{name:"RightLower",x0:ze.right,x1:Mt.right,z0:bt.frontPier[1],z1:ze.front,out:1}],interior:[{name:"MasterBedroom|Bedroom",x0:2.718,x1:2.795,z0:0,z1:3.552},{name:"Bedroom|Hall",x0:2.718,x1:5.452,z0:3.552,z1:3.629,openings:[br(4.556,5.382,-1,1)]},{name:"Bedroom+Hall|Living",x0:5.452,x1:5.537,z0:0,z1:ze.front,openings:[br(3.791,4.68,1,1)]},{name:"MasterBedroom|Hall",x0:3.521,x1:3.653,z0:3.629,z1:4.68,openings:[br(3.722,4.587,-1,1)]},{name:"MasterBedroom|EnSuite+Utility",x0:ze.leftLower,x1:4.046,z0:4.68,z1:4.772,openings:[br(1.405,2.224,-1,1)]},{name:"EnSuite|Utility",x0:3.027,x1:3.112,z0:4.772,z1:6.429},{name:"Utility+Bathroom|Hall",x0:3.961,x1:4.046,z0:4.772,z1:ze.front,openings:[br(4.942,5.761,1,1),br(6.919,7.737,-1,1)]},{name:"EnSuite|Bathroom",x0:ze.leftLower,x1:3.112,z0:6.429,z1:6.726},{name:"Utility|Bathroom",x0:3.112,x1:3.961,z0:6.641,z1:6.726},{name:"HallDuct",x0:5.189,x1:5.452,z0:4.819,z1:5.297}],slabs:[{x0:Mt.left,x1:Mt.right,z0:Mt.rear,z1:Mt.notch},{x0:Mt.leftLower,x1:Mt.right,z0:Mt.notch,z1:Mt.front},{x0:li.breast.x0,x1:li.breast.x1,z0:Mt.front,z1:li.breast.z1}],floors:[{key:"oak",x0:ze.left,x1:ze.right,z0:ze.rear,z1:bt.rearPier[0]},{key:"oak",x0:ze.left,x1:bt.glazingIn,z0:bt.rearPier[0],z1:ze.notch},{key:"oak",x0:ze.leftLower,x1:bt.glazingIn,z0:ze.notch,z1:4.772},{key:"oak",x0:3.027,x1:bt.glazingIn,z0:4.772,z1:6.726},{key:"oak",x0:3.961,x1:bt.glazingIn,z0:6.726,z1:ze.front},{key:"oak",x0:bt.glazingIn,x1:ze.right,z0:bt.frontPier[1],z1:ze.front},{key:"tiles",x0:ze.leftLower,x1:3.027,z0:4.772,z1:6.429},{key:"majolica",x0:ze.leftLower,x1:3.961,z0:6.726,z1:ze.front}],balconies:[{deck:{x0:bt.glazingOut,x1:bt.rail+.02,z0:bt.rearPier[1],z1:bt.frontPier[0]},rail:[[bt.rail,bt.frontPier[0]-.03],[bt.rail,bt.rearPier[1]+.03]]}],finishes:[Hi("Rear",1,5.537,10.283,"marble"),Hi("Bedroom+Hall|Living",1,.62,2.6,"marble"),at("LeftLower",1,4.772,6.429,"marble"),at("MasterBedroom|EnSuite+Utility",1,ze.leftLower,3.027,"marble"),at("EnSuite|Utility",-1,4.772,5.529,"marble"),at("EnSuite|Utility",-1,5.529,6.429,"marble",2.1),at("EnSuite|Bathroom",-1,ze.leftLower,2.127,"marble"),at("EnSuite|Bathroom",-1,2.127,3.027,"marble",2.1),at("LeftLower",1,6.726,ze.front,"zelligeBlue",2.1),at("EnSuite|Bathroom",1,ze.leftLower,3.112,"zelligeWhite"),at("Utility|Bathroom",1,3.112,3.961,"zelligeWhite"),at("Utility+Bathroom|Hall",-1,6.726,ze.front,"zelligeWhite"),at("Front",-1,ze.leftLower,3.961,"zelligeWhite")],furniture:Sy,extras:My,evidence:{Walls:{status:"observed",note:"Plan 3 wall faces; exterior walls thickened outwards to 0.25 m (estimate)"},Windows:{status:"observed",note:"Positions from Plan 3; sill and head heights are estimates"},Doors:{status:"observed",note:"Openings from Plan 3, swings from Plan 2; leaf height and open angle are estimates"},Balcony:{status:"observed",note:"Recessed balcony and its sliding door from Plans 1\u20133; railing type follows the building"},Fireplace:{status:"observed",note:"Chimney breast and firebox from Plan 3; slate surround and mantel are inferred"},Floors:{status:"inferred",note:"Oak, as rendered in Plan 1; porcelain tiles in the en-suite, Vietri majolica in the bathroom"},Finishes:{status:"inferred",note:"Suggested scheme: painted walls behind the beds, zellige splashback and bathroom tiles"},Furniture:{status:"inferred",note:"Beds, wardrobes, bathroom fittings, kitchen, island, dining table, corner sofa and balcony set after Plan 1; the rest is a suggested layout"}}};var ot=[.33,3.33,6.33],Dh=.85,Lh=2.25,Gi=9.1,yr=ot[2]+Dh,yo=1.5,Nh=.26,Bc=Gi+Nh,ms=21.3*Math.PI/180,Wi=9+yo,Xi=6.15+yo,Fh=2,Uh=Xi*Math.tan(ms),vo=Math.atan(Uh/(Wi-Fh)),Uf=.5,Mn={windowCentres:[9-6.3,9-3.3,9+3.3,9+6.3],windowW:1.3,stair:{u0:9-1.3,u1:9+1.3},entrance:{recessDepth:1.3,head:2.5,lintelTop:2.88,panels:[.5,1.1,.5]},stairGlazingTop:8.6,stairSpandrel:8.1,finSpacing:.115,landing:{depth:1.3,top:.3},ramp:{length:4,width:1.3},downpipeU:18-.28},vr={greyStrip:{s0:2.75,s1:3.7},narrowW:.6,band:{s0:5.64,s1:10.36},bandWindowW:1},St={loggiaRecess:.65,portal:{u0:-.81,u1:5.9,face:1.15,cornerPier:{u1:.61,w0:.61},innerPier:{u0:5.17},beamBottom:5.89,top:7.29,beamT:.25,slabT:.45},central:{u0:5.9,u1:12.4,projection:1},boxBalcony:{u0:6.85,u1:11.05,depth:1.2,slabT:.4,cheek:.2},centralDoor:{u0:7.45,u1:10.5},openBalcony:{u0:12.45,u1:17.6,depth:.9,slabT:.32},openDoor:{u0:14.45,u1:16.6},loggiaDoor:{u0:2.3,u1:4.25},loggiaWindow:{u0:.95,u1:1.85},terraceDoor:{u0:2.1,u1:4.35},terrace:{depthCentral:3.2,depthSide:2.6,top:.3,step:.35},screens:{length:.8,height:2.2,thickness:.1,rightU:5.535,leftInset:.12}},zf=[[-2,.9],[2,.9],[-2.65,-1.6],[2.65,-1.6],[-5.6,.4],[5.6,.4]],Of={half:.28,height:.7,capT:.08,flueH:.36,flueR:.085,hoodR:.16,hoodH:.12};function Mr(i,e){let t=(Xi-Math.abs(e))*Math.tan(ms),n=(Wi-Math.abs(i))*Math.tan(vo);return Bc+Math.max(0,Math.min(t,n,Uh))}var Bf=Bc+Uh,kf={Front:{status:"observed",note:"images 1, 4, 5"},Entrance:{status:"observed",note:"recess, lintel, landing, steps, ramp: images 1, 5"},EntranceDoor:{status:"inferred",note:"panel split ambiguous between images 1 and 5"},Stairwell:{status:"inferred",note:"only faintly visible through the stair glazing"},Right:{status:"observed",note:"images 1, 2"},Left:{status:"observed",note:"images 3, 4; mirrors the right fa\xE7ade"},Rear:{status:"observed",note:"images 2, 3"},CornerPortal:{status:"observed",note:"images 1, 2, 3; inner loggia window is an estimate"},CentralBay:{status:"observed",note:"images 2, 3"},SideBay:{status:"observed",note:"images 2, 3"},Terraces:{status:"observed",note:"images 2, 3"},Roof:{status:"observed",note:"images 1\u20135; stack height is an estimate"},Interiors:{status:"inferred",note:"simple rooms behind the glazing so windows keep their depth"}};var Ie=(i,e,t)=>new P(i,e,t);function Vf(i,e){let{bins:t}=i;t.section("Soffit",()=>Ey(i)),t.section("Edge",()=>Ty(i)),t.section("Covering",()=>wy(i,e)),t.section("Stacks",()=>Ay(i))}function Ey(i){let{bins:e}=i,t=Wi,n=Xi,r=Gi,s=(h,u,f,d,m)=>e.add("soffit",Jn([h,u,f,d],[m(h),m(u),m(f),m(d)])),o=h=>[h.x,h.z],a=h=>[h.z,h.x];s(Ie(-t,r,n),Ie(-9,r,6.15),Ie(9,r,6.15),Ie(t,r,n),o),s(Ie(t,r,-n),Ie(9,r,-6.15),Ie(-9,r,-6.15),Ie(-t,r,-n),o),s(Ie(t,r,n),Ie(9,r,6.15),Ie(9,r,-6.15),Ie(t,r,-n),a),s(Ie(-t,r,-n),Ie(-9,r,-6.15),Ie(-9,r,6.15),Ie(-t,r,n),a);let c=9-St.central.u0,l=-6.15+St.loggiaRecess;s(Ie(9,r,-6.15),Ie(9,r,l),Ie(c,r,l),Ie(c,r,-6.15),o)}function Ty(i){let{bins:e}=i,t=Pt.world(),n=Wi,r=Xi,s=Gi,o=.045,a=s+Nh;ae(e,"fascia",t,-n,n,s,a,r-o,r),ae(e,"fascia",t,-n,n,s,a,-r,-r+o),ae(e,"fascia",t,n-o,n,s,a,-r+o,r-o),ae(e,"fascia",t,-n,-n+o,s,a,-r+o,r-o);let c=.06;ae(e,"zinc",t,-n-.02,n+.02,a-.03,a+.03,r-c,r+.02),ae(e,"zinc",t,-n-.02,n+.02,a-.03,a+.03,-r-.02,-r+c),ae(e,"zinc",t,n-c,n+.02,a-.03,a+.03,-r+c,r-c),ae(e,"zinc",t,-n-.02,-n+c,a-.03,a+.03,-r+c,r-c);let l=.075,h=s+.14,u=(f,d,m)=>{let g=new gn(l,l,m,14,1,!0,Math.PI/2,Math.PI),x=Ie(0,1,0),p=new P().crossVectors(d,x);g.applyMatrix4(new it().makeBasis(p,d,x).setPosition(f)),e.add("zinc",g)};u(Ie(0,h,r+l),Ie(1,0,0),2*(n+l)),u(Ie(0,h,-r-l),Ie(1,0,0),2*(n+l)),u(Ie(n+l,h,0),Ie(0,0,1),2*(r+l)),u(Ie(-n-l,h,0),Ie(0,0,1),2*(r+l))}function wy(i,e){let{bins:t}=i,n=Wi,r=Xi,s=Bc,o=Fh,a=Bf,c=r/Math.cos(ms),l=(n-o)/Math.cos(vo);t.add("roof",Jn([Ie(-n,s,r),Ie(n,s,r),Ie(o,a,0),Ie(-o,a,0)],[[-n,0],[n,0],[o,c],[-o,c]])),t.add("roof",Jn([Ie(n,s,-r),Ie(-n,s,-r),Ie(-o,a,0),Ie(o,a,0)],[[n,0],[-n,0],[-o,c],[o,c]])),t.add("roof",fh(Ie(n,s,r),Ie(n,s,-r),Ie(o,a,0),[[r,0],[-r,0],[0,l]])),t.add("roof",fh(Ie(-n,s,-r),Ie(-n,s,r),Ie(-o,a,0),[[-r,0],[r,0],[0,l]]));let h=(y,w,E,C)=>{let D=new P().subVectors(w,y),S=D.length();D.normalize();let M=new P().crossVectors(Ie(0,1,0),D).normalize(),I=new P().crossVectors(D,M).normalize(),N=new Yn(E,C,S);N.translate(0,C/2-.01,S/2),N.applyMatrix4(new it().makeBasis(M,I,D).setPosition(y)),t.add("roofRib",N)};for(let y of[-1,1])for(let w of[-1,1])h(Ie(y*n,s,w*r),Ie(y*o,a,0),.16,.07);h(Ie(-o-.05,a,0),Ie(o+.05,a,0),.2,.08);let u=new Yn(.03,.04,1);u.translate(0,.02,.5);let f=[],d=(y,w,E,C,D)=>{if(C<.05)return;let S=.12,M=C/D-S;if(M<.05)return;let I=new P().crossVectors(E,w),N=new it().makeBasis(I,E,w);N.scale(Ie(1,1,M)),N.setPosition(y.clone().addScaledVector(w,S)),f.push(N)},m=Uf,[g,x]=[Math.cos(ms),Math.sin(ms)];for(let y=-n+m/2;y<n;y+=m){let w=Math.abs(y)<=o?r:r*(n-Math.abs(y))/(n-o);d(Ie(y,s,r),Ie(0,x,-g),Ie(0,g,x),w,g),d(Ie(y,s,-r),Ie(0,x,g),Ie(0,g,-x),w,g)}let[p,b]=[Math.cos(vo),Math.sin(vo)];for(let y=-r+m/2;y<r;y+=m){let w=(1-Math.abs(y)/r)*(n-o);d(Ie(n,s,y),Ie(-p,b,0),Ie(b,p,0),w,p),d(Ie(-n,s,y),Ie(p,b,0),Ie(-b,p,0),w,p)}let _=new bi(u,e.roofRib,f.length);f.forEach((y,w)=>_.setMatrixAt(w,y)),_.instanceMatrix.needsUpdate=!0,_.castShadow=!0,_.receiveShadow=!0,_.name="seams",t.addObject(_)}function Ay(i){let{bins:e}=i,t=Pt.world(),n=Of,r=n.half;for(let[s,o]of zf){let a=[Mr(s-r,o-r),Mr(s+r,o-r),Mr(s-r,o+r),Mr(s+r,o+r)],c=Math.max(...a)+n.height;ae(e,"chimney",t,s-r,s+r,Math.min(...a)-.25,c,o-r,o+r),ae(e,"zinc",t,s-r-.04,s+r+.04,Math.max(...a)-.05,Math.max(...a)+.06,o-r-.04,o+r+.04),ae(e,"concrete",t,s-r-.06,s+r+.06,c,c+n.capT,o-r-.06,o+r+.06);let l=new gn(n.flueR,n.flueR,n.flueH,14);l.translate(s,c+n.capT+n.flueH/2,o),e.add("zinc",l);let h=new rr(n.hoodR,n.hoodH,14);h.translate(s,c+n.capT+n.flueH+n.hoodH/2+.02,o),e.add("zinc",h)}}var Ot=(i,e,t)=>new P(i,e,t),So={front:Pt.facade(Ot(-9,0,6.15),Ot(1,0,0),Ot(0,0,1)),right:Pt.facade(Ot(9,0,6.15),Ot(0,0,-1),Ot(1,0,0)),rear:Pt.facade(Ot(9,0,-6.15),Ot(-1,0,0),Ot(0,0,-1)),left:Pt.facade(Ot(-9,0,-6.15),Ot(0,0,1),Ot(-1,0,0))},Gf=Gi+.14;function Sr(i,e,t,n,r,s=0,o=Gi){let{bins:a}=i,c=s-.38;On(a,"stone",e,{u0:t,u1:n,v0:0,v1:.33},c,s-.015,r),On(a,"render",e,{u0:t,u1:n,v0:.33,v1:Math.min(yr,o)},c,s,r),o>yr&&On(a,"wood",e,{u0:t,u1:n,v0:yr,v1:o},c,s,r)}var Mo=(i,e,t)=>({u0:i,u1:e,v0:ot[t]+Dh,v1:ot[t]+Lh}),kc=(i,e,t)=>({u0:i,u1:e,v0:ot[t],v1:ot[t]+Lh}),zh=i=>({v0:ot[i],v1:ot[i]+2.7});function Hc(i,e,t,n,r=0){let s=n===2;ki(i,r?e.offset(0,0,r):e,t,{inset:s?.24:.12,sill:!0,lining:s?null:"renderGray",wallT:.38,room:zh(n)})}function Vc(i,e,t,n,r,s=0){ki(i,s?e.offset(0,0,s):e,t,{inset:.14,panels:r,door:!0,sliding:r>1,lining:"renderGray",wallT:.38,room:zh(n)})}function Ry(i){let e=So.front,{bins:t}=i,n=Mn.stair,r=Mn.entrance;t.section("Facades/Front",()=>{let s=[],o=Mn.windowW/2;for(let a=0;a<3;a++)for(let c of Mn.windowCentres){let l=Mo(c-o,c+o,a);s.push(l),Hc(i,e,l,a)}s.push({u0:n.u0,u1:n.u1,v0:0,v1:Mn.stairGlazingTop}),Sr(i,e,.015,18-.015,s),Sh(i,e,Mn.downpipeU,yo+.08,Gf)}),t.section("StairCore",()=>{t.section("Entrance",()=>{let s=-r.recessDepth;ae(t,"paving",e,n.u0,n.u1,0,.33,s,0),ae(t,"renderGray",e,n.u0,n.u0+.012,.33,r.head,-.38,.002),ae(t,"renderGray",e,n.u1-.012,n.u1,.33,r.head,-.38,.002),ae(t,"renderGray",e,n.u0-.2,n.u0+.012,.33,r.head,s,-.38),ae(t,"renderGray",e,n.u1-.012,n.u1+.2,.33,r.head,s,-.38),ae(t,"renderGray",e,n.u0,n.u1,r.head,r.lintelTop,s,.07)}),t.section("EntranceDoor",()=>{let s=e.offset(0,0,-r.recessDepth),o={u0:n.u0+.12,u1:n.u1-.12,v0:.33,v1:r.head-.08};On(t,"renderGray",s,{u0:n.u0,u1:n.u1,v0:.33,v1:r.head},-.25,0,[o]),ki(i,s,o,{inset:.03,panelWidths:r.panels,door:!0,wallT:.25,frameKey:"frame"}),Rc(i,s,n.u0-.6,n.u1+.6,.33,.33+3,-.25,-3.2,!0,"stairInterior");let a=o.u0+.07+(o.u1-o.u0-.14)*r.panels[0]/r.panels.reduce((c,l)=>c+l,0)+.18;nn(t,"steel",s,[[a,.95,.02],[a,1.75,.02]],.015,8)}),t.section("StairGlazing",()=>{let s=r.lintelTop,o=Mn.stairGlazingTop,a=.06;ae(t,"aluFrame",e,n.u0,n.u0+a,s,o,-.3,0),ae(t,"aluFrame",e,n.u1-a,n.u1,s,o,-.3,0),ae(t,"aluFrame",e,n.u0+a,n.u1-a,o-a,o,-.3,0),ae(t,"aluFrame",e,n.u0+a,n.u1-a,s,s+.05,-.3,-.02),ae(t,"aluFrame",e,(n.u0+n.u1)/2-.03,(n.u0+n.u1)/2+.03,s,o,-.3,-.2);for(let u of[ot[1]+.6,ot[2]+.6])ae(t,"aluFrame",e,n.u0+a,n.u1-a,u,u+.05,-.3,-.2);t.add("glass",xr(n.u0+a,n.u1-a,s+.05,o-a,-.245,-.24),e);let c=n.u1-n.u0-2*a,l=Math.floor(c/Mn.finSpacing),h=c/l;for(let u=0;u<l;u++){let f=n.u0+a+h*(u+.5);ae(t,"aluFin",e,f-.017,f+.017,s+.05,Mn.stairSpandrel,-.19,-.03)}ae(t,"aluFin",e,n.u0+a,n.u1-a,yr-.03,yr+.03,-.2,-.012),ae(t,"spandrel",e,n.u0+a,n.u1-a,Mn.stairSpandrel,o-a,-.24,-.2)}),t.section("Stairwell",()=>{let s=n.u0-.2,o=n.u1+.2,a=(s+o)/2;Rc(i,e,s,o,r.head,Mn.stairGlazingTop+.3,-.38,-.38-5,!0,"stairInterior");for(let c=0;c<3;c++){let l=ot[c]+1.5;l>r.head&&ae(t,"concrete",e,s,o,l-.22,l,-.38-1.3,-.38-.02),t.add("concrete",Cc(s,a-.05,-.38-3.6,-.38-1.3,ot[c],l,.25),e),c<2&&(t.add("concrete",Cc(a+.05,o,-.38-3.6,-.38-1.3,ot[c+1],l,.25),e),nn(t,"steel",e,[[a,l+.9,-.38-1.3],[a,ot[c+1]+.9,-.38-3.6]],.02,8))}}),t.section("LandingAndRamp",()=>{let s=Mn.landing,o=Mn.ramp,a=n.u0-.15,c=n.u1+.15;ae(t,"paving",e,a,c,0,s.top,0,s.depth),ae(t,"paving",e,a,9-.02,0,s.top/2,s.depth,s.depth+.36),ae(t,"paving",e,a-.36,a,0,s.top/2,.15,s.depth+.36);let l=c-o.width;t.add("paving",Cc(l,c,s.depth,s.depth+o.length,s.top,0),e);let h=u=>s.top-s.top*(u-s.depth)/o.length;for(let u of[l+.06,c-.06]){let f=s.depth+.15,d=s.depth+o.length-.25;nn(t,"steel",e,[[u,h(f),f],[u,h(f)+.92,f]],.024,8),nn(t,"steel",e,[[u,h(d),d],[u,h(d)+.92,d]],.024,8),nn(t,"steel",e,[[u,h(f)+.6,f-.3],[u,h(f)+.92,f-.3],[u,h(d)+.92,d+.3],[u,h(d)+.6,d+.3]],.022,10)}})})}function Hf(i,e,t,n,r){let{bins:s}=i,o=(b,_)=>t?[12.3-_,12.3-b]:[b,_],a=[],c=vr.greyStrip,l=(c.s0+c.s1)/2,[h,u]=o(l-vr.narrowW/2,l+vr.narrowW/2),[f,d]=o(vr.band.s0,vr.band.s1),m=vr.bandWindowW,g=[];for(let b=0;b<3;b++){let _=Mo(h,u,b);if(a.push(_),b<2&&g.push(_),Hc(i,e,_,b),b<2){let y=Mo(f,d,b);a.push(y);for(let[w,E]of[[f,f+m],[d-m,d]])ki(i,e,{...y,u0:w,u1:E},{inset:.12,wallT:.38,room:zh(b)});ae(s,"wood",e,f+m,d-m,y.v0,y.v1,-.17,-.12),ae(s,"sill",e,f-.035,d+.035,y.v0-.04,y.v0+.008,-.12,.055)}else for(let[y,w]of[[f,f+m],[d-m,d]]){let E=Mo(y,w,b);a.push(E),Hc(i,e,E,b)}}Sr(i,e,.38,n-.38,a);let[x,p]=o(c.s0,c.s1);On(s,"renderGray",e,{u0:x,u1:p,v0:.33,v1:yr},-.01,.012,g),Sh(i,e,r,yo+.08,Gf)}function Cy(i){let e=So.rear,{bins:t}=i,n=St.central,r=n.projection,s=-St.loggiaRecess,o=St.portal;t.section("Facades/Rear",()=>{let a=[];for(let l of[0,1]){let h=kc(St.loggiaDoor.u0,St.loggiaDoor.u1,l),u=Mo(St.loggiaWindow.u0,St.loggiaWindow.u1,l);a.push(h,u),Vc(i,e,h,l,2,s),Hc(i,e,u,l,s)}let c=kc(St.terraceDoor.u0,St.terraceDoor.u1,2);a.push(c),Vc(i,e,c,2,2,s),Sr(i,e,0,n.u0,a,s)}),t.section("RearBays/CentralBay",()=>{let a=[];for(let d of[0,1,2]){let m=kc(St.centralDoor.u0,St.centralDoor.u1,d);a.push(m),Vc(i,e,m,d,3,r)}Sr(i,e,n.u0,n.u1,a,r);let c=Pt.facade(Ot(9-n.u0,0,-6.15-s),Ot(0,0,-1),Ot(1,0,0));Sr(i,c,0,r-s-.38,[]);let l=Pt.facade(Ot(9-n.u1,0,-6.15-r+.38),Ot(0,0,1),Ot(-1,0,0));Sr(i,l,0,r-.38,[]);let h=St.boxBalcony;for(let d of[1,2])_f(i,e,h.u0,h.u1,r,h.depth,ot[d],h.slabT,h.cheek);let u=St.screens,f=St.terrace.top;Eh(i,e,u.rightU,o.face,o.face+u.length,f,f+u.height,u.thickness),Eh(i,e,n.u1-u.leftInset,r,r+u.length,f,f+u.height,u.thickness)}),t.section("RearBays/SideBay",()=>{let a=[];for(let l of[0,1,2]){let h=kc(St.openDoor.u0,St.openDoor.u1,l);a.push(h),Vc(i,e,h,l,2)}Sr(i,e,n.u1,18,a);let c=St.openBalcony;for(let l of[1,2])gf(i,e,c.u0,c.u1,0,c.depth,ot[l],c.slabT)}),t.section("RearBays/CornerPortal",()=>{let a=o.cornerPier,c=o.face-o.beamT,l=o.slabT;ae(t,"render",e,o.u0,a.u1,0,o.top,a.w0,o.face),ae(t,"render",e,o.innerPier.u0,o.u1,0,o.beamBottom,s,o.face),ae(t,"render",e,o.u0,o.u1,o.beamBottom,o.top,c,o.face),ae(t,"concrete",e,o.u0,o.u1,o.beamBottom,ot[2],s,a.w0),ae(t,"concrete",e,a.u1,o.u1,o.beamBottom,ot[2],a.w0,c),ae(t,"deck",e,o.u0+.02,o.u1,ot[2],ot[2]+.015,s,a.w0),ae(t,"deck",e,a.u1,o.u1,ot[2],ot[2]+.015,a.w0,c);let h=o.face-.15;ae(t,"concrete",e,o.u0,o.innerPier.u0,ot[1]-l,ot[1],s,a.w0),ae(t,"concrete",e,a.u1,o.innerPier.u0,ot[1]-l,ot[1],a.w0,h),ae(t,"deck",e,o.u0+.02,o.innerPier.u0,ot[1],ot[1]+.015,s,a.w0),ae(t,"deck",e,a.u1,o.innerPier.u0,ot[1],ot[1]+.015,a.w0,h-.02),Vi(i,e,[{a:[a.u1,h+.018],b:[o.innerPier.u0,h+.018],vBot:ot[1]-l+.1}],ot[1]+1.06);let u=So.right,f=12.3+s+.02,d=12.3+a.w0,m=-o.u0+.018;Vi(i,u,[{a:[f,m],b:[d,m],vBot:ot[1]-l+.1}],ot[1]+1.06),Vi(i,u,[{a:[f,m],b:[d,m],vBot:ot[2]-l+.1}],ot[2]+1.06)}),t.section("Terraces",()=>{let a=St.terrace,c=a.step,l=a.top,h=o.u0-.35;ae(t,"terrace",e,h,n.u1,0,l,s,a.depthCentral),ae(t,"terrace",e,h-c,n.u1+c,0,l/2,a.depthCentral,a.depthCentral+c),ae(t,"terrace",e,h-c,h,0,l/2,s-c,a.depthCentral),ae(t,"terrace",e,h-c,0,0,l/2,s-c,s),ae(t,"terrace",e,n.u1,n.u1+c,0,l/2,a.depthSide+c,a.depthCentral),ae(t,"terrace",e,n.u1,18,0,l,0,a.depthSide),ae(t,"terrace",e,n.u1,18+c,0,l/2,a.depthSide,a.depthSide+c),ae(t,"terrace",e,18,18+c,0,l/2,0,a.depthSide)})}function Wf(){let i=St.portal;return new Ut(Ot(-9,0,-6.15-i.face),Ot(9-i.u0,0,6.15)).applyMatrix4(new it().makeScale(1,1,1))}function Xf(i){let e=i,t=-6.15-St.central.projection-St.boxBalcony.depth;return{walls:new Ut(Ot(-9-e,-1,t-e),Ot(9-St.portal.u0+e,Gi+.05,6.15+e)).applyMatrix4(new it().makeScale(1,1,1)),roofTop:(s,o)=>{let a=s/1,c=o/1;return Math.abs(a)>Wi+e||Math.abs(c)>Xi+e?null:Mr(a,c)*1}}}function qf(i){let e=new ls,t={bins:e,rand:In(2024)};Ry(t);let n=12.3-St.loggiaRecess;e.section("Facades/Right",()=>Hf(t,So.right,!1,n,n-.25)),e.section("Facades/Left",()=>Hf(t,So.left,!0,12.3,.28)),Cy(t),e.section("Roof",()=>Vf(t,i));let r=e.build("Building",i,Qd);return r.traverse(s=>{let o=kf[s.name];o&&(s.userData.evidence=o.status)}),r.scale.setScalar(1),r}var Er={lens:{fov:30,minHorizontalFov:36,near:.3,far:600},start:{azimuth:144.5,elevation:3},margin:.07,controls:{damping:.08,rotateSpeed:.6,zoomSpeed:.9,panSpeed:.7,minDistance:10,wallClearance:3,roofClearance:1.5,maxDistanceFactor:2,minPolar:4,maxPolar:180,minEyeHeight:1.2,panSlack:2,minTargetY:1,autoRotate:!1,keyRotate:6,keyZoom:1.12,resetMs:900},render:{maxPixelRatio:1.5,maxPixelRatioTouch:1.5,shadowMapSize:1536,shadowMapSizeTouch:1024,toneMapping:"neutral",exposure:1,adaptive:!0},lighting:{sunAzimuth:125,sunElevation:50,sunColor:"#fff1df",sunIntensity:2.4,shadowRadius:2,skyColor:"#dfe9f5",groundColor:"#8f8a7e",fillIntensity:1.1,environmentIntensity:.75,bounceIntensity:.55},ground:{shadowOpacity:.22,tint:.05,fadeInner:10,fadeOuter:22,contactOpacity:.32,contactSpread:2.2}},Oh={...Er,start:{azimuth:16,elevation:54},margin:.06,controls:{...Er.controls,minDistance:3.5,wallClearance:.35,roofClearance:.6,maxDistanceFactor:2.2,maxPolar:78,panSlack:1.2,minTargetY:0},render:{...Er.render,exposure:1.1},lighting:{...Er.lighting,sunAzimuth:38,sunElevation:56,sunColor:"#ffd6a0",sunIntensity:2.25,shadowRadius:3,skyColor:"#f6e6cf",groundColor:"#9a8268",fillIntensity:1.55,environmentIntensity:.5,bounceIntensity:.4},ground:{...Er.ground,shadowOpacity:.2,fadeInner:7,fadeOuter:15,contactOpacity:.34,contactSpread:.9}};var Yf={start:{azimuth:144.5,elevation:3,label:"Rear-right three-quarter view"},front:{azimuth:37,elevation:3,label:"Front-right, as image 1"},rearRight:{azimuth:138,elevation:3,label:"Rear-right, as image 2"},rearLeft:{azimuth:225,elevation:3,label:"Rear-left, as image 3"},aerial:{azimuth:0,elevation:47,label:"From above the entrance, as image 5"}},Zf={img1:{aspect:2120/1398,image:"/validation/img1.jpg",position:[15.28,1.71,19.78],dir:[-.605,-.797],focal:.7905,horizon:.7885},img2:{aspect:2136/1402,image:"/validation/img2.jpg",position:[18.458,1.807,-17.669],dir:[-.7128,.7013],focal:.7627,horizon:.7798},img3:{aspect:2122/1388,image:"/validation/img3.jpg",position:[-18.305,1.779,-16.835],dir:[.7238,.69],focal:.7783,horizon:.7907},img5:{aspect:1864/1284,image:"/validation/img5.jpg",position:[.05,34,28.05],target:[.1,19.47,14.3],fov:37.2}};var Py={id:"building",ariaLabel:"3D model of the building exterior",config:Er,palette:Dn,views:Yf,build:i=>({group:qf(i)}),footprint:Wf,keepOut:Xf,match:Zf},kh=(i,e)=>({id:`apartment-${i.id}`,ariaLabel:`3D floor plan of the ${e} residence`,config:Oh,palette:Uc,views:{start:{...Oh.start,label:"From above the front, turned a little"},plan:{azimuth:0,elevation:86,label:"Plan view, from straight above"},left:{azimuth:-70,elevation:40,label:"From the left"},right:{azimuth:70,elevation:40,label:"From the right"},rear:{azimuth:200,elevation:48,label:"From the rear"}},build:t=>Pf(i,t),fitCell:.05,footprint:()=>If(i),keepOut:t=>Df(i,t)}),Kf=kh(Lf,"one-bedroom"),Bh=kh(Ff,"two-bedroom"),$f=kh(Nf,"three-bedroom"),_s={building:Py,[Kf.id]:Kf,[Bh.id]:Bh,[$f.id]:$f,apartment:Bh};var Jf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Iy={neutral:La,agx:Da,aces:Ia};function jf(i,e={}){let t=_s[e.model??"building"]??_s.building,n=t.config,r=n.render,s=e.match&&t.match?t.match[e.match]:void 0,o=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,a=o?r.maxPixelRatioTouch:r.maxPixelRatio,c=o?r.shadowMapSizeTouch:r.shadowMapSize,l;try{l=new vc({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch(F){return console.error(F),e.onError?.("webgl"),null}let h=Math.min(window.devicePixelRatio||1,a);l.setPixelRatio(h),l.setClearColor(0,0),l.debug.checkShaderErrors=e.checkShaderErrors!==!1,l.outputColorSpace=Zt,l.toneMapping=Iy[r.toneMapping],l.toneMappingExposure=r.exposure,l.shadowMap.enabled=!0,l.shadowMap.type=Sa,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0;let u=l.domElement;u.style.display="block",u.style.width="100%",u.style.height="100%",u.style.touchAction="none",u.style.outline="none",u.tabIndex=0,u.setAttribute("role","application"),u.setAttribute("aria-roledescription","3D viewer"),u.setAttribute("aria-label",t.ariaLabel),i.appendChild(u);let f=new ir,d,m=[],g=Mh(n.lighting),x=performance.now();try{f.environment=hf(l,g),f.environmentIntensity=n.lighting.environmentIntensity;let F=Math.min(8,l.capabilities.getMaxAnisotropy()),B=t.build(tf(F,t.palette));d=B.group,m=B.occluders??[]}catch(F){return console.error(F),l.dispose(),u.remove(),e.onError?.("build"),null}let p=performance.now()-x;f.add(d),d.updateMatrixWorld(!0),m=m.map(F=>F.clone().applyMatrix4(d.matrixWorld));let b=mf(d);f.add(df(t.footprint(),n.ground));let{sun:_,hemi:y,bounce:w}=uf(b,c,n.lighting);f.add(_,_.target,y,w,w.target);let E=ff(d,t.fitCell),C=new Qt(n.lens.fov,1,n.lens.near,n.lens.far),D=F=>{!F.ctrlKey&&!F.metaKey&&F.stopImmediatePropagation()};e.wheelZoom===!1&&u.addEventListener("wheel",D,{capture:!0,passive:!0});let S=of(C,u,n.controls);e.touchAction&&(u.style.touchAction=e.touchAction);let M=new wc(S,t.keepOut(n.controls.wallClearance),b,n.controls);s&&(S.enabled=!1);let I=F=>F&&typeof F=="object"?F:t.views[F??"start"]??t.views.start,N=I(e.view??e.initialView),k=typeof N.fov=="number"?N.fov:null,V=typeof e.fitMargin=="number"?1-e.fitMargin:n.margin,q=e.viewShift??[0,0],K=Ac(N.azimuth,N.elevation),re=K.clone(),Z=F=>xf(E,F,C.fov,C.aspect,V),ce=F=>{if(k!==null)return k;let B=mt.degToRad(n.lens.minHorizontalFov),ee=2*Math.atan(Math.tan(B/2)/F);return Math.max(n.lens.fov,mt.radToDeg(ee))},ue=(F,B,ee)=>{if(C.position.set(...F.position),F.dir&&F.focal!==void 0&&F.horizon!==void 0){let _e=F.focal*B,Xe=2*F.horizon*ee;C.fov=mt.radToDeg(2*Math.atan(Xe/2/_e)),C.aspect=B/Xe,C.setViewOffset(B,Xe,0,0,B,ee),C.lookAt(F.position[0]+F.dir[0],F.position[1],F.position[2]+F.dir[1])}else C.clearViewOffset(),C.fov=F.fov??40,C.aspect=B/ee,C.lookAt(...F.target??[0,4,0]);C.updateProjectionMatrix()},Ee=document.createElement("div");Ee.className="viewer-labels",Ee.setAttribute("aria-hidden","true"),Ee.style.cssText="position:absolute;inset:0;overflow:hidden;pointer-events:none;";let Ze=(e.labels??[]).map(F=>{let B=document.createElement("div");B.className="viewer-label"+(F.minor?" viewer-label--minor":""),B.style.cssText="position:absolute;left:0;top:0;white-space:nowrap;will-change:transform;";let ee=document.createElement("span");if(ee.className="viewer-label__name",ee.textContent=F.text,B.appendChild(ee),F.detail){let _e=document.createElement("span");_e.className="viewer-label__detail",_e.textContent=F.detail,B.appendChild(_e)}return Ee.appendChild(B),{el:B,pos:new P(...F.position).applyMatrix4(d.matrixWorld),shown:!0}});Ze.length&&i.appendChild(Ee);let et=!0,tt=new P,lt=new Ii,J=new P,te=48,Se=null,De=()=>{if(!Ze.length)return;let F=i.clientWidth,B=i.clientHeight,_e=B/(2*Math.tan(mt.degToRad(C.fov/2))*Math.max(.1,C.position.distanceTo(S.target)))<te;_e!==Se&&(Se=_e,Ee.classList.toggle("is-compact",_e));for(let Xe of Ze){tt.copy(Xe.pos).project(C);let nt=et&&tt.z>-1&&tt.z<1&&Math.abs(tt.x)<1.05&&Math.abs(tt.y)<1.05;if(nt){let $t=C.position.distanceTo(Xe.pos);lt.origin.copy(C.position),lt.direction.subVectors(Xe.pos,C.position).normalize();for(let Yt of m)if(lt.intersectBox(Yt,J)&&J.distanceTo(C.position)<$t-.05){nt=!1;break}}Xe.el.style.transform=`translate3d(${(tt.x+1)/2*F}px, ${(1-tt.y)/2*B}px, 0) translate(-50%, -50%)`,nt!==Xe.shown&&(Xe.shown=nt,Xe.el.classList.toggle("is-hidden",!nt),Xe.el.style.opacity=nt?"":"0")}},we=0,Ke=!0,ft=!1,Oe=!1,Q=!0,A=null,$=null,oe=new Pn,le=new P,ie=[],Te=0,me=null,ye=!1,R=()=>{we||ft||!ye||!Ke||document.hidden||(we=requestAnimationFrame(v))},v=F=>{we=0;let B=!1;if(!s){if(A){let ee=Math.min(1,(F-A.start)/A.dur),_e=Jf(ee);S.target.lerpVectors(A.t0,A.t1,_e),oe.set(A.s0.radius+(A.s1.radius-A.s0.radius)*_e,A.s0.phi+(A.s1.phi-A.s0.phi)*_e,A.s0.theta+(A.s1.theta-A.s0.theta)*_e),C.position.copy(S.target).add(le.setFromSpherical(oe)),C.lookAt(S.target),ee>=1&&(A=null),B=!0}if($){let ee=Math.min(1,(F-$.start)/$.dur),_e=Jf(ee);oe.set($.from.radius+($.r1-$.from.radius)*_e,$.from.phi,$.from.theta+$.dTheta*_e),C.position.copy(S.target).add(le.setFromSpherical(oe)),C.lookAt(S.target),ee>=1&&($=null),B=!0}M.beforeUpdate(),B=S.update()||B,B=M.afterUpdate()||B}l.render(f,C),De(),Oe||(Oe=!0,i.dataset.ready="1",e.onReady?.()),O(F,B),B&&R()},O=(F,B)=>{if(B&&Te){if(ie.push(F-Te),ie.length>=40){let ee=ie.reduce((_e,Xe)=>_e+Xe,0)/ie.length;me=ee,ie.length=0,r.adaptive&&ee>28&&h>1&&(h=Math.max(1,h-.25),l.setPixelRatio(h),ne())}}else ie.length=0;Te=B?F:0},Y=(F,B,ee)=>{let _e=F.target.clone().addScaledVector(B,F.distance),Xe=F.target.clone();if(M.setMaxDistance(Math.max(F.distance*n.controls.maxDistanceFactor,n.controls.minDistance*2)),ee){let nt=new Pn().setFromVector3(C.position.clone().sub(S.target)),$t=new Pn().setFromVector3(_e.clone().sub(Xe)),Yt=$t.theta-nt.theta;Yt=mt.euclideanModulo(Yt+Math.PI,Math.PI*2)-Math.PI,$t.theta=nt.theta+Yt,A={s0:nt,s1:$t,t0:S.target.clone(),t1:Xe,start:performance.now(),dur:n.controls.resetMs}}else A=null,C.position.copy(_e),S.target.copy(Xe),C.lookAt(Xe);R()},j=(F=!0)=>{s||(Q=!0,$=null,re=K.clone(),Y(Z(re),re,F))},W=(F,B=!0)=>{if(s)return;let ee=I(F);Q=!0,$=null,re=Ac(ee.azimuth,ee.elevation),Y(Z(re),re,B)},Ce=(F,B,ee=1)=>{if(s)return;A=null,Q=!1;let _e=new Pn().setFromVector3(C.position.clone().sub(S.target));$={from:_e,dTheta:mt.degToRad(F),r1:_e.radius*ee,start:performance.now(),dur:Math.max(1,B)},R()},xe=F=>{if(s)return;let B=C.position.distanceTo(S.target),ee=mt.clamp(B*F,S.minDistance,S.maxDistance);Ce(0,380,ee/B)},Le=F=>{et=F,De()},Re=F=>{s||(S.enabled=F,u.style.pointerEvents=F?"":"none",u.tabIndex=F?0:-1,!F&&document.activeElement===u&&u.blur())};Re(e.interactive!==!1);let ne=()=>{let F=Math.max(1,i.clientWidth),B=Math.max(1,i.clientHeight);if(l.setSize(F,B,!1),s)ue(s,F,B);else{let ee=C.fov;if(C.aspect=F/B,C.fov=ce(C.aspect),(q[0]||q[1])&&C.setViewOffset(F,B,-q[0]*F,-q[1]*B,F,B),C.updateProjectionMatrix(),Q&&!A)Y(Z(re),re,!1);else if(Math.abs(ee-C.fov)>.001){let _e=Math.tan(mt.degToRad(ee/2))/Math.tan(mt.degToRad(C.fov/2)),Xe=C.position.clone().sub(S.target).multiplyScalar(_e);C.position.copy(S.target).add(Xe)}}R()},he=new ResizeObserver(ne);he.observe(i),ne();let Ue=()=>{A=null,$=null,Q&&(Q=!1,e.onInteract?.())};S.addEventListener("start",Ue),S.addEventListener("change",R);let Ne=()=>{$=null};u.addEventListener("pointerdown",Ne);let ve=af(u,S,()=>{Ue(),R()},()=>j(!0),n.controls),Ge=cf(u,()=>j(!0)),L=new IntersectionObserver(F=>{Ke=F.some(B=>B.isIntersecting),Ke&&R()});L.observe(i);let ge=()=>{document.hidden||R()};document.addEventListener("visibilitychange",ge);let fe=F=>{F.preventDefault(),cancelAnimationFrame(we),we=0,e.onError?.("context-lost")},pe=()=>{l.shadowMap.needsUpdate=!0,Oe=!1,R()};return u.addEventListener("webglcontextlost",fe),u.addEventListener("webglcontextrestored",pe),l.compileAsync(f,C).catch(()=>{}).then(()=>{ye=!0,R()}),{canvas:u,reset:j,setView:W,setInteractive:Re,orbitBy:Ce,zoomBy:xe,setLabels:Le,stats(){let F=0;return d.traverse(B=>{B instanceof vt&&F++}),{drawCalls:l.info.render.calls,triangles:l.info.render.triangles,meshes:F,pixelRatio:h,shadowMapSize:c,buildMs:Math.round(p),frameMs:me===null?null:Math.round(me*10)/10}},dispose(){ft=!0,cancelAnimationFrame(we),he.disconnect(),L.disconnect(),document.removeEventListener("visibilitychange",ge),u.removeEventListener("webglcontextlost",fe),u.removeEventListener("webglcontextrestored",pe),S.removeEventListener("start",Ue),S.removeEventListener("change",R),u.removeEventListener("pointerdown",Ne),u.removeEventListener("wheel",D,{capture:!0}),ve(),Ge(),S.dispose();let F=new Set,B=new Set;f.traverse(ee=>{if(ee instanceof vt){ee.geometry.dispose();for(let _e of Array.isArray(ee.material)?ee.material:[ee.material])B.add(_e)}ee instanceof bi&&ee.dispose()});for(let ee of B){for(let _e of Object.values(ee))_e instanceof Vt&&F.add(_e);ee.dispose()}F.forEach(ee=>ee.dispose()),f.environment?.dispose(),_.shadow.map?.dispose(),l.dispose(),l.forceContextLoss(),u.remove(),Ee.remove()}}}function Dy(i="building",e={}){let t=_s[i]??_s.building;return e.textureBase?Jd(ef(t.palette),e.textureBase):Promise.resolve()}function Ly(i,e={}){let t=null,n=jf(i,{...e,checkShaderErrors:!1,onError:r=>{t=r,e.onError?.(r)}});if(!n)throw new Error(`3D viewer could not start (${t??"unknown"})`);return{canvas:n.canvas,setInteractive:n.setInteractive,reset:()=>n.reset(!0),setView:r=>n.setView(r,!0),orbitBy:n.orbitBy,zoomBy:n.zoomBy,setLabels:n.setLabels,dispose:n.dispose}}function Ny(){try{let e=document.createElement("canvas").getContext("webgl2");return e?(e.getExtension("WEBGL_lose_context")?.loseContext(),!0):!1}catch{return!1}}return up(Fy);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
