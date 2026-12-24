/*
 * Vault Orrery — bundled by esbuild. Do not edit main.js directly.
 * Engine source: vault-orrery-v2.html  ->  scripts/build-engine.mjs
 */

var $f=Object.defineProperty;var U2=Object.getOwnPropertyDescriptor;var z2=Object.getOwnPropertyNames;var G2=Object.prototype.hasOwnProperty;var V2=(r,e)=>{for(var t in e)$f(r,t,{get:e[t],enumerable:!0})},H2=(r,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of z2(e))!G2.call(r,o)&&o!==t&&$f(r,o,{get:()=>e[o],enumerable:!(i=U2(e,o))||i.enumerable});return r};var W2=r=>H2($f({},"__esModule",{value:!0}),r);var VA={};V2(VA,{__test:()=>UA,default:()=>gu});module.exports=W2(VA);var Pi=require("obsidian");var Bo=require("obsidian");var Sa=require("obsidian");var $n=[];for(let r=0;r<256;r++)$n[r]=(r<16?"0":"")+r.toString(16);var gh=Math.PI/180,ep=180/Math.PI;function qi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[r&255]+$n[r>>8&255]+$n[r>>16&255]+$n[r>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toUpperCase()}function Li(r,e,t){return Math.max(e,Math.min(t,r))}function Ug(r,e){return(r%e+e)%e}function vh(r,e,t){return(1-t)*r+t*e}function tp(r){return(r&r-1)===0&&r!==0}function zg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Gg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}var Ri=class{constructor(e=0,t=0,i=0,o=1){this._x=e,this._y=t,this._z=i,this._w=o}static slerp(e,t,i,o){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),i.slerpQuaternions(e,t,o)}static slerpFlat(e,t,i,o,s,d,f){let v=i[o+0],g=i[o+1],S=i[o+2],M=i[o+3],_=s[d+0],p=s[d+1],C=s[d+2],R=s[d+3];if(f===0){e[t+0]=v,e[t+1]=g,e[t+2]=S,e[t+3]=M;return}if(f===1){e[t+0]=_,e[t+1]=p,e[t+2]=C,e[t+3]=R;return}if(M!==R||v!==_||g!==p||S!==C){let F=1-f,E=v*_+g*p+S*C+M*R,x=E>=0?1:-1,H=1-E*E;if(H>Number.EPSILON){let q=Math.sqrt(H),k=Math.atan2(q,E*x);F=Math.sin(F*k)/q,f=Math.sin(f*k)/q}let Y=f*x;if(v=v*F+_*Y,g=g*F+p*Y,S=S*F+C*Y,M=M*F+R*Y,F===1-f){let q=1/Math.sqrt(v*v+g*g+S*S+M*M);v*=q,g*=q,S*=q,M*=q}}e[t]=v,e[t+1]=g,e[t+2]=S,e[t+3]=M}static multiplyQuaternionsFlat(e,t,i,o,s,d){let f=i[o],v=i[o+1],g=i[o+2],S=i[o+3],M=s[d],_=s[d+1],p=s[d+2],C=s[d+3];return e[t]=f*C+S*M+v*p-g*_,e[t+1]=v*C+S*_+g*M-f*p,e[t+2]=g*C+S*p+f*_-v*M,e[t+3]=S*C-f*M-v*_-g*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");let i=e._x,o=e._y,s=e._z,d=e._order,f=Math.cos,v=Math.sin,g=f(i/2),S=f(o/2),M=f(s/2),_=v(i/2),p=v(o/2),C=v(s/2);switch(d){case"XYZ":this._x=_*S*M+g*p*C,this._y=g*p*M-_*S*C,this._z=g*S*C+_*p*M,this._w=g*S*M-_*p*C;break;case"YXZ":this._x=_*S*M+g*p*C,this._y=g*p*M-_*S*C,this._z=g*S*C-_*p*M,this._w=g*S*M+_*p*C;break;case"ZXY":this._x=_*S*M-g*p*C,this._y=g*p*M+_*S*C,this._z=g*S*C+_*p*M,this._w=g*S*M-_*p*C;break;case"ZYX":this._x=_*S*M-g*p*C,this._y=g*p*M+_*S*C,this._z=g*S*C-_*p*M,this._w=g*S*M+_*p*C;break;case"YZX":this._x=_*S*M+g*p*C,this._y=g*p*M+_*S*C,this._z=g*S*C-_*p*M,this._w=g*S*M-_*p*C;break;case"XZY":this._x=_*S*M-g*p*C,this._y=g*p*M-_*S*C,this._z=g*S*C+_*p*M,this._w=g*S*M+_*p*C;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],o=t[4],s=t[8],d=t[1],f=t[5],v=t[9],g=t[2],S=t[6],M=t[10],_=i+f+M;if(_>0){let p=.5/Math.sqrt(_+1);this._w=.25/p,this._x=(S-v)*p,this._y=(s-g)*p,this._z=(d-o)*p}else if(i>f&&i>M){let p=2*Math.sqrt(1+i-f-M);this._w=(S-v)/p,this._x=.25*p,this._y=(o+d)/p,this._z=(s+g)/p}else if(f>M){let p=2*Math.sqrt(1+f-i-M);this._w=(s-g)/p,this._x=(o+d)/p,this._y=.25*p,this._z=(v+S)/p}else{let p=2*Math.sqrt(1+M-i-f);this._w=(d-o)/p,this._x=(s+g)/p,this._y=(v+S)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Li(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,o=e._y,s=e._z,d=e._w,f=t._x,v=t._y,g=t._z,S=t._w;return this._x=i*S+d*f+o*g-s*v,this._y=o*S+d*v+s*f-i*g,this._z=s*S+d*g+i*v-o*f,this._w=d*S-i*f-o*v-s*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,o=this._y,s=this._z,d=this._w,f=d*e._w+i*e._x+o*e._y+s*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=d,this._x=i,this._y=o,this._z=s,this;let v=1-f*f;if(v<=Number.EPSILON){let p=1-t;return this._w=p*d+t*this._w,this._x=p*i+t*this._x,this._y=p*o+t*this._y,this._z=p*s+t*this._z,this.normalize(),this._onChangeCallback(),this}let g=Math.sqrt(v),S=Math.atan2(g,f),M=Math.sin((1-t)*S)/g,_=Math.sin(t*S)/g;return this._w=d*M+this._w*_,this._x=i*M+this._x*_,this._y=o*M+this._y*_,this._z=s*M+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,i){this.copy(e).slerp(t,i)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}};Ri.prototype.isQuaternion=!0;var V=class{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(Vg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*o,this.y=s[1]*t+s[4]*i+s[7]*o,this.z=s[2]*t+s[5]*i+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,o=this.z,s=e.elements,d=1/(s[3]*t+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*o+s[12])*d,this.y=(s[1]*t+s[5]*i+s[9]*o+s[13])*d,this.z=(s[2]*t+s[6]*i+s[10]*o+s[14])*d,this}applyQuaternion(e){let t=this.x,i=this.y,o=this.z,s=e.x,d=e.y,f=e.z,v=e.w,g=v*t+d*o-f*i,S=v*i+f*t-s*o,M=v*o+s*i-d*t,_=-s*t-d*i-f*o;return this.x=g*v+_*-s+S*-f-M*-d,this.y=S*v+_*-d+M*-s-g*-f,this.z=M*v+_*-f+g*-d-S*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o,this.y=s[1]*t+s[5]*i+s[9]*o,this.z=s[2]*t+s[6]*i+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,o=e.y,s=e.z,d=t.x,f=t.y,v=t.z;return this.x=o*v-s*f,this.y=s*d-i*v,this.z=i*f-o*d,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return np.copy(this).projectOnVector(e),this.sub(np)}reflect(e){return this.sub(np.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Li(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,i){return i!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}};V.prototype.isVector3=!0;var np=new V,Vg=new Ri;var At=class r{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,i,o,s,d,f,v,g,S,M,_,p,C,R,F){let E=this.elements;return E[0]=e,E[4]=t,E[8]=i,E[12]=o,E[1]=s,E[5]=d,E[9]=f,E[13]=v,E[2]=g,E[6]=S,E[10]=M,E[14]=_,E[3]=p,E[7]=C,E[11]=R,E[15]=F,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,o=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),d=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*d,t[9]=i[9]*d,t[10]=i[10]*d,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");let t=this.elements,i=e.x,o=e.y,s=e.z,d=Math.cos(i),f=Math.sin(i),v=Math.cos(o),g=Math.sin(o),S=Math.cos(s),M=Math.sin(s);if(e.order==="XYZ"){let _=d*S,p=d*M,C=f*S,R=f*M;t[0]=v*S,t[4]=-v*M,t[8]=g,t[1]=p+C*g,t[5]=_-R*g,t[9]=-f*v,t[2]=R-_*g,t[6]=C+p*g,t[10]=d*v}else if(e.order==="YXZ"){let _=v*S,p=v*M,C=g*S,R=g*M;t[0]=_+R*f,t[4]=C*f-p,t[8]=d*g,t[1]=d*M,t[5]=d*S,t[9]=-f,t[2]=p*f-C,t[6]=R+_*f,t[10]=d*v}else if(e.order==="ZXY"){let _=v*S,p=v*M,C=g*S,R=g*M;t[0]=_-R*f,t[4]=-d*M,t[8]=C+p*f,t[1]=p+C*f,t[5]=d*S,t[9]=R-_*f,t[2]=-d*g,t[6]=f,t[10]=d*v}else if(e.order==="ZYX"){let _=d*S,p=d*M,C=f*S,R=f*M;t[0]=v*S,t[4]=C*g-p,t[8]=_*g+R,t[1]=v*M,t[5]=R*g+_,t[9]=p*g-C,t[2]=-g,t[6]=f*v,t[10]=d*v}else if(e.order==="YZX"){let _=d*v,p=d*g,C=f*v,R=f*g;t[0]=v*S,t[4]=R-_*M,t[8]=C*M+p,t[1]=M,t[5]=d*S,t[9]=-f*S,t[2]=-g*S,t[6]=p*M+C,t[10]=_-R*M}else if(e.order==="XZY"){let _=d*v,p=d*g,C=f*v,R=f*g;t[0]=v*S,t[4]=-M,t[8]=g*S,t[1]=_*M+R,t[5]=d*S,t[9]=p*M-C,t[2]=C*M-p,t[6]=f*S,t[10]=R*M+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q2,e,X2)}lookAt(e,t,i){let o=this.elements;return Xi.subVectors(e,t),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),da.crossVectors(i,Xi),da.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),da.crossVectors(i,Xi)),da.normalize(),xh.crossVectors(Xi,da),o[0]=da.x,o[4]=xh.x,o[8]=Xi.x,o[1]=da.y,o[5]=xh.y,o[9]=Xi.y,o[2]=da.z,o[6]=xh.z,o[10]=Xi.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,o=t.elements,s=this.elements,d=i[0],f=i[4],v=i[8],g=i[12],S=i[1],M=i[5],_=i[9],p=i[13],C=i[2],R=i[6],F=i[10],E=i[14],x=i[3],H=i[7],Y=i[11],q=i[15],k=o[0],J=o[4],he=o[8],ue=o[12],Ee=o[1],j=o[5],ye=o[9],ie=o[13],me=o[2],pe=o[6],N=o[10],Oe=o[14],Xe=o[3],Ge=o[7],Je=o[11],Ke=o[15];return s[0]=d*k+f*Ee+v*me+g*Xe,s[4]=d*J+f*j+v*pe+g*Ge,s[8]=d*he+f*ye+v*N+g*Je,s[12]=d*ue+f*ie+v*Oe+g*Ke,s[1]=S*k+M*Ee+_*me+p*Xe,s[5]=S*J+M*j+_*pe+p*Ge,s[9]=S*he+M*ye+_*N+p*Je,s[13]=S*ue+M*ie+_*Oe+p*Ke,s[2]=C*k+R*Ee+F*me+E*Xe,s[6]=C*J+R*j+F*pe+E*Ge,s[10]=C*he+R*ye+F*N+E*Je,s[14]=C*ue+R*ie+F*Oe+E*Ke,s[3]=x*k+H*Ee+Y*me+q*Xe,s[7]=x*J+H*j+Y*pe+q*Ge,s[11]=x*he+H*ye+Y*N+q*Je,s[15]=x*ue+H*ie+Y*Oe+q*Ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],o=e[8],s=e[12],d=e[1],f=e[5],v=e[9],g=e[13],S=e[2],M=e[6],_=e[10],p=e[14],C=e[3],R=e[7],F=e[11],E=e[15];return C*(+s*v*M-o*g*M-s*f*_+i*g*_+o*f*p-i*v*p)+R*(+t*v*p-t*g*_+s*d*_-o*d*p+o*g*S-s*v*S)+F*(+t*g*M-t*f*p-s*d*M+i*d*p+s*f*S-i*g*S)+E*(-o*f*S-t*v*M+t*f*_+o*d*M-i*d*_+i*v*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],d=e[4],f=e[5],v=e[6],g=e[7],S=e[8],M=e[9],_=e[10],p=e[11],C=e[12],R=e[13],F=e[14],E=e[15],x=M*F*g-R*_*g+R*v*p-f*F*p-M*v*E+f*_*E,H=C*_*g-S*F*g-C*v*p+d*F*p+S*v*E-d*_*E,Y=S*R*g-C*M*g+C*f*p-d*R*p-S*f*E+d*M*E,q=C*M*v-S*R*v-C*f*_+d*R*_+S*f*F-d*M*F,k=t*x+i*H+o*Y+s*q;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/k;return e[0]=x*J,e[1]=(R*_*s-M*F*s-R*o*p+i*F*p+M*o*E-i*_*E)*J,e[2]=(f*F*s-R*v*s+R*o*g-i*F*g-f*o*E+i*v*E)*J,e[3]=(M*v*s-f*_*s-M*o*g+i*_*g+f*o*p-i*v*p)*J,e[4]=H*J,e[5]=(S*F*s-C*_*s+C*o*p-t*F*p-S*o*E+t*_*E)*J,e[6]=(C*v*s-d*F*s-C*o*g+t*F*g+d*o*E-t*v*E)*J,e[7]=(d*_*s-S*v*s+S*o*g-t*_*g-d*o*p+t*v*p)*J,e[8]=Y*J,e[9]=(C*M*s-S*R*s-C*i*p+t*R*p+S*i*E-t*M*E)*J,e[10]=(d*R*s-C*f*s+C*i*g-t*R*g-d*i*E+t*f*E)*J,e[11]=(S*f*s-d*M*s-S*i*g+t*M*g+d*i*p-t*f*p)*J,e[12]=q*J,e[13]=(S*R*o-C*M*o+C*i*_-t*R*_-S*i*F+t*M*F)*J,e[14]=(C*f*o-d*R*o-C*i*v+t*R*v+d*i*F-t*f*F)*J,e[15]=(d*M*o-S*f*o+S*i*v-t*M*v-d*i*_+t*f*_)*J,this}scale(e){let t=this.elements,i=e.x,o=e.y,s=e.z;return t[0]*=i,t[4]*=o,t[8]*=s,t[1]*=i,t[5]*=o,t[9]*=s,t[2]*=i,t[6]*=o,t[10]*=s,t[3]*=i,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),o=Math.sin(t),s=1-i,d=e.x,f=e.y,v=e.z,g=s*d,S=s*f;return this.set(g*d+i,g*f-o*v,g*v+o*f,0,g*f+o*v,S*f+i,S*v-o*d,0,g*v-o*f,S*v+o*d,s*v*v+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i){return this.set(1,t,i,0,e,1,i,0,e,t,1,0,0,0,0,1),this}compose(e,t,i){let o=this.elements,s=t._x,d=t._y,f=t._z,v=t._w,g=s+s,S=d+d,M=f+f,_=s*g,p=s*S,C=s*M,R=d*S,F=d*M,E=f*M,x=v*g,H=v*S,Y=v*M,q=i.x,k=i.y,J=i.z;return o[0]=(1-(R+E))*q,o[1]=(p+Y)*q,o[2]=(C-H)*q,o[3]=0,o[4]=(p-Y)*k,o[5]=(1-(_+E))*k,o[6]=(F+x)*k,o[7]=0,o[8]=(C+H)*J,o[9]=(F-x)*J,o[10]=(1-(_+R))*J,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){let o=this.elements,s=Hs.set(o[0],o[1],o[2]).length(),d=Hs.set(o[4],o[5],o[6]).length(),f=Hs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],Tr.copy(this);let g=1/s,S=1/d,M=1/f;return Tr.elements[0]*=g,Tr.elements[1]*=g,Tr.elements[2]*=g,Tr.elements[4]*=S,Tr.elements[5]*=S,Tr.elements[6]*=S,Tr.elements[8]*=M,Tr.elements[9]*=M,Tr.elements[10]*=M,t.setFromRotationMatrix(Tr),i.x=s,i.y=d,i.z=f,this}makePerspective(e,t,i,o,s,d){d===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");let f=this.elements,v=2*s/(t-e),g=2*s/(i-o),S=(t+e)/(t-e),M=(i+o)/(i-o),_=-(d+s)/(d-s),p=-2*d*s/(d-s);return f[0]=v,f[4]=0,f[8]=S,f[12]=0,f[1]=0,f[5]=g,f[9]=M,f[13]=0,f[2]=0,f[6]=0,f[10]=_,f[14]=p,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,i,o,s,d){let f=this.elements,v=1/(t-e),g=1/(i-o),S=1/(d-s),M=(t+e)*v,_=(i+o)*g,p=(d+s)*S;return f[0]=2*v,f[4]=0,f[8]=0,f[12]=-M,f[1]=0,f[5]=2*g,f[9]=0,f[13]=-_,f[2]=0,f[6]=0,f[10]=-2*S,f[14]=-p,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};At.prototype.isMatrix4=!0;var Hs=new V,Tr=new At,q2=new V(0,0,0),X2=new V(1,1,1),da=new V,xh=new V,Xi=new V;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let o=this._listeners[e];if(o!==void 0){let s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let o=i.slice(0);for(let s=0,d=o.length;s<d;s++)o[s].call(this,e);e.target=null}}};var Hg=new At,Wg=new Ri,Ao=class r{constructor(e=0,t=0,i=0,o=r.DefaultOrder){this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._order=o||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,i){let o=e.elements,s=o[0],d=o[4],f=o[8],v=o[1],g=o[5],S=o[9],M=o[2],_=o[6],p=o[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Li(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-S,p),this._z=Math.atan2(-d,s)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Li(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(f,p),this._z=Math.atan2(v,g)):(this._y=Math.atan2(-M,s),this._z=0);break;case"ZXY":this._x=Math.asin(Li(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-M,p),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(v,s));break;case"ZYX":this._y=Math.asin(-Li(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(_,p),this._z=Math.atan2(v,s)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Li(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-S,g),this._y=Math.atan2(-M,s)):(this._x=0,this._y=Math.atan2(f,p));break;case"XZY":this._z=Math.asin(-Li(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(f,s)):(this._x=Math.atan2(-S,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hg,t,i)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return Wg.setFromEuler(this),this.setFromQuaternion(Wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new V(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}};Ao.prototype.isEuler=!0;Ao.DefaultOrder="XYZ";Ao.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];var yh=class{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}};var Nn=class{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,i,o,s,d,f,v,g){let S=this.elements;return S[0]=e,S[1]=o,S[2]=f,S[3]=t,S[4]=s,S[5]=v,S[6]=i,S[7]=d,S[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,o=t.elements,s=this.elements,d=i[0],f=i[3],v=i[6],g=i[1],S=i[4],M=i[7],_=i[2],p=i[5],C=i[8],R=o[0],F=o[3],E=o[6],x=o[1],H=o[4],Y=o[7],q=o[2],k=o[5],J=o[8];return s[0]=d*R+f*x+v*q,s[3]=d*F+f*H+v*k,s[6]=d*E+f*Y+v*J,s[1]=g*R+S*x+M*q,s[4]=g*F+S*H+M*k,s[7]=g*E+S*Y+M*J,s[2]=_*R+p*x+C*q,s[5]=_*F+p*H+C*k,s[8]=_*E+p*Y+C*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],d=e[4],f=e[5],v=e[6],g=e[7],S=e[8];return t*d*S-t*f*g-i*s*S+i*f*v+o*s*g-o*d*v}invert(){let e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],d=e[4],f=e[5],v=e[6],g=e[7],S=e[8],M=S*d-f*g,_=f*v-S*s,p=g*s-d*v,C=t*M+i*_+o*p;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=M*R,e[1]=(o*g-S*i)*R,e[2]=(f*i-o*d)*R,e[3]=_*R,e[4]=(S*t-o*v)*R,e[5]=(o*s-f*t)*R,e[6]=p*R,e[7]=(i*v-g*t)*R,e[8]=(d*t-i*s)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,s,d,f){let v=Math.cos(s),g=Math.sin(s);return this.set(i*v,i*g,-i*(v*d+g*f)+d+e,-o*g,o*v,-o*(-g*d+v*f)+f+t,0,0,1),this}scale(e,t){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=t,i[4]*=t,i[7]*=t,this}rotate(e){let t=Math.cos(e),i=Math.sin(e),o=this.elements,s=o[0],d=o[3],f=o[6],v=o[1],g=o[4],S=o[7];return o[0]=t*s+i*v,o[3]=t*d+i*g,o[6]=t*f+i*S,o[1]=-i*s+t*v,o[4]=-i*d+t*g,o[7]=-i*f+t*S,this}translate(e,t){let i=this.elements;return i[0]+=e*i[2],i[3]+=e*i[5],i[6]+=e*i[8],i[1]+=t*i[2],i[4]+=t*i[5],i[7]+=t*i[8],this}equals(e){let t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nn.prototype.isMatrix3=!0;var Y2=0,qg=new V,Ws=new Ri,To=new At,wh=new V,yc=new V,j2=new V,K2=new Ri,Xg=new V(1,0,0),Yg=new V(0,1,0),jg=new V(0,0,1),Z2={type:"added"},Kg={type:"removed"},tn=class r extends Ci{constructor(){super(),Object.defineProperty(this,"id",{value:Y2++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DefaultUp.clone();let e=new V,t=new Ao,i=new Ri,o=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function d(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new At},normalMatrix:{value:new Nn}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=r.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Xg,e)}rotateY(e){return this.rotateOnAxis(Yg,e)}rotateZ(e){return this.rotateOnAxis(jg,e)}translateOnAxis(e,t){return qg.copy(e).applyQuaternion(this.quaternion),this.position.add(qg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xg,e)}translateY(e){return this.translateOnAxis(Yg,e)}translateZ(e){return this.translateOnAxis(jg,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(To.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wh.copy(e):wh.set(e,t,i);let o=this.parent;this.updateWorldMatrix(!0,!1),yc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?To.lookAt(yc,wh,this.up):To.lookAt(wh,yc,this.up),this.quaternion.setFromRotationMatrix(To),o&&(To.extractRotation(o.matrixWorld),Ws.setFromRotationMatrix(To),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Z2)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg)),this}clear(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(Kg)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),To.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),To.multiply(e.parent.matrixWorld)),e.applyMatrix4(To),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){let d=this.children[i].getObjectByProperty(e,t);if(d!==void 0)return d}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new V),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new Ri),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yc,e,j2),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new V),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yc,K2,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new V),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let o=this.children;for(let s=0,d=o.length;s<d;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},i.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()));function s(f,v){return f[v.uuid]===void 0&&(f[v.uuid]=v.toJSON(e)),v.uuid}if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);let f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){let v=f.shapes;if(Array.isArray(v))for(let g=0,S=v.length;g<S;g++){let M=v[g];s(e.shapes,M)}else s(e.shapes,v)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let f=[];for(let v=0,g=this.material.length;v<g;v++)f.push(s(e.materials,this.material[v]));o.material=f}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){let v=this.animations[f];o.animations.push(s(e.animations,v))}}if(t){let f=d(e.geometries),v=d(e.materials),g=d(e.textures),S=d(e.images),M=d(e.shapes),_=d(e.skeletons),p=d(e.animations);f.length>0&&(i.geometries=f),v.length>0&&(i.materials=v),g.length>0&&(i.textures=g),S.length>0&&(i.images=S),M.length>0&&(i.shapes=M),_.length>0&&(i.skeletons=_),p.length>0&&(i.animations=p)}return i.object=o,i;function d(f){let v=[];for(let g in f){let S=f[g];delete S.metadata,v.push(S)}return v}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let o=e.children[i];this.add(o.clone())}return this}};tn.DefaultUp=new V(0,1,0);tn.DefaultMatrixAutoUpdate=!0;tn.prototype.isObject3D=!0;var Lo=class extends tn{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new V),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};Lo.prototype.isCamera=!0;var Vn=class extends Lo{constructor(e=50,t=1,i=.1,o=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ep*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ep*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,o,s,d){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gh*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,s=-.5*o,d=this.view;if(this.view!==null&&this.view.enabled){let v=d.fullWidth,g=d.fullHeight;s+=d.offsetX*o/v,t-=d.offsetY*i/g,o*=d.width/v,i*=d.height/g}let f=this.filmOffset;f!==0&&(s+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-i,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};Vn.prototype.isPerspectiveCamera=!0;var Zg=0,ip=1,Jg=2;var bh=1,Qg=2,Ka=3,Za=0,ln=1,Wr=2,$g=1;var qr=0,Ro=1,wc=2,rp=3,op=4,Mh=5,Xr=100,ev=101,tv=102,ap=103,sp=104,_h=200,Sh=201,nv=202,iv=203,qs=204,Xs=205,rv=206,ov=207,av=208,sv=209,lv=210,cv=0,dv=1,hv=2,bc=3,uv=4,fv=5,pv=6,mv=7,Ys=0,gv=1,vv=2,ha=0,xv=1,yv=2,wv=3,bv=4,Mv=5,lp=300,js=301,Mc=302,cp=303,dp=304,Ks=306,_c=307,Ja=1e3,xi=1001,Sc=1002,In=1003,hp=1004;var up=1005;var ei=1006,_v=1007;var ua=1008;var fa=1009,Sv=1010,Ev=1011,Ec=1012,Av=1013,Zs=1014,Lr=1015,Co=1016,Tv=1017,Lv=1018,Rv=1019,Js=1020,Cv=1021,pa=1022,Kn=1023,Dv=1024,Fv=1025;var Ac=1026,Tc=1027,Eh=1028,Pv=1029,kv=1030,Nv=1031,Iv=1032,Ov=1033,fp=33776,pp=33777,mp=33778,gp=33779,vp=35840,xp=35841,yp=35842,wp=35843,Bv=36196,bp=37492,Mp=37496,Uv=37808,zv=37809,Gv=37810,Vv=37811,Hv=37812,Wv=37813,qv=37814,Xv=37815,Yv=37816,jv=37817,Kv=37818,Zv=37819,Jv=37820,Qv=37821,$v=36492,ex=37840,tx=37841,nx=37842,ix=37843,rx=37844,ox=37845,ax=37846,sx=37847,lx=37848,cx=37849,dx=37850,hx=37851,ux=37852,fx=37853;var ma=3e3,Ah=3001,px=3007,mx=3002,gx=3003,vx=3004,xx=3005,yx=3006,wx=3200,bx=3201,Th=0,Mx=1;var Lh=7680;var _x=519,Lc=35044,Sx=35048;var _p="300 es";var Ot=class{constructor(e=0,t=0,i=0,o=1){this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,o=this.z,s=this.w,d=e.elements;return this.x=d[0]*t+d[4]*i+d[8]*o+d[12]*s,this.y=d[1]*t+d[5]*i+d[9]*o+d[13]*s,this.z=d[2]*t+d[6]*i+d[10]*o+d[14]*s,this.w=d[3]*t+d[7]*i+d[11]*o+d[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,s,v=e.elements,g=v[0],S=v[4],M=v[8],_=v[1],p=v[5],C=v[9],R=v[2],F=v[6],E=v[10];if(Math.abs(S-_)<.01&&Math.abs(M-R)<.01&&Math.abs(C-F)<.01){if(Math.abs(S+_)<.1&&Math.abs(M+R)<.1&&Math.abs(C+F)<.1&&Math.abs(g+p+E-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let H=(g+1)/2,Y=(p+1)/2,q=(E+1)/2,k=(S+_)/4,J=(M+R)/4,he=(C+F)/4;return H>Y&&H>q?H<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(H),o=k/i,s=J/i):Y>q?Y<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(Y),i=k/o,s=he/o):q<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(q),i=J/s,o=he/s),this.set(i,o,s,t),this}let x=Math.sqrt((F-C)*(F-C)+(M-R)*(M-R)+(_-S)*(_-S));return Math.abs(x)<.001&&(x=1),this.x=(F-C)/x,this.y=(M-R)/x,this.z=(_-S)/x,this.w=Math.acos((g+p+E-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,i){return i!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}};Ot.prototype.isVector4=!0;var et=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,i){return i!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),o=Math.sin(t),s=this.x-e.x,d=this.y-e.y;return this.x=s*i-d*o+e.x,this.y=s*o+d*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}};et.prototype.isVector2=!0;var Ex={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Rh={h:0,s:0,l:0};function Sp(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function Ep(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ap(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var dt=class{constructor(e,t,i){return t===void 0&&i===void 0?this.set(e):this.setRGB(e,t,i)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,i){return this.r=e,this.g=t,this.b=i,this}setHSL(e,t,i){if(e=Ug(e,1),t=Li(t,0,1),i=Li(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=Sp(s,o,e+1/3),this.g=Sp(s,o,e),this.b=Sp(s,o,e-1/3)}return this}setStyle(e){function t(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let o,s=i[1],d=i[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return this.r=Math.min(255,parseInt(o[1],10))/255,this.g=Math.min(255,parseInt(o[2],10))/255,this.b=Math.min(255,parseInt(o[3],10))/255,t(o[4]),this;if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return this.r=Math.min(100,parseInt(o[1],10))/100,this.g=Math.min(100,parseInt(o[2],10))/100,this.b=Math.min(100,parseInt(o[3],10))/100,t(o[4]),this;break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d)){let f=parseFloat(o[1])/360,v=parseInt(o[2],10)/100,g=parseInt(o[3],10)/100;return t(o[4]),this.setHSL(f,v,g)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=i[1],s=o.length;if(s===3)return this.r=parseInt(o.charAt(0)+o.charAt(0),16)/255,this.g=parseInt(o.charAt(1)+o.charAt(1),16)/255,this.b=parseInt(o.charAt(2)+o.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(o.charAt(0)+o.charAt(1),16)/255,this.g=parseInt(o.charAt(2)+o.charAt(3),16)/255,this.b=parseInt(o.charAt(4)+o.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){let t=Ex[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){let i=t>0?1/t:1;return this.r=Math.pow(e.r,i),this.g=Math.pow(e.g,i),this.b=Math.pow(e.b,i),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=Ep(e.r),this.g=Ep(e.g),this.b=Ep(e.b),this}copyLinearToSRGB(e){return this.r=Ap(e.r),this.g=Ap(e.g),this.b=Ap(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});let t=this.r,i=this.g,o=this.b,s=Math.max(t,i,o),d=Math.min(t,i,o),f,v,g=(d+s)/2;if(d===s)f=0,v=0;else{let S=s-d;switch(v=g<=.5?S/(s+d):S/(2-s-d),s){case t:f=(i-o)/S+(i<o?6:0);break;case i:f=(o-t)/S+2;break;case o:f=(t-i)/S+4;break}f/=6}return e.h=f,e.s=v,e.l=g,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,i){return this.getHSL(Rr),Rr.h+=e,Rr.s+=t,Rr.l+=i,this.setHSL(Rr.h,Rr.s,Rr.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Rh);let i=vh(Rr.h,Rh.h,t),o=vh(Rr.s,Rh.s,t),s=vh(Rr.l,Rh.l,t);return this.setHSL(i,o,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}};dt.NAMES=Ex;dt.prototype.isColor=!0;dt.prototype.r=1;dt.prototype.g=1;dt.prototype.b=1;var cn=new V,Ch=new et,_n=class{constructor(e,t,i){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i===!0,this.usage=Lc,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){let t=this.array,i=0;for(let o=0,s=e.length;o<s;o++){let d=e[o];d===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",o),d=new dt),t[i++]=d.r,t[i++]=d.g,t[i++]=d.b}return this}copyVector2sArray(e){let t=this.array,i=0;for(let o=0,s=e.length;o<s;o++){let d=e[o];d===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",o),d=new et),t[i++]=d.x,t[i++]=d.y}return this}copyVector3sArray(e){let t=this.array,i=0;for(let o=0,s=e.length;o<s;o++){let d=e[o];d===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",o),d=new V),t[i++]=d.x,t[i++]=d.y,t[i++]=d.z}return this}copyVector4sArray(e){let t=this.array,i=0;for(let o=0,s=e.length;o<s;o++){let d=e[o];d===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",o),d=new Ot),t[i++]=d.x,t[i++]=d.y,t[i++]=d.z,t[i++]=d.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ch.fromBufferAttribute(this,t),Ch.applyMatrix3(e),this.setXY(t,Ch.x,Ch.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.x=this.getX(t),cn.y=this.getY(t),cn.z=this.getZ(t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.x=this.getX(t),cn.y=this.getY(t),cn.z=this.getZ(t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.x=this.getX(t),cn.y=this.getY(t),cn.z=this.getZ(t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}};_n.prototype.isBufferAttribute=!0;var Qs=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $s=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Tp=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};Tp.prototype.isFloat16BufferAttribute=!0;var Wt=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Cr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,i=1/0,o=1/0,s=-1/0,d=-1/0,f=-1/0;for(let v=0,g=e.length;v<g;v+=3){let S=e[v],M=e[v+1],_=e[v+2];S<t&&(t=S),M<i&&(i=M),_<o&&(o=_),S>s&&(s=S),M>d&&(d=M),_>f&&(f=_)}return this.min.set(t,i,o),this.max.set(s,d,f),this}setFromBufferAttribute(e){let t=1/0,i=1/0,o=1/0,s=-1/0,d=-1/0,f=-1/0;for(let v=0,g=e.count;v<g;v++){let S=e.getX(v),M=e.getY(v),_=e.getZ(v);S<t&&(t=S),M<i&&(i=M),_<o&&(o=_),S>s&&(s=S),M>d&&(d=M),_>f&&(f=_)}return this.min.set(t,i,o),this.max.set(s,d,f),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new V),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new V),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);let t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),Lp.copy(t.boundingBox),Lp.applyMatrix4(e.matrixWorld),this.union(Lp));let i=e.children;for(let o=0,s=i.length;o<s;o++)this.expandByObject(i[o]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new V),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rc),Rc.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cc),Dh.subVectors(this.max,Cc),el.subVectors(e.a,Cc),tl.subVectors(e.b,Cc),nl.subVectors(e.c,Cc),ga.subVectors(tl,el),va.subVectors(nl,tl),Qa.subVectors(el,nl);let t=[0,-ga.z,ga.y,0,-va.z,va.y,0,-Qa.z,Qa.y,ga.z,0,-ga.x,va.z,0,-va.x,Qa.z,0,-Qa.x,-ga.y,ga.x,0,-va.y,va.x,0,-Qa.y,Qa.x,0];return!Rp(t,el,tl,nl,Dh)||(t=[1,0,0,0,1,0,0,0,1],!Rp(t,el,tl,nl,Dh))?!1:(Fh.crossVectors(ga,va),t=[Fh.x,Fh.y,Fh.z],Rp(t,el,tl,nl,Dh))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new V),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Rc.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(Rc).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Do[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Do[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Do[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Do[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Do[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Do[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Do[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Do[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Do),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};Cr.prototype.isBox3=!0;var Do=[new V,new V,new V,new V,new V,new V,new V,new V],Rc=new V,Lp=new Cr,el=new V,tl=new V,nl=new V,ga=new V,va=new V,Qa=new V,Cc=new V,Dh=new V,Fh=new V,$a=new V;function Rp(r,e,t,i,o){for(let s=0,d=r.length-3;s<=d;s+=3){$a.fromArray(r,s);let f=o.x*Math.abs($a.x)+o.y*Math.abs($a.y)+o.z*Math.abs($a.z),v=e.dot($a),g=t.dot($a),S=i.dot($a);if(Math.max(-Math.max(v,g,S),Math.min(v,g,S))>f)return!1}return!0}var J2=new Cr,Ax=new V,Cp=new V,Dp=new V,Di=class{constructor(e=new V,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):J2.setFromPoints(e).getCenter(i);let o=0;for(let s=0,d=e.length;s<d;s++)o=Math.max(o,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new V),t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new Cr),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){Dp.subVectors(e,this.center);let t=Dp.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.add(Dp.multiplyScalar(o/i)),this.radius+=o}return this}union(e){return Cp.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(Ax.copy(e.center).add(Cp)),this.expandByPoint(Ax.copy(e.center).sub(Cp)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};function Ph(r){if(r.length===0)return-1/0;let e=r[0];for(let t=1,i=r.length;t<i;++t)r[t]>e&&(e=r[t]);return e}var Q2=0,Yr=new At,Fp=new tn,il=new V,Yi=new Cr,Dc=new Cr,Zn=new V,Jt=class r extends Ci{constructor(){super(),Object.defineProperty(this,"id",{value:Q2++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)>65535?$s:Qs)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Nn().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return Yr.makeRotationX(e),this.applyMatrix4(Yr),this}rotateY(e){return Yr.makeRotationY(e),this.applyMatrix4(Yr),this}rotateZ(e){return Yr.makeRotationZ(e),this.applyMatrix4(Yr),this}translate(e,t,i){return Yr.makeTranslation(e,t,i),this.applyMatrix4(Yr),this}scale(e,t,i){return Yr.makeScale(e,t,i),this.applyMatrix4(Yr),this}lookAt(e){return Fp.lookAt(e),Fp.updateMatrix(),this.applyMatrix4(Fp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(il).negate(),this.translate(il.x,il.y,il.z),this}setFromPoints(e){let t=[];for(let i=0,o=e.length;i<o;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Wt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){let s=t[i];Yi.setFromBufferAttribute(s),this.morphTargetsRelative?(Zn.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(Zn),Zn.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(Zn)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(e),t)for(let s=0,d=t.length;s<d;s++){let f=t[s];Dc.setFromBufferAttribute(f),this.morphTargetsRelative?(Zn.addVectors(Yi.min,Dc.min),Yi.expandByPoint(Zn),Zn.addVectors(Yi.max,Dc.max),Yi.expandByPoint(Zn)):(Yi.expandByPoint(Dc.min),Yi.expandByPoint(Dc.max))}Yi.getCenter(i);let o=0;for(let s=0,d=e.count;s<d;s++)Zn.fromBufferAttribute(e,s),o=Math.max(o,i.distanceToSquared(Zn));if(t)for(let s=0,d=t.length;s<d;s++){let f=t[s],v=this.morphTargetsRelative;for(let g=0,S=f.count;g<S;g++)Zn.fromBufferAttribute(f,g),v&&(il.fromBufferAttribute(e,g),Zn.add(il)),o=Math.max(o,i.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,o=t.position.array,s=t.normal.array,d=t.uv.array,f=o.length/3;t.tangent===void 0&&this.setAttribute("tangent",new _n(new Float32Array(4*f),4));let v=t.tangent.array,g=[],S=[];for(let Ee=0;Ee<f;Ee++)g[Ee]=new V,S[Ee]=new V;let M=new V,_=new V,p=new V,C=new et,R=new et,F=new et,E=new V,x=new V;function H(Ee,j,ye){M.fromArray(o,Ee*3),_.fromArray(o,j*3),p.fromArray(o,ye*3),C.fromArray(d,Ee*2),R.fromArray(d,j*2),F.fromArray(d,ye*2),_.sub(M),p.sub(M),R.sub(C),F.sub(C);let ie=1/(R.x*F.y-F.x*R.y);isFinite(ie)&&(E.copy(_).multiplyScalar(F.y).addScaledVector(p,-R.y).multiplyScalar(ie),x.copy(p).multiplyScalar(R.x).addScaledVector(_,-F.x).multiplyScalar(ie),g[Ee].add(E),g[j].add(E),g[ye].add(E),S[Ee].add(x),S[j].add(x),S[ye].add(x))}let Y=this.groups;Y.length===0&&(Y=[{start:0,count:i.length}]);for(let Ee=0,j=Y.length;Ee<j;++Ee){let ye=Y[Ee],ie=ye.start,me=ye.count;for(let pe=ie,N=ie+me;pe<N;pe+=3)H(i[pe+0],i[pe+1],i[pe+2])}let q=new V,k=new V,J=new V,he=new V;function ue(Ee){J.fromArray(s,Ee*3),he.copy(J);let j=g[Ee];q.copy(j),q.sub(J.multiplyScalar(J.dot(j))).normalize(),k.crossVectors(he,j);let ie=k.dot(S[Ee])<0?-1:1;v[Ee*4]=q.x,v[Ee*4+1]=q.y,v[Ee*4+2]=q.z,v[Ee*4+3]=ie}for(let Ee=0,j=Y.length;Ee<j;++Ee){let ye=Y[Ee],ie=ye.start,me=ye.count;for(let pe=ie,N=ie+me;pe<N;pe+=3)ue(i[pe+0]),ue(i[pe+1]),ue(i[pe+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let _=0,p=i.count;_<p;_++)i.setXYZ(_,0,0,0);let o=new V,s=new V,d=new V,f=new V,v=new V,g=new V,S=new V,M=new V;if(e)for(let _=0,p=e.count;_<p;_+=3){let C=e.getX(_+0),R=e.getX(_+1),F=e.getX(_+2);o.fromBufferAttribute(t,C),s.fromBufferAttribute(t,R),d.fromBufferAttribute(t,F),S.subVectors(d,s),M.subVectors(o,s),S.cross(M),f.fromBufferAttribute(i,C),v.fromBufferAttribute(i,R),g.fromBufferAttribute(i,F),f.add(S),v.add(S),g.add(S),i.setXYZ(C,f.x,f.y,f.z),i.setXYZ(R,v.x,v.y,v.z),i.setXYZ(F,g.x,g.y,g.z)}else for(let _=0,p=t.count;_<p;_+=3)o.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),d.fromBufferAttribute(t,_+2),S.subVectors(d,s),M.subVectors(o,s),S.cross(M),i.setXYZ(_+0,S.x,S.y,S.z),i.setXYZ(_+1,S.x,S.y,S.z),i.setXYZ(_+2,S.x,S.y,S.z);this.normalizeNormals(),i.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));let i=this.attributes;for(let o in i){if(e.attributes[o]===void 0)continue;let d=i[o].array,f=e.attributes[o],v=f.array,g=f.itemSize*t,S=Math.min(v.length,d.length-g);for(let M=0,_=g;M<S;M++,_++)d[_]=v[M]}return this}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(f,v){let g=f.array,S=f.itemSize,M=f.normalized,_=new g.constructor(v.length*S),p=0,C=0;for(let R=0,F=v.length;R<F;R++){p=v[R]*S;for(let E=0;E<S;E++)_[C++]=g[p++]}return new _n(_,S,M)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,o=this.attributes;for(let f in o){let v=o[f],g=e(v,i);t.setAttribute(f,g)}let s=this.morphAttributes;for(let f in s){let v=[],g=s[f];for(let S=0,M=g.length;S<M;S++){let _=g[S],p=e(_,i);v.push(p)}t.morphAttributes[f]=v}t.morphTargetsRelative=this.morphTargetsRelative;let d=this.groups;for(let f=0,v=d.length;f<v;f++){let g=d[f];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let v=this.parameters;for(let g in v)v[g]!==void 0&&(e[g]=v[g]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let v in i){let g=i[v];e.data.attributes[v]=g.toJSON(e.data)}let o={},s=!1;for(let v in this.morphAttributes){let g=this.morphAttributes[v],S=[];for(let M=0,_=g.length;M<_;M++){let p=g[M];S.push(p.toJSON(e.data))}S.length>0&&(o[v]=S,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));let f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new r().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let o=e.attributes;for(let g in o){let S=o[g];this.setAttribute(g,S.clone(t))}let s=e.morphAttributes;for(let g in s){let S=[],M=s[g];for(let _=0,p=M.length;_<p;_++)S.push(M[_].clone(t));this.morphAttributes[g]=S}this.morphTargetsRelative=e.morphTargetsRelative;let d=e.groups;for(let g=0,S=d.length;g<S;g++){let M=d[g];this.addGroup(M.start,M.count,M.materialIndex)}let f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());let v=e.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.prototype.isBufferGeometry=!0;var Fc=class extends _n{constructor(e,t,i,o){typeof i=="number"&&(o=i,i=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,i),this.meshPerAttribute=o||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};Fc.prototype.isInstancedBufferAttribute=!0;var Pc=class extends Jt{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){let e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};Pc.prototype.isInstancedBufferGeometry=!0;var kh=class extends Jt{constructor(e=1,t=8,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);let s=[],d=[],f=[],v=[],g=new V,S=new et;d.push(0,0,0),f.push(0,0,1),v.push(.5,.5);for(let M=0,_=3;M<=t;M++,_+=3){let p=i+M/t*o;g.x=e*Math.cos(p),g.y=e*Math.sin(p),d.push(g.x,g.y,g.z),f.push(0,0,1),S.x=(d[_]/e+1)/2,S.y=(d[_+1]/e+1)/2,v.push(S.x,S.y)}for(let M=1;M<=t;M++)s.push(M,M+1,0);this.setIndex(s),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(v,2))}};var rl=class extends Jt{constructor(e,t,i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};let s=[],d=[];f(o),g(i),S(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(d,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function f(x){let H=new V,Y=new V,q=new V;for(let k=0;k<t.length;k+=3)p(t[k+0],H),p(t[k+1],Y),p(t[k+2],q),v(H,Y,q,x)}function v(x,H,Y,q){let k=q+1,J=[];for(let he=0;he<=k;he++){J[he]=[];let ue=x.clone().lerp(Y,he/k),Ee=H.clone().lerp(Y,he/k),j=k-he;for(let ye=0;ye<=j;ye++)ye===0&&he===k?J[he][ye]=ue:J[he][ye]=ue.clone().lerp(Ee,ye/j)}for(let he=0;he<k;he++)for(let ue=0;ue<2*(k-he)-1;ue++){let Ee=Math.floor(ue/2);ue%2===0?(_(J[he][Ee+1]),_(J[he+1][Ee]),_(J[he][Ee])):(_(J[he][Ee+1]),_(J[he+1][Ee+1]),_(J[he+1][Ee]))}}function g(x){let H=new V;for(let Y=0;Y<s.length;Y+=3)H.x=s[Y+0],H.y=s[Y+1],H.z=s[Y+2],H.normalize().multiplyScalar(x),s[Y+0]=H.x,s[Y+1]=H.y,s[Y+2]=H.z}function S(){let x=new V;for(let H=0;H<s.length;H+=3){x.x=s[H+0],x.y=s[H+1],x.z=s[H+2];let Y=F(x)/2/Math.PI+.5,q=E(x)/Math.PI+.5;d.push(Y,1-q)}C(),M()}function M(){for(let x=0;x<d.length;x+=6){let H=d[x+0],Y=d[x+2],q=d[x+4],k=Math.max(H,Y,q),J=Math.min(H,Y,q);k>.9&&J<.1&&(H<.2&&(d[x+0]+=1),Y<.2&&(d[x+2]+=1),q<.2&&(d[x+4]+=1))}}function _(x){s.push(x.x,x.y,x.z)}function p(x,H){let Y=x*3;H.x=e[Y+0],H.y=e[Y+1],H.z=e[Y+2]}function C(){let x=new V,H=new V,Y=new V,q=new V,k=new et,J=new et,he=new et;for(let ue=0,Ee=0;ue<s.length;ue+=9,Ee+=6){x.set(s[ue+0],s[ue+1],s[ue+2]),H.set(s[ue+3],s[ue+4],s[ue+5]),Y.set(s[ue+6],s[ue+7],s[ue+8]),k.set(d[Ee+0],d[Ee+1]),J.set(d[Ee+2],d[Ee+3]),he.set(d[Ee+4],d[Ee+5]),q.copy(x).add(H).add(Y).divideScalar(3);let j=F(q);R(k,Ee+0,x,j),R(J,Ee+2,H,j),R(he,Ee+4,Y,j)}}function R(x,H,Y,q){q<0&&x.x===1&&(d[H]=x.x-1),Y.x===0&&Y.z===0&&(d[H]=q/2/Math.PI+.5)}function F(x){return Math.atan2(x.z,-x.x)}function E(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}};var Nh=class extends rl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}};var ol=class extends Jt{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};let s=e/2,d=t/2,f=Math.floor(i),v=Math.floor(o),g=f+1,S=v+1,M=e/f,_=t/v,p=[],C=[],R=[],F=[];for(let E=0;E<S;E++){let x=E*_-d;for(let H=0;H<g;H++){let Y=H*M-s;C.push(Y,-x,0),R.push(0,0,1),F.push(H/f),F.push(1-E/v)}}for(let E=0;E<v;E++)for(let x=0;x<f;x++){let H=x+g*E,Y=x+g*(E+1),q=x+1+g*(E+1),k=x+1+g*E;p.push(H,Y,k),p.push(Y,q,k)}this.setIndex(p),this.setAttribute("position",new Wt(C,3)),this.setAttribute("normal",new Wt(R,3)),this.setAttribute("uv",new Wt(F,2))}};var Ih=class extends Jt{constructor(e=.5,t=1,i=8,o=1,s=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:s,thetaLength:d},i=Math.max(3,i),o=Math.max(1,o);let f=[],v=[],g=[],S=[],M=e,_=(t-e)/o,p=new V,C=new et;for(let R=0;R<=o;R++){for(let F=0;F<=i;F++){let E=s+F/i*d;p.x=M*Math.cos(E),p.y=M*Math.sin(E),v.push(p.x,p.y,p.z),g.push(0,0,1),C.x=(p.x/t+1)/2,C.y=(p.y/t+1)/2,S.push(C.x,C.y)}M+=_}for(let R=0;R<o;R++){let F=R*(i+1);for(let E=0;E<i;E++){let x=E+F,H=x,Y=x+i+1,q=x+i+2,k=x+1;f.push(H,Y,k),f.push(Y,q,k)}}this.setIndex(f),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(S,2))}};var Oh=class extends Jt{constructor(e=1,t=8,i=6,o=0,s=Math.PI*2,d=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:s,thetaStart:d,thetaLength:f},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let v=Math.min(d+f,Math.PI),g=0,S=[],M=new V,_=new V,p=[],C=[],R=[],F=[];for(let E=0;E<=i;E++){let x=[],H=E/i,Y=0;E==0&&d==0?Y=.5/t:E==i&&v==Math.PI&&(Y=-.5/t);for(let q=0;q<=t;q++){let k=q/t;M.x=-e*Math.cos(o+k*s)*Math.sin(d+H*f),M.y=e*Math.cos(d+H*f),M.z=e*Math.sin(o+k*s)*Math.sin(d+H*f),C.push(M.x,M.y,M.z),_.copy(M).normalize(),R.push(_.x,_.y,_.z),F.push(k+Y,1-H),x.push(g++)}S.push(x)}for(let E=0;E<i;E++)for(let x=0;x<t;x++){let H=S[E][x+1],Y=S[E][x],q=S[E+1][x],k=S[E+1][x+1];(E!==0||d>0)&&p.push(H,Y,k),(E!==i-1||v<Math.PI)&&p.push(Y,q,k)}this.setIndex(p),this.setAttribute("position",new Wt(C,3)),this.setAttribute("normal",new Wt(R,3)),this.setAttribute("uv",new Wt(F,2))}};var Bh=class extends rl{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],o=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,o,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}};var Fo=class extends tn{constructor(e,t=1){super(),this.type="Light",this.color=new dt(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};Fo.prototype.isLight=!0;var kc=class extends Fo{constructor(e,t){super(e,t),this.type="AmbientLight"}};kc.prototype.isAmbientLight=!0;var Pp=new V,$2=new V,eE=new Nn,Fi=class{constructor(e=new V(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let o=Pp.subVectors(i,t).cross($2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new V),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new V);let i=e.delta(Pp),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:t.copy(i).multiplyScalar(s).add(e.start)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new V),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||eE.getNormalMatrix(e),o=this.coplanarPoint(Pp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};Fi.prototype.isPlane=!0;var al=new Di,Uh=new V,jr=class{constructor(e=new Fi,t=new Fi,i=new Fi,o=new Fi,s=new Fi,d=new Fi){this.planes=[e,t,i,o,s,d]}set(e,t,i,o,s,d){let f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(i),f[3].copy(o),f[4].copy(s),f[5].copy(d),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e){let t=this.planes,i=e.elements,o=i[0],s=i[1],d=i[2],f=i[3],v=i[4],g=i[5],S=i[6],M=i[7],_=i[8],p=i[9],C=i[10],R=i[11],F=i[12],E=i[13],x=i[14],H=i[15];return t[0].setComponents(f-o,M-v,R-_,H-F).normalize(),t[1].setComponents(f+o,M+v,R+_,H+F).normalize(),t[2].setComponents(f+s,M+g,R+p,H+E).normalize(),t[3].setComponents(f-s,M-g,R-p,H-E).normalize(),t[4].setComponents(f-d,M-S,R-C,H-x).normalize(),t[5].setComponents(f+d,M+S,R+C,H+x).normalize(),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),al.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(al)}intersectsSprite(e){return al.center.set(0,0,0),al.radius=.7071067811865476,al.applyMatrix4(e.matrixWorld),this.intersectsSphere(al)}intersectsSphere(e){let t=this.planes,i=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let o=t[i];if(Uh.x=o.normal.x>0?e.max.x:e.min.x,Uh.y=o.normal.y>0?e.max.y:e.min.y,Uh.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Uh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tx=new At,Lx=new V,Rx=new V,sl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Lx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lx),Rx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rx),t.updateMatrixWorld(),Tx.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tx),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(t.projectionMatrix),i.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nc=class extends Lo{constructor(e=-1,t=1,i=1,o=-1,s=.1,d=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=s,this.far=d,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,s,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2,s=i-e,d=i+e,f=o+t,v=o-t;if(this.view!==null&&this.view.enabled){let g=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=g*this.view.offsetX,d=s+g*this.view.width,f-=S*this.view.offsetY,v=f-S*this.view.height}this.projectionMatrix.makeOrthographic(s,d,f,v,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};Nc.prototype.isOrthographicCamera=!0;var Ic=class extends sl{constructor(){super(new Nc(-5,5,5,-5,.5,500))}};Ic.prototype.isDirectionalLightShadow=!0;var Oc=class extends Fo{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(tn.DefaultUp),this.updateMatrix(),this.target=new tn,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};Oc.prototype.isDirectionalLight=!0;var Cx=new At,Bc=new V,kp=new V,Uc=class extends sl{constructor(){super(new Vn(90,1,.5,500)),this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,o=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Bc.setFromMatrixPosition(e.matrixWorld),i.position.copy(Bc),kp.copy(i.position),kp.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kp),i.updateMatrixWorld(),o.makeTranslation(-Bc.x,-Bc.y,-Bc.z),Cx.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cx)}};Uc.prototype.isPointLightShadow=!0;var zc=class extends Fo{constructor(e,t,i=0,o=1){super(e,t),this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};zc.prototype.isPointLight=!0;var tE=0;function Hn(){Object.defineProperty(this,"id",{value:tE++}),this.uuid=qi(),this.name="",this.type="Material",this.fog=!0,this.blending=Ro,this.side=Za,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=qs,this.blendDst=Xs,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=bc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_x,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lh,this.stencilZFail=Lh,this.stencilZPass=Lh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}Hn.prototype=Object.assign(Object.create(Ci.prototype),{constructor:Hn,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(r){if(r!==void 0)for(let e in r){let t=r[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===$g;continue}let i=this[e];if(i===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[e]=t}},toJSON:function(r){let e=r===void 0||typeof r=="string";e&&(r={textures:{},images:{}});let t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(r).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(r).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(r).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(r).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(r).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(r).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(r).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(r).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(r).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(r).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(r).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(r).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(r).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(r).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(r).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(r).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(r).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==Ro&&(t.blending=this.blending),this.side!==Za&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function i(o){let s=[];for(let d in o){let f=o[d];delete f.metadata,s.push(f)}return s}if(e){let o=i(r.textures),s=i(r.images);o.length>0&&(t.textures=o),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(r){this.name=r.name,this.fog=r.fog,this.blending=r.blending,this.side=r.side,this.vertexColors=r.vertexColors,this.opacity=r.opacity,this.transparent=r.transparent,this.blendSrc=r.blendSrc,this.blendDst=r.blendDst,this.blendEquation=r.blendEquation,this.blendSrcAlpha=r.blendSrcAlpha,this.blendDstAlpha=r.blendDstAlpha,this.blendEquationAlpha=r.blendEquationAlpha,this.depthFunc=r.depthFunc,this.depthTest=r.depthTest,this.depthWrite=r.depthWrite,this.stencilWriteMask=r.stencilWriteMask,this.stencilFunc=r.stencilFunc,this.stencilRef=r.stencilRef,this.stencilFuncMask=r.stencilFuncMask,this.stencilFail=r.stencilFail,this.stencilZFail=r.stencilZFail,this.stencilZPass=r.stencilZPass,this.stencilWrite=r.stencilWrite;let e=r.clippingPlanes,t=null;if(e!==null){let i=e.length;t=new Array(i);for(let o=0;o!==i;++o)t[o]=e[o].clone()}return this.clippingPlanes=t,this.clipIntersection=r.clipIntersection,this.clipShadows=r.clipShadows,this.shadowSide=r.shadowSide,this.colorWrite=r.colorWrite,this.precision=r.precision,this.polygonOffset=r.polygonOffset,this.polygonOffsetFactor=r.polygonOffsetFactor,this.polygonOffsetUnits=r.polygonOffsetUnits,this.dithering=r.dithering,this.alphaTest=r.alphaTest,this.alphaToCoverage=r.alphaToCoverage,this.premultipliedAlpha=r.premultipliedAlpha,this.visible=r.visible,this.toneMapped=r.toneMapped,this.userData=JSON.parse(JSON.stringify(r.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(Hn.prototype,"needsUpdate",{set:function(r){r===!0&&this.version++}});var es=class extends Hn{constructor(e){super(),this.type="LineBasicMaterial",this.color=new dt(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}};es.prototype.isLineBasicMaterial=!0;var ts=class extends Hn{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}};ts.prototype.isMeshBasicMaterial=!0;var Gc=class extends Hn{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new dt(16777215),this.specular=new dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ys,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}};Gc.prototype.isMeshPhongMaterial=!0;function Po(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let o=r[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function ti(r){let e={};for(let t=0;t<r.length;t++){let i=Po(r[t]);for(let o in i)e[o]=i[o]}return e}var Dx={clone:Po,merge:ti};var Fx=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Px=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var or=class extends Hn{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Fx,this.fragmentShader=Px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let d=this.uniforms[o].value;d&&d.isTexture?t.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?t.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?t.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?t.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?t.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?t.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?t.uniforms[o]={type:"m4",value:d.toArray()}:t.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let i={};for(let o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}};or.prototype.isShaderMaterial=!0;var ns=class extends Hn{constructor(e){super(),this.type="SpriteMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}};ns.prototype.isSpriteMaterial=!0;var Kr=class extends tn{constructor(){super(),this.type="Group"}};Kr.prototype.isGroup=!0;var ko=new V,Np=new V,zh=new V,xa=new V,Ip=new V,Gh=new V,Op=new V,ya=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new V),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ko)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new V),t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(i).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ko.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ko.copy(this.direction).multiplyScalar(t).add(this.origin),ko.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Np.copy(e).add(t).multiplyScalar(.5),zh.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(Np);let s=e.distanceTo(t)*.5,d=-this.direction.dot(zh),f=xa.dot(this.direction),v=-xa.dot(zh),g=xa.lengthSq(),S=Math.abs(1-d*d),M,_,p,C;if(S>0)if(M=d*v-f,_=d*f-v,C=s*S,M>=0)if(_>=-C)if(_<=C){let R=1/S;M*=R,_*=R,p=M*(M+d*_+2*f)+_*(d*M+_+2*v)+g}else _=s,M=Math.max(0,-(d*_+f)),p=-M*M+_*(_+2*v)+g;else _=-s,M=Math.max(0,-(d*_+f)),p=-M*M+_*(_+2*v)+g;else _<=-C?(M=Math.max(0,-(-d*s+f)),_=M>0?-s:Math.min(Math.max(-s,-v),s),p=-M*M+_*(_+2*v)+g):_<=C?(M=0,_=Math.min(Math.max(-s,-v),s),p=_*(_+2*v)+g):(M=Math.max(0,-(d*s+f)),_=M>0?s:Math.min(Math.max(-s,-v),s),p=-M*M+_*(_+2*v)+g);else _=d>0?-s:s,M=Math.max(0,-(d*_+f)),p=-M*M+_*(_+2*v)+g;return i&&i.copy(this.direction).multiplyScalar(M).add(this.origin),o&&o.copy(zh).multiplyScalar(_).add(Np),p}intersectSphere(e,t){ko.subVectors(e.center,this.origin);let i=ko.dot(this.direction),o=ko.dot(ko)-i*i,s=e.radius*e.radius;if(o>s)return null;let d=Math.sqrt(s-o),f=i-d,v=i+d;return f<0&&v<0?null:f<0?this.at(v,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,s,d,f,v,g=1/this.direction.x,S=1/this.direction.y,M=1/this.direction.z,_=this.origin;return g>=0?(i=(e.min.x-_.x)*g,o=(e.max.x-_.x)*g):(i=(e.max.x-_.x)*g,o=(e.min.x-_.x)*g),S>=0?(s=(e.min.y-_.y)*S,d=(e.max.y-_.y)*S):(s=(e.max.y-_.y)*S,d=(e.min.y-_.y)*S),i>d||s>o||((s>i||i!==i)&&(i=s),(d<o||o!==o)&&(o=d),M>=0?(f=(e.min.z-_.z)*M,v=(e.max.z-_.z)*M):(f=(e.max.z-_.z)*M,v=(e.min.z-_.z)*M),i>v||f>o)||((f>i||i!==i)&&(i=f),(v<o||o!==o)&&(o=v),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,ko)!==null}intersectTriangle(e,t,i,o,s){Ip.subVectors(t,e),Gh.subVectors(i,e),Op.crossVectors(Ip,Gh);let d=this.direction.dot(Op),f;if(d>0){if(o)return null;f=1}else if(d<0)f=-1,d=-d;else return null;xa.subVectors(this.origin,e);let v=f*this.direction.dot(Gh.crossVectors(xa,Gh));if(v<0)return null;let g=f*this.direction.dot(Ip.cross(xa));if(g<0||v+g>d)return null;let S=-f*xa.dot(Op);return S<0?null:this.at(S/d,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Dr=new V,No=new V,Bp=new V,Io=new V,ll=new V,cl=new V,kx=new V,Up=new V,zp=new V,Gp=new V,wa=class r{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),o=new V),o.subVectors(i,t),Dr.subVectors(e,t),o.cross(Dr);let s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,i,o,s){Dr.subVectors(o,t),No.subVectors(i,t),Bp.subVectors(e,t);let d=Dr.dot(Dr),f=Dr.dot(No),v=Dr.dot(Bp),g=No.dot(No),S=No.dot(Bp),M=d*g-f*f;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new V),M===0)return s.set(-2,-1,-1);let _=1/M,p=(g*v-f*S)*_,C=(d*S-f*v)*_;return s.set(1-p-C,C,p)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,Io),Io.x>=0&&Io.y>=0&&Io.x+Io.y<=1}static getUV(e,t,i,o,s,d,f,v){return this.getBarycoord(e,t,i,o,Io),v.set(0,0),v.addScaledVector(s,Io.x),v.addScaledVector(d,Io.y),v.addScaledVector(f,Io.z),v}static isFrontFacing(e,t,i,o){return Dr.subVectors(i,t),No.subVectors(e,t),Dr.cross(No).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dr.subVectors(this.c,this.b),No.subVectors(this.a,this.b),Dr.cross(No).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new V),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new Fi),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,o,s){return r.getUV(e,this.a,this.b,this.c,t,i,o,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new V);let i=this.a,o=this.b,s=this.c,d,f;ll.subVectors(o,i),cl.subVectors(s,i),Up.subVectors(e,i);let v=ll.dot(Up),g=cl.dot(Up);if(v<=0&&g<=0)return t.copy(i);zp.subVectors(e,o);let S=ll.dot(zp),M=cl.dot(zp);if(S>=0&&M<=S)return t.copy(o);let _=v*M-S*g;if(_<=0&&v>=0&&S<=0)return d=v/(v-S),t.copy(i).addScaledVector(ll,d);Gp.subVectors(e,s);let p=ll.dot(Gp),C=cl.dot(Gp);if(C>=0&&p<=C)return t.copy(s);let R=p*g-v*C;if(R<=0&&g>=0&&C<=0)return f=g/(g-C),t.copy(i).addScaledVector(cl,f);let F=S*C-p*M;if(F<=0&&M-S>=0&&p-C>=0)return kx.subVectors(s,o),f=(M-S)/(M-S+(p-C)),t.copy(o).addScaledVector(kx,f);let E=1/(F+R+_);return d=R*E,f=_*E,t.copy(i).addScaledVector(ll,d).addScaledVector(cl,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Nx=new At,dl=new ya,Vp=new Di,ba=new V,Ma=new V,_a=new V,Hp=new V,Wp=new V,qp=new V,Vh=new V,Hh=new V,Wh=new V,qh=new et,Xh=new et,Yh=new et,Xp=new V,jh=new V,yi=class extends tn{constructor(e=new Jt,t=new ts){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,d=o.length;s<d;s++){let f=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){let i=this.geometry,o=this.material,s=this.matrixWorld;if(o===void 0||(i.boundingSphere===null&&i.computeBoundingSphere(),Vp.copy(i.boundingSphere),Vp.applyMatrix4(s),e.ray.intersectsSphere(Vp)===!1)||(Nx.copy(s).invert(),dl.copy(e.ray).applyMatrix4(Nx),i.boundingBox!==null&&dl.intersectsBox(i.boundingBox)===!1))return;let d;if(i.isBufferGeometry){let f=i.index,v=i.attributes.position,g=i.morphAttributes.position,S=i.morphTargetsRelative,M=i.attributes.uv,_=i.attributes.uv2,p=i.groups,C=i.drawRange;if(f!==null)if(Array.isArray(o))for(let R=0,F=p.length;R<F;R++){let E=p[R],x=o[E.materialIndex],H=Math.max(E.start,C.start),Y=Math.min(E.start+E.count,C.start+C.count);for(let q=H,k=Y;q<k;q+=3){let J=f.getX(q),he=f.getX(q+1),ue=f.getX(q+2);d=Kh(this,x,e,dl,v,g,S,M,_,J,he,ue),d&&(d.faceIndex=Math.floor(q/3),d.face.materialIndex=E.materialIndex,t.push(d))}}else{let R=Math.max(0,C.start),F=Math.min(f.count,C.start+C.count);for(let E=R,x=F;E<x;E+=3){let H=f.getX(E),Y=f.getX(E+1),q=f.getX(E+2);d=Kh(this,o,e,dl,v,g,S,M,_,H,Y,q),d&&(d.faceIndex=Math.floor(E/3),t.push(d))}}else if(v!==void 0)if(Array.isArray(o))for(let R=0,F=p.length;R<F;R++){let E=p[R],x=o[E.materialIndex],H=Math.max(E.start,C.start),Y=Math.min(E.start+E.count,C.start+C.count);for(let q=H,k=Y;q<k;q+=3){let J=q,he=q+1,ue=q+2;d=Kh(this,x,e,dl,v,g,S,M,_,J,he,ue),d&&(d.faceIndex=Math.floor(q/3),d.face.materialIndex=E.materialIndex,t.push(d))}}else{let R=Math.max(0,C.start),F=Math.min(v.count,C.start+C.count);for(let E=R,x=F;E<x;E+=3){let H=E,Y=E+1,q=E+2;d=Kh(this,o,e,dl,v,g,S,M,_,H,Y,q),d&&(d.faceIndex=Math.floor(E/3),t.push(d))}}}else i.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}};yi.prototype.isMesh=!0;function nE(r,e,t,i,o,s,d,f){let v;if(e.side===ln?v=i.intersectTriangle(d,s,o,!0,f):v=i.intersectTriangle(o,s,d,e.side!==Wr,f),v===null)return null;jh.copy(f),jh.applyMatrix4(r.matrixWorld);let g=t.ray.origin.distanceTo(jh);return g<t.near||g>t.far?null:{distance:g,point:jh.clone(),object:r}}function Kh(r,e,t,i,o,s,d,f,v,g,S,M){ba.fromBufferAttribute(o,g),Ma.fromBufferAttribute(o,S),_a.fromBufferAttribute(o,M);let _=r.morphTargetInfluences;if(e.morphTargets&&s&&_){Vh.set(0,0,0),Hh.set(0,0,0),Wh.set(0,0,0);for(let C=0,R=s.length;C<R;C++){let F=_[C],E=s[C];F!==0&&(Hp.fromBufferAttribute(E,g),Wp.fromBufferAttribute(E,S),qp.fromBufferAttribute(E,M),d?(Vh.addScaledVector(Hp,F),Hh.addScaledVector(Wp,F),Wh.addScaledVector(qp,F)):(Vh.addScaledVector(Hp.sub(ba),F),Hh.addScaledVector(Wp.sub(Ma),F),Wh.addScaledVector(qp.sub(_a),F)))}ba.add(Vh),Ma.add(Hh),_a.add(Wh)}r.isSkinnedMesh&&e.skinning&&(r.boneTransform(g,ba),r.boneTransform(S,Ma),r.boneTransform(M,_a));let p=nE(r,e,t,i,ba,Ma,_a,Xp);if(p){f&&(qh.fromBufferAttribute(f,g),Xh.fromBufferAttribute(f,S),Yh.fromBufferAttribute(f,M),p.uv=wa.getUV(Xp,ba,Ma,_a,qh,Xh,Yh,new et)),v&&(qh.fromBufferAttribute(v,g),Xh.fromBufferAttribute(v,S),Yh.fromBufferAttribute(v,M),p.uv2=wa.getUV(Xp,ba,Ma,_a,qh,Xh,Yh,new et));let C={a:g,b:S,c:M,normal:new V,materialIndex:0};wa.getNormal(ba,Ma,_a,C.normal),p.face=C}return p}var Ix=new At,Ox=new At,Zh=[],Vc=new yi,Hc=class extends yi{constructor(e,t,i){super(e,t),this.instanceMatrix=new _n(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,o=this.count;if(Vc.geometry=this.geometry,Vc.material=this.material,Vc.material!==void 0)for(let s=0;s<o;s++){this.getMatrixAt(s,Ix),Ox.multiplyMatrices(i,Ix),Vc.matrixWorld=Ox,Vc.raycast(e,Zh);for(let d=0,f=Zh.length;d<f;d++){let v=Zh[d];v.instanceId=s,v.object=this,t.push(v)}Zh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _n(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};Hc.prototype.isInstancedMesh=!0;var Bx=new V,Ux=new V,zx=new At,Yp=new ya,Jh=new Di,Oo=class extends tn{constructor(e=new Jt,t=new es){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.isBufferGeometry)if(e.index===null){let t=e.attributes.position,i=[0];for(let o=1,s=t.count;o<s;o++)Bx.fromBufferAttribute(t,o-1),Ux.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Bx.distanceTo(Ux);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){let i=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,d=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jh.copy(i.boundingSphere),Jh.applyMatrix4(o),Jh.radius+=s,e.ray.intersectsSphere(Jh)===!1)return;zx.copy(o).invert(),Yp.copy(e.ray).applyMatrix4(zx);let f=s/((this.scale.x+this.scale.y+this.scale.z)/3),v=f*f,g=new V,S=new V,M=new V,_=new V,p=this.isLineSegments?2:1;if(i.isBufferGeometry){let C=i.index,F=i.attributes.position;if(C!==null){let E=Math.max(0,d.start),x=Math.min(C.count,d.start+d.count);for(let H=E,Y=x-1;H<Y;H+=p){let q=C.getX(H),k=C.getX(H+1);if(g.fromBufferAttribute(F,q),S.fromBufferAttribute(F,k),Yp.distanceSqToSegment(g,S,_,M)>v)continue;_.applyMatrix4(this.matrixWorld);let he=e.ray.origin.distanceTo(_);he<e.near||he>e.far||t.push({distance:he,point:M.clone().applyMatrix4(this.matrixWorld),index:H,face:null,faceIndex:null,object:this})}}else{let E=Math.max(0,d.start),x=Math.min(F.count,d.start+d.count);for(let H=E,Y=x-1;H<Y;H+=p){if(g.fromBufferAttribute(F,H),S.fromBufferAttribute(F,H+1),Yp.distanceSqToSegment(g,S,_,M)>v)continue;_.applyMatrix4(this.matrixWorld);let k=e.ray.origin.distanceTo(_);k<e.near||k>e.far||t.push({distance:k,point:M.clone().applyMatrix4(this.matrixWorld),index:H,face:null,faceIndex:null,object:this})}}}else i.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,d=o.length;s<d;s++){let f=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};Oo.prototype.isLine=!0;var Wc=class extends Oo{constructor(e,t){super(e,t),this.type="LineLoop"}};Wc.prototype.isLineLoop=!0;var Gx=new V,Vx=new V,qc=class extends Oo{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.isBufferGeometry)if(e.index===null){let t=e.attributes.position,i=[];for(let o=0,s=t.count;o<s;o+=2)Gx.fromBufferAttribute(t,o),Vx.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Gx.distanceTo(Vx);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}};qc.prototype.isLineSegments=!0;var Xc=class extends Hn{constructor(e){super(),this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}};Xc.prototype.isPointsMaterial=!0;var Hx=new At,jp=new ya,Qh=new Di,$h=new V,Yc=class extends tn{constructor(e=new Jt,t=new Xc){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,o=this.matrixWorld,s=e.params.Points.threshold,d=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qh.copy(i.boundingSphere),Qh.applyMatrix4(o),Qh.radius+=s,e.ray.intersectsSphere(Qh)===!1)return;Hx.copy(o).invert(),jp.copy(e.ray).applyMatrix4(Hx);let f=s/((this.scale.x+this.scale.y+this.scale.z)/3),v=f*f;if(i.isBufferGeometry){let g=i.index,M=i.attributes.position;if(g!==null){let _=Math.max(0,d.start),p=Math.min(g.count,d.start+d.count);for(let C=_,R=p;C<R;C++){let F=g.getX(C);$h.fromBufferAttribute(M,F),Wx($h,F,v,o,e,t,this)}}else{let _=Math.max(0,d.start),p=Math.min(M.count,d.start+d.count);for(let C=_,R=p;C<R;C++)$h.fromBufferAttribute(M,C),Wx($h,C,v,o,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,d=o.length;s<d;s++){let f=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};Yc.prototype.isPoints=!0;function Wx(r,e,t,i,o,s,d){let f=jp.distanceSqToPoint(r);if(f<t){let v=new V;jp.closestPointToPoint(r,v),v.applyMatrix4(i);let g=o.ray.origin.distanceTo(v);if(g<o.near||g>o.far)return;s.push({distance:g,distanceToRay:Math.sqrt(f),point:v,index:e,face:null,object:d})}}var jc=class r{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lc,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=qi(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let o=0,s=this.stride;o<s;o++)this.array[e+o]=t.array[i+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new r(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};jc.prototype.isInterleavedBuffer=!0;var Rn=new V,hl=class r{constructor(e,t,i,o){this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=o===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Rn.x=this.getX(t),Rn.y=this.getY(t),Rn.z=this.getZ(t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.x=this.getX(t),Rn.y=this.getY(t),Rn.z=this.getZ(t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.x=this.getX(t),Rn.y=this.getY(t),Rn.z=this.getZ(t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,o){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=o,this}setXYZW(e,t,i,o,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=o,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let o=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return new _n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let o=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};hl.prototype.isInterleavedBufferAttribute=!0;var ul,Kc=new V,fl=new V,pl=new V,ml=new et,Zc=new et,Yx=new At,eu=new V,Jc=new V,tu=new V,qx=new et,Kp=new et,Xx=new et,Qc=class extends tn{constructor(e){if(super(),this.type="Sprite",ul===void 0){ul=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jc(t,5);ul.setIndex([0,1,2,0,2,3]),ul.setAttribute("position",new hl(i,3,0,!1)),ul.setAttribute("uv",new hl(i,2,3,!1))}this.geometry=ul,this.material=e!==void 0?e:new ns,this.center=new et(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fl.setFromMatrixScale(this.matrixWorld),Yx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fl.multiplyScalar(-pl.z);let i=this.material.rotation,o,s;i!==0&&(s=Math.cos(i),o=Math.sin(i));let d=this.center;nu(eu.set(-.5,-.5,0),pl,d,fl,o,s),nu(Jc.set(.5,-.5,0),pl,d,fl,o,s),nu(tu.set(.5,.5,0),pl,d,fl,o,s),qx.set(0,0),Kp.set(1,0),Xx.set(1,1);let f=e.ray.intersectTriangle(eu,Jc,tu,!1,Kc);if(f===null&&(nu(Jc.set(-.5,.5,0),pl,d,fl,o,s),Kp.set(0,1),f=e.ray.intersectTriangle(eu,tu,Jc,!1,Kc),f===null))return;let v=e.ray.origin.distanceTo(Kc);v<e.near||v>e.far||t.push({distance:v,point:Kc.clone(),uv:wa.getUV(Kc,eu,Jc,tu,qx,Kp,Xx,new et),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Qc.prototype.isSprite=!0;function nu(r,e,t,i,o,s){ml.subVectors(r,t).addScalar(.5).multiply(i),o!==void 0?(Zc.x=s*ml.x-o*ml.y,Zc.y=o*ml.x+s*ml.y):Zc.copy(ml),r.copy(e),r.x+=Zc.x,r.y+=Zc.y,r.applyMatrix4(Yx)}var gl=class extends Jt{constructor(e=1,t=1,i=1,o=1,s=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:s,depthSegments:d};let f=this;o=Math.floor(o),s=Math.floor(s),d=Math.floor(d);let v=[],g=[],S=[],M=[],_=0,p=0;C("z","y","x",-1,-1,i,t,e,d,s,0),C("z","y","x",1,-1,i,t,-e,d,s,1),C("x","z","y",1,1,e,i,t,o,d,2),C("x","z","y",1,-1,e,i,-t,o,d,3),C("x","y","z",1,-1,e,t,i,o,s,4),C("x","y","z",-1,-1,e,t,-i,o,s,5),this.setIndex(v),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(S,3)),this.setAttribute("uv",new Wt(M,2));function C(R,F,E,x,H,Y,q,k,J,he,ue){let Ee=Y/J,j=q/he,ye=Y/2,ie=q/2,me=k/2,pe=J+1,N=he+1,Oe=0,Xe=0,Ge=new V;for(let Je=0;Je<N;Je++){let Ke=Je*j-ie;for(let wt=0;wt<pe;wt++){let nt=wt*Ee-ye;Ge[R]=nt*x,Ge[F]=Ke*H,Ge[E]=me,g.push(Ge.x,Ge.y,Ge.z),Ge[R]=0,Ge[F]=0,Ge[E]=k>0?1:-1,S.push(Ge.x,Ge.y,Ge.z),M.push(wt/J),M.push(1-Je/he),Oe+=1}}for(let Je=0;Je<he;Je++)for(let Ke=0;Ke<J;Ke++){let wt=_+Ke+pe*Je,nt=_+Ke+pe*(Je+1),ne=_+(Ke+1)+pe*(Je+1),nn=_+(Ke+1)+pe*Je;v.push(wt,nt,nn),v.push(nt,ne,nn),Xe+=6}f.addGroup(p,Xe,ue),p+=Xe,_+=Oe}}};var vl,iu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vl===void 0&&(vl=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),vl.width=e.width,vl.height=e.height;let i=vl.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=vl}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}};var iE=0,Wn=class r extends Ci{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=xi,o=xi,s=ei,d=ua,f=Kn,v=fa,g=1,S=ma){super(),Object.defineProperty(this,"id",{value:iE++}),this.uuid=qi(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=d,this.anisotropy=g,this.format=f,this.internalFormat=null,this.type=v,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=S,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){let o=this.image;if(o.uuid===void 0&&(o.uuid=qi()),!t&&e.images[o.uuid]===void 0){let s;if(Array.isArray(o)){s=[];for(let d=0,f=o.length;d<f;d++)o[d].isDataTexture?s.push(Zp(o[d].image)):s.push(Zp(o[d]))}else s=Zp(o);e.images[o.uuid]={uuid:o.uuid,url:s}}i.image=o.uuid}return t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ja:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ja:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}};Wn.DEFAULT_IMAGE=void 0;Wn.DEFAULT_MAPPING=lp;Wn.prototype.isTexture=!0;function Zp(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?iu.getDataURL(r):r.data?{data:Array.prototype.slice.call(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fr=class extends Ci{constructor(e,t,i){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),i=i||{},this.texture=new Wn(void 0,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ei,this.depthBuffer=i.depthBuffer!==void 0?i.depthBuffer:!0,this.stencilBuffer=i.stencilBuffer!==void 0?i.stencilBuffer:!1,this.depthTexture=i.depthTexture!==void 0?i.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};Fr.prototype.isWebGLRenderTarget=!0;var xl=90,yl=1,ru=class extends tn{constructor(e,t,i){if(super(),this.type="CubeCamera",i.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=i;let o=new Vn(xl,yl,e,t);o.layers=this.layers,o.up.set(0,-1,0),o.lookAt(new V(1,0,0)),this.add(o);let s=new Vn(xl,yl,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new V(-1,0,0)),this.add(s);let d=new Vn(xl,yl,e,t);d.layers=this.layers,d.up.set(0,0,1),d.lookAt(new V(0,1,0)),this.add(d);let f=new Vn(xl,yl,e,t);f.layers=this.layers,f.up.set(0,0,-1),f.lookAt(new V(0,-1,0)),this.add(f);let v=new Vn(xl,yl,e,t);v.layers=this.layers,v.up.set(0,-1,0),v.lookAt(new V(0,0,1)),this.add(v);let g=new Vn(xl,yl,e,t);g.layers=this.layers,g.up.set(0,-1,0),g.lookAt(new V(0,0,-1)),this.add(g)}update(e,t){this.parent===null&&this.updateMatrixWorld();let i=this.renderTarget,[o,s,d,f,v,g]=this.children,S=e.xr.enabled,M=e.getRenderTarget();e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0),e.render(t,o),e.setRenderTarget(i,1),e.render(t,s),e.setRenderTarget(i,2),e.render(t,d),e.setRenderTarget(i,3),e.render(t,f),e.setRenderTarget(i,4),e.render(t,v),i.texture.generateMipmaps=_,e.setRenderTarget(i,5),e.render(t,g),e.setRenderTarget(M),e.xr.enabled=S}};var is=class extends Wn{constructor(e,t,i,o,s,d,f,v,g,S){e=e!==void 0?e:[],t=t!==void 0?t:js,f=f!==void 0?f:pa,super(e,t,i,o,s,d,f,v,g,S),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};is.prototype.isCubeTexture=!0;var rs=class extends Fr{constructor(e,t,i){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=i),super(e,e,t),t=t||{},this.texture=new is(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Kn,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new gl(5,5,5),s=new or({name:"CubemapFromEquirect",uniforms:Po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:qr});s.uniforms.tEquirect.value=t;let d=new yi(o,s),f=t.minFilter;return t.minFilter===ua&&(t.minFilter=ei),new ru(1,10,this).update(e,d),t.minFilter=f,d.geometry.dispose(),d.material.dispose(),this}clear(e,t,i,o){let s=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(t,i,o);e.setRenderTarget(s)}};rs.prototype.isWebGLCubeRenderTarget=!0;var $c=class extends Wn{constructor(e,t,i,o,s,d,f,v,g,S,M,_){super(null,d,f,v,g,S,o,s,M,_),this.image={data:e||null,width:t||1,height:i||1},this.magFilter=g!==void 0?g:In,this.minFilter=S!==void 0?S:In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};$c.prototype.isDataTexture=!0;function ou(){let r=null,e=!1,t=null,i=null;function o(s,d){t(s,d),i=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function jx(r,e){let t=e.isWebGL2,i=new WeakMap;function o(g,S){let M=g.array,_=g.usage,p=r.createBuffer();r.bindBuffer(S,p),r.bufferData(S,M,_),g.onUploadCallback();let C=r.FLOAT;return M instanceof Float32Array?C=r.FLOAT:M instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):M instanceof Uint16Array?g.isFloat16BufferAttribute?t?C=r.HALF_FLOAT:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):C=r.UNSIGNED_SHORT:M instanceof Int16Array?C=r.SHORT:M instanceof Uint32Array?C=r.UNSIGNED_INT:M instanceof Int32Array?C=r.INT:M instanceof Int8Array?C=r.BYTE:M instanceof Uint8Array&&(C=r.UNSIGNED_BYTE),{buffer:p,type:C,bytesPerElement:M.BYTES_PER_ELEMENT,version:g.version}}function s(g,S,M){let _=S.array,p=S.updateRange;r.bindBuffer(M,g),p.count===-1?r.bufferSubData(M,0,_):(t?r.bufferSubData(M,p.offset*_.BYTES_PER_ELEMENT,_,p.offset,p.count):r.bufferSubData(M,p.offset*_.BYTES_PER_ELEMENT,_.subarray(p.offset,p.offset+p.count)),p.count=-1)}function d(g){return g.isInterleavedBufferAttribute&&(g=g.data),i.get(g)}function f(g){g.isInterleavedBufferAttribute&&(g=g.data);let S=i.get(g);S&&(r.deleteBuffer(S.buffer),i.delete(g))}function v(g,S){if(g.isGLBufferAttribute){let _=i.get(g);(!_||_.version<g.version)&&i.set(g,{buffer:g.buffer,type:g.type,bytesPerElement:g.elementSize,version:g.version});return}g.isInterleavedBufferAttribute&&(g=g.data);let M=i.get(g);M===void 0?i.set(g,o(g,S)):M.version<g.version&&(s(M.buffer,g,S),M.version=g.version)}return{get:d,remove:f,update:v}}var Kx=`
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif
`;var Zx=`
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif
`;var Jx=`
#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif
`;var Qx=`
#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif
`;var $x=`
#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif
`;var ey=`
vec3 transformed = vec3( position );
`;var ty=`
vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif
`;var ny=`
vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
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
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif
`;var iy=`
#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif
`;var ry=`
#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
`;var oy=`
#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif
`;var ay=`
#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif
`;var sy=`
#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif
`;var ly=`
#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif
`;var cy=`
#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif
`;var dy=`
#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif
`;var hy=`
#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
`;var uy=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
`;var fy=`
#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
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
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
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
#endif
`;var py=`
vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif
`;var my=`
#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif
`;var gy=`
#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif
`;var vy=`
#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif
`;var xy=`
#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif
`;var yy=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var wy=`
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}
`;var by=`
#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif
`;var My=`
#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var _y=`
#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif
`;var Sy=`
#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif
`;var Ey=`
#ifdef USE_ENVMAP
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
#endif
`;var Ay=`
#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif
`;var Ty=`
#ifdef USE_FOG
	varying float fogDepth;
#endif
`;var Ly=`
#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif
`;var Ry=`
#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif
`;var Cy=`
#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}
`;var Dy=`
#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif
`;var Fy=`
#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif
`;var Py=`
vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif
`;var ky=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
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
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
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
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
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
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif
`;var Ny=`
#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif
`;var Iy=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Oy=`
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)
`;var By=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Uy=`
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)
`;var zy=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif
`;var Gy=`
struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
`;var Vy=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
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
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif
`;var Hy=`
#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif
`;var Wy=`
#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif
`;var qy=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif
`;var Xy=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif
`;var Yy=`
#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif
`;var jy=`
#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif
`;var Ky=`
#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif
`;var Zy=`
#ifdef USE_MAP
	uniform sampler2D map;
#endif
`;var Jy=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif
`;var Qy=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif
`;var $y=`
float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif
`;var ew=`
#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif
`;var tw=`
#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif
`;var nw=`
#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif
`;var iw=`
#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];
	#endif
#endif
`;var rw=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;
`;var ow=`
#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif
`;var aw=`
#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif
`;var sw=`
#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif
`;var lw=`
#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif
`;var cw=`
#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
`;var dw=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}
`;var hw=`
#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif
`;var uw=`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;var fw=`
#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif
`;var pw=`
#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif
`;var mw=`
float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif
`;var gw=`
#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif
`;var vw=`
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif
`;var xw=`
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif
`;var yw=`
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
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
`;var ww=`
float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}
`;var bw=`
#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif
`;var Mw=`
#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif
`;var _w=`
#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif
`;var Sw=`
#ifdef USE_SKINNING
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
#endif
`;var Ew=`
float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif
`;var Aw=`
#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif
`;var Tw=`
#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif
`;var Lw=`
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Rw=`
#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif
`;var Cw=`
#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif
`;var Dw=`
#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif
`;var Fw=`
#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif
`;var Pw=`
#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif
`;var kw=`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif
`;var Nw=`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif
`;var Iw=`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif
`;var Ow=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif
`;var Bw=`
uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}
`;var Uw=`
varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}
`;var zw=`
#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}
`;var Gw=`
varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}
`;var Vw=`
#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}
`;var Hw=`
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}
`;var Ww=`
#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}
`;var qw=`
#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}
`;var Xw=`
uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}
`;var Yw=`
varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}
`;var jw=`
uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}
`;var Kw=`
uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}
`;var Zw=`
uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var Jw=`
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}
`;var Qw=`
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var $w=`
#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}
`;var e1=`
#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var t1=`
#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}
`;var n1=`
#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var i1=`
#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}
`;var r1=`
#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var o1=`
#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}
`;var a1=`
#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`;var s1=`
#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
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
}
`;var l1=`
#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}
`;var c1=`
#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}
`;var d1=`
uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}
`;var h1=`
uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}
`;var u1=`
uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`;var f1=`
#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}
`;var p1=`
uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`;var m1=`
uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}
`;var Tt={alphamap_fragment:Kx,alphamap_pars_fragment:Zx,alphatest_fragment:Jx,aomap_fragment:Qx,aomap_pars_fragment:$x,begin_vertex:ey,beginnormal_vertex:ty,bsdfs:ny,bumpmap_pars_fragment:iy,clipping_planes_fragment:ry,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:ay,clipping_planes_vertex:sy,color_fragment:ly,color_pars_fragment:cy,color_pars_vertex:dy,color_vertex:hy,common:uy,cube_uv_reflection_fragment:fy,defaultnormal_vertex:py,displacementmap_pars_vertex:my,displacementmap_vertex:gy,emissivemap_fragment:vy,emissivemap_pars_fragment:xy,encodings_fragment:yy,encodings_pars_fragment:wy,envmap_fragment:by,envmap_common_pars_fragment:My,envmap_pars_fragment:_y,envmap_pars_vertex:Sy,envmap_physical_pars_fragment:Ny,envmap_vertex:Ey,fog_vertex:Ay,fog_pars_vertex:Ty,fog_fragment:Ly,fog_pars_fragment:Ry,gradientmap_pars_fragment:Cy,lightmap_fragment:Dy,lightmap_pars_fragment:Fy,lights_lambert_vertex:Py,lights_pars_begin:ky,lights_toon_fragment:Iy,lights_toon_pars_fragment:Oy,lights_phong_fragment:By,lights_phong_pars_fragment:Uy,lights_physical_fragment:zy,lights_physical_pars_fragment:Gy,lights_fragment_begin:Vy,lights_fragment_maps:Hy,lights_fragment_end:Wy,logdepthbuf_fragment:qy,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:Yy,logdepthbuf_vertex:jy,map_fragment:Ky,map_pars_fragment:Zy,map_particle_fragment:Jy,map_particle_pars_fragment:Qy,metalnessmap_fragment:$y,metalnessmap_pars_fragment:ew,morphnormal_vertex:tw,morphtarget_pars_vertex:nw,morphtarget_vertex:iw,normal_fragment_begin:rw,normal_fragment_maps:ow,normalmap_pars_fragment:aw,clearcoat_normal_fragment_begin:sw,clearcoat_normal_fragment_maps:lw,clearcoat_pars_fragment:cw,packing:dw,premultiplied_alpha_fragment:hw,project_vertex:uw,dithering_fragment:fw,dithering_pars_fragment:pw,roughnessmap_fragment:mw,roughnessmap_pars_fragment:gw,shadowmap_pars_fragment:vw,shadowmap_pars_vertex:xw,shadowmap_vertex:yw,shadowmask_pars_fragment:ww,skinbase_vertex:bw,skinning_pars_vertex:Mw,skinning_vertex:_w,skinnormal_vertex:Sw,specularmap_fragment:Ew,specularmap_pars_fragment:Aw,tonemapping_fragment:Tw,tonemapping_pars_fragment:Lw,transmissionmap_fragment:Rw,transmissionmap_pars_fragment:Cw,uv_pars_fragment:Dw,uv_pars_vertex:Fw,uv_vertex:Pw,uv2_pars_fragment:kw,uv2_pars_vertex:Nw,uv2_vertex:Iw,worldpos_vertex:Ow,background_frag:Bw,background_vert:Uw,cube_frag:zw,cube_vert:Gw,depth_frag:Vw,depth_vert:Hw,distanceRGBA_frag:Ww,distanceRGBA_vert:qw,equirect_frag:Xw,equirect_vert:Yw,linedashed_frag:jw,linedashed_vert:Kw,meshbasic_frag:Zw,meshbasic_vert:Jw,meshlambert_frag:Qw,meshlambert_vert:$w,meshmatcap_frag:e1,meshmatcap_vert:t1,meshtoon_frag:n1,meshtoon_vert:i1,meshphong_frag:r1,meshphong_vert:o1,meshphysical_frag:a1,meshphysical_vert:s1,normal_frag:l1,normal_vert:c1,points_frag:d1,points_vert:h1,shadow_frag:u1,shadow_vert:f1,sprite_frag:p1,sprite_vert:m1};var He={common:{diffuse:{value:new dt(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new Nn},uv2Transform:{value:new Nn},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new Nn}},sprite:{diffuse:{value:new dt(15658734)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new Nn}}};var ar={basic:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.fog,He.lights,{emissive:{value:new dt(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:ti([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:ti([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:ti([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new dt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:ti([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:ti([He.points,He.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:ti([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:ti([He.common,He.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:ti([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.normal_vert,fragmentShader:Tt.normal_frag},sprite:{uniforms:ti([He.sprite,He.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nn},t2D:{value:null}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},cube:{uniforms:ti([He.envmap,{opacity:{value:1}}]),vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:ti([He.common,He.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:ti([He.lights,He.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};ar.physical={uniforms:ti([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new et(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new dt(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};function g1(r,e,t,i,o){let s=new dt(0),d=0,f,v,g=null,S=0,M=null;function _(C,R,F,E){let x=R.isScene===!0?R.background:null;x&&x.isTexture&&(x=e.get(x));let H=r.xr,Y=H.getSession&&H.getSession();Y&&Y.environmentBlendMode==="additive"&&(x=null),x===null?p(s,d):x&&x.isColor&&(p(x,1),E=!0),(r.autoClear||E)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ks)?(v===void 0&&(v=new yi(new gl(1,1,1),new or({name:"BackgroundCubeMaterial",uniforms:Po(ar.cube.uniforms),vertexShader:ar.cube.vertexShader,fragmentShader:ar.cube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(q,k,J){this.matrixWorld.copyPosition(J.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(v)),v.material.uniforms.envMap.value=x,v.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x._needsFlipEnvMap?-1:1,(g!==x||S!==x.version||M!==r.toneMapping)&&(v.material.needsUpdate=!0,g=x,S=x.version,M=r.toneMapping),C.unshift(v,v.geometry,v.material,0,0,null)):x&&x.isTexture&&(f===void 0&&(f=new yi(new ol(2,2),new or({name:"BackgroundMaterial",uniforms:Po(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:Za,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=x,x.matrixAutoUpdate===!0&&x.updateMatrix(),f.material.uniforms.uvTransform.value.copy(x.matrix),(g!==x||S!==x.version||M!==r.toneMapping)&&(f.material.needsUpdate=!0,g=x,S=x.version,M=r.toneMapping),C.unshift(f,f.geometry,f.material,0,0,null))}function p(C,R){t.buffers.color.setClear(C.r,C.g,C.b,R,o)}return{getClearColor:function(){return s},setClearColor:function(C,R=1){s.set(C),d=R,p(s,d)},getClearAlpha:function(){return d},setClearAlpha:function(C){d=C,p(s,d)},render:_}}function v1(r,e,t,i){let o=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),d=i.isWebGL2||s!==null,f={},v=R(null),g=v;function S(ie,me,pe,N,Oe){let Xe=!1;if(d){let Ge=C(N,pe,me);g!==Ge&&(g=Ge,_(g.object)),Xe=F(N,Oe),Xe&&E(N,Oe)}else{let Ge=me.wireframe===!0;(g.geometry!==N.id||g.program!==pe.id||g.wireframe!==Ge)&&(g.geometry=N.id,g.program=pe.id,g.wireframe=Ge,Xe=!0)}ie.isInstancedMesh===!0&&(Xe=!0),Oe!==null&&t.update(Oe,r.ELEMENT_ARRAY_BUFFER),Xe&&(J(ie,me,pe,N),Oe!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Oe).buffer))}function M(){return i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function _(ie){return i.isWebGL2?r.bindVertexArray(ie):s.bindVertexArrayOES(ie)}function p(ie){return i.isWebGL2?r.deleteVertexArray(ie):s.deleteVertexArrayOES(ie)}function C(ie,me,pe){let N=pe.wireframe===!0,Oe=f[ie.id];Oe===void 0&&(Oe={},f[ie.id]=Oe);let Xe=Oe[me.id];Xe===void 0&&(Xe={},Oe[me.id]=Xe);let Ge=Xe[N];return Ge===void 0&&(Ge=R(M()),Xe[N]=Ge),Ge}function R(ie){let me=[],pe=[],N=[];for(let Oe=0;Oe<o;Oe++)me[Oe]=0,pe[Oe]=0,N[Oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:me,enabledAttributes:pe,attributeDivisors:N,object:ie,attributes:{},index:null}}function F(ie,me){let pe=g.attributes,N=ie.attributes,Oe=0;for(let Xe in N){let Ge=pe[Xe],Je=N[Xe];if(Ge===void 0||Ge.attribute!==Je||Ge.data!==Je.data)return!0;Oe++}return g.attributesNum!==Oe||g.index!==me}function E(ie,me){let pe={},N=ie.attributes,Oe=0;for(let Xe in N){let Ge=N[Xe],Je={};Je.attribute=Ge,Ge.data&&(Je.data=Ge.data),pe[Xe]=Je,Oe++}g.attributes=pe,g.attributesNum=Oe,g.index=me}function x(){let ie=g.newAttributes;for(let me=0,pe=ie.length;me<pe;me++)ie[me]=0}function H(ie){Y(ie,0)}function Y(ie,me){let pe=g.newAttributes,N=g.enabledAttributes,Oe=g.attributeDivisors;pe[ie]=1,N[ie]===0&&(r.enableVertexAttribArray(ie),N[ie]=1),Oe[ie]!==me&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](ie,me),Oe[ie]=me)}function q(){let ie=g.newAttributes,me=g.enabledAttributes;for(let pe=0,N=me.length;pe<N;pe++)me[pe]!==ie[pe]&&(r.disableVertexAttribArray(pe),me[pe]=0)}function k(ie,me,pe,N,Oe,Xe){i.isWebGL2===!0&&(pe===r.INT||pe===r.UNSIGNED_INT)?r.vertexAttribIPointer(ie,me,pe,Oe,Xe):r.vertexAttribPointer(ie,me,pe,N,Oe,Xe)}function J(ie,me,pe,N){if(i.isWebGL2===!1&&(ie.isInstancedMesh||N.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let Oe=N.attributes,Xe=pe.getAttributes(),Ge=me.defaultAttributeValues;for(let Je in Xe){let Ke=Xe[Je];if(Ke>=0){let wt=Oe[Je];if(wt!==void 0){let nt=wt.normalized,ne=wt.itemSize,nn=t.get(wt);if(nn===void 0)continue;let _t=nn.buffer,Nt=nn.type,ft=nn.bytesPerElement;if(wt.isInterleavedBufferAttribute){let St=wt.data,Mt=St.stride,Qt=wt.offset;St&&St.isInstancedInterleavedBuffer?(Y(Ke,St.meshPerAttribute),N._maxInstanceCount===void 0&&(N._maxInstanceCount=St.meshPerAttribute*St.count)):H(Ke),r.bindBuffer(r.ARRAY_BUFFER,_t),k(Ke,ne,Nt,nt,Mt*ft,Qt*ft)}else wt.isInstancedBufferAttribute?(Y(Ke,wt.meshPerAttribute),N._maxInstanceCount===void 0&&(N._maxInstanceCount=wt.meshPerAttribute*wt.count)):H(Ke),r.bindBuffer(r.ARRAY_BUFFER,_t),k(Ke,ne,Nt,nt,0,0)}else if(Je==="instanceMatrix"){let nt=t.get(ie.instanceMatrix);if(nt===void 0)continue;let ne=nt.buffer,nn=nt.type;Y(Ke+0,1),Y(Ke+1,1),Y(Ke+2,1),Y(Ke+3,1),r.bindBuffer(r.ARRAY_BUFFER,ne),r.vertexAttribPointer(Ke+0,4,nn,!1,64,0),r.vertexAttribPointer(Ke+1,4,nn,!1,64,16),r.vertexAttribPointer(Ke+2,4,nn,!1,64,32),r.vertexAttribPointer(Ke+3,4,nn,!1,64,48)}else if(Je==="instanceColor"){let nt=t.get(ie.instanceColor);if(nt===void 0)continue;let ne=nt.buffer,nn=nt.type;Y(Ke,1),r.bindBuffer(r.ARRAY_BUFFER,ne),r.vertexAttribPointer(Ke,3,nn,!1,12,0)}else if(Ge!==void 0){let nt=Ge[Je];if(nt!==void 0)switch(nt.length){case 2:r.vertexAttrib2fv(Ke,nt);break;case 3:r.vertexAttrib3fv(Ke,nt);break;case 4:r.vertexAttrib4fv(Ke,nt);break;default:r.vertexAttrib1fv(Ke,nt)}}}}q()}function he(){j();for(let ie in f){let me=f[ie];for(let pe in me){let N=me[pe];for(let Oe in N)p(N[Oe].object),delete N[Oe];delete me[pe]}delete f[ie]}}function ue(ie){if(f[ie.id]===void 0)return;let me=f[ie.id];for(let pe in me){let N=me[pe];for(let Oe in N)p(N[Oe].object),delete N[Oe];delete me[pe]}delete f[ie.id]}function Ee(ie){for(let me in f){let pe=f[me];if(pe[ie.id]===void 0)continue;let N=pe[ie.id];for(let Oe in N)p(N[Oe].object),delete N[Oe];delete pe[ie.id]}}function j(){ye(),g!==v&&(g=v,_(g.object))}function ye(){v.geometry=null,v.program=null,v.wireframe=!1}return{setup:S,reset:j,resetDefaultState:ye,dispose:he,releaseStatesOfGeometry:ue,releaseStatesOfProgram:Ee,initAttributes:x,enableAttribute:H,disableUnusedAttributes:q}}function x1(r,e,t,i){let o=i.isWebGL2,s;function d(g){s=g}function f(g,S){r.drawArrays(s,g,S),t.update(S,s,1)}function v(g,S,M){if(M===0)return;let _,p;if(o)_=r,p="drawArraysInstanced";else if(_=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[p](s,g,S,M),t.update(S,s,M)}this.setMode=d,this.render=f,this.renderInstances=v}function y1(r,e,t){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(k){if(k==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=typeof WebGL2RenderingContext!="undefined"&&r instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext!="undefined"&&r instanceof WebGL2ComputeRenderingContext,f=t.precision!==void 0?t.precision:"highp",v=s(f);v!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",v,"instead."),f=v);let g=t.logarithmicDepthBuffer===!0,S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),C=r.getParameter(r.MAX_VERTEX_ATTRIBS),R=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),F=r.getParameter(r.MAX_VARYING_VECTORS),E=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=M>0,H=d||e.has("OES_texture_float"),Y=x&&H,q=d?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:d,getMaxAnisotropy:o,getMaxPrecision:s,precision:f,logarithmicDepthBuffer:g,maxTextures:S,maxVertexTextures:M,maxTextureSize:_,maxCubemapSize:p,maxAttributes:C,maxVertexUniforms:R,maxVaryings:F,maxFragmentUniforms:E,vertexTextures:x,floatFragmentTextures:H,floatVertexTextures:Y,maxSamples:q}}function w1(r){let e=this,t=null,i=0,o=!1,s=!1,d=new Fi,f=new Nn,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(M,_,p){let C=M.length!==0||_||i!==0||o;return o=_,t=S(M,p,0),i=M.length,C},this.beginShadows=function(){s=!0,S(null)},this.endShadows=function(){s=!1,g()},this.setState=function(M,_,p){let C=M.clippingPlanes,R=M.clipIntersection,F=M.clipShadows,E=r.get(M);if(!o||C===null||C.length===0||s&&!F)s?S(null):g();else{let x=s?0:i,H=x*4,Y=E.clippingState||null;v.value=Y,Y=S(C,_,H,p);for(let q=0;q!==H;++q)Y[q]=t[q];E.clippingState=Y,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=x}};function g(){v.value!==t&&(v.value=t,v.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function S(M,_,p,C){let R=M!==null?M.length:0,F=null;if(R!==0){if(F=v.value,C!==!0||F===null){let E=p+R*4,x=_.matrixWorldInverse;f.getNormalMatrix(x),(F===null||F.length<E)&&(F=new Float32Array(E));for(let H=0,Y=p;H!==R;++H,Y+=4)d.copy(M[H]).applyMatrix4(x,f),d.normal.toArray(F,Y),F[Y+3]=d.constant}v.value=F,v.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,F}}function b1(r){let e=new WeakMap;function t(d,f){return f===cp?d.mapping=js:f===dp&&(d.mapping=Mc),d}function i(d){if(d&&d.isTexture){let f=d.mapping;if(f===cp||f===dp)if(e.has(d)){let v=e.get(d).texture;return t(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let g=r.getRenderTarget(),S=new rs(v.height/2);return S.fromEquirectangularTexture(r,d),e.set(d,S),r.setRenderTarget(g),d.addEventListener("dispose",o),t(S.texture,d.mapping)}else return null}}return d}function o(d){let f=d.target;f.removeEventListener("dispose",o);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function M1(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(i){let o=t(i);return o===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function _1(r,e,t,i){let o={},s=new WeakMap;function d(M){let _=M.target;_.index!==null&&e.remove(_.index);for(let C in _.attributes)e.remove(_.attributes[C]);_.removeEventListener("dispose",d),delete o[_.id];let p=s.get(_);p&&(e.remove(p),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function f(M,_){return o[_.id]===!0||(_.addEventListener("dispose",d),o[_.id]=!0,t.memory.geometries++),_}function v(M){let _=M.attributes;for(let C in _)e.update(_[C],r.ARRAY_BUFFER);let p=M.morphAttributes;for(let C in p){let R=p[C];for(let F=0,E=R.length;F<E;F++)e.update(R[F],r.ARRAY_BUFFER)}}function g(M){let _=[],p=M.index,C=M.attributes.position,R=0;if(p!==null){let x=p.array;R=p.version;for(let H=0,Y=x.length;H<Y;H+=3){let q=x[H+0],k=x[H+1],J=x[H+2];_.push(q,k,k,J,J,q)}}else{let x=C.array;R=C.version;for(let H=0,Y=x.length/3-1;H<Y;H+=3){let q=H+0,k=H+1,J=H+2;_.push(q,k,k,J,J,q)}}let F=new(Ph(_)>65535?$s:Qs)(_,1);F.version=R;let E=s.get(M);E&&e.remove(E),s.set(M,F)}function S(M){let _=s.get(M);if(_){let p=M.index;p!==null&&_.version<p.version&&g(M)}else g(M);return s.get(M)}return{get:f,update:v,getWireframeAttribute:S}}function S1(r,e,t,i){let o=i.isWebGL2,s;function d(_){s=_}let f,v;function g(_){f=_.type,v=_.bytesPerElement}function S(_,p){r.drawElements(s,p,f,_*v),t.update(p,s,1)}function M(_,p,C){if(C===0)return;let R,F;if(o)R=r,F="drawElementsInstanced";else if(R=e.get("ANGLE_instanced_arrays"),F="drawElementsInstancedANGLE",R===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}R[F](s,p,f,_*v,C),t.update(p,s,C)}this.setMode=d,this.setIndex=g,this.render=S,this.renderInstances=M}function E1(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,d,f){switch(t.calls++,d){case r.TRIANGLES:t.triangles+=f*(s/3);break;case r.LINES:t.lines+=f*(s/2);break;case r.LINE_STRIP:t.lines+=f*(s-1);break;case r.LINE_LOOP:t.lines+=f*s;break;case r.POINTS:t.points+=f*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function rE(r,e){return r[0]-e[0]}function oE(r,e){return Math.abs(e[1])-Math.abs(r[1])}function A1(r){let e={},t=new Float32Array(8),i=[];for(let s=0;s<8;s++)i[s]=[s,0];function o(s,d,f,v){let g=s.morphTargetInfluences,S=g===void 0?0:g.length,M=e[d.id];if(M===void 0){M=[];for(let F=0;F<S;F++)M[F]=[F,0];e[d.id]=M}for(let F=0;F<S;F++){let E=M[F];E[0]=F,E[1]=g[F]}M.sort(oE);for(let F=0;F<8;F++)F<S&&M[F][1]?(i[F][0]=M[F][0],i[F][1]=M[F][1]):(i[F][0]=Number.MAX_SAFE_INTEGER,i[F][1]=0);i.sort(rE);let _=f.morphTargets&&d.morphAttributes.position,p=f.morphNormals&&d.morphAttributes.normal,C=0;for(let F=0;F<8;F++){let E=i[F],x=E[0],H=E[1];x!==Number.MAX_SAFE_INTEGER&&H?(_&&d.getAttribute("morphTarget"+F)!==_[x]&&d.setAttribute("morphTarget"+F,_[x]),p&&d.getAttribute("morphNormal"+F)!==p[x]&&d.setAttribute("morphNormal"+F,p[x]),t[F]=H,C+=H):(_&&d.hasAttribute("morphTarget"+F)===!0&&d.deleteAttribute("morphTarget"+F),p&&d.hasAttribute("morphNormal"+F)===!0&&d.deleteAttribute("morphNormal"+F),t[F]=0)}let R=d.morphTargetsRelative?1:1-C;v.getUniforms().setValue(r,"morphTargetBaseInfluence",R),v.getUniforms().setValue(r,"morphTargetInfluences",t)}return{update:o}}function T1(r,e,t,i){let o=new WeakMap;function s(v){let g=i.render.frame,S=v.geometry,M=e.get(v,S);return o.get(M)!==g&&(e.update(M),o.set(M,g)),v.isInstancedMesh&&(v.hasEventListener("dispose",f)===!1&&v.addEventListener("dispose",f),t.update(v.instanceMatrix,r.ARRAY_BUFFER),v.instanceColor!==null&&t.update(v.instanceColor,r.ARRAY_BUFFER)),M}function d(){o=new WeakMap}function f(v){let g=v.target;g.removeEventListener("dispose",f),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:s,dispose:d}}var ed=class extends Wn{constructor(e=null,t=1,i=1,o=1){super(null),this.image={data:e,width:t,height:i,depth:o},this.magFilter=In,this.minFilter=In,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};ed.prototype.isDataTexture2DArray=!0;var os=class extends Wn{constructor(e=null,t=1,i=1,o=1){super(null),this.image={data:e,width:t,height:i,depth:o},this.magFilter=In,this.minFilter=In,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};os.prototype.isDataTexture3D=!0;var k1=new Wn,aE=new ed,sE=new os,N1=new is,L1=[],R1=[],C1=new Float32Array(16),D1=new Float32Array(9),F1=new Float32Array(4);function wl(r,e,t){let i=r[0];if(i<=0||i>0)return r;let o=e*t,s=L1[o];if(s===void 0&&(s=new Float32Array(o),L1[o]=s),e!==0){i.toArray(s,0);for(let d=1,f=0;d!==e;++d)f+=t,r[d].toArray(s,f)}return s}function wi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function li(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function I1(r,e){let t=R1[e];t===void 0&&(t=new Int32Array(e),R1[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function lE(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function cE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wi(t,e))return;r.uniform2fv(this.addr,e),li(t,e)}}function dE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wi(t,e))return;r.uniform3fv(this.addr,e),li(t,e)}}function hE(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wi(t,e))return;r.uniform4fv(this.addr,e),li(t,e)}}function uE(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(wi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),li(t,e)}else{if(wi(t,i))return;F1.set(i),r.uniformMatrix2fv(this.addr,!1,F1),li(t,i)}}function fE(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(wi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),li(t,e)}else{if(wi(t,i))return;D1.set(i),r.uniformMatrix3fv(this.addr,!1,D1),li(t,i)}}function pE(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(wi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),li(t,e)}else{if(wi(t,i))return;C1.set(i),r.uniformMatrix4fv(this.addr,!1,C1),li(t,i)}}function mE(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function gE(r,e){let t=this.cache;wi(t,e)||(r.uniform2iv(this.addr,e),li(t,e))}function vE(r,e){let t=this.cache;wi(t,e)||(r.uniform3iv(this.addr,e),li(t,e))}function xE(r,e){let t=this.cache;wi(t,e)||(r.uniform4iv(this.addr,e),li(t,e))}function yE(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function wE(r,e){let t=this.cache;wi(t,e)||(r.uniform2uiv(this.addr,e),li(t,e))}function bE(r,e){let t=this.cache;wi(t,e)||(r.uniform3uiv(this.addr,e),li(t,e))}function ME(r,e){let t=this.cache;wi(t,e)||(r.uniform4uiv(this.addr,e),li(t,e))}function _E(r,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(r.uniform1i(this.addr,o),i[0]=o),t.safeSetTexture2D(e||k1,o)}function SE(r,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(r.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||sE,o)}function EE(r,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(r.uniform1i(this.addr,o),i[0]=o),t.safeSetTextureCube(e||N1,o)}function AE(r,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(r.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||aE,o)}function TE(r){switch(r){case 5126:return lE;case 35664:return cE;case 35665:return dE;case 35666:return hE;case 35674:return uE;case 35675:return fE;case 35676:return pE;case 5124:case 35670:return mE;case 35667:case 35671:return gE;case 35668:case 35672:return vE;case 35669:case 35673:return xE;case 5125:return yE;case 36294:return wE;case 36295:return bE;case 36296:return ME;case 35678:case 36198:case 36298:case 36306:case 35682:return _E;case 35679:case 36299:case 36307:return SE;case 35680:case 36300:case 36308:case 36293:return EE;case 36289:case 36303:case 36311:case 36292:return AE}}function LE(r,e){r.uniform1fv(this.addr,e)}function RE(r,e){let t=wl(e,this.size,2);r.uniform2fv(this.addr,t)}function CE(r,e){let t=wl(e,this.size,3);r.uniform3fv(this.addr,t)}function DE(r,e){let t=wl(e,this.size,4);r.uniform4fv(this.addr,t)}function FE(r,e){let t=wl(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function PE(r,e){let t=wl(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function kE(r,e){let t=wl(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function NE(r,e){r.uniform1iv(this.addr,e)}function IE(r,e){r.uniform2iv(this.addr,e)}function OE(r,e){r.uniform3iv(this.addr,e)}function BE(r,e){r.uniform4iv(this.addr,e)}function UE(r,e){r.uniform1uiv(this.addr,e)}function zE(r,e){r.uniform2uiv(this.addr,e)}function GE(r,e){r.uniform3uiv(this.addr,e)}function VE(r,e){r.uniform4uiv(this.addr,e)}function HE(r,e,t){let i=e.length,o=I1(t,i);r.uniform1iv(this.addr,o);for(let s=0;s!==i;++s)t.safeSetTexture2D(e[s]||k1,o[s])}function WE(r,e,t){let i=e.length,o=I1(t,i);r.uniform1iv(this.addr,o);for(let s=0;s!==i;++s)t.safeSetTextureCube(e[s]||N1,o[s])}function qE(r){switch(r){case 5126:return LE;case 35664:return RE;case 35665:return CE;case 35666:return DE;case 35674:return FE;case 35675:return PE;case 35676:return kE;case 5124:case 35670:return NE;case 35667:case 35671:return IE;case 35668:case 35672:return OE;case 35669:case 35673:return BE;case 5125:return UE;case 36294:return zE;case 36295:return GE;case 36296:return VE;case 35678:case 36198:case 36298:case 36306:case 35682:return HE;case 35680:case 36300:case 36308:case 36293:return WE}}function XE(r,e,t){this.id=r,this.addr=t,this.cache=[],this.setValue=TE(e.type)}function O1(r,e,t){this.id=r,this.addr=t,this.cache=[],this.size=e.size,this.setValue=qE(e.type)}O1.prototype.updateCache=function(r){let e=this.cache;r instanceof Float32Array&&e.length!==r.length&&(this.cache=new Float32Array(r.length)),li(e,r)};function B1(r){this.id=r,this.seq=[],this.map={}}B1.prototype.setValue=function(r,e,t){let i=this.seq;for(let o=0,s=i.length;o!==s;++o){let d=i[o];d.setValue(r,e[d.id],t)}};var Jp=/(\w+)(\])?(\[|\.)?/g;function P1(r,e){r.seq.push(e),r.map[e.id]=e}function YE(r,e,t){let i=r.name,o=i.length;for(Jp.lastIndex=0;;){let s=Jp.exec(i),d=Jp.lastIndex,f=s[1],v=s[2]==="]",g=s[3];if(v&&(f=f|0),g===void 0||g==="["&&d+2===o){P1(t,g===void 0?new XE(f,r,e):new O1(f,r,e));break}else{let M=t.map[f];M===void 0&&(M=new B1(f),P1(t,M)),t=M}}}function Zr(r,e){this.seq=[],this.map={};let t=r.getProgramParameter(e,r.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let o=r.getActiveUniform(e,i),s=r.getUniformLocation(e,o.name);YE(o,s,this)}}Zr.prototype.setValue=function(r,e,t,i){let o=this.map[e];o!==void 0&&o.setValue(r,t,i)};Zr.prototype.setOptional=function(r,e,t){let i=e[t];i!==void 0&&this.setValue(r,t,i)};Zr.upload=function(r,e,t,i){for(let o=0,s=e.length;o!==s;++o){let d=e[o],f=t[d.id];f.needsUpdate!==!1&&d.setValue(r,f.value,i)}};Zr.seqWithValue=function(r,e){let t=[];for(let i=0,o=r.length;i!==o;++i){let s=r[i];s.id in e&&t.push(s)}return t};function Qp(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var jE=0;function KE(r){let e=r.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function W1(r){switch(r){case ma:return["Linear","( value )"];case Ah:return["sRGB","( value )"];case mx:return["RGBE","( value )"];case vx:return["RGBM","( value, 7.0 )"];case xx:return["RGBM","( value, 16.0 )"];case yx:return["RGBD","( value, 256.0 )"];case px:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case gx:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function U1(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),o=r.getShaderInfoLog(e).trim();if(i&&o==="")return"";let s=r.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+o+KE(s)}function td(r,e){let t=W1(e);return"vec4 "+r+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function ZE(r,e){let t=W1(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function JE(r,e){let t;switch(e){case xv:t="Linear";break;case yv:t="Reinhard";break;case wv:t="OptimizedCineon";break;case bv:t="ACESFilmic";break;case Mv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function QE(r){return[r.extensionDerivatives||r.envMapCubeUV||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(nd).join(`
`)}function $E(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eA(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){let d=r.getActiveAttrib(e,o).name;t[d]=r.getAttribLocation(e,d)}return t}function nd(r){return r!==""}function z1(r,e){return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function G1(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tA=/^[ \t]*#include +<([\w\d./]+)>/gm;function $p(r){return r.replace(tA,nA)}function nA(r,e){let t=Tt[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return $p(t)}var iA=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,rA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function V1(r){return r.replace(rA,q1).replace(iA,oA)}function oA(r,e,t,i){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),q1(r,e,t,i)}function q1(r,e,t,i){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function H1(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function aA(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Qg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ka&&(e="SHADOWMAP_TYPE_VSM"),e}function sA(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case js:case Mc:e="ENVMAP_TYPE_CUBE";break;case Ks:case _c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lA(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Mc:case _c:e="ENVMAP_MODE_REFRACTION";break}return e}function cA(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ys:e="ENVMAP_BLENDING_MULTIPLY";break;case gv:e="ENVMAP_BLENDING_MIX";break;case vv:e="ENVMAP_BLENDING_ADD";break}return e}function X1(r,e,t,i){let o=r.getContext(),s=t.defines,d=t.vertexShader,f=t.fragmentShader,v=aA(t),g=sA(t),S=lA(t),M=cA(t),_=r.gammaFactor>0?r.gammaFactor:1,p=t.isWebGL2?"":QE(t),C=$E(s),R=o.createProgram(),F,E,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=[C].filter(nd).join(`
`),F.length>0&&(F+=`
`),E=[p,C].filter(nd).join(`
`),E.length>0&&(E+=`
`)):(F=[H1(t),"#define SHADER_NAME "+t.shaderName,C,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+_,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+S:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+v:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nd).join(`
`),E=[p,H1(t),"#define SHADER_NAME "+t.shaderName,C,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+S:"",t.envMap?"#define "+M:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+v:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ha?"#define TONE_MAPPING":"",t.toneMapping!==ha?Tt.tonemapping_pars_fragment:"",t.toneMapping!==ha?JE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",Tt.encodings_pars_fragment,t.map?td("mapTexelToLinear",t.mapEncoding):"",t.matcap?td("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?td("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?td("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?td("lightMapTexelToLinear",t.lightMapEncoding):"",ZE("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nd).join(`
`)),d=$p(d),d=z1(d,t),d=G1(d,t),f=$p(f),f=z1(f,t),f=G1(f,t),d=V1(d),f=V1(f),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,F=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,E=["#define varying in",t.glslVersion===_p?"":"out highp vec4 pc_fragColor;",t.glslVersion===_p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let H=x+F+d,Y=x+E+f,q=Qp(o,o.VERTEX_SHADER,H),k=Qp(o,o.FRAGMENT_SHADER,Y);if(o.attachShader(R,q),o.attachShader(R,k),t.index0AttributeName!==void 0?o.bindAttribLocation(R,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(R,0,"position"),o.linkProgram(R),r.debug.checkShaderErrors){let ue=o.getProgramInfoLog(R).trim(),Ee=o.getShaderInfoLog(q).trim(),j=o.getShaderInfoLog(k).trim(),ye=!0,ie=!0;if(o.getProgramParameter(R,o.LINK_STATUS)===!1){ye=!1;let me=U1(o,q,"vertex"),pe=U1(o,k,"fragment");console.error("THREE.WebGLProgram: shader error: ",o.getError(),"gl.VALIDATE_STATUS",o.getProgramParameter(R,o.VALIDATE_STATUS),"gl.getProgramInfoLog",ue,me,pe)}else ue!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",ue):(Ee===""||j==="")&&(ie=!1);ie&&(this.diagnostics={runnable:ye,programLog:ue,vertexShader:{log:Ee,prefix:F},fragmentShader:{log:j,prefix:E}})}o.deleteShader(q),o.deleteShader(k);let J;this.getUniforms=function(){return J===void 0&&(J=new Zr(o,R)),J};let he;return this.getAttributes=function(){return he===void 0&&(he=eA(o,R)),he},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(R),this.program=void 0},this.name=t.shaderName,this.id=jE++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=q,this.fragmentShader=k,this}function Y1(r,e,t,i,o,s){let d=[],f=i.isWebGL2,v=i.logarithmicDepthBuffer,g=i.floatVertexTextures,S=i.maxVertexUniforms,M=i.vertexTextures,_=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},C=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function R(k){let he=k.skeleton.bones;if(g)return 1024;{let Ee=Math.floor((S-20)/4),j=Math.min(Ee,he.length);return j<he.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+he.length+" bones. This GPU supports "+j+"."),0):j}}function F(k){let J;return k&&k.isTexture?J=k.encoding:k&&k.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),J=k.texture.encoding):J=ma,J}function E(k,J,he,ue,Ee){let j=ue.fog,ye=k.isMeshStandardMaterial?ue.environment:null,ie=e.get(k.envMap||ye),me=p[k.type],pe=Ee.isSkinnedMesh?R(Ee):0;k.precision!==null&&(_=i.getMaxPrecision(k.precision),_!==k.precision&&console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",_,"instead."));let N,Oe;if(me){let Je=ar[me];N=Je.vertexShader,Oe=Je.fragmentShader}else N=k.vertexShader,Oe=k.fragmentShader;let Xe=r.getRenderTarget();return{isWebGL2:f,shaderID:me,shaderName:k.type,vertexShader:N,fragmentShader:Oe,defines:k.defines,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:_,instancing:Ee.isInstancedMesh===!0,instancingColor:Ee.isInstancedMesh===!0&&Ee.instanceColor!==null,supportsVertexTextures:M,outputEncoding:Xe!==null?F(Xe.texture):r.outputEncoding,map:!!k.map,mapEncoding:F(k.map),matcap:!!k.matcap,matcapEncoding:F(k.matcap),envMap:!!ie,envMapMode:ie&&ie.mapping,envMapEncoding:F(ie),envMapCubeUV:!!ie&&(ie.mapping===Ks||ie.mapping===_c),lightMap:!!k.lightMap,lightMapEncoding:F(k.lightMap),aoMap:!!k.aoMap,emissiveMap:!!k.emissiveMap,emissiveMapEncoding:F(k.emissiveMap),bumpMap:!!k.bumpMap,normalMap:!!k.normalMap,objectSpaceNormalMap:k.normalMapType===Mx,tangentSpaceNormalMap:k.normalMapType===Th,clearcoatMap:!!k.clearcoatMap,clearcoatRoughnessMap:!!k.clearcoatRoughnessMap,clearcoatNormalMap:!!k.clearcoatNormalMap,displacementMap:!!k.displacementMap,roughnessMap:!!k.roughnessMap,metalnessMap:!!k.metalnessMap,specularMap:!!k.specularMap,alphaMap:!!k.alphaMap,gradientMap:!!k.gradientMap,sheen:!!k.sheen,transmissionMap:!!k.transmissionMap,combine:k.combine,vertexTangents:k.normalMap&&k.vertexTangents,vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&Ee.geometry&&Ee.geometry.attributes.color&&Ee.geometry.attributes.color.itemSize===4,vertexUvs:!!k.map||!!k.bumpMap||!!k.normalMap||!!k.specularMap||!!k.alphaMap||!!k.emissiveMap||!!k.roughnessMap||!!k.metalnessMap||!!k.clearcoatMap||!!k.clearcoatRoughnessMap||!!k.clearcoatNormalMap||!!k.displacementMap||!!k.transmissionMap,uvsVertexOnly:!(k.map||k.bumpMap||k.normalMap||k.specularMap||k.alphaMap||k.emissiveMap||k.roughnessMap||k.metalnessMap||k.clearcoatNormalMap||k.transmissionMap)&&!!k.displacementMap,fog:!!j,useFog:k.fog,fogExp2:j&&j.isFogExp2,flatShading:!!k.flatShading,sizeAttenuation:k.sizeAttenuation,logarithmicDepthBuffer:v,skinning:k.skinning&&pe>0,maxBones:pe,useVertexTexture:g,morphTargets:k.morphTargets,morphNormals:k.morphNormals,numDirLights:J.directional.length,numPointLights:J.point.length,numSpotLights:J.spot.length,numRectAreaLights:J.rectArea.length,numHemiLights:J.hemi.length,numDirLightShadows:J.directionalShadowMap.length,numPointLightShadows:J.pointShadowMap.length,numSpotLightShadows:J.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:k.dithering,shadowMapEnabled:r.shadowMap.enabled&&he.length>0,shadowMapType:r.shadowMap.type,toneMapping:k.toneMapped?r.toneMapping:ha,physicallyCorrectLights:r.physicallyCorrectLights,premultipliedAlpha:k.premultipliedAlpha,alphaTest:k.alphaTest,doubleSided:k.side===Wr,flipSided:k.side===ln,depthPacking:k.depthPacking!==void 0?k.depthPacking:!1,index0AttributeName:k.index0AttributeName,extensionDerivatives:k.extensions&&k.extensions.derivatives,extensionFragDepth:k.extensions&&k.extensions.fragDepth,extensionDrawBuffers:k.extensions&&k.extensions.drawBuffers,extensionShaderTextureLOD:k.extensions&&k.extensions.shaderTextureLOD,rendererExtensionFragDepth:f||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||t.has("EXT_shader_texture_lod"),customProgramCacheKey:k.customProgramCacheKey()}}function x(k){let J=[];if(k.shaderID?J.push(k.shaderID):(J.push(k.fragmentShader),J.push(k.vertexShader)),k.defines!==void 0)for(let he in k.defines)J.push(he),J.push(k.defines[he]);if(k.isRawShaderMaterial===!1){for(let he=0;he<C.length;he++)J.push(k[C[he]]);J.push(r.outputEncoding),J.push(r.gammaFactor)}return J.push(k.customProgramCacheKey),J.join()}function H(k){let J=p[k.type],he;if(J){let ue=ar[J];he=Dx.clone(ue.uniforms)}else he=k.uniforms;return he}function Y(k,J){let he;for(let ue=0,Ee=d.length;ue<Ee;ue++){let j=d[ue];if(j.cacheKey===J){he=j,++he.usedTimes;break}}return he===void 0&&(he=new X1(r,J,k,o),d.push(he)),he}function q(k){if(--k.usedTimes===0){let J=d.indexOf(k);d[J]=d[d.length-1],d.pop(),k.destroy()}}return{getParameters:E,getProgramCacheKey:x,getUniforms:H,acquireProgram:Y,releaseProgram:q,programs:d}}function j1(){let r=new WeakMap;function e(s){let d=r.get(s);return d===void 0&&(d={},r.set(s,d)),d}function t(s){r.delete(s)}function i(s,d,f){r.get(s)[d]=f}function o(){r=new WeakMap}return{get:e,remove:t,update:i,dispose:o}}function dA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.program!==e.program?r.program.id-e.program.id:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function hA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function K1(r){let e=[],t=0,i=[],o=[],s={id:-1};function d(){t=0,i.length=0,o.length=0}function f(_,p,C,R,F,E){let x=e[t],H=r.get(C);return x===void 0?(x={id:_.id,object:_,geometry:p,material:C,program:H.program||s,groupOrder:R,renderOrder:_.renderOrder,z:F,group:E},e[t]=x):(x.id=_.id,x.object=_,x.geometry=p,x.material=C,x.program=H.program||s,x.groupOrder=R,x.renderOrder=_.renderOrder,x.z=F,x.group=E),t++,x}function v(_,p,C,R,F,E){let x=f(_,p,C,R,F,E);(C.transparent===!0?o:i).push(x)}function g(_,p,C,R,F,E){let x=f(_,p,C,R,F,E);(C.transparent===!0?o:i).unshift(x)}function S(_,p){i.length>1&&i.sort(_||dA),o.length>1&&o.sort(p||hA)}function M(){for(let _=t,p=e.length;_<p;_++){let C=e[_];if(C.id===null)break;C.id=null,C.object=null,C.geometry=null,C.material=null,C.program=null,C.group=null}}return{opaque:i,transparent:o,init:d,push:v,unshift:g,finish:M,sort:S}}function Z1(r){let e=new WeakMap;function t(o,s){let d;return e.has(o)===!1?(d=new K1(r),e.set(o,[d])):s>=e.get(o).length?(d=new K1(r),e.get(o).push(d)):d=e.get(o)[s],d}function i(){e=new WeakMap}return{get:t,dispose:i}}function uA(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new dt};break;case"SpotLight":t={position:new V,direction:new V,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new V,halfWidth:new V,halfHeight:new V};break}return r[e.id]=t,t}}}function fA(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var pA=0;function mA(r,e){return(e.castShadow?1:0)-(r.castShadow?1:0)}function J1(r,e){let t=new uA,i=fA(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let S=0;S<9;S++)o.probe.push(new V);let s=new V,d=new At,f=new At;function v(S){let M=0,_=0,p=0;for(let J=0;J<9;J++)o.probe[J].set(0,0,0);let C=0,R=0,F=0,E=0,x=0,H=0,Y=0,q=0;S.sort(mA);for(let J=0,he=S.length;J<he;J++){let ue=S[J],Ee=ue.color,j=ue.intensity,ye=ue.distance,ie=ue.shadow&&ue.shadow.map?ue.shadow.map.texture:null;if(ue.isAmbientLight)M+=Ee.r*j,_+=Ee.g*j,p+=Ee.b*j;else if(ue.isLightProbe)for(let me=0;me<9;me++)o.probe[me].addScaledVector(ue.sh.coefficients[me],j);else if(ue.isDirectionalLight){let me=t.get(ue);if(me.color.copy(ue.color).multiplyScalar(ue.intensity),ue.castShadow){let pe=ue.shadow,N=i.get(ue);N.shadowBias=pe.bias,N.shadowNormalBias=pe.normalBias,N.shadowRadius=pe.radius,N.shadowMapSize=pe.mapSize,o.directionalShadow[C]=N,o.directionalShadowMap[C]=ie,o.directionalShadowMatrix[C]=ue.shadow.matrix,H++}o.directional[C]=me,C++}else if(ue.isSpotLight){let me=t.get(ue);if(me.position.setFromMatrixPosition(ue.matrixWorld),me.color.copy(Ee).multiplyScalar(j),me.distance=ye,me.coneCos=Math.cos(ue.angle),me.penumbraCos=Math.cos(ue.angle*(1-ue.penumbra)),me.decay=ue.decay,ue.castShadow){let pe=ue.shadow,N=i.get(ue);N.shadowBias=pe.bias,N.shadowNormalBias=pe.normalBias,N.shadowRadius=pe.radius,N.shadowMapSize=pe.mapSize,o.spotShadow[F]=N,o.spotShadowMap[F]=ie,o.spotShadowMatrix[F]=ue.shadow.matrix,q++}o.spot[F]=me,F++}else if(ue.isRectAreaLight){let me=t.get(ue);me.color.copy(Ee).multiplyScalar(j),me.halfWidth.set(ue.width*.5,0,0),me.halfHeight.set(0,ue.height*.5,0),o.rectArea[E]=me,E++}else if(ue.isPointLight){let me=t.get(ue);if(me.color.copy(ue.color).multiplyScalar(ue.intensity),me.distance=ue.distance,me.decay=ue.decay,ue.castShadow){let pe=ue.shadow,N=i.get(ue);N.shadowBias=pe.bias,N.shadowNormalBias=pe.normalBias,N.shadowRadius=pe.radius,N.shadowMapSize=pe.mapSize,N.shadowCameraNear=pe.camera.near,N.shadowCameraFar=pe.camera.far,o.pointShadow[R]=N,o.pointShadowMap[R]=ie,o.pointShadowMatrix[R]=ue.shadow.matrix,Y++}o.point[R]=me,R++}else if(ue.isHemisphereLight){let me=t.get(ue);me.skyColor.copy(ue.color).multiplyScalar(j),me.groundColor.copy(ue.groundColor).multiplyScalar(j),o.hemi[x]=me,x++}}E>0&&(e.isWebGL2?(o.rectAreaLTC1=He.LTC_FLOAT_1,o.rectAreaLTC2=He.LTC_FLOAT_2):r.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=He.LTC_FLOAT_1,o.rectAreaLTC2=He.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=He.LTC_HALF_1,o.rectAreaLTC2=He.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=M,o.ambient[1]=_,o.ambient[2]=p;let k=o.hash;(k.directionalLength!==C||k.pointLength!==R||k.spotLength!==F||k.rectAreaLength!==E||k.hemiLength!==x||k.numDirectionalShadows!==H||k.numPointShadows!==Y||k.numSpotShadows!==q)&&(o.directional.length=C,o.spot.length=F,o.rectArea.length=E,o.point.length=R,o.hemi.length=x,o.directionalShadow.length=H,o.directionalShadowMap.length=H,o.pointShadow.length=Y,o.pointShadowMap.length=Y,o.spotShadow.length=q,o.spotShadowMap.length=q,o.directionalShadowMatrix.length=H,o.pointShadowMatrix.length=Y,o.spotShadowMatrix.length=q,k.directionalLength=C,k.pointLength=R,k.spotLength=F,k.rectAreaLength=E,k.hemiLength=x,k.numDirectionalShadows=H,k.numPointShadows=Y,k.numSpotShadows=q,o.version=pA++)}function g(S,M){let _=0,p=0,C=0,R=0,F=0,E=M.matrixWorldInverse;for(let x=0,H=S.length;x<H;x++){let Y=S[x];if(Y.isDirectionalLight){let q=o.directional[_];q.direction.setFromMatrixPosition(Y.matrixWorld),s.setFromMatrixPosition(Y.target.matrixWorld),q.direction.sub(s),q.direction.transformDirection(E),_++}else if(Y.isSpotLight){let q=o.spot[C];q.position.setFromMatrixPosition(Y.matrixWorld),q.position.applyMatrix4(E),q.direction.setFromMatrixPosition(Y.matrixWorld),s.setFromMatrixPosition(Y.target.matrixWorld),q.direction.sub(s),q.direction.transformDirection(E),C++}else if(Y.isRectAreaLight){let q=o.rectArea[R];q.position.setFromMatrixPosition(Y.matrixWorld),q.position.applyMatrix4(E),f.identity(),d.copy(Y.matrixWorld),d.premultiply(E),f.extractRotation(d),q.halfWidth.set(Y.width*.5,0,0),q.halfHeight.set(0,Y.height*.5,0),q.halfWidth.applyMatrix4(f),q.halfHeight.applyMatrix4(f),R++}else if(Y.isPointLight){let q=o.point[p];q.position.setFromMatrixPosition(Y.matrixWorld),q.position.applyMatrix4(E),p++}else if(Y.isHemisphereLight){let q=o.hemi[F];q.direction.setFromMatrixPosition(Y.matrixWorld),q.direction.transformDirection(E),q.direction.normalize(),F++}}}return{setup:v,setupView:g,state:o}}function Q1(r,e){let t=new J1(r,e),i=[],o=[];function s(){i.length=0,o.length=0}function d(M){i.push(M)}function f(M){o.push(M)}function v(){t.setup(i)}function g(M){t.setupView(i,M)}return{init:s,state:{lightsArray:i,shadowsArray:o,lights:t},setupLights:v,setupLightsView:g,pushLight:d,pushShadow:f}}function $1(r,e){let t=new WeakMap;function i(s,d=0){let f;return t.has(s)===!1?(f=new Q1(r,e),t.set(s,[f])):d>=t.get(s).length?(f=new Q1(r,e),t.get(s).push(f)):f=t.get(s)[d],f}function o(){t=new WeakMap}return{get:i,dispose:o}}var id=class extends Hn{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=wx,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};id.prototype.isMeshDepthMaterial=!0;var rd=class extends Hn{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new V,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};rd.prototype.isMeshDistanceMaterial=!0;var eb=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}
`;var tb=`
void main() {
	gl_Position = vec4( position, 1.0 );
}
`;function nb(r,e,t){let i=new jr,o=new et,s=new et,d=new Ot,f=[],v=[],g={},S=t.maxTextureSize,M={0:ln,1:Za,2:Wr},_=new or({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:tb,fragmentShader:eb}),p=_.clone();p.defines.HORIZONTAL_PASS=1;let C=new Jt;C.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new yi(C,_),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh,this.render=function(k,J,he){if(F.enabled===!1||F.autoUpdate===!1&&F.needsUpdate===!1||k.length===0)return;let ue=r.getRenderTarget(),Ee=r.getActiveCubeFace(),j=r.getActiveMipmapLevel(),ye=r.state;ye.setBlending(qr),ye.buffers.color.setClear(1,1,1,1),ye.buffers.depth.setTest(!0),ye.setScissorTest(!1);for(let ie=0,me=k.length;ie<me;ie++){let pe=k[ie],N=pe.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;o.copy(N.mapSize);let Oe=N.getFrameExtents();if(o.multiply(Oe),s.copy(N.mapSize),(o.x>S||o.y>S)&&(o.x>S&&(s.x=Math.floor(S/Oe.x),o.x=s.x*Oe.x,N.mapSize.x=s.x),o.y>S&&(s.y=Math.floor(S/Oe.y),o.y=s.y*Oe.y,N.mapSize.y=s.y)),N.map===null&&!N.isPointLightShadow&&this.type===Ka){let Ge={minFilter:ei,magFilter:ei,format:Kn};N.map=new Fr(o.x,o.y,Ge),N.map.texture.name=pe.name+".shadowMap",N.mapPass=new Fr(o.x,o.y,Ge),N.camera.updateProjectionMatrix()}if(N.map===null){let Ge={minFilter:In,magFilter:In,format:Kn};N.map=new Fr(o.x,o.y,Ge),N.map.texture.name=pe.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();let Xe=N.getViewportCount();for(let Ge=0;Ge<Xe;Ge++){let Je=N.getViewport(Ge);d.set(s.x*Je.x,s.y*Je.y,s.x*Je.z,s.y*Je.w),ye.viewport(d),N.updateMatrices(pe,Ge),i=N.getFrustum(),q(J,he,N.camera,pe,this.type)}!N.isPointLightShadow&&this.type===Ka&&E(N,he),N.needsUpdate=!1}F.needsUpdate=!1,r.setRenderTarget(ue,Ee,j)};function E(k,J){let he=e.update(R);_.uniforms.shadow_pass.value=k.map.texture,_.uniforms.resolution.value=k.mapSize,_.uniforms.radius.value=k.radius,r.setRenderTarget(k.mapPass),r.clear(),r.renderBufferDirect(J,null,he,_,R,null),p.uniforms.shadow_pass.value=k.mapPass.texture,p.uniforms.resolution.value=k.mapSize,p.uniforms.radius.value=k.radius,r.setRenderTarget(k.map),r.clear(),r.renderBufferDirect(J,null,he,p,R,null)}function x(k,J,he){let ue=k<<0|J<<1|he<<2,Ee=f[ue];return Ee===void 0&&(Ee=new id({depthPacking:bx,morphTargets:k,skinning:J}),f[ue]=Ee),Ee}function H(k,J,he){let ue=k<<0|J<<1|he<<2,Ee=v[ue];return Ee===void 0&&(Ee=new rd({morphTargets:k,skinning:J}),v[ue]=Ee),Ee}function Y(k,J,he,ue,Ee,j,ye){let ie=null,me=x,pe=k.customDepthMaterial;if(ue.isPointLight===!0&&(me=H,pe=k.customDistanceMaterial),pe===void 0){let N=!1;he.morphTargets===!0&&(N=J.morphAttributes&&J.morphAttributes.position&&J.morphAttributes.position.length>0);let Oe=!1;k.isSkinnedMesh===!0&&(he.skinning===!0?Oe=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",k));let Xe=k.isInstancedMesh===!0;ie=me(N,Oe,Xe)}else ie=pe;if(r.localClippingEnabled&&he.clipShadows===!0&&he.clippingPlanes.length!==0){let N=ie.uuid,Oe=he.uuid,Xe=g[N];Xe===void 0&&(Xe={},g[N]=Xe);let Ge=Xe[Oe];Ge===void 0&&(Ge=ie.clone(),Xe[Oe]=Ge),ie=Ge}return ie.visible=he.visible,ie.wireframe=he.wireframe,ye===Ka?ie.side=he.shadowSide!==null?he.shadowSide:he.side:ie.side=he.shadowSide!==null?he.shadowSide:M[he.side],ie.clipShadows=he.clipShadows,ie.clippingPlanes=he.clippingPlanes,ie.clipIntersection=he.clipIntersection,ie.wireframeLinewidth=he.wireframeLinewidth,ie.linewidth=he.linewidth,ue.isPointLight===!0&&ie.isMeshDistanceMaterial===!0&&(ie.referencePosition.setFromMatrixPosition(ue.matrixWorld),ie.nearDistance=Ee,ie.farDistance=j),ie}function q(k,J,he,ue,Ee){if(k.visible===!1)return;if(k.layers.test(J.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&Ee===Ka)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,k.matrixWorld);let ie=e.update(k),me=k.material;if(Array.isArray(me)){let pe=ie.groups;for(let N=0,Oe=pe.length;N<Oe;N++){let Xe=pe[N],Ge=me[Xe.materialIndex];if(Ge&&Ge.visible){let Je=Y(k,ie,Ge,ue,he.near,he.far,Ee);r.renderBufferDirect(he,null,ie,Je,k,Xe)}}}else if(me.visible){let pe=Y(k,ie,me,ue,he.near,he.far,Ee);r.renderBufferDirect(he,null,ie,pe,k,null)}}let ye=k.children;for(let ie=0,me=ye.length;ie<me;ie++)q(ye[ie],J,he,ue,Ee)}}function ib(r,e,t){let i=t.isWebGL2;function o(){let ee=!1,Ve=new Ot,Ye=null,st=new Ot(0,0,0,0);return{setMask:function(Pe){Ye!==Pe&&!ee&&(r.colorMask(Pe,Pe,Pe,Pe),Ye=Pe)},setLocked:function(Pe){ee=Pe},setClear:function(Pe,mt,Kt,wn,hi){hi===!0&&(Pe*=wn,mt*=wn,Kt*=wn),Ve.set(Pe,mt,Kt,wn),st.equals(Ve)===!1&&(r.clearColor(Pe,mt,Kt,wn),st.copy(Ve))},reset:function(){ee=!1,Ye=null,st.set(-1,0,0,0)}}}function s(){let ee=!1,Ve=null,Ye=null,st=null;return{setTest:function(Pe){Pe?wt(r.DEPTH_TEST):nt(r.DEPTH_TEST)},setMask:function(Pe){Ve!==Pe&&!ee&&(r.depthMask(Pe),Ve=Pe)},setFunc:function(Pe){if(Ye!==Pe){if(Pe)switch(Pe){case cv:r.depthFunc(r.NEVER);break;case dv:r.depthFunc(r.ALWAYS);break;case hv:r.depthFunc(r.LESS);break;case bc:r.depthFunc(r.LEQUAL);break;case uv:r.depthFunc(r.EQUAL);break;case fv:r.depthFunc(r.GEQUAL);break;case pv:r.depthFunc(r.GREATER);break;case mv:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}else r.depthFunc(r.LEQUAL);Ye=Pe}},setLocked:function(Pe){ee=Pe},setClear:function(Pe){st!==Pe&&(r.clearDepth(Pe),st=Pe)},reset:function(){ee=!1,Ve=null,Ye=null,st=null}}}function d(){let ee=!1,Ve=null,Ye=null,st=null,Pe=null,mt=null,Kt=null,wn=null,hi=null;return{setTest:function(gt){ee||(gt?wt(r.STENCIL_TEST):nt(r.STENCIL_TEST))},setMask:function(gt){Ve!==gt&&!ee&&(r.stencilMask(gt),Ve=gt)},setFunc:function(gt,an,$t){(Ye!==gt||st!==an||Pe!==$t)&&(r.stencilFunc(gt,an,$t),Ye=gt,st=an,Pe=$t)},setOp:function(gt,an,$t){(mt!==gt||Kt!==an||wn!==$t)&&(r.stencilOp(gt,an,$t),mt=gt,Kt=an,wn=$t)},setLocked:function(gt){ee=gt},setClear:function(gt){hi!==gt&&(r.clearStencil(gt),hi=gt)},reset:function(){ee=!1,Ve=null,Ye=null,st=null,Pe=null,mt=null,Kt=null,wn=null,hi=null}}}let f=new o,v=new s,g=new d,S={},M=null,_={},p=null,C=!1,R=null,F=null,E=null,x=null,H=null,Y=null,q=null,k=!1,J=null,he=null,ue=null,Ee=null,j=null,ye=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,me=0,pe=r.getParameter(r.VERSION);pe.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(pe)[1]),ie=me>=1):pe.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),ie=me>=2);let N=null,Oe={},Xe=new Ot(0,0,r.canvas.width,r.canvas.height),Ge=new Ot(0,0,r.canvas.width,r.canvas.height);function Je(ee,Ve,Ye){let st=new Uint8Array(4),Pe=r.createTexture();r.bindTexture(ee,Pe),r.texParameteri(ee,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(ee,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let mt=0;mt<Ye;mt++)r.texImage2D(Ve+mt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,st);return Pe}let Ke={};Ke[r.TEXTURE_2D]=Je(r.TEXTURE_2D,r.TEXTURE_2D,1),Ke[r.TEXTURE_CUBE_MAP]=Je(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),f.setClear(0,0,0,1),v.setClear(1),g.setClear(0),wt(r.DEPTH_TEST),v.setFunc(bc),Qt(!1),On(ip),wt(r.CULL_FACE),St(qr);function wt(ee){S[ee]!==!0&&(r.enable(ee),S[ee]=!0)}function nt(ee){S[ee]!==!1&&(r.disable(ee),S[ee]=!1)}function ne(ee){ee!==M&&(r.bindFramebuffer(r.FRAMEBUFFER,ee),M=ee)}function nn(ee,Ve){Ve===null&&M!==null&&(Ve=M),_[ee]!==Ve&&(r.bindFramebuffer(ee,Ve),_[ee]=Ve,i&&(ee===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Ve),ee===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Ve)))}function _t(ee){return p!==ee?(r.useProgram(ee),p=ee,!0):!1}let Nt={[Xr]:r.FUNC_ADD,[ev]:r.FUNC_SUBTRACT,[tv]:r.FUNC_REVERSE_SUBTRACT};if(i)Nt[ap]=r.MIN,Nt[sp]=r.MAX;else{let ee=e.get("EXT_blend_minmax");ee!==null&&(Nt[ap]=ee.MIN_EXT,Nt[sp]=ee.MAX_EXT)}let ft={[_h]:r.ZERO,[Sh]:r.ONE,[nv]:r.SRC_COLOR,[qs]:r.SRC_ALPHA,[lv]:r.SRC_ALPHA_SATURATE,[av]:r.DST_COLOR,[rv]:r.DST_ALPHA,[iv]:r.ONE_MINUS_SRC_COLOR,[Xs]:r.ONE_MINUS_SRC_ALPHA,[sv]:r.ONE_MINUS_DST_COLOR,[ov]:r.ONE_MINUS_DST_ALPHA};function St(ee,Ve,Ye,st,Pe,mt,Kt,wn){if(ee===qr){C===!0&&(nt(r.BLEND),C=!1);return}if(C===!1&&(wt(r.BLEND),C=!0),ee!==Mh){if(ee!==R||wn!==k){if((F!==Xr||H!==Xr)&&(r.blendEquation(r.FUNC_ADD),F=Xr,H=Xr),wn)switch(ee){case Ro:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case wc:r.blendFunc(r.ONE,r.ONE);break;case rp:r.blendFuncSeparate(r.ZERO,r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ONE_MINUS_SRC_ALPHA);break;case op:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Ro:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case wc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case rp:r.blendFunc(r.ZERO,r.ONE_MINUS_SRC_COLOR);break;case op:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}E=null,x=null,Y=null,q=null,R=ee,k=wn}return}Pe=Pe||Ve,mt=mt||Ye,Kt=Kt||st,(Ve!==F||Pe!==H)&&(r.blendEquationSeparate(Nt[Ve],Nt[Pe]),F=Ve,H=Pe),(Ye!==E||st!==x||mt!==Y||Kt!==q)&&(r.blendFuncSeparate(ft[Ye],ft[st],ft[mt],ft[Kt]),E=Ye,x=st,Y=mt,q=Kt),R=ee,k=null}function Mt(ee,Ve){ee.side===Wr?nt(r.CULL_FACE):wt(r.CULL_FACE);let Ye=ee.side===ln;Ve&&(Ye=!Ye),Qt(Ye),ee.blending===Ro&&ee.transparent===!1?St(qr):St(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.premultipliedAlpha),v.setFunc(ee.depthFunc),v.setTest(ee.depthTest),v.setMask(ee.depthWrite),f.setMask(ee.colorWrite);let st=ee.stencilWrite;g.setTest(st),st&&(g.setMask(ee.stencilWriteMask),g.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),g.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),ci(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?wt(r.SAMPLE_ALPHA_TO_COVERAGE):nt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(ee){J!==ee&&(ee?r.frontFace(r.CW):r.frontFace(r.CCW),J=ee)}function On(ee){ee!==Zg?(wt(r.CULL_FACE),ee!==he&&(ee===ip?r.cullFace(r.BACK):ee===Jg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):nt(r.CULL_FACE),he=ee}function bi(ee){ee!==ue&&(ie&&r.lineWidth(ee),ue=ee)}function ci(ee,Ve,Ye){ee?(wt(r.POLYGON_OFFSET_FILL),(Ee!==Ve||j!==Ye)&&(r.polygonOffset(Ve,Ye),Ee=Ve,j=Ye)):nt(r.POLYGON_OFFSET_FILL)}function qt(ee){ee?wt(r.SCISSOR_TEST):nt(r.SCISSOR_TEST)}function di(ee){ee===void 0&&(ee=r.TEXTURE0+ye-1),N!==ee&&(r.activeTexture(ee),N=ee)}function Z(ee,Ve){N===null&&di();let Ye=Oe[N];Ye===void 0&&(Ye={type:void 0,texture:void 0},Oe[N]=Ye),(Ye.type!==ee||Ye.texture!==Ve)&&(r.bindTexture(ee,Ve||Ke[ee]),Ye.type=ee,Ye.texture=Ve)}function U(){let ee=Oe[N];ee!==void 0&&ee.type!==void 0&&(r.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function ze(){try{r.compressedTexImage2D.apply(r,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ne(){try{r.texImage2D.apply(r,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function rt(){try{r.texImage3D.apply(r,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function at(ee){Xe.equals(ee)===!1&&(r.scissor(ee.x,ee.y,ee.z,ee.w),Xe.copy(ee))}function Xt(ee){Ge.equals(ee)===!1&&(r.viewport(ee.x,ee.y,ee.z,ee.w),Ge.copy(ee))}function Dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),S={},N=null,Oe={},M=null,_={},p=null,C=!1,R=null,F=null,E=null,x=null,H=null,Y=null,q=null,k=!1,J=null,he=null,ue=null,Ee=null,j=null,Xe.set(0,0,r.canvas.width,r.canvas.height),Ge.set(0,0,r.canvas.width,r.canvas.height),f.reset(),v.reset(),g.reset()}return{buffers:{color:f,depth:v,stencil:g},enable:wt,disable:nt,bindFramebuffer:nn,bindXRFramebuffer:ne,useProgram:_t,setBlending:St,setMaterial:Mt,setFlipSided:Qt,setCullFace:On,setLineWidth:bi,setPolygonOffset:ci,setScissorTest:qt,activeTexture:di,bindTexture:Z,unbindTexture:U,compressedTexImage2D:ze,texImage2D:Ne,texImage3D:rt,scissor:at,viewport:Xt,reset:Dt}}function rb(r,e,t,i,o,s,d){let f=o.isWebGL2,v=o.maxTextures,g=o.maxCubemapSize,S=o.maxTextureSize,M=o.maxSamples,_=new WeakMap,p,C=!1;try{C=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Z){}function R(Z,U){return C?new OffscreenCanvas(Z,U):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function F(Z,U,ze,Ne){let rt=1;if((Z.width>Ne||Z.height>Ne)&&(rt=Ne/Math.max(Z.width,Z.height)),rt<1||U===!0)if(typeof HTMLImageElement!="undefined"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&Z instanceof ImageBitmap){let at=U?Gg:Math.floor,Xt=at(rt*Z.width),Dt=at(rt*Z.height);p===void 0&&(p=R(Xt,Dt));let ee=ze?R(Xt,Dt):p;return ee.width=Xt,ee.height=Dt,ee.getContext("2d").drawImage(Z,0,0,Xt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Xt+"x"+Dt+")."),ee}else return"data"in Z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),Z;return Z}function E(Z){return tp(Z.width)&&tp(Z.height)}function x(Z){return f?!1:Z.wrapS!==xi||Z.wrapT!==xi||Z.minFilter!==In&&Z.minFilter!==ei}function H(Z,U){return Z.generateMipmaps&&U&&Z.minFilter!==In&&Z.minFilter!==ei}function Y(Z,U,ze,Ne){r.generateMipmap(Z);let rt=i.get(U);rt.__maxMipLevel=Math.log2(Math.max(ze,Ne))}function q(Z,U,ze){if(f===!1)return U;if(Z!==null){if(r[Z]!==void 0)return r[Z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Ne=U;return U===r.RED&&(ze===r.FLOAT&&(Ne=r.R32F),ze===r.HALF_FLOAT&&(Ne=r.R16F),ze===r.UNSIGNED_BYTE&&(Ne=r.R8)),U===r.RGB&&(ze===r.FLOAT&&(Ne=r.RGB32F),ze===r.HALF_FLOAT&&(Ne=r.RGB16F),ze===r.UNSIGNED_BYTE&&(Ne=r.RGB8)),U===r.RGBA&&(ze===r.FLOAT&&(Ne=r.RGBA32F),ze===r.HALF_FLOAT&&(Ne=r.RGBA16F),ze===r.UNSIGNED_BYTE&&(Ne=r.RGBA8)),(Ne===r.R16F||Ne===r.R32F||Ne===r.RGBA16F||Ne===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Ne}function k(Z){return Z===In||Z===hp||Z===up?r.NEAREST:r.LINEAR}function J(Z){let U=Z.target;U.removeEventListener("dispose",J),ue(U),U.isVideoTexture&&_.delete(U),d.memory.textures--}function he(Z){let U=Z.target;U.removeEventListener("dispose",he),Ee(U),d.memory.textures--}function ue(Z){let U=i.get(Z);U.__webglInit!==void 0&&(r.deleteTexture(U.__webglTexture),i.remove(Z))}function Ee(Z){let U=Z.texture,ze=i.get(Z),Ne=i.get(U);if(Z){if(Ne.__webglTexture!==void 0&&r.deleteTexture(Ne.__webglTexture),Z.depthTexture&&Z.depthTexture.dispose(),Z.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++)r.deleteFramebuffer(ze.__webglFramebuffer[rt]),ze.__webglDepthbuffer&&r.deleteRenderbuffer(ze.__webglDepthbuffer[rt]);else r.deleteFramebuffer(ze.__webglFramebuffer),ze.__webglDepthbuffer&&r.deleteRenderbuffer(ze.__webglDepthbuffer),ze.__webglMultisampledFramebuffer&&r.deleteFramebuffer(ze.__webglMultisampledFramebuffer),ze.__webglColorRenderbuffer&&r.deleteRenderbuffer(ze.__webglColorRenderbuffer),ze.__webglDepthRenderbuffer&&r.deleteRenderbuffer(ze.__webglDepthRenderbuffer);i.remove(U),i.remove(Z)}}let j=0;function ye(){j=0}function ie(){let Z=j;return Z>=v&&console.warn("THREE.WebGLTextures: Trying to use "+Z+" texture units while this GPU supports only "+v),j+=1,Z}function me(Z,U){let ze=i.get(Z);if(Z.isVideoTexture&&On(Z),Z.version>0&&ze.__version!==Z.version){let Ne=Z.image;if(Ne===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(Ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{wt(ze,Z,U);return}}t.activeTexture(r.TEXTURE0+U),t.bindTexture(r.TEXTURE_2D,ze.__webglTexture)}function pe(Z,U){let ze=i.get(Z);if(Z.version>0&&ze.__version!==Z.version){wt(ze,Z,U);return}t.activeTexture(r.TEXTURE0+U),t.bindTexture(r.TEXTURE_2D_ARRAY,ze.__webglTexture)}function N(Z,U){let ze=i.get(Z);if(Z.version>0&&ze.__version!==Z.version){wt(ze,Z,U);return}t.activeTexture(r.TEXTURE0+U),t.bindTexture(r.TEXTURE_3D,ze.__webglTexture)}function Oe(Z,U){let ze=i.get(Z);if(Z.version>0&&ze.__version!==Z.version){nt(ze,Z,U);return}t.activeTexture(r.TEXTURE0+U),t.bindTexture(r.TEXTURE_CUBE_MAP,ze.__webglTexture)}let Xe={[Ja]:r.REPEAT,[xi]:r.CLAMP_TO_EDGE,[Sc]:r.MIRRORED_REPEAT},Ge={[In]:r.NEAREST,[hp]:r.NEAREST_MIPMAP_NEAREST,[up]:r.NEAREST_MIPMAP_LINEAR,[ei]:r.LINEAR,[_v]:r.LINEAR_MIPMAP_NEAREST,[ua]:r.LINEAR_MIPMAP_LINEAR};function Je(Z,U,ze){if(ze?(r.texParameteri(Z,r.TEXTURE_WRAP_S,Xe[U.wrapS]),r.texParameteri(Z,r.TEXTURE_WRAP_T,Xe[U.wrapT]),(Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(Z,r.TEXTURE_WRAP_R,Xe[U.wrapR]),r.texParameteri(Z,r.TEXTURE_MAG_FILTER,Ge[U.magFilter]),r.texParameteri(Z,r.TEXTURE_MIN_FILTER,Ge[U.minFilter])):(r.texParameteri(Z,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(Z,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(Z,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(U.wrapS!==xi||U.wrapT!==xi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(Z,r.TEXTURE_MAG_FILTER,k(U.magFilter)),r.texParameteri(Z,r.TEXTURE_MIN_FILTER,k(U.minFilter)),U.minFilter!==In&&U.minFilter!==ei&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let Ne=e.get("EXT_texture_filter_anisotropic");if(U.type===Lr&&e.has("OES_texture_float_linear")===!1||f===!1&&U.type===Co&&e.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||i.get(U).__currentAnisotropy)&&(r.texParameterf(Z,Ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,o.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy)}}function Ke(Z,U){Z.__webglInit===void 0&&(Z.__webglInit=!0,U.addEventListener("dispose",J),Z.__webglTexture=r.createTexture(),d.memory.textures++)}function wt(Z,U,ze){let Ne=r.TEXTURE_2D;U.isDataTexture2DArray&&(Ne=r.TEXTURE_2D_ARRAY),U.isDataTexture3D&&(Ne=r.TEXTURE_3D),Ke(Z,U),t.activeTexture(r.TEXTURE0+ze),t.bindTexture(Ne,Z.__webglTexture),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE);let rt=x(U)&&E(U.image)===!1,at=F(U.image,rt,!1,S),Xt=E(at)||f,Dt=s.convert(U.format),ee=s.convert(U.type),Ve=q(U.internalFormat,Dt,ee);Je(Ne,U,Xt);let Ye,st=U.mipmaps;if(U.isDepthTexture)Ve=r.DEPTH_COMPONENT,f?U.type===Lr?Ve=r.DEPTH_COMPONENT32F:U.type===Zs?Ve=r.DEPTH_COMPONENT24:U.type===Js?Ve=r.DEPTH24_STENCIL8:Ve=r.DEPTH_COMPONENT16:U.type===Lr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===Ac&&Ve===r.DEPTH_COMPONENT&&U.type!==Ec&&U.type!==Zs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=Ec,ee=s.convert(U.type)),U.format===Tc&&Ve===r.DEPTH_COMPONENT&&(Ve=r.DEPTH_STENCIL,U.type!==Js&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=Js,ee=s.convert(U.type))),t.texImage2D(r.TEXTURE_2D,0,Ve,at.width,at.height,0,Dt,ee,null);else if(U.isDataTexture)if(st.length>0&&Xt){for(let Pe=0,mt=st.length;Pe<mt;Pe++)Ye=st[Pe],t.texImage2D(r.TEXTURE_2D,Pe,Ve,Ye.width,Ye.height,0,Dt,ee,Ye.data);U.generateMipmaps=!1,Z.__maxMipLevel=st.length-1}else t.texImage2D(r.TEXTURE_2D,0,Ve,at.width,at.height,0,Dt,ee,at.data),Z.__maxMipLevel=0;else if(U.isCompressedTexture){for(let Pe=0,mt=st.length;Pe<mt;Pe++)Ye=st[Pe],U.format!==Kn&&U.format!==pa?Dt!==null?t.compressedTexImage2D(r.TEXTURE_2D,Pe,Ve,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(r.TEXTURE_2D,Pe,Ve,Ye.width,Ye.height,0,Dt,ee,Ye.data);Z.__maxMipLevel=st.length-1}else if(U.isDataTexture2DArray)t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ve,at.width,at.height,at.depth,0,Dt,ee,at.data),Z.__maxMipLevel=0;else if(U.isDataTexture3D)t.texImage3D(r.TEXTURE_3D,0,Ve,at.width,at.height,at.depth,0,Dt,ee,at.data),Z.__maxMipLevel=0;else if(st.length>0&&Xt){for(let Pe=0,mt=st.length;Pe<mt;Pe++)Ye=st[Pe],t.texImage2D(r.TEXTURE_2D,Pe,Ve,Dt,ee,Ye);U.generateMipmaps=!1,Z.__maxMipLevel=st.length-1}else t.texImage2D(r.TEXTURE_2D,0,Ve,Dt,ee,at),Z.__maxMipLevel=0;H(U,Xt)&&Y(Ne,U,at.width,at.height),Z.__version=U.version,U.onUpdate&&U.onUpdate(U)}function nt(Z,U,ze){if(U.image.length!==6)return;Ke(Z,U),t.activeTexture(r.TEXTURE0+ze),t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE);let Ne=U&&(U.isCompressedTexture||U.image[0].isCompressedTexture),rt=U.image[0]&&U.image[0].isDataTexture,at=[];for(let Pe=0;Pe<6;Pe++)!Ne&&!rt?at[Pe]=F(U.image[Pe],!1,!0,g):at[Pe]=rt?U.image[Pe].image:U.image[Pe];let Xt=at[0],Dt=E(Xt)||f,ee=s.convert(U.format),Ve=s.convert(U.type),Ye=q(U.internalFormat,ee,Ve);Je(r.TEXTURE_CUBE_MAP,U,Dt);let st;if(Ne){for(let Pe=0;Pe<6;Pe++){st=at[Pe].mipmaps;for(let mt=0;mt<st.length;mt++){let Kt=st[mt];U.format!==Kn&&U.format!==pa?ee!==null?t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,mt,Ye,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,mt,Ye,Kt.width,Kt.height,0,ee,Ve,Kt.data)}}Z.__maxMipLevel=st.length-1}else{st=U.mipmaps;for(let Pe=0;Pe<6;Pe++)if(rt){t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ye,at[Pe].width,at[Pe].height,0,ee,Ve,at[Pe].data);for(let mt=0;mt<st.length;mt++){let wn=st[mt].image[Pe].image;t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,mt+1,Ye,wn.width,wn.height,0,ee,Ve,wn.data)}}else{t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ye,ee,Ve,at[Pe]);for(let mt=0;mt<st.length;mt++){let Kt=st[mt];t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,mt+1,Ye,ee,Ve,Kt.image[Pe])}}Z.__maxMipLevel=st.length}H(U,Dt)&&Y(r.TEXTURE_CUBE_MAP,U,Xt.width,Xt.height),Z.__version=U.version,U.onUpdate&&U.onUpdate(U)}function ne(Z,U,ze,Ne){let rt=U.texture,at=s.convert(rt.format),Xt=s.convert(rt.type),Dt=q(rt.internalFormat,at,Xt);Ne===r.TEXTURE_3D||Ne===r.TEXTURE_2D_ARRAY?t.texImage3D(Ne,0,Dt,U.width,U.height,U.depth,0,at,Xt,null):t.texImage2D(Ne,0,Dt,U.width,U.height,0,at,Xt,null),t.bindFramebuffer(r.FRAMEBUFFER,Z),r.framebufferTexture2D(r.FRAMEBUFFER,ze,Ne,i.get(rt).__webglTexture,0),t.bindFramebuffer(r.FRAMEBUFFER,null)}function nn(Z,U,ze){if(r.bindRenderbuffer(r.RENDERBUFFER,Z),U.depthBuffer&&!U.stencilBuffer){let Ne=r.DEPTH_COMPONENT16;if(ze){let rt=U.depthTexture;rt&&rt.isDepthTexture&&(rt.type===Lr?Ne=r.DEPTH_COMPONENT32F:rt.type===Zs&&(Ne=r.DEPTH_COMPONENT24));let at=Qt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,at,Ne,U.width,U.height)}else r.renderbufferStorage(r.RENDERBUFFER,Ne,U.width,U.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,Z)}else if(U.depthBuffer&&U.stencilBuffer){if(ze){let Ne=Qt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne,r.DEPTH24_STENCIL8,U.width,U.height)}else r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,U.width,U.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,Z)}else{let Ne=U.texture,rt=s.convert(Ne.format),at=s.convert(Ne.type),Xt=q(Ne.internalFormat,rt,at);if(ze){let Dt=Qt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,Xt,U.width,U.height)}else r.renderbufferStorage(r.RENDERBUFFER,Xt,U.width,U.height)}r.bindRenderbuffer(r.RENDERBUFFER,null)}function _t(Z,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,Z),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(U.depthTexture).__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),me(U.depthTexture,0);let Ne=i.get(U.depthTexture).__webglTexture;if(U.depthTexture.format===Ac)r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Ne,0);else if(U.depthTexture.format===Tc)r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Ne,0);else throw new Error("Unknown depthTexture format")}function Nt(Z){let U=i.get(Z),ze=Z.isWebGLCubeRenderTarget===!0;if(Z.depthTexture){if(ze)throw new Error("target.depthTexture not supported in Cube render targets");_t(U.__webglFramebuffer,Z)}else if(ze){U.__webglDepthbuffer=[];for(let Ne=0;Ne<6;Ne++)t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer[Ne]),U.__webglDepthbuffer[Ne]=r.createRenderbuffer(),nn(U.__webglDepthbuffer[Ne],Z,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=r.createRenderbuffer(),nn(U.__webglDepthbuffer,Z,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(Z){let U=Z.texture,ze=i.get(Z),Ne=i.get(U);Z.addEventListener("dispose",he),Ne.__webglTexture=r.createTexture(),Ne.__version=U.version,d.memory.textures++;let rt=Z.isWebGLCubeRenderTarget===!0,at=Z.isWebGLMultisampleRenderTarget===!0,Xt=U.isDataTexture3D||U.isDataTexture2DArray,Dt=E(Z)||f;if(f&&U.format===pa&&(U.type===Lr||U.type===Co)&&(U.format=Kn,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),rt){ze.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)ze.__webglFramebuffer[ee]=r.createFramebuffer()}else if(ze.__webglFramebuffer=r.createFramebuffer(),at)if(f){ze.__webglMultisampledFramebuffer=r.createFramebuffer(),ze.__webglColorRenderbuffer=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ze.__webglColorRenderbuffer);let ee=s.convert(U.format),Ve=s.convert(U.type),Ye=q(U.internalFormat,ee,Ve),st=Qt(Z);r.renderbufferStorageMultisample(r.RENDERBUFFER,st,Ye,Z.width,Z.height),t.bindFramebuffer(r.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ze.__webglColorRenderbuffer),r.bindRenderbuffer(r.RENDERBUFFER,null),Z.depthBuffer&&(ze.__webglDepthRenderbuffer=r.createRenderbuffer(),nn(ze.__webglDepthRenderbuffer,Z,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(rt){t.bindTexture(r.TEXTURE_CUBE_MAP,Ne.__webglTexture),Je(r.TEXTURE_CUBE_MAP,U,Dt);for(let ee=0;ee<6;ee++)ne(ze.__webglFramebuffer[ee],Z,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ee);H(U,Dt)&&Y(r.TEXTURE_CUBE_MAP,U,Z.width,Z.height),t.bindTexture(r.TEXTURE_CUBE_MAP,null)}else{let ee=r.TEXTURE_2D;Xt&&(f?ee=U.isDataTexture3D?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(ee,Ne.__webglTexture),Je(ee,U,Dt),ne(ze.__webglFramebuffer,Z,r.COLOR_ATTACHMENT0,ee),H(U,Dt)&&Y(r.TEXTURE_2D,U,Z.width,Z.height),t.bindTexture(r.TEXTURE_2D,null)}Z.depthBuffer&&Nt(Z)}function St(Z){let U=Z.texture,ze=E(Z)||f;if(H(U,ze)){let Ne=Z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,rt=i.get(U).__webglTexture;t.bindTexture(Ne,rt),Y(Ne,U,Z.width,Z.height),t.bindTexture(Ne,null)}}function Mt(Z){if(Z.isWebGLMultisampleRenderTarget)if(f){let U=Z.width,ze=Z.height,Ne=r.COLOR_BUFFER_BIT;Z.depthBuffer&&(Ne|=r.DEPTH_BUFFER_BIT),Z.stencilBuffer&&(Ne|=r.STENCIL_BUFFER_BIT);let rt=i.get(Z);t.bindFramebuffer(r.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,rt.__webglFramebuffer),r.blitFramebuffer(0,0,U,ze,0,0,U,ze,Ne,r.NEAREST),t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Qt(Z){return f&&Z.isWebGLMultisampleRenderTarget?Math.min(M,Z.samples):0}function On(Z){let U=d.render.frame;_.get(Z)!==U&&(_.set(Z,U),Z.update())}let bi=!1,ci=!1;function qt(Z,U){Z&&Z.isWebGLRenderTarget&&(bi===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),bi=!0),Z=Z.texture),me(Z,U)}function di(Z,U){Z&&Z.isWebGLCubeRenderTarget&&(ci===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),ci=!0),Z=Z.texture),Oe(Z,U)}this.allocateTextureUnit=ie,this.resetTextureUnits=ye,this.setTexture2D=me,this.setTexture2DArray=pe,this.setTexture3D=N,this.setTextureCube=Oe,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=Mt,this.safeSetTexture2D=qt,this.safeSetTextureCube=di}function ob(r,e,t){let i=t.isWebGL2;function o(s){let d;if(s===fa)return r.UNSIGNED_BYTE;if(s===Tv)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Lv)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Rv)return r.UNSIGNED_SHORT_5_6_5;if(s===Sv)return r.BYTE;if(s===Ev)return r.SHORT;if(s===Ec)return r.UNSIGNED_SHORT;if(s===Av)return r.INT;if(s===Zs)return r.UNSIGNED_INT;if(s===Lr)return r.FLOAT;if(s===Co)return i?r.HALF_FLOAT:(d=e.get("OES_texture_half_float"),d!==null?d.HALF_FLOAT_OES:null);if(s===Cv)return r.ALPHA;if(s===pa)return r.RGB;if(s===Kn)return r.RGBA;if(s===Dv)return r.LUMINANCE;if(s===Fv)return r.LUMINANCE_ALPHA;if(s===Ac)return r.DEPTH_COMPONENT;if(s===Tc)return r.DEPTH_STENCIL;if(s===Eh)return r.RED;if(s===Pv)return r.RED_INTEGER;if(s===kv)return r.RG;if(s===Nv)return r.RG_INTEGER;if(s===Iv)return r.RGB_INTEGER;if(s===Ov)return r.RGBA_INTEGER;if(s===fp||s===pp||s===mp||s===gp)if(d=e.get("WEBGL_compressed_texture_s3tc"),d!==null){if(s===fp)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===pp)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===mp)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===gp)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===vp||s===xp||s===yp||s===wp)if(d=e.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(s===vp)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===xp)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===yp)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===wp)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Bv)return d=e.get("WEBGL_compressed_texture_etc1"),d!==null?d.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===bp||s===Mp)&&(d=e.get("WEBGL_compressed_texture_etc"),d!==null)){if(s===bp)return d.COMPRESSED_RGB8_ETC2;if(s===Mp)return d.COMPRESSED_RGBA8_ETC2_EAC}if(s===Uv||s===zv||s===Gv||s===Vv||s===Hv||s===Wv||s===qv||s===Xv||s===Yv||s===jv||s===Kv||s===Zv||s===Jv||s===Qv||s===ex||s===tx||s===nx||s===ix||s===rx||s===ox||s===ax||s===sx||s===lx||s===cx||s===dx||s===hx||s===ux||s===fx)return d=e.get("WEBGL_compressed_texture_astc"),d!==null?s:null;if(s===$v)return d=e.get("EXT_texture_compression_bptc"),d!==null?s:null;if(s===Js)return i?r.UNSIGNED_INT_24_8:(d=e.get("WEBGL_depth_texture"),d!==null?d.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:o}}var od=class extends Vn{constructor(e=[]){super(),this.cameras=e}};od.prototype.isArrayCamera=!0;var gA={type:"move"},bl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,s=null,d=null,f=this._targetRay,v=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(f!==null&&(o=t.getPose(e.targetRaySpace,i),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(gA))),g&&e.hand){d=!0;for(let R of e.hand.values()){let F=t.getJointPose(R,i);if(g.joints[R.jointName]===void 0){let x=new Kr;x.matrixAutoUpdate=!1,x.visible=!1,g.joints[R.jointName]=x,g.add(x)}let E=g.joints[R.jointName];F!==null&&(E.matrix.fromArray(F.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.jointRadius=F.radius),E.visible=F!==null}let S=g.joints["index-finger-tip"],M=g.joints["thumb-tip"],_=S.position.distanceTo(M.position),p=.02,C=.005;g.inputState.pinching&&_>p+C?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=p-C&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else v!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(v.matrix.fromArray(s.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),s.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(s.linearVelocity)):v.hasLinearVelocity=!1,s.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(s.angularVelocity)):v.hasAngularVelocity=!1));return f!==null&&(f.visible=o!==null),v!==null&&(v.visible=s!==null),g!==null&&(g.visible=d!==null),this}};var au=class extends Ci{constructor(e,t){super();let i=this,o=e.state,s=null,d=1,f=null,v="local-floor",g=null,S=[],M=new Map,_=new Vn;_.layers.enable(1),_.viewport=new Ot;let p=new Vn;p.layers.enable(2),p.viewport=new Ot;let C=[_,p],R=new od;R.layers.enable(1),R.layers.enable(2);let F=null,E=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(ye){let ie=S[ye];return ie===void 0&&(ie=new bl,S[ye]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(ye){let ie=S[ye];return ie===void 0&&(ie=new bl,S[ye]=ie),ie.getGripSpace()},this.getHand=function(ye){let ie=S[ye];return ie===void 0&&(ie=new bl,S[ye]=ie),ie.getHandSpace()};function x(ye){let ie=M.get(ye.inputSource);ie&&ie.dispatchEvent({type:ye.type,data:ye.inputSource})}function H(){M.forEach(function(ye,ie){ye.disconnect(ie)}),M.clear(),F=null,E=null,o.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),j.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ye){d=ye,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ye){v=ye,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f},this.getSession=function(){return s},this.setSession=async function(ye){if(s=ye,s!==null){s.addEventListener("select",x),s.addEventListener("selectstart",x),s.addEventListener("selectend",x),s.addEventListener("squeeze",x),s.addEventListener("squeezestart",x),s.addEventListener("squeezeend",x),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Y);let ie=t.getContextAttributes();ie.xrCompatible!==!0&&await t.makeXRCompatible();let me={antialias:ie.antialias,alpha:ie.alpha,depth:ie.depth,stencil:ie.stencil,framebufferScaleFactor:d},pe=new XRWebGLLayer(s,t,me);s.updateRenderState({baseLayer:pe}),f=await s.requestReferenceSpace(v),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}};function Y(ye){let ie=s.inputSources;for(let me=0;me<S.length;me++)M.set(ie[me],S[me]);for(let me=0;me<ye.removed.length;me++){let pe=ye.removed[me],N=M.get(pe);N&&(N.dispatchEvent({type:"disconnected",data:pe}),M.delete(pe))}for(let me=0;me<ye.added.length;me++){let pe=ye.added[me],N=M.get(pe);N&&N.dispatchEvent({type:"connected",data:pe})}}let q=new V,k=new V;function J(ye,ie,me){q.setFromMatrixPosition(ie.matrixWorld),k.setFromMatrixPosition(me.matrixWorld);let pe=q.distanceTo(k),N=ie.projectionMatrix.elements,Oe=me.projectionMatrix.elements,Xe=N[14]/(N[10]-1),Ge=N[14]/(N[10]+1),Je=(N[9]+1)/N[5],Ke=(N[9]-1)/N[5],wt=(N[8]-1)/N[0],nt=(Oe[8]+1)/Oe[0],ne=Xe*wt,nn=Xe*nt,_t=pe/(-wt+nt),Nt=_t*-wt;ie.matrixWorld.decompose(ye.position,ye.quaternion,ye.scale),ye.translateX(Nt),ye.translateZ(_t),ye.matrixWorld.compose(ye.position,ye.quaternion,ye.scale),ye.matrixWorldInverse.copy(ye.matrixWorld).invert();let ft=Xe+_t,St=Ge+_t,Mt=ne-Nt,Qt=nn+(pe-Nt),On=Je*Ge/St*ft,bi=Ke*Ge/St*ft;ye.projectionMatrix.makePerspective(Mt,Qt,On,bi,ft,St)}function he(ye,ie){ie===null?ye.matrixWorld.copy(ye.matrix):ye.matrixWorld.multiplyMatrices(ie.matrixWorld,ye.matrix),ye.matrixWorldInverse.copy(ye.matrixWorld).invert()}this.getCamera=function(ye){R.near=p.near=_.near=ye.near,R.far=p.far=_.far=ye.far,(F!==R.near||E!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,E=R.far);let ie=ye.parent,me=R.cameras;he(R,ie);for(let N=0;N<me.length;N++)he(me[N],ie);ye.matrixWorld.copy(R.matrixWorld),ye.matrix.copy(R.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale);let pe=ye.children;for(let N=0,Oe=pe.length;N<Oe;N++)pe[N].updateMatrixWorld(!0);return me.length===2?J(R,_,p):R.projectionMatrix.copy(_.projectionMatrix),R};let ue=null;function Ee(ye,ie){if(g=ie.getViewerPose(f),g!==null){let pe=g.views,N=s.renderState.baseLayer;o.bindXRFramebuffer(N.framebuffer);let Oe=!1;pe.length!==R.cameras.length&&(R.cameras.length=0,Oe=!0);for(let Xe=0;Xe<pe.length;Xe++){let Ge=pe[Xe],Je=N.getViewport(Ge),Ke=C[Xe];Ke.matrix.fromArray(Ge.transform.matrix),Ke.projectionMatrix.fromArray(Ge.projectionMatrix),Ke.viewport.set(Je.x,Je.y,Je.width,Je.height),Xe===0&&R.matrix.copy(Ke.matrix),Oe===!0&&R.cameras.push(Ke)}}let me=s.inputSources;for(let pe=0;pe<S.length;pe++){let N=S[pe],Oe=me[pe];N.update(Oe,ie,f)}ue&&ue(ye,ie)}let j=new ou;j.setAnimationLoop(Ee),this.setAnimationLoop=function(ye){ue=ye},this.dispose=function(){}}};function ab(r){function e(E,x){E.fogColor.value.copy(x.color),x.isFog?(E.fogNear.value=x.near,E.fogFar.value=x.far):x.isFogExp2&&(E.fogDensity.value=x.density)}function t(E,x,H,Y){x.isMeshBasicMaterial?i(E,x):x.isMeshLambertMaterial?(i(E,x),v(E,x)):x.isMeshToonMaterial?(i(E,x),S(E,x)):x.isMeshPhongMaterial?(i(E,x),g(E,x)):x.isMeshStandardMaterial?(i(E,x),x.isMeshPhysicalMaterial?_(E,x):M(E,x)):x.isMeshMatcapMaterial?(i(E,x),p(E,x)):x.isMeshDepthMaterial?(i(E,x),C(E,x)):x.isMeshDistanceMaterial?(i(E,x),R(E,x)):x.isMeshNormalMaterial?(i(E,x),F(E,x)):x.isLineBasicMaterial?(o(E,x),x.isLineDashedMaterial&&s(E,x)):x.isPointsMaterial?d(E,x,H,Y):x.isSpriteMaterial?f(E,x):x.isShadowMaterial?(E.color.value.copy(x.color),E.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function i(E,x){E.opacity.value=x.opacity,x.color&&E.diffuse.value.copy(x.color),x.emissive&&E.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(E.map.value=x.map),x.alphaMap&&(E.alphaMap.value=x.alphaMap),x.specularMap&&(E.specularMap.value=x.specularMap);let H=r.get(x).envMap;if(H){E.envMap.value=H,E.flipEnvMap.value=H.isCubeTexture&&H._needsFlipEnvMap?-1:1,E.reflectivity.value=x.reflectivity,E.refractionRatio.value=x.refractionRatio;let k=r.get(H).__maxMipLevel;k!==void 0&&(E.maxMipLevel.value=k)}x.lightMap&&(E.lightMap.value=x.lightMap,E.lightMapIntensity.value=x.lightMapIntensity),x.aoMap&&(E.aoMap.value=x.aoMap,E.aoMapIntensity.value=x.aoMapIntensity);let Y;x.map?Y=x.map:x.specularMap?Y=x.specularMap:x.displacementMap?Y=x.displacementMap:x.normalMap?Y=x.normalMap:x.bumpMap?Y=x.bumpMap:x.roughnessMap?Y=x.roughnessMap:x.metalnessMap?Y=x.metalnessMap:x.alphaMap?Y=x.alphaMap:x.emissiveMap?Y=x.emissiveMap:x.clearcoatMap?Y=x.clearcoatMap:x.clearcoatNormalMap?Y=x.clearcoatNormalMap:x.clearcoatRoughnessMap&&(Y=x.clearcoatRoughnessMap),Y!==void 0&&(Y.isWebGLRenderTarget&&(Y=Y.texture),Y.matrixAutoUpdate===!0&&Y.updateMatrix(),E.uvTransform.value.copy(Y.matrix));let q;x.aoMap?q=x.aoMap:x.lightMap&&(q=x.lightMap),q!==void 0&&(q.isWebGLRenderTarget&&(q=q.texture),q.matrixAutoUpdate===!0&&q.updateMatrix(),E.uv2Transform.value.copy(q.matrix))}function o(E,x){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity}function s(E,x){E.dashSize.value=x.dashSize,E.totalSize.value=x.dashSize+x.gapSize,E.scale.value=x.scale}function d(E,x,H,Y){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity,E.size.value=x.size*H,E.scale.value=Y*.5,x.map&&(E.map.value=x.map),x.alphaMap&&(E.alphaMap.value=x.alphaMap);let q;x.map?q=x.map:x.alphaMap&&(q=x.alphaMap),q!==void 0&&(q.matrixAutoUpdate===!0&&q.updateMatrix(),E.uvTransform.value.copy(q.matrix))}function f(E,x){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity,E.rotation.value=x.rotation,x.map&&(E.map.value=x.map),x.alphaMap&&(E.alphaMap.value=x.alphaMap);let H;x.map?H=x.map:x.alphaMap&&(H=x.alphaMap),H!==void 0&&(H.matrixAutoUpdate===!0&&H.updateMatrix(),E.uvTransform.value.copy(H.matrix))}function v(E,x){x.emissiveMap&&(E.emissiveMap.value=x.emissiveMap)}function g(E,x){E.specular.value.copy(x.specular),E.shininess.value=Math.max(x.shininess,1e-4),x.emissiveMap&&(E.emissiveMap.value=x.emissiveMap),x.bumpMap&&(E.bumpMap.value=x.bumpMap,E.bumpScale.value=x.bumpScale,x.side===ln&&(E.bumpScale.value*=-1)),x.normalMap&&(E.normalMap.value=x.normalMap,E.normalScale.value.copy(x.normalScale),x.side===ln&&E.normalScale.value.negate()),x.displacementMap&&(E.displacementMap.value=x.displacementMap,E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias)}function S(E,x){x.gradientMap&&(E.gradientMap.value=x.gradientMap),x.emissiveMap&&(E.emissiveMap.value=x.emissiveMap),x.bumpMap&&(E.bumpMap.value=x.bumpMap,E.bumpScale.value=x.bumpScale,x.side===ln&&(E.bumpScale.value*=-1)),x.normalMap&&(E.normalMap.value=x.normalMap,E.normalScale.value.copy(x.normalScale),x.side===ln&&E.normalScale.value.negate()),x.displacementMap&&(E.displacementMap.value=x.displacementMap,E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias)}function M(E,x){E.roughness.value=x.roughness,E.metalness.value=x.metalness,x.roughnessMap&&(E.roughnessMap.value=x.roughnessMap),x.metalnessMap&&(E.metalnessMap.value=x.metalnessMap),x.emissiveMap&&(E.emissiveMap.value=x.emissiveMap),x.bumpMap&&(E.bumpMap.value=x.bumpMap,E.bumpScale.value=x.bumpScale,x.side===ln&&(E.bumpScale.value*=-1)),x.normalMap&&(E.normalMap.value=x.normalMap,E.normalScale.value.copy(x.normalScale),x.side===ln&&E.normalScale.value.negate()),x.displacementMap&&(E.displacementMap.value=x.displacementMap,E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias),r.get(x).envMap&&(E.envMapIntensity.value=x.envMapIntensity)}function _(E,x){M(E,x),E.reflectivity.value=x.reflectivity,E.clearcoat.value=x.clearcoat,E.clearcoatRoughness.value=x.clearcoatRoughness,x.sheen&&E.sheen.value.copy(x.sheen),x.clearcoatMap&&(E.clearcoatMap.value=x.clearcoatMap),x.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap),x.clearcoatNormalMap&&(E.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),E.clearcoatNormalMap.value=x.clearcoatNormalMap,x.side===ln&&E.clearcoatNormalScale.value.negate()),E.transmission.value=x.transmission,x.transmissionMap&&(E.transmissionMap.value=x.transmissionMap)}function p(E,x){x.matcap&&(E.matcap.value=x.matcap),x.bumpMap&&(E.bumpMap.value=x.bumpMap,E.bumpScale.value=x.bumpScale,x.side===ln&&(E.bumpScale.value*=-1)),x.normalMap&&(E.normalMap.value=x.normalMap,E.normalScale.value.copy(x.normalScale),x.side===ln&&E.normalScale.value.negate()),x.displacementMap&&(E.displacementMap.value=x.displacementMap,E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias)}function C(E,x){x.displacementMap&&(E.displacementMap.value=x.displacementMap,E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias)}function R(E,x){x.displacementMap&&(E.displacementMap.value=x.displacementMap,E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias),E.referencePosition.value.copy(x.referencePosition),E.nearDistance.value=x.nearDistance,E.farDistance.value=x.farDistance}function F(E,x){x.bumpMap&&(E.bumpMap.value=x.bumpMap,E.bumpScale.value=x.bumpScale,x.side===ln&&(E.bumpScale.value*=-1)),x.normalMap&&(E.normalMap.value=x.normalMap,E.normalScale.value.copy(x.normalScale),x.side===ln&&E.normalScale.value.negate()),x.displacementMap&&(E.displacementMap.value=x.displacementMap,E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function vA(){let r=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return r.style.display="block",r}function sb(r){r=r||{};let e=r.canvas!==void 0?r.canvas:vA(),t=r.context!==void 0?r.context:null,i=r.alpha!==void 0?r.alpha:!1,o=r.depth!==void 0?r.depth:!0,s=r.stencil!==void 0?r.stencil:!0,d=r.antialias!==void 0?r.antialias:!1,f=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,v=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,g=r.powerPreference!==void 0?r.powerPreference:"default",S=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1,M=null,_=null,p=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=ma,this.physicallyCorrectLights=!1,this.toneMapping=ha,this.toneMappingExposure=1;let R=this,F=!1,E=0,x=0,H=null,Y=-1,q=null,k=new Ot,J=new Ot,he=null,ue=e.width,Ee=e.height,j=1,ye=null,ie=null,me=new Ot(0,0,ue,Ee),pe=new Ot(0,0,ue,Ee),N=!1,Oe=new jr,Xe=!1,Ge=!1,Je=new At,Ke=new V,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function nt(){return H===null?j:1}let ne=t;function nn(I,de){for(let fe=0;fe<I.length;fe++){let ae=I[fe],We=e.getContext(ae,de);if(We!==null)return We}return null}try{let I={alpha:i,depth:o,stencil:s,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:v,powerPreference:g,failIfMajorPerformanceCaveat:S};if(e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Kt,!1),ne===null){let de=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&de.shift(),ne=nn(de,I),ne===null)throw nn(de)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}ne.getShaderPrecisionFormat===void 0&&(ne.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let _t,Nt,ft,St,Mt,Qt,On,bi,ci,qt,di,Z,U,ze,Ne,rt,at,Xt,Dt,ee,Ve,Ye;function st(){_t=new M1(ne),Nt=new y1(ne,_t,r),_t.init(Nt),Ve=new ob(ne,_t,Nt),ft=new ib(ne,_t,Nt),St=new E1(ne),Mt=new j1,Qt=new rb(ne,_t,ft,Mt,Nt,Ve,St),On=new b1(R),bi=new jx(ne,Nt),Ye=new v1(ne,_t,bi,Nt),ci=new _1(ne,bi,St,Ye),qt=new T1(ne,ci,bi,St),Xt=new A1(ne),Ne=new w1(Mt),di=new Y1(R,On,_t,Nt,Ye,Ne),Z=new ab(Mt),U=new Z1(Mt),ze=new $1(_t,Nt),at=new g1(R,On,ft,qt,f),rt=new nb(R,qt,Nt),Dt=new x1(ne,_t,St,Nt),ee=new S1(ne,_t,St,Nt),St.programs=di.programs,R.capabilities=Nt,R.extensions=_t,R.properties=Mt,R.renderLists=U,R.shadowMap=rt,R.state=ft,R.info=St}st();let Pe=new au(R,ne);this.xr=Pe,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){let I=_t.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=_t.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(I){I!==void 0&&(j=I,this.setSize(ue,Ee,!1))},this.getSize=function(I){return I===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),I=new et),I.set(ue,Ee)},this.setSize=function(I,de,fe){if(Pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=I,Ee=de,e.width=Math.floor(I*j),e.height=Math.floor(de*j),fe!==!1&&(e.style.width=I+"px",e.style.height=de+"px"),this.setViewport(0,0,I,de)},this.getDrawingBufferSize=function(I){return I===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),I=new et),I.set(ue*j,Ee*j).floor()},this.setDrawingBufferSize=function(I,de,fe){ue=I,Ee=de,j=fe,e.width=Math.floor(I*fe),e.height=Math.floor(de*fe),this.setViewport(0,0,I,de)},this.getCurrentViewport=function(I){return I===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),I=new Ot),I.copy(k)},this.getViewport=function(I){return I.copy(me)},this.setViewport=function(I,de,fe,ae){I.isVector4?me.set(I.x,I.y,I.z,I.w):me.set(I,de,fe,ae),ft.viewport(k.copy(me).multiplyScalar(j).floor())},this.getScissor=function(I){return I.copy(pe)},this.setScissor=function(I,de,fe,ae){I.isVector4?pe.set(I.x,I.y,I.z,I.w):pe.set(I,de,fe,ae),ft.scissor(J.copy(pe).multiplyScalar(j).floor())},this.getScissorTest=function(){return N},this.setScissorTest=function(I){ft.setScissorTest(N=I)},this.setOpaqueSort=function(I){ye=I},this.setTransparentSort=function(I){ie=I},this.getClearColor=function(I){return I===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),I=new dt),I.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(I,de,fe){let ae=0;(I===void 0||I)&&(ae|=ne.COLOR_BUFFER_BIT),(de===void 0||de)&&(ae|=ne.DEPTH_BUFFER_BIT),(fe===void 0||fe)&&(ae|=ne.STENCIL_BUFFER_BIT),ne.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),U.dispose(),ze.dispose(),Mt.dispose(),On.dispose(),qt.dispose(),Ye.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Sl),Pe.removeEventListener("sessionend",cs),Pr.stop()};function mt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let I=St.autoReset,de=rt.enabled,fe=rt.autoUpdate,ae=rt.needsUpdate,We=rt.type;st(),St.autoReset=I,rt.enabled=de,rt.autoUpdate=fe,rt.needsUpdate=ae,rt.type=We}function wn(I){let de=I.target;de.removeEventListener("dispose",wn),hi(de)}function hi(I){gt(I),Mt.remove(I)}function gt(I){let de=Mt.get(I).programs;de!==void 0&&de.forEach(function(fe){di.releaseProgram(fe)})}function an(I,de){I.render(function(fe){R.renderBufferImmediate(fe,de)})}this.renderBufferImmediate=function(I,de){Ye.initAttributes();let fe=Mt.get(I);I.hasPositions&&!fe.position&&(fe.position=ne.createBuffer()),I.hasNormals&&!fe.normal&&(fe.normal=ne.createBuffer()),I.hasUvs&&!fe.uv&&(fe.uv=ne.createBuffer()),I.hasColors&&!fe.color&&(fe.color=ne.createBuffer());let ae=de.getAttributes();I.hasPositions&&(ne.bindBuffer(ne.ARRAY_BUFFER,fe.position),ne.bufferData(ne.ARRAY_BUFFER,I.positionArray,ne.DYNAMIC_DRAW),Ye.enableAttribute(ae.position),ne.vertexAttribPointer(ae.position,3,ne.FLOAT,!1,0,0)),I.hasNormals&&(ne.bindBuffer(ne.ARRAY_BUFFER,fe.normal),ne.bufferData(ne.ARRAY_BUFFER,I.normalArray,ne.DYNAMIC_DRAW),Ye.enableAttribute(ae.normal),ne.vertexAttribPointer(ae.normal,3,ne.FLOAT,!1,0,0)),I.hasUvs&&(ne.bindBuffer(ne.ARRAY_BUFFER,fe.uv),ne.bufferData(ne.ARRAY_BUFFER,I.uvArray,ne.DYNAMIC_DRAW),Ye.enableAttribute(ae.uv),ne.vertexAttribPointer(ae.uv,2,ne.FLOAT,!1,0,0)),I.hasColors&&(ne.bindBuffer(ne.ARRAY_BUFFER,fe.color),ne.bufferData(ne.ARRAY_BUFFER,I.colorArray,ne.DYNAMIC_DRAW),Ye.enableAttribute(ae.color),ne.vertexAttribPointer(ae.color,3,ne.FLOAT,!1,0,0)),Ye.disableUnusedAttributes(),ne.drawArrays(ne.TRIANGLES,0,I.count),I.count=0},this.renderBufferDirect=function(I,de,fe,ae,We,It){de===null&&(de=wt);let Ae=We.isMesh&&We.matrixWorld.determinant()<0,Ze=ds(I,de,ae,We);ft.setMaterial(ae,Ae);let G=fe.index,Ue=fe.attributes.position;if(G===null){if(Ue===void 0||Ue.count===0)return}else if(G.count===0)return;let Ft=1;ae.wireframe===!0&&(G=ci.getWireframeAttribute(fe),Ft=2),(ae.morphTargets||ae.morphNormals)&&Xt.update(We,fe,ae,Ze),Ye.setup(We,ae,Ze,fe,G);let it,Ut=Dt;G!==null&&(it=bi.get(G),Ut=ee,Ut.setIndex(it));let Jn=G!==null?G.count:Ue.count,mn=fe.drawRange.start*Ft,ct=fe.drawRange.count*Ft,dn=It!==null?It.start*Ft:0,$r=It!==null?It.count*Ft:1/0,le=Math.max(mn,dn),tt=Math.min(Jn,mn+ct,dn+$r)-1,Cn=Math.max(0,tt-le+1);if(Cn!==0){if(We.isMesh)ae.wireframe===!0?(ft.setLineWidth(ae.wireframeLinewidth*nt()),Ut.setMode(ne.LINES)):Ut.setMode(ne.TRIANGLES);else if(We.isLine){let pt=ae.linewidth;pt===void 0&&(pt=1),ft.setLineWidth(pt*nt()),We.isLineSegments?Ut.setMode(ne.LINES):We.isLineLoop?Ut.setMode(ne.LINE_LOOP):Ut.setMode(ne.LINE_STRIP)}else We.isPoints?Ut.setMode(ne.POINTS):We.isSprite&&Ut.setMode(ne.TRIANGLES);if(We.isInstancedMesh)Ut.renderInstances(le,Cn,We.count);else if(fe.isInstancedBufferGeometry){let pt=Math.min(fe.instanceCount,fe._maxInstanceCount);Ut.renderInstances(le,Cn,pt)}else Ut.render(le,Cn)}},this.compile=function(I,de){_=ze.get(I),_.init(),I.traverseVisible(function(fe){fe.isLight&&fe.layers.test(de.layers)&&(_.pushLight(fe),fe.castShadow&&_.pushShadow(fe))}),_.setupLights(),I.traverse(function(fe){let ae=fe.material;if(ae)if(Array.isArray(ae))for(let We=0;We<ae.length;We++){let It=ae[We];zo(It,I,fe)}else zo(ae,I,fe)})};let $t=null;function ls(I){$t&&$t(I)}function Sl(){Pr.stop()}function cs(){Pr.start()}let Pr=new ou;Pr.setAnimationLoop(ls),typeof window!="undefined"&&Pr.setContext(window),this.setAnimationLoop=function(I){$t=I,Pe.setAnimationLoop(I),I===null?Pr.stop():Pr.start()},Pe.addEventListener("sessionstart",Sl),Pe.addEventListener("sessionend",cs),this.render=function(I,de){let fe,ae;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),fe=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),ae=arguments[3]),de!==void 0&&de.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;I.autoUpdate===!0&&I.updateMatrixWorld(),de.parent===null&&de.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(de=Pe.getCamera(de)),I.isScene===!0&&I.onBeforeRender(R,I,de,fe||H),_=ze.get(I,C.length),_.init(),C.push(_),Je.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),Oe.setFromProjectionMatrix(Je),Ge=this.localClippingEnabled,Xe=Ne.init(this.clippingPlanes,Ge,de),M=U.get(I,p.length),M.init(),p.push(M),El(I,de,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(ye,ie),Xe===!0&&Ne.beginShadows();let We=_.state.shadowsArray;rt.render(We,I,de),_.setupLights(),_.setupLightsView(de),Xe===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),fe!==void 0&&this.setRenderTarget(fe),at.render(M,I,de,ae);let It=M.opaque,Ae=M.transparent;It.length>0&&ki(It,I,de),Ae.length>0&&ki(Ae,I,de),H!==null&&(Qt.updateRenderTargetMipmap(H),Qt.updateMultisampleRenderTarget(H)),I.isScene===!0&&I.onAfterRender(R,I,de),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1),Ye.resetDefaultState(),Y=-1,q=null,C.pop(),C.length>0?_=C[C.length-1]:_=null,p.pop(),p.length>0?M=p[p.length-1]:M=null};function El(I,de,fe,ae){if(I.visible===!1)return;if(I.layers.test(de.layers)){if(I.isGroup)fe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(de);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Oe.intersectsSprite(I)){ae&&Ke.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Je);let Ae=qt.update(I),Ze=I.material;Ze.visible&&M.push(I,Ae,Ze,fe,Ke.z,null)}}else if(I.isImmediateRenderObject)ae&&Ke.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Je),M.push(I,null,I.material,fe,Ke.z,null);else if((I.isMesh||I.isLine||I.isPoints)&&(I.isSkinnedMesh&&I.skeleton.frame!==St.render.frame&&(I.skeleton.update(),I.skeleton.frame=St.render.frame),!I.frustumCulled||Oe.intersectsObject(I))){ae&&Ke.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Je);let Ae=qt.update(I),Ze=I.material;if(Array.isArray(Ze)){let G=Ae.groups;for(let Ue=0,Ft=G.length;Ue<Ft;Ue++){let it=G[Ue],Ut=Ze[it.materialIndex];Ut&&Ut.visible&&M.push(I,Ae,Ut,fe,Ke.z,it)}}else Ze.visible&&M.push(I,Ae,Ze,fe,Ke.z,null)}}let It=I.children;for(let Ae=0,Ze=It.length;Ae<Ze;Ae++)El(It[Ae],de,fe,ae)}function ki(I,de,fe){let ae=de.isScene===!0?de.overrideMaterial:null;for(let We=0,It=I.length;We<It;We++){let Ae=I[We],Ze=Ae.object,G=Ae.geometry,Ue=ae===null?Ae.material:ae,Ft=Ae.group;if(fe.isArrayCamera){let it=fe.cameras;for(let Ut=0,Jn=it.length;Ut<Jn;Ut++){let mn=it[Ut];Ze.layers.test(mn.layers)&&(ft.viewport(k.copy(mn.viewport)),_.setupLightsView(mn),Uo(Ze,de,mn,G,Ue,Ft))}}else Uo(Ze,de,fe,G,Ue,Ft)}}function Uo(I,de,fe,ae,We,It){if(I.onBeforeRender(R,de,fe,ae,We,It),I.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),I.isImmediateRenderObject){let Ae=ds(fe,de,We,I);ft.setMaterial(We),Ye.reset(),an(I,Ae)}else R.renderBufferDirect(fe,de,ae,We,I,It);I.onAfterRender(R,de,fe,ae,We,It)}function zo(I,de,fe){de.isScene!==!0&&(de=wt);let ae=Mt.get(I),We=_.state.lights,It=_.state.shadowsArray,Ae=We.state.version,Ze=di.getParameters(I,We.state,It,de,fe),G=di.getProgramCacheKey(Ze),Ue=ae.programs;ae.environment=I.isMeshStandardMaterial?de.environment:null,ae.fog=de.fog,ae.envMap=On.get(I.envMap||ae.environment),Ue===void 0&&(I.addEventListener("dispose",wn),Ue=new Map,ae.programs=Ue);let Ft=Ue.get(G);if(Ft!==void 0){if(ae.currentProgram===Ft&&ae.lightsStateVersion===Ae)return Qr(I,Ze),Ft}else Ze.uniforms=di.getUniforms(I),I.onBuild(Ze,R),I.onBeforeCompile(Ze,R),Ft=di.acquireProgram(Ze,G),Ue.set(G,Ft),ae.uniforms=Ze.uniforms;let it=ae.uniforms;(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(it.clippingPlanes=Ne.uniform),Qr(I,Ze),ae.needsLights=z(I),ae.lightsStateVersion=Ae,ae.needsLights&&(it.ambientLightColor.value=We.state.ambient,it.lightProbe.value=We.state.probe,it.directionalLights.value=We.state.directional,it.directionalLightShadows.value=We.state.directionalShadow,it.spotLights.value=We.state.spot,it.spotLightShadows.value=We.state.spotShadow,it.rectAreaLights.value=We.state.rectArea,it.ltc_1.value=We.state.rectAreaLTC1,it.ltc_2.value=We.state.rectAreaLTC2,it.pointLights.value=We.state.point,it.pointLightShadows.value=We.state.pointShadow,it.hemisphereLights.value=We.state.hemi,it.directionalShadowMap.value=We.state.directionalShadowMap,it.directionalShadowMatrix.value=We.state.directionalShadowMatrix,it.spotShadowMap.value=We.state.spotShadowMap,it.spotShadowMatrix.value=We.state.spotShadowMatrix,it.pointShadowMap.value=We.state.pointShadowMap,it.pointShadowMatrix.value=We.state.pointShadowMatrix);let Ut=Ft.getUniforms(),Jn=Zr.seqWithValue(Ut.seq,it);return ae.currentProgram=Ft,ae.uniformsList=Jn,Ft}function Qr(I,de){let fe=Mt.get(I);fe.outputEncoding=de.outputEncoding,fe.instancing=de.instancing,fe.numClippingPlanes=de.numClippingPlanes,fe.numIntersection=de.numClipIntersection,fe.vertexAlphas=de.vertexAlphas}function ds(I,de,fe,ae){de.isScene!==!0&&(de=wt),Qt.resetTextureUnits();let We=de.fog,It=fe.isMeshStandardMaterial?de.environment:null,Ae=H===null?R.outputEncoding:H.texture.encoding,Ze=On.get(fe.envMap||It),G=fe.vertexColors===!0&&ae.geometry&&ae.geometry.attributes.color&&ae.geometry.attributes.color.itemSize===4,Ue=Mt.get(fe),Ft=_.state.lights;if(Xe===!0&&(Ge===!0||I!==q)){let le=I===q&&fe.id===Y;Ne.setState(fe,I,le)}let it=!1;fe.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Ft.state.version||Ue.outputEncoding!==Ae||ae.isInstancedMesh&&Ue.instancing===!1||!ae.isInstancedMesh&&Ue.instancing===!0||Ue.envMap!==Ze||fe.fog&&Ue.fog!==We||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Ne.numPlanes||Ue.numIntersection!==Ne.numIntersection)||Ue.vertexAlphas!==G)&&(it=!0):(it=!0,Ue.__version=fe.version);let Ut=Ue.currentProgram;it===!0&&(Ut=zo(fe,de,ae));let Jn=!1,mn=!1,ct=!1,dn=Ut.getUniforms(),$r=Ue.uniforms;if(ft.useProgram(Ut.program)&&(Jn=!0,mn=!0,ct=!0),fe.id!==Y&&(Y=fe.id,mn=!0),Jn||q!==I){if(dn.setValue(ne,"projectionMatrix",I.projectionMatrix),Nt.logarithmicDepthBuffer&&dn.setValue(ne,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),q!==I&&(q=I,mn=!0,ct=!0),fe.isShaderMaterial||fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshStandardMaterial||fe.envMap){let le=dn.map.cameraPosition;le!==void 0&&le.setValue(ne,Ke.setFromMatrixPosition(I.matrixWorld))}(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&dn.setValue(ne,"isOrthographic",I.isOrthographicCamera===!0),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial||fe.isShadowMaterial||fe.skinning)&&dn.setValue(ne,"viewMatrix",I.matrixWorldInverse)}if(fe.skinning){dn.setOptional(ne,ae,"bindMatrix"),dn.setOptional(ne,ae,"bindMatrixInverse");let le=ae.skeleton;if(le){let tt=le.bones;if(Nt.floatVertexTextures){if(le.boneTexture===null){let Cn=Math.sqrt(tt.length*4);Cn=zg(Cn),Cn=Math.max(Cn,4);let pt=new Float32Array(Cn*Cn*4);pt.set(le.boneMatrices);let vu=new $c(pt,Cn,Cn,Kn,Lr);le.boneMatrices=pt,le.boneTexture=vu,le.boneTextureSize=Cn}dn.setValue(ne,"boneTexture",le.boneTexture,Qt),dn.setValue(ne,"boneTextureSize",le.boneTextureSize)}else dn.setOptional(ne,le,"boneMatrices")}}return(mn||Ue.receiveShadow!==ae.receiveShadow)&&(Ue.receiveShadow=ae.receiveShadow,dn.setValue(ne,"receiveShadow",ae.receiveShadow)),mn&&(dn.setValue(ne,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&ui($r,ct),We&&fe.fog&&Z.refreshFogUniforms($r,We),Z.refreshMaterialUniforms($r,fe,j,Ee),Zr.upload(ne,Ue.uniformsList,$r,Qt)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Zr.upload(ne,Ue.uniformsList,$r,Qt),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&dn.setValue(ne,"center",ae.center),dn.setValue(ne,"modelViewMatrix",ae.modelViewMatrix),dn.setValue(ne,"normalMatrix",ae.normalMatrix),dn.setValue(ne,"modelMatrix",ae.matrixWorld),Ut}function ui(I,de){I.ambientLightColor.needsUpdate=de,I.lightProbe.needsUpdate=de,I.directionalLights.needsUpdate=de,I.directionalLightShadows.needsUpdate=de,I.pointLights.needsUpdate=de,I.pointLightShadows.needsUpdate=de,I.spotLights.needsUpdate=de,I.spotLightShadows.needsUpdate=de,I.rectAreaLights.needsUpdate=de,I.hemisphereLights.needsUpdate=de}function z(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return H},this.setRenderTarget=function(I,de=0,fe=0){H=I,E=de,x=fe,I&&Mt.get(I).__webglFramebuffer===void 0&&Qt.setupRenderTarget(I);let ae=null,We=!1,It=!1;if(I){let Ae=I.texture;(Ae.isDataTexture3D||Ae.isDataTexture2DArray)&&(It=!0);let Ze=Mt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ae=Ze[de],We=!0):I.isWebGLMultisampleRenderTarget?ae=Mt.get(I).__webglMultisampledFramebuffer:ae=Ze,k.copy(I.viewport),J.copy(I.scissor),he=I.scissorTest}else k.copy(me).multiplyScalar(j).floor(),J.copy(pe).multiplyScalar(j).floor(),he=N;if(ft.bindFramebuffer(ne.FRAMEBUFFER,ae),ft.viewport(k),ft.scissor(J),ft.setScissorTest(he),We){let Ae=Mt.get(I.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae.__webglTexture,fe)}else if(It){let Ae=Mt.get(I.texture),Ze=de||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,Ae.__webglTexture,fe||0,Ze)}},this.readRenderTargetPixels=function(I,de,fe,ae,We,It,Ae){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ze=Ze[Ae]),Ze){ft.bindFramebuffer(ne.FRAMEBUFFER,Ze);try{let G=I.texture,Ue=G.format,Ft=G.type;if(Ue!==Kn&&Ve.convert(Ue)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let it=Ft===Co&&(_t.has("EXT_color_buffer_half_float")||Nt.isWebGL2&&_t.has("EXT_color_buffer_float"));if(Ft!==fa&&Ve.convert(Ft)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ft===Lr&&(Nt.isWebGL2||_t.has("OES_texture_float")||_t.has("WEBGL_color_buffer_float")))&&!it){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne.checkFramebufferStatus(ne.FRAMEBUFFER)===ne.FRAMEBUFFER_COMPLETE?de>=0&&de<=I.width-ae&&fe>=0&&fe<=I.height-We&&ne.readPixels(de,fe,ae,We,Ve.convert(Ue),Ve.convert(Ft),It):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{let G=H!==null?Mt.get(H).__webglFramebuffer:null;ft.bindFramebuffer(ne.FRAMEBUFFER,G)}}},this.copyFramebufferToTexture=function(I,de,fe=0){let ae=Math.pow(2,-fe),We=Math.floor(de.image.width*ae),It=Math.floor(de.image.height*ae),Ae=Ve.convert(de.format);Qt.setTexture2D(de,0),ne.copyTexImage2D(ne.TEXTURE_2D,fe,Ae,I.x,I.y,We,It,0),ft.unbindTexture()},this.copyTextureToTexture=function(I,de,fe,ae=0){let We=de.image.width,It=de.image.height,Ae=Ve.convert(fe.format),Ze=Ve.convert(fe.type);Qt.setTexture2D(fe,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,fe.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,fe.unpackAlignment),de.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,ae,I.x,I.y,We,It,Ae,Ze,de.image.data):de.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,ae,I.x,I.y,de.mipmaps[0].width,de.mipmaps[0].height,Ae,de.mipmaps[0].data):ne.texSubImage2D(ne.TEXTURE_2D,ae,I.x,I.y,Ae,Ze,de.image),ae===0&&fe.generateMipmaps&&ne.generateMipmap(ne.TEXTURE_2D),ft.unbindTexture()},this.copyTextureToTexture3D=function(I,de,fe,ae,We=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let{width:It,height:Ae,data:Ze}=fe.image,G=Ve.convert(ae.format),Ue=Ve.convert(ae.type),Ft;if(ae.isDataTexture3D)Qt.setTexture3D(ae,0),Ft=ne.TEXTURE_3D;else if(ae.isDataTexture2DArray)Qt.setTexture2DArray(ae,0),Ft=ne.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,ae.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,ae.unpackAlignment);let it=ne.getParameter(ne.UNPACK_ROW_LENGTH),Ut=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),Jn=ne.getParameter(ne.UNPACK_SKIP_PIXELS),mn=ne.getParameter(ne.UNPACK_SKIP_ROWS),ct=ne.getParameter(ne.UNPACK_SKIP_IMAGES);ne.pixelStorei(ne.UNPACK_ROW_LENGTH,It),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Ae),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,I.min.x),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,I.min.y),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,I.min.z),ne.texSubImage3D(Ft,We,de.x,de.y,de.z,I.max.x-I.min.x+1,I.max.y-I.min.y+1,I.max.z-I.min.z+1,G,Ue,Ze),ne.pixelStorei(ne.UNPACK_ROW_LENGTH,it),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Ut),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,Jn),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,mn),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,ct),We===0&&ae.generateMipmaps&&ne.generateMipmap(Ft),ft.unbindTexture()},this.initTexture=function(I){Qt.setTexture2D(I,0),ft.unbindTexture()},this.resetState=function(){E=0,x=0,H=null,ft.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}var ad=class r{constructor(e,t=25e-5){this.name="",this.color=new dt(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}};ad.prototype.isFogExp2=!0;var sd=class extends tn{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}};sd.prototype.isScene=!0;var ld=class extends Wn{constructor(e,t,i,o,s,d,f,v,g){super(e,t,i,o,s,d,f,v,g),this.needsUpdate=!0}};ld.prototype.isCanvasTexture=!0;var w={AddEquation:Xr,AdditiveBlending:wc,AmbientLight:kc,BackSide:ln,BufferAttribute:_n,BufferGeometry:Jt,Camera:Lo,CanvasTexture:ld,CircleGeometry:kh,Color:dt,CustomBlending:Mh,DataTexture3D:os,DirectionalLight:Oc,DoubleSide:Wr,DynamicDrawUsage:Sx,Euler:Ao,FogExp2:ad,Frustum:jr,Group:Kr,HalfFloatType:Co,IcosahedronGeometry:Nh,InstancedBufferAttribute:Fc,InstancedBufferGeometry:Pc,InstancedMesh:Hc,Line:Oo,LineBasicMaterial:es,LineLoop:Wc,LineSegments:qc,LinearFilter:ei,LinearMipmapLinearFilter:ua,Matrix4:At,Mesh:yi,MeshBasicMaterial:ts,MeshPhongMaterial:Gc,NearestFilter:In,NoBlending:qr,NormalBlending:Ro,OneFactor:Sh,OneMinusSrcAlphaFactor:Xs,PerspectiveCamera:Vn,PlaneGeometry:ol,PointLight:zc,Points:Yc,Quaternion:Ri,RGBAFormat:Kn,RedFormat:Eh,RepeatWrapping:Ja,RingGeometry:Ih,Scene:sd,ShaderMaterial:or,Sphere:Di,SphereGeometry:Oh,Sprite:Qc,SpriteMaterial:ns,SrcAlphaFactor:qs,TetrahedronGeometry:Bh,UnsignedByteType:fa,Vector2:et,Vector3:V,Vector4:Ot,WebGLCubeRenderTarget:rs,WebGLRenderTarget:Fr,WebGLRenderer:sb,ZeroFactor:_h,sRGBEncoding:Ah},lb=`<canvas id="gl"></canvas>

<div id="hud">

  <!-- the scale bar, sized by writeHUD to a round number of units -->
  <div id="sbar"><i></i><span id="sbar-t">\u2014</span></div>

  <!-- The rail. Every pane that used to hold a corner of the frame opens from
       here instead, so the cosmos is the whole picture until a tool is asked
       for. The glyphs are the ones the buttons already used. See DOCK. -->
  <div class="glass" id="dock">
    <b id="dkgrip" data-i18n-title="dock.grip"></b>
    <!-- data-icon names the host's icon for each button, first choice first;
         a host that has an icon set swaps the glyph for it (see HOST.icon),
         and the page on its own keeps the glyph. -->
    <u id="dk-search" data-icon="search" data-i18n-title="dock.search">&#x2315;</u>
    <u id="dk-idp" data-icon="gauge" data-i18n-title="dock.idp">&#x25CE;</u>
    <u id="dk-leg" data-icon="sparkles" data-i18n-title="dock.leg">&#x2726;</u>
    <u id="dk-ctl" data-icon="sliders-horizontal" data-i18n-title="dock.ctl">&#x2699;&#xFE0E;</u>
    <u id="dk-keys" data-icon="circle-help help-circle" data-i18n-title="dock.keys">?</u>
    <i></i>
    <u id="dk-gen" data-icon="history" data-i18n-title="dock.gen">&#x25CC;</u>
    <u id="dk-card" data-icon="camera" data-i18n-title="dock.card">&#x25CF;</u>
  </div>

  <div class="pane glass" id="idp">
    <div class="ttl"><b>VAULT ORRERY</b><i class="fx" id="instog" data-i18n-title="hud.inst.t">[ \u22EF ]</i></div>
    <div class="bd">
      <div class="big" id="vault-name">EMPTY SPACE</div>
      <div class="sub" data-i18n="hud.sub">\uD3F4\uB354\uB294 \uD56D\uC131 \xB7 \uB178\uD2B8\uB294 \uD589\uC131</div>
      <div class="row"><span>NODES</span><span id="s-nodes">0</span></div>
      <div class="row"><span>EDGES</span><span id="s-edges">0</span></div>
      <div class="row"><span>SYSTEMS</span><span id="s-sys">0</span></div>
      <!-- Collected since the host metadata went in and never shown until now.
           Clickable, because a count of dead links is a job rather than a
           statistic: it filters the cosmos down to the notes carrying them. -->
      <div class="row brk" id="r-broken" title=""><span data-i18n="hud.broken">\uB04A\uC5B4\uC9C4 \uB9C1\uD06C</span><span id="s-broken">0</span></div>
      <div class="row"><span>SPAN</span><span id="s-span">\u2014</span></div>
      <!-- which link types are drawn, cycled with L. It used to sit in the
           gesture panel, which is gone; it is vault state, not hand state. -->
      <div class="row"><span>LINK LAYER</span><span id="g-layer">ALL</span></div>
      <!-- the three link types now differ in stroke as well as in colour, and
           a convention nobody is told is not a convention. Tinted to the
           EDGE_TINT entries they stand for, so the key and the cosmos cannot
           drift apart without it being visible here. -->
      <div class="row lk">
        <span style="color:#53d8ff">\u2501\u2501 WIKI</span>
        <span style="color:#ff9d3c">\u2501 \u2501 SRC</span>
      </div>
      <!-- The camera's readings. Instrument data rather than vault data: worth
           having when you are measuring, noise when you are reading, so they
           sit behind the [ \u22EF ] in the title bar. The values are still written
           every frame \u2014 render diagnostics reads them from here. -->
      <div id="inst">
      <div class="row"><span>RANGE</span><span id="s-dist">\u2014</span></div>
      <!-- what one pixel is worth at the range the camera is focused on; the
           bar at the bottom of the frame is the same number drawn -->
      <div class="row"><span>SCALE</span><span id="s-scale">\u2014</span></div>
      <div class="row"><span>FPS</span><span id="s-fps" title="click for frame budget">\u2014</span></div>
      <div class="bar"><i style="width:100%"></i></div>
      </div>
      <!-- opened by clicking FPS; see the PERF block for what fills it -->
      <div id="perf">
        <div class="hd">FRAME BUDGET \xB7 MS</div>
        <div class="row"><span>SIM</span><span id="p-sim">\u2014</span></div>
        <div class="row"><span>PICK</span><span id="p-pick">\u2014</span></div>
        <div class="row"><span>BODIES</span><span id="p-inst">\u2014</span></div>
        <div class="row"><span>LINKS</span><span id="p-link">\u2014</span></div>
        <div class="row"><span>TRAILS</span><span id="p-trlms">\u2014</span></div>
        <div class="row"><span>SPRITES</span><span id="p-spr">\u2014</span></div>
        <div class="row"><span>SUBMIT</span><span id="p-draw">\u2014</span></div>
        <div class="row"><span>CPU TOTAL</span><span id="p-tot">\u2014</span></div>
        <div class="hd" style="margin-top:5px">GEOMETRY</div>
        <div class="row"><span>LINK PTS</span><span id="p-lv">\u2014</span></div>
        <div class="row"><span>OFF SCREEN</span><span id="p-cull">\u2014</span></div>
        <div class="row"><span>TRAILS</span><span id="p-trl">\u2014</span></div>
        <div class="row"><span>DRAW CALLS</span><span id="p-dc">\u2014</span></div>
      </div>
    </div>
  </div>

  <div class="pane glass foldable" id="leg">
    <div class="ttl"><b>STAR SYSTEMS</b>
      <span class="tr"><i class="fx" id="legsort">#</i><i id="l-cnt">0</i><i class="fx" id="legfold">[ \u2212 ]</i></span>
    </div>
    <div class="bd" id="legbody"></div>
  </div>

  <div class="pane glass" id="ctl">
    <div class="ttl" id="ctltl"><b>ORRERY CONTROL</b><span id="ctlfold">[ \u2212 ]</span></div>
    <div class="bd">
      <!-- Both shelves are filled by the CONTROL DECK block from the KNOBS
           table, not written out here. Thirty-odd sliders spelt in markup is
           thirty chances for an id to disagree with the code that reads it,
           and \u2014 the reason it changed \u2014 which shelf a knob sits on is the
           reader's to decide and cannot be a fact about the document. -->
      <div id="ctlknobs">
        <!-- Above the knobs because it is the knobs: eight of them at once. -->
        <div id="qrow" data-i18n-title="q.t"><b>QUALITY</b>
          <div class="langsel qsel" id="qsel">
            <u data-q="cinematic">CINEMA</u><u data-q="balanced">BALANCED</u><u data-q="fast">FAST</u>
          </div>
        </div>
        <div id="ctlgrid"></div>
        <div id="advtog">\u25B8 ADVANCED</div>
        <div id="ctladv"></div>
      </div>
      <div class="sep"></div>
      <div class="vs">
        <div class="langsel" id="langsel">
          <u data-l="ko">\uD55C</u><u data-l="en">EN</u><u data-l="ja">\u65E5</u><u data-l="zh">\u4E2D</u>
        </div>
        <div class="mini" id="b-load" data-i18n="btn.load">\u25A3 \uBCFC\uD2B8 \uD3F4\uB354 \uC5F4\uAE30</div>
        <div class="mini am" id="b-clear" style="display:none" data-i18n="btn.clear">\u2715 \uBCFC\uD2B8 \uBE44\uC6B0\uAE30</div>
        <div class="mini" id="b-gen" data-i18n="btn.gen" data-i18n-title="btn.gen.t">\u25CC \uD56D\uC131\uACC4 \uC0DD\uC131</div>
        <div class="mini" id="b-post" data-i18n="btn.post" data-i18n-title="btn.post.t">\u2913 \uD3EC\uC2A4\uD130</div>
        <div class="mini" id="b-snd" data-i18n="btn.snd" data-i18n-title="btn.snd.t">\u266A \uC0AC\uC6B4\uB4DC</div>
        <div class="mini" id="b-rst" data-i18n="btn.rst">\u21BA \uC124\uC815 \uCD08\uAE30\uD654</div>
      </div>
    </div>
  </div>

  <div class="pane glass foldable" id="keys">
    <div class="ttl"><b>SHORTCUTS</b>
      <span class="tr"><i class="fx" id="keyshelp" data-i18n-title="guide.open">[ ? ]</i><i class="fx" id="keysfold">[ \u2212 ]</i></span>
    </div>
    <div class="bd" style="padding:7px 10px">
      <div class="row" id="k-open" style="display:none"><span>OPEN NOTE</span><span>O \xB7 CTRL-CLICK</span></div>
      <div class="row"><span>COMMAND</span><span>/ \xB7 CTRL-K</span></div>
      <div class="row"><span>MIND MAP</span><span>M \xB7 DBL-CLICK</span></div>
      <div class="row"><span>GENESIS</span><span>G</span></div>
      <div class="row"><span>RIPPLE \xB7 POSTER</span><span>SPACE \xB7 P</span></div>
      <div class="row"><span>PHOTO CARD</span><span>C</span></div>
      <div class="row"><span>LINK LAYER</span><span>L</span></div>
      <div class="row"><span>REFERENCE PLANE</span><span>X</span></div>
      <div class="row"><span>RESET \xB7 HIDE HUD</span><span>R \xB7 H</span></div>
      <div class="row"><span>GUIDE</span><span>?</span></div>
      <div class="row"><span>DRAG / WHEEL</span><span>ORBIT \xB7 ZOOM</span></div>
      <div class="row"><span>RIGHT-DRAG</span><span>PAN</span></div>
      <div class="row"><span>SHIFT+DRAG</span><span>MOVE NODE</span></div>
    </div>
  </div>

  <div class="pane glass" id="insp">
    <div class="ttl"><b>NODE INSPECTOR</b><span id="i-kind">\u2014</span></div>
    <div class="bd">
      <div id="i-empty" data-i18n="insp.empty">\uB300\uC0C1\uC744 \uC9C0\uC815\uD558\uC2ED\uC2DC\uC624<br><span style="opacity:.6">\uB178\uB4DC\uB97C \uD074\uB9AD</span></div>
      <div id="i-real" style="display:none">
        <div id="i-name"></div>
        <div id="i-path"></div>
        <!-- What you can do with the note comes straight after which note it
             is. At the foot of the panel the buttons were below every link the
             note has, which on a well-linked note is off the bottom of the
             pane \u2014 the actions went missing exactly on the notes that matter. -->
        <div id="i-acts">
        <div class="mini host vio" id="i-open" style="display:none" data-i18n="insp.open">\u2197 \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30 [O]</div>
        <div class="mini am" id="i-go" data-i18n="insp.go">\u25CE \uC774\uB3D9\uD558\uAE30</div>
        <div class="mini" id="i-mm" data-i18n="insp.mm">\u25C8 \uB9C8\uC778\uB4DC\uB9F5 \uC5F4\uAE30 [M]</div>
        <div class="mini" id="i-ripple" data-i18n="insp.ripple">\u25C9 \uC5EC\uAE30\uC11C \uD30C\uBB38 \uC77C\uC73C\uD0A4\uAE30 [SPACE]</div>
        <div class="mini" id="i-route" data-i18n="insp.route">\u25C7 \uC5EC\uAE30\uC11C \uACBD\uB85C \uCC3E\uAE30</div>
        <div class="mini" id="i-core" data-i18n="insp.core">\u2605 \uC774 \uB178\uD2B8\uB97C \uC911\uC2EC \uD56D\uC131\uC73C\uB85C</div>
        </div>
        <div class="cbox">
          <div><u id="c-pl">0</u><s data-i18n="cnt.links">\uC5F0\uACB0 \uD589\uC131</s></div>
          <div><u id="c-mo">0</u><s data-i18n="cnt.moons">\uC9C1\uC18D \uC704\uC131</s></div>
          <div><u id="c-mo2">0</u><s data-i18n="cnt.far">\uC5F0\uACB0 \uC704\uC131</s></div>
        </div>
        <!-- the note's own front-matter properties; see propsOf -->
        <div id="i-props"></div>
        <div id="i-tags"></div>
        <div id="i-x"></div>
        <div id="i-links"></div>
        <!-- the orbit this body is actually on \u2014 see orbitReadout() -->
        <div class="cbox orb" id="i-orb">
          <div><u id="o-a">\u2014</u><s data-i18n="orb.a">\uC7A5\uBC18\uACBD</s></div>
          <div><u id="o-e">\u2014</u><s data-i18n="orb.e">\uC774\uC2EC\uB960</s></div>
          <div><u id="o-p">\u2014</u><s data-i18n="orb.p">\uACF5\uC804 \uC8FC\uAE30</s></div>
          <div><u id="o-i">\u2014</u><s data-i18n="orb.i">\uADA4\uB3C4 \uACBD\uC0AC</s></div>
        </div>
      </div>
    </div>
  </div>

  <div class="pane glass" id="gen">
    <div class="ttl"><b data-i18n="gen.ttl">GENESIS \xB7 \uD56D\uC131\uACC4 \uC0DD\uC131</b><span id="gen-date">\u2014</span><span class="fx" id="gen-x" data-i18n-title="gen.close.t">[ \u2715 ]</span></div>
    <div class="bd">
      <div id="genstage"><u id="gen-ph">VOID</u><s id="gen-desc" data-i18n="gen.p0">\uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC2B5\uB2C8\uB2E4</s></div>
      <div id="genrow">
        <u id="gen-play" data-i18n-title="gen.play.t">\u25B6</u>
        <u id="gen-rst" data-i18n-title="gen.rst.t">\u21BA</u>
        <input type="range" id="gen-r" min="0" max="1000" step="1" value="0">
        <u id="gen-spd" data-i18n-title="gen.spd.t">1\xD7</u>
        <s id="gen-cnt">0</s>
      </div>
      <div id="genmarks"></div>
    </div>
  </div>

</div>


<div id="tgt"></div>

<!-- The photo card: a 9:16 frame over the cosmos, the stats chosen beside
     it. The canvas itself is moved into the frame's middle while this is up,
     so what is on screen is the picture that is saved. See PHOTO CARD. -->
<div id="card">
  <div id="card-frame">
    <canvas id="card-bands"></canvas>
    <div id="card-cd"></div>
    <div id="card-recbar"><i id="card-bar"></i><span id="card-t"></span></div>
  </div>
  <div class="glass" id="card-pnl">
    <div class="ttl"><b data-i18n="card.ttl">\uD3EC\uD1A0\uCE74\uB4DC</b>
      <span class="tr"><i id="card-n">0 / 6</i><i class="fx" id="card-x" data-i18n-title="dock.close">&#x2715;</i></span>
    </div>
    <div class="bd">
      <div class="shsel" id="card-shape" data-i18n-title="card.shape.t">
        <u data-s="9:16">9:16</u><u data-s="4:5">4:5</u><u data-s="1:1">1:1</u><u data-s="16:9">16:9</u>
      </div>
      <div id="card-hint" data-i18n="card.hint"></div>
      <div id="card-opts"></div>
      <div id="card-acts">
        <div class="mini" id="card-png" data-i18n="card.png">\u2913 \uC774\uBBF8\uC9C0</div>
        <div class="mini am" id="card-mp4" data-i18n="card.mp4">\u25CF 15\uCD08 \uB179\uD654</div>
      </div>
      <!-- YEAR IN ORBIT: a year-end special, gone after January. See WRAP. -->
      <div class="mini vio" id="card-wrap" data-i18n="card.wrap">\u2726 \uD55C \uD574 \uC6B0\uC8FC \uC601\uC0C1</div>
      <div id="card-wrap-d" data-i18n="card.wrap.d"></div>
    </div>
  </div>
</div>

<div class="glass" id="srch">
  <input id="sin" data-i18n-ph="search.ph" placeholder="\uB178\uD2B8 \uAC80\uC0C9 \u2026" autocomplete="off" spellcheck="false">
  <span id="sx" data-i18n-title="search.close.t" title="\uB2EB\uAE30 [Esc]">\u2715</span>
  <div id="sres"></div>
</div>

<div id="mind">
  <div class="glass" id="mindbox">
    <div class="ttl">
      <b style="flex:0 0 auto">MIND MAP</b>
      <div id="mmnav">
        <div id="mmback" data-i18n="mm.back">\u2190 \uB4A4\uB85C</div>
        <div id="mmcrumbs"></div>
      </div>
      <s id="mm-close" data-i18n="mm.close">\uB2EB\uAE30 [ ESC ]</s>
    </div>
    <div id="mindbody">
      <div id="mmside">
        <div class="mmsec">
          <div id="mm-kind">\u2014</div>
          <div id="mm-name"></div>
          <div id="mm-path"></div>
        </div>
        <div class="mmsec">
          <h4 data-i18n="mm.sec.conn">\uC5F0\uACB0</h4>
          <div class="cbox" style="margin-bottom:0">
            <div><u id="m-pl">0</u><s data-i18n="cnt.links">\uC5F0\uACB0 \uD589\uC131</s></div>
            <div><u id="m-mo">0</u><s data-i18n="cnt.moons">\uC9C1\uC18D \uC704\uC131</s></div>
            <div><u id="m-mo2">0</u><s data-i18n="cnt.far">\uC5F0\uACB0 \uC704\uC131</s></div>
          </div>
        </div>
        <div class="mmsec" id="mm-tagsec">
          <h4 data-i18n="mm.sec.tags">\uD0DC\uADF8</h4>
          <div id="mm-tags" style="display:flex;flex-wrap:wrap;gap:4px"></div>
        </div>
        <div class="mmsec">
          <h4 data-i18n="mm.sec.excerpt">\uBC1C\uCDCC</h4>
          <div id="mm-x"></div>
        </div>
        <div class="mmsec">
          <h4 data-i18n="mm.sec.links">\uB9C1\uD06C</h4>
          <div id="mm-links"></div>
        </div>
        <div class="mmsec act">
          <div class="mini host vio" id="mm-open" style="display:none" data-i18n="mm.open">\u2197 \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30</div>
          <div class="mini am" id="mm-go" data-i18n="mm.go">\u25CE \uC774 \uB178\uB4DC\uB85C \uC774\uB3D9</div>
          <div class="mini" id="mm-center" data-i18n="mm.center">\u25C8 \uC774 \uB178\uB4DC\uB97C \uC911\uC2EC\uC73C\uB85C</div>
        </div>
      </div>
    </div>
    <div id="mmfoot">
      <div id="mmview">
        <u id="mm-hop" data-i18n="mm.hop" data-i18n-title="mm.hop.t">\u25CC 2\uD649</u>
        <i id="mmkeys" data-i18n="mm.keys"></i>
      </div>
      <div id="mmlegend">
        <b><u style="background:#5cd8ff"></u><i data-i18n="leg.wiki" style="font-style:normal">\uC704\uD0A4\uB9C1\uD06C</i></b>
        <b><u style="background:repeating-linear-gradient(90deg,#ff9d3c 0 4px,transparent 4px 7px)"></u><i data-i18n="leg.src" style="font-style:normal">\uCD9C\uCC98</i></b>
        <b id="mmleg2" style="display:none"><u style="background:rgba(150,210,255,.4)"></u><i data-i18n="mm.hop2" style="font-style:normal">2\uD649</i></b>
      </div>
      <div id="mmhint" data-i18n="mm.hint">\uD074\uB9AD = \uC120\uD0DD \xB7 \uB354\uBE14\uD074\uB9AD = \uC911\uC2EC \uC774\uB3D9<br>\uB04C\uAE30 = \uC2DC\uC810 \uD68C\uC804 \xB7 \uD720 = \uD655\uB300</div>
    </div>
  </div>
</div>

<div id="hint">
  <u>EMPTY SPACE</u>
  <b data-i18n="hint.body">\uC544\uC9C1 \uBCFC\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD3F4\uB354\uB97C \uC774 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uAC70\uB098 \uC544\uB798 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694.</b>
  <em id="hint-btn" data-i18n="btn.load">\u25A3 \uBCFC\uD2B8 \uD3F4\uB354 \uC5F4\uAE30</em>
</div>

<div id="intro">
  <div class="glass" id="introcard">
    <!-- The title stays English with every other pane's: it is what this card
         is identified by, and see the I18N block on why chrome does not move. -->
    <div class="ttl"><b>FIRST FLIGHT</b><span class="fx" id="introx">[ \u2715 ]</span></div>
    <div class="bd">
      <p id="introlede" data-i18n="intro.lede">\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131\uC785\uB2C8\uB2E4. \uC544\uB798 \uB137\uC774\uBA74 \uCDA9\uBD84\uD788 \uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.</p>
      <div class="introrow"><u data-i18n="intro.k1">\uB04C\uAE30 \xB7 \uD720</u><b data-i18n="intro.d1">\uB458\uB7EC\uBCF4\uAE30 \u2014 \uADA4\uB3C4 \uD68C\uC804\uACFC \uD655\uB300</b></div>
      <!-- Right-drag gets its own line because Obsidian's own graph pans on a
           plain drag: a reader coming from there tries that first, gets a
           turn instead, and concludes there is no pan at all. -->
      <div class="introrow"><u data-i18n="intro.k7">\uC624\uB978\uCABD \uB04C\uAE30</u><b data-i18n="intro.d7">\uD654\uBA74 \uC62E\uAE30\uAE30 \u2014 \uBCF4\uB294 \uACF3\uC744 \uC606\uC73C\uB85C \uBC00\uAE30</b></div>
      <!-- Click before M: the mind map is something you do to a note, so the
           card first has to say how a note is picked. G is on the card because
           it is the one thing here nothing else does, and a reader who never
           presses it has not seen the orrery. / is one [ ? ] away. -->
      <div class="introrow"><u data-i18n="intro.k5">\uD074\uB9AD</u><b data-i18n="intro.d5">\uB178\uD2B8 \uC77D\uAE30 \u2014 \uC18D\uC131\xB7\uB9C1\uD06C\xB7\uBC1C\uCDCC\uAC00 \uC624\uB978\uCABD\uC5D0 \uB739\uB2C8\uB2E4</b></div>
      <div class="introrow"><u data-i18n="intro.k3">M \xB7 \uB354\uBE14\uD074\uB9AD</u><b data-i18n="intro.d3">\uB178\uD2B8 \uD558\uB098\uC758 \uC774\uC6C3\uC744 \uB9C8\uC778\uB4DC\uB9F5\uC73C\uB85C \uD3BC\uCE58\uAE30</b></div>
      <div class="introrow"><u>G</u><b data-i18n="intro.d6">\uBCFC\uD2B8\uAC00 \uC0DD\uACA8\uB09C \uC21C\uC11C\uB300\uB85C \uB2E4\uC2DC \uC7AC\uC0DD\uD558\uAE30</b></div>
      <!-- The view opens beside one planet, so the way out to the rest of the
           vault has to be on the first card. -->
      <div class="introrow"><u>R</u><b data-i18n="intro.d8">\uBCFC\uD2B8 \uC804\uCCB4 \uBCF4\uAE30, \uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uCC98\uC74C \uD589\uC131\uC73C\uB85C</b></div>
      <div class="introrow" id="introopen" style="display:none"><u>O</u><b data-i18n="intro.d4">\uACE0\uB978 \uB178\uD2B8\uB97C \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30</b></div>
      <p id="introfoot" data-i18n="intro.foot">\uB098\uBA38\uC9C0\uB294 \uC67C\uCABD \uC544\uB798 SHORTCUTS \uBAA9\uB85D\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. [ ? ] \uB97C \uB204\uB974\uBA74 \uC774 \uC548\uB0B4\uAC00 \uB2E4\uC2DC \uC5F4\uB9BD\uB2C8\uB2E4.</p>
      <div id="introbtns">
        <div class="btn" id="introgen" data-i18n="intro.gen">\u25CC \uC81C\uB124\uC2DC\uC2A4 \uBCF4\uAE30</div>
        <div class="btn alt" id="introgo" data-i18n="intro.go">\u25B6 \uB458\uB7EC\uBCF4\uAE30</div>
      </div>
    </div>
  </div>
</div>

<div id="guide">
  <div class="glass" id="guidecard">
    <!-- Titles stay English with the rest of the HUD chrome; see the I18N
         block on why the panes do not move and the prose does. -->
    <div class="ttl"><b>GUIDE</b><span class="fx" id="guidex">[ \u2715 ]</span></div>
    <div class="bd">
      <p id="guidelede" data-i18n="guide.lede">\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131, \uC778\uC6A9\uB41C \uCD9C\uCC98\uB294 \uC704\uC131\uC785\uB2C8\uB2E4. \uC544\uB798\uB294 \uD654\uBA74\uC774 \uD560 \uC218 \uC788\uB294 \uC77C \uC804\uBD80\uC785\uB2C8\uB2E4.</p>
      <div id="guidebody"></div>
      <p id="guidefoot"></p>
    </div>
  </div>
</div>

<div id="toast"></div>

<input type="file" id="fpick" webkitdirectory directory multiple
       accept=".md,.markdown,.txt" style="display:none">
<input type="file" id="fpick2" webkitdirectory directory multiple
       accept=".md,.markdown,.txt" style="display:none">

<div id="drop"><u>VAULT DROP<b data-i18n="drop.body">\uD3F4\uB354\uB098 \uB9C8\uD06C\uB2E4\uC6B4 \uD30C\uC77C\uC744 \uB193\uC73C\uBA74 \uADF8 \uBCFC\uD2B8\uB85C \uC6B0\uC8FC\uB97C \uB9CC\uB4ED\uB2C8\uB2E4</b></u></div>

<div id="load">
  <div id="loadmsg">READING VAULT</div>
  <div id="loadbar"><i></i></div>
  <div id="loadsub"></div>
</div>

<div id="boot">
  <h1>VAULT ORRERY</h1>
  <h2 data-i18n="boot.tag">\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131 \u2014 \uBCFC\uD2B8\uAC00 \uC790\uB77C\uC628 \uACFC\uC815\uC744 \uB2E4\uC2DC \uBD05\uB2C8\uB2E4</h2>
  <div id="blog"></div>
  <div class="langsel" id="blangsel">
    <u data-l="ko">\uD55C\uAD6D\uC5B4</u><u data-l="en">English</u><u data-l="ja">\u65E5\u672C\u8A9E</u><u data-l="zh">\u4E2D\u6587</u>
  </div>
  <div id="bpick" data-i18n="boot.pick">\uBCFC\uD2B8 \uD3F4\uB354\uB97C \uC9C0\uC815\uD558\uBA74 \uADF8 \uADDC\uBAA8\uC5D0 \uB9DE\uB294 \uD589\uC131\uACC4\uAC00 \uB9CC\uB4E4\uC5B4\uC9D1\uB2C8\uB2E4.</div>
  <div id="bbtns">
    <div class="btn" id="b-folder" data-i18n="boot.upload">\u25A3 \uD30C\uC77C \uC5C5\uB85C\uB4DC \uD558\uAE30</div>
    <div class="btn alt" id="b-go" data-i18n="boot.start">\u25B6 \uC2DC\uC791\uD558\uAE30</div>
  </div>
  <div id="bnote" data-i18n="boot.note">
    \uD3F4\uB354\uB97C \uC9C0\uC815\uD558\uC9C0 \uC54A\uACE0 \uC2DC\uC791\uD558\uBA74 \uBE48 \uC6B0\uC8FC\uC5D0\uC11C \uCD9C\uBC1C\uD569\uB2C8\uB2E4 \u2014 \uC5B8\uC81C\uB4E0 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uC73C\uBA74 \uB429\uB2C8\uB2E4.
  </div>
</div>

<!-- Loaded from disk, never from a CDN: Obsidian's community plugin policy
     forbids fetching remote code at runtime. See THIRD-PARTY-NOTICES.md for
     what belongs in vendor/. -->`;function cb(r,e,t){let i=t||null,o=()=>r.clientWidth||1,s=()=>r.clientHeight||1;function d(n){let a=r.getBoundingClientRect();return(n.clientX-a.left)/(a.width||1)*2-1}function f(n){let a=r.getBoundingClientRect();return-((n.clientY-a.top)/(a.height||1))*2+1}let v=[];function g(n,a,l){window.addEventListener(n,a,l),v.push(()=>window.removeEventListener(n,a,l))}function S(n,a,l){document.addEventListener(n,a,l),v.push(()=>document.removeEventListener(n,a,l))}function M(n,a,l){window.removeEventListener(n,a,l)}let _=e&&typeof e.get=="function"?e:(()=>{let n=new Map;return{get:a=>n.has(a)?n.get(a):null,set:(a,l)=>{n.set(a,String(l))}}})(),p=n=>r.querySelector("#"+n),C=Math.PI*2,R=(n,a,l)=>n<a?a:n>l?l:n,F=(n,a,l)=>n+(a-n)*l,E={on:!!(typeof i!="undefined"&&i&&i.float||/[?&]float=1\b/.test(location.search)),fit:typeof i!="undefined"&&i&&+i.fit>0?+i.fit:.6,linkGain:2.6,linkWidth:1.5,linkRest:.35},x={on:E.on||!!(typeof i!="undefined"&&i&&i.mini||/[?&]mini=1\b/.test(location.search)),step:E.on?1e3/30:1e3/20},H={last:0,touch:performance.now(),idleMs:2e4,idleStep:1e3/30,on:!1,share:.2,maxStep:1e3/8,awayMs:2e3,cost:0};function Y(){H.touch=performance.now()}x.on&&r.classList.add("mini"),E.on&&r.classList.add("float");let q={open:new Set,pin:new Set},k=["idp","leg","ctl","keys"],J=null,he=null,ue=null,Ee=0,j={on:!1,frame:null,hole:null,shot:!1,rec:null,cd:0,sel:[],vals:null,bands:null,out:null,wrap:!1,wrapRate:void 0},ye=n=>String(n).replace(/[&<>]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[a]),ie=["ko","en","ja","zh"],me={"btn.load":["\u25A3 \uBCFC\uD2B8 \uD3F4\uB354 \uC5F4\uAE30","\u25A3 OPEN VAULT","\u25A3 \u30DC\u30EB\u30C8\u3092\u958B\u304F","\u25A3 \u6253\u5F00\u4ED3\u5E93"],"btn.clear":["\u2715 \uBCFC\uD2B8 \uBE44\uC6B0\uAE30","\u2715 CLEAR VAULT","\u2715 \u30DC\u30EB\u30C8\u3092\u7A7A\u306B","\u2715 \u6E05\u7A7A\u4ED3\u5E93"],"btn.gen":["\u25CC \uD56D\uC131\uACC4 \uC0DD\uC131","\u25CC GENESIS","\u25CC \u661F\u7CFB\u751F\u6210","\u25CC \u661F\u7CFB\u751F\u6210"],"btn.gen.t":["\uBB34\uC5D0\uC11C \uD56D\uC131\uACC4\uAE4C\uC9C0 \u2014 \uC9C0\uC2DD\uCCB4\uACC4\uAC00 \uB9CC\uB4E4\uC5B4\uC9C0\uB294 \uACFC\uC815 [G]","From void to star system \u2014 the knowledge base being made [G]","\u7121\u304B\u3089\u661F\u7CFB\u307E\u3067 \u2014 \u77E5\u8B58\u4F53\u7CFB\u304C\u5F62\u3065\u304F\u3089\u308C\u308B\u904E\u7A0B [G]","\u4ECE\u865A\u65E0\u5230\u661F\u7CFB \u2014 \u77E5\u8BC6\u4F53\u7CFB\u7684\u5F62\u6210\u8FC7\u7A0B [G]"],"btn.post":["\u2913 \uD3EC\uC2A4\uD130","\u2913 POSTER","\u2913 \u30DD\u30B9\u30BF\u30FC","\u2913 \u6D77\u62A5"],"btn.post.t":["HUD \uC5C6\uC774 \uACE0\uD574\uC0C1\uB3C4 PNG \uC800\uC7A5 [P]","Save a high-resolution PNG with no HUD [P]","HUD\u306A\u3057\u3067\u9AD8\u89E3\u50CF\u5EA6PNG\u3092\u4FDD\u5B58 [P]","\u4FDD\u5B58\u65E0HUD\u7684\u9AD8\u5206\u8FA8\u7387PNG [P]"],"btn.snd":["\u266A \uC0AC\uC6B4\uB4DC","\u266A SOUND","\u266A \u30B5\u30A6\u30F3\u30C9","\u266A \u58F0\u97F3"],"btn.snd.t":["\uC570\uBE44\uC5B8\uD2B8 \uC0AC\uC6B4\uB4DC \uCF1C\uAE30 / \uB044\uAE30 [U]","Ambient sound on / off [U]","\u30A2\u30F3\u30D3\u30A8\u30F3\u30C8\u30B5\u30A6\u30F3\u30C9 \u30AA\u30F3 / \u30AA\u30D5 [U]","\u73AF\u5883\u97F3\u6548 \u5F00 / \u5173 [U]"],"btn.rst":["\u21BA \uC124\uC815 \uCD08\uAE30\uD654","\u21BA RESET","\u21BA \u8A2D\u5B9A\u30EA\u30BB\u30C3\u30C8","\u21BA \u91CD\u7F6E\u8BBE\u7F6E"],"boot.l1":["\uB80C\uB354 \uD30C\uC774\uD504\uB77C\uC778 \uCD08\uAE30\uD654","render pipeline","\u30EC\u30F3\u30C0\u30FC\u30D1\u30A4\u30D7\u30E9\u30A4\u30F3\u521D\u671F\u5316","\u6E32\u67D3\u7BA1\u7EBF\u521D\u59CB\u5316"],"boot.l2":["\uC2EC\uC6B0\uC8FC \uBC30\uACBD \uC0DD\uC131","deep-space backdrop","\u6DF1\u5B87\u5B99\u80CC\u666F\u306E\u751F\u6210","\u6DF1\u7A7A\u80CC\u666F\u751F\u6210"],"boot.l3":["\uD56D\uC131\uACC4 \uADA4\uB3C4 \uC5D4\uC9C4 \uB300\uAE30","orbital engine","\u661F\u7CFB\u8ECC\u9053\u30A8\u30F3\u30B8\u30F3\u5F85\u6A5F","\u661F\u7CFB\u8F68\u9053\u5F15\u64CE\u5F85\u673A"],"boot.l4":["\uC870\uBA85 \xB7 \uADF8\uB808\uC774\uB4DC","light and grade","\u7167\u660E \xB7 \u30B0\u30EC\u30FC\u30C9","\u5149\u7167 \xB7 \u8C03\u8272"],"boot.l5":["\uBCFC\uD2B8 \uC778\uB371\uC2A4","vault index","\u30DC\u30EB\u30C8\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9","\u4ED3\u5E93\u7D22\u5F15"],"boot.wait":["\uB300\uAE30 \uC911","WAITING","\u5F85\u6A5F\u4E2D","\u7B49\u5F85\u4E2D"],"boot.pick":["\uBCFC\uD2B8 \uD3F4\uB354\uB97C \uC9C0\uC815\uD558\uBA74 \uADF8 \uADDC\uBAA8\uC5D0 \uB9DE\uB294 \uD589\uC131\uACC4\uAC00 \uB9CC\uB4E4\uC5B4\uC9D1\uB2C8\uB2E4.","Point this at a vault folder and a star system is built to its scale.","\u30DC\u30EB\u30C8\u30D5\u30A9\u30EB\u30C0\u3092\u6307\u5B9A\u3059\u308B\u3068\u3001\u305D\u306E\u898F\u6A21\u306B\u5408\u3063\u305F\u60D1\u661F\u7CFB\u304C\u4F5C\u3089\u308C\u307E\u3059\u3002","\u6307\u5B9A\u4ED3\u5E93\u6587\u4EF6\u5939\u540E\uFF0C\u4F1A\u751F\u6210\u4E0E\u5176\u89C4\u6A21\u76F8\u79F0\u7684\u884C\u661F\u7CFB\u3002"],"boot.upload":["\u25A3 \uB0B4 \uBCFC\uD2B8 \uD3F4\uB354 \uC5F4\uAE30","\u25A3 OPEN MY VAULT FOLDER","\u25A3 \u81EA\u5206\u306E\u30DC\u30EB\u30C8\u3092\u958B\u304F","\u25A3 \u6253\u5F00\u6211\u7684\u4ED3\u5E93\u6587\u4EF6\u5939"],"boot.start":["\u25B6 \uC2DC\uC791\uD558\uAE30","\u25B6 START","\u25B6 \u30B9\u30BF\u30FC\u30C8","\u25B6 \u5F00\u59CB"],"boot.note":["\uD3F4\uB354\uB97C \uC9C0\uC815\uD558\uC9C0 \uC54A\uACE0 \uC2DC\uC791\uD558\uBA74 \uBE48 \uC6B0\uC8FC\uC5D0\uC11C \uCD9C\uBC1C\uD569\uB2C8\uB2E4 \u2014 \uC5B8\uC81C\uB4E0 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uC73C\uBA74 \uB429\uB2C8\uB2E4.<br>\uC870\uC791\uC740 \uC804\uBD80 \uB9C8\uC6B0\uC2A4\uC640 \uD0A4\uBCF4\uB4DC\uB85C \uAC00\uB2A5\uD569\uB2C8\uB2E4.<br>\uD30C\uC77C\uC740 \uBE0C\uB77C\uC6B0\uC800 \uC548\uC5D0\uC11C\uB9CC \uCC98\uB9AC\uB418\uBA70 \uC5B4\uB514\uC5D0\uB3C4 \uC804\uC1A1\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","Start without a folder and you begin in empty space \u2014 drop one on the window whenever you like.<br>Everything is reachable with the mouse and keyboard.<br>Files are processed inside the browser and are never sent anywhere.","\u30D5\u30A9\u30EB\u30C0\u3092\u6307\u5B9A\u305B\u305A\u306B\u59CB\u3081\u308B\u3068\u3001\u7A7A\u306E\u5B87\u5B99\u304B\u3089\u51FA\u767A\u3057\u307E\u3059 \u2014 \u3044\u3064\u3067\u3082\u30A6\u30A3\u30F3\u30C9\u30A6\u306B\u30C9\u30ED\u30C3\u30D7\u3067\u304D\u307E\u3059\u3002<br>\u64CD\u4F5C\u306F\u3059\u3079\u3066\u30DE\u30A6\u30B9\u3068\u30AD\u30FC\u30DC\u30FC\u30C9\u3067\u53EF\u80FD\u3067\u3059\u3002<br>\u30D5\u30A1\u30A4\u30EB\u306F\u30D6\u30E9\u30A6\u30B6\u5185\u3067\u306E\u307F\u51E6\u7406\u3055\u308C\u3001\u3069\u3053\u306B\u3082\u9001\u4FE1\u3055\u308C\u307E\u305B\u3093\u3002","\u4E0D\u6307\u5B9A\u6587\u4EF6\u5939\u76F4\u63A5\u5F00\u59CB\uFF0C\u5C06\u4ECE\u7A7A\u767D\u5B87\u5B99\u51FA\u53D1 \u2014 \u968F\u65F6\u53EF\u4EE5\u628A\u6587\u4EF6\u5939\u62D6\u5230\u7A97\u53E3\u4E0A\u3002<br>\u6240\u6709\u64CD\u4F5C\u90FD\u80FD\u7528\u9F20\u6807\u548C\u952E\u76D8\u5B8C\u6210\u3002<br>\u6587\u4EF6\u4EC5\u5728\u6D4F\u89C8\u5668\u5185\u5904\u7406\uFF0C\u4E0D\u4F1A\u53D1\u9001\u5230\u4EFB\u4F55\u5730\u65B9\u3002"],"boot.staged":["\u2713 {name} \xB7 \uB178\uD2B8 {n}\uAC1C \uC900\uBE44\uB428","\u2713 {name} \xB7 {n} notes ready","\u2713 {name} \xB7 \u30CE\u30FC\u30C8 {n} \u4EF6 \u6E96\u5099\u5B8C\u4E86","\u2713 {name} \xB7 \u5DF2\u51C6\u5907 {n} \u7BC7\u7B14\u8BB0"],"boot.nofold":["\uC120\uD0DD\uB41C \uD3F4\uB354","the selected folder","\u9078\u629E\u3055\u308C\u305F\u30D5\u30A9\u30EB\u30C0","\u6240\u9009\u6587\u4EF6\u5939"],"boot.nomd":["\uADF8 \uD3F4\uB354\uC5D0\uC11C \uB9C8\uD06C\uB2E4\uC6B4 \uD30C\uC77C\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.","No markdown files in that folder.","\u305D\u306E\u30D5\u30A9\u30EB\u30C0\u306B\u30DE\u30FC\u30AF\u30C0\u30A6\u30F3\u30D5\u30A1\u30A4\u30EB\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002","\u5728\u8BE5\u6587\u4EF6\u5939\u4E2D\u672A\u627E\u5230 Markdown \u6587\u4EF6\u3002"],"hud.sub":["\uD3F4\uB354\uB294 \uD56D\uC131 \xB7 \uB178\uD2B8\uB294 \uD589\uC131","FOLDERS ARE STARS \xB7 NOTES ORBIT","\u30D5\u30A9\u30EB\u30C0\u306F\u6052\u661F \xB7 \u30CE\u30FC\u30C8\u306F\u60D1\u661F","\u6587\u4EF6\u5939\u662F\u6052\u661F \xB7 \u7B14\u8BB0\u662F\u884C\u661F"],"hud.inst.t":["\uCE74\uBA54\uB77C \uACC4\uAE30 \u2014 \uAC70\uB9AC, \uCD95\uCC99, \uD504\uB808\uC784","Camera readings \u2014 range, scale, frame rate","\u30AB\u30E1\u30E9\u8A08\u5668 \u2014 \u8DDD\u96E2\u30FB\u7E2E\u5C3A\u30FB\u30D5\u30EC\u30FC\u30E0","\u76F8\u673A\u8BFB\u6570 \u2014 \u8DDD\u79BB\u3001\u6BD4\u4F8B\u3001\u5E27\u7387"],"boot.tag":["\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131 \u2014 \uBCFC\uD2B8\uAC00 \uC790\uB77C\uC628 \uACFC\uC815\uC744 \uB2E4\uC2DC \uBD05\uB2C8\uB2E4","Folders are stars, notes orbit them \u2014 and the vault replays how it grew","\u30D5\u30A9\u30EB\u30C0\u306F\u6052\u661F\u3001\u30CE\u30FC\u30C8\u306F\u60D1\u661F \u2014 \u30DC\u30EB\u30C8\u304C\u80B2\u3063\u305F\u9806\u306B\u518D\u751F\u3057\u307E\u3059","\u6587\u4EF6\u5939\u662F\u6052\u661F\uFF0C\u7B14\u8BB0\u73AF\u7ED5\u5176\u8FD0\u884C \u2014 \u5E76\u91CD\u653E\u4ED3\u5E93\u7684\u6210\u957F\u8FC7\u7A0B"],"insp.empty":['\uD589\uC131\uC744 \uD074\uB9AD\uD558\uBA74 \uB178\uD2B8\uB97C \uC77D\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4<br><span style="opacity:.6">\uB354\uBE14\uD074\uB9AD \u2014 \uB9C8\uC778\uB4DC\uB9F5 \xB7 / \u2014 \uAC80\uC0C9</span>','Click a planet to read its note<br><span style="opacity:.6">Double-click \u2014 mind map \xB7 / \u2014 search</span>','\u60D1\u661F\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u30CE\u30FC\u30C8\u3092\u8AAD\u3081\u307E\u3059<br><span style="opacity:.6">\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF \u2014 \u30DE\u30A4\u30F3\u30C9\u30DE\u30C3\u30D7 \xB7 / \u2014 \u691C\u7D22</span>','\u70B9\u51FB\u884C\u661F\u5373\u53EF\u9605\u8BFB\u7B14\u8BB0<br><span style="opacity:.6">\u53CC\u51FB \u2014 \u601D\u7EF4\u5BFC\u56FE \xB7 / \u2014 \u641C\u7D22</span>'],"cnt.links":["\uC5F0\uACB0 \uD589\uC131","LINKED","\u63A5\u7D9A\u60D1\u661F","\u8FDE\u63A5\u884C\u661F"],"cnt.moons":["\uC9C1\uC18D \uC704\uC131","MOONS","\u76F4\u5C5E\u885B\u661F","\u76F4\u5C5E\u536B\u661F"],"cnt.far":["\uC5F0\uACB0 \uC704\uC131","FAR MOONS","\u63A5\u7D9A\u885B\u661F","\u8FDE\u63A5\u536B\u661F"],"insp.go":["\u25CE \uC774\uB3D9\uD558\uAE30","\u25CE TRAVEL","\u25CE \u79FB\u52D5\u3059\u308B","\u25CE \u524D\u5F80"],"insp.mm":["\u25C8 \uB9C8\uC778\uB4DC\uB9F5 [M]","\u25C8 MIND MAP [M]","\u25C8 \u30DE\u30A4\u30F3\u30C9\u30DE\u30C3\u30D7 [M]","\u25C8 \u601D\u7EF4\u5BFC\u56FE [M]"],"insp.core":["\u2605 \uC911\uC2EC \uD56D\uC131\uC73C\uB85C","\u2605 MAKE IT THE HUB","\u2605 \u4E2D\u5FC3\u6052\u661F\u306B\u3059\u308B","\u2605 \u8BBE\u4E3A\u4E2D\u5FC3\u6052\u661F"],"insp.core.on":["\u2606 \uC911\uC2EC \uD574\uC81C (\uC790\uB3D9)","\u2606 RELEASE HUB (AUTO)","\u2606 \u4E2D\u5FC3\u6052\u661F\u3092\u89E3\u9664 (\u81EA\u52D5)","\u2606 \u89E3\u9664\u4E2D\u5FC3\u6052\u661F (\u81EA\u52A8)"],"core.set":["{n} \xB7 \uC774\uC81C \uC774 \uD56D\uC131\uACC4\uC758 \uC911\uC2EC\uC785\uB2C8\uB2E4","{n} is the centre now","{n} \xB7 \u3053\u306E\u661F\u7CFB\u306E\u4E2D\u5FC3\u306B\u306A\u308A\u307E\u3057\u305F","{n} \xB7 \u73B0\u5728\u662F\u8FD9\u4E2A\u661F\u7CFB\u7684\u4E2D\u5FC3"],"core.auto":["\uC911\uC2EC \uD56D\uC131\uC744 \uC790\uB3D9\uC73C\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4","The centre is chosen automatically again","\u4E2D\u5FC3\u6052\u661F\u3092\u81EA\u52D5\u9078\u629E\u306B\u623B\u3057\u307E\u3057\u305F","\u5DF2\u6062\u590D\u81EA\u52A8\u9009\u62E9\u4E2D\u5FC3\u6052\u661F"],"insp.ripple":["\u25C9 \uD30C\uBB38 [SPACE]","\u25C9 RIPPLE [SPACE]","\u25C9 \u6CE2\u7D0B [SPACE]","\u25C9 \u6D9F\u6F2A [SPACE]"],"insp.route":["\u25C7 \uACBD\uB85C \uCC3E\uAE30","\u25C7 ROUTE FROM HERE","\u25C7 \u3053\u3053\u304B\u3089\u7D4C\u8DEF","\u25C7 \u67E5\u627E\u8DEF\u5F84"],"insp.route.p":["\u25C7 \uB2E4\uB978 \uB05D \uACE0\uB974\uAE30","\u25C7 PICK THE OTHER END","\u25C7 \u3082\u3046\u4E00\u65B9\u306E\u7AEF\u3092\u9078\u629E","\u25C7 \u8BF7\u9009\u62E9\u53E6\u4E00\u7AEF"],"insp.route.c":["\u25C7 \uACBD\uB85C \uC9C0\uC6B0\uAE30","\u25C7 CLEAR THE ROUTE","\u25C7 \u7D4C\u8DEF\u3092\u6D88\u3059","\u25C7 \u6E05\u9664\u8DEF\u5F84"],"route.pick":["\uB2E4\uB978 \uCABD \uB05D\uC774 \uB420 \uB178\uD2B8\uB97C \uACE0\uB974\uC2ED\uC2DC\uC624","Pick the note at the other end","\u3082\u3046\u4E00\u65B9\u306E\u7AEF\u306E\u30CE\u30FC\u30C8\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044","\u8BF7\u9009\u62E9\u53E6\u4E00\u7AEF\u7684\u7B14\u8BB0"],"route.hops":["{n}\uD649","{n} hops","{n} \u30DB\u30C3\u30D7","{n} \u8DF3"],"route.none":["\uB450 \uB178\uD2B8\uB294 \uC774\uC5B4\uC838 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4","These two are not connected","\u3053\u306E2\u3064\u306F\u3064\u306A\u304C\u3063\u3066\u3044\u307E\u305B\u3093","\u8FD9\u4E24\u7BC7\u7B14\u8BB0\u6CA1\u6709\u8FDE\u63A5"],"route.clear":["\uACBD\uB85C\uB97C \uC9C0\uC6E0\uC2B5\uB2C8\uB2E4","Route cleared","\u7D4C\u8DEF\u3092\u6D88\u3057\u307E\u3057\u305F","\u5DF2\u6E05\u9664\u8DEF\u5F84"],"insp.nobody":["(\uBCF8\uBB38 \uC5C6\uC74C)","(no body text)","\uFF08\u672C\u6587\u306A\u3057\uFF09","\uFF08\u65E0\u6B63\u6587\uFF09"],"insp.broken":["\uB04A\uC5B4\uC9C4 \uB9C1\uD06C","BROKEN","\u30EA\u30F3\u30AF\u5207\u308C","\u65AD\u5F00\u7684\u94FE\u63A5"],"hud.broken":["\uB04A\uC5B4\uC9C4 \uB9C1\uD06C","BROKEN","\u30EA\u30F3\u30AF\u5207\u308C","\u65AD\u5F00\u7684\u94FE\u63A5"],"hud.off":["HUD \uC228\uAE40 \xB7 H \uB85C \uB2E4\uC2DC \uD45C\uC2DC","HUD hidden \xB7 H brings it back","HUD \u975E\u8868\u793A \xB7 H \u3067\u623B\u308B","HUD \u5DF2\u9690\u85CF \xB7 \u6309 H \u6062\u590D"],"broken.on":["\uB04A\uC5B4\uC9C4 \uB9C1\uD06C\uAC00 \uC788\uB294 \uB178\uD2B8\uB9CC","Only notes with broken links","\u30EA\u30F3\u30AF\u5207\u308C\u306E\u3042\u308B\u30CE\u30FC\u30C8\u306E\u307F","\u4EC5\u663E\u793A\u6709\u65AD\u5F00\u94FE\u63A5\u7684\u7B14\u8BB0"],"broken.off":["\uD544\uD130 \uD574\uC81C","Filter cleared","\u30D5\u30A3\u30EB\u30BF\u30FC\u89E3\u9664","\u5DF2\u6E05\u9664\u7B5B\u9009"],"broken.none":["\uB04A\uC5B4\uC9C4 \uB9C1\uD06C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4","No broken links in this vault","\u30EA\u30F3\u30AF\u5207\u308C\u306F\u3042\u308A\u307E\u305B\u3093","\u6B64\u4ED3\u5E93\u6CA1\u6709\u65AD\u5F00\u7684\u94FE\u63A5"],"orb.a":["\uC7A5\uBC18\uACBD","SEMI-MAJOR","\u8ECC\u9053\u9577\u534A\u5F84","\u534A\u957F\u8F74"],"orb.e":["\uC774\uC2EC\uB960","ECCENTRICITY","\u96E2\u5FC3\u7387","\u504F\u5FC3\u7387"],"orb.p":["\uACF5\uC804 \uC8FC\uAE30","PERIOD","\u516C\u8EE2\u5468\u671F","\u516C\u8F6C\u5468\u671F"],"orb.i":["\uADA4\uB3C4 \uACBD\uC0AC","INCLINATION","\u8ECC\u9053\u50BE\u659C","\u8F68\u9053\u503E\u89D2"],"insp.touched":["\uC218\uC815 {t}","touched {t}","\u66F4\u65B0 {t}","\u4FEE\u6539 {t}"],"ago.today":["\uC624\uB298","today","\u4ECA\u65E5","\u4ECA\u5929"],"ago.d":["{n}\uC77C \uC804","{n}d ago","{n}\u65E5\u524D","{n}\u5929\u524D"],"ago.w":["{n}\uC8FC \uC804","{n}w ago","{n}\u9031\u524D","{n}\u5468\u524D"],"ago.mo":["{n}\uAC1C\uC6D4 \uC804","{n}mo ago","{n}\u304B\u6708\u524D","{n}\u4E2A\u6708\u524D"],"ago.y":["{n}\uB144 \uC804","{n}y ago","{n}\u5E74\u524D","{n}\u5E74\u524D"],"insp.open":["\u2197 \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30 [O]","\u2197 OPEN IN OBSIDIAN [O]","\u2197 Obsidian\u3067\u958B\u304F [O]","\u2197 \u5728 Obsidian \u4E2D\u6253\u5F00 [O]"],"mm.open":["\u2197 \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30","\u2197 OPEN IN OBSIDIAN","\u2197 Obsidian\u3067\u958B\u304F","\u2197 \u5728 Obsidian \u4E2D\u6253\u5F00"],"open.none":["\uBA3C\uC800 \uB178\uD2B8\uB97C \uC120\uD0DD\uD558\uC2ED\uC2DC\uC624","Select a note first","\u5148\u306B\u30CE\u30FC\u30C8\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044","\u8BF7\u5148\u9009\u62E9\u4E00\u7BC7\u7B14\u8BB0"],"open.fail":["\uADF8 \uB178\uD2B8\uB97C \uC5F4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4","Could not open that note","\u305D\u306E\u30CE\u30FC\u30C8\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F","\u65E0\u6CD5\u6253\u5F00\u8BE5\u7B14\u8BB0"],"sync.done":["\uBCFC\uD2B8 \uAC31\uC2E0 \xB7 \uB178\uD2B8 {n}\uAC1C","Vault updated \xB7 {n} notes","\u30DC\u30EB\u30C8\u66F4\u65B0 \xB7 \u30CE\u30FC\u30C8 {n} \u4EF6","\u4ED3\u5E93\u5DF2\u66F4\u65B0 \xB7 {n} \u7BC7\u7B14\u8BB0"],"ev.nova":["\u2726 {n} \u2014 \uC0AC\uB77C\uC84C\uC2B5\uB2C8\uB2E4","\u2726 {n} \u2014 gone","\u2726 {n} \u2014 \u6D88\u3048\u307E\u3057\u305F","\u2726 {n} \u2014 \u5DF2\u6D88\u5931"],"ev.comet":["\u2604 {n} \uC5D0 \uD61C\uC131\uC774 \uB2FF\uC558\uC2B5\uB2C8\uB2E4","\u2604 comet down on {n}","\u2604 \u5F57\u661F\u304C {n} \u306B\u5230\u9054","\u2604 \u5F57\u661F\u62B5\u8FBE {n}"],"cls.giant":["\uAC00\uC2A4 \uAC70\uC131","GAS GIANT","\u30AC\u30B9\u60D1\u661F","\u6C14\u6001\u5DE8\u884C\u661F"],"cls.terr":["\uC9C0\uAD6C\uD615 \uD589\uC131","TERRESTRIAL","\u5730\u7403\u578B\u60D1\u661F","\u7C7B\u5730\u884C\u661F"],"cls.rock":["\uC554\uC11D \uCC9C\uCCB4","ROCK","\u5CA9\u77F3\u5929\u4F53","\u5CA9\u8D28\u5929\u4F53"],"cls.ringed":["\uACE0\uB9AC","RINGED","\u74B0\u3042\u308A","\u6709\u73AF"],"cls.star":["{s}\uD615 \uBCC4 \xB7 {t} K","{s}-type star \xB7 {t} K","{s}\u578B\u661F \xB7 {t} K","{s}\u578B\u6052\u661F \xB7 {t} K"],"guide.sky":["\uD61C\uC131\uC740 \uBC29\uAE08 \uC190\uB304 \uB178\uD2B8\uC5D0 \uB0B4\uB824\uC549\uACE0, \uCD08\uC2E0\uC131\uC740 \uBCF4\uB294 \uB3D9\uC548 \uC0AD\uC81C\uB41C \uB178\uD2B8\uC785\uB2C8\uB2E4.","A comet lands on the note you just touched; a supernova is a note deleted while you were watching.","\u5F57\u661F\u306F\u4ECA\u89E6\u308C\u305F\u30CE\u30FC\u30C8\u306B\u964D\u308A\u7ACB\u3061\u3001\u8D85\u65B0\u661F\u306F\u898B\u3066\u3044\u308B\u9593\u306B\u524A\u9664\u3055\u308C\u305F\u30CE\u30FC\u30C8\u3067\u3059\u3002","\u5F57\u661F\u964D\u843D\u5728\u4F60\u521A\u89E6\u78B0\u7684\u7B14\u8BB0\u4E0A\uFF0C\u8D85\u65B0\u661F\u662F\u4F60\u89C2\u770B\u65F6\u88AB\u5220\u9664\u7684\u7B14\u8BB0\u3002"],"go.travel":["","\u25CE GO TO {n}","\u25CE {n} \u3078\u79FB\u52D5","\u25CE \u524D\u5F80 {n}"],"gen.close.t":["\uC0DD\uC131 \uC885\uB8CC [G]","Leave Genesis [G]","\u751F\u6210\u3092\u7D42\u4E86 [G]","\u7ED3\u675F\u751F\u6210 [G]"],"gen.ttl":["GENESIS \xB7 \uD56D\uC131\uACC4 \uC0DD\uC131","GENESIS \xB7 STAR SYSTEM","GENESIS \xB7 \u661F\u7CFB\u751F\u6210","GENESIS \xB7 \u661F\u7CFB\u751F\u6210"],"gen.play.t":["\uC7AC\uC0DD / \uC815\uC9C0","Play / pause","\u518D\u751F / \u505C\u6B62","\u64AD\u653E / \u6682\u505C"],"gen.rst.t":["\uCC98\uC74C(\uBB34)\uC73C\uB85C","Back to the void","\u6700\u521D\uFF08\u7121\uFF09\u3078","\u56DE\u5230\u8D77\u70B9\uFF08\u865A\u65E0\uFF09"],"gen.spd.t":["\uC7AC\uC0DD \uC18D\uB3C4","Playback speed","\u518D\u751F\u901F\u5EA6","\u64AD\u653E\u901F\u5EA6"],"gen.p0":["\uBB34 \u2014 \uC544\uC9C1 \uC544\uBB34\uAC83\uB3C4 \uC5C6\uC2B5\uB2C8\uB2E4","Void \u2014 nothing yet","\u7121 \u2014 \u307E\u3060\u4F55\u3082\u3042\u308A\u307E\u305B\u3093","\u865A\u65E0 \u2014 \u5C1A\u4E14\u7A7A\u65E0\u4E00\u7269"],"gen.p1":["\uC810\uD654 \u2014 \uC911\uC2EC \uAC1C\uB150\uC774 \uBD88\uC744 \uCF2D\uB2C8\uB2E4","Ignition \u2014 the central concept lights up","\u70B9\u706B \u2014 \u4E2D\u5FC3\u6982\u5FF5\u304C\u706F\u308A\u307E\u3059","\u70B9\u706B \u2014 \u4E2D\u5FC3\u6982\u5FF5\u4EAE\u8D77"],"gen.p2":["\uC751\uCD95 \u2014 \uD3F4\uB354\uAC00 \uD56D\uC131\uC73C\uB85C \uBB49\uCE69\uB2C8\uB2E4","Condensation \u2014 folders gather into stars","\u51DD\u7E2E \u2014 \u30D5\u30A9\u30EB\u30C0\u304C\u6052\u661F\u306B\u96C6\u307E\u308A\u307E\u3059","\u51DD\u805A \u2014 \u6587\u4EF6\u5939\u805A\u6210\u6052\u661F"],"gen.p3":["\uAC15\uCC29 \u2014 \uB178\uD2B8\uAC00 \uADA4\uB3C4\uB97C \uC7A1\uC2B5\uB2C8\uB2E4","Accretion \u2014 notes settle into orbit","\u964D\u7740 \u2014 \u30CE\u30FC\u30C8\u304C\u8ECC\u9053\u306B\u4E57\u308A\u307E\u3059","\u5438\u79EF \u2014 \u7B14\u8BB0\u8FDB\u5165\u8F68\u9053"],"gen.p4":["\uD3EC\uD68D \u2014 \uC6D0\uBB38\uC774 \uC704\uC131\uC774 \uB429\uB2C8\uB2E4","Capture \u2014 source material becomes moons","\u6355\u7372 \u2014 \u539F\u6587\u304C\u885B\u661F\u306B\u306A\u308A\u307E\u3059","\u6355\u83B7 \u2014 \u539F\u59CB\u6750\u6599\u5316\u4F5C\u536B\u661F"],"gen.p5":["\uC5F0\uACB0 \u2014 \uB9C1\uD06C\uAC00 \uC810\uD654\uD558\uBA70 \uC9C0\uC2DD\uCCB4\uACC4\uAC00 \uB429\uB2C8\uB2E4","Network \u2014 links ignite into a knowledge base","\u63A5\u7D9A \u2014 \u30EA\u30F3\u30AF\u304C\u70B9\u706B\u3057\u77E5\u8B58\u4F53\u7CFB\u306B\u306A\u308A\u307E\u3059","\u8FDE\u63A5 \u2014 \u94FE\u63A5\u70B9\u4EAE\uFF0C\u6210\u4E3A\u77E5\u8BC6\u4F53\u7CFB"],"gen.p6":["\uD604\uC7AC \u2014 \uC9C0\uAE08\uC758 \uD56D\uC131\uACC4","Present \u2014 the system as it stands","\u73FE\u5728 \u2014 \u4ECA\u306E\u661F\u7CFB","\u5F53\u4E0B \u2014 \u6B64\u523B\u7684\u661F\u7CFB"],"gen.play":["\uBB34\uC5D0\uC11C \uD56D\uC131\uACC4\uB85C \u2014 \uD615\uC131 \uC7AC\uC0DD","From void to star system \u2014 replaying the formation","\u7121\u304B\u3089\u661F\u7CFB\u3078 \u2014 \u5F62\u6210\u3092\u518D\u751F","\u4ECE\u865A\u65E0\u5230\u661F\u7CFB \u2014 \u91CD\u653E\u5F62\u6210\u8FC7\u7A0B"],"gen.done":["\uD56D\uC131\uACC4 \uC644\uC131","STAR SYSTEM COMPLETE","\u661F\u7CFB\u5B8C\u6210","\u661F\u7CFB\u5F62\u6210\u5B8C\u6BD5"],"gen.undated":["\uBB34\uC5F0\uB3C4","UNDATED","\u5E74\u4E0D\u660E","\u65E0\u65E5\u671F"],"gen.sys":["\uACC4 {n}","{n} SYS","\u7CFB {n}","\u7CFB {n}"],"mm.back":["\u2190 \uB4A4\uB85C","\u2190 BACK","\u2190 \u623B\u308B","\u2190 \u8FD4\u56DE"],"mm.close":["\uB2EB\uAE30 [ ESC ]","CLOSE [ ESC ]","\u9589\u3058\u308B [ ESC ]","\u5173\u95ED [ ESC ]"],"mm.hop":["\u25CC 2\uD649","\u25CC 2 HOPS","\u25CC 2\u30DB\u30C3\u30D7","\u25CC 2\u8DF3"],"mm.keys":["\u2190 \u2192 \uC774\uC6C3 \xB7 ENTER \uC911\uC2EC\uC73C\uB85C \xB7 \u232B \uB4A4\uB85C \xB7 2 \uB450 \uD649 \xB7 F \uD654\uBA74 \uB9DE\uCDA4 \xB7 G \uC774\uB3D9 \xB7 ESC \uB2EB\uAE30","\u2190 \u2192 STEP \xB7 ENTER CENTRE \xB7 \u232B BACK \xB7 2 HOPS \xB7 F FRAME \xB7 G GO TO \xB7 ESC CLOSE","\u2190 \u2192 \u96A3\u3078 \xB7 ENTER \u4E2D\u5FC3\u306B \xB7 \u232B \u623B\u308B \xB7 2 \u30DB\u30C3\u30D7 \xB7 F \u5168\u4F53 \xB7 G \u79FB\u52D5 \xB7 ESC \u9589\u3058\u308B","\u2190 \u2192 \u90BB\u5C45 \xB7 ENTER \u5C45\u4E2D \xB7 \u232B \u8FD4\u56DE \xB7 2 \u4E24\u8DF3 \xB7 F \u9002\u914D \xB7 G \u524D\u5F80 \xB7 ESC \u5173\u95ED"],"mm.hop2":["2\uD649","2 HOPS","2\u30DB\u30C3\u30D7","2\u8DF3"],"mm.hop.t":["\uC774\uC6C3\uC758 \uC774\uC6C3\uAE4C\uC9C0 \uD55C \uACB9 \uB354 [2]","One more ring \u2014 neighbours of neighbours [2]","\u96A3\u306E\u96A3\u307E\u3067\u3082\u3046\u4E00\u5C64 [2]","\u518D\u52A0\u4E00\u5C42 \u2014 \u90BB\u5C45\u7684\u90BB\u5C45 [2]"],"leg.wiki":["\uC704\uD0A4\uB9C1\uD06C","WIKILINK","\u30A6\u30A3\u30AD\u30EA\u30F3\u30AF","\u7EF4\u57FA\u94FE\u63A5"],"leg.src":["\uCD9C\uCC98","SOURCE","\u51FA\u5178","\u6765\u6E90"],"leg.sort.n":["\uB178\uD2B8 \uC218 \uC21C\uC11C \xB7 \uB204\uB974\uBA74 \uACBD\uB85C \uC21C\uC11C","Sorted by size \xB7 click for path order","\u30CE\u30FC\u30C8\u6570\u9806 \xB7 \u30AF\u30EA\u30C3\u30AF\u3067\u30D1\u30B9\u9806","\u6309\u7B14\u8BB0\u6570\u6392\u5E8F \xB7 \u70B9\u51FB\u6539\u4E3A\u6309\u8DEF\u5F84"],"leg.sort.p":["\uACBD\uB85C \uC21C\uC11C \xB7 \uB204\uB974\uBA74 \uB178\uD2B8 \uC218 \uC21C\uC11C","Sorted by path \xB7 click for size order","\u30D1\u30B9\u9806 \xB7 \u30AF\u30EA\u30C3\u30AF\u3067\u30CE\u30FC\u30C8\u6570\u9806","\u6309\u8DEF\u5F84\u6392\u5E8F \xB7 \u70B9\u51FB\u6539\u4E3A\u6309\u7B14\u8BB0\u6570"],"leg.grp":["\uB204\uB974\uBA74 \uD558\uC704 \uD3F4\uB354\uAE4C\uC9C0 \uD55C\uAEBC\uBC88\uC5D0 \uCF1C\uACE0 \uB054","Click to switch this folder and its subfolders together","\u30AF\u30EA\u30C3\u30AF\u3067\u30B5\u30D6\u30D5\u30A9\u30EB\u30C0\u30FC\u3054\u3068\u5207\u308A\u66FF\u3048","\u70B9\u51FB\u53EF\u8FDE\u540C\u5B50\u6587\u4EF6\u5939\u4E00\u8D77\u5F00\u5173"],"mm.hint":["\uD074\uB9AD = \uC120\uD0DD \xB7 \uB354\uBE14\uD074\uB9AD = \uC911\uC2EC \uC774\uB3D9<br>\uB04C\uAE30 = \uC2DC\uC810 \uD68C\uC804 \xB7 \uD720 = \uD655\uB300","CLICK = SELECT \xB7 DOUBLE-CLICK = RECENTRE<br>DRAG = ORBIT THE VIEW \xB7 WHEEL = ZOOM","\u30AF\u30EA\u30C3\u30AF = \u9078\u629E \xB7 \u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF = \u4E2D\u5FC3\u79FB\u52D5<br>\u30C9\u30E9\u30C3\u30B0 = \u8996\u70B9\u56DE\u8EE2 \xB7 \u30DB\u30A4\u30FC\u30EB = \u62E1\u5927","\u5355\u51FB = \u9009\u62E9 \xB7 \u53CC\u51FB = \u79FB\u52A8\u4E2D\u5FC3<br>\u62D6\u52A8 = \u65CB\u8F6C\u89C6\u89D2 \xB7 \u6EDA\u8F6E = \u7F29\u653E"],"mm.trunc":["\uC5F0\uACB0 {t}\uAC1C \uC911 \uC0C1\uC704 {n}\uAC1C","TOP {n} OF {t} LINKS","\u63A5\u7D9A {t} \u4EF6\u4E2D \u4E0A\u4F4D {n} \u4EF6","{t} \u6761\u8FDE\u63A5\u4E2D\u7684\u524D {n} \u6761"],"mm.trunc2":["2\uD649 {t}\uAC1C \uC911 \uC0C1\uC704 {n}\uAC1C","TOP {n} OF {t} SECOND-HOP","2\u30DB\u30C3\u30D7 {t} \u4EF6\u4E2D \u4E0A\u4F4D {n} \u4EF6","{t} \u4E2A\u4E8C\u8DF3\u4E2D\u7684\u524D {n} \u4E2A"],"mm.hintfull":["\uD074\uB9AD = \uC120\uD0DD \xB7 \uB354\uBE14\uD074\uB9AD = \uC911\uC2EC \uC774\uB3D9 \xB7 \uB04C\uAE30 = \uC2DC\uC810 \uD68C\uC804<br><b>\u2190 \u2192</b> \uC120\uD0DD \xB7 <b>ENTER</b> \uC911\uC2EC \xB7 <b>F</b> \uB9DE\uCDA4 \xB7 <b>2</b> 2\uD649","CLICK = SELECT \xB7 DOUBLE-CLICK = RECENTRE \xB7 DRAG = ORBIT<br><b>\u2190 \u2192</b> SELECT \xB7 <b>ENTER</b> CENTRE \xB7 <b>F</b> FIT \xB7 <b>2</b> 2 HOPS","\u30AF\u30EA\u30C3\u30AF = \u9078\u629E \xB7 \u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF = \u4E2D\u5FC3\u79FB\u52D5 \xB7 \u30C9\u30E9\u30C3\u30B0 = \u8996\u70B9\u56DE\u8EE2<br><b>\u2190 \u2192</b> \u9078\u629E \xB7 <b>ENTER</b> \u4E2D\u5FC3 \xB7 <b>F</b> \u30D5\u30A3\u30C3\u30C8 \xB7 <b>2</b> 2\u30DB\u30C3\u30D7","\u5355\u51FB = \u9009\u62E9 \xB7 \u53CC\u51FB = \u79FB\u52A8\u4E2D\u5FC3 \xB7 \u62D6\u52A8 = \u65CB\u8F6C\u89C6\u89D2<br><b>\u2190 \u2192</b> \u9009\u62E9 \xB7 <b>ENTER</b> \u5C45\u4E2D \xB7 <b>F</b> \u9002\u5E94 \xB7 <b>2</b> \u4E8C\u8DF3"],"mm.hintopen":["<b>CTRL+ENTER</b> \uB178\uD2B8 \uC5F4\uAE30","<b>CTRL+ENTER</b> OPEN NOTE","<b>CTRL+ENTER</b> \u30CE\u30FC\u30C8\u3092\u958B\u304F","<b>CTRL+ENTER</b> \u6253\u5F00\u7B14\u8BB0"],"mm.sec.conn":["\uC5F0\uACB0","CONNECTIONS","\u63A5\u7D9A","\u8FDE\u63A5"],"mm.sec.tags":["\uD0DC\uADF8","TAGS","\u30BF\u30B0","\u6807\u7B7E"],"mm.sec.excerpt":["\uBC1C\uCDCC","EXCERPT","\u629C\u7C8B","\u6458\u5F55"],"mm.sec.links":["\uB9C1\uD06C","LINKS","\u30EA\u30F3\u30AF","\u94FE\u63A5"],"mm.go":["\u25CE \uC774 \uB178\uB4DC\uB85C \uC774\uB3D9","\u25CE GO TO THIS NODE","\u25CE \u3053\u306E\u30CE\u30FC\u30C9\u3078\u79FB\u52D5","\u25CE \u524D\u5F80\u6B64\u8282\u70B9"],"mm.center":["\u25C8 \uC774 \uB178\uB4DC\uB97C \uC911\uC2EC\uC73C\uB85C","\u25C8 CENTRE ON THIS NODE","\u25C8 \u3053\u306E\u30CE\u30FC\u30C9\u3092\u4E2D\u5FC3\u306B","\u25C8 \u4EE5\u6B64\u8282\u70B9\u4E3A\u4E2D\u5FC3"],"mm.isroot":["\uC911\uC2EC","CENTRE","\u4E2D\u5FC3","\u4E2D\u5FC3"],"mm.nobody":["\uBCF8\uBB38\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.","No body text.","\u672C\u6587\u304C\u3042\u308A\u307E\u305B\u3093\u3002","\u6CA1\u6709\u6B63\u6587\u3002"],"hint.body":["\uC544\uC9C1 \uBCFC\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD3F4\uB354\uB97C \uC774 \uCC3D\uC5D0 \uB04C\uC5B4\uB2E4 \uB193\uAC70\uB098 \uC544\uB798 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694.","No vault yet. Drop a folder on this window, or use the button below.","\u307E\u3060\u30DC\u30EB\u30C8\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u30D5\u30A9\u30EB\u30C0\u3092\u3053\u306E\u30A6\u30A3\u30F3\u30C9\u30A6\u306B\u30C9\u30ED\u30C3\u30D7\u3059\u308B\u304B\u3001\u4E0B\u306E\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002","\u8FD8\u6CA1\u6709\u4ED3\u5E93\u3002\u628A\u6587\u4EF6\u5939\u62D6\u5230\u8FD9\u4E2A\u7A97\u53E3\uFF0C\u6216\u70B9\u51FB\u4E0B\u9762\u7684\u6309\u94AE\u3002"],"drop.body":["\uD3F4\uB354\uB098 \uB9C8\uD06C\uB2E4\uC6B4 \uD30C\uC77C\uC744 \uB193\uC73C\uBA74 \uADF8 \uBCFC\uD2B8\uB85C \uC6B0\uC8FC\uB97C \uB9CC\uB4ED\uB2C8\uB2E4","Drop a folder or markdown files and a cosmos is built from that vault","\u30D5\u30A9\u30EB\u30C0\u3084\u30DE\u30FC\u30AF\u30C0\u30A6\u30F3\u30D5\u30A1\u30A4\u30EB\u3092\u7F6E\u304F\u3068\u3001\u305D\u306E\u30DC\u30EB\u30C8\u304B\u3089\u5B87\u5B99\u3092\u4F5C\u308A\u307E\u3059","\u653E\u4E0B\u6587\u4EF6\u5939\u6216 Markdown \u6587\u4EF6\uFF0C\u5C31\u7528\u90A3\u4E2A\u4ED3\u5E93\u9020\u4E00\u4E2A\u5B87\u5B99"],"search.close.t":["\uB2EB\uAE30 [Esc]","Close [Esc]","\u9589\u3058\u308B [Esc]","\u5173\u95ED [Esc]"],"search.ph":["\uB178\uD2B8 \xB7 \uC124\uC815 \xB7 \uAE30\uB2A5 \uAC80\uC0C9 \u2026","Search notes, settings, actions \u2026","\u30CE\u30FC\u30C8\u30FB\u8A2D\u5B9A\u30FB\u6A5F\u80FD\u3092\u691C\u7D22 \u2026","\u641C\u7D22\u7B14\u8BB0 \xB7 \u8BBE\u7F6E \xB7 \u529F\u80FD \u2026"],"insp.more":["+ {n}\uAC1C \uB354 \uBCF4\uAE30","+ {n} more","+ \u4ED6 {n} \u4EF6","+ \u8FD8\u6709 {n} \u9879"],"find.knob":["\uC124\uC815","SETTING","\u8A2D\u5B9A","\u8BBE\u7F6E"],"guide.quality":["\uCEE8\uD2B8\uB864 \uB9E8 \uC704\uC758 CINEMA \xB7 BALANCED \xB7 FAST. \uBE5B \uD6A8\uACFC \uC5EC\uB35F \uAC1C\uB97C \uD55C \uBC88\uC5D0 \uB9DE\uCDA5\uB2C8\uB2E4. \uD070 \uBCFC\uD2B8\uAC00 \uB290\uB9AC\uBA74 FAST\uBD80\uD130 \uB204\uB974\uC2ED\uC2DC\uC624.","CINEMA \xB7 BALANCED \xB7 FAST at the head of the controls. Sets the eight light effects at once; if a big vault is slow, FAST is the first thing to press.","\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u6700\u4E0A\u90E8\u306E CINEMA \xB7 BALANCED \xB7 FAST\u3002\u5149\u306E\u52B9\u679C8\u3064\u3092\u4E00\u5EA6\u306B\u8A2D\u5B9A\u3057\u307E\u3059\u3002\u5927\u304D\u306A\u30DC\u30EB\u30C8\u304C\u91CD\u3044\u3068\u304D\u306F\u307E\u305A FAST \u3092\u3002","\u63A7\u5236\u9762\u677F\u9876\u90E8\u7684 CINEMA \xB7 BALANCED \xB7 FAST\u3002\u4E00\u6B21\u8BBE\u7F6E\u516B\u9879\u5149\u6548\uFF1B\u5927\u4ED3\u5E93\u5361\u987F\u65F6\u5148\u6309 FAST\u3002"],"q.t":["\uD654\uC9C8 \u2014 \uBE5B \uD6A8\uACFC \uC5EC\uB35F \uAC1C\uB97C \uD55C \uBC88\uC5D0 \uB9DE\uCDA5\uB2C8\uB2E4. \uC2AC\uB77C\uC774\uB354\uB97C \uC9C1\uC811 \uC6C0\uC9C1\uC774\uBA74 \uC120\uD0DD\uC774 \uD480\uB9BD\uB2C8\uB2E4.","Quality \u2014 sets the eight light effects at once. Moving one of them by hand leaves the preset.","\u753B\u8CEA \u2014 \u5149\u306E\u52B9\u679C8\u3064\u3092\u4E00\u5EA6\u306B\u8A2D\u5B9A\u3057\u307E\u3059\u3002\u500B\u5225\u306B\u52D5\u304B\u3059\u3068\u30D7\u30EA\u30BB\u30C3\u30C8\u304B\u3089\u5916\u308C\u307E\u3059\u3002","\u753B\u8D28 \u2014 \u4E00\u6B21\u8BBE\u7F6E\u516B\u9879\u5149\u6548\u3002\u624B\u52A8\u8C03\u6574\u4EFB\u610F\u4E00\u9879\u5373\u8131\u79BB\u9884\u8BBE\u3002"],"q.cinematic":["\uD654\uC9C8: \uC2DC\uB124\uB9C8\uD2F1","QUALITY \xB7 CINEMATIC","\u753B\u8CEA: \u30B7\u30CD\u30DE\u30C6\u30A3\u30C3\u30AF","\u753B\u8D28\uFF1A\u7535\u5F71"],"q.balanced":["\uD654\uC9C8: \uADE0\uD615","QUALITY \xB7 BALANCED","\u753B\u8CEA: \u30D0\u30E9\u30F3\u30B9","\u753B\u8D28\uFF1A\u5747\u8861"],"q.fast":["\uD654\uC9C8: \uBE60\uB974\uAC8C","QUALITY \xB7 FAST","\u753B\u8CEA: \u9AD8\u901F","\u753B\u8D28\uFF1A\u6D41\u7545"],"q.auto":["\uD070 \uBCFC\uD2B8\uB77C \uBE5B \uD6A8\uACFC\uB97C \uC904\uC600\uC2B5\uB2C8\uB2E4 \u2014 \uCEE8\uD2B8\uB864\uC758 CINEMA\uB85C \uB418\uB3CC\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4","A big vault, so the light effects are turned down \u2014 CINEMA in the controls brings them back","\u5927\u304D\u306A\u30DC\u30EB\u30C8\u306A\u306E\u3067\u5149\u306E\u52B9\u679C\u3092\u4E0B\u3052\u307E\u3057\u305F \u2014 \u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u306E CINEMA \u3067\u623B\u305B\u307E\u3059","\u4ED3\u5E93\u8F83\u5927\uFF0C\u5DF2\u964D\u4F4E\u5149\u6548 \u2014 \u53EF\u5728\u63A7\u5236\u9762\u677F\u70B9 CINEMA \u6062\u590D"],"find.act":["\uAE30\uB2A5","ACTION","\u6A5F\u80FD","\u529F\u80FD"],"load.notes":["{n}\uAC1C \uB178\uD2B8","{n} notes","\u30CE\u30FC\u30C8 {n} \u4EF6","{n} \u7BC7\u7B14\u8BB0"],"load.graph":["\uB9C1\uD06C \xB7 \uD0DC\uADF8 \uADF8\uB798\uD504 \uAD6C\uC131","Building the link and tag graph","\u30EA\u30F3\u30AF \xB7 \u30BF\u30B0\u306E\u30B0\u30E9\u30D5\u3092\u69CB\u6210","\u6784\u5EFA\u94FE\u63A5\u4E0E\u6807\u7B7E\u56FE\u8C31"],"load.orbit":["\uADA4\uB3C4 \uACC4\uC0B0","Computing orbits","\u8ECC\u9053\u3092\u8A08\u7B97","\u8BA1\u7B97\u8F68\u9053"],"load.nomd":["\uB9C8\uD06C\uB2E4\uC6B4 \uD30C\uC77C\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4","No markdown files found","\u30DE\u30FC\u30AF\u30C0\u30A6\u30F3\u30D5\u30A1\u30A4\u30EB\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093","\u672A\u627E\u5230 Markdown \u6587\u4EF6"],"load.failed":["\uBCFC\uD2B8 \uD574\uC11D \uC2E4\uD328","Could not parse the vault","\u30DC\u30EB\u30C8\u306E\u89E3\u6790\u306B\u5931\u6557","\u4ED3\u5E93\u89E3\u6790\u5931\u8D25"],"load.empty":["\uC77D\uC744 \uB178\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4","No notes to read","\u8AAD\u3081\u308B\u30CE\u30FC\u30C8\u304C\u3042\u308A\u307E\u305B\u3093","\u6CA1\u6709\u53EF\u8BFB\u7684\u7B14\u8BB0"],"load.render":["\uB80C\uB354 \uC2E4\uD328 \u2014 \uBE48 \uC6B0\uC8FC\uB85C \uBCF5\uADC0","Render failed \u2014 back to empty space","\u30EC\u30F3\u30C0\u30FC\u5931\u6557 \u2014 \u7A7A\u306E\u5B87\u5B99\u306B\u623B\u308A\u307E\u3059","\u6E32\u67D3\u5931\u8D25 \u2014 \u8FD4\u56DE\u7A7A\u767D\u5B87\u5B99"],"gl.lost":["\uADF8\uB798\uD53D \uCEE8\uD14D\uC2A4\uD2B8\uB97C \uC783\uC5C8\uC2B5\uB2C8\uB2E4 \u2014 \uBCF5\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911","Lost the graphics context \u2014 waiting for the browser to give it back","\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u3092\u5931\u3044\u307E\u3057\u305F \u2014 \u5FA9\u5E30\u3092\u5F85\u3063\u3066\u3044\u307E\u3059","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931 \u2014 \u6B63\u5728\u7B49\u5F85\u6062\u590D"],"gl.restored":["\uADF8\uB798\uD53D \uCEE8\uD14D\uC2A4\uD2B8 \uBCF5\uAD6C\uB428","Graphics context restored","\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u5FA9\u5E30\u3057\u307E\u3057\u305F","\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6062\u590D"],"vault.empty":["\uBE48 \uC6B0\uC8FC","EMPTY SPACE","\u7A7A\u306E\u5B87\u5B99","\u7A7A\u767D\u5B87\u5B99"],"cat.rawYear":["{y} \uC6D0\uBB38","{y} SOURCES","{y} \u539F\u6587","{y} \u539F\u59CB\u6750\u6599"],"cat.rawUndated":["\uBB34\uC5F0\uB3C4 \uC6D0\uBB38","UNDATED SOURCES","\u5E74\u4E0D\u660E\u306E\u539F\u6587","\u65E0\u65E5\u671F\u539F\u59CB\u6750\u6599"],"cat.hub":["\uD5C8\uBE0C","HUB","\u30CF\u30D6","\u67A2\u7EBD"],"need.vault":["\uBA3C\uC800 \uBCFC\uD2B8\uB97C \uBD88\uB7EC\uC624\uC138\uC694","Load a vault first","\u307E\u305A\u30DC\u30EB\u30C8\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044","\u8BF7\u5148\u8F7D\u5165\u4ED3\u5E93"],"need.node":["\uBA3C\uC800 \uB178\uB4DC\uB97C \uC120\uD0DD\uD558\uC138\uC694","Select a node first","\u307E\u305A\u30CE\u30FC\u30C9\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044","\u8BF7\u5148\u9009\u62E9\u8282\u70B9"],ripple:["\uD30C\uBB38 \xB7 {n}","RIPPLE \xB7 {n}","\u6CE2\u7D0B \xB7 {n}","\u6D9F\u6F2A \xB7 {n}"],"poster.fail":["\uD3EC\uC2A4\uD130 \uC800\uC7A5 \uC2E4\uD328","Poster export failed","\u30DD\u30B9\u30BF\u30FC\u306E\u4FDD\u5B58\u306B\u5931\u6557","\u6D77\u62A5\u4FDD\u5B58\u5931\u8D25"],"poster.ok":["\uD3EC\uC2A4\uD130 \uC800\uC7A5 \xB7 {w}\xD7{h}","POSTER SAVED \xB7 {w}\xD7{h}","\u30DD\u30B9\u30BF\u30FC\u4FDD\u5B58 \xB7 {w}\xD7{h}","\u6D77\u62A5\u5DF2\u4FDD\u5B58 \xB7 {w}\xD7{h}"],"dock.search":["\uAC80\uC0C9 \xB7 \uB178\uD2B8\uC640 \uC870\uC808\uAE30 [ / ]","SEARCH \xB7 notes and controls [ / ]","\u691C\u7D22 \xB7 \u30CE\u30FC\u30C8\u3068\u3064\u307E\u307F [ / ]","\u641C\u7D22 \xB7 \u7B14\u8BB0\u4E0E\u63A7\u4EF6 [ / ]"],"dock.idp":["\uBCFC\uD2B8 \xB7 \uB178\uB4DC \xB7 \uB9C1\uD06C \xB7 \uB04A\uC5B4\uC9C4 \uB9C1\uD06C","VAULT \xB7 nodes, links, broken links","\u30DC\u30EB\u30C8 \xB7 \u30CE\u30FC\u30C9\u30FB\u30EA\u30F3\u30AF\u30FB\u5207\u308C\u305F\u30EA\u30F3\u30AF","\u4ED3\u5E93 \xB7 \u8282\u70B9\u3001\u94FE\u63A5\u3001\u65AD\u94FE"],"dock.leg":["\uD56D\uC131\uACC4 \xB7 \uD3F4\uB354\uB9C8\uB2E4 \uCF1C\uACE0 \uB044\uAE30","STAR SYSTEMS \xB7 show or hide each folder","\u6052\u661F\u7CFB \xB7 \u30D5\u30A9\u30EB\u30C0\u3054\u3068\u306B\u8868\u793A\u3092\u5207\u66FF","\u661F\u7CFB \xB7 \u6309\u6587\u4EF6\u5939\u663E\u793A\u6216\u9690\u85CF"],"dock.ctl":["\uC870\uC808\uAE30 \xB7 \uD488\uC9C8 \xB7 \uBE5B \xB7 \uADA4\uB3C4","CONTROLS \xB7 quality, light, orbits","\u3064\u307E\u307F \xB7 \u753B\u8CEA\u30FB\u5149\u30FB\u8ECC\u9053","\u63A7\u4EF6 \xB7 \u753B\u8D28\u3001\u5149\u6548\u3001\u8F68\u9053"],"dock.keys":["\uB2E8\uCD95\uD0A4 \xB7 \uADF8\uB9AC\uACE0 \uC804\uCCB4 \uC548\uB0B4","SHORTCUTS \xB7 and the full guide","\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8 \xB7 \u3068\u5168\u4F53\u30AC\u30A4\u30C9","\u5FEB\u6377\u952E \xB7 \u4EE5\u53CA\u5B8C\u6574\u6307\u5357"],"dock.gen":["\uC81C\uB124\uC2DC\uC2A4 \xB7 \uBCFC\uD2B8\uAC00 \uC0DD\uACA8\uB09C \uC21C\uC11C\uB300\uB85C [ G ]","GENESIS \xB7 replay how the vault grew [ G ]","\u30B8\u30A7\u30CD\u30B7\u30B9 \xB7 \u30DC\u30EB\u30C8\u304C\u3067\u304D\u305F\u9806\u306B\u518D\u751F [ G ]","\u521B\u4E16 \xB7 \u6309\u4ED3\u5E93\u5F62\u6210\u7684\u987A\u5E8F\u56DE\u653E [ G ]"],"dock.grip":["\uB04C\uC5B4\uC11C \uC62E\uAE30\uAE30 \xB7 \uB354\uBE14\uD074\uB9AD\uD558\uBA74 \uC81C\uC790\uB9AC\uB85C","DRAG TO MOVE \xB7 double-click to put it back","\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5 \xB7 \u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF\u3067\u5143\u306E\u4F4D\u7F6E\u3078","\u62D6\u52A8\u4EE5\u79FB\u52A8 \xB7 \u53CC\u51FB\u653E\u56DE\u539F\u5904"],"dock.reset":["\uBA54\uB274\uB97C \uC81C\uC790\uB9AC\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4","Rail put back at the left edge","\u30E1\u30CB\u30E5\u30FC\u3092\u5143\u306E\u4F4D\u7F6E\u306B\u623B\u3057\u307E\u3057\u305F","\u83DC\u5355\u5DF2\u653E\u56DE\u539F\u5904"],"dock.pin":["\uACE0\uC815 \xB7 \uB2E4\uB978 \uC11C\uB78D\uC744 \uC5F4\uC5B4\uB3C4 \uB2EB\uD788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4","PIN \xB7 stays open beside the next drawer","\u56FA\u5B9A \xB7 \u4ED6\u306E\u5F15\u304D\u51FA\u3057\u3092\u958B\u3044\u3066\u3082\u9589\u3058\u307E\u305B\u3093","\u56FA\u5B9A \xB7 \u6253\u5F00\u5176\u4ED6\u62BD\u5C49\u65F6\u4E5F\u4E0D\u4F1A\u5173\u95ED"],"dock.close":["\uB2EB\uAE30 [ Esc ]","CLOSE [ Esc ]","\u9589\u3058\u308B [ Esc ]","\u5173\u95ED [ Esc ]"],"dock.card":["\uD3EC\uD1A0\uCE74\uB4DC \xB7 \uC774\uBBF8\uC9C0\uC640 15\uCD08 \uC601\uC0C1 \xB7 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9 [ C ]","PHOTO CARD \xB7 an image or a 15-second clip \xB7 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9 [ C ]","\u30D5\u30A9\u30C8\u30AB\u30FC\u30C9 \xB7 9:16 \u306E\u753B\u50CF\u306815\u79D2\u306E\u52D5\u753B [ C ]","\u7167\u7247\u5361 \xB7 9:16 \u56FE\u7247\u4E0E 15 \u79D2\u89C6\u9891 [ C ]"],"card.ttl":["\uD3EC\uD1A0\uCE74\uB4DC","PHOTO CARD","\u30D5\u30A9\u30C8\u30AB\u30FC\u30C9","\u7167\u7247\u5361"],"card.shape.t":["\uBE44\uC728 \xB7 9:16 \uC2A4\uD1A0\uB9AC \xB7 4:5 \uD53C\uB4DC \xB7 1:1 \uC815\uBC29\uD615 \xB7 16:9 \uAC00\uB85C","SHAPE \xB7 9:16 story \xB7 4:5 feed \xB7 1:1 square \xB7 16:9 wide","\u6BD4\u7387 \xB7 9:16 \u30B9\u30C8\u30FC\u30EA\u30FC \xB7 4:5 \u30D5\u30A3\u30FC\u30C9 \xB7 1:1 \u6B63\u65B9\u5F62 \xB7 16:9 \u6A2A\u9577","\u6BD4\u4F8B \xB7 9:16 \u6545\u4E8B \xB7 4:5 \u4FE1\u606F\u6D41 \xB7 1:1 \u65B9\u5F62 \xB7 16:9 \u6A2A\u7248"],"card.hint":["\uD504\uB808\uC784 \uC548\uC5D0\uC11C \uB3CC\uB9AC\uACE0 \uD655\uB300\uD558\uC138\uC694. \uBCF4\uC774\uB294 \uADF8\uB300\uB85C \uC800\uC7A5\uB429\uB2C8\uB2E4. \uB179\uD654\uB294 \uB204\uB978 \uB4A4 15\uCD08 \uB3D9\uC548\uC758 \uC870\uC791\uC744 \uB2F4\uC2B5\uB2C8\uB2E4.","Turn and zoom inside the frame \u2014 it is saved exactly as you see it. A recording keeps whatever you do for the fifteen seconds after you press it.","\u30D5\u30EC\u30FC\u30E0\u306E\u4E2D\u3067\u56DE\u3057\u3066\u62E1\u5927\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u898B\u305F\u307E\u307E\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u9332\u753B\u306F\u62BC\u3057\u3066\u304B\u308915\u79D2\u9593\u306E\u64CD\u4F5C\u3092\u305D\u306E\u307E\u307E\u6B8B\u3057\u307E\u3059\u3002","\u5728\u6846\u5185\u65CB\u8F6C\u3001\u7F29\u653E\u2014\u2014\u6240\u89C1\u5373\u6240\u5B58\u3002\u5F55\u5236\u4F1A\u8BB0\u4E0B\u6309\u4E0B\u540E 15 \u79D2\u5185\u7684\u6240\u6709\u64CD\u4F5C\u3002"],"card.g.basic":["\uAE30\uBCF8 \uADDC\uBAA8","SCALE","\u57FA\u672C\u306E\u898F\u6A21","\u57FA\u672C\u89C4\u6A21"],"card.g.best":["\uCD5C\uACE0 \uAE30\uB85D","RECORDS","\u8A18\u9332","\u4E4B\u6700"],"card.g.act":["\uD65C\uB3D9 \uAE30\uB85D","ACTIVITY","\u6D3B\u52D5","\u6D3B\u52A8"],"card.g.fun":["\uC7AC\uBBF8 \uC218\uCE58","JUST FOR FUN","\u304A\u307E\u3051","\u8DA3\u5473"],"card.png":["\u2913 \uC774\uBBF8\uC9C0","\u2913 IMAGE","\u2913 \u753B\u50CF","\u2913 \u56FE\u7247"],"card.mp4":["\u25CF 15\uCD08 \uB179\uD654","\u25CF RECORD 15s","\u25CF 15\u79D2\u9332\u753B","\u25CF \u5F55\u5236 15 \u79D2"],"card.stop":["Esc \xB7 \uC9C0\uAE08 \uBA48\uCD94\uACE0 \uC800\uC7A5","Esc \xB7 stop and save now","Esc \xB7 \u4ECA\u3059\u3050\u6B62\u3081\u3066\u4FDD\u5B58","Esc \xB7 \u7ACB\u5373\u505C\u6B62\u5E76\u4FDD\u5B58"],"card.full":["\uC218\uCE58\uB294 6\uAC1C\uAE4C\uC9C0 \uB123\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4","Six stats at most","\u6570\u5024\u306F6\u3064\u307E\u3067\u3067\u3059","\u6700\u591A\u653E\u5165\u516D\u9879\u6570\u636E"],"card.saved":["\uCE74\uB4DC \uC800\uC7A5 \xB7 {f}","CARD SAVED \xB7 {f}","\u30AB\u30FC\u30C9\u4FDD\u5B58 \xB7 {f}","\u7167\u7247\u5361\u5DF2\u4FDD\u5B58 \xB7 {f}"],"card.webm":["\uCE74\uB4DC \uC800\uC7A5 \xB7 {f} \u2014 \uC774 \uD658\uACBD\uC740 MP4 \uB179\uD654\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544 WebM\uC73C\uB85C \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4","CARD SAVED \xB7 {f} \u2014 this setup cannot record MP4, so it is WebM","\u30AB\u30FC\u30C9\u4FDD\u5B58 \xB7 {f} \u2014 \u3053\u306E\u74B0\u5883\u306F MP4 \u9332\u753B\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u305F\u3081 WebM \u3067\u4FDD\u5B58\u3057\u307E\u3057\u305F","\u7167\u7247\u5361\u5DF2\u4FDD\u5B58 \xB7 {f} \u2014 \u6B64\u73AF\u5883\u4E0D\u652F\u6301\u5F55\u5236 MP4\uFF0C\u5DF2\u5B58\u4E3A WebM"],"card.fail":["\uCE74\uB4DC \uC800\uC7A5 \uC2E4\uD328","Card export failed","\u30AB\u30FC\u30C9\u306E\u4FDD\u5B58\u306B\u5931\u6557","\u7167\u7247\u5361\u4FDD\u5B58\u5931\u8D25"],"card.norec":["\uC774 \uD658\uACBD\uC5D0\uC11C\uB294 \uB179\uD654\uB97C \uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4","Recording is not available here","\u3053\u306E\u74B0\u5883\u3067\u306F\u9332\u753B\u3067\u304D\u307E\u305B\u3093","\u6B64\u73AF\u5883\u65E0\u6CD5\u5F55\u5236"],"card.mark":["MADE WITH VAULT ORRERY \xB7 OBSIDIAN","MADE WITH VAULT ORRERY \xB7 OBSIDIAN","MADE WITH VAULT ORRERY \xB7 OBSIDIAN","MADE WITH VAULT ORRERY \xB7 OBSIDIAN"],"cs.age":["\uBCFC\uD2B8 \uB098\uC774","VAULT AGE","\u30DC\u30EB\u30C8\u306E\u5E74\u9F62","\u4ED3\u5E93\u5E74\u9F84"],"cs.notes":["\uD589\uC131 \xB7 \uB178\uD2B8","PLANETS \xB7 NOTES","\u60D1\u661F \xB7 \u30CE\u30FC\u30C8","\u884C\u661F \xB7 \u7B14\u8BB0"],"cs.links":["\uB9C1\uD06C","LINKS","\u30EA\u30F3\u30AF","\u94FE\u63A5"],"cs.systems":["\uD56D\uC131\uACC4 \xB7 \uD3F4\uB354","STAR SYSTEMS","\u6052\u661F\u7CFB \xB7 \u30D5\u30A9\u30EB\u30C0","\u661F\u7CFB \xB7 \u6587\u4EF6\u5939"],"cs.bigsys":["\uAC00\uC7A5 \uD070 \uD56D\uC131\uACC4","BIGGEST SYSTEM","\u6700\u5927\u306E\u6052\u661F\u7CFB","\u6700\u5927\u7684\u661F\u7CFB"],"cs.cited":["\uAC00\uC7A5 \uB9CE\uC774 \uC778\uC6A9\uB41C \uB178\uD2B8","MOST CITED","\u6700\u3082\u5F15\u7528\u3055\u308C\u305F\u30CE\u30FC\u30C8","\u88AB\u5F15\u7528\u6700\u591A"],"cs.longest":["\uAC00\uC7A5 \uAE34 \uB178\uD2B8","LONGEST NOTE","\u6700\u3082\u9577\u3044\u30CE\u30FC\u30C8","\u6700\u957F\u7684\u7B14\u8BB0"],"cs.year":["\uC62C\uD574 \uC4F4 \uB178\uD2B8","NOTES THIS YEAR","\u4ECA\u5E74\u306E\u30CE\u30FC\u30C8","\u4ECA\u5E74\u7684\u7B14\u8BB0"],"cs.words":["\uCD1D \uB2E8\uC5B4","WORDS","\u7DCF\u5358\u8A9E\u6570","\u603B\u8BCD\u6570"],"cs.month":["\uAC00\uC7A5 \uB9CE\uC774 \uC4F4 \uB2EC","BUSIEST MONTH","\u6700\u3082\u66F8\u3044\u305F\u6708","\u5199\u5F97\u6700\u591A\u7684\u6708\u4EFD"],"cs.streak":["\uCD5C\uC7A5 \uC5F0\uC18D \uC791\uC131","LONGEST STREAK","\u6700\u9577\u9023\u7D9A","\u6700\u957F\u8FDE\u7EED"],"cs.ly":["\uB9C1\uD06C\uB97C \uD55C \uC904\uB85C \uC774\uC73C\uBA74","LINKS END TO END","\u30EA\u30F3\u30AF\u3092\u4E00\u5217\u306B\u3064\u306A\u3050\u3068","\u94FE\u63A5\u9996\u5C3E\u76F8\u8FDE"],"cs.rogue":["\uB5A0\uB3CC\uC774 \uD589\uC131 \xB7 \uB9C1\uD06C \uC5C6\uC74C","ROGUE PLANETS","\u306F\u3050\u308C\u60D1\u661F \xB7 \u30EA\u30F3\u30AF\u306A\u3057","\u6D41\u6D6A\u884C\u661F \xB7 \u65E0\u94FE\u63A5"],"cs.const":["\uBCFC\uD2B8 \uBCC4\uC790\uB9AC","CONSTELLATION","\u30DC\u30EB\u30C8\u306E\u661F\u5EA7","\u4ED3\u5E93\u661F\u5EA7"],"card.g.yr":["\uC5F0\uAC10","YEAR IN ORBIT","\u5E74\u9451","\u5E74\u9274"],"card.wrap":["\u2726 \uD55C \uD574 \uC6B0\uC8FC \uC601\uC0C1","\u2726 YEAR IN ORBIT CLIP","\u2726 \u4E00\u5E74\u306E\u5B87\u5B99\u30E0\u30FC\u30D3\u30FC","\u2726 \u5E74\u5EA6\u661F\u7A7A\u89C6\u9891"],"card.wrap.d":["\uD55C \uD574 \uB3D9\uC548\uC758 \uC22B\uC790\uB97C \uB123\uACE0, \uBCFC\uD2B8\uAC00 \uC0DD\uACA8\uB09C \uC21C\uC11C\uB97C 15\uCD08 \uC548\uC5D0 \uB2E4\uC2DC \uC7AC\uC0DD\uD558\uBA70 \uB179\uD654\uD569\uB2C8\uB2E4. 1\uC6D4\uAE4C\uC9C0\uB9CC \uC788\uB294 \uAE30\uB2A5\uC785\uB2C8\uB2E4.","Puts the year's numbers on the card and records the vault forming, from nothing to today, in fifteen seconds. Here until the end of January.","\u4E00\u5E74\u306E\u6570\u5024\u3092\u5165\u308C\u3001\u30DC\u30EB\u30C8\u304C\u3067\u304D\u3066\u3044\u304F\u69D8\u5B50\u309215\u79D2\u3067\u518D\u751F\u3057\u306A\u304C\u3089\u9332\u753B\u3057\u307E\u3059\u30021\u6708\u672B\u307E\u3067\u306E\u6A5F\u80FD\u3067\u3059\u3002","\u653E\u5165\u8FD9\u4E00\u5E74\u7684\u6570\u636E\uFF0C\u5E76\u5728 15 \u79D2\u5185\u91CD\u64AD\u4ED3\u5E93\u7684\u5F62\u6210\u8FC7\u7A0B\u5E76\u5F55\u5236\u3002\u4EC5\u5728\u4E00\u6708\u5E95\u524D\u63D0\u4F9B\u3002"],"card.wrap.sub":["\uC6B0\uC8FC \uC5F0\uAC10","YEAR IN ORBIT","\u5B87\u5B99\u5E74\u9451","\u661F\u7A7A\u5E74\u9274"],"card.wrap.none":["\uADF8 \uD574 \uB0A0\uC9DC\uAC00 \uC788\uB294 \uB178\uD2B8\uAC00 \uC5C6\uC5B4 \uC5F0\uAC10 \uC22B\uC790\uB97C \uB9CC\uB4E4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4","No notes are dated in that year, so there are no year numbers to show","\u305D\u306E\u5E74\u306E\u65E5\u4ED8\u304C\u3042\u308B\u30CE\u30FC\u30C8\u304C\u306A\u3044\u305F\u3081\u3001\u5E74\u9451\u306E\u6570\u5024\u3092\u4F5C\u308C\u307E\u305B\u3093","\u90A3\u4E00\u5E74\u6CA1\u6709\u5E26\u65E5\u671F\u7684\u7B14\u8BB0\uFF0C\u65E0\u6CD5\u751F\u6210\u5E74\u9274\u6570\u636E"],"cs.yNotes":["\uC0C8\uB85C \uC4F4 \uB178\uD2B8","NEW NOTES","\u65B0\u3057\u3044\u30CE\u30FC\u30C8","\u65B0\u589E\u7B14\u8BB0"],"cs.yWords":["\uC0C8\uB85C \uC4F4 \uB2E8\uC5B4","WORDS WRITTEN","\u66F8\u3044\u305F\u5358\u8A9E","\u5199\u4E0B\u7684\u5B57\u6570"],"cs.yMonth":["\uAC00\uC7A5 \uBC14\uBE74\uB358 \uB2EC","BUSIEST MONTH","\u4E00\u756A\u66F8\u3044\u305F\u6708","\u6700\u5FD9\u7684\u6708\u4EFD"],"cs.yStreak":["\uC5F0\uC18D \uC791\uC131 \uCD5C\uC7A5","LONGEST RUN","\u6700\u9577\u306E\u9023\u7D9A","\u6700\u957F\u8FDE\u7EED"],"cs.ySys":["\uAC00\uC7A5 \uB9CE\uC774 \uC790\uB780 \uD56D\uC131\uACC4","FASTEST-GROWING SYSTEM","\u4E00\u756A\u80B2\u3063\u305F\u6052\u661F\u7CFB","\u6210\u957F\u6700\u5FEB\u7684\u661F\u7CFB"],"cu.days":["{n}\uC77C","{n} DAYS","{n}\u65E5","{n} \u5929"],"cu.notes":["\uB178\uD2B8 {n}","{n} NOTES","{n} \u30CE\u30FC\u30C8","{n} \u7BC7"],"cu.words":["{n}\uB2E8\uC5B4","{n} WORDS","{n} \u8A9E","{n} \u8BCD"],"cu.ly":["{n} \uAD11\uB144","{n} LY","{n} \u5149\u5E74","{n} \u5149\u5E74"],"cu.cites":["\uC778\uC6A9 {n}","CITED {n}","\u5F15\u7528 {n}","\u88AB\u5F15 {n}"],"guide.card":["\uD3EC\uD1A0\uCE74\uB4DC. \uD504\uB808\uC784 \uC548 \uC6B0\uC8FC\uC640 \uACE0\uB978 \uC218\uCE58\uB97C \uC774\uBBF8\uC9C0 \uD55C \uC7A5\uC774\uB098 15\uCD08 \uC601\uC0C1\uC73C\uB85C \uC800\uC7A5\uD569\uB2C8\uB2E4. \uBE44\uC728\uC740 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9.","A photo card: the cosmos inside the frame and the stats you pick, as one image or a fifteen-second clip, at 9:16, 4:5, 1:1 or 16:9.","\u30D5\u30A9\u30C8\u30AB\u30FC\u30C9\u3002\u30D5\u30EC\u30FC\u30E0\u5185\u306E\u5B87\u5B99\u3068\u9078\u3093\u3060\u6570\u5024\u3092\u3001\u753B\u50CF\u4E00\u679A\u304B15\u79D2\u306E\u52D5\u753B\u3067\u4FDD\u5B58\u3057\u307E\u3059\u3002\u6BD4\u7387\u306F 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9\u3002","\u7167\u7247\u5361\uFF1A\u6846\u5185\u7684\u661F\u56FE\u4E0E\u6240\u9009\u6570\u636E\uFF0C\u4FDD\u5B58\u4E3A\u4E00\u5F20\u56FE\u7247\u6216 15 \u79D2\u89C6\u9891\u3002\u6BD4\u4F8B\u53EF\u9009 9:16 \xB7 4:5 \xB7 1:1 \xB7 16:9\u3002"],"audio.no":["\uC624\uB514\uC624\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4","Audio is unavailable","\u30AA\u30FC\u30C7\u30A3\u30AA\u3092\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093","\u97F3\u9891\u4E0D\u53EF\u7528"],"audio.on":["\uC570\uBE44\uC5B8\uD2B8 \uC0AC\uC6B4\uB4DC ON","AMBIENT SOUND ON","\u30A2\u30F3\u30D3\u30A8\u30F3\u30C8\u30B5\u30A6\u30F3\u30C9 ON","\u73AF\u5883\u97F3\u6548 \u5F00"],"audio.off":["\uC570\uBE44\uC5B8\uD2B8 \uC0AC\uC6B4\uB4DC OFF","AMBIENT SOUND OFF","\u30A2\u30F3\u30D3\u30A8\u30F3\u30C8\u30B5\u30A6\u30F3\u30C9 OFF","\u73AF\u5883\u97F3\u6548 \u5173"],"pin.hint":["\uC870\uC808\uAE30 \uC704\uC5D0 \uCEE4\uC11C\uB97C \uC62C\uB9AC\uBA74 \u25C7 \uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4 \u2014 \uB204\uB974\uBA74 \uC704 \uAE30\uBCF8 \uBC14\uC640 \uC774 \uC11C\uB78D \uC0AC\uC774\uB97C \uC624\uAC11\uB2C8\uB2E4.","Hover a control and a \u25C7 appears \u2014 click it to move that control between the bar above and this drawer.","\u3064\u307E\u307F\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u5408\u308F\u305B\u308B\u3068 \u25C7 \u304C\u73FE\u308C\u307E\u3059 \u2014 \u62BC\u3059\u3068\u4E0A\u306E\u30D0\u30FC\u3068\u3053\u306E\u5F15\u304D\u51FA\u3057\u306E\u9593\u3092\u79FB\u52D5\u3057\u307E\u3059\u3002","\u5C06\u5149\u6807\u79FB\u5230\u63A7\u5236\u9879\u4E0A\u4F1A\u51FA\u73B0 \u25C7 \u2014 \u70B9\u51FB\u53EF\u5728\u4E0A\u65B9\u57FA\u672C\u680F\u4E0E\u6B64\u62BD\u5C49\u4E4B\u95F4\u79FB\u52A8\u3002"],"pin.on":["{n} \xB7 \uAE30\uBCF8 \uBC14\uC5D0 \uACE0\uC815","{n} \xB7 pinned to the bar","{n} \xB7 \u30D0\u30FC\u306B\u56FA\u5B9A","{n} \xB7 \u5DF2\u56FA\u5B9A\u5230\u57FA\u672C\u680F"],"pin.off":["{n} \xB7 \uC11C\uB78D\uC73C\uB85C \uB0B4\uB9BC","{n} \xB7 moved to the drawer","{n} \xB7 \u5F15\u304D\u51FA\u3057\u3078","{n} \xB7 \u5DF2\u79FB\u5165\u62BD\u5C49"],"grp.cosmos":["\uC6B4\uB3D9","MOTION","\u904B\u52D5","\u8FD0\u52A8"],"deck.reset":["\uC81C\uC5B4\uD310 \uC704\uCE58\uB97C \uC790\uB3D9\uC73C\uB85C \uB418\uB3CC\uB838\uC2B5\uB2C8\uB2E4","Deck placement handed back to the layout","\u30D1\u30CD\u30EB\u4F4D\u7F6E\u3092\u81EA\u52D5\u306B\u623B\u3057\u307E\u3057\u305F","\u5DF2\u6062\u590D\u9762\u677F\u7684\u81EA\u52A8\u5E03\u5C40"],"ctl.find":["\uCEE8\uD2B8\uB864 \uCC3E\uAE30","FIND A CONTROL","\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u691C\u7D22","\u67E5\u627E\u63A7\u4EF6"],"ctl.none":["\uD574\uB2F9\uD558\uB294 \uCEE8\uD2B8\uB864\uC774 \uC5C6\uC2B5\uB2C8\uB2E4","Nothing by that name","\u8A72\u5F53\u3059\u308B\u30B3\u30F3\u30C8\u30ED\u30FC\u30EB\u304C\u3042\u308A\u307E\u305B\u3093","\u6CA1\u6709\u627E\u5230\u76F8\u5E94\u7684\u63A7\u4EF6"],"grid.on":["\uAE30\uC900 \uD3C9\uBA74 \uCF1C\uC9D0","REFERENCE PLANE ON","\u57FA\u6E96\u5E73\u9762 \u30AA\u30F3","\u57FA\u51C6\u5E73\u9762 \u5F00"],"grid.off":["\uAE30\uC900 \uD3C9\uBA74 \uAEBC\uC9D0","REFERENCE PLANE OFF","\u57FA\u6E96\u5E73\u9762 \u30AA\u30D5","\u57FA\u51C6\u5E73\u9762 \u5173"],"grp.bodies":["\uCC9C\uCCB4","BODIES","\u5929\u4F53","\u5929\u4F53"],"grp.light":["\uBE5B","LIGHT","\u5149","\u5149"],"snd.on":["\u266A \uC18C\uB9AC \uCF1C\uAE30","\u266A TURN SOUND ON","\u266A \u30B5\u30A6\u30F3\u30C9\u3092\u30AA\u30F3","\u266A \u6253\u5F00\u58F0\u97F3"],"snd.off":["\u266A \uC18C\uB9AC \uB044\uAE30","\u266A TURN SOUND OFF","\u266A \u30B5\u30A6\u30F3\u30C9\u3092\u30AA\u30D5","\u266A \u5173\u95ED\u58F0\u97F3"],"snd.mood":["\uBB34\uB4DC \xB7 \uB204\uB974\uBA74 \uBCFC\uD2B8\uAC00 \uD55C \uC18C\uC808 \uC5F0\uC8FC\uD569\uB2C8\uB2E4","MOOD \xB7 tap one and the vault plays a phrase in it","\u30E0\u30FC\u30C9 \xB7 \u62BC\u3059\u3068\u30DC\u30EB\u30C8\u304C\u4E00\u7BC0\u3092\u594F\u3067\u307E\u3059","\u60C5\u7EEA \xB7 \u70B9\u4E00\u4E0B\uFF0C\u4ED3\u5E93\u5C31\u7528\u5B83\u594F\u4E00\u5C0F\u6BB5"],"snd.m0":["\uACE0\uC694","CALM","\u9759\u3051\u3055","\u5B81\u9759"],"snd.m1":["\uBC24","NIGHT","\u591C","\u591C"],"snd.m2":["\uAFC8","DREAM","\u5922","\u68A6"],"snd.m3":["\uD45C\uB958","DRIFT","\u6F02\u6D41","\u6F02\u6D41"],"snd.m4":["\uAD11\uD65C","VAST","\u5E83\u304C\u308A","\u8FBD\u9614"],"snd.box":["\u266B \uC624\uB974\uACE8","\u266B MUSIC BOX","\u266B \u30AA\u30EB\u30B4\u30FC\u30EB","\u266B \u516B\u97F3\u76D2"],"snd.box.t":["\uD589\uC131\uC774 \uC790\uAE30 \uD56D\uC131\uACFC \uB098 \uC0AC\uC774\uB97C \uC9C0\uB0A0 \uB54C\uB9C8\uB2E4 \uADF8 \uB178\uD2B8\uC758 \uC74C\uC774 \uC6B8\uB9BD\uB2C8\uB2E4. \uADA4\uB3C4\uAC00 \uBE68\uB77C\uC9C0\uBA74 \uB178\uB798\uB3C4 \uBE68\uB77C\uC9D1\uB2C8\uB2E4.","Each planet sounds its note as it passes between its star and you. Speed the orbits up and the tune speeds up.","\u60D1\u661F\u304C\u81EA\u5206\u306E\u6052\u661F\u3068\u3042\u306A\u305F\u306E\u9593\u3092\u901A\u308B\u305F\u3073\u306B\u3001\u305D\u306E\u30CE\u30FC\u30C8\u306E\u97F3\u304C\u9CF4\u308A\u307E\u3059\u3002\u8ECC\u9053\u304C\u901F\u3044\u307B\u3069\u66F2\u3082\u901F\u304F\u306A\u308A\u307E\u3059\u3002","\u6BCF\u9897\u884C\u661F\u4ECE\u5B83\u7684\u6052\u661F\u548C\u4F60\u4E4B\u95F4\u7ECF\u8FC7\u65F6\uFF0C\u90FD\u4F1A\u594F\u51FA\u5B83\u90A3\u6761\u7B14\u8BB0\u7684\u97F3\u3002\u8F68\u9053\u8D8A\u5FEB\uFF0C\u66F2\u5B50\u8D8A\u5FEB\u3002"],"snd.box.on":["\uC624\uB974\uACE8 \uCF1C\uC9D0 \xB7 \uD589\uC131\uC774 \uC9C0\uB0A0 \uB54C \uC6B8\uB9BD\uB2C8\uB2E4","MUSIC BOX ON \xB7 planets sound as they pass","\u30AA\u30EB\u30B4\u30FC\u30EB \u30AA\u30F3 \xB7 \u60D1\u661F\u304C\u901A\u308B\u3068\u9CF4\u308A\u307E\u3059","\u516B\u97F3\u76D2 \u5F00 \xB7 \u884C\u661F\u7ECF\u8FC7\u65F6\u53D1\u58F0"],"snd.box.off":["\uC624\uB974\uACE8 \uAEBC\uC9D0","MUSIC BOX OFF","\u30AA\u30EB\u30B4\u30FC\u30EB \u30AA\u30D5","\u516B\u97F3\u76D2 \u5173"],"grp.sound":["\uC18C\uB9AC","SOUND","\u30B5\u30A6\u30F3\u30C9","\u58F0\u97F3"],"grp.widgets":["\uC704\uC82F","WIDGETS","\u30A6\u30A3\u30B8\u30A7\u30C3\u30C8","\u5C0F\u90E8\u4EF6"],"wgt.mini":["\uC0AC\uC774\uB4DC\uBC14 \uBBF8\uB2C8 \uC624\uB7EC\uB9AC","SIDEBAR MINI ORRERY","\u30B5\u30A4\u30C9\u30D0\u30FC\u306E\u30DF\u30CB \u30AA\u30FC\u30E9\u30EA\u30FC","\u4FA7\u8FB9\u680F\u8FF7\u4F60\u661F\u4EEA"],"wgt.mini.t":["\uC624\uB978\uCABD \uC0AC\uC774\uB4DC\uBC14\uC5D0 \uC791\uC740 \uC6B0\uC8FC\uB97C \uB744\uC6CC \uB461\uB2C8\uB2E4","A small cosmos kept in the right sidebar","\u53F3\u30B5\u30A4\u30C9\u30D0\u30FC\u306B\u5C0F\u3055\u306A\u5B87\u5B99\u3092\u7F6E\u304D\u307E\u3059","\u5728\u53F3\u4FA7\u8FB9\u680F\u653E\u4E00\u4E2A\u5C0F\u5B87\u5B99"],"wgt.float":["\uD50C\uB85C\uD305 \uC624\uB7EC\uB9AC","FLOATING ORRERY","\u30D5\u30ED\u30FC\u30C6\u30A3\u30F3\u30B0 \u30AA\u30FC\u30E9\u30EA\u30FC","\u60AC\u6D6E\u661F\u4EEA"],"wgt.float.t":["\uBC30\uACBD \uC5C6\uC774 \uC791\uC5C5 \uACF5\uAC04 \uC704\uC5D0 \uB5A0 \uC788\uC2B5\uB2C8\uB2E4. \uC6B0\uD074\uB9AD\uD558\uBA74 \uC124\uC815\uC774 \uC5F4\uB9BD\uB2C8\uB2E4","Hangs over the workspace with no sky. Right-click it for its settings","\u80CC\u666F\u306A\u3057\u3067\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u306E\u4E0A\u306B\u6D6E\u304B\u3073\u307E\u3059\u3002\u53F3\u30AF\u30EA\u30C3\u30AF\u3067\u8A2D\u5B9A\u304C\u958B\u304D\u307E\u3059","\u65E0\u80CC\u666F\u60AC\u6D6E\u5728\u5DE5\u4F5C\u533A\u4E0A\u65B9\u3002\u53F3\u952E\u6253\u5F00\u8BBE\u7F6E"],"wgt.frame":["\uD50C\uB85C\uD305 \uAC70\uB9AC","FLOATING FRAME","\u30D5\u30ED\u30FC\u30C6\u30A3\u30F3\u30B0\u306E\u8DDD\u96E2","\u60AC\u6D6E\u8DDD\u79BB"],"wgt.f.close":["\uAC00\uAE4C\uC774","CLOSE","\u8FD1\u304F","\u8FD1"],"wgt.f.medium":["\uC911\uAC04","MEDIUM","\u4E2D\u9593","\u4E2D"],"wgt.f.whole":["\uC804\uCCB4","WHOLE","\u5168\u4F53","\u5168\u90E8"],"wgt.on":["\uCF1C\uC9D0","ON","\u30AA\u30F3","\u5F00"],"wgt.off":["\uAEBC\uC9D0","OFF","\u30AA\u30D5","\u5173"],"vendor.missing":["three.js\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC774 \uC571\uC740 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uC6D0\uACA9\uC5D0\uC11C \uBC1B\uC544\uC624\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4 \u2014 <b>vendor/three.min.js</b> \uC5D0 \uC9C1\uC811 \uB123\uC5B4 \uC8FC\uC138\uC694. \uC790\uC138\uD55C \uB0B4\uC6A9\uC740 THIRD-PARTY-NOTICES.md \uB97C \uBCF4\uC138\uC694.","three.js was not found. This app never fetches libraries remotely \u2014 place it at <b>vendor/three.min.js</b>. See THIRD-PARTY-NOTICES.md.","three.js \u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u3053\u306E\u30A2\u30D7\u30EA\u306F\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u9060\u9694\u304B\u3089\u53D6\u5F97\u3057\u307E\u305B\u3093 \u2014 <b>vendor/three.min.js</b> \u306B\u914D\u7F6E\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u8A73\u7D30\u306F THIRD-PARTY-NOTICES.md \u3092\u3054\u89A7\u304F\u3060\u3055\u3044\u3002","\u672A\u627E\u5230 three.js\u3002\u672C\u5E94\u7528\u4E0D\u4F1A\u8FDC\u7A0B\u83B7\u53D6\u5E93\u6587\u4EF6 \u2014 \u8BF7\u5C06\u5176\u653E\u5728 <b>vendor/three.min.js</b>\u3002\u8BE6\u60C5\u8BF7\u89C1 THIRD-PARTY-NOTICES.md\u3002"],"cap.label":["\uCD5C\uB300 \uB178\uB4DC","MAX NODES","\u6700\u5927\u30CE\u30FC\u30C9\u6570","\u6700\u5927\u8282\u70B9\u6570"],"cap.off":["\uC81C\uD55C \uC5C6\uC74C","NO LIMIT","\u5236\u9650\u306A\u3057","\u65E0\u9650\u5236"],"cap.hit":["\uB178\uD2B8 {total}\uAC1C \uC911 {n}\uAC1C\uB9CC \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4 \xB7 \uCD5C\uB300 \uB178\uB4DC \uC124\uC815\uC5D0\uC11C \uC870\uC815\uD558\uC138\uC694","Loaded {n} of {total} notes \xB7 raise the MAX NODES limit to see more","{total} \u4EF6\u4E2D {n} \u4EF6\u306E\u307F\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F \xB7 \u6700\u5927\u30CE\u30FC\u30C9\u6570\u306E\u8A2D\u5B9A\u3067\u5909\u66F4\u3067\u304D\u307E\u3059","\u4EC5\u8F7D\u5165 {total} \u7BC7\u4E2D\u7684 {n} \u7BC7 \xB7 \u53EF\u5728\u6700\u5927\u8282\u70B9\u6570\u8BBE\u7F6E\u4E2D\u8C03\u6574"],"excl.some":["\uC81C\uC678 \uC124\uC815\uC73C\uB85C {n}\uAC1C \uC81C\uC678\uB428","{n} excluded by your filters","\u9664\u5916\u8A2D\u5B9A\u306B\u3088\u308A {n} \u4EF6\u3092\u9664\u5916","\u6839\u636E\u6392\u9664\u8BBE\u7F6E\u5DF2\u6392\u9664 {n} \u9879"],"excl.all":["\uC81C\uC678 \uC124\uC815\uC774 \uBAA8\uB4E0 \uB178\uD2B8\uB97C \uAC78\uB7EC\uB0C8\uC2B5\uB2C8\uB2E4","Your exclusion filters removed every note","\u9664\u5916\u8A2D\u5B9A\u306B\u3088\u308A\u3059\u3079\u3066\u306E\u30CE\u30FC\u30C8\u304C\u9664\u304B\u308C\u307E\u3057\u305F","\u6392\u9664\u8BBE\u7F6E\u8FC7\u6EE4\u6389\u4E86\u5168\u90E8\u7B14\u8BB0"],"intro.lede":["\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131\uC785\uB2C8\uB2E4. \uC774\uAC83\uB9CC \uC54C\uBA74 \uCDA9\uBD84\uD788 \uB0A0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Folders are stars, notes are planets. This much is enough to fly.","\u30D5\u30A9\u30EB\u30C0\u306F\u6052\u661F\u3001\u30CE\u30FC\u30C8\u306F\u60D1\u661F\u3067\u3059\u3002\u3053\u308C\u3060\u3051\u3067\u5341\u5206\u306B\u98DB\u3079\u307E\u3059\u3002","\u6587\u4EF6\u5939\u662F\u6052\u661F\uFF0C\u7B14\u8BB0\u662F\u884C\u661F\u3002\u638C\u63E1\u8FD9\u4E9B\u5373\u53EF\u8D77\u98DE\u3002"],"intro.k5":["\uD074\uB9AD","CLICK","\u30AF\u30EA\u30C3\u30AF","\u5355\u51FB"],"intro.d5":["\uB178\uD2B8 \uC77D\uAE30 \u2014 \uC18D\uC131\xB7\uB9C1\uD06C\xB7\uBC1C\uCDCC\uAC00 \uC624\uB978\uCABD\uC5D0 \uB739\uB2C8\uB2E4","Read a note \u2014 its properties, links and excerpt appear on the right","\u30CE\u30FC\u30C8\u3092\u8AAD\u3080 \u2014 \u30D7\u30ED\u30D1\u30C6\u30A3\u30FB\u30EA\u30F3\u30AF\u30FB\u629C\u7C8B\u304C\u53F3\u306B\u51FA\u307E\u3059","\u9605\u8BFB\u7B14\u8BB0 \u2014 \u5C5E\u6027\u3001\u94FE\u63A5\u548C\u6458\u5F55\u663E\u793A\u5728\u53F3\u4FA7"],"intro.k3":["M \xB7 \uB354\uBE14\uD074\uB9AD","M \xB7 DBL-CLICK","M \xB7 \u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF","M \xB7 \u53CC\u51FB"],"intro.d6":["\uBCFC\uD2B8\uAC00 \uC0DD\uACA8\uB09C \uC21C\uC11C\uB300\uB85C \uB2E4\uC2DC \uC7AC\uC0DD\uD558\uAE30","Replay the vault forming, in the order you wrote it","\u30DC\u30EB\u30C8\u304C\u3067\u304D\u305F\u9806\u306B\u518D\u751F\u3059\u308B","\u6309\u5199\u4F5C\u987A\u5E8F\u91CD\u653E\u4ED3\u5E93\u7684\u5F62\u6210"],"intro.gen":["\u25CC \uC81C\uB124\uC2DC\uC2A4 \uBCF4\uAE30","\u25CC WATCH GENESIS","\u25CC \u30B8\u30A7\u30CD\u30B7\u30B9\u3092\u898B\u308B","\u25CC \u89C2\u770B\u521B\u4E16"],"intro.k1":["\uB04C\uAE30 \xB7 \uD720","DRAG \xB7 WHEEL","\u30C9\u30E9\u30C3\u30B0 \xB7 \u30DB\u30A4\u30FC\u30EB","\u62D6\u52A8 \xB7 \u6EDA\u8F6E"],"intro.d1":["\uB458\uB7EC\uBCF4\uAE30 \u2014 \uADA4\uB3C4 \uD68C\uC804\uACFC \uD655\uB300","Look around \u2014 orbit and zoom","\u898B\u56DE\u3059 \u2014 \u8ECC\u9053\u56DE\u8EE2\u3068\u30BA\u30FC\u30E0","\u73AF\u89C6 \u2014 \u8F68\u9053\u65CB\u8F6C\u4E0E\u7F29\u653E"],"intro.k7":["\uC624\uB978\uCABD \uB04C\uAE30","RIGHT-DRAG","\u53F3\u30C9\u30E9\u30C3\u30B0","\u53F3\u952E\u62D6\u52A8"],"intro.d7":["\uD654\uBA74 \uC62E\uAE30\uAE30 \u2014 \uBCF4\uB294 \uACF3\uC744 \uC606\uC73C\uB85C \uBC00\uAE30","Pan \u2014 slide the view sideways","\u30D1\u30F3 \u2014 \u898B\u3066\u3044\u308B\u5834\u6240\u3092\u6A2A\u306B\u305A\u3089\u3059","\u5E73\u79FB \u2014 \u628A\u89C6\u91CE\u63A8\u5411\u4E00\u4FA7"],"intro.d2":["\uB178\uD2B8 \uC774\uB984\uC73C\uB85C \uCC3E\uC544\uAC00\uAE30","Find a note by name","\u30CE\u30FC\u30C8\u540D\u3067\u63A2\u3057\u3066\u79FB\u52D5","\u6309\u7B14\u8BB0\u540D\u79F0\u67E5\u627E"],"intro.d3":["\uB178\uD2B8 \uD558\uB098\uC758 \uC774\uC6C3\uC744 \uB9C8\uC778\uB4DC\uB9F5\uC73C\uB85C \uD3BC\uCE58\uAE30","Open one note's neighbourhood as a mind map","\u30CE\u30FC\u30C8\u4E00\u3064\u306E\u96A3\u4EBA\u3092\u30DE\u30A4\u30F3\u30C9\u30DE\u30C3\u30D7\u3067\u958B\u304F","\u628A\u4E00\u7BC7\u7B14\u8BB0\u7684\u90BB\u5C45\u5C55\u5F00\u4E3A\u601D\u7EF4\u5BFC\u56FE"],"intro.d4":["\uACE0\uB978 \uB178\uD2B8\uB97C \uC635\uC2DC\uB514\uC5B8\uC5D0\uC11C \uC5F4\uAE30","Open the selected note in Obsidian","\u9078\u3093\u3060\u30CE\u30FC\u30C8\u3092Obsidian\u3067\u958B\u304F","\u5728 Obsidian \u4E2D\u6253\u5F00\u6240\u9009\u7B14\u8BB0"],"intro.d8":["\uBCFC\uD2B8 \uC804\uCCB4 \uBCF4\uAE30, \uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uCC98\uC74C \uD589\uC131\uC73C\uB85C","See the whole vault; press again for the planet you opened on","\u30DC\u30EB\u30C8\u5168\u4F53\u3092\u898B\u308B\u3002\u3082\u3046\u4E00\u5EA6\u62BC\u3059\u3068\u6700\u521D\u306E\u60D1\u661F\u3078","\u67E5\u770B\u6574\u4E2A\u4ED3\u5E93\uFF1B\u518D\u6309\u4E00\u6B21\u56DE\u5230\u6700\u521D\u7684\u884C\u661F"],"intro.foot":["\uB098\uBA38\uC9C0\uB294 \uC67C\uCABD \uB808\uC77C\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. ? \uB97C \uB204\uB974\uBA74 \uB2E8\uCD95\uD0A4 \uBAA9\uB85D\uC774, \uADF8 \uC81C\uBAA9\uC904\uC758 [ ? ] \uB97C \uB204\uB974\uBA74 \uD558\uB098\uD558\uB098 \uC124\uBA85\uC774 \uBD99\uC740 \uC804\uCCB4 \uC548\uB0B4\uAC00 \uC5F4\uB9BD\uB2C8\uB2E4.","The rest are on the rail at the left. Its ? opens the shortcut list, and the [ ? ] in that list's title bar opens the full guide, with a line on each of them.","\u6B8B\u308A\u306F\u5DE6\u306E\u30EC\u30FC\u30EB\u306B\u3042\u308A\u307E\u3059\u3002? \u3067\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8\u4E00\u89A7\u304C\u3001\u305D\u306E\u898B\u51FA\u3057\u306E [ ? ] \u3067\u4E00\u3064\u305A\u3064\u8AAC\u660E\u306E\u3064\u3044\u305F\u5168\u4F53\u30AC\u30A4\u30C9\u304C\u958B\u304D\u307E\u3059\u3002","\u5176\u4F59\u5185\u5BB9\u5728\u5DE6\u4FA7\u7684\u7AD6\u680F\u91CC\u3002\u70B9 ? \u6253\u5F00\u5FEB\u6377\u952E\u5217\u8868\uFF0C\u518D\u70B9\u5B83\u6807\u9898\u680F\u7684 [ ? ] \u4F1A\u6253\u5F00\u9010\u6761\u8BF4\u660E\u7684\u5B8C\u6574\u6307\u5357\u3002"],"intro.go":["\u25B6 \uB458\uB7EC\uBCF4\uAE30","\u25B6 START LOOKING","\u25B6 \u898B\u3066\u307E\u308F\u308B","\u25B6 \u5F00\u59CB\u6D4F\u89C8"],"intro.reopen":["\uCCAB \uBE44\uD589 \uC548\uB0B4 \uB2E4\uC2DC \uBCF4\uAE30","Show the first-flight guide again","\u306F\u3058\u3081\u3066\u306E\u98DB\u884C\u306E\u6848\u5185\u3092\u518D\u8868\u793A","\u91CD\u65B0\u663E\u793A\u9996\u6B21\u98DE\u884C\u6307\u5F15"],"guide.open":["\uC804\uCCB4 \uC548\uB0B4 \uC5F4\uAE30","Open the guide","\u30AC\u30A4\u30C9\u3092\u958B\u304F","\u6253\u5F00\u6307\u5357"],"guide.lede":["\uD3F4\uB354\uB294 \uD56D\uC131, \uB178\uD2B8\uB294 \uD589\uC131, \uC778\uC6A9\uB41C \uCD9C\uCC98\uB294 \uC704\uC131\uC785\uB2C8\uB2E4. \uC544\uB798\uAC00 \uC774 \uD654\uBA74\uC774 \uD560 \uC218 \uC788\uB294 \uC77C \uC804\uBD80\uC785\uB2C8\uB2E4.","Folders are stars, notes are planets, cited sources are moons. Below is everything this screen can do.","\u30D5\u30A9\u30EB\u30C0\u306F\u6052\u661F\u3001\u30CE\u30FC\u30C8\u306F\u60D1\u661F\u3001\u5F15\u7528\u3055\u308C\u305F\u51FA\u5178\u306F\u885B\u661F\u3067\u3059\u3002\u4EE5\u4E0B\u304C\u3053\u306E\u753B\u9762\u306B\u3067\u304D\u308B\u3053\u3068\u306E\u3059\u3079\u3066\u3067\u3059\u3002","\u6587\u4EF6\u5939\u662F\u6052\u661F\uFF0C\u7B14\u8BB0\u662F\u884C\u661F\uFF0C\u88AB\u5F15\u7528\u7684\u6765\u6E90\u662F\u536B\u661F\u3002\u4EE5\u4E0B\u662F\u8FD9\u4E2A\u753B\u9762\u80FD\u505A\u7684\u5168\u90E8\u4E8B\u60C5\u3002"],"guide.s.move":["\uC6C0\uC9C1\uC774\uAE30","MOVING","\u79FB\u52D5","\u79FB\u52A8"],"guide.s.find":["\uCC3E\uAE30","FINDING","\u63A2\u3059","\u67E5\u627E"],"guide.s.read":["\uADF8\uB9BC \uC77D\uAE30","READING THE PICTURE","\u56F3\u3092\u8AAD\u3080","\u8BFB\u56FE"],"guide.s.mode":["\uBAA8\uB4DC","MODES","\u30E2\u30FC\u30C9","\u6A21\u5F0F"],"guide.s.rest":["\uB098\uBA38\uC9C0","THE REST","\u305D\u306E\u4ED6","\u5176\u4ED6"],"guide.look":["\uBCFC\uD2B8 \uD55C\uAC00\uC6B4\uB370\uB97C \uCD95\uC73C\uB85C \uC2DC\uC810\uC774 \uB3CC\uACE0, \uD720\uC740 \uADF8 \uCD95\uC744 \uD5A5\uD574 \uB2E4\uAC00\uAC11\uB2C8\uB2E4.","The view turns about the middle of the vault, and the wheel moves in toward it.","\u8996\u70B9\u306F\u30DC\u30EB\u30C8\u306E\u4E2D\u5FC3\u3092\u8EF8\u306B\u56DE\u308A\u3001\u30DB\u30A4\u30FC\u30EB\u306F\u305D\u306E\u8EF8\u3078\u5BC4\u3063\u3066\u3044\u304D\u307E\u3059\u3002","\u89C6\u89D2\u7ED5\u4ED3\u5E93\u4E2D\u5FC3\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u671D\u90A3\u4E2A\u4E2D\u5FC3\u63A8\u8FD1\u3002"],"guide.pan":["\uADF8 \uCD95 \uC790\uCCB4\uB97C \uC62E\uAE41\uB2C8\uB2E4. \uD56D\uC131 \uD558\uB098\uB97C \uD654\uBA74 \uD55C\uAC00\uC6B4\uB370\uC5D0 \uB450\uACE0 \uC2F6\uC744 \uB54C.","Moves that centre. For putting one star in the middle of the frame.","\u305D\u306E\u4E2D\u5FC3\u305D\u306E\u3082\u306E\u3092\u52D5\u304B\u3057\u307E\u3059\u3002\u6052\u661F\u3072\u3068\u3064\u3092\u753B\u9762\u4E2D\u592E\u306B\u7F6E\u304D\u305F\u3044\u3068\u304D\u306B\u3002","\u79FB\u52A8\u90A3\u4E2A\u4E2D\u5FC3\u3002\u60F3\u628A\u67D0\u9897\u6052\u661F\u6446\u5728\u753B\u9762\u6B63\u4E2D\u65F6\u7528\u5B83\u3002"],"guide.drag":["\uCC9C\uCCB4 \uD558\uB098\uB97C \uB04C\uC5B4\uB0C5\uB2C8\uB2E4. \uB193\uC73C\uBA74 \uC81C\uC790\uB9AC\uB85C \uB3CC\uC544\uAC00\uACE0, \uB3CC\uC544\uAC00\uB294 \uD798\uC740 NODE GRAVITY\uAC00 \uC815\uD569\uB2C8\uB2E4.","Pulls one body out of place. It springs back when you let go, and NODE GRAVITY decides how hard.","\u5929\u4F53\u3092\u4E00\u3064\u5F15\u304D\u51FA\u3057\u307E\u3059\u3002\u96E2\u3059\u3068\u5143\u306B\u623B\u308A\u3001\u305D\u306E\u5F37\u3055\u306F NODE GRAVITY \u304C\u6C7A\u3081\u307E\u3059\u3002","\u628A\u67D0\u4E2A\u5929\u4F53\u62C9\u51FA\u539F\u4F4D\u3002\u677E\u624B\u540E\u4F1A\u5F39\u56DE\uFF0C\u56DE\u5F39\u7684\u529B\u5EA6\u7531 NODE GRAVITY \u51B3\u5B9A\u3002"],"guide.reset":["\uBCFC\uD2B8 \uC804\uCCB4\uAC00 \uBCF4\uC774\uB294 \uC790\uB9AC\uB85C \uBB3C\uB7EC\uB0A9\uB2C8\uB2E4. \uC774\uBBF8 \uADF8 \uC790\uB9AC\uBA74 \uCC98\uC74C \uC5F4\uB838\uB358 \uD589\uC131\uC73C\uB85C \uB4E4\uC5B4\uAC11\uB2C8\uB2E4. \uC120\uD0DD\uACFC \uBAA8\uB4DC\uB294 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","Pulls back to the whole vault. Already there, it goes in to the planet the view opened on. Leaves modes alone.","\u30DC\u30EB\u30C8\u5168\u4F53\u304C\u898B\u3048\u308B\u4F4D\u7F6E\u307E\u3067\u4E0B\u304C\u308A\u307E\u3059\u3002\u3059\u3067\u306B\u305D\u306E\u4F4D\u7F6E\u306A\u3089\u3001\u6700\u521D\u306B\u958B\u3044\u305F\u60D1\u661F\u3078\u5BC4\u308A\u307E\u3059\u3002\u30E2\u30FC\u30C9\u306F\u305D\u306E\u307E\u307E\u3067\u3059\u3002","\u62C9\u8FDC\u5230\u80FD\u770B\u89C1\u6574\u4E2A\u4ED3\u5E93\u7684\u4F4D\u7F6E\u3002\u5982\u679C\u5DF2\u5728\u8BE5\u4F4D\u7F6E\uFF0C\u5219\u9760\u8FD1\u6253\u5F00\u65F6\u7684\u90A3\u9897\u884C\u661F\u3002\u4E0D\u5F71\u54CD\u6A21\u5F0F\u3002"],"guide.search":["\uB178\uD2B8\uC640 \uC870\uC808\uAE30\uC640 \uB3D9\uC791\uC774 \uD55C \uC0C1\uC790\uC5D0 \uB4E4\uC5B4\uC635\uB2C8\uB2E4. \uB178\uD2B8\uB294 \uC774\uB984\xB7\uACBD\uB85C\xB7\uD0DC\uADF8\xB7\uC18D\uC131 \uC5B4\uB290 \uCABD\uC73C\uB85C\uB3C4 \uAC78\uB9BD\uB2C8\uB2E4.","Notes, controls and actions in one box. A note matches on its name, its path, its tags or its properties.","\u30CE\u30FC\u30C8\u3082\u3064\u307E\u307F\u3082\u52D5\u4F5C\u3082\u4E00\u3064\u306E\u7BB1\u306B\u5165\u308A\u307E\u3059\u3002\u30CE\u30FC\u30C8\u306F\u540D\u524D\u30FB\u30D1\u30B9\u30FB\u30BF\u30B0\u30FB\u30D7\u30ED\u30D1\u30C6\u30A3\u306E\u3069\u308C\u3067\u3082\u5F15\u3063\u304B\u304B\u308A\u307E\u3059\u3002","\u7B14\u8BB0\u3001\u63A7\u4EF6\u4E0E\u52A8\u4F5C\u90FD\u5728\u540C\u4E00\u4E2A\u6846\u91CC\u3002\u7B14\u8BB0\u53EF\u6309\u540D\u79F0\u3001\u8DEF\u5F84\u3001\u6807\u7B7E\u6216\u5C5E\u6027\u547D\u4E2D\u3002"],"guide.note":["\uACE0\uB978 \uB178\uD2B8\uB97C \uC624\uB7EC\uB9AC \uC606\uC5D0 \uC5FD\uB2C8\uB2E4. \uC6B0\uC8FC\uB294 \uADF8 \uC790\uB9AC\uC5D0 \uADF8\uB300\uB85C \uB0A8\uC2B5\uB2C8\uB2E4.","Opens the selected note beside the orrery. The cosmos stays exactly where it was.","\u9078\u3093\u3060\u30CE\u30FC\u30C8\u3092\u30AA\u30FC\u30E9\u30EA\u30FC\u306E\u96A3\u306B\u958B\u304D\u307E\u3059\u3002\u5B87\u5B99\u306F\u305D\u306E\u307E\u307E\u6B8B\u308A\u307E\u3059\u3002","\u5728\u661F\u4EEA\u65C1\u8FB9\u6253\u5F00\u6240\u9009\u7B14\u8BB0\uFF0C\u661F\u56FE\u4ECD\u7559\u5728\u539F\u5904\u3002"],"guide.broken":["\uC67C\uCABD \uC704 BROKEN \uC22B\uC790\uB97C \uB204\uB974\uBA74 \uB04A\uC5B4\uC9C4 \uB9C1\uD06C\uB97C \uAC00\uC9C4 \uB178\uD2B8\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4. \uBB34\uC5C7\uC744 \uD5A5\uD588\uB294\uC9C0\uB294 \uC778\uC2A4\uD399\uD130\uAC00 \uC774\uB984\uC73C\uB85C \uC54C\uB824\uC90D\uB2C8\uB2E4.","Click the BROKEN count, upper left, to keep only the notes carrying dead links. The inspector names what each one was reaching for.","\u5DE6\u4E0A\u306E BROKEN \u306E\u6570\u3092\u62BC\u3059\u3068\u3001\u5207\u308C\u305F\u30EA\u30F3\u30AF\u3092\u6301\u3064\u30CE\u30FC\u30C8\u3060\u3051\u304C\u6B8B\u308A\u307E\u3059\u3002\u4F55\u3092\u6307\u3057\u3066\u3044\u305F\u304B\u306F\u30A4\u30F3\u30B9\u30DA\u30AF\u30BF\u304C\u540D\u524D\u3067\u793A\u3057\u307E\u3059\u3002","\u70B9\u51FB\u5DE6\u4E0A\u89D2\u7684 BROKEN \u6570\u5B57\uFF0C\u53EA\u4FDD\u7559\u5E26\u6709\u5931\u6548\u94FE\u63A5\u7684\u7B14\u8BB0\u3002\u6307\u5411\u7684\u76EE\u6807\u7531\u68C0\u67E5\u5668\u6309\u540D\u79F0\u5217\u51FA\u3002"],"guide.route":["\uC778\uC2A4\uD399\uD130\uC758 \uBC84\uD2BC\uC785\uB2C8\uB2E4. \uD55C\uCABD\uC5D0\uC11C \uB204\uB974\uACE0 \uB2E4\uB978 \uCABD\uC744 \uACE0\uB974\uBA74 \uB450 \uB178\uD2B8 \uC0AC\uC774 \uCD5C\uB2E8 \uACBD\uB85C\uAC00 \uCF1C\uC9C0\uACE0, \uB098\uBA38\uC9C0 \uBCFC\uD2B8\uB294 \uD754\uC801\uC73C\uB85C \uB0B4\uB824\uAC11\uB2C8\uB2E4.","The inspector button. Press it on one note, pick the other, and the shortest way between them lights up with the rest of the vault held down to a trace.","\u30A4\u30F3\u30B9\u30DA\u30AF\u30BF\u306E\u30DC\u30BF\u30F3\u3067\u3059\u3002\u7247\u65B9\u3067\u62BC\u3057\u3066\u3082\u3046\u7247\u65B9\u3092\u9078\u3076\u3068\u3001\u4E8C\u3064\u306E\u30CE\u30FC\u30C8\u306E\u6700\u77ED\u7D4C\u8DEF\u304C\u706F\u308A\u3001\u6B8B\u308A\u306F\u75D5\u8DE1\u307E\u3067\u843D\u3061\u307E\u3059\u3002","\u68C0\u67E5\u5668\u4E0A\u7684\u6309\u94AE\u3002\u5728\u4E00\u7AEF\u6309\u4E0B\uFF0C\u518D\u9009\u53E6\u4E00\u7AEF\uFF0C\u4E24\u7BC7\u7B14\u8BB0\u4E4B\u95F4\u7684\u6700\u77ED\u8DEF\u5F84\u4F1A\u4EAE\u8D77\uFF0C\u5176\u4F59\u90E8\u5206\u5219\u538B\u6697\u6210\u75D5\u8FF9\u3002"],"guide.layer":["ALL \xB7 WIKI \xB7 SOURCE \xB7 BRIDGE \xB7 OFF \uB97C \uB3D5\uB2C8\uB2E4. BRIDGE\uB294 \uC790\uAE30 \uD3F4\uB354\uB97C \uBC97\uC5B4\uB098\uB294 \uB9C1\uD06C\uB9CC \uB0A8\uAE30\uB294 \uCE35\uC774\uACE0, \uB0A8\uB294 \uAC83\uC774 \uACE7 \uC2DC\uC2A4\uD15C \uC0AC\uC774\uC758 \uC655\uB798\uC785\uB2C8\uB2E4.","Cycles ALL \xB7 WIKI \xB7 SOURCE \xB7 BRIDGE \xB7 OFF. BRIDGE keeps only the links that leave their own folder, and what is left is the traffic between systems.","ALL \xB7 WIKI \xB7 SOURCE \xB7 BRIDGE \xB7 OFF \u3092\u9806\u306B\u5207\u308A\u66FF\u3048\u307E\u3059\u3002BRIDGE \u306F\u81EA\u5206\u306E\u30D5\u30A9\u30EB\u30C0\u3092\u51FA\u308B\u30EA\u30F3\u30AF\u3060\u3051\u3092\u6B8B\u3059\u5C64\u3067\u3001\u6B8B\u308B\u3082\u306E\u304C\u30B7\u30B9\u30C6\u30E0\u9593\u306E\u5F80\u6765\u3067\u3059\u3002","\u4F9D\u6B21\u5207\u6362 ALL \xB7 WIKI \xB7 SOURCE \xB7 BRIDGE \xB7 OFF\u3002BRIDGE \u53EA\u4FDD\u7559\u8DE8\u51FA\u81EA\u8EAB\u6587\u4EF6\u5939\u7684\u94FE\u63A5\uFF0C\u5269\u4E0B\u7684\u6B63\u662F\u5404\u661F\u7CFB\u4E4B\u95F4\u7684\u5F80\u6765\u3002"],"guide.grid":["\uCC9C\uCCB4\uB4E4\uC774 \uB193\uC778 \uBC14\uB85C \uADF8 \uD3C9\uBA74\uC5D0 \uAE30\uC900\uBA74\uC744 \uAE5D\uB2C8\uB2E4. \uBB34\uC5C7\uC774 \uC704\uC5D0 \uC788\uACE0 \uBB34\uC5C7\uC774 \uC544\uB798\uC778\uC9C0 \uC77D\uC73C\uB824\uBA74 \uBC14\uB2E5\uC774 \uC788\uC5B4\uC57C \uD569\uB2C8\uB2E4.","Lays a reference plane on the plane the bodies are arranged in. Reading what is above and what is below takes a floor.","\u5929\u4F53\u304C\u4E26\u3093\u3067\u3044\u308B\u305D\u306E\u5E73\u9762\u306B\u57FA\u6E96\u9762\u3092\u6577\u304D\u307E\u3059\u3002\u4F55\u304C\u4E0A\u3067\u4F55\u304C\u4E0B\u304B\u3092\u8AAD\u3080\u306B\u306F\u5E8A\u304C\u8981\u308A\u307E\u3059\u3002","\u5728\u5929\u4F53\u6240\u5728\u7684\u90A3\u4E2A\u5E73\u9762\u4E0A\u94FA\u4E00\u5C42\u57FA\u51C6\u9762\u3002\u8981\u8BFB\u51FA\u9AD8\u4F4E\uFF0C\u5148\u5F97\u6709\u4E2A\u5730\u9762\u3002"],"guide.ripple":["\uACE0\uB978 \uB178\uD2B8\uC5D0\uC11C \uB9C1\uD06C\uB97C \uB530\uB77C \uD30C\uBB38\uC774 \uBC88\uC9D1\uB2C8\uB2E4. \uBA87 \uD649 \uB9CC\uC5D0 \uC5B4\uB514\uAE4C\uC9C0 \uB2FF\uB294\uC9C0\uAC00 \uBCF4\uC785\uB2C8\uB2E4.","A wave runs out from the selected note along its links, so you can see how far it reaches and in how many hops.","\u9078\u3093\u3060\u30CE\u30FC\u30C8\u304B\u3089\u30EA\u30F3\u30AF\u3092\u4F1D\u3063\u3066\u6CE2\u7D0B\u304C\u5E83\u304C\u308A\u307E\u3059\u3002\u4F55\u30DB\u30C3\u30D7\u3067\u3069\u3053\u307E\u3067\u5C4A\u304F\u304B\u304C\u898B\u3048\u307E\u3059\u3002","\u6D9F\u6F2A\u4ECE\u6240\u9009\u7B14\u8BB0\u6CBF\u7740\u94FE\u63A5\u6269\u6563\uFF0C\u80FD\u770B\u51FA\u5B83\u7ECF\u8FC7\u51E0\u8DF3\u3001\u80FD\u4F20\u5230\u591A\u8FDC\u3002"],"guide.mind":["\uB178\uD2B8 \uD558\uB098\uC758 \uC774\uC6C3\uC744 \uB450 \uD649\uAE4C\uC9C0 \uC81C\uC790\uB9AC\uC5D0 \uD3BC\uCE69\uB2C8\uB2E4. \uC6B0\uC8FC\uAC00 \uADF8 \uB178\uD2B8\uB97C \uC911\uC2EC\uC73C\uB85C \uB2E4\uC2DC \uBC30\uC5F4\uB429\uB2C8\uB2E4.","One note and its neighbourhood, two hops out, laid out in place \u2014 the cosmos rearranges itself around it.","\u30CE\u30FC\u30C8\u4E00\u3064\u306E\u96A3\u4EBA\u3092\u4E8C\u30DB\u30C3\u30D7\u307E\u3067\u305D\u306E\u5834\u306B\u5E83\u3052\u307E\u3059\u3002\u5B87\u5B99\u304C\u305D\u306E\u30CE\u30FC\u30C8\u3092\u4E2D\u5FC3\u306B\u4E26\u3073\u76F4\u3057\u307E\u3059\u3002","\u628A\u4E00\u7BC7\u7B14\u8BB0\u7684\u90BB\u5C45\u5C55\u5F00\u4E24\u8DF3\uFF0C\u5C31\u5730\u94FA\u5F00\u2014\u2014\u661F\u56FE\u4F1A\u56F4\u7ED5\u5B83\u91CD\u65B0\u6392\u5217\u3002"],"guide.gen":["\uBCFC\uD2B8\uB97C \uBB34(\u7121)\uAE4C\uC9C0 \uB418\uAC10\uC558\uB2E4\uAC00 \uC624\uB298\uAE4C\uC9C0 \uB2E4\uC2DC \uB9CC\uB4ED\uB2C8\uB2E4. \uC644\uC131\uB41C \uADF8\uB798\uD504\uC758 \uC560\uB2C8\uBA54\uC774\uC158\uC774 \uC544\uB2C8\uB77C \uB178\uD2B8\uAC00 \uC2E4\uC81C\uB85C \uC4F0\uC778 \uC21C\uC11C\uC774\uACE0, \uB208\uAE08\uC744 \uC9C1\uC811 \uB04C \uC218 \uC788\uC2B5\uB2C8\uB2E4.","Rewinds the vault to nothing and builds it forward to today. Not an animation of the finished graph \u2014 the order the notes were actually written, with a scrubber on it.","\u30DC\u30EB\u30C8\u3092\u7121\u307E\u3067\u5DFB\u304D\u623B\u3057\u3001\u4ECA\u65E5\u307E\u3067\u4F5C\u308A\u76F4\u3057\u307E\u3059\u3002\u5B8C\u6210\u3057\u305F\u30B0\u30E9\u30D5\u306E\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3\u3067\u306F\u306A\u304F\u3001\u30CE\u30FC\u30C8\u304C\u5B9F\u969B\u306B\u66F8\u304B\u308C\u305F\u9806\u5E8F\u3067\u3001\u76EE\u76DB\u308A\u3092\u81EA\u5206\u3067\u52D5\u304B\u305B\u307E\u3059\u3002","\u628A\u4ED3\u5E93\u5012\u56DE\u865A\u65E0\uFF0C\u518D\u4E00\u8DEF\u5EFA\u5230\u4ECA\u5929\u3002\u8FD9\u4E0D\u662F\u6210\u54C1\u56FE\u7684\u52A8\u753B\uFF0C\u800C\u662F\u7B14\u8BB0\u771F\u6B63\u88AB\u5199\u4E0B\u7684\u987A\u5E8F\uFF0C\u5E76\u4E14\u53EF\u4EE5\u624B\u52A8\u62D6\u52A8\u8FDB\u5EA6\u3002"],"guide.poster":["HUD \uC5C6\uB294 \uACE0\uD574\uC0C1\uB3C4 PNG \uD55C \uC7A5. \uD654\uBA74\uC758 \uBCF5\uC81C\uAC00 \uC544\uB2C8\uB77C \uD654\uBA74\uBCF4\uB2E4 \uD06C\uAC8C \uADF8\uB824\uC9D1\uB2C8\uB2E4.","One high-resolution PNG of the cosmos with no HUD on it \u2014 drawn larger than the screen, not copied from it.","HUD \u306E\u306A\u3044\u9AD8\u89E3\u50CF\u5EA6 PNG \u3092\u4E00\u679A\u3002\u753B\u9762\u306E\u8907\u88FD\u3067\u306F\u306A\u304F\u3001\u753B\u9762\u3088\u308A\u5927\u304D\u304F\u63CF\u304B\u308C\u307E\u3059\u3002","\u4E00\u5F20\u4E0D\u542B HUD \u7684\u9AD8\u5206\u8FA8\u7387 PNG\u2014\u2014\u6BD4\u5C4F\u5E55\u66F4\u5927\uFF0C\u800C\u4E0D\u662F\u5C4F\u5E55\u7684\u590D\u5236\u3002"],"guide.sound":["\uB178\uD2B8\uB9C8\uB2E4 \uC790\uAE30 \uC74C\uB192\uC774\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uBB3C\uC5B4\uBCF4\uAE30 \uC804\uC5D0\uB294 \uC6B8\uB9AC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.","Every note has a pitch of its own. Silent until you ask for it.","\u30CE\u30FC\u30C8\u306B\u306F\u305D\u308C\u305E\u308C\u306E\u97F3\u9AD8\u304C\u3042\u308A\u307E\u3059\u3002\u6C42\u3081\u308B\u307E\u3067\u306F\u9CF4\u308A\u307E\u305B\u3093\u3002","\u6BCF\u7BC7\u7B14\u8BB0\u90FD\u6709\u81EA\u5DF1\u7684\u97F3\u9AD8\u3002\u4F60\u4E0D\u5F00\u53E3\uFF0C\u5B83\u5C31\u4E0D\u54CD\u3002"],"guide.hud":["\uD328\uB110\uC744 \uC804\uBD80 \uAC10\uCDA5\uB2C8\uB2E4. \uC6B0\uC8FC\uB294 \uB4A4\uC5D0\uC11C \uADF8\uB300\uB85C \uB3D5\uB2C8\uB2E4.","Hides every panel. The cosmos keeps turning behind it.","\u30D1\u30CD\u30EB\u3092\u3059\u3079\u3066\u96A0\u3057\u307E\u3059\u3002\u5B87\u5B99\u306F\u305D\u306E\u307E\u307E\u56DE\u308A\u7D9A\u3051\u307E\u3059\u3002","\u9690\u85CF\u5168\u90E8\u9762\u677F\u3002\u661F\u56FE\u7167\u65E7\u8FD0\u8F6C\u3002"],"guide.help":["\uC774 \uC548\uB0B4\uC785\uB2C8\uB2E4. \uC67C\uCABD \uB808\uC77C ? \uB97C \uB20C\uB7EC \uC5EC\uB294 SHORTCUTS \uC81C\uBAA9\uC904\uC758 [ ? ] \uB3C4 \uAC19\uC740 \uAC83\uC744 \uC5FD\uB2C8\uB2E4.","This card. So does the [ ? ] in the title bar of SHORTCUTS, which the ? on the left rail opens.","\u3053\u306E\u6848\u5185\u3067\u3059\u3002\u5DE6\u306E\u30EC\u30FC\u30EB\u306E ? \u3067\u958B\u304F SHORTCUTS \u306E\u898B\u51FA\u3057\u306B\u3042\u308B [ ? ] \u3082\u540C\u3058\u3082\u306E\u3092\u958B\u304D\u307E\u3059\u3002","\u5C31\u662F\u8FD9\u5F20\u5361\u7247\u3002\u5DE6\u4FA7\u7AD6\u680F ? \u6253\u5F00\u7684 SHORTCUTS \u6807\u9898\u680F\u91CC\u7684 [ ? ] \u6253\u5F00\u7684\u4E5F\u662F\u5B83\u3002"],"guide.foot":["\uC870\uC808\uAE30\uB294 \uC67C\uCABD \uB808\uC77C\uC758 \u2699 \uC11C\uB78D \uC548\uC5D0 \uC788\uACE0, \uAC80\uC0C9 \uC0C1\uC790\uC5D0\uC11C \uC774\uB984\uC73C\uB85C \uBC14\uB85C \uBD80\uB97C \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4. \xB7 ","Every control lives in the \u2699 drawer on the left rail, and the search box will call one up by name. \xB7 ","\u3064\u307E\u307F\u306F\u5DE6\u306E\u30EC\u30FC\u30EB\u306E \u2699 \u306E\u5F15\u304D\u51FA\u3057\u306E\u4E2D\u306B\u3042\u308A\u3001\u691C\u7D22\u30DC\u30C3\u30AF\u30B9\u304B\u3089\u540D\u524D\u3067\u547C\u3073\u51FA\u3059\u3053\u3068\u3082\u3067\u304D\u307E\u3059\u3002 \xB7 ","\u6240\u6709\u63A7\u4EF6\u90FD\u5728\u5DE6\u4FA7\u7AD6\u680F \u2699 \u7684\u62BD\u5C49\u91CC\uFF0C\u4E5F\u53EF\u4EE5\u5728\u641C\u7D22\u6846\u4E2D\u6309\u540D\u79F0\u76F4\u63A5\u8C03\u51FA\u3002 \xB7 "],"kd.spd":["\uADA4\uB3C4 \uC2DC\uACC4\uC758 \uC18D\uB3C4. 0\uC774\uBA74 \uD558\uB298 \uC804\uCCB4\uAC00 \uBA48\uCDA5\uB2C8\uB2E4 \u2014 \uD61C\uC131\uB3C4, \uBCC4\uC758 \uD45C\uBA74\uB3C4.","The orbital clock. At zero the whole sky stops, the comet and the star's own face with it.","\u8ECC\u9053\u6642\u8A08\u306E\u901F\u3055\u30020 \u3067\u7A7A\u5168\u4F53\u304C\u6B62\u307E\u308A\u307E\u3059 \u2014 \u5F57\u661F\u3082\u661F\u306E\u8868\u9762\u3082\u3002","\u8F68\u9053\u65F6\u949F\u7684\u5FEB\u6162\u3002\u5F52\u96F6\u65F6\u6574\u7247\u5929\u7A7A\u9759\u6B62\u2014\u2014\u5F57\u661F\u4E0E\u6052\u661F\u8868\u9762\u4E5F\u4E00\u6837\u3002"],"kd.bri":["\uBAA8\uB4E0 \uCC9C\uCCB4\uC758 \uD6C4\uAD11\uC744 \uD55C\uAEBC\uBC88\uC5D0 \uC62C\uB9BD\uB2C8\uB2E4. \uC885\uB958\uBCC4 \uBC30\uBD84\uC740 BODIES \uCABD\uC5D0 \uC788\uC2B5\uB2C8\uB2E4.","Raises every body's halo at once. The balance between the kinds is under BODIES.","\u3059\u3079\u3066\u306E\u5929\u4F53\u306E\u5149\u8F2A\u3092\u4E00\u5EA6\u306B\u4E0A\u3052\u307E\u3059\u3002\u7A2E\u985E\u3054\u3068\u306E\u914D\u5206\u306F BODIES \u306B\u3042\u308A\u307E\u3059\u3002","\u4E00\u6B21\u62AC\u5347\u6240\u6709\u5929\u4F53\u7684\u5149\u6655\u3002\u5404\u7C7B\u4E4B\u95F4\u7684\u914D\u6BD4\u5728 BODIES \u91CC\u3002"],"kd.lnk":["\uB9C1\uD06C\uAC00 \uB0B4\uB294 \uBE5B\uC758 \uC591. \uAD75\uAE30\uB294 LINE WIDTH\uAC00 \uB530\uB85C \uB9E1\uC2B5\uB2C8\uB2E4.","How much light a link gives off. How thick it is drawn is LINE WIDTH's job.","\u30EA\u30F3\u30AF\u304C\u653E\u3064\u5149\u306E\u91CF\u3002\u592A\u3055\u306F LINE WIDTH \u304C\u5225\u306B\u53D7\u3051\u6301\u3061\u307E\u3059\u3002","\u94FE\u63A5\u53D1\u51FA\u7684\u5149\u91CF\u3002\u7C97\u7EC6\u7531 LINE WIDTH \u5355\u72EC\u8D1F\u8D23\u3002"],"kd.gap":["\uD56D\uC131\uACC4 \uC0AC\uC774\uC758 \uAC04\uACA9. \uBCFC\uD2B8\uAC00 \uB113\uC5B4\uC9C8 \uBFD0, \uBB34\uC5C7\uC774 \uC5B4\uB514\uC5D0 \uC788\uB294\uC9C0\uB294 \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4.","The room between systems. The vault opens out; what sits where does not change.","\u6052\u661F\u7CFB\u306E\u3042\u3044\u3060\u306E\u9593\u9694\u3002\u30DC\u30EB\u30C8\u304C\u5E83\u304C\u308B\u3060\u3051\u3067\u3001\u4F55\u304C\u3069\u3053\u306B\u3042\u308B\u304B\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002","\u5404\u661F\u7CFB\u4E4B\u95F4\u7684\u95F4\u8DDD\u3002\u4ED3\u5E93\u53EA\u662F\u53D8\u5BBD\uFF0C\u4EC0\u4E48\u5728\u54EA\u91CC\u5E76\u4E0D\u6539\u53D8\u3002"],"kd.maxNodes":["\uADF8\uB9B4 \uB178\uD2B8 \uC218\uC758 \uCC9C\uC7A5. \uAEBC\uC9C4 \uCC44\uB85C \uB098\uAC11\uB2C8\uB2E4 \u2014 \uBCFC\uD2B8 \uC808\uBC18\uC744 \uC870\uC6A9\uD788 \uBC84\uB9AC\uB290\uB2C8 \uCCAB 1\uBD84\uC774 \uB290\uB9B0 \uD3B8\uC774 \uB0AB\uC2B5\uB2C8\uB2E4.","A ceiling on how many notes are drawn. Ships off: a slow first minute beats silently dropping half a vault.","\u63CF\u304F\u30CE\u30FC\u30C8\u6570\u306E\u4E0A\u9650\u3002\u65E2\u5B9A\u306F\u30AA\u30D5 \u2014 \u30DC\u30EB\u30C8\u306E\u534A\u5206\u3092\u9ED9\u3063\u3066\u6368\u3066\u308B\u3088\u308A\u3001\u6700\u521D\u306E\u4E00\u5206\u304C\u9045\u3044\u307B\u3046\u304C\u307E\u3057\u3067\u3059\u3002","\u7ED8\u5236\u7B14\u8BB0\u6570\u91CF\u7684\u4E0A\u9650\u3002\u9ED8\u8BA4\u5173\u95ED\uFF1A\u5B81\u53EF\u7B2C\u4E00\u5206\u949F\u6162\uFF0C\u4E5F\u4E0D\u8981\u6084\u6084\u4E22\u6389\u534A\u4E2A\u4ED3\u5E93\u3002"],"kd.arc":["\uB9C1\uD06C\uAC00 \uADA4\uB3C4\uBA74 \uC704\uB85C \uC5BC\uB9C8\uB098 \uC19F\uB294\uC9C0. 0\uC774\uBA74 \uD3C9\uBA74 \uC548\uC5D0 \uB215\uC2B5\uB2C8\uB2E4.","How high a link stands out of the plane the bodies orbit in. At zero it lies flat inside it.","\u30EA\u30F3\u30AF\u304C\u8ECC\u9053\u9762\u304B\u3089\u3069\u308C\u3060\u3051\u7ACB\u3061\u4E0A\u304C\u308B\u304B\u30020 \u3067\u305D\u306E\u9762\u306B\u5BDD\u307E\u3059\u3002","\u94FE\u63A5\u4ECE\u8F68\u9053\u5E73\u9762\u4E0A\u62F1\u8D77\u591A\u9AD8\u3002\u5F52\u96F6\u65F6\u5C31\u5E73\u8EBA\u5728\u9762\u5185\u3002"],"kd.ten":["\uB9C1\uD06C\uC5D0 \uACE1\uB960\uC774 \uC5BC\uB9C8\uB098 \uC788\uB294\uC9C0. 1\uC774\uBA74 \uD33D\uD33D\uD558\uACE0 0\uC774\uBA74 \uB298\uC5B4\uC9D1\uB2C8\uB2E4.","How much curve a link has at all. Taut at one, slack at zero.","\u30EA\u30F3\u30AF\u306B\u3069\u308C\u3060\u3051\u66F2\u7387\u304C\u3042\u308B\u304B\u30021 \u3067\u5F35\u308A\u30010 \u3067\u305F\u308B\u307F\u307E\u3059\u3002","\u94FE\u63A5\u7A76\u7ADF\u6709\u591A\u5C11\u5F27\u5EA6\u3002\u4E3A\u4E00\u5219\u7EF7\u7D27\uFF0C\u4E3A\u96F6\u5219\u677E\u5782\u3002"],"kd.bnd":["\uB9C1\uD06C\uC758 \uC591 \uB05D\uC744 \uAC01\uC790\uC758 \uD56D\uC131 \uCABD\uC73C\uB85C \uB2F9\uAE41\uB2C8\uB2E4. \uAC19\uC740 \uAE38\uC744 \uAC00\uB294 \uB9C1\uD06C\uB4E4\uC774 \uD55C \uAC00\uB2E5\uC73C\uB85C \uB54B\uC785\uB2C8\uB2E4.","Draws each end of a link toward its own star, so links going the same way braid into one strand.","\u30EA\u30F3\u30AF\u306E\u4E21\u7AEF\u3092\u305D\u308C\u305E\u308C\u306E\u6052\u661F\u3078\u5BC4\u305B\u307E\u3059\u3002\u540C\u3058\u9053\u3092\u884C\u304F\u30EA\u30F3\u30AF\u304C\u4E00\u672C\u306B\u7DE8\u307E\u308C\u307E\u3059\u3002","\u628A\u94FE\u63A5\u4E24\u7AEF\u5404\u81EA\u62C9\u5411\u81EA\u5DF1\u7684\u6052\u661F\uFF0C\u540C\u8DEF\u7684\u94FE\u63A5\u4FBF\u7F16\u6210\u4E00\u80A1\u3002"],"kd.lwd":["\uB9C1\uD06C\uC640 \uADA4\uB3C4 \uC790\uAD6D\uACFC \uD61C\uC131 \uAF2C\uB9AC\uC758 \uAD75\uAE30. \uD53D\uC140\uC774 \uB2E8\uC704\uC785\uB2C8\uB2E4.","How thick the links, the wakes and the comet's tails are drawn, counted in pixels.","\u30EA\u30F3\u30AF\u3068\u8ECC\u9053\u306E\u8DE1\u3068\u5F57\u661F\u306E\u5C3E\u306E\u592A\u3055\u3002\u5358\u4F4D\u306F\u30D4\u30AF\u30BB\u30EB\u3067\u3059\u3002","\u94FE\u63A5\u3001\u8F68\u8FF9\u4E0E\u5F57\u5C3E\u7684\u7C97\u7EC6\uFF0C\u4EE5\u50CF\u7D20\u4E3A\u5355\u4F4D\u3002"],"kd.spr":["\uD55C \uD56D\uC131\uACC4 \uC548\uC5D0\uC11C \uADA4\uB3C4\uAC00 \uC5BC\uB9C8\uB098 \uBC8C\uC5B4\uC9C0\uB294\uC9C0. \uACC4 \uC0AC\uC774\uC758 \uAC04\uACA9\uC740 ORBIT GAP\uC785\uB2C8\uB2E4.","How far apart the orbits inside one system sit. The room between systems is ORBIT GAP.","\u4E00\u3064\u306E\u6052\u661F\u7CFB\u306E\u4E2D\u3067\u8ECC\u9053\u304C\u3069\u308C\u3060\u3051\u958B\u304F\u304B\u3002\u7CFB\u306E\u3042\u3044\u3060\u306F ORBIT GAP \u3067\u3059\u3002","\u540C\u4E00\u661F\u7CFB\u5185\u5404\u6761\u8F68\u9053\u4E4B\u95F4\u7684\u758F\u5BC6\u3002\u661F\u7CFB\u4E4B\u95F4\u7684\u95F4\u8DDD\u662F ORBIT GAP\u3002"],"kd.sph":["\uB0A9\uC791\uD55C \uC6D0\uBC18\uC744 \uAD6C\uB85C \uC5FD\uB2C8\uB2E4. 1\uC774\uBA74 \uC6D0\uBC18, 0\uC774\uBA74 \uAECD\uC9C8.","Opens the flat disc into a sphere. A disc at one, a shell at zero.","\u5E73\u3089\u306A\u5186\u76E4\u3092\u7403\u3078\u958B\u304D\u307E\u3059\u30021 \u3067\u5186\u76E4\u30010 \u3067\u6BBB\u3002","\u628A\u6241\u5E73\u7684\u5706\u76D8\u5C55\u5F00\u6210\u7403\u3002\u4E3A\u4E00\u662F\u76D8\uFF0C\u4E3A\u96F6\u662F\u58F3\u3002"],"kd.str":["\uBC24\uD558\uB298\uC774 \uC5BC\uB9C8\uB098 \uC5B4\uB450\uC6B4\uAC00. \uC62C\uB9AC\uBA74 \uBC1D\uC740 \uBCC4\uBD80\uD130 \uD558\uB098\uC529 \uB298\uACE0, \uC740\uD558\uC218\uC640 \uC131\uC6B4\uC774 \uCC28\uB840\uB85C \uB5A0\uC624\uB985\uB2C8\uB2E4. OFF\uBA74 \uBCFC\uD2B8\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4.","How dark the sky is. Turn it up and the bright stars come first, then fainter ones between them, then the Milky Way and the gas. OFF is the vault alone.","\u591C\u7A7A\u306E\u6697\u3055\u3002\u4E0A\u3052\u308B\u3068\u660E\u308B\u3044\u661F\u304B\u3089\u4E00\u3064\u305A\u3064\u5897\u3048\u3001\u5929\u306E\u5DDD\u3068\u661F\u96F2\u304C\u9806\u306B\u6D6E\u304B\u3073\u307E\u3059\u3002OFF \u306A\u3089\u30DC\u30EB\u30C8\u3060\u3051\u304C\u6B8B\u308A\u307E\u3059\u3002","\u591C\u7A7A\u6709\u591A\u6697\u3002\u8C03\u9AD8\u540E\u4EAE\u661F\u5148\u51FA\u73B0\uFF0C\u6697\u661F\u5728\u5176\u95F4\u6E10\u6E10\u586B\u6EE1\uFF0C\u968F\u540E\u662F\u94F6\u6CB3\u548C\u661F\u4E91\u3002OFF \u65F6\u53EA\u5269\u4ED3\u5E93\u3002"],"kd.zod":["\uD56D\uC131\uACC4 \uD3C9\uBA74\uC5D0 \uAE54\uB9B0 \uBA3C\uC9C0\uAC00 \uC911\uC2EC \uBCC4\uBE5B\uC744 \uBC1B\uC544 \uB0B4\uB294 \uBE5B. \uBCFC\uD2B8\uAC00 \uC5B4\uB290 \uBA74\uC5D0 \uB193\uC600\uB294\uC9C0\uB97C \uB9D0\uD569\uB2C8\uB2E4.","The dust lying in the system's own plane, lit by the star in the middle of it \u2014 it says which plane the vault is laid out on.","\u6052\u661F\u7CFB\u306E\u9762\u306B\u6A2A\u305F\u308F\u308B\u5875\u304C\u3001\u4E2D\u5FC3\u306E\u661F\u306E\u5149\u3092\u53D7\u3051\u3066\u8FD4\u3059\u5149\u3002\u30DC\u30EB\u30C8\u304C\u3069\u306E\u9762\u306B\u7F6E\u304B\u308C\u3066\u3044\u308B\u304B\u3092\u793A\u3057\u307E\u3059\u3002","\u94FA\u5728\u661F\u7CFB\u5E73\u9762\u4E0A\u7684\u5C18\u57C3\uFF0C\u53D7\u4E2D\u5FC3\u661F\u5149\u7167\u4EAE\u2014\u2014\u5B83\u8BF4\u660E\u4ED3\u5E93\u94FA\u5728\u54EA\u4E00\u4E2A\u5E73\u9762\u4E0A\u3002"],"kd.szSun":["\uD5C8\uBE0C \uD56D\uC131\uC758 \uBC18\uC9C0\uB984. \uCF54\uB85C\uB098\uB3C4 \uC7A0\uAE08 \uC6D0\uBFD4\uB3C4 \uC774 \uAC12\uC744 \uB530\uB77C\uAC11\uB2C8\uB2E4.","The hub star's radius. The corona and the lock cone both follow it.","\u30CF\u30D6\u6052\u661F\u306E\u534A\u5F84\u3002\u30B3\u30ED\u30CA\u3082\u30ED\u30C3\u30AF\u5186\u9310\u3082\u3053\u308C\u306B\u5F93\u3044\u307E\u3059\u3002","\u67A2\u7EBD\u6052\u661F\u7684\u534A\u5F84\u3002\u65E5\u5195\u4E0E\u9501\u5B9A\u9525\u90FD\u968F\u5B83\u800C\u53D8\u3002"],"kd.szSys":["\uD3F4\uB354 \uD56D\uC131\uC774 \uC5BC\uB9C8\uB098 \uD06C\uAC8C \uADF8\uB824\uC9C0\uB294\uC9C0.","How large the folder stars are drawn.","\u30D5\u30A9\u30EB\u30C0\u6052\u661F\u3092\u3069\u308C\u3060\u3051\u5927\u304D\u304F\u63CF\u304F\u304B\u3002","\u6587\u4EF6\u5939\u6052\u661F\u753B\u5F97\u591A\u5927\u3002"],"kd.szPl":["\uB178\uD2B8\uC758 \uD06C\uAE30. \uD06C\uAE30 \uC790\uCCB4\uB294 \uC778\uC6A9\uB41C \uD69F\uC218\uB97C \uB73B\uD558\uBBC0\uB85C, \uC774 \uB178\uBE0C\uB294 \uB73B\uC774 \uC544\uB2C8\uB77C \uBC30\uC728\uC744 \uC6C0\uC9C1\uC785\uB2C8\uB2E4.","How large the notes are. Size itself means how often a note is cited, so this moves the scale and not the meaning.","\u30CE\u30FC\u30C8\u306E\u5927\u304D\u3055\u3002\u5927\u304D\u3055\u81EA\u4F53\u306F\u5F15\u7528\u3055\u308C\u305F\u56DE\u6570\u3092\u610F\u5473\u3059\u308B\u306E\u3067\u3001\u3053\u308C\u306F\u610F\u5473\u3067\u306F\u306A\u304F\u500D\u7387\u3092\u52D5\u304B\u3057\u307E\u3059\u3002","\u7B14\u8BB0\u7684\u5927\u5C0F\u3002\u5927\u5C0F\u672C\u8EAB\u8868\u793A\u88AB\u5F15\u7528\u7684\u6B21\u6570\uFF0C\u6240\u4EE5\u8FD9\u4E2A\u65CB\u94AE\u6539\u53D8\u7684\u662F\u6BD4\u4F8B\u800C\u975E\u542B\u4E49\u3002"],"kd.szMn":["\uC778\uC6A9\uB41C \uCD9C\uCC98\uAC00 \uC5BC\uB9C8\uB098 \uD06C\uAC8C \uADF8\uB824\uC9C0\uB294\uC9C0.","How large the cited sources are drawn.","\u5F15\u7528\u3055\u308C\u305F\u51FA\u5178\u3092\u3069\u308C\u3060\u3051\u5927\u304D\u304F\u63CF\u304F\u304B\u3002","\u88AB\u5F15\u7528\u7684\u6765\u6E90\u753B\u5F97\u591A\u5927\u3002"],"kd.briSun":["\uD5C8\uBE0C\uC758 \uBC1D\uAE30 \u2014 \uADF8\uB9AC\uACE0 \uD5C8\uBE0C\uAC00 \uBE44\uCD94\uB294 \uBAA8\uB4E0 \uAC83\uC758 \uBC1D\uAE30. \uC774 \uBCC4\uC774 \uBCFC\uD2B8\uC758 \uAD11\uC6D0\uC774\uAE30 \uB54C\uBB38\uC785\uB2C8\uB2E4.","The hub's brightness, and therefore everything it lights: this star is the vault's light source.","\u30CF\u30D6\u306E\u660E\u308B\u3055 \u2014 \u305D\u3057\u3066\u30CF\u30D6\u304C\u7167\u3089\u3059\u3059\u3079\u3066\u306E\u660E\u308B\u3055\u3002\u3053\u306E\u661F\u304C\u30DC\u30EB\u30C8\u306E\u5149\u6E90\u3060\u304B\u3089\u3067\u3059\u3002","\u67A2\u7EBD\u7684\u4EAE\u5EA6\u2014\u2014\u4EE5\u53CA\u5B83\u6240\u7167\u4EAE\u7684\u4E00\u5207\u7684\u4EAE\u5EA6\uFF0C\u56E0\u4E3A\u8FD9\u9897\u661F\u5C31\u662F\u4ED3\u5E93\u7684\u5149\u6E90\u3002"],"kd.briSys":["\uD3F4\uB354 \uD56D\uC131\uC758 \uD6C4\uAD11.","The folder stars' halo.","\u30D5\u30A9\u30EB\u30C0\u6052\u661F\u306E\u5149\u8F2A\u3002","\u6587\u4EF6\u5939\u6052\u661F\u7684\u5149\u6655\u3002"],"kd.briPl":["\uB178\uD2B8\uC758 \uD6C4\uAD11.","The notes' halo.","\u30CE\u30FC\u30C8\u306E\u5149\u8F2A\u3002","\u7B14\u8BB0\u7684\u5149\u6655\u3002"],"kd.briMn":["\uC704\uC131\uC758 \uD6C4\uAD11.","The moons' halo.","\u885B\u661F\u306E\u5149\u8F2A\u3002","\u536B\u661F\u7684\u5149\u6655\u3002"],"kd.blm":["\uBC1D\uC740 \uAC83 \uC8FC\uC704\uB85C \uBC88\uC9C0\uB294 \uBE5B. \uBC88\uC9D0\uC774 \uC5C6\uB294 \uBC1D\uC740 \uC810\uC740 \uBC1D\uAC8C \uC77D\uD788\uC9C0 \uC54A\uACE0 \uADF8\uC800 \uD770 \uD53D\uC140\uC774 \uB429\uB2C8\uB2E4.","The spill around bright things. A bright point without spill does not read as bright \u2014 it reads as a pale pixel.","\u660E\u308B\u3044\u3082\u306E\u306E\u5468\u308A\u306B\u6EF2\u3080\u5149\u3002\u6EF2\u307F\u306E\u306A\u3044\u8F1D\u70B9\u306F\u660E\u308B\u304F\u306F\u8AAD\u3081\u305A\u3001\u305F\u3060\u306E\u767D\u3044\u753B\u7D20\u306B\u306A\u308A\u307E\u3059\u3002","\u660E\u4EAE\u4E4B\u7269\u5468\u56F4\u7684\u6EA2\u5149\u3002\u6CA1\u6709\u6EA2\u5149\u7684\u4EAE\u70B9\u8BFB\u4E0D\u51FA\u4EAE\u5EA6\uFF0C\u53EA\u662F\u4E00\u4E2A\u767D\u50CF\u7D20\u3002"],"kd.ray":["\uBCC4\uC5D0\uC11C \uBED7\uC5B4 \uB098\uC624\uB294 \uBE5B\uC904\uAE30. \uAC00\uAE4C\uC774 \uB2E4\uAC00\uAC00\uBA74 \uC2A4\uC2A4\uB85C \uBB3C\uB7EC\uB098\uACE0 \uC6D0\uBC18\uC774 \uB300\uC2E0 \uB9D0\uD569\uB2C8\uB2E4.","Shafts thrown out from the star. They stand back as you approach and let the disc speak for itself.","\u661F\u304B\u3089\u4F38\u3073\u308B\u5149\u6761\u3002\u8FD1\u3065\u304F\u3068\u81EA\u3089\u9000\u304D\u3001\u5186\u76E4\u81EA\u8EAB\u306B\u8A9E\u3089\u305B\u307E\u3059\u3002","\u4ECE\u6052\u661F\u5C04\u51FA\u7684\u5149\u67F1\u3002\u9760\u8FD1\u65F6\u5B83\u81EA\u884C\u9000\u573A\uFF0C\u8BA9\u661F\u76D8\u81EA\u5DF1\u8BF4\u8BDD\u3002"],"kd.glare":["\uBCC4\uC774 \uC810\uC774 \uB418\uC5C8\uC744 \uB54C \uB300\uC2E0 \uB098\uD0C0\uB098\uB294 \uC0B0\uB780 \uBB34\uB9AC. \uC808\uBC18\uC744 \uB118\uAE30\uBA74 \uACF5\uAE30\uAC00 \uC5BC\uC74C\uC774 \uB418\uACE0 \uBB34\uB9AC\uC5D0 \uAD6C\uC870\uAC00 \uC0DD\uAE41\uB2C8\uB2E4.","The scattering halo that takes over once the disc stops being a disc. Past halfway the air becomes ice and the halo gains structure.","\u661F\u304C\u70B9\u306B\u306A\u3063\u305F\u3068\u304D\u4EE3\u308F\u308A\u306B\u73FE\u308C\u308B\u6563\u4E71\u306E\u6688\u3002\u534A\u3070\u3092\u8D8A\u3048\u308B\u3068\u7A7A\u6C17\u306F\u6C37\u306B\u306A\u308A\u3001\u6688\u306B\u69CB\u9020\u304C\u751F\u307E\u308C\u307E\u3059\u3002","\u5F53\u661F\u76D8\u4E0D\u518D\u662F\u76D8\u65F6\u63A5\u7BA1\u753B\u9762\u7684\u6563\u5C04\u6655\u3002\u8FC7\u534A\u4E4B\u540E\u7A7A\u6C14\u5316\u4E3A\u51B0\uFF0C\u6655\u4FBF\u6709\u4E86\u7ED3\u6784\u3002"],"kd.flr":["\uB80C\uC988\uAC00 \uBE5B\uC5D0 \uD558\uB294 \uC77C: \uD654\uBA74 \uC911\uC2EC\uC744 \uC9C0\uB098\uB294 \uACE0\uC2A4\uD2B8, \uD5E4\uC77C\uB85C, \uAC00\uB85C \uC2A4\uD2B8\uB9AD, \uBC88\uC9D0\uC758 \uC0C9\uBD84\uC0B0, \uC55E \uC720\uB9AC\uC758 \uC5BC\uB8E9.","What the glass does with a source: ghosts through the centre of the frame, the halo, the horizontal streak, colour separating on the spill, and the smudges on the front element.","\u30EC\u30F3\u30BA\u304C\u5149\u306B\u3059\u308B\u3053\u3068\uFF1A\u753B\u9762\u4E2D\u5FC3\u3092\u901A\u308B\u30B4\u30FC\u30B9\u30C8\u3001\u30CF\u30ED\u30FC\u3001\u6A2A\u65B9\u5411\u306E\u30B9\u30C8\u30EA\u30FC\u30AF\u3001\u306B\u3058\u307F\u306E\u8272\u5206\u6563\u3001\u524D\u7389\u306E\u6C5A\u308C\u3002","\u955C\u5934\u5BF9\u5149\u505A\u7684\u4E8B\uFF1A\u7A7F\u8FC7\u753B\u9762\u4E2D\u5FC3\u7684\u9B3C\u5F71\u3001\u5149\u6655\u3001\u6A2A\u5411\u62C9\u4E1D\u3001\u6EA2\u5149\u7684\u8272\u6563\u3001\u524D\u955C\u7247\u7684\u6C61\u8FF9\u3002"],"kd.vei":["\uD654\uBA74 \uC804\uCCB4\uC5D0 \uC587\uAC8C \uAE54\uB9AC\uB294 \uB300\uAE30.","A thin air laid over the whole frame.","\u753B\u9762\u5168\u4F53\u306B\u8584\u304F\u6577\u304B\u308C\u308B\u5927\u6C17\u3002","\u94FA\u5728\u6574\u5E45\u753B\u9762\u4E0A\u7684\u4E00\u5C42\u8584\u8584\u5927\u6C14\u3002"],"kd.cur":["\uBC1D\uC740 \uCABD\uC744 \uB20C\uB7EC \uC8FC\uB294 \uC5B4\uAE68. \uC13C\uC11C\uC5D0\uB294 \uC788\uACE0 8\uBE44\uD2B8\uC5D0\uB294 \uC5C6\uB294 \uAC83\uC785\uB2C8\uB2E4.","The shoulder that holds the highlights back \u2014 the thing a sensor has and eight bits do not.","\u660E\u90E8\u3092\u6291\u3048\u308B\u80A9\u306E\u7279\u6027\u3002\u30BB\u30F3\u30B5\u30FC\u306B\u306F\u3042\u308A\u30018\u30D3\u30C3\u30C8\u306B\u306F\u306A\u3044\u3082\u306E\u3067\u3059\u3002","\u538B\u4F4F\u9AD8\u5149\u7684\u90A3\u9053\u80A9\u90E8\u2014\u2014\u4F20\u611F\u5668\u6709\u800C\u516B\u4F4D\u6CA1\u6709\u7684\u4E1C\u897F\u3002"],"kd.sVol":["\uC804\uCCB4 \uC74C\uB7C9.","The level of everything.","\u5168\u4F53\u306E\u97F3\u91CF\u3002","\u5168\u90E8\u58F0\u97F3\u7684\u97F3\u91CF\u3002"],"kd.sScale":["\uB178\uD2B8\uAC00 \uACE0\uB97C \uC218 \uC788\uB294 \uC5F4 \uAC1C\uC758 \uC74C. \uADF8\uC911 \uC5B4\uB290 \uC74C\uC774 \uB418\uB294\uC9C0\uB294 \uB178\uD2B8 \uC790\uC2E0\uC774 \uC815\uD569\uB2C8\uB2E4.","The ten notes a note may land on. Which one it lands on is the note's own business.","\u30CE\u30FC\u30C8\u304C\u9078\u3079\u308B\u5341\u306E\u97F3\u3002\u305D\u306E\u3069\u308C\u306B\u306A\u308B\u304B\u306F\u30CE\u30FC\u30C8\u81EA\u8EAB\u304C\u6C7A\u3081\u307E\u3059\u3002","\u4E00\u7BC7\u7B14\u8BB0\u53EF\u4EE5\u843D\u5728\u7684\u5341\u4E2A\u97F3\u3002\u843D\u5728\u54EA\u4E00\u4E2A\u7531\u7B14\u8BB0\u81EA\u5DF1\u51B3\u5B9A\u3002"],"kd.sDrone":["\uC544\uBB34 \uC77C\uB3C4 \uC77C\uC5B4\uB098\uC9C0 \uC54A\uC744 \uB54C \uAE54\uB824 \uC788\uB294 \uC800\uC74C. \uAEBC\uC9C4 \uCC44\uB85C \uC2DC\uC791\uD569\uB2C8\uB2E4.","The low hum under everything when nothing is happening. It starts off.","\u4F55\u3082\u8D77\u304D\u3066\u3044\u306A\u3044\u3068\u304D\u306B\u4E0B\u306B\u6D41\u308C\u308B\u4F4E\u3044\u97F3\u3002\u65E2\u5B9A\u3067\u306F\u30AA\u30D5\u3067\u3059\u3002","\u4EC0\u4E48\u90FD\u6CA1\u53D1\u751F\u65F6\u57AB\u5728\u5E95\u4E0B\u7684\u4F4E\u9E23\u3002\u9ED8\u8BA4\u5173\u95ED\u3002"],"kd.sRip":["\uD30C\uBB38\uC774 \uB178\uD2B8\uC5D0 \uB2FF\uB294 \uC21C\uAC04 \uADF8 \uB178\uD2B8\uAC00 \uB0B4\uB294 \uC18C\uB9AC\uC758 \uD06C\uAE30.","How loud a note sounds at the moment the wave reaches it.","\u6CE2\u7D0B\u304C\u30CE\u30FC\u30C8\u306B\u5C4A\u3044\u305F\u77AC\u9593\u3001\u305D\u306E\u30CE\u30FC\u30C8\u304C\u9CF4\u308B\u5927\u304D\u3055\u3002","\u6D9F\u6F2A\u62B5\u8FBE\u4E00\u7BC7\u7B14\u8BB0\u65F6\uFF0C\u5B83\u54CD\u8D77\u7684\u97F3\u91CF\u3002"]},pe=null;try{let n=_.get("orrery2.lang");ie.indexOf(n)>=0&&(pe=n)}catch(n){}if(!pe){let n=(navigator.language||"").toLowerCase();pe=/^ko/.test(n)?"ko":/^ja/.test(n)?"ja":/^zh/.test(n)?"zh":"en"}function N(n,a){let l=me[n],c=l?l[ie.indexOf(pe)]||l[0]:n;return a&&(c=c.replace(/\{(\w+)\}/g,(u,m)=>m in a?a[m]:u)),c}function Oe(){document.documentElement.lang=pe,r.querySelectorAll("[data-i18n]").forEach(n=>{n.innerHTML=N(n.dataset.i18n)}),r.querySelectorAll("[data-i18n-title]").forEach(n=>{n.title=N(n.dataset.i18nTitle)}),r.querySelectorAll("[data-i18n-ph]").forEach(n=>{n.placeholder=N(n.dataset.i18nPh)}),r.querySelectorAll(".langsel u").forEach(n=>n.classList.toggle("on",n.dataset.l===pe)),nc()}function Xe(n){if(!(ie.indexOf(n)<0||n===pe)){pe=n;try{_.set("orrery2.lang",n)}catch(a){}Oe(),_2()}}r.querySelectorAll(".langsel u").forEach(n=>{n.onclick=()=>Xe(n.dataset.l)}),Oe();function Ge(n){let a=String(n).trim().slice(-1).charCodeAt(0);if(!(a>=44032&&a<=55203))return"\uB85C";let l=(a-44032)%28;return l===0||l===8?"\uB85C":"\uC73C\uB85C"}function Je(n){return pe==="ko"?"\u25CE "+n+Ge(n)+" \uC774\uB3D9":N("go.travel",{n})}let Ke=!1;function wt(n){if(Ke=!!n,!Ke)return;let a=p("boot");a.classList.add("gone"),a.style.display="none",["b-load","hint","b-clear"].forEach(l=>{p(l).style.display="none"})}let nt={open:null,hover:null,icon:null,widgets:null};function ne(n){nt.open=n&&typeof n.open=="function"?n.open:null,nt.hover=n&&typeof n.hover=="function"?n.hover:null,nt.icon=n&&typeof n.icon=="function"?n.icon:null,nt.widgets=n&&n.widgets&&typeof n.widgets.get=="function"&&typeof n.widgets.set=="function"?n.widgets:null,nh.size&&(ca(),ir()),Nt(),nn()}function nn(){nt.icon&&r.querySelectorAll("#dock u[data-icon]").forEach(n=>{if(n.classList.contains("ico"))return;let a=n.textContent;n.textContent="";let l=!1;try{l=!!nt.icon(n,String(n.dataset.icon).split(/\s+/))}catch(c){console.error("vault-orrery: host icon",c),l=!1}l&&n.querySelector("svg")?n.classList.add("ico"):n.textContent=a})}function _t(){return!!nt.open}function Nt(){let n=_t();["i-open","mm-open","k-open","introopen"].forEach(a=>{let l=p(a);l&&(l.style.display=n?"":"none")})}function ft(n){let a=Ae&&Ae[n];return a?a.fp||a.p:""}function St(n,a){if(!_t())return!1;if(n<0||n>=G)return ae(N("open.none")),!1;let l=!!(a&&(a.ctrlKey||a.metaKey));try{nt.open(ft(n),{newLeaf:l,newWindow:l&&!!(a&&a.shiftKey)})}catch(c){return console.error("vault-orrery: host could not open note",c),ae(N("open.fail")),!1}return!0}let Mt=null;function Qt(){Mt={exact:new Map,lower:new Map};for(let n=0;n<G;n++){let a=Ae[n];[a.fp,a.p].forEach(l=>{if(!l)return;Mt.exact.has(l)||Mt.exact.set(l,n);let c=l.toLowerCase();Mt.lower.has(c)||Mt.lower.set(c,n)})}}function On(n){if(!n||!G)return-1;Mt||Qt();let a=String(n).replace(/\\/g,"/").replace(/^\.?\//,"");if(Mt.exact.has(a))return Mt.exact.get(a);let l=a.toLowerCase();if(Mt.lower.has(l))return Mt.lower.get(l);let c=a.indexOf("/");if(c>0){let u=a.slice(c+1).toLowerCase();if(Mt.lower.has(u))return Mt.lower.get(u)}return-1}function bi(n,a){let l=On(n);return l<0?!1:(a&&a.select===!0?Bn(l):ht?te.has.has(l)?Bn(l):mo(l):a&&a.fly===!0?BM(l):Nd(l,!0),!0)}let ci="",qt=-1;function di(n){let a=qt;ci=n?String(n).replace(/\\/g,"/"):"",qt=ci?On(ci):-1,x.on&&qt>=0&&qt<G&&qt!==a&&(Q.follow=-1,Q.tgtD.set(le[qt*3],le[qt*3+1],le[qt*3+2]))}if(typeof w=="undefined")throw r.querySelector("#boot").innerHTML='<h1>VAULT ORRERY</h1><h2>MISSING DEPENDENCY</h2><div id="bpick" class="ok" style="max-width:560px;line-height:1.9">'+N("vendor.missing")+"</div>",new Error("three.js not found at vendor/three.min.js");let Z={meta:{vault:"",files:0,edges:0,wiki:0,raw:0,broken:0,years:[]},cats:[],nodes:[],edges:[]},U=Z,ze=p("blog");function Ne(n,a){let l=N(n),c="\u2026".repeat(Math.max(2,30-Array.from(l).length));return"<b>\u203A</b> "+l+" "+c+" <em>"+a+"</em>"}let rt=[Ne("boot.l1","OK"),Ne("boot.l2","OK"),Ne("boot.l3","OK"),Ne("boot.l4","READY"),Ne("boot.l5",N("boot.wait"))],at=0,Xt=setInterval(()=>{if(at>=rt.length){clearInterval(Xt);return}ze.innerHTML+=rt[at++]+"<br>"},190),Dt=3,ee=1e4,Ve=2.5,Ye=1.5,st=.95,Pe=1700,mt=320,Kt=1,wn=2.4,hi=[{n:"PENTATONIC",s:[0,2,4,7,9,12,14,16,19,21]},{n:"MINOR",s:[0,2,3,5,7,8,10,12,14,15]},{n:"LYDIAN",s:[0,2,4,6,7,9,11,12,14,16]},{n:"WHOLE TONE",s:[0,2,4,6,8,10,12,14,16,18]},{n:"OPEN FIFTHS",s:[0,7,12,19,24,26,31,36,38,43]}],gt=n=>n.toFixed(2)+"\xD7",an=(n,a)=>n<.02?"OFF":a,$t=[{k:"spd",g:"cosmos",label:"ORBIT SPEED",min:0,max:400,sc:100,def:.1,pin:1,fmt:gt},{k:"bri",g:"cosmos",label:"NODE GLOW",min:10,max:260,sc:100,def:1.11,pin:1,fmt:gt},{k:"lnk",g:"cosmos",label:"LINK GLOW",min:0,max:Dt*100,sc:100,def:.3,pin:1,fmt:n=>an(n,gt(n))},{k:"gap",g:"cosmos",label:"ORBIT GAP",min:50,max:1200,sc:100,def:5,pin:1,fmt:gt},{k:"maxNodes",g:"cosmos",label:"MAX NODES",min:500,max:ee+500,step:500,sc:1,def:0,pin:1,i18n:"cap.label",get:()=>z.maxNodes>0?z.maxNodes:ee+500,set:n=>{z.maxNodes=n>ee?0:n},fmt:()=>z.maxNodes>0?String(z.maxNodes):N("cap.off")},{k:"arc",g:"cosmos",label:"ARC HEIGHT",min:0,max:Ve*100,sc:100,def:.6,fmt:n=>n<.02?"FLAT":gt(n)},{k:"ten",g:"cosmos",label:"LINK TENSION",min:0,max:100,sc:100,def:.7,fmt:n=>n.toFixed(2)},{k:"bnd",g:"cosmos",label:"LINK ROUTING",min:0,max:100,sc:100,def:.75,fmt:n=>an(n,n.toFixed(2))},{k:"lwd",g:"cosmos",label:"LINE WIDTH",min:15,max:400,sc:100,def:.6,fmt:n=>n.toFixed(1)+" px"},{k:"spr",g:"cosmos",label:"ORBIT SPREAD",min:30,max:800,sc:100,def:3.2,fmt:gt},{k:"sph",g:"cosmos",label:"ORBIT SHELL",min:0,max:100,sc:100,def:1,fmt:n=>n<.005?"DISC":n>.995?"SPHERE":n.toFixed(2)},{k:"szSun",g:"bodies",label:"SUN SIZE",min:30,max:300,sc:100,def:1.72,fmt:gt,apply:Ia},{k:"szSys",g:"bodies",label:"SYSTEM SIZE",min:30,max:400,sc:100,def:.98,fmt:gt,apply:Ia},{k:"szPl",g:"bodies",label:"PLANET SIZE",min:30,max:300,sc:100,def:.96,fmt:gt,apply:Ia},{k:"szMn",g:"bodies",label:"MOON SIZE",min:30,max:300,sc:100,def:.57,fmt:gt,apply:Ia},{k:"briSun",g:"bodies",label:"SUN GLOW",min:15,max:300,sc:100,def:.15,fmt:gt},{k:"briSys",g:"bodies",label:"SYSTEM GLOW",min:0,max:300,sc:100,def:.3,fmt:n=>an(n,gt(n))},{k:"briPl",g:"bodies",label:"PLANET GLOW",min:0,max:800,sc:100,def:.4,fmt:n=>an(n,gt(n))},{k:"briMn",g:"bodies",label:"MOON GLOW",min:0,max:800,sc:100,def:5.08,fmt:n=>an(n,gt(n))},{k:"str",g:"cosmos",label:"STARFIELD",min:0,max:200,sc:100,def:.6,pin:1,fmt:n=>an(n,gt(n)),apply:Uf},{k:"zod",g:"cosmos",label:"ZODIACAL LIGHT",min:0,max:300,sc:100,def:2,fmt:n=>an(n,gt(n))},{k:"blm",g:"light",label:"BLOOM",min:0,max:Ye*100,sc:100,def:.55,fmt:n=>an(n,gt(n))},{k:"ray",g:"light",label:"SUN RAYS",min:0,max:150,sc:100,def:.53,fmt:n=>an(n,gt(n))},{k:"glare",g:"light",label:"SUN HALO",min:0,max:300,sc:100,def:.5,fmt:n=>an(n,gt(n))},{k:"flr",g:"light",label:"LENS FLARE",min:0,max:200,sc:100,def:.55,fmt:n=>an(n,gt(n))},{k:"vei",g:"light",label:"SKY VEIL",min:0,max:120,sc:100,def:0,fmt:n=>an(n,gt(n)),apply:Uu},{k:"cur",g:"light",label:"FILM CURVE",min:0,max:100,sc:100,def:.38,fmt:n=>an(n,gt(n))},{k:"sVol",g:"sound",label:"MASTER",min:0,max:150,sc:100,def:.55,fmt:n=>an(n,Math.round(n*100)+"%"),apply:mf},{k:"sScale",g:"sound",label:"SCALE",min:0,max:hi.length-1,sc:1,def:0,fmt:n=>hi[R(n|0,0,hi.length-1)].n},{k:"sDrone",g:"sound",label:"AMBIENT",min:0,max:200,sc:100,def:.35,fmt:n=>an(n,gt(n)),apply:mf},{k:"sRip",g:"sound",label:"RIPPLE",min:0,max:150,sc:100,def:.5,fmt:n=>an(n,gt(n))}],ls=["blm","ray","flr","glare","cur","zod","str","vei"],Sl={cinematic:null,balanced:{blm:.3,ray:.25,flr:.2,glare:.25,zod:1},fast:{blm:0,ray:0,flr:0,glare:0,cur:0,zod:0,str:0,vei:0}};function cs(n,a){let l=Sl[n];return l&&l[a]!==void 0?l[a]:ki[a].def}function Pr(){for(let n in Sl)if(ls.every(a=>Math.abs(z[a]-cs(n,a))<.006))return n;return""}function El(n,a){let l=new Set;ls.forEach(c=>{z[c]=cs(n,c)}),ls.forEach(c=>{let u=ki[c].apply;if(!(!u||l.has(u))){l.add(u);try{u()}catch(m){console.error("vault-orrery: quality "+c,m)}}}),ir(),de(),a||ae(N("q."+n))}let ki={};$t.forEach(n=>{ki[n.k]=n});let Uo=[["cosmos","grp.cosmos"],["bodies","grp.bodies"],["light","grp.light"],["sound","grp.sound"],["widgets","grp.widgets"]],zo=$t.filter(n=>n.pin).map(n=>n.k),Qr={mmHop:!1,snd:!1,coreNote:"",grid:!1,tab:"cosmos",deckAt:null,litV1:1,adv:!1,legFold:!1,keysFold:!1,pin:zo,dock:[],card:null,cardShape:"9:16",legOff:[],legSort:"n"};$t.forEach(n=>{Qr[n.k]=n.def});let ds={spl:.26,len:.3,grn:.14,aex:.5,sTune:0,sRoom:7.5,sEcho:.36,sEchoT:.62,grv:1.5,trl:1,tlt:0,det:1,frs:14};Object.assign(Qr,ds);let ui={};try{ui=JSON.parse(_.get("orrery2.set")||"{}")||{}}catch(n){}let z=Object.assign({},Qr,{pin:zo.slice()},ui,ds);$t.forEach(n=>{if(n.get)return;let a=+z[n.k];z[n.k]=Number.isFinite(a)?R(a,n.min/n.sc,n.max/n.sc):n.def}),z.maxNodes=Number.isFinite(+z.maxNodes)?R(+z.maxNodes,0,ee):Qr.maxNodes,!ui.litV1&&!(+ui.blm||+ui.cur||+ui.spl||+ui.len||+ui.grn)&&["blm","cur"].forEach(n=>{z[n]=ki[n].def}),z.litV1=1,!ui.skyV2&&"str"in ui&&+ui.str==0&&(z.str=ki.str.def),z.skyV2=1,[["lnk",.42],["str",1.2],["lnk",.2],["gap",2.81],["str",.4],["zod",1],["sDrone",0],["briSys",.59],["vei",.2],["bnd",.62]].forEach(([n,a])=>{n in ui&&Math.abs(+ui[n]-a)<.005&&(z[n]=ki[n].def)}),typeof z.coreNote!="string"&&(z.coreNote=""),z.sBox=!!z.sBox,(!z.railAt||!Number.isFinite(+z.railAt.fx)||!Number.isFinite(+z.railAt.fy))&&(z.railAt=null),z.deckAt&&!(Number.isFinite(+z.deckAt.x)&&Number.isFinite(+z.deckAt.y)&&+z.deckAt.w>0)&&(z.deckAt=null),z.pin=Array.isArray(z.pin)?$t.filter(n=>z.pin.indexOf(n.k)>=0).map(n=>n.k):zo.slice(),z.dock=Array.isArray(z.dock)?z.dock.filter(n=>k.indexOf(n)>=0):[],z.dock.forEach(n=>{q.pin.add(n),q.open.add(n)}),x.on&&(E.on||ls.forEach(n=>{z[n]=cs("balanced",n)}),z.qAuto=1,z.snd=!1),I();function I(){E.on&&(z.str=0,z.vei=0,z.grn=0,z.snd=!1)}function de(){if(!x.on)try{_.set("orrery2.set",JSON.stringify(z))}catch(n){}}let fe=0;function ae(n,a){let l=p("toast");l.textContent=n,l.classList.add("on"),fe=performance.now()+(a||1300)}let We=Math.PI*(3-Math.sqrt(5));function It(n){let a=0;for(let l=0;l<n.length;l++)n.charCodeAt(l)===47&&a++;return a}let Ae,Ze,G,Ue,Ft,it,Ut,Jn,mn,ct,dn,$r,le,tt,Cn,pt,vu,bt,un,Qn,hd,Ni,Sn,ud,Ii,hs,eo,Ra,om=0,Al=!1,qn,fd,Tl,fi,ni,gn,to,xu,Go,lr=[],Oi,Ll,pd=!1,yu,am,Vo,Bi,Mi,cr,Ca,no,io,ot,Ho,Da,Fa,Pa,md,gd,vd,xd,Ki,yd,bn,dr,Rl,Wo,qo,ka,wd,ro,hr,Xo,_i,bd,ii,En,sm,lm,Cl,cm,Md,dm=0,wu,bu,Yo,jo,hm,_d,Sb=0,um=0,Dl,us,Mu,Fl,_u,Pl,Sd,ur,kl,kr,Ed,fr,pi,Nl,fs,Na,Xn,ri=[],Ad=[],ps=null,Il=null,pr,Yt=null,fm={pos:new w.Vector3(0,0,0)},Ol={r0:1010,dr:430,a0:1.2,da:.108},ms={gap:1,rg:1,step:34,cats:[]},Ui=1,Ko=0,Zi=1;function Eb(n){let a=60;for(let l=0;l<ms.cats.length;l++){let c=ms.cats[l],u=c.a+c.b*n;u>a&&(a=u)}return Math.max((a*2.3+40)*.92,150)}function Ab(n){let a=z.gap;if(Ui===a&&Ko===0)return;let l=Math.min(.05,n);Ko+=(a-Ui)*42*l-Ko*8.6*l,Ui+=Ko*l,Math.abs(a-Ui)<5e-4&&Math.abs(Ko)<.003&&(Ui=a,Ko=0),Zi=Eb(Ui)/(ms.rg||1),Au()}let Tb=26e-5,Lb=6e3,pm=4e4,Su=pm,Eu=24e3,Bl=Eu;function Au(){let n=Math.max(600,(Ni||1600)*Zi);yt.fog.density=Tb*Math.min(1,Lb/n,Eu/Bl);let a=Math.max(pm,n*3+2e4,Bl*2);Math.abs(a-Su)>Su*.02&&(Su=a,Ie.far=a,Ie.updateProjectionMatrix())}function Ia(){if(Ue&&Ue.forEach(n=>{if(n.R===void 0)return;let a=n.tier===0?z.szSys:1;if(n.sR=n.R*a,n.gz0!==void 0&&Bi){let l=Bi.geometry.attributes.aSize;l&&n.si!==void 0&&(l.array[n.si]=n.gz0*a,l.needsUpdate=!0)}}),!(!G||!Cn||!tt)){for(let n=0;n<G;n++){let a=bt[n]?bt[n].kind:"wiki";tt[n]=Cn[n]*(a==="core"?z.szSun:a==="moon"?z.szMn:z.szPl)}for(let n=0;n<G;n++){let a=bt[n];if(a&&a.kind==="wiki"&&a.inner0){let l=a.inner0*z.szSys;a.r0=a.r00+(l-a.inner0),a.inner=l}}for(let n=0;n<G;n++){let a=bt[n];a&&a.kind==="moon"&&a.pr&&(a.r=a.r0=a.pr*z.szPl*(3.4+a.mk*1.15))}if(qo&&Wo)for(let n=0;n<G;n++){let a=bt[n].kind;qo[n]=tt[n]*(a==="core"?16:a==="wiki"?9:7.5),Wo[n]=qo[n]}ht&&Z_()}}let Ul=9;function Rb(n,a){if(!(n>.8))return 2;let l=1+Math.ceil(1.5*Math.sqrt(n));return l<2?2:l>a?a:l}let Nr=320,Ir=4,zt=new Float32Array(32*3),Td=300,Oa=9,Cb=.16,mm=[new w.Color(5495039),new w.Color(16751932)],gs=[{name:"ALL",mask:[1,1]},{name:"WIKI",mask:[1,0]},{name:"SOURCE",mask:[0,1]},{name:"BRIDGE",mask:[1,1],cross:1},{name:"OFF",mask:[0,0]}],vs=0,Fe={on:!1,play:!1,u:0,rate:1,lo:0,hi:0,dated:0,playSec:42,grow:.022,flash:.05,stage:-1,marksFor:null},Zo=[{u0:0,code:"VOID",k:"gen.p0"},{u0:.045,code:"IGNITION",k:"gen.p1"},{u0:.13,code:"CONDENSATION",k:"gen.p2"},{u0:.3,code:"ACCRETION",k:"gen.p3"},{u0:.6,code:"CAPTURE",k:"gen.p4"},{u0:.855,code:"NETWORK",k:"gen.p5"},{u0:.985,code:"PRESENT",k:"gen.p6"}],Tu=.1,gm=.93;function mr(n,a,l){return new w.Color().setHSL(n/360,a,l)}let vm=152,Db=300;function Fb(n){let a=[];if(n<=0)return a;let l=(u,m)=>m?l(m,u%m):u,c=Math.max(1,Math.round(n*.382));for(;c>1&&l(c,n)!==1;)c--;for(let u=0;u<n;u++){let m=u*c%n,h=n===1?.29:m/(n-1);a.push(mr(vm+(Db-vm)*h,.88-m%3*.09,.62+(m%2?.07:-.05)))}return a}function Lu(n){let a=(L,A,D,O)=>{let X=(L-A)*(L<A?1/D:1/O);return Math.exp(-.5*X*X)},l=0,c=0,u=0;for(let L=360;L<=830;L+=5){let A=L*1e-9,D=374183e-21/(Math.pow(A,5)*(Math.exp(.014388/(A*n))-1));l+=D*(1.056*a(L,599.8,37.9,31)+.362*a(L,442,16,26.7)-.065*a(L,501.1,20.4,26.2)),c+=D*(.821*a(L,568.8,46.9,40.5)+.286*a(L,530.9,16.3,31.1)),u+=D*(1.217*a(L,437,11.8,36)+.681*a(L,459,26,13.8))}let m=Math.max(0,3.2406*l-1.5372*c-.4986*u),h=Math.max(0,-.9689*l+1.8758*c+.0415*u),y=Math.max(0,.0557*l-.204*c+1.057*u),b=Math.max(m,h,y)||1,T=L=>(L/=b)<=.0031308?12.92*L:1.055*Math.pow(L,1/2.4)-.055;return[T(m),T(h),T(y)]}function Ba(n){let[a,l,c]=Lu(n),u=m=>m<=.04045?m/12.92:Math.pow((m+.055)/1.055,2.4);return[u(a),u(l),u(c)]}let Ld=[15200,8200,6600,5772,4400,3550].map(Lu);function xm(){if(G){if(bn&&bn.instanceColor){for(let n=0;n<G;n++)bn.setColorAt(n,ym.setRGB(pt[n*3],pt[n*3+1],pt[n*3+2]));bn.instanceColor.needsUpdate=!0}if(ro&&ka){for(let n=0;n<G*3;n++)ka[n]=pt[n];ro.geometry.attributes.aColor.needsUpdate=!0}Xn&&Xn.instanceColor&&(ri.forEach((n,a)=>Xn.setColorAt(a,ym.setRGB(F(pt[n*3],1,.3),F(pt[n*3+1],1,.3),F(pt[n*3+2],1,.3)))),Xn.instanceColor.needsUpdate=!0)}}function Pb(n){let a=Math.floor((Date.now()-n)/864e5);return a<=0?N("ago.today"):a<7?N("ago.d",{n:a}):a<31?N("ago.w",{n:Math.floor(a/7)}):a<365?N("ago.mo",{n:Math.floor(a/30)}):N("ago.y",{n:Math.floor(a/365)})}let kb=3e4;function Ru(){let n=Date.now();if(om=n,!G||!Ra)return;let a=z.frs||0;if(a<.5){Ra.fill(0);return}let l=a*864e5;for(let c=0;c<G;c++){let u=eo[c];if(!u){Ra[c]=0;continue}let m=n-u;Ra[c]=m<=0?1:m>=l?0:1-m/l}}function HA(){return Al}let ym=new w.Color;function Cu(n,a){let l=R(n,0,1)*(Ld.length-1),c=Math.min(Ld.length-2,Math.floor(l)),u=l-c,m=Ld[c],h=Ld[c+1];return(a||new w.Color).setRGB(F(m[0],h[0],u),F(m[1],h[1],u),F(m[2],h[2],u))}function wm(){let n=Math.random();return n<.62?n/.62*.52:.52+Math.pow((n-.62)/.38,1.6)*.48}let bm={2022:mr(18,.85,.52),2023:mr(30,.88,.55),2024:mr(41,.92,.57),2025:mr(50,.9,.6),2026:mr(58,.85,.64),0:mr(258,.45,.58)},Du=mr(45,1,.72),Ua=new Set,zl=-1;function Nb(n){if(!Ua.size||z.grv<.02)return;let a=Math.min(n,1/40);Ua.forEach(l=>{if(l===zl)return;let c=(6+xu[l]*3)*z.grv,u=.7*Math.sqrt(c),m=!0;for(let h=0;h<3;h++){let y=l*3+h;to[y]+=(-c*gn[y]-u*to[y])*a,gn[y]+=to[y]*a,(Math.abs(gn[y])>.06||Math.abs(to[y])>.06)&&(m=!1)}m&&(gn[l*3]=gn[l*3+1]=gn[l*3+2]=0,to[l*3]=to[l*3+1]=to[l*3+2]=0,Ua.delete(l))})}let Ib=/(^|\/)(index|readme|home|moc|인덱스|목차)\.md$/i;function Fu(n){let a=n.length;if(!a)return-1;if(z.coreNote){let m=n.findIndex(h=>h.p===z.coreNote);if(m>=0)return m}let l=m=>(m.inb|0)*40+(m.w|0)-It(m.p)*500,c=-1;for(let m=0;m<a;m++)Ib.test(n[m].p)&&(c<0||l(n[m])>l(n[c]))&&(c=m);if(c>=0)return c;let u=0;for(let m=1;m<a;m++)(n[m].inb|0)>(n[u].inb|0)&&(u=m);return u}function Mm(n){U=n,Ae=n.nodes,Ze=n.edges,G=Ae.length,ud=new Array(G);for(let P=0;P<G;P++){let K=Ae[P];ud[P]=(K.n+" "+K.p+" "+(K.t||[]).join(" ")+" "+(K.pr||[]).map(ce=>ce[0]+" "+ce[1]).join(" ")).toLowerCase()}Ue=n.cats.filter(P=>P.dom!=="root"),Ft={},Ue.forEach((P,K)=>{Ft[P.key]=K});let a=Fb(Ue.reduce((P,K)=>P+(K.dom==="wiki"?1:0),0)),l=0,c=new Set(Array.isArray(z.legOff)?z.legOff:[]);Ue.forEach(P=>{if(P.dom==="wiki")P.color=a[l],P.tier=0,l++;else{let K=parseInt(P.key.split(":")[1],10)||0;P.color=bm[K]||bm[0],P.tier=1,P.year=K}P.on=!c.has(P.key)}),it=Ue.filter(P=>P.tier===0),Ut=Ue.filter(P=>P.tier===1).sort((P,K)=>(P.year||9999)-(K.year||9999)),Jn=new Array(G).fill(-1),mn=Array.from({length:G},()=>[]),Ze.forEach(([P,K,ce])=>{ce===1&&Jn[P]<0&&(Jn[P]=K,mn[K].push(P))}),Sn=Array.from({length:G},()=>new Set),Ze.forEach(([P,K])=>{P!==K&&(Sn[P].add(K),Sn[K].add(P))}),ct=Fu(Ae);let u={};for(let P=0;P<G;P++)P===ct||Ae[P].k==="raw"||(u[Ae[P].c]=(u[Ae[P].c]||0)+1);let m=34;it.forEach(P=>{P.R=5.5+Math.sqrt(P.n)*1.7,P.planets=u[P.key]||0,P.orbRings=Math.max(1,Math.ceil(P.planets/6)),P.reach=P.R*3.2+P.orbRings*m*z.gap+16,P.reachA=P.R*3.2+16,P.reachB=P.orbRings*m});let y=(it.length?Math.max.apply(null,it.map(P=>P.reach)):60)*2.3+40,b=Math.max(y*.92,150);ms={gap:z.gap,rg:b,step:m,cats:it.map(P=>({a:P.R*3.2+16,b:P.orbRings*m}))},Ui=z.gap,Ko=0,Zi=1;let T=0,L=0,A=b;for(;T<it.length;){let P=b*(L+1),K=Math.max(1,Math.floor(C*P/y)),ce=Math.min(K,it.length-T);for(let _e=0;_e<ce;_e++){let ke=it[T+_e],oe=_e/ce*C+L*.7+.3,Ce=Math.sin(oe*2+L*1.3)*Math.min(30,P*.022);ke.pos=new w.Vector3(Math.cos(oe)*P,Ce,Math.sin(oe)*P),ke.ringNo=L,ke.ringR=P}T+=ce,A=P,L++}lr=[];for(let P=0;P<L;P++)lr.push(b*(P+1));let D=[];for(let P=0;P<G;P++)Ae[P].k==="raw"&&Jn[P]<0&&D.push(P);let O=D.filter(P=>Ae[P].y).sort((P,K)=>(Ae[P].d||"").localeCompare(Ae[K].d||"")),X=D.filter(P=>!Ae[P].y),W=A+b*.85;Ol={r0:W,dr:W*.4,a0:1.2,da:C*3.5/Math.max(24,O.length)},Ni=W+b*.9,dn={},$r=O,function(){let K=Math.max(1,O.length),ce=Math.max(3,b*.03);O.forEach((_e,ke)=>{let oe=ke/K;dn[_e]={kind:"spiral",anchor:fm,r:Ol.r0-oe*Ol.dr+(ke*17%11-5)*ce,ph:Ol.a0+ke*Ol.da,sp:55e-6,inc:.04+(ke*13%9-4)*.009,y:(ke*29%17-8)*ce*.55}}),X.forEach((_e,ke)=>{let oe=(ke+.5)/Math.max(1,X.length);dn[_e]={kind:"shell",anchor:fm,r:Ni+(ke*23%13-6)*ce*2,ph:ke*We,sp:24e-6,inc:Math.acos(1-2*oe)*.58,y:0}}),Ut.forEach(_e=>{let ke=(_e.year?O:X).filter(be=>Ae[be].c===_e.key),oe=ke.length?dn[ke[Math.floor(ke.length/2)]]:null,Ce=oe?oe.r:Ni,Me=oe?oe.ph:0;_e.pos=new w.Vector3(Math.cos(Me)*Ce,(oe?oe.y:0)+34,Math.sin(Me)*Ce),_e.R=3.4+Math.sqrt(_e.n)*.5})}();let B=b||400;Ue.forEach(P=>{let K=P.pos||new w.Vector3;P.oR=Math.hypot(K.x,K.z),P.oA0=Math.atan2(K.z,K.x),P.oY=K.y,P.oSp=P.tier===1?P.year?55e-6:24e-6:48e-6*Math.pow(B/Math.max(1,P.oR),1.5)}),le=new Float32Array(G*3),tt=new Float32Array(G),Oi=new Float64Array(G),Ll=new Float32Array(G),pd=!1,pt=new Float32Array(G*3),bt=new Array(G),un=new Array(G),Qn=new Float32Array(G).fill(1);let $={};for(let P=0;P<G;P++){let K=Ae[P],ce=Ue[Ft[K.c]]||it[0]||Ue[0]||{color:Du,R:6,on:!0,reach:60,orbRings:1};un[P]=ce;let _e=ce.color,ke,oe;if(P===ct)ke=34+Math.min(16,Math.log(1+K.inb)*4.5),oe={kind:"core",anchor:null,r:0,y:0,sp:0,ph:0,inc:0},Du.toArray(pt,P*3);else if(K.k!=="raw"){let Ce=($[ce.key]=($[ce.key]||0)+1)-1,Me=Math.floor(Ce/6),be=Ce%6,Re=(ce.R||6)*3.2,Se=((ce.reach||Re+40)-Re)/Math.max(1,ce.orbRings||1);ke=2.6+Math.log(1+K.inb)*1.55+Math.log(1+K.w/120)*.7;let ge=Re+.5*Se,De=Re+(Me+.5)*Se,re=ws(ce.key+"#ecc"+Me),xe=Re+(Me+.5)*Se+be%2*Se*.16;oe={kind:"wiki",anchor:ce,r:xe,ph:be/6*C+Me*.62,sp:22e-5*Math.pow(ge/De,1.5),ecc:Math.min(.03+(re&1023)/1024*.13,.38*Se/Math.max(1,xe)),aop:(re>>>10&1023)/1024*C,inc:Math.max(.012,.11-Me*.016),y:(be%3-1)*4,inner:Re,step0:Se,gapA:Se-m*z.gap,inner0:Re,r00:Re+(Me+.5)*Se+be%2*Se*.16},_e.toArray(pt,P*3)}else if(Jn[P]>=0){let Ce=Jn[P],Me=mn[Ce],be=Me.indexOf(P);ke=1.05+Math.log(1+K.w/90)*.42;let Re=2.6+Math.log(1+Ae[Ce].inb)*1.55+Math.log(1+Ae[Ce].w/120)*.7,Se=ws(K.p+"#ecc"),ge=Re*3.4+be%4*Re*1.15;oe={kind:"moon",anchorNode:Ce,ecc:Math.min(.02+(Se&1023)/1024*.12,.38*Re*1.15/Math.max(1,ge)),aop:(Se>>>10&1023)/1024*C,pr:Re,mk:be%4,r:Re*3.4+be%4*Re*1.15,ph:be/Math.max(3,Me.length)*C,sp:.0016*Math.pow(3.4/(3.4+be%4*1.15),1.5),inc:-(((ws(Ae[Ce].p+"#r")&255)/255-.5)*.62)+((Se>>>20&63)/64-.5)*.055,y:0},_e.clone().lerp(new w.Color(16773328),.18).toArray(pt,P*3)}else ke=1.5+Math.log(1+K.w/90)*.5,oe=dn[P],_e.toArray(pt,P*3);tt[P]=ke,oe.r0=oe.r,Oi[P]=oe.ph||0,bt[P]=oe}{let P=new Map;for(let ce=0;ce<G;ce++){let _e=bt[ce];if(!_e||_e.kind==="core")continue;let ke=_e.kind==="moon"?"m"+_e.anchorNode:_e.kind==="wiki"?"w"+(_e.anchor&&_e.anchor.key):"a",oe=P.get(ke)||0;P.set(ke,oe+1),_e.sK=oe}let K=new Map;P.forEach((ce,_e)=>K.set(_e,ce));for(let ce=0;ce<G;ce++){let _e=bt[ce];if(!_e||_e.kind==="core")continue;let ke=_e.kind==="moon"?"m"+_e.anchorNode:_e.kind==="wiki"?"w"+(_e.anchor&&_e.anchor.key):"a";_e.sN=K.get(ke)||1,SS(_e,_e.sK)}}Cn=tt.slice(),gn=new Float32Array(G*3),to=new Float32Array(G*3),xu=new Float32Array(G);for(let P=0;P<G;P++){let K=bt[P];xu[P]=K.kind==="core"?26:K.kind==="moon"?2.4+tt[K.anchorNode]*1.9:K.kind==="wiki"?2+(un[P].R||6)*.9:1}Ii=new Float64Array(G),hs=new Uint8Array(G);let se=P=>{let K=/(\d{4})-(\d{2})-(\d{2})/.exec(P||"");return K?Date.UTC(+K[1],+K[2]-1,+K[3]):0};for(let P=0;P<G;P++)Ii[P]=se(Ae[P].d);for(let P=0;P<G;P++){if(Ii[P])continue;let K=0,ce=_e=>{let ke=Ii[_e];ke&&(!K||ke<K)&&(K=ke)};(mn[P]||[]).forEach(ce),!K&&Sn[P]&&Sn[P].forEach(ce),Ii[P]=K}Fe.lo=1/0,Fe.hi=-1/0;for(let P=0;P<G;P++)Ii[P]&&(Ii[P]<Fe.lo&&(Fe.lo=Ii[P]),Ii[P]>Fe.hi&&(Fe.hi=Ii[P]));isFinite(Fe.lo)||(Fe.lo=0,Fe.hi=0),Fe.dated=0;for(let P=0;P<G;P++)Ii[P]&&Fe.dated++;eo=new Float64Array(G),Ra=new Float32Array(G),Al=!1;for(let P=0;P<G;P++)eo[P]=+Ae[P].mt||0,eo[P]&&(Al=!0);Ru(),vu=pt.slice(),Fe.u=0,Fe.play=!1,Fe.stage=-1,Fe.marksFor=null,qn=new Float32Array(G),fi=new Float32Array(G).fill(1),ni=new Float32Array(G);{let P=Math.max(1,Fe.hi-Fe.lo),K=new Float64Array(G);for(let oe=0;oe<G;oe++)K[oe]=Ii[oe]||Fe.lo+(G>1?oe/(G-1):0)*P;Tl=[];for(let oe=0;oe<G;oe++)oe!==ct&&Tl.push(oe);Tl.sort((oe,Ce)=>K[oe]-K[Ce]||oe-Ce);let ce=Tl.length,_e=gm-Tu;Tl.forEach((oe,Ce)=>{let Me=ce>1?Ce/(ce-1):0,be=(K[oe]-Fe.lo)/P;qn[oe]=Tu+_e*(Me*.66+be*.34)}),ct>=0&&ct<G&&(qn[ct]=.052),Ue.forEach(oe=>{oe.genT=1});for(let oe=0;oe<G;oe++){if(oe===ct)continue;let Ce=un[oe];Ce&&qn[oe]<Ce.genT&&(Ce.genT=qn[oe])}Ue.forEach(oe=>{oe.genT=oe.genT>=1?Tu:Math.max(.078,oe.genT-.014)});for(let oe=0;oe<G;oe++){if(oe===ct)continue;bt[oe].kind==="wiki"&&un[oe]&&(qn[oe]=Math.max(qn[oe],un[oe].genT+.006))}for(let oe=0;oe<G;oe++){let Ce=bt[oe];Ce.kind==="moon"&&(qn[oe]=Math.max(qn[oe],qn[Ce.anchorNode]+.009))}for(let oe=0;oe<G;oe++)qn[oe]=Math.min(qn[oe],gm);let ke=Ze.length;fd=new Float32Array(Math.max(1,ke));for(let oe=0;oe<ke;oe++){let Ce=Ze[oe][0],Me=Ze[oe][1],be=Math.max(qn[Ce]||0,qn[Me]||0);fd[oe]=Math.min(.995,be+(.965-be)*.34+oe%11*.0016)}}Ua.clear(),zl=-1}function _m(n){let a=Sn[n]?Sn[n].size:0,l=mn[n]?mn[n].length:0,c=0;return Sn[n]&&Sn[n].forEach(u=>{c+=mn[u].length}),{links:a,moons:l,far:c}}let Mn=p("gl"),vt=new w.WebGLRenderer({canvas:Mn,antialias:!0,alpha:E.on,powerPreference:"high-performance"});vt.setPixelRatio(x.on&&!E.on?1:Math.min(devicePixelRatio,2)),vt.setClearColor(E.on?0:132106,E.on?0:1),vt.outputEncoding=w.sRGBEncoding;let lt={on:!x.on&&vt.capabilities.isWebGL2,sky:.85,link:.26,close:-1,uOn:{value:0},uNear:{value:1}};lt.uOn.value=lt.on?1:0,vt.info.autoReset=!1;let we={ok:!1,rt:null,a:null,a2:null,a3:null,b:null,c:null,bright:null,blur:null,comp:null,ray:null,quad:null,cam:null,scene:null,w:0,h:0},Ob=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Bb=`
uniform sampler2D tSrc; uniform float uThresh; uniform float uKnee;
varying vec2 vUv;
void main(){
  vec3 c = min(texture2D(tSrc, vUv).rgb, vec3(3.0));
  float l = max(c.r, max(c.g, c.b));
  float k = smoothstep(uThresh, uThresh + uKnee, l);
  /* ---- only the part that is over, not the whole pixel ----
     The mask alone was the bug that kept this switched off by default, and
     it took turning it on over a real vault to see it. "c * k" passes the
     *entire* pixel once it crosses, so a mid-grey region that gets over the
     line contributes all of itself \u2014 and the sky is full of exactly that:
     the galaxy's band, a nebula complex, the dust disk, four thousand
     starfield points. None of them is bright, all of them are over, and
     three chained blurs spread their sum across the whole frame. What came
     out was empty space lifted to grey \u2014 the one thing this picture cannot
     have, and worse the further the effect was turned up.

     What a lens actually spills is the light in excess of what the sensor
     could hold, so subtract the threshold rather than gate on it. A pixel
     just over the line now contributes almost nothing and a star's core
     still contributes most of itself, which is the difference between
     veiling glare and a grey wash. The knee stays on top of it, doing the
     job it was always for: no visible edge where the two regimes meet. */
  float over = max(l - uThresh, 0.0);
  gl_FragColor = vec4(c * (k * over / max(l, 1e-4)), 1.0);
}`,Ub=`
uniform sampler2D tSrc; uniform vec2 uDir;
varying vec2 vUv;
void main(){
  vec3 s = texture2D(tSrc, vUv).rgb * 0.2270270270;
  s += texture2D(tSrc, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
  s += texture2D(tSrc, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
  s += texture2D(tSrc, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
  s += texture2D(tSrc, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
  gl_FragColor = vec4(s, 1.0);
}`,zb=`
uniform sampler2D tSrc; uniform vec2 uSun; uniform float uDecay, uWeight;
varying vec2 vUv;
void main(){
  vec2 uv = vUv;
  /* not named "step": that is a built-in, and a variable shadowing one is
     legal GLSL that some drivers still refuse to compile */
  vec2 dlt = (uv - uSun) * 0.0355;
  float ill = 1.0;
  vec3 s = vec3(0.0);
  for (int i = 0; i < 24; i++) {
    uv -= dlt;
    s += texture2D(tSrc, clamp(uv, 0.0, 1.0)).rgb * ill;
    ill *= uDecay;
  }
  /* the far side of the frame is not lit by a source at the near side */
  float fall = clamp(1.0 - length(vUv - uSun) * 0.62, 0.0, 1.0);
  gl_FragColor = vec4(s * uWeight * fall * fall, 1.0);
}`,Gb=`
uniform sampler2D tSrc; uniform vec2 uRes;
varying vec2 vUv;
float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
/* uAlpha: the floating orrery's frame carries coverage in its alpha, and an
   edge filter that smooths the colour along a silhouette and leaves the
   coverage stepped would put a jagged dark rim round every planet over the
   page. So the four taps are read whole and blended whole; off the float
   the alpha is written back as one, as it always was. Same reads, same
   arithmetic on the colour. */
uniform float uAlpha;
void main(){
  vec2 px = 1.0 / uRes;
  vec4 m4 = texture2D(tSrc, vUv);
  vec3 rgbM = m4.rgb;
  float lM  = luma(rgbM);
  float lNW = luma(texture2D(tSrc, vUv + vec2(-1.0, -1.0) * px).rgb);
  float lNE = luma(texture2D(tSrc, vUv + vec2( 1.0, -1.0) * px).rgb);
  float lSW = luma(texture2D(tSrc, vUv + vec2(-1.0,  1.0) * px).rgb);
  float lSE = luma(texture2D(tSrc, vUv + vec2( 1.0,  1.0) * px).rgb);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  float keepA = uAlpha > 0.5 ? 0.0 : 1.0;
  if (lMax - lMin < max(0.0312, lMax * 0.125)) { gl_FragColor = vec4(rgbM, max(m4.a, keepA)); return; }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
  float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcp, -8.0, 8.0) * px;
  vec4 rgbA = 0.5 * (texture2D(tSrc, vUv + dir * (1.0 / 3.0 - 0.5))
                   + texture2D(tSrc, vUv + dir * (2.0 / 3.0 - 0.5)));
  vec4 rgbB = rgbA * 0.5 + 0.25 * (texture2D(tSrc, vUv + dir * -0.5)
                                 + texture2D(tSrc, vUv + dir *  0.5));
  float lB = luma(rgbB.rgb);
  vec4 o = (lB < lMin || lB > lMax) ? rgbA : rgbB;
  gl_FragColor = vec4(o.rgb, max(o.a, keepA));
}`,Vb=`
uniform sampler2D tSrc; uniform vec2 uRes;
varying vec2 vUv;
vec3 chroma(vec2 uv, vec2 dir, float amt) {
  return vec3(texture2D(tSrc, uv + dir * amt).r,
              texture2D(tSrc, uv).g,
              texture2D(tSrc, uv - dir * amt).b);
}
void main(){
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 uv = 1.0 - vUv;
  vec2 toC = (0.5 - uv);
  vec2 dir = normalize(toC * asp + 1e-5);
  vec3 acc = vec3(0.0);
  vec2 g = uv;
  const float spacing = 0.30;
  /* Every ghost lies on the line through the middle of the frame, so a
     source *at* the middle has all four of them stacked on top of itself \u2014
     and what they sample is the widest bloom stage, which a bright disc has
     saturated into the shape of the blur's own square kernel. The sun framed
     dead centre, which is how the vault opens, wore a rounded white square.
     A real lens's ghosts of an on-axis source are lost in the source anyway,
     so they fade out over the middle of the frame and are untouched past
     it. */
  float centre = smoothstep(0.04, 0.30, length(toC * asp));
  vec3 tints[4];
  tints[0] = vec3(0.55, 0.85, 1.00);
  tints[1] = vec3(0.70, 1.00, 0.75);
  tints[2] = vec3(1.00, 0.75, 0.55);
  tints[3] = vec3(0.80, 0.65, 1.00);
  for (int i = 0; i < 4; i++) {
    g = uv + toC * spacing * float(i);
    float w = pow(max(0.0, 1.0 - length((0.5 - g) * asp) / 0.75), 5.0);
    acc += chroma(g, dir, 0.004 + 0.003 * float(i)) * w * centre * tints[i] * (0.9 - 0.15 * float(i));
  }
  /* the halo: the source seen at a fixed angle off the axis, brightest
     where the ring crosses the frame's own middle distance */
  vec2 hv = dir * 0.36 / asp;
  vec2 hp = uv + hv;
  float hw = pow(max(0.0, 1.0 - abs(length((0.5 - hp) * asp) - 0.36) / 0.09), 3.0);
  acc += chroma(hp, dir, 0.010) * hw * vec3(0.75, 0.85, 1.0) * 0.9;
  gl_FragColor = vec4(acc, 1.0);
}`,Hb=`
uniform sampler2D tSrc; uniform vec2 uDir; uniform vec3 uTint;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  float wsum = 0.0;
  for (int i = -8; i <= 8; i++) {
    float w = 1.0 - abs(float(i)) / 9.0;
    s += texture2D(tSrc, vUv + uDir * float(i)).rgb * w;
    wsum += w;
  }
  gl_FragColor = vec4(s / wsum * uTint, 1.0);
}`,Wb=`
uniform sampler2D tScene; uniform sampler2D tRay;
uniform sampler2D tB1; uniform sampler2D tB2; uniform sampler2D tB3;
uniform sampler2D tFlare; uniform sampler2D tAnam; uniform sampler2D tNoise;
uniform float uAmt, uRay, uFlare;
uniform float uCurve, uSplit, uLens, uGrain, uTime, uExpo, uAlpha;
uniform vec2 uRes;
varying vec2 vUv;
void main(){
  vec2 d = vUv - 0.5;
  /* ---- the lens, and why half of it is up here ----
     A real lens cannot bring three wavelengths to the same ring of glass, so
     the corners of every photograph have colour separating in them and the
     centre does not. The separation is cubic in radius rather than linear:
     it is nothing at all across the middle half of the frame and then
     arrives quickly, which is what keeps it reading as glass rather than as
     a broken decoder.

     It samples the *scene*, before the bloom is added, because that is where
     a lens sits \u2014 light goes through the glass and then into the sensor, and
     the glow is something the sensor does. Doing it at the end would put the
     fringe on the bloom's own edges, which are already soft and have no
     edges to fringe. The other half of the lens \u2014 the vignette \u2014 is at the
     bottom for the same reason in reverse: falloff is the aperture cutting
     light, so it takes everything with it. */
  vec3 c;
  if (uLens > 0.001) {
    vec2 off = d * dot(d, d) * uLens * 0.0035;
    c = vec3(texture2D(tScene, vUv + off).r,
             texture2D(tScene, vUv).g,
             texture2D(tScene, vUv - off).b);
  } else c = texture2D(tScene, vUv).rgb;
  /* ---- three widths, added ----
     The chain used to keep only its last and widest stage, and a chain of
     gaussians is a gaussian: a soft round mound with nothing outside it.
     That is not what a lens does. Veiling glare is a power law \u2014 the same
     one the star's own glare sprite is drawn from, because it is the same
     physics \u2014 and a power law has a bright centre *and* a tail that carries
     a long way, which is exactly what a single gaussian of any width cannot
     have at once. Widen it and the core goes soft; tighten it and the light
     stops at the object.

     A sum of gaussians of increasing width is the standard way to build one,
     and the chain was already computing them: it just threw the first two
     away. Keeping all three costs two render targets and nothing in passes.
     The weights sum to one, so the total light added is what it always was
     and only its distribution has moved \u2014 a hot centre, a soft middle, and a
     spill that reaches across the frame. */
  /* The widest stage separates by colour toward the corners: the spill
     that travelled furthest through the glass is the spill the glass has
     dispersed most, red outside and blue inside, which is what the rim of
     a real glare looks like. The tight stages stay put. */
  vec2 rd = d * 0.018 * uFlare;
  vec3 b3 = vec3(texture2D(tB3, vUv + rd).r, texture2D(tB3, vUv).g, texture2D(tB3, vUv - rd).b);
  vec3 spill = texture2D(tB1, vUv).rgb * 0.34
             + texture2D(tB2, vUv).rgb * 0.30
             + b3 * 0.36;
  /* the front element is not clean. Two octaves of the sky's own noise,
     multiplied, so the smudges are sparse and sharp-edged, and they catch
     the spill and nothing else: a dark frame stays dark. */
  float dirt = texture2D(tNoise, vUv * vec2(2.6, 1.5) + 0.13).r
             * texture2D(tNoise, vUv * vec2(0.9, 0.6) + 0.71).g;
  dirt = smoothstep(0.30, 0.62, dirt);
  c += spill * uAmt * (1.0 + dirt * uFlare * 2.6);
  c += texture2D(tRay,   vUv).rgb * uRay;
  c += (texture2D(tFlare, vUv).rgb + texture2D(tAnam, vUv).rgb) * uFlare;
  /* ---- the exposure ----
     Everything that reached the sensor, scaled by how long the shutter was
     open. Before the curve, because the curve is the sensor's shoulder and
     the shoulder is what a longer exposure runs into; after the glow and
     the shafts, because they are light too and a camera cannot open up on
     the scene without opening up on the glare. One for a frame with a
     source in it \u2014 see exposureStep. */
  c *= uExpo;
  /* ---- the curve ----
     Everything above is additive, and additive light in an eight-bit buffer
     ends at 1.0 whether it arrived there gently or at four times over. That
     hard stop is the single thing that made this read as rendered: a star
     core, a dense knot of links and the sun's own disc all clip to the same
     flat white, and a flat white patch is paint, not light. A sensor has a
     shoulder instead \u2014 the brighter it gets the less each further photon
     moves it, so highlights keep their shape all the way up.

     Below the knee nothing happens at all. That is the point of doing it
     this way rather than with one of the filmic curves that lift the blacks
     as well: the dark here is not a lack of exposure, it is empty space, and
     a curve that greys it out is describing a room with the lights off.
     The shoulder is exponential, which is the one shape that meets the
     straight part with the same slope \u2014 so there is no visible seam at the
     knee for something drifting across it to pop through.

     It cannot reach 1.0, only approach it, so the clip is gone rather than
     moved: no amount of light coming in produces a flat patch going out. */
  if (uCurve > 0.001) {
    /* ---- the film ----
       The shoulder used to be an exponential above a knee, which kept the
       dark untouched and folded the top. It is the ACES fitted curve now
       (Narkowicz 2015), the response the film industry standardised on
       because it is the closest short formula to how a print reacts:
       a toe that keeps black black, a straight middle, and a shoulder that
       takes four times over-exposure to a highlight with shape. It is
       applied to the half-float signal, which is what it was made for, and
       the knob is still how far toward it the picture goes. */
    const float A = 2.51, B = 0.03, C = 2.43, D = 0.59, E = 0.14;
    vec3 x = c * 0.92;
    vec3 film = clamp((x * (A * x + B)) / (x * (C * x + D) + E), 0.0, 1.0);
    c = mix(c, film, uCurve);
    vec3 k = vec3(0.72);
    vec3 over = max(c - k, 0.0);
    /* min(c, k) and not k. Below the knee "over" is zero, so the shoulder
       term is zero and the whole expression is whatever the straight part
       says \u2014 which has to be the pixel itself, and was the knee. Every value
       under 0.72 came out *at* 0.72 and was then mixed back toward itself by
       uCurve, so empty space at rgb(3,5,12) left this at rgb(72,73,77): the
       curve that was written to leave the blacks alone was lifting them, and
       the further it was turned up the greyer the sky got.

       It never showed because the knob shipped at zero. Turning the grade on
       by default is what found it, which is the argument for shipping the
       look you mean people to see rather than the one that cannot be wrong.

       Both halves have slope one where they meet \u2014 d/dc of min(c,k) is 1
       below and 0 above, and the shoulder's is 0 below and 1 at the knee \u2014
       so the join is still seamless, which is the property the exponential
       was chosen for. */
    vec3 rolled = min(c, k) + (1.0 - k) * (1.0 - exp(-over / (1.0 - k)));
    c = mix(c, rolled, uCurve);
  }
  /* ---- the ceiling ----
     The scene buffer is half float now, so light arrives here above 1.0,
     and the curve at less than full strength leaves some of that through.
     A second shoulder, high and always on: nothing under 0.86 is touched,
     and nothing coming in produces a flat patch going out \u2014 a core at four
     lands under a core at two, which is the point of having the bits. The
     same exponential as the curve, so the join has slope one. */
  {
    vec3 k2 = vec3(0.86);
    vec3 ov = max(c - k2, 0.0);
    c = min(c, k2) + (1.0 - k2) * (1.0 - exp(-ov / (1.0 - k2)));
  }
  /* ---- the split ----
     Shadows cold, highlights warm. Every emulsion ever made does this and
     every colourist since has kept doing it, because the eye reads warm-near
     and cool-far without being told \u2014 it is the same inference it makes
     about a fire in a blue dusk, and it separates two things at the same
     distance on the screen into two distances in the head.

     A multiply rather than a mix toward a colour, so it cannot add light to
     something that has none. Empty space has luminance zero, gets a tint of
     one times zero, and stays exactly as black as it was. */
  if (uSplit > 0.001) {
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    vec3 tint = mix(vec3(0.90, 0.97, 1.10), vec3(1.09, 1.01, 0.90),
                    smoothstep(0.05, 0.62, lum));
    c *= mix(vec3(1.0), tint, uSplit);
  }
  /* ---- the lens, part two: the falloff ----
     Quadratic and quartic together rather than either alone. The quadratic
     term is the gentle darkening across the whole frame that nobody notices
     and everybody feels; the quartic only arrives in the corners, which is
     where a real aperture actually runs out of glass. One term on its own is
     either a barely-there wash or a black ring. */
  if (uLens > 0.001) {
    float r2 = dot(d, d);
    c *= 1.0 - uLens * (r2 * 0.34 + r2 * r2 * 0.55);
  }
  /* ---- the grain ----
     A floor of noise, and it is here to stop banding rather than to be seen.
     A dark gradient across eight bits is a staircase of flat steps, and the
     steps are exactly what the eye is best at finding; a little noise makes
     the boundary between two levels a dithered edge instead of a line, and
     the picture reads as having more levels than it has.

     Strongest in the shadows and gone by the highlights \u2014 which is both
     where the banding is and, as it happens, where film's own grain shows.
     Signed and centred on zero, so it dithers rather than fogs: the average
     of the noise is nothing added, which keeps empty space empty.

     Scaled by the pixel grid rather than by the uv, so the grain is the same
     size on a small window and a large one instead of being stretched into
     blotches, and moved by the clock so it is film rather than a dirty
     sensor \u2014 a static pattern reads as something wrong with the screen. */
  if (uGrain > 0.001) {
    float n = fract(sin(dot(vUv * uRes + uTime, vec2(12.9898, 78.233))) * 43758.5453);
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c += (n - 0.5) * uGrain * 0.048 * (1.0 - smoothstep(0.0, 0.60, lum));
  }
  /* ---- floating: how much of this pixel is cosmos ----
     Everything above is light over black, so on a transparent canvas the
     colour is already premultiplied and only the coverage is missing. Two
     answers, and the larger wins. A solid body says so itself: the scene
     pass leaves alpha at one where a planet or the sun's disc was drawn and
     at zero everywhere else (see floatAlphaStep), so a planet's night side
     hides the page behind it the way a real one would. Light says so by
     how bright it is: a glow at a quarter is a quarter of the way to
     covering what is under it, which composited reads exactly as light
     laid over the page, and the bloom's spill, the shafts and the ghosts
     are that kind of thing. Off the float this is the one it always was. */
  if (uAlpha > 0.5) {
    c = clamp(c, 0.0, 1.0);
    float a = max(texture2D(tScene, vUv).a, max(c.r, max(c.g, c.b)));
    gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
  } else gl_FragColor = vec4(c, 1.0);
}`,qb=`
uniform sampler2D tSrc; uniform vec2 uCell;
varying vec2 vUv;
void main(){
  vec2 o = floor(vUv / uCell) * uCell;
  float s = 0.0, m = 0.0;
  for (int y = 0; y < 8; y++)
    for (int x = 0; x < 8; x++) {
      vec2 uv = o + uCell * (vec2(float(x), float(y)) + 0.5) / 8.0;
      vec3 c = texture2D(tSrc, uv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      s += l; m = max(m, l);
    }
  gl_FragColor = vec4(m, s / 64.0, 0.0, 1.0);
}`,zi={gain:1,target:1,buf:new Uint8Array(16*16*4),at:0,lastT:0};function Xb(n){let a=z.aex;if(a<=.02||!we.probe){zi.gain=zi.target=1;return}let l=Math.min(.1,(n-(zi.lastT||n))*.001);if(zi.lastT=n,!(zi.at++&3)){we.probe.uniforms.tSrc.value=we.rt.texture,oo(we.probe,we.pr),vt.readRenderTargetPixels(we.pr,0,0,16,16,zi.buf);let c=0;for(let m=0;m<256;m++)zi.buf[m*4]>c&&(c=zi.buf[m*4]);let u=c/255;zi.target=R(.62/Math.max(u,.01),1,1+2.4*a)}zi.gain=F(zi.gain,zi.target,1-Math.exp(-l/.9))}function Yb(){if(we.scene)return;let n=a=>new w.ShaderMaterial({vertexShader:Ob,fragmentShader:a,depthTest:!1,depthWrite:!1,uniforms:{}});we.bright=n(Bb),we.bright.uniforms={tSrc:{value:null},uThresh:{value:.48},uKnee:{value:.4}},we.blur=n(Ub),we.blur.uniforms={tSrc:{value:null},uDir:{value:new w.Vector2}},we.ray=n(zb),we.ray.uniforms={tSrc:{value:null},uSun:{value:new w.Vector2(.5,.5)},uDecay:{value:.945},uWeight:{value:.052}},we.comp=n(Wb),we.comp.uniforms={tScene:{value:null},tRay:{value:null},tB1:{value:null},tB2:{value:null},tB3:{value:null},tFlare:{value:null},tAnam:{value:null},tNoise:{value:null},uAmt:{value:.6},uRay:{value:0},uFlare:{value:0},uCurve:{value:0},uSplit:{value:0},uLens:{value:0},uGrain:{value:0},uTime:{value:0},uExpo:{value:1},uAlpha:{value:E.on?1:0},uRes:{value:new w.Vector2(1,1)}},we.flare=n(Vb),we.flare.uniforms={tSrc:{value:null},uRes:{value:new w.Vector2(1,1)}},we.anam=n(Hb),we.anam.uniforms={tSrc:{value:null},uDir:{value:new w.Vector2},uTint:{value:new w.Vector3(.45,.68,1).multiplyScalar(.5)}},we.fxaa=n(Gb),we.fxaa.uniforms={tSrc:{value:null},uRes:{value:new w.Vector2(1,1)},uAlpha:{value:E.on?1:0}},we.probe=n(qb),we.probe.uniforms={tSrc:{value:null},uCell:{value:new w.Vector2(1/16,1/16)}},we.pr=new w.WebGLRenderTarget(16,16,{minFilter:w.NearestFilter,magFilter:w.NearestFilter,format:w.RGBAFormat,depthBuffer:!1,stencilBuffer:!1}),we.quad=new w.Mesh(new w.PlaneGeometry(2,2),we.bright),we.quad.frustumCulled=!1,we.scene=new w.Scene,we.scene.add(we.quad),we.cam=new w.Camera}function Sm(n,a){if(Yb(),we.w===n&&we.h===a&&we.rt)return;[we.rt,we.a,we.a2,we.a3,we.b,we.c,we.f,we.g,we.out].forEach(m=>{m&&m.dispose()}),we.hdr=!!(vt.capabilities&&vt.capabilities.isWebGL2);let l={minFilter:w.LinearFilter,magFilter:w.LinearFilter,format:w.RGBAFormat,depthBuffer:!0,stencilBuffer:!1,type:we.hdr?w.HalfFloatType:w.UnsignedByteType};we.rt=new w.WebGLRenderTarget(n,a,l),we.rt.texture.encoding=w.sRGBEncoding;let c=Math.max(1,n>>1),u=Math.max(1,a>>1);we.a=new w.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),we.a2=new w.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),we.a3=new w.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),we.b=new w.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),we.c=new w.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),we.f=new w.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),we.g=new w.WebGLRenderTarget(c,u,Object.assign({depthBuffer:!1},l)),we.out=new w.WebGLRenderTarget(n,a,{minFilter:w.LinearFilter,magFilter:w.LinearFilter,format:w.RGBAFormat,depthBuffer:!1,stencilBuffer:!1}),we.w=n,we.h=a,we.ok=!0,[we.a,we.a2,we.a3,we.b,we.c,we.f,we.g].forEach(m=>{vt.setRenderTarget(m),vt.clear()}),vt.setRenderTarget(null)}function oo(n,a){we.quad.material=n,vt.setRenderTarget(a),vt.clear(),vt.render(we.scene,we.cam)}let Pu=new w.Vector3;function jb(){return!G||!ot||!ot.visible||(Pu.copy(ot.position).project(Ie),Pu.z>1)?null:Pu}let Em=new WeakSet;function Am(n){if(!n||Em.has(n)||(Em.add(n),n.blending===w.NoBlending)||n.blending===w.NormalBlending&&!n.transparent)return;let a=!!n.premultipliedAlpha;if(n.blending===w.AdditiveBlending)n.blendEquation=w.AddEquation,n.blendSrc=a?w.OneFactor:w.SrcAlphaFactor,n.blendDst=w.OneFactor;else if(n.blending===w.NormalBlending)n.blendEquation=w.AddEquation,n.blendSrc=a?w.OneFactor:w.SrcAlphaFactor,n.blendDst=w.OneMinusSrcAlphaFactor;else if(n.blending!==w.CustomBlending)return;n.blending=w.CustomBlending,n.blendEquationAlpha=w.AddEquation,n.blendSrcAlpha=w.ZeroFactor,n.blendDstAlpha=w.OneFactor,n.needsUpdate=!0}function Kb(){yt.traverse(n=>{let a=n.material;a&&(Array.isArray(a)?a.forEach(Am):Am(a))})}function ku(){vt.info.reset(),E.on&&Kb();let n=z.blm*(lt.on?.72:1),a=z.ray>.02?jb():null,l=0;if(a){let y=R(1.9-Math.max(Math.abs(a.x),Math.abs(a.y)),0,1),b=R(Ie.position.distanceTo(ot.position)/((tt[ct]||17)*34)-.12,0,1);l=z.ray*y*b*b*(lt.on?.22:1)}let c=Math.max(z.cur,z.spl,z.len,z.grn,z.aex);if(n<=.02&&l<=.02&&c<=.02||!we.ok)return vt.setRenderTarget(null),vt.render(yt,Ie),!1;vt.setRenderTarget(we.rt),vt.clear(),vt.render(yt,Ie),Xb(performance.now());let u=n>.02||l>.02;if(u){we.bright.uniforms.tSrc.value=we.rt.texture,oo(we.bright,we.a);let y=we.a.width,b=we.a.height,T=[1,3,7],L=[we.a,we.a2,we.a3],A=we.a;for(let D=0;D<T.length;D++){let O=T[D];we.blur.uniforms.tSrc.value=A.texture,we.blur.uniforms.uDir.value.set(O/y,0),oo(we.blur,we.b),we.blur.uniforms.tSrc.value=we.b.texture,we.blur.uniforms.uDir.value.set(0,O/b),oo(we.blur,L[D]),A=L[D]}}let m=u&&z.flr>.02?z.flr*(lt.on?.3:1):0;if(m>0){let y=we.a.width,b=we.a.height;we.flare.uniforms.tSrc.value=we.a3.texture,we.flare.uniforms.uRes.value.set(y,b),oo(we.flare,we.f),we.anam.uniforms.tSrc.value=we.a.texture,we.anam.uniforms.uDir.value.set(2.2/y,0),oo(we.anam,we.b),we.anam.uniforms.tSrc.value=we.b.texture,we.anam.uniforms.uDir.value.set(7/y,0),oo(we.anam,we.g)}l>.02&&(we.ray.uniforms.tSrc.value=we.a3.texture,we.ray.uniforms.uSun.value.set(a.x*.5+.5,a.y*.5+.5),oo(we.ray,we.c));let h=we.comp.uniforms;return h.tScene.value=we.rt.texture,h.tB1.value=we.a.texture,h.tB2.value=we.a2.texture,h.tB3.value=we.a3.texture,h.tRay.value=we.c.texture,h.uAmt.value=u?n:0,h.uRay.value=l>.02?l:0,h.tFlare.value=we.f.texture,h.tAnam.value=we.g.texture,h.tNoise.value=Bu(),h.uFlare.value=m,h.uCurve.value=z.cur,h.uSplit.value=z.spl,h.uLens.value=z.len,h.uGrain.value=z.grn,h.uExpo.value=zi.gain,h.uTime.value=performance.now()*.001%100,h.uRes.value.set(we.w||1,we.h||1),oo(we.comp,we.out),we.fxaa.uniforms.tSrc.value=we.out.texture,we.fxaa.uniforms.uRes.value.set(we.w||1,we.h||1),we.quad.material=we.fxaa,vt.setRenderTarget(null),vt.render(we.scene,we.cam),!0}let yt=new w.Scene;yt.fog=new w.FogExp2(E.on?0:132106,26e-5);let Ie=new w.PerspectiveCamera(52,1,.6,4e4),Zb=`
attribute float aSide;
attribute vec3 aColor;
varying vec3 vCol;
varying float vS;
varying float vZ;
void main(){
  vCol = aColor; vS = aSide;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vZ = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,Tm=2.2,Jb=`
uniform float uOpacity, uFogD;
varying vec3 vCol;
varying float vS;
varying float vZ;
void main(){
  /* distance across the ribbon in units of the half-width that was asked
     for, so s = 1.0 is the edge of the line the knob describes and the strip
     itself runs out at s = RIB_PAD */
  float s = abs(vS) * ${Tm.toFixed(3)};
  /* flat-topped, and through half at s = 1: a sixth power is square enough
     to read as a line with an edge rather than as a smear with a middle */
  float core  = 1.0 / (1.0 + pow(s, 6.0));
  float glare = exp(-s * s * 0.55);
  float a = (core * ${.4181.toFixed(4)} + glare * ${.2832.toFixed(4)}) * uOpacity;
  /* the pad is there for the glare to fall off inside, not to be shaded to
     the last thousandth: past this the fragment costs more than it shows */
  if (a < 0.0015) discard;
  float f = clamp(1.0 - exp(-uFogD * uFogD * vZ * vZ), 0.0, 1.0);
  gl_FragColor = vec4(vCol * a * (1.0 - f), 1.0);
}`,Gl=[];function Nu(n){let a=new w.ShaderMaterial({uniforms:{uOpacity:{value:n},uFogD:{value:0}},vertexShader:Zb,fragmentShader:Jb,transparent:!0,depthWrite:!1,blending:w.AdditiveBlending,side:w.DoubleSide});return Gl.push(a),a}function Qb(){let n=yt.fog?yt.fog.density:0;for(let a=0;a<Gl.length;a++)Gl[a].uniforms.uFogD.value=n}function Iu(n,a){let l=n*a*2,c=new Float32Array(l*3),u=new Float32Array(l*3),m=new Float32Array(l);for(let L=0;L<l;L++)m[L]=L&1?1:-1;let h=l>65535?Uint32Array:Uint16Array,y=new h(n*(a-1)*6),b=0;for(let L=0;L<n;L++){let A=L*a*2;for(let D=0;D<a-1;D++){let O=A+D*2;y[b++]=O,y[b++]=O+1,y[b++]=O+2,y[b++]=O+1,y[b++]=O+3,y[b++]=O+2}}let T=new w.BufferGeometry;return T.setAttribute("position",new w.BufferAttribute(c,3)),T.setAttribute("aColor",new w.BufferAttribute(u,3)),T.setAttribute("aSide",new w.BufferAttribute(m,1)),T.setIndex(new w.BufferAttribute(y,1)),{geo:T,pos:c,col:u,verts:l,perStrip:a*2,idxPerStrip:(a-1)*6}}function Rd(n,a,l,c,u,m,h,y,b,T,L,A,D,O,X,W){let B=y*A-b*L,$=b*T-h*A,se=h*L-y*T,P=Math.sqrt(B*B+$*$+se*se),K=D*Tm;if(P>1e-9){let _e=K/P;B*=_e,$*=_e,se*=_e}else B=K,$=0,se=0;let ce=l*3;n[ce]=c-B,n[ce+1]=u-$,n[ce+2]=m-se,a[ce]=O,a[ce+1]=X,a[ce+2]=W,n[ce+3]=c+B,n[ce+4]=u+$,n[ce+5]=m+se,a[ce+3]=O,a[ce+4]=X,a[ce+5]=W}let $b=()=>z.lwd/Qr.lwd,eM=new w.AmbientLight(4219007,.13);yt.add(eM);let Cd=new w.PointLight(16767392,.55,0,1.6);Cd.position.set(0,0,0),yt.add(Cd);let Vl=new w.DirectionalLight(7851263,.12);Vl.position.set(1,.6,.4),yt.add(Vl);let Lm=new w.DirectionalLight(2375775,.06);Lm.position.set(-.6,-.8,-.3),yt.add(Lm);let tM=1.55;function Rm(n,a){n.vertexShader=(a?`attribute vec4 aStar; attribute vec4 aStarCol; attribute vec4 aOcc; attribute float aOccS; attribute vec4 aRingS;
`:`uniform vec4 uStar; uniform vec4 uStarCol; uniform vec4 uOcc; uniform float uOccS; uniform vec4 uRingS;
`)+`varying vec4 vStar; varying vec4 vStarCol; varying vec4 vOcc; varying float vOccS;
varying vec4 vRingS; varying vec3 vCen;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(a?`  vStar = vec4((viewMatrix * modelMatrix * vec4(aStar.xyz, 1.0)).xyz, aStar.w);
  vStarCol = aStarCol;
  vOcc = vec4((viewMatrix * modelMatrix * vec4(aOcc.xyz, 1.0)).xyz, aOcc.w);
  vOccS = aOccS;
  vRingS = vec4(normalize(mat3(viewMatrix) * mat3(modelMatrix) * aRingS.xyz), aRingS.w);
  vCen = (modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;`:`  vStar = vec4((viewMatrix * vec4(uStar.xyz, 1.0)).xyz, uStar.w);
  vStarCol = uStarCol;
  vOcc = vec4((viewMatrix * vec4(uOcc.xyz, 1.0)).xyz, uOcc.w);
  vOccS = uOccS;
  vRingS = vec4(normalize(mat3(viewMatrix) * uRingS.xyz), uRingS.w);
  vCen = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;`)),n.fragmentShader=`varying vec4 vStar; varying vec4 vStarCol; varying vec4 vOcc; varying float vOccS;
varying vec4 vRingS; varying vec3 vCen;
vec3 sDir; float sInt; vec3 sTint;
float rBand(float x, float a, float b){
  return smoothstep(a - 0.010, a + 0.010, x) * (1.0 - smoothstep(b - 0.010, b + 0.010, x));
}
float ringTrans(float x){
  if (x < 0.99 || x > 1.84) return 1.0;
  float o = 0.10 * rBand(x, 1.000, 1.232)
          + 0.78 * rBand(x, 1.232, 1.574)
          + 0.08 * rBand(x, 1.574, 1.634)
          + 0.39 * rBand(x, 1.634, 1.830);
  return 1.0 - clamp(o, 0.0, 0.86);
}
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
  {
    vec3 lv = vStar.xyz - geometry.position;
    float ld2 = dot(lv, lv);
    sDir = lv * inversesqrt(max(ld2, 1e-6));
    float s2 = max(vStar.w * vStar.w, 1e-3);
    sInt = `+tM.toFixed(2)+` / (1.0 + ld2 / s2);
    sTint = vec3(1.0);
    if (vRingS.w > 0.0) {
      float dn = dot(sDir, vRingS.xyz);
      if (abs(dn) > 1e-4) {
        vec3 rel = geometry.position - vCen;
        float tt = -dot(rel, vRingS.xyz) / dn;
        if (tt > 0.0) sInt *= ringTrans(length(rel + sDir * tt) / vRingS.w);
      }
    }
    if (vOcc.w > 0.0) {
      vec3 oc = vOcc.xyz - geometry.position;
      float ot = dot(oc, sDir);
      if (ot > 0.0) {
        float od = length(oc - sDir * ot);
        float oD = max(length(vStar.xyz - vOcc.xyz), 1e-3);
        float ru = max(vOcc.w - ot * (vOccS - vOcc.w) / oD, 0.0);
        float rp = max(vOcc.w + ot * (vOccS + vOcc.w) / oD, ru + 1e-4);
        float ec = smoothstep(ru, rp, od);
        sInt *= mix(0.055, 1.0, ec);
        sTint = mix(vec3(1.0, 0.33, 0.11), vec3(1.0), ec);
      }
    }
    IncidentLight sl;
    sl.direction = sDir;
    sl.color = vStarCol.rgb * sTint * sInt;
    if (mRock > 0.5) {
      float mu0 = max(dot(geometry.normal, sDir), 0.0);
      float muv = max(dot(geometry.normal, geometry.viewDir), 0.0);
      sl.color *= clamp(2.0 / max(mu0 + muv, 0.30), 0.0, 2.4);
    }
    sl.visible = true;
    RE_Direct(sl, geometry, material, reflectedLight);
  }`),n.fragmentShader=n.fragmentShader.replace("#include <output_fragment>",`  {
    vec3 nn = normalize(normal);
    vec3 vv = normalize(vViewPosition);
    float fr = pow(1.0 - max(dot(nn, vv), 0.0), 3.0);
    float mul = dot(nn, sDir);
    float day = smoothstep(-0.30, 0.45, mul);
    const vec3 BR = vec3(0.176, 0.410, 1.000);
    float mass = max(1.0, min(1.0 / max(mul + 0.14, 0.05), 10.0));
    vec3 tr = exp(-BR * (mass - 1.0) * 0.42);
    float cth = clamp(dot(-sDir, vv), -1.0, 1.0);
    float phR = 0.75 * (1.0 + cth * cth);
    float den = 1.5776 - 1.52 * cth;
    float phM = min(0.06 * 0.4224 / max(den * sqrt(max(den, 1e-4)), 0.01), 2.2);
    vec3 air = BR * phR * 0.62 + vec3(0.86, 0.90, 1.0) * phM;
    air = (air * tr + diffuseColor.rgb * 0.22) * sTint;
    outgoingLight += air * fr * day * sInt * vStarCol.a * 1.5;
  }
#include <output_fragment>`)}let Ou,Hl,nM=new w.Color(16767392);function Dd(n,a,l,c){if(ht&&te.has.has(n)){c[0]=te.anchor.x,c[1]=te.anchor.y,c[2]=te.anchor.z,c[3]=ic[0]*z.szPl;return}let u=Ou[n];u?(c[0]=u.pos.x,c[1]=u.pos.y,c[2]=u.pos.z,c[3]=Hl[n]*a):ct>=0?(c[0]=le[ct*3],c[1]=le[ct*3+1],c[2]=le[ct*3+2],c[3]=Hl[n]*l):(c[0]=c[1]=c[2]=0,c[3]=Hl[n]*l)}let iM=`
attribute float aSize; attribute vec3 aColor; attribute float aAlpha;
attribute float aPhase;
varying vec3 vC; varying float vA; varying float vF;
uniform float uScale; uniform float uTime; uniform float uTwinkle;
uniform float uFlare; uniform float uBright; uniform float uMinPx;
void main(){
  float tw = 1.0 + uTwinkle * 0.42 * sin(uTime * 1.35 + aPhase * 63.0);
  vC = aColor;
  vA = aAlpha * tw * uBright;
  vF = uFlare;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  float sz = aSize * (1.0 + uTwinkle * 0.10 * sin(uTime * 0.95 + aPhase * 41.0));
  /* ---- the floor ----
     A sprite scales with range, and past a few thousand units every planet
     in the vault had scaled to under a pixel and gone. The opening frame was
     ten folder stars and nothing else \u2014 a vault of four hundred notes
     reading as a vault of ten. A star in a photograph is never smaller than
     the seeing lets it be, whatever its distance, and the same floor here
     keeps every note a point of light from as far as the camera goes. Zero
     for the sky, which is meant to fall away. */
  float px = sz * (uScale / max(1.0, -mv.z));
  gl_PointSize = max(px, uMinPx);
  gl_Position = projectionMatrix * mv;
}`,rM=`
varying vec3 vC; varying float vA; varying float vF;

float sinc2(float u){
  if (u < 1e-3) return 1.0;
  float s = sin(u);
  return (s * s) / (u * u);
}
/* The same pattern with its own decay divided back out: one at the centre,
   zero at every null, one at every secondary peak. Which is the fringes on
   their own, and the fringes on their own are what a spike needs \u2014 see the
   note in main(). */
float fringe(float u){ return sinc2(u) * max(1.0, u * u); }
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  float a = 0.0;
  if (r <= 1.0) a = pow(1.0 - r, 2.4) + pow(1.0 - r, 9.0) * 0.85;
  vec3 sp = vec3(0.0);
  if (vF > 0.001) {
    float ax = abs(d.x) * 2.0, ay = abs(d.y) * 2.0;
    /* A spike is not a wedge.

       It is the Fraunhofer pattern of a straight edge \u2014 one vane of the
       spider holding the secondary in place \u2014 and that pattern is sinc
       squared: a bright centre, then a run of secondary maxima falling off
       as the inverse square of their order. Which is why a real spike is
       *beaded* rather than ruled, and it is what every long exposure of a
       bright star shows that a linear taper cannot.

       Drawn as fringes on an envelope rather than as the raw law, and that
       split is the honest description of what a photograph is. Sinc
       squared falls off so fast that by a fifth of the way along the arm
       it is at a tenth \u2014 put it on screen literally and the spike is a
       stub. It does not look like a stub in any photograph because the arm
       is grossly overexposed for most of its length: the law is far above
       the sensor ceiling out to where it finally is not, so the 1/u\xB2 decay
       reads as a slow taper and what you actually see is the interference.
       So the taper carries the decay and fringe() carries the pattern,
       which is sinc squared with its own envelope divided back out.

       And the fringes are chromatic. Their spacing goes as the wavelength,
       so at any distance along an arm the red maxima sit further out than
       the blue, and the arm breaks into colour toward its tip. Three
       scales, one per channel, at 680 : 550 : 440 nm \u2014 the same three the
       atmospheres are scattered at, for the same reason: that is where the
       eye keeps its three answers. */
    float uh = ax * 15.0, uv = ay * 15.0;
    vec3 fh = vec3(fringe(uh * 0.809), fringe(uh), fringe(uh * 1.250));
    vec3 fv = vec3(fringe(uv * 0.809), fringe(uv), fringe(uv * 1.250));
    float eh = max(0.0, 1.0 - ax * 1.15) * max(0.0, 1.0 - ay * 11.0);
    float ev = max(0.0, 1.0 - ay * 1.15) * max(0.0, 1.0 - ax * 11.0);
    sp = ((0.52 + 0.48 * fh) * eh + (0.52 + 0.48 * fv) * ev) * vF * 0.44;
  }
  /* The spike carries its own colour now, so the fragment can no longer be
     one colour and one alpha. Summed per channel and then split back into
     the pair additive blending multiplies together again, which leaves the
     result identical for anything that has no spike on it. */
  vec3 sum = vC * ((1.0 + a * 1.1) * a + sp);
  float t = max(sum.r, max(sum.g, sum.b));
  if (t < 0.0025) discard;
  gl_FragColor = vec4(sum / t, t * vA);
}`,Or=[],xs=[];function gr(n,a,l,c){let u=new w.ShaderMaterial({uniforms:{uScale:{value:n},uTime:{value:0},uTwinkle:{value:a||0},uFlare:{value:l||0},uBright:{value:1},uMinPx:{value:0}},vertexShader:iM,fragmentShader:rM,transparent:!0,depthWrite:!1,blending:w.AdditiveBlending});return u.userData.twinkle=a||0,Or.push(u),c&&xs.push(u),u}function Wl(n){if(!n)return;yt.remove(n),n.geometry&&n.geometry.dispose();let a=n.material;if(a){let l=Or.indexOf(a);l>=0&&Or.splice(l,1),l=xs.indexOf(a),l>=0&&xs.splice(l,1),a.dispose()}}function ql(n,a){let l=new Float32Array(a);for(let c=0;c<a;c++)l[c]=Math.random();n.setAttribute("aPhase",new w.BufferAttribute(l,1))}function za(n,a,l){let c=new Float32Array(n*3),u=new Float32Array(n),m=new Float32Array(n*3),h=new Float32Array(n);for(let T=0;T<n;T++)a(T,c,u,m,h);let y=new w.BufferGeometry;y.setAttribute("position",new w.BufferAttribute(c,3)),y.setAttribute("aSize",new w.BufferAttribute(u,1)),y.setAttribute("aColor",new w.BufferAttribute(m,3)),y.setAttribute("aAlpha",new w.BufferAttribute(h,1)),ql(y,n);let b=new w.Points(y,l);return b.frustumCulled=!1,yt.add(b),b}let Ga=14e3,Ji=null,ao=null,so=null,Jo=null,oM=null,oi=null,Qo=null,Br=null,Dn=null,Yn=null,An=null,vr=null,aM=`
attribute vec3 aColor; attribute float aMag;
varying vec3 vC; varying float vA; varying float vHalo; varying float vCore;
uniform float uBright; uniform float uLimit; uniform float uPR; uniform float uGlare;
uniform vec3 uSunDir;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float b = 1.0 - aMag;                       // 1 = the brightest in the sky
  float shown = 1.0 - smoothstep(uLimit - 0.10, uLimit, aMag);
  float near = 1.0 - dot(normalize(mv.xyz), uSunDir);
  float glare = mix(1.0, smoothstep(0.0015, 0.035, near), uGlare);
  /* the composite's toe holds a dim additive point well under where it
     lands in linear light, so the field is exposed for it here: a faint
     star has to arrive bright to survive it as faint */
  vA = uBright * shown * glare * (0.20 + 0.80 * pow(b, 1.8)) * 6.5;
  vC = aColor;
  /* Brightness is carried by intensity, and size only a little. A faint
     star and a bright one are the same point of light on a photograph; the
     bright one is brighter, and only the very brightest spread \u2014 into a
     soft glow round the point, the scatter in the optics, which is what a
     bright star looks like when nothing is drawn on top of it. */
  float core = 0.95 + 1.25 * pow(b, 3.0) + 1.6 * pow(b, 12.0);
  vHalo = smoothstep(0.80, 0.99, b);
  float px = core * (1.0 + 3.5 * vHalo);
  vCore = core / px;                          // the point's share of the sprite
  gl_PointSize = max(1.0, px * uPR);
  gl_Position = projectionMatrix * mv;
}`,sM=`
varying vec3 vC; varying float vA; varying float vHalo; varying float vCore;
void main(){
  vec2 d = (gl_PointCoord - 0.5) * 2.0;
  float r2 = dot(d, d);
  if (r2 > 1.0) discard;
  /* the point, at the size the vertex stage asked for, and a wide faint
     scatter round it on the few that have one \u2014 falling to zero at the
     sprite's edge so there is no disc to find */
  float q = r2 / max(vCore * vCore, 1e-4);
  float i = exp(-q * 4.2);
  i += vHalo * 0.10 * exp(-r2 * 4.5) * (1.0 - r2);
  i *= vA;
  if (i < 0.003) discard;
  gl_FragColor = vec4(vC * i, i);
}`,Xl=new w.ShaderMaterial({uniforms:{uBright:{value:0},uLimit:{value:0},uPR:{value:1},uGlare:{value:.9},uSunDir:{value:new w.Vector3(0,0,-1)}},vertexShader:aM,fragmentShader:sM,transparent:!0,depthWrite:!1,blending:w.AdditiveBlending}),Cm=new w.Color(1,1,1);function lM(){let a=new Float32Array(33e3),l=new Float32Array(11e3*3),c=new Float32Array(11e3),u=new w.Vector3(1,0,0);u.addScaledVector(Ei,-u.dot(Ei)).normalize();let m=new w.Vector3().crossVectors(Ei,u),h=new w.Vector3,y=new w.Vector3,b=(B,$,se)=>se.copy(u).multiplyScalar(Math.cos(B)*Math.cos($)).addScaledVector(m,Math.sin(B)*Math.cos($)).addScaledVector(Ei,Math.sin($)),T=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.41,L=[];for(let B=0;B<6;B++)L.push({c:b(Math.random()*C,T()*.1,new w.Vector3),w:.006+Math.random()*.016,n:24+(Math.random()*30|0)});let A=0,D=L[0].n,O=new w.Color;for(let B=0;B<11e3;B++){let $=Math.log(1+Math.random()*999)/Math.log(1e3),se=wm();if(A<L.length){let P=L[A];y.set(T(),T(),T()).multiplyScalar(P.w),h.copy(P.c).add(y).normalize(),$*=.78,se=.62+Math.random()*.38,--D===0&&++A<L.length&&(D=L[A].n)}else if(Math.random()<.42)b(Math.random()*C,T()*.17,h);else{let P=Math.random()*C,K=Math.acos(2*Math.random()-1);h.set(Math.sin(K)*Math.cos(P),Math.cos(K),Math.sin(K)*Math.sin(P))}h.multiplyScalar(Ga*.8),a[B*3]=h.x,a[B*3+1]=h.y,a[B*3+2]=h.z,c[B]=$,Cu(se,O),O.lerp(Cm,.42).toArray(l,B*3)}let X=new w.BufferGeometry;X.setAttribute("position",new w.BufferAttribute(a,3)),X.setAttribute("aColor",new w.BufferAttribute(l,3)),X.setAttribute("aMag",new w.BufferAttribute(c,1));let W=new w.Points(X,Xl);W.frustumCulled=!1,W.renderOrder=-10,W.onBeforeRender=B=>{Xl.uniforms.uPR.value=B.getPixelRatio()},yt.add(W),Jo=W}oM=null;let Si={stars:0,limit:0,band:0,dome:0,gas:0,dust:0,motes:0},xr=(n,a,l)=>{let c=R((n-a)/(l-a),0,1);return c*c*(3-2*c)};function cM(n){return{stars:n<=0?0:.55+.45*Math.min(n,1.6)*xr(n,0,.12),limit:n<=0?0:.58+.42*xr(n,0,1.4),band:.85*xr(n,.25,1.3)+.25*xr(n,1.3,2),dome:.45*xr(n,.35,1.5)+.2*xr(n,1.5,2),gas:.045*xr(n,.6,1.5)+.04*xr(n,1.5,2),dust:.35*xr(n,.5,1.5)+.15*xr(n,1.5,2),motes:.5*xr(n,.1,1)}}let Va=.42,ys=1.1,Ei=new w.Vector3(-Math.cos(Va)*Math.sin(ys),Math.cos(Va)*Math.cos(ys),Math.sin(Va)),dM=2.1,Dm=[[.1,-.02,.15,2.1],[.47,.04,.11,1.3],[-.52,-.03,.12,.85],[1.4,.02,.21,1.05],[-1.31,-.05,.16,.7]];lM(),Qo=za(9e3,(n,a,l,c,u)=>{let m=Math.random()*C,h=m-dM;h>Math.PI&&(h-=C),h<-Math.PI&&(h+=C);let y=Math.abs(h),b=.3*(.44+.9*Math.exp(-(y*y)/(2*1.05*1.05))),T=(Math.random()+Math.random()+Math.random()-1.5)*b,L=Ga*(.72+Math.random()*.26),A=Math.cos(m)*Math.cos(T)*L,D=Math.sin(T)*L,O=Math.sin(m)*Math.cos(T)*L,X=D*Math.cos(Va)-O*Math.sin(Va),W=D*Math.sin(Va)+O*Math.cos(Va),B=A*Math.cos(ys)-X*Math.sin(ys),$=A*Math.sin(ys)+X*Math.cos(ys);a[n*3]=B,a[n*3+1]=$,a[n*3+2]=W,l[n]=(2+Math.random()*8)*2.4;let se=1+2.2*Math.exp(-(y*y)/(2*.85*.85)),P=1;for(let ke=0;ke<Dm.length;ke++){let oe=Dm[ke],Ce=h-oe[0],Me=T-oe[1];P+=oe[3]*Math.exp(-(Ce*Ce)/(2*oe[2]*oe[2])-Me*Me/(2*.11*.11))}P*=.88+.24*Math.sin(m*23.7+2.3)*Math.cos(m*13.3-.9);let K=Math.sin(m*1.7+.6)*.048+Math.sin(m*3.9)*.018,ce=Math.exp(-Math.pow(Math.max(0,Math.abs(h-.7)-.7)/.42,2)),_e=Math.exp(-Math.pow((T-K)/(.062*(.7+1.3*b/.3)),2))*(.62+.3*Math.sin(m*2.6+1.1))*ce;u[n]=(.022+Math.random()*.052)*se*P*Math.max(.12,1-_e),Cu(.3+Math.random()*.45+.22*Math.exp(-(y*y)/(2*.9*.9))).toArray(c,n*3)},gr(700,0,0,!0));function Fm(n){Wl(Br);let a=Math.max(900,n*1.25);Br=za(14e3,(l,c,u,m,h)=>{let y=Math.pow(Math.random(),.62),b=a*.05+y*a,T=Math.random(),L=(T<.33?0:T<.66?2:T<.83?1:3)*(C/4),A=a*.2,D=Math.random()*2-1,O=L+Math.log(Math.max(b,A)/A)/.2126+D*(.25+.8/(1+b*(11/a))),X=D>.14&&D<.58,W=D<-.1&&Math.random()<.22;c[l*3]=Math.cos(O)*b+(Math.random()-.5)*a*.026,c[l*3+1]=(Math.random()-.5)*(a*.015+b*.045),c[l*3+2]=Math.sin(O)*b+(Math.random()-.5)*a*.026,u[l]=(W?1.4+Math.random()*2.4:.8+Math.random()*2.4)*2.2,h[l]=(.02+Math.random()*.07)*(X?.22:1)*(W?1.5:1),W?mr(212+Math.random()*22,.46,.6).toArray(m,l*3):mr(26+Math.random()*18,.22+Math.random()*.18,.46+Math.random()*.18).toArray(m,l*3)},gr(700,0,0,!0)),Br.name="dust"}function Bu(){if(so)return so;let n=256,a=(L,A)=>{let D=new Float32Array(A*A),O=L>>>0;for(let X=0;X<A*A;X++)O=Math.imul(O,1664525)+1013904223>>>0,D[X]=O/4294967296;return D},l=L=>L*L*(3-2*L),c=(L,A)=>{let D=a(L,A),O=new Float32Array(n*n),X=n/A;for(let W=0;W<n;W++)for(let B=0;B<n;B++){let $=B/X,se=W/X,P=Math.floor($),K=Math.floor(se),ce=l($-P),_e=l(se-K),ke=P%A,oe=(P+1)%A,Ce=K%A,Me=(K+1)%A,be=D[Ce*A+ke],Re=D[Ce*A+oe],Se=D[Me*A+ke],ge=D[Me*A+oe];O[W*n+B]=(be*(1-ce)+Re*ce)*(1-_e)+(Se*(1-ce)+ge*ce)*_e}return O},u=(L,A)=>{let D=new Float32Array(n*n),O=.5,X=0;for(let W=0;W<A;W++,O*=.5){let B=c(L+W*7919,4<<W);for(let $=0;$<n*n;$++)D[$]+=B[$]*O;X+=O}for(let W=0;W<n*n;W++)D[W]/=X;return D},m=[u(11,5),u(23,5),c(37,8),u(41,3)],h=document.createElement("canvas");h.width=h.height=n;let y=h.getContext("2d"),b=y.createImageData(n,n),T=b.data;for(let L=0;L<n*n;L++)for(let A=0;A<4;A++)T[L*4+A]=Math.max(0,Math.min(255,Math.round(m[A][L]*255)));return y.putImageData(b,0,0),so=new w.CanvasTexture(h),so.wrapS=so.wrapT=w.RepeatWrapping,so.minFilter=w.LinearFilter,so.magFilter=w.LinearFilter,so.generateMipmaps=!1,so}let Pm=`
uniform sampler2D uNoise;
float n3(vec3 p) {
  float z = floor(p.z), f = fract(p.z);
  f = f * f * (3.0 - 2.0 * f);
  vec2 o1 = texture2D(uNoise, vec2(z * 0.0137, z * 0.0291)).bb * 7.31;
  vec2 o2 = texture2D(uNoise, vec2((z + 1.0) * 0.0137, (z + 1.0) * 0.0291)).bb * 7.31;
  float a = texture2D(uNoise, p.xy * 0.25 + o1).r;
  float b = texture2D(uNoise, p.xy * 0.25 + o2).r;
  return mix(a, b, f);
}
float n3b(vec3 p) {
  float z = floor(p.z), f = fract(p.z);
  f = f * f * (3.0 - 2.0 * f);
  vec2 o1 = texture2D(uNoise, vec2(z * 0.0171, z * 0.0113)).bb * 5.17;
  vec2 o2 = texture2D(uNoise, vec2((z + 1.0) * 0.0171, (z + 1.0) * 0.0113)).bb * 5.17;
  float a = texture2D(uNoise, p.xy * 0.25 + o1).g;
  float b = texture2D(uNoise, p.xy * 0.25 + o2).g;
  return mix(a, b, f);
}`,hM=`
attribute vec3 iCenter; attribute vec3 iE1; attribute vec3 iAxes; attribute vec4 iSeed;
varying vec3 vPos; varying vec3 vC; varying vec3 vA1; varying vec3 vA2; varying vec3 vA3;
varying vec3 vS; varying vec4 vSeed;
void main(){
  mat3 mv3 = mat3(modelViewMatrix);
  float sc = length(mv3[0]);
  vec3 c = (modelViewMatrix * vec4(iCenter, 1.0)).xyz;
  vec3 e1 = normalize(mv3 * iE1);
  vec3 e3 = normalize(mv3 * vec3(0.0, 1.0, 0.0));
  vec3 e2 = normalize(cross(e3, e1));
  vS = iAxes * sc;
  float R = max(vS.x, max(vS.y, vS.z)) * 1.06;
  /* A cloud the eye is inside is faded to nothing in the fragment, and its
     quad would cover the whole frame \u2014 sixteen full-screen marches for
     sixteen invisible clouds is what made the boot screen take seconds a
     frame. Collapse the quad here instead, at the same threshold the fade
     reaches zero. */
  vec3 b = vec3(dot(c, e1) / vS.x, dot(c, e2) / vS.y, dot(c, e3) / vS.z);
  if (length(b) < 0.92) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  /* a billboard big enough to hold the ellipsoid from any angle */
  vec3 p = c + vec3(position.xy * R, 0.0);
  vPos = p; vC = c; vA1 = e1; vA2 = e2; vA3 = e3; vSeed = iSeed;
  gl_Position = projectionMatrix * vec4(p, 1.0);
}`,uM=`
precision highp float;
uniform float uBright; uniform float uTime;
uniform vec3 uSunV; uniform vec3 uSunCol; uniform float uSunR;
varying vec3 vPos; varying vec3 vC; varying vec3 vA1; varying vec3 vA2; varying vec3 vA3;
varying vec3 vS; varying vec4 vSeed;
${Pm}
void main(){
  vec3 d = normalize(vPos);
  /* the ellipsoid, as a unit sphere in its own frame: q = M (p - C) */
  vec3 a = vec3(dot(d, vA1) / vS.x, dot(d, vA2) / vS.y, dot(d, vA3) / vS.z);
  vec3 b = vec3(dot(vC, vA1) / vS.x, dot(vC, vA2) / vS.y, dot(vC, vA3) / vS.z);
  float A = dot(a, a), B = dot(a, b), Cc = dot(b, b) - 1.0;
  float disc = B * B - A * Cc;
  if (disc <= 0.0) discard;
  float sq = sqrt(disc);
  float t0 = max((B - sq) / A, 0.0), t1 = (B + sq) / A;
  if (t1 <= t0) discard;
  const int STEPS = 8;
  float dl = (t1 - t0) / float(STEPS);
  float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float t = t0 + dl * jit;
  float sMax = max(vS.x, max(vS.y, vS.z));
  float drift = uTime * 0.004;
  /* The gas the eye is in is not seen: it is spread across the whole sky
     and thin in every direction, and drawing it is drawing a tint over the
     frame. A cloud fades as the camera comes within half a radius of its
     surface and is gone by the time the camera is inside, so what is seen
     is always the gas beyond \u2014 which is what a nebula looks like from a
     planet inside one. */
  float inside = smoothstep(0.9, 1.9, length(b));
  /* the warp field once per ray, at the middle: it is the slow term and
     does not need re-reading eight times */
  vec3 qm = a * (t0 + t1) * 0.5 - b;
  float wm = n3b(qm * vec3(1.9, 2.4, 2.4) + vec3(vSeed.w * 4.0, vSeed.x, vSeed.w * 1.3) + drift) - 0.5;
  float ph = vSeed.x, emis = vSeed.y, lit = vSeed.z, seed = vSeed.w;
  vec3 L = vec3(0.0);
  float T = 1.0;
  for (int i = 0; i < STEPS; i++) {
    vec3 q = a * t - b;
    float r2 = dot(q, q);
    if (r2 < 1.0) {
      /* the envelope, and the gas inside it: a base field warped by a
         second one, and a ridged term on top so the density runs in strands
         rather than lumps \u2014 the same three filaments per cloud the sprites
         carried, made out of the field instead of placed by hand */
      float env = 1.0 - r2;
      env *= env;
      vec3 sp = q * vec3(4.2, 5.4, 5.4) + vec3(seed * 9.0, ph, seed * 3.0);
      float n = n3(sp + wm * 1.3);
      float ridge = 1.0 - abs(n * 2.0 - 1.0);
      ridge *= ridge * ridge;
      float dens = env * max(0.0, 0.42 * n + 0.80 * ridge - 0.40) * 2.0;
      if (dens > 0.0) {
        float r = sqrt(r2);
        /* the ionisation front: teal inside it, red outside, the crossing
           a few tenths of the cloud; a reflection cloud is blue all through */
        float iz = smoothstep(0.12, 0.46, r);
        vec3 emCol = mix(vec3(0.20, 0.62, 0.58), vec3(0.66, 0.11, 0.15), iz);
        vec3 col = mix(vec3(0.28, 0.47, 0.64), emCol, emis);
        /* the gas near the star is lit by it \u2014 reflection, which is the
           star's own colour, falling off with the square of the distance
           and never quite reaching zero */
        float sd = distance(d * t, uSunV);
        float lit = uSunR * uSunR / (uSunR * uSunR + sd * sd);
        col += uSunCol * lit * 1.8;
        float step_ = dens * dl / sMax;
        L += T * col * step_ * 2.4;
        T *= exp(-step_ * 0.85);
      }
    }
    t += dl;
  }
  float gain = uBright * lit * inside * 1.0;
  vec3 rgb = L * gain;
  /* absorption held short of black, and scaled with the knob so turning
     the sky down takes the lanes with the light */
  float alpha = (1.0 - T) * 0.16 * inside * clamp(uBright * 1.4, 0.0, 1.0);
  gl_FragColor = vec4(rgb, alpha);
}`;function fM(){return new w.ShaderMaterial({uniforms:{uNoise:{value:Bu()},uBright:{value:1},uTime:{value:0},uSunV:{value:new w.Vector3(0,0,-1e9)},uSunCol:{value:new w.Color(1,.85,.6)},uSunR:{value:900}},vertexShader:hM,fragmentShader:uM,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:w.CustomBlending,blendSrc:w.OneFactor,blendDst:w.OneMinusSrcAlphaFactor,blendSrcAlpha:w.OneFactor,blendDstAlpha:w.OneMinusSrcAlphaFactor})}let pM=`
varying vec3 vDir;
void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,mM=`
precision highp float;
uniform float uBright; uniform vec3 uN; uniform vec3 uX; uniform vec3 uY;
uniform vec4 uGal[6]; uniform vec4 uGalU[6];
varying vec3 vDir;
${Pm}
void main(){
  vec3 d = normalize(vDir);
  float b = dot(d, uN);                       // sine of galactic latitude
  float x = dot(d, uX), y = dot(d, uY);
  float lon = atan(y, x);
  /* the band: a gaussian in latitude, narrower toward the anticentre, and
     lumpy along its length */
  float wid = 0.13 + 0.07 * (0.5 + 0.5 * x);
  float band = exp(-b * b / (2.0 * wid * wid)) + 0.25 * exp(-b * b / (2.0 * 0.32 * 0.32));
  float lump = n3(vec3(lon * 2.2, b * 9.0, 1.7));
  float lump2 = n3b(vec3(lon * 5.0, b * 18.0, 4.1));
  band *= 0.45 + 0.55 * lump + 0.25 * lump2;
  /* the bulge toward the centre */
  float bulge = pow(max(x, 0.0), 6.0) * exp(-b * b / (2.0 * 0.20 * 0.20)) * 0.55;
  /* the rift: one side only, wandering, and it takes the light away */
  float rw = 0.038 + 0.030 * n3(vec3(lon * 3.0, 2.3, 8.8));
  float rift = exp(-pow((b - 0.015 * (lump2 - 0.5) * 2.0) / rw, 2.0)) * smoothstep(-0.2, 0.6, y);
  float light = (band + bulge) * (1.0 - 0.55 * rift);
  vec3 col = vec3(0.58, 0.54, 0.50) * light * 0.34;
  /* a few galaxies: an elliptical gaussian on each one's tangent plane, a
     warm core in a cool disc */
  for (int i = 0; i < 6; i++) {
    vec3 g = uGal[i].xyz; float s = uGal[i].w;
    float dd = dot(d, g);
    if (dd > 0.9) {
      vec3 off = d - g * dd;
      vec3 u = uGalU[i].xyz; vec3 v = cross(g, u);
      float px = dot(off, u) / s, py = dot(off, v) / (s * uGalU[i].w);
      float r2 = px * px + py * py;
      float disc = exp(-r2 * 2.6);
      float core = exp(-r2 * 26.0);
      col += vec3(0.50, 0.58, 0.82) * disc * 0.22 + vec3(1.0, 0.86, 0.66) * core * 0.55;
    }
  }
  gl_FragColor = vec4(col * uBright * 1.4, 1.0);
}`;function gM(){Wl(Ji);let n=[],a=[];for(let m=0;m<6;m++){let h=new w.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize();h.addScaledVector(Ei,-h.dot(Ei)*.6).normalize();let y=new w.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);y.addScaledVector(h,-y.dot(h)).normalize(),n.push(new w.Vector4(h.x,h.y,h.z,.01+Math.random()*.016)),a.push(new w.Vector4(y.x,y.y,y.z,.28+Math.random()*.55))}let l=new w.Vector3(0,1,0);Math.abs(Ei.y)>.9&&l.set(1,0,0),l.addScaledVector(Ei,-l.dot(Ei)).normalize();let c=new w.Vector3().crossVectors(Ei,l).normalize(),u=new w.ShaderMaterial({uniforms:{uNoise:{value:Bu()},uBright:{value:1},uN:{value:Ei.clone()},uX:{value:l},uY:{value:c},uGal:{value:n},uGalU:{value:a}},vertexShader:pM,fragmentShader:mM,side:w.BackSide,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:w.AdditiveBlending});Ji=new w.Mesh(new w.SphereGeometry(Ga*1.08,48,24),u),Ji.frustumCulled=!1,Ji.renderOrder=-20,yt.add(Ji)}let vM=`
attribute float aSize; attribute float aPhase;
uniform vec3 uCam; uniform float uTime; uniform float uBox;
varying float vA;
void main(){
  vec3 drift = vec3(sin(aPhase * 6.28 + uTime * 0.11), cos(aPhase * 4.1 + uTime * 0.07), sin(aPhase * 2.7 - uTime * 0.09)) * 4.0;
  vec3 p = mod(position + drift - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float z = -mv.z;
  float px = aSize * 220.0 / max(1.0, z);
  gl_PointSize = clamp(px, 0.7, 3.2);
  /* fade at the near plane and at the far wall of the box, so nothing pops */
  vA = smoothstep(1.5, 18.0, z) * smoothstep(uBox * 0.55, uBox * 0.22, length(p - uCam)) * clamp(px / 1.6, 0.35, 1.0);
  gl_Position = projectionMatrix * mv;
}`,xM=`
uniform float uBright;
varying float vA;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  if (r > 1.0) discard;
  float a = (1.0 - r * r) * vA * uBright;
  gl_FragColor = vec4(vec3(0.72, 0.80, 0.92) * a, a);
}`;function yM(){Wl(ao);let n=720,a=340,l=new Float32Array(n*3),c=new Float32Array(n),u=new Float32Array(n);for(let y=0;y<n;y++)l[y*3]=(Math.random()-.5)*a,l[y*3+1]=(Math.random()-.5)*a,l[y*3+2]=(Math.random()-.5)*a,c[y]=.6+Math.random()*1.6,u[y]=Math.random();let m=new w.BufferGeometry;m.setAttribute("position",new w.BufferAttribute(l,3)),m.setAttribute("aSize",new w.BufferAttribute(c,1)),m.setAttribute("aPhase",new w.BufferAttribute(u,1));let h=new w.ShaderMaterial({uniforms:{uCam:{value:new w.Vector3},uTime:{value:0},uBox:{value:a},uBright:{value:.5}},vertexShader:vM,fragmentShader:xM,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:w.AdditiveBlending});ao=new w.Points(m,h),ao.frustumCulled=!1,ao.renderOrder=6,yt.add(ao)}function km(n){Wl(oi);let a=Math.max(900,n*1.15),l=16,c=90,u=[];for(let A=0;A<l;A++){let D=Math.random()*C,O=a*.2+Math.pow(Math.random(),.75)*a,X=Math.random()*C;u.push({x:Math.cos(D)*O,y:(Math.random()-.5)*a*.34,z:Math.sin(D)*O,w:a*(.08+Math.random()*.16),h:a*(.08+Math.random()*.1),e1x:Math.cos(X),e1z:Math.sin(X),e2x:-Math.sin(X),e2z:Math.cos(X),el:1.35+Math.random()*1.15,ph:Math.random()*C,emission:Math.random()<.72,lit:.55+Math.random()*.75})}let m=new w.InstancedBufferGeometry,h=new w.PlaneGeometry(2,2);m.setAttribute("position",h.getAttribute("position")),m.setAttribute("uv",h.getAttribute("uv")),m.setIndex(h.getIndex());let y=new Float32Array(l*3),b=new Float32Array(l*3),T=new Float32Array(l*3),L=new Float32Array(l*4);u.forEach((A,D)=>{y[D*3]=A.x,y[D*3+1]=A.y,y[D*3+2]=A.z,b[D*3]=A.e1x,b[D*3+1]=0,b[D*3+2]=A.e1z,T[D*3]=A.w*A.el*.85,T[D*3+1]=A.w*.95,T[D*3+2]=A.h*1.15,L[D*4]=A.ph,L[D*4+1]=A.emission?1:0,L[D*4+2]=A.lit,L[D*4+3]=Math.random()}),m.setAttribute("iCenter",new w.InstancedBufferAttribute(y,3)),m.setAttribute("iE1",new w.InstancedBufferAttribute(b,3)),m.setAttribute("iAxes",new w.InstancedBufferAttribute(T,3)),m.setAttribute("iSeed",new w.InstancedBufferAttribute(L,4)),m.instanceCount=l,oi=new w.Mesh(m,fM()),oi.frustumCulled=!1,oi.renderOrder=-2,yt.add(oi)}let Nm=186,wM=352,bM=`
varying vec3 vC; varying float vA; varying float vF;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r2 = dot(d, d) * 4.0;
  if (r2 > 1.0) discard;
  float a = exp(-r2 * 3.0) * (1.0 - r2) * vA;
  a += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 512.0;
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vC, a);
}`;function MM(){let n=gr(700,0,0,!1);return n.fragmentShader=bM,n.needsUpdate=!0,n}function _M(){Wl(vr);let n=9,a=170,l=[],c=.3+Math.random()*.45;for(let m=0;m<n;m++){let h;if(m<n-2){let D=.1+Math.random()*.45,O=new w.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);O.addScaledVector(Ei,-O.dot(Ei)).normalize(),h=Ei.clone().multiplyScalar(Math.cos(D)).addScaledVector(O,Math.sin(D)).normalize()}else h=new w.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize();let y=new w.Vector3(0,1,0);Math.abs(h.y)>.9&&y.set(1,0,0);let b=new w.Vector3().crossVectors(h,y).normalize(),T=new w.Vector3().crossVectors(h,b).normalize(),L=[],A=Math.random()<.55?Math.random()<.35?2:1:0;for(let D=0;D<A;D++)L.push({at:.18+Math.random()*.64,w:.045+Math.random()*.075,d:.45+Math.random()*.42});l.push({e1:b,e2:T,e3:new w.Vector3().crossVectors(b,T),a0:Math.random()*C,span:1.1+Math.random()*1.9,hue:Nm+(wM-Nm)*R(c+(Math.random()-.5)*.3,0,1),dh:(Math.random()-.5)*26,skew:.55+Math.random()*1.3,wf:[1.6+Math.random()*2.2,4.1+Math.random()*3.5],wp:[Math.random()*C,Math.random()*C],lanes:L,lit:.55+Math.random()*.9,thick:.055+Math.random()*.1})}let u=new w.Vector3;vr=za(n*a,(m,h,y,b,T)=>{let L=l[m/a|0],A=m%a/a,D=L.a0+(A-.5)*L.span,O=(Math.random()+Math.random()+Math.random()-1.5)*.8,X=Ga*(.86+Math.random()*.1);u.copy(L.e1).multiplyScalar(Math.cos(D)).addScaledVector(L.e2,Math.sin(D)).addScaledVector(L.e3,O*L.thick).normalize().multiplyScalar(X),h[m*3]=u.x,h[m*3+1]=u.y,h[m*3+2]=u.z;let W=Math.sin(Math.pow(A,L.skew)*Math.PI),B=Math.exp(-O*O*.9),$=1;for(let K=0;K<L.lanes.length;K++){let ce=L.lanes[K],_e=(A-ce.at)/ce.w;$*=1-ce.d*Math.exp(-_e*_e)}y[m]=(1500+Math.random()*900)*(.55+B*.75)*(Ga/14e3);let se=.62+.24*Math.sin(A*L.wf[0]*Math.PI+L.wp[0])+.14*Math.sin(A*L.wf[1]*Math.PI+L.wp[1]);T[m]=.17*(.9+Math.random()*.2)*se*L.lit*W*$*(.25+B);let P=1+(1-$)*.55;mr((L.hue+L.dh*(A-.5)+360)%360,(.15+Math.random()*.13)*P,.38+Math.random()*.14).toArray(b,m*3)},MM()),vr.name="veil",vr.renderOrder=-1,Uu()}function Uu(){vr&&vr.material.uniforms&&(vr.material.uniforms.uBright.value=z.vei)}Fm(1600),km(1600),_M(),gM(),yM();function ws(n){let a=2166136261;for(let l=0;l<n.length;l++)a^=n.charCodeAt(l),a=Math.imul(a,16777619)>>>0;return a>>>0}let SM=n=>n*n*(3-2*n),Fd=n=>n&&n.lkey?N(n.lkey,n.larg):n?n.label:"\u2014",EM=`
/* A hash with no transcendental in it. The crater field below evaluates this
   up to thirty times per fragment, and a sin() there is the difference
   between a moon that costs nothing and a moon that costs the frame. */
float wH(vec3 p){
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
/* One hash, three uses. Three separate ones read better and cost three times
   as much inside a loop that is already the most expensive thing here; the
   components are correlated and nothing in the picture can tell. */
vec3 wH3(vec3 p){ float h = wH(p); return fract(vec3(h, h * 13.71, h * 57.29)); }
float wNoise(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wH(i),              wH(i + vec3(1,0,0)), f.x),
                 mix(wH(i + vec3(0,1,0)), wH(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(wH(i + vec3(0,0,1)), wH(i + vec3(1,0,1)), f.x),
                 mix(wH(i + vec3(0,1,1)), wH(i + vec3(1,1,1)), f.x), f.y), f.z);
}
/* Three octaves and two, rather than one function with a count. Every one of
   these is eight hashes, and every one of them is paid on every fragment of
   every body in the vault \u2014 the first draft asked for four octaves four
   times over on one branch and took a laptop's integrated GPU from fifty
   frames a second to one. Fractal detail is worth exactly as many octaves as
   are visible and not one more. */
float wFbm3(vec3 p){
  float s = 0.0, a = 0.5;
  for (int k = 0; k < 3; k++){ s += a * wNoise(p); p *= 2.07; a *= 0.5; }
  return s * 1.143;
}
float wFbm2(vec3 p){
  float s = wNoise(p) * 0.5 + wNoise(p * 2.07) * 0.25;
  return s * 1.333;
}
float mGlow;       // what this world emits on its own \u2014 see the aurora
float mH;          // the surface's own height, for the relief below
float mWater;      // how much of this fragment is open sea \u2014 see the glint
float mRock;       // 1 on an airless surface \u2014 see the opposition surge
uniform float uDetail;   // SURFACE DETAIL: how far below a pixel to bother
vec3  mTint;       // the folder colour, kept for the light to find
`,Im={value:1};function Om(n,a){n.uniforms.uDetail=Im;let l=a?"attribute vec4 aSurf;":"uniform vec4 aSurf;";n.vertexShader=l+`
varying vec4 vSurf;
varying vec3 vObj;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vSurf = aSurf;
  vObj = normalize(position);`),n.fragmentShader=`varying vec4 vSurf;
varying vec3 vObj;
`+EM+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {
    vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
    float dhx = dFdx(mH), dhy = dFdy(mH);
    if (abs(dhx) + abs(dhy) > 1e-7) {
      vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
      float det = dot(dpx, r1);
      vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
      normal = normalize(abs(det) * normal - grad * 0.55);
    }
  }`),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`
  {
    vec3 nd = normalize(vObj);
    float sd = vSurf.x;
    vec3 alb;
    mGlow = 0.0; mWater = 0.0; mRock = 0.0;
    /* ---- how much of this world one pixel covers ----
       Taken before anything branches, because a derivative asked for inside
       divergent control flow is undefined \u2014 the rasteriser answers it by
       differencing neighbouring fragments, and neighbours that took the
       other branch have no answer to give.

       On a body filling the screen this is a few thousandths; on one four
       pixels across it is a half. It is the honest measure of how much of
       what is computed below could possibly be seen, and the two expensive
       things here \u2014 the crater field and the third octave of every fractal \u2014
       are skipped once it says they would land inside a pixel. SURFACE
       DETAIL scales the threshold, for a machine that would rather have the
       frame than the grain. */
    float pxo = length(fwidth(nd)) / max(uDetail, 0.05);
    bool fine = pxo < 0.035;
    if (vSurf.w < 0.5) {
      /* ---------------------------------------------------- a giant -------
         Zonal bands, which are not stripes painted on a ball: a giant's
         atmosphere is organised by its own rotation. Coriolis turns
         convection into east-west jets, and what the eye reads is the
         alternation between them \u2014 zones, where gas is rising and the
         ammonia deck sits high and bright, and belts, where it is sinking
         and you are seeing deeper, warmer and darker. Jupiter carries about
         eight of each per hemisphere and Saturn's are the same structure
         under a haze that softens them.

         The jets meander rather than ruling straight lines, so the latitude
         the band pattern is read at is displaced by a turbulence field
         first. That one displacement is also what puts the curls and
         festoons on the boundary between a belt and the zone beside it \u2014
         which is exactly where the shear between two opposed jets is, and
         exactly where every photograph shows them. */
      float turb = wFbm3(nd * 2.6 + sd * 31.0);
      /* Gas has no relief: a cloud deck is not a landscape, and there is
         nothing on a giant for a shadow to fall across. Flat, so the
         derivative below is zero and the normal is left alone. */
      mH = 0.0;
      float lat2 = nd.y + (turb - 0.5) * 0.17;
      /* the bands are not evenly spaced in latitude: they are widest at the
         equator and crowd together toward the poles, because the jets are
         set by the depth of the convecting shell against the local spin and
         both of those change with latitude. The cubic term is that crowding
         and nothing more principled than the right shape for it. */
      float bz = (lat2 + 0.42 * lat2 * lat2 * lat2) * (7.0 + vSurf.y * 5.0);
      float band = sin(bz * 3.0 + vSurf.y * 6.28) * 0.46
                 + sin(bz * 5.1 + 1.7) * 0.33
                 + sin(bz * 9.7 + 3.9) * 0.21;
      float belt = smoothstep(-0.24, 0.24, band);
      alb = mix(vec3(0.44, 0.29, 0.20), vec3(0.90, 0.83, 0.67), belt);
      /* the poles are colder, hazier and bluer \u2014 a hood, not a cap: there is
         no surface up there for ice to sit on */
      alb = mix(alb, vec3(0.38, 0.42, 0.50), smoothstep(0.70, 0.99, abs(nd.y)));
      /* fine shear drawn out along the jets rather than across them */
      if (fine) alb *= 0.88 + 0.24 * wNoise(nd * vec3(9.0, 34.0, 9.0) + sd * 13.0);
      /* One long-lived oval on the bodies whose seed asks for one. A vortex
         caught between two opposed jets is stable for the same reason it is
         there at all: the shear that would tear it apart is what spins it.
         Jupiter's has been turning since somebody first drew it. */
      if (vSurf.y > 0.52) {
        float lonf = atan(nd.z, nd.x) - sd * 6.2831853;
        lonf = atan(sin(lonf), cos(lonf));
        float sq = length(vec2(lonf * 0.40, (nd.y + 0.30 - vSurf.y * 0.34) * 1.9));
        alb = mix(alb, vec3(0.70, 0.33, 0.21), (1.0 - smoothstep(0.05, 0.14, sq)) * 0.85);
      }
      /* Aurorae, and only here. A giant has a magnetic field big enough to
         put a permanent oval of them round each pole, and they are the one
         thing on a world that is visible on the night side because it is not
         reflected light at all \u2014 it is the atmosphere itself emitting where
         the field lines come down. Which is the job the machined shell's lit
         strips were doing, done by something that is actually there. */
      /* On the magnetic axis, which is not the spin axis. Jupiter's is
         about ten degrees off and displaced from the centre besides, so its
         auroral ovals are visibly off-centre \u2014 one of them reaches further
         from the pole than the other. Saturn is the odd one out at under a
         degree, and being the exception is what makes it worth saying that
         the rule is a tilt. Seeded, so a body's ovals are where they are
         every time the vault is opened. */
      float mt = 0.10 + vSurf.y * 0.16;
      float ma = sd * 6.2831853;
      vec3 mag = vec3(sin(mt) * cos(ma), cos(mt), sin(mt) * sin(ma));
      float md = abs(dot(nd, mag));
      float pole = smoothstep(0.86, 0.94, md) * (1.0 - smoothstep(0.94, 0.985, md));
      mGlow = pole * (0.40 + 0.90 * turb);
    } else if (vSurf.w < 1.5) {
      /* ---------------------------------------------------- a world -------
         Land, sea and ice. The split is one threshold on a fractal height
         field, which is the standard way of saying "this surface has been
         eroded" \u2014 and it is why the coastlines come out crenulated at every
         scale rather than smooth at one of them. A coast is a fractal, and
         that is not a figure of speech about it. */
      float hgt = wFbm3(nd * 1.7 + sd * 47.0);
      vec3 sea = mix(vec3(0.018, 0.050, 0.125), vec3(0.045, 0.135, 0.255),
                     smoothstep(0.28, 0.47, hgt));
      float det = wNoise(nd * 6.0 + sd * 3.0);
      vec3 land = mix(vec3(0.19, 0.25, 0.13), vec3(0.42, 0.35, 0.22), det);
      land = mix(land, vec3(0.54, 0.49, 0.36), smoothstep(0.60, 0.76, hgt));
      float shore = smoothstep(0.465, 0.515, hgt);
      alb = mix(sea, land, shore);
      /* Ice where it is cold, which is the poles *and* the high ground, and
         the line between them wanders \u2014 because what it follows is a
         temperature contour over terrain and not a parallel. */
      /* Land has relief and water does not, which is the whole of why a
         coastline reads: the sea is a level surface by definition and the
         ground behind it is not. Squared above the shoreline so the
         mountains are where the land is highest rather than everywhere. */
      float above = max(hgt - 0.49, 0.0);
      mH = above * above * 2.6 + det * 0.05;
      float cold = abs(nd.y) + (hgt - 0.5) * 0.34 + (det - 0.5) * 0.20;
      float ice = smoothstep(0.66, 0.83, cold);
      alb = mix(alb, vec3(0.82, 0.86, 0.90), ice);
      /* and weather over the lot of it. A world with air has cloud on
         somewhere near two thirds of it at any moment, and cloud is most of
         what makes its albedo the 0.31 it is. */
      float cld = smoothstep(0.48, 0.67, wFbm2(nd * 2.9 + sd * 71.0)) * 0.78;
      alb = mix(alb, vec3(0.90, 0.92, 0.95), cld);
      /* Where there is open sea to catch the star: not under cloud, not
         under ice, and not on land. A specular highlight off water is the
         one thing on a world that is genuinely mirror-like, and it is the
         reason every photograph of an ocean from orbit has a blazing patch
         in it exactly opposite the sun. */
      mWater = (1.0 - shore) * (1.0 - ice) * (1.0 - cld);
    } else {
      /* ----------------------------------------------------- a rock -------
         Craters, and the sizes of them come out of a power law. The
         size-frequency distribution of impact craters is the most-measured
         thing about any airless surface \u2014 many small, few large, a straight
         line on a log-log plot \u2014 so the radius drawn for each cell of the
         field is a power of a uniform rather than a uniform. What that
         produces is a handful of basins with fine pitting between them,
         which is what an airless surface looks like; an even field of
         equal circles is what it never looks like.

         Nearest in units of its *own* radius rather than in distance, so a
         large crater further off still wins over a small one nearby. That is
         what "the big one is on top of the small ones" means, and getting it
         the other way round gives a surface where nothing ever overlaps. */
      vec3 cp = nd * (2.4 + vSurf.z * 0.34);
      vec3 ci = floor(cp), cf = fract(cp);
      vec3 half8 = step(vec3(0.5), cf);
      /* Two above the largest crater radius means every distance test comes
         out as no crater, which is the right answer once a crater is smaller
         than the pixel that would have to show it. The maria below are not
         skipped: those are the size of the body and are the last thing to
         go. What is dropped is never the shape of the world, only detail
         finer than the picture can hold \u2014 a rule the generated worlds this
         replaced could not keep, which is why they were taken out. */
      float q = 2.0;
      if (fine) {
        for (int x = 0; x < 2; x++)
        for (int y = 0; y < 2; y++)
        for (int z = 0; z < 2; z++) {
          vec3 g = vec3(float(x), float(y), float(z)) - 1.0 + half8;
          vec3 o = wH3(ci + g + sd * 27.0);
          float u = o.x * o.y;
          float R = 0.13 + 0.37 * u * u;
          q = min(q, length(g + o - cf) / R);
        }
      }
      /* the bowl is shadowed and the rim is fresh material thrown up out of
         it, so one is darker than the ground and the other brighter */
      float bowl = 1.0 - smoothstep(0.0, 0.92, q);
      float rim  = smoothstep(0.78, 0.97, q) * (1.0 - smoothstep(0.97, 1.14, q));
      /* ---- and the shape of it ----
         A crater drawn as a change of colour is a stain. What the eye
         actually recognises is the shading on a bowl and the shadow under a
         rim, so the profile below is a height and the normal is bent by it:
         a floor well under the plain, a wall climbing to a rim raised above
         it, and the ejecta blanket falling away outside. That is the
         measured profile of a simple crater, and it is why a terminator
         crossing a cratered surface is the most legible thing in astronomy.
         The fine term is regolith \u2014 the metre of broken rock every airless
         surface is buried under, because nothing has ever swept it away. */
      float grain = fine ? wNoise(nd * 11.0 + sd * 5.0) : 0.5;
      mH = fine ? (1.0 - bowl) * 0.72 + rim * 0.55 + grain * 0.06 : 0.0;
      alb = vec3(0.128) * (0.80 + 0.40 * grain);
      alb *= 1.0 - bowl * 0.42;
      /* a fresh rim is excavated rock that has not been darkened by four
         billion years of space weathering yet, and it is genuinely brighter
         than the plain \u2014 Copernicus and its rays against the mare */
      alb += vec3(0.085) * rim;
      /* and the maria: low ground flooded long ago and darker than the
         highlands around it, which is the other half of every bare surface
         anyone has ever looked at */
      alb *= 1.0 - smoothstep(0.54, 0.63, wFbm3(nd * 1.6 + sd * 61.0)) * 0.45;
      mRock = 1.0;
    }
    /* The folder colour is what the legend promises, and a world still has
       to say which system it belongs to. It rides as a tint over the world's
       own albedo rather than as the paint \u2014 a third of the way, which is
       enough to tell two systems apart at a glance and not enough to turn a
       giant's belts into a monochrome. The rest of the folder's identity is
       carried where it always was: in the halo, and in the lit gradient
       below. */
    /* ---- and the folder's colour is not applied here ----
       Which looks like an omission and is the opposite of one. A body's
       folder colour already arrives as the colour of the *light*: the star
       that lights it is its own folder's star and carries that folder's hue
       \u2014 see starLit, and the note there about a planet's day side matching
       the thing lighting it. Tinting the albedo as well would count one fact
       twice, and multiplying an albedo by a saturated cyan does not tint it
       anyway: it deletes the red channel, which takes a giant's cream and
       brown to grey-green and a rock's grey to navy.

       So the division is the one every photograph makes. What a surface owns
       is its albedo. What a system owns is its light. */
    mTint = diffuseColor.rgb;
    diffuseColor.rgb = alb;
  }`),n.fragmentShader=n.fragmentShader.replace("#include <output_fragment>",`  {
    vec3 nn2 = normalize(normal);
    float dp = dot(nn2, sDir);
    float day = smoothstep(-0.45, 0.85, dp);
    float lit = day * day * sInt * vStarCol.a;
    outgoingLight += mix(mTint, vStarCol.rgb, 0.34) * sTint * lit * 0.17;
    float edge = pow(1.0 - max(dot(nn2, normalize(vViewPosition)), 0.0), 4.0);
    outgoingLight += mix(mTint, vec3(1.0), 0.45) * edge * smoothstep(-0.15, 0.6, dp)
                     * sInt * vStarCol.a * 0.85;
    if (mWater > 0.01) {
      vec3 hv = normalize(sDir + normalize(vViewPosition));
      float sp = pow(max(dot(nn2, hv), 0.0), 120.0);
      outgoingLight += vStarCol.rgb * sTint * sp * mWater * sInt * vStarCol.a * 1.35;
    }
    if (mRock > 0.5) {
      float ph = dot(sDir, normalize(vViewPosition));
      outgoingLight *= 1.0 + 0.95 * exp(-(1.0 - ph) * 55.0);
    }
  }
  outgoingLight += mix(vec3(0.42, 0.52, 1.0), vec3(1.0, 0.42, 0.62), 0.22)
                   * mGlow * 0.85;
#include <output_fragment>`)}let zu=[.068,.006,0],$o=null,ea=null,Ai=null,Pd=null;function AM(){Ai=new Float32Array(Math.max(1,G)*4),Pd=new Uint8Array(Math.max(1,G));for(let n=0;n<G;n++){let a=ws((Ae[n]?Ae[n].p:"")+"#r"),l=bt&&bt[n]&&bt[n].kind==="moon"?1:0;Pd[n]=l;let c=l?.2:1;Ai[n*4]=((a&255)/255-.5)*.62*c,Ai[n*4+1]=((a>>>8&255)/255-.5)*.42*c,Ai[n*4+2]=(a>>>16&1023)/1024*6.2831853,Ai[n*4+3]=48e-6*Math.pow(Math.max(.5,tt[n]||3)/4,.38)}}let Bm=new w.Euler;function Gu(n,a){if(!Ai||n<0||n>=G)return a.set(0,0,0,1),a;let l=Pd&&Pd[n]?Ai[n*4+2]+(Oi?Oi[n]:0):Ai[n*4+2]+rn*Ai[n*4+3];return Bm.set(Ai[n*4],l,Ai[n*4+1]),a.setFromEuler(Bm)}function Um(n,a,l){let c=Ae[n]||{},u=ws((c.p||"")+"#m");a[l]=(u&4095)/4096,a[l+1]=(u>>>12&1023)/1024;let m=Math.log(1+(c.inb|0))*1.55+Math.log(1+(c.w||0)/120)*.7;a[l+2]=5+Math.min(9,Math.round(m*1.4))+(u>>>22&3);let h=bt&&bt[n]?bt[n].kind:"wiki";a[l+3]=h==="moon"||h==="spiral"||h==="shell"?2:m>=3.6?0:1}let bs=`
#ifdef USE_INSTANCING
attribute float aSeed;
attribute vec3 aCore;
attribute vec3 aEdge;
attribute float aAlpha;
#endif
uniform vec3 uCore; uniform vec3 uEdge;
varying vec3 vN; varying vec3 vE; varying vec3 vQ;
/* the raw object position, which the chromosphere and the prominences read:
   they compile against this same vertex shader and want the sphere's own
   coordinate rather than the seeded one the photosphere samples at */
varying vec3 vP;
varying vec3 vCore; varying vec3 vEdge;
varying float vSeed; varying float vA;
void main(){
  vP = position;
  vec3 p = normalize(position);
#ifdef USE_INSTANCING
  vSeed = aSeed; vCore = aCore; vEdge = aEdge; vA = aAlpha;
#else
  vSeed = 0.0; vCore = uCore; vEdge = uEdge; vA = 1.0;
#endif
  /* about the spin axis, so what changes between two stars is which side of
     itself each is showing and not where its equator is */
  float ca = cos(vSeed * 6.2831853), sa = sin(vSeed * 6.2831853);
  vQ = vec3(p.x * ca - p.z * sa, p.y, p.x * sa + p.z * ca);
#ifdef USE_INSTANCING
  vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  /* the instance carries the rotation, so the outward direction has to go
     through it before the normal matrix \u2014 and the scale is uniform on every
     one of these, which is what lets the same mat3 serve for both */
  vN = normalize(normalMatrix * mat3(instanceMatrix) * p);
#else
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  /* the geometry is a sphere about its own origin, so the outward direction
     is the position \u2014 no dependence on whatever normals the subdivision left */
  vN = normalize(normalMatrix * p);
#endif
  vE = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,kd=`
float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float noise(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i),                 hash(i + vec3(1,0,0)), f.x),
                 mix(hash(i + vec3(0,1,0)),    hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)),    hash(i + vec3(1,0,1)), f.x),
                 mix(hash(i + vec3(0,1,1)),    hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++){ s += a * noise(p); p *= 2.03; a *= 0.5; }
  return s;
}
/* the star turns, and the things that belong to the star turn with it: the
   spots, the streamers, the loops. Granulation does not \u2014 it boils in place.

   And it does not turn as one piece. A star is a gas, so there is nothing to
   make one latitude keep step with another, and the Sun's equator goes round
   in 24.5 days while its poles take 34. The law is measured and fitted:

     Omega(phi) = A + B sin\xB2phi + C sin\u2074phi

   with A = 14.713, B = -2.396, C = -1.787 degrees a day (Snodgrass and
   Ulrich, 1990). Divided through by A that is the factor below, one at the
   equator and 0.716 at the pole.

   This is not a detail. Differential rotation is *why* a star has spots at
   all: it drags the frozen-in magnetic field round faster at the equator
   than at the poles, winding a poloidal field into a toroidal one turn by
   turn until the tubes are strong enough to become buoyant and break the
   surface, which is what a sunspot is. Drawing spots on a rigidly rotating
   ball is drawing the effect without the cause \u2014 and it also looks wrong,
   because the one thing a long timelapse of the Sun shows is the high
   latitudes falling behind. */
float omega(float y){
  float s2 = y * y;
  return 1.0 - 0.1629 * s2 - 0.1215 * s2 * s2;
}
vec3 spin(vec3 q, float a){
  float c = cos(a), s = sin(a);
  return vec3(q.x * c - q.z * s, q.y, q.x * s + q.z * c);
}
vec3 spinDiff(vec3 q, float a){ return spin(q, a * omega(q.y)); }`,Vu=`
uniform float uTime; uniform float uPainted; uniform float uNear;
/* ---- how brightly this star burns, which is not the same as how opaque ----
   SYSTEM GLOW used to arrive as the disc's alpha, and a star turned down that
   way does not get dimmer: it gets see-through, and the nebula behind it
   comes up through the photosphere. What alpha is for here is the legend \u2014
   a system switched off has to be able to take its star with it \u2014 and what
   brightness is for is brightness. */
uniform float uBright;
/* fed by the vertex shader from a uniform on the hub and from an instanced
   attribute on every folder star \u2014 see SUN_V */
varying vec3 vCore; varying vec3 vEdge;
varying float vSeed; varying float vA;
varying vec3 vN; varying vec3 vE; varying vec3 vQ;
float sT;
${kd}
void main(){
  /* 137 is only a number with no factors in common with anything below:
     what it has to do is put two stars at different points of their own
     cycles rather than at the same one. */
  sT = uTime + vSeed * 137.0;
  vec3 uCore = vCore, uEdge = vEdge;
  /* mu, the cosine between the surface and the line of sight: 1 in the middle
     of the disc, 0 at the limb */
  float mu = clamp(dot(normalize(vN), normalize(vE)), 0.0, 1.0);
  /* The linear law, I(mu) = 1 - u(1 - mu), which is what limb darkening is
     actually measured and tabulated as; u is near 0.6 for our own sun in
     visible light and is pushed to 0.80 here because this disc is a few
     hundred pixels across rather than half a degree of sky.

     A power law was tried first \u2014 pow(mu, 0.55) \u2014 and it is the wrong shape.
     mu is not the radius: it is sqrt(1 - r\xB2), so it stays above 0.85 across
     the whole inner half of the disc and then falls off a cliff. Any function
     of mu that is gentle near 1 therefore puts the entire visible gradient
     into the last few per cent of the radius, and the disc reads flat with a
     thin dark ring \u2014 which is exactly what it did. Linear in mu spends the
     gradient across the face, where it can be seen. */
  float ld = 1.0 - 0.80 * (1.0 - mu);

  /* Granulation, drawn as the *lanes* and not as the cells.

     Convection on a star is a honeycomb: rising gas fills almost the whole
     surface and it is bright, and the thin network of cooler gas sinking back
     down between the cells is dark. So the face is mostly light with a dark
     web on it \u2014 and taking the noise field directly gives the opposite
     impression, broad bright blobs next to broad dark blobs of the same size,
     which reads as a bruised moon. That is what the first attempt looked like.

     A level set of a noise field \u2014 the places where it passes through its own
     middle \u2014 is a set of thin closed curves, and a field of them is exactly
     that honeycomb, for one noise call. Granulation also turns over in place
     rather than being carried round, so the sample point drifts through the
     field instead of the sphere spinning under it.

     The width of the level set and how dark it goes are the two numbers that
     decide whether this is granulation or brain coral: a wide, high-contrast
     lane is a vein, and the first pass at these had both. Thin and shallow. */
  /* already unit, already turned to this star's own longitude */
  vec3 q = vQ;
  /* Domain warp, which is the difference between a honeycomb and granulation.
     A level set of an unwarped noise field gives cells that are all the same
     size and all the same roundness, and a regular tiling on a star is as
     much of a tell as the wireframes were. Displacing the sample point by a
     slower copy of the same field stretches the cells along the flow, so they
     come out uneven, elongated near the lanes they are draining into, and
     never twice alike.

     The amplitude is small and the warp field is nearly as fine as the thing
     it is warping, and both numbers had to come down to get there. A warp
     that is broad and strong does not distort cells, it *transports* them:
     the level set stops closing into a honeycomb and turns into long
     meandering veins across the whole face \u2014 marble, which is the same
     failure as the brain coral by another route. Warping by a shade under a
     cell's own width is the most that still reads as a cell. */
  vec3 w = vec3(noise(q * 9.0 + vec3(0.0, sT * 0.031, 0.0)),
                noise(q * 9.0 + vec3(19.3, 0.0, sT * 0.026)),
                noise(q * 9.0 + vec3(0.0, 7.7, sT * 0.023))) - 0.5;
  vec3 qg = q + w * 0.075;
  /* Frequency is the difference between granulation and a net. Seventeen
     cells across the sphere is about ten across the disc, and ten cells the
     width of a fingernail apiece are not granules \u2014 they are a pattern, and
     the eye reads a pattern as decoration on a ball rather than as the ball's
     own material. The real ratio is nearer a thousand granules across the
     disc; the two scales here go as fine as the noise can be sampled per
     fragment without sparkling, which lands the primary web at a size the eye
     reads as texture and not as motif. */
  float g1 = noise(qg * 34.0 + vec3(0.0, sT * 0.055, 0.0));
  float g2 = noise(qg * 74.0 - vec3(sT * 0.080, 0.0, sT * 0.050));
  /* Supergranulation: the same honeycomb three times the size and a fifth of
     the contrast. The photosphere has both, on scales an order apart, and one
     scale alone is what makes a procedural surface read as a texture \u2014 the
     eye finds the repeat because there is only one thing to find. */
  float g0 = noise(qg * 6.2 + vec3(sT * 0.013, 0.0, 0.0));
  float lane  = 1.0 - smoothstep(0.0, 0.11, abs(g1 - 0.5));
  /* The finest scale is dropped along the limb rather than drawn there. At a
     grazing angle a whole cell falls inside one fragment, and sampling a
     high-frequency field per pixel across that is not detail, it is a band of
     sparkle that crawls as the camera moves \u2014 the classic shimmer, and the
     more so under bloom. Fading it out with mu costs nothing that can be
     seen: the limb is where the darkening owns the picture anyway. */
  float fine  = (1.0 - smoothstep(0.0, 0.15, abs(g2 - 0.5)))
              * smoothstep(0.0, 0.28, mu);
  float super = 1.0 - smoothstep(0.0, 0.27, abs(g0 - 0.5));
  /* a slow unevenness across the whole face, so the web is not a uniform
     texture laid over a uniform ball */
  float broad = noise(q * 3.4 + vec3(sT * 0.020, 0.0, sT * 0.030));
  float cell = 1.03 - 0.19 * lane - 0.06 * fine - 0.045 * super
                    + 0.10 * (broad - 0.5);

  /* ---- sunspots ----
     The one feature of the sun a person can name without being an astronomer,
     and the disc had none. They are not scattered at random: they belong to
     two bands either side of the equator \u2014 the poles never have them and the
     equator itself rarely does \u2014 and each is a dark umbra inside a lighter,
     visibly *fibrous* penumbra. The penumbra is what makes a spot read as a
     hole in a boiling surface rather than as a smudge on a ball, so it gets
     its own high-frequency break-up. A slow rotation carries them, which is
     also the only cue on screen that the star is turning at all. */
  vec3 qr = spinDiff(q, sT * 0.021);
  float lat  = abs(qr.y);
  /* ---- the butterfly ----
     The two bands are not fixed. A cycle opens with spots appearing around
     thirty degrees either side of the equator and closes with the last of
     them at eight, and there are most of them halfway through \u2014 plot
     latitude against time for a century and the result is a row of wings,
     which is what the diagram has been called since Maunder drew it in
     1904. Both halves of that are here: the band walks down toward the
     equator over the cycle, and the number of spots rises and falls with
     it, to almost nothing at minimum.

     The clock is compressed, and it has to be said plainly. This star
     already turns in about half an hour rather than in twenty-seven days,
     so every period on it is a compression; the cycle is compressed harder
     still, to some fourteen rotations rather than a hundred and forty
     eight, because a butterfly that took three days of real time to open
     would be a constant nobody could ever catch moving. */
  float cyc  = fract(sT * 0.00024);
  float c0   = mix(0.52, 0.14, cyc);
  float amp  = 0.06 + 0.94 * pow(sin(cyc * 3.14159265), 1.4);
  float bl   = (lat - c0) / 0.155;
  float band = exp(-bl * bl) * amp;
  float grp  = fbm(qr * 2.7 + vec3(0.0, sT * 0.004, 0.0));
  float pen  = smoothstep(0.545, 0.640, grp) * band;
  float umb  = smoothstep(0.605, 0.665, grp) * band;
  pen *= 0.72 + 0.42 * noise(qr * 44.0);

  /* ---- faculae ----
     Bright patches that show only near the limb \u2014 they lie in the magnetic
     network, in the lanes, and they are visible there and not in the middle
     of the disc because at a shallow angle you are seeing down the side of a
     hot wall. Which means the same term that darkens the edge has something
     brightening it, and that quarrel across the limb is a good part of why a
     photograph of the sun does not look like an airbrushed ball. */
  float fac = lane * (1.0 - smoothstep(0.05, 0.62, mu)) * (1.0 - clamp(pen, 0.0, 1.0));

  /* The colour follows the *angle*, not the brightness. Mixing by the lit
     value instead made every dark lane in the middle of the disc go amber, as
     though the cool gas were somewhere other than where it is: the limb is
     cooler because you are seeing a shallower layer there, and a lane is
     dimmer because the gas in it is sinking. Two different facts, and only one
     of them is about temperature. */
  vec3 tint = mix(uEdge, uCore, pow(mu, 0.85));
  /* a spot is cooler gas, so it goes the way the limb goes and then further:
     down the same amber into rust. Tinting rather than only darkening is what
     stops it looking like a grey sticker. */
  tint = mix(tint, tint * vec3(0.94, 0.60, 0.34), clamp(pen, 0.0, 1.0));

  /* The middle of the disc is meant to clip and the rest of it is not. A star
     should saturate somewhere \u2014 that is what makes it read as a source rather
     than as a lit ball \u2014 but at 1.16, with the old flat falloff, it saturated
     everywhere and every term above was computed and thrown away by the
     clamp.

     1.14 rather than 1.22, now that there is something to lose. The extra
     stop bought nothing but a wider white hole in the middle, and it took the
     granulation, the faculae and the near edge of every spot with it \u2014 the
     terms are all multiplicative, so anything past the clamp is not "bright",
     it is simply not drawn. The disc still saturates; it just does it over
     the inner quarter instead of the inner half. */
  float v = ld * cell * 1.14;
  /* An umbra is about a fifth of the photosphere's brightness, and the floor
     here says so rather than letting the two terms drive it to black: a spot
     that reaches zero is a hole punched in the star, and the thing that makes
     one look real is that you can still see it is made of the same gas. */
  v *= clamp(1.0 - 0.55 * pen - 0.30 * umb, 0.15, 1.0);
  v += fac * 0.30;
  /* a system switched off in the legend has to be able to take its star
     with it, and an opaque disc cannot be dimmed */
  if (vA < 0.003) discard;
  if (uPainted > 0.5) {
    /* the painted sky's sun: a boiling plasma, large flows under fine grain,
       which settles to a bright disc from far off (uNear) */
    vec3 wq = q + (vec3(fbm(q * 3.1 + sT * 0.012), fbm(q * 3.1 + 17.0), fbm(q * 3.1 + 31.0 - sT * 0.010)) - 0.47) * 0.55;
    float big = fbm(wq * 4.2 + vec3(0.0, sT * 0.016, 0.0));
    float mid = fbm(wq * 15.0 - vec3(sT * 0.030, 0.0, 0.0));
    float gr  = fbm(q * 52.0 + vec3(0.0, sT * 0.06, 0.0));
    float h = 0.50 * smoothstep(0.24, 0.70, big) + 0.32 * smoothstep(0.22, 0.72, mid) + 0.18 * smoothstep(0.20, 0.75, gr);
    h = clamp(h * 1.12 - 0.42 * clamp(pen + umb * 0.7, 0.0, 1.0) + fac * 0.14, 0.0, 1.0);
    h *= 0.52 + 0.48 * mu;
    vec3 hot = mix(vec3(0.36, 0.055, 0.010), vec3(0.93, 0.30, 0.045), smoothstep(0.02, 0.38, h));
    hot = mix(hot, vec3(1.0, 0.62, 0.17), smoothstep(0.32, 0.62, h));
    hot = mix(hot, vec3(1.0, 0.90, 0.62), smoothstep(0.58, 0.95, h));
    hot += vec3(1.0, 0.42, 0.12) * pow(1.0 - mu, 5.0) * 0.45;
    hot = mix(mix(vec3(1.0, 0.72, 0.36), vec3(1.0, 0.94, 0.80), pow(mu, 0.7)) * 1.15, hot * 1.08, uNear);
    gl_FragColor = vec4(hot, vA);
    return;
  }
  gl_FragColor = vec4(pow(clamp(tint * v * uBright, 0.0, 1.0), vec3(0.4545)), vA);
}`,zm=`
uniform vec3 uCol; uniform float uAmt; uniform float uTime;
varying vec3 vN; varying vec3 vE; varying vec3 vP;
${kd}
void main(){
  vec3 q = normalize(vP);
  float f = 1.0 - abs(dot(normalize(vN), normalize(vE)));
  /* Spicules. The chromosphere is not a layer, it is a forest \u2014 hundreds of
     thousands of jets standing off the limb, each a few hundred kilometres
     across and each lasting minutes. Drawn as an even ring it comes out as a
     pencil line round the disc, which is the one shape it never has. Breaking
     the alpha with a fast, fine field turns that line into a fringe, and the
     motion is quick because a spicule's whole life is quick. */
  float sp = 0.70 + 0.54 * noise(q * 42.0 + vec3(0.0, uTime * 0.34, 0.0));
  float a = pow(f, 3.4) * uAmt * sp;
  if (a < 0.002) discard;
  gl_FragColor = vec4(pow(uCol * (0.55 + f * 0.75), vec3(0.4545)), a);
}`,TM=`
uniform vec3 uCol; uniform float uAmt; uniform float uTime;
varying vec3 vN; varying vec3 vE; varying vec3 vP;
${kd}
void main(){
  float f = 1.0 - abs(dot(normalize(vN), normalize(vE)));
  float ring = smoothstep(0.66, 0.99, f);
  if (ring < 0.003) discard;
  /* the same shear the spots ride, because a prominence is held out along
     the same field the shear is winding up \u2014 the two would drift apart
     within one rotation if only one of them knew about it */
  vec3 qr = spinDiff(normalize(vP), uTime * 0.021);
  float m = fbm(qr * 3.3 + vec3(0.0, uTime * 0.010, 0.0));
  float loop = smoothstep(0.600, 0.760, m);
  /* fibrous along its length, the way a loop is a bundle of threads */
  loop *= 0.50 + 0.80 * noise(qr * 26.0 + vec3(uTime * 0.09, 0.0, 0.0));
  float a = ring * loop * uAmt;
  if (a < 0.003) discard;
  gl_FragColor = vec4(pow(uCol * (0.90 + ring * 0.90), vec3(0.4545)), a);
}`;(function(){let l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d"),u=.255,m=be=>.0532*Math.pow(be,-2.5)+1.425*Math.pow(be,-7)+2.565*Math.pow(be,-17),h=.32,y=Math.pow(m(1),h),b=Math.pow(m(1/u),h),T=[[9,.7,.42],[13,2.3,.3],[17,4.1,.2],[23,1.2,.13]],L=c.createImageData(256,256),A=L.data;for(let be=0;be<256;be++){let Re=(be+.5)/256*2-1;for(let Se=0;Se<256;Se++){let ge=(Se+.5)/256*2-1,De=Math.sqrt(ge*ge+Re*Re),re=(be*256+Se)*4;if(De>=1){A[re+3]=0;continue}let xe=Math.max(1,De/u),ve=(Math.pow(m(xe),h)-b)/(y-b);if(!(ve>0)){A[re+3]=0;continue}let Le=Math.atan2(Re,ge),je=0;for(let Bt=0;Bt<T.length;Bt++){let Lt=Math.cos(Le*T[Bt][0]+T[Bt][1]);je+=T[Bt][2]*(Lt>0?Lt*Lt*Lt*Lt*Lt*Lt:0)}let Be=Math.min(1,Math.max(0,(xe-1.04)/.85));ve*=1+Be*(je*1.9-.42);let qe=Math.min(1,Math.max(0,(De-.84)/.16));ve*=1-qe*qe*(3-2*qe);let $e=Math.round(Math.min(1,Math.max(0,ve))*242);if(!$e){A[re+3]=0;continue}let xt=Math.min(1,(xe-1)/1.6);A[re]=255,A[re+1]=Math.round(246+xt*6),A[re+2]=Math.round(228+xt*26),A[re+3]=$e}}c.putImageData(L,0,0);let D=new w.CanvasTexture(l);D.minFilter=w.LinearFilter,Dn=new w.Sprite(new w.SpriteMaterial({map:D,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:w.AdditiveBlending,opacity:.85})),Dn.scale.setScalar(260),Dn.renderOrder=2,Dn.visible=!1,yt.add(Dn);let O=512,X=document.createElement("canvas");X.width=X.height=O;let W=X.getContext("2d"),B=W.createImageData(O,O),$=B.data,se=O/2,P=10/(14*14*14)+5/(14*14)+.0025,K=10/(.9*.9*.9)+5/(.9*.9)+.0025-P;for(let be=0;be<O;be++)for(let Re=0;Re<O;Re++){let Se=(Re-se)/se,ge=(be-se)/se,De=Math.sqrt(Se*Se+ge*ge),re=0;if(De<1){let ve=Math.max(.315,De*14);re=((Be=>10/(Be*Be*Be)+5/(Be*Be)+.0025)(ve)-P)/K,re=re>0?Math.pow(re,.42):0,re+=.03*Math.exp(-Math.pow((De-.46)*7,2));let je=Math.min(1,Math.max(0,(De-.8)/.2));re*=1-je*je*(3-2*je)}let xe=(be*O+Re)*4;$[xe]=255,$[xe+1]=240-Math.min(88,De*92),$[xe+2]=214-Math.min(150,De*168),$[xe+3]=Math.max(0,Math.min(255,re*255))|0}W.putImageData(B,0,0);let ce=new w.CanvasTexture(X);ce.minFilter=w.LinearFilter,An=new w.Sprite(new w.SpriteMaterial({map:ce,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:w.AdditiveBlending,opacity:0})),An.scale.setScalar(600),An.renderOrder=4,An.visible=!1,yt.add(An);let _e=256,ke=document.createElement("canvas");ke.width=ke.height=_e*2;let oe=ke.getContext("2d");oe.translate(_e,_e);let Ce=46;for(let be=0;be<Ce;be++){let Re=be/Ce*C,Se=(Math.sin(be*2.31)+Math.sin(be*.73)+Math.sin(be*5.7)*.4)/2.4,ge=_e*(.34+.62*Math.pow(Math.abs(Se),.85)),De=.01+.02*Math.abs(Math.sin(be*1.7)),re=oe.createLinearGradient(0,0,Math.cos(Re)*ge,Math.sin(Re)*ge);re.addColorStop(0,"rgba(255,240,205,0.42)"),re.addColorStop(.22,"rgba(255,206,138,0.16)"),re.addColorStop(.6,"rgba(255,164,86,0.045)"),re.addColorStop(1,"rgba(255,140,60,0)"),oe.fillStyle=re,oe.beginPath(),oe.moveTo(0,0),oe.lineTo(Math.cos(Re-De)*ge,Math.sin(Re-De)*ge),oe.lineTo(Math.cos(Re)*ge*1.04,Math.sin(Re)*ge*1.04),oe.lineTo(Math.cos(Re+De)*ge,Math.sin(Re+De)*ge),oe.closePath(),oe.fill()}let Me=new w.CanvasTexture(ke);Me.minFilter=w.LinearFilter,Yn=new w.Sprite(new w.SpriteMaterial({map:Me,transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:w.AdditiveBlending,opacity:.6})),Yn.scale.setScalar(420),Yn.renderOrder=2,Yn.visible=!1,yt.add(Yn)})();let Ms=null;function LM(){if(Ms)return Ms;let n=256,a=document.createElement("canvas");a.width=a.height=n;let l=a.getContext("2d"),c=l.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return[[0,0],[.543,0],[.547,.16],[.6,.2],[.67,.24],[.676,.72],[.72,.95],[.775,.86],[.82,.97],[.856,.88],[.862,.1],[.886,.08],[.894,.66],[.94,.61],[.973,.56],[.9765,.06],[.98,.58],[.997,.44],[1,0]].forEach(([m,h])=>c.addColorStop(m,`rgba(255,255,255,${h})`)),l.fillStyle=c,l.fillRect(0,0,n,n),Ms=new w.CanvasTexture(a),Ms.minFilter=w.LinearFilter,Ms}function Hu(n,a){let l=new w.MeshBasicMaterial(Object.assign({color:16777215,transparent:!0,opacity:1},n));return l.onBeforeCompile=c=>{c.vertexShader=`attribute float aAlpha;
varying float vStarA;
`+(a?`varying float vFres;
`:"")+c.vertexShader.replace("void main() {",`void main() {
	vStarA = aAlpha;`),a&&(c.vertexShader=c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
	vec3 sNrm = normal;
#ifdef USE_INSTANCING
	sNrm = mat3( instanceMatrix ) * sNrm;
#endif
	vFres = 1.0 - abs( dot( normalize( normalMatrix * sNrm ),
	                       normalize( -mvPosition.xyz ) ) );`)),c.fragmentShader=`varying float vStarA;
`+(a?`varying float vFres;
`:"")+c.fragmentShader.replace("vec4 diffuseColor = vec4( diffuse, opacity );",`vec4 diffuseColor = vec4( diffuse, opacity * vStarA );
	if ( diffuseColor.a < 0.002 ) discard;`+(a?`
	float sHot = pow( 1.0 - vFres, 0.55 );
	diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 1.0 ), sHot );
	diffuseColor.rgb *= 1.0 + sHot * sHot * 1.9;`:""))},l.customProgramCacheKey=()=>a?"starHot":"starAlpha",l}let Tn=null;function RM(){if(Tn)return Tn;let n=768,a=n/2,l=.4,c=l*(46/22),u=document.createElement("canvas");u.width=u.height=n;let m=u.getContext("2d"),h=m.createImageData(n,n),y=h.data,b=new Float32Array(n*n*3),T=1e-6,L=(se,P)=>Math.exp(-(se*se)/(2*P*P)),A=se=>se<0?0:se>1?1:se,D=(se,P)=>Math.max(.34,.78+.46*(.54*Math.sin(se*1+P)+.29*Math.sin(se*2.3+P*1.7+1.1)+.17*Math.sin(se*4.1-P*.9+2.7))),O=(se,P)=>.7+.3*D(se,P),X=(se,P)=>.84+.22*Math.sin(se*17+P*41)+.13*Math.sin(se*31-P*23+2),W=[0,0,0],B=(se,P)=>{if(se=A(se),W[0]=1,W[1]=.4+.6*A((se-.02)/.38),W[2]=.14+.86*A((se-.1)/.48),P){let K=A((se-.66)/.34);W[0]-=.74*K,W[1]-=.24*K}return W};for(let se=0;se<n;se++){let P=(se-a)/a;for(let K=0;K<n;K++){let ce=(K-a)/a,_e=Math.sqrt(ce*ce+P*P);if(_e>=1)continue;let ke=(se*n+K)*3,oe=0,Ce=0,Me=0,be=(ve,Le)=>{oe+=ve*Le[0],Ce+=ve*Le[1],Me+=ve*Le[2]},Re=Math.atan2(P,ce),Se=_e>1e-4?-P/_e:0,ge=D(Re,0),De=X(Re,_e),re=_e-l;{let ve=.0155*(.8+.38*D(Re,2.2)),Le=L(re,ve)*(re<0?.34:1);re>0&&(Le+=.17*Math.exp(-re/.14)),Le*=.46*ge*De,Le>.002&&be(Le,B((re+.016)/.052,!1))}{let ve=L(re,.019)*Math.pow(A(Se),5)*.6*ge;ve>.002&&be(ve,B((re+.02)/.062,!1));let Le=L(re,.025)*Math.pow(A(-Se),6)*.28*ge;Le>.002&&be(Le,B((re+.024)/.07,!1))}{let ve=Math.min(Math.abs(Re),Math.abs(Math.abs(Re)-Math.PI)),Le=Math.abs(Re)<Math.PI*.5,je=D(Le?.6:3.4,1.3),Be=L(ve,.145)*L(re,.028)*.84*je;if(Be>.002&&be(Be,B((re+.02)/.075,!1)),re>0){let qe=.4*L(ve,.082)*Math.exp(-re/.115)*je;qe>.002&&be(qe,B(.72+.28*A(re/.2),!0))}}{let ve=.024+.032*Math.abs(P),Le=L(ce,ve)*Math.max(0,1-Math.abs(P)/.94);Le=Le*Le*.92*O(P*3,4.1),Le>.002&&be(Le,[1,.93,.77])}{let ve=L(P,.012)*Math.max(0,1-Math.abs(ce)/.99)*.3*O(ce*2.6,5.7);ve>.002&&be(ve,[.93,.97,1])}{let ve=_e-c,Le=L(ve,.024)*(ve<0?.4:1)*.2*D(Re,3.9)*De;Le>.002&&be(Le,B((ve+.022)/.068,!1))}{let ve=Math.hypot(ce,P+c+.55)-.55,Le=L(ve,.016)*Math.pow(A(Se),2.4)*L(ce,.22)*.66*D(1.9,6.3);Le>.002&&be(Le,B(A(.5-ve/.042),!0))}if(oe+Ce+Me<1e-4)continue;b[ke]=oe,b[ke+1]=Ce,b[ke+2]=Me;let xe=Math.max(oe,Math.max(Ce,Me));xe>T&&(T=xe)}}for(let se=0;se<n;se++){let P=(se-a)/a;for(let K=0;K<n;K++){let ce=(K-a)/a,_e=Math.sqrt(ce*ce+P*P),ke=(se*n+K)*3,oe=(se*n+K)*4,Ce=b[ke],Me=b[ke+1],be=b[ke+2],Re=Math.max(Ce,Math.max(Me,be));if(Re<1e-4)continue;let Se=Re/T,ge=A((_e-.86)/.14);if(Se*=1-ge*ge*(3-2*ge),Se<.0016)continue;let De=1/Re;y[oe]=Math.min(255,Ce*De*255)|0,y[oe+1]=Math.min(255,Me*De*255)|0,y[oe+2]=Math.min(255,be*De*255)|0,y[oe+3]=Math.max(0,Math.min(255,Se*255))|0}}m.putImageData(h,0,0);let $=new w.CanvasTexture(u);return $.minFilter=w.LinearFilter,Tn=new w.Sprite(new w.SpriteMaterial({map:$,transparent:!0,depthWrite:!1,depthTest:!1,blending:w.AdditiveBlending,opacity:0})),Tn.scale.setScalar(600),Tn.renderOrder=5,Tn.visible=!1,yt.add(Tn),Tn}function Gm(){if(Yt=new w.Group,yt.add(Yt),yu=new w.Group,Yt.add(yu),am=[],Ue.length){let h=Ue.length,y=new w.IcosahedronGeometry(1,4),b=new w.IcosahedronGeometry(1.42,2),T=new w.RingGeometry(2.2,2.235,128),L=new w.RingGeometry(2.86,2.882,128),A=new Float32Array(h),D=new Float32Array(h*3),O=new Float32Array(h*3);md=new Float32Array(h).fill(1),gd=new Float32Array(h).fill(1),vd=new Float32Array(h).fill(1),xd=new Float32Array(h).fill(1),y.setAttribute("aAlpha",new w.InstancedBufferAttribute(md,1)),y.setAttribute("aSeed",new w.InstancedBufferAttribute(A,1)),y.setAttribute("aCore",new w.InstancedBufferAttribute(D,3)),y.setAttribute("aEdge",new w.InstancedBufferAttribute(O,3)),b.setAttribute("aAlpha",new w.InstancedBufferAttribute(gd,1)),T.setAttribute("aAlpha",new w.InstancedBufferAttribute(vd,1)),L.setAttribute("aAlpha",new w.InstancedBufferAttribute(xd,1)),ea=new w.ShaderMaterial({vertexShader:bs,fragmentShader:Vu,uniforms:{uTime:{value:0},uBright:{value:1},uCore:{value:new w.Color(1,1,1)},uEdge:{value:new w.Color(1,1,1)}},transparent:!0,depthWrite:!0}),Ho=new w.InstancedMesh(y,ea,h),Da=new w.InstancedMesh(b,Hu({side:w.BackSide,blending:w.AdditiveBlending,depthWrite:!1}),h),Fa=new w.InstancedMesh(T,Hu({side:w.DoubleSide,blending:w.AdditiveBlending,depthWrite:!1}),h),Pa=new w.InstancedMesh(L,Hu({side:w.DoubleSide,blending:w.AdditiveBlending,depthWrite:!1}),h),[Ho,Da,Fa,Pa].forEach(W=>{W.instanceMatrix.setUsage(w.DynamicDrawUsage),W.frustumCulled=!1,yu.add(W)});let X=1;Ue.forEach(W=>{(W.n|0)>X&&(X=W.n|0)}),Ue.forEach((W,B)=>{W.si=B,W.sR=W.R||(W.tier===0?8:5),W.sx=0,W.sy=0,W.rz=Math.random()*C,W.rx=Math.PI/2-(W.tier?.1:.36);let $=Math.log(1+(W.n|0))/Math.log(1+X),se=3400+$*$*3600;W.temp=se,A[B]=(ws(W.key||String(B))&4095)/4096;let P=Ba(se),K=Ba(se*.762);D[B*3]=P[0],D[B*3+1]=P[1],D[B*3+2]=P[2],O[B*3]=K[0],O[B*3+1]=K[1],O[B*3+2]=K[2];let ce=Lu(se);W.starCol=new w.Color(ce[0],ce[1],ce[2]),Da.setColorAt(B,W.color),Fa.setColorAt(B,W.color),Pa.setColorAt(B,W.color),W.op0={core:1,shell:.055,ring:.115,ring2:.055,glow:W.tier===0?1.05:.58},W.vis=1,am.push(W)}),[Ho,Da,Fa,Pa].forEach(W=>{W.instanceColor&&(W.instanceColor.needsUpdate=!0)})}Vo=null,cr=new w.Mesh(new w.IcosahedronGeometry((Ni||1200)+120,3),new w.MeshBasicMaterial({color:4216427,wireframe:!0,transparent:!0,opacity:.016,blending:w.AdditiveBlending,depthWrite:!1,side:w.DoubleSide})),cr.scale.y=.68,cr.visible=G>0,Yt.add(cr),no=function(){if(!G||!lr.length)return null;let y=lr[lr.length-1]*1.35,b=128,T=12,L=[],A=[],D=[.3,.62,.85],O=($,se,P,K,ce,_e)=>{L.push($,0,se,P,0,K),A.push(D[0]*ce,D[1]*ce,D[2]*ce,D[0]*_e,D[1]*_e,D[2]*_e)},X=lr.slice();X.push(y),X.forEach(($,se)=>{let P=se===X.length-1?.11:.2;for(let K=0;K<b;K++){let ce=K/b*C,_e=(K+1)/b*C;O(Math.cos(ce)*$,Math.sin(ce)*$,Math.cos(_e)*$,Math.sin(_e)*$,P,P)}});for(let $=0;$<T;$++){let se=$/T*C,P=Math.cos(se),K=Math.sin(se),ce=lr[0]*.28;O(P*ce,K*ce,P*y,K*y,.2,.02)}for(let $=0;$<36;$++){let se=$/36*C,P=Math.cos(se),K=Math.sin(se),ce=$%9===0?y*.045:y*.018;O(P*y,K*y,P*(y+ce),K*(y+ce),.24,.05)}let W=new w.BufferGeometry;W.setAttribute("position",new w.BufferAttribute(new Float32Array(L),3)),W.setAttribute("color",new w.BufferAttribute(new Float32Array(A),3));let B=new w.LineSegments(W,new w.LineBasicMaterial({vertexColors:!0,transparent:!0,opacity:.85,blending:w.AdditiveBlending,depthWrite:!1}));return B.frustumCulled=!1,B.visible=!!z.grid,Yt.add(B),B}();let n=`
varying vec3 vW;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,a=`
uniform vec3 uSun; uniform vec3 uCam; uniform vec3 uCol;
uniform float uR0, uR1, uAmt;
varying vec3 vW;
void main(){
  vec3 rel = vW - uSun;
  float r = length(rel);
  float x = r / uR0;
  /* the radial law, held off the star: inside 0.9 r0 the corona and the
     glare sprite are what a reader sees, and a sheet running to r^-2.3
     under them is a white hole */
  float rad = pow(max(x, 0.35), -2.3);
  float hole = smoothstep(0.30, 1.0, x);
  float edge = 1.0 - smoothstep(uR1 * 0.55, uR1, r);
  vec3 toCam = normalize(uCam - vW);
  vec3 toSun = normalize(uSun - vW);
  /* c = 1: the star is behind the camera, the dust is seen full and lit
     from the front. c = -1: the star is beyond the dust, seen through it. */
  float c = clamp(dot(toCam, toSun), -1.0, 1.0);
  /* Henyey\u2013Greenstein with the scattering angle's cosine, which is -c: the
     light came *from* the star and leaves *toward* the camera */
  float g = 0.55;
  float fwd = (1.0 - g * g) / pow(1.0 + g * g + 2.0 * g * c, 1.5);
  /* the gegenschein: a backscatter peak a few degrees across */
  float back = 0.55 * exp(-(1.0 - c) * 28.0);
  float ph = 0.28 + 0.12 * fwd + back;
  float I = rad * hole * edge * ph * uAmt;
  gl_FragColor = vec4(uCol * I, 1.0);
}`;if(io=function(){if(!G||!lr.length||ct<0)return null;let y=lr[0]*.34,b=lr[lr.length-1]*1.15,T=new w.PlaneGeometry(b*2,b*2,1,1);T.rotateX(-Math.PI/2);let L=new w.ShaderMaterial({uniforms:{uSun:{value:new w.Vector3},uCam:{value:new w.Vector3},uCol:{value:new w.Color(1,.9,.76)},uR0:{value:y},uR1:{value:b},uAmt:{value:0}},vertexShader:n,fragmentShader:a,transparent:!0,depthWrite:!1,depthTest:!0,side:w.DoubleSide,blending:w.AdditiveBlending}),A=new w.Mesh(T,L);return A.frustumCulled=!1,A.renderOrder=-2,Yt.add(A),A}(),function(){let y=Ue.length;if(!y){Bi=Mi=null;return}let b=new Float32Array(y*3),T=new Float32Array(y),L=new Float32Array(y*3),A=new Float32Array(y);Ue.forEach((P,K)=>{P.pos.toArray(b,K*3),P.gz0=P.R*(P.tier===0?17:10),T[K]=P.gz0,A[K]=P.tier===0?.85:.5,P.color.clone().lerp(new w.Color(16777215),.44).toArray(L,K*3)});let D=new w.BufferGeometry;D.setAttribute("position",new w.BufferAttribute(b,3)),D.setAttribute("aSize",new w.BufferAttribute(T,1)),D.setAttribute("aColor",new w.BufferAttribute(L,3)),D.setAttribute("aAlpha",new w.BufferAttribute(A,1)),ql(D,y),Bi=new w.Points(D,gr(600,.07,.62)),Bi.material.uniforms.uMinPx.value=3.2,Bi.frustumCulled=!1,Yt.add(Bi);let O=3,X=new Float32Array(y*O*3),W=new Float32Array(y*O),B=new Float32Array(y*O*3),$=new Float32Array(y*O);Ue.forEach((P,K)=>{P.hzA=P.oA0*2.7+K*1.9;let ce=P.reachA!==void 0?P.reachA+P.reachB*z.gap:P.reach||120,_e=P.color.clone().lerp(new w.Color(4880584),.22);for(let ke=0;ke<O;ke++){let oe=K*O+ke;P.pos.toArray(X,oe*3),W[oe]=P.tier===0?ce*(ke?3.4:5):0,$[oe]=0,_e.toArray(B,oe*3)}});let se=new w.BufferGeometry;se.setAttribute("position",new w.BufferAttribute(X,3)),se.setAttribute("aSize",new w.BufferAttribute(W,1)),se.setAttribute("aColor",new w.BufferAttribute(B,3)),se.setAttribute("aAlpha",new w.BufferAttribute($,1)),ql(se,y*O),Mi=new w.Points(se,gr(600,0,0)),Mi.frustumCulled=!1,Mi.renderOrder=-1,Yt.add(Mi)}(),ot=null,G&&ct>=0){let h=tt[ct];ot=new w.Group;let y=new w.ShaderMaterial({vertexShader:bs,fragmentShader:Vu,uniforms:{uPainted:lt.uOn,uNear:lt.uNear,uTime:{value:0},uBright:{value:1},uCore:{value:new w.Color().fromArray(Ba(6300))},uEdge:{value:new w.Color().fromArray(Ba(4800))}}}),b=new w.Mesh(new w.IcosahedronGeometry(h,5),y);ot.add(b);let T=new w.ShaderMaterial({vertexShader:bs,fragmentShader:zm,transparent:!0,depthWrite:!1,blending:w.AdditiveBlending,uniforms:{uCol:{value:new w.Color(16742986)},uAmt:{value:.95},uTime:{value:0}}}),L=new w.Mesh(new w.IcosahedronGeometry(h*1.04,4),T);ot.add(L);let A=new w.ShaderMaterial({vertexShader:bs,fragmentShader:TM,transparent:!0,depthWrite:!1,blending:w.AdditiveBlending,uniforms:{uCol:{value:new w.Color(16738874)},uAmt:{value:2},uTime:{value:0}}}),D=new w.Mesh(new w.IcosahedronGeometry(h*1.18,4),A);ot.add(D);let O=new w.Mesh(new w.IcosahedronGeometry(h*1.55,3),new w.MeshBasicMaterial({color:16764810,transparent:!0,opacity:.085,blending:w.AdditiveBlending,depthWrite:!1,side:w.BackSide}));ot.add(O);let X=3.6+Math.min(2.2,h*.03);ot.userData={surface:b,rim:L,pro:D,halo:O,R:h,lit:X,surfMat:y,rimMat:T,proMat:A},Yt.add(ot),Cd.intensity=X}Ki=new w.IcosahedronGeometry(1,G>900?2:3),yd=new w.MeshPhongMaterial({emissive:132620,emissiveIntensity:1,shininess:18,specular:725014,flatShading:!1}),yd.extensions={derivatives:!0},yd.onBeforeCompile=h=>{Om(h,!0),Rm(h,!0)},bn=new w.InstancedMesh(Ki,yd,Math.max(1,G)),bn.count=G,bn.instanceMatrix.setUsage(w.DynamicDrawUsage),bn.frustumCulled=!1,Yt.add(bn);for(let h=0;h<G;h++)bn.setColorAt(h,new w.Color(pt[h*3],pt[h*3+1],pt[h*3+2]));bn.instanceColor&&(bn.instanceColor.setUsage(w.DynamicDrawUsage),bn.instanceColor.needsUpdate=!0);{let h=new Float32Array(Math.max(1,G)*4);$o=new Uint8Array(Math.max(1,G));for(let y=0;y<G;y++)Um(y,h,y*4),$o[y]=h[y*4+3];Ki.setAttribute("aSurf",new w.InstancedBufferAttribute(h,4)),AM()}{Ou=new Array(G),Hl=new Float32Array(Math.max(1,G)),hr=new Float32Array(Math.max(1,G)*4),Xo=new Float32Array(Math.max(1,G)*4),_i=new Float32Array(Math.max(1,G)*4),bd=new Float32Array(Math.max(1,G)),ii=new Float32Array(Math.max(1,G)*4);let h=new w.Color(16777215),y=new w.Color;for(let T=0;T<G;T++){let L=bt[T],A=null;if(L.kind==="wiki")A=L.anchor;else if(L.kind==="moon"){let D=bt[L.anchorNode];A=D&&D.kind==="wiki"?D.anchor:null}Ou[T]=A,Hl[T]=A?Math.max(20,(A.reach||60)*.55):Math.max(300,(Ni||1600)*.9),A?y.copy(A.starCol||A.color):y.copy(nM),y.toArray(Xo,T*4),Xo[T*4+3]=L.kind==="wiki"?1:L.kind==="moon"?.18:L.kind==="core"?0:.4,L.kind==="moon"&&(_i[T*4+3]=tt[L.anchorNode]||0,bd[T]=A?A.R||6:ct>=0?tt[ct]:34),Dd(T,z.spr,1,hr.subarray(T*4,T*4+4))}let b=new w.InstancedBufferAttribute(hr,4);b.setUsage(w.DynamicDrawUsage),Ki.setAttribute("aStar",b),Ki.setAttribute("aStarCol",new w.InstancedBufferAttribute(Xo,4));{let T=new w.InstancedBufferAttribute(_i,4);T.setUsage(w.DynamicDrawUsage),Ki.setAttribute("aOcc",T),Ki.setAttribute("aOccS",new w.InstancedBufferAttribute(bd,1)),Ki.setAttribute("aRingS",new w.InstancedBufferAttribute(ii,4))}}dr=new w.BufferGeometry,Rl=new Float32Array(Math.max(1,G)*3),Wo=new Float32Array(Math.max(1,G)),ka=new Float32Array(Math.max(1,G)*3),wd=new Float32Array(Math.max(1,G)),qo=new Float32Array(Math.max(1,G));for(let h=0;h<G;h++)qo[h]=Wo[h]=tt[h]*(bt[h].kind==="core"?16:bt[h].kind==="wiki"?9:7.5),wd[h]=bt[h].kind==="wiki"?.8:bt[h].kind==="core"?1:.58,ka[h*3]=pt[h*3],ka[h*3+1]=pt[h*3+1],ka[h*3+2]=pt[h*3+2];dr.setAttribute("position",new w.BufferAttribute(Rl,3)),dr.setAttribute("aSize",new w.BufferAttribute(Wo,1)),dr.setAttribute("aColor",new w.BufferAttribute(ka,3)),dr.setAttribute("aAlpha",new w.BufferAttribute(wd,1)),ql(dr,Math.max(1,G)),dr.setDrawRange(0,G),ro=new w.Points(dr,gr(600,.06,0)),ro.material.uniforms.uMinPx.value=1.8,ro.frustumCulled=!1,Yt.add(ro);let l=40;ri=[];{let h=L=>L!==ct&&Ae[L].k!=="raw"&&(Ae[L].inb|0)>=3,y=new Map,b=[];for(let L=0;L<G;L++){if(!h(L))continue;b.push(L);let A=Ae[L].c,D=y.get(A);(D===void 0||(Ae[L].inb|0)>(Ae[D].inb|0))&&y.set(A,L)}b.sort((L,A)=>(Ae[A].inb|0)-(Ae[L].inb|0));let T=new Set(y.values());b.slice(0,Math.max(1,Math.ceil(b.length*.01))).forEach(L=>T.add(L)),ri=b.filter(L=>T.has(L)).slice(0,l)}if(ri.length){let h=Math.max.apply(null,ri.map(T=>Ae[T].inb|0)),y=new w.RingGeometry(1,1.8297,128,1),b=new w.MeshBasicMaterial({map:LM(),transparent:!0,opacity:.72,side:w.DoubleSide,blending:w.AdditiveBlending,depthWrite:!1});b.customProgramCacheKey=()=>"vo-ring-shadow",b.onBeforeCompile=T=>{T.vertexShader=`attribute vec4 aRing;
varying vec3 vRP; varying vec3 vRC; varying vec3 vRS; varying float vRR;
`+T.vertexShader,T.vertexShader=T.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vRP = mvPosition.xyz;
  vRC = (modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vRS = (viewMatrix * modelMatrix * vec4(aRing.xyz, 1.0)).xyz;
  vRR = aRing.w;`),T.fragmentShader=`varying vec3 vRP; varying vec3 vRC; varying vec3 vRS; varying float vRR;
`+T.fragmentShader,T.fragmentShader=T.fragmentShader.replace("#include <output_fragment>",`  {
    vec3 L = normalize(vRS - vRC);
    vec3 rel = vRP - vRC;
    float tt = dot(rel, L);
    float sh = 1.0;
    if (tt < 0.0 && vRR > 0.0) {
      float d = length(rel - L * tt);
      sh = 0.07 + 0.93 * smoothstep(vRR * 0.80, vRR * 1.30, d);
    }
    vec3 vw = normalize(-vRP);
    float cth = clamp(dot(-L, vw), -1.0, 1.0);
    float den = 1.3844 - 1.24 * cth;
    float fw = min(0.6156 / max(den * sqrt(max(den, 1e-4)), 0.02), 4.0);
    outgoingLight *= sh * (0.70 + 0.32 * fw);
    diffuseColor.a *= sh;
  }
#include <output_fragment>`)},Xn=new w.InstancedMesh(y,b,ri.length),Xn.instanceMatrix.setUsage(w.DynamicDrawUsage),Xn.frustumCulled=!1,Yt.add(Xn),Ad=[],ps=new Float32Array(ri.length),Il=new Float32Array(ri.length*4);{let T=new w.InstancedBufferAttribute(Il,4);T.setUsage(w.DynamicDrawUsage),y.setAttribute("aRing",T)}ri.forEach((T,L)=>{Ad.push(new w.Quaternion().setFromEuler(new w.Euler(Ai[T*4]+Math.PI*.5,0,0))),ps[L]=1.185+(Ae[T].inb|0)/h*.135,ii[T*4]=0,ii[T*4+1]=Math.cos(Ai[T*4]),ii[T*4+2]=Math.sin(Ai[T*4]),ii[T*4+3]=tt[T]*ps[L],Xn.setColorAt(L,new w.Color(F(pt[T*3],1,.3),F(pt[T*3+1],1,.3),F(pt[T*3+2],1,.3)))}),Xn.instanceColor&&(Xn.instanceColor.needsUpdate=!0)}En=Ze.length,Ul=En>4e3?10:En>1500?14:24,hd=new Array(En);for(let h=0;h<En;h++)hd[h]={ax:0,ay:0,az:0,bx:0,by:0,bz:0,c1x:0,c1y:0,c1z:0,c2x:0,c2y:0,c2z:0,str:0,ty:0,prog:1,zero:!1};Go=new Float32Array(Math.max(1,En)).fill(1);{let h=Iu(Math.max(1,En),Ul);Cl=h.geo,sm=h.pos,lm=h.col,dm=h.perStrip,Cl.setDrawRange(0,En*h.idxPerStrip),cm=Nu(1),Md=new w.Mesh(Cl,cm),Md.frustumCulled=!1,Yt.add(Md)}hm=new Int32Array(Td),_d=new Int32Array(G);for(let h=0;h<G;h++)_d[h]=h;_d.sort((h,y)=>tt[y]-tt[h]);{let h=Iu(Td,Oa);Yo=h.geo,wu=h.pos,bu=h.col,Sb=h.perStrip,um=h.idxPerStrip,Yo.setDrawRange(0,0),jo=new w.Mesh(Yo,Nu(1.45)),jo.frustumCulled=!1,Yt.add(jo)}Dl=new Int32Array(Nr),us=new Float32Array(Nr),Mu=new Float32Array(Nr);for(let h=0;h<Nr;h++)Dl[h]=Math.floor(Math.random()*Math.max(1,En)),us[h]=Math.random(),Mu[h]=.0024+Math.random()*.005;Fl=new Float32Array(Nr*Ir*3),_u=new Float32Array(Nr*Ir),Pl=new Float32Array(Nr*Ir*3),Sd=new Float32Array(Nr*Ir),ur=new w.BufferGeometry,ur.setAttribute("position",new w.BufferAttribute(Fl,3)),ur.setAttribute("aSize",new w.BufferAttribute(_u,1)),ur.setAttribute("aColor",new w.BufferAttribute(Pl,3)),ur.setAttribute("aAlpha",new w.BufferAttribute(Sd,1)),ql(ur,Nr*Ir),kl=new w.Points(ur,gr(600)),kl.frustumCulled=!1,kl.visible=En>0,Yt.add(kl),kr=new w.Group,kr.visible=!1,Yt.add(kr),Ed=new w.Mesh(new w.RingGeometry(1,1.02,96),new w.MeshBasicMaterial({color:16758344,transparent:!0,opacity:.85,side:w.DoubleSide,blending:w.AdditiveBlending,depthWrite:!1})),kr.add(Ed),fr=new w.Mesh(new w.RingGeometry(1,1.05,48),new w.MeshBasicMaterial({color:6087167,transparent:!0,opacity:.75,side:w.DoubleSide,blending:w.AdditiveBlending,depthWrite:!1})),fr.visible=!1,Yt.add(fr),pi=new w.Group,pi.visible=!1,Yt.add(pi);let c=10980346;Nl=new w.Mesh(new w.RingGeometry(1,1.045,84),new w.MeshBasicMaterial({color:c,transparent:!0,opacity:.85,side:w.DoubleSide,blending:w.AdditiveBlending,depthWrite:!1})),pi.add(Nl),fs=new w.Mesh(new w.RingGeometry(1,1.1,64,1,0,C*.34),new w.MeshBasicMaterial({color:c,transparent:!0,opacity:.6,side:w.DoubleSide,blending:w.AdditiveBlending,depthWrite:!1})),pi.add(fs),Na=new w.Mesh(new w.TetrahedronGeometry(1,0),new w.MeshBasicMaterial({color:c,transparent:!0,opacity:.75,blending:w.AdditiveBlending,depthWrite:!1})),pi.add(Na),pr=[],Ue.forEach(h=>{let y=Hm(h.code,"#5ce1ff",h.tier===0?22:17,!0);Yt.add(y),pr.push({sprite:y,get:()=>h.pos,far:(h.tier===0?1.6:2.8)*Math.max(600,(Ni||1200)*.8),cat:h})});let u=220,m=[];for(let h=0;h<G;h++)Ae[h].k!=="raw"&&m.push(h);m.sort((h,y)=>(Ae[y].inb|0)-(Ae[h].inb|0)),m.slice(0,u).forEach(h=>{let y=Hm(Ae[h].n,"#9beaff",12+Math.min(7,Ae[h].inb*.12));y.material.opacity=0,Yt.add(y),pr.push({sprite:y,idx:h,far:Math.max(420,(Ni||1200)*.42),node:!0})}),Fm(Ni||1600),km(Ni||1600),Uf(),Dn&&(Dn.visible=G>0,Dn.scale.setScalar(Math.max(120,(tt[ct]||17)*15))),Yn&&(Yn.visible=G>0,Yn.scale.setScalar(Math.max(120,(tt[ct]||17)*15)*1.62)),An&&(An.visible=!1,An.material.opacity=0),Tn&&(Tn.visible=!1,Tn.material.opacity=0),Au(),Ia(),lo.at=performance.now(),lo.n=0,lo.sum=0,Y()}let lo={at:0,n:0,sum:0};function CM(n){if(z.qAuto||!lo.at||G<600||Fe.on)return;let a=n-lo.at;a<3e3||(lo.sum+=lc,lo.n++,!(a<7e3)&&(z.qAuto=1,lo.sum/lo.n<26&&Pr()!=="fast"?(El("fast",!0),ae(N("q.auto"),6e3)):de()))}let Wu='"Malgun Gothic","Apple SD Gothic Neo","Yu Gothic UI","Microsoft YaHei UI","Segoe UI",sans-serif',Vm=26,DM=/[가-힯㄰-㆏]/,FM=/[぀-ヿ]/,PM=/[㐀-鿿豈-﫿]/,kM='"Yu Gothic UI","Yu Gothic","Hiragino Sans","Meiryo",'+Wu,NM='"Microsoft YaHei UI","Microsoft YaHei","PingFang SC","Noto Sans CJK SC","Noto Sans SC",'+Wu;function IM(n){return FM.test(n)?{face:kM,dense:!0}:PM.test(n)&&!DM.test(n)?{face:NM,dense:!0}:{face:Wu,dense:!1}}function Hm(n,a,l,c){let u=String(n),m=u.length>Vm?u.slice(0,Vm-1)+"\u2026":u,h=IM(m);if(lt.on)return Wm(lt.label(m,!!c,h.face),l,!c);let y=46,b=15,T=Math.round(y*(h.dense?.11:.15)),L=document.createElement("canvas"),A=L.getContext("2d"),D=(h.dense?c?"600 ":"400 ":c?"700 ":"600 ")+y+"px "+h.face,O=c&&"letterSpacing"in A?Math.round(y*.13)+"px":"";O&&(A.letterSpacing=O),A.font=D,L.width=Math.ceil(A.measureText(m).width)+b*2+(O?y*.13:0),L.height=y+b*2,A.font=D,O&&(A.letterSpacing=O),A.textBaseline="middle",A.lineJoin="round",A.miterLimit=2;let X=L.height/2;return A.shadowColor=a,A.shadowBlur=24,A.strokeStyle=a,A.lineWidth=T*.55,A.strokeText(m,b,X),A.shadowBlur=0,A.strokeStyle="rgba(2,7,14,.93)",A.lineWidth=T,A.strokeText(m,b,X),A.fillStyle="#eaf9ff",A.fillText(m,b,X),Wm(L,l,!0)}function Wm(n,a,l){let c=new w.CanvasTexture(n),u=vt.capabilities.isWebGL2;c.generateMipmaps=u,c.minFilter=u?w.LinearMipmapLinearFilter:w.LinearFilter,c.magFilter=w.LinearFilter,c.anisotropy=Math.max(1,Math.min(8,vt.capabilities.getMaxAnisotropy()));let m=new w.Sprite(new w.SpriteMaterial({map:c,transparent:!0,depthWrite:!1,depthTest:!0,opacity:.9,fog:l}));return m.scale.set(a*n.width/n.height,a,1),m.renderOrder=5,m}function OM(){Yt&&(Yt.traverse(n=>{n.geometry&&n.geometry.dispose(),(Array.isArray(n.material)?n.material:n.material?[n.material]:[]).forEach(l=>{l.map&&l.map.dispose();let c=Or.indexOf(l);c>=0&&Or.splice(c,1),c=xs.indexOf(l),c>=0&&xs.splice(c,1),c=Gl.indexOf(l),c>=0&&Gl.splice(c,1),l.dispose()})}),yt.remove(Yt),Yt=null,Vo=Bi=Mi=cr=bn=ro=Md=kl=null,no=io=null,jo=Yo=wu=bu=null,kr=fr=pi=Ca=ot=null,Ho=Da=Fa=Pa=null,ea=null,md=gd=vd=xd=null,Xn=null,ri=[],Ad=[],ps=null,Il=null,Ms=null,pr=[])}let Q={tgt:new w.Vector3(0,0,0),tgtD:new w.Vector3(0,0,0),dist:2400,distD:1250,th:.7,thD:.7,ph:1.06,phD:1.06,roll:0,rollD:0,thV:0,phV:0,aX:0,aY:0,idle:0,follow:-1};function yr(){Q.idle=0,Ct.on=!1}let Ct={on:!1,t:0,dur:2,i:-1,d0:0,th0:0,ph0:0,tgt0:new w.Vector3,d1:0,th1:0,ph1:0};function BM(n){n<0||n>=G||(Ct.tgt0.copy(Q.tgt),Ct.d0=Q.dist,Ct.th0=Q.th,Ct.ph0=Q.ph,Bn(n),Q.follow=-1,Q.thV=0,Q.phV=0,Ct.d1=R(tt[n]*9+34,34,900),Ct.th1=Q.thD,Ct.ph1=Q.phD,Ct.i=n,Ct.t=0,Q.idle=0,Ct.on=!0)}function UM(n){if(!Ct.on)return;if(Ct.i<0||Ct.i>=G){Ct.on=!1;return}Ct.t+=n;let a=R(Ct.t/Ct.dur,0,1),l=a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2,c=le[Ct.i*3],u=le[Ct.i*3+1],m=le[Ct.i*3+2];Q.tgtD.set(c,u,m),Q.tgt.set(F(Ct.tgt0.x,c,l),F(Ct.tgt0.y,u,l),F(Ct.tgt0.z,m,l));let h=Math.hypot(c-Ct.tgt0.x,u-Ct.tgt0.y,m-Ct.tgt0.z),y=Math.min(h*.35,Ct.d0*.6)*Math.sin(Math.PI*a);Q.dist=F(Ct.d0,Ct.d1,l)+y,Q.distD=Q.dist,Q.th=F(Ct.th0,Ct.th1,l),Q.thD=Q.th,Q.ph=F(Ct.ph0,Ct.ph1,l),Q.phD=Q.ph,a>=1&&(Ct.on=!1,Q.follow=Ct.i,Q.distD=Ct.d1)}let ta={th:.62,ph:.95,dist:1250};function zM(){Q.follow=-1,Q.tgtD.set(0,0,0),Q.thD=ta.th+Math.round((Q.th-ta.th)/C)*C,Q.phD=ta.ph,Q.distD=ta.dist,Q.rollD=0,Q.thV=0,Q.phV=0,yr()}function GM(n){if(Q.follow>=0&&(Q.follow<G?Q.tgtD.set(le[Q.follow*3],le[Q.follow*3+1],le[Q.follow*3+2]):Q.follow=-1),ai===1&&$i<0){let L=R(n>1e-4?.016666666666666666/n:1,.25,4);Q.thV=Q.thV*.45+Q.aX*L*.14,Q.phV=Q.phV*.45+Q.aY*L*.14}else if(Q.thV||Q.phV){Q.thD-=Q.thV*n*60,Q.phD=R(Q.phD-Q.phV*n*60,.12,Math.PI-.12);let L=Math.pow(.045,n);Q.thV*=L,Q.phV*=L,Math.abs(Q.thV)<2e-5&&(Q.thV=0),Math.abs(Q.phV)<2e-5&&(Q.phV=0)}Q.aX=0,Q.aY=0,Q.idle+=n;let a=x.on?2:7,l=x.on?.03:.019;Q.idle>a&&(Q.thD-=n*l*R((Q.idle-a)/4,0,1)),UM(n);let c=1-Math.pow(.0012,n);Q.dist=F(Q.dist,Q.distD,c),Q.th=F(Q.th,Q.thD,c),Q.ph=F(Q.ph,Q.phD,c),Q.roll=F(Q.roll,Q.rollD,c*.7),Q.tgt.lerp(Q.tgtD,c);let u=Q.th,m=Q.ph,h=Q.dist,y=Q.roll,b=Math.sin(m),T=Math.cos(m);if(Ie.position.set(Q.tgt.x+h*b*Math.sin(u),Q.tgt.y+h*T,Q.tgt.z+h*b*Math.cos(u)),Ie.up.set(Math.sin(y),Math.cos(y),0),Ie.lookAt(Q.tgt),ht){let L=p("mindbox").offsetWidth;if(L>1){let A=2*h*Math.tan(Ie.fov*Math.PI/360)*Ie.aspect;qm.set(1,0,0).applyQuaternion(Ie.quaternion).multiplyScalar(A*(L*.5/Math.max(1,o()))),Ie.position.add(qm)}}}let qm=new w.Vector3;function VM(n,a,l){Q.thD-=n,Q.phD=R(Q.phD-a,.12,Math.PI-.12),l&&(Q.aX+=n,Q.aY+=a),yr()}function HM(n){Q.distD=R(Q.distD*n,12,Bl),yr()}function WM(n,a){let l=new w.Vector3().setFromMatrixColumn(Ie.matrix,0),c=new w.Vector3().setFromMatrixColumn(Ie.matrix,1),u=Q.distD*.0016;Q.follow=-1,Q.tgtD.addScaledVector(l,-n*u).addScaledVector(c,a*u),yr()}function qu(){let n=Qe<0&&Q.follow<0&&!ht&&!Fe.on&&Q.tgtD.lengthSq()<1&&Math.abs(Q.distD-ta.dist)<1;if(lt.on&&n&&lt.open(!1)){ae("OPENING VIEW");return}zM(),ae("VIEW RESET")}function Nd(n,a){n<0||n>=G||(Bn(n),Q.follow=n,Q.tgtD.set(le[n*3],le[n*3+1],le[n*3+2]),Q.distD=R(tt[n]*(a?9:20)+34,34,900),Q.thV=0,Q.phV=0,yr())}function Xm(){if(!G)return 0;let n=new Float64Array(G);for(let a=0;a<G;a++)n[a]=Math.hypot(le[a*3],le[a*3+1],le[a*3+2]);return n.sort(),G<12?n[G-1]:n[Math.min(G-1,Math.floor(G*.93))]}function _s(){if(!Yt)return;Nf(0);let n=Xm();Q.follow=-1,Q.tgtD.set(0,0,0),Q.rollD=0,Q.thD=.62,Q.phD=.95,lt.on&&(Q.thD=lt.th,Q.phD=lt.ph),Q.thV=0,Q.phV=0;let a=j.on?j.hole.w:o(),l=j.on?j.hole.h:s(),c=Math.max(1,Math.min(2.6,l/Math.max(1,a))),u=E.on?E.fit:x.on?.6:j.on?.8*c:c,m=(n*1.25+120)*u;Bl=Math.max(Eu,m*1.6),Au(),Q.distD=G?R(m,200,Bl):1250,Q.dist=Q.distD*1.35,Q.tgt.set(0,0,0),ta.th=Q.thD,ta.ph=Q.phD,ta.dist=Q.distD,yr()}let Id=new w.Vector3,Ym=new w.Vector3,jm=12,qM=2.2,XM=1.18,Ha=[];function Xu(n,a,l){if(!G)return-1;Ie.updateMatrixWorld();let c=o(),u=s(),m=(n*.5+.5)*c,h=(-a*.5+.5)*u,y=u*.5/Math.tan(Ie.fov*Math.PI/360);Ha.length=0;let b=9;for(let O=0;O<G;O++){if(Qn[O]<.12)continue;Ym.set(le[O*3]-Ie.position.x,le[O*3+1]-Ie.position.y,le[O*3+2]-Ie.position.z);let X=Ym.length();if(X<.001||(Id.set(le[O*3],le[O*3+1],le[O*3+2]).project(Ie),Id.z>1))continue;let W=(Id.x*.5+.5)*c,B=(-Id.y*.5+.5)*u,$=Math.hypot(W-m,B-h),se=Math.max(.6,tt[O]*y/X),P=Math.max(se,tt[O]*qM*y/X);if($>Math.max(P,jm))continue;let K=$<=se?0:$<=P?1:2,ce=K===0?X:K===1?$/P:$/jm;K<b&&(b=K),Ha.push(O,K,ce)}if(!Ha.length)return-1;let T=-1,L=1e30,A=-1,D=0;for(let O=0;O<Ha.length;O+=3){if(Ha[O+1]!==b)continue;let X=Ha[O],W=Ha[O+2];W<L&&(L=W,T=X),X===l&&(A=X,D=W)}return A>=0&&A!==T&&D<=L*XM?A:T}let Qe=-1,hn=-1,co="",ho=!1,wr=-1,Wa=new Set,Ss=new Set;function Es(){return Wa.size>1}function Km(n){wr=-1,(Wa.size||Ss.size)&&(Wa=new Set,Ss=new Set,n||ae(N("route.clear"))),Ts()}function YM(n,a){if(Wa=new Set,Ss=new Set,n<0||a<0||n>=G||a>=G||n===a||!Sn)return 0;let l=new Int32Array(G).fill(-1),c=new Uint8Array(G);c[n]=1;let u=[n],m=!1;for(let b=0;b<u.length&&!m;b++){let T=u[b],L=Sn[T];L&&L.forEach(A=>{c[A]||(c[A]=1,l[A]=T,u.push(A),A===a&&(m=!0))})}if(!m)return 0;let h=[];for(let b=a;b>=0&&(h.push(b),b!==n);b=l[b]);h.forEach(b=>Wa.add(b));let y=new Set;for(let b=0;b+1<h.length;b++){let T=h[b],L=h[b+1];y.add(T<L?T+":"+L:L+":"+T)}for(let b=0;b<En;b++){let T=Ze[b],L=T[0],A=T[1];y.has(L<A?L+":"+A:A+":"+L)&&Ss.add(b)}return h.length-1}let Yl=new Set,Zm=new Set;function Bn(n,a){let l=Qe;if(Qe=n,Yl.clear(),n>=0&&(Zm.add(n),n!==l&&!a&&(G_(n),Fe.on||Kl(n,1))),Q.follow=ht?-1:n,wr>=0&&n>=0&&n!==wr){let c=YM(wr,n);wr=-1,ae(c?N("route.hops",{n:c}):N("route.none"))}n>=0&&Sn[n]&&Sn[n].forEach(c=>Yl.add(c)),Ts(),ht&&n>=0&&bf(n)}function Jm(){let n=(U.meta.years||[]).filter(Boolean);p("s-nodes").textContent=U.meta.files||0,p("s-edges").textContent=U.meta.edges||0,p("s-sys").textContent=Ue.length;{let a=U.meta.broken|0;p("s-broken").textContent=a;let l=p("r-broken");l.classList.toggle("live",a>0),l.classList.toggle("on",ho),l.title=a>0?N("broken.on"):N("broken.none")}p("s-span").textContent=n.length?n[0]+"\u2013"+n[n.length-1]:"\u2014",p("l-cnt").textContent=Ue.length,p("vault-name").textContent=U.meta.vault||"EMPTY SPACE",p("hint").classList.toggle("on",G===0&&!Ke),p("b-clear").style.display=G&&!Ke?"":"none",e0()}function As(n){return n.dom==="wiki"?n.key.slice(5):""}function jM(){if(z.legSort!=="p")return Ue;let n=(a,l)=>{let c=As(a).split("/"),u=As(l).split("/");for(let m=0;m<Math.min(c.length,u.length);m++){let h=c[m].localeCompare(u[m],void 0,{numeric:!0,sensitivity:"base"});if(h)return h}return c.length-u.length};return it.slice().sort(n).concat(Ut)}function Qm(n){return it.filter(a=>{let l=As(a);return l===n||l.startsWith(n+"/")})}function KM(){let n=jM();if(z.legSort!=="p")return n.map(u=>({c:u,depth:0}));let a=new Set(it.map(As)),l=[],c=new Set;return n.forEach(u=>{let m=u.dom==="wiki"?As(u).split("/").filter(Boolean):[];for(let h=1;h<m.length;h++){let y=m.slice(0,h).join("/");!a.has(y)&&!c.has(y)&&(c.add(y),l.push({hdr:y,depth:h-1}))}l.push({c:u,depth:Math.max(0,m.length-1)})}),l}function $m(){let n=p("legsort");if(!n)return;let a=z.legSort==="p";n.textContent=a?"A\u2013Z":"#",n.title=N(a?"leg.sort.p":"leg.sort.n"),n.classList.toggle("on",a)}function e0(){$m();let n=p("legbody");if(n.innerHTML="",!Ue.length){n.innerHTML='<div style="opacity:.3;font-size:11px;letter-spacing:.14em;padding:8px 0;text-align:center">NO VAULT LOADED</div>';return}let a=z.legSort==="p",l=()=>{let y=new Set(Ue.map(b=>b.key));z.legOff=(Array.isArray(z.legOff)?z.legOff:[]).filter(b=>!y.has(b)).concat(Ue.filter(b=>!b.on).map(b=>b.key)),de()},c=[],u=()=>c.forEach(y=>y.el.classList.toggle("off",y.g.every(b=>!b.on))),m=y=>{let b=y.some(T=>!T.on);y.forEach(T=>{T.on=b,T.el&&T.el.classList.toggle("off",!b)}),u(),l()},h=(y,b)=>{b>0&&(y.style.paddingLeft=Math.min(b,6)*10+"px")};KM().forEach(y=>{let b=document.createElement("div");if(y.hdr!=null){let O=Qm(y.hdr);b.className="lrow hdr",b.innerHTML='<span class="dot"></span><em>'+ye(y.hdr.split("/").pop())+"</em><i>"+O.reduce((X,W)=>X+W.n,0)+"</i>",h(b,y.depth),b.title=y.hdr+`
`+N("leg.grp"),b.onclick=()=>m(O),c.push({el:b,g:O}),n.appendChild(b);return}let T=y.c,L=As(T),A=a&&T.dom==="wiki"?Qm(L).filter(O=>O!==T):[];b.className="lrow",b.innerHTML='<span class="dot" style="color:#'+T.color.getHexString()+'"></span><em>'+ye(Fd(T))+"</em>"+(A.length?'<b class="lgrp" title="'+ye(N("leg.grp"))+'">\u25BE</b>':"")+"<i>"+(T.temp?af(T.temp)+" \xB7 ":"")+T.n+"</i>",a&&L&&h(b,y.depth);let D=T.temp?N("cls.star",{s:af(T.temp),t:Math.round(T.temp/100)*100}):"";b.title=L?L+(D?`
`+D:""):D,b.classList.toggle("off",!T.on),b.onclick=O=>{if(A.length&&O.target.closest(".lgrp")){m([T].concat(A));return}T.on=!T.on,b.classList.toggle("off",!T.on),u(),l()},n.appendChild(b),T.el=b}),u()}let Yu=14;function t0(n){let a=[],l=[],c=[];Ze.forEach(([b,T,L])=>{b===n?a.push([T,L]):T===n&&(L===1?c:l).push([b,L])});let u=(b,T)=>{if(!T.length)return"";let L=new Set,A=T.filter(([X])=>!L.has(X)&&L.add(X)),D=([X,W])=>'<a data-i="'+X+'">'+(W===2?"\u2248 ":W===1?"\u2934 ":"\u2192 ")+ye(Ae[X].n)+"</a>",O=A.slice(Yu);return"<b>"+b+" ("+A.length+")</b>"+A.slice(0,Yu).map(D).join("")+(O.length?'<span class="rest">'+O.map(D).join("")+'</span><u class="more">'+N("insp.more",{n:O.length})+"</u>":"")},m=Ae[n],h="",y=m.bk|0;if(y>0){let b=m.bn||[],T=b.slice(0,Yu);h='<b class="warn">'+N("insp.broken")+" ("+y+")</b>"+T.map(L=>'<i class="dead">\u2715 '+ye(L)+"</i>").join("")+(b.length>T.length||y>b.length?'<u class="more">'+N("insp.more",{n:y-T.length})+"</u>":"")}return u("OUTBOUND",a)+u("BACKLINKS",l)+u("SOURCE MATERIAL",c)+h}function n0(n,a){n.querySelectorAll("a").forEach(l=>{l.onclick=()=>a(+l.dataset.i)}),n.querySelectorAll("u.more").forEach(l=>{l.onclick=()=>{let c=l.previousElementSibling;c&&c.classList.contains("rest")&&c.classList.add("on"),l.remove()}})}function Ts(){if(p("insp").style.display=Hf()?"":"none",Qe<0||Qe>=G){p("i-empty").style.display="",p("i-real").style.display="none",p("i-kind").textContent="\u2014";return}let n=Ae[Qe];p("i-empty").style.display="none",p("i-real").style.display="",p("i-kind").textContent=(n.k==="raw"?"RAW":"WIKI")+(n.d?" \xB7 "+n.d:""),p("i-name").textContent=n.n,p("i-path").textContent=n.p+"   \xB7   "+n.w+" words   \xB7   \u2190"+n.inb+(n.mt?"   \xB7   "+N("insp.touched",{t:Pb(n.mt)}):"");{let y=v_(Qe);y&&(p("i-path").textContent+="   \xB7   "+y)}let a=_m(Qe);p("c-pl").textContent=a.links,p("c-mo").textContent=a.moons,p("c-mo2").textContent=a.far,i0(),p("i-props").innerHTML=(n.pr||[]).slice(0,12).map(y=>"<b>"+ye(y[0])+"</b><s>"+ye(y[1])+"</s>").join(""),p("i-tags").innerHTML=(n.t||[]).slice(0,10).map(y=>'<span class="tag">'+ye(y)+"</span>").join(""),p("i-x").textContent=n.x||N("insp.nobody");let l=p("i-links");l.innerHTML=t0(Qe),n0(l,y=>Bn(y));let c=p("i-go"),u=n.n.length>12?n.n.slice(0,12)+"\u2026":n.n;c.textContent=Je(u),p("i-route").textContent=N(Es()?"insp.route.c":wr>=0?"insp.route.p":"insp.route"),p("i-route").classList.toggle("am",Es()||wr>=0);let m=p("i-core"),h=Qe===ct;m.textContent=N(h&&z.coreNote?"insp.core.on":"insp.core"),m.style.display=h&&!z.coreNote?"none":"",p("i-route").style.gridColumn=m.style.display==="none"?"1 / -1":""}function i0(){let n=p("o-a"),a=p("o-e"),l=p("o-p"),c=p("o-i");if(!n)return;if(Qe<0||Qe>=G||!bt[Qe]||bt[Qe].kind==="core"){n.textContent=a.textContent=l.textContent=c.textContent="\u2014",p("i-orb").classList.add("none");return}p("i-orb").classList.remove("none");let u=bt[Qe],m=u.aNow||u.r0||0;n.textContent=m>=1e3?(m/1e3).toFixed(2)+"k":m.toFixed(0),a.textContent=(u.ecc||0).toFixed(3);let y=(Ll&&pd?Ll[Qe]:m)/(m>1e-4?m:1e-4),b=y<.06?.06:y>6?6:y,T=(u.sp||0)*b*Math.sqrt(b)*z.spd;if(T<=1e-12)l.textContent="\u221E";else{let A=C/T/1e3;l.textContent=A<100?A.toFixed(1)+"s":A<6e3?(A/60).toFixed(1)+"m":(A/3600).toFixed(1)+"h"}$d(u);let L=Un[2]*zn[0]-Un[0]*zn[2];c.textContent=(Math.acos(R(Math.abs(L),0,1))*180/Math.PI).toFixed(1)+"\xB0"}p("i-go").onclick=()=>{Qe<0||Nd(Qe,!0)},p("i-core").onclick=()=>{if(!sh)return;let n=Qe>=0&&Qe!==ct?Ae[Qe].p:"",a=Qe>=0?Ae[Qe].n:"";z.coreNote=n,de();let l=vg();try{lh(sh,l)}catch(c){console.error(c),ae(N("load.render"))}ae(n?N("core.set",{n:a}):N("core.auto"))},p("i-open").onclick=n=>St(Qe,n),p("i-name").addEventListener("mouseover",n=>{if(!(!nt.hover||Qe<0))try{nt.hover(ft(Qe),n,p("i-name"))}catch(a){console.error("vault-orrery: host preview",a)}});let Od=!1,jl=0,qa=[],r0=0,Bd=()=>{r0=performance.now()};g("pointermove",Bd,{passive:!0}),g("pointerdown",Bd,{passive:!0}),g("keydown",Bd,{passive:!0}),g("wheel",Bd,{passive:!0});let ZM=[{label:"MIND MAP",key:"M",run:()=>_f()},{label:"GENESIS",key:"G",run:()=>Xa()},{label:"RIPPLE",key:"SPACE",run:()=>Zl()},{label:"POSTER",key:"P",run:()=>Hd()},{label:"LINK LAYER",key:"L",run:()=>ju()},{label:"REFERENCE PLANE",key:"X",run:()=>Ku()},{label:"RESET VIEW",key:"R",run:()=>qu()},{label:"SOUND",key:"U",run:()=>ia(!Te.on)},{label:"GUIDE",key:"?",run:()=>uh()},{label:"OPEN NOTE",key:"O",run:n=>St(Qe,n),live:()=>_t()&&Qe>=0}];function Ud(){Od=!0,p("srch").style.display="block",p("sin").value="",p("sin").focus(),o0("")}function zd(){Od=!1,p("srch").style.display="none"}function JM(n){let a=ki[n];if(!a)return;z.adv=!0,p("ctl").classList.add("adv"),p("advtog").textContent="\u25BE ADVANCED",vi&&(vi.value=a.label),Gi=a.label.toLowerCase(),ca(),ir(),de(),Ln();let l=Ya.get(n);if(l){try{l.wrap.scrollIntoView({block:"nearest"})}catch(c){}l.wrap.classList.remove("found"),requestAnimationFrame(()=>l.wrap.classList.add("found")),setTimeout(()=>l.wrap.classList.remove("found"),1600)}}function o0(n){co=n.trim().toLowerCase();let l=co;if(qa=[],l){let c=[];for(let u=0;u<G;u++){let m=Ae[u];(ud[u]||(m.n+" "+m.p).toLowerCase()).includes(l)&&c.push(u)}c.sort((u,m)=>Ae[m].inb-Ae[u].inb),c.forEach(u=>qa.push({kind:"note",i:u})),$t.forEach(u=>{(u.label.toLowerCase().includes(l)||u.k.toLowerCase()===l)&&qa.push({kind:"knob",kn:u})}),ZM.forEach(u=>{u.live&&!u.live()||u.label.toLowerCase().includes(l)&&qa.push({kind:"act",a:u})})}jl=0,p("sres").innerHTML=qa.slice(0,40).map((c,u)=>{let m=u===0?' class="sel"':"";if(c.kind==="note"){let h=Ae[c.i];return'<div data-k="'+u+'"'+m+">"+ye(h.n)+"<i>"+(h.k==="raw"?"RAW":"WIKI")+(h.d?" "+h.d:"")+"</i></div>"}return c.kind==="knob"?'<div data-k="'+u+'"'+m+">"+ye(c.kn.label)+"<i>"+N("find.knob")+" \xB7 "+c.kn.g.toUpperCase()+"</i></div>":'<div data-k="'+u+'"'+m+">"+ye(c.a.label)+"<i>"+N("find.act")+" \xB7 "+c.a.key+"</i></div>"}).join(""),p("sres").querySelectorAll("div").forEach(c=>{c.onclick=u=>a0(+c.dataset.k,u)})}function a0(n,a){let l=qa[n];if(l){if(zd(),l.kind==="note"){_t()&&(a.ctrlKey||a.metaKey)?(Bn(l.i),St(l.i,a)):Nd(l.i,!0);return}co="",l.kind==="knob"?JM(l.kn.k):l.a.run(a)}}p("sx").addEventListener("click",()=>{co="",zd()}),p("sin").addEventListener("input",n=>o0(n.target.value)),p("sin").addEventListener("keydown",n=>{if(n.key==="Escape")co="",zd();else if(n.key==="Enter")n.preventDefault(),a0(jl,n);else if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault(),jl=R(jl+(n.key==="ArrowDown"?1:-1),0,Math.min(39,qa.length-1)),p("sres").querySelectorAll("div").forEach((l,c)=>l.classList.toggle("sel",c===jl));let a=p("sres").querySelector("div.sel");if(a)try{a.scrollIntoView({block:"nearest"})}catch(l){}}});function ju(){vs=(vs+1)%gs.length,p("g-layer").textContent=gs[vs].name,ae("LINK LAYER \xB7 "+gs[vs].name)}let QM=n=>{let a=new Date(n);return a.getUTCFullYear()+"-"+String(a.getUTCMonth()+1).padStart(2,"0")+"-"+String(a.getUTCDate()).padStart(2,"0")};function $M(n){let a=0;for(let l=0;l<Zo.length;l++)n>=Zo[l].u0&&(a=l);return a}function Ls(n){Fe.on=!!n&&G>0,Fe.on||(Fe.play=!1,Fe.u=1),p("gen").classList.toggle("on",Fe.on),p("b-gen").classList.toggle("am",Fe.on),p("dk-gen").classList.toggle("lit",Fe.on),Fe.on&&(Fe.u=0,Fe.play=!0,Fe.stage=-1,Te.on&&ot&&m0(ot.position.x,ot.position.y,ot.position.z),e_(),Bn(-1),_s()),uo(!0),Ln()}function Ku(){z.grid=!z.grid,de(),no&&(no.visible=z.grid),ae(N(z.grid?"grid.on":"grid.off"))}function Xa(){if(!G){ae(N("need.vault"));return}if(Fe.on&&Fe.u>=1){Fe.u=0,Fe.play=!0,uo(!0);return}Ls(!Fe.on),Fe.on&&ae(N("gen.play"))}function e_(){let n=p("genmarks");Fe.marksFor!==Zo&&(n.innerHTML="",Zo.forEach((a,l)=>{if(l===0||l===Zo.length-1)return;let c=document.createElement("i");c.textContent=a.code,c.style.left=R(a.u0*100,2,96).toFixed(2)+"%",c.dataset.k=l,n.appendChild(c)}),Fe.marksFor=Zo,s0())}function s0(){let n=p("genmarks");if(!n||!n.offsetWidth)return;let a=[...n.querySelectorAll("i")].reverse(),l=1/0;a.forEach(c=>{c.style.visibility="";let u=c.offsetLeft-c.offsetWidth/2;if(u+c.offsetWidth+8>l){c.style.visibility="hidden";return}l=u})}function uo(n){if(!Fe.on)return;p("gen-r").value=Math.round(Fe.u*1e3),p("gen-play").textContent=Fe.play?"\u275A\u275A":"\u25B6",p("gen-spd").textContent=(Fe.rate<1?"\xBD":Fe.rate)+"\xD7";let a=0,l=0,c=0;for(let m=0;m<G;m++)if(qn[m]<=Fe.u){a++;let h=Ii[m];h&&h>l&&(l=h)}Ue.forEach(m=>{m.genT<=Fe.u&&c++}),p("gen-cnt").textContent=a+" / "+G,p("gen-date").textContent=a===0?"\u2014":(l?QM(l):N("gen.undated"))+"  \xB7  "+N("gen.sys",{n:c});let u=$M(Fe.u);if(u!==Fe.stage||n){let m=u!==Fe.stage&&Fe.stage>=0;if(Fe.stage=u,p("gen-ph").textContent=Zo[u].code,p("gen-desc").textContent=N(Zo[u].k),p("genmarks").querySelectorAll("i").forEach(h=>h.classList.toggle("now",+h.dataset.k===u)),m){let h=p("genstage");h.classList.remove("step"),requestAnimationFrame(()=>h.classList.add("step"))}}}function t_(n){if(!Fe.on||!Fe.play)return;let a=Fe.u;if(Fe.u+=n*Fe.rate/Fe.playSec,Fe.u>=1){Fe.u=1,Fe.play=!1,uo(!0),ae(N("gen.done"));return}Ue.forEach(l=>{if(l.genT>a&&l.genT<=Fe.u){let c=-1,u=1e9;for(let m=0;m<G;m++)un[m]===l&&qn[m]<u&&(u=qn[m],c=m);c>=0&&Kl(c,.55)}}),go%4===0&&uo(!1)}p("gen-r").addEventListener("input",n=>{Fe.play=!1,Fe.u=R(+n.target.value/1e3,0,1),uo(!0)}),p("gen-play").onclick=()=>{!Fe.play&&Fe.u>=.999&&(Fe.u=0),Fe.play=!Fe.play,uo(!0)},p("gen-rst").onclick=()=>{Fe.u=0,Fe.play=!0,uo(!0)},p("gen-spd").onclick=()=>{let n=[.5,1,2,4];Fe.rate=n[(n.indexOf(Fe.rate)+1)%n.length],uo(!0)},p("b-gen").onclick=Xa;let Zu=!1,Ju=!1,l0=-1;function n_(){let n=Fe.on?R((Fe.u-.06)/.26,0,1):1;if(n===l0)return;l0=n;let a=l=>{let c=l&&l.material;c&&(c.userData.op0===void 0&&(c.userData.op0=c.opacity),c.opacity=c.userData.op0*n)};Ca&&Ca.children.forEach(a),a(Vo),a(cr)}function i_(){if(!Fe.on){Zu&&fi&&(fi.fill(1),hs.fill(0),Zu=!1);return}Zu=!0;let n=Fe.u,a=Fe.grow,l=Fe.flash;for(let c=0;c<G;c++){let u=qn[c];if(n<u){fi[c]=0,hs[c]=0;continue}let m=(n-u)/a;if(m>=1){fi[c]=1;let h=(n-u-a)/l;hs[c]=h<1?1:0}else{fi[c]===0&&Fe.play&&gf(c,.6);let h=1-Math.pow(1-m,3);fi[c]=.06+.94*h+Math.sin(m*Math.PI)*.26*(1-m*.3),hs[c]=1}}}let r_=3,br=[],Qu=!1;function Kl(n,a){if(n<0||n>=G||!Sn)return;let l=new Int16Array(G).fill(-1);l[n]=0;let c=[n],u=0;for(let h=0;h<c.length;h++){let y=c[h],b=Sn[y];if(!b)continue;let T=l[y]+1;T>9||b.forEach(L=>{l[L]<0&&(l[L]=T,c.push(L),T>u&&(u=T))})}let m=3.1;br.length>=r_&&br.shift(),br.push({dist:l,src:n,reach:u,age:0,speed:m,life:u/m+.62,gain:a===void 0?1:a})}function c0(){br.length=0,ni&&ni.fill(0)}function o_(n){if(!(!G||!ni)){if(!br.length){(ni[0]||Qu)&&(ni.fill(0),Qu=!1);return}ni.fill(0),Qu=!0;for(let a=br.length-1;a>=0;a--){let l=br[a];if(l.age+=n,l.age>l.life){br.splice(a,1);continue}let c=l.age*l.speed,u=1-l.age/l.life,m=l.gain*(.32+.68*u),h=l.dist,y=Te.on&&z.sRip>=.02;y&&!l.hit&&(l.hit=new Uint8Array(G));for(let b=0;b<G;b++){let T=h[b];if(T<0)continue;let L=(T-c)/.62;if(L>2.4||L<-2.4)continue;let A=Math.exp(-L*L)*m/(1+T*.3);A>ni[b]&&(ni[b]=A),y&&L<=0&&!l.hit[b]&&T>0&&(l.hit[b]=1,Qn[b]>.12&&gf(b,m/(1+T*.45)))}}}}function Zl(){if(Qe<0){ae(N("need.node"));return}Kl(Qe,1),ae(N("ripple",{n:Ae[Qe].n}))}p("i-ripple").onclick=Zl,p("i-route").onclick=()=>{if(Es()||wr>=0){Km();return}Qe<0||(wr=Qe,ae(N("route.pick")),Ts())};let $u=9+Math.random()*8;function a_(n){if(!G||Fe.on||($u-=n,$u>0))return;$u=16+Math.random()*16;let a=-1,l=-1;for(let c=0;c<7;c++){let u=Math.floor(Math.random()*G),m=(Sn[u]?Sn[u].size:0)*(Qn[u]>.4?1:.1);m>l&&(l=m,a=u)}a>=0&&l>0&&Kl(a,.42)}let Rs=52,ef=42,tf=Rs+1,s_=tf*2,Pt=new Float32Array(tf*3),Vt=null,Mr=null,fo=null,nf=null,rf=null,of=14,na=[],Jl=0,Gd=new w.Vector3;function l_(){if(!Mr){Mr=za(3,(n,a,l,c,u)=>{l[n]=[26,60,130][n],u[n]=[1,.34,.11][n],c[n*3]=.8,c[n*3+1]=.95,c[n*3+2]=1},gr(700,.25,1,!1)),Mr.visible=!1,Mr.renderOrder=3;{let n=Iu(2,tf);nf=n.pos,rf=n.col,fo=new w.Mesh(n.geo,Nu(1)),fo.frustumCulled=!1,fo.visible=!1,yt.add(fo)}}}function d0(n){l_();let a=Math.max(900,(Ni||1200)*1.55),l=n>=0&&n<G?n:-1,c,u;if(l>=0){let m=le[l*3],h=le[l*3+1],y=le[l*3+2],b=Math.atan2(y,m)+(Math.random()-.5)*1.4,T=R(Xm()*.85,400,a);c=new w.Vector3(Math.cos(b)*T,h*.4+(Math.random()-.5)*T*.3,Math.sin(b)*T),u=new w.Vector3(m,h,y).sub(c).multiplyScalar(1/6)}else{let m=Math.random()*C,h=(Math.random()-.5)*.8;c=new w.Vector3(Math.cos(m)*a,Math.sin(h)*a*.55,Math.sin(m)*a),u=new w.Vector3(Math.random()-.5,(Math.random()-.5)*.5,Math.random()-.5).multiplyScalar(a*(.1+Math.random()*.2)).clone().sub(c).normalize().multiplyScalar(a*.052)}Vt={pos:c,vel:u,life:0,R:a,target:l,dusty:.35+Math.random()*.9,trail:[]},Mr.visible=!0,fo.visible=!0}function Cs(){Vt=null,Mr&&(Mr.visible=!1),fo&&(fo.visible=!1),of=45+Math.random()*70}function c_(n){if(!G)return;if(!Vt){if(Jl>0)Jl-=n;else if(na.length){let $=On(na.shift());if($>=0){d0($);return}}of-=n*Math.max(.15,z.spd),of<=0&&d0(-1);return}let a=Vt.target;if(a>=G){Cs();return}let l=a>=0?Math.min(.05,n):Math.min(.05,n)*Math.max(0,z.spd);if(Vt.life+=n,l>0){let $=Vt.pos,se=Math.max(Vt.R*.05,$.length()),P=Vt.R*Vt.R*.3;if(Vt.vel.addScaledVector($,-P/(se*se*se)*l*(a>=0?.08:1)),a>=0){Gd.set(le[a*3],le[a*3+1],le[a*3+2]);let K=Gd.distanceTo($),ce=Vt.vel.length();if(K<Math.max((tt[a]||2)*3.5,10)+ce*l*1.5){u_(a);return}Gd.sub($).normalize().multiplyScalar(ce),Vt.vel.lerp(Gd,1-Math.pow(.3,l))}$.addScaledVector(Vt.vel,l),Vt.trail.unshift($.clone()),Vt.trail.length>Rs+1&&(Vt.trail.length=Rs+1)}if(a<0&&Vt.life>6&&Vt.pos.length()>Vt.R*2.1){Cs();return}if(Vt.life>(a>=0?30:150)){Cs();return}let c=Mr.geometry.attributes.position.array;for(let $=0;$<3;$++)c[$*3]=Vt.pos.x,c[$*3+1]=Vt.pos.y,c[$*3+2]=Vt.pos.z;Mr.geometry.attributes.position.needsUpdate=!0;let u=R(Vt.R*.55/Math.max(1,Vt.pos.length()),.25,2.2),m=Mr.geometry.attributes.aAlpha.array;m[0]=1*u,m[1]=.34*u,m[2]=.11*u,Mr.geometry.attributes.aAlpha.needsUpdate=!0;let h=Vt.trail,y=h.length,b=Vt.dusty,T=Ie.position,L=T.x,A=T.y,D=T.z,O=s()*.5/Math.tan(Ie.fov*Math.PI/360),W=Math.max(1,T.distanceTo(Vt.pos))/O,B=$b();{let $=Vt.R*.34*u,se=Rs+1,P=0;for(let oe=0;oe<se;oe++){let Ce=oe*3;if(oe<y){let Me=h[oe],be=Me.length()||1,Re=oe/Rs,Se=$*Re*Re;Pt[Ce]=Me.x+Me.x/be*Se,Pt[Ce+1]=Me.y+Me.y/be*Se,Pt[Ce+2]=Me.z+Me.z/be*Se,P=oe}else Pt[Ce]=Pt[P*3],Pt[Ce+1]=Pt[P*3+1],Pt[Ce+2]=Pt[P*3+2]}let K=1,ce=.87,_e=.66,ke=0;for(let oe=0;oe<se;oe++){let Ce=oe*3,Me=oe/Rs,be=(oe>0?oe-1:0)*3,Re=(oe<se-1?oe+1:se-1)*3,Se=oe<y?(1-Me)*(1-Me*.72)*u*1.15*b:0;Rd(nf,rf,ke,Pt[Ce],Pt[Ce+1],Pt[Ce+2],Pt[Re]-Pt[be],Pt[Re+1]-Pt[be+1],Pt[Re+2]-Pt[be+2],Pt[Ce]-L,Pt[Ce+1]-A,Pt[Ce+2]-D,Se>0?(1.6+13*Me)*B*.5*W:0,K*Se,ce*Se,_e*Se),ke+=2}}{let $=Vt.pos,se=$.length()||1,P=$.x/se,K=$.y/se,ce=$.z/se,_e=Math.abs(P)<.9?1:0,ke=Math.abs(P)<.9?0:1,oe=ke*ce,Ce=-_e*ce,Me=_e*K-ke*P,be=Math.hypot(oe,Ce,Me)||1;oe/=be,Ce/=be,Me/=be;let Re=K*Me-ce*Ce,Se=ce*oe-P*Me,ge=P*Ce-K*oe,De=Vt.R*.62*u,re=u*1.25*(1.35-b*.55),xe=Vt.life,ve=($e,xt)=>{let Bt=Math.sin($e*7.4+xe*1.9)*.055*$e+Math.sin($e*3.1-xe*1.1)*.03*$e,Lt=Math.sin($e*5.3-xe*1.5)*.048*$e,Rt=De*$e;xt[0]=$.x+P*Rt+(oe*Bt+Re*Lt)*De,xt[1]=$.y+K*Rt+(Ce*Bt+Se*Lt)*De,xt[2]=$.z+ce*Rt+(Me*Bt+ge*Lt)*De},Le=d_,je=$e=>.72+.55*Math.abs(Math.sin($e*9.1+xe*2.3)),Be=ef+1;for(let $e=0;$e<Be;$e++)ve($e/ef,Le),Pt[$e*3]=Le[0],Pt[$e*3+1]=Le[1],Pt[$e*3+2]=Le[2];let qe=s_;for(let $e=0;$e<Be;$e++){let xt=$e*3,Bt=$e/ef,Lt=($e>0?$e-1:0)*3,Rt=($e<Be-1?$e+1:Be-1)*3,Fn=(1-Bt)*(1-Bt*.55)*re*je(Bt);Rd(nf,rf,qe,Pt[xt],Pt[xt+1],Pt[xt+2],Pt[Rt]-Pt[Lt],Pt[Rt+1]-Pt[Lt+1],Pt[Rt+2]-Pt[Lt+2],Pt[xt]-L,Pt[xt+1]-A,Pt[xt+2]-D,(1.1+2.4*Bt)*B*.5*W,.42*Fn,.72*Fn,1*Fn),qe+=2}}fo.geometry.attributes.position.needsUpdate=!0,fo.geometry.attributes.aColor.needsUpdate=!0}let d_=[0,0,0];function h0(){let n=new Map;if(!G||!le)return n;for(let a=0;a<G;a++){let l=Ae[a];n.set(l.fp||l.p,{x:le[a*3],y:le[a*3+1],z:le[a*3+2],r:tt[a]||2,cr:pt[a*3],cg:pt[a*3+1],cb:pt[a*3+2],mt:+l.mt||0,ct:+l.ct||0,n:l.n})}return n}let Ql=6;function u0(n){if(x.on||!n||!G)return;let a=new Set,l=new Map;for(let u=0;u<G;u++){let m=Ae[u],h=m.fp||m.p;a.add(h);let y=n.get(h),b=+m.mt||0;y?b&&y.mt&&b>y.mt+500&&na.push(h):(m.ct&&l.set(+m.ct,h),b&&na.push(h))}let c=0;return n.forEach((u,m)=>{a.has(m)||u.ct&&l.has(u.ct)||c++<Ql&&p0(u,"nova")}),na.length>6&&(na.length=6),c}function h_(){if(x.on||!G||!Al||!eo)return;let n=-1,a=0;for(let l=0;l<G;l++)eo[l]>a&&(a=eo[l],n=l);n<0||Date.now()-a>14*864e5||(na.push(ft(n)),Jl=2.5)}function u_(n){let a=Ae[n];p0({x:le[n*3],y:le[n*3+1],z:le[n*3+2],r:tt[n]||2,cr:.8,cg:.95,cb:1,n:a?a.n:""},"strike"),Fe.on||Kl(n,.9),gf(n,1.3),a&&ae(N("ev.comet",{n:a.n})),Cs(),Jl=1.4}let $l=[],Qi=null,f0=[];function f_(){if(Qi)return;Qi=za(Ql,(a,l,c,u,m)=>{c[a]=0,m[a]=0,u[a*3]=u[a*3+1]=u[a*3+2]=1},gr(900,0,1,!1)),Qi.renderOrder=4;let n=new w.RingGeometry(.8,1,72,1);for(let a=0;a<Ql;a++){let l=new w.Mesh(n,new w.MeshBasicMaterial({color:16777215,transparent:!0,opacity:0,fog:!1,blending:w.AdditiveBlending,depthWrite:!1,side:w.DoubleSide}));l.visible=!1,l.frustumCulled=!1,l.renderOrder=4,yt.add(l),f0.push(l)}}function p0(n,a){f_(),$l.length>=Ql&&$l.shift();let l=a==="nova";$l.push({x:n.x,y:n.y,z:n.z,r:Math.max(1.5,n.r),t:0,life:l?4.6:1.5,size:l?R(n.r*34,110,460):R(n.r*16,50,200),reach:l?34:9,cr:n.cr,cg:n.cg,cb:n.cb}),l&&(n.n&&ae(N("ev.nova",{n:n.n})),m0(n.x,n.y,n.z))}let Vd=new w.Vector3;function p_(n){if(!Qi)return;let a=Qi.geometry.attributes.position.array,l=Qi.geometry.attributes.aSize.array,c=Qi.geometry.attributes.aColor.array,u=Qi.geometry.attributes.aAlpha.array;for(let m=0;m<Ql;m++){let h=$l[m],y=f0[m];if(!h){u[m]=0,l[m]=0,y.visible=!1;continue}if(h.t+=n,h.t>=h.life){$l.splice(m,1),m--;continue}let b=h.t/h.life,T=Math.min(1,h.t/.16),L=T*Math.exp(-Math.max(0,h.t-.16)*(5.1/h.life)),A=1-T*.55;a[m*3]=h.x,a[m*3+1]=h.y,a[m*3+2]=h.z,l[m]=h.size*(.55+.45*T),u[m]=L*1.4,c[m*3]=F(h.cr,1,A),c[m*3+1]=F(h.cg,1,A),c[m*3+2]=F(h.cb,1,A);let D=1-Math.pow(1-b,2.2),O=h.r*(2+h.reach*D);y.visible=!0,y.position.set(h.x,h.y,h.z),y.scale.set(O,O,O),y.lookAt(Ie.position),y.material.opacity=Math.pow(1-b,1.7)*.85,y.material.color.setRGB(F(h.cr,1,.45),F(h.cg,1,.45),F(h.cb,1,.45))}Qi.geometry.attributes.position.needsUpdate=!0,Qi.geometry.attributes.aSize.needsUpdate=!0,Qi.geometry.attributes.aColor.needsUpdate=!0,Qi.geometry.attributes.aAlpha.needsUpdate=!0}function m0(n,a,l){if(!Te.on||!Te.ctx||z.sRip<.02)return;let c=Te.ctx,u=c.currentTime,m=R(.32*z.sRip,.001,.5),h=c.createGain();h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(m,u+.04),h.gain.exponentialRampToValueAtTime(3e-4,u+2.4);let y=h;try{if(c.createStereoPanner){let W=c.createStereoPanner();Vd.set(n,a,l).project(Ie),W.pan.value=Vd.z<1&&Number.isFinite(Vd.x)?R(Vd.x,-1,1)*.72:0,h.connect(W),y=W}}catch(W){y=h}y.connect(Te.bus||Te.master),Te.echo&&y.connect(Te.echo);let b=c.createOscillator();b.type="sine",b.frequency.setValueAtTime(96,u),b.frequency.exponentialRampToValueAtTime(34,u+1.8),b.connect(h),b.start(u),b.stop(u+2.5);let T=c.createBufferSource(),L=Math.floor(c.sampleRate*1.6),A=c.createBuffer(1,L,c.sampleRate),D=A.getChannelData(0);for(let W=0;W<L;W++)D[W]=(Math.random()*2-1)*(1-W/L);T.buffer=A;let O=c.createBiquadFilter();O.type="lowpass",O.frequency.setValueAtTime(900,u),O.frequency.exponentialRampToValueAtTime(70,u+1.6);let X=c.createGain();X.gain.value=.55,T.connect(O),O.connect(X),X.connect(h),T.start(u),T.stop(u+1.7)}function m_(n){p_(n)}function g_(n){let a=Ae[n],l=bt&&bt[n]?bt[n].kind:"wiki";return l==="core"?null:l==="moon"||l==="spiral"||l==="shell"?"cls.rock":Math.log(1+(a.inb|0))*1.55+Math.log(1+(a.w||0)/120)*.7>=3.6?"cls.giant":"cls.terr"}function af(n){return n>=6e3?"F":n>=5200?"G":n>=3700?"K":"M"}function v_(n){let a=[],l=g_(n);l&&a.push(N(l)),ri&&ri.indexOf(n)>=0&&a.push(N("cls.ringed"));let c=un&&un[n];return c&&c.temp&&a.push(N("cls.star",{s:af(c.temp),t:Math.round(c.temp/100)*100})),a.join("   \xB7   ")}function Hd(){if(!G){ae(N("need.vault"));return}let n=p("hud"),a=n.style.display,l=vt.getPixelRatio(),c=R(Math.round(3840/Math.max(1,o())),1,4);try{n.style.display="none",vt.setPixelRatio(c),vt.setSize(o(),s(),!1),Ie.aspect=o()/s(),Ie.updateProjectionMatrix();let u=s()/(2*Math.tan(Ie.fov*Math.PI/360))*c;Or.forEach(T=>{T.uniforms&&(T.uniforms.uScale.value=u)}),Sm(Math.max(1,o()*c),Math.max(1,s()*c)),ku();let m=vt.domElement,h=document.createElement("canvas");h.width=m.width,h.height=m.height;let y=h.getContext("2d");y.drawImage(m,0,0);let b=Math.max(11,Math.round(h.height*.014));y.font="500 "+b+"px ui-monospace,Consolas,monospace",y.textBaseline="alphabetic",y.fillStyle="rgba(150,225,255,.62)",y.fillText((U.meta.vault||"VAULT").toUpperCase(),b*1.6,h.height-b*2.6),y.fillStyle="rgba(200,235,255,.30)",y.fillText(G+" NOTES \xB7 "+(U.meta.edges|0)+" LINKS \xB7 "+Ue.length+" SYSTEMS",b*1.6,h.height-b*1.1),h.toBlob(T=>{if(!T){ae(N("poster.fail"));return}let L=URL.createObjectURL(T),A=document.createElement("a");A.href=L,A.download=(U.meta.vault||"vault").replace(/[^\w가-힣ぁ-んァ-ヶー一-龥.-]+/g,"_")+"-orrery-"+h.width+"x"+h.height+".png",A.click(),setTimeout(()=>URL.revokeObjectURL(L),3e4),ae(N("poster.ok",{w:h.width,h:h.height}))},"image/png")}catch(u){console.error(u),ae(N("poster.fail"))}finally{vt.setPixelRatio(l),n.style.display=a,zr()}}p("b-post").onclick=Hd;let sf={"9:16":{w:1080,h:1920,top:300,bot:440},"4:5":{w:1080,h:1350,top:240,bot:380},"1:1":{w:1080,h:1080,top:210,bot:330},"16:9":{w:1920,h:1080,top:200,bot:300}},x_="9:16",fn=1080,vn=1920,_r=300,mi=440,lf=vn-_r-mi;function cf(){return sf[z.cardShape]?z.cardShape:x_}function g0(){let n=sf[cf()];fn=n.w,vn=n.h,_r=n.top,mi=n.bot,lf=vn-_r-mi,j.bands=null,j.out=null,r.querySelectorAll("#card-shape u").forEach(a=>a.classList.toggle("on",a.dataset.s===cf()))}function y_(n){!sf[n]||j.rec||j.cd||(z.cardShape=n,de(),g0(),j.on&&(zr(),_s()))}r.querySelectorAll("#card-shape u").forEach(n=>{n.onclick=()=>y_(n.dataset.s)});let Wd=6,v0=15,w_=new Date(2027,1,1).getTime(),Ds=Date.now()<w_,qd=new Date().getMonth()===0?new Date().getFullYear()-1:new Date().getFullYear(),b_=11.5,M_=["yNotes","yWords","yMonth","yStreak","ySys","const"],x0=[["basic","age"],["basic","notes"],["basic","links"],["basic","systems"],["best","bigsys"],["best","cited"],["best","longest"],["act","year"],["act","words"],["act","month"],["act","streak"],["fun","ly"],["fun","rogue"],["fun","const"]].concat(Ds?[["yr","yNotes"],["yr","yWords"],["yr","yMonth"],["yr","yStreak"],["yr","ySys"]]:[]);Ds&&r.classList.add("wrap-on");let df=x0.map(n=>n[1]),__=["age","notes","links","systems","cited","const"];function S_(n){let a=n.d?Date.parse(n.d):0,l=+n.ct||0,c=a>0&&l>0?Math.min(a,l):a>0?a:l;return Number.isFinite(c)&&c>0?c:0}function E_(n){let a=2166136261;for(let u=0;u<n.length;u++)a^=n.charCodeAt(u),a=Math.imul(a,16777619);a>>>=0;let l=["Lyra","Cygnus","Draco","Aquila","Carina","Vela","Corona","Orion","Lacerta","Pyxis","Columba","Ursa"],c=["Memoriae","Scriptorum","Notarum","Ideae","Libri","Mentis","Verbi","Somnii","Studii","Lucis"];return l[a%l.length]+" "+c[(a>>>8)%c.length]}function A_(){let n=Me=>Math.round(Me).toLocaleString("en-US"),a={},l=new Date().getFullYear(),c=new Map,u=new Set,m=new Uint32Array(G),h=1/0,y=0,b=0,T=new Map,L=new Set,A=new Map,D=0,O=0;for(let Me=0;Me<G;Me++){let be=Ae[Me],Re=S_(be);if(y+=be.w||0,!Re)continue;Re<h&&(h=Re);let Se=new Date(Re);Se.getFullYear()===l&&b++;let ge=Se.getFullYear()+"."+String(Se.getMonth()+1).padStart(2,"0");c.set(ge,(c.get(ge)||0)+1);let De=Math.floor((Re-Se.getTimezoneOffset()*6e4)/864e5);if(u.add(De),Ds&&Se.getFullYear()===qd){D++,O+=be.w||0,T.set(ge,(T.get(ge)||0)+1),L.add(De);let re=un[Me];re&&A.set(re,(A.get(re)||0)+1)}}for(let Me=0;Me<Ze.length;Me++){let be=Ze[Me][0],Re=Ze[Me][1];be<G&&m[be]++,Re<G&&m[Re]++}let X=Me=>{let be=-1,Re=0;for(let Se=0;Se<G;Se++){let ge=Me(Ae[Se]);ge>Re&&(Re=ge,be=Se)}return be};a.age=h<1/0?{v:N("cu.days",{n:n((Date.now()-h)/864e5)})}:null,a.notes={v:n(G)},a.links=U.meta.edges|0?{v:n(U.meta.edges|0)}:null,a.systems={v:n(Ue.length)};let W=null;Ue.forEach(Me=>{(!W||Me.n>W.n)&&(W=Me)}),a.bigsys=W?{v:Fd(W),name:!0,u:N("cu.notes",{n:n(W.n)})}:null;let B=X(Me=>Me.inb|0);a.cited=B>=0?{v:Ae[B].n,name:!0,u:N("cu.cites",{n:n(Ae[B].inb)})}:null;let $=X(Me=>Me.w|0);a.longest=$>=0?{v:Ae[$].n,name:!0,u:N("cu.words",{n:n(Ae[$].w)})}:null,a.year=h<1/0?{v:n(b)}:null,a.words=y?{v:n(y)}:null;let se="",P=0;c.forEach((Me,be)=>{Me>P&&(P=Me,se=be)}),a.month=se?{v:se,u:N("cu.notes",{n:n(P)})}:null;let K=[...u].sort((Me,be)=>Me-be),ce=0,_e=0,ke=NaN;K.forEach(Me=>{ce=Me===ke+1?ce+1:1,ke=Me,ce>_e&&(_e=ce)}),a.streak=_e?{v:N("cu.days",{n:n(_e)})}:null;let oe=0;for(let Me=0;Me<Ze.length;Me++){let be=Ze[Me][0],Re=Ze[Me][1];be>=G||Re>=G||(oe+=Math.hypot(le[be*3]-le[Re*3],le[be*3+1]-le[Re*3+1],le[be*3+2]-le[Re*3+2]))}a.ly=oe?{v:N("cu.ly",{n:n(oe/100)})}:null;let Ce=0;for(let Me=0;Me<G;Me++)m[Me]||Ce++;if(a.rogue={v:n(Ce)},a.const={v:E_(String(U.meta.vault||"")),name:!0},Ds){a.yNotes=D?{v:n(D)}:null,a.yWords=O?{v:n(O)}:null;let Me="",be=0;T.forEach((ve,Le)=>{ve>be&&(be=ve,Me=Le)}),a.yMonth=Me?{v:Me,u:N("cu.notes",{n:n(be)})}:null;let Re=[...L].sort((ve,Le)=>ve-Le),Se=0,ge=0,De=NaN;Re.forEach(ve=>{Se=ve===De+1?Se+1:1,De=ve,Se>ge&&(ge=Se)}),a.yStreak=ge?{v:N("cu.days",{n:n(ge)})}:null;let re=null,xe=0;A.forEach((ve,Le)=>{ve>xe&&(xe=ve,re=Le)}),a.ySys=re?{v:Fd(re),name:!0,u:N("cu.notes",{n:n(xe)})}:null}return a}function T_(){let n=o(),a=s(),l=20,c=16,u=Math.round(R(n*.3,210,268)),m=a-2*l,h=m*fn/vn,y=n-2*l-u-c;h>y&&(h=Math.max(90,y),m=h*vn/fn),h=Math.round(h),m=Math.round(m);let b=Math.round(Math.max(l,(n-h-c-u)/2)),T=Math.round((a-m)/2),L=h/fn;j.frame={x:b,y:T,w:h,h:m},j.hole={x:b,y:Math.round(T+_r*L),w:h,h:Math.max(1,Math.round(lf*L))};let A=p("card-frame");A.style.left=b+"px",A.style.top=T+"px",A.style.width=h+"px",A.style.height=m+"px";let D=p("card-pnl");D.style.left=b+h+c+"px",D.style.top=T+"px",D.style.width=u+"px",D.style.maxHeight=m+"px",Mn.style.left=j.hole.x+"px",Mn.style.top=j.hole.y+"px",Mn.style.width=j.hole.w+"px",Mn.style.height=j.hole.h+"px",Mn.style.right="auto",Mn.style.bottom="auto",vt.setPixelRatio(fn/j.hole.w),Xd()}function L_(){let n=getComputedStyle(p("hud"));return{mono:n.getPropertyValue("--mono").trim()||"monospace",kr:n.getPropertyValue("--kr").trim()||"sans-serif"}}function R_(){let n=new Date,a=l=>String(l).padStart(2,"0");return n.getFullYear()+"."+a(n.getMonth()+1)+"."+a(n.getDate())}function ec(n,a,l,c,u,m,h,y,b){let T=m,L=()=>{n.font=y+" "+T+"px "+h,"letterSpacing"in n&&(n.letterSpacing=(b*T).toFixed(1)+"px")};for(L();n.measureText(a).width>u&&T>m*.62;)T-=2,L();let A=a;if(n.measureText(A).width>u){for(;A.length>1&&n.measureText(A+"\u2026").width>u;)A=A.slice(0,-1);A+="\u2026"}n.fillText(A,l,c),"letterSpacing"in n&&(n.letterSpacing="0px")}function y0(n){let a=L_(),l="#02040a",c=110,u=n.createLinearGradient(0,0,0,_r+c);u.addColorStop(0,l),u.addColorStop(_r/(_r+c),l),u.addColorStop(1,"rgba(2,4,10,0)"),n.fillStyle=u,n.fillRect(0,0,fn,_r+c),u=n.createLinearGradient(0,vn-mi-c,0,vn),u.addColorStop(0,"rgba(2,4,10,0)"),u.addColorStop(c/(mi+c),l),u.addColorStop(1,l),n.fillStyle=u,n.fillRect(0,vn-mi-c,fn,mi+c),n.strokeStyle="rgba(92,225,255,.7)",n.lineWidth=2;let m=40,h=34;n.beginPath(),n.moveTo(m,m+h),n.lineTo(m,m),n.lineTo(m+h,m),n.moveTo(fn-m,vn-m-h),n.lineTo(fn-m,vn-m),n.lineTo(fn-m-h,vn-m),n.stroke(),n.textAlign="center",n.textBaseline="alphabetic",n.fillStyle="#eaf9ff",n.shadowColor="rgba(92,225,255,.55)",n.shadowBlur=26,ec(n,String(U.meta.vault||"VAULT").toUpperCase(),fn/2,Math.round(_r*.54),fn-160,74,a.kr,"600",.2),n.shadowBlur=0,n.fillStyle="rgba(92,225,255,.6)",ec(n,j.wrap?"\u2726  "+qd+"  "+N("card.wrap.sub").toUpperCase()+"  \u2726":"\u2014  "+R_()+"  \u2014",fn/2,Math.round(_r*.733),fn-180,24,j.wrap?a.kr:a.mono,"500",.3);let y=j.sel.filter(T=>j.vals&&j.vals[T]),b=y.length;if(b){let L=fn>=1600||b<=3?[y]:b===4?[y.slice(0,2),y.slice(2)]:[y.slice(0,3),y.slice(3)],A=mi<440,D=L.length===1?[vn-mi*.573]:A?[vn-mi*.8,vn-mi*.42]:[vn-mi*.764,vn-mi*.368],O=L.length===1?Math.min(1,mi/300):Math.min(1,mi/440);L.forEach((X,W)=>{let B=(fn-120)/X.length;X.forEach(($,se)=>{let P=60+B*(se+.5),K=j.vals[$];n.fillStyle=K.name?"#eaf9ff":"#5ce1ff",ec(n,K.v,P,Math.round(D[W]),B-34,Math.round((K.name?44:66)*O),K.name?a.kr:a.mono,"600",K.name?0:.02),n.fillStyle="rgba(223,246,255,.58)",ec(n,N("cs."+$)+(K.u?"  \xB7  "+K.u:""),P,Math.round(D[W]+48*O),B-16,Math.round(27*O),a.kr,"500",.04)})})}n.fillStyle="rgba(223,246,255,.3)",ec(n,N("card.mark"),fn/2,vn-54,900,22,a.mono,"500",.22)}function Xd(){if(!j.on||!j.frame)return;let n=p("card-bands"),a=j.frame,l=devicePixelRatio||1;n.width=Math.round(a.w*l),n.height=Math.round(a.h*l),n.style.width=a.w+"px",n.style.height=a.h+"px";let c=n.getContext("2d");c.setTransform(n.width/fn,0,0,n.height/vn,0,0),c.clearRect(0,0,fn,vn),y0(c),j.bands||(j.bands=document.createElement("canvas"),j.bands.width=fn,j.bands.height=vn);let u=j.bands.getContext("2d");u.setTransform(1,0,0,1,0,0),u.clearRect(0,0,fn,vn),y0(u)}function hf(){j.out||(j.out=document.createElement("canvas"),j.out.width=fn,j.out.height=vn);let n=j.out.getContext("2d");return n.fillStyle="#02040a",n.fillRect(0,0,fn,vn),n.drawImage(Mn,0,_r,fn,lf),n.drawImage(j.bands,0,0),j.out}function uf(){let n=p("card-opts");n.replaceChildren(),["basic","best","act","fun"].concat(Ds?["yr"]:[]).forEach(a=>{let l=document.createElement("div");l.className="cgh",l.textContent=(a==="yr"?qd+" ":"")+N("card.g."+a),n.appendChild(l),x0.filter(c=>c[0]===a).forEach(c=>{let u=c[1],m=j.vals[u],h=document.createElement("div");h.className="crow",h.classList.toggle("on",j.sel.indexOf(u)>=0),h.classList.toggle("na",!m);let y=document.createElement("span");y.textContent=N("cs."+u);let b=document.createElement("i");b.textContent=m?m.v:"\u2014",h.appendChild(y),h.appendChild(b),h.onclick=()=>C_(u),n.appendChild(h)})}),p("card-n").textContent=j.sel.length+" / "+Wd}function C_(n){if(!j.vals[n]||j.rec||j.cd)return;j.wrap=!1;let a=j.sel.indexOf(n);if(a>=0)j.sel.splice(a,1);else if(j.sel.length<Wd)j.sel.push(n);else{ae(N("card.full"));return}j.sel.sort((l,c)=>df.indexOf(l)-df.indexOf(c)),z.card=j.sel.slice(),de(),uf(),Xd()}function ff(){if(x.on||j.on)return;if(!G){ae(N("need.vault"));return}ht&&Ns(),Wf(),Bn(-1),hn=-1,j.vals=A_();let n=Array.isArray(z.card)?z.card.filter(a=>df.indexOf(a)>=0):__;j.sel=n.filter(a=>j.vals[a]).slice(0,Wd),j.on=!0,g0(),r.classList.add("card"),uf(),zr(),_s()}function w0(){j.on&&(j.rec&&pf(),E0(),j.on=!1,j.wrap=!1,r.classList.remove("card"),["left","top","width","height","right","bottom"].forEach(n=>{Mn.style[n]=""}),vt.setPixelRatio(Et.base*Et.now),zr())}function D_(){return(U.meta.vault||"vault").replace(/[^\w가-힣ぁ-んァ-ヶー一-龥.-]+/g,"_")+(j.wrap?"-orrery-"+qd:"-orrery-card")+"-"+cf().replace(":","x")}function b0(n,a,l){if(!n||!n.size){ae(N("card.fail"));return}let c=URL.createObjectURL(n),u=document.createElement("a");u.href=c,u.download=D_()+"."+a,u.click(),setTimeout(()=>URL.revokeObjectURL(c),3e4),ae(N(l||"card.saved",{f:u.download}),5e3)}function F_(){j.on&&!j.rec&&!j.cd&&(j.shot=!0)}function P_(){if(typeof MediaRecorder=="undefined"||!MediaRecorder.isTypeSupported)return"";let n=["video/mp4;codecs=avc1.640028","video/mp4;codecs=avc1.42E01F","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];for(let a=0;a<n.length;a++)if(MediaRecorder.isTypeSupported(n[a]))return n[a];return""}let M0=0;function _0(n){if(!j.on||j.rec||j.cd)return;n!==!0&&j.wrap&&(j.wrap=!1,Xd());let a=P_();if(!a||!(j.bands&&"captureStream"in j.bands)){ae(N("card.norec"));return}let l=3;j.cd=1,p("card").classList.add("arm");let c=()=>{if(j.cd){if(l>0){p("card-cd").textContent=l,l--,M0=setTimeout(c,800);return}p("card-cd").textContent="",j.cd=0,n===!0&&S0(!0),N_(a)}};c()}function k_(){if(!Ds||!j.on||j.rec||j.cd)return;let n=M_.filter(a=>j.vals[a]).slice(0,Wd);if(!j.vals.yNotes){ae(N("card.wrap.none"),5e3);return}j.wrap=!0,j.sel=n,uf(),Xd(),_0(!0)}function S0(n){n?(j.wrapRate=Fe.rate,Fe.rate=Fe.playSec/b_,Ls(!0)):j.wrapRate!==void 0&&(Fe.rate=j.wrapRate,j.wrapRate=void 0,Ls(!1))}function E0(){clearTimeout(M0),j.cd=0,p("card-cd").textContent="",p("card").classList.remove("arm")}function N_(n){let a=hf(),l,c;try{l=a.captureStream(30),c=new MediaRecorder(l,{mimeType:n,videoBitsPerSecond:12e6})}catch(m){console.error("vault-orrery: card recorder",m),ae(N("card.norec")),p("card").classList.remove("arm");return}let u=[];c.ondataavailable=m=>{m.data&&m.data.size&&u.push(m.data)},c.onstop=()=>{l.getTracks().forEach(h=>h.stop());let m=n.indexOf("mp4")>=0;b0(new Blob(u,{type:n.split(";")[0]}),m?"mp4":"webm",m?"card.saved":"card.webm")},j.rec={rec:c,live:!0,t0:performance.now()},p("card").classList.remove("arm"),p("card").classList.add("rec"),p("card-bar").style.width="0%",p("card-t").textContent=N("card.stop"),c.start(500)}function pf(){let n=j.rec;if(n){n.live=!1,j.rec=null,p("card").classList.remove("rec");try{n.rec.stop()}catch(a){console.error("vault-orrery: card recorder",a)}S0(!1)}}function I_(){if(j.shot&&(j.shot=!1,hf().toBlob(n=>b0(n,"png"),"image/png")),j.rec&&j.rec.live){hf();let n=(performance.now()-j.rec.t0)/1e3;p("card-bar").style.width=Math.min(100,n/v0*100)+"%",n>=v0&&pf()}}p("dk-card").onclick=ff,p("card-x").onclick=w0,p("card-png").onclick=F_,p("card-mp4").onclick=()=>_0(!1),p("card-wrap").onclick=k_;let Te={on:!1,ctx:null,master:null,wind:null,move:null,holo:null,bus:null,echo:null,wetIn:null,dry:null,wet:null,wetLP:null,conv:null,dl:null,dlLP:null,fb:null,droneFilt:null,drone:[],irSecs:0},O_=[{f:41.2,w:"sine",lvl:.42,swing:.1,lf:.021},{f:55,w:"triangle",lvl:.3,swing:.12,lf:.031},{f:82.4,w:"sawtooth",lvl:.1,swing:.05,lf:.043,det:-6},{f:82.4,w:"sawtooth",lvl:.1,swing:.05,lf:.037,det:7},{f:164.8,w:"triangle",lvl:.09,swing:.05,lf:.027,det:4},{f:659.3,w:"sine",lvl:.03,swing:.028,lf:.019}];function A0(n,a){let l=Math.floor(n.sampleRate*a),c=n.createBuffer(1,l,n.sampleRate),u=c.getChannelData(0),m=0;for(let h=0;h<l;h++)m=m*.985+(Math.random()*2-1)*.12,u[h]=m;return c}function T0(n,a,l){let c=Math.max(1,Math.floor(n.sampleRate*a)),u=n.createBuffer(2,c,n.sampleRate),m=Math.floor(n.sampleRate*.028);for(let h=0;h<2;h++){let y=u.getChannelData(h),b=0;for(let T=0;T<c;T++){let L=T/c;b+=(Math.random()*2-1-b)*(.3-L*.24);let A=Math.pow(1-L,l);y[T]=b*A*(T<m?T/m*(T/m):1)}for(let T=0;T<7;T++){let L=Math.floor(n.sampleRate*(.03+Math.random()*.11));L<c&&(y[L]+=(Math.random()*2-1)*.3*(1-T/7))}}return u}function B_(){if(Te.ctx)return!0;let n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;try{let a=new n,l=a.createGain();l.gain.value=0,l.connect(a.destination);let c=a.createGain(),u=a.createGain();u.gain.value=.52,c.connect(u),u.connect(l);let m=a.createDelay(.5);m.delayTime.value=.045;let h=a.createConvolver();h.buffer=T0(a,z.sRoom,2.7),Te.irSecs=z.sRoom;let y=a.createBiquadFilter();y.type="lowpass",y.frequency.value=Pe,y.Q.value=.4;let b=a.createGain();b.gain.value=st,c.connect(m),m.connect(h),h.connect(y),y.connect(b),b.connect(l);let T=a.createGain(),L=a.createDelay(4);L.delayTime.value=z.sEchoT;let A=a.createBiquadFilter();A.type="lowpass",A.frequency.value=1150;let D=a.createGain();D.gain.value=z.sEcho,T.connect(L),L.connect(A),A.connect(D),D.connect(L),A.connect(c);let O=a.createBiquadFilter();O.type="lowpass",O.frequency.value=mt,O.Q.value=.7;let X=a.createBiquadFilter();X.type="highpass",X.frequency.value=34,X.Q.value=.5,O.connect(X),X.connect(c);let W=a.createOscillator();W.frequency.value=.023;let B=a.createGain();B.gain.value=90,W.connect(B),B.connect(O.frequency),W.start(),Te.drone.length=0,O_.forEach((re,xe)=>{let ve=re.f,Le=a.createOscillator();Le.type=re.w,Le.frequency.value=ve,re.det&&(Le.detune.value=re.det);let je=a.createGain();je.gain.value=re.lvl;let Be=a.createOscillator();Be.frequency.value=re.lf;let qe=a.createGain();qe.gain.value=re.swing,Be.connect(qe),qe.connect(je.gain),Be.start(),Le.connect(je),je.connect(O),Le.start(),Te.drone.push({o:Le,g:je,lg:qe,base:ve,lvl:re.lvl,swing:re.swing})});let $=A0(a,4),se=a.createBufferSource();se.buffer=$,se.loop=!0;let P=a.createBiquadFilter();P.type="bandpass",P.frequency.value=420,P.Q.value=.9;let K=a.createOscillator();K.frequency.value=.017;let ce=a.createGain();ce.gain.value=260,K.connect(ce),ce.connect(P.frequency),K.start();let _e=a.createGain();_e.gain.value=0;let ke=a.createOscillator();ke.frequency.value=.045;let oe=a.createGain();oe.gain.value=0,ke.connect(oe),oe.connect(_e.gain),ke.start(),se.connect(P),P.connect(_e),_e.connect(c),se.start(),Te.wind={g:_e,lg:oe,lvl:.1};let Ce=a.createBufferSource();Ce.buffer=$,Ce.loop=!0;let Me=a.createBiquadFilter();Me.type="lowpass",Me.frequency.value=260,Me.Q.value=.6;let be=a.createGain();be.gain.value=0,Ce.connect(Me),Me.connect(be),be.connect(c),Ce.start(),Te.move={g:be,lp:Me};let Re=a.createOscillator();Re.type="sine",Re.frequency.value=1318.5;let Se=a.createGain();Se.gain.value=0;let ge=a.createOscillator();ge.frequency.value=5.3;let De=a.createGain();return De.gain.value=.004,ge.connect(De),De.connect(Se.gain),ge.start(),Re.connect(Se),Se.connect(c),Re.start(),Te.holo={o:Re,g:Se},Te.ctx=a,Te.master=l,Te.bus=c,Te.echo=T,Te.wetIn=m,Te.dry=u,Te.wet=b,Te.wetLP=y,Te.conv=h,Te.dl=L,Te.dlLP=A,Te.fb=D,Te.droneFilt=O,!0}catch(a){return console.error(a),!1}}function mf(){let n=Te;if(!n.ctx)return;let a=n.ctx.currentTime,l=(u,m,h)=>u.setTargetAtTime(m,a,h||.06);n.master.gain.cancelScheduledValues(a),l(n.master.gain,n.on?.28*z.sVol:0,.35),l(n.wet.gain,st,.12),n.wetLP.frequency.setTargetAtTime(Pe,a,.1),n.dlLP.frequency.setTargetAtTime(R(Pe*.68,200,6e3),a,.1),l(n.fb.gain,z.sEcho,.1),n.dl.delayTime.setTargetAtTime(z.sEchoT,a,.2),n.droneFilt.frequency.setTargetAtTime(mt,a,.12);let c=Math.pow(2,z.sTune/12);n.drone.forEach(u=>{u.o.frequency.setTargetAtTime(u.base*c,a,.3),l(u.g.gain,u.lvl*z.sDrone,1.4),l(u.lg.gain,u.swing*z.sDrone,1.4)}),n.wind&&(l(n.wind.g.gain,n.wind.lvl*z.sDrone,1.4),l(n.wind.lg.gain,n.wind.lvl*.45*z.sDrone,1.4)),U_()}let L0=0;function U_(){!Te.ctx||!Te.conv||Math.abs(z.sRoom-Te.irSecs)<.05||(clearTimeout(L0),L0=setTimeout(()=>{!Te.ctx||!Te.conv||(Te.irSecs=z.sRoom,Te.conv.buffer=T0(Te.ctx,z.sRoom,2.7))},260))}function ia(n){if(n&&!B_()){ae(N("audio.no"));return}Te.on=!!n,z.snd=Te.on,de(),p("b-snd").classList.toggle("am",Te.on),nc(),Te.ctx&&(Te.on&&Te.ctx.state==="suspended"&&Te.ctx.resume(),mf()),ae(N(Te.on?"audio.on":"audio.off"))}function Fs(n){let a=hi[R(z.sScale|0,0,hi.length-1)].s,l=a[Math.abs(n*7+Ae[n].n.length)%a.length];return 220*Math.pow(2,(l+(Ae[n].k==="raw"?0:12)+z.sTune)/12)}let ra=new w.Vector3;function R0(n){return n<0||n>=G||!le||(ra.set(le[n*3],le[n*3+1],le[n*3+2]).project(Ie),!(ra.z<1)||!Number.isFinite(ra.x))?0:R(ra.x,-1,1)*.72}function Yd(n,a,l,c){let u=Te.ctx,m=Fs(n),h=u.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(l,a+.04),h.gain.exponentialRampToValueAtTime(4e-4,a+c);let y=h;try{if(u.createStereoPanner){let b=u.createStereoPanner();b.pan.value=R0(n),h.connect(b),y=b}}catch(b){y=h}y.connect(Te.bus||Te.master),Te.echo&&y.connect(Te.echo),[[m,1,1],[m*1.0035,.45,1],[m*2,.26,.8],[m*2.76,.12,.55],[m*3.98,.07,.4],[m*5.4,.04,.3]].forEach(([b,T,L])=>{let A=u.createOscillator();A.type="sine",A.frequency.value=b;let D=u.createGain();D.gain.setValueAtTime(T,a),D.gain.exponentialRampToValueAtTime(T*.02+1e-5,a+Math.max(.15,c*L)),A.connect(D),D.connect(h),A.start(a),A.stop(a+c+.2)})}function z_(n,a,l){let c=Te.ctx,u=Fs(n)*2,m=c.createGain();m.gain.setValueAtTime(1e-4,a),m.gain.exponentialRampToValueAtTime(l,a+.004),m.gain.exponentialRampToValueAtTime(l*.35,a+.09),m.gain.exponentialRampToValueAtTime(3e-4,a+.95);let h=m;try{if(c.createStereoPanner){let b=c.createStereoPanner();b.pan.value=R0(n),m.connect(b),h=b}}catch(b){h=m}h.connect(Te.bus||Te.master),Te.echo&&h.connect(Te.echo);let y=c.createOscillator();y.type="sine",y.frequency.setValueAtTime(u*.75,a),y.frequency.exponentialRampToValueAtTime(u,a+.05),y.connect(m),y.start(a),y.stop(a+1.15),[[2.756,.24,.42],[5.404,.1,.2]].forEach(([b,T,L])=>{let A=c.createOscillator();A.type="sine",A.frequency.setValueAtTime(u*b*.97,a),A.frequency.exponentialRampToValueAtTime(u*b,a+.035);let D=c.createGain();D.gain.setValueAtTime(1e-4,a),D.gain.exponentialRampToValueAtTime(T,a+.003),D.gain.exponentialRampToValueAtTime(1e-4,a+L),A.connect(D),D.connect(m),A.start(a),A.stop(a+L+.1)})}function G_(n){!Te.on||!Te.ctx||n<0||n>=G||Kt<.02||Yd(n,Te.ctx.currentTime,.15*Kt,wn)}let tc=0;function gf(n,a){if(!Te.on||!Te.ctx||n<0||n>=G||z.sRip<.02)return;let l=Te.ctx.currentTime;if(tc<l&&(tc=l),tc-l>.6)return;let c=tc;tc+=.056+Math.random()*.042,z_(n,c,R(.11*a*z.sRip,5e-4,.26))}function V_(){if(!Te.on||!Te.ctx||!Te.droneFilt)return;let n=Te.ctx.currentTime,a=Math.max(600,(Ni||1200)*2.2),l=R((Q.dist-160)/a,0,1),c=l*l*(3-2*l);if(Te.droneFilt.frequency.setTargetAtTime(mt*(1.25-.6*c),n,.35),Te.wet.gain.setTargetAtTime(st*(.82+.34*c),n,.35),Te.dry.gain.setTargetAtTime(.52*(1.12-.3*c),n,.35),Te.move){let u=Ie.position.distanceTo(C0);C0.copy(Ie.position);let m=R(u/Math.max(30,Q.dist*.02),0,1);Te.move.g.gain.setTargetAtTime(m*.14*(.45+.55*z.sDrone),n,.18),Te.move.lp.frequency.setTargetAtTime(200+m*520,n,.25)}Te.holo&&Te.holo.g.gain.setTargetAtTime(ht?.011:0,n,.7)}let C0=new w.Vector3;function D0(n,a){if(!Te.on||!Te.ctx)return;let l=Te.ctx,c=l.currentTime,u=l.createBufferSource();u.buffer=A0(l,1.2);let m=l.createBiquadFilter();m.type="bandpass",m.Q.value=1.4,m.frequency.setValueAtTime(n?260:2400,c),m.frequency.exponentialRampToValueAtTime(n?2400:260,c+.7);let h=l.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(.13,c+.12),h.gain.exponentialRampToValueAtTime(3e-4,c+.85),u.connect(m),m.connect(h),h.connect(Te.bus),Te.echo&&h.connect(Te.echo),u.start(c),u.stop(c+1),n&&a>=0&&a<G&&(Yd(a,c+.1,.07,3.2),Te.holo.o.frequency.setTargetAtTime(Fs(a)*4,c,.3))}p("b-snd").onclick=()=>{ia(!Te.on),Te.on&&(z.adv=!0,z.tab="sound",zf(),ca(),Ln(),de())};let F0=["\u25E1","\u263E","\u2727","\u224B","\u25C7"];function H_(){if(J)return J;let n=document.createElement("div");n.id="sndstage";let a=document.createElement("div");a.className="top";let l=document.createElement("div");l.className="mini",l.id="sndpow",l.onclick=()=>{ia(!Te.on),Te.on&&N0()};let c=document.createElement("canvas");c.id="sndscope",a.appendChild(l),a.appendChild(c);let u=document.createElement("div");u.className="cap",u.id="sndcap";let m=document.createElement("div");m.id="sndmoods",hi.forEach((y,b)=>{let T=document.createElement("u");T.dataset.m=b,T.title=y.n,T.innerHTML="<i>"+F0[b%F0.length]+"</i><span></span>",T.onclick=()=>{z.sScale=b,Te.on||ia(!0),de(),ir(),nc(),N0(),T.classList.remove("play"),T.offsetWidth,T.classList.add("play")},m.appendChild(T)});let h=document.createElement("div");return h.className="mini",h.id="sndbox",h.onclick=()=>{z.sBox=!z.sBox,z.sBox&&!Te.on&&ia(!0),ue=null,de(),nc(),ae(N(z.sBox?"snd.box.on":"snd.box.off"))},n.appendChild(a),n.appendChild(u),n.appendChild(m),n.appendChild(h),J=n,n}function nc(){if(!J)return;let n=J.querySelector("#sndpow");n.textContent=N(Te.on?"snd.off":"snd.on"),n.classList.toggle("on",Te.on),J.querySelector("#sndcap").textContent=N("snd.mood");let a=R(z.sScale|0,0,hi.length-1);J.querySelectorAll("#sndmoods u").forEach(c=>{let u=+c.dataset.m;c.querySelector("span").textContent=N("snd.m"+u),c.classList.toggle("on",u===a)});let l=J.querySelector("#sndbox");l.innerHTML=N("snd.box")+"<small></small>",l.querySelector("small").textContent=N("snd.box.t"),l.classList.toggle("on",!!z.sBox)}let po=null;function W_(){if(po)return po;let n=document.createElement("div");n.id="wgtstage";let a=h=>{let y=document.createElement("div");return y.className="mini",y.id=h,y.innerHTML="<span></span><em></em><small></small>",y},l=a("wgtmini"),c=a("wgtfloat");l.onclick=()=>k0("mini"),c.onclick=()=>k0("float");let u=document.createElement("div");u.className="cap",u.id="wgtcap";let m=document.createElement("div");return m.id="wgtframes",["close","medium","whole"].forEach(h=>{let y=document.createElement("u");y.dataset.f=h,y.onclick=()=>{if(nt.widgets){try{nt.widgets.set("frame",h)}catch(b){console.error("vault-orrery: widgets",b)}jd()}},m.appendChild(y)}),n.appendChild(l),n.appendChild(c),n.appendChild(u),n.appendChild(m),po=n,n}function P0(){if(!nt.widgets)return null;try{return nt.widgets.get()||null}catch(n){return null}}function k0(n){let a=P0();if(!a)return;let l=!a[n];try{nt.widgets.set(n,l)}catch(u){console.error("vault-orrery: widgets",u)}let c=po&&po.querySelector(n==="mini"?"#wgtmini":"#wgtfloat");c&&(c.classList.toggle("on",l),c.querySelector("em").textContent=N(l?"wgt.on":"wgt.off"))}function jd(){if(!po)return;let n=P0()||{};[["#wgtmini","mini"],["#wgtfloat","float"]].forEach(([a,l])=>{let c=po.querySelector(a);c.querySelector("span").textContent=N("wgt."+l),c.querySelector("em").textContent=N(n[l]?"wgt.on":"wgt.off"),c.querySelector("small").textContent=N("wgt."+l+".t"),c.classList.toggle("on",!!n[l])}),po.querySelector("#wgtcap").textContent=N("wgt.frame"),po.querySelectorAll("#wgtframes u").forEach(a=>{a.textContent=N("wgt.f."+a.dataset.f),a.classList.toggle("on",n.frame===a.dataset.f)})}function N0(){if(!Te.on||!Te.ctx||!G)return;let n=[];for(let u=0;u<G;u++)u!==ct&&n.push(u);n.sort((u,m)=>(Ae[m].inb|0)-(Ae[u].inb|0));let a=new Set,l=[];for(let u of n.slice(0,40)){let m=Math.round(Fs(u));if(a.has(m)||(a.add(m),l.push(u)),l.length>=6)break}l.sort((u,m)=>Fs(u)-Fs(m));let c=Te.ctx.currentTime+.04;l.forEach((u,m)=>Yd(u,c+m*.17,.12,2.8))}function q_(){if(!J||!J.isConnected||!J.offsetParent)return;let n=J.querySelector("#sndscope"),a=Math.max(1,Math.round(n.clientWidth*(devicePixelRatio||1))),l=Math.max(1,Math.round(n.clientHeight*(devicePixelRatio||1)));n.width!==a&&(n.width=a),n.height!==l&&(n.height=l);let c=n.getContext("2d");c.clearRect(0,0,a,l),Te.ctx&&!Te.scope&&(Te.scope=Te.ctx.createAnalyser(),Te.scope.fftSize=1024,Te.master.connect(Te.scope));let u=Te.on&&Te.scope;u&&((!he||he.length!==Te.scope.fftSize)&&(he=new Float32Array(Te.scope.fftSize)),Te.scope.getFloatTimeDomainData(he)),c.lineWidth=Math.max(1,l/22),c.strokeStyle=u?"rgba(255,190,90,.9)":"rgba(92,225,255,.35)",c.shadowColor=u?"rgba(255,182,72,.6)":"transparent",c.shadowBlur=u?l/5:0,c.beginPath();let m=u?he.length:2;for(let h=0;h<m;h++){let y=h/(m-1)*a,b=u?R(he[h]*4.5,-1,1):0,T=l/2-b*(l/2-2);h?c.lineTo(y,T):c.moveTo(y,T)}c.stroke()}let Kd=8;function X_(){if(!z.sBox||!Te.on||!Te.ctx||!G||!le){ue=null;return}(!ue||ue.length!==G)&&(ue=new Int16Array(G).fill(-1));let n=Ie.position,a=Te.ctx.currentTime;for(let l=0;l<G;l++){let c=bt[l];if(l===ct||!c||!c.anchor||!c.anchor.pos)continue;let u=c.anchor.pos,m=Math.atan2(le[l*3+2]-u.z,le[l*3]-u.x),h=Math.atan2(n.z-u.z,n.x-u.x),y=(m-h)/C;y-=Math.floor(y);let b=Math.floor(y*Kd),T=ue[l];if(ue[l]=b,T<0||T===b)continue;let L=(b-T+Kd)%Kd;L!==1&&L!==Kd-1||(ra.set(le[l*3],le[l*3+1],le[l*3+2]).project(Ie),!(!(ra.z<1)||Math.abs(ra.x)>1.02||Math.abs(ra.y)>1.02)&&(Ee<a&&(Ee=a),!(Ee-a>.35)&&(Yd(l,Ee,c.kind==="wiki"?.06:.035,2.2),Ee+=.12)))}}if(z.snd){let n=()=>{M("pointerdown",n),M("keydown",n),ia(!0)};g("pointerdown",n),g("keydown",n)}let te={root:-1,sel:-1,trail:[],hint:null,hop2:!1,list:[],has:new Set,cnt:[0,0,0],rr:[0,0,0],anchor:new w.Vector3,guide:null,sect:null,star:null,holo:null,retic:null,pRoot:[],pCross:[]},vf=26,Y_=34,ic=[19,10.5,6.6],xf=[0,250,460],j_=[0,36,24],I0=[0,.062,-.094],O0=[0,0,1.95],K_=7e-5,ht=!1;te.hop2=!!z.mmHop;let Ps=[],ks=[];for(let n=0;n<3;n++){let a=Math.cos(I0[n]),l=Math.sin(I0[n]),c=Math.cos(O0[n]),u=Math.sin(O0[n]);Ps.push([c,0,-u]),ks.push([u*a,-l,c*a])}function yf(){let n=z.spr/3.2,a=z.szPl;for(let l=1;l<3;l++){let c=te.cnt[l]*(ic[l]*a*2+j_[l])/C;te.rr[l]=Math.max(xf[l],c)*n}te.rr[2]<te.rr[1]*1.85&&(te.rr[2]=te.rr[1]*1.85)}function Z_(){if(!te.list.length||!tt)return;let n=z.szPl;for(let a=0;a<te.list.length;a++){let l=te.list[a],c=l.i;tt[c]=ic[l.hop]*n,qo&&Wo&&(qo[c]=Wo[c]=tt[c]*9)}}function J_(n){yf();let a=te.anchor;for(let l=0;l<te.list.length;l++){let c=te.list[l],u=c.i;if(!c.hop){le[u*3]=a.x,le[u*3+1]=a.y,le[u*3+2]=a.z;continue}c.ma+=n*c.sp;let m=te.rr[c.hop],h=Ps[c.hop],y=ks[c.hop],b=c.ang+c.ma,T=Math.cos(b),L=Math.sin(b);le[u*3]=a.x+(T*h[0]+L*y[0])*m,le[u*3+1]=a.y+(T*h[1]+L*y[1])*m,le[u*3+2]=a.z+(T*h[2]+L*y[2])*m}}function Q_(){if(te.guide)return te.guide;let n=te.guide=new w.Group;n.renderOrder=1;for(let a=1;a<3;a++){let c=new Float32Array(720),u=Ps[a],m=ks[a];for(let y=0;y<240;y++){let b=y/240*C,T=Math.cos(b),L=Math.sin(b);c[y*3]=T*u[0]+L*m[0],c[y*3+1]=T*u[1]+L*m[1],c[y*3+2]=T*u[2]+L*m[2]}let h=new w.BufferGeometry;h.setAttribute("position",new w.BufferAttribute(c,3)),n.add(new w.LineLoop(h,new w.LineBasicMaterial({color:6084863,transparent:!0,opacity:a===1?.15:.09,depthWrite:!1,blending:w.AdditiveBlending})))}return yt.add(n),n}function $_(){if(lS(1/60),!!te.guide&&(te.guide.visible=!1,!!ht&&(te.guide.position.copy(te.anchor),te.guide.children[0].scale.setScalar(te.rr[1]),te.guide.children[1].scale.setScalar(te.rr[2]),te.guide.children[1].visible=te.cnt[2]>0,te.sect&&(te.sect.visible=!0,te.sect.position.copy(te.anchor),te.sect.scale.setScalar(te.rr[1]*1.13)),te.star))){te.star.visible=!0,te.star.position.copy(te.anchor);let n=performance.now()*.001;te.star.userData.surfMat.uniforms.uTime.value=n,te.star.userData.rimMat.uniforms.uTime.value=n}}let rc=null;function B0(n){if(cr&&(cr.visible=n?!1:G>0),Vo&&(Vo.visible=!n),Ca&&(Ca.visible=!n),no&&(no.visible=n?!1:z.grid),Xn&&(Xn.visible=!n),n&&(Dn&&(Dn.visible=!1),Yn&&(Yn.visible=!1),An&&(An.visible=!1),Tn&&(Tn.visible=!1)),ii&&Ki&&Ki.attributes.aRingS){if(n){rc||(rc=ii.slice());for(let a=3;a<ii.length;a+=4)ii[a]=0}else if(rc)ii.set(rc),rc=null;else return;Ki.attributes.aRingS.needsUpdate=!0}}function wf(n){yf();let a=Math.max(te.rr[1],te.cnt[2]?te.rr[2]:0)+ic[1]*z.szPl*6;Q.follow=-1,Q.tgtD.copy(te.anchor),Q.distD=R(a*1.85+90,120,9e3),Q.thV=0,Q.phV=0,n&&(Q.phD=.46,Q.rollD=0),yr()}function eS(n){te.sect&&(yt.remove(te.sect),te.sect.traverse(u=>{u.geometry&&u.geometry.dispose(),u.material&&u.material.dispose()}));let a=te.sect=new w.Group;a.renderOrder=1;let l=Ps[1],c=ks[1];n.forEach(u=>{let m=u.a1-u.a0,h=Math.max(6,Math.ceil(m/C*160)),y=new Float32Array((h+1)*3),b=Math.min(.06,m*.18);for(let L=0;L<=h;L++){let A=u.a0+b+(m-b*2)*(L/h),D=Math.cos(A),O=Math.sin(A);y[L*3]=D*l[0]+O*c[0],y[L*3+1]=D*l[1]+O*c[1],y[L*3+2]=D*l[2]+O*c[2]}let T=new w.BufferGeometry;T.setAttribute("position",new w.BufferAttribute(y,3)),a.add(new w.Line(T,new w.LineBasicMaterial({color:u.c.color,transparent:!0,opacity:.42,depthWrite:!1,blending:w.AdditiveBlending})))}),yt.add(a)}function tS(n){te.star&&(yt.remove(te.star),te.star.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&y.material.dispose()}),te.star=null);let a=un&&un[n],l=a&&a.temp||6300,c=ic[0]*z.szPl*1.03,u=te.star=new w.Group,m=new w.ShaderMaterial({vertexShader:bs,fragmentShader:Vu,uniforms:{uTime:{value:0},uBright:{value:1},uCore:{value:new w.Color().fromArray(Ba(l))},uEdge:{value:new w.Color().fromArray(Ba(l*.762))}}});u.add(new w.Mesh(new w.IcosahedronGeometry(c,4),m));let h=new w.ShaderMaterial({vertexShader:bs,fragmentShader:zm,transparent:!0,depthWrite:!1,blending:w.AdditiveBlending,uniforms:{uCol:{value:new w.Color().fromArray(Ba(l*.7))},uAmt:{value:.8},uTime:{value:0}}});u.add(new w.Mesh(new w.IcosahedronGeometry(c*1.04,3),h)),u.userData={surfMat:m,rimMat:h},u.renderOrder=2,yt.add(u)}function nS(n){if(te.pRoot=[],te.pCross=[],!!Ze)for(let a=0;a<En;a++){let l=Ze[a][0],c=Ze[a][1];!te.has.has(l)||!te.has.has(c)||(l===n||c===n?te.pRoot:te.pCross).push(a)}}let iS=`
varying vec2 vP;
void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,rS=`
precision highp float;
uniform float uSweep; uniform float uBright; uniform float uLane1; uniform float uLane2;
varying vec2 vP;
void main(){
  float r = length(vP);
  if (r > 1.0) discard;
  float ang = atan(vP.y, vP.x);
  /* the graduations: rings at a tenth of the plate, radials every fifteen
     degrees, both hairlines that fade with the plate toward its rim */
  /* Hairlines, and few of them. Rings at a fifth of the plate, radials
     every thirty degrees, both thin and both dim: the graduations of an
     instrument are read, not looked at, and a plate that glows is a toy.
     The two lanes are the only firm lines on it. */
  float rg = abs(fract(r * 5.0 + 0.5) - 0.5);
  float ring = smoothstep(0.018, 0.0, rg) * 0.22;
  float ag = abs(fract(ang / 6.2831853 * 12.0 + 0.5) - 0.5);
  float radial = smoothstep(0.03, 0.0, ag / max(r * 6.0, 0.35)) * 0.16;
  float lane = smoothstep(0.008, 0.0, abs(r - uLane1)) * 0.7
             + smoothstep(0.007, 0.0, abs(r - uLane2)) * 0.45;
  /* the sweep is a slow, faint brightening of the graduations as it passes
     \u2014 not a radar's beam, a scan the eye notices only when it is looking */
  float d = mod(uSweep - ang, 6.2831853);
  float sweep = exp(-d * 1.6) * 0.30;
  /* the plate itself, barely, gone at the rim and gone at the star */
  float plate = 0.045 * (1.0 - r) * smoothstep(0.03, 0.12, r);
  float a = (plate + ring + radial + lane + sweep * (0.6 * ring + 0.5 * radial))
          * pow(1.0 - r, 0.6) * uBright;
  gl_FragColor = vec4(vec3(0.62, 0.82, 0.94) * a, a);
}`;function oS(){if(te.holo)return te.holo;let n=te.holo=new w.Group,a=new w.Vector3().fromArray(Ps[1]),l=new w.Vector3().fromArray(ks[1]),c=new w.Vector3().crossVectors(a,l).normalize();n.quaternion.setFromRotationMatrix(new w.Matrix4().makeBasis(a,l,c)),te.holoN=c,te.holoQ=n.quaternion.clone();let u=new w.Mesh(new w.CircleGeometry(1,96),new w.ShaderMaterial({vertexShader:iS,fragmentShader:rS,uniforms:{uSweep:{value:0},uBright:{value:1},uLane1:{value:.4},uLane2:{value:.8}},transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:w.AdditiveBlending,side:w.DoubleSide}));u.renderOrder=0,n.add(u);let m=new w.LineBasicMaterial({color:10470616,transparent:!0,opacity:.22,depthWrite:!1,blending:w.AdditiveBlending}),h=[];for(let A=0;A<2;A++){let O=new Float32Array(216);for(let B=0;B<36;B++){let $=B/36*C,se=Math.cos($),P=Math.sin($),K=B%3===0?.028:.012;O[B*6]=se*(1-K),O[B*6+1]=P*(1-K),O[B*6+2]=0,O[B*6+3]=se*(1+K),O[B*6+4]=P*(1+K),O[B*6+5]=0}let X=new w.BufferGeometry;X.setAttribute("position",new w.BufferAttribute(O,3));let W=new w.LineSegments(X,m);W.renderOrder=1,n.add(W),h.push(W)}let y=new w.Group;for(let A=0;A<3;A++){let O=new Float32Array(123);for(let W=0;W<=40;W++){let B=A*C/3+W/40*(C/9);O[W*3]=Math.cos(B)*.92,O[W*3+1]=Math.sin(B)*.92,O[W*3+2]=0}let X=new w.BufferGeometry;X.setAttribute("position",new w.BufferAttribute(O,3)),y.add(new w.Line(X,new w.LineBasicMaterial({color:10479871,transparent:!0,opacity:.8,depthWrite:!1,blending:w.AdditiveBlending})))}y.renderOrder=1,y.visible=!1,n.add(y);let T=za(300,(A,D,O,X,W)=>{let B=Math.sqrt(Math.random())*1.05,$=Math.random()*C;D[A*3]=Math.cos($)*B,D[A*3+1]=Math.sin($)*B,D[A*3+2]=(Math.random()-.5)*.02,O[A]=.8+Math.random()*1.4,W[A]=.05+Math.random()*.12,X[A*3]=.7,X[A*3+1]=.82,X[A*3+2]=.92},gr(600,.3,0,!1));yt.remove(T),T.renderOrder=1,n.add(T);let L=za(2,(A,D,O,X,W)=>{D[A*3]=D[A*3+1]=D[A*3+2]=0,O[A]=A===0?110:300,W[A]=A===0?.38:.06,X[A*3]=1,X[A*3+1]=.93,X[A*3+2]=.8},gr(900,.15,1,!1));return yt.remove(L),L.renderOrder=3,n.userData={plate:u,ticks:h,seg:y,dust:T,flare:L},yt.add(n),yt.add(L),n}function aS(n){te.retic&&(yt.remove(te.retic),te.retic.traverse(b=>{b.geometry&&b.geometry.dispose(),b.material&&b.material.dispose()}));let a=te.retic=new w.Group,l=new w.Vector3().fromArray(Ps[1]),c=new w.Vector3().fromArray(ks[1]),u=new w.Quaternion().setFromRotationMatrix(new w.Matrix4().makeBasis(l,c,new w.Vector3().crossVectors(l,c).normalize())),m=64,h=new Float32Array((m+1)*3);for(let b=0;b<=m;b++){let T=b/m*C;h[b*3]=Math.cos(T),h[b*3+1]=Math.sin(T),h[b*3+2]=0}let y=new w.BufferGeometry;y.setAttribute("position",new w.BufferAttribute(h,3)),n.forEach(b=>{if(b.hop!==1)return;let T=un&&un[b.i],L=new w.Line(y,new w.LineBasicMaterial({color:T?T.color:6084863,transparent:!0,opacity:.34,depthWrite:!1,blending:w.AdditiveBlending}));L.quaternion.copy(u),L.userData={i:b.i,spin:Math.random()*C,dir:Math.random()<.5?1:-1},L.renderOrder=2,a.add(L)}),yt.add(a)}let U0=new w.Quaternion,sS=new w.Vector3(0,0,1);function lS(n){let a=te.holo;if(!a)return;let l=ht&&te.list.length>0;if(a.visible=l,a.userData.flare.visible=l,te.retic&&(te.retic.visible=l),!l)return;let c=performance.now()*.001,u=(te.cnt[2]>0?te.rr[2]:te.rr[1]*1.6)*1.12;a.position.copy(te.anchor),a.scale.setScalar(u);let m=a.userData;if(m.plate.material.uniforms.uLane1.value=te.rr[1]/u,m.plate.material.uniforms.uLane2.value=te.cnt[2]>0?te.rr[2]/u:-1,m.plate.material.uniforms.uSweep.value=c*.18,m.ticks[0].scale.setScalar(te.rr[1]/u),m.ticks[1].scale.setScalar(te.rr[2]/u),m.ticks[1].visible=te.cnt[2]>0,m.seg.scale.setScalar(te.rr[1]/u),m.seg.rotation.z=-c*.12,m.dust.rotation.z=c*.02,m.flare.position.copy(te.anchor),te.star){let h=te.star.userData.surfMat.uniforms.uCore.value,y=m.flare.geometry.attributes.aColor.array;for(let b=0;b<2;b++)y[b*3]=h.r,y[b*3+1]=h.g,y[b*3+2]=h.b;m.flare.geometry.attributes.aColor.needsUpdate=!0}te.retic&&te.retic.children.forEach(h=>{let y=h.userData.i;h.position.set(le[y*3],le[y*3+1],le[y*3+2]),h.scale.setScalar((tt[y]||8)*1.7),h.userData.spin+=0,U0.setFromAxisAngle(sS,h.userData.spin),h.quaternion.copy(te.holoQ).multiply(U0)})}function mo(n,a){if(n<0||n>=G)return;if(!a||a.push!==!1){let X=te.trail.indexOf(n);X>=0?te.trail.length=X+1:te.trail.push(n)}te.root=n,te.sel=n;let c=Sn[n]?Array.from(Sn[n]):[];c.sort((X,W)=>(Ae[W].inb|0)-(Ae[X].inb|0));let u=c.length>vf;c=c.slice(0,vf);let m=new Map;c.forEach(X=>{let W=un&&un[X],B=W?W.key:"";m.has(B)||m.set(B,{c:W,list:[]}),m.get(B).list.push(X)});let h=[...m.values()].sort((X,W)=>W.list.length-X.list.length),y=new Map,b=[],T=[],L=0;h.forEach(X=>{let W=L/Math.max(1,c.length)*C;X.list.forEach($=>{let se=L/Math.max(1,c.length)*C;y.set($,se),b.push({j:$,a:se}),L++});let B=L/Math.max(1,c.length)*C;X.c&&X.list.length&&T.push({c:X.c,a0:W,a1:B})});let A=[],D=0;if(te.hop2&&c.length){let X=new Set(c);X.add(n);let W=new Map;c.forEach(B=>{let $=y.get(B),se=Sn[B];se&&se.forEach(P=>{if(X.has(P))return;let K=W.get(P);K||(K={i:P,s:0,vx:0,vy:0},W.set(P,K)),K.s++,K.vx+=Math.cos($),K.vy+=Math.sin($)})}),A=[...W.values()],D=A.length,A.sort((B,$)=>$.s-B.s||(Ae[$.i].inb|0)-(Ae[B.i].inb|0)),A=A.slice(0,Y_),A.forEach(B=>{B.a=Math.atan2(B.vy,B.vx)}),A.sort((B,$)=>B.a-$.a)}te.list=[],te.has=new Set,te.cnt[0]=1,te.cnt[1]=c.length,te.cnt[2]=A.length;let O=(X,W,B)=>{te.list.push({i:X,hop:W,ang:B,ma:0,sp:W?K_*Math.pow(xf[1]/xf[W],1.5):0}),te.has.add(X)};O(n,0,0),b.forEach(X=>O(X.j,1,X.a));{let X=-1/0,W=A.map($=>{let se=$.a;for(;se<X;)se+=C;return X=se,se}),B=W.length?W[0]:0;A.forEach(($,se)=>{let P=B+(se+.5)/A.length*C;O($.i,2,.55*W[se]+.45*P)})}te.hint={trunc:u?Sn[n].size:0,hop2total:D,hop2n:A.length},z0(),p("mmleg2").style.display=A.length?"":"none",yf(),Ia(),eS(T),tS(n),nS(n),oS(),aS(te.list),wf(!1),cS(),Bn(n,!0),bf(n)}function z0(){let n=te.hint||{};p("mmhint").innerHTML=(n.trunc?N("mm.trunc",{t:n.trunc,n:vf})+"<br>":"")+(n.hop2total>n.hop2n?N("mm.trunc2",{t:n.hop2total,n:n.hop2n})+"<br>":"")+N("mm.hintfull")+(_t()?" \xB7 "+N("mm.hintopen"):"")}function cS(){let n=p("mmcrumbs");n.innerHTML="",te.trail.slice(-8).forEach((a,l,c)=>{if(l){let m=document.createElement("i");m.textContent="\u203A",n.appendChild(m)}let u=document.createElement("span");u.textContent=Ae[a].n,l===c.length-1?u.className="here":u.onclick=()=>mo(a),n.appendChild(u)}),p("mmback").classList.toggle("live",te.trail.length>1)}p("mmback").onclick=()=>{te.trail.length<2||(te.trail.pop(),mo(te.trail[te.trail.length-1],{push:!1}))};function bf(n){let a=te.sel;te.sel=n;let l=Ae[n],c=un[n]&&un[n].color||Du;p("mmside").style.setProperty("--nodec","#"+c.getHexString()),p("mm-kind").textContent=(l.k==="raw"?"RAW ARCHIVE":"WIKI CONCEPT")+(l.d?" \xB7 "+l.d:"")+(n===te.root?" \xB7 "+N("mm.isroot"):""),p("mm-name").textContent=l.n,p("mm-path").textContent=l.p+"  \xB7  "+l.w+" words  \xB7  \u2190"+l.inb;let u=_m(n);p("m-pl").textContent=u.links,p("m-mo").textContent=u.moons,p("m-mo2").textContent=u.far;let m=(l.t||[]).slice(0,12);p("mm-tagsec").style.display=m.length?"":"none",p("mm-tags").innerHTML=m.map(T=>'<span class="tag">'+ye(T)+"</span>").join("");let h=p("mm-x");h.textContent=l.x||N("mm.nobody"),h.classList.toggle("none",!l.x);let y=p("mm-links");y.innerHTML=t0(n),n0(y,T=>mo(T));let b=l.n.length>10?l.n.slice(0,10)+"\u2026":l.n;p("mm-go").textContent=Je(b),p("mm-center").style.display=n===te.root?"none":"",a!==n&&(p("mmside").scrollTop=0)}function G0(n){te.hop2=!!n,z.mmHop=te.hop2,de(),p("mm-hop").classList.toggle("on",te.hop2),ht&&te.root>=0&&mo(te.root,{push:!1})}p("mm-hop").onclick=()=>G0(!te.hop2),p("mm-hop").classList.toggle("on",te.hop2);function V0(n){if(te.list.length<2)return;let a=te.list.findIndex(c=>c.i===te.sel);a<0&&(a=0);let l=(a+n+te.list.length)%te.list.length;Bn(te.list[l].i,!0)}function Mf(n){let a=n!==void 0&&n>=0?n:Qe;if(a<0||a>=G){ae(N("need.node"));return}ht=!0,te.anchor.set(le[a*3],le[a*3+1],le[a*3+2]),B0(!0),Q_(),Cs(),hn=-1,ai=0,p("mind").classList.add("on"),p("hud").classList.add("mindon"),te.trail=[],mo(a),wf(!0),D0(!0,a)}function Ns(){ht&&(ht=!1,D0(!1,-1),p("mind").classList.remove("on"),p("hud").classList.remove("mindon"),B0(!1),te.guide&&(te.guide.visible=!1),te.sect&&(te.sect.visible=!1),te.star&&(te.star.visible=!1),te.holo&&(te.holo.visible=!1,te.holo.userData.flare.visible=!1),te.retic&&(te.retic.visible=!1),te.pRoot=[],te.pCross=[],te.list.length=0,te.has.clear(),te.cnt[0]=te.cnt[1]=te.cnt[2]=0,Ia(),Yt&&te.root>=0&&te.root<G&&(Nf(0),Q.follow=te.root,Q.tgtD.set(le[te.root*3],le[te.root*3+1],le[te.root*3+2]),Q.distD=R(tt[te.root]*34+240,240,3e3),yr()))}function _f(){ht?Ns():Mf()}p("mm-close").onclick=Ns,p("mm-go").onclick=()=>{let n=te.sel;Ns(),Bn(n),Nd(n,!0)},p("mm-center").onclick=()=>{te.sel!==te.root&&mo(te.sel)},p("mm-open").onclick=n=>St(te.sel,n),p("i-mm").onclick=()=>Mf(Qe);let ai=0,Sf=0,Ef=0,Af=0,$i=-1,oc=!1,Ur=new w.Vector2(0,0),Tf=0,Lf=-1,Rf=-1e4,Cf=-1e4,H0=0,W0=0,dS=7,hS=30,uS=420,fS=20;Mn.addEventListener("pointerdown",n=>{if(ai=n.button===2?2:1,Sf=n.clientX,Ef=n.clientY,Af=0,$i=-1,H0=n.clientX,W0=n.clientY,oc=!0,Ur.x=d(n),Ur.y=f(n),ai===1&&n.shiftKey&&!j.on){let a=Xu(Ur.x,Ur.y,hn);a>=0&&($i=a,zl=a,Ua.add(a))}try{Mn.setPointerCapture(n.pointerId)}catch(a){}}),Mn.addEventListener("pointermove",n=>{let a=n.clientX-Sf,l=n.clientY-Ef;Sf=n.clientX,Ef=n.clientY,Ur.x=d(n),Ur.y=f(n),oc=!0,ai&&n.pointerType==="mouse"&&n.buttons===0&&Zd(),ai&&(Af+=Math.abs(a)+Math.abs(l),$i>=0?pS($i,Ur.x,Ur.y,1/60):ai===2?WM(a,l):VM(a*.0104,l*.0104,!0))});function Zd(){ai&&($i>=0&&(Ua.add($i),zl=-1,$i=-1),ai=0)}Mn.addEventListener("pointercancel",Zd),Mn.addEventListener("lostpointercapture",n=>{setTimeout(Zd,0)}),g("blur",Zd),Mn.addEventListener("pointerenter",()=>{oc=!0}),Mn.addEventListener("pointerleave",()=>{ai||(oc=!1,hn=-1)}),g("pointerup",n=>{if(!ai)return;let a=Math.hypot(n.clientX-H0,n.clientY-W0)<=dS&&Af<hS;if($i>=0)Ua.add($i),zl=-1,a&&q0($i,n),$i=-1;else if(!(ai===1&&a&&j.on)){if(ai===1&&a){Wf();let l=Xu(d(n),f(n),hn);l>=0?(hn=l,q0(l,n)):Bn(-1)}}ai=0});function q0(n,a){if(x.on){_t()&&St(n,a);return}if(_t()&&(a.ctrlKey||a.metaKey)){Bn(n),St(n,a);return}let l=performance.now(),c=Math.hypot(a.clientX-Rf,a.clientY-Cf)<fS;if(l-Tf<uS&&(Lf===n||c)){if(Tf=0,Lf=-1,Rf=Cf=-1e4,ht){mo(n);return}Bn(n),Mf(n);return}Tf=l,Lf=n,Rf=a.clientX,Cf=a.clientY,Bn(n)}Mn.addEventListener("contextmenu",n=>n.preventDefault());let Df=new w.Vector3,X0=new w.Vector3,Y0=new w.Vector3;Mn.addEventListener("wheel",n=>{n.preventDefault();let a=Math.exp(n.deltaY*.0011);if(a<1&&Q.follow<0&&!ht&&!j.on){let l=d(n),c=f(n);Df.set(l,c,.5).unproject(Ie).sub(Ie.position).normalize(),X0.set(0,0,-1).applyQuaternion(Ie.quaternion);let u=Df.dot(X0);if(u>.2){let m=Ie.position.distanceTo(Q.tgtD);Y0.copy(Ie.position).addScaledVector(Df,m/u),Q.tgtD.lerp(Y0,1-a)}}HM(a)},{passive:!1});let Jd=new w.Vector3,j0=new w.Vector3;function pS(n,a,l,c){j0.set(le[n*3],le[n*3+1],le[n*3+2]);let u=Ie.position.distanceTo(j0);Jd.set(a,l,.5).unproject(Ie).sub(Ie.position).normalize().multiplyScalar(u).add(Ie.position);let m=R(Q.dist*.3,30,420),h=1-Math.pow(6e-4,Math.min(c,.05)),y=1/Math.max(.001,c);for(let b=0;b<3;b++){let T=n*3+b,L=le[T]-gn[T],A=(b===0?Jd.x:b===1?Jd.y:Jd.z)-L,D=gn[T];gn[T]=F(D,R(A,-m,m),h),to[T]=(gn[T]-D)*y*.35}}function mS(n){return!n||n.nodeType!==1?!1:/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)||n.isContentEditable?!0:!!(n.closest&&n.closest('input,textarea,select,[contenteditable="true"],[contenteditable=""],.cm-editor'))}g("keydown",n=>{if(x.on||Od||mS(n.target))return;Y();let a=n.key.toLowerCase();if(T2()){n.preventDefault(),vc();return}if(A2()){n.preventDefault(),(a==="escape"||n.key==="?")&&fh();return}if(j.on){a==="escape"?(n.preventDefault(),j.rec?pf():j.cd?E0():w0()):a==="g"?(n.preventDefault(),Xa()):a===" "&&(n.preventDefault(),n.repeat||Zl());return}if(n.key==="?"){n.preventDefault(),uh();return}if(ht){if(a==="enter"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),St(te.sel,n);return}if(a==="escape"||a==="m")n.preventDefault(),Ns();else if(a==="arrowright"||a==="arrowdown"||a==="tab")n.preventDefault(),V0(n.shiftKey&&a==="tab"?-1:1);else if(a==="arrowleft"||a==="arrowup")n.preventDefault(),V0(-1);else if(a==="enter")n.preventDefault(),te.sel!==te.root&&mo(te.sel);else if(a==="backspace")n.preventDefault(),p("mmback").onclick();else if(a==="f")n.preventDefault(),wf(!0);else if(a==="g")n.preventDefault(),p("mm-go").onclick();else if(a==="2")n.preventDefault(),G0(!te.hop2);else return;return}if(a==="o"&&_t()&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.preventDefault(),St(Qe,n);return}if((n.ctrlKey||n.metaKey)&&a==="k"){n.preventDefault(),Ud();return}if(a==="/")n.preventDefault(),Ud();else if(a==="m")n.preventDefault(),_f();else if(a==="r")qu();else if(a==="l")ju();else if(a==="x")Ku();else if(a==="g")n.preventDefault(),Xa();else if(a===" ")n.preventDefault(),n.repeat||Zl();else if(a==="p")n.preventDefault(),Hd();else if(a==="c"&&!n.ctrlKey&&!n.metaKey&&!n.altKey)n.preventDefault(),ff();else if(a==="u")n.preventDefault(),ia(!Te.on);else if(a==="h"){let l=p("hud").style.display!=="none";p("hud").style.display=l?"none":"",l&&ae(N("hud.off"),2600)}else if(a==="escape"){if(Wf())return;Fe.on?Ls(!1):br.length?c0():Es()||wr>=0?Km():ho?(ho=!1,p("r-broken").classList.remove("on")):(Bn(-1),co="")}});let gi=null,Zt=-1,Is=!1,er={uStar:{value:new w.Vector4(0,0,0,100)},uStarCol:{value:new w.Vector4(1,1,1,1)},uOcc:{value:new w.Vector4(0,0,0,0)},uOccS:{value:6},uRingS:{value:new w.Vector4(0,1,0,0)},aSurf:{value:new w.Vector4(0,0,8,1)}},ac=new Float32Array(4),sc=new Float32Array(4);function gS(){if(gi)return;let n=new w.MeshPhongMaterial({shininess:18,specular:725014,emissive:132620});n.extensions={derivatives:!0},n.onBeforeCompile=a=>{a.uniforms.uStar=er.uStar,a.uniforms.uStarCol=er.uStarCol,a.uniforms.uOcc=er.uOcc,a.uniforms.uOccS=er.uOccS,a.uniforms.uRingS=er.uRingS,a.uniforms.aSurf=er.aSurf,Om(a,!1),Rm(a,!1)},gi=new w.Mesh(new w.SphereGeometry(1,96,64),n),gi.visible=!1,yt.add(gi)}function vS(){if(!G||Fe.on)return-1;let n=a=>{if(a<0||a>=G||a===ct)return!1;let l=le[a*3]-Ie.position.x,c=le[a*3+1]-Ie.position.y,u=le[a*3+2]-Ie.position.z;return Math.sqrt(l*l+c*c+u*u)<tt[a]*70};return n(Qe)?Qe:lt.on&&Qe<0&&!ht&&Q.follow===lt.close&&n(lt.close)?lt.close:-1}function xS(n){return gS(),Um(n,sc,0),er.aSurf.value.set(sc[0],sc[1],sc[2],sc[3]),!0}function yS(n){let a=vS();if(a!==Zt&&(Zt=a,Is=!1),Zt>=0&&!Is&&(Is=xS(Zt)),!!gi){if(Zt<0||!Is){gi.visible=!1;return}gi.visible=!0,gi.position.set(le[Zt*3],le[Zt*3+1],le[Zt*3+2]);{let l=$o?zu[$o[Zt]]:0;gi.scale.set(tt[Zt],tt[Zt]*(1-l),tt[Zt])}hr&&(Dd(Zt,z.spr,Zi,ac),er.uStar.value.set(ac[0],ac[1],ac[2],ac[3]),er.uStarCol.value.set(Xo[Zt*4],Xo[Zt*4+1],Xo[Zt*4+2],Xo[Zt*4+3]),er.uOcc.value.set(_i[Zt*4],_i[Zt*4+1],_i[Zt*4+2],_i[Zt*4+3]),er.uOccS.value=bd[Zt]||6,ii&&er.uRingS.value.set(ii[Zt*4],ii[Zt*4+1],ii[Zt*4+2],ii[Zt*4+3])),Gu(Zt,gi.quaternion)}}function wS(){gi&&(yt.remove(gi),gi.geometry.dispose(),gi.material.dispose(),gi=null,Zt=-1,Is=!1)}let Ff=performance.now(),lc=60,rn=0,go=0,tr=new w.Matrix4,K0=new w.Quaternion,vo=new w.Vector3,nr=new w.Vector3,Z0=new w.Vector3,Et={base:x.on&&!E.on?1:Math.min(devicePixelRatio||1,2),now:1,want:1,still:0,hold:0,ceil:2,px:0,py:0,pz:0,fx:0,fy:0,fz:0,had:!1},J0=13e6,bS=1.6,Qd=0;function Pf(){return Et.still<.45?1:Et.still<1.1?Math.min(1.45,Et.ceil):Et.ceil}function MS(n){if(x.on||j.on)return;if(H.on){Et.hold=0;return}let a=Ie.matrixWorld.elements,l=a[12],c=a[13],u=a[14],m=-a[8],h=-a[9],y=-a[10],b=!Et.had;if(!b){let X=s()*.5/Math.tan(Ie.fov*Math.PI/360),W=Math.max(1,Q.dist),B=Math.hypot(l-Et.px,c-Et.py,u-Et.pz),$=Math.hypot(m-Et.fx,h-Et.fy,y-Et.fz);b=(B/W+$)*X>.0625}Et.px=l,Et.py=c,Et.pz=u,Et.fx=m,Et.fy=h,Et.fz=y,Et.had=!0,Qd=Yt?Qd+n:0;let T=Qd<bS||Ko!==0||Ui!==z.gap;b||T||!Yt||ht?Et.still=0:Et.still+=n;let L=Pf();if(Et.hold+=n,Et.now>1&&Et.hold>1&&lc<42){Et.ceil=Math.max(1,Et.now-.55),Et.now=1,Et.hold=0,Q0();return}if(Math.abs(L-Et.now)<.01)return;let A=o(),D=s(),O=Et.base;L>Et.now&&A*D*O*O*L*L>J0&&(Et.ceil=Math.max(1,Math.sqrt(J0/(A*D*O*O))),Math.abs(Pf()-Et.now)<.01)||(Et.now=Pf(),Et.hold=0,Q0())}function Q0(){vt.setPixelRatio(Et.base*Et.now),zr()}function zr(){j.on&&T_();let n=j.on?j.hole.w:o(),a=j.on?j.hole.h:s();vt.setSize(n,a,!1),Ie.aspect=n/a,Ie.updateProjectionMatrix();let l=a/(2*Math.tan(Ie.fov*Math.PI/360))*(vt.getPixelRatio()/Et.base);Or.forEach(u=>{u.uniforms&&(u.uniforms.uScale.value=l)});let c=vt.getPixelRatio();Sm(Math.max(1,Math.round(n*c)),Math.max(1,Math.round(a*c))),Ln()}g("resize",zr);let _S=n=>n.kind==="shell"?n.inc:n.inc*z.tlt,Un=new Float32Array(3),zn=new Float32Array(3);function SS(n,a){let l=1-2*(a+.5)/Math.max(1,n.sN||1),c=Math.sqrt(Math.max(0,1-l*l)),u=a*We,m=Math.cos(u)*c,h=l,y=Math.sin(u)*c,b=Math.abs(m)<.9?1:0,T=Math.abs(m)<.9?0:1,L=T*y-0*h,A=0*m-b*y,D=b*h-T*m,O=Math.hypot(L,A,D)||1;L/=O,A/=O,D/=O,n.su=[L,A,D],n.sv=[h*D-y*A,y*L-m*D,m*A-h*L]}let Gr=new Float32Array(2);function kf(n,a){if(!(n>1e-4)){Gr[0]=Math.cos(a),Gr[1]=Math.sin(a);return}let l=Math.sin(a),c=a+n*l*(1+n*Math.cos(a));for(let u=0;u<2;u++){let m=Math.cos(c);c-=(c-n*Math.sin(c)-a)/(1-n*m||1e-6)}Gr[0]=Math.cos(c)-n,Gr[1]=Math.sqrt(1-n*n)*Math.sin(c)}function $d(n){let a=_S(n),l=Math.cos(a),c=Math.sin(a),u=z.sph;if(u<.001||!n.su)return Un[0]=1,Un[1]=0,Un[2]=0,zn[0]=0,zn[1]=c,zn[2]=l,$0(n);let m=n.su,h=n.sv,y=m[0]<0?-1:1,b=1+(m[0]*y-1)*u,T=m[1]*y*u,L=m[2]*y*u,A=h[0]*y*u,D=c+(h[1]*y-c)*u,O=l+(h[2]*y-l)*u,X=Math.hypot(b,T,L)||1,W=Math.hypot(A,D,O)||1;Un[0]=b/X,Un[1]=T/X,Un[2]=L/X,zn[0]=A/W,zn[1]=D/W,zn[2]=O/W,$0(n)}function $0(n){let a=n.aop;if(!a)return;let l=Math.cos(a),c=Math.sin(a);for(let u=0;u<3;u++){let m=Un[u],h=zn[u];Un[u]=m*l+h*c,zn[u]=h*l-m*c}}function eg(n,a,l,c){pd||(Ll[n]=l);let u=Oi[n];if(c){let m=Ll[n]/(l>1e-4?l:1e-4),h=m<.06?.06:m>6?6:m;u+=c*a.sp*h*Math.sqrt(h),Oi[n]=u}return u}function Nf(n){let a=n*z.spd;rn+=a;let l=!1,c=Zi,u=c>.001?Math.pow(c,-1.5):1;if(Ue.forEach((h,y)=>{if(h.oR===void 0)return;h.oMA===void 0&&(h.oMA=h.oA0),h.oMA+=a*h.oSp*u;let b=h.oMA,T=h.oR*c;if(h.pos.set(Math.cos(b)*T,h.oY*c,Math.sin(b)*T),Bi){let L=Bi.geometry.attributes.position.array;if(L[y*3]=h.pos.x,L[y*3+1]=h.pos.y,L[y*3+2]=h.pos.z,Mi){let A=Mi.geometry.attributes.position.array,O=(h.reachA!==void 0?h.reachA+h.reachB*Ui:h.reach||120)*.42*z.spr,X=Math.cos(h.hzA||0)*O,W=Math.sin(h.hzA||0)*O,B=y*9;A[B]=h.pos.x,A[B+1]=h.pos.y,A[B+2]=h.pos.z,A[B+3]=h.pos.x+X,A[B+4]=h.pos.y+O*.18,A[B+5]=h.pos.z+W,A[B+6]=h.pos.x-X,A[B+7]=h.pos.y-O*.18,A[B+8]=h.pos.z-W}l=!0}}),l&&(Bi.geometry.attributes.position.needsUpdate=!0,Mi&&(Mi.geometry.attributes.position.needsUpdate=!0)),Ue.forEach(h=>{h.si!==void 0&&(h.sy+=.0016,h.sx+=7e-4,h.rz+=.0021)}),cr&&(cr.rotation.y=rn*85e-7,cr.scale.set(c,.68*c,c)),Vo&&(Vo.rotation.y=-rn*55e-6,Vo.scale.setScalar(c)),Ca&&Ca.scale.setScalar(c),no&&no.visible&&no.scale.setScalar(c),ot){let h=ot.userData;ot.position.set(le[ct*3],le[ct*3+1],le[ct*3+2]),h.surfMat.uniforms.uTime.value=rn*.001,h.rimMat.uniforms.uTime.value=rn*.001,h.proMat.uniforms.uTime.value=rn*.001,h.rimMat.uniforms.uAmt.value=.8+.28*Math.sin(rn*.0017+.4)+.1*Math.sin(rn*.0043);let y=1+Math.sin(rn*85e-5)*.022,b=Fe.on?fi[ct]:1;ot.visible=b>.001&&!ht;let T=z.briSun;h.halo.material.opacity=.085*T,h.rimMat.uniforms.uAmt.value*=R(T,.15,2.4),ot.scale.setScalar(b*(tt[ct]/(h.R||1))),h.surface.scale.setScalar(y),h.halo.scale.setScalar(1+Math.sin(rn*61e-5+1.4)*.05),Cd.intensity=h.lit*R(b,0,1)*z.briSun*(lt.on?.8:1)}let m=z.spr;for(let h=0;h<G;h++){let y=bt[h];if(y.kind==="moon")continue;if(y.kind==="core"){le[h*3]=gn[h*3],le[h*3+1]=gn[h*3+1],le[h*3+2]=gn[h*3+2];continue}$d(y);let b,T=y.y;if(y.kind==="wiki"){let D=Math.max(.05,(ms.step*Ui+y.gapA)/(y.step0||1));b=(y.inner+(y.r0-y.inner)*D)*m}else b=y.r0*c,T*=c;y.aNow=b,T*=1-z.sph,kf(y.ecc,eg(h,y,b,a));let L=Gr[0],A=Gr[1];le[h*3]=y.anchor.pos.x+(L*Un[0]+A*zn[0])*b+gn[h*3],le[h*3+1]=y.anchor.pos.y+(L*Un[1]+A*zn[1])*b+T+gn[h*3+1],le[h*3+2]=y.anchor.pos.z+(L*Un[2]+A*zn[2])*b+gn[h*3+2]}for(let h=0;h<G;h++){let y=bt[h];if(y.kind!=="moon")continue;let b=y.anchorNode;$d(y);let T=y.r0*m;y.aNow=T,kf(y.ecc,eg(h,y,T,a));let L=Gr[0],A=Gr[1];le[h*3]=le[b*3]+(L*Un[0]+A*zn[0])*T+gn[h*3],le[h*3+1]=le[b*3+1]+(L*Un[1]+A*zn[1])*T+gn[h*3+1],le[h*3+2]=le[b*3+2]+(L*Un[2]+A*zn[2])*T+gn[h*3+2]}ht&&(J_(a),$_()),pd=!0}function ES(n){let a=1-Math.pow(.004,n);if(ht){for(let l=0;l<G;l++)Qn[l]=F(Qn[l],te.has.has(l)?1:0,a);tg(n);return}for(let l=0;l<G;l++){let c=un[l],u=c.on?1:.02;if(co&&(u*=ud[l].includes(co)?1:.07),ho&&(u*=(Ae[l].bk|0)>0?1:.05),Es()?u*=Wa.has(l)?1:.05:Qe>=0&&(l===Qe?u*=1:Yl.has(l)?u*=.92:u*=.24),Fe.on){u=fi[l]>0?c.on?1:.02:0,Qn[l]=u?Math.min(u,Qn[l]+n*9):0;continue}Qn[l]=F(Qn[l],u,a)}tg(n)}let oa=new w.Quaternion,If=new w.Euler;function tg(n){if(ea&&(ea.uniforms.uTime.value=rn*.001,ea.uniforms.uBright.value=R(z.briSys*1.6,0,2.2)),!Ue||!Ue.length)return;let a=1-Math.pow(.004,n),l=Bi?Bi.geometry.attributes.aAlpha:null,c=Mi?Mi.geometry.attributes.aAlpha:null,u=Mi?Mi.geometry.attributes.aSize:null,m=!1;Ue.forEach((h,y)=>{if(!h.op0)return;if(c&&h.tier===0){let X=Math.max(60,(h.reachA!==void 0?h.reachA+h.reachB*Ui:h.reach||120)*z.spr),W=Ie.position.distanceTo(h.pos),B=R((W/X-1.5)/2.5,0,1),$=(ht?0:h.on?1:0)*B*B*z.briSys,se=1+.04*Math.sin(rn*19e-5+h.oA0*1.7);for(let P=0;P<3;P++){let K=y*3+P;c.array[K]=F(c.array[K],$*(P?.045:.075),a),u.array[K]=X*(P?3.4:5)*se}c.needsUpdate=!0,u.needsUpdate=!0}let b=ht?0:h.on?1:0;Fe.on&&(b*=Fe.u>=h.genT?R((Fe.u-h.genT)/Fe.grow,0,1):0);let T=h.vis=F(h.vis===void 0?b:h.vis,b,a),L=h.tier===0?z.briSys:1;l&&(l.array[y]=h.op0.glow*T*L,m=!0);let A=h.si;if(A===void 0||!Ho)return;let D=T>.006?h.sR:0,O=1+Math.sin(rn*.0011+h.oA0*3.1)*.035;oa.identity(),vo.set(D*O,D*O,D*O),tr.compose(h.pos,oa,vo),Ho.setMatrixAt(A,tr),md[A]=h.op0.core*T*R(L*2.2,0,1),oa.setFromEuler(If.set(h.sx,h.sy,0)),vo.set(D,D,D),tr.compose(h.pos,oa,vo),Da.setMatrixAt(A,tr),gd[A]=h.op0.shell*T*L,oa.setFromEuler(If.set(h.rx,0,h.rz)),tr.compose(h.pos,oa,vo),Fa.setMatrixAt(A,tr),vd[A]=h.op0.ring*T*L,oa.setFromEuler(If.set(h.rx*.72,h.rz*.3,-h.rz*.86)),tr.compose(h.pos,oa,vo),Pa.setMatrixAt(A,tr),xd[A]=h.op0.ring2*T*L*(.72+.38*Math.sin(rn*52e-5+h.oA0*2.3))}),m&&(l.needsUpdate=!0),Ho&&[Ho,Da,Fa,Pa].forEach(h=>{h.instanceMatrix.needsUpdate=!0,h.geometry.attributes.aAlpha.needsUpdate=!0})}let cc={ref:1,k:1.15,floor:.3},ng=new w.Frustum,AS=new w.Matrix4,Of=new w.Sphere;function TS(){if(!io)return;let n=io.material.uniforms,a=ot?ot.position:nr.set(0,0,0),l=Ie.position.distanceTo(a),c=R((l/n.uR0.value-1.6)/2.4,0,1),u=z.zod*c*c*.16;(ht||!ot||!ot.visible)&&(u=0),Fe.on&&ct>=0&&(u*=R(fi[ct],0,1)),n.uAmt.value=u,io.visible=u>5e-4,io.visible&&(io.position.copy(a),n.uSun.value.copy(a),n.uCam.value.copy(Ie.position))}function Bf(n){let a=1-(n/cc.ref-1)*cc.k;return a>1?1:a<cc.floor?cc.floor:a}function LS(){cc.ref=Math.max(60,Q.dist),Qb(),Ie.updateMatrixWorld(),ng.setFromProjectionMatrix(AS.multiplyMatrices(Ie.projectionMatrix,Ie.matrixWorldInverse))}let Os={core:1,wiki:1,moon:1,spiral:1,shell:1};function RS(){Os.core=z.briSun,Os.wiki=z.briPl,Os.moon=z.briMn,Os.spiral=Os.shell=z.briPl}function CS(){if(!G||!bn||!bn.instanceColor)return;let n=bn.instanceColor.array,a=z.bri;RS();let l=Fe.on,c=br.length>0,u=Ie.position,m=u.x,h=u.y,y=u.z,b=z.spr,T=Zi,L=s()*.5/Math.tan(Ie.fov*Math.PI/360),A=Ki.attributes.aStar;for(let D=0;D<G;D++){let O=ht&&!te.has.has(D),X=O?bt[D].kind:ht?"wiki":bt[D].kind,W=X!==bt[D].kind&&D===ct;if(nr.set(le[D*3],le[D*3+1],le[D*3+2]),Dd(D,b,T,hr.subarray(D*4,D*4+4)),_i[D*4+3]>0)if(ht)_i[D*4]=0,_i[D*4+1]=1e7,_i[D*4+2]=0;else{let Me=bt[D].anchorNode;_i[D*4]=le[Me*3],_i[D*4+1]=le[Me*3+1],_i[D*4+2]=le[Me*3+2]}let B=D===ct&&ot&&!ht?0:tt[D];O&&(B=0),D===Zt&&Is&&(B=0),l&&(B*=fi[D]),c&&ni[D]>.004&&(B*=1+ni[D]*.16),Gu(D,K0);let $=$o?zu[$o[D]]:0;vo.set(B,B*(1-$),B),tr.compose(nr,K0,vo),bn.setMatrixAt(D,tr);let se=.1+Qn[D]*.9;D===Qe?se=1:D===hn&&(se=Math.min(1,se*1.35)),c&&ni[D]>.004&&(se+=ni[D]*.9);let P=Os[X]||1,K=Math.min(1.8,se*(.55+a*P*.45));n[D*3]=pt[D*3]*K,n[D*3+1]=pt[D*3+1]*K,n[D*3+2]=pt[D*3+2]*K,Rl[D*3]=le[D*3],Rl[D*3+1]=le[D*3+1],Rl[D*3+2]=le[D*3+2];let ce=Qn[D]*(X==="wiki"?.62:X==="core"?1:.38);W&&(ce*=.5);let _e=le[D*3]-m,ke=le[D*3+1]-h,oe=le[D*3+2]-y,Ce=Math.sqrt(_e*_e+ke*ke+oe*oe);if(X!=="core"){let Me=hr[D*4]-le[D*3],be=hr[D*4+1]-le[D*3+1],Re=hr[D*4+2]-le[D*3+2],Se=Math.sqrt(Me*Me+be*be+Re*Re),ge=.5*(1+(Me*_e+be*ke+Re*oe)/(Se*Ce+1e-6));ce*=.12+.88*ge;let De=bt[D].aNow;if(De>1&&!ht){let xe=De/(Se+1e-6);ce*=xe*xe<.45?.45:xe*xe>2.2?2.2:xe*xe}let re=tt[D]*L/Math.max(1,Ce);re>5&&(ce*=Math.max(.15,1-(re-5)/12))}D===Qe?ce=Math.min(1.6,ce*2.1):Yl.has(D)&&(ce*=1.5),l&&hs[D]&&(ce*=2.6),!l&&!ht&&Ra[D]>.002&&(ce+=Ra[D]*1.9),c&&ni[D]>.004&&(ce+=ni[D]*2.2),ce*=Bf(Ce),O&&(ce=0),wd[D]=Math.min(2.6,ce*a*P),(l||Ju)&&(Wo[D]=qo[D]*(l?fi[D]:1))}if(Xn){for(let D=0;D<ri.length;D++){let O=ri[D];nr.set(le[O*3],le[O*3+1],le[O*3+2]);let X=tt[O]*ps[D],W=X/Math.max(1,Ie.position.distanceTo(nr));X*=SM(R((W-.0052)/.0123,0,1)),l&&(X*=fi[O]),tr.compose(nr,Ad[D],vo.set(X,X,X)),Xn.setMatrixAt(D,tr),Dd(O,b,T,Il.subarray(D*4,D*4+4)),Il[D*4+3]=X/(ps[D]||1)}Xn.instanceMatrix.needsUpdate=!0,Xn.geometry.attributes.aRing.needsUpdate=!0}(l||Ju)&&(dr.attributes.aSize.needsUpdate=!0,Ju=l),bn.instanceMatrix.needsUpdate=!0,bn.instanceColor.needsUpdate=!0,A&&(A.needsUpdate=!0),bn.geometry.attributes.aOcc&&(bn.geometry.attributes.aOcc.needsUpdate=!0),dr.attributes.position.needsUpdate=!0,dr.attributes.aAlpha.needsUpdate=!0}function DS(n){let a=gs[vs],l=a.mask,c=!!a.cross;if(Fe.on){let m=Fe.u,h=.016;for(let y=0;y<En;y++){let b=Ze[y];if(!l[b[2]]||c&&un[b[0]]===un[b[1]]){Go[y]=0;continue}Go[y]=m<=fd[y]?0:R((m-fd[y])/h,0,1)}return}let u=Math.min(1,n*5.2);for(let m=0;m<En;m++){let h=Ze[m],y=l[h[2]]&&!(c&&un[h[0]]===un[h[1]])?1:0,b=1-m%17*.028;Go[m]+=(y-Go[m])*u*b,Math.abs(y-Go[m])<.004&&(Go[m]=y)}}let xo=new Float32Array(3);function ig(n){let a,l,c;if(n===ct)a=le[n*3],l=le[n*3+1],c=le[n*3+2];else{let y=un[n];if(!y||!y.pos)return-1;a=y.pos.x,l=y.pos.y,c=y.pos.z}xo[0]=a,xo[1]=l,xo[2]=c;let u=a-le[n*3],m=l-le[n*3+1],h=c-le[n*3+2];return Math.sqrt(u*u+m*m+h*h)}function FS(){if(!En)return;let n=(.2+.34*(1-z.ten))*z.arc,a=.05+.09*(1-z.ten),l=ht?0:z.bnd,c=z.lnk,u=Qe,m=ht||ai?-1:hn,h=Math.max(200,Ni||1200),y=Es(),b=!y&&u<0&&m<0&&!ht,T=br.length>0?ni:null,L=le,A=sm,D=lm,O=Qn,X=dm,W=z.lwd,B=0,$=!1,se=0,P=Ie.position,K=P.x,ce=P.y,_e=P.z,ke=s()*.5/Math.tan(Ie.fov*Math.PI/360),oe=0;for(let Ce=0;Ce<En;Ce++){let Me=Ze[Ce],be=Me[0],Re=Me[1],Se=Me[2],ge=Go[Ce],De=O[be],re=O[Re],xe=(De<re?De:re)*(Se===0?.55:.4)*c;if(ht&&(xe*=be===te.root||Re===te.root?1.7:.3),y?xe*=Ss.has(Ce)?4.2:.05:u>=0?xe*=be===u||Re===u?3.4:.22:m>=0&&(xe*=be===m||Re===m?2.6:.55),T){let ut=T[be]>T[Re]?T[be]:T[Re];ut>.004&&(xe+=ut*1.5*c)}ge<1&&(xe*=ge>0?ge:0);let ve=hd[Ce],Le=L[be*3],je=L[be*3+1],Be=L[be*3+2],qe=L[Re*3],$e=L[Re*3+1],xt=L[Re*3+2],Bt=(Le+qe)*.5,Lt=(je+$e)*.5,Rt=(Be+xt)*.5,Fn=Bt-K,kt=Lt-ce,Pn=Rt-_e,sn=Math.sqrt(Fn*Fn+kt*kt+Pn*Pn);if(xe*=Bf(sn),E.on&&(xe*=E.linkGain),lt.on&&!ht&&!y){let ut=u>=0?be===u||Re===u:m>=0&&(be===m||Re===m);if(xe*=ut?u>=0?.62:1.15:lt.link,!ut){let jt=Math.min((Le-K)*(Le-K)+(je-ce)*(je-ce)+(Be-_e)*(Be-_e),(qe-K)*(qe-K)+($e-ce)*($e-ce)+(xt-_e)*(xt-_e));xe*=R(Math.sqrt(jt)/320,.12,1)}}let si=Le-qe,Vi=je-$e,Hi=Be-xt,en=Math.sqrt(si*si+Vi*Vi+Hi*Hi);if(b){let ut=R((en/h-.3)/.9,0,1);xe*=1-(E.on?E.linkRest:.68)*ut*ut*(3-2*ut)}let Tg=0,Kf=0,Lg=0,ph=Math.sqrt(Bt*Bt+Lt*Lt+Rt*Rt);if(ph>1e-4&&en>1e-4){let ut=Bt/ph,jt=Lt/ph,Ht=Rt/ph,xn=(ut*si+jt*Vi+Ht*Hi)/(en*en),yn=ut-xn*si,pn=jt-xn*Vi,kn=Ht-xn*Hi,jn=Math.sqrt(yn*yn+pn*pn+kn*kn);if(jn>.08){let Wi=en*a/jn;Tg+=yn*Wi,Kf+=pn*Wi,Lg+=kn*Wi}}Kf+=en*n;let Rg=Bt+Tg,Cg=Lt+Kf,Dg=Rt+Lg,yo=Le+(Rg-Le)*(2/3),wo=je+(Cg-je)*(2/3),bo=Be+(Dg-Be)*(2/3),Mo=qe+(Rg-qe)*(2/3),_o=$e+(Cg-$e)*(2/3),So=xt+(Dg-xt)*(2/3);if(l>.002){let ut=ig(be);if(ut>=0){let Ht=l*(en<ut?en/(ut>.001?ut:.001):1);yo+=(xo[0]-yo)*Ht,wo+=(xo[1]-wo)*Ht,bo+=(xo[2]-bo)*Ht}let jt=ig(Re);if(jt>=0){let Ht=l*(en<jt?en/(jt>.001?jt:.001):1);Mo+=(xo[0]-Mo)*Ht,_o+=(xo[1]-_o)*Ht,So+=(xo[2]-So)*Ht}if(en>1e-4){let Ht=-si/en,xn=-Vi/en,yn=-Hi/en,pn=(yo-Le)*Ht+(wo-je)*xn+(bo-Be)*yn,kn=pn<en*.08?en*.08:pn>en*.45?en*.45:pn;if(kn!==pn){let Er=kn-pn;yo+=Ht*Er,wo+=xn*Er,bo+=yn*Er}let jn=(Mo-Le)*Ht+(_o-je)*xn+(So-Be)*yn,Wi=jn<en*.55?en*.55:jn>en*.92?en*.92:jn;if(Wi!==jn){let Er=Wi-jn;Mo+=Ht*Er,_o+=xn*Er,So+=yn*Er}}}let Fg=0;{let ut=Le-2*yo+Mo,jt=je-2*wo+_o,Ht=Be-2*bo+So,xn=yo-2*Mo+qe,yn=wo-2*_o+$e,pn=bo-2*So+xt,kn=ut*ut+jt*jt+Ht*Ht,jn=xn*xn+yn*yn+pn*pn;Fg=Math.sqrt(kn>jn?kn:jn)}let Pg=!1;if(ge>.002&&xe>.002){Of.center.set(Bt,Lt,Rt);let ut=en*.5,jt=yo-Bt,Ht=wo-Lt,xn=bo-Rt,yn=Math.sqrt(jt*jt+Ht*Ht+xn*xn);yn>ut&&(ut=yn);let pn=Mo-Bt,kn=_o-Lt,jn=So-Rt,Wi=Math.sqrt(pn*pn+kn*kn+jn*jn);Wi>ut&&(ut=Wi),Of.radius=ut,ng.intersectsSphere(Of)||(Pg=!0,oe++)}if(ge<=.002||xe<=.002||Pg){if(ve.zero){B+=X,ve.str=0,ve.ty=Se;continue}for(let ut=0;ut<X;ut++)A[B*3]=Le,A[B*3+1]=je,A[B*3+2]=Be,D[B*3]=0,D[B*3+1]=0,D[B*3+2]=0,B++;ve.str=0,ve.ty=Se,ve.zero=!0,$=!0;continue}ve.zero=!1,$=!0;let Sr=Rb(Fg*ke/(sn>1?sn:1),Ul),ja=0;if(Sr>=6&&Se!==0){let ut=en*ke/(sn>1?sn:1)/(Sr-1);ja=Math.round(26/(ut>.01?ut:.01)),ja=ja<2?2:ja>7?7:ja}let Gs=W*(Se===0?1:.86)*(E.on?E.linkWidth:1);u>=0&&(be===u||Re===u)&&(Gs*=1.5),Gs<.5&&(xe*=Gs/.5,Gs=.5);let Eo=mm[Se],Vs=.5,C2=Eo.r*xe,D2=Eo.g*xe,F2=Eo.b*xe,P2=(pt[be*3]-Eo.r)*Vs*xe,k2=(pt[be*3+1]-Eo.g)*Vs*xe,N2=(pt[be*3+2]-Eo.b)*Vs*xe,I2=(pt[Re*3]-Eo.r)*Vs*xe,O2=(pt[Re*3+1]-Eo.g)*Vs*xe,B2=(pt[Re*3+2]-Eo.b)*Vs*xe,kg=1/(Sr-1);zt[0]=Le,zt[1]=je,zt[2]=Be;for(let ut=1;ut<Sr;ut++){let jt=ut*kg*ge,Ht=1-jt,xn=Ht*Ht*Ht,yn=3*Ht*Ht*jt,pn=3*Ht*jt*jt,kn=jt*jt*jt;zt[ut*3]=xn*Le+yn*yo+pn*Mo+kn*qe,zt[ut*3+1]=xn*je+yn*wo+pn*_o+kn*$e,zt[ut*3+2]=xn*Be+yn*bo+pn*So+kn*xt}let Ng=Gs*.5*sn/ke;for(let ut=0;ut<Ul;ut++){if(ut>=Sr){let rr=B*3,Qf=(Sr-1)*3,Ig=zt[Qf],Og=zt[Qf+1],Bg=zt[Qf+2];A[rr]=Ig,A[rr+1]=Og,A[rr+2]=Bg,A[rr+3]=Ig,A[rr+4]=Og,A[rr+5]=Bg,D[rr]=0,D[rr+1]=0,D[rr+2]=0,D[rr+3]=0,D[rr+4]=0,D[rr+5]=0,B+=2;continue}let jt=ut,Ht=jt*3,xn=zt[Ht],yn=zt[Ht+1],pn=zt[Ht+2],kn=(jt>0?jt-1:0)*3,jn=(jt<Sr-1?jt+1:Sr-1)*3,Wi=ut>=Sr||ja&&ut>0&&ut<Sr-1&&ut%ja===0,Er=Wi?0:ge<1&&ut>=Sr-2?2.6:1,mh=2*jt*kg-1,Zf=mh<0?-mh:0,Jf=mh>0?mh:0;Rd(A,D,B,xn,yn,pn,zt[jn]-zt[kn],zt[jn+1]-zt[kn+1],zt[jn+2]-zt[kn+2],xn-K,yn-ce,pn-_e,Wi?0:lt.on?Math.min(Ng,Gs*.5*Math.sqrt((xn-K)*(xn-K)+(yn-ce)*(yn-ce)+(pn-_e)*(pn-_e))/ke):Ng,(C2+P2*Zf+I2*Jf)*Er,(D2+k2*Zf+O2*Jf)*Er,(F2+N2*Zf+B2*Jf)*Er),B+=2,Wi||se++}ve.ax=Le,ve.ay=je,ve.az=Be,ve.bx=qe,ve.by=$e,ve.bz=xt,ve.c1x=yo,ve.c1y=wo,ve.c1z=bo,ve.c2x=Mo,ve.c2y=_o,ve.c2z=So,ve.str=xe,ve.ty=Se,ve.prog=ge}on.linkLive=se,on.linkCap=En*Ul,on.linkCull=oe,$&&(Cl.attributes.position.needsUpdate=!0,Cl.attributes.aColor.needsUpdate=!0)}function PS(){if(!jo)return;let n=z.trl>.02&&G>0&&!ht;if(jo.visible=n,!n){Yo.setDrawRange(0,0);return}let a=Ie.position,l=a.x,c=a.y,u=a.z,m=s()*.5/Math.tan(Ie.fov*Math.PI/360),h=wu,y=bu,b=le,T=Zi,L=z.spr,A=z.trl,D=0,O=0;for(let X=0;X<G&&D<Td;X++){let W=_d[X],B=bt[W];if(!B||B.kind==="core"||!B.sp)continue;let $=Qn[W];if($<.06)continue;let se=b[W*3]-l,P=b[W*3+1]-c,K=b[W*3+2]-u,ce=se*se+P*P+K*K;if(ce<1)continue;let _e=Math.sqrt(ce),ke=tt[W]*m/_e;if(ke<.9)continue;let oe=ke>4?1:(ke-.9)/3.1,Ce,Me,be=B.y;if(B.kind==="moon"){let kt=B.anchorNode;Ce=B.r0*L,rg.set(b[kt*3],b[kt*3+1],b[kt*3+2]),Me=rg,be=0}else if(B.kind==="wiki"){let kt=Math.max(.05,(ms.step*Ui+B.gapA)/(B.step0||1));Ce=(B.inner+(B.r0-B.inner)*kt)*L,Me=B.anchor.pos}else Ce=B.r0*T,be*=T,Me=B.anchor.pos;if(!Me||!(Ce>.01))continue;let Re=Oi[W];$d(B);let Se=Un[0],ge=Un[1],De=Un[2],re=zn[0],xe=zn[1],ve=zn[2];be*=1-z.sph;let Le=-Cb/(Oa-1)*(B.sp<0?-1:1),je=B.ecc||0,Be=0,qe=0,$e=pt[W*3],xt=pt[W*3+1],Bt=pt[W*3+2],Lt=A*oe*R($,0,1)*(W===Qe?1.7:1)*Bf(_e)*.55;for(let kt=0;kt<Oa;kt++)kf(je,Re+kt*Le),Be=Gr[0],qe=Gr[1],zt[kt*3]=Me.x+(Be*Se+qe*re)*Ce+gn[W*3],zt[kt*3+1]=Me.y+(Be*ge+qe*xe)*Ce+be+gn[W*3+1],zt[kt*3+2]=Me.z+(Be*De+qe*ve)*Ce+gn[W*3+2];let Fn=R(ke*.2*z.lwd,.8,5)*.5*_e/m;for(let kt=0;kt<Oa;kt++){let Pn=kt*3,sn=(kt>0?kt-1:0)*3,si=(kt<Oa-1?kt+1:Oa-1)*3,Vi=1-kt/(Oa-1),Hi=Lt*Vi*Vi;Rd(h,y,O,zt[Pn],zt[Pn+1],zt[Pn+2],zt[si]-zt[sn],zt[si+1]-zt[sn+1],zt[si+2]-zt[sn+2],zt[Pn]-l,zt[Pn+1]-c,zt[Pn+2]-u,Fn*Vi,$e*Hi,xt*Hi,Bt*Hi),O+=2}hm[D++]=W}Yo.setDrawRange(0,D*um),Yo.attributes.position.needsUpdate=!0,Yo.attributes.aColor.needsUpdate=!0,on.trails=D}let rg=new w.Vector3;function kS(n){if(En){for(let a=0;a<Nr;a++){if(us[a]+=Mu[a]*n*60*Math.max(.15,z.spd),us[a]>1)if(us[a]=0,ht&&(te.pRoot.length||te.pCross.length)){let h=Math.random()<.8&&te.pRoot.length||!te.pCross.length?te.pRoot:te.pCross;Dl[a]=h[Math.floor(Math.random()*h.length)]}else Dl[a]=Math.floor(Math.random()*En);let l=hd[Dl[a]];if(!l||l.str<.03){for(let h=0;h<Ir;h++)Sd[a*Ir+h]=0;continue}let c=l.prog,u=mm[l.ty],m=Math.min(1,l.str*2.4);for(let h=0;h<Ir;h++){let y=a*Ir+h,b=Math.max(0,us[a]-h*.022)*c,T=1-b,L=T*T*T,A=3*T*T*b,D=3*T*b*b,O=b*b*b;Fl[y*3]=L*l.ax+A*l.c1x+D*l.c2x+O*l.bx,Fl[y*3+1]=L*l.ay+A*l.c1y+D*l.c2y+O*l.by,Fl[y*3+2]=L*l.az+A*l.c1z+D*l.c2z+O*l.bz;let X=1-h/Ir;_u[y]=(2.4+l.str*5)*(.55+.45*X),Pl[y*3]=u.r,Pl[y*3+1]=u.g,Pl[y*3+2]=u.b,Sd[y]=m*Math.sin(b*Math.PI)*X*X}}ur.attributes.position.needsUpdate=!0,ur.attributes.aSize.needsUpdate=!0,ur.attributes.aColor.needsUpdate=!0,ur.attributes.aAlpha.needsUpdate=!0}}let Gt={i:[],x:[],y:[],w:[],h:[],p:[],o:[],ok:[],ord:[],keep:[]},eh=new w.Vector3,NS=["idp","leg","keys","ctl","insp","gen"],Ti={n:0,x0:new Float32Array(8),y0:new Float32Array(8),x1:new Float32Array(8),y1:new Float32Array(8),at:-99};function IS(){Ti.n=0;let n=p("hud");if(!n||n.style.display==="none")return;let a=n.classList.contains("mindon");for(let l of NS){let c=p(l);if(!c||!c.offsetWidth||c.style.display==="none"||a&&l!=="gen")continue;let u=Ti.n++;Ti.x0[u]=c.offsetLeft-6,Ti.y0[u]=c.offsetTop-6,Ti.x1[u]=c.offsetLeft+c.offsetWidth+6,Ti.y1[u]=c.offsetTop+c.offsetHeight+6}}function OS(n,a,l,c){for(let u=0;u<Ti.n;u++)if(n+l>Ti.x0[u]&&n-l<Ti.x1[u]&&a+c>Ti.y0[u]&&a-c<Ti.y1[u])return!0;return!1}let BS=22;function US(){if(!pr||!pr.length)return;if(E.on){for(let L=0;L<pr.length;L++)pr[L].sprite.visible=!1;return}(go-Ti.at>12||go<Ti.at)&&(IS(),Ti.at=go);let n=Ie.position,a=o(),l=s(),c=l*.5/Math.tan(Ie.fov*Math.PI/360),u=Ie.matrixWorld.elements,m=u[4],h=u[5],y=u[6],b=0;for(let L=0;L<pr.length;L++){let A=pr[L];A.vis===void 0&&(A.vis=1);let D=A.node?nr.set(le[A.idx*3],le[A.idx*3+1],le[A.idx*3+2]):nr.copy(A.get()),O=n.distanceTo(D),X,W;if(A.node){let De=Ae[A.idx];X=R((A.far-O)/A.far,0,1)*(Qn[A.idx]<.05?0:Qn[A.idx]>.5?1:.12),X*=A.idx===Qe?1.4:De.inb>12?1:.72,ht&&Qn[A.idx]>.5&&(X=Math.max(X,.96)),W=De.inb|0,A.idx===Qe?W+=4e5:A.idx===qt?W+=2e5:A.idx===hn&&(W+=1e5)}else{let De=A.cat.vis===void 0?A.cat.on?1:0:A.cat.vis;X=R((A.far-O)/(A.far*.55),0,1)*(.12+De*.83)*(De<.05?0:1),lt.on&&De>.5&&O>=A.far*.4&&(X=Math.max(X,.62)),O<130&&(X*=R(O/130,0,1)),W=5e5+(A.cat.tier===0?4e5:0)+(A.cat.n|0)}if(X=R(X,0,1),X<=.012){A.sprite.visible=!1;continue}let B=R(O*.0016,.55,5.2),se=(A.node?12+Math.min(7,Ae[A.idx].inb*.12):A.cat.tier===0?22:17)*B*(lt.on&&!ht?.74:1);ht?se=Math.max(se,BS*O/c):lt.on&&(se=R(se,(A.node?0:21)*O/c,(A.node?30:34)*O/c));let P=A.sprite.material.map.image,K=P.width/P.height,ce=se*c/O,ke=((A.node?tt[A.idx]*(lt.on&&A.idx===lt.close&&ri.indexOf(A.idx)>=0?1.42:1):A.cat.sR||A.cat.R||6)*c/O*1.3+ce*.62+5)*O/c,oe=D.x+m*ke,Ce=D.y+h*ke,Me=D.z+y*ke;if(eh.set(oe,Ce,Me).project(Ie),eh.z>1){A.sprite.visible=!1;continue}let be=(eh.x*.5+.5)*a,Re=(-eh.y*.5+.5)*l,Se=ce*K*.5,ge=ce*.5;if(be+Se<0||be-Se>a||Re+ge<0||Re-ge>l){A.sprite.visible=!1;continue}A.sprite.position.set(oe,Ce,Me),A.sprite.scale.set(se*K,se,1),Gt.i[b]=L,Gt.x[b]=be,Gt.y[b]=Re,Gt.w[b]=Se,Gt.h[b]=ge,Gt.p[b]=W,Gt.o[b]=X,Gt.ord[b]=b,b++}Gt.ord.length=b,Gt.ord.sort((L,A)=>Gt.p[A]-Gt.p[L]);let T=0;for(let L=0;L<b;L++){let A=Gt.ord[L],D=Gt.p[A]>=4e5&&Gt.p[A]<5e5||!OS(Gt.x[A],Gt.y[A],Gt.w[A],Gt.h[A]);for(let O=0;O<T;O++){let X=Gt.keep[O];if(Math.abs(Gt.x[A]-Gt.x[X])<(Gt.w[A]+Gt.w[X])*.96&&Math.abs(Gt.y[A]-Gt.y[X])<(Gt.h[A]+Gt.h[X])*1.15){D=!1;break}}D&&(Gt.keep[T++]=A),Gt.ok[A]=D}for(let L=0;L<b;L++){let A=pr[Gt.i[L]];A.vis+=((Gt.ok[L]?1:0)-A.vis)*.16;let D=Gt.o[L]*A.vis;A.sprite.material.opacity=D,A.sprite.visible=D>.012}}let zS=16.7;function aa(n,a,l){let c=p(n);c.textContent=a<.1?"<0.1":a.toFixed(a<10?1:0),c.parentElement.classList.toggle("hot",a>zS*l)}function GS(n){if(go%6)return;p("s-fps").textContent=lc.toFixed(0),on.on&&(aa("p-sim",on.sim,.35),aa("p-pick",on.pick,.12),aa("p-inst",on.inst,.2),aa("p-link",on.link,.25),aa("p-trlms",on.trl,.15),aa("p-spr",on.spr,.15),aa("p-draw",on.draw,.3),aa("p-tot",on.tot,.9),p("p-lv").textContent=on.linkCap?on.linkLive+" / "+on.linkCap:"\u2014",p("p-cull").textContent=En?on.linkCull+" / "+En:"\u2014",p("p-trl").textContent=on.trails+" / "+Td,p("p-dc").textContent=vt.info.render.calls),p("s-dist").textContent=Q.dist.toFixed(0)+" U";{let l=s()*.5/Math.tan(Ie.fov*Math.PI/360),c=Q.dist/l;p("s-scale").textContent=G?(c>=10?c.toFixed(0):c>=1?c.toFixed(1):c.toFixed(2))+" U/PX":"\u2014";let u=p("sbar");if(u)if(!G||c<=0)u.style.display="none";else{let m=c*130,h=Math.pow(10,Math.floor(Math.log10(m))),y=m/h,b=(y<1.5?1:y<3.5?2:y<7.5?5:10)*h;u.style.display="block",u.firstElementChild.style.width=(b/c).toFixed(1)+"px",p("sbar-t").textContent=(b>=1e3?b/1e3+"k":b)+" U"}}Qe>=0&&!(go&7)&&i0(),p("hud").classList.toggle("idle",performance.now()-r0>9e3&&!Od&&!Fe.on&&!ht&&!Vr);let a=p("tgt");hn>=0&&hn<G?(nr.set(le[hn*3],le[hn*3+1],le[hn*3+2]).project(Ie),nr.z<1?(a.style.display="block",a.style.left=(nr.x*.5+.5)*o()+"px",a.style.top=(-nr.y*.5+.5)*s()+"px",a.textContent=Ae[hn].n):a.style.display="none"):a.style.display="none",fe&&performance.now()>fe&&(p("toast").classList.remove("on"),fe=0)}let Gn={host:!0,running:!1,raf:0,lost:!1};["pointerdown","pointermove","wheel"].forEach(n=>{Mn.addEventListener(n,Y,{passive:!0}),p("hud").addEventListener(n,Y,{passive:!0})});function VS(n){if(x.on||n-H.touch<H.awayMs)return!1;if(typeof document.hasFocus=="function"&&!document.hasFocus())return!0;let a=document.activeElement,l=Mn.parentElement;return!!(a&&l&&!l.contains(a)&&(a.isContentEditable||a.tagName==="TEXTAREA"||a.tagName==="INPUT"))}function HS(n){let a=!Fe.on&&(n-H.touch>H.idleMs||VS(n)),l=x.on?x.step:j.rec?1e3/30:j.on?0:a?H.idleStep:0;if(l&&!j.rec){let c=H.cost/H.share;c>l&&(l=c<H.maxStep?c:H.maxStep)}return H.on=l>0,l&&n-H.last<l-4?!0:(H.last=n,!1)}let on={on:!1,sim:0,pick:0,inst:0,link:0,trl:0,spr:0,draw:0,tot:0,linkLive:0,linkCap:0,linkCull:0,trails:0,t0:0};function sa(n,a){on[n]=on[n]*.9+a*.1}function la(){return on.on?performance.now():0}function WS(){return Gn.host&&!document.hidden&&!Gn.lost}function th(){WS()?ag():og()}function og(){Gn.running=!1,Gn.raf&&(cancelAnimationFrame(Gn.raf),Gn.raf=0),Te.ctx&&Te.ctx.state==="running"&&Te.ctx.suspend().catch(()=>{})}function ag(){Gn.running=!0,Ff=performance.now(),Gn.raf&&cancelAnimationFrame(Gn.raf),Gn.raf=requestAnimationFrame(sg),Te.on&&Te.ctx&&Te.ctx.state==="suspended"&&Te.ctx.resume().catch(()=>{})}S("visibilitychange",th),Mn.addEventListener("webglcontextlost",()=>{Gn.lost=!0,th(),ae(N("gl.lost"),8e3)},!1),Mn.addEventListener("webglcontextrestored",()=>{Gn.lost=!1,zr(),lt.on&&lt.bake(),th(),ae(N("gl.restored"))},!1);function sg(n){if(Gn.raf=requestAnimationFrame(sg),HS(n))return;let a=performance.now(),l=Math.min(64,n-Ff);Ff=n;let c=l/1e3;if(lc=lc*.92+1e3/Math.max(1,l)*.08,CM(n),go++,!Yt){ku();return}z.frs>=.5&&Date.now()-om>kb&&Ru();let u=la();t_(c),i_(),n_(),a_(c),o_(c),GM(c),Nb(c),Ab(c),Nf(l),ht||c_(c),m_(c),ES(c),yS(c);let m=la();oc&&!ai&&!j.on&&(hn=Xu(Ur.x,Ur.y,hn));let h=la();DS(c),LS(),TS(),CS();let y=la();FS();let b=la();PS();let T=la();kS(c),US();let L=la();V_(),X_(),q_();let A=n*.001;for(let B=0;B<Or.length;B++)Or[B].uniforms&&(Or[B].uniforms.uTime.value=A);if(Im.value=z.det,Qe>=0&&Qe<G&&kr?(kr.visible=!0,kr.position.set(le[Qe*3],le[Qe*3+1],le[Qe*3+2]),Ed.scale.setScalar(tt[Qe]*2.9),Ed.quaternion.copy(Ie.quaternion)):kr&&(kr.visible=!1),qt>=0&&qt<G&&pi){let B=Fe.on?R(fi[qt],0,1):1;if(pi.visible=B>.03,pi.visible){pi.position.set(le[qt*3],le[qt*3+1],le[qt*3+2]);let $=.5+.5*Math.sin(rn*.0031),se=Math.max(tt[qt]*(3.6+$*.5),x.on?Ie.position.distanceTo(pi.position)*.016*(1+$*.14):0);Nl.scale.setScalar(se),Nl.quaternion.copy(Ie.quaternion),Nl.material.opacity=(.45+$*.42)*B,fs.scale.setScalar(se*1.3),fs.quaternion.copy(Ie.quaternion),fs.rotateZ(rn*.0012),fs.material.opacity=(.28+(1-$)*.36)*B;let P=Ie.position.distanceTo(pi.position),K=R(P*.011,tt[qt]*.5,tt[qt]*2.6);Z0.set(0,1,0).applyQuaternion(Ie.quaternion),Na.position.copy(Z0).multiplyScalar(se*1.9+K*1.6),Na.scale.setScalar(K),Na.quaternion.copy(Ie.quaternion),Na.rotateZ(Math.PI*.25),Na.material.opacity=(.45+$*.4)*B}}else pi&&(pi.visible=!1);hn>=0&&hn<G&&hn!==Qe&&fr?(fr.visible=!0,fr.position.set(le[hn*3],le[hn*3+1],le[hn*3+2]),fr.scale.setScalar(tt[hn]*2.2),fr.quaternion.copy(Ie.quaternion)):fr&&(fr.visible=!1),Vl.position.copy(Ie.position).normalize();let D=s()*.5/Math.tan(Ie.fov*Math.PI/360);if(Dn&&G&&!ht){let B=Ie.position.length(),$=(Fe.on?R(fi[ct],0,1):1)*(ht?0:1),se=R((tt[ct]||17)*9+B*.05,90,900)*$;ot&&Dn.position.copy(ot.position),Dn.visible=$>.02;let P=R(B/((tt[ct]||17)*40),0,1),K=ot?Ie.position.distanceTo(ot.position):B,ce=yt.fog?yt.fog.density*K:0,_e=Math.exp(-ce*ce),ke=_e>.3?_e:.3,oe=_e>.2?_e:.2,Ce=_e>.08?_e:.08;if(Dn.material.opacity=.85*$*(.38+.62*P)*ke,Dn.scale.setScalar(se),Yn){Yn.visible=$>.02,Yn.position.copy(Dn.position),Yn.material.rotation=rn*21e-6;let Me=1+Math.sin(rn*43e-5+.8)*.075;Yn.scale.setScalar(se*1.62*Me),Yn.material.opacity=(.34+.16*Math.sin(rn*67e-5))*$*oe}if(An){let Me=(tt[ct]||17)*D/Math.max(1,B),be=R((90-Me)/80,0,1),Re=z.glare*be*$;if(An.visible=Re>.004,An.visible){An.position.copy(Dn.position);let Se=R(B*.52,se*2.2,B*.88);An.scale.setScalar(Se),An.material.opacity=Math.min(.95,Re*.78)*Ce;let ge=R((z.glare-.5)/1.9,0,1)*be*$;if(ge>.008){let De=RM();De.visible=!0,De.position.copy(Dn.position),De.scale.setScalar(Se*1.45),De.material.opacity=Math.min(.95,ge*1.24)}else Tn&&(Tn.visible=!1)}else Tn&&(Tn.visible=!1)}}let O=R(Zi*Zi,.02,3);if(Br&&(Br.rotation.y=rn*75e-7,Br.scale.setScalar(Zi),Br.material.uniforms.uBright.value=Si.dust*O),oi){oi.rotation.y=-rn*42e-7,oi.scale.setScalar(Zi),oi.material.uniforms.uBright.value=Si.gas*O,oi.material.uniforms.uTime.value=rn*.001;let B=oi.material.uniforms;ot&&G?(B.uSunV.value.copy(ot.position).applyMatrix4(Ie.matrixWorldInverse),B.uSunR.value=Math.max(400,(tt[ct]||17)*40),ot.userData.surfMat&&B.uSunCol.value.copy(ot.userData.surfMat.uniforms.uCore.value)):B.uSunV.value.set(0,0,-1e9)}if(Ji&&(Ji.material.uniforms.uBright.value=Si.dome),Ji&&(Ji.visible=Si.dome>.002),oi&&(oi.visible=Si.gas>5e-4),Br&&(Br.visible=Si.dust>.002),Qo&&(Qo.visible=Si.band>.002),ao&&(ao.visible=Si.motes>.002),vr&&(vr.visible=z.vei>.002),ao){let B=ao.material.uniforms;B.uCam.value.copy(Ie.position),B.uTime.value=rn*.001,B.uBright.value=Si.motes}if(Jo){Jo.rotation.y=rn*11e-7;let B=Xl.uniforms;ot&&G?B.uSunDir.value.copy(ot.position).applyMatrix4(Ie.matrixWorldInverse).normalize():B.uSunDir.value.set(0,0,1)}Qo&&(Qo.rotation.y=rn*8e-7);{let B=Ie.position;Jo&&Jo.position.copy(B),Qo&&Qo.position.copy(B),oi&&oi.position.copy(B),vr&&vr.position.copy(B),Ji&&Ji.position.copy(B)}GS(n),MS(c);let X=la();lt.on&&lt.frame(rn);let W=ku();if(j.on&&I_(),on.on){let B=performance.now();sa("sim",m-u),sa("pick",h-m),sa("inst",y-h),sa("link",b-y),sa("trl",T-b),sa("spr",L-T),sa("draw",B-X),sa("tot",B-u)}H.cost=H.cost*.9+(performance.now()-a)*.1}function Uf(){Object.assign(Si,cM(z.str));let n=Xl.uniforms;n.uBright.value=Si.stars,n.uLimit.value=Si.limit,Jo&&(Jo.visible=Si.stars>0),xs.forEach(a=>{a.uniforms.uBright.value=Si.band,a.uniforms.uTwinkle.value=0})}function zf(){p("ctl").classList.toggle("adv",!!z.adv),p("advtog").textContent=(z.adv?"\u25BE ":"\u25B8 ")+"ADVANCED"}let qS=[["leg","legFold","legfold"],["keys","keysFold","keysfold"]];function XS(){qS.forEach(([n])=>p(n).classList.remove("fold"))}let Ya=new Map;function YS(n){return n.get?n.get():Math.round(z[n.k]*n.sc)}function jS(n,a){if(n.set){n.set(a);return}z[n.k]=R(a,n.min,n.max)/n.sc}function KS(n){return n.get?n.get():z[n.k]}function dc(n){return z.pin.indexOf(n)>=0}function ZS(){let n=document.createElement("div");return n.id="ctltabs",Uo.forEach(([a])=>{let l=document.createElement("u");l.dataset.g=a,l.onclick=()=>{z.tab=a,vi&&(vi.value=""),Gi="",ca(),ir(),de(),Ln()},n.appendChild(l),nh.set(a,l)}),vi=document.createElement("input"),vi.id="ctlfind",vi.type="text",vi.spellcheck=!1,vi.oninput=()=>{Gi=vi.value.trim().toLowerCase(),ca(),ir(),Ln()},n.appendChild(vi),n}let Bs=null;function lg(n){Bs=n||null,cg()}function cg(){if(!Us)return;let n=Bs?"kd."+Bs.k:"",a=!!(n&&me[n]);Us.classList.toggle("desc",a),Us.textContent=a?N(n):Gi&&!$t.some(dg)?N("ctl.none"):N("pin.hint")}function JS(){$t.forEach(n=>{let a=document.createElement("div");a.className="sl";let l=document.createElement("b"),c=document.createElement("span");c.className="nm";let u=document.createElement("u");u.className="pin";let m=document.createElement("span"),h=document.createElement("i");c.append(u,m),l.append(c,h);let y=document.createElement("input");y.type="range",y.min=n.min,y.max=n.max,y.step=n.step||1,a.append(l,y),u.onclick=()=>QS(n.k),a.addEventListener("pointerenter",()=>lg(n)),a.addEventListener("pointerleave",()=>{Bs===n&&lg(null)}),y.addEventListener("input",b=>{jS(n,+b.target.value),n.apply&&n.apply(),ir(),de()}),Ya.set(n.k,{wrap:a,lab:m,val:h,inp:y,pin:u})}),Us=document.createElement("div"),Us.id="ctlhint",p("ctladv").parentNode.insertBefore(ZS(),p("ctladv")),ca()}let nh=new Map,Us=null,vi=null,Gi="";function dg(n){if(!Gi)return!1;let a=n.label.toLowerCase(),l=(n.i18n?N(n.i18n):"").toLowerCase();return a.indexOf(Gi)>=0||!!l&&l.indexOf(Gi)>=0}function ca(){let n=p("ctlgrid"),a=p("ctladv");$t.forEach(h=>{let y=Ya.get(h.k),b=dc(h.k);y.wrap.classList.toggle("pinned",b),b&&n.appendChild(y.wrap)});let l=Uo.some(([h])=>h===z.tab)&&(z.tab!=="widgets"||nt.widgets)?z.tab:Uo[0][0],c=$t.filter(h=>!dc(h.k)&&(Gi?dg(h):h.g===l&&h.k!=="sScale")),u=H_();l==="sound"&&!Gi?(a.appendChild(u),nc()):u.parentNode===a&&a.removeChild(u);let m=W_();l==="widgets"&&!Gi?(a.appendChild(m),jd()):m.parentNode===a&&a.removeChild(m),c.forEach(h=>a.appendChild(Ya.get(h.k).wrap)),$t.forEach(h=>{let y=Ya.get(h.k);!dc(h.k)&&c.indexOf(h)<0&&y.wrap.parentNode===a&&(a.removeChild(y.wrap),Bs===h&&(Bs=null))}),Uo.forEach(([h])=>{let y=nh.get(h);if(y){if(y.classList.toggle("on",!Gi&&h===l),h==="widgets"){y.style.display=nt.widgets?"":"none";return}y.classList.toggle("empty",!$t.some(b=>b.g===h&&!dc(b.k)))}}),a.classList.toggle("found",!!Gi),a.appendChild(Us)}function QS(n){let a=z.pin.indexOf(n);a>=0?z.pin.splice(a,1):z.pin.push(n),a>=0&&(z.adv=!0),ca(),ir(),de(),Ln(),ae(N(a>=0?"pin.off":"pin.on",{n:(ki[n]||{}).label||n}))}let Gf=0;function hg(){Gf||(Gf=requestAnimationFrame(()=>{Gf=0;let n=0,a=(c,u)=>{c.classList.remove("scan");let m=c.scrollWidth-c.clientWidth;u&&m>2?(c.style.setProperty("--nmx",-m-3+"px"),c.style.setProperty("--nmd",(n%7*1.8).toFixed(1)+"s"),c.classList.add("scan")):c.style.removeProperty("--nmx"),n++};Ya.forEach(c=>{c.lab&&c.lab.parentNode&&a(c.lab.parentNode,!0)});let l=p("ctl");l&&l.querySelectorAll(".mini").forEach(c=>{if(!c.firstElementChild&&c.firstChild){let m=document.createElement("span");for(;c.firstChild;)m.appendChild(c.firstChild);c.appendChild(m)}let u=c.firstElementChild;a(c,!!u&&u.tagName==="SPAN"&&c.children.length===1)})}))}function ir(){zf(),XS(),$t.forEach(a=>{let l=Ya.get(a.k);if(!l)return;let c=dc(a.k);l.inp.value=YS(a),l.lab.textContent=a.i18n?N(a.i18n):a.label,l.val.textContent=a.fmt(KS(a)),l.pin.textContent=c?"\u25C6":"\u25C7",l.pin.title=N(c?"pin.off":"pin.on",{n:a.label})}),Uo.forEach(([a,l])=>{let c=nh.get(a);c&&(c.textContent=N(l))}),vi&&(vi.placeholder=N("ctl.find")),jd(),cg(),Uf(),Uu();let n=Pr();r.querySelectorAll("#qsel u").forEach(a=>a.classList.toggle("on",a.dataset.q===n))}r.querySelectorAll("#qsel u").forEach(n=>{n.onclick=()=>El(n.dataset.q)}),p("r-broken").onclick=()=>{!G||!(U.meta.broken|0)||(ho=!ho,p("r-broken").classList.toggle("on",ho),ae(N(ho?"broken.on":"broken.off")))},p("s-fps").onclick=()=>{on.on=!on.on,p("perf").classList.toggle("on",on.on),on.on&&(go=0),Ln()},p("instog").onclick=()=>{!p("idp").classList.toggle("inst")&&on.on&&p("s-fps").onclick(),Ln()},p("advtog").onclick=()=>{z.adv=p("ctl").classList.toggle("adv"),zf(),de(),Ln()},p("legsort").onclick=n=>{n.stopPropagation(),z.legSort=z.legSort==="p"?"n":"p",de(),e0()},p("b-rst").onclick=()=>{let n={legOff:z.legOff,legSort:z.legSort};Object.assign(z,Qr,n),z.pin=zo.slice();let a=new Set;$t.forEach(l=>{if(!(!l.apply||a.has(l.apply))){a.add(l.apply);try{l.apply()}catch(c){console.error("vault-orrery: reset "+l.k,c)}}}),Gi="",vi&&(vi.value=""),z.deckAt=null,ca(),ir(),xm(),de(),ae("CONTROLS RESET"),Ln()};let $S=!1;p("ctltl").onclick=()=>{$S=!0;let n=p("ctl").classList.toggle("fold");p("ctlfold").textContent=n?"[ + ]":"[ \u2212 ]",hg()};let zs=240,e2=316,Vf=null,hc=null;function ug(n,a,l){z.deckAt={x:Math.round(n),y:Math.round(a),w:Math.round(R(l,zs,Math.max(zs,o()-24)))},Ln()}let t2=[["nw",-1,-1],["ne",1,-1],["sw",-1,1],["se",1,1]];{let n=p("ctl"),a=p("ctltl"),l=()=>({x:n.offsetLeft-(z.deckAt?0:n.offsetWidth/2),y:n.offsetTop,w:n.offsetWidth}),c=0,u=0,m=0,h=null,y=0,b=1,T=1;t2.forEach(([A,D,O])=>{let X=document.createElement("div");X.className="ctlgrip "+A,X.title="DRAG TO RESIZE",X.addEventListener("pointerdown",W=>{b=D,T=O,L(W,2)}),n.appendChild(X)}),Vf=A=>{if(!c)return;let D=A.clientX-u,O=A.clientY-m;if(c===1){y=Math.max(y,Math.abs(D)+Math.abs(O)),ug(h.x+D,h.y+O,h.w);return}let X=h.w+D*b,W=R(X,zs,Math.max(zs,o()-24)),B=b<0?h.x+(h.w-W):h.x,$=T<0?h.y+O:h.y;ug(B,$,W)},hc=()=>{c&&(c=0,r.classList.remove("dragdeck"),de())};let L=(A,D)=>{A.button===0&&(c=D,D===1&&(y=0),h=l(),u=A.clientX,m=A.clientY,r.classList.add("dragdeck"),A.preventDefault())};a.addEventListener("dblclick",()=>{z.deckAt=null,de(),Ln(),ae(N("deck.reset"))})}g("pointermove",n=>{Vf&&Vf(n)}),g("pointerup",()=>{hc&&hc()}),g("pointercancel",()=>{hc&&hc()});function Ln(){let n=p("insp"),a=p("dock"),l=o(),c=s();n2(l,c);let u=a.offsetLeft,m=a.offsetWidth,h=u+m/2>l/2,y=h?16:u+m+10,b=h?u-10:l-16,T=R(a.offsetTop,12,Math.max(12,c-24));n.style.right=l-b+"px";let L=h?u-10:y;k.forEach(W=>{let B=p(W),$=q.open.has(W);if(p("dk-"+W).classList.toggle("on",$),B.style.display=$?"":"none",!$)return;if(B.classList.remove("fold"),B.style.right="auto",B.style.bottom="auto",B.style.transform="none",B.style.top="12px",B.style.maxHeight=Math.max(90,c-24)+"px",W==="ctl"){let P=h?L-16:l-L-16,K=z.deckAt&&+z.deckAt.w>0?+z.deckAt.w:e2,ce=R(K,zs,Math.max(zs,P));B.style.width=ce+"px",B.classList.toggle("tight",ce<430);let _e=B.querySelector(".bd");_e&&(_e.style.maxHeight=Math.max(90,c-24-46)+"px"),hg()}let se=Math.max(12,Math.min(T,c-12-B.offsetHeight));B.style.top=se+"px",h?(L-=B.offsetWidth,B.style.left=Math.max(8,L)+"px",L-=10):(B.style.left=L+"px",L+=B.offsetWidth+10)}),k.forEach(W=>{let B=p(W).querySelector(".dkb .dkpin");B&&B.classList.toggle("on",q.pin.has(W))}),n.style.display=Hf()?"":"none";let A=n.offsetWidth||352,D=0;q.open.forEach(W=>{let B=p(W);B.offsetLeft+B.offsetWidth>b-A-10&&B.offsetLeft<b&&(D=Math.max(D,B.offsetTop+B.offsetHeight))}),n.style.maxHeight=Math.max(96,Math.min(c*.64,c-32,D?c-D-16-12:c))+"px";let O=Math.max(120,b-(Hf()?(n.offsetWidth||352)+14:0)-y),X=p("gen");X.style.width=Math.min(660,O)+"px",X.style.left=Math.round(y+O/2)+"px",p("genmarks").style.display=O<380?"none":"",s0()}function Hf(){return Qe>=0&&Qe<G&&o()>=620}function n2(n,a){let l=p("dock"),c=z.railAt;if(!c){l.style.left="10px",l.style.top="12px";return}let u=l.offsetWidth,m=l.offsetHeight;l.style.left=Math.round(10+R(+c.fx,0,1)*Math.max(0,n-u-20))+"px",l.style.top=Math.round(12+R(+c.fy,0,1)*Math.max(0,a-m-24))+"px"}function i2(n){q.open.forEach(a=>{q.pin.has(a)||q.open.delete(a)}),q.open.add(n),Ln()}function fg(n){q.open.delete(n),q.pin.delete(n)&&pg(),Ln()}function r2(n){q.open.has(n)?fg(n):i2(n)}function o2(n){q.pin.has(n)?q.pin.delete(n):(q.pin.add(n),q.open.add(n)),pg(),Ln()}function pg(){z.dock=[...q.pin],de()}function Wf(){let n=!1;return q.open.forEach(a=>{q.pin.has(a)||(q.open.delete(a),n=!0)}),n&&Ln(),n}k.forEach(n=>{p("dk-"+n).onclick=()=>r2(n);let a=document.createElement("span");a.className="dkb";let l=document.createElement("i");l.className="fx dkpin",l.textContent="PIN",l.setAttribute("data-i18n-title","dock.pin"),l.title=N("dock.pin"),l.onclick=u=>{u.stopPropagation(),o2(n)};let c=document.createElement("i");c.className="fx dkx",c.textContent="\u2715",c.setAttribute("data-i18n-title","dock.close"),c.title=N("dock.close"),c.onclick=u=>{u.stopPropagation(),fg(n)},a.appendChild(l),a.appendChild(c),p(n).firstElementChild.appendChild(a)}),p("dk-search").onclick=()=>Ud(),p("dk-gen").onclick=()=>Xa();let qf=null,uc=null;{let n=p("dock"),a=null,l=!1,c=!1;n.addEventListener("pointerdown",m=>{m.button===0&&(a={x:m.clientX,y:m.clientY,l:n.offsetLeft,t:n.offsetTop,grip:m.target===p("dkgrip")},l=!1,a.grip&&m.preventDefault())}),n.addEventListener("click",m=>{c&&(c=!1,m.stopPropagation(),m.preventDefault())},!0);let u=(m,h)=>{let y=o(),b=s(),T=n.offsetWidth,L=n.offsetHeight;return{fx:R((m-10)/Math.max(1,y-T-20),0,1),fy:R((h-12)/Math.max(1,b-L-24),0,1)}};qf=m=>{if(!a)return;let h=m.clientX-a.x,y=m.clientY-a.y;if(!l){if(Math.abs(h)+Math.abs(y)<(a.grip?1:6))return;l=!0,n.classList.remove("snap"),r.classList.add("dragrail")}z.railAt=u(a.l+h,a.t+y),Ln()},uc=()=>{if(!a||(a=null,!l))return;l=!1,c=!0,setTimeout(()=>{c=!1},0),r.classList.remove("dragrail");let m=o(),h=s(),y=n.offsetWidth,b=n.offsetHeight,T=z.railAt,L=28;T.fx*(m-y-20)<L&&(T.fx=0),(1-T.fx)*(m-y-20)<L&&(T.fx=1),T.fy*(h-b-24)<L&&(T.fy=0),(1-T.fy)*(h-b-24)<L&&(T.fy=1),T.fx===0&&T.fy===0&&(z.railAt=null),n.classList.add("snap"),Ln(),setTimeout(()=>n.classList.remove("snap"),220),de()},p("dkgrip").addEventListener("dblclick",()=>{z.railAt=null,de(),Ln(),ae(N("dock.reset"))})}g("pointermove",n=>{qf&&qf(n)}),g("pointerup",()=>{uc&&uc()}),g("pointercancel",()=>{uc&&uc()});let fc=/\.(md|markdown|txt)$/i,a2=/(^|\/)(\.obsidian|\.smart-env|\.claude|\.git|\.trash|node_modules|assets)(\/|$)/i,mg=/(\d{4})-(\d{2})-(\d{2})/,ih=[],rh=[];try{let n=JSON.parse(_.get("orrery2.ignore")||"[]");Array.isArray(n)&&(ih=n.filter(a=>typeof a=="string"))}catch(n){}function gg(){rh=[],ih.forEach(n=>{let a=String(n).trim();if(a)if(a.length>1&&a[0]==="/"&&a[a.length-1]==="/")try{rh.push(new RegExp(a.slice(1,-1),"i"))}catch(l){console.warn("vault-orrery: bad ignore pattern",a,l)}else{let l=a.replace(/^\/+/,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&");l&&rh.push(new RegExp("^"+l,"i"))}})}gg();function s2(n){ih=Array.isArray(n)?n.filter(a=>typeof a=="string"):[],gg();try{_.set("orrery2.ignore",JSON.stringify(ih))}catch(a){}}let Xf=n=>a2.test("/"+n),Yf=n=>rh.some(a=>a.test(String(n).replace(/^\/+/,"")));function jf(n){return String(n).trim().replace(/^[\["']+|[\]"']+$/g,"").trim()}function l2(n){n.charCodeAt(0)===65279&&(n=n.slice(1));let a=/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(\r?\n|$)/.exec(n);if(!a)return{fm:{},body:n};let l={},c=null;return a[1].split(/\r?\n/).forEach(u=>{let m=/^[ \t]*-[ \t]+(.*)$/.exec(u);if(m){c&&(Array.isArray(l[c])||(l[c]=[]),l[c].push(jf(m[1])));return}let h=/^([^:#][^:]*):[ \t]*(.*)$/.exec(u);if(!h)return;c=h[1].trim().toLowerCase();let y=h[2].trim();if(!y){l[c]=[];return}l[c]=y[0]==="["?y.slice(1).replace(/\]\s*$/,"").split(",").map(jf).filter(Boolean):jf(y)}),{fm:l,body:n.slice(a[0].length)}}let c2=new Set(["tags","\uD0DC\uADF8","tag","keywords","date","created","\uB0A0\uC9DC","datetime","sources","\uCD9C\uCC98","source","aliases","alias","cssclasses","cssclass","position"]);function d2(n){if(!n||typeof n!="object")return null;let a=[];for(let l in n){if(a.length>=16)break;let c=String(l).trim();if(!c||c2.has(c.toLowerCase()))continue;let u=n[l];if(u==null||u==="")continue;let m;if(Array.isArray(u)){let h=u.map(y=>String(y).trim()).filter(Boolean).slice(0,8);if(!h.length)continue;m=h.join(", ")}else{if(typeof u=="object")continue;m=String(u).trim()}m&&a.push([c,m.length>90?m.slice(0,89)+"\u2026":m])}return a.length?a:null}function h2(n){let a=n.tags||n.\uD0DC\uADF8||n.tag||n.keywords||[];return typeof a=="string"&&(a=a.split(/[,\s]+/)),(Array.isArray(a)?a:[]).map(l=>String(l).replace(/^#/,"").trim()).filter(Boolean).slice(0,24)}function u2(n,a){let l=[],c=new Set;return[].concat(n||[],Array.isArray(a)?a:[]).forEach(u=>{let m=String(u).replace(/^#/,"").trim();if(!m)return;let h=m.toLowerCase();c.has(h)||(c.add(h),l.push(m))}),l.slice(0,24)}function f2(n,a){let l=n.date||n.created||n.\uB0A0\uC9DC||n.datetime||"";Array.isArray(l)&&(l=l[0]||"");let c=mg.exec(String(l))||mg.exec(a.split("/").pop());return c?c[0]:""}function p2(n){return n.replace(/```[\s\S]*?```/g," ").replace(/^\s*>\s?/gm,"").replace(/^#{1,6}\s*/gm,"").replace(/!\[[^\]]*\]\([^)]*\)/g,"").replace(/\[\[([^\]|#^]+)(?:[#^][^\]|]*)?(?:\|([^\]]*))?\]\]/g,(a,l,c)=>(c||l).trim()).replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_`~]/g,"").replace(/^\s*[-*+]\s+/gm,"").replace(/[ \t]+/g," ").replace(/\n{2,}/g,`
`).trim().slice(0,620)}function m2(n,a){let l=n.map(re=>re.path.replace(/\\/g,"/").split("/")),c="";if(l.length&&l[0].length>1){let re=l[0][0];l.every(xe=>xe.length>1&&xe[0]===re)&&(c=re)}let u=n.map((re,xe)=>{let ve=l[xe].slice(c?1:0),Le=ve.join("/"),{fm:je,body:Be}=l2(re.text),qe=re.meta&&typeof re.meta=="object"?re.meta:null;return{rel:Le,fp:re.path.replace(/\\/g,"/"),dir:ve.slice(0,-1).join("/"),name:ve[ve.length-1].replace(fc,""),fm:je,body:Be,hm:qe,t:u2(h2(je),qe&&qe.tags),pr:d2(qe&&qe.props||je),d:f2(je,Le),mt:qe&&+qe.mtime>0?+qe.mtime:0,ct:qe&&+qe.ctime>0?+qe.ctime:0,w:(Be.match(/\S+/g)||[]).length,sz:re.text.length,x:p2(Be)}}),m=u.length,h=new Map,y=new Map;u.forEach((re,xe)=>{let ve=re.name.toLowerCase();h.has(ve)||h.set(ve,xe),y.set(re.rel.toLowerCase().replace(fc,""),xe)});let b=re=>{let xe=String(re).split("#")[0].split("|")[0].trim().replace(/^\[+|\]+$/g,"").replace(/^[.\/]+/,"").replace(fc,"").toLowerCase();if(!xe)return-1;if(y.has(xe))return y.get(xe);let ve=xe.split("/").pop();return h.has(ve)?h.get(ve):-1},T=/\[\[([^\]\[|#^]+)(?:[#^][^\]|]*)?(?:\|[^\]]*)?\]\]/g,L=/\]\(([^)\s]+\.(?:md|markdown))\)/gi,A=0,D=new Int32Array(m),O=new Array(m).fill(null),X=new Int32Array(m),W=new Map;u.forEach((re,xe)=>{W.set(re.fp.toLowerCase(),xe),W.set(re.rel.toLowerCase(),xe)});let B=re=>{let xe=String(re).replace(/\\/g,"/").replace(/^\.?\//,"").toLowerCase();return W.has(xe)?W.get(xe):b(xe)},$=u.map((re,xe)=>{if(re.hm&&re.hm.links){let je=new Set;Object.keys(re.hm.links).forEach(qe=>{let $e=B(qe);$e>=0&&(je.add($e),X[$e]+=Math.max(1,re.hm.links[qe]|0))});let Be=Math.max(0,re.hm.broken|0);return A+=Be,D[xe]=Be,Array.isArray(re.hm.brokenNames)&&re.hm.brokenNames.length&&(O[xe]=re.hm.brokenNames.map(String)),je}let ve=new Set,Le;for(T.lastIndex=0;Le=T.exec(re.body);){let je=b(Le[1]);if(je>=0)ve.add(je),X[je]++;else{A++,D[xe]++;let Be=Le[1].trim();O[xe]||(O[xe]=[]),O[xe].length<24&&O[xe].indexOf(Be)<0&&O[xe].push(Be)}}for(L.lastIndex=0;Le=L.exec(re.body);){let je=Le[1];try{je=decodeURIComponent(je)}catch(qe){}let Be=b(je);Be>=0&&(ve.add(Be),X[Be]++)}return ve}),se=u.map(re=>{let xe=re.fm.sources||re.fm.\uCD9C\uCC98||re.fm.source||[],ve=Array.isArray(xe)?xe:xe?[xe]:[],Le=new Set;return ve.forEach(je=>{let Be=b(je);Be>=0&&Le.add(Be)}),Le}),P=u.some(re=>/^(wiki|raw)\//i.test(re.rel)),K=new Uint8Array(m);$.forEach((re,xe)=>{re.size&&(K[xe]=1),re.forEach(ve=>{se[xe].has(ve)||(K[ve]=1)})});let ce=new Uint8Array(m);ch&&se.forEach(re=>re.forEach(xe=>{ce[xe]=1}));let _e=u.map((re,xe)=>P?/^raw\//i.test(re.rel)?"raw":/^wiki\//i.test(re.rel)||re.dir?"wiki":"root":K[xe]||ch&&!ce[xe]?"wiki":"raw"),ke=new Map,oe=re=>re.replace(/^[\s_~.\-+=!#@]+/,"").replace(/^(?:0\d{0,2}|\d{1,2}\s*[-_.)])[\s_\-.]*(?=\S)/,"")||re,Ce=u.map((re,xe)=>{let ve,Le,je,Be,qe=null,$e=null;if(_e[xe]==="raw"){let xt=re.d?+re.d.slice(0,4):0;ve="raw:"+xt,Le="raw",qe=xt?"cat.rawYear":"cat.rawUndated",$e=xt?{y:xt}:null,je=N(qe,$e),Be=xt?"ARCHIVE-"+xt:"ARCHIVE-UNDATED"}else{let xt=re.dir.replace(/^wiki(\/|$)/i,"");ve="wiki:"+xt,Le="wiki";let Bt=xt.split("/").filter(Boolean).pop(),Lt=Bt?oe(Bt):"";Bt?je=Lt:(qe="cat.hub",je=N(qe));let Rt=Bt?/^[\x20-\x7E]+$/.test(Lt)?Lt.toUpperCase():Lt:"HELM";Be=Rt.length>20?Rt.slice(0,19)+"\u2026":Rt}return ke.has(ve)||ke.set(ve,{key:ve,dom:Le,code:Be,label:je,lkey:qe,larg:$e,n:0}),ke.get(ve).n++,ve}),Me=[...ke.values()];Me.sort((re,xe)=>re.dom===xe.dom?xe.n-re.n:re.dom==="wiki"?-1:1);let be=[],Re=new Set,Se=(re,xe,ve)=>{if(re===xe||re<0||xe<0)return!1;let Le=re+":"+xe+":"+ve;return Re.has(Le)?!1:(Re.add(Le),be.push([re,xe,ve]),!0)};u.forEach((re,xe)=>{if(_e[xe]==="raw")return;let ve=new Set(se[xe]);$[xe].forEach(Le=>{_e[Le]==="raw"&&ve.add(Le)}),ve.forEach(Le=>{_e[Le]==="raw"&&Se(Le,xe,1)})}),$.forEach((re,xe)=>re.forEach(ve=>{Re.has(ve+":"+xe+":1")||Se(xe,ve,0)}));let ge=u.map((re,xe)=>({p:re.rel,fp:re.fp,n:re.name,k:_e[xe],f:re.rel.split("/")[0]||"",d:re.d,y:re.d?+re.d.slice(0,4):0,t:re.t,mt:re.mt,ct:re.ct,w:re.w,sz:re.sz,x:re.x,inb:X[xe],c:Ce[xe],pr:re.pr,bk:D[xe],bn:O[xe]||null})),De=[...new Set(ge.map(re=>re.y).filter(Boolean))].sort();return{meta:{vault:a||c||"DROPPED VAULT",files:ge.length,edges:be.length,wiki:ge.filter(re=>re.k!=="raw").length,raw:ge.filter(re=>re.k==="raw").length,broken:A,years:De},cats:Me,nodes:ge,edges:be}}let oh=()=>new Promise(n=>setTimeout(n,0));function ah(n,a){p("load").classList.toggle("on",!!n),a&&(p("loadmsg").textContent=a),n||(p("loadbar").firstElementChild.style.width="0%",p("loadsub").textContent="")}function pc(n,a){p("loadbar").firstElementChild.style.width=Math.round(n*100)+"%",a!==void 0&&(p("loadsub").textContent=a)}function vg(){return{sel:Qe>=0?ft(Qe):"",follow:Q.follow>=0?ft(Q.follow):"",tgt:Q.tgtD.clone(),dist:Q.distD,th:Q.thD,ph:Q.phD,roll:Q.rollD}}function g2(n){if(!n)return;Q.tgtD.copy(n.tgt),Q.distD=n.dist,Q.thD=n.th,Q.phD=n.ph,Q.rollD=n.roll,Q.tgt.copy(n.tgt),Q.dist=n.dist,Q.th=n.th,Q.ph=n.ph,Q.roll=n.roll,Q.thV=0,Q.phV=0;let a=n.sel?On(n.sel):-1;a>=0&&Bn(a,!0);let l=n.follow?On(n.follow):-1;Q.follow=l,yr()}function v2(){let n=new Map,a=new Map;try{if(Oi&&Ae){let l=Math.min(G,Oi.length,Ae.length);for(let c=0;c<l;c++){let u=Ae[c];if(!u)continue;let m=u.fp||u.p;m&&n.set(m,Oi[c])}}Ue&&Ue.forEach(l=>{!l||l.key===void 0||(l.oMA!==void 0||l.rz!==void 0)&&a.set(l.key,{oMA:l.oMA,sx:l.sx,sy:l.sy,rz:l.rz})})}catch(l){return console.warn("vault-orrery: orbital phases not carried",l),null}return n.size||a.size?{ph:n,sys:a}:null}function x2(n){if(!n||!Oi||!Ae)return;let a=Math.min(G,Oi.length,Ae.length);for(let l=0;l<a;l++){let c=Ae[l];if(!c)continue;let u=n.ph.get(c.fp||c.p);u!==void 0&&Number.isFinite(u)&&(Oi[l]=u)}Ue&&Ue.forEach(l=>{if(!l||l.key===void 0)return;let c=n.sys.get(l.key);c&&(Number.isFinite(c.oMA)&&(l.oMA=c.oMA),Number.isFinite(c.sx)&&(l.sx=c.sx),Number.isFinite(c.sy)&&(l.sy=c.sy),Number.isFinite(c.rz)&&(l.rz=c.rz))})}let sh=null;function lh(n,a){let l=G>0,c=lt.close>=0&&Q.follow===lt.close;sh=n;let u=v2();zd(),Ns(),wS(),c0(),Zm.clear(),Cs(),na.length=0,Jl=0,Ls(!1),Qe=-1,hn=-1,co="",ho=!1,Yl.clear(),wr=-1,Wa=new Set,Ss=new Set,OM(),Mm(n),Mt=null,Gm(),x2(u),Jm(),Ts(),zr(),Qd=0,a&&l?(g2(a),lt.close=c?Q.follow:-1):(_s(),lt.on&&lt.open(!0)),di(ci)}let xg=["x","sz","w","mt","ct"],yg=n=>Math.round(Math.log(1+(n|0)/90)*20);function wg(n,a){if(n===a)return!0;if(Array.isArray(n)&&Array.isArray(a)){if(n.length!==a.length)return!1;for(let l=0;l<n.length;l++)if(!wg(n[l],a[l]))return!1;return!0}return!1}function y2(n,a){if(!n||!a||n===Z||a===Z)return!1;let l=n.nodes,c=a.nodes,u=n.edges,m=a.edges;if(l.length!==c.length||u.length!==m.length||n.cats.length!==a.cats.length||n.meta.vault!==a.meta.vault||n.meta.broken!==a.meta.broken)return!1;for(let h=0;h<u.length;h++){let y=u[h],b=m[h];if(y[0]!==b[0]||y[1]!==b[1]||y[2]!==b[2])return!1}for(let h=0;h<n.cats.length;h++){let y=n.cats[h],b=a.cats[h];if(y.key!==b.key||y.n!==b.n||y.label!==b.label||y.code!==b.code)return!1}for(let h=0;h<l.length;h++){let y=l[h],b=c[h];for(let T in b)if(!(xg.indexOf(T)>=0)&&!wg(y[T],b[T]))return!1;for(let T in y)if(!(T in b))return!1;if(yg(y.w)!==yg(b.w))return!1}return Fu(l)===Fu(c)}function w2(n){for(let a=0;a<G;a++){let l=Ae[a],c=n.nodes[a];for(let u of xg)l[u]=c[u];eo[a]=+l.mt||0,eo[a]&&(Al=!0)}Ru(),Ts()}function b2(n,a){let l=n.length,c=new Map;for(let b=0;b<l;b++){let T=n[b].meta&&n[b].meta.links;if(T)for(let L in T){let A=String(L).replace(/\\/g,"/").toLowerCase();c.set(A,(c.get(A)||0)+Math.max(1,T[L]|0))}}let u=[ci,z.coreNote].filter(Boolean).map(b=>b.toLowerCase()),m=b=>u.some(T=>b===T||b.endsWith("/"+T)),h=n.map((b,T)=>{let L=String(b.path).replace(/\\/g,"/").toLowerCase();return{i:T,pin:m(L)?1:0,inb:c.get(L)||0,mt:b.meta&&+b.meta.mtime||0}});h.sort((b,T)=>T.pin-b.pin||T.inb-b.inb||T.mt-b.mt||b.i-T.i);let y=new Uint8Array(l);for(let b=0;b<a&&b<l;b++)y[h[b].i]=1;return n.filter((b,T)=>y[T])}let Vr=!1,ch=!1,dh=null,bg=0;function M2(n){if(n=!!n,n===ch)return;ch=n;let a=()=>{if(dh){if(Vr){clearTimeout(bg),bg=setTimeout(a,300);return}mc(dh.list,dh.vaultName,{quiet:!0})}};a()}async function mc(n,a,l){if(Vr)return;dh={list:n,vaultName:a};let c=!!(l&&l.quiet),u=G,m=n.filter($=>fc.test($.path)&&!Xf($.path)),h=m.filter($=>!Yf($.path)),y=m.length-h.length;if(!h.length){c||ae(N(y?"excl.all":"load.nomd"));return}let b=z.maxNodes|0,T=h.length,L=b>0&&T>b?b2(h,b):h,A=T-L.length;Vr=!0,c||(ah(!0,"READING VAULT"),pc(0,A?N("cap.hit",{n:L.length,total:T}):N("load.notes",{n:L.length})));let D=[];for(let $=0;$<L.length;$++){try{D.push({path:L[$].path,text:await L[$].file.text(),meta:L[$].meta||null})}catch(se){}$%16===0&&(c||pc($/L.length*.7,L[$].path),await oh())}c||pc(.78,N("load.graph")),await oh();let O=null;try{O=m2(D,a)}catch($){console.error($),ae(N("load.failed")),ah(!1),Vr=!1;return}if(!O.nodes.length){ae(N("load.empty")),ah(!1),Vr=!1;return}if(c&&u&&y2(sh,O)){let $=h0();w2(O),u0($),Vr=!1;return}c||pc(.9,N("load.orbit")),await oh();let X=c?vg():null,W=c&&u?h0():null;try{lh(O,X)}catch($){console.error($),ae(N("load.render")),lh(Z)}let B=W?u0(W):0;if(!W&&!u&&h_(),c||(pc(1),await oh(),ah(!1)),Vr=!1,c){G!==u&&!B&&ae(N("sync.done",{n:G}));return}ae(O.meta.vault+" \xB7 "+O.meta.files+" NOTES \xB7 "+O.meta.edges+" LINKS"),y&&setTimeout(()=>ae(N("excl.some",{n:y})),2600),A&&setTimeout(()=>ae(N("cap.hit",{n:L.length,total:T})),5200),L2()}p("b-load").onclick=()=>p("fpick").click(),p("hint-btn").onclick=()=>p("fpick").click(),p("fpick").addEventListener("change",n=>{let a=Array.from(n.target.files||[]);a.length&&mc(a.map(l=>({path:l.webkitRelativePath||l.name,file:l}))),n.target.value=""}),p("b-clear").onclick=()=>{lh(Z),ae(N("vault.empty"))};function Mg(n,a,l){return new Promise(c=>{if(!n)return c();if(n.isFile){n.file(b=>{a.push({path:l+n.name,file:b}),c()},()=>c());return}if(!n.isDirectory)return c();let u=l+n.name+"/";if(Xf(u)||Yf(u))return c();let m=n.createReader(),h=[],y=()=>m.readEntries(b=>{if(!b.length){Promise.all(h.map(T=>Mg(T,a,u))).then(()=>c());return}h.push(...b),y()},()=>c());y()})}let gc=0,_g=n=>{let a=n.dataTransfer&&n.dataTransfer.types;return a?a.indexOf?a.indexOf("Files")>=0:Array.prototype.indexOf.call(a,"Files")>=0:!1};g("dragenter",n=>{Ke||!_g(n)||(n.preventDefault(),++gc===1&&!Vr&&p("drop").classList.add("on"))}),g("dragover",n=>{Ke||!_g(n)||(n.preventDefault(),n.dataTransfer.dropEffect="copy")}),g("dragleave",n=>{Ke||!gc||--gc<=0&&(gc=0,p("drop").classList.remove("on"))}),g("drop",async n=>{if(Ke)return;n.preventDefault(),gc=0,p("drop").classList.remove("on");let a=Array.from(n.dataTransfer.items||[]).map(u=>u.webkitGetAsEntry&&u.webkitGetAsEntry()).filter(Boolean),l=[],c="";if(a.length){a.length===1&&a[0].isDirectory&&(c=a[0].name);for(let u of a)await Mg(u,l,"")}else Array.from(n.dataTransfer.files||[]).forEach(u=>l.push({path:u.name,file:u}));mc(l,c)});function _2(){ir(),Ue.forEach(n=>{n.el&&(n.el.querySelector("em").textContent=Fd(n))}),$m(),Ts(),Fe.on&&uo(!0),ht&&te.sel>=0&&(z0(),bf(te.sel)),typeof Hr!="undefined"&&Hr&&Sg()}function Sg(){Hr&&(delete p("bpick").dataset.i18n,p("bpick").textContent=N("boot.staged",{name:Hr.name||N("boot.nofold"),n:Hr.list.length}))}let hh=!1;try{hh=_.get("orrery2.intro")==="1"}catch(n){}function Eg(){G&&p("intro").classList.add("on")}let S2=[["guide.s.move",[["DRAG \xB7 WHEEL","guide.look"],["RIGHT-DRAG","guide.pan"],["SHIFT-DRAG","guide.drag"],["R","guide.reset"]]],["guide.s.find",[["/ \xB7 CTRL-K","guide.search"],["O \xB7 CTRL-CLICK","guide.note",()=>_t()],["BROKEN","guide.broken"],["ROUTE FROM HERE","guide.route"]]],["guide.s.read",[["L","guide.layer"],["X","guide.grid"],["SPACE","guide.ripple"],["SKY","guide.sky"]]],["guide.s.mode",[["M \xB7 DBL-CLICK","guide.mind"],["G","guide.gen"],["P","guide.poster"],["C","guide.card"]]],["guide.s.rest",[["QUALITY","guide.quality"],["U","guide.sound"],["H","guide.hud"],["?","guide.help"]]]];function E2(){p("guidebody").innerHTML=S2.map(([a,l])=>{let c=l.filter(u=>!u[2]||u[2]());return c.length?'<div class="gsec">'+ye(N(a))+"</div>"+c.map(u=>'<div class="grow"><u>'+ye(u[0])+"</u><b>"+ye(N(u[1]))+"</b></div>").join(""):""}).join(""),p("guidefoot").innerHTML=ye(N("guide.foot"))+"<u>"+ye(N("intro.reopen"))+"</u>";let n=p("guidefoot").querySelector("u");n&&(n.onclick=()=>{fh(),Eg()})}function uh(){E2(),p("guide").classList.add("on"),p("guidebody").scrollTop=0}function fh(){p("guide").classList.remove("on")}function A2(){return p("guide").classList.contains("on")}function vc(){if(p("intro").classList.contains("on")&&(p("intro").classList.remove("on"),!hh)){hh=!0;try{_.set("orrery2.intro","1")}catch(n){}}}function T2(){return p("intro").classList.contains("on")}function L2(){hh||x.on||setTimeout(Eg,900)}p("introgo").onclick=vc,p("introgen").onclick=()=>{vc(),Fe.on||Xa()},p("gen-x").onclick=()=>Ls(!1),p("introx").onclick=vc,p("intro").onclick=n=>{n.target===p("intro")&&vc()},p("guidex").onclick=fh,p("guide").onclick=n=>{n.target===p("guide")&&fh()},p("keyshelp").onclick=n=>{n.stopPropagation(),uh()},function(){if(!lt.on)return;let a=new w.Vector3(-.473,-.582,-.662).normalize(),l=new w.Vector3().crossVectors(a,new w.Vector3(0,1,0)).normalize(),c=new w.Vector3().crossVectors(l,a),u=.62,m=l.clone().multiplyScalar(Math.cos(u)).addScaledVector(c,Math.sin(u)),h=new w.Vector3().crossVectors(a,m).normalize(),y=.95,b=a.clone().multiplyScalar(Math.cos(y)).addScaledVector(m,Math.sin(y)).normalize(),T=new w.Vector3().crossVectors(h,b).normalize(),L=(Se,ge)=>b.clone().multiplyScalar(Math.cos(Se)*Math.cos(ge)).addScaledVector(T,Math.sin(Se)*Math.cos(ge)).addScaledVector(h,Math.sin(ge));lt.th=Math.atan2(-b.x,-b.z)+.3,lt.ph=1.02;let A=[[.62,.2,.3,[.95,.24,.42],[.36,.42,1],.95],[-.75,-.24,.34,[.16,.62,.78],[.42,.28,.95],.85],[-1.55,.16,.4,[.2,.4,1],[.9,.3,.55],.8],[1.7,-.3,.42,[.85,.3,.5],[.98,.58,.3],.7],[2.6,.34,.46,[.14,.58,.66],[.24,.34,.95],.7],[-2.45,-.4,.44,[.62,.26,.92],[.22,.52,.95],.7]],D=`
  precision highp sampler3D;
  uniform sampler3D uN3;
  float h31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn(vec3 p){ vec3 i = floor(p), f = p - i; f = f*f*(3.0-2.0*f); return texture(uN3, (i + f + 0.5) / 64.0).r; }
  const mat3 RM = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64);
  float fbm(vec3 p, int oct){
    float s = 0.0, a = 0.5, n = 0.0;
    for (int i = 0; i < oct; i++) { s += a * vn(p); n += a; p = RM * p * 2.03 + 3.7; a *= 0.52; }
    return s / n;
  }
  float ridge(vec3 p, int oct){
    float s = 0.0, a = 0.5, n = 0.0;
    for (int i = 0; i < oct; i++) { float v = 1.0 - abs(2.0 * vn(p) - 1.0); s += a * v * v; n += a; p = RM * p * 2.07 + 5.1; a *= 0.54; }
    return s / n;
  }`;function O(){let ge=new Uint8Array(262144);for(let re=0;re<ge.length;re++)ge[re]=Math.random()*256;let De=new w.DataTexture3D(ge,64,64,64);return De.format=w.RedFormat,De.type=w.UnsignedByteType,De.unpackAlignment=1,De.wrapS=De.wrapT=De.wrapR=w.RepeatWrapping,De.minFilter=De.magFilter=w.LinearFilter,De.needsUpdate=!0,De}let X=`
  precision highp float;
  uniform int uFace; uniform int uMode; uniform float uSize; uniform vec3 uN, uX, uY;
  uniform vec4 uNb[6]; uniform vec4 uCa[6]; uniform vec4 uCb[6];
  varying vec2 vUv2;
  ${D}
  vec3 dirOf(vec2 s){
    if (uFace == 0) return vec3( 1.0, -s.y, -s.x);
    if (uFace == 1) return vec3(-1.0, -s.y,  s.x);
    if (uFace == 2) return vec3( s.x,  1.0,  s.y);
    if (uFace == 3) return vec3( s.x, -1.0, -s.y);
    if (uFace == 4) return vec3( s.x, -s.y,  1.0);
    return vec3(-s.x, -s.y, -1.0);
  }
  void main(){
    vec3 d = normalize(dirOf(vUv2 * 2.0 - 1.0));
    float b = dot(d, uN), x = dot(d, uX);
    vec3 w = vec3(fbm(d*2.6+11.0,4), fbm(d*2.6+37.0,4), fbm(d*2.6+71.0,4)) - 0.5;
    vec3 q = d + w * 0.17;
    float bb = b + (fbm(d*1.9+5.0,3) - 0.5) * 0.16;
    float toCore = smoothstep(-0.5, 1.0, x);
    float wid = mix(0.070, 0.175, toCore * toCore);
    float cl = fbm(q*5.5, 7), fine = fbm(q*17.0+9.0, 6);
    float disk = exp(-bb*bb/(2.0*wid*wid));
    float halo = exp(-bb*bb/(2.0*wid*wid*7.0));
    float bulge = exp(-((1.0-x)*(1.0-x)*16.0 + b*b*26.0));
    float light = disk * (0.16 + 1.25*smoothstep(0.36, 0.72, cl)) * (0.25 + 1.5*fine*fine*1.6) * mix(0.42, 0.92, toCore)
                + halo * 0.09 * (0.5 + cl) + bulge * (0.30 + 0.62*cl) * (0.5 + fine);

    /* dust: a great rift along the band, and thin tendrils reaching out of it */
    float lane = bb + 0.012 + (fbm(d*3.4+23.0,4)-0.5)*0.11;
    float f1 = fbm(q*6.5+3.1, 7), r1 = ridge(q*4.6+13.0, 6);
    float great = exp(-pow(lane/(wid*0.50), 2.0)) * smoothstep(0.34, 0.60, f1*0.60 + r1*0.44);
    float tend  = exp(-pow(lane/(wid*1.7), 2.0)) * smoothstep(0.52, 0.86, r1) * smoothstep(0.42, 0.62, f1);
    float tau = (great*3.4 + tend*2.4) * mix(0.55, 1.0, toCore);
    vec3 T = exp(-tau * vec3(0.98, 1.06, 1.15));

    vec3 young = vec3(0.50, 0.66, 1.00), old = vec3(1.00, 0.87, 0.76);
    vec3 pop = mix(young, old, clamp(pow(max(x,0.0), 2.2)*1.15 + (cl-0.5)*0.9, 0.0, 1.0));
    vec3 c = pop * light * (0.34 + 0.30*bulge) * T;
    if (uMode == 1) { float k = clamp(light * T.g * 0.8, 0.0, 1.0); gl_FragColor = vec4(k, clamp(pow(max(x,0.0),2.0),0.0,1.0), 0.0, 1.0); return; }

    /* hydrogen in the band: rare and red, blue at the heart */
    float hn = fbm(q*9.0+61.0, 6);
    float h2 = smoothstep(0.58, 0.76, hn) * exp(-bb*bb/(2.0*wid*wid*1.4)) * (0.4 + 1.2*r1);
    c += mix(vec3(0.92,0.20,0.36), vec3(0.42,0.60,1.00), smoothstep(0.70,0.82,hn)) * h2 * 0.30 * sqrt(T);

    /* the large nebulae, off the band */
    for (int i = 0; i < 6; i++) {
      vec3 off = d - uNb[i].xyz; float rad = uNb[i].w;
      float rr = dot(off, off) / (rad*rad);
      if (rr > 5.0) continue;
      vec3 qn = d + w * 0.30;
      float s = float(i) * 17.3;
      float body = fbm(qn*(2.1/rad) + s, 7);
      float rg = ridge(qn*(1.7/rad) + s + 7.0, 7);
      float env = exp(-rr*1.25);
      float dens = smoothstep(0.36, 0.80, body + (env-0.55)*0.42) * env;
      float dark = smoothstep(0.55, 0.85, ridge(qn*(2.6/rad)+s+31.0, 6)) * env;
      vec3 cc = mix(uCa[i].rgb, uCb[i].rgb, smoothstep(0.34, 0.66, fbm(qn*(1.2/rad)+s+3.0, 5)));
      cc = mix(cc, vec3(0.92,0.94,1.0), smoothstep(0.62,0.95,rg)*env*0.35);
      c += cc * dens * (0.22 + 1.25*rg*rg) * uCa[i].w * 0.34 * (1.0 - 0.72*dark);
    }

    /* empty sky is not quite black */
    c += vec3(0.0060, 0.0085, 0.0190) * (0.5 + fbm(d*1.6+90.0, 4));

    vec2 px = floor(vUv2 * uSize);
    c = c / (1.0 + max(max(c.r,c.g),c.b) * 0.55);
    c += (h31(vec3(px, 3.0)) - 0.5) / 255.0;
    gl_FragColor = vec4(max(c, 0.0), 1.0);
  }`,W=null,B=null,$=null,se=null,P=Math.min(1024,vt.capabilities.maxCubemapSize||1024),K=null,ce=0;lt.bake=function(){W&&W.dispose(),ce=0,W=new w.WebGLCubeRenderTarget(P,{format:w.RGBAFormat,type:w.UnsignedByteType,minFilter:w.LinearFilter,magFilter:w.LinearFilter,generateMipmaps:!1,depthBuffer:!1}),B&&(B.material.uniforms.uSky.value=W.texture);let ge=new w.ShaderMaterial({uniforms:{uN3:{value:O()},uFace:{value:0},uMode:{value:1},uSize:{value:P},uN:{value:h},uX:{value:b},uY:{value:T},uNb:{value:A.map(qe=>{let $e=L(qe[0],qe[1]);return new w.Vector4($e.x,$e.y,$e.z,qe[2])})},uCa:{value:A.map(qe=>new w.Vector4(...qe[3],qe[5]))},uCb:{value:A.map(qe=>new w.Vector4(...qe[4],1))}},vertexShader:"varying vec2 vUv2; void main(){ vUv2 = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:X,depthTest:!1,depthWrite:!1}),De=new w.Scene,re=new w.Camera,xe=new w.Mesh(new w.PlaneGeometry(2,2),ge);xe.frustumCulled=!1,De.add(xe);let ve=0,Le=128,je=[],Be=new w.WebGLRenderTarget(Le,Le,{minFilter:w.NearestFilter,magFilter:w.NearestFilter,depthBuffer:!1});K=()=>{let qe=vt.getRenderTarget();if(!$){for(let $e=0;$e<6;$e++){ge.uniforms.uFace.value=$e,vt.setRenderTarget(Be),vt.render(De,re);let xt=new Uint8Array(Le*Le*4);vt.readRenderTargetPixels(Be,0,0,Le,Le,xt),je.push(xt)}vt.setRenderTarget(qe),Be.dispose(),ge.uniforms.uMode.value=0,oe(je,Le);return}ge.uniforms.uMode.value=0,ge.uniforms.uFace.value=ve,vt.setRenderTarget(W,ve),vt.render(De,re),vt.setRenderTarget(qe),++ve===6&&(K=null,ce=performance.now(),ge.uniforms.uN3.value.dispose(),ge.dispose(),xe.geometry.dispose())}};function _e(){let Se=new w.ShaderMaterial({uniforms:{uSky:{value:W.texture},uGain:{value:1}},vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform samplerCube uSky; uniform float uGain; varying vec3 vD; void main(){ gl_FragColor = vec4(textureCube(uSky, vD).rgb * uGain, 1.0); }",side:w.BackSide,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:w.AdditiveBlending});B=new w.Mesh(new w.SphereGeometry(Ga*1.08,32,16),Se),B.frustumCulled=!1,B.renderOrder=-20,yt.add(B)}let ke=[(Se,ge,De)=>De.set(1,-ge,-Se),(Se,ge,De)=>De.set(-1,-ge,Se),(Se,ge,De)=>De.set(Se,1,ge),(Se,ge,De)=>De.set(Se,-1,-ge),(Se,ge,De)=>De.set(Se,-ge,1),(Se,ge,De)=>De.set(-Se,-ge,-1)];function oe(Se,ge){let ve=new Float32Array(129e3),Le=new Float32Array(43e3*3),je=new Float32Array(43e3),Be=new Float32Array(6*ge*ge),qe=0;for(let Rt=0,Fn=0;Rt<6;Rt++)for(let kt=0;kt<ge*ge;kt++,Fn++){let Pn=(kt%ge+.5)/ge*2-1,sn=((kt/ge|0)+.5)/ge*2-1;qe+=Math.pow(Se[Rt][kt*4]/255,1.25)/Math.pow(1+Pn*Pn+sn*sn,1.5),Be[Fn]=qe}let $e=new w.Color,xt=new w.Vector3,Bt=new w.Color(1,.82,.64);for(let Rt=0;Rt<43e3;Rt++){let Fn=Math.log(1+Math.random()*2999)/Math.log(3e3),kt=0;if(Rt<34e3){let Pn=Math.random()*qe,sn=0,si=Be.length-1;for(;sn<si;){let en=sn+si>>1;Be[en]<Pn?sn=en+1:si=en}let Vi=sn/(ge*ge)|0,Hi=sn-Vi*ge*ge;ke[Vi]((Hi%ge+Math.random())/ge*2-1,((Hi/ge|0)+Math.random())/ge*2-1,xt).normalize(),Fn=.42+Fn*.52,kt=Se[Vi][Hi*4+1]/255*.7}else{let Pn=Math.random()*C,sn=2*Math.random()-1,si=Math.sqrt(1-sn*sn);xt.set(si*Math.cos(Pn),sn,si*Math.sin(Pn))}xt.multiplyScalar(Ga*.8),xt.toArray(ve,Rt*3),je[Rt]=Fn,Cu(wm(),$e),$e.lerp(Cm,.25).lerp(Bt,kt).toArray(Le,Rt*3)}let Lt=new w.BufferGeometry;Lt.setAttribute("position",new w.BufferAttribute(ve,3)),Lt.setAttribute("aColor",new w.BufferAttribute(Le,3)),Lt.setAttribute("aMag",new w.BufferAttribute(je,1)),se=Xl.clone(),$=new w.Points(Lt,se),$.frustumCulled=!1,$.renderOrder=-10,$.onBeforeRender=Rt=>{se.uniforms.uPR.value=Rt.getPixelRatio()},yt.add($)}let Ce=null;function Me(){let Se=new w.ShaderMaterial({uniforms:{uT:{value:0},uK:{value:1}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:kd+`
        uniform float uT; uniform float uK; varying vec2 vP;
        void main(){
          float r = length(vP) * 7.0; if (r < 0.97 || r > 6.95) discard;
          vec2 a = vP / max(length(vP), 1e-4);
          float s1 = fbm(vec3(a * 2.1, r * 0.22 - uT * 0.020));
          float s2 = fbm(vec3(a * 6.5 + 9.0, r * 0.55 - uT * 0.045));
          float str = 0.30 + 1.35 * smoothstep(0.30, 0.72, s1) * (0.55 + 0.9 * s2);
          float g = 0.62 * pow(r, -5.5) + 0.26 * pow(r, -2.1) * mix(1.0, str, smoothstep(1.0, 1.7, r));
          /* prominences on the limb: rare and hot */
          float h = r - 1.0;
          float fl = fbm(vec3(a * 5.2, h * 5.0 - uT * 0.05) + 3.0);
          float pr = smoothstep(0.56, 0.70, fl) * exp(-h * 9.0) * smoothstep(0.42, 0.60, fbm(vec3(a * 1.7, 5.0 + uT * 0.004)));
          g *= 1.0 - smoothstep(4.2, 6.9, r);
          vec3 c = mix(vec3(1.0, 0.66, 0.34), vec3(1.0, 0.86, 0.70), smoothstep(1.0, 3.0, r)) * g + vec3(1.0, 0.36, 0.14) * pr * 0.9;
          gl_FragColor = vec4(c * uK, 1.0);
        }`,transparent:!0,depthWrite:!1,depthTest:!0,blending:w.AdditiveBlending,fog:!1});Ce=new w.Mesh(new w.PlaneGeometry(1,1),Se),Ce.renderOrder=2,Ce.frustumCulled=!1,yt.add(Ce)}lt.frame=function(Se){for(let Be of[Ji,Qo,oi,Br,Jo])Be&&(Be.visible=!1);let ge=z.str>.001;if(ge&&K&&K(),B.visible=ge,$&&($.visible=ge),ge&&$){B.position.copy(Ie.position),$.position.copy(Ie.position);let Be=z.str/.6;B.material.uniforms.uGain.value=Math.min(1.7,Math.pow(Be,.8))*lt.sky*(ce?Math.min(1,(performance.now()-ce)/1600):0);let qe=se.uniforms;qe.uBright.value=.62+.38*Math.min(1.6,Be),qe.uLimit.value=Math.min(1.05,.8+.16*Be),qe.uGlare.value=.9,ot&&G?qe.uSunDir.value.copy(ot.position).applyMatrix4(Ie.matrixWorldInverse).normalize():qe.uSunDir.value.set(0,0,1)}let De=!!(ot&&G&&!ht&&ot.visible),re=De?Math.max(.001,ot.userData.R*ot.scale.x):1,xe=De?Ie.position.distanceTo(ot.position):1e9,ve=R(1-(xe/re-14)/40,0,1);if(lt.uNear.value=ve,Ce.visible=De,ot){let Be=ot.userData;Be.rim.visible=Be.pro.visible=Be.halo.visible=!De}De&&(Ce.position.copy(ot.position),Ce.up.copy(Ie.up),Ce.lookAt(Ie.position),Ce.scale.setScalar(re*14/Math.sqrt(Math.max(.2,1-re/xe*(re/xe)))),Ce.material.uniforms.uT.value=Se*.001,Ce.material.uniforms.uK.value=.95*Math.exp(-Math.pow((yt.fog?yt.fog.density:0)*xe*.6,2))),Yn&&(Yn.visible=!1),Dn&&(Dn.material.opacity*=.55*(1-ve)),An&&(An.material.opacity*=.3),io&&(io.material.uniforms.uAmt.value*=.25),ro&&(ro.material.uniforms.uBright.value=lt.close>=0&&Q.follow===lt.close&&Q.dist<tt[lt.close]*22?.35:1);let Le=Q.follow>=0&&Q.follow<G?Q.dist/tt[Q.follow]:999,je=R((Le-12)/60,0,1);jo&&(jo.material.uniforms.uOpacity.value=1.45*je*.8),Vl.intensity=be*(.25+.75*je),ea&&(ea.uniforms.uBright.value=R(z.briSys*4.2,0,2.2))};let be=Vl.intensity;lt.label=function(Se,ge,De){let ve=document.createElement("canvas"),Le=ve.getContext("2d"),je=(ge?"500 ":"400 ")+44+"px "+De,Be=ge&&"letterSpacing"in Le?"7px":"";return Le.font=je,Be&&(Le.letterSpacing=Be),ve.width=Math.ceil(Le.measureText(Se).width)+16*2,ve.height=76,Le.font=je,Be&&(Le.letterSpacing=Be),Le.textBaseline="middle",Le.lineJoin="round",Le.strokeStyle="rgba(2,5,12,.55)",Le.lineWidth=5,Le.strokeText(Se,16,38),Le.fillStyle=ge?"#e9eefb":"#c9d4ea",Le.fillText(Se,16,38),ve};function Re(){let Se=null,ge=new w.Vector3,De=new w.Vector3,re=new w.Vector3,xe=new w.Quaternion;for(let ve=0;ve<G;ve++){if(ve===ct||!bt[ve]||bt[ve].kind!=="wiki"||Ae[ve].inb<2)continue;let Le=le[ve*3],je=le[ve*3+1],Be=le[ve*3+2],qe=Math.hypot(Le,Be);if(qe<60)continue;let $e=ri.indexOf(ve)>=0,xt=$o&&zu[$o[ve]]>.03;for(let Bt of[1,-1])for(let Lt of[-.19,-.08,.1]){let Rt=Math.atan2(Le,Be)+Bt*.52,Fn=R(Math.PI/2+Math.atan2(-je,qe)+Lt,.3,Math.PI-.3);ge.set(-Math.sin(Fn)*Math.sin(Rt),-Math.cos(Fn),-Math.sin(Fn)*Math.cos(Rt)),De.set(hr[ve*4]-Le,hr[ve*4+1]-je,hr[ve*4+2]-Be).normalize(),Gu(ve,xe),re.set(0,1,0).applyQuaternion(xe);let kt=De.dot(ge),Pn=Math.abs(re.dot(ge)),sn=($e?1.3:0)+(xt?.7:0)+1.5*Math.exp(-Math.pow((kt-.12)/.38,2))+($e?.9*Math.exp(-Math.pow((Pn-.32)/.16,2)):0)+.9*ge.dot(b);(!Se||sn>Se.s)&&(Se={s:sn,i:ve,th:Rt,ph:Fn,lit:kt,tilt:Pn,ringed:$e,gas:xt})}}return Se}lt.open=function(Se){if(!G||!Yt)return!1;let ge=Re();if(!ge)return!1;let De=ge.i;return Qe>=0&&Bn(-1),Q.follow=lt.close=De,Q.tgtD.set(le[De*3],le[De*3+1],le[De*3+2]),Q.thD=Se?ge.th:ge.th+Math.round((Q.th-ge.th)/C)*C,Q.phD=ge.ph,Q.distD=tt[De]*6.2,Q.thV=Q.phV=0,Q.rollD=0,Se&&(Q.tgt.copy(Q.tgtD),Q.th=Q.thD-.16,Q.ph=Q.phD-.05,Q.dist=Q.distD*2.6),yr(),!0},lt.dispose=function(){W&&W.dispose();for(let Se of[B,$,Ce])Se&&(Se.geometry.dispose(),Se.material.dispose())},lt.bake(),_e(),Me()}(),Mm(Z),Gm(),Jm(),JS(),ir(),zr(),p("g-layer").textContent=gs[0].name,Bn(-1),_s();let Hr=null;p("b-folder").onclick=()=>p("fpick2").click(),p("fpick2").addEventListener("change",n=>{let l=Array.from(n.target.files||[]).filter(u=>{let m=u.webkitRelativePath||u.name;return fc.test(m)&&!Xf(m)&&!Yf(m)});if(!l.length){p("bpick").dataset.i18n="boot.nomd",p("bpick").textContent=N("boot.nomd"),p("bpick").classList.remove("ok"),Hr=null;return}let c=(l[0].webkitRelativePath||"").split("/")[0]||"";Hr={list:l.map(u=>({path:u.webkitRelativePath||u.name,file:u})),name:c},Sg(),p("bpick").classList.add("ok"),p("b-go").classList.remove("alt"),n.target.value=""}),p("b-go").onclick=()=>{if(p("boot").classList.add("gone"),setTimeout(()=>p("boot").style.display="none",950),Hr){let n=Hr;Hr=null,setTimeout(()=>mc(n.list,n.name),320)}},ag();let Ag={search:Ud,mindmap:_f,genesis:Xa,ripple:Zl,poster:Hd,card:ff,layer:ju,grid:Ku,sound:()=>ia(!Te.on),reset:qu,hud:()=>{let n=p("hud");n.style.display=n.style.display==="none"?"":"none"},open:()=>St(Qe,null),help:uh},xc={debug:()=>({running:Gn.running,host:Gn.host,raf:Gn.raf,glLost:Gn.lost,hidden:document.hidden,frames:go,nodes:G,gap:{knob:z.gap,now:Ui,sys:Zi},cam:{th:Q.thD,ph:Q.phD,dist:Q.distD,thV:Q.thV,phV:Q.phV,idle:Q.idle},selected:Qe,active:qt,halo:{glare:An&&An.visible?+An.material.opacity.toFixed(3):0,ice:Tn&&Tn.visible?+Tn.material.opacity.toFixed(3):0,built:!!Tn},mind:ht?{root:te.root,lit:te.has.size,lanes:te.rr.map(n=>+n.toFixed(1)),hopRadii:[0,1,2].map(n=>{let a=te.list.filter(c=>c.hop===n);if(!a.length)return 0;let l=tt[a[0].i];return a.every(c=>tt[c.i]===l)?+l.toFixed(3):null})}:null,radiiRestored:!!(G&&Cn&&tt.every((n,a)=>Math.abs(n-Cn[a]*(bt[a].kind==="core"?z.szSun:bt[a].kind==="moon"?z.szMn:z.szPl))<.001))}),setHosted:wt,setVisible(n){Gn.host=!!n,th()},setIgnoreFilters:s2,setLang:Xe,setMaxNodes(n){z.maxNodes=Math.max(0,n|0),ir(),de()},setLooseInFolder:M2,applySettings(n){let a=null;try{a=JSON.parse(n||"{}")}catch(c){return}if(!a||typeof a!="object")return;$t.forEach(c=>{let u=a[c.k];c.set||typeof u!="number"||!isFinite(u)||(z[c.k]=R(u,c.min/c.sc,c.max/c.sc))}),Object.assign(z,ds),I();let l=new Set;$t.forEach(c=>{if(!(!c.apply||l.has(c.apply))){l.add(c.apply);try{c.apply()}catch(u){console.error("vault-orrery: settings "+c.k,u)}}}),xm()},setFrame(n){+n>0&&(E.fit=+n,_s())},sunAt(){if(!G||!ot||!ot.visible||!ot.userData||!ot.userData.R)return null;let n=new w.Vector3().copy(ot.position).project(Ie);if(n.z>1||n.z<-1)return null;let a=ot.userData.R*ot.scale.x,l=new w.Vector3().setFromMatrixColumn(Ie.matrixWorld,0),c=new w.Vector3().copy(ot.position).addScaledVector(l,a).project(Ie);return{x:n.x,y:n.y,r:Math.abs(c.x-n.x)}},knobs(n){return(n||[]).map(a=>{let l=ki[a];return l?{k:a,label:l.label,min:l.min/l.sc,max:l.max/l.sc,step:1/l.sc,def:l.def,value:z[a]}:null}).filter(Boolean)},knobText(n,a){let l=ki[n];try{return l?l.fmt(+a):""}catch(c){return String(a)}},setLinks(n){vs=n?0:gs.length-1,yr()},syncWidgets(){jd()},load:mc,setHostHooks:ne,revealPath:bi,setActivePath:di,busy:()=>Vr,commands:()=>Object.keys(Ag),command(n){let a=Ag[n];return a?(a(),!0):!1},destroy(){if(Gn.host=!1,og(),[we.rt,we.a,we.b].forEach(n=>{if(n)try{n.dispose()}catch(a){}}),we.rt=we.a=we.b=null,we.ok=!1,lt.on&&lt.dispose(),Te.ctx){try{Te.ctx.close()}catch(n){}Te.ctx=null}try{vt.dispose()}catch(n){}}};xc.resize=()=>{zr(),Ln()},xc.root=r;let R2=xc.destroy;return xc.destroy=()=>{try{R2()}catch(n){console.error("vault-orrery: teardown",n)}v.splice(0).forEach(n=>{try{n()}catch(a){}}),r.replaceChildren()},xc}var xA=24,yA=24,su="vault-orrery";function Ml(r,e,t){let i=new DOMParser().parseFromString(lb,"text/html");for(;i.body.firstChild;)r.appendChild(i.body.firstChild);let o=cb(r,e,typeof t=="boolean"?{mini:t}:t);return o.setHosted(!0),o}function lu(r,e){for(let t of e){if((0,Sa.setIcon)(r,t),r.querySelector("svg"))return!0;r.empty()}return!1}async function cu(r,e,t,i){let o=r.vault.getAbstractFileByPath(t);if(!(o instanceof Sa.TFile)){new Sa.Notice(`Vault Orrery: ${t} is no longer in the vault.`);return}let s=r.workspace,d;if(i.newWindow)d=s.getLeaf("window");else if(i.newLeaf)d=s.getLeaf("tab");else{let f=s.getMostRecentLeaf(s.rootSplit);d=f&&f!==e?f:s.getLeaf("tab")}await d.openFile(o,{active:!0})}function du(r,e,t,i,o){r.workspace.trigger("hover-link",{event:i,source:su,hoverParent:e,targetEl:o,linktext:t})}function _l(r,e){return e.map(t=>({path:t.path,file:{text:()=>r.readText(t)},meta:wA(r.app,t)}))}function wA(r,e){let t=r.metadataCache,i=t.resolvedLinks[e.path],o=t.unresolvedLinks[e.path],s=0,d=[];if(o)for(let M in o)s+=o[M],d.length<xA&&d.push(M);let f=t.getFileCache(e),v=f?(0,Sa.getAllTags)(f):null,g={},S=f==null?void 0:f.frontmatter;if(S){let M=0;for(let _ in S){if(_==="position"||M>=yA)continue;let p=S[_];p==null||!(typeof p!="object"||Array.isArray(p)&&p.every(R=>R===null||typeof R!="object"))||(g[_]=p,M++)}}return{links:i?{...i}:{},broken:s,brokenNames:d,tags:v?v.map(M=>M.replace(/^#/,"")):[],props:g,mtime:e.stat.mtime,ctime:e.stat.ctime}}function bA(r){let e="";if(r instanceof Error)e=r.message||r.name;else if(typeof r=="string")e=r;else if(r!=null)try{e=String(r)}catch(i){e=""}e=e.replace(/\s+/g," ").trim(),e.length>300&&(e=e.slice(0,297)+"..."),e||(e="Unknown error");let t=/webgl|gl context|getcontext|graphics context/i.test(e);return{reason:e,webgl:t}}function hu(r,e){let t=bA(e);r.empty();let i=r.createDiv({cls:"vo-start-error"});i.createEl("p",{cls:"vo-start-error-title",text:"Vault Orrery could not start."}),i.createEl("p",{cls:"vo-start-error-reason",text:"Reason: "+t.reason}),t.webgl&&i.createEl("p",{text:"Your computer could not open a 3D (WebGL) view for Obsidian. Turn on Settings \u2192 Appearance \u2192 Advanced \u2192 Hardware acceleration, restart Obsidian, and try again. Updating your graphics driver can also help."}),i.createEl("p",{text:"If you report this, please include the reason above, your operating system and your Obsidian version."})}var Ea="vault-orrery-view",Aa="vault-orrery-mini",db=2500,as=class extends Bo.ItemView{constructor(t,i){super(t);this.plugin=i;this.api=null;this.io=null;this.ro=null;this.syncPending=!1;this.caption=null;this.mini=!1;this.scheduleSync=(0,Bo.debounce)(()=>{this.syncVault()},db,!1)}getViewType(){return Ea}getDisplayText(){return"Vault Orrery"}getIcon(){return"orbit"}isMini(){return this.mini}async onOpen(){let t=this.contentEl;t.empty(),t.addClass("vault-orrery-host"),this.mini?t.addClass("vault-orrery-host-mini"):this.plugin.askForStar();let i=t.createDiv({cls:"vo-root"});try{this.api=Ml(i,this.mini?this.plugin.engineStoreReadOnly():this.plugin.engineStore(),this.mini)}catch(s){console.error("Vault Orrery: engine failed to start",s),hu(t,s);return}if(this.api.setHostHooks({open:(s,d)=>{cu(this.app,this.leaf,s,d)},hover:(s,d,f)=>du(this.app,this,s,d,f),icon:lu,widgets:this.mini?void 0:this.plugin.widgetHooks()}),this.plugin.applySettingsTo(this.api),this.mini){t.createDiv({cls:"vo-mini-vignette"}),this.caption=t.createDiv({cls:"vo-mini-caption"});let s=t.createDiv({cls:"vo-mini-expand",attr:{"aria-label":"Open the full orrery"}});(0,Bo.setIcon)(s,"maximize-2"),s.addEventListener("click",()=>{this.plugin.activateView()})}this.io=new IntersectionObserver(s=>{var d;for(let f of s){let v=f.boundingClientRect;!v.width||!v.height||(d=this.api)==null||d.setVisible(f.isIntersecting)}},{threshold:0}),this.io.observe(i),this.ro=new ResizeObserver(()=>{var s,d;(s=this.api)==null||s.resize(),(d=this.api)==null||d.setVisible(i.offsetWidth>0&&i.offsetHeight>0)}),this.ro.observe(i);let o=()=>this.scheduleSync();this.registerEvent(this.app.vault.on("create",o)),this.registerEvent(this.app.vault.on("delete",o)),this.registerEvent(this.app.vault.on("rename",o)),this.registerEvent(this.app.vault.on("modify",o)),this.registerEvent(this.app.metadataCache.on("resolved",o)),this.registerEvent(this.app.workspace.on("file-open",s=>this.syncActive(s))),this.syncActive(this.app.workspace.getActiveFile()),await this.loadVault()}syncActive(t){if(!this.api)return;let i=t&&t.extension==="md"?t.path:"";this.api.setActivePath(i),this.caption&&(this.caption.setText(t&&i?t.basename:""),this.caption.toggleClass("is-empty",!i)),i&&!this.mini&&this.plugin.settings.followActiveNote&&this.api.revealPath(i)}reveal(t,i=!1,o=!1){if(!this.api)return!1;let s=this.api.revealPath(t.path,{fly:o});return!s&&!i&&new Bo.Notice(`Vault Orrery: ${t.basename} is not in the cosmos on screen \u2014 it may be excluded, or past the maximum-notes ceiling.`),s}async syncVault(){if(!(!this.api||!this.plugin.settings.liveSync)){if(this.api.busy()){if(this.syncPending)return;this.syncPending=!0,window.setTimeout(()=>{this.syncPending=!1,this.syncVault()},db);return}await this.loadVault(!0)}}async onClose(){var t,i,o;this.scheduleSync.cancel(),(t=this.io)==null||t.disconnect(),this.io=null,(i=this.ro)==null||i.disconnect(),this.ro=null,(o=this.api)==null||o.destroy(),this.api=null,this.caption=null,this.contentEl.empty(),this.plugin.releaseTexts()}onResize(){var t;(t=this.api)==null||t.resize()}getApi(){return this.api}diagnostics(){var S,M,_,p,C,R,F,E;let t=(M=(S=this.api)==null?void 0:S.root)!=null?M:this.contentEl.querySelector(".vo-root");if(!t)return"no engine mounted in this leaf";let i=x=>t.querySelector("#"+x),o=t.querySelector("#gl"),s=t.getBoundingClientRect(),d=o?getComputedStyle(o):null,f=o?o.getContext("webgl2")||o.getContext("webgl"):null,v="n/a";if(s.width&&s.height){let x=document.elementFromPoint(s.left+s.width/2,s.top+s.height/2);v=x?`${x.tagName.toLowerCase()}#${x.id||"-"}.${x.className||"-"}`:"nothing"}let g=(p=(_=i("s-fps"))==null?void 0:_.textContent)!=null?p:"?";return[`leaf box      ${Math.round(s.width)} x ${Math.round(s.height)}`,`root client   ${t.clientWidth} x ${t.clientHeight}`,`canvas buffer ${o?o.width+" x "+o.height:"NO CANVAS"}`,`canvas css    ${d?`${d.width} x ${d.height} display:${d.display} vis:${d.visibility} op:${d.opacity} z:${d.zIndex}`:"-"}`,`webgl         ${f?f.isContextLost()?"CONTEXT LOST":"ok":"no context"}`,`at leaf centre ${v}`,`nodes ${(R=(C=i("s-nodes"))==null?void 0:C.textContent)!=null?R:"?"}   fps ${g}   range ${(E=(F=i("s-dist"))==null?void 0:F.textContent)!=null?E:"?"}`,`run gate      ${this.api?JSON.stringify(this.api.debug()):"-"}`,`root classes  ${t.className}`].join(`
`)}async loadVault(t=!1){if(!this.api)return;let i=this.app.vault.getMarkdownFiles();if(!i.length){t||new Bo.Notice("Vault Orrery: no markdown files in this vault.");return}this.plugin.pruneTexts(i),await this.api.load(_l(this.plugin,i),this.app.vault.getName(),{quiet:t})}},uu=class extends as{constructor(){super(...arguments);this.mini=!0}getViewType(){return Aa}getDisplayText(){return"Vault Orrery mini"}};var cd=require("obsidian"),MA=["auto","ko","en","ja","zh"],_A=r=>typeof r=="string"&&MA.includes(r),sr={language:"auto",maxNodes:0,looseInFolder:!1,liveSync:!0,followActiveNote:!1,followExcludedFiles:!0,extraIgnoreFilters:[],miniOffered:!1,floatOn:!1,floatFrame:"medium",floatRect:null,floatZoom:1,floatTune:{},floatLinks:!0,floatOpacity:1,floatPaused:!1,floatLocked:!1,engineStore:{}},SA=["close","medium","whole"],EA=r=>typeof r=="string"&&SA.includes(r),fu=class extends cd.PluginSettingTab{constructor(t,i){super(t,i);this.plugin=i}getSettingDefinitions(){return[{name:"Language",desc:"Interface language. Your note and folder names are never translated.",aliases:["\uD55C\uAD6D\uC5B4","\u65E5\u672C\u8A9E","\u4E2D\u6587","locale","translation"],control:{type:"dropdown",key:"language",options:{auto:"Match Obsidian",ko:"\uD55C\uAD6D\uC5B4",en:"English",ja:"\u65E5\u672C\u8A9E",zh:"\u4E2D\u6587"},defaultValue:sr.language}},{name:"Maximum notes",desc:"A ceiling on how many notes are drawn at once. Large vaults run a spring simulation over every body, so this is where performance is traded for completeness. Set to 0 for no limit. When the ceiling truncates a vault, the view says so rather than showing a partial cosmos as if it were the whole one.",aliases:["performance","limit","large vault"],control:{type:"slider",key:"maxNodes",min:0,max:1e4,step:500,defaultValue:sr.maxNodes}},{name:"Unlinked notes stay in their folder",desc:`By default a note that no other note links to is filed in a yearly archive system, so folders whose notes are not linked do not appear as star systems. Turn this on to keep every note in its own folder's system. Notes listed in another note's "sources" stay its moons either way. Has no effect in a vault with raw/ and wiki/ folders, where those folders decide.`,aliases:["archive","folder","missing folders","star systems"],control:{type:"toggle",key:"looseInFolder",defaultValue:sr.looseInFolder}},{type:"group",heading:"The editor",items:[{name:"Mini orrery in the sidebar",desc:"Keep a small, quiet copy of the cosmos in the right sidebar. It drifts on its own, marks the note you are editing, and opens a note when you click its planet. It draws at a third of the full view's frame rate with the light effects off, and stops entirely while the sidebar is closed.",aliases:["sidebar","mini","ambient","background","widget"],control:{type:"toggle",key:"showMini",defaultValue:!0}},{name:"Floating orrery",desc:"Hang the cosmos over the workspace with its sky taken away, so only the suns, planets and their light are left, turning. It ignores clicks, which go through to the note underneath. Point at it to bring up a grip to move it, a corner to resize it and a button to hide it. Right-click it for its own zoom, speed, light and orbit settings; anything left untouched there follows the full view's control deck.",aliases:["float","overlay","transparent","sticker","widget","always on top"],control:{type:"toggle",key:"showFloat",defaultValue:sr.floatOn}},{name:"Floating orrery frame",desc:"How close the floating orrery's camera sits.",aliases:["float","zoom","overlay"],control:{type:"dropdown",key:"floatFrame",options:{close:"Close: the central star",medium:"Medium: its neighbours",whole:"Whole: every system"},defaultValue:sr.floatFrame}},{name:"Keep up with the vault",desc:"Re-derive the cosmos when notes are written, created, renamed or deleted while the view is open. The camera and the selection stay where they are. Turn this off on a very large vault, where each rebuild reads every note again; the Reload vault command then does it on request.",aliases:["live","refresh","update","watch"],control:{type:"toggle",key:"liveSync",defaultValue:sr.liveSync}},{name:"Follow the active note",desc:'Move the camera to whichever note you open in the editor. Left off, the note being edited is still marked in the sky \u2014 the camera simply stays where you put it, and "Reveal the active note in the orrery" flies to it on request.',aliases:["sync","active file","follow"],control:{type:"toggle",key:"followActiveNote",defaultValue:sr.followActiveNote}}]},{type:"group",heading:"Exclusions",cls:"vault-orrery-exclusions",items:[{name:"Respect excluded files",desc:"Hide the notes listed under Settings \u2192 Files & Links \u2192 Excluded files, exactly as Obsidian's own graph does. Turning this off will show notes you have hidden elsewhere.",aliases:["hidden","ignore","userIgnoreFilters"],control:{type:"toggle",key:"followExcludedFiles",defaultValue:sr.followExcludedFiles}},{name:"Additional exclusions",desc:"One pattern per line, on top of Obsidian's. A plain path is treated as a prefix (archive hides archive/ and archive.md); a pattern wrapped in slashes is a regular expression (/^\\d{4}-/).",aliases:["ignore","filter","regex"],control:{type:"textarea",key:"extraIgnoreFilters",placeholder:`archive
/^\\d{4}-/`,rows:4,defaultValue:""}}]},{type:"group",heading:"Privacy",items:[{name:"Network access",desc:"This plugin makes no network requests of any kind \u2014 no telemetry, no update check, no remote fonts or scripts. Your notes are read, laid out and drawn entirely on this machine, and nothing about them is stored outside the vault.",aliases:["telemetry","offline","analytics"]}]}]}getControlValue(t){let i=this.plugin.settings;switch(t){case"language":return i.language;case"maxNodes":return i.maxNodes;case"looseInFolder":return i.looseInFolder;case"liveSync":return i.liveSync;case"followActiveNote":return i.followActiveNote;case"followExcludedFiles":return i.followExcludedFiles;case"extraIgnoreFilters":return i.extraIgnoreFilters.join(`
`);case"showMini":return this.plugin.miniOpen();case"showFloat":return i.floatOn;case"floatFrame":return i.floatFrame;default:return}}async setControlValue(t,i){let o=this.plugin.settings;switch(t){case"language":if(!_A(i))return;o.language=i;break;case"maxNodes":{let s=Number(i);if(!Number.isFinite(s))return;o.maxNodes=s;break}case"looseInFolder":o.looseInFolder=!!i;break;case"liveSync":o.liveSync=!!i;break;case"followActiveNote":o.followActiveNote=!!i;break;case"followExcludedFiles":o.followExcludedFiles=!!i;break;case"extraIgnoreFilters":o.extraIgnoreFilters=String(i).split(`
`).map(s=>s.trim()).filter(Boolean);break;case"showMini":i?await this.plugin.openMini(!0):this.plugin.closeMini(),this.plugin.syncWidgets();return;case"showFloat":await this.plugin.setFloat(!!i);return;case"floatFrame":if(!EA(i))return;o.floatFrame=i,o.floatZoom=1,this.plugin.floatFrameChanged();break;default:return}await this.plugin.saveSettings(),this.plugin.pushSettingsToViews()}display(){var i;let{containerEl:t}=this;t.empty();for(let o of this.getSettingDefinitions())if("type"in o&&o.type==="group"){o.heading&&new cd.Setting(t).setName(o.heading).setHeading();let s=o.cls?t.createDiv({cls:o.cls}):t;for(let d of(i=o.items)!=null?i:[])this.renderFallback(s,d)}else"type"in o||this.renderFallback(t,o)}renderFallback(t,i){if("type"in i)return;let o=new cd.Setting(t).setName(i.name);typeof i.desc=="string"&&o.setDesc(i.desc);let s=i.control;if(!s)return;let d=this.getControlValue(s.key),f=v=>{this.setControlValue(s.key,v)};switch(s.type){case"dropdown":o.addDropdown(v=>v.addOptions(s.options).setValue(String(d)).onChange(f));break;case"slider":o.addSlider(v=>v.setLimits(s.min,s.max,s.step).setValue(Number(d)).onChange(f));break;case"toggle":o.addToggle(v=>v.setValue(!!d).onChange(f));break;case"textarea":o.addTextArea(v=>{s.placeholder&&v.setPlaceholder(s.placeholder),v.setValue(String(d)).onChange(f),s.rows&&(v.inputEl.rows=s.rows)});break}}};var dd=require("obsidian");var hb="vault-orrery",AA=600;function ub(r){if(typeof dd.BasesView!="function"||typeof r.registerBasesView!="function")return!1;class e extends dd.BasesView{constructor(o,s){super(o);this.hostEl=s;this.type=hb;this.api=null;this.ro=null;this.root=null;this.drawn=!1;this.retry=0}onload(){let o=this.hostEl;o.empty(),o.addClass("vault-orrery-host"),o.addClass("vault-orrery-bases");let s=o.createDiv({cls:"vo-root"});this.root=s;try{this.api=Ml(s,r.engineStore(),!1)}catch(f){console.error("Vault Orrery: engine failed to start in a Base",f),hu(o,f);return}this.api.setHostHooks({open:(f,v)=>{cu(r.app,null,f,v)},hover:(f,v,g)=>du(r.app,this,f,v,g),icon:lu}),r.applySettingsTo(this.api),this.ro=new ResizeObserver(()=>{var f,v;(f=this.api)==null||f.resize(),(v=this.api)==null||v.setVisible(s.offsetWidth>0&&s.offsetHeight>0)}),this.ro.observe(s);let d=r.app.workspace.getActiveFile();this.api.setActivePath(d&&d.extension==="md"?d.path:"")}onDataUpdated(){if(!this.api)return;if(window.clearTimeout(this.retry),this.api.busy()){this.retry=window.setTimeout(()=>this.onDataUpdated(),AA);return}let o=[];for(let d of this.data.data)d.file instanceof dd.TFile&&d.file.extension==="md"&&o.push(d.file);r.pruneTexts(r.app.vault.getMarkdownFiles());let s=this.config.name||r.app.vault.getName();this.api.load(_l(r,o),s,{quiet:this.drawn}),this.drawn=!0}onunload(){var o,s;window.clearTimeout(this.retry),(o=this.ro)==null||o.disconnect(),this.ro=null,(s=this.api)==null||s.destroy(),this.api=null,this.root=null,this.hostEl.empty(),r.releaseTexts()}}return r.registerBasesView(hb,{name:"Orrery",icon:"orbit",factory:(t,i)=>new e(t,i)})}function TA(r,e){for(let t of e)if(t){if(t.length>2&&t.startsWith("/")&&t.endsWith("/"))try{if(new RegExp(t.slice(1,-1)).test(r))return!0}catch(i){}else if(r.startsWith(t))return!0}return!1}function em(r,e,t=new Date){let i=new Date(t.getFullYear(),t.getMonth(),1),o=i.getTime(),s=r.vault.getMarkdownFiles().filter(J=>!TA(J.path,e)),d=new Set(s.map(J=>J.path)),f=r.metadataCache,v=J=>{let he=J.path.indexOf("/");return he<0?r.vault.getName():J.path.slice(0,he)},g=0,S=0,M=0,_=0,p=new Map,C=new Map,R=new Map,F=new Map;for(let J of s){J.stat.ctime>=o&&(g++,C.set(v(J),(C.get(v(J))||0)+1)),J.stat.mtime>=o&&S++,p.set(v(J),(p.get(v(J))||0)+1);let he=f.resolvedLinks[J.path];if(he)for(let Ee in he){if(!d.has(Ee))continue;let j=he[Ee];M+=j,F.set(J.path,(F.get(J.path)||0)+j),R.set(Ee,(R.get(Ee)||0)+j)}let ue=f.unresolvedLinks[J.path];if(ue)for(let Ee in ue)_+=ue[Ee]}let E=J=>{let he="",ue=0;return J.forEach((Ee,j)=>{Ee>ue&&(ue=Ee,he=j)}),ue?{name:he,n:ue}:null},x=E(p),H=E(C),Y=E(R),q=null;if(Y){let J=s.find(he=>he.path===Y.name);q={name:J?J.basename:Y.name,path:Y.name,n:Y.n}}let k=0;for(let J of s)!R.get(J.path)&&!F.get(J.path)&&k++;return{month:i,notes:s.length,born:g,touched:S,links:M,systems:p.size,biggest:x,grew:H,cited:q,rogue:k,broken:_}}var LA={title:["\uD558\uB298 \uBCF4\uACE0\uC11C \xB7 {m}","SKY REPORT \xB7 {m}","\u661F\u7A7A\u30EC\u30DD\u30FC\u30C8 \xB7 {m}","\u661F\u7A7A\u62A5\u544A \xB7 {m}"],notes:["\uD589\uC131 \xB7 \uB178\uD2B8 **{n}**","planets \xB7 notes **{n}**","\u60D1\u661F \xB7 \u30CE\u30FC\u30C8 **{n}**","\u884C\u661F \xB7 \u7B14\u8BB0 **{n}**"],born:["\uC774\uBC88 \uB2EC \uC0C8\uB85C **+{n}**","new this month **+{n}**","\u4ECA\u6708\u306E\u65B0\u898F **+{n}**","\u672C\u6708\u65B0\u589E **+{n}**"],touched:["\uC190\uB304 \uB178\uD2B8 **{n}**","touched **{n}**","\u624B\u3092\u5165\u308C\u305F\u30CE\u30FC\u30C8 **{n}**","\u6539\u52A8\u8FC7\u7684 **{n}**"],links:["\uB9C1\uD06C **{n}**","links **{n}**","\u30EA\u30F3\u30AF **{n}**","\u94FE\u63A5 **{n}**"],systems:["\uD56D\uC131\uACC4 \xB7 \uD3F4\uB354 **{n}**","star systems \xB7 folders **{n}**","\u6052\u661F\u7CFB \xB7 \u30D5\u30A9\u30EB\u30C0 **{n}**","\u661F\u7CFB \xB7 \u6587\u4EF6\u5939 **{n}**"],biggest:["\uAC00\uC7A5 \uD070 \uD56D\uC131\uACC4 **{s}** (\uB178\uD2B8 {n})","biggest system **{s}** ({n} notes)","\u6700\u5927\u306E\u6052\u661F\u7CFB **{s}** ({n} \u30CE\u30FC\u30C8)","\u6700\u5927\u7684\u661F\u7CFB **{s}**\uFF08{n} \u7BC7\uFF09"],grew:["\uC774\uBC88 \uB2EC \uAC00\uC7A5 \uC790\uB780 \uD56D\uC131\uACC4 **{s}** (+{n})","fastest-growing system **{s}** (+{n})","\u4ECA\u6708\u6700\u3082\u80B2\u3063\u305F\u6052\u661F\u7CFB **{s}** (+{n})","\u672C\u6708\u589E\u957F\u6700\u5FEB\u7684\u661F\u7CFB **{s}**\uFF08+{n}\uFF09"],cited:["\uAC00\uC7A5 \uB9CE\uC774 \uC778\uC6A9\uB41C \uB178\uD2B8 [[{p}|{s}]] (\uC778\uC6A9 {n})","most cited note [[{p}|{s}]] (cited {n})","\u6700\u3082\u5F15\u7528\u3055\u308C\u305F\u30CE\u30FC\u30C8 [[{p}|{s}]] (\u5F15\u7528 {n})","\u88AB\u5F15\u7528\u6700\u591A\u7684\u7B14\u8BB0 [[{p}|{s}]]\uFF08\u88AB\u5F15 {n}\uFF09"],rogue:["\uB5A0\uB3CC\uC774 \uD589\uC131 \xB7 \uB9C1\uD06C \uC5C6\uC74C **{n}**","rogue planets \xB7 no links **{n}**","\u306F\u3050\u308C\u60D1\u661F \xB7 \u30EA\u30F3\u30AF\u306A\u3057 **{n}**","\u6D41\u6D6A\u884C\u661F \xB7 \u65E0\u94FE\u63A5 **{n}**"],broken:["\uAE68\uC9C4 \uB9C1\uD06C **{n}**","broken links **{n}**","\u5207\u308C\u305F\u30EA\u30F3\u30AF **{n}**","\u65AD\u5F00\u7684\u94FE\u63A5 **{n}**"],quiet:["\uC774\uBC88 \uB2EC\uC5D4 \uC0C8 \uD589\uC131\uC774 \uC5C6\uC2B5\uB2C8\uB2E4","no new planets this month","\u4ECA\u6708\u306F\u65B0\u3057\u3044\u60D1\u661F\u304C\u3042\u308A\u307E\u305B\u3093","\u672C\u6708\u6CA1\u6709\u65B0\u884C\u661F"],made:["Vault Orrery \xB7 {d}","Vault Orrery \xB7 {d}","Vault Orrery \xB7 {d}","Vault Orrery \xB7 {d}"]},RA=["ko","en","ja","zh"];function ji(r,e,t={}){let i=LA[e],o=i[RA.indexOf(r)]||i[1];for(let s in t)o=o.split("{"+s+"}").join(String(t[s]));return o}var Jr=r=>r.toLocaleString("en-US");function CA(r,e){let t=e.getFullYear(),i=e.getMonth()+1;return r==="ko"?`${t}\uB144 ${i}\uC6D4`:r==="ja"||r==="zh"?`${t}\u5E74${i}\u6708`:e.toLocaleString("en-US",{month:"long",year:"numeric"})}function DA(r){let e=t=>String(t).padStart(2,"0");return`${r.getFullYear()}.${e(r.getMonth()+1)}.${e(r.getDate())}`}function tm(r,e,t=new Date){let i=f=>"> "+f.join(" \xB7 "),o=[`> [!orrery] ${ji(e,"title",{m:CA(e,r.month)})}`];o.push(i([ji(e,"notes",{n:Jr(r.notes)}),r.born?ji(e,"born",{n:Jr(r.born)}):ji(e,"quiet"),ji(e,"touched",{n:Jr(r.touched)})]));let s=[ji(e,"links",{n:Jr(r.links)}),ji(e,"systems",{n:Jr(r.systems)})];r.biggest&&s.push(ji(e,"biggest",{s:r.biggest.name,n:Jr(r.biggest.n)})),o.push(i(s));let d=[];return r.grew&&d.push(ji(e,"grew",{s:r.grew.name,n:Jr(r.grew.n)})),r.cited&&d.push(ji(e,"cited",{p:r.cited.path.replace(/\.md$/,""),s:r.cited.name,n:Jr(r.cited.n)})),d.length&&o.push(i(d)),o.push(i([ji(e,"rogue",{n:Jr(r.rogue)}),ji(e,"broken",{n:Jr(r.broken)})])),o.push("> <small>"+ji(e,"made",{d:DA(t)})+"</small>"),o.join(`
`)+`
`}var fb=require("obsidian"),nm=2,FA={en:{title:"Enjoying {name}?",body:"A star on GitHub means a lot to a solo developer. This won't show again.",star:"Star on GitHub",later:"Maybe later"},ko:{title:"{name}, \uC798 \uC4F0\uACE0 \uACC4\uC2E0\uAC00\uC694?",body:"GitHub\uC5D0\uC11C \uBCC4(Star)\uC744 \uB20C\uB7EC \uC8FC\uC2DC\uBA74 \uD63C\uC790 \uB9CC\uB4DC\uB294 \uAC1C\uBC1C\uC790\uC5D0\uAC8C \uD070 \uD798\uC774 \uB3FC\uC694. \uC774 \uC548\uB0B4\uB294 \uB2E4\uC2DC \uB728\uC9C0 \uC54A\uC544\uC694.",star:"\uBCC4 \uB204\uB974\uB7EC \uAC00\uAE30",later:"\uB2E4\uC74C\uC5D0\uC694"},zh:{title:"\u559C\u6B22 {name} \u5417\uFF1F",body:"\u5728 GitHub \u4E0A\u70B9\u4E2A\u661F\u6807\uFF08Star\uFF09\uFF0C\u5BF9\u72EC\u7ACB\u5F00\u53D1\u8005\u662F\u5F88\u5927\u7684\u9F13\u52B1\u3002\u8FD9\u6761\u63D0\u793A\u4E0D\u4F1A\u518D\u51FA\u73B0\u3002",star:"\u53BB\u70B9\u661F\u6807",later:"\u4E0B\u6B21\u518D\u8BF4"},ja:{title:"{name} \u3092\u4F7F\u3063\u3066\u3044\u305F\u3060\u3051\u3066\u3044\u307E\u3059\u304B\uFF1F",body:"GitHub \u3067\u30B9\u30BF\u30FC\uFF08Star\uFF09\u3092\u62BC\u3057\u3066\u3044\u305F\u3060\u3051\u308B\u3068\u3001\u4E00\u4EBA\u3067\u4F5C\u3063\u3066\u3044\u308B\u958B\u767A\u8005\u306E\u5927\u304D\u306A\u52B1\u307F\u306B\u306A\u308A\u307E\u3059\u3002\u3053\u306E\u6848\u5185\u306F\u3082\u3046\u8868\u793A\u3055\u308C\u307E\u305B\u3093\u3002",star:"\u30B9\u30BF\u30FC\u3092\u62BC\u3057\u306B\u884C\u304F",later:"\u307E\u305F\u4ECA\u5EA6"}};function PA(){let r=navigator.userActivation;return r?r.isActive:!0}function kA(r){let e=(r||"").toLowerCase();return e.startsWith("ko")?"ko":e.startsWith("zh")?"zh":e.startsWith("ja")?"ja":"en"}function pb(r){var e;return(e=r.round)!=null?e:r.asked?1:0}function mb(r,e,t){let i={...r||{}};return e&&i.seen!==t&&!i.starred&&pb(i)<nm&&(i.pending=!0,i.seen&&(i.from=i.seen)),i.seen=t,i}function gb(r,e){return!r||r.seen!==e.seen||!!r.pending!=!!e.pending||!!r.asked!=!!e.asked||r.round!==e.round||!!r.starred!=!!e.starred}var NA=[{k:"ORBIT",v:"STABLE"},{k:"BUILT BY",v:"1 HUMAN"},{k:"YOUR STAR",v:"PENDING",cls:"is-pending"}],im=class extends fb.Modal{constructor(t,i,o,s,d,f,v){super(t);this.name=i;this.url=o;this.lang=s;this.from=d;this.to=f;this.onStar=v}onOpen(){var _;let t=FA[this.lang];this.modalEl.addClass("vo-star-modal");let i=this.contentEl.createDiv({cls:"vo-star"}),s=i.createDiv({cls:"vo-star-vis"}).createSvg("svg",{attr:{viewBox:"0 0 120 120",width:"120",height:"120"}});s.createSvg("circle",{attr:{cx:"60",cy:"60",r:"18",class:"vo-star-halo"}}),s.createSvg("circle",{attr:{cx:"60",cy:"60",r:"10",class:"vo-star-sun"}}),s.createSvg("circle",{attr:{cx:"60",cy:"60",r:"32",class:"vo-star-ring is-dashed"}}),s.createSvg("circle",{attr:{cx:"60",cy:"60",r:"50",class:"vo-star-ring"}}),s.createSvg("g",{cls:"vo-star-orbit"}).createSvg("circle",{attr:{cx:"92",cy:"60",r:"4",class:"vo-star-planet"}}),s.createSvg("g",{cls:["vo-star-orbit","is-slow"]}).createSvg("circle",{attr:{cx:"10",cy:"60",r:"3",class:"vo-star-moon"}});let d=i.createDiv({cls:"vo-star-main"}),f=this.from&&this.to?`${this.from} \u2192 ${this.to}`:(_=this.to)!=null?_:"";d.createDiv({cls:"vo-star-hd",text:f?`ORBIT LOG \xB7 ${f}`:"ORBIT LOG"}),d.createDiv({cls:"vo-star-title",text:t.title.replace("{name}",this.name)});let v=d.createEl("dl",{cls:"vo-star-log"});for(let p of NA){let C=v.createDiv();C.createEl("dt",{text:p.k}),C.createEl("dd",{text:p.v,cls:p.cls})}d.createEl("p",{cls:"vo-star-body",text:t.body});let g=d.createDiv({cls:"vo-star-row"});g.createEl("button",{cls:"vo-star-btn",text:t.later}).addEventListener("click",()=>this.close());let M=g.createEl("button",{cls:"vo-star-btn is-cta",text:`\u2605 ${t.star}`});M.addEventListener("click",()=>{this.onStar(),window.open(this.url),this.close()}),M.focus()}onClose(){this.contentEl.empty()}};function vb(r,e){let t=e.state;if(!t||!t.pending||t.starred||pb(t)>=nm||!r.workspace.layoutReady||!PA())return;let i={...t,pending:!1,asked:!0,round:nm};e.save(i);let o=()=>{e.save({...i,starred:!0})};window.setTimeout(()=>new im(r,e.name,e.url,kA(e.language),t.from,t.seen,o).open(),900)}function xb(r,e,t){r.registerEvent(r.app.workspace.on("active-leaf-change",i=>{i&&r.app.workspace.layoutReady&&e(i)&&t()}))}var La=require("obsidian");var Ta={close:.3,medium:.6,whole:1},ss=140,rm=48,IA=12,yb=2500,wb=["spd","bri","lnk","lwd","glare","gap","sph"],pu=1.6,_b=.15,OA=r=>100*Math.log(pu/r)/Math.log(pu/_b),bb=r=>pu*Math.pow(_b/pu,r/100),Mb={ko:{title:"\uD50C\uB85C\uD305 \uC624\uB7EC\uB9AC",view:"\uBCF4\uAE30",zoom:"\uC90C",close:"\uAC00\uAE4C\uC774",medium:"\uC911\uAC04",whole:"\uC804\uCCB4",motion:"\uC6C0\uC9C1\uC784",spd:"\uACF5\uC804 \uC18D\uB3C4",pause:"\uC77C\uC2DC\uC815\uC9C0",light:"\uBE5B",bri:"\uB178\uB4DC \uBC1D\uAE30",lnk:"\uB9C1\uD06C \uBC1D\uAE30",lwd:"\uB9C1\uD06C \uB450\uAED8",glare:"\uD0DC\uC591 \uD6C4\uAD11",move:"\uB04C\uC5B4\uC11C \uC62E\uAE30\uAE30",orbits:"\uADA4\uB3C4",gap:"\uADA4\uB3C4 \uAC04\uACA9",sph:"\uADA4\uB3C4 \uAECD\uC9C8",show:"\uD45C\uC2DC",links:"\uB9C1\uD06C \uBCF4\uC774\uAE30",opacity:"\uD22C\uBA85\uB3C4",lock:"\uC704\uCE58 \uC7A0\uAE08",follow:"\uC804\uCCB4 \uBDF0 \uC124\uC815 \uB530\uB974\uAE30",reset:"\uC804\uCCB4 \uBDF0 \uAC12\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30",off:"\uD50C\uB85C\uD305 \uC624\uB7EC\uB9AC \uB044\uAE30"},en:{title:"Floating orrery",view:"View",zoom:"Zoom",close:"Close",medium:"Medium",whole:"Whole",motion:"Motion",spd:"Orbit speed",pause:"Pause",light:"Light",bri:"Node glow",lnk:"Link glow",lwd:"Link width",glare:"Sun halo",move:"Drag to move",orbits:"Orbits",gap:"Orbit gap",sph:"Orbit shell",show:"Show",links:"Links",opacity:"Opacity",lock:"Lock position",follow:"Follow the full view",reset:"Back to the full view value",off:"Turn off the floating orrery"}},mu=class{constructor(e){this.plugin=e;this.api=null;this.ro=null;this.off=[];this.sunOn=!1;this.busy=!1;this.syncPending=!1;this.visible=!1;this.panel=null;this.panelOff=[];this.panelPos=null;this.scheduleSync=(0,La.debounce)(()=>{this.syncVault()},yb,!1);this.settingsChanged=(0,La.debounce)(()=>{this.applyLook()},400,!1);this.applySoon=(0,La.debounce)(()=>{this.applyLook()},60,!1);this.saveSoon=(0,La.debounce)(()=>{this.plugin.saveSettings()},500,!1);var i;this.rect=this.fitRect((i=e.settings.floatRect)!=null?i:this.defaultRect()),this.el=document.body.createDiv({cls:"vo-float"}),this.root=this.el.createDiv({cls:"vo-root"}),this.sun=this.el.createDiv({cls:"vo-float-sun",attr:{"aria-label":"Drag to move"}}),this.place(),this.el.toggleClass("is-locked",e.settings.floatLocked),this.root.setCssStyles({opacity:String(e.settings.floatOpacity)}),this.dragWith(this.sun,(o,s,d)=>({...o,x:o.x+s,y:o.y+d}));let t=o=>this.wheelSize(o);this.sun.addEventListener("wheel",t,{passive:!1}),this.off.push(()=>this.sun.removeEventListener("wheel",t)),this.listen(window,"pointermove",o=>{if(this.busy)return;let s=this.sunBox(),d=!!s&&Math.hypot(o.clientX-this.rect.x-s.x,o.clientY-this.rect.y-s.y)<=s.r;s&&d&&this.placeSun(s),this.setSunOn(d)}),this.listen(document,"pointerleave",()=>{this.busy||this.setSunOn(!1)}),this.listen(window,"resize",()=>{this.rect=this.fitRect(this.rect),this.place()}),this.listen(window,"contextmenu",o=>{let s=this.rect;if(o.clientX<s.x||o.clientX>s.x+s.w||o.clientY<s.y||o.clientY>s.y+s.h)return;let d=o.target instanceof Element?o.target:null;d!=null&&d.closest(".modal-container, .menu, .popover, .vo-float-panel, .prompt")||(o.preventDefault(),o.stopImmediatePropagation(),this.openPanel(o.clientX,o.clientY))},!0),this.mount()}mount(){try{this.api=Ml(this.root,this.plugin.engineStoreReadOnly(),{mini:!0,float:!0,fit:this.fit()})}catch(d){console.error("Vault Orrery: the floating orrery failed to start",d),this.el.addClass("is-failed");return}this.plugin.applySettingsTo(this.api),this.applyLook(),this.ro=new ResizeObserver(()=>{var d;(d=this.api)==null||d.resize(),this.visible=this.root.offsetWidth>0&&this.root.offsetHeight>0,this.runGate(!0)}),this.ro.observe(this.root);let e=this.plugin.app,t=()=>this.scheduleSync(),i=e.vault,o=e.metadataCache;[i.on("create",t),i.on("delete",t),i.on("rename",t),i.on("modify",t)].forEach(d=>this.off.push(()=>i.offref(d)));let s=o.on("resolved",t);this.off.push(()=>o.offref(s)),this.loadVault()}async syncVault(){if(!(!this.api||!this.plugin.settings.liveSync)){if(this.api.busy()){if(this.syncPending)return;this.syncPending=!0,window.setTimeout(()=>{this.syncPending=!1,this.syncVault()},yb);return}await this.loadVault(!0)}}async loadVault(e=!1){if(!this.api)return;let t=this.plugin.app,i=t.vault.getMarkdownFiles();i.length&&(this.plugin.pruneTexts(i),await this.api.load(_l(this.plugin,i),t.vault.getName(),{quiet:e}))}applyLook(){let e=this.api;if(!e)return;let t=this.plugin.settings,i={};try{i=JSON.parse(t.engineStore["orrery2.set"]||"{}")}catch(s){i={}}let o={...i};for(let s of e.knobs([...wb])){let d=t.floatTune[s.k];o[s.k]=typeof d=="number"?d:typeof i[s.k]=="number"?i[s.k]:s.def}e.applySettings(JSON.stringify(o)),e.setLinks(t.floatLinks)}fit(){var t;let e=this.plugin.settings;return((t=Ta[e.floatFrame])!=null?t:Ta.medium)*e.floatZoom}reframe(){var e;(e=this.api)==null||e.setFrame(this.fit()),this.syncPanel()}runGate(e=!1){let t=this.api;if(t){if(!this.plugin.settings.floatPaused){t.setVisible(this.visible);return}e&&this.visible?(t.setVisible(!0),window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{var i;this.plugin.settings.floatPaused&&((i=this.api)==null||i.setVisible(!1))}))):t.setVisible(!1)}}getApi(){return this.api}defaultRect(){return{x:window.innerWidth-300-60,y:window.innerHeight-300-80,w:300,h:300}}fitRect(e){let t=window.innerWidth,i=window.innerHeight,o=Math.round(Math.min(Math.max(e.w,ss),Math.max(ss,t-16))),s=Math.round(Math.min(Math.max(e.h,ss),Math.max(ss,i-16))),d=Math.round(Math.min(Math.max(e.x,rm-o),t-rm)),f=Math.round(Math.min(Math.max(e.y,0),i-rm));return{x:d,y:f,w:o,h:s}}place(){let e=this.rect;this.el.setCssStyles({left:e.x+"px",top:e.y+"px",width:e.w+"px",height:e.h+"px"})}sunBox(){if(this.plugin.settings.floatLocked||!this.api)return null;let e=this.api.sunAt();if(!e)return null;let t=this.el.offsetWidth,i=this.el.offsetHeight;return{x:(e.x*.5+.5)*t,y:(1-(e.y*.5+.5))*i,r:Math.max(IA,e.r*t*.5)}}placeSun(e){let t=e.r*2;this.sun.setCssStyles({left:e.x-e.r+"px",top:e.y-e.r+"px",width:t+"px",height:t+"px"})}setSunOn(e){e!==this.sunOn&&(this.sunOn=e,this.el.toggleClass("is-sun",e))}wheelSize(e){if(!this.sunOn||this.busy)return;e.preventDefault(),e.stopPropagation();let t=this.rect,i=e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*400:e.deltaY,o=window.innerWidth,s=window.innerHeight,d=ss/Math.min(t.w,t.h),f=Math.min(Math.max(ss,o-16)/t.w,Math.max(ss,s-16)/t.h),v=Math.min(Math.max(Math.exp(-i*.0015),d),f);if(Math.abs(v-1)<.001)return;let g=e.clientX,S=e.clientY;this.rect=this.fitRect({x:g-(g-t.x)*v,y:S-(S-t.y)*v,w:t.w*v,h:t.h*v}),this.place(),window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{let M=this.sunBox();M&&this.placeSun(M)})),this.plugin.settings.floatRect={...this.rect},this.saveSoon()}dragWith(e,t){e.addEventListener("pointerdown",i=>{if(i.button!==0)return;i.preventDefault(),i.stopPropagation();let o={...this.rect},s=i.clientX,d=i.clientY;this.busy=!0,this.el.addClass("is-moving"),e.setPointerCapture(i.pointerId);let f=g=>{this.rect=this.fitRect(t(o,g.clientX-s,g.clientY-d)),this.place()},v=g=>{e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",v),e.removeEventListener("pointercancel",v);try{e.releasePointerCapture(g.pointerId)}catch(S){}this.busy=!1,this.el.removeClass("is-moving"),this.plugin.settings.floatRect={...this.rect},this.plugin.saveSettings()};e.addEventListener("pointermove",f),e.addEventListener("pointerup",v),e.addEventListener("pointercancel",v)})}listen(e,t,i,o=!1){e.addEventListener(t,i,o),this.off.push(()=>e.removeEventListener(t,i,o))}words(){return this.plugin.resolveLang()==="ko"?Mb.ko:Mb.en}openPanel(e,t){var S;this.closePanel();let i=document.body.createDiv({cls:"vo-float-panel"});this.panel=i,this.renderPanel();let o=window.innerWidth,s=i.offsetWidth,d=(S=this.panelPos)!=null?S:{x:e+8+s>o-8?Math.max(8,e-8-s):e+8,y:t};this.placePanel(d.x,d.y);let f=M=>{M.target instanceof Node&&i.contains(M.target)||this.closePanel()},v=M=>{M.key==="Escape"&&(M.preventDefault(),this.closePanel())},g=()=>this.closePanel();document.addEventListener("pointerdown",f,!0),document.addEventListener("keydown",v,!0),window.addEventListener("blur",g),this.panelOff.push(()=>document.removeEventListener("pointerdown",f,!0),()=>document.removeEventListener("keydown",v,!0),()=>window.removeEventListener("blur",g))}placePanel(e,t){let i=this.panel;if(!i)return;let o=window.innerWidth,s=window.innerHeight,d=Math.round(Math.max(8,Math.min(e,o-8-i.offsetWidth))),f=Math.round(Math.max(8,Math.min(t,s-8-i.offsetHeight)));i.setCssStyles({left:d+"px",top:f+"px"})}dragPanel(e){e.addEventListener("pointerdown",t=>{let i=this.panel;if(!i||t.button!==0)return;t.preventDefault();let o=i.getBoundingClientRect(),s=t.clientX-o.left,d=t.clientY-o.top;e.setPointerCapture(t.pointerId),i.addClass("is-moving");let f=g=>{this.placePanel(g.clientX-s,g.clientY-d)},v=g=>{e.removeEventListener("pointermove",f),e.removeEventListener("pointerup",v),e.removeEventListener("pointercancel",v);try{e.releasePointerCapture(g.pointerId)}catch(M){}i.removeClass("is-moving");let S=i.getBoundingClientRect();this.panelPos={x:S.left,y:S.top}};e.addEventListener("pointermove",f),e.addEventListener("pointerup",v),e.addEventListener("pointercancel",v)})}closePanel(){var e;this.panelOff.splice(0).forEach(t=>t()),(e=this.panel)==null||e.remove(),this.panel=null}syncPanel(){this.panel&&this.renderPanel()}renderPanel(){let e=this.panel,t=this.api;if(!e)return;let i=this.words(),o=this.plugin.settings;e.empty();let s=e.createDiv({cls:"vo-fp-title",attr:{"aria-label":i.move}});s.createSpan({text:i.title}),(0,La.setIcon)(s.createSpan({cls:"vo-fp-grip"}),"grip-horizontal"),this.dragPanel(s);let d=F=>e.createDiv({cls:"vo-fp-head",text:F}),f=F=>{let E=e.createDiv({cls:"vo-fp-row"}),x=E.createDiv({cls:"vo-fp-label",text:F});return{r:E,lab:x}},v=(F,E,x)=>{let{r:H}=f(F);H.addClass("is-toggle");let Y=H.createDiv({cls:"checkbox-container"+(E?" is-enabled":"")});Y.createEl("input",{type:"checkbox",attr:{tabindex:"-1"}}),H.addEventListener("click",q=>{q.preventDefault();let k=!Y.hasClass("is-enabled");Y.toggleClass("is-enabled",k),x(k)})},g=(F,E,x,H,Y,q,k,J)=>{let{r:he,lab:ue}=f(F);if(he.addClass("is-slider"),J!=null&&J.on){ue.addClass("is-own");let ye=ue.createSpan({cls:"vo-fp-reset",attr:{"aria-label":i.reset}});(0,La.setIcon)(ye,"rotate-ccw"),ye.addEventListener("click",ie=>{ie.stopPropagation(),J.reset()})}let Ee=he.createDiv({cls:"vo-fp-val",text:q(Y)}),j=he.createEl("input",{cls:"slider",type:"range"});j.min=String(E),j.max=String(x),j.step=String(H),j.value=String(Y),j.addEventListener("input",()=>{let ye=Number(j.value);Ee.setText(q(ye)),k(ye)}),j.addEventListener("change",()=>{J&&!J.on&&this.renderPanel()})};d(i.view);let S=e.createDiv({cls:"vo-fp-seg"});["close","medium","whole"].forEach(F=>{let E=S.createEl("button",{text:i[F]});o.floatFrame===F&&Math.abs(o.floatZoom-1)<.005&&E.addClass("is-on"),E.addEventListener("click",()=>{o.floatFrame=F,o.floatZoom=1,this.saveSoon(),this.reframe(),this.plugin.syncWidgets()})}),g(i.zoom,0,100,1,OA(this.fit()),F=>(Ta.medium/bb(F)).toFixed(2)+"x",F=>{var E,x;o.floatZoom=bb(F)/((E=Ta[o.floatFrame])!=null?E:Ta.medium),(x=this.api)==null||x.setFrame(this.fit()),S.querySelectorAll("button").forEach(H=>H.removeClass("is-on")),this.saveSoon()});let M=new Map(t?t.knobs([...wb]).map(F=>[F.k,F]):[]),_=F=>{let E=M.get(F);if(!E||!t)return;let x=typeof o.floatTune[F]=="number";g(i[F],E.min,E.max,E.step,E.value,H=>t.knobText(F,H),H=>{o.floatTune[F]=H,this.applySoon(),this.saveSoon()},{on:x,reset:()=>{delete o.floatTune[F],this.applyLook(),this.saveSoon(),this.renderPanel()}})};d(i.motion),_("spd"),v(i.pause,o.floatPaused,F=>{o.floatPaused=F,this.saveSoon(),this.runGate()}),d(i.light),_("bri"),_("lnk"),_("lwd"),_("glare"),d(i.orbits),_("gap"),_("sph"),d(i.show),v(i.links,o.floatLinks,F=>{var E;o.floatLinks=F,(E=this.api)==null||E.setLinks(F),this.saveSoon()}),g(i.opacity,20,100,1,Math.round(o.floatOpacity*100),F=>F+"%",F=>{o.floatOpacity=F/100,this.root.setCssStyles({opacity:String(o.floatOpacity)}),this.saveSoon()}),e.createDiv({cls:"vo-fp-sep"}),v(i.lock,o.floatLocked,F=>{o.floatLocked=F,this.el.toggleClass("is-locked",F),this.saveSoon()});let C=e.createDiv({cls:"vo-fp-foot"}).createEl("button",{text:i.follow});Object.keys(o.floatTune).length||(C.disabled=!0),C.addEventListener("click",()=>{o.floatTune={},this.applyLook(),this.saveSoon(),this.renderPanel()}),e.createDiv({cls:"vo-fp-foot"}).createEl("button",{text:i.off}).addEventListener("click",()=>{this.plugin.setFloat(!1)})}destroy(){var e,t;this.closePanel(),this.scheduleSync.cancel(),this.settingsChanged.cancel(),this.applySoon.cancel(),this.saveSoon.run(),this.off.splice(0).forEach(i=>i()),(e=this.ro)==null||e.disconnect(),this.ro=null,(t=this.api)==null||t.destroy(),this.api=null,this.el.remove()}};var BA="https://github.com/elliott-json-park/obsidian-vault-orrery",UA={skyReport:em,renderReport:tm},zA='<circle cx="50" cy="50" r="12" fill="currentColor"/><ellipse cx="50" cy="50" rx="44" ry="18" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="94" cy="50" r="8" fill="currentColor"/>',GA=[["open","Open the selected note"],["search","Search the cosmos"],["mindmap","Mind map of the selected note"],["genesis","Genesis \u2014 play the vault's formation"],["ripple","Ripple from the selected note"],["poster","Save a poster"],["card","Make a photo card (9:16 image or 15-second clip)"],["layer","Cycle the link layer"],["grid","Show or hide the reference plane"],["sound","Ambient sound"],["reset","Reset the view"],["hud","Show or hide the HUD"],["help","Show the first-flight guide"]],gu=class extends Pi.Plugin{constructor(){super(...arguments);this.settings=sr;this.basesRegistered=!1;this.floating=null;this.flushStore=(0,Pi.debounce)(()=>{this.saveSettings()},800,!1);this.texts=new Map;this.pushed=new WeakMap}async onload(){await this.loadSettings(),(0,Pi.addIcon)("orbit",zA),this.registerView(Ea,t=>new as(t,this)),xb(this,t=>t.view.getViewType()===Ea,()=>this.askForStar()),this.registerView(Aa,t=>new uu(t,this)),this.addRibbonIcon("orbit","Open Vault Orrery",()=>this.activateView()),this.addCommand({id:"open",name:"Open",callback:()=>this.activateView()}),this.addCommand({id:"open-mini",name:"Open the mini orrery in the sidebar",callback:()=>this.openMini(!0)}),this.addCommand({id:"toggle-float",name:"Show or hide the floating orrery",callback:()=>{this.setFloat(!this.settings.floatOn)}}),this.app.workspace.onLayoutReady(()=>{this.settings.floatOn&&this.showFloat()}),this.app.workspace.onLayoutReady(()=>{this.settings.miniOffered||(this.settings.miniOffered=!0,this.saveSettings(),this.openMini(!0))}),this.addCommand({id:"reload-vault",name:"Reload vault",checkCallback:t=>{let i=this.views();return i.length?(t||i.forEach(o=>void o.loadVault()),!0):!1}}),this.addCommand({id:"diagnostics",name:"Show render diagnostics",checkCallback:t=>{let i=this.views();return i.length?(t||new Pi.Notice(i[0].diagnostics(),6e4),!0):!1}}),this.addCommand({id:"reveal-active",name:"Reveal the active note in the orrery",checkCallback:t=>{let i=this.app.workspace.getActiveFile();return!i||i.extension!=="md"?!1:(t||this.revealFile(i),!0)}});for(let[t,i]of GA)this.addCommand({id:"mode-"+t,name:i,checkCallback:o=>{var d;let s=this.views();return s.length?(o||(d=s[0].getApi())==null||d.command(t),!0):!1}});this.addCommand({id:"report-insert",name:"Insert the sky report for this month",editorCallback:t=>{t.replaceSelection(this.skyReportText())}}),this.addCommand({id:"report-copy",name:"Copy the sky report for this month",callback:()=>{let t=this.skyReportText();navigator.clipboard.writeText(t).then(()=>new Pi.Notice("Vault Orrery: the sky report is on the clipboard."),()=>new Pi.Notice(t,15e3))}}),this.basesRegistered=ub(this),this.registerEvent(this.app.workspace.on("file-menu",(t,i)=>{!(i instanceof Pi.TFile)||i.extension!=="md"||t.addItem(o=>o.setTitle("Show in Vault Orrery").setIcon("orbit").onClick(()=>{this.revealFile(i)}))})),this.registerHoverLinkSource(su,{display:"Vault Orrery",defaultMod:!0}),this.addSettingTab(new fu(this.app,this)),this.registerEvent(this.app.workspace.on("layout-change",()=>{this.pushSettingsToViews(),this.syncWidgets()}))}onunload(){var t;this.flushStore.cancel(),this.saveSettings(),(t=this.floating)==null||t.destroy(),this.floating=null}views(){return this.app.workspace.getLeavesOfType(Ea).map(t=>t.view).filter(t=>t instanceof as)}allViews(){let t=this.app.workspace;return[...t.getLeavesOfType(Ea),...t.getLeavesOfType(Aa)].map(i=>i.view).filter(i=>i instanceof as)}miniOpen(){return this.app.workspace.getLeavesOfType(Aa).length>0}async openMini(t){let i=this.app.workspace,o=i.getLeavesOfType(Aa)[0];if(!o){let s=i.getRightLeaf(!1);if(!s)return;o=s,await o.setViewState({type:Aa,active:!1})}t&&await i.revealLeaf(o)}closeMini(){this.app.workspace.getLeavesOfType(Aa).forEach(t=>t.detach())}async setFloat(t){this.settings.floatOn=t,await this.saveSettings(),t?this.showFloat():this.hideFloat(),this.syncWidgets()}widgetHooks(){return{get:()=>({mini:this.miniOpen(),float:this.settings.floatOn,frame:this.settings.floatFrame}),set:(i,o)=>{i==="mini"?o?this.openMini(!0).then(()=>this.syncWidgets()):(this.closeMini(),this.syncWidgets()):i==="float"?this.setFloat(!!o):i==="frame"&&typeof o=="string"&&o in Ta&&(this.settings.floatFrame=o,this.settings.floatZoom=1,this.saveSettings(),this.floatFrameChanged(),this.syncWidgets())}}}syncWidgets(){var t;this.views().forEach(i=>{var o;return(o=i.getApi())==null?void 0:o.syncWidgets()}),(t=this.floating)==null||t.syncPanel()}showFloat(){this.floating||(this.floating=new mu(this))}hideFloat(){var t;(t=this.floating)==null||t.destroy(),this.floating=null,this.allViews().length||this.texts.clear()}floatFrameChanged(){var t;(t=this.floating)==null||t.reframe()}async readText(t){let i=this.texts.get(t.path);if(i&&i.mtime===t.stat.mtime&&i.size===t.stat.size)return i.text;let o=await this.app.vault.cachedRead(t);return this.texts.set(t.path,{mtime:t.stat.mtime,size:t.stat.size,text:o}),o}pruneTexts(t){let i=new Set(t.map(o=>o.path));for(let o of this.texts.keys())i.has(o)||this.texts.delete(o)}releaseTexts(){this.allViews().length<=1&&!this.floating&&this.texts.clear()}async revealFile(t){var s;await this.activateView();let i=this.views()[0];if(!i)return;let o=d=>{i.reveal(t,d>0,!0)||d>0&&window.setTimeout(()=>o(d-1),400)};o((s=i.getApi())!=null&&s.busy()?25:0)}skyReportText(){return tm(em(this.app,this.ignoreFilters()),this.resolveLang())}async activateView(){let t=this.app.workspace.getLeavesOfType(Ea);if(t.length){await this.app.workspace.revealLeaf(t[0]);return}let i=this.app.workspace.getLeaf("tab");await i.setViewState({type:Ea,active:!0}),await this.app.workspace.revealLeaf(i)}async loadSettings(){let t=await this.loadData();this.settings=Object.assign({},sr,t!=null?t:{}),this.settings.engineStore=Object.assign({},this.settings.engineStore),this.settings.floatFrame in Ta||(this.settings.floatFrame=sr.floatFrame);let i=this.settings.floatRect;i&&!["x","y","w","h"].every(v=>typeof i[v]=="number"&&Number.isFinite(i[v]))&&(this.settings.floatRect=null),this.settings.floatOn=!!this.settings.floatOn;let o=(v,g,S,M)=>typeof v=="number"&&Number.isFinite(v)?Math.min(S,Math.max(g,v)):M;this.settings.floatZoom=o(this.settings.floatZoom,.25,4,1),this.settings.floatOpacity=o(this.settings.floatOpacity,.2,1,1);let s=this.settings.floatTune;if(this.settings.floatTune={},s&&typeof s=="object")for(let[v,g]of Object.entries(s))typeof g=="number"&&Number.isFinite(g)&&(this.settings.floatTune[v]=g);this.settings.floatLinks=this.settings.floatLinks!==!1,this.settings.floatPaused=!!this.settings.floatPaused,this.settings.floatLocked=!!this.settings.floatLocked;let d=mb(t==null?void 0:t.starAsk,!!t,this.manifest.version),f=gb(t==null?void 0:t.starAsk,d);this.settings.starAsk=d,f&&await this.saveSettings()}async saveSettings(){await this.saveData(this.settings)}askForStar(){vb(this.app,{state:this.settings.starAsk,name:this.manifest.name,url:BA,language:this.resolveLang(),save:t=>(this.settings.starAsk=t,this.saveSettings())})}engineStoreReadOnly(){return{get:t=>{var i;return(i=this.settings.engineStore[t])!=null?i:null},set:()=>{}}}engineStore(){return{get:t=>{var i;return(i=this.settings.engineStore[t])!=null?i:null},set:(t,i)=>{var o;this.settings.engineStore[t]=String(i),this.flushStore(),t==="orrery2.set"&&((o=this.floating)==null||o.settingsChanged())}}}pushSettingsToViews(){this.allViews().forEach(t=>{let i=t.getApi();i&&this.applySettingsTo(i)})}applySettingsTo(t){let i=this.pushed.get(t),o=this.resolveLang(),s=this.ignoreFilters(),d=JSON.stringify(s);(!i||i.lang!==o)&&(this.settings.language!=="auto"||!this.engineHasLang())&&t.setLang(o),(!i||i.maxNodes!==this.settings.maxNodes)&&t.setMaxNodes(this.settings.maxNodes),(!i||i.filters!==d)&&t.setIgnoreFilters(s);let f=this.settings.looseInFolder;(!i||i.loose!==f)&&t.setLooseInFolder(f),this.pushed.set(t,{lang:o,maxNodes:this.settings.maxNodes,filters:d,loose:f})}engineHasLang(){let t=this.settings.engineStore["orrery2.lang"];return t==="ko"||t==="en"||t==="ja"||t==="zh"}resolveLang(){let i=(s=>s==="auto"?null:s)(this.settings.language);if(i)return i;let o=(Pi.moment.locale()||"en").toLowerCase();return o.startsWith("ko")?"ko":o.startsWith("ja")?"ja":o.startsWith("zh")?"zh":"en"}ignoreFilters(){var o;let t=this.settings.extraIgnoreFilters.slice();if(!this.settings.followExcludedFiles)return t;let i=null;try{let s=this.app.vault;i=(o=s.getConfig)==null?void 0:o.call(s,"userIgnoreFilters")}catch(s){console.warn("Vault Orrery: could not read userIgnoreFilters",s)}return Array.isArray(i)?[...i.filter(s=>typeof s=="string"),...t]:(i!=null&&console.warn("Vault Orrery: unexpected userIgnoreFilters shape",i),t)}};

/* nosourcemap */