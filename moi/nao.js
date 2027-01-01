window.SAN_CO=[1, 2, 3, 4];
(()=>{var ze=0,Be=1,Fe=2,ke=3,Pe=4,Re=5,Oe=6,Ee=7;var di=300;var Ne=1e3,Tt=1001,Ve=1002;var bi=1006;var wi=1008;var Mi=1009;var _i=1023;var Pt=2300,ne=2301,Gt=2302,De=2303,Le=2400,Ue=2401,We=2402;var pi="",D="srgb",qe="srgb-linear",Je="linear",Ht="srgb";var yt=2e3,Ge=2001;var vi={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vi.Float16Array=Float16Array);function Si(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function He(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}var Xe={},Rt=null;function fi(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function F(...c){c=fi(c);let t="THREE."+c.shift();if(Rt)Rt("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}function I(...c){c=fi(c);let t="THREE."+c.shift();if(Rt)Rt("error",t,...c);else{let e=c[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...c)}}function st(...c){let t=c.join(" ");t in Xe||(Xe[t]=!0,F(...c))}var ms={[ze]:ze,[Fe]:Oe,[Pe]:Pe,[ke]:Re,[Be]:Be,[Oe]:Fe,[Ee]:Ee,[Re]:ke},Ot=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let n=s.indexOf(e);n!==-1&&s.splice(n,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let n=0,r=s.length;n<r;n++)s[n].call(this,t);t.target=null}}},z=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ye=1234567,gt=Math.PI/180,Et=180/Math.PI;function Jt(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(z[c&255]+z[c>>8&255]+z[c>>16&255]+z[c>>24&255]+"-"+z[t&255]+z[t>>8&255]+"-"+z[t>>16&15|64]+z[t>>24&255]+"-"+z[e&63|128]+z[e>>8&255]+"-"+z[e>>16&255]+z[e>>24&255]+z[i&255]+z[i>>8&255]+z[i>>16&255]+z[i>>24&255]).toLowerCase()}function b(c,t,e){return Math.max(t,Math.min(e,c))}function Me(c,t){return(c%t+t)%t}function Ai(c,t,e,i,s){return i+(c-t)*(s-i)/(e-t)}function Ti(c,t,e){return c!==t?(e-c)/(t-c):0}function xt(c,t,e){return(1-e)*c+e*t}function Ci(c,t,e,i){return xt(c,t,1-Math.exp(-e*i))}function Ii(c,t=1){return t-Math.abs(Me(c,t*2)-t)}function zi(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*(3-2*c))}function Bi(c,t,e){return c<=t?0:c>=e?1:(c=(c-t)/(e-t),c*c*c*(c*(c*6-15)+10))}function Fi(c,t){return c+Math.floor(Math.random()*(t-c+1))}function ki(c,t){return c+Math.random()*(t-c)}function Pi(c){return c*(.5-Math.random())}function Ri(c){c!==void 0&&(Ye=c);let t=Ye+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Oi(c){return c*gt}function Ei(c){return c*Et}function Ni(c){return c>0&&Number.isInteger(c)&&2**Math.round(Math.log2(c))===c}function Vi(c){return Math.pow(2,Math.ceil(Math.log2(c)))}function Di(c){return Math.pow(2,Math.floor(Math.log2(c)))}function Li(c,t,e,i,s){let n=Math.cos,r=Math.sin,o=n(e/2),h=r(e/2),a=n((t+i)/2),l=r((t+i)/2),u=n((t-i)/2),f=r((t-i)/2),d=n((i-t)/2),p=r((i-t)/2);switch(s){case"XYX":c.set(o*l,h*u,h*f,o*a);break;case"YZY":c.set(h*f,o*l,h*u,o*a);break;case"ZXZ":c.set(h*u,h*f,o*l,o*a);break;case"XZX":c.set(o*l,h*p,h*d,o*a);break;case"YXY":c.set(h*d,o*l,h*p,o*a);break;case"ZYZ":c.set(h*p,h*d,o*l,o*a);break;default:F("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ui(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=mi(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/e,-1)}function Wi(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=mi(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*e)}var yi={DEG2RAD:gt,RAD2DEG:Et,generateUUID:Jt,clamp:b,euclideanModulo:Me,mapLinear:Ai,inverseLerp:Ti,lerp:xt,damp:Ci,pingpong:Ii,smoothstep:zi,smootherstep:Bi,randInt:Fi,randFloat:ki,randFloatSpread:Pi,seededRandom:Ri,degToRad:Oi,radToDeg:Ei,isPowerOfTwo:Ni,ceilPowerOfTwo:Vi,floorPowerOfTwo:Di,setQuaternionFromProperEuler:Li,normalize:Wi,denormalize:Ui},X=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=b(this.x,t.x,e.x),this.y=b(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=b(this.x,t,e),this.y=b(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(b(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(b(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*i-r*s+t.x,this.y=n*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},L=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,n,r,o){let h=i[s+0],a=i[s+1],l=i[s+2],u=i[s+3],f=n[r+0],d=n[r+1],p=n[r+2],m=n[r+3];if(u!==m||h!==f||a!==d||l!==p){let g=h*f+a*d+l*p+u*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let y=1-o;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);y=Math.sin(y*x)/_,o=Math.sin(o*x)/_,h=h*y+f*o,a=a*y+d*o,l=l*y+p*o,u=u*y+m*o}else{h=h*y+f*o,a=a*y+d*o,l=l*y+p*o,u=u*y+m*o;let x=1/Math.sqrt(h*h+a*a+l*l+u*u);h*=x,a*=x,l*=x,u*=x}}t[e]=h,t[e+1]=a,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,n,r){let o=i[s],h=i[s+1],a=i[s+2],l=i[s+3],u=n[r],f=n[r+1],d=n[r+2],p=n[r+3];return t[e]=o*p+l*u+h*d-a*f,t[e+1]=h*p+l*f+a*u-o*d,t[e+2]=a*p+l*d+o*f-h*u,t[e+3]=l*p-o*u-h*f-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,n=t._z,r=t._order,o=Math.cos,h=Math.sin,a=o(i/2),l=o(s/2),u=o(n/2),f=h(i/2),d=h(s/2),p=h(n/2);switch(r){case"XYZ":this._x=f*l*u+a*d*p,this._y=a*d*u-f*l*p,this._z=a*l*p+f*d*u,this._w=a*l*u-f*d*p;break;case"YXZ":this._x=f*l*u+a*d*p,this._y=a*d*u-f*l*p,this._z=a*l*p-f*d*u,this._w=a*l*u+f*d*p;break;case"ZXY":this._x=f*l*u-a*d*p,this._y=a*d*u+f*l*p,this._z=a*l*p+f*d*u,this._w=a*l*u-f*d*p;break;case"ZYX":this._x=f*l*u-a*d*p,this._y=a*d*u+f*l*p,this._z=a*l*p-f*d*u,this._w=a*l*u+f*d*p;break;case"YZX":this._x=f*l*u+a*d*p,this._y=a*d*u+f*l*p,this._z=a*l*p-f*d*u,this._w=a*l*u-f*d*p;break;case"XZY":this._x=f*l*u-a*d*p,this._y=a*d*u-f*l*p,this._z=a*l*p+f*d*u,this._w=a*l*u+f*d*p;break;default:F("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],n=e[8],r=e[1],o=e[5],h=e[9],a=e[2],l=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(n-a)*d,this._z=(r-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(l-h)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(n+a)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(n-a)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(h+l)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(r-s)/d,this._x=(n+a)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(b(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,n=t._z,r=t._w,o=e._x,h=e._y,a=e._z,l=e._w;return this._x=i*l+r*o+s*a-n*h,this._y=s*l+r*h+n*o-i*a,this._z=n*l+r*a+i*h-s*o,this._w=r*l-i*o-s*h-n*a,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,n=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,n=-n,r=-r,o=-o);let h=1-e;if(o<.9995){let a=Math.acos(o),l=Math.sin(a);h=Math.sin(h*a)/l,e=Math.sin(e*a)/l,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+n*e,this._w=this._w*h+r*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+n*e,this._w=this._w*h+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ze.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ze.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*s,this.y=n[1]*e+n[4]*i+n[7]*s,this.z=n[2]*e+n[5]*i+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,n=t.elements,r=1/(n[3]*e+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*s+n[12])*r,this.y=(n[1]*e+n[5]*i+n[9]*s+n[13])*r,this.z=(n[2]*e+n[6]*i+n[10]*s+n[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,n=t.x,r=t.y,o=t.z,h=t.w,a=2*(r*s-o*i),l=2*(o*e-n*s),u=2*(n*i-r*e);return this.x=e+h*a+r*u-o*l,this.y=i+h*l+o*a-n*u,this.z=s+h*u+n*l-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*s,this.y=n[1]*e+n[5]*i+n[9]*s,this.z=n[2]*e+n[6]*i+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=b(this.x,t.x,e.x),this.y=b(this.y,t.y,e.y),this.z=b(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=b(this.x,t,e),this.y=b(this.y,t,e),this.z=b(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(b(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,n=t.z,r=e.x,o=e.y,h=e.z;return this.x=s*h-n*o,this.y=n*r-i*h,this.z=i*o-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xt.copy(this).projectOnVector(t),this.sub(Xt)}reflect(t){return this.sub(Xt.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(b(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xt=new M,Ze=new L,nt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,n,r,o,h,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,o,h,a)}set(t,e,i,s,n,r,o,h,a){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=n,l[5]=h,l[6]=i,l[7]=r,l[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,n=this.elements,r=i[0],o=i[3],h=i[6],a=i[1],l=i[4],u=i[7],f=i[2],d=i[5],p=i[8],m=s[0],g=s[3],y=s[6],x=s[1],_=s[4],v=s[7],w=s[2],S=s[5],A=s[8];return n[0]=r*m+o*x+h*w,n[3]=r*g+o*_+h*S,n[6]=r*y+o*v+h*A,n[1]=a*m+l*x+u*w,n[4]=a*g+l*_+u*S,n[7]=a*y+l*v+u*A,n[2]=f*m+d*x+p*w,n[5]=f*g+d*_+p*S,n[8]=f*y+d*v+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],h=t[6],a=t[7],l=t[8];return e*r*l-e*o*a-i*n*l+i*o*h+s*n*a-s*r*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],h=t[6],a=t[7],l=t[8],u=l*r-o*a,f=o*h-l*n,d=a*n-r*h,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(s*a-l*i)*m,t[2]=(o*i-s*r)*m,t[3]=f*m,t[4]=(l*e-s*h)*m,t[5]=(s*n-o*e)*m,t[6]=d*m,t[7]=(i*h-a*e)*m,t[8]=(r*e-i*n)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,n,r,o){let h=Math.cos(n),a=Math.sin(n);return this.set(i*h,i*a,-i*(h*r+a*o)+r+t,-s*a,s*h,-s*(-a*r+h*o)+o+e,0,0,1),this}scale(t,e){return st("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yt.makeScale(t,e)),this}rotate(t){return st("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yt.makeRotation(-t)),this}translate(t,e){return st("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yt.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yt=new nt,$e=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qe=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qi(){let c={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(s,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===Ht&&(s.r=$(s.r),s.g=$(s.g),s.b=$(s.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ht&&(s.r=ft(s.r),s.g=ft(s.g),s.b=ft(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Je:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return c.define({[qe]:{primaries:t,whitePoint:i,transfer:Je,toXYZ:$e,fromXYZ:Qe,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:D},outputColorSpaceConfig:{drawingBufferColorSpace:D}},[D]:{primaries:t,whitePoint:i,transfer:Ht,toXYZ:$e,fromXYZ:Qe,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:D}}}),c}var E=qi();function $(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function ft(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var lt,re=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lt===void 0&&(lt=He("canvas")),lt.width=t.width,lt.height=t.height;let s=lt.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lt}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=He("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),n=s.data;for(let r=0;r<n.length;r++)n[r]=$(n[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($(e[i]/255)*255):e[i]=$(e[i]);return{data:e,width:t.width,height:t.height}}else return F("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ji=0,oe=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ji++}),this.uuid=Jt(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?n.push(Zt(s[r].image)):n.push(Zt(s[r]))}else n=Zt(s);i.url=n}return e||(t.images[this.uuid]=i),i}};function Zt(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?re.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(F("Texture: Unable to serialize Texture."),{})}var Gi=0,$t=new M,bt=class c extends Ot{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,i=Tt,s=Tt,n=bi,r=wi,o=_i,h=Mi,a=c.DEFAULT_ANISOTROPY,l=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gi++}),this.uuid=Jt(),this.name="",this.source=new oe(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=r,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=h,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($t).x}get height(){return this.source.getSize($t).y}get depth(){return this.source.getSize($t).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){F(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){F(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==di)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ne:t.x=t.x-Math.floor(t.x);break;case Tt:t.x=t.x<0?0:1;break;case Ve:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ne:t.y=t.y-Math.floor(t.y);break;case Tt:t.y=t.y<0?0:1;break;case Ve:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=di;bt.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*n,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*n,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*n,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=b(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,n,h=t.elements,a=h[0],l=h[4],u=h[8],f=h[1],d=h[5],p=h[9],m=h[2],g=h[6],y=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(a+d+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(a+1)/2,v=(d+1)/2,w=(y+1)/2,S=(l+f)/4,A=(u+m)/4,P=(p+g)/4;return _>v&&_>w?_<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(_),s=S/i,n=A/i):v>w?v<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(v),i=S/s,n=P/s):w<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(w),i=A/n,s=P/n),this.set(i,s,n,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-l)*(f-l));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-m)/x,this.z=(f-l)/x,this.w=Math.acos((a+d+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=b(this.x,t.x,e.x),this.y=b(this.y,t.y,e.y),this.z=b(this.z,t.z,e.z),this.w=b(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=b(this.x,t,e),this.y=b(this.y,t,e),this.z=b(this.z,t,e),this.w=b(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(b(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var k=class c{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,n,r,o,h,a,l,u,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,o,h,a,l,u,f,d,p,m,g)}set(t,e,i,s,n,r,o,h,a,l,u,f,d,p,m,g){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=s,y[1]=n,y[5]=r,y[9]=o,y[13]=h,y[2]=a,y[6]=l,y[10]=u,y[14]=f,y[3]=d,y[7]=p,y[11]=m,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ct.setFromMatrixColumn(t,0).length(),n=1/ct.setFromMatrixColumn(t,1).length(),r=1/ct.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,n=t.z,r=Math.cos(i),o=Math.sin(i),h=Math.cos(s),a=Math.sin(s),l=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let f=r*l,d=r*u,p=o*l,m=o*u;e[0]=h*l,e[4]=-h*u,e[8]=a,e[1]=d+p*a,e[5]=f-m*a,e[9]=-o*h,e[2]=m-f*a,e[6]=p+d*a,e[10]=r*h}else if(t.order==="YXZ"){let f=h*l,d=h*u,p=a*l,m=a*u;e[0]=f+m*o,e[4]=p*o-d,e[8]=r*a,e[1]=r*u,e[5]=r*l,e[9]=-o,e[2]=d*o-p,e[6]=m+f*o,e[10]=r*h}else if(t.order==="ZXY"){let f=h*l,d=h*u,p=a*l,m=a*u;e[0]=f-m*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*l,e[9]=m-f*o,e[2]=-r*a,e[6]=o,e[10]=r*h}else if(t.order==="ZYX"){let f=r*l,d=r*u,p=o*l,m=o*u;e[0]=h*l,e[4]=p*a-d,e[8]=f*a+m,e[1]=h*u,e[5]=m*a+f,e[9]=d*a-p,e[2]=-a,e[6]=o*h,e[10]=r*h}else if(t.order==="YZX"){let f=r*h,d=r*a,p=o*h,m=o*a;e[0]=h*l,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*l,e[9]=-o*l,e[2]=-a*l,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=r*h,d=r*a,p=o*h,m=o*a;e[0]=h*l,e[4]=-u,e[8]=a*l,e[1]=f*u+m,e[5]=r*l,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*l,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hi,t,Xi)}lookAt(t,e,i){let s=this.elements;return R.subVectors(t,e),R.lengthSq()===0&&(R.z=1),R.normalize(),Q.crossVectors(i,R),Q.lengthSq()===0&&(Math.abs(i.z)===1?R.x+=1e-4:R.z+=1e-4,R.normalize(),Q.crossVectors(i,R)),Q.normalize(),Ct.crossVectors(R,Q),s[0]=Q.x,s[4]=Ct.x,s[8]=R.x,s[1]=Q.y,s[5]=Ct.y,s[9]=R.y,s[2]=Q.z,s[6]=Ct.z,s[10]=R.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,n=this.elements,r=i[0],o=i[4],h=i[8],a=i[12],l=i[1],u=i[5],f=i[9],d=i[13],p=i[2],m=i[6],g=i[10],y=i[14],x=i[3],_=i[7],v=i[11],w=i[15],S=s[0],A=s[4],P=s[8],U=s[12],W=s[1],q=s[5],J=s[9],G=s[13],et=s[2],C=s[6],wt=s[10],Mt=s[14],_t=s[3],vt=s[7],St=s[11],At=s[15];return n[0]=r*S+o*W+h*et+a*_t,n[4]=r*A+o*q+h*C+a*vt,n[8]=r*P+o*J+h*wt+a*St,n[12]=r*U+o*G+h*Mt+a*At,n[1]=l*S+u*W+f*et+d*_t,n[5]=l*A+u*q+f*C+d*vt,n[9]=l*P+u*J+f*wt+d*St,n[13]=l*U+u*G+f*Mt+d*At,n[2]=p*S+m*W+g*et+y*_t,n[6]=p*A+m*q+g*C+y*vt,n[10]=p*P+m*J+g*wt+y*St,n[14]=p*U+m*G+g*Mt+y*At,n[3]=x*S+_*W+v*et+w*_t,n[7]=x*A+_*q+v*C+w*vt,n[11]=x*P+_*J+v*wt+w*St,n[15]=x*U+_*G+v*Mt+w*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],n=t[12],r=t[1],o=t[5],h=t[9],a=t[13],l=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],y=t[15],x=h*d-a*f,_=o*d-a*u,v=o*f-h*u,w=r*d-a*l,S=r*f-h*l,A=r*u-o*l;return e*(m*x-g*_+y*v)-i*(p*x-g*w+y*S)+s*(p*_-m*w+y*A)-n*(p*v-m*S+g*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],n=t[1],r=t[5],o=t[9],h=t[2],a=t[6],l=t[10];return e*(r*l-o*a)-i*(n*l-o*h)+s*(n*a-r*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],h=t[6],a=t[7],l=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],y=t[15],x=e*o-i*r,_=e*h-s*r,v=e*a-n*r,w=i*h-s*o,S=i*a-n*o,A=s*a-n*h,P=l*m-u*p,U=l*g-f*p,W=l*y-d*p,q=u*g-f*m,J=u*y-d*m,G=f*y-d*g,et=x*G-_*J+v*q+w*W-S*U+A*P;if(et===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/et;return t[0]=(o*G-h*J+a*q)*C,t[1]=(s*J-i*G-n*q)*C,t[2]=(m*A-g*S+y*w)*C,t[3]=(f*S-u*A-d*w)*C,t[4]=(h*W-r*G-a*U)*C,t[5]=(e*G-s*W+n*U)*C,t[6]=(g*v-p*A-y*_)*C,t[7]=(l*A-f*v+d*_)*C,t[8]=(r*J-o*W+a*P)*C,t[9]=(i*W-e*J-n*P)*C,t[10]=(p*S-m*v+y*x)*C,t[11]=(u*v-l*S-d*x)*C,t[12]=(o*U-r*q-h*P)*C,t[13]=(e*q-i*U+s*P)*C,t[14]=(m*_-p*w-g*x)*C,t[15]=(l*w-u*_+f*x)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,n=t.z;return e[0]*=i,e[4]*=s,e[8]*=n,e[1]*=i,e[5]*=s,e[9]*=n,e[2]*=i,e[6]*=s,e[10]*=n,e[3]*=i,e[7]*=s,e[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),n=1-i,r=t.x,o=t.y,h=t.z,a=n*r,l=n*o;return this.set(a*r+i,a*o-s*h,a*h+s*o,0,a*o+s*h,l*o+i,l*h-s*r,0,a*h-s*o,l*h+s*r,n*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,n,r){return this.set(1,i,n,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,n=e._x,r=e._y,o=e._z,h=e._w,a=n+n,l=r+r,u=o+o,f=n*a,d=n*l,p=n*u,m=r*l,g=r*u,y=o*u,x=h*a,_=h*l,v=h*u,w=i.x,S=i.y,A=i.z;return s[0]=(1-(m+y))*w,s[1]=(d+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+y))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(p+_)*A,s[9]=(g-x)*A,s[10]=(1-(f+m))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),e.identity(),this;let r=ct.set(s[0],s[1],s[2]).length(),o=ct.set(s[4],s[5],s[6]).length(),h=ct.set(s[8],s[9],s[10]).length();n<0&&(r=-r),N.copy(this);let a=1/r,l=1/o,u=1/h;return N.elements[0]*=a,N.elements[1]*=a,N.elements[2]*=a,N.elements[4]*=l,N.elements[5]*=l,N.elements[6]*=l,N.elements[8]*=u,N.elements[9]*=u,N.elements[10]*=u,e.setFromRotationMatrix(N),i.x=r,i.y=o,i.z=h,this}makePerspective(t,e,i,s,n,r,o=yt,h=!1){let a=this.elements,l=2*n/(e-t),u=2*n/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,m;if(h)p=n/(r-n),m=r*n/(r-n);else if(o===yt)p=-(r+n)/(r-n),m=-2*r*n/(r-n);else if(o===Ge)p=-r/(r-n),m=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,s,n,r,o=yt,h=!1){let a=this.elements,l=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,m;if(h)p=1/(r-n),m=r/(r-n);else if(o===yt)p=-2/(r-n),m=-(r+n)/(r-n);else if(o===Ge)p=-1/(r-n),m=-n/(r-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=u,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ct=new M,N=new k,Hi=new M(0,0,0),Xi=new M(1,1,1),Q=new M,Ct=new M,R=new M,je=new k,Ke=new L,K=class c{constructor(t=0,e=0,i=0,s=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,n=s[0],r=s[4],o=s[8],h=s[1],a=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(b(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-b(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(b(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(h,n));break;case"ZYX":this._y=Math.asin(-b(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,n)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(b(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,a),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-b(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-l,d),this._y=0);break;default:F("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return je.makeRotationFromQuaternion(t),this.setFromRotationMatrix(je,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ke.setFromEuler(this),this.setFromQuaternion(Ke,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};K.DEFAULT_ORDER="XYZ";var ae=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yi=0,ti=new M,ut=new L,Z=new k,It=new M,mt=new M,Zi=new M,$i=new L,ei=new M(1,0,0),ii=new M(0,1,0),si=new M(0,0,1),ni={type:"added"},Qi={type:"removed"},dt={type:"childadded",child:null},Qt={type:"childremoved",child:null},jt=!0,Kt=!0,Y=class c extends Ot{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yi++}),this.uuid=Jt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new M,e=new K,i=new L,s=new M(1,1,1);function n(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(n),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new k},normalMatrix:{value:new nt}}),this.matrix=new k,this.matrixWorld=new k,this.matrixAutoUpdate=jt,this.matrixWorldAutoUpdate=Kt,this.matrixWorldNeedsUpdate=!1,this.layers=new ae,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ut.setFromAxisAngle(t,e),this.quaternion.multiply(ut),this}rotateOnWorldAxis(t,e){return ut.setFromAxisAngle(t,e),this.quaternion.premultiply(ut),this}rotateX(t){return this.rotateOnAxis(ei,t)}rotateY(t){return this.rotateOnAxis(ii,t)}rotateZ(t){return this.rotateOnAxis(si,t)}translateOnAxis(t,e){return ti.copy(t).applyQuaternion(this.quaternion),this.position.add(ti.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ei,t)}translateY(t){return this.translateOnAxis(ii,t)}translateZ(t){return this.translateOnAxis(si,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Z.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?It.copy(t):It.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Z.lookAt(mt,It,this.up):Z.lookAt(It,mt,this.up),this.quaternion.setFromRotationMatrix(Z),s&&(Z.extractRotation(s.matrixWorld),ut.setFromRotationMatrix(Z),this.quaternion.premultiply(ut.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(I("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ni),dt.child=t,this.dispatchEvent(dt),dt.child=null):I("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qi),Qt.child=t,this.dispatchEvent(Qt),Qt.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Z.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Z.multiply(t.parent.matrixWorld)),t.applyMatrix4(Z),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ni),dt.child=t,this.dispatchEvent(dt),dt.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mt,t,Zi),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mt,$i,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,n=this.matrix.elements;n[12]+=e-n[0]*e-n[4]*i-n[8]*s,n[13]+=i-n[1]*e-n[5]*i-n[9]*s,n[14]+=s-n[2]*e-n[6]*i-n[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let a=0,l=h.length;a<l;a++){let u=h[a];n(t.shapes,u)}else n(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,a=this.material.length;h<a;h++)o.push(n(t.materials,this.material[h]));s.material=o}else s.material=n(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(n(t.animations,h))}}if(e){let o=r(t.geometries),h=r(t.materials),a=r(t.textures),l=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),a.length>0&&(i.textures=a),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(o){let h=[];for(let a in o){let l=o[a];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return st('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jt}static set DEFAULT_MATRIX_AUTO_UPDATE(t){st('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jt=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return st('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kt}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){st('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kt=t}};Y.DEFAULT_UP=new M(0,1,0);var Vt=class extends Y{constructor(){super(),this.isGroup=!0,this.type="Group"}};var gi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},V={h:0,s:0,l:0},it={h:0,s:0,l:0};function te(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}var rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=D){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,E.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=E.workingColorSpace){return this.r=t,this.g=e,this.b=i,E.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=E.workingColorSpace){if(t=Me(t,1),e=b(e,0,1),i=b(i,0,1),e===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+e):i+e-i*e,r=2*i-n;this.r=te(r,n,t+1/3),this.g=te(r,n,t),this.b=te(r,n,t-1/3)}return E.colorSpaceToWorking(this,s),this}setStyle(t,e=D){function i(n){n!==void 0&&parseFloat(n)<1&&F("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let n,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,e);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:F("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let n=s[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);F("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=D){let i=gi[t.toLowerCase()];return i!==void 0?this.setHex(i,e):F("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$(t.r),this.g=$(t.g),this.b=$(t.b),this}copyLinearToSRGB(t){return this.r=ft(t.r),this.g=ft(t.g),this.b=ft(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=D){return E.workingToColorSpace(B.copy(this),t),Math.round(b(B.r*255,0,255))*65536+Math.round(b(B.g*255,0,255))*256+Math.round(b(B.b*255,0,255))}getHexString(t=D){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=E.workingColorSpace){E.workingToColorSpace(B.copy(this),e);let i=B.r,s=B.g,n=B.b,r=Math.max(i,s,n),o=Math.min(i,s,n),h,a,l=(o+r)/2;if(o===r)h=0,a=0;else{let u=r-o;switch(a=l<=.5?u/(r+o):u/(2-r-o),r){case i:h=(s-n)/u+(s<n?6:0);break;case s:h=(n-i)/u+2;break;case n:h=(i-s)/u+4;break}h/=6}return t.h=h,t.s=a,t.l=l,t}getRGB(t,e=E.workingColorSpace){return E.workingToColorSpace(B.copy(this),e),t.r=B.r,t.g=B.g,t.b=B.b,t}getStyle(t=D){E.workingToColorSpace(B.copy(this),t);let e=B.r,i=B.g,s=B.b;return t!==D?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(V),this.setHSL(V.h+t,V.s+e,V.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(V),t.getHSL(it),V.s===0&&(V.h=it.h),it.s===0&&(it.h=V.h);let i=xt(V.h,it.h,e),s=xt(V.s,it.s,e),n=xt(V.l,it.l,e);return this.setHSL(i,s,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,n=t.elements;return this.r=n[0]*e+n[3]*i+n[6]*s,this.g=n[1]*e+n[4]*i+n[7]*s,this.b=n[2]*e+n[5]*i+n[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},B=new rt;rt.NAMES=gi;var Dt=class extends Y{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new K,this.environmentIntensity=1,this.environmentRotation=new K,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lt=class extends Y{constructor(){super(),this.isBone=!0,this.type="Bone"}};var he=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){F("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),n=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),n+=i.distanceTo(s),e.push(n),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,n=i.length,r;e?r=e:r=t*i[n-1];let o=0,h=n-1,a;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),a=i[s]-r,a<0)o=s+1;else if(a>0)h=s-1;else{h=s;break}if(s=h,i[s]===r)return s/(n-1);let l=i[s],f=i[s+1]-l,d=(r-l)/f;return(s+d)/(n-1)}getTangent(t,e){let s=t-1e-4,n=t+1e-4;s<0&&(s=0),n>1&&(n=1);let r=this.getPoint(s),o=this.getPoint(n),h=e||(r.isVector2?new X:new M);return h.copy(o).sub(r).normalize(),h}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new M,s=[],n=[],r=[],o=new M,h=new k;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new M)}n[0]=new M,r[0]=new M;let a=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=a&&(a=l,i.set(1,0,0)),u<=a&&(a=u,i.set(0,1,0)),f<=a&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],o),r[0].crossVectors(s[0],n[0]);for(let d=1;d<=t;d++){if(n[d]=n[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(b(s[d-1].dot(s[d]),-1,1));n[d].applyMatrix4(h.makeRotationAxis(o,p))}r[d].crossVectors(s[d],n[d])}if(e===!0){let d=Math.acos(b(n[0].dot(n[t]),-1,1));d/=t,s[0].dot(o.crossVectors(n[0],n[t]))>0&&(d=-d);for(let p=1;p<=t;p++)n[p].applyMatrix4(h.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],n[p])}return{tangents:s,normals:n,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function _e(){let c=0,t=0,e=0,i=0;function s(n,r,o,h){c=n,t=o,e=-3*n+3*r-2*o-h,i=2*n-2*r+o+h}return{initCatmullRom:function(n,r,o,h,a){s(r,o,a*(o-n),a*(h-r))},initNonuniformCatmullRom:function(n,r,o,h,a,l,u){let f=(r-n)/a-(o-n)/(a+l)+(o-r)/l,d=(o-r)/l-(h-r)/(l+u)+(h-o)/u;f*=l,d*=l,s(r,o,f,d)},calc:function(n){let r=n*n,o=r*n;return c+t*n+e*r+i*o}}}var ri=new M,oi=new M,ee=new _e,ie=new _e,se=new _e,Ut=class extends he{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new M){let i=e,s=this.points,n=s.length,r=(n-(this.closed?0:1))*t,o=Math.floor(r),h=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:h===0&&o===n-1&&(o=n-2,h=1);let a,l;this.closed||o>0?a=s[(o-1)%n]:(oi.subVectors(s[0],s[1]).add(s[0]),a=oi);let u=s[o%n],f=s[(o+1)%n];if(this.closed||o+2<n?l=s[(o+2)%n]:(ri.subVectors(s[n-1],s[n-2]).add(s[n-1]),l=ri),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(a.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(l),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),ee.initNonuniformCatmullRom(a.x,u.x,f.x,l.x,p,m,g),ie.initNonuniformCatmullRom(a.y,u.y,f.y,l.y,p,m,g),se.initNonuniformCatmullRom(a.z,u.z,f.z,l.z,p,m,g)}else this.curveType==="catmullrom"&&(ee.initCatmullRom(a.x,u.x,f.x,l.x,this.tension),ie.initCatmullRom(a.y,u.y,f.y,l.y,this.tension),se.initCatmullRom(a.z,u.z,f.z,l.z,this.tension));return i.set(ee.calc(h),ie.calc(h),se.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new M().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pt(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function zt(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}var ot=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],n=e[i-1];i:{t:{let r;e:{s:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<n)break s;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=s,s=e[++i],t<s)break t}r=e.length;break e}if(!(t>=n)){let o=e[1];t<o&&(i=2,n=o);for(let h=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=n,n=e[--i-1],t>=n)break t}r=i,i=0;break e}break i}for(;i<r;){let o=i+r>>>1;t<e[o]?r=o:i=o+1}if(s=e[i],n=e[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=t*s;for(let r=0;r!==s;++r)e[r]=i[n+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},le=class extends ot{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Le,endingEnd:Le}}intervalChanged_(t,e,i){let s=this.parameterPositions,n=t-2,r=t+1,o=s[n],h=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ue:n=t,o=2*e-i;break;case We:n=s.length-2,o=e+s[n]-s[n+1];break;default:n=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Ue:r=t,h=2*i-e;break;case We:r=1,h=i+s[1]-s[0];break;default:r=t-1,h=e}let a=(i-e)*.5,l=this.valueSize;this._weightPrev=a/(e-o),this._weightNext=a/(h-i),this._offsetPrev=n*l,this._offsetNext=r*l}interpolate_(t,e,i,s){let n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),m=p*p,g=m*p,y=-f*g+2*f*m-f*p,x=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*m+.5*p,v=d*g-d*m;for(let w=0;w!==o;++w)n[w]=y*r[l+w]+x*r[a+w]+_*r[h+w]+v*r[u+w];return n}},ce=class extends ot{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,l=(i-e)/(s-e),u=1-l;for(let f=0;f!==o;++f)n[f]=r[a+f]*u+r[h+f]*l;return n}},ue=class extends ot{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},de=class extends ot{interpolate_(t,e,i,s){let n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let p=(i-e)/(s-e),m=1-p;for(let g=0;g!==o;++g)n[g]=r[a+g]*m+r[h+g]*p;return n}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let m=r[a+p],g=r[h+p],y=d*f+p*2,x=u[y],_=u[y+1],v=t*f+p*2,w=l[v],S=l[v+1],A=Ki(i,e,x,w,s);n[p]=xi(A,m,_,S,g)}return n}};function xi(c,t,e,i,s){let n=1-c;return n*n*n*t+3*n*n*c*e+3*n*c*c*i+c*c*c*s}function ji(c,t,e,i,s){let n=1-c;return 3*n*n*(e-t)+6*n*c*(i-e)+3*c*c*(s-i)}function Ki(c,t,e,i,s){let n=(c-t)/(s-t);for(let r=0;r<8;r++){let o=xi(n,t,e,i,s)-c;if(Math.abs(o)<1e-10)break;let h=ji(n,t,e,i,s);if(Math.abs(h)<1e-10)break;n=Math.max(0,Math.min(1,n-o/h))}return n}var O=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pt(e,this.TimeBufferType),this.values=pt(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:pt(t.times,Array),values:pt(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),zt(t.settings)&&(i.settings={inTangents:pt(t.settings.inTangents,Array),outTangents:pt(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ue(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ce(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new le(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new de(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pt:e=this.InterpolantFactoryMethodDiscrete;break;case ne:e=this.InterpolantFactoryMethodLinear;break;case Gt:e=this.InterpolantFactoryMethodSmooth;break;case De:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return F("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pt;case this.InterpolantFactoryMethodLinear:return ne;case this.InterpolantFactoryMethodSmooth:return Gt;case this.InterpolantFactoryMethodBezier:return De}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;zt(this.settings)&&(ai(this.settings.inTangents,t),ai(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;zt(this.settings)&&(hi(this.settings.inTangents,t),hi(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,n=0,r=s-1;for(;n!==s&&i[n]<t;)++n;for(;r!==-1&&i[r]>e;)--r;if(++r,n!==0||r!==s){n>=r&&(r=Math.max(r,1),n=r-1);let o=this.getValueSize();this.times=i.slice(n,r),this.values=this.values.slice(n*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(I("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,n=i.length;n===0&&(I("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==n;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){I("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(r!==null&&r>h){I("KeyframeTrack: Out of order keys.",this,o,h,r),t=!1;break}r=h}if(s!==void 0&&Si(s))for(let o=0,h=s.length;o!==h;++o){let a=s[o];if(isNaN(a)){I("KeyframeTrack: Value is not a valid number.",this,o,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gt,n=t.length-1,r=1;for(let o=1;o<n;++o){let h=!1,a=t[o],l=t[o+1];if(a!==l&&(o!==1||a!==t[0]))if(s)h=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){h=!0;break}}}if(h){if(o!==r){t[r]=t[o];let u=o*i,f=r*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++r}}if(n>0){t[r]=t[n];for(let o=n*i,h=r*i,a=0;a!==i;++a)e[h+a]=e[o+a];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,zt(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ai(c,t){for(let e=0,i=c.length;e!==i;e+=2)c[e]+=t}function hi(c,t){for(let e=0,i=c.length;e!==i;e+=2)c[e]*=t}O.prototype.ValueTypeName="";O.prototype.TimeBufferType=Float32Array;O.prototype.ValueBufferType=Float32Array;O.prototype.DefaultInterpolation=ne;var at=class extends O{constructor(t,e,i){super(t,e,i)}};at.prototype.ValueTypeName="bool";at.prototype.ValueBufferType=Array;at.prototype.DefaultInterpolation=Pt;at.prototype.InterpolantFactoryMethodLinear=void 0;at.prototype.InterpolantFactoryMethodSmooth=void 0;var pe=class extends O{constructor(t,e,i,s){super(t,e,i,s)}};pe.prototype.ValueTypeName="color";var fe=class extends O{constructor(t,e,i,s){super(t,e,i,s)}};fe.prototype.ValueTypeName="number";var me=class extends ot{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=(i-e)/(s-e),a=t*o;for(let l=a+o;a!==l;a+=4)L.slerpFlat(n,0,r,a-o,r,a,h);return n}},Wt=class extends O{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new me(this.times,this.values,this.getValueSize(),t)}};Wt.prototype.ValueTypeName="quaternion";Wt.prototype.InterpolantFactoryMethodSmooth=void 0;var ht=class extends O{constructor(t,e,i){super(t,e,i)}};ht.prototype.ValueTypeName="string";ht.prototype.ValueBufferType=Array;ht.prototype.DefaultInterpolation=Pt;ht.prototype.InterpolantFactoryMethodLinear=void 0;ht.prototype.InterpolantFactoryMethodSmooth=void 0;var ye=class extends O{constructor(t,e,i,s){super(t,e,i,s)}};ye.prototype.ValueTypeName="vector";var ge=class{constructor(t,e,i){let s=this,n=!1,r=0,o=0,h,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,n===!1&&s.onStart!==void 0&&s.onStart(l,r,o),n=!0},this.itemEnd=function(l){r++,s.onProgress!==void 0&&s.onProgress(l,r,o),r===o&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return a.push(l,u),this},this.removeHandler=function(l){let u=a.indexOf(l);return u!==-1&&a.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=a.length;u<f;u+=2){let d=a[u],p=a[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ts=new ge,xe=class{constructor(t){this.manager=t!==void 0?t:ts,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,n){i.load(t,s,e,n)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xe.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bt=new M,Ft=new L,H=new M,be=class extends Y{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new k,this.projectionMatrix=new k,this.projectionMatrixInverse=new k,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bt,Ft,H),H.x===1&&H.y===1&&H.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bt,Ft,H.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Bt,Ft,H),H.x===1&&H.y===1&&H.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bt,Ft,H.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},j=new M,li=new X,ci=new X,qt=class extends be{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Et*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gt*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Et*2*Math.atan(Math.tan(gt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){j.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(j.x,j.y).multiplyScalar(-t/j.z),j.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(j.x,j.y).multiplyScalar(-t/j.z)}getViewSize(t,e){return this.getViewBounds(t,li,ci),e.subVectors(ci,li)}setViewOffset(t,e,i,s,n,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gt*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,n=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let h=r.fullWidth,a=r.fullHeight;n+=r.offsetX*s/h,e-=r.offsetY*i/a,s*=r.width/h,i*=r.height/a}let o=this.filmOffset;o!==0&&(n+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ve="\\[\\]\\.:\\/",es=new RegExp("["+ve+"]","g"),Se="[^"+ve+"]",is="[^"+ve.replace("\\.","")+"]",ss=/((?:WC+[\/:])*)/.source.replace("WC",Se),ns=/(WCOD+)?/.source.replace("WCOD",is),rs=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Se),os=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Se),as=new RegExp("^"+ss+ns+rs+os+"$"),hs=["material","materials","bones","map"],kt=["__proto__","constructor","prototype"],we=class{constructor(t,e,i){let s=i||T.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},T=class c{constructor(t,e,i){this.path=e,this.parsedPath=i||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,i):new c(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(es,"")}static parseTrackName(t){let e=as.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let n=i.nodeName.substring(s+1);hs.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(n){for(let r=0;r<n.length;r++){let o=n[r];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,n=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F("PropertyBinding: No target node found for track: "+this.path+".");return}if(kt.includes(i)||kt.includes(e.objectIndex)||kt.includes(s)||kt.includes(n)){I("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let a=e.objectIndex;switch(i){case"materials":if(!t.material){I("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){I("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){I("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===a){a=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){I("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){I("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){I("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(a!==void 0){if(t[a]===void 0){I("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let r=t[s];if(r===void 0){let a=e.nodeName;I("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){I("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){I("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(r[n]===void 0){I("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=n}else r.fromArray!==void 0&&r.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(h=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};T.Composite=we;T.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};T.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};T.prototype.GetterByBindingType=[T.prototype._getValue_direct,T.prototype._getValue_array,T.prototype._getValue_arrayElement,T.prototype._getValue_toArray];T.prototype.SetterByBindingTypeAndVersioning=[[T.prototype._setValue_direct,T.prototype._setValue_direct_setNeedsUpdate,T.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[T.prototype._setValue_array,T.prototype._setValue_array_setNeedsUpdate,T.prototype._setValue_array_setMatrixWorldNeedsUpdate],[T.prototype._setValue_arrayElement,T.prototype._setValue_arrayElement_setNeedsUpdate,T.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[T.prototype._setValue_fromArray,T.prototype._setValue_fromArray_setNeedsUpdate,T.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ys=new Float32Array(1);var ui=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let n=this.elements;return n[0]=t,n[2]=e,n[1]=i,n[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?F("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var tt=class{constructor(){this.attributes={}}dispose(){}},Ae=class extends tt{constructor(t=1,e=1,i=1,s=1){super();let n=new Float32Array((i+1)*(s+1)*3),r=0;for(let o=0;o<=s;o++)for(let h=0;h<=i;h++)n[r++]=h*t/i-t/2,n[r++]=e/2-o*e/s,n[r++]=0;this.attributes.position={array:n,count:n.length/3,getX:o=>n[o*3],getY:o=>n[o*3+1],getZ:o=>n[o*3+2],needsUpdate:!1}}},Te=class extends Y{constructor(t,e){super(),this.isMesh=!0,this.geometry=t,this.material=e}},Ce=class{constructor(t={}){this.color=new rt(t.color||"#ffffff"),this.opacity=t.opacity==null?1:t.opacity}dispose(){}},Ie=class{moveTo(){}lineTo(){}},ls=tt,cs=tt,us=tt,ds=tt,ps=tt,fs=2;window.THREE={Vector2:X,Vector3:M,Vector4:Nt,Quaternion:L,Matrix4:k,Euler:K,Object3D:Y,Group:Vt,Bone:Lt,Scene:Dt,Color:rt,PerspectiveCamera:qt,CatmullRomCurve3:Ut,MathUtils:yi,PlaneGeometry:Ae,Mesh:Te,MeshBasicMaterial:Ce,Shape:Ie,BoxGeometry:ls,ConeGeometry:cs,RingGeometry:us,ShapeGeometry:ds,SphereGeometry:ps,DoubleSide:fs};})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

'use strict';
const CHARS = {"names":["Root","Hips","Spine","Spine1","Spine2","Neck","Head","LeftShoulder","LeftArm","LeftForeArm","LeftHand","RightShoulder","RightArm","RightForeArm","RightHand","LeftUpLeg","LeftLeg","LeftFoot","LeftToeBase","RightUpLeg","RightLeg","RightFoot","RightToeBase"],"parent":[-1,0,1,2,3,4,5,4,7,8,9,4,11,12,13,1,15,16,17,1,19,20,21],"kids":{"b0_gk":{"rest":[[0.0,0.0,0.0],[0.0,0.86465,0.0172],[0.0,0.94178,0.01924],[0.0,1.04057,0.00557],[0.0,1.15752,-0.05216],[0.0,1.31323,0.01116],[0.0,1.35423,0.02308],[0.05608,1.28486,0.02837],[0.14216,1.19651,0.01466],[0.14216,0.97589,0.01466],[0.14216,0.76509,0.01466],[-0.05032,1.27404,0.01628],[-0.14216,1.19651,0.01466],[-0.14216,0.97589,0.01466],[-0.14216,0.76509,0.01466],[0.09283,0.83783,4e-05],[0.09283,0.46965,4e-05],[0.09283,0.07321,4e-05],[0.09283,0.03888,0.12309],[-0.09283,0.83783,4e-05],[-0.09283,0.46965,4e-05],[-0.09283,0.07321,4e-05],[-0.09283,0.03888,0.12309]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01483,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.85616,0.0,0.0,1.0,-0.0172],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.93328,0.0,0.0,1.0,-0.01924],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.03208,0.0,0.0,1.0,-0.00557],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.14902,0.0,0.0,1.0,0.05216],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.30473,0.0,0.0,1.0,-0.01116],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.34574,0.0,0.0,1.0,-0.02308],[1.0,0.0,0.0,-0.05607,0.0,1.0,0.0,-1.27637,0.0,0.0,1.0,-0.02837],[0.73975,0.67241,0.02525,-0.90436,-0.67222,0.74017,-0.01648,-0.78353,-0.02977,-0.00478,0.99955,-0.00475],[0.65329,0.75485,0.0585,-0.96434,-0.49946,0.48775,-0.71599,-0.34163,-0.569,0.43853,0.69565,-0.29683],[0.60465,0.78458,0.13722,-0.98582,-0.43186,0.4677,-0.77121,-0.12975,-0.66925,0.40705,0.62162,-0.2156],[1.0,0.0,0.0,0.05032,0.0,1.0,0.0,-1.26555,0.0,0.0,1.0,-0.01628],[0.73975,-0.67241,-0.02525,0.90436,0.67222,0.74017,-0.01648,-0.78353,0.02977,-0.00478,0.99955,-0.00475],[0.65329,-0.75485,-0.0585,0.96434,0.49946,0.48775,-0.71599,-0.34163,0.569,0.43853,0.69565,-0.29683],[0.60465,-0.78458,-0.13722,0.98582,0.43186,0.4677,-0.77121,-0.12975,0.66925,0.40705,0.62162,-0.2156],[0.99657,0.08258,-0.0052,-0.16099,-0.08258,0.98869,-0.1252,-0.81229,-0.0052,0.1252,0.99212,-0.10339],[0.99327,0.11566,-0.00574,-0.17596,-0.11464,0.98908,0.0926,-0.45038,0.01639,-0.09132,0.99569,-0.00547],[0.99991,0.0,0.01375,-0.16879,0.0,1.0,0.0,-0.07321,-0.01375,0.0,0.99991,-0.00711],[0.99991,0.0,0.01375,-0.16879,0.0,1.0,0.0,-0.03888,-0.01375,0.0,0.99991,-0.13016],[0.99657,-0.08258,0.0052,0.16099,0.08258,0.98869,-0.1252,-0.81229,0.0052,0.1252,0.99212,-0.10339],[0.99327,-0.11566,0.00574,0.17596,0.11464,0.98908,0.0926,-0.45038,-0.01639,-0.09132,0.99569,-0.00547],[0.99991,0.0,-0.01375,0.16879,0.0,1.0,0.0,-0.07321,0.01375,0.0,0.99991,-0.00711],[0.99991,0.0,-0.01375,0.16879,0.0,1.0,0.0,-0.03888,0.01375,0.0,0.99991,-0.13016]]},"b1":{"rest":[[0.0,0.0,0.0],[0.0,0.84219,0.01837],[0.0,0.92089,0.01925],[0.0,1.01787,0.00718],[0.0,1.13259,-0.04771],[0.0,1.28093,0.0102],[0.0,1.3223,0.0234],[0.0575,1.25494,0.02241],[0.13717,1.16845,0.01456],[0.13717,0.95291,0.01456],[0.13717,0.74683,0.01456],[-0.04921,1.24439,0.01325],[-0.13717,1.16845,0.01456],[-0.13717,0.95291,0.01456],[-0.13717,0.74683,0.01456],[0.08975,0.81506,0.00422],[0.08975,0.45385,0.00422],[0.08975,0.07251,0.00422],[0.08975,0.03775,0.12315],[-0.08975,0.81506,0.00422],[-0.08975,0.45385,0.00422],[-0.08975,0.07251,0.00422],[-0.08975,0.03775,0.12315]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01395,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.83403,0.0,0.0,1.0,-0.01837],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.91273,0.0,0.0,1.0,-0.01925],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.0097,0.0,0.0,1.0,-0.00718],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.12443,0.0,0.0,1.0,0.04771],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.27276,0.0,0.0,1.0,-0.0102],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.31414,0.0,0.0,1.0,-0.0234],[1.0,0.0,0.0,-0.0575,0.0,1.0,0.0,-1.24678,0.0,0.0,1.0,-0.02241],[0.73616,0.67631,0.02615,-0.88607,-0.67627,0.73656,-0.01131,-0.76169,-0.02692,-0.00936,0.99959,-1e-05],[0.65417,0.75396,0.05999,-0.94123,-0.50171,0.49192,-0.71155,-0.33862,-0.56599,0.43538,0.70007,-0.28781],[0.60712,0.78292,0.13582,-0.96152,-0.43,0.46744,-0.7724,-0.12825,-0.66821,0.41054,0.62045,-0.21293],[1.0,0.0,0.0,0.04921,0.0,1.0,0.0,-1.23622,0.0,0.0,1.0,-0.01325],[0.73616,-0.67631,-0.02615,0.88607,0.67627,0.73656,-0.01131,-0.76169,0.02692,-0.00936,0.99959,-1e-05],[0.65417,-0.75396,-0.05999,0.94123,0.50171,0.49192,-0.71155,-0.33862,0.56599,0.43538,0.70007,-0.28781],[0.60712,-0.78292,-0.13582,0.96152,0.43,0.46744,-0.7724,-0.12825,0.66821,0.41054,0.62045,-0.21293],[0.99591,0.09016,-0.00526,-0.16211,-0.09016,0.98913,-0.11613,-0.78954,-0.00526,0.11613,0.99322,-0.09743],[0.99334,0.11512,-0.00553,-0.173,-0.11408,0.98889,0.09529,-0.43506,0.01644,-0.09402,0.99543,-0.0057],[0.99984,0.0,0.01816,-0.16597,0.0,1.0,0.0,-0.07251,-0.01816,0.0,0.99984,-0.00682],[0.99984,0.0,0.01816,-0.16597,0.0,1.0,0.0,-0.03775,-0.01816,0.0,0.99984,-0.12574],[0.99591,-0.09016,0.00526,0.16211,0.09016,0.98913,-0.11613,-0.78954,0.00526,0.11613,0.99322,-0.09743],[0.99334,-0.11512,0.00553,0.173,0.11408,0.98889,0.09529,-0.43506,-0.01644,-0.09402,0.99543,-0.0057],[0.99984,0.0,-0.01816,0.16597,0.0,1.0,0.0,-0.07251,0.01816,0.0,0.99984,-0.00682],[0.99984,0.0,-0.01816,0.16597,0.0,1.0,0.0,-0.03775,0.01816,0.0,0.99984,-0.12574]]},"b2":{"rest":[[0.0,0.0,0.0],[0.0,0.78746,0.01562],[0.0,0.86079,0.01804],[0.0,0.94943,0.00451],[0.0,1.062,-0.05194],[0.0,1.21278,0.01101],[0.0,1.25376,0.02162],[0.05367,1.1849,0.02996],[0.13653,1.09798,0.01401],[0.13653,0.90097,0.01401],[0.13653,0.7051,0.01401],[-0.04827,1.17454,0.01503],[-0.13653,1.09798,0.01401],[-0.13653,0.90097,0.01401],[-0.13653,0.7051,0.01401],[0.09051,0.76508,-0.00134],[0.09051,0.4285,-0.00134],[0.09051,0.0668,-0.00134],[0.09051,0.03659,0.11259],[-0.09051,0.76508,-0.00134],[-0.09051,0.4285,-0.00134],[-0.09051,0.0668,-0.00134],[-0.09051,0.03659,0.11259]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01361,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.77882,0.0,0.0,1.0,-0.01562],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.85215,0.0,0.0,1.0,-0.01804],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.94079,0.0,0.0,1.0,-0.00451],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.05337,0.0,0.0,1.0,0.05194],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.20414,0.0,0.0,1.0,-0.01101],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.24512,0.0,0.0,1.0,-0.02162],[1.0,0.0,0.0,-0.05367,0.0,1.0,0.0,-1.17626,0.0,0.0,1.0,-0.02996],[0.73843,0.67374,0.02839,-0.83514,-0.67386,0.73883,-0.0063,-0.71275,-0.02522,-0.01447,0.99958,0.00521],[0.65044,0.75724,0.05927,-0.89073,-0.50226,0.48734,-0.71431,-0.31379,-0.56979,0.43485,0.69732,-0.2676],[0.59962,0.78954,0.13067,-0.91053,-0.43841,0.46068,-0.77173,-0.10988,-0.66951,0.40546,0.62238,-0.19438],[1.0,0.0,0.0,0.04827,0.0,1.0,0.0,-1.16591,0.0,0.0,1.0,-0.01503],[0.73843,-0.67374,-0.02839,0.83514,0.67386,0.73883,-0.0063,-0.71275,0.02522,-0.01447,0.99958,0.00521],[0.65044,-0.75724,-0.05927,0.89073,0.50226,0.48734,-0.71431,-0.31379,0.56979,0.43485,0.69732,-0.2676],[0.59962,-0.78954,-0.13067,0.91053,0.43841,0.46068,-0.77173,-0.10988,0.66951,0.40546,0.62238,-0.19438],[0.99706,0.07642,-0.00532,-0.14806,-0.07642,0.98745,-0.13822,-0.74022,-0.00532,0.13822,0.99039,-0.10275],[0.99165,0.12879,-0.00662,-0.16958,-0.1277,0.9878,0.08915,-0.4081,0.01802,-0.08756,0.996,-0.00996],[0.99994,0.0,0.01088,-0.16255,0.0,1.0,0.0,-0.06679,-0.01088,0.0,0.99994,-0.01117],[0.99994,0.0,0.01088,-0.16255,0.0,1.0,0.0,-0.03659,-0.01088,0.0,0.99994,-0.12509],[0.99706,-0.07642,0.00532,0.14806,0.07642,0.98745,-0.13822,-0.74022,0.00532,0.13822,0.99039,-0.10275],[0.99165,-0.12879,0.00662,0.16958,0.1277,0.9878,0.08915,-0.4081,-0.01802,-0.08756,0.996,-0.00996],[0.99994,0.0,-0.01088,0.16255,0.0,1.0,0.0,-0.06679,0.01088,0.0,0.99994,-0.01117],[0.99994,0.0,-0.01088,0.16255,0.0,1.0,0.0,-0.03659,0.01088,0.0,0.99994,-0.12509]]},"b3":{"rest":[[0.0,0.0,0.0],[0.0,0.80917,0.01782],[0.0,0.88483,0.0195],[0.0,0.97804,0.00701],[0.0,1.09062,-0.0497],[0.0,1.23936,0.01054],[0.0,1.27935,0.02281],[0.05433,1.21261,0.02565],[0.13663,1.12635,0.0142],[0.13663,0.92177,0.0142],[0.13663,0.72168,0.0142],[-0.04848,1.2019,0.01553],[-0.13663,1.12635,0.0142],[-0.13663,0.92177,0.0142],[-0.13663,0.72168,0.0142],[0.09,0.78483,0.00145],[0.09,0.43803,0.00145],[0.09,0.06922,0.00145],[0.09,0.03718,0.11724],[-0.09,0.78483,0.00145],[-0.09,0.43803,0.00145],[-0.09,0.06922,0.00145],[-0.09,0.03718,0.11724]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01376,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.80083,0.0,0.0,1.0,-0.01782],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.87648,0.0,0.0,1.0,-0.0195],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.96969,0.0,0.0,1.0,-0.00701],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.08228,0.0,0.0,1.0,0.0497],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.23101,0.0,0.0,1.0,-0.01054],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.271,0.0,0.0,1.0,-0.02281],[1.0,0.0,0.0,-0.05433,0.0,1.0,0.0,-1.20426,0.0,0.0,1.0,-0.02565],[0.73796,0.67428,0.02764,-0.85507,-0.67436,0.73836,-0.00748,-0.73324,-0.02545,-0.01312,0.99959,0.00395],[0.65186,0.75604,0.05892,-0.91098,-0.50237,0.48873,-0.71327,-0.32341,-0.56807,0.43536,0.6984,-0.27597],[0.60357,0.78618,0.13278,-0.93076,-0.43462,0.46403,-0.77187,-0.11797,-0.66844,0.40817,0.62176,-0.20254],[1.0,0.0,0.0,0.04848,0.0,1.0,0.0,-1.19355,0.0,0.0,1.0,-0.01553],[0.73796,-0.67428,-0.02764,0.85507,0.67436,0.73836,-0.00748,-0.73324,0.02545,-0.01312,0.99959,0.00395],[0.65186,-0.75604,-0.05892,0.91098,0.50237,0.48873,-0.71327,-0.32341,0.56807,0.43536,0.6984,-0.27597],[0.60357,-0.78618,-0.13278,0.93076,0.43462,0.46403,-0.77187,-0.11797,0.66844,0.40817,0.62176,-0.20254],[0.99652,0.08322,-0.00532,-0.1543,-0.08322,0.9884,-0.12707,-0.7598,-0.00532,0.12707,0.99188,-0.09962],[0.99241,0.12281,-0.00602,-0.17095,-0.12174,0.98828,0.09212,-0.41835,0.01726,-0.09069,0.99573,-0.00804],[0.99989,0.0,0.01458,-0.16391,0.0,1.0,0.0,-0.06922,-0.01458,0.0,0.99989,-0.00915],[0.99989,0.0,0.01458,-0.16391,0.0,1.0,0.0,-0.03718,-0.01458,0.0,0.99989,-0.12495],[0.99652,-0.08322,0.00532,0.1543,0.08322,0.9884,-0.12707,-0.7598,0.00532,0.12707,0.99188,-0.09962],[0.99241,-0.12281,0.00602,0.17095,0.12174,0.98828,0.09212,-0.41835,-0.01726,-0.09069,0.99573,-0.00804],[0.99989,0.0,-0.01458,0.16391,0.0,1.0,0.0,-0.06922,0.01458,0.0,0.99989,-0.00915],[0.99989,0.0,-0.01458,0.16391,0.0,1.0,0.0,-0.03718,0.01458,0.0,0.99989,-0.12495]]},"b4":{"rest":[[0.0,0.0,0.0],[0.0,0.69011,0.01866],[0.0,0.76658,0.01501],[0.0,0.84851,0.00535],[0.0,0.95037,-0.03607],[0.0,1.07253,0.00634],[0.0,1.11723,0.01664],[0.04921,1.05276,0.01717],[0.11529,0.97351,0.01263],[0.11529,0.79022,0.01263],[0.11529,0.61502,0.01263],[-0.04259,1.0433,0.01011],[-0.11529,0.97351,0.01263],[-0.11529,0.79022,0.01263],[-0.11529,0.61502,0.01263],[0.07833,0.66989,0.01452],[0.07833,0.36583,0.01452],[0.07833,0.06121,0.01452],[0.07833,0.03008,0.11399],[-0.07833,0.66989,0.01452],[-0.07833,0.36583,0.01452],[-0.07833,0.06121,0.01452],[-0.07833,0.03008,0.11399]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.00965,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.68337,0.0,0.0,1.0,-0.01866],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.75984,0.0,0.0,1.0,-0.01501],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.84177,0.0,0.0,1.0,-0.00535],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.94363,0.0,0.0,1.0,0.03607],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.0658,0.0,0.0,1.0,-0.00634],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.11049,0.0,0.0,1.0,-0.01664],[1.0,0.0,0.0,-0.04921,0.0,1.0,0.0,-1.04602,0.0,0.0,1.0,-0.01716],[0.73671,0.67516,0.0377,-0.73814,-0.67614,0.73632,0.02593,-0.63423,-0.01025,-0.0446,0.99895,0.03168],[0.64701,0.76002,0.06116,-0.78746,-0.50931,0.49048,-0.70713,-0.28058,-0.56744,0.42638,0.70443,-0.22447],[0.60216,0.78837,0.12603,-0.80241,-0.4381,0.45825,-0.77335,-0.096,-0.66744,0.41047,0.62132,-0.16881],[1.0,0.0,0.0,0.04259,0.0,1.0,0.0,-1.03657,0.0,0.0,1.0,-0.01011],[0.73671,-0.67516,-0.0377,0.73814,0.67614,0.73632,0.02593,-0.63423,0.01025,-0.0446,0.99895,0.03168],[0.64701,-0.76002,-0.06116,0.78746,0.50931,0.49048,-0.70713,-0.28058,0.56744,0.42638,0.70443,-0.22447],[0.60216,-0.78837,-0.12603,0.80241,0.4381,0.45825,-0.77335,-0.096,0.66744,0.41047,0.62132,-0.16881],[0.99404,0.1089,-0.00489,-0.15001,-0.1089,0.99003,-0.08932,-0.64671,-0.00489,0.08932,0.99599,-0.07331],[0.99304,0.11763,-0.00483,-0.15306,-0.11652,0.98784,0.10298,-0.34902,0.01688,-0.1017,0.99467,-0.00651],[0.99948,0.0,0.03213,-0.14719,0.0,1.0,0.0,-0.06121,-0.03213,0.0,0.99948,-0.00559],[0.99948,0.0,0.03213,-0.14719,0.0,1.0,0.0,-0.03008,-0.03213,0.0,0.99948,-0.10505],[0.99404,-0.1089,0.00489,0.15001,0.1089,0.99003,-0.08932,-0.64671,0.00489,0.08932,0.99599,-0.07331],[0.99304,-0.11763,0.00483,0.15306,0.11652,0.98784,0.10298,-0.34902,-0.01688,-0.1017,0.99467,-0.00651],[0.99948,0.0,-0.03213,0.14719,0.0,1.0,0.0,-0.06121,0.03213,0.0,0.99948,-0.00559],[0.99948,0.0,-0.03213,0.14719,0.0,1.0,0.0,-0.03008,0.03213,0.0,0.99948,-0.10505]]},"b5":{"rest":[[0.0,0.0,0.0],[0.0,0.85277,0.01787],[0.0,0.93111,0.01887],[0.0,1.02898,0.00619],[0.0,1.14456,-0.04926],[0.0,1.29566,0.01031],[0.0,1.33694,0.02315],[0.05586,1.26876,0.02468],[0.13913,1.18171,0.01445],[0.13913,0.96338,0.01445],[0.13913,0.75449,0.01445],[-0.04966,1.25828,0.01588],[-0.13913,1.18171,0.01445],[-0.13913,0.96338,0.01445],[-0.13913,0.75449,0.01445],[0.09123,0.82565,0.00301],[0.09123,0.46095,0.00301],[0.09123,0.07295,0.00301],[0.09123,0.03822,0.12368],[-0.09123,0.82565,0.00301],[-0.09123,0.46095,0.00301],[-0.09123,0.07295,0.00301],[-0.09123,0.03822,0.12368]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01435,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.84466,0.0,0.0,1.0,-0.01787],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.92299,0.0,0.0,1.0,-0.01887],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.02087,0.0,0.0,1.0,-0.00619],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.13644,0.0,0.0,1.0,0.04926],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.28754,0.0,0.0,1.0,-0.01031],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.32882,0.0,0.0,1.0,-0.02315],[1.0,0.0,0.0,-0.05586,0.0,1.0,0.0,-1.26064,0.0,0.0,1.0,-0.02468],[0.73987,0.67221,0.02692,-0.89223,-0.67222,0.74028,-0.01021,-0.77512,-0.02679,-0.01055,0.99958,0.00166],[0.65216,0.75589,0.05764,-0.95234,-0.50065,0.48655,-0.71598,-0.33729,-0.56925,0.43807,0.69574,-0.29218],[0.60601,0.78364,0.13657,-0.97271,-0.43181,0.46828,-0.77088,-0.12952,-0.66804,0.40819,0.62217,-0.21417],[1.0,0.0,0.0,0.04966,0.0,1.0,0.0,-1.25016,0.0,0.0,1.0,-0.01588],[0.73987,-0.67221,-0.02692,0.89223,0.67222,0.74028,-0.01021,-0.77512,0.02679,-0.01055,0.99958,0.00166],[0.65216,-0.75589,-0.05764,0.95234,0.50065,0.48655,-0.71598,-0.33729,0.56925,0.43807,0.69574,-0.29218],[0.60601,-0.78364,-0.13657,0.97271,0.43181,0.46828,-0.77088,-0.12952,0.66804,0.40819,0.62217,-0.21417],[0.99622,0.08671,-0.00511,-0.16176,-0.08671,0.98932,-0.1172,-0.80054,-0.00511,0.1172,0.9931,-0.09833],[0.99339,0.11468,-0.00545,-0.17417,-0.11367,0.98913,0.09333,-0.44207,0.01609,-0.09209,0.99562,-0.00546],[0.99986,0.0,0.01668,-0.1671,0.0,1.0,0.0,-0.07295,-0.01668,0.0,0.99986,-0.00675],[0.99986,0.0,0.01668,-0.1671,0.0,1.0,0.0,-0.03822,-0.01668,0.0,0.99986,-0.12742],[0.99622,-0.08671,0.00511,0.16176,0.08671,0.98932,-0.1172,-0.80054,0.00511,0.1172,0.9931,-0.09833],[0.99339,-0.11468,0.00545,0.17417,0.11367,0.98913,0.09333,-0.44207,-0.01609,-0.09209,0.99562,-0.00546],[0.99986,0.0,-0.01668,0.1671,0.0,1.0,0.0,-0.07295,0.01668,0.0,0.99986,-0.00675],[0.99986,0.0,-0.01668,0.1671,0.0,1.0,0.0,-0.03822,0.01668,0.0,0.99986,-0.12742]]},"b6":{"rest":[[0.0,0.0,0.0],[0.0,0.71181,0.01638],[0.0,0.78173,0.01596],[0.0,0.86428,0.00476],[0.0,0.97002,-0.04524],[0.0,1.10616,0.00894],[0.0,1.14737,0.01959],[0.05073,1.08214,0.02285],[0.12524,0.99952,0.01296],[0.12524,0.8159,0.01296],[0.12524,0.63705,0.01296],[-0.0453,1.07208,0.01181],[-0.12524,0.99952,0.01296],[-0.12524,0.8159,0.01296],[-0.12524,0.63705,0.01296],[0.08287,0.69141,0.0056],[0.08287,0.38419,0.0056],[0.08287,0.06361,0.0056],[0.08287,0.03424,0.11094],[-0.08287,0.69141,0.0056],[-0.08287,0.38419,0.0056],[-0.08287,0.06361,0.0056],[-0.08287,0.03424,0.11094]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01261,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.70398,0.0,0.0,1.0,-0.01638],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.77389,0.0,0.0,1.0,-0.01596],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.85644,0.0,0.0,1.0,-0.00476],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.96218,0.0,0.0,1.0,0.04524],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.09833,0.0,0.0,1.0,-0.00894],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.13953,0.0,0.0,1.0,-0.0196],[1.0,0.0,0.0,-0.05073,0.0,1.0,0.0,-1.0743,0.0,0.0,1.0,-0.02285],[0.73955,0.6723,0.03282,-0.75975,-0.67287,0.73969,0.01005,-0.6494,-0.01752,-0.02951,0.99941,0.01852],[0.64697,0.76038,0.05705,-0.81237,-0.50921,0.48653,-0.70993,-0.28183,-0.56757,0.43025,0.70196,-0.23483],[0.6001,0.79007,0.12515,-0.82868,-0.44064,0.45707,-0.77261,-0.09497,-0.66762,0.4085,0.62242,-0.17311],[1.0,0.0,0.0,0.0453,0.0,1.0,0.0,-1.06424,0.0,0.0,1.0,-0.01181],[0.73955,-0.6723,-0.03282,0.75975,0.67287,0.73969,0.01005,-0.6494,0.01752,-0.02951,0.99941,0.01852],[0.64697,-0.76038,-0.05705,0.81237,0.50921,0.48653,-0.70993,-0.28183,0.56757,0.43025,0.70196,-0.23483],[0.6001,-0.79007,-0.12515,0.82868,0.44064,0.45707,-0.77261,-0.09497,0.66762,0.4085,0.62242,-0.17311],[0.99549,0.09466,-0.00576,-0.14718,-0.09466,0.98813,-0.12097,-0.66694,-0.00576,0.12097,0.99264,-0.08778],[0.99153,0.12972,-0.00618,-0.16004,-0.12851,0.98693,0.09724,-0.3648,0.01871,-0.09562,0.99524,-0.00832],[0.99981,0.0,0.01929,-0.15335,0.0,1.0,0.0,-0.06361,-0.01929,0.0,0.99981,-0.00864],[0.99981,0.0,0.01929,-0.15335,0.0,1.0,0.0,-0.03424,-0.01929,0.0,0.99981,-0.11398],[0.99549,-0.09466,0.00576,0.14718,0.09466,0.98813,-0.12097,-0.66694,0.00576,0.12097,0.99264,-0.08778],[0.99153,-0.12972,0.00618,0.16004,0.12851,0.98693,0.09724,-0.3648,-0.01871,-0.09562,0.99524,-0.00832],[0.99981,0.0,-0.01929,0.15335,0.0,1.0,0.0,-0.06361,0.01929,0.0,0.99981,-0.00864],[0.99981,0.0,-0.01929,0.15335,0.0,1.0,0.0,-0.03424,0.01929,0.0,0.99981,-0.11398]]},"cuong_gk":{"rest":[[0.0,0.0,0.0],[0.0,0.86519,0.01668],[0.0,0.94157,0.01929],[0.0,1.04001,0.00513],[0.0,1.15742,-0.05351],[0.0,1.31549,0.01154],[0.0,1.35789,0.02261],[0.05603,1.2863,0.03036],[0.14309,1.1971,0.01473],[0.14309,0.97685,0.01473],[0.14309,0.76612,0.01473],[-0.05048,1.27507,0.01631],[-0.14309,1.1971,0.01473],[-0.14309,0.97685,0.01473],[-0.14309,0.76612,0.01473],[0.09352,0.83885,-0.00143],[0.09352,0.47112,-0.00143],[0.09352,0.07292,-0.00143],[0.09352,0.03893,0.12213],[-0.09352,0.83885,-0.00143],[-0.09352,0.47112,-0.00143],[-0.09352,0.07292,-0.00143],[-0.09352,0.03893,0.12213]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01495,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.85652,0.0,0.0,1.0,-0.01668],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.9329,0.0,0.0,1.0,-0.01929],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.03134,0.0,0.0,1.0,-0.00513],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.14874,0.0,0.0,1.0,0.05351],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.30682,0.0,0.0,1.0,-0.01154],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.34922,0.0,0.0,1.0,-0.02261],[1.0,0.0,0.0,-0.05604,0.0,1.0,0.0,-1.27763,0.0,0.0,1.0,-0.03036],[0.73945,0.67276,0.02468,-0.9057,-0.67251,0.73985,-0.01873,-0.78276,-0.03086,-0.00275,0.99952,-0.00704],[0.65362,0.75451,0.0591,-0.96519,-0.49901,0.48836,-0.71588,-0.34199,-0.56901,0.43842,0.69571,-0.297],[0.60356,0.78543,0.13713,-0.98712,-0.43234,0.46692,-0.77141,-0.12848,-0.66992,0.4063,0.62139,-0.21476],[1.0,0.0,0.0,0.05048,0.0,1.0,0.0,-1.26639,0.0,0.0,1.0,-0.01631],[0.73945,-0.67276,-0.02468,0.9057,0.67251,0.73985,-0.01873,-0.78276,0.03086,-0.00275,0.99952,-0.00704],[0.65362,-0.75451,-0.0591,0.96519,0.49901,0.48836,-0.71588,-0.34199,0.56901,0.43842,0.69571,-0.297],[0.60356,-0.78543,-0.13713,0.98712,0.43234,0.46692,-0.77141,-0.12848,0.66992,0.4063,0.62139,-0.21476],[0.99678,0.07999,-0.00522,-0.15963,-0.07999,0.98832,-0.12971,-0.81319,-0.00522,0.12971,0.99154,-0.10578],[0.99313,0.11686,-0.00592,-0.17636,-0.11582,0.98901,0.09194,-0.45163,0.0166,-0.09062,0.99575,-0.00582],[0.99992,0.0,0.01221,-0.16916,0.0,1.0,0.0,-0.07292,-0.01221,0.0,0.99992,-0.00759],[0.99992,0.0,0.01221,-0.16916,0.0,1.0,0.0,-0.03893,-0.01221,0.0,0.99992,-0.13115],[0.99678,-0.07999,0.00522,0.15963,0.07999,0.98832,-0.12971,-0.81319,0.00522,0.12971,0.99154,-0.10578],[0.99313,-0.11686,0.00592,0.17636,0.11582,0.98901,0.09194,-0.45163,-0.0166,-0.09062,0.99575,-0.00582],[0.99992,0.0,-0.01221,0.16916,0.0,1.0,0.0,-0.07292,0.01221,0.0,0.99992,-0.00759],[0.99992,0.0,-0.01221,0.16916,0.0,1.0,0.0,-0.03893,0.01221,0.0,0.99992,-0.13115]]},"du":{"rest":[[0.0,0.0,0.0],[0.0,0.79278,0.01851],[0.0,0.87069,0.01811],[0.0,0.96219,0.00647],[0.0,1.07296,-0.04557],[0.0,1.21513,0.00956],[0.0,1.25582,0.02187],[0.05546,1.1901,0.02203],[0.13172,1.10566,0.0141],[0.13172,0.90383,0.0141],[0.13172,0.70724,0.0141],[-0.04738,1.18,0.01242],[-0.13172,1.10566,0.0141],[-0.13172,0.90383,0.0141],[-0.13172,0.70724,0.0141],[0.08656,0.7682,0.00528],[0.08656,0.4259,0.00528],[0.08656,0.0682,0.00528],[0.08656,0.0355,0.11761],[-0.08656,0.7682,0.00528],[-0.08656,0.4259,0.00528],[-0.08656,0.0682,0.00528],[-0.08656,0.0355,0.11761]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.013,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.78479,0.0,0.0,1.0,-0.01851],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.8627,0.0,0.0,1.0,-0.01811],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.95419,0.0,0.0,1.0,-0.00647],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.06496,0.0,0.0,1.0,0.04557],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.20714,0.0,0.0,1.0,-0.00956],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.24782,0.0,0.0,1.0,-0.02187],[1.0,0.0,0.0,-0.05546,0.0,1.0,0.0,-1.1821,0.0,0.0,1.0,-0.02203],[0.73471,0.67777,0.0289,-0.84114,-0.678,0.73506,-0.0024,-0.71751,-0.02287,-0.01783,0.99958,0.00849],[0.65274,0.7551,0.06136,-0.89301,-0.50347,0.49289,-0.70964,-0.32235,-0.56609,0.43231,0.70189,-0.2686],[0.60481,0.78531,0.13226,-0.91207,-0.43302,0.46366,-0.77299,-0.11697,-0.66836,0.41024,0.62048,-0.19966],[1.0,0.0,0.0,0.04738,0.0,1.0,0.0,-1.172,0.0,0.0,1.0,-0.01242],[0.73471,-0.67777,-0.0289,0.84114,0.678,0.73506,-0.0024,-0.71751,0.02287,-0.01783,0.99958,0.00849],[0.65274,-0.7551,-0.06136,0.89301,0.50347,0.49289,-0.70964,-0.32235,0.56609,0.43231,0.70189,-0.2686],[0.60481,-0.78531,-0.13226,0.91207,0.43302,0.46366,-0.77299,-0.11697,0.66836,0.41024,0.62048,-0.19966],[0.99571,0.09232,-0.00544,-0.15634,-0.09232,0.98881,-0.11722,-0.74308,-0.00544,0.11722,0.99309,-0.09389],[0.99273,0.12019,-0.00576,-0.16773,-0.11911,0.98835,0.09473,-0.40704,0.01708,-0.09335,0.99549,-0.00785],[0.99982,0.0,0.01925,-0.16095,0.0,1.0,0.0,-0.0682,-0.01925,0.0,0.99982,-0.00843],[0.99982,0.0,0.01925,-0.16095,0.0,1.0,0.0,-0.0355,-0.01925,0.0,0.99982,-0.12075],[0.99571,-0.09232,0.00544,0.15634,0.09232,0.98881,-0.11722,-0.74308,0.00544,0.11722,0.99309,-0.09389],[0.99273,-0.12019,0.00576,0.16773,0.11911,0.98835,0.09473,-0.40704,-0.01708,-0.09335,0.99549,-0.00785],[0.99982,0.0,-0.01925,0.16095,0.0,1.0,0.0,-0.0682,0.01925,0.0,0.99982,-0.00843],[0.99982,0.0,-0.01925,0.16095,0.0,1.0,0.0,-0.0355,0.01925,0.0,0.99982,-0.12075]]},"duc":{"rest":[[0.0,0.0,0.0],[0.0,0.71581,0.01755],[0.0,0.78657,0.01712],[0.0,0.87143,0.0062],[0.0,0.97714,-0.04556],[0.0,1.11436,0.00943],[0.0,1.15483,0.02134],[0.05234,1.09039,0.01892],[0.12588,1.00747,0.01329],[0.12588,0.82204,0.01329],[0.12588,0.64308,0.01329],[-0.04554,1.07971,0.01188],[-0.12588,1.00747,0.01329],[-0.12588,0.82204,0.01329],[-0.12588,0.64308,0.01329],[0.08312,0.69604,0.00488],[0.08312,0.38664,0.00488],[0.08312,0.06522,0.00488],[0.08312,0.03458,0.1114],[-0.08312,0.69604,0.00488],[-0.08312,0.38664,0.00488],[-0.08312,0.06522,0.00488],[-0.08312,0.03458,0.1114]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01231,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.70758,0.0,0.0,1.0,-0.01755],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.77834,0.0,0.0,1.0,-0.01712],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.8632,0.0,0.0,1.0,-0.0062],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.96891,0.0,0.0,1.0,0.04556],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.10612,0.0,0.0,1.0,-0.00944],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.1466,0.0,0.0,1.0,-0.02134],[1.0,0.0,0.0,-0.05233,0.0,1.0,0.0,-1.08216,0.0,0.0,1.0,-0.01892],[0.73469,0.67773,0.03018,-0.7701,-0.67813,0.73493,0.00421,-0.64906,-0.01932,-0.02356,0.99954,0.01269],[0.64982,0.75786,0.05818,-0.81824,-0.51082,0.4921,-0.70491,-0.28731,-0.56286,0.42835,0.7069,-0.23686],[0.60335,0.78766,0.12472,-0.83462,-0.43746,0.45767,-0.77406,-0.09725,-0.66678,0.41247,0.62071,-0.17696],[1.0,0.0,0.0,0.04554,0.0,1.0,0.0,-1.07147,0.0,0.0,1.0,-0.01188],[0.73469,-0.67773,-0.03018,0.7701,0.67813,0.73493,0.00421,-0.64906,0.01932,-0.02356,0.99954,0.01269],[0.64982,-0.75786,-0.05818,0.81824,0.51082,0.4921,-0.70491,-0.28731,0.56286,0.42835,0.7069,-0.23686],[0.60335,-0.78766,-0.12472,0.83462,0.43746,0.45767,-0.77406,-0.09725,0.66678,0.41247,0.62071,-0.17696],[0.99528,0.09687,-0.0061,-0.14932,-0.09687,0.9874,-0.12517,-0.67047,-0.0061,0.12517,0.99212,-0.09043],[0.99132,0.13134,-0.00655,-0.16203,-0.13005,0.98652,0.09931,-0.36678,0.01951,-0.09759,0.99504,-0.00829],[0.99981,0.0,0.0195,-0.15509,0.0,1.0,0.0,-0.06522,-0.0195,0.0,0.99981,-0.00867],[0.99981,0.0,0.0195,-0.15509,0.0,1.0,0.0,-0.03458,-0.0195,0.0,0.99981,-0.11519],[0.99528,-0.09687,0.0061,0.14932,0.09687,0.9874,-0.12517,-0.67047,0.0061,0.12517,0.99212,-0.09043],[0.99132,-0.13134,0.00655,0.16203,0.13005,0.98652,0.09931,-0.36678,-0.01951,-0.09759,0.99504,-0.00829],[0.99981,0.0,-0.0195,0.15509,0.0,1.0,0.0,-0.06522,0.0195,0.0,0.99981,-0.00867],[0.99981,0.0,-0.0195,0.15509,0.0,1.0,0.0,-0.03458,0.0195,0.0,0.99981,-0.11519]]},"k1":{"rest":[[0.0,0.0,0.0],[0.0,0.7689,0.01787],[0.0,0.84526,0.01674],[0.0,0.93288,0.00592],[0.0,1.04196,-0.04364],[0.0,1.18001,0.00856],[0.0,1.22248,0.02028],[0.05452,1.15616,0.0219],[0.12818,1.07286,0.0135],[0.12818,0.87757,0.0135],[0.12818,0.68478,0.0135],[-0.04662,1.14632,0.01224],[-0.12818,1.07286,0.0135],[-0.12818,0.87757,0.0135],[-0.12818,0.68478,0.0135],[0.08439,0.74384,0.0075],[0.08439,0.41162,0.0075],[0.08439,0.06673,0.0075],[0.08439,0.03482,0.11603],[-0.08439,0.74384,0.0075],[-0.08439,0.41162,0.0075],[-0.08439,0.06673,0.0075],[-0.08439,0.03482,0.11603]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01278,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.76136,0.0,0.0,1.0,-0.01787],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.83772,0.0,0.0,1.0,-0.01674],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.92534,0.0,0.0,1.0,-0.00592],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.03441,0.0,0.0,1.0,0.04364],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.17246,0.0,0.0,1.0,-0.00856],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.21493,0.0,0.0,1.0,-0.02028],[1.0,0.0,0.0,-0.05452,0.0,1.0,0.0,-1.14861,0.0,0.0,1.0,-0.0219],[0.73906,0.67282,0.03341,-0.81194,-0.67342,0.73917,0.01111,-0.70128,-0.01722,-0.03071,0.99938,0.02143],[0.64779,0.75957,0.05844,-0.86843,-0.50423,0.485,-0.71451,-0.30762,-0.57107,0.43339,0.69718,-0.25873],[0.60271,0.78724,0.13039,-0.88595,-0.43757,0.46271,-0.77099,-0.11177,-0.66729,0.40763,0.62335,-0.19206],[1.0,0.0,0.0,0.04662,0.0,1.0,0.0,-1.13878,0.0,0.0,1.0,-0.01224],[0.73906,-0.67282,-0.03341,0.81194,0.67342,0.73917,0.01111,-0.70128,0.01722,-0.03071,0.99938,0.02143],[0.64779,-0.75957,-0.05844,0.86843,0.50423,0.485,-0.71451,-0.30762,0.57107,0.43339,0.69718,-0.25873],[0.60271,-0.78724,-0.13039,0.88595,0.43757,0.46271,-0.77099,-0.11177,0.66729,0.40763,0.62335,-0.19206],[0.99546,0.09504,-0.00527,-0.15395,-0.09504,0.98935,-0.11022,-0.71961,-0.00527,0.11022,0.99389,-0.08816],[0.99252,0.12192,-0.00551,-0.16455,-0.1209,0.98838,0.09214,-0.39292,0.01668,-0.09078,0.99573,-0.00886],[0.99979,0.0,0.02063,-0.15789,0.0,1.0,0.0,-0.06673,-0.02063,0.0,0.99979,-0.00908],[0.99979,0.0,0.02063,-0.15789,0.0,1.0,0.0,-0.03482,-0.02063,0.0,0.99979,-0.11762],[0.99546,-0.09504,0.00527,0.15395,0.09504,0.98935,-0.11022,-0.71961,0.00527,0.11022,0.99389,-0.08816],[0.99252,-0.12192,0.00551,0.16455,0.1209,0.98838,0.09214,-0.39292,-0.01668,-0.09078,0.99573,-0.00886],[0.99979,0.0,-0.02063,0.15789,0.0,1.0,0.0,-0.06673,0.02063,0.0,0.99979,-0.00908],[0.99979,0.0,-0.02063,0.15789,0.0,1.0,0.0,-0.03482,0.02063,0.0,0.99979,-0.11762]]},"k2":{"rest":[[0.0,0.0,0.0],[0.0,0.72827,0.01871],[0.0,0.8145,0.01306],[0.0,0.89378,0.00558],[0.0,0.99795,-0.02457],[0.0,1.10871,0.00298],[0.0,1.15878,0.01289],[0.0512,1.09286,0.01238],[0.10708,1.01526,0.01237],[0.10708,0.82248,0.01237],[0.10708,0.63568,0.01237],[-0.04225,1.08515,0.00776],[-0.10708,1.01526,0.01237],[-0.10708,0.82248,0.01237],[-0.10708,0.63568,0.01237],[0.07481,0.70008,0.02739],[0.07481,0.37725,0.02739],[0.07481,0.06219,0.02739],[0.07481,0.028,0.12215],[-0.07481,0.70008,0.02739],[-0.07481,0.37725,0.02739],[-0.07481,0.06219,0.02739],[-0.07481,0.028,0.12215]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.00761,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.72254,0.0,0.0,1.0,-0.01871],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.80876,0.0,0.0,1.0,-0.01306],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.88805,0.0,0.0,1.0,-0.00558],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.99221,0.0,0.0,1.0,0.02457],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.10298,0.0,0.0,1.0,-0.00298],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.15304,0.0,0.0,1.0,-0.01289],[1.0,0.0,0.0,-0.0512,0.0,1.0,0.0,-1.08713,0.0,0.0,1.0,-0.01238],[0.7426,0.6682,0.04537,-0.75464,-0.66974,0.74103,0.04821,-0.67698,-0.00141,-0.06618,0.99781,0.05462],[0.64545,0.76124,0.06257,-0.81238,-0.503,0.48527,-0.7152,-0.29957,-0.5748,0.43015,0.69612,-0.23917],[0.60423,0.78617,0.12975,-0.82731,-0.4372,0.46325,-0.77088,-0.10979,-0.66615,0.40906,0.62363,-0.18275],[1.0,0.0,0.0,0.04225,0.0,1.0,0.0,-1.07941,0.0,0.0,1.0,-0.00776],[0.7426,-0.6682,-0.04537,0.75464,0.66974,0.74103,0.04821,-0.67698,0.00141,-0.06618,0.99781,0.05462],[0.64545,-0.76124,-0.06257,0.81238,0.503,0.48527,-0.7152,-0.29957,0.5748,0.43015,0.69612,-0.23917],[0.60423,-0.78617,-0.12975,0.82731,0.4372,0.46325,-0.77088,-0.10979,0.66615,0.40906,0.62363,-0.18275],[0.99206,0.12577,-0.00269,-0.16147,-0.12577,0.99114,-0.0426,-0.67762,-0.00269,0.0426,0.99909,-0.05675],[0.99623,0.08666,-0.0039,-0.14726,-0.08578,0.99087,0.10404,-0.36533,0.01288,-0.10331,0.99457,-0.00373],[0.99886,0.0,0.04783,-0.14268,0.0,1.0,0.0,-0.06219,-0.04783,0.0,0.99886,-0.00154],[0.99886,0.0,0.04783,-0.14268,0.0,1.0,0.0,-0.028,-0.04783,0.0,0.99886,-0.09631],[0.99206,-0.12577,0.00269,0.16147,0.12577,0.99114,-0.0426,-0.67762,0.00269,0.0426,0.99909,-0.05675],[0.99623,-0.08666,0.0039,0.14726,0.08578,0.99087,0.10404,-0.36533,-0.01288,-0.10331,0.99457,-0.00373],[0.99886,0.0,-0.04783,0.14268,0.0,1.0,0.0,-0.06219,0.04783,0.0,0.99886,-0.00154],[0.99886,0.0,-0.04783,0.14268,0.0,1.0,0.0,-0.028,0.04783,0.0,0.99886,-0.09631]]},"k3":{"rest":[[0.0,0.0,0.0],[0.0,0.78943,0.01708],[0.0,0.86827,0.01638],[0.0,0.95721,0.00518],[0.0,1.06828,-0.04408],[0.0,1.20828,0.0087],[0.0,1.25135,0.02052],[0.05444,1.18428,0.02222],[0.13022,1.10009,0.0137],[0.13022,0.89855,0.0137],[0.13022,0.70156,0.0137],[-0.0472,1.17478,0.01207],[-0.13022,1.10009,0.0137],[-0.13022,0.89855,0.0137],[-0.13022,0.70156,0.0137],[0.08737,0.76425,0.00779],[0.08737,0.42333,0.00779],[0.08737,0.06814,0.00779],[0.08737,0.03518,0.11902],[-0.08737,0.76425,0.00779],[-0.08737,0.42333,0.00779],[-0.08737,0.06814,0.00779],[-0.08737,0.03518,0.11902]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01288,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.78207,0.0,0.0,1.0,-0.01708],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.86091,0.0,0.0,1.0,-0.01638],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.94985,0.0,0.0,1.0,-0.00518],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.06092,0.0,0.0,1.0,0.04408],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.20092,0.0,0.0,1.0,-0.0087],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.24398,0.0,0.0,1.0,-0.02051],[1.0,0.0,0.0,-0.05444,0.0,1.0,0.0,-1.17692,0.0,0.0,1.0,-0.02222],[0.7401,0.67173,0.03215,-0.83083,-0.67222,0.74032,0.00675,-0.72152,-0.01926,-0.02661,0.99946,0.01789],[0.64854,0.75897,0.05788,-0.88914,-0.50376,0.48498,-0.71486,-0.31492,-0.57063,0.43446,0.69687,-0.26691],[0.60373,0.78612,0.13239,-0.90722,-0.43578,0.46451,-0.77093,-0.11679,-0.66754,0.40774,0.62301,-0.19757],[1.0,0.0,0.0,0.0472,0.0,1.0,0.0,-1.16742,0.0,0.0,1.0,-0.01207],[0.7401,-0.67173,-0.03215,0.83083,0.67222,0.74032,0.00675,-0.72152,0.01926,-0.02661,0.99946,0.01789],[0.64854,-0.75897,-0.05788,0.88914,0.50376,0.48498,-0.71486,-0.31492,0.57063,0.43446,0.69687,-0.26691],[0.60373,-0.78612,-0.13239,0.90722,0.43578,0.46451,-0.77093,-0.11679,0.66754,0.40774,0.62301,-0.19757],[0.99592,0.09011,-0.00488,-0.15518,-0.09011,0.99008,-0.10783,-0.74067,-0.00488,0.10783,0.99416,-0.08893],[0.99306,0.1175,-0.00508,-0.16632,-0.11652,0.98879,0.09332,-0.40505,0.01599,-0.09208,0.99562,-0.00763],[0.99978,0.0,0.0208,-0.15968,0.0,1.0,0.0,-0.06814,-0.0208,0.0,0.99978,-0.00808],[0.99978,0.0,0.0208,-0.15968,0.0,1.0,0.0,-0.03518,-0.0208,0.0,0.99978,-0.11932],[0.99592,-0.09011,0.00488,0.15518,0.09011,0.99008,-0.10783,-0.74067,0.00488,0.10783,0.99416,-0.08893],[0.99306,-0.1175,0.00508,0.16632,0.11652,0.98879,0.09332,-0.40505,-0.01599,-0.09208,0.99562,-0.00763],[0.99978,0.0,-0.0208,0.15968,0.0,1.0,0.0,-0.06814,0.0208,0.0,0.99978,-0.00808],[0.99978,0.0,-0.0208,0.15968,0.0,1.0,0.0,-0.03518,0.0208,0.0,0.99978,-0.11932]]},"k4":{"rest":[[0.0,0.0,0.0],[0.0,0.69358,0.01971],[0.0,0.77711,0.01223],[0.0,0.85284,0.00507],[0.0,0.95435,-0.02426],[0.0,1.06236,0.00283],[0.0,1.10934,0.01379],[0.04418,1.04616,0.01232],[0.10559,0.96966,0.01185],[0.10559,0.78517,0.01185],[0.10559,0.60644,0.01185],[-0.04125,1.03976,0.00829],[-0.10559,0.96966,0.01185],[-0.10559,0.78517,0.01185],[-0.10559,0.60644,0.01185],[0.07352,0.66754,0.02761],[0.07352,0.35923,0.02761],[0.07352,0.05974,0.02761],[0.07352,0.02811,0.11981],[-0.07352,0.66754,0.02761],[-0.07352,0.35923,0.02761],[-0.07352,0.05974,0.02761],[-0.07352,0.02811,0.11981]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.00815,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.68784,0.0,0.0,1.0,-0.01971],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.77137,0.0,0.0,1.0,-0.01223],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.8471,0.0,0.0,1.0,-0.00507],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.9486,0.0,0.0,1.0,0.02425],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.05662,0.0,0.0,1.0,-0.00283],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.1036,0.0,0.0,1.0,-0.01379],[1.0,0.0,0.0,-0.04418,0.0,1.0,0.0,-1.04041,0.0,0.0,1.0,-0.01232],[0.74555,0.66488,0.04575,-0.72015,-0.66645,0.74387,0.04998,-0.64725,-0.0008,-0.06775,0.9977,0.05357],[0.64451,0.76219,0.06063,-0.77754,-0.50658,0.48507,-0.7128,-0.28335,-0.57269,0.42869,0.69874,-0.22535],[0.60329,0.78737,0.12682,-0.79163,-0.43867,0.46041,-0.77174,-0.10038,-0.66604,0.40995,0.62316,-0.17186],[1.0,0.0,0.0,0.04125,0.0,1.0,0.0,-1.03401,0.0,0.0,1.0,-0.00829],[0.74555,-0.66488,-0.04575,0.72015,0.66645,0.74387,0.04998,-0.64725,0.0008,-0.06775,0.9977,0.05357],[0.64451,-0.76219,-0.06063,0.77754,0.50658,0.48507,-0.7128,-0.28335,0.57269,0.42869,0.69874,-0.22535],[0.60329,-0.78737,-0.12682,0.79163,0.43867,0.46041,-0.77174,-0.10038,0.66604,0.40995,0.62316,-0.17186],[0.99174,0.12827,-0.00264,-0.15773,-0.12827,0.99089,-0.04104,-0.64521,-0.00264,0.04104,0.99915,-0.05456],[0.99614,0.08773,-0.00404,-0.14372,-0.08676,0.9902,0.10944,-0.3474,0.01361,-0.10866,0.99399,-0.00285],[0.9988,0.0,0.04895,-0.13925,0.0,1.0,0.0,-0.05974,-0.04895,0.0,0.9988,-0.00068],[0.9988,0.0,0.04895,-0.13925,0.0,1.0,0.0,-0.02811,-0.04895,0.0,0.9988,-0.09287],[0.99174,-0.12827,0.00264,0.15773,0.12827,0.99089,-0.04104,-0.64521,0.00264,0.04104,0.99915,-0.05456],[0.99614,-0.08773,0.00404,0.14372,0.08676,0.9902,0.10944,-0.3474,-0.01361,-0.10866,0.99399,-0.00285],[0.9988,0.0,-0.04895,0.13925,0.0,1.0,0.0,-0.05974,0.04895,0.0,0.9988,-0.00068],[0.9988,0.0,-0.04895,0.13925,0.0,1.0,0.0,-0.02811,0.04895,0.0,0.9988,-0.09287]]},"k5":{"rest":[[0.0,0.0,0.0],[0.0,0.81138,0.01833],[0.0,0.88999,0.01806],[0.0,0.98287,0.00637],[0.0,1.09518,-0.04453],[0.0,1.23679,0.00907],[0.0,1.27859,0.0207],[0.05461,1.21226,0.02243],[0.13176,1.12797,0.01406],[0.13176,0.91978,0.01406],[0.13176,0.71929,0.01406],[-0.04777,1.20251,0.01265],[-0.13176,1.12797,0.01406],[-0.13176,0.91978,0.01406],[-0.13176,0.71929,0.01406],[0.08701,0.78485,0.00726],[0.08701,0.43516,0.00726],[0.08701,0.06966,0.00726],[0.08701,0.03566,0.12119],[-0.08701,0.78485,0.00726],[-0.08701,0.43516,0.00726],[-0.08701,0.06966,0.00726],[-0.08701,0.03566,0.12119]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.0131,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.80375,0.0,0.0,1.0,-0.01833],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.88237,0.0,0.0,1.0,-0.01806],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.97525,0.0,0.0,1.0,-0.00637],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.08755,0.0,0.0,1.0,0.04453],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.22916,0.0,0.0,1.0,-0.00907],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.27096,0.0,0.0,1.0,-0.0207],[1.0,0.0,0.0,-0.05461,0.0,1.0,0.0,-1.20463,0.0,0.0,1.0,-0.02243],[0.73707,0.67516,0.02972,-0.85394,-0.67544,0.73742,-0.00083,-0.73715,-0.02247,-0.01946,0.99956,0.01072],[0.6517,0.75606,0.06042,-0.90935,-0.50218,0.48981,-0.71267,-0.32664,-0.56841,0.43411,0.6989,-0.27483],[0.60499,0.78482,0.13434,-0.92851,-0.43269,0.46568,-0.77196,-0.1218,-0.66841,0.4089,0.62132,-0.20344],[1.0,0.0,0.0,0.04777,0.0,1.0,0.0,-1.19488,0.0,0.0,1.0,-0.01265],[0.73707,-0.67516,-0.02972,0.85394,0.67544,0.73742,-0.00083,-0.73715,0.02247,-0.01946,0.99956,0.01072],[0.6517,-0.75606,-0.06042,0.90935,0.50218,0.48981,-0.71267,-0.32664,0.56841,0.43411,0.6989,-0.27483],[0.60499,-0.78482,-0.13434,0.92851,0.43269,0.46568,-0.77196,-0.1218,0.66841,0.4089,0.62132,-0.20344],[0.99562,0.09339,-0.00508,-0.15918,-0.09339,0.98972,-0.10828,-0.76032,-0.00508,0.10828,0.99411,-0.09093],[0.99337,0.11489,-0.00523,-0.16817,-0.11388,0.98896,0.09482,-0.41701,0.01606,-0.09359,0.99548,-0.00649],[0.99978,0.0,0.02096,-0.16148,0.0,1.0,0.0,-0.06967,-0.02096,0.0,0.99978,-0.00708],[0.99978,0.0,0.02096,-0.16148,0.0,1.0,0.0,-0.03567,-0.02096,0.0,0.99978,-0.12101],[0.99562,-0.09339,0.00508,0.15918,0.09339,0.98972,-0.10828,-0.76032,0.00508,0.10828,0.99411,-0.09093],[0.99337,-0.11489,0.00523,0.16817,0.11388,0.98896,0.09482,-0.41701,-0.01606,-0.09359,0.99548,-0.00649],[0.99978,0.0,-0.02096,0.16148,0.0,1.0,0.0,-0.06967,0.02096,0.0,0.99978,-0.00708],[0.99978,0.0,-0.02096,0.16148,0.0,1.0,0.0,-0.03567,0.02096,0.0,0.99978,-0.12101]]},"khang":{"rest":[[0.0,0.0,0.0],[0.0,0.81352,0.01583],[0.0,0.88999,0.01757],[0.0,0.98138,0.00438],[0.0,1.09537,-0.04987],[0.0,1.24494,0.01038],[0.0,1.28676,0.02133],[0.05394,1.21764,0.02871],[0.13661,1.13091,0.01412],[0.13661,0.92468,0.01412],[0.13661,0.72359,0.01412],[-0.04858,1.20783,0.01389],[-0.13661,1.13091,0.01412],[-0.13661,0.92468,0.01412],[-0.13661,0.72359,0.01412],[0.09097,0.7892,0.0016],[0.09097,0.44086,0.0016],[0.09097,0.06867,0.0016],[0.09097,0.03666,0.11778],[-0.09097,0.7892,0.0016],[-0.09097,0.44086,0.0016],[-0.09097,0.06867,0.0016],[-0.09097,0.03666,0.11778]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01387,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.80541,0.0,0.0,1.0,-0.01583],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.88188,0.0,0.0,1.0,-0.01757],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.97327,0.0,0.0,1.0,-0.00438],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.08726,0.0,0.0,1.0,0.04987],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.23683,0.0,0.0,1.0,-0.01038],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.27865,0.0,0.0,1.0,-0.02133],[1.0,0.0,0.0,-0.05394,0.0,1.0,0.0,-1.20953,0.0,0.0,1.0,-0.02871],[0.73947,0.6726,0.02825,-0.85661,-0.6727,0.73988,-0.00718,-0.73874,-0.02573,-0.01369,0.99957,0.00477],[0.65122,0.75657,0.05932,-0.91426,-0.50112,0.48741,-0.71506,-0.32376,-0.56991,0.43593,0.69654,-0.2769],[0.60173,0.78741,0.1338,-0.93443,-0.43546,0.46387,-0.77149,-0.11783,-0.66955,0.40596,0.62201,-0.2014],[1.0,0.0,0.0,0.04858,0.0,1.0,0.0,-1.19973,0.0,0.0,1.0,-0.01389],[0.73947,-0.6726,-0.02825,0.85661,0.6727,0.73988,-0.00718,-0.73874,0.02573,-0.01369,0.99957,0.00477],[0.65122,-0.75657,-0.05932,0.91426,0.50112,0.48741,-0.71506,-0.32376,0.56991,0.43593,0.69654,-0.2769],[0.60173,-0.78741,-0.1338,0.93443,0.43546,0.46387,-0.77149,-0.11783,0.66955,0.40596,0.62201,-0.2014],[0.99677,0.08012,-0.00505,-0.15325,-0.08012,0.98888,-0.12528,-0.76492,-0.00505,0.12528,0.99211,-0.09898],[0.99273,0.12023,-0.00573,-0.17025,-0.1192,0.98862,0.09176,-0.42164,0.01669,-0.09041,0.99577,-0.00755],[0.99989,0.0,0.01451,-0.16339,0.0,1.0,0.0,-0.06867,-0.01451,0.0,0.99989,-0.00871],[0.99989,0.0,0.01451,-0.16339,0.0,1.0,0.0,-0.03666,-0.01451,0.0,0.99989,-0.1249],[0.99677,-0.08012,0.00505,0.15325,0.08012,0.98888,-0.12528,-0.76492,0.00505,0.12528,0.99211,-0.09898],[0.99273,-0.12023,0.00573,0.17025,0.1192,0.98862,0.09176,-0.42164,-0.01669,-0.09041,0.99577,-0.00755],[0.99989,0.0,-0.01451,0.16339,0.0,1.0,0.0,-0.06867,0.01451,0.0,0.99989,-0.00871],[0.99989,0.0,-0.01451,0.16339,0.0,1.0,0.0,-0.03666,0.01451,0.0,0.99989,-0.1249]]},"nam":{"rest":[[0.0,0.0,0.0],[0.0,0.75108,0.01809],[0.0,0.83294,0.01456],[0.0,0.91752,0.00523],[0.0,1.02434,-0.03581],[0.0,1.15104,0.00609],[0.0,1.19829,0.01706],[0.05176,1.13065,0.01859],[0.11978,1.04944,0.01289],[0.11978,0.85459,0.01289],[0.11978,0.66477,0.01289],[-0.04469,1.12146,0.00999],[-0.11978,1.04944,0.01289],[-0.11978,0.85459,0.01289],[-0.11978,0.66477,0.01289],[0.08155,0.72542,0.0151],[0.08155,0.39618,0.0151],[0.08155,0.06461,0.0151],[0.08155,0.0318,0.11845],[-0.08155,0.72542,0.0151],[-0.08155,0.39618,0.0151],[-0.08155,0.06461,0.0151],[-0.08155,0.0318,0.11845]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.0106,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.74461,0.0,0.0,1.0,-0.01809],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.82648,0.0,0.0,1.0,-0.01456],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.91106,0.0,0.0,1.0,-0.00523],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.01787,0.0,0.0,1.0,0.03581],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.14457,0.0,0.0,1.0,-0.00609],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.19182,0.0,0.0,1.0,-0.01706],[1.0,0.0,0.0,-0.05176,0.0,1.0,0.0,-1.12418,0.0,0.0,1.0,-0.01859],[0.73994,0.6716,0.03799,-0.78958,-0.67258,0.7396,0.02507,-0.69114,-0.01126,-0.0441,0.99896,0.03447],[0.64625,0.76076,0.06004,-0.8464,-0.50397,0.48454,-0.71501,-0.3034,-0.57304,0.43182,0.69653,-0.24999],[0.60336,0.78653,0.13164,-0.86262,-0.43669,0.46399,-0.77073,-0.1123,-0.66728,0.40754,0.62342,-0.18723],[1.0,0.0,0.0,0.04469,0.0,1.0,0.0,-1.115,0.0,0.0,1.0,-0.00999],[0.73994,-0.6716,-0.03799,0.78958,0.67258,0.7396,0.02507,-0.69114,0.01126,-0.0441,0.99896,0.03447],[0.64625,-0.76076,-0.06004,0.8464,0.50397,0.48454,-0.71501,-0.3034,0.57304,0.43182,0.69653,-0.24999],[0.60336,-0.78653,-0.13164,0.86262,0.43669,0.46399,-0.77073,-0.1123,0.66728,0.40754,0.62342,-0.18723],[0.99473,0.10241,-0.00433,-0.15468,-0.10241,0.99117,-0.08419,-0.70298,-0.00433,0.08419,0.99644,-0.07523],[0.99383,0.11084,-0.00428,-0.15789,-0.10992,0.98927,0.09625,-0.37986,0.0149,-0.09519,0.99535,-0.00697],[0.99951,0.0,0.03127,-0.15198,0.0,1.0,0.0,-0.06461,-0.03127,0.0,0.99951,-0.00616],[0.99951,0.0,0.03127,-0.15198,0.0,1.0,0.0,-0.0318,-0.03127,0.0,0.99951,-0.1095],[0.99473,-0.10241,0.00433,0.15468,0.10241,0.99117,-0.08419,-0.70298,0.00433,0.08419,0.99644,-0.07523],[0.99383,-0.11084,0.00428,0.15789,0.10992,0.98927,0.09625,-0.37986,-0.0149,-0.09519,0.99535,-0.00697],[0.99951,0.0,-0.03127,0.15198,0.0,1.0,0.0,-0.06461,0.03127,0.0,0.99951,-0.00616],[0.99951,0.0,-0.03127,0.15198,0.0,1.0,0.0,-0.0318,0.03127,0.0,0.99951,-0.1095]]},"phong":{"rest":[[0.0,0.0,0.0],[0.0,0.86674,0.01817],[0.0,0.94554,0.0196],[0.0,1.04522,0.0068],[0.0,1.16169,-0.04956],[0.0,1.31365,0.01065],[0.0,1.35354,0.02287],[0.05595,1.28671,0.0254],[0.14013,1.19931,0.01474],[0.14013,0.97683,0.01474],[0.14013,0.76594,0.01474],[-0.04996,1.27611,0.01447],[-0.14013,1.19931,0.01474],[-0.14013,0.97683,0.01474],[-0.14013,0.76594,0.01474],[0.0915,0.83892,0.00279],[0.0915,0.4686,0.00279],[0.0915,0.07378,0.00279],[0.0915,0.03843,0.12516],[-0.0915,0.83892,0.00279],[-0.0915,0.4686,0.00279],[-0.0915,0.07378,0.00279],[-0.0915,0.03843,0.12516]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01454,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.85849,0.0,0.0,1.0,-0.01817],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.93729,0.0,0.0,1.0,-0.0196],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.03697,0.0,0.0,1.0,-0.0068],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.15344,0.0,0.0,1.0,0.04956],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.3054,0.0,0.0,1.0,-0.01065],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.34529,0.0,0.0,1.0,-0.02287],[1.0,0.0,0.0,-0.05595,0.0,1.0,0.0,-1.27846,0.0,0.0,1.0,-0.02541],[0.73777,0.67458,0.02521,-0.90723,-0.67442,0.73818,-0.01568,-0.78448,-0.02918,-0.00543,0.99956,-0.00417],[0.65451,0.75369,0.05983,-0.96492,-0.49988,0.49075,-0.71364,-0.34586,-0.56722,0.43717,0.69795,-0.29703],[0.60648,0.78306,0.13783,-0.9862,-0.4296,0.4686,-0.77192,-0.13248,-0.66905,0.40894,0.6206,-0.21763],[1.0,0.0,0.0,0.04997,0.0,1.0,0.0,-1.26786,0.0,0.0,1.0,-0.01447],[0.73777,-0.67458,-0.02521,0.90723,0.67442,0.73818,-0.01568,-0.78448,0.02918,-0.00543,0.99956,-0.00417],[0.65451,-0.75369,-0.05983,0.96492,0.49988,0.49075,-0.71364,-0.34586,0.56722,0.43717,0.69795,-0.29703],[0.60648,-0.78306,-0.13783,0.9862,0.4296,0.4686,-0.77192,-0.13248,0.66905,0.40894,0.6206,-0.21763],[0.99614,0.08761,-0.00518,-0.1639,-0.08761,0.9892,-0.11753,-0.81335,-0.00518,0.11753,0.99306,-0.09993],[0.99364,0.11247,-0.00546,-0.17513,-0.11145,0.98924,0.09482,-0.44993,0.01607,-0.09361,0.99548,-0.00464],[0.99986,0.0,0.01681,-0.16807,0.0,1.0,0.0,-0.07378,-0.01681,0.0,0.99986,-0.00606],[0.99986,0.0,0.01681,-0.16807,0.0,1.0,0.0,-0.03843,-0.01681,0.0,0.99986,-0.12843],[0.99614,-0.08761,0.00518,0.1639,0.08761,0.9892,-0.11753,-0.81335,0.00518,0.11753,0.99306,-0.09993],[0.99364,-0.11247,0.00546,0.17513,0.11145,0.98924,0.09482,-0.44993,-0.01607,-0.09361,0.99548,-0.00464],[0.99986,0.0,-0.01681,0.16807,0.0,1.0,0.0,-0.07378,0.01681,0.0,0.99986,-0.00606],[0.99986,0.0,-0.01681,0.16807,0.0,1.0,0.0,-0.03843,0.01681,0.0,0.99986,-0.12843]]},"tt":{"rest":[[0.0,0.0,0.0],[0.0,1.01356,0.00543],[0.0,1.10547,0.02074],[0.0,1.20091,0.00194],[0.0,1.32713,-0.05604],[0.0,1.54068,0.00829],[0.0,1.58259,0.01537],[0.06491,1.50346,0.00836],[0.20281,1.41806,0.01544],[0.20281,1.16286,0.01544],[0.20281,0.89487,0.01544],[-0.06283,1.48993,0.01221],[-0.20281,1.41806,0.01544],[-0.20281,1.16286,0.01544],[-0.20281,0.89487,0.01544],[0.11133,0.96944,-0.01182],[0.11133,0.53081,-0.01182],[0.11133,0.08981,-0.01182],[0.11133,0.04727,0.13304],[-0.11133,0.96944,-0.01182],[-0.11133,0.53081,-0.01182],[-0.11133,0.08981,-0.01182],[-0.11133,0.04727,0.13304]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01703,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.00767,0.0,0.0,1.0,-0.00543],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.09958,0.0,0.0,1.0,-0.02074],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.19502,0.0,0.0,1.0,-0.00194],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.32125,0.0,0.0,1.0,0.05604],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.5348,0.0,0.0,1.0,-0.00829],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.57671,0.0,0.0,1.0,-0.01537],[1.0,0.0,0.0,-0.06491,0.0,1.0,0.0,-1.49758,0.0,0.0,1.0,-0.00836],[0.75892,0.65028,0.03433,-1.07275,-0.65092,0.75907,0.01112,-0.9401,-0.01883,-0.03079,0.99935,0.03186],[0.64851,0.75956,0.05004,-1.16537,-0.50776,0.48063,-0.71496,-0.3893,-0.5671,0.43826,0.69737,-0.33358],[0.61133,0.77896,0.13965,-1.18603,-0.42864,0.47425,-0.76899,-0.14328,-0.66524,0.41025,0.62382,-0.23848],[1.0,0.0,0.0,0.06283,0.0,1.0,0.0,-1.48404,0.0,0.0,1.0,-0.01222],[0.75892,-0.65028,-0.03433,1.07275,0.65092,0.75907,0.01112,-0.9401,0.01883,-0.03079,0.99935,0.03186],[0.64851,-0.75956,-0.05004,1.16537,0.50776,0.48063,-0.71496,-0.3893,0.5671,0.43826,0.69737,-0.33358],[0.61133,-0.77896,-0.13965,1.18603,0.42864,0.47425,-0.76899,-0.14328,0.66524,0.41025,0.62382,-0.23848],[0.99569,0.0927,-0.00379,-0.20021,-0.0927,0.99235,-0.08152,-0.94683,-0.00379,0.08152,0.99667,-0.06634],[0.99455,0.10413,-0.00412,-0.20607,-0.104,0.99426,0.02502,-0.51004,0.0067,-0.02446,0.99968,-0.01202],[0.99972,0.0,0.02374,-0.1981,0.0,1.0,0.0,-0.08981,-0.02374,0.0,0.99972,-0.0082],[0.99972,0.0,0.02374,-0.1981,0.0,1.0,0.0,-0.04727,-0.02374,0.0,0.99972,-0.15306],[0.99569,-0.0927,0.00379,0.20021,0.0927,0.99235,-0.08152,-0.94683,0.00379,0.08152,0.99667,-0.06634],[0.99455,-0.10413,0.00412,0.20607,0.104,0.99426,0.02502,-0.51004,-0.0067,-0.02446,0.99968,-0.01202],[0.99972,0.0,-0.02374,0.1981,0.0,1.0,0.0,-0.08981,0.02374,0.0,0.99972,-0.0082],[0.99972,0.0,-0.02374,0.1981,0.0,1.0,0.0,-0.04727,0.02374,0.0,0.99972,-0.15306]]},"vinh":{"rest":[[0.0,0.0,0.0],[0.0,0.8545,0.01775],[0.0,0.93213,0.01932],[0.0,1.03021,0.00622],[0.0,1.14613,-0.05062],[0.0,1.29986,0.01076],[0.0,1.34188,0.02324],[0.05623,1.272,0.02607],[0.14026,1.18412,0.01455],[0.14026,0.96584,0.01455],[0.14026,0.75682,0.01455],[-0.04988,1.26089,0.01637],[-0.14026,1.18412,0.01455],[-0.14026,0.96584,0.01455],[-0.14026,0.75682,0.01455],[0.09197,0.82783,0.00154],[0.09197,0.46304,0.00154],[0.09197,0.07292,0.00154],[0.09197,0.03841,0.12291],[-0.09197,0.82783,0.00154],[-0.09197,0.46304,0.00154],[-0.09197,0.07292,0.00154],[-0.09197,0.03841,0.12291]],"inv":[[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.01443,0.0,0.0,1.0,0.0],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.84618,0.0,0.0,1.0,-0.01775],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-0.92382,0.0,0.0,1.0,-0.01932],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.0219,0.0,0.0,1.0,-0.00622],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.13782,0.0,0.0,1.0,0.05062],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.29155,0.0,0.0,1.0,-0.01076],[1.0,0.0,0.0,0.0,0.0,1.0,0.0,-1.33357,0.0,0.0,1.0,-0.02324],[1.0,0.0,0.0,-0.05623,0.0,1.0,0.0,-1.26368,0.0,0.0,1.0,-0.02607],[0.73937,0.67279,0.02613,-0.89516,-0.67272,0.73979,-0.01291,-0.7753,-0.02802,-0.00804,0.99957,-0.00117],[0.6527,0.75538,0.05814,-0.95461,-0.5004,0.48746,-0.71553,-0.33835,-0.56884,0.43794,0.69616,-0.29299],[0.60537,0.78416,0.13646,-0.9754,-0.43197,0.46767,-0.77116,-0.12879,-0.66853,0.40789,0.62185,-0.21412],[1.0,0.0,0.0,0.04988,0.0,1.0,0.0,-1.25257,0.0,0.0,1.0,-0.01637],[0.73937,-0.67279,-0.02613,0.89516,0.67272,0.73979,-0.01291,-0.7753,0.02802,-0.00804,0.99957,-0.00117],[0.6527,-0.75538,-0.05814,0.95461,0.5004,0.48746,-0.71553,-0.33835,0.56884,0.43794,0.69616,-0.29299],[0.60537,-0.78416,-0.13646,0.9754,0.43197,0.46767,-0.77116,-0.12879,0.66853,0.40789,0.62185,-0.21412],[0.99642,0.08443,-0.00517,-0.16082,-0.08443,0.98895,-0.12184,-0.80251,-0.00517,0.12184,0.99254,-0.1009],[0.99323,0.116,-0.00564,-0.17489,-0.11498,0.98902,0.09285,-0.44387,0.01634,-0.09157,0.99566,-0.00578],[0.99989,0.0,0.01514,-0.16775,0.0,1.0,0.0,-0.07292,-0.01514,0.0,0.99989,-0.00722],[0.99989,0.0,0.01514,-0.16775,0.0,1.0,0.0,-0.03841,-0.01514,0.0,0.99989,-0.1286],[0.99642,-0.08443,0.00517,0.16082,0.08443,0.98895,-0.12184,-0.80251,0.00517,0.12184,0.99254,-0.1009],[0.99323,-0.116,0.00564,0.17489,0.11498,0.98902,0.09285,-0.44387,-0.01634,-0.09157,0.99566,-0.00578],[0.99989,0.0,-0.01514,0.16775,0.0,1.0,0.0,-0.07292,0.01514,0.0,0.99989,-0.00722],[0.99989,0.0,-0.01514,0.16775,0.0,1.0,0.0,-0.03841,0.01514,0.0,0.99989,-0.1286]]}},"team":[["cuong_gk","phong","vinh","nam","du","khang","duc"],["b0_gk","b1","b2","b3","b4","b5","b6"]],"crowd":["k1","k2","k3","k4","k5"],"def":"du"};

// Dữ liệu chuyển động (tạo tự động bởi tools/patch_v20.py từ anim/mocap.json + anim/mixamo.json – đừng sửa tay)
// Nguồn: Universal Animation Library 1 & 2 – Quaternius – giấy phép CC0 1.0 (phạm vi công cộng);
//        Mixamo (Adobe) – Soccer Game Pack và động tác bóng đá lẻ (clip MX_...), dùng trong game theo điều khoản Mixamo
const MOCAP_DATA = {"bones":["Hips","Spine","Spine1","Spine2","Neck","Head","LeftShoulder","LeftArm","LeftForeArm","LeftHand","RightShoulder","RightArm","RightForeArm","RightHand","LeftUpLeg","LeftLeg","LeftFoot","LeftToeBase","RightUpLeg","RightLeg","RightFoot","RightToeBase"],"clips":{"Idle_Loop":{"n":38,"fps":15,"loop":true,"dur":2.5,"q":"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","h":"AwDb/wEAAwDb/wEAAwDa/wEAAwDZ/wEAAwDY/wEAAgDX/wAAAgDW/wAAAQDU/wAAAQDU////AQDT////AADT///////U///////U/////v/V/////v/X/////f/Y/wAA/f/Z/wAA/f/a/wAA/P/b/wAA/P/b/wEA/P/b/wEA/P/a/wEA/f/Z/wEA/f/Y/wEA/f/X/wEA/v/W/wAA///V/wAA///U/wAAAADT////AADT////AQDT////AgDU////AgDV////AgDW/wAAAwDY/wAAAwDZ/wAAAwDa/wAAAwDb/wEA"},"Walk_Loop":{"n":40,"fps":30,"loop":true,"dur":1.333,"q":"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","h":"4P/8/wAA4f/2/wAA4v/w/wAA4//o/wAA5v/h/wAA6f/a/wAA6f/V/wAA7v/R/wAA8v/Q/wAA9//R/wAA/P/V/wAAAQDa/wAABgDh/wAACwDo/wAAEADw/wAAFAD2/wAAGAD8/wAAGwAAAAAAHgABAAAAIAAAAAAAIQD8/wAAIAD2/wAAIADw/wAAHgDo/wAAHADh/wAAGQDa/wAAFQDV/wAAEQDR/wAADQDQ/wAACADR/wAAAwDV/wAA/v/a/wAA+f/h/wAA9P/o/wAA8P/w/wAA6//2/wAA6P/8/wAA5f8AAAAA4v8BAAAA4f8AAAAA"},"Jog_Fwd_Loop":{"n":28,"fps":30,"loop":true,"dur":0.933,"q":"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","h":"AwC8/wAABgDs/wAACQAOAAAADAAbAAAADgAYAAAADwAMAAAAEQD4/wAAEQDZ/wAAEQCu/wAAEAB5/wAADQBK/wAACQA2/wAABABP/wAAAACE/wAA+/+8/wAA+P/t/wAA9f8OAAAA8/8bAAAA8f8YAAAA8P8MAAAA8P/4/wAA8P/Z/wAA8P+u/wAA8f95/wAA9f9K/wAA+f82/wAA/P9P/wAAAACE/wAA"},"Sprint_Loop":{"n":20,"fps":30,"loop":true,"dur":0.667,"q":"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","h":"AAC6/wAABADx/wAACAAPAAAADAANAAAADwAFAAAAEQDz/wAAEQDS/wAADgCm/wAACQCO/wAABQCY/wAAAAC6/wAA+P/x/wAA8/8PAAAA8f8OAAAA8P8FAAAA8P/z/wAA8P/S/wAA9f+m/wAA+/+O/wAA/f+Y/wAA"},"Dance_Loop":{"n":30,"fps":30,"loop":true,"dur":1,"q":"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","h":"0P/t/xwAyv/s/xoAxf/q/xUAw//m/w8Aw//f/woAxf/U/wQAyv/H////0f+///v/2v++//f/5f/D//T/8v/Z//H/AQDp//D/EADx/+//HwD2/+7/LgD5/+7/OgD7/+//QAD5//D/RAD2//H/RQDx//P/QwDq//T/PgDf//b/NwDJ//j/LQC9//z/IQC//wAAEwDF/wQABQDN/woA9//W/w8A6f/e/xUA3P/m/xkA0P/r/xwA"},"Slide_Start":{"n":26,"fps":30,"loop":false,"dur":0.833,"q":"Vway/ywGsX8AAAAAAAD/f1oXSAvD9xJ9dhXAIw8C/3iT6Tfo0P27e/L5IujxAJp9AQAVBQAA5X//BkoIPiyed/+vY/JI/Oli+O9TAET63H4AAAAAAAD/f2/yYwy9zx51FKm92yfhAFGF5g8FywUzfQ7SCwCi+Ux3fv0xAAEA+X8LBZD6Jfy5fwAAAAAAAP9/RCoKAIr6snj1KBMBo/9Dee0TBf6PAmV+AAAAAAAA/39/BOX/LgbFfwAAAAAAAP9/GRg1C2n36Xw6FtAjqgHZeMnoKOgg/pV7q/tt6N8BuH0BABUFAADlf/oFTAcbKyd4irLw8rr8AWVe8A0Af/z9fgAAsv8AAP9/6vDzDTrOHnToqgnb2+B/UuHmBgXNBUZ9G84LAO35t3WrCf0B3P+df84Ea/mi/LF/AAAAAAAA/3/TIAoAXPqWe3kzTAFu/y51DwYW/ogC0H8AAAAAAAD/f2b/cwAtBth/AAAAAAAA/3/4Gf8Ki/Z+fCcY8COqAHN4zuYI6Ov+LXtfAGnpMwTrfQEAFQUAAOV/TQOyBCQoZ3lYuYP0zP0Wamrxgf9EAiR/AADg/gAA/n8/7bwRVMpMceqvG9ld4FhW2+fsBNAFeH3KxgcA3PtsctceqwZi/gl8YQn09g3+UX8AAAAAAAD/f1MLCwAT+lt/HEa3AeD+EWun6jz+hAIrfgAAAAAAAP9/uPdGARwGk38AAAAAAAD/f28crApt9eR7rRoMJFn/4nc25OTn+f+YelYHQesmB+N9AQAVBQAA5X+L/wcBEiTOei/DCvcJ/0Rw2vIa/y0K6X4AAKr9AAD6f8boXxYQxfJsaLdC1lDgeFtL6cgE1gW9fbnBAAAhANNvrTDlDMH6j3UTESn0rABMfgAAAAAAAP9/ue8LAPj50H7mVSsCC/7ZXovVhP6kArZ4AAAAAAAA/38r7kYC6wWXfgAAAAAAAP9/8x5EClT0OXs/HRUk//1Bd5LhyecQAfF51A/y7e0JVX0BABUFAADlf0374vypH+R7g85I+gIA53Vc9DL/yxISfgEAMfwAAPB/qeSrGoq/xmeHwPfSQuHaYAzrmwTfBQx+1770/8EG9m0HP1sT/fQnbY4UvfExBHV9AAAAAAAA/39K0AoAUPqjdilgugLp/GFUt9Y1//ACHnkAAAAAAAD/f33jWgOSBZx8AAAAAAAA/3//INIJg/OlelMfCSTn/Lh2c9+65/MBXnkUGS3x2QsSfAEAFQUAAOV/Q/fr+LMbdXxb2bP9dAAAepH1/v+pGsF8AQCX+gAA4n/C4bsd5LoKYyPK7s+B48hl9uxrBOoFW35dveT/kw8rbFpLxhhX7bViqxMN8I0ILX0AAAAAAAD/f7a6CQDp+oBrzFkBAw/9HVuI9k0Bj/+jfwAAAAAAAP9/ddhoBBAFjXkAAAAAAAD/fwwiYQk58116YCDsI138dHZi3rXnZgIReVgiZvR7DB96AQAVBQAA5X829Oz15BiXfH/hbQBzAE58HvaWAWYgbHsBAP74AADOf7Hg5B4huFlg59ICzhLn92nh7jwE9wWifiO90v/wGQRqgVUnHJ/kxlaAE63vEg6nfAAAAAAAAP9/2cEKAC/6vm+fN/0BC/9Cc3kdRAcw+0B8AAAAAAAA/3/IzVgFbwSHdQAAAAAAAP9/XiL7CE3zUHqoIMwjPPxpdh3es+eDAv14Fyoy9+kL93cBABUFAADlfwLzvPTQF5V8sOR1AVgACn3K9QYEsiK3egEAhvcBALd/+uGeHTi3emC92crOpevsbaXwEQQFBt1+Yr28/7MllmaqXnUcaNudSGUStfAVFCB8AAAAAAAA/38T3gwAfvk/e2b8KQACAPJ/YEHBDqP79mwAAAAAAAD/fwLEGAbBA9dwAAAAAAAA/3+VIqcIafNJessgsCMs/Gd2+t2z55MC8niDLmP5bQqbdgEAFQUAAOV/lfcu+Z8ezns92Wj8ZQDveUnkAQqnEU17AQBQ9gEAoX9K5UIaxLfOYsDe0tJk8PxxGvLvAxEGCX+evaf/ujF8YdllyhlO09s5WhHA8p0ZfnsAAAAAAAD/f3jiCwCu+WJ8bvsgAAIA6n/MRdsRE/y5aQAAAAAAAP9/jLufBh4D6GsAAAAAAAD/f74ibwiD80R61SCcIyX8anbt3bPnmALveIsw/vpGCAp2AQAVBQAA5X9c/5YAOy/2dvDAFvWb/tdueNVGE0cCJ3cBAH71AQCQfz7qMxUAusNmMuKI2bz02XUY89cDGgYkf469lf+vO65baGreFUXO7i2oEcf0vx25egAAAAAAAP9/Y90LAOj5FHtvEK4A6v/vfl0+0hH5+0ZuAAAAAAAA/3+7tOQGoAJDZwAAAAAAAP9/4yJbCJDzPHrQIJQjIfxudu3ds+eYAu949TE1/MUFpHUBABUFAADlfzID8wO0Qbtteaq78p37Ml5m1yIS/wAFeAIAMfUBAIp/2vBzDnq9VGsg5Nbih/g+eXXzzwMeBi1/C76O/88/OlnvbQ0SCs+uJ+UP2/RDH5h6AAAAAAAA/3/m2woANvqqekAgEAG5/917VzXJEfn76nIAAAAAAAD/fy6q5AVTAsBeAAAAAAAA/39AKCcJe/fceOUZOyPy/EJ42+Lb6Iz/d3pKN7/7fgNPcwEAFQUAAOV/MAKEAnlQe2Nunrrty/GLTync2w7h/vh5SQCO9UD/kX8u+hEFYL6fbYrk2e2k+517svIEBOoDLn8pxaT/MTN9ZTdwRg9R3YYwHwNH9D8Z5XwAAAAAAAD/f8zoCABc+8p9qCTmALv/onqCLU0Sp/sldv38AAAAAPZ/J6JVBHEC5VYAAAAAAAD/f4ssEQrU+4B3JRLoIiv+yXkn6TXrW/sgfPM8y/pvAmhwAQAVBQAA5X9pAHQAO1nDWy2ct+VZ4TFFeOJRCsX8E3yQAOr1fv6XfxwFQPpHuhBrIuQO99b9lnxK8Y4E1v8Rf1zNvv/fJJ9vj286C7zq9zl990j42A6dfgAAAAAAAP9/yfQGAGD8dH+fJrUAxv8Heg8nWxMl+z940fUAAAAAl3/no8UDTQO/WAAAAAAAAP9/hCbOCiP7fXn/ETMje/+9edvqbOzU+Y98bT7B+mIBnG8BABUFAADlf63/of/XWydZZJ2m4iXZfEHq6JQFQvuvfWsApvXj/pJ/fwr39Dy3Mmh242T6nf6kfI3wHAWt/fB+D8jJ//Ue4m6eb9gJsu0ZOw/2Gv0ECi9/AAAAAAAA/39N7wcA2vvWfmIq4gCw/8Z4UCN7FBL7NnlM7QAAAACffparwANXBAtgAAAAAAAA/397HDULF/kXfOETjiNHAVZ5h+pa6rD7PXxvNtb8e/y/cwEAFQUAAOV/ywD6AORUyl8GoULjGd5lSfHt1gF7+pV+JwAm9Z3/iX9WChn1JrjbaEjiC/p4/ll8yfGnBzEB+H5EvcX/BCEdaHluqgyi6O464/il/jMLTX8AAAAAAAD/fwvhCQAO+xl8Yi0rAY7/rHfcImkVHPsveTnmAAAAAGB9d7OzA/MEaGYAAAAAAAD/fw8XSAvo9yJ9KxW3IzYCDnnh6Tzosf3Kezkl3f+P+D16AQAVBQAA5X/eAnoD8EZyarCkxuUg5XRR+O9TAET63H4CAOL0AQCDf+0JcfWLuohqcuAe+R/+13vk8hAKnwTXfuC1vP/pJThhX2yUEO7h0ToE/JH+uQ0wfwAAAAAAAP9/69gJAOf6x3nqJhoBpv/veT4oDxZt+2Z3SOMAAAAAvHwutpEDCwViaAAAAAAAAP9/DBhKC2n36nwqFtUjsAHaeNjoKegb/pd7VhqmAGT4Bn0BABUFAADlf4MEbgWOOxRxEaM36V3qN1L471MARPrcfgIA4vQBAIN/Wgnr9ea9vWzZ3dH3lP0Pe+TyEAqfBNd+qrWy/1Yrwl7EaowTc9zGOcz8lvzrEMl+AAAAAAAA/3++3QkAL/s7e+oVqADj/xt+sTFqFkr8v3NI4wAAAAC8fMy1lgMIBRxoAAAAAAAA/39vGk4LMvZXfJQYFiRqAFJ4VuYB6Bz/E3tPGmoA4/gPfQEAFQUAAOV/zQXqBqszwnSkoWjrXe9VUvjvUwBE+tx+AgDi9AEAg3+4CHL2rcEMb3TaXPba/PJ55PIQCp8E1378uKr/9i8UXxZpFhbm1/Y4IP33+boUIX4AAAAAAAD/f1blCABM+xl9RgdUAPv/yn/+OIYWN/1XcEjjAAAAALx87LShAwAFe2cAAAAAAAD/f10dTwuv9I17jBtUJNL+mHdA49nnXgBderQdAwCD+VV8AQAVBQAA5X+YBtIH8i6jdr6gce5U9NlS+O9TAET63H4CAOL0AQCDfx0I9PZOxRhxf9b89P77g3jk8hAKnwTXfty8o//bM9hfbWdOGPrTMjhX/W73XhhWfQAAAAAAAP9/GucIAFH7d32SBUsA/f/gfwk6eRZT/dFvSOMAAAAAvHz5s60D+ATJZgAAAAAAAP9//h9MC07zw3o6HnwkXP3gdnjgwOeFAaZ5oyOZ/xv6y3oBABUFAADlf+4GNgjBLG93aaDd8Wr4mVP471MARPrcfgIA4vQBAIN/owdb9zDInHJB0vLzH/vVduTyEAqfBNd+SsCe/5o2qGAZZu4ZJdGaN3X9afU+G5Z8AAAAAAAA/3+a6AgAUvvAfbcERgD+/+l/jDpqFmX9kG9I4wAAAAC8fFyztAPyBFRmAAAAAAAA/3+GIUgLf/JFesofiySA/G122d635zQCM3kyKzj/ffpceAEAFQUAAOV//wZKCD4snndsoDbzCPr1U/jvUwBE+tx+AgDi9AEAg39iB5L3u8lhc/3NgPNn+gZ15PIQCp8E135Awpz/8DcqYWZlvRq/z0w3gP1T9MYcJnwAAAAAAAD/f3npCABS++l9aQRFAP7/63+4Ol8Wbv17b0jjAAAAALx8HLO3A/AEJGYAAAAAAAD/fxsiRgsw8hN6YiCQJCz8QHY73rTndwIGeXUy5f6u+oF1AQAVBQAA5X//BkoIPiyed32gNfML+ghU+O9TAET63H4CAOL0AQCDf0sHpfdGyqVz98l78935MXPk8hAKnwTXfvvCm/9hOF9hKWUCG0nPMzeD/fDzUB38ewAAAAAAAP9/1OkIAFH7+X1OBEQA/v/sf8Y6WxZx/XVvSOMAAAAAvHz1srkD7gQGZgAAAAAAAP9/dSJFCwDy9Hm+IJIk+fskdtzdsuefAup4Zzeu/s/6Q3MBABUFAADlf/8GSgg+LJ53MqA68wD6s1P471MARPrcfgIA4vQBAIN/Pgex95vKznNwxovzafl0ceTyEAqfBNd+bMOb/6Q4fmEEZSwbAs8jN4T9tPOjHeJ7AAAAAAAA/38N6ggAUfsDfjsERAD+/+1/0DpYFnP9cG9I4wAAAAC8fOGyugPtBPdlAAAAAAAA/3+jIkQL6PHkee0gkyTf+xZ2q92y57QC23hFOo7+4/rXcQEAFQUAAOV//wZKCD4snneQn0bz5/n3UvjvUwBE+tx+AgDi9AEAg382B7f3xsrjc6XDpfMR+ftv5PIQCp8E136mw5r/xziOYfFkQhvdzhs3hf2V884d1XsAAAAAAAD/fyvqCABR+wl+LwRDAP7/7X/WOlcWdP1tb0jjAAAAALx84bK6A+0E92UAAAAAAAD/f7QiRAvf8d55/iCTJNX7EXaZ3bLnvALWeJ47f/7r+iRxAQAVBQAA5X//BkoIPiyed+6eUvPO+TpS+O9TAET63H4CAOL0AQCDfzQHuffWyupzzsG889n4927k8hAKnwTXfrzDmv/UOJRh6mRKG9DOGDeF/Yrz3h3QewAAAAAAAP9/N+oIAFH7C34vBEMA/v/tf9Y6VxZ0/W1vSOMAAAAAvHzYsrsD7QTxZQAAAAAAAP9/tyJEC93x3nkBIZMk0/sQdpbdsue9AtV49Tt7/u369nABABUFAADlf/8GSgg+LJ53pp5X88P55FH471MARPrcfgIA4vQBAIN/Mwe599jK63MkwcbzxviXbuTyEAqfBNd+v8Oa/9U4lWHpZEsbzs4YN4X9iPPgHc97AAAAAAAA/3856ggAUfsLficEQwD+/+5/2zpXFnX9a29I4wAAAAC8fA==","h":"EgCu//r/EgCb//L/EQBp/93/EQAe/8T/EQDC/q3/EABc/p//EADy/aD/EACN/b3/DwA3/e//DwD8/CAADwDn/DkADwD//EUADwAX/UsAEQAN/UgAEwD0/EIAFADh/DsAEwDb/DkAEwDY/DgAEgDW/DkAEgDV/DkAEgDV/DkAEgDU/DkAEgDU/DkAEgDU/DoAEgDU/DoAEgDU/DoA"},"Slide_Loop":{"n":30,"fps":15,"loop":true,"dur":2,"q":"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","h":"+f/U/P7/+f/e/AEA+f/Y/AQA+f/a/AQA+P/c/AEA9//V/P//9//c/AAA9//U/AIA+v/V/AIA/f/X/P7/AQDQ/Pz/BgDZ/P7/CwDT/AEAEADW/AEAFADZ/P//FQDU/P3/FQDe/AAAEgDY/AMADwDa/AQACwDc/AAABQDV/P7////c/P//+v/U/AIA9//V/AEA9f/X/P7/9f/Q/Pv/9f/Z/P3/9v/T/AAA+P/W/AEA+f/Z/P7/"},"Slide_Exit":{"n":16,"fps":30,"loop":false,"dur":0.5,"q":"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","h":"EgDU/DoAEgDc/D0AEgDm/EEAEgDk/EAAFQDe/D4AFwDh/D8AFQD9/FgAEAA5/YcACgCN/bQABwD1/cUABgBp/rQACADe/o4ACgBE/10ADQCL/y0AEACp/wkAEgCu//r/"},"Hit_Knockback":{"n":26,"fps":30,"loop":false,"dur":0.833,"q":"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","h":"BQDi/oP/BQA//4f/BQCf/5z/BQCw/77/BQDH/8//BQBU/8L/BQBr/q7/BQC7/ar/BQBF/aP/BgDz/Hb/BADP/En/AgDL/ET/AQDU/EP/AgDt/Ef/AwAK/VD/AwAX/VT/AgAG/VT/AgDp/FX/AgDa/FX/AQDc/Fb/AQDd/Fb/AQDd/Fb/AQDd/Fb/AQDd/Fb/AQDd/Fb/AQDd/Fb/"},"LayToIdle":{"n":47,"fps":30,"loop":false,"dur":1.533,"q":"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","h":"AwDQ/E//AwDQ/E//AwDP/E//AgDO/E//AgDN/E//AgDM/E//AgDK/E7/AQDI/E7/AQDF/E3/AADD/E3////A/Ez//f+9/Er//v/A/En/AQDM/En/BgDh/Er/DQD7/Ev/FAAa/U3/GwA7/VD/IQBd/VT/JwB9/Vn/KgCb/V7/KgC0/WT/KQDH/Wz/KADV/XT/JQDf/X3/IgDn/Yf/HgDu/ZL/GgD1/Zz/FgD//ab/EgAL/q//DgAb/rj/CgAx/r//CABM/sb/BQBq/sv/BACM/s//AwCw/tL/AgDW/tX/AQD8/tf/AgAh/9n/AgBG/9r/AgBo/9v/AwCI/9z/BACj/93/BAC6/93/BQDM/97/BQDX/97/BQDb/97/"},"Idle_FoldArms_Loop":{"n":38,"fps":15,"loop":true,"dur":2.5,"q":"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","h":"AwDb/wEAAwDb/wEAAwDa/wEAAwDZ/wEAAwDY/wEAAgDX/wAAAgDW/wAAAQDU/wAAAQDU////AQDT////AADT///////U///////U/////v/V/////v/X/////f/Y/wAA/f/Z/wAA/f/a/wAA/P/b/wAA/P/b/wEA/P/b/wEA/P/a/wEA/f/Z/wEA/f/Y/wEA/f/X/wEA/v/W/wAA///V/wAA///U/wAAAADT////AADT////AQDT////AgDU////AgDV////AgDW/wAAAwDY/wAAAwDZ/wAAAwDa/wAAAwDb/wEA"},"Idle_No_Loop":{"n":38,"fps":15,"loop":true,"dur":2.5,"q":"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","h":"AwDb/wEAAwDb/wEAAwDa/wEAAwDZ/wEAAwDY/wEAAgDX/wAAAgDW/wAAAQDU/wAAAQDU////AQDT////AADT///////U///////U/////v/V/////v/X/////f/Y/wAA/f/Z/wAA/f/a/wAA/P/b/wAA/P/b/wEA/P/b/wEA/P/a/wEA/f/Z/wEA/f/Y/wEA/f/X/wEA/v/W/wAA///V/wAA///U/wAAAADT////AADT////AQDT////AgDU////AgDV////AgDW/wAAAwDY/wAAAwDZ/wAAAwDa/wAAAwDb/wEA"},"Yes":{"n":38,"fps":15,"loop":true,"dur":2.5,"q":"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","h":"AwDb//3/AwDc//7/AwDg/wEAAwDk/wQAAwDn/wcAAwDp/wgAAgDm/wgAAgDg/wcAAQDZ/wYAAQDU/wQAAADT/wMAAADT/wIA///U/wEA///V/wEA/v/W/wAA/f/Y/////f/Z//7//f/a//7//P/b//7//P/b//7//P/b//7//P/b//7//P/b//7//f/b//7//f/b//7//v/b//7//v/b//7////b//7////b//7/AADb//7/AQDb//7/AQDb//7/AgDb//7/AgDb//7/AwDb//3/AwDb//3/AwDb//3/AwDb//3/"},"MX_Shot":{"n":27,"fps":30,"loop":false,"dur":0.85,"q":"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","h":"AAC+/wAAAADE/wAAAADI/wAAAADB/wAAAACs/wAAAACn/wAAAACn/wAAAACW/wAAAACK/wAAAACS/wAAAACv/wAAAADP/wAAAADw/wAAAAAPAAAAAAAuAAAAAABLAAAAAABgAAAAAABuAAAAAAB6AAAAAACCAAAAAACDAAAAAABzAAAAAABjAAAAAABTAAAAAABDAAAAAAAgAAAAAAANAAAA"},"MX_ShotM":{"n":27,"fps":30,"loop":false,"dur":0.85,"q":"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","h":"AAC+/wAAAADE/wAAAADI/wAAAADB/wAAAACs/wAAAACn/wAAAACn/wAAAACW/wAAAACK/wAAAACS/wAAAACv/wAAAADP/wAAAADw/wAAAAAPAAAAAAAuAAAAAABLAAAAAABgAAAAAABuAAAAAAB6AAAAAACCAAAAAACDAAAAAABzAAAAAABjAAAAAABTAAAAAABDAAAAAAAgAAAAAAANAAAA"},"MX_Pass":{"n":27,"fps":30,"loop":false,"dur":0.85,"q":"+gcy9dr7OX/4A9cAaADufzoGeQFmANZ/OQZ/AVwA1n8UBub/ngDaf5cENABkAOp/rAJY993zGX+QG6MTxCWGdb7WAAAAACp5AgH/6gL7KH6uAmEE/RDDfirfEwm+16B0M8kAAAAArHMoAuQFNvzJf7ffyQ4BC3p6wBfu/1H8uH21/M8FSfzFfyQDAAAAAPV///ng8WP0in5AEqkAKgCwfrT6SgPZE0t+vvv1/wv+6X+pB/Py7/sJf1UEzgEUAOl/bQdhAwgAvH9sB2QD+f+8f6YF0/+yAN9/vwUn/pwB2H/qApr2yfMIf84knxkYJFJy+d0AAAAAZHve/sDhTvcQfNICqgXZELl+e9hsCBXUPHHnwgAAAAB5cEgAOwW9+9F/1t0ZEC0K4Hk2HHgAcfvEfOz8CgO4AOx/5gEAAAAA+38g/CLzqe4afjghEwBzAJx77POZ/J4Pa36Q/gAAAAD9f64FFPA4/dh+2gQEA8L/3n8DCaAFnf+OfwMJnwWP/45/UQXG/04A43+QB+H7RgKwfwoDH/bJ8/5+1CpcHbkiuG9M5gAAAABkfaL7Z92+9bp6vgJjBqsO935q1HsHw9HcbhzBAAAAAHtvMv4sAlb4vH/Q3B4QCwmreTUmLAGk+f15gPeWA90Dm39AAAAAAAD/f9D/xPa15LZ8zzK2AMwBd3VP7hTvlBCJfOf/AAAAAP9/AwOJ6sv/Jn6YBS8ENf/Of/UKuQcA/0p/+QqzB/v+Sn/3BOD/YP/mf0oJKPumAY5/PQNZ9Znz6H47LWoeCyKybt/sAAAAAI9+G/dV4Aj2THuCAg4HkwpXf7jTKwaA0Y1uYsIAAAAAMXB//Hz9FvNFf5zdaxBDBgh6ky27AY74XXdL8b8I4gTBfvP/AAAAAP9/mfvp+jbbaXr+Q4gAUgJrbFDrheUNF1Z54gAAAAAA/n+V/3TjsQK+fJ8GjwRS/rt/TQ2ICBz+AX9WDXsIIf4Bfw0EOgAY/ut/GQrX/X//lH+YA1b08vK+fkotix23IrNuhewAAAAAgX7i8j/owPWrfE0C6QdOBpN/39YmBFnSNXCvwwAAAADlcBr8pvmO77d+L+CMEWcCtXqKMDUCTPgqdhvujA8jBa19v/8AAAAA/38x6qf7OtuReP5Quv1Q/xVjoOot5GUbAni+AQAAAAD8f137Bt7yBDh7zQeNA2z9r3/XDxAH//zIfuMP9wYJ/ch+ogLBACf973++CewDaPyEfwMEdvMR8o1+sCwvHZIlG24i4QAAAAA4fOrxw/Cb87F9NgKMCK8Do38+3sMAutLdchjDAAAAAJNwqf2n+DDwyH4W5HASkf6Kez8xbgJT+N51mOxBFT4FnHx//wAAAAD/f47Wo/jr5j92fFTl+qL761847GTjfRi5eMkDAAAAAPF/c/dR3EYGd3roCFIB/vylfzgSPAPt+5Z+PxITA/X7ln5vAUEBbf31f5EIQguS+Q1/UwTh8rbxcn6yKXgf6iqwbDTOAAAAAOl1d/VW90bxan4vAkkIGQOsf7DpLfsX0kd1ssEAAAAAz282AKX6I/RVf3noZhJE+198UTBGAmT4Q3ZH7BgYzQUEfGP/AAAAAP9/NclC9U/2xHKrTur4+vmJZOXvJeGxDkt6BgQAAAAA738l9GzfkgYJe+UJc/4U/ZJ/YhTi/Ub7Qn5YFKL9QftCfqAApgE0//t/AAe9Eeb3T35hBGPyjfJ7fu4fciMWMrJr6bsAAAAAYmzH/N77/vABfx0CsQauA8B/z/c380rRMnaHwgAAAABEcP4BVv62+MN/nOzfEXX5FH3WLugBZvjcduTsRhYZB2J8Wv8AAAAA/3/Sv4D0/QEgblZFs/f1+RprPfRh3wQFG3s3AAAAAAD/f5XwnObIBV585AqZ+3v9bn+ZFkX4JfunfXMW7PcI+6h9dP8iArMB938mBUQXQfd0fSEE2vGn9KN+FQ2ZJKM5eWtAsAAAAAAdZLcFLv4p8zZ/8gHwA4cE139ABhHqQdH0dMvHAAAAAP5ytgJyArH733/S8D0R0vnEfTMujAFB+Bt3lO00EMQIUX0g/wAAAAD+f+e47/XHB6xpiztR9/j63HBW9tDeLv89e/b9AAAAAPt/l+xx7jYEOX3rC1z5+f1Af+kYmvNb+9l8pRgq8yH72Xw7/foCkAPif/sC/hzG9kt8nAOE8YT313569NweDD9pahGtAAAAAH5hTQxv/XX2BX+8Ad0ASwXffwETjeHd0d5xxdAAAAAA93bZA2kGGfy4f1f1jRD9+2l+Vy73AOn3CXfV7V8JIgryfdT+AAAAAP5/IrVU97wJ/2Z6MdL4yvzJdd70st4f/AZ7YgEAAAAA/X8e6ajzfAJOfdYM/fdm/hd//hqD8Mf7FXylGgXwbfsVfDz6GQT5A71/ogAoI+D1qHrwAsHxZvoLfzXe+hM2QIhnCLAAAAAA8WNbDW/6PPn/fpMBi/7pBdd/Kx3p2n/S8G292QAAAAAlep0GqAlL+lV/lvkwEM3+zX70Lf7/ifcpdynuuQTOCjJ+zv4AAAAA/n/WtD74WguvZh8m8fuo/h16fvPj3gz63HqcBQAAAADgf+Pm7vUEARl9dA1S98b+/H5uHNnucPyQexAcWO76+5B7XfcZBTkDkH9M/o0owvTeeEgClvKy/Dp/ANDDCRA+qWSTtAAAAABqZx8KovfB+jZ/hgGB/U4Gz3+HJJvWAtNaagbfAAAAAK17EApTC0f43X7z/GQQSAHmfpYs/v5a96p31e5XAtoKWn7x/gAAAAD+f622VPkIDeJnLhzt/YT/1nzF9J3gDvlieyYHAAAAAMx//OU+99f/BX2sDff2Lf/xfvwcEO5d/Vl7ohyW7db8WXtQ9asFIgJof/D75yv38493zQGo8yL+YH8dyugDVju3Yxu3AAAAADZpjAbb9lL7an+JAVv9cwbMfwgppdSc0yloPeAAAAAA/nv1C2wLmvi1fh//zBAxA9l+vipz/nz3V3ir73oAowqBfjz/AAAAAP5/sLfS+TYNmmgKGnv+wf9PfWf2yeM9+Ut8WgYAAAAA139f5qP49v4vfXwNxfal//N+oRzS7Yb+antSHGbt/P1qeyf0zAUoAU9/avnfLMzzEXeLAaH0yv56f9DJCgJoObtkxrcAAAAArGmcBNj34fuWf4kBYP10Bsx/uSqc1FzUyGeQ3wAAAADRe2gLWgsu/Ox+7/9CEX8Ev37AKHr+5fcOeZ7wR/5qCqF+u/8AAAAA/3+0t5T5YgvQaK8eiv7f/0F8YvZm5pX54HzBBAAAAADof9vnfvlv/oV9+AzT9iUAAn+EGyTu2P+5e0cbyu1X/7l7mPOgBS8ARX+u9ukrIPRHd3QBZPXj/ot//sseAvU3rWZtuAAAAAAdai8EmPjr/K1/iQFV/XgGzH/aKdLVCtXqaNreAAAAAKF7iAnADEAB/36b/8sRBgWnfqsm4f55+Md5mvGK/CUKu34AAAAAAAD/f9a4YflQCNxprCRw/vD/n3od9ZfnHfsUfQADAAAAAPZ/++l++TL+6H04DDf3ngAbf+EZE+84ATN8uBnP7skAM3xo80kFA/9Df+fznimo9OZ3dAED9qX+l3+6zrMCVTbdaDC6AAAAAEhrnQTf9i3+k3+TAXn9igbLf94mv9de1e9qWN4AAAAAfnvkBxUQFAWifqL+RhLoBJV+jCQ3/wr5eHqS8tb7ygnYfgAAAAAAAP9/67t/+cYEFmzjKWD+///weLrzpOhs/j197gAAAAAA/n9F7Aj5Iv5DflEL6/cDATx/6ReK8IcCw3zUF13wMALDfJLz2gSw/Ud/aPF6Jj31uXh/AZP2Of6hf47RlwNFNCZrV70AAAAARW1GBTzySP8kf6oB+f2ZBs1/hSIn2jTVNm0w3QAAAAAsexcHKhSRBgd+cv2ZEo4EiH6lIjr/gPkLe2Hz1ftXCfZ+AAAAAAAA/3/ywAf67QA5b0Yuav4WAFR3XvIo6sUAYH14AAAAAAD/f3XuO/gi/ol+UArj+FYBYH+0FWfyswNafa8VUPJzA1p9MPRgBF78U3+F79Ui6fWkeYwBIfe5/al/sdRHBQUycW3XwQAAAADjb9gF+OwiAHB+wgGw/pAGz3+/HfTckNRHb3/aAAAAAGF6wAYnF5wGiH03/MQSRwR8fjEhNv/u+Xd74fNA/LYIEX8AAAAAAAD/f/zHBPsl/fJybTGI/jQAD3bv8OvriwGAff4BAAAAAPt/ivAB9xr+un42CRT6ogGEfz8TmvS0BPB9RxOW9IoE8H1l9eUDJftnf3ju9B6v9pp6mAG/9zb9sH9S2O8HFDCCbyLIAAAAAClz1AV96ucACn7RAWb/awbSfzwZH+CR0/FwQtYAAAAA/3gbBs8XaAZzffH60BI5BG9+JSBj/1v6xHsb9Av93QcqfwAAAAAAAP9/ldBe/O75rnYqM7L+VABRdYTvbe6bAq59WwMAAAAA9H+Z8oz1EP7ZfgMIbvvlAaZ/jxAT938FfX6dECH3aQV9fkD3dAMP+oN/V+79GoH3k3uaAYX4xPy6f5fcQwvhLihxtdAAAAAA8HaTBLDseQFxftYB//81BtV/EhWu44TSUXJQ0QAAAAAud7AE+xViBth9nPmwEmQEY35FH6D/ufoBfEX0J/7VBkN/AAAAAAAA/3+92cX9a/fSef4z3P5uAPR0P+5W8hwE9H39AwAAAADvf5n0PvQZ/u5+yAbU/BICw3/EDar5+gX1ftINxvnyBfV+oPkWA0n5oH8C7+MWX/iMfI0BgPlu/MZ/AOL9DoYubnLH2gAAAAB3egcCefJ7AUF/0AFgAP4F2H8LEbbn19Gjc2DMAAAAACB1mQJlEnoGen5G+FISsgRbfmEeyv8I+z18jPRn/6kFW38AAAAAAAD/fynjo/5Q9T18dTP8/ngAMXVs7db3cwVCfsgEAAAAAOh/e/ZU8z/+AH+fBRv+HQLXfxYLE/z+BVB/IQs2/P8FUH8x/NACFPm5fyHwkRJt+Xl9cwGW+iH80X816QUTfy5/czPkAAAAAPF8FP+x+CgBx3+/AV4AzAXafxENT+zf0Qh1fccAAAAA2HIqAF0OiAYFf+X2zhERBVN+UB3X/1D7gnw49YoAagR3fwAAAAAAAP9/jexj/hTz1n2XMCD/cABpdpHtev42B3N+ZAUAAAAA4n83+MDybf4Pf6IEHP/7AeV/uggC/n8FkX/ACCb+ggWRf5X+oQKU+c1/SfFBDsX6PX5YAY/7ufvXfx3yCBffLW50g+sAAAAAWX5y/KX8GgHmf58B7v+2Bdx/LQlt8ZXSbHaDwgAAAABDcLP9NgtmBlN/T/VOEYEFQH7pG8//qPvXfJz2bwEqA5t/AAAAAAAA/3/D9BL9vPCNfqIrX/9kAFR4H+9uBa4JZH45BQAAAADkf8n5bfKM/h1/3gPM/7cB7X/NBl//nAS7f84Gf/+eBLt/hgCIAp/6239N8okKSfzFfkgBMPwW+9d/gvtSGvIrN3U78QAAAAAkf+n5uf3ZANR/dwFJ/9cF2n9VBdj2uNOgd6i9AAAAAHZtgfuUCSAGaX+N8+sQBAYefhwasP8X/D59vfgUAvMBwn8AAAAAAAD/fwz7T/vc7ql+mSW6/1oAWXq+8pkLkQtAfpEEAAAAAOp/JPuZ8p3+MX9LAzwAZwHyf0gFRQCNA9Z/SAVfAIsD1n/9AYUC5vvkfzjz4Ae+/Rh/TAFW/DH6zn+2A1AcuCjwdWL2AAAAAKJ/JvfN/EH/pn9UAcL+LAbWf5UBMvwp1Yt4ULkAAAAAtWrl+S0JHQZgf7XxpxCdBu19GRiq/5X8qX1l+z0CzwDkfwAAAAAAAP9/rP81+eztiH72Hh8AUAAyfHf41Q8FDDh+vP8AAJgA/38y/JHzpv5Uf9YCfgAYAfZ/AwTUAG8C6H8DBOYAaQLofzMDkwI7/eZ/HvQvBhP/Sn9lAQH8Jvm+f4sJ+BzFJL92pPoAAAAA4n+09O36kPxZfz8Biv6lBs9/Yf73ANPWLnmktQAAAAAuaBj5VAnmBkh/0O+HEEIHrn00Fsz/Ef0GfkX+gAHN//p/AAAAAAAA/38PA1n29u1QfhoYeQBBALV9PP7HEcILMn4b9gsAKgGcf6T8RfSs/mh/oAKVAPEA939qAwkB3wHvf2oDFwHXAe9/yQOdAuf95X+R9IYFuP9df3YBuvuc+LR/xQv8HLQiKndi/AAAAADyf7Lz3fkd+yl/NwGD/uoGy38A/SIDtddpefqzAAAAAPlm6vh1CY0HOn/e7oMQkweJfVEV2/9K/S5+uP/bAFj//n8AAAAAAAD/f3MEsPQz7it+uhShADgATn68ADcSmQspfvLwFQAlARp/","h":"AADr/wAAAADi/wAAAADS/wAAAADD/wAAAAC5/wAAAAC0/wAAAAC0/wAAAAC2/wAAAAC4/wAAAAC6/wAAAAC9/wAAAADC/wAAAADI/wAAAADO/wAAAADU/wAAAADZ/wAAAADd/wAAAADg/wAAAADi/wAAAADk/wAAAADm/wAAAADo/wAAAADq/wAAAADs/wAAAADt/wAAAADt/wAAAADt/wAA"},"MX_PassM":{"n":27,"fps":30,"loop":false,"dur":0.85,"q":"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","h":"AADr/wAAAADi/wAAAADS/wAAAADD/wAAAAC5/wAAAAC0/wAAAAC0/wAAAAC2/wAAAAC4/wAAAAC6/wAAAAC9/wAAAADC/wAAAADI/wAAAADO/wAAAADU/wAAAADZ/wAAAADd/wAAAADg/wAAAADi/wAAAADk/wAAAADm/wAAAADo/wAAAADq/wAAAADs/wAAAADt/wAAAADt/wAAAADt/wAA"},"MX_Head":{"n":31,"fps":30,"loop":false,"dur":1,"q":"8PhC8CAGrn7GCfH+CfyOf4IAx/8///5/ggDK/z3//n/H/UoCewD1f83LAhe4AJRyvvnwCfDz4n443tYdSTExbWq7AAAAABFs8vT64/wdvHjy/1j4fQlqfwrRzQD3zQtsKbsAAAAA6Gu0/98a7+QueqbiqQ6hBKJ7uj0b/q/44G9C88v+5wFXf6X29v9b/6d/puzX9RjxPH1eOzf+YwFfcYLdCABwAUF7tPkAAAAA13/x9eLvTgZsfhUKE/84/Ip/bwDN/0z//n9vANH/S//+f7z9WAJ7APR/l8yyFwABy3Ld9wUKMfTLfjjc7BuNMfBsPL0AAAAANG0e84zjQR8hePL/UPlHCXx/Hs1vAobNBWo0vgAAAADKbUr+7xun46R5XuQiEA8GyXvzPgr9d/gnb/TttPxqAat+Nvv9/5P/6H847m724O9cfTU/s/6cAUhvj9oHAI0BY3q0+QAAAADXf3ry/fD+BjN+Pwq8/v77hH9dALL/Q//+f14At/9C//5/vP1cAm8A9H9nztQXDQGQc+T1vQml9Ld+sNp2GO0xF21/vwAAAACObn/xUuNDIJ939f/6+TwJhX9VyhsE6s3GaFjBAAAAAJxvd/wnHZzh0XgP6KsRhQZSfKg98vog+Mdvo+l3+l0B5n2G/v//2P/9f6rxI/dr7qh9QkHB/QgBFW5V2AUAnAKrebT5AAAAANd/1u6m8qEH6H0oCj/+7vuEf0EAjf80//5/QgCS/zP//n+z/VsCWgD0fxXRyBcRAa904fOCCRz1mX4C2vAThzJ/bZ3BAAAAAMNvUPD04gohLHf8/y36aAmEf4fIbgaZzgloX8QAAAAAQnGm+5MdzOB7eFDsbBJ9BvV8+zwM+X/3AHAg5zT58AFbfQYAAAAAAP9/YPbG9x/t9n34QVT8KgCgba7WAwAlBBJ5tPkAAAAA13+c6zbzwgd5fd4JS/43/Ix/DwCN/zb//n8QAJL/NP/+f5X9VAJWAPR/0NPMFzEBvnXc8acJpPVsfjLaJw9eM+9tU8MAAAAAs3BN727ixiGzdgcAV/q3CYB/hMdYCSjPiWdJxwAAAAC/cpz7Mx2W4cZ4cPBbEpAGi30DPXP4M/frb/vl9/hHAht9KAAAAAAA/38G+yv4SuwhfpxB5/vr/9Nt1NUCAO0EwHi0+QAAAADXf+7oovKqB/R8gQnU/or8l3/c/7D/S//+f9z/tf9J//5/Yv1NAmAA83/71fUXcAF/du7vAwok9jR+0dr8Ch40Sm51xAAAAABOcWPuIeLtIXJ2EQC1+u4JgH/kxnMMls8RZ5DKAAAAAE90Q/sMHaLiDnmo9DASmwYEfh48pPhm925wcOUd+QsCAX0oAAAAAAD/fyr/b/ib6yJ+T0B4/EsAnG7R1QAA3gS/eLT5AAAAANd/t+ba8aQHcHwsCTr/vfygf7r/yv9i//5/uv/O/2D//n8X/U4CbQDxf4XXURiiAfV2K+6FCn729H1V28IHlzSDbi/FAAAAAK9xku214akhS3YbABf7KQp/fzTGwQ/sz2Nmm84AAAAAFXbJ+iwdhOM4eeb4HRJiBll+FDoQ+dT3jnGt5Tz5lAERfSgAAAAAAP9/+QKZ+PbqAX4lPi79wADcb4rW/v+TBAJ5tPkAAAAA139E5ZDxqQcafMgIQv/W/Kd/m//K/2f//n+b/87/Zf/+f8b8TwJxAO9/ldiJGKwBRHe37PEKz/a6fZfbNAX8NI9u0sUAAAAAAnIf7ZXhfSE9diQARftoCnx/msXCEh3QoGUD0wAAAADUd1D6wBxi5H95ifwaEgoGhX4LNzr5MvgYc9bmOPkwAU99KAAAAAAA/381BoL4qurUfTY7bP3wAHJx79f9/2gEfHm0+QAAAADXf1nkmPGmB+d7Swgo/+n8sH92/8L/Yf/+f3b/xv9f//5/evxPAmkA7X9p2ZkYpwGGd3vrNgsa94d9xNviAnI1em5uxgAAAABRcuDs7OFVIVR2KQBQ+4sKen8zxVwVPtDwZGnXAAAAAGR5r/nsGzbl2Hmg/x0SuAWUfowzJvl3+Ld0dug0+eQAoH0oAAAAAAD/f/0IPvip6qV95zdb/fcAHHOn2fz/UgQKerT5AAAAANd/POSy8YMH5nvhByP/6/y3f1D/wf9a//5/UP/F/1f//n9J/EsCWQDsf2vZfBhuAY13vup3Czn3ZH3p23QBoDV3bjfGAAAAADZyyexi4gshg3YrAEr7nQp4f8HF9xbrz8FknNkAAAAAGnqz+TIb7OUqei0CJxJ2BZF+6S4I+cn4q3b36i/5cQASficAAAAAAP9/HAu+9xvrhX3KMzf9/AADdQfc/P8QBMV6tPkAAAAA13/u5N/xPgcXfIgHMv/d/Lx/Kf/G/0///n8q/8v/TP/+fzT8RQJAAOt/mtgzGAEBWXeA6rMLLfdTfQTc6gCKNYxuMMUAAAAAr3Ha7PbinyDIdisANPueCnd/QceTFyHPFmWS2QAAAAAXel36khqG5nV6LwQ5EkQFhH4VKeP4KfnSeFzuLPnZ/5d+JwAAAP///3+UDAP3/+t5fdcu/vz/ABR3Et/8/6IDonu0+QAAAADXf6HlDfL5BkZ8LwdB/9D8wX8C/8v/RP/9fwP/0P9B//1/H/w/AicA63/J1+kXlAAjd0Hq7wsg90F9H9xhAHM1oW4qxAAAAAAmcezsiuMyIAx3KwAf+58Kdn/DyC0YWc5nZYjZAAAAABR6B/vxGSDnv3oxBkkSEgVufigjwviN+bF6xfEq+UD/BH8nAAAA////fwsOSPbk7Gd9zinH/AIB7ngj4v3/MwNsfLT5AAAAANd/ZOc68pQGrXyWBpv/ovzIf+n+6f8r//1/6f7v/yn//X8O/CsCBgDrf5nXQhcPADR3YupLDOj2On0/3HkAEzXZbj7CAAAAABxwBO0J5JUfWHcrANn6tApyf2rLNRf1zdZmddYAAAAAEXmz/KsY4ec3ew8GrRGzBIp+tR7P+AP66HuB9yP6Ef+Tf5j9AAD///l/Bw9U9VPubH0lI5D8FQEGe0rm/v+KAl19tPkAAAAA13/V6kTyLAZVfawFRwA4/NB/4P4iAP/+/X/g/igA/f79fxD8EQLM/+t/MdhrFon/kHcI668MgfZFfS7cAQKYNApvUr8AAAAAc25O7Tnk7R6bdywAS/reCmh/7c69FAfOG2mW0AAAAADkdjT/Cxdi6Kt7dgJYEDoE234MHS75ePpZfIj+KPwr/+1/CvkAAAAAz381Dl30XvC0ffkbYfw3Adh8Cuv//4wBQn60+QAAAADXfx/v+/H3BfZ9CAXhALP70n/1/lIAzv78f/X+WADM/vx/4vv9AYr/6n/31LMVcv6RdvDr7wwn9l19PNs/BYM0qW6VvAAAAADNbOrtC+RYHs53KgDQ+eMKYn9V0bUS4c2Baq7LAAAAANF0KAG7Fm/ou3tx/CIPDwT8fioe4fnC+iF8mAL5/Qz/83829gAAAACffwsK7PNW8kt+JxlY/EoBcX2y7QAAcgCufrT5AAAAANd/UvOF8e4FZ34MBSsBEvvMfzr/aQCp/vx/Of9wAKf+/H9h++sBX//mfwHO7xQT/etzCu34DAj2hn1o2bkJejTAbeu6AAAAAMFrS+4T5KEdDHgjALD5uQpkf2XScBFSzepqx8gAAAAAeXMvAuoWQeime/71Mw4IBL9+YSDW+u/6n3spBEv/1v7sfwT1AAAAAIZ/rQPg8+7zy35wGnj8SQEufWzuAQBo/8h+tPkAAAAA139W9hLx5QWefqkFUAFe+r1/j/95AKL+/X+O/38AoP79fxr72AFV/+N/ocjsE6L8nnFS7qYMGfa/faLXAQ4tNMps27oAAAAAt2tH7jXl6Rx7eBwAw/l7Cmp/wdKyEOjM/WpNyAAAAAA+c3ACLRb757p7//F1DdIDdX5pISD8Eftme3cECQC6/ul/afQAAAAAeH8F/ufzBPXvfuAct/xIAaV8f+4DAJr+yX60+QAAAADXf7H3o/CNBa1+rQaRAQP6rH/N/44Av/79f8z/lAC9/v1/XPu9AWD/5n/vxYkS2vyCcMzv/wsB9gF+s9ZbEagzNGz7uwAAAABtbFTum+YgHPp4FwDS+UUKb38T0wUQJ81Ya4HJAAAAANFzOwJAFebn4HuH8d0MigN5fswg0f0i+5x7UAMhAND+839P9AAAAAB2f2T65vO49eJ+ch8b/VMBCHwi7gUAJf67frT5AAAAANd/cvih8P0Ev34rB28BOfqof+P/hQDm/v5/4/+KAOT+/X/C+6kBdf/qf3vFaxEz/XZwc/FsC4L1OH461/YTCjM/bA69AAAAABhtku5v544bUHkbALL5agpqf97TMg89zkxsjcoAAAAATnTiAaMUKugKfKzyhwxMA6R+vh7V/hf7JnxDAPz/Iv/+f4T2AAAAAKV/Z/ja8zz20X7nIC79UAGoexfuCAAm/rl+rPkAAAAA139n+QjxcgTefgEH4QCw+rF/4v9bAAT//n/i/18AAv/+fw/8nwGM/+1/98WtEJb91XAv8wsLzfRhfqHYOBZvMptsub0AAAAAgG3v7i3oSxuSeSYAaPnWCl5/A9VHDsnPk23uygAAAAB6dKcBGxSx6Dt8q/NiDBQDw34eHAj//frEfBf85v+a//B/qvoAAAAA43/q9srzrva/fmgh5Pw6AYR7fe4NAGz+yH6c+QAAAADWf2v6r/FHBAB/vwZTANH6tn/k/zIAE//+f+T/NgAR//5/PvySAaP/7n9NxuEP4/0gce/0swoe9IN+79kkGI4xEW02vgAAAADMbWnviejgGs15LwD4+D0LT3+I1goNVNH5bprKAAAAAFN0iQHOE/joVXwf9F4MkQLRfp4ZvP7g+kx9D/rd/yQA3H+I/QAAAAD5f4P03fPI9pF+JCOp/CUBB3v/70cAMP76fuT4AAAAAMx/TPty8pkEG3+FBggAiPq2f+r/HgAO//5/6v8iAAz//n9f/IIBs//vf6/GGw/w/W1xsPZZCoTzn37s2mkZZzCjbb2+AAAAABxuxO+L6HIa8XkzAHv4gAtCf4rYSAua0mtwjckAAAAA1nPbAQYUBOlNfPvzbwy2AdB+yhcc/s/6pX2N+t7/pgDhfzj+AAAAAPx/qPAj9HX2KH4eJ938NQHUeTbz9wDt/FF/J/cAAAAAsX/c+93y5QQpf28GDgBq+rZ/7v8gAAj//n/u/yQABv/+f5z8dQG7//F/Yse0Drn903Fj+AwKB/O2fsjbUBpFLzNubL8AAAAAg27o76noQhoGejUAOfieCzt/e9qOCUXTgXGwyAAAAABtc3cCYRQr6UJ8EPRoDO4A1H5eFtj96ProfU/74//0AOh/Hf4AAAAA+3/j7Gz0QfanfQYrof2HAYR45PYNAj77kX989QAAAACQfyz83/LbBCx/awYPAMz6u3/0/x4AFv/+f/T/IgAU//5/5Px1Acv/838pyNUOfv0wcvv58gmo8sR+Jd04G00u1W7BvwAAAAC1bi3w4ej+GSh6NwAm+LILOH/x24UIP9MNck3IAAAAAD5zzgJyFGfpSXyi9EwMfwDlfs4U8P0k+y9+5/vw/xgB7X8c/gAAAAD7fxzrj/SV9mh9nCvM/hYCUHh5+VUDKPqnf2P1AAAAAI5/OPyN8ooEJn+TBuT/gfu/fwAADwA5//5/AQATADf//n8k/YIB6P/1f8zIWg+G/W5ycfv6CVPyyn5L3xscsS2Eb4S/AAAAAJFuvPAq6W4ZZno5ACX4xgs2f+LcJwjK0jFyU8gAAAAAQXPAApUUqOlPfJf1JwxlAP5+NRNR/mn7dH52/AEAJgHxfxz+AAAAAPt/tOuP9IP3kn38J4UA1QKPeYn62QTx+aV/avcAAAAAtX8M/N3xUgQUf+8Gsf/1+75/GQAAAFr//38ZAAIAWP//f1z9lwEJAPV/Z8klEOX9nnKQ/AcKFfLLfjDiNxynLVBwr74AAAAAE27U8YzpkhjHejwAG/jgCzN/id3AB7PSYXLhxwAAAAAJc7sC6xTu6U18i/UYDHAA/n4bFPv+ovtUfsv7DgAhAex/HP4AAAAA+39o7Iv0M/i6fRElVwKJA3B6E/oJBgX6lH+q+QAAAADXf8j78fBIBPd+ZQeQ/xf8uX87APb/cP//fzsA+P9v//9/k/2wASsA9n8TyhERav7Pcmn9Egr18cx+e+WYG/EtLHGIvQAAAABibUnz+umFFzh7PwAE+AEMLn8l3hoHENO/ctjGAAAAAIZy5QJBFTfqSnxU9CQMggDifoMX0f/R+8B94/kXABIB2H8c/gAAAAD7fzPsj/Rb+LR93CTpAx0EcXqo+LgGBPp4fyf7AAAAAOd/hPsE8D0E2H7ZB2//Ofyzf1wA7P+G//9/XQDt/4X//3/K/ckBTQD3f8HK/RHu/v5yQv4dCtTxy37L6PQaMi7ycWS8AAAAAK9svvRq6ngWo3tDAOz3Igwqf8HecwZu0xxz0MUAAAAAAXIPA5cVf+pHfB7zLwyVAMN+5xqnAAD8En379yAAAwG+fxv+AAAAAPt//uuT9IP4r32lJHsFsgRtej33ZgcE+ld/pPwAAAAA9H9A+xjvMwS3fk4ITf9b/Kx/fgDi/53//39+AOL/nP//fwH+4gFvAPd/cMvoEnP/KnMb/ycKtPHJfiDsSxpqLqRyQbsAAAAA+Gs19tvqaRUGfEYA1PdDDCV/Xt/NBc3TdnPJxAAAAAB5cTkD7RXI6kR85/E6DKgAoX5FHn0BMfxMfBT2KQD1AJt/G/4AAAAA+3/J65f0q/ipfW0kDQdGBWN60/UUCAT6Mn8h/gAAAAD7f8P6aO5UBJl+8wj4/lP8oH+gAMr/pf/+f6AAyv+k//5/UP7/AYkA+H9FzPMT4/9ec5r/Lgqk8ch+y+/uGJ8ub3NZugAAAABja5T3vutkE5p8SQC5914MIX+z4IgFXNQOdH/DAAAAAMtwNQMOFuHqQnw/8HcMrQBofuAi+QFU/BV7h/MjAOkAYn8b/gAAAAD7f4/qm/RO+HB9FycSCOEFeXmu824IrPn3fuD+AAAAAP5/QPoh7pEEiH6ZCXH+KfySf78ApP+i//5/vwCk/6L//n+t/h0ClAD4f6/N/BRPAM5zrf8zCpHxxX6h834Wpi5ldBS6AAAAADZrwvhg7YYQWH1JAIz3bQwcfyvjsAUv1f10/sEAAAAA+W8QA8EVI+tcfA/u5wy7ABJ+bCjuAVf8YHl68A4A8QAMfxz+AAAAAPt/Teio9Ir3/HxVLFQIbgadd+7wcQgM+aJ+4v4AAAAA/n8=","h":"AACp/wAAAACc/wAAAACV/wAAAACR/wAAAACQ/wAAAACT/wAAAACZ/wAAAACh/wAAAACr/wAAAAC2/wAAAADC/wAAAADP/wAAAADe/wAAAADs/wAAAADy/wAAAADy/wAAAADw/wAAAADs/wAAAADq/wAAAADp/wAAAADp/wAAAADq/wAAAADs/wAAAADu/wAAAADw/wAAAADv/wAAAADr/wAAAADn/wAAAADj/wAAAADb/wAAAADQ/wAA"},"MX_Poke":{"n":16,"fps":30,"loop":false,"dur":0.5,"q":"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","h":"AADj/wAAAADh/wAAAADY/wAAAADN/wAAAADI/wAAAADC/wAAAADA/wAAAAC+/wAAAADC/wAAAADJ/wAAAADN/wAAAADS/wAAAADV/wAAAADa/wAAAADg/wAAAADj/wAA"},"MX_DiveL":{"n":65,"fps":24,"loop":false,"dur":2.667,"q":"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","h":"AABu/wAAAABr/wAAAABp/wAAAABj/wAAAABw/wAAAACE/wAAAACf/wAAAAC9/wAAAADQ/wAAAADw/wAAAAAKAAAAAAAOAAAAAAD5/wAAAADU/wAAAACv/wAAAACB/wAAAABG/wAAAAAB/wAAAAC0/gAAAABd/gAAAAAN/gAAAADD/QAAAAB0/QAAAABi/QAAAABl/QAAAABn/QAAAABk/QAAAABd/QAAAABZ/QAAAABX/QAAAABX/QAAAABa/QAAAABf/QAAAABe/QAAAABZ/QAAAABU/QAAAABQ/QAAAABO/QAAAABN/QAAAABM/QAAAABO/QAAAABP/QAAAABQ/QAAAABV/QAAAABj/QAAAAB5/QAAAACS/QAAAACv/QAAAADW/QAAAAD5/QAAAAAT/gAAAAAf/gAAAAAm/gAAAAA9/gAAAABi/gAAAACK/gAAAACz/gAAAADg/gAAAAAJ/wAAAAAt/wAAAABT/wAAAAB5/wAAAACV/wAAAACo/wAAAACt/wAA"},"MX_DiveR":{"n":66,"fps":24,"loop":false,"dur":2.7,"q":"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","h":"AABA/wAAAABK/wAAAABc/wAAAABt/wAAAACA/wAAAACV/wAAAACr/wAAAADD/wAAAADa/wAAAADx/wAAAAD7/wAAAADz/wAAAADd/wAAAAC1/wAAAACG/wAAAABM/wAAAAAG/wAAAACz/gAAAABN/gAAAADp/QAAAACt/QAAAAB7/QAAAABO/QAAAABP/QAAAABU/QAAAABU/QAAAABQ/QAAAABP/QAAAABS/QAAAABU/QAAAABX/QAAAABY/QAAAABZ/QAAAABZ/QAAAABa/QAAAABa/QAAAABb/QAAAABe/QAAAABh/QAAAAB0/QAAAACT/QAAAACy/QAAAADQ/QAAAADw/QAAAAAP/gAAAAAk/gAAAAAy/gAAAAA5/gAAAAA7/gAAAAA9/gAAAABB/gAAAABT/gAAAABs/gAAAACF/gAAAACd/gAAAACz/gAAAADI/gAAAADf/gAAAAD3/gAAAAAQ/wAAAAAp/wAAAABC/wAAAABa/wAAAABu/wAAAACD/wAAAACT/wAA"},"MX_BlockL":{"n":56,"fps":24,"loop":false,"dur":2.3,"q":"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","h":"AACr/wAAAACd/wAAAACM/wAAAAB2/wAAAABc/wAAAAA6/wAAAAAZ/wAAAAD0/gAAAADB/gAAAACG/gAAAABK/gAAAAAM/gAAAADL/QAAAACL/QAAAABb/QAAAABP/QAAAABO/QAAAABQ/QAAAABc/QAAAABd/QAAAABY/QAAAABV/QAAAABW/QAAAABX/QAAAABX/QAAAABT/QAAAABP/QAAAABQ/QAAAABR/QAAAABL/QAAAABM/QAAAABT/QAAAABb/QAAAABg/QAAAABj/QAAAABq/QAAAAB3/QAAAACR/QAAAACu/QAAAADL/QAAAADr/QAAAAAP/gAAAAAs/gAAAABF/gAAAABy/gAAAACf/gAAAADR/gAAAAAF/wAAAAAu/wAAAABL/wAAAABe/wAAAABj/wAAAABX/wAAAABO/wAAAABT/wAAAABq/wAA"},"MX_BlockR":{"n":55,"fps":24,"loop":false,"dur":2.25,"q":"RyIoBbgDKHt4Cq0AIQSAf9wHe/9uAb9/2Aec/5IBv38/+Nj+2/qnfw3fQvv9Ao57tf6+/UXv334Z9dD0yy+1dYjgAAAAABF8ptK/GjgcM3F5/lcGxBNLfnD03hZ9yHNwn9QAAAAAbHi65qL0/dEudB3CZQzUEBNuWjVk+ToBJ3RQ97z54+SifL78AAAAAPR/GMII/NjyL2+yNCj6rvK8c77rZ/qDFjx8WvwAAAAA8n+NJKsFFwR3eqUKYgEHBHt/ugj4/4gBsH+6CBEAhwGwf3L4Tf4D+p9/kduj+DwEaHrYAB3+8e2zfsPzsvJnM9Jze+MAAAAAx3x50pwcihoVcS8B1wTTFtl9RvNlF6bGSW9W1QAAAACteEfn7vLz0LRzZL8rC+ISS2zlORf7bgP/cUf17gA05xx97v0AAAAA+38svO/8QPPAa6E83vpI8sVv0+eM+XUWgHtf/AAAAADyf4klMQQsBDp61wt/AWADZX/ACT4ARQGef8AJVQBBAZ5/yvca/jX5in8c14T3TAXgeCAB+/xO7rp++vDH8vg22XHE5AAAAAARfZDUJRoQGdNyeQEgBWMXun2w8JcXV8dGb2fVAAAAALN4WecV8LLOanJpwF8KfBZKbGk7yfumBhpx6fAxAR3mb3zz/AAA3f/2f+WxE/qm9+NkBUyN/kj2gWbq5b766xANfM/8AAAAAPV/hCYxA9oE7XkmDcoAXgJLf84K9//jAIl/zwoLAN8AiX+19gH+V/hqf47S/vZjBiV3QAE2+wDvxH6L7eLx5Do+bwfnAAAAAIl9tdjzF3EXHnWPAbkFlxh5fQDtpxc8yCVvENUAAAAAlHgG6KHsz8pEcATBBwo6GRFsYj14/JoHAXB+5FwBROJpeRn/AACG//5/AKXY8mr/C1l4XhcD0/5MVtbmFP3QBVR9xP0AAAAA+n/VJsECJwbHeRoPWwDLARd/Wgx8/2wAZn9bDJH/ZwBmfyv13/2290B/GM7v9qwGVHWJAZH33u+vfhzome5cPzdruuoAAAAAN36B4UAXlhv2dq4BNAZLG+N8FueRFyXI8W0l1QAAAACceKPow+gtxlVtV799CawbhWpQQ0L7IAeIbMfd3QEl3912UAABAGr//3+RnRDufwlCT5BnkwAWATZLNOxj/zX9bH4f/wAAAAD+fwElYwF/ChN64RBT/5MA4H7BDeb+yP9Af8IN+f7C/0B/OvT1/XL2FH+tzJb32gPkdJYBbfV68Jp+rOAS59ZBNGZN8AAAAAAIf1fvEBQjHqJ5vQHjBkYb23zH4KEZmMmXbIrXAAAAAG95WOmM5JvChWppwRwKihx3ayVIsvnxBV9pSNmHAnfd+3QFAAEAjP//fwWc6+3DDnBMQGjy/+UAQkpy7Dr/mvtqfuD9AAAAAPp/DCPn/xYQDXq8EK/+RgDkfqcNYv6H/0F/qQ1w/oD/QX/v9GT+z/QEf+bMl/hGAR11sv9I877xkH7i2XPjq0CqY4HwAAAAAA5/5/ldB+4Vvn2/AZkHfBkxfSHd/RlbxzlqT9cAAAAAW3kt7Q3f7r3ZZubEuAnaHRxtgUtm+UMEDmfi2RoCNd5nddz6+v+k/+R/G58c79ATek9nZdj7x/33TafszP8e7kF9YuwAAAAAfH4gIKb+pRhqeRMQDf5pAPh+Jw3W/T3/TH8sDfn9Mf9Mf0X1kf428+V+uc4o+E380HWn+bvuTPZLfrfZkuFnQDdj1uYAAAAAf32T/xX6eRQ1fpoBlwfSFA5+hNjqFxHBc2Vy1wAAAABneXXwwN3duT9kJctFDGcbpHBaS2b1tAPbZorfJP/F4M53NvGz/3n8F39hovLumhNTUxZnNvoa/ZhL3+oAAYfeuHmc3AAAAAABe3MdtvwzIrt3NQ4L/bMBKX/BCwL9T/9rf84LQf03/2t/y/Wz/2/won5h0lr6/fTzduDwnOq++i19rd0l5a5AfWWQ2AAAAADFeT3/DPCbF8h8gAHZCSoLHn+R0c4SRbunXxTbAAAAAI56yPGr4Yy3D2Qm1GQQsBfAdAZHrfMQBaVpn+P995Xkf3lw61v/jvgdfpmhNO2vD+ZSEG3y+x3/3kKR9O7/8+IhfErcRv6B9ol6oBsf+9wr7nR/C8f8YwJqf8kJ8vx0/5V/3Ak//VL/ln+59uEA/u6FfofVLv1m7Bx3QujY4w4CkXq947byfDp8bY/IAAAAAF5z8wBW6+kaanuBAZ8MjwNQf8HQ+BF9rsFUzeIAAAAAn3zP+PTh8rZ1ZJjd5Q2NE+547EE99g0FKW0J7rvziue9eyXtd/9P+Wx+WKQv7RgOMla7cE79DACQPGT3VgCq44Z8D+vj/8XxeH1eGgP6kDSIcc4IAv0vA55/xgdQ/cX/u3/bB5v9ov+7fx72QQIu7lh+HNrE/xDmenci4YTgNgUNeHLnxf7wN3hwW8AAAAAADW/Q/0rlQSMceGoBvQ68+gd/7tHSDoSlgkzz6AAAAADnfc778u8ywLZtAucBB3cQQHzDOYP4KQL1cbX68vjT6JJ9Rfjh/yL9u3+Kq5zxkAtiXk5wnP/kAWA9GfqYBlHsKn4C9C0BJ/GPfpUZbfnQOpNupgcW/gcEsX/7BnL+9f/MfwgHwP7b/8x/OPPmAgrvMH5M3YL/iePed2PcseGlBA93NuVkBhQ8nW1XvQAAAABFbav/9N3HJiJ1KQG7DUj1zX4H1g0Kq54KRyzkAAAAAO98Zv6l95XIEHNg9BAFeRIFfm0lvPwbBUB6AwZLAB3kx3xkAAAAAAD/f5q1iPeMCkVnRWt6AzkGd0VZAWcN0Pkif/cAWgAx/O9/nRW4/cZAPGzBBw79sQOsf/AGBf6C/8t/AAdS/mf/y3968AQDu/AYfmLcOf9Z5Mp3BtwB4VQKaXa+4iUPJDmybUO6AAAAAFRrF//r1jEwO2/CAOgJofLofgzW8QG/oHhK9soAAAAAfXSRA2kHUMTucB74IQAiGHR9pCPBAHsE2npGDfAAIeuVfcT9AAAAAPp/ucPs+6MMInCSX0YDuwihVPwJLQ0BAex+jwgAAAAAtn8ODZ8DGEvEZrQGZ/p2/rB/CgZC/Af8vX8nBqj84fu9f870PQI989l+M+I0/Tzn9Xnn3K3cuQw5dWXhSxJqMZBwIroAAAAAP2ui+rbIkjEdaNz/rwDT7tZ++r/QCFa3OVPExwAAAAD7cpD5nwiey0p0r/Gw/KAX73wHNMQCCAe0dEkKUAEc4gZ8YQIAAAAA+X+h1QkD6whpeDNLTP8PChZnTRQ9B9MBKH7rDQAAAAA9f/4HcACHVeRewAZj/CD4hn8oBuH9W/mofzcGR/5D+ah/A/t8AVPyKH/P6UD4PuS4ejDeG9i2DCJ07OLOF+wmAHSotwAAAACXaWr2Xb9pKyNl0/8aBFHk5nz7tA4QWsLVUT7aAAAAAE16a/rUAJrJuXMI76H/dRUKfXtFQQAxBlFrPgVaAQPg0Xu4BAAAAADpf4PogwycAix9ojgn+VkJM3KRF08A4/3KfckRAAAAAMF+Dgel/VNfGFWrBvz/S/MwfwcG4v93+KJ/Dgbq/3r4on8h/D4CSvDzfi/vKPi44Lh6lODg2dEOJXV55J8XniXYdGC1AAAAAP5nJgEFyy8zqmjp/w0H7NubetKx6RWNvVJJMeMAAAAAtnx3/s75Dsltc5TomQImGHh7r1TvAEUB919jBtQAPer4fQv8AAAAAO9/kvOpD9v5R37SLSLzqweSdkYV5vTHBZh9nRIAAAAAo37QAioE62ITUS8EmP4T8Qx/BARY/n33pH8UBCv+gvejf1f+oABr97J/xPGf9ZztcH0M5pXYZBhzdDbhfhKrJ0Z0HrgAAAAA6GlJArPWVDIubsr/Lgd/5QR9A7MHHC23FUI84gAAAAB9fND9CPz1ymZ0H9om+i8gznVKX+gBhwFsVbYEqQCe6hx+BfoAAAAA23/4+iIBpPRjf8If2PO7Cu56hxb977ME43yZEwAAAAB9ftP9EApBYmJRSAMS/rXxI39UA8f9XPi1f2IDgv1g+LN/Y/3k/en743+q72rrzPOsfHPpN9OlG3py2tRwFKsk9HBfugAAAABma0v6sNVXMI9uGAD5A1vtkn5xsg8d27RDPrjcAAAAAAp7Nv3uAKnKUXSJyzz0kixEawlidgTKBfhROAJJAY/v6X4Y/wAAAAD+fygC9/O49hN/ThIP9xYK9n24FkLs0ANZfH0UAAAAAFh+NvvZCylj60+NA2r9ufEff7cDNP1M+K5/xQP5/Ef4rH95+4n/ovaSf1fzuun78rp81utc2M8a/XQdzC0QGCZybeO6AAAAALxrYPhz3CwzjG8NAD8Fjei4fcyw2xjotBM+UuAAAAAABHzT/YsC/cSIcQLDe/MIMgRkqFzgBbAHxldE/isDHPETf4YAAAAAAP9/mwUf85/zn36hDIb3lAm6fkYSnujY+E18fBUAAAAALn6T+PEONGTgTb4Cdv0u8RV/KAM6/T73oX84AyD9Nfeffyz+RgBF81l/1vaj50rwVXyw7STZcRncddXL9QpeJtxt5bcAAAAAwWnM8lPYATZAbP3/GAZE5M58NbBcEzW35kGM5wAAAACjfb39ahLIzNNzHryJ9osyjl/cUKUHKweqYs37CwNt8Q9/6v8AAAAA/38oCEv19/GDfgQGsvkbBZl/5A+s6JPrKnteFiIAYP8GfuXzCBPMZJhLeAKs/XfwAX/tAij9ifaVf/8CJv1/9pN/WALp/2rzW3+R/Izmcuzce7vuS9dRFTV2ktAEBNMmS3AktgAAAACJaJzleMkYKplohP/AAH3jx3z/sV8VmrfSQ+DvAAAAAPp+UQF+GFLRoXSXt932Iy/+XXNFQQlgBfxqbvzyABbv0n7w/AAAAAD2fxsKA/SH8TV+zQGl+ln/338ZEQTsjufbek0Ldgag6oZ97fC3EaFj60zsA+r9BvInf/cDPf1m951/CQRC/Vz3nH9HBYH/tvRjf70Bm+c26Y57GPEJ2WYPBng+2QT5cC3+cMa8AAAAAOxsGt8YwRsf3WWQ/xUBMeTvfEi2LBe6s8dD6/YAAAAArH9kBagQNNOedqq5bvYVLYBg5kArB2MH2G1Z+08Bku/Yfkv8AAAAAPF/qAz68Mfz4319/iMBAPvif8ET9/Gs5057+ArUB1zoEn0q8uAPEGKFTyYFUf0b8zZ/twT2/P33n3/KBP789feef+EFSf/g9XV/KQXU6K7nZ3sE9fTd9gejenng0O35MqBvS80AAAAAhnVX3kjHIRc7a67/4AHR5UZ9C7jDFwGxVkJ5+QAAAADUf74IzRH64JZ607+T9Wws6GTtQBoGtwjLbeP6rQP18i1/2vwAAAAA9X/UCU/uH/cTfkf9Sgmk91t/NhiD+B/oK3swEXcFKu51fZ/zhA/6YCZRCAYg/LLzNH83BWn87/eWf08Ffvzo95V/aAYJ/6f2fX+UB9bpdOUBe/35QOQW/858V+ZX5tc0ym5M4gAAAACAfFPfBd7iHS9zl//m/0voyH2buOUZvK+aQCP5AAAAANB/cQaiEZbl03u9x3v04Sc3a41CkAUKCOVsu/oIA/7xFX+1/gAAAAD9f9X95eyb+FR+sgskDSv3eX5KGM79x+YYe1MZOQJL+DZ9aPQYDP9f/FIPCfz7cfQWf4IHyvw8+IB/lwf//DP4f3/uBh7/b/eFf4IIm+1J4td61v4561n12H2Z6wvk3DZYbl7wAAAAAAp/Vus/AQMfcnqA/67+qujYfXC7iBilrEhA9/gAAAAAzX9NBOkORuT9e7zT3Pc9IGdzJkECAoEH523v+IsAA+6HfmsAAAAAAP9/z+8x7VT5ZH2sIzIRNfqUeS8SnwEB4hZ7Lx8AAAAAJHwS9hcNBV5JVSQLd/uZ9Ot+GQm3/Cb4Y38xCRP9Gvhjf8UH2v40+ZN/KQh08Ujg4Hq0ARvuzvDQffHydesEOndvt/QAAAAAf38f5RYRFRiceUX/Dvtg6g9+RcBAFheqrkIv9gAAAACef9P+qgvX5Ih8mNtz/a4WkXgNOI36KgbHcmf54ACL5kN91/4AAAAA/n//37DxLfwLe8k0oRDc+1dzug5KAd7pM31kIQAAAACRe+X30RLLWOJZSQyH+vf15H7wCQL8rfhWfxMKfPyf+FZ/Kwi6/mP5j3/kBvfwDuEYezYCtPBQ8TV+oPcp70Y9y27K9QAAAACXf13m4R4IEjJ4x/9T+lHrMH4rzRYO5aUKSufnAAAAALV94PhG/13kxXzx3Bn9IBOSeV8tifcFAWJ3o/h//WzgzHvG+wAAAADtf57OO/fMAb91T0F6DCn7Q20UDBIAxPlGf5ojAAAAAPJ6M/k+GXpSU159Def6c/flfucKM/yA+U9/DAvS/G35T394CZX+QPdWfx0GH+u24rB6KgIO8gjxVX4Y8WPu1EDta735AAAAANh/f+6RK6wYfXTzAZX76O7CfrTeuP1zortQlNAAAAAA43Y78if6/OuJfVDZ2/8bEPF4niXf9i8AAXp798f3zd9Qe/T6AAAAAOZ/9L0f+5sFY23UTOcIKPvfZVIKFP8/B19/liUAAAAAWnrW/LEcdkyCYhYP+/sI+Mp+LAys/IX5NX9IDFj9b/k1f9QJWf+P9Bp/ogQS5FHkuHkFAlLyqO3rfb3lqu34RUhmO/oAAAAA3n9K7tIspxnFcwIFAfw38hd/qu6m6kWnDlgXtwAAAAA0aSLrAvSF8v18htWY/68PuHeCILb3GgGEe2T2+vb63zl7fPsAAAAA639JscX5BwlVZIpXKwe7/RRddgnv/rwIWH8fJwAAAADfefcBPh+eRb9m4w82+0T3nX7JDKD7yfgUf/AMQvy4+BR/7AhKAbjzFn/SAJDghOU2ef8BOfFA8mF+1N7j6+lLel/d8wAAAABrf8/kCSmYE4R0bQf49ujwkH4K+Ono173RamKoAAAAAE9dE+IYE4nmT3hXzen89hSec7Yijfa6/9Z6LfXu9yTgO3t9+wAAAADrf7GpmvVDDtxcE2Jm/0z9M1JVCs39fAk1f9InAAAAAKV5ogWkIJU8xmvVD535YvigfvoMiPkJ+ft+PQ06+vL4/H6NB7kDu/Mhf+z7zN565uJ46AGd76n5xX4Z3s7rxFJOWZDuAAAAAM1+x9xnLzgSFnDxCOPxTO/Mfa768v1N1Ct4fqgAAAAAaV3G2cMwa9JOZlrF0fuFHcttAiUe94cANXrB9Zb2LuAye6b7AAAAAOx/0an/6T4VjlkpawwCuQPeRYINZv8yBS1/VSkAAAAAI3lECpYecTIhcb8OW/iy+s1+Ugxc+KL6D3+ZDPr4f/oQf9kFbQZS9Cp/TvZQ3k3nmXiwAXjvOgHofmrdsPM5Uw1aNe0AAAAAnH5+2vU7wxPWaPAJLvEE8dx9CfVOERjdbnlTuAAAAAAMaqfYHj0dxgZYkL3X/WYnCmZ8KmD3vwFreED0wvcB4Bl7tPsAAAAA7X8zr6/i+B37WapxJgRSBz46lRHwABb/x35zKwAAAABleKUQ2Rn+KEt1zw3U9xn++X52Cyf4hf03f6QLf/hq/Th/8wMtCUL1J39e8K7eF+g8eHAB+/GJAjF/NelZ93ZUCV1F6gAAAAAjfgHZmkZcE3thRwqz9Gb69X7K7hQT6s30cvXBAAAAAPRvpdKzPE3MRVmItugAJi+aXbwzmvb0A6J0mvH/+sbf73pN+wAAAADpfxmvIOTdH7JZZnNPBYoKGTYRHF7/xxGce/opAAAAAOt48hVdEwAkSndNDm34iP/4fsULQ/ks/0Z/2gtv+Rv/Rn8FAqwLTvYUf5zqhd8I6cN3XAG29IL9d3+q9SH7x1L1YLTpAAAAAAp+1dilRU4NG2MSBhwEogDJfxr8cwgLvbFs/cAAAAAAam+30FA0ksYSWq6zeP32MjFZikL+9NUDuGzM7UH+UeCoetL6AAAAAOR/06qq55AgdlZddYECPAPqMocjmP6oHVR3oSsAAAAAVXhuGLILKSJYeJ8QJfut/tB+kw3++wD/NX+dDSj89v41f0EApw0/9/d+fOV44FnqPHcjAaD35/d2f4z3lvw4Taxl7esAAAAAan4O33RN0RXuXVMEwwXkBah/WP0hCdyysmWezQAAAACqdRrLwiduvQZXs7P69f40e1dpVID2Mv21X9npyv+z39t5ZfkAAAAA03+2p5/qPh1NVah3dwF0AWYtMieD/vccWHamKgAAAACueDobPQUcHwZ5DhIH/jT9rH6GDtH+i/4of4kO9/6F/ih/1v7XDuz3335j4VvhTOzSdngBsv7H8TB/ae+V/CNGuWl97gAAAADLfgLmz08DHS1cQAgeC/UKxn7+/UQLQaweYOziAAAAAKZ8KdPwHqqxUFX6rjj0tjQTU6NjzfkR+c9PCemX/KTfpXnM+QAAAADZf3emq+yCGa9VM3mZAVUCDymeJ0n/dRkEd6gqAAAAAK54oByHAokZFnqgEZUAXP2/fhUO0ACc/jV/FA7nAJf+NX/h/fMOTfjeforeSOIM77Z28AD1/xTsb34C8Yz6g0IwbOztAAAAALd+QOe4TWkfgl2FA6sN0P83f6kCGxYkuupoqvAAAAAAE3/r5fsaabNxX8in8vUBM8xM7G36+7L4C0EK6oP1vuC2eT76AAAAAN5/kaYL7TEWy1YberwBYQMxJpYjXQMfF7Z4xysAAAAAR3hNGK8E/xP7e1sQbAHm/ex+Qw1pAeb+S39DDWkB6P5Lfzf9ug27+AV/otwD5C/y/HbXAPgAfux/fln1ovumP3NuyeYAAAAAfX1h4VtIVR5iYMMAEAtT+25/H/9LGVfF6W679AAAAACAf2rsnyHpyUltV6Zg9tYu1U0Rcsv/FAASOmrkqvXw4eF4IvEAAAAAIX9FqtLqJhA8W6F62gGqBFUkjCD6CssTtHnHKwAAAABHeKMSpgl3Dm990g3vAM/+PX9tC7wABP97f24LvQAH/3t/vfyoC0b5P39E23PmU/Vxd9kAtf/Y7/h+qf6o/fFARG6G2AAAAADCea7ZwT+IFrJlfwCKAmv743/n+bMa789tc8rpAAAAAA5+rvsVHCDmF3pJqrb1WSxzU9pyEAEKA2g46tmn9qDfdnUw7wAAAADjfoyxO+ZwBpVh0XmiAtYHaia5HlMQEw5fescrAAAAAEd43gzPDk8KEH6oCwP/C/91f6cJO//T/qB/pwk5/9H+oH9x/A0J3vl7f1faY+lN+Pp3+QAG/AL2in/FCTr+Nj5sb8PMAAAAAEt1pNA6MIsN2Wv1AVL4v/6/f1z2bRqz2dl2T9oAAAAAUnrTDf8SEwDSfTmxxvWOJz1c+HC2/jz/KTxg2DH5Q98GdTzxAAAAACR/hr0h42L7ZmlSdk0Eqws2L1gfbRWMCd15By/8/m4D/Xa5Bm8QNQeOfp0Kzv3l/4l/vAhY/hr/r3+7CFb+F/+vf1D8OgZ2+qx/yNma7Pn6gXgJAen6+PaSfwMPyP8yOgJxeskAAAAAzXPU0BEnAwcscO8Cw/S1AnB/R/Y0GnHeUXh/0gAAAACid7MT3Q3UB3d9I7lx99QiYGT0bAL8OvvjQkLnKvss5ZZ6p+14//b5h37ly9flRvVxcR1vOAYmDA4+8CIbHyMLn3YjNKn9/AiHdKUElgudBjd/Wwto/yQAfX9PCZX/Jf+nf08Jl/8k/6d/U/yWA/v6y3+a2cvvHf38ePUA+P3y8Bd/GwtLAH43znIEzgAAAADVdVnTFyaLCkJx+AJo+JgHg38j+O0ZZ9ztd83QAAAAAPp2EgwwCoD9/n6wv675Th4/avVnovtJ+2ZKAPfi+i3r3n2B8AAAAAAOf+rOUfA999Z0xGjwBmUKd0idIzkbwQ/adpQy8v2eB1B1ugckBScGg3/jCysBof9wf6kJ8QDI/p9/qAn6AMr+n39n/HcBYPvaf73ZqvKr/mh5vQAaAbjrX35OBBj+vTSIdErUAAAAAE14mNVPKZ8Txm82ArL+awxef7n6cxmk16d2HtEAAAAAGneZ/7UHtexMfhnBL/tcG/Vr/mGC/vz+U1Kc+Tv9mvRMfz/4AAAAAMN/Lcgj+mz65XLhZtQGTQlGS70akw6KEu56AC1i/swHj3f0Cm0CEAVnf2gMGwF+AGN/8wnJADf/m3/vCeEAQP+bf3r8MgCa+99/Ntrv9Ij/ynlQAMoAqukHfpL+SP0kMSZ279gAAAAA5Hk91gUnUhZVcN4A5AT0D+d+RfwfGdTSCXWR0QAAAABHd7j0MAaM3Zl6N8HI+oAYsWwPWJEB9QPLXEv2OAAG91B/hfwAAAAA83+uwXP57PuIbzxlsAbwBOJNpAv9AS4NxH5xDWECBvbgfrYM7/84BEt/Ug3oAC0BS391CnwAnP+Rf28KoAC0/5J/X/zu/7D7338L24j2sv8uemj/eP9561Z+bvpy+4Ita3cC2wAAAACJev3TTSIXFg5xg/9fCEYQrn6J+REaU9EedNXRAAAAAGF35/BgApvVzXekxTn5IhdXbxBL4v8pBJhnefUs//Lwq36L+/v/Rv/rfwa+Hvtn/Ytt9WCxBHT8WlNqATsAQAmnf8z0MgDO9z5/Vg7d/VkDIX/vDW4ABwI4f38KCAA/AJF/dgoxAG8AkX9++wUA+Pvaf1/cPfiZ/7F6Df4+/obtoX7x9rz4MCyQdynZAAAAAPZ5zNKbH5gXEXHP/TEKSA7Ffm/0ihie0MRzkc8AAAAAe3a08HL//9LXdqTKLAHqGWpxBz+3+v8ARm/g72n7AOnLfBv69//t/tt/YL1V/Hb5CG25WHQI4ADdW/b8KwA0Co1/WOR7/5n87XwvECP8/gLgflwOPADrASx/QwoDAF0AlX82CiUArACWfxb6LQBx/M9/+d0u+nj/QHtr/LP8Zu/Sfjvz5PfCLPV2itUAAAAAwHjk0RcaYxm4cbX7pQvEDMF+p/DYFazQ5HNUzAAAAAAadeDuaP9M0lN2R8vVBWAadnFVO2v5NwA5cdPr2vg95VN7IPoAAAAA3H+zvZn9PfccbYtSAwnp/mdhHvaP//kGbH8X3QAAAAAle6wRV/xhA6x+7Q76/6IBHX8LCuT/BQCaf/gJDAB2AJt/c/hhAAv9vX+q3z38Xf/Je5f6jfrT8fp+EO/x+KMtK3YT0gAAAAB5dybSJhXgGoFyS/m2DKELp37Z7vET0NAJdBLKAAAAABR00uzG/zfQL3Xux68FqBd2cMQ+APpQAGNvm+mj+CLnU3sT+gAAAADcf0G/fP0U9dhtk06jBPz4sWRm6Gv/UA0YffnsAAAAAJN+fhNn/E8DaX43DzYAogEUf4sJGgD2/6R/cwlLAI0ApX/h9poAtv2mf0HhSv5Q/zx8nPj69+Pz9H4k7Mj7Qy3+dZzPAAAAAH92LtVlFDse+nK09j8Ongl/fvvu4BFw0aV0c8gAAAAAUHOL6xb+4M/QdEnFSwUsFZ9vZkAb+90AgW7Z6LX4MemWexP6AAAAANx/QsDo/KbzQ245Se//WfRWaGfkhQClFEV7WvwAAAAA8n9gFLH7hQJEfqgPGQCgAQZ/KQkdAPD/q38KCVEAsQCtf8n1zQBh/pN/d+IgAF7/inx69m729fTNfjLt3PxMLJB2Bc4AAAAA1nUC2G0RsyI5c/7zbxAWCBx+Cu9eENvRCnUtyAAAAAAuc/7plv3c0Ox0JMaZBe4TSHC5PWn8rQEQcC3qwfiQ6hN8E/oAAAAA3H9Fwoz8TPNab89DLwDs9P5rxeeDAGAV2Xta/AAAAADyf1YUCPzpAUt+/Q+T/5sB/H6rCMX/wv+0f4cIAQCqALZ/g/XsAAj/j3/44nkBcf+nfHv0n/Sj9p9+Z+4P/0AqiHdjzQAAAACQdTjZgwxKIxd0Z/EnEtwGrH0K8NcOa9KadVnIAAAAAENzhui8/YDR5XSXyEcG4hKncf84ivzZAYpykOy6+Nrrr3wT+gAAAADcf+XF0Ps/80FxlD2k//70q28V64EAzRVhfFr8AAAAAPJ/HxQc/GMBVn4hEEL/RgH4fg8IoP9o/71/5Qfl/3cAwH/L9f4As/+Wf+3ibQJw/6B8sPLd8mb4ZX5D74wBVChPeI3MAAAAADN1ldpyCP8i/nQR7+kTUAUwfd/xgQzI06B2E8gAAAAAInOG56/8K9LudEXL+QawEulyQzSS/PYBxnTq7qf4QewXfRP6AAAAANx/+cge+9bz0XJmOEv/GfVhcq7tgwCQFdR8WvwAAAAA8n/nEzH83QBhfkUQ8f7xAPN+cwd7/w//xn9DB8r/RADKfxP2DwFfAJt/4uJhA27/mHzo8B3xKvoYfiPwCARhJgF5uMsAAAAA1XT+218EqiLBdb/spxXDA558t/MoCizVkHfOxwAAAAAAc4fmo/vY0vJ0+82rB3sSG3RxL5v8EgLQdkXxlPiq7HN9E/oAAAAA3H8YzG36b/RLdBsz8v459dp0SvCGAFAVOn1a/AAAAADyf7ATRvxXAGt+aBCf/pwA7n7WBlf/tf7Of6EGrv8RANN/W/YhAQoBoH/Y4lUEbf+OfCHvX+/v+7h9BfGDBmgknnnkygAAAAB1dHHdSgBKImB2cOphFzUC9nuR9c0HmdZqeIjHAAAAAN5yieWY+obT8XS30FsIRBI8dYsqpvwuAqd4ofOC+BXtw30T+gAAAADcf0LPvfkL9a11tC2Z/l/1FHfo8ogADhWSfVr8AAAAAPJ/eBNa/NH/dH6MEE7+RwDpfjoGMv9b/tV//wWT/93/23+k9jIBtQGjf87iSQVr/4J8Xu2k7bT9Rn3q8f4IaCImehHKAAAAABR07941/OAh3HYl6BgZpwA5e273cQUN2C15Q8cAAAAAvHKL5Iz5NtTrdHvTCgkKEkx2kyWy/EgCSnr+9XH4ge0IfhP6AAAAANx/ddIP+an1+HY1KEH+i/UOeYf1iwDKFNx9WvwAAAAA8n8=","h":"AACb/wAAAACG/wAAAABf/wAAAAAw/wAAAAAE/wAAAADY/gAAAACr/gAAAACB/gAAAABX/gAAAAAz/gAAAAAM/gAAAADi/QAAAACs/QAAAAB6/QAAAABh/QAAAABS/QAAAABX/QAAAABg/QAAAABg/QAAAABb/QAAAABb/QAAAABf/QAAAABb/QAAAABZ/QAAAABW/QAAAABT/QAAAABU/QAAAABX/QAAAABa/QAAAABc/QAAAABf/QAAAABk/QAAAABw/QAAAACA/QAAAACS/QAAAACj/QAAAACx/QAAAAC7/QAAAADU/QAAAAAN/gAAAABj/gAAAADC/gAAAAAG/wAAAAAz/wAAAABN/wAAAABY/wAAAABa/wAAAABY/wAAAABc/wAAAABs/wAAAAB//wAAAACN/wAAAACa/wAAAACo/wAAAAC2/wAA"},"MX_CatchH":{"n":37,"fps":30,"loop":false,"dur":1.2,"q":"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","h":"AAA1/wAAAAAs/wAAAAA1/wAAAABG/wAAAABf/wAAAACA/wAAAACx/wAAAADy/wAAAAA8AAAAAACBAAAAAADAAAAAAADtAAAAAAASAQAAAAAzAQAAAABMAQAAAABcAQAAAABlAQAAAABlAQAAAABeAQAAAABPAQAAAAA5AQAAAAAeAQAAAAD7AAAAAADQAAAAAACbAAAAAABXAAAAAAAKAAAAAAC2/wAAAABv/wAAAAA+/wAAAAAe/wAAAAAE/wAAAAD4/gAAAAD1/gAAAAD7/gAAAAAJ/wAAAAAk/wAA"},"MX_CatchM":{"n":27,"fps":30,"loop":false,"dur":0.85,"q":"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","h":"AACr/wAAAACn/wAAAACk/wAAAACj/wAAAACm/wAAAACr/wAAAACx/wAAAAC3/wAAAAC7/wAAAAC8/wAAAACy/wAAAACp/wAAAACg/wAAAACV/wAAAACP/wAAAACM/wAAAACQ/wAAAACa/wAAAACp/wAAAAC3/wAAAADD/wAAAADH/wAAAADG/wAAAAC//wAAAACs/wAAAACX/wAAAACL/wAA"},"MX_CatchL":{"n":27,"fps":30,"loop":false,"dur":0.85,"q":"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","h":"AACr/wAAAACo/wAAAACZ/wAAAACC/wAAAABl/wAAAABF/wAAAAAq/wAAAAAX/wAAAAAJ/wAAAAAB/wAAAAD//gAAAAAB/wAAAAAL/wAAAAAZ/wAAAAAq/wAAAAA8/wAAAABO/wAAAABb/wAAAABk/wAAAABp/wAAAABq/wAAAABp/wAAAABp/wAAAABm/wAAAABm/wAAAABs/wAAAABw/wAA"},"MX_Throw":{"n":32,"fps":30,"loop":false,"dur":1.05,"q":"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","h":"AACv/wAAAADC/wAAAADL/wAAAADP/wAAAADO/wAAAADH/wAAAAC0/wAAAACd/wAAAACJ/wAAAAB7/wAAAABv/wAAAABu/wAAAABv/wAAAAB1/wAAAAB+/wAAAACL/wAAAACV/wAAAACf/wAAAACm/wAAAACs/wAAAACz/wAAAAC5/wAAAAC6/wAAAAC7/wAAAAC7/wAAAAC5/wAAAAC1/wAAAACx/wAAAACp/wAAAACg/wAAAACX/wAAAACQ/wAA"},"MX_Slide":{"n":39,"fps":24,"loop":false,"dur":1.6,"q":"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","h":"AACi/wAAAACG/wAAAABu/wAAAABE/wAAAAAN/wAAAADK/gAAAAB+/gAAAAAs/gAAAADj/QAAAACu/QAAAACO/QAAAACD/QAAAACA/QAAAACC/QAAAACF/QAAAACG/QAAAACH/QAAAACI/QAAAACM/QAAAACV/QAAAACi/QAAAACx/QAAAADA/QAAAADV/QAAAADw/QAAAAAK/gAAAAAl/gAAAABC/gAAAABk/gAAAACN/gAAAAC0/gAAAADc/gAAAAD4/gAAAAAO/wAAAAAm/wAAAAA9/wAAAABS/wAAAABm/wAAAAB7/wAA"},"MX_Spin":{"n":34,"fps":30,"loop":false,"dur":1.1,"q":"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","h":"AACi/wAAAACH/wAAAAB1/wAAAAB0/wAAAACQ/wAAAADA/wAAAADp/wAAAAACAAAAAAAXAAAAAAApAAAAAAAuAAAAAAAbAAAAAAD3/wAAAADW/wAAAADA/wAAAACx/wAAAACr/wAAAACt/wAAAACz/wAAAAC4/wAAAAC3/wAAAACw/wAAAACl/wAAAACa/wAAAACS/wAAAACR/wAAAACZ/wAAAACk/wAAAACt/wAAAACw/wAAAACt/wAAAACo/wAAAACm/wAAAACs/wAA"},"MX_SpinM":{"n":34,"fps":30,"loop":false,"dur":1.1,"q":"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","h":"AACi/wAAAACH/wAAAAB1/wAAAAB0/wAAAACQ/wAAAADA/wAAAADp/wAAAAACAAAAAAAXAAAAAAApAAAAAAAuAAAAAAAbAAAAAAD3/wAAAADW/wAAAADA/wAAAACx/wAAAACr/wAAAACt/wAAAACz/wAAAAC4/wAAAAC3/wAAAACw/wAAAACl/wAAAACa/wAAAACS/wAAAACR/wAAAACZ/wAAAACk/wAAAACt/wAAAACw/wAAAACt/wAAAACo/wAAAACm/wAAAACs/wAA"},"MX_ThrowIn":{"n":24,"fps":30,"loop":false,"dur":0.75,"q":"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","h":"GgCz/+T9FQCd/yf+EACM/2r+DAB9/6z+BwBr/+/+BABd/yr/BABb/1n/BABZ/4X/AQBV/7j/AABY/+b/AABc/wAAAABn/xYA//93/ywA/f+L/0IA+f+h/1sA9P+3/3cA8P/I/5EA7P/U/6wA5//c/8gA4v/g/+IA3P/i//sA1v/m/xMBzv/q/ykByf/s/zMB"},"MX_GkIdle":{"n":69,"fps":15,"loop":true,"dur":4.633,"q":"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","h":"EwC7/w8AHQC9/w8AJAC//w4AKQC+/w0AKgC7/w0AKAC1/wwAJACw/woAGwCu/woADwCt/wkA//+s/wgA7f+r/wUA3P+n/wEAzv+i//3/xv+e//r/yP+d//j/zv+e//f/2f+i//f/7/+l//j/BACo//n/GgCr//r/KwCp//j/OACk//X/RgCf//P/SgCd//D/SACd/+7/PQCe/+7/LQCg/+7/GQCh//D/AACi//L/5/+j//T/0P+n//X/uf+q//b/pv+t//f/m/+r//b/lv+o//b/kv+n//f/kv+o//f/mP+p//n/oP+o//v/qv+o//3/tP+p////vv+o/wEAyv+i/wIA1P+i/wMA3f+m/wQA5v+s/wYA8f+q/wYA/P+j/wQACQCf/wQAFACj/wYAHgCt/wkAJQCz/woALACu/wkANACm/wcAPACi/wUAQgCp/wUARACx/wQAQACu/wMAOQCi/wIANQCe/wEAMgCb/wEALgCe/wMAKACn/wYAIgCv/wkAGwCn/wcAFACe/wYAEwCl/wgAEgCr/woAEwC1/w8A"},"MX_GkSide":{"n":16,"fps":30,"loop":true,"dur":0.533,"q":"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","h":"BQBL/wkACABN/w0ACQBS/w8ACABe/woACABp/wYABwB6/wAABgCL//z/AgCR//r///+W//n//f+U//f/+v+J//X/9P90//b/8v9e//f/8f9R//r/9/9K/wAABQBL/wkA"},"MX_GkSideM":{"n":16,"fps":30,"loop":true,"dur":0.533,"q":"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","h":"+/9L/wkA+P9N/w0A9/9S/w8A+P9e/woA+P9p/wYA+f96/wAA+v+L//z//v+R//r/AQCW//n/AwCU//f/BgCJ//X/DAB0//b/DgBe//f/DwBR//r/CQBK/wAA+/9L/wkA"},"MX_JogF":{"n":25,"fps":30,"loop":true,"dur":0.833,"q":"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","h":"/f/W/xUA///m/wwAAAD0/wUAAgABAP//AQAOAAEAAAAMAAYA/v8JAAsA/f/8/wgA/P/p/wcA/P/Z/wAA/P/R//T//f/V/+z////g/+f/AQDu/+X/AQD7/+T/AgAJAOf/BAATAPH/BQASAPr/BAAFAAAABAD4/wcAAwDn/wwAAgDV/xEAAADJ/xAA///E/xIA/f/J/xUA"},"MX_JogB":{"n":24,"fps":30,"loop":true,"dur":0.8,"q":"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","h":"AgDG/+D/BACu/9r/BACm/9v/AgCw/+T//v/M//D/+//p/wgA+f///yIA+v8XACgA/f8eABoAAgAOAA0AAwD7////BADq//v/AgDb//3/AQDM/////f/E/wcA/P/E/xQA/v/V/xMAAADu/xUAAAD8/xkAAQAKAAsAAQADAPz/AADy//f/AQDk/+z/AgDV/+D/"},"MX_JogL":{"n":21,"fps":30,"loop":true,"dur":0.7,"q":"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","h":"9f+9/+3/8P/K/+z/7//Z//D/7v/k//T/7//m//v/8f/o/wMA9//l/wkACADc/wsAFgDR/woAGwDC/wgAHQC2/wYAGwCt/wUAFQC1/wgADgDI/w0ABQDW/w4AAADa/wsA+v/e/wcA9v/e/wIA8//V//v/9P/L//T/9f/C/+3/"},"MX_JogR":{"n":22,"fps":30,"loop":true,"dur":0.733,"q":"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","h":"AQD6/+j/BQDu/+X/CwDm/+b/DADn/+v/CwDu//H/CwD1//f/CAD9//z/AQABAAEA+P///wYA8P/3/woA7v/m/w4A8f/W/xAA9f/S/xIA+P/P/xUA///S/xcABQDa/xgABwDo/xUABQD2/w4AAAD+/wMAAAD+//r/AAD9//H/AQD9/+j/"},"MX_JogFR":{"n":24,"fps":30,"loop":true,"dur":0.8,"q":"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","h":"9v+8/wMA+//H//3/AADb//r/AQDw//n/AgABAPv/BQALAP7/BQALAAEABQAFAAIABwD7////BgDq//3/CgDa//X/EADT/+7/FADY/+v/EADp/+//DAD5//P/CAAJAPf/AQAPAAEA+P8NAAoA8f8IABMA7//+/xUA7f/1/xcA7//e/xUA8//K/wwA9v+7/wMA"},"MX_JogFL":{"n":24,"fps":30,"loop":true,"dur":0.8,"q":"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","h":"CgC8/wMABQDH//3/AADb//r////w//n//v8BAPv/+/8LAP7/+/8LAAEA+/8FAAIA+f/7////+v/q//3/9v/a//X/8P/T/+7/7P/Y/+v/8P/p/+//9P/5//P/+P8JAPf///8PAAEACAANAAoADwAIABMAEQD+/xUAEwD1/xcAEQDe/xUADQDK/wwACgC7/wMA"},"MX_OffIdle":{"n":105,"fps":10,"loop":true,"dur":10.5,"q":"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","h":"wf/5/xUAv//5/xQAvf/5/xQAuv/4/xMAs//3/xMAqv/2/xMAnv/0/xQAkP/y/xUAgf/v/xUAc//u/xQAZv/u/w8AV//1/wQATf/5//X/SP/5//H/Sf/4//T/TP/v//n/UP/q//b/U//+/+f/Xf8BAOP/bf8BANz/gP/+/9b/mv/7/87/vf/3/8j/6P/0/7z/DQD2/67/JgD+/6n/MwD+/6z/RAD8/7X/VQABALT/VQADALT/UgAAALn/TAD+/77/QQABAMT/MQABANX/GQD//+j//v////P/5v/7//P/2P/7//T/0v/8//j/0P/t/wIA2P/y/wMA5v///wMA/P/7/w4AGAD3/xgANgD6/x0ATwD8/xsAYgD6/xcAcQD9/xIAewD9/w4AggD+/w4AhgD//xEAiAADABUAigAEABgAjAAEABoAjQADAB0AjQD//yIAjAD8/yYAigD8/yoAhwD+/y4AhgAAADEAhgABADEAgwADADcAfwD//z0AfwD+/z8AfwD//z0AfwD//zsAfwAAADoAfAAAADcAeAAAADAAcgD//ykAZwD+/yQAWQD9/yMASQD7/yUALwD6/yAAEgD6/xcA9f/5/w4A2f/4/wUAwv/6//3/t/8BAPj/sv/3//v/s//s//z/vP/2//T/x//8/+7/2v/4//L/9P/6//D/DgD2/+X/JQD2/9r/MAD5/9X/OAD4/9j/OgD7/9f/NQD+/9X/LAD8/9n/GwD4/+L/AwDw/+v/6v/z//P/0P/3//r/tv/1/wEAoP/z/wUAkf/3/wcAjv/0/wsAlP/z/xAAof/z/xMArv/0/xQAt//2/xQAwf/3/xUA"}}};

/* =====================================================================
   BÓNG ĐÁ TIMES SCHOOL 3D – SÂN 5 NGƯỜI (FUTSAL) VÀ SÂN 7 NGƯỜI
   ---------------------------------------------------------------------
   Kiến trúc tổng thể (đọc từ trên xuống):
    1. CẤU HÌNH     – thông số trường, sân, mức độ, màu áo (sửa tại đây)
    2. ĐỒ HỌA       – renderer, ánh sáng, hàm tiện ích vẽ texture bằng canvas
    3. KHUNG CẢNH   – sân cỏ, khung thành, 3 tòa nhà, sân bóng rổ, khu vui chơi...
    4. NHÂN VẬT     – mô hình học sinh low-poly + hoạt ảnh chạy, sút, ăn mừng
    5. TRẠNG THÁI   – 2 đội (5 hoặc 7 người), đội hình, lối chơi, quả bóng
    6. VẬT LÝ BÓNG  – trọng lực, nảy, ma sát, va tường/cột/xà/lưới, bàn thắng
    7. TRÍ TUỆ MÁY  – đội hình, đuổi bóng, rê – chuyền – sút, thủ môn bắt bóng
    8. ĐIỀU KHIỂN   – bàn phím + cần điều khiển cảm ứng
    9. ÂM THANH     – tổng hợp bằng WebAudio (không cần file âm thanh)
   10. GIAO DIỆN & VÒNG LẶP
   Vì sao tách "bước mô phỏng cố định 1/60 s" khỏi "khung hình vẽ":
   để bóng và máy chơi giống hệt nhau trên iPad cũ lẫn máy tính mạnh;
   phần vẽ chạy theo tốc độ màn hình, phần luật chơi luôn chạy đều.
   ===================================================================== */

/* =====================================================================
   1. CẤU HÌNH
   ===================================================================== */
const SCHOOL = {
  fullName: 'TRƯỜNG TIỂU HỌC TIMES SCHOOL',
  shortName: 'TIMES SCHOOL',
  values: 'CHÂN – THIỆN – MỸ – HÒA',
  // ⚠ CÁC MÀU DƯỚI ĐÂY LÀ GIẢ ĐỊNH – chưa đối chiếu với ảnh thực tế của trường.
  //   Khi có ảnh, chỉ cần sửa mã màu ở đây, toàn bộ tòa nhà và học sinh tự đổi theo.
  wall: '#f3eee3',          // màu tường tòa nhà
  trim: '#2f5fa8',          // màu viền, dải sàn, biển tên
  glass: '#a9d2ee',         // màu kính cửa sổ
  frame: '#ffffff',         // màu khung cửa
  uniformShirt: '#b3213b',  // áo đồng phục học sinh đứng xem
  uniformShorts: '#6e737b', // quần đồng phục
};

// CHẾ ĐỘ SÂN (chọn ở màn hình chính): 'f5' – sân 5 người kiểu futsal (bản gốc), 'f7' – sân 7 người thiếu nhi (v19).
// Kích thước sân dùng ở khắp nơi (dựng cảnh, luật, máy chơi) nên đổi chế độ thì tải lại trang. Đọc ngay từ đầu,
// trước khi dựng sân: ưu tiên dấu # trên địa chỉ trang (#f7 / #f5 – để chạy được cả khi trình duyệt chặn bộ nhớ),
// sau đó tới thiết lập đã lưu.
const MODE = (() => {
  try { const h = String(location.hash || ''); if (/f7/.test(h)) return 'f7'; if (/f5/.test(h)) return 'f5'; } catch (e) { /* bỏ qua */ }
  try { return JSON.parse(localStorage.getItem('bongda_times_school') || '{}').mode === 'f7' ? 'f7' : 'f5'; } catch (e) { return 'f5'; }
})();
const F7 = MODE === 'f7';
// Sân 5 người: 36 m × 20 m, khung thành rộng 4 m × cao 2 m (to hơn khung futsal chuẩn 3 × 2 m cho trẻ dễ ghi bàn).
// Sân 7 người thiếu nhi: 50 m × 30 m, khung thành 5 m × 2 m (đơn vị trong game = mét).
const FIELD_L = F7 ? 50 : 36, FIELD_W = F7 ? 30 : 20;
const HL = FIELD_L / 2, HW = FIELD_W / 2;
const GOAL_HW = F7 ? 2.5 : 2, GOAL_H = 2, GOAL_D = 1.2;
// (v19d) Sân 7 ĐÁ BIÊN bằng chân như sân 5 – Luật thi đấu Bóng đá 7 người của VFF (ban hành kèm QĐ 433/QĐ-LĐBĐVN ngày
// 22/8/2023), Luật 15 "Quả đá biên". Mã ném biên bằng tay (v19a) vẫn giữ: đặt THROW_IN = true để dùng lại.
const THROW_IN = false, TI = THROW_IN && F7;
// Khoảng cách tối thiểu của đối phương tới bóng khi đá biên / phạt góc (m):
//  sân 5 – Luật Futsal của FIFA: đá biên ≥ 5 m (Luật 15); phạt góc ≥ 5 m tính từ cung phạt góc bán kính 0,25 m (Luật 17)
//  sân 7 – Luật VFF 2023: đá biên ≥ 6 m (Luật 15); phạt góc ≥ 6 m tính từ điểm phạt góc (Luật 17)
const KI_D = F7 ? 6 : 5, CK_D = F7 ? 6 : 5.25;
// (v19d) Góc máy sau lưng người đá phạt / phạt đền: kc – thông số góc máy đang dùng, kcW – mức chuyển sang góc này (0 → 1)
let kc = null, kcW = 0;
const TEAM_N = F7 ? 7 : 5;           // số cầu thủ mỗi đội, kể cả thủ môn
// Luật theo chế độ sân: chấm phạt đền cách vạch cầu môn PEN_SPOT; đá phạt / phạt đền đối thủ đứng cách bóng ≥ WALL_D;
// hàng rào xếp khi quả đá phạt cách khung thành WALL_MIN..WALL_MAX mét.
// Sân 7: vòng cấm hình chữ nhật sâu PEN_DEPTH, rộng 2 × PEN_HALF; sân 5: vòng cấm futsal (2 cung tròn 6 m).
const PEN_SPOT = F7 ? 9 : 6, WALL_D = F7 ? 6 : 5, WALL_MIN = F7 ? 11.5 : 6.5, WALL_MAX = F7 ? 20 : 14;
const PEN_DEPTH = 11, PEN_HALF = 9;
const FK = F7 ? 1.35 : 1;            // hệ số giãn khoảng cách đội hình theo chiều dài sân (sân 7 dài hơn)
const RO = 2.5, ROX = 3;   // khoảng lùi từ đường biên tới lưới quây (m)
const KID_S = 0.76;        // hệ số thu nhỏ nhân vật: học sinh lớp 4–5 cao khoảng 1,30–1,45 m
const BALL_R = 0.15;      // bán kính bóng (phóng to so với thật để dễ nhìn)
const GRAVITY = 9.81;    // gia tốc rơi thật (m/s²) – xem phần 6b "Vật lý bóng futsal"
const STEP = 1 / 60;     // bước mô phỏng cố định (s)

// Mức độ của đội máy. speed: tốc độ chạy (m/s); steal: số lần cướp bóng/giây khi áp sát;
// shootRange: khoảng cách bắt đầu sút (m); aimErr: sai số ngắm (m);
// gkSave: xác suất thủ môn cản phá; think: thời gian "suy nghĩ" giữa 2 quyết định (s).
const LEVELS = {
  easy:   { label: 'Dễ',  speed: 3.8, steal: 0.95, shootRange: 7.5, aimErr: 1.6, gkSave: 0.68, gkSpeed: 4.2, gkReact: 0.30, think: 0.75, pow: 0.78, shootP: 0.4,
            shootQ: 0.3, passNoise: 0.3, passErr: 0.9, pressMul: 0.95, minSafe: 0.35 },
  normal: { label: 'Vừa', speed: 4.5, steal: 1.85, shootRange: 8.5, aimErr: 1.1, gkSave: 0.90, gkSpeed: 5.0, gkReact: 0.22, think: 0.45, pow: 0.9, shootP: 0.55,
            shootQ: 0.23, passNoise: 0.16, passErr: 0.5, pressMul: 1.1, minSafe: 0.5 },
  hard:   { label: 'Khó', speed: 5.0, steal: 2.10, shootRange: 10,  aimErr: 0.7, gkSave: 0.95, gkSpeed: 5.8, gkReact: 0.16, think: 0.30, pow: 1, shootP: 0.7,
            shootQ: 0.17, passNoise: 0.08, passErr: 0.3, pressMul: 1.18, minSafe: 0.5 },
};
// Thêm (v15): shootQ – ngưỡng "chất lượng cơ hội" để sút (xem shotQuality); passNoise – độ ngẫu hứng khi chọn đường chuyền;
// passErr – sai số điểm chuyền (m); pressMul – tốc độ áp sát người có bóng so với tốc độ chạy thường
// CẢM GIÁC "THẬT" THEO MỨC ĐỘ TRẬN (Dễ: trợ giúp nhiều – Vừa: thật vừa phải – Khó: thật đầy đủ cho cả 2 đội)
//  acc: gia tốc tối đa cầu thủ con điều khiển (m/s²; nhỏ = có quán tính, phải lấy đà / hãm lại)
//  turn, turnBall: tốc độ xoay người (rad/s) khi không bóng / khi rê bóng nhanh
//  carry: bóng rời chân theo nhịp chạm (0 = dính chân; 1 = đầy đủ: chạy nhanh bóng đi xa chân, xoay gấp dễ tuột bóng)
//  touch: độ khó khống chế bước một của cầu thủ con (0 = luôn dính bóng); aiTouch, aiCarry: như trên cho cầu thủ máy
//  shotSpread: độ tản mát cú sút của con theo chiều cao / theo thế người (sút khi đang chạy nhanh, sút chéo người)
const FEEL = {
  easy:   { acc: 48, turn: 24, turnBall: 18, carry: 0,   touch: 0,    aiTouch: 0.7, aiCarry: 0.6, shotSpread: 0.15 },
  normal: { acc: 30, turn: 15, turnBall: 10, carry: 0.6, touch: 0.55, aiTouch: 0.85, aiCarry: 0.8, shotSpread: 0.25 },
  hard:   { acc: 20, turn: 11, turnBall: 7,  carry: 1,   touch: 1,    aiTouch: 1,   aiCarry: 1,   shotSpread: 0.35 },
};
const feel = () => (demo ? FEEL.normal : FEEL[settings.level] || FEEL.easy);
// Đồng đội máy của con (thủ môn, hậu vệ...) – mức ổn định, hơi "hiền" để con là người tỏa sáng
const HOME_AI = { speed: 4.5, steal: 0.9, shootRange: 8.5, aimErr: 1.1, shootP: 0.5, gkSave: 0.62, gkSpeed: 5.6, gkReact: 0.24, think: 0.42, pow: 0.95,
  shootQ: 0.28, passNoise: 0.15, passErr: 0.45, pressMul: 1.05, minSafe: 0.5 };

const KITS = [
  { id: 'red',    shirt: '#e53935', shorts: '#ffffff', opp: 'blue' },
  { id: 'blue',   shirt: '#1e63d6', shorts: '#ffffff', opp: 'red' },
  { id: 'yellow', shirt: '#fbc02d', shorts: '#1b5e20', opp: 'purple' },
  { id: 'green',  shirt: '#2e9d4a', shorts: '#ffffff', opp: 'red' },
  { id: 'orange', shirt: '#fb8c00', shorts: '#1a237e', opp: 'blue' },
  { id: 'white',  shirt: '#f5f5f5', shorts: '#1a237e', opp: 'red' },
  { id: 'purple', shirt: '#7b1fa2', shorts: '#ffffff', opp: 'yellow' },
];
const GK_KITS = ['#00acc1', '#43a047'];

// Thiết lập người chơi – lưu trong trình duyệt để lần sau không phải nhập lại
// Tên mặc định 5 cầu thủ đội nhà theo thứ tự: thủ môn, hậu vệ, tiền vệ trái, tiền vệ phải, tiền đạo
// Các bộ tên mặc định cũ: máy nào đã lưu bộ cũ thì tự đổi sang bộ mới
const OLD_DEFAULT_SETS = [['Hải', 'Đức', 'Khôi', 'An', 'Minh'], ['Hải', 'Quang Vinh', 'Minh Đức', 'Bảo Nam', 'Dù']];
// Sân 7 người thêm 2 bạn (chỉ số 5, 6): tên mặc định TẠM ĐẶT, con đổi được ở mục "Tên cầu thủ đội mình".
// 5 bạn đầu giữ nguyên chỉ số ở cả 2 chế độ sân (0 thủ môn, 1 hậu vệ, 2 tiền vệ trái, 3 tiền vệ phải, 4 tiền đạo số 10)
// (v21) đội hình mới: chỉ số 0 thủ môn · 1 hậu vệ · 2 TIỀN ĐẠO (Quang Vinh) · 3 tiền vệ phải · 4 TIỀN VỆ TRÁI (Ông Dù, số 10)
// · 5 hậu vệ phải (sân 7) · 6 tiền vệ giữa (sân 7) – đội nhà đổi chỗ đứng của chỉ số 2 và 4 (xem slotsOf)
const DEFAULT_NAMES = ['Sỹ Cường', 'Triều Phong', 'Quang Vinh', 'Hoàng Nam', 'Ông Dù', 'Minh Khang', 'Minh Đức'];
const TRAITS = ['bắt bóng giỏi', 'cướp bóng giỏi', 'chạy nhanh', 'chuyền chuẩn', 'sút mạnh', 'tranh bóng chắc', 'chạy khắp sân'];
// Kho tên ngẫu nhiên cho đội bạn (tách tên bạn nam / bạn nữ để khớp kiểu tóc)
const BOY_NAMES = ['Tuấn', 'Hùng', 'Long', 'Phúc', 'Quân', 'Huy', 'Duy', 'Thành', 'Vinh', 'Hoàng', 'Lâm', 'Khang', 'Kiên', 'Tùng', 'Đạt', 'Trung', 'Sơn', 'Hiếu', 'Bình', 'Phong'];
const GIRL_NAMES = ['Linh', 'Mai', 'Ngọc', 'Vy', 'Hà', 'Trang', 'Thư', 'Chi', 'Nhi', 'My', 'Hân', 'Anh'];
const settings = { home: 'Đội Times', away: 'Đội Bạn', kit: 'blue', level: 'easy', minutes: 5, hints: true, autoRun: true, intro: true, seenGuide: false, fouls: true, gfx: 'auto', may: 'vua', replay: true, names: DEFAULT_NAMES.slice(), girls: DEFAULT_NAMES.map(() => false),
  mode: 'f5', form7: '2-3-1', style: 'bal' };
try { Object.assign(settings, JSON.parse(localStorage.getItem('bongda_times_school') || '{}')); } catch (e) { /* trình duyệt chặn bộ nhớ: dùng mặc định */ }
if (!Array.isArray(settings.names) || settings.names.length < 5) settings.names = DEFAULT_NAMES.slice();
// Máy đã lưu một bộ tên mặc định cũ thì đổi sang bộ mới; số 10 còn tên cũ "Dù" thì đổi thành "Ông Dù";
// tên người chơi tự đặt khác thì giữ nguyên
if (OLD_DEFAULT_SETS.some((o) => o.join('|') === settings.names.slice(0, 5).join('|'))) settings.names.splice(0, 5, ...DEFAULT_NAMES.slice(0, 5));
if (settings.names[4] === 'Dù') settings.names[4] = 'Ông Dù';
// (v21) đội hình mới theo yêu cầu của bố: áp 1 lần cho máy đã lưu tên cũ (tên con tự đặt trước đó cũng được thay)
if (settings.rosterV !== 21) {
  settings.names = DEFAULT_NAMES.slice(); settings.girls = DEFAULT_NAMES.map(() => false); settings.rosterV = 21;
  try { localStorage.setItem('bongda_times_school', JSON.stringify(settings)); } catch (e) { /* bỏ qua */ }
}
if (!Array.isArray(settings.girls) || settings.girls.length < 5) settings.girls = DEFAULT_NAMES.map(() => false);
// Bản cũ lưu 5 tên (sân 5 người): thêm tên mặc định cho 2 bạn mới của sân 7, giữ nguyên 5 tên con đã đặt
while (settings.names.length < DEFAULT_NAMES.length) settings.names.push(DEFAULT_NAMES[settings.names.length]);
while (settings.girls.length < DEFAULT_NAMES.length) settings.girls.push(false);
settings.mode = MODE;
const cleanName = (s) => String(s || '').trim().replace(/\s+/g, ' ').slice(0, 12);
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function saveSettings() { if (window.__mauOn) return; try { localStorage.setItem('bongda_times_school', JSON.stringify(settings)); } catch (e) { /* bỏ qua */ } }

/* ---------- ĐỘI HÌNH VÀ LỐI CHƠI (v19) ----------
   ĐỘI HÌNH = danh sách vị trí theo CHỈ SỐ cầu thủ trong đội. Mỗi vị trí: u, v = chỗ đứng cơ sở (mét) theo hệ của đội
   (u dọc sân: âm = phần sân nhà; v ngang sân: âm = cánh trái khi nhìn về khung thành đối phương); line = tuyến
   G thủ môn / D hậu vệ / M tiền vệ / F tiền đạo; wide = tiền vệ cánh (dâng lên 2 biên khi đội có bóng);
   cm = tiền vệ giữa (lên xuống theo bóng), dm = tiền vệ trụ (luôn đứng sau bóng, che chắn trước hàng hậu vệ).
   Sân 5 người chỉ có 1 đội hình 1-2-1 (đúng như bản cũ). Sân 7 người có 3 đội hình; chỉ số 5, 6 là 2 bạn thêm.
   Vì sao giữ chỉ số: tên, sở trường, số áo con đã đặt gắn với chỉ số → đổi đội hình chỉ đổi chỗ đứng, không đổi người. */
const FORMS = F7 ? {
  '2-3-1': [
    { line: 'G', u: -(HL - 1), v: 0, label: 'Thủ môn' },
    { line: 'D', u: -15, v: -5.5, label: 'Hậu vệ trái' },
    { line: 'M', wide: true, u: -4.5, v: -9.5, label: 'Tiền vệ trái' },
    { line: 'M', wide: true, u: -4.5, v: 9.5, label: 'Tiền vệ phải' },
    { line: 'F', u: 8, v: 0, label: 'Tiền đạo' },
    { line: 'D', u: -15, v: 5.5, label: 'Hậu vệ phải' },
    { line: 'M', cm: true, u: -7, v: 0, label: 'Tiền vệ giữa' },
  ],
  '3-2-1': [
    { line: 'G', u: -(HL - 1), v: 0, label: 'Thủ môn' },
    { line: 'D', u: -14.5, v: -8.5, label: 'Hậu vệ trái' },
    { line: 'M', wide: true, u: -4, v: -6.5, label: 'Tiền vệ trái' },
    { line: 'M', wide: true, u: -4, v: 6.5, label: 'Tiền vệ phải' },
    { line: 'F', u: 8, v: 0, label: 'Tiền đạo' },
    { line: 'D', u: -14.5, v: 8.5, label: 'Hậu vệ phải' },
    { line: 'D', u: -16.5, v: 0, label: 'Trung vệ' },
  ],
  '2-1-2-1': [
    { line: 'G', u: -(HL - 1), v: 0, label: 'Thủ môn' },
    { line: 'D', u: -15, v: -5.5, label: 'Hậu vệ trái' },
    { line: 'M', wide: true, u: -1.5, v: -7.5, label: 'Tiền vệ trái' },
    { line: 'M', wide: true, u: -1.5, v: 7.5, label: 'Tiền vệ phải' },
    { line: 'F', u: 9, v: 0, label: 'Tiền đạo' },
    { line: 'D', u: -15, v: 5.5, label: 'Hậu vệ phải' },
    { line: 'M', dm: true, u: -9.5, v: 0, label: 'Tiền vệ trụ' },
  ],
} : {
  '1-2-1': [
    { line: 'G', u: -(HL - 1), v: 0, label: 'Thủ môn' },
    { line: 'D', u: -11, v: 0, label: 'Hậu vệ' },
    { line: 'M', wide: true, u: -3.5, v: -6, label: 'Tiền vệ trái' },
    { line: 'M', wide: true, u: -3.5, v: 6, label: 'Tiền vệ phải' },
    { line: 'F', u: 6, v: 0, label: 'Tiền đạo' },
  ],
};
const FORM_KEYS = Object.keys(FORMS);
const FORM_INFO = {
  '1-2-1': '1 hậu vệ, 2 tiền vệ 2 cánh, 1 tiền đạo (đội hình sân 5 người)',
  '2-3-1': '2 hậu vệ, 3 tiền vệ, 1 tiền đạo: cân đối, dễ chuyền bóng ra 2 cánh',
  '3-2-1': '3 hậu vệ, 2 tiền vệ, 1 tiền đạo: phòng ngự chắc, hợp với lối phản công',
  '2-1-2-1': '2 hậu vệ, 1 tiền vệ trụ, 2 tiền vệ, 1 tiền đạo: nhiều bạn lên hỗ trợ tấn công',
};
if (!FORMS[settings.form7]) settings.form7 = '2-3-1';
const homeForm = () => (F7 ? settings.form7 : FORM_KEYS[0]);
// LỐI CHƠI: các thông số chỉnh cách cả đội máy đá (giá trị "Cân bằng" = đúng như bản cũ).
//  upA / upD: dâng đội hình lên (+) hay lùi về (−) khi có bóng / khi mất bóng (mét, sân 7 nhân FK)
//  wideA / wideD: độ dạt ra 2 cánh khi có bóng / khi mất bóng; markUp: kèm người theo lên tối đa tới đâu (mét qua giữa sân)
//  press2: 2 bạn cùng lao vào áp sát người có bóng; fwHigh: tiền đạo đứng cao chờ phản công, không lùi về kèm người
//  prog / thru: điểm thưởng cho đường chuyền đưa bóng lên phía trước / chọc khe; safeAdd: đòi đường chuyền an toàn hơn
//  drib: giá trị của việc tự rê bóng khi phía trước còn trống; near: đồng đội chạy chỗ trong tầm (m) quanh người có bóng
//  fwdRun: thưởng cho chạy chỗ lên phía trước; shootQAdd: đòi cơ hội sút tốt hơn (+) hay sút sớm hơn (−)
//  markGap: khoảng cách kèm người (hệ số; dồn ép kèm sát hơn); markBall: đứng lệch về phía bóng để cắt đường chuyền
//  pressR: đối thủ vào trong tầm này (m) là coi như "bị ép" → chuyền ngay (lối kiểm soát chuyền sớm, không để bị áp sát)
const STYLES = {
  bal: { label: 'Cân bằng', full: 'Cân bằng', info: 'cả đội lên xuống đều, vừa công vừa thủ',
    upA: 0, upD: 0, wideA: 1.15, wideD: 0.85, markUp: 4, press2: false, fwHigh: false, prog: 0.06, thru: 0.08, safeAdd: 0, drib: 0.4, near: 15, fwdRun: 0.12, shootQAdd: 0, markGap: 1, markBall: 0.12, pressR: 2 },
  press: { label: 'Dồn ép', full: 'Tấn công dồn ép', info: 'dâng cao, 2 bạn cùng lao vào cướp bóng ngay trên phần sân đội bạn',
    upA: 1.5, upD: 3.5, wideA: 1.15, wideD: 0.95, markUp: 12, press2: true, fwHigh: false, prog: 0.07, thru: 0.1, safeAdd: -0.05, drib: 0.45, near: 15, fwdRun: 0.14, shootQAdd: -0.02, markGap: 0.65, markBall: 0.28, pressR: 2 },
  counter: { label: 'Phản công', full: 'Phòng ngự phản công', info: 'lùi về sân nhà chờ cướp bóng, tiền đạo đứng cao, cướp được là chuyền nhanh lên',
    upA: -1, upD: -4, wideA: 1.1, wideD: 0.75, markUp: -2, press2: false, fwHigh: true, prog: 0.09, thru: 0.18, safeAdd: 0, drib: 0.5, near: 18, fwdRun: 0.2, shootQAdd: 0, markGap: 1.1, markBall: 0.08, pressR: 2 },
  poss: { label: 'Kiểm soát', full: 'Chuyền ngắn kiểm soát bóng', info: 'đứng gần nhau, chuyền ngắn chắc chắn, chỉ sút khi có cơ hội thật tốt',
    upA: 0.5, upD: 0, wideA: 1.25, wideD: 0.85, markUp: 4, press2: false, fwHigh: false, prog: 0.045, thru: 0.04, safeAdd: 0.05, drib: 0.15, near: 9, fwdRun: 0.06, shootQAdd: 0.03, markGap: 1, markBall: 0.12, pressR: 3 },
};
const STYLE_KEYS = Object.keys(STYLES);
if (!STYLES[settings.style]) settings.style = 'bal';

/* ---------- Tiện ích nhỏ ---------- */
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 0.5; // xấp xỉ phân phối chuẩn, đủ dùng cho sai số ngắm
const dist2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));   // chống chèn mã khi hiển thị tên đội
const isTouch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || ('ontouchstart' in window);

/* =====================================================================
   2. ĐỒ HỌA CƠ BẢN
   ===================================================================== */
const canvas = $('c');
// Three.js bản mới chỉ chạy trên WebGL 2 (Safari từ iPadOS 15, Chrome / Edge / Firefox bản mới).
// Máy quá cũ không tạo được → báo rõ cách khắc phục thay vì để màn hình trắng

const renderer = { shadowMap: {}, info: { render: { calls: 0, triangles: 0 }, memory: { geometries: 0, textures: 0 } }, setPixelRatio() {}, setSize() {}, render() {}, getPixelRatio() { return 1; } };
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(48, 1, 0.5, 600);
// MỨC ĐỒ HỌA: Godot đọc mức này để chỉnh độ nét, khử răng cưa, cỏ 3D
const GFX_LEVELS = { low: { label: 'Thấp', shadow: 0 }, medium: { label: 'Vừa', shadow: 1 }, high: { label: 'Cao', shadow: 2 } };
const autoGfxStart = () => (GFX_LEVELS[settings.gfxAuto] ? settings.gfxAuto : (isTouch ? 'medium' : 'high'));
let gfxName = settings.gfx !== 'auto' && GFX_LEVELS[settings.gfx] ? settings.gfx : autoGfxStart();
let GFX = GFX_LEVELS[gfxName];
function applyGfxLights() {}
const blobMat = { opacity: 1 }, sun = {}, SUN = {}, SKY = {}, SUN_DIR = {}, skyRT = null, envRT = null, kidMaterial = null;
const addShadow = () => new THREE.Object3D();

/* =====================================================================
   3. KHUNG CẢNH TRƯỜNG
   Bố trí MINH HỌA: sân bóng ở giữa, tòa nhà chính phía sau, 2 tòa hai bên,
   sân bóng rổ bên phải, khu vui chơi bên trái. Vị trí thật cần đối chiếu ảnh.
   ===================================================================== */
const sceneryAnim = { flag: null, flagBase: null, swings: [], seesaw: null, nets: {} };
const FZ = HW + RO, FX = HL + ROX;      // vị trí lưới quây quanh sân (cách đường biên RO / ROX mét)
// Màu lấy theo ảnh thật trên website trường: tường trắng, các mảng màu vàng – xanh lá – đỏ – xanh dương, chữ đỏ
const PANEL_COLORS = ['#f6c21c', '#79c143', '#e7382e', '#2f7fd6'];
const RED = '#d8232a', ROOF = '#b5604a';

function buildGoal(s) {
  // s = -1: khung thành bên trái (đội nhà phòng ngự), s = +1: bên phải (con tấn công)
  const grp = new THREE.Group();
  const gx = s * HL, bx = s * (HL + GOAL_D);
  // LƯỚI MỀM (v19b): mỗi tấm lưới chia ô ~0,2 m để uốn được. Mỗi tấm có hàm force(bóng, bóng đang trong khung thành?)
  // trả về chỗ quả bóng ép lên tấm lưới (tọa độ trên mặt tấm lưới) và độ lún t (m; dương = lưới phồng ra ngoài khung thành,
  // âm = bóng từ ngoài ép vào). Hình dạng lưới (phồng, gợn sóng, tắt dần) tính trong updateNets.
  const nt = null, netMaterial = () => null, cx = (gx + bx) / 2, R = BALL_R, parts = [];
  const seg = (L) => Math.max(2, Math.round(L / 0.2));
  const inX = (bm) => s * bm.x > HL && s * bm.x < HL + GOAL_D + R;            // bóng đang trong phạm vi chiều sâu khung thành
  const netPart = (w, h, mat, setup, sgn, force) => {
    const geo = new THREE.PlaneGeometry(w, h, seg(w), seg(h)), mesh = new THREE.Mesh(geo, mat);
    setup(mesh); mesh.frustumCulled = false; grp.add(mesh);
    const pos = geo.attributes.position, n = pos.count;
    const P = { mesh, pos, nx: seg(w) + 1, ny: seg(h) + 1, hx: w / seg(w), hy: h / seg(h), sgn, force,
      bx: new Float32Array(n), by: new Float32Array(n), u: new Float32Array(n), v: new Float32Array(n), active: false, e: 0 };
    for (let k = 0; k < n; k++) { P.bx[k] = pos.getX(k); P.by[k] = pos.getY(k); }
    parts.push(P);
  };
  // lưới sau: mặt tấm lưới (x, y) = (−z, y − GOAL_H/2); phồng ra = hướng s theo trục x của sân
  netPart(GOAL_HW * 2, GOAL_H, netMaterial(nt, GOAL_HW * 2 / 0.5, GOAL_H / 0.5), (m) => { m.rotation.y = Math.PI / 2; m.position.set(bx, GOAL_H / 2, 0); }, s,
    (bm, inside) => {
      if (!inside || Math.abs(bm.z) > GOAL_HW || bm.y > GOAL_H + R) return null;
      const t = s * bm.x + R - (HL + GOAL_D);
      return t > 0 ? { lx: -bm.z, ly: bm.y - GOAL_H / 2, t } : null;
    });
  // lưới nóc: mặt tấm lưới (x, y) = (x − cx, −z); phồng ra = lên trên
  netPart(GOAL_D, GOAL_HW * 2, netMaterial(nt, GOAL_D / 0.5, GOAL_HW * 2 / 0.5), (m) => { m.rotation.x = -Math.PI / 2; m.position.set(cx, GOAL_H, 0); }, 1,
    (bm, inside) => {
      if (!inX(bm) || Math.abs(bm.z) > GOAL_HW) return null;
      const t = inside ? bm.y + R - GOAL_H : -(GOAL_H + R - bm.y);              // trong: bóng đội lên; ngoài: bóng rơi lên nóc
      return (inside ? t > 0 : t < 0 && bm.y > GOAL_H - 0.6) ? { lx: bm.x - cx, ly: -bm.z, t } : null;   // (v19d) nóc võng sâu
    });
  // 2 lưới bên: mặt tấm lưới (x, y) = (x − cx, y − GOAL_H/2); phồng ra = ra xa giữa khung thành
  for (const z of [-GOAL_HW, GOAL_HW]) {
    const sz = Math.sign(z);
    netPart(GOAL_D, GOAL_H, netMaterial(nt, GOAL_D / 0.5, GOAL_H / 0.5), (m) => m.position.set(cx, GOAL_H / 2, z), sz,
      (bm, inside) => {
        if (!inX(bm) || bm.y > GOAL_H + R) return null;
        const dz = sz * bm.z;                                                    // khoảng cách tới giữa khung thành, về phía tấm lưới này
        const t = inside ? dz + R - GOAL_HW : -(GOAL_HW + R - dz);
        return (inside ? t > 0 : t < 0 && dz > GOAL_HW - 0.6) ? { lx: bm.x - cx, ly: bm.y - GOAL_H / 2, t } : null;
      });
  }
  sceneryAnim.nets[s] = { parts };
}

const GATE = { x: 25, z: -37 };         // cổng giữa (cổng chính, có mảng tường ghi tên trường)
const GATE2 = { z: -61 };               // cổng bên phải
const ALLEY = { x: 30, w: 8 };          // ngõ 622: chạy dọc phía đông trường, nối ra phố Minh Khai ở phía bắc
const STREET = { z: -90, w: 16 };       // phố Minh Khai

// GIÃN KHUNG CẢNH THEO SÂN 7 NGƯỜI: lưới quây sân 7 lùi ra thêm 7 m (2 đầu sân) và 5 m (2 biên dọc). Toàn bộ khung cảnh
// trường (nhà, cây, tường, cổng, ngõ, phố) vẫn dựng theo tọa độ cũ rồi "giãn" theo 1 quy tắc chung:
//   x' = x + 7·clamp(x / 21, −1, 1),  z' = z + 5·clamp(z / 12.5, −1, 1)   (21 m, 12,5 m: lưới quây của sân 5 người)
// → điểm nằm ngoài lưới quây cũ dời ra đúng 7 m / 5 m (nằm ngoài lưới quây mới), điểm nằm trong dải ngang / dọc của sân
// cũ dời theo tỉ lệ → các công trình giữ nguyên vị trí tương đối với sân và với nhau (bố cục phụ huynh đã xác nhận).
// Sân 5 người: không giãn gì (công thức cho đúng tọa độ cũ).
const WARP = { ox: F7 ? 7 : 0, oz: F7 ? 5 : 0, fx: 21, fz: 12.5 };
const warpX = (x) => x + WARP.ox * clamp(x / WARP.fx, -1, 1);
const warpZ = (z) => z + WARP.oz * clamp(z / WARP.fz, -1, 1);
/* =====================================================================
   4. NHÂN VẬT – học sinh kiểu hoạt hình (đầu to, mắt to, má hồng)
   Cách làm: mỗi bộ phận cử động được (thân + đầu, 2 chân, 2 tay) GỘP từ
   nhiều khối nhỏ (cầu, viên nhộng, trụ, xuyến...) thành 1 hình duy nhất,
   tô màu theo từng đỉnh (vertex color). Vì sao: 1 bạn nhỏ có ~30 chi tiết
   (mắt, con ngươi, lông mày, miệng cười, má, tai, tóc, cổ áo, sọc tất...)
   nhưng chỉ tốn 5–6 lệnh vẽ → 35 nhân vật vẫn chạy mượt trên iPad.
   Đổi màu áo đội = tô lại màu các đỉnh có "vai trò" áo/quần/tất.
   ===================================================================== */
const ROLE = { skin: 0, shirt: 1, shorts: 2, socks: 3, trim: 4, boot: 5, hair: 6, eyeW: 7, pupil: 8, mouth: 9, cheek: 10, glove: 11, brow: 12, dark: 13 };

const SKINS = ['#ecc09a'], HAIRS = ['#1a1412'], BOY_STYLES = ['short'], GIRL_STYLES = ['bob'];
/* KHUNG XƯƠNG NHÂN VẬT (Giai đoạn 2). Tên khớp đặt theo chuẩn Mixamo để Bước 2 gắn được chuyển động quay từ người thật.
   Tư thế gốc: đứng thẳng, tay buông, mọi khớp góc quay = 0 → giữ nguyên hệ góc của phần tạo dáng đang có.
   Khớp "Root" đặt ở mặt đất: nghiêng/ngả cả người quanh bàn chân (giống khối "body" trước đây).
   "Left" theo Mixamo = tay/chân TRÁI của nhân vật = phía +x (nhân vật nhìn về +z).
   Lưu ý tên biến cũ giữ lại: armL/legL là phía −x (tay/chân PHẢI của nhân vật), armR/legR là phía +x. */
const BONES = CHARS.names.map((n, i) => [n, CHARS.parent[i]]);
const BI = {};
BONES.forEach((b, i) => { BI[b[0]] = i; });

// NHÂN VẬT v30: chỉ là khung xương 23 khớp; lưới người, quần áo, tóc nằm trong Godot. o.ch: tên bạn trong CHARS (mỗi bạn
// có chiều dài xương riêng đo từ người đã dựng). Đơn vị khớp = mét / KID_S vì root.scale = KID_S (giữ quy ước cũ).
function makeKid(o) {
  const C = CHARS.kids[o.ch] || CHARS.kids[CHARS.def], root = new THREE.Group();
  const bones = BONES.map(([name]) => { const b = new THREE.Bone(); b.name = name; return b; }), rest = C.rest.map((p) => p.map((v) => v / KID_S));
  BONES.forEach(([, par], i) => { const p = rest[i], q = par < 0 ? [0, 0, 0] : rest[par]; bones[i].position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (par >= 0) bones[par].add(bones[i]); });
  root.add(bones[0]);
  const ks = KID_S * (o.scale || 1) * (o.h || 1), kb = o.build || 1;
  root.scale.set(ks * kb, ks, ks * kb); scene.add(root);
  const legL = bones[BI.RightUpLeg], legR = bones[BI.LeftUpLeg], armL = bones[BI.RightArm], armR = bones[BI.LeftArm];
  legL.knee = bones[BI.RightLeg]; legR.knee = bones[BI.LeftLeg]; armL.elbow = bones[BI.RightForeArm]; armR.elbow = bones[BI.LeftForeArm];
  armL.rotation.z = -0.1; armR.rotation.z = 0.1;
  // hipY: độ cao hông lúc đứng; legK: chân dài hơn khung cũ bao nhiêu lần (sải bước, độ nhún nhân theo)
  return { root, body: bones[BI.Root], legL, legR, armL, armR, head: bones[BI.Head], bones, palette: {}, geos: [], ch: o.ch, C, hip: bones[1].position.clone(), legK: rest[1][1] / 0.86,
    fore: rest[BI.LeftForeArm][1] - rest[BI.LeftHand][1] };
}
/* =====================================================================
   CHUYỂN ĐỘNG QUAY TỪ NGƯỜI THẬT (Giai đoạn 2 – Bước 2)
   Nguồn: (1) Universal Animation Library 1 và 2 của Quaternius (giấy phép CC0 – tự do sử dụng): đứng, đi, chạy, ngã...
   (2) Mixamo của Adobe (bộ Soccer Game Pack và các động tác bóng đá lẻ, tài khoản Adobe của gia đình): sút, chuyền,
   đánh đầu, xoạc bóng, quay 360, thủ môn bay người / bắt bóng / ném bóng (tên clip bắt đầu bằng "MX_").
   Đã chuyển sang khung xương của game bằng tools_anim/retarget.js (GLB) và tools_anim/retarget_fbx.mjs (FBX): mỗi khung
   hình lưu góc xoay cục bộ của 22 khớp (quaternion, 16 bit) và độ dời của hông. Dữ liệu nằm trong MOCAP_DATA
   (tệp src/mocap_data.js, gộp vào khi dựng bản chạy).
   ===================================================================== */
const MB = 22;                      // số khớp có dữ liệu: đúng thứ tự BONES, bỏ khớp Root
const MOCAP = (() => {
  if (typeof MOCAP_DATA === 'undefined') return null;
  const dec = (b64) => { const t = atob(b64), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return new Int16Array(u.buffer); };
  const clips = {};
  for (const [name, c] of Object.entries(MOCAP_DATA.clips)) {
    const qi = dec(c.q), hi = dec(c.h), q = new Float32Array(qi.length), h = new Float32Array(hi.length);
    for (let i = 0; i < qi.length; i++) q[i] = qi[i] / 32767;
    for (let i = 0; i < hi.length; i++) h[i] = hi[i] / 1000;
    clips[name] = { n: c.n, loop: c.loop, dur: c.dur, q, h };
  }
  return clips;
})();
// Một "tư thế" = 22 quaternion + độ dời hông; cộng dồn nhiều clip có trọng số rồi chuẩn hoá (hoà trộn kiểu nlerp)
const newPose = () => ({ q: new Float32Array(MB * 4), h: new Float32Array(3), w: 0 });
function poseClear(P) { P.q.fill(0); P.h.fill(0); P.w = 0; }
// u: thời điểm chuẩn hoá trong clip (0..1); clip lặp thì quay vòng, clip một lần thì giữ khung cuối
function poseAdd(P, name, u, w) {
  const c = MOCAP && MOCAP[name];
  if (!c || w <= 0) return;
  let f = u * (c.loop ? c.n : c.n - 1), i0 = Math.floor(f), t = f - i0, i1;
  if (c.loop) { i0 = ((i0 % c.n) + c.n) % c.n; i1 = (i0 + 1) % c.n; }
  else { if (i0 >= c.n - 1) { i0 = i1 = c.n - 1; t = 0; } else if (i0 < 0) { i0 = i1 = 0; t = 0; } else i1 = i0 + 1; }
  const q = c.q, a = i0 * MB * 4, b = i1 * MB * 4, Q = P.q, s0 = 1 - t;
  for (let o = 0; o < MB * 4; o += 4) {
    let x = q[a + o] * s0 + q[b + o] * t, y = q[a + o + 1] * s0 + q[b + o + 1] * t, z = q[a + o + 2] * s0 + q[b + o + 2] * t, ww = q[a + o + 3] * s0 + q[b + o + 3] * t;
    if (P.w > 0 && Q[o] * x + Q[o + 1] * y + Q[o + 2] * z + Q[o + 3] * ww < 0) { x = -x; y = -y; z = -z; ww = -ww; }   // cùng bán cầu
    Q[o] += x * w; Q[o + 1] += y * w; Q[o + 2] += z * w; Q[o + 3] += ww * w;
  }
  const h = c.h;
  for (let k = 0; k < 3; k++) P.h[k] += (h[i0 * 3 + k] * s0 + h[i1 * 3 + k] * t) * w;
  P.w += w;
}
function poseFinish(P) {
  const Q = P.q;
  for (let o = 0; o < MB * 4; o += 4) {
    const L = Math.hypot(Q[o], Q[o + 1], Q[o + 2], Q[o + 3]) || 1;
    Q[o] /= L; Q[o + 1] /= L; Q[o + 2] /= L; Q[o + 3] /= L;
    if (P.w === 0) Q[o + 3] = 1;
  }
  if (P.w > 0) for (let k = 0; k < 3; k++) P.h[k] /= P.w;
}
// Đặt tư thế lên khung xương (khán giả: dùng nguyên tư thế, không hoà với tư thế dựng bằng mã)
function poseApply(k, P) {
  for (let j = 0; j < MB; j++) { const o = j * 4; k.bones[j + 1].quaternion.set(P.q[o], P.q[o + 1], P.q[o + 2], P.q[o + 3]); }
  k.bones[1].position.set(k.hip.x + P.h[0] * k.legK, k.hip.y + P.h[1] * k.legK, k.hip.z + P.h[2] * k.legK);
}
/* ---------- ĐỘNG TÁC BÓNG ĐÁ QUAY TỪ NGƯỜI THẬT (Mixamo) ----------
   Mỗi động tác là 1 đoạn clip đã cắt sẵn (thời gian tính bằng giây trong đoạn đó) + cách khớp nhịp với game:
   - Sút, chuyền, đánh đầu, vung chân: game cho bóng rời chân ngay lúc bấm → phát clip từ ngay trước lúc chạm bóng.
   - Thủ môn bay người: đoạn bay (rời đất → tiếp đất) dãn theo thời gian bay của game; lúc nằm sân: nằm 0,2 s rồi
     chuyển dần (hoà trộn 0,12 s) sang đoạn đứng dậy của clip – bỏ đoạn lăn lộn dài ở giữa để giữ đúng nhịp game.
   - Ném bóng: lúc tay vung qua đỉnh đầu trong clip (0,56 s) trùng lúc bóng rời tay trong game (THROW_REL).
   Clip "M" = lật gương (thuận chân trái / quay ngược chiều / bay sang phía kia); clip đã bỏ dịch chuyển ngang của hông
   (game tự di chuyển nhân vật), chỉ giữ nhún lên xuống. */
const MX_NEED = ['MX_Shot', 'MX_ShotM', 'MX_Pass', 'MX_PassM', 'MX_Head', 'MX_Poke', 'MX_DiveL', 'MX_DiveR', 'MX_BlockL', 'MX_BlockR',
  'MX_CatchH', 'MX_CatchM', 'MX_CatchL', 'MX_Throw', 'MX_Slide', 'MX_Spin', 'MX_SpinM', 'MX_GkIdle', 'MX_GkSide', 'MX_GkSideM'];
const MX = !!MOCAP && MX_NEED.every((n) => MOCAP[n]);      // thiếu clip nào thì dùng lại cách dựng bằng mã như cũ
// (v20) CHẠY 8 HƯỚNG (Mixamo): lùi, ngang trái/phải, chéo trước trái/phải; chéo lùi = trộn chạy lùi với chạy ngang.
// SẢI 1 vòng chạy (2 bước, mét, ở cỡ người chuẩn KID_S) đo từ quãng hông trôi trong clip gốc (tools_anim/retarget_fbx.mjs).
// PHA: lệch pha để lúc chân trái chạm đất của từng clip trùng lúc chân trái chạm đất của vòng chạy tới (Jog_Fwd_Loop) –
// đo bằng __game.footProbe (test/motion20.js) → trộn chạy tới với chạy chéo / ngang thì 2 chân không "đá nhau"
const MX_DIR = ['MX_JogFL', 'MX_JogL', 'MX_JogB', 'MX_JogR', 'MX_JogFR'];
const MXD = !!MOCAP && MX_DIR.every((n) => MOCAP[n]);
// (đo lại bằng tốc độ lùi của bàn chân trụ trong clip – /tmp/v20/stride.js: sải để chân trụ đứng yên, không trượt)
const MX_DIR_STRIDE = { MX_JogFL: 1.37, MX_JogFR: 1.37, MX_JogL: 1.35, MX_JogR: 1.14, MX_JogB: 1.18 };
// giữa pha trụ chân trái: Jog_Fwd_Loop 0,385 · MX_JogF 0,354 · MX_JogFL 0,448 · MX_JogL 0,500 · MX_JogB 0,573 ·
// MX_JogR 0,057 · MX_JogFR 0,964
const MX_DIR_PH = { MX_JogF: 0.969, MX_JogFL: 0.063, MX_JogFR: 0.579, MX_JogL: 0.115, MX_JogR: 0.672, MX_JogB: 0.188 };
// (v20) CHẠY THẲNG: sải đo được của các vòng chạy (mét, cỡ người chuẩn): đi 0,94 · chạy chậm (Mixamo) 1,31 ·
// chạy (Quaternius) 3,47 · chạy nhanh 2,73. Bản cũ dùng 1,0 / 1,9 / 2,4 → vòng "chạy" phát nhanh gấp 1,8 lần mức chân trụ
// đứng yên được → bàn chân trượt trên cỏ ~2,4 m/s (đo test/motion20). Thêm vòng chạy chậm của Mixamo cho dải 1,2–3 m/s
// để mỗi vòng chạy được phát gần đúng nhịp tự nhiên của nó
const MXF = !!MOCAP && !!MOCAP.MX_JogF;
const ST_WALK = 0.94, ST_JOGS = 1.31, ST_JOG = 3.47, ST_SPR = 2.73;
const MX_OFF = !!MOCAP && !!MOCAP.MX_OffIdle;                // thế đứng thi đấu
const VF_RATE = 14;                                          // tốc độ xoay người tối đa trên hình (rad/s)
// Trọng số các clip chạy theo góc lệch th giữa hướng chạy và hướng người (+ = chạy sang TRÁI nhân vật), |th| ≥ 45°:
// 45° chéo trước · 90° ngang · 135° nửa ngang nửa lùi · 180° lùi; nội suy tuyến tính giữa 2 mốc kề nhau
const _dirW = { MX_JogFL: 0, MX_JogL: 0, MX_JogB: 0, MX_JogR: 0, MX_JogFR: 0 };
function dirBlend(th) {
  for (const k in _dirW) _dirW[k] = 0;
  const L = th >= 0, a = Math.min(Math.PI, Math.max(Math.PI / 4, Math.abs(th))), side = L ? 'MX_JogL' : 'MX_JogR', diag = L ? 'MX_JogFL' : 'MX_JogFR';
  if (a <= Math.PI / 2) { const t = (a - Math.PI / 4) / (Math.PI / 4); _dirW[diag] = 1 - t; _dirW[side] = t; }
  else if (a <= Math.PI * 0.75) { const t = (a - Math.PI / 2) / (Math.PI / 4); _dirW[side] = 1 - t * 0.5; _dirW.MX_JogB = t * 0.5; }
  else { const t = (a - Math.PI * 0.75) / (Math.PI / 4); _dirW[side] = 0.5 * (1 - t); _dirW.MX_JogB = 0.5 + 0.5 * t; }
  return _dirW;
}
// NÉM BIÊN (sân 7): clip MX_ThrowIn cắt từ giây 1,20 tệp gốc, hông lấy gốc tại lúc bóng rời tay (người bước lên rồi ném,
// bàn chân không trượt). Mốc trong clip (giây): TI_HOLD – bóng qua đầu, 2 chân đã trụ (tư thế chờ ném); TI_REL – bóng rời
// tay (2 tay vừa vung qua đỉnh đầu); TI_END – hết động tác. Phát nhanh hơn thật TI_K lần cho gọn nhịp trận.
const TI_HOLD = 0.16, TI_REL = 0.33, TI_END = 0.72, TI_K = 1.25;
const KK = { shot: 1, pass: 2, head: 3, poke: 4 };          // loại động tác chân (p.kickK)
// a: điểm bắt đầu phát (ngay trước lúc chạm bóng), e: điểm kết thúc, k: tốc độ phát, m: có bản thuận chân trái
const MX_KICK = {
  1: { n: 'MX_Shot', a: 0.27, e: 0.85, k: 1.0, m: true },   // sút: đặt chân trụ, vung chân, người bật theo đà
  2: { n: 'MX_Pass', a: 0.14, e: 0.78, k: 1.3, m: true },   // chuyền: vung chân từ sau ra trước rồi đứng lại (e, k đổi theo lực)
  3: { n: 'MX_Head', a: 0.38, e: 0.95, k: 1.1 },            // đánh đầu: rướn người, 2 tay giữ thăng bằng
  4: { n: 'MX_Poke', a: 0.06, e: 0.46, k: 1.3 },            // vung chân tranh bóng
};
// Bay người / đổ người: [bắt đầu bay, tiếp đất, hết đoạn nằm, bắt đầu đứng dậy, đứng xong] (giây trong clip)
const MX_DOWN = { MX_DiveL: [0.05, 0.90, 1.15, 1.95, 2.65], MX_DiveR: [0.05, 0.88, 1.13, 1.65, 2.65],
  MX_BlockL: [0.05, 0.65, 0.90, 1.40, 2.25], MX_BlockR: [0.05, 0.62, 0.87, 1.35, 2.20] };
// Thêm 1 clip vào tư thế theo thời điểm (giây) trong clip; clip một lần thì giữ khung đầu / cuối khi ra ngoài đoạn
function mxAdd(P, name, t, w) { const c = MOCAP[name]; if (c && w > 0) poseAdd(P, name, clamp(t / c.dur, 0, 1), w); }
// Chọn động tác đang diễn: trả về { a: clip, t: giây, [b, tb, x]: clip thứ 2 hoà trộn tỉ lệ x, gk: thủ môn đang xử lý bóng,
// w: trọng số (mặc định 1) } hoặc null. Thứ tự ưu tiên: bay người > ném bóng > bắt bóng > quay 360 > lấy đà sút > sút/chuyền
function mxAction(p, now, charging, thr, pcharging) {
  if (p.dive > 0 || p.down > 0) {
    // bay về phía tay trái của thủ môn (+x của nhân vật) hay tay phải; bóng thấp thì đổ người cản sát đất
    const side = Math.sign(p.diveSide * -Math.sin(p.face)) || 1;
    const name = (p.diveLow ? 'MX_Block' : 'MX_Dive') + (side > 0 ? 'L' : 'R'), m = MX_DOWN[name];
    if (p.dive > 0) return { a: name, t: m[0] + (m[1] - m[0]) * clamp(1 - p.dive / (p.diveDur || 0.55), 0, 1), gk: true };
    const sd = 0.55 - p.down;                                    // đã nằm sân bao lâu (thời gian nằm của game: 0,55 s)
    return { a: name, t: Math.min(m[2], m[1] + sd * (m[2] - m[1]) / 0.2), b: name, tb: m[3] + (sd - 0.2) * (m[4] - m[3]) / 0.35,
      x: clamp((sd - 0.14) / 0.12, 0, 1), gk: true };
  }
  if (thr) return { a: 'MX_Throw', t: 0.56 + (now - p.throwStart - THROW_REL) * 1.6 };
  // NÉM BIÊN: chờ ném thì giơ bóng qua đầu (2 chân đã trụ); bấm ném thì vung tay qua đầu, bóng rời tay ở TI_REL, người
  // đổ theo đà (chân sau kéo lê như cầu thủ thật). Đặt trước tư thế lấy đà chuyền: đang giữ nút ném vẫn giơ bóng qua đầu
  if (p.tiT0 && now >= p.tiT0) { const t = TI_HOLD + (now - p.tiT0) * TI_K; if (t < TI_END) return { a: 'MX_ThrowIn', t }; }
  else if (p.tiHold) return { a: 'MX_ThrowIn', t: TI_HOLD };
  const sv = p.isGK && p.save;
  if (sv && sv.kind !== 'dive') {
    const s = now - sv.start;
    if (s >= 0 && s < sv.dur) {
      // bật cao bắt bóng: nhảy sớm (có sv.h) thì đỉnh cú nhảy trùng lúc chạm bóng; bắt ngay lúc bóng tới thì từ đỉnh nhảy xuống
      if (sv.kind === 'high') return { a: 'MX_CatchH', t: sv.h != null ? 0.55 + (s - 0.25) * 2.0 : 0.55 + s * 1.3, gk: true };
      if (sv.kind === 'mid') return { a: 'MX_CatchM', t: 0.24 + s * 1.4, gk: true };          // đón bóng trước mặt
      return { a: 'MX_CatchL', t: 0.27 + s, gk: true };                                         // cúi hốt bóng sát đất
    }
  }
  // quay 360: clip đã bỏ phần xoay thân, game xoay người theo đúng nhịp xoay của clip (SPIN_YAW)
  if (p.trickK === 2 && now >= p.trickT0 && now - p.trickT0 < p.trickDur) return { a: p.trickSide > 0 ? 'MX_Spin' : 'MX_SpinM', t: (now - p.trickT0) / p.trickDur * 1.1 };
  // con đang giữ nút SÚT: đặt chân trụ, chân sút co ra sau – giữ càng lâu chân càng co (vẫn thấy nhịp chạy 15%)
  if (charging) return { a: 'MX_Shot', t: 0.10 + 0.13 * Math.min(1, input.charge), w: 0.85 };
  // con đang giữ CHUYỀN / BỔNG / KHE: chân chuyền co ra sau theo lực (đoạn lấy đà của clip chuyền)
  if (pcharging) return { a: 'MX_Pass', t: 0.02 + 0.07 * Math.min(1, input.pCharge), w: 0.85 };
  const K = MX_KICK[p.kickK];
  if (K && now >= p.kickT0) {
    // chuyền: lực nhẹ thì vung chân ngắn và nhanh, lực mạnh thì vung hết chân (theo p.kickW)
    const pw = p.kickK === KK.pass ? clamp(p.kickW ?? 0.6, 0, 1) : -1;
    const e = pw >= 0 ? 0.40 + 0.38 * pw : K.e, k = pw >= 0 ? 1.45 - 0.25 * pw : K.k;
    const t = K.a + (now - p.kickT0) * k;
    if (t < e) return { a: K.n + (K.m && p.kickM ? 'M' : ''), t };
  }
  return null;
}
// Vung chân tranh bóng / cướp bóng (không phải cú đá): vẫn có dáng vung chân
function swingLeg(p) { p.kickT = 0.28; p.kickT0 = gt; p.kickK = KK.poke; p.kickM = 0; }

// Hệ số "vùng": tăng từ a→b, giữ 1 tới c, giảm c→d (dùng chia trọng số đứng / đi / chạy / chạy nhanh theo tốc độ)
const band = (x, a, b, c, d) => (x <= a || x >= d ? (x <= a && a === b ? 1 : x >= d && c === d ? 1 : 0) : x < b ? (x - a) / (b - a) : x <= c ? 1 : (d - x) / (d - c));
const _pose = newPose(), _pq = new THREE.Quaternion(), _pe = new THREE.Euler(), _lookQ = new THREE.Quaternion(), _yAxis = new THREE.Vector3(0, 1, 0);
// Khớp tay (2 vai, 2 bắp tay, 2 cẳng tay, 2 bàn tay): khi thủ môn ôm bóng thì tay dựng bằng mã, chân vẫn theo mocap
const ARM_J = new Set([6, 7, 8, 9, 10, 11, 12, 13]);

// Vẫy 1 tay: bắp tay giơ gần thẳng đứng (hơi ra trước), lắc ngang quanh trục trước–sau; s = +1 tay trái (+x), −1 tay phải
function waveArm(arm, fore, s, sw, w) {
  _pq.setFromEuler(_pe.set(-2.55, 0, s * (0.3 + 0.32 * sw))); arm.quaternion.slerp(_pq, w);
  _pq.setFromEuler(_pe.set(-0.4, 0, 0)); fore.quaternion.slerp(_pq, w);
}

// Đổi màu (áo, quần, tất...) cho 1 bạn nhỏ đã dựng
// MÀU ÁO: ghi vào bảng màu của từng bạn, tăng số phiên bản để Godot biết mà đổi
let kitVer = 1;
function setKidColors(kid, colors) { Object.assign(kid.palette, colors); kitVer++; }
function lookFor(girl) {
  const L = {
    skin: pick(SKINS), hair: pick(HAIRS), style: pick(girl ? GIRL_STYLES : BOY_STYLES), girl,
    h: rand(0.98, 1.02), build: 1, glasses: Math.random() < 0.2, freckles: Math.random() < 0.2,
    // Khuôn mặt: dáng mặt, cỡ mắt, khoảng cách mắt, lông mày, mũi, tai, kiểu miệng
    face: pick(['round', 'long', 'mid', 'mid']), eyeS: rand(0.82, 1.2), eyeGap: rand(0.102, 0.128), browTilt: rand(-0.22, 0.3), browThick: rand(0.016, 0.034),
    nose: rand(0.8, 1.35), ear: rand(0.85, 1.3), mouth: pick(['smile', 'smile', 'grin', 'small']),
    boot: pick(['#1f2a33', '#1f2a33', '#e53935', '#fbc02d', '#1e63d6', '#f5f5f5', '#43a047']),
    amp: rand(0.8, 1.25), cad: rand(0.92, 1.1),   // dáng chạy riêng: biên độ vung tay, nhịp bước
  };
  L.belly = L.build > 1.1;               // bạn mập thì có bụng tròn, mặt tròn
  if (L.belly) L.face = 'round';
  if (L.build < 0.88 && L.face === 'round') L.face = 'long';
  return L;
}
function randomLook() { return lookFor(Math.random() < 0.4); }

/* ---------- Học sinh đứng xem quanh sân (mặc đồng phục) ---------- */
const spectators = [];
function buildSpectators() {
  const place = (x, z, faceY, y = 0, co = false) => {
    const k = makeKid(Object.assign(randomLook(), { ch: CHARS.crowd[spectators.length % CHARS.crowd.length], scale: rand(0.94, 1.04) }));
    k.root.position.set(x, y, z); k.root.rotation.y = faceY + rand(-0.3, 0.3);
    k.armL.elbow.rotation.x = k.armR.elbow.rotation.x = -0.2;
    spectators.push({ k, ph: rand(0, 6), wave: rand(4, 12), fold: !co && Math.random() < 0.3, y0: y, co });   // ~1/3 số bạn khoanh tay đứng xem
  };
  const SX = F7 ? 1.4 : 1;                 // sân 7 dài hơn: vẫn ngần ấy bạn nhưng đứng thưa ra dọc 2 đường biên
  for (let i = 0; i < 12; i++) place((-15.4 + i * 2.8) * SX + rand(-0.5, 0.5), -(FZ + 0.96), 0, 0.40, i % 3 === 1);          // bậc 1
  for (let i = 0; i < 11; i++) place((-14 + i * 2.8) * SX + rand(-0.5, 0.5), -(FZ + 1.54), 0, 0.76, i % 3 === 0);     // bậc 2
  for (let i = 0; i < 5; i++) place((-17 + i * 8.4) * SX + rand(-1.2, 1.2), FZ + 1.0 + (i % 2) * 0.5, Math.PI);
}

/* =====================================================================
   5. TRẠNG THÁI TRẬN ĐẤU
   Trục tọa độ: x dọc sân (khung thành ở x = ±20), z ngang sân, y hướng lên.
   Hiệp 1: đội 0 (đội của con) tấn công sang phải (x dương), đội 1 sang trái; hết hiệp 1 hai đội ĐỔI SÂN (đảo dir).
   ===================================================================== */
// Chỗ đứng cơ sở của từng vị trí: xem FORMS (phần cấu hình). Số áo theo chỉ số cầu thủ (sân 7 thêm 2 số cuối)
const NUMBERS = [[1, 4, 7, 11, 10, 5, 8], [1, 3, 6, 8, 9, 5, 11]];
const teams = [
  { idx: 0, dir: 1, name: 'Đội Times', score: 0, players: [], ai: HOME_AI, form: homeForm(), style: settings.style },
  { idx: 1, dir: -1, name: 'Đội Bạn', score: 0, players: [], ai: LEVELS.normal, form: FORM_KEYS[0], style: 'bal' },
];
// (v21) Đội nhà: Ông Dù (chỉ số 4, số 10, nhân vật của con) đá TIỀN VỆ TRÁI, chỉ số 2 (Quang Vinh) đá TIỀN ĐẠO → đổi chỗ đứng
// của 2 chỉ số này. Giữ chỉ số 4 cho Ông Dù vì số áo, ngoại hình, giao bóng, đá phạt đền đều gắn với chỉ số
const slotsOf = (t, key) => {
  const f = FORMS[key] || FORMS[FORM_KEYS[0]];
  if (t.idx !== 0) return f;
  const g = f.slice(); [g[2], g[4]] = [g[4], g[2]]; return g;
};
const formOf = (t) => slotsOf(t, t.form);
// (v21) cầu thủ theo chỉ số gốc (cầu thủ bị thẻ đỏ tạm rời danh sách đội → không dùng t.players[i] trực tiếp)
const pIdx = (t, i) => t.players.find((p) => p.idx === i) || t.players.find((p) => !p.isGK) || t.players[0];
const styleOf = (t) => STYLES[t.style] || STYLES.bal;
// Đổi đội hình giữa chừng (khi tạm dừng): chỉ đổi chỗ đứng cơ sở của từng bạn, các bạn tự chạy về vị trí mới
function setFormation(t, key) {
  if (!FORMS[key]) return;
  t.form = key;
  const sl = slotsOf(t, key); t.players.forEach((p) => { p.role = sl[p.idx]; p.spot = null; });
}
// Đội bạn chọn đội hình, lối chơi ngẫu nhiên mỗi trận (mức Dễ không dùng lối dồn ép – quá khó với các bạn mới chơi)
function pickAwayTactic() {
  teams[1].form = pick(FORM_KEYS);
  teams[1].style = pick(settings.level === 'easy' ? ['bal', 'counter', 'poss'] : settings.level === 'hard' ? ['bal', 'press', 'press', 'counter', 'poss'] : STYLE_KEYS);
  setFormation(teams[1], teams[1].form);
}
const tacticText = (t) => `${F7 ? t.form + ' · ' : ''}${styleOf(t).full}`;
const allPlayers = [];
// (v21) cầu thủ đang bị thẻ đỏ: tạm rời danh sách đội (t.players, allPlayers) → mọi phần trí tuệ máy, chuyền bóng, kèm người,
// đổi người, xếp chỗ bóng chết đều tự không tính tới; đứng ở khu kỹ thuật ngoài biên dọc, hết 1 phút thì vào lại
const benched = [];
const SEND_OFF_S = 60;
let sendOffQ = [];

let state = 'kickoff';   // kickoff | play | goal | end
let stateT = 0;          // bộ đếm của trạng thái hiện tại (s)
let demo = true;         // true: màn hình chính, 2 đội máy tự đá làm nền
let paused = false;
let gt = 0;              // đồng hồ mô phỏng (s) – dừng khi tạm dừng
let clock = 300;         // thời gian còn lại của HIỆP đang đá (s)
let half = 1;            // hiệp 1 hoặc hiệp 2
let graceT = 0;          // thời gian chờ thêm cho cú sút đang bay lúc hết giờ (s)
let lastTick = 0;        // giây gần nhất đã xét để phát tiếng bíp đếm ngược
const halfLen = () => settings.minutes * 60 / 2;   // mỗi hiệp = một nửa thời gian trận
let elapsed = 0;         // thời gian đã đá (s)
let goals = [];          // danh sách bàn thắng để hiện cuối trận
let concedeTeam = 0;     // đội bị thủng lưới sẽ giao bóng
let controlled = null;   // cầu thủ con đang điều khiển
let lastSwitch = 0;
let crowdJump = 0;

function createPlayers() {
  for (const t of teams) {
    formOf(t).forEach((r, i) => {
      const gk = r.line === 'G';
      const look = t.idx === 0 ? lookFor(!!settings.girls[i]) : lookFor(false);   // (v21) đội bạn: toàn bạn nam
      if (t.idx === 0 && i === 4 && !settings.girls[4]) Object.assign(look, { style: 'fringe', hair: '#15110f', skin: '#eac09a', build: 0.8, h: 1.02, glasses: false, freckles: false, face: 'long', eyeS: 1.05, eyeGap: 0.115, browTilt: 0.1, browThick: 0.024, nose: 1, ear: 1.25, mouth: 'smile', belly: false });
      const p = {
        t, team: t.idx, idx: i, role: r, isGK: gk, num: NUMBERS[t.idx][i], kid: null, look, name: '',
        x: 0, z: 0, vx: 0, vz: 0, dvx: 0, dvz: 0, face: 0,
        phase: rand(0, 6), phase0: rand(0, 6), kickT: 0, jumpY: 0, celebrate: false,
        noTouchUntil: 0, protectUntil: 0, hold: 0, think: 0,
        lunge: 0, lungeHit: false, tackleCD: 0, fallen: 0, dive: 0, diveSide: 0, lastSave: -1,
        wob: { u: 0, v: 0, t: 0 },
        spd: 1, shotMul: 1, passMul: 1, tkl: 0, setUntil: 0, setType: '',
      };
      p.shadow = addShadow(0.8);
      t.players.push(p); allPlayers.push(p);
    });
  }
  assignNames();
  // Sở trường riêng của từng vị trí đội nhà (hiện ở màn hình đặt tên)
  const h = teams[0].players; h[1].tkl = 0.12; h[2].spd = 1.08; h[3].passMul = 1.12; h[4].shotMul = 1.1;
  if (F7) { h[5].tkl = 0.08; h[6].spd = 1.04; }
  for (const p of teams[1].players) if (!p.isGK) p.spd = rand(0.97, 1.05);
  for (const p of allPlayers) p.kid = kidForPlayer(p);
  buildReferee();
}
/* ---------- (v21) TRỌNG TÀI ----------
   Người lớn (cao hơn các bạn ~28%), áo đen viền vàng. Chạy theo bóng ở chéo góc: cách bóng ~6,5 m (sân 7: 8 m) về phía giữa
   sân, tránh đứng đè lên cầu thủ, mặt luôn nhìn bóng (chạy ngang / chạy lùi dùng clip chạy 8 hướng như cầu thủ).
   Phạm lỗi có thẻ: chạy tới người phạm lỗi, giơ thẻ lên cao (tấm thẻ cầm ở tay phải). Đoạn mở đầu, phát lại: ẩn. */
const REF = { k: null, x: 0, z: -6, vx: 0, vz: 0, face: 0, gait: 0, card: null, cardT: -9, cardP: null, mesh: null, sh: null };
const CARD_SHOW = 2.4;
function buildReferee() {
  const look = Object.assign(lookFor(false), { hair: '#2a211b', glasses: false, freckles: false, belly: false, build: 1, h: 1 });
  REF.k = makeKid({ ch: 'tt', scale: 1 }); setKidColors(REF.k, { shirt: '#16171a', shorts: '#16171a', socks: '#16171a', trim: '#f2c200' });
  // tấm thẻ: con của khớp bàn tay phải; tay buông thì thẻ chúc xuống, giơ tay lên thì thẻ hướng lên trời
  REF.mesh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, 0.01), new THREE.MeshBasicMaterial({ color: '#ffd400' }));
  REF.mesh.position.set(0, -0.20, 0.02); REF.mesh.visible = false; REF.k.bones[14].add(REF.mesh);
  REF.sh = addShadow(0.9);
}
function refReset() { REF.x = 0; REF.z = -(F7 ? 7.5 : 5.5); REF.vx = REF.vz = 0; REF.card = null; REF.cardP = null; if (REF.mesh) REF.mesh.visible = false; }
function refStep(dt) {
  if (!REF.k) return;
  const b = ball, showing = REF.card && gt - REF.cardT < CARD_SHOW && REF.cardP;
  let tx, tz, spd = 5.2;
  if (showing) {                                   // chạy tới cách người phạm lỗi 2,2 m
    const p = REF.cardP, dx = REF.x - p.x, dz = REF.z - p.z, d = Math.hypot(dx, dz) || 1;
    tx = p.x + dx / d * 2.2; tz = p.z + dz / d * 2.2; spd = 5.5;
  } else if (pso) { tx = HL - (F7 ? 12 : 8.5); tz = -4.5; spd = 3; }   // đá luân lưu: đứng cạnh vòng cấm
  else if (state === 'kickoff' || state === 'half' || state === 'end') { tx = 0; tz = -(F7 ? 7.5 : 5.5); spd = 3; }
  else {
    const side = b.z > 0 ? -1 : 1;
    tx = clamp(b.x * 0.82, -HL + 4, HL - 4); tz = clamp(b.z + side * (F7 ? 8 : 6.5), -HW + 1, HW - 1);
  }
  for (const p of allPlayers) {                    // không đứng đè lên cầu thủ
    const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
    if (d < 1.5 && d > 1e-3) { tx += dx / d * (1.5 - d); tz += dz / d * (1.5 - d); }
  }
  let dvx = tx - REF.x, dvz = tz - REF.z; const dd = Math.hypot(dvx, dvz), want = dd < 0.4 ? 0 : Math.min(spd, dd * 1.6);
  dvx = dd ? dvx / dd * want : 0; dvz = dd ? dvz / dd * want : 0;
  const acc = 7 * dt; let ax = dvx - REF.vx, az = dvz - REF.vz; const a = Math.hypot(ax, az);
  if (a > acc) { ax *= acc / a; az *= acc / a; }
  REF.vx += ax; REF.vz += az; REF.x += REF.vx * dt; REF.z += REF.vz * dt;
  const lx = (showing ? REF.cardP.x : b.x) - REF.x, lz = (showing ? REF.cardP.z : b.z) - REF.z;
  if (Math.hypot(lx, lz) > 0.3) { let d = Math.atan2(lx, lz) - REF.face; d = Math.atan2(Math.sin(d), Math.cos(d)); REF.face += clamp(d, -6 * dt, 6 * dt); }
  if (REF.card && gt - REF.cardT > CARD_SHOW) { REF.card = null; REF.cardP = null; }
}
function refVisual(dt, time) {
  const R = REF, k = R.k;
  if (!k) return;
  const show = !(state === 'intro' || state === 'replay' || rep);
  k.root.visible = show; R.sh.visible = show;
  if (!show) return;
  const sp = Math.hypot(R.vx, R.vz);
  if (MOCAP && k.bones) {
    const P = _pose; poseClear(P);
    const wi = band(sp, 0, 0, 0.3, 0.9), wk = band(sp, 0.3, 0.9, 1.2, 1.7), wm = MXF ? band(sp, 1.2, 1.7, 2.0, 3.0) : 0;
    const wj = MXF ? band(sp, 2.0, 3.0, 99, 99) : band(sp, 1.4, 2.2, 99, 99);
    const fx = Math.sin(R.face), fz = Math.cos(R.face), th = sp > 0.5 ? Math.atan2(R.vx * fz - R.vz * fx, R.vx * fx + R.vz * fz) : 0;
    const wD = MXD ? clamp((Math.abs(th) - 0.35) / 0.35, 0, 1) * clamp((sp - 1.0) / 0.6, 0, 1) : 0, dW = wD > 0 ? dirBlend(th) : null;
    const g = wk + wm + wj;
    if (g > 0) {
      let sD = 0; if (dW) for (const c of MX_DIR) sD += dW[c] * MX_DIR_STRIDE[c];
      const sF = MXF ? (wk * ST_WALK + wm * ST_JOGS + wj * ST_JOG) / g : (wk * 1.0 + wj * 1.9) / g;
      R.gait = (R.gait + clamp(sp / ((sF * (1 - wD) + sD * wD) * k.legK), 0, 3) * dt) % 1;
    }
    poseAdd(P, 'Idle_Loop', (time / 2.5) % 1, wi);
    poseAdd(P, 'Walk_Loop', R.gait, wk * (1 - wD)); poseAdd(P, 'Jog_Fwd_Loop', R.gait, wj * (1 - wD));
    if (wm > 0) poseAdd(P, 'MX_JogF', (R.gait + MX_DIR_PH.MX_JogF) % 1, wm * (1 - wD));
    if (dW) for (const c of MX_DIR) if (dW[c] > 0) poseAdd(P, c, (R.gait + MX_DIR_PH[c]) % 1, g * wD * dW[c]);
    poseFinish(P); poseApply(k, P);
    const up = R.card && gt - R.cardT > 0.5 && gt - R.cardT < CARD_SHOW;   // giơ thẻ: tay phải thẳng lên trời
    if (up) waveArm(k.bones[12], k.bones[13], -1, 0, 1);
    R.mesh.visible = !!up;
  }
  k.root.position.set(R.x, 0, R.z); k.root.rotation.y = R.face; R.sh.position.set(R.x, 0.03, R.z);
}
/* ---------- (v21) THẺ PHẠT ----------
   Theo mức độ pha phạm lỗi (bảng xác suất, chỉ áp trong trận thật, thủ môn không bị thẻ):
   - xoạc từ phía sau mà trượt bóng: thẻ vàng 60%; xoạc sau lưng có chạm bóng 30%; xoạc trước mặt trượt bóng 25%
   - cướp đứng phạm lỗi từ phía sau 12%; máy vào bóng từ phía sau trượt bóng 30%
   - phạm lỗi từ phía sau, trượt bóng, với người đang cầm bóng ở gần khung thành (cơ hội ghi bàn rõ ràng): thẻ đỏ 50%
   - 2 thẻ vàng trong trận = thẻ đỏ. Thẻ đỏ: ra ngoài 1 phút đồng hồ trận (SEND_OFF_S) rồi vào lại sân */
function cardFor(off, vic, info) {
  if (demo || pso || !info || off.isGK) return null;
  const k = info.kind, bh = info.behind, won = info.won;
  const gx = teams[vic.team].dir * HL, dGoal = Math.hypot(gx - vic.x, vic.z);
  const clear = bh && !won && info.hadBall && dGoal < (F7 ? 16 : 12) && Math.abs(vic.z) < GOAL_HW + 4;
  if (clear && k !== 'stand' && Math.random() < 0.5) return 'red';
  const pY = k === 'slide' ? (bh ? (won ? 0.3 : 0.6) : (won ? 0.05 : 0.25)) : k === 'stand' ? (bh ? 0.12 : 0.03) : (bh ? (won ? 0.15 : 0.3) : 0.06);
  return Math.random() < pY ? 'yellow' : null;
}
function sendOff(p) {
  const t = p.t;
  if (!t.players.includes(p)) return;
  t.players.splice(t.players.indexOf(p), 1); allPlayers.splice(allPlayers.indexOf(p), 1); benched.push(p);
  p.offT = SEND_OFF_S; p.vx = p.vz = p.dvx = p.dvz = 0; p.lunge = 0; p.fallen = 0; p.celebrate = false; p.setUntil = 0;
  p.mxA = null; p.aw = 0; p.inWall = false; p.trick = null; p.trickFace = null;
  const n = benched.filter((q) => q.team === p.team).length;
  p.x = -t.dir * (2.5 + n * 1.2); p.z = -(HW + 1.3); p.face = 0; p.vf = 0;      // khu kỹ thuật bên biên dọc phía dưới
  if (controlled === p) controlled = null;
  if (ball.owner === p) ball.owner = null;
  if (ball.passTarget === p) ball.passTarget = null;
  REC.frames.length = 0;                                   // đoạn ghi phát lại đổi số người → bỏ đoạn cũ
}
function returnPlayer(p, quiet) {
  const i = benched.indexOf(p); if (i < 0) return;
  benched.splice(i, 1); p.offT = 0;
  const t = p.t; t.players.push(p); t.players.sort((a, c) => a.idx - c.idx);
  allPlayers.length = 0; for (const tt of teams) allPlayers.push(...tt.players);
  p.x = -t.dir * 2; p.z = -(HW - 0.4); p.face = 0; p.vf = 0; p.vx = p.vz = p.dvx = p.dvz = 0;
  REC.frames.length = 0;
  if (!quiet && !demo) showMsg('TRỞ LẠI SÂN', `${p.name} (số ${p.num}) đã hết 1 phút ra ngoài`, 1.6);
}
function restoreBench() { while (benched.length) returnPlayer(benched[0], true); sendOffQ = []; for (const p of allPlayers) p.yellow = 0; }
function kidForPlayer(p) {
  const gk = p.isGK, c = GK_KITS[p.t.idx];
  const k = makeKid({ ch: p.t.idx === 0 && settings.girls[p.idx] ? (p.idx % 2 ? 'k2' : 'k4') : CHARS.team[p.t.idx][p.idx], h: p.look.h, scale: 1 });
  setKidColors(k, { shirt: gk ? c : '#ffffff', shorts: gk ? '#1b2328' : '#ffffff', socks: gk ? c : '#ffffff', trim: '#ffffff' });
  return k;
}
// Dựng lại nhân vật (khi đổi bạn nam ↔ bạn nữ): xóa hình cũ, giải phóng bộ nhớ, tạo hình mới
function rebuildPlayerKid(p) {
  scene.remove(p.kid.root);
  p.kid = kidForPlayer(p);
}
// Gán tên: đội nhà lấy từ ô nhập của con, đội bạn bốc ngẫu nhiên (khớp bạn nam/nữ)
function assignNames(randomizeAway = true) {
  teams[0].players.forEach((p) => { p.name = cleanName(settings.names[p.idx]) || DEFAULT_NAMES[p.idx]; });
  if (randomizeAway) {
    const boys = shuffle(BOY_NAMES);
    for (const p of teams[1].players) p.name = boys.pop();     // (v21) đội bạn: chỉ tên bạn nam
  }
  for (const p of allPlayers) setBackName(p);
}
function setBackName(p) { if (p.name !== p._bn) { p._bn = p.name; kitVer++; } }

// Quả bóng: texture ngũ giác đen trên nền trắng
const ball = {
  x: 0, y: BALL_R, z: 0, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, owner: null,   // w: vận tốc góc (xoáy), rad/s
  kickId: 0, kickTeam: -1, lastKicker: null, passTarget: null, inGoal: 0, blocked: new Set(),
  aim: null, lob: false, curl: 0, fixed: null, scored: false,
  cross: -1, crossSide: 1, dropBy: null,   // (v19c) mã cú đá của quả tạt; cánh tạt; thủ môn vừa thả bóng khỏi tay
};
function buildBall() { ball.mesh = new THREE.Object3D(); scene.add(ball.mesh); ball.shadow = addShadow(0.45); }

// Vòng sáng dưới chân + mũi tên trên đầu cầu thủ con đang điều khiển
const ring = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.52, 32), new THREE.MeshBasicMaterial({ color: '#ffeb3b', transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }));
ring.rotation.x = -Math.PI / 2; ring.renderOrder = 2; scene.add(ring);
const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.32, 10), new THREE.MeshBasicMaterial({ color: '#ffeb3b' }));
arrow.rotation.x = Math.PI; scene.add(arrow);
const landRing = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.6, 28), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
landRing.rotation.x = -Math.PI / 2; landRing.renderOrder = 2; landRing.visible = false; scene.add(landRing);
// (v19c) vòng cam báo chỗ sẽ tạt bóng tới (cột gần / chấm phạt đền / cột xa) khi con có bóng ở cánh gần khung thành
const crossRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.88, 32), new THREE.MeshBasicMaterial({ color: '#ff9800', transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false }));
crossRing.rotation.x = -Math.PI / 2; crossRing.renderOrder = 2; crossRing.visible = false; scene.add(crossRing);
// Điểm ngắm khi sút: vòng vàng dựng đứng trong khung thành đối phương
const aimRing = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.5, 28), new THREE.MeshBasicMaterial({ color: '#ffeb3b', side: THREE.DoubleSide, depthTest: false, transparent: true, opacity: 0.95 }));
aimRing.rotation.y = Math.PI / 2; aimRing.renderOrder = 5; aimRing.visible = false; scene.add(aimRing);
// Đường ngắm: vạch vàng trên mặt sân nối từ bóng tới điểm ngắm
const aimLine = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.14), new THREE.MeshBasicMaterial({ color: '#ffeb3b', transparent: true, opacity: 0.55, depthWrite: false }));
aimLine.rotation.x = -Math.PI / 2; aimLine.renderOrder = 3; aimLine.visible = false; scene.add(aimLine);
// MŨI TÊN CHỌN HƯỚNG ĐÁ khi đội mình đá biên / phạt góc / đá phạt: thân + đầu mũi tên nằm trên mặt sân
// (thân dài 1 m theo trục x, kéo giãn theo khoảng cách), kèm vòng tròn đánh dấu bạn sẽ nhận bóng
const spArrow = new THREE.Group();
{
  const mat = new THREE.MeshBasicMaterial({ color: '#ffeb3b', transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
  const shaft = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.22), mat);
  const hs = new THREE.Shape(); hs.moveTo(0, -0.36); hs.lineTo(0.6, 0); hs.lineTo(0, 0.36); hs.lineTo(0, -0.36);
  const head = new THREE.Mesh(new THREE.ShapeGeometry(hs), mat);
  shaft.renderOrder = head.renderOrder = 4;
  spArrow.add(shaft, head); spArrow.userData = { shaft, head };
  spArrow.visible = false; scene.add(spArrow);
}
const spTarget = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.68, 32), new THREE.MeshBasicMaterial({ color: '#ffeb3b', transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }));
spTarget.rotation.x = -Math.PI / 2; spTarget.renderOrder = 4; spTarget.visible = false; scene.add(spTarget);

/* =====================================================================
   6. VẬT LÝ BÓNG
   ===================================================================== */
// THỦ MÔN CÓ ĐƯỢC DÙNG TAY? Bóng phải ở trong vòng cấm của đội mình và không phải bóng đồng đội cố ý đá về
function gkHands(p) { const b = ball; return !!p.isGK && inPenArea(b.x, b.z, p.team) && b.handBan !== p.team && b.dropBy !== p; }
// Thủ môn bắt bóng: chọn động tác theo độ cao bóng (bay người / bật cao / ôm ngực / cúi hốt bóng sát đất)
function gkCatch(p) {
  const b = ball, kind = p.dive > 0 ? 'dive' : b.y > 1.25 ? 'high' : b.y < 0.5 ? 'low' : 'mid';
  giveBall(p, true);
  if (!demo && p.team === 0) gkHoldStart(p, 'gkh');      // (v19c) thủ môn đội nhà bắt được bóng: con điều khiển (đếm ngược 8 s)
  const s = p.save;
  if (kind === 'high' && s && s.kind === 'high' && gt - s.start < s.dur) return;   // đang bật nhảy đón bóng: giữ nguyên nhịp nhảy
  p.save = { kind, start: gt, dur: kind === 'high' ? 0.5 : kind === 'low' ? 0.45 : 0.35 };   // tính theo giờ mô phỏng
}
// NÉM BÓNG 1 TAY QUA ĐẦU (thủ môn): tay ném đưa lên cao ra sau đầu (0–0,22 s), vung mạnh qua đầu ra trước,
// bóng rời tay ở 0,29 s khi cánh tay vừa qua phương thẳng đứng; tay kia chỉ về phía bạn nhận để giữ thăng bằng.
// Bảng góc này dùng chung cho phần vẽ (tư thế) và phần mô phỏng (vị trí bóng trong tay) → bóng luôn nằm đúng tay ném.
//  aR/eR: góc vai/khuỷu tay ném; aL/eL: tay kia; zR: dang tay ném ra ngoài (rad)
const THROW_REL = 0.29, THROW_DUR = 0.5;
function throwPose(T) {
  const e = (x) => x * x * (3 - 2 * x);                    // chuyển động mềm ở đầu và cuối mỗi pha
  if (T < 0.22) { const w = e(T / 0.22); return { aR: -0.35 - 3.25 * w, eR: -1.48 + 1.0 * w, aL: -0.35 - 1.35 * w, eL: -1.48 + 1.33 * w, zR: 0.3 * w }; }
  if (T < 0.3) { const w = (T - 0.22) / 0.08; return { aR: -3.6 + 0.9 * w, eR: -0.48 + 0.33 * w, aL: -1.7 + 0.3 * w, eL: -0.15, zR: 0.3 }; }
  const w = e(clamp((T - 0.3) / 0.2, 0, 1)); return { aR: -2.7 + 2.2 * w, eR: -0.15, aL: -1.4 + 0.8 * w, eL: -0.15 - 0.3 * w, zR: 0.3 * (1 - w) };
}
// Toạ độ một điểm trên cẳng tay (cách khuỷu t, đơn vị mô hình) trong hệ trục thân người: vai (s·0,215; 1,3; 0),
// cánh tay 0,26; quay khuỷu Rx(e), rồi khớp vai Rz(z)·Rx(a) theo đúng thứ tự Euler XYZ của three.js
function armPoint(a, e, z, s, t, out) {
  const y0 = -0.26 - t * Math.cos(e), z0 = -t * Math.sin(e);
  const x1 = -y0 * Math.sin(z), y1 = y0 * Math.cos(z);
  out.x = s * 0.215 + x1; out.y = 1.3 + y1 * Math.cos(a) - z0 * Math.sin(a); out.z = y1 * Math.sin(a) + z0 * Math.cos(a);
  return out;
}
// Vị trí tâm bóng khi thủ môn đang lấy đà ném (hệ toạ độ sân): bóng nằm trên lòng bàn tay, nối dài theo cẳng tay
const _tp = { x: 0, y: 0, z: 0 }, _tb = { x: 0, y: 0, z: 0 };
function throwBallPos(o, T, out) {
  const P = throwPose(T), ks = o.kid ? o.kid.root.scale.y : KID_S, kb = o.kid ? o.kid.root.scale.x / ks : 1;
  armPoint(P.aR, P.eR, 0.1 + P.zR, 1, 0.235 + BALL_R * 0.8 / ks, _tp);
  const lx = _tp.x * ks * kb, lz = _tp.z * ks * kb, c = Math.cos(o.face), sn = Math.sin(o.face);
  out.x = o.x + lx * c + lz * sn; out.z = o.z - lx * sn + lz * c; out.y = _tp.y * ks + (o.jumpY || 0);
  return out;
}
// Chọn bạn nhận bóng khi thủ môn cầm bóng bằng tay
function gkThrowTarget(p) {
  const opt = bestPassOption(p);
  return opt ? opt.r : (pickPassTarget(p, false) || nearestTeammate(p));
}
function giveBall(p, hands = false) {
  const b = ball, prev = b.owner;
  b.hands = !!(p.isGK && hands); b.handBan = -1;            // ôm bằng tay hay giữ bằng chân; có người chạm bóng → hết cấm
  b.thrId = -1;                                             // (luật ném biên: đã có người chạm bóng)
  if (b.passFrom != null) { if (p.team === b.passFrom) STAT.passOK = (STAT.passOK || 0) + 1; else STAT.passLost = (STAT.passLost || 0) + 1; b.passFrom = null; }
  b.owner = p; b.passTarget = null; b.lastKicker = p; b.kickTeam = p.team; b.inGoal = 0;
  b.aim = null; b.lob = false; b.curl = 0; b.fixed = null; b.power = false; b.dip = false;
  p.protectUntil = gt + (b.hands ? 1e6 : 0.8);   // thủ môn ôm bóng bằng tay thì không ai cướp được
  p.hold = 0; p.think = p.t.ai.think * 0.8; p.throwAt = 0; p.throwTo = null; p.throwFinal = false; p.gkPlan = null;
  input.armed = null;                            // có người giữ bóng rồi: lệnh "1 chạm" con bấm trước đó hết hiệu lực
  if (prev && prev !== p) { prev.noTouchUntil = gt + 0.7; prev.protectUntil = 0; }
  if (!demo && state === 'play') Sound.touch(0.5);
}

/* =====================================================================
   6b. VẬT LÝ BÓNG FUTSAL (v15)
   Quả bóng được mô phỏng theo cơ học thật thay cho mô hình "trọng lực gấp đôi + ma sát đều" trước đây:
   - Trọng lực thật 9,81 m/s² → bóng bổng "treo" trên không lâu hơn, rơi tự nhiên.
   - Sức cản không khí F = ½·ρ·C_D·A·v² (tỉ lệ bình phương vận tốc): cú sút chậm dần trên đường bay.
     Bóng đá có "khủng hoảng lực cản" quanh 12 m/s: C_D tụt từ ~0,45 xuống ~0,2 khi bóng đi nhanh
     (J. E. Goff, "Power and spin in the beautiful game", Physics Today, 7/2010).
   - Lực Magnus khi bóng xoáy F = ½·ρ·C_L·A·v², hướng ω × v: xoáy ngang → bóng đi cong; xoáy lên → bóng cắm xuống;
     xoáy ngược → bóng "treo". C_L tăng theo tỉ số xoáy Sp = r·ω/v, khoảng 0,2–0,3 (Goff & Carré, Eur. J. Phys. 2010).
   - Bóng futsal số 4 (Luật Futsal FIFA, Luật 2): chu vi 62–64 cm, nặng 400–440 g, thả từ 2 m nảy lên 50–65 cm
     → hệ số nảy e = √(h₂/h₁) ≈ 0,50–0,57. Va chạm có ma sát nên cú đập đất làm đổi độ xoáy và tốc độ ngang.
   - Lăn trên cỏ nhân tạo: phép thử lăn bóng của FIFA thả bóng từ dốc cao 1 m (bóng chạm mặt ~3,2 m/s), sân đạt chuẩn
     lăn 4–10 m → gia tốc cản lăn ≈ v²/(2·s) = 0,5–1,3 m/s². Chọn 0,9 m/s² (sân trường, cỏ trung bình).
   Bán kính khí động dùng bán kính thật 10 cm; hình quả bóng vẽ to hơn (BALL_R) cho trẻ dễ nhìn.
   ===================================================================== */
const PHY = { g: GRAVITY, rho: 1.2, m: 0.42, rA: 0.1, e: 0.54, mu: 0.45, roll: 0.9, spinTau: 6 };
const AERO = 0.5 * PHY.rho * Math.PI * PHY.rA * PHY.rA / PHY.m;   // ½·ρ·A/m (1/m) – nhân C·v² ra gia tốc
const I_M = (2 / 3) * BALL_R * BALL_R;                            // mô men quán tính / khối lượng của vỏ cầu rỗng
const dragCd = (v) => (v >= 14 ? 0.2 : v <= 10 ? 0.45 : 0.45 - (v - 10) * 0.0625);
const liftCl = (sp) => Math.min(0.3, 1.1 * sp);

// Gia tốc trọng lực + khí động (dùng chung cho quả bóng thật và quả bóng "bay thử")
const _acc = { x: 0, y: 0, z: 0 };
function airAcc(vx, vy, vz, wx, wy, wz) {
  const a = _acc, v = Math.hypot(vx, vy, vz);
  a.x = 0; a.y = -PHY.g; a.z = 0;
  if (v < 0.05) return a;
  const kd = AERO * dragCd(v) * v;                 // a_cản = −kd · v⃗ (ngược chiều chuyển động)
  a.x -= kd * vx; a.y -= kd * vy; a.z -= kd * vz;
  const w = Math.hypot(wx, wy, wz);
  if (w > 0.5) {
    // Lực Magnus: phương ω⃗ × v⃗, độ lớn ½ρAC_L·v²/m
    const cx = wy * vz - wz * vy, cy = wz * vx - wx * vz, cz = wx * vy - wy * vx, cn = Math.hypot(cx, cy, cz);
    if (cn > 1e-6) { const s = AERO * liftCl(PHY.rA * w / v) * v * v / cn; a.x += cx * s; a.y += cy * s; a.z += cz * s; }
  }
  return a;
}

// Xung lực ma sát tại điểm tiếp xúc với mặt sân (điểm thấp nhất của bóng, r⃗ = (0, −R, 0)).
// Vận tốc điểm tiếp xúc u⃗ = v⃗ + ω⃗ × r⃗; xung cần để hết trượt = u/(1 + R²/I_m) = 0,4·u (vỏ cầu rỗng), bị chặn bởi jMax.
function contactFriction(s, jMax) {
  const R = BALL_R, ux = s.vx + R * s.wz, uz = s.vz - R * s.wx, u = Math.hypot(ux, uz);
  if (u < 1e-4) return 0;
  const jt = Math.min(u / (1 + R * R / I_M), jMax), fx = -ux / u * jt, fz = -uz / u * jt;
  s.vx += fx; s.vz += fz;
  s.wx += (-R * fz) / I_M; s.wz += (R * fx) / I_M;   // Δω⃗ = (r⃗ × J⃗)/I ; r⃗ × f⃗ = (−R·fz, 0, R·fx)
  return u;
}
// Bóng đập xuống sân: bật lên với hệ số nảy e; ma sát (≤ μ × xung pháp tuyến) đổi tốc độ ngang và độ xoáy
function groundBounce(s) {
  const vn = -s.vy;
  contactFriction(s, PHY.mu * (1 + PHY.e) * vn);
  s.vy = PHY.e * vn;
  return vn;
}
// Bóng lăn / trượt trên mặt sân trong 1 bước dt
function groundRoll(s, dt) {
  const R = BALL_R;
  const slip = contactFriction(s, PHY.mu * PHY.g * dt);     // còn trượt → ma sát kéo về lăn đều
  const sp = Math.hypot(s.vx, s.vz);
  const dec = (PHY.roll + AERO * dragCd(sp) * sp * sp) * dt; // cản lăn của cỏ + cản gió
  if (sp <= dec) { s.vx = s.vz = 0; s.wx = s.wz = 0; }
  else {
    const k = (sp - dec) / sp; s.vx *= k; s.vz *= k;
    if (slip < 0.05) { s.wx = s.vz / R; s.wz = -s.vx / R; }    // đang lăn đều: giữ đúng tốc độ quay = v/R
  }
  s.wy *= Math.exp(-4 * dt);                                 // xoáy quanh trục đứng tắt nhanh do cọ mặt cỏ
}
// MỘT BƯỚC MÔ PHỎNG BÓNG TỰ DO (chưa xét người, cột dọc, lưới) – trả về tốc độ đập đất nếu vừa nảy
function ballStep(s, dt) {
  if (s.y > BALL_R + 1e-3 || s.vy > 0.01) {
    const a = airAcc(s.vx, s.vy, s.vz, s.wx, s.wy, s.wz);
    s.vx += a.x * dt; s.vy += a.y * dt; s.vz += a.z * dt;
    const k = Math.exp(-dt / PHY.spinTau); s.wx *= k; s.wy *= k; s.wz *= k;
    s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
    if (s.y < BALL_R) {
      s.y = BALL_R;
      if (s.vy < -0.6) return groundBounce(s);
      s.vy = 0;
    }
    return 0;
  }
  s.y = BALL_R; s.vy = 0;
  groundRoll(s, dt);
  s.x += s.vx * dt; s.z += s.vz * dt;
  return 0;
}

/* ---------- BAY THỬ: chạy trước một quả bóng ảo đúng công thức trên để tìm cách đá trúng đích ----------
   Hệ tọa độ riêng: hướng đá ban đầu là trục +x, trục +z hướng sang PHẢI hướng đá.
   Xoáy theo hệ hướng đá: top > 0 = xoáy lên (bóng cắm xuống), top < 0 = xoáy ngược (bóng treo);
   side > 0 = xoáy quanh trục đứng, bóng cong sang TRÁI hướng đá. */
const _pb = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0 };
function probe(vh, vy, y0, top, side, dGoal, stopAtLand = false, tMax = 5) {
  const s = _pb;
  s.x = 0; s.y = Math.max(BALL_R, y0); s.z = 0; s.vx = vh; s.vy = vy; s.vz = 0;
  s.wx = 0; s.wy = side; s.wz = -top;                  // trục xoáy lên của hướng +x là (0, 0, −1)
  let t = 0, apex = s.y, land = null;
  while (t < tMax) {
    const px = s.x, py = s.y, pz = s.z, air = s.y > BALL_R + 1e-3 || s.vy > 0.01;
    ballStep(s, STEP); t += STEP;
    if (s.y > apex) apex = s.y;
    if (!land && air && s.y <= BALL_R + 1e-6) {
      land = { x: s.x, z: s.z, t };
      if (stopAtLand) return { reach: false, t, y: s.y, lat: s.z, apex, land, v: Math.hypot(s.vx, s.vz) };
    }
    if (s.x >= dGoal) {
      const f = (dGoal - px) / ((s.x - px) || 1);
      return { reach: true, t: t - STEP * (1 - f), y: py + (s.y - py) * f, lat: pz + (s.z - pz) * f, apex, land, v: Math.hypot(s.vx, s.vy, s.vz) };
    }
    if (!air && s.vx * s.vx + s.vz * s.vz < 0.01) break;
  }
  return { reach: false, t, y: s.y, lat: s.z, apex, land, v: 0 };
}
// Góc nâng để bóng (tốc độ v, xoáy top/side) đi ngang được quãng d ở đúng độ cao yWant (dò nhị phân 22 lần)
function solveElev(v, y0, d, yWant, top, side) {
  let lo = -0.3, hi = 0.8, th = 0, r = null;
  for (let i = 0; i < 22; i++) {
    th = (lo + hi) / 2;
    r = probe(v * Math.cos(th), v * Math.sin(th), y0, top, side, d);
    // Chạm đất trước khi tới đích hoặc không tới được → coi như "quá thấp", phải nâng góc
    const y = r.reach && (!r.land || r.land.x >= d - 0.05) ? r.y : -1;
    if (y < yWant) lo = th; else hi = th;
  }
  return { th, r };
}
// Bóng bổng rơi đúng quãng d với đỉnh cao h: chỉnh vận tốc đứng theo độ cao đỉnh, vận tốc ngang theo điểm rơi
function solveLob(d, h, y0, top) {
  let vy = Math.sqrt(2 * PHY.g * Math.max(0.3, h - y0)), vh = d / (2 * vy / PHY.g + 0.05), r = null;
  for (let it = 0; it < 7; it++) {
    r = probe(vh, vy, y0, top, 0, 1e9, true);
    if (!r.land) break;
    vy *= Math.sqrt(Math.max(0.2, h - y0) / Math.max(0.05, r.apex - y0));
    vh *= d / Math.max(0.3, r.land.x);
  }
  return { vh, vy, T: r && r.land ? r.land.t : 1.5 };
}
// Chuyền sệt: bóng lăn từ v0 – trả về thời gian và tốc độ khi lăn tới quãng d (hoặc dừng trước đó)
function rollTo(v0, d) {
  const s = _pb; s.x = 0; s.y = BALL_R; s.z = 0; s.vx = v0; s.vy = 0; s.vz = 0; s.wx = 0; s.wy = 0; s.wz = -v0 / BALL_R;
  let t = 0;
  while (t < 8) {
    const px = s.x; ballStep(s, STEP); t += STEP;
    if (s.x >= d) { const f = (d - px) / ((s.x - px) || 1); return { t: t - STEP * (1 - f), v: s.vx, reach: true }; }
    if (s.vx < 0.02) break;
  }
  return { t, v: 0, reach: false, stop: s.x };
}
// Lực chuyền sệt để bóng tới quãng d còn tốc độ vArr (dò nhị phân)
function rollSpeedFor(d, vArr) {
  let lo = Math.max(0.5, vArr), hi = 30;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2, r = rollTo(mid, d);
    if (!r.reach || r.v < vArr) lo = mid; else hi = mid;
  }
  return hi;
}

/* ---------- CÁC KIỂU ĐÁ (mức cao): tính sẵn lực, góc, độ xoáy rồi gọi kick() ---------- */
// CHUYỀN SỆT tới điểm (tx, tz), bóng tới nơi còn vArr m/s. Trả về thời gian bóng lăn tới.
function passTo(p, tx, tz, vArr, receiver = null, opt = {}) {
  const b = ball, d = Math.hypot(tx - b.x, tz - b.z);
  const v0 = clamp(rollSpeedFor(d, vArr), 3, 24);
  kick(p, tx, tz, v0, 0, receiver, Object.assign({}, opt, { spin: 'roll' }));
  return rollTo(v0, d).t;
}
// Chuyền sệt đón đầu người đang chạy: đoán thời gian bóng tới → điểm đón → lặp lại 1 lần cho khớp
function leadPassTarget(p, r, vArr, frac = 0.6) {
  const b = ball;
  let tx = r.x, tz = r.z;
  for (let k = 0; k < 2; k++) {
    const d = Math.hypot(tx - b.x, tz - b.z), t = rollTo(clamp(rollSpeedFor(d, vArr), 3, 24), d).t;
    let lx = r.vx * t * frac, lz = r.vz * t * frac; const ln = Math.hypot(lx, lz);
    if (ln > 1.5) { lx *= 1.5 / ln; lz *= 1.5 / ln; }        // đón đầu tối đa 1,5 m: bạn sắp dừng ở chỗ chạy chỗ thì không chuyền vượt
    tx = r.x + lx; tz = r.z + lz;
  }
  return { tx: clamp(tx, -HL + 0.4, HL - 0.4), tz: clamp(tz, -HW + 0.4, HW - 0.4) };
}
function leadPass(p, r, vArr, frac = 0.6) {
  const { tx, tz } = leadPassTarget(p, r, vArr, frac);
  return passTo(p, tx, tz, vArr, r);
}
// Độ cao đỉnh quả bổng theo quãng chuyền: đủ qua đầu đối thủ (≥ 2,3 m), chuyền càng xa càng bổng
const lobApex = (d) => clamp(1.6 + d * 0.13, 2.3, 4.6);
// CHUYỀN BỔNG đón đầu người đang chạy
function lobLead(p, r, frac = 0.6, flat = 1) {
  const b = ball;
  let tx = r.x, tz = r.z;
  for (let k = 0; k < 2; k++) {
    const d = Math.hypot(tx - b.x, tz - b.z), T = solveLob(d, lobApex(d) * flat, b.y, -22).T;
    tx = r.x + r.vx * T * frac; tz = r.z + r.vz * T * frac;
  }
  return lobTo(p, clamp(tx, -HL + 0.5, HL - 0.5), clamp(tz, -HW + 0.5, HW - 0.5), r, flat);
}
// SÚT tới điểm (tx, tz) – thường là trên vạch cầu môn – ở độ cao yWant, tốc độ v; opt.top / opt.side: độ xoáy.
// Bóng xoáy ngang thì chỉnh hướng đá ban đầu lệch ngược chiều cong để bóng cong về đúng điểm ngắm.
function shootAt(p, tx, tz, v, yWant, opt = {}) {
  const b = ball, top = opt.top || 0, side = opt.side || 0;
  const dx = tx - b.x, dz = tz - b.z, d0 = Math.hypot(dx, dz) || 1;
  let ux = dx / d0, uz = dz / d0, d = d0, sol = solveElev(v, b.y, d, yWant, top, side);
  if (side) [ux, uz, d, sol] = curlAim(dx / d0, dz / d0, d0, sol, (dd) => solveElev(v, b.y, dd, yWant, top, side));
  const vh = v * Math.cos(sol.th), vy = v * Math.sin(sol.th);
  kick(p, b.x + ux * 10, b.z + uz * 10, vh, vy, opt.receiver || null, Object.assign({}, opt, { spin: { top, side } }));
}
// Bóng xoáy ngang: đá chếch một góc δ ngược chiều cong. Điểm đích nằm ở tọa độ (d0·cosδ, d0·sinδ) theo hướng đá mới,
// nên cần độ lệch khi bay tới quãng d0·cosδ đúng bằng d0·sinδ → tanδ = lat(d)/d, lặp 2 lần cho khớp.
// (ox, oz): hướng thẳng tới đích; solve(d): giải đường bay cho quãng d, trả về {th, r} với r.lat = độ lệch ngang
function curlAim(ox, oz, d0, sol, solve) {
  let ux = ox, uz = oz, d = d0;
  for (let k = 0; k < 2; k++) {
    const del = Math.atan2(sol.r.lat, d), c = Math.cos(del), s = Math.sin(del);   // lệch phải (lat > 0) → đá chếch sang trái
    ux = ox * c + oz * s; uz = oz * c - ox * s; d = d0 * c;
    sol = solve(d);
  }
  return [ux, uz, d, sol];
}

// SÚT PHẠT VÒNG QUA HÀNG RÀO (đá phạt gần khung thành, hàng rào cách bóng 5 m):
//  bóng vừa xoáy lên (cắm xuống) vừa xoáy ngang (cong về góc ngắm). Tìm bằng "bay thử":
//  chọn góc nâng để bóng đi 5 m ở độ cao 2,05 m (qua đầu hàng rào đang bật nhảy); nếu tới vạch cầu môn vẫn còn cao
//  quá 1,75 m (vượt xà) thì tăng độ xoáy lên và giảm tốc độ rồi thử lại. Lực giữ nút (c) quyết định tốc độ 13–16,5 m/s.
function dipShot(p, tz, c) {
  const b = ball, gx = p.t.dir * HL;
  const dx = gx - b.x, dz = tz - b.z, d0 = Math.hypot(dx, dz) || 1, ox = dx / d0, oz = dz / d0;
  // Cong về phía điểm ngắm so với giữa khung thành: ngắm lệch về bên nào thì xoáy cong về bên đó
  // (bên trái của hướng (x, z) là (z, −x); cross < 0: điểm ngắm nằm bên trái đường bóng → giữa khung thành)
  const mid = { x: gx - b.x, z: -b.z }, cross = mid.x * oz - mid.z * ox;
  const side = (cross <= 0 ? 1 : -1) * rand(20, 30);           // side > 0: cong sang trái
  let v = 13 + 3.5 * c, top = 28, sol = null;
  for (let k = 0; k < 5; k++) {
    sol = solveElev(v, b.y, WALL_D, 2.05, top, side);
    const r = probe(v * Math.cos(sol.th), v * Math.sin(sol.th), b.y, top, side, d0);
    if (!r.reach || r.y <= 1.75) break;
    top += 12; v *= 0.96;
  }
  const solve = (dd) => {
    const s5 = solveElev(v, b.y, WALL_D, 2.05, top, side);
    return { th: s5.th, r: probe(v * Math.cos(s5.th), v * Math.sin(s5.th), b.y, top, side, dd) };
  };
  let ux = ox, uz = oz;
  [ux, uz, , sol] = curlAim(ox, oz, d0, solve(d0), solve);
  kick(p, b.x + ux * 10, b.z + uz * 10, v * Math.cos(sol.th), v * Math.sin(sol.th), null, { power: c > 0.9, dip: true, spin: { top, side } });
}

// Đá bóng (mức thấp): hướng tới điểm (tx, tz), tốc độ ngang speed (m/s), tốc độ đứng lift (m/s), độ xoáy opt.spin
function kick(p, tx, tz, speed, lift, receiver = null, opt = {}) {
  const b = ball; STAT.lastEv = 'kick' + (receiver ? 'P' : 'S');
  const spType = p.setUntil > gt ? p.setType : '';   // cú đá này là quả bóng chết (đá biên, đá phạt, phạt đền...)?
  input.armed = null;
  let dx = tx - b.x, dz = tz - b.z;
  const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d;
  b.owner = null; b.vx = dx * speed; b.vz = dz * speed; b.vy = lift;
  if (b.y < BALL_R) b.y = BALL_R;
  // Độ xoáy: 'roll' = lăn đều theo hướng đá (chuyền sệt, không bị trượt mất tốc độ); {top, side} = xoáy lên / ngược
  // và xoáy ngang theo hệ hướng đá (trục xoáy lên của hướng (dx, dz) là (dz, 0, −dx)); không ghi = không xoáy
  const sp = opt.spin;
  if (sp === 'roll') { b.wx = b.vz / BALL_R; b.wy = 0; b.wz = -b.vx / BALL_R; }
  else if (sp) { b.wx = (sp.top || 0) * dz; b.wy = sp.side || 0; b.wz = -(sp.top || 0) * dx; }
  else { b.wx = b.wy = b.wz = 0; }
  b.kickId++; b.kickTeam = p.team; b.lastKicker = p; b.passTarget = receiver; b.kickX = b.x; b.kickAt = gt;
  if (receiver) { STAT.passA = (STAT.passA || 0) + 1; b.passFrom = p.team; } else b.passFrom = null;   // thống kê chuyền bóng
  // Luật chuyền về: bóng do cầu thủ (không phải thủ môn) cố ý ĐÁ – kể cả đá biên – thì thủ môn cùng đội không được bắt
  // bằng tay cho tới khi có người khác chạm bóng. Đánh đầu, đỡ ngực chuyền về thì vẫn được bắt.
  b.handBan = opt.head || p.isGK ? -1 : p.team;
  b.aim = opt.aim || null; b.lob = !!opt.lob; b.curl = (sp && sp.side) || 0; b.fixed = null; b.power = !!opt.power; b.dip = !!opt.dip; b.kickZ = b.z;
  b.head = !!opt.head;
  b.safeUntil = p.isGK && !pso ? gt + 0.7 : 0;      // bóng thủ môn vừa phát ra: đối thủ chưa được chặn ngay
  b.blocked.clear(); b.blocked.add(p);
  p.noTouchUntil = gt + 0.3; p.kickT = 0.28; p.hold = 0; p.protectUntil = 0; p.setUntil = 0;
  // Động tác (mocap): đánh đầu / chuyền (bóng đi vừa phải tới đồng đội, bóng bổng) / sút; cứ 4 cú thì 1 cú bằng chân trái
  p.kickT0 = gt; p.kickK = opt.head ? KK.head : (receiver && speed < 15) || opt.lob ? KK.pass : KK.shot; p.kickM = b.kickId % 4 === 3 ? 1 : 0;
  p.kickW = 0.6;                            // lực chuyền (0..1) cho động tác chân; con chuyền thì ghi lại theo thời gian giữ nút
  p.face = Math.atan2(dx, dz);
  if (!demo) { if (opt.hand) Sound.touch(0.35); else Sound.kick(clamp(speed / 24, 0.2, 1)); }
  if (spType === 'in') b.thrId = b.kickId;   // (v19d) luật đá biên (Futsal Luật 15, VFF 7 người Luật 15): không ghi bàn trực tiếp
  if (spType) onSetKick(p, spType);
}

// BÓNG BỔNG rơi đúng điểm (tx, tz): đỉnh cao theo quãng chuyền (lobApex), bóng xoáy ngược nhẹ như cú bổng bằng
// lòng bàn chân (bóng "treo", rơi xuống ít nảy). Vận tốc tìm bằng bay thử (solveLob). Trả về thời gian bay.
function lobTo(p, tx, tz, receiver, flat = 1) {
  const b = ball, d = Math.hypot(tx - b.x, tz - b.z), top = -22;
  const s = solveLob(d, lobApex(d) * flat, b.y, top);
  kick(p, tx, tz, s.vh, s.vy, receiver, { aim: { x: tx, z: tz }, lob: true, spin: { top, side: 0 } });
  return s.T;
}

// Bóng ra ngoài sân: ghi nhận loại bóng chết, để bóng lăn thêm 0,7 s rồi mới đặt lại
function ballOut(type, x, z, team) {
  if (state !== 'play') return;
  if (pso) { if (pso.kicker) { const lk = ball.lastKicker; psoResult(false, lk && lk.isGK && lk.team !== pso.kicker.team ? 'save' : 'miss'); } return; }   // (v21) luân lưu: bóng ra ngoài = hết lượt
  state = 'out'; stateT = 0.7; pending = { type, x, z, team };
  input.charging = false; input.pCharging = null;
  if (!demo) Sound.whistle(1);
}
// Bóng qua đường biên ngang (ngoài khung thành): đội phòng ngự chạm cuối → phạt góc, ngược lại → phát bóng
function endLineOut(s, lastTeam) {
  if (!demo && Math.abs(ball.z) < GOAL_HW + 2.6 && ball.kickTeam === 0 && teams[0].dir === s) Sound.miss();          // sút sát cột ra ngoài
  const defTeam = teams[0].dir === -s ? 0 : 1;          // đội có khung thành nhà ở phía s (đội tấn công ngược chiều s)
  if (lastTeam === defTeam) ballOut('corner', s * (HL - 0.2), (ball.z >= 0 ? 1 : -1) * (HW - 0.2), 1 - defTeam);
  else ballOut('gk', s * (HL - 3), 0, defTeam);
}

// LƯỚI MỀM (v19b, v19d mềm hơn 10 lần): lò xo có giảm chấn theo độ lún p (m) vào lưới, v = vận tốc lún (m/s, dương = đang
// lún sâu thêm). v19d: độ cứng NET_K giảm 10 lần (680 → 68) → ω = √NET_K ≈ 8,2 rad/s; giữ hệ số tắt dần ζ = NET_C/(2ω) ≈ 0,8
// như cũ nên bóng vẫn gần như không dội ngược, nhưng lún sâu gấp ~3,2 lần và lâu hơn: 12 m/s ~0,6 m, 20 m/s ~1 m (tối đa
// 1,3 m – còn cách lưới quây phía sau khung thành 0,5 m); lưới bên, lưới nóc tối đa 0,7 m.
// Tính lại cả bước mô phỏng từ độ lún TRƯỚC bước (p0) – bỏ phần dời bóng tự do của ballStep theo hướng vuông góc tấm lưới –
// chia 6 bước nhỏ để lò xo cứng vẫn ổn định. Trả về p < 0 nếu bóng đã rời lưới trong bước này.
const NET_K = 68, NET_C = 13.4, NET_MAX_B = 1.3, NET_MAX_S = 0.7;
function netSoft(p, v, dt, pmax) {
  const n = 6, h = dt / n;
  for (let i = 0; i < n; i++) {
    if (p <= 0 && v <= 0) break;                        // đã rời lưới
    if (p > 0) v -= (NET_K * p + NET_C * v) * h;
    p += v * h;
  }
  if (p > pmax) { p = pmax; if (v > 0) v = 0; }
  return { p, v };
}
// Bước mô phỏng có chạm lưới: p0 = độ lún trước bước (âm = bước trước chưa chạm), p1 = độ lún sau ballStep, v = vận tốc lún
function netStepIn(p0, p1, v, dt, pmax) {
  if (p0 > 0) return netSoft(p0, v, dt, pmax);
  const f = clamp(-p0 / Math.max(1e-6, p1 - p0), 0, 1);     // phần bước trước lúc chạm lưới
  return netSoft(0, v, dt * (1 - f), pmax);
}
/* (v31) BÓNG VA VÀO NGƯỜI: mỗi người là 8 khối tròn dài bọc theo khung xương đang hiện (thân, đầu, 2 đùi, 2 cẳng chân, 2 bàn chân).
   Bóng tự do chạm khối nào thì bật lại theo đúng hướng bề mặt khối đó, mất một phần tốc độ → không còn xuyên qua người.
   Vì sao lấy khung xương đang hiện mà không lấy 1 hình trụ quanh chỗ đứng: lúc chạy, hai chân dang xa tới 0,4 m, lấy hình trụ thì
   bóng vẫn xuyên qua cẳng chân mà người xem nhìn thấy.
   Tính theo toạ độ khung xương của khung hình trước (trễ 1/60 giây, lệch tối đa khoảng 10 cm khi chạy nhanh) cộng quãng người đã đi. */
const KHOI = [[1, 5, 0.105], [5, 6, 0.10], [15, 16, 0.062], [16, 17, 0.050], [17, 18, 0.045], [19, 20, 0.062], [20, 21, 0.050], [21, 22, 0.045]];   // [khớp đầu, khớp cuối, bán kính (m)]
const VR = 0.115;                                   // bán kính quả bóng nhìn thấy (m); BALL_R lớn hơn để dễ điều khiển
const _kA = new THREE.Vector3(), _kB = new THREE.Vector3(), _vp = { x: 0, y: 0, z: 0 };
// điểm gần nhất trên đoạn A–B tới điểm (x, y, z) → ghi vào _vp, trả về khoảng cách
function ganDoan(x, y, z) {
  const ax = _kA.x, ay = _kA.y, az = _kA.z, bx = _kB.x - ax, by = _kB.y - ay, bz = _kB.z - az, L = bx * bx + by * by + bz * bz;
  const t = L > 1e-9 ? clamp(((x - ax) * bx + (y - ay) * by + (z - az) * bz) / L, 0, 1) : 0;
  _vp.x = ax + bx * t; _vp.y = ay + by * t; _vp.z = az + bz * t; return Math.hypot(x - _vp.x, y - _vp.y, z - _vp.z);
}
function chanNguoi(px, py, pz) {
  const b = ball; if (b.inGoal || state !== 'play') return null;
  const q = Math.hypot(b.x - px, b.y - py, b.z - pz), n = Math.max(1, Math.ceil(q / 0.06)), lech = VR - BALL_R;   // chia đường bóng thành các đoạn ≤ 6 cm để bóng nhanh không nhảy qua người
  for (const p of allPlayers) {
    if (p === b.lastKicker && gt - (b.kickAt || 0) < 0.35) continue;
    if (Math.hypot(p.x - b.x, p.z - b.z) > 1.25 + q || !p.kid || p.offT > 0) continue;
    const k = p.kid, R = k.root; R.updateMatrixWorld(true); const ox = p.x - R.position.x, oz = p.z - R.position.z;
    if (Math.hypot(ox, oz) > 0.6) continue;                                   // vừa bị dời chỗ, khung xương chưa theo kịp
    for (const [i, j, r] of KHOI) {
      _kA.setFromMatrixPosition(k.bones[i].matrixWorld); _kB.setFromMatrixPosition(k.bones[j].matrixWorld); _kA.x += ox; _kA.z += oz; _kB.x += ox; _kB.z += oz;
      for (let m = 1; m <= n; m++) {
        const f = m / n, x = px + (b.x - px) * f, y = py + (b.y - py) * f + lech, z = pz + (b.z - pz) * f, d = ganDoan(x, y, z);
        if (d >= r + VR || d < 1e-5) continue;
        let nx = (x - _vp.x) / d, ny = (y - _vp.y) / d, nz = (z - _vp.z) / d;
        const vx = b.vx - p.vx, vz = b.vz - p.vz, vn = vx * nx + b.vy * ny + vz * nz;
        if (vn >= 0) {                                                        // bóng đang rời ra (vừa bị giành từ chân nhau): chỉ đẩy ra khỏi chân, giữ nguyên vận tốc
          if (m === n && d < r + VR - 0.03) { const h = Math.hypot(nx, nz) || 1, g = Math.min(0.16, r + VR - d); b.x += nx / h * g; b.z += nz / h * g; }
          continue;
        }
        const e = 1.38;                                                       // nảy lại 38 % theo phương vuông góc bề mặt (da, vải, cơ mềm)
        b.vx = (b.vx - e * vn * nx) * 0.9; b.vy = (b.vy - e * vn * ny) * 0.9; b.vz = (b.vz - e * vn * nz) * 0.9;
        const g = r + VR + 0.004; b.x = _vp.x + nx * g; b.z = _vp.z + nz * g; b.y = Math.max(BALL_R, _vp.y + ny * g - lech);
        return { p, manh: -vn };
      }
    }
  }
  return null;
}
// Bóng đập vào người = người đó chạm bóng (tính ai chạm cuối khi bóng ra ngoài, huỷ đường chuyền đang đi)
function vaNguoi(h) {
  const b = ball, p = h.p; STAT.va = (STAT.va || 0) + 1; STAT.lastEv = 'va';
  if (!(b.goc && b.vaId === b.kickId)) b.goc = { k: b.lastKicker, at: b.kickAt || gt };        // người sút ban đầu: bóng đập người rồi vào lưới vẫn là bàn của bạn ấy
  b.kickId++; b.vaId = b.kickId; b.kickTeam = p.team; b.lastKicker = p; b.kickAt = gt - 0.2; b.handBan = -1; b.passTarget = null; b.aim = null; b.lob = false; b.power = false; b.dip = false; b.curl = 0; b.safeUntil = 0;
  b.wx = b.vz / BALL_R * 0.5; b.wy = 0; b.wz = -b.vx / BALL_R * 0.5; b.blocked.add(p); p.noTouchUntil = Math.max(p.noTouchUntil || 0, gt + 0.15);
  if (!demo) Sound.touch(clamp(h.manh / 14, 0.25, 0.9));
}
function updateBall(dt) {
  const b = ball;
  if (state === 'setpiece') { b.vx = b.vy = b.vz = 0; return; }
  if (b.owner) {
    const o = b.owner, fx = Math.sin(o.face), fz = Math.cos(o.face);
    if (o.setUntil > gt && b.fixed && !(o.isGK && b.hands)) {   // chờ đá biên / phạt góc / đá phạt: bóng nằm yên tại chỗ
      // (thủ môn phát bóng thì cầm bóng trên tay rồi ném – luật futsal)
      b.x = b.fixed.x; b.z = b.fixed.z; b.y = BALL_R; b.vx = b.vy = b.vz = 0; return;
    }
    if (o.isGK && b.hands) {
      let f = 0.26, y = 0.85, sx = 0, sz = 0;                      // mặc định: ôm bóng trước ngực
      const sv = o.save && gt - o.save.start < o.save.dur ? o.save : null;
      let thrw = -1;
      if (o.throwStart && gt - o.throwStart >= 0 && gt - o.throwStart < THROW_REL) {   // lấy đà ném: bóng chuyển dần từ
        thrw = clamp((gt - o.throwStart) / 0.1, 0, 1);                                  // ôm ngực sang lòng bàn tay ném (0,1 s)
        throwBallPos(o, gt - o.throwStart, _tb);
      } else if (o.dive > 0 || o.down > 0 || (sv && sv.kind === 'dive')) {
        const reach = o.dive > 0 ? clamp((0.55 - o.dive) / 0.4, 0, 1) : 1;   // tay duỗi về phía bóng khi bay người
        sz = (o.diveSide || 1) * 1.05 * reach; f = 0.1; y = 0.32 + (o.diveY || 0);
      } else if (sv && sv.kind === 'high') { f = 0.27; y = 1.32 + o.jumpY; }   // 2 tay duỗi thẳng trên đầu (≈ 1,32 m + bật nhảy)
      else if (sv && sv.kind === 'low') { f = 0.42; y = 0.28; }
      if (thrw >= 0) {               // bóng đi đúng theo tay ném (tay vung nhanh, không làm trễ)
        const hx = o.x + fx * 0.26, hz = o.z + fz * 0.26;
        b.x = hx + (_tb.x - hx) * thrw; b.z = hz + (_tb.z - hz) * thrw; b.y = 0.85 + (_tb.y - 0.85) * thrw;
      } else {
        const k = Math.min(1, dt * 25);
        b.x += (o.x + fx * f + sx - b.x) * k; b.z += (o.z + fz * f + sz - b.z) * k; b.y += (y - b.y) * k;
      }
      b.wx = b.wy = b.wz = 0;
    }
    else {
      if (o.trick && o.trick.hold) {
        // ĐANG LỪA BÓNG: bóng đi theo đường của động tác (tính trong trickStep) – không có nhịp chạm, không tuột bóng
        const k = Math.min(1, dt * 30);
        b.x += (o.x + o.trick.ox - b.x) * k; b.z += (o.z + o.trick.oz - b.z) * k; b.y = BALL_R;
        b.cdOwner = o; b.cdStep = Math.floor(o.phase / Math.PI); b.cdx = Math.sin(o.face); b.cdz = Math.cos(o.face);
      } else {
        // (thủ môn giữ bóng bằng chân – ngoài vòng cấm, bóng chuyền về – cũng rê như cầu thủ thường)
        // RÊ BÓNG THEO NHỊP CHẠM: mỗi bước chân chạm bóng một lần, đẩy bóng theo hướng người đang chạy; giữa hai lần chạm
        // bóng lăn thẳng theo hướng cũ. Chạy càng nhanh (nhất là khi tăng tốc) bóng càng đi xa chân → đối thủ dễ thò chân cướp.
        // Xoay người gấp khi đang chạy nhanh mà bóng chưa kịp đổi hướng → bóng tuột khỏi chân, phải chạy theo nhặt lại.
        // Mức độ "thật" C: cầu thủ con lấy theo mức trận (Dễ = 0: bóng dính chân như cũ), cầu thủ máy lấy aiCarry.
        const F = feel(), human = !demo && o === controlled, C = human ? F.carry : F.aiCarry;
        const spd = Math.hypot(o.vx, o.vz), run = clamp(spd / 6, 0, 1);
        const touch = Math.floor(o.phase / Math.PI);
        // Chạy chậm (< 3,2 m/s) thì bóng luôn trong tầm kiểm soát: hướng bóng bám theo hướng người liên tục
        if (C === 0 || spd < 3.2 || b.cdOwner !== o || b.cdStep !== touch || human && input.charging) { b.cdOwner = o; b.cdStep = touch; b.cdx = fx; b.cdz = fz; }
        const cosTurn = Math.cos((129 - 39 * C) * Math.PI / 180);       // C = 1: lệch quá 90° là tuột; C = 0,6: quá 105°
        if (C > 0 && state === 'play' && spd > 5.6 - 0.6 * C && b.cdx * fx + b.cdz * fz < cosTurn && !(human && input.charging)) {
          const v = spd * 1.05;
          b.owner = null; b.vx = b.cdx * v; b.vz = b.cdz * v; b.vy = 0; b.wx = b.vz / BALL_R; b.wy = 0; b.wz = -b.vx / BALL_R;
          b.kickId++; b.kickTeam = o.team; b.lastKicker = o; b.passTarget = o; b.aim = null; b.lob = false;
          b.blocked.clear(); o.noTouchUntil = gt + 0.22; STAT.loose = (STAT.loose || 0) + 1;
          if (human) Sound.touch(0.25);
          return;
        }
        const sprint = human ? input.sprint : spd > 5.6;
        const lead = 0.36 + run * (0.12 + 0.2 * Math.abs(Math.sin(o.phase)))
          + C * run * (sprint ? 0.8 : 0.25) * Math.abs(Math.sin(o.phase * 0.5));
        const k = Math.min(1, dt * (18 - 8 * C * run));
        b.x += (o.x + b.cdx * lead - b.x) * k; b.z += (o.z + b.cdz * lead - b.z) * k; b.y = BALL_R;
      }
    }
    b.vx = o.vx; b.vz = o.vz; b.vy = 0;
    if (!b.hands) { b.wx = b.vz / BALL_R; b.wy = 0; b.wz = -b.vx / BALL_R; }   // lăn theo chân người rê bóng
    if (state === 'play' && !b.hands) {
      if (Math.abs(b.z) > HW + BALL_R) {         // rê bóng ra ngoài biên dọc → đội kia đá biên
        b.owner = null; o.noTouchUntil = gt + 0.6;
        ballOut('in', clamp(b.x, -HL + 0.6, HL - 0.6), Math.sign(b.z) * HW, 1 - o.team); return;
      }
      if (Math.abs(b.x) > HL + BALL_R) {
        const s = Math.sign(b.x);
        b.owner = null; o.noTouchUntil = gt + 0.6; b.kickTeam = o.team; b.lastKicker = o; b.thrId = -1;
        if (Math.abs(b.z) < GOAL_HW - BALL_R) { b.vx = s * Math.max(2.5, Math.abs(o.vx)); b.inGoal = s; STAT.drib++; }   // rê bóng vào lưới
        else { endLineOut(s, o.team); return; }
      }
    }
    if (b.owner) return;
  }
  // Bóng tự do: trọng lực, sức cản không khí, lực Magnus, nảy / lăn có ma sát (xem phần 6b)
  const px = b.x, pz0 = b.z, py0 = b.y;
  const hit = ballStep(b, dt);
  if (hit > 5 && !demo) Sound.touch(0.25);
  const va = Math.hypot(b.vx, b.vz) > 2.5 ? chanNguoi(px, py0, pz0) : null; if (va) vaNguoi(va);
  const s = b.x >= 0 ? 1 : -1, ax = s * b.x;
  // Vừa lăn qua vạch cầu môn ở bước này?
  if (Math.abs(px) <= HL && ax > HL && b.inGoal !== s) {
    // Luật: đá biên (Futsal Luật 15; VFF 7 người Luật 15) / ném biên / thủ môn ném bóng đi thẳng vào khung thành, chưa ai
    // chạm bóng → không tính bàn, xử lý như bóng ra ngoài đường biên ngang (vào khung thành đội bạn: đội bạn phát bóng;
    // vào khung thành nhà: đội bạn phạt góc). (v19d) Bóng vẫn bay vào lưới, lưới vẫn phồng – trước đây trong 0,7 s chờ
    // còi bóng bay xuyên qua lưới vì không bật vật lý lưới
    if (Math.abs(b.z) < GOAL_HW && b.y < GOAL_H) {
      b.inGoal = s;
      if (b.thrId >= 0 && b.thrId === b.kickId) { b.scored = true; endLineOut(s, b.kickTeam); }   // scored: chặn tính bàn
    } else endLineOut(s, b.kickTeam);
  }
  if (b.inGoal === s) {
    if (ax > HL + BALL_R && !b.scored) { b.scored = true; if (state === 'play') onGoal(s); }
    // LƯỚI MỀM: chạm lưới thì lưới căng ra như lò xo có giảm chấn – bóng lún vào lưới (càng sút mạnh lún càng sâu, tới 1,3 m),
    // mất đà rồi rơi xuống, gần như không dội ngược ra (trước đây bóng dừng khựng ở lưới sau)
    const NB = HL + GOAL_D - BALL_R, pb = ax - NB;
    if (pb > 0) {
      const r = netStepIn(s * px - NB, pb, b.vx * s, dt, NET_MAX_B);
      b.x = s * (NB + r.p); b.vx = s * r.v;
      b.vz *= Math.exp(-5 * dt); b.vy *= Math.exp(-2 * dt); b.wx *= 0.9; b.wy *= 0.9; b.wz *= 0.9;    // lưới ôm bóng: mất đà ngang, mất xoáy
    }
    if (ax > HL) {
      const NS = GOAL_HW - BALL_R, pz = Math.abs(b.z) - NS;
      if (pz > 0) { const sz = Math.sign(b.z), r = netStepIn(sz * pz0 - NS, pz, b.vz * sz, dt, NET_MAX_S); b.z = sz * (NS + r.p); b.vz = sz * r.v; b.vx *= Math.exp(-3 * dt); }
      const NT = GOAL_H - BALL_R, py = b.y - NT;
      if (py > 0) { const r = netStepIn(py0 - NT, py, b.vy, dt, NET_MAX_S); b.y = NT + r.p; b.vy = r.v; }
    }
  } else {
    // Bóng chệch cột đập vào LƯỚI BÊN từ phía ngoài, hoặc bổng qua xà rơi lên NÓC LƯỚI: lưới mềm đỡ lại (không xuyên qua lưới).
    // Chỉ tính là "từ ngoài vào" khi bước trước bóng còn ở ngoài tấm lưới (hoặc đang tì vào lưới từ ngoài: b.nTop / b.nSide)
    if (ax > HL && ax < HL + GOAL_D + BALL_R) {
      const az = Math.abs(b.z), sz = Math.sign(b.z) || 1;
      const OT = GOAL_H + BALL_R, OS = GOAL_HW + BALL_R;
      if (az < GOAL_HW && b.y < OT && (b.nTop || py0 >= OT - 0.02)) {
        const r = netStepIn(OT - py0, OT - b.y, -b.vy, dt, NET_MAX_S); b.y = OT - r.p; b.vy = -r.v; b.vx *= Math.exp(-3 * dt); b.vz *= Math.exp(-3 * dt);
        b.nTop = r.p > 0;
      } else b.nTop = false;
      if (b.y < GOAL_H && az < OS && (b.nSide || Math.abs(pz0) >= OS - 0.02)) {
        const r = netStepIn(OS - Math.abs(pz0), OS - az, -sz * b.vz, dt, NET_MAX_S); b.z = sz * (OS - r.p); b.vz = -sz * r.v; b.vx *= Math.exp(-3 * dt);
        b.nSide = r.p > 0;
      } else b.nSide = false;
    } else b.nTop = b.nSide = false;
    // Qua biên dọc → đá biên cho đội không chạm bóng cuối
    if (state === 'play' && Math.abs(b.z) > HW + BALL_R) ballOut('in', clamp(b.x, -HL + 0.6, HL - 0.6), Math.sign(b.z) * HW, 1 - b.kickTeam);
    // Lưới quây ngoài cùng: bóng dội lại
    if (Math.abs(b.z) > FZ - BALL_R) { b.z = Math.sign(b.z) * (FZ - BALL_R); b.vz = -b.vz * 0.4; }
    if (ax > FX - BALL_R) { b.x = s * (FX - BALL_R); b.vx = -b.vx * 0.4; }
  }
  // Va cột dọc và xà ngang (phản xạ theo pháp tuyến, hệ số nảy 0,6)
  const minD = BALL_R + 0.06;
  for (const zp of [-GOAL_HW, GOAL_HW]) {
    if (b.y > GOAL_H + BALL_R) continue;
    const dx = b.x - s * HL, dz = b.z - zp, d = Math.hypot(dx, dz);
    if (d < minD && d > 1e-4) {
      const nx = dx / d, nz = dz / d;
      b.x = s * HL + nx * minD; b.z = zp + nz * minD;
      const vn = b.vx * nx + b.vz * nz;
      if (vn < 0) { b.vx -= 1.6 * vn * nx; b.vz -= 1.6 * vn * nz; if (!demo) Sound.post(); }
    }
  }
  if (Math.abs(b.z) < GOAL_HW) {
    const dx = b.x - s * HL, dy = b.y - GOAL_H, d = Math.hypot(dx, dy);
    if (d < minD && d > 1e-4) {
      const nx = dx / d, ny = dy / d;
      b.x = s * HL + nx * minD; b.y = GOAL_H + ny * minD;
      const vn = b.vx * nx + b.vy * ny;
      if (vn < 0) { b.vx -= 1.6 * vn * nx; b.vy -= 1.6 * vn * ny; if (!demo) Sound.post(); }
    }
  }
  // Bóng mới lọt một phần qua vạch dưới xà thì chạm mặt dưới xà / cột dội ngược ra sân: chưa qua hẳn vạch nên
  // chưa thành bàn, bóng trở lại cuộc chơi (trước đây cờ "trong khung thành" bị kẹt → không ai chạm được bóng nữa)
  if (b.inGoal && !b.scored && b.inGoal * b.x < HL - 0.02) b.inGoal = 0;
}

function deflect(p) {
  const b = ball; STAT.lastEv = 'deflect';
  b.vx = -b.vx * 0.35 + rand(-2, 2); b.vz = b.vz * 0.4 + rand(-4, 4); b.vy = rand(1, 3);
  b.wx = rand(-20, 20); b.wy = rand(-15, 15); b.wz = rand(-20, 20);           // chạm người: bóng xoáy loạn
  b.handBan = -1;
  b.kickId++; b.kickTeam = p.team; b.lastKicker = p; b.passTarget = null;
  if (!demo) Sound.touch(0.6);
}
function parry(p, over = false) {
  STAT.lastEv = 'parry';
  // Thủ môn đẩy bóng ra ngoài (không bắt dính)
  const b = ball;
  if (over) {
    // ĐẨY QUA XÀ: bóng bay ngược về phía khung thành, vượt qua xà ngang (cao 2 m) trước khi tới vạch cầu môn → phạt góc
    const line = Math.abs(-p.t.dir * HL - b.x);
    b.vx = -p.t.dir * clamp(line / 0.3, 2, 9); b.vz = rand(-1.5, 1.5); b.vy = rand(3.2, 4);
  } else if (Math.random() < 0.55) { b.vx = -p.t.dir * 1.5; b.vz = (b.z >= p.z ? 1 : -1) * rand(8.5, 10); b.vy = rand(1, 2.5); }   // đẩy bóng chếch ra sau khung thành → phạt góc
  else { b.vx = p.t.dir * rand(3, 6); b.vz = (Math.random() < 0.5 ? -1 : 1) * rand(3, 7); b.vy = rand(2, 4); }
  b.wx = b.wy = b.wz = 0;
  b.kickId++; b.kickTeam = p.team; b.lastKicker = p; b.passTarget = null; p.lastSave = b.kickId;
  b.handBan = -1; p.noTouchUntil = gt + 0.35;     // vừa đẩy bóng ra: không ôm lại ngay chính quả bóng ấy
  if (!demo) Sound.touch(0.8);
}

// Xử lý bóng bổng tầm đầu/ngực: đánh đầu về khung thành, phá bóng, hoặc hãm bóng xuống chân
function aerial(p) {
  const b = ball, dir = p.t.dir;
  b.blocked.add(p); p.jumpY = 0.3;
  const distGoal = Math.hypot(dir * HL - p.x, p.z);
  const human = !demo && p === controlled;
  // Con đã bấm SÚT / CHUYỀN trước khi bóng tới ("đặt lệnh 1 chạm") → đánh đầu đúng ý con
  const arm = human ? armedKind() : null;
  if (arm === 'pass') {
    // ĐÁNH ĐẦU CHUYỀN cho đồng đội theo hướng cần điều khiển (không bấm hướng thì theo hướng mặt)
    const r = pickByDir(p, false).best || nearestTeammate(p);
    if (r) {
      const d = dist2(p, r); p.jumpY = 0.45;
      shootAt(p, r.x + r.vx * 0.3, r.z + r.vz * 0.3, clamp(7 + d * 0.5, 8, 13), 0.35, { receiver: r, head: true });
      setControlled(r); return;
    }
  }
  const wantShot = human ? (arm === 'shot' || gt - input.shootAt < 0.6) : (distGoal < 6.5 && distGoal > 2.5 && Math.random() < 0.4);
  if (wantShot && (arm === 'shot' || distGoal < 14)) {
    // ĐÁNH ĐẦU / VÔ LÊ về phía khung thành
    const gk = teams[1 - p.team].players[0];
    // Con chọn góc bằng cần (đẩy lên / xuống); không chọn thì đánh về góc xa thủ môn
    const side = human && Math.abs(input.mz) > 0.3 ? Math.sign(input.mz) : (gk.z > 0 ? -1 : 1);
    const tz = side * rand(0.5, GOAL_HW - 0.35) + gauss() * (human ? 0.3 : 0.5);
    STAT.head++; matchStats.shots[p.team]++;
    // Máy đánh đầu nhẹ và kém chính xác hơn; con đánh đầu thì bóng đi mạnh, cầu thủ bật nhảy rõ hơn
    if (human) { p.jumpY = 0.45; shootAt(p, dir * HL, tz, rand(14, 17) * p.shotMul, rand(0.25, 1.5), { head: true }); showMsg('ĐÁNH ĐẦU!', '', 0.6); }
    else shootAt(p, dir * HL, tz + gauss() * 0.9, rand(9.5, 12), rand(0.2, 1.8), { head: true });
  } else if (b.kickTeam !== p.team && p.x * dir < -HL * 0.35) {
    // Hậu vệ ở sân nhà: đánh đầu phá bóng lên phía trước
    const v = rand(10, 13), th = rand(0.45, 0.7);               // phá bóng bằng đầu: bay chếch 25–40°
    kick(p, p.x + dir * 12, p.z + rand(-5, 5), v * Math.cos(th), v * Math.sin(th), null, { head: true });
  } else {
    // Hãm bóng bằng ngực: bóng mất đà, rơi xuống chân
    b.vx *= 0.12; b.vz *= 0.12; b.vy = Math.min(b.vy, 0); b.wx = b.wy = b.wz = 0;
  b.handBan = -1;
    b.kickId++; b.kickTeam = p.team; b.lastKicker = p; b.passTarget = p; b.aim = null; b.lob = false; b.curl = 0;
    if (!demo) Sound.touch(0.5);
  }
}

// Ai đang có bóng? – tranh chấp, nhận bóng, cản phá
function checkPossession() {
  const b = ball;
  if (b.dropBy && b.lastKicker !== b.dropBy) b.dropBy = null;   // (v19c) đã có cầu thủ khác chạm bóng: thủ môn lại được bắt bóng
  if (b.inGoal) return;
  if (b.owner) {
    const o = b.owner;
    if (gt < o.protectUntil) return;
    for (const q of teams[1 - o.team].players) {
      if (gt < q.noTouchUntil) continue;
      if (Math.hypot(q.x - b.x, q.z - b.z) > 1.0) continue;
      // Mỗi lần áp sát, hậu vệ được vào bóng 1 lần (rồi nghỉ 0,8 s). Xác suất cướp được tùy mức độ.
      // Cầu thủ con đang điều khiển chỉ có cơ hội nhỏ khi đứng sát; muốn chắc ăn thì bấm CƯỚP hoặc XOẠC.
      if (gt < (q.nextTry || 0)) continue;
      q.nextTry = gt + 1.0;
      let prob = (!demo && q === controlled) ? 0.25 : clamp(q.t.ai.steal * 0.32, 0.1, 0.6);
      const front = (q.x - o.x) * Math.sin(o.face) + (q.z - o.z) * Math.cos(o.face);
      if (front < 0) prob *= 0.45;              // đứng sau lưng người rê bóng: bị che bóng
      const mine = !demo && o === controlled;
      // Luật rõ ràng cho con: đối thủ phải chặn TRƯỚC MẶT mới cướp được (vòng dưới chân chuyển đỏ báo trước);
      // đang giữ nút sút thì khó bị cướp hơn để không mất bóng giữa lúc lấy đà
      if (mine) { if (front < -0.2) prob = 0; if (input.charging || input.pCharging) prob *= 0.5; }
      if (q.isGK && gkHands(q)) prob = 0.95;    // thủ môn lao ra trong vòng cấm thì gần như chắc chắn ôm được bóng
      if (prob <= 0) {
        // Máy đuổi sau lưng con không cướp được bóng, nhưng thỉnh thoảng phạm lỗi (ngáng chân) → đội mình được đá phạt
        if (!q.isGK && Math.random() < foulChance('ai', true, false) * 0.2 * (teams[q.team].fouls >= 5 ? 0.4 : 1)) { swingLeg(q); commitFoul(q, o, { kind: 'ai', behind: true, won: false }); break; }
        continue;
      }
      swingLeg(q);                              // đối thủ vung chân vào bóng: thấy rõ pha tranh chấp
      const won = Math.random() < prob;
      // Máy vào bóng cũng có lúc phạm lỗi (vào từ phía sau dễ phạm lỗi hơn) → trọng tài thổi phạt
      if (!q.isGK && !(!demo && q === controlled) && Math.random() < foulChance('ai', front < -0.2, won) * (teams[q.team].fouls >= 5 ? 0.4 : 1)) { commitFoul(q, o, { kind: 'ai', behind: front < -0.2, won }); break; }
      if (won) {
        if (gkHands(q)) gkCatch(q); else giveBall(q);
        if (mine) { shake = 0.15; Sound.touch(0.9); showHint('lost', true); }
        break;
      } else if (mine) Sound.touch(0.3);
    }
    return;
  }
  const sp = Math.hypot(b.vx, b.vz);
  if (b.passTarget && sp < 1.5 && b.y < 0.4) b.passTarget = null;
  let best = null, bd = 1e9;
  for (const p of allPlayers) {
    if (gt < p.noTouchUntil) continue;
    if (gt < b.safeUntil && p.team !== b.kickTeam) continue;
    const d = Math.hypot(p.x - b.x, p.z - b.z);
    if (p.isGK) {
      if (sp >= 9 && b.kickTeam !== p.team) {
        // Cú sút về phía khung thành: thủ môn được thử cản phá 1 lần cho mỗi cú sút
        if (p.lastSave === b.kickId) continue;
        if (!gkHands(p)) {                                   // ngoài vòng cấm: không dùng tay, chỉ chặn bằng người
          continue;                                          // (v31) bóng chạm người thì tự bật ra, xem chanNguoi
        }
        if (Math.abs(b.z) > GOAL_HW + 0.35) continue;      // bóng đi chệch khung thành: để bóng ra ngoài (phát bóng lên)
        const pen = penDive && penDive.gk === p;
        // (v21) luân lưu: "đoán đúng" = bóng đi về nửa khung thành thủ môn đã chọn (so với giữa khung thành)
        const right = pso && pen && penDive.guess && Math.sign(b.z) === penDive.guess && Math.abs(b.z) > 0.25;
        if (pen && !right && penDive.guess && (b.z - p.z) * penDive.guess < -0.5) continue;   // phạt đền: đã bay người sai hướng
        // TẦM VỚI của thủ môn tiểu học (khung thành rộng 4 m): đứng yên với được 0,85 m, bay người 1,5 m.
        // Chỉ bay người được khi đã kịp phản xạ (phạt đền thì thủ môn đoán hướng trước nên luôn bay được)
        const react = pen || gt - (b.kickAt || 0) >= (p.t.ai.gkReact ?? 0.22);
        const reach = right ? 1.9 : p.dive > 0 && react ? 1.5 : 0.85;
        if (d > reach || b.y > 2.1) continue;
        p.lastSave = b.kickId; STAT.att++;
        // Khả năng cản: bóng đi thẳng vào người thì dễ; bóng đi sát mép tầm với (đúng góc) và càng căng thì càng khó.
        //  edge = khoảng cách vuông góc từ thủ môn tới đường bay / tầm với (0 = vào người, 1 = sát đầu ngón tay)
        //  fast = 0 khi bóng 12 m/s, 1 khi bóng ≥ 28 m/s (sút hết lực)
        const lat = Math.abs((p.x - b.x) * b.vz - (p.z - b.z) * b.vx) / sp;
        const edge = clamp(lat / reach, 0, 1), fast = clamp((sp - 12) / 16, 0, 1);
        const shotDist = Math.abs(-p.t.dir * HL - (b.kickX || 0));
        let ch = p.t.ai.gkSave * (1 - edge * edge * (0.35 + 0.45 * fast))
          + clamp((shotDist - 9) * 0.03, 0, 0.15);            // sút từ xa: thủ môn có thêm thời gian quan sát
        if (b.y > 1.55) ch *= 0.75;                           // bóng đi góc cao, sát xà
        if (b.dip) ch *= 0.7;                                 // sút phạt vòng qua hàng rào: thủ môn bị che tầm nhìn
        if (b.head) ch *= 0.75;                               // đánh đầu cự ly gần, bóng đổi hướng đột ngột: khó phản xạ
        if (right) ch = Math.max(ch, 0.8 - edge * 0.25);      // (v21) luân lưu: đoán đúng hướng
        if (Math.random() < ch) { STAT.sv++; if (!demo && p.team === 1) Sound.miss();
          // Bóng chậm, hoặc đi gần người thì bắt dính; bóng căng đi xa người thì chỉ đẩy ra được
          // Bóng sát xà (tâm bóng ≥ 1,85 m): tay chỉ chạm được mép dưới quả bóng → đẩy qua xà, không bắt dính
          if (b.y < 1.85 && (sp < 13 || (edge < 0.4 && Math.random() < 0.55))) { gkCatch(p); if (!demo) Sound.touch(0.9); }
          else {
            const hi = b.y >= 1.85; parry(p, hi);
            const s0 = p.save, keep = s0 && s0.kind === 'high' && gt - s0.start < s0.dur;
            if (p.dive <= 0 && !keep) p.save = { kind: b.y > 1.25 ? 'high' : 'mid', start: gt, dur: 0.35 };
          }
        }
        continue;
      }
      // Thủ môn: trong vòng cấm và không phải bóng chuyền về thì bắt bằng tay (cả bóng bổng); ngoài ra chơi bằng chân
      // (2 tay với cao nhất ≈ 1,72 m khi bật nhảy → tâm bóng trên 1,9 m là chưa với tới, phải chờ bóng rơi xuống)
      if (gkHands(p) ? d < 0.9 && b.y < 1.9 : d < 0.7 && b.y < 0.75) { if (d < bd) { best = p; bd = d; } }
      continue;
    }
    const mine = !demo && p === controlled, arm = mine ? armedKind() : null;
    if (b.y > 0.75) {
      // Bóng trên không ở tầm đầu: mỗi cầu thủ được xử lý 1 lần cho mỗi đường bóng.
      // Con đã bấm đánh đầu trước thì cầu thủ bật nhảy: với được cao hơn (tâm bóng ≤ 2,0 m ≈ đỉnh đầu lúc bật nhảy +
      // bán kính bóng), xa hơn (1,25 m)
      if (b.y < (arm ? 2.0 : 1.7) && d < (arm ? 1.25 : 0.8) && !b.blocked.has(p)) { aerial(p); return; }
      continue;
    }
    const isTarget = b.passTarget === p;
    if (d > (isTarget || arm ? 1.2 : mine ? 0.95 : 0.7)) continue;
    if (!arm && sp >= (mine ? 15 : 12.5) && !(isTarget && sp < 22)) {
      // Bóng quá nhanh: không khống chế được, chỉ có thể chạm người bật ra
      continue;                                              // (v31) bóng chạm người thì tự bật ra, xem chanNguoi
    }
    if (d < bd) { best = p; bd = d; }
  }
  if (best) {
    if (!demo && best === controlled && armedKind()) oneTouch(best);   // SÚT / CHUYỀN 1 CHẠM: bóng tới là đá luôn
    else if (!best.isGK && Math.random() < firstTouchFail(best, sp)) heavyTouch(best, sp);
    else if (best.isGK && gkHands(best)) {
      // Bóng sát xà (tâm ≥ 1,85 m) đang bay nhanh về khung thành: tay chỉ chạm mép dưới quả bóng → đẩy qua xà
      if (ball.y >= 1.85 && sp >= 5 && ball.kickTeam !== best.team) {
        parry(best, true);
        const s0 = best.save; if (best.dive <= 0 && !(s0 && s0.kind === 'high' && gt - s0.start < s0.dur)) best.save = { kind: 'high', start: gt, dur: 0.35 };
      } else gkCatch(best);
    }
    else giveBall(best);
  }
}

// KHỐNG CHẾ BƯỚC MỘT: bóng càng căng, càng cao, tới từ sau lưng thì càng dễ đỡ hỏng (bóng bật ra 1–3 m).
// Cầu thủ con: theo mức độ (Dễ: không bao giờ hỏng); cầu thủ máy: theo aiTouch. Bóng đi chậm (< 5 m/s) luôn dính.
function firstTouchFail(p, sp) {
  const F = feel(), T = !demo && p === controlled ? F.touch : F.aiTouch;
  if (T <= 0) return 0;
  const b = ball, fx = Math.sin(p.face), fz = Math.cos(p.face);
  const behind = (b.vx * fx + b.vz * fz) / (sp || 1) > 0.3;        // bóng chạy cùng chiều người nhận = tới từ sau lưng
  const ready = b.passTarget === p ? 0.3 : 0;                      // đường chuyền dành cho mình: đã chuẩn bị tư thế đón
  const diff = clamp((sp - 5) / 10 - ready, 0, 1.3) + (b.y > 0.45 ? 0.35 : 0) + (behind ? 0.3 : 0);
  return clamp(T * diff * 0.5, 0, 0.65);
}
// Đỡ hỏng: bóng bật khỏi chân, mất 60–80 % tốc độ, lệch hướng ngẫu nhiên; người đỡ phải chạy theo nhặt lại
function heavyTouch(p, sp) {
  const b = ball, a = rand(-0.9, 0.9), k = rand(0.2, 0.4), c = Math.cos(a), s = Math.sin(a);
  const vx = b.vx * k, vz = b.vz * k;
  b.vx = vx * c - vz * s; b.vz = vx * s + vz * c; b.vy = Math.min(Math.abs(b.vy) * 0.3, 1.5);
  b.wx = b.wy = b.wz = 0;
  b.kickId++; b.kickTeam = p.team; b.lastKicker = p; b.passTarget = p; b.aim = null; b.lob = false; b.power = false;
  b.handBan = -1;
  b.blocked.clear(); b.blocked.add(p);
  p.noTouchUntil = gt + 0.25; STAT.heavy = (STAT.heavy || 0) + 1;
  if (!demo) Sound.touch(0.6);
}

/* =====================================================================
   7. TRÍ TUỆ MÁY (AI)
   Mỗi đội: 1 người áp sát bóng, 1 người bọc lót, còn lại giữ đội hình
   (đội hình dồn theo vị trí bóng). Người có bóng: rê về khung thành,
   né đối thủ, chuyền khi bị áp sát, sút khi vào tầm.
   ===================================================================== */
function moveTo(p, tx, tz, speed) {
  const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
  if (d < 0.15) { p.dvx = 0; p.dvz = 0; return; }
  const k = speed * Math.min(1, d / 0.8) / d;   // chậm dần khi gần tới đích để không bị rung
  p.dvx = dx * k; p.dvz = dz * k;
}

function formationPos(p) {
  const t = p.t, dir = t.dir, r = p.role, st = styleOf(t);
  const has = ball.owner && ball.owner.team === t.idx;
  const bu = ball.x * dir, bv = ball.z;
  // Cả đội dâng lên / lùi về theo bóng; lối chơi chỉnh thêm độ dâng (dồn ép: dâng cao, phản công: lùi sâu) và độ dạt cánh
  let u = r.u + bu * 0.55 + ((has ? 4.5 : -1.5) + (has ? st.upA : st.upD)) * FK;
  let v = r.v * (has ? st.wideA : st.wideD) + bv * 0.35;
  // Khi đội mình có bóng: tiền đạo chạy chỗ phía trước bóng, 2 tiền vệ cánh dâng lên hai biên xin bóng.
  // Lối phản công: mất bóng thì tiền đạo vẫn đứng cao bên phần sân đối phương chờ bóng dài
  if (r.line === 'F') u = Math.max(u, has ? bu + 5 * FK : (st.fwHigh ? 3 : -2) * FK);
  if (has && r.wide) u = Math.max(u, bu + 1.5);
  if (r.line === 'D') u = Math.max(Math.min(u, bu - 2.5), -HL + 3);
  if (r.cm) u = has ? Math.max(u, bu - 2) : Math.min(u, bu - 0.5);   // tiền vệ giữa: có bóng lên ngang bóng, mất bóng về sau bóng
  if (r.dm) u = Math.min(u, bu - (has ? 3 : 1.5));                    // tiền vệ trụ: luôn đứng sau bóng, che trước hàng hậu vệ
  u += p.wob.u; v += p.wob.v;
  u = clamp(u, -HL + 2.5, HL - 5); v = clamp(v, -HW + 1.2, HW - 1.2);   // không đứng chờ sát khung thành đối phương
  return [u * dir, v];
}

function moveToReceive(p, speed) {
  const b = ball, sp = Math.hypot(b.vx, b.vz);
  // Bóng bổng / chọc khe: chạy thẳng tới điểm bóng sẽ rơi
  if (b.aim && (b.y > 0.5 || Math.hypot(b.x - b.aim.x, b.z - b.aim.z) > 1.5)) { moveTo(p, b.aim.x, b.aim.z, speed); return; }
  // Bóng sệt: chiếu vị trí cầu thủ lên đường đi của bóng để chạy ra đón
  let tx = b.x, tz = b.z;
  if (sp > 1) {
    const ux = b.vx / sp, uz = b.vz / sp, proj = (p.x - b.x) * ux + (p.z - b.z) * uz;
    if (proj > 0) { tx = b.x + ux * proj; tz = b.z + uz * proj; }
  }
  moveTo(p, tx, tz, speed);
}

function chase(p, L) {
  const b = ball, d = dist2(p, b), lead = Math.min(0.5, d / 7);
  moveTo(p, b.x + b.vx * lead, b.z + b.vz * lead, L.speed * (L.pressMul || 1.1));
}

function cover(p, L) {
  // Bọc lót: đứng giữa bóng và khung thành nhà, cách bóng ~3 m
  const gx = -p.t.dir * HL, b = ball;
  let nx = gx - b.x, nz = -b.z; const n = Math.hypot(nx, nz) || 1; nx /= n; nz /= n;
  const k = p.t.idx === 0 ? 3.5 : 3;
  moveTo(p, b.x + nx * k, b.z + nz * k, L.speed);
}

function pickPassTarget(p, forwardOnly, maxD = 24) {
  const t = p.t, dir = t.dir, opp = teams[1 - t.idx].players;
  let best = null, bs = -1e9;
  for (const r of t.players) {
    if (r === p || r.isGK) continue;
    const dx = r.x - p.x, dz = r.z - p.z, d = Math.hypot(dx, dz);
    if (d < 3 || d > maxD) continue;
    const prog = dx * dir;
    if (forwardOnly && prog < 2) continue;
    let open = 6, lane = 0;
    for (const o of opp) {
      open = Math.min(open, Math.hypot(o.x - r.x, o.z - r.z));
      const tp = clamp(((o.x - p.x) * dx + (o.z - p.z) * dz) / (d * d), 0, 1);
      if (Math.hypot(p.x + dx * tp - o.x, p.z + dz * tp - o.z) < 1.1) lane++;   // đối thủ chắn đường chuyền
    }
    const sc = prog * 0.25 + open * 0.7 - lane * 3 - Math.max(0, d - 15) * 0.3 + rand(0, 0.6);
    if (sc > bs) { bs = sc; best = r; }
  }
  return bs > (forwardOnly ? 1.5 : -2) ? best : null;
}

function nearestTeammate(p) {
  let best = null, bd = 1e9;
  for (const r of p.t.players) { if (r === p || r.isGK) continue; const d = dist2(r, p); if (d < bd) { bd = d; best = r; } }
  return best;
}

function doPass(p, r) {
  const d = dist2(p, r), dx = r.x - p.x, dz = r.z - p.z;
  let lane = 0;
  for (const o of teams[1 - p.team].players) {
    const tp = clamp(((o.x - p.x) * dx + (o.z - p.z) * dz) / (d * d || 1), 0, 1);
    if (Math.hypot(p.x + dx * tp - o.x, p.z + dz * tp - o.z) < 0.9) lane++;
  }
  // Đường chuyền bị chắn hoặc quá xa → chuyền bổng qua đầu đối thủ
  if (((lane > 0 && d > 7) || d > 15) && lobSafe(p, r)) { lobLead(p, r, 0.6); return; }
  const vArr = passArrive(d), tg = leadPassTarget(p, r, vArr, 0.4), e = p.t.ai.passErr ?? 0.5;
  passTo(p, tg.tx + gauss() * e, tg.tz + gauss() * e, vArr, r);
}

const STAT = { att: 0, sv: 0, shots: 0, goals: 0, drib: 0, head: 0 };
window.__stat = STAT;
function aiShoot(p) {
  STAT.shots++; matchStats.shots[p.team]++;
  const t = p.t, L = t.ai, dir = t.dir, gk = teams[1 - t.idx].players[0];
  const side = gk.z > 0.3 ? -1 : gk.z < -0.3 ? 1 : (Math.random() < 0.5 ? -1 : 1);   // sút vào góc xa thủ môn
  const tz = side * rand(0.5, GOAL_HW - 0.35) + gauss() * L.aimErr * 0.7;
  const d = Math.hypot(dir * HL - p.x, p.z);
  shootAt(p, dir * HL, tz, clamp(11 + d * 0.45 + rand(0, 3), 11, 20) * (L.pow || 1),
    clamp(rand(0.2, 1.5) + gauss() * 0.15 * L.aimErr, 0.15, 2.3), { top: rand(-12, 4) });
}

function aiCarrier(p, dt) {
  const t = p.t, L = t.ai, dir = t.dir;
  let dx = dir * HL - p.x, dz = -p.z;
  const dg = Math.hypot(dx, dz) || 1; dx /= dg; dz /= dg;
  // Né đối thủ gần nhất phía trước + tránh dạt biên
  let near = null, nd = 1e9;
  for (const o of teams[1 - t.idx].players) {
    const ox = o.x - p.x, oz = o.z - p.z, d = Math.hypot(ox, oz);
    if (d < nd && ox * dx + oz * dz > -0.3) { nd = d; near = o; }
  }
  let mx = dx, mz = dz;
  if (near && nd < 4) {
    const lat = ((near.x - p.x) * -dz + (near.z - p.z) * dx) / nd;
    const w = (4 - nd) / 4 * 1.3, sg = lat > 0 ? -1 : 1;
    mx += sg * -dz * w; mz += sg * dx * w;
  }
  if (Math.abs(p.z) > HW - 2.5) mz -= Math.sign(p.z) * 0.8;
  const m = Math.hypot(mx, mz) || 1;
  p.dvx = mx / m * L.speed * 0.88; p.dvz = mz / m * L.speed * 0.88;
  // Ra quyết định theo nhịp "suy nghĩ" (mức dễ suy nghĩ chậm hơn)
  p.think -= dt;
  if (p.think > 0) return;
  p.think = L.think * rand(0.7, 1.3);
  // Chọn phương án có giá trị cao nhất: SÚT (cơ hội đủ tốt) – CHUYỀN (an toàn × giá trị) – RÊ tiếp (còn khoảng trống)
  // bị ép: đối thủ trước mặt trong tầm pressR (lối kiểm soát: 3 m – chuyền sớm trước khi bị áp sát)
  const st = styleOf(t), distGoal = Math.hypot(dir * HL - p.x, p.z), pressed = !!(near && nd < st.pressR);
  const q = shotQuality(p.x, p.z, dir, teams[1 - t.idx]);
  if (distGoal < L.shootRange + 2 && q > ((L.shootQ ?? 0.27) + st.shootQAdd) * (pressed ? 0.75 : 1) && Math.random() < (L.shootP || 0.5) + (pressed ? 0.15 : 0)) { aiShoot(p); return; }
  const opt = bestPassOption(p), minSafe = (L.minSafe ?? 0.5) + st.safeAdd;
  // Rê tiếp chỉ đáng khi phía trước còn khoảng trống (> 2 m); bị ép sát thì ưu tiên chuyền (lối kiểm soát: ít rê, chuyền nhiều)
  const dribble = pressed ? -0.1 : clamp((spaceAhead(p, dir) - 2) / 5, 0, 1) * st.drib + (distGoal < 12 ? 0.1 : 0);
  if (opt && opt.score > dribble && (opt.safe >= minSafe || (pressed && opt.safe >= minSafe * 0.4))) execPass(p, opt);
}
/* ---------- CHIẾN THUẬT ĐỘI (v15): chọn cách đá theo "giá trị" của từng phương án ---------- */
// CHẤT LƯỢNG CƠ HỘI SÚT từ điểm (x, z) khi tấn công theo hướng dir: góc mở khung thành (rad) × hệ số khoảng cách,
// trừ mỗi cầu thủ đối phương đứng chắn đường sút. Ví dụ: chính diện 5 m ≈ 0,68; 8 m ≈ 0,37; 12 m ≈ 0,18.
function shotQuality(x, z, dir, oppTeam) {
  const dxg = (dir * HL - x) * dir;                          // khoảng cách dọc tới vạch cầu môn đối phương
  if (dxg < 0.3) return 0;
  const ang = Math.abs(Math.atan2(GOAL_HW - z, dxg) - Math.atan2(-GOAL_HW - z, dxg));
  const d = Math.hypot(dxg, z);
  let block = 0;
  for (const o of oppTeam.players) {
    if (o.isGK) continue;
    const ox = (o.x - x) * dir; if (ox < 0.3 || ox > dxg) continue;   // chỉ tính người đứng giữa người sút và khung thành
    if (Math.abs(o.z - (z - z * ox / dxg)) < 1.0) block++;
  }
  return Math.max(0, ang * clamp(1.15 - d / 20, 0, 1) - 0.12 * block);
}
// Khoảng trống phía trước người có bóng (đối thủ gần nhất trong nón ±45° hướng tấn công), tối đa 8 m
function spaceAhead(p, dir) {
  let m = 8;
  for (const o of teams[1 - p.team].players) {
    const dx = (o.x - p.x) * dir, dz = o.z - p.z, d = Math.hypot(dx, dz);
    if (dx > 0 && Math.abs(dz) < dx) m = Math.min(m, d);
  }
  return m;
}
// CÁC PHƯƠNG ÁN CHUYỀN: vào chân từng đồng đội (đón đầu theo hướng chạy) hoặc chọc khe vào khoảng trống trước mặt
// bạn đang băng lên. Mỗi phương án có:
//  - độ an toàn: với từng đối thủ, so thời gian đối thủ phản ứng + chạy tới cắt ngang đường bóng với thời gian bóng lăn
//    tới chỗ đó (tốc độ bóng tính đúng theo lực chuyền thật); đối thủ tới điểm nhận trước người nhận cũng làm giảm;
//  - giá trị: tiến lên được bao nhiêu + cơ hội sút ở điểm nhận + người nhận có trống không.
// Chỉ chọn phương án đủ an toàn (≥ minSafe theo mức độ); bị ép sát quá thì chấp nhận phương án kém an toàn hơn.
const passArrive = (d) => clamp(5.5 + d * 0.2, 6, 9);              // tốc độ bóng tới chân người nhận (m/s)
function passSafety(p, ox, oz, vAvg, receiver, oppT) {
  const dx = ox - p.x, dz = oz - p.z, d = Math.hypot(dx, dz) || 1;
  let safe = 1;
  for (const q of oppT.players) {
    const tp = clamp(((q.x - p.x) * dx + (q.z - p.z) * dz) / (d * d), 0, 1);
    const gap = Math.hypot(q.x - (p.x + dx * tp), q.z - (p.z + dz * tp));
    // Đứng sát đường bóng (< 0,85 m, kể cả ngay trước chân người chuyền) thì chặn được ngay, không cần thời gian phản ứng
    if (gap < 0.85) { safe *= 0.08; continue; }
    const tBall = d * tp / vAvg + 0.05, tQ = 0.15 + (gap - 0.75) / (q.isGK ? 4.5 : 5.0);
    if (tQ < tBall) safe *= 0.15 + 0.5 * clamp(tQ / tBall, 0, 1);
  }
  // Ai tới điểm nhận trước: người nhận hay đối thủ?
  const tR = Math.hypot(receiver.x - ox, receiver.z - oz) / 5.0;
  for (const q of oppT.players) {
    const tq = 0.15 + Math.hypot(q.x - ox, q.z - oz) / 5.0;
    if (tq < tR + 0.15) safe *= 0.35;
  }
  return safe;
}
function bestPassOption(p) {
  const t = p.t, dir = t.dir, oppT = teams[1 - t.idx], L = t.ai, st = styleOf(t);
  let best = null;
  // Chuyền về thủ môn (v19b): chỉ khi đang ở phần sân nhà và có đối thủ áp sát trong 2,6 m
  let near = 99; for (const q of oppT.players) near = Math.min(near, Math.hypot(q.x - p.x, q.z - p.z));
  const backOK = !p.isGK && p.x * dir < -HL * 0.2 && near < 2.6;
  for (const r of t.players) {
    if (r === p || (r.isGK && !backOK)) continue;
    if (r.isGK) {
      const d = Math.hypot(r.x - p.x, r.z - p.z);
      if (d < 4 || d > 20) continue;
      const vArr = passArrive(d), v0 = clamp(rollSpeedFor(d, vArr), 3, 24), safe = passSafety(p, r.x, r.z, (v0 + vArr) / 2, r, oppT);
      const score = 0.12 * safe + rand(-1, 1) * (L.passNoise ?? 0.15) * 0.3;    // giữ được bóng (như chuyền ngang), không tiến lên
      if (!best || score > best.score) best = { r, x: r.x, z: r.z, through: false, score, d, safe };
      continue;
    }
    const opts = [{ x: r.x + r.vx * 0.4, z: r.z + r.vz * 0.4, through: false }];
    if (r.vx * dir > 3 && r.x * dir < HL - 5) {
      opts.push({ x: clamp(r.x + dir * 3.5 + r.vx * 0.3, -HL + 2, HL - 2), z: clamp(r.z + r.vz * 0.5, -HW + 1, HW - 1), through: true });
    }
    for (const o of opts) {
      const d = Math.hypot(o.x - p.x, o.z - p.z);
      if (d < 2.5 || d > 22) continue;
      const vArr = o.through ? 3.5 : passArrive(d), v0 = clamp(rollSpeedFor(d, vArr), 3, 24);
      const safe = passSafety(p, o.x, o.z, (v0 + vArr) / 2, r, oppT);
      let open = 6; for (const q of oppT.players) open = Math.min(open, Math.hypot(q.x - o.x, q.z - o.z));
      // +0,12: giữ được bóng cũng là có giá trị (chuyền ngang / về để triển khai lại)
      // lối phản công: thưởng nhiều cho đường chuyền lên phía trước, chọc khe; lối kiểm soát: chuộng chuyền ngắn (< 12 m)
      const value = 0.12 + (o.x - p.x) * dir * st.prog + shotQuality(o.x, o.z, dir, oppT) * 1.6 + Math.min(open, 5) * 0.06 + (o.through ? st.thru : 0)
        - (st.near < 15 ? Math.max(0, d - 12) * 0.03 : 0);
      const score = value * safe + rand(-1, 1) * (L.passNoise ?? 0.15);
      if (!best || score > best.score) best = { r, x: o.x, z: o.z, through: o.through, score, d, safe };
    }
  }
  return best;
}
function execPass(p, opt) {
  const e = p.t.ai.passErr ?? 0.5;
  if (opt.through) { passTo(p, opt.x + gauss() * e * 0.6, opt.z + gauss() * e * 0.6, 3.5, opt.r, { aim: { x: opt.x, z: opt.z } }); return; }
  passTo(p, opt.x + gauss() * e, opt.z + gauss() * e, passArrive(opt.d), opt.r);     // phương án đã kiểm tra đường sệt an toàn
}
// Chuyền bổng có an toàn không: người nhận tới điểm rơi kịp trước mọi đối thủ (bóng bay ~1,5 s nên đối thủ có thời gian)
function lobSafe(p, r) {
  const T = 1.5, tx = r.x + r.vx * T * 0.6, tz = r.z + r.vz * T * 0.6, tR = Math.hypot(r.x - tx, r.z - tz) / 5;
  for (const q of teams[1 - p.team].players) if (Math.hypot(q.x - tx, q.z - tz) / 5 < tR + 0.2) return false;
  return true;
}
// CHẠY CHỖ khi đội mình có bóng: thử 10 điểm quanh vị trí đội hình (kể cả một điểm băng lên phía trước),
// chọn điểm trống, đường nhận bóng không bị chắn, gần khung thành đối phương, không đứng chụm với đồng đội.
// Chọn lại sau 0,5–0,9 giây để cầu thủ không đổi ý liên tục.
function supportSpot(p, carrier) {
  if (p.spot && gt < p.spotUntil && p.spotFor === carrier) return p.spot;
  const t = p.t, dir = t.dir, oppT = teams[1 - t.idx], opp = oppT.players, st = styleOf(t);
  const [fx, fz] = formationPos(p);
  let best = { x: fx, z: fz }, bs = -1e9;
  for (let k = 0; k < 10; k++) {
    let x, z;
    if (k < 8) { const a = k * Math.PI / 4; x = fx + Math.cos(a) * 3.2 * FK; z = fz + Math.sin(a) * 3.2 * FK; }
    else if (k === 8) { x = fx; z = fz; }
    else { x = fx + dir * 5 * FK; z = fz * 0.7; }                // băng lên sau lưng hàng thủ
    x = clamp(x, -HL + 1.5, HL - 2); z = clamp(z, -HW + 1, HW - 1);
    let open = 6; for (const o of opp) open = Math.min(open, Math.hypot(o.x - x, o.z - z));
    const dx = x - carrier.x, dz = z - carrier.z, d = Math.hypot(dx, dz) || 1;
    let lane = 0;
    for (const o of opp) { const tp = clamp(((o.x - carrier.x) * dx + (o.z - carrier.z) * dz) / (d * d), 0, 1); if (Math.hypot(carrier.x + dx * tp - o.x, carrier.z + dz * tp - o.z) < 1.2) lane++; }
    let crowd = 0; for (const r of t.players) if (r !== p && r !== carrier && !r.isGK && Math.hypot(r.x - x, r.z - z) < 3.5) crowd++;
    // lối kiểm soát: đứng gần người có bóng (≤ 10 m) để có đường chuyền ngắn; lối phản công: thưởng nhiều cho chạy lên trước
    const distPen = d < 4 ? (4 - d) * 0.5 : d > st.near ? (d - st.near) * 0.3 : 0;
    const sc = Math.min(open, 5) * 0.55 - lane * 2.2 - crowd * 1.5 + (x - carrier.x) * dir * st.fwdRun - distPen
      + shotQuality(x, z, dir, oppT) * 2 + rand(0, 0.4);
    if (sc > bs) { bs = sc; best = { x, z }; }
  }
  p.spot = best; p.spotFor = carrier; p.spotUntil = gt + rand(0.5, 0.9);
  return best;
}
// KÈM NGƯỜI: mỗi cầu thủ còn rảnh nhận kèm một đối thủ nguy hiểm nhất (gần khung thành nhà nhất) chưa ai kèm:
// đứng giữa người đó và khung thành, cách 1,6 m, hơi lệch về phía bóng; không theo người lên quá giữa sân 4 m.
function assignMarks(t, busy) {
  const gx = -t.dir * HL, map = new Map();
  const free = t.players.filter((p) => !p.isGK && !busy.includes(p));
  const threats = teams[1 - t.idx].players.filter((o) => !o.isGK && o !== ball.owner)
    .sort((a, c) => Math.hypot(a.x - gx, a.z) - Math.hypot(c.x - gx, c.z));
  for (const o of threats) {
    if (!free.length) break;
    let bi = 0, bd = 1e9; free.forEach((p, i) => { const d = dist2(p, o); if (d < bd) { bd = d; bi = i; } });
    const p = free.splice(bi, 1)[0];
    let nx = gx - o.x, nz = -o.z; const n = Math.hypot(nx, nz) || 1; nx /= n; nz /= n;
    const st = styleOf(t), gap = (t.idx === 0 && !demo ? 2.3 : 1.6) * st.markGap;   // đồng đội máy của con kèm lỏng hơn
    let mx = o.x + nx * gap + (ball.x - o.x) * st.markBall, mz = o.z + nz * gap + (ball.z - o.z) * st.markBall;
    // kèm người theo lên tối đa tới đâu: cân bằng 4 m qua giữa sân; dồn ép theo tới cùng; phản công không qua giữa sân
    const lim = st.markUp * FK;
    if (mx * t.dir > lim) mx = lim * t.dir;
    map.set(p, { x: mx, z: mz });
  }
  return map;
}
// ĐỌC ĐƯỜNG CHUYỀN của đối phương: bóng đang lăn tới người đội bạn → cầu thủ nào kịp chạy tới cắt trước bóng
// và trước người nhận thì lao ra cắt. Bóng bổng đang bay cao thì bỏ qua (chờ bóng rơi).
function findInterceptor(t) {
  const b = ball, sp = Math.hypot(b.vx, b.vz), recv = b.passTarget;
  if (sp < 2 || !recv || (b.lob && b.y > 1.2)) return [null, null];
  const ux = b.vx / sp, uz = b.vz / sp;
  let best = null, pt = null, bt = 1e9;
  for (const p of t.players) {
    if (p.isGK || (!demo && p === controlled)) continue;
    const proj = (p.x - b.x) * ux + (p.z - b.z) * uz; if (proj < 0.5) continue;
    const cx = b.x + ux * proj, cz = b.z + uz * proj, gap = Math.hypot(p.x - cx, p.z - cz);
    if (gap > 3.5) continue;
    const tBall = proj / Math.max(2, sp * 0.85), tMe = Math.max(0, gap - 0.6) / (p.t.ai.speed * 1.1);
    const tRecv = Math.hypot(recv.x - cx, recv.z - cz) / 5;
    const margin = t.idx === 0 && !demo ? -0.15 : 0.05;            // đồng đội máy của con cắt bóng "hiền" hơn
    if (tMe < tBall + margin && tMe < tRecv && tMe < bt) { bt = tMe; best = p; pt = { x: cx, z: cz }; }
  }
  return [best, pt];
}
// THỦ MÔN PHÁT BÓNG BẰNG TAY (futsal): chọn bạn trống tốt nhất; trong 16 m thì ném thấp tới chân, xa hơn thì ném bổng.
// Bóng rời tay ở độ cao vai (1,25 m), có động tác vung tay.
function gkDistribute(p, r0) {
  const r = r0 || gkThrowTarget(p);
  if (!r) return;
  const b = ball, d = dist2(p, r);
  if (b.y < 1) b.y = 1.25;                                 // bóng rời tay ở độ cao vai
  if (d < 16) shootAt(p, r.x + r.vx * 0.4, r.z + r.vz * 0.4, clamp(8 + d * 0.3, 9, 13), 0.35, { receiver: r, top: -5 });
  else lobLead(p, r, 0.6);
  p.kickT = 0; p.kickK = 0;                                // ném bằng tay: không có động tác chân
}


// BÓNG CAO bay tới tầm người (cú sút, bóng bổng, bóng bật ra): bật nhảy 2 tay đón bóng, canh để đỉnh cú nhảy trùng
// lúc chạm bóng. tc = lúc bóng còn cách người ~0,75 m (tầm với); độ cao bóng lúc đó tính theo trọng lực;
// bé nhảy cao tối đa ~0,4 m. Cú sút của đối phương: phải qua thời gian phản xạ mới bắt đầu nhảy.
function gkPreJump(p) {
  const b = ball;
  if (b.owner || p.dive > 0 || p.save || gt < p.noTouchUntil || !gkHands(p)) return;
  if (b.kickTeam !== p.team && gt - (b.kickAt || 0) < (p.t.ai.gkReact ?? 0.22)) return;
  const sp2 = b.vx * b.vx + b.vz * b.vz; if (sp2 < 4) return;
  const tMin = ((p.x - b.x) * b.vx + (p.z - b.z) * b.vz) / sp2;           // lúc bóng đi qua gần thủ môn nhất
  if (tMin <= 0 || Math.hypot(b.x + b.vx * tMin - p.x, b.z + b.vz * tMin - p.z) > 0.9) return;
  const tc = tMin - 0.75 / Math.sqrt(sp2);
  if (tc < 0.08 || tc > 0.6) return;
  const yp = b.y + b.vy * tc - 4.9 * tc * tc;
  if (yp > 1.25 && yp < 1.95) p.save = { kind: 'high', start: gt + Math.max(0, tc - 0.25), dur: 0.5, h: clamp(yp - 1.3, 0.1, 0.4) };
}
const GK_CLOSE = F7 ? 11 : 9;          // đối thủ có bóng trong tầm này thì thủ môn băng ra khép góc
// (v31) THỦ MÔN GIỮ CHỖ: lệch chỗ đứng trên 0,35 m mới bước, đã bước thì đi tới nơi (còn 0,06 m) mới dừng, tăng giảm tốc êm.
// Vì sao: chỗ đứng trôi theo bóng từng khung hình; bản cũ hễ lệch quá 0,15 m là lao đi rồi khựng lại với gia tốc 40 m/s² nên
// dáng đứng chờ và dáng bước ngang đổi qua lại 4–5 lần mỗi giây → nhìn như rung
function gkStep(p, tx, tz, speed) {
  const d = Math.hypot(tx - p.x, tz - p.z); p.gkEm = true;
  if (d > 0.35) p.gkGo = true; else if (d < 0.06) p.gkGo = false;
  if (!p.gkGo) { p.dvx = p.dvz = 0; return; }
  const v = Math.min(speed, Math.max(0.5, d * 2.6)) / d; p.dvx = (tx - p.x) * v; p.dvz = (tz - p.z) * v;
}
function aiKeeper(p, dt) {
  const t = p.t, L = t.ai, inward = t.dir, gx = -inward * HL, b = ball; p.gkEm = false;      // gkEm: đang bước giữ chỗ (gia tốc nhỏ)
  if (p.dive > 0) { p.dive -= dt; if (p.dive <= 0) p.down = 0.55; }       // bay người xong: nằm sân 0,55 s rồi đứng dậy
  if (p.down > 0) { p.down -= dt; p.dvx = p.dvz = 0; if (b.owner === p) p.hold += dt; return; }   // nằm sân sau pha bay người
  if (p.dive > 0 && p.dive < 0.15) { p.dvx = p.dvz = 0; return; }                                 // vừa tiếp đất
  if (b.owner === p) {
    p.dvx = p.dvz = 0; p.hold += dt;
    if (!b.hands) {
      // Bóng dưới chân (ngoài vòng cấm hoặc bóng đồng đội đá về): chơi bằng chân – chuyền nhanh, không ai trống thì phá lên
      if (p.hold > 0.35) {
        const opt = bestPassOption(p);
        if (opt && opt.safe >= 0.3) execPass(p, opt);
        else { const v = rand(13, 16), th = rand(0.35, 0.55); kick(p, p.x + t.dir * 14, clamp(p.z * 2, -HW + 2, HW - 2), v * Math.cos(th), v * Math.sin(th)); }
      }
      return;
    }
    // Cầm bóng bằng tay: sau 0,5 s chọn bạn trống nhất và xoay người về phía bạn ấy; tới ~1,1 s thì lấy đà
    // (tay ném đưa bóng ra sau đầu) và vung tay – bóng rời tay ở 0,29 s
    // (chọn lại lần cuối ngay trước khi lấy đà để không ném vào bạn vừa bị đối phương áp sát)
    if ((p.hold > 0.5 && !p.throwTo) || (p.hold > 1.0 && !p.throwFinal)) { p.throwTo = gkThrowTarget(p) || p.throwTo; p.throwFinal = p.hold > 1.0; }
    const r = p.throwTo;
    if (r && !p.throwAt) {
      let df = Math.atan2(r.x - p.x, r.z - p.z) - p.face; df = Math.atan2(Math.sin(df), Math.cos(df));
      p.face += clamp(df, -8 * dt, 8 * dt);
    }
    if (p.hold > 1.1 && !p.throwAt) { p.throwStart = gt; p.throwAt = gt + THROW_REL; }
    if (p.throwAt && gt >= p.throwAt) { p.throwAt = 0; gkDistribute(p, p.throwTo); p.throwTo = null; }
    return;
  }
  // Chờ đội bạn đá phạt / phạt đền: đứng trên vạch cầu môn đúng chỗ đã xếp, không lao ra
  if (spHold() && b.owner.team !== t.idx) { moveTo(p, p.spX ?? gx + inward * 0.4, p.spZ ?? 0, L.gkSpeed); return; }
  // Sút phạt vòng qua hàng rào: thủ môn bị hàng rào che, chỉ phản ứng khi bóng đã bay qua rào
  if (!b.owner && b.dip && b.kickTeam !== t.idx && Math.hypot(b.x - b.kickX, b.z - b.kickZ) < WALL_D - 0.5) { moveTo(p, p.x, p.z, 0); return; }
  if (penDive && penDive.gk === p) {
    if (gt > penDive.end) penDive = null;
    else {
      // PHẠT ĐỀN: thủ môn đoán trước một bên rồi bay người (đoán đúng hướng mới có cơ hội cản)
      let tz = 0, speed = L.gkSpeed;
      if (gt >= penDive.at) {
        tz = penDive.guess * 1.4; speed = L.gkSpeed * 2.4;
        // (v21) bóng đã rời chân và bay về phía thủ môn đã chọn: lao tới điểm bóng sẽ cắt vạch vôi (tầm với tới sát cột)
        if (penDive.guess && !b.owner && b.vx * inward < -2) {
          const zc = b.z + b.vz * Math.abs((gx - b.x) / b.vx);
          if (Math.sign(zc) === penDive.guess) { tz = clamp(zc, -GOAL_HW + 0.15, GOAL_HW - 0.15); speed = L.gkSpeed * 2.6; }
        }
        if (penDive.guess && !penDive.dived) { penDive.dived = true; p.dive = 0.6; p.diveDur = 0.6; p.diveLow = 0; p.diveSide = penDive.guess; }
      }
      moveTo(p, gx + inward * 0.4, tz, speed); return;
    }
  }
  // Bóng đồng đội chuyền về: chạy ra đón bằng chân (luật chuyền về: không được bắt bằng tay – xem gkHands)
  if (!b.owner && b.passTarget === p && b.kickTeam === t.idx && !b.lob) { moveToReceive(p, L.gkSpeed * 1.1); return; }
  gkPreJump(p);
  let tx = gx + inward * 0.8, tz = clamp(b.z * 0.45, -GOAL_HW + 0.4, GOAL_HW - 0.4), speed = L.gkSpeed, gap = false;     // gap: đang phải phản ứng nhanh
  const sp = Math.hypot(b.vx, b.vz), towards = -b.vx * inward, distBall = Math.hypot(b.x - gx, b.z);
  const claim = !b.owner && b.lob && b.aim && b.kickTeam !== t.idx ? gkClaimPoint(p, t) : null;
  if (claim) {
    tx = claim.x; tz = claim.z; speed = L.gkSpeed * 1.4; gap = true;        // bóng bổng rơi trước khung thành mà chạy tới kịp: lao ra bắt
  } else if (!b.owner && towards > 4 && b.kickTeam !== t.idx && b.cross !== b.kickId) {   // (quả tạt không phải cú sút: không bay người)
    // PHẢN XẠ: bóng vừa rời chân người sút, thủ môn cần một khoảng thời gian (Dễ 0,30 s – Vừa 0,22 s – Khó 0,16 s)
    // mới lao người theo bóng → sút căng từ gần vào góc thì bóng tới trước khi thủ môn kịp phản ứng
    if (gt - (b.kickAt || 0) < (L.gkReact ?? 0.22)) { moveTo(p, p.x, p.z, 0); return; }
    // Dự đoán điểm bóng cắt vạch khung thành để lao người ra cản
    const lineX = gx + inward * 0.8, tt = (lineX - b.x) / b.vx;
    if (tt > 0 && tt < 1.6) {
      const zp = b.z + b.vz * tt;
      if (Math.abs(zp) < GOAL_HW + 1.2) {
        tz = clamp(zp, -GOAL_HW - 0.2, GOAL_HW + 0.2); speed = L.gkSpeed * 1.7; gap = true;
        if (Math.abs(tz - p.z) > 0.8 && p.dive <= 0) {
          // độ cao bóng lúc qua vạch (bỏ qua nảy): dưới 0,45 m thì đổ người cản sát đất, cao hơn thì bay người
          const yl = b.y + b.vy * tt - 4.9 * tt * tt;
          p.dive = 0.55; p.diveDur = 0.55; p.diveLow = yl < 0.45 ? 1 : 0; p.diveSide = Math.sign(tz - p.z);
        }
      }
    }
  } else if (!b.owner && sp < 7 && ((Math.abs(b.x - gx) < (F7 ? 8 : 6) && Math.abs(b.z) < (F7 ? 7 : 6)) || Math.hypot(b.x - p.x, b.z - p.z) < 3.5)) {
    tx = b.x; tz = b.z; speed = L.gkSpeed * 1.2; gap = true;           // ra nhặt bóng lỏng trong vòng cấm, hoặc bóng lăn ngay cạnh mình
  } else if (b.owner && b.owner.team !== t.idx && distBall < GK_CLOSE) {
    tx = gx + inward * (0.8 + (GK_CLOSE - distBall) / GK_CLOSE * 2.2);   // băng ra khép góc sút
    tz = clamp(b.z * 0.6, -GOAL_HW, GOAL_HW);
    if (distBall < 4.5) { tx = b.x; tz = b.z; speed = L.gkSpeed * 1.3; gap = true; }   // đối thủ vào sát khung thành: lao ra cướp bóng
  }
  if (gap) moveTo(p, tx, tz, speed); else gkStep(p, tx, tz, speed);
}

function updateTeamAI(t, dt) {
  const L = t.ai, owner = ball.owner, st = styleOf(t);
  const weHave = owner && owner.team === t.idx, theyHave = owner && owner.team !== t.idx;
  const humanCtl = (!demo && t.idx === 0) ? controlled : null;
  const field = t.players.filter((p) => !p.isGK).sort((a, c) => dist2(a, ball) - dist2(c, ball));
  const hold = spHold();
  const runs = crossRuns(t), cdef = crossDefense(t);   // (v19c) chạy chỗ đón bóng tạt / phòng ngự bóng tạt
  let chaser = null, support = null;
  if (!weHave) {
    if (humanCtl) { chaser = humanCtl; support = field.find((p) => p !== humanCtl); }
    else { chaser = field[0]; support = field[1]; }
  }
  // Đường chuyền của đối phương đang đi: ai kịp thì lao ra cắt; đối phương có bóng: những người còn rảnh kèm người
  const [interceptor, icpt] = !owner && state === 'play' ? findInterceptor(t) : [null, null];
  // lối phản công: tiền đạo không lùi về kèm người, đứng cao chờ phản công
  const marks = theyHave && !hold ? assignMarks(t, [chaser, support, humanCtl, interceptor, ...(st.fwHigh ? t.players.filter((q) => q.role.line === 'F') : [])].filter(Boolean)) : null;
  for (const p of t.players) {
    p.wob.t -= dt;
    if (p.wob.t < 0) { p.wob.t = rand(2, 4); p.wob.u = rand(-1.5, 1.5); p.wob.v = rand(-1.5, 1.5); }
    if (p === humanCtl) continue;
    if (p.trick) { p.trick = null; p.trickFace = null; }      // không còn do con điều khiển: bỏ động tác lừa dở dang
    if (gt < (p.fooledUntil || 0)) { p.dvx = p.foolVx || 0; p.dvz = p.foolVz || 0; continue; }   // bị lừa: khựng lại / ngả sai hướng
    if (p.isGK) { aiKeeper(p, dt); continue; }
    if (p.fallen > 0) { p.dvx = p.dvz = 0; continue; }                 // đang ngã sau pha phạm lỗi
    if (hold && owner !== p) { moveTo(p, p.spX ?? p.x, p.spZ ?? p.z, 4.5); continue; }   // chờ đá phạt / phạt đền: đứng đúng chỗ (hàng rào...)
    if (owner === p && p.setUntil > gt) { p.dvx = p.dvz = 0; p.think -= dt; if (p.think <= 0) aiSetKick(p); continue; }
    if (owner === p) { aiCarrier(p, dt); continue; }
    if (!owner && ball.passTarget === p) { moveToReceive(p, L.speed * 1.1); continue; }
    if (runs && runs.has(p)) { const r = runs.get(p); moveTo(p, r.x, r.z, L.speed * r.k); continue; }
    if (cdef && cdef.has(p)) { const r = cdef.get(p); moveTo(p, r.x, r.z, L.speed * r.k); continue; }
    if (p === interceptor) { moveTo(p, icpt.x, icpt.z, L.speed * 1.15); continue; }
    // lối phản công: đối phương cầm bóng sâu bên phần sân của họ thì không lao lên áp sát, giữ đội hình chờ
    const sitBack = st.fwHigh && theyHave && !humanCtl && ball.x * t.dir > HL * 0.2 && dist2(p, ball) > 4;
    if (p === chaser && !sitBack && !(ball.passTarget && ball.passTarget.team === t.idx)) { chase(p, L); continue; }
    if (p === support && theyHave) {
      // Con đang ở xa bóng (> 7 m) thì đồng đội gần nhất lên áp sát giúp, ngược lại thì bọc lót.
      // Lối dồn ép: người thứ 2 cũng lao vào áp sát khi bóng chưa vào sâu phần sân nhà
      if ((humanCtl && dist2(humanCtl, ball) > 7) || (st.press2 && ball.x * t.dir > -HL * 0.3)) chase(p, L); else cover(p, L);
      continue;
    }
    if (marks && marks.has(p)) { const mk = marks.get(p); moveTo(p, mk.x, mk.z, L.speed * 0.95); continue; }
    if (weHave && state === 'play') { const s = supportSpot(p, owner); moveTo(p, s.x, s.z, L.speed * 0.9); continue; }
    const [fx, fz] = formationPos(p);
    moveTo(p, fx, fz, L.speed * 0.9);
  }
}

/* ---------- Di chuyển, xoay người, tách người chồng lên nhau ---------- */
function movePlayers(dt) {
  // Chờ đá phạt / phạt đền: đối thủ phải đứng cách bóng ≥ 5 m (sân 5) hoặc 6 m (sân 7) theo luật – áp dụng cả cho cầu thủ con điều khiển
  const hb = spHold() ? ball.owner : null;
  const kp = spKeep();                                     // (v19d) chờ đá biên / phạt góc: đối phương đứng ngoài vòng tròn
  for (const p of allPlayers) {
    if (p.fallen > 0) { p.fallen -= dt; p.dvx = p.dvz = 0; }      // đang ngã: nằm yên tới khi đứng dậy
    if (kp && p.team !== kp.o.team) keepOutDv(p, kp);
    // Gia tốc có giới hạn → cầu thủ có quán tính, không đổi hướng tức thời
    // Cầu thủ con: gia tốc theo mức độ (Dễ 48 m/s² – đổi hướng gần như tức thì; Khó 20 m/s² – có đà như thật)
    const acc = (!demo && p === controlled ? feel().acc : p.isGK ? (p.gkEm ? 13 : 40) : 15) * dt;
    let ax = p.dvx - p.vx, az = p.dvz - p.vz;
    const a = Math.hypot(ax, az);
    if (a > acc) { ax *= acc / a; az *= acc / a; }
    p.vx += ax; p.vz += az;
    p.z = clamp(p.z + p.vz * dt, -HW - 1.5, HW + 1.5);
    // Được chạy ra ngoài đường biên một chút, nhưng không ai được chạy vào trong khung thành; thủ môn luôn đứng trước vạch
    const bx = p.isGK ? HL - 0.25 : (Math.abs(p.z) < GOAL_HW + 0.4 ? HL - 0.1 : HL + 1.2);
    p.x = clamp(p.x + p.vx * dt, -bx, bx);
    if (hb && p !== hb && !p.isGK) {
      if (p.team !== hb.team) {
        const dx = p.x - ball.x, dz = p.z - ball.z, d = Math.hypot(dx, dz);
        const md = WALL_D;
        if (d < md && d > 1e-3) { p.x = ball.x + dx / d * md; p.z = ball.z + dz / d * md; }
      }
      // Phạt đền: mọi người (trừ người đá và 2 thủ môn) đứng sau chấm phạt đền (sân 7: ngoài cung 6 m)
      if (hb.setType === 'pen') { const lim = ball.x * hb.t.dir - (F7 ? 6 : 5); if (p.x * hb.t.dir > lim) p.x = lim * hb.t.dir; }
    }
    if (kp && p.team !== kp.o.team) {                       // (v19d) vẫn lọt vào trong vòng tròn thì đẩy ra mép
      const dx = p.x - ball.x, dz = p.z - ball.z, d = Math.hypot(dx, dz);
      if (d < kp.r && d > 1e-3) { p.x = ball.x + dx / d * kp.r; p.z = ball.z + dz / d * kp.r; }
    }
    if (ball.owner === p && p.setUntil > gt) continue;      // người đá biên tự xoay bằng cần điều khiển
    if (p.trickFace != null && p.trick && p === controlled) { p.face = p.trickFace; continue; }   // đang quay 360
    if (p.dive > 0 || p.down > 0) continue;                  // thủ môn đang bay người / nằm sân: giữ nguyên hướng người
    if (p.throwAt && ball.owner === p) continue;             // (v19c) thủ môn đang vung tay ném: giữ hướng người về phía ném
    // Hướng nhìn: theo hướng chạy; đứng yên thì nhìn bóng; thủ môn cầm bóng nhìn vào sân
    const sp = Math.hypot(p.vx, p.vz);
    // (v19c) thủ môn do con điều khiển, bóng dưới chân: xoay người theo hướng chạy như cầu thủ thường (không quay về phía
    // bóng – bóng ở ngay trước mặt nên quay theo bóng sẽ xoay vòng, có lúc chạy giật lùi)
    const gkCtl = p.isGK && !demo && p === controlled && ball.owner === p;
    let tx = 0, tz = 0;
    if (state === 'intro') {     // đoạn mở đầu: đang đi/chạy thì nhìn theo hướng đi, đứng yên thì theo hướng định sẵn
      if (sp >= 0.6) { tx = p.vx; tz = p.vz; } else if (p.introFace != null) { tx = Math.sin(p.introFace); tz = Math.cos(p.introFace); }
    } else if (state === 'goal' && p.celebrate && sp < 1.5) {            // (v31) ăn mừng: người ghi bàn quay mặt về máy quay, các bạn quay về phía người ghi bàn
      const g = goals[goals.length - 1], sc = g && g.scorer;
      if (sc && p !== sc && Math.hypot(sc.x - p.x, sc.z - p.z) > 0.5) { tx = sc.x - p.x; tz = sc.z - p.z; } else { tx = (mungOn ? mungX : p.x) - p.x; tz = FZ - p.z; }
    } else if (p.isGK && ball.owner === p && !gkCtl) { tx = p.t.dir; tz = 0; }
    else if ((p.isGK && !gkCtl) || (sp < 0.6 && ball.owner !== p)) { tx = ball.x - p.x; tz = ball.z - p.z; }
    else if (sp >= 0.6) { tx = p.vx; tz = p.vz; }
    if (Math.hypot(tx, tz) > 0.01) {
      let d = Math.atan2(tx, tz) - p.face; d = Math.atan2(Math.sin(d), Math.cos(d));
      // Xoay người: rê bóng càng nhanh thì xoay càng chậm (cầu thủ con: theo mức độ; máy: 9–11 rad/s)
      const F = feel(), ctl = !demo && p === controlled;
      const rate = (ctl ? (ball.owner === p ? F.turn + (F.turnBall - F.turn) * clamp(sp / 5, 0, 1) : F.turn) : ball.owner === p ? 9 : 11) * dt;
      p.face += clamp(d, -rate, rate);
    }
  }
  for (let i = 0; i < allPlayers.length; i++) {
    for (let j = i + 1; j < allPlayers.length; j++) {
      const a = allPlayers[i], c = allPlayers[j];
      const dx = c.x - a.x, dz = c.z - a.z, d = Math.hypot(dx, dz);
      if (d < 0.55 && d > 1e-4) {
        const push = (0.55 - d) / 2, nx = dx / d, nz = dz / d;
        a.x -= nx * push; a.z -= nz * push; c.x += nx * push; c.z += nz * push;
      }
    }
  }
}

/* =====================================================================
   8. ĐIỀU KHIỂN CỦA NGƯỜI CHƠI
   ===================================================================== */
const input = { aimZ: 0, shootAt: -9, kx: 0, kz: 0, jx: 0, jz: 0, joy: false, mx: 0, mz: 0, m: 0, sprint: false, touchSprint: false, charging: false, charge: 0, pCharging: null, pCharge: 0 };
const keys = {};

function setControlled(p) {
  if (p === controlled) return;
  controlled = p; lastSwitch = gt; input.charging = false; input.pCharging = null;
}

// Tự động đổi người: cầu thủ có bóng / người nhận đường chuyền / người gần bóng nhất
function autoSwitch() {
  const b = ball;
  if (b.owner && b.owner.team === 0) { setControlled(b.owner); return; }   // (v19c) kể cả thủ môn: con điều khiển khi thủ môn có bóng
  if (!b.owner && b.passTarget && b.passTarget.team === 0) { if (!b.passTarget.isGK) setControlled(b.passTarget); return; }   // chuyền về thủ môn: giữ nguyên người con đang điều khiển
  // Đo khoảng cách tới điểm bóng sắp lăn tới (sau ~0,4 s) thay vì vị trí hiện tại
  const px = b.owner ? b.x : b.x + b.vx * 0.4, pz = b.owner ? b.z : b.z + b.vz * 0.4;
  const dd = (p) => Math.hypot(p.x - px, p.z - pz);
  let best = null, bd = 1e9;
  for (const p of teams[0].players) { if (p.isGK) continue; const d = dd(p); if (d < bd) { bd = d; best = p; } }
  if (!controlled || controlled.isGK) { setControlled(best); return; }
  if (gt - lastSwitch < 0.35 || controlled.lunge > 0) return;
  // Con đang bấm hướng thì chỉ đổi người khi bạn khác gần bóng hơn hẳn (4 m), tránh cảm giác bị giật mất quyền điều khiển
  const margin = input.m > 0.2 ? 4 : 1.2;
  if (best !== controlled && bd + margin < dd(controlled)) setControlled(best);
}
function manualSwitch() {
  if (demo || !controlled || state !== 'play') return;
  let best = null, bd = 1e9;
  for (const r of teams[0].players) { if (r === controlled || r.isGK) continue; const d = dist2(r, ball); if (d < bd) { bd = d; best = r; } }
  if (best) setControlled(best);
}

function updateHuman(p, dt) {
  input.kx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0);
  input.kz = (keys.ArrowDown || keys.KeyS ? 1 : 0) - (keys.ArrowUp || keys.KeyW ? 1 : 0);
  input.sprint = !!(keys.ShiftLeft || keys.ShiftRight || input.touchSprint);
  // Camera nhìn từ phía khán đài gần nên: cần đẩy lên = chạy vào sâu sân (z âm), sang phải = x dương
  let mx = input.joy ? input.jx : input.kx, mz = input.joy ? input.jz : input.kz;
  let m = Math.hypot(mx, mz);
  if (m > 1) { mx /= m; mz /= m; m = 1; }
  if (m < 0.15) { mx = 0; mz = 0; m = 0; }
  // (v19d) góc máy sau lưng người đá phạt / phạt đền: cần điều khiển đổi theo hướng nhìn của máy quay – đẩy lên = đi theo
  // hướng máy quay đang nhìn (f), sang phải = sang phải màn hình (f × trục đứng); lúc máy quay đang lướt thì đổi dần theo kcW
  if (kcW > 0.001 && kc && m > 0) {
    let fx = kc.ux * kcW, fz = -(1 - kcW) + kc.uz * kcW; const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
    const sx = mx, sz = mz; mx = -sz * fx - sx * fz; mz = -sz * fz + sx * fx;
  }
  input.mx = mx; input.mz = mz; input.m = m;
  const has = ball.owner === p, o = ball.owner;
  if (p.isGK) {
    // THỦ MÔN do con điều khiển (v19c – chỉ khi thủ môn có bóng): đang bay người / nằm sân sau pha cứu thua thì chờ đứng
    // dậy (chưa đếm ngược); đang vung tay ném thì đứng yên chờ bóng rời tay
    if (p.dive > 0) { p.dive -= dt; if (p.dive <= 0) p.down = 0.55; }
    if (p.dive > 0 || p.down > 0) {
      if (p.down > 0) p.down -= dt;
      p.dvx = p.dvz = 0;
      if (atSetPiece(p)) p.setUntil = Math.max(p.setUntil, gt + GK_HOLD_T);
      return;
    }
    if (p.throwAt) { p.dvx = p.dvz = 0; return; }
    // (an toàn) bóng trên tay mà hết lượt chờ: không cho cầm bóng đi bộ – tự ném theo mũi tên
    if (has && ball.hands && !(p.setUntil > gt)) { p.dvx = p.dvz = 0; gkRelease(p, 'pass'); return; }
  }
  const sp = (input.sprint ? 6.6 : 5.0) * p.spd * (has ? 0.93 : 1);
  if (p.tackleCD > 0) p.tackleCD -= dt;
  if (has && p.setUntil > gt) {
    // BÓNG CHẾT (đá biên / phạt góc / đá phạt / phạt đền): đứng yên chọn hướng rồi mới đá
    p.dvx = p.dvz = 0;
    if (p.setType === 'pen' || input.charging) {
      // Phạt đền, hoặc đang giữ SÚT: cần lên / xuống dời vòng ngắm trong khung thành; thả cần thì vòng đứng yên
      if (Math.abs(mz) > 0.25) input.aimZ = clamp(input.aimZ + mz * dt * 3.2, -(GOAL_HW - 0.25), GOAL_HW - 0.25);
    } else if (m > 0.2) {
      // Xoay MŨI TÊN từ từ về hướng cần (nửa vòng mất ~1 s) → chỉnh được cả góc nhỏ khi dùng bàn phím
      p.spAuto = null;
      const want = clampSetDir(p, Math.atan2(mx, mz));
      let d = want - p.face; d = Math.atan2(Math.sin(d), Math.cos(d));
      p.face += clamp(d, -3.2 * dt, 3.2 * dt);
    } else if (p.spAuto) {
      // Con chưa chỉnh: mũi tên tự bám theo bạn được chọn sẵn (bạn ấy có thể còn đang chạy vào chỗ)
      const want = clampSetDir(p, Math.atan2(p.spAuto.x - ball.x, p.spAuto.z - ball.z));
      if (p.isGK) { let d = want - p.face; d = Math.atan2(Math.sin(d), Math.cos(d)); p.face += clamp(d, -6 * dt, 6 * dt); }   // thủ môn vừa bắt bóng: xoay dần
      else p.face = want;
    }
  } else if (p.trick) {
    trickStep(p, dt);                        // ĐANG LỪA BÓNG: người và bóng đi theo kịch bản của động tác
  } else if (has && input.charging) {
    // ĐANG GIỮ NÚT SÚT: vẫn lái bình thường (chậm 25% như đang lấy đà) để không có cảm giác "mất điều khiển";
    // phần lên/xuống của cần đồng thời dời vòng ngắm. Thả cần về giữa thì điểm ngắm giữ nguyên.
    p.dvx = mx * sp * 0.75; p.dvz = mz * sp * 0.75;
    if (Math.abs(mz) > 0.25) input.aimZ += (clamp(mz * 1.3, -1, 1) * (GOAL_HW - 0.3) - input.aimZ) * Math.min(1, dt * 10);
  } else if (p.fallen > 0) {                // xoạc trượt / bị phạm lỗi: ngã, chưa chạy được ngay (thời gian ngã đếm trong movePlayers)
    p.dvx = p.dvz = 0;
  } else if (p.lunge > 0) {
    // XOẠC: lao người về phía trước 0,35 s; trúng bóng thì cướp được
    p.lunge -= dt;
    p.dvx = Math.sin(p.face) * 8.5; p.dvz = Math.cos(p.face) * 8.5;
    const d = dist2(p, ball);
    if (!p.lungeHit && o && o.team !== 0 && gt >= o.protectUntil && d < 1.25) {
      p.lungeHit = true;
      const won = Math.random() < 0.78 + p.tkl;
      // Xoạc từ phía sau lưng người giữ bóng rất dễ bị thổi phạt
      if (Math.random() < foulChance('slide', behindOf(p, o), won)) { p.lunge = 0; commitFoul(p, o, { kind: 'slide', behind: behindOf(p, o), won }); p.fallen = 0.6; return; }
      if (won) { giveBall(p); Sound.touch(0.9); } else Sound.touch(0.3);
    } else if (!p.lungeHit && !o && d < 1.0 && ball.y < 0.8) { p.lungeHit = true; giveBall(p); }
    if (p.lunge <= 0 && !p.lungeHit) p.fallen = 0.45;
  } else if (!o && ball.passTarget === p && m === 0) {
    moveToReceive(p, 6.0 * p.spd);          // bóng đang chuyền tới và con không bấm hướng: tự chạy đón
  } else if (m === 0 && settings.autoRun && !has && spHold()) {
    p.dvx = 0; p.dvz = 0;                   // đội bạn chờ đá phạt / phạt đền: đứng yên giữ hàng rào, không tự chạy vào bóng
  } else if (m === 0 && settings.autoRun && !has) {
    // Hỗ trợ trẻ nhỏ: thả tay khỏi cần thì cầu thủ tự chạy về phía bóng
    const d = dist2(p, ball);
    if (!o && d < 14) chase(p, { speed: 4.8 });
    else if (o && o.team !== 0 && d < 9) moveTo(p, ball.x, ball.z, 4.4);
    else { p.dvx = 0; p.dvz = 0; }
  } else { p.dvx = mx * sp; p.dvz = mz * sp; }
  if (input.charging) {
    if (!has) input.charging = false;
    else input.charge = Math.min(1, input.charge + dt / 0.9);   // không tự sút khi đầy lực: thả tay lúc nào thì sút lúc đó
  }
  if (input.pCharging) {                                        // đang giữ CHUYỀN / BỔNG / KHE: mất bóng thì thôi
    if (!has) input.pCharging = null;
    else input.pCharge = Math.min(1, input.pCharge + dt / PASS_FILL);
  }
}

// CƯỚP BÓNG (đứng tại chỗ): đứng sát người có bóng của đội bạn rồi bấm
function standTackle(p) {
  if (p.tackleCD > 0 || p.fallen > 0 || p.lunge > 0) return;
  p.tackleCD = 0.45; swingLeg(p);           // vung chân
  const o = ball.owner, d = dist2(p, ball);
  if (o && o.team !== 0) {
    if (gt < o.protectUntil) { showHint(o.isGK ? 'gkHold' : 'setWait', true); return; }
    if (d < 1.35) {
      const won = Math.random() < 0.62 + p.tkl;
      if (Math.random() < foulChance('stand', behindOf(p, o), won)) { commitFoul(p, o, { kind: 'stand', behind: behindOf(p, o), won }); return; }
      if (won) { giveBall(p); Sound.touch(0.8); } else Sound.touch(0.3);
    }
    else showHint('tooFar');
  } else if (!o && d < 1.3 && ball.y < 0.8) giveBall(p);
}
// XOẠC BÓNG: lao người tới từ xa 2–3 bước (tầm xa hơn, dễ trúng hơn, nhưng trượt thì ngã)
/* ---------- LỪA BÓNG QUA NGƯỜI (nút LỪA / phím U) ----------
   Game tự chọn động tác theo đối thủ gần nhất phía trước / hai bên (trong 3 m):
    • XỎ HÁNG  – đối thủ đứng sát trước mặt (≤ 1,7 m, lệch ≤ 35°) và đang quay mặt về phía con: khều bóng lăn qua
                 giữa 2 chân đối thủ, chạy vòng qua bên cạnh rồi đón lại bóng sau lưng đối thủ
    • QUAY 360 – đối thủ áp sát (≤ 1,7 m) hoặc áp chếch bên cạnh (≤ 2,2 m): xoay người 1 vòng, kéo bóng dạt sang bên
    • FLIP FLAP – đối thủ còn cách 2–3 bước trước mặt: má ngoài đẩy bóng sang 1 bên rồi má trong kéo ngược lại, bứt
                 sang bên kia (kéo cần sang bên nào thì bứt sang bên đó)
    • GIẢ VỜ ĐỠ BÓNG – đường chuyền đang lăn tới con: làm động tác đỡ nhưng để bóng lăn qua, quay người đuổi theo
   Lừa đúng lúc → đối thủ bị hớ 0,65–0,85 s: không cướp, không chạm được bóng (flip flap: ngả theo hướng đẩy giả;
   quay 360: lao quá đà; xỏ háng, giả vờ đỡ bóng: đứng sững). Tỷ lệ thành công theo mức trận (Dễ 95% – Vừa 80% –
   Khó 65%); lừa thủ môn × 0,7; đối thủ đã sát chân (< 0,75 m) × 0,6. Lừa xong phải chờ 1,2 s mới lừa tiếp. */
const TRICK = {
  flip:  { k: 1, dur: 0.55, name: 'FLIP FLAP!' },
  roul:  { k: 2, dur: 0.65, name: 'QUAY 360!' },
  nut:   { k: 3, dur: 0.8,  name: 'XỎ HÁNG!' },
  dummy: { k: 4, dur: 0.75, name: 'GIẢ VỜ ĐỠ BÓNG!' },
};
const TRICK_OK = { easy: 0.95, normal: 0.8, hard: 0.65 };
const TRICK_CD = 1.2;
const trickLeft = (f) => [Math.cos(f), -Math.sin(f)];        // véc-tơ phía TRÁI của người đang nhìn theo góc f

// Đối thủ cần lừa qua: người gần nhất ở phía trước hoặc hai bên, trong vòng 3 m (bỏ qua người đang ngã / đang bị hớ)
function trickThreat(p) {
  let best = null, bd = 3.0;
  const fx = Math.sin(p.face), fz = Math.cos(p.face);
  for (const q of teams[1 - p.team].players) {
    if (q.fallen > 0 || gt < (q.fooledUntil || 0)) continue;
    const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz);
    if (d < bd && (dx * fx + dz * fz) / (d || 1) > -0.35) { best = q; bd = d; }
  }
  return best;
}
// Đúng lúc lừa (nút LỪA sáng lên): có đối thủ trước mặt, cách 0,8–3 m
function trickWindow(p) {
  const q = trickThreat(p);
  if (!q) return false;
  const d = dist2(p, q);
  return d >= 0.8 && ((q.x - p.x) * Math.sin(p.face) + (q.z - p.z) * Math.cos(p.face)) / d > 0.3;
}
// Chọn động tác theo vị trí, hướng đứng của đối thủ
function trickPick(p, q) {
  if (!q) return p.lastTrick === 'flip' ? 'roul' : 'flip';   // không có ai chặn: lần lượt flip flap / quay 360 cho vui
  const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) || 1;
  const ahead = (dx * Math.sin(p.face) + dz * Math.cos(p.face)) / d;      // 1 = ngay trước mặt
  const facing = (-dx * Math.sin(q.face) - dz * Math.cos(q.face)) / d;    // đối thủ có quay mặt về phía con không
  if (d <= 1.7 && ahead >= 0.82 && facing > 0.3) return 'nut';
  if (d <= 1.7 || (d <= 2.2 && ahead < 0.82)) return 'roul';
  return 'flip';
}
// Phía bứt đi (+1 = bên trái người lừa, −1 = bên phải): kéo cần sang bên nào thì đi bên đó; không kéo thì đi phía
// ngược với đối thủ; đối thủ đứng chính giữa thì đi về phía giữa sân (rộng hơn)
function trickSide(p, q) {
  const [lx, lz] = trickLeft(p.face);
  const jl = input.mx * lx + input.mz * lz;
  if (Math.abs(jl) > 0.35) return Math.sign(jl);
  if (q) { const ql = (q.x - p.x) * lx + (q.z - p.z) * lz; if (Math.abs(ql) > 0.25) return -Math.sign(ql); }
  return p.z * lz <= 0 ? 1 : -1;
}
// Đối thủ bị hớ trong T giây
function trickFool(p, q, kind, side, T) {
  const [lx, lz] = trickLeft(p.face);
  q.fooledUntil = gt + T;
  q.noTouchUntil = Math.max(q.noTouchUntil || 0, gt + T);
  if (kind === 'flip') { q.foolVx = -side * lx * 2.2; q.foolVz = -side * lz * 2.2; }    // ngả theo hướng đẩy giả
  else if (kind === 'roul') { q.foolVx = q.vx * 0.5; q.foolVz = q.vz * 0.5; }           // lao quá đà
  else { q.foolVx = 0; q.foolVz = 0; }                                                  // đứng sững
}
function trickDown() {
  if (!canAct()) return;
  const p = controlled;
  if (gkHandsCtl(p)) { if (gkCanDrop(p)) gkRelease(p, 'drop'); return; }   // (v19c) thủ môn cầm bóng: nút LỪA = ĐẶT BÓNG xuống rê
  if (p.trick || gt < (p.trickCD || 0)) return;                       // đang lừa / chưa hết thời gian chờ
  if (ball.owner === p) { if (!(p.setUntil > gt) && !input.charging && !ball.hands) startTrick(p); }
  else if (!ball.owner && ball.y < 0.45 && incomingBall(p)) startDummy(p);
}
function trickBegin(p, kind, dur, q, ok, side) {
  p.trick = { kind, t0: gt, dur, q, ok, side, f0: p.face, ox: Math.sin(p.face) * 0.4, oz: Math.cos(p.face) * 0.4, hold: false, poked: false };
  // các trường số dưới đây được ghi hình → phát lại bàn thắng vẫn thấy động tác
  p.trickK = TRICK[kind].k; p.trickT0 = gt; p.trickDur = dur; p.trickSide = side; p.trickArr = 0;
  p.trickCD = gt + dur + TRICK_CD; p.lastTrick = kind;
  input.armed = null;
  Sound.touch(0.35);
}
function startTrick(p) {
  const q = trickThreat(p), kind = trickPick(p, q), T = TRICK[kind];
  const d = q ? dist2(p, q) : 9;
  const ok = !q || Math.random() < (TRICK_OK[settings.level] ?? 0.8) * (q.isGK ? 0.7 : 1) * (d < 0.75 ? 0.6 : 1);
  const side = trickSide(p, q);
  trickBegin(p, kind, T.dur, q, ok, side);
  if (q && ok) trickFool(p, q, kind, side, kind === 'nut' ? 0.85 : 0.65);
  if (ok) p.protectUntil = Math.max(p.protectUntil || 0, gt + T.dur);   // lừa đúng lúc: không bị cướp giữa động tác
}
// GIẢ VỜ ĐỠ BÓNG: đường chuyền đang lăn tới con
function startDummy(p) {
  const b = ball, sp = Math.hypot(b.vx, b.vz);
  if (sp < 1.5) return;                                               // bóng gần như dừng: không có gì để "để lăn qua"
  const ux = b.vx / sp, uz = b.vz / sp, along = (p.x - b.x) * ux + (p.z - b.z) * uz;
  if (along < 0.3) return;                                            // bóng đã tới chân / đi qua rồi
  const tReach = clamp(along / sp, 0.05, 1.2);                        // bao lâu nữa bóng tới chỗ con
  let q = null, bd = 3.2;
  for (const o of teams[1 - p.team].players) { const d = dist2(o, p); if (d < bd && !(o.fallen > 0)) { q = o; bd = d; } }
  const ok = !q || Math.random() < (TRICK_OK[settings.level] ?? 0.8) * (q.isGK ? 0.7 : 1);
  trickBegin(p, 'dummy', tReach + 0.55, q, ok, 1);
  const t = p.trick; t.arrive = gt + tReach; t.ux = ux; t.uz = uz; t.lx = uz; t.lz = -ux;   // (lx, lz): bên trái hướng bóng lăn
  p.trickArr = tReach;
  let tLet = tReach + 0.2;                                             // để bóng lăn qua chân, không chạm
  if (q) {
    // đối thủ đứng trên đường bóng sau lưng con: để bóng lăn qua cả đối thủ (~0,7 m), con chạy vòng qua bên cạnh rồi mới đón
    const aq = (q.x - b.x) * ux + (q.z - b.z) * uz, lat = Math.abs((q.x - b.x) * uz - (q.z - b.z) * ux);
    if (aq > along && lat < 1.0) { tLet = Math.max(tLet, clamp((aq + 0.7) / sp, 0, 1.6)); t.around = true; }
    t.side = Math.sign((p.x - q.x) * t.lx + (p.z - q.z) * t.lz) || 1;
  }
  p.noTouchUntil = gt + tLet;
  if (q && ok) trickFool(p, q, 'dummy', 1, tLet + 0.6);
}
// Xỏ háng: khều bóng lăn qua giữa 2 chân đối thủ, tới sau lưng đối thủ ~1,5 m
function trickPoke(p, t) {
  const b = ball, q = t.q, fx = Math.sin(t.f0), fz = Math.cos(t.f0);
  const tx = (q ? q.x : p.x + fx * 1.4) + fx * 1.5, tz = (q ? q.z : p.z + fz * 1.4) + fz * 1.5;
  let dx = tx - b.x, dz = tz - b.z; const dd = Math.hypot(dx, dz) || 1; dx /= dd; dz /= dd;
  const v = 4.8;
  b.owner = null; b.hands = false; b.vx = dx * v; b.vz = dz * v; b.vy = 0; b.y = BALL_R;
  b.wx = b.vz / BALL_R; b.wy = 0; b.wz = -b.vx / BALL_R;
  b.kickId++; b.kickTeam = p.team; b.lastKicker = p; b.passTarget = p; b.aim = null; b.lob = false; b.curl = 0;
  b.blocked.clear(); if (q) b.blocked.add(q);
  const dq = q ? Math.max(0, (q.x - b.x) * dx + (q.z - b.z) * dz) : 0;
  p.noTouchUntil = gt + clamp((dq + 1.4) / v, 0.35, 0.9);   // bóng phải lăn qua khỏi chân đối thủ ~1,4 m con mới chạm lại
  Sound.touch(0.4);
}
// Mỗi bước mô phỏng khi đang lừa: người và bóng đi theo kịch bản của động tác
// Nhịp xoay của động tác quay 360 lấy từ clip người thật (tỉ lệ góc đã xoay tại 21 mốc thời gian đều nhau, đoạn 0,15–1,25 s
// của clip Soccer Spin): xoay chậm lúc đầu, nhanh dần, rồi đều. Dùng chung cho mô phỏng (hướng người, vị trí bóng) và hình
const SPIN_YAW = [0, 0.011, 0.026, 0.082, 0.17, 0.22, 0.315, 0.393, 0.425, 0.477, 0.529, 0.558, 0.624, 0.66, 0.73, 0.794, 0.823, 0.882, 0.942, 0.971, 1];
function spinE(u) { const f = clamp(u, 0, 1) * 20, i = Math.min(19, Math.floor(f)); return SPIN_YAW[i] + (SPIN_YAW[i + 1] - SPIN_YAW[i]) * (f - i); }
function spinDE(u) { const i = Math.min(19, Math.floor(clamp(u, 0, 1) * 20)); return (SPIN_YAW[i + 1] - SPIN_YAW[i]) * 20; }
function trickStep(p, dt) {
  const t = p.trick, u = (gt - t.t0) / t.dur, own = ball.owner === p, s = t.side;
  const f0 = t.f0, fx = Math.sin(f0), fz = Math.cos(f0), [lx, lz] = trickLeft(f0);
  p.trickFace = null; t.hold = false;
  if (t.kind === 'flip' || t.kind === 'roul') {
    if (!own || u >= 1) { endTrick(p); return; }               // mất bóng / đã sút, chuyền giữa chừng / xong động tác
    let vx, vz;
    if (t.kind === 'flip') {
      let bf, bl;
      if (u < 0.45) {
        // rê chậm, má ngoài đẩy bóng sang phía giả (−s)
        vx = fx * 1.6; vz = fz * 1.6; bf = 0.42; bl = -s * 0.32 * Math.sin(u / 0.45 * Math.PI / 2);
      } else {
        // má trong kéo bóng ngược lại, bứt chéo sang phía s (tăng tốc lên 5,4 m/s)
        const w = clamp((u - 0.45) / 0.25, 0, 1), v = 1.6 + 3.8 * w;
        const dx = fx * (1 - w) + (fx * 0.55 + lx * s * 0.83) * w, dz = fz * (1 - w) + (fz * 0.55 + lz * s * 0.83) * w;
        const n = Math.hypot(dx, dz) || 1; vx = dx / n * v; vz = dz / n * v;
        bf = 0.42 + 0.06 * w; bl = -s * 0.32 + s * 0.6 * w;
      }
      t.ox = fx * bf + lx * bl; t.oz = fz * bf + lz * bl;
    } else {
      // xoay 1 vòng về phía s; người và bóng dạt ngang ~1,3 m sang phía s, hơi tiến lên (êm đầu – êm cuối)
      const e = spinE(u), de = spinDE(u) / t.dur;
      vx = (lx * s * 1.3 + fx * 0.45) * de; vz = (lz * s * 1.3 + fz * 0.45) * de;
      p.trickFace = f0 + s * 2 * Math.PI * e;
      t.ox = Math.sin(p.trickFace) * 0.24 + lx * s * 0.12; t.oz = Math.cos(p.trickFace) * 0.24 + lz * s * 0.12;
    }
    p.vx = p.dvx = vx; p.vz = p.dvz = vz;                      // đặt thẳng vận tốc: động tác đúng quỹ đạo, không bị trễ đà
    t.hold = true;
    return;
  }
  if (t.kind === 'nut') {
    if (!t.poked) {
      if (!own) { endTrick(p); return; }
      p.vx = p.dvx = fx * 1.4; p.vz = p.dvz = fz * 1.4; t.ox = fx * 0.4; t.oz = fz * 0.4; t.hold = true;
      if (u >= 0.14) { t.poked = true; t.hold = false; trickPoke(p, t); }
      return;
    }
    if (own || u > 1 + 1.2 / t.dur || (ball.owner && ball.owner !== p)) { endTrick(p); return; }   // đón lại được / hết giờ / bị lấy mất
    const q = t.q, past = !q || (p.x - q.x) * fx + (p.z - q.z) * fz > 0.15;
    if (!past) {
      moveTo(p, q.x + lx * s * 1.0 + fx * 1.0, q.z + lz * s * 1.0 + fz * 1.0, 6.3);     // chạy vòng qua cạnh đối thủ (đích ở quá đối thủ 1 m: không bị chậm lại giữa chừng)
      trickHoldOff(p, t, gt - t.t0 < 1.6);                     // chưa qua khỏi đối thủ: chưa đón bóng, đối thủ còn đang hớ
    } else moveToReceive(p, 6.6);                                 // qua rồi: lao tới đón bóng
    return;
  }
  // GIẢ VỜ ĐỠ BÓNG: đứng đón trên đường bóng → nhấc chân như đỡ, để bóng lăn qua → quay người đuổi theo
  if (own || gt > t.arrive + 2.0 || (ball.owner && ball.owner !== p)) { endTrick(p); return; }
  if (gt < t.arrive - 0.05) moveToReceive(p, 1.5);
  else if (gt < t.arrive + 0.12) {
    p.dvx = p.dvz = 0;
    if (!t.damped) {
      // gầm giày lướt nhẹ qua bóng lúc làm động tác đỡ: bóng chậm lại (≤ 4,5 m/s) để còn đuổi kịp sau khi quay người
      t.damped = true; const b = ball, v = Math.hypot(b.vx, b.vz);
      if (!b.owner && v > 4.5) { const f = Math.max(4.5 / v, 0.65); b.vx *= f; b.vz *= f; b.wx *= f; b.wz *= f; }
    }
  } else if (t.around && t.q && (p.x - t.q.x) * t.ux + (p.z - t.q.z) * t.uz < 0.15) {
    moveTo(p, t.q.x + t.lx * t.side * 1.0 + t.ux * 1.0, t.q.z + t.lz * t.side * 1.0 + t.uz * 1.0, 6.3);   // vòng qua cạnh đối thủ
    trickHoldOff(p, t, gt - t.arrive < 1.5);
  } else moveToReceive(p, 6.6);
}
// Đang chạy vòng qua đối thủ (xỏ háng / giả vờ đỡ bóng): con chưa được chạm bóng (không "hút" bóng từ xa khi còn ngang
// đối thủ); nếu lừa đúng lúc thì đối thủ vẫn còn đang hớ cho tới khi con qua khỏi (tối đa ~1,5 s)
function trickHoldOff(p, t, keepFool) {
  p.noTouchUntil = Math.max(p.noTouchUntil || 0, gt + 0.05);
  if (t.ok && t.q && keepFool) { t.q.fooledUntil = Math.max(t.q.fooledUntil, gt + 0.1); t.q.noTouchUntil = Math.max(t.q.noTouchUntil, gt + 0.1); }
}
function endTrick(p) {
  const t = p.trick;
  if (!t) return;
  p.trick = null; p.trickFace = null;
  if (t.ok && ball.owner === p && state === 'play') {
    const beat = !!t.q;
    showMsg(TRICK[t.kind].name, beat ? 'Qua người!' : '', 0.8);
    if (beat) { matchStats.tricks[p.team]++; Sound.whoosh(); }
  }
}
function clearTricks() { for (const p of allPlayers) { p.trick = null; p.trickFace = null; p.trickK = 0; p.fooledUntil = 0; } }

function slideTackle(p) {
  if (p.tackleCD > 0 || p.fallen > 0 || p.lunge > 0 || ball.owner === p) return;
  if (input.m > 0.2) p.face = Math.atan2(input.mx, input.mz);
  else if (ball.owner || dist2(p, ball) < 8) p.face = Math.atan2(ball.x - p.x, ball.z - p.z);   // tự hướng về bóng
  p.lunge = 0.35; p.tackleCD = 1.0; p.lungeHit = false;
  Sound.touch(0.2);
}

function humanShoot(p, c) {
  if (p.setUntil > gt && p.setType === 'fk' && p.fkWall) {
    // Đá phạt có hàng rào: SÚT VÒNG qua hàng rào tới đúng góc vòng ngắm
    dipShot(p, input.aimZ + gauss() * 0.12, c); matchStats.shots[0]++;
    if (c > 0.6) Sound.whoosh();
    return;
  }
  const fx = Math.sin(p.face), fz = Math.cos(p.face);
  const A = teams[0].dir, gxA = A * HL, vx = gxA - p.x, vz = -p.z, vd = Math.hypot(vx, vz) || 1;
  let tx, tz;
  if (p.x * A > -2 || (fx * vx + fz * vz) / vd > 0.1) {
    // Sút về khung thành đối phương, đúng điểm ngắm (vòng vàng trong khung thành); sút nhẹ thì lệch nhiều hơn
    tx = gxA; tz = input.aimZ + gauss() * 0.16 * (1.3 - c);
  } else { tx = p.x + fx * 10; tz = p.z + fz * 10; }
  // Giữ càng lâu: bóng càng nhanh và càng bổng
  // Giữ đầy thanh lực → SÚT SẤM SÉT: bóng nhanh hơn 12%, kéo theo vệt lửa, màn hình rung nhẹ
  const sup = c >= 0.95;
  const F = feel(), sx = tx - p.x, sz = tz - p.z, sn = Math.hypot(sx, sz) || 1;
  const across = 1 - Math.max(0, (sx * fx + sz * fz) / sn);                      // 0 = sút thẳng hướng mặt, 1 = vuông góc
  const run = clamp(Math.hypot(p.vx, p.vz) / 6, 0, 1);
  tz += gauss() * F.shotSpread * (run * 0.8 + across * 1.2);                       // sút khi đang lao nhanh / chéo người: dễ lệch
  const yWant = clamp(0.25 + 1.25 * c + rand(-1, 1.2) * F.shotSpread + run * across * F.shotSpread, 0.18, 2.1);
  shootAt(p, tx, tz, (15 + 10 * c) * p.shotMul * (sup ? 1.12 : 1), yWant, { power: sup, top: rand(-10, 3) });
  matchStats.shots[0]++;
  if (sup) { Sound.whoosh(); shake = 0.3; showMsg('SÚT SẤM SÉT!', '', 0.7); }
  else if (c > 0.6) Sound.whoosh();
  if (c < 0.3) showHint('power');
}

// Chọn đồng đội theo hướng cần điều khiển (không bấm hướng thì theo hướng mặt)
function pickByDir(p, far, allowGK = false) {
  let dx = input.m > 0.2 ? input.mx : Math.sin(p.face), dz = input.m > 0.2 ? input.mz : Math.cos(p.face);
  const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
  let best = null, bs = -1e9;
  // Chuyền về thủ môn (v19b): chỉ xét thủ môn khi cần / hướng mặt chỉ về phía khung thành nhà
  const back = allowGK && dx * teams[0].dir < -0.35;
  for (const r of teams[0].players) {
    if (r === p || (r.isGK && !back)) continue;
    const rx = r.x - p.x, rz = r.z - p.z, d = Math.hypot(rx, rz) || 1, c = (rx * dx + rz * dz) / d;
    let lane = 0;                           // số đối thủ chắn đường chuyền
    for (const o of teams[1].players) {
      const tp = clamp(((o.x - p.x) * rx + (o.z - p.z) * rz) / (d * d), 0, 1);
      if (Math.hypot(p.x + rx * tp - o.x, p.z + rz * tp - o.z) < 1.0) lane++;
    }
    const sc = c * 2 + (far ? d / 25 : -d / 30) - (far ? 0 : lane * 0.8);
    if (c > 0.1 && sc > bs) { bs = sc; best = r; }
  }
  return { best, dx, dz };
}
/* ---------- LỰC CHUYỀN THEO THỜI GIAN GIỮ NÚT ----------
   Giữ CHUYỀN / BỔNG / KHE để lấy lực (thanh lực đầy sau PASS_FILL giây), thả tay mới đá. w = lực 0..1:
   - Nhấn nhanh (w = 0): bóng vừa đủ tới chân bạn và mạnh hơn bản cũ 15% (bản cũ trông nhẹ: chuyền 8 m bóng rời chân
     chỉ 6,8 m/s, chuyền 16 m: 10 m/s).
   - Giữ đầy (w = 1): tốc độ bóng lúc rời chân gấp PASS_K1 = 1,6 lần mức nhấn nhanh → bóng căng, khó bị cắt,
     nhưng bạn nhận khó khống chế hơn (khống chế hỏng tùy mức độ, bóng quá căng thì không dừng được bóng).
   Vì sao tính qua "tốc độ còn lại lúc tới nơi": các hàm chuyền sẵn có (leadPass / passTo) nhận tốc độ tới nơi rồi tự tìm
   lực đá bằng mô phỏng lăn bóng thật (rollSpeedFor) → giữ nguyên cách đón đầu người đang chạy, chỉ đổi lực.
   Chuyền 1 chạm (bấm trước khi bóng tới) và đội máy vẫn dùng lực vừa đủ như cũ. */
const PASS_FILL = 0.7, PASS_K0 = 1.15, PASS_K1 = 1.6;
function passArrW(d, vArr0, w) {
  const v0 = clamp(rollSpeedFor(d, vArr0) * PASS_K0 * (1 + (PASS_K1 - 1) * clamp(w, 0, 1)), 3, 24);
  const r = rollTo(v0, d);
  return r.reach ? r.v : vArr0;
}
// CHUYỀN SỆT
function humanPass(p, w = 0) {
  const best = pickByDir(p, false, true).best || nearestTeammate(p);
  if (!best) return;
  const d = dist2(p, best);
  leadPass(p, best, passArrW(d, clamp(4.8 + d * 0.12, 5, 8) * p.passMul, w), 0.5);
  p.kickW = w;
  // Chuyền về thủ môn: thủ môn vẫn do máy điều khiển (đón bóng bằng chân rồi chuyền lên) – con giữ bạn vừa chuyền
  if (best.isGK) showHint('backPass', true); else setControlled(best);
}
// CHUYỀN BỔNG / TẠT BÓNG: bóng bay qua đầu đối thủ. Ở gần biên trên phần sân đối phương → tạt vào trước khung thành
/* ---------- TẠT BÓNG – ĐÁNH ĐẦU (v19c) ----------
   Đo trên bản v19b (40 quả tạt mỗi loại sân, con bấm SÚT khi bóng bay tới): sân 5 chỉ 30% quả tạt được đánh đầu, hậu vệ
   đội bạn phá 55%; sân 7 được đánh đầu 85%. Không bấm gì: 0% (cầu thủ hãm ngực). Nguyên nhân: chỉ tạt được cho số 10; bóng
   nhắm rơi chạm đất trước khung thành nên chỉ đi qua tầm đầu ~0,1 s; không ai băng vào vòng cấm; thủ môn bạn luôn lao ra.
   Cải tiến:
   • Vùng tạt (cánh, 1/3 sân đối phương): nút BỔNG đổi thành TẠT, vòng cam trên sân chỉ chỗ sẽ tạt tới.
   • 3 điểm tạt: CỘT GẦN / CHẤM PHẠT ĐỀN / CỘT XA. Không bấm hướng hoặc chạy thẳng về khung thành: chọn điểm mà đồng đội tới
     sớm hơn đối phương nhiều nhất; kéo cần ngang sân sang phía bên kia = cột xa; kéo lùi = chấm phạt đền; kéo ra phía
     biên = cột gần. Người nhận = đồng đội tới điểm đó sớm nhất (không chỉ số 10).
   • Bóng đi qua điểm hẹn đúng TẦM ĐẦU (CROSS_Y = 1,45 m) ở nhánh rơi xuống (crossTo); chạm nhanh: tạt căng (đỉnh 2,6–3,6 m),
     giữ lâu: tạt bổng (đỉnh cao hơn tới 30%).
   • Chạy chỗ: đội nhà có bóng ở vùng tạt → các bạn tuyến giữa / trên (hậu vệ ở lại bọc lót) chờ ngoài các điểm tạt 2–3 m,
     bóng tạt đi thì băng vào điểm (crossRuns).
   • Thủ môn đội bạn chỉ lao ra khi chạy tới kịp chỗ bóng rơi xuống tầm với (gkClaimPoint), không thì đứng vạch.
   • Đánh đầu giữ như cũ (anh Nam chọn): bấm SÚT – đánh đầu về khung thành, CHUYỀN – đánh đầu chuyền; không bấm thì hãm ngực. */
const CROSS_Y = 1.45;
const crossZone = (p) => !!p && !p.isGK && p.x * p.t.dir > HL - (F7 ? 16 : 12) && Math.abs(p.z) > (F7 ? 5 : 3.5);
// 3 điểm tạt theo cánh đang có bóng (s = dấu z của người tạt): [cột gần, chấm phạt đền, cột xa]
function crossSpots(t, s) {
  const X = (d) => t.dir * (HL - d);
  return F7 ? [{ k: 'gan', x: X(3.5), z: s * 1.6 }, { k: 'giua', x: X(7.5), z: -s * 0.6 }, { k: 'xa', x: X(4.2), z: -s * 3.4 }]
    : [{ k: 'gan', x: X(2.6), z: s * 1.1 }, { k: 'giua', x: X(5.2), z: -s * 0.4 }, { k: 'xa', x: X(3.0), z: -s * 2.6 }];
}
// Đỉnh đường bay và thời gian bay ước lượng của quả tạt quãng d (lên tới đỉnh h rồi rơi xuống CROSS_Y, cộng 5% vì sức cản)
const crossApex = (d, w = 0) => clamp(2.2 + d * 0.07, 2.6, 3.6) * (1 + 0.3 * clamp(w, 0, 1));
function crossT(d, w = 0) { const h = crossApex(d, w), g = PHY.g; return (Math.sqrt(2 * Math.max(0.1, h - 0.15) / g) + Math.sqrt(2 * Math.max(0.05, h - CROSS_Y) / g)) * 1.05; }
// Chọn điểm tạt + người nhận. Thời gian tới điểm: đồng đội 5,5 m/s; hậu vệ đội bạn 5 m/s; thủ môn đội bạn theo tốc độ lao
// ra bắt bóng bổng (gkSpeed × 1,4) cộng 0,4 s đọc đường bóng và giữ khoảng an toàn. Người nhận không kịp tới điểm trước bóng (mất ~0,35 s tăng
// tốc) thì điểm hẹn dời về phía bạn ấy, đúng chỗ bạn ấy chạy tới kịp → bóng tới vừa tầm đầu ở đúng chỗ bạn ấy đứng
function crossPick(p, w = 0) {
  const t = p.t, s = Math.sign(p.z) || 1, spots = crossSpots(t, s), oppT = teams[1 - t.idx];
  const info = spots.map((sp) => {
    let r = null, dr = 1e9, td = 1e9;
    for (const q of t.players) { if (q === p || q.isGK) continue; const d = Math.hypot(q.x - sp.x, q.z - sp.z); if (d < dr) { dr = d; r = q; } }
    for (const o of oppT.players) {
      const d = o.isGK ? Math.hypot(o.x - sp.x, o.z - sp.z) / (oppT.ai.gkSpeed * 1.4) + 0.4 : Math.hypot(o.x - sp.x, o.z - sp.z) / 5;
      if (d < td) td = d;
    }
    const T = crossT(Math.hypot(sp.x - ball.x, sp.z - ball.z), w), R = Math.max(0, T - 0.35) * 5.5;
    let spot = sp;
    if (r && dr > R) { const k = R / dr; spot = { k: sp.k, x: r.x + (sp.x - r.x) * k, z: r.z + (sp.z - r.z) * k }; }
    return { spot, base: sp, r, ta: dr / 5.5, td, late: Math.max(0, dr - R) / 5.5 };
  });
  let k = -1;
  if (!demo && p === controlled && input.m > 0.3) {
    const ux = input.mx * t.dir, uz = -input.mz * s;   // ux > 0: đẩy về phía khung thành; uz > 0: ngang sân sang phía bên kia
    k = ux < -0.35 ? 1 : uz > 0.55 ? 2 : uz < -0.55 ? 0 : -1;
  }
  if (k < 0) {
    let bs = -1e9;
    info.forEach((q, i) => { const sc = q.td - q.ta - 2 * q.late + (i === 2 ? 0.25 : 0); if (q.r && sc > bs) { bs = sc; k = i; } });
  }
  return info[Math.max(0, k)];
}
// Tạt tới điểm hẹn (mx, mz): bóng đi qua điểm hẹn ở độ cao CROSS_Y khi đang rơi xuống. Tìm điểm chạm đất nằm sau điểm hẹn
// (độ lùi D) bằng cách bay thử: đường rơi gần thẳng nên độ cao tại điểm hẹn ≈ tỉ lệ với D → D ← D·CROSS_Y / y (5 lần lặp)
function crossTo(p, mx, mz, receiver, w = 0) {
  const b = ball, top = -12;
  const dx = mx - b.x, dz = mz - b.z, dM = Math.max(1, Math.hypot(dx, dz)), ux = dx / dM, uz = dz / dM;
  const h = crossApex(dM, w);
  let D = 1.6, sol = solveLob(dM + D, h, b.y, top);
  for (let it = 0; it < 5; it++) {
    const r = probe(sol.vh, sol.vy, b.y, top, 0, dM, true);
    if (!r.reach || r.y < 0.05) D += 0.8;               // bóng rơi chạm đất trước điểm hẹn: lùi điểm chạm đất ra xa hơn
    else { if (Math.abs(r.y - CROSS_Y) < 0.05) break; D = clamp(D * CROSS_Y / r.y, 0.3, 7); }
    sol = solveLob(dM + D, h, b.y, top);
  }
  kick(p, b.x + ux * (dM + D), b.z + uz * (dM + D), sol.vh, sol.vy, receiver, { aim: { x: mx, z: mz }, lob: true, spin: { top, side: 0 } });
  b.cross = b.kickId; b.crossSide = Math.sign(p.z) || 1;
  return sol.T;
}
// Chạy chỗ đón bóng tạt (chỉ đội của con): trả về Map cầu thủ → điểm chạy tới, hoặc null
function crossRuns(t) {
  if (demo || t.idx !== 0 || state !== 'play') return null;
  const b = ball, o = b.owner;
  let s, carrier = null, flight = false;
  if (o && o.team === t.idx && crossZone(o)) { carrier = o; s = Math.sign(o.z) || 1; }
  else if (!o && b.cross === b.kickId && b.kickTeam === t.idx) { s = b.crossSide || 1; flight = true; }
  else return null;
  const spots = crossSpots(t, s), map = new Map(), dir = t.dir;
  const cand = t.players.filter((q) => !q.isGK && q !== carrier && q !== b.passTarget && q !== controlled && q.role.line !== 'D');
  for (const k of [0, 2, 1]) {                            // cột gần, cột xa, chấm phạt đền
    if (!cand.length) break;
    const sp = spots[k];
    let bi = -1, bd = 1e9;
    cand.forEach((q, i) => { const d = Math.hypot(q.x - sp.x, q.z - sp.z); if (d < bd) { bd = d; bi = i; } });
    if (bi < 0 || bd > (F7 ? 28 : 20)) continue;
    const q = cand.splice(bi, 1)[0];
    // chờ ngoài điểm 2,3 m (sân 7: 3 m) về phía giữa sân; bóng tạt đi mới băng vào → hậu vệ khó kèm
    const back = k === 1 ? 0 : (F7 ? 3 : 2.3);
    map.set(q, flight ? { x: sp.x, z: sp.z, k: 1.15 } : { x: sp.x - dir * back, z: sp.z * 0.8, k: 0.95 });
  }
  return map;
}
// Thủ môn có kịp ra bắt quả bóng bổng không? Tính (bỏ qua sức cản) lúc bóng rơi xuống tầm với 1,9 m và chỗ đó; chỗ đó trong
// vòng cấm, cách khung thành ≤ 5 m (sân 7: 6,5 m) và thủ môn chạy tới sớm hơn bóng ≥ 0,1 s (gkSpeed × 1,4, cộng 0,3 s đọc
// đường bóng) thì ra bắt, không thì đứng vạch. Bóng tạt vừa tầm đầu vào cột xa / chấm phạt đền thường không kịp → tiền đạo có cơ hội.
function gkClaimPoint(p, t) {
  const b = ball, gx = -t.dir * HL, g = PHY.g;
  let tr = 0;
  if (b.y > 1.9 || b.vy > 0) { const disc = b.vy * b.vy + 2 * g * (b.y - 1.9); tr = disc > 0 ? (b.vy + Math.sqrt(disc)) / g : 0; }
  const px = b.x + b.vx * tr, pz = b.z + b.vz * tr;
  if (!inPenArea(px, pz, t.idx) || Math.hypot(px - gx, pz) > (F7 ? 6.5 : 5)) return null;
  const tg = Math.hypot(px - p.x, pz - p.z) / (t.ai.gkSpeed * 1.4) + 0.3;
  return tg <= tr - 0.1 ? { x: px, z: pz } : null;
}
// Phòng ngự quả tạt đang bay (đội bị tạt): hậu vệ gần người nhận nhất chạy tới đứng chắn trước điểm hẹn (lệch 0,7 m về phía
// khung thành nhà) để tranh đánh đầu; các bạn còn lại kèm sát những cầu thủ đối phương đang băng vào vòng cấm.
// Vì sao: trước đây lúc bóng bổng đang bay không ai có bóng nên hậu vệ thôi kèm người, dạt về đội hình → tiền đạo đánh đầu
// gần như không bị tranh chấp (đo sân 7: hậu vệ chỉ phá được 1–3 / 40 quả tạt)
function crossDefense(t) {
  const b = ball;
  if (b.owner || b.cross !== b.kickId || b.kickTeam === t.idx || !b.aim || state !== 'play') return null;
  const gx = -t.dir * HL, map = new Map(), free = t.players.filter((q) => !q.isGK && !(!demo && q === controlled));
  const take = (x, z, tx, tz, k) => {
    let bi = -1, bd = 1e9; free.forEach((q, i) => { const d = Math.hypot(q.x - x, q.z - z); if (d < bd) { bd = d; bi = i; } });
    if (bi >= 0 && bd < 12) map.set(free.splice(bi, 1)[0], { x: tx, z: tz, k });
  };
  const goalSide = (x, z, d) => { const ux = gx - x, uz = -z, n = Math.hypot(ux, uz) || 1; return [x + ux / n * d, z + uz / n * d]; };
  const [mx, mz] = goalSide(b.aim.x, b.aim.z, 0.7);
  take(b.aim.x, b.aim.z, mx, mz, 1.15);                     // tranh bóng ở điểm hẹn
  for (const o of teams[1 - t.idx].players) {               // kèm các cầu thủ đang băng vào vòng cấm
    if (o.isGK || o === b.passTarget || !inPenArea(o.x, o.z, t.idx)) continue;
    const [ox, oz] = goalSide(o.x, o.z, 0.8); take(o.x, o.z, ox, oz, 1.05);
  }
  return map;
}
function humanLob(p, w = 0) {
  const { best, dx, dz } = pickByDir(p, true);
  if (crossZone(p)) {
    // TẠT BÓNG (v19c): tới điểm đã chọn (vòng cam), bóng tới vừa tầm đầu bạn nhận; giữ lâu thì tạt bổng cao hơn
    const c = crossPick(p, w);
    if (c && c.r) { crossTo(p, c.spot.x, c.spot.z, c.r, w); p.kickW = 1; setControlled(c.r); showHint('header', true); return; }
  }
  // có bạn nhận: giữ lâu thì bóng bay cao hơn và rơi xa hơn về phía trước bạn đang chạy
  if (best) { lobLead(p, best, 0.6 + 0.5 * w, 1 + 0.35 * w); p.kickW = 1; setControlled(best); }
  else {                                                     // không có ai: phất bóng lên, giữ lâu thì đi xa hơn (11 → 18 m)
    const L = 11 + 7 * w;
    lobTo(p, clamp(p.x + dx * L, -HL + 1, HL - 1), clamp(p.z + dz * L, -HW + 1, HW - 1), null, 1 + 0.2 * w); p.kickW = 1;
  }
}
/* ---------- CHỌC KHE (v19b) ----------
   Bản cũ: điểm rơi cố định 5–9 m trước mặt bạn nhận theo hướng khung thành, bóng tới nơi chỉ còn 3,2 m/s → bóng lăn chậm,
   hậu vệ thừa thời gian cắt (đo 50 tình huống có 2 hậu vệ chắn trước bạn nhận: chỉ 16–20% tới được chân bạn).
   Bản mới: với mỗi bạn ở phía trước theo hướng cần, thử nhiều điểm rơi – theo hướng khung thành, thẳng dọc sân, theo hướng
   bạn đang băng lên; cách bạn 2,5 m tới 6–12 m (giữ nút lâu thì xa hơn; sân 7 xa hơn 35%) – rồi chọn điểm có
   (giá trị × an toàn) cao nhất:
   - lực đá: bóng tới điểm rơi đúng lúc bạn chạy tới, vẫn còn đà ≥ 2,5–4 m/s (giữ lâu = căng hơn) → khó bị cắt;
   - an toàn: đối thủ có kịp chạy ra cắt ngang đường bóng, hay tới điểm rơi trước bạn không (passSafety – cách máy chấm
     đường chuyền);
   - giá trị: tiến lên được bao nhiêu + cơ hội sút ở điểm rơi.
   Ước lượng nhanh bóng lăn chậm dần đều ROLL_A (để thử được ~20 điểm rơi trong 1 lần bấm); lực đá thật vẫn tính lại bằng
   mô phỏng lăn bóng (passTo → rollSpeedFor). */
const ROLL_A = 1.0;
function throughPlan(p, r, w) {
  const dir = p.t.dir, oppT = teams[1 - p.team], b = ball;
  let gx = dir * HL - r.x, gz = -r.z * 0.4; const gn = Math.hypot(gx, gz) || 1; gx /= gn; gz /= gn;
  const dirs = [[gx, gz], [dir, 0]], rs = Math.hypot(r.vx, r.vz);
  if (rs > 1.5 && r.vx * dir > 0.3 * rs) dirs.push([r.vx / rs, r.vz / rs]);         // hướng bạn đang băng lên
  const Lmax = (6 + 6 * w) * FK, vMin = (2.5 + 1.5 * w) * (p.passMul || 1);
  let best = null;
  for (const [ux, uz] of dirs) {
    for (let L = 2.5; L <= Lmax + 0.01; L += 1.5) {
      const tx = clamp(r.x + ux * L, -HL + 1.5, HL - 1.5), tz = clamp(r.z + uz * L, -HW + 1, HW - 1);
      const d = Math.hypot(tx - b.x, tz - b.z);
      if (d < 3) continue;
      // bóng tới cùng lúc với bạn (T = thời gian bạn chạy tới); còn quá ít đà thì đá căng hơn, bóng tới sớm hơn một chút
      const T = Math.max(0.4, 0.2 + Math.hypot(tx - r.x, tz - r.z) / 5.5);
      let v0 = (d + 0.5 * ROLL_A * T * T) / T, va = v0 - ROLL_A * T;
      if (va < vMin) { va = vMin; v0 = Math.sqrt(va * va + 2 * ROLL_A * d); }
      if (v0 > 20) continue;
      const safe = passSafety(p, tx, tz, (v0 + va) / 2, r, oppT);
      const value = 0.15 + (tx - p.x) * dir * 0.05 + shotQuality(tx, tz, dir, oppT) * 1.4;
      const score = value * safe;
      if (!best || score > best.score) best = { r, tx, tz, va, score, safe };
    }
  }
  return best;
}
// CHỌC KHE: chuyền vào khoảng trống phía trước mặt đồng đội để bạn chạy tới nhận (xét mọi bạn phía trước theo hướng cần)
function humanThrough(p, w = 0) {
  const { best, dx, dz } = pickByDir(p, false);
  let plan = null;
  for (const r of teams[0].players) {
    if (r === p || r.isGK) continue;
    const rx = r.x - p.x, rz = r.z - p.z, d = Math.hypot(rx, rz) || 1;
    if ((rx * dx + rz * dz) / d < 0.42) continue;                    // lệch quá ~65° so với hướng cần: bỏ qua
    const pl = throughPlan(p, r, w);
    if (pl && (!plan || pl.score > plan.score)) plan = pl;
  }
  if (!plan) { const r0 = best || nearestTeammate(p); if (r0) plan = throughPlan(p, r0, w); }
  if (plan) humanThroughTo(p, plan.r, w, plan); else humanPass(p, w);
}
function humanThroughTo(p, r, w = 0, plan = null) {
  const pl = plan || throughPlan(p, r, w);
  if (!pl) { humanPass(p, w); return; }
  passTo(p, pl.tx, pl.tz, pl.va, pl.r, { aim: { x: pl.tx, z: pl.tz } });
  p.kickW = 0.5 + 0.5 * w;
  setControlled(pl.r);
}

/* ---------- Bóng đang tới, lệnh "1 chạm", đá bóng chết theo mũi tên ---------- */
// Bóng đang bay / lăn tới cầu thủ con điều khiển? (đường chuyền cho con, bóng bổng rơi gần con, bóng trên không đang tới gần)
function incomingBall(p) {
  const b = ball;
  if (!p || b.owner || state !== 'play') return false;
  if (b.passTarget === p) return true;
  if (b.lob && b.aim && b.y > 0.5 && Math.hypot(b.aim.x - p.x, b.aim.z - p.z) < 4) return true;
  if (b.y > 0.9 && Math.hypot(b.vx, b.vz) > 2 && Math.hypot(b.x - p.x, b.z - p.z) < 4) return (p.x - b.x) * b.vx + (p.z - b.z) * b.vz > 0;
  return false;
}
// Đặt lệnh "1 chạm": bấm trước khi bóng tới, bóng tới là cầu thủ đá luôn (đánh đầu / vô lê / chuyền 1 chạm)
function arm(kind) {
  input.armed = { kind, kickId: ball.kickId, at: gt };
  Sound.touch(0.2);
  showHint('armed', true);
}
// Lệnh đang chờ: 'shot' | 'pass' | null. Hết hiệu lực khi đường bóng đổi (có người khác chạm bóng) hoặc sau 3 giây
function armedKind() {
  const a = input.armed;
  if (!a) return null;
  if (a.kickId !== ball.kickId || gt - a.at > 3) { input.armed = null; return null; }
  return a.kind;
}
// SÚT / CHUYỀN 1 CHẠM khi bóng sệt tới chân
function oneTouch(p) {
  if (input.armed.kind === 'pass') { humanPass(p); return; }
  // Sút luôn về khung thành: kéo cần lên / xuống để chọn góc, không chọn thì sút góc xa thủ môn
  const gk = teams[1].players[0];
  const side = Math.abs(input.mz) > 0.3 ? Math.sign(input.mz) : (gk.z > 0 ? -1 : 1);
  shootAt(p, teams[0].dir * HL, side * rand(0.7, GOAL_HW - 0.4) + gauss() * 0.2, rand(19, 22) * p.shotMul, rand(0.3, 1.5), { top: rand(-8, 3) });
  matchStats.shots[0]++; Sound.whoosh(); showMsg('SÚT 1 CHẠM!', '', 0.6);
}
// Không cho mũi tên chỉ ra ngoài sân khi đá biên / phạt góc (đá bóng ra ngoài là mất lượt)
function clampSetDir(p, ang) {
  let dx = Math.sin(ang), dz = Math.cos(ang);
  const fx = Math.sin(p.face) || 1, fz = Math.cos(p.face) || 1;
  // Kéo cần chỉ ra ngoài: ép mũi tên nằm sát đường biên, nghiêng về phía mũi tên đang chỉ (không lật ngược)
  if (p.setType === 'in' || p.setType === 'corner') {
    const sz = Math.sign(ball.z) || 1;
    if (dz * sz > -0.12) { dz = -0.12 * sz; if (Math.abs(dx) < 0.3) dx = Math.sign(dx || fx) * 0.99; }
  }
  if (p.setType === 'corner') {
    const sx = Math.sign(ball.x) || 1;
    if (dx * sx > -0.12) { dx = -0.12 * sx; if (Math.abs(dz) < 0.3) dz = Math.sign(dz || fz) * 0.99; }
  }
  return Math.atan2(dx, dz);
}
// Đích của quả bóng chết theo MŨI TÊN: bạn cùng đội nằm trong hướng mũi tên (lệch ≤ 20°);
// không có ai thì là điểm cách bóng 10 m theo mũi tên (vòng tròn trắng)
function setAim(p) {
  const b = ball, dx = Math.sin(p.face), dz = Math.cos(p.face);
  let mate = null, bs = -1e9;
  for (const r of p.t.players) {
    if (r === p || r.isGK) continue;
    const rx = r.x - b.x, rz = r.z - b.z, d = Math.hypot(rx, rz) || 1, c = (rx * dx + rz * dz) / d;
    if (c < 0.94 || d < 2) continue;
    const sc = c * 4 - d / 25;
    if (sc > bs) { bs = sc; mate = r; }
  }
  if (mate) return { mate, tx: mate.x, tz: mate.z };
  return { mate: null, tx: clamp(b.x + dx * 10, -HL + 0.6, HL - 0.6), tz: clamp(b.z + dz * 10, -HW + 0.6, HW - 0.6) };
}
// Con đá bóng chết: CHUYỀN (sệt) / BỔNG / KHE đi đúng theo mũi tên (sân 7: ném biên theo mũi tên)
function humanSetKick(p, kind, w = 0) {
  if (gkHandsCtl(p)) { gkRelease(p, kind, w); return; }   // (v19c) thủ môn cầm bóng hết giờ chờ: tự ném theo mũi tên
  const a = setAim(p), r = a.mate;
  if (isThrowIn(p)) { startThrowIn(p, { kind, w, r, aim: a }); return; }
  if (kind === 'lob') {
    // Phạt góc tạt vào vòng cấm (v19c): bóng tới vừa tầm đầu bạn nhận (bấm SÚT khi bóng bay tới để đánh đầu)
    if (r && p.setType === 'corner' && inPenArea(r.x, r.z, 1 - p.team)) { crossTo(p, r.x + r.vx * 0.5, r.z + r.vz * 0.5, r, w); setControlled(r); showHint('header', true); }
    else if (r) { lobLead(p, r, 0.6 + 0.5 * w, 1 + 0.35 * w); setControlled(r); }
    else {                                                   // mũi tên không chỉ vào ai: giữ lâu thì bóng đi xa hơn theo mũi tên
      const k = 1 + 0.5 * w, b = ball;
      lobTo(p, clamp(b.x + (a.tx - b.x) * k, -HL + 1, HL - 1), clamp(b.z + (a.tz - b.z) * k, -HW + 1, HW - 1), null, 1 + 0.2 * w);
    }
    p.kickW = 1;
    return;
  }
  if (r && kind === 'through') { humanThroughTo(p, r, w); return; }
  if (r) { const d = dist2(p, r); leadPass(p, r, passArrW(d, clamp(4.8 + d * 0.12, 5, 8) * p.passMul, w), 0.5); p.kickW = w; setControlled(r); }
  else { const d = Math.hypot(a.tx - ball.x, a.tz - ball.z); passTo(p, a.tx, a.tz, passArrW(d, 2.5, w), null, { aim: { x: a.tx, z: a.tz } }); p.kickW = w; }
}

const canAct = () => !(demo || state !== 'play' || paused || !controlled || (pso && ball.owner !== controlled));
function shootDown() {
  if (!canAct()) return;
  if (isThrowIn(controlled)) return;        // ném biên: không có nút SÚT
  if (gkHandsCtl(controlled)) { if (gkCanPunt(controlled)) passHold('punt'); return; }   // (v19c) thủ môn cầm bóng: SÚT = PHÁT BÓNG
  input.shootAt = gt;                       // dùng cho đánh đầu: bấm SÚT khi bóng bổng bay tới
  if (ball.owner === controlled) {
    input.charging = true; input.charge = 0; input.pCharging = null;
    if (controlled.setUntil > gt && controlled.setType === 'pen') return;   // phạt đền: giữ nguyên góc con đã chọn
    showHint('aim');
    // Điểm ngắm ban đầu = kéo dài hướng đang chạy tới vạch khung thành (sút theo hướng chạy như ngoài đời);
    // nếu hướng đó trượt khung thành hoặc trúng người thủ môn thì chọn góc xa thủ môn
    const c = controlled, gk = teams[1].players[0], fx = Math.sin(c.face), fz = Math.cos(c.face);
    let az = (gk.z > 0 ? -1 : 1) * (GOAL_HW - 0.45);
    const A = teams[0].dir;
    if (fx * A > 0.2) { const zz = c.z + fz / fx * (A * HL - c.x); if (Math.abs(zz) < GOAL_HW + 1 && Math.abs(zz - gk.z) > 0.6) az = clamp(zz, -(GOAL_HW - 0.3), GOAL_HW - 0.3); }
    input.aimZ = az;
  }
  else if (incomingBall(controlled)) arm('shot');   // bóng đang bay tới: đặt lệnh đánh đầu / sút 1 chạm
  else standTackle(controlled);             // không có bóng: nút SÚT thành nút CƯỚP
}
function shootUp() {
  if (input.pCharging === 'punt') { passRelease('punt'); return; }   // (v19c) thả nút PHÁT BÓNG
  if (!input.charging) return;
  input.charging = false;
  if (ball.owner === controlled && state === 'play' && !paused) humanShoot(controlled, Math.min(1, input.charge));
}
// Đang tới lượt cầu thủ c đá bóng chết? (đá biên, phạt góc, đá phạt, phạt đền)
const atSetPiece = (c) => !!(c && ball.owner === c && c.setUntil > gt);
// Sân 7: cầu thủ p đang cầm bóng chờ ném biên?
const isThrowIn = (p) => !!(TI && p && p.setType === 'in' && p.setUntil > gt && ball.owner === p);

/* ---------- THỦ MÔN ĐỘI NHÀ DO CON ĐIỀU KHIỂN (v19c) ----------
   Thủ môn đội nhà có bóng thì game chuyển quyền điều khiển cho con (autoSwitch); bóng rời thủ môn thì chuyển sang bạn
   nhận / bạn gần bóng nhất, thủ môn lại do máy điều khiển.
   • Bóng dưới chân (đồng đội chuyền về, hoặc con đã ĐẶT BÓNG xuống): chơi như cầu thủ thường – rê, CHUYỀN, BỔNG, KHE, SÚT
     phá bóng. Luật chuyền về: bóng do đồng đội cố ý đá về thì không được bắt bằng tay (b.handBan, đã có từ trước).
   • Bóng trên tay (bắt được bóng; phát bóng): đứng yên, kéo cần xoay mũi tên (lúc đầu tự bám bạn trống nhất), rồi bấm
       NÉM (nút CHUYỀN)    – ném 1 tay qua đầu tới chân bạn mũi tên chỉ (giữ = mạnh hơn); không chỉ ai: tới vòng trắng
       NÉM XA (nút BỔNG)   – ném bổng qua đầu đối thủ (giữ = xa hơn, tối đa ~22 m – sức ném của trẻ)
       PHÁT BÓNG (nút SÚT) – thả bóng xuống ngang gối rồi vô lê lên phía trên 18–28 m (giữ = xa hơn)
       ĐẶT BÓNG (nút LỪA)  – đặt bóng xuống chân để tự rê
     Đếm ngược 8 giây như bóng chết; hết giờ thì tự ném theo mũi tên.
   • Luật: bóng đã rời tay thủ môn (đặt xuống, ném, phát) thì thủ môn không được chạm tay lại cho tới khi cầu thủ khác chạm
     bóng (b.dropBy). Phát bóng futsal (sân 5) phải ném bằng tay (Luật Futsal – Luật 16 Phát bóng) → chỉ có NÉM, NÉM XA;
     sân 7 có thêm PHÁT BÓNG; lúc phát bóng không có ĐẶT BÓNG. */
const GK_HOLD_T = 8;
const gkHandsCtl = (c) => !!(c && !demo && c === controlled && c.isGK && ball.owner === c && ball.hands);
const gkGoalKick = (c) => c.setType === 'gk' && c.setUntil > gt;
const gkCanPunt = (c) => F7 || !gkGoalKick(c);
const gkCanDrop = (c) => !gkGoalKick(c);
function gkHoldStart(p, type) {
  p.setType = type; p.setUntil = gt + GK_HOLD_T + (p.dive > 0 || p.down > 0 ? 1 : 0);
  p.spAuto = gkThrowTarget(p); p.gkPlan = null;
}
function gkRelease(p, kind, w = 0) {
  const b = ball;
  if (p.throwAt || p.dive > 0 || p.down > 0 || b.owner !== p || !b.hands || state !== 'play') return;
  w = clamp(w || 0, 0, 1);
  const a = setAim(p), r = a.mate, fx = Math.sin(p.face), fz = Math.cos(p.face);
  if (kind === 'drop') {                                   // ĐẶT BÓNG xuống chân, ngay trước mặt
    if (!gkCanDrop(p)) return;
    b.hands = false; b.dropBy = p; p.setUntil = 0; p.spAuto = null; p.protectUntil = gt + 0.5;
    b.x = p.x + fx * 0.45; b.z = p.z + fz * 0.45; b.y = BALL_R; b.vx = b.vy = b.vz = 0;
    if (!demo) Sound.touch(0.3);
    return;
  }
  if (kind === 'punt') {                                   // PHÁT BÓNG: thả bóng xuống ngang gối rồi vô lê lên phía trên
    if (!gkCanPunt(p)) return;
    b.hands = false; b.y = 0.5;
    if (r && dist2(p, r) > 9) { lobLead(p, r, 0.6 + 0.3 * w, 1.25 + 0.25 * w); if (!demo) setControlled(r); }
    else {
      const L = 18 + 10 * w;
      lobTo(p, clamp(b.x + fx * L, -HL + 1, HL - 1), clamp(b.z + fz * L, -HW + 1, HW - 1), null, 1.3 + 0.2 * w);
    }
    b.dropBy = p; p.kickK = KK.shot; p.kickW = 1;
    return;
  }
  // NÉM / NÉM XA: vung tay qua đầu (động tác ném của thủ môn), bóng rời tay sau THROW_REL giây – xem gkThrowNow
  p.gkPlan = { kind: kind === 'lob' ? 'lob' : 'pass', w, r, tx: a.tx, tz: a.tz };
  p.throwStart = gt; p.throwAt = gt + THROW_REL; p.spAuto = null;
  p.setUntil = Math.max(p.setUntil, p.throwAt + 0.05);
}
function gkThrowNow(p) {
  const P = p.gkPlan, b = ball;
  p.throwAt = 0; p.gkPlan = null;
  if (!P || b.owner !== p || !b.hands || state !== 'play') return;
  if (b.y < 1) b.y = 1.25;                                 // bóng rời tay ở độ cao vai
  const lob = P.kind === 'lob', w = P.w, r = P.r;
  let tx, tz, apex;
  if (r) {
    const d = Math.hypot(r.x - b.x, r.z - b.z);
    if (!lob && d < 16) {                                  // ném căng tới chân bạn (như thủ môn máy ném), tới nơi ngang gối
      shootAt(p, r.x + r.vx * 0.4, r.z + r.vz * 0.4, clamp(8 + d * 0.3, 9, 13) * (1 + 0.15 * w), 0.35, { receiver: r, top: -5, hand: true });
      b.thrId = b.kickId; b.dropBy = p; p.kickT = 0; p.kickK = 0;
      if (!demo) setControlled(r);
      return;
    }
    const lead = 0.6 + 0.5 * w; tx = r.x + r.vx * lead; tz = r.z + r.vz * lead; apex = lob ? 3.2 + 1.3 * w : 2.4 + 0.6 * w;
  } else {                                                 // mũi tên không chỉ vào ai: tới vòng trắng (giữ lâu = xa hơn)
    const k = (lob ? 1.3 : 0.9) + 0.6 * w; tx = b.x + (P.tx - b.x) * k; tz = b.z + (P.tz - b.z) * k; apex = lob ? 3.4 + w : 2.2;
  }
  const maxD = (lob ? 14 : 10) + 8 * w, dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz) || 1;
  if (d > maxD) { tx = b.x + dx / d * maxD; tz = b.z + dz / d * maxD; }
  throwTo(p, clamp(tx, -HL + 0.5, HL - 0.5), clamp(tz, -HW + 0.5, HW - 0.5), r, apex);
  b.dropBy = p;
  if (r && !demo) setControlled(r);
}
// Thủ môn do con điều khiển đang vung tay ném: tới lúc thì cho bóng rời tay (gọi trước khi cập nhật bóng)
function gkThrowTick() { const o = ball.owner; if (o && o.isGK && o.gkPlan && o.throwAt && gt >= o.throwAt) gkThrowNow(o); }
function gkKeyHelp(P, D) {
  return `⬅⬆➡⬇ xoay mũi tên • giữ K ném • J ném xa${P ? ' • giữ SPACE phát bóng' : ''}${D ? ' • U đặt bóng xuống rê' : ''} (giữ lâu = xa)`;
}
function gkBanner(type, T, arrows) {
  const P = type === 'gkh' || F7, D = type === 'gkh';
  return T ? `Kéo cần xoay <b>mũi tên</b> · <b>NÉM</b> / <b>NÉM XA</b>${P ? ' · <b>PHÁT BÓNG</b>' : ''}${D ? ' · <b>ĐẶT BÓNG</b> để rê' : ''}`
    : `${arrows} xoay mũi tên · ${K('K')} ném · ${K('J')} ném xa${P ? ` · ${K('SPACE')} phát bóng` : ''}${D ? ` · ${K('U')} đặt bóng` : ''}`;
}

/* ---------- NÉM BIÊN (sân 7 người) ----------
   Bấm ném (CHUYỀN / BỔNG / KHE, giữ lâu = xa) → người ném vung tay qua đầu, bóng rời tay sau (TI_REL − TI_HOLD) / TI_K giây
   ở độ cao ~1,2 m ngay trước mặt (đã vào trong sân), bay vòng cung rồi rơi đúng điểm định ném. Tầm ném của trẻ có hạn:
   ném tới chân 8–14 m, ném bổng 11–17 m (giữ đầy nút). Bóng ném chưa ai chạm mà bay thẳng vào khung thành thì không tính bàn. */
function startThrowIn(p, plan) {
  if (p.tiT0) return;                                     // đang vung tay ném rồi
  if (plan.turn && plan.r) p.face = clampSetDir(p, Math.atan2(plan.r.x - ball.x, plan.r.z - ball.z));
  p.tiT0 = gt; p.tiAt = gt + (TI_REL - TI_HOLD) / TI_K; p.tiPlan = plan;
  p.setUntil = Math.max(p.setUntil, p.tiAt + 0.05);       // tới lúc bóng rời tay vẫn là quả bóng chết (không ai được chạm)
}
function aiThrowIn(p) {
  const r = pickPassTarget(p, false, 13) || nearestTeammate(p), d = r ? dist2(p, r) : 8;
  startThrowIn(p, { kind: d > 9 ? 'lob' : 'pass', w: clamp((d - 6) / 7, 0, 1), r, aim: null, turn: true });
}
// Bóng bay vòng cung từ độ cao hiện tại rồi rơi đúng (tx, tz), đỉnh cao apex (m)
function throwTo(p, tx, tz, receiver, apex) {
  const b = ball, d = Math.max(1, Math.hypot(tx - b.x, tz - b.z)), s = solveLob(d, Math.max(apex, b.y + 0.4), b.y, 0);
  kick(p, tx, tz, s.vh, s.vy, receiver, { aim: { x: tx, z: tz }, lob: true, spin: { top: 0, side: 0 }, hand: true });
  p.kickT = 0; p.kickK = 0;                               // ném bằng tay: không có động tác chân
  b.thrId = b.kickId;                                     // đánh dấu: bóng ném biên chưa ai chạm
  return s.T;
}
function doThrowIn(p) {
  const plan = p.tiPlan, b = ball;
  p.tiAt = 0; p.tiPlan = null; p.tiHold = false;
  if (!plan || b.owner !== p || state !== 'play') return;
  // Bóng rời tay ngay trước mặt, trên đầu người ném, đã vào trong sân. Hình quả bóng đang ở trên tay → giữ nguyên chỗ hiện
  // trên màn hình (độ lệch giảm dần) để không bị giật
  const vx = b.x + ballVisOff.x, vy = b.y + ballVisOff.y, vz = b.z + ballVisOff.z, fx = Math.sin(p.face), fz = Math.cos(p.face);
  b.x = clamp(p.x + fx * 0.35, -HL + 0.2, HL - 0.2); b.z = clamp(p.z + fz * 0.35, -HW + 0.12, HW - 0.12); b.y = 1.2; b.fixed = null;
  ballVisOff.set(vx - b.x, vy - b.y, vz - b.z);
  const w = clamp(plan.w || 0, 0, 1), lob = plan.kind === 'lob', r = plan.r || null;
  let tx, tz, apex;
  if (plan.kind === 'through' && r) {                     // ném vào khoảng trống trước mặt bạn (về phía khung thành đối phương)
    let gx = p.t.dir * HL - r.x, gz = -r.z * 0.4; const gn = Math.hypot(gx, gz) || 1, L = 3.5 + 3 * w;
    tx = r.x + gx / gn * L; tz = r.z + gz / gn * L; apex = 2.2;
  } else if (r) {                                         // tới chân bạn, đón đầu theo hướng bạn chạy; bổng thì rơi xa hơn
    const lead = (lob ? 0.6 + 0.5 * w : 0.5) * (lob ? 1.3 : 0.9);
    tx = r.x + r.vx * lead; tz = r.z + r.vz * lead; apex = lob ? 3 + 1.2 * w : 1.9 + 0.3 * w;
  } else {                                                // mũi tên không chỉ vào ai: ném tới vòng trắng (giữ lâu thì xa hơn)
    const a = plan.aim || { tx: b.x + fx * 8, tz: b.z + fz * 8 }, k = (lob ? 1.1 : 0.8) + 0.5 * w;
    tx = b.x + (a.tx - b.x) * k; tz = b.z + (a.tz - b.z) * k; apex = lob ? 3.2 + w : 2;
  }
  const maxD = (lob ? 11 : 8) + 6 * w, dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz) || 1;
  if (d > maxD) { tx = b.x + dx / d * maxD; tz = b.z + dz / d * maxD; }
  throwTo(p, clamp(tx, -HL + 0.5, HL - 0.5), clamp(tz, -HW + 0.5, HW - 0.5), r, apex);
  if (!demo && p === controlled && r) setControlled(r);
}
function throwInTick() { const o = ball.owner; if (o && o.tiAt && gt >= o.tiAt) doThrowIn(o); }
// Bắt đầu giữ nút chuyền (kind: 'pass' | 'lob' | 'through'): thanh lực chạy, thả tay mới đá. Phạt đền: chỉ được sút
function passHold(kind) {
  const c = controlled;
  if (atSetPiece(c) && c.setType === 'pen') return;
  input.charging = false; input.pCharging = kind; input.pCharge = 0;
  showHint('passHold');
}
// Thả nút: đá với lực đã lấy (đang giữ nút khác hoặc đã mất bóng thì thôi). Bóng chết thì đá theo mũi tên
function passRelease(kind) {
  if (input.pCharging !== kind) return;
  const w = Math.min(1, input.pCharge); input.pCharging = null;
  const c = controlled;
  if (!c || ball.owner !== c || state !== 'play' || paused) return;
  if (gkHandsCtl(c)) { gkRelease(c, kind, w); return; }                 // (v19c) thủ môn cầm bóng: NÉM / NÉM XA / PHÁT BÓNG
  if (atSetPiece(c)) { if (c.setType !== 'pen') humanSetKick(c, kind, w); }
  else if (kind === 'pass') humanPass(c, w);
  else if (kind === 'lob') humanLob(c, w);
  else humanThrough(c, w);
}
function passDown() {
  if (!canAct()) return;
  const c = controlled;
  if (ball.owner === c) passHold('pass');
  else if (incomingBall(c)) arm('pass');    // bóng đang tới: đặt lệnh chuyền 1 chạm
  else manualSwitch();                      // không có bóng: nút CHUYỀN thành nút ĐỔI NGƯỜI
}
function passUp() { passRelease('pass'); }
function lobDown() {
  if (!canAct()) return;
  const c = controlled;
  if (ball.owner === c) passHold('lob');
  else if (!incomingBall(c)) slideTackle(c);   // không có bóng: nút BỔNG thành nút XOẠC (bóng đang bay tới mình thì không xoạc)
}
function lobUp() { passRelease('lob'); }
function throughDown() {
  if (!canAct()) return;
  if (ball.owner === controlled && !gkHandsCtl(controlled)) passHold('through');
}
function throughUp() { passRelease('through'); }
function slideDown() { if (canAct()) slideTackle(controlled); }

addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  if (guideOpen()) {   // đang xem hướng dẫn: phím mũi tên lật trang, Esc đóng
    if (e.code === 'ArrowRight' || e.code === 'Enter') guideNext();
    else if (e.code === 'ArrowLeft') guidePrev();
    else if (e.code === 'Escape') closeGuide();
    e.preventDefault(); return;
  }
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (e.repeat) return;
  if (state === 'replay' && ['Space', 'Enter', 'Escape'].includes(e.code)) { endReplay(); return; }
  // Đoạn mở đầu (~23 s): trên máy tính bấm Space / Enter / Esc để bỏ qua, giống nút "Bỏ qua"
  if (state === 'intro' && !paused && ['Space', 'Enter', 'Escape'].includes(e.code)) { endIntro(); return; }
  keys[e.code] = true;
  if (e.code === 'Space') shootDown();
  if (e.code === 'KeyK' || e.code === 'KeyX') passDown();
  if (e.code === 'KeyJ') lobDown();
  if (e.code === 'KeyI') throughDown();
  if (e.code === 'KeyU') trickDown();
  if (e.code === 'KeyL') slideDown();
  if (e.code === 'KeyC' || e.code === 'KeyQ') manualSwitch();
  if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
  if (e.code === 'KeyF' && fsApi) toggleFullscreen();      // F: bật / tắt toàn màn hình
});
addEventListener('keyup', (e) => {
  keys[e.code] = false;
  if (e.code === 'Space') shootUp();
  if (e.code === 'KeyK' || e.code === 'KeyX') passUp();       // thả phím chuyền = chuyền với lực đã giữ
  if (e.code === 'KeyJ') lobUp();
  if (e.code === 'KeyI') throughUp();
});
addEventListener('blur', () => { for (const k in keys) keys[k] = false; input.charging = false; input.pCharging = null; });

// Cần điều khiển ảo: chạm vào nửa trái màn hình ở đâu thì cần xuất hiện ở đó
(function setupTouch() {
  const zone = $('vungCan'), base = $('canDe'), knob = $('canNum'), JR = 56;
  let id = null, cx = 0, cy = 0;
  const upd = (e) => {
    let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy);
    if (d > JR) { dx *= JR / d; dy *= JR / d; }
    knob.style.transform = `translate(${dx}px,${dy}px)`;
    input.jx = dx / JR; input.jz = dy / JR; input.joy = true;
  };
  // (v19e) Nhả cần về giữa – dùng chung cho mọi cách kết thúc một lần chạm
  const release = () => {
    if (id !== null) { try { zone.releasePointerCapture(id); } catch (err) { /* bỏ qua */ } }
    id = null; input.joy = false; input.jx = input.jz = 0;
    base.classList.remove('hien'); knob.style.transform = 'translate(0,0)';
  };
  zone.addEventListener('pointerdown', (e) => {
    // (v19e) Ngón mới chạm vào vùng cần luôn được nhận thay ngón cũ. Trước đây nếu trình duyệt bỏ sót sự kiện nhấc
    // ngón cũ (kéo cần ra khỏi trang trên iPad) thì id bị kẹt, mọi lần chạm sau bị bỏ qua → cần "dính" ở mép
    if (id !== null && e.pointerId !== id) release();
    id = e.pointerId; try { zone.setPointerCapture(id); } catch (err) { /* bỏ qua */ }
    cx = e.clientX; cy = e.clientY;
    base.style.left = (cx - 60) + 'px'; base.style.top = (cy - 60) + 'px'; base.style.bottom = 'auto';
    base.classList.add('hien'); upd(e); e.preventDefault();
  });
  zone.addEventListener('pointermove', (e) => { if (e.pointerId === id) upd(e); });
  const end = (e) => { if (e.pointerId === id) release(); };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  zone.addEventListener('lostpointercapture', end);       // (v19e) trình duyệt / hệ điều hành giành mất ngón đang giữ cần
  addEventListener('pointerup', end, true); addEventListener('pointercancel', end, true);   // (v19e) nhấc ngón ngoài vùng cần
  const held = new Map();                                 // (v19e) nút đang giữ: hàm thả → phần tử nút
  const bind = (el, down, up) => {
    const u = () => { if (!held.delete(u)) return; el.classList.remove('nhan'); if (up) up(); };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (err) { /* bỏ qua */ } el.classList.add('nhan'); held.set(u, el); Sound.init(); down(); });
    el.addEventListener('pointerup', u); el.addEventListener('pointercancel', u); el.addEventListener('lostpointercapture', u);
  };
  bind($('nutSut'), shootDown, shootUp);
  bind($('nutChuyen'), passDown, passUp);
  bind($('nutXoac'), lobDown, lobUp);
  bind($('nutKhe'), throughDown, throughUp);
  bind($('nutLua'), trickDown);
  bind($('nutTangToc'), () => { input.touchSprint = true; }, () => { input.touchSprint = false; });
  // (v19e) Lưới an toàn: không còn ngón nào trên màn hình → nhả cần và nhả mọi nút còn giữ (coi như ngón đã nhấc).
  // Sự kiện chạm (touch) được gửi sau sự kiện con trỏ (pointer) của cùng lần nhấc ngón, nên khi mọi thứ bình thường
  // cần và nút đã tự nhả trước, đoạn này không làm gì thêm
  const allUp = (e) => { if (window.__mauOn || e.touches && e.touches.length) return; release(); for (const u of [...held.keys()]) u(); };
  document.addEventListener('touchend', allUp, { capture: true, passive: true });
  document.addEventListener('touchcancel', allUp, { capture: true, passive: true });
  // (v19e) Chuyển sang ứng dụng khác / tắt màn hình: nhả cần, bỏ nút đang giữ nhưng KHÔNG thực hiện cú đá
  const drop = () => {
    release();
    for (const el of held.values()) el.classList.remove('nhan');
    held.clear(); input.charging = false; input.pCharging = null; input.touchSprint = false;
  };
  addEventListener('blur', drop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) drop(); });
  document.addEventListener('contextmenu', (e) => e.preventDefault());
})();

/* =====================================================================
   9. ÂM THANH – tổng hợp bằng WebAudio
   Trình duyệt chỉ cho phát âm thanh sau khi người dùng chạm/bấm,
   nên Sound.init() được gọi ở nút "VÀO SÂN!".
   ===================================================================== */
const Sound = (() => {
  // ÂM THANH (v30): các tiếng dựng sẵn bằng phép tính (thư mục am/): còi bi, sút, lưới, cột, trẻ reo "Vào!", hô "Việt Nam!", trống trường, nền sân
  // trường / phố / làng quê / khán đài. Vì sao dùng tệp thay vì tạo tiếng ngay trong trang: tiếng đám đông cần hàng chục giọng chồng nhau, tính
  // trong lúc chơi sẽ làm khựng hình. Tệp nào chưa tải kịp thì phát tiếng tổng hợp đơn giản như bản cũ, không bao giờ im bặt.
  let ctx = null, master = null, noise = null, muted = false, nen = null, hoLuc = 25, hat = 7919, tiecLuc = -9;
  const B = {}, xin = {}, TO = 0.85, HOA = 0.8;          // TO: âm lượng chung; HOA: đoạn gối nhau giữa 2 lượt của nền (giây)
  const RND = () => { hat = (hat * 1664525 + 1013904223) >>> 0; return hat / 4294967296; };      // ngẫu nhiên riêng, không đụng tới ngẫu nhiên của luật chơi
  const svd = () => settings.venue === 4 && CO.includes(4), duoi = () => (svd() ? 'svd' : 'tre');
  async function nap(ten) {
    if (xin[ten] || !ctx) return; xin[ten] = 1;
    try { const r = await fetch(`am/${ten}.m4a`); if (!r.ok) throw 0; const a = await r.arrayBuffer(); B[ten] = await new Promise((ok, loi) => { const q = ctx.decodeAudioData(a, ok, loi); if (q && q.catch) q.catch(() => {}); }); } catch (e) { setTimeout(() => { xin[ten] = 0; }, 8000); }
  }
  function init() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume(); return; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = muted ? 0 : TO; const nenDinh = ctx.createDynamicsCompressor ? ctx.createDynamicsCompressor() : null;      // chặn đỉnh: nhiều tiếng cùng lúc không bị rè
      if (nenDinh) { nenDinh.threshold.value = -10; nenDinh.ratio.value = 6; nenDinh.attack.value = 0.004; nenDinh.release.value = 0.18; master.connect(nenDinh); nenDinh.connect(ctx.destination); } else master.connect(ctx.destination);
      const len = ctx.sampleRate * 2; noise = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = RND() * 2 - 1;
      for (const t of ['coi', 'coi_dai', 'sut1', 'sut2', 'sut3', 'luoi', 'cot']) nap(t); napSan();
    } catch (e) { ctx = null; }
  }
  function napSan() { for (const t of [`reo_${duoi()}`, `tiec_${duoi()}`, `ho_${duoi()}`, settings.venue === 3 ? 'trong_hoi' : 'trong_truong']) nap(t); }
  const ok = () => ctx && !muted && ctx.state === 'running';
  // phát 1 tiếng: g = to nhỏ, o.k = cao độ, o.pan = lệch trái phải, o.tre = chờ bao nhiêu giây
  function phat(ten, g = 1, o = {}) {
    const b = B[ten]; if (!b) { nap(ten); return false; }
    const s = ctx.createBufferSource(), v = ctx.createGain(); s.buffer = b; s.playbackRate.value = o.k || 1; v.gain.value = g; s.connect(v);
    if (o.pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -0.8, 0.8); v.connect(p); p.connect(master); } else v.connect(master);
    s.start(ctx.currentTime + (o.tre || 0)); return true;
  }
  const ben = () => { try { return (ball.x - camera.position.x) / 16; } catch (e) { return 0; } };      // tiếng bóng nghe ở phía quả bóng trên màn hình
  // NỀN: 1 băng 18 giây lặp mãi, lượt sau gối lên lượt trước; đổi sân thì băng cũ nhỏ dần, băng mới to dần
  function canh(v, gio) {
    if (!ctx || ctx.state !== 'running') return; const ten = v === 4 ? 'nen_4' : `nen_${v}_${gio}`, t = ctx.currentTime;
    if (!nen || nen.ten !== ten) { if (nen) nen.g.gain.setTargetAtTime(0, t, 0.5); nen = { ten, g: ctx.createGain(), toi: 0 }; nen.g.gain.value = 0; nen.g.gain.setTargetAtTime(1, t, 0.9); nen.g.connect(master); nap(ten); napSan(); }
    const b = B[ten]; if (!b) { nap(ten); return; }
    if (t > nen.toi - 2.5) {
      const s0 = Math.max(t + 0.05, nen.toi), s = ctx.createBufferSource(), e = ctx.createGain(), T = b.duration; s.buffer = b;
      e.gain.setValueAtTime(nen.toi ? 0.0001 : 1, s0); if (nen.toi) e.gain.linearRampToValueAtTime(1, s0 + HOA); e.gain.setValueAtTime(1, s0 + T - HOA); e.gain.linearRampToValueAtTime(0.0001, s0 + T); s.connect(e); e.connect(nen.g); s.start(s0); nen.toi = s0 + T - HOA;
    }
    // thỉnh thoảng các bạn hô "Việt Nam!", "Cố lên!" theo nhịp trống
    if (ok() && !demo && state === 'play' && !pso) { hoLuc -= 0.5; if (hoLuc <= 0) { hoLuc = 34 + RND() * 26; phat(`ho_${duoi()}`, svd() ? 0.55 : 0.42, { pan: RND() * 0.8 - 0.4 }); } }
  }
  function env(g, t0, peak, a, dcy) { g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + dcy); }
  function noiseBurst(t0, dur, type, freq, q, peak, a) {
    const s = ctx.createBufferSource(); s.buffer = noise; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); env(g, t0, peak, a, dur); s.connect(f); f.connect(g); g.connect(master); s.start(t0, RND()); s.stop(t0 + a + dur + 0.05);
  }
  function whistle(n = 1, long = false) {
    if (!ok()) return; let co = true; for (let i = 0; i < n; i++) co = phat(long && i === n - 1 ? 'coi_dai' : 'coi', 0.62, { tre: i * 0.42 }) && co; if (co) return;
    const t = ctx.currentTime;
    for (let i = 0; i < n; i++) {
      const t0 = t + i * 0.4, dur = long && i === n - 1 ? 0.9 : 0.24, o = ctx.createOscillator(); o.frequency.value = 2850; const lfo = ctx.createOscillator(); lfo.frequency.value = 40; const lg = ctx.createGain(); lg.gain.value = 130; lfo.connect(lg); lg.connect(o.frequency);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.2, t0 + 0.02); g.gain.setValueAtTime(0.2, t0 + dur - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); o.connect(g); g.connect(master); o.start(t0); lfo.start(t0); o.stop(t0 + dur + 0.05); lfo.stop(t0 + dur + 0.05);
    }
  }
  function thump(f0, f1, pk, dcy) { const t = ctx.currentTime, o = ctx.createOscillator(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dcy); const g = ctx.createGain(); env(g, t, pk, 0.004, dcy); o.connect(g); g.connect(master); o.start(t); o.stop(t + dcy + 0.06); }
  function kick(power = 0.5) {
    if (!ok()) return; const p = clamp(power, 0, 1); if (phat(p > 0.72 ? 'sut3' : p > 0.4 ? 'sut2' : 'sut1', 0.45 + p * 0.5, { k: 0.94 + RND() * 0.12, pan: ben() })) return;
    noiseBurst(ctx.currentTime, 0.07, 'lowpass', 1400, 0.7, 0.25 + p * 0.35, 0.004); thump(140, 55, 0.35 + p * 0.3, 0.12);
  }
  function touch(v = 0.5) { if (!ok()) return; if (!phat('sut1', 0.12 + v * 0.30, { k: 1.12 + RND() * 0.22, pan: ben() })) thump(110, 60, 0.18 * v + 0.02, 0.08); }
  function post() { if (ok() && !phat('cot', 0.8, { pan: ben() })) thump(880, 860, 0.12, 0.5); }
  function net() { if (ok()) phat('luoi', 0.9, { pan: ben() }); }
  function cheer(ta = true, k = 1) {          // ta: đội mình ghi bàn → reo vang; thủng lưới → tiếng tiếc, đội bạn reo nhỏ phía xa
    if (!ok()) return; if (ta ? phat(`reo_${duoi()}`, 0.95 * k) : (phat(`tiec_${duoi()}`, 0.75), phat(`reo_${duoi()}`, 0.30, { pan: 0.6 }))) return;
    const t = ctx.currentTime; noiseBurst(t, 2.6, 'bandpass', 900, 0.6, 0.38, 0.35); noiseBurst(t + 0.1, 2.2, 'bandpass', 2400, 1.2, 0.12, 0.3);
  }
  function miss() { if (!ok() || ctx.currentTime - tiecLuc < 3) return; tiecLuc = ctx.currentTime; phat(`tiec_${duoi()}`, 0.55); }      // sút hụt, bị cản: "Ồ…"
  function start() { if (!ok()) return; hoLuc = 18 + RND() * 10; if (svd()) phat('ho_svd', 0.7, { tre: 1.2 }); else { const t = settings.venue === 3 ? 'trong_hoi' : 'trong_truong'; if (!phat(t, 0.8, { tre: 0.4 })) setTimeout(() => ok() && phat(t, 0.8), 900); } }      // vào trận: trống trường / trống hội / hô vang
  function whoosh() {
    if (!ok()) return; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noise; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.25);
    const g = ctx.createGain(); env(g, t, 0.26, 0.03, 0.35); s.connect(f); f.connect(g); g.connect(master); s.start(t, RND()); s.stop(t + 0.5);
  }
  function tick(last) { if (!ok()) return; const t = ctx.currentTime, o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = last ? 1320 : 990; const g = ctx.createGain(); env(g, t, last ? 0.10 : 0.06, 0.004, 0.09); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.13); }
  function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : TO; }
  // iPad chuyển ứng dụng rồi quay lại: bộ phát tiếng bị hệ thống tạm ngưng, chạm vào màn hình là mở lại
  addEventListener('pointerdown', () => { if (ctx && ctx.state !== 'running') ctx.resume(); }, true); document.addEventListener('visibilitychange', () => { if (ctx) { if (document.hidden) ctx.suspend(); else ctx.resume(); } });
  return { init, whistle, kick, touch, post, net, cheer, miss, start, canh, whoosh, tick, setMuted, isMuted: () => muted };
})();

/* =====================================================================
   10. LUẬT TRẬN ĐẤU, GIAO DIỆN, VÒNG LẶP
   ===================================================================== */
function kickoff(kickTeamIdx) {
  const b = ball;
  setp = null; pending = null; penDive = null; input.armed = null; b.scored = false; b.fixed = null; b.dropBy = null; b.cross = -1;
  $('nutBoQua').classList.add('an'); $('theCauThu').classList.add('an');
  // Thoát giữa chừng lúc đang phát lại (về menu / chơi lại): dọn trạng thái phát lại, nếu không các nút điều khiển
  // vẫn bị ẩn và đồng hồ động tác (visT) bị kẹt ở giờ cũ
  if (rep || visT !== null) { rep = null; visT = null; REC.frames.length = 0; document.body.classList.remove('phatLai'); $('phatLai').classList.add('an'); }
  b.x = 0; b.y = BALL_R; b.z = 0; b.vx = b.vy = b.vz = 0; b.owner = null; b.inGoal = 0; b.passTarget = null;
  ballVisOff.set(0, 0, 0);
  for (const t of teams) {
    for (const p of t.players) {
      [p.x, p.z] = kickoffSpot(p, kickTeamIdx); p.vx = p.vz = p.dvx = p.dvz = 0;
      p.face = t.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      p.setUntil = 0; p.celebrate = false; p.dive = 0; p.lunge = 0; p.fallen = 0; p.tackleCD = 0; p.kickT = 0; p.hold = 0; p.noTouchUntil = 0; p.jumpY = 0; p.trick = null; p.trickFace = null; p.trickK = 0; p.fooledUntil = 0;
      p.down = 0; p.save = null; p.throwStart = 0; p.throwAt = 0; p.throwTo = null; p.diveY = 0; p.kickK = 0; p.diveLow = 0; p.mxA = null; p.aw = 0;
      p.inWall = false; p.fkWall = false; p.gest = null; p.luLook = false; p.tiHold = false; p.tiT0 = 0; p.tiAt = 0; p.tiPlan = null;
    }
  }
  const fw = kickTaker(teams[kickTeamIdx]);
  fw.x = -0.6 * teams[kickTeamIdx].dir; fw.z = 0;                       // đứng sát chấm giữa sân
  giveBall(fw); fw.protectUntil = gt + 1.6;
  b.x = fw.x + Math.sin(fw.face) * 0.6; b.z = fw.z + Math.cos(fw.face) * 0.6;   // đặt bóng ngay trước chân người giao bóng
  state = 'kickoff'; stateT = 1.3;
  if (!demo) { controlled = null; setControlled(kickTaker(teams[0])); Sound.whistle(1); }
}

function onGoal(side) {
  // side = phía khung thành bóng vào (+1 phải, −1 trái); đội tấn công về phía đó ghi bàn (hiệp 2 đã đổi sân)
  STAT.goals++;
  const scorer = teams[0].dir === side ? teams[0] : teams[1];
  scorer.score++;
  let k = ball.lastKicker; if (ball.vaId === ball.kickId && ball.goc && ball.goc.k && ball.goc.k.team === scorer.idx && gt - ball.goc.at < 3) k = ball.goc.k;   // sút trúng người đổi hướng vào lưới
  const own = !(k && k.team === scorer.idx);
  const label = own ? `phản lưới nhà${k ? ` (${k.name})` : ''}` : `${k.name} (số ${k.num})`;
  goals.push({ team: scorer.idx, label, scorer: own ? null : k, at: elapsed });
  state = 'goal'; stateT = 3.2; concedeTeam = 1 - scorer.idx;
  if (pso) { pso.res[scorer.idx].push(true); pso.n[scorer.idx]++; pso.kicker = null; penDive = null; stateT = 2.0; }   // (v21) luân lưu
  REC.goalT = gt; REC.side = side;
  for (const p of scorer.players) p.celebrate = true;
  crowdJump = 3;
  spawnConfetti(side * HL, clamp(ball.z, -GOAL_HW, GOAL_HW));
  if (!demo) { shake = 0.5; flash(); }
  if (!demo) {
    Sound.net(); Sound.cheer(scorer.idx === 0);
    const big = scorer.idx === 0 ? 'VÀOOO!' : 'Ôi, thủng lưới!';
    const small = pso ? psoLine() : own ? `${scorer.name} được hưởng bàn phản lưới` : `${k.name} ghi bàn cho ${scorer.name}!`;
    showMsg(big, small, 2.6);
  }
}

// Hết một hiệp: hết hiệp 1 thì nghỉ giữa giờ 3,5 s rồi đá hiệp 2 (đội bạn giao bóng); hết hiệp 2 thì kết thúc trận
function endPeriod() {
  graceT = 0; setp = null; pending = null; penDive = null; input.charging = false; input.pCharging = null; input.armed = null;
  if (half === 1) {
    state = 'half'; stateT = 3.5;
    for (const p of allPlayers) { p.dvx = p.dvz = 0; p.setUntil = 0; }
    Sound.whistle(2);
    showMsg('HẾT HIỆP 1', `${teams[0].name} ${teams[0].score} - ${teams[1].score} ${teams[1].name}`, 3.2);
  } else endMatch();
}
function startSecondHalf() {
  half = 2; clock = halfLen(); graceT = 0;
  // ĐỔI SÂN (luật futsal): hết hiệp 1 hai đội đổi phần sân; lỗi tích lũy tính lại từ 0 cho hiệp mới
  for (const t of teams) { t.dir = -t.dir; t.fouls = 0; }
  kickoff(1);
  showMsg('HIỆP 2 – ĐỔI SÂN', `${teams[0].name} tấn công ${teams[0].dir > 0 ? 'sang PHẢI ➡' : '⬅ sang TRÁI'} · ${teams[1].name} giao bóng`, 2.6);
}
// Đầu trận / màn hình chính: đội của con tấn công sang phải
function resetEnds() { teams[0].dir = 1; teams[1].dir = -1; teams[0].fouls = teams[1].fouls = 0; }

function endMatch() {
  state = 'end'; stateT = 0;
  Sound.whistle(3, true);
  const a = teams[0].score, b = teams[1].score;
  showMsg('HẾT GIỜ!', `${teams[0].name} ${a} - ${b} ${teams[1].name}`, 1.6);
  for (const p of allPlayers) p.celebrate = (a > b && p.team === 0) || (b > a && p.team === 1);
  if (a > b) crowdJump = 4;
  setTimeout(showEnd, 1600);
}

function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

/* =====================================================================
   12. BÓNG CHẾT (đá biên, phạt góc, phát bóng), ĂN MỪNG, ĐOẠN PHIM MỞ ĐẦU
   Trình tự bóng chết: bóng ra ngoài → 'out' (0,7 s, bóng lăn nốt) → 'setpiece'
   (người đá chạy tới bóng, các bạn khác về vị trí, đối thủ lùi xa 4 m)
   → trao bóng cho người đá, trở lại 'play'. Con có 8 giây chọn hướng (phạt đền 10 giây), máy đá sau ~1 giây.
   Phạm lỗi: thổi còi → 'out' (1,3 s) → đá phạt tại chỗ (gần khung thành có hàng rào) hoặc phạt đền.
   ===================================================================== */
let setp = null, pending = null, penDive = null;
/* ---------- (v21) ĐÁ LUÂN LƯU ----------
   Hai đội thay nhau sút phạt đền vào cùng 1 khung thành (bên phải), đội nhà sút trước; mỗi đội 5 lượt, chưa phân thắng
   bại thì đá đột tử từng cặp lượt. Đã chắc thắng / chắc thua trước khi hết 5 lượt thì dừng sớm (đúng luật).
   Mỗi lượt kết thúc khi bóng vào lưới, ra ngoài, thủ môn cản / bắt, bóng dừng lại hoặc sau 3,2 giây (không đá bồi).
   Người sút lần lượt theo PSO_ORDER (Ông Dù sút đầu tiên). Đội bạn sút: con điều khiển thủ môn – kéo cần trái/phải (nhìn từ
   sau lưng người sút) lúc người sút chạm bóng thì thủ môn bay người sang phía đó, không kéo thì đứng giữa. */
let pso = null, lastPso = false;
const PSO_ORDER = F7 ? [4, 2, 6, 3, 5, 1, 0] : [4, 2, 3, 1, 0];
function psoDots(ti) { const r = pso.res[ti]; let d = r.map((g) => (g ? '●' : '✕')).join(''); for (let i = r.length; i < 5; i++) d += '○'; return d; }
function psoLine() { return `${teams[0].name} ${teams[0].score} – ${teams[1].score} ${teams[1].name} · ${psoDots(0)} | ${psoDots(1)}`; }
function psoDecided() {
  const a = teams[0].score, b = teams[1].score, [na, nb] = pso.n;
  if (na === nb && na >= 5) return a !== b;
  if (na <= 5 && nb <= 5) return a + (5 - na) < b || b + (5 - nb) < a;
  return false;
}
function startShootout() {
  Sound.init();
  settings.home = $('tenNha').value.trim() || 'Đội Times'; settings.away = $('tenKhach').value.trim() || 'Đội Bạn'; saveSettings();
  demo = false; paused = false;
  teams[0].name = settings.home; teams[1].name = settings.away;
  teams[0].ai = HOME_AI; teams[1].ai = LEVELS[settings.level] || LEVELS.easy;
  teams[0].style = settings.style; setFormation(teams[0], homeForm()); pickAwayTactic(); applyKits();
  restoreBench(); refReset();
  matchStats.shots = [0, 0]; matchStats.poss = [0, 0]; matchStats.fouls = [0, 0]; matchStats.tricks = [0, 0]; matchStats.cards = [[0, 0], [0, 0]];
  teams[0].score = teams[1].score = 0; goals = []; half = 1; clock = 0; graceT = 0; lastTick = 0; elapsed = 0; crowdJump = 0;
  resetEnds();
  for (const k in keys) keys[k] = false;
  input.charging = false; input.pCharging = null;
  if (document.activeElement) document.activeElement.blur();
  assignNames(true);
  pso = { n: [0, 0], res: [[], []], kicker: null, kicked: false, kickAt: 0, over: false }; lastPso = true;
  document.body.classList.add('luanLuu');
  setScreen('play'); resetHints();
  kickoff(0);                                   // dọn trạng thái như đầu trận (vị trí, bóng, phát lại...)
  for (const p of allPlayers) {
    const [qx, qz] = p.isGK && p.team === 1 ? [HL - 0.4, 0] : psoSpot(p);
    p.x = p.spX = qx; p.z = p.spZ = qz; p.vx = p.vz = p.dvx = p.dvz = 0; p.face = p.vf = Math.atan2(HL - p.x, -p.z);
  }
  state = 'pso'; stateT = 2.4;
  showMsg('ĐÁ LUÂN LƯU', 'Mỗi đội 5 lượt · hòa thì đá tiếp từng lượt · đội nhà sút trước', 2.4);
}
function psoNextKick() {
  if (psoDecided()) { psoEnd(); return; }
  const ti = pso.n[0] === pso.n[1] ? 0 : 1, t = teams[ti];
  teams[ti].dir = 1; teams[1 - ti].dir = -1;    // cả 2 đội sút vào khung thành bên phải
  const order = PSO_ORDER.filter((i) => t.players.some((p) => p.idx === i));
  pending = { type: 'pen', team: ti, x: HL - PEN_SPOT, z: 0, ten: false, takerIdx: order[pso.n[ti] % order.length] };
  beginSetPiece();
  pso.kicker = setp ? setp.taker : null; pso.kicked = false; pso.aiAt = null;
  if (ti === 1) {
    setControlled(teams[0].players[0]);          // đội bạn sút: con điều khiển thủ môn nhà
    showMsg(`${t.name} SÚT – lượt ${pso.n[1] + 1}`, 'Kéo cần TRÁI hoặc PHẢI để thủ môn bay người · không kéo: đứng giữa', 2.4);
  } else showMsg(`${t.name} SÚT – lượt ${pso.n[0] + 1}`, `${pso.kicker ? pso.kicker.name : ''} · kéo cần chọn góc, giữ SÚT rồi thả`, 2.0);
}
function psoResult(goal, how) {
  const k = pso.kicker; if (!k) return;
  pso.kicker = null; penDive = null; input.charging = false;
  if (!goal) {
    pso.res[k.team].push(false); pso.n[k.team]++;
    state = 'pso'; stateT = 1.8;
    Sound.whistle(1); if (k.team === 0) Sound.miss(); else Sound.cheer(true);          // đội bạn đá hỏng: các bạn reo
    showMsg(how === 'save' ? 'CẢN PHÁ!' : 'TRƯỢT RỒI!', psoLine(), 1.8);
  }
}
function psoTick() {
  const k = pso.kicker; if (!k || state !== 'play') return;
  if (!pso.kicked) { if (ball.owner !== k) { pso.kicked = true; pso.kickAt = gt; } return; }
  const lk = ball.lastKicker, gkTouch = lk && lk.isGK && lk.team !== k.team, t = gt - pso.kickAt;
  if (ball.owner) psoResult(false, ball.owner.isGK && ball.owner.team !== k.team ? 'save' : gkTouch ? 'save' : 'miss');
  else if (t > 3.2 || (t > 1.0 && Math.hypot(ball.vx, ball.vz) < 0.6)) psoResult(false, gkTouch ? 'save' : 'miss');
}
function psoAI(dt) {
  const owner = ball.owner;
  for (const p of allPlayers) {
    if (p === controlled && !p.isGK) continue;
    const defGk = p.isGK && p.t.dir < 0;          // thủ môn đội đang bắt luân lưu
    if (defGk) { aiKeeper(p, dt); continue; }
    // máy sút: chờ 1,8 s cho con kịp chọn hướng bay người (máy tự đá sau 2,5 s nếu chưa sút – forceSetPiece)
    if (owner === p && p.setUntil > gt) { p.dvx = p.dvz = 0; if (pso.aiAt == null) pso.aiAt = gt + 1.8; if (gt >= pso.aiAt) { pso.aiAt = null; aiSetKick(p); } continue; }
    moveTo(p, p.spX ?? p.x, p.spZ ?? p.z, 3);
  }
}
// Chỗ đứng chờ lượt: các bạn đứng trong vòng tròn giữa sân (đội nhà bên trái, đội bạn bên phải); thủ môn đội đang sút
// đứng trên vạch cầu môn ngoài vòng cấm như luật → tới lượt bắt chỉ đi vài mét là vào giữa khung thành
function psoSpot(p) {
  // thủ môn đội đang sút: đứng trên vạch cầu môn, ngoài vòng cấm; thủ môn nhà chờ phía dưới, thủ môn bạn chờ phía trên →
  // lúc đổi lượt 2 thủ môn đi ra 2 phía khác nhau, không đâm vào nhau giữa khung thành
  if (p.isGK) return [HL - 0.6, (p.team ? 1 : -1) * Math.min(GOAL_HW + (F7 ? 6 : 4.5), HW - 1)];
  const fl = p.t.players.filter((q) => !q.isGK), k = fl.indexOf(p);
  return [p.team ? 1.3 : -1.3, (k - (fl.length - 1) / 2) * 1.25];
}
function psoEnd() {
  pso.over = true; state = 'end'; stateT = 0;
  const a = teams[0].score, b = teams[1].score, w = a > b ? 0 : 1;
  Sound.whistle(3, true);
  for (const p of allPlayers) p.celebrate = p.team === w;
  if (w === 0) crowdJump = 4;
  showMsg(`${teams[w].name} THẮNG LUÂN LƯU!`, psoLine(), 2.2);
  setTimeout(showEnd, 2200);
}
const SP_LABEL = { in: TI ? 'NÉM BIÊN' : 'ĐÁ BIÊN', corner: 'PHẠT GÓC', gk: 'THỦ MÔN PHÁT BÓNG', gkh: 'THỦ MÔN CẦM BÓNG', fk: 'ĐÁ PHẠT', pen: 'PHẠT ĐỀN' };

/* ---------- PHẠM LỖI ----------
   Mỗi pha vào bóng có một xác suất bị thổi phạt (bảng FOUL_P). Vào bóng TỪ PHÍA SAU lưng người giữ bóng
   dễ phạm lỗi hơn nhiều; xoạc dễ phạm lỗi hơn cướp đứng. Phạm lỗi trong vòng cấm đội mình → đối phương
   được PHẠT ĐỀN (chấm 6 m); ngoài vòng cấm → ĐÁ PHẠT tại chỗ phạm lỗi. Thủ môn không bị tính phạm lỗi. */
const FOUL_P = {           // [trước mặt + lấy được bóng, trước mặt + trượt, sau lưng + lấy được, sau lưng + trượt]
  slide: [0.05, 0.35, 0.3, 0.75],
  stand: [0, 0.02, 0.02, 0.07],
  ai: [0.01, 0.03, 0.05, 0.15],
};
function foulChance(kind, behind, won) {
  if (demo || settings.fouls === false) return 0;
  return FOUL_P[kind][(behind ? 2 : 0) + (won ? 0 : 1)];
}
// Người vào bóng q đang ở sau lưng người giữ bóng o? (so với hướng mặt của o)
const behindOf = (q, o) => (q.x - o.x) * Math.sin(o.face) + (q.z - o.z) * Math.cos(o.face) < -0.2;
// Điểm (x, z) có nằm trong vòng cấm của đội def? Vòng cấm futsal: 2 cung tròn bán kính 6 m quanh 2 cột dọc,
// nối với nhau bằng đoạn thẳng cách vạch cầu môn 6 m (giống vạch vẽ trên sân)
function inPenArea(x, z, def) {
  const gx = -teams[def].dir * HL, ax = Math.abs(gx - x), az = Math.abs(z);
  if (F7) return x * gx > 0 && ax <= PEN_DEPTH && az <= PEN_HALF;   // sân 7: vòng cấm chữ nhật sâu 11 m, rộng 18 m
  if (x * gx < 0 || ax > 6) return false;
  return az <= GOAL_HW || Math.hypot(ax, az - GOAL_HW) <= 6;
}
// Thổi phạt: off phạm lỗi với vic. (v21) info = { kind: 'slide' | 'stand' | 'ai', behind, won } để quyết định thẻ
function commitFoul(off, vic, info) {
  if (state !== 'play') return;
  const b = ball, team = vic.team;
  if (info) info.hadBall = b.owner === vic;
  const pen = inPenArea(vic.x, vic.z, off.team);
  matchStats.fouls[off.team]++;
  const offT = teams[off.team]; offT.fouls = (offT.fouls || 0) + 1;    // lỗi tích lũy trong hiệp
  vic.fallen = 1.2; vic.vx *= 0.3; vic.vz *= 0.3;           // người bị phạm lỗi ngã xuống
  off.lunge = 0;
  b.owner = null; b.passTarget = null; b.vx *= 0.3; b.vz *= 0.3; b.vy = 0;
  state = 'out'; stateT = 1.3; input.charging = false; input.pCharging = null; input.armed = null;
  let type = pen ? 'pen' : 'fk', ten = false, px = clamp(vic.x, -HL + 1, HL - 1), pz = clamp(vic.z, -HW + 0.8, HW - 0.8);
  if (!F7 && !pen && offT.fouls >= 6) {      // (sân 7 người không có lỗi tích lũy)
    // LỖI TÍCH LŨY THỨ 6 TRỞ ĐI (Luật Futsal FIFA, Luật 13): đá phạt trực tiếp KHÔNG hàng rào từ chấm phạt đền thứ hai
    // (cách vạch cầu môn 10 m); phạm lỗi gần khung thành hơn vạch 10 m (ngoài vòng cấm) thì đá ngay tại chỗ phạm lỗi
    const dirA = teams[team].dir;
    type = 'pen'; ten = true;
    if (!(HL - px * dirA < 10)) { px = dirA * (HL - 10); pz = 0; }
  }
  pending = { type, x: px, z: pz, team, ten };
  // (v21) thẻ phạt: trọng tài chạy tới giơ thẻ; thẻ đỏ (hoặc thẻ vàng thứ 2) → ra ngoài 1 phút khi bóng được đá lại
  let card = cardFor(off, vic, info);
  if (card === 'yellow') { off.yellow = (off.yellow || 0) + 1; if (off.yellow >= 2) card = 'red2'; }
  if (card) {
    const red = card !== 'yellow';
    if (matchStats.cards) matchStats.cards[off.team][red ? 1 : 0]++;
    REF.card = red ? 'red' : 'yellow'; REF.cardT = gt; REF.cardP = off;
    if (REF.mesh) REF.mesh.material.color.set(red ? '#e01b1b' : '#ffd400');
    if (red) sendOffQ.push(off);
    stateT = 2.6;                                           // chờ trọng tài rút thẻ xong mới đá phạt
  }
  if (!demo) {
    Sound.whistle(2);
    const warn5 = !F7 && offT.fouls === 5;
    const note = ten ? ` · lỗi tích lũy thứ ${offT.fouls}` : warn5 ? ` · ${offT.name} đã 5 lỗi: lỗi tiếp theo bị đá phạt 10 m!` : '';
    if (card) {
      const red = card !== 'yellow', what = pen ? 'phạt đền' : ten ? 'đá phạt 10 m' : 'đá phạt';
      showMsg(red ? 'THẺ ĐỎ!' : 'THẺ VÀNG!', `${off.name} (số ${off.num})${card === 'red2' ? ' – thẻ vàng thứ 2' : ''} · ${what}${red ? ' · ra ngoài 1 phút' : ''}`, 2.6);
    } else
    showMsg(pen ? 'PHẠT ĐỀN!' : ten ? 'ĐÁ PHẠT 10 M!' : 'PHẠM LỖI!', `${off.name} phạm lỗi với ${vic.name}${note}`, ten || warn5 ? 2.2 : 1.4);
    if (off === controlled) showHint('foulBy', true); else if (team === 0) showHint('fouled', true);
  }
}
// Khoảng cách tối thiểu của đối phương tới bóng theo loại bóng chết (m)
function spKeepDist(type) { return type === 'in' ? KI_D : type === 'corner' ? CK_D : type === 'fk' || type === 'pen' ? WALL_D : 4; }
// (v19d) Đang chờ ĐÁ BIÊN / PHẠT GÓC: đối phương của đội được đá không được vào vòng tròn bán kính r quanh bóng (cả cầu
// thủ con điều khiển). Trước đây chỉ đá phạt / phạt đền mới có khoảng cách nên máy cho người gần nhất chạy sát người đá để
// chặn (đo bản v19c: sân 7 con ném biên – đối phương đứng cách bóng 0,02–0,18 m; sân 5 phạt góc – 0,04–0,06 m)
function spKeep() {
  const o = ball.owner;
  if (state !== 'play' || !o || !(o.setUntil > gt) || (o.setType !== 'in' && o.setType !== 'corner')) return null;
  return { o, r: spKeepDist(o.setType) };
}
// Bỏ phần vận tốc hướng vào trong vòng tròn khi tới gần mép (trong dải 0,8 m) → cầu thủ dừng lại hoặc đi vòng theo mép,
// không chạy tại chỗ ở mép vòng tròn
function keepOutDv(p, kp) {
  const dx = p.x - ball.x, dz = p.z - ball.z, d = Math.hypot(dx, dz);
  if (d > kp.r + 0.8 || d < 1e-3) return;
  const nx = dx / d, nz = dz / d, k = clamp((kp.r + 0.8 - d) / 0.8, 0, 1);
  const c = p.dvx * nx + p.dvz * nz;                      // âm = đang muốn đi vào trong
  if (c < 0) { p.dvx -= c * nx * k; p.dvz -= c * nz * k; }
  const cv = p.vx * nx + p.vz * nz;
  if (cv < 0 && d < kp.r + 0.3) { p.vx -= cv * nx; p.vz -= cv * nz; }
}
// Đang chờ đá phạt / phạt đền (bóng đặt cố định): mọi người đứng yên ở vị trí đã xếp
function spHold() {
  const o = ball.owner;
  return !!(o && o.setUntil > gt && ball.fixed && (o.setType === 'fk' || o.setType === 'pen'));
}
// Phạt đền đã thổi thì phải đá xong mới được hết giờ (đúng luật bóng đá)
function penPending() {
  const o = ball.owner;
  return !!((pending && pending.type === 'pen') || (setp && setp.type === 'pen')
    || (o && o.setUntil > gt && o.setType === 'pen') || (penDive && gt < penDive.end));
}

// Vừa đá quả bóng chết: hàng rào bật nhảy; phạt đền thì thủ môn đoán một bên để bay người
// (đoán trái 40 %, phải 40 %, đứng giữa 20 %)
function onSetKick(p, type) {
  for (const q of allPlayers) if (q.inWall) { q.jumpY = 0.42; q.inWall = false; }
  if (type === 'pen') {
    const gk = teams[1 - p.team].players[0], r = Math.random();
    let guess = r < 0.4 ? -1 : r < 0.8 ? 1 : 0;
    // (v21) đá luân lưu, đội bạn sút: con chọn hướng. Máy quay ở sau lưng người sút nhìn theo hướng u tới khung thành →
    // "phải màn hình" là hướng (−u.z, u.x) trên mặt sân: thành phần z = u.x → kéo phải = bay về phía z cùng dấu u.x
    if (pso && !demo && gk.team === 0) { const sx = input.joy ? input.jx : (input.kx || 0); guess = Math.abs(sx) > 0.3 ? Math.sign(sx) * Math.sign(kc ? kc.ux : 1) : 0; }
    penDive = { gk, guess, at: gt + 0.08, end: gt + 2.2, dived: false };
  }
}

function beginSetPiece() {
  // (v21) người vừa nhận thẻ đỏ rời sân trước khi bóng được đá lại
  if (sendOffQ.length) { for (const p of sendOffQ) sendOff(p); sendOffQ = []; }
  const sp = pending, t = teams[sp.team], b = ball, dir = t.dir;
  pending = null;
  let taker = t.players[0];
  // Phạt đền: tiền đạo (số 10) đá từ chấm 6 m; đá phạt 10 m (lỗi tích lũy) giữ nguyên điểm đặt bóng đã tính khi thổi phạt
  if (sp.type === 'pen') { taker = pIdx(t, sp.takerIdx ?? 4); if (!sp.ten) { sp.x = dir * (HL - PEN_SPOT); sp.z = 0; } }
  else if (sp.type !== 'gk') {
    let bd = 1e9;
    for (const p of t.players) { if (p.isGK) continue; const d = Math.hypot(p.x - sp.x, p.z - sp.z); if (d < bd) { bd = d; taker = p; } }
  }
  // Vị trí đứng của người đá: lùi ra sau bóng một chút
  let sx = sp.x, sz = sp.z;
  if (sp.type === 'in') sz += Math.sign(sp.z) * (TI ? 0.3 : 0.45);
  else if (sp.type === 'corner') { sx += Math.sign(sp.x) * 0.3; sz += Math.sign(sp.z) * 0.3; }
  else if (sp.type === 'fk' || sp.type === 'pen') {
    const ux = dir * HL - sp.x, uz = -sp.z, n = Math.hypot(ux, uz) || 1;   // lùi ngược hướng khung thành đối phương
    sx -= ux / n * 0.8; sz -= uz / n * 0.8;
  } else sx -= dir * 0.45;
  // HÀNG RÀO: đá phạt cách khung thành đối phương 6,5–14 m → đội phòng ngự xếp 2 bạn cách bóng 5 m, che phía cột gần
  let wall = null, wallPlayers = [];
  if (sp.type === 'fk') {
    const gx = dir * HL, dg = Math.hypot(gx - sp.x, sp.z);
    if (dg < WALL_MAX && dg > WALL_MIN && sp.x * dir > 0) {
      let ux = gx - sp.x, uz = clamp(sp.z * 0.3, -GOAL_HW * 0.5, GOAL_HW * 0.5) - sp.z; const n = Math.hypot(ux, uz); ux /= n; uz /= n;
      const cx = sp.x + ux * WALL_D, cz = sp.z + uz * WALL_D;
      wall = [{ x: cx - uz * 0.3, z: cz + ux * 0.3 }, { x: cx + uz * 0.3, z: cz - ux * 0.3 }];
      wallPlayers = teams[1 - sp.team].players.filter((p) => !p.isGK)
        .sort((a, c) => Math.hypot(a.x - cx, a.z - cz) - Math.hypot(c.x - cx, c.z - cz)).slice(0, 2);
    }
  }
  setp = { type: sp.type, x: sp.x, z: sp.z, team: sp.team, taker, sx, sz, t: 0, wall, wallPlayers };
  for (const p of allPlayers) { p.lunge = 0; p.inWall = wallPlayers.includes(p); p.spAuto = null; p.tiHold = false; p.tiT0 = 0; p.tiAt = 0; p.tiPlan = null; }
  clearTricks();
  b.owner = null; b.x = sp.x; b.z = sp.z; b.y = BALL_R; b.vx = b.vy = b.vz = 0; b.wx = b.wy = b.wz = 0;
  b.inGoal = 0; b.scored = false; b.passTarget = null; b.aim = null; b.lob = false; b.curl = 0;
  input.armed = null; penDive = null;
  b.dropBy = null; b.cross = -1;
  state = 'setpiece';
  if (!demo) {
    showMsg(sp.ten ? 'ĐÁ PHẠT 10 M' : SP_LABEL[sp.type], sp.ten ? `${t.name} · không hàng rào` : t.name, 1.3);
    if (sp.team === 0) setControlled(taker);                 // (v19c) phát bóng: con điều khiển cả thủ môn
  }
}

function updateSetPiece(dt) {
  const s = setp; s.t += dt;
  const dir = teams[s.team].dir, gx = dir * HL;
  for (const p of allPlayers) {
    if (p === s.taker) { moveTo(p, s.sx, s.sz, 6.5); p.spX = s.sx; p.spZ = s.sz; continue; }
    if (pso && !(p.isGK && p.team !== s.team)) { const [qx, qz] = psoSpot(p); moveTo(p, qx, qz, 5.5); p.spX = qx; p.spZ = qz; continue; }
    let fx, fz, spd = 5;
    if (p.isGK) {
      fx = -p.t.dir * (HL - 0.8); fz = 0;
      // Đội phòng ngự trước quả đá phạt / phạt đền: thủ môn đứng trên vạch cầu môn (có hàng rào thì lệch về phía cột xa)
      if (p.team !== s.team && (s.type === 'pen' || s.type === 'fk')) {
        fx = gx - dir * 0.4;
        fz = s.type === 'fk' && s.wall ? clamp(-Math.sign(s.z || 1) * 0.45 + s.z * 0.06, -1, 1) : 0;
      }
      moveTo(p, fx, fz, 4.5); p.spX = fx; p.spZ = fz; continue;
    }
    const i = p.idx;
    [fx, fz] = formationPos(p);
    if (s.type === 'corner') {
      const side = Math.sign(s.x);
      if (p.team === s.team) {              // đội được phạt góc: dâng người vào trước khung thành
        if (F7) {                           // sân 7: khung thành, vòng cấm to hơn → đứng xa hơn; tiền vệ giữa chờ bóng bật ra ở rìa vòng cấm
          if (i === 4) { fx = side * (HL - 4.5); fz = -1.5; } else if (i === 3) { fx = side * (HL - 6.5); fz = 2.8; } else if (i === 2) { fx = side * (HL - 10); fz = -4.5; }
          else if (i === 6 && p.role.line === 'M') { fx = side * (HL - 13); fz = 1; }
        } else if (i === 4) { fx = side * (HL - 3.5); fz = -1.2; } else if (i === 3) { fx = side * (HL - 5.5); fz = 2.2; } else if (i === 2) { fx = side * (HL - 8.5); fz = -3.5; }
      } else if (i !== 4) {                 // đội phòng ngự: lùi về kèm người trước khung thành
        if (F7) { const k = [1, 2, 3, 5, 6].indexOf(i); fx = side * (HL - 3 - k * 1.1); fz = (k - 2) * 1.8; }
        else { fx = side * (HL - 2.5 - i); fz = (i - 2) * 1.6; }
      }
    } else if (s.type === 'pen') {
      // Phạt đền: mọi người đứng sau chấm phạt đền (ngoài vòng cấm, cách chấm ≥ 5 m)
      // (sân 7: đứng ngoài vòng cấm và ngoài cung 6 m quanh chấm phạt đền)
      if (F7) { if (p.team === s.team) { fx = s.x - dir * 6.6; fz = (i - 3) * 2.6; } else { fx = s.x - dir * 7.2; fz = (i - 3.5) * 2.2; } }
      else if (p.team === s.team) { fx = s.x - dir * 6; fz = (i - 2) * 3.4; } else { fx = s.x - dir * 5.4; fz = (i - 2.5) * 2.6; }
      spd = 6;
    } else if (p.inWall) {
      const w = s.wall[s.wallPlayers.indexOf(p)]; fx = w.x; fz = w.z; spd = 6;
    } else if (s.type === 'fk' && s.wall && p.team === s.team) {
      // Đá phạt có hàng rào: đồng đội người đá đứng ra 2 bên, KHÔNG đứng chắn đường sút
      const side = Math.sign(s.z) || 1, fwTaker = s.taker === pIdx(p.t, 4);
      if (i === 4 || (i === 3 && fwTaker)) { fx = gx - dir * 3.5; fz = -side * 3.4; }            // cột xa: chờ bóng bật ra
      else if (i === 2 || i === 3) { fx = s.x + dir * 1.2; fz = clamp(s.z + (i === 2 ? -1 : 1) * 3.6, -HW + 1, HW - 1); }   // cạnh bóng: nhận chuyền ngắn
    }
    // Đối thủ đứng cách bóng tối thiểu theo luật (spKeepDist): đá phạt, phạt đền, đá biên, phạt góc – sân 5: 5 m, sân 7: 6 m
    // (cộng thêm 0,2 m để lúc chờ đá không bị đẩy qua lại ở mép vòng tròn)
    const minD = spKeepDist(s.type) + (s.type === 'gk' ? 0 : 0.2);
    const dx = fx - s.x, dz = fz - s.z, d = Math.hypot(dx, dz);
    if (p.team !== s.team && !p.inWall && d < minD) { const k = minD / (d || 1); fx = clamp(s.x + (d ? dx : -p.t.dir) * k, -HL, HL); fz = clamp(s.z + dz * k, -HW, HW); }
    moveTo(p, fx, fz, spd); p.spX = fx; p.spZ = fz;
  }
  const tk = s.taker, arrived = Math.hypot(tk.x - s.sx, tk.z - s.sz) < 0.4;
  const wait = s.type === 'fk' || s.type === 'pen' ? 1.8 : 1.1;   // đá phạt / phạt đền: chờ mọi người vào đúng chỗ lâu hơn
  const wallReady = !s.wall || s.wallPlayers.every((p, k) => Math.hypot(p.x - s.wall[k].x, p.z - s.wall[k].z) < 0.6);
  const dg = s.type === 'pen' ? teams[1 - s.team].players[0] : null, gpx = gx - dir * 0.4;
  const gkReady = !dg || Math.hypot(dg.x - gpx, dg.z) < 0.5;
  if ((arrived && s.t > wait && wallReady && gkReady) || (s.t > 4 && gkReady) || s.t > 8) {
    if (dg && !gkReady) { dg.x = gpx; dg.z = 0; dg.vx = dg.vz = dg.dvx = dg.dvz = 0; }
    tk.x = s.sx; tk.z = s.sz; tk.vx = tk.vz = tk.dvx = tk.dvz = 0;
    // Hàng rào chưa kịp chạy tới thì xếp nốt vào đúng chỗ (tránh cảnh con sút khi hàng rào còn đang chạy)
    if (s.wall) s.wallPlayers.forEach((p, k) => { p.x = s.wall[k].x; p.z = s.wall[k].z; p.vx = p.vz = 0; p.face = Math.atan2(s.x - p.x, s.z - p.z); });
    giveBall(tk, tk.isGK && s.type === 'gk');
    ball.x = s.x; ball.z = s.z; ball.y = BALL_R; ball.fixed = { x: s.x, z: s.z };
    if (TI && s.type === 'in') tk.tiHold = true;      // (khi dùng ném biên) nhặt bóng giơ qua đầu chờ ném
    const human = !demo && tk === controlled;
    tk.setType = s.type; tk.fkWall = !!s.wall; tk.think = 0.7; tk.hold = 0; tk.protectUntil = gt + 12;
    // Con đá: 8 giây để chọn hướng (phạt đền 10 giây); máy đá sau khoảng 1 giây
    tk.setUntil = gt + (human ? (s.type === 'pen' ? 10 : 8) : 2.5);
    // Hướng ban đầu của mũi tên: đá biên, đá phạt → bạn dễ nhận nhất; phạt góc → tiền đạo trước khung thành;
    // phạt đền → nhìn về khung thành. (Đá phạt muốn sút thì giữ SÚT: vòng ngắm tự đặt vào góc xa thủ môn)
    let face = Math.atan2((s.x - s.sx) || tk.t.dir, s.z - s.sz);
    if (s.type === 'pen') face = Math.atan2(gx - s.x, -s.z);
    else if (s.type !== 'gk') {
      const f4 = pIdx(tk.t, 4), fw = f4 !== tk ? f4 : pIdx(tk.t, 3);
      const r = s.type === 'corner' ? fw : (pickPassTarget(tk, false) || nearestTeammate(tk));
      if (r) { face = Math.atan2(r.x - s.x, r.z - s.z); tk.spAuto = human ? r : null; }
    } else if (human) {                              // (v19c) con phát bóng: mũi tên tự bám bạn trống nhất
      const r = gkThrowTarget(tk); if (r) { face = Math.atan2(r.x - s.x, r.z - s.z); tk.spAuto = r; }
    }
    tk.face = clampSetDir(tk, face);
    if (s.type === 'pen') input.aimZ = 0;            // phạt đền: vòng ngắm bắt đầu giữa khung thành, con kéo trái / phải chọn góc
    setp = null; state = 'play';
  }
}
// Máy thực hiện quả bóng chết
function aiSetKick(p) {
  const t = p.t, L = t.ai;
  if (isThrowIn(p)) { aiThrowIn(p); return; }
  if (p.setType === 'corner') { const f4 = pIdx(t, 4), fw = f4 !== p ? f4 : pIdx(t, 3); lobTo(p, t.dir * (HL - (F7 ? 4.5 : 3.2)), rand(-1, 1) * (GOAL_HW - 0.2), fw); return; }
  if (p.setType === 'pen') {
    // Phạt đền: chọn ngẫu nhiên 1 góc, sai số theo mức độ
    const side = Math.random() < 0.5 ? -1 : 1, weak = Math.random() < 0.15 * (L.aimErr || 1);   // đôi khi sút non vào giữa
    shootAt(p, t.dir * HL, weak ? gauss() * 0.4 : side * rand(0.8, GOAL_HW - 0.3) + gauss() * L.aimErr * 0.4,
      (weak ? rand(11, 13) : rand(15, 19)) * (L.pow || 1), rand(0.25, 1.75), { top: rand(-8, 3) });
    matchStats.shots[t.idx]++; return;
  }
  if (p.setType === 'fk') {
    const dg = Math.hypot(t.dir * HL - ball.x, ball.z);
    if (dg < (F7 ? 19 : 13) && Math.abs(ball.z) < HW * 0.75 && Math.random() < 0.5) {
      // Đá phạt gần khung thành: sút luôn vào góc xa thủ môn (có hàng rào thì sút vòng qua rào)
      const gk = teams[1 - t.idx].players[0];
      const side = gk.z > 0.2 ? -1 : gk.z < -0.2 ? 1 : (Math.random() < 0.5 ? -1 : 1);
      const tz = side * rand(0.6, GOAL_HW - 0.35) + gauss() * L.aimErr * 0.55;      // máy đá phạt không chuẩn như người
      if (p.fkWall) dipShot(p, tz, rand(0.1, 0.9)); else shootAt(p, t.dir * HL, tz, rand(15, 19) * (L.pow || 1), rand(0.3, 1.6), { top: rand(-8, 3) });
      matchStats.shots[t.idx]++; return;
    }
  }
  const r = pickPassTarget(p, false) || nearestTeammate(p);
  if (r) doPass(p, r); else passTo(p, p.x + t.dir * 8, 0, 3);
}
// Hết thời gian chờ mà chưa đá: tự đá để trận đấu không bị dừng
// (con đá: theo mũi tên; đang giữ SÚT thì sút luôn; phạt đền thì sút vào vòng ngắm)
function forceSetPiece() {
  const o = ball.owner;
  if (!o || !o.setUntil || gt < o.setUntil) return;
  o.setUntil = gt + 0.01;                    // vẫn tính là lượt đá bóng chết khi tự đá (để đá đúng kiểu)
  if (!demo && o === controlled) {
    if (input.charging && !isThrowIn(o)) { input.charging = false; humanShoot(o, Math.min(1, input.charge)); }
    else if (input.pCharging) { const k = input.pCharging, w = Math.min(1, input.pCharge); input.pCharging = null; humanSetKick(o, k, w); }
    else if (o.setType === 'pen') humanShoot(o, 0.55);
    else humanSetKick(o, 'pass');
  } else if (!o.isGK) aiSetKick(o);
  if (ball.owner === o && !o.tiAt) { o.setUntil = 0; ball.fixed = null; }   // (đang vung tay ném biên: chờ bóng rời tay)
}

// Ăn mừng: người ghi bàn chạy về phía các bạn cổ vũ, đồng đội chạy tới vây quanh
function celebrateMove() {
  for (const p of allPlayers) { p.dvx = 0; p.dvz = 0; }
  const g = goals[goals.length - 1], sc = g && g.scorer;
  if (!sc) return;
  moveTo(sc, clamp(sc.x, -HL + 4, HL - 4), HW - 2.6, 5.5);          // dừng cách biên 2,6 m: vừa khung máy quay đặt ở biên
  // các bạn đứng hai bên và phía sau người ghi bàn (nhìn từ máy quay ở biên gần) để không che mất bạn ấy
  const CHO = [[-1.0, -0.1], [1.0, -0.1], [-0.55, -1.0], [0.6, -1.05], [-1.75, -0.7], [1.8, -0.7]]; let k = 0;
  sc.t.players.forEach((q) => {
    if (q === sc || q.isGK) return;
    const c = CHO[k++ % CHO.length]; moveTo(q, sc.x + c[0], sc.z + c[1], 5.2);
  });
}

/* ---------- Đoạn phim mở đầu: phố Minh Khai → ngõ 622 → cổng trường → sân bóng → GIỚI THIỆU ĐỘI HÌNH ---------- */
// Kiểu truyền hình: 2 đội đứng 1 hàng ngang song song đường biên (đội nhà nửa sân trái x < 0, đội bạn nửa phải),
// quay mặt về phía máy quay; máy quay hạ thấp ngang mặt các bạn rồi lia từ trái sang phải, mỗi bạn hiện 1 thẻ tên.
const LU = {
  z: 2,            // hàng đứng cách giữa sân 2 m về phía máy quay (phía sau lưng các bạn là khán giả + băng rôn trường)
  x0: 1.4,         // bạn đứng gần vạch giữa sân nhất cách vạch 1,4 m (chừa chỗ cho quả bóng ở giữa)
  gap: 1.15,       // khoảng cách 2 bạn đứng cạnh nhau (m)
  colZ: -6,        // chỗ xuất phát của bạn đi đầu; các bạn sau cách nhau 1,1 m
  walk: 1.25,      // tốc độ đi bộ ra sân (m/s) – đúng dải "đi" của chuyển động mocap
  camY: 1.25, lookY: 0.92,   // độ cao máy quay và điểm nhìn khi lia hàng (ngang mặt / ngực các bạn)
};
const T_FLY = 11;                  // máy quay bay từ phố vào tới đầu hàng (s)
// Thời gian lia từ bạn thứ k sang bạn k+1 (trái → phải). Bạn thứ 4 = số 10 đội nhà (bạn con điều khiển): dừng lâu hơn,
// rồi lia qua khoảng trống giữa 2 đội; đội bạn lia nhanh hơn.
const LU_SEG = F7 ? [0.8, 0.8, 0.8, 0.8, 0.8, 1.0, 1.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5] : [0.9, 0.9, 0.9, 1.1, 1.5, 0.55, 0.55, 0.55, 0.55];
const LU_HOLD = 0.7, LU_END = 0.4; // dừng ở bạn đầu hàng / bạn cuối hàng
const LU_PAN = LU_HOLD + LU_SEG.reduce((s, v) => s + v, 0) + LU_END;
const T_RUN = F7 ? 4.4 : 3.2;      // 2 đội chạy vào vị trí giao bóng, máy quay nâng lên góc nhìn trận đấu (sân 7 xa hơn)
const INTRO_LEN = T_FLY + LU_PAN + T_RUN;
// Động tác chào của từng bạn khi được quay (theo thứ tự trái → phải): gật đầu / vẫy 1 tay / vẫy 2 tay (số 10 đội nhà)
const LU_GEST = F7 ? ['nod', 'wave', 'nod', 'wave', 'nod', 'wave', 'wave2', 'wave', 'nod', 'wave', 'nod', 'nod', 'wave', 'nod']
  : ['nod', 'wave', 'nod', 'wave', 'wave2', 'wave', 'nod', 'nod', 'wave', 'nod'];
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
// Đường bay: 7 điểm đầu giữ như cũ (phố → ngõ → cổng → nhìn toà nhà trường), 3 điểm cuối vòng qua góc sân trái,
// hạ dần xuống ngang mặt bạn đứng đầu hàng (x = −6)
const LU_X_FIRST = -(LU.x0 + (TEAM_N - 1) * LU.gap);
const W3 = (x, y, z) => new THREE.Vector3(warpX(x), y, warpZ(z));     // điểm gắn với khung cảnh trường (giãn theo sân 7)
// 3 điểm cuối chung cho mọi sân: vượt lưới sau, vòng qua góc sân trái, hạ dần xuống ngang mặt bạn đứng đầu hàng
const CUOI_P = [F7 ? V3(-12, 7.8, -17) : V3(-9.8, 7.6, -12.8), F7 ? V3(-13.5, 2.8, 5.8) : V3(-11, 2.8, 5.8), V3(LU_X_FIRST, LU.camY, LU.z + 3)];
const CUOI_L = [V3(LU_X_FIRST, 1, -4), V3(LU_X_FIRST - 0.5, 0.9, 1.5), V3(LU_X_FIRST, LU.lookY, LU.z)];
const BAY = {
  1: { p: [W3(-30, 7.5, STREET.z + 1), W3(12, 5.2, STREET.z + 1), W3(ALLEY.x + 0.3, 3.6, -76), W3(ALLEY.x - 0.2, 3, GATE.z - 8), W3(GATE.x + 4, 2.6, GATE.z), W3(8, 4.5, GATE.z + 1), W3(-9, 7.2, -30)],
    l: [W3(14, 3, STREET.z), W3(ALLEY.x, 3, -78), W3(ALLEY.x, 3, GATE.z - 4), W3(GATE.x - 2, 3, GATE.z + 4), W3(-73, 6, -26), W3(-60, 5, -26), W3(-32, 2, -27)],
    c: [[0.05, 'Phố Minh Khai', 'Hà Nội'], [1.9, 'Ngõ 622', 'Đường vào trường'], [4.2, 'Times School', 'Trường mình đây rồi!']] },
  // sân cỏ nhân tạo: dọc khu tập thể cũ → ngõ nhà ống → rẽ qua quán nước → vượt lưới vào sân
  2: { p: [W3(-19, 6.8, -26.5), W3(-4, 6.3, -29.5), W3(12, 6.0, -31), W3(26, 5.6, -31.5), W3(32, 4.2, -24.5), W3(21.5, 5.4, -21.8), W3(6, 8.2, -19.5)],
    l: [W3(-27, 7.2, -47), W3(1, 6.2, -47), W3(29, 5.0, -45), W3(35, 3.4, -20), W3(31, 2.6, -6), W3(8, 2.2, -15.5), W3(-12, 1.6, -4)],
    c: [[0.05, 'Khu tập thể cũ', 'Giữa phố Hà Nội'], [2.3, 'Ngõ nhỏ', 'Nhà ống san sát'], [4.6, 'Sân bóng Phố Xanh', 'Vào sân thôi!']] },
  // sân làng: cánh đồng → đường gạch → chui qua cổng làng → ao sen → sân đình → cây đa
  3: { p: [W3(52, 7.5, 24), W3(31.5, 4.4, 9), W3(25.8, 3.0, -8), W3(25.7, 2.3, -21.5), W3(23.2, 3.0, -31), W3(14.5, 4.2, -31), W3(8.5, 6.6, -21)],
    l: [W3(26, 3, -18), W3(25.6, 3, -24), W3(25.7, 2.9, -32), W3(20, 1.4, -34), W3(6, 1.8, -31), W3(-6, 3.4, -30), W3(-16, 2.6, -21)],
    c: [[0.05, 'Đường về làng', 'Đồng bằng Bắc Bộ'], [2.2, 'Cổng làng', 'Ao sen, giếng nước'], [4.7, 'Sân đình', 'Vào sân thôi!']] },
  4: { p: [W3(32.5, 15.5, 24.5), W3(12, 16.5, 27), W3(-10, 14.5, 25), W3(-27.5, 11, 14), W3(-29, 8.4, -4), W3(-21, 7.9, -16.5)],
    l: [W3(-20, 5, -26), W3(-12, 5, -32), W3(5, 5, -34), W3(22, 5.5, -27), W3(20, 3.5, -20), W3(6, 1.8, -8)],
    c: [[0.05, 'Sân vận động', 'Ngày hội bóng đá thiếu nhi'], [2.1, 'Khán đài kín chỗ', 'Cờ đỏ sao vàng rợp sân'], [4.6, 'Hai đội ra sân', 'Vào trận thôi!']] },
};
let introPos, introLook, introCaps;
function chonBay(v) {
  const B = BAY[v] || BAY[1]; introCaps = B.c;
  introPos = new THREE.CatmullRomCurve3([...B.p, ...CUOI_P], false, 'catmullrom', 0.35); introLook = new THREE.CatmullRomCurve3([...B.l, ...CUOI_L], false, 'catmullrom', 0.35);
  // TỐC ĐỘ BAY ĐỀU: các mốc cách nhau xa gần khác nhau nên đi đều theo số thứ tự mốc thì máy quay lúc vọt lúc khựng. Tính lại bảng
  // thời gian → vị trí với tốc độ lấy trung bình rộng quanh mỗi chỗ (đoạn phố dài bay nhanh, gần sân chậm dần, không còn nhịp giật)
  const N = 360, r = Math.round(N / (introPos.points.length - 1)), P = []; for (let k = 0; k <= N; k++) P.push(introPos.getPoint(k / N));
  const ds = []; for (let k = 0; k < N; k++) ds.push(P[k].distanceTo(P[k + 1]));
  const tb = (a) => a.map((_, k) => { let s = 0, n = 0; for (let i = Math.max(0, k - r); i <= Math.min(N - 1, k + r); i++) { s += a[i]; n++; } return s / n; }), V = tb(tb(ds));
  introMap = [0]; for (let k = 0; k < N; k++) introMap.push(introMap[k] + ds[k] / V[k]); const Z = introMap[N]; introMap = introMap.map((x) => x / Z);
}
let introMap = [0, 1];
// phần thời gian đã bay (0..1) → vị trí trên đường cong (0..1)
function introU(e) { let a = 0, b = introMap.length - 1; const n = b; while (b - a > 1) { const m = (a + b) >> 1; if (introMap[m] <= e) a = m; else b = m; } return Math.min(1, (a + (e - introMap[a]) / ((introMap[b] - introMap[a]) || 1)) / n); }
const introE = () => { const u = clamp(introT / T_FLY, 0, 1); return introU(u * u * (3 - 2 * u)); };          // chạy êm lúc đầu và lúc cuối
chonBay(1);
let introT = 0, introCap = 0;
let luOrder = [], luXs = [], luFocus = -1, luRun = false;

// Chỗ đứng lúc giao bóng: tiền đạo đội giao bóng đứng ngay sau bóng; sân 7 thì đội không giao bóng đứng ngoài
// vòng tròn giữa sân (bán kính 6 m); hậu vệ, tiền vệ trụ giữ chỗ trong đội hình
// (v21c) người giao bóng: tiền đạo (đứng giữa vòng tròn); tiền đạo đang bị thẻ đỏ thì bạn không phải thủ môn đứng gần vạch giữa nhất
function kickTaker(t) {
  return t.players.find((p) => p.role.line === 'F') ||
    t.players.filter((p) => !p.isGK).sort((a, c) => Math.abs(kickoffSpot(a, t.idx)[0]) - Math.abs(kickoffSpot(c, t.idx)[0]))[0] || t.players[0];
}
function kickoffSpot(p, kickTeamIdx) {
  const r = p.role, kick = p.team === kickTeamIdx; let u = r.u;
  if (r.line === 'F') u = kick ? -0.6 : (F7 ? -6.6 : -4);
  if (r.wide) u = -4.5;
  if (r.cm) u = kick ? -3.5 : -7;
  return [u * p.t.dir, r.v];
}
// Thứ tự đứng trong hàng (từ xa vạch giữa sân vào gần): thủ môn → hậu vệ → tiền vệ → tiền đạo (sân 5: đúng thứ tự cũ)
const LINE_RANK = { G: 0, D: 1, M: 2, F: 3 }, ROW_ORDER = [0, 1, 5, 2, 6, 3, 4];
const lineupRow = (t) => t.players.slice().sort((a, c) => LINE_RANK[a.role.line] - LINE_RANK[c.role.line] || ROW_ORDER.indexOf(a.idx) - ROW_ORDER.indexOf(c.idx));
function startIntro() {
  state = 'intro'; introT = 0; introCap = 0; setp = null; pending = null; penDive = null; chonBay(settings.venue);
  luFocus = -1; luRun = false;
  const b = ball; b.owner = null; b.x = 0; b.z = 0; b.y = BALL_R; b.vx = b.vy = b.vz = 0; b.inGoal = 0;
  // Mỗi đội 1 hàng dọc (đội nhà bên trái vạch giữa, đội bạn bên phải), thủ môn đi đầu. Bạn đi đầu rẽ xa nhất →
  // cả hàng rẽ nối đuôi nhau, không ai cắt ngang đường ai, và đứng xong cùng lúc (~10 s)
  for (const t of teams) {
    const s = t.idx === 0 ? -1 : 1;
    lineupRow(t).forEach((p, j) => {
      p.luCol = s * LU.x0; p.luX = s * (LU.x0 + (TEAM_N - 1 - j) * LU.gap); p.luIn = false; p.luLook = false; p.gest = null;
      p.introFace = 0;                                 // đứng trong hàng: quay mặt về phía máy quay (+z)
      p.luFold = p.isGK || (t.idx === 1 && j === 2);   // thủ môn (và 1 bạn đội khách) khoanh tay đứng "ngầu"
      p.x = p.luCol; p.z = LU.colZ - j * 1.1;
      p.vx = p.vz = p.dvx = p.dvz = 0; p.face = 0; p.celebrate = false; p.setUntil = 0; p.fallen = 0; p.lunge = 0;
    });
  }
  // Thứ tự lia (trái → phải): đội nhà thủ môn → số 10, rồi đội bạn từ tiền đạo → thủ môn
  luOrder = [...lineupRow(teams[0]), ...lineupRow(teams[1]).reverse()];
  luXs = luOrder.map((p) => p.luX);
  $('nutBoQua').classList.remove('an'); $('theCauThu').classList.add('an');
}
// Thời điểm (tính từ lúc bắt đầu lia) → vị trí lia liên tục f: 0 = bạn đầu hàng, 9 = bạn cuối hàng
function luF(tau) {
  let t = tau - LU_HOLD;
  if (t <= 0) return 0;
  for (let k = 0; k < LU_SEG.length; k++) { if (t < LU_SEG[k]) return k + t / LU_SEG[k]; t -= LU_SEG[k]; }
  return LU_SEG.length;
}
// Máy quay chậm lại khi tới từng bạn, nhanh hơn ở khoảng giữa 2 bạn (như người quay phim dừng ngắm từng người)
const luEase = (f) => f - 0.42 / (2 * Math.PI) * Math.sin(2 * Math.PI * f);
function luX(f) {
  const e = clamp(luEase(f), 0, luXs.length - 1), k = Math.min(luXs.length - 2, Math.floor(e));
  return luXs[k] + (luXs[k + 1] - luXs[k]) * (e - k);
}
// Tư thế máy quay khi lia hàng (màn hình dọc góc nhìn rộng hơn → đứng gần hơn để bạn nhỏ vẫn đủ to)
function luCam(f, P, L) {
  const x = luXs.length ? luX(f) : LU_X_FIRST, d = innerHeight > innerWidth ? 2.7 : 3.0;
  P.set(x, LU.camY, LU.z + d); L.set(x, LU.lookY, LU.z);
}
// Góc nhìn trận đấu lúc giao bóng (khớp đúng công thức trong updateCamera với bóng ở giữa sân → không bị giật)
function playCamPose(P, L) {
  const portrait = innerHeight > innerWidth;
  mayK = MAY[settings.may] || 1; P.set(0, (portrait ? CAM.hP : CAM.h) * mayK, (portrait ? CAM.backP : CAM.back) * mayK); L.set(0, portrait ? 0.3 : 0.7, portrait ? -1.5 : -2.4 * mayK);
}
// Hệ số động tác chào: hiện dần 0,25 s, tắt dần 0,3 s cuối
const gestW = (g, now) => clamp((now - g.t0) / 0.25, 0, 1) * clamp((g.t1 - now) / 0.3, 0, 1);
// Thẻ tên kiểu truyền hình: số áo (màu áo của bạn đó), tên, vị trí (+ sở trường với đội nhà), tên đội
function showCard(p) {
  const el = $('theCauThu'), i = p.idx;
  const hex = p.kid.palette.shirt.slice(1);
  const lum = (0.299 * parseInt(hex.slice(0, 2), 16) + 0.587 * parseInt(hex.slice(2, 4), 16) + 0.114 * parseInt(hex.slice(4, 6), 16)) / 255;
  el.style.setProperty('--mau', '#' + hex);
  el.style.setProperty('--chu', lum > 0.62 ? '#17324d' : '#ffffff');   // áo màu sáng → số màu tối cho dễ đọc
  el.querySelector('.so').textContent = p.num;
  el.querySelector('b').textContent = p.name;
  el.querySelector('small').textContent = p.role.label + (p.team === 0 ? ` · ${TRAITS[i]}` : '');
  el.querySelector('i').textContent = p.t.name;
  el.classList.remove('an', 'vao'); void el.offsetWidth; el.classList.add('vao');   // chạy lại hiệu ứng trượt vào
}
function introStep(dt) {
  introT += dt;
  const caps = introCaps;
  if (introCap < caps.length && introT < T_FLY && introE() * (introPos.points.length - 1) >= caps[introCap][0]) { showMsg(caps[introCap][1], caps[introCap][2], 2.4); introCap++; }
  if (introT < T_FLY + LU_PAN) {
    // ĐI RA SÂN: đi thẳng tới gần hàng ngang thì rẽ chéo về chỗ của mình (rẽ sớm 0,8 m để không phải dừng ở góc)
    for (const p of allPlayers) {
      if (!p.luIn && p.z < LU.z - 0.8) moveTo(p, p.luCol, LU.z, LU.walk);
      else { p.luIn = true; moveTo(p, p.luX, LU.z, LU.walk); }
      // đứng vào hàng rồi và máy quay đã xuống thấp → quay đầu nhìn theo máy quay
      p.luLook = introT > T_FLY - 1.5 && Math.hypot(p.x - p.luX, p.z - LU.z) < 0.35;
    }
    // LIA HÀNG: đổi thẻ tên khi máy quay qua điểm giữa 2 bạn; bạn đang được quay chào máy quay
    if (introT >= T_FLY - 0.3) {
      const k = clamp(Math.round(luF(introT - T_FLY)), 0, luOrder.length - 1);
      if (k !== luFocus) {
        luFocus = k;
        const p = luOrder[k], star = p === pIdx(teams[0], 4);
        showCard(p);
        p.gest = { kind: LU_GEST[k], t0: gt, t1: gt + (star ? 2.4 : p.team === 0 ? 1.5 : 1.1) };
        if (k === 0 || star) Sound.cheer(true, star ? 0.6 : 0.4);            // các bạn reo khi bắt đầu giới thiệu và khi tới bạn số 10
      }
    }
  } else {
    // GIỚI THIỆU XONG: ẩn thẻ, 2 đội chạy vào vị trí giao bóng, tới nơi thì quay mặt về phía khung thành đối phương
    if (!luRun) {
      luRun = true; $('theCauThu').classList.add('an');
      for (const p of allPlayers) { p.luLook = false; p.gest = null; p.introFace = p.t.dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
    }
    for (const p of allPlayers) { const [x, z] = kickoffSpot(p, 0); moveTo(p, x, z, F7 ? (p.isGK ? 6.6 : 5.6) : p.isGK ? 5.4 : 4.6); }
  }
  if (introT >= INTRO_LEN) endIntro();
}
function endIntro() {
  if (state !== 'intro') return;
  kickoff(0);
  showMsg('BẮT ĐẦU!', startNote(), 2.4);
}
// Dòng nhỏ lúc bắt đầu trận: thời gian trận, đội giao bóng, đội bạn đá đội hình / lối chơi nào
const startNote = () => `Trận ${settings.minutes} phút, 2 hiệp · ${teams[0].name} giao bóng · ${teams[1].name} đá ${tacticText(teams[1])}`;
const _luP = new THREE.Vector3(), _luL = new THREE.Vector3(), _pcP = new THREE.Vector3(), _pcL = new THREE.Vector3();
function introCamera() {
  if (introT < T_FLY) {
    const e = introE();
    camera.position.copy(introPos.getPoint(e));
    camLook.copy(introLook.getPoint(e));
    // Đoạn cuối: kéo dần về đúng tư thế lia hàng (màn hình dọc máy quay đứng gần hơn điểm cuối đường bay)
    const w = clamp((e - 0.8) / 0.2, 0, 1), ws = w * w * (3 - 2 * w);
    if (ws > 0) {
      luCam(0, _luP, _luL);
      camera.position.addScaledVector(_luP.sub(introPos.points[introPos.points.length - 1]), ws);
      camLook.addScaledVector(_luL.sub(introLook.points[introLook.points.length - 1]), ws);
    }
  } else if (introT < T_FLY + LU_PAN) {
    luCam(luF(introT - T_FLY), camera.position, camLook);
  } else {
    // Nâng máy quay từ cuối hàng lên góc nhìn trận đấu trong lúc 2 đội chạy vào vị trí
    const u = clamp((introT - T_FLY - LU_PAN) / (T_RUN - 0.2), 0, 1), e = u * u * (3 - 2 * u);
    luCam(luXs.length - 1, _luP, _luL); playCamPose(_pcP, _pcL);
    camera.position.lerpVectors(_luP, _pcP, e); camLook.lerpVectors(_luL, _pcL, e);
  }
  camera.lookAt(camLook);
}

// Bước mô phỏng cố định
function step(dt) {
  if (state === 'replay') { replayTick(dt); return; }   // đang phát lại: dừng mô phỏng (đồng hồ trận cũng dừng)
  gt += dt;
  if (state === 'intro') { introStep(dt); if (state === 'intro') movePlayers(dt); return; }
  // ĐỒNG HỒ CHẠY LIÊN TỤC, kể cả lúc đá biên, phạt góc, giao bóng, ăn mừng → trận "5 phút" dài đúng 5 phút thật.
  // Vì sao đổi: trước đây đồng hồ dừng mỗi lần bóng chết, trận dài thêm 40–70 giây và đồng hồ trông như đứng yên.
  const running = !demo && !pso && (state === 'play' || state === 'out' || state === 'setpiece' || state === 'kickoff' || state === 'goal');
  // (v21) cầu thủ bị thẻ đỏ: đếm ngược 1 phút theo đồng hồ trận rồi vào lại sân
  if (running && benched.length) for (const p of benched.slice()) { p.offT -= dt; if (p.offT <= 0) returnPlayer(p); }
  if (running) {
    clock = Math.max(0, clock - dt); elapsed += dt;
    const sec = Math.ceil(clock);
    if (sec !== lastTick) { lastTick = sec; if (sec <= 10 && sec > 0) Sound.tick(sec <= 3); }   // 10 giây cuối mỗi hiệp: bíp mỗi giây
  }
  if (state === 'play') { if (!demo && ball.owner) matchStats.poss[ball.owner.team]++; }
  else stateT -= dt;
  if (state === 'play') {
    forceSetPiece();
    throwInTick(); gkThrowTick();
    if (!demo && controlled && !(pso && controlled.isGK)) updateHuman(controlled, dt);
    if (pso) psoAI(dt);
    else { updateTeamAI(teams[0], dt); updateTeamAI(teams[1], dt); }
  } else if (state === 'setpiece') updateSetPiece(dt);
  else if (state === 'goal') celebrateMove();
  else for (const p of allPlayers) { p.dvx = 0; p.dvz = 0; }
  movePlayers(dt);
  refStep(dt);
  updateBall(dt);
  if (state === 'play') { checkPossession(); if (!demo && !pso) autoSwitch(); }
  if (pso) { psoTick(); if (state === 'pso' && stateT <= 0) psoNextKick(); }   // (stateT của 'pso' đã đếm lùi ở trên)
  if (!demo && !pso && (state === 'play' || state === 'goal')) recordFrame();
  if (!demo) updateHints(dt);
  if (running && clock <= 0 && state !== 'goal' && !penPending()) {   // đã thổi phạt đền thì phải đá xong mới hết giờ
    // Hết giờ: cú sút đang bay về phía khung thành thì chờ tối đa 1,5 s cho cú sút đó có kết quả rồi mới thổi còi
    const b = ball, flying = state === 'play' && !b.owner && Math.hypot(b.vx, b.vz) > 8 && Math.abs(b.x) > HL - 15 && b.vx * b.x > 0;
    if (flying && graceT < 1.5) graceT += dt; else endPeriod();
  }
  else if (state === 'kickoff' && stateT <= 0) state = 'play';
  else if (state === 'out' && stateT <= 0) beginSetPiece();
  else if (state === 'goal' && stateT <= 0 && pso) { state = 'pso'; stateT = 0.2; for (const p of allPlayers) p.celebrate = false; }
  else if (state === 'goal' && stateT <= 0) {
    if (!demo && settings.replay !== false && startReplay()) { /* đang phát lại bàn thắng; xong thì giao bóng */ }
    else if (!demo && clock <= 0) endPeriod(); else kickoff(concedeTeam);
  }
  else if (state === 'half' && stateT <= 0) startSecondHalf();
}


/* ---------- PHÁT LẠI BÀN THẮNG (v15) ----------
   Trong trận, cứ 2 bước mô phỏng (30 lần/giây) ghi lại vị trí bóng + trạng thái động tác của 10 cầu thủ (tối đa 7 giây
   gần nhất). Ghi bàn xong (hết đoạn ăn mừng) chiếu lại từ 3,5 giây trước bàn thắng tới 0,7 giây sau (~6,5 giây xem):
   đoạn đầu camera cao bám bóng (90 % tốc độ), từ 0,9 giây trước bàn thắng cắt sang góc thấp sau khung thành, quay chậm 40 %.
   Trong lúc phát lại đồng hồ trận dừng. Bấm "Bỏ qua" (hoặc Space / Enter / Esc) để giao bóng ngay. */
const REC = { frames: [], every: 0, goalT: 0, side: 1 };
const REC_KEYS = ['x', 'z', 'face', 'vx', 'vz', 'phase', 'kickT', 'jumpY', 'dive', 'diveSide', 'lunge', 'fallen', 'down', 'throwStart', 'trickK', 'trickT0', 'trickDur', 'trickSide', 'trickArr',
  'kickT0', 'kickK', 'kickM', 'kickW', 'diveDur', 'diveLow', 'tiHold', 'tiT0'];
let rep = null, visT = null;           // visT: "giờ" dùng cho động tác khi đang phát lại (null = giờ mô phỏng thật)
function recordFrame() {
  if (++REC.every % 2) return;
  const q = ball.mesh.quaternion;
  REC.frames.push({
    t: gt, b: [ball.x + ballVisOff.x, Math.max(BALL_R * 0.9, ball.y + ballVisOff.y), ball.z + ballVisOff.z, q.x, q.y, q.z, q.w],
    p: allPlayers.map((p) => { const o = {}; for (const k of REC_KEYS) o[k] = p[k] || 0; o.celebrate = p.celebrate; o.save = p.save ? { ...p.save } : null; return o; }),
  });
  while (REC.frames.length && gt - REC.frames[0].t > 7) REC.frames.shift();
}
function startReplay() {
  const clip = REC.frames.filter((f) => f.t >= REC.goalT - 3.5 && f.t <= REC.goalT + 0.7);
  if (clip.length < 20) return false;
  rep = { clip, i: 0, t: clip[0].t, end: clip[clip.length - 1].t, cut: false };
  state = 'replay';
  document.body.classList.add('phatLai'); $('phatLai').classList.remove('an'); $('nutBoQua').classList.remove('an');
  $('goiY').classList.remove('hien');
  return true;
}
function endReplay() {
  if (state !== 'replay') return;
  rep = null; visT = null; REC.frames.length = 0;
  document.body.classList.remove('phatLai'); $('phatLai').classList.add('an'); $('nutBoQua').classList.add('an');
  if (!demo && clock <= 0) endPeriod(); else kickoff(concedeTeam);
  playCamPose(camera.position, camLook);          // cắt thẳng về góc máy trận đấu
}
const _rq0 = new THREE.Quaternion(), _rq1 = new THREE.Quaternion(), _rl = new THREE.Vector3();
// Tiến thời gian phát lại theo giờ mô phỏng (gọi trong step) → chạy đúng cả khi chỉ chạy mô phỏng không vẽ
function replayTick(dt) {
  const R = rep; if (!R) return;
  R.t += dt * (R.t >= REC.goalT - 0.9 ? 0.4 : 0.9);
  if (R.t >= R.end) endReplay();
}
// Vẽ khung hình phát lại tại thời điểm rep.t (gọi trong vòng lặp vẽ)
function renderReplay(d, time) {
  const R = rep; if (!R) return;
  const slow = R.t >= REC.goalT - 0.9, rate = slow ? 0.4 : 0.9;
  const rt = R.t + acc * rate;                 // cộng phần thời gian lẻ chưa tới bước tính → hình chạy đều
  while (R.i < R.clip.length - 2 && R.clip[R.i + 1].t <= rt) R.i++;
  const A = R.clip[R.i], B = R.clip[R.i + 1], f = clamp((rt - A.t) / ((B.t - A.t) || 1), 0, 1), L = (a, c) => a + (c - a) * f;
  visT = rt;
  // Bóng
  const bx = L(A.b[0], B.b[0]), by = L(A.b[1], B.b[1]), bz = L(A.b[2], B.b[2]);
  ball.mesh.position.set(bx, by, bz);
  updateNets(d * rate);                       // lưới mềm phồng / rung theo quả bóng cả khi phát lại
  _rq0.set(A.b[3], A.b[4], A.b[5], A.b[6]); _rq1.set(B.b[3], B.b[4], B.b[5], B.b[6]);
  ball.mesh.quaternion.slerpQuaternions(_rq0, _rq1, f);
  const hs = clamp(1 - (by - BALL_R) / 6, 0.4, 1); ball.shadow.position.set(bx, 0.035, bz); ball.shadow.scale.set(0.5 * hs, 0.5 * hs, 1);
  // Cầu thủ: vị trí nội suy, các trạng thái động tác lấy theo khung gần nhất rồi vẽ như bình thường
  allPlayers.forEach((p, i) => {
    const a = A.p[i], c = B.p[i];
    for (const k of REC_KEYS) p[k] = a[k];
    p.x = L(a.x, c.x); p.z = L(a.z, c.z);
    let df = c.face - a.face; df = Math.atan2(Math.sin(df), Math.cos(df)); p.face = a.face + df * f;
    p.celebrate = a.celebrate; p.save = a.save;
    updateKid(p, d * rate, time);
  });
  ring.visible = arrow.visible = landRing.visible = crossRing.visible = aimRing.visible = aimLine.visible = false;
  // Camera: góc cao bám bóng → cắt sang góc thấp sau khung thành lúc dứt điểm
  const s = REC.side;
  if (!slow) camPos.set(bx - s * 5, 6.5, bz + 10);
  else { if (!R.ben) R.ben = R.clip[R.clip.length - 1].b[2] >= 0 ? -1 : 1; camPos.set(s * (HL + 2.55), 2.55, R.ben * (GOAL_HW + 1.0)); }          // đứng ở góc đối diện chỗ bóng vào, không đổi bên giữa chừng
  if (slow && !R.cut || !R.vao) { R.cut = slow; R.vao = true; camera.position.copy(camPos); }
  camera.position.lerp(camPos, 1 - Math.exp(-d * (slow ? 3 : 4)));
  _rl.set(bx, Math.max(0.6, by * 0.8), bz); camera.lookAt(_rl);
}

/* ---------- NỐI MƯỢT ĐỘNG TÁC (v31) ----------
   Cách các trò chơi bóng đá lớn đang dùng (inertialization): mỗi khung hình tính dáng mục tiêu như cũ; nếu dáng mục tiêu nhảy đột ngột
   so với đà chuyển động của khung trước (đổi động tác, đổi trạng thái) thì không cho hình nhảy theo, mà ghi lại độ lệch giữa dáng đang
   hiện và dáng mục tiêu rồi cho độ lệch tắt dần như lò xo tới hạn (nửa đời NM_H giây). Vì sao không làm trễ cả dáng: làm trễ thì cú đá
   nhanh bị mềm đi; cách này chỉ xử lý đúng chỗ nối, phần còn lại giữ nguyên động tác quay từ người thật.
   Lưu cho từng người: t – dáng mục tiêu khung trước, o – dáng đã hiện khung trước, w – tốc độ góc đã hiện, x, v – độ lệch và tốc độ lệch. */
const NM_H = 0.060, NM_J = MB + 1;                 // 22 khớp + 1 ô cho hướng cả người
// ngưỡng nhảy (rad) trong 1/60 giây: thân, đầu nhỏ; tay chân lớn hơn vì cú đá thật có gia tốc góc cao
const NM_NG = Float32Array.from({ length: NM_J }, (_, j) => (j <= 5 ? 0.13 : j === 6 || j === 10 ? 0.16 : j === MB ? 0.20 : 0.30));
const _nq = new Float32Array(4), _nr = new Float32Array(3), _nd = new Float32Array(NM_J * 3);
// véc-tơ xoay từ quaternion a⁻¹ tới b: log(b · a⁻¹)
function qLech(b, bi, a, ai, out, oi) {
  const ax = -a[ai], ay = -a[ai + 1], az = -a[ai + 2], aw = a[ai + 3], bx = b[bi], by = b[bi + 1], bz = b[bi + 2], bw = b[bi + 3];
  let x = bw * ax + bx * aw + by * az - bz * ay, y = bw * ay - bx * az + by * aw + bz * ax, z = bw * az + bx * ay - by * ax + bz * aw, w = bw * aw - bx * ax - by * ay - bz * az;
  if (w < 0) { x = -x; y = -y; z = -z; w = -w; }
  const s = Math.hypot(x, y, z), k = s < 1e-7 ? 2 : 2 * Math.atan2(s, w) / s; out[oi] = x * k; out[oi + 1] = y * k; out[oi + 2] = z * k;
}
// quaternion = exp(r) · q
function qXoay(r, ri, q, qi, out, oi) {
  const a = Math.hypot(r[ri], r[ri + 1], r[ri + 2]), h = a * 0.5, k = a < 1e-7 ? 0.5 : Math.sin(h) / a, x = r[ri] * k, y = r[ri + 1] * k, z = r[ri + 2] * k, w = Math.cos(h);
  const qx = q[qi], qy = q[qi + 1], qz = q[qi + 2], qw = q[qi + 3];
  out[oi] = w * qx + x * qw + y * qz - z * qy; out[oi + 1] = w * qy - x * qz + y * qw + z * qx; out[oi + 2] = w * qz + x * qy - y * qx + z * qw; out[oi + 3] = w * qw - x * qx - y * qy - z * qz;
}
function noiMuot(p, k, dt, moi) {
  let S = p.nm; if (!S) S = p.nm = { t: new Float32Array(NM_J * 4), o: new Float32Array(NM_J * 4), w: new Float32Array(NM_J * 3), x: new Float32Array(NM_J * 3), v: new Float32Array(NM_J * 3), c: new Float32Array(NM_J * 4), d: new Float32Array(NM_J * 3), on: false, cho: false };
  const c = S.c, b = k.bones, yaw = k.root.rotation.y;
  for (let j = 0; j < MB; j++) { const q = b[j + 1].quaternion, o = j * 4; c[o] = q.x; c[o + 1] = q.y; c[o + 2] = q.z; c[o + 3] = q.w; }
  { const o = MB * 4; c[o] = 0; c[o + 1] = Math.sin(yaw / 2); c[o + 2] = 0; c[o + 3] = Math.cos(yaw / 2); }
  if (!S.on || moi || !(dt > 0) || dt > 0.1) {                                 // mới vào cảnh, vừa bị dời chỗ: lấy thẳng dáng mục tiêu
    if (!S.on || moi || dt > 0.1) { S.t.set(c); S.o.set(c); S.w.fill(0); S.x.fill(0); S.v.fill(0); S.d.fill(0); S.on = true; S.cho = false; return; }
    // (đang dừng hình: giữ nguyên độ lệch)
    for (let j = 0; j < NM_J; j++) qXoay(S.x, j * 3, c, j * 4, S.o, j * 4);
  } else {
    let nhay = false;
    for (let j = 0; j < NM_J; j++) { const o = j * 3; qLech(c, j * 4, S.t, j * 4, _nd, o); if (!nhay && Math.hypot(_nd[o] - S.d[o] * dt, _nd[o + 1] - S.d[o + 1] * dt, _nd[o + 2] - S.d[o + 2] * dt) > NM_NG[j] * Math.max(0.5, dt * 60)) nhay = true; }
    const y = 2 * Math.LN2 / NM_H, e = Math.exp(-y * dt);
    for (let j = 0; j < NM_J; j++) {
      const o = j * 3, q = j * 4;
      if (nhay) {                                                             // chỗ nối: dáng hiện đi tiếp theo đà cũ, độ lệch tính lại từ đó
        _nr[0] = S.w[o] * dt * 0.8; _nr[1] = S.w[o + 1] * dt * 0.8; _nr[2] = S.w[o + 2] * dt * 0.8; qXoay(_nr, 0, S.o, q, _nq, 0);
        qLech(_nq, 0, c, q, S.x, o); S.d[o] = S.d[o + 1] = S.d[o + 2] = 0;
      } else for (let i = 0; i < 3; i++) {
        S.d[o + i] = _nd[o + i] / dt;
        if (S.cho) S.v[o + i] = clamp(S.w[o + i] - S.d[o + i], -14, 14);        // khung ngay sau chỗ nối: biết tốc độ của động tác mới → tính tốc độ lệch
        const x = S.x[o + i], v = S.v[o + i], g = v + x * y; S.x[o + i] = e * (x + g * dt); S.v[o + i] = e * (v - g * y * dt);
      }
      qXoay(S.x, o, c, q, _nq, 0); qLech(_nq, 0, S.o, q, _nr, 0); for (let i = 0; i < 3; i++) S.w[o + i] = clamp(_nr[i] / dt, -25, 25);
      S.o[q] = _nq[0]; S.o[q + 1] = _nq[1]; S.o[q + 2] = _nq[2]; S.o[q + 3] = _nq[3];
    }
    S.cho = nhay; if (nhay) STAT.noi = (STAT.noi || 0) + 1;
  }
  S.t.set(c);
  // độ cao hông và độ cao cả người (bật nhảy, ngã): cùng cách, 1 chiều mỗi trục
  const hp = b[1].position, ry = k.root.position.y, M = S.m || (S.m = { t: [hp.x, hp.y, hp.z, ry], x: [0, 0, 0, 0], v: [0, 0, 0, 0], d: [0, 0, 0, 0], o: [hp.x, hp.y, hp.z, ry], w: [0, 0, 0, 0] }), T = [hp.x, hp.y, hp.z, ry];
  if (moi || dt > 0.1) { M.t = T; M.o = T.slice(); M.x.fill(0); M.v.fill(0); M.d.fill(0); M.w.fill(0); }
  else if (dt > 0) {
    const y = 2 * Math.LN2 / NM_H, e = Math.exp(-y * dt);
    for (let i = 0; i < 4; i++) {
      const d = (T[i] - M.t[i]) / dt;
      if (Math.abs(d - M.d[i]) * dt > 0.03) { const q = M.o[i] + M.w[i] * dt * 0.8; M.x[i] = q - T[i]; M.v[i] = clamp(M.w[i], -3, 3); M.d[i] = 0; }
      else { M.d[i] = d; const g = M.v[i] + M.x[i] * y; M.x[i] = e * (M.x[i] + g * dt); M.v[i] = e * (M.v[i] - g * y * dt); }
      const q = T[i] + M.x[i]; M.w[i] = clamp((q - M.o[i]) / dt, -5, 5); M.o[i] = q; M.t[i] = T[i];
    }
    hp.set(M.o[0], M.o[1], M.o[2]); k.root.position.y = Math.max(0, M.o[3]);
  }
  for (let j = 0; j < MB; j++) { const o = j * 4; b[j + 1].quaternion.set(S.o[o], S.o[o + 1], S.o[o + 2], S.o[o + 3]); }
  { const o = MB * 4; k.root.rotation.y = 2 * Math.atan2(S.o[o + 1], S.o[o + 3]); }
}

/* ---------- Cập nhật hình ảnh mỗi khung hình ---------- */
const rollQ = new THREE.Quaternion(), rollAxis = new THREE.Vector3();
function updateKid(p, dt, time) {
  const k = p.kid, L = p.look, sp = Math.hypot(p.vx, p.vz), amt = clamp(sp / 6, 0, 1), now = visT ?? gt;
  // (v20) HƯỚNG NGƯỜI TRÊN HÌNH vf: bám hướng mặt của trò chơi (p.face) nhưng xoay tối đa VF_RATE (14 rad/s ≈ quay ngược
  // 180° trong 0,22 s). Hướng mặt dùng cho luật chơi (giữ bóng, hướng sút) giữ nguyên. Các lúc cần đúng hướng ngay
  // (bay người, nằm sân, quay 360, chờ đá phạt xoay mũi tên, đang diễn động tác sút / chuyền, bị dịch chỗ tức thì) thì
  // hình theo ngay hướng mặt
  const doiCho = p.vfX == null || Math.hypot(p.x - p.vfX, p.z - p.vfZ) > 1.0;          // vừa bị dời chỗ tức thì
  const jump = doiCho || p.vfS !== state;
  p.vfX = p.x; p.vfZ = p.z; p.vfS = state;
  const snap = jump || p.dive > 0 || p.down > 0 || (p.trickFace != null && p.trick) || (ball.owner === p && p.setUntil > gt)
    || (p.mxA && p.aw > 0.3) || p.fallen > 0;
  if (p.vf == null || snap) p.vf = p.face;
  else if (dt > 0) { let d = p.face - p.vf; d = Math.atan2(Math.sin(d), Math.cos(d)); p.vf += clamp(d, -VF_RATE * dt, VF_RATE * dt); }
  // (v20) NGHIÊNG NGƯỜI THEO GIA TỐC (lọc ~0,11 s): dọc thân aF > 0 tăng tốc → ngả trước, aF < 0 phanh → ngả sau;
  // ngang thân aS (+ = về phía trái nhân vật, gồm cả lực hướng tâm khi vào cua) → nghiêng vào phía trong cua.
  // Góc nghiêng ≈ một nửa góc cân bằng atan(a/g) của người thật, giới hạn 9–11° (ngả) và 15° (nghiêng cua)
  if (jump || p.lax == null) { p.lvx = p.vx; p.lvz = p.vz; p.lax = 0; p.laz = 0; p.leanP = 0; p.leanR = 0; }
  else if (dt > 0) {
    const ka = Math.min(1, dt * 9);
    p.lax += (clamp((p.vx - p.lvx) / dt, -60, 60) - p.lax) * ka; p.laz += (clamp((p.vz - p.lvz) / dt, -60, 60) - p.laz) * ka;
    p.lvx = p.vx; p.lvz = p.vz;
    const fx = Math.sin(p.vf), fz = Math.cos(p.vf), aF = p.lax * fx + p.laz * fz, aS = p.lax * fz - p.laz * fx;
    const on = p.dive > 0 || p.down > 0 || p.fallen > 0 || p.lunge > 0 || p.celebrate || state === 'intro' ? 0 : 1;
    p.leanP = clamp(aF / 9.8 * 0.5, -0.19, 0.16) * on; p.leanR = clamp(-aS / 9.8 * 0.45, -0.26, 0.26) * on;
  }
  p.spT = jump || p.spT == null ? sp : p.spT + (sp - p.spT) * Math.min(1, dt * 11);          // (v31) tốc độ đã lọc ~0,1 s, dùng để chia trọng số đứng – đi – chạy
  p.phase += dt * (4 + sp * 2.4) * L.cad;         // mỗi bạn có nhịp chạy riêng
  const s = Math.sin(p.phase), A = L.amp;
  let lL = s * 0.95 * amt, lR = -s * 0.95 * amt, aL = -s * 0.75 * amt * A, aR = s * 0.75 * amt * A, armZ = 0;
  const bob = Math.abs(Math.cos(p.phase)) * 0.07 * amt;
  if (p.kickT > 0) {
    p.kickT -= dt;
    const q = Math.sin((1 - p.kickT / 0.28) * Math.PI);
    lR = -1.4 * q; lL = 0.3 * q; aL = 0.6 * q; aR = -0.6 * q;
  }
  let thr = null;
  if (p.throwStart && now - p.throwStart >= 0 && now - p.throwStart < THROW_DUR) {   // thủ môn ném bóng 1 tay qua đầu
    thr = throwPose(now - p.throwStart); aL = thr.aL; aR = thr.aR; armZ = 0;
    const w = clamp((now - p.throwStart) / 0.22, 0, 1); lL = -0.35 * w; lR = 0.25 * w;   // chân khác phía tay ném bước lên trước
  }
  // ĂN MỪNG (v19c): số áo chẵn nhảy múa, số lẻ nhảy cẫng – nhưng CHỈ khi đã gần đứng yên.
  // Vì sao: bản cũ phát động tác nhảy tại chỗ cả lúc đang chạy 5 m/s tới chỗ ăn mừng → bàn chân không bước theo quãng đường
  // đi được, chân trụ trôi theo người đúng bằng tốc độ chạy (đo được 4,8–5,2 m/s) → nhìn như trượt trên sân.
  // Nay: đang chạy thì chân theo vòng chạy thật (bước chân khớp tốc độ), chỉ 2 tay ăn mừng (số chẵn dang tay như máy bay,
  // số lẻ giơ 2 tay qua đầu); chậm dần dưới ~1,3 m/s thì hoà sang nhảy múa, đứng hẳn (≤ 0,5 m/s) thì nhảy trọn vẹn.
  const dancer = MOCAP && p.celebrate && (p.num || 0) % 2 === 0;
  const cu = clamp((sp - 0.5) / 0.8, 0, 1), celStill = p.celebrate ? 1 - cu * cu * (3 - 2 * cu) : 0;   // 1 = đứng yên, 0 = đang chạy
  const dance = dancer && celStill > 0.001;
  const jumpCel = p.celebrate && !dancer && sp < 0.9;            // nhảy cẫng tại chỗ (dựng bằng mã)
  const celRun = p.celebrate && !jumpCel && celStill < 0.999;    // đang chạy ăn mừng: tay dựng bằng mã, chân theo vòng chạy
  if (jumpCel) { p.jumpY = Math.abs(Math.sin(time * 7 + p.phase0)) * 0.3 * celStill; aL = aR = -2.9; armZ = 0.25; }
  else p.jumpY = Math.max(0, p.jumpY - dt * 1.4);
  if (celRun) {
    if ((p.num || 0) % 2 === 0) { aL = aR = -0.25; armZ = 1.2 + 0.12 * Math.sin(time * 5 + (p.phase0 || 0)); }   // dang tay như máy bay
    else { aL = aR = -2.75; armZ = 0.3; }                                                                    // giơ 2 tay qua đầu
  }
  const hug = p.isGK && ball.owner === p && ball.hands && !thr;   // ôm bóng sát ngực
  if (hug) { aL = aR = -0.35; }
  let tiltZ = 0, tiltX = amt * 0.16;              // chạy càng nhanh càng ngả người về trước
  p.diveY = 0;
  if (p.dive > 0 || p.down > 0) {
    // BAY NGƯỜI sang trái/phải (theo hệ trục của chính thủ môn): người nghiêng gần nằm ngang, bật lên rồi rơi xuống,
    // 2 tay duỗi thẳng về phía bóng; tiếp đất thì nằm sân một lúc rồi mới đứng dậy
    const localSide = Math.sign(p.diveSide * -Math.sin(p.face)) || 1;
    const prog = p.dive > 0 ? clamp((0.55 - p.dive) / 0.4, 0, 1) : 1;
    tiltZ = -localSide * prog * 1.42;
    p.diveY = MX ? 0 : p.dive > 0 ? 0.3 * Math.sin(clamp((0.55 - p.dive) / 0.55, 0, 1) * Math.PI) + 0.06 : 0.06;
    aL = aR = -2.8; lL = 0.2; lR = -0.25;
  } else if (p.isGK && p.save) {
    // BẮT BÓNG: bật cao 2 tay trên đầu / 2 tay ôm bóng trước ngực / cúi người hốt bóng sát đất
    const sv = p.save;
    const q = clamp((now - sv.start) / sv.dur, 0, 1), up = Math.sin(q * Math.PI);
    if (sv.kind === 'high') { aL = aR = -2.6; if (!MX) p.jumpY = Math.max(p.jumpY, (sv.h ?? 0.3) * up); }
    else if (sv.kind === 'mid') { aL = aR = -0.6; tiltX = -0.15 * up; }
    else if (sv.kind === 'low') { aL = aR = -0.6; tiltX = 0.6 * up; lL = lR = -0.45 * up; }
    if (q >= 1) p.save = null;
  }
  if (p.lunge > 0 || p.fallen > 0) { tiltX = p.fallen > 0 ? -0.7 : -0.45; lR = -1.2; lL = 0.2; aL = aR = -0.6; }
  // Gối gập khi chân đưa từ sau ra trước (pha thu chân); khuỷu tay gập khi chạy
  let kL = amt * (0.15 + 1.0 * Math.max(0, Math.cos(p.phase))), kR = amt * (0.15 + 1.0 * Math.max(0, -Math.cos(p.phase)));
  let eL = -(0.15 + 1.0 * amt), eR = eL;
  if (p.kickT > 0) { const q = Math.sin((1 - p.kickT / 0.28) * Math.PI); kR = 0.9 * (1 - q); kL = 0.25; }
  if (p.celebrate || p.dive > 0 || p.down > 0) { eL = eR = -0.12; }
  if (thr) { eL = thr.eL; eR = thr.eR; }
  if (p.isGK && p.save && p.dive <= 0 && now - p.save.start < p.save.dur) {
    if (p.save.kind === 'high') eL = eR = -0.1;
    else if (p.save.kind === 'mid') eL = eR = -1.3;
    else if (p.save.kind === 'low') { eL = eR = -0.25; kL = kR = 1.0; }
  }
  if (hug && !(p.save && now - p.save.start < p.save.dur)) { eL = eR = -1.48; }   // cẳng tay ôm 2 bên quả bóng
  if (p.lunge > 0 || p.fallen > 0) { kL = 0.9; kR = 0; eL = eR = -0.4; }
  if (!demo && p === controlled && (input.charging || input.pCharging) && ball.owner === p) {
    // LẤY ĐÀ: giữ nút sút càng lâu, chân sút co ra sau càng nhiều, tay dang rộng (nhìn thấy được lực sút);
    // giữ nút chuyền thì co chân ít hơn
    const w = Math.min(1, input.charging ? input.charge : input.pCharge * 0.6);
    lR = 0.3 + 0.8 * w; kR = 0.3 + 1.0 * w; aL = -0.3 - 0.5 * w; aR = 0.3 + 0.4 * w;
  }
  // ---- LỪA BÓNG (dựng bằng mã – thư viện chuyển động người thật chưa có các động tác này) ----
  // Chân thực hiện ngược phía bứt đi (bứt sang trái → chân phải, như cầu thủ thuận chân phải); lLz/lRz: góc dạng/khép háng
  let lLz = 0, lRz = 0, trickProc = false;
  if (p.trickK && now >= p.trickT0 && now - p.trickT0 < p.trickDur + 0.05) {
    const tu = clamp((now - p.trickT0) / p.trickDur, 0, 1), useR = (p.trickSide || 1) > 0;
    const out = useR ? -1 : 1;              // hướng "ra ngoài" của chân thực hiện theo trục x của nhân vật
    const leg = (hx, hz, kn) => { if (useR) { lL = hx; lLz = hz; kL = kn; } else { lR = hx; lRz = hz; kR = kn; } };
    if (p.trickK === 1) {                   // FLIP FLAP: nhấc chân → má ngoài đẩy ra → má trong kéo vào → bứt đi
      trickProc = tu < 0.85;
      if (tu < 0.18) { const w = tu / 0.18; leg(-0.35 * w, 0, 0.5 * w); }
      else if (tu < 0.45) leg(-0.4, out * 0.42 * Math.sin((tu - 0.18) / 0.27 * Math.PI / 2), 0.45);
      else if (tu < 0.65) leg(-0.45, out * (0.42 - 0.77 * (tu - 0.45) / 0.2), 0.35);
      else { const w = 1 - (tu - 0.65) / 0.35; leg(-0.45 * w, -out * 0.35 * w, 0.35 * w); }
      armZ = Math.max(armZ, 0.3);
    } else if (p.trickK === 2) {            // QUAY 360: bước ngắn liên tục quanh bóng, 2 tay dang giữ thăng bằng
      trickProc = !MX;                      // có clip người thật (Mixamo) thì dùng clip
      const st = Math.sin(tu * Math.PI * 4);
      lL = 0.45 * st; lR = -0.45 * st; kL = 0.5 + 0.3 * Math.max(0, st); kR = 0.5 + 0.3 * Math.max(0, -st);
      lLz = -0.12; lRz = 0.12; armZ = 0.6; aL = aR = -0.35; eL = eR = -0.5; tiltX = 0.12;
    } else if (p.trickK === 3) {            // XỎ HÁNG: khều nhẹ bằng mũi giày rồi chạy
      if (tu < 0.28) { trickProc = true; const w = Math.sin(clamp((tu - 0.04) / 0.2, 0, 1) * Math.PI); leg(-0.95 * w, 0, 0.35 + 0.3 * (1 - w)); tiltX = 0.18; }
    } else if (p.trickK === 4) {            // GIẢ VỜ ĐỠ BÓNG: nhấc gầm giày lên như chặn bóng, để bóng lăn qua
      const ta = now - p.trickT0 - (p.trickArr || 0);
      if (ta > -0.2 && ta < 0.2) { trickProc = true; const w = Math.sin(clamp((ta + 0.2) / 0.4, 0, 1) * Math.PI); leg(-0.75 * w, 0, 1.0 * w); armZ = 0.25; tiltX = -0.1 * w; }
    }
  }
  // ---- CHUYỂN ĐỘNG QUAY TỪ NGƯỜI THẬT ----
  // Động tác chưa có dữ liệu (sút, ném, bay người, bắt bóng, lấy đà sút) → dựng hoàn toàn bằng mã (trọng số mocap về 0,
  // chuyển nhanh ~0,05 s); các lúc khác → mocap, chuyển lại mượt ~0,1 s. Thủ môn ôm bóng: tay dựng bằng mã, chân mocap
  const charging = !demo && p === controlled && input.charging && ball.owner === p;
  const pcharging = !demo && p === controlled && !!input.pCharging && ball.owner === p;
  const fullProc = !MOCAP || (!MX && (p.kickT > 0 || thr || p.dive > 0 || p.down > 0 || (p.isGK && p.save && now - p.save.start < p.save.dur)
    || charging || pcharging)) || jumpCel || trickProc;
  const wT = fullProc ? 0 : 1;
  p.mw = p.mw == null ? wT : p.mw + (wT - p.mw) * Math.min(1, dt * (wT < p.mw ? 22 : 9));
  const w = p.mw;
  if (MOCAP) {
    const P = _pose; poseClear(P);
    // ĐỘNG TÁC BÓNG ĐÁ (Mixamo): trọng số tăng nhanh (~0,1 s) khi bắt đầu, giảm dần (~0,2 s) khi xong – lúc giảm giữ
    // nguyên khung cuối của động tác rồi hoà dần về dáng đứng / chạy → không giật
    const act = MX ? mxAction(p, now, charging, thr, pcharging) : null;
    if (act) p.mxA = act;
    // (v20) RÊ BÓNG TỐC ĐỘ CAO: cú chạm bóng (MX_Poke – clip đá bóng tại chỗ) chỉ hoà nhẹ lên vòng chạy. Chạy > 4,6 m/s mà
    // chân diễn trọn động tác đá tại chỗ thì bàn chân trượt theo người (đo ~4,3 m/s); cầu thủ thật chạm bóng ngay trong sải
    const pokeK = act && act.a === 'MX_Poke' ? clamp(1 - (sp - 2.2) / 2.2, 0.3, 1) : 1;
    const aT = act ? (act.w ?? 1) * pokeK : 0;
    p.aw = p.aw == null ? aT : p.aw + (aT - p.aw) * Math.min(1, dt * (aT > p.aw ? 25 : 10));
    if (!act && p.aw < 0.02) { p.aw = 0; p.mxA = null; }
    const A = p.mxA, aw = A ? p.aw : 0, lw = 1 - aw;
    // Thủ môn ôm bóng: tay dựng bằng mã (ôm sát ngực) – trừ lúc đang diễn động tác bắt bóng / bay người (tay theo clip)
    // (v19c) chạy ăn mừng: tay dựng bằng mã (dang / giơ tay) đè lên tay của vòng chạy, theo mức "đang chạy" (1 − celStill)
    const hugT = Math.max(hug && !(A && A.gk && aw > 0.3) ? 1 : 0, celRun ? 1 - celStill : 0);
    p.hugW = p.hugW == null ? hugT : p.hugW + (hugT - p.hugW) * Math.min(1, dt * 12);
    if (p.lunge > 0 || p.lungeT > 0) p.lungeT = p.lunge > 0 ? now : p.lungeT;
    if (p.fallen > 0 && !p.fallT0) { p.fallT0 = now; p.fallDur = p.fallen; p.fallKind = now - (p.lungeT || -9) < 0.15 ? 'slide' : 'hit'; }
    if (!(p.fallen > 0)) p.fallT0 = 0;
    if (p.lunge > 0) {
      // XOẠC BÓNG: clip xoạc bóng đá (Mixamo) đoạn lao xuống → trượt duỗi chân về phía bóng (0,05 → 0,45 s);
      // thiếu clip thì dùng clip trượt cũ (Quaternius) đoạn khuỵu người → trượt ngồi (0,18 → 0,75)
      if (MX) mxAdd(P, 'MX_Slide', 0.05 + 0.4 * clamp(1 - p.lunge / 0.35, 0, 1), lw);
      else poseAdd(P, 'Slide_Start', 0.18 + 0.57 * clamp(1 - p.lunge / 0.35, 0, 1), lw);
    } else if (p.fallen > 0) {
      const u = clamp((now - p.fallT0) / (p.fallDur || 1), 0, 1);
      if (p.fallKind === 'slide') { if (MX) mxAdd(P, 'MX_Slide', 0.45 + 1.1 * u, lw); else poseAdd(P, 'Slide_Exit', u, lw); }   // xoạc xong: trượt hết đà rồi đứng dậy
      else if (u < 0.5) poseAdd(P, 'Hit_Knockback', u / 0.5, lw);             // bị phạm lỗi: ngã ngửa
      else poseAdd(P, 'LayToIdle', 0.2 + 0.8 * (u - 0.5) / 0.5, lw);          // rồi đứng dậy (bỏ đoạn đầu nằm yên)
    } else {
      // Ăn mừng (v19c): nhảy múa theo mức "đứng yên" celStill, phần còn lại là đứng – đi – chạy (bước chân khớp tốc độ)
      const wDance = dance ? celStill : 0, lwm = lw * (1 - wDance);
      if (wDance > 0) poseAdd(P, 'Dance_Loop', (time + (p.phase0 || 0)) % 1, lw * wDance);
      // ĐỨNG – ĐI – CHẠY – CHẠY NHANH: chia trọng số theo tốc độ (m/s); bước chân của 3 vòng chạy đã khớp pha
      // THỦ MÔN khi bóng đang trong cuộc: đứng thủ thế (gối chùng, 2 tay mở) và BƯỚC NGANG khi di chuyển sang 2 bên
      const gkOn = MX && p.isGK && (state === 'play' || state === 'replay' || state === 'setpiece') && ball.owner !== p;
      let wsd = 0, vLat = 0;
      if (gkOn && sp > 0.25 && sp < 3.2) {
        vLat = p.vx * Math.cos(p.face) - p.vz * Math.sin(p.face);          // vận tốc theo trục ngang của thủ môn (+ = sang trái)
        wsd = clamp((Math.abs(vLat) / sp - 0.55) / 0.25, 0, 1) * band(p.spT, 0.25, 0.6, 2.6, 3.2);
        p.sideG = ((p.sideG || 0) + sp / (k.root.scale.y * k.legK) * dt) % 1;           // 1 nhịp bước ngang của clip ≈ 1 đơn vị mô hình
      }
      // (v31) bước ngang: trọng số từng bên tăng giảm dần trong ~0,12 s, không bật tắt tức thời
      const kw = jump ? 1 : Math.min(1, dt * 9), wsL = gkOn && vLat > 0 ? wsd : 0, wsR = gkOn && vLat < 0 ? wsd : 0;
      p.wsL = (p.wsL || 0) + (wsL - (p.wsL || 0)) * kw; p.wsR = (p.wsR || 0) + (wsR - (p.wsR || 0)) * kw; if (p.wsL < 0.004) p.wsL = 0; if (p.wsR < 0.004) p.wsR = 0; wsd = Math.min(1, p.wsL + p.wsR);
      const lws = lwm * (1 - wsd);
      // (v20) dải tốc độ (m/s): đứng < 0,3–0,9 · đi 0,9–1,2 · chạy chậm 1,7–2,0 · chạy 3,0–3,8 · chạy nhanh > 4,6 (hoà dần
      // giữa 2 dải kề nhau); thiếu clip chạy chậm thì giữ dải cũ
      const wi = band(p.spT, 0, 0, 0.3, 0.9) * lws;
      const wk = (MXF ? band(p.spT, 0.3, 0.9, 1.2, 1.7) : band(sp, 0.3, 0.9, 1.4, 2.2)) * lws;
      const wm = MXF ? band(p.spT, 1.2, 1.7, 2.0, 3.0) * lws : 0;
      const wj = (MXF ? band(p.spT, 2.0, 3.0, 3.8, 4.6) : band(sp, 1.4, 2.2, 3.4, 4.3)) * lws;
      const ws = (MXF ? band(p.spT, 3.8, 4.6, 99, 99) : band(sp, 3.4, 4.3, 99, 99)) * lws;
      const g = wk + wm + wj + ws;
      // (v20) CHẠY 8 HƯỚNG: hướng chạy lệch hướng người ≥ 20–40° (chạy lùi, chạy ngang, chạy chéo), tốc độ 1,0–4,3 m/s
      // (không áp khi chạy nhanh – lúc đó luôn chạy thẳng) → dùng clip chạy theo đúng hướng thay vì vòng chạy tới
      let wD = 0, dW = null;
      if (MXD && !gkOn && g > 0 && sp > 1.0) {
        const fx = Math.sin(p.vf), fz = Math.cos(p.vf);
        const th = Math.atan2(p.vx * fz - p.vz * fx, p.vx * fx + p.vz * fz);
        wD = clamp((Math.abs(th) - 0.35) / 0.35, 0, 1) * clamp((sp - 1.0) / 0.6, 0, 1) * (1 - band(sp, 3.8, 4.6, 99, 99));
        if (wD > 0) dW = dirBlend(th);
      }
      if (g > 0) {
        // nhịp bước = tốc độ / sải một vòng chạy (2 bước, mét, theo chiều cao từng bạn) – (v20) sải đo lại, xem ST_...
        let sD = 0; if (dW) for (const c of MX_DIR) sD += dW[c] * MX_DIR_STRIDE[c];
        const sF = MXF ? (wk * ST_WALK + wm * ST_JOGS + wj * ST_JOG + ws * ST_SPR) / g : (wk * 1.0 + wj * 1.9 + ws * 2.4) / g;
        const stride = (sF * (1 - wD) + sD * wD) * (k.root.scale.y / KID_S) * k.legK;
        // chạy lùi chậm (chưa dùng clip chạy lùi): phát ngược vòng chạy tới như cũ
        const back = wD < 0.5 && p.vx * Math.sin(p.vf) + p.vz * Math.cos(p.vf) < -0.35 * sp;
        p.gait = (((p.gait || 0) + (back ? -1 : 1) * clamp(sp / stride, 0, 3) * dt) % 1 + 1) % 1;
      }
      // (v20) đứng chờ trong trận: cầu thủ (trừ thủ môn) đứng thế thi đấu; đoạn mở đầu, ăn mừng: dáng đứng thường
      const offIdle = MX_OFF && !p.isGK && !p.celebrate && state !== 'intro' && state !== 'end';
      if (gkOn) poseAdd(P, 'MX_GkIdle', (now / MOCAP.MX_GkIdle.dur + (p.phase0 || 0)) % 1, wi);
      else if (offIdle) poseAdd(P, 'MX_OffIdle', (now / MOCAP.MX_OffIdle.dur + (p.phase0 || 0)) % 1, wi);
      else poseAdd(P, state === 'intro' && p.luFold ? 'Idle_FoldArms_Loop' : 'Idle_Loop', (now / 2.5 + (p.phase0 || 0)) % 1, wi);
      if (p.wsL > 0) poseAdd(P, 'MX_GkSide', p.sideG, lwm * p.wsL); if (p.wsR > 0) poseAdd(P, 'MX_GkSideM', p.sideG, lwm * p.wsR);
      const wF = 1 - wD, gp = p.gait || 0;
      poseAdd(P, 'Walk_Loop', gp, wk * wF); poseAdd(P, 'Jog_Fwd_Loop', gp, wj * wF); poseAdd(P, 'Sprint_Loop', gp, ws * wF);
      if (wm > 0) poseAdd(P, 'MX_JogF', (gp + MX_DIR_PH.MX_JogF) % 1, wm * wF);
      if (dW) for (const c of MX_DIR) if (dW[c] > 0) poseAdd(P, c, (gp + MX_DIR_PH[c]) % 1, g * wD * dW[c]);
      p.dirW = wD;
    }
    if (A) { mxAdd(P, A.a, A.t, aw * (1 - (A.x || 0))); if (A.x) mxAdd(P, A.b, A.tb, aw * A.x); }
    poseFinish(P);
    // Tư thế dựng bằng mã của từng khớp (đúng tên cũ: armR/legR là phía +x = tay/chân TRÁI theo Mixamo)
    for (let j = 0; j < MB; j++) {
      const bone = k.bones[j + 1];
      switch (j) {
        case 7: _pe.set(aR, 0, 0.1 + armZ + (thr ? thr.zR : 0)); break;    // LeftArm  (armR)
        case 8: _pe.set(eR, 0, 0); break;                                    // LeftForeArm
        case 11: _pe.set(aL, 0, -0.1 - armZ); break;                         // RightArm (armL)
        case 12: _pe.set(eL, 0, 0); break;                                   // RightForeArm
        case 14: _pe.set(lR, 0, lRz); break;                                   // LeftUpLeg (legR)
        case 15: _pe.set(kR, 0, 0); break;                                   // LeftLeg
        case 18: _pe.set(lL, 0, lLz); break;                                   // RightUpLeg (legL)
        case 19: _pe.set(kL, 0, 0); break;                                   // RightLeg
        default: _pe.set(0, 0, 0);
      }
      bone.quaternion.setFromEuler(_pe);
      const wj2 = ARM_J.has(j) ? w * (1 - p.hugW) : w;
      if (wj2 > 0) { const o = j * 4; _pq.set(P.q[o], P.q[o + 1], P.q[o + 2], P.q[o + 3]); bone.quaternion.slerp(_pq, wj2); }
    }
    // CHÀO MÁY QUAY lúc được giới thiệu: giơ tay phải (số 10 đội nhà: cả 2 tay) qua đầu, lắc sang 2 bên
    const gw = state === 'intro' && p.gest && p.gest.kind !== 'nod' ? gestW(p.gest, now) * w : 0;
    if (gw > 0) {
      const sw = Math.sin((now - p.gest.t0) * 9);
      waveArm(k.bones[12], k.bones[13], -1, sw, gw);                              // tay PHẢI (phía −x)
      if (p.gest.kind === 'wave2') waveArm(k.bones[8], k.bones[9], 1, -sw, gw);   // tay TRÁI: 2 tay cùng lắc 1 phía
    }
    k.bones[1].position.set(k.hip.x + P.h[0] * w * k.legK, k.hip.y + P.h[1] * w * k.legK, k.hip.z + P.h[2] * w * k.legK);
  } else {
    k.legL.rotation.x = lL; k.legR.rotation.x = lR; k.legL.rotation.z = lLz; k.legR.rotation.z = lRz;
    k.legL.knee.rotation.x = kL; k.legR.knee.rotation.x = kR;
    k.armL.elbow.rotation.x = eL; k.armR.elbow.rotation.x = eR;
    k.armL.rotation.x = aL; k.armR.rotation.x = aR;
    k.armL.rotation.z = -0.1 - armZ; k.armR.rotation.z = 0.1 + armZ + (thr ? thr.zR : 0);
  }
  // Nghiêng cả người quanh bàn chân (bay người, ngả người khi chạy): mocap đã có dáng người nên giảm theo trọng số mocap
  const tz = tiltZ * (1 - w) + (p.leanR || 0), tx = tiltX * (1 - w) + (p.leanP || 0);   // (v20) + nghiêng theo gia tốc
  k.body.rotation.z += (tz - k.body.rotation.z) * Math.min(1, dt * (p.dive > 0 ? 14 : p.down > 0 ? 12 : 7));   // đứng dậy chậm hơn ngã
  k.body.rotation.x += (tx - k.body.rotation.x) * Math.min(1, dt * 10);
  k.body.position.y = bob * (1 - w);
  k.root.position.set(p.x, Math.max(p.jumpY, p.diveY || 0), p.z);
  k.root.rotation.y = p.vf ?? p.face;                      // (v20) hướng người trên hình
  noiMuot(p, k, dt, doiCho);                               // (v31) chỗ nối giữa 2 động tác không giật
  p.shadow.position.set(p.x, 0.03, p.z);
  // ĐẦU NHÌN THEO BÓNG: cổ xoay tối đa ~50°, bóng thấp và gần thì cúi xuống nhìn (lúc bay người, nằm sân,
  // ăn mừng thì đầu về thẳng). Làm mượt để không giật khi bóng đổi hướng
  let yaw = 0, pitch = 0;
  const intro = state === 'intro';
  if (k.head && !(p.dive > 0) && !(p.down > 0) && !p.celebrate && !(p.fallen > 0) && (!intro || p.luLook)) {
    // dùng vị trí hình của quả bóng: lúc phát lại, hình quả bóng đi theo đoạn ghi hình (vị trí mô phỏng thì đứng yên).
    // Đoạn mở đầu: đứng trong hàng thì nhìn vào máy quay (đang đi / chạy thì nhìn thẳng phía trước)
    const bm = intro ? camera.position : ball.mesh.position, dx = bm.x - p.x, dz = bm.z - p.z, d = Math.hypot(dx, dz);
    let a = Math.atan2(dx, dz) - (p.vf ?? p.face); a = Math.atan2(Math.sin(a), Math.cos(a));
    yaw = clamp(a, -0.9, 0.9) * 0.85;
    pitch = clamp(Math.atan2(1.25 - bm.y, Math.max(d, 0.5)) * 0.6, -0.35, 0.45);
  }
  if (intro && p.gest && p.gest.kind === 'nod') pitch += 0.32 * gestW(p.gest, now) * Math.max(0, Math.sin((now - p.gest.t0) * 7.5));   // gật đầu chào
  if (k.head) {
    const kh = Math.min(1, dt * 8);
    p.lookY = (p.lookY || 0) + (yaw - (p.lookY || 0)) * kh; p.lookP = (p.lookP || 0) + (pitch - (p.lookP || 0)) * kh;
    if (MOCAP) { _lookQ.setFromEuler(_pe.set(p.lookP, p.lookY, 0, 'YXZ')); k.head.quaternion.multiply(_lookQ); _pe.order = 'XYZ'; }
    else { k.head.rotation.y = p.lookY; k.head.rotation.x = p.lookP; }
  }
}

// BÓNG TRONG TAY THỦ MÔN (chỉ phần hình ảnh): lấy đúng vị trí 2 bàn tay của mô hình sau khi đã đặt tư thế →
// bóng nằm giữa 2 bàn tay (bắt bóng cao: 2 lòng bàn tay đỡ phía sau quả bóng), lúc lấy đà ném thì nằm trên lòng
// bàn tay ném. Độ lệch so với vị trí mô phỏng được làm mượt (~0,05 s) lúc bắt bóng và giảm dần khi bóng rời tay → không giật.
const _hA = new THREE.Vector3(), _hB = new THREE.Vector3(), _bT = new THREE.Vector3(), ballVisOff = new THREE.Vector3();
function gkBallTarget(o, out) {
  const k = o.kid, ks = k.root.scale.y, now = visT ?? gt;
  k.root.updateMatrixWorld(true);
  k.armL.elbow.localToWorld(_hA.set(0, -k.fore - 0.09, 0)); k.armR.elbow.localToWorld(_hB.set(0, -k.fore - 0.09, 0));
  out.copy(_hA).add(_hB).multiplyScalar(0.5);
  const sv = o.save && now - o.save.start < o.save.dur ? o.save : null;
  const fw = sv && sv.kind === 'high' ? 0.1 : 0.02;
  out.x += Math.sin(o.face) * fw; out.z += Math.cos(o.face) * fw;
  const T = now - (o.throwStart || -9);
  if (T >= 0 && T < THROW_REL) {            // lấy đà ném: chuyển dần sang lòng bàn tay ném trong 0,1 s đầu
    k.armR.elbow.localToWorld(_hA.set(0, -(k.fore + 0.09 + BALL_R * 0.8 / ks), 0));
    out.lerp(_hA, clamp(T / 0.1, 0, 1));
  }
  return out;
}
// BÓNG TRÊN TAY NGƯỜI NÉM BIÊN: điểm giữa 2 bàn tay (lấy từ khung xương sau khi đặt tư thế), nhích lên một chút
function throwInBallTarget(o, out) {
  const k = o.kid, ks = k.root.scale.y;
  k.root.updateMatrixWorld(true);
  k.armL.elbow.localToWorld(_hA.set(0, -k.fore - 0.11, 0)); k.armR.elbow.localToWorld(_hB.set(0, -k.fore - 0.11, 0));
  out.copy(_hA).add(_hB).multiplyScalar(0.5);
  out.y += BALL_R * 0.55 * ks / KID_S;
  return out;
}
/* ---------- LƯỚI MỀM: HÌNH DẠNG (v19b) ----------
   Mỗi tấm lưới là lưới ô vuông ~0,2 m; độ phồng u của từng mắt lưới tuân theo phương trình sóng có tắt dần:
     a = c²·(độ cong của lưới) − NET_V.damp·v − NET_V.rest·u      (mép tấm lưới buộc vào khung: u = 0)
   Quả bóng đang ép lên lưới: các mắt lưới quanh chỗ chạm (bán kính ~0,28 m) bị đẩy ôm theo quả bóng. Bóng rời ra: lưới bật
   lại, gợn sóng lan ra rồi tắt dần trong ~1 giây. Lấy vị trí HÌNH quả bóng → đúng cả lúc phát lại bàn thắng.
   Tấm lưới đứng yên thì bỏ qua, không tốn tính toán. */
// v19d mềm hơn 10 lần: độ căng c² 9 → 0,9 và lực kéo về phẳng 30 → 3 → sóng lan chậm, lưới phồng thành túi rộng, rung chậm
// rồi phẳng lại sau ~4–5 giây (trước ~2 giây); vùng lưới ôm quả bóng rộng thêm theo độ lún (rf + rk·lún) để túi lưới tròn,
// không nhọn như ngón tay chọc vào
const NET_V = { c2: 0.9, damp: 2.5, rest: 3, rf: 0.28, rk: 0.45 };
function updateNets(dt) {
  const bm = ball.mesh.position;
  for (const s of [-1, 1]) {
    const N = sceneryAnim.nets[s];
    if (!N) continue;
    const inside = state === 'replay' ? REC.side === s : ball.inGoal === s;
    for (const P of N.parts) {
      const f = P.force(bm, inside);
      if (f) P.active = true;
      if (P.active) netWave(P, Math.min(dt, 0.05), f);
    }
  }
}
function netWave(P, dt, f) {
  const { nx, ny, u, v, bx, by } = P, n = Math.max(1, Math.ceil(dt * 90)), h = dt / n;
  const kx = NET_V.c2 / (P.hx * P.hx), ky = NET_V.c2 / (P.hy * P.hy);
  let e = 0;
  for (let it = 0; it < n; it++) {
    for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const k = j * nx + i;
      v[k] += (kx * (u[k - 1] + u[k + 1] - 2 * u[k]) + ky * (u[k - nx] + u[k + nx] - 2 * u[k]) - NET_V.damp * v[k] - NET_V.rest * u[k]) * h;
    }
    e = 0;
    for (let k = 0; k < u.length; k++) { u[k] += v[k] * h; e += Math.abs(u[k]) + Math.abs(v[k]) * 0.05; }
    if (f) {
      // lưới ôm theo quả bóng quanh chỗ chạm (không đụng mép tấm lưới); lún càng sâu vùng ôm càng rộng
      const rr = NET_V.rf + NET_V.rk * Math.abs(f.t), r2 = rr * rr;
      for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
        const k = j * nx + i, dx = bx[k] - f.lx, dy = by[k] - f.ly, g = Math.exp(-(dx * dx + dy * dy) / r2);
        if (g < 0.03) continue;
        const tg = f.t * g;
        if (tg > 0 ? u[k] < tg : u[k] > tg) { u[k] = tg; v[k] = 0; }
      }
    }
  }
  const arr = P.pos.array;
  if (!f && e < 0.002 * u.length) { u.fill(0); v.fill(0); P.active = false; }   // đã yên (phồng trung bình < 2 mm): trả về phẳng, thôi tính
  for (let k = 0; k < u.length; k++) arr[k * 3 + 2] = P.sgn * u[k];
  P.pos.needsUpdate = true;
  P.e = e;
}
let luotXem = 0;
function updateVisuals(dt, time) {
  updateTrail(dt); updateConfetti(dt);
  for (const p of allPlayers) updateKid(p, dt, time);
  for (const p of benched) updateKid(p, dt, time);     // (v21) đứng ở khu kỹ thuật
  refVisual(dt, time);
  // Bóng: vị trí + lăn (xoay quanh trục vuông góc hướng chạy, góc = quãng đường / bán kính)
  const b = ball, go = b.owner;
  if (go && go.isGK && b.hands && go.kid) {
    gkBallTarget(go, _bT); _bT.x -= b.x; _bT.y -= b.y; _bT.z -= b.z;
    ballVisOff.lerp(_bT, 1 - Math.exp(-dt * 30));
  } else if (go && (go.tiHold || go.tiAt) && go.kid) {     // ném biên: bóng nằm giữa 2 bàn tay (nhặt bóng lên trong ~0,15 s)
    throwInBallTarget(go, _bT); _bT.x -= b.x; _bT.y -= b.y; _bT.z -= b.z;
    ballVisOff.lerp(_bT, 1 - Math.exp(-dt * (go.tiAt ? 40 : 18)));
  } else ballVisOff.multiplyScalar(Math.exp(-dt * 16));
  b.mesh.position.set(b.x + ballVisOff.x, Math.max(BALL_R * 0.9, b.y + ballVisOff.y), b.z + ballVisOff.z);
  const wn = Math.hypot(b.wx, b.wy, b.wz);
  if (wn > 0.05) {
    rollAxis.set(b.wx / wn, b.wy / wn, b.wz / wn);
    rollQ.setFromAxisAngle(rollAxis, wn * dt);
    b.mesh.quaternion.premultiply(rollQ);
  }
  const bm = b.mesh.position, hs = clamp(1 - (bm.y - BALL_R) / 6, 0.4, 1);
  b.shadow.position.set(bm.x, 0.035, bm.z); b.shadow.scale.set(0.5 * hs, 0.5 * hs, 1);
  // Đang tới lượt con đá bóng chết?
  const cs = !demo && controlled && state === 'play' && ball.owner === controlled && controlled.setUntil > gt ? controlled : null;
  aimRing.visible = !!((input.charging && !demo && controlled && state === 'play') || (cs && cs.setType === 'pen'));
  aimLine.visible = aimRing.visible;
  if (aimLine.visible) { const dx = teams[0].dir * HL - b.x, dz = input.aimZ - b.z, L = Math.hypot(dx, dz); aimLine.position.set(b.x + dx / 2, 0.05, b.z + dz / 2); aimLine.scale.set(L, 1, 1); aimLine.rotation.z = -Math.atan2(dz, dx); }
  if (aimRing.visible) { aimRing.position.set(teams[0].dir * HL, 0.85, input.aimZ); const k = 1 + 0.15 * Math.sin(time * 14); aimRing.scale.set(k, k, 1); }
  // MŨI TÊN CHỌN HƯỚNG khi đá biên / phạt góc / đá phạt (ẩn khi đang giữ SÚT: lúc đó ngắm bằng vòng trong khung thành)
  const showArrow = !!(cs && cs.setType !== 'pen' && !input.charging);
  spArrow.visible = spTarget.visible = showArrow;
  if (showArrow) {
    const a = setAim(cs);
    let ax = a.tx - b.x, az = a.tz - b.z; const L = Math.hypot(ax, az) || 1; ax /= L; az /= L;
    const len = clamp(L - 0.8, 1.2, 12), { shaft, head } = spArrow.userData;
    // Mặt phẳng nằm ngang (xoay -90° quanh trục x), rồi quay quanh trục đứng theo hướng (ax, az)
    spArrow.position.set(b.x, 0.06, b.z); spArrow.rotation.set(-Math.PI / 2, 0, Math.atan2(-az, ax));
    shaft.scale.x = Math.max(0.1, len - 0.35); shaft.position.x = (0.35 + len) / 2; head.position.x = len;
    spTarget.position.set(a.tx, 0.05, a.tz);
    const k = 0.9 + 0.15 * Math.sin(time * 8); spTarget.scale.set(k, k, 1);
    spTarget.material.color.set(a.mate ? '#ffeb3b' : '#ffffff');
  }
  // Vòng tròn báo điểm rơi của bóng bổng
  landRing.visible = !!(b.lob && b.aim && !b.owner && b.y > 0.5);
  if (landRing.visible) { landRing.position.set(b.aim.x, 0.045, b.aim.z); const k = 0.7 + 0.3 * Math.abs(Math.sin(time * 8)); landRing.scale.set(k, k, 1); }
  const cc = !demo && controlled && state === 'play' && ball.owner === controlled && !(controlled.setUntil > gt) && crossZone(controlled) ? crossPick(controlled) : null;
  crossRing.visible = !!(cc && cc.r);
  if (crossRing.visible) { crossRing.position.set(cc.spot.x, 0.05, cc.spot.z); const k = 0.85 + 0.15 * Math.sin(time * 6); crossRing.scale.set(k, k, 1); }
  // Vòng + mũi tên chỉ cầu thủ đang điều khiển
  const show = !demo && controlled && state !== 'end';
  ring.visible = arrow.visible = !!show && !mungOn;          // (v31) đang quay cảnh ăn mừng thì ẩn vòng tròn, mũi tên
  if (show) {
    ring.position.set(controlled.x, 0.04, controlled.z);
    // Vòng dưới chân chuyển ĐỎ khi có đối thủ chặn trước mặt lúc con giữ bóng (nguy cơ bị cướp)
    let danger = false;
    if (ball.owner === controlled) for (const o of teams[1].players) {
      const fr = (o.x - controlled.x) * Math.sin(controlled.face) + (o.z - controlled.z) * Math.cos(controlled.face);
      if (fr > -0.2 && dist2(o, controlled) < 1.9) danger = true;
    }
    ring.material.color.set(danger ? '#ff3d3d' : armedKind() ? '#ff9800' : '#ffeb3b');   // cam: đã bấm đánh đầu / 1 chạm, chờ bóng tới
    arrow.position.set(controlled.x, 1.7 + Math.sin(time * 6) * 0.06 + controlled.jumpY, controlled.z);
  }
  // Học sinh xem: nhảy cẫng lên khi có bàn thắng, thỉnh thoảng vẫy tay
  if (crowdJump > 0) crowdJump -= dt;
  luotXem++; let iXem = 0; const gapDoi = dt * (window.__xemDu ? 1 : 2), svdXem = settings.venue === 4 && CO.includes(4);
  for (const s of spectators) {
    const k = s.k; if (svdXem || ((iXem++ + luotXem) & 1) && luotXem > 3 && !window.__xemDu) continue;
    if (MOCAP && k.bones) {  // đứng thả lỏng hoặc khoanh tay, mỗi bạn lệch nhịp một chút
      poseClear(_pose); poseAdd(_pose, s.fold ? 'Idle_FoldArms_Loop' : 'Idle_Loop', (time / 2.5 + s.ph) % 1, 1); poseFinish(_pose);
      poseApply(k, _pose);
    }
    if (k.head) {          // học sinh đứng xem cũng quay đầu nhìn theo quả bóng
      const bm = ball.mesh.position;
      let a = Math.atan2(bm.x - k.root.position.x, bm.z - k.root.position.z) - k.root.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a));
      s.look = (s.look || 0) + (clamp(a, -1.0, 1.0) * 0.8 - (s.look || 0)) * Math.min(1, gapDoi * 4);
      if (MOCAP) k.head.quaternion.multiply(_lookQ.setFromAxisAngle(_yAxis, s.look)); else k.head.rotation.y = s.look;
    }
    if (crowdJump > 0) {            // có bàn thắng: nhảy cẫng, 2 tay giơ thẳng
      k.root.position.y = s.y0 + Math.abs(Math.sin(time * 8 + s.ph)) * 0.25;
      k.armL.rotation.set(-2.8, 0, -0.1); k.armR.rotation.set(-2.8, 0, 0.1);
      k.armL.elbow.rotation.set(-0.2, 0, 0); k.armR.elbow.rotation.set(-0.2, 0, 0);
      if (s.co) k.armR.rotation.set(-2.6 + Math.sin(time * 9 + s.ph) * 0.25, 0, 0.1 + Math.cos(time * 9 + s.ph) * 0.35);
    } else {
      k.root.position.y = s.y0;
      if (s.co) { const q = time * (1.6 + (s.ph % 1)) + s.ph; k.armR.rotation.set(-2.15 + Math.sin(q) * 0.22, 0, 0.12 + Math.cos(q * 0.7) * 0.18); k.armR.elbow.rotation.set(-0.75 + Math.sin(q * 1.3) * 0.2, 0, 0); continue; }
      const w = !s.fold && Math.sin(time * 0.6 + s.ph) > 0.93;    // thỉnh thoảng vẫy tay (bạn khoanh tay thì không)
      if (w) { k.armR.rotation.set(-2.6 + Math.sin(time * 10) * 0.3, 0, 0.1); k.armR.elbow.rotation.set(-0.3, 0, 0); }
      else if (!MOCAP) { k.armR.rotation.x = 0; k.armL.rotation.x = 0; }
    }
  }
  // Cờ bay, xích đu, bập bênh, lưới rung khi có bàn
  if (sceneryAnim.flag) {
    const pos = sceneryAnim.flag.geometry.attributes.position, base = sceneryAnim.flagBase;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3] + 1.2;
      pos.array[i * 3 + 2] = Math.sin(x * 2.6 - time * 5) * 0.12 * x;
    }
    pos.needsUpdate = true;
  }
  for (const sw of sceneryAnim.swings) sw.piv.rotation.x = Math.sin(time * 1.6 + sw.ph) * 0.35;
  if (sceneryAnim.seesaw) sceneryAnim.seesaw.rotation.z = Math.sin(time * 1.2) * 0.22;
  updateNets(dt);
}

/* ---------- Camera: kiểu truyền hình, bám theo bóng ---------- */
const camLook = new THREE.Vector3(0, 0, 0), camPos = new THREE.Vector3(0, 20, 30);
// Thông số máy quay trận đấu: h / back = độ cao / khoảng lùi (màn ngang), hP / backP: màn dọc;
// tzK, tzMax: máy quay dịch ngang theo bóng (hệ số, tối đa) – sân 7 rộng hơn nên bám ngang nhiều hơn để luôn thấy bóng ở biên gần
const CAM = F7 ? { h: 12.2, back: 19.6, hP: 19.5, backP: 24, tzK: 0.5, tzMax: 6.5 }
  : { h: 10.4, back: 16.6, hP: 17, backP: 21, tzK: 0.38, tzMax: 3.8 };
let camAngle = 0;
// MÁY QUAY MÀN HÌNH CHÍNH: lượn chậm phía đường biên gần, tầm nhìn thấp để thấy sân, trường, cây, phố; khung bảng chọn nằm
// bên trái nên hướng nhìn lệch sang trái để cảnh đẹp dồn về nửa phải màn hình
// GÓC MÁY trong trận: Gần thấy rõ mặt và động tác, Xa thấy rộng sân để chuyền (nhân vào độ cao và khoảng lùi của máy quay)
const MAY = { gan: 0.74, vua: 1, xa: 1.2 }; let mayK = 1;
function demoCam(p, l) { const s = Math.sin(camAngle), k = F7 ? 1.25 : 1, w = innerWidth > innerHeight ? 1 : 0; p.set((-1.5 + s * 6) * k, 5.4 + 0.5 * Math.cos(camAngle * 0.7), (FZ + 4.6)); l.set((s * 2.2 - 4.4 * w) * k, 2.7, -FZ * 0.75); }
/* ---------- GÓC MÁY SAU LƯNG NGƯỜI ĐÁ PHẠT (v19d) ----------
   Đá phạt trong tầm sút (bóng cách khung thành ≤ KC_RANGE: sân 5 14 m, sân 7 20 m) và phạt đền – của CẢ 2 ĐỘI: máy quay đứng
   sau quả bóng, lệch 0,9 m sang phải để người đá không che bóng, cao 2,35 m, nhìn về khung thành. Bóng đi rồi thì máy quay
   đứng yên dõi theo bóng 1 giây rồi lướt về góc truyền hình. Đá phạt xa (chủ yếu để chuyền dài) giữ góc truyền hình.
   Cần điều khiển đổi theo hướng nhìn (xem updateHuman): đẩy lên = về phía khung thành, sang phải = sang phải màn hình. */
const KC_RANGE = F7 ? 20 : 14;
const _camL = new THREE.Vector3(), _kcA = new THREE.Vector3(), _kcB = new THREE.Vector3();
// Quả đá phạt / phạt đền đang chờ (đang xếp người, hoặc người đá đang cầm bóng chọn hướng)
function kcPending() {
  if (state === 'setpiece' && setp && (setp.type === 'pen' || setp.type === 'fk')) return { type: setp.type, team: setp.team, x: setp.x, z: setp.z };
  const o = ball.owner;
  if (state === 'play' && o && o.setUntil > gt && (o.setType === 'pen' || o.setType === 'fk')) return { type: o.setType, team: o.team, x: ball.x, z: ball.z };
  return null;
}
function kcUpdate(dt) {
  const q = kcPending();
  if (q) {
    const gx = teams[q.team].dir * HL, d = Math.hypot(gx - q.x, q.z) || 1;
    if (q.type === 'pen' || d <= KC_RANGE) kc = { x: q.x, z: q.z, ux: (gx - q.x) / d, uz: -q.z / d, d, until: Infinity };
    else if (kc && kc.until === Infinity) kc = null;
  } else if (kc && kc.until === Infinity) kc.until = gt + 1.0;   // vừa đá: dõi theo bóng thêm 1 giây
  if (kc && (gt > kc.until || (state !== 'play' && state !== 'setpiece'))) kc = null;
  const want = kc ? 1 : 0;
  kcW += (want - kcW) * (1 - Math.exp(-dt * (want ? 3.5 : 2.2)));
  if (!kc && kcW < 0.002) kcW = 0;
}
/* ---------- MÁY QUAY ĂN MỪNG (v31) ----------
   Vừa ghi bàn: giữ góc rộng chừng 0,9 giây (giờ thật 2 giây vì hình đang chạy chậm) để thấy bóng vào lưới, rồi cắt sang máy quay đặt thấp
   ở biên gần, đứng chếch phía trước người ghi bàn, ống kính tự phóng để người cao khoảng nửa khung hình dù đứng xa hay gần.
   Vì sao cắt cảnh mà không lướt: truyền hình thật cũng cắt; lướt từ trên cao xuống mất gần 2 giây, người ghi bàn bị lọt khỏi khung. */
let mungOn = false, mungX = 0, fovGoc = 48;
function mungCam(dt) {
  const g = goals[goals.length - 1], sc = g && g.scorer, portrait = innerHeight > innerWidth;
  const on = state === 'goal' && !pso && sc && stateT < 2.3;
  if (!on) { if (mungOn) { mungOn = false; camera.fov = fovGoc; camera.updateProjectionMatrix(); } return false; }
  const vp = sc.kid.root.position, side = vp.x > 0 ? -1 : 1;                 // đứng lệch về phía giữa sân để sau lưng người ghi bàn thấy khung thành
  if (!mungOn) { mungOn = true; fovGoc = camera.fov; mungX = clamp(vp.x + side * 3.4, -HL + 1, HL - 1); camLook.set(vp.x, 0.86, vp.z); }
  mungX += (clamp(vp.x + side * 3.4, -HL + 1, HL - 1) - mungX) * (1 - Math.exp(-dt * 1.2));
  camera.position.set(mungX, 1.55, FZ - 0.35);
  camLook.lerp(_camL.set(vp.x, 0.84 + (sc.jumpY || 0) * 0.4, vp.z), 1 - Math.exp(-dt * 9)); camera.lookAt(camLook);
  const d = camera.position.distanceTo(camLook), cao = portrait ? 4.6 : 2.9;   // chiều cao cảnh nhìn thấy tại chỗ người ghi bàn (m)
  camera.fov = clamp(2 * Math.atan(cao * 0.5 / d) * 180 / Math.PI, 9, 52); camera.updateProjectionMatrix();
  camPos.copy(camera.position); return true;
}
function updateCamera(dt) {
  if (window.__dbgCam) { camera.position.copy(window.__dbgCam.p); camera.lookAt(window.__dbgCam.l); return; }   // chỉ dùng khi kiểm thử
  const portrait = innerHeight > innerWidth;
  if (state === 'intro') { introCamera(); return; }
  if (demo) {
    camAngle += dt * 0.06;
    demoCam(camPos, _pcL); camera.position.lerp(camPos, 1 - Math.exp(-dt * 2)); camLook.lerp(_pcL, 1 - Math.exp(-dt * 2));
    camera.lookAt(camLook);
    return;
  }
  if (mungCam(dt)) return;
  // Kiểu truyền hình: bám theo bóng, tự lùi xa khi bóng bổng, tiến gần khi ăn mừng bàn thắng
  const lim = portrait ? HL - 3 : HL - 7;
  let tx = clamp(ball.x * 0.85, -lim, lim), tz = clamp(ball.z * CAM.tzK, -CAM.tzMax, CAM.tzMax);
  mayK += ((MAY[settings.may] || 1) - mayK) * Math.min(1, dt * 3);                    // đổi góc máy: chuyển êm
  let height = (portrait ? CAM.hP : CAM.h) * mayK, back = (portrait ? CAM.backP : CAM.back) * mayK;
  const lift = clamp((ball.y - 0.5) * 0.6, 0, 2.2); height += lift; back += lift;
  if (state === 'goal') { height *= 0.8; back *= 0.8; }
  camPos.set(tx, height, tz + back);
  const lookT = _camL.set(tx, portrait ? 0.3 : 0.7, tz - (portrait ? 1.5 : 2.4 * mayK));
  // (v19d) đá phạt trong tầm sút / phạt đền: hoà dần sang góc máy sau lưng người đá
  kcUpdate(dt);
  if (kcW > 0.001 && kc) {
    const bk = (portrait ? 6.2 : 5.0) * (F7 ? 1.1 : 1), hk = portrait ? 2.8 : 2.35, sd = 0.9;
    const rx = -kc.uz, rz = kc.ux;                                // hướng "phải màn hình" khi nhìn theo (ux, uz)
    const cx = kc.x - kc.ux * bk + rx * sd, cz = kc.z - kc.uz * bk + rz * sd;
    const ahead = Math.min(kc.d, Math.max(4, kc.d * 0.6));
    let lx = kc.x + kc.ux * ahead, lz = kc.z + kc.uz * ahead, ly = 1.0;
    if (kc.until !== Infinity) { lx = ball.x; lz = ball.z; ly = Math.max(0.7, ball.y); }   // bóng đã đi: dõi theo bóng
    camPos.lerp(_kcA.set(cx, hk, cz), kcW); lookT.lerp(_kcB.set(lx, ly, lz), kcW);
  }
  const k = 1 - Math.exp(-dt * (state === 'goal' ? 1.6 : 3.2));
  camera.position.lerp(camPos, k);
  camLook.lerp(lookT, k);
  camera.lookAt(camLook);
  if (shake > 0) { shake -= dt; camera.position.x += (Math.random() - 0.5) * shake * 0.7; camera.position.y += (Math.random() - 0.5) * shake * 0.5; }   // rung màn hình
}

/* ---------- Giao diện ---------- */
let msgTimer = null;
function showMsg(big, small, sec) {
  const el = $('thongBao');
  el.innerHTML = `${esc(big)}${small ? `<small>${esc(small)}</small>` : ''}`;
  el.classList.add('hien');
  clearTimeout(msgTimer);
  msgTimer = setTimeout(() => el.classList.remove('hien'), sec * 1000);
}
function setScreen(name) {
  const play = name === 'play';
  $('menu').classList.toggle('an', name !== 'menu');
  $('ketThuc').classList.toggle('an', name !== 'end');
  $('tamDung').classList.toggle('an', name !== 'pause');
  for (const id of ['hud', 'nutDung', 'nutLoa']) $(id).classList.toggle('an', !(play || name === 'pause'));
  $('nutToanMan').classList.toggle('an', !(fsApi && (play || name === 'pause')));
  $('dieuKhien').classList.toggle('an', !(play && (isTouch || window.__mauOn)));
  $('goiYPhim').classList.toggle('an', !(play && !isTouch && !window.__mauOn));
  if (name !== 'play') $('goiY').classList.remove('hien');
  currentScreen = name;
}
let currentScreen = 'menu';

function applyKits() {
  const kit = KITS.find((k) => k.id === settings.kit) || KITS[1];
  const opp = KITS.find((k) => k.id === kit.opp);
  for (const [t, k] of [[teams[0], kit], [teams[1], opp]]) {
    for (const p of t.players) if (!p.isGK) setKidColors(p.kid, { shirt: k.shirt, shorts: k.shorts, socks: k.shirt, trim: k.shorts });
  }
  $('chip0').style.background = kit.shirt; $('chip1').style.background = opp.shirt;
}

let lastHud = '', lastMode = null, lastSetKey = '';
// Dòng nhắc phím (máy tính) theo từng kiểu nút
const KEY_HELP = {
  ball: '⬅⬆➡⬇ chạy • giữ SPACE sút • K chuyền • J bổng • I chọc khe • U lừa bóng • SHIFT nhanh',
  set: '⬅⬆➡⬇ xoay mũi tên • K chuyền • J bổng • I chọc khe • giữ SPACE sút',
  thr: '⬅⬆➡⬇ xoay mũi tên • giữ K ném tới chân • J ném bổng • I ném vào khoảng trống (giữ lâu = xa)',
  psoGk: '⬅➡ chọn hướng thủ môn bay người (giữ tới lúc người sút chạm bóng) • không bấm: đứng giữa',
  pen: '⬅➡ chọn góc • giữ SPACE rồi thả để sút phạt đền',
  head: 'Bóng đang bay tới: SPACE đánh đầu • K đánh đầu chuyền',
  cross: '⬅⬆➡⬇ chạy, chọn chỗ tạt (vòng cam) • J tạt bóng • giữ SPACE sút • K chuyền • I chọc khe • U lừa bóng',
  one: 'Bóng đang tới: SPACE sút 1 chạm • K chuyền 1 chạm • U giả vờ đỡ bóng',
  def: '⬅⬆➡⬇ chạy • SPACE cướp bóng • L xoạc bóng • K đổi người • SHIFT chạy nhanh',
};
// Bảng hướng dẫn khi tới lượt con đá bóng chết (kèm số giây còn lại)
function setBanner(type, left) {
  const T = isTouch, arrows = `${K('←')}${K('↑')}${K('→')}${K('↓')}`;
  const how = type === 'pen'
    ? (T ? 'Kéo cần <b>sang trái / phải</b> chọn góc, rồi <b>giữ SÚT</b> và thả' : `${K('←')}${K('→')} chọn góc, rồi <b>giữ</b> ${K('SPACE')} và thả`)
    : type === 'fk'
      ? (T ? 'Xoay <b>mũi tên</b> để chuyền, hoặc <b>giữ SÚT</b> để sút phạt' : `${arrows} xoay mũi tên · ${K('K')} chuyền · giữ ${K('SPACE')} sút phạt`)
    : type === 'gk' || type === 'gkh' ? gkBanner(type, T, arrows)
    : type === 'in' && TI
      ? (T ? 'Kéo cần xoay <b>mũi tên</b>, giữ <b>NÉM</b> hoặc <b>NÉM BỔNG</b> rồi thả' : `${arrows} xoay mũi tên · giữ ${K('K')} ném · ${K('J')} ném bổng`)
      : (T ? 'Kéo cần xoay <b>mũi tên</b>, rồi bấm <b>CHUYỀN</b> hoặc <b>BỔNG</b>' : `${arrows} xoay mũi tên · ${K('K')} chuyền · ${K('J')} bổng`);
  return `<b class="loai">${SP_LABEL[type] || ''}</b><span>${how}</span><b class="dem">${left}</b>`;
}
function updateHUD() {
  if (currentScreen !== 'play' && currentScreen !== 'pause') return;
  const s = `${teams[0].name}|${teams[1].name}|${teams[0].score}|${teams[1].score}|${fmtTime(clock)}|${half}|${teams[0].fouls}|${teams[1].fouls}|${pso ? pso.n.join('/') : ''}`;
  if (s !== lastHud) {
    lastHud = s;
    $('ten0').textContent = teams[0].name; $('ten1').textContent = teams[1].name;
    $('tiSo').textContent = `${teams[0].score} - ${teams[1].score}`;
    $('dongHo').textContent = pso ? 'PEN' : fmtTime(clock);
    $('soHiep').textContent = pso ? Math.min(pso.n[0], pso.n[1]) + 1 : half;
    $('hiep').querySelector('.dai').textContent = pso ? 'Lượt ' : 'Hiệp ';
    $('hiep').querySelector('.ngan').textContent = pso ? 'L' : 'H';
    for (const i of [0, 1]) {
      const f = F7 ? 0 : teams[i].fouls || 0, el = $('loi' + i);   // sân 7 người không tính lỗi tích lũy
      el.innerHTML = f ? `${f}<span class="chu"> lỗi</span>` : ''; el.classList.toggle('nguy', f >= 5);   // màn hẹp chỉ hiện con số
    }
  }
  // 10 giây cuối mỗi hiệp: đồng hồ chuyển đỏ và nhịp to nhỏ
  $('dongHo').classList.toggle('sapHet', clock <= 10 && state !== 'half' && state !== 'end' && state !== 'intro');
  // Nút bấm đổi theo tình huống (6 kiểu):
  //  ball: có bóng → SÚT / CHUYỀN / BỔNG / KHE        set: tới lượt đá bóng chết → như trên, nhưng đá theo mũi tên
  //  pen : phạt đền → chỉ còn nút SÚT                 head / one: bóng đang bay / lăn tới con → SÚT đánh đầu / 1 chạm,
  //  def : không có bóng → CƯỚP / ĐỔI NGƯỜI / XOẠC          CHUYỀN 1 chạm, ẩn nút XOẠC
  const c = controlled, hasBall = !!(c && ball.owner === c);
  const sh = hasBall && c.setUntil > gt, inc = !hasBall && !demo && incomingBall(c);
  // (v19c) thêm: gkh… – thủ môn đội nhà cầm bóng trên tay (P: được PHÁT BÓNG, D: được ĐẶT BÓNG xuống rê);
  //  cross – có bóng ở cánh 1/3 sân đối phương: nút BỔNG thành TẠT
  const gkH = hasBall && c.isGK && ball.hands;
  const psoGk = !!(pso && c && c.isGK && !hasBall);      // (v21) luân lưu, đội bạn sút: con chỉ kéo cần chọn hướng bay người
  const mode = psoGk ? 'psoGk' : gkH ? 'gkh' + (gkCanPunt(c) ? 'P' : '') + (gkCanDrop(c) ? 'D' : '')
    : sh && c.setType === 'pen' ? 'pen' : sh && TI && c.setType === 'in' ? 'thr' : sh ? 'set' : hasBall ? (crossZone(c) ? 'cross' : 'ball') : inc ? (ball.y > 0.45 ? 'head' : 'one') : 'def';
  if (mode !== lastMode) {
    lastMode = mode;
    const gk = gkH, gkP = gk && mode.includes('P'), gkD = gk && mode.includes('D'), bm = mode === 'ball' || mode === 'cross';
    const sut = gk ? 'PHÁT BÓNG<small>giữ = xa</small>' : ({ pen: 'SÚT<small>phạt đền</small>', head: 'SÚT<small>đánh đầu</small>', one: 'SÚT<small>1 chạm</small>', def: 'CƯỚP<small>bóng</small>' }[mode] || 'SÚT<small>giữ = mạnh</small>');
    $('nutSut').innerHTML = `<div>${sut}</div>`;
    $('nutSut').classList.toggle('thu', mode === 'def');
    $('nutChuyen').innerHTML = mode === 'def' ? '<div>ĐỔI<br>NGƯỜI</div>' : (mode === 'head' || mode === 'one') ? '<div>CHUYỀN<small>1 chạm</small></div>'
      : gk ? '<div>NÉM<small>giữ = mạnh</small></div>' : mode === 'thr' ? '<div>NÉM<small>giữ = xa</small></div>' : '<div>CHUYỀN<small>giữ = mạnh</small></div>';
    $('nutChuyen').classList.toggle('an', mode === 'pen');
    $('nutSut').classList.toggle('an', mode === 'thr' || (gk && !gkP));   // ném biên / phát bóng futsal: không có nút SÚT
    $('nutXoac').innerHTML = mode === 'def' ? '<div>XOẠC<small>lao người</small></div>' : mode === 'thr' ? '<div>NÉM BỔNG<small>giữ = xa</small></div>'
      : gk ? '<div>NÉM XA<small>giữ = xa</small></div>' : mode === 'cross' ? '<div>TẠT<small>giữ = bổng</small></div>' : '<div>BỔNG<small>giữ = xa</small></div>';
    $('nutXoac').classList.toggle('bong', mode !== 'def');
    $('nutXoac').classList.toggle('an', mode === 'pen' || mode === 'head' || mode === 'one');   // bóng đang bay tới mình: không hiện XOẠC
    $('nutKhe').classList.toggle('an', !bm && mode !== 'set' && mode !== 'thr');
    $('nutLua').classList.toggle('an', !bm && mode !== 'one' && !gkD);   // LỪA: có bóng / đường chuyền đang lăn tới; thủ môn: ĐẶT BÓNG
    $('nutLua').innerHTML = mode === 'one' ? '<div>LỪA<small>giả vờ đỡ</small></div>' : gkD ? '<div>ĐẶT BÓNG<small>rê bằng chân</small></div>' : '<div>LỪA<small>qua người</small></div>';
    if (mode === 'psoGk') for (const id of ['nutSut', 'nutChuyen', 'nutXoac', 'nutKhe', 'nutLua']) $(id).classList.add('an');
    $('nutTangToc').classList.toggle('an', mode === 'psoGk' || mode === 'pen' || mode === 'set' || mode === 'thr' || gk);   // đang đá bóng chết / thủ môn cầm bóng: không cần nút chạy nhanh
    if (mode === 'thr') showHint('throwIn', true);
    $('goiYPhim').textContent = gk ? gkKeyHelp(gkP, gkD) : KEY_HELP[mode];
  }
  const ak = armedKind();
  $('nutSut').classList.toggle('sanSang', ak === 'shot');
  // (v19c) bóng bổng đang bay tới con ở gần khung thành đội bạn: nút SÚT (đánh đầu) nhấp nháy mời bấm
  $('nutSut').classList.toggle('moi', mode === 'head' && !ak && !!c && Math.hypot(teams[0].dir * HL - c.x, c.z) < (F7 ? 18 : 14));
  $('nutChuyen').classList.toggle('sanSang', ak === 'pass');
  // Nút LỪA: mờ đi khi đang lừa / chưa hết thời gian chờ; sáng nhấp nháy khi có đối thủ trước mặt đúng tầm lừa
  const lc = controlled, lcd = !!(lc && (lc.trick || gt < (lc.trickCD || 0)));
  $('nutLua').classList.toggle('cho', lcd);
  $('nutLua').classList.toggle('sanSang', !lcd && (mode === 'ball' || mode === 'cross') && !!lc && trickWindow(lc));
  // Bảng hướng dẫn khi tới lượt con đá bóng chết, có đếm ngược
  const showSet = sh && !demo && currentScreen === 'play';
  $('huongDa').classList.toggle('an', !showSet);
  document.body.classList.toggle('datBong', showSet);   // ẩn bong bóng gợi ý cho khỏi chồng lên bảng
  if (showSet) {
    const left = Math.max(0, Math.ceil(c.setUntil - gt)), key = `${c.setType}|${left}`;
    if (key !== lastSetKey) { lastSetKey = key; $('huongDa').innerHTML = setBanner(c.setType, left); }
  }
  document.body.classList.toggle('intro', state === 'intro');
  const chg = input.charging ? input.charge : input.pCharging ? input.pCharge : -1;   // thanh lực dùng chung cho SÚT và CHUYỀN
  $('thanhLuc').classList.toggle('an', chg < 0);
  if (chg >= 0) $('thanhLuc').firstElementChild.style.width = `${Math.min(1, chg) * 100}%`;
  $('xoayNgang').classList.toggle('an', !(isTouch && currentScreen === 'play' && innerHeight > innerWidth));
}

function startMatch() {
  Sound.init();
  settings.home = $('tenNha').value.trim() || 'Đội Times';
  settings.away = $('tenKhach').value.trim() || 'Đội Bạn';
  saveSettings();
  demo = false; paused = false;
  teams[0].name = settings.home; teams[1].name = settings.away;
  teams[0].ai = HOME_AI; teams[1].ai = LEVELS[settings.level] || LEVELS.easy;
  teams[0].style = settings.style; setFormation(teams[0], homeForm()); pickAwayTactic();
  applyKits();
  matchStats.shots = [0, 0]; matchStats.poss = [0, 0]; matchStats.fouls = [0, 0]; matchStats.tricks = [0, 0]; matchStats.cards = [[0, 0], [0, 0]];
  pso = null; lastPso = false; document.body.classList.remove('luanLuu'); restoreBench(); refReset();
  teams[0].score = teams[1].score = 0; goals = []; half = 1; clock = halfLen(); graceT = 0; lastTick = 0; elapsed = 0; crowdJump = 0;
  resetEnds();
  for (const k in keys) keys[k] = false;
  input.charging = false;
  if (document.activeElement) document.activeElement.blur();
  assignNames(true);
  setScreen('play');
  resetHints();
  Sound.start();
  if (settings.intro !== false) startIntro(); else { kickoff(0); showMsg('BẮT ĐẦU!', startNote(), 2.4); }
}

function goMenu() {
  demo = true; paused = false; controlled = null; input.charging = false; input.pCharging = null;
  pso = null; document.body.classList.remove('luanLuu'); restoreBench(); refReset();
  teams[0].ai = HOME_AI; teams[1].ai = LEVELS.normal;
  teams[0].style = settings.style; setFormation(teams[0], homeForm()); pickAwayTactic();   // trận nền cũng đá theo lựa chọn
  teams[0].score = teams[1].score = 0; resetEnds();
  setScreen('menu');
  kickoff(Math.random() < 0.5 ? 0 : 1);
}

function togglePause(force) {
  if (demo || state === 'end') return;
  paused = typeof force === 'boolean' ? force : !paused;
  input.charging = false;
  if (paused) refreshTacticUI();          // màn hình tạm dừng: đội hình, lối chơi hiện tại + đội bạn đang đá thế nào
  setScreen(paused ? 'pause' : 'play');
}

function showEnd() {
  if (demo) return;
  const a = teams[0].score, b = teams[1].score;
  if (pso) {                                     // (v21) kết quả đá luân lưu
    $('kqTieuDe').textContent = a > b ? `🏆 ${teams[0].name} THẮNG LUÂN LƯU!` : `${teams[1].name} thắng luân lưu`;
    $('kqPhu').textContent = a > b ? 'Sút chuẩn, bắt hay! Đá lại nhé!' : 'Không sao, lượt sau mình sẽ thắng!';
    $('thongBao').classList.remove('hien');
    $('kqTiSo').innerHTML = `<span class="tn">${esc(teams[0].name)}</span> ${a} - ${b} <span class="tn">${esc(teams[1].name)}</span>`;
    $('dsBan').innerHTML = `<li>${esc(teams[0].name)}: ${psoDots(0)}</li><li>${esc(teams[1].name)}: ${psoDots(1)}</li>`;
    $('kqVua').innerHTML = '● vào lưới &nbsp; ✕ trượt / bị cản';
    setScreen('end'); return;
  }
  $('kqTieuDe').textContent = a > b ? `🏆 ${teams[0].name} THẮNG!` : a < b ? `${teams[1].name} thắng` : 'HÒA RỒI!';
  $('kqPhu').textContent = a > b ? 'Giỏi quá! Đá thêm trận nữa nhé!' : a < b ? 'Không sao, trận sau mình sẽ thắng!' : 'Hai đội ngang tài ngang sức!';
  $('thongBao').classList.remove('hien');
  $('kqTiSo').innerHTML = `<span class="tn">${esc(teams[0].name)}</span> ${a} - ${b} <span class="tn">${esc(teams[1].name)}</span>`;
  $('dsBan').innerHTML = goals.map((g) => `<li>⚽ ${esc(teams[g.team].name)} – ${esc(g.label)} (${fmtTime(g.at)})</li>`).join('') || '<li>Chưa có bàn thắng nào.</li>';
  // Vua phá lưới của trận: người ghi nhiều bàn nhất (không tính phản lưới)
  const tally = new Map();
  for (const g of goals) if (g.scorer) tally.set(g.scorer, (tally.get(g.scorer) || 0) + 1);
  let best = null, bn = 0;
  for (const [p, n] of tally) if (n > bn || (n === bn && p.team === 0)) { best = p; bn = n; }
  $('kqVua').innerHTML = best ? `⭐ Vua phá lưới: <b>${esc(best.name)}</b> (${esc(best.t.name)}) – ${bn} bàn` : '';
  const ps = matchStats.poss[0] + matchStats.poss[1] || 1, p0 = Math.round(matchStats.poss[0] / ps * 100);
  $('kqVua').innerHTML += `<div style="margin-top:6px;color:#4a6178;font-weight:600">Cú sút: ${matchStats.shots[0]} – ${matchStats.shots[1]} &nbsp;•&nbsp; Kiểm soát bóng: ${p0}% – ${100 - p0}%${settings.fouls !== false ? ` &nbsp;•&nbsp; Phạm lỗi: ${matchStats.fouls[0]} – ${matchStats.fouls[1]}` : ''} &nbsp;•&nbsp; Lừa qua người: ${matchStats.tricks[0]}</div>`;
  const cd = matchStats.cards;
  if (cd && cd[0][0] + cd[0][1] + cd[1][0] + cd[1][1] > 0)
    $('kqVua').innerHTML += `<div style="margin-top:4px;color:#4a6178;font-weight:600">🟨 Thẻ vàng: ${cd[0][0]} – ${cd[1][0]} &nbsp;•&nbsp; 🟥 Thẻ đỏ: ${cd[0][1]} – ${cd[1][1]}</div>`;
  setScreen('end');
}

function buildMenu() {
  $('tenNha').value = settings.home; $('tenKhach').value = settings.away;
  const mau = $('chonMau');
  for (const k of KITS) {
    const b = document.createElement('button');
    b.className = 'mau' + (k.id === settings.kit ? ' chon' : ''); b.style.background = k.shirt; b.title = k.id;
    b.onclick = () => { settings.kit = k.id; mau.querySelectorAll('.mau').forEach((x) => x.classList.remove('chon')); b.classList.add('chon'); applyKits(); };
    mau.appendChild(b);
  }
  const group = (id, opts, key, onPick) => {
    const el = $(id);
    for (const [v, label] of opts) {
      const b = document.createElement('button');
      b.textContent = label; b.dataset.v = v; if (settings[key] === v) b.className = 'chon';
      b.onclick = () => { settings[key] = v; el.querySelectorAll('button').forEach((x) => x.classList.remove('chon')); b.classList.add('chon'); if (onPick) onPick(v); };
      el.appendChild(b);
    }
  };
  group('chonMucDo', Object.entries(LEVELS).map(([k, v]) => [k, v.label]), 'level');
  group('chonPhut', [[2, '2 phút'], [3, '3 phút'], [5, '5 phút'], [8, '8 phút']], 'minutes');
  group('chonMay', [['gan', 'Gần'], ['vua', 'Vừa'], ['xa', 'Xa']], 'may', () => saveSettings());
  group('chonDoHoa', [['auto', 'Tự động'], ['low', 'Thấp'], ['medium', 'Vừa'], ['high', 'Cao']], 'gfx', (v) => {
    perf.lowered = false;
    setGfx(v === 'auto' ? autoGfxStart() : v);
    saveSettings();
  });
  updateGfxLabel();
  // CHỌN SÂN: Futsal 5 người / Sân 7 người – đổi thì lưu lại rồi tải lại trang (kích thước sân dùng ở khắp nơi)
  const san = $('chonSan');
  for (const [m, label] of [['f5', 'Futsal 5 người'], ['f7', 'Sân 7 người']]) {
    const b = document.createElement('button');
    b.textContent = label; if (m === MODE) b.className = 'chon';
    b.onclick = () => { if (m !== MODE) { showNote(`Đang chuyển sang <b>${label}</b>…`, 4); setTimeout(() => switchMode(m), 120); } };
    san.appendChild(b);
  }
  $('phuDe').textContent = F7 ? 'Sân 7 người • Đá với máy' : 'Sân bóng mini 5 người • Đá với máy';
  // ĐỘI HÌNH (chỉ sân 7) + LỐI CHƠI: chọn trước trận; đang đá thì đổi ở màn hình tạm dừng
  buildTacticPickers('chonDoiHinh', 'chonLoiChoi', 'ghiChuCT');
  buildTacticPickers('tdDoiHinh', 'tdLoiChoi', 'tdGhiChu');
  $('hangDoiHinh').classList.toggle('an', !F7); $('tdHangDoiHinh').classList.toggle('an', !F7);
  // Lần đầu chơi: mở hướng dẫn trước, trang cuối có nút "VÀO SÂN!"
  $('nutBatDau').onclick = () => {
    // Máy tính bảng / điện thoại: bấm VÀO SÂN là tự vào toàn màn hình (bị từ chối thì thôi, không báo)
    if (isTouch && fsApi && !fsActive()) toggleFullscreen(true);
    if (!settings.seenGuide) { Sound.init(); openGuide(startMatch); } else startMatch();
  };
  $('nutToanMan').onclick = () => toggleFullscreen();
  $('nutToanMan2').onclick = () => toggleFullscreen();
  $('nutToanMan2').classList.toggle('an', !fsApi);
  fsUpdate();
  $('nutHuongDan').onclick = () => openGuide(null);
  $('nutHuongDan2').onclick = () => openGuide(null);
  // Ô đặt tên 5 cầu thủ đội mình + chọn bạn nam/bạn nữ (đổi kiểu tóc)
  const ds = $('dsTen');
  teams[0].players.forEach((p, i) => {
    const row = document.createElement('div'); row.className = 'hangTen';
    row.innerHTML = `<span class="soAo">${p.num}</span><span class="viTri"><span class="tenViTri">${esc(p.role.label)}</span><i>${TRAITS[i]}</i></span>`;
    const inp = document.createElement('input');
    inp.type = 'text'; inp.maxLength = 12; inp.value = settings.names[i]; inp.placeholder = DEFAULT_NAMES[i];
    inp.oninput = () => { settings.names[i] = inp.value; p.name = cleanName(inp.value) || DEFAULT_NAMES[i]; setBackName(p); saveSettings(); };
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'gioiTinh';
    const label = () => { btn.textContent = settings.girls[i] ? '👧 Bạn nữ' : '👦 Bạn nam'; };
    label();
    btn.onclick = () => {
      settings.girls[i] = !settings.girls[i]; label(); saveSettings();
      p.look = lookFor(settings.girls[i]); rebuildPlayerKid(p); applyKits();
    };
    row.append(inp, btn); ds.appendChild(row);
  });
  $('chkIntro').checked = settings.intro !== false;
  $('chkIntro').onchange = () => { settings.intro = $('chkIntro').checked; saveSettings(); };
  $('nutBoQua').onclick = () => { if (state === 'replay') endReplay(); else endIntro(); };
  $('chkTuChay').checked = settings.autoRun !== false;
  $('chkTuChay').onchange = () => { settings.autoRun = $('chkTuChay').checked; saveSettings(); };
  $('chkGoiY').checked = settings.hints !== false;
  $('chkGoiY').onchange = () => { settings.hints = $('chkGoiY').checked; saveSettings(); };
  $('chkPhatLai').checked = settings.replay !== false;
  $('chkPhatLai').onchange = () => { settings.replay = $('chkPhatLai').checked; saveSettings(); };
  $('chkPhamLoi').checked = settings.fouls !== false;
  $('chkPhamLoi').onchange = () => { settings.fouls = $('chkPhamLoi').checked; saveSettings(); };
  $('nutXemMau').onclick = () => { const sau = guideAfter; $('huongDan').classList.add('an'); MAU.bat(sau); };
  $('hdSau').onclick = guideNext; $('hdTruoc').onclick = guidePrev; $('hdDong').onclick = closeGuide;
  $('nutTiepTuc').onclick = () => togglePause(false);
  $('nutThoat').onclick = goMenu;
  $('nutDaLai').onclick = () => (lastPso ? startShootout() : startMatch());
  $('nutLuanLuu').onclick = () => {
    if (isTouch && fsApi && !fsActive()) toggleFullscreen(true);
    startShootout();
  };
  $('nutVeMenu').onclick = goMenu;
  $('nutDung').onclick = () => togglePause();
  $('nutLoa').onclick = () => { Sound.init(); Sound.setMuted(!Sound.isMuted()); $('nutLoa').textContent = Sound.isMuted() ? '🔇' : '🔊'; };
}

// Đổi chế độ sân: lưu vào bộ nhớ trình duyệt rồi tải lại trang. Bộ nhớ bị chặn (không đọc lại được) thì ghi chế độ
// vào dấu # trên địa chỉ trang để lần tải lại vẫn biết chế độ (xem MODE ở phần cấu hình)
function switchMode(m) {
  settings.mode = m; saveSettings();
  let ok = false;
  try { ok = JSON.parse(localStorage.getItem('bongda_times_school') || '{}').mode === m; } catch (e) { ok = false; }
  try { if (!ok || /f[57]/.test(location.hash)) location.hash = m; } catch (e) { /* bỏ qua */ }
  // Trang nhúng không cho tự tải lại (hiếm gặp) thì sau 2,5 giây vẫn còn ở đây → nhắc tải lại bằng tay
  setTimeout(() => showNote('Trang chưa tự tải lại: bấm nút <b>tải lại trang ⟳</b> của trình duyệt để vào sân mới.', 12), 2500);
  location.reload();
}
// Bộ nút chọn ĐỘI HÌNH / LỐI CHƠI: có 2 bộ (màn hình chính, màn hình tạm dừng) – chọn ở đâu cũng cập nhật cả 2
const tacticUI = [];
function buildTacticPickers(formId, styleId, noteId) {
  const ui = { form: $(formId), style: $(styleId), note: $(noteId) };
  for (const k of FORM_KEYS) {
    const b = document.createElement('button'); b.textContent = k; b.dataset.v = k; b.title = FORM_INFO[k] || '';
    b.onclick = () => setHomeTactic(k, null);
    ui.form.appendChild(b);
  }
  for (const k of STYLE_KEYS) {
    const b = document.createElement('button'); b.textContent = STYLES[k].label; b.dataset.v = k; b.title = STYLES[k].full;
    b.onclick = () => setHomeTactic(null, k);
    ui.style.appendChild(b);
  }
  tacticUI.push(ui);
  refreshTacticUI();
}
// Đổi đội hình / lối chơi của đội mình (cả lúc đang đá: các bạn máy chạy về vị trí mới ngay)
function setHomeTactic(form, style) {
  if (form && F7) { settings.form7 = form; setFormation(teams[0], form); refreshRoleLabels(); }
  if (style && STYLES[style]) { settings.style = style; teams[0].style = style; }
  saveSettings(); refreshTacticUI();
}
function refreshTacticUI() {
  const f = teams[0].form, st = teams[0].style;
  for (const ui of tacticUI) {
    ui.form.querySelectorAll('button').forEach((b) => b.classList.toggle('chon', b.dataset.v === f));
    ui.style.querySelectorAll('button').forEach((b) => b.classList.toggle('chon', b.dataset.v === st));
    if (ui.note) ui.note.innerHTML = `${F7 ? `<b>${esc(f)}</b>: ${esc(FORM_INFO[f] || '')}.<br>` : ''}<b>${esc(STYLES[st].full)}</b>: ${esc(STYLES[st].info)}.`;
  }
  $('tdDoiBan').innerHTML = demo ? '' : `${esc(teams[1].name)} đang đá: <b>${esc(tacticText(teams[1]))}</b>`;
}
// Tên vị trí ở màn hình đặt tên đổi theo đội hình
function refreshRoleLabels() {
  document.querySelectorAll('#dsTen .tenViTri').forEach((el, i) => { const p = teams[0].players.find((q) => q.idx === i) || benched.find((q) => q.team === 0 && q.idx === i); if (p) el.textContent = p.role.label; });
}

function onResize() {
  const w = innerWidth, h = innerHeight;
  // Độ nét theo mức đồ họa: tối đa GFX.pr điểm ảnh cho mỗi px, nhưng cả khung không quá GFX.mp điểm ảnh
  // (iPad màn lớn vẫn mượt, điện thoại vẫn nét)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, GFX.pr, Math.sqrt(GFX.mp / (w * h))));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // Màn ngang 4:3 (iPad) hẹp hơn màn 16:9 → mở rộng góc nhìn đứng để chiều ngang vẫn thấy ~66° sân
  // (16:9 giữ 48°, iPad 4:3 ≈ 52°); màn dọc dùng 62°
  camera.fov = h > w ? 62 : clamp(2 * Math.atan(Math.tan(33 * Math.PI / 180) * h / w) * 180 / Math.PI, 48, 56);
  camera.updateProjectionMatrix();
}
// Ai đổ bóng thật: cầu thủ + quả bóng luôn đổ bóng (khi bóng đổ đang bật); 25 học sinh đứng xem chỉ đổ bóng
// ở mức Cao (đỡ ~150 lệnh vẽ mỗi khung hình ở mức Vừa). Bóng mờ dưới chân nhạt đi khi có bóng thật
function applyGfxCasters() {
  blobMat.opacity = GFX.shadow ? 0.5 : 1;
}
// Đổi mức đồ họa ngay trong lúc chơi: độ nét + bóng đổ; vật liệu phải biên dịch lại khi bật/tắt bóng đổ
function setGfx(name, fromAuto = false) {
  if (!GFX_LEVELS[name]) return;
  const hadShadow = GFX.shadow > 0;
  gfxName = name; GFX = GFX_LEVELS[name];
  if (fromAuto) { settings.gfxAuto = name; saveSettings(); }
  applyGfxLights(); applyGfxCasters();
  if (hadShadow !== GFX.shadow > 0) scene.traverse((o) => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.needsUpdate = true; }); });
  onResize();
  updateGfxLabel();
}
// Nút "Tự động" ghi kèm mức đang dùng, để biết máy đang chạy ở mức nào
function updateGfxLabel() {
  const b = document.querySelector('#chonDoHoa button[data-v="auto"]');
  if (b) b.textContent = settings.gfx === 'auto' ? `Tự động (${['Thấp', 'Thấp', 'Vừa', 'Vừa', 'Cao', 'Cao'][bacDoHoa()]})` : 'Tự động';
}
// TỰ CHỈNH MỨC ĐỒ HỌA (chỉ khi chọn "Tự động"): trong trận, cứ 4 giây đo tốc độ khung hình 1 lần;
// dưới 40 khung/giây → hạ 1 mức; liên tục trên 56 khung/giây suốt 12 giây (và chưa từng phải hạ) → nâng 1 mức.
// Mức tìm được được lưu lại, lần mở game sau bắt đầu luôn ở mức đó
// BẬC ĐỒ HOẠ 0..5 (Godot đọc ở F[1]): số điểm ảnh, khử răng cưa, độ nét bóng đổ tăng dần. Chọn tay: Thấp = 1, Vừa = 3, Cao = 5.
// Tự động: khởi đầu bậc 3 (máy cảm ứng) hoặc 4, cứ 3 giây trong trận đo 1 lần: dưới 52 hình/giây thì hạ 1 bậc, đều 58–60 trong
// 15 giây thì thử lên 1 bậc; lên mà tụt nhịp thì quay lại và khoá, để hình luôn mượt mà vẫn nét nhất có thể.
const BAC_TAY = { low: 1, medium: 3, high: 5 }, perf = { t: 0, n: 0, fast: 0, lowered: false, bac: -1, truoc: 0, thu: 0, tran: 5, khoa: false, nghi: 0 };
const bacDoHoa = () => { if (settings.gfx !== 'auto') return BAC_TAY[settings.gfx] ?? 3; if (perf.bac < 0) perf.bac = Number.isInteger(settings.gfxBac) ? clamp(settings.gfxBac, 0, 5) : (isTouch ? 3 : 4); return perf.bac; };
function doiBac(b) { perf.bac = settings.gfxBac = clamp(b, 0, 5); perf.nghi = 1.5; perf.fast = 0; saveSettings(); updateGfxLabel(); }
function autoGfx(realDt) {
  if (settings.gfx !== 'auto' || state !== 'play' || paused || document.hidden || (demo && !window.__mauOn)) { perf.t = perf.n = 0; return; }
  if (perf.nghi > 0) { perf.nghi -= realDt; return; }                       // vừa đổi bậc: bỏ qua lúc máy dựng lại vùng nhớ
  perf.t += Math.min(realDt, 0.5); perf.n++; if (perf.t < 3) return;
  const fps = perf.n / perf.t, b = bacDoHoa(); perf.t = perf.n = 0;
  if (perf.thu && fps < 52) { perf.tran = b - 1; perf.thu = 0; doiBac(b - 1); return; }          // vừa thử lên bậc mà tụt nhịp: quay lại, không thử nữa
  perf.thu = 0;
  if (fps < 52 && !perf.khoa) {
    // màn hình chỉ hiện được 60, 30, 20 hình/giây nên hạ 1 bậc có khi chưa thấy đổi, cứ hạ tiếp. Hạ tới đáy mà vẫn đúng 30 hình/giây
    // (máy đang bật chế độ tiết kiệm pin, trình duyệt ghim nhịp 30) thì trả lại bậc ban đầu cho nét, thôi không hạ nữa
    if (!perf.daHa || fps > perf.truoc * 1.15) { perf.truoc = fps; perf.daHa = 0; }
    if (b > 0) { perf.daHa++; doiBac(b - 1); }
    else if (fps > 27 && fps < 33 && perf.daHa) { perf.khoa = true; doiBac(b + perf.daHa); }
  } else if (fps > 57.5 && b < perf.tran) { if (++perf.fast >= 5) { perf.thu = 1; doiBac(b + 1); } }
  else perf.fast = 0;
}

/* ---------- TOÀN MÀN HÌNH ----------
   Máy tính và máy tính bảng (cả iPad – Safari iPadOS) cho một trang web chiếm trọn màn hình qua Fullscreen API
   (Safari bản cũ dùng tên có tiền tố webkit). iPhone chưa hỗ trợ → ẩn nút. Lệnh chỉ được gọi trong sự kiện bấm
   của người chơi; trình duyệt có thể từ chối (ví dụ trang nằm trong khung không cho phép) → bắt lỗi, báo nhẹ nhàng. */
const fsRoot = document.documentElement;
const fsApi = !!(fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen);
const fsActive = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
let fsQuiet = false, noteTimer = null;
function showNote(html, sec = 5) {
  const el = $('nhacNho'); el.innerHTML = html; el.classList.remove('an');
  clearTimeout(noteTimer); noteTimer = setTimeout(() => el.classList.add('an'), sec * 1000);
}
function fsRefused() {
  if (!fsQuiet) showNote('Chỗ này chưa cho mở toàn màn hình. Hãy mở trang game bằng <b>Safari</b> (hoặc Chrome), rồi bấm lại nút <b>Toàn màn hình</b>.', 7);
}
function toggleFullscreen(quiet = false) {
  fsQuiet = quiet;
  try {
    if (fsActive()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    if (document.fullscreenEnabled === false || document.webkitFullscreenEnabled === false) throw new Error('bị chặn');
    const r = fsRoot.requestFullscreen ? fsRoot.requestFullscreen({ navigationUI: 'hide' }) : fsRoot.webkitRequestFullscreen();
    if (r && r.catch) r.catch(fsRefused);
  } catch (e) { fsRefused(); }
}
const FS_ICON_ON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
const FS_ICON_OFF = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>';
function fsUpdate() {
  const on = fsActive();
  $('nutToanMan').innerHTML = on ? FS_ICON_OFF : FS_ICON_ON;
  $('nutToanMan2').innerHTML = `${on ? FS_ICON_OFF : FS_ICON_ON}<span>${on ? 'Thoát toàn màn hình' : 'Chơi toàn màn hình'}</span>`;
  setTimeout(onResize, 150);               // iPad đổi kích thước khung sau khi vào / thoát toàn màn hình
}
document.addEventListener('fullscreenchange', fsUpdate);
document.addEventListener('webkitfullscreenchange', fsUpdate);
document.addEventListener('fullscreenerror', fsRefused);
document.addEventListener('webkitfullscreenerror', fsRefused);
addEventListener('resize', onResize);
document.addEventListener('visibilitychange', () => { if (document.hidden && !demo && state !== 'end' && !paused) togglePause(true); });

/* =====================================================================
   11. HƯỚNG DẪN CHƠI & GỢI Ý TRONG TRẬN
   - Hướng dẫn: 5 trang có hình minh họa (vẽ bằng SVG ngay trong mã,
     không cần tải ảnh). Lần đầu bấm "VÀO SÂN!" sẽ tự mở hướng dẫn.
   - Gợi ý: bong bóng nhỏ hiện đúng lúc (gần khung thành → nhắc sút,
     bị kèm → nhắc chuyền...). Mỗi gợi ý chỉ hiện 1 lần mỗi trận.
   ===================================================================== */
const K = (s, cls = '') => `<kbd${cls ? ` class="${cls}"` : ''}>${s}</kbd>`;

// Vài hình vẽ dùng chung cho SVG
function svgStripes(x0, y0, w, h, n) {
  let s = '';
  for (let i = 0; i < n; i += 2) s += `<rect x="${x0 + i * w / n}" y="${y0}" width="${w / n}" height="${h}" fill="#2f8f3e"/>`;
  return s;
}
function svgKid(x, y, shirt, opt = {}) {
  // Hình bạn nhỏ đơn giản: thân + đầu + tóc (+ vòng vàng, mũi tên, bóng)
  let s = '';
  if (opt.ring) s += `<ellipse cx="${x}" cy="${y + 19}" rx="17" ry="6" fill="none" stroke="#ffeb3b" stroke-width="4"/>`;
  s += `<rect x="${x - 5}" y="${y + 6}" width="4" height="12" rx="2" fill="#f7d7b8"/><rect x="${x + 1}" y="${y + 6}" width="4" height="12" rx="2" fill="#f7d7b8"/>`;
  s += `<rect x="${x - 9}" y="${y - 10}" width="18" height="20" rx="7" fill="${shirt}"/>`;
  s += `<circle cx="${x}" cy="${y - 20}" r="11" fill="#f7d7b8"/><path d="M${x - 11} ${y - 21} a11 11 0 0 1 22 0z" fill="#2a1d16"/>`;
  s += `<circle cx="${x - 4}" cy="${y - 18}" r="1.8" fill="#2b1a10"/><circle cx="${x + 4}" cy="${y - 18}" r="1.8" fill="#2b1a10"/>`;
  if (opt.arrow) s += `<path d="M${x - 7} ${y - 44} h14 l-7 9z" fill="#ffeb3b" stroke="#c99a00" stroke-width="1"/>`;
  if (opt.ball) s += `<circle cx="${x + opt.ball}" cy="${y + 15}" r="6" fill="#fff" stroke="#222" stroke-width="1.5"/><circle cx="${x + opt.ball}" cy="${y + 15}" r="2.2" fill="#222"/>`;
  return s;
}
const ARROW_DEF = '<defs><marker id="mtV" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffd23f"/></marker><marker id="mtT" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffffff"/></marker><linearGradient id="gLuc"><stop offset="0" stop-color="#7ee36d"/><stop offset=".5" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff5a4e"/></linearGradient></defs>';

const SVG_SAN = `<svg viewBox="0 0 420 232" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${ARROW_DEF}
<rect width="420" height="232" fill="#eef4fa"/>
<text x="14" y="24" font-size="15" font-weight="800" fill="#1f4fa0">🛡 Khung thành đội mình</text>
<text x="406" y="24" font-size="15" font-weight="800" fill="#c62828" text-anchor="end">Ghi bàn ở đây! ⚽</text>
<rect x="20" y="36" width="380" height="170" rx="6" fill="#38a047"/>${svgStripes(20, 36, 380, 170, 10)}
<rect x="30" y="46" width="360" height="150" fill="none" stroke="#fff" stroke-width="2.5"/>
<line x1="210" y1="46" x2="210" y2="196" stroke="#fff" stroke-width="2.5"/>
<circle cx="210" cy="121" r="24" fill="none" stroke="#fff" stroke-width="2.5"/>
<rect x="14" y="97" width="16" height="48" rx="2" fill="#fff" stroke="#1f4fa0" stroke-width="3"/>
<rect x="390" y="97" width="16" height="48" rx="2" fill="#fff" stroke="#c62828" stroke-width="3"/>
<path d="M150 121 H355" stroke="#ffd23f" stroke-width="7" stroke-linecap="round" marker-end="url(#mtV)"/>
${svgKid(48, 121, '#00acc1')}${svgKid(120, 121, '#1e63d6', { ring: true, arrow: true, ball: 14 })}${svgKid(265, 85, '#e53935')}${svgKid(300, 165, '#e53935')}${svgKid(372, 121, '#43a047')}
<text x="120" y="224" font-size="13" font-weight="700" fill="#26405a" text-anchor="middle">Con là bạn có vòng vàng</text>
</svg>`;

const SVG_DIEN_THOAI = `<svg viewBox="0 0 420 222" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${ARROW_DEF}
<rect x="4" y="4" width="412" height="214" rx="30" fill="#17324d"/>
<rect x="24" y="18" width="372" height="186" rx="14" fill="#38a047"/>${svgStripes(24, 18, 372, 186, 12)}
<rect x="138" y="24" width="144" height="20" rx="7" fill="rgba(10,25,60,.85)"/><text x="210" y="38" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">Đội mình 0 - 0 Đội bạn</text>
<rect x="340" y="24" width="22" height="20" rx="5" fill="rgba(10,25,60,.85)"/><text x="351" y="38" font-size="11" fill="#fff" text-anchor="middle">🔊</text>
<rect x="366" y="24" width="22" height="20" rx="5" fill="rgba(10,25,60,.85)"/><text x="377" y="38" font-size="11" fill="#fff" text-anchor="middle" font-weight="800">❚❚</text>
${svgKid(205, 100, '#1e63d6', { ring: true, arrow: true, ball: 14 })}
<circle cx="86" cy="140" r="38" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="3"/>
<circle cx="104" cy="132" r="17" fill="#fff"/>
<path d="M86 96 l-6 8 h12z M86 184 l-6 -8 h12z M42 140 l8 -6 v12z M130 140 l-8 -6 v12z" fill="#fff"/>
<text x="86" y="200" font-size="12" fill="#fff" text-anchor="middle" font-weight="800">KÉO ĐỂ CHẠY</text>
<circle cx="352" cy="150" r="31" fill="#e53935" stroke="#fff" stroke-width="3"/><text x="352" y="156" fill="#fff" font-size="16" font-weight="800" text-anchor="middle">SÚT</text>
<circle cx="287" cy="168" r="23" fill="#1e63d6" stroke="#fff" stroke-width="3"/><text x="287" y="172" fill="#fff" font-size="9.5" font-weight="800" text-anchor="middle">CHUYỀN</text>
<circle cx="360" cy="94" r="19" fill="#fb8c00" stroke="#fff" stroke-width="3"/><text x="360" y="98" fill="#fff" font-size="9" font-weight="800" text-anchor="middle">NHANH</text>
<circle cx="303" cy="112" r="19" fill="#8e24aa" stroke="#fff" stroke-width="3"/><text x="303" y="116" fill="#fff" font-size="9.5" font-weight="800" text-anchor="middle">XOẠC</text>
<rect x="160" y="186" width="100" height="10" rx="5" fill="rgba(0,0,0,.4)" stroke="#fff" stroke-width="1.5"/><rect x="161" y="187" width="68" height="8" rx="4" fill="url(#gLuc)"/>
<text x="210" y="181" font-size="10" fill="#fff" text-anchor="middle" font-weight="700">thanh lực sút</text>
</svg>`;

const SVG_XOAC = `<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${ARROW_DEF}
<rect width="420" height="170" rx="14" fill="#38a047"/>${svgStripes(0, 0, 420, 170, 10)}
${svgKid(120, 100, '#1e63d6', { ring: true, arrow: true })}${svgKid(290, 100, '#e53935', { ball: -14 })}
<path d="M145 112 H245" stroke="#fff" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round" marker-end="url(#mtT)"/>
<path d="M215 40 l10 18 l20 -8 l-8 18 l18 10 l-20 4 l4 20 l-16 -12 l-12 16 l-2 -20 l-20 2 l14 -14 l-12 -16 l20 4z" fill="#ffd23f" stroke="#e65100" stroke-width="2"/>
<text x="232" y="80" font-size="14" font-weight="800" fill="#c62828" text-anchor="middle">CƯỚP!</text>
<text x="120" y="160" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">Chạy sát lại</text>
<text x="300" y="160" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">bấm CƯỚP hoặc XOẠC</text>
</svg>`;

function svgSut() {
  const up = isTouch ? 'Đẩy cần LÊN rồi sút' : 'Giữ phím ↑ rồi sút';
  const down = isTouch ? 'Đẩy cần XUỐNG rồi sút' : 'Giữ phím ↓ rồi sút';
  return `<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${ARROW_DEF}
<rect width="420" height="200" rx="14" fill="#38a047"/>${svgStripes(0, 0, 420, 200, 10)}
<rect x="330" y="40" width="44" height="120" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="2"/>
<line x1="330" y1="40" x2="330" y2="160" stroke="#fff" stroke-width="6"/>
<circle cx="336" cy="55" r="10" fill="none" stroke="#ffd23f" stroke-width="3"/><circle cx="336" cy="145" r="10" fill="none" stroke="#ffd23f" stroke-width="3"/>
${svgKid(324, 106, '#43a047')}${svgKid(150, 100, '#1e63d6', { ring: true, ball: 16 })}
<path d="M172 108 Q250 70 322 58" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="9 7" marker-end="url(#mtT)"/>
<path d="M172 118 Q250 150 322 142" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="9 7" marker-end="url(#mtT)"/>
<rect x="14" y="14" width="190" height="26" rx="8" fill="rgba(10,25,60,.8)"/><text x="109" y="32" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">⬆ ${up}</text>
<rect x="14" y="160" width="190" height="26" rx="8" fill="rgba(10,25,60,.8)"/><text x="109" y="178" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">⬇ ${down}</text>
</svg>`;
}

const SVG_DA_PHAT = `<svg viewBox="0 0 420 232" xmlns="http://www.w3.org/2000/svg" font-family="inherit">${ARROW_DEF}
<rect width="420" height="232" fill="#3a9a48"/>${svgStripes(0, 0, 396, 232, 12)}
<path d="M396 0V232" stroke="#fff" stroke-width="3"/>
<path d="M396 30A60 60 0 0 0 336 90L336 142A60 60 0 0 0 396 202" fill="none" stroke="#fff" stroke-width="3"/>
<circle cx="336" cy="116" r="3" fill="#fff"/>
<rect x="396" y="90" width="20" height="52" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="3"/>
<path d="M236 160Q300 18 392 106" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#mtT)"/>
<line x1="242" y1="156" x2="300" y2="96" stroke="#ffd23f" stroke-width="7" marker-end="url(#mtV)"/>
<ellipse cx="318" cy="89" rx="18" ry="7" fill="none" stroke="#ffeb3b" stroke-width="4"/>
${svgKid(318, 70, '#1e63d6')}${svgKid(276, 140, '#e53935')}${svgKid(294, 146, '#e53935')}${svgKid(382, 120, '#ff9800')}
${svgKid(214, 152, '#1e63d6', { ball: 18 })}
<rect x="96" y="14" width="150" height="24" rx="8" fill="rgba(10,25,60,.82)"/><text x="171" y="31" font-size="12.5" font-weight="800" fill="#ffd23f" text-anchor="middle">Mũi tên: hướng chuyền</text>
<rect x="246" y="186" width="80" height="24" rx="8" fill="rgba(10,25,60,.82)"/><text x="286" y="203" font-size="12.5" font-weight="800" fill="#fff" text-anchor="middle">Hàng rào</text>
<rect x="250" y="6" width="140" height="24" rx="8" fill="rgba(10,25,60,.82)"/><text x="320" y="23" font-size="12.5" font-weight="800" fill="#fff" text-anchor="middle">Sút vòng qua rào</text>
</svg>`;

const SET_TITLE = TI ? 'Ném biên, đá phạt, phạt đền' : 'Đá biên, đá phạt, phạt đền';
function guidePages() {
  const fw10 = pIdx(teams[0], 4);
  const touchPage = {
    title: 'Chơi trên iPad, điện thoại',
    html: `${SVG_DIEN_THOAI}<table>
<tr><td>🕹 <b>Cần điều khiển</b></td><td>Đặt ngón tay vào nửa trái màn hình rồi kéo về hướng muốn chạy.</td></tr>
<tr><td>🔴 <b>SÚT</b></td><td>Khi có bóng. Chạm nhanh: sút nhẹ. <b>Giữ lâu rồi thả ra</b>: sút mạnh (thanh lực ở dưới màn hình).</td></tr>
<tr><td>🟢 <b>CƯỚP</b></td><td>Khi đội bạn có bóng, nút SÚT đổi thành CƯỚP: <b>đứng sát</b> bạn đang giữ bóng rồi bấm.</td></tr>
<tr><td>🟣 <b>XOẠC</b></td><td>Chỉ hiện khi mình không có bóng: <b>lao người</b> tới cướp bóng từ xa 2–3 bước. Xoạc trượt sẽ ngã một chút; xoạc <b>từ phía sau</b> dễ bị thổi phạt.</td></tr>
<tr><td>🔴 <b>SÚT</b> khi bóng<br>đang tới</td><td>Bóng bổng hoặc đường chuyền đang tới con: nút đổi thành <b>SÚT đánh đầu / 1 chạm</b>, nút XOẠC ẩn đi. Bấm trước khi bóng tới (vòng dưới chân chuyển cam), bóng tới là cầu thủ đá luôn. Bấm <b>CHUYỀN</b> thì chuyền 1 chạm.</td></tr>
<tr><td>🔵 <b>CHUYỀN</b></td><td>Chuyền cho bạn cùng đội theo hướng đang chạy, bạn nhận sẽ tự chạy ra đón. <b>Nhấn nhanh</b>: bóng vừa đủ tới bạn; <b>giữ lâu rồi thả</b>: bóng đi căng hơn (xem thanh lực). Khi không có bóng: nút đổi thành <b>ĐỔI NGƯỜI</b>.</td></tr>
<tr><td>🟣 <b>BỔNG</b></td><td>Khi có bóng: chuyền bổng qua đầu đối thủ; ở cánh gần khung thành đội bạn thì nút đổi thành <b>TẠT</b>: tạt bóng vào vòng cấm (vòng cam chỉ chỗ tạt). Giữ càng lâu bóng bay càng cao, càng xa.</td></tr>\n<tr><td>⚪ <b>KHE</b></td><td>Chọc khe: game tự tìm khoảng trống sau lưng hậu vệ đội bạn, chuyền vào đó để bạn mình chạy tới nhận. Giữ càng lâu bóng đi càng xa, càng căng.</td></tr><tr><td>🟡 <b>LỪA</b></td><td>Khi có bóng: <b>lừa qua người</b>, game tự chọn động tác hợp tình huống (xem trang <b>Lừa bóng qua người</b>). Đường chuyền đang lăn tới: <b>giả vờ đỡ bóng</b>. Nút <b>sáng lên</b> là đúng lúc lừa.</td></tr>\n<tr><td>🟠 <b>NHANH</b></td><td>Giữ nút để chạy nhanh hơn.</td></tr>\n<tr><td>⬜ Nút 4 góc<br>(trên, bên phải)</td><td>Bật / tắt <b>toàn màn hình</b> (iPad, máy tính bảng). Bấm VÀO SÂN là game tự vào toàn màn hình.</td></tr>
<tr><td>⏸ 🔊</td><td>Tạm dừng trận; bật/tắt âm thanh.</td></tr>
</table><p>Nên <b>xoay ngang</b> máy để nhìn được rộng sân hơn.</p>`,
  };
  const keyPage = {
    title: 'Chơi trên máy tính',
    html: `<table>
<tr><td>${K('↑')}${K('↓')}${K('←')}${K('→')}<br>hoặc ${K('W')}${K('A')}${K('S')}${K('D')}</td><td>Chạy</td></tr>
<tr><td>${K('SPACE', 'dai')}</td><td>Có bóng: <b>giữ rồi thả</b> để sút, giữ càng lâu bóng càng mạnh.<br>Không có bóng: <b>cướp bóng</b> (đứng sát rồi bấm).<br>Bóng đang bay tới: bấm trước để <b>đánh đầu / sút 1 chạm</b>.</td></tr>
<tr><td>${K('J')}</td><td>Có bóng: <b>chuyền bổng / tạt bóng</b> (giữ lâu = cao, xa hơn).</td></tr>\n<tr><td>${K('I')}</td><td>Có bóng: <b>chọc khe</b> cho đồng đội chạy tới (giữ lâu = xa hơn).</td></tr><tr><td>${K('U')}</td><td>Có bóng: <b>lừa bóng qua người</b>. Đường chuyền đang lăn tới: <b>giả vờ đỡ bóng</b>.</td></tr>\n<tr><td>${K('L')}</td><td><b>Xoạc bóng</b>: lao người tới cướp bóng từ xa 2–3 bước.</td></tr>
<tr><td>${K('K')}</td><td>Có bóng: chuyền cho bạn (<b>giữ lâu rồi thả</b> = bóng căng hơn). Bóng đang tới: chuyền 1 chạm. Không có bóng: đổi người.</td></tr>
<tr><td>${K('SHIFT', 'dai')}</td><td>Giữ để chạy nhanh hơn.</td></tr>
<tr><td>${K('P')}</td><td>Tạm dừng / chơi tiếp.</td></tr>
<tr><td>${K('F')}</td><td>Bật / tắt toàn màn hình.</td></tr>
</table><p>Mẹo: tay trái giữ phím mũi tên, tay phải bấm ${K('SPACE')} và ${K('K')}.</p>`,
  };
  return [
    {
      title: 'Mục tiêu trận đấu',
      html: `${SVG_SAN}<ul>
<li>Con điều khiển bạn có <b>vòng vàng</b> dưới chân, mũi tên vàng và <b>tên</b> hiện trên đầu.</li>
<li>Ở màn hình chính, mở mục <b>✏️ Tên cầu thủ đội mình</b> để đặt tên cho ${TEAM_N} bạn trong đội (tên in cả sau lưng áo).</li>
<li>Hiệp 1 đội mình đá từ <b>trái sang phải</b>: đưa bóng vào khung thành bên phải để ghi bàn. <b>Hết hiệp 1 hai đội đổi sân</b>: hiệp 2 đá từ phải sang trái.</li>
<li>Giữ không để đội bạn sút vào lưới nhà. Thủ môn đội mình do máy điều khiển, nhưng khi thủ môn <b>có bóng</b> thì con điều khiển (xem trang <b>Thủ môn, tạt bóng, đánh đầu</b>); thủ môn chỉ được bắt bóng bằng tay trong vòng cấm, và không được bắt bóng do đồng đội cố ý đá về. Muốn <b>chuyền về cho thủ môn</b>: kéo cần về phía khung thành nhà rồi bấm CHUYỀN – thủ môn đón bằng chân, con điều khiển thủ môn chuyền lên hoặc rê bóng.</li>
<li>Trận đấu có <b>2 hiệp</b>, chọn thời gian trận 2, 3, 5 hoặc 8 phút ở màn hình chính. Đồng hồ đếm ngược ở trên cùng màn hình; 10 giây cuối mỗi hiệp đồng hồ chuyển <b>đỏ</b> và kêu bíp.</li>
<li>Hết giờ, đội ghi nhiều bàn hơn sẽ thắng.</li></ul>`,
    },
    ...(isTouch ? [touchPage, keyPage] : [keyPage, touchPage]),
    {
      title: 'Khi đội bạn đang có bóng',
      html: `${SVG_XOAC}<ul>
<li>Chạy lại gần bạn đang giữ bóng của đội kia.</li>
<li>Đứng sát rồi bấm <b>CƯỚP</b> (máy tính: ${K('SPACE')}) để cướp bóng. Trượt thì bấm lại.</li>
<li>Còn cách 2–3 bước thì bấm <b>XOẠC</b> (máy tính: ${K('L')}) để lao người tới. Xoạc dễ trúng hơn nhưng trượt sẽ bị ngã.</li>
<li>Vào bóng từ phía <b>trước mặt</b> đối thủ. Xoạc hay cướp bóng từ phía sau lưng dễ bị thổi <b>phạm lỗi</b>; phạm lỗi trong vòng cấm đội mình thì đội bạn được <b>phạt đền</b>.</li>
<li>Thả tay khỏi cần điều khiển thì cầu thủ <b>tự chạy về phía bóng</b> (có thể tắt ở màn hình chính).</li>
<li>Game tự đổi sang bạn đội mình đứng gần bóng nhất. Muốn đổi ngay thì bấm <b>CHUYỀN</b> (máy tính: ${K('K')}).</li>
<li>Thủ môn đội bạn đã ôm bóng thì không cướp được, hãy lùi về chờ.</li></ul>`,
    },
    {
      title: SET_TITLE,
      html: `${SVG_DA_PHAT}<ul>
<li>Đội mình được <b>${TI ? 'ném biên' : 'đá biên'}, phạt góc, đá phạt</b>: trên sân hiện <b>mũi tên vàng</b>, phía trên màn hình có bảng hướng dẫn và đồng hồ đếm ngược 8 giây.</li>
<li>${isTouch ? 'Kéo cần' : 'Bấm phím mũi tên'} để <b>xoay mũi tên</b>. Mũi tên chỉ vào bạn nào thì dưới chân bạn đó hiện <b>vòng vàng</b>; bấm CHUYỀN, BỔNG hoặc KHE là bóng tới bạn đó. Không chỉ vào ai thì bóng đi tới <b>vòng trắng</b> ở đầu mũi tên.</li>
${TI ? `<li><b>Ném biên</b> (sân 7 người): bạn đứng ở biên giơ bóng qua đầu. Giữ <b>NÉM</b> (nút CHUYỀN đổi tên) rồi thả: ném tới chân bạn; <b>NÉM BỔNG</b>: ném bổng qua đầu đối thủ; <b>KHE</b>: ném vào khoảng trống trước mặt bạn. Giữ càng lâu ném càng xa. Ném thẳng vào khung thành không được tính bàn.</li>\n` : `<li><b>Đá biên</b>: bóng đặt trên vạch biên, đội bạn phải đứng cách bóng ít nhất ${KI_D} m. Đá thẳng vào khung thành <b>không được tính bàn</b>.</li>\n`}<li><b>Phạt góc</b>: đội bạn phải đứng cách bóng ít nhất ${F7 ? 6 : 5} m cho tới khi bóng được đá.</li>\n<li><b>Đá phạt gần khung thành</b>: đội bạn xếp <b>hàng rào</b> 2 bạn cách bóng ${WALL_D} m. Giữ SÚT rồi thả: bóng <b>vòng qua hàng rào</b> rồi cụp xuống khung thành. Đá phạt cách khung thành không quá ${KC_RANGE} m thì máy quay đứng sau lưng người đá: trong lúc giữ SÚT, kéo cần sang trái / phải để chọn góc.</li>
<li><b>Phạm lỗi</b>: xoạc hoặc cướp bóng <b>từ phía sau lưng</b> đối thủ dễ bị thổi phạt. Phạm lỗi trong <b>vòng cấm</b> (${F7 ? 'ô chữ nhật lớn' : 'đường cong'} trước khung thành) thì đội kia được <b>phạt đền</b>.</li>
<li><b>Phạt đền</b>: ${esc(fw10.name)} (số ${fw10.num}) đá từ chấm ${PEN_SPOT} m. Máy quay đứng sau lưng bạn sút: kéo cần sang trái / phải đưa vòng vàng tới góc muốn sút, rồi giữ SÚT và thả. Thủ môn sẽ đoán một bên để bay người.</li>
${F7 ? '' : `<li><b>Lỗi tích lũy</b> (luật futsal): số lỗi của mỗi đội hiện cạnh tên đội. Đội nào đủ <b>5 lỗi</b> trong một hiệp thì từ lỗi thứ 6, đội kia được <b>đá phạt 10 m</b>, không có hàng rào – cách đá giống phạt đền.</li>`}
<li>Không muốn chơi có phạm lỗi thì bỏ chọn ô <b>Luật phạm lỗi</b> ở màn hình chính.</li></ul>`,
    },
    {
      title: 'Đội hình và lối chơi',
      html: `<ul>
<li>Ở màn hình chính chọn <b>Sân</b>: <b>Futsal 5 người</b> (sân 36 × 20 m) hoặc <b>Sân 7 người</b> (sân 50 × 30 m, khung thành 5 m, đá biên đứng cách 6 m, phạt đền chấm 9 m, không tính lỗi tích lũy). Đổi sân thì trò chơi tải lại.</li>
${F7 ? `<li><b>Đội hình</b>: ${FORM_KEYS.map((k) => `<b>${k}</b> – ${FORM_INFO[k]}`).join('; ')}. Tên vị trí của từng bạn đổi theo đội hình (xem mục <b>✏️ Tên cầu thủ đội mình</b>).</li>` : '<li>Chọn <b>Sân 7 người</b> để có thêm 3 đội hình: 2-3-1, 3-2-1, 2-1-2-1.</li>'}
<li><b>Lối chơi</b> của đội mình: ${STYLE_KEYS.map((k) => `<b>${STYLES[k].full}</b> – ${STYLES[k].info}`).join('; ')}. Các bạn máy trong đội mình chạy chỗ, kèm người, chuyền bóng theo lối chơi con chọn.</li>
<li>Đang đá cũng đổi được: bấm <b>⏸</b> (tạm dừng) rồi chọn lại. Màn hình tạm dừng cho biết <b>đội bạn đang đá thế nào</b>.</li>
<li>Mẹo: đội bạn dồn ép thì thử <b>Phản công</b> (chuyền nhanh ra sau lưng đội bạn); đội bạn lùi sâu phòng ngự thì thử <b>Kiểm soát</b> hoặc <b>Dồn ép</b>.</li></ul>`,
    },
    {
      title: 'Lừa bóng qua người',
      html: `<ul>
<li>Có đối thủ chặn trước mặt thì bấm <b>LỪA</b> (máy tính: ${K('U')}). Game tự chọn động tác hợp với chỗ đứng của đối thủ.</li>
<li><b>Xỏ háng</b>: đối thủ đứng sát ngay trước mặt → khều bóng lăn qua giữa 2 chân bạn ấy, chạy vòng qua rồi đón lại bóng.</li>
<li><b>Flip flap</b>: đối thủ còn cách 2–3 bước → má ngoài đẩy bóng sang 1 bên rồi kéo ngược lại, bứt sang bên kia. Kéo cần sang bên nào thì bứt sang bên đó.</li>
<li><b>Quay 360</b>: đối thủ áp sát hoặc chếch bên cạnh → xoay người 1 vòng, kéo bóng dạt sang phía không có người.</li>
<li><b>Giả vờ đỡ bóng</b>: đường chuyền đang lăn tới mà có đối thủ ở gần → bấm LỪA trước khi bóng tới: làm động tác đỡ nhưng để bóng lăn qua, rồi quay người đuổi theo.</li>
<li>Nút LỪA <b>sáng lên</b> là đúng lúc. Lừa đúng lúc thì đối thủ bị hớ, đứng sững một chút; đối thủ đã sát chân rồi mới lừa thì dễ bị cướp.</li>
<li>Lừa xong phải chờ một chút mới lừa tiếp. Mức <b>Dễ</b> lừa gần như luôn qua; mức <b>Khó</b> phải đúng lúc mới qua. Lừa thủ môn khó hơn lừa cầu thủ.</li></ul>`,
    },
    {
      title: 'Thủ môn, tạt bóng, đánh đầu',
      html: `<ul>
<li><b>Thủ môn có bóng thì con điều khiển.</b> Bóng đồng đội chuyền về nằm dưới chân thủ môn: chỉ được <b>đá bằng chân</b> – rê bóng, CHUYỀN, BỔNG, chọc KHE hoặc SÚT phá bóng lên (luật chuyền về: không được bắt bằng tay).</li>
<li>Thủ môn <b>bắt được bóng</b>: thủ môn đứng yên, trên sân hiện <b>mũi tên vàng</b> (tự chỉ bạn đứng trống nhất), phía trên có đồng hồ đếm ngược ${GK_HOLD_T} giây. ${isTouch ? 'Kéo cần' : 'Bấm phím mũi tên'} để xoay mũi tên rồi bấm: <b>NÉM</b> (nút CHUYỀN) – ném tới chân bạn; <b>NÉM XA</b> (nút BỔNG) – ném bổng qua đầu đối thủ; <b>PHÁT BÓNG</b> (nút SÚT) – thả bóng rồi sút xa lên phía trên; <b>ĐẶT BÓNG</b> (nút LỪA) – đặt bóng xuống chân để tự rê. Giữ nút lâu thì bóng đi xa hơn. Hết giờ mà chưa bấm thì thủ môn tự ném theo mũi tên.</li>
<li>Bóng đã rời tay thủ môn (đặt xuống, ném, phát bóng) thì thủ môn <b>không được bắt lại bằng tay</b> cho tới khi có cầu thủ khác chạm bóng.</li>
<li>${F7 ? 'Bóng ra sau khung thành đội mình (đội bạn chạm cuối): thủ môn <b>phát bóng</b> – NÉM, NÉM XA hoặc PHÁT BÓNG xa.' : 'Bóng ra sau khung thành đội mình (đội bạn chạm cuối): thủ môn <b>phát bóng bằng tay</b> theo luật futsal – chỉ có NÉM và NÉM XA.'}</li>
<li><b>Tạt bóng:</b> có bóng ở cánh, gần khung thành đội bạn thì nút BỔNG đổi thành <b>TẠT</b> và trên sân hiện <b>vòng cam</b> ở chỗ sẽ tạt tới. Không chọn gì (hoặc chạy thẳng về phía khung thành) thì game chọn chỗ có bạn đứng trống; kéo cần <b>ngang sân sang bên kia</b> = cột xa; <b>lùi về</b> = chấm phạt đền; <b>ra phía biên</b> = cột gần. Các bạn trong đội tự <b>băng vào vòng cấm</b> đón bóng.</li>
<li><b>Đánh đầu:</b> bóng tạt bay tới bạn nhận (con được chuyển sang điều khiển bạn ấy): bấm <b>SÚT</b> để đánh đầu về khung thành – nút SÚT <b>nhấp nháy</b> báo lúc bấm, kéo cần lên / xuống chọn góc. Bấm <b>CHUYỀN</b> để đánh đầu chuyền cho bạn. Không bấm gì thì cầu thủ hãm ngực cho bóng rơi xuống chân.</li>
<li>Thủ môn đội bạn chỉ lao ra bắt bóng tạt khi chạy tới kịp, nên tạt vào <b>cột xa</b> hoặc <b>chấm phạt đền</b> thường dễ đánh đầu hơn.</li></ul>`,
    },
    {
      title: 'Mẹo để ghi nhiều bàn',
      html: `${svgSut()}<ul>
<li><b>Ngắm góc sút:</b> trong lúc giữ nút SÚT, đẩy <b>lên</b> hoặc <b>xuống</b> để di chuyển <b>vòng vàng</b> trong khung thành, thả tay là bóng bay tới đó. Không ngắm thì bóng tự bay về góc xa thủ môn.</li>
<li><b>Sút sấm sét:</b> giữ nút SÚT tới khi thanh lực đầy rồi thả. Bóng bay rất nhanh, có vệt lửa phía sau.</li>\n<li>Vòng dưới chân chuyển <b>đỏ</b> là có đối thủ chặn trước mặt, sắp bị cướp: chuyền hoặc đổi hướng ngay. Đối thủ đuổi sau lưng thì không cướp được bóng của con.</li>\n<li>Vào gần khung thành rồi hãy sút. Sút từ xa thủ môn dễ bắt được.</li>
<li>Bị kèm sát thì chuyền cho bạn đứng trống, rồi chạy lên nhận lại bóng.</li>
<li><b>Mức Vừa, Khó</b> chơi thật hơn: cầu thủ chạy có đà (muốn đổi hướng phải hãm lại), chạy nhanh thì bóng đi xa chân dễ bị cướp, bóng chuyền căng có thể đỡ hỏng. Gặp đối thủ thì chạy chậm lại, giữ bóng sát chân.</li>
<li>Bóng bay như thật: sút căng bóng chậm dần, bổng thì bóng "treo" lâu trên không. Ghi bàn xong game <b>phát lại quay chậm</b>; bấm <b>Bỏ qua</b> để giao bóng ngay.</li>
<li>Bóng ra ngoài đường biên: đội kia được <b>${TI ? 'ném biên' : 'đá biên'}</b>; ra sau khung thành thì <b>phạt góc</b> hoặc thủ môn <b>phát bóng</b>. Cách đá xem ở trang <b>${SET_TITLE}</b>.</li>\n<li><b>Bóng bổng</b>: vòng tròn trắng trên sân là chỗ bóng rơi. Bóng đang bay tới con thì nút SÚT đổi thành <b>đánh đầu</b>: bấm trước khi bóng tới.</li>
<li>Mới chơi chọn mức <b>Dễ</b>; thắng nhiều rồi thử <b>Vừa</b>, <b>Khó</b>.</li></ul>`,
    },
  ];
}

let guidePage = 0, guideAfter = null;   // guideAfter: việc làm tiếp khi bấm nút cuối (vd. vào sân)
const guideOpen = () => !$('huongDan').classList.contains('an');
function openGuide(after) {
  guideAfter = after || null; guidePage = 0; renderGuide();
  $('huongDan').classList.remove('an');
}
function closeGuide() {
  $('huongDan').classList.add('an');
  settings.seenGuide = true; saveSettings();
}
function renderGuide() {
  const pages = guidePages(), pg = pages[guidePage], last = guidePage === pages.length - 1;
  $('hdBuoc').textContent = `Hướng dẫn ${guidePage + 1}/${pages.length}`;
  $('hdTieuDe').textContent = pg.title;
  $('hdNoiDung').innerHTML = pg.html;
  $('hdCham').innerHTML = pages.map((_, i) => `<span class="${i === guidePage ? 'chon' : ''}"></span>`).join('');
  $('nutXemMau').classList.toggle('an', currentScreen === 'pause');          // đang dở trận thì không mở đá mẫu (mất trận đang đá)
  $('hdTruoc').style.visibility = guidePage === 0 ? 'hidden' : 'visible';
  $('hdSau').textContent = last ? (guideAfter ? 'VÀO SÂN! ⚽' : 'ĐÃ HIỂU ✓') : 'TIẾP ▶';
  $('huongDan').scrollTop = 0; document.querySelector('.the.hd').scrollTop = 0;
}
function guideNext() {
  if (guidePage < guidePages().length - 1) { guidePage++; renderGuide(); return; }
  const after = guideAfter; closeGuide(); if (after) after();
}
function guidePrev() { if (guidePage > 0) { guidePage--; renderGuide(); } }

/* ---------- Gợi ý trong trận ---------- */
const hints = { shown: new Set(), until: 0, lastAt: -99, farT: 0 };
function hintText(key) {
  const T = isTouch;
  switch (key) {
    case 'move': return T ? 'Kéo cần bên trái để chạy. Bạn có <b>vòng vàng</b> dưới chân là con đấy!' : `Dùng ${K('←')}${K('↑')}${K('→')}${K('↓')} để chạy. Bạn có vòng vàng dưới chân là con đấy!`;
    case 'goal': return teams[0].dir > 0 ? 'Đưa bóng sang phải rồi sút vào khung thành bên phải nhé!' : 'Hiệp 2 đã đổi sân: đưa bóng sang TRÁI, sút vào khung thành bên trái nhé!';
    case 'shoot': return T ? 'Gần khung thành rồi! <b>Giữ nút SÚT rồi thả ra</b> để sút' : `Gần khung thành rồi! Giữ ${K('SPACE')} rồi thả ra để sút`;
    case 'trick': return T ? 'Có đối thủ chặn trước mặt: bấm <b>LỪA</b> để qua người (xỏ háng, flip flap, quay 360). Nút LỪA <b>sáng lên</b> là đúng lúc!' : `Có đối thủ chặn trước mặt: bấm ${K('U')} để lừa qua người (xỏ háng, flip flap, quay 360)`;
    case 'pass': return T ? 'Bị kèm sát! Bấm <b>CHUYỀN</b> để chuyền cho bạn' : `Bị kèm sát! Bấm ${K('K')} để chuyền cho bạn`;
    case 'tackle': return T ? 'Đội bạn có bóng: chặn <b>trước mặt</b> bạn ấy rồi bấm <b>CƯỚP</b>, còn cách vài bước thì bấm <b>XOẠC</b>' : `Đội bạn có bóng: chặn trước mặt rồi bấm ${K('SPACE')} để cướp, cách vài bước bấm ${K('L')} để xoạc`;
    case 'switch': return T ? 'Con đang ở xa bóng: bấm <b>ĐỔI NGƯỜI</b> để chọn bạn gần bóng hơn' : `Con đang ở xa bóng: bấm ${K('K')} để đổi sang bạn gần bóng hơn`;
    case 'lost': return 'Bị cướp bóng! Vòng dưới chân chuyển <b>đỏ</b> là có đối thủ chặn trước mặt: hãy chuyền, đổi hướng hoặc bấm <b>LỪA</b> ngay';
    case 'passHold': return T ? 'Giữ <b>CHUYỀN</b> càng lâu bóng đi càng căng (xem thanh lực), thả tay là chuyền. Nhấn nhanh: bóng vừa đủ tới bạn' : `Giữ ${K('K')} càng lâu bóng đi càng căng (xem thanh lực), thả phím là chuyền. Nhấn nhanh: bóng vừa đủ tới bạn`;
    case 'aim': return kcW > 0.5   // (v19d) máy quay sau lưng người đá: chọn góc bằng trái / phải
      ? (T ? 'Đang giữ SÚT: kéo cần <b>sang trái / phải</b> để đưa vòng vàng tới góc khung thành muốn sút, rồi thả tay' : `Đang giữ ${K('SPACE')}: bấm ${K('←')} ${K('→')} để đưa vòng vàng tới góc muốn sút, rồi thả`)
      : (T ? 'Đang giữ SÚT: kéo cần <b>lên / xuống</b> để đưa vòng vàng tới góc khung thành muốn sút, rồi thả tay' : `Đang giữ ${K('SPACE')}: bấm ${K('↑')} ${K('↓')} để đưa vòng vàng tới góc muốn sút, rồi thả`);
    case 'gkCtl': return T ? 'Thủ môn đội mình <b>bắt được bóng</b>, con điều khiển: kéo cần xoay mũi tên rồi bấm <b>NÉM</b> (tới chân bạn), <b>NÉM XA</b>, <b>PHÁT BÓNG</b> (sút xa lên trên), hoặc <b>ĐẶT BÓNG</b> xuống để rê' : `Thủ môn đội mình bắt được bóng: ${K('←')}${K('→')} xoay mũi tên, ${K('K')} ném, ${K('J')} ném xa, ${K('SPACE')} phát bóng, ${K('U')} đặt bóng xuống rê`;
    case 'gkFeet': return 'Con đang điều khiển <b>thủ môn</b>, bóng dưới chân: chỉ được <b>đá bằng chân</b> – rê, CHUYỀN, BỔNG hoặc SÚT phá bóng lên. Đừng để đội bạn cướp bóng trước khung thành nhé!';
    case 'cross': return T ? 'Ở cánh gần khung thành: bấm <b>TẠT</b> để tạt bóng tới <b>vòng cam</b> trên sân. Kéo cần ngang sân sang bên kia = <b>cột xa</b>, lùi về = <b>chấm phạt đền</b>, ra phía biên = <b>cột gần</b>. Bóng bay tới bạn thì bấm <b>SÚT</b> để đánh đầu' : `Ở cánh gần khung thành: bấm ${K('J')} để tạt bóng tới vòng cam. Ngang sân sang bên kia = cột xa, lùi về = chấm phạt đền, ra phía biên = cột gần. Bóng bay tới thì bấm ${K('SPACE')} đánh đầu`;
    case 'backPass': return 'Chuyền về thủ môn: thủ môn chỉ được <b>đá bằng chân</b>, không được bắt bóng bằng tay (luật chuyền về)';
    case 'setWait': return `Đội bạn đang ${TI ? 'ném biên' : 'đá biên'} / phạt góc, chưa cướp được. Đứng chắn đường chuyền nhé!`;
    case 'throwIn': return T ? 'NÉM BIÊN: kéo cần xoay mũi tên, <b>giữ CHUYỀN</b> (ném tới chân) hoặc <b>BỔNG</b> (ném bổng) rồi thả tay. Giữ lâu = ném xa' : `NÉM BIÊN: ${K('←')}${K('→')} xoay mũi tên, giữ ${K('K')} (ném tới chân) hoặc ${K('J')} (ném bổng) rồi thả. Giữ lâu = ném xa`;
    case 'header': return T ? 'Bóng bổng đang bay tới: bấm <b>SÚT</b> để đánh đầu, bấm <b>CHUYỀN</b> để đánh đầu chuyền cho bạn' : `Bóng bổng đang bay tới: bấm ${K('SPACE')} để đánh đầu, ${K('K')} để đánh đầu chuyền`;
    case 'armed': return T ? 'Đã bấm! Bóng tới là cầu thủ <b>đá luôn</b> (vòng dưới chân chuyển <b>cam</b>). Kéo cần lên / xuống để chọn góc sút' : `Đã bấm! Bóng tới là cầu thủ đá luôn (vòng dưới chân chuyển cam). Bấm ${K('↑')} ${K('↓')} để chọn góc sút`;
    case 'foulBy': return 'Con vừa <b>phạm lỗi</b>! Xoạc hay cướp bóng <b>từ phía sau lưng</b> rất dễ bị thổi phạt. Hãy chạy chặn trước mặt rồi mới vào bóng';
    case 'fouled': return 'Đội bạn phạm lỗi: đội mình được <b>đá phạt</b>!';
    case 'gkHold': return 'Thủ môn đội bạn đang ôm bóng, không cướp được. Lùi về chờ nhé!';
    case 'tooFar': return T ? 'Xa quá! Chạy sát hơn rồi bấm CƯỚP, hoặc bấm <b>XOẠC</b> để lao tới' : `Xa quá! Chạy sát hơn rồi bấm ${K('SPACE')}, hoặc bấm ${K('L')} để xoạc`;
    case 'power': return T ? 'Giữ nút SÚT lâu hơn một chút thì bóng bay mạnh hơn' : `Giữ ${K('SPACE')} lâu hơn một chút thì bóng bay mạnh hơn`;
    case 'sprint': return T ? 'Giữ nút <b>NHANH</b> để chạy nhanh hơn' : `Giữ ${K('SHIFT')} để chạy nhanh hơn`;
    default: return '';
  }
}
function showHint(key, force) {
  if (!settings.hints || demo || pso || hints.shown.has(key)) return false;
  if (!force && gt - hints.lastAt < 6) return false;      // cách nhau ít nhất 6 giây, không hiện dồn dập
  hints.shown.add(key); hints.lastAt = gt; hints.until = gt + 5;
  $('goiYChu').innerHTML = hintText(key);
  $('goiY').classList.add('hien');
  return true;
}
function resetHints() { hints.shown.clear(); hints.until = 0; hints.lastAt = -99; hints.farT = 0; $('goiY').classList.remove('hien'); }
function updateHints(dt) {
  if (hints.until && gt > hints.until) { $('goiY').classList.remove('hien'); hints.until = 0; }
  if (!settings.hints || demo || state !== 'play' || !controlled) return;
  const c = controlled, own = ball.owner;
  if (!hints.shown.has('move')) { showHint('move', true); return; }
  if (!own && ball.y > 0.6 && incomingBall(c)) { showHint('header', true); return; }
  if (own === c) {
    if (c.isGK) { if (ball.hands ? c.setType === 'gkh' && showHint('gkCtl', true) : showHint('gkFeet', true)) return; }
    else if (crossZone(c) && !(c.setUntil > gt) && showHint('cross')) return;
    if (Math.hypot(teams[0].dir * HL - c.x, c.z) < 15) showHint('shoot');
    let near = 99;
    for (const o of teams[1].players) near = Math.min(near, dist2(o, c));
    if (near >= 0.8 && near < 3 && trickWindow(c)) showHint('trick');
    if (near < 1.6) showHint('pass');
    showHint('goal');
  } else if (own && own.team === 1) {
    const d = dist2(c, ball);
    if (d < 5) showHint('tackle');
    hints.farT = d > 10 ? hints.farT + dt : 0;
    if (hints.farT > 2.5) showHint('switch');
  }
  if (elapsed > 45) showHint('sprint');
}

/* ---------- Nhãn tên trên đầu cầu thủ con đang điều khiển ----------
   Dùng thẻ HTML đặt chồng lên canvas: chiếu điểm 3D trên đầu cầu thủ ra
   tọa độ màn hình mỗi khung hình → chữ luôn sắc nét, không bị mờ khi xa. */
const _lp = new THREE.Vector3();
function updateNameLabel() {
  const el = $('nhanTen');
  const show = !demo && controlled && state !== 'end' && state !== 'intro' && state !== 'goal' && state !== 'replay' && currentScreen === 'play';
  if (!show) { el.classList.add('an'); return; }
  _lp.set(controlled.x, 2.0 + controlled.jumpY, controlled.z).project(camera);
  if (_lp.z > 1) { el.classList.add('an'); return; }
  el.classList.remove('an');
  el.style.transform = `translate3d(${((_lp.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - _lp.y) / 2 * innerHeight).toFixed(1)}px,0) translate(-50%,-100%)`;          // dời bằng transform: không phải xếp lại trang mỗi khung hình
  const key = controlled.name + '|' + controlled.num;
  if (el.dataset.k !== key) { el.dataset.k = key; el.innerHTML = `${esc(controlled.name)}<span>${controlled.num}</span>`; }
}

/* =====================================================================
   13. HIỆU ỨNG (cho trận đấu hấp dẫn hơn)
   - Vệt gió: bóng bay nhanh để lại chuỗi đốm trắng mờ dần phía sau; cú SÚT SẤM SÉT để lại vệt lửa.
   - Pháo giấy + chớp sáng + rung màn hình khi có bàn thắng.
   Dùng "bể" đối tượng tạo sẵn (không tạo mới mỗi khung hình) để không giật trên iPad.
   ===================================================================== */
const matchStats = { shots: [0, 0], poss: [0, 0], fouls: [0, 0], tricks: [0, 0], cards: [[0, 0], [0, 0]] };   // cards: [vàng, đỏ]
let shake = 0;
const TRAIL_N = 22, trail = [];
{
  const geo = new THREE.SphereGeometry(1, 8, 6);
  for (let i = 0; i < TRAIL_N; i++) {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }));
    m.visible = false; scene.add(m); trail.push({ m, life: 0, s: 0.13, rate: 3.5 });
  }
}
let trailI = 0, trailAcc = 0;
function updateTrail(dt) {
  const b = ball, sp = Math.hypot(b.vx, b.vy, b.vz);
  trailAcc += dt;
  if (!b.owner && sp > 12.5 && trailAcc > 0.014) {
    trailAcc = 0;
    const t = trail[trailI++ % TRAIL_N];
    t.life = 1; t.m.position.set(b.x, b.y, b.z);
    t.m.material.color.set(b.power ? (Math.random() < 0.5 ? '#ffc107' : '#ff5722') : '#ffffff');
    t.s = b.power ? 0.2 : 0.12; t.rate = b.power ? 2.2 : 3.6;
  }
  for (const t of trail) {
    if (t.life <= 0) { t.m.visible = false; continue; }
    t.life -= dt * t.rate;
    t.m.visible = true; t.m.material.opacity = Math.max(0, t.life) * 0.65;
    t.m.scale.setScalar(t.s * (0.35 + t.life));
  }
}
const CONF_N = 70, confetti = [];
{
  const geo = new THREE.PlaneGeometry(0.16, 0.1);
  const cols = ['#e53935', '#fdd835', '#1e88e5', '#43a047', '#ffffff', '#fb8c00'];
  for (let i = 0; i < CONF_N; i++) {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: cols[i % cols.length], side: THREE.DoubleSide }));
    m.visible = false; scene.add(m); confetti.push({ m, life: 0, vx: 0, vy: 0, vz: 0, rx: 0, rz: 0 });
  }
}
function spawnConfetti(x, z) {
  for (const c of confetti) {
    c.life = rand(1.6, 2.8); c.m.position.set(x + rand(-1, 1), rand(1, 2.2), z + rand(-2, 2));
    c.vx = -Math.sign(x) * rand(1, 6); c.vy = rand(5, 10); c.vz = rand(-4, 4); c.rx = rand(-9, 9); c.rz = rand(-9, 9);
  }
}
function updateConfetti(dt) {
  for (const c of confetti) {
    if (c.life <= 0) { c.m.visible = false; continue; }
    c.life -= dt; c.vy -= 9 * dt; c.vx *= 0.985; c.vz *= 0.985; if (c.vy < -2.2) c.vy = -2.2;      // rơi chậm như giấy
    c.m.position.x += c.vx * dt; c.m.position.y = Math.max(0.03, c.m.position.y + c.vy * dt); c.m.position.z += c.vz * dt;
    c.m.rotation.x += c.rx * dt; c.m.rotation.z += c.rz * dt; c.m.visible = true;
  }
}
const flashEl = document.createElement('div');
flashEl.style.cssText = 'position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .5s';
document.body.appendChild(flashEl);
function flash() { flashEl.style.transition = 'none'; flashEl.style.opacity = '0.24'; requestAnimationFrame(() => { flashEl.style.transition = 'opacity .5s'; flashEl.style.opacity = '0'; }); }

/* ---------- Khởi tạo ---------- */
buildGoal(-1); buildGoal(1);
buildSpectators(); createPlayers(); const shadowProxyVerts = 0; buildBall(); buildMenu(); applyKits(); applyGfxCasters(); onResize();
camera.position.set(0, 20, 34);
goMenu();

let last = performance.now(), acc = 0, time = 0;
// LUẬT CHƠI tính đều 60 bước/giây, còn màn hình vẽ lúc nào cũng lệch với bước tính một chút (khung hình dài 16–17 ms; lúc quay
// chậm 1 bước kéo dài 3–6 khung hình). Nếu vẽ thẳng vị trí của bước cuối thì có khung đứng yên, có khung nhảy 2 bước → giật nhẹ.
// Cách chữa: nhớ vị trí ở bước trước, lúc vẽ thì lấy vị trí nằm giữa 2 bước theo đúng phần thời gian lẻ, vẽ xong trả lại như cũ
// (luật chơi không bị ảnh hưởng). Bị dịch chỗ tức thì (giao bóng, đá phạt…) thì không nội suy.
const NS = {
  on: false, it: 0,
  luu1(p) { p._px = p.x; p._pz = p.z; p._pf = p.face; p._pu = p.vx; p._pw = p.vz; p._pj = p.jumpY; },
  luu() { for (const p of allPlayers) NS.luu1(p); for (const p of benched) NS.luu1(p); NS.luu1(REF); const b = ball; b._px = b.x; b._py = b.y; b._pz = b.z; },
  doi1(p, k) {
    p._cx = p.x; p._cz = p.z; p._cf = p.face; p._cu = p.vx; p._cw = p.vz;
    if (p._px === undefined || Math.abs(p.x - p._px) + Math.abs(p.z - p._pz) > 0.6) return;
    p.x += (p._px - p.x) * k; p.z += (p._pz - p.z) * k; p.vx += (p._pu - p.vx) * k; p.vz += (p._pw - p.vz) * k;
    const d = p._pf - p.face; p.face += Math.atan2(Math.sin(d), Math.cos(d)) * k;
  },
  doi(a) {
    const k = 1 - a, b = ball; NS.on = true; for (const p of allPlayers) NS.doi1(p, k); for (const p of benched) NS.doi1(p, k); NS.doi1(REF, k);
    b._cx = b.x; b._cy = b.y; b._cz = b.z; if (b._px !== undefined && Math.abs(b.x - b._px) + Math.abs(b.y - b._py) + Math.abs(b.z - b._pz) < 1.3) { b.x += (b._px - b.x) * k; b.y += (b._py - b.y) * k; b.z += (b._pz - b.z) * k; }
    NS.it = introT; introT = Math.max(0, introT - STEP * k); visT = gt - STEP * k;
  },
  tra() {
    const b = ball; for (const p of allPlayers) NS.tra1(p); for (const p of benched) NS.tra1(p); NS.tra1(REF); b.x = b._cx; b.y = b._cy; b.z = b._cz; introT = NS.it; visT = null; NS.on = false;
  },
  tra1(p) { p.x = p._cx; p.z = p._cz; p.face = p._cf; p.vx = p._cu; p.vz = p._cw; },
};
let daLuot = false; const luotEl = document.createElement('div'); luotEl.id = 'luot'; document.body.appendChild(luotEl);
function luot() { luotEl.classList.remove('chay'); void luotEl.offsetWidth; luotEl.classList.add('chay'); }
function frame(d) {
  autoGfx(d);
  if (d > 0.1) d = 0.1;
  d = MAU.buoc(d);          // đang xem đá mẫu: chạy kịch bản, quay chậm lúc đang ngắm góc sút
  if (!paused) {
    const q = d * (state === 'goal' && stateT > 2.4 ? 0.3 : 1);          // vừa ghi bàn: cả hình lẫn người cùng chạy chậm
    acc += q; let n = 0;
    while (acc >= STEP && n < 8) { NS.luu(); step(STEP); acc -= STEP; n++; }
    if (acc >= STEP) acc %= STEP;                                    // máy bị khựng lâu: bỏ phần dồn lại, không chạy đuổi
    time += q;
    if (!demo && !pso && settings.replay !== false && state === 'goal' && stateT < 0.3 && !daLuot) { daLuot = true; luot(); }
    if (state === 'replay' && rep && !rep.luot && rep.end - rep.t < 0.12) { rep.luot = true; luot(); }
    if (state === 'play') daLuot = false;
    if (state === 'replay') renderReplay(d, time);
    else { NS.doi(acc / STEP); updateVisuals(q, time); updateCamera(d); updateNameLabel(); NS.tra(); }
  }
  if (paused || state === 'replay') updateNameLabel();
  updateHUD();
}

// Móc gỡ lỗi (dùng khi kiểm thử tự động)
window.__game = {
  get pso() { return pso; }, get REF() { return REF; }, get benched() { return benched; }, get sendOffQ() { return sendOffQ; },
  startShootout, sendOff, returnPlayer, cardFor, commitFoul, pIdx, get canAct() { return canAct(); },
  footProbe(name, N = 48) {
    // (v20) kiểm thử: đặt tư thế clip lên nhân vật số 2 đội nhà ở N pha đều nhau, trả độ cao (m, so với gốc nhân vật)
    // và vị trí trước–sau của 2 bàn chân; trả lại tư thế cũ ở khung hình kế tiếp (updateKid dựng lại)
    if (!MOCAP || !MOCAP[name]) return null;
    const k = teams[0].players[1].kid, P = newPose(), out = [], v = new THREE.Vector3(), r = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      poseClear(P); poseAdd(P, name, i / N, 1); poseFinish(P); poseApply(k, P); k.root.updateMatrixWorld(true);
      k.root.getWorldPosition(r);
      const L = k.bones[17].getWorldPosition(v.clone()), R = k.bones[21].getWorldPosition(v.clone());
      const lL = k.root.worldToLocal(L.clone()), lR = k.root.worldToLocal(R.clone());     // hệ nhân vật, chưa nhân tỉ lệ
      out.push([+(L.y - r.y).toFixed(4), +(R.y - r.y).toFixed(4), +lL.x.toFixed(4), +lL.z.toFixed(4), +lR.x.toFixed(4), +lR.z.toFixed(4)]);
    }
    return out;
  },
  get MX_DIR_PH() { return MX_DIR_PH; },
  get MXD() { return MXD; },
  get joyActive() { return !!input.joy; },
  get intro() { return { t: introT, focus: luFocus, order: luOrder.map((p) => `${p.team}:${p.num}`), len: INTRO_LEN, tFly: T_FLY, pan: LU_PAN, xs: luXs.slice() }; },
  updateCamera, trickDown, trickPick, trickThreat, trickWindow, rebuildPlayerKid, makeKid, get info() { return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures }; }, get state() { return state; }, teams, ball, allPlayers, get controlled() { return controlled; }, get clock() { return clock; }, get half() { return half; }, step, startMatch, goMenu, kickoff, settings, lobDown: (hold) => { lobDown(); if (!hold) lobUp(); }, throughDown: (hold) => { throughDown(); if (!hold) throughUp(); }, lobUp, throughUp, get setp() { return setp; }, get pending() { return pending; }, get penDive() { return penDive; }, get mode() { return lastMode; }, matchStats, commitFoul, setAim, incomingBall, armedKind, humanSetKick, inPenArea, penPending, spHold, testSetPiece: (type, x, z, team) => { pending = { type, x, z, team }; beginSetPiece(); }, updateHUD, updateVisuals, get arrowVisible() { return spArrow.visible; }, setClock: (v) => { clock = v; }, get aimRingVisible() { return aimRing.visible; }, camera, renderer, scene, sun, shadowProxyVerts, setGfx, autoGfx, get gfx() { return gfxName; }, get rep() { return rep; }, endReplay, REC, get gt() { return gt; }, setPaused: (v) => { paused = v; }, sky: (o) => { Object.assign(SUN, o.sun || {}); Object.assign(SKY, o); buildSky(); placeSun(); }, shootDown, shootUp, passDown: (hold) => { passDown(); if (!hold) passUp(); }, passUp, slideDown, input, setControlled, giveBall,
  F7, MODE, TEAM_N, FORMS, STYLES, PEN_SPOT, WALL_D, setFormation, setHomeTactic, pickAwayTactic, refreshTacticUI, formationPos, kickoffSpot, lineupRow,
  startThrowIn, isThrowIn, throwInTick, startIntro, warpX, warpZ, get ballVisOff() { return ballVisOff; }, switchMode, tacticText,
  humanThrough, throughPlan, humanPass, pickByDir, updateNets, nets: sceneryAnim.nets, netSoft,
  gkRelease, gkThrowTick, gkHandsCtl, gkCanPunt, gkCanDrop, gkHoldStart, autoSwitch, humanLob, crossZone, crossSpots, crossPick, crossTo, crossRuns,
  gkClaimPoint, crossDefense, get crossRing() { return crossRing; }, GK_HOLD_T,
  kcUpdate, get kc() { return kc; }, get kcW() { return kcW; }, KC_RANGE, spKeep, spKeepDist, KI_D, CK_D, THROW_IN, NET_K, NET_C, NET_V };

/* =====================================================================
   CẦU NỐI SANG GODOT (v30)
   Mỗi khung hình Godot gọi BD.tick(dt): chạy luật chơi, rồi gói toàn bộ trạng thái cần vẽ vào 1 mảng số thực:
     [0..127]            đầu gói: máy quay, bóng, vòng dưới chân, mũi tên, thẻ phạt, mức đồ họa...
     [HEAD..]            bảng nhân vật: mỗi người 1 hàng CW ô × 4 số (23 khớp × 3 hàng ma trận + 5 ô thông số) = ảnh RGBA32F
     tiếp theo           lưới 2 khung thành (độ phồng từng mắt), vệt bóng, pháo giấy
   Vì sao gói 1 lần: mỗi lượt gọi qua lại giữa JavaScript và Godot tốn ~10 µs; gói 1 mảng thì cả khung hình chỉ 1 lượt gọi.
   ===================================================================== */
const CO = window.SAN_CO || [1];
const NAMES = (() => {
  const W = 512, H = 80, R = 16, c = document.createElement('canvas'); c.width = W; c.height = H * R; const x = c.getContext('2d', { willReadFrequently: true });
  return { W, H, R, draw() {
    x.filter = 'none'; x.fillStyle = '#000'; x.fillRect(0, 0, W, H * R); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    [...teams[0].players, ...benched.filter((q) => q.team === 0)].concat([...teams[1].players, ...benched.filter((q) => q.team === 1)]).forEach((p) => {
      const i = p.t.idx * 7 + p.idx, t = String(p.name || '').toUpperCase(); let s = 56; x.font = `800 ${s}px So, "Arial Narrow", sans-serif`; const w = x.measureText(t).width; const k = Math.min(1, (W - 28) / Math.max(w, 1)); x.save(); x.translate(W / 2, i * H + 63); x.scale(k, 1); x.fillText(t, 0, 0); x.restore();
    });
    // hàng 14: bảng tỉ số điện tử trên khán đài sân vận động
    { const t = `${teams[0].name}   ${teams[0].score} – ${teams[1].score}   ${teams[1].name}`.toUpperCase(); x.font = '800 60px So, "Arial Narrow", sans-serif'; const w = x.measureText(t).width, k = Math.min(1, (W - 12) / Math.max(w, 1)); x.save(); x.translate(W / 2, 14 * H + 61); x.scale(k, 1); x.fillText(t, 0, 0); x.restore(); }
    const d = x.getImageData(0, 0, W, H * R).data, o = new Uint8Array(W * H * R); for (let i = 0; i < o.length; i++) o[i] = d[i * 4]; return o;
  } };
})();
const BD = (() => {
  const HEAD = 128, CW = 74, NB = 23, MAXC = 64;           // CW: 69 ô xương + 5 ô thông số
  const nets = []; for (const s of [-1, 1]) for (const P of sceneryAnim.nets[s].parts) nets.push(P);
  const NETN = nets.reduce((a, P) => a + P.u.length, 0), TR = TRAIL_N * 8, CF = CONF_N * 12;
  const total = HEAD + CW * 4 * MAXC + NETN + TR + CF, F = new Float32Array(total), U8 = new Uint8Array(F.buffer);
  const oC = HEAD, oN = oC + CW * 4 * MAXC, oT = oN + NETN, oF = oT + TR;
  const A = new Float32Array(NB * 12), PAR = CHARS.parent, tmp = new Float32Array(12);
  // ma trận 3×4 (hàng) của 1 khớp từ vị trí + quaternion
  function compose(o, p, q) {
    const x = q.x, y = q.y, z = q.z, w = q.w, x2 = x + x, y2 = y + y, z2 = z + z, xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2, wx = w * x2, wy = w * y2, wz = w * z2;
    o[0] = 1 - yy - zz; o[1] = xy - wz; o[2] = xz + wy; o[3] = p.x; o[4] = xy + wz; o[5] = 1 - xx - zz; o[6] = yz - wx; o[7] = p.y; o[8] = xz - wy; o[9] = yz + wx; o[10] = 1 - xx - yy; o[11] = p.z;
  }
  function mul(o, oi, a, ai, b, bi) {
    for (let r = 0; r < 3; r++) {
      const a0 = a[ai + r * 4], a1 = a[ai + r * 4 + 1], a2 = a[ai + r * 4 + 2], a3 = a[ai + r * 4 + 3];
      o[oi + r * 4] = a0 * b[bi] + a1 * b[bi + 4] + a2 * b[bi + 8]; o[oi + r * 4 + 1] = a0 * b[bi + 1] + a1 * b[bi + 5] + a2 * b[bi + 9];
      o[oi + r * 4 + 2] = a0 * b[bi + 2] + a1 * b[bi + 6] + a2 * b[bi + 10]; o[oi + r * 4 + 3] = a0 * b[bi + 3] + a1 * b[bi + 7] + a2 * b[bi + 11] + a3;
    }
  }
  const invOf = new Map();
  for (const k in CHARS.kids) invOf.set(k, Float32Array.from(CHARS.kids[k].inv.flat()));
  // xếp 1 nhân vật vào hàng r: 23 ma trận bọc lưới (mét, hệ gốc của nhân vật) + vị trí, hướng, nét mặt, vận tốc
  function putChar(r, k, vis, mo) {
    const o = oC + r * CW * 4, I = invOf.get(k.ch) || invOf.get(CHARS.def), b = k.bones, u = KID_S;
    for (let i = 0; i < NB; i++) {
      compose(tmp, b[i].position, b[i].quaternion); tmp[3] *= u; tmp[7] *= u; tmp[11] *= u;
      if (i === 0) A.set(tmp, 0); else mul(A, i * 12, A, PAR[i] * 12, tmp, 0);
      mul(F, o + i * 12, A, i * 12, I, i * 12);
    }
    const q = o + 276, R = k.root;
    F[q] = R.position.x; F[q + 1] = R.position.y; F[q + 2] = R.position.z; F[q + 3] = R.rotation.y;
    F[q + 4] = R.scale.x / u; F[q + 5] = R.scale.y / u; F[q + 6] = R.scale.z / u; F[q + 7] = vis ? 1 : 0;
    F[q + 8] = mo.s; F[q + 9] = mo.o; F[q + 10] = mo.b; F[q + 11] = mo.w || 0;
    F[q + 12] = mo.vx || 0; F[q + 13] = mo.vz || 0; F[q + 14] = mo.ph || 0; F[q + 15] = mo.id || 0;
  }
  // NÉT MẶT: chớp mắt ngẫu nhiên 2–5 giây 1 lần; cười khi ăn mừng / được giới thiệu; há miệng thở khi chạy nhanh, hò reo khi ghi bàn
  function mood(p, dt, now) {
    const m = p.mo || (p.mo = { s: 0, o: 0, b: 0, nb: now + 1 + Math.random() * 4, w: 0 });
    const sp = Math.hypot(p.vx || 0, p.vz || 0), cel = p.celebrate || (p.gest && state === 'intro');
    const s = p.celebrate ? 0.95 : cel ? 0.75 : p.luLook ? 0.6 : 0.28;                                  // cười mím; cười to thì hở răng một chút
    const o = p.celebrate ? 0.55 + 0.35 * Math.sin(now * 9 + (p.phase0 || 0)) : Math.max(clamp((sp - 3) / 4, 0, 1) * 0.30, cel ? 0.20 : 0);
    const k = Math.min(1, dt * 7); m.s += (s - m.s) * k; m.o += (o - m.o) * k;
    if (now > m.nb + 0.16) m.nb = now + 1.6 + Math.random() * 3.6;
    m.b = now > m.nb ? Math.sin(clamp((now - m.nb) / 0.16, 0, 1) * Math.PI) : 0;
    const c = Math.cos(p.vf || p.face || 0), sn = Math.sin(p.vf || p.face || 0); m.vx = (p.vx || 0) * c - (p.vz || 0) * sn; m.vz = (p.vx || 0) * sn + (p.vz || 0) * c; m.ph = p.gait || 0;
    return m;
  }
  const col = (o, c) => { F[o] = c.r; F[o + 1] = c.g; F[o + 2] = c.b; };
  let T = 0, want = 0, luot = 0, tiSoCu = -1;                                          // want: mã sân cần dựng = số sân × 2 + (1 nếu buổi tối)
  function pack(dt) {
    T += dt; const c = camera; F[0] = 30; F[1] = bacDoHoa(); F[2] = c.position.x; F[3] = c.position.y; F[4] = c.position.z; F[5] = c.quaternion.x; F[6] = c.quaternion.y; F[7] = c.quaternion.z; F[8] = c.quaternion.w; F[9] = c.fov;
    const b = ball.mesh; F[10] = b.position.x; F[11] = b.position.y; F[12] = b.position.z; F[13] = b.quaternion.x; F[14] = b.quaternion.y; F[15] = b.quaternion.z; F[16] = b.quaternion.w; F[17] = 1; F[18] = T; F[19] = paused ? 1 : 0;
    F[20] = ring.position.x; F[21] = ring.position.z; F[22] = ring.visible ? 1 : 0; col(23, ring.material.color);
    F[26] = arrow.position.x; F[27] = arrow.position.y; F[28] = arrow.position.z; F[29] = arrow.visible ? 1 : 0;
    F[30] = aimRing.position.x; F[31] = aimRing.position.y; F[32] = aimRing.position.z; F[33] = aimRing.visible ? aimRing.scale.x : 0;
    F[34] = aimLine.position.x; F[35] = aimLine.position.z; F[36] = aimLine.visible ? aimLine.scale.x : 0; F[37] = aimLine.rotation.z;
    const sa = spArrow.userData; F[38] = spArrow.position.x; F[39] = spArrow.position.z; F[40] = spArrow.rotation.z; F[41] = spArrow.visible ? sa.head.position.x : 0;
    F[42] = spTarget.position.x; F[43] = spTarget.position.z; F[44] = spTarget.visible ? spTarget.scale.x : 0; col(45, spTarget.material.color);
    F[48] = landRing.position.x; F[49] = landRing.position.z; F[50] = landRing.visible ? landRing.scale.x : 0;
    F[51] = crossRing.position.x; F[52] = crossRing.position.z; F[53] = crossRing.visible ? crossRing.scale.x : 0;
    F[54] = kitVer; F[59] = want; F[56] = demo ? 1 : 0; F[57] = crowdJump; F[58] = state === 'intro' ? 1 : state === 'replay' ? 2 : state === 'goal' ? 3 : 0;
    let n = 0; const now = visT ?? gt;
    for (const t of teams) for (const p of roster[t.idx]) { const k = p.kid; putChar(n++, k, true, mood(p, dt, T)); }
    REF.vf = REF.face; REF.phase0 = 0; putChar(n++, REF.k, REF.k.root.visible, mood(REF, dt, T));
    // thẻ phạt: gắn theo bàn tay phải của trọng tài
    F[55] = REF.mesh.visible ? (REF.card === 'red' ? 2 : 1) : 0;
    if (F[55]) { REF.k.root.updateMatrixWorld(true); const e = REF.mesh.matrixWorld.elements; for (let i = 0; i < 12; i++) F[60 + i] = e[[0, 4, 8, 12, 1, 5, 9, 13, 2, 6, 10, 14][i]]; }
    F[72] = n;
    // bạn đứng xem sát sân: đứng xa máy quay nên mỗi khung hình chỉ tính lại một nửa (30 lần/giây), mắt không nhận ra; sân vận động thì ẩn
    // hẳn (đã có khán giả trên khán đài)
    const svd = (want >> 1) === 4; luot++;
    for (let i = 0; i < spectators.length; i++, n++) { if (svd) { F[oC + n * CW * 4 + 276] = 9999; F[oC + n * CW * 4 + 277] = -60; continue; } const s = spectators[i]; if (((i + luot) & 1) && luot > 3 && !window.__xemDu) continue; s.vx = s.vz = 0; s.celebrate = crowdJump > 0; s.vf = s.k.root.rotation.y; s.phase0 = s.ph; putChar(n, s.k, true, mood(s, window.__xemDu ? dt : dt * 2, T)); }
    F[73] = n; F[74] = NETN; F[75] = TRAIL_N; F[76] = CONF_N; F[77] = F7 ? 1 : 0;
    let o = oN, act = 0; for (const P of nets) { if (P.active) act = 1; F.set(P.u, o); o += P.u.length; } F[78] = act;
    o = oT; for (const t of trail) { const v = t.life > 0; F[o] = t.m.position.x; F[o + 1] = t.m.position.y; F[o + 2] = t.m.position.z; F[o + 3] = v ? t.m.scale.x : 0; col(o + 4, t.m.material.color); F[o + 7] = Math.max(0, t.life); o += 8; }
    o = oF; for (const q of confetti) { const m = q.m, v = q.life > 0 ? 1 : 0; compose(tmp, m.position, m.quaternion); for (let i = 0; i < 12; i++) F[o + i] = (i % 4 === 3 ? 1 : v) * tmp[i]; o += 12; }
    return U8;
  }
  const roster = teams.map((t) => t.players.slice());         // danh sách gốc: người bị thẻ đỏ tạm rời đội vẫn được vẽ
  const hex = (h) => h;
  return {
    F, U8, HEAD, CW, MAXC, oC, oN, oT, oF,
    // bố cục: Godot đọc 1 lần lúc khởi động
    layout() { return JSON.stringify({ HEAD, CW, MAXC, oC, oN, oT, oF, total, F7, HL, HW, GOAL_HW, GOAL_H, GOAL_D, PEN_SPOT, PEN_DEPTH, PEN_HALF, FX, FZ, nets: nets.map((P) => [P.nx, P.ny]), conf: confetti.map((c) => '#' + c.m.material.color.getHexString()),
      chars: [...roster[0], ...roster[1]].map((p) => p.kid.ch).concat([REF.k.ch]), gk: [...roster[0], ...roster[1]].map((p) => !!p.isGK).concat([false]), crowd: spectators.map((s) => s.k.ch), bac: spectators.filter((s) => s.y0 > 0).length,
      co: spectators.map((s, i) => [i, s.co, ...s.k.C.rest[14], ...s.k.C.rest[13]]).filter((a) => a[1]).map((a) => [a[0], ...a.slice(2)]) }); },      // co: bạn cầm cờ: [thứ tự, bàn tay phải x y z, khuỷu x y z ở tư thế gốc]
    kits() { return JSON.stringify([...roster[0], ...roster[1]].map((p) => ({ n: p.name, row: p.t.idx * 7 + p.idx, ch: p.kid.ch, num: p.num, c: p.kid.palette, gk: !!p.isGK, t: p.team })).concat([{ n: '', num: '', c: REF.k.palette, gk: false, t: 2 }])); },
    tick(dt) { frame(dt); if (luot % 30 === 0) Sound.canh && Sound.canh(BD.venue, BD.gio); const q = teams[0].score * 100 + teams[1].score; if (q !== tiSoCu) { tiSoCu = q; if ((want >> 1) === 4) kitVer++; } return pack(paused ? 0 : dt); },
    pack, get venue() { return CO.includes(settings.venue) ? settings.venue : CO[0]; }, get gio() { return settings.gio === 'dem' ? 'dem' : 'ngay'; }, get want() { return want; }, set want(v) { want = v; }, note(t) { showNote(esc(t), 6); },
    // tên in lưng áo: vẽ bằng phông chữ của trang rồi gửi sang Godot (tên con tự đặt vẫn in được); nền đen chữ trắng, viền mờ để phóng to vẫn mịn
    names() { return NAMES.draw(); }, NW: NAMES.W, NH: NAMES.H, NR: NAMES.R,
  };
})();
window.BD = BD;
// ĐO NHỊP KHUNG HÌNH: thêm chữ fps vào sau dấu # của địa chỉ trang (…/#fps) thì góc dưới bên trái hiện số hình/giây, khung hình lâu nhất, bậc đồ hoạ
if (/fps/.test(location.hash)) {
  const o = document.createElement('div'); o.style.cssText = 'position:fixed;left:8px;bottom:6px;z-index:99;font:600 14px/1.3 monospace;color:#fff;background:rgba(0,0,0,.55);padding:3px 8px;border-radius:6px;pointer-events:none'; document.body.appendChild(o);
  let t0 = performance.now(), truoc = t0, n = 0, lau = 0; const f = () => { const t = performance.now(); n++; lau = Math.max(lau, t - truoc); truoc = t; if (t - t0 >= 1000) { o.textContent = `${(n * 1000 / (t - t0)).toFixed(0)} hình/giây · lâu nhất ${lau.toFixed(0)} ms · bậc ${bacDoHoa()} · ${innerWidth}×${innerHeight}×${devicePixelRatio}`; t0 = t; n = 0; lau = 0; } requestAnimationFrame(f); }; f();
}

/* ---------- GIAO DIỆN MỚI: 3 thẻ của màn hình chính, chọn khung cảnh, chọn giờ đá ---------- */
{
  const tabs = $('theMenu'); if (tabs) for (const b of tabs.children) b.onclick = () => { for (const q of tabs.children) { q.classList.toggle('chon', q === b); $('to-' + q.dataset.t).classList.toggle('an', q !== b); } };
  const CANH = [[1, 'Sân trường giữa phố Hà Nội'], [2, 'Sân cỏ nhân tạo trong phố'], [3, 'Sân làng quê Bắc Bộ'], [4, 'Sân vận động lớn']], el = $('chonCanh'), gio = $('chonGio');
  const ve = () => { if (el) [...el.children].forEach((b, i) => { const v = CANH[i][0]; b.classList.toggle('chon', v === BD.venue); if (CO.includes(v)) b.style.backgroundImage = `url(anh/san${v}_${BD.gio}.jpg)`; }); if (gio) for (const b of gio.children) b.classList.toggle('chon', b.dataset.v === BD.gio); };
  const doi = () => { saveSettings(); ve(); if (BD.moSan) BD.moSan(BD.venue, BD.gio); };
  if (el) for (const [v, ten] of CANH) { const b = document.createElement('button'), co = CO.includes(v); b.innerHTML = `<span>${ten}</span>${co ? '' : '<i>Đang làm</i>'}`; b.disabled = !co; b.onclick = () => { if (settings.venue !== v) { settings.venue = v; doi(); } }; el.appendChild(b); }
  if (gio) for (const b of gio.children) b.onclick = () => { if (settings.gio !== b.dataset.v) { settings.gio = b.dataset.v; doi(); } };
  ve(); if (document.fonts && document.fonts.load) document.fonts.load('800 56px So').then(() => { kitVer++; }).catch(() => {});
}


/* =====================================================================
   ĐÁ MẪU: trò chơi tự đá theo kịch bản để con xem trước cách chơi
   Ngón tay ảo chạm đúng vào cần tròn và các nút trên màn hình, phụ đề nói từng bước; luật chơi, cầu thủ, bóng chạy thật
   (không phải phim quay sẵn) nên máy nào cũng xem được, không phải tải thêm.
   Vì sao gửi sự kiện chạm thật thay vì gọi thẳng hàm sút: để nút sáng lên, thanh lực chạy đúng như khi con tự bấm.
   ===================================================================== */
const MAU = (() => {
  let on = false, canh = 0, t = 0, moc = 0, luu = null, sauKhi = null, vongLap = 0, giu = null, cho = false;
  const st = document.createElement('style');
  st.textContent = `#mauLop{position:fixed;inset:0;z-index:60;touch-action:none}#mauLop.an{display:none}
#mauChu{position:absolute;left:50%;top:max(74px,11%);transform:translateX(-50%);background:linear-gradient(#c8161d,#9e1016);border:3px solid #f7c948;border-radius:16px;padding:8px 24px 10px;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.35);text-align:center;max-width:min(92vw,900px);transition:opacity .2s;pointer-events:none}
#mauChu b{display:block;font:400 clamp(21px,3.4vmin,34px) 'Hiệu',sans-serif;color:#ffe45e;letter-spacing:.04em;line-height:1.3}#mauChu span{font:600 clamp(15px,2.5vmin,23px)/1.4 'BeVN',sans-serif}
.mauTay{position:absolute;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:radial-gradient(rgba(255,255,255,.80),rgba(255,255,255,.30) 62%,rgba(255,255,255,0) 72%);border:3px solid rgba(255,255,255,.95);opacity:0;pointer-events:none;box-shadow:0 0 18px rgba(0,0,0,.35)}
#mauBo{position:absolute;right:14px;top:62px;font:600 17px 'BeVN',sans-serif;color:#fff;background:rgba(30,14,14,.82);border:2px solid #f7c948;border-radius:12px;padding:9px 16px}
#mauHet{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:rgba(20,6,6,.45)}#mauHet.an{display:none}body.mauAn #thongBao,body.mauXong #nhanTen,body.mauXong #dieuKhien,body.mauXong #huongDa,body.mauXong #hud,body.xemMau #nhacNho,body.xemMau #nutDung,body.xemMau #nutToanMan,body.xemMau #nutLoa{display:none!important}#mauHet h2{margin:0;font:400 clamp(34px,8vmin,74px) 'Hiệu',sans-serif;color:#ffe45e;text-shadow:0 4px 0 #7d0d10}#mauHet .hangNut{display:flex;gap:14px}#mauHet button{width:auto;padding:13px 26px}`;
  document.head.appendChild(st);
  const lop = document.createElement('div'); lop.id = 'mauLop'; lop.className = 'an';
  lop.innerHTML = `<div id="mauChu"><b></b><span></span></div><div class="mauTay"></div><div class="mauTay"></div><button id="mauBo">Bỏ qua ▸▸</button><div id="mauHet" class="an"><h2>ĐẾN LƯỢT CON!</h2><div class="hangNut"><button class="nutLon vang" id="mauLai">XEM LẠI</button><button class="nutLon" id="mauVao">VÀO SÂN!</button><button class="nutLon xanh" id="mauThoat">MÀN HÌNH CHÍNH</button></div></div>`;
  document.body.appendChild(lop);
  const chuEl = $('mauChu'), tayEl = lop.querySelectorAll('.mauTay');
  const PE = (el, k, id, x, y) => { try { el.dispatchEvent(new PointerEvent(k, { pointerId: id, clientX: x, clientY: y, bubbles: true, cancelable: true, pointerType: 'touch' })); } catch (e) { /* bỏ qua */ } };
  const tay = (i, x, y, o) => { const e = tayEl[i]; e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.opacity = o ? 1 : 0; };
  const goc = () => [Math.max(96, innerWidth * 0.17), innerHeight - Math.max(110, innerHeight * 0.24)];
  let dangCan = null, nut = null;
  function can(dx, dz) {                                     // kéo cần tròn; can(null) = nhấc ngón
    const z = $('vungCan');
    if (dx === null) { if (dangCan) { PE(z, 'pointerup', 901, dangCan[0], dangCan[1]); dangCan = null; } tay(0, 0, 0, 0); return; }
    if (!dangCan) { dangCan = goc(); PE(z, 'pointerdown', 901, dangCan[0], dangCan[1]); }
    const x = dangCan[0] + dx * 56, y = dangCan[1] + dz * 56; PE(z, 'pointermove', 901, x, y); tay(0, x, y, 1);
  }
  function nhan(id) { tha(); const e = $(id), r = e.getBoundingClientRect(); nut = id; PE(e, 'pointerdown', 902, r.x + r.width / 2, r.y + r.height / 2); tay(1, r.x + r.width / 2, r.y + r.height / 2, 1); }
  function tha() { if (nut) { PE($(nut), 'pointerup', 902, 0, 0); nut = null; } tay(1, 0, 0, 0); }
  const chu = (a, b) => { chuEl.style.opacity = a ? 1 : 0; if (a) { chuEl.children[0].textContent = a; chuEl.children[1].textContent = b; } };
  // dàn cảnh: đặt từng bạn vào chỗ, giao bóng; bạn đối phương chỉ đi lại quanh chỗ của mình (bán kính 1,5 m) cho dễ theo dõi
  function dat(o) {
    can(null); tha(); let n = 0; while (state !== 'play' && n++ < 1600) { if (state === 'replay') endReplay(); step(1 / 60); }
    const S = (p, v) => { p.x = v[0]; p.z = v[1]; p.face = v[2] === undefined ? (p.team ? -Math.PI / 2 : Math.PI / 2) : v[2]; p.vx = p.vz = p.dvx = p.dvz = 0; p.fallen = p.lunge = p.dive = p.down = 0; p.celebrate = false; p.trick = null; };
    const A = teams[0].players, B = teams[1].players, k = F7 ? 1.25 : 1; A.forEach((p, i) => S(p, o.nha[i] || [-14 * k, (i - 5.5) * 7])); B.forEach((p, i) => { const v = o.ban[i] || [15 * k, (i - 5.5) * 8]; S(p, v); p.spd = i ? 0.35 : 0.8; p.mauO = i ? v : null; });
    teams[1].ai = Object.assign({}, teams[1].ai, { gkSave: 0 });          // cảnh mẫu: thủ môn đội bạn vẫn bay người nhưng không cản được, để con thấy bàn thắng
    const c = A[o.bong]; giveBall(c); setControlled(c); ball.x = c.x + Math.sin(c.face) * 0.4; ball.z = c.z + Math.cos(c.face) * 0.4; ball.y = BALL_R; camera.position.x = c.x * 0.7; camLook.x = c.x * 0.7;
  }
  const huong = (a, b) => { const g = Math.atan2(b.z - a.z, b.x - a.x); return [Math.cos(g) * 0.95, Math.sin(g) * 0.95]; };
  const DU = 4, VI = 2, D = HL - 18;                         // sân 7 dài hơn: các cảnh sút dời về phía khung thành
  // mỗi cảnh: dai (giây), truoc: dàn cảnh, viec: [thời điểm, việc làm 1 lần], deu(t): việc làm liên tục, nhanh(t): tốc độ thời gian (quay chậm khi đang ngắm)
  const CANH = [
    { dai: 4.3, truoc: () => dat({ nha: [[-17 - D, 0], [-15, -4], [4, -6], [-5, -7], [-12, 3]], ban: [[17 + D, 0], [12, 5], [13, -5], [11, 0], [14, 2]], bong: DU }), viec: [[0, () => chu('1. DẪN BÓNG', 'Kéo cần tròn bên trái: kéo về hướng nào, cầu thủ dẫn bóng về hướng đó')]], deu: (s) => { if (s > 0.6) { const a = Math.sin((s - 0.6) * 1.8) * 0.95; can(Math.cos(a), -Math.sin(a)); } } },
    { dai: 2.9, truoc: () => dat({ nha: [[-17 - D, 0], [-15, 3], [6, -6], [-2, 7], [-13, -2]], ban: [[17 + D, 0], [11, 6], [13, -5], [-5, -6.2], [14, 2]], bong: DU }), viec: [[0, () => chu('2. CHẠY NHANH', 'Vừa kéo cần vừa giữ nút NHANH để tăng tốc, vượt qua đối phương')], [0.5, () => nhan('nutTangToc')], [2.8, tha]], deu: (s) => { if (s > 0.12) can(0.97, s < 1 ? 0.26 : -0.10); } },
    { dai: 3.7, truoc: () => dat({ nha: [[-17 - D, 0], [-14, 0], [5, -3], [-4, -6], [-6, 4]], ban: [[17 + D, 0], [-2, 8.5], [13, 6], [2, 7], [14.5, -6]], bong: DU }), viec: [[0, () => chu('3. CHUYỀN BÓNG', 'Kéo cần về phía bạn mình rồi bấm CHUYỀN. Giữ lâu hơn thì bóng đi mạnh hơn')], [1.4, () => nhan('nutChuyen')], [1.8, tha], [2.1, () => can(null)]], deu: (s) => { const A = teams[0].players; if (s > 0.2 && s < 2.1) can(...huong(A[DU], A[VI])); else if (s > 3) can(0.8, 0.1); } },
    { dai: 6.2, truoc: () => dat({ nha: [[-17 - D, 0], [-12, 0], [5 + D, -6], [-3 + D, -4], [D, 2.6]], ban: [[17.2 + D, 0.9], [2 + D, 8], [9 + D, -8], [-4 + D, 6], [12 + D, -8]], bong: DU }), viec: [[0, () => chu('4. SÚT BÓNG', 'Dẫn bóng tới gần khung thành')], [1.6, () => chu('4. SÚT BÓNG', 'Giữ nút SÚT để lấy lực: thanh lực càng dài, bóng đi càng mạnh')], [1.75, () => nhan('nutSut')], [3.5, () => chu('4. SÚT BÓNG', 'Kéo cần lên hoặc xuống để chọn góc, rồi thả nút SÚT')], [5.0, () => { tha(); can(null); }], [5.9, () => chu(null)]],
      deu: (s) => { if (s > 0.15 && s < 3.5) can(0.97, -0.04); else if (s >= 3.5 && s < 5) can(0.62, -0.52); }, nhanh: (s) => (s >= 1.75 && s < 5 ? 0.16 : s >= 5 && s < 6 ? 0.7 : 1) },
    { dai: 12, truoc: () => { }, viec: [[0, () => chu(null)]], deu: () => { }, xong: (s) => (s > 1.2 && state !== 'goal' && state !== 'replay' && state !== 'play') || (s > 3 && state === 'play') },          // xem ăn mừng và phát lại
    { dai: 8, truoc: () => { can(null); tha(); goMenu(); startShootout(); teams[1].ai = Object.assign({}, teams[1].ai, { gkSave: 0 }); let n = 0; while (state !== 'play' && n++ < 1400) step(1 / 60); for (n = 0; n < 50; n++) step(1 / 60); }, viec: [[0, () => chu('5. ĐÁ PHẠT ĐỀN, LUÂN LƯU', 'Kéo cần để ngắm góc, giữ nút SÚT lấy lực rồi thả tay')], [1.4, () => can(0, 0)], [1.6, () => nhan('nutSut')], [2.28, () => { tha(); can(null); }], [3.4, () => chu(null)]], deu: (s) => { if (s > 0.3 && s < 1.4) can(-0.8, 0); }, xong: (s) => s > 5.4 || (s > 3 && state !== 'goal' && state !== 'play') },
  ];
  function vao(i) { canh = i; t = 0; moc = 0; document.body.classList.toggle('mauAn', i < 4); document.body.classList.remove('mauXong'); CANH[i].truoc(); }
  function bat(sau) {
    if (on) return; Sound.init(); on = window.__mauOn = true; sauKhi = sau || null; luu = { intro: settings.intro, hints: settings.hints, replay: settings.replay, level: settings.level }; settings.intro = false; settings.hints = false; settings.replay = true; settings.level = 'easy';
    document.body.classList.add('xemMau'); lop.classList.remove('an'); $('mauHet').classList.add('an'); $('mauBo').classList.remove('an'); $('huongDan').classList.add('an'); startMatch(); vao(0);
  }
  function tat(veMenu = true) {
    if (!on) return; can(null); tha(); on = cho = window.__mauOn = false; paused = false; Object.assign(settings, luu); for (const p of teams[1].players) p.mauO = null; document.body.classList.remove('xemMau', 'mauAn', 'mauXong'); lop.classList.add('an'); settings.seenGuide = true; saveSettings(); goMenu();
  }
  function hetMau() { can(null); tha(); chu(null); cho = true; document.body.classList.add('mauAn', 'mauXong'); $('mauHet').classList.remove('an'); $('mauBo').classList.add('an'); }
  $('mauBo').onclick = () => tat(); $('mauThoat').onclick = () => { cho = false; tat(); }; $('mauLai').onclick = () => { cho = false; $('mauHet').classList.add('an'); $('mauBo').classList.remove('an'); goMenu(); startMatch(); vao(0); }; $('mauVao').onclick = () => { cho = false; tat(); startMatch(); };
  // gọi mỗi khung hình trước khi chạy luật chơi: trả về bước thời gian (quay chậm lúc đang ngắm góc)
  function buoc(dt) {
    if (!on) return dt; if (cho) return dt; const c = CANH[canh]; t += dt; while (c.viec && moc < c.viec.length && t >= c.viec[moc][0]) c.viec[moc++][1](); c.deu(t);
    for (const p of teams[1].players) if (p.mauO && state === 'play') { const dx = p.x - p.mauO[0], dz = p.z - p.mauO[1], d = Math.hypot(dx, dz); if (d > 1.5) { p.x = p.mauO[0] + dx / d * 1.5; p.z = p.mauO[1] + dz / d * 1.5; } }
    if (t >= c.dai || (c.xong && c.xong(t))) { if (canh + 1 < CANH.length) vao(canh + 1); else hetMau(); } return dt * (c.nhanh ? c.nhanh(t) : 1);
  }
  window.__mau = () => (on ? canh : -1); return { bat, tat, buoc, get on() { return on; }, get canh() { return canh; } };
})();
