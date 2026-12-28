(()=>{var Uf=0,_u=1,Ff=2;var Co=1,Of=2,Dr=3,ws=0,un=1,sn=2,Ji=0,Nr=1,Ur=2,yu=3,Mu=4,Ro=5;var Ei=100,Bf=101,zf=102,kf=103,Gf=104,Vf=200,Hf=201,Wf=202,qf=203,Fr=204,Or=205,Xf=206,Yf=207,$f=208,Zf=209,Jf=210,Kf=211,Qf=212,jf=213,td=214,Oa=0,Ba=1,za=2,Sr=3,ka=4,Ga=5,Va=6,Ha=7,bu=0,ed=1,nd=2,Ci=0,Su=1,wu=2,Tu=3,Au=4,Eu=5,Cu=6,Ru=7;var Pu=300,Js=301,Br=302,gl=303,xl=304,Wa=1e3,Ti=1001,Xs=1002,nn=1003,id=1004;var Po=1005;var De=1006,vl=1007;var rn=1008;var kn=1009,Iu=1010,Lu=1011,zr=1012,_l=1013,Gn=1014,fi=1015,Vn=1016,yl=1017,Ml=1018,Ks=1020,Du=35902,Nu=35899,Uu=1021,Fu=1022,Hn=1023,Yi=1026,Ki=1027,Ou=1028,bl=1029,Ts=1030,Sl=1031;var wl=1033,Io=33776,Lo=33777,Do=33778,No=33779,Tl=35840,Al=35841,El=35842,Cl=35843,Rl=36196,Pl=37492,Il=37496,Ll=37488,Dl=37489,Uo=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Gl=37814,Vl=37815,Hl=37816,Wl=37817,ql=37818,Xl=37819,Yl=37820,$l=37821,Zl=36492,Jl=36494,Kl=36495,Ql=36283,jl=36284,Fo=36285,tc=36286;var uo=2300,qa=2301,Ua=2302,fu=2303,du=2400,pu=2401,mu=2402;var sd=3200;var Bu=0,rd=1,Qi="",Fn="srgb",Ys="srgb-linear",ho="linear",Me="srgb";var Fa=7680;var od=519,ad=512,ld=513,cd=514,Oo=515,ud=516,hd=517,zu=518,ku=519,fd=35044;var Wn="300 es",Kn=2e3,fo=2001;function Rm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dd(){let n=po("canvas");return n.style.display="block",n}var uf={},wr=null;function Gu(...n){let t="THREE."+n.shift();wr?wr("log",t,...n):console.log(t,...n)}function pd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=pd(n);let t="THREE."+n.shift();if(wr)wr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=pd(n);let t="THREE."+n.shift();if(wr)wr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function co(...n){let t=n.join(" ");t in uf||(uf[t]=!0,Yt(...n))}function md(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gd={[Oa]:Oa,[za]:Va,[ka]:ka,[Sr]:Ga,[Ba]:Ba,[Va]:za,[Ha]:Ha,[Ga]:Sr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,Xa=180/Math.PI;function Bo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function Im(n,t){return(n%t+t)%t}function Hc(n,t,e){return(1-e)*n+e*t}function xd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lm(n,t){if(t.constructor===Float32Array)return n;let e=Vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dm(n,t){if(t.constructor===Float32Array)return n;let e=Vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var $u=class $u{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$u.prototype.isVector2=!0;var re=$u,On=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==p||u!==d){let m=l*f+c*p+u*d+h*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);g=Math.sin(g*M)/E,a=Math.sin(a*M)/E,l=l*g+f*a,c=c*g+p*a,u=u*g+d*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+p*a,u=u*g+d*a,h=h*g+v*a;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+u*h+l*p-c*f,t[e+1]=l*d+u*f+c*h-a*p,t[e+2]=c*d+u*p+a*f-l*h,t[e+3]=u*d-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"YZX":this._x=f*u*h+c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h-f*p*d;break;case"XZY":this._x=f*u*h-c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h+f*p*d;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zu=class Zu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zu.prototype.isVector3=!0;var W=Zu,Wc=new W,hf=new On,Ju=class Ju{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],d=i[8],v=s[0],m=s[3],g=s[6],M=s[1],E=s[4],w=s[7],R=s[2],L=s[5],x=s[8];return r[0]=o*v+a*M+l*R,r[3]=o*m+a*E+l*L,r[6]=o*g+a*w+l*x,r[1]=c*v+u*M+h*R,r[4]=c*m+u*E+h*L,r[7]=c*g+u*w+h*x,r[2]=f*v+p*M+d*R,r[5]=f*m+p*E+d*L,r[8]=f*g+p*w+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,d=e*h+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=h*v,t[1]=(s*c-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(t,e)),this}rotate(t){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ju.prototype.isMatrix3=!0;var Kt=Ju,qc=new Kt,ff=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let n={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ys]:{primaries:t,whitePoint:i,transfer:ho,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}var de=Nm();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cr,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cr===void 0&&(cr=po("canvas")),cr.width=t.width,cr.height=t.height;let s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=cr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Um=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Bo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Fm=0,Yc=new W,Ve=class n extends Ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=De,o=rn,a=Hn,l=kn,c=n.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Bo(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Xs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Xs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Pu;Ve.DEFAULT_ANISOTROPY=1;var Ku=class Ku{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,w=(p+1)/2,R=(g+1)/2,L=(u+f)/4,x=(h+v)/4,_=(d+m)/4;return E>w&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=L/i,r=x/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=L/s,r=_/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=_/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-d)*(m-d)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-d)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ku.prototype.isVector4=!0;var ze=Ku,$a=class extends Ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends $a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},mo=class extends Ve{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Ve{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ml=class ml{constructor(t,e,i,s,r,o,a,l,c,u,h,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,p,d,v,m)}set(t,e,i,s,r,o,a,l,c,u,h,f,p,d,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,d=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,d=c*u,v=c*h;e[0]=f+v*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-d,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,d=c*u,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*h,d=a*u,v=a*h;e[0]=l*u,e[4]=d*c-p,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=v-f*h,e[8]=d*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+d,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Om,t,Bm)}lookAt(t,e,i){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),fs.crossVectors(i,Nn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),fs.crossVectors(i,Nn)),fs.normalize(),da.crossVectors(Nn,fs),s[0]=fs.x,s[4]=da.x,s[8]=Nn.x,s[1]=fs.y,s[5]=da.y,s[9]=Nn.y,s[2]=fs.z,s[6]=da.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],d=i[2],v=i[6],m=i[10],g=i[14],M=i[3],E=i[7],w=i[11],R=i[15],L=s[0],x=s[4],_=s[8],A=s[12],y=s[1],S=s[5],P=s[9],D=s[13],C=s[2],O=s[6],k=s[10],F=s[14],Z=s[3],H=s[7],K=s[11],it=s[15];return r[0]=o*L+a*y+l*C+c*Z,r[4]=o*x+a*S+l*O+c*H,r[8]=o*_+a*P+l*k+c*K,r[12]=o*A+a*D+l*F+c*it,r[1]=u*L+h*y+f*C+p*Z,r[5]=u*x+h*S+f*O+p*H,r[9]=u*_+h*P+f*k+p*K,r[13]=u*A+h*D+f*F+p*it,r[2]=d*L+v*y+m*C+g*Z,r[6]=d*x+v*S+m*O+g*H,r[10]=d*_+v*P+m*k+g*K,r[14]=d*A+v*D+m*F+g*it,r[3]=M*L+E*y+w*C+R*Z,r[7]=M*x+E*S+w*O+R*H,r[11]=M*_+E*P+w*k+R*K,r[15]=M*A+E*D+w*F+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],d=t[3],v=t[7],m=t[11],g=t[15],M=l*p-c*f,E=a*p-c*h,w=a*f-l*h,R=o*p-c*u,L=o*f-l*u,x=o*h-a*u;return e*(v*M-m*E+g*w)-i*(d*M-m*R+g*L)+s*(d*E-v*R+g*x)-r*(d*w-v*L+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],d=t[12],v=t[13],m=t[14],g=t[15],M=e*a-i*o,E=e*l-s*o,w=e*c-r*o,R=i*l-s*a,L=i*c-r*a,x=s*c-r*l,_=u*v-h*d,A=u*m-f*d,y=u*g-p*d,S=h*m-f*v,P=h*g-p*v,D=f*g-p*m,C=M*D-E*P+w*S+R*y-L*A+x*_;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return t[0]=(a*D-l*P+c*S)*O,t[1]=(s*P-i*D-r*S)*O,t[2]=(v*x-m*L+g*R)*O,t[3]=(f*L-h*x-p*R)*O,t[4]=(l*y-o*D-c*A)*O,t[5]=(e*D-s*y+r*A)*O,t[6]=(m*w-d*x-g*E)*O,t[7]=(u*x-f*w+p*E)*O,t[8]=(o*P-a*y+c*_)*O,t[9]=(i*y-e*P-r*_)*O,t[10]=(d*L-v*w+g*M)*O,t[11]=(h*w-u*L-p*M)*O,t[12]=(a*A-o*S-l*_)*O,t[13]=(e*S-i*A+s*_)*O,t[14]=(v*E-d*R-m*M)*O,t[15]=(u*R-h*E+f*M)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,d=r*h,v=o*u,m=o*h,g=a*h,M=l*c,E=l*u,w=l*h,R=i.x,L=i.y,x=i.z;return s[0]=(1-(v+g))*R,s[1]=(p+w)*R,s[2]=(d-E)*R,s[3]=0,s[4]=(p-w)*L,s[5]=(1-(f+g))*L,s[6]=(m+M)*L,s[7]=0,s[8]=(d+E)*x,s[9]=(m-M)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ur.set(s[0],s[1],s[2]).length(),a=ur.set(s[4],s[5],s[6]).length(),l=ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ai.copy(this);let c=1/o,u=1/a,h=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,e.setFromRotationMatrix(ai),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Kn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===Kn)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===fo)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Kn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===Kn)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===fo)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ml.prototype.isMatrix4=!0;var Ae=ml,ur=new W,ai=new Ae,Om=new W(0,0,0),Bm=new W(1,1,1),fs=new W,da=new W,Nn=new W,pf=new Ae,mf=new On,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zm=0,gf=new W,hr=new On,Gi=new Ae,pa=new W,ro=new W,km=new W,Gm=new On,xf=new W(1,0,0),vf=new W(0,1,0),_f=new W(0,0,1),yf={type:"added"},Vm={type:"removed"},fr={type:"childadded",child:null},$c={type:"childremoved",child:null},Bn=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Qn,i=new On,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Kt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(vf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(vf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pa.copy(t):pa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ro,pa,this.up):Gi.lookAt(pa,ro,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Gi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yf),fr.child=t,this.dispatchEvent(fr),fr.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vm),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bn.DEFAULT_UP=new W(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Im(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let i=vd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return de.workingToColorSpace(vn.copy(this),t),Math.round(ue(vn.r*255,0,255))*65536+Math.round(ue(vn.g*255,0,255))*256+Math.round(ue(vn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Fn){de.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(ma);let i=Hc(ds.h,ma.h,e),s=Hc(ds.s,ma.s,e),r=Hc(ds.l,ma.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new pe;pe.NAMES=vd;var $s=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new W,Vi=new W,Jc=new W,Hi=new W,dr=new W,pr=new W,Mf=new W,Kc=new W,Qc=new W,jc=new W,tu=new ze,eu=new ze,nu=new ze,xs=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),Vi.subVectors(i,e),Jc.subVectors(t,e);let o=li.dot(li),a=li.dot(Vi),l=li.dot(Jc),c=Vi.dot(Vi),u=Vi.dot(Jc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,d=(o*u-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,i),nu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(eu,r.y),o.addScaledVector(nu,r.z),o}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),Vi.subVectors(t,e),li.cross(Vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),li.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),pr.subVectors(r,i),Kc.subVectors(t,i);let l=dr.dot(Kc),c=pr.dot(Kc);if(l<=0&&c<=0)return e.copy(i);Qc.subVectors(t,s);let u=dr.dot(Qc),h=pr.dot(Qc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(dr,o);jc.subVectors(t,r);let p=dr.dot(jc),d=pr.dot(jc);if(d>=0&&p<=d)return e.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(pr,a);let m=u*d-p*h;if(m<=0&&h-u>=0&&p-d>=0)return Mf.subVectors(r,s),a=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(Mf,a);let g=1/(m+v+f);return o=v*g,a=f*g,e.copy(i).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vs=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),xa.subVectors(this.max,oo),mr.subVectors(t.a,oo),gr.subVectors(t.b,oo),xr.subVectors(t.c,oo),ps.subVectors(gr,mr),ms.subVectors(xr,gr),Vs.subVectors(mr,xr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Vs.z,Vs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Vs.z,0,-Vs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Vs.y,Vs.x,0];return!iu(e,mr,gr,xr,xa)||(e=[1,0,0,0,1,0,0,0,1],!iu(e,mr,gr,xr,xa))?!1:(va.crossVectors(ps,ms),e=[va.x,va.y,va.z],iu(e,mr,gr,xr,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new W,new W,new W,new W,new W,new W,new W,new W],ci=new W,ga=new vs,mr=new W,gr=new W,xr=new W,ps=new W,ms=new W,Vs=new W,oo=new W,xa=new W,va=new W,Hs=new W;function iu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hs.fromArray(n,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),u=i.dot(Hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Xe=new W,_a=new re,Wm=0,oe=class extends Ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fd,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?Vu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dm(t,this.array)}};var xo=class extends oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vo=class extends oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var en=class extends oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},qm=new vs,ao=new W,su=new W,$i=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(su)),this.expandByPoint(ao.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xm=0,Jn=new Ae,ru=new Bn,vr=new W,Un=new vs,lo=new vs,je=new W,Ue=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rm(t)?vo:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,i){return Jn.makeTranslation(t,e,i),this.applyMatrix4(Jn),this}scale(t,e,i){return Jn.makeScale(t,e,i),this.applyMatrix4(Jn),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new en(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Un.min,lo.min),Un.expandByPoint(je),je.addVectors(Un.max,lo.max),Un.expandByPoint(je)):(Un.expandByPoint(lo.min),Un.expandByPoint(lo.max))}Un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)je.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(t,c),je.add(vr)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new oe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new W,l[A]=new W;let u=new W,h=new W,f=new W,p=new re,d=new re,v=new re,m=new W,g=new W;function M(A,y,S){c[A]=c[y]=c[S]=1,u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,S),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,y),v.fromBufferAttribute(r,S),h.sub(u),f.sub(u),d.sub(p),v.sub(p);let P=1/(d.x*v.y-v.x*d.y);isFinite(P)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(P),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(P),a[A].add(m),a[y].add(m),a[S].add(m),l[A].add(g),l[y].add(g),l[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,y=E.length;A<y;++A){let S=E[A],P=S.start,D=S.count;for(let C=P,O=P+D;C<O;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let w=new W,R=new W,L=new W,x=new W;function _(A){L.fromBufferAttribute(s,A),x.copy(L);let y=a[A];w.copy(y),w.sub(L.multiplyScalar(L.dot(y))).normalize(),R.crossVectors(x,y);let P=R.dot(l[A])<0?-1:1;o.setXYZW(A,w.x,w.y,w.z,P)}for(let A=0,y=i.count;A<y;++A)c[A]&&_(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,u=new W,h=new W;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,d=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let g=0;g<u;g++)f[d++]=c[p++]}return new oe(f,u,h)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ou=new W,Ym=new W,$m=new Kt,ui=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ou.subVectors(i,e).cross(Ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$m.getNormalMatrix(t),s=this.coplanarPoint(ou).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zm=0,_s=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Bo(),this.name="",this.type="Material",this.blending=Nr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fr,this.blendDst=Or,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ui().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new W,au=new W,ya=new W,Ma=new W,_o=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){au.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(au);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),u=Math.abs(1-o*o),h,f,p,d;if(u>0)if(h=o*l-a,f=o*a-l,d=r*u,h>=0)if(f>=-d)if(f<=d){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-d?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=d?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(au).addScaledVector(ya,f),p}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=i.x-o.x,M=i.y-o.y,E=i.z-o.z,w=Math.abs(l),R=Math.abs(c),L=Math.abs(u),x,_,A,y,S,P,D,C,O,k,F,Z;if(w>=R&&w>=L?(A=l,P=h,O=d,Z=g,l>=0?(x=c,_=u,y=f,S=p,D=v,C=m,k=M,F=E):(x=u,_=c,y=p,S=f,D=m,C=v,k=E,F=M)):R>=L?(A=c,P=f,O=v,Z=M,c>=0?(x=u,_=l,y=p,S=h,D=m,C=d,k=E,F=g):(x=l,_=u,y=h,S=p,D=d,C=m,k=g,F=E)):(A=u,P=p,O=m,Z=E,u>=0?(x=l,_=c,y=h,S=f,D=d,C=v,k=g,F=M):(x=c,_=l,y=f,S=h,D=v,C=d,k=M,F=g)),A===0)return null;let H=x/A,K=_/A,it=1/A,dt=y-H*P,At=S-K*P,J=D-H*O,mt=C-K*O,ut=k-H*Z,Rt=F-K*Z,X=ut*mt-Rt*J,ot=dt*Rt-At*ut,It=J*At-mt*dt;if(s){if(X<0||ot<0||It<0)return null}else if((X<0||ot<0||It<0)&&(X>0||ot>0||It>0))return null;let Mt=X+ot+It;if(Mt===0)return null;let Et=it*(X*P+ot*O+It*Z);return(Mt>0?Et<0:Et>0)?null:this.at(Et/Mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ja=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new Ae,Ws=new _o,ba=new $i,Sf=new W,Sa=new W,wa=new W,Ta=new W,lu=new W,Aa=new W,wf=new W,Ea=new W,Pe=class extends Bn{constructor(t=new Ue,e=new Ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(lu.fromBufferAttribute(h,t),o?Aa.addScaledVector(lu,u):Aa.addScaledVector(lu.sub(e),u))}e.add(Aa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(ba.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(ba,Sf)===null||Ws.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,R=E;w<R;w+=3){let L=a.getX(w),x=a.getX(w+1),_=a.getX(w+2);s=Ca(this,g,t,i,c,u,h,L,x,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let M=a.getX(m),E=a.getX(m+1),w=a.getX(m+2);s=Ca(this,o,t,i,c,u,h,M,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,R=E;w<R;w+=3){let L=w,x=w+1,_=w+2;s=Ca(this,g,t,i,c,u,h,L,x,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let M=m,E=m+1,w=m+2;s=Ca(this,o,t,i,c,u,h,M,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jm(n,t,e,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ws,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:n}}function Ca(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Sa),n.getVertexPosition(l,wa),n.getVertexPosition(c,Ta);let u=Jm(n,t,e,i,Sa,wa,Ta,wf);if(u){let h=new W;xs.getBarycoord(wf,Sa,wa,Ta,h),s&&(u.uv=xs.getInterpolatedAttribute(s,a,l,c,h,new re)),r&&(u.uv1=xs.getInterpolatedAttribute(r,a,l,c,h,new re)),o&&(u.normal=xs.getInterpolatedAttribute(o,a,l,c,h,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};xs.getNormal(Sa,wa,Ta,f.normal),u.face=f,u.barycoord=h}return u}var Ka=class extends Ve{constructor(t=null,e=1,i=1,s,r,o,a,l,c=nn,u=nn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends oe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var qs=new $i,Km=new re(.5,.5),Ra=new W,Zs=class{constructor(t=new ui,e=new ui,i=new ui,s=new ui,r=new ui,o=new ui){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],M=r[12],E=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-o,p-u,g-d,R-M).normalize(),s[1].setComponents(c+o,p+u,g+d,R+M).normalize(),s[2].setComponents(c+a,p+h,g+v,R+E).normalize(),s[3].setComponents(c-a,p-h,g-v,R-E).normalize(),i)s[4].setComponents(l,f,m,w).normalize(),s[5].setComponents(c-l,p-f,g-m,R-w).normalize();else if(s[4].setComponents(c-l,p-f,g-m,R-w).normalize(),e===Kn)s[5].setComponents(c+l,p+f,g+m,R+w).normalize();else if(e===fo)s[5].setComponents(l,f,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=Km.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new Ae,Qa=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ja=class extends _s{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Af=new Ae,gu=new _o,Pa=new $i,Ia=new W,Cr=class extends Bn{constructor(t=new Ue,e=new ja){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;Af.copy(s).invert(),gu.copy(t.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,v=p;d<v;d++){let m=c.getX(d);Ia.fromBufferAttribute(h,m),Ef(Ia,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let d=f,v=p;d<v;d++)Ia.fromBufferAttribute(h,d),Ef(Ia,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ef(n,t,e,i,s,r,o){let a=gu.distanceSqToPoint(n);if(a<e){let l=new W;gu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends Ve{constructor(t=[],e=Js,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ys=class extends Ve{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends Ve{constructor(t,e,i=Gn,s,r,o,a=nn,l=nn,c,u=Yi,h=1){if(u!==Yi&&u!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mo=class extends hi{constructor(t,e=Gn,i=Js,s,r,o=nn,a=nn,l,c=Yi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},bo=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zi=class n extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(h,2));function d(v,m,g,M,E,w,R,L,x,_,A){let y=w/x,S=R/_,P=w/2,D=R/2,C=L/2,O=x+1,k=_+1,F=0,Z=0,H=new W;for(let K=0;K<k;K++){let it=K*S-D;for(let dt=0;dt<O;dt++){let At=dt*y-P;H[v]=At*M,H[m]=it*E,H[g]=C,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[g]=L>0?1:-1,u.push(H.x,H.y,H.z),h.push(dt/x),h.push(1-K/_),F+=1}}for(let K=0;K<_;K++)for(let it=0;it<x;it++){let dt=f+it+O*K,At=f+it+O*(K+1),J=f+(it+1)+O*(K+1),mt=f+(it+1)+O*K;l.push(dt,At,mt),l.push(At,J,mt),Z+=6}a.addGroup(p,Z,A),p+=Z,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var tl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new re:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],o=[],a=new W,l=new Ae;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ue(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Hu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Cf=new W,Rf=new W,cu=new Hu,uu=new Hu,hu=new Hu,Rr=class extends tl{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Rf.subVectors(s[0],s[1]).add(s[0]),c=Rf);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Cf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),cu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,d,v,m),uu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,d,v,m),hu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,d,v,m)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),uu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),hu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(cu.calc(l),uu.calc(l),hu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var So=class n extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],d=[],v=[],m=[];for(let g=0;g<u;g++){let M=g*f-o;for(let E=0;E<c;E++){let w=E*h-r;d.push(w,-M,0),v.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let E=M+c*g,w=M+c*(g+1),R=M+1+c*(g+1),L=M+1+c*g;p.push(E,w,L),p.push(w,R,L)}this.setIndex(p),this.setAttribute("position",new en(d,3)),this.setAttribute("normal",new en(v,3)),this.setAttribute("uv",new en(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var wo=class n extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new W,f=new W,p=[],d=[],v=[],m=[];for(let g=0;g<=i;g++){let M=[],E=g/i,w=o+E*a,R=t*Math.cos(w),L=Math.sqrt(t*t-R*R),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let A=_/e,y=s+A*r;h.x=-L*Math.cos(y),h.y=R,h.z=L*Math.sin(y),d.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-E),M.push(c++)}u.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){let E=u[g][M+1],w=u[g][M],R=u[g+1][M],L=u[g+1][M+1];(g!==0||o>0)&&p.push(E,w,L),(g!==i-1||l<Math.PI)&&p.push(w,R,L)}this.setIndex(p),this.setAttribute("position",new en(d,3)),this.setAttribute("normal",new en(v,3)),this.setAttribute("uv",new en(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var To=class n extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new W,p=new W,d=new W;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let g=0;g<=s;g++){let M=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(M),p.y=(t+e*Math.cos(m))*Math.sin(M),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),d.subVectors(p,f).normalize(),u.push(d.x,d.y,d.z),h.push(g/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,w=(s+1)*v+m;l.push(g,M,w),l.push(M,E,w)}this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Pf(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Pf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function yn(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function Pf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var _d={clone:Qs,merge:yn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},el=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nl=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function La(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ms=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends Ms{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pu:r=t,a=2*e-i;break;case mu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:o=t,l=2*i-e;break;case mu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-e)/(s-e),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,M=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,E=(-1-p)*m+(1.5+p)*v+.5*d,w=p*m-p*v;for(let R=0;R!==a;++R)r[R]=g*o[u+R]+M*o[c+R]+E*o[l+R]+w*o[h+R];return r}},rl=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},ol=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends Ms{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(i-e)/(s-e),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let f=a*2,p=t-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=p*f+d*2,M=h[g],E=h[g+1],w=t*f+d*2,R=u[w],L=u[w+1],x=n0(i,e,M,R,s);r[d]=yd(x,v,E,L,m)}return r}};function yd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function e0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function n0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=yd(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=e0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),La(t.settings)&&(i.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case qa:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break;case fu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return fu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;La(this.settings)&&(If(this.settings.inTangents,t),If(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;La(this.settings)&&(Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Pm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let d=0;d!==i;++d){let v=e[h+d];if(v!==e[f+d]||v!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function If(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=qa;var bs=class extends zn{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=uo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};ll.prototype.ValueTypeName="color";var cl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};cl.prototype.ValueTypeName="number";var ul=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)On.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ao=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends zn{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=uo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="vector";var fl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new fl,dl=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=new W,Na=new On,wi=new W,Eo=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Da,Na,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Da,Na,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new W,Df=new re,Nf=new re,tn=class extends Eo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Df,Nf),e.subVectors(Nf,Df)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pr=class extends Eo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ir=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,Mr=1,Lr=class extends Bn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(yr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new tn(yr,Mr,t,e);r.layers=this.layers,this.add(r);let o=new tn(yr,Mr,t,e);o.layers=this.layers,this.add(o);let a=new tn(yr,Mr,t,e);a.layers=this.layers,this.add(a);let l=new tn(yr,Mr,t,e);l.layers=this.layers,this.add(l);let c=new tn(yr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},pl=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qu="\\[\\]\\.:\\/",i0=new RegExp("["+qu+"]","g"),Xu="[^"+qu+"]",s0="[^"+qu.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",Xu),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),c0=new RegExp("^"+r0+o0+a0+l0+"$"),u0=["material","materials","bones","map"],xu=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=xu;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var Qu=class Qu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Qu.prototype.isMatrix2=!0;var vu=Qu;function Yu(n,t,e,i){let s=h0(i);switch(e){case Uu:return n*t;case Ou:return n*t/s.components*s.byteLength;case bl:return n*t/s.components*s.byteLength;case Ts:return n*t*2/s.components*s.byteLength;case Sl:return n*t*2/s.components*s.byteLength;case Fu:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case wl:return n*t*4/s.components*s.byteLength;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(n,16)*Math.max(t,8)/4;case Tl:case El:return Math.max(n,8)*Math.max(t,8)/2;case Rl:case Pl:case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Il:case Uo:case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Jl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ql:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fo:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(n){switch(n){case kn:case Iu:return{byteLength:1,components:1};case zr:case Lu:case Vn:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case Gn:case _l:case fi:return{byteLength:4,components:1};case Du:case Nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function d0(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<h.length;p++){let d=h[f],v=h[p];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,d=h.length;p<d;p++){let v=h[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fg=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,Ix=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:v0,alphatest_pars_fragment:_0,aomap_fragment:y0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:E0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:G0,emissivemap_pars_fragment:V0,colorspace_fragment:H0,colorspace_pars_fragment:W0,envmap_fragment:q0,envmap_common_pars_fragment:X0,envmap_pars_fragment:Y0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:rg,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:K0,fog_fragment:Q0,fog_pars_fragment:j0,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:ug,lights_physical_pars_fragment:hg,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:_g,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Ag,morphcolor_vertex:Eg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Pg,normal_fragment_begin:Ig,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,opaque_fragment:Gg,packing:Vg,premultiplied_alpha_fragment:Hg,project_vertex:Wg,dithering_fragment:qg,dithering_pars_fragment:Xg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Kg,shadowmask_pars_fragment:Qg,skinbase_vertex:jg,skinning_pars_vertex:tx,skinning_vertex:ex,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:ux,uv_vertex:hx,worldpos_vertex:fx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:vx,depth_vert:_x,depth_frag:yx,distance_vert:Mx,distance_frag:bx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Ex,meshbasic_frag:Cx,meshlambert_vert:Rx,meshlambert_frag:Px,meshmatcap_vert:Ix,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:Fx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Gx,points_frag:Vx,shadow_vert:Hx,shadow_frag:Wx,sprite_vert:qx,sprite_frag:Xx},wt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Pi={basic:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:yn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:yn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new pe(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:yn([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:yn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:yn([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:yn([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:yn([wt.common,wt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:yn([wt.lights,wt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Pi.physical={uniforms:yn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var ec={r:0,b:0,g:0},Yx=new Ae,Wd=new Kt;Wd.set(-1,0,0,0,1,0,0,0,1);function $x(n,t,e,i,s,r){let o=new pe(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function p(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let w=M.backgroundBlurriness>0;E=t.get(E,w)}return E}function d(M){let E=!1,w=p(M);w===null?m(o,a):w&&w.isColor&&(m(w,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,E){let w=p(E);w&&w.isCubeTexture?(c===void 0&&(c=new Pe(new Zi(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Qs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,L,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(E.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=de.getTransfer(w.colorSpace)!==Me,(u!==w||h!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Pe(new So(2,2),new ke({name:"BackgroundMaterial",uniforms:Qs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=de.getTransfer(w.colorSpace)!==Me,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,h=w.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,E){M.getRGB(ec,Wu(n)),e.buffers.color.setClear(ec.r,ec.g,ec.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:d,addToRenderList:v,dispose:g}}function Zx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,P,D,C,O){let k=!1,F=h(S,C,D,P);r!==F&&(r=F,c(r.object)),k=p(S,C,D,O),k&&d(S,C,D,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,w(S,P,D,C),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,P,D,C){let O=C.wireframe===!0,k=i[P.id];k===void 0&&(k={},i[P.id]=k);let F=S.isInstancedMesh===!0?S.id:0,Z=k[F];Z===void 0&&(Z={},k[F]=Z);let H=Z[D.id];H===void 0&&(H={},Z[D.id]=H);let K=H[O];return K===void 0&&(K=f(l()),H[O]=K),K}function f(S){let P=[],D=[],C=[];for(let O=0;O<e;O++)P[O]=0,D[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:C,object:S,attributes:{},index:null}}function p(S,P,D,C){let O=r.attributes,k=P.attributes,F=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let it=O[H],dt=k[H];if(dt===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),it===void 0||it.attribute!==dt||dt&&it.data!==dt.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function d(S,P,D,C){let O={},k=P.attributes,F=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let it=k[H];it===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(it=S.instanceColor));let dt={};dt.attribute=it,it&&it.data&&(dt.data=it.data),O[H]=dt,F++}r.attributes=O,r.attributesNum=F,r.index=C}function v(){let S=r.newAttributes;for(let P=0,D=S.length;P<D;P++)S[P]=0}function m(S){g(S,0)}function g(S,P){let D=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;D[S]=1,C[S]===0&&(n.enableVertexAttribArray(S),C[S]=1),O[S]!==P&&(n.vertexAttribDivisor(S,P),O[S]=P)}function M(){let S=r.newAttributes,P=r.enabledAttributes;for(let D=0,C=P.length;D<C;D++)P[D]!==S[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function E(S,P,D,C,O,k,F){F===!0?n.vertexAttribIPointer(S,P,D,O,k):n.vertexAttribPointer(S,P,D,C,O,k)}function w(S,P,D,C){v();let O=C.attributes,k=D.getAttributes(),F=P.defaultAttributeValues;for(let Z in k){let H=k[Z];if(H.location>=0){let K=O[Z];if(K===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let it=K.normalized,dt=K.itemSize,At=t.get(K);if(At===void 0)continue;let J=At.buffer,mt=At.type,ut=At.bytesPerElement,Rt=mt===n.INT||mt===n.UNSIGNED_INT||K.gpuType===_l;if(K.isInterleavedBufferAttribute){let X=K.data,ot=X.isInterleavedBuffer===!0?X.stride:X.itemSize,It=K.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let Mt=0;Mt<H.locationSize;Mt++)g(H.location+Mt,X.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Mt=0;Mt<H.locationSize;Mt++)m(H.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Mt=0;Mt<H.locationSize;Mt++)E(H.location+Mt,dt/H.locationSize,mt,it,ot*ut,(It+dt/H.locationSize*Mt)*ut,Rt)}else{if(K.isInstancedBufferAttribute){for(let X=0;X<H.locationSize;X++)g(H.location+X,K.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let X=0;X<H.locationSize;X++)m(H.location+X);n.bindBuffer(n.ARRAY_BUFFER,J);for(let X=0;X<H.locationSize;X++)E(H.location+X,dt/H.locationSize,mt,it,dt*ut,dt/H.locationSize*X*ut,Rt)}}else if(F!==void 0){let it=F[Z];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(H.location,it);break;case 3:n.vertexAttrib3fv(H.location,it);break;case 4:n.vertexAttrib4fv(H.location,it);break;default:n.vertexAttrib1fv(H.location,it)}}}}M()}function R(){A();for(let S in i){let P=i[S];for(let D in P){let C=P[D];for(let O in C){let k=C[O];for(let F in k)u(k[F].object),delete k[F];delete C[O]}}delete i[S]}}function L(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let D in P){let C=P[D];for(let O in C){let k=C[O];for(let F in k)u(k[F].object),delete k[F];delete C[O]}}delete i[S.id]}function x(S){for(let P in i){let D=i[P];for(let C in D){let O=D[C];if(O[S.id]===void 0)continue;let k=O[S.id];for(let F in k)u(k[F].object),delete k[F];delete O[S.id]}}}function _(S){for(let P in i){let D=i[P],C=S.isInstancedMesh===!0?S.id:0,O=D[C];if(O!==void 0){for(let k in O){let F=O[k];for(let Z in F)u(F[Z].object),delete F[Z];delete O[k]}delete D[C],Object.keys(D).length===0&&delete i[P]}}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:L,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Jx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Kx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Hn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==kn&&x!==fi&&!_&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:w,maxSamples:R,samples:L}}function Qx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ui,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let d=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||d===null||d.length===0||r&&!m)r?u(null):c();else{let M=r?0:i,E=M*4,w=g.clippingState||null;l.value=w,w=u(d,f,E,p);for(let R=0;R!==E;++R)w[R]=e[R];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,d){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=p+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,w=p;E!==v;++E,w+=4)o.copy(h[E]).applyMatrix4(M,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Go=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ji});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===rn&&(e.minFilter=De),new Lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},bd=256,jx=3,tv=20,qd=256,Xd=16,ev=3,nv=new W,iv=new pe,ic=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new Pe(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=nv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(iv));let m=new Lr(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bd,xd(t))}_fromTexture(t,e){t.mapping===Js||t.mapping===Br?this._setSize(t.image.length===0?bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Sd(t,!1,!1),i=Math.log2(t)-jx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Js||t.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sv(),this._integrationMaterial=rv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ev)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(qd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ov());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Sd(n,t,e){return new Go(n,{minFilter:rn,generateMipmaps:t,type:Vn,colorSpace:Ys,depthBuffer:e})}function Vo(n,t,e){return new ke({name:n,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:un,blending:Ji,depthTest:!1,depthWrite:!1})}function sv(){return Vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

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
	`)}function rv(){return Vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function ov(){return Vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tv}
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
	`)}function wd(){return Vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Td(){return Vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function av(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===gl||p===xl)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new Go(d.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===gl||p===xl,v=p===Js||p===Br;if(d||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new ic(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return d&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new ic(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,p){return p===gl?f.mapping=Js:p===xl&&(f.mapping=Br),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function lv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&co("WebGLRenderer: "+i+" extension not supported."),s}}}function cv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(d){let v=d.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function h(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let M=v!==null?v.array.length:m.array.length/3-1,E=m.count>=65535?vo:xo,w=new E(Math.ceil(M/3)*6,1),R=w.array;if(v!==null){let x=v.array;g=v.version;for(let _=0,A=0;_<M;_+=3){let y=x[_+0],S=x[_+1],P=x[_+2];R[A++]=y,R[A++]=S,R[A++]=S,R[A++]=P,R[A++]=P,R[A++]=y}}else{g=m.version;for(let x=0,_=0;x<M;x+=3){let A=x+0,y=x+1,S=x+2;R[_++]=A,R[_++]=y,R[_++]=y,R[_++]=S,R[_++]=S,R[_++]=A}}w.version=g;let L=r.get(d);L&&t.remove(L),r.set(d,w)}function f(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function uv(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),e.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*o,p),e.update(f,i,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fv(n,t,e){let i=new WeakMap,s=new ze;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let A=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;p===!0&&(E=1),d===!0&&(E=2),v===!0&&(E=3);let w=a.attributes.position.count*E,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let L=new Float32Array(w*R*4*h),x=new mo(L,w,R,h);x.type=fi,x.needsUpdate=!0;let _=E*4;for(let y=0;y<h;y++){let S=m[y],P=g[y],D=M[y],C=w*R*4*y;for(let O=0;O<S.count;O++){let k=O*_;p===!0&&(s.fromBufferAttribute(S,O),L[C+k+0]=s.x,L[C+k+1]=s.y,L[C+k+2]=s.z,L[C+k+3]=0),d===!0&&(s.fromBufferAttribute(P,O),L[C+k+4]=s.x,L[C+k+5]=s.y,L[C+k+6]=s.z,L[C+k+7]=0),v===!0&&(s.fromBufferAttribute(D,O),L[C+k+8]=s.x,L[C+k+9]=s.y,L[C+k+10]=s.z,L[C+k+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new re(w,R)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dv(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var pv={[Su]:"LINEAR_TONE_MAPPING",[wu]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[Au]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Ru]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function mv(n,t,e,i,s,r){let o=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ue;u.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new en([0,2,0,0,2,0],2));let h=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pe(u,h),p=new Pr(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,M=null,E=[],w=!1;this.setSize=function(R,L){o.setSize(R,L),a!==null&&a.setSize(R,L),l!==null&&l.setSize(R,L);for(let x=0;x<E.length;x++){let _=E[x];_.setSize&&_.setSize(R,L)}},this.setEffects=function(R){E=R,w=E.length>0&&E[0].isRenderPass===!0;let L=o.width,x=o.height;E.length>0&&a===null&&(a=new _n(L,x,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(L,x,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&E.some(A=>A.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new hi(L,x),r===!0&&(c.format=Ki,c.type=Ks)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let A=0;A<E.length;A++){let y=E[A];y.setSize&&y.setSize(L,x),_&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(c)}},this.begin=function(R,L){if(m||R.toneMapping===Ci&&E.length===0)return!1;if(M=L,L!==null){let x=L.width,_=L.height;(o.width!==x||o.height!==_)&&this.setSize(x,_)}return w===!1&&R.setRenderTarget(o),g=R.toneMapping,R.toneMapping=Ci,!0},this.hasRenderPass=function(){return w},this.end=function(R,L){R.toneMapping=g,m=!0;let x=o,_=a;for(let A=0;A<E.length;A++){let y=E[A];y.enabled!==!1&&(y.render(R,_,x,L),y.needsSwap!==!1&&(x=_,_=_===a?l:a))}if(d!==R.outputColorSpace||v!==R.toneMapping){d=R.outputColorSpace,v=R.toneMapping,h.defines={},de.getTransfer(d)===Me&&(h.defines.SRGB_TRANSFER="");let A=pv[v];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(M),R.render(f,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Yd=new Ve,$d=new hi(1,1),Zd=new Mo(1),Jd=new mo,Kd=new Za,Qd=new yo,Ad=[],Ed=[],Cd=new Float32Array(16),Rd=new Float32Array(9),Pd=new Float32Array(4);function Gr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rc(n,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,i))return;Pd.set(i),n.uniformMatrix2fv(this.addr,!1,Pd),Ze(e,i)}}function Mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,i))return;Rd.set(i),n.uniformMatrix3fv(this.addr,!1,Rd),Ze(e,i)}}function bv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,i))return;Cd.set(i),n.uniformMatrix4fv(this.addr,!1,Cd),Ze(e,i)}}function Sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function Ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function oc(n){return n.version===0&&(n.compareFunction=ku,n.needsUpdate=!0),n}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oc($d):r=Yd,e.setTexture2D(t||r,s)}function Lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kd,s)}function Dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oc(Zd):r=Qd,e.setTextureCube(t||r,s)}function Nv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jd,s)}function Uv(n){switch(n){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return _v;case 35674:return yv;case 35675:return Mv;case 35676:return bv;case 5124:case 35670:return Sv;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Ev;case 36294:return Cv;case 36295:return Rv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Fv(n,t){n.uniform1fv(this.addr,t)}function Ov(n,t){let e=Gr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bv(n,t){let e=Gr(t,this.size,3);n.uniform3fv(this.addr,e)}function zv(n,t){let e=Gr(t,this.size,4);n.uniform4fv(this.addr,e)}function kv(n,t){let e=Gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gv(n,t){let e=Gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vv(n,t){let e=Gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hv(n,t){n.uniform1iv(this.addr,t)}function Wv(n,t){n.uniform2iv(this.addr,t)}function qv(n,t){n.uniform3iv(this.addr,t)}function Xv(n,t){n.uniform4iv(this.addr,t)}function Yv(n,t){n.uniform1uiv(this.addr,t)}function $v(n,t){n.uniform2uiv(this.addr,t)}function Zv(n,t){n.uniform3uiv(this.addr,t)}function Jv(n,t){n.uniform4uiv(this.addr,t)}function Kv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=oc($d):o=Yd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Qv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kd,r[o])}function jv(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=oc(Zd):o=Qd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function t_(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jd,r[o])}function e_(n){switch(n){case 5126:return Fv;case 35664:return Ov;case 35665:return Bv;case 35666:return zv;case 35674:return kv;case 35675:return Gv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Wv;case 35668:case 35672:return qv;case 35669:case 35673:return Xv;case 5125:return Yv;case 36294:return $v;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return t_}}var eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Uv(e.type)}},nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ju=/(\w+)(\])?(\[|\.)?/g;function Id(n,t){n.seq.push(t),n.map[t.id]=t}function n_(n,t,e){let i=n.name,s=i.length;for(ju.lastIndex=0;;){let r=ju.exec(i),o=ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Id(e,c===void 0?new eh(a,n,t):new nh(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new ih(a),Id(e,h)),e=h}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);n_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ld(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var i_=37297,s_=0;function r_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Dd=new Kt;function o_(n){de._getMatrix(Dd,de.workingColorSpace,n);let t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r_(n.getShaderSource(t),a)}else return r}function a_(n,t){let e=o_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[Su]:"Linear",[wu]:"Reinhard",[Tu]:"Cineon",[Au]:"ACESFilmic",[Cu]:"AgX",[Ru]:"Neutral",[Eu]:"Custom"};function c_(n,t){let e=l_[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new W;function u_(){de.getLuminanceCoefficients(nc);let n=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function f_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ko(n){return n!==""}function Ud(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(n){return n.replace(p_,m_)}function m_(n,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sh(e)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(n){return n.replace(g_,x_)}function x_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var v_={[Co]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function __(n){return v_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y_={[Br]:"ENVMAP_MODE_REFRACTION"};function M_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b_={[bu]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};function S_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b_[n.combine]||"ENVMAP_BLENDING_NONE"}function w_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=__(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=M_(e),h=S_(e),f=h_(e),p=f_(r),d=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(v=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?se.tonemapping_pars_fragment:"",e.toneMapping!==Ci?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),u_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=sh(o),o=Ud(o,e),o=Fd(o,e),a=sh(a),a=Ud(a,e),a=Fd(a,e),o=Od(o),a=Od(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Wn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+v+o,E=g+m+a,w=Ld(s,s.VERTEX_SHADER,M),R=Ld(s,s.FRAGMENT_SHADER,E);s.attachShader(d,w),s.attachShader(d,R),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function L(y){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(d)||"",P=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(R)||"",C=S.trim(),O=P.trim(),k=D.trim(),F=!0,Z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,w,R);else{let H=Nd(s,w,"vertex"),K=Nd(s,R,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+C+`
`+H+`
`+K)}else C!==""?Yt("WebGLProgram: Program Info Log:",C):(O===""||k==="")&&(Z=!1);Z&&(y.diagnostics={runnable:F,programLog:C,vertexShader:{log:O,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(w),s.deleteShader(R),x=new kr(s,d),_=d_(s,d)}let x;this.getUniforms=function(){return x===void 0&&L(this),x};let _;this.getAttributes=function(){return _===void 0&&L(this),_};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,i_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=R,this}var T_=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new oh(t),e.set(t,i)),i}},oh=class{constructor(t){this.id=T_++,this.code=t,this.usedTimes=0}};function A_(n){return n===Ts||n===Uo||n===Fo}function E_(n,t,e,i,s,r){let o=new go,a=new rh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,_,A,y,S,P){let D=y.fog,C=S.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?y.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||O,k),Z=f[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let K=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,it=K!==void 0?K.length:0,dt=0;C.morphAttributes.position!==void 0&&(dt=1),C.morphAttributes.normal!==void 0&&(dt=2),C.morphAttributes.color!==void 0&&(dt=3);let At,J,mt,ut;if(Z){let St=Pi[Z];At=St.vertexShader,J=St.fragmentShader}else{At=x.vertexShader,J=x.fragmentShader;let St=a.getVertexShaderStage(x),we=a.getFragmentShaderStage(x);a.update(x,St,we),mt=St.id,ut=we.id}let Rt=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),ot=S.isInstancedMesh===!0,It=S.isBatchedMesh===!0,Mt=!!x.map,Et=!!x.matcap,Ft=!!F,Ot=Ft&&F.isPMREMTexture===!0,Xt=!!x.aoMap,ht=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,kt=!!x.normalMap,Ht=!!x.displacementMap,Jt=!!x.emissiveMap,me=!!x.metalnessMap,$t=!!x.roughnessMap,Qt=x.anisotropy>0,N=x.clearcoat>0,Gt=x.diffuseRoughness>0,Pt=x.dispersion>0,Ct=x.retroreflectivity>0,st=x.iridescence>0,Bt=x.sheen>0,bt=x.transmission>0,Lt=Qt&&!!x.anisotropyMap,I=N&&!!x.clearcoatMap,b=N&&!!x.clearcoatNormalMap,G=N&&!!x.clearcoatRoughnessMap,rt=Gt&&!!x.diffuseRoughnessMap,j=st&&!!x.iridescenceMap,lt=st&&!!x.iridescenceThicknessMap,vt=Bt&&!!x.sheenColorMap,tt=Bt&&!!x.sheenRoughnessMap,et=!!x.specularMap,gt=!!x.specularColorMap,U=!!x.specularIntensityMap,nt=bt&&!!x.transmissionMap,Q=bt&&!!x.thicknessMap,xt=!!x.gradientMap,ft=!!x.alphaMap,pt=x.alphaTest>0,Vt=!!x.alphaHash,ie=!!x.extensions,ct=Ci;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let qt=Ot?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ne={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:At,fragmentShader:J,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:It,batchingColor:It&&S._colorsTexture!==null,instancing:ot,instancingColor:ot&&S.instanceColor!==null,instancingMorph:ot&&S.morphTexture!==null,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Mt,matcap:Et,envMap:Ft,envMapMode:Ft&&F.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?qt.length-1:null,envMapSize:Ot?qt[0].width:null,aoMap:Xt,lightMap:ht,bumpMap:le,normalMap:kt,displacementMap:Ht,emissiveMap:Jt,normalMapObjectSpace:kt&&x.normalMapType===rd,normalMapTangentSpace:kt&&x.normalMapType===Bu,packedNormalMap:kt&&x.normalMapType===Bu&&A_(x.normalMap.format),metalnessMap:me,roughnessMap:$t,anisotropy:Qt,anisotropyMap:Lt,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Gt,diffuseRoughnessMap:rt,dispersion:Pt,retroreflection:Ct,iridescence:st,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:Bt,sheenColorMap:vt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:gt,specularIntensityMap:U,transmission:bt,transmissionMap:nt,thicknessMap:Q,gradientMap:xt,opaque:x.transparent===!1&&x.blending===Nr&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:Vt,combine:x.combine,mapUv:Mt&&p(x.map.channel),aoMapUv:Xt&&p(x.aoMap.channel),lightMapUv:ht&&p(x.lightMap.channel),bumpMapUv:le&&p(x.bumpMap.channel),normalMapUv:kt&&p(x.normalMap.channel),displacementMapUv:Ht&&p(x.displacementMap.channel),emissiveMapUv:Jt&&p(x.emissiveMap.channel),metalnessMapUv:me&&p(x.metalnessMap.channel),roughnessMapUv:$t&&p(x.roughnessMap.channel),anisotropyMapUv:Lt&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(x.sheenRoughnessMap.channel),specularMapUv:et&&p(x.specularMap.channel),specularColorMapUv:gt&&p(x.specularColorMap.channel),specularIntensityMapUv:U&&p(x.specularIntensityMap.channel),transmissionMapUv:nt&&p(x.transmissionMap.channel),thicknessMapUv:Q&&p(x.thicknessMap.channel),alphaMapUv:ft&&p(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(kt||Qt),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!C.attributes.uv&&(Mt||ft),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&kt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:dt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:P.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Mt&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:Jt&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===sn,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function v(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)_.push(A),_.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(_,x),g(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function m(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let _=f[x.type],A;if(_){let y=Pi[_];A=_d.clone(y.uniforms)}else A=x.uniforms;return A}function E(x,_){let A=u.get(_);return A!==void 0?++A.usedTimes:(A=new w_(n,_,x,s),c.push(A),u.set(_,A)),A}function w(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function L(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:L}}function C_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function R_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,v,m,g){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[t]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=d,M.materialVariant=o(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=m,M.group=g),t++,M}function l(f,p,d,v,m,g,M){M.reversedDepth===!0&&(m=-m);let E=a(f,p,d,v,m,g);d.transmission>0?i.push(E):d.transparent===!0?s.push(E):e.push(E)}function c(f,p,d,v,m,g){let M=a(f,p,d,v,m,g);d.transmission>0?i.unshift(M):d.transparent===!0?s.unshift(M):e.unshift(M)}function u(f,p){e.length>1&&e.sort(f||R_),i.length>1&&i.sort(p||zd),s.length>1&&s.sort(p||zd)}function h(){for(let f=t,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function P_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new kd,n.set(i,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new pe};break;case"SpotLight":e={position:new W,direction:new W,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var D_=0;function N_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function U_(n){let t=new I_,e=L_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new Ae,o=new Ae;function a(c){let u=0,h=0,f=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let p=0,d=0,v=0,m=0,g=0,M=0,E=0,w=0,R=0,L=0,x=0,_=0,A=0,y=0;c.sort(N_);for(let P=0,D=c.length;P<D;P++){let C=c[P],O=C.color,k=C.intensity,F=C.distance,Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ts?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=O.r*k,h+=O.g*k,f+=O.b*k;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],k);y++}else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,it=e.get(C);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[d]=it,i.sunShadowMap[d]=Z;let dt=K.getViewportCount();for(let At=0;At<dt;At++)i.sunShadowMatrix[v+At]=K.getMatrix(At),i.sunShadowCascade[v+At]=K._cascadeData[At];v+=dt,d++}i.sun[p]=H,p++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,it=e.get(C);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=C.shadow.matrix,R++}i.directional[m]=H,m++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(O).multiplyScalar(k),H.distance=F,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[M]=H;let K=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,K.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[M]=K.matrix,C.castShadow){let it=e.get(C);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,i.spotShadow[M]=it,i.spotShadowMap[M]=Z,x++}M++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(O).multiplyScalar(k),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=H,E++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let K=C.shadow,it=e.get(C);it.shadowIntensity=K.intensity,it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,it.shadowCameraNear=K.camera.near,it.shadowCameraFar=K.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=C.shadow.matrix,L++}i.point[g]=H,g++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(k),H.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[w]=H,w++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let S=i.hash;(S.sunLength!==p||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==M||S.rectAreaLength!==E||S.hemiLength!==w||S.numSunShadows!==d||S.numDirectionalShadows!==R||S.numPointShadows!==L||S.numSpotShadows!==x||S.numSpotMaps!==_||S.numLightProbes!==y)&&(i.sun.length=p,i.directional.length=m,i.spot.length=M,i.rectArea.length=E,i.point.length=g,i.hemi.length=w,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+_-A,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=y,S.sunLength=p,S.directionalLength=m,S.pointLength=g,S.spotLength=M,S.rectAreaLength=E,S.hemiLength=w,S.numSunShadows=d,S.numDirectionalShadows=R,S.numPointShadows=L,S.numSpotShadows=x,S.numSpotMaps=_,S.numLightProbes=y,i.version=D_++)}function l(c,u){let h=0,f=0,p=0,d=0,v=0,m=0,g=u.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let w=c[M];if(w.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),h++}else if(w.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(w.isSpotLight){let R=i.spot[d];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Gd(n){let t=new U_(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gd(n),t.set(s,[a])):r>=o.length?(a=new Gd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,z_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],k_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Vd=new Ae,zo=new W,th=new W;function G_(n,t,e){let i=new Zs,s=new re,r=new re,o=new ze,a=new nl,l=new il,c={},u=e.maxTextureSize,h={[ws]:un,[un]:ws,[sn]:sn},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ue;d.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pe(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let g=this.type;this.render=function(L,x,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;this.type===Of&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Co);let A=n.getRenderTarget(),y=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=L.length;C<O;C++){let k=L[C],F=k.shadow;if(F===void 0){Yt("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Z=F.getFrameExtents();s.multiply(Z),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,F.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Dr){if(k.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new _n(s.x,s.y,{format:Ts,type:Vn,minFilter:De,magFilter:De,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new hi(s.x,s.y,fi),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=Yi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=nn,F.map.depthTexture.magFilter=nn}else k.isPointLight?(F.map=new Go(s.x),F.map.depthTexture=new Mo(s.x,Gn)):(F.map=new _n(s.x,s.y),F.map.depthTexture=new hi(s.x,s.y,Gn)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=Yi,this.type===Co?(F.map.depthTexture.compareFunction=H?zu:Oo,F.map.depthTexture.minFilter=De,F.map.depthTexture.magFilter=De):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=nn,F.map.depthTexture.magFilter=nn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let K=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,_);let it=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:_.layers;for(let dt=0;dt<K;dt++){let At=F.getCamera(dt);if(k.isPointLight){let J=F.camera,mt=F.matrix,ut=k.distance||J.far;ut!==J.far&&(J.far=ut,J.updateProjectionMatrix()),zo.setFromMatrixPosition(k.matrixWorld),J.position.copy(zo),th.copy(J.position),th.add(z_[dt]),J.up.copy(k_[dt]),J.lookAt(th),J.updateMatrixWorld(),mt.makeTranslation(-zo.x,-zo.y,-zo.z),Vd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Vd,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(F.map),n.clear());let J=F.getViewport(dt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(o)}i=F.getFrustum(dt),w(x,_,At,k,it,this.type)}F.isPointLightShadow!==!0&&this.type===Dr&&M(F,_),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,y,S)};function M(L,x){let _=t.update(v);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null?L.mapPass=new _n(s.x,s.y,{format:Ts,type:Vn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(x,null,_,f,v,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value.set(L.map.width,L.map.height),p.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(x,null,_,p,v,null)}function E(L,x,_,A){let y=null,S=_.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(S!==void 0)y=S;else if(y=_.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=y.uuid,D=x.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let O=C[D];O===void 0&&(O=y.clone(),C[D]=O,x.addEventListener("dispose",R)),y=O}if(y.visible=x.visible,y.wireframe=x.wireframe,A===Dr?y.side=x.shadowSide!==null?x.shadowSide:x.side:y.side=x.shadowSide!==null?x.shadowSide:h[x.side],y.alphaMap=x.alphaMap,y.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,y.map=x.map,y.clipShadows=x.clipShadows,y.clippingPlanes=x.clippingPlanes,y.clipIntersection=x.clipIntersection,y.displacementMap=x.displacementMap,y.displacementScale=x.displacementScale,y.displacementBias=x.displacementBias,y.wireframeLinewidth=x.wireframeLinewidth,y.linewidth=x.linewidth,_.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=n.properties.get(y);P.light=_}return y}function w(L,x,_,A,y,S){if(L.visible===!1)return;if(L.layers.test(y)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===Dr)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,L.matrixWorld);let C=t.update(L),O=L.material;if(Array.isArray(O)){let k=C.groups;for(let F=0,Z=k.length;F<Z;F++){let H=k[F],K=O[H.materialIndex];if(K&&K.visible){let it=E(L,K,A,S);L.onBeforeShadow(n,L,x,_,C,it,H),n.renderBufferDirect(_,null,C,it,L,H),L.onAfterShadow(n,L,x,_,C,it,H)}}}else if(O.visible){let k=E(L,O,A,S);L.onBeforeShadow(n,L,x,_,C,k,null),n.renderBufferDirect(_,null,C,k,L,null),L.onAfterShadow(n,L,x,_,C,k,null)}}let D=L.children;for(let C=0,O=D.length;C<O;C++)w(D[C],x,_,A,y,S)}function R(L){L.target.removeEventListener("dispose",R);for(let _ in c){let A=c[_],y=L.target.uuid;y in A&&(A[y].dispose(),delete A[y])}}}function V_(n,t){function e(){let U=!1,nt=new ze,Q=null,xt=new ze(0,0,0,0);return{setMask:function(ft){Q!==ft&&!U&&(n.colorMask(ft,ft,ft,ft),Q=ft)},setLocked:function(ft){U=ft},setClear:function(ft,pt,Vt,ie,ct){ct===!0&&(ft*=ie,pt*=ie,Vt*=ie),nt.set(ft,pt,Vt,ie),xt.equals(nt)===!1&&(n.clearColor(ft,pt,Vt,ie),xt.copy(nt))},reset:function(){U=!1,Q=null,xt.set(-1,0,0,0)}}}function i(){let U=!1,nt=!1,Q=null,xt=null,ft=null;return{setReversed:function(pt){if(nt!==pt){let Vt=t.get("EXT_clip_control");pt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),nt=pt;let ie=ft;ft=null,this.setClear(ie)}},getReversed:function(){return nt},setTest:function(pt){pt?X(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(pt){Q!==pt&&!U&&(n.depthMask(pt),Q=pt)},setFunc:function(pt){if(nt&&(pt=gd[pt]),xt!==pt){switch(pt){case Oa:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case za:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Ga:n.depthFunc(n.GEQUAL);break;case Va:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=pt}},setLocked:function(pt){U=pt},setClear:function(pt){ft!==pt&&(ft=pt,nt&&(pt=1-pt),n.clearDepth(pt))},reset:function(){U=!1,Q=null,xt=null,ft=null,nt=!1}}}function s(){let U=!1,nt=null,Q=null,xt=null,ft=null,pt=null,Vt=null,ie=null,ct=null;return{setTest:function(qt){U||(qt?X(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(qt){nt!==qt&&!U&&(n.stencilMask(qt),nt=qt)},setFunc:function(qt,ne,St){(Q!==qt||xt!==ne||ft!==St)&&(n.stencilFunc(qt,ne,St),Q=qt,xt=ne,ft=St)},setOp:function(qt,ne,St){(pt!==qt||Vt!==ne||ie!==St)&&(n.stencilOp(qt,ne,St),pt=qt,Vt=ne,ie=St)},setLocked:function(qt){U=qt},setClear:function(qt){ct!==qt&&(n.clearStencil(qt),ct=qt)},reset:function(){U=!1,nt=null,Q=null,xt=null,ft=null,pt=null,Vt=null,ie=null,ct=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,d=[],v=null,m=!1,g=null,M=null,E=null,w=null,R=null,L=null,x=null,_=new pe(0,0,0),A=0,y=!1,S=null,P=null,D=null,C=null,O=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=Z>=2);let K=null,it={},dt=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),J=new ze().fromArray(dt),mt=new ze().fromArray(At);function ut(U,nt,Q,xt){let ft=new Uint8Array(4),pt=n.createTexture();n.bindTexture(U,pt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<Q;Vt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(nt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return pt}let Rt={};Rt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(Sr),le(!1),kt(_u),X(n.CULL_FACE),Xt(Ji);function X(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function ot(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function It(U,nt){return f[U]!==nt?(n.bindFramebuffer(U,nt),f[U]=nt,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=nt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Mt(U,nt){let Q=d,xt=!1;if(U){Q=p.get(nt),Q===void 0&&(Q=[],p.set(nt,Q));let ft=U.textures;if(Q.length!==ft.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Vt=ft.length;pt<Vt;pt++)Q[pt]=n.COLOR_ATTACHMENT0+pt;Q.length=ft.length,xt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,xt=!0);xt&&n.drawBuffers(Q)}function Et(U){return v!==U?(n.useProgram(U),v=U,!0):!1}let Ft={[Ei]:n.FUNC_ADD,[Bf]:n.FUNC_SUBTRACT,[zf]:n.FUNC_REVERSE_SUBTRACT};Ft[kf]=n.MIN,Ft[Gf]=n.MAX;let Ot={[Vf]:n.ZERO,[Hf]:n.ONE,[Wf]:n.SRC_COLOR,[Fr]:n.SRC_ALPHA,[Jf]:n.SRC_ALPHA_SATURATE,[$f]:n.DST_COLOR,[Xf]:n.DST_ALPHA,[qf]:n.ONE_MINUS_SRC_COLOR,[Or]:n.ONE_MINUS_SRC_ALPHA,[Zf]:n.ONE_MINUS_DST_COLOR,[Yf]:n.ONE_MINUS_DST_ALPHA,[Kf]:n.CONSTANT_COLOR,[Qf]:n.ONE_MINUS_CONSTANT_COLOR,[jf]:n.CONSTANT_ALPHA,[td]:n.ONE_MINUS_CONSTANT_ALPHA};function Xt(U,nt,Q,xt,ft,pt,Vt,ie,ct,qt){if(U===Ji){m===!0&&(ot(n.BLEND),m=!1);return}if(m===!1&&(X(n.BLEND),m=!0),U!==Ro){if(U!==g||qt!==y){if((M!==Ei||R!==Ei)&&(n.blendEquation(n.FUNC_ADD),M=Ei,R=Ei),qt)switch(U){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",U);break}else switch(U){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yu:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",U);break}E=null,w=null,L=null,x=null,_.set(0,0,0),A=0,g=U,y=qt}return}ft=ft||nt,pt=pt||Q,Vt=Vt||xt,(nt!==M||ft!==R)&&(n.blendEquationSeparate(Ft[nt],Ft[ft]),M=nt,R=ft),(Q!==E||xt!==w||pt!==L||Vt!==x)&&(n.blendFuncSeparate(Ot[Q],Ot[xt],Ot[pt],Ot[Vt]),E=Q,w=xt,L=pt,x=Vt),(ie.equals(_)===!1||ct!==A)&&(n.blendColor(ie.r,ie.g,ie.b,ct),_.copy(ie),A=ct),g=U,y=!1}function ht(U,nt){U.side===sn?ot(n.CULL_FACE):X(n.CULL_FACE);let Q=U.side===un;nt&&(Q=!Q),le(Q),U.blending===Nr&&U.transparent===!1?Xt(Ji):Xt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;a.setTest(xt),xt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Jt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function kt(U){U!==Uf?(X(n.CULL_FACE),U!==P&&(U===_u?n.cullFace(n.BACK):U===Ff?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),P=U}function Ht(U){U!==D&&(F&&n.lineWidth(U),D=U)}function Jt(U,nt,Q){U?(X(n.POLYGON_OFFSET_FILL),(C!==nt||O!==Q)&&(C=nt,O=Q,o.getReversed()&&(nt=-nt,Q=-Q),n.polygonOffset(nt,Q))):ot(n.POLYGON_OFFSET_FILL)}function me(U){U?X(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function $t(U){U===void 0&&(U=n.TEXTURE0+k-1),K!==U&&(n.activeTexture(U),K=U)}function Qt(U,nt,Q){Q===void 0&&(K===null?Q=n.TEXTURE0+k-1:Q=K);let xt=it[Q];xt===void 0&&(xt={type:void 0,texture:void 0},it[Q]=xt),(xt.type!==U||xt.texture!==nt)&&(K!==Q&&(n.activeTexture(Q),K=Q),n.bindTexture(U,nt||Rt[U]),xt.type=U,xt.texture=nt)}function N(){let U=it[K];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Gt(){try{n.compressedTexImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Ct(){try{n.texSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function st(){try{n.texSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Lt(){try{n.texStorage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function I(){try{n.texStorage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function b(){try{n.texImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function G(){try{n.texImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function rt(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function j(U,nt){h[U]!==nt&&(n.pixelStorei(U,nt),h[U]=nt)}function lt(U){J.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function vt(U){mt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function tt(U,nt){let Q=c.get(nt);Q===void 0&&(Q=new WeakMap,c.set(nt,Q));let xt=Q.get(U);xt===void 0&&(xt=n.getUniformBlockIndex(nt,U.name),n.uniformBlockBinding(nt,xt,xt),Q.set(U,xt))}function et(U,nt,Q){let ft=c.get(nt).get(U);l[ft]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ft,Q),l[ft]=Q)}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,it={},f={},l={},p=new WeakMap,d=[],v=null,m=!1,g=null,M=null,E=null,w=null,R=null,L=null,x=null,_=new pe(0,0,0),A=0,y=!1,S=null,P=null,D=null,C=null,O=null,J.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ot,bindFramebuffer:It,drawBuffers:Mt,useProgram:Et,setBlending:Xt,setMaterial:ht,setFlipSided:le,setCullFace:kt,setLineWidth:Ht,setPolygonOffset:Jt,setScissorTest:me,activeTexture:$t,bindTexture:Qt,unbindTexture:N,compressedTexImage2D:Gt,compressedTexImage3D:Pt,texImage2D:b,texImage3D:G,pixelStorei:j,getParameter:rt,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:Lt,texStorage3D:I,texSubImage2D:Ct,texSubImage3D:st,compressedTexSubImage2D:Bt,compressedTexSubImage3D:bt,scissor:lt,viewport:vt,reset:gt}}function H_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,h=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(I=>d.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return m?new OffscreenCanvas(I,b):po("canvas")}function M(I,b,G){let rt=1,j=Lt(I);if((j.width>G||j.height>G)&&(rt=G/Math.max(j.width,j.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(rt*j.width),vt=Math.floor(rt*j.height);f===void 0&&(f=g(lt,vt));let tt=b?g(lt,vt):f;return tt.width=lt,tt.height=vt,tt.getContext("2d").drawImage(I,0,0,lt,vt),Yt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+vt+")."),tt}else return"data"in I&&Yt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function E(I){return I.generateMipmaps}function w(I){n.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function L(I,b,G,rt,j,lt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt;rt&&(vt=t.get("EXT_texture_norm16"),vt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=b;if(b===n.RED&&(G===n.FLOAT&&(tt=n.R32F),G===n.HALF_FLOAT&&(tt=n.R16F),G===n.UNSIGNED_BYTE&&(tt=n.R8),G===n.UNSIGNED_SHORT&&vt&&(tt=vt.R16_EXT),G===n.SHORT&&vt&&(tt=vt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(tt=n.R8UI),G===n.UNSIGNED_SHORT&&(tt=n.R16UI),G===n.UNSIGNED_INT&&(tt=n.R32UI),G===n.BYTE&&(tt=n.R8I),G===n.SHORT&&(tt=n.R16I),G===n.INT&&(tt=n.R32I)),b===n.RG&&(G===n.FLOAT&&(tt=n.RG32F),G===n.HALF_FLOAT&&(tt=n.RG16F),G===n.UNSIGNED_BYTE&&(tt=n.RG8),G===n.UNSIGNED_SHORT&&vt&&(tt=vt.RG16_EXT),G===n.SHORT&&vt&&(tt=vt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(tt=n.RG8UI),G===n.UNSIGNED_SHORT&&(tt=n.RG16UI),G===n.UNSIGNED_INT&&(tt=n.RG32UI),G===n.BYTE&&(tt=n.RG8I),G===n.SHORT&&(tt=n.RG16I),G===n.INT&&(tt=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),G===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),G===n.UNSIGNED_INT&&(tt=n.RGB32UI),G===n.BYTE&&(tt=n.RGB8I),G===n.SHORT&&(tt=n.RGB16I),G===n.INT&&(tt=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),G===n.UNSIGNED_INT&&(tt=n.RGBA32UI),G===n.BYTE&&(tt=n.RGBA8I),G===n.SHORT&&(tt=n.RGBA16I),G===n.INT&&(tt=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_SHORT&&vt&&(tt=vt.RGB16_EXT),G===n.SHORT&&vt&&(tt=vt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),b===n.RGBA){let et=lt?ho:de.getTransfer(j);G===n.FLOAT&&(tt=n.RGBA32F),G===n.HALF_FLOAT&&(tt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(tt=et===Me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&vt&&(tt=vt.RGBA16_EXT),G===n.SHORT&&vt&&(tt=vt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(I,b){let G;return I?b===null||b===Gn||b===Ks?G=n.DEPTH24_STENCIL8:b===fi?G=n.DEPTH32F_STENCIL8:b===zr&&(G=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gn||b===Ks?G=n.DEPTH_COMPONENT24:b===fi?G=n.DEPTH_COMPONENT32F:b===zr&&(G=n.DEPTH_COMPONENT16),G}function _(I,b){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==De?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function A(I){let b=new WeakRef(I);i.get(I).__ref=b,d.add(b),v.register(I,b,b)}function y(I){let b=i.get(I).__ref;b!==void 0&&(d.delete(b),v.unregister(b))}function S(I){D(I.target)}function P(I){C(I.target)}function D(I){I.removeEventListener("dispose",S),y(I),k(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function C(I){I.removeEventListener("dispose",P),y(I),Z(I)}function O(){for(let I of d){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):D(b))}d.clear(),h.clear()}function k(I){let b=i.get(I);if(b.__webglInit===void 0)return;let G=I.source,rt=p.get(G);if(rt){let j=rt[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(I),Object.keys(rt).length===0&&p.delete(G)}i.remove(I)}function F(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let G=I.source,rt=p.get(G);delete rt[b.__cacheKey],o.memory.textures--}function Z(I){let b=i.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&D(G),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let lt=0;lt<b.__webglFramebuffer[j].length;lt++)n.deleteFramebuffer(b.__webglFramebuffer[j][lt]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let rt=I.textures;for(let j=0,lt=rt.length;j<lt;j++){let vt=i.get(rt[j]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),o.memory.textures--),i.remove(rt[j])}i.remove(I)}let H=0;function K(){H=0}function it(){return H}function dt(I){H=I}function At(){let I=H;return I>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function J(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function mt(I,b){let G=i.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let rt=I.image;if(rt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(G,I,b);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function ut(I,b){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ht(G,I,b);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function Rt(I,b){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ht(G,I,b);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function X(I,b){let G=i.get(I);if(I.version>0&&G.__version!==I.version){le(G,I,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let ot={[Wa]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[Xs]:n.MIRRORED_REPEAT},It={[nn]:n.NEAREST,[id]:n.NEAREST_MIPMAP_NEAREST,[Po]:n.NEAREST_MIPMAP_LINEAR,[De]:n.LINEAR,[vl]:n.LINEAR_MIPMAP_NEAREST,[rn]:n.LINEAR_MIPMAP_LINEAR},Mt={[ad]:n.NEVER,[ku]:n.ALWAYS,[ld]:n.LESS,[Oo]:n.LEQUAL,[cd]:n.EQUAL,[zu]:n.GEQUAL,[ud]:n.GREATER,[hd]:n.NOTEQUAL};function Et(I,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===De||b.magFilter===vl||b.magFilter===Po||b.magFilter===rn||b.minFilter===De||b.minFilter===vl||b.minFilter===Po||b.minFilter===rn)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ot[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ot[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ot[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,It[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,It[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==Po&&b.minFilter!==rn||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ft(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",S),A(b));let rt=b.source,j=p.get(rt);j===void 0&&(j={},p.set(rt,j));let lt=J(b);if(lt!==I.__cacheKey){j[lt]===void 0&&(j[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[lt].usedTimes++;let vt=j[I.__cacheKey];vt!==void 0&&(j[I.__cacheKey].usedTimes--,vt.usedTimes===0&&F(b)),I.__cacheKey=lt,I.__webglTexture=j[lt].texture}return G}function Ot(I,b,G){return Math.floor(Math.floor(I/G)/b)}function Xt(I,b,G,rt){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,rt,b.data);else{lt.sort((U,nt)=>U.start-nt.start);let vt=0;for(let U=1;U<lt.length;U++){let nt=lt[vt],Q=lt[U],xt=nt.start+nt.count,ft=Ot(Q.start,b.width,4),pt=Ot(nt.start,b.width,4);Q.start<=xt+1&&ft===pt&&Ot(Q.start+Q.count-1,b.width,4)===ft?nt.count=Math.max(nt.count,Q.start+Q.count-nt.start):(++vt,lt[vt]=Q)}lt.length=vt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let U=0,nt=lt.length;U<nt;U++){let Q=lt[U],xt=Math.floor(Q.start/4),ft=Math.ceil(Q.count/4),pt=xt%b.width,Vt=Math.floor(xt/b.width),ie=ft,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(n.TEXTURE_2D,0,pt,Vt,ie,ct,G,rt,b.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function ht(I,b,G){let rt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=n.TEXTURE_3D);let j=Ft(I,b),lt=b.source;e.bindTexture(rt,I.__webglTexture,n.TEXTURE0+G);let vt=i.get(lt);if(lt.version!==vt.__version||j===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ct=de.getPrimaries(de.workingColorSpace),qt=b.colorSpace===Qi?null:de.getPrimaries(b.colorSpace),ne=b.colorSpace===Qi||ct===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let et=M(b.image,!1,s.maxTextureSize);et=bt(b,et);let gt=r.convert(b.format,b.colorSpace),U=r.convert(b.type),nt=L(b.internalFormat,gt,U,b.normalized,b.colorSpace,b.isVideoTexture);Et(rt,b);let Q,xt=b.mipmaps,ft=b.isVideoTexture!==!0,pt=vt.__version===void 0||j===!0,Vt=lt.dataReady,ie=_(b,et);if(b.isDepthTexture)nt=x(b.format===Ki,b.type),pt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,nt,et.width,et.height,0,gt,U,null));else if(b.isDataTexture)if(xt.length>0){ft&&pt&&e.texStorage2D(n.TEXTURE_2D,ie,nt,xt[0].width,xt[0].height);for(let ct=0,qt=xt.length;ct<qt;ct++)Q=xt[ct],ft?Vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Q.width,Q.height,gt,U,Q.data):e.texImage2D(n.TEXTURE_2D,ct,nt,Q.width,Q.height,0,gt,U,Q.data);b.generateMipmaps=!1}else ft?(pt&&e.texStorage2D(n.TEXTURE_2D,ie,nt,et.width,et.height),Vt&&Xt(b,et,gt,U)):e.texImage2D(n.TEXTURE_2D,0,nt,et.width,et.height,0,gt,U,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ft&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,nt,xt[0].width,xt[0].height,et.depth);for(let ct=0,qt=xt.length;ct<qt;ct++)if(Q=xt[ct],b.format!==Hn)if(gt!==null)if(ft){if(Vt)if(b.layerUpdates.size>0){let ne=Yu(Q.width,Q.height,b.format,b.type);for(let St of b.layerUpdates){let we=Q.data.subarray(St*ne/Q.data.BYTES_PER_ELEMENT,(St+1)*ne/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,St,Q.width,Q.height,1,gt,we)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,gt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,nt,Q.width,Q.height,et.depth,0,Q.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,gt,U,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,nt,Q.width,Q.height,et.depth,0,gt,U,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ft&&pt&&e.texStorage2D(n.TEXTURE_2D,ie,nt,xt[0].width,xt[0].height);for(let ct=0,qt=xt.length;ct<qt;ct++)Q=xt[ct],b.format!==Hn?gt!==null?ft?Vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,Q.width,Q.height,gt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,nt,Q.width,Q.height,0,Q.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Q.width,Q.height,gt,U,Q.data):e.texImage2D(n.TEXTURE_2D,ct,nt,Q.width,Q.height,0,gt,U,Q.data)}else if(b.isDataArrayTexture)if(ft){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,nt,et.width,et.height,et.depth),Vt)if(b.layerUpdates.size>0){let ct=Yu(et.width,et.height,b.format,b.type);for(let qt of b.layerUpdates){let ne=et.data.subarray(qt*ct/et.data.BYTES_PER_ELEMENT,(qt+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qt,et.width,et.height,1,gt,U,ne)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,U,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,gt,U,et.data);else if(b.isData3DTexture)ft?(pt&&e.texStorage3D(n.TEXTURE_3D,ie,nt,et.width,et.height,et.depth),Vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,U,et.data)):e.texImage3D(n.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,gt,U,et.data);else if(b.isFramebufferTexture){if(pt)if(ft)e.texStorage2D(n.TEXTURE_2D,ie,nt,et.width,et.height);else{let ct=et.width,qt=et.height;for(let ne=0;ne<ie;ne++)e.texImage2D(n.TEXTURE_2D,ne,nt,ct,qt,0,gt,U,null),ct>>=1,qt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),et.parentNode!==ct){ct.appendChild(et),h.add(b),ct.onpaint=qt=>{let ne=qt.changedElements;for(let St of h)ne.includes(St.image)&&(St.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{let ne=n.RGBA,St=n.RGBA,we=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ne,St,we,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ft&&pt){let ct=Lt(xt[0]);e.texStorage2D(n.TEXTURE_2D,ie,nt,ct.width,ct.height)}for(let ct=0,qt=xt.length;ct<qt;ct++)Q=xt[ct],ft?Vt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,gt,U,Q):e.texImage2D(n.TEXTURE_2D,ct,nt,gt,U,Q);b.generateMipmaps=!1}else if(ft){if(pt){let ct=Lt(et);e.texStorage2D(n.TEXTURE_2D,ie,nt,ct.width,ct.height)}Vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,U,et)}else e.texImage2D(n.TEXTURE_2D,0,nt,gt,U,et);E(b)&&b.mipmapsAutoUpdate===!0&&w(rt),vt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function le(I,b,G){if(b.image.length!==6)return;let rt=Ft(I,b),j=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let lt=i.get(j);if(j.version!==lt.__version||rt===!0){e.activeTexture(n.TEXTURE0+G);let vt=de.getPrimaries(de.workingColorSpace),tt=b.colorSpace===Qi?null:de.getPrimaries(b.colorSpace),et=b.colorSpace===Qi||vt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let St=0;St<6;St++)!gt&&!U?nt[St]=M(b.image[St],!0,s.maxCubemapSize):nt[St]=U?b.image[St].image:b.image[St],nt[St]=bt(b,nt[St]);let Q=nt[0],xt=r.convert(b.format,b.colorSpace),ft=r.convert(b.type),pt=L(b.internalFormat,xt,ft,b.normalized,b.colorSpace),Vt=b.isVideoTexture!==!0,ie=lt.__version===void 0||rt===!0,ct=j.dataReady,qt=_(b,Q);Et(n.TEXTURE_CUBE_MAP,b);let ne;if(b.isDepthTexture){if(pt=x(b.format===Ki,b.type),ie)if(Vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,Q.width,Q.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,Q.width,Q.height,0,xt,ft,null)}else if(gt){Vt&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,pt,Q.width,Q.height);for(let St=0;St<6;St++){ne=nt[St].mipmaps;for(let we=0;we<ne.length;we++){let Ke=ne[we];b.format!==Hn?xt!==null?Vt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,we,0,0,Ke.width,Ke.height,xt,Ke.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,we,pt,Ke.width,Ke.height,0,Ke.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,we,0,0,Ke.width,Ke.height,xt,ft,Ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,we,pt,Ke.width,Ke.height,0,xt,ft,Ke.data)}}}else{if(ne=b.mipmaps,Vt&&ie){ne.length>0&&qt++;let St=Lt(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,pt,St.width,St.height)}for(let St=0;St<6;St++)if(U){Vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt[St].width,nt[St].height,xt,ft,nt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,nt[St].width,nt[St].height,0,xt,ft,nt[St].data);for(let we=0;we<ne.length;we++){let us=ne[we].image[St].image;Vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,we+1,0,0,us.width,us.height,xt,ft,us.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,we+1,pt,us.width,us.height,0,xt,ft,us.data)}}else{Vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,xt,ft,nt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,pt,xt,ft,nt[St]);for(let we=0;we<ne.length;we++){let Ke=ne[we];Vt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,we+1,0,0,xt,ft,Ke.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,we+1,pt,xt,ft,Ke.image[St])}}}E(b)&&b.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),lt.__version=j.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function kt(I,b,G,rt,j,lt){let vt=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),et=L(G.internalFormat,vt,tt,G.normalized,G.colorSpace),gt=i.get(b),U=i.get(G);if(U.__renderTarget=b,!gt.__hasExternalTextures){let nt=Math.max(1,b.width>>lt),Q=Math.max(1,b.height>>lt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,et,nt,Q,b.depth,0,vt,tt,null):e.texImage2D(j,lt,et,nt,Q,0,vt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),st(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,j,U.__webglTexture,0,Ct(b)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,j,U.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(I,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let rt=b.depthTexture,j=rt&&rt.isDepthTexture?rt.type:null,lt=x(b.stencilBuffer,j),vt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;st(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(b),lt,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(b),lt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,lt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,I)}else{let rt=b.textures;for(let j=0;j<rt.length;j++){let lt=rt[j],vt=r.convert(lt.format,lt.colorSpace),tt=r.convert(lt.type),et=L(lt.internalFormat,vt,tt,lt.normalized,lt.colorSpace);st(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(b),et,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(b),et,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,et,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(I,b,G){let rt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(b.depthTexture);j.__renderTarget=b;let lt=rt?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||lt.width!==b.width||lt.height!==b.height)&&(lt.width=b.width,lt.height=b.height,b.depthTexture.needsUpdate=!0),rt?X(b.depthTexture,0):mt(b.depthTexture,0);let vt=j.__webglTexture,tt=Ct(b),et=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,gt=b.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Yi)st(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,et,vt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,et,vt,0);else if(b.depthTexture.format===Ki)st(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,et,vt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,gt,et,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(I){let b=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",j)};rt.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=rt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let rt=0;rt<6;rt++)Jt(b.__webglFramebuffer[rt],I,rt);else I.texture.mipmaps.length>0?Jt(b.__webglFramebuffer[0],I,0):Jt(b.__webglFramebuffer,I,0);else if(G){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=n.createRenderbuffer(),Ht(b.__webglDepthbuffer[rt],I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ht(b.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(I,b,G){let rt=i.get(I);b!==void 0&&kt(rt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&me(I)}function Qt(I){let b=I.texture,G=i.get(I),rt=i.get(b);I.addEventListener("dispose",P),A(I);let j=I.textures,lt=I.isWebGLCubeRenderTarget===!0,vt=j.length>1;if(vt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=b.version,o.memory.textures++),lt){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let et=0;et<b.mipmaps.length;et++)G.__webglFramebuffer[tt][et]=n.createFramebuffer()}else G.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<b.mipmaps.length;tt++)G.__webglFramebuffer[tt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(vt)for(let tt=0,et=j.length;tt<et;tt++){let gt=i.get(j[tt]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&st(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<j.length;tt++){let et=j[tt];G.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);let gt=r.convert(et.format,et.colorSpace),U=r.convert(et.type),nt=L(et.internalFormat,gt,U,et.normalized,et.colorSpace,I.isXRRenderTarget===!0),Q=Ct(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,nt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Et(n.TEXTURE_CUBE_MAP,b);for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)kt(G.__webglFramebuffer[tt][et],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else kt(G.__webglFramebuffer[tt],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(b)?w(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let tt=0,et=j.length;tt<et;tt++){let gt=j[tt],U=i.get(gt),nt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(nt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,U.__webglTexture),Et(nt,gt),kt(G.__webglFramebuffer,I,gt,n.COLOR_ATTACHMENT0+tt,nt,0),E(gt)&&w(nt)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,rt.__webglTexture),Et(tt,b),b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)kt(G.__webglFramebuffer[et],I,b,n.COLOR_ATTACHMENT0,tt,et);else kt(G.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,tt,0);E(b)?w(tt):b.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&me(I)}function N(I){let b=I.textures;for(let G=0,rt=b.length;G<rt;G++){let j=b[G];if(E(j)&&j.mipmapsAutoUpdate===!0){let lt=R(I),vt=i.get(j).__webglTexture;e.bindTexture(lt,vt),w(lt),e.unbindTexture()}}}let Gt=[];function Pt(I){if(I.samples>0){if(st(I)===!1){let b=I.textures,G=I.width,rt=I.height,j=n.COLOR_BUFFER_BIT,lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(I),tt=b.length>1;if(tt)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let U=i.get(b[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,G,rt,0,0,G,rt,j,n.NEAREST),l===!0&&(Gt.length=0,Gt.push(n.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Gt.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);let U=i.get(b[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function st(I){let b=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Bt(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function bt(I,b){let G=I.colorSpace,rt=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Ys&&G!==Qi&&(de.getTransfer(G)===Me?(rt!==Hn||j!==kn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",G)),b}function Lt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=K,this.getTextureUnits=it,this.setTextureUnits=dt,this.setTexture2D=mt,this.setTexture2DArray=ut,this.setTexture3D=Rt,this.setTextureCube=X,this.rebindTextures=$t,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=st,this.dispose=O}function W_(n,t){function e(i,s=Qi){let r,o=de.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Iu)return n.BYTE;if(i===Lu)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Fu)return n.RGB;if(i===Hn)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===Ou)return n.RED;if(i===bl)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===Sl)return n.RG_INTEGER;if(i===wl)return n.RGBA_INTEGER;if(i===Io||i===Lo||i===Do||i===No)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Al||i===El||i===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Uo||i===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rl||i===Pl)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Il)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ll)return r.COMPRESSED_R11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Uo)return r.COMPRESSED_RG11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Gl||i===Vl||i===Hl||i===Wl||i===ql||i===Xl||i===Yl||i===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===Jl||i===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===jl||i===Fo||i===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X_=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ke({vertexShader:q_,fragmentShader:X_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new So(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Ai{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new ah,g={},M=e.getContextAttributes(),E=null,w=null,R=[],L=[],x=new re,_=null,A=null,y=new tn;y.viewport=new ze;let S=new tn;S.viewport=new ze;let P=[y,S],D=new pl,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=R[J];return mt===void 0&&(mt=new Ar,R[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=R[J];return mt===void 0&&(mt=new Ar,R[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=R[J];return mt===void 0&&(mt=new Ar,R[J]=mt),mt.getHandSpace()};function k(J){let mt=L.indexOf(J.inputSource);if(mt===-1)return;let ut=R[mt];ut!==void 0&&(ut.update(J.inputSource,J.frame,c||o),ut.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<R.length;J++){let mt=L[J];mt!==null&&(L[J]=null,R[J].disconnect(mt))}C=null,O=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(E),p=null,f=null,h=null,s=null,w=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Rt=null,X=null;M.depth&&(X=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=M.stencil?Ki:Yi,Rt=M.stencil?Ks:Gn);let ot={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new _n(f.textureWidth,f.textureHeight,{format:Hn,type:kn,depthTexture:new hi(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new _n(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let mt=0;mt<J.removed.length;mt++){let ut=J.removed[mt],Rt=L.indexOf(ut);Rt>=0&&(L[Rt]=null,R[Rt].disconnect(ut))}for(let mt=0;mt<J.added.length;mt++){let ut=J.added[mt],Rt=L.indexOf(ut);if(Rt===-1){for(let ot=0;ot<R.length;ot++)if(ot>=L.length){L.push(ut),Rt=ot;break}else if(L[ot]===null){L[ot]=ut,Rt=ot;break}if(Rt===-1)break}let X=R[Rt];X&&X.connect(ut)}}function H(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let mt=J.near,ut=J.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),D.near=S.near=y.near=mt,D.far=S.far=y.far=ut,(C!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,O=D.far),D.layers.mask=J.layers.mask|6,y.layers.mask=D.layers.mask&-5,S.layers.mask=D.layers.mask&-3;let Rt=J.parent,X=D.cameras;H(D,Rt);for(let ot=0;ot<X.length;ot++)H(X[ot],Rt);D.projectionMatrix.copy(y.projectionMatrix),D.projectionMatrixInverse.copy(y.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),K(J,D,Rt)};function K(J,mt,ut){ut===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(ut.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return g[J]};let it=null;function dt(J,mt){if(u=mt.getViewerPose(c||o),d=mt,u!==null){let ut=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Rt=!1;ut.length!==D.cameras.length&&(D.cameras.length=0,Rt=!0);for(let Mt=0;Mt<ut.length;Mt++){let Et=ut[Mt],Ft=null;if(p!==null)Ft=p.getViewport(Et);else{let Xt=h.getViewSubImage(f,Et);Ft=Xt.viewport,Mt===0&&(t.setRenderTargetTextures(w,Xt.colorTexture,Xt.depthStencilTexture),t.setRenderTarget(w))}let Ot=P[Mt];Ot===void 0&&(Ot=new tn,Ot.layers.enable(Mt),Ot.viewport=new ze,P[Mt]=Ot),Ot.matrix.fromArray(Et.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Et.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Mt===0&&(D.matrix.copy(Ot.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Rt===!0&&D.cameras.push(Ot)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Mt=h.getDepthInformation(ut[0]);Mt&&Mt.isValid&&Mt.texture&&m.init(Mt,s.renderState)}if(X&&X.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let Mt=0;Mt<ut.length;Mt++){let Et=ut[Mt].camera;if(Et){let Ft=g[Et];Ft||(Ft=new bo,g[Et]=Ft);let Ot=h.getCameraImage(Et);Ft.sourceTexture=Ot}}}}for(let ut=0;ut<R.length;ut++){let Rt=L[ut],X=R[ut];Rt!==null&&X!==void 0&&X.update(Rt,mt,c||o)}it&&it(J,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),d=null}let At=new Hd;At.setAnimationLoop(dt),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},Y_=new Ae,jd=new Kt;jd.set(-1,0,0,0,1,0,0,0,1);function $_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Wu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,E,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),E=M.envMap,w=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z_(n,t,e,i){let s={},r={};function o(M,E){let w=E.program;i.uniformBlockBinding(M,w,s[M.id])}function a(M,E){let w=s[M.id];w===void 0&&(d(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",m));let R=E.program;i.updateUBOMapping(M,R);let L=t.render.frame;r[M.id]!==L&&(c(M),r[M.id]=L)}function l(M){let E=n.createBuffer(),w=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],w=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let L=0,x=w.length;L<x;L++){let _=w[L];if(Array.isArray(_))for(let A=0,y=_.length;A<y;A++)u(_[A],L,A,R);else u(_,L,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,E,w,R){if(f(M,E,w,R)===!0){let L=M.__offset,x=M.value;if(Array.isArray(x)){let _=0;for(let A=0;A<x.length;A++){let y=x[A],S=v(y,!0);h(y,M.__data,_),_+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,L,M.__data)}}function h(M,E,w){typeof M=="number"||typeof M=="boolean"?E[w]=M:M.isMatrix3?(E[w]=M.elements[0],E[w+1]=M.elements[1],E[w+2]=M.elements[2],E[w+3]=0,E[w+4]=M.elements[3],E[w+5]=M.elements[4],E[w+6]=M.elements[5],E[w+7]=0,E[w+8]=M.elements[6],E[w+9]=M.elements[7],E[w+10]=M.elements[8],E[w+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-w),w):M.toArray(E,w)}function f(M,E,w,R){let L=M.value,x=E+"_"+w;if(Array.isArray(L)){R[x]===void 0&&(R[x]=[]);let _=R[x],A=!1;for(let y=0;y<L.length;y++)p(L[y],_,y)===!0&&(A=!0);return A}return p(L,R,x)}function p(M,E,w){if(E[w]===void 0)return typeof M=="number"||typeof M=="boolean"?E[w]=M:ArrayBuffer.isView(M)?E[w]=M.slice():E[w]=M.clone(),!0;{let R=E[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return E[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function d(M){let E=M.uniforms,w=0,R=16;for(let x=0,_=E.length;x<_;x++){let A=Array.isArray(E[x])?E[x]:[E[x]];for(let y=0,S=A.length;y<S;y++){let P=A[y],D=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(E[x])||Array.isArray(P.value),O=w;for(let F=0,Z=D.length;F<Z;F++){let H=D[F],K=v(H,C),it=w%R,dt=it%K.boundary,At=it+dt;w+=dt,At!==0&&R-At<K.storage&&(w+=R-At),F===0&&(O=w),w+=K.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((w-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let L=w%R;return L>0&&(w+=R-L),M.__size=w,M.__cache={},this}function v(M,E){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(M){let E=M.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var J_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function K_(){return Ri===null&&(Ri=new Ka(J_,16,16,Ts,Vn),Ri.name="DFG_LUT",Ri.minFilter=De,Ri.magFilter=De,Ri.wrapS=Ti,Ri.wrapT=Ti,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var sc=class{constructor(t={}){let{canvas:e=dd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=kn}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let v=p,m=new Set([wl,Sl,bl]),g=new Set([kn,Gn,zr,Ks,yl,Ml]),M=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},R=null,L=null,x=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1,P=null,D=null,C=null,O=null;this._outputColorSpace=Fn;let k=0,F=0,Z=null,H=-1,K=null,it=new ze,dt=new ze,At=null,J=new pe(0),mt=0,ut=e.width,Rt=e.height,X=1,ot=null,It=null,Mt=new ze(0,0,ut,Rt),Et=new ze(0,0,ut,Rt),Ft=!1,Ot=new Zs,Xt=new Qa,ht=!1,le=!1,kt=new Ae,Ht=new W,Jt=new ze,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Qt(){return Z===null?X:1}let N=i;function Gt(T,B){return e.getContext(T,B)}let Pt,Ct,st,Bt,bt,Lt,I,b,G,rt,j,lt,vt,tt,et,gt,U,nt,Q,xt,ft,pt,Vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",St,!1),N===null){let B="webgl2";if(N=Gt(B,T),N===null)throw Gt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(T){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+T.message),T}function ie(){Pt=new lv(N),Pt.init(),ft=new W_(N,Pt),Ct=new Kx(N,Pt,t,ft),st=new V_(N,Pt),Ct.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),D=N.createFramebuffer(),C=N.createFramebuffer(),O=N.createFramebuffer(),Bt=new hv(N),bt=new C_,Lt=new H_(N,Pt,st,bt,Ct,ft,Bt),I=new av(y),b=new d0(N),pt=new Zx(N,b),G=new cv(N,b,Bt,pt),rt=new dv(N,G,b,pt,Bt),nt=new fv(N,Ct,Lt),et=new Qx(bt),j=new E_(y,I,Pt,Ct,pt,et),lt=new $_(y,bt),vt=new P_,tt=new F_(Pt),U=new $x(y,I,st,rt,d,l),gt=new G_(y,rt,Ct),Vt=new Z_(N,Bt,Ct,st),Q=new Jx(N,Pt,Bt),xt=new uv(N,Pt,Bt),Bt.programs=j.programs,y.capabilities=Ct,y.extensions=Pt,y.properties=bt,y.renderLists=vt,y.shadowMap=gt,y.state=st,y.info=Bt}v!==kn&&(A=new mv(v,e.width,e.height,a,s,r));let ct=new lh(y,N);this.xr=ct,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=Pt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Pt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(ut,Rt,!1))},this.getSize=function(T){return T.set(ut,Rt)},this.setSize=function(T,B,$=!0){if(ct.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=T,Rt=B,e.width=Math.floor(T*X),e.height=Math.floor(B*X),$===!0&&(e.style.width=T+"px",e.style.height=B+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ut*X,Rt*X).floor()},this.setDrawingBufferSize=function(T,B,$){ut=T,Rt=B,X=$,e.width=Math.floor(T*$),e.height=Math.floor(B*$),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(v===kn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(Mt)},this.setViewport=function(T,B,$,V){T.isVector4?Mt.set(T.x,T.y,T.z,T.w):Mt.set(T,B,$,V),st.viewport(it.copy(Mt).multiplyScalar(Qt()).round())},this.getScissor=function(T){return T.copy(Et)},this.setScissor=function(T,B,$,V){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,B,$,V),st.scissor(dt.copy(Et).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){st.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){ot=T},this.setTransparentSort=function(T){It=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let V=0;if(T){let q=!1;if(Z!==null){let yt=Z.texture.format;q=m.has(yt)}if(q){let yt=Z.texture.type,Dt=g.has(yt),_t=U.getClearColor(),Tt=U.getClearAlpha(),zt=_t.r,jt=_t.g,he=_t.b;Dt?(M[0]=zt,M[1]=jt,M[2]=he,M[3]=Tt,N.clearBufferuiv(N.COLOR,0,M)):(E[0]=zt,E[1]=jt,E[2]=he,E[3]=Tt,N.clearBufferiv(N.COLOR,0,E))}else V|=N.COLOR_BUFFER_BIT}B&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",St,!1),U.dispose(),vt.dispose(),tt.dispose(),Lt.dispose(),bt.dispose(),I.dispose(),rt.dispose(),G.dispose(),pt.dispose(),Vt.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",jh),ct.removeEventListener("sessionend",tf),zs.stop()};function qt(T){T.preventDefault(),Gu("WebGLRenderer: Context Lost."),S=!0}function ne(){Gu("WebGLRenderer: Context Restored."),S=!1;let T=Bt.autoReset,B=gt.enabled,$=gt.autoUpdate,V=gt.needsUpdate,q=gt.type;ie(),Bt.autoReset=T,gt.enabled=B,gt.autoUpdate=$,gt.needsUpdate=V,gt.type=q}function St(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function we(T){let B=T.target;B.removeEventListener("dispose",we),Ke(B)}function Ke(T){us(T),bt.remove(T)}function us(T){let B=bt.get(T).programs;B!==void 0&&(B.forEach(function($){j.releaseProgram($)}),T.isShaderMaterial&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,V,q,yt){B===null&&(B=me);let Dt=q.isMesh&&q.matrixWorld.determinantAffine()<0,_t=Am(T,B,$,V,q);st.setMaterial(V,Dt);let Tt=$.index,zt=1;if(V.wireframe===!0){if(Tt=G.getWireframeAttribute($),Tt===void 0)return;zt=2}let jt=$.drawRange,he=$.attributes.position,Nt=jt.start*zt,fe=(jt.start+jt.count)*zt;yt!==null&&(Nt=Math.max(Nt,yt.start*zt),fe=Math.min(fe,(yt.start+yt.count)*zt)),Tt!==null?(Nt=Math.max(Nt,0),fe=Math.min(fe,Tt.count)):he!=null&&(Nt=Math.max(Nt,0),fe=Math.min(fe,he.count));let qe=fe-Nt;if(qe<0||qe===1/0)return;pt.setup(q,V,_t,$,Tt);let Re,Ee=Q;if(Tt!==null&&(Re=b.get(Tt),Ee=xt,Ee.setIndex(Re)),q.isMesh)V.wireframe===!0?(st.setLineWidth(V.wireframeLinewidth*Qt()),Ee.setMode(N.LINES)):Ee.setMode(N.TRIANGLES);else if(q.isLine){let mn=V.linewidth;mn===void 0&&(mn=1),st.setLineWidth(mn*Qt()),q.isLineSegments?Ee.setMode(N.LINES):q.isLineLoop?Ee.setMode(N.LINE_LOOP):Ee.setMode(N.LINE_STRIP)}else q.isPoints?Ee.setMode(N.POINTS):q.isSprite&&Ee.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let mn=q._multiDrawStarts,Ut=q._multiDrawCounts,En=q._multiDrawCount,ve=Tt?b.get(Tt).bytesPerElement:1,ks=bt.get(V).currentProgram.getUniforms();for(let gn=0;gn<En;gn++)ks.setValue(N,"_gl_DrawID",gn),Ee.render(mn[gn]/ve,Ut[gn])}else if(q.isInstancedMesh)Ee.renderInstances(Nt,qe,q.count);else if($.isInstancedBufferGeometry){let mn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ut=Math.min($.instanceCount,mn);Ee.renderInstances(Nt,qe,Ut)}else Ee.render(Nt,qe)};function Qh(T,B,$,V){P!==null&&T.isNodeMaterial&&P.setObject(V,T),ht===!0&&et.setState(T,$,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,so(T,B,V),T.side=ws,T.needsUpdate=!0,so(T,B,V),T.side=sn):so(T,B,V)}this.compile=function(T,B,$=null){$===null&&($=T),P!==null&&P.renderStart(T,B,$),L=tt.get($),L.init(B),_.push(L),$.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(L.pushLight(q),q.castShadow&&L.pushShadow(q))}),T!==$&&T.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(L.pushLight(q),q.castShadow&&L.pushShadow(q))}),L.setupLights(),P!==null&&P.updateLights(L.state.lightsArray),le=this.localClippingEnabled,ht=et.init(this.clippingPlanes,le),ht===!0&&et.setGlobalState(this.clippingPlanes,B),P!==null&&gt.render(L.state.shadowsArray,$,B);let V=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let _t=yt[Dt];Qh(_t,$,B,q),V.add(_t)}else Qh(yt,$,B,q),V.add(yt)}),L=_.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(T,B,$=null){let V=this.compile(T,B,$);return new Promise(q=>{function yt(){if(V.forEach(function(Dt){let Tt=bt.get(Dt).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Dt)}),V.size===0){q(T);return}setTimeout(yt,10)}Pt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let kc=null;function wm(T){kc&&kc(T)}function jh(){zs.stop()}function tf(){zs.start()}let zs=new Hd;zs.setAnimationLoop(wm),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(T){kc=T,ct.setAnimationLoop(T),T===null?zs.stop():zs.start()},ct.addEventListener("sessionstart",jh),ct.addEventListener("sessionend",tf),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;P!==null&&P.renderStart(T,B);let $=ct.enabled===!0&&ct.isPresenting===!0,V=A!==null&&(Z===null||$)&&A.begin(y,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,Z),L=tt.get(T,_.length),L.init(B),L.state.textureUnits=Lt.getTextureUnits(),_.push(L),kt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Xt.setFromArrayCamera(B):Ot.setFromProjectionMatrix(kt,Kn,B.reversedDepth),le=this.localClippingEnabled,ht=et.init(this.clippingPlanes,le),R=vt.get(T,x.length),R.init(),x.push(R),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Dt=y.xr.getDepthSensingMesh();Dt!==null&&Gc(Dt,B,-1/0,y.sortObjects)}Gc(T,B,0,y.sortObjects),R.finish(),P!==null&&P.updateLights(L.state.lightsArray),y.sortObjects===!0&&R.sort(ot,It),$t=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,$t&&U.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&et.beginShadows();let q=L.state.shadowsArray;if(gt.render(q,T,B),ht===!0&&et.endShadows(),(V&&A.hasRenderPass())===!1){let Dt=R.opaque,_t=R.transmissive;if(L.setupLights(),B.isArrayCamera){let Tt=B.cameras;if(_t.length>0)for(let zt=0,jt=Tt.length;zt<jt;zt++){let he=Tt[zt];nf(Dt,_t,T,he)}$t&&U.render(T);for(let zt=0,jt=Tt.length;zt<jt;zt++){let he=Tt[zt];ef(R,T,he,he.viewport)}}else _t.length>0&&nf(Dt,_t,T,B),$t&&U.render(T),ef(R,T,B)}Z!==null&&F===0&&(Lt.updateMultisampleRenderTarget(Z),Lt.updateRenderTargetMipmap(Z)),V&&A.end(y),T.isScene===!0&&T.onAfterRender(y,T,B),pt.resetDefaultState(),H=-1,K=null,_.pop(),_.length>0?(L=_[_.length-1],Lt.setTextureUnits(L.state.textureUnits),ht===!0&&et.setGlobalState(y.clippingPlanes,L.state.camera)):L=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,P!==null&&P.renderEnd()};function Gc(T,B,$,V){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)L.pushLight(T),T.castShadow&&L.pushShadow(T);else if(T.isSprite){let Dt=B.isArrayCamera?Xt:Ot;if(!T.frustumCulled||T.intersectsFrustum(Dt)){V&&Jt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(kt);let _t=rt.update(T),Tt=T.material;Tt.visible&&R.push(T,_t,Tt,$,Jt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=B.isArrayCamera?Xt:Ot;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let _t=rt.update(T),Tt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Jt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Jt.copy(_t.boundingSphere.center)),Jt.applyMatrix4(T.matrixWorld).applyMatrix4(kt)),Array.isArray(Tt)){let zt=_t.groups;for(let jt=0,he=zt.length;jt<he;jt++){let Nt=zt[jt],fe=Tt[Nt.materialIndex];fe&&fe.visible&&R.push(T,_t,fe,$,Jt.z,Nt,B)}}else Tt.visible&&R.push(T,_t,Tt,$,Jt.z,null,B)}}}let yt=T.children;for(let Dt=0,_t=yt.length;Dt<_t;Dt++)Gc(yt[Dt],B,$,V)}function ef(T,B,$,V){let{opaque:q,transmissive:yt,transparent:Dt}=T;L.setupLightsView($),ht===!0&&et.setGlobalState(y.clippingPlanes,$),V&&st.viewport(it.copy(V)),q.length>0&&ha(q,B,$),yt.length>0&&ha(yt,B,$),Dt.length>0&&ha(Dt,B,$),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function nf(T,B,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[V.id]===void 0){let Nt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[V.id]=new _n(1,1,{generateMipmaps:!0,type:Nt?Vn:kn,minFilter:rn,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let yt=L.state.transmissionRenderTarget[V.id],Dt=V.viewport||it;yt.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);let _t=y.getRenderTarget(),Tt=y.getActiveCubeFace(),zt=y.getActiveMipmapLevel();y.setRenderTarget(yt),y.getClearColor(J),mt=y.getClearAlpha(),mt<1&&y.setClearColor(16777215,.5),y.clear(),$t&&U.render($);let jt=y.toneMapping;y.toneMapping=Ci;let he=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),L.setupLightsView(V),ht===!0&&et.setGlobalState(y.clippingPlanes,V),ha(T,$,V),Lt.updateMultisampleRenderTarget(yt),Lt.updateRenderTargetMipmap(yt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let fe=0,qe=B.length;fe<qe;fe++){let Re=B[fe],{object:Ee,geometry:mn,material:Ut,group:En}=Re;if(Ut.side===sn&&Ee.layers.test(V.layers)){let ve=Ut.side;Ut.side=un,Ut.needsUpdate=!0,sf(Ee,$,V,mn,Ut,En),Ut.side=ve,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(Lt.updateMultisampleRenderTarget(yt),Lt.updateRenderTargetMipmap(yt))}y.setRenderTarget(_t,Tt,zt),y.setClearColor(J,mt),he!==void 0&&(V.viewport=he),y.toneMapping=jt}function ha(T,B,$){let V=B.isScene===!0?B.overrideMaterial:null;for(let q=0,yt=T.length;q<yt;q++){let Dt=T[q],{object:_t,geometry:Tt,group:zt}=Dt,jt=Dt.material;jt.allowOverride===!0&&V!==null&&(jt=V),_t.layers.test($.layers)&&sf(_t,B,$,Tt,jt,zt)}}function sf(T,B,$,V,q,yt){P!==null&&q.isNodeMaterial&&P.setObject(T,q),T.onBeforeRender(y,B,$,V,q,yt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(y,B,$,V,T,yt),q.transparent===!0&&q.side===sn&&q.forceSinglePass===!1?(q.side=un,q.needsUpdate=!0,y.renderBufferDirect($,B,V,q,T,yt),q.side=ws,q.needsUpdate=!0,y.renderBufferDirect($,B,V,q,T,yt),q.side=sn):y.renderBufferDirect($,B,V,q,T,yt),T.onAfterRender(y,B,$,V,q,yt)}function rf(T){let B=0;for(let $ of T)$.texture!==null&&B++;return B}function so(T,B,$){B.isScene!==!0&&(B=me);let V=bt.get(T),q=L.state.lights,yt=L.state.shadowsArray,Dt=q.state.version,_t=j.getParameters(T,q.state,yt,B,$,L.state.lightProbeGridArray),Tt=j.getProgramCacheKey(_t),zt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=I.get(T.envMap||V.environment,jt),V.envMapRotation=V.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",we),zt=new Map,V.programs=zt,V.programVariants=new Map);let he=zt.get(Tt);if(he!==void 0){if(V.currentProgram===he&&V.lightsStateVersion===Dt)return af(T,_t),he}else _t.uniforms=j.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,$,_t),T.onBeforeCompile(_t,y),he=j.acquireProgram(_t,Tt),zt.set(Tt,he),V.uniforms=_t.uniforms;let Nt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=et.uniform),af(T,_t),V.needsLights=Cm(T),V.lightsStateVersion=Dt,V.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.lightProbe.value=q.state.probe,Nt.sunLights.value=q.state.sun,Nt.sunLightShadows.value=q.state.sunShadow,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.sunShadowMatrix.value=q.state.sunShadowMatrix,Nt.sunShadowCascade.value=q.state.sunShadowCascade,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=rf(L.state.lightProbeGridArray),V.currentProgram=he,V.uniformsList=null,he}function Tm(T,B,$,V,q){let yt=bt.get(T),Dt=yt.currentProgram.id+","+V+","+q,_t=yt.programVariants.get(Dt);return _t===void 0?(_t=so(T,B,$),yt.programVariants.set(Dt,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=V,yt.toneMapping=q),_t}function of(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=kr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function af(T,B){let $=bt.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Am(T,B,$,V,q){B.isScene!==!0&&(B=me),Lt.resetTextureUnits();let yt=B.fog,Dt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,_t=Z===null?y.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:de.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,zt=I.get(V.envMap||Dt,Tt),jt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,he=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Nt=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,qe=!!$.morphAttributes.color,Re=Ci;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Re=y.toneMapping);let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,mn=Ee!==void 0?Ee.length:0,Ut=bt.get(V),En=L.state.lights;if(ht===!0&&(le===!0||T!==K)){let Be=T===K&&V.id===H;et.setState(V,T,Be)}let ve=!1,ks=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==En.state.version||q.isBatchedMesh&&Ut.batching===!1||!q.isBatchedMesh&&Ut.batching===!0||q.isBatchedMesh&&Ut.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ut.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ut.instancing===!1||!q.isInstancedMesh&&Ut.instancing===!0||q.isSkinnedMesh&&Ut.skinning===!1||!q.isSkinnedMesh&&Ut.skinning===!0||q.isInstancedMesh&&Ut.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ut.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ut.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ut.instancingMorph===!1&&q.morphTexture!==null||Ut.envMap!==zt||V.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==et.numPlanes||Ut.numIntersection!==et.numIntersection)||Ut.vertexAlphas!==jt||Ut.vertexTangents!==he||Ut.morphTargets!==Nt||Ut.morphNormals!==fe||Ut.morphColors!==qe||Ut.morphTargetsCount!==mn||Ut.numLightProbeGrids!==rf(L.state.lightProbeGridArray)?ve=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Re)&&(ks=!0):(ve=!0,Ut.__version=V.version);let gn=Ut.currentProgram;(ve===!0||ks===!0)&&(gn=ks===!0?Tm(V,B,q,_t,Re):so(V,B,q),P&&V.isNodeMaterial&&P.onUpdateProgram(V,gn,Ut));let fa=!1,hs=!1,Gs=!1,ge=gn.getUniforms(),cn=Ut.uniforms;if(st.useProgram(gn.program)&&(fa=!0,hs=!0,Gs=!0),V.id!==H&&(H=V.id,hs=!0),fa||K!==T){st.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(N,"projectionMatrix",T.projectionMatrix),ge.setValue(N,"viewMatrix",T.matrixWorldInverse);let Qe=ge.map.cameraPosition;Qe!==void 0&&Qe.setValue(N,Ht.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&ge.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,hs=!0,Gs=!0)}if(Ut.needsLights&&(En.state.sunShadowMap.length>0&&ge.setValue(N,"sunShadowMap",En.state.sunShadowMap,Lt),En.state.directionalShadowMap.length>0&&ge.setValue(N,"directionalShadowMap",En.state.directionalShadowMap,Lt),En.state.spotShadowMap.length>0&&ge.setValue(N,"spotShadowMap",En.state.spotShadowMap,Lt),En.state.pointShadowMap.length>0&&ge.setValue(N,"pointShadowMap",En.state.pointShadowMap,Lt)),q.isSkinnedMesh){ge.setOptional(N,q,"bindMatrix"),ge.setOptional(N,q,"bindMatrixInverse");let Be=q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ge.setValue(N,"boneTexture",Be.boneTexture,Lt))}q.isBatchedMesh&&(ge.setOptional(N,q,"batchingTexture"),ge.setValue(N,"batchingTexture",q._matricesTexture,Lt),ge.setOptional(N,q,"batchingIdTexture"),ge.setValue(N,"batchingIdTexture",q._indirectTexture,Lt),ge.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&ge.setValue(N,"batchingColorTexture",q._colorsTexture,Lt));let oi=$.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&nt.update(q,$,gn),(hs||Ut.receiveShadow!==q.receiveShadow)&&(Ut.receiveShadow=q.receiveShadow,ge.setValue(N,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=K_()),hs){if(ge.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&Em(cn,Gs),yt&&V.fog===!0&&lt.refreshFogUniforms(cn,yt),lt.refreshMaterialUniforms(cn,V,X,Rt,L.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Be=w,Qe=0;for(let ki of L.state.lightProbeGridArray)ki.texture!==null&&(Be.textures[Qe]=ki.texture,Be.min[Qe]=ki.boundingBox.min,Be.max[Qe]=ki.boundingBox.max,Be.resolution[Qe]=ki.resolution,Qe++);for(let ki in Be)Be[ki].length=Qe;cn.probesSH.value=Be.textures,cn.probesMin.value=Be.min,cn.probesMax.value=Be.max,cn.probesResolution.value=Be.resolution}kr.upload(N,of(Ut),cn,Lt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(kr.upload(N,of(Ut),cn,Lt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(N,"center",q.center),ge.setValue(N,"modelViewMatrix",q.modelViewMatrix),ge.setValue(N,"normalMatrix",q.normalMatrix),ge.setValue(N,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Be=V.uniformsGroups;for(let Qe=0,ki=Be.length;Qe<ki;Qe++){let cf=Be[Qe];Vt.update(cf,gn),Vt.bind(cf,gn)}}return gn}function Em(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Cm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,B,$){let V=bt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),bt.get(T.texture).__webglTexture=B,bt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let $=bt.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,$=0){Z=T,k=B,F=$;let V=null,q=!1,yt=!1;if(T){let _t=bt.get(T);if(_t.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(N.FRAMEBUFFER,_t.__webglFramebuffer),it.copy(T.viewport),dt.copy(T.scissor),At=T.scissorTest,st.viewport(it),st.scissor(dt),st.setScissorTest(At),H=-1;return}else if(_t.__webglFramebuffer===void 0)Lt.setupRenderTarget(T);else if(_t.__hasExternalTextures)Lt.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(_t.__boundDepthTexture!==jt){if(jt!==null&&bt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);let zt=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[B])?V=zt[B][$]:V=zt[B],q=!0):T.samples>0&&Lt.useMultisampledRTT(T)===!1?V=bt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?V=zt[$]:V=zt,it.copy(T.viewport),dt.copy(T.scissor),At=T.scissorTest}else it.copy(Mt).multiplyScalar(X).floor(),dt.copy(Et).multiplyScalar(X).floor(),At=Ft;if($!==0&&(V=D),st.bindFramebuffer(N.FRAMEBUFFER,V)&&st.drawBuffers(T,V),st.viewport(it),st.scissor(dt),st.setScissorTest(At),q){let _t=bt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,$)}else if(yt){let _t=B;for(let Tt=0;Tt<T.textures.length;Tt++){let zt=bt.get(T.textures[Tt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Tt,zt.__webglTexture,$,_t)}}else if(T!==null&&$!==0){let _t=bt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_t.__webglTexture,$)}H=-1};function lf(T){let B=bt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Ct.textureFormatReadable(T.format),B.__typeReadable=Ct.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,$,V,q,yt,Dt,_t=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Tt=Tt[Dt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){st.bindFramebuffer(N.FRAMEBUFFER,Tt);try{let zt=T.textures[_t],jt=zt.format,he=zt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_t);let Nt=lf(zt);if(Nt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-V&&$>=0&&$<=T.height-q&&N.readPixels(B,$,V,q,ft.convert(jt),ft.convert(he),yt)}finally{let zt=Z!==null?bt.get(Z).__webglFramebuffer:null;st.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,V,q,yt,Dt,_t=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Tt=Tt[Dt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(B>=0&&B<=T.width-V&&$>=0&&$<=T.height-q){st.bindFramebuffer(N.FRAMEBUFFER,Tt);let zt=T.textures[_t],jt=zt.format,he=zt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_t);let Nt=lf(zt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.bufferData(N.PIXEL_PACK_BUFFER,yt.byteLength,N.STREAM_READ),N.readPixels(B,$,V,q,ft.convert(jt),ft.convert(he),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let qe=Z!==null?bt.get(Z).__webglFramebuffer:null;st.bindFramebuffer(N.FRAMEBUFFER,qe);let Re=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await md(N,Re,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,yt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(fe),N.deleteSync(Re),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){let V=Math.pow(2,-$),q=Math.floor(T.image.width*V),yt=Math.floor(T.image.height*V),Dt=B!==null?B.x:0,_t=B!==null?B.y:0;Lt.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Dt,_t,q,yt),st.unbindTexture()},this.copyTextureToTexture=function(T,B,$=null,V=null,q=0,yt=0){let Dt,_t,Tt,zt,jt,he,Nt,fe,qe,Re=T.isCompressedTexture?T.mipmaps[yt]:T.image;if($!==null)Dt=$.max.x-$.min.x,_t=$.max.y-$.min.y,Tt=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,jt=$.min.y,he=$.isBox3?$.min.z:0;else{let ge=Math.pow(2,-q);Dt=Math.floor(Re.width*ge),_t=Math.floor(Re.height*ge),T.isDataArrayTexture?Tt=Re.depth:T.isData3DTexture?Tt=Math.floor(Re.depth*ge):Tt=1,zt=0,jt=0,he=0}V!==null?(Nt=V.x,fe=V.y,qe=V.z):(Nt=0,fe=0,qe=0);let Ee=ft.convert(B.format),mn=ft.convert(B.type),Ut;B.isData3DTexture?(Lt.setTexture3D(B,0),Ut=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Lt.setTexture2DArray(B,0),Ut=N.TEXTURE_2D_ARRAY):(Lt.setTexture2D(B,0),Ut=N.TEXTURE_2D),st.activeTexture(N.TEXTURE0),st.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),st.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),st.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let En=st.getParameter(N.UNPACK_ROW_LENGTH),ve=st.getParameter(N.UNPACK_IMAGE_HEIGHT),ks=st.getParameter(N.UNPACK_SKIP_PIXELS),gn=st.getParameter(N.UNPACK_SKIP_ROWS),fa=st.getParameter(N.UNPACK_SKIP_IMAGES);st.pixelStorei(N.UNPACK_ROW_LENGTH,Re.width),st.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re.height),st.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),st.pixelStorei(N.UNPACK_SKIP_ROWS,jt),st.pixelStorei(N.UNPACK_SKIP_IMAGES,he);let hs=T.isDataArrayTexture||T.isData3DTexture,Gs=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let ge=bt.get(T),cn=bt.get(B),oi=bt.get(ge.__renderTarget),Be=bt.get(cn.__renderTarget);st.bindFramebuffer(N.READ_FRAMEBUFFER,oi.__webglFramebuffer),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Qe=0;Qe<Tt;Qe++)hs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(T).__webglTexture,q,he+Qe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,yt,qe+Qe)),N.blitFramebuffer(zt,jt,zt+Dt,jt+_t,Nt,fe,Nt+Dt,fe+_t,N.DEPTH_BUFFER_BIT,N.NEAREST);st.bindFramebuffer(N.READ_FRAMEBUFFER,null),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||bt.has(T)){let ge=bt.get(T),cn=bt.get(B);st.bindFramebuffer(N.READ_FRAMEBUFFER,C),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let oi=0;oi<Tt;oi++)hs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.__webglTexture,q,he+oi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,q),Gs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,cn.__webglTexture,yt,qe+oi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,cn.__webglTexture,yt),q!==0?N.blitFramebuffer(zt,jt,zt+Dt,jt+_t,Nt,fe,Nt+Dt,fe+_t,N.COLOR_BUFFER_BIT,N.NEAREST):Gs?N.copyTexSubImage3D(Ut,yt,Nt,fe,qe+oi,zt,jt,Dt,_t):N.copyTexSubImage2D(Ut,yt,Nt,fe,zt,jt,Dt,_t);st.bindFramebuffer(N.READ_FRAMEBUFFER,null),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Gs?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ut,yt,Nt,fe,qe,Dt,_t,Tt,Ee,mn,Re.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ut,yt,Nt,fe,qe,Dt,_t,Tt,Ee,Re.data):N.texSubImage3D(Ut,yt,Nt,fe,qe,Dt,_t,Tt,Ee,mn,Re):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,yt,Nt,fe,Dt,_t,Ee,mn,Re.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,yt,Nt,fe,Re.width,Re.height,Ee,Re.data):N.texSubImage2D(N.TEXTURE_2D,yt,Nt,fe,Dt,_t,Ee,mn,Re);st.pixelStorei(N.UNPACK_ROW_LENGTH,En),st.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve),st.pixelStorei(N.UNPACK_SKIP_PIXELS,ks),st.pixelStorei(N.UNPACK_SKIP_ROWS,gn),st.pixelStorei(N.UNPACK_SKIP_IMAGES,fa),yt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&N.generateMipmap(Ut),st.unbindTexture()},this.initRenderTarget=function(T){bt.get(T).__webglFramebuffer===void 0&&Lt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Lt.setTextureCube(T,0):T.isData3DTexture?Lt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Lt.setTexture2DArray(T,0):Lt.setTexture2D(T,0),st.unbindTexture()},this.resetState=function(){k=0,F=0,Z=null,st.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var qn=Math.PI,lc=[.055,.075,.17],hh=[.075,.11,.27],Vr=[.74,.07,.13],Ln=[.6,.61,.62],ch=[.42,.42,.43],Mn=[.88,.89,.88],ac=[.03,.03,.035];function js(){let n=[],t=[],e=[],i=[],s=[],r=(u,h,f)=>s.push(u,h,f),o=(u,h,f,p)=>(n.push(...u),t.push(...h),e.push(...f),i.push(...p),n.length/3-1);return{box:(u,h,f,p,d,v,m,g=[0,.25])=>{for(let[M,E]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){let w=[0,0,0];w[M]=E;let R=[p/2,d/2,v/2],L=(M+1)%3,x=(M+2)%3,_=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([A,y])=>{let S=[u,h,f];return S[M]+=E*R[M],S[L]+=A*R[L],S[x]+=y*R[x],o(S,w,m,g)});r(_[0],_[1],_[2]),r(_[0],_[2],_[3])}},tubo:(u,h,f,p=[0,.6],d=8)=>{let v=null;for(let m=0;m<u.length;m++){let g=u[Math.max(0,m-1)],M=u[Math.min(u.length-1,m+1)],E=[M[0]-g[0],M[1]-g[1],M[2]-g[2]],w=Math.hypot(...E)||1,R=E.map(S=>S/w),L=Math.abs(R[1])>.9?[1,0,0]:[0,1,0],x=[R[1]*L[2]-R[2]*L[1],R[2]*L[0]-R[0]*L[2],R[0]*L[1]-R[1]*L[0]],_=Math.hypot(...x);x=x.map(S=>S/_);let A=[R[1]*x[2]-R[2]*x[1],R[2]*x[0]-R[0]*x[2],R[0]*x[1]-R[1]*x[0]],y=[];for(let S=0;S<d;S++){let P=S/d*2*qn,D=[0,1,2].map(C=>x[C]*Math.cos(P)+A[C]*Math.sin(P));y.push(o([0,1,2].map(C=>u[m][C]+D[C]*h),D,f,p))}if(v)for(let S=0;S<d;S++){let P=(S+1)%d;r(v[S],y[S],v[P]),r(v[P],y[S],y[P])}v=y}},telo:(u,h,f,p,d=[0,.35])=>{let v=[];for(let g=0;g<=h;g++)for(let M=0;M<=f;M++){let E=g/h,w=M/f,R=u(E,w),L=u(E+.004,w),x=u(E,w+.004),_=[0,1,2].map(P=>L[P]-R[P]),A=[0,1,2].map(P=>x[P]-R[P]),y=[_[1]*A[2]-_[2]*A[1],_[2]*A[0]-_[0]*A[2],_[0]*A[1]-_[1]*A[0]],S=Math.hypot(...y)||1;v.push(o(R,y.map(P=>P/S),typeof p=="function"?p(E,w):p,typeof d=="function"?d(E,w):d))}for(let g=0;g<h;g++)for(let M=0;M<f;M++){let E=g*(f+1)+M;r(v[E],v[E+1],v[E+f+1]),r(v[E+1],v[E+f+2],v[E+f+1])}},fine(){let u=new Ue;return u.setAttribute("position",new oe(new Float32Array(n),3)),u.setAttribute("normal",new oe(new Float32Array(t),3)),u.setAttribute("color",new oe(new Float32Array(e),3)),u.setAttribute("mat",new oe(new Float32Array(i),2)),u.setIndex(s),u.computeBoundingSphere(),u},n:()=>s.length/3}}var Ho=[[.27,.4],[.255,.455],[.1,.45],[-.08,.43],[-.17,.47],[-.215,.62],[-.245,.8],[-.275,.98],[-.3,1.12],[-.325,1.24],[-.345,1.32]],uh=[.235,.25,.255,.25,.25,.268,.275,.255,.2,.155,.12];function Q_(n,t,e,i,s){let r=(o,a)=>{let l=Math.min(o,1)*(Ho.length-1),c=Math.min(Ho.length-2,Math.floor(l)),u=l-c,h=(m,g)=>m[c][g]+(m[c+1][g]-m[c][g])*u,f=uh[c]+(uh[c+1]-uh[c])*u,p=a*2-1,d=Math.abs(p)**2.6,v=l>4?1:.55;return[t+h(Ho,0)+d*.115*(l>4?1:.1)*(l>8.4?.35:1),e+h(Ho,1)+d*(l<4?.075*v:0),i+p*f]};if(n.telo(r,s?8:16,s?4:8,(o,a)=>{let l=Math.abs(a*2-1),c=o*(Ho.length-1);return c>5&&c<8.6&&l>.6||c<3.4&&c>.6&&l>.72?Vr:lc},[0,.55]),n.telo((o,a)=>{let l=r(.42+o*.58,1-a);return[l[0]-.055,l[1],l[2]]},s?4:8,s?2:4,lc,[0,.4]),!s){let o=[t-.205,e+.9,i];n.telo((a,l)=>{let c=a*2*qn,u=l;return[o[0]-.155*(o[1]+Math.sin(c)*.058*u-o[1]),o[1]+Math.sin(c)*.058*u,o[2]+Math.cos(c)*.04*u]},10,1,(a,l)=>l>.5?Mn:Vr,[0,.2])}}function tp(n,t,e){let s=t-8.8,r=.12,o=-45.35,a=-41.7;n.box((o+a)/2,r+.09,t,a-o,.18,17.6,ch,[3,.5]),n.box((o+a-1.05)/2,r+.27,t,a-o-1.05,.18,17.6-.3,ch,[3,.5]),n.box((o+a-2.15)/2,r+.45,t,a-o-2.15,.2,17.6-.3,ch,[3,.5]),n.box(o,r+1.35,t,.08,2.7,17.6,lc,[1,.12]),n.box(o+.05,r+2.12,t,.03,.2,17.6-.1,Vr,[0,.15]),n.box((o+a)/2+.12,r+2.74,t,a-o+.5,.07,17.6+.35,[.1,.13,.24],[0,.35]),n.box(a+.36,r+2.66,t,.06,.24,17.6+.35,hh,[0,.5]),n.box((o+a)/2+.12,r+2.69,t,a-o+.4,.03,17.6,[.5,.51,.53],[0,.1]);for(let l of[-1,1]){let c=t+l*17.6/2;n.box((o+a)/2,r+.62,c,a-o,1.24,.07,[.66,.66,.65],[0,.12]),n.box((o+a)/2,r+2.55,c,a-o,.24,.07,lc),n.box(a-.02,r+1.35,c,.13,2.7,.13,Mn,[0,.4]),n.box((o+a)/2,r+1.35,c,.07,2.6,.09,Mn,[0,.4])}for(let l=1;l<4;l++){let c=s+17.6*l/4;n.box(o+.09,r+1.35,c,.07,2.7,.07,Mn,[0,.4]),n.tubo([[o+.1,r+2.62,c],[a+.3,r+2.62,c]],.035,Ln)}for(let l=0;l<4;l++)n.box((o+a)/2+.5,r+2.665,s+17.6*(l+.5)/4,.12,.02,1.5,[1,1,.97],[2,0]);[[a-.62,.18,0],[a-1.72,.36,1],[o+.62,.55,2]].forEach(([l,c,u])=>{let h=r+c,f=.6,p=Math.floor((17.6-1.2)/f),d=[],v=()=>{if(d.length){let m=d[0]-.28,g=d[d.length-1]+.28;n.box(l-.02,h+.36,(m+g)/2,.1,.08,g-m,Ln,[0,.7]),n.box(l+.14,h+.36,(m+g)/2,.06,.06,g-m,Ln,[0,.7]);for(let M=m+.35;M<g;M+=1.2)n.box(l+.02,h+.18,M,.07,.36,.07,Ln,[0,.7])}d=[]};for(let m=0;m<p;m++){let g=s+.75+m*f;if(Math.abs(g-(t-17.6*.18))<.62){v();continue}Q_(n,l,h,g,e),d.push(g)}v()});{let l=t-3.168+.42;n.tubo([[a-.28,r+.18,l],[a-.28,r+1,l],[a-.36,r+1.08,l],[o+1,r+1.52,l],[o+.92,r+1.46,l],[o+.92,r+.55,l]],.024,Ln,[0,.9])}}function j_(n){n.telo((r,o)=>{let a=o*qn,l=1.55,c=1+.035*Math.abs(Math.sin(r*22*qn));return[-48.8+(-41.5- -48.8)*r,.12+Math.min(1,Math.sin(a)*1.6)*2.45*c,-Math.sign(Math.cos(a))*Math.min(1,Math.abs(Math.cos(a))*1.55)*l*c]},88,20,r=>Math.floor(r*22)%6===5?Vr:hh,[0,.22]);let s=(r,o,a)=>n.tubo(Array.from({length:25},(l,c)=>{let u=c/24*qn;return[r,.12+Math.min(1,Math.sin(u)*1.6)*2.5,-Math.sign(Math.cos(u))*Math.min(1,Math.abs(Math.cos(u))*1.55)*1.6]}),o,a,[0,.8]);s(-41.5,.055,Ln),s(-41.5-2.4,.04,Ln),n.box(-48.8+.05,1.3,0,.05,2.6,3.2,ac,[4,0]);for(let r of[-1,1])n.box((-48.8+-41.5)/2,.185,r*1.28,-41.5- -48.8-.3,.02,.035,[1,.96,.88],[2,0]);n.box((-48.8+-41.5)/2,.14,0,-41.5- -48.8,.05,2.7,[.06,.09,.2],[0,.05])}function ep(n,t,e){let s=52*t,r=.06,o=2.5;n.tubo([[-3.72,.12,s],[-3.72,.12+o,s]],r,Mn,[0,.5],14),n.tubo([[3.72,.12,s],[3.72,.12+o,s]],r,Mn,[0,.5],14),n.tubo([[-3.78,.12+o,s],[3.78,.12+o,s]],r,Mn,[0,.5],14);for(let l of[-4.1,4.1])n.tubo([[l,.12,s+t*3],[l,.12+2.35,s+t*3]],.035,[.12,.14,.2],[0,.4]),n.tubo([[l,.12+2.35,s+t*3],[Math.sign(l)*3.72,.12+o,s+t*1]],.007,Mn,[0,.2],4);n.tubo([[-3.72,.12+.04,s],[-3.72,.12+.04,s+t*2.3],[3.72,.12+.04,s+t*2.3],[3.72,.12+.04,s]],.03,Mn,[0,.4]);let a=l=>{let h=Math.hypot(o,1.3),f=l*(1+h);if(f<1)return[f,o-.07*Math.sin(f/1*qn)];let p=(f-1)/h;return[1+1.3*p**1.5+.05*Math.sin(p*qn),o*(1-p)]};e.telo((l,c)=>{let u=a(Math.min(1,c));return[(l*2-1)*3.72,.12+u[1]-.05*Math.sin(l*qn)*Math.max(0,1-c*3),s+t*(u[0]+.1*Math.sin(l*qn)*Math.sin(Math.min(1,c)*qn))]},24,20,Mn,(l,c)=>[l*7.44,c*3.8]);for(let l of[-3.72,3.72])e.telo((c,u)=>{let h=(1-u)*o,f=1-u,p=1+1.3*Math.pow(1-f,1.5)+.04*Math.sin(u*qn);return[l+.05*Math.sign(l)*Math.sin(c*qn)*Math.sin(u*qn),.12+h,s+t*c*p]},10,12,Mn,(c,u)=>[c*(1+1.3*u),u*o])}var t1=[[40.2,0,94,-1],[0,-57,68,2],[0,57,68,-2]];function e1(n,t,e){for(let[i,s,r,o]of t1){let a=Math.abs(o)===1,l=Math.sign(o),c=Math.round(r/2);a?n.box(i+.1,.62,s,.13,.95,r,[.075,.1,.22],[0,.3]):n.box(i,.62,s-l*.1,r,.95,.13,[.075,.1,.22],[0,.3]);for(let u=0;u<=c;u++){let h=-r/2+u*2;a?(n.box(i+.36,.15,s+h,.5,.04,.05,Ln,[0,.5]),n.tubo([[i+.58,.16,s+h],[i+.18,.3,s+h]],.018,Ln,[0,.5],5)):(n.box(i+h,.15,s-l*.36,.05,.04,.5,Ln,[0,.5]),n.tubo([[i+h,.16,s-l*.58],[i+h,.3,s-l*.18]],.018,Ln,[0,.5],5))}t.telo((u,h)=>a?[i-.09,.17+.9*h,s+(u-.5)*r]:[i+(u-.5)*r*l,.17+.9*h,s+l*.09],2,1,Mn,(u,h)=>[(u-.5)*r,h*.9+(a?0:100)]),e.telo((u,h)=>a?[i+.176,.14+.94*h,s-(u-.5)*r]:[i-(u-.5)*r*l,.14+.94*h,s-l*.176],2,1,Mn,(u,h)=>[u*r/8.75+.02,h])}}function n1(n,[t,e,i],s,r){let o=[];for(let y=0;y<e.length;y+=3){let S=e[y]*4,P=i[S]+","+i[S+1]+","+i[S+2];(P==="22,28,51"||P==="142,34,44")&&o.push([P[0]==="1"?1:0,[0,1,2].map(D=>[0,1,2].map(C=>t[e[y+D]*3+C]/128))])}let a=new Map,l=y=>y.map(S=>Math.round(S*20)).join(),c=o.map((y,S)=>S),u=y=>c[y]===y?y:c[y]=u(c[y]);o.forEach(([,y],S)=>y.forEach(P=>{let D=l(P);a.has(D)?c[u(S)]=u(a.get(D)):a.set(D,S)}));let h=new Map;o.forEach(([y,S],P)=>{let D=u(P);(h.get(D)||h.set(D,{r:y,v:[]}).get(D)).v.push(...S)});let f=.99409,p=.10858,d=[...h.values()].map(y=>{let S=y.v.length;return{...y,a:Math.atan2(y.v.reduce((P,D)=>P+D[2],0)/S-s[1],y.v.reduce((P,D)=>P+D[0],0)/S-s[0])}}).sort((y,S)=>y.a-S.a);d.forEach((y,S)=>y.r=S%2);for(let{r:y,v:S}of d){let P=S.map(([ut,Rt,X])=>[(ut-s[0])*f-(X-s[1])*p,Rt,(ut-s[0])*p+(X-s[1])*f]),D=[0,P[0],P[0]];for(let ut of P)for(let Rt of P){let X=Math.hypot(ut[0]-Rt[0],ut[2]-Rt[2]);X>D[0]&&(D=[X,ut,Rt])}let C=P.reduce((ut,Rt)=>ut+Rt[0],0)/P.length,O=P.reduce((ut,Rt)=>ut+Rt[2],0)/P.length,k=Math.min(...P.map(ut=>ut[1])),F=Math.max(...P.map(ut=>ut[1]));if(D[0]<2)continue;let Z=(D[2][0]-D[1][0])/D[0],H=(D[2][2]-D[1][2])/D[0],K=-H,it=Z,dt=Math.max(-42,Math.min(42,O));K*-C+it*(dt-O)<0&&(K=-K,it=-it),Z=it,H=-K;let At=D[0]-.1,J=F-k,mt=.32;n.telo((ut,Rt)=>[C+Z*(ut-.5)*At+K*mt,k+J*Rt,O+H*(ut-.5)*At+it*mt],1,1,Mn,(ut,Rt)=>[y*.5+ut*.5,Rt])}let v=-27,m=122,g=Math.hypot(v,m+10),M=-v/g,E=(-10-m)/g,w=E,R=-M,L=10.6,x=8.5,_=19.4,A=(y,S,P)=>[v+w*(y-.5)*L+M*P,_+S,m+R*(y-.5)*L+E*P];return r.telo((y,S)=>A(y,S*x,.4),1,1,Mn,(y,S)=>[y,S]),A}function i1(n){let t=document.createElement("canvas");t.width=2048,t.height=220;let e=t.getContext("2d");e.fillStyle="#1b2547",e.fillRect(0,0,1024,220),e.fillStyle="#b81a32",e.fillRect(1024,0,1024,220),tr(e,148),e.fillStyle="#fff",e.fillText("BOLOGNA FC 1909",450,118,800),Ii(e,n.bfc,935,110,120,180),Ii(e,n.saputo,1536,112,620,172);let i=new ys(t);return i.minFilter=rn,i.anisotropy=8,i}function s1(n){let t=document.createElement("canvas");t.width=2048,t.height=220;let e=t.getContext("2d");e.fillStyle="#1b2547",e.fillRect(0,0,2048,220),e.fillStyle="#b81a32",e.fillRect(0,196,2048,24);for(let s of[0,1024])tr(e,112),e.fillStyle="#fff",e.fillText("BOLOGNA FC 1909",s+560,104,640),Ii(e,n.bfc,s+170,100,110,150);let i=new ys(t);return i.wrapS=1e3,i.minFilter=rn,i.anisotropy=8,i}function r1(n){let t=document.createElement("canvas");t.width=1024,t.height=820;let e=t.getContext("2d"),i=new ys(t);return i.minFilter=rn,i.anisotropy=8,i.saluta=(s,r,o)=>{e.fillStyle="#08090d",e.fillRect(0,0,1024,820),Ii(e,n.saputo,512,74,330,98);let a=e.createLinearGradient(0,140,1024,780);a.addColorStop(0,"#c4142f"),a.addColorStop(.5,"#5a1636"),a.addColorStop(1,"#10286e"),e.fillStyle=a,e.fillRect(34,140,956,640),Ii(e,n.bfc,512,268,150,200),tr(e,190,75,860),e.fillStyle="#fff",e.fillText(s.toUpperCase(),512,490,860),tr(e,92,75,700),e.fillText(`FILA ${r}  POSTO ${o}`,512,664,860),i.needsUpdate=!0},i.scrivi=async(s,r,o)=>{let a=await np(`stemmi/${s}.png`);e.fillStyle="#08090d",e.fillRect(0,0,1024,820),Ii(e,n.saputo,512,74,330,98),e.save(),e.beginPath(),e.rect(34,140,956,640),e.clip();let l=e.createRadialGradient(512,430,40,512,430,620);l.addColorStop(0,"#1f6fe6"),l.addColorStop(1,"#0c3aa6"),e.fillStyle=l,e.fillRect(34,140,956,640),e.fillStyle="#d3152f";for(let[c,u,h,f]of[[34,140,1,1],[990,780,-1,-1]])e.beginPath(),e.moveTo(c,u),e.lineTo(c+h*190,u),e.lineTo(c,u+f*150),e.fill();Ii(e,n.bfc,232,400,230,300),Ii(e,a,792,400,230,300),tr(e,210,75,760),e.fillStyle="#fff",e.fillText("0-0",512,410),e.fillStyle="#071a52",e.fillRect(392,612,240,104),tr(e,82,75,700),e.fillStyle="#fff",e.fillText(o,512,668),e.restore(),e.fillStyle="rgba(0,0,0,.16)";for(let c=0;c<=8;c++)e.fillRect(34+c*119.5-1,140,2,640);for(let c=0;c<=5;c++)e.fillRect(34,140+c*128-1,956,2);i.needsUpdate=!0},i}function o1(n,t,[e,i,s],r){let l=[];for(let u=0;u<i.length;u+=3){let h=i[u];if(s[h*4]!==28||s[h*4+1]!==28||s[h*4+2]!==32)continue;let f=0,p=0;for(let v=0;v<3;v++){let m=i[u+v]*3,g=e[m]/128-r[0],M=e[m+2]/128-r[1];f+=(g*.99409-M*.10858)/3,p+=(g*.10858+M*.99409)/3}let d=l.find(v=>Math.hypot(v.u-f,v.v-p)<7);d||l.push(d={u:f,v:p,m:[]}),d.m.push([f,p])}let c=[.47,.485,.49];for(let u of l){let h=(Math.min(...u.m.map(E=>E[0]))+Math.max(...u.m.map(E=>E[0])))/2,f=(Math.min(...u.m.map(E=>E[1]))+Math.max(...u.m.map(E=>E[1])))/2,p=Math.max(-42,Math.min(42,f)),d=Math.hypot(h,f-p),v=h/d,m=(f-p)/d,g=(E,w,R)=>[v*E-m*R,w,p+m*E+v*R],M=(E,w=.021)=>n.tubo(E.map(R=>g(...R)),w,c,[0,.75],7);t.telo((E,w)=>g(62.37,5.93+w*1.78,(.5-E)*3.72),1,1,Mn,(E,w)=>[(E-.5)*3.72,w*1.78]),n.telo((E,w)=>g(62.33,7.7+w*.42,(.5-E)*4.3),1,1,[.36,.37,.37],[0,.2]),n.telo((E,w)=>g(62.29,7.78+w*.24,(.5-E)*1.7),1,1,[.03,.06,.2],[0,.4]),n.telo((E,w)=>g(62.28,7.86+w*.08,.55-E*.75),1,1,[.92,.93,.95],[2,0]),n.telo((E,w)=>g(62.28,7.82+w*.16,-.38-E*.16),1,1,[.05,.55,.22],[2,0]);for(let E of[-1,1]){let w=2.08*E,R=[59.12,60.24,61.36,62.48];for(let L of[7.52,7.8,8.08])M([[59.12,L,w],[62.48,L,w]],L>8?.026:.017);R.forEach(L=>M([[L,7.16,w],[L,8.08,w]],.022)),M([[59.12,8.08,w],[58.9,7.9,w],[57.1,6.35,w*.86],[57,6.2,w*.86],[57,5,w*.86]],.026),M([[59.12,7.52,w],[57.05,5.75,w*.86]],.017),M([[58.1,5.4,w*.93],[58.1,7.2,w*.93]],.02),M([[59.3,6.82,E*1.9],[62.2,6.82,E*1.9]],.02)}for(let E of[8.38,8.68,8.98])M([[62.6,E,-2.1],[62.6,E,2.1]],E>8.9?.026:.017);for(let E=0;E<=4;E++)M([[62.6,8.05,-2.1+E*1.05],[62.6,8.98,-2.1+E*1.05]],.022);for(let E of[-1,1])M([[62.48,8.08,2.08*E],[62.6,8.98,2.1*E]],.02)}}function a1(n){for(let t of[-8.6,-5.2,-1.8,1.8,5.2,8.6].map(e=>e+.35))n.tubo([[62.1,24.6,t],[62.1,30.6,t]],.045,Ln,[0,.6],6),n.telo((i,s)=>[62.1+.1*Math.sin(i*7+t)*i+.25*i,30.5-s*2.1-i*.75-.12*Math.sin(s*3+t)*i,t+i*1.15-.35*i*i+.06*Math.sin(i*9)],10,6,(i,s)=>s<.5?Vr:hh,[5,.12])}var np=n=>new Promise(t=>{let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=n}),Ii=(n,t,e,i,s,r)=>{if(!t)return;let o=Math.min(s/t.width,r/t.height);n.drawImage(t,e-t.width*o/2,i-t.height*o/2,t.width*o,t.height*o)},tr=(n,t,e=75,i=800)=>{n.font=`${i} ${t}px Mona,sans-serif`;try{n.fontStretch=e<90?"condensed":"normal"}catch{}n.textBaseline="middle",n.textAlign="center"},l1=["#c4152f","#a50f26"],c1=["#1d3a96","#142a72"],ip=["saputo","bfc","selenella","macron","lavoropiu","enilive","saputo","italpizza","giorgini","santacroce","vivaticket","bfc","poggipolini","day","saputo","asterix"],u1={saputo:[.8,.74],selenella:[.74,.72],macron:[.72,.56],lavoropiu:[.7,.6],enilive:[.7,.72],italpizza:[.8,.46],giorgini:[.72,.76],santacroce:[.5,.84],vivaticket:[.82,.4],poggipolini:[.86,.4],day:[.66,.74],asterix:[.6,.8]};async function h1(n,t){let e=document.createElement("canvas"),i=t?512:1024,s=Math.round(i/6.5556),r=i*8;e.width=r,e.height=s*2;let o=e.getContext("2d");ip.forEach((l,c)=>{let u=c%8*i,h=(c>>3)*s,[f,p]=c%2?c1:l1,d=o.createLinearGradient(0,h,0,h+s);d.addColorStop(0,f),d.addColorStop(1,p),o.fillStyle=d,o.fillRect(u,h,i,s),o.save(),o.beginPath(),o.rect(u,h,i,s),o.clip(),o.fillStyle="rgba(255,255,255,.055)",o.beginPath(),o.moveTo(u+i*.7,h),o.lineTo(u+i*.86,h),o.lineTo(u+i*.74,h+s),o.lineTo(u+i*.58,h+s),o.fill(),o.fillStyle="rgba(255,255,255,.035)",o.beginPath(),o.moveTo(u+i*.89,h),o.lineTo(u+i*.94,h),o.lineTo(u+i*.82,h+s),o.lineTo(u+i*.77,h+s),o.fill(),o.restore();let v=u+i/2,m=h+s/2;if(l==="bfc")tr(o,s*.56,75,850),o.fillStyle="#fff",o.fillText("BOLOGNA FC 1909",v+s*.46,m+s*.03,i*.66),Ii(o,n.bfc,v-i*.36,m,s*.62,s*.82);else{let[g,M]=u1[l];Ii(o,n[l],v,m,i*g,s*M)}});let a=new ys(e);return a.wrapS=1e3,a.minFilter=rn,a.magFilter=De,a.anisotropy=16,a}async function sp({U:n,FISICA:t,tel:e,ang:i,centro:s,modello:r}){try{await document.fonts.load("760 84px Mona","Bologna")}catch{}let o=Object.fromEntries(await Promise.all([...new Set(ip)].map(async D=>[D,await np(D==="bfc"?"stemmi/bologna.png":`sponsor/${D}.png`)]))),a=new Cn;a.position.set(s[0],0,s[1]),a.rotation.y=i;let l="in vec3 position,normal,color;in vec2 mat;uniform mat4 projectionMatrix,modelViewMatrix,modelMatrix;out vec3 P,N,C,L;out vec2 M;uniform float vento,stoffa;void main(){L=position;vec3 q=position;if(stoffa>.5&&mat.x>4.5){/* l'asta e' dove z e' piccolo: piu' la stoffa e' lontana, piu' si muove */float b=floor((position.z+8.25)/3.4+.02),a=clamp((position.z+8.25-b*3.4)/1.0,0.,1.);q.x+=a*(.20*sin(vento*5.2-a*5.5+b*1.7)+.08*sin(vento*8.3-a*9.+position.y*2.));q.y+=a*.07*sin(vento*4.1-a*4.+b);}vec4 w=modelMatrix*vec4(q,1.);P=w.xyz;N=mat3(modelMatrix)*normal;C=color;M=mat;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",c="precision highp float;in vec3 P,N,C,L;in vec2 M;out vec4 o;uniform vec3 occhio;"+t+`
 vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
 vec3 illumina(vec3 C,vec3 n,float sp,float om){vec3 v=normalize(occhio-P);if(dot(n,v)<0.)n=-n;return fisica(lin(C)*1.45,n,v,P,mix(.62,.24,sp),sp*1.2,om,.05);}`,u=(D,C={})=>{let O=new ke({glslVersion:Wn,side:sn,uniforms:{occhio:n.occhio,luce:n.luce,faro:n.faro,cen:n.cen,LV:n.LV,ombre:n.ombre,seme:n.seme,vento:n.vento,stoffa:{value:C.stoffa?1:0},...C.u},vertexShader:l,fragmentShader:c+D,...C.p});return O.isRawShaderMaterial=!0,O.type="RawShaderMaterial",O},h=u(`void main(){vec3 n=normalize(N);float om=1.;/* sotto la tettoia e dentro al tunnel la luce entra solo davanti */
  if(L.x<-41.4&&L.x>-45.3&&L.y<2.8&&abs(abs(L.z)-14.)<8.85&&n.y*0.<1.){float p=clamp((L.x+45.4)/3.7,0.,1.);om=mix(.50,1.,p)*mix(1.,.62,smoothstep(1.7,2.7,L.y));om*=mix(.72,1.,smoothstep(.1,.75,L.y));}if(abs(L.z)<1.5&&L.x<-41.6)om*=mix(.12,.7,smoothstep(-47.,-41.5,L.x));
  vec3 c=C;float sp=M.y;if(M.x>2.5&&M.x<3.5){vec2 q=L.xz*22.;float f=fwidth(q.x)+fwidth(q.y);float k=step(.5,fract(floor(q.x)*.5+floor(q.y)*.5));vec2 g=abs(fract(q)-.5);float t=k>.5?smoothstep(.16,.08,g.x):smoothstep(.16,.08,g.y);c*=1.+.35*t*(1.-smoothstep(.5,1.5,f));}
  if(M.x>.5&&M.x<1.5){/* fondo: piccoli 48 di puntini, non sponsor */vec2 q=L.zy*vec2(11.,11.);float f=fwidth(q.x)+fwidth(q.y);vec2 e=fract(q)-.5,ce=floor(q),m=mod(ce,vec2(12.,9.));float on=step(m.x,7.5)*step(m.y,5.5);c+=vec3(.10,.12,.18)*on*smoothstep(.36,.26,length(e))*(1.-smoothstep(.6,2.,f));}
  vec3 r=M.x>1.5&&M.x<2.5?C:M.x>3.5&&M.x<4.5?C*.1:illumina(c,n,sp,om);o=vec4(min(M.x>1.5&&M.x<2.5?r*3.2*mix(.03,1.,luce[4]):r,vec3(7.)),1.);}`,{stoffa:1}),f=u(` void main(){/* corridoio finto ma con la prospettiva giusta: il raggio dell'occhio prosegue dentro la parete */vec3 n=normalize(N);vec3 r=normalize(P-occhio);if(dot(n,r)<0.)n=-n;vec3 up=vec3(0.,1.,0.),t=normalize(cross(n,up));vec3 d=vec3(dot(r,t),r.y,max(dot(r,n),.02));vec2 q=vec2(dot(t,normalize(cross(N,up)))>0.?M.x:-M.x,M.y);if(sign(dFdx(M.x))*sign(dot(dFdx(P),t))<0.)q.x=-M.x;else q.x=M.x;
  float W=1.86,H=1.95,D=6.5;float tx=(d.x>0.?W-q.x:-W-q.x)/(abs(d.x)<1e-4?1e-4:d.x),ty=(d.y>0.?H-q.y:-q.y)/(abs(d.y)<1e-4?1e-4:d.y),tz=D/d.z,k=min(min(tx,ty),tz);vec3 h=vec3(q,0.)+d*k;float f=length(fwidth(M))*1.5;vec3 c;
  vec3 giallo=vec3(.93,.68,.22),lu=vec3(1.,.93,.76);float neon=exp(-pow((h.z-3.1)/1.7,2.))+.55*exp(-pow((h.z-6.2)/1.2,2.));
  if(k==tz){c=mix(giallo*.75,vec3(.10,.14,.34),step(.2,h.x))*.9;c*=.55+.45*smoothstep(0.,1.6,h.y);}
  else if(k==tx){vec2 m=vec2(h.z,h.y)/.16;vec2 e=abs(fract(m)-.5);float fu=smoothstep(.44,.49,max(e.x,e.y))*(1.-smoothstep(.2,.7,f/.16));c=giallo*(.93+.10*hs(floor(m)))*(1.-.28*fu);c=mix(vec3(.10,.13,.30),c,smoothstep(.98,1.02,h.y)*.0+1.);c*=.30+.95*neon*(.6+.4*h.y/H);}
  else if(d.y>0.){float st=smoothstep(.10,.07,abs(h.x))*step(abs(h.z-3.1),.75);c=vec3(.42,.38,.28)*(.25+.6*neon)+lu*st*2.2;}
  else{c=vec3(.27,.24,.19)*(.22+.85*neon)+giallo*.05*neon;}
  c*=mix(.42,1.,smoothstep(0.,1.4,h.z));c=min(c,vec3(1.1));o=vec4(lin(c)*1.25*mix(.03,1.,luce[4]),1.);}`),p=u("void main(){vec2 q=M/.12,f=fwidth(q);vec2 w=vec2(.07),e=abs(fract(q-.5)-.5);vec2 k=1.-smoothstep(w*.5,w*.5+f*1.2+.01,e);vec2 med=min(w*1.5/max(f*1.6,vec2(.0001)),vec2(1.));float a=max(k.x*mix(1.,.0,smoothstep(.5,1.3,f.x)),k.y*mix(1.,.0,smoothstep(.5,1.3,f.y)));a=max(a,.17*smoothstep(.35,1.2,max(f.x,f.y)));vec3 v=normalize(occhio-P),n=normalize(N);if(dot(n,v)<0.)n=-n;o=vec4(fisica(vec3(.62),normalize(n+vec3(0.,.8,0.)),v,P,.8,.1,1.,.0),a*.88);}",{p:{transparent:!0,depthWrite:!1}}),d=u(`uniform sampler2D scritta;void main(){const float W=5.9;float v=clamp(mod(M.y,100.)/.9,0.,1.),p=M.x/W+.5,id=floor(p),fx=fract(p);id=mod(id+(M.y>50.?5.:0.)+160.,16.);float ri=floor(id/8.),co=mod(id,8.);vec2 dx=vec2(dFdx(M.x)/(W*8.),dFdx(M.y)/1.8),dy=vec2(dFdy(M.x)/(W*8.),dFdy(M.y)/1.8);if(M.y>50.){dx.y=dFdx(M.y)/1.8;}
  vec3 c=textureGrad(scritta,vec2((co+fx)/8.,1.-(ri+1.-clamp(v,.012,.988))*.5),dx,dy).rgb;
  /* da vicino si vedono i punti del LED e le giunte dei moduli, da lontano no */vec2 q=M/.016;float f=max(fwidth(q.x),fwidth(q.y)),d=smoothstep(.56,.26,length(fract(q)-.5));c*=mix(mix(.42,1.30,d),1.,smoothstep(.22,.7,f));float fw=fwidth(M.x),g=abs(fract(M.x/.98333)-.5)*.98333;c*=1.-.22*smoothstep(.488,.4915,g)*(1.-smoothstep(.01,.06,fw));
  float s=(luce[0]+luce[1]+luce[2]+luce[3])*.25;vec3 l=lin(c);o=vec4(l*mix(.010,1.28,s),1.);}`,{u:{scritta:{value:await h1(o,e)}}}),v=(D,C)=>u(`uniform sampler2D scritta;void main(){float s=(luce[0]+luce[1]+luce[2]+luce[3])*.25;o=vec4(lin(texture(scritta,M).rgb)*mix(.004,${C},s),1.);}`,{u:{scritta:{value:D}}}),m=v(i1(o),".62"),g=v(s1(o),".30"),M=r1(o),E=v(M,"1.7"),w=js(),R=js(),L=js(),x=js(),_=js(),A=js(),y=n1(x,r,s,_);a1(w);let S=js();o1(w,S,r,s),w.telo((D,C)=>y(-.02+D*1.04,-.2+C*8.9,.3),1,1,ac,[0,.2]),w.telo((D,C)=>y(1.02-D*1.04,-.2+C*8.9,-.9),1,1,[.05,.055,.07],[0,.1]);for(let D of[0,1])w.telo((C,O)=>y(D?1.02:-.02,-.2+O*8.9,.3-C*1.2),1,1,ac,[0,.2]);w.telo((D,C)=>y(-.02+D*1.04,8.7,.3-C*1.2),1,1,ac,[0,.2]);{let D=[.16,.38,.62,.84],C=[.24,.5,.7];for(let O of D)for(let k of[0,-1.6])w.tubo([y(O,-5.2,k-.3),y(O,.2,k-.3)],.085,C,[0,.5]);for(let O=0;O<3;O++)for(let k of[-.3,-1.9])w.tubo([y(D[O],-4.6,k),y(D[O+1],-.4,k)],.04,C,[0,.5],5),w.tubo([y(D[O+1],-4.6,k),y(D[O],-.4,k)],.04,C,[0,.5],5);w.tubo([y(.1,-.3,.9),y(.9,-.3,.9)],.05,Ln,[0,.5]),w.tubo([y(.1,-1.1,.9),y(.9,-1.1,.9)],.05,Ln,[0,.5])}tp(w,-14,e),tp(w,14,e),j_(w),ep(w,-1,R),ep(w,1,R),e1(w,L,A);for(let D of[-34,34])for(let C of[-52,52])w.tubo([[D,.12,C],[D,1.62,C]],.018,[.95,.85,.2],[0,.4],6),w.telo((O,k)=>[D+O*.42*Math.sign(-D),1.6-k*.3-O*.03+.012*Math.sin(O*9),C+.03*Math.sin(O*8+k)],6,2,Vr,[0,.1]);for(let[D,C,O]of[[w,h,0],[L,d,0],[x,m,0],[A,g,0],[_,E,0],[S,f,0],[R,p,20]]){let k=new Pe(D.fine(),C);k.renderOrder=O,a.add(k)}a.userData.tabellone=M.scrivi,a.userData.saluta=M.saluta;let P=new ke({glslVersion:Wn,side:sn,vertexShader:"in vec3 position;uniform mat4 projectionMatrix,modelViewMatrix;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;out vec4 o;void main(){o=vec4(1.);}"});return P.isRawShaderMaterial=!0,P.type="RawShaderMaterial",a.userData.ombra=D=>{for(let C of a.children){if(C.renderOrder===20){C.visible=!D;continue}C.userData.m??=C.material,C.material=D?P:C.userData.m}},a.userData.tri=w.n()+R.n()+L.n(),a}var bn=Math.PI;var op=(n,t,e,i)=>{let s=new Ue;return s.setAttribute("position",new oe(new Float32Array(n),3)),t&&s.setAttribute("normal",new oe(new Float32Array(t),3)),s.setAttribute("uv",new oe(new Float32Array(e),2)),s.setIndex(i),t||s.computeVertexNormals(),s},Hr=(n,t,e)=>{let i=[],s=[],r=[];for(let o=0;o<=t;o++)for(let a=0;a<=n;a++){let[l,c]=e(a/n,o/t);i.push(...l),s.push(...c)}for(let o=0;o<t;o++)for(let a=0;a<n;a++){let l=o*(n+1)+a;r.push(l,l+1,l+n+1,l+1,l+n+2,l+n+1)}return op(i,null,s,r)};function rp(n,t=72,e=90){let i=document.createElement("canvas");i.width=t+1,i.height=e+1;let s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,t+1,e+1);let r=s.getImageData(0,0,t+1,e+1).data,o=t+1,a=new Float32Array(o*(e+1)),l=a.map((u,h)=>r[h*4+3]>120?1:0);for(let u=0;u<70;u++)for(let h=1;h<e;h++)for(let f=1;f<t;f++){let p=h*o+f;l[p]&&(a[p]+=1.88*(.25*(a[p-1]+a[p+1]+a[p-o]+a[p+o])+.25-a[p]))}let c=0;for(let u of a)u>c&&(c=u);return(u,h)=>Math.sqrt(Math.max(0,a[h*o+u])/(c||1))}function ap({S:n,U:t,FISICA:e,tel:i,R:s}){let r=new Cn;r.visible=!1,n.add(r);let o=(()=>{let X=document.createElement("canvas");X.width=X.height=2;let ot=new Ve(X);return ot.needsUpdate=!0,ot})(),a=`in vec3 position,normal;in vec2 uv;uniform mat4 projectionMatrix,viewMatrix,modelMatrix;uniform float moto,ora2;out vec3 P,N,L;out vec2 M;vec3 f(vec3 p){
#ifdef SCIARPA
float x=p.x;p.y+=.62*x*x*.16-.02+moto*.010*sin(x*7.+ora2*2.1);p.z+=.030*sin(x*8.5+p.y*3.+ora2*1.7*moto)+.016*sin(x*19.-ora2*2.3*moto)+abs(x)*.05;
#endif
return p;}void main(){L=position;vec3 p=f(position),n=normal;
#ifdef SCIARPA
n=normalize(cross(f(position+vec3(.004,0.,0.))-p,f(position+vec3(0.,.004,0.))-p));
#endif
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;N=mat3(modelMatrix)*n;M=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,l=`precision highp float;in vec3 P,N,L;in vec2 M;out vec4 o;uniform vec3 occhio;uniform sampler2D t;uniform float vivo;${e}
 /* luce da studio leggera: i fari sono lontani, il prodotto si deve leggere */vec3 luceV(vec3 al,vec3 n,vec3 v,float ru,float sp,float ao){float L=max((luce[0]+luce[1]+luce[2]+luce[3])*.25,.18);vec3 k=normalize(v+vec3(0.,.75,0.));vec3 c=fisica(al,n,v,P,ru,sp,ao,.02);float d=max(dot(n,k),0.),r=pow(1.-max(dot(n,v),0.),3.);return c+al*(d*.34+.05)*L*ao+al*r*.20*L+vec3(.012)*pow(max(dot(n,normalize(k+v)),0.),24.)*sp*L;}`,c=(X,ot={},It="")=>{let Mt=new ke({glslVersion:Wn,side:sn,uniforms:{occhio:t.occhio,luce:t.luce,faro:t.faro,cen:t.cen,LV:t.LV,ombre:t.ombre,seme:t.seme,t:{value:o},moto:{value:0},ora2:{value:0},vivo:{value:1},...ot},vertexShader:It+a,fragmentShader:l+X});return Mt.isRawShaderMaterial=!0,Mt.type="RawShaderMaterial",Mt},u=X=>{let ot=new Ve(X);return ot.flipY=!1,ot.minFilter=rn,ot.magFilter=De,ot.anisotropy=8,ot.needsUpdate=!0,ot},h=X=>new Promise(ot=>{let It=new Image;It.onload=()=>ot(It),It.onerror=()=>ot(null),It.src=X}),f=()=>{let X=new Cn,ot=new Cn;return X.visible=!1,X.add(ot),r.add(X),ot.userData={w:X,p:null,az:0,fase:0,k:0,da:0,giu:0,A:1},ot},p=X=>{for(let ot of[...X.children])X.remove(ot),ot.geometry.dispose()},d={maglia:f(),sciarpa:f(),cuscino:f(),bar:f()},v="",m=!1,g=0,M=0,E=!1,w=0,R=1,L=`void main(){vec4 k=texture(t,M);if(k.a<.5)discard;vec3 v=normalize(occhio-P),n=normalize(N);if(!gl_FrontFacing)n=-n;float l0=dot(k.rgb,vec3(.3,.6,.1));vec2 e=vec2(1./1000.,1./1250.)*3.5;float gx=dot(texture(t,M+vec2(e.x,0.)).rgb-texture(t,M-vec2(e.x,0.)).rgb,vec3(.33)),gy=dot(texture(t,M+vec2(0.,e.y)).rgb-texture(t,M-vec2(0.,e.y)).rgb,vec3(.33));
  /* le pieghe della foto diventano rilievo, i bordi delle stampe no */vec2 g=vec2(gx,gy);g*=1.-smoothstep(.03,.12,length(g));vec3 a=normalize(cross(vec3(0.,1.,0.),n)),b=cross(n,a);n=normalize(n-a*g.x*4.5+b*g.y*4.5);
  vec2 q=M*vec2(300.,375.);float f=max(fwidth(q.x),fwidth(q.y)),tr=(.5+.5*cos(q.x*6.283))*(.5+.5*cos(q.y*6.283+3.14*floor(q.x)));vec3 al=pow(k.rgb,vec3(2.2))*mix(1.,.80+.45*tr,1.-smoothstep(.35,1.1,f));al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,1.06);
  o=vec4(min(luceV(al,n,v,.66,.35,1.),vec3(7.)),1.);}`,x=[0,1].map(()=>c(L,{t:{value:o}})),_="";function A(X,ot){let Et=document.createElement("canvas");Et.width=250,Et.height=312;let Ft=Et.getContext("2d",{willReadFrequently:!0});Ft.drawImage(X,0,0,250,312);let Ot=Ft.getImageData(0,0,250,312).data,Xt=(N,Gt)=>N<0||Gt<0||N>=250||Gt>=312?0:Ot[(Gt*250+N)*4+3]/255,ht=[],le=[],kt=[],Ht=[],Jt=(N,Gt)=>{let Pt=0;for(let Ct=-2;Ct<=2;Ct++)for(let st=-2;st<=2;st++)Pt+=Xt(N+Ct,Gt+st);return Pt/25},me=(N,Gt)=>{let Pt=0,Ct=0,st=Math.round(N),Bt=Math.round(Gt);Pt=Jt(st-2,Bt)-Jt(st+2,Bt),Ct=Jt(st,Bt-2)-Jt(st,Bt+2);let bt=Math.hypot(Pt,Ct)||1;Pt/=bt,Ct/=bt;let Lt=(N+.5-Pt*.5)/250,I=(Gt+.5-Ct*.5)/312,b=(N+.5-Pt*6)/250,G=(Gt+.5-Ct*6)/312,rt=ot[0](Lt,I),j=ot[1](1-Lt,I),lt=ht.length/3;return ht.push(rt[0],rt[1],rt[2],-j[0],j[1],-j[2]),le.push(b,G,b,G),kt.push(Pt,-Ct,.35,Pt,-Ct,-.35),[lt,Pt,-Ct]};for(let N=-1;N<312;N++)for(let Gt=-1;Gt<250;Gt++){let Pt=Xt(Gt,N),Ct=Xt(Gt+1,N),st=Xt(Gt+1,N+1),Bt=Xt(Gt,N+1),bt=[],Lt=(I,b)=>(.5-I)/(b-I);Pt>=.5!=Ct>=.5&&bt.push([Gt+Lt(Pt,Ct),N]),Ct>=.5!=st>=.5&&bt.push([Gt+1,N+Lt(Ct,st)]),Bt>=.5!=st>=.5&&bt.push([Gt+Lt(Bt,st),N+1]),Pt>=.5!=Bt>=.5&&bt.push([Gt,N+Lt(Pt,Bt)]);for(let I=0;I+1<bt.length;I+=2){let[b,G,rt]=me(...bt[I]),[j]=me(...bt[I+1]),lt=ht[j*3]-ht[b*3];-(ht[j*3+1]-ht[b*3+1])*G+lt*rt>0?Ht.push(b,j,b+1,j,j+1,b+1):Ht.push(b,b+1,j,j,b+1,j+1)}}let $t=new Ue;$t.setAttribute("position",new oe(new Float32Array(ht),3)),$t.setAttribute("normal",new oe(new Float32Array(kt),3)),$t.setAttribute("uv",new oe(new Float32Array(le),2)),$t.setIndex(Ht);let Qt=new Pe($t,x[0]);return Qt.frustumCulled=!1,Qt}let y=[0,1,2].map(()=>document.createElement("canvas"));function S(X,ot){let It=X.width,Mt=X.height,[Et,Ft,Ot]=y;for(let ht of y)ht.width=It,ht.height=Mt;let Xt=Et.getContext("2d");Xt.drawImage(X,0,0),Xt.save(),Xt.scale(-1,1),Xt.drawImage(ot,-It,0),Xt.restore(),[[X,Ft,1],[ot,Ot,-1]].forEach(([ht,le,kt])=>{let Ht=ht.getContext("2d"),Jt=le.getContext("2d");if(!ht._cucita){ht._cucita=!0,Jt.drawImage(ht,0,0),Jt.globalCompositeOperation="destination-in";for(let[me,$t]of[[5,0],[-5,0],[0,5],[0,-5]])Jt.drawImage(ht,me,$t);Ht.clearRect(0,0,It,Mt),Ht.drawImage(le,0,0),Ht.globalCompositeOperation="destination-over";for(let me of[3,7,14,26,42,64])for(let $t=0;$t<12;$t++)Ht.drawImage(le,Math.cos($t*bn/6)*me,Math.sin($t*bn/6)*me);Ht.globalCompositeOperation="destination-in",Ht.save(),kt<0?(Ht.scale(-1,1),Ht.drawImage(Et,-It,0)):Ht.drawImage(Et,0,0),Ht.restore(),Ht.globalCompositeOperation="source-over"}})}function P(X,ot,It){let Mt=d.maglia;if(S(X,ot),[X,ot].forEach((Et,Ft)=>{let Ot=x[Ft].uniforms.t;Ot.value.image===Et?Ot.value.needsUpdate=!0:(Ot.value!==o&&Ot.value.dispose(),Ot.value=u(Et))}),_!==It){_=It,p(Mt);let Et=i?54:84,Ft=i?68:105,Ot=.64,Xt=.8,ht=[];[X,ot].forEach((le,kt)=>{let Ht=rp(le,Et,Ft),Jt=($t,Qt)=>{let N=$t-.5,Gt=Ht(Math.round($t*Et),Math.round(Qt*Ft)),Pt=1-.22*Math.abs(Qt-.35);return[N*Ot*(1-.045*Gt),(.5-Qt)*Xt,Gt*.108*Pt+.004+.006*Gt*Math.sin(N*26+Qt*5)*Qt]};ht[kt]=($t,Qt)=>{let N=$t*Et,Gt=Qt*Ft,Pt=Math.min(Et-1,Math.floor(N)),Ct=Math.min(Ft-1,Math.floor(Gt)),st=N-Pt,Bt=Gt-Ct,bt=[[0,0],[1,0],[0,1],[1,1]].map(([I,b])=>Jt((Pt+I)/Et,(Ct+b)/Ft)),Lt=[(1-st)*(1-Bt),st*(1-Bt),(1-st)*Bt,st*Bt];return[0,1,2].map(I=>bt.reduce((b,G,rt)=>b+G[I]*Lt[rt],0))};let me=new Pe(Hr(Et,Ft,($t,Qt)=>[Jt($t,Qt),[$t,Qt]]),x[kt]);me.rotation.y=kt?bn:0,me.frustumCulled=!1,Mt.add(me)}),Mt.add(A(X,ht))}for(let Et of x)s.initTexture(Et.uniforms.t.value);w=2}let D=c("void main(){vec4 k=texture(t,M);if(k.a<.45)discard;vec3 v=normalize(occhio-P),n=normalize(N);if(dot(n,v)<0.)n=-n;vec2 q=M*vec2(330.,54.);float f=max(fwidth(q.x),fwidth(q.y)),ma=(.5+.5*cos(q.x*6.283))*(.6+.4*cos(q.y*6.283+3.14*floor(q.x)));vec3 al=pow(k.rgb,vec3(2.2))*mix(1.,.62+.62*ma,1.-smoothstep(.3,1.,f));n=normalize(n+vec3(0.,1.,0.)*(ma-.5)*.18*(1.-smoothstep(.3,1.,f)));o=vec4(min(luceV(al,n,v,.86,.12,1.),vec3(7.)),1.);}",{},`#define SCIARPA
`);{let X=new Pe(Hr(i?90:150,8,(ot,It)=>[[(ot-.5)*1.38,(.5-It)*.212,0],[ot,It]]),D);X.frustumCulled=!1,d.sciarpa.add(X)}let C={};async function O(X){C[X]||=u(await h(`negozio/sciarpa-${X}.webp`)),D.uniforms.t.value=C[X],w=30}let k=c("void main(){vec3 v=normalize(occhio-P),n=normalize(N);if(dot(n,v)<0.)n=-n;vec3 a=abs(normalize(L/vec3(.20,.052,.155)));vec2 u;if(a.y>a.x&&a.y>a.z)u=L.y>0.?vec2(L.x/.394+.5,(.5+L.z/.304)*.6):vec2(.9,.1);else if(a.z>a.x)u=vec2((L.z>0.?L.x:-L.x)/.394+.5,.6+.2*(.5-L.y/.106));else u=vec2((L.x>0.?-L.z:L.z)/.304+.5,.8+.2*(.5-L.y/.106));u=clamp(u,vec2(.004),vec2(.996));vec3 al=pow(texture(t,u).rgb,vec3(2.2));vec2 q=L.xz*900.+L.yy*900.;float f=max(fwidth(q.x),fwidth(q.y));al*=mix(1.,.86+.28*step(.5,fract(q.x*.5))*step(.5,fract(q.y*.5)),1.-smoothstep(.4,1.2,f));o=vec4(min(luceV(al,n,v,.7,.3,1.),vec3(7.)),1.);}");{let X=[],It=Et=>Math.sign(Et)*Math.pow(Math.abs(Et),.34),Mt=new Pe(Hr(78,52,(Et,Ft)=>{let Ot=Et*2*bn,Xt=(Ft-.5)*bn,ht=It(Math.cos(Xt)),le=ht*It(Math.cos(Ot)),kt=-ht*It(Math.sin(Ot)),Ht=-It(Math.sin(Xt));return[[le*.195,Ht*(.049+.007*(1-le*le)*(1-kt*kt)),kt*.15],[Et,Ft]]}),k);Mt.frustumCulled=!1,d.cuscino.add(Mt)}let F=null;async function Z(){F||(F=u(await h("negozio/cuscino-3d.webp")),k.uniforms.t.value=F),w=30}let H=.06,K=c(`uniform vec3 su;void main(){vec3 v=normalize(occhio-P),n=normalize(N);if(dot(n,v)<0.)n=-n;float ao=1.;if(n.y>.5){ao-=.72*su.x*(1.-smoothstep(.030,.066,length(L.xz-vec2(su.z,0.))));ao-=.66*su.y*(1.-smoothstep(.0,.045,length(max(abs(L.xz-vec2(${H},0.))-vec2(.040,.012),0.))));}float g=ns(L.xz*900.)*.5+ns(L.xz*2100.)*.5;o=vec4(min(luceV(vec3(.010,.020,.075)*(.9+.2*g),normalize(n+(g-.5)*.05),v,.42,1.1,ao),vec3(7.)),1.);}`,{su:{value:{x:1,y:0,z:0}}});{let X=[],ot=[],It=[],Mt=[],Et=(kt,Ht,Jt,me,$t=0,Qt=[1,1,1])=>{let N=kt.attributes.position,Gt=kt.attributes.normal,Pt=X.length/3,Ct=Math.cos($t),st=Math.sin($t);for(let Bt=0;Bt<N.count;Bt++){let bt=N.getX(Bt)*Qt[0],Lt=N.getY(Bt)*Qt[1],I=N.getZ(Bt)*Qt[2],b=Gt.getX(Bt),G=Gt.getY(Bt),rt=Gt.getZ(Bt);X.push(bt+Ht,Ct*Lt-st*I+Jt,st*Lt+Ct*I+me),ot.push(b,Ct*G-st*rt,st*G+Ct*rt),It.push(0,0)}Mt.push(...Array.from(kt.index.array,Bt=>Bt+Pt))},Ft=kt=>{let Ht=[];for(let Qt=0;Qt<64;Qt++){let N=Qt/64*2*bn,Gt=Math.cos(N),Pt=Math.sin(N);Ht.push([Math.sign(Gt)*.092+Gt*(.034-kt),Math.sign(Pt)*.022+Pt*(.034-kt)])}return Ht},Ot=(kt,Ht,Jt,me,$t)=>{let Qt=X.length/3;for(let[N,Gt]of[[kt,Ht],[Jt,me]])N.forEach(([Pt,Ct],st)=>{X.push(Pt,Gt,Ct);let Bt=st/64*2*bn;ot.push(...$t?[Math.cos(Bt)*$t,0,Math.sin(Bt)*$t]:[0,1,0]),It.push(0,0)});for(let N=0;N<64;N++){let Gt=(N+1)%64;Mt.push(Qt+N,Qt+Gt,Qt+64+N,Qt+Gt,Qt+64+Gt,Qt+64+N)}},Xt=Ft(0),ht=Ft(.006);Ot(Xt,-.016,Xt,.012,1),Ot(Xt,.012,ht,.012,0),Ot(ht,.012,ht,0,-1);{let kt=X.length/3;X.push(0,0,0),ot.push(0,1,0),It.push(0,0),ht.forEach(([Ht,Jt])=>{X.push(Ht,0,Jt),ot.push(0,1,0),It.push(0,0)});for(let Ht=0;Ht<64;Ht++)Mt.push(kt,kt+1+Ht,kt+1+(Ht+1)%64)}Et(new To(.0405,.0028,8,48),0,.001,0,bn/2);for(let kt of[-.062,.062]){let Ht=(Jt,me,$t,Qt,N,Gt)=>{let Pt=X.length/3,Ct=[];for(let[st,Bt]of[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){let bt=[Jt/2,me/2,$t/2],Lt=(st+1)%3,I=(st+2)%3,b=[0,0,0];b[st]=Bt;let G=X.length/3;for(let[rt,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let lt=[Qt,N,Gt];lt[st]+=Bt*bt[st],lt[Lt]+=rt*bt[Lt],lt[I]+=j*bt[I],X.push(...lt),ot.push(...b),It.push(0,0)}Mt.push(G,G+1,G+2,G,G+2,G+3)}};Ht(.016,.03,.004,kt,-.03,.022),Ht(.016,.03,.004,kt,-.03,-.022)}let le=new Pe(op(X,ot,It,Mt),K);le.frustumCulled=!1,d.bar.add(le)}let it=c("uniform vec3 dx;void main(){vec4 k=texture(t,M);if(k.a<.4)discard;vec3 v=normalize(occhio-P),n=normalize(N);if(dot(n,v)<0.)n=-n;float L_=max((luce[0]+luce[1]+luce[2]+luce[3])*.25,.3);vec3 al=pow(k.rgb,vec3(2.2));bool sc=L.y>.1235;al=pow(al,vec3(1.22,1.28,1.05));float bo=pow(1.-max(dot(n,v),0.),2.2);vec3 c=al*(sc?.50:mix(.40,.15,bo))*L_;if(!sc){/* la luce attraversa la birra */float b=pow(max(dot(n,v),0.),1.6);c+=al*vec3(1.,.70,.22)*b*.10*L_;}c+=fisica(sc?al*.35:vec3(0.),n,v,P,sc?.7:.10,sc?.1:.85,1.,.0)*.8;o=vec4(min(c,vec3(7.)),1.);}"),dt=c("void main(){vec4 k=texture(t,M);if(k.a<.5)discard;vec3 v=normalize(occhio-P),n=normalize(N);if(dot(n,v)<0.)n=-n;o=vec4(min(luceV(pow(k.rgb,vec3(2.2))*1.05,n,v,.6,.35,1.),vec3(7.)),1.);}"),At=null,J=null,mt=null,ut=[1,0];async function Rt(X,ot){ut=[X,ot],await(mt||=(async()=>{let[Mt,Et]=await Promise.all([h("negozio/birra.webp"),h("negozio/crescentina.webp")]);it.uniforms.t.value=u(Mt);let Ft=.128,Ot=.0325,Xt=.0465,ht=Pt=>.945+(.083-.945)*Pt,le=Pt=>.036+(.07-.036)*Pt,kt=Pt=>.315+(.492-.315)*Pt,Ht=new Cn,Jt=Hr(64,20,(Pt,Ct)=>{let st=(Pt-.5)*2*bn,Bt=Ot+(Xt-Ot)*Ct,bt=Math.sin(st),Lt=Math.cos(st);return[[bt*Bt,Ct*Ft,Lt*Bt],[.5+bt*kt(Ct)*.985,Math.min(.99,ht(Ct)+Math.max(0,Lt)*le(Ct)*.93)]]}),me=Hr(48,10,(Pt,Ct)=>{let st=Pt*2*bn,Bt=Math.sin(st)*Ct,bt=Math.cos(st)*Ct;return[[Bt*Xt*.985,Ft-.002+.004*(1-Ct*Ct),bt*Xt*.985],[.5+Bt*.478,.083+bt*.066]]});for(let Pt of[Jt,me]){let Ct=new Pe(Pt,it);Ct.frustumCulled=!1,Ht.add(Ct)}At=Ht,d.bar.add(At);let $t=document.createElement("canvas");$t.width=Et.width,$t.height=Et.height,$t.getContext("2d").drawImage(Et,0,0),dt.uniforms.t.value=u($t);let Qt=rp($t,56,64),N=.118,Gt=.136;J=new Cn;for(let Pt of[1,-1]){let Ct=new Pe(Hr(56,64,(st,Bt)=>[[(st-.5)*N*Pt,(1-Bt)*Gt,Pt*Qt(Math.round(st*56),Math.round(Bt*64))*.034],[st,Bt]]),dt);Ct.frustumCulled=!1,J.add(Ct)}J.rotation.x=-.1,d.bar.add(J)})()),[X,ot]=ut,At.visible=!!X||!ot,J.visible=!!ot;let It=At.visible&&J.visible;At.position.set(It?-.056:0,.001,0),J.position.set(It?H:0,.002,0),K.uniforms.su.value={x:At.visible?1:0,y:J.visible?1:0,z:At.position.x},w=20}return{scalda(X){r.visible=X;for(let ot in d)d[ot].userData.w.visible=X},maglia:P,sciarpa:O,cuscino:Z,bar:Rt,get chi(){return v},get dietro(){return Math.abs(Math.round(M/bn))%2===1},metti(X,ot,It,Mt=1,Et=null){let Ft=d[X].userData;if(v!==X||!m){if(m&&v?1:0){let Xt=d[v].userData;Xt.fase=2,Xt.k=0,Xt.giu=0}if(R=0,v=X,X!=="maglia"&&(g=M=0),Ft.fase=1,Ft.k=0,Ft.da=1,Ft.fin=null,Et){let Xt=new On().setFromEuler(new Qn(Et.b,Et.y,0,"YXZ")).invert();Ft.fin={r:ot.clone().sub(Et.p).applyQuaternion(Xt),q:Xt.multiply(new On().setFromEuler(new Qn(0,It,0)))}}}Ft.p=ot.clone(),Ft.az=It,Ft.A=Mt,Ft.w.visible=!0,w=40},mostra(X,ot){if(ot){if(!X&&m&&v){let It=d[v].userData;It.fase=2,It.k=0,It.giu=1}m=X}r.visible=ot?!0:X,w=Math.max(w,2)},via(){m=!1;for(let X in d){let ot=d[X].userData;ot.fase=0,ot.w.visible=!1}r.visible=!1},verso(X){let ot=X?1:0;Math.abs(Math.round(M/bn))%2!==ot&&(M+=bn),w=40},ruota(){M+=bn,w=40},gira(X){return!m||v==="bar"||v==="sciarpa"?!1:(E=!0,M+=X,g+=X,w=40,!0)},lascia(){E&&v==="maglia"&&(M=Math.round(M/bn)*bn),E=!1},ciclo(X,ot,It){if(!r.visible)return!1;let Mt=!1,Et=!1;for(let Xt in d){let ht=d[Xt].userData;if(!ht.p||!ht.w.visible)continue;Mt=!0;let le=0,kt=0;if(ht.fase===1){ht.k=Math.min(1,ht.k+X/(ht.fin?1.12:.72));let Ht=1-(1-Math.min(1,ht.k*1.45))**3;if(le=ht.da*ht.A*(1-Ht),kt=ht.da&&Xt==="bar"?.26*(1-Ht):0,Et=!0,ht.k>=1&&(ht.fase=3),ht.fin&&ht.k<1){let Jt=ht.w;Jt.position.copy(ht.fin.r),Jt.position.x+=le*.9,Jt.position.applyQuaternion(It.quaternion).add(It.position),Jt.quaternion.copy(It.quaternion).multiply(ht.fin.q);continue}}else if(ht.fase===2){ht.k=Math.min(1,ht.k+X/(ht.giu?.5:.46));let Ht=ht.k*ht.k*(1.6-.6*ht.k);if(le=ht.giu?0:-ht.A*Ht,kt=ht.giu?-1.15*Ht:0,Et=!0,ht.k>=1){ht.fase=0,ht.w.visible=!1;continue}}ht.w.position.set(ht.p.x+Math.cos(ht.az)*le,ht.p.y+kt,ht.p.z-Math.sin(ht.az)*le),ht.w.quaternion.setFromEuler(new Qn(0,ht.az,0))}if(!Mt)return r.visible=!1,!0;R+=(1-R)*(1-Math.exp(-X*4.2)),R>.9985&&(R=1);let Ft=g;g+=(M-g)*(1-Math.exp(-X*5.5)),Math.abs(M-g)<8e-4&&(g=M),D.uniforms.moto.value=v==="sciarpa"?1-R:D.uniforms.moto.value,D.uniforms.ora2.value=ot/1e3%600,v==="maglia"&&d.maglia.rotation.set(0,g+(1-R)*.75,0),v==="cuscino"&&(d.cuscino.rotation.order="XYZ",d.cuscino.rotation.set(.6,g-.42+(1-R)*1.4,0));let Ot=R<1||Ft!==g||w>0||Et;return w>0&&w--,Ot}}}var Wo=`uniform float luce[5];uniform vec3 faro[4],cen;uniform mat4 LV[4];uniform highp sampler2DShadow ombre;uniform vec2 seme;
float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*13.7);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec2 campo(vec3 X){vec2 q=X.xz-cen.xz;return vec2(q.x*.99409-q.y*.10858,q.x*.10858+q.y*.99409);}
vec3 mondo(vec3 l){return vec3(cen.x+l.x*.99409+l.z*.10858,l.y,cen.z-l.x*.10858+l.z*.99409);}
float anl(vec3 X){vec2 p=campo(X);return length(vec2(p.x,max(abs(p.y)-42.,0.)));}
/* 1 = arriva la luce della torre i. Il campione si sposta a ogni fotogramma: da fermi l'ombra diventa morbida */
float arriva(int i,vec3 X){vec4 c=LV[i]*vec4(X,1.);if(c.w<=0.)return 1.;vec3 p=c.xyz/c.w;if(abs(p.x)>.985||abs(p.y)>.985)return 1.;vec2 o=vec2(float(i&1),float(i>>1))*.5;float r=hs(gl_FragCoord.xy+seme*61.)*6.2832,m=sqrt(hs(gl_FragCoord.yx+seme*37.));vec2 j=vec2(cos(r),sin(r))*m*1.6/4096.;return texture(ombre,vec3(p.xy*.25+.25+o+j,p.z*.5+.5));}
vec3 ambiente(vec3 r,float cop,float L){float y=r.y;vec3 c=y>0.?mix(vec3(.045,.050,.062),vec3(.010,.013,.022),smoothstep(0.,.5,y)):mix(vec3(.050,.072,.036),vec3(.040,.036,.034),smoothstep(0.,-.4,y));if(cop>.01&&y>0.)c=mix(c,vec3(.150,.142,.115),cop*smoothstep(.12,.45,y));return c*(.10+.90*L);}
vec3 fisica(vec3 al,vec3 n,vec3 v,vec3 X,float ru,float sp,float ao,float alza){vec2 l0=campo(X);float d0=length(vec2(l0.x,max(abs(l0.y)-42.,0.))),cop=smoothstep(2.,-6.,l0.x)*(1.-smoothstep(62.,74.,abs(l0.y)))*smoothstep(49.,56.,d0)*step(X.y,22.),L=(luce[0]+luce[1]+luce[2]+luce[3])*.25;
 vec3 c=al*mix(vec3(.105,.110,.125),vec3(.150,.150,.140),cop)*(.55+.45*n.y)*ao*(.07+.93*mix(L,luce[4],cop*.6))+al*vec3(.0045,.0065,.0125)*(.6+.4*n.y)*ao;c+=al*vec3(.050,.075,.030)*max(dot(n,normalize(vec3(cen.x,-6.,cen.z)-X)),0.)*ao*L;
 float nv=max(dot(n,v),0.),fr=.04+.60*pow(1.-nv,5.),a2=ru*ru*ru*ru;vec3 sc=vec3(0.);
 for(int i=0;i<4;i++){if(luce[i]<.004)continue;vec3 l=faro[i]-X;float d2=dot(l,l);l/=sqrt(d2);float nl=dot(n,l);if(nl<=0.)continue;float om=luce[i]*(6500./(d2+3600.))*arriva(i,X+n*alza+l*alza);if(om<.0005)continue;vec3 h=normalize(l+v);float nh=max(dot(n,h),0.),D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)),fh=.04+.96*pow(1.-max(dot(h,v),0.),5.);c+=al*nl*om*.62*mix(ao,1.,.45)*vec3(1.,.985,.955);sc+=vec3(1.,.985,.95)*D*fh*nl*om*.62*mix(ao,1.,.3);}
 float k=smoothstep(8.,-8.,l0.x)*(1.-smoothstep(62.,80.,abs(l0.y)))*luce[4];if(k>.004){float vv=clamp(l0.y,-42.,42.);vec2 b=normalize(vec2(l0.x,l0.y-vv))*50.5;vec3 q=mondo(vec3(b.x,23.6,b.y+vv))-X,r=reflect(-v,n),as=normalize(vec3(-b.y*.99409+b.x*.10858,0.,b.y*.10858+b.x*.99409));vec3 q2=q+as*clamp(dot(r,as)/max(length(r-as*dot(r,as)),.05)*length(q),-34.,34.);float d2=dot(q,q);vec3 l=normalize(q),l2=normalize(q2);float w=k*(520./(d2+260.));c+=al*max(dot(n,l),0.)*w*.60*mix(ao,1.,.35);vec3 h=normalize(l2+v);float nh=max(dot(n,h),0.),D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)),pu=.45+.55*smoothstep(.55,.95,cos(dot(X+q2,as)*2.6));sc+=vec3(1.,.985,.95)*D*(.04+.96*pow(1.-max(dot(h,v),0.),5.))*max(dot(n,l2),0.)*w*.42*mix(ao,1.,.3)*pu;}
 return c+min(sc,vec3(4.))*sp+ambiente(reflect(-v,n),cop,L)*fr*sp*ao*1.6;}
`,f1=()=>{let n=new Ue;return n.setAttribute("position",new oe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),n};function lp(n,t){let e=new Pr(-1,1,1,-1,0,1),i=new $s,s=new Pe(f1());s.frustumCulled=!1,i.add(s);let r="in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",o=(_,A,y={})=>{let S=new ke({glslVersion:Wn,uniforms:A,vertexShader:r,fragmentShader:"precision highp float;in vec2 u;out vec4 o;"+_,depthTest:!1,depthWrite:!1,blending:Ji,...y});return S.isRawShaderMaterial=!0,S.type="RawShaderMaterial",S},a=(_,A,y={})=>new _n(_,A,{type:Vn,format:Hn,minFilter:De,magFilter:De,depthBuffer:!1,generateMipmaps:!1,...y}),l=0,c=0,u=null,h=null,f=null,p=[],d=5,v=o("uniform sampler2D t;uniform vec2 p,k;uniform float primo;void main(){vec2 v=u*k;vec3 c=vec3(0.);if(primo>.5){/* un punto isolato molto forte non deve far lampeggiare tutto */float w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 q=min(texture(t,min(v+p*1.35*vec2(x,y),k)).rgb,vec3(5.));float l=max(q.r,max(q.g,q.b)),g=(2.-abs(float(x)))*(2.-abs(float(y)))/(1.+l*.55);c+=q*smoothstep(.9,2.4,l)*g;w+=g;}c/=w;}else{c=texture(t,v).rgb*4.;c+=texture(t,min(v+p*vec2(1,1),k)).rgb+texture(t,min(v+p*vec2(-1,1),k)).rgb+texture(t,min(v+p*vec2(1,-1),k)).rgb+texture(t,min(v+p*vec2(-1,-1),k)).rgb;c*=.125;}o=vec4(c,1.);}",{t:{value:null},p:{value:new re},k:{value:new re(1,1)},primo:{value:0}}),m=o("uniform sampler2D t,b;uniform vec2 p;uniform float g;void main(){vec3 c=texture(t,u+p*vec2(1,0)).rgb+texture(t,u-p*vec2(1,0)).rgb+texture(t,u+p*vec2(0,1)).rgb+texture(t,u-p*vec2(0,1)).rgb;c+=2.*(texture(t,u+p*.5).rgb+texture(t,u-p*.5).rgb+texture(t,u+p*vec2(.5,-.5)).rgb+texture(t,u+p*vec2(-.5,.5)).rgb);o=vec4(c/12.*g+texture(b,u).rgb,1.);}",{t:{value:null},b:{value:null},p:{value:new re},g:{value:1}}),g=o(`uniform sampler2D t,b;uniform vec2 k,px;uniform float es,al,nit;void main(){vec2 v=u*k;vec3 c=texture(t,v).rgb;if(nit>.001){vec3 m=(texture(t,min(v+vec2(px.x,0.),k)).rgb+texture(t,max(v-vec2(px.x,0.),vec2(0.))).rgb+texture(t,min(v+vec2(0.,px.y),k)).rgb+texture(t,max(v-vec2(0.,px.y),vec2(0.))).rgb)*.25;c=max(c+(c-m)*nit*(1.-smoothstep(.8,2.,max(c.r,max(c.g,c.b)))),c*.6);}
  c+=texture(b,u).rgb*.055;c*=es;vec2 z=u-.5;c*=1.-dot(z,z)*.42;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.94);c=mix(c,c*vec3(.955,1.,1.045),(1.-smoothstep(0.,.22,l))*.8);o=vec4(pow(c,vec3(1./2.2)),al);}`,{t:{value:null},b:{value:null},k:{value:new re(1,1)},px:{value:new re},es:{value:1},al:{value:1},nit:{value:0}},{transparent:!0,blending:Ro,blendEquation:Ei,blendSrc:Fr,blendDst:Or}),M=o("uniform sampler2D t;uniform float al;void main(){o=vec4(texture(t,u).rgb,al);}",{t:{value:null},al:{value:.2}},{transparent:!0,blending:Ro,blendEquation:Ei,blendSrc:Fr,blendDst:Or}),E=null,w=!1,R=o("uniform sampler2D t;uniform float s;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*13.7);}void main(){vec3 c=texture(t,u).rgb;float g=h(gl_FragCoord.xy+s*91.)+h(gl_FragCoord.yx*1.3+s*53.)-1.;float l=dot(c,vec3(.3,.6,.1));o=vec4(c+g*.017*(1.-abs(l*2.-1.)*.6),1.);}",{t:{value:null},s:{value:0}}),L=(_,A,y)=>{s.material=_,n.setRenderTarget(A),y&&n.setViewport(y),n.render(i,e)};return{misura(_,A){if(_=Math.max(2,Math.floor(_)),A=Math.max(2,Math.floor(A)),_===l&&A===c)return;l=_,c=A,u?.dispose(),h?.dispose(),p.forEach(P=>P.forEach(D=>D.dispose())),u=a(l,c,{depthBuffer:!0,samples:4}),h=a(l,c),E?.dispose(),E=a(l>>1,c>>1),w=!1,f?.dispose(),f=a(Math.min(l,1e3),Math.min(c,1160)),p=[];let y=l,S=c;for(let P=0;P<d;P++)y=Math.max(2,y>>1),S=Math.max(2,S>>1),p.push([a(y,S),P<d-1?a(y,S):null].filter(Boolean))},get W(){return l},get H(){return c},get finale(){return h},scatta(_,A,{q:y=1,n:S=1,esp:P=1,w:D=l,h:C=c,altrove:O=!1}={}){let k=Math.max(2,Math.floor(D*y)),F=Math.max(2,Math.floor(C*y));u.viewport.set(0,0,k,F),u.scissor.set(0,0,k,F),u.scissorTest=!0,n.setRenderTarget(u),n.clear(),n.render(_,A);let Z=k/l,H=F/c;if(O||S<9||S%4===0){v.uniforms.primo.value=1,v.uniforms.t.value=u.texture,v.uniforms.k.value.set(Z-.5/l,H-.5/c),v.uniforms.p.value.set(1/l,1/c),L(v,p[0][0]),v.uniforms.primo.value=0,v.uniforms.k.value.set(1,1);for(let dt=1;dt<d;dt++){let At=p[dt-1][0];v.uniforms.t.value=At.texture,v.uniforms.p.value.set(1/At.width,1/At.height),L(v,p[dt][0])}let it=p[d-1][0];for(let dt=d-2;dt>=0;dt--)m.uniforms.t.value=it.texture,m.uniforms.b.value=p[dt][0].texture,m.uniforms.p.value.set(1/it.width,1/it.height),m.uniforms.g.value=1.05,L(m,p[dt][1]),it=p[dt][1];O||(M.uniforms.t.value=p[0][1].texture,M.uniforms.al.value=w&&S>1?.25:1,w=!0,L(M,E))}let K=g.uniforms;K.t.value=u.texture,K.b.value=(O?p[0][1]:E).texture,K.k.value.set(Z-.5/l,H-.5/c),K.px.value.set(1/l,1/c),K.es.value=P,K.al.value=1/S,K.nit.value=y<.98?.55*(1-y)+.12:.14,L(g,O?f:h)},mostra(_,A){R.uniforms.t.value=(A?f:h).texture,R.uniforms.s.value=_,s.material=R,n.setRenderTarget(null),A&&n.setViewport(...A),n.render(i,e)}}}function cp(n,t,e,i,s,r){let o=s?2048:4096,a=new _n(o,o,{depthBuffer:!0});a.depthTexture=new hi(o,o,Gn),a.depthTexture.compareFunction=Oo,a.depthTexture.minFilter=a.depthTexture.magFilter=De;let l=[];r(!0);let c=o/2;return a.scissorTest=!0,e.forEach((u,h)=>{let f=new tn(88,1,16,330);f.position.copy(u),f.lookAt(i.x+(u.x-i.x)*.1,2,i.z+(u.z-i.z)*.1),f.updateMatrixWorld(!0),f.updateProjectionMatrix(),a.viewport.set((h&1)*c,(h>>1)*c,c,c),a.scissor.copy(a.viewport),n.setRenderTarget(a),n.clear(),n.render(t,f),l.push(new Ae().multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse))}),r(!1),n.setRenderTarget(null),{tex:a.depthTexture,LV:l}}var mp={},Tn=(n,t)=>(mp[n]||=[]).push(t),_e=(n,...t)=>(mp[n]||[]).forEach(e=>e(...t)),Y=n=>document.getElementById(n),wh=document.body,Ui=Math.PI,Bi=n=>n*Ui/180,Fe=(n,t=0,e=1)=>n<t?t:n>e?e:n,gi=(n,t,e)=>n+(t-n)*e,d1=(n,t,e)=>(e=Fe((e-n)/(t-n)),e*e*(3-2*e)),pn=matchMedia("(max-width:800px)").matches,_i=matchMedia("(prefers-reduced-motion:reduce)").matches,Ce=(n,t,e)=>new W(n,t,e),wn=new sc({canvas:Y("scena"),antialias:!1,alpha:!1,powerPreference:"high-performance"});wn.outputColorSpace=Ys;wn.autoClear=!1;wn.setPixelRatio(1);wn.setClearColor(0,1);wn.setOpaqueSort((n,t)=>n.renderOrder-t.renderOrder||n.z-t.z);var ni=new $s,Wt=new tn(60,1,.2,9e3);Wt.rotation.order="YXZ";var on=lp(wn,pn),qo=(n,t)=>fetch("dati/"+n).then(e=>{if(!e.ok)throw Error(n);return e.arrayBuffer()}).then(e=>new t(e)),$r=(()=>{let n=document.createElement("canvas");return n.width=n.height=1,new Ve(n)})();$r.needsUpdate=!0;var at={occhio:{value:Ce(0,0,0)},luce:{value:[0,0,0,0,0]},faro:{value:[Ce(0,0,0),Ce(0,0,0),Ce(0,0,0),Ce(0,0,0)]},cen:{value:Ce(0,0,0)},LV:{value:[0,1,2,3].map(()=>new Ae)},ombre:{value:null},seme:{value:{x:0,y:0}},sel:{value:{x:-9,y:-9}},sop:{value:-9},ora:{value:0},scelta:{value:0},zs:{value:-9},zat:{value:-9},erba:{value:$r},pa:{value:$r},pb:{value:$r},su:{value:0},onda:{value:{x:0,y:0,z:0,w:0}},acc:{value:new Float32Array(44)},vento:{value:0},tetto:{value:0}},p1=`precision highp float;in vec3 P,C,N,Q;in vec2 A;out vec4 o;uniform vec3 occhio;uniform vec4 onda;uniform float tetto;uniform float sop,ora,scelta;uniform vec2 sel;uniform float zs,zat;uniform sampler2D erba;${Wo}
vec3 v,dx,dy;
float riga(float d,float f){return 1.-smoothstep(.06-f*.5,.06+f*.75+.004,abs(d));}
float seg(float d,float l,float m,float f){return riga(d,f)*step(abs(l),m+.06);}
vec3 prato(vec3 P){vec2 q=P.xz-cen.xz;float ca=.99409,sa=.10858;vec2 p=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca);float f=max(length(dx.xz),length(dy.xz)),fa=min(f,.5);
 float st=1.-smoothstep(-.03,.03,sin((p.y+52.)*3.14159/5.2)/ (1.+f*3.));bool dentro=abs(p.x)<37.&&abs(p.y)<55.;vec3 c=dentro?mix(vec3(.262,.388,.150),vec3(.350,.490,.205),st):vec3(.335,.462,.215);
 vec2 gx=vec2(dot(dx.xz,vec2(ca,-sa)),dot(dx.xz,vec2(sa,ca))),gy=vec2(dot(dy.xz,vec2(ca,-sa)),dot(dy.xz,vec2(sa,ca)));mat2 m2=mat2(.8,.6,-.6,.8);
 float e1=textureGrad(erba,p/1.2,gx/1.2,gy/1.2).r*2.,e2=textureGrad(erba,m2*p/3.9,m2*gx/3.9,m2*gy/3.9).r*2.,e3=textureGrad(erba,p/13.7,gx/13.7,gy/13.7).r*2.,g1=ns(p*.55),g2=ns(p*2.6),g3=e1*.5;
 c*=mix(1.,e1,.95)*mix(1.,e2,.42)*mix(1.,e3,.30)*(.90+.12*g1+.09*g2);c.r*=1.+.10*(g2-.5)+.12*(e2-1.);
 if(dentro){vec2 a=abs(p);float L=0.;L=max(L,seg(a.x-34.,a.y,52.,fa));L=max(L,seg(a.y-52.,a.x,34.,fa));L=max(L,seg(p.y,a.x,34.,fa));float r=length(p);L=max(L,riga(r-9.15,fa));L=max(L,1.-smoothstep(.2,.22+fa,r));
  L=max(L,seg(a.x-20.16,a.y-43.75,8.25,fa));L=max(L,seg(a.y-35.5,a.x,20.16,fa));L=max(L,seg(a.x-9.16,a.y-49.25,2.75,fa));L=max(L,seg(a.y-46.5,a.x,9.16,fa));vec2 d=vec2(p.x,a.y-41.);L=max(L,riga(length(d)-9.15,fa)*step(a.y,35.5));L=max(L,1.-smoothstep(.16,.18+fa,length(d)));L=max(L,riga(length(a-vec2(34.,52.))-1.,fa)*step(a.x,34.)*step(a.y,52.));
  vec2 bo=vec2(p.x,abs(p.y)-50.6);float us=exp(-dot(bo*vec2(.36,.62),bo*vec2(.36,.62)))+.5*exp(-dot(p-vec2(0.,sign(p.y)*41.),p-vec2(0.,sign(p.y)*41.))*1.6);c=mix(c,vec3(.33,.315,.17)*(.6+.8*g3),us*.42*smoothstep(.25,.75,g2*.6+g1*.5));float k=.06/max(.06,fa*.6);c=mix(c,vec3(.86,.90,.84)*(.86+.2*g3),L*k*.95);}float o=1.;{vec2 q1=abs(p-vec2(-43.4,sign(p.y)*14.))-vec2(1.95,8.9);float d1=length(max(q1,0.));o*=1.-.45*exp(-d1*1.4);vec2 q2=abs(p-vec2(-45.,0.))-vec2(3.5,1.55);o*=1.-.45*exp(-length(max(q2,0.))*1.4);o*=1.-.38*exp(-abs(p.x-40.3)*3.)*step(abs(p.y),47.);o*=1.-.38*exp(-abs(abs(p.y)-57.1)*3.)*step(abs(p.x),34.);}float bd=length(max(abs(p)-vec2(0.,42.),0.));o*=mix(.62,1.,smoothstep(0.,1.6,48.9-length(vec2(p.x,max(abs(p.y)-42.,0.)))));return c*o;}
const vec3 ROS=vec3(.335,.014,.024),ROSS=vec3(.50,.052,.050),BLE=vec3(.008,.026,.088),BLES=vec3(.022,.064,.165);
float mat3p(vec3 X,vec3 n,float k){vec3 w=abs(n);w/=w.x+w.y+w.z;vec3 dX=dFdx(X)*k,dY=dFdy(X)*k,q=X*k;return textureGrad(erba,q.xz,dX.xz,dY.xz).g*w.y+textureGrad(erba,q.xy,dX.xy,dY.xy).g*w.z+textureGrad(erba,q.zy,dX.zy,dY.zy).g*w.x;}
vec3 interno(vec3 nn){vec2 l=campo(P);float d=length(vec2(l.x,max(abs(l.y)-42.,0.))),lon_=distance(P,occhio),f=length(dx)+length(dy),cop=smoothstep(2.,-6.,l.x)*(1.-smoothstep(60.,72.,abs(l.y)))*smoothstep(53.,60.,d),fila=(d-49.42)/.7675;
 if(A.x>-.5){vec3 n=length(N)>1e-6?normalize(N):nn;if(dot(n,v)<0.)n=-n;float va=hs(vec2(A.x,7.)),vb=hs(vec2(A.x,31.));bool ro=C.r>C.b;/* le file basse e scoperte sono scolorite dal sole */float so=clamp((1.02-fila/27.)*.80+(vb-.5)*.24,0.,1.)*(1.-cop*.94);vec3 al=ro?mix(ROS,ROSS,so):mix(BLE,BLES,so*.8);al*=.88+.24*va;
  float m1=lon_<60.?mat3p(P+vec3(va*9.),n,.9):.5,m2=lon_<16.?mat3p(P+vec3(vb*5.),n,3.7):.5;al*=1.+(m1-.5)*.34*(1.-smoothstep(20.,60.,lon_));
  /* polvere nell'incavo e sul bordo */float inc=smoothstep(.10,.02,abs(Q.y-.41))*smoothstep(.02,.17,Q.z)*step(Q.z,.215);al=mix(al,al*.72+vec3(.05,.045,.04),inc*.40*smoothstep(.42,.62,m1)+.05);
  bool re=Q.z>.262&&Q.y<.76;float ao=re?mix(.34,1.15,smoothstep(.06,.62,Q.y)):mix(.50,1.,smoothstep(.30,.41,Q.y))*(1.-.42*inc);ao*=1.-.38*smoothstep(.188,.236,abs(Q.x))*(1.-smoothstep(.55,.80,Q.y));if(!re&&Q.y<.5)ao*=mix(1.,.80,smoothstep(.0,.2,Q.z));
  float ru=clamp(.33+(m2-.5)*.16+(m1-.5)*.12+so*.15+(va-.5)*.07,.22,.70);return fisica(al,n,v,P,mix(ru,.62,smoothstep(12.,55.,lon_)),mix(1.,.55,so)*mix(1.,.30,smoothstep(18.,70.,lon_)),ao,.34);}
 bool sca=distance(C,vec3(.52))<.012,rin=distance(C,vec3(.718,.733,.749))<.015;
 if(rin)return fisica(vec3(.42,.435,.44),nn,v,P,.42,1.6,.9,.12);
 float t1=mat3p(P,nn,.42),t2=mat3p(P.zyx+3.7,nn.zyx,.13),t3=lon_<14.?mat3p(P+1.3,nn,1.9):.5;float g=clamp(1.+(t1-.5)*1.15+(t2-.5)*1.5+(t3-.5)*.7,.25,1.7);vec3 al=(sca?vec3(.40,.405,.39):mix(vec3(.300,.292,.272),vec3(.088,.080,.072),cop*.90))*g;
 float ao=1.;vec3 rad=normalize(mondo(vec3(l.x,0.,l.y-clamp(l.y,-42.,42.)))-mondo(vec3(0.)));float k0=fract(fila+.52);bool par=!sca&&abs(nn.y)<.4&&(abs(dot(nn,rad))<.6||(k0>.16&&k0<.86&&d>57.&&d<64.));if(par){al=vec3(.330,.335,.330)*g;ao=.9;}else if(!sca&&d>48.9&&d<80.6){float k=k0,liscio=smoothstep(.25,.7,fwidth(fila));float a=nn.y>.5?mix(1.,.30,smoothstep(.10,.42,k))*mix(1.,.75,smoothstep(.9,1.,k)):.42;ao=mix(a,.50,liscio);}if(sca&&nn.y<.5)ao=.55;
 return fisica(al,nn,v,P,.62-.2*smoothstep(.4,.7,1.-t2),.55,ao,.20);}
vec3 colore(vec3 c){return pow(max(c,0.),vec3(2.2));}
bool e_(vec3 k){return distance(C,k)<.018;}
void main(){float r0=length(P.xz-cen.xz);if(r0>133.5)discard;v=normalize(occhio-P);dx=dFdx(P);dy=dFdy(P);vec3 nn=normalize(cross(dx,dy));if(dot(nn,v)<0.)nn=-nn;vec3 c,bs;float dr=anl(P);if(tetto>.001&&P.y>14.5&&dr>47.&&A.x<-.5){/* la copertura della Tribuna si apre da un capo all'altro */vec2 l=campo(P);if(l.x<4.&&(e_(vec3(.847,.812,.702))||e_(vec3(.247,.416,.384))||e_(vec3(.239,.557,.765))||e_(vec3(.20,.494,.686)))&&l.y<mix(-96.,96.,tetto)+ns(P.xz*1.4)*3.)discard;}
if(A.x>-.5||e_(vec3(.592,.580,.553))||e_(vec3(.52))||e_(vec3(.718,.733,.749)))c=interno(nn);
else if(A.x<-2.5)c=fisica(vec3(.05,.055,.06),nn,v,P,.5,1.,1.,.3);
else if(P.y<.2&&dr<49.4&&nn.y>.5){float f=length(dx)+length(dy);vec3 al=colore(prato(P));al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.80)*vec3(1.10,1.,1.12)*1.12;c=fisica(al,normalize(vec3(0.,1.,0.)+(ns(P.xz*7.)-.5)*.10*vec3(1.,0.,.6)),v,P,.72,.10,1.,.10);c+=al*vec3(.085,.045,.14)*.5*onda.z*smoothstep(40.,260.,onda.x)*smoothstep(8.,46.,dr);c+=al*.05*pow(1.-max(dot(vec3(0.,1.,0.),v),0.),4.)*(luce[0]+luce[1]+luce[2]+luce[3])*.25;}
else if(P.y<2.2&&e_(vec3(.106,.149,.27))){vec2 q=P.xz-cen.xz;vec2 p=vec2(q.x*.99409-q.y*.10858,q.x*.10858+q.y*.99409);float w=abs(p.y)<42.?p.y:sign(p.y)*(42.+48.9*atan(abs(p.y)-42.,abs(p.x))),f=fwidth(w);float g=abs(fract(w/2.5)-.5)*2.5,id=floor(w/2.5);
 bs=vec3(.098,.140,.335)*(.86+.30*hs(vec2(id,3.)))*(.55+.75*smoothstep(0.,2.05,P.y));bs*=1.-.55*smoothstep(1.215,1.24,g)*(1.-smoothstep(.02,.25,f));bs+=vec3(.10,.115,.15)*exp(-pow((P.y-1.92)/.05,2.));bs=mix(bs,vec3(.62,.05,.11),smoothstep(.012,.0,abs(P.y-1.72)-.06));bs*=.92+.16*ns(vec2(w*1.7,P.y*5.));bs*=mix(.55,1.,smoothstep(0.,.55,P.y));c=fisica(colore(bs)*2.0,nn,v,P,.55,.7,.95,.15)+colore(bs)*.10*(luce[0]+luce[1]+luce[2]+luce[3])*.25;}
else if(e_(vec3(.847,.812,.702))){vec2 q=P.xz-cen.xz;vec2 p=vec2(q.x*.99409-q.y*.10858,q.x*.10858+q.y*.99409);float w=abs(p.y)<42.?p.y:sign(p.y)*(42.+60.*atan(abs(p.y)-42.,abs(p.x))),d=length(vec2(p.x,max(abs(p.y)-42.,0.))),f=fwidth(w)+fwidth(d);float g=abs(fract(w/1.15)-.5)*1.15,g2=abs(fract(d/6.)-.5)*6.;
 bs=vec3(.50,.475,.385)*(.42+.62*(1.-smoothstep(52.,84.,d)))*(.95+.10*hs(vec2(floor(w/1.15),floor(d/6.))));bs*=1.-(.40*smoothstep(.54,.565,g)+.30*smoothstep(2.95,2.98,g2))*(1.-smoothstep(.03,.3,f));c=fisica(colore(bs)*1.35,nn,v,P,.75,.25,.9,.0);if(occhio.y>P.y+1.){/* la copertura da sopra: lamiera grecata, giunti, colature */float on=w/.28,fo=fwidth(on),gr=sin(on*6.2832)*(1.-smoothstep(.25,.9,fo)),gi=smoothstep(2.93,2.97,g2)*(1.-smoothstep(.05,.6,f)),sp=ns(vec2(w*.9,d*.12))*.6+ns(vec2(w*.21,d*.5)+9.)*.4;vec3 lm=mix(vec3(.105,.118,.120),vec3(.165,.172,.168),sp)*(.80+.30*hs(vec2(floor(w/5.),floor(d/6.))));lm=mix(lm,vec3(.12,.085,.060),smoothstep(.66,.86,ns(vec2(w*.55,d*.07)+31.))*.5);lm*=1.-.5*gi;vec2 tg=normalize(vec2(-(p.y-clamp(p.y,-42.,42.)),p.x)+1e-5);c=fisica(lm,normalize(nn+vec3(tg.x*.99409+tg.y*.10858,0.,-tg.x*.10858+tg.y*.99409)*gr*.42),v,P,.46,1.,1.,.4);}else c+=colore(bs)*vec3(.20,.215,.15)*(1.-smoothstep(50.,80.,dr))*(luce[0]+luce[1]+luce[2]+luce[3])*.25;}
else if(e_(vec3(.7216,.604,.51))){vec2 q=P.xz-cen.xz;float w=abs(nn.x)>abs(nn.z)?q.y:q.x;vec2 m=vec2(w/.27,P.y/.085);m.x+=.5*mod(floor(m.y),2.);float f=max(fwidth(w/.27),fwidth(P.y/.085)),k=hs(floor(m));vec2 e=abs(fract(m)-.5);float fu=smoothstep(.42,.48,max(e.x,e.y*.9))*(1.-smoothstep(.25,.8,f));vec3 ma=mix(vec3(.52,.265,.165),vec3(.66,.36,.235),mix(.5,k,1.-smoothstep(.3,1.2,f)));bs=mix(mix(vec3(dot(ma,vec3(.33))),ma,.52),vec3(.56,.50,.44),fu*.75)*(.90+.12*ns(vec2(w,P.y)*.7)+.10*ns(vec2(w*.3,P.y*2.6)));c=fisica(colore(bs)*1.45,normalize(nn+(vec3(nn.z,0.,-nn.x)*sign(fract(m.x)-.5)*smoothstep(.40,.47,e.x)+vec3(0.,1.,0.)*sign(fract(m.y)-.5)*smoothstep(.38,.46,e.y)+vec3(nn.z,0.,-nn.x)*(k-.5)*.5)*.55*(1.-smoothstep(.12,.5,f))),v,P,.85,.25,1.,.25)*(1.-.34*smoothstep(.45,.85,ns(vec2(w*1.1,P.y*.10)))*smoothstep(3.,20.,P.y))*mix(.72,1.,smoothstep(0.,2.2,fract(P.y/9.3)*9.3));/* i proiettori sul terrazzo la accarezzano dal basso */c+=colore(bs)*vec3(1.,.93,.80)*.30*smoothstep(26.,28.,P.y)*exp(-(P.y-26.)*.10)*luce[4];}
else if(e_(vec3(.843,.714,.60)))c=fisica(vec3(.46,.37,.28)*(.85+.3*ns(P.xz*2.+P.y)),nn,v,P,.8,.3,1.,.2);
else if(e_(vec3(.239,.557,.765))||e_(vec3(.20,.494,.686)))c=fisica(vec3(.030,.135,.225)*(.86+.28*ns(P.xz*1.7+P.y*2.3)),nn,v,P,.40,1.1,.9,.35);
else if(e_(vec3(.247,.416,.384))){vec2 q=P.xz-cen.xz;vec2 p=vec2(q.x*.99409-q.y*.10858,q.x*.10858+q.y*.99409);float w=abs(p.y)<42.?p.y:sign(p.y)*(42.+60.*atan(abs(p.y)-42.,abs(p.x))),d=length(vec2(p.x,max(abs(p.y)-42.,0.))),f=fwidth(w)+fwidth(d),g2=abs(fract(d/6.)-.5)*6.;/* la copertura da sopra: lamiera grecata, giunti, colature */float on=w/.28,fo=fwidth(on),gr=sin(on*6.2832)*(1.-smoothstep(.25,.9,fo)),gi=smoothstep(2.93,2.97,g2)*(1.-smoothstep(.05,.6,f)),sp=ns(vec2(w*.9,d*.12))*.6+ns(vec2(w*.21,d*.5)+9.)*.4;vec3 lm=mix(vec3(.105,.118,.120),vec3(.165,.172,.168),sp)*(.80+.30*hs(vec2(floor(w/5.),floor(d/6.))));lm=mix(lm,vec3(.12,.085,.060),smoothstep(.66,.86,ns(vec2(w*.55,d*.07)+31.))*.5);lm*=1.-.5*gi;vec2 tg=normalize(vec2(-(p.y-clamp(p.y,-42.,42.)),p.x)+1e-5);c=fisica(lm,normalize(nn+vec3(tg.x*.99409+tg.y*.10858,0.,-tg.x*.10858+tg.y*.99409)*gr*.42),v,P,.46,1.,1.,.4);}
else if(e_(vec3(.18,.22,.376))){float w=atan(P.z-cen.z,P.x-cen.x)*120.;c=fisica(vec3(.018,.028,.085)*(.8+.4*ns(vec2(w*.8,P.y*2.))),normalize(nn+vec3(sin(w*3.1),0.,cos(w*3.1))*.05),v,P,.55,.9,1.,.2);}
else if(dr>84.&&abs(nn.y)<.5&&e_(vec3(.282,.298,.306))){float f=length(fwidth(P));vec2 tg=normalize(vec2(-nn.z,nn.x)+1e-5);float w=dot(P.xz,tg),h=P.y;vec2 q=vec2(w/3.3,h/3.15),ce=floor(q),e=abs(fract(q)-.5);float k=hs(ce+floor(P.xz*.02)*7.),t=ns(P.xz*.03);vec3 pa=mix(vec3(.60,.36,.20),vec3(.62,.50,.33),smoothstep(.35,.65,t));pa=mix(pa,vec3(.55,.27,.20),smoothstep(.6,.8,ns(P.zx*.027+4.)));float aa=clamp(f*.35,.02,.5);
  float fi=(1.-smoothstep(.17-aa*.5,.17+aa*.5,e.x))*(1.-smoothstep(.25-aa*.5,.25+aa*.5,e.y));float pr=1.-smoothstep(.25,1.1,f*.33);bs=pa*(.10+.34*exp(-max(h-1.,0.)*.11))*(.9+.2*ns(vec2(w,h)*1.7));vec3 ve=k>.74?vec3(.95,.62,.28)*(.55+.5*hs(ce+3.)):vec3(.030,.034,.045);bs=mix(bs,ve,mix(.13,fi,pr));c=colore(bs)*.9;}
else if(dr>84.&&P.y<16.5)c=colore(vec3(.05,.052,.055))*(.6+.8*ns(P.xz*.3));
else if(dr>84.&&(C.r>.98||e_(vec3(.659,.345,.239))))c=colore(vec3(.13,.075,.055))*(.7+.5*ns(P.xz*.8));
else c=fisica(colore(C)*.8,nn,v,P,.5,.7,.95,.2);
if(A.x>-.5){float se=floor(A.y*.5+.01),oc=A.y-2.*se;if(abs(se-zat)<.5){if(oc>.5)c=mix(c,c*vec3(.05,.055,.09),scelta);}else c*=mix(1.,.40,scelta);if(abs(se-zs)<.5&&zat<-1.)c=c*1.35+vec3(.30,.255,.20);if(A.x>=sel.x&&A.x<=sel.y)c=mix(vec3(1.6),vec3(1.3,1.05,1.),.5+.5*sin(ora*3.));else if(abs(A.x-sop)<.5)c=mix(c,vec3(1.3),.72);}
o=vec4(min(c,vec3(7.)),1.);}`,m1=n=>`in vec3 position;${n==="ist"?"in vec4 ip;in vec2 ia;in vec3 ic,normal;":"in vec3 color;"}uniform mat4 projectionMatrix,viewMatrix;uniform float K,fisso;uniform vec2 lr;uniform vec3 occhio;out vec3 P,C,N,Q;out vec2 A;void main(){vec3 p=position*K;A=vec2(fisso,0.);N=vec3(0.);C=${n==="ist"?"ic":"color"};${n==="ist"?"float s=sin(ip.w),c=cos(ip.w);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+ip.xyz;A=ia;N=vec3(c*normal.x+s*normal.z,normal.y,-s*normal.x+c*normal.z);":""}P=p;Q=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);${n==="ist"?"if(lr.y>0.){float dl=distance(ip.xyz,occhio);if(dl<lr.x||dl>=lr.y)gl_Position=vec4(2.,2.,2.,1.);}":""}}`,gh=[];function vc(n,t,e=1,i=-1){let s={...at,K:{value:e},fisso:{value:i},lr:{value:{x:0,y:0}}},r=a=>{let l=new ke({glslVersion:Wn,side:sn,uniforms:s,vertexShader:m1(t),fragmentShader:a});return l.isRawShaderMaterial=!0,l.type="RawShaderMaterial",l},o=new Pe(n,r(p1));return o.frustumCulled=!1,o.userData={a:o.material,z:r("precision highp float;out vec4 o;void main(){o=vec4(1.);}")},ni.add(o),gh.push(o),o}var Ie,Ns,vi=[],Yo=[],T2=Ce(0,0,0),g1=[["Curva San Luca",{A:87,B:104,C:119,D:136,K1:154,K2:170}],["Curva Ospiti",{A:187,B:203}],["Tribuna Laterale",{G:218,H1:235,A1:347,B:364}],["Tribuna",{H:251,A:330}],["Poltrone Gold",{C:269,Platino:291,A:313}],["Curva Bulgarelli",{A:382,B:401,C:425,D:450,E:474,F:495}],["Distinti Laterali",{C1:513,D1:528,B:544,C:561,F:22,G:39,E1:56,F1:73}],["Distinti Centrali",{D:576,E:7}]].flatMap(([n,t])=>Object.entries(t).map(([e,i])=>[n,e,i])),_c=(n,t)=>{let e=n*.99409-t*.10858,i=n*.10858+t*.99409,s=582.7;if(Math.abs(i)<=42)return e>0?(i+s)%s:s/2-i;let r=42+66*Math.atan2(Math.abs(i)-42,e);return i>0?r:s-r},up=[[-.225,.27,.205],[-.243,.33,.215],[-.246,.38,.222],[-.232,.408,.227],[-.2,.42,.231],[-.1,.411,.234],[0,.4,.235],[.09,.399,.235],[.15,.415,.234],[.19,.455,.233],[.214,.53,.231],[.234,.62,.226],[.25,.7,.215],[.26,.745,.198],[.268,.768,.18],[.279,.774,.172],[.29,.764,.182],[.292,.73,.203],[.286,.62,.228],[.279,.48,.235],[.274,.32,.236],[.27,.17,.232],[.268,.07,.226]];function x1(n){let t=[pn?26:44,pn?12:16,7][n],e=[pn?10:14,6,2][n],i=[],s=[],r=up.length-1,o=n===2?[0,3,8,13,15,17,22]:null,a=(c,u,h,f,p)=>.5*(2*u+(h-c)*p+(2*c-5*u+4*h-f)*p*p+(3*u-c-3*h+f)*p*p*p),l=o?o.length-1:t;for(let c=0;c<=l;c++){let u=o?o[c]:c/l*r,h=Math.min(r-1,Math.floor(u)),f=u-h,p=g=>up[Math.max(0,Math.min(r,g))],[d,v,m]=[0,1,2].map(g=>a(p(h-1)[g],p(h)[g],p(h+1)[g],p(h+2)[g],f));for(let g=0;g<=e;g++){let M=g/e*2-1;e>4&&(M=Math.sign(M)*Math.pow(Math.abs(M),.72));let E=Math.abs(M),w=u>3&&u<9,R=u>=9&&u<14,L=u>16,x=Math.max(0,(E-.86)/.14),_=Math.max(0,1-Math.abs(u-15)/3.2),A=1-_;i.push(M*m,v-_*_*(3-2*_)*(.052*E**5)+(w?.02*E**4*Math.min(1,(u-3)/2)-.03*x*x:0)-(R?.012*E**4:0),d-.036*E**2.6*Math.min(1,Math.max(0,(u-9)/2.5))*Math.min(1,Math.max(0,(21.5-u)/4)))}}for(let c=0;c<l;c++)for(let u=0;u<e;u++){let h=c*(e+1)+u;s.push(h,h+e+1,h+1,h+1,h+e+1,h+e+2)}return[i,s]}var hp=([n,t],e,i)=>{let s=new Ir;{let r=new Float32Array(n.length);for(let o=0;o<t.length;o+=3){let[a,l,c]=[t[o]*3,t[o+1]*3,t[o+2]*3],u=[n[l]-n[a],n[l+1]-n[a+1],n[l+2]-n[a+2]],h=[n[c]-n[a],n[c+1]-n[a+1],n[c+2]-n[a+2]],f=[u[1]*h[2]-u[2]*h[1],u[2]*h[0]-u[0]*h[2],u[0]*h[1]-u[1]*h[0]];for(let p of[a,l,c])for(let d=0;d<3;d++)r[p+d]+=f[d]}s.setAttribute("normal",new oe(r,3))}s.setAttribute("position",new oe(new Float32Array(n),3)),s.setIndex(t);for(let[r,o,a]of i)s.setAttribute(r,new Er(o,a));return s},gp=n=>[Array.from(n.attributes.position.array),n.index?Array.from(n.index.array):[...Array(n.attributes.position.count).keys()]],xp=(n,t,e,i)=>{let s=[1e9,1e9,1e9],r=[-1e9,-1e9,-1e9];for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=t(o,a);l<s[a]&&(s[a]=l),l>r[a]&&(r[a]=l)}n.boundingSphere=new $i(Ce((s[0]+r[0])/2,(s[1]+r[1])/2,(s[2]+r[2])/2),Math.hypot(r[0]-s[0],r[1]-s[1],r[2]-s[2])/2+i)};function v1(n,t,e,i,s,r){let o=Array.from({length:s*2},()=>[]);for(let c=0;c<t.length;c+=3){let u=t[c]*3,h=n[u]*i-r[0],f=n[u+2]*i-r[1],p=Math.hypot(h,f);o[Math.min(s-1,Math.floor((Math.atan2(f,h)/2/Ui+.5)*s))+(p>(i>.1?900:62)?s:0)].push(t[c],t[c+1],t[c+2])}let a=new oe(n,3),l=new oe(e,4,!0);for(let c of o){if(!c.length)continue;let u=new Ue;u.setAttribute("position",a),u.setAttribute("color",l),u.setIndex(new oe(new Uint32Array(c),1)),xp(u,(h,f)=>n[c[h]*3+f]*i,c.length,.5),vc(u,"",i).frustumCulled=!0}}var vp=[],Xr=pn?[6.5,26]:[8.5,36];function _p(n){for(let t of vp){let e=t.c.distanceTo(n)-t.r;t.m[0].visible=e<Xr[0],t.m[1].visible=e<Xr[1],t.m[2].visible=!0}}async function _1(){let n=0,t=11,e=y=>y.then(S=>(n++,_e("carico",n/t*.86),S)),i=(y,S)=>fetch(y).then(P=>{if(!P.ok)throw Error(y);return P.blob()}).then(P=>createImageBitmap(P,S)),[s,r,o,a,l,c,u,h,f,p]=await Promise.all([e(qo("near.pos",Int16Array)),e(qo("near.idx",Uint32Array)),e(qo("near.col",Uint8Array)),e(qo("posti.bin",Float32Array)),e(qo("scale.bin",Float32Array)),e(fetch("dati/scena.json").then(y=>y.json())),e(fetch("dati/ciechi.json").then(y=>y.ok?y.json():[]).catch(()=>[])),...["pa","pb"].map(y=>e(i(`foto/bologna-${y}.webp`,{imageOrientation:"flipY",colorSpaceConversion:"none"}))),e(i("foto/materia.webp",{colorSpaceConversion:"none"}))]),d=(y,S={})=>{let P=new Ve(y);return P.flipY=!1,P.minFilter=rn,P.magFilter=De,P.anisotropy=8,Object.assign(P,S),P.needsUpdate=!0,wn.initTexture(P),P};at.pa.value=d(h,{anisotropy:4}),at.pb.value=d(f,{anisotropy:4}),at.su.value=1,at.erba.value=d(p,{wrapS:Xs,wrapT:Xs}),Ie=c,at.cen.value.set(c.centro[0],0,c.centro[1]);let v=new Set(["24,33,74","228,82,27","35,46,86","255,255,255"]),m=[];for(let y=0;y<r.length;y+=3){let S=r[y],P=O=>Math.hypot(s[r[y+O]*3]/128-c.centro[0],s[r[y+O]*3+2]/128-c.centro[1]),D=P(0),C=o[S*4]+","+o[S*4+1]+","+o[S*4+2];C==="28,28,32"||D<78&&v.has(C)&&s[S*3+1]<3.6*128||Math.min(D,P(1),P(2))>133&&C!=="105,110,85"||m.push(r[y],r[y+1],r[y+2])}v1(s,m,o,1/128,14,c.centro);let g=c.info.length,M=new Float32Array(g*2),E=new Float32Array(g*3),w={};Ns=c.info.map(([y,S,P,D,C],O)=>{let k={i:O,x:a[O*4],y:a[O*4+1],z:a[O*4+2],r:a[O*4+3],f:y,n:S,s:P,t:D,occ:O*7919%100<34&&O*31%7<5?1:0};M[O*2]=O,M[O*2+1]=k.occ+2*P;{let F=.86+O*37%17/60,Z=k.x-c.centro[0],H=k.z-c.centro[1],K=_c(Z,H),it=[[0,.8],[45,.7],[80,.46],[110,.2],[140,.11],[165,.24],[190,.42],[215,.22],[240,.16],[262,.42],[291,.6],[318,.4],[345,.14],[372,.46],[400,.24],[430,.13],[460,.17],[492,.42],[530,.66],[582.7,.8]],dt=it.findIndex(Rt=>Rt[0]>=K)||1,At=(K-it[dt-1][0])/(it[dt][0]-it[dt-1][0]),J=Math.sin(Z*.13+y*.31)*Math.cos(H*.11-y*.22),mt=Math.sin(O*127.1+y*311.7)*43758.5453;mt-=Math.floor(mt);let ut=mt<gi(it[dt-1][1],it[dt][1],At)+J*.16+(18-y)*.009;M[O*2+1]+=C?.25:0,E.set(ut?[.8*F,.12*F,.15*F]:[.1*F,.19*F,.46*F],O*3)}return(vi[P]||=[]).push(k),k}),vi.forEach((y,S)=>{if(S%2)return;let P=Math.min(...y.map(C=>C.t)),D=Math.max(...y.map(C=>C.t));for(let C of y)C.f>12&&C.f<20&&Math.abs(C.t-(P+D)/2)*Math.hypot(C.x-c.centro[0],C.z-c.centro[1])<3.3&&!C.occ&&(C.occ=1,M[C.i*2+1]+=1);for(let C of y)C.f>18&&C.f<23&&Math.abs(C.t-(P+D)/2)*Math.hypot(C.x-c.centro[0],C.z-c.centro[1])<3&&!C.occ&&(C.occ=1,M[C.i*2+1]+=1)});for(let y of u){let S=Ns[y];S.occ||(S.occ=1,S.cieco=1,M[y*2+1]+=1)}vi.forEach((y,S)=>{let P=y.reduce((F,Z)=>F+Z.x,0)/y.length-c.centro[0],D=y.reduce((F,Z)=>F+Z.z,0)/y.length-c.centro[1],C=_c(P,D),O=F=>{let Z=Math.abs(F-C);return Math.min(Z,582.7-Z)},k=g1.reduce((F,Z)=>O(Z[2])<O(F[2])?Z:F);y.z=k[0],Yo[S]=(k[1]==="Platino"?"Poltrone":k[0])+" "+k[1],(w[Yo[S]]||=[]).push([S,C])});for(let y in w)w[y].length>1&&w[y].forEach(([S],P)=>Yo[S]=y+(/\d$/.test(y)?"/":" ")+(P+1));vi.forEach(y=>{if(y.z==="Curva Ospiti")for(let S of y)S.occ||(S.occ=1,M[S.i*2+1]+=1)});for(let y of vi){let S=y.length,P=new Float32Array(S*4),D=new Float32Array(S*2),C=new Float32Array(S*3);y.forEach((k,F)=>{P.set(a.subarray(k.i*4,k.i*4+4),F*4),D.set(M.subarray(k.i*2,k.i*2+2),F*2),C.set(E.subarray(k.i*3,k.i*3+3),F*3)});let O=[0,1,2].map(k=>{let F=hp(x1(k),"",[["ip",P,4],["ia",D,2],["ic",C,3]]);xp(F,(H,K)=>P[H*4+K],S,1.2);let Z=vc(F,"ist");return Z.frustumCulled=!0,Z.userData.sedia=1,Z.userData.a.uniforms.lr.value={x:[0,Xr[0],Xr[1]][k],y:[Xr[0],Xr[1],1e6][k]},Z});vp.push({m:O,c:O[0].geometry.boundingSphere.center,r:O[0].geometry.boundingSphere.radius})}let R=new Float32Array(l),L=gp(new Zi(.86,.2,.4));vc(hp(L,"",[["ip",R,4],["ia",new Float32Array(R.length/2).fill(-1),2],["ic",new Float32Array(R.length/4*3).fill(.52),3]]),"ist"),y1(),M1(c.luci),b1(),S1();let x=await sp({U:at,FISICA:Wo,tel:pn,modello:[s,r,o],ang:Math.asin(.10858),centro:c.centro});ni.add(x),window.__arredi=x,Ye=ap({S:ni,U:at,FISICA:Wo,tel:pn,R:wn}),_e("arredi",x),_e("carico",.93);let{tex:_,LV:A}=cp(wn,ni,at.faro.value,at.cen.value,pn,y=>{for(let S of ni.children)!gh.includes(S)&&S!==x&&(S.userData.v0??=S.visible,S.visible=y?!1:S.userData.v0);gh.forEach(S=>{S.material=y?S.userData.z:S.userData.a,(S.userData.sedia||S.userData.a.uniforms.fisso.value<-2.5)&&(S.visible=!y)}),x.userData.ombra(y)});at.ombre.value=_,A.forEach((y,S)=>at.LV.value[S].copy(y))}var Ps;function y1(){let n=new Pe(new wo(6e3,40,24),new ke({side:un,depthWrite:!1,uniforms:{occhio:at.occhio,luce:at.luce,cen:at.cen,pa:at.pa,pb:at.pb,su:at.su},vertexShader:"varying vec3 d;uniform vec3 occhio;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+occhio,1.);gl_Position.z=gl_Position.w*.9999995;}",fragmentShader:`varying vec3 d;uniform float luce[5];uniform vec3 occhio,cen;uniform sampler2D pa,pb;uniform float su;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
 void main(){vec3 e=normalize(d);float y=max(e.y,0.),L=(luce[0]+luce[1]+luce[2]+luce[3])*.25;vec3 c=mix(vec3(.022,.034,.078),vec3(.003,.005,.014),pow(y,.42));c+=vec3(.10,.055,.03)*exp(-y*16.)*.55;vec2 q=e.xz/(y+.18);float k=smoothstep(.46,.85,fb(q*vec2(.9,1.8)));c=mix(c,vec3(.060,.075,.125),k*.55*smoothstep(.02,.25,y));
 vec2 g=vec2(atan(e.z,e.x)*150.,e.y*170.),ce=floor(g);float s=h(ce);vec2 f=fract(g)-.5-(vec2(h(ce+3.),h(ce+9.))-.5)*.6;c+=vec3(.75,.85,1.)*step(.985,s)*smoothstep(.09,.0,length(f))*(1.-k)*smoothstep(.05,.4,y)*mix(.9,.28,L);if(su>.5){vec3 q=normalize(normalize(d)*1500.+(occhio-vec3(cen.x,40.,cen.z)));float az=fract(atan(-q.x,-q.z)/6.2831853+1.),el=asin(q.y)*57.29578;float vv=clamp((el+19.)/38.,.004,.996),lo=az*2.;vec2 gx=vec2(dFdx(q.x*-q.z-0.)*0.,0.);float px=length(fwidth(q))/6.2831853*2.;vec2 uv=vec2(fract(lo),vv);vec3 f=lo<1.?textureGrad(pa,uv,vec2(px,0.),vec2(0.,px*4.7)).rgb:textureGrad(pb,uv,vec2(px,0.),vec2(0.,px*4.7)).rgb;f=mix(vec3(dot(f,vec3(.3,.59,.11)))*vec3(1.,.97,.93),f,.60)*.80;float ci=smoothstep(-.3,.6,el)*(1.-smoothstep(.055,.13,max(f.r,f.g)));c=mix(f*.94,c,max(ci,smoothstep(12.,18.,el)));c=mix(c,c*vec3(.9,.93,1.),.5);}c+=(h(gl_FragCoord.xy)-.5)/255.;if(e.y<-.26){/* sotto l'orizzonte della fotografia: la citta' vista dall'alto, isolati bui e lampioni lungo le strade */
  vec2 g=occhio.xz+e.xz*(-occhio.y/e.y);vec2 q=g-cen.xz;float di=length(q);vec2 w=q+vec2(n(q*.0052)-.5,n(q*.0052+7.)-.5)*120.;float qu=step(.5,n(q*.0031+21.));w=qu<.5?mat2(.94,.34,-.34,.94)*w:mat2(.76,.65,-.65,.76)*w;vec2 pa_=mix(vec2(88.,51.),vec2(63.,97.),qu),ce=w/pa_,f=abs(fract(ce)-.5)*pa_,id=floor(ce)+qu*31.;vec2 s2=pa_*.5-f;float st=min(s2.x,s2.y);
  /* tetti: blocchi con toni diversi, cortili scuri, qualche finestra */vec2 lo=w/vec2(13.,17.);float ca=h(floor(lo)+id),bo=smoothstep(.02,.10,min(min(fract(lo.x),1.-fract(lo.x)),min(fract(lo.y),1.-fract(lo.y))));vec3 t=mix(vec3(.030,.026,.027),vec3(.115,.070,.050),ca*ca)*mix(.45,1.,bo)*step(4.5,st)*step(.16,ca);t+=vec3(.012,.013,.017);
  float viva=.35+.9*n(q*.011+3.);t+=vec3(.20,.125,.062)*exp(-st*st*.030)*viva;float lu=s2.x<s2.y?w.y:w.x,ln=lu/19.+h(id)*3.;float la=abs(fract(ln)-.5)*19.;t+=vec3(1.,.74,.44)*exp(-(la*la+(st-1.5)*(st-1.5))*.42)*.62*step(.42,h(vec2(floor(ln),id.x+id.y*7.)))*viva;t+=vec3(.80,.58,.32)*step(.970,h(floor(w/1.7)))*step(5.,st)*bo*.22;float pa=smoothstep(.56,.66,n(q*.008+3.));t=mix(t,vec3(.012,.017,.012)+vec3(.020,.028,.014)*n(w*.25),pa*step(7.,st));
  t*=smoothstep(128.,150.,di)*(1.-.45*smoothstep(500.,1300.,di));c=mix(c,t*.80,smoothstep(-.27,-.36,e.y));}gl_FragColor=vec4(pow(max(c,0.),vec3(2.2))*1.25,1.);}`}));n.renderOrder=9,n.frustumCulled=!1,n.userData.cielo=1,ni.add(n)}function M1(n){let t=[[],[],[],[]],e=[],i=[],s=[];for(let u=0;u<n.length;u+=4)(n[u+1]>48?s:e).push([n[u],n[u+1],n[u+2]]);for(let u=e.length-1;u>=0;u--){let h=e[u],f=h[0]-Ie.centro[0],p=h[2]-Ie.centro[1];f<0&&Math.abs(f*.10858+p*.99409)>66&&e.splice(u,1)}let r=[];for(let u of s){let h=r.findIndex(f=>Math.hypot(f[0]-u[0],f[2]-u[2])<25);h<0&&(h=r.length,r.push(u)),t[h].push(u)}r.slice(0,4).forEach((u,h)=>{let f=t[h].reduce((p,d)=>p.map((v,m)=>v+d[m]/t[h].length),[0,0,0]);at.faro.value[h].set(...f)});{let u=[],h=[],f=(d,v,m,g,M,E,w)=>{let R=gp(new Zi(g,M,E)),L=u.length/3,x=Math.cos(w),_=Math.sin(w);for(let A=0;A<R[0].length;A+=3)u.push(d+x*R[0][A]+_*R[0][A+2],v+R[0][A+1],m-_*R[0][A]+x*R[0][A+2]);h.push(...R[1].map(A=>A+L))};t.forEach((d,v)=>{if(d.length){let m=at.faro.value[v];f(m.x,m.y,m.z,9.4,7.6,.5,Math.atan2(at.cen.value.x-m.x,at.cen.value.z-m.z))}}),e.forEach(d=>f(...d,.42,.42,.42,.6));let p=new Ue;p.setAttribute("position",new oe(new Float32Array(u),3)),p.setIndex(h),p.setAttribute("color",new oe(new Float32Array(u.length).fill(.2),3)),p.computeBoundingSphere(),vc(p,"",1,-3)}let o=[],a=[],l=[];t.forEach((u,h)=>u.forEach(f=>{o.push(...f),a.push(h),l.push(.66)})),e.forEach(u=>{o.push(...u),a.push(4),l.push(.62)}),t.forEach((u,h)=>{if(!u.length)return;let f=at.faro.value[h];o.push(f.x,f.y,f.z),a.push(h),l.push(-34)}),e.forEach(u=>{u[0]<Ie.centro[0]&&(o.push(...u),a.push(4),l.push(-4.6))});let c=new Ue;c.setAttribute("position",new oe(new Float32Array(o),3)),c.setAttribute("b",new oe(new Float32Array(a),1)),c.setAttribute("g",new oe(new Float32Array(l),1)),Ps=new Cr(c,new ke({transparent:!0,depthWrite:!1,blending:Ur,uniforms:{luce:at.luce,px:{value:1}},vertexShader:"attribute float b,g;uniform float luce[5],px;varying float l,a;void main(){int i=int(b+.5);l=i==0?luce[0]:i==1?luce[1]:i==2?luce[2]:i==3?luce[3]:luce[4];if(i<4)l*=l*l;a=g;vec4 p=viewMatrix*vec4(position,1.);float ln=length(p.xyz);p.xyz*=1.-min(g<0.?9.:1.2,ln*.5)/ln;gl_Position=projectionMatrix*p;float gs=abs(g)*2.2*px/ln,gm=max(gs,g<0.?1.:4.5);l*=gs*gs/(gm*gm);gl_PointSize=min(gm,900.);}",fragmentShader:"varying float l,a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;vec2 z=gl_PointCoord-.5;float an=atan(z.y,z.x),k=a<0.?pow(1.-d,4.)*(a<-20.?.10:.06)+(pow(abs(cos(an*3.+.35)),90.)*.9+pow(abs(cos(an*5.-.6)),160.)*.5)*pow(1.-d,3.2)*(a<-20.?.16:.20)*smoothstep(.0,.07,d):smoothstep(1.,.35,d)*1.15+pow(1.-d,2.)*.4;gl_FragColor=vec4(vec3(.95,.98,1.)*min(k*l*(a<0.?1.1:4.6),4.6),1.);}"})),Ps.frustumCulled=!1,ni.add(Ps)}var ti;function b1(){let n=Ns.length,t=new Float32Array(n*3),e=new Float32Array(n*4),i=Ie.centro;Ns.forEach((r,o)=>{let a=Math.sin(r.r),l=Math.cos(r.r);t.set([r.x-a*.02+a*.25,r.y+.8,r.z+l*.25],o*3);let c=Math.sin(o*12.9898)*43758.5453;c-=Math.floor(c),e.set([r.s,_c(r.x-i[0],r.z-i[1]),c,r.f],o*4)});let s=new Ue;s.setAttribute("position",new oe(t,3)),s.setAttribute("a",new oe(e,4)),ti=new Cr(s,new ke({transparent:!0,depthWrite:!1,blending:Ur,uniforms:{onda:at.onda,acc:at.acc,ora:at.ora,px:{value:1}},vertexShader:`attribute vec4 a;uniform vec4 onda;uniform float acc[44],px,ora;varying vec3 c;void main(){float s=acc[int(a.x+.5)],e=abs(a.y-onda.y);e=min(e,582.7-e);float d=e+a.w*.55+a.z*5.,su=smoothstep(onda.x,onda.x-10.,d)*onda.z,cr=exp(-pow((d-onda.x)/7.,2.))*onda.z;
 /* bande rossoblu' come la maglia, larghe un settore e mezzo */float b=smoothstep(-.10,.10,sin((a.y-onda.y+14.56)*3.14159/19.4233));vec3 k=mix(vec3(.030,.095,1.),vec3(1.,.035,.060),b);float re=.70+.30*sin(e*.085-ora*1.15)*smoothstep(.2,1.,onda.w),tr=.82+.18*sin(ora*(1.3+a.z*2.4)+a.z*47.);
 c=k*su*re*tr*2.3+vec3(1.,.86,.66)*(cr*1.5+su*step(.972,a.z)*(.5+.5*sin(ora*2.1+a.z*900.))*.9)+vec3(1.,.88,.70)*s*(1.5+.9*a.z);
 vec4 p=viewMatrix*vec4(position,1.);float l=length(p.xyz);if(max(c.r,c.b)<.004||l<1.6){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}p.xyz*=1.-.10/l;gl_Position=projectionMatrix*p;float gs=.115*2.*px/l,gm=clamp(gs,2.3,46.);c*=clamp(gs*gs/(gm*gm)*2.1,.62,1.);gl_PointSize=gm;}`,fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c*(smoothstep(.55,.12,d)*1.5+pow(1.-d,2.)*.55),1.);}"})),ti.frustumCulled=!1,ti.visible=!1,ti.renderOrder=6,ni.add(ti)}var es=null;function S1(){let n=pn?11:18,t=pn?6e4:15e4,e=new Float32Array(t*4),i=48271,s=()=>(i=i*48271%2147483647)/2147483647;for(let a=0;a<t;a++)e.set([s()*n,s()*n,s(),s()],a*4);let r=new Ir;r.setAttribute("position",new oe(new Float32Array([-1,0,0,1,0,0,-.75,.55,0,.75,.55,0,0,1,0]),3)),r.setIndex([0,1,2,2,1,3,2,3,4]),r.setAttribute("e",new Er(e,4));let o=new ke({glslVersion:Wn,side:sn,uniforms:at,vertexShader:`in vec3 position;in vec4 e;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 occhio,cen;uniform float ora;out vec3 P,Rd,N;out float t;void main(){const float S=${n}.;vec2 b=mod(e.xy-occhio.xz+S*.5,S)-S*.5+occhio.xz;float d=distance(vec3(b.x,.12,b.y),occhio),h=(.024+.022*e.z)*(1.-smoothstep(S*.34,S*.49,distance(b,occhio.xz)));vec2 q=b-cen.xz;vec2 l=vec2(q.x*.99409-q.y*.10858,q.x*.10858+q.y*.99409);if(length(vec2(l.x,max(abs(l.y)-42.,0.)))>48.8||h<.002){gl_Position=vec4(2.,2.,2.,1.);return;}
  float a=e.w*6.283,st=sign(sin((l.y+52.)*3.14159/5.2));vec2 s=vec2(cos(a),sin(a));t=position.y;float w=max(.0017,d*.00050)*position.x*(1.-t*.55);vec2 pi=(vec2(-s.y,s.x)*(e.z-.3)*.9+vec2(.10858,.99409)*st*.55+vec2(sin(ora*1.1+b.x*.8),cos(ora*.9+b.y*.7))*.10)*h*t*t;Rd=vec3(b.x,.12,b.y);P=Rd+vec3(s.x*w+pi.x,h*t,s.y*w+pi.y);N=normalize(vec3(-s.y*.55,1.,s.x*.55));gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`precision highp float;in vec3 P,Rd,N;in float t;out vec4 o;uniform vec3 occhio;uniform sampler2D erba;${Wo}vec3 v,dx,dy;float riga(float d,float f){return 1.-smoothstep(.06-f*.5,.06+f*.75+.004,abs(d));}
float seg(float d,float l,float m,float f){return riga(d,f)*step(abs(l),m+.06);}
vec3 prato(vec3 P){vec2 q=P.xz-cen.xz;float ca=.99409,sa=.10858;vec2 p=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca);float f=max(length(dx.xz),length(dy.xz)),fa=min(f,.5);
 float st=1.-smoothstep(-.03,.03,sin((p.y+52.)*3.14159/5.2)/ (1.+f*3.));bool dentro=abs(p.x)<37.&&abs(p.y)<55.;vec3 c=dentro?mix(vec3(.262,.388,.150),vec3(.350,.490,.205),st):vec3(.335,.462,.215);
 vec2 gx=vec2(dot(dx.xz,vec2(ca,-sa)),dot(dx.xz,vec2(sa,ca))),gy=vec2(dot(dy.xz,vec2(ca,-sa)),dot(dy.xz,vec2(sa,ca)));mat2 m2=mat2(.8,.6,-.6,.8);
 float e1=textureGrad(erba,p/1.2,gx/1.2,gy/1.2).r*2.,e2=textureGrad(erba,m2*p/3.9,m2*gx/3.9,m2*gy/3.9).r*2.,e3=textureGrad(erba,p/13.7,gx/13.7,gy/13.7).r*2.,g1=ns(p*.55),g2=ns(p*2.6),g3=e1*.5;
 c*=mix(1.,e1,.95)*mix(1.,e2,.42)*mix(1.,e3,.30)*(.90+.12*g1+.09*g2);c.r*=1.+.10*(g2-.5)+.12*(e2-1.);
 if(dentro){vec2 a=abs(p);float L=0.;L=max(L,seg(a.x-34.,a.y,52.,fa));L=max(L,seg(a.y-52.,a.x,34.,fa));L=max(L,seg(p.y,a.x,34.,fa));float r=length(p);L=max(L,riga(r-9.15,fa));L=max(L,1.-smoothstep(.2,.22+fa,r));
  L=max(L,seg(a.x-20.16,a.y-43.75,8.25,fa));L=max(L,seg(a.y-35.5,a.x,20.16,fa));L=max(L,seg(a.x-9.16,a.y-49.25,2.75,fa));L=max(L,seg(a.y-46.5,a.x,9.16,fa));vec2 d=vec2(p.x,a.y-41.);L=max(L,riga(length(d)-9.15,fa)*step(a.y,35.5));L=max(L,1.-smoothstep(.16,.18+fa,length(d)));L=max(L,riga(length(a-vec2(34.,52.))-1.,fa)*step(a.x,34.)*step(a.y,52.));
  vec2 bo=vec2(p.x,abs(p.y)-50.6);float us=exp(-dot(bo*vec2(.36,.62),bo*vec2(.36,.62)))+.5*exp(-dot(p-vec2(0.,sign(p.y)*41.),p-vec2(0.,sign(p.y)*41.))*1.6);c=mix(c,vec3(.33,.315,.17)*(.6+.8*g3),us*.42*smoothstep(.25,.75,g2*.6+g1*.5));float k=.06/max(.06,fa*.6);c=mix(c,vec3(.86,.90,.84)*(.86+.2*g3),L*k*.95);}float o=1.;{vec2 q1=abs(p-vec2(-43.4,sign(p.y)*14.))-vec2(1.95,8.9);float d1=length(max(q1,0.));o*=1.-.45*exp(-d1*1.4);vec2 q2=abs(p-vec2(-45.,0.))-vec2(3.5,1.55);o*=1.-.45*exp(-length(max(q2,0.))*1.4);o*=1.-.38*exp(-abs(p.x-40.3)*3.)*step(abs(p.y),47.);o*=1.-.38*exp(-abs(abs(p.y)-57.1)*3.)*step(abs(p.x),34.);}float bd=length(max(abs(p)-vec2(0.,42.),0.));o*=mix(.62,1.,smoothstep(0.,1.6,48.9-length(vec2(p.x,max(abs(p.y)-42.,0.)))));return c*o;}
void main(){dx=vec3(.012,0.,0.);dy=vec3(0.,0.,.012);v=normalize(occhio-P);vec3 al=pow(max(prato(Rd),0.),vec3(2.2));al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.80)*vec3(1.10,1.,1.12)*1.12*mix(.42,1.42,t)*mix(vec3(1.),vec3(1.12,1.04,.8),t*t);vec3 n=N;if(dot(n,v)<0.)n=normalize(n-2.*dot(n,v)*v*.5);o=vec4(min(fisica(al,n,v,P,.48,.42*t,mix(.55,1.,t),.03),vec3(7.)),1.);}`});o.isRawShaderMaterial=!0,o.type="RawShaderMaterial",es=new Pe(r,o),es.frustumCulled=!1,es.visible=!1,es.renderOrder=2,ni.add(es)}var Xn=(n,t,e)=>Ce(Ie.centro[0]+n*.99409+e*.10858,t,Ie.centro[1]-n*.10858+e*.99409),w1=[["tunnel",[-44.7,1.68,0],[60,9,0],0],["campo",[-13,1.72,0],[74,14,0],.3],["tribuna",[-62.6,10.6,6],[20,1,2],.55],["alto",[3,45,38],[0,-4,-26],.78],["torre",[61.5,28,3],[-26,0,4],1]],T1={1:[[-33,7.5,3],[-47,10.5,5]],2:[[-46,14,9],[-20,33,28]],3:[[32,44,22]]},fh={curva:[[8,14,-80],[0,0,6]],sanluca:[[-4,14,80],[0,0,-6]],pianta:[[3,84,112],[0,0,6]]},yp=[],Dn=[],yi={},zi=(n,t)=>{let e=t.x-n.x,i=t.y-n.y,s=t.z-n.z;return[Math.atan2(-e,-s),Math.atan2(i,Math.hypot(e,s))]},Jr=(n,t)=>{let e=(t-n)%(2*Ui);return e>Ui&&(e-=2*Ui),e<-Ui&&(e+=2*Ui),e},Mp=n=>Ce(n[0]+Ie.centro[0],n[1],n[2]+Ie.centro[1]);function A1(){Dn=w1.map(([n,t,e,i])=>{let s=Xn(...t),[r,o]=zi(s,Xn(...e));return yi[n]={n,p:s,yaw:r,pit:o,s:i}});for(let n=1;n<Dn.length;n++)Dn[n].yaw=Dn[n-1].yaw+Jr(Dn[n-1].yaw,Dn[n].yaw);yp=Dn.slice(0,-1).map((n,t)=>new Rr([n.p,...(T1[t]||[]).map(e=>Xn(...e)),Dn[t+1].p],!1,"centripetal"));for(let n in fh){let t=Xn(...fh[n][0]),[e,i]=zi(t,Xn(...fh[n][1]));yi[n]={n,p:t,yaw:e,pit:i}}}var E1=.72,C1=(n,t)=>{let e=0;for(;e<Dn.length-2&&n>Dn[e+1].s;)e++;let i=Dn[e],s=Dn[e+1],r=Fe((n-i.s)/(s.s-i.s)),o=r*r*r*(r*(r*6-15)+10),a=gi(r,o,E1);yp[e].getPoint(a,t.p);let l=d1(.08,.92,a);return t.yaw=gi(i.yaw,s.yaw,l),t.pit=gi(i.pit,s.pit,l),t},wc=()=>({p:Ce(0,0,0),yaw:0,pit:0}),ce=wc(),A2=wc(),pi=wc(),Zr=wc(),te="attesa",ns=0,xi=0,ts=0,As=0,Sn=0,hn=0,di=null,Rn=null,He=1,Oe=1,Di=52,Oi=52,Ge=[],sr=1,cc=null,Rs=!1,Is=!1,fp=0,ji=0,er=0,nr=0,fc=0,dc=0,Ls=-1,Fi=0,Yn=n=>{te!==n&&(te=n,wh.dataset.modo=n,_e("modo",n))};function bp(){He=innerWidth,Oe=innerHeight;let n=Math.min(devicePixelRatio,pn?2.25:2,Math.max(1,Math.sqrt((pn?26e5:65e5)/(He*Oe)))),t=Math.round(He*n),e=Math.round(Oe*n);wn.setSize(t,e,!1),on.misura(t,e),is=Math.min(devicePixelRatio>1.4?.8:1,Math.sqrt((pn?15e5:34e5)/(t*e))),fn=Math.min(fn,is),Wt.aspect=He/Oe,Ps&&(Ps.material.uniforms.px.value=e/2/Math.tan(Bi(Di/2))),Fi=2}var or=n=>{let t=n.x-Ie.centro[0],e=n.z-Ie.centro[1],i=t*.99409-e*.10858,s=t*.10858+e*.99409,r=Fe(s,-42,42);return{u:i,v:s,c:r,d:Math.hypot(i,s-r)}},dp=n=>{let t=or(n);if(t.d<47)return null;let e=43.5/t.d,i=t.u<0&&Math.abs(t.v)<74&&n.y<24;return Xn(t.u*e,i?Math.min(n.y+1.5,16.5):n.y+3.5,t.c+(t.v-t.c)*e)};function R1(n,t){let e=n.distanceTo(t);if(e<16)return null;let i=[n.clone()],s=n.y>40?null:dp(n),r=t.y>40?null:dp(t);if(s&&s.distanceTo(t)>6&&i.push(s),e>70&&Math.max(n.y,t.y)<30){let o=n.clone().lerp(t,.5);o.y=Math.max(n.y,t.y)+(n.y<3&&t.y<3?0:5),or(o).d<44&&i.push(o)}return r&&r.distanceTo(i[i.length-1])>5&&r.distanceTo(n)>6&&i.push(r),i.push(t.clone()),i.length>2?new Rr(i,!1,"centripetal"):null}function rs(n,t,e,i,s,r){Rn=null,pi.p.copy(Wt.position),pi.yaw=ce.yaw+ts,pi.pit=ce.pit+As,ts=As=Sn=hn=0,Zr.p.copy(n),Zr.yaw=pi.yaw+Jr(pi.yaw,t),Zr.pit=e,r&&(Oi=r);let o=window.__dritto?null:R1(pi.p,n),a=o?o.getLength():pi.p.distanceTo(n),l=Math.abs(Jr(pi.yaw,t));di={pr:te==="pianta"&&at.zat.value>=0?.62:0,t:0,ms:_i?1:i||Fe(900+a*20+l*280,1200,3400)*(window.__lento||1),c:o,dopo:s},Yn("volo"),Cs(null)}var Kr=()=>Oe>He,os=n=>Kr()?{settore:44,pianta:46,seduto:80,altro:76}[n]:{settore:32,pianta:56,seduto:54,altro:52}[n];function P1(n){let t=yi[n];jr(),_e("verso",n),rs(t.p,t.yaw,t.pit,0,()=>{t.s!==void 0?(ns=xi=t.s,Yn("viaggio")):Yn("libero"),_e("luogo",n)},os("altro"))}function I1(){jr(),_e("verso","pianta");let n=yi.pianta;if(Kr()){let t=Xn(0,318,262),[e,i]=zi(t,Xn(0,0,6));n={p:t,yaw:e,pit:i}}rs(n.p,n.yaw,n.pit,0,()=>Yn("pianta"),os("pianta"))}function L1(n=9500,t){Yn("ingresso"),Rn={t:0,ms:_i?1:n,a:yi.campo.s},xi=ns=0,Oi=os("altro"),t||setTimeout(()=>Sc(!0),_i?0:n*.3),_e("verso","campo")}function D1(){jr();let n=yi.tunnel;rs(n.p,n.yaw,n.pit,0,()=>{ns=xi=0,Yn("lobby")},os("altro"))}var dn=Ce(0,0,0),E2=Ce(0,0,0),Tc=(n,t,e)=>(dn.set(n,t,e).project(Wt),dn.z>1?null:[(dn.x*.5+.5)*He,(.5-dn.y*.5)*Oe]);function $o(n,t,e){dn.set(n/He*2-1,1-t/Oe*2,.5).unproject(Wt).sub(Wt.position).normalize();let i=Wt.position,s=Bi(Wt.fov)/Oe,r=pn?20:12,o=null,a=1e9;for(let c of Ns){let u=c.x-i.x,h=c.y+.6-i.y,f=c.z-i.z,p=u*dn.x+h*dn.y+f*dn.z;if(p<1.2||p>1200)continue;let d=Math.sqrt(Math.max(0,u*u+h*h+f*f-p*p)),v=Math.max(.34,p*s*r);if(d>v)continue;let m=p+d/v*2.2+(c.occ&&!e?1.2:0);m<a&&(a=m,o=c)}return!o||o.occ&&!e||(dn.y<0?-(i.y-.12)/dn.y:1e9)<a-6?null:o}function Sp(n){let t={};for(let s of vi[n.s])(t[s.f]||=[]).push(s);let e=null,i=1e9;for(let s in t){let r=t[s].sort((o,a)=>o.n-a.n);for(let o=0;o+sr<=r.length;o++){let a=!0,l=0;for(let c=0;c<sr&&a;c++){let u=r[o+c],h=r[o+c-1];(u.occ||c&&(u.n!==h.n+1||Math.hypot(u.x-h.x,u.z-h.z)>.9))&&(a=!1),l+=Math.hypot(u.x-n.x,(u.y-n.y)*1.4,u.z-n.z)}a&&l<i&&(i=l,e=r.slice(o,o+sr))}}return e||[n]}var N1=n=>Math.round(Math.hypot(n.x-Ie.centro[0],n.z-Ie.centro[1])),U1=n=>{let e=n.x-Ie.centro[0],i=n.z-Ie.centro[1],s=e*Math.cos(.1088)-i*Math.sin(.1088),r=e*Math.sin(.1088)+i*Math.cos(.1088);return Math.round(Math.hypot(s,52-Math.abs(r)))},wp=()=>{at.sel.value=Ge.length&&te!=="seduto"?{x:Ge[0].i,y:Ge[Ge.length-1].i}:{x:-9,y:-9}};function yc(n){at.zs.value!==n&&(at.zs.value=n,_e("settoreSopra",n))}function xh(n,t){if(Ge=t?n:Sp(n),wp(),at.sop.value=-9,te==="settore"){let e=Ge[Ge.length>>1],i=Tc(e.x,e.y+.6,e.z),s=Kr()?Oe*.52:Oe-90;if(!i||i[0]<(Kr()?30:450)||i[0]>He-50||i[1]<140||i[1]>s){let[r,o]=zi(Wt.position,Ce(e.x,e.y+.6,e.z));Sn=Fe(Jr(ce.yaw,r),-.42,.42),hn=Fe(o-ce.pit,-.26,.24)}}_e("scelti",Ge),ar(660,.05)}function jr(){Qr=!1,ii=0,Ye&&Ye.via(),Ge=[],at.sel.value={x:-9,y:-9},at.sop.value=-9,Ls=-1,at.zat.value=-9,yc(-9)}function Tp(n){let t=Ie.zone[n>>1],e=Ce(...t),i=Ce(0,0,0),s=0;for(let a of vi[n])a.f>8&&a.f<27&&(i.x+=a.x,i.y+=a.y,i.z+=a.z,s++);i.multiplyScalar(1/s),e.x+=(i.x-e.x)*.1,e.z+=(i.z-e.z)*.1;{let a=or(e);if(/^(Tribuna|Poltrone)/.test(vi[n].z)){let l=36/a.d;e.copy(Xn(a.u*l,15.5,a.c+(a.v-a.c)*l))}}let[r,o]=zi(e,i);return{p:e,yaw:r,pit:o+.01}}function vh(n,t){if(n=(n+44)%44,Ds[n]&&!Ds[n].liberi)if(te==="settore"&&[1,43].includes((n-Ls+44)%44)){let r=(n-Ls+44)%44===1?1:43;for(;!Ds[n].liberi;)n=(n+r)%44}else{_e("pieno",n);return}let e=te==="settore",i=t?Ge:[];jr(),Ge=i,Ls=n,at.zat.value=n;let s=Tp(n);_e("verso","settore",n),rs(s.p,s.yaw,s.pit,e?900:0,()=>{Yn("settore"),wp()},os("settore")),i.length&&(at.sel.value={x:i[0].i,y:i[i.length-1].i})}function Ac(n){let t=Ce(n.x,n.y+1.22,n.z),e=Ce(Ie.centro[0],0,Ie.centro[1]);t.addScaledVector(Ce(e.x-t.x,0,e.z-t.z).normalize(),.12);let[i,s]=zi(t,e.clone().multiplyScalar(.75).addScaledVector(t,.25).setY(.5));return{p:t,yaw:i,pit:s}}function F1(n=Ge){if(!n.length)return;Ge=n;let t=Ac(n[n.length>>1]);at.zat.value=-9,at.sel.value={x:-9,y:-9},_e("verso","seduto"),rs(t.p,t.yaw,t.pit,0,()=>{Yn("seduto"),_e("seduto",n)},os("seduto"))}var Ap=n=>{let[t,e]=zi(ce.p,n);Qr=!0,Sn=Jr(ce.yaw,t),hn=e-ce.pit};function O1(n,t){let e=Ce(n.x,n.y+1.22,n.z),i=or(e),s=t.clone().sub(e),r=s.length();s.normalize();let o=Xn(0,0,i.c).setY(0),a=Ce(o.x-e.x,0,o.z-e.z).normalize();if(s.x*a.x+s.z*a.z<.12)return!1;for(let l=6;l<Math.min(r-6,330);l+=3){let c=e.clone().addScaledVector(s,l),u=or(c);if(u.d>49&&u.d<85&&u.u<0&&Math.abs(u.v)<72&&c.y>17.5&&c.y<22.8||u.d>50&&u.d<82&&c.y<2.4+(u.d-50)*.44)return!1}return!0}var ss=0,_h=115,yh=9e3;function Th(n,t=115,e=9e3){if(!n){if(ss){ss=0;for(let s=0;s<5;s++)ei[s]=Is?1:0}return}let i=at.onda.value;i.x=_i?900:0,i.y=_c(n.x-Ie.centro[0],n.z-Ie.centro[1]),i.z=i.w=_i?1:0,_h=t,yh=e,ss=1,window.__cinepresa||(fn=Math.min(fn,is*.72)),bc++;for(let s=0;s<4;s++)ei[s]=.085;ei[4]=.05,Ap(Mp([0,3,0]))}function B1(n){if(_e("momento",n),n===3)return Is=!0,Rp(),Th(Ge[Ge.length>>1]||Ns[0],150,1500);if(ss=0,n===1){bc++,Is=!0,_e("luci",!0);for(let t=0;t<4;t++)ei[t]=t===1?.11:.05;ei[4]=.8,ar(150,.04,.3)}else Is=!1,Sc(!0)}var Ye=null;function z1(n,t){let e=Ge[Ge.length>>1];if(!e)return;let i=or(Ce(e.x,0,e.z)),s=Xn(0,0,i.c),r=Ce(e.x-s.x,0,e.z-s.z).normalize(),o=Ce(r.z,0,-r.x),a=(M,E,w)=>Ce(e.x+o.x*M+r.x*w,e.y+E,e.z+o.z*M+r.z*w),l=Kr(),c=n==="bar"?l?56:32:l?58:46,u=2*Math.atan(Math.tan(Bi(c/2))*He/Oe),h=1;if(!n){ii=0,Ye.mostra(!1,!0);let M=Ac(e);rs(M.p,M.yaw,M.pit,t||900,()=>Yn("seduto"),os("seduto"));return}let f,p,d;if(n==="bar"){let M=Math.max(.56,.13629999999999998/Math.tan(u/2));p=a(0,.452,-.44),d=a(0,.452+.066,-.44),f=a(0,.66+Math.max(0,M-.6)*.9,Math.min(.24,-.44+M))}else{let M={maglia:.6,sciarpa:1.42,cuscino:.5}[n],E={maglia:.76,sciarpa:.3,cuscino:.42}[n],w=Math.max(M*(l?1.34:1.1)/2/Math.tan(u/2)/h,E/2/Math.tan(Bi(c/2))/((l?.56:.6)*(window.__vetr||1)));f=a(0,.98,.36),p=a(0,n==="cuscino"?.86:.98-.03*w,.36-w)}d||=p;let[v,m]=zi(f,d);Ye.metti(n,p,Math.atan2(r.x,r.z),f.distanceTo(p)*Math.tan(u/2)*1.05+{maglia:.36,sciarpa:.72,cuscino:.28,bar:.15}[n],{p:f,y:v,b:m});let g=ii>0;Ye.mostra(!0,!0),ii=f.distanceTo(d),Qr=!1,rs(f,v,m,t||(g?760:1100),()=>Yn("seduto"),c)}var ii=0,Yr=0,Mh=1,k1=.011;function G1(n,t){let e=sr;sr=n;let i=null,s=1e9;return vi.forEach((r,o)=>{let a=Ds[o];if(!(t==="torre"&&!a.torre||t==="colle"&&r.z!=="Curva Bulgarelli"||t==="centro"&&r.z!=="Tribuna"))for(let l of r){if(l.occ||l.n%3)continue;let c=.1088,u=l.x-Ie.centro[0],h=l.z-Ie.centro[1],f=Math.abs(u*Math.sin(c)+h*Math.cos(c)),p=Math.abs(u*Math.cos(c)-h*Math.sin(c)),d=t==="vicino"?(r.z==="Distinti"?0:40)+Math.abs(l.f-6)*2+Math.abs(f-20)*1.2:t==="colle"?p*1.1+Math.abs(l.f-30)*1.2:f*1.1+Math.abs(l.f-(t==="torre"?26:23))*1.3;if(d<s-.01){let v=Sp(l);v.length===n&&v.every(m=>Math.abs(m.f-l.f)<2)&&(s=d,i=v)}}}),sr=e,i}var Ds=[];function V1(){let n=Ie.centro;vi.forEach((t,e)=>{let i=t.reduce((a,l)=>a+l.x-n[0],0)/t.length,s=t.reduce((a,l)=>a+l.z-n[1],0)/t.length,r=[76.4-i,-7.2-s],o=Math.abs(Math.atan2(-s,-i)-Math.atan2(r[1],r[0]));o=Math.min(o,2*Ui-o),Ds[e]={k:e,nome:Yo[e],zona:t.z,liberi:t.filter(a=>!a.occ).length,coperto:/^(Tribuna|Poltrone)/.test(t.z),colle:t.z==="Curva Bulgarelli",torre:o<Bi(38)&&Math.hypot(...r)>60}})}var jn=new tn(56,1,.12,9e3);jn.rotation.order="YXZ";function Ep(n,t,e=56){let i=Math.min(n.width,on.W),s=Math.min(n.height,on.H);jn.aspect=i/s,jn.fov=e,jn.position.copy(t.p),jn.rotation.set(t.pit,t.yaw,0),jn.updateProjectionMatrix(),jn.updateMatrixWorld(!0);let r=at.occhio.value.clone(),o=at.scelta.value,a=at.zs.value,l=at.sel.value,c=at.sop.value,u=Ps.material.uniforms.px,h=u.value,f=[...at.luce.value],p=at.tetto.value,d=es.visible,v=ti.visible;at.tetto.value=0,ti.visible=!1,Ye&&Ye.mostra(!1),at.occhio.value.copy(jn.position),at.scelta.value=0,at.zs.value=-9,at.sel.value={x:-9,y:-9},at.sop.value=-9;for(let M=0;M<5;M++)at.luce.value[M]=1;u.value=s/2/Math.tan(Bi(e/2)),es.visible=!1,_p(jn.position);let m=Li>0;for(let M=1;M<=4;M++)at.seme.value.x=M*.618%1,at.seme.value.y=M*.755%1,jn.setViewOffset(i,s,Mc(M,2)-.5,Mc(M,3)-.5,i,s),on.scatta(ni,jn,{w:i,h:s,n:M,esp:1.62,altrove:!0});jn.clearViewOffset(),on.mostra(0,[0,0,i,s]),n.getContext("2d").drawImage(wn.domElement,0,wn.domElement.height-s,i,s,0,0,n.width,n.height),wn.setViewport(0,0,on.W,on.H),at.occhio.value.copy(r),at.scelta.value=o,at.zs.value=a,at.sel.value=l,at.sop.value=c;for(let M=0;M<5;M++)at.luce.value[M]=f[M];u.value=h,es.visible=d,at.tetto.value=p,ti.visible=v,Ye&&Ye.mostra(!0),m?on.mostra(xc%61):Fi=2}var Mc=(n,t)=>{let e=1,i=0;for(;n>0;)e/=t,i+=e*(n%t),n=Math.floor(n/t);return i},pc=null;function H1(n,t){pc=t?{tela:n,posa:Ac(t)}:null}var ei=[0,0,0,0,0],be=null,mi,Zo,qr;function Cp(){let n=be.sampleRate*4,t=be.createBuffer(1,n,be.sampleRate),e=t.getChannelData(0),i=0;for(let r=0;r<n;r++)i=(i+.02*(Math.random()*2-1))/1.02,e[r]=i*3.2;for(let r=0;r<4e3;r++)e[r]=gi(e[n-4e3+r],e[r],r/4e3);let s=be.createBufferSource();return s.buffer=t,s.loop=!0,s}function W1(){if(be){let t=mi.gain.value<.01;mi.gain.linearRampToValueAtTime(t?.42:0,be.currentTime+.4),be.resume(),_e("suono",t);return}be=new AudioContext,mi=be.createGain(),mi.gain.value=0,mi.gain.linearRampToValueAtTime(.42,be.currentTime+2.5),mi.connect(be.destination);let n=Cp();qr=be.createBiquadFilter(),qr.type="bandpass",qr.frequency.value=320,qr.Q.value=.5,Zo=be.createGain(),Zo.gain.value=.25,n.connect(qr).connect(Zo).connect(mi),n.start(),_e("suono",!0)}function ar(n,t,e=.12){if(!be)return;let i=be.createOscillator(),s=be.createGain(),r=be.currentTime;i.frequency.value=n,s.gain.setValueAtTime(t,r),s.gain.exponentialRampToValueAtTime(1e-4,r+e),i.connect(s).connect(mi),i.start(),i.stop(r+e)}function q1(){if(!be)return;ar(58,.28,.42),ar(1900,.02,.04);let n=Cp(),t=be.createBiquadFilter(),e=be.createGain(),i=be.currentTime;t.type="lowpass",t.frequency.value=900,e.gain.setValueAtTime(.26,i),e.gain.exponentialRampToValueAtTime(.001,i+.22),n.connect(t).connect(e).connect(mi),n.start(),n.stop(i+.3)}function Rp(){if(!be)return;let n=be.currentTime+.05,t=be.createGain(),e=be.createOscillator(),i=be.createGain();e.frequency.value=31,i.gain.value=90,e.connect(i),t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.035,n+.03),t.gain.setValueAtTime(.035,n+.62),t.gain.linearRampToValueAtTime(0,n+.74);for(let s of[2780,2925]){let r=be.createOscillator();r.frequency.value=s,i.connect(r.frequency),r.connect(t),r.start(n),r.stop(n+.8)}e.start(n),e.stop(n+.8),t.connect(mi)}var bc=0;function Sc(n,t){if(ss=0,n===Is&&!t)return;Is=n;let e=++bc;_e("luci",n),[0,2,1,3,4].forEach((i,s)=>setTimeout(()=>{e===bc&&(ei[i]=n?1:0,t||q1())},t||_i?0:s*(n?430:130)))}var Ko=Y("scena"),ir=new Map,bh=0,Sh=0,Jo=0,mc=0;function Cs(n,t,e){if(!n){cc&&_e("sopra",null),at.sop.value=-9,cc=null;return}cc!==n&&(cc=n,at.sop.value=n.i??-9),_e("sopra",n,t,e)}Ko.addEventListener("pointerdown",n=>{ir.set(n.pointerId,n),bh=n.clientX,Sh=n.clientY,Jo=0,Rs=!0,Qr=!1,n.pointerType==="mouse"&&Ko.setPointerCapture(n.pointerId),wh.classList.add("giro")});addEventListener("pointermove",n=>{if(Rs&&ir.has(n.pointerId)){if(ir.set(n.pointerId,n),ir.size>1){let[s,r]=[...ir.values()],o=Math.hypot(s.clientX-r.clientX,s.clientY-r.clientY);mc&&Ah((mc-o)*.12),mc=o,Jo=99;return}let t=n.clientX-bh,e=n.clientY-Sh;if(bh=n.clientX,Sh=n.clientY,Jo+=Math.abs(t)+Math.abs(e),Jo<5||ii&&Ye?.gira(t*.0085))return;let i=Bi(Wt.fov)/Oe*1.15;te!=="volo"&&te!=="lobby"&&(Sn+=t*i,hn+=e*i,_e("girato")),Cs(null);return}if(n.target!==Ko||n.pointerType!=="mouse"||te==="volo"){n.target!==Ko&&Cs(null);return}ji=[n.clientX,n.clientY]});var Pp=n=>{ir.delete(n.pointerId),mc=0,!(!Rs||ir.size)&&(Rs=!1,wh.classList.remove("giro"),ii&&Ye?.lascia(),n.type==="pointerup"&&Jo<7&&te!=="volo"&&X1(n.clientX,n.clientY))};addEventListener("pointerup",Pp);addEventListener("pointercancel",Pp);var Ip=(n,t)=>{if(dn.set(n/He*2-1,1-t/Oe*2,.5).unproject(Wt).sub(Wt.position).normalize(),dn.y>-.012)return null;let e=-(Wt.position.y-.12)/dn.y,i=Wt.position.x+dn.x*e,s=Wt.position.z+dn.z*e,r=.1088,o=i-Ie.centro[0],a=s-Ie.centro[1],l=o*Math.cos(r)-a*Math.sin(r),c=o*Math.sin(r)+a*Math.cos(r);return Math.abs(l)<37&&Math.abs(c)<54?Ce(i,1.75,s):null},gc=()=>(te==="viaggio"||te==="libero")&&Is;function X1(n,t){if(te==="settore"){let e=$o(n,t);if(e&&e.s===Ls)return xh(e);let i=$o(n,t,!0);i&&i.s!==Ls&&vh(i.s);return}if(te==="pianta"){let e=$o(n,t,!0);if(e){vh(e.s),ar(440,.05);return}}if(gc()&&Wt.position.y<60){let e=Ip(n,t);if(e){jr();let[i]=zi(Wt.position,e);_e("verso","prato"),rs(e,Wt.position.y>5?i:ce.yaw+ts,-.01,0,()=>{Yn("libero"),_e("luogo","prato")},os("altro")),ar(330,.05)}}}var Ah=n=>{if(ii)return;let[t,e]=te==="seduto"?[24,72]:te==="settore"?[18,48]:[30,66];Oi=Fe(Oi+n,t,Kr()?e+12:e),_e("zoom",Oi)};Ko.addEventListener("wheel",n=>{n.preventDefault(),te==="viaggio"?ns=Fe(ns+Fe(n.deltaY,-90,90)*42e-5,.12,1):te!=="volo"&&te!=="lobby"&&te!=="ingresso"&&Ah(n.deltaY*.03)},{passive:!1});addEventListener("resize",bp);addEventListener("keydown",n=>{if(/INPUT|SELECT|TEXTAREA/.test(n.target.tagName))return;let t={ArrowLeft:.28,ArrowRight:-.28}[n.key];t&&!n.target.closest?.("[role=radiogroup],[role=group]")&&(Sn+=t,n.preventDefault())});var Lp=!1,uc=0,Xo=null,dh=0,Li=0,xc=0,Es=2.6,is=1,fn=1,Ni=16,hc=0,Wr=null,pp=0,Y1=pn?18:24;function rr(n,t){let e=n>1||window.__cinepresa,i=on.W/He,s=0,r=0;if(Yr>.01&&n>1){let o=n+(window.__lente||0),a=o*2.399963,l=Math.sqrt(o*.618034%1)*k1*Yr*(Mh<.9?.55:1),c=Oe/2/Math.tan(Bi(Wt.fov/2))/Mh;s=Math.cos(a)*l,r=Math.sin(a)*l,Wt.position.addScaledVector(dn.set(1,0,0).applyQuaternion(Wt.quaternion),s).addScaledVector(dn.set(0,1,0).applyQuaternion(Wt.quaternion),r),Wt.updateMatrixWorld(),s*=-c,r*=c}Wt.setViewOffset(He,Oe,er+s+(e?(Mc(n%64+1,2)-.5)/i:0),nr+r+(e?(Mc(n%64+1,3)-.5)/i:0),He,Oe),at.seme.value.x=n*.618034%1,at.seme.value.y=n*.754878%1,_p(Wt.position),es.visible=Wt.position.y<3.6,ti.material.uniforms.px.value=Ps.material.uniforms.px.value=on.H*t/2/Math.tan(Bi(Wt.fov/2)),on.scatta(ni,Wt,{q:t,n,esp:Es})}function $1(n,t){if(!(window.__cinepresa||document.visibilityState!=="visible")){if(Ni+=(Math.min(n,60)-Ni)*.14,Wr){++Wr.n>22&&(Ni>Wr.e*.93&&(fn=Wr.q,pp=t+6e3),Wr=null);return}Ni>18.8&&fn>is*.55&&t>pp?(Wr={q:fn,e:Ni,n:0},fn=Math.max(is*.55,fn*Fe(Math.sqrt(16.7/Ni),.68,.88)),hc=0):Ni<17.4?++hc>70&&fn<is*(ss?.8:1)&&(fn=Math.min(is,fn*1.06),hc=0):hc=0}}function Dp(n){requestAnimationFrame(Dp);let t=n-fp||16,e=Math.min(.05,t/1e3);fp=n;let i=d=>1-Math.exp(-e*d),s=d=>Fe(d*d*d*(d*(d*6-15)+10));if(te==="lobby"){let d=yi.tunnel;ce.p.copy(d.p),ce.yaw=d.yaw,ce.pit=d.pit,_i||(ce.p.y+=Math.sin(n/2600)*.018,ce.p.z+=Math.sin(n/3900)*.05,ce.yaw+=Math.sin(n/5200)*.012)}else if(Rn){Rn.t=Fe(Rn.t+e*1e3/Rn.ms);let d=Rn.t,v=gi(d*d*(3-2*d),s(d),.35);xi=ns=Rn.a*v;let m=Dn[0],g=Dn[1];ce.p.lerpVectors(m.p,g.p,v);let M=m.p.distanceTo(g.p)*v,E=Math.sin(Ui*d)*.022;ce.p.y+=Math.sin(M*4.4)*E,ce.yaw=gi(m.yaw,g.yaw,v)+Math.sin(M*2.2)*E*.1,ce.pit=gi(m.pit,g.pit+.05*Math.sin(Ui*Fe((d-.3)/.7)),v),_e("corsa",d),d>=1&&(Rn=null,xi=ns=yi.campo.s,Yn("viaggio"),_e("luogo","campo"))}else if(te==="viaggio"){let d=ns-xi;xi+=d*i(_i?30:2.6),Math.abs(d)<2e-5&&(xi=ns),C1(xi,ce),Math.abs(d)>.004&&!Rs&&(Sn*=1-i(2.2),hn*=1-i(2.2))}else if(te==="volo"&&di){di.t=Fe(di.t+e*1e3/di.ms);let d=di.t,v=s(d);di.c?di.c.getPointAt(v,ce.p):ce.p.lerpVectors(pi.p,Zr.p,v);let m=s(Fe((d-.06)/(di.pr||.88)));if(ce.yaw=gi(pi.yaw,Zr.yaw,m),ce.pit=gi(pi.pit,Zr.pit,m),d>=1){let g=di.dopo;di=null,g&&g()}}hn=Fe(hn,-1.35-ce.pit,1.4-ce.pit),te==="settore"&&(Sn=Fe(Sn,-.42,.42),hn=Fe(hn,-.26,.24)),te==="pianta"&&(Sn=Fe(Sn,-.5,.5),hn=Fe(hn,-.3,.5)),te==="seduto"&&(Sn=Fe(Sn,-1.75,1.75),hn=Fe(hn,-.75-ce.pit,.75-ce.pit));let r=Rs?14:Qr?2.4:7;ts+=(Sn-ts)*i(Rn?4:r),As+=(hn-As)*i(Rn?4:r),Rn&&!Rs&&(Sn*=1-i(.9),hn*=1-i(.9)),er+=(fc*He-er)*i(4),nr+=(dc*Oe-nr)*i(4),Math.abs(fc*He-er)<.05&&(er=fc*He),Math.abs(dc*Oe-nr)<.05&&(nr=dc*Oe),Di+=(Oi-Di)*i(Qr?2.2:4),Math.abs(Oi-Di)<.004&&(Di=Oi),Wt.fov!==Di&&(Wt.fov=Di,Ps.material.uniforms.px.value=on.H/2/Math.tan(Bi(Di/2))),Math.abs(Sn-ts)<2e-5&&(ts=Sn),Math.abs(hn-As)<2e-5&&(As=hn),Wt.position.copy(ce.p),Wt.rotation.set(ce.pit+As,ce.yaw+ts,0),Wt.setViewOffset(He,Oe,er,nr,He,Oe),Wt.updateMatrixWorld(),at.occhio.value.copy(Wt.position);let o=at.luce.value;for(let d=0;d<5;d++)o[d]+=(ei[d]-o[d])*i(ei[d]>o[d]?7:9),ei[d]===1&&o[d]>.2&&o[d]<.7&&(o[d]*=.94+Math.random()*.1),Math.abs(ei[d]-o[d])<.002&&(o[d]=ei[d]);{let d=(o[0]+o[1]+o[2]+o[3])*.25,v=ss?3.1:d<.02?7.5:gi(2.5,1.62,Fe(d*1.4)),m=v>Es?1.1:1.9;Es+=(v-Es)*i(_i?30:m),Math.abs(v-Es)<.002&&(Es=v)}if(at.scelta.value+=((at.zat.value>=0?1:0)-at.scelta.value)*i(4),at.scelta.value<.002&&at.zat.value<0&&(at.scelta.value=0),at.scelta.value>.998&&at.zat.value>=0&&(at.scelta.value=1),ji&&!Rs){if(te==="settore"){let d=$o(...ji);d&&d.s===Ls?Cs(d,...ji):Cs(null)}else if(te==="pianta"||gc()){let d=te==="pianta"&&$o(...ji,!0);d?(yc(d.s),Cs({settore:d.s},...ji)):(yc(-9),Wt.position.y<60&&gc()&&Ip(...ji)?Cs({prato:1},...ji):Cs(null))}ji=0}if(Zo){let d=Fe(Wt.position.y/60),v=or(Wt.position),m=v.u<-41&&Math.abs(v.v)<3&&Wt.position.y<4,g=v.u<0&&v.d>50&&Math.abs(v.v)<66;Zo.gain.setTargetAtTime(m?.05:g?.1:.13+.34*d,be.currentTime,.7),qr.frequency.setTargetAtTime(m?130:g?240:340+420*d,be.currentTime,.7)}if(pc&&!(window.__sotto>1||window.__sotto<0)){let d=pc;pc=null,Ep(d.tela,d.posa)}_e("ciclo",n,ce.yaw+ts,ce.pit+As);let a=Wt.position,l=Wt.quaternion,c=a.x*7+a.y*13+a.z*17+(l.x*3+l.y*5+l.z*7+l.w)*400+Wt.fov*3+at.scelta.value*9+at.sop.value*.37+at.sel.value.x*.11+at.sel.value.y*.13+He*.3+Oe*.7+Es*5+at.zs.value*.7+at.zat.value*1.3+er*.9+nr*1.1+uc*.31+at.tetto.value*19;for(let d=0;d<5;d++)c+=o[d]*(d+3)*5;{let d=at.onda.value;if(ss){if(d.z=Math.min(1,d.z+e*2.2),d.x+=e*_h*(1+Math.min(1.1,d.x/260)),d.x>380&&(d.w=Math.min(1,d.w+e*.6)),d.x>900&&d.x-e*_h*3<900&&_e("ondaPiena"),d.x>yh){let v=yh<1600;Th(null),v&&_e("momento",2)}}else d.z>0&&(d.z=d.z<.004?0:d.z*(1-i(3.2)))}{let d=at.acc.value,v=at.zs.value,m=te==="pianta"||te==="settore"||te==="volo"||gc();uc=0;for(let M=0;M<44;M++){let E=m?v===M&&te!=="settore"?1:Xo?.[M]&&te!=="settore"?.42:0:0;d[M]+=(E-d[M])*i(E>d[M]?9:6),Math.abs(E-d[M])<.004&&(d[M]=E),uc+=d[M]*(M+1)}ti.visible=at.onda.value.z>0||uc>0;let g=te==="pianta"&&(Xo&&[...Array(44).keys()].some(M=>Xo[M]&&Ds[M].coperto)&&!Xo[9]||v>=0&&Ds[v]?.coperto)?1:0;at.tetto.value+=(g-at.tetto.value)*i(g?3.4:5),Math.abs(g-at.tetto.value)<.003&&(at.tetto.value=g)}let u=!pn&&!_i&&te!=="volo"&&!ii&&Z1(),h=Ye&&Ye.ciclo(e,n,Wt);at.vento.value=n/1e3;{let d=ii&&te==="seduto"?1:0;ii&&(Mh=ii),Yr+=(d-Yr)*i(d?3:7),Math.abs(d-Yr)<.01&&(Yr=d)}let f=window.__sotto;if(f<0)return;if(Lp&&!f){Fi=2;return}if(f){at.ora.value=n/1e3,rr(f,1),f===1&&(dh=c),on.mostra(++xc%61);return}let p=Fi>0||h||ss||at.onda.value.z>0||Math.abs(c-dh)>1e-5||Ge.length&&te==="settore";Fi&&Fi--,dh=c,p?(Li=1,at.ora.value=n/1e3,rr(1,fn),on.mostra(++xc%61),$1(t,n)):(Li<=Y1||u)&&(Li===1&&fn<1&&(Li=0),Li=u?Math.min(Li+1,9):Li+1,rr(Math.max(1,Li),u?is*.85:1),on.mostra(xc%61),Li===2&&(Ni=Math.min(Ni,17))),ph++,n-mh>1e3&&(window.__fps=ph*1e3/(n-mh),ph=0,mh=n),window.__q=fn}var ph=0,mh=0,Qr=!1,Z1=()=>{let n=Xn(63,28,0),t=Tc(n.x,n.y,n.z);return!!t&&t[0]>-40&&t[0]<He+40&&t[1]>-60&&t[1]<Oe&&Wt.position.distanceTo(n)<140};async function Np(){await _1(),A1(),V1(),bp(),fn=is;let n=yi.tunnel;ce.p.copy(n.p),ce.yaw=n.yaw,ce.pit=n.pit,Di=Oi=os("altro"),Wt.fov=Di,Wt.position.copy(ce.p),Wt.rotation.set(ce.pit,ce.yaw,0),Wt.updateProjectionMatrix(),Wt.updateMatrixWorld(),at.occhio.value.copy(Wt.position),Ye.maglia($r.image,$r.image,""),ti.visible=!0,Ye.scalda(!0);for(let t of["campo","tribuna","pianta","torre"]){let e=yi[t];Wt.position.copy(e.p),Wt.rotation.set(e.pit,e.yaw,0),Wt.updateMatrixWorld(),at.occhio.value.copy(e.p);for(let i=0;i<5;i++)at.luce.value[i]=1;rr(1,1),await new Promise(i=>setTimeout(i,0))}Ye.scalda(!1),ti.visible=!1;for(let t=0;t<5;t++)at.luce.value[t]=0;Es=7.5,_e("carico",1),await document.fonts.ready,Yn("lobby"),requestAnimationFrame(Dp)}var z={ridisegna(){Fi=2},pausa(n){Lp=n},siVede:O1,locale:Xn,onda:Th,momento:B1,vetrina:z1,riscalda(){ii||te!=="seduto"||(Ye.scalda(!0),rr(1,.4),Ye.scalda(!1),Fi=2)},get ogg(){return Ye},filtra(n){Xo=n,Fi=2},V:Ce,luogo:P1,pianta:I1,parti:L1,lobby:D1,settore:vh,siedi:F1,scegli:xh,migliori:G1,scatta:Ep,anteprima:H1,posaPosto:Ac,posaSettore:Tp,guarda:Ap,luci:Sc,suono:W1,tocco:ar,fischio:Rp,evid:yc,inVista:Tc,metri:N1,allaPorta:U1,nelMondo:Mp,mira:zi,giraCorto:Jr,zoom:Ah,lascia:jr,LUO:yi,INFO:Ds,salta(){Rn&&(Rn.t=Math.max(Rn.t,.999),Sc(!0))},spazio(n,t){fc=n,dc=t},prepara(){},quanti(n){sr=n,Ge.length&&xh(Ge[0])},fov(n){Oi=n},get modo(){return te},get acceso(){return Is},get scelti(){return Ge},set scelti(n){Ge=n},get attivo(){return Ls},get pV(){return xi},get W(){return He},get H(){return Oe},get SET(){return vi},get POSTI(){return Ns},get NOMI(){return Yo},get D(){return Ie},get cam(){return Wt},get suonoAcceso(){return!!be&&mi.gain.value>.01},tel:pn,calmo:_i};window.__48={U:at,mac:on,S:ni,R:wn,quiete:()=>!0,scarica:()=>0,lT:ei,vai:rs,M:z,cam:Wt,POSTI:()=>Ns,stato:()=>({modo:te,pV:xi,q:fn,ema:+Ni.toFixed(1),scelti:Ge.map(n=>[n.s,n.f,n.n])}),inVista:Tc,ms(n=30,t=1){let e=wn.getContext(),i=new Uint8Array(4),s=()=>{wn.setRenderTarget(null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i)};rr(1,t),on.mostra(0),s();let r=performance.now();for(let o=0;o<n;o++)rr(1,t),on.mostra(0),s();return Fi=2,+((performance.now()-r)/n).toFixed(2)}};var Qo={0:"0111010001100111010111001100010111 0",1:"00100011000010000100001000010001110",2:"01110100010000100010001000100011111",3:"11111000100010000010000011000101110",4:"00010001100101010010111110001000010",5:"11111100001111000001000011000101110",6:"00110010001000011110100011000101110",7:"11111000010001000100010000100001000",8:"01110100011000101110100011000101110",9:"01110100011000101111000010001001100","-":"00000000000000011111000000000000000","\u2013":"00000000000000011111000000000000000",":":"0010100"," ":"0000000","\u20AC":"00110010001111001000111100100000110"};Qo[0]="01110100011001110101110011000101110";var Up="http://www.w3.org/2000/svg";function $n(n,t,{passo:e=1,ritardo:i=16}={}){if(t=String(t),n._t===t)return;let s=!n._t;n._t=t,n.setAttribute("aria-label",t),n.setAttribute("role","img");let r=0,o=[];for(let l of t){let c=Qo[l]??Qo[" "],u=c.length===7?1:5;for(let h=0;h<c.length;h++)o.push([r+h%u,Math.floor(h/u),c[h]==="1"]);r+=u+1}let a=n.firstElementChild;if(!a||a._n!==o.length||a._w!==r){a=document.createElementNS(Up,"svg"),a.setAttribute("viewBox",`-.1 -.1 ${r-1+.2} 7.2`),a.setAttribute("aria-hidden","true"),a._n=o.length,a._w=r;for(let[l,c]of o){let u=document.createElementNS(Up,"circle");u.setAttribute("cx",l+.5),u.setAttribute("cy",c+.5),u.setAttribute("r",.39),a.append(u)}n.replaceChildren(a)}[...a.children].forEach((l,c)=>{let u=o[c][2];l.style.transitionDelay=(s||n._lento?(o[c][0]*3+o[c][1])*i:0)+"ms",s?requestAnimationFrame(()=>requestAnimationFrame(()=>l.classList.toggle("su",u))):l.classList.toggle("su",u)})}function Eh(n){if(!n.children.length)for(let s=0;s<48;s++)n.append(document.createElement("i"));let t=[...n.children],e=t.map((s,r)=>r).sort((s,r)=>s%8+Math.floor(s/8)*1.7-(r%8+Math.floor(r/8)*1.7)),i=-1;return s=>{s=Math.max(0,Math.min(48,Math.round(s))),s!==i&&(i=s,e.forEach((r,o)=>t[r].classList.toggle("su",o<s)))}}var Ch=(n,t,e,i,s,r,o)=>{let a=0;for(let l of String(t)){let c=Qo[l]??Qo[" "],u=c.length===7?1:5;for(let h=0;h<c.length;h++){let f=c[h]==="1";!f&&!o||(n.fillStyle=f?r:o,n.beginPath(),n.arc(e+(a+h%u+.5)*s,i+(Math.floor(h/u)+.5)*s,s*.39,0,7),n.fill())}a+=u+1}return(a-1)*s};var to=function(n,t){let s=n,r=jo[t],o=null,a=0,l=null,c=[],u={},h=function(x,_){a=s*4+17,o=(function(A){let y=new Array(A);for(let S=0;S<A;S+=1){y[S]=new Array(A);for(let P=0;P<A;P+=1)y[S][P]=null}return y})(a),f(0,0),f(a-7,0),f(0,a-7),v(),d(),g(x,_),s>=7&&m(x),l==null&&(l=w(s,r,c)),M(l,_)},f=function(x,_){for(let A=-1;A<=7;A+=1)if(!(x+A<=-1||a<=x+A))for(let y=-1;y<=7;y+=1)_+y<=-1||a<=_+y||(0<=A&&A<=6&&(y==0||y==6)||0<=y&&y<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=y&&y<=4?o[x+A][_+y]=!0:o[x+A][_+y]=!1)},p=function(){let x=0,_=0;for(let A=0;A<8;A+=1){h(!0,A);let y=Fs.getLostPoint(u);(A==0||x>y)&&(x=y,_=A)}return _},d=function(){for(let x=8;x<a-8;x+=1)o[x][6]==null&&(o[x][6]=x%2==0);for(let x=8;x<a-8;x+=1)o[6][x]==null&&(o[6][x]=x%2==0)},v=function(){let x=Fs.getPatternPosition(s);for(let _=0;_<x.length;_+=1)for(let A=0;A<x.length;A+=1){let y=x[_],S=x[A];if(o[y][S]==null)for(let P=-2;P<=2;P+=1)for(let D=-2;D<=2;D+=1)P==-2||P==2||D==-2||D==2||P==0&&D==0?o[y+P][S+D]=!0:o[y+P][S+D]=!1}},m=function(x){let _=Fs.getBCHTypeNumber(s);for(let A=0;A<18;A+=1){let y=!x&&(_>>A&1)==1;o[Math.floor(A/3)][A%3+a-8-3]=y}for(let A=0;A<18;A+=1){let y=!x&&(_>>A&1)==1;o[A%3+a-8-3][Math.floor(A/3)]=y}},g=function(x,_){let A=r<<3|_,y=Fs.getBCHTypeInfo(A);for(let S=0;S<15;S+=1){let P=!x&&(y>>S&1)==1;S<6?o[S][8]=P:S<8?o[S+1][8]=P:o[a-15+S][8]=P}for(let S=0;S<15;S+=1){let P=!x&&(y>>S&1)==1;S<8?o[8][a-S-1]=P:S<9?o[8][15-S-1+1]=P:o[8][15-S-1]=P}o[a-8][8]=!x},M=function(x,_){let A=-1,y=a-1,S=7,P=0,D=Fs.getMaskFunction(_);for(let C=a-1;C>0;C-=2)for(C==6&&(C-=1);;){for(let O=0;O<2;O+=1)if(o[y][C-O]==null){let k=!1;P<x.length&&(k=(x[P]>>>S&1)==1),D(y,C-O)&&(k=!k),o[y][C-O]=k,S-=1,S==-1&&(P+=1,S=7)}if(y+=A,y<0||a<=y){y-=A,A=-A;break}}},E=function(x,_){let A=0,y=0,S=0,P=new Array(_.length),D=new Array(_.length);for(let F=0;F<_.length;F+=1){let Z=_[F].dataCount,H=_[F].totalCount-Z;y=Math.max(y,Z),S=Math.max(S,H),P[F]=new Array(Z);for(let At=0;At<P[F].length;At+=1)P[F][At]=255&x.getBuffer()[At+A];A+=Z;let K=Fs.getErrorCorrectPolynomial(H),dt=ta(P[F],K.getLength()-1).mod(K);D[F]=new Array(K.getLength()-1);for(let At=0;At<D[F].length;At+=1){let J=At+dt.getLength()-D[F].length;D[F][At]=J>=0?dt.getAt(J):0}}let C=0;for(let F=0;F<_.length;F+=1)C+=_[F].totalCount;let O=new Array(C),k=0;for(let F=0;F<y;F+=1)for(let Z=0;Z<_.length;Z+=1)F<P[Z].length&&(O[k]=P[Z][F],k+=1);for(let F=0;F<S;F+=1)for(let Z=0;Z<_.length;Z+=1)F<D[Z].length&&(O[k]=D[Z][F],k+=1);return O},w=function(x,_,A){let y=Fp.getRSBlocks(x,_),S=Op();for(let D=0;D<A.length;D+=1){let C=A[D];S.put(C.getMode(),4),S.put(C.getLength(),Fs.getLengthInBits(C.getMode(),x)),C.write(S)}let P=0;for(let D=0;D<y.length;D+=1)P+=y[D].dataCount;if(S.getLengthInBits()>P*8)throw"code length overflow. ("+S.getLengthInBits()+">"+P*8+")";for(S.getLengthInBits()+4<=P*8&&S.put(0,4);S.getLengthInBits()%8!=0;)S.putBit(!1);for(;!(S.getLengthInBits()>=P*8||(S.put(236,8),S.getLengthInBits()>=P*8));)S.put(17,8);return E(S,y)};u.addData=function(x,_){_=_||"Byte";let A=null;switch(_){case"Numeric":A=J1(x);break;case"Alphanumeric":A=K1(x);break;case"Byte":A=Q1(x);break;case"Kanji":A=j1(x);break;default:throw"mode:"+_}c.push(A),l=null},u.isDark=function(x,_){if(x<0||a<=x||_<0||a<=_)throw x+","+_;return o[x][_]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let x=1;for(;x<40;x++){let _=Fp.getRSBlocks(x,r),A=Op();for(let S=0;S<c.length;S++){let P=c[S];A.put(P.getMode(),4),A.put(P.getLength(),Fs.getLengthInBits(P.getMode(),x)),P.write(A)}let y=0;for(let S=0;S<_.length;S++)y+=_[S].dataCount;if(A.getLengthInBits()<=y*8)break}s=x}h(!1,p())},u.createTableTag=function(x,_){x=x||2,_=typeof _>"u"?x*4:_;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+_+"px;",A+='">',A+="<tbody>";for(let y=0;y<u.getModuleCount();y+=1){A+="<tr>";for(let S=0;S<u.getModuleCount();S+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+x+"px;",A+=" height: "+x+"px;",A+=" background-color: ",A+=u.isDark(y,S)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},u.createSvgTag=function(x,_,A,y){let S={};typeof arguments[0]=="object"&&(S=arguments[0],x=S.cellSize,_=S.margin,A=S.alt,y=S.title),x=x||2,_=typeof _>"u"?x*4:_,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-title":null;let P=u.getModuleCount()*x+_*2,D,C,O,k,F="",Z;for(Z="l"+x+",0 0,"+x+" -"+x+",0 0,-"+x+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=S.scalable?"":' width="'+P+'px" height="'+P+'px"',F+=' viewBox="0 0 '+P+" "+P+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=y.text||A.text?' role="img" aria-labelledby="'+R([y.id,A.id].join(" ").trim())+'"':"",F+=">",F+=y.text?'<title id="'+R(y.id)+'">'+R(y.text)+"</title>":"",F+=A.text?'<description id="'+R(A.id)+'">'+R(A.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',O=0;O<u.getModuleCount();O+=1)for(k=O*x+_,D=0;D<u.getModuleCount();D+=1)u.isDark(O,D)&&(C=D*x+_,F+="M"+C+","+k+Z);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},u.createDataURL=function(x,_){x=x||2,_=typeof _>"u"?x*4:_;let A=u.getModuleCount()*x+_*2,y=_,S=A-_;return iy(A,A,function(P,D){if(y<=P&&P<S&&y<=D&&D<S){let C=Math.floor((P-y)/x),O=Math.floor((D-y)/x);return u.isDark(O,C)?0:1}else return 1})},u.createImgTag=function(x,_,A){x=x||2,_=typeof _>"u"?x*4:_;let y=u.getModuleCount()*x+_*2,S="";return S+="<img",S+=' src="',S+=u.createDataURL(x,_),S+='"',S+=' width="',S+=y,S+='"',S+=' height="',S+=y,S+='"',A&&(S+=' alt="',S+=R(A),S+='"'),S+="/>",S};let R=function(x){let _="";for(let A=0;A<x.length;A+=1){let y=x.charAt(A);switch(y){case"<":_+="&lt;";break;case">":_+="&gt;";break;case"&":_+="&amp;";break;case'"':_+="&quot;";break;default:_+=y;break}}return _},L=function(x){x=typeof x>"u"?2:x;let A=u.getModuleCount()*1+x*2,y=x,S=A-x,P,D,C,O,k,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},H="";for(P=0;P<A;P+=2){for(C=Math.floor((P-y)/1),O=Math.floor((P+1-y)/1),D=0;D<A;D+=1)k="\u2588",y<=D&&D<S&&y<=P&&P<S&&u.isDark(C,Math.floor((D-y)/1))&&(k=" "),y<=D&&D<S&&y<=P+1&&P+1<S&&u.isDark(O,Math.floor((D-y)/1))?k+=" ":k+="\u2588",H+=x<1&&P+1>=S?Z[k]:F[k];H+=`
`}return A%2&&x>0?H.substring(0,H.length-A-1)+Array(A+1).join("\u2580"):H.substring(0,H.length-1)};return u.createASCII=function(x,_){if(x=x||1,x<2)return L(_);x-=1,_=typeof _>"u"?x*2:_;let A=u.getModuleCount()*x+_*2,y=_,S=A-_,P,D,C,O,k=Array(x+1).join("\u2588\u2588"),F=Array(x+1).join("  "),Z="",H="";for(P=0;P<A;P+=1){for(C=Math.floor((P-y)/x),H="",D=0;D<A;D+=1)O=1,y<=D&&D<S&&y<=P&&P<S&&u.isDark(C,Math.floor((D-y)/x))&&(O=0),H+=O?k:F;for(C=0;C<x;C+=1)Z+=H+`
`}return Z.substring(0,Z.length-1)},u.renderTo2dContext=function(x,_){_=_||2;let A=u.getModuleCount();for(let y=0;y<A;y++)for(let S=0;S<A;S++)x.fillStyle=u.isDark(y,S)?"black":"white",x.fillRect(S*_,y*_,_,_)},u};to.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};to.createStringToBytes=function(n,t){let e=(function(){let s=ey(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),h=r(),f=String.fromCharCode(l<<8|c),p=u<<8|h;a[f]=p,o+=1}if(o!=t)throw o+" != "+t;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var An={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},jo={L:1,M:0,Q:3,H:2},Us={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Fs=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case Us.PATTERN000:return function(a,l){return(a+l)%2==0};case Us.PATTERN001:return function(a,l){return a%2==0};case Us.PATTERN010:return function(a,l){return l%3==0};case Us.PATTERN011:return function(a,l){return(a+l)%3==0};case Us.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Us.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Us.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Us.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=ta([1],0);for(let l=0;l<o;l+=1)a=a.multiply(ta([1,Os.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case An.MODE_NUMBER:return 10;case An.MODE_ALPHA_NUM:return 9;case An.MODE_8BIT_BYTE:return 8;case An.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case An.MODE_NUMBER:return 12;case An.MODE_ALPHA_NUM:return 11;case An.MODE_8BIT_BYTE:return 16;case An.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case An.MODE_NUMBER:return 14;case An.MODE_ALPHA_NUM:return 13;case An.MODE_8BIT_BYTE:return 16;case An.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1){let p=0,d=o.isDark(h,f);for(let v=-1;v<=1;v+=1)if(!(h+v<0||a<=h+v))for(let m=-1;m<=1;m+=1)f+m<0||a<=f+m||v==0&&m==0||d==o.isDark(h+v,f+m)&&(p+=1);p>5&&(l+=3+p-5)}for(let h=0;h<a-1;h+=1)for(let f=0;f<a-1;f+=1){let p=0;o.isDark(h,f)&&(p+=1),o.isDark(h+1,f)&&(p+=1),o.isDark(h,f+1)&&(p+=1),o.isDark(h+1,f+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(h,f)&&!o.isDark(h,f+1)&&o.isDark(h,f+2)&&o.isDark(h,f+3)&&o.isDark(h,f+4)&&!o.isDark(h,f+5)&&o.isDark(h,f+6)&&(l+=40);for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,h)&&!o.isDark(f+1,h)&&o.isDark(f+2,h)&&o.isDark(f+3,h)&&o.isDark(f+4,h)&&!o.isDark(f+5,h)&&o.isDark(f+6,h)&&(l+=40);let c=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1)o.isDark(f,h)&&(c+=1);let u=Math.abs(100*c/a/a-50)/5;return l+=u*10,l},s})(),Os=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),ta=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Os.gexp(Os.glog(i.getAt(o))+Os.glog(s.getAt(a)));return ta(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Os.glog(i.getAt(0))-Os.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Os.gexp(Os.glog(s.getAt(a))+r);return ta(o,0).mod(s)},i},Fp=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},i=function(s,r){switch(r){case jo.L:return n[(s-1)*4+0];case jo.M:return n[(s-1)*4+1];case jo.Q:return n[(s-1)*4+2];case jo.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let u=o[c*3+0],h=o[c*3+1],f=o[c*3+2];for(let p=0;p<u;p+=1)l.push(t(h,f))}return l},e})(),Op=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},J1=function(n){let t=An.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(o){return e.length},i.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},K1=function(n){let t=An.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},Q1=function(n){let t=An.MODE_8BIT_BYTE,e=n,i=to.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},j1=function(n){let t=An.MODE_KANJI,e=n,i=to.stringToBytes;(function(o,a){let l=i(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Bp=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},ty=function(){let n=0,t=0,e=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)i+="="}},s.toString=function(){return i},s},ey=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|o(l.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},ny=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,u,h){s[u*e+c]=h},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let u=2,h=a(u);c.writeByte(u);let f=0;for(;h.length-f>255;)c.writeByte(255),c.writeBytes(h,f,255),f+=255;c.writeByte(h.length-f),c.writeBytes(h,f,h.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let u=c,h=0,f=0,p={};return p.write=function(d,v){if(d>>>v)throw"length over";for(;h+v>=8;)u.writeByte(255&(d<<h|f)),v-=8-h,d>>>=8-h,f=0,h=0;f=d<<h|f,h=h+v},p.flush=function(){h>0&&u.writeByte(f)},p},a=function(c){let u=1<<c,h=(1<<c)+1,f=c+1,p=l();for(let M=0;M<u;M+=1)p.add(String.fromCharCode(M));p.add(String.fromCharCode(u)),p.add(String.fromCharCode(h));let d=Bp(),v=o(d);v.write(u,f);let m=0,g=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let M=String.fromCharCode(s[m]);m+=1,p.contains(g+M)?g=g+M:(v.write(p.indexOf(g),f),p.size()<4095&&(p.size()==1<<f&&(f+=1),p.add(g+M)),g=M)}return v.write(p.indexOf(g),f),v.write(h,f),v.flush(),d.toByteArray()},l=function(){let c={},u=0,h={};return h.add=function(f){if(h.contains(f))throw"dup key:"+f;c[f]=u,u+=1},h.size=function(){return u},h.indexOf=function(f){return c[f]},h.contains=function(f){return typeof c[f]<"u"},h};return r},iy=function(n,t,e){let i=ny(n,t);for(let a=0;a<t;a+=1)for(let l=0;l<n;l+=1)i.setPixel(l,a,e(l,a));let s=Bp();i.write(s);let r=ty(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},zp=to,P2=to.stringToBytes;var Te=1080,si=1920,as=1452,kp="#f3f1ea",Ec="#0b0f1d",Gp=(n,t,e,i,s)=>{n.beginPath(),n.moveTo(t,e+s),n.lineTo(t,e+i/2),n.arc(t+i/2,e+i/2,i/2,Math.PI,0),n.lineTo(t+i,e+s),n.closePath()},Ne=(n,t,e,i,s,r={})=>{n.font=`${r.p||600} ${s}px Mona`,n.letterSpacing=(r.l??-s*.045)+"px",n.fillStyle=r.c||Ec,n.textAlign=r.a||"left",n.fillText(t,e,i,r.m),n.textAlign="left"};function Vp(n,t,e,i,s,r,o){n.save(),n.translate(e,i),n.lineWidth=1.1,n.strokeStyle=r,n.globalAlpha=o;for(let a=0;a<40;a++){let l=(49+a*.72)*s,c=42*s;n.beginPath(),n.moveTo(-l,-c),n.arc(0,-c,l,Math.PI,0),n.lineTo(l,c),n.arc(0,c,l,0,Math.PI),n.closePath(),n.stroke()}n.restore()}function Hp(n){n.beginPath(),n.moveTo(44,0),n.lineTo(Te-44,0),n.arcTo(Te,0,Te,44,44),n.lineTo(Te,as-26),n.arc(Te,as,26,-Math.PI/2,Math.PI/2,!0),n.lineTo(Te,si-44),n.arcTo(Te,si,Te-44,si,44),n.lineTo(44,si),n.arcTo(0,si,0,si-44,44),n.lineTo(0,as+26),n.arc(0,as,26,Math.PI/2,-Math.PI/2,!0),n.lineTo(0,44),n.arcTo(0,0,44,0,44),n.closePath()}function Wp(n,t,e,i,s){n.width=Te,n.height=si;let r=n.getContext("2d");r.save(),Hp(r),r.clip(),r.fillStyle=kp,r.fillRect(0,0,Te,si);let o=r.createLinearGradient(0,0,Te,as*.72);o.addColorStop(0,"#b3132c"),o.addColorStop(.48,"#4a1240"),o.addColorStop(1,"#14307f"),r.fillStyle=o,r.fillRect(0,0,Te,1010);let a=r.createRadialGradient(Te*.86,60,20,Te*.86,60,760);a.addColorStop(0,"rgba(255,120,110,.55)"),a.addColorStop(1,"rgba(255,120,110,0)"),r.fillStyle=a,r.fillRect(0,0,Te,1010),Vp(r,null,Te/2,470,7.4,"#fff",.2);let l=70,c=196,u=940,h=814;if(r.save(),Gp(r,l,c,u,h),r.clip(),r.fillStyle="#05070d",r.fillRect(l,c,u,h),e){let _=Math.max(u/e.width,h/e.height),A=e.width*_,y=e.height*_;r.drawImage(e,l+(u-A)/2,c+(h-y)*.55,A,y)}r.restore(),r.lineWidth=5,r.strokeStyle="rgba(255,255,255,.92)",Gp(r,l,c,u,h+20),r.stroke(),r.fillStyle=kp,r.fillRect(0,1010,Te,si-1010);let f=(_,A)=>{let y=Math.min(82/_.width,112/_.height),S=_.width*y,P=_.height*y;r.drawImage(_,A+(82-S)/2,50+(112-P)/2,S,P)};i&&f(i,66),s&&f(s,164);let p=s?272:166;Ne(r,t.stadio,p,100,34,{c:"#fff"}),Ne(r,t.citta,p,142,30,{c:"rgba(255,255,255,.72)",p:500}),Ne(r,t.giorno,Te-70,100,34,{c:"#fff",a:"right"}),Ne(r,t.ora,Te-70,142,30,{c:"rgba(255,255,255,.72)",p:500,a:"right"}),Ne(r,t.casa,66,1112,92,{l:-5.4,p:660}),Ne(r,t.ospite,66,1200,92,{l:-5.4,p:660,c:"#c01a33"}),Ne(r,t.settore,Te-70,1086,40,{a:"right",m:430}),Ne(r,t.tariffa,Te-70,1134,32,{a:"right",p:500,c:"rgba(11,15,29,.6)"}),Ne(r,t.prezzo,Te-70,1194,40,{a:"right"});let d=17.2,v=1262;Ne(r,"Fila",70,v+168,30,{p:500,c:"rgba(11,15,29,.6)"}),Ch(r,t.fila,70,v,d,Ec,"rgba(11,15,29,.09)"),Ne(r,"Posto",400,v+168,30,{p:500,c:"rgba(11,15,29,.6)"}),Ch(r,t.posto,400,v,d,"#c01a33","rgba(192,26,51,.10)"),t.nome&&Ne(r,"A nome di",716,v+168,30,{p:500,c:"rgba(11,15,29,.6)"});let m=(t.nome||"").trim().split(/\s+/),g=m.shift()||"",M=m.join(" ");Ne(r,g,716,v+52,46,{m:300}),Ne(r,M,716,v+104,46,{m:300}),r.strokeStyle="rgba(11,15,29,.42)",r.lineWidth=4,r.setLineDash([3,15]),r.lineCap="round",r.beginPath(),r.moveTo(48,as),r.lineTo(Te-48,as),r.stroke(),r.setLineDash([]),Vp(r,null,300,1700,5.4,Ec,.07);let E=zp(0,"M");E.addData(t.codiceTesto),E.make();let w=E.getModuleCount(),R=340/w,L=Te-70-340,x=1514;r.fillStyle=Ec;for(let _=0;_<w;_++)for(let A=0;A<w;A++)E.isDark(_,A)&&(r.beginPath(),r.roundRect(L+A*R+.4,x+_*R+.4,R-.8,R-.8,R*.28),r.fill());if(Ne(r,t.breve,70,1560,58,{l:-3.2,m:560}),t.extra){let _=1668;for(let A of t.extra.split("  ").slice(0,3))Ne(r,A,70,_,25,{p:560,m:600,c:"rgba(11,15,29,.72)"}),_+=33}Ne(r,`Fila ${t.fila}, posto ${t.posto}`,70,1620,44,{p:500,c:"rgba(11,15,29,.72)"}),Ne(r,t.codice,70,1784,34,{p:560}),Ne(r,"Biglietto dimostrativo, non d\xE0 accesso allo stadio.",70,1834,26,{p:500,l:-.4,c:"rgba(11,15,29,.62)",m:560}),Ne(r,"Concept non ufficiale.",70,1870,26,{p:500,l:-.4,c:"rgba(11,15,29,.62)"}),r.restore()}function qp(n,t,e,i){n.width=Te,n.height=si;let s=n.getContext("2d");s.save(),Hp(s),s.clip();let r=s.createLinearGradient(0,0,Te,si);r.addColorStop(0,"#14307f"),r.addColorStop(.55,"#2b1440"),r.addColorStop(1,"#a5132b"),s.fillStyle=r,s.fillRect(0,0,Te,si);let o=5.05,a=Te/2,l=790;Ne(s,"Sei qui",70,150,92,{c:"#fff",l:-5}),Ne(s,`${t.metri} metri dal centro del campo`,72,208,36,{c:"rgba(255,255,255,.75)",p:500}),s.save(),s.translate(a,l);for(let c of e)s.beginPath(),c.p.forEach((u,h)=>s[h?"lineTo":"moveTo"](u[0]*o,u[1]*o)),s.closePath(),s.fillStyle=c.k===i.k?"#fff":"rgba(255,255,255,.16)",s.fill();s.rotate(-.1088),s.strokeStyle="rgba(255,255,255,.6)",s.lineWidth=2.5,s.strokeRect(-34*o,-52*o,68*o,104*o),s.beginPath(),s.moveTo(-34*o,0),s.lineTo(34*o,0),s.moveTo(9.15*o,0),s.arc(0,0,9.15*o,0,7),s.stroke(),s.rotate(.1088),s.strokeStyle="#ff5a66",s.lineWidth=5,s.setLineDash([2,13]),s.lineCap="round",s.beginPath(),s.moveTo(i.x*o,i.z*o),s.lineTo(0,0),s.stroke(),s.setLineDash([]),s.fillStyle="#ff2f45",s.beginPath(),s.arc(i.x*o,i.z*o,17,0,7),s.fill(),s.lineWidth=6,s.strokeStyle="#fff",s.stroke(),s.restore(),s.strokeStyle="rgba(255,255,255,.5)",s.lineWidth=4,s.setLineDash([3,15]),s.lineCap="round",s.beginPath(),s.moveTo(48,as),s.lineTo(Te-48,as),s.stroke(),s.setLineDash([]),Ne(s,"Via Andrea Costa 174",70,1600,58,{c:"#fff",l:-3.2}),Ne(s,"40134 Bologna",70,1660,44,{c:"rgba(255,255,255,.75)",p:500}),Ne(s,t.codice,70,1834,34,{c:"#fff",p:560}),s.restore()}var Bs=document.body,ae=(n,t=document)=>t.querySelector(n),ln=(n,t=document)=>[...t.querySelectorAll(n)],xe=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.innerHTML=e),i},Mi=n=>new Promise(t=>setTimeout(t,n)),an=n=>n+" \u20AC",sy=()=>innerWidth<=800,ye="attesa",In=[{id:"juventus",ospite:"Juventus",giorno:"domenica 3 gennaio",corto:"dom 3 gennaio",ora:"20:45",quando:"2027-01-03T19:45:00Z",tinta:"#e9ecf2"},{id:"genoa",ospite:"Genoa",giorno:"sabato 9 gennaio",corto:"sab 9 gennaio",ora:"20:45",quando:"2027-01-09T19:45:00Z",tinta:"#2c5cf0"},{id:"atalanta",ospite:"Atalanta",giorno:"venerd\xEC 22 gennaio",corto:"ven 22 gennaio",ora:"20:45",quando:"2027-01-22T19:45:00Z",tinta:"#1f6fe0"}],jp={"Curva San Luca":[28,16],"Curva Bulgarelli":[28,16],"Curva Ospiti":[30,30],"Distinti Laterali":[42,24],"Distinti Centrali":[50,28],"Tribuna Laterale":[60,32],Tribuna:[75,40],"Poltrone Gold":[120,90]},Zn=(n,t=0)=>jp[z.INFO[n.s].zona][t],Si=In.find(n=>!n.quando||new Date(n.quando)>Date.now())||In[2],bi=2,Lh="tutto";var Pn=null,oa={leggi(n){try{return JSON.parse(localStorage.getItem("dallara."+n))}catch{return null}},scrivi(n,t){try{t==null?localStorage.removeItem("dallara."+n):localStorage.setItem("dallara."+n,JSON.stringify(t))}catch{}}},aa={lobby:"lobby",ingresso:"saltaVolo",esplora:"dock",pianta:"pPianta",settore:"pSettore",seduto:"pSeduto",cassa:"pCassa",extra:"pExtra",dopo:"pDopo"},ea=Y("fondo");function Vh(){let n=Y(aa[ye]);if(!n?.classList.contains("pan")){ea.classList.remove("su");return}let t=ea.style,e=!ea.classList.contains("su");e&&(t.transition="opacity .4s"),t.left=n.offsetLeft+"px",t.top=n.offsetTop+"px",t.width=n.offsetWidth+"px",t.height=n.offsetHeight+"px",e&&(ea.offsetWidth,requestAnimationFrame(()=>t.transition=""));let i=ae(".az",n);ye==="seduto"&&i&&(t.setProperty("--ny",i.offsetTop-8+"px"),t.setProperty("--nx",i.offsetLeft-12+"px")),ea.classList.add("su")}new ResizeObserver(Vh).observe(Bs);{let n=new ResizeObserver(Vh);for(let t in aa)n.observe(Y(aa[t]))}ln("#momenti button").forEach(n=>n.onclick=()=>z.momento(+n.dataset.m));Tn("momento",n=>ln("#momenti button").forEach(t=>t.setAttribute("aria-checked",+t.dataset.m===n)));function Je(n){let t=ye;ye=n,Bs.dataset.vista=n;for(let i in aa){let s=Y(aa[i]);s.inert=i!==n,s.classList.toggle("on",i===n)}let e=sy();n==="pianta"?z.spazio(e?0:-.13,e?.08:0):n==="settore"?z.spazio(0,e?.1:.06):n==="cassa"?z.spazio(e?0:.15,e?.17:0):n==="extra"?z.spazio(0,e?.12:.1):z.spazio(0,n==="lobby"?e?.05:.08:e&&(n==="seduto"||n==="dopo")?.08:0),n!=="esplora"&&Oc(),n!=="settore"&&z.anteprima(null),n!=="dopo"&&t==="dopo"&&(ry(),clearTimeout(Gh),Bs.classList.remove("spettacolo")),Vh()}var la,ry=()=>{clearTimeout(la),z.onda(null),Fc&&Hh()},Xp;function no(n){let t=Y("avviso");t.textContent=n,t.classList.add("su"),clearTimeout(Xp),Xp=setTimeout(()=>t.classList.remove("su"),3400)}var oy=Eh(Y("faro48"));Tn("carico",n=>{oy(n*48),$n(Y("perc"),Math.round(n*100),{ritardo:0})});function ay(){let n=Y("gare");In.forEach((t,e)=>{let i=xe("button","gara");i.style.setProperty("--ospite",t.tinta),i.setAttribute("aria-label",`Bologna ${t.ospite}, ${t.giorno}, ${t.ora}`),i.setAttribute("role","radio"),i.dataset.i=e;let s=t.quando?Math.max(0,Math.round((new Date(t.quando).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5)):null;i.innerHTML=`<img class="sera" src="stemmi/sera-${t.id}.webp" alt=""><i class="luce"></i><span class="sfida"><img src="stemmi/bologna.png" alt=""><img src="stemmi/${t.id}.png" alt=""></span><span class="sotto2"><span class="chi2">Bologna<br>${t.ospite}</span><span class="lamp"></span><span class="qd">${t.giorno[0].toUpperCase()+t.giorno.slice(1)}</span></span>`;let r=ae(".lamp",i);s===null?r.replaceWith(xe("span","boh","Orario da definire")):$n(r,t.ora),i.onclick=()=>{if(Si===t)return tm();ra(t),z.tocco(520,.05)},i.onkeydown=o=>{let a={ArrowRight:1,ArrowLeft:-1}[o.key];if(a){o.preventDefault();let l=(e+a+In.length)%In.length;ra(In[l]),n.children[l].focus()}},i.onpointermove=o=>{let a=i.getBoundingClientRect();i.style.setProperty("--x",(o.clientX-a.left)/a.width),i.style.setProperty("--y",(o.clientY-a.top)/a.height)},n.append(i)}),ra(Si)}var Fc=null,Hh=()=>Fc?.userData.tabellone(Si.id,Si.ospite,Si.ora).then(()=>z.ridisegna());Tn("arredi",n=>{Fc=n,Hh()});function ra(n){Si=n;let t=In.indexOf(n);ln(".gara",Y("gare")).forEach((e,i)=>{e.setAttribute("aria-checked",i===t),e.tabIndex=i===t?0:-1;{let s=(i-t+In.length)%In.length;s>1&&(s-=In.length),e.style.setProperty("--d",s)}}),Y("avv").src=`stemmi/${n.id}.png`,ae("#gara b").textContent=`Bologna, ${n.ospite}`,Hh(),ae("#gara small").textContent=`${n.corto}, ${n.ora}`}function tm(){if(!z.suonoAcceso&&!oa.leggi("muto")&&z.suono(),Ic){let n=Ic;Ic=null,z.luci(!0),Je("ingresso"),nm(n);return}Je("ingresso"),z.parti()}Y("entra").onclick=tm;Y("saltaVolo").onclick=()=>z.salta();Y("casa").onclick=()=>{z.luci(!1),Je("lobby"),z.lobby(),em()};function em(){let n=Y("riprendi"),t=oa.leggi("biglietto");n.hidden=!t,t&&(n.textContent="Il tuo biglietto",n.onclick=()=>{Pn=t,Si=In.find(e=>e.id===t.gara)||Si,ra(Si),!z.suonoAcceso&&!oa.leggi("muto")&&z.suono(),z.luci(!0),Je("dopo"),Sm(),z.siedi(t.posti.map(e=>z.POSTI[e]))})}var Ic=null;function ly(){let n=location.hash.match(/posto=(\d+)-(\d+)-(\d+)-(\d)(?:&p=(\w+))?/);if(!n)return;let t=z.SET[+n[1]]?.filter(i=>i.f===+n[2]&&i.n>=+n[3]&&i.n<+n[3]+ +n[4]);if(!t?.length)return;let e=In.find(i=>i.id===n[5]);e&&ra(e),Ic=t,bi=t.length,ae("#lobby h1").textContent="Un amico ti invita allo stadio",ae("#entra span").textContent="Vedi il posto"}var nm=n=>{z.quanti(n.length),bi=n.length,Wh(),z.siedi(n)},cy=[["torre","Torre"],["alto","Dall\u2019alto"],["campo","Centrocampo"],["tribuna","Tribuna"],["curva","Curva Bulgarelli"],["sanluca","Curva San Luca"]];for(let[n,t]of cy){let e=xe("button","luogo",`<span class="ar"><img src="miniature/${n}.webp?2" alt="" width="132" height="165"></span>${t}`);e.dataset.n=n,e.onclick=()=>{z.luogo(n),z.tocco(330,.05)},Y("luoghi").append(e)}var im=n=>ln(".luogo").forEach(t=>t.setAttribute("aria-current",t.dataset.n===n));Y("versoPosto").onclick=()=>z.pianta();var Dh=[],Dc=[];function uy(){let n=z.nelMondo;Dh=[{p:n([69,33,-7.2]),n:"42",u:"metri",t:"Torre di Maratona",d:"Progetto di Giulio Ulisse Arata, 1929. Dalla Tribuna si vede di fronte.",b:"Posti con la torre davanti",f:"torre"},{p:z.V(-960,248,1449),n:"666",u:"archi",t:"Santuario di San Luca",d:"Il portico che porta al santuario passa accanto allo stadio.",b:"Posti con San Luca davanti",f:"colle"},{p:n([0,.4,0]),n:"1927",u:"29 maggio",t:"Centrocampo",d:"La prima partita dello stadio: Italia-Spagna 2 a 0.",b:"Posti vicini al campo",f:"vicino",alto:6}],Dc=[["Torre",n([76,30,-7])],["Tribuna",n([-70,16,0])],["Curva San Luca",n([-3,12,90])],["Curva Bulgarelli",n([6,12,-88])],["San Luca",z.V(-960,240,1449)]],Dh.forEach(t=>{let e=xe("button","punto","<i></i>");e.setAttribute("aria-label",t.t),e.onclick=()=>hy(t),t.e=e,Y("punti").append(e)}),Dc.forEach(t=>{t.e=xe("span","",t[0]),ae("#bussola .nomi").append(t.e)})}function hy(n){let t=Y("racconto");t.classList.add("on"),t.inert=!1,ae(".num",t).innerHTML='<span class="lamp"></span>',$n(ae(".lamp",t),n.n),ae("small",t).textContent=n.u,ae("p",t).innerHTML=`<b>${n.t}</b>${n.d}`;let e=ae(".se",t);e.textContent=n.b,e.onclick=()=>{Oc(),n.f==="vicino"?(z.pianta(),setTimeout(()=>Y("trova").click(),900)):(ca(n.f),z.pianta())},z.guarda(n.p),z.tocco(880,.04)}function Oc(){let n=Y("racconto");n.classList.remove("on"),n.inert=!0}ae(".x",Y("racconto")).onclick=Oc;var Yp=9;Tn("ciclo",(n,t)=>{let e=ye==="esplora"&&z.modo!=="volo";for(let i of Dh){let s=e&&(!i.alto||z.cam.position.y>i.alto)&&z.inVista(i.p.x,i.p.y,i.p.z),r=s&&s[0]>30&&s[0]<z.W-30&&s[1]>90&&s[1]<z.H-130;i.si!==r&&(i.si=r,i.e.classList.toggle("on",!!r),i.e.tabIndex=r?0:-1),r&&(i.e.style.transform=`translate(${s[0]}px,${s[1]}px)`)}if(Math.abs(t-Yp)>8e-4&&(ye==="esplora"||ye==="seduto"||ye==="dopo"||ye==="ingresso")){Yp=t;let i=ae("#bussola").clientWidth,s=i/2.6;ae("#bussola .tacche").style.backgroundPositionX=i/2+t*s+"px";let r=[];for(let o of Dc){let[a]=z.mira(z.cam.position,o[1]),l=-z.giraCorto(t,a)*s;o.d=Math.abs(l)<i*.44?l:null}for(let o of Dc){let a=o.d!==null&&!r.some(l=>Math.abs(l-o.d)<92);a&&r.push(o.d),o.e.style.opacity=a?1-Math.abs(o.d)/(i*.5):0,o.d!==null&&(o.e.style.transform=`translateX(${o.d+i/2}px) translateX(-50%)`)}}if(z.scelti.length&&ye==="settore"){let i=z.scelti[z.scelti.length>>1],s=z.inVista(i.x,i.y+1.1,i.z);Y("filo").style.opacity=s?1:0,s&&(Y("filo").style.transform=`translate(${s[0]}px,${s[1]}px)`)}else Y("filo").style.opacity!=="0"&&(Y("filo").style.opacity=0)});Tn("verso",(n,t)=>{ye==="ingresso"&&n==="campo"||(n==="pianta"?Je("pianta"):n==="settore"?(Je("settore"),xy(t)):n==="seduto"?ye!=="dopo"&&ye!=="cassa"&&Je("seduto"):ye!=="lobby"&&(Je("esplora"),im(n)))});Tn("luogo",n=>{ye==="ingresso"&&Je("esplora"),im(n)});Tn("modo",n=>{n==="lobby"&&ye==="attesa"&&Je("lobby")});Tn("luci",n=>Y("luci").setAttribute("aria-pressed",n));Tn("suono",n=>{Y("suono").setAttribute("aria-pressed",n),oa.scrivi("muto",n?null:1)});Y("luci").onclick=()=>z.luci(!z.acceso);Y("suono").onclick=()=>z.suono();var Cc={},na=-1,Rh;function fy(n,t,e){let i=Y("eti"),s=e?dy:i.offsetHeight,r=(e?py:i.offsetWidth)/2+12,o=Math.max(...["header","#momenti","#luoghi"].map(l=>{let c=ae(l);if(!c)return 0;let u=c.getBoundingClientRect(),h=getComputedStyle(c);return h.visibility==="hidden"||+h.opacity<.1||u.top>innerHeight*.3||l==="#luoghi"&&u.width<innerWidth*.6?0:u.bottom}))+8,a=t-22-s<o;i.classList.toggle("giu",a),i.style.transform=`translate(${Math.max(r,Math.min(innerWidth-r,n))}px,${a?Math.max(o,Math.min(t+26,innerHeight-s-12)):t-22}px) translate(-50%,${a?"0":"-100%"})`}var dy=198,py=224;Tn("sopra",(n,t,e)=>{let i=Y("eti"),s=ae("span",i),r=ae("canvas",i);if(!n){clearTimeout(Rh),i.classList.remove("su"),ye==="settore"&&!z.scelti.length&&Fh(null);return}r.hidden=!(n.settore!==void 0&&Cc[n.settore]),n.settore!==void 0&&z.INFO[n.settore].liberi&&(Cc[n.settore]?r.getContext("2d").drawImage(Cc[n.settore],0,0):na!==n.settore&&(na=n.settore,clearTimeout(Rh),Rh=setTimeout(()=>{let o=z.SET[na],a=o.filter(u=>u.f===20&&!u.occ),l=a[a.length>>1]||o.find(u=>!u.occ);if(!l)return;let c=xe("canvas");c.width=360,c.height=260,z.scatta(c,z.posaPosto(l),58),Cc[na]=c,i.classList.contains("su")&&(r.hidden=!1,r.getContext("2d").drawImage(c,0,0)),na=-1},140))),s.textContent=n.prato?"Cammina qui":n.settore!==void 0?z.INFO[n.settore].liberi?`${z.NOMI[n.settore]}, da ${an(Zn(z.SET[n.settore][0]))}`:"Settore ospiti":`Fila ${n.f}, posto ${n.n}`,i.classList.add("su"),fy(t,e,n.settore!==void 0&&!!z.INFO[n.settore].liberi),n.i!==void 0&&ye==="settore"&&!z.scelti.length&&Fh(n)});var my="http://www.w3.org/2000/svg",ia=(n,t)=>{let e=document.createElementNS(my,n);for(let i in t)e.setAttribute(i,t[i]);return e},sm=[];function gy(){let n=Y("settori"),t=z.D.centro,e=(r,o)=>[r*.9941+o*.1086,o*.9941-r*.1086],i=r=>r.map(o=>o[0].toFixed(1)+","+o[1].toFixed(1)).join(" ");for(let r of[[[-34,-52],[34,-52],[34,52],[-34,52]],[[-20.2,-52],[20.2,-52],[20.2,-35.5],[-20.2,-35.5]],[[-20.2,52],[20.2,52],[20.2,35.5],[-20.2,35.5]]])n.append(ia("polygon",{class:"erba",points:i(r.map(o=>e(...o)))}));n.append(ia("polyline",{class:"erba",points:i([e(-34,0),e(34,0)])}),ia("circle",{class:"erba",cx:0,cy:0,r:9.15})),z.SET.forEach((r,o)=>{let a={};r.forEach(m=>(a[m.f]||=[]).push(m));let l=Object.keys(a).map(Number).sort((m,g)=>m-g);for(let m of l)a[m].sort((g,M)=>g.n-M.n);let c=Math.max(...l.map(m=>a[m].length)),u=a[l[0]],h=a[l.filter(m=>a[m].length>c*.6).pop()],f=m=>[m.x-t[0],m.z-t[1]],p=[...u.map(f),...h.slice().reverse().map(f)],d=z.INFO[o];sm[o]={k:o,p};let v=ia("polygon",{class:"s "+d.zona.split(" ")[0],points:i(p),tabindex:0,role:"button","aria-label":`${d.nome}, da ${Zn(r[0])} euro, ${d.liberi} posti liberi`,"stroke-linejoin":"round"});d.el=v,v.onpointerenter=v.onfocus=()=>z.evid(o),v.onpointerleave=v.onblur=()=>z.evid(-9),d.liberi||(v.classList.add("ospiti"),v.setAttribute("aria-label",d.nome+", riservato ai tifosi ospiti")),v.onclick=()=>z.settore(o),v.onkeydown=m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),z.settore(o))},n.append(v)}),n.append(ia("path",{d:"M71-2V-9a5 5 0 0 1 10 0V-2Z",fill:"#f4f4f2",transform:"rotate(-6 76 -7)"}));let s=Y("zone");for(let[r,o,a]of[["Curva","Curve","Curva Bulgarelli"],["Distinti","Distinti","Distinti Laterali"],["Tribuna","Tribuna","Tribuna Laterale"],["Poltrone","Poltrone Gold","Poltrone Gold"]]){let l=xe("button","zona "+r,`<i></i><b>${o}</b><span>${an(jp[a][0])}</span>`);l.setAttribute("aria-pressed","false"),l.onclick=()=>ca(Lh===r?"tutto":r),l.dataset.z=r,s.append(l)}for(let[r,o]of[["torre","Torre davanti"],["colle","San Luca davanti"]]){let a=xe("button","zona vedi",`<b>${o}</b>`);a.setAttribute("aria-pressed","false"),a.dataset.z=r,a.onclick=()=>ca(Lh===r?"tutto":r),s.append(a)}}function ca(n){Lh=n,z.filtra(n==="tutto"?null:z.INFO.map(t=>t.liberi&&(t[n]===!0||t.zona.startsWith(n)))),ln(".zona").forEach(t=>t.setAttribute("aria-pressed",t.dataset.z===n)),z.INFO.forEach(t=>{let e=n==="tutto"||t[n]===!0||t.zona.startsWith(n);t.el.classList.toggle("no",!e),t.el.tabIndex=e?0:-1})}Tn("pieno",()=>no("Settore riservato ai tifosi ospiti"));Tn("settoreSopra",n=>{z.INFO.forEach(t=>t.el?.classList.toggle("on",t.k===n))});function Wh(){Y("nPersone").textContent=bi,z.quanti(bi),ae('[data-d="-1"]').disabled=bi<2,ae('[data-d="1"]').disabled=bi>5}ln("[data-d]").forEach(n=>n.onclick=()=>{bi=Math.max(1,Math.min(6,bi+ +n.dataset.d)),Wh(),Y("proposte").hidden||rm(),z.tocco(500,.04)});async function Bc(n,t,e=60){let i=z.posaPosto(n);z.prepara(i);for(let s=0;s<4;s++)await Mi(s?340:300),z.scatta(t,i,e);z.prepara(null)}var Nh=0;async function rm(){Y("trova").textContent="Torna alla pianta";let n=Y("proposte"),t=++Nh;n.hidden=!1,Y("pPianta").classList.add("conProposte"),n.replaceChildren();let e=[["centro","Centrali, vista torre"],["colle","Vista San Luca"],["vicino","Vicino al campo"]],i=[];for(let[s,r]of e){let o=z.migliori(bi,s);if(!o||i.some(l=>l.g[0]===o[0]))continue;let a=xe("button","prop",`<span class="ar"><canvas width="360" height="440"></canvas></span><b>${r}</b><span>${z.NOMI[o[0].s]}, fila ${o[0].f}</span><em>${an(Zn(o[0])*o.length)}</em>`);a.onclick=()=>{z.scegli(o,!0),z.siedi(o)},n.append(a),i.push({g:o,b:a})}for(let s of i){if(await Bc(s.g[s.g.length>>1],ae("canvas",s.b)),t!==Nh)return;s.b.classList.add("pronta")}}Y("trova").onclick=()=>{Y("proposte").hidden?rm():(Y("proposte").hidden=!0,Y("pPianta").classList.remove("conProposte"),Y("trova").textContent="Migliori posti disponibili",Nh++)};function xy(n){let t=z.INFO[n];Y("sNome").textContent=t.nome,z.scelti.length?am(z.scelti):Fh(null)}var qh=n=>n.length>1?`${n[0].n}\u2060\u2013\u2060${n[n.length-1].n}`:String(n[0].n),om=n=>qh(n).replace(/\u2060/g,""),Uh=null;function Fh(n){let t=z.attivo<0?0:z.attivo,e=n||z.SET[t].find(i=>i.f===20&&!i.occ);Y("siediti").disabled=Y("salvaPosto").disabled=!0,Y("anteT").textContent=n?`${z.allaPorta(n)} metri dalla porta`:"Scegli il seggiolino",$n(Y("cFila"),n?n.f:"--"),$n(Y("cPosto"),n?n.n:"--"),Y("cPostoL").textContent="Posto",Y("cPrezzo").textContent=an(Zn(e)),Y("cPrezzoL").textContent="a testa",Uh!==e&&(Uh=e,z.anteprima(Y("ante"),e))}function am(n){let t=n[n.length>>1];Y("siediti").disabled=Y("salvaPosto").disabled=!1,ae("#siediti span").textContent=n.length>1?"Prova i posti":"Prova il posto",Y("anteT").textContent=`${z.allaPorta(t)} metri dalla porta`,$n(Y("cFila"),n[0].f),$n(Y("cPosto"),om(n)),Y("cPostoL").textContent=n.length>1?"Posti":"Posto",Y("cPrezzo").textContent=an(Zn(t)*n.length),Y("cPrezzoL").textContent=n.length>1?`in ${n.length}`:"a testa",Uh=t,z.anteprima(Y("ante"),t),ua(),n.length<bi&&no(`Qui non ci sono ${bi} posti vicini`)}Tn("scelti",n=>{ye==="settore"&&n.length&&am(n)});Y("siediti").onclick=()=>z.siedi();Y("indietro").onclick=()=>{z.pianta()};Y("prima").onclick=()=>z.settore(z.attivo-1);Y("dopo").onclick=()=>z.settore(z.attivo+1);Tn("seduto",()=>{ye==="seduto"&&setTimeout(()=>eo.anticipa(),350)});var lm=n=>({campo:z.nelMondo([0,0,0]),porta:z.locale(0,1.2,(n.z>z.D.centro[1]?1:-1)*52),torre:z.locale(69,31,0),colle:z.V(-960,232,1449)});Tn("verso",n=>{if(n!=="seduto")return;let t=z.scelti,e=t[t.length>>1];{let i=lm(e);ln("[data-g]").forEach(s=>s.hidden=s.dataset.g!=="campo"&&!z.siVede(e,i[s.dataset.g]))}Y("eNome").textContent=z.NOMI[e.s],Y("eDove").textContent=`${z.allaPorta(e)} metri dalla porta, ${Math.round(e.y+1.2)} sopra il prato`,$n(Y("eFila"),t[0].f),$n(Y("ePosto"),om(t)),Y("ePostoL").textContent=t.length>1?"Posti":"Posto",ae("#prendi span").textContent=t.length>1?`Acquista, ${an(Zn(e)*t.length)}`:`Acquista, ${an(Zn(e))}`,ua()});ln("[data-g]").forEach(n=>n.onclick=()=>{let t=lm(z.scelti[0])[n.dataset.g];z.guarda(t),z.fov({campo:54,porta:30,torre:38,colle:26}[n.dataset.g]),z.tocco(620,.04)});Y("cambia").onclick=()=>{let n=z.scelti;z.settore(n[0].s,!0)};var ri=[],cm=n=>n.map(t=>t.i).join(".");function ua(){let n=z.scelti.length&&ri.some(e=>e.k===cm(z.scelti));Y("salvaPosto").setAttribute("aria-pressed",!!n),Y("salvaDaQui").setAttribute("aria-pressed",!!n);let t=Y("quantiCuori");t.hidden=!ri.length,t.textContent=ri.length}async function vy(){let n=z.scelti;if(!n.length)return;let t=cm(n),e=ri.findIndex(r=>r.k===t);if(e>=0){ri.splice(e,1),ua();return}if(ri.length>2){no("Puoi salvare al massimo tre posti"),Xh();return}let i={k:t,g:[...n]};ri.push(i),ua(),z.tocco(740,.05);let s=xe("canvas");s.width=600,s.height=760,await Bc(n[n.length>>1],s,62),i.img=s.toDataURL("image/jpeg",.86),no("Posto salvato"),z.modo==="settore"&&z.anteprima(Y("ante"),n[n.length>>1])}Y("salvaPosto").onclick=Y("salvaDaQui").onclick=vy;var $p=null,Oh;function cs(n,t){let e=Y(n);clearTimeout(Oh),z.pausa(!1),t&&n==="pBiglietto"&&(Oh=setTimeout(()=>z.pausa(!0),1300)),e.classList.toggle("on",t),e.inert=!t,Bs.classList.toggle("coperto",t),t?($p=document.activeElement,ae("button:not([disabled])",e)?.focus({preventScroll:!0})):$p?.focus?.({preventScroll:!0})}function Xh(){Y("avviso").classList.remove("su");let n=Y("confronto");n.replaceChildren(),ri.length||n.append(xe("p","vuoto","Salva i posti con il cuore per confrontarli qui."));for(let t of ri){let e=t.g[t.g.length>>1],i=xe("div","conf",`<span class="ar">${t.img?`<img src="${t.img}" alt="Vista da ${z.NOMI[e.s]}">`:""}</span><h3>${z.NOMI[e.s]}</h3><p>Fila ${t.g[0].f}, ${t.g.length>1?"posti":"posto"} ${qh(t.g)}<br>${z.allaPorta(e)} metri dalla porta</p><div class="az"><button class="pr"><span>${an(Zn(e)*t.g.length)}, scegli</span></button><button class="t x" aria-label="Togli"></button></div>`);ae(".pr",i).onclick=()=>{cs("pSalvati",!1),z.luci(!0),nm(t.g)},ae(".x",i).onclick=()=>{ri=ri.filter(s=>s!==t),ua(),Xh()},n.append(i)}n.style.setProperty("--n",Math.max(1,ri.length)),Y("pSalvati").classList.contains("on")||cs("pSalvati",!0)}Y("cuori").onclick=Xh;ae(".barra .x",Y("pSalvati")).onclick=()=>cs("pSalvati",!1);var Yh={home:["Home","#fff"],away:["Away","#1b2347"],third:["Third","#1b2347"]},um={forza:"Forza Bologna",bolognesi:"Bolognesi siamo noi",nettuno:"Nettuno"},_y=["S","M","L","XL","XXL"],Bh=["All'arrivo","Intervallo","Secondo tempo"],ls={maglia:99,sciarpa:14,cuscino:15,birra:6,crescentina:8},yy=()=>({maglia:null,sciarpa:null,cuscino:0,birra:0,crescentina:0,quando:1}),ee=yy(),Se={k:"home",nome:"",num:"",tg:"M"},hm="maglia",My={},sa=n=>My[n]||=new Promise(t=>{let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=`negozio/${n}.webp`}),zc=n=>[n.maglia&&[`Maglia ${Yh[n.maglia.k][0]}${n.maglia.nome||n.maglia.num?", "+[n.maglia.nome,n.maglia.num].filter(Boolean).join(" "):""}`,ls.maglia],n.sciarpa&&[`Sciarpa ${um[n.sciarpa]}`,ls.sciarpa],n.cuscino&&["Cuscino da stadio",ls.cuscino],n.birra&&[`${n.birra>1?n.birra+" birre":"Birra"}, ${Bh[n.quando].toLowerCase()}`,ls.birra*n.birra],n.crescentina&&[`${n.crescentina>1?n.crescentina+" crescentine":"Crescentina"}, ${Bh[n.quando].toLowerCase()}`,ls.crescentina*n.crescentina]].filter(Boolean),fm=n=>zc(n).reduce((t,e)=>t+e[1],0),eo=(()=>{let n=xe("canvas"),t=xe("canvas"),e=0,i=(o,a,l)=>{o._cucita=!1,o.width=1e3,o.height=1250;let h=o.getContext("2d");if(!a)return;let f=Math.min(1e3*.96/a.width,1250*.92/a.height),p=a.width*f,d=a.height*f,v=(1e3-p)/2,m=(1250-d)/2;h.drawImage(a,v,m,p,d),l&&l(h,v,m,p,d)},s=(o,a,l,c,u)=>{let h=Yh[Se.k][1],f=a+c*(Se.k==="away"?.47:.5),p=(Se.nome||"").toUpperCase(),d=document.createElement("canvas");d.width=1e3,d.height=1250;let v=d.getContext("2d");if(v.fillStyle=h,v.textAlign="center",v.textBaseline="alphabetic",p){let g=u*.082;v.font=`800 ${g}px Mona`;try{v.fontStretch="semi-condensed"}catch{}v.letterSpacing="3px";let M=v.measureText(p).width,E=c*.47;M>E&&(g*=E/M,v.font=`800 ${g}px Mona`),v.fillText(p,f,l+u*.215)}if(Se.num!==""){v.font=`850 ${u*.345}px Mona`;try{v.fontStretch="condensed"}catch{}v.letterSpacing="-4px",v.fillText(Se.num,f,l+u*.515)}v.globalCompositeOperation="source-atop";let m=v.createLinearGradient(a,0,a+c,0);[[.2,"rgba(0,0,0,.16)"],[.36,"rgba(0,0,0,0)"],[.62,"rgba(0,0,0,0)"],[.8,"rgba(0,0,0,.18)"]].forEach(g=>m.addColorStop(...g)),v.fillStyle=m,v.fillRect(0,0,1e3,1250),o.globalAlpha=.97,o.drawImage(d,0,0),o.globalAlpha=1},r="";return{async anticipa(){if(r===Se.k)return;let o=Se.k,[a,l]=await Promise.all([sa(o),sa(o+"-r")]);await Mi(60),i(n,a),await Mi(60),i(t,l||a,s),await Mi(60),z.ogg.maglia(n,t,o),r=o,await z.ogg.sciarpa(ee.sciarpa||"forza"),await Mi(50),await z.ogg.cuscino(),await z.ogg.bar(ee.birra,ee.crescentina),await Mi(50),z.riscalda()},async mostra(o,a){let l=++e,[c,u]=await Promise.all([sa(o),sa(o+"-r")]);l===e&&((r!==o||Se.nome||Se.num)&&(i(n,c),i(t,u||c,s),z.ogg.maglia(n,t,o),r=o),a!==void 0&&z.ogg.verso(a))},async stampa(){let o=await sa(Se.k+"-r");i(t,o,s),z.ogg.maglia(n,t,Se.k),z.ogg.verso(!0)},gira(){z.ogg.ruota()},get dietro(){return z.ogg.dietro}}})();function lr(){let n=z.scelti,t=n.reduce((e,i,s)=>e+Zn(i,0),0);Y("xDove").textContent=[n.length>1?`${n.length} posti`:"Posto",...zc(ee).map(e=>e[0])].join(", "),Y("xTot").textContent=an(t+fm(ee)),ln("#scelte button").forEach(e=>{let i=e.dataset.k;e.classList.toggle("preso",i==="bar"?!!(ee.birra||ee.crescentina):!!ee[i])})}var Rc=(n,t,e,i="fila3",s="")=>{let r=xe("div",i);return r.setAttribute("role","radiogroup"),r.setAttribute("aria-label",s),n.forEach(([o,a])=>{let l=xe("button","",a);l.setAttribute("role","radio"),l.setAttribute("aria-checked",o===t),l.dataset.v=o,l.onclick=()=>{ln("button",r).forEach(c=>c.setAttribute("aria-checked",c===l)),e(o),z.tocco(560,.04)},r.append(l)}),r},Zp=(n,t,e)=>{let i=xe("button","se largo");i.id="metti";let s=()=>{let r=!!ee[n];i.textContent=r?"Togli":"Aggiungi",i.classList.toggle("fatto",r)};return i.onclick=()=>{ee[n]?e():t(),s(),lr(),z.tocco(ee[n]?780:420,.06)},s(),i};function $h(n){hm=n,ln("#scelte button").forEach(i=>i.setAttribute("aria-selected",i.dataset.k===n));let t=Y("corpo");t.replaceChildren();let e=(i,s)=>t.append(xe("div","cosa",`<h3>${i}</h3><b>${s}</b>`));if(t.dataset.k=n,n==="maglia"){e("Maglia gara 26/27",an(ls.maglia)),t.append(Rc(Object.entries(Yh).map(([a,l])=>[a,l[0]]),Se.k,a=>{Se.k=a,ee.maglia&&(ee.maglia={...Se}),eo.mostra(a),lr()},"fila3","Quale maglia"));let i=xe("div","stampa2",'<label><span>Nome</span><input id="mNome" placeholder="Nome" type="text" maxlength="12" autocomplete="off" spellcheck="false"></label><label><span>Numero</span><input id="mNum" placeholder="N\xB0" type="text" inputmode="numeric" maxlength="2" autocomplete="off"></label>'),s=ae("#mNome",i),r=ae("#mNum",i);s.value=Se.nome,r.value=Se.num,s.oninput=()=>{Se.nome=s.value.replace(/[^\p{L} '’.-]/gu,""),s.value!==Se.nome&&(s.value=Se.nome),o()},r.oninput=()=>{Se.num=r.value.replace(/\D/g,""),r.value=Se.num,o()},s.onfocus=r.onfocus=()=>eo.stampa();let o=()=>{ee.maglia&&(ee.maglia={...Se}),eo.stampa(),lr()};t.append(i,Rc(_y.map(a=>[a,a]),Se.tg,a=>{Se.tg=a,ee.maglia&&(ee.maglia={...Se})},"fila3","Taglia"),Zp("maglia",()=>ee.maglia={...Se},()=>ee.maglia=null)),eo.mostra(Se.k,!!(Se.nome||Se.num)),z.vetrina("maglia")}if(n==="sciarpa"&&(e("Sciarpa jacquard",an(ls.sciarpa)),t.append(Rc(Object.entries(um).map(([i,s])=>[i,`<img src="negozio/sciarpa-${i}.webp" alt="">${s}`]),ee.sciarpa,i=>{ee.sciarpa=ee.sciarpa===i?null:i,ee.sciarpa||ln(".sciarpe button").forEach(s=>s.setAttribute("aria-checked",!1)),z.ogg.sciarpa(i),lr()},"sciarpe","Quale sciarpa")),z.ogg.sciarpa(ee.sciarpa||"forza"),z.vetrina("sciarpa")),n==="cuscino"&&(e("Cuscino We Are One",an(ls.cuscino)),t.append(xe("p","nota","Lo trovi gi\xE0 sul seggiolino."),Zp("cuscino",()=>ee.cuscino=1,()=>ee.cuscino=0)),z.ogg.cuscino(),z.vetrina("cuscino")),n==="bar"){e("Dal bar al posto","");for(let[i,s]of[["birra","Birra"],["crescentina","Crescentina e mortadella"]]){let r=xe("div","bar",`<img src="negozio/${i}.webp" alt=""><div><b>${s}</b><span>${an(ls[i])}</span></div><div class="passo" role="group" aria-label="${s}"><button aria-label="Uno in meno">\u2212</button><b>${ee[i]}</b><button aria-label="Uno in pi\xF9">+</button></div>`),[o,a]=ln("button",r),l=ae(".passo b",r),c=u=>{ee[i]=Math.max(0,Math.min(9,ee[i]+u)),l.textContent=ee[i],o.disabled=!ee[i],z.ogg.bar(ee.birra,ee.crescentina),lr(),z.tocco(u>0?700:420,.05)};o.disabled=!ee[i],o.onclick=()=>c(-1),a.onclick=()=>c(1),a.dataset.piu=i,t.append(r)}t.append(Rc(Bh.map((i,s)=>[s,i]),ee.quando,i=>{ee.quando=i,lr()},"fila3","Quando")),z.ogg.bar(ee.birra,ee.crescentina),z.vetrina("bar")}}for(let[n,t,e]of[["maglia","Maglia","home"],["sciarpa","Sciarpa","sciarpa-forza"],["cuscino","Cuscino","cuscino"],["bar","Bar","birra"]]){let i=xe("button","",`<img src="negozio/${e}.webp" alt="">${t}`);i.dataset.k=n,i.setAttribute("role","tab"),i.onclick=()=>{$h(n),z.tocco(520,.05)},Y("scelte").append(i)}function Zh(){z.scelti.length&&(Je("extra"),$h(hm),lr())}Y("chiudiExtra").onclick=()=>{Je("seduto"),z.vetrina(null)};Y("avanti").onclick=()=>{z.vetrina(null),wy()};var by=()=>{let n=Y("tExtra");n||(n=xe("div"),n.id="tExtra",ae("#modulo .totale").before(n)),n.innerHTML=zc(ee).map(t=>`<div><span>${t[0].replace(/</g,"&lt;")}</span><b>${an(t[1])}</b></div>`).join("")},Sy=Eh(Y("pannello48")),dm=480,Nc=0,zh;function Jp(){let n=Math.max(0,Math.ceil((Nc-Date.now())/1e3));$n(Y("tempo"),`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`),Sy(n/dm*48),Y("pCassa").classList.toggle("poco",n<60),n||(pm(),no("Tempo scaduto: il posto \xE8 tornato libero"),Je("seduto"))}var pm=()=>{clearInterval(zh),Nc=0};function wy(){let n=z.scelti,t=n.slice(0,n.length<4?3:1);setTimeout(async()=>{for(let i of t)ye==="cassa"&&await kh(i)},900);let e=Y("persone");Nc||(Nc=Date.now()+dm*1e3,clearInterval(zh),zh=setInterval(Jp,1e3)),Jp(),e.replaceChildren(),n.forEach((i,s)=>{let r=xe("fieldset","",`<legend>Fila ${i.f}, posto ${i.n}</legend><label><span>Nome e cognome</span><input id="nome${s}" name="nome${s}" type="text" maxlength="34" autocomplete="off" spellcheck="false" aria-describedby="err${s}"></label><p class="err" id="err${s}"></p><div class="due" role="radiogroup" aria-label="Tariffa"><label><input type="radio" name="t${s}" value="0" checked><span>Intero<b>${an(Zn(i))}</b></span></label><label><input type="radio" name="t${s}" value="1"><span>Under 18<b>${an(Zn(i,1))}</b></span></label></div>`);e.append(r),ae("input[type=text]",r).oninput=o=>{o.target.closest("fieldset").classList.remove("male"),Y("err"+s).textContent=""}}),gm(),Je("cassa")}var mm=()=>z.scelti.map((n,t)=>+(ae(`[name=t${t}]:checked`)?.value||0));function gm(){let n=z.scelti;Y("tDove").textContent=`${z.NOMI[n[0].s]}, ${n.length} ${n.length>1?"posti":"posto"}`,Y("tTot").textContent=an(mm().reduce((t,e,i)=>t+Zn(n[i],e),0)+fm(ee)),by()}Y("persone").onchange=gm;Y("prendi").onclick=()=>Zh();Y("chiudiCassa").onclick=()=>Zh();Y("modulo").onsubmit=n=>{n.preventDefault();let t=null,e=z.scelti.map((i,s)=>{let r=Y("nome"+s),o=r.value.trim().replace(/\s+/g," ");return o.split(" ").length<2&&(r.closest("fieldset").classList.add("male"),Y("err"+s).textContent=o?"Serve anche il cognome":"Scrivi nome e cognome",t||=r),o});if(t){t.focus();return}pm(),Mm(e,mm())};var Lc=new Image;Lc.src="stemmi/bologna.png";var Pc=new Image,We=[],io=0,Uc=!1,Kp=n=>new Promise(t=>n.toBlob(e=>t(URL.createObjectURL(e)),"image/png"));function Ty(n,t){let e=z.POSTI[n.posti[t]],i=In.find(s=>s.id===n.gara);return{stadio:"Stadio Dall\u2019Ara",citta:"Bologna",giorno:i.giorno[0].toUpperCase()+i.giorno.slice(1),ora:i.quando?"ore "+i.ora:i.ora,casa:"Bologna",ospite:i.ospite,settore:z.NOMI[e.s],tariffa:n.tar[t]?"Under 18":"Intero",prezzo:an(Zn(e,n.tar[t])),fila:String(e.f),posto:String(e.n),nome:n.nomi[t],breve:z.NOMI[e.s],codice:`48 ${String(e.s+1).padStart(2,"0")} ${String(e.f).padStart(2,"0")} ${String(e.n).padStart(2,"0")}`,extra:t?"":(n.extra||[]).join("  "),codiceTesto:xm(z.scelti.length?z.scelti:[e]),metri:z.metri(e)}}var xm=n=>`${window.__base||location.origin+location.pathname}#posto=${n[0].s}-${n[0].f}-${n[0].n}-${n.length}&p=${Si.id}`,Ph=new Map;function kh(n){if(!Ph.has(n.i)){let t=xe("canvas");t.width=940,t.height=814,Ph.set(n.i,Bc(n,t,58).then(()=>t))}return Ph.get(n.i)}async function vm(n){We.forEach(t=>{URL.revokeObjectURL(t.f),URL.revokeObjectURL(t.r)}),We=[],Pc.src=`stemmi/${n.gara}.png`,await Promise.all([Lc.decode(),Pc.decode()]).catch(()=>{});for(let t=0;t<n.posti.length;t++){let e=z.POSTI[n.posti[t]],i=!t||n.posti.length<4?await kh(e):await kh(z.POSTI[n.posti[0]]),s=xe("canvas"),r=xe("canvas"),o=Ty(n,t);await Mi(20),Wp(s,o,i,Lc.naturalWidth?Lc:null,Pc.naturalWidth?Pc:null),await Mi(20),qp(r,o,sm,{k:e.s,x:e.x-z.D.centro[0],z:e.z-z.D.centro[1]}),We.push({f:await Kp(s),r:await Kp(r),tela:s,d:o})}}function _m(){let n=Y("mazzo");n.replaceChildren(),We.forEach((e,i)=>{let s=xe("div","big",'<div class="gira"><div class="pez corpo"><i class="fr"></i><i class="re"></i><i class="lam"></i></div><div class="pez matrice"><i class="fr"></i><i class="re"></i></div></div>');ln(".fr",s).forEach(r=>r.style.backgroundImage=`url(${e.f})`),ln(".re",s).forEach(r=>r.style.backgroundImage=`url(${e.r})`),s.onclick=()=>{i!==io?Ih(i):s._mosso||ym()},Ay(s,i),n.append(s),e.e=s});let t=Y("altri");t.replaceChildren(),We.length>1&&We.forEach((e,i)=>{let s=xe("button","",e.d.nome.split(" ")[0]);s.onclick=()=>Ih(i),t.append(s)}),Ih(0)}function Ih(n){io=n,We.forEach((t,e)=>{t.e.style.setProperty("--o",(e-n+We.length)%We.length),t.e.classList.toggle("ora",e===n)}),ln("#altri button").forEach((t,e)=>t.setAttribute("aria-pressed",e===n)),Y("gira").textContent=We[n].e.classList.contains("dietro")?"Guarda il davanti":"Guarda il retro"}function ym(){let n=We[io].e;n.classList.toggle("dietro"),z.tocco(240,.06),Y("gira").textContent=n.classList.contains("dietro")?"Guarda il davanti":"Guarda il retro"}function Ay(n,t){let e=ae(".matrice",n),i=0,s=!1;n.addEventListener("pointermove",o=>{let a=n.getBoundingClientRect(),l=(o.clientX-a.left)/a.width-.5,c=(o.clientY-a.top)/a.height-.5;if(!s)n.style.setProperty("--rx",(-c*11).toFixed(2)+"deg"),n.style.setProperty("--ry",(l*16).toFixed(2)+"deg"),n.style.setProperty("--lx",(l+.5).toFixed(3)),n.style.setProperty("--ly",(c+.5).toFixed(3));else{let u=Math.max(0,o.clientY-i);u>4&&(n._mosso=!0),e.style.transform=`translateY(${Math.min(u,150)}px) rotate(${Math.min(u*.05,6)}deg)`,u>90&&(s=!1,n.classList.remove("tira"),Jh())}}),n.addEventListener("pointerleave",()=>{n.style.setProperty("--rx","0deg"),n.style.setProperty("--ry","0deg")}),e.addEventListener("pointerdown",o=>{Uc||t!==io||(s=!0,n.classList.add("tira"),n._mosso=!1,i=o.clientY,n.setPointerCapture(o.pointerId))});let r=()=>{s&&(s=!1,n.classList.remove("tira"),e.style.transform=""),setTimeout(()=>n._mosso=!1,30)};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r)}async function Mm(n,t){Pn={gara:Si.id,posti:z.scelti.map(s=>s.i),nomi:n,tar:t,extra:zc(ee).map(s=>s[0])};let e=ae("#modulo .pr");e.disabled=!0,ae("span",e).textContent="Stampa in corso",await vm(Pn),e.disabled=!1,ae("span",e).textContent="Conferma e stampa",oa.scrivi("biglietto",Pn),Uc=!1,z.luci(!1),_m(),Y("bTit").textContent=We.length>1?"I tuoi biglietti":"Il tuo biglietto",Y("bSot").textContent="Strappa la matrice per entrare.",Y("strappa").hidden=!1,Je("biglietto"),cs("pBiglietto",!0);let i=Y("pBiglietto");i.classList.remove("uscito"),i.classList.add("stampa"),i.offsetWidth;for(let s=0;s<14;s++)setTimeout(()=>z.tocco(90+s%3*20,.1,.05),s*115);await Mi(z.calmo?50:1900),i.classList.remove("stampa"),i.classList.add("uscito")}async function Ey(){let n=Y("mazzo"),t=n.getBoundingClientRect(),e=t.left+t.width*.5,i=t.top+t.height*(603/1920),s=innerHeight*Math.tan(29*Math.PI/180)/Math.tan(z.cam.fov*Math.PI/360),r=s/(t.height*814/1920);Y("pBiglietto").classList.add("apre"),ln(".big",n).forEach((o,a)=>{o.style.setProperty("--rx","0deg"),o.style.setProperty("--ry","0deg"),a!==io&&(o.style.opacity=0)}),n.style.transformOrigin=`50% ${603/19.2}%`,n.style.transform=`translate(${innerWidth/2-e}px,${innerHeight/2-i}px) scale(${r})`,n.style.opacity=0,await Mi(1100)}async function Jh(){if(!Uc){Uc=!0,clearTimeout(Oh),z.pausa(!1);for(let n of We){let t=ae(".matrice",n.e);t.style.transform="",n.e.classList.add("strappato")}z.tocco(1400,.05,.08),z.tocco(180,.2,.18);for(let n of["strappa","bSot"])Y(n).style.cssText="opacity:0;pointer-events:none;transition:opacity .35s";z.luci(!0),await Mi(z.calmo?100:700),z.calmo||await Ey(),cs("pBiglietto",!1),setTimeout(()=>{Y("pBiglietto").classList.remove("apre"),Y("mazzo").style.cssText=""},520),setTimeout(()=>{Y("strappa").hidden=!0,Y("bSot").textContent="",Y("strappa").style.cssText=Y("bSot").style.cssText=""},900),Je("dopo"),Sm(),la=setTimeout(Kh,z.calmo?300:1e3)}}var Gh;function Kh(){if(clearTimeout(la),ye!=="dopo")return;let n=z.POSTI[Pn.posti[0]],t=(Pn.nomi[0]||"Bologna").split(" ")[0].slice(0,12);z.onda(null),z.onda(n,105,3200),z.fischio(),Bs.classList.add("spettacolo"),clearTimeout(Gh),Gh=setTimeout(()=>Bs.classList.remove("spettacolo"),z.calmo?50:5200),Fc?.userData.saluta(t,n.f,n.n),z.ridisegna()}Y("coroB").onclick=()=>{z.onda(null),clearTimeout(la),la=setTimeout(Kh,z.calmo?60:700)};Y("strappa").onclick=Jh;Y("gira").onclick=ym;Y("salvaImg").onclick=()=>{let n=We[io];n.tela.toBlob(t=>bm(t,`dallara-${n.d.codice.replace(/ /g,"-")}.png`))};var bm=(n,t)=>{let e=xe("a");e.href=URL.createObjectURL(n),e.download=t,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},Qp;function Sm(){let n=In.find(i=>i.id===Pn.gara),t=z.POSTI[Pn.posti[0]];if(Y("dTit").textContent=`Bologna, ${n.ospite}`,Y("dSot").textContent=`${n.giorno[0].toUpperCase()+n.giorno.slice(1)}, ${n.ora}. ${z.NOMI[t.s]}, fila ${t.f}, ${Pn.posti.length>1?"posti":"posto"} ${qh(Pn.posti.map(i=>z.POSTI[i]))}`,Y("conto").hidden=Y("calendario").hidden=!n.quando,clearInterval(Qp),n.quando){let i=()=>{let s=Math.max(0,new Date(n.quando)-Date.now()),r=ln("#conto .lamp");[Math.floor(s/864e5),Math.floor(s/36e5)%24,Math.floor(s/6e4)%60].forEach((o,a)=>$n(r[a],String(o).padStart(2,"0")))};i(),Qp=setInterval(i,5e3)}let e=Y("mini");We.length?e.style.backgroundImage=`url(${We[0].f})`:setTimeout(async()=>{await vm(Pn),e.style.backgroundImage=`url(${We[0].f})`},3600)}Y("mini").onclick=async()=>{We.length&&(_m(),We.forEach(n=>n.e.classList.add("strappato","fermo")),Y("strappa").hidden=!0,Y("bTit").textContent=We.length>1?"I tuoi biglietti":"Il tuo biglietto",Y("bSot").textContent="",Y("pBiglietto").classList.add("uscito"),cs("pBiglietto",!0))};Y("pBiglietto").addEventListener("click",n=>{Cy()&&(n.target.id==="pBiglietto"||n.target.classList.contains("scena3"))&&cs("pBiglietto",!1)});var Cy=()=>ye==="dopo";Y("calendario").onclick=()=>{let n=In.find(i=>i.id===Pn.gara),t=z.POSTI[Pn.posti[0]],e=i=>new Date(i).toISOString().replace(/[-:]|\.\d+/g,"");bm(new Blob([["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Forty Eight//Dall Ara//IT","BEGIN:VEVENT",`UID:${Pn.posti[0]}-${n.id}@fortyeight`,`DTSTAMP:${e(Date.now())}`,`DTSTART:${e(n.quando)}`,`DTEND:${e(+new Date(n.quando)+72e5)}`,`SUMMARY:Bologna\\, ${n.ospite}`,"LOCATION:Stadio Renato Dall'Ara\\, Via Andrea Costa 174\\, Bologna",`DESCRIPTION:${z.NOMI[t.s]}\\, fila ${t.f}. Promemoria dimostrativo.`,"END:VEVENT","END:VCALENDAR"].join(`\r
`)],{type:"text/calendar"}),`bologna-${n.id}.ics`)};Y("invita").onclick=async()=>{let n=Pn.posti.map(i=>z.POSTI[i]),t=z.SET[n[0].s].filter(i=>i.f===n[0].f&&!i.occ&&!n.includes(i)).sort((i,s)=>Math.abs(i.n-n[0].n)-Math.abs(s.n-n[0].n))[0]||n[0],e=xm([t]);if(navigator.share&&z.tel)try{await navigator.share({title:"Il posto accanto al mio",url:e});return}catch(i){if(i.name==="AbortError")return}try{await navigator.clipboard.writeText(e),no(`Link copiato: porta alla fila ${t.f}, posto ${t.n}`)}catch{prompt("Copia il link",e)}};addEventListener("keydown",n=>{n.key==="Escape"&&(Y("pSalvati").classList.contains("on")?cs("pSalvati",!1):Y("pBiglietto").classList.contains("on")?ye==="dopo"&&cs("pBiglietto",!1):Y("racconto").classList.contains("on")?Oc():ye==="cassa"?Je("seduto"):ye==="seduto"?Y("cambia").click():ye==="settore"?z.pianta():ye==="pianta"?z.luogo("campo"):ye==="ingresso"&&z.salta())});addEventListener("resize",()=>Je(ye));(async()=>{try{await Np()}catch(n){throw Y("car").append(xe("p","","Non si carica. Ricarica la pagina.")),n}ay(),uy(),gy(),Wh(),ca("tutto"),ly(),em(),Bs.classList.add("pronto"),setTimeout(()=>Y("car").remove(),1400),window.__pronto=!0,window.__num=n=>{let t=ae("#nero .l");t&&$n(t,n,{ritardo:26})},window.__ui={carrello:()=>ee,extra:Zh,apriScheda:$h,accendiCurva:Kh,oggetto:eo,bozza:Se,vai:Je,scena:()=>ye,filtra:ca,stampa:Mm,strappa:Jh,CARTE:()=>We,foto:Bc}})();if(location.search.includes("misura")){let n=xe("div");n.style.cssText="position:fixed;z-index:99;left:8px;top:64px;padding:6px 10px;border-radius:9px;background:#000c;color:#fff;font:600 14px system-ui;pointer-events:none",Bs.append(n),setInterval(()=>{n.textContent=`${Math.round(window.__fps||0)} fps, qualit\xE0 ${Math.round((window.__q||0)*100)}, ${Y("scena").width}\xD7${Y("scena").height}`},500)}})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
