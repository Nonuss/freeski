(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var lr=`attached`,es=1e3,El=1001,wf=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,ne=33776,j=33777,re=33778,ie=33779,M=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,P=2303,dt=2400,ft=2401,pt=2402,F=2500,mt=3200,ht=`srgb`,I=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=2e3;function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,L(...e))}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function cn(e,t){return(e%t+t)%t}function ln(e,t,n){return(1-n)*e+n*t}function un(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function dn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fn(e,t){if(t.constructor===Float32Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pn(e,t){if(t.constructor===Float32Array)return e;let n=dn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:z,euclideanModulo:cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ln,damp:function(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:un,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gn.copy(this).projectOnVector(e),this.sub(gn)}reflect(e){return this.sub(gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gn=new V,_n=new hn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vn=new H,yn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:yn,fromXYZ:bn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=St(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var nr=0,rr=new V,ir=class e extends tn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=El,i=El,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=sn(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x-=Math.floor(e.x);break;case El:e.x=e.x<0?0:1;break;case wf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y-=Math.floor(e.y);break;case El:e.y=e.y<0?0:1;break;case wf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ir.DEFAULT_IMAGE=null,ir.DEFAULT_MAPPING=300,ir.DEFAULT_ANISOTROPY=1;var ar=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},or=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ar(0,0,e,t),this.scissorTest=!1,this.viewport=new ar(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ir({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sr=class extends or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=El,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=El,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*A+c*re,i[12]=a*w+o*ee+s*te+c*ie,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*A+f*re,i[13]=l*w+u*ee+d*te+f*ie,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*A+g*re,i[14]=p*w+m*ee+h*te+g*ie,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*A+b*re,i[15]=_*w+v*ee+y*te+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new V,dr=new U,fr=new V(0,0,0),pr=new V(1,1,1),mr=new V,hr=new V,gr=new V,_r=new U,vr=new hn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new V,Cr=new hn,wr=new U,Tr=new V,Er=new V,ei=new V,ti=new hn,ni=new V(1,0,0),ri=new V(0,1,0),ii=new V(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new yr,r=new hn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};li.DEFAULT_UP=new V(0,1,0),li.DEFAULT_MATRIX_AUTO_UPDATE=!0,li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},di={type:`move`},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(di)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mi={h:0,s:0,l:0},hi={h:0,s:0,l:0};function gi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xn.workingColorSpace){if(e=cn(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gi(i,r,e+1/3),this.g=gi(i,r,e),this.b=gi(i,r,e-1/3)}return xn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=pi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return xn.workingToColorSpace(_i.copy(this),e),Math.round(z(_i.r*255,0,255))*65536+Math.round(z(_i.g*255,0,255))*256+Math.round(z(_i.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xn.workingColorSpace){xn.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xn.workingColorSpace){return xn.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ht){xn.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(hi);let n=ln(mi.h,hi.h,t),r=ln(mi.s,hi.s,t),i=ln(mi.l,hi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new W;W.NAMES=pi;var vi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new ar,ra=new ar,ia=new ar,aa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return!ba(t,ua,da,fa,_a)||(t=[1,0,0,0,1,0,0,0,1],!ba(t,ua,da,fa,_a))?!1:(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],ba(t,ua,da,fa,_a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new V,new V,new V,new V,new V,new V,new V,new V],ca=new V,la=new oa,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V;function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new V,Sa=new B,Ca=0,wa=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:dn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new oa,to=new V,no=new V,ro=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new U,oo=new li,so=new V,co=new oa,lo=new oa,uo=new V,fo=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,co.min),this.boundingBox.expandByPoint(uo),uo.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(co.min,lo.min),co.expandByPoint(uo),uo.addVectors(co.max,lo.max),co.expandByPoint(uo)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ho=new V,go=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix4(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyNormalMatrix(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.transformDirection(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.round(e*t)}},_o=new V,vo=new V,yo=new H,bo=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=new V,wo=new V,To=new V,Eo=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),s=-Eo.dot(To),c=Eo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wo).addScaledVector(To,d),f}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let n=Co.dot(this.direction),r=Co.dot(Co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,M=T-j*D,N=E-re*D,ae=ee-j*k,oe=O-re*k,se=A-j*ne,ce=te-re*ne,le=se*oe-ce*ae,ue=M*ce-N*se,de=ae*N-oe*M;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ie*(le*D+ue*k+de*ne);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ns=new U,rs=new t,is=new ro,as=new V,os=new V,ss=new V,cs=new V,ls=new V,us=new V,ds=new V,fs=new V,ps=class extends li{constructor(e=new fo,t=new ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){us.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ls.fromBufferAttribute(s,e),a?us.addScaledVector(ls,r):us.addScaledVector(ls.sub(t),r))}t.add(us)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),rs.copy(e.ray).recast(e.near),is.containsPoint(rs.origin)===!1&&(rs.intersectSphere(is,as)===null||rs.origin.distanceToSquared(as)>(e.far-e.near)**2)||(ns.copy(i).invert(),rs.copy(e.ray).applyMatrix4(ns),(n.boundingBox===null||rs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ms(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ms(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ms(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ms(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ms(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,os),e.getVertexPosition(c,ss),e.getVertexPosition(l,cs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fs.copy(s),fs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fs);return c<n.near||c>n.far?null:{distance:c,point:fs.clone(),object:e}}(e,t,n,r,os,ss,cs,ds);if(u){let e=new V;aa.getBarycoord(ds,os,ss,cs,e),i&&(u.uv=aa.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=aa.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=aa.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};aa.getNormal(os,ss,cs,t.normal),u.face=t,u.barycoord=e}return u}var hs=new ar,gs=new ar,_s=new ar,vs=new ar,ys=new U,bs=new V,xs=new ro,Ss=new U,Cs=new t,ws=class extends ps{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=lr,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bs),this.boundingBox.expandByPoint(bs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bs),this.boundingSphere.expandByPoint(bs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(r),e.ray.intersectsSphere(xs)!==!1&&(Ss.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Ss),this.boundingBox===null||Cs.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ar,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;gs.fromBufferAttribute(r.attributes.skinIndex,e),_s.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(hs.copy(t),t.set(0,0,0,0)):(hs.set(t.x,t.y,t.z,1),t.set(0,0,0)),hs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=_s.getComponent(e);if(r!==0){let i=gs.getComponent(e);ys.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(vs.copy(hs).applyMatrix4(ys),r)}}return t.isVector4&&(t.w=hs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ts=class extends li{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Es=class extends ir{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ec=new U,tc=new U,nc=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:tc;ec.multiplyMatrices(i,t[r]),ec.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Es(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new Ts),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},rc=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ic=new U,ac=new U,oc=[],sc=new oa,cc=new U,lc=new ps,uc=new ro,dc=class extends ps{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,cc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ic),sc.copy(e.boundingBox).applyMatrix4(ic),this.boundingBox.union(sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ic),uc.copy(e.boundingSphere).applyMatrix4(ic),this.boundingSphere.union(uc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(lc.geometry=this.geometry,lc.material=this.material,lc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(n),e.ray.intersectsSphere(uc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ic),ac.multiplyMatrices(n,ic),lc.matrixWorld=ac,lc.raycast(e,oc);for(let e=0,n=oc.length;e<n;e++){let n=oc[e];n.instanceId=i,n.object=this,t.push(n)}oc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fc=new ro,pc=new B(.5,.5),mc=new V,hc=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fc)}intersectsSprite(e){return fc.center.set(0,0,0),fc.radius=.7071067811865476+pc.distanceTo(e.center),fc.applyMatrix4(e.matrixWorld),this.intersectsSphere(fc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mc.x=r.normal.x>0?e.max.x:e.min.x,mc.y=r.normal.y>0?e.max.y:e.min.y,mc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gc=new U,_c=class e{constructor(){this.coordinateSystem=xt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hc),n[e].setFromProjectionMatrix(gc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vc=class extends So{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yc=new V,bc=new V,xc=new U,Sc=new t,Cc=new ro,wc=new V,Tc=new V,Ec=class extends li{constructor(e=new fo,t=new vc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)yc.fromBufferAttribute(t,e-1),bc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=yc.distanceTo(bc);e.setAttribute(`lineDistance`,new G(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(r),Cc.radius+=i,e.ray.intersectsSphere(Cc)===!1)return;xc.copy(r).invert(),Sc.copy(e.ray).applyMatrix4(xc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=el(this,e,Sc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=el(this,e,Sc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=el(this,e,Sc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=el(this,e,Sc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function el(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(yc.fromBufferAttribute(s,i),bc.fromBufferAttribute(s,a),n.distanceSqToSegment(yc,bc,wc,Tc)>r)return;wc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(wc);if(!(c<t.near||c>t.far))return{distance:c,point:Tc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var tl=new V,nl=new V,rl=class extends Ec{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)tl.fromBufferAttribute(t,e),nl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+tl.distanceTo(nl);e.setAttribute(`lineDistance`,new G(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},il=class extends Ec{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},al=class extends So{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ol=new U,sl=new t,cl=new ro,ll=new V,ul=class extends li{constructor(e=new fo,t=new al){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=i,e.ray.intersectsSphere(cl)===!1)return;ol.copy(r).invert(),sl.copy(e.ray).applyMatrix4(ol);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ll.fromBufferAttribute(l,n),dl(ll,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ll.fromBufferAttribute(l,a),dl(ll,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function dl(e,t,n,r,i,a,o){let s=sl.distanceSqToPoint(e);if(s<n){let n=new V;sl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fl=class extends ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ml=class extends ir{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hl=class extends ml{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gl=class extends ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_l=class e extends fo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vl=class e extends fo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},yl=class e extends fo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends yl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xl=class e extends fo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sl=class e extends fo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Cl=class e extends fo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wl=class e extends fo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Tl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(eu(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(eu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=Tl(e[n]);for(let e in r)t[e]=r[e]}return t}function eu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var nu={clone:Tl,merge:n},ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,au=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ar().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ou=class extends au{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},su=class extends So{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cu=class extends su{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},lu=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uu=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function du(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function pu(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function mu(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var hu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gu=class extends hu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_u=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vu=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yu=class extends hu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Su(n,t,g,y,r);i[p]=bu(x,o,_,b,m)}return i}};function bu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Su(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=du(t,this.TimeBufferType),this.values=du(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:du(e.times,Array),values:du(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fu(e.settings)&&(n.settings={inTangents:du(e.settings.inTangents,Array),outTangents:du(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fu(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fu(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cu.prototype.ValueTypeName=``,Cu.prototype.TimeBufferType=Float32Array,Cu.prototype.ValueBufferType=Float32Array,Cu.prototype.DefaultInterpolation=lt;var Eu=class extends Cu{constructor(e,t,n){super(e,t,n)}};Eu.prototype.ValueTypeName=`bool`,Eu.prototype.ValueBufferType=Array,Eu.prototype.DefaultInterpolation=ct,Eu.prototype.InterpolantFactoryMethodLinear=void 0,Eu.prototype.InterpolantFactoryMethodSmooth=void 0;var ed=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};ed.prototype.ValueTypeName=`color`;var td=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};td.prototype.ValueTypeName=`number`;var nd=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},rd=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nd(this.times,this.values,this.getValueSize(),e)}};rd.prototype.ValueTypeName=`quaternion`,rd.prototype.InterpolantFactoryMethodSmooth=void 0;var id=class extends Cu{constructor(e,t,n){super(e,t,n)}};id.prototype.ValueTypeName=`string`,id.prototype.ValueBufferType=Array,id.prototype.DefaultInterpolation=ct,id.prototype.InterpolantFactoryMethodLinear=void 0,id.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};ad.prototype.ValueTypeName=`vector`;var od=class{constructor(e=``,t=-1,n=[],r=F){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(sd(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Cu.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=pu(o);o=mu(o,1,c),s=mu(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new td(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sd(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return td;case`vector`:case`vector2`:case`vector3`:case`vector4`:return ad;case`color`:return ed;case`quaternion`:return rd;case`bool`:case`boolean`:return Eu;case`string`:return id}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),fu(e.settings)&&(n.settings={inTangents:du(e.settings.inTangents,Float32Array),outTangents:du(e.settings.outTangents,Float32Array)}),n}var cd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ld(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ld(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ld(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ud=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},dd=class{constructor(e){this.manager=e===void 0?ud:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fd={},pd=class extends Error{constructor(e,t){super(e),this.response=t}},md=class extends dd{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=cd.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(fd[e]!==void 0){fd[e].push({onLoad:t,onProgress:n,onError:r});return}fd[e]=[],fd[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=fd[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new pd(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{cd.add(`file:${e}`,t);let n=fd[e];delete fd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=fd[e];if(n===void 0)throw this.manager.itemError(e),t;delete fd[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hd=new WeakMap,gd=class extends dd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=hd.get(a);e===void 0&&(e=[],hd.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=St(`img`);function s(){l(),t&&t(this);let n=hd.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}hd.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),cd.remove(`image:${e}`);let n=hd.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}hd.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cd.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},_d=class extends dd{constructor(e){super(e)}load(e,t,n,r){let i=new ir,a=new gd(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},vd=class extends li{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yd=class extends vd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bd=new U,xd=new V,Sd=new V,Cd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hc,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new ar(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wd=new V,Td=new hn,Ed=new V,ef=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wd,Td,Ed),Ed.x===1&&Ed.y===1&&Ed.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wd,Td,Ed.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wd,Td,Ed),Ed.x===1&&Ed.y===1&&Ed.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wd,Td,Ed.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tf=new V,nf=new B,rf=new B,af=class extends ef{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tf.x,tf.y).multiplyScalar(-e/tf.z),tf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tf.x,tf.y).multiplyScalar(-e/tf.z)}getViewSize(e,t){return this.getViewBounds(e,nf,rf),t.subVectors(rf,nf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},of=class extends Cd{constructor(){super(new af(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=on*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sf=class extends vd{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new of}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cf=class extends Cd{constructor(){super(new af(90,1,.5,500)),this.isPointLightShadow=!0}},lf=class extends vd{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},uf=class extends ef{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},df=class extends Cd{constructor(){super(new uf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ff=class extends vd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new df}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pf=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},mf=class extends fo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hf=new WeakMap,gf=class extends dd{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cd.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{hf.has(a)===!0?(r&&r(hf.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return cd.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),hf.set(s,t),cd.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});cd.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_f=-90,vf=1,yf=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new af(_f,vf,e,t);r.layers=this.layers,this.add(r);let i=new af(_f,vf,e,t);i.layers=this.layers,this.add(i);let a=new af(_f,vf,e,t);a.layers=this.layers,this.add(a);let o=new af(_f,vf,e,t);o.layers=this.layers,this.add(o);let s=new af(_f,vf,e,t);s.layers=this.layers,this.add(s);let c=new af(_f,vf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bf=class extends af{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Sf.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Sf(){this._document.hidden===!1&&this.reset()}var Cf=RegExp(`[\\[\\]\\.:\\/]`,`g`),r=`[^\\[\\]\\.:\\/]`,Tf=`((?:WC+[\\/:])*)`.replace(`WC`,r),Ef=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,r),ep=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,r),tp=RegExp(`^`+Tf+`([^\\[\\]:\\/]+)?`+Ef+ep+`$`),np=[`material`,`materials`,`bones`,`map`],rp=class{constructor(e,t,n){let r=n||ip.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ip=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cf,``)}static parseTrackName(e){let t=tp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);np.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ip.Composite=rp,ip.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ip.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ip.prototype.GetterByBindingType=[ip.prototype._getValue_direct,ip.prototype._getValue_array,ip.prototype._getValue_arrayElement,ip.prototype._getValue_toArray],ip.prototype.SetterByBindingTypeAndVersioning=[[ip.prototype._setValue_direct,ip.prototype._setValue_direct_setNeedsUpdate,ip.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_array,ip.prototype._setValue_array_setNeedsUpdate,ip.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_arrayElement,ip.prototype._setValue_arrayElement_setNeedsUpdate,ip.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_fromArray,ip.prototype._setValue_fromArray_setNeedsUpdate,ip.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ap=class extends po{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function op(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case M:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function sp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cp(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var lp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},up={basic:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:lp.meshbasic_vert,fragmentShader:lp.meshbasic_frag},lambert:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:lp.meshlambert_vert,fragmentShader:lp.meshlambert_frag},phong:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lp.meshphong_vert,fragmentShader:lp.meshphong_frag},standard:{uniforms:n([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lp.meshphysical_vert,fragmentShader:lp.meshphysical_frag},toon:{uniforms:n([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:lp.meshtoon_vert,fragmentShader:lp.meshtoon_frag},matcap:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:lp.meshmatcap_vert,fragmentShader:lp.meshmatcap_frag},points:{uniforms:n([K.points,K.fog]),vertexShader:lp.points_vert,fragmentShader:lp.points_frag},dashed:{uniforms:n([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lp.linedashed_vert,fragmentShader:lp.linedashed_frag},depth:{uniforms:n([K.common,K.displacementmap]),vertexShader:lp.depth_vert,fragmentShader:lp.depth_frag},normal:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:lp.meshnormal_vert,fragmentShader:lp.meshnormal_frag},sprite:{uniforms:n([K.sprite,K.fog]),vertexShader:lp.sprite_vert,fragmentShader:lp.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lp.background_vert,fragmentShader:lp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:lp.backgroundCube_vert,fragmentShader:lp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lp.cube_vert,fragmentShader:lp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lp.equirect_vert,fragmentShader:lp.equirect_frag},distance:{uniforms:n([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lp.distance_vert,fragmentShader:lp.distance_frag},shadow:{uniforms:n([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:lp.shadow_vert,fragmentShader:lp.shadow_frag}};up.physical={uniforms:n([up.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:lp.meshphysical_vert,fragmentShader:lp.meshphysical_frag};var dp={r:0,b:0,g:0},fp=new U,pp=new H;pp.set(-1,0,0,0,1,0,0,0,1);function mp(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(dp,tu(e)),n.buffers.color.setClear(dp.r,dp.g,dp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ps(new _l(1,1,1),new au({name:`BackgroundCubeMaterial`,uniforms:Tl(up.backgroundCube.uniforms),vertexShader:up.backgroundCube.vertexShader,fragmentShader:up.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pp),l.material.toneMapped=xn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ps(new xl(2,2),new au({name:`BackgroundMaterial`,uniforms:Tl(up.background.uniforms),vertexShader:up.background.vertexShader,fragmentShader:up.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function hp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _p(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yp=class extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _l(5,5,5),i=new au({name:`CubemapFromEquirect`,uniforms:Tl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ps(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new yf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bp=256,xp=3,Sp=20,Cp=256,wp=16,Tp=3,Ep=new V,em=new W,tm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yf(1,10,null),this._boxMesh=new ps(new _l(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ep}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(em));let h=new yf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bp,un(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nm(e,!1,!1),n=Math.log2(e)-xp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cp}u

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
	`),this._integrationMaterial=rm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tp)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sp}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function nm(e,t,n){return new yp(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:I,depthBuffer:n})}function rm(e,t,n){return new au({name:e,uniforms:t,vertexShader:lp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function im(){return rm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function am(){return rm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function om(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new tm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new tm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function um(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function dm(e,t,n){let r=new WeakMap,i=new ar;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new cr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mm(e,t,n,r,i,a){let o=new sr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fo;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new ou({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ps(u,d),p=new uf(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new sr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new sr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ml(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hm=new ir,gm=new ml(1,1),_m=new hl(1),vm=new cr,ym=new e,bm=new fl,xm=[],Sm=[],Cm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function Em(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xm[i];if(a===void 0&&(a=new Float32Array(i),xm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function eh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function th(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nh(e,t){let n=Sm[t];n===void 0&&(n=new Int32Array(t),Sm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2fv(this.addr,t),th(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(eh(n,t))return;e.uniform3fv(this.addr,t),th(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4fv(this.addr,t),th(n,t)}}function sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;Tm.set(r),e.uniformMatrix2fv(this.addr,!1,Tm),th(n,r)}}function ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;wm.set(r),e.uniformMatrix3fv(this.addr,!1,wm),th(n,r)}}function lh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;Cm.set(r),e.uniformMatrix4fv(this.addr,!1,Cm),th(n,r)}}function uh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2iv(this.addr,t),th(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3iv(this.addr,t),th(n,t)}}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4iv(this.addr,t),th(n,t)}}function mh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2uiv(this.addr,t),th(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3uiv(this.addr,t),th(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4uiv(this.addr,t),th(n,t)}}function vh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vh(gm):hm,n.setTexture2D(t||a,i)}function bh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ym,i)}function xh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vh(_m):bm,n.setTextureCube(t||a,i)}function Sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vm,i)}function Ch(e,t){e.uniform1fv(this.addr,t)}function wh(e,t){let n=Em(t,this.size,2);e.uniform2fv(this.addr,n)}function Th(e,t){let n=Em(t,this.size,3);e.uniform3fv(this.addr,n)}function Eh(e,t){let n=Em(t,this.size,4);e.uniform4fv(this.addr,n)}function eg(e,t){let n=Em(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tg(e,t){let n=Em(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ng(e,t){let n=Em(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rg(e,t){e.uniform1iv(this.addr,t)}function ig(e,t){e.uniform2iv(this.addr,t)}function ag(e,t){e.uniform3iv(this.addr,t)}function og(e,t){e.uniform4iv(this.addr,t)}function sg(e,t){e.uniform1uiv(this.addr,t)}function cg(e,t){e.uniform2uiv(this.addr,t)}function lg(e,t){e.uniform3uiv(this.addr,t)}function ug(e,t){e.uniform4uiv(this.addr,t)}function dg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i),o;eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vh(gm):hm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ym,a[e])}function pg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i),o;eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vh(_m):bm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function mg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vm,a[e])}var hg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return rh;case 35664:return ih;case 35665:return ah;case 35666:return oh;case 35674:return sh;case 35675:return ch;case 35676:return lh;case 5124:case 35670:return uh;case 35667:case 35671:return dh;case 35668:case 35672:return fh;case 35669:case 35673:return ph;case 5125:return mh;case 36294:return hh;case 36295:return gh;case 36296:return _h;case 35678:case 36198:case 36298:case 36306:case 35682:return yh;case 35679:case 36299:case 36307:return bh;case 35680:case 36300:case 36308:case 36293:return xh;case 36289:case 36303:case 36311:case 36292:return Sh}}(t.type)}},gg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Ch;case 35664:return wh;case 35665:return Th;case 35666:return Eh;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return rg;case 35667:case 35671:return ig;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return sg;case 36294:return cg;case 36295:return lg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}(t.type)}},_g=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vg=/(\w+)(\])?(\[|\.)?/g;function yg(e,t){e.seq.push(t),e.map[t.id]=t}function bg(e,t,n){let r=e.name,i=r.length;for(vg.lastIndex=0;;){let a=vg.exec(r),o=vg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yg(n,l===void 0?new hg(s,e,t):new gg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _g(s),yg(n,e)),n=e}}}var xg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);bg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Cg=37297,wg=0,Tg=new H;function Eg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var e_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t_=new V;function n_(e){return e!==``}function r_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function o_(e){return e.replace(a_,s_)}function s_(e,t){let n=lp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o_(n)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l_(e){return e.replace(c_,u_)}function u_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d_(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var f_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p_={302:`ENVMAP_MODE_REFRACTION`},m_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n_).join(`
`)).length>0&&(g+=`
`)):(h=[d_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n_).join(`
`),g=[d_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:lp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,lp.colorspace_pars_fragment,function(e,t){let n=function(e){xn._getMatrix(Tg,xn.workingColorSpace,e);let t=`mat3( ${Tg.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xn.getLuminanceCoefficients(t_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t_.x.toFixed(4)}, ${t_.y.toFixed(4)}, ${t_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n_).join(`
`)),o=o_(o),o=r_(o,n),o=i_(o,n),s=o_(s),s=r_(s,n),s=i_(s,n),o=l_(o),s=l_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Sg(i,i.VERTEX_SHADER,v),x=Sg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Eg(i,b,`vertex`),n=Eg(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new xg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Cg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g_=0,__=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v_(e),t.set(e,n)),n}},v_=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};function y_(e,t,n,r,i,a){let o=new br,s=new __,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=up[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,M=!!x,N=M&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:M,envMapMode:M&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=up[t];n=nu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x_),r.length>1&&r.sort(t||S_),i.length>1&&i.sort(t||S_)}}}function w_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C_,e.set(t,[i])):n>=r.length?(i=new C_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var E_=0;function e1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t1(e){let t=new T_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(e1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=E_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n1(e){let t=new t1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n1(e),t.set(n,[a])):r>=i.length?(a=new n1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`,o1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],s1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],c1=new U,l1=new V,u1=new V;function d1(e,t,n){let r=new hc,a=new B,o=new B,c=new ar,l=new lu,u=new uu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new au({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:i1,fragmentShader:a1}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new fo;y.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ps(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new sr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ml(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new yp(a.x),p.map.depthTexture=new hl(a.x,h)):(p.map=new sr(a.x,a.y),p.map.depthTexture=new ml(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l1.setFromMatrixPosition(d.matrixWorld),e.position.copy(l1),u1.copy(e.position),u1.add(o1[t]),e.up.copy(s1[t]),e.lookAt(u1),e.updateMatrixWorld(),n.makeTranslation(-l1.x,-l1.y,-l1.z),c1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(c1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new sr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f1(e,t){let n=new function(){let t=!1,n=new ar,r=null,i=new ar(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),M=new ar().fromArray(re),N=new ar().fromArray(ie);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+O-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){M.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),M.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,M.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p1(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):St(`canvas`)}function w(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function j(e){ie(e.target)}function re(e){M(e.target)}function ie(e){e.removeEventListener(`dispose`,j),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function M(t){t.removeEventListener(`dispose`,re),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[es]:e.REPEAT,[El]:e.CLAMP_TO_EDGE,[wf]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,u.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=xn.getPrimaries(xn.workingColorSpace),r=i.colorSpace===``?null:xn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=w(i.image,!1,u.maxTextureSize);t=Se(i,t);let r=d.convert(i.format,i.colorSpace),f=d.convert(i.type),p=O(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,b=A(i,t);if(i.isDepthTexture)p=k(i.format===D,i.type),v&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else g?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=op(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=op(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)g?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),_.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&v){let t=Ce(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(g){if(v){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(u.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):ie(t))}b.clear(),_.clear()}}function m1(e,t){return{convert:function(n,r=``){let i,a=xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g1=`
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

}`,_1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new au({vertexShader:h1,fragmentShader:g1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ps(new xl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v1=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new _1,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new af;A.viewport=new ar;let te=new af;te.viewport=new ar;let ne=[A,te],j=new bf,re=null,ie=null;function M(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new sr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ml(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new sr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=A.near=t,j.far=te.far=A.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,A.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(A.projectionMatrix),j.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new sp;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new af,o.layers.enable(n),o.viewport=new ar,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new gl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},y1=new U,b1=new H;b1.set(-1,0,0,0,1,0,0,0,1);function x1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function S1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w1=null,T1=class{constructor(e={}){let{canvas:t=function(){let e=St(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[]},ne=null,j=null,re=[],ie=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,fe=null,pe=-1,me=null,he=new ar,ge=new ar,_e=null,ve=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new ar(0,0,be,xe),Ee=new ar(0,0,be,xe),et=!1,tt=new hc,nt=new _c,rt=!1,it=!1,at=new U,ot=new V,st=new ar,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,gt,_t,vt,yt,bt,Ct,Tt,Et,en,tn,nn,rn,an,on,sn,z,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new sm(P),ft.init(),z=new m1(P,ft),pt=new _p(P,ft,e,z),F=new f1(P,ft),pt.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),mt=new um(P),I=new b_,gt=new p1(P,ft,F,I,pt,z,mt),_t=new om(N),vt=new cp(P),cn=new hp(P,vt),yt=new cm(P,vt,mt,cn),bt=new fm(P,yt,vt,cn,mt),an=new dm(P,pt,gt),tn=new vp(I),Ct=new y_(N,_t,ft,pt,cn,tn),Tt=new x1(N,I),Et=new w_,en=new r1(ft),rn=new mp(N,_t,F,bt,S,c),nn=new d1(N,bt,pt),ln=new S1(P,mt,pt,F),on=new gp(P,ft,mt),sn=new lm(P,ft,mt),mt.programs=Ct.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=mt}C!==1009&&(M=new mm(C,t.width,t.height,o,r,i));let dn=new v1(N,P);function fn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),ae=!0}function pn(){wt(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),mt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function B(e){let t=e.target;t.removeEventListener(`dispose`,B),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial&&Ct.releaseShaderCache(e))})(e),I.remove(e)}(t)}function hn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),cn.dispose(),ln.dispose(),Ct.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,H),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:xn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=j.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(w1===null&&(w1=new Es(C1,16,16,k,_),w1.name=`DFG_LUT`,w1.minFilter=s,w1.magFilter=s,w1.wrapS=El,w1.wrapT=El,w1.generateMipmaps=!1,w1.needsUpdate=!0),w1)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&Tt.refreshFogUniforms(A,a),Tt.refreshMaterialUniforms(A,r,Se,xe,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}xg.upload(P,er(b),A,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xg.upload(P,er(b),A,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=sn).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),j=en.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),oe!==null&&oe.updateLights(j.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),j=ie.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){vn.stop()}function H(){vn.start()}let vn=new sp;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=bt.update(e),a=e.material;a.visible&&ne.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ne.push(e,i,c,n,st.z,s,t)}}else a.visible&&ne.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),rt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new sr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),rt===!0&&tn.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,B),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=Ct.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?vn.stop():vn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,H),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=M!==null&&(fe===null||n)&&M.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),j=en.get(e,ie.length),j.init(t),j.state.textureUnits=gt.getTextureUnits(),ie.push(j),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,xt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),ne=Et.get(e,re.length),ne.init(),re.push(ne),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),ne.finish(),oe!==null&&oe.updateLights(j.state.lightsArray),N.sortObjects===!0&&ne.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(ne,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&M.hasRenderPass())===!1){let n=ne.opaque,r=ne.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(ne,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),lt&&rn.render(e),bn(ne,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),pe=-1,me=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],gt.setTextureUnits(j.state.textureUnits),rt===!0&&tn.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,re.pop(),ne=re.length>0?re[re.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).floor(),ge.copy(Ee).multiplyScalar(Se).floor(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,z.convert(c),z.convert(l),a)}finally{let e=fe===null?null:I.get(fe).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=nr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,z.convert(l),z.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=fe===null?null:I.get(fe).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=z.convert(t.format),_=z.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=xn._getUnpackColorSpace()}},E1={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},e0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},t0=new uf(-1,1,1,-1,0,1),n0=new class extends fo{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},r0=class{constructor(e){this._mesh=new ps(n0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,t0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},i0=class extends e0{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof au?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nu.clone(e.uniforms),this.material=new au({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new r0(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},a0=class extends e0{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},o0=class extends e0{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},s0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new sr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new i0(E1),this.copyPass.material.blending=0,this.timer=new xf}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}a0!==void 0&&(r instanceof a0?n=!0:r instanceof o0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},c0=class extends e0{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},l0={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},u0=class e extends e0{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sr(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new sr(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new sr(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=l0;this.highPassUniforms=nu.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new au({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nu.clone(E1.uniforms),this.blendMaterial=new au({uniforms:this.copyUniforms,vertexShader:E1.vertexShader,fragmentShader:E1.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new ts,this._fsQuad=new r0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new au({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new au({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};u0.BlurDirectionX=new B(1,0),u0.BlurDirectionY=new B(0,1);var d0={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},f0=class extends e0{constructor(){super(),this.isOutputPass=!0,this.uniforms=nu.clone(d0.uniforms),this.material=new ou({name:d0.name,uniforms:this.uniforms,vertexShader:d0.vertexShader,fragmentShader:d0.fragmentShader}),this._fsQuad=new r0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function p0(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function m0(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function h0(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=m0(n,r),s=m0(n+1,r),c=m0(n,r+1),l=m0(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}var g0=(e,t=.42)=>[[0,t],[e,t]],_0=(e,t,n)=>Array.from({length:9},(r,i)=>[e*i/8,t+n*Math.sin(Math.PI*i/8)]),v0=(e,t=.45)=>[[0,t],[3,t+.05],[12,t+.17],[e,t-.03]],y0=(e,t=.4,n=.55)=>[[0,t],[e*.35,t],[e*.65,t+n],[e,t]],q=(e,t,n)=>({art:e,x:t,h:n}),b0={sonne:[-.5,.31,-.81],direkt:[[1,.89,.73],3.5],hemi:[[.5,.67,1],[.86,.86,.9],1.5],belichtung:.84,leucht:1,S:[1.131,.897],schnee:{S:[1.3,1.131,.897],unten:[.17,.2244,.3264],oben:[.1292,.2176,.408],durch:[.05,.15,.27]},dunst:[.5,.66,.9],nebel:[.7,.79,.94],dicht:26e-5,berg:{S:[1.35,1.181,.9315],A:[.2,.32,.6]},meer:[[.42,.55,.8],[1.05,.97,.88]],himmel:{tief:[.62,.76,.95],mitte:[.17,.41,.85],hoch:[.035,.14,.47],warm:[1,.86,.68,.55],sonne:[1,.84,.6,1],wolke:[1,.965,.92,.5],haufen:[[.62,.7,.84],[1.05,.98,.9],.85]}},x0={tag:b0,abend:{...b0,sonne:[-.6,.165,-.78],direkt:[[1,.66,.4],3.3],hemi:[[.5,.52,.95],[.84,.66,.7],1.35],belichtung:.9,schnee:{S:[1.42,.86,.48],unten:[.235,.19,.3],oben:[.155,.18,.4],durch:[.09,.1,.25]},dunst:[.86,.6,.6],nebel:[.93,.68,.64],dicht:29e-5,berg:{S:[1.75,.82,.45],A:[.24,.25,.5]},meer:[[.5,.4,.62],[1.25,.82,.62]],himmel:{tief:[1,.66,.5],mitte:[.44,.44,.76],hoch:[.055,.1,.36],warm:[1.25,.62,.3,.8],sonne:[1,.62,.32,1.1],wolke:[1.25,.66,.52,.8],haufen:[[.42,.34,.5],[1.35,.72,.46],.9]}},schneefall:{...b0,sonne:[-.52,.46,-.62],direkt:[[1,.97,.93],1.9],hemi:[[.7,.79,.94],[.8,.82,.86],2.1],belichtung:.9,leucht:.25,flocken:1,schnee:{S:[.74,.71,.67],unten:[.25,.295,.36],oben:[.245,.31,.42],durch:[.03,.06,.1]},dunst:[.68,.755,.85],nebel:[.75,.81,.88],dicht:.0023,berg:{S:[.42,.43,.45],A:[.42,.48,.56]},meer:[[.64,.7,.78],[.8,.84,.89]],himmel:{tief:[.72,.78,.85],mitte:[.62,.69,.78],hoch:[.5,.58,.69],warm:[.9,.9,.9,.1],sonne:[1,1,1,.03],wolke:[.8,.84,.9,.7],haufen:[[.56,.62,.71],[.8,.84,.89],.8]}},nacht:{...b0,nacht:!0,sonne:[.6,.56,.34],direkt:[[1,.95,.86],3.2],hemi:[[.2,.3,.62],[.4,.42,.55],.62],belichtung:1,leucht:0,schnee:{S:[1.12,1.05,.96],unten:[.034,.05,.1],oben:[.036,.062,.15],durch:[.012,.035,.085]},dunst:[.035,.055,.125],nebel:[.075,.095,.17],dicht:34e-5,berg:{S:[.055,.075,.14],A:[.035,.052,.12]},meer:[[.045,.06,.12],[.15,.18,.28]],himmel:{tief:[.055,.085,.19],mitte:[.018,.034,.1],hoch:[.004,.009,.034],warm:[.35,.22,.13,.22],sonne:[0,0,0,0],wolke:[.08,.1,.18,.45],haufen:[[.03,.04,.08],[.12,.14,.23],.55],sterne:1}}},S0={park:{name:`Sonnenpark`,text:`Acht Sprünge und viele Rails bei Morgensonne. Hier fängt man an.`,licht:`tag`,piste:20,linien:[0,12.6],breit:[4.6,3.4],neben:-13,tempo:[12,14.5,17,13,17.6,18.6,19,13,12,18,19.5,13,19.5],lippen:[[-46,118,11,1.7],[-78,190,14,2.2],[-40,262,12,1.9],[-88,330,15,2.6],[-52,404,16,2.2],[-38,500,13,1.8],[-70,590,15,2.4],[-44,690,13,2],[-84,770,15,2.5],[-50,860,14,2.1],[-74,960,16,2.6],[-40,1050,12,1.9],[-88,1130,15,2.4],[-52,1220,15,2.2],[-72,1310,14,2.4]],elemente:[{typ:`reihe`,s:74,lang:13,neig:6,vor:13,rails:[{art:`box`,x:0,h:g0(12,.32)},{art:`rohr`,x:-12,h:g0(11)},{art:`box`,x:12,h:_0(9,.3,.5)}]},{typ:`sprung`,vor:14,knie:172,flug:[11,8.5],hoch:[1.7,.8],kurve:[9.5,7.5],neig:28,lang:20},{typ:`sprung`,vor:3.5,knie:280,flug:[12,10],hoch:[2,.9],kurve:[10.5,8],neig:29,lang:22,neben:{art:`box`,h:g0(12,.4)}},{typ:`reihe`,s:368,lang:15,neig:5,vor:2,rails:[{art:`rohr`,x:0,h:g0(14)},{art:`box`,x:-12,h:[[0,.4],[5,.4],[9.5,.95],[14.5,.4]]},{art:`rohr`,x:12,h:_0(10,.4,.75)}]},{typ:`sprung`,vor:15,knie:482,flug:[15.5,11.5],hoch:[2.2,1],kurve:[11,8.5],neig:30,lang:27},{typ:`sprung`,vor:5,knie:598,flug:[18,13],hoch:[2.5,1.15],kurve:[11.5,9],neig:31,lang:30,neben:{art:`rohr`,h:g0(13)}},{typ:`sprung`,vor:3,knie:716,flug:[17.5,14],hoch:[2.4,1.15],kurve:[11,8.5],neig:31,lang:29},{typ:`reihe`,s:818,lang:16,neig:3.5,vor:1.5,stufe:[3,9,13],rails:[{art:`rohr`,x:0,h:[[0,.45],[3,.5],[12,.62],[16,.42]]},{art:`box`,x:-12,h:[[0,.4],[3,.45],[12,.55],[15.5,.38]]},{art:`doppel`,x:12,h:[[0,.45],[3,.5],[12,.62],[15,.42]]}]},{typ:`reihe`,s:896,lang:18,neig:5.5,vor:8,rails:[{art:`container`,x:0,h:g0(12.2,1.15)},{art:`rohr`,x:-12,h:g0(18,.45)},{art:`box`,x:12,h:[[0,.35],[6,.35],[10,.85],[14,.35]]}]},{typ:`sprung`,vor:18,knie:1030,flug:[19,14],hoch:[2.6,1.2],kurve:[11.5,9],neig:32,lang:31,neben:{art:`doppel`,h:g0(13)}},{typ:`sprung`,vor:5,knie:1152,flug:[20.5,15.5],hoch:[2.8,1.3],kurve:[12,9],neig:32,lang:32},{typ:`reihe`,s:1252,lang:15,neig:5,vor:1.5,rails:[{art:`rohr`,x:0,h:_0(13,.42,1)},{art:`rohr`,x:-12,h:[[0,.4],[5,.4],[9,.95],[15,.4]]},{art:`doppel`,x:12,h:g0(15,.42)}]},{typ:`sprung`,vor:18,knie:1402,flug:[23.5,17],hoch:[2.95,1.35],kurve:[12.5,9.5],neig:33,lang:34,neben:{art:`box`,h:g0(13,.42)}}]},gletscher:{name:`Gletscherpark`,text:`Der größte Park. Zwölf Sprünge auf drei Linien im Abendlicht, unten wartet der längste Tisch.`,licht:`abend`,piste:32,linien:[0,13.5,25.5],breit:[4.8,4,3.4],neben:-15,lifte:[[`gondel`,62],[`buegel`,47]],wald:{rechts:84,links:-104,insel:0,dichte:.45,ab:900},fels:1.25,elemente:[{typ:`reihe`,weg:38,vor:13,neig:6,lang:14,rails:[q(`box`,0,g0(13,.32)),q(`rohr`,-13,g0(12)),q(`box`,13,_0(10,.3,.55)),q(`doppel`,25.5,g0(12,.4)),q(`rohr`,-25,_0(11,.4,.6))]},{typ:`sprung`,weg:62,vor:14,flug:[12,10,7.5],hoch:[1.9,1.3,.8],kurve:[10,8.5,7],neig:28,lang:22},{typ:`sprung`,weg:42,vor:5,flug:[13.5,13,9.5],hoch:[2.15,1.5,.9],kurve:[11,9,7.5],neig:29,lang:25,neben:{art:`box`,h:g0(12,.4)}},{typ:`wellen`,weg:26,vor:4,n:4,l:15,hoch:.62,neig:7},{typ:`sprung`,weg:52,vor:12,flug:[13,12,9],hoch:[2.4,1.65,1],kurve:[11.5,9.5,8],neig:30,lang:29},{typ:`sprung`,weg:40,vor:5,flug:[17.5,16,11],hoch:[2.6,1.75,1.05],kurve:[12,10,8.5],neig:31,lang:31,neben:{art:`rohr`,h:g0(14)}},{typ:`reihe`,weg:58,vor:1.5,neig:3.5,lang:16,stufe:[3,9,13],rails:[q(`rohr`,0,v0(16)),q(`box`,-13,v0(15.5,.4)),q(`doppel`,13,v0(15)),q(`box`,25.5,v0(15.5,.4)),q(`rohr`,-25,v0(15))]},{typ:`sprung`,weg:66,vor:17,flug:[19,17,12.5],hoch:[2.7,1.8,1.1],kurve:[12,10,8.5],neig:32,lang:33},{typ:`sprung`,weg:40,vor:5,flug:[21.5,19,14],hoch:[2.8,1.85,1.1],kurve:[12,10,8.5],neig:32,lang:34,neben:{art:`doppel`,h:g0(14)}},{typ:`rinne`,weg:24,vor:6,neig:9,lang:120,hoch:3.4},{typ:`sprung`,weg:60,vor:14,flug:[18.5,16.5,12],hoch:[2.8,1.85,1.1],kurve:[12,10,8.5],neig:32,lang:34},{typ:`sprung`,weg:42,vor:6,flug:[22,19,14],hoch:[3,1.95,1.15],kurve:[12.5,10.5,9],neig:32,lang:36,neben:{art:`box`,h:g0(14,.42)}},{typ:`reihe`,weg:60,vor:1.5,neig:5,lang:18,rails:[q(`container`,0,g0(12.2,1.15)),q(`rohr`,-13,_0(14,.42,1.05)),q(`box`,13,y0(15)),q(`rohr`,25.5,g0(17,.45)),q(`doppel`,-25,y0(15))]},{typ:`sprung`,weg:74,vor:18,flug:[21.5,19,13.5],hoch:[3,1.95,1.15],kurve:[12.5,10.5,9],neig:33,lang:36},{typ:`sprung`,weg:44,vor:7,flug:[23.5,21,16],hoch:[2.95,1.95,1.2],kurve:[13,10.5,9],neig:33,lang:38},{typ:`sprung`,weg:48,vor:9,flug:[25,21.5,16],hoch:[2.95,2,1.2],kurve:[13.5,11,9.5],neig:34,lang:41},{typ:`sprung`,weg:78,vor:18,flug:[30.5,28,19.5],hoch:[3.05,2.1,1.25],kurve:[14.5,11.5,10],neig:35,lang:46}]},nacht:{name:`Nachtpark`,text:`Flutlicht, Container und über dreißig Rails und Boxen. Dazwischen sieben Sprünge.`,licht:`nacht`,piste:27,linien:[0,13],breit:[4.7,3.6],neben:-13.5,lifte:[[`sessel`,45]],wald:{rechts:58,links:-70,insel:0,dichte:1.15},elemente:[{typ:`reihe`,weg:38,vor:13,neig:6,lang:14,rails:[q(`box`,0,g0(13,.32)),q(`rohr`,-11,g0(12)),q(`box`,11,_0(10,.3,.55)),q(`doppel`,-21,g0(12)),q(`rohr`,21,g0(11,.38))]},{typ:`reihe`,weg:46,vor:9,neig:5,lang:17,rails:[q(`rohr`,0,_0(13,.42,.9)),q(`box`,-11,y0(15)),q(`doppel`,11,g0(15)),q(`box`,-21,g0(16,.35)),q(`box`,21,_0(12,.32,.6))]},{typ:`sprung`,weg:60,vor:14,flug:[11.5,8],hoch:[2,.95],kurve:[10.5,8],neig:29,lang:23,neben:{art:`rohr`,h:g0(12)}},{typ:`reihe`,weg:56,vor:1.5,neig:3.5,lang:16,stufe:[3,9,13],rails:[q(`doppel`,0,v0(16)),q(`rohr`,-11,v0(15.5)),q(`box`,11,v0(15.5,.4)),q(`box`,-21,v0(15,.4)),q(`rohr`,21,v0(15))]},{typ:`sprung`,weg:66,vor:17,flug:[18,10.5],hoch:[2.5,1.15],kurve:[11.5,9],neig:31,lang:30},{typ:`sprung`,weg:38,vor:4,flug:[19,12],hoch:[2.5,1.15],kurve:[11.5,9],neig:31,lang:30,neben:{art:`box`,h:g0(13,.42)}},{typ:`reihe`,weg:58,vor:1.5,neig:5.5,lang:19,rails:[q(`container`,0,g0(12.2,1.15)),q(`rohr`,-11,g0(18,.45)),q(`container`,12,g0(12.2,1.15)),q(`doppel`,-21,y0(16)),q(`box`,22,g0(17,.35))]},{typ:`wellen`,weg:30,vor:6,n:5,l:14,hoch:.55,neig:7},{typ:`sprung`,weg:54,vor:14,flug:[13.5,8.5],hoch:[2.6,1.2],kurve:[12,9],neig:32,lang:32,neben:{art:`doppel`,h:g0(14)}},{typ:`reihe`,weg:58,vor:1.5,neig:5,lang:18,rails:[q(`rohr`,0,y0(16,.42,.7)),q(`box`,-11,_0(14,.35,.9)),q(`rohr`,11,_0(13,.42,1.05)),q(`container`,-22,g0(12.2,1.15)),q(`doppel`,21,g0(17))]},{typ:`sprung`,weg:70,vor:18,flug:[20.5,13],hoch:[2.8,1.3],kurve:[12,9],neig:32,lang:33},{typ:`sprung`,weg:42,vor:5.5,flug:[22,15],hoch:[2.9,1.35],kurve:[12.5,9.5],neig:32,lang:35,neben:{art:`rohr`,h:g0(14)}},{typ:`reihe`,weg:58,vor:1.5,neig:3.5,lang:16,stufe:[3,9,13],rails:[q(`box`,0,v0(16,.4)),q(`doppel`,-11,v0(15.5)),q(`rohr`,11,v0(15.5)),q(`rohr`,-21,v0(15)),q(`doppel`,21,v0(15))]},{typ:`sprung`,weg:76,vor:19,flug:[23,14.5],hoch:[2.9,1.35],kurve:[13,10],neig:33,lang:38}]},wald:{name:`Tannenwald`,text:`Schneefall und tiefer Pulver. Baumstämme, Wellen und Mulden mitten durch den Wald, dazu neun Sprünge.`,licht:`schneefall`,piste:18,linien:[0,11.5],breit:[4.6,3.4],neben:-12.5,pulver:!0,lifte:[[`buegel`,27.5]],wald:{rechts:24,links:-24,insel:0,dichte:2.2},fels:.8,elemente:[{typ:`reihe`,weg:38,vor:13,neig:6,lang:14,rails:[q(`stamm`,0,g0(13,.36)),q(`stamm`,-11,g0(11,.4)),q(`box`,11,_0(9,.3,.5))]},{typ:`wellen`,weg:28,vor:8,n:4,l:14,hoch:.55,neig:8},{typ:`sprung`,weg:46,vor:11,flug:[10,6],hoch:[2,.95],kurve:[10.5,8],neig:29,lang:23},{typ:`rinne`,weg:22,vor:6,neig:9,lang:105,hoch:3.1},{typ:`sprung`,weg:54,vor:12,flug:[14.5,10],hoch:[2.4,1.1],kurve:[11.5,9],neig:31,lang:29,neben:{art:`stamm`,h:g0(13,.42)}},{typ:`sprung`,weg:40,vor:5,flug:[18.5,11.5],hoch:[2.55,1.15],kurve:[11.5,9],neig:31,lang:31},{typ:`reihe`,weg:56,vor:1.5,neig:4,lang:17,rails:[q(`stamm`,0,_0(14,.4,.8)),q(`stamm`,-11,y0(15)),q(`rohr`,11,g0(15))]},{typ:`sprung`,weg:66,vor:17,flug:[18.5,13],hoch:[2.65,1.2],kurve:[12,9],neig:32,lang:32},{typ:`wellen`,weg:26,vor:5,n:5,l:16,hoch:.7,neig:8},{typ:`sprung`,weg:50,vor:12,flug:[13.5,9.5],hoch:[2.7,1.25],kurve:[12,9],neig:32,lang:33,neben:{art:`stamm`,h:g0(14,.42)}},{typ:`rinne`,weg:22,vor:5,neig:9.5,lang:130,hoch:3.5},{typ:`sprung`,weg:56,vor:13,flug:[17,12.5],hoch:[2.8,1.3],kurve:[12,9],neig:32,lang:34},{typ:`sprung`,weg:42,vor:5.5,flug:[21,14],hoch:[2.9,1.3],kurve:[12.5,9.5],neig:32,lang:35},{typ:`reihe`,weg:58,vor:1.5,neig:3.5,lang:16,stufe:[3,9,13],rails:[q(`stamm`,0,v0(16)),q(`box`,-11,v0(15.5,.4)),q(`stamm`,11,v0(15.5))]},{typ:`sprung`,weg:68,vor:18,flug:[21.5,14],hoch:[2.95,1.35],kurve:[12.5,9.5],neig:33,lang:36},{typ:`sprung`,weg:46,vor:8,flug:[24,16],hoch:[2.9,1.4],kurve:[13,10],neig:33,lang:39}]}},C0=[`park`,`gletscher`,`nacht`,`wald`],w0=globalThis.FREESKI_KARTE||function(){try{let e=new URLSearchParams(location.search).get(`karte`)||localStorage.getItem(`freeski26.karte`);if(S0[e])return e}catch{}let e={}.KARTE;return S0[e]?e:`park`}(),T0=S0[w0],E0=x0[T0.licht],ev=Math.PI/180,tv=(e,t,n)=>Math.min(n,Math.max(t,e)),nv=[];{let e=36;for(let t of T0.elemente){let n={...t};nv.push(n),n.typ===`sprung`?(n.knie??=Math.round(e+n.weg+n.kurve[0]+n.flug[0]),e=n.knie+24+n.lang):(n.typ===`wellen`&&(n.lang=n.n*n.l),n.s??=Math.round(e+n.weg),e=n.s+n.lang+11),n.bis=e}}var rv=nv.filter(e=>e.typ===`sprung`),iv=nv.filter(e=>e.typ===`reihe`),av=nv.filter(e=>e.typ===`wellen`),ov=nv.filter(e=>e.typ===`rinne`),sv=T0.linien,cv=T0.breit,lv=T0.piste,uv=T0.neben,dv=rv.at(-1).knie+rv.at(-1).lang+44,fv=dv+30,pv=rv.flatMap((e,t)=>e.flug.map((n,r)=>({nr:t,linie:r,klein:r>0,x:sv[r],breit:cv[r],s:e.knie-n,hoch:e.hoch[r],lang:e.kurve[r],tisch:e.knie}))),mv=[[-60,-12],[-12,2],[0,12],[8,15],[30,15]];{let e=36;for(let t of nv)if(mv.push([e,t.vor]),t.typ===`reihe`){if(mv.push([t.s-26,t.vor],[t.s-15,t.neig]),t.stufe){let[e,n,r]=t.stufe;mv.push([t.s+e-1.5,t.neig],[t.s+e+1.5,r],[t.s+e+n-1.5,r],[t.s+e+n+4,t.neig])}mv.push([t.s+t.lang+4,t.neig]),e=t.bis}else if(t.typ!==`sprung`)mv.push([t.s-12,t.vor],[t.s,t.neig],[t.s+t.lang,t.neig]),e=t.bis;else{let n=t.knie-t.flug[0]-t.kurve[0];mv.push([n-14,t.vor],[n-3,3.5],[t.knie-1,3.5],[t.knie+4,t.neig],[t.knie+4+t.lang,t.neig]),e=t.bis}mv.push([e,3],[dv,2],[dv+22,-12],[dv+80,-18])}var hv=.25,gv=Math.ceil((fv+180- -60)/hv),_v=new Float64Array(gv),vv=new Float64Array(gv);{let e=0,t=0;for(let n=0;n<gv;n++){let r=-60+n*hv;for(;e<mv.length-2&&mv[e+1][0]<=r;)e++;let[i,a]=mv[e],[o,s]=mv[e+1],c=a+(s-a)*tv((r-i)/(o-i),0,1);_v[n]=t,t-=Math.tan(c*ev)*hv}let n=[],r=0;for(let e=-150;e<=150;e++){let t=Math.exp(-(e*e)/7688);n.push(t),r+=t}for(let e=0;e<gv;e++){let t=0;for(let r=-150;r<=150;r++)t+=n[r+150]*_v[tv(e+r,0,gv-1)];vv[e]=t/r}}var yv=(e,t)=>{let n=tv((t- -60)/hv,0,gv-1.001),r=Math.floor(n);return e[r]+(e[r+1]-e[r])*(n-r)},bv=yv(_v,dv)+165,xv={rohr:{w:.045,name:`Rail`},doppel:{w:.16,name:`Rail`},box:{w:.24,eben:!0,name:`Box`},container:{w:1.22,eben:!0,name:`Container`},stamm:{w:.17,name:`Baumstamm`}},Sv=class{constructor(e,t){Object.assign(this,xv[e.art],e),this.nr=t,this.lang=e.h.at(-1)[0],this.ende=this.s+this.lang;let n=this.n=Math.round(this.lang/.1)+1,r=e.h.map(([e,t])=>[e,t+yv(_v,this.s+e)]),i=e=>{let t=0;for(;t<r.length-2&&r[t+1][0]<e;)t++;let[n,i]=r[t],[a,o]=r[t+1];return i+(o-i)*(e-n)/(a-n)};this.Y=new Float64Array(n);for(let e=0;e<n;e++){let t=e/(n-1)*this.lang,r=0;for(let e=-5;e<=5;e++)r+=i(t+e*.09);this.Y[e]=r/11}}y(e){let t=tv((e-this.s)/this.lang,0,1)*(this.n-1),n=Math.min(this.n-2,Math.floor(t));return this.Y[n]+(this.Y[n+1]-this.Y[n])*(t-n)}steig(e){let t=tv(e-.25,this.s,this.ende-.5);return(this.y(t+.5)-this.y(t))/.5}},Cv=[...iv.flatMap((e,t)=>e.rails.map(n=>({...n,s:e.s,reihe:t}))),...rv.filter(e=>e.neben).map(e=>({...e.neben,x:uv,s:e.knie-16}))].map((e,t)=>new Sv(e,t)),wv=Cv.map(e=>{let t=e.h[0][1],n=t-.03;return{x:e.x,s:e.s+.25,hoch:n,lang:2*n/(.075+.07*tv((t-.45)/.7,0,1)),breit:e.w>1?1.5:.95}}),Tv=(e,t)=>e.hoch*(1+t/e.lang)**2,Ev=new Float32Array(gv);{let e=3;for(let t=0;t<gv;t++){if(-60+t*.25>-6){let n=Math.atan((_v[t-1]-_v[t])/hv);e=Math.sqrt(Math.max(4,e*e+2*hv*(9.81*(Math.sin(n)-.041*Math.cos(n))-.0042*e*e)))}Ev[t]=e}}var ey=(e,t)=>nv.slice(0,t+1).filter(t=>t.typ===e).length,ty=[{s:-6,v:3,name:`Ganz oben`,ende:40,linien:[0]},...nv.map((e,t)=>{let n=e.typ===`sprung`?e.knie-e.flug[0]-e.kurve[0]-24:e.s-(e.typ===`reihe`?30:20),r=T0.tempo?.[t]??Math.min(e.typ===`reihe`?13.5:30,Math.round(yv(Ev,n)*10)/10);return e.typ===`sprung`?{s:n,v:r,name:`Sprung ${ey(`sprung`,t)}`,ende:e.knie+60,linien:[...sv,...e.neben?[uv]:[]]}:{s:n,v:r,name:`${{reihe:`Rails`,wellen:`Wellen`,rinne:`Mulde`}[e.typ]} ${ey(e.typ,t)}`,ende:e.s+e.lang+6,linien:e.typ===`reihe`?e.rails.map(e=>e.x):[0]}})],ny={x0:-130,z0:-(fv+40),breit:260,lang:fv+90,d:.25};ny.nx=ny.breit/ny.d+1,ny.nz=ny.lang/ny.d+1;var ry={d:1,nx:261,nz:ny.lang+1},iy=(e,t,n)=>Math.min(n,Math.max(t,e)),ay=(e,t,n)=>(n=iy((n-e)/(t-e),0,1))*n*(3-2*n),oy=T0.lippen||Array.from({length:Math.floor((fv-180)/86)},(e,t)=>{let n=e=>h0(t*7.31+e*3.7,e*5.9+.5);return[-(lv+24+[0,34,10,42][t%4]+9*n(1)),118+t*86+12*n(2),12+4*n(3),1.8+1*n(4)]}),sy={rechts:66,links:-92,insel:1,dichte:1,ab:0,...T0.wald},cy=(e,t)=>h0(e,t)+.5*h0(e*2.1+7,t*2.1+3)+.25*h0(e*4.3+1,t*4.3+9)-.875;function ly(e,t){let n=2.5*(h0(t*.05,3.1)-.5)*2,r=ay(-lv-.5+n,-lv-7+n,e),i=ay(lv+.5-n,lv+6-n,e),a=T0.pulver?0:i*ay(sy.rechts+8,sy.rechts,e+6*(h0(t*.03,8)-.5)),o=T0.pulver?0:ay(sy.rechts+2,sy.rechts+12,e);return[(T0.pulver?Math.max(r,i):r)*(.42+.2*h0(e*.03+4,t*.03))+a*.05+o*.4,a,1-Math.max(r,i)]}var uy=e=>({na:yv(vv,e),pk:yv(_v,e),K:pv.filter(t=>e<t.s&&e>=t.s-t.lang),R:wv.filter(t=>e<t.s&&e>=t.s-t.lang),L:oy.filter(([,t])=>e>t-17&&e<t+14),welle:av.reduce((t,n)=>e>n.s&&e<n.s+n.lang?n.hoch*.5*(1-Math.cos((e-n.s)/n.l*Math.PI*2)):t,0),rinne:ov.reduce((t,n)=>Math.max(t,n.hoch*ay(n.s,n.s+24,e)*ay(n.s+n.lang,n.s+n.lang-24,e)),0)}),dy=e=>{let t=Math.min(14.5,lv*.62);return e<4?0:e<t?((e-4)/(t-4))**2:1-ay(t+1.5,lv+9,e)};function fy(e,t,{na:n,pk:r,K:i,R:a,L:o,welle:s,rinne:c}){let l=Math.abs(e),u=1-ay(lv,lv+11,l),d=n+(r-n)*u;for(let n of i)d+=n.hoch*(1+(t-n.s)/n.lang)**2*(1-ay(n.breit,n.breit+2.1,Math.abs(e-n.x)));for(let n of a)d+=Tv(n,t-n.s)*(1-ay(n.breit,n.breit+.5+1.1*n.hoch,Math.abs(e-n.x)));if(s&&(d+=s*(1-ay(lv-1,lv+9,l))),c&&(d+=c*dy(l)),l<=lv+1)return d;let f=ay(lv+1,lv+20,l);d+=f*(2.6*cy(e*.022+3,t*.018+1)+.55*cy(e*.09,t*.07)),!T0.pulver&&e>lv&&e<sy.rechts+6&&(d+=ay(lv+3,lv+9,e)*ay(sy.rechts+6,sy.rechts-6,e)*(.1*cy(e*.9,t*.28)+.05*cy(e*2.2,t*.8)));for(let[n,r,i,a]of o){let o=1-ay(i*.45,i,Math.abs(e-n-2.5*Math.sin(t*.15))),s=t-r;o>0&&(d+=o*a*(s<0?(1+s/17)**2.1:-.55*(1-ay(2,14,s))))}return d+9*ay(104,130,l)**2}var py=class{constructor(){this.rails=Cv;let{nx:e,nz:t,x0:n,z0:r,d:i}=ny,a=this.H=new Float32Array(e*t);for(let o=0;o<t;o++){let t=-(r+o*i),s=uy(t);for(let r=0;r<e;r++)a[o*e+r]=fy(n+r*i,t,s)}let o=this.G=new Float32Array(e*t),s=new Float32Array(e*t);for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*e+t;s[r]=(a[n*e+Math.max(0,t-1)]+4*a[r]+a[n*e+Math.min(e-1,t+1)])/6}for(let n=0;n<t;n++)for(let r=0;r<e;r++){let i=n*e+r;o[i]=(s[Math.max(0,n-1)*e+r]+4*s[i]+s[Math.min(t-1,n+1)*e+r])/6}let c=this.A=new Uint8Array(ry.nx*ry.nz*4);for(let e=0;e<ry.nz;e++)for(let t=0;t<ry.nx;t++){let i=ly(n+t,-(r+e)),a=(e*ry.nx+t)*4;c[a]=i[0]*255,c[a+1]=i[1]*255,c[a+2]=i[2]*255,c[a+3]=255}}hoehe(e,t){this.rails=Cv;let{nx:n,nz:r,x0:i,z0:a,d:o}=ny,s=this.H,c=iy((e-i)/o,1,n-3),l=iy((t-a)/o,1,r-3),u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d,m=1-f,h=1-p,g=m*m*m/6,_=(3*f*f*f-6*f*f+4)/6,v=f*f*f/6,y=1-g-_-v,b=h*h*h/6,x=(3*p*p*p-6*p*p+4)/6,S=p*p*p/6,C=1-b-x-S,w=e=>s[e-1]*g+s[e]*_+s[e+1]*y+s[e+2]*v,T=d*n+u;return w(T-n)*b+w(T)*x+w(T+n)*C+w(T+2*n)*S}normale(e,t,n){return n.set(this.hoehe(e-.12,t)-this.hoehe(e+.12,t),.24,this.hoehe(e,t-.12)-this.hoehe(e,t+.12)).normalize()}oben(e,t,n){let r=this.hoehe(e,t);for(let i of this.rails)if(Math.abs(e-i.x)<i.w+.03&&-t>i.s&&-t<i.ende){let e=i.y(-t);if(n>e-.3)return Math.max(r,e)}return r}tiefe(e,t){return this.#e(e,t,0)}harsch(e,t){return this.#e(e,t,1)}#e(e,t,n){let r=iy(e-ny.x0,0,ry.nx-1.01),i=iy(t-ny.z0,0,ry.nz-1.01),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=this.A,u=(o*ry.nx+a)*4+n,d=ry.nx*4;return((l[u]*(1-s)+l[u+4]*s)*(1-c)+(l[u+d]*(1-s)+l[u+d+4]*s)*c)/255}},J={BEUGE:0,LEHNE:1,DREH:2,BUECK:3,SEITE:4,ARME:5,GRIFF_L:6,GRIFF_R:7,KOPF_GIER:8,KOPF_NICK:9,HUEFTE:10,WEITE:11,LUFT:12,KANTE:13,FASS:14,HOCH:15,N:16},my={safety:{name:`Safety`,fuss:0,p:[.07,.02,.08],beug:.42,seite:.6,dreh:-.14,self:[.03,.13,-.02,.05,0,.12],other:[0,-.02,.03,0,0,0]},mute:{name:`Mute`,fuss:1,p:[-.07,.02,-.3],beug:.74,seite:-.1,dreh:.6,self:[0,0,.06,-.05,.1,0],other:[.1,.17,-.06,.1,-.42,.08]},tail:{name:`Tail`,fuss:0,p:[.06,.03,.62],beug:-.057,seite:.408,dreh:-.658,self:[.116,.065,.245,-.793,.073,.115],other:[-.001,0,-.12,.219,-.004,.001]},nose:{name:`Nose`,fuss:0,p:[.05,.03,-.66],beug:.457,seite:.108,dreh:.201,self:[.03,.178,-.15,.418,-.007,-.001],other:[-.002,-.005,.116,-.201,-.005,.001]},japan:{name:`Japan`,fuss:1,p:[.06,.02,.12],beug:.751,seite:.272,dreh:.104,self:[.175,.151,-.07,.206,-.278,-.057],other:[-.039,.12,-.022,-.21,.087,-.014]},critical:{name:`Critical`,fuss:1,p:[.055,.02,-.42],beug:.596,seite:-.052,dreh:.397,self:[.001,.018,.071,-.103,.217,.002],other:[.001,.091,-.079,.254,.293,-.009]},blunt:{name:`Blunt`,fuss:0,p:[-.02,.03,.76],beug:-.088,seite:.51,dreh:-.682,self:[.054,.045,.212,-.776,.261,.124],other:[.017,.008,-.111,.099,-.002,.006]},dsafety:{name:`Double Safety`,fuss:0,beide:!0,p:[.07,.02,.05],beug:.456,seite:0,dreh:0,self:[.013,.182,-.099,-.004,-.033,.141],other:[0,0,0,0,0,0]},truck:{name:`Truck Driver`,fuss:0,beide:!0,p:[.05,.03,-.66],beug:.452,seite:0,dreh:0,self:[.06,.169,-.119,.367,-.006,-.002],other:[0,0,0,0,0,0]},dtail:{name:`Double Tail`,fuss:0,beide:!0,p:[.06,.03,.62],beug:-.401,seite:0,dreh:0,self:[.119,.08,.294,-.929,.001,.035],other:[0,0,0,0,0,0]}};Object.keys(my);var hy={huefte:.915,spine:[0,.1,.002],chest:[0,.154,.007],neck:[0,.352,.003],head:[0,.066,-.02],schulter:[.207,.247,.016],ober:.2864,unter:.2698,becken:[.088,-.02,0],schenkel:.3989,wade:.3962},gy=.1315,_y=.135,vy={vorn:.95,hinten:.86},yy=new V(1,0,0),by=new V(0,1,0),xy=new V(0,0,1),Sy=(e,t,n)=>Math.min(n,Math.max(t,e)),Cy=e=>(e=Sy(e,0,1))*e*(3-2*e),wy=new hn,Ty=new hn,Ey=new V,e2=new V,t2=new V,n2=new V,r2=(e,t,n)=>e.multiply(wy.setFromAxisAngle(t,n)),i2=[.073,.404,.721,.904,.831],a2=i2.map((e,t)=>t===0?i2[1]-e:t===4?e-i2[3]:(i2[t+1]-i2[t-1])/2),o2=e=>{let t=Sy(e,0,1)*4,n=Math.min(3,Math.floor(t)),r=t-n,i=r*r,a=i*r;return i2[n]*(2*a-3*i+1)+a2[n]*(a-2*i+r)+i2[n+1]*(3*i-2*a)+a2[n+1]*(a-i)},s2=50,c2=class{constructor(){let e=()=>new V,t=()=>new hn;this.P={Hips:e(),Spine:e(),Chest:e(),Neck:e(),Head:e()},this.Q={Hips:t(),Spine:t(),Chest:t(),Neck:t(),Head:t()};for(let n of[`L`,`R`])for(let r of[`UpperArm`,`ForeArm`,`Hand`,`Thigh`,`Shin`,`Foot`])this.P[r+n]=e(),this.Q[r+n]=t();this.ski=[{p:e(),q:t()},{p:e(),q:t()}],this.schuh=[{p:e(),q:t()},{p:e(),q:t()}],this.los=[!1,!1],this.griffArt=[`safety`,`safety`],this.griffAb=[1,1],this.m=new Float64Array(s2),this.r=new Float64Array(150),this.n=0,this.masse=0,this.locker=null,this.com=e(),this.kniePol=[e(),e()]}stelle(e){let{P:t,Q:n}=this,r=Sy(e[J.BEUGE],0,1.05),i=Cy(e[J.GRIFF_L]),a=Cy(e[J.GRIFF_R]),o=my[this.griffArt[0]],s=my[this.griffArt[1]],c=e[J.LEHNE],l=Sy(e[J.LUFT],0,1)*(1-.95*Math.max(i,a)),u=e[J.BUECK]+i*o.beug+a*s.beug,d=e[J.SEITE]+a*s.seite-i*o.seite,f=e[J.DREH]+a*s.dreh-i*o.dreh,p=.745+-.4*r,m=.03+.2*Math.sin(Math.min(1,r)*1.9)*.9*(1-.75*l),h=o2(r)*(1-.42*l);Ey.set(e[J.HUEFTE]*.3,p,m).applyAxisAngle(yy,-c),t.Hips.set(Ey.x,gy+Ey.y+.02,Ey.z);let g=h+u,_=(e,t,n,r)=>{let i=Math.min(r,.35);r2(e.setFromAxisAngle(yy,-c),yy,-g*i),r2(r2(r2(e,by,f*t),xy,-d*n),yy,-g*(r-i))};_(n.Hips,.3,.35,.5),_(n.Spine,.62,.7,.75),_(n.Chest,1,1,1),this.#t(`Spine`,`Hips`,hy.spine),this.#t(`Chest`,`Spine`,hy.chest),this.#t(`Neck`,`Chest`,hy.neck);let v=Sy(e[J.KOPF_GIER],-1.05,1.05),y=Sy(e[J.KOPF_NICK],-.75,.6);r2(r2(n.Neck.copy(n.Chest),by,v*.4),yy,y*.45),this.#t(`Head`,`Neck`,hy.head),r2(r2(n.Head.copy(n.Neck),by,v*.6),yy,y*.55);let b=1-.08*Cy(r)+e[J.WEITE];for(let t=0;t<2;t++){let n=t?1:-1,r=this.ski[t],c=t?a:i,l=t?s:o,u=t?i:a,d=t?o:s,f=[0,0,0,0,0,0];for(let e=0;e<6;e++)f[e]=c*(l.fuss,l.self[e])+u*d.other[e];if(l.fuss)for(let e=0;e<6;e++)f[e]=c*l.self[e]+u*d.other[e];r.p.set(n*(_y*b+f[0]),f[1]+n*(_y*b+f[0])*e[J.KANTE],f[2]),r.q.setFromAxisAngle(yy,f[3]),r2(r2(r.q,by,n*f[4]),xy,n*f[5])}this.#e();let x=e[J.ARME],S=Sy(e[J.HOCH],-1,1),C=Math.max(0,S),w=Math.max(0,-S),T=Math.sin(Math.PI*C),E=Cy(e[J.FASS])*(1-Math.max(i,a));for(let r=0;r<2;r++){let c=r?1:-1,l=r?`R`:`L`,u=r?a:i,d=r?s:o,f=r?i:a;Ey.fromArray(hy.schulter),Ey.x*=c,t[`UpperArm`+l].copy(Ey).applyQuaternion(n.Chest).add(t.Chest);let p=Math.max(0,x),m=Math.max(0,-x),h=f*(1-u);if(e2.set(.25-.29*p+.23*m+.22*h,-.29+.02*p+.23*m+.42*h,-.27+.02*p+.15*m+.2*h),C?(e2.multiplyScalar(1-C),e2.x+=.19*C,e2.y+=.48*C,e2.z-=.16*C+.22*T):w&&(e2.multiplyScalar(1-w),e2.x+=.25*w,e2.y-=.36*w,e2.z+=.24*w),e2.x*=c,this.locker&&e2.add(this.locker.hand[r]),e2.applyAxisAngle(by,Sy(e[J.DREH],-1.3,1.3)*.45*(1-.5*p)),e2.applyQuaternion(n.Chest).add(t[`UpperArm`+l]),E>.001&&(n2.lerpVectors(t[`Shin`+l],t[`Foot`+l],.24).addScaledVector(this.kniePol[r],.055),n2.x+=c*.055,e2.lerp(n2,E)),u>.001){let e=this.ski[d.fuss?1-r:r];t2.set(d.p[0]*c,d.p[1],d.p[2]),n2.copy(t2).applyQuaternion(e.q).add(e.p),Ey.subVectors(n2,t[`UpperArm`+l]),t[`UpperArm`+l].addScaledVector(Ey,.055*u/Ey.length()),Ey.subVectors(t[`UpperArm`+l],n2);let n=Ey.length(),i=n-(hy.ober+hy.unter)*.985;if(i>0){let t=Math.min(i,.09)*u;e.p.addScaledVector(Ey,t/n),n2.addScaledVector(Ey,t/n)}this.griffAb[r]=Math.max(0,i-.09),e2.lerp(n2,u)}else this.griffAb[r]=1;this.#n(`UpperArm`+l,`ForeArm`+l,`Hand`+l,hy.ober,hy.unter,e2,Ey.set(c*((this.locker?.7-.55*this.locker.eng:.7)+.5*C+.35*E),-.35-.25*p+.15*C,.6-.45*C).applyQuaternion(n.Chest),n.Chest)}return(i>.001||a>.001)&&this.#e(),this.#o(),this}#e(){let{P:e,Q:t}=this;for(let n=0;n<2;n++){let r=n?1:-1,i=n?`R`:`L`,a=this.ski[n];Ey.fromArray(hy.becken),Ey.x*=r,e[`Thigh`+i].copy(Ey).applyQuaternion(t.Hips).add(e.Hips),e2.set(0,gy,.004).applyQuaternion(a.q).add(a.p),Ey.set(r*.16,.3,-1).applyQuaternion(a.q),this.kniePol[n].copy(Ey),this.#n(`Thigh`+i,`Shin`+i,`Foot`+i,hy.schenkel,hy.wade,e2,Ey,t.Hips),t[`Foot`+i].copy(a.q)}}#t(e,t,n){this.P[e].fromArray(n).applyQuaternion(this.Q[t]).add(this.P[t])}#n(e,t,n,r,i,a,o,s){let{P:c,Q:l}=this,u=c[e],d=t2.subVectors(a,u),f=Sy(d.length(),.09,(r+i)*.9985);d.normalize();let p=(r*r-i*i+f*f)/(2*f),m=Math.sqrt(Math.max(0,r*r-p*p));o.addScaledVector(d,-o.dot(d)).normalize(),c[t].copy(u).addScaledVector(d,p).addScaledVector(o,m),c[n].copy(u).addScaledVector(d,f);let h=(e,t,n,r)=>{n2.set(0,-1,0).applyQuaternion(t),Ty.setFromUnitVectors(n2,o.subVectors(r,n).normalize()),e.copy(Ty).multiply(t)};h(l[e],s,u,c[t]),h(l[t],l[e],c[t],c[n]),l[n].copy(l[t])}#r(e,t,n,r,i,a){let o=[Math.sqrt(Math.max(0,1.5/e*(n+r-t))),Math.sqrt(Math.max(0,1.5/e*(t+r-n))),Math.sqrt(Math.max(0,1.5/e*(t+n-r)))];for(let t=0;t<3;t++)for(let n=-1;n<2;n+=2)Ey.set(t===0?n*o[0]:0,t===1?n*o[1]:0,t===2?n*o[2]:0).applyQuaternion(a).add(i),this.#a(e/6,Ey)}#i(e,t,n){let r=.5-.5/Math.sqrt(3);this.#a(e/2,Ey.lerpVectors(t,n,r)),this.#a(e/2,Ey.lerpVectors(t,n,1-r))}#a(e,t){let n=this.n++;this.m[n]=e,this.r[n*3]=t.x,this.r[n*3+1]=t.y,this.r[n*3+2]=t.z}#o(){let{P:e,Q:t}=this;this.n=0,e2.lerpVectors(e.Hips,e.Spine,.2),this.#r(11,.09,.09,.1,e2,t.Hips),e2.lerpVectors(e.Chest,e.Neck,.36),this.#r(24,.42,.26,.46,e2,t.Chest),e2.set(0,.09,-.01).applyQuaternion(t.Head).add(e.Head),this.#r(6.5,.04,.035,.04,e2,t.Head);for(let t of[`L`,`R`]){this.#i(2.2,e[`UpperArm`+t],e[`ForeArm`+t]),this.#i(2,e[`ForeArm`+t],e[`Hand`+t]),this.#i(9,e[`Thigh`+t],e[`Shin`+t]),this.#i(3.6,e[`Shin`+t],e[`Foot`+t]);let n=this.ski[t===`L`?0:1];e2.set(0,.06,-.03).applyQuaternion(n.q).add(n.p),this.#r(5,.62,.62,.03,e2,n.q)}let n=0,r=0,i=0,a=0,{m:o,r:s}=this;for(let e=0;e<this.n;e++)n+=o[e],r+=o[e]*s[e*3],i+=o[e]*s[e*3+1],a+=o[e]*s[e*3+2];this.masse=n,this.com.set(r/n,i/n,a/n)}traegheit(e){let{m:t,r:n,com:r}=this,i=0,a=0,o=0,s=0,c=0,l=0;for(let e=0;e<this.n;e++){let u=n[e*3]-r.x,d=n[e*3+1]-r.y,f=n[e*3+2]-r.z,p=t[e];i+=p*(d*d+f*f),a+=p*(u*u+f*f),o+=p*(u*u+d*d),s-=p*u*d,c-=p*u*f,l-=p*d*f}return e[0]=i,e[1]=a,e[2]=o,e[3]=s,e[4]=c,e[5]=l,e}};function l2(e,t,n,r,i,a,o,s){let c=0,l=0,u=0;for(let s=0;s<a;s++){let a=s*3,d=e[a]-t.x,f=e[a+1]-t.y,p=e[a+2]-t.z,m=n[a]-r.x,h=n[a+1]-r.y,g=n[a+2]-r.z,_=i[s]/o;c+=_*(f*g-p*h),l+=_*(p*m-d*g),u+=_*(d*h-f*m)}return s.set(c,l,u)}function u2(e,t,n){let[r,i,a,o,s,c]=e,l=i*a-c*c,u=s*c-o*a,d=o*c-i*s,f=1/(r*l+o*u+s*d),p=r*a-s*s,m=o*s-r*c,h=r*i-o*o,{x:g,y:_,z:v}=t;return n.set((l*g+u*_+d*v)*f,(u*g+p*_+m*v)*f,(d*g+m*_+h*v)*f)}var d2=9.81,f2=(e,t,n)=>Math.min(n,Math.max(t,e)),p2=(e,t,n)=>(n=f2((n-e)/(t-e),0,1))*n*(3-2*n),Y=Array.from({length:16},()=>new V),m2=Array.from({length:4},()=>new hn),h2=class{constructor(e,t,n,r){this.name=e,this.m=t,this.im=1/t,this.I=new V(...n),this.iI=new V(1/n[0],1/n[1],1/n[2]),this.o=new V(...r),this.x=new V,this.q=new hn,this.v=new V,this.w=new V,this.px=new V,this.pq=new hn,this.kontakt=0,this.wucht=0,this.ruhe=0}iIw(e,t){return t.copy(e).applyQuaternion(m2[0].copy(this.q).conjugate()).multiply(this.iI).applyQuaternion(this.q)}weich(e,t){let n=Y[0].crossVectors(e,t);return this.im+n.dot(this.iIw(n,Y[1]))}weichDreh(e){return e.dot(this.iIw(e,Y[1]))}drehe(e){let t=m2[1].set(e.x*.5,e.y*.5,e.z*.5,0).multiply(this.q);this.q.set(this.q.x+t.x,this.q.y+t.y,this.q.z+t.z,this.q.w+t.w).normalize()}schiebe(e,t,n){this.x.addScaledVector(e,this.im*n),this.drehe(this.iIw(Y[0].crossVectors(t,e).multiplyScalar(n),Y[1]))}stoss(e,t){this.v.addScaledVector(e,this.im),this.w.add(this.iIw(Y[0].crossVectors(t,e),Y[1]))}drehStoss(e,t){this.w.addScaledVector(this.iIw(e,Y[1]),t)}punkt(e,t){return t.copy(e).applyQuaternion(this.q)}},g2=[[`Hips`,12,[.1,.1,.11],[0,.03,0],[[.09,-.03,.02,.12],[-.09,-.03,.02,.12]]],[`Chest`,23,[.42,.26,.44],[0,.127,0],[[.11,.07,0,.125],[-.11,.07,0,.125],[0,-.13,0,.12]]],[`Head`,6.5,[.045,.04,.045],[0,.09,-.01],[[0,.02,0,.145]]],...[`L`,`R`].flatMap(e=>[[`UpperArm`+e,2.4,[.024,.008,.024],[0,-.14,0],[[0,-.14,0,.055]]],[`ForeArm`+e,2.1,[.022,.006,.022],[0,-.15,0],[[0,-.17,0,.055]]],[`Thigh`+e,8.5,[.14,.035,.14],[0,-.18,0],[[0,-.2,-.02,.075]]],[`Shin`+e,3.6,[.06,.014,.06],[0,-.19,0],[[0,0,0,.07]]],[`Foot`+e,2.2,[.02,.02,.016],[0,-.05,-.02],[[0,-.05,-.13,.03],[0,-.05,.11,.03]]],[`Ski`+e,3,[.72,.72,.02],[0,.01,0],[[0,.06,-.92,.012],[0,-.01,-.45,.012],[0,-.01,.4,.012],[0,.02,.84,.012]]]])],_2=(...e)=>new V(...e),v2=(...e)=>new V(...e).normalize(),y2=_2(0,-1,0),b2=_2(0,1,0),x2=[[`Hips`,`Chest`,_2(0,.177,.005),_2(0,-.077,-.004),b2,v2(0,1,-.32),.62,.55,150],[`Chest`,`Head`,_2(0,.385,-.007),_2(0,-.033,.01),b2,v2(0,1,-.12),.62,.9,30],...[[`L`,-1],[`R`,1]].flatMap(([e,t])=>[[`Chest`,`UpperArm`+e,_2(.207*t,.247,.016),_2(0,0,0),y2,v2(.6*t,-.35,-.6),1.5,.6,42],[`Hips`,`Thigh`+e,_2(.088*t,-.02,0),_2(0,0,0),y2,v2(.22*t,-.8,-.62),1.12,.4,120],[`Shin`+e,`Foot`+e,_2(0,-.3962,0),_2(0,0,0),y2,v2(0,-1,-.2),.3,.2,60]])],S2=[[`UpperArmL`,`ForeArmL`,.2864,2.45,34],[`UpperArmR`,`ForeArmR`,.2864,2.45,34],[`ThighL`,`ShinL`,.3989,2.35,120],[`ThighR`,`ShinR`,.3989,2.35,120]],C2={Hips:[_2(-.06,0,0),_2(.06,0,0),.13],Chest:[_2(0,-.12,0),_2(0,.13,0),.145],Head:[_2(0,-.02,0),_2(0,.06,0),.12],Ski:[_2(0,0,-.9),_2(0,0,.82),.03],ForeArm:[_2(0,.12,0),_2(0,-.2,0),.045],UpperArm:[_2(0,0,0),_2(0,-.14,0),.05],Thigh:[_2(0,0,0),_2(0,-.2,0),.075],Shin:[_2(0,.19,0),_2(0,-.2,0),.055]},w2=[...[`L`,`R`].flatMap(e=>{let t=e===`L`?`R`:`L`;return[[`ForeArm`+e,`Chest`],[`ForeArm`+e,`Hips`],[`ForeArm`+e,`Head`],[`Ski`+e,`Head`],[`Ski`+e,`Chest`],[`Ski`+e,`Hips`],[`Ski`+e,`Shin`+t],[`Ski`+e,`Thigh`+t],[`ForeArm`+e,`Thigh`+e],[`ForeArm`+e,`Thigh`+t],[`Ski`+e,`ForeArm`+e],[`Ski`+e,`ForeArm`+t]]}),[`ShinL`,`ShinR`],[`ThighL`,`ThighR`],[`ForeArmL`,`ForeArmR`],[`SkiL`,`SkiR`]],T2=e=>C2[e]||C2[e.slice(0,-1)],E2=class{constructor(e){this.gel=e,this.t={},this.alle=g2.map(([e,t,n,r,i])=>{let a=this.t[e]=new h2(e,t,n,r);return a.punkte=i.map(([e,t,n,r])=>({l:_2(e,t,n),r})),a.ski=e.startsWith(`Ski`),a.flaeche={Hips:.05,Chest:.06,Head:.035,Thigh:.04,Shin:.035,UpperArm:.02,ForeArm:.025,Foot:.012,Ski:.035}[e.replace(/[LR]$/,``)],a});let t=(e,t)=>t.clone().sub(this.t[e].o);this.kugel=x2.map(([e,n,r,i,a,o,s,c,l])=>({a:this.t[e],b:this.t[n],pa:t(e,r),pb:t(n,i),r:a,m:o,w:s,d:c,kraft:l,fehl:_2(),wS:0,dS:0,soll:_2().copy(o),tonus:1})),this.knick=S2.map(([e,n,r,i,a])=>({a:this.t[e],b:this.t[n],pa:t(e,_2(0,-r,0)),pb:t(n,_2(0,0,0)),max:i,kraft:a,achse:_2(1,0,0),fehl:_2(),soll:.6,tonus:1,bein:e[0]===`T`})),this.bind=[`L`,`R`].map(e=>({a:this.t[`Foot`+e],b:this.t[`Ski`+e],pa:t(`Foot`+e,_2(0,-gy,-.004)),pb:t(`Ski`+e,_2(0,0,0)),fehl:_2(),fest:!0,last:0,zug:0})),this.paare=w2.map(([e,t])=>({a:this.t[e],b:this.t[t],sa:T2(e),sb:T2(t)})),this.koerper=this.alle.filter(e=>!e.ski),this.gelenke=[...this.kugel,...this.knick,...this.bind],this.aufpraelle=[],this.p=_2(),this.v=_2(),this.versatz={},this.schlaf=!1}start(e){let{koerper:t,k:n,kd:r}=e,i=1/240,a=e=>{for(let n of this.alle){let r=n.name,i=n.ski?t.ski[r===`SkiL`?0:1]:null,a=i?i.q:t.Q[r],o=i?i.p:t.P[r];e[r]={q:a.clone(),p:n.o.clone().applyQuaternion(a).add(o).sub(t.com)}}},o={},s={};t.stelle(n),a(o),this.#e(e,o,e.p,e.q,(e,t,n)=>{e.x.copy(t),e.q.copy(n)});let c={};for(let n in t.P)c[n]=t.P[n].clone().sub(t.com).applyQuaternion(e.q).add(e.p);let l=n.map((e,t)=>e+f2(r[t],-9,9)*i),u=e.w.length(),d=e.q.clone();u>1e-6&&d.multiply(new hn().setFromAxisAngle(e.w.clone().multiplyScalar(1/u),u*i)),t.stelle(l),a(s),this.#e(e,s,e.p.clone().addScaledVector(e.v,i),d,(e,t,n)=>{e.v.copy(t).sub(e.x).multiplyScalar(1/i),this.#t(e.q,n,i,e.w),e.w.length()>20&&e.w.setLength(20),e.kontakt=e.wucht=e.ruhe=0}),t.stelle(n);for(let e of this.knick){let t=Y[8].copy(y2).applyQuaternion(e.a.q),n=Y[9].copy(y2).applyQuaternion(e.b.q);e.achse.crossVectors(t,n),e.achse.length()<.12?e.achse.set(e.bein?-1:1,0,0):e.achse.applyQuaternion(m2[0].copy(e.a.q).conjugate()),e.achse.normalize(),this.#n(e)}for(let e of this.kugel)this.#n(e),e.wS=e.dS=0,e.wS=Math.max(0,this.#r(e)-e.w),e.dS=Math.max(0,Math.abs(this.#i(e))-e.d);for(let e of this.bind)this.#n(e),e.fest=!0,e.last=e.zug=0;this.zeit=0,this.seitRuhe=0,this.schlaf=!1,this.aufpraelle.length=0,this.beruehrt=0,this.versatz={},this.wuerfel=Math.random()*6,this.#v(),this.schreibe(e);for(let n in t.P)this.versatz[n]=c[n].sub(t.P[n]).sub(e.fuss);this.schreibe(e)}#e(e,t,n,r,i){for(let e of this.alle)i(e,t[e.name].p.applyQuaternion(r).add(n),t[e.name].q.premultiply(r))}#t(e,t,n,r){let i=m2[2].copy(e).conjugate().premultiply(t),a=2/n*(i.w<0?-1:1);return r.set(i.x*a,i.y*a,i.z*a)}#n(e){e.fehl.copy(e.b.punkt(e.pb,Y[8])).add(e.b.x).sub(e.a.punkt(e.pa,Y[9])).sub(e.a.x)}#r(e){return Math.acos(f2(Y[8].copy(e.r).applyQuaternion(e.b.q).dot(Y[9].copy(e.m).applyQuaternion(e.a.q)),-1,1))}#i(e){let t=m2[2].copy(e.a.q).conjugate().multiply(e.b.q),n=2*Math.atan2(t.y,t.w);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}schritt(e,t,n){if(this.zeit+=e,this.schlaf)return;let r=e/2;for(let t of this.alle)t.kontakt=Math.max(0,t.kontakt-e*12),t.ruhe=Math.max(0,t.ruhe-e);this.#o();let i=Math.exp(-e*10);for(let e of this.gelenke)e.fehl.multiplyScalar(i),e.wS!==void 0&&(e.wS*=i,e.dS*=i);for(let e in this.versatz)this.versatz[e].multiplyScalar(i);this.#a();for(let e=0;e<2;e++)this.#s(r,n);this.#v();let a=0;for(let e of this.koerper)a=Math.max(a,e.v.length(),e.w.length()*.25);if(this.seitRuhe=a<.22&&this.beruehrt>0?this.seitRuhe+e:0,this.seitRuhe>.7&&this.bind.every(e=>e.fest||e.b.v.length()<.25)||this.zeit>25){this.schlaf=!0,this.v.set(0,0,0);for(let e of this.alle)e.v.set(0,0,0),e.w.set(0,0,0)}}#a(){for(let e of this.alle)for(let t of e.punkte){let n=e.punkt(t.l,Y[8]).add(e.x);t.h=this.gel.oben(n.x,n.z,n.y),t.x0=n.x,t.z0=n.z,n.y-t.r-t.h<.4?(t.nah=!0,t.n=this.gel.normale(n.x,n.z,t.n||_2()),t.tief=this.gel.tiefe(n.x,n.z)):t.nah=!1}}#o(){let{t:e}=this,t=e.Chest,n=this.zeit,r=this.v.length(),i=this.beruehrt,a=p2(3.2,.6,r)*i,o=i*p2(.45,1.1,n),s=Y[10];this.gel.normale(this.p.x,this.p.z,s);let c=p2(1.9,.9,t.x.y-this.gel.hoehe(t.x.x,t.x.z))*p2(.5,-1.5,this.v.dot(s))*(1-.7*i),l=m2[3].copy(t.q).conjugate(),u=(1-i)*(1-c),d=(.35+.65*p2(1.1,.25,n)+.25*c)*(1-.8*a);this.locker=a;for(let e of this.kugel){let t=e.b.name,f=t.endsWith(`L`)?-1:1;if(e.tonus=d,t.startsWith(`UpperArm`)){let t=Y[11].copy(this.v).multiplyScalar(.6/Math.max(1,r)).addScaledVector(s,-.9).normalize().applyQuaternion(l);t.x+=f*.35,t.z-=.25;let i=n*8.5+f*1.3+this.wuerfel,p=Y[12].set(f*.85,.15+.5*Math.sin(i)*u,-.45+.4*Math.cos(i)*u),m=Y[13].set(f*.6,-.65,-.35);e.soll.copy(p).lerp(t.normalize(),c).lerp(m,a).normalize(),e.tonus=d*(1-.72*o*(1-c))}else if(t.startsWith(`Thigh`)){let t=n*6+f*1.5+this.wuerfel;e.soll.set(f*(.24+.1*i),-.85,-.5+.22*Math.sin(t)*u+.15*a).normalize(),e.tonus=d*(.8-.66*o)}else t===`Chest`?e.soll.set(.12*Math.sin(n*5+this.wuerfel)*(1-a),1,-.35+.2*a).normalize():t===`Head`&&(e.soll.set(0,1,-.45+.3*a).normalize(),e.tonus=Math.max(.3,d))}for(let e of this.knick)e.tonus=d*(e.bein?.7-.6*o:1),e.soll=e.bein?.75-.4*o+.35*Math.sin(n*5.5+this.wuerfel+(e.a.name===`ThighL`?0:2))*u-.25*a:.55+.3*a-.2*c}#s(e,t){for(let t of this.alle)t.v.y-=d2*e,t.px.copy(t.x),t.pq.copy(t.q),t.x.addScaledVector(t.v,e),t.drehe(Y[2].copy(t.w).multiplyScalar(e));for(let n=0;n<3;n++)this.#d(e,n),this.#p(e,n),n===1&&(this.#g(e),t&&this.#_(e,t));this.#c();for(let t of this.alle)t.v.copy(t.x).sub(t.px).multiplyScalar(1/e),this.#t(t.pq,t.q,e,t.w);this.#m(e),this.#h(e);for(let e of this.alle){let t=e.w.length();t>24&&e.w.multiplyScalar(24/t)}}#c(){for(let e of this.kugel)this.#l(e);for(let e of this.knick)this.#l(e);for(let e of this.bind)e.fest&&this.#l(e)}#l(e){let{a:t,b:n}=e,r=t.punkt(e.pa,Y[2]),i=n.punkt(e.pb,Y[3]),a=Y[4].copy(n.x).add(i).sub(t.x).sub(r).sub(e.fehl),o=a.length();if(o<1e-7)return 0;let s=Y[5].copy(a).multiplyScalar(1/o),c=o/(t.weich(r,s)+n.weich(i,s));return s.multiplyScalar(c),t.schiebe(s,r,1),n.schiebe(s,i,-1),c}#u(e,t,n){let r=n.length();if(r<1e-7)return 0;let i=Y[6].copy(n).multiplyScalar(1/r),a=r/(e.weichDreh(i)+t.weichDreh(i));return e.drehe(Y[7].copy(e.iIw(i,Y[1])).multiplyScalar(a)),t.drehe(Y[7].copy(t.iIw(i,Y[1])).multiplyScalar(-a)),a}#d(e,t){for(let e of this.kugel){this.#l(e);let t=this.#r(e),n=e.w+e.wS;if(t>n){let r=Y[10].crossVectors(Y[9],Y[8]);r.lengthSq()>1e-8&&this.#u(e.a,e.b,r.normalize().multiplyScalar((t-n)*.5))}let r=this.#i(e),i=e.d+e.dS;Math.abs(r)>i&&this.#u(e.a,e.b,Y[10].copy(b2).applyQuaternion(e.b.q).multiplyScalar(f2((r-Math.sign(r)*i)*.5,-.12,.12)))}for(let e of this.knick){this.#l(e);let t=Y[8].copy(e.achse).applyQuaternion(e.a.q),n=Y[9].copy(e.achse).applyQuaternion(e.b.q);this.#u(e.a,e.b,Y[10].crossVectors(t,n).multiplyScalar(.8));let r=this.#f(e);r<.03?this.#u(e.a,e.b,Y[10].copy(e.achse).applyQuaternion(e.a.q).multiplyScalar(Math.max(-.2,(r-.03)*.7))):r>e.max&&this.#u(e.a,e.b,Y[10].copy(e.achse).applyQuaternion(e.a.q).multiplyScalar(Math.min(.2,(r-e.max)*.7)))}for(let n of this.bind)if(n.fest){let r=m2[2].copy(n.a.q).conjugate().premultiply(n.b.q),i=r.w<0?-2:2,a=this.#u(n.a,n.b,Y[10].set(r.x*i,r.y*i,r.z*i)),o=this.#l(n);if(n.moment=(t?n.moment:0)+a,n.kraft=(t?n.kraft:0)+o,t===2){let t=Math.min(1,e*55);n.last+=(n.moment/(e*e)-n.last)*t,n.zug+=(n.kraft/(e*e)-n.zug)*t,(n.last>390||n.zug>4200)&&(n.fest=!1,this.ausgeloest=!0)}}}#f(e){let t=m2[2].copy(e.a.q).conjugate().multiply(e.b.q),n=2*Math.atan2(t.x*e.achse.x+t.y*e.achse.y+t.z*e.achse.z,t.w);return n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),n}#p(e,t){let n=!1;for(let r of this.alle)for(let i of r.punkte){if(!i.nah)continue;let a=r.punkt(i.l,Y[2]),o=r.x.x+a.x,s=r.x.z+a.z,c=i.n,l=(i.h-((o-i.x0)*c.x+(s-i.z0)*c.z)/c.y-i.tief*(r.ski?.3:.4-.06*this.locker)-(r.x.y+a.y-i.r))*c.y;if(l<=0)continue;n=!0;let u=Y[3].copy(i.l).applyQuaternion(r.pq),d=Y[4].copy(r.x).add(a).sub(r.px).sub(u),f=-d.dot(c)/e,p=Math.min(l,Math.max(0,f)*e+1.6*e)/r.weich(a,c);t===0&&(f>1.1&&r.ruhe<=0&&(this.aufpraelle.push({x:o,y:i.h,z:s,v:f,vx:r.v.x,vz:r.v.z,tief:i.tief,m:r.m,teil:r.name}),r.ruhe=.16),r.kontakt=1),r.schiebe(Y[5].copy(c).multiplyScalar(p),a,1),d.addScaledVector(c,-d.dot(c));let m=(e,t,n)=>{if(t<1e-7)return;let i=r.weich(a,e),o=Math.min(t/i,n*p);r.schiebe(Y[5].copy(e).multiplyScalar(-o),a,1)};if(r.ski){let e=Y[11].set(0,0,1).applyQuaternion(r.q),t=d.dot(e),n=this.bind[r.name===`SkiL`?0:1].fest,i=1-Math.abs(Y[12].copy(b2).applyQuaternion(r.q).dot(c)),a=Math.sign(t);d.addScaledVector(e,-t),m(Y[13].copy(e).multiplyScalar(a),Math.abs(t),n?.2:1.1);let o=d.length();o>1e-7&&m(Y[13].copy(d).multiplyScalar(1/o),o,.32+.6*i)}else{let e=d.length();e>1e-7&&m(Y[13].copy(d).multiplyScalar(1/e),e,r.name.startsWith(`Foot`)?.85:.62+.3*this.locker)}}t===0&&(this.beruehrt+=(+!!n-this.beruehrt)*Math.min(1,e*(n?30:6)))}#m(e){for(let t of this.alle)for(let n of t.punkte){if(!n.nah||n.tief<.03)continue;let r=t.punkt(n.l,Y[2]),i=n.h-(t.x.y+r.y-n.r);if(i<=0)continue;let a=Math.min(1,i/(n.r*2+.05))*p2(.03,.2,n.tief),o=Y[3].crossVectors(t.w,r).add(t.v),s=o.length();if(s<.01)continue;let c=t.flaeche,l=Y[4].copy(o).multiplyScalar(1/s);if(t.ski){let e=Y[11].set(0,0,1).applyQuaternion(t.q),n=l.dot(e);c*=.12+.88*(1-n*n)}let u=a*c*(30*s*s+1500+420*s),d=Math.min(u*e,.6*s/t.weich(r,l));t.stoss(l.multiplyScalar(-d),r),t.kontakt=1,this.beruehrt=Math.min(1,this.beruehrt+e*14),s>2.2&&t.ruhe<=0&&o.dot(n.n)<-1.6&&(this.aufpraelle.push({x:t.x.x+r.x,y:n.h,z:t.x.z+r.z,v:-o.dot(n.n),vx:t.v.x,vz:t.v.z,tief:n.tief,m:t.m,teil:t.name}),t.ruhe=.16)}}#h(e){let t=(t,n,r,i,a)=>{let o=Y[9].copy(r).sub(Y[8].copy(n.w).sub(t.w)),s=o.length();if(s<1e-6)return;let c=Y[10].copy(o).multiplyScalar(1/s),l=Math.min(s*a/(t.weichDreh(c)+n.weichDreh(c)),i*e);n.drehStoss(c,l),t.drehStoss(c,-l)},n=.25+.75*this.locker;for(let e of this.kugel){let r=Y[11].copy(e.r).applyQuaternion(e.b.q),i=Y[12].copy(e.soll).applyQuaternion(e.a.q),a=Y[13].crossVectors(r,i),o=a.length(),s=Math.atan2(o,r.dot(i));o>1e-6&&a.multiplyScalar(Math.min(9,s*9)/o*(1-.85*this.locker)),t(e.a,e.b,a,e.kraft*e.tonus+3,.35),t(e.a,e.b,Y[13].set(0,0,0),e.kraft*.16*n,.3)}for(let e of this.knick){let r=this.#f(e),i=Y[13].copy(e.achse).applyQuaternion(e.a.q).multiplyScalar(f2((e.soll-r)*9,-9,9)*(1-.85*this.locker));t(e.a,e.b,i,e.kraft*e.tonus+2,.35),t(e.a,e.b,Y[13].set(0,0,0),e.kraft*.16*n,.3)}if(this.locker>.2){let t=Math.exp(-e*5*this.locker);for(let e of this.alle)e.kontakt>0&&e.w.multiplyScalar(t)}}#g(){for(let e of this.paare){let{a:t,b:n}=e;if(t.x.distanceToSquared(n.x)>2.2)continue;let r=Y[2].copy(e.sa[0]).applyQuaternion(t.q).add(t.x),i=Y[3].copy(e.sa[1]).applyQuaternion(t.q).add(t.x).sub(r),a=Y[4].copy(e.sb[0]).applyQuaternion(n.q).add(n.x),o=Y[5].copy(e.sb[1]).applyQuaternion(n.q).add(n.x).sub(a),s=Y[6].copy(r).sub(a),c=i.dot(i),l=o.dot(o),u=o.dot(s),d=i.dot(s),f=i.dot(o),p=c*l-f*f,m=p>1e-9?f2((f*u-d*l)/p,0,1):.5,h=(f*m+u)/l;h<0?(h=0,m=f2(-d/c,0,1)):h>1&&(h=1,m=f2((f-d)/c,0,1));let g=r.addScaledVector(i,m),_=a.addScaledVector(o,h),v=Y[7].copy(g).sub(_),y=v.length(),b=e.sa[2]+e.sb[2];if(y>=b||y<1e-5)continue;v.multiplyScalar(1/y);let x=Y[12].copy(g).sub(t.x),S=Y[13].copy(_).sub(n.x),C=Math.min(.012,(b-y)*.35)/(t.weich(x,v)+n.weich(S,v));v.multiplyScalar(C),t.schiebe(v,x,1),n.schiebe(v,S,-1)}}#_(e,t){for(let n of t(this.p.x,this.p.z))for(let t of this.alle)for(let r of t.punkte){let i=t.punkt(r.l,Y[2]),a=t.x.x+i.x,o=t.x.z+i.z,s=a-n.x,c=o-n.z,l=Math.hypot(s,c),u=n.r+r.r;if(l>=u||l<1e-5||t.x.y+i.y-n.y>n.h)continue;let d=Y[7].set(s/l,0,c/l),f=Math.min(u-l,9*e);t.schiebe(Y[5].copy(d).multiplyScalar(f/t.weich(i,d)),i,1);let p=-(t.v.x*d.x+t.v.z*d.z);p>2&&t.ruhe<=0&&(this.aufpraelle.push({x:a,y:t.x.y+i.y,z:o,v:p,vx:0,vz:0,tief:.1,m:t.m,teil:t.name,baum:!0}),t.ruhe=.2)}}#v(){let e=0;this.p.set(0,0,0),this.v.set(0,0,0);for(let t of this.koerper)e+=t.m,this.p.addScaledVector(t.x,t.m),this.v.addScaledVector(t.v,t.m);this.p.multiplyScalar(1/e),this.v.multiplyScalar(1/e)}schreibe(e){let{koerper:t}=e,{P:n,Q:r}=t,i=this.t,a=(e,t,i,a,o)=>n[e].set(i,a,o).applyQuaternion(r[t]).add(n[t]);e.p.copy(this.p),e.v.copy(this.v),e.fuss.copy(this.p),e.q.identity(),t.com.set(0,0,0);for(let e of this.koerper)r[e.name].copy(e.q);r.Spine.slerpQuaternions(r.Hips,r.Chest,.55),r.Neck.slerpQuaternions(r.Chest,r.Head,.45),n.Hips.copy(i.Hips.o).negate().applyQuaternion(r.Hips).add(i.Hips.x).sub(this.p),a(`Spine`,`Hips`,0,.1,.002),a(`Chest`,`Spine`,0,.154,.007),a(`Neck`,`Chest`,0,.352,.003),a(`Head`,`Neck`,0,.066,-.02);for(let[e,t]of[[`L`,-1],[`R`,1]])a(`UpperArm`+e,`Chest`,.207*t,.247,.016),a(`ForeArm`+e,`UpperArm`+e,0,-.2864,0),a(`Hand`+e,`ForeArm`+e,0,-.2698,0),r[`Hand`+e].copy(r[`ForeArm`+e]),a(`Thigh`+e,`Hips`,.088*t,-.02,0),a(`Shin`+e,`Thigh`+e,0,-.3989,0),a(`Foot`+e,`Shin`+e,0,-.3962,0);for(let e in this.versatz)n[e].add(this.versatz[e]);for(let e=0;e<2;e++){let a=e?`R`:`L`,o=i[`Ski`+a],s=this.bind[e],c=t.schuh[e];c.q.copy(r[`Foot`+a]),c.p.set(0,-gy,-.004).applyQuaternion(c.q).add(n[`Foot`+a]),s.fest?(t.ski[e].p.copy(c.p),t.ski[e].q.copy(c.q),s.rest=null):(t.ski[e].q.copy(o.q),t.ski[e].p.copy(o.o).negate().applyQuaternion(o.q).add(o.x).sub(this.p)),t.los[e]=!s.fest}}},X=(e,t,n)=>Math.min(n,Math.max(t,e)),e4=(e,t,n)=>e+(t-e)*n,t4=9.81,n4=new V(0,1,0),r4=new V(1,0,0),i4=new V(0,0,1),a4=(e,t,n)=>(n=X((n-e)/(t-e),0,1))*n*(3-2*n),o4={stand:.34,hocke:.96,beinKraft:2.45,beinHalt:5.6,drehBoden:[12,120,1.45],drehLuft:[10,70,1.3],lehnBoden:12.5,lehnKraft:78,wurf:[.36,.74,.62],halt:[.15,.3],kante:.92,griff:[.16,1.15],abdruck:16,schraeg:[.79,1.12,.87,1.2,.8],schraegHart:.26,schraegSalto:.1,hart:[7.4,8.6,1.9],butter:[6.2,24,1.9,3.1,4.6],spitzen:[.74,3,2,.5],rail:{reib:.045,dreh:[6.2,30],fang:[.2,.42],schief:[.62,.7]},gleiten:.04,luftwiderstand:.0044},s4=e=>{let t=Math.abs(Math.sin(e));return .062*t-.012*(1-Math.exp(-t*8))},c4=e=>e>=0?[.35*e,.33*e,.151*e]:[.32*e,-.36*e,-.125*e];function l4(e,t,n){if(n)return t.ly>.45?`truck`:t.ly<-.45?`dtail`:`dsafety`;let r=e?-t.lx:t.lx;return r>.35?t.ly>.35?`critical`:t.ly<-.35?`japan`:`mute`:r<-.45?`blunt`:t.ly>.45?`nose`:t.ly<-.45?`tail`:`safety`}function u4(e,t,n,r,i,a){return t+X(r*r*(n-e)-2*r*t,-i,i)*a}var d4=class{constructor(e){this.gel=e,this.koerper=new c2,this.puppe=new E2(e);let t=()=>new V;this.nAlt=t(),this.p=t(),this.v=t(),this.q=new hn,this.L=t(),this.w=t(),this.k=new Float64Array(J.N),this.kd=new Float64Array(J.N),this.ziel=new Float64Array(J.N),this.f=t(),this.n=t(),this.S=t(),this.fuss=t(),this.r0=new Float64Array(200),this.c0=t(),this.I=new Float64Array(6),this.kk=new Float64Array(J.N),this.h=t(),this.q0=new hn,this.t=Array.from({length:10},t),this.tq=new hn,this.m4=new U,this.ereignisse=[],this.start({x:0,z:0,gier:0})}start({x:e,z:t,gier:n=0,v:r=3.5}){this.modus=`boden`,this.getragen=this.wechsel=!1,this.hol=0,this.rand=null,this.hx0=null,this.weg=0,this.luecke=0,this.pruefe=0,this.zeit=0,this.gelandet=void 0,this.schiene=null,this.ziele=null,this.luftZeit=0,this.grund=``,this.k.fill(0),this.kd.fill(0),this.k[J.BEUGE]=o4.stand,this.ereignisse.length=0,this.f.set(-Math.sin(n),0,-Math.cos(n)),this.roll=this.rollD=0,this.gierD=0,this.ep=0,this.druck=0,this.sink=0,this.sinkD=0,this.nickD=0,this.aufM=1,this.nick0=null,this.pop=0,this.last=1,this.ladung=this.ladung0=0,this.wS=new V,this.schutz=0,this.wackeln=0,this.lippe=0,this.but=null,this.butRest=0,this.huepfer=0,this.holL=this.holR=0,this.verbraucht=!1,this.zug=0,this.geworfen=0,this.frisch=1,this.bal=this.balD=0,this.butSperre=0,this.halteZeit=0,this.halteSeite=0,this.doppelt=``,this.hang=1,this.schraegL=0,this.k[J.WEITE]=-.26,this.koerper.los[0]=this.koerper.los[1]=!1,this.koerper.stelle(this.k),this.S.set(e,this.gel.hoehe(e,t),t),this.#e(e,t),this.#t(),this.p.copy(this.koerper.com).applyQuaternion(this.q).add(this.S),this.v.copy(this.f).multiplyScalar(r),this.q0.copy(this.q),this.fuss.copy(this.S),this.flug=null,this.letzter=null,this.kontakt=[1,1],this.beugeAlt=this.k[J.BEUGE],this.bV=0}get tempo(){return this.v.length()}get rueckwaerts(){return this.v.dot(this.f)<0}schritt(e,t){this.zeit+=e,this.ladung0=this.ladung,this.ladung=Math.min(1,.82*Math.max(t.lt,t.rt)+.18*Math.min(t.lt,t.rt)),this.schutz=Math.max(0,this.schutz-e),this.modus===`boden`?this.#n(e,t):this.modus===`rail`?this.#p(e,t):this.modus===`luft`?this.#o(e,t):this.#y(e),this.q.normalize()}#e(e,t){let n=this.gel,r=this.f,i=this.n,a=Math.hypot(r.x,r.z)||1,o=r.x/a,s=r.z/a,c=n.hoehe(e,t),l=n.hoehe(e+o*.62,t+s*.62),u=n.hoehe(e-o*.62,t-s*.62),d=(l-c)/.62,f=(c-u)/.62;this.bruch=f-d,d<f-.1&&(d=f-.1),f>d+.1&&(f=d+.1);let p=Math.hypot(this.v.x,this.v.z)>4.5;if(this.bruch>.085&&p&&this.rand&&Math.hypot(e-this.rand.x,t-this.rand.z)<1.6){let n=this.rand,a=n.y+n.st*((e-n.x)*o+(t-n.z)*s);this.weg=a-c,r.set(o,n.st,s).normalize(),i.copy(n.n),i.addScaledVector(r,-i.dot(r)).normalize(),this.S.set(e,a,t),this.wechsel=!this.getragen,this.getragen=!0;return}this.weg=0,this.wechsel=!!this.getragen,this.getragen=!1;let m=(d+f)/2;if(n.normale(e,t,i),r.set(o,m,s).normalize(),i.addScaledVector(r,-i.dot(r)).normalize(),this.S.set(e,c+Math.max(0,(l+u)/2-c)*.6,t),this.bruch>.045&&this.rand&&Math.hypot(e-this.rand.x,t-this.rand.z)<1)return;let h=this.rand||={x:0,y:0,z:0,st:0,n:new V};h.x=e,h.y=this.S.y,h.z=t,h.st=m,h.n.copy(i)}#t(){let[e,t]=this.t;e.crossVectors(this.f,this.n),t.copy(this.f).negate(),this.m4.makeBasis(e,this.n,t),this.q.setFromRotationMatrix(this.m4),this.q.multiply(this.tq.setFromAxisAngle(r4,this.ep-c4(this.druck)[0])).multiply(this.tq.setFromAxisAngle(i4,-this.roll))}#n(e,t){let{k:n,kd:r,ziel:i,t:a,n:o,f:s,v:c,p:l,gel:u,koerper:d}=this,f=o4,p=c.length(),m=a[2].copy(d.com).applyQuaternion(this.q),h=l.x-m.x,g=l.z-m.z;if(this.#e(h,g),this.weg>.1&&!(this.pruefe>0))return this.#a(t);let _=this.gelandet===void 0||this.gelandet>.6||this.huepfer>0,v=Math.abs(this.druck),y=Math.max(a4(.2,.5,v),+(this.butRest>0));if(u.rails&&this.#l(e,h,g,t))return;let b=u.tiefe(h,g),x=u.harsch(h,g),S=c.dot(s),C=S<0?-1:1,w=b*X(.22+.6*Math.exp(-p/6),0,1)*X(Math.sqrt(Math.max(0,this.last)),.3,1.7)*(1+.25*Math.abs(this.druck));this.sinkD=u4(this.sink,this.sinkD,w,9,60,e),this.sink=X(this.sink+this.sinkD*e,0,Math.max(.001,b*.95));let T=c4(this.druck)[2]+.035*v*Math.min(1,Math.abs(this.gierD)/3)-this.sink+s4(this.roll)*(1-.6*a4(.05,.25,b)),E=a[3].subVectors(l,this.S).dot(o),D=m.dot(o)+T,ee=!1;if(this.luecke===null&&(this.luecke=E-D),this.luecke){let t=this.luecke;this.luecke=t>0?Math.max(0,t+Math.min(-.8,c.dot(o))*e):Math.min(0,t+3*e),E-=this.luecke,ee=t>.004}let O=X(n[J.BEUGE]-(E-D)/.36,-.3,1.3),k=X((O-this.beugeAlt)/e,-40,40);this.beugeAlt=O,this.bV+=(k-this.bV)*Math.min(1,e*90),(this.ladung-this.ladung0)/e<-2.5&&this.ladung0>.12&&(this.pop=.34),this.pop=Math.max(0,this.pop-e),this.ladung>this.ladung0+1e-4&&(this.pop=0);let A=e4(f.stand,f.hocke,this.ladung);this.pop>0&&(A=-.16);let te=Math.cos(this.roll);this.aufM+=(te-this.aufM)*Math.min(1,e*1.6),this.pop>0||(A+=X((te-this.aufM)*2.5,-.16,.62)*(1-this.ladung));let ne=this.pop>0?0:X(-Math.sin(this.roll)*this.rollD*2.5,-.8,6)*(1-this.ladung)*a4(.98,.8,O);this.bZ=this.bZ===void 0?A:this.bZ+X(A-this.bZ,-14*e,9*e);let j=t4*o.y,re=this.pop>0?12:this.bV>0?26:38,ie=1-.3*X((O-.7)/.3,0,1),M=j+.36*(250*(O-this.bZ)+re*(this.bV-ne));if(M=X(M,0,t4*(this.bV>0?this.gelandet!==void 0&&this.gelandet<.6?f.beinHalt:e4(2.3,f.beinHalt,a4(.42,.72,O)):f.beinKraft*ie)),ee&&(M=0),O>1.08){let e=-c.dot(o);if(e>0&&(M=Math.max(M,90)),e>f.hart[+(b>.2)]+this.schraegL*f.schraegHart+(this.gerade?f.hart[2]:0)&&this.schutz<=0&&!_)return this.#v(`Zu hart gelandet`);e>1&&(this.wackeln=Math.max(this.wackeln,.5))}this.last=e4(this.last,M/t4,Math.min(1,e*60));let N=M/t4,ae=a[4].set(0,-9.81,0);ae.addScaledVector(o,M);let oe=a[5].crossVectors(s,o),se=c.dot(oe),ce=Math.abs(Math.sin(this.roll)),le=1-a4(.1,.4,ce),ue=Math.abs(se)/Math.max(1,p),de=le*Math.max(+(this.pop>0),a4(2,5,Math.abs(r[J.DREH])))*+(this.gelandet===void 0||this.gelandet>.5),fe=t4*N*e4(f.griff[0],f.griff[1],a4(.03,.35,ce*(1-.75*de)+ue*.6*(1-de)))*(1-.6*de)*e4(1,.75,+(b>.1))*e4(1,.09,y);ae.addScaledVector(oe,X(-se*14,-fe,fe));let pe=f.gleiten+.02*a4(0,.3,this.sink)+.16*this.sink+(t.brems?.55:0)*(.3+.7*Math.min(1,p/4))+.012*x+.012*v;p>.02&&ae.addScaledVector(c,-(Math.min(pe*t4*N,p/e*.5)/p+f.luftwiderstand*p*(1.25-.45*X(O,0,1)))),c.addScaledVector(ae,e),l.addScaledVector(c,e),this.r0.set(d.r),this.c0.copy(d.com);let me=this.#r(),he=this.izz,ge=this.kk,_e=1/480;for(let e=0;e<J.N;e++)ge[e]=n[e]+(e===J.LEHNE?0:r[e]*_e);d.stelle(ge),l2(this.r0,this.c0,d.r,d.com,d.m,d.n,_e,this.h),d.stelle(n);let ve=this.h.x,ye=this.h.z;this.hx0!==null&&(r[J.LEHNE]+=(ve-this.hx0)/me,this.rollD+=(ye-this.hz0)/he),this.hx0=ve,this.hz0=ye;let be=r[J.LEHNE]-ve/me-this.nickD,xe=this.rollD-ye/he,Se=Math.min(f.kante,Math.atan(p*p/(5.5*t4))+.06),Ce=(this.ziele===null?0:this.ziele*a4(.35,.05,Math.abs(t.lx)))*(1-y)+(e=>e*(.45+.55*e*e))(t.lx)*Se*C*(1-y),we=(12+10*N)*(.35+.65*Math.min(1,N));this.rollD+=X(15*(X(3.75*(Ce-this.roll),-3.3,3.3)*e4(.72,1,a4(.15,.6,Math.abs(Ce-this.roll)))-xe),-we,we)*e;let Te=Math.abs(this.roll)-Se-.3;if(Te>0&&(this.rollD+=Math.sign(this.roll)*Te*60*e),ue>.35&&p>3&&le<1&&(this.rollD+=Math.sign(se)*Math.min(3.5,ue*p*.35)*(1-le)*9*e),this.roll*this.rollD>0&&O<.24&&(this.rollD*=1-Math.min(.5,e*40*(.24-Math.max(0,O))/.24)),this.roll+=this.rollD*e,Math.abs(this.roll)>1.2&&this.schutz<=0){if(!_)return this.#v(`Zur Seite gekippt`);this.roll=Math.sign(this.roll)*1.2,this.roll*this.rollD>0&&(this.rollD=0)}let Ee=X(-(t4*N*Math.tan(X(this.roll,-1.05,1.05))*C)/Math.max(3,p),-2.6,2.6),et=Math.atan2(se,Math.abs(S))*C,tt=t4*N*85*e4(f.halt[0],f.halt[1],a4(.1,.6,ce))*(1-.35*a4(0,.3,b)),nt=Ee-5.5*et*Math.min(1,p/3)*(.25+.75*a4(.02,.3,ce+.3*ue)),[rt,it,at]=f.drehBoden;i[J.DREH]=-at*t.rx*(1-.45*y)-e4(.12,.6,y)*t.lx;let ot=X(rt*rt*(i[J.DREH]-n[J.DREH])-2*rt*r[J.DREH],-it,it);r[J.DREH]+=ot*e;let st=-ot*2,ct=(st+X(-st+3.1*X((nt-this.gierD)*30,-200,200),-tt,tt))/3.1,lt=X(t.rx+.85*t.lx,-1,1),ut=1-e/(y>.5?1.1:.45);if(this.holL=Math.max(this.holL*ut,n[J.DREH]),this.holR=Math.max(this.holR*ut,-n[J.DREH]),y<.2)this.verbraucht&&=(this.frisch=0,!1),this.frisch=Math.min(1,this.frisch+e/.9),this.geworfen=0,this.zug=f.butter[2]*this.frisch;else if(y>.5&&(this.verbraucht=!0),lt){let e=X(((lt>0?this.holL:this.holR)-.25)/.85,0,1);e>this.geworfen&&(this.zug+=f.butter[3]*(e-this.geworfen)*this.frisch,this.geworfen=e)}this.halteZeit=y<.2||Math.abs(lt)<.08||lt*this.halteSeite<0?0:this.halteZeit+e,this.halteSeite=lt;let P=Math.abs(lt)>.08?a4(0,.5,this.zug)*((lt>0?this.holR:this.holL)>.5&&!this.geworfen?a4(.1,.24,this.halteZeit):1):0,dt=X(9*(-f.butter[0]*lt*(.7+.3*this.geworfen)-this.gierD),-f.butter[1],f.butter[1]);this.zug=Math.max(0,this.zug-y*Math.abs(lt*this.gierD)*e);let ft=e4(-Math.sign(this.gierD)*Math.min(Math.abs(this.gierD)*30,f.butter[4]*(b>.1?1.35:1)+9*Math.max(0,lt*Math.sign(this.gierD))),dt,P)*(this.pop>0?.2:1);this.gierD+=e4(ct,ft,y)*e,s.applyAxisAngle(o,this.gierD*e),this.rutsch=Math.abs(st)>tt*1.02&&Math.abs(this.gierD-nt)>.8;let pt=Math.asin(X(s.y,-1,1));this.wechsel&&(this.nick0=null);let F=this.nick0===null?0:-(o.x-this.nAlt.x)*s.x-(o.y-this.nAlt.y)*s.y-(o.z-this.nAlt.z)*s.z;if(this.nAlt.copy(o),this.nick0!==null){let t=X(F/e,-6,6),n=this.nickD;this.nickD+=(t-n)*Math.min(1,e*45),r[J.LEHNE]+=this.nickD-n}this.nick0=pt;let mt=Math.hypot(c.x,c.z);if(this.lippe=0,mt>3){let e=h+c.x*.22,t=g+c.z*.22;this.S.y+c.y*.22-.5*t4*.22*.22-u.hoehe(e,t)>.4&&(this.lippe=1)}let ht=(1-Math.min(1,Math.abs(t.ry)+Math.abs(t.ly)))*(1-Math.min(1,this.hol*1.6)),[I,gt,_t]=f.wurf;i[J.LEHNE]=e4(I*t.ly+gt*t.ry,this.pop>0?0:(.3+.22*this.bal)*Math.sign(this.druck)+.12*t.ry,y),i[J.BUECK]=e4(t.ry*(t.ry>0?_t:_t*.8)+.1*t.ly,this.druck>0?.12:.34,y),this.hol+=(Math.abs(t.rx)-this.hol)*Math.min(1,e*(Math.abs(t.rx)>this.hol?8:2)),i[J.LEHNE]+=1.25*Math.max(0,pt)*this.hol*C*(1-y)*(1-Math.min(1,Math.abs(t.ry)*1.5));let vt=f.lehnKraft*X(.25+.75*N,.25,this.gelandet!==void 0&&this.gelandet<.5?.95:1.5),yt=X(f.lehnBoden**2*(i[J.LEHNE]-n[J.LEHNE])-2*f.lehnBoden*(be+this.nickD),-vt,vt);this.lippe&&ht>0&&(yt=e4(yt,X((.44*C*(1-.85*Math.min(1,Math.abs(t.rx)))-be)*25,-vt,vt),ht)),be*yt>0&&(yt*=1-a4(2.7,4.4,Math.abs(be)));let bt=Math.abs(n[J.LEHNE])-.45;if(bt>0&&(yt+=Math.sign(n[J.LEHNE])*bt*(_?210:75)*Math.min(1.6,N)),b>.1&&(yt+=(.25+this.sink*9)*Math.min(1,p/9)*C),r[J.LEHNE]+=yt*e,this.butSperre=Math.max(0,this.butSperre-e),v>.45){let[n,r,i,a]=f.spitzen;this.balD+=(r*this.bal+i*(Math.abs(t.ly)-n)+a*Math.abs(this.gierD)/f.butter[0]-.5*this.balD)*e,this.bal=Math.max(-.7,this.bal+this.balD*e),this.bal<=-.7&&(this.balD=0,this.butSperre=.3),this.wackeln=Math.max(this.wackeln,.9*a4(.3,1,this.bal))}else this.bal*=1-Math.min(1,e*6),this.balD=0;this.bal>1&&!(this.pop>0)&&(this.butSperre=.8,this.bal=.6,this.balD=0,this.wackeln=1,c.multiplyScalar(.84),this.gierD*=.4,this.but&&(this.but.weg=!0));let xt=!(this.pop>0)&&!this.butSperre&&Math.abs(t.ly)>(v>.3?.4:.58)&&n[J.LEHNE]*t.ly>.1&&Math.abs(this.roll)<.5?Math.sign(t.ly)*a4(.35,.85,Math.abs(t.ly)):0;if(this.druck+=(xt-this.druck)*Math.min(1,e*(this.pop>0?13:9)),Math.abs(this.druck)<.001&&(this.druck=0),this.butRest=v>.45?.32:Math.max(0,this.butRest-e),v>.45&&(this.but||={nase:this.druck>0,gier:0,zeit:0,switch:S<0}),this.but&&(this.but.gier+=this.gierD*e,this.but.zeit+=e,this.butRest<=0)){let e=this.but,t=Math.abs(c.dot(oe))/Math.max(1,p)>.64;this.but=null,t&&Math.abs(e.gier)>.6&&(c.multiplyScalar(.86),this.wackeln=1),(Math.abs(e.gier)>1.9||e.weg)&&this.ereignisse.push({art:`butter`,...e,quer:t,switchEnde:S<0})}if(this.ep){let t=this.ep*Math.min(1,e*22);this.ep-=t,n[J.LEHNE]-=t,Math.abs(this.ep)<1e-4&&(this.ep=0)}if(n[J.LEHNE]+=r[J.LEHNE]*e,n[J.DREH]+=r[J.DREH]*e,_&&Math.abs(n[J.LEHNE])>.7&&(n[J.LEHNE]=.7*Math.sign(n[J.LEHNE]),r[J.LEHNE]*n[J.LEHNE]>0&&(r[J.LEHNE]=0)),n[J.LEHNE]>.86&&this.schutz<=0)return this.#v(b>.2?`Über die Spitzen gegangen`:`Zu weit nach vorn`);if(n[J.LEHNE]<-.78&&this.schutz<=0)return this.#v(`Zu weit nach hinten`);i[J.SEITE]=X(-this.roll*.45,-.4,.4),i[J.ARME]=.12-.5*y-.62*this.wackeln+.35*this.ladung-.3*Math.abs(t.rx),i[J.GRIFF_L]=i[J.GRIFF_R]=0,i[J.HUEFTE]=X(this.roll*.35,-.3,.3),i[J.FASS]=0,i[J.HOCH]=(this.pop>0?(t.ry<0?1:.6)*Math.abs(t.ry):-.75*Math.max(0,t.ry)*this.ladung)*(1-Math.abs(t.rx))*(1-y);let St=Math.max(a4(.3,.8,Math.abs(this.roll)),.9*this.ladung,this.pop>0?.9:0,this.wackeln,this.gelandet===void 0?0:1-a4(.4,1.1,this.gelandet),t.brems?.8:0);i[J.WEITE]=e4(e4(-.31,.12,St),-.1,y),i[J.LUFT]=0,this.#g(e,!1),this.#h(e,9),n[J.BUECK]+=(r[J.BUECK]=u4(n[J.BUECK],r[J.BUECK],i[J.BUECK],10,55,e))*e,this.wackeln=Math.max(0,this.wackeln-e*.9),this.gelandet!==void 0&&(this.gelandet+=e),r[J.BEUGE]=this.bV,n[J.BEUGE]=X(O,-.02,1.05),r[J.KANTE]=0,n[J.KANTE]+=(Math.tan(X(this.roll,-1.05,1.05))-n[J.KANTE])*Math.min(1,e*40),this.q0.copy(this.q),this.#t(),d.stelle(n),this.tq.copy(this.q0).invert().multiply(this.q);let Ct=2/e*(this.tq.w<0?-1:1);if(a[6].set(this.tq.x*Ct,this.tq.y*Ct,this.tq.z*Ct),this.wechsel||this.wS.lerp(a[6],Math.min(1,e*(this.getragen?90:40))),this.fuss.copy(l).sub(a[2].copy(d.com).applyQuaternion(this.q)),this.pruefe>0&&(this.pruefe-=e,this.pruefe<=0)){let e=Math.abs(et);if(e>f.schraeg[4]&&p>4&&v<.4&&!this.huepfer)return this.#v(`Ski quer aufgesetzt`);e>.35&&(this.wackeln=Math.max(this.wackeln,.6))}if(!ee&&!(this.pruefe>0)&&(O<-.02||this.bV<-11.5))return this.#a(t);this.#_()}#r(){let e=this.koerper.traegheit(this.I);return this.izz=e[2]-.1,e[0]-1.3}#i(e,t,n,r,i,a){let{gel:o}=this,s=.04;for(;s<3.2&&t+i*s-.5*t4*s*s>o.hoehe(e+r*s,n+a*s);)s+=.04;let c=Math.hypot(r,a)||1,l=e+r*s,u=n+a*s,d=r/c,f=a/c;return[s,Math.atan2(o.hoehe(l+d,u+f)-o.hoehe(l-d,u-f),2)]}#a(e,t){let{koerper:n,k:r,kd:i}=this;this.modus=`luft`,this.luftZeit=0,i[J.BEUGE]=X(this.bV,-9,2),this.w.copy(this.wS),this.but&&this.pop>0&&this.v.addScaledVector(this.n,1.1),n.stelle(r),this.r0.set(n.r),this.c0.copy(n.com),n.traegheit(this.I);let a=this.ziel.slice(),o=1/480;for(let e=0;e<J.N;e++)a[e]=r[e]+i[e]*o;n.stelle(a),l2(this.r0,this.c0,n.r,n.com,n.m,n.n,o,this.h),n.stelle(r);let[s,c,l,u,d,f]=this.I,p=this.w;this.L.set(s*p.x+u*p.y+d*p.z,u*p.x+c*p.y+f*p.z,d*p.x+f*p.y+l*p.z).add(this.h).applyQuaternion(this.q);let m=(t||this.f).clone(),h=!t&&this.v.dot(this.f)<0;{let n=new V().crossVectors(m,n4).normalize(),i=new V().crossVectors(n4,n),a=Math.min(1,1.6*Math.max(Math.abs(e.ry),this.but?0:Math.abs(e.ly))),o=Math.max(Math.abs(e.rx),Math.abs(e.ry),Math.abs(e.ly),this.hol)<.1,s=(this.but||t?3.5:o?2:1)*o4.abdruck*(1-a),[c,l]=this.#i(this.fuss.x,this.fuss.y,this.fuss.z,this.v.x,this.v.y,this.v.z),u=-(X((Math.asin(X(h?-m.y:m.y,-1,1))-l)/Math.max(.35,c),t?0:.05,.62)*this.I[0])*(1-Math.min(1,1.4*this.hol))*(h?-1:1)+(this.but?1.5*this.I[0]*(r[J.LEHNE]+c4(this.druck)[0]):0),d=this.L.dot(n)-u,f=this.L.dot(i),p=Math.hypot(d,f),g=p>1e-6?Math.min(1,s/p):0;this.L.addScaledVector(n,-d*g).addScaledVector(i,-f*g)}this.flug={L0:this.L.clone(),f0:m,switch:h,winkel:0,gier:0,kopfueber:0,unten:!1,salto:0,griffe:[],v0:this.v.clone(),p0:this.p.clone(),v:this.tempo,qA:this.q.clone(),pop:this.pop>0,butter:this.but,vomRail:t?this.schiene:null,switch0:this.v.dot(this.f)<0},this.but=null,this.butRest=0,this.flug.Lk=this.L.clone();let g=new V().crossVectors(m,n4).normalize();this.flug.nick=this.L.dot(g),this.flug.dreh=this.L.y,this.flug.kipp=-this.L.dot(m);{let e=Math.abs(this.flug.nick);this.flug.salto=a4(13,25,e),this.flug.rein=1-.75*a4(.12,.6,Math.abs(this.flug.dreh)/(e+1))}this.ereignisse.push({art:`absprung`,pop:this.pop>0,L:this.L.length()})}#o(e,t){let{k:n,kd:r,ziel:i,t:a,koerper:o,p:s,v:c}=this,l=o4;this.luftZeit+=e;let u=this.flug,d=a4(.02,.22,this.luftZeit);for(let e=0;e<2;e++){let r=e?J.GRIFF_R:J.GRIFF_L;!this.doppelt&&(e?t.rb:t.lb)&&n[r]<.08&&(o.griffArt[e]=l4(e,t,!1)),i[r]=(e?t.rb:t.lb)?1:0}if(t.lb&&t.rb){if(!this.doppelt){let e=l4(0,t,!0);n[J.GRIFF_L]<.08&&n[J.GRIFF_R]<.08?(o.griffArt[0]=o.griffArt[1]=e,this.doppelt=e):i[J.GRIFF_L]=i[J.GRIFF_R]=0}}else this.doppelt=``;let f=Math.max(n[J.GRIFF_L],n[J.GRIFF_R]),p=1-.75*Math.max(i[J.GRIFF_L],i[J.GRIFF_R]);if(i[J.BEUGE]=Math.max(e4(.16,.97,this.ladung),.8*Math.max(i[J.GRIFF_L],i[J.GRIFF_R])),i[J.LEHNE]=-.32*t.ly*p*d,i[J.BUECK]=(t.ry*(t.ry>0?.75:.5)-.35*t.ly*p)*e4(1,.6,this.ladung),i[J.DREH]=-l.drehLuft[2]*t.rx,i[J.SEITE]=.55*t.lx*p,i[J.HUEFTE]=-.35*t.lx*p,i[J.ARME]=e4(-.45,.95,this.ladung)*(1-f),i[J.WEITE]=-.12*this.ladung,i[J.LUFT]=1,i[J.KANTE]=0,i[J.FASS]=i[J.HOCH]=0,u.salto){let e=u.salto*u.rein*(1-f),t=a4(.25,.85,this.ladung),n=u.nick>0,r=a4(3.4,1.8,u.winkel);i[J.BUECK]=e4(i[J.BUECK],(n?.48:.62)*t+(n?-.3:.4)*(1-t)*r,e*Math.max(t,.6*r))+(n?.24*e*(1-t)*(1-r):0),i[J.BEUGE]+=.06*t*e,i[J.FASS]=t*e*a4(.06,.16,this.luftZeit),i[J.ARME]-=.4*(1-t)*e,i[J.HOCH]=.8*e*(1-t)*a4(1.7,.6,u.winkel)}let m=(t,a,o)=>{r[t]=u4(n[t],r[t],i[t],a,o,e),n[t]+=r[t]*e};m(J.BEUGE,11,75),m(J.LEHNE,9,38),m(J.BUECK,9,45),m(J.DREH,l.drehLuft[0],l.drehLuft[1]),m(J.SEITE,9,40),this.#g(e,!0),this.#h(e,9),n[J.BEUGE]<-.02&&(n[J.BEUGE]=-.02,r[J.BEUGE]=Math.max(0,r[J.BEUGE])),this.r0.set(o.r),this.c0.copy(o.com),o.stelle(n),l2(this.r0,this.c0,o.r,o.com,o.m,o.n,e,this.h),o.traegheit(this.I);let h=a[0].copy(this.L).applyQuaternion(this.tq.copy(this.q).invert()).sub(this.h);u2(this.I,h,this.w);let g=this.w.length();if(g>1e-6){let t=this.tq.copy(this.q).multiply(new hn().setFromAxisAngle(a[1].copy(this.w).multiplyScalar(1/g),g*e/2));h.copy(this.L).applyQuaternion(t.invert()).sub(this.h),u2(this.I,h,this.w)}let _=this.w.length();_>1e-6&&this.q.multiply(this.tq.setFromAxisAngle(a[1].copy(this.w).multiplyScalar(1/_),_*e));let v=c.length();c.y-=t4*e,c.addScaledVector(c,-l.luftwiderstand*.8*v*e),s.addScaledVector(c,e),this.fuss.copy(s).sub(a[2].copy(o.com).applyQuaternion(this.q));let y=a[3].copy(this.w).applyQuaternion(this.q),b=a[4].set(0,1,0).applyQuaternion(this.q);u.winkel+=_*e,u.gier+=y.y*e,u.achse=(u.achse||0)+this.w.y*e,!u.unten&&b.y<-.25?(u.unten=!0,u.kopfueber++):u.unten&&b.y>.25&&(u.unten=!1);for(let t=0;t<2;t++)if(n[t?J.GRIFF_R:J.GRIFF_L]>.93&&o.griffAb[t]<.012){let n=u.griffe[u.griffe.length-1];this[`fest`+t]||(n={art:o.griffArt[t],hand:t,dauer:0},u.griffe.push(n),this.ereignisse.push({art:`griff`,name:n.art})),this[`fest`+t]=!0,n&&(n.dauer+=e)}else this[`fest`+t]=!1;this.#_()||this.gel.rails&&this.#u(e)||this.#s()}#s(){let{koerper:e,q:t,gel:n,t:r,p:i,v:a,k:o,kd:s}=this;if(this.luftZeit<.09)return;let c=this.fuss,l=0,u=0;for(let i=0;i<2;i++)for(let a of[-.8,0,.72]){let o=r[0].set(0,0,a).applyQuaternion(e.ski[i].q).add(e.ski[i].p).applyQuaternion(t).add(c),s=n.hoehe(o.x,o.z)-o.y;s>l&&(l=s,u=a)}for(let[i,a]of[[`Head`,.13],[`Hips`,.12],[`Chest`,.12],[`HandL`,.02],[`HandR`,.02]]){let o=r[0].copy(e.P[i]).applyQuaternion(t).add(c);if(n.hoehe(o.x,o.z)>o.y-a){if(i.startsWith(`Hand`))continue;return this.#v(this.#c())}}if(l<=0||u>0&&c.y-n.hoehe(c.x,c.z)>.4&&Math.abs(r[6].set(0,0,-1).applyQuaternion(t).y)<.6)return;let d=n.normale(c.x,c.z,r[5]),f=r[1].set(0,1,0).applyQuaternion(t),p=r[6].set(0,0,-1).applyQuaternion(t),m=r[7].set(1,0,0).applyQuaternion(t),h=Math.asin(X(p.dot(d),-1,1)),g=-Math.asin(X(m.dot(d),-1,1)),_=f.dot(d),v=r[8].copy(a).addScaledVector(d,-a.dot(d)),y=r[9].copy(p).addScaledVector(d,-p.dot(d)).normalize(),b=X(y.dot(v)/(v.length()||1),-1,1),x=Math.acos(Math.abs(b)),S=-a.dot(d),C=this.flug;C.landung={ep:h,rl:g,quer:x,stoss:S,lehne:o[J.LEHNE]-h,switch:b<0,wx:this.w.x,wy:this.w.y,tief:n.tiefe(c.x,c.z)};let w=+(this.luftZeit<.6&&!C.kopfueber);this.huepfer=w;let T=C.kopfueber&&C.salto||0;if(_<(w?.4:.55-.05*T)||Math.abs(h)>o4.schraeg[2]+.25*w+o4.schraegSalto*T||Math.abs(g)>o4.schraeg[w]+o4.schraegSalto*T)return this.#v(this.#c());if(!w&&x>o4.schraeg[3]&&v.length()>4)return this.#v(`Ski quer aufgesetzt`);let E=-this.w.x;this.f.copy(y),this.n.copy(d),this.ep=h,this.roll=g,this.rollD=X(-this.w.z,-9,9),this.gierD=r[3].copy(this.w).applyQuaternion(t).dot(d),s[J.LEHNE]+=E,this.nick0=Math.asin(X(y.y,-1,1)),this.nickD=0,this.sink=0,this.sinkD=Math.min(4,S*.8)*(C.landung.tief>.1?1:.1),this.druck=0,this.modus=`boden`,this.rand=null,this.hx0=null,this.last=1,this.bV=s[J.BEUGE],this.beugeAlt=o[J.BEUGE],this.bZ=o[J.BEUGE],this.pop=0,this.pruefe=.13,this.luecke=null,this.wS.copy(this.w),C.zeit=this.luftZeit,C.ende=!0,C.sauber=x<.3&&Math.abs(C.landung.lehne)<.32&&Math.abs(g)<.39,this.schraegL=Math.min(1,Math.max(Math.abs(g),Math.abs(h))/.35),this.gerade=!C.kopfueber&&Math.abs(C.gier)<.7,this.wackeln=C.sauber||w?0:.8,this.letzter=C,this.gelandet=0,this.ereignisse.push({art:`landung`,stoss:S,flug:C,sauber:C.sauber})}#c(){let e=this.gel.normale(this.fuss.x,this.fuss.z,this.t[5]);this.t[1].set(0,1,0).applyQuaternion(this.q);let t=this.t[6].set(0,0,-1).applyQuaternion(this.q),n=this.w.x,r=this.flug;if(r&&r.kopfueber&&r.unten)return`Zu wenig gedreht`;let i=t.dot(e);return Math.abs(this.t[7].set(1,0,0).applyQuaternion(this.q).dot(e))>Math.abs(i)?`Zu schräg gelandet`:r&&r.kopfueber?i>0==n>0?`Zu weit gedreht`:`Zu wenig gedreht`:i>0?`Zu weit nach hinten`:`Auf den Spitzen gelandet`}#l(e,t,n,r){let i=-n,a=this.v;if(this.ziele=null,a.z>-1)return!1;for(let n of this.gel.rails){if(i<n.s-34||i>n.ende)continue;let o=t-n.x,s=Math.abs(o);if(i<n.s-.6){if(s<(n.w>1?2:1.7)&&Math.abs(a.x)<2.5&&!this.but){let e=t4*Math.tan(this.roll),t=a.x+e*.28,n=o+a.x*.28+e*.04,i=this.pop>0||Math.abs(r.rx)>.3;this.ziele=i?X((-o/.5-a.x)*5/(t4*Math.max(1,this.last))-.9*this.roll,-.1,.1):X((-3.2*n-3.4*t)/t4,-.24,.24)}continue}let c=n.y(i)-this.S.y;if(i<n.s+1.2&&s<n.w+.3&&c<.3&&c>-.06&&Math.abs(a.x)<2.2&&(!(this.pop>0)||i>n.s-.15))return this.#f(n,i,!1),!0;if(i<n.s||c<.12||s>n.w+.2)continue;let l=-Math.sign(o||1)*a.x;if((l>3.2||i<n.s+.6&&c>.45&&a.z<-5)&&this.schutz<=0)return a.x*=-.3,this.#v(`${n.name} getroffen`),!0;let u=(n.w+.2-s)*Math.sign(o||1);this.p.x+=u*Math.min(1,e*14),l>0&&(a.x*=-.15)}return!1}#u(e){if(this.luftZeit<(this.flug?.vomRail?.12:.02))return!1;let t=this.fuss,n=-t.z;for(let r of this.gel.rails){if(n<r.s-.6||n>r.ende-.1)continue;let i=t.x-r.x,a=r.y(n),o=Math.abs(i);if(o>r.w+.6||t.y>a+.02||t.y<a-1.6)continue;let s=this.t[6].set(0,0,-1).applyQuaternion(this.q),c=this.t[1].set(0,1,0).applyQuaternion(this.q),l=Math.abs(s.x)/(Math.hypot(s.x,s.z)||1),u=o4.rail,d=this.v.y-r.steig(n)*-this.v.z;if(o<r.w+e4(u.fang[0],u.fang[1],l)&&t.y>a-.16-Math.max(0,-d)*e*2){if(d>.4&&t.y>a-.02)return!1;let e=r.steig(n),i=1/Math.hypot(1,e),o=c.y*i+c.z*e*i;return(Math.acos(X(o,-1,1))>u.schief[1]||Math.abs(Math.asin(X(s.x*0+s.y*i+s.z*e*i,-1,1)))>u.schief[0])&&this.schutz<=0?this.#v(`Zu schräg auf ${r.name===`Rail`?`das Rail`:r.name===`Box`?`die Box`:`den Container`}`):this.#f(r,n,!0),!0}if(!(n<r.s)&&t.y<a-.16&&o<r.w+.2){let t=-Math.sign(i||1)*this.v.x;if(t>3.2&&this.schutz<=0)return this.v.x*=-.3,this.#v(`${r.name} getroffen`),!0;this.p.x+=(r.w+.2-o)*Math.sign(i||1)*Math.min(1,e*14),t>0&&(this.v.x*=-.15)}}return!1}#d(e,t){let n=e.steig(t),r=1/Math.hypot(1,n);this.bt.set(0,n*r,-r),this.n.set(0,r,n*r)}#f(e,t,n){let{k:r,kd:i,t:a,q:o,v:s}=this,c=this.flug;this.bt||=new V,this.#d(e,t);let l=this.n,u=a[6].set(0,0,-1).applyQuaternion(o),d=a[7].set(1,0,0).applyQuaternion(o),f=Math.max(0,-s.dot(l)),p=n?Math.asin(X(u.dot(l),-1,1)):0,m=n?-Math.asin(X(d.dot(l),-1,1)):this.roll,h=u.addScaledVector(l,-u.dot(l)).normalize(),g=Math.atan2(-h.x,h.dot(this.bt));n&&(this.gierD=a[3].copy(this.w).applyQuaternion(o).dot(l),i[J.LEHNE]-=this.w.x*.4,this.rollD=X(-this.w.z*.4,-4,4),this.bV=i[J.BEUGE],this.beugeAlt=r[J.BEUGE],this.bZ=r[J.BEUGE],this.wS.copy(this.w)),this.ep=p,this.roll=m,this.schiene=e,this.railG=g,this.railZeit=0,this.railSeite=Math.abs(Math.sin(g))>.35?Math.sign(Math.sin(g)):-Math.sign(r[J.DREH]||this.gierD||0)||1,this.railRuhe=0,this.druck=0,this.sink=this.sinkD=0,this.but=null,this.butRest=0,this.luecke=null,n&&s.dot(l)<.4&&(this.pop=0),this.pruefe=0,this.last=1,this.hx0=null,this.wackeln=n?X(Math.max(Math.abs(m),Math.abs(p))*1.6-.2,0,.8):0;let _=n&&c&&!c.ende?Math.abs((c.gier||0)+(c.butter?c.butter.gier:0)):0;if(n&&c&&(c.zeit=this.luftZeit,c.ende=!0),this.railBuch={rail:e,name:e.name,auf:_,sprung:n,her:c&&n?c:null,switch:n&&c?!c.vomRail&&c.switch:this.rueckwaerts,gier:0,s0:t,s1:t,zeit:0,quer:0},n&&c?.rail?.rail===e&&this.luftZeit<.45){let e=c.rail;e.gier+=c.gier||0,this.railBuch=e,e.ende=void 0}this.modus=`rail`,this.ereignisse.push({art:`rail`,stoss:f,name:e.name,bauart:e.art,luft:n})}#p(e,t){let{k:n,kd:r,ziel:i,t:a,n:o,f:s,v:c,p:l,koerper:u}=this,d=o4,f=d.rail,p=this.schiene,m=this.railBuch;this.railZeit+=e,m.zeit+=e;let h=a[2].copy(u.com).applyQuaternion(this.q),g=-(l.z-h.z);if(g>p.ende||g<p.s-.9)return this.#m(t,g>p.ende);this.#d(p,g);let _=this.bt,v=Math.abs(c.z),y=(p.ende-g)/Math.max(1,v);m.s1=g,this.S.set(p.x,p.y(g),-g);let b=a[3].subVectors(l,this.S).dot(o),x=h.dot(o),S=!1;if(this.luecke===null&&(this.luecke=b-x),this.luecke){let t=this.luecke;this.luecke=t>0?Math.max(0,t+Math.min(-.8,c.dot(o))*e):Math.min(0,t+3*e),b-=this.luecke,S=t>.004}let C=X(n[J.BEUGE]-(b-x)/.36,-.3,1.3),w=X((C-this.beugeAlt)/e,-40,40);this.beugeAlt=C,this.bV+=(w-this.bV)*Math.min(1,e*90),(this.ladung-this.ladung0)/e<-2.5&&this.ladung0>.12&&(this.pop=.34),this.pop=Math.max(0,this.pop-e),this.ladung>this.ladung0+1e-4&&(this.pop=0);let T=this.pop>0?-.16:e4(d.stand+.1,d.hocke,this.ladung);this.bZ+=X(T-this.bZ,-14*e,9*e);let E=t4*o.y+.36*(250*(C-this.bZ)+(this.pop>0?12:this.bV>0?26:38)*this.bV);if(E=S?0:X(E,0,t4*(this.bV>0?d.beinHalt:d.beinKraft)),C>1.08){let e=-c.dot(o);if(e>0&&(E=Math.max(E,90)),e>d.hart[0]&&this.schutz<=0)return this.#v(`Zu hart gelandet`)}this.last=e4(this.last,E/t4,Math.min(1,e*60));let D=E/t4,ee=a[4].set(0,-9.81,0).addScaledVector(o,E),O=c.length()||1;ee.addScaledVector(c,-(f.reib*t4*D*(t.brems?2.5:1)/O+d.luftwiderstand*O)),ee.x=0;let k=Math.abs(Math.sin(this.railG)),A=l.x-p.x,te=e4(p.w+.1,.32,p.w>1?0:k),ne=p.w>1?X(A,-p.w+.25,p.w-.25):0,j=ne+X(2.6*(A-ne)+.85*c.x-.5*t.lx*Math.abs(t.lx)*(p.w>1?3:1),-te,te);if(ee.x+=t4*(A-j)*Math.min(1,D)-0,p.w>1&&(ee.x-=c.x*3*k),!S&&Math.abs(A)>te+.14+(p.w>1?p.w-.3:0))return this.#m(t,!1);c.addScaledVector(ee,e),l.addScaledVector(c,e);let re=Math.abs(t.rx)>.15,ie=this.railG,M=Math.PI/2,N;this.railRuhe=re?0:this.railRuhe+e;let ae=(e,t,n)=>n+Math.round((e-n)/t)*t,oe=ie+this.gierD*.12;if(re)N=-f.dreh[0]*t.rx*(.6+.4*Math.abs(t.rx));else{let e=y<.26||this.pop>0,t;if(e){let e=(ie%(2*Math.PI)+2*Math.PI)%(2*Math.PI);t=ie+(e>Math.PI*.5+.25&&e<Math.PI*1.5-.25?Math.PI-e:e>Math.PI?2*Math.PI-e:-e)}else t=p.eben?ae(oe,M,0):Math.abs(Math.sin(ie))<.3?ae(ie,Math.PI,0)+this.railSeite*M:ae(oe,Math.PI,M);N=e?X((t-ie)/(y+1.15*this.#i(p.x,p.y(p.ende),-p.ende,0,p.steig(p.ende)*v+(this.pop>0?2.4:0),-v)[0]),-3.8,3.8):X((t-ie)*9,-5,5)}this.gierD+=X((N-this.gierD)*14,-f.dreh[1],f.dreh[1])*e*Math.min(1.2,.3+D);let se=this.gierD*e;this.railG+=se,m.gier+=se,k>.6&&(m.quer+=e),s.copy(_).applyAxisAngle(o,this.railG);let ce=a[7].crossVectors(s,o),le=X(A-ne,-.4,.4)/.9,ue=Math.min(1,e*22);if(this.ep){let e=this.ep*ue;this.ep-=e,n[J.LEHNE]-=e,Math.abs(this.ep)<1e-4&&(this.ep=0)}i[J.LEHNE]=le*s.x+.1*t.ly*(1-k),r[J.LEHNE]=u4(n[J.LEHNE],r[J.LEHNE],i[J.LEHNE],11,90,e),n[J.LEHNE]+=r[J.LEHNE]*e;let de=le*ce.x*.7;if(this.rollD=u4(this.roll,this.rollD,de,14,160,e),this.roll+=this.rollD*e,Math.abs(n[J.LEHNE])>.8&&this.schutz<=0)return this.#v(`Auf dem Rail das Gleichgewicht verloren`);i[J.DREH]=X(-.95*Math.sin(this.railG)-.55*t.rx,-1.3,1.3),r[J.DREH]=u4(n[J.DREH],r[J.DREH],i[J.DREH],10,70,e),n[J.DREH]+=r[J.DREH]*e,i[J.BUECK]=.08+.12*t.ry,r[J.BUECK]=u4(n[J.BUECK],r[J.BUECK],i[J.BUECK],10,55,e),n[J.BUECK]+=r[J.BUECK]*e,i[J.SEITE]=X(-le*ce.x*.6,-.35,.35),r[J.SEITE]=u4(n[J.SEITE],r[J.SEITE],i[J.SEITE],8,40,e),n[J.SEITE]+=r[J.SEITE]*e,i[J.ARME]=-.42-.4*this.wackeln+.3*this.ladung,i[J.GRIFF_L]=i[J.GRIFF_R]=0,i[J.HUEFTE]=0,i[J.WEITE]=e4(-.3,.42,k),i[J.LUFT]=0,i[J.KANTE]=0,this.#g(e,!1),this.#h(e,9),this.wackeln=Math.max(0,this.wackeln-e*.9),r[J.BEUGE]=this.bV,n[J.BEUGE]=X(C,-.02,1.05),n[J.KANTE]*=1-Math.min(1,e*30),r[J.KANTE]=0,this.q0.copy(this.q),this.#t(),u.stelle(n),this.tq.copy(this.q0).invert().multiply(this.q);let fe=2/e*(this.tq.w<0?-1:1);if(a[6].set(this.tq.x*fe,this.tq.y*fe,this.tq.z*fe),this.wS.lerp(a[6],Math.min(1,e*40)),this.fuss.copy(l).sub(a[2].copy(u.com).applyQuaternion(this.q)),!S&&this.railZeit>.08&&(C<-.02||this.bV<-11.5))return this.#m(t,!1)}#m(e,t){let n=this.railBuch;this.hol=Math.max(this.hol,.5*Math.abs(e.rx)),n.ende=t,n.switchEnde=Math.cos(this.railG)<0;let r=this.bt.clone();this.wS.x*=.4,this.wS.z*=.4,this.k[J.KANTE]=0,this.rand=null,this.hx0=null,this.#a(e,r),this.flug.rail=n,this.luftZeit=this.pop>0?0:.03,this.schiene=null,this.gelandet=void 0,n.zeit>.15&&this.ereignisse.push({...n,art:`railende`})}#h(e,t){let{k:n,kd:r,ziel:i}=this;for(let a of[J.ARME,J.GRIFF_L,J.GRIFF_R,J.HUEFTE,J.WEITE,J.LUFT,J.FASS,J.HOCH,...this.modus===`luft`?[J.KANTE]:[]])r[a]=u4(n[a],r[a],i[a],a===J.GRIFF_L||a===J.GRIFF_R?13:a===J.HOCH&&this.modus===`boden`?15:a===J.FASS||a===J.HOCH?7.2:t,90,e),n[a]+=r[a]*e;this.modus===`boden`&&(n[J.SEITE]+=(r[J.SEITE]=u4(n[J.SEITE],r[J.SEITE],i[J.SEITE],8,40,e))*e)}#g(e,t){let{k:n,kd:r,ziel:i,t:a,v:o,koerper:s}=this,c=a[9].copy(o);c.lengthSq()<1&&c.copy(this.f),c.normalize(),t?c.y-=.35:c.y=Math.max(c.y,-.45),c.applyQuaternion(this.tq.copy(this.q).multiply(s.Q.Chest).invert());let l=Math.atan2(-c.x,-c.z),u=Math.atan2(c.y,Math.hypot(c.x,c.z));if(t){let e=X(this.w.y*.22,-.85,.85),t=a4(1,2.4,Math.abs(l));l=e4(l,e,Math.max(t,a4(1.5,4,Math.abs(this.w.y))*.75)),u=e4(u,this.w.x>2?.4:-.15,Math.max(t,a4(1.5,3.5,Math.abs(this.w.x))))}if(t&&this.flug?.salto){let e=Math.atan2(-c.x,-c.z),t=Math.atan2(c.y,Math.hypot(c.x,c.z)),n=a4(1.7,.9,Math.abs(e))*a4(1.35,.75,Math.abs(t)),r=a4(1,2.4,Math.abs(this.w.x)),i=this.flug.salto*r;l=e4(l,e*n,i),u=e4(u,e4(this.w.x>0?.5:-.6,t,n),i)}!t&&Math.abs(l)>1.9&&(l=+Math.sign(n[J.KOPF_GIER]||l)),i[J.KOPF_GIER]=X(l,-1,1),i[J.KOPF_NICK]=X(u,-.6,.5);for(let t of[J.KOPF_GIER,J.KOPF_NICK])r[t]=u4(n[t],r[t],i[t],8,60,e),n[t]+=r[t]*e}#_(){if(!this.baeume||this.schutz>0)return!1;let e=this.p;for(let t of this.baeume(e.x,e.z)){let n=e.x-t.x,r=e.z-t.z,i=t.r+.28;if(n*n+r*r<i*i&&e.y-t.y<t.h){let e=Math.hypot(n,r)||1,i=(this.v.x*n+this.v.z*r)/e;if(i<0&&(this.v.x-=1.35*i*n/e,this.v.z-=1.35*i*r/e),this.modus!==`sturz`)return this.#v((t.art||`Baum`)+` getroffen`),!0}}return!1}#v(e){this.modus===`boden`&&this.w.copy(this.wS),this.w.length()>14&&this.w.setLength(14),this.modus=`sturz`,this.grund=e,this.sturzZeit=0;let t=this.tempo,n=this.flug&&!this.flug.ende?this.flug:null;this.puppe.start(this),this.ereignisse.push({art:`sturz`,grund:e,tempo:t,flug:n})}#y(e){this.sturzZeit+=e;let t=this.puppe;t.schritt(e,this,this.baeume),t.schreibe(this);for(let e of t.aufpraelle.splice(0))this.ereignisse.push({art:`aufprall`,...e})}},f4=(e,t,n)=>Math.min(n,Math.max(t,e)),p4=.13;function m4(e,t,n){let r=Math.hypot(e,t);if(r<p4){n[0]=n[1]=0;return}let i=Math.min(1,(r-p4)/.83),a=i*(.55+.45*i)/r;n[0]=e*a,n[1]=-t*a}var h4=class{constructor(){this.e={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,lb:!1,rb:!1,brems:!1},this.taste=new Set,this.neu=new Set,this.pad=null,this.art=`tastatur`,this.alt=[],this.a=[0,0],this.b=[0,0],this.t={lx:0,ly:0,rx:0,ry:0,lt:0,rt:0},addEventListener(`keydown`,e=>{e.metaKey||e.ctrlKey||(e.repeat||this.neu.add(e.code),this.taste.add(e.code),this.art=`tastatur`,/^(Arrow|Space|Tab)/.test(e.code)&&e.preventDefault())}),addEventListener(`keyup`,e=>this.taste.delete(e.code)),addEventListener(`blur`,()=>this.taste.clear())}lies(e){let t=this.taste,n=(...e)=>+!!e.some(e=>t.has(e)),r=this.t,i=this.e,a={},o=(t,n,i,a)=>{let o=Math.abs(n)>Math.abs(r[t])||n*r[t]<0?i:a;r[t]+=f4(n-r[t],-o*e,o*e)};{let t=n(`KeyD`)-n(`KeyA`),i=t*r.lx<0||!t?8:Math.abs(r.lx)<.42?4.2:.8;r.lx+=f4(t-r.lx,-i*e,i*e)}o(`ly`,n(`KeyW`)-n(`KeyS`),7,9),o(`rx`,n(`ArrowRight`)-n(`ArrowLeft`),11,9),o(`ry`,n(`ArrowUp`)-n(`ArrowDown`),11,9),o(`lt`,n(`Space`),6,24),r.rt=r.lt;for(let[e,t]of[[`neustart`,`KeyR`],[`marke`,`KeyM`],[`hilfe`,`KeyH`],[`pause`,`Escape`],[`ton`,`KeyT`],[`vor`,`KeyN`],[`zurueck`,`KeyB`],[`lift`,`KeyL`],[`aus`,`Space`],[`aus`,`Enter`]])this.neu.has(t)&&(a[e]=!0);this.neu.clear();let s=null;for(let e of navigator.getGamepads?.()||[])if(e&&e.connected&&e.mapping===`standard`){s=e;break}if(!s){for(let e of navigator.getGamepads?.()||[])if(e&&e.connected&&e.axes.length>=4){s=e;break}}this.pad=s;let c=[0,0],l=[0,0],u=0,d=0,f=!1,p=!1,m=!1;if(s){m4(s.axes[0],s.axes[1],c),m4(s.axes[2],s.axes[3],l);let e=e=>s.buttons[e]?.value||0,t=e=>!!s.buttons[e]?.pressed,n=e=>t(e)&&!this.alt[e];u=f4((e(6)-.04)/.92,0,1),d=f4((e(7)-.04)/.92,0,1),f=t(4),p=t(5),m=t(1),n(3)&&(a.neustart=!0),n(12)&&(a.marke=!0),n(15)&&(a.vor=!0),n(14)&&(a.zurueck=!0),n(0)&&(a.ok=a.aus=!0),n(2)&&(a.lift=!0),n(9)&&(a.pause=!0),n(8)&&(a.hilfe=!0),this.alt=s.buttons.map(e=>e.pressed),(Math.hypot(...c)+Math.hypot(...l)+u+d>.2||this.alt.some(Boolean))&&(this.art=`controller`)}let h=(e,t)=>Math.abs(e)>Math.abs(t)?e:t;return i.lx=h(c[0],r.lx),i.ly=h(c[1],r.ly),i.rx=h(l[0],r.rx),i.ry=h(l[1],r.ry),i.lt=Math.max(u,r.lt),i.rt=Math.max(d,r.rt),i.lb=f||!!n(`KeyQ`),i.rb=p||!!n(`KeyE`),i.brems=m||!!n(`ShiftLeft`,`ShiftRight`),a}rumpeln(e,t,n){let r=this.pad?.vibrationActuator;r?.playEffect&&this.art===`controller`&&r.playEffect(`dual-rumble`,{duration:n,strongMagnitude:f4(e,0,1),weakMagnitude:f4(t,0,1)}).catch(()=>{})}},g4=180/Math.PI;function _4(e,t){let n=(e,t)=>Math.round(Math.abs(e)*g4/t)*t,r=e.sprung?n(e.auf,90):0,i=n(e.gier,180),a=[];if(e.sprung&&e.her?.kopfueber?a.push(`Salto auf`):r>=180&&a.push(`${r} auf`),e.quer>.2||!v4.test(e.name)?a.push(e.name===`Rail`?`Railslide`:e.name===`Box`?`Boxslide`:`Containerslide`):a.push(e.name===`Rail`?`Rail`:e.name===`Box`?`Box gerade`:`Container`),i>=180&&Math.abs(e.gier)*g4>240&&a.push(`${i} gewechselt`),t){let e=n(t.gier||0,90);t.kopfueber?a.push(`Salto ab`):e>=180&&a.push(`${e} ab`);let r=[...new Set(t.griffe.filter(e=>e.dauer>.18).map(e=>my[e.art].name))];a.push(...r)}return(e.switch?`Switch `:``)+a.join(`, `)}var v4=/Box|Container/;function y4(e,t){if(!e)return``;let n=e.butter&&e.butter.zeit>.25?e.butter:null,r=n?n.switch:e.switch,i=n?Math.abs(n.gier):0,a=(Math.abs(e.winkel||0)+i)*g4,o=Math.abs((e.gier||0)+(n?n.gier:0))*g4,s=e.kopfueber,c=Math.abs(e.nick),l=Math.abs(e.dreh),u=e.nick>0!=!!e.switch,d=[...new Set(e.griffe.filter(e=>e.dauer>.18).map(e=>my[e.art].name))],f=[],p=0,m=``;if(s&&l<.2*c)m=(s>1?[``,``,`Doppelter `,`Dreifacher `][Math.min(3,s)]:``)+(u?`Rückwärtssalto`:`Vorwärtssalto`),s>1&&(m=m.replace(`salto`,`salto`));else{let n=Math.round((s?a:o)/180);if(t&&e.landung){let t=e.landung.switch!==r;if(n%2==1!==t){let e=(s?a:o)/180;n+=e>n?1:-1}}p=Math.max(0,n)*180,s?m=(l>c?u?`Cork`:`Bio`:u?`Rodeo`:`Misty`)+` `+Math.max(p,360):p&&(m=String(p)),s>1&&(m=`Double `+m)}return r&&(m||d.length||n)&&f.push(`Switch`),n&&f.push(n.nase?`Nosebutter`:`Tailbutter`),m&&f.push(m),f.push(...d),f.length?f.join(` `):t&&e.zeit>.7?`Gerader Sprung`:``}var b4=`M.34 0Q.68 0 .68 .34L.68 .66Q.68 1 .34 1Q0 1 0 .66L0 .34Q0 0 .34 0Z`,x4=`M0 1L0 0L.36 0Q.64 0 .64 .28Q.64 .56 .36 .56L0 .56`,S4={A:`M0 1L.36 0L.72 1M.13 .66L.59 .66`,B:`M0 .48L.34 .48Q.58 .48 .58 .24Q.58 0 .34 0L0 0L0 1L.36 1Q.64 1 .64 .74Q.64 .48 .36 .48`,C:`M.64 .22Q.62 0 .34 0Q0 0 0 .34L0 .66Q0 1 .34 1Q.62 1 .64 .78`,D:`M0 0L0 1L.3 1Q.66 1 .66 .64L.66 .36Q.66 0 .3 0Z`,E:`M.56 0L0 0L0 1L.56 1M0 .49L.48 .49`,F:`M.56 0L0 0L0 1M0 .5L.46 .5`,G:`M.64 .22Q.62 0 .34 0Q0 0 0 .34L0 .66Q0 1 .34 1Q.66 1 .66 .68L.66 .54L.38 .54`,H:`M0 0L0 1M.64 0L.64 1M0 .5L.64 .5`,I:`M0 0L0 1`,J:`M.46 0L.46 .7Q.46 1 .22 1Q0 1 0 .74`,K:`M0 0L0 1M.6 0L0 .6M.2 .41L.64 1`,L:`M0 0L0 1L.54 1`,M:`M0 1L0 0L.4 .62L.8 0L.8 1`,N:`M0 1L0 0L.64 1L.64 0`,O:b4,P:x4,Q:b4+`M.42 .72L.72 1.04`,R:x4+`M.32 .56L.66 1`,S:`M.6 .2Q.58 0 .31 0Q.02 0 .02 .25Q.02 .46 .31 .5Q.62 .54 .62 .76Q.62 1 .31 1Q.02 1 0 .8`,T:`M0 0L.64 0M.32 0L.32 1`,U:`M0 0L0 .66Q0 1 .33 1Q.66 1 .66 .66L.66 0`,V:`M0 0L.35 1L.7 0`,W:`M0 0L.24 1L.5 .3L.76 1L1 0`,X:`M0 0L.66 1M.66 0L0 1`,Y:`M0 0L.34 .52L.68 0M.34 .52L.34 1`,Z:`M0 0L.6 0L0 1L.62 1`,0:`M.3 0Q.6 0 .6 .34L.6 .66Q.6 1 .3 1Q0 1 0 .66L0 .34Q0 0 .3 0Z`,1:`M0 .2L.24 0L.24 1`,2:`M.02 .24Q.04 0 .3 0Q.58 0 .58 .26Q.58 .46 .34 .66L0 1L.6 1`,3:`M.02 .18Q.06 0 .3 0Q.56 0 .56 .24Q.56 .48 .28 .48Q.6 .48 .6 .74Q.6 1 .3 1Q.02 1 0 .8`,4:`M.46 1L.46 0L0 .7L.62 .7`,5:`M.54 0L.08 0L.04 .46Q.16 .38 .31 .38Q.6 .38 .6 .69Q.6 1 .3 1Q.04 1 0 .82`,6:`M.54 .14Q.46 0 .32 0Q0 0 0 .5L0 .7Q0 1 .3 1Q.6 1 .6 .72Q.6 .44 .32 .44Q.06 .44 0 .66`,7:`M0 0L.58 0L.2 1`,8:`M.3 .48Q.04 .48 .04 .24Q.04 0 .3 0Q.56 0 .56 .24Q.56 .48 .3 .48Q0 .48 0 .74Q0 1 .3 1Q.6 1 .6 .74Q.6 .48 .3 .48Z`,9:`M.06 .86Q.14 1 .28 1Q.6 1 .6 .5L.6 .3Q.6 0 .3 0Q0 0 0 .28Q0 .56 .28 .56Q.54 .56 .6 .34`,"-":`M0 .54L.36 .54`,".":`M0 .96L.03 .96`,",":`M.08 .92L0 1.14`,"!":`M0 0L0 .64M0 .96L.03 .96`,"?":`M0 .2Q.02 0 .28 0Q.54 0 .54 .24Q.54 .42 .28 .54L.28 .66M.28 .96L.31 .96`,"'":`M0 0L0 .22`,"+":`M0 .54L.5 .54M.25 .29L.25 .79`,"/":`M0 1.05L.42 -.05`,":":`M0 .3L.03 .3M0 .86L.03 .86`,"&":`M.66 1L.12 .3Q.04 0 .27 0Q.5 0 .47 .2Q.44 .36 .2 .48Q0 .58 0 .76Q0 1 .27 1Q.54 1 .62 .58`,"#":`M.2 0L.1 1M.52 0L.42 1M0 .32L.64 .32M-.02 .68L.62 .68`,"*":`M.25 0L.25 .5M.03 .12L.47 .38M.47 .12L.03 .38`};for(let[e,t,n]of[[`Ä`,`A`,.36],[`Ö`,`O`,.34],[`Ü`,`U`,.33]])S4[e]=S4[t]+`M${n-.17} -.24L${n-.14} -.24M${n+.14} -.24L${n+.17} -.24`;S4.ß=S4.S;var C4={tempo:{name:`Tempo`,b:1.3,d:.235,schraeg:.3,luft:.14,ecke:`kante`,schnitt:[.36,.045]},turm:{name:`Turm`,b:.6,d:.19,schraeg:0,luft:.09,ecke:`block`},blase:{name:`Blase`,b:1.12,d:.33,schraeg:0,luft:-.03,ecke:`rund`,cap:`round`,blase:!0,wackel:.05},zacke:{name:`Zacke`,b:1.05,d:.2,schraeg:.12,luft:.1,ecke:`kante`,spitz:!0,wackel:.06},neon:{name:`Neon`,b:1.1,d:.2,schraeg:0,luft:.16,ecke:`rund`,cap:`round`,hohl:!0},schablone:{name:`Schablone`,b:.86,d:.21,schraeg:0,luft:.12,ecke:`block`,steg:!0},gotik:{name:`Gotik`,b:.74,d:.25,schraeg:0,luft:.13,ecke:`kante`,feder:.75},pinsel:{name:`Pinsel`,b:1.05,d:.19,schraeg:.26,luft:.07,ecke:`rund`,feder:.9,auslauf:!0,wackel:.03},filzer:{name:`Filzer`,b:1,d:.1,schraeg:.1,luft:.1,ecke:`rund`,cap:`round`,wackel:.07},schlicht:{name:`Schlicht`,b:1,d:.14,schraeg:0,luft:.24,ecke:`rund`}},w4=Object.keys(C4),T4=(e,t)=>{let n=Math.sin(e*91.7+t*47.3)*9731.13;return n-Math.floor(n)-.5},E4=new Map;function e3(e,t,n,r=``,i=160){let a=[e,t,n,r,i].join(`|`);if(E4.has(a))return E4.get(a);E4.size>80&&E4.clear();let o=C4[t]||C4.schlicht,s=[],c=[...e.toUpperCase()],l=0;c.forEach((e,n)=>{if(!S4[e]){l+=.42*o.b;return}let r=function(e,t){let n=[],r=null,i=0,a=0;for(let[,o,s]of e.matchAll(/([MLQZ])([^MLQZ]*)/g)){let e=(s.match(/-?\d*\.?\d+/g)||[]).map(Number);if(o===`M`)n.push(r=[[e[0],e[1]]]);else if(o===`L`)r.push([e[0],e[1]]);else if(o===`Z`){r.zu=!0;let e=r[0],t=r[r.length-1];Math.hypot(e[0]-t[0],e[1]-t[1])<1e-6&&r.pop();continue}else{let[n,o,s,c]=e,l=(e,t,n)=>e+(t-e)*n;if(t===`rund`)for(let e=1;e<=8;e++){let t=e/8,l=1-t;r.push([l*l*i+2*l*t*n+t*t*s,l*l*a+2*l*t*o+t*t*c])}else{let e=t===`block`?.72:.42;r.push([l(i,n,e),l(a,o,e)],[l(s,n,e),l(c,o,e)],[s,c])}}let c=r[r.length-1];[i,a]=c}return n}(S4[e],o.ecke),i=Math.max(0,...r.flat().map(e=>e[0]))*o.b,a=(o.wackel||0)*T4(n,1),c=(o.wackel||0)*1.2*T4(n,2),u=Math.cos(c),d=Math.sin(c);for(let e of r)e.forEach((e,r)=>{let s=e[0]*o.b+(o.wackel&&t===`filzer`?.03*T4(n*7+r,3):0)-i/2,c=e[1]-.5;[s,c]=[s*u-c*d,s*d+c*u],c+=.5+a,e[0]=l+i/2+s+(1-c)*o.schraeg,e[1]=c}),e.nr=n,s.push(e);l+=i+o.d+o.luft});let u=o.d*.8+(r?.14:.05),d=s.flat().map(e=>e[0]),f=s.flat().map(e=>e[1]),p=Math.min(0,...d)-u,m=Math.max(.1,...d)+u,h=Math.min(0,...f)-u,g=Math.max(1,...f)+u,_=()=>{let e=document.createElement(`canvas`);e.width=Math.max(2,Math.ceil((m-p)*i)),e.height=Math.ceil((g-h)*i);let t=e.getContext(`2d`);return t.setTransform(i,0,0,i,-p*i,-h*i),t.lineCap=o.cap||`butt`,t.lineJoin=o.cap?`round`:`miter`,t.miterLimit=3,[e,t]},v=(e,t)=>{e.beginPath(),t.forEach((t,n)=>n?e.lineTo(...t):e.moveTo(...t)),t.zu&&e.closePath()},y=(e,t,n,r=0)=>{e.strokeStyle=e.fillStyle=n;let i=o.d+r;if(o.feder){let n=t.zu?[...t,t[0]]:t,a=0,s=n.map((e,t)=>a+=t?Math.hypot(e[0]-n[t-1][0],e[1]-n[t-1][1]):0),c=e=>{let t=o.auslauf?Math.min(1,.35+3*s[e]/a)*Math.min(1,.12+2.4*(1-s[e]/a)):1;return[Math.cos(o.feder)*i/2*t,-Math.sin(o.feder)*i/2*t]};e.lineWidth=.035+r,e.lineJoin=`round`;for(let t=0;t<n.length-1;t++){let r=n[t],i=n[t+1],a=c(t),o=c(t+1);e.beginPath(),e.moveTo(r[0]+a[0],r[1]+a[1]),e.lineTo(i[0]+o[0],i[1]+o[1]),e.lineTo(i[0]-o[0],i[1]-o[1]),e.lineTo(r[0]-a[0],r[1]-a[1]),e.closePath(),e.fill(),e.stroke()}}else if(v(e,t),e.lineWidth=i,e.stroke(),o.spitz&&!t.zu)for(let[n,r]of[[t[0],t[1]],[t[t.length-1],t[t.length-2]]]){let t=Math.hypot(n[0]-r[0],n[1]-r[1])||1,a=(n[0]-r[0])/t,o=(n[1]-r[1])/t,s=i/2;e.beginPath(),e.moveTo(n[0]-o*s-a*.01,n[1]+a*s-o*.01),e.lineTo(n[0]+a*i*.95-o*s*.6,n[1]+o*i*.95+a*s*.6),e.lineTo(n[0]+o*s-a*.01,n[1]-a*s-o*.01),e.fill()}},[b,x]=_();if(o.blase){let e=r||`#15171b`;for(let t=0;t<c.length;t++){let r=s.filter(e=>e.nr===t);r.forEach(t=>y(x,t,e,.1)),r.forEach(e=>y(x,e,n,-.02)),x.save(),x.globalAlpha=.6,x.strokeStyle=`#fff`,x.lineWidth=.035,x.lineCap=`round`,r.slice(0,1).forEach(e=>{x.beginPath(),e.slice(0,2).forEach((t,n)=>n?x.lineTo(e[0][0]-.07+(t[0]-e[0][0])*.45,e[0][1]-.05+(t[1]-e[0][1])*.45):x.moveTo(t[0]-.07,t[1]-.05)),x.stroke()}),x.restore()}}else{let[e,t]=_();if(s.forEach(e=>y(t,e,n)),o.hohl&&(t.globalCompositeOperation=`destination-out`,s.forEach(e=>y(t,e,`#000`,-.085)),t.globalCompositeOperation=`source-over`,s.forEach(e=>y(t,e,n,-.165))),o.steg||o.schnitt){if(t.globalCompositeOperation=`destination-out`,t.fillStyle=`#000`,o.schnitt)for(let e of[o.schnitt[0],o.schnitt[0]+.16])t.fillRect(p,e,m-p,o.schnitt[1]);if(o.steg)for(let e=0;e<c.length;e++){let n=s.filter(t=>t.nr===e).flat();if(!n.length||!/[ABCDGOPQRSU0235689&ÄÖÜ]/.test(c[e]))continue;let r=Math.min(...n.map(e=>e[0])),i=Math.max(...n.map(e=>e[0]));t.fillRect((r+i)/2-.035,-.2,.07,1.4)}}r&&s.forEach(e=>y(x,e,r,.12)),x.setTransform(1,0,0,1,0,0),x.drawImage(e,0,0)}let S={bild:b,b:b.width,h:b.height};return E4.set(a,S),S}var t3=(e,t,n,r=0)=>{let i=[];for(let a=0;a<e*2;a++){let o=a%2?n:t,s=a/e*Math.PI+r;i.push([.5+Math.sin(s)*o,.5-Math.cos(s)*o])}return i},n3={stern:{name:`Stern`,m:(e,t,n)=>r3(e,t3(5,.5,.21),t,n)},blitz:{name:`Blitz`,m:(e,t,n)=>r3(e,[[.62,0],[.18,.56],[.46,.56],[.34,1],[.84,.38],[.54,.38]],t,n)},berg:{name:`Berg`,m:(e,t,n)=>{r3(e,[[0,.9],[.38,.12],[.55,.46],[.68,.28],[1,.9]],t,n),r3(e,[[.38,.12],[.27,.35],[.34,.42],[.4,.34],[.47,.42],[.5,.36]],n||`#fff`)}},kristall:{name:`Kristall`,m:(e,t,n)=>{for(let[r,i]of n?[[n,.13],[t,.06]]:[[t,.075]]){e.strokeStyle=r,e.lineWidth=i,e.lineCap=`round`;for(let t=0;t<6;t++)e.save(),e.translate(.5,.5),e.rotate(t*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-.44),e.moveTo(-.13,-.38),e.lineTo(0,-.25),e.lineTo(.13,-.38),e.stroke(),e.restore()}}},auge:{name:`Auge`,m:(e,t,n)=>{e.beginPath(),e.moveTo(0,.5),e.quadraticCurveTo(.5,.02,1,.5),e.quadraticCurveTo(.5,.98,0,.5),e.fillStyle=n||`#fff`,e.fill(),e.lineWidth=.06,e.strokeStyle=t,e.stroke(),e.fillStyle=t,e.beginPath(),e.arc(.5,.5,.2,0,7),e.fill(),e.fillStyle=n||`#fff`,e.beginPath(),e.arc(.56,.44,.06,0,7),e.fill()}},flamme:{name:`Flamme`,m:(e,t,n)=>{for(let[r,i,a]of[[t,1,0],[n||`#ffd23e`,.55,.42]])e.save(),e.translate(.5,a),e.scale(i,i),e.beginPath(),e.moveTo(.06,0),e.bezierCurveTo(.12,.3,.4,.4,.34,.72),e.bezierCurveTo(.3,.94,.14,1,0,1),e.bezierCurveTo(-.24,1,-.38,.82,-.34,.6),e.bezierCurveTo(-.32,.46,-.24,.42,-.2,.28),e.bezierCurveTo(-.12,.36,-.1,.42,-.08,.5),e.bezierCurveTo(.04,.36,.1,.2,.06,0),e.fillStyle=r,e.fill(),e.restore()}},herz:{name:`Herz`,m:(e,t,n)=>{e.beginPath(),e.moveTo(.5,.95),e.bezierCurveTo(-.25,.42,.1,-.08,.5,.26),e.bezierCurveTo(.9,-.08,1.25,.42,.5,.95),e.fillStyle=t,e.fill(),n&&(e.strokeStyle=n,e.lineWidth=.06,e.stroke())}},sonne:{name:`Sonne`,m:(e,t,n)=>{r3(e,t3(12,.5,.33),t,n),e.fillStyle=n||`#fff`,e.beginPath(),e.arc(.5,.5,.22,0,7),e.fill()}},gesicht:{name:`Gesicht`,m:(e,t,n)=>{let r=n||`#15171b`;e.fillStyle=t,e.beginPath(),e.arc(.5,.5,.48,0,7),e.fill(),e.strokeStyle=r,e.lineWidth=.06,e.lineCap=`round`,e.beginPath(),e.arc(.5,.52,.27,.35,2.8),e.stroke();for(let t of[.34,.66])e.beginPath(),e.moveTo(t-.06,.32),e.lineTo(t+.06,.44),e.moveTo(t+.06,.32),e.lineTo(t-.06,.44),e.stroke()}},pilz:{name:`Pilz`,m:(e,t,n)=>{e.fillStyle=n||`#f4ead6`,e.beginPath(),e.roundRect(.36,.5,.28,.46,.1),e.fill(),e.fillStyle=t,e.beginPath(),e.moveTo(.02,.58),e.bezierCurveTo(.02,-.12,.98,-.12,.98,.58),e.quadraticCurveTo(.5,.7,.02,.58),e.fill(),e.fillStyle=`#fff`;for(let[t,n,r]of[[.32,.3,.09],[.62,.2,.07],[.74,.44,.08],[.48,.48,.05]])e.beginPath(),e.arc(t,n,r,0,7),e.fill()}}};function r3(e,t,n,r){e.beginPath(),t.forEach((t,n)=>n?e.lineTo(...t):e.moveTo(...t)),e.closePath(),r&&(e.strokeStyle=r,e.lineWidth=.12,e.lineJoin=`round`,e.stroke()),e.fillStyle=n,e.fill()}function i3(e,t,n=``,r=160){let i=[`*`,e,t,n,r].join(`|`);if(E4.has(i))return E4.get(i);let a=document.createElement(`canvas`);a.width=a.height=Math.ceil(r*1.2);let o=a.getContext(`2d`);o.setTransform(r,0,0,r,.1*r,.1*r),n3[e].m(o,t,n);let s={bild:a,b:a.width,h:a.height};return E4.set(i,s),s}var a3={hoodie:`Hoodie`,jacke:`Jacke`,anorak:`Anorak`,daune:`Daunenjacke`,hemd:`Holzfällerhemd`,fleece:`Fleece`},o3={uni:`Einfarbig`,block:`Farbblock`,brust:`Bruststreifen`,zacke:`Zacken`,quer:`Querstreifen`,karo:`Karo`,batik:`Batik`,tarn:`Tarnmuster`,verlauf:`Verlauf`},s3={gerade:`Gerade`,weit:`Weit`,baggy:`Baggy`},c3={uni:`Einfarbig`,streifen:`Seitenstreifen`,knie:`Arbeiterhose`,zwei:`Zweifarbig`,tarn:`Tarnmuster`},l3={helm:`Helm`,haube:`Haube`,bommel:`Bommelhaube`},u3={kupfer:[`#7a3a12`,`#0c1626`],eis:[`#bfe9ff`,`#2b6cb8`],gold:[`#ffd45a`,`#b5541a`],violett:[`#d06bff`,`#2b1a6b`],smaragd:[`#5fe3a1`,`#0b4a4a`],rosa:[`#ff8fb8`,`#8a2c6a`],schwarz:[`#2a2d33`,`#07080a`]},d3=(e,t)=>({name:e,ober:`hoodie`,muster:`uni`,f:[`#e9e4d8`,`#15171b`,`#d9622b`],lang:!0,hose:`baggy`,hart:`uni`,h:[`#2a2c31`,`#e9e4d8`],kopf:`helm`,k:`#15171b`,tuch:``,glas:`kupfer`,rahmen:`#15171b`,hand:`#1b1d22`,schuh:[`#d3cec2`,`#1c1e22`,`#ff7a45`],druck:``,dstil:`tempo`,df:`#ffffff`,dort:`ruecken`,...t}),f3={wolke:d3(`Morgenrot`,{ober:`jacke`,muster:`block`,f:[`#f0b51e`,`#12273d`,`#ff7a45`],lang:!1,hose:`weit`,h:[`#22324d`,`#f0b51e`],k:`#12273d`,schuh:[`#d3cec2`,`#17304a`,`#ff7a45`]}),sahne:d3(`Sahne`,{f:[`#ece5d6`,`#b9865a`,`#15171b`],h:[`#6b4a31`,`#ece5d6`],hart:`knie`,kopf:`haube`,k:`#b9865a`,glas:`gold`,rahmen:`#ece5d6`,druck:`Langsam`,dstil:`pinsel`,df:`#6b4a31`}),nacht:d3(`Nachtschicht`,{ober:`anorak`,muster:`block`,f:[`#17181d`,`#31c9b0`,`#6a35c9`],h:[`#17181d`,`#31c9b0`],hart:`streifen`,k:`#17181d`,tuch:`#6a35c9`,glas:`smaragd`,druck:`Nachtschicht`,dstil:`neon`,df:`#31f0d0`,schuh:[`#17181d`,`#17181d`,`#31c9b0`]}),holz:d3(`Holzfäller`,{ober:`hemd`,muster:`karo`,f:[`#a92a22`,`#1a1b1f`,`#e8dcc4`],h:[`#8a6a44`,`#5e452a`],hart:`knie`,kopf:`haube`,k:`#d98c1f`,glas:`kupfer`,schuh:[`#e8dcc4`,`#5e452a`,`#a92a22`]}),batik:d3(`Sommerloch`,{muster:`batik`,f:[`#5b2a86`,`#ff5d5d`,`#ffd23e`],h:[`#e9e4d8`,`#5b2a86`],k:`#ffffff`,glas:`violett`,rahmen:`#ffffff`,tuch:`#ffd23e`,schuh:[`#ffffff`,`#5b2a86`,`#ffd23e`]}),achtziger:d3(`Achtziger`,{ober:`jacke`,muster:`zacke`,f:[`#f2f0ea`,`#e0348b`,`#18b5c4`],lang:!1,hose:`weit`,h:[`#3b1f78`,`#e0348b`],hart:`streifen`,kopf:`bommel`,k:`#e0348b`,glas:`rosa`,rahmen:`#f2f0ea`,schuh:[`#f2f0ea`,`#3b1f78`,`#18b5c4`]}),wald:d3(`Unterholz`,{ober:`anorak`,muster:`tarn`,f:[`#59613f`,`#8b8258`,`#2a3026`],h:[`#33372e`,`#8b8258`],hart:`knie`,k:`#c9602a`,tuch:`#c9602a`,glas:`gold`,schuh:[`#33372e`,`#2a3026`,`#c9602a`]}),wattebausch:d3(`Wattebausch`,{ober:`daune`,f:[`#f4f3ef`,`#c9d8e6`,`#15171b`],lang:!1,h:[`#c9d8e6`,`#f4f3ef`],kopf:`bommel`,k:`#c9d8e6`,glas:`eis`,rahmen:`#f4f3ef`,schuh:[`#f4f3ef`,`#c9d8e6`,`#8fb3d1`]}),rennbahn:d3(`Rennbahn`,{muster:`brust`,f:[`#1d4fd0`,`#f4f2ec`,`#e4312b`],h:[`#f4f2ec`,`#1d4fd0`],hart:`zwei`,k:`#e4312b`,glas:`eis`,druck:`Vollgas`,dstil:`tempo`,df:`#f4f2ec`,schuh:[`#f4f2ec`,`#1d4fd0`,`#e4312b`]}),leise:d3(`Leise`,{f:[`#1a1b1e`,`#1a1b1e`,`#e9e4d8`],h:[`#1a1b1e`,`#e9e4d8`],kopf:`haube`,k:`#1a1b1e`,tuch:`#1a1b1e`,glas:`schwarz`,druck:`leise`,dstil:`schlicht`,df:`#e9e4d8`,schuh:[`#1a1b1e`,`#1a1b1e`,`#8d8f94`]}),zitrone:d3(`Zitrone`,{ober:`fleece`,muster:`block`,f:[`#d9e34a`,`#2f6b4f`,`#f4f2ec`],lang:!1,h:[`#c8b08a`,`#2f6b4f`],kopf:`haube`,k:`#2f6b4f`,glas:`rosa`,rahmen:`#d9e34a`,schuh:[`#f4f2ec`,`#2f6b4f`,`#d9e34a`]}),glut:d3(`Glut`,{muster:`verlauf`,f:[`#ff5a1f`,`#2a0f3d`,`#ffd23e`],h:[`#17100e`,`#ff5a1f`],hart:`streifen`,k:`#17100e`,tuch:`#17100e`,glas:`gold`,druck:`Glut`,dstil:`gotik`,df:`#ffd23e`,schuh:[`#17100e`,`#17100e`,`#ff5a1f`]})},p3={Hips:null,Spine:`Hips`,Chest:`Spine`,Neck:`Chest`,Head:`Neck`};for(let e of[`L`,`R`])Object.assign(p3,{[`UpperArm${e}`]:`Chest`,[`ForeArm${e}`]:`UpperArm${e}`,[`Hand${e}`]:`ForeArm${e}`,[`Thigh${e}`]:`Hips`,[`Shin${e}`]:`Thigh${e}`,[`Foot${e}`]:`Shin${e}`});var m3=Object.keys(p3),h3=Object.fromEntries(m3.map((e,t)=>[e,t])),g3=e=>new V(e[0],e[1],e[2]),_3=e=>{let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255]},v3=null,y3={Hips:.026,Spine:.028,Chest:.028,Neck:.012,Head:0,UpperArm:.024,ForeArm:.022,Hand:.01,Thigh:.026,Shin:.03,Foot:0},b3=m3.map(e=>y3[e.replace(/[LR]$/,``)]??0),x3=e=>new V(0,e.Head.y+.112,e.Head.z+.012);function S3(e,t,n,r,i,a,o,s,c){let l=new Float32Array(e*3),u=new Int8Array(e*4),d=new Uint8Array(e*4),f=new Map,p=new Uint8Array(e);for(let n=0;n<e;n++){let e=t[n*3]+`,`+t[n*3+1]+`,`+t[n*3+2],o=f.get(e);o||f.set(e,o=[0,0,0]);for(let e=0;e<3;e++)o[e]+=r[n*4+e];let s=0;for(let e=1;e<4;e++)a[n*4+e]>a[n*4+s]&&(s=e);p[n]=i[n*4+s]}let m=x3(s),h=Math.min(s.HandL.y,s.HandR.y)-.09;for(let n=0;n<e;n++){let e=t[n*3]/16e3,o=t[n*3+1]/16e3,g=t[n*3+2]/16e3,_=f.get(t[n*3]+`,`+t[n*3+1]+`,`+t[n*3+2]),v=Math.hypot(..._)||1,y=m3[p[n]],b=y===`Head`,x=0;for(let e=0;e<4;e++)x+=a[n*4+e]/255*b3[i[n*4+e]];let S=b?[r[n*4],r[n*4+1],r[n*4+2]]:[_[0]/v*127,_[1]/v*127,_[2]/v*127];if(S[0]||S[1]||S[2]||(S[1]=127),!b)e+=_[0]/v*x,o+=_[1]/v*x,g+=_[2]/v*x;else{let t=(e-m.x)/.084,n=(o-m.y)/.118,r=(g-m.z)/.108,i=Math.hypot(t,n,r);i>1&&(o>m.y+.052||o>m.y-(c?.04:.1)&&g<m.z-.02)&&(e=m.x+(e-m.x)/i,o=m.y+(o-m.y)/i,g=m.z+(g-m.z)/i)}if(b&&!c&&o<=m.y+.05&&g<m.z+.02){let t=Math.hypot((e-m.x)/.08,(g-m.z)/.098);t>1&&(e=m.x+(e-m.x)/t,g=m.z+(g-m.z)/t)}if(y.startsWith(`Foot`)){let t=s[y];e=t.x+(e-t.x)*.5,o=t.y+(o-t.y)*.4,g=t.z+(g-t.z)*.4}if(y.startsWith(`Shin`)&&o<.42){let t=s[`Foot`+y.slice(-1)],n=t.z+.018,r=(e-t.x)/.096,i=(g-n)/.126,a=Math.hypot(r,i)||1,c=1-mn.smoothstep(o,.33,.42);a<1&&(e+=(t.x+(e-t.x)/a-e)*c,g+=(n+(g-n)/a-g)*c)}if(y.startsWith(`Hand`)&&o<h){let t=Math.min(2.7,(h-o)/.032);e-=Math.sign(e)*.03*(1-Math.cos(t)),o=h-.03*Math.sin(t)}l[n*3]=e,l[n*3+1]=o,l[n*3+2]=g;for(let e=0;e<3;e++)u[n*4+e]=S[e];d[n*4]=b?255:0,d[n*4+1]=y.startsWith(`Hand`)?255:y.startsWith(`Fore`)?160:/Arm/.test(y)?100:0}let g=[];for(let e=0;e<o.length;e+=3)Math.max(r[o[e]*4+3],r[o[e+1]*4+3],r[o[e+2]*4+3])<3&&g.push(o[e],o[e+1],o[e+2]);let _=new Int32Array(e).fill(-1),v=[];for(let e of g)_[e]<0&&(_[e]=v.length,v.push(e));let y=v.length,b=(e,t,n)=>{let r=new t(y*n);for(let t=0;t<y;t++)for(let i=0;i<n;i++)r[t*n+i]=e[v[t]*n+i];return r};return{n:y,p:b(l,Float32Array,3),uv:b(n,Uint16Array,2),nr:b(u,Int8Array,4),kern:b(d,Uint8Array,4),si:b(i,Uint8Array,4),sw:b(a,Uint8Array,4),idx:Uint32Array.from(g,e=>_[e])}}var C3=class{constructor(){this.p=[],this.fb=[],this.k=[],this.b=[],this.i=[]}pt(e,t,n,r,i,a){return this.p.push(e,t,n),this.fb.push(r[0],r[1],r[2],255),this.k.push(0,0,i*32,0),this.b.push(a),this.p.length/3-1}netz(e,t){for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],a=r.length;for(let e=0;e<(t?a:a-1);e++){let t=(e+1)%a;this.i.push(r[e],i[e],r[t],r[t],i[e],i[t])}}}box(e,t,n,r,i,a,o,s,c){for(let[l,u,d]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){let f=l?[0,1,0]:[1,0,0],p=[u*f[2]-d*f[1],d*f[0]-l*f[2],l*f[1]-u*f[0]],m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,h])=>this.pt(e+(l+f[0]*m+p[0]*h)*r/2,t+(u+f[1]*m+p[1]*h)*i/2,n+(d+f[2]*m+p[2]*h)*a/2,o,s,c));this.i.push(m[0],m[1],m[2],m[0],m[2],m[3])}}fertig(){let e=this.p.length/3,t=new fo;t.setAttribute(`position`,new G(this.p,3)),t.setIndex(this.i),t.computeVertexNormals();let n=t.attributes.normal.array,r=new Int8Array(e*4);for(let t=0;t<e;t++)for(let e=0;e<3;e++)r[t*4+e]=n[t*3+e]*127;return{n:e,p:Float32Array.from(this.p),nr:r,fb:Uint8Array.from(this.fb),kern:Uint8Array.from(this.k),bone:this.b,idx:this.i}}},w3=[255,255,255],T3=[30,32,36],E3=[150,156,162];function e6(e,t,n,r,i,a=1,o=i){let s=t.map(([t,s,c,l,u,d])=>{let f=[];for(let p=0;p<r;p++){let m=p/r*Math.PI*2,h=Math.sin(m),g=Math.cos(m),_=e=>Math.sign(e)*Math.abs(e)**a;f.push(e.pt(n+_(h)*c,t,s+_(g)*l,u,d,t>.18&&t<.5?o:i))}return f});e.netz(s,!0)}function t6(e,t,n,r,i,a,o,s,c,l,u=0){let d=[];for(let f=0;f<=o+1;f++){let p=[];for(let d=0;d<a;d++){let m=d/a*Math.PI*2,h=Math.acos(mn.clamp(s(m)/r,-1,1)),g=u?Math.acos(mn.clamp((s(m)+u)/r,-1,1)):.001,_=Math.min(1,f/o),v=g+(h-g)*_,y=f>o?.88:1;p.push(e.pt(t.x+Math.sin(v)*Math.sin(m)*n*y,t.y+Math.cos(v)*r,t.z+Math.sin(v)*Math.cos(m)*i*y,f>o?T3:typeof c==`function`?c(v,m):c,f>o?1:l,h3.Head))}d.push(p)}e.netz(d,!0)}var n6=(e,t,n)=>{let r=mn.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)},r6=e=>({hips:[0,.935,0],rot:{...e.rot},foot:{L:[.14,.085,.03],R:[-.13,.085,-.03]},hand:e.hand||{}}),i6={UpperArmL:[.08,0,.14],UpperArmR:[.08,0,-.14],ForeArmL:[-.25,0,0],ForeArmR:[-.25,0,0]},a6=e=>({hips:[0,.9,-.04],rot:{Hips:[.1,0,0],...e.rot},foot:{L:[.12,.085,.02],R:[-.12,.085,-.02]},hand:{L:[.31,1.03,.3],R:[-.31,1.03,.3],...e.hand}}),o6=(e,t)=>({hips:[0,.9,-.05],rot:{Hips:[-.04,0,0],Spine:[.08,0,0],Neck:[.02,t*.5,0],Head:[.02,t*.3,0]},foot:{L:[.1,.085,.03],R:[-.1,.085,0]},hand:e===`M`?{L:[.05,1.22,.24],R:[-.05,1.08,.25]}:e===`L`?{L:[.25,1.28,.14],R:[-.27,1,.25]}:{R:[-.25,1.28,.14],L:[.27,1,.25]}});r6({rot:{Neck:[0,.4,0],...i6}}),r6({rot:{Neck:[.05,-.3,0],Spine:[0,-.08,.02],...i6}}),r6({hand:{L:[.24,1.02,.06],R:[-.24,1.02,.06]},rot:{Neck:[0,-.3,0]}}),r6({hand:{L:[.24,1.02,.06],R:[-.24,1.02,.06]},rot:{Neck:[.05,.4,0],Spine:[0,.06,0]}}),r6({hand:{L:[.28,1.12,.32],R:[-.26,1.02,.24]},rot:{Neck:[0,.25,0]}}),r6({hand:{L:[.2,1.24,.36],R:[-.3,1.08,.3]},rot:{Neck:[.06,.1,0],Spine:[.04,.08,0]}}),r6({hand:{R:[-.15,1.14,.3]},rot:{Neck:[0,.3,0],...i6}}),r6({hand:{R:[-.07,1.4,.24]},rot:{Neck:[-.12,0,0],...i6}}),r6({hand:{L:[.09,1.5,.38],R:[-.09,1.5,.38]},rot:{Neck:[.05,0,0]}}),r6({hand:{L:[.09,1.53,.38],R:[-.09,1.53,.38]},rot:{Spine:[0,.05,0]}}),r6({hand:{L:[.32,1.84,.1],R:[-.32,1.88,.1]},rot:{Neck:[-.05,.1,0]}}),r6({hand:{L:[.44,1.68,.2],R:[-.46,1.7,.2]},rot:{Neck:[0,-.1,0],Spine:[.05,0,0]}}),r6({hand:{R:[-.35,1.42,.5]},rot:{Neck:[0,-.3,0],...i6}}),r6({hand:{R:[-.3,1.2,.35]},rot:{Neck:[0,.5,0],...i6}}),a6({rot:{Neck:[0,.35,0]}}),a6({rot:{Neck:[.05,-.4,0],Spine:[.03,-.08,0]}}),o6(`L`,.4),o6(`L`,1),o6(`R`,-.4),o6(`R`,-1),o6(`M`,.3),o6(`M`,-.6),new hn;var s6=new V,c6=new V,l6=new V;new yr;var u6=new V(1,1,1),d6=new U,f6=(e,t,n,r)=>(l6.copy(n).applyQuaternion(t).normalize(),e.setFromUnitVectors(l6,s6.copy(r).normalize()).multiply(t)),p6=[[`position`,`a`,3,Float32Array,!1],[`posB`,`b`,3,Float32Array,!1],[`normal`,`nr`,4,Int8Array,!0],[`uv`,`uv`,2,Uint16Array,!0],[`ruhe`,`ruhe`,4,Int16Array,!0],[`kern`,`kern`,4,Uint8Array,!0],[`fb`,`fb`,4,Uint8Array,!0],[`cJ`,`cJ`,4,Uint8Array,!0],[`cH`,`cH`,4,Uint8Array,!0],[`cA`,`cA`,4,Uint8Array,!0]],m6=(e,t)=>{for(let n of[`cJ`,`cH`,`cA`]){e[n]=new Uint8Array(e.n*4);for(let r=0;r<e.n;r++)e[n].set(t[n],r*4)}return e},h6={uT:{value:0}},g6={uEgo:{value:0}},_6=`
attribute vec4 ruhe; attribute vec4 kern; attribute vec4 fb; attribute vec4 cJ; attribute vec4 cH; attribute vec4 cA;
varying vec3 vRuhe; varying vec3 vKern; varying vec3 vFb; varying vec4 vJ; varying vec3 vH; varying vec3 vA;`,v6=`
varying vec3 vRuhe; varying vec3 vKern; varying vec3 vFb; varying vec4 vJ; varying vec3 vH; varying vec3 vA;
uniform float uWeit;   // weite Jacke des Fahrers
float lh(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float ln3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(lh(i), lh(i+vec3(1,0,0)), f.x), mix(lh(i+vec3(0,1,0)), lh(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(lh(i+vec3(0,0,1)), lh(i+vec3(1,0,1)), f.x), mix(lh(i+vec3(0,1,1)), lh(i+vec3(1,1,1)), f.x), f.y), f.z); }
vec3 lbump(vec3 sp, vec3 N, float h, float fd){ vec3 sx = dFdx(sp), sy = dFdy(sp); vec2 dh = vec2(dFdx(h), dFdy(h)); vec3 r1 = cross(sy, N), r2 = cross(N, sx); float det = dot(sx, r1) * fd;
  vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); vec3 q = abs(det) * N - g; float l = length(q); return l > 1e-12 && l < 1e6 ? q / l : N; }
vec3 lstoff(vec3 c){ c = pow(clamp(c, 0.0, 1.0), vec3(2.2)); return mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 0.74) * 0.9; }
vec3 lsrgb(vec3 c){ return pow(clamp(c, 0.0, 1.0), vec3(2.2)); }   // Kantenglättung liefert am Rand leicht negative Werte`,y6=`
uniform vec4 uWind; uniform vec3 uSaum;   // Zeit, Stärke; Nachschwingen in m
float welle(vec3 p, float t){ return 0.5 * sin(p.y * 31.0 + p.x * 9.0 + t) + 0.32 * sin(p.y * 17.0 - p.x * 21.0 + t * 0.63 + 1.3) + 0.18 * sin(p.z * 27.0 + p.y * 12.0 + t * 1.41); }`,b6=`
{ float art = kern.z * 255.0; if (kern.x < 0.5 && art < 20.0) {
  float arm = smoothstep(0.1, 0.3, kern.y) * (1.0 - smoothstep(0.6, 0.72, kern.y)), bein = art > 5.0 && art < 12.0 ? smoothstep(0.56, 0.36, position.y) : 0.0, rock = kern.y < 0.1 && bein == 0.0 && position.y > 0.6 ? smoothstep(1.18, 0.82, position.y) : 0.0;
  float hinten = 0.3 + 0.7 * smoothstep(0.35, -0.6, normal.z), weit = 0.0065 * rock + 0.0075 * bein + 0.004 * arm;
  transformed += normal * weit * uWind.y * hinten * (0.35 + welle(position, uWind.x));
  float ls = length(uSaum); if (ls > 1e-5) transformed += uSaum * (rock + 0.6 * bein + 0.35 * arm) * smoothstep(-0.3, 0.7, dot(normal, uSaum) / ls); } }`,x6=`#include <color_fragment>
float lRau = 0.62, lH = 0.0, lTeil = floor(vKern.z * 255.0 / 32.0 + 0.5), lNah = 1.0 - smoothstep(7.0, 22.0, length(vViewPosition));
if (lTeil > 0.5) {
  diffuseColor.a = 1.0;
  vec3 f = lstoff(vFb) / 0.9;
  if (lTeil < 1.5) { diffuseColor.rgb = f; lRau = 0.42; }
  else if (lTeil < 2.5) { diffuseColor.rgb = f * lstoff(uWeit > 0.5 ? vA : vJ.rgb); }   // Kapuze des Fahrers in der Farbe der Schulterpasse
  else if (lTeil < 3.5) { diffuseColor.rgb = mix(vec3(0.34, 0.13, 0.04), vec3(0.03, 0.06, 0.11), smoothstep(-0.03, 0.05, vRuhe.y - 1.715)); lRau = 0.09; }
  else { diffuseColor.rgb = f * lstoff(vA); lRau = 0.4; }
} else if (vKern.x < 0.5) {
  float saum = vKern.z * 255.0;
  if (vRuhe.y < 0.15 && saum < 5.0) discard;   // darunter steckt das Bein im Schuh
  diffuseColor.a = 1.0;
  vec3 r = vRuhe, ja = lstoff(vJ.rgb), ho = lstoff(vH);
  float arm = smoothstep(0.1, 0.3, vKern.y), hand = smoothstep(0.72, 0.78, vKern.y);
  float jacke = saum > 12.0 ? 1.0 : saum > 5.0 ? 0.0 : max(arm, smoothstep(uWeit > 0.5 ? 0.8 : 0.855, uWeit > 0.5 ? 0.804 : 0.859, r.y)), stil = vJ.a * 255.0;
  float falt = ln3(r * vec3(17.0, 9.0, 17.0)) * 0.6 + ln3(r * vec3(38.0, 21.0, 38.0)) * 0.3;
  vec3 c = ja;
  if (stil < 90.0) {   // Daunenjacke: Steppnähte ringsum
    float s = abs(sin(r.y * 3.14159 / 0.072)); lH = 0.011 * pow(max(s, 1e-4), 0.55) + falt * 0.004; c *= mix(0.6, 1.0, smoothstep(0.0, 0.3, s));
  } else {
    lH = falt * 0.011;
    if (stil < 190.0) c = mix(c, lstoff(vA), smoothstep(1.298, 1.302, r.y + 0.05 * arm));   // Schulterpasse
    else if (stil > 240.0) c = mix(c, vec3(0.72, 0.74, 0.72), step(abs(r.y - 1.18), 0.022) + step(abs(r.y - 1.02), 0.022));   // Warnstreifen
    c *= 1.0 - 0.45 * (1.0 - smoothstep(0.002, 0.005, abs(r.y - 1.3 + 0.05 * arm)));
    c *= 1.0 - 0.6 * step(abs(r.x - 0.1), 0.003) * step(1.16, r.y) * step(r.y, 1.28) * step(0.0, r.z);   // Brusttasche
  }
  c *= 1.0 - 0.75 * step(abs(r.x), 0.005) * step(0.0, r.z) * (1.0 - arm);   // Reißverschluss
  c *= 1.0 - 0.35 * (1.0 - smoothstep(0.0, 0.012, abs(r.y - 0.8))) * step(12.0, saum);
  vec3 h = ho * (1.0 - 0.3 * step(abs(r.z), 0.004)); float knie = falt * 0.013;
  h = mix(vec3(0.02), h, smoothstep(0.075, 0.08, r.y));
  if (saum > 5.0 && saum < 12.0) h = ho;
  diffuseColor.rgb = mix(h, c, jacke); lH = mix(knie, lH, jacke); lRau = mix(0.75, 0.6, jacke);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.022, 0.024, 0.028), hand); lRau = mix(lRau, 0.7, hand);
  diffuseColor.rgb *= 0.86 + 0.24 * falt;
} else { diffuseColor.rgb *= 1.0; lRau = 0.55; }
#ifndef TIEFE
  if (lTeil < 0.5 && vKern.x >= 0.5) diffuseColor.a = texture2D(map, vMapUv).a;
#endif`,S6=`
uniform int uOber, uMuster, uHart; uniform vec3 uF1, uF2, uH1, uHand, uGlas0, uGlas1; uniform sampler2D uDruck; uniform float uDruckO, uUnten;
vec3 tarnF(vec3 r, vec3 a, vec3 b, vec3 d){ float n = ln3(r * vec3(9.0, 7.0, 9.0)) * 0.7 + ln3(r * 23.0) * 0.3, m = ln3(r * vec3(11.0, 8.0, 11.0) + 7.0) * 0.7 + ln3(r * 27.0 + 3.0) * 0.3; return mix(mix(a, b, smoothstep(0.5, 0.515, n)), d, smoothstep(0.55, 0.565, m)); }
vec3 musterF(vec3 r, float arm, vec3 a, vec3 b, vec3 d){
  float y = r.y + 0.05 * arm, q = r.x + r.z * 0.8;
  if (uMuster == 1) return mix(mix(a, d, step(1.215, y)), b, step(1.243, y));
  if (uMuster == 2) { float s = (y - 1.13) / 0.05; return s < 0.0 || s > 3.0 ? a : s < 1.0 ? b : s < 2.0 ? d : b; }
  if (uMuster == 3) { float z = abs(fract(q * 5.5) - 0.5) * 0.11, s = y - z; return s > 1.27 ? b : s > 1.225 ? a : s > 1.165 ? d : s > 1.145 ? a : s > 1.115 ? b : a; }
  if (uMuster == 4) return mix(a, b, step(0.5, fract(y / 0.105)));
  if (uMuster == 5) { vec2 k = fract(vec2(q, y) / 0.115), l = fract(vec2(q, y) / 0.115 + 0.27); float s = step(0.52, k.x) + step(0.52, k.y); return mix(mix(a, b, s * 0.46), d, 0.6 * max(step(l.x, 0.05), step(l.y, 0.05))); }
  if (uMuster == 6) { vec2 p = vec2(q, y - 1.12); float w = atan(p.y, p.x), l = length(p), s = 0.5 + 0.5 * sin(w * 3.0 + l * 26.0 + 3.0 * ln3(r * 9.0) + 1.2 * ln3(r * 31.0)); return s < 0.5 ? mix(a, b, smoothstep(0.05, 0.45, s)) : mix(b, d, smoothstep(0.55, 0.95, s)); }
  if (uMuster == 7) return tarnF(r, a, b, d);
  if (uMuster == 8) return mix(b, a, smoothstep(0.72, 1.36, r.y + 0.03 * ln3(r * 40.0)));
  return a; }`,C6=`float zug = welle(r, uWind.x) * uWind.y * (1.0 - hand); falt += 0.2 * zug;
  vec3 f1 = lstoff(uF1), f2 = lstoff(uF2), c = musterF(r, arm, ja, f1, f2); float vorn = step(0.0, r.z), ax = abs(r.x), koerper = 1.0 - arm; lH = falt * 0.011;
  #define NAHT(d) (1.0 - smoothstep(0.0015, 0.004, abs(d)))
  if (uOber == 1) { c *= 1.0 - 0.45 * NAHT(r.y - 1.243 + 0.05 * arm); c *= 1.0 - 0.6 * step(abs(r.x - 0.1), 0.003) * step(1.1, r.y) * step(r.y, 1.21) * vorn * koerper; c *= 1.0 - 0.75 * step(ax, 0.005) * vorn * koerper; }   // Jacke mit Reißverschluss
  else if (uOber == 3) { float s = abs(sin(r.y * 3.14159 / 0.085)); lH = 0.013 * pow(max(s, 1e-4), 0.55) + falt * 0.004; c *= mix(0.62, 1.0, smoothstep(0.0, 0.28, s)); c *= 1.0 - 0.7 * step(ax, 0.005) * vorn * koerper; }   // Daune
  else if (uOber == 0) {   // Hoodie: Bauchtasche, Kordeln, Bündchen
    lH = falt * 0.014 + 0.0006 * ln3(r * 420.0); float t = step(ax, 0.155 - 0.05 * smoothstep(0.98, 1.06, r.y)) * step(0.88, r.y) * step(r.y, 1.06) * vorn * koerper, k = step(ax, 0.151 - 0.05 * smoothstep(0.98, 1.06, r.y)) * step(0.884, r.y) * step(r.y, 1.056) * vorn * koerper; c *= 1.0 - 0.4 * (t - k); lH += 0.004 * k;
    float kord = step(abs(ax - 0.036 - 0.004 * sin(r.y * 30.0)), 0.0042) * step(1.19 + 0.03 * step(0.0, r.x), r.y) * step(r.y, 1.4) * vorn * koerper; c = mix(c, mix(f2, vec3(0.8), 0.35), kord); lH += 0.004 * kord;
    float bund = step(r.y, uUnten + 0.045) * step(12.0, saum); lH += bund * 0.003 * sin(atan(r.x, r.z) * 150.0); c *= 1.0 - 0.3 * NAHT(r.y - uUnten - 0.045) * step(12.0, saum); }
  else if (uOber == 2) {   // Anorak: kurzer Reißverschluss, große Brusttasche mit Klappe
    c *= 1.0 - 0.7 * step(ax, 0.005) * step(1.22, r.y) * vorn * koerper; float t = step(ax, 0.135) * step(0.98, r.y) * step(r.y, 1.2) * vorn * koerper, k = step(ax, 0.131) * step(0.984, r.y) * step(r.y, 1.196) * vorn * koerper; c = mix(c, uMuster == 1 ? f1 : c * 0.9, k); c *= 1.0 - 0.45 * (t - k); c *= 1.0 - 0.5 * NAHT(r.y - 1.14) * k; lH += 0.005 * k + 0.003 * k * step(1.14, r.y); c = mix(c, f2, step(abs(ax - 0.09), 0.012) * step(abs(r.y - 1.13), 0.022) * k); }
  else if (uOber == 4) {   // Hemd: Knopfleiste, zwei Brusttaschen
    c *= 1.0 - 0.35 * NAHT(ax - 0.02) * vorn * koerper; vec2 kn = vec2(r.x, mod(r.y, 0.085) - 0.042); c = mix(c, vec3(0.75, 0.7, 0.6), step(length(kn), 0.0065) * vorn * koerper); float t = step(abs(ax - 0.095), 0.05) * step(1.12, r.y) * step(r.y, 1.23) * vorn * koerper, k = step(abs(ax - 0.095), 0.0465) * step(1.1235, r.y) * step(r.y, 1.2265) * vorn * koerper; c *= 1.0 - 0.45 * (t - k); c *= 1.0 - 0.4 * NAHT(r.y - 1.195) * k; lH += 0.003 * k; }
  else { float fl = ln3(r * 150.0) * 0.6 + ln3(r * 330.0) * 0.4; lH = falt * 0.009 + 0.0045 * fl * lNah; c *= 0.72 + 0.5 * fl; c *= 1.0 - 0.7 * step(ax, 0.005) * step(1.2, r.y) * vorn * koerper; }   // Fleece
  if (uDruckO > 0.5) { float bk = uDruckO < 1.5 ? 1.0 : 0.0; vec2 pu = vec2((bk > 0.5 ? -r.x : r.x) / 0.36 + 0.5, (r.y - (uMuster == 2 || uMuster == 3 ? 1.02 : bk > 0.5 ? 1.13 : 1.15)) / 0.18 + 0.5); if (koerper > 0.5 && pu.x > 0.0 && pu.x < 1.0 && pu.y > 0.0 && pu.y < 1.0 && (bk > 0.5 ? r.z < -0.02 : r.z > 0.02)) { vec4 dr = texture2D(uDruck, pu); c = mix(c, dr.rgb * 0.92, dr.a * (0.9 + 0.1 * falt)); } }
  // Reißverschluss`,w6=`vec3 h1 = lstoff(uH1); float hx = abs(r.x), hv = step(0.0, r.z);
  if (uHart == 1) h = mix(h, h1, step(abs(r.z - 0.01), 0.02) * step(0.115, hx)); else if (uHart == 2) { float k = step(0.4, r.y) * step(r.y, 0.62) * hv, n = NAHT(r.y - 0.4) + NAHT(r.y - 0.62); h = mix(h, mix(h, h1, 0.55), k); h *= 1.0 - 0.4 * min(1.0, n) * hv; h *= 1.0 - 0.35 * NAHT(abs(r.z - 0.01) - 0.006); } else if (uHart == 3) h = mix(h, h1, step(r.y, 0.47 + 0.05 * sin(atan(r.z, hx - 0.11)))); else if (uHart == 4) h = tarnF(r + 3.0, h, h1, h * 0.35);
  diffuseColor.rgb = mix(h, c, jacke);`;new hn,new yr,new V,new V,new V,new V,new U,new V,new V,new V,new V;var T6=new hn().setFromAxisAngle(new V(0,1,0),Math.PI),E6=new V,eb=new V(0,1,0);function tb(e,t,n,{hose:r=`weit`,lang:i=!1}={}){let a=r===`baggy`?1.2:r===`gerade`?.86:1,o=i?.645:.765,s=1.59/n.Head.y,c=t=>{let n=0;for(let r=1;r<4;r++)e.sw[t*4+r]>e.sw[t*4+n]&&(n=r);return m3[e.si[t*4+n]]},l=[],u=(e,t,n)=>n6(e,t,n);for(let r=0;r<t;r++){if(e.kern[r*4]||e.kern[r*4+1]>200)continue;let t=c(r),i=e.a[r*3],a=e.a[r*3+1],o=e.a[r*3+2],s=/Thigh|Shin/.test(t)&&e.nr[r*4]*Math.sign(i)<0,d=t.startsWith(`Fore`)?.013:t.startsWith(`Upper`)?.015:t.startsWith(`Thigh`)?.017:t.startsWith(`Shin`)?.02:t===`Neck`?.002:.013;if(/Thigh|Shin/.test(t)&&(d+=.013*u(.66,.53,a)),s&&(d*=.35),t.startsWith(`Shin`)&&a<.47){let s=n[`Foot`+t.slice(-1)],c=.72+.28*u(.36,.47,a);e.a[r*3]=s.x+(i-s.x)*c,e.a[r*3+2]=s.z+.012+(o-s.z-.012)*c}else{for(let t=0;t<3;t++)e.a[r*3+t]+=e.nr[r*4+t]/127*d;/Hips|Spine|Chest|Thigh/.test(t)&&a>.7&&a<1.15&&l.push([e.a[r*3],e.a[r*3+1],e.a[r*3+2]])}}let d={a:[],kern:[],si:[],sw:[],idx:[]},f=e.n,p=(e,t,n,r,i)=>{let a=f+d.a.length/3;for(let a=0;a<=e;a++)for(let o=0;o<t;o++){let s=n(a/e,o/t*Math.PI*2),c=r(s,a/e);d.a.push(...s),d.kern.push(0,0,i,0);for(let e=0;e<4;e++)d.si.push(c[e]?h3[c[e][0]]:0),d.sw.push(c[e]?Math.round(c[e][1]*255):0)}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=(e+1)%t,i=a+n*t,o=i+t;d.idx.push(i+e,o+e,i+r,i+r,o+e,o+r)}};for(let e of[`L`,`R`]){let t=n[`Foot`+e],r=n[`Shin`+e],i=Math.sign(t.x),o=e=>1+(a-1)*u(.56,.4,e);p(26,36,(e,n)=>{let s=Math.cos(n),c=Math.sin(n),l=.082+.042*Math.max(0,s),d=mn.lerp(.56,l,e),f=u(0,.8,e),p=.05*u(.35,.8,e)*Math.sin(d*105+1.7*Math.sin(n*2+i)+i)+.035*u(.1,.5,e)*Math.sin(n*5+i*2+d*14),m=mn.lerp(.068,.094,f)+.008*e,h=mn.lerp(.076,.132,u(0,.68,e))+.012*e,g=(e>.985?.955:1+p*(a>1?1.35:1))*o(d);return[mn.lerp(t.x,r.x,u(.25,.5,d))+c*m*g+i*.05*(o(d)-1),d,mn.lerp(t.z-.012+.018*u(.2,.08,d),r.z,u(.3,.52,d))+s*h*g]},t=>{let n=.5*u(.26,.09,t[1])||0;return[[`Shin`+e,1-n],[`Foot`+e,n]]},10)}let m=l.reduce((e,t)=>e+t[2],0)/l.length,h=[];for(let e=0;e<=9;e++){let t=Math.max(.755,mn.lerp(1,o,e/9)),n=new Float32Array(48);for(let e of l)if(Math.abs(e[1]-t)<.035){let t=Math.atan2(e[0],e[2]-m),r=Math.hypot(e[0],e[2]-m),i=Math.round((t/(Math.PI*2)+1)*48)%48;for(let e=-1;e<=1;e++){let t=(i+e+48)%48;n[t]=Math.max(n[t],r)}}for(let e=0;e<3;e++){let e=n.slice();for(let t=0;t<48;t++)n[t]=Math.max(e[t],(e[(t+1)%48]+e[t]*2+e[(t+48-1)%48])/4)}let r=n.slice();for(let e=0;e<3;e++){let e=r.slice();for(let t=0;t<48;t++)r[t]=(e[(t+1)%48]+e[t]*2+e[(t+48-1)%48])/4}h.push(r)}p(10,48,(e,t)=>{let n=Math.min(9,Math.round(e*10)),r=Math.round(e*10)>9,a=Math.round(t/(Math.PI*2)*48)%48,s=n/9,c=Math.max(0,-Math.cos(t)),l=Math.max(h[n][a],n?h[n-1][a]*.97:0)+mn.lerp(-.006,i?.028:.02,u(0,.5,s))+.006*s*Math.sin(t*7+1)-(r?.014:0);return[Math.sin(t)*l,mn.lerp(1,o,s)-.02*c*s+(r?.004:0),m+Math.cos(t)*l]},e=>{if(i){let t=.4*u(.9,1,e[1]),n=.72*u(.95,.68,e[1]),r=n*Math.min(1,Math.max(0,.5+e[0]/.2));return[[`Hips`,1-t-n],[`Spine`,t],[`ThighL`,r],[`ThighR`,n-r]]}let t=.4*u(.9,1,e[1]),n=.42*u(.95,.8,e[1])*u(.02,.12,Math.abs(e[0]));return[[`Hips`,1-t-n],[`Spine`,t],[e[0]>0?`ThighL`:`ThighR`,n]]},14);let g=d.a.length/3,_=new Float32Array(g*3),v=new V,y=new V,b=e=>new V(d.a[e*3],d.a[e*3+1],d.a[e*3+2]);for(let e=0;e<d.idx.length;e+=3){let[t,n,r]=[0,1,2].map(t=>d.idx[e+t]-f),i=b(t);v.subVectors(b(n),i),y.subVectors(b(r),i),v.cross(y);for(let e of[t,n,r])_[e*3]+=v.x,_[e*3+1]+=v.y,_[e*3+2]+=v.z}let x=(e,t,n,r)=>{let i=new r((f+g)*n);return i.set(e),i.set(t,f*n),i},S=[],C=[];for(let e=0;e<g;e++){let t=127/(Math.hypot(_[e*3],_[e*3+1],_[e*3+2])||1);S.push(_[e*3]*t,_[e*3+1]*t,_[e*3+2]*t,0),C.push(d.a[e*3]*16e3,d.a[e*3+1]*s*16e3,(d.a[e*3+2]-n.Chest.z)*16e3,0)}let w=e=>Array(g*e).fill(0);return{n:f+g,a:x(e.a,d.a,3,Float32Array),b:x(e.b,w(3),3,Float32Array),nr:x(e.nr,S,4,Int8Array),uv:x(e.uv,w(2),2,Uint16Array),ruhe:x(e.ruhe,C,4,Int16Array),kern:x(e.kern,d.kern,4,Uint8Array),fb:x(e.fb,w(4),4,Uint8Array),si:x(e.si,d.si,4,Uint8Array),sw:x(e.sw,d.sw,4,Uint8Array),idx:Uint32Array.from([...e.idx,...d.idx])}}var nb=class{constructor(e,t){let n=this.fig=e.figs.find(e=>e.name===`Male_Adult_02`)||e.figs[0];this.J=n.J;let r=this.#e(t);this.mat=function(e,t,n){let r=new su({map:e.map,alphaTest:.42,side:2,roughness:.6});return r.userData.stoff={uWind:{value:new ar},uSaum:{value:new V},...Object.fromEntries([`uF1`,`uF2`,`uH1`,`uHand`,`uGlas0`,`uGlas1`].map(e=>[e,{value:new V}])),uOber:{value:0},uMuster:{value:0},uHart:{value:0},uDruck:{value:null},uDruckO:{value:0},uUnten:{value:.765}},r.onBeforeCompile=e=>{Object.assign(e.uniforms,r.userData.stoff),Object.assign(e.uniforms,h6,g6,{uWeit:{value:1}}),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`if (uEgo > 0.5 && vKern.y < 0.75) discard;
#include <map_fragment>`).replace(`#include <common>`,`#include <common>
uniform float uEgo;`+y6),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>`+_6+y6).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>`).replace(`#include <begin_vertex>`,`#include <begin_vertex>`+b6+`
vRuhe = ruhe.xyz * (32767.0 / 16000.0); vKern = kern.xyz; vFb = fb.rgb; vJ = cJ; vH = cH.rgb; vA = cA.rgb;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>`+v6+S6).replace(`#include <color_fragment>`,()=>x6.replace(/vec3 c = ja;[\s\S]*?\/\/ Reißverschluss/,()=>C6).replace(`diffuseColor.rgb = mix(h, c, jacke);`,()=>w6).replace(`vec3(0.022, 0.024, 0.028), hand`,`lstoff(uHand), hand`).replace(`lstoff(uWeit > 0.5 ? vA : vJ.rgb)`,`lstoff(uMuster == 1 ? uF1 : vJ.rgb)`).replace(`mix(vec3(0.34, 0.13, 0.04), vec3(0.03, 0.06, 0.11), smoothstep(-0.03, 0.05, vRuhe.y - 1.715))`,`mix(lsrgb(uGlas0), lsrgb(uGlas1), smoothstep(-0.03, 0.05, vRuhe.y - 1.715))`)).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = lRau;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if (!(dot(normal, normal) > 0.5)) normal = vec3(0.0, 0.0, 1.0);
if (lNah > 0.0 && lTeil < 0.5) normal = lbump(-vViewPosition, normal, lH * lNah, faceDirection);`)},r.customProgramCacheKey=()=>`leute-`+t,r}(e,`einzeln`),this.mat.transparent=!0,this.mesh=new ws(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.renderOrder=10,this.bones=m3.map(()=>{let e=new Ts;return e.matrixAutoUpdate=!1,this.mesh.add(e),e}),this.mesh.bind(new nc(this.bones,m3.map(()=>new U)),new U);let i=new Cl(.05,20,14).scale(1,.75,1),a=new su({color:`#23262c`,roughness:.85});this.aermel=Object.fromEntries([`L`,`R`].map(e=>{let t=new ps(i,a);return t.visible=!1,t.frustumCulled=!1,t.renderOrder=10,this.mesh.add(t),[e,t]})),this.Q=Object.fromEntries(m3.map(e=>[e,new hn])),this.P=Object.fromEntries(m3.map(e=>[e,new V])),this.t=Array.from({length:6},()=>new V),this.q=Array.from({length:3},()=>new hn)}ik(e,t,n,r,i){let{Q:a,P:o,J:s}=this,[c,l,u,d]=this.t,f=s[e].distanceTo(s[t]),p=s[t].distanceTo(s[n]);c.copy(r).sub(o[e]);let m=Math.min(Math.max(c.length(),.12),(f+p)*.999);c.normalize();let h=(f*f-p*p+m*m)/(2*m),g=Math.sqrt(Math.max(0,f*f-h*h));i.addScaledVector(c,-i.dot(c)).normalize(),l.copy(o[e]).addScaledVector(c,h).addScaledVector(i,g),u.copy(o[e]).addScaledVector(c,m),f6(a[e],a[p3[e]],d.subVectors(s[t],s[e]),c6.subVectors(l,o[e])),o[t].copy(l),f6(a[t],a[e],d.subVectors(s[n],s[t]),c6.subVectors(u,l)),o[n].copy(u),a[n].copy(a[t])}#e(e){let t=this.fig,n={cJ:[..._3(e.f[0]),120],cH:[..._3(e.h[0]),255],cA:[..._3(e.k),255]},r=m6(tb(function(e,t,n,r){let i=e.nah,a=function(e,t,n){let r=new C3,i=x3(e),a=e.Neck,o=e.Head,s=(a.z+o.z)/2+.008;if(e6(r,[[a.y-.045,a.z+.004,.115,.1,w3,2],[a.y+0,s,.092,.088,w3,2],[o.y-.035,s+.004,.084,.086,w3,2],[o.y-.022,s+.004,.078,.08,w3,2],[o.y-.05,s+.004,.07,.072,[120,120,120],2]],0,18,h3.Neck),t.kapuze){let e=[];for(let t=0;t<=22;t++){let n=(t/22*2-1)*2.15,i=Math.max(0,Math.cos(n*.72)),o=.014+.036*i*i,s=[];for(let e=0;e<14;e++){let t=e/14*6.283,c=1+.07*Math.sin(n*6+t*2),l=Math.sin(t)*o*c,u=.108+Math.cos(t)*o*c;s.push(r.pt(Math.sin(n)*u,a.y+.004-.03*i+l*1.45,a.z-.012-Math.cos(n)*u*.98,Math.cos(t)<-.45?[120,120,120]:w3,2,h3.Chest))}e.push(s)}r.netz(e,!0)}if(t.tuch){let e=[],n=[[a.y-.02,.088,.09,0],[a.y+.02,.075,.078,.3],[i.y-.115,.071,.085,.8],[i.y-.085,.079,.104,1],[i.y-.055,.083,.115,1],[i.y-.03,.085,.122,1],[i.y-.014,.084,.119,1],[i.y-.014,.076,.1,1]];for(let[o,c,l,u]of n){let n=[];for(let e=0;e<26;e++){let d=e/26*6.283,f=Math.cos(d),p=1+.03*Math.sin(d*5+o*90)*(1-Math.max(0,f));n.push(r.pt(i.x+Math.sin(d)*c*p,o-.02*Math.max(0,-f),mn.lerp(s,i.z,u)+f*(f>0?l:l*.94)*p,t.tuch,1,o<a.y+.03?h3.Neck:h3.Head))}e.push(n)}r.netz(e,!0)}if(t.kopf===`helm`){t6(r,i,.104,.138,.128,28,10,e=>{let t=Math.cos(e);return t>.45?.05+.012*n6(.45,1,t):mn.lerp(-.055,.05,n6(-.05,.45,t))-.012*n6(.2,1,-t)},(e,t)=>{let n=Math.sin(e)*Math.sin(t),r=Math.cos(t);return e>.35&&e<.95&&Math.abs(Math.abs(n)-.3)<.09&&Math.abs(r)>.35?[70,72,78]:w3},4);for(let e of[-1,1]){let t=[];for(let n=0;n<4;n++){let a=[];for(let t=0;t<10;t++){let o=t/10*6.283,s=[1,1,.8,.05][n];a.push(r.pt(i.x+e*(.078+[0,.018,.024,.026][n]),i.y-.052+Math.cos(o)*.04*s,i.z-.002+Math.sin(o)*.034*s*e,T3,1,h3.Head))}t.push(a)}r.netz(t,!0)}}else{let e=e=>{let t=Math.cos(e);return mn.lerp(-.03,.058,n6(-.3,.7,t))};if(t6(r,i,.092,.136,.117,28,10,e,e=>Math.floor(Math.cos(e)*9+9)%3?w3:[205,205,205],4),t6(r,i,.099,.14,.124,28,3,e,[225,225,225],4,.04),t.kopf===`bommel`){let e=[],t=[i.x,i.y+.158,i.z-.01];for(let n=0;n<=7;n++){let i=[];for(let e=0;e<12;e++){let a=n/7*Math.PI,o=e/12*6.283,s=.036*(1+.12*Math.sin(e*5.1+n*7.7));i.push(r.pt(t[0]+Math.sin(a)*Math.sin(o)*s,t[1]+Math.cos(a)*s,t[2]+Math.sin(a)*Math.cos(o)*s,w3,4,h3.Head))}e.push(i)}r.netz(e,!0)}}if(t.brille){let e=t.brille===`hoch`,n=t.kopf===`helm`?1:.94,a=t.rahmen||T3,o=Math.cos(e?-.72:0),s=Math.sin(e?-.72:0),c=(t,a,c,l,u)=>{let d=(e?.105:.093)*c,f=(e?.131*n:.121)*c,p=Math.cos(t)*f;return r.pt(i.x+Math.sin(t)*d,i.y+a*o-p*s,i.z+a*s+p*o,l,u,h3.Head)},l=[[-.034,.99,a,1],[-.033,1.09,a,1],[-.026,1.11,w3,3],[.01,1.14,w3,3],[.045,1.1,w3,3],[.053,1.08,a,1],[.054,.98,a,1]],u=[];for(let[e,t,n,r]of l){let i=[];for(let o=0;o<=15;o++){let s=o/15*2-1,l=e<0?.02*Math.exp(-((s/.2)**2)):0,u=Math.abs(s)>.93;i.push(c(-s*1.22,e*(1-.35*s**6)+l+.012,t,u?a:n,u?1:r))}u.push(i)}r.netz(u,!1);let d=[[-.006,1],[.026,1]].map(([n,a])=>{let o=[];for(let s=0;s<=16;s++){let c=1.15+(Math.PI*2-2.3)*s/16,l=-Math.cos(c);o.push(r.pt(i.x+Math.sin(c)*(t.kopf===`helm`?.107:.102)*a,i.y+n+.02+(e?.05*(1-n6(-.3,.8,l)):0),i.z+Math.cos(c)*(t.kopf===`helm`?.131:.127)*a,[44,47,54],1,h3.Head))}return o});r.netz(d,!1)}if(t.schuhe)for(let n of[`L`,`R`]){let i=e[`Foot`+n],a=h3[`Foot`+n],o=i.x,s=i.z+.045,c=t.schuh||T3,l=T3;e6(r,[[0,s,0,0,l,1],[0,s,.048,.15,l,1],[.022,s,.05,.152,l,1],[.024,s,.053,.155,c,1],[.07,s,.055,.15,c,1],[.115,s-.015,.052,.122,c,1],[.15,s-.04,.052,.09,c,1],[.21,s-.05,.057,.078,c,1],[.3,s-.028,.063,.082,c,1],[.315,s-.026,.056,.074,l,1],[.3,s-.026,0,0,l,1]],o,16,a,.85,h3[`Shin`+n]);for(let[e,t,i]of[[.1,.085,.07],[.135,.05,.07],[.215,.028,.08],[.265,.045,.08]])r.box(o,e,s+t,i,.013,.02,E3,1,e>.18?h3[`Shin`+n]:a);if(t.ski){let e=[],[n,c]=t.ski;for(let t=0;t<=14;t++){let s=t/14,l=-.74+1.68*s,u=Math.abs(s-.46)/.54,d=(.037+.017*Math.min(1,u*1.25)**2)*(s>.93?Math.sqrt(Math.max(.03,1-((s-.93)/.075)**2)):1),f=-.03+(s>.84?.075*((s-.84)/.16)**2:0)+(s<.05?.012*(1-s/.05):0),p=.006+.012*Math.sin(Math.PI*Math.min(1,Math.max(.05,s))),m=Math.floor(s*7)%3==1?c:n;e.push([r.pt(o-d,f,i.z+l,T3,1,a),r.pt(o-d,f+p,i.z+l,m,1,a),r.pt(o+d,f+p,i.z+l,m,1,a),r.pt(o+d,f,i.z+l,T3,1,a)])}r.netz(e.map(e=>e.slice().reverse()),!0),r.box(o,.004,s+.15,.06,.04,.06,T3,1,a),r.box(o,.01,s-.17,.055,.06,.07,T3,1,a)}}for(let n of[`L`,`R`])if(t.stock&&t.stock.includes(n)){let i=e[`Hand`+n],a=h3[`Hand`+n],o=i.x*.93,s=i.y-.1,c=i.z+.01,l=[],u=[[.085,.004,T3],[.083,.017,T3],[-.05,.014,T3],[-.055,.0075,t.ski?t.ski[0]:E3],[-.6,.0072,E3],[-.98,.0055,t.ski?t.ski[0]:E3],[-.985,.04,T3],[-.995,.04,T3],[-.996,.005,E3],[-1.06,.003,E3]];for(let[e,t,n]of u){let i=[];for(let l=0;l<7;l++){let u=l/7*6.283;i.push(r.pt(o+Math.cos(u)*t,s+Math.sin(u)*t,c+e,n,1,a))}l.push(i)}r.netz(l,!0)}return r.fertig()}(e.J,t,r),o=i.n+a.n,s=1.59/e.J.Head.y,c={n:o,a:new Float32Array(o*3),b:new Float32Array(o*3),nr:new Int8Array(o*4),uv:new Uint16Array(o*2),ruhe:new Int16Array(o*4),kern:new Uint8Array(o*4),fb:new Uint8Array(o*4),si:new Uint8Array(o*4),sw:new Uint8Array(o*4),idx:new Uint32Array(i.idx.length+a.idx.length)};c.uv.set(i.uv),c.kern.set(i.kern),c.kern.set(a.kern,i.n*4),c.fb.set(a.fb,i.n*4),c.si.set(i.si),c.sw.set(i.sw),c.idx.set(i.idx);for(let e=0;e<a.idx.length;e++)c.idx[i.idx.length+e]=a.idx[e]+i.n;for(let t=0;t<o;t++){let n=t<i.n,r=n?i:a,o=n?t:t-i.n,l=r.p[o*3],u=r.p[o*3+1],d=r.p[o*3+2],f=r.nr[o*4],p=r.nr[o*4+1],m=r.nr[o*4+2];n||(c.si[t*4]=a.bone[o],c.sw[t*4]=255);let h=d-e.J.Chest.z;c.ruhe[t*4]=l*16e3,c.ruhe[t*4+1]=u*s*16e3,c.ruhe[t*4+2]=h*16e3,c.a.set([l,u,d],t*3),c.nr.set([f,p,m,0],t*4)}return c}(t,{kopf:e.kopf,brille:`auf`,kapuze:!0,tuch:e.tuch&&_3(e.tuch),rahmen:_3(e.rahmen)},null,!1),t.nah.n,t.J,e),n),i=function(e,t){let n=new fo;for(let[t,r,i,,a]of p6)n.setAttribute(t,new wa(e[r],i,a));return n.setIndex(new wa(e.idx,1)),n.computeBoundingSphere(),n}(r);return i.deleteAttribute(`posB`),i.setAttribute(`skinIndex`,new wa(r.si,4)),i.setAttribute(`skinWeight`,new wa(r.sw,4,!0)),i}anziehen(e){let t=[e.f[0],e.h[0],e.k,e.kopf,e.tuch,e.rahmen,e.hose,e.lang].join();if(this.stand!==t){if(this.stand){let t=this.mesh.geometry;this.mesh.geometry=this.#e(e),t.dispose()}this.stand=t}let n=this.mat.userData.stoff,r=(e,t)=>n[e].value.fromArray(_3(t)).divideScalar(255);r(`uF1`,e.f[1]),r(`uF2`,e.f[2]),r(`uH1`,e.h[1]),r(`uHand`,e.hand),r(`uGlas0`,u3[e.glas][0]),r(`uGlas1`,u3[e.glas][1]),n.uOber.value=Object.keys(a3).indexOf(e.ober),n.uMuster.value=Object.keys(o3).indexOf(e.muster),n.uHart.value=Object.keys(c3).indexOf(e.hart),n.uUnten.value=e.lang?.645:.765,n.uDruckO.value=e.druck.trim()?e.dort===`brust`?2:1:0;let i=[e.druck,e.dstil,e.df].join(`|`);if(this.druck!==i){this.druck=i,n.uDruck.value?.dispose();let t=n.uDruck.value=new pl(function(e){let t=document.createElement(`canvas`);t.width=512,t.height=256;let n=String(e.druck||``).trim();if(!n)return t;let r=n3[n.slice(1)]&&n[0]===`*`?i3(n.slice(1),e.df,``,200):e3(n,e.dstil,e.df,``,180),i=Math.min(490/r.b,236/r.h);return t.getContext(`2d`).drawImage(r.bild,256-r.b*i/2,128-r.h*i/2,r.b*i,r.h*i),t}(e));t.colorSpace=ht,t.anisotropy=4}}ego(e){g6.uEgo.value=+!!e;for(let t in this.aermel)this.aermel[t].visible=!!e}get armlang(){let e=this.J;return e.UpperArmR.distanceTo(e.ForeArmR)+e.ForeArmR.distanceTo(e.HandR)}folge(e){let{Q:t,P:n,J:r}=this,[i,a,o]=this.q,s=this.t[4],c=this.t[5];e.bones[0].matrix.decompose(s6,i,E6),e.bones[1].matrix.decompose(s6,a,E6),e.bones[2].matrix.decompose(s6,o,E6),n.Hips.set(0,.985,0).applyMatrix4(e.bones[0].matrix),t.Hips.copy(i).multiply(T6),t.Spine.copy(i).slerp(a,.5).multiply(T6),t.Chest.copy(a).multiply(T6),t.Neck.copy(a).slerp(o,.5).multiply(T6),t.Head.copy(o).multiply(T6);for(let e of[`Spine`,`Chest`,`Neck`,`Head`,`UpperArmL`,`UpperArmR`,`ThighL`,`ThighR`])n[e].subVectors(r[e],r[p3[e]]).applyQuaternion(t[p3[e]]).add(n[p3[e]]);for(let a of e.sides){let e=a.side<0?`L`:`R`;this.ik(`UpperArm${e}`,`ForeArm${e}`,`Hand${e}`,a.hand,c.set(a.side*.62,-.62,.42)),a.loose||a.pole.position.add(n[`Hand`+e]).sub(a.hand);let o=this.aermel[e];o.visible&&(s.subVectors(n[`ForeArm`+e],n[`Hand`+e]).normalize(),o.quaternion.setFromUnitVectors(eb,s),o.position.copy(n[`Hand`+e]).addScaledVector(s,.025));let l=a.foot.children[0];s.set(0,r.FootL.y,.002).applyMatrix4(l.matrix).applyMatrix4(a.foot.matrix),this.ik(`Thigh${e}`,`Shin${e}`,`Foot${e}`,s,a.kniePol?c.copy(a.kniePol):c.set(a.side*.12,.25,-1)),t[`Foot`+e].copy(a.foot.quaternion).multiply(T6),s.subVectors(n[`Shin`+e],n[`Foot`+e]).applyQuaternion(i.copy(a.foot.quaternion).invert());let u=Math.max(s.y,.1);a.kipp.set(Math.max(-.6,Math.min(.6,s.x/u)),Math.max(-.9,Math.min(.5,s.z/u)))}for(let e=0;e<m3.length;e++){let i=m3[e],a=this.bones[e];a.matrix.compose(n[i],t[i],u6).multiply(d6.makeTranslation(-r[i].x,-r[i].y,-r[i].z)),a.matrixWorldNeedsUpdate=!0}}},rb=e=>{let t=new W(e);return[t.r,t.g,t.b]},ib=class{constructor(){this.p=[],this.c=[],this.u=[]}tri(e,t,n,r,i){this.p.push(...e,...t,...n),this.c.push(...r,...r,...r),i?this.u.push(...i[0],...i[1],...i[2]):this.u.push(.985,.5,.985,.5,.985,.5)}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a&&[a[0],a[1],a[2]]),this.tri(e,n,r,i,a&&[a[0],a[2],a[3]])}box(e,t,n,r,i,a,o,s){let c=e-r/2,l=e+r/2,u=t-i/2,d=t+i/2,f=n-a/2,p=n+a/2,m=s||o;this.quad([c,d,f],[c,d,p],[l,d,p],[l,d,f],m),this.quad([c,u,f],[l,u,f],[l,u,p],[c,u,p],o),this.quad([c,u,p],[l,u,p],[l,d,p],[c,d,p],o),this.quad([c,u,f],[c,d,f],[l,d,f],[l,u,f],o),this.quad([c,u,f],[c,u,p],[c,d,p],[c,d,f],o),this.quad([l,u,f],[l,d,f],[l,d,p],[l,u,p],o)}keil(e,t,n,r,i,a,o,s,c,l){let u=(c,l,u)=>[e+c*r/2*(u?o:1),t+(u?i:-i)/2,n+l*a/2*(u?s:1)],d=[u(-1,-1),u(1,-1),u(1,1),u(-1,1)],f=[u(-1,-1,1),u(1,-1,1),u(1,1,1),u(-1,1,1)];this.quad(f[0],f[3],f[2],f[1],l||c),this.quad(d[0],d[1],d[2],d[3],c);for(let e=0;e<4;e++){let t=(e+1)%4;this.quad(d[e],f[e],f[t],d[t],c)}}geo(){let e=new fo;return e.setAttribute(`position`,new G(this.p,3)),e.setAttribute(`color`,new G(this.c,3)),e.setAttribute(`uv`,new G(this.u,2)),e.computeVertexNormals(),e.computeBoundingSphere(),e}},ab={haken:{name:`Haken`,text:`Kurz und bissig. Dreht am engsten und hält auf hartem Schnee.`,st:{tempo:5,turn:7,pow:4,trick:5,grip:7},len:1.62,tip:.13,waist:.067,tail:.112,rockT:.034,rockL:.008,base:`#bdb9ae`,side:`#d5d1c6`,bind:`#15171b`,plate:!0,outfit:{jacke:`#a32c25`,hose:`#55554f`,helm:`#d9d3c6`,schale:`#cfcabe`,schaft:`#1c1e22`,schnalle:`#d8261f`,stock:`#ece8de`}},pfeil:{name:`Pfeil`,text:`Lang und steif. Läuft am schnellsten und mag große Bögen.`,st:{tempo:8,turn:4,pow:4,trick:4,grip:7},len:1.94,tip:.108,waist:.068,tail:.096,rockT:.03,rockL:.006,base:`#b9cf22`,side:`#b9cf22`,bind:`#b4ca22`,plate:!0,outfit:{jacke:`#33373d`,hose:`#6f7466`,helm:`#c3da2a`,schale:`#1b1d21`,schaft:`#2b2f35`,schnalle:`#c0d624`,stock:`#b9cf22`}},wolke:{name:`Wolke`,text:`Breit und verspielt. Schwimmt im Tiefschnee und fühlt sich in der Luft am wohlsten.`,st:{tempo:5,turn:5,pow:9,trick:9,grip:4},len:1.82,tip:.146,waist:.114,tail:.136,rockT:.095,rockL:.07,twin:!0,base:`#ff7a45`,side:`#0d2338`,bind:`#cfcac0`,outfit:{jacke:`#f0b51e`,hose:`#22324d`,helm:`#12273d`,schale:`#d3cec2`,schaft:`#17304a`,schnalle:`#ff7a45`,stock:`#f1ede4`}}},ob=256;function sb(e){let t=e.len,n=-t*.53,r=t*.47;return t=>{let i=n+(e.twin?.17:.12),a=r-(e.twin?.14:.08),o;if(t<0){let n=(t-i)/(0-i);o=e.tip+(e.waist-e.tip)*(1-Math.cos(Math.PI*Math.min(1,Math.max(0,n))))/2}else{let n=t/a;o=e.waist+(e.tail-e.waist)*(1-Math.cos(Math.PI*Math.min(1,n)))/2}if(t<i){let e=(i-t)/(i-n);o*=Math.sqrt(Math.max(0,1-e*e*.96))}if(t>a){let n=(t-a)/(r-a);o*=e.twin?Math.sqrt(Math.max(0,1-n*n*.96)):1-.18*n*n}return Math.max(.012,o)/2}}function cb(e,t){let n=[],r=[],i=[],a=e=>rb(e),o=a(`#17191c`),s=(e,t)=>(n.push(e[0],e[1],e[2]),r.push(t[0],t[1],t[2]),n.length/3-1),c=([e,t,n,r,i=0],a,o=0)=>{let s=Math.cos(a),c=Math.sin(a),l=(t+n)/2,u=(n-t)/2+o;return[Math.sign(c)*Math.abs(c)**.78*(r+o)*(1-.13*Math.max(0,s)),e+i*(1-s)/2,l-Math.sign(s)*Math.abs(s)**.78*u]},l=(e,t)=>{for(let n=0;n<e.length-1;n++)for(let r=0;r<(t?30:e[n].length-1);r++){let t=(r+1)%e[n].length;i.push(e[n][r],e[n+1][r],e[n][t],e[n][t],e[n+1][r],e[n+1][t])}},u=(e,t,n)=>{let r=e.map(e=>Array.from({length:30},(n,r)=>s(c(e,r/30*Math.PI*2),t)));if(n){let n=e[e.length-1],i=s([0,n[0]+(n[4]||0)/2,(n[1]+n[2])/2],t);r.push(Array(30).fill(i))}l(r,!0)},d=a(e.schale),f=a(e.schaft),p=a(e.schnalle),m=a(`#c3c7cc`);u([[0,-.158,.132,.034],[.004,-.16,.134,.037],[.021,-.16,.134,.038]],o,!0);let h=[[.016,-.148,.124,.042],[.024,-.154,.128,.049],[.045,-.156,.13,.053],[.066,-.151,.129,.053],[.084,-.136,.127,.052],[.1,-.112,.125,.051],[.118,-.09,.122,.05],[.14,-.078,.118,.05],[.17,-.074,.112,.05]],g=[[.108,-.072,.122,.051,0],[.114,-.08,.13,.0575,0],[.15,-.083,.124,.059,.004],[.2,-.086,.114,.0625,.01],[.25,-.093,.102,.0635,.02],[.282,-.099,.095,.0645,.03],[.288,-.097,.092,.0625,.03],[.284,-.092,.087,.059,.03]];u(h,d),u(g,f),u([[.255,-.088,.086,.057,.03],[.3,-.096,.086,.057,.03],[.312,-.093,.082,.054,.03],[.306,-.08,.08,.042,.03]],o,!0),u([[.028,-.1562,.1302,.0515],[.031,-.158,.132,.0535],[.037,-.158,.132,.0545],[.04,-.1568,.1308,.0532]],p);let _=(e,t)=>{let n=0;for(;n<e.length-2&&e[n+1][0]<t;)n++;let r=e[n],i=e[n+1],a=Math.min(1,Math.max(0,(t-r[0])/(i[0]-r[0])));return[0,1,2,3,4].map(e=>(r[e]||0)+((i[e]||0)-(r[e]||0))*a)},v=(e,t,n,r,i,a,o)=>{let u=[[-n/2,0],[-n/2,a],[n/2,a],[n/2,0]].map(([n,a])=>{let l=_(e,t+n);return Array.from({length:17},(e,t)=>s(c(l,r+(i-r)*t/16,a+8e-4),o))});l(u,!1)},y=(e,t,n,r,a,o=0)=>{let c=[],l=Math.cos(o),u=Math.sin(o);for(let[i,a,o]of[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]){let s=i*t/2*(a>0?.8:1),d=o*r/2;c.push([e[0]+s*l+d*u,e[1]+a*n/2,e[2]-s*u+d*l])}for(let e of[[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]]){let t=e.map(e=>s(c[e],a));i.push(t[0],t[1],t[2],t[0],t[2],t[3])}};for(let[e,n,r]of[[h,.074,.95],[h,.104,1],[g,.178,1.05],[g,.232,1.1]]){v(e,n,.013,-r*.9,r*1.05,.0035,o);let i=c(_(e,n),t*r,.007),a=c(_(e,n),t*r*.45,.006);y(i,.009,.014,.046,p,t*-.35),y(a,.012,.01,.014,m,t*-.9)}v(g,.266,.028,-1.9,1.9,.004,o),v(g,.266,.009,-1.2,1.2,.0052,p);let b=new fo;return b.setAttribute(`position`,new G(n,3)),b.setAttribute(`color`,new G(r,3)),b.setIndex(i),b.computeVertexNormals(),b.computeBoundingSphere(),b}var lb=1536,ub=2.31,Z=Math.round(lb*ub),db=Z/256,fb=e=>{let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255]},pb=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),mb=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},hb=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(mb(n,r)*(1-o)+mb(n+1,r)*o)*(1-s)+(mb(n,r+1)*(1-o)+mb(n+1,r+1)*o)*s},gb=(e,t)=>hb(e,t)*.55+hb(e*2.1+5,t*2.1)*.28+hb(e*4.3,t*4.3+3)*.17,_b=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},vb=(e,t)=>{e.fillStyle=t,e.fillRect(-256,0,768,Z)},yb=(e,t,n)=>{e.fillStyle=t,e.beginPath(),n.forEach((t,n)=>n?e.lineTo(...t):e.moveTo(...t)),e.closePath(),e.fill()},bb={glatt:{name:`Einfarbig`,m:(e,t)=>vb(e,t[0])},verlauf:{name:`Verlauf`,m:(e,t)=>{let n=e.createLinearGradient(0,0,0,Z);t.forEach((e,t)=>n.addColorStop(t/2,e)),e.fillStyle=n,e.fillRect(0,0,512,Z)}},block:{name:`Farbblock`,m:(e,t)=>{vb(e,t[0]),yb(e,t[1],[[0,Z*.3],[512,Z*.18],[512,Z*.62],[0,Z*.74]]),yb(e,t[2],[[0,Z*.7],[512,Z*.58],[512,Z*.64],[0,Z*.76]])}},streifen:{name:`Rennstreifen`,m:(e,t)=>{vb(e,t[0]);for(let n of[0,256])e.fillStyle=t[1],e.fillRect(n+61.44,0,51.2,Z),e.fillRect(n+143.36,0,51.2,Z),e.fillStyle=t[2],e.fillRect(n+120.32,0,15.36,Z)}},zacken:{name:`Zickzack`,m:(e,t)=>{vb(e,t[0]);for(let n=-1;n<28;n++){let r=n*132,i=(e,t)=>[...[0,1,2,3,4].map(t=>[t*256/2,r+e+(t%2?0:74)]),...[4,3,2,1,0].map(n=>[n*256/2,r+e+t+(n%2?0:74)])];yb(e,t[1],i(0,46)),yb(e,t[2],i(62,16))}}},karo:{name:`Schachbrett`,m:(e,t)=>{vb(e,t[0]),e.fillStyle=t[1];for(let t=0;t<56;t++)for(let n=0;n<8;n++)(n+t)%2&&e.fillRect(n*64,t*64,64.5,64.5);e.fillStyle=t[2],e.fillRect(0,Z*.3,512,26),e.fillRect(0,Z*.68,512,26)}},fluss:{name:`Flüssig`,punkte:!0,m:e=>(t,n)=>{let r=gb(t*1.3+3,n*.9),i=gb(t*1.6+r*2.6,n*1.1+r*1.9),a=Math.sin((i*3.4+r)*6.283);return pb(pb(e[0],e[1],_b(-.12,.12,a)),e[2],_b(.86,.93,a))}},marmor:{name:`Marmor`,punkte:!0,m:e=>(t,n)=>{let r=gb(t*2.2,n*1.4),i=Math.abs(Math.sin((t*.9+n*.55+r*2.7)*3.1)),a=Math.abs(Math.sin((t*1.7-n*.8+r*3.9)*2.3));return pb(pb(pb(e[0],e[1],.35*r),e[1],.9*(1-_b(.02,.14,i))),e[2],1-_b(0,.05,a))}},tarn:{name:`Tarnmuster`,punkte:!0,m:e=>(t,n)=>{let r=gb(t*2.4+9,n*1.5),i=gb(t*2.9,n*1.9+20);return pb(pb(e[0],e[1],_b(.5,.515,r)),e[2],_b(.56,.575,i))}},linien:{name:`Höhenlinien`,punkte:!0,m:e=>(t,n)=>{let r=(e,t)=>gb(e*1.1+2,t*.8)*17,i=r(t,n),a=Math.hypot(r(t+.006,n)-i,r(t,n+.006)-i)/.006*.0085+1e-4,o=1-_b(.5,1.2,Math.abs(i-Math.round(i))/a);return pb(pb(e[0],e[1],_b(1.4,12.5,n)),e[2],o*.95)}},batik:{name:`Batik`,punkte:!0,m:e=>(t,n)=>{let r=n-6.9,i=t-1,a=Math.hypot(i,r*.8),o=(Math.sin(Math.atan2(r,i)*3+a*4.2+gb(t*4,n*4)*2.4)*.5+.5)*2;return o<1?pb(e[0],e[1],_b(.1,.9,o)):pb(e[1],e[2],_b(.1,.9,o-1))}},punkt:{name:`Raster`,m:(e,t)=>{let n=e.createLinearGradient(0,0,0,Z);n.addColorStop(0,t[0]),n.addColorStop(1,t[2]),e.fillStyle=n,e.fillRect(0,0,512,Z),e.fillStyle=t[1];for(let t=0;t<132;t++)for(let n=0;n<20;n++){let r=t*27,i=17*Math.max(0,1-Math.abs(r/Z-.5)*2.1);i>1&&(e.beginPath(),e.arc((n+t%2/2)*27,r,i,0,7),e.fill())}}},feuer:{name:`Flammen`,m:(e,t)=>{vb(e,t[0]);for(let[n,r,i]of[[t[1],1,3],[t[2],.68,9]]){let t=p0(i);e.fillStyle=n,e.beginPath(),e.moveTo(-20,-10);for(let n=0;n<9;n++){let i=n/9*256*2,a=(n+1)/9*256*2,o=(i+a)/2,s=Z*(.26+.42*t())*r,c=(t()-.5)*60;e.bezierCurveTo(i+4,s*.5,o+c-22,s*.66,o+c,s),e.bezierCurveTo(o+c+14,s*.7,a+12,s*.55,a,Z*.13*r)}e.lineTo(532,-10),e.fill()}}},spritzer:{name:`Farbspritzer`,m:(e,t)=>{vb(e,t[0]);let n=p0(21);for(let r=0;r<130;r++){let i=t[1+r%2],a=n()*256*2,o=n()*Z,s=6+52*n()**2.4;e.fillStyle=i,e.beginPath();for(let t=0;t<=26;t++){let i=t/26*6.283,c=s*(.86+.22*Math.sin(t*2.4+r)+(n()>.86?.7*n():0));e.lineTo(a+Math.cos(i)*c,o+Math.sin(i)*c)}e.fill();for(let t=0;t<7;t++){let t=n()*6.283,r=s*(1.4+1.8*n());e.beginPath(),e.arc(a+Math.cos(t)*r,o+Math.sin(t)*r,1.5+5*n(),0,7),e.fill()}}}},nacht:{name:`Sternennacht`,m:(e,t)=>{let n=e.createLinearGradient(0,0,0,Z);n.addColorStop(0,t[0]),n.addColorStop(.7,t[1]),n.addColorStop(1,t[0]),e.fillStyle=n,e.fillRect(0,0,512,Z);let r=p0(5);e.fillStyle=t[2];for(let t=0;t<900;t++)e.globalAlpha=.35+.65*r(),e.beginPath(),e.arc(r()*256*2,r()*Z,.8+3.4*r()**5,0,7),e.fill();e.globalAlpha=1}},holz:{name:`Holz`,punkte:!0,m:e=>(t,n)=>{let r=gb(t*1.4,n*.35),i=Math.sin((t*5+r*5.5)*6.283),a=hb(t*90,n*3.5);return pb(pb(e[0],e[1],_b(-.6,.95,i)*.8),e[2],.22*_b(.62,.95,a))}}},xb=Object.keys(bb),Sb=(e,t,n,r={})=>({text:e,stil:t,farbe:n,kontur:``,x:0,y:.8,g:.6,d:0,ski:2,...r}),Cb=(e,t,n={})=>({bild:e,farbe:t,kontur:``,x:0,y:.15,g:.62,d:0,ski:2,...n}),wb=(e,t,n,r,i={})=>({name:e,grund:t,f:n,teile:r,striche:[],belag:n[1],wange:n[0],bindung:`#1b1d22`,unten:!0,...i}),Tb={wolke:wb(`Wolke`,`verlauf`,[`#ff7a45`,`#8f7fc4`,`#0d2338`],[Sb(`Wolke`,`tempo`,`#ffffff`),Cb(`berg`,`#ffffff`,{kontur:`#0d2338`,y:.17})],{belag:`#ff7a45`,wange:`#0d2338`,bindung:`#cfcac0`}),zuckerwatte:wb(`Zuckerwatte`,`fluss`,[`#ff9ecb`,`#7fd6ee`,`#ffffff`],[Sb(`Zucker`,`blase`,`#ffffff`,{kontur:`#5a2d82`,g:.62})],{belag:`#ff86bf`,wange:`#ffffff`,bindung:`#5a2d82`}),nachtschicht:wb(`Nachtschicht`,`nacht`,[`#07091a`,`#3a1c71`,`#ffffff`],[Sb(`Nachtschicht`,`neon`,`#31f0d0`,{g:.44}),Cb(`blitz`,`#31f0d0`,{y:.16})],{belag:`#31f0d0`,wange:`#07091a`}),lava:wb(`Lava`,`marmor`,[`#17100e`,`#ff5a1f`,`#ffc53a`],[Sb(`Lava`,`zacke`,`#ffe9c2`,{kontur:`#17100e`,g:.7})],{belag:`#ff4a12`,wange:`#17100e`}),tiefgang:wb(`Tiefgang`,`linien`,[`#0b3c49`,`#13808a`,`#f2e8cf`],[Sb(`Tiefgang`,`turm`,`#f2e8cf`,{g:.72,kontur:`#0b3c49`})],{belag:`#f2e8cf`,wange:`#0b3c49`}),schach:wb(`Schachmatt`,`karo`,[`#f3f1ea`,`#131418`,`#e4312b`],[Sb(`Matt`,`gotik`,`#e4312b`,{g:.8,kontur:`#f3f1ea`})],{belag:`#e4312b`,wange:`#131418`}),retro:wb(`Siebzig`,`streifen`,[`#f1e2c4`,`#d9622b`,`#7a2e1d`],[Sb(`Siebzig`,`pinsel`,`#7a2e1d`,{g:.72,kontur:`#f1e2c4`}),Cb(`sonne`,`#e9a320`,{kontur:`#7a2e1d`})],{belag:`#e9a320`,wange:`#7a2e1d`}),neon:wb(`Alarm`,`zacken`,[`#101216`,`#d9ff2e`,`#ff3d9a`],[Sb(`Alarm`,`schablone`,`#ffffff`,{g:.72,kontur:`#101216`})],{belag:`#d9ff2e`,wange:`#101216`}),batik:wb(`Sommerloch`,`batik`,[`#5b2a86`,`#ff5d5d`,`#ffd23e`],[Sb(`Sommer`,`blase`,`#ffffff`,{kontur:`#5b2a86`,g:.6}),Cb(`pilz`,`#ff3b30`,{kontur:`#ffffff`})],{belag:`#ffd23e`,wange:`#5b2a86`}),feuer:wb(`Brenner`,`feuer`,[`#0f1013`,`#ff4d1c`,`#ffd23e`],[Sb(`Brenner`,`gotik`,`#ffffff`,{g:.62})],{belag:`#0f1013`,wange:`#ff4d1c`}),atelier:wb(`Atelier`,`spritzer`,[`#f6f4ee`,`#2356d8`,`#ff5a36`],[Sb(`Atelier`,`filzer`,`#14161b`,{g:.66}),Cb(`auge`,`#14161b`)],{belag:`#2356d8`,wange:`#f6f4ee`}),wald:wb(`Unterholz`,`tarn`,[`#3d4a34`,`#7a7a4c`,`#1f2620`],[Sb(`Unterholz`,`schablone`,`#f0e9d2`,{g:.5})],{belag:`#e2702a`,wange:`#1f2620`}),zirbe:wb(`Zirbe`,`holz`,[`#d9a868`,`#a96f38`,`#5e3517`],[Sb(`Zirbe`,`schlicht`,`#3b1f0c`,{g:.5}),Cb(`kristall`,`#3b1f0c`,{g:.55})],{belag:`#3b1f0c`,wange:`#a96f38`,bindung:`#e9e3d4`}),leise:wb(`Leise`,`glatt`,[`#eceae4`,`#15171b`,`#15171b`],[Sb(`leise`,`schlicht`,`#15171b`,{g:.26,y:.9})],{belag:`#15171b`,wange:`#eceae4`,bindung:`#eceae4`})},Eb=e=>JSON.parse(JSON.stringify(e)),e8=(e,t)=>e.bild?i3(e.bild,e.farbe,e.kontur,t):e3(e.text,e.stil,e.farbe,e.kontur,t);function t8(e){let t=e8(e,96),n=e.g*256/96;return[t.b*n,t.h*n]}var n8=new Map;function r8(e,t,n,r=1,i=1){e.save(),e.beginPath(),e.rect(0,0,256,lb),e.clip(),e.drawImage(function(e,t,n){let r=[e.grund,...e.f,t,n].join();if(n8.has(r))return n8.get(r);n8.size>40&&n8.clear();let i=document.createElement(`canvas`),a=n<1?.5:2;i.width=256*a,i.height=lb*a;let o=i.getContext(`2d`),s=bb[e.grund]||bb.glatt;return o.scale(a,a/ub),s.punkte?function(e,t,n,r){let i=Math.round(179.2*r),a=Math.round(lb*.7*r),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`),c=s.createImageData(i,a),l=c.data;for(let e=0;e<a;e++)for(let r=0;r<i;r++){let o=n(r/i+t,e/a*db),s=(e*i+r)*4;l[s]=o[0],l[s+1]=o[1],l[s+2]=o[2],l[s+3]=255}s.putImageData(c,0,0),e.imageSmoothingEnabled=!0,e.drawImage(o,0,0,256,Z)}(o,t,s.m(e.f.map(fb)),n):(o.translate(-t*256,0),s.m(o,e.f,t)),n8.set(r,i),i}(t,n,i),0,0,256,lb),e.scale(1,1/ub);for(let i of t.teile)if(i.ski===2||i.ski===n){let t=Math.max(48,Math.round(i.g*256*r)),n=e8(i,t),a=i.g*256/t;e.save(),e.translate(128+i.x*256,i.y*Z),e.rotate(-Math.PI/2+i.d*Math.PI/180),e.scale(a,a),e.drawImage(n.bild,-n.b/2,-n.h/2),e.restore()}if(t.striche.length){let i=document.createElement(`canvas`);i.width=256*r,i.height=lb*r;let a=i.getContext(`2d`);a.scale(r,r/ub),function(e,t,n){e.lineCap=e.lineJoin=`round`;for(let r of t.striche)if(r.ski===2||r.ski===n){e.globalCompositeOperation=r.weg?`destination-out`:`source-over`,e.strokeStyle=r.c,e.lineWidth=r.w,e.beginPath();let t=r.p;e.moveTo(t[0],t[1]),t.length<4&&e.lineTo(t[0]+.1,t[1]);for(let n=2;n<t.length-2;n+=2)e.quadraticCurveTo(t[n],t[n+1],(t[n]+t[n+2])/2,(t[n+1]+t[n+3])/2);t.length>=4&&e.lineTo(t[t.length-2],t[t.length-1]),e.stroke()}e.globalCompositeOperation=`source-over`}(a,t,n),e.drawImage(i,0,0,256,Z)}e.restore()}function i8(e){let t=(e,t)=>/^#[0-9a-f]{6}$/i.test(e)?e:t,n=(e,t,n,r)=>Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,r=Tb.wolke;if(!e||typeof e!=`object`||!bb[e.grund])return Eb(r);let i=e=>e===0||e===1?e:2;return{name:String(e.name||`Eigener Ski`).slice(0,24),grund:e.grund,f:[0,1,2].map(n=>t(e.f?.[n],r.f[n])),belag:t(e.belag,r.belag),wange:t(e.wange,r.wange),bindung:t(e.bindung,r.bindung),unten:e.unten!==!1,teile:(Array.isArray(e.teile)?e.teile:[]).filter(e=>e&&(n3[e.bild]||typeof e.text==`string`)).slice(0,24).map(e=>({...e.bild?{bild:e.bild}:{text:e.text.slice(0,22),stil:C4[e.stil]?e.stil:`schlicht`},farbe:t(e.farbe,`#ffffff`),kontur:t(e.kontur,``),x:n(e.x,-.6,.6,0),y:n(e.y,0,1,.8),g:n(e.g,.1,2,.6),d:n(e.d,-180,180,0),ski:i(e.ski)})),striche:(Array.isArray(e.striche)?e.striche:[]).filter(e=>e&&Array.isArray(e.p)&&e.p.length>=2&&e.p.every(Number.isFinite)).slice(0,600).map(e=>({c:t(e.c,`#ffffff`),w:n(e.w,1,120,12),ski:i(e.ski),p:e.p,...e.weg?{weg:!0}:{}}))}}var a8=(e,t,n)=>Math.min(n,Math.max(t,e)),o8=(e,t,n)=>(n=a8((n-e)/(t-e),0,1))*n*(3-2*n),s8=(e,t)=>.55*Math.sin(e+t)+.3*Math.sin(e*1.73+t*2.1)+.15*Math.sin(e*3.1+t*.7),c8=class{constructor(){this.koerper=new c2,this.k=new Float64Array(J.N),this.zeit=0,this.ruhe=1,this.arm=1,this.kipp=0,this.hand=[new V,new V],this.handV=[new V,new V],this.koerper.locker={hand:[new V,new V],eng:0},this.v=new V,this.p=new V,this.a=new V,this.t=new V,this.q=new hn,this.saum=new V,this.saumV=new V}stelle(e,t){let{koerper:n,k:r,t:i,a}=this;if((t=a8(t,0,.05))>0&&(i.subVectors(e.v,this.v).multiplyScalar(1/t),(i.length()>60||this.p.distanceToSquared(e.p)>16)&&i.set(0,0,0),i.clampLength(0,26).applyQuaternion(this.q.copy(e.q).invert()),a.lerp(i,Math.min(1,t*14)),this.zeit+=t),this.v.copy(e.v),this.p.copy(e.p),this.#t(this.saum,this.saumV,i.copy(a).multiplyScalar(-.0022).clampLength(0,.03),11,.28,t),e.modus===`sturz`)return this.ruhe=this.arm=this.ruheV=this.armV=0,e.koerper;let o=this.zeit,s=e.modus===`boden`,c=e.modus===`rail`,l=Math.max(e.k[J.GRIFF_L],e.k[J.GRIFF_R]),u=o8(1,9,e.tempo),d=Math.max(o8(.3,.85,Math.abs(e.roll)),o8(.1,.7,Math.abs(e.k[J.DREH])),e.wackeln,.85*e.ladung,+!!e.but,+(e.pop>0)),f=s?1-d:0,p=s?1-.6*d:c?.8:.55;this.#e(`ruhe`,f,f>this.ruhe?4:11,t),this.#e(`arm`,p,8,t),this.#e(`kipp`,+!!c,7,t);let m=this.ruhe*(1-a8(l,0,1)),h=this.arm*(1-a8(l*1.6,0,1)),g=this.kipp;r.set(e.k);let _=s8(o*1.15,0),v=s8(o*2.3,1.7),y=s8(o*.9,4.1),b=u*s8(o*17,2.2),x=g*s8(o*5.2,.6);r[J.HUEFTE]+=m*.3*_,r[J.SEITE]+=m*-.15*_+.09*h*x;let S=m*(.15*y+.05*_);r[J.DREH]+=S,r[J.BEUGE]+=(m*(.05+.1*v)+.006*h*b*!!s)*(1-.8*a8(r[J.BEUGE],0,1));let C=m*(-.2+.08*s8(o*1.4,2.6));r[J.BUECK]+=C,r[J.KOPF_NICK]=a8(r[J.KOPF_NICK]+C+m*.035*s8(o*1.9,5),-.75,.6),r[J.KOPF_GIER]=a8(r[J.KOPF_GIER]-S+m*.2*s8(o*.55,3.3),-1.05,1.05);for(let e=0;e<2;e++){let r=e?1:-1,s=this.hand[e],c=n.locker.hand[e];i.set(a.x*-.0035,a.y*-.0042,a.z*-.003).clampLength(0,.1),i.y+=.004*b+.06*x*r,this.#t(s,this.handV[e],i,e?7.4:8.3,.34,t),c.set(r*(e?-.17:-.14)+.03*s8(o*1.1,e*2),(e?-.14:-.07)+.045*s8(o*1.6,1+e*2.4),(e?.03:-.08)+.085*s8(o*1.25,3+e*2.8)).multiplyScalar(m).addScaledVector(s,h)}return n.locker.eng=m,n.griffArt[0]=e.koerper.griffArt[0],n.griffArt[1]=e.koerper.griffArt[1],n.stelle(r),n}#e(e,t,n,r){let i=e+`V`,a=1+n*r;this[i]=((this[i]||0)+n*n*r*(t-this[e]))/(a*a),this[e]=a8(this[e]+this[i]*r,0,1)}#t(e,t,n,r,i,a){t.addScaledVector(e,-r*r*a).addScaledVector(n,r*r*a).multiplyScalar(1/(1+2*i*r*a)),e.addScaledVector(t,a)}},l8=new hn().setFromAxisAngle(new V(0,1,0),Math.PI),u8=new V(1,1,1),d8=class{constructor(e,t,n,r=2){let i=ab.wolke;this.S=r,this.gruppe=new ui,this.held=new nb(e,n),this.gruppe.add(this.held.mesh),this.held.mat.transparent=!1,this.held.mesh.renderOrder=0,this.bild=[0,1].map(()=>{let e=document.createElement(`canvas`);return e.width=528*r,e.height=lb*r,e}),this.tex=this.bild.map(e=>{let t=new pl(e);return t.colorSpace=ht,t.anisotropy=8,t}),this.biege=[0,1].map(()=>({value:new B})),this.fuss=[-1,1].map((e,t)=>{let n=new ui,r=new su({vertexColors:!0,map:this.tex[t],roughness:.36,side:2});r.onBeforeCompile=e=>{e.uniforms.uBieg=this.biege[t],e.vertexShader=`uniform vec2 uBieg;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
  { float v = max(-transformed.z - 0.18, 0.0), h = max(transformed.z - 0.18, 0.0); transformed.y += uBieg.x * v * v + uBieg.y * h * h; }`)};let a=new ps(new fo,r),o={value:new B},s=new su({vertexColors:!0,roughness:.56,side:2});s.onBeforeCompile=e=>{e.uniforms.uKipp=o,e.vertexShader=`uniform vec2 uKipp;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
  transformed.xz += uKipp * max(transformed.y - 0.1, 0.0);`)};let c=new ps(new fo,s);n.schuh=c,n.seite=e,c.position.y=(e=>.0175+(e.plate?.014:0)+.012)(i),c.position.z=0;for(let e of[a,c])e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,n.add(e);return this.gruppe.add(n),n.kipp=o.value,n.ski=a,n}),this.setzeSki(t),this.anziehen(n),this.leben=new c8,this.v=new V,this.q=new hn,this.m=new U,this.b=[0,0,0,0]}setzeSki(e){let t=[e.wange,e.bindung].join();if(this.bild.forEach((t,n)=>{let r=t.getContext(`2d`);r.setTransform(this.S,0,0,this.S,0,0),r8(r,e,n,this.S),r.save(),r.translate(256,0),function(e,t){e.fillStyle=t.belag,e.fillRect(0,0,256,lb);let n=t.unten&&t.teile.find(e=>e.text);if(!n)return;let r=fb(t.belag),i=r[0]*.3+r[1]*.59+r[2]*.11>130?`#15171b`:`#ffffff`,a=e3(n.text,n.stil,i,``,220),o=Math.min(Z*.72/a.b,204.8/a.h);e.save(),e.scale(1,1/ub),e.translate(128,Z/2),e.scale(-1,1),e.rotate(-Math.PI/2),e.scale(o,o),e.drawImage(a.bild,-a.b/2,-a.h/2),e.restore()}(r,e),r.restore(),r.fillStyle=`#fff`,r.fillRect(512,0,16,lb),this.tex[n].needsUpdate=!0}),t!==this.fest){this.fest=t;let n=function(e){let t=new ib,n=e.len,r=-n*.53,i=n*.47,a=[1,1,1],o=rb(e.base),s=rb(`#8c9097`),c=rb(e.side),l=sb(e),u=e.zwei?ob/528:ob/272,d=r+n*(e.twin?.2:.22),f=i-n*(e.twin?.18:.12),p=t=>{let n=0;if(t<d){let i=(d-t)/(d-r);n+=e.rockT*i*i*(1.25-.25*i)}if(t>f){let r=(t-f)/(i-f);n+=e.rockL*r*r}return n},m=e=>{let t=(e-r)/n;return .0055+.0105*Math.sin(Math.PI*Math.min(1,Math.max(0,(t-.04)/.92)))},h=[];for(let e=0;e<=48;e++){let t=e/48,n=r+(i-r)*t,a=l(n),o=p(n),s=m(n);h.push({z:n,t,w:a,y:o,h:s})}for(let n=0;n<48;n++){let r=h[n],i=h[n+1],l=(e,t,n)=>[t*e.w,e.y+n,e.z],d=(t,n)=>[(1+Math.min(.995,Math.max(.005,.5+n*t.w/Math.max(e.tip,e.tail)*2/1.8)))*u,1-t.t];t.quad(l(r,-.94,0),l(r,.94,0),l(i,.94,0),l(i,-.94,0),e.zwei?a:o,e.zwei&&[d(r,-.94),d(r,.94),d(i,.94),d(i,-.94)]);for(let e of[-1,1]){let n=l(r,e*.94,0),a=l(i,e*.94,0),o=l(i,e,.0022),u=l(r,e,.0022);e>0?t.quad(n,u,o,a,s):t.quad(n,a,o,u,s);let d=l(r,e,.0022),f=l(i,e,.0022),p=[e*i.w*.9,i.y+i.h,i.z],m=[e*r.w*.9,r.y+r.h,r.z];e>0?t.quad(d,m,p,f,c):t.quad(d,f,p,m,c)}for(let n=0;n<6;n++){let o=-.9+1.8*n/6,s=-.9+1.8*(n+1)/6,c=Math.max(e.tip,e.tail)/2,l=(e,t)=>[Math.min(.995,Math.max(.005,.5+t*e.w/c/1.8))*u,1-e.t],d=(e,t)=>e.y+e.h+.0015*(1-t*t);t.quad([o*r.w,d(r,o),r.z],[o*i.w,d(i,o),i.z],[s*i.w,d(i,s),i.z],[s*r.w,d(r,s),r.z],a,[l(r,o),l(i,o),l(i,s),l(r,s)])}}let g=rb(e.bind),_=rb(`#202227`),v=rb(`#b9bec6`),y=m(0)+.0015;e.plate&&t.box(0,y+.007,-.01,.072,.014,.62,_,g);let b=y+(e.plate?.014:0);t.box(0,b+.006,-.01,.064,.012,.5,_);let x=((e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n])(g,_,.35);t.keil(0,b+.03,-.208,.066,.042,.088,.72,.62,g,x);for(let e of[-1,1])t.keil(e*.027,b+.036,-.163,.022,.026,.024,.8,.7,_);t.keil(0,b+.055,-.205,.026,.012,.03,.8,.8,v),t.keil(0,b+.034,.185,.066,.052,.1,.78,.6,g,x),t.keil(0,b+.036,.14,.05,.022,.02,.9,.8,_),t.keil(0,b+.066,.225,.034,.014,.075,.8,.9,_,v);for(let e of[-1,1])t.box(e*.042,b+.012,.2,.006,.006,.12,v);return t.geo()}({...ab.wolke,zwei:!0,side:e.wange,bind:e.bindung});this.fuss[0].ski.geometry.dispose();for(let e of this.fuss)e.ski.geometry=n}}anziehen(e){this.held.anziehen(e);let t=e.schuh.join();if(t!==this.schuhF){this.schuhF=t;for(let t of this.fuss)t.schuh.geometry.dispose(),t.schuh.geometry=cb({schale:e.schuh[0],schaft:e.schuh[1],schnalle:e.schuh[2]},t.seite)}}folge(e,t,n){let r=this.leben.stelle(e,n),i=this.held,{v:a,q:o,m:s}=this;this.gruppe.position.copy(e.fuss).add(t),this.gruppe.quaternion.copy(e.q);for(let e=0;e<m3.length;e++){let t=m3[e],n=i.bones[e];n.matrix.compose(r.P[t],o.copy(r.Q[t]).multiply(l8),u8).multiply(s.makeTranslation(-i.J[t].x,-i.J[t].y,-i.J[t].z)),n.matrixWorldNeedsUpdate=!0}{let t=i.mat.userData.stoff,r=Math.min(1,e.tempo/17);t.uWind.value.x=(t.uWind.value.x+n*(4+9*r))%628.3185,t.uWind.value.y+=(r*r*(e.modus===`sturz`?.5:1)-t.uWind.value.y)*Math.min(1,n*4),t.uSaum.value.set(-this.leben.saum.x,this.leben.saum.y,-this.leben.saum.z)}for(let t=0;t<2;t++){let i=t?`R`:`L`,s=this.fuss[t],c=r.los[t],l=c?r.schuh[t]:r.ski[t];s.position.copy(l.p),s.quaternion.copy(l.q),c?(o.copy(l.q).invert(),s.ski.position.subVectors(r.ski[t].p,l.p).applyQuaternion(o),s.ski.quaternion.copy(o).multiply(r.ski[t].q)):(s.ski.position.set(0,0,0),s.ski.quaternion.identity()),a.subVectors(r.P[`Shin`+i],r.P[`Foot`+i]).applyQuaternion(o.copy(l.q).invert());let u=Math.max(a.y,.1);s.kipp.set(Math.max(-.5,Math.min(.5,a.x/u)),Math.max(-.75,Math.min(.4,a.z/u)));let d=+(e.modus===`boden`),f=d*Math.min(.09,.02*Math.max(0,e.last-.6)+.12*e.sink),p=1-Math.exp(-n*25),m=d*Math.abs(c4(e.druck)[1]),h=f*(1-Math.abs(e.druck))+(e.druck>0?m:0),g=f*.6*(1-Math.abs(e.druck))+(e.druck<0?m:0);this.b[t*2]+=(h-this.b[t*2])*p,this.b[t*2+1]+=(g-this.b[t*2+1])*p,this.biege[t].value.set(this.b[t*2],this.b[t*2+1])}}},f8=(e,t,n)=>Math.min(n,Math.max(t,e)),p8=class{constructor(e){this.cam=new af(58,1,.08,9e3),this.gel=e,this.richt=new V(0,0,-1),this.ziel=new V,this.ort=new V,this.v=new V,this.luft=0,this.stoss=0,this.erst=!0,this.ab=4.6,this.h=1.5}sprung(){this.erst=!0}lift(e,t,n,r,i){let{v:a,ort:o,ziel:s,cam:c,richt:l}=this,u=e=>this.erst?1:1-Math.exp(-e*t);this.erst&&(this.lw=i>5?1.45:.75,this.lh=i>5?.02:.12),this.lw+=n*t*1.5,this.lh=f8(this.lh+r*t*.8,-.35,.9);let d=this.lw+.12*Math.sin((this.lz=(this.lz||0)+t)*.13),f=Math.cos(this.lh);a.set(e.x+Math.sin(d)*i*f,e.y+Math.sin(this.lh)*i,e.z+Math.cos(d)*i*f);let p=this.gel.hoehe(a.x,a.z)+.6;a.y<p&&(a.y=p),o.lerp(a,u(9)),this.erst&&o.copy(a),s.lerp(e,u(12)),this.erst&&s.copy(e),c.position.copy(o),c.lookAt(s),l.set(-Math.sin(d),0,-Math.cos(d)),c.fov=52,c.updateProjectionMatrix(),this.erst=!1}folge(e,t,n){let{v:r,richt:i,ziel:a,ort:o,cam:s}=this,c=e=>this.erst?1:1-Math.exp(-e*n),l=e.tempo;if(r.set(e.v.x,0,e.v.z),e.modus===`sturz`&&l<3?r.copy(i):r.length()<1.2&&r.set(e.f.x,0,e.f.z),r.normalize(),this.erst)i.copy(r);else{let t=Math.atan2(r.x,r.z)-Math.atan2(i.x,i.z);t=Math.atan2(Math.sin(t),Math.cos(t));let n=t*c(e.modus===`luft`?1.5:3.2),a=Math.cos(n),o=Math.sin(n);i.set(i.x*a+i.z*o,0,-i.x*o+i.z*a).normalize()}this.luft+=(+(e.modus===`luft`&&e.luftZeit>.12)-this.luft)*c(2.2);let u=4.1+.055*l+1*this.luft,d=1.25+.35*this.luft,f=e.modus===`sturz`;this.ab+=((f?3.7:u)-this.ab)*c(f?1.6:3),this.h+=((f?2:d)-this.h)*c(f?1.6:3);let p=f8((this.gel.hoehe(t.x+i.x*5,t.z+i.z*5)-this.gel.hoehe(t.x,t.z))/5,-.65,.35);r.copy(t).addScaledVector(i,-this.ab),r.y+=this.h-.45*p*this.ab;let m=this.gel.hoehe(r.x,r.z)+.7;if(r.y<m&&(r.y=m),this.erst)o.copy(r);else{o.x+=(r.x-o.x)*c(16),o.z+=(r.z-o.z)*c(16),o.y+=(r.y-o.y)*c(9);let e=this.gel.hoehe(o.x,o.z)+.5;o.y<e&&(o.y=e)}r.copy(t).addScaledVector(i,1.6+1.2*this.luft),r.y+=.12+.35*p-.5*this.luft,this.erst?a.copy(r):a.lerp(r,c(18)),this.stoss*=Math.exp(-n*7),s.position.copy(o),s.position.y-=this.stoss*.12,s.lookAt(a);let h=56+f8(l-6,0,18)*.7;s.fov+=(h-s.fov)*c(2.5),s.updateProjectionMatrix(),this.erst=!1}},m8=[[`Hips`,.2],[`Chest`,.22],[`Head`,.14],[`HandL`,.08],[`HandR`,.08],[`ForeArmL`,.09],[`ForeArmR`,.09],[`Spine`,.2],[`UpperArmL`,.12],[`UpperArmR`,.12],[`ShinL`,.1],[`ShinR`,.1],[`FootL`,.09],[`FootR`,.09]],h8=12,g8=6e4,_8=class{constructor(e,t,n,r,i){this.m=t,this.n=n,this.schritt=r;let a={type:_,format:T,minFilter:s,magFilter:s,depthBuffer:!1,generateMipmaps:!1};this.a=new sr(n,n,a),this.b=new sr(n,n,a),this.x=this.z=NaN,this.r=e,this.mat=i,this.uTex={value:this.a.texture},this.uBereich={value:new ar(0,0,t,1/n)}}},v8=class{constructor(e,t=2048){this.r=e,this.buch=new Float32Array(g8*h8),this.nB=0,this.kopf=0,this.max=4096;let n=new mf;n.setAttribute(`position`,new wa(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.ib=new ap(new Float32Array(this.max*h8),h8).setUsage(bt),[`aOrt`,`aTief`,`aForm`].forEach((e,t)=>n.setAttribute(e,new go(this.ib,4,t*4))),this.g=n,this.mat=new au({uniforms:{uB:{value:new ar}},depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201,side:2,vertexShader:`attribute vec4 aOrt, aTief, aForm; uniform vec4 uB; varying vec2 vL, vW; varying vec4 vT, vF;
        void main(){ float art = aTief.w, rand = art > 0.5 ? aForm.x * 2.4 : aForm.x + 0.1 + max(aTief.x, max(aTief.y, aTief.z)) * 1.5 + abs(aForm.z) * 0.3;
          float lang = art > 0.5 ? rand : ${(vy.vorn+.12).toFixed(2)}; vL = vec2(position.x * rand, position.y * lang); vT = aTief; vF = aForm;
          vec2 d = aOrt.zw, q = vec2(-d.y, d.x); vW = aOrt.xy + q * vL.x + d * vL.y; gl_Position = vec4((vW - uB.xy) / uB.z * 2.0, 0.0, 1.0); }`,fragmentShader:`varying vec2 vL, vW; varying vec4 vT, vF;
        float h(vec2 p){ vec3 a = fract(vec3(p.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        void main(){
          float r1 = n(vW * 9.0), r2 = n(vW * 31.0), k = (r1 * 0.65 + r2 * 0.35) - 0.5;
          if (vT.w > 0.5) {                                       // Körper im Schnee: runde Mulde mit Wall
            float R = vF.x, l = length(vL) / R + k * 0.5, t = vT.x * (1.0 - smoothstep(0.35, 1.05, l)), w = smoothstep(0.75, 1.15, l) * (1.0 - smoothstep(1.2, 2.2, l));
            gl_FragColor = vec4(t, w * vT.x * 0.42 * (0.5 + r1), max(step(0.01, t) * 0.9, w * r2 * 1.4), 0.4 * step(0.02, t)); return; }
          // Ski: Tiefe vorn, Mitte, hinten; vF: halbe Breite, Versatz der Kante, seitlicher Schub, Pulvertiefe
          float y = vL.y, d = y > 0.0 ? mix(vT.y, vT.x, min(1.0, y / 0.72)) : mix(vT.y, vT.z, min(1.0, -y / 0.8));
          if (d <= 0.0005) discard;
          float ende = 1.0 - smoothstep(${(vy.vorn-.12).toFixed(2)}, ${(vy.vorn+.06).toFixed(2)}, y); ende *= 1.0 - smoothstep(${(vy.hinten-.08).toFixed(2)}, ${(vy.hinten+.04).toFixed(2)}, -y);
          float u = vL.x - vF.y, a = abs(u), pul = smoothstep(0.03, 0.2, vF.w), hb = vF.x + d * 0.16 * k;
          float wand = 0.006 + 0.42 * d, rinne = d * (1.0 - smoothstep(hb, hb + wand, a)) * ende;
          rinne *= mix(1.0, 0.8 + 0.3 * k, pul);                   // lockerer Schnee fällt zum Teil zurück
          float schub = clamp(1.0 + vF.z * sign(u) * 1.6, 0.0, 2.6), m = hb + wand + 0.02 + 0.32 * d + abs(vF.z) * 0.05, b = 0.022 + 0.38 * d + abs(vF.z) * 0.09;
          float am = (a - m) / b, wall = exp(-am * am) * (d * mix(0.3, 0.46, pul) + abs(vF.z) * 0.03) * schub * ende * (0.75 + k);
          float wild = max((1.0 - smoothstep(hb, hb + wand * 1.6, a)) * mix(0.25, 0.75, pul), smoothstep(0.004, 0.03, wall) * (0.45 + r2)) * ende;
          gl_FragColor = vec4(rinne, max(wall, 0.0), wild, (1.0 - smoothstep(hb * 0.8, hb + 0.01, a)) * ende);
        }`}),this.szene=new vi;let r=this.mesh=new ps(n,this.mat);r.frustumCulled=!1,this.szene.add(r),this.cam=new ef,this.kopieMat=new au({uniforms:{t:{value:null},uV:{value:new B}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 u; void main(){ u = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D t; uniform vec2 uV; varying vec2 u; void main(){ vec2 p = u + uV; gl_FragColor = any(lessThan(p, vec2(0.0))) || any(greaterThan(p, vec2(1.0))) ? vec4(0.0) : texture2D(t, p); }`}),this.kopie=new vi;let i=new ps(new xl(2,2),this.kopieMat);i.frustumCulled=!1,this.kopie.add(i),this.nah=new _8(e,t>=2048?44:36,t,2,this.mat),this.fern=new _8(e,300,t,12,this.mat),this.neu=[],this.letzt=[null,null],this.q=new hn,this.v=Array.from({length:5},()=>new V)}#e(e){this.buch.set(e,this.kopf*h8),this.kopf=(this.kopf+1)%g8,this.nB=Math.min(g8,this.nB+1)}leeren(){this.nB=this.kopf=0,this.neu.length=0,this.nah.x=this.fern.x=NaN}ski(e,t){let[n,r,i,a,o]=this.v,s=e.koerper,c=[0,0,0],l=[-.72,0,.8],u=0;if(e.modus===`rail`)this.letzt=[null,null];else{for(let d=0;d<2;d++){let f=s.ski[d],p=this.q.copy(e.q).multiply(f.q),m=0;n.copy(f.p).applyQuaternion(e.q).add(e.fuss);let h=t.tiefe(n.x,n.z),g=e.modus===`boden`&&!(e.luecke>.004),_=Math.abs(c4(e.druck)[1])*.33;a.set(1,0,0).applyQuaternion(p);let v=-.06*Math.max(-1,Math.min(1,a.y*6));for(let i=0;i<3;i++){r.set(v,e.modus===`boden`&&(e.druck>0?i===0:i===2)?_:0,l[i]).applyQuaternion(p).add(n);let a=t.hoehe(r.x,r.z)-r.y;c[i]=a>(g?-.022:0)?Math.max(0,a)+(h>.06?.012:.006):0,m=Math.max(m,c[i])}if(m<=0){this.letzt[d]=null;continue}if(u++,h<.06)for(let e=0;e<3;e++)c[e]=Math.min(c[e],.022);else for(let e=0;e<3;e++)c[e]=Math.min(c[e],h+.05);if(i.set(0,0,-1).applyQuaternion(p),e.modus===`sturz`&&Math.abs(i.dot(t.normale(n.x,n.z,o)))>.35){this.letzt[d]=null;continue}let y=Math.hypot(i.x,i.z)||1,b=i.x/y,x=i.z/y;a.set(1,0,0).applyQuaternion(p);let S=this.letzt[d],C=S?Math.abs((n.x-S.x)*b+(n.z-S.z)*x):9,w=S?Math.abs((n.x-S.x)*-x+(n.z-S.z)*b):9,T=S?Math.abs(b*S.dz-x*S.dx):9;if(C<.22&&w<.03&&T<.03)continue;let E=Math.min(1,Math.abs(a.y)*1.9)*(h<.06?1:.35),D=(e.v.x*-x+e.v.z*b)/Math.max(2,e.tempo),ee=.062*(1-.78*E);this.neu.push(new Float32Array([n.x,n.z,b,x,c[0],c[1],c[2],0,ee,(a.y>0?-1:1)*(.062-ee),Math.max(-1,Math.min(1,D*Math.min(1,e.tempo/5))),h])),this.letzt[d]={x:n.x,z:n.z,dx:b,dz:x}}if(e.modus===`sturz`)for(let[n,r]of m8){o.copy(s.P[n]).applyQuaternion(e.q).add(e.fuss);let i=t.hoehe(o.x,o.z)-(o.y-r*.7),a=t.tiefe(o.x,o.z);if(i<=.01)continue;let c=Math.min(i+.03*Math.min(1,a*4),a*.8+.02),l=this[`k`+n];l&&Math.hypot(l.x-o.x,l.z-o.z)<r*.45&&c<l.m+.015||(this[`k`+n]={x:o.x,z:o.z,m:c},this.neu.push(new Float32Array([o.x,o.z,0,-1,c,c,c,1,r*(a>.1?1.75:.7),0,0,a])))}return u}}#t(e,t,n,r){r&&(this.ib.array.set(n.subarray(0,r*h8)),this.ib.clearUpdateRanges(),this.ib.addUpdateRange(0,r*h8),this.ib.needsUpdate=!0,this.g.instanceCount=r,this.mat.uniforms.uB.value.set(e.x,e.z,e.m,0),this.r.setRenderTarget(t),this.r.render(this.szene,this.cam))}aktualisiere(e,t){let n=this.r,r=n.getRenderTarget(),i=n.autoClear,a=this.tmp||=new Float32Array(this.max*h8);n.autoClear=!1;for(let r of[this.nah,this.fern]){let i=Math.round(e/r.schritt)*r.schritt,o=Math.round(t/r.schritt)*r.schritt;if(i!==r.x||o!==r.z){let e=Math.round(i/r.m*r.n)/r.n*r.m,t=Math.round(o/r.m*r.n)/r.n*r.m,s=r.px,c=r.pz,l=!(Math.abs(e-s)<r.m*.6&&Math.abs(t-c)<r.m*.6),u=r.m/2;this.kopieMat.uniforms.t.value=r.a.texture,this.kopieMat.uniforms.uV.value.set(l?5:(e-s)/r.m,l?5:(t-c)/r.m),n.setRenderTarget(r.b),n.render(this.kopie,this.cam),[r.a,r.b]=[r.b,r.a],r.uTex.value=r.a.texture,r.x=e,r.z=t,r.px=e,r.pz=t,r.uBereich.value.set(e,t,r.m,1/r.n);let d=0;for(let n=0;n<this.nB;n++){let i=n*h8,o=this.buch[i],f=this.buch[i+1];if(!(Math.abs(o-e)>u+2||Math.abs(f-t)>u+2)&&!(!l&&Math.abs(o-s)<u-2&&Math.abs(f-c)<u-2)){for(let e=0;e<h8;e++)a[d*h8+e]=this.buch[i+e];++d===this.max&&(this.#t(r,r.a,a,d),d=0)}}this.#t(r,r.a,a,d),r.x=i,r.z=o,r.sx=e,r.sz=t}}if(this.neu.length){let e=Math.min(this.neu.length,this.max);for(let t=0;t<e;t++)a.set(this.neu[t],t*h8),this.#e(this.neu[t]);for(let t of[this.nah,this.fern]){let n=t.x,r=t.z;t.x=t.sx,t.z=t.sz,this.#t(t,t.a,a,e),t.x=n,t.z=r}this.neu.length=0}n.setRenderTarget(r),n.autoClear=i}},y8=(e,t,n)=>Math.min(n,Math.max(t,e)),b8=(e,t,n)=>(n=y8((n-e)/(t-e),0,1))*n*(3-2*n),x8=-ny.z0,S8={x0:-1410,z0:ny.z0-1420,d:6,nx:471,nz:Math.round((x8+1420+790)/6)+1},C8=T0.weiler||{x:-186,s:560,r:58},w8=T0.fels||1,T8=T0.wald?.ab||0,E8=(e,t)=>{let n=0,r=1,i=0,a=1;for(let o=0;o<5;o++){let s=1-Math.abs(h0(e+o*13.7,t+o*5.1)*2-1);s*=s,n+=r*s*a,i+=r,a=y8(s*1.6,0,1),r*=.5;let c=e*1.72+t*1.05;t=t*1.72-e*1.05,e=c}return n/i};function ex(e,t){let n=Math.max(0,Math.abs(e)-130),r=Math.max(0,-50-t),i=Math.max(0,t-x8),a=Math.hypot(n,r,i);if(a<=0)return 0;let o=e<0,s=e+60*(h0(e*.006,t*.006)-.5),c=t+60*(h0(e*.006+9,t*.006+3)-.5),l=E8(s*.0036+3,c*.0036+8),u=1-.72*b8(x8-330,x8+410,t),d=function(e,t){return h0(e,t)*.55+h0(e*2.03+11.3,t*2.03+4.7)*.28+h0(e*4.1+3.1,t*4.1+9.2)*.17}(e*.004+2,t*.004+5),f=(o?105:165)*(1-Math.exp(-n/230))*(.55+.9*d)*u+b8(8,150,n)*(o?105:330)*w8*(l-.1)*u;f+=230*(1-Math.exp(-r/210))*(.6+.8*d)+b8(10,170,r)*210*(l-.1),f-=420*(1-Math.exp(-i/620))-b8(20,250,i)*60*l,f+=b8(0,30,a)*5*(h0(e*.045,t*.045)-.5)+b8(20,90,a)*9*(h0(e*.021+4,t*.021)-.4),f+=b8(30,140,a)*(16*(E8(e*.013+5,t*.013)-.35)+5*(h0(e*.07,t*.07)-.5)),f-=620*b8(760,1330,a);let p=Math.hypot(e-C8.x,t-C8.s);return p<C8.r*1.7&&(f+=(13+(t-C8.s)*.2-f)*(1-b8(C8.r*.75,C8.r*1.7,p))),f*b8(0,46,a)}var tx=class{constructor(e,t){this.gel=e;let{x0:n,z0:r,d:i,nx:a,nz:o}=S8,s=this.D=new Float32Array(a*o*4),c=this.abs=new Float32Array(a*o);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let o=n+t*i,l=r+e*i,u=ex(o,-l),d=e*a+t;s[d*4]=u,c[d]=u+this.#e(o,l)}let l=Math.hypot(t.x,t.z),u=t.x/l,d=t.z/l,f=t.y/l;for(let e=0;e<o;e++)for(let t=0;t<a;t++){let l=e*a+t,p=n+t*i,m=r+e*i,h=-m,g=l*4,_=Math.max(0,Math.abs(p)-130),v=c[l]+1,y=t&&e&&t<a-1&&e<o-1?Math.hypot(c[l+1]-c[l-1],c[l+a]-c[l-a])/(2*i):0,b=1;for(let e=14,t=0;e<900&&t<44;t++,e+=8+e*.06){let t=y8((p+u*e-n)/i,0,a-1.01),s=y8((m+d*e-r)/i,0,o-1.01),l=t|0,h=s|0,g=h*a+l,_=t-l,y=s-h,x=(c[g]*(1-_)+c[g+1]*_)*(1-y)+(c[g+a]*(1-_)+c[g+a+1]*_)*y;if((b=Math.min(b,.5+(v+f*e-x)/(5+e*.05)))<=0)break}s[g+2]=y8(b,0,1),s[g+3]=b8(.62,1.05,y);let x=h0(p*.011+5,h*.011+2)*.7+h0(p*.04,h*.04)*.3,S=Math.hypot(p-C8.x,h-C8.s);s[g+1]=_>0||h>x8||h<-50?b8(.4,.56,x)*b8(1,.7,y)*b8(175,90,s[g])*b8(C8.r*.9,C8.r*1.3,S)*(T8?b8(T8-200,T8+300,h):1):0}}#e(e,t){return this.gel.hoehe(y8(e,ny.x0,ny.x0+ny.breit),y8(t,ny.z0,ny.z0+ny.lang))}#t(e,t,n){let{x0:r,z0:i,d:a,nx:o,nz:s}=S8,c=this.D,l=y8((e-r)/a,1,o-3),u=y8((t-i)/a,1,s-3),d=l|0,f=u|0,p=l-d,m=u-f,h=e=>{let t=1-e,n=t*t*t/6,r=(3*e*e*e-6*e*e+4)/6,i=e*e*e/6;return[n,r,1-n-r-i,i]},g=h(p),_=h(m),v=0;for(let e=0;e<4;e++)for(let t=0;t<4;t++)v+=c[((f+e-1)*o+d+t-1)*4+n]*g[t]*_[e];return v}innen(e,t){return e>=ny.x0&&e<=ny.x0+ny.breit&&t>=ny.z0&&t<=ny.z0+ny.lang}hoehe(e,t){return this.innen(e,t)?this.gel.hoehe(e,t):this.#e(e,t)+this.#t(e,t,0)}wald(e,t){return this.#t(e,t,1)}sonne(e,t){return y8(this.#t(e,t,2),0,1)}fels(e,t){return this.#t(e,t,3)}},nx=new V(...E0.sonne).normalize(),rx=e=>`vec3(${e.slice(0,3).map(e=>e.toFixed(4)).join(`, `)})`,ix={ab:44,erst:-20,x:lv+3.5,mitte:lv*.36,weit:300,hoch:11.5,n:Math.floor((fv+10)/44)},ax=E0.nacht?`float pool(vec2 w){ float s = -w.y - ${ix.erst.toFixed(1)}, k = floor(s / ${ix.ab.toFixed(1)}), e = 0.0; for (int i = -1; i <= 2; i++) { float j = k + float(i); if (j < 0.0 || j > ${(ix.n-1).toFixed(1)}) continue; float a = s - j * ${ix.ab.toFixed(1)}, b = w.x - ${ix.mitte.toFixed(2)}, c = w.x + ${ix.mitte.toFixed(2)}; e += 0.62 * (pow(1.0 + (a * a + b * b) / ${ix.weit.toFixed(1)}, -1.5) + pow(1.0 + (a * a + c * c) / ${ix.weit.toFixed(1)}, -1.5)); } return min(1.25, e); }`:`float pool(vec2 w){ return 1.0; }`,ox=`const vec3 DUNSTF = ${rx(E0.dunst)}, NEBELF = ${rx(E0.nebel)}, SF = ${rx(E0.schnee.S)}, STRAHLF = ${rx(E0.himmel.sonne)} * ${E0.himmel.sonne[3].toFixed(2)}; float dunstAn(float dist){ return 1.0 - exp(-pow(dist * ${E0.dicht.toFixed(6)}, 1.25)); } ${ax} float nebel(vec3 p){ if (p.y > ${(bv-242).toFixed(1)}) return 0.0; return smoothstep(${(bv-268).toFixed(1)}, ${(bv-345).toFixed(1)}, p.y + 34.0 * (rn(p.xz * 0.0042) - 0.5) + 16.0 * (rn(p.xz * 0.013 + 4.0) - 0.5)); }`,sx=`
float h12(vec2 p){ vec3 a = fract(vec3(p.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
vec3 h32(vec2 p){ vec3 a = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); a += dot(a, a.yxz + 33.33); return fract((a.xxy + a.yzz) * a.zyx); }
float rn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1,0)),f.x), mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x), f.y); }`,cx=`
uniform sampler2D uHang; const vec2 F0 = vec2(${ny.x0.toFixed(1)}, ${ny.z0.toFixed(1)}), FN = vec2(${ny.nx.toFixed(1)}, ${ny.nz.toFixed(1)}), FL = vec2(${ny.breit.toFixed(1)}, ${ny.lang.toFixed(1)});
uniform sampler2D uUm; const vec2 U0 = vec2(${S8.x0.toFixed(1)}, ${S8.z0.toFixed(1)}), UN = vec2(${S8.nx.toFixed(1)}, ${S8.nz.toFixed(1)});
vec4 umland(vec2 w){ vec2 p = (w - U0) / ${S8.d.toFixed(1)}, i = floor(p), f = p - i, g = 1.0 - f; vec2 w0 = g*g*g/6.0, w1 = (3.0*f*f*f - 6.0*f*f + 4.0)/6.0, w3 = f*f*f/6.0, w2 = 1.0 - w0 - w1 - w3, a = w0 + w1, b = w2 + w3, pa = (i - 0.5 + w1 / a) / UN, pb = (i + 1.5 + w3 / b) / UN;
  return (texture2D(uUm, pa) * a.x + texture2D(uUm, vec2(pb.x, pa.y)) * b.x) * a.y + (texture2D(uUm, vec2(pa.x, pb.y)) * a.x + texture2D(uUm, pb) * b.x) * b.y; }
float hang(vec2 w){ vec2 p = clamp(w, F0 + 0.5, F0 + FL - 0.5); float h = texture2D(uHang, ((p - F0) / ${ny.d} + 0.5) / FN).r; 
#ifndef DRIN
  vec2 a = abs(w - p); if (a.x + a.y > 0.001) h += umland(w).r;
#endif
  return h; }`,lx=Math.min(9,pv.length),ux=`uniform vec4 KANTEN[${lx}];`,dx=`
uniform sampler2D uNah, uFern; uniform vec4 uNahB, uFernB;
vec4 spur(vec2 w){ vec2 a = (w - uNahB.xy) / uNahB.z; if (max(abs(a.x), abs(a.y)) < 0.495) return texture2D(uNah, a + 0.5); a = (w - uFernB.xy) / uFernB.z; if (max(abs(a.x), abs(a.y)) < 0.495) return texture2D(uFern, a + 0.5); return vec4(0.0); }
float spurH(vec4 s){ return s.g * exp(-s.r * 26.0) - s.r; }`,fx={x:ny.breit*2,z:ny.lang*2},px=class{constructor(e,t,n=2,r=null){this.foto=r;let i=new Es(e.G,ny.nx,ny.nz,ee,g);i.minFilter=i.magFilter=s,i.needsUpdate=!0;let a=new Es(e.A,ry.nx,ry.nz,T,u);a.minFilter=a.magFilter=s,a.needsUpdate=!0;let o=new Es((this.umland=new tx(e,nx)).D,S8.nx,S8.nz,T,g);o.minFilter=o.magFilter=s,o.needsUpdate=!0;let c=this.baumT=new Es(new Uint8Array(fx.x*fx.z).fill(255),fx.x,fx.z,ee,u);c.minFilter=c.magFilter=s,c.unpackAlignment=1,c.needsUpdate=!0;let l=t.nah,d=t.fern;this.hang={uHang:{value:i},uUm:{value:o}},this.u={...this.hang,uBaum:{value:c},uSchM:{value:new V},uSchR:{value:new V},uSchO:{value:new V},uArt:{value:a},uNah:l.uTex,uNahB:l.uBereich,uFern:d.uTex,uFernB:d.uBereich,uFo:{value:r?.fels},uFoN:{value:r?.felsN},uSonne:{value:nx},uZeit:{value:0},KANTEN:{value:Array.from({length:lx},()=>new ar)}},this.kante=-1,this.gruppe=new ui,this.stufen=[];let f=[600,480,372,300][n],p=[.036,.045,.05,.075][n],m=[360,288,228,180][n],h=p,_=0;for(let e=0;e<6;e++){let t=e?m:f,n=e?Math.floor(_/h)-3:0,r=new ps(this.#e(t,n),this.#t(h,t/2,e?_:0));r.frustumCulled=!1,r.receiveShadow=!0,this.gruppe.add(r);let i=r.material,a=this.#t(h,t/2,e?_:0,!0);a.uniforms.uMitte=i.uniforms.uMitte,a.uniforms.uInnen=i.uniforms.uInnen,this.stufen.push({m:r,zelle:h,N:t,drin:a,voll:i}),_=t/2*h,h*=(e||(t*h/(m/3),h*3),3)}}schatten(e,t,n,r,i=1,a=.85){let o=this.baumT.image.data,s=Math.hypot(nx.x,nx.z),c=-nx.x/s,l=-nx.z/s,u=nx.y/s,d=this.umland.hoehe(e,t);for(let s=-n*.5;s<60;s+=.4){let f=e+c*s,p=t+l*s,m=Math.max(0,s)*u+this.umland.hoehe(f,p)-d;if(m>r)break;let h=n*(1-i*Math.max(0,m)/r)+.15,g=.35+s*.03;for(let e=-h-g;e<=h+g;e+=.4){let t=Math.round((f-l*e-ny.x0)*2-.5),n=Math.round((p+c*e-ny.z0)*2-.5);if(t<0||n<0||t>=fx.x||n>=fx.z)continue;let i=1-a*Math.min(1,Math.max(0,(h+g-Math.abs(e))/(2*g)))*Math.min(1,(r-m)/.8+.2),s=n*fx.x+t;o[s]=Math.min(o[s],i*255)}}}schattenFertig(){this.baumT.needsUpdate=!0}#e(e,t){let n=new Float32Array((e+1)*(e+1)*3),r=[],i=e/2;for(let t=0,r=0;t<=e;t++)for(let a=0;a<=e;a++)n[r++]=a-i,n[r++]=0,n[r++]=t-i;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let o=a-i,s=n-i;if(t>0&&o>=-t&&o<t&&s>=-t&&s<t)continue;let c=n*(e+1)+a,l=c+1,u=c+e+1,d=u+1;a+n&1?r.push(c,u,l,l,u,d):r.push(c,u,d,c,d,l)}let a=new fo;return a.setAttribute(`position`,new wa(n,3)),a.setIndex(new wa(new Uint32Array(r),1)),a}#t(e,t,n,r=!1){let i=new au({lights:!0,defines:{...r?{DRIN:1}:{},...this.foto?{FOTO:1}:{}},uniforms:{...nu.clone(K.lights),uMitte:{value:new B},uInnen:{value:new V(0,0,n)}},vertexShader:`
        #include <common>
        #include <shadowmap_pars_vertex>
        uniform vec2 uMitte; varying vec3 vW; ${sx} ${cx} ${dx}
        void main(){
          const float Z = ${e.toFixed(5)}; vec2 w = uMitte + position.xz * Z; float r = max(abs(position.x), abs(position.z)) / ${t.toFixed(1)}, g = Z * 3.0;
          w = mix(w, floor(w / g + 0.5) * g, smoothstep(0.82, 0.96, r));
          vW = vec3(w.x, hang(w) + spurH(spur(w)), w.y);
          vec3 transformedNormal = normalMatrix * vec3(0.0, 1.0, 0.0); vec4 worldPosition = vec4(vW, 1.0), mvPosition = viewMatrix * worldPosition;
          gl_Position = projectionMatrix * mvPosition;
          #include <shadowmap_vertex>
        }`.replace(`#include <shadowmap_pars_vertex>`,`#define HAS_NORMAL
#include <shadowmap_pars_vertex>`),fragmentShader:`
        #include <common>
        #include <packing>
        #include <lights_pars_begin>
        #include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        uniform vec3 uSonne, uInnen, uSchM, uSchR, uSchO; uniform sampler2D uBaum; uniform vec2 uMitte; uniform sampler2D uArt, uFo, uFoN; varying vec3 vW; ${ux} ${sx} ${ox} ${cx} ${dx}
        float gesamt(vec2 w){ return spurH(spur(w)); }
        vec3 glitzer(vec2 w, vec3 N, vec3 V, float dist, float dichte){            // einzelne Kristalle, Größe wächst mit der Entfernung
          vec3 H = normalize(V + uSonne), s = vec3(0.0); float l = log2(max(dist, 1.0) * 0.55), a = floor(l), m = l - a;
          for (int i = 0; i < 2; i++) { float c = 0.0065 * exp2(a + float(i)); vec2 p = w / c, z = floor(p); vec3 r = h32(z); vec2 o = fract(p) - 0.25 - 0.5 * r.xy;
            vec3 k = normalize(N + (h32(z + 17.3) - 0.5) * vec3(1.5, 0.5, 1.5)); float g = smoothstep(0.988, 0.9995, dot(k, H)) * step(r.z, dichte) * smoothstep(0.3, 0.08, length(o)); s += g * mix(vec3(1.0, 0.86, 0.7), vec3(0.75, 0.88, 1.0), h12(z + 5.1)) * (i == 0 ? 1.0 - m : m); }
          return s; }
        float fb(vec2 p){ return rn(p) * 0.55 + rn(p * 2.1 + 5.3) * 0.28 + rn(p * 4.3 + 1.7) * 0.17; }
        // Gebrochener Fels: jede Zelle ist eine eigene, schräge Bruchfläche. Rückgabe: Neigung, Abstand zur Kante, Zufall
        vec4 bruch(vec2 p){ vec2 i = floor(p), f = p - i; float a = 9.0, b = 9.0; vec3 g = vec3(0.0); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 z = vec2(float(x), float(y)); vec3 r = h32(i + z); vec2 d = z + 0.15 + 0.7 * r.xy - f; float l = dot(d, d); if (l < a) { b = a; a = l; g = h32(i + z + 31.7); } else if (l < b) b = l; } return vec4(g.xy - 0.5, sqrt(b) - sqrt(a), g.z); }
        float rippe(vec2 p){ p.x += (rn(p * 0.03) - 0.5) * 26.0; return rn(p * vec2(0.055, 0.012)) * 9.0 + rn(p * vec2(0.13, 0.04) + 3.0) * 3.2; }
        void main(){
          vec2 w = vW.xz; vec2 ab = abs(w - uInnen.xy); if (max(ab.x, ab.y) < uInnen.z - ${(e*1.2).toFixed(4)}) discard;
          vec3 V = cameraPosition - vW; float dist = length(V); V /= dist;
          vec4 art = texture2D(uArt, (clamp(w, F0 + vec2(5.0, 30.0), F0 + FL - vec2(5.0, 30.0)) - F0 + 0.5) / vec2(${ry.nx.toFixed(1)}, ${ry.nz.toFixed(1)})); float pul = smoothstep(0.08, 0.3, art.r), harsch = art.g, piste = art.b;
          vec4 sp = spur(w); float nah1 = 1.0 - smoothstep(9.0, 26.0, dist), nah2 = 1.0 - smoothstep(25.0, 90.0, dist);
          // Normale: Hang, Spuren, Oberfläche
          float e = max(0.25, dist * 0.006); vec2 dg = vec2(hang(w + vec2(e, 0.0)) - hang(w - vec2(e, 0.0)), hang(w + vec2(0.0, e)) - hang(w - vec2(0.0, e))) / (2.0 * e);
          bool fein = max(abs(w.x - uNahB.x), abs(w.y - uNahB.y)) < uNahB.z * 0.49; float t = fein ? uNahB.z * uNahB.w * 1.15 : uFernB.z * uFernB.w; t = max(t, dist * 0.0012);
          float R = fein ? 0.11 : 0.4, R2 = R * 2.6, h0 = spurH(sp), hm = 0.0, hm2 = 0.0; vec2 ds = vec2(0.0); bool spurDa = false;
          if (dist < 160.0 && max(abs(w.x - uFernB.x), abs(w.y - uFernB.y)) < uFernB.z * 0.5 + 1.0) {
            vec4 r1 = vec4(gesamt(w + vec2(R, R)), gesamt(w + vec2(-R, R)), gesamt(w + vec2(R, -R)), gesamt(w - vec2(R, R))), r2 = vec4(gesamt(w + vec2(R2, 0.0)), gesamt(w - vec2(R2, 0.0)), gesamt(w + vec2(0.0, R2)), gesamt(w - vec2(0.0, R2)));
            hm = dot(r1, vec4(0.25)); hm2 = dot(r2, vec4(0.25)); spurDa = dot(abs(r1) + abs(r2), vec4(1.0)) + abs(h0) > 0.0005;
            if (spurDa) ds = vec2(gesamt(w + vec2(t, 0.0)) - gesamt(w - vec2(t, 0.0)), gesamt(w + vec2(0.0, t)) - gesamt(w - vec2(0.0, t))) / (2.0 * t);
          }
          // Land rundherum: Fels an steilen Stellen, Waldboden, Schatten der Berge
          
          #ifdef DRIN
          const bool aussen = false; const vec4 um = vec4(0.0, 0.0, 1.0, 0.0);
          #else
          bool aussen = abs(w.x) > 130.5 || w.y > F0.y + FL.y || w.y < F0.y; vec4 um = aussen ? umland(w) : vec4(0.0, 0.0, 1.0, 0.0);
          #endif
            // die Fahrfläche selbst liegt ganz in der Sonne
          vec3 fotoF = vec3(0.0); float fels = 0.0, korn = 0.0; vec2 df = vec2(0.0); vec3 Nf = vec3(0.0, 1.0, 0.0);
          if (aussen) {
            float st = length(dg), fe = clamp(dist * 0.004, 0.4, 5.0), g0 = fb(w * 0.11), g1 = fb((w + vec2(fe, 0.0)) * 0.11), g2 = fb((w + vec2(0.0, fe)) * 0.11); df = vec2(g1 - g0, g2 - g0) / fe * 2.2; korn = g0;
            float wand = smoothstep(0.62, 0.95, st + (g0 - 0.5) * 0.5) * smoothstep(0.0, 40.0, um.r);
            if (wand > 0.01) {                                        // Felswand: Relief aus Rippen und Bändern, auf jedem Absatz liegt Schnee
              vec3 Nb = normalize(vec3(-dg.x, 1.0, -dg.y)); vec2 g = abs(Nb.xz); float bx = smoothstep(-0.25, 0.25, g.x - g.y), h = clamp(dist * 0.0045, 0.35, 4.0); vec2 p = bx > 0.5 ? vec2(w.y, vW.y) : vec2(w.x, vW.y); float r0 = rippe(p); vec2 gr = vec2(rippe(p + vec2(h, 0.0)) - r0, rippe(p + vec2(0.0, h)) - r0) / h;
              vec2 q = p + (rn(p * 0.22) - 0.5) * 3.0; float f3 = 1.0 - smoothstep(60.0, 220.0, dist), f2 = 1.0 - smoothstep(250.0, 700.0, dist); vec4 b1 = bruch(q * vec2(0.085, 0.06)), b2 = f2 > 0.0 ? bruch(q * vec2(0.27, 0.2) + 7.0) : vec4(0.0, 0.0, 1.0, 0.0), b3 = f3 > 0.0 ? bruch(q * vec2(0.9, 0.7)) : vec4(0.0);
              #ifdef FOTO                                              // Fotofels in drei Größen, die gerechneten Brüche geben nur noch die groben Blöcke
              { float px = log2(max(1.0, dist * 1.5)); vec2 pa = p * 0.021, pb = p * vec2(0.071, 0.064) + 0.37, pc = p * 0.23 + 0.11; vec3 ta = textureLod(uFo, pa, max(0.0, px - 5.6)).rgb, tb = textureLod(uFo, pb, max(0.0, px - 3.9)).rgb, tc = textureLod(uFo, pc, max(0.0, px - 2.2)).rgb;
                fotoF = ta * mix(vec3(1.0), tb * 3.4, 0.8 * f2) * mix(vec3(1.0), tc * 3.2, 0.7 * f3); vec2 nn = (textureLod(uFoN, pa, max(0.0, px - 5.6)).xy * 2.0 - 1.0) * 1.3 + (textureLod(uFoN, pb, max(0.0, px - 3.9)).xy * 2.0 - 1.0) * 1.2 * f2 + (textureLod(uFoN, pc, max(0.0, px - 2.2)).xy * 2.0 - 1.0) * 0.9 * f3; gr = gr * 0.8 - nn; b1.xy *= 0.55; b2.xy *= 0.3; b3.xy *= 0.0; b1.w = b2.w = 0.5; }
              #endif
              gr += b1.xy * vec2(1.5, 1.7) + b2.xy * vec2(1.1, 1.3) * f2 + b3.xy * vec2(0.7, 0.8) * f3; float riss = min(smoothstep(0.0, 0.07, b1.z), mix(1.0, smoothstep(0.0, 0.1, b2.z), 0.7 * f2));
              Nf = normalize(Nb - vec3(mix(gr.x, 0.0, step(0.5, bx)), gr.y, mix(0.0, gr.x, step(0.5, bx)))); korn = clamp(0.32 + 0.2 * b1.w + 0.24 * b2.w * f2 + 0.02 * r0, 0.0, 1.0) * (0.45 + 0.55 * riss); fels = wand * smoothstep(0.84, 0.70, Nf.y + (rn(w * 0.6) - 0.5) * 0.12);
            }
          }
          // Wind und Körnung
          vec2 dm = df;
          if (nah2 < 1.0 || pul > 0.0) { vec2 q = w * vec2(0.42, 0.15) + rn(w * 0.07) * 2.0; float a = rn(q), b = rn(q + vec2(0.12, 0.0)), c = rn(q + vec2(0.0, 0.12)); dm += vec2(b - a, c - a) * (0.75 * pul + 0.3 * harsch) * (1.0 - fels); }   // Windwellen im Pulver
          { vec2 q = w * vec2(1.7, 0.8); float a = rn(q), b = rn(q + vec2(0.2, 0.0)), c = rn(q + vec2(0.0, 0.2)); dm += vec2(b - a, c - a) * (0.16 * pul + 0.1 * harsch + 0.03); }
          if (nah2 > 0.0) { vec2 q = w * vec2(9.0, 3.2) + rn(w * 1.3) * 3.0; float a = rn(q), b = rn(q + vec2(0.25, 0.0)), c = rn(q + vec2(0.0, 0.25)); dm += vec2(b - a, c - a) * nah2 * (0.13 * harsch + 0.055 * pul); }
          if (nah1 > 0.0) { vec3 r = h32(floor(w * 260.0)) - 0.5; vec3 r2 = h32(floor(w * 95.0)) - 0.5; dm += (r.xy * 0.2 * (1.0 - smoothstep(2.0, 7.0, dist)) + r2.xy * 0.16 * nah1) * (0.55 + 0.6 * sp.b); }
          // aufgewühlt: Brocken
          float wild = clamp(sp.b, 0.0, 1.0);
          if (wild > 0.02 && dist < 60.0) { vec2 q = w * 24.0; float a = rn(q), b = rn(q + vec2(0.3, 0.0)), c = rn(q + vec2(0.0, 0.3)); vec2 q2 = w * 60.0; float a2 = rn(q2), b2 = rn(q2 + vec2(0.3, 0.0)), c2 = rn(q2 + vec2(0.0, 0.3)); dm += (vec2(b - a, c - a) * 1.3 + vec2(b2 - a2, c2 - a2) * 0.9 * nah1) * wild * (0.35 + 0.65 * pul) * (1.0 - smoothstep(20.0, 60.0, dist)); }
          // Präparierte Piste: feine Rillen in Fallrichtung
          float cordAn = piste * (1.0 - smoothstep(0.1, 0.5, sp.a + wild * 0.8)) * (1.0 - smoothstep(0.18, 0.55, fwidth(w.x) / 0.028)) * (1.0 - smoothstep(10.0, 28.0, dist)); dm.x += cos(w.x / 0.028 * 3.14159) * 0.3 * cordAn;
          // Walzenbahnen: je 5 Meter ein eigener Strich, dazwischen eine feine Naht. Dazu alte Schwünge anderer Fahrer.
          float bahn = 0.0, alt = 0.0; if (piste > 0.02 && !aussen) { float x = w.x + 0.35 * sin(w.y * 0.021), b = x / 5.0, bf = fract(b), zu = h12(vec2(floor(b), 3.0)); bahn = (mod(floor(b), 2.0) * 2.0 - 1.0) * (0.6 + 0.4 * zu); float br = clamp(fwidth(x) * 1.5, 0.05, 0.6), na = smoothstep(br + 0.04, 0.0, min(bf, 1.0 - bf) * 5.0) * 0.05 / br; dm.x += (bf < 0.5 ? 1.0 : -1.0) * na * 0.5 * piste; alt += na * 0.6;
            if (dist < 160.0) for (int i = 0; i < 5; i++) { float fi = float(i), q = -w.y * (0.055 + 0.011 * fi) + fi * 2.1, sx = (fi - 2.0) * 5.6 + (2.4 + 0.5 * fi) * sin(q) + 1.6 * sin(-w.y * 0.013 + fi), d = abs(abs(w.x - sx) - 0.14), wb = max(0.035, dist * 0.0016); if (d > wb * 1.7) continue; float l = smoothstep(wb * 1.7, wb * 0.4, d) * (0.4 + 0.6 * abs(cos(q))) * min(1.0, 0.05 / wb) * (0.35 + 0.65 * rn(vec2(w.y * 0.09, fi * 7.0))); alt += l; dm.x += l * 0.35 * sign(w.x - sx); } alt *= piste * (1.0 - smoothstep(110.0, 160.0, dist)); }
          vec2 d2 = dg + ds + dm; vec3 N = normalize(mix(vec3(-d2.x, 1.0, -d2.y), Nf, smoothstep(0.0, 0.5, fels))), Ng = normalize(vec3(-(dg + ds * 0.6).x, 1.0, -(dg + ds * 0.6).y));
          // Umgebungsverdeckung in Rinnen, kurzer Sonnenstrahl über die Spurenkarte
          float ao = 1.0 / (1.0 + max(0.0, (hm - h0) * 5.5 / (R / 0.11) + (hm2 - h0) * 2.6 / (R / 0.11))), buckel = clamp((h0 - hm) * 9.0, 0.0, 1.0);
          float strahl = 1.0; if (spurDa && dist < 45.0) { vec2 sd = uSonne.xz; float st = uSonne.y + dot(dg, sd); for (int i = 1; i <= 6; i++) { float s = (fein ? 0.035 : 0.14) * float(i) * (0.8 + 0.4 * h12(gl_FragCoord.xy)); float hs = gesamt(w + sd * s) - h0 - (uSonne.y - dot(dg, sd)) * s; strahl = min(strahl, 1.0 - smoothstep(0.0, 0.012 + 0.12 * s, hs)); } }
          vec3 sv = vW - uSchM; float imB = 1.0 - smoothstep(20.0, 25.0, max(abs(dot(sv, uSchR)), abs(dot(sv, uSchO)))), baum = aussen ? 1.0 : texture2D(uBaum, (w - F0) / FL).r;
          float sch = min((imB > 0.0 ? mix(baum, getShadowMask(), imB) : baum), smoothstep(0.05, 0.95, um.b)) * strahl;
          // Licht
          float nl = dot(N, uSonne), ng = dot(Ng, uSonne), wrap = mix(0.12, 0.3, pul), dif = clamp((nl + wrap) / (1.0 + wrap), 0.0, 1.0); dif *= dif * 0.5 + 0.55;
          vec3 S = SF * pool(w), himmel = mix(${rx(E0.schnee.unten)}, ${rx(E0.schnee.oben)}, N.y * 0.5 + 0.5) * (0.62 + 0.38 * N.y);
          vec3 alb = mix(vec3(0.93, 0.95, 0.97), vec3(0.955, 0.965, 0.98), pul); if (aussen) { vec3 fc = mix(vec3(0.10, 0.10, 0.115), vec3(0.37, 0.34, 0.32), korn) * (0.75 + 0.5 * rn(vec2(vW.y * 0.7, dot(w, vec2(0.05))))); 
          #ifdef FOTO
            { float l = dot(fotoF, vec3(0.35, 0.45, 0.2)); fc = mix(vec3(l) * vec3(0.98, 0.99, 1.03), fotoF, 0.28) * 1.25; }
          #endif
            alb = mix(alb, fc, fels); alb = mix(alb, alb * vec3(0.5, 0.58, 0.68), um.g * 0.55 * smoothstep(60.0, 300.0, dist)); pul *= 1.0 - fels; }
          alb *= 1.0 - 0.05 * wild - 0.05 * sp.a * piste - 0.04 * harsch + 0.022 * bahn * piste - 0.10 * alt;
          vec3 aoF = pow(vec3(ao), vec3(1.25, 0.92, 0.62));
          vec3 col = alb * (S * dif * sch + himmel * aoF);
          // Licht, das durch den Schnee kommt: bläulich aus Schatten und Rinnen, warm-hell an dünnen Graten im Gegenlicht
          float gegen = pow(clamp(dot(-V, uSonne), 0.0, 1.0), 3.0), tiefe = clamp(sp.r * 5.0, 0.0, 1.0);
          col += ${rx(E0.schnee.durch)} * (1.0 - sch * dif) * (0.25 + 0.75 * tiefe) * ao * (0.55 + 0.45 * pul);
          col += S * vec3(0.62, 0.86, 1.0) * gegen * (0.10 + 0.9 * buckel) * (0.35 + 0.65 * pul) * (0.35 + 0.65 * sch) * clamp(1.1 - nl, 0.0, 1.0);
          // Glanz: Harsch spiegelt, Piste matt, Pulver kaum
          vec3 H = normalize(V + uSonne); float nh = max(dot(N, H), 0.0), fr = 0.04 + 0.96 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
          col += S * sch * fr * (harsch * (1.0 - wild) * (pow(nh, 90.0) * 9.0 + pow(nh, 14.0) * 1.1) + piste * pow(nh, 26.0) * 1.6 * (1.0 + sp.a) + pul * pow(nh, 7.0) * 0.5);
          col += himmel * harsch * (1.0 - wild) * pow(1.0 - max(dot(N, V), 0.0), 4.0) * 0.5;
          if (dist < 75.0) col += glitzer(w, normalize(N + vec3(0.0, 0.6, 0.0)), V, dist, mix(0.35, 0.75, pul) * (1.0 - fels) * (1.0 - 0.5 * harsch)) * ${E0.flocken?`1.5`:`7.0`} * pool(w) * sch * (0.4 + 0.6 * pul) * (1.0 - smoothstep(35.0, 75.0, dist)) * smoothstep(-0.1, 0.3, ng);
          // Farblinien an Kante, Tischende und Landung, wie im echten Park
          if (piste > 0.05 && nah2 > 0.0) for (int i = 0; i < ${lx}; i++) { vec4 k = KANTEN[i]; float s = -w.y, x = abs(w.x - k.x); if (s < k.y - 13.0 || s > k.w + 2.0 || x > k.z + 1.6 && s < k.w) continue;
            float l = max((1.0 - smoothstep(0.05, 0.085, abs(s - k.y + 0.14))) * step(x, k.z - 0.44), (1.0 - smoothstep(0.04, 0.07, abs(x - k.z + 0.5))) * step(k.y - 9.0, s) * step(s, k.y - 0.14)); l = max(l, (1.0 - smoothstep(0.08, 0.13, abs(s - k.w - 1.0))) * step(abs(w.x), ${(lv-1).toFixed(1)}));
            col = mix(col, col * vec3(0.10, 0.30, 0.86), l * (0.55 + 0.45 * rn(w * 14.0)) * 0.8 * (1.0 - wild) * smoothstep(0.62, 0.86, Ng.y)); }
          // Dunst
          float du = dunstAn(dist); vec3 dunst = DUNSTF + STRAHLF * 0.3 * pow(max(dot(-V, uSonne), 0.0), 6.0); col = mix(col, dunst, du); col = mix(col, NEBELF + STRAHLF * 0.25 * pow(max(dot(-V, uSonne), 0.0), 4.0), nebel(vW));
          gl_FragColor = vec4(clamp(col, 0.0, 40.0), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});return Object.assign(i.uniforms,this.u),i}folge(e,t){{let e=pv.findIndex(e=>e.tisch>-t-60);e<0&&(e=pv.length),(e=Math.max(0,Math.min(pv.length-lx,e)))!==this.kante&&(this.kante=e,this.u.KANTEN.value.forEach((t,n)=>{let r=pv[e+n];t.set(r.x,r.s,r.breit,r.tisch)}))}let n=0,r=0;this.stufen.forEach(({m:i,zelle:a,N:o,drin:s,voll:c},l)=>{let u=a*3,d=Math.round(e/u)*u,f=Math.round(t/u)*u,p=i.material.uniforms;p.uMitte.value.set(d,f),p.uInnen.value.x=n,p.uInnen.value.y=r,n=d,r=f;let m=o/2*a+a*3;i.material=!this.immer&&d-m>ny.x0+1&&d+m<ny.x0+ny.breit-1&&f-m>ny.z0+1&&f+m<ny.z0+ny.lang-1?s:c})}},mx=()=>Math.random()-.5,hx=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))))*n*(3-2*n),gx=class{constructor(e,t,n=1){this.gel=e,this.nW=Math.round(2400*n),this.nB=Math.round(1100*n);let r=this.n=this.nW+this.nB;this.wIdx=0,this.bIdx=0,this.p=new Float32Array(r*3),this.v=new Float32Array(r*3),this.alter=new Float32Array(r).fill(9),this.dauer=new Float32Array(r).fill(1),this.gr=new Float32Array(r),this.wuchs=new Float32Array(r),this.st=new Float32Array(r);let i=new mf;i.setAttribute(`position`,new wa(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.aO=new rc(new Float32Array(r*4),4).setUsage(bt),this.aZ=new rc(new Float32Array(r*4),4).setUsage(bt),i.setAttribute(`ort`,this.aO),i.setAttribute(`zust`,this.aZ),this.g=i,i.instanceCount=0;let a=new au({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:5,blendSrc:201,blendDst:205,uniforms:{...t,uSonne:{value:nx},uMuster:{value:function(){let e=new Uint8Array(16384),t=e=>{let t=new Float32Array(e*e).map(Math.random);return(n,r)=>{n*=e/128,r*=e/128;let i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;o=o*o*(3-2*o),s=s*s*(3-2*s);let c=(n,r)=>t[r%e*e+n%e];return(c(i,a)*(1-o)+c(i+1,a)*o)*(1-s)+(c(i,a+1)*(1-o)+c(i+1,a+1)*o)*s}},n=[t(8),t(18),t(40)];for(let t=0;t<128;t++)for(let r=0;r<128;r++)e[t*128+r]=255*(n[0](r,t)*.55+n[1](r,t)*.3+n[2](r,t)*.15);let r=new Es(e,128,128,ee);return r.wrapS=r.wrapT=es,r.magFilter=s,r.minFilter=l,r.generateMipmaps=!0,r.needsUpdate=!0,r}()}},vertexShader:`attribute vec4 ort, zust; varying vec2 vU; varying float vL; varying vec4 vZ; varying vec3 vW; uniform vec3 uSonne; void main(){ vU = position.xy; vZ = zust; vec3 c = ort.xyz, r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), o = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float w = zust.z * 6.283, s = sin(w), k = cos(w); vec2 q = vec2(position.x * k - position.y * s, position.x * s + position.y * k); vL = dot(q, vec2(dot(r, uSonne), dot(o, uSonne))); vW = c + (r * q.x + o * q.y) * ort.w; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`varying vec2 vU; varying float vL; varying vec4 vZ; varying vec3 vW; uniform vec3 uSonne; uniform sampler2D uMuster; ${sx} ${cx} ${ox}
        void main(){
          float l = length(vU); if (l > 1.0) discard; vec3 V = vW - cameraPosition; float d = length(V); V /= d; float gegen = pow(max(dot(V, uSonne), 0.0), 4.0), du = dunstAn(d); vec3 S = SF * ${E0.flocken?`0.9`:`0.66`} * pool(vW.xz), him = ${rx(E0.schnee.oben.map((e,t)=>(e+E0.schnee.unten[t])*1.17))};
          if (vZ.y > 0.5) {                                    // Brocken: kleiner, unrunder Klumpen
            float rand = 0.72 + 0.28 * rn(vU * 2.3 + vZ.z * 50.0); if (l > rand) discard; vec3 n = normalize(vec3(vU / rand, sqrt(max(0.0, 1.0 - l * l / rand / rand)))); vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), o = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
            vec3 N = normalize(r * n.x + o * n.y - V * n.z); vec3 c = S * clamp(dot(N, uSonne) * 0.55 + 0.5, 0.0, 1.0) + him * (0.72 + 0.25 * N.y) + S * gegen * 0.5; gl_FragColor = vec4(mix(c * 0.95, DUNSTF, du), 1.0) * vZ.x;
          } else {
            float f = texture2D(uMuster, vU * 0.2 + vZ.z * vec2(37.0, 11.0)).r, a = smoothstep(1.0, 0.15, l + (f - 0.5) * 0.9); a *= a * vZ.x; if (a < 0.003) discard;
            float ab = vW.y - hang(vW.xz); a *= smoothstep(-0.05, 0.22, ab) * smoothstep(0.6, 4.2, d);
            float ho = clamp(0.5 + 0.75 * vL + (f - 0.5) * 1.5, 0.0, 1.25); vec3 c = S * (0.2 + 0.95 * ho) + him * (0.62 + 0.2 * ho) + S * gegen * 1.1 * (1.0 - 0.6 * a);
            float gl = step(0.992, h12(floor(vW.xz * 210.0) + floor(vW.y * 210.0) * 7.0)) * smoothstep(1.5, 4.0, d) * vZ.w; gl_FragColor = vec4(mix(c, DUNSTF, du) * a + S * gl * a * 3.0, a);
          }
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new ps(i,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.r=new V,this.a=new V,this.q=new hn,this.rest=[0,0,0,0],this.liste=[]}#e(e,t,n,r,i,a,o,s,c,l,u){let d=e*3;this.p[d]=t,this.p[d+1]=n,this.p[d+2]=r,this.v[d]=i,this.v[d+1]=a,this.v[d+2]=o,this.alter[e]=0,this.dauer[e]=s,this.gr[e]=c,this.wuchs[e]=l,this.st[e]=u}wolke(e,t,n,r,i,a,o=1.2,s=.12,c=.7,l=.5){this.#e(this.wIdx,e,t,n,r,i,a,o,s,c,l),this.wIdx=(this.wIdx+1)%this.nW}brocken(e,t,n,r,i,a,o=.018){this.#e(this.nW+this.bIdx,e,t,n,r,i,a,2.2,o,0,1),this.bIdx=(this.bIdx+1)%this.nB}stoss(e,t,n,r,i,a,o){let s=Math.round(80*a*(.2+o*1.8));for(let o=0;o<s;o++){let o=Math.random()*6.283,s=(.6+2.6*Math.random())*(.5+a),c=Math.cos(o),l=Math.sin(o);this.wolke(e+c*.3,t+.05,n+l*.4,r*.55*Math.random()+c*s,.4+3.4*Math.random()*a,i*.55*Math.random()+l*s,.9+1.3*Math.random(),.12+.14*Math.random(),.9,.55)}for(let o=0;o<s*.8;o++){let o=Math.random()*6.283,s=.8+3.2*Math.random();this.brocken(e+Math.cos(o)*.3,t+.05,n+Math.sin(o)*.4,r*.5*Math.random()+Math.cos(o)*s,1+3.6*Math.random()*a,i*.5*Math.random()+Math.sin(o)*s,.006+.022*Math.random()**2)}}ausSturz(e,t){if(e.puppe.schlaf)return;let{gel:n}=this;for(let r of e.puppe.alle){if(r.kontakt<.5)continue;let e=Math.hypot(r.v.x,r.v.z);if(e<1)continue;let i=hx(.05,.25,n.tiefe(r.x.x,r.x.z)),a=r.ski?.5:Math.min(1,r.m/9);for(r.rest=(r.rest||0)+t*e*a*(1.6+4.5*i);r.rest>1;){r.rest--;let t=r.x.x+mx()*.3,a=r.x.z+mx()*.3,o=n.hoehe(t,a)+.03,s=.25+.5*Math.random();Math.random()<.6?this.wolke(t,o,a,r.v.x*s+mx()*1.6,(.3+.16*e)*(.4+Math.random()),r.v.z*s+mx()*1.6,.5+(.6+1.3*i)*Math.random(),.07+.07*i,.4+.4*i,.16+.26*i):this.brocken(t,o,a,r.v.x*s*1.2+mx()*2,(.6+.22*e)*(.4+Math.random()),r.v.z*s*1.2+mx()*2,.005+(.01+.018*i)*Math.random()**2)}}}ausSki(e,t){let{gel:n,a:r,r:i,q:a}=this,o=e.koerper,s=e.tempo;if(!(e.modus===`luft`||e.modus===`rail`||s<.8)){if(e.modus===`sturz`)return this.ausSturz(e,t);for(let c=0;c<2;c++){let l=o.ski[c];r.copy(l.p).applyQuaternion(e.q).add(e.fuss),a.copy(e.q).multiply(l.q),i.set(0,0,-1).applyQuaternion(a);let u=n.tiefe(r.x,r.z),d=n.hoehe(r.x,r.z),f=Math.max(0,d-r.y),p=Math.hypot(i.x,i.z)||1,m=i.x/p,h=i.z/p,g=e.v.x*-h+e.v.z*m,_=Math.abs(g),v=Math.abs(e.roll),y=hx(.06,.25,u),b=Math.sin(Math.min(1.2,v)),x=(y*b*Math.max(0,s-3)*9+y*(f*5+.12)*s*5.5+_*(6+26*y)*1.2+(1-y)*hx(.2,.7,v)*s*1.1)*Math.max(.2,Math.min(2.2,e.last));this.rest[c]+=x*t;let S=Math.sign(g)||1,C=0;for(;this.rest[c]>1;){if(this.rest[c]--,C++>30){this.rest[c]=0;break}let t=y>.3?.55-Math.random()*.9:mx()*1.4,i=_>.9?S:v>.15&&Math.random()<.85?-Math.sign(e.roll):Math.sign(mx()),a=r.x+m*t+-h*i*.08,o=r.z+h*t+m*i*.08,l=n.hoehe(a,o)+.02,u=.5+_*.62+y*s*(.05+.3*b),d=(.35+(.08+.3*b)*s*y+.22*_)*(.35+Math.random()),f=.12+.4*Math.random();Math.random()<.62?this.wolke(a,l,o,e.v.x*f+-h*i*u*Math.random()*1.5+mx()*.5,d*1.25,e.v.z*f+m*i*u*Math.random()*1.5+mx()*.5,.5+(.6+1.7*y)*Math.random(),.05+.08*y+.02*Math.random(),.35+.6*y,(.15+.42*y)*(.6+.4*Math.random())):this.brocken(a,l,o,e.v.x*f+-h*i*u*(.3+Math.random())+mx()*.7,d*1.7+.3,e.v.z*f+m*i*u*(.3+Math.random())+mx()*.7,.004+(.006+.02*y)*Math.random()**2)}}}}aktualisiere(e,t){let{p:n,v:r,alter:i,dauer:a,gel:o}=this,s=this.aO.array,c=this.aZ.array,l=this.liste;l.length=0;let u=t.position.x,d=t.position.y,f=t.position.z;for(let t=0;t<this.n;t++){if(i[t]>=a[t])continue;i[t]+=e;let s=t*3,c=t>=this.nW,p=Math.exp(-e*(c?.35:2.6));r[s]*=p,r[s+2]*=p,r[s+1]=r[s+1]*p-(c?9.81:.75)*e,c||(r[s]+=.5*e),n[s]+=r[s]*e,n[s+1]+=r[s+1]*e,n[s+2]+=r[s+2]*e,c&&i[t]>.12&&n[s+1]<o.hoehe(n[s],n[s+2])+.004&&r[s+1]<0&&(r[s]=r[s+1]=r[s+2]=0,a[t]>i[t]+.7&&(a[t]=i[t]+.7),n[s+1]=o.hoehe(n[s],n[s+2])+.003),l.push(t,(n[s]-u)**2+(n[s+1]-d)**2+(n[s+2]-f)**2)}let p=l.length/2,m=Array.from({length:p},(e,t)=>t).sort((e,t)=>l[t*2+1]-l[e*2+1]);for(let e=0;e<p;e++){let t=l[m[e]*2],r=t*3,o=i[t]/a[t],u=t>=this.nW,d=e*4;s[d]=n[r],s[d+1]=n[r+1],s[d+2]=n[r+2],s[d+3]=u?this.gr[t]*(1-hx(.7,1,o)):this.gr[t]+this.wuchs[t]*(1-Math.exp(-i[t]*1.6)),c[d]=u?1:this.st[t]*hx(0,.08,o)*Math.max(0,1-o)**1.4,c[d+1]=+!!u,c[d+2]=t*.618%1,c[d+3]=1}this.g.instanceCount=p;for(let e of[this.aO,this.aZ])e.clearUpdateRanges(),e.addUpdateRange(0,p*4),e.needsUpdate=!0}};function _x(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new fo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=vx(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=vx(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function vx(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new wa(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function yx(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function bx(e){let t=new Map,n=new Map,r=e.clone();return xx(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function xx(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)xx(e.children[r],t.children[r],n)}var Sx=class extends dd{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new n5(e)}),this.register(function(e){return new r5(e)}),this.register(function(e){return new i5(e)}),this.register(function(e){return new p5(e)}),this.register(function(e){return new m5(e)}),this.register(function(e){return new h5(e)}),this.register(function(e){return new o5(e)}),this.register(function(e){return new s5(e)}),this.register(function(e){return new c5(e)}),this.register(function(e){return new l5(e)}),this.register(function(e){return new t5(e)}),this.register(function(e){return new u5(e)}),this.register(function(e){return new a5(e)}),this.register(function(e){return new f5(e)}),this.register(function(e){return new d5(e)}),this.register(function(e){return new Ex(e)}),this.register(function(e){return new g5(e,Tx.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new g5(e,Tx.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _5(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=pf.extractUrlBase(e);a=pf.resolveURL(t,this.path)}else a=pf.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new md(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===v5){try{a[Tx.KHR_BINARY_GLTF]=new x5(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Tx.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new v7(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Tx.KHR_MATERIALS_UNLIT:a[t]=new e5;break;case Tx.KHR_DRACO_MESH_COMPRESSION:a[t]=new S5(i,this.dracoLoader);break;case Tx.KHR_TEXTURE_TRANSFORM:a[t]=new C5;break;case Tx.KHR_MESH_QUANTIZATION:a[t]=new w5;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Cx(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function wx(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Tx={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ex=class{constructor(e){this.parser=e,this.name=Tx.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],I);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new ff(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new lf(s),o.distance=c;break;case`spot`:o=new sf(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),f7(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},e5=class{constructor(){this.name=Tx.KHR_MATERIALS_UNLIT}getMaterialType(){return ts}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],I),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},t5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},n5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},r5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},i5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},a5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},o5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_SHEEN}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],I)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},s5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},c5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_VOLUME}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],I),Promise.all(r)}},l5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_IOR}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},u5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],I),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},d5=class{constructor(e){this.parser=e,this.name=Tx.EXT_MATERIALS_BUMP}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},f5=class{constructor(e){this.parser=e,this.name=Tx.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wx(this.parser,e,this.name)===null?null:cu}extendMaterialParams(e,t){let n=wx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},p5=class{constructor(e){this.parser=e,this.name=Tx.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},m5=class{constructor(e){this.parser=e,this.name=Tx.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},h5=class{constructor(e){this.parser=e,this.name=Tx.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},g5=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},_5=class{constructor(e){this.name=Tx.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==t7.TRIANGLES&&e.mode!==t7.TRIANGLE_STRIP&&e.mode!==t7.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new U,n=new V,a=new hn,s=new V(1,1,1),c=new dc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new rc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new fo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new rc(t.array,t.itemSize,t.normalized))}li.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},v5=`glTF`,y5=12,b5={JSON:0x4e4f534a,BIN:5130562},x5=class{constructor(e){this.name=Tx.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,y5),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==v5)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-y5,i=new DataView(e,y5),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===b5.JSON){let r=new Uint8Array(e,y5+a,t);this.content=n.decode(r)}else if(r===b5.BIN){let n=y5+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},S5=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Tx.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=o7[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=o7[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=n7[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,I,n)})})}},C5=class{constructor(){this.name=Tx.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},w5=class{constructor(){this.name=Tx.KHR_MESH_QUANTIZATION}},T5=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},E5=new hn,e7=class extends T5{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return E5.fromArray(i).normalize().toArray(i),i}},t7={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},n7={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},r7={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},i7={33071:El,33648:wf,10497:es},a7={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},o7={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},s7={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},c7={CUBICSPLINE:void 0,LINEAR:lt,STEP:ct},l7={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function u7(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new su({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function d7(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function f7(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function p7(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function m7(e){let t,n=e.extensions&&e.extensions[Tx.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+h7(n.attributes):e.indices+`:`+h7(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+h7(e.targets[n]);return t}function h7(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function g7(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var _7=new U,v7=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new _d(this.options.manager):new gf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new md(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return d7(i,a,r),f7(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tx.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(pf.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=a7[r.type],t=n7[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new wa(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=a7[r.type],o=n7[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new po(f,u/s),t.cache.add(n,c)),p=new go(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new wa(f,a,d);if(r.sparse!==void 0){let t=a7.SCALAR,n=n7[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new wa(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=r7[n.magFilter]||1006,t.minFilter=r7[n.minFilter]||1008,t.wrapS=i7[n.wrapS]||1e3,t.wrapT=i7[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ir(e);t.needsUpdate=!0,n(t)}),t.load(pf.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),f7(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Tx.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Tx.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Tx.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new al,So.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vc,So.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return su}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Tx.KHR_MATERIALS_UNLIT]){let e=r[Tx.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],I),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||l7.OPAQUE;if(l===l7.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===l7.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ts&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ts&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ts){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],I)}return i.emissiveTexture!==void 0&&a!==ts&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),f7(n,i),t.associations.set(n,{materials:e}),i.extensions&&d7(r,n,i),n})}createUniqueName(e){let t=ip.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Tx.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return y7(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=m7(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Tx.KHR_DRACO_MESH_COMPRESSION]?i(o):y7(new fo,o,t),o.mode===t7.TRIANGLE_STRIP?e=e.then(e=>yx(e,1)):o.mode===t7.TRIANGLE_FAN&&(e=e.then(e=>yx(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?u7(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===t7.TRIANGLES||u.mode===t7.TRIANGLE_STRIP||u.mode===t7.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new ws(l,f):new ps(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===t7.LINES)d=new rl(l,f);else if(u.mode===t7.LINE_STRIP)d=new Ec(l,f);else if(u.mode===t7.LINE_LOOP)d=new il(l,f);else if(u.mode===t7.POINTS)d=new ul(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&p7(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),f7(d,i),u.extensions&&d7(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&d7(r,c[0],i),c[0];let l=new ui;i.extensions&&d7(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new af(mn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new uf(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),f7(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new U;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new nc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new od(i,void 0,l);return f7(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,_7)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new Ts:t.length>1?new ui:t.length===1?t[0]:new li)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),f7(o,i),i.extensions&&d7(n,o,i),i.matrix!==void 0){let e=new U;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ui;n.name&&(i.name=r.createUniqueName(n.name)),f7(i,n),n.extensions&&d7(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(bx(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof So||e instanceof ir)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(s7[i.path]===s7.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),s7[i.path]){case s7.weights:c=td;break;case s7.rotation:c=rd;break;case s7.translation:case s7.scale:c=ad;break;default:c=n.itemSize===1?td:ad}let u=r.interpolation===void 0?lt:c7[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+s7[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=g7(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof rd?e7:T5)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function y7(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=o7[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return xn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xn.workingColorSpace}" not supported.`),f7(e,t),function(e,t,n){let r=t.attributes,i=new oa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=g7(n7[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=g7(n7[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ro;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var b7=[.5,.52,.55],x7=[.055,.065,.08],S7=[[.72,.13,.035],[.02,.26,.31],[.78,.42,.02],[.06,.13,.36]],C7=[[.05,.42,.46],[.8,.45,.04],[.74,.17,.05],[.1,.2,.46]],w7=class{constructor(){this.p=[],this.n=[],this.c=[]}ecke(e,t,n){this.p.push(...e),this.n.push(...t),this.c.push(...n)}viereck(e,t,n,r,i,a){if(!a){let n=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],i=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],o=n[1]*i[2]-n[2]*i[1],s=n[2]*i[0]-n[0]*i[2],c=n[0]*i[1]-n[1]*i[0],l=Math.hypot(o,s,c)||1,u=[o/l,s/l,c/l];a=[u,u,u,u]}for(let[o,s]of[[e,a[0]],[t,a[1]],[n,a[2]],[e,a[0]],[n,a[2]],[r,a[3]]])this.ecke(o,s,i)}quader(e,t,n,r,i,a,o){let s=(o,s,c)=>[o?t:e,s?r:n,c?a:i],c=(e,t,n,r)=>this.viereck(s(...e),s(...t),s(...n),s(...r),o);c([0,0,1],[1,0,1],[1,1,1],[0,1,1]),c([1,0,0],[0,0,0],[0,1,0],[1,1,0]),c([1,0,1],[1,0,0],[1,1,0],[1,1,1]),c([0,0,0],[0,0,1],[0,1,1],[0,1,0]),c([0,1,1],[1,1,1],[1,1,0],[0,1,0])}rohr(e,t,n,r,i,a){let o=Array.from({length:13},(e,t)=>{let n=t/12*Math.PI*2;return[Math.cos(n),Math.sin(n),0]});for(let s=0;s<n.length-1;s++)for(let c=0;c<12;c++){let l=(i,a)=>[e+t*o[a][0],r(n[i])-t+t*o[a][1],-n[i]];this.viereck(l(s,c),l(s,c+1),l(s+1,c+1),l(s+1,c),o[c][1]>.4&&o[c+1][1]>.4?i:a,[o[c],o[c+1],o[c+1],o[c]])}for(let[i,s]of[[0,1],[n.length-1,-1]])for(let c=0;c<12;c++){let l=o[c],u=o[c+1],d=[e,r(n[i])-t,-n[i]],f=[e+t*l[0],d[1]+t*l[1],d[2]],p=[e+t*u[0],d[1]+t*u[1],d[2]];for(let e of s>0?[d,f,p]:[d,p,f])this.ecke(e,[0,0,s],a)}}fertig(){let e=new fo;return e.setAttribute(`position`,new G(this.p,3)),e.setAttribute(`normal`,new G(this.n,3)),e.setAttribute(`color`,new G(this.c,3)),e}},T7=[.115,.075,.048],E7=[.42,.28,.15],e9=[.5,.35,.2],t9=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},n9=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=`ultra/${e}.webp`}),r9=(e,t)=>{let n=new ir(e);return n.wrapS=n.wrapT=es,n.anisotropy=8,t&&(n.colorSpace=ht),n.needsUpdate=!0,n};async function i9(){let[e,t,n,r,i,a]=await Promise.all([`fels`,`fels_n`,`bretter`,`bretter_n`,`rinde`,`rinde_n`].map(n9));return{fels:r9(e,1),felsN:r9(t),bretter:r9(n,1),brettN:r9(r),rinde:r9(i,1),rindeN:r9(a)}}var a9=[[315,408,658,795,494,794],[650,462,980,850,808,849],[668,40,960,378,827,377],[195,45,440,320,313,318],[550,100,602,235,573,234]],o9=1024,s9=512;async function c9(){let[e,t]=await Promise.all([n9(`zweig`),n9(`zweig_a`)]),n=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},r=n(1024,1024),i=r.getContext(`2d`,{willReadFrequently:!0});i.drawImage(t,0,0,1024,1024);let a=i.getImageData(0,0,1024,1024).data;i.drawImage(e,0,0,1024,1024);let o=i.getImageData(0,0,1024,1024);for(let e=0;e<o.data.length;e+=4){let t=(o.data[e]+o.data[e+1]*2+o.data[e+2])/4;o.data[e]=o.data[e]*.42+t*.22,o.data[e+1]=o.data[e+1]*.66+t*.1,o.data[e+2]=o.data[e+2]*.72+t*.2,o.data[e+3]=a[e]}i.putImageData(o,0,0);let c=(e,t,n,i)=>{let a=t?o9:0,o=n*s9+s9/2,s=[];e.save(),e.beginPath(),e.rect(a,n*s9,o9,s9),e.clip();let c=(t,n,a,o,c,l)=>{let[u,d,f,p,m,h]=a9[c],g=o/(p-d);e.save(),e.translate(t,n),e.rotate(a+Math.PI/2),e.scale(g*(i()<.5?-1:1),g),e.filter=`brightness(${l.toFixed(2)})`,e.drawImage(r,u,d,f-u,p-d,u-m,d-h,f-u,p-d),e.restore(),s.push([t,n,a,o])};e.strokeStyle=`#3a2a1c`,e.lineCap=`round`;for(let t=0;t<20;t++)e.lineWidth=11*(1-t/22),e.beginPath(),e.moveTo(a+4+t*46,o+7*Math.sin(t*.8+n)),e.lineTo(a+4+(t+1)*46,o+7*Math.sin((t+1)*.8+n)),e.stroke();for(let e=0;e<58;e++){let t=(e+.4*i())/58,r=a+26+t*820,s=o+7*Math.sin(t*14.3+n),l=e%2?1:-1,u=250*(.42+.72*Math.sin(Math.PI*Math.min(1,.16+t*.86))**.8)*(.8+.3*i());c(r,s,l*(.98-.42*t+(i()-.5)*.34),u,Math.floor(i()*4),.55+.6*i())}for(let e=0;e<9;e++)c(a+90+e*88,o,(i()-.5)*.5,190,2+Math.floor(i()*2),.8+.4*i());if(c(a+800,o+4,0,205,0,1.1),t)for(let[t,n,r,a]of s){let o=.3+.7*i();for(let s=0;s<15;s++){let s=.05+.8*i()*o,c=(i()-.5)*a*.34*Math.sin(Math.PI*Math.min(1,s+.2)),l=t+Math.cos(r)*a*s-Math.sin(r)*c,u=n+Math.sin(r)*a*s+Math.cos(r)*c,d=5+13*i()*(1-.5*s),f=206+46*i();e.fillStyle=`rgb(${f*.955|0},${f*.98|0},${Math.min(255,f*1.02)|0})`,e.beginPath();for(let t=0;t<7;t++){let n=t/7*6.283,r=d*(.65+.6*i());e.lineTo(l+Math.cos(n)*r*1.25,u+Math.sin(n)*r*.85)}e.fill()}}e.restore()},u=n(o9*2,s9*3),d=n(o9*2,s9*3),f=u.getContext(`2d`,{willReadFrequently:!0}),p=d.getContext(`2d`,{willReadFrequently:!0});f.fillStyle=`#1c2a22`,f.fillRect(0,0,o9,s9*3),f.fillStyle=`#a9b8bd`,f.fillRect(o9,0,o9,s9*3);for(let e of[f,p])for(let t=0;t<3;t++)c(e,!1,t,p0(11+t)),c(e,!0,t,p0(11+t));let m=f.getImageData(0,0,o9*2,s9*3),h=p.getImageData(0,0,o9*2,s9*3).data;for(let e=3;e<h.length;e+=4)m.data[e]=h[e];let g=new Es(new Uint8Array(m.data.buffer),o9*2,s9*3,T);return g.colorSpace=ht,g.generateMipmaps=!0,g.minFilter=l,g.magFilter=s,g.anisotropy=6,g.needsUpdate=!0,g}var l9=[[11.4,2.75],[8.4,2.4],[14.2,3.1]];function u9([e,t],n,r){let i=p0(n),a=[],o=[],s=[],c=[],l=[],u=Math.round((e-.7)/(r?.37:.6)),d=r?3:1;for(let n=0;n<u;n++){let f=.7+(n+i()*.5)*(e-.25-.7)/u,p=(f-.7)/(e-.7),m=Math.max(.42,t*(1-p)**.86*1.08+.18),h=p>.88?4:r?8:7,g=i()*6.28;for(let e=0;e<h;e++){let t=g+(e+.5*(i()-.5))/h*6.283,n=Math.cos(t),u=Math.sin(t),_=m*(.76+.38*i()),v=Math.min(1.05,_*(.42+.1*i()))*(r?1:1.32),y=.35*p*p+.02,b=(.3+.22*i())*(1-.6*p),x=Math.floor(i()*3),S=.8+.3*i(),C=a.length/3;for(let e=0;e<=d;e++){let t=e/d,r=.03+_*t*(1-.06*t),i=f+_*(y*t-b*t*t+.1*t**3);for(let e=-1;e<=1;e++){let l=v*e;a.push(n*r-u*l,i-Math.abs(e)*v*(.34+.1*t),u*r+n*l);let d=n*.55-u*e*.55,f=u*.55+n*e*.55;o.push(d,.72,f),s.push(t*.5*.985+.004,(x+.5+e*.49)/3);let m=S*(.42+.58*Math.min(1,t*1.25))*(.72+.28*p);c.push(m,m,m)}}for(let e=0;e<d;e++)for(let t=0;t<2;t++){let n=C+e*3+t;l.push(n,n+1,n+3,n+1,n+4,n+3)}}}let f=new fo;f.setAttribute(`position`,new G(a,3)),f.setAttribute(`normal`,new G(o,3)),f.setAttribute(`uv`,new G(s,2)),f.setAttribute(`color`,new G(c,3)),f.setIndex(l);let p=new yl(.03,.2*e/12,e*.96,r?9:5,1,!0).translate(0,e*.48-.4,0),m=new yl(.03,t*.34,e*.84,7,1,!0).translate(0,e*.5+.35,0),h=[];for(let[e,t]of[[p,[.12,.085,.06]],[m,[.012,.02,.017]]]){let n=e.toNonIndexed(),r=n.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set(t,e*3);n.setAttribute(`color`,new wa(i,3)),n.deleteAttribute(`uv`),h.push(n)}let g=new fo;for(let e of[`position`,`normal`,`color`]){let t=h[0].attributes[e].array,n=h[1].attributes[e].array,r=new Float32Array(t.length+n.length);r.set(t),r.set(n,t.length),g.setAttribute(e,new wa(r,3))}return{ast:f,kern:g}}function d9([e,t]){let n=[];for(let r=0;r<9;r++){let i=r/9,a=.9+(e-1.1)*i,o=t*(1-i)**.86*.98+.12,s=a+(e-.9)/9*1.7;for(let e=0;e<14;e++){let t=(e+r*.37)/14*6.283,i=(e+1+r*.37)/14*6.283,c=(t+i)/2,l=o*.55,u=o*(.86+.28*((e*7+r*3)%5)/5);n.push(0,s,0,l*Math.cos(i),a+.25,l*Math.sin(i),l*Math.cos(t),a+.25,l*Math.sin(t),l*Math.cos(t),a+.25,l*Math.sin(t),l*Math.cos(i),a+.25,l*Math.sin(i),u*Math.cos(c),a-.1,u*Math.sin(c))}}let r=new fo;return r.setAttribute(`position`,new G(n,3)),r}var f9=`vec2 nu = vMapUv; if (gl_FrontFacing) nu.x += 0.5; vec4 sampledDiffuseColor = texture2D(map, nu); { vec2 q = vMapUv * vec2(2048.0, 1536.0); float mip = max(0.0, 0.5 * log2(max(dot(dFdx(q), dFdx(q)), dot(dFdy(q), dFdy(q))))); sampledDiffuseColor.a *= 1.0 + 0.30 * mip; } diffuseColor *= sampledDiffuseColor;`,p9=(e,t)=>t(new su({map:e,vertexColors:!0,roughness:.86,side:2,alphaTest:.42,alphaToCoverage:!0}),!1,!0,`nadel`,e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,f9).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal); if (!gl_FrontFacing) diffuseColor.rgb *= 0.62;`)});async function m9(e,t){let n=await c9(),r=l9.map((e,t)=>u9(e,11+t*12,!0)),i=l9.map((e,t)=>u9(e,11+t*12,!1)),a=function(e,t,n){let r=new sr(1152,1024,{type:_,generateMipmaps:!0,minFilter:l}),i=new vi,a=new uf;r.texture.anisotropy=4;let o=new au({side:2,uniforms:{map:{value:n}},vertexShader:`varying vec2 u; varying vec3 c; attribute vec3 color; void main(){ u = uv; c = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 u; varying vec3 c; void main(){ vec4 t = texture2D(map, u + vec2(gl_FrontFacing ? 0.5 : 0.0, 0.0)); if (t.a < 0.4) discard; gl_FragColor = vec4(t.rgb * c * (gl_FrontFacing ? 1.0 : 0.62), 1.0); }`}),s=new au({vertexShader:`varying vec3 c; attribute vec3 color; void main(){ c = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 c; void main(){ gl_FragColor = vec4(c, 1.0); }`}),c=[e.getRenderTarget(),e.autoClear,e.getClearColor(new W),e.getClearAlpha()];return e.setRenderTarget(r),e.setClearColor(new W(.09,.115,.115),0),e.autoClear=!1,e.clear(),t.forEach((t,n)=>{let[c,l]=l9[n],u=l*1.22,d=new ui;d.add(new ps(t.ast,o),new ps(t.kern,s)),i.clear(),i.add(d),a.left=-u,a.right=u,a.top=c+.25,a.bottom=-.5,a.near=.1,a.far=60,a.position.set(0,5.2,30),a.rotation.x=-.17,a.updateProjectionMatrix(),a.updateMatrixWorld(),r.viewport.set(n*384,0,384,1024),e.setRenderTarget(r),e.render(i,a)}),e.setRenderTarget(c[0]),e.autoClear=c[1],e.setClearColor(c[2],c[3]),o.dispose(),s.dispose(),r.texture}(e,r,n);return{nah:r,mitte:i,fern:l9.map(([e,t],n)=>{let r=new xl(t*2.44,e+.75).translate(0,e/2-.125,0),i=r.attributes.uv;for(let e=0;e<4;e++)i.setX(e,(n+.004+i.getX(e)*.992)/3);return r.setAttribute(`color`,new wa(new Float32Array(12).fill(1),3)),r}),wurf:l9.map(d9),wurfM:new ts({colorWrite:!1,depthWrite:!1,side:2}),nadel:p9(n,t),fernM:function(e,t){return t(new su({map:e,vertexColors:!0,roughness:.9,side:2,alphaTest:.4,alphaToCoverage:!0}),!1,!1,`fern`,e=>{e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec2 zuK = normalize(cameraPosition.xz - (modelMatrix * instanceMatrix[3]).xz); vec3 objectNormal = normalize(vec3(zuK.x, 0.75, zuK.y) + vec3(zuK.y, 0.0, -zuK.x) * sign(position.x) * 0.9);`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x * zuK.y, position.y, -position.x * zuK.x);`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`{ vec4 t = texture2D(map, vMapUv); vec2 q = vMapUv * vec2(1152.0, 1024.0); float mip = max(0.0, 0.5 * log2(max(dot(dFdx(q), dFdx(q)), dot(dFdy(q), dFdy(q))))); t.a *= 1.0 + 0.22 * mip; diffuseColor *= t; }`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);`)})}(a,t),MASS:l9}}var h9={sessel:{name:`Sessellift`,seil:11.2,halt:5.6,spur:2.35,tempo:4.2,ab:24,stuetze:62,breit:7.5},gondel:{name:`Gondelbahn`,seil:14.2,halt:5.2,spur:3.1,tempo:5.6,ab:54,stuetze:92,breit:9},buegel:{name:`Bügellift`,seil:6.6,halt:4.6,spur:1.35,tempo:3.2,ab:15,stuetze:44,breit:4.5}},g9=(T0.lifte||[[`sessel`,88]]).map(([e,t])=>({...h9[e],art:e,x:t,unten:dv-14,oben:22})),_9=(e,t,n=0)=>g9.some(r=>Math.abs(e-r.x)<r.breit+n&&t>-4&&t<r.unten+22),v9=(e,t)=>{let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r.set(t,e*3);return e.setAttribute(`color`,new wa(r,3)),e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e},y9=(e,t,n,r,i,a,o)=>v9(new _l(e,t,n).translate(r,i,a),o),b9=(e,t,n,r,i,a,o=10,s=e)=>v9(new yl(s,e,t,o).translate(n,r,i),a);function x9(e,t=40,n=.42){let r=[],i=[],a=(e,r)=>{let i=r/t*Math.PI*2,a=e=>Math.sign(e)*Math.abs(e)**n;return[e[1]*a(Math.cos(i)),e[0],e[2]*a(Math.sin(i))]};for(let n=0;n<e.length-1;n++)for(let o=0;o<t;o++){let t=a(e[n],o),s=a(e[n],o+1),c=a(e[n+1],o),l=a(e[n+1],o+1);r.push(...t,...c,...s,...s,...c,...l);for(let t=0;t<6;t++)i.push(...e[n][3])}let o=new fo;return o.setAttribute(`position`,new G(r,3)),o.computeVertexNormals(),o.setAttribute(`color`,new G(i,3)),o}var S9=[.42,.44,.47],C9=[.05,.06,.075],w9=[.42,.43,.45],T9=[.2,.115,.07],E9=[.86,.9,.95],eS=[.035,.06,.085],tS=[.55,.075,.04],nS=class{constructor(e,{M:t,mat:n,glatt:r,fest:i,szene:a,boden:o,alle:s,schatten:c,setze:l}){Object.assign(this,e),this.weg=0,this.zeit=0;let u=this.o=new li,d=function(e){let t=e.spur,n=[];if(e.art===`buegel`)n.push(b9(.26,5.4,0,2.1,2.2,S9,14),v9(new yl(t,t,.2,28).translate(0,e.halt,2.2),tS),y9(2.6,2.6,2.4,-4.2,1.2,.6,T9),y9(2.62,.8,1.5,-4.2,1.6,.6,eS),y9(3.2,.32,3,-4.2,2.65,.6,E9),y9(1.5,.5,2.6,0,e.halt+.42,1.6,C9));else{let r=e.art===`gondel`,i=r?11.5:9.2,a=r?17:11.6,o=r?7.9:6.6;if(n.push(y9(i-1.8,1.6,a-2.6,0,.2,0,w9),v9(new yl(t,t,.28,32).translate(0,e.halt,2.2),tS),y9(.6,e.halt,.6,0,e.halt/2,2.2,w9)),r){n.push(y9(i-2.4,4.2,5.2,0,3.1,-5.6,[.62,.65,.69]),y9(i-2.3,1.7,5.3,0,3.9,-5.6,eS));let e=x9([[o-1.5,i*.46,a*.47,tS],[o-1.1,i*.5,a*.5,E9],[o+.35,i*.5,a*.5,E9],[o+1,i*.42,a*.45,E9],[o+1.15,.05,.05,E9]],48,.3);n.push(e)}else n.push(y9(6.6,3.1,4.4,0,2.5,-2.2,T9),y9(6.7,1,3.2,0,2.9,-2.2,eS),y9(i,.35,a,0,o,0,T9),y9(i+.3,.5,a+.3,0,o+.38,0,E9));for(let e of[-1,1])for(let t of[-1,1])n.push(y9(.45,o-.6,.45,e*(i/2-1),o/2,t*(a/2-1.2),w9))}return _x(n)}(e),f=e.art===`buegel`?1:e.art===`gondel`?6.2:5;u.rotation.order=`YXZ`,l(d,e.x,e.oben,0,1,0,[f,7,`Liftstation`]),l(d,e.x,e.unten,Math.PI,1,0,[f,7,`Liftstation`]);let p=[{s:e.oben,h:e.halt}],m=Math.round((e.unten-e.oben-64)/e.stuetze);for(let t=0;t<=m;t++)p.push({s:e.oben+32+(e.unten-e.oben-64)*t/m,h:e.seil,st:!0});p.push({s:e.unten,h:e.halt});for(let t of p)t.y=o(e.x,-t.s)+t.h;for(let t=0;t<p.length-1&&p.length<120;t++){let n=p[t],r=p[t+1];if(r.s-n.s<16)continue;let i=0,a=0;for(let t=n.s+7;t<r.s-7;t+=3){let s=(t-n.s)/(r.s-n.s),c=e.seil*.78-(n.y+(r.y-n.y)*s-.0016*s*(1-s)*(r.s-n.s)**2-o(e.x,-t));c>i&&n.st&&r.st&&(i=c,a=t)}a&&(p.splice(t+1,0,{s:a,h:e.seil,st:!0,y:o(e.x,-a)+e.seil}),t--)}let h=p.filter(e=>e.st),g=new dc(e.art===`sessel`?t.LiftPylon:function(e){let t=e.seil,n=e.art===`gondel`?.42:.17,r=[b9(n,t+1.2,0,t/2-.4,0,S9,16,n*.68),b9(n*1.7,1.2,0,-.1,0,w9,14),y9(e.spur*2+.7,n*.8,n*.9,0,t+.24,0,S9)];for(let i of[-1,1]){r.push(y9(.13,.12,n*5.5,i*e.spur,t+.12,0,C9));for(let a=-2;a<=2;a++)r.push(v9(new yl(.13,.13,.08,12).rotateZ(Math.PI/2).translate(i*e.spur,t-.02,a*n*1.05),C9))}if(e.art===`gondel`)for(let e=0;e<24;e++)r.push(y9(.42,.035,.035,.3,1+e*.52,n*.9,C9));return _x(r)}(e),n,h.length);h.forEach((t,n)=>{u.position.set(e.x,t.y-e.seil,-t.s),u.rotation.set(0,0,0),u.updateMatrix(),g.setMatrixAt(n,u.matrix),s.push({art:`Stütze`,x:e.x,z:-t.s,y:t.y-e.seil,r:e.art===`buegel`?.25:.45,h:9}),c(e.x,-t.s,.5,e.seil,0,.7)}),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,a.add(g);let _=Math.floor(e.unten-e.oben)+1,v=this.seilY=new Float32Array(_+1);for(let t=0,n=0;t<=_;t++){let r=e.oben+t;for(;n<p.length-2&&p[n+1].s<r;)n++;let i=p[n],a=p[n+1],o=Math.min(1,(r-i.s)/(a.s-i.s));v[t]=i.y+(a.y-i.y)*o-.0016*o*(1-o)*(a.s-i.s)**2}for(let t of[-1,1]){let n=Math.floor(_/2)+1,r=new Float32Array(n*3);for(let i=0;i<n;i++)r.set([e.x+t*e.spur,v[i*2],-(e.oben+i*2)],i*3);let i=new fo;i.setAttribute(`position`,new wa(r,3));let o=new Ec(i,new vc({color:1843755}));o.frustumCulled=!1,a.add(o)}this.lang=e.unten-e.oben,this.um=2*this.lang+2*Math.PI*e.spur,this.n=Math.round(this.um/e.ab),this.haeng=new dc(e.art===`sessel`?t.LiftChair:e.art===`gondel`?function(){let e=[x9([[-4.75,.02,.02,C9],[-4.75,.86,.98,C9],[-4.67,.95,1.07,tS],[-3.9699999999999998,1.04,1.16,C9],[-3.93,1.03,1.15,eS],[-2.8899999999999997,.98,1.09,C9],[-2.85,.97,1.08,E9],[-2.63,.86,.96,E9],[-2.55,.55,.62,E9],[-2.53,.02,.02,E9]])];for(let t of[-1,1])e.push(y9(.05,1.02,.05,+t,-3.41,0,tS)),e.push(y9(.035,.5,.5,0,-4.33,t*1.18,C9),y9(.55,.06,.12,0,-4.13,t*1.2,S9),y9(.55,.06,.12,0,-4.45,t*1.2,S9));return e.push(y9(.11,2.3,.11,0,-1.4,0,S9),y9(.62,.09,.3,0,-2.49,0,C9),y9(.18,.24,.75,0,-.08,0,C9)),_x(e)}():_x([y9(.12,.3,.42,0,-.1,0,C9),b9(.11,.24,0,-.32,0,tS,12),y9(.018,2.75,.018,0,-1.8,0,C9),b9(.022,1.15,0,-3.7,0,S9,8),v9(new vl(.036,1.12,3,8).rotateZ(Math.PI/2).translate(0,-4.3,0),T9)]),e.art===`gondel`?r:i,this.n),this.haeng.castShadow=this.haeng.receiveShadow=!0,this.haeng.frustumCulled=!1,a.add(this.haeng),this.boden=o,this.platz=-1,e.art===`buegel`&&(this.zug=new ui,this.leine=new ps(v9(new yl(.012,.012,1,6).translate(0,.5,0),C9),n),this.holz=new ps(_x([v9(new vl(.036,1.1,3,10).rotateZ(Math.PI/2),T9),b9(.022,1.1,0,.55,0,S9,8)]),n),this.zug.add(this.leine,this.holz),this.zug.visible=!1,this.zug.traverse(e=>{e.castShadow=!0,e.frustumCulled=!1}),a.add(this.zug)),this.stelle(0)}#e(e,t){let{lang:n,spur:r}=this,i=(e/this.n*this.um+this.weg)%this.um,a,o,s;i<n?(a=r,o=this.unten-i,s=0):(i-=n)<Math.PI*r?(s=i/r,a=Math.cos(s)*r,o=this.oben-Math.sin(s)*r):(i-=Math.PI*r)<n?(a=-r,o=this.oben+i,s=Math.PI):(s=Math.PI+(i-n)/r,a=Math.cos(s)*r,o=this.unten+Math.sin(s-Math.PI)*r);let c=Math.min(n,Math.max(0,o-this.oben)),l=Math.min(this.seilY.length-2,Math.floor(c)),u=this.seilY;return t.position.set(this.x+a,u[l]+(u[l+1]-u[l])*(c-l),-o),t.rotation.set(.04*Math.sin(this.zeit*1.3+e*2.1)*(this.art===`buegel`?2:1),s+Math.PI,.03*Math.sin(this.zeit*.9+e)),o}stelle(e,t=1){this.zeit+=e,this.weg=(this.weg+e*this.tempo*t)%this.um;let{o:n,haeng:r}=this;for(let e=0;e<this.n;e++)this.#e(e,n),this.zug&&e===this.platz?n.scale.set(1,.09,1):n.scale.setScalar(1),n.updateMatrix(),r.setMatrixAt(e,n.matrix);r.instanceMatrix.needsUpdate=!0}einsteigen(e){let t=Math.max(1,Math.min(this.lang-12,this.unten-e)),n=0,r=1e9;for(let e=0;e<this.n;e++){let i=(e/this.n*this.um+this.weg)%this.um,a=Math.abs(i-t);i<this.lang-8&&a<r&&(r=a,n=e)}this.platz=n}aussteigen(){this.platz=-1,this.zug&&(this.zug.visible=!1)}trage(e,t){let{o:n}=this,r=this.#e(this.platz,n),i=-r,a=this.boden;e.modus=`lift`,e.k.fill(0),e.roll=e.druck=e.sink=0,e.last=1,e.but=null,e.wackeln=0,e.schiene=null,e.zeit+=.016;let o=Math.atan2(a(this.x+this.spur,i+1)-a(this.x+this.spur,i-1),2),s=-Math.atan2(this.seilY[Math.max(0,Math.floor(r-this.oben)-1)]-this.seilY[Math.min(this.seilY.length-1,Math.floor(r-this.oben)+1)],2);if(e.v.set(0,-Math.sin(s)*t,Math.cos(s)*t),e.f.set(0,0,1),e.q.setFromAxisAngle(new V(0,1,0),Math.PI),this.art===`buegel`){e.fuss.set(this.x+this.spur+.22,0,i-2.7),e.fuss.y=a(e.fuss.x,e.fuss.z),e.q.multiply(new hn().setFromAxisAngle(new V(1,0,0),o)),e.k[J.BEUGE]=.16,e.k[J.LEHNE]=-.14,e.k[J.BUECK]=-.1,e.k[J.WEITE]=-.1,e.k[J.KOPF_GIER]=.35,e.k[J.ARME]=.35;let t=this.holz,r=this.leine,s=t.position;this.zug.visible=!0,s.set(e.fuss.x-.2,e.fuss.y+.8,e.fuss.z-.44),r.position.copy(s);let c=new V(n.position.x,n.position.y-.35,n.position.z).sub(s);r.scale.y=c.length(),r.quaternion.setFromUnitVectors(new V(0,1,0),c.normalize()),t.quaternion.copy(r.quaternion)}else e.fuss.set(n.position.x+.42,n.position.y-3.52,i+.46),e.k[J.BEUGE]=.75,e.k[J.LEHNE]=-.45,e.k[J.BUECK]=-.36,e.k[J.WEITE]=-.25,e.k[J.ARME]=.5,e.k[J.KOPF_GIER]=.4;return this.art===`gondel`&&(e.fuss.y=n.position.y-4.6),e.p.copy(e.fuss),e.p.y+=.9,r}},rS=`float du = dunstAn(dist); vec3 dc = DUNSTF;`;function iS(e,t=!1,n=!0,r=``,i){return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vDist; varying vec3 vWo, vWn;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      vDist = length(mvPosition.xyz); { vec4 wo = vec4(transformed, 1.0); vec3 wn = normal;
      #ifdef USE_INSTANCING
        wo = instanceMatrix * wo; wn = mat3(instanceMatrix) * wn;
      #endif
      vWo = (modelMatrix * wo).xyz; vWn = mat3(modelMatrix) * wn; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vDist; varying vec3 vWo, vWn; ${sx} ${ox}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${t?`diffuseColor.rgb *= 0.7 + 0.6 * rn(vec2(vWo.x + vWo.z, vWo.y * 2.0) * 1.7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.88, 0.91, 0.95), smoothstep(0.52, 0.7, normalize(vWn).y + (rn(vWo.xz * 2.6) - 0.5) * 0.35));`:``}`).replace(`#include <opaque_fragment>`,`if (${n} && vDist < 5.0 && fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))) > (vDist - 1.6) / 3.4) discard; float dist = vDist; ${rS} ${E0.nacht?`outgoingLight *= 0.07 + 0.93 * min(1.0, pool(vWo.xz) * 1.15);`:``} outgoingLight = mix(outgoingLight, dc, du); outgoingLight = mix(outgoingLight, NEBELF, nebel(vWo));
#include <opaque_fragment>`),i?.(e)},e.customProgramCacheKey=()=>`dunst`+t+n+r,e}var aS=(e,t,n)=>r=>{r.uniforms.uFo={value:e},r.uniforms.uFoN={value:t};let i=n===`fels`?`0.26`:n===`rinde`?`0.85`:`0.5`;r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`uniform sampler2D uFo, uFoN;
#include <common>`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
    { vec3 n0 = normalize(vWn), w = pow(abs(n0), vec3(5.0)); w /= w.x + w.y + w.z; vec3 P = vWo * ${i}; vec2 a = ${n===`rinde`?`P.yz`:`P.zy`}, b = P.xz, c = P.xy; vec3 fo = texture2D(uFo, a).rgb * w.x + texture2D(uFo, b).rgb * w.y + texture2D(uFo, c).rgb * w.z; vec2 na = texture2D(uFoN, a).xy * 2.0 - 1.0, nb = texture2D(uFoN, b).xy * 2.0 - 1.0, nc = texture2D(uFoN, c).xy * 2.0 - 1.0;
      vec3 nw = normalize(n0 + ${n===`fels`?`1.5`:`0.9 * hz`} * (vec3(0.0, na.y, na.x) * w.x + vec3(nb.x, 0.0, nb.y) * w.y + vec3(nc.x, nc.y, 0.0) * w.z));
      ${n===`fels`?`float l = dot(fo, vec3(0.4, 0.45, 0.15)); fo = mix(vec3(l) * vec3(0.96, 0.98, 1.04), fo, 0.24) * 1.35; float s = smoothstep(0.42, 0.62, nw.y * 0.75 + n0.y * 0.25 + (rn(vWo.xz * 2.6) - 0.5) * 0.3); diffuseColor.rgb = mix(fo, vec3(0.88, 0.91, 0.95), s); normal = normalize((viewMatrix * vec4(mix(nw, n0, s * 0.8), 0.0)).xyz);`:`diffuseColor.rgb = mix(diffuseColor.rgb, fo * (0.55 + diffuseColor.rgb * 4.5), hz); if (hz > 0.01) normal = normalize((viewMatrix * vec4(nw, 0.0)).xyz);`} }`.replace(`vec3 nw =`,n===`fels`?`vec3 nw =`:`float hz = smoothstep(1.25, 1.5, diffuseColor.r / max(diffuseColor.b, 1e-3)) * (1.0 - smoothstep(0.25, 0.4, diffuseColor.r)) * step(abs(n0.y), 0.8); vec3 nw =`))},oS=(e,t,n,r)=>{let i=e.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=t,a[e*3+1]=n,a[e*3+2]=r;return e.setAttribute(`color`,new wa(a,3)),e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e},sS=class{constructor(e,t,n,r,i,a){this.foto=i,this.renderer=a,this.sektoren=[],this.szene=e,this.gel=t,this.schnee=r,this.um=r.umland,this.stufe=n,this.zeit=0,this.lifte=[],this.mitfahrt=null,this.schnell=1;let o=this.sonne=new ff(new W(...E0.direkt[0]),E0.direkt[1]);o.castShadow=!0;let s=[8192,4096,3072,2048][n];o.shadow.mapSize.set(s,s);let c=o.shadow.camera;this.weite=26,c.left=c.bottom=-this.weite,c.right=c.top=this.weite,c.near=1,c.far=260,o.shadow.bias=-2e-4,o.shadow.normalBias=.02,o.shadow.radius=2.2,e.add(o,o.target),e.add(new yd(new W(...E0.hemi[0]),new W(...E0.hemi[1]),E0.hemi[2])),this.r=new V,this.o=new V,this.t=new V,this.#e(),this.#t(),this.#n(),this.r.crossVectors(new V(0,1,0),nx).normalize(),this.o.crossVectors(nx,this.r),r.u.uSchR.value.copy(this.r),r.u.uSchO.value.copy(this.o)}folge(e,t,n=0){let r=this.sonne,i=this.weite*2/r.shadow.mapSize.x,a=this.t.copy(e),o=Math.round(a.dot(this.r)/i)*i,s=Math.round(a.dot(this.o)/i)*i,c=a.dot(nx);a.set(0,0,0).addScaledVector(this.r,o).addScaledVector(this.o,s).addScaledVector(nx,c),r.target.position.copy(a),r.position.copy(a).addScaledVector(nx,130),r.target.updateMatrixWorld(),this.schnee.u.uSchM.value.copy(a),this.himmel.position.copy(t.position),this.kette.position.set(t.position.x,this.kette.position.y,t.position.z),this.meer.position.set(t.position.x,this.meer.position.y,t.position.z),this.zeit+=n;for(let e of this.sektoren){let n=Math.hypot(e.x-t.position.x,e.z-t.position.z),r=n<62?0:n<170?1:2;r!==e.st&&(e.st=r,e.stufen.forEach((e,t)=>e.forEach(e=>{e.visible=t===r})))}this.meer.material.uniforms.uZ.value=this.himmel.material.uniforms.uZ.value=this.zeit;for(let e of this.lifte)e.stelle(n,e===this.mitfahrt?this.schnell:1)}#e(){let e=E0.himmel,t=t=>rx(e[t]),n=new au({side:1,depthWrite:!1,uniforms:{uS:{value:nx},uZ:{value:0}},vertexShader:`varying vec3 d; void main(){ d = position; gl_Position = (projectionMatrix * modelViewMatrix * vec4(position, 1.0)).xyww; }`,fragmentShader:`varying vec3 d; uniform vec3 uS; uniform float uZ; ${sx} ${ox} float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * rn(p); p = mat2(1.62, 1.22, -1.22, 1.62) * p + 7.1; a *= .5; } return s; }
        void main(){ vec3 r = normalize(d); float t = clamp(r.y, 0., 1.), s = max(dot(r, uS), 0.); vec3 c = mix(${t(`tief`)}, ${t(`mitte`)}, smoothstep(0., .32, t)); c = mix(c, ${t(`hoch`)}, smoothstep(.2, .9, t));
          vec2 hs = normalize(uS.xz), hr = normalize(r.xz + 1e-5); float warm = pow(max(dot(hs, hr), 0.), 3.) * (1. - smoothstep(0., .34, t)); c = mix(c, ${t(`warm`)}, warm * ${e.warm[3].toFixed(2)});     // warmer Horizont unter der Sonne
          ${e.sterne?`vec3 g = floor(r * 190.); float h = h12(g.xy + g.z * 17.3), l = length(fract(r * 190.) - .5); c += vec3(.8, .88, 1.) * step(.9965, h) * smoothstep(.42, .05, l) * (.35 + 1.4 * fract(h * 7919.)) * smoothstep(.02, .25, r.y) * (.75 + .25 * sin(uZ * 2.3 + h * 5e4)); float mo = dot(r, normalize(vec3(.46, .42, -.78))); c += vec3(1., .96, .86) * (smoothstep(.99975, .99985, mo) * (1.3 + .5 * rn(r.xy * 260.)) + pow(max(mo, 0.), 900.) * .35 + pow(max(mo, 0.), 24.) * .035);`:``} c += STRAHLF * (pow(s, 1800.) * 45. + pow(s, 140.) * .6 + pow(s, 9.) * .2);
          vec2 u = r.xz / (abs(r.y) + .16); u += vec2(uZ * .0016, uZ * .0007);                                                                 // Federwolken, lang gezogen
          float f = fbm(vec2(u.x * .55 + u.y * .25, u.y * 2.3 - u.x * .9) * .8 + 3. + .9 * fbm(u * .6)), z = smoothstep(.47, .86, f) * smoothstep(.03, .3, r.y);
          float q = fbm(u * vec2(1.1, 1.5) * .9 + 21.), q2 = fbm((u + hs * .16) * vec2(1.1, 1.5) * .9 + 21.), k = smoothstep(.56, .74, q) * smoothstep(.02, .12, r.y) * (1. - smoothstep(.3, .55, r.y));   // kleine Haufenwolken mit hellem Rand zur Sonne
          c = mix(c, ${t(`wolke`)} * (1. + .25 * pow(s, 4.)), z * ${e.wolke[3].toFixed(2)}); vec3 kf = mix(${rx(e.haufen[0])}, ${rx(e.haufen[1])}, clamp(.55 + (q - q2) * 5., 0., 1.)) + STRAHLF * pow(s, 6.) * .5; c = mix(c, kf, k * ${e.haufen[2].toFixed(2)}); gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.himmel=new ps(new Cl(8e3,32,20),n),this.himmel.frustumCulled=!1,this.himmel.renderOrder=3,this.szene.add(this.himmel)}#t(){let e=[150,96,80,56][this.stufe],t=[1500,900,760,520][this.stufe],n=[],r=[],i=(e,t)=>{let n=0,r=1,i=0,a=1;for(let o=0;o<7;o++){let s=1-Math.abs(h0(e+o*13.7,t+o*5.1)*2-1);s*=s,n+=r*s*a,i+=r,a=Math.min(1,s*1.9),r*=.52;let c=e*1.75+t*1.1;t=t*1.75-e*1.1,e=c}return n/i};for(let r=0;r<=e;r++)for(let a=0;a<=t;a++){let o=a%t/t*Math.PI*2,s=r/e,c=1500+3300*s**1.15,l=Math.sin(o)*c,u=Math.cos(o)*c,d=l+260*(h0(l*.0016,u*.0016)-.5),f=u+260*(h0(l*.0016+7,u*.0016)-.5),p=.55+.9*h0(Math.sin(o)*2.6+4,Math.cos(o)*2.6+9);n.push(l,-560+(120+2050*i(d*68e-5+9,f*68e-5+4)*p)*Math.sin(Math.min(1,s*1.55)*Math.PI/2)**1.25*(1-.55*s*s),u)}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let i=n*(t+1)+e,a=i+1,o=i+t+1,s=o+1;e+n&1?r.push(i,o,a,a,o,s):r.push(i,o,s,i,s,a)}let a=new fo;a.setAttribute(`position`,new G(n,3)),a.setIndex(r),a.computeVertexNormals();let o=new au({side:2,uniforms:{uS:{value:nx},uFo:{value:this.foto?.fels},uFoN:{value:this.foto?.felsN}},vertexShader:`varying vec3 vN, vP, vW; varying float vD; void main(){ vN = normal; vP = position; vW = (modelMatrix * vec4(position, 1.0)).xyz; vec4 q = modelViewMatrix * vec4(position, 1.0); vD = length(q.xyz); gl_Position = projectionMatrix * q; }`,fragmentShader:`varying vec3 vN, vP, vW; varying float vD; uniform vec3 uS; uniform sampler2D uFo, uFoN; ${sx} ${ox} float f3(vec2 p){ return rn(p) * .55 + rn(p * 2.13 + 3.1) * .29 + rn(p * 4.4 + 7.7) * .16; }
        void main(){ vec3 N = normalize(vN); if (N.y < 0.) N = -N; vec2 h = normalize(N.xz + 1e-4), q = vec2(dot(vP.xz, vec2(-h.y, h.x)) * .021, vP.y * .0042);   // Rinnen laufen den Hang hinunter
          float ri = f3(vP.xz * .013 + vP.y * .006), k = f3(vP.xz * .034 + vec2(vP.y * .021, 0.)), e = 7.; vec2 dn = vec2(f3((vP.xz + vec2(e, 0.)) * .02) - f3((vP.xz - vec2(e, 0.)) * .02), f3((vP.xz + vec2(0., e)) * .02) - f3((vP.xz - vec2(0., e)) * .02));
          N = normalize(N - vec3(dn.x, 0., dn.y) * 1.9); float fels = smoothstep(.74, .60, normalize(vN).y * sign(normalize(vN).y) + (ri - .5) * .42 + (k - .5) * .3), wald = smoothstep(${(bv-95).toFixed(1)}, ${(bv-215).toFixed(1)}, vW.y + ri * 170.) * (1. - .6 * fels);
          ${this.foto?`vec2 fp = vec2(dot(vP.xz, vec2(-h.y, h.x)), vP.y); vec3 t1 = texture2D(uFo, fp * .0052).rgb, t2 = texture2D(uFo, fp * .0177).rgb; vec2 n1 = texture2D(uFoN, fp * .0052).xy * 2. - 1. + (texture2D(uFoN, fp * .0177).xy * 2. - 1.) * .8; vec3 seit = vec3(-h.y, 0., h.x); N = normalize(N + (seit * n1.x + vec3(0., n1.y, 0.)) * (.25 + .9 * fels)); fels = clamp(fels + (.5 - dot(t1, vec3(.8))) * .55 * smoothstep(.05, .4, fels), 0., 1.); float fl = dot(t1 * t2, vec3(1.)) * 2.6; vec3 fc = mix(vec3(.11, .11, .125), vec3(.36, .335, .32), clamp(fl * 1.5 - .1, 0., 1.));`:`vec3 fc = mix(vec3(.13, .125, .14), vec3(.30, .275, .26), k);`}
          vec3 al = mix(vec3(.92, .94, .98), fc, fels * .92); al = mix(al, vec3(.045, .075, .08) + .05 * k, wald * .85); float l = clamp(dot(N, uS) * 1.15, 0., 1.);
          vec3 c = al * (${rx(E0.berg.S)} * l + ${rx(E0.berg.A)} * (.62 + .38 * N.y)); vec3 V = normalize(vW - cameraPosition); float s = max(dot(V, uS), 0.); float dist = vD * .82; ${rS} du = min(du, ${E0.flocken?`.93`:`.72`}); dc += STRAHLF * (.42 * pow(s, 6.) + .12 * pow(s, 2.)); c = mix(c, dc, du); c = mix(c, NEBELF + STRAHLF * .22 * pow(s, 4.), nebel(vW)); gl_FragColor = vec4(c, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.kette=new ps(a,o),this.kette.frustumCulled=!1,this.kette.renderOrder=2,this.kette.position.y=bv-60,this.szene.add(this.kette)}#n(){let e=new Sl(500,5200,160,40).rotateX(-Math.PI/2),t=new au({transparent:!0,depthWrite:!1,uniforms:{uS:{value:nx},uZ:{value:0}},vertexShader:`varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`varying vec3 vW; uniform vec3 uS; uniform float uZ; ${sx} ${ox} float w(vec2 p){ p += uZ * vec2(1.6, .7); float s = 0., a = .5; vec2 q = p * .0021; q += .7 * vec2(rn(q * 1.7), rn(q * 1.7 + 9.)); for (int i = 0; i < 5; i++) { s += a * (1. - abs(rn(q) * 2. - 1.)); q = mat2(1.6, 1.15, -1.15, 1.6) * q + 3.; a *= .5; } return s; }
        void main(){ vec3 V = vW - cameraPosition; float dist = length(V); V /= dist; float h = w(vW.xz), h2 = w(vW.xz + uS.xz * 38.); float l = clamp(.55 + (h - h2) * 3.2, 0., 1.), s = max(dot(V, uS), 0.);
          vec3 c = mix(${rx(E0.meer[0])}, ${rx(E0.meer[1])}, l) + STRAHLF * .3 * pow(s, 4.); ${rS} dc += STRAHLF * .4 * pow(s, 6.); c = mix(c, dc, du * .55); float a = smoothstep(.22, .5, h + .2) * smoothstep(520., 1000., dist); gl_FragColor = vec4(c, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.meer=new ps(e,t),this.meer.position.y=bv-318,this.meer.frustumCulled=!1,this.meer.renderOrder=4,this.szene.add(this.meer)}async baeume(){let e=await new Sx().loadAsync(`models/models.glb`),t={};e.scene.traverse(e=>{e.isMesh&&(t[e.name]=e.geometry)});let n=p0(26),r=[[],[],[]],i=this.alle=[],a=this.gel,o=(e,t)=>{let n=`${Math.round(e/2)},${Math.round(t/2)}`;return!o.t.has(n)&&(o.t.add(n),!0)};o.t=new Set,this.mat=iS(new su({vertexColors:!0,roughness:.88})),this.matFels=iS(new su({vertexColors:!0,roughness:.92}),!0,!0,this.foto?`fels`:``,this.foto&&aS(this.foto.fels,this.foto.felsN,`fels`)),this.matHaus=this.foto?iS(new su({vertexColors:!0,roughness:.85}),!1,!0,`holz`,aS(this.foto.bretter,this.foto.brettN,`holz`)):this.mat,this.#s(t),this.#o(t,p0(7));let s=(e,t,n)=>i.some(r=>r.art!==`Baum`&&Math.hypot(r.x-e,r.z-t)<r.r+n),c=.35/sy.dichte,l=(e,t)=>oy.some(([n,r,i])=>Math.abs(e-n)<i+2&&t>r-34&&t<r+44);for(let e=0;e<6.4*(fv+90)*Math.max(1,sy.dichte);e++){let e=-40+n()*(fv+70),t=-128+n()*256,u=t>sy.rechts+9*h0(e*.05,1),d=t<sy.links-10*h0(e*.04,7)&&!l(t,e),f=sy.insel&&t<-26&&t>-92&&h0(t*.055+3,e*.03+6)>.74;if(!(u||d||f)||n()<(f?.72:c)||n()>(sy.ab?Math.min(1,Math.max(.04,(e-sy.ab)/500)):2)||!o(t,e))continue;let p=n()<.45?0:n()<.6?1:2,m=.62+.62*n(),h=-e,g=n()*6.283,_=.8+.3*n();_9(t,e)||s(t,h,1.6)||(r[p].push([t,a.hoehe(t,h)-.35,h,m,g,_*(.62+.38*this.um.sonne(t,h))]),i.push({art:`Baum`,x:t,z:h,y:a.hoehe(t,h)-.35,r:.2*m,h:4*m}),this.schnee.schatten(t,h,2.5*m**.85,[11,8,14][p]*m))}(this.ultra=this.foto?await m9(this.renderer,iS):null)?this.#i(r):this.#r([`TreeA`,`TreeB`,`TreeC`].map(e=>t[e]),r,this.mat,90,!0),this.#a(p0(91)),this.schnee.schattenFertig();let u=this.raster=new Map;for(let e of i){let t=Math.ceil((e.r+6)/6);for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++){let t=(Math.floor(e.x/6)+n)*4096+Math.floor(e.z/6)+r;(u.get(t)||u.set(t,[]).get(t)).push(e)}}let d=[];this.nah=(e,t)=>u.get(Math.floor(e/6)*4096+Math.floor(t/6))||d,this.#l(t.PisteMarker,this.mat)}#r(e,t,n,r,i){let a=new li,o=new W;e.forEach((e,s)=>{let c=new Map;for(let e of t[s]){let t=Math.floor(e[2]/r)*64+Math.floor(e[0]/(r*1.5));(c.get(t)||c.set(t,[]).get(t)).push(e)}for(let t of c.values()){let r=new dc(e,n,t.length);t.forEach(([e,t,n,s,c,l,u=0],d)=>{a.position.set(e,t,n),a.rotation.set(u,c,u*.6),a.scale.set(s**.85,s,s**.85),i!==!0&&a.scale.set(s,s*.9,s),a.updateMatrix(),r.setMatrixAt(d,a.matrix),r.setColorAt(d,o.setRGB(l*.97,l,l*1.03))}),r.computeBoundingSphere(),r.castShadow=r.receiveShadow=!!i,this.szene.add(r)}})}#i(e){let t=this.ultra,n=new li,r=new W,i=new Map;e.forEach((e,t)=>e.forEach(e=>{let n=Math.floor(e[0]/56),r=Math.floor(e[2]/56),a=n*4096+r;(i.get(a)||i.set(a,{x:(n+.5)*56,z:(r+.5)*56,L:[[],[],[]]}).get(a)).L[t].push(e)}));for(let e of i.values()){let i={x:e.x,z:e.z,st:-1,stufen:[[],[],[]]};e.L.forEach((e,a)=>{if(!e.length)return;let o=new Float32Array(e.length*16),s=new Float32Array(e.length*3);e.forEach(([e,t,i,a,c,l],u)=>{n.position.set(e,t,i),n.rotation.set(0,c,0),n.scale.set(a**.85,a,a**.85),n.updateMatrix(),n.matrix.toArray(o,u*16),r.setRGB(l*.97,l,l*1.03).toArray(s,u*3)});let c=(t,n,r,a)=>{let c=new dc(t,n,e.length);c.instanceMatrix.array.set(o),c.instanceColor=new rc(s.slice(),3),c.computeBoundingSphere(),c.castShadow=a,c.receiveShadow=r<2,c.visible=!1,this.szene.add(c),i.stufen[r].push(c)};c(t.nah[a].ast,t.nadel,0,!1),c(t.wurf[a],t.wurfM,0,!0),c(t.nah[a].kern,this.mat,0,!1),c(t.mitte[a].ast,t.nadel,1,!1),c(t.mitte[a].kern,this.mat,1,!1),c(t.fern[a],t.fernM,2,!1)}),this.sektoren.push(i)}}#a(e){let t=[];for(let e=0;e<4;e++){let n=new bl(2.35-e*.55,3.6,7,1,!0).translate(0,2.6+e*2.15,0),r=n.attributes.position,i=new Float32Array(r.count*3);for(let t=0;t<r.count;t++){let n=r.getY(t)>2.6+e*2.15,a=n?.62:.035;i.set(n?[a,a*1.03,a*1.08]:[a,a*1.75,a*1.45],t*3)}n.setAttribute(`color`,new wa(i,3)),n.deleteAttribute(`uv`),t.push(n.toNonIndexed())}let n=_x(t),r=[[]],i=[34e3,2e4,13e3,6500][this.stufe];for(let t=0;t<i*3&&r[0].length<i;t++){let t=(e()*2-1)*760,n=-330+e()*(fv+830);if(Math.abs(t)<134&&n>-54&&n<fv+44||e()*1.1>this.um.wald(t,-n)||e()<Math.max(0,Math.abs(t)-260)/700)continue;let i=.7+.75*e();r[0].push([t,this.um.hoehe(t,-n)-.9,-n,i,e()*6.28,(.75+.35*e())*(.5+.5*this.um.sonne(t,-n))])}if(this.ultra){let e=[[],[],[]];r[0].forEach((t,n)=>e[n*7%3].push([t[0],t[1]+.5,t[2],t[3]*[.95,1.2,.8][n*7%3],t[4],t[5]*1.25])),this.#r(this.ultra.fern,e,this.ultra.fernM,170,!1)}else this.#r([n],r,this.mat,150,!1)}#o(e,t){let n=[`RockA`,`RockB`,`RockC`,`RockD`,`RockE`,`RockF`].map(t=>e[t]),r=n.map(()=>[]),i=n.map(()=>[]),{gel:a,alle:o}=this,s=(e,t)=>oy.every(([n,r,i])=>Math.abs(e-n)>i+5||t<r-30||t>r+40)&&!_9(e,t,1.5),c=(e,n,i)=>{let s=-n,c=Math.floor(t()*6),l=a.hoehe(e,s);r[c].push([e,l-.12*i,s,i,t()*6.28,1.9+.8*t(),(t()-.5)*.3]),o.push({art:`Fels`,x:e,z:s,y:l-.3,r:+i,h:.95*i+.9}),this.schnee.schatten(e,s,1.2*i,1.15*i,.4)};for(let e=0;e<92;e++){let n=e%3==0?Math.max(w0===`park`?72:0,lv+24)+t()*50:Math.min(-76,-lv-40)-t()*48,r=40+t()*(fv-90);if(!s(n,r)||Math.abs(n)>122)continue;let i=1+Math.floor(t()*4),a=1.1+t()*t()*2.6;c(n,r,a);for(let e=1;e<i;e++){let e=t()*6.28,i=a*1.3+t()*2.5;s(n+Math.cos(e)*i,r+Math.sin(e)*i)&&c(n+Math.cos(e)*i,r+Math.sin(e)*i,a*(.3+.35*t()))}}this.#r(n,r,this.matFels,200,`nah`);for(let e=0,n=0;e<9e3&&n<230;e++){let e=(t()*2-1)*700,r=-350+t()*(fv+580);if(Math.abs(e)<142&&r>-60&&r<fv+50)continue;let a=this.um.fels(e,-r);if(t()>a*.9)continue;n++;let o=3+t()*t()*11;i[Math.floor(t()*6)].push([e,this.um.hoehe(e,-r)-o*.35,-r,o,t()*6.28,(2+.8*t())*(.45+.55*this.um.sonne(e,-r)),(t()-.5)*.7])}this.#r(n,i,this.matFels,260,!1)}#s(e){let{um:t,alle:n,szene:r}=this,i=new li,a=(e,i,a,o=0,s=1,c=0,l)=>{let u=new ps(e,this.matHaus);return u.position.set(i,t.hoehe(i,-a)-c,-a),u.rotation.y=o,u.scale.setScalar(s),u.castShadow=u.receiveShadow=!0,r.add(u),l&&(n.push({art:l[2]||`Hütte`,x:i,z:-a,y:u.position.y,r:l[0],h:l[1]}),this.schnee.schatten(i,-a,l[0]*.95,l[1],.35,.8)),u},o=iS(new su({vertexColors:!0,roughness:.42}),!1,!1),s=this.foto?iS(new su({vertexColors:!0,roughness:.9}),!1,!1,`rinde`,aS(this.foto.rinde,this.foto.rindeN,`rinde`)):o;(function(e){return Cv.map(t=>{let n=new w7,r=e=>t.y(e),i=S7[t.nr%4],a=[],o=t.art===`container`?.14:.3,s=Math.round(t.lang/o);for(let e=0;e<=s;e++)a.push(t.s+t.lang*e/s);let c=n=>Math.min(e(t.x-t.w,-n),e(t.x,-n),e(t.x+t.w,-n))-.2;if(t.art===`stamm`){let e=t,i=a,o=r,s=e.w,l=(t,n)=>{let r=n/18*Math.PI*2;return s*(1+(1-Math.max(0,Math.sin(r))**.5)*(.05*Math.sin(r*5+i[t]*.9)+.07*(t9(Math.round(i[t]*7),n%18)-.5)+.1*(i[t]-e.s)/e.lang))},u=(t,n)=>{let r=n/18*Math.PI*2,a=l(t,n);return[e.x+a*Math.cos(r),o(i[t])-s+a*Math.sin(r),-i[t]]},d=e=>[Math.cos(e/18*6.28319),Math.sin(e/18*6.28319),0];for(let t=0;t<i.length-1;t++)for(let r=0;r<18;r++){let i=Math.sin((r+.5)/18*6.28319),a=t9(t*3+e.nr,r),o=.75+.5*t9(r,t+9),s=i>.86?E7.map(e=>e*(.85+.3*t9(r,Math.floor(t/5)))):i>.38&&a>.72?[.84,.88,.93]:T7.map(e=>e*o);n.viereck(u(t,r),u(t,r+1),u(t+1,r+1),u(t+1,r),s,[d(r),d(r+1),d(r+1),d(r)])}for(let[t,r]of[[0,1],[i.length-1,-1]])for(let a=0;a<18;a++){let c=[e.x,o(i[t])-s,-i[t]],l=u(t,a),d=u(t,a+1),f=(e,t)=>e.map((e,n)=>c[n]+(e-c[n])*t);for(let[e,t,i]of[[0,.34,.8],[.34,.4,.55],[.4,.68,.95],[.68,.74,.6],[.74,.92,1],[.92,1,.25]]){let a=e9.map(e=>e*i),o=[f(l,e),f(l,t),f(d,t),f(d,e)];r>0?n.viereck(...o,a):n.viereck(o[3],o[2],o[1],o[0],a)}}let f=Math.max(2,Math.round(e.lang/3.4));for(let t=0;t<=f;t++){let r=e.s+.7+(e.lang-1.4)*t/f,i=o(r)-s*1.25,a=c(r),l=.2+Math.min(.5,(i-a)*.5);for(let t of[-1,1]){let o=[e.x-t*.17,i+.12,-r-t*.05],s=[e.x+t*l,a,-r-t*.05],c=Math.hypot(s[0]-o[0],s[1]-o[1]),u=[(s[1]-o[1])/c,-(s[0]-o[0])/c],d=(e,t)=>{let n=.062*Math.cos(t);return[e[0]+u[0]*n,e[1]+u[1]*n,e[2]+.062*Math.sin(t)]};for(let e=0;e<7;e++){let t=e/7*6.28319,r=(e+1)/7*6.28319,i=e=>[u[0]*Math.cos(e),u[1]*Math.cos(e),Math.sin(e)];n.viereck(d(o,t),d(o,r),d(s,r),d(s,t),T7,[i(t),i(r),i(r),i(t)])}}}}else if(t.art===`rohr`||t.art===`doppel`){let e=t.art===`rohr`?[0]:[-.12,.12],o=t.art===`rohr`?.055:.04;for(let s of e)n.rohr(t.x+s,o,a,r,b7,i);let s=Math.max(2,Math.round(t.lang/2.4));for(let a=0;a<=s;a++){let l=t.s+.35+(t.lang-.7)*a/s,u=c(l),d=r(l)-o*1.6;for(let r of e)n.quader(t.x+r-.028,t.x+r+.028,u,d,-l-.04,-l+.04,i);e.length>1&&n.quader(t.x-.12,t.x+.12,d-.1,d-.05,-l-.02,-l+.02,i),n.quader(t.x-.34,t.x+.34,u,u+.26,-l-.05,-l+.05,x7)}}else{let e=t.w,o=t.art===`box`,l=o?C7[t.nr%4]:[.33,.35,.38],u=o?x7:S7[(t.nr+1)%4];for(let d=0;d<s;d++){let s=a[d],f=a[d+1],p=r(s),m=r(f),h=c(s),g=c(f),_=o?0:d%2?.035:0,v=t.x-e,y=t.x+e;n.viereck([v+.03,p,-s],[y-.03,p,-s],[y-.03,m,-f],[v+.03,m,-f],l);for(let r of[-1,1]){let a=t.x+r*e,c=a-r*.03,l=a-r*(.012+_),d=o?.05:.12,v=o?.17:.12,y=(e,t,i,a,o)=>r>0?n.viereck(e,t,i,a,o):n.viereck(t,e,a,i,o);y([c,p,-s],[a,p-.006,-s],[a,m-.006,-f],[c,m,-f],b7),y([a,p-.006,-s],[a,p-d,-s],[a,m-d,-f],[a,m-.006,-f],b7),o&&y([l,p-d,-s],[l,p-v,-s],[l,m-v,-f],[l,m-d,-f],i),y([l,p-v,-s],[l,h,-s],[l,g,-f],[l,m-v,-f],u)}if(!o){let r=d%2?1:-1;for(let i of[-1,1]){let a=t.x+i*(e-.012),o=a-i*.035;r*i>0?n.viereck([o,h,-f],[a,h,-f],[a,p-.12,-f],[o,p-.12,-f],u):n.viereck([a,h,-f],[o,h,-f],[o,p-.12,-f],[a,p-.12,-f],u)}}}for(let[i,a]of[[t.s,1],[t.ende,-1]]){let o=r(i),s=c(i),l=t.x-a*e,d=t.x+a*e;n.viereck([l,o-.05,-i],[d,o-.05,-i],[d,o,-i],[l,o,-i],b7),n.viereck([l,s,-i],[d,s,-i],[d,o-.05,-i],[l,o-.05,-i],u)}}return n.fertig()})})((e,t)=>this.gel.hoehe(e,t)).forEach((e,t)=>{let n=new ps(e,Cv[t].art===`stamm`?s:o);n.castShadow=n.receiveShadow=!0,r.add(n)});for(let i of g9)this.lifte.push(new nS(i,{M:e,mat:this.mat,glatt:o,fest:iS(new su({vertexColors:!0,roughness:.7}),!1,!1),szene:r,boden:(e,n)=>t.hoehe(e,n),alle:n,schatten:(...e)=>this.schnee.schatten(...e),setze:a}));for(let e of Cv)for(let t=e.s;t<e.ende;t+=.8)this.schnee.schatten(e.x,-t,Math.max(.3,e.w),e.y(t)-this.gel.hoehe(e.x+e.w+.4,-t)+.2,.1,.55);let c=_x([oS(new wl(6.2,.5,14,40,Math.PI),.7,.13,.04),...[.22,.5,.78].map(e=>oS(new wl(6.2,.515,14,6,Math.PI*.1).rotateZ(Math.PI*(e-.05)),.9,.9,.88))]);for(let e of[22,dv-26]){a(c,0,e,0,1,.4);for(let r of[-1,1])n.push({art:`Torbogen`,x:r*6.2,z:-e,y:t.hoehe(r*6.2,-e)-.4,r:.5,h:3})}E0.nacht&&this.#c();{let t=w0===`park`?1:-1,n=w0===`park`?0:lv-8;a(e.Chalet,t*(47+n),12,t*-.5,1.15,.2,[5.2,7]),a(e.WoodHut,t*(58+n),-4,t*.7,1,.1,[4,4.5]),a(e.HayBales,t*(41.5+n),16.5,.4,.8,0,[1,1.3]),a(e.SignArrow,t*(lv+7),6,.3,1,0)}for(let[t,n,r,i]of[[-14,-12,`VillageHouseA`,.3],[12,-20,`VillageHouseB`,-.4],[-24,14,`Hayloft`,.8],[18,6,`VillageHouseA`,-.2],[-2,20,`Chapel`,.1],[32,24,`VillageHouseB`,.6],[-34,-14,`WoodHut`,1.1],[2,-36,`Hayloft`,.2]])a(e[r],C8.x+t,C8.s+n,i+Math.PI/2,1,.3);for(let[t,n]of Array.from({length:Math.floor((fv-150)/118)},(e,t)=>[t%2?lv+5:-lv-4.8,128+t*118]))a(e.SnowCannon,t,n,t<0?.6:-.6+Math.PI,1,.1,[.75,3,`Schneekanone`]);let l=[];for(let[e,t,n]of Array.from({length:Math.floor((fv-200)/186)},(e,t)=>[(t%2?-1:1)*(lv+8.6),150+t*186,6+t%3]))for(let r=0;r<n;r++)l.push([e,t+r*4.5]);let u=new dc(e.SnowFence,this.mat,l.length);l.forEach(([e,n],r)=>{let a=t.hoehe(e,-n-2.2),o=t.hoehe(e,-n+2.2);i.position.set(e,(a+o)/2-.12,-n),i.rotation.set(0,Math.PI/2,0),i.rotation.order=`YXZ`,i.rotation.z=Math.atan2(a-o,4.4),i.scale.setScalar(1),i.updateMatrix(),u.setMatrixAt(r,i.matrix)}),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,r.add(u)}#c(){let e=ix,t=new li,n=[.3,.32,.35],r=e.n*2,i=_x([oS(new yl(.09,.17,e.hoch,10).translate(0,e.hoch/2-.3,0),...n),((e,t,n,r,i,a,o)=>oS(new _l(e,t,n).translate(r,i,a),...o))(.12,.12,2.3,0,e.hoch-.3,0,n),...[-.85,0,.85].map(t=>oS(new _l(.22,.42,.62).rotateZ(-.6).translate(-.12,e.hoch-.18,t),...n))]),a=_x([-.85,0,.85].map(t=>new xl(.54,.36).rotateY(-Math.PI/2).rotateZ(.6).translate(-.245,e.hoch-.25,t))),o=new dc(i,this.mat,r),s=new dc(a,new ts({color:new W(9,8.3,7),side:2,fog:!1}),r),c=[];for(let n=0;n<e.n;n++)for(let r of[0,1]){let i=(r?1:-1)*e.x,a=e.erst+n*e.ab,l=this.um.hoehe(i,-a);t.position.set(i,l,-a),t.rotation.set(0,r?0:Math.PI,0),t.updateMatrix(),o.setMatrixAt(n*2+r,t.matrix),s.setMatrixAt(n*2+r,t.matrix),c.push(i+(r?-.3:.3),l+e.hoch-.2,-a),this.alle.push({art:`Mast`,x:i,z:-a,y:l,r:.25,h:9})}o.castShadow=!0;for(let e of[o,s])e.frustumCulled=!1,this.szene.add(e);let l=new fo;l.setAttribute(`position`,new G(c,3));let u=new ul(l,new au({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying float vA; void main(){ vec4 q = modelViewMatrix * vec4(position, 1.0); float d = length(q.xyz); gl_Position = projectionMatrix * q; gl_PointSize = clamp(5200.0 / d, 5.0, 420.0); vA = 0.55 * smoothstep(2.0, 12.0, d) * (0.35 + 0.65 * smoothstep(900.0, 60.0, d)); }`,fragmentShader:`varying float vA; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - r), 3.2) + 0.9 * exp(-r * r * 160.0); gl_FragColor = vec4(vec3(1.0, 0.93, 0.8) * a * vA, 1.0); }`}));u.frustumCulled=!1,u.renderOrder=7,this.szene.add(u)}#l(e,t){let n=[];for(let e of pv)for(let t of[e.s-.4,e.s-9])for(let r of[-1,1])n.push([e.x+r*(e.breit+.9),-t]);for(let e=20;e<fv-10;e+=45)n.push([-lv-2,-e],[lv+2,-e]);for(let e of wv)for(let t of[-1,1])n.push([e.x+t*(e.breit+.55),-e.s+.7]);let r=new dc(e,t,n.length),i=new li;n.forEach(([e,t],n)=>{i.position.set(e,this.gel.hoehe(e,t)-.1,t),i.rotation.set(0,0,0),i.updateMatrix(),r.setMatrixAt(n,i.matrix)}),r.castShadow=!0,r.frustumCulled=!1,this.szene.add(r)}},cS=[`#ffffff`,`#e9e4d8`,`#8d8f94`,`#15171b`,`#e4312b`,`#ff7a45`,`#f0b51e`,`#d9ff2e`,`#5fae57`,`#2f6b4f`,`#18b5c4`,`#2356d8`,`#12273d`,`#6a35c9`,`#ff86bf`,`#8a5a33`],lS=sb(ab.wolke),uS=ab.wolke.len;function Q(e,t={},...n){let[r,...i]=e.split(`.`),a=document.createElement(r);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t))e.startsWith(`on`)?a.addEventListener(e.slice(2),n):e in a&&e!==`list`?a[e]=n:a.setAttribute(e,n);return a.append(...n.filter(e=>e!=null)),a}var dS=class{constructor(e){Object.assign(this,e),this.offen=!1,this.seite=`ski`,this.modus=`schieben`,this.wahl=0,this.stift={c:`#ffffff`,w:14,ski:2,weg:!1},this.zoom=1,this.aktiv=null,this.feld=Q(`section`,{id:`werk`,hidden:!0}),this.feld.setAttribute(`aria-label`,`Ski und Gewand`),document.body.append(this.feld),this.feld.addEventListener(`keydown`,e=>{e.key===`Escape`&&this.schliesse(),e.stopPropagation()})}oeffne(e=this.seite){this.offen=!0,this.seite=e,this.feld.hidden=!1,this.baue(),this.feld.querySelector(`[aria-pressed=true]`)?.focus()}schliesse(){this.offen&&(this.offen=!1,this.feld.hidden=!0,this.speichere(),this.zu())}speichere(){clearTimeout(this.zeit),this.merk(`ski`,JSON.stringify(this.ski)),this.merk(`gewand`,JSON.stringify(this.gewand)),this.eigen&&this.merk(`eigen`,JSON.stringify(this.eigen))}spaeter(){clearTimeout(this.zeit),this.zeit=setTimeout(()=>this.speichere(),500)}neuSki(e=!0){e&&(this.ski.name=`Dein Ski`,this.eigen=this.ski),this.wartet||(this.wartet=!0,requestAnimationFrame(()=>{this.wartet=!1,this.figur.setzeSki(this.ski),this.zeichne(),this.spaeter()}))}neuGewand(e=!0){e&&(this.gewand.name=`Dein Look`),this.wartetG||(this.wartetG=!0,requestAnimationFrame(()=>{this.wartetG=!1,this.figur.anziehen(this.gewand),this.spaeter()}))}wahlreihe(e,t,n,r,i){let a=Q(`div.wahl`,{role:`group`});a.setAttribute(`aria-label`,e);for(let[e,o]of Object.entries(t)){let t=Q(`button.leise`,{type:`button`,onclick:()=>{r(e);for(let e of a.children)e.setAttribute(`aria-pressed`,e===t)}},i?i(e,o):o);i&&t.setAttribute(`aria-label`,o),t.setAttribute(`aria-pressed`,e===String(n)),a.append(t)}return Q(`div.zeile`,{},Q(`h3`,{},e),a)}farben(e,t){let n=Q(`div.felder`),r=Q(`div.palette`),i=null,a=e=>{i.schreibe(e),i.knopf.style.setProperty(`--f`,e||`transparent`),i.knopf.classList.toggle(`leer`,!e),r.querySelector(`input`).value=e||`#ffffff`};t.forEach(([e,t,a,o],s)=>{let c={schreibe:a,leer:o},l=c.knopf=Q(`button.feld`,{type:`button`,onclick:()=>{i=c;for(let e of n.children)e.setAttribute(`aria-pressed`,e===l);r.querySelector(`.ohne`).hidden=!o,r.querySelector(`input`).value=t()||`#ffffff`}},Q(`i`),e);l.style.setProperty(`--f`,t()||`transparent`),l.classList.toggle(`leer`,!t()),l.setAttribute(`aria-pressed`,s===0),n.append(l),s||(i=c)});for(let e of cS){let t=Q(`button`,{type:`button`,onclick:()=>a(e)});t.style.background=e,t.setAttribute(`aria-label`,`Farbe `+e),r.append(t)}let o=Q(`input`,{type:`color`,value:t[0][1]()||`#ffffff`,oninput:()=>a(o.value)});return o.setAttribute(`aria-label`,`Freie Farbe`),r.append(o,Q(`button.ohne`,{type:`button`,hidden:!t[0][3],onclick:()=>a(``)},`Ohne`)),Q(`div.zeile`,{},Q(`h3`,{},e),n,r)}regler(e,t,n,r,i,a){let o=Q(`input`,{type:`range`,min:t,max:n,step:r,oninput:()=>a(+o.value)});return o.value=i,Q(`label.regler`,{},e,o)}baue(){let e=this.feld.querySelector(`.inhalt`)?.scrollTop||0,t=(e,t)=>{let n=Q(`button.leise`,{type:`button`,onclick:()=>{this.seite=e,this.baue()}},t);return n.setAttribute(`aria-pressed`,this.seite===e),n};if(this.feld.replaceChildren(Q(`header`,{},t(`ski`,`Ski`),t(`gewand`,`Gewand`),Q(`button`,{type:`button`,onclick:()=>this.schliesse()},`Fertig`)),this.seite===`ski`?this.skiSeite():this.gewandSeite()),this.feld.querySelector(`.inhalt`).scrollTop=this.alt===this.seite?e:0,this.alt=this.seite,this.seite===`ski`){let e=this.stelle??0;this.zeichne(),this.zoom>1&&(this.rolle.scrollLeft=e*(this.rolle.scrollWidth-this.rolle.clientWidth))}}kachel(e,t,n=168,r=.52,i=1){let a=Q(`canvas`,{width:n*2,height:Math.round(n*2*256/(Z*(i-r)))});return setTimeout(()=>{let t=document.createElement(`canvas`);t.width=256,t.height=lb,r8(t.getContext(`2d`),e,0,1,.35);let n=a.getContext(`2d`),o=a.width/(Z*(i-r));n.setTransform(0,o,-o*ub,0,a.width+r*Z*o,0),n.drawImage(t,0,0)},0),[a,t&&Q(`span`,{},t)].filter(Boolean)}skiSeite(){let e=this.ski,t=()=>{this.baue(),this.neuSki()},n=Q(`div.kacheln`),r=(e,t)=>{this.ski=t?e:Eb(e),this.wahl=0,this.baue(),this.neuSki(!1)};if(this.eigen){let t=Q(`button.kachel`,{type:`button`,onclick:()=>r(this.eigen,!0)},...this.kachel(this.eigen,`Dein Ski`));t.setAttribute(`aria-pressed`,e===this.eigen),n.append(t)}for(let t of Object.values(Tb)){let i=Q(`button.kachel`,{type:`button`,onclick:()=>r(t)},...this.kachel(t,t.name));i.setAttribute(`aria-pressed`,e!==this.eigen&&e.name===t.name),n.append(i)}this.flaeche=Q(`canvas`,{tabIndex:0}),this.flaeche.setAttribute(`aria-label`,`Deine Ski von oben, Spitze rechts`),this.zieher(this.flaeche),this.rolle=Q(`div.rolle`,{onscroll:()=>{this.stelle=this.rolle.scrollLeft/Math.max(1,this.rolle.scrollWidth-this.rolle.clientWidth),this.leiste&&(this.leiste.value=this.stelle)}},this.flaeche);let i=this.zoom===1?null:this.regler(`Stelle am Ski`,0,1,.01,this.stelle??0,e=>{this.rolle.scrollLeft=e*(this.rolle.scrollWidth-this.rolle.clientWidth)});this.leiste=i?.querySelector(`input`);let a=this.wahlreihe(`Auf dem Ski`,{schieben:`Verschieben`,malen:`Zeichnen`,radieren:`Radieren`},this.modus,e=>{this.modus=e,this.stift.weg=e===`radieren`,e!==`schieben`&&this.zoom===1&&(this.zoom=2.4),this.baue()});a.querySelector(`.wahl`).append(Q(`button.leise`,{type:`button`,onclick:()=>{this.zoom=this.zoom===1?2.4:1,this.baue()}},this.zoom===1?`Näher heran`:`Ganzer Ski`));let o=(e,t)=>this.wahlreihe(`Auf welchem Ski`,{2:`Beide`,0:`Links`,1:`Rechts`},e,e=>t(+e)),s=this.modus===`schieben`?null:Q(`div.gruppe`,{},this.modus===`malen`?this.farben(`Stift`,[[`Farbe`,()=>this.stift.c,e=>{this.stift.c=e}]]):null,this.regler(`Strichdicke`,3,90,1,this.stift.w,e=>{this.stift.w=e}),o(this.stift.ski,e=>{this.stift.ski=e}),Q(`div.wahl`,{},Q(`button.leise`,{type:`button`,onclick:()=>{e.striche.pop(),this.neuSki()}},`Letzten Strich zurück`),Q(`button.leise`,{type:`button`,onclick:()=>{e.striche.length=0,this.neuSki()}},`Zeichnung löschen`))),c=e.teile[this.wahl],l=Q(`div.wahl`);e.teile.forEach((e,t)=>{let n=Q(`button.leise`,{type:`button`,onclick:()=>{this.wahl=t,this.modus=`schieben`,this.baue()}},e.bild?n3[e.bild].name:e.text||`Leer`);n.setAttribute(`aria-pressed`,t===this.wahl),l.append(n)});let u=n=>{if(e.teile.length>=24)return;let r={kontur:``,x:0,y:.8,d:0,ski:2,farbe:`#ffffff`,...n},[i]=t8(r),a=t=>Math.max(0,...e.teile.map(e=>(t8(e)[0]+i)/2/Z-Math.abs(e.y-t)),i/2/Z-t+.03,t+i/2/Z-.97,(.21+i/Z)/2-Math.abs(t-.545));r.y=[r.y,.8,.25,.16,.36,.09,.9,.72].reduce((e,t)=>a(t)<a(e)-.001?t:e),e.teile.push(r),this.wahl=e.teile.length-1,this.modus=`schieben`,t()};l.append(Q(`button`,{type:`button`,onclick:()=>{u({text:`Steezy`,stil:`tempo`,g:.6,y:.8});let e=this.feld.querySelector(`#wort`);e?.focus(),e?.select()}},`Neuer Schriftzug`));let d=c?Q(`div.gruppe`,{},c.bild?null:Q(`label.wort`,{},`Text`,Q(`input`,{id:`wort`,type:`text`,maxLength:22,value:c.text,autocomplete:`off`,oninput:e=>{c.text=e.target.value,l.children[this.wahl].textContent=c.text||`Leer`,this.neuSki()}})),c.bild?null:this.wahlreihe(`Schrift`,Object.fromEntries(w4.map(e=>[e,C4[e].name])),c.stil,e=>{c.stil=e,this.neuSki()},(e,t)=>{let n=e3(t,e,`#10233a`,e===`blase`?`#ffffff`:``,44),r=Q(`canvas`,{width:n.b,height:n.h});return r.getContext(`2d`).drawImage(n.bild,0,0),r.style.height=`26px`,r}),this.farben(`Farben`,[[`Füllung`,()=>c.farbe,e=>{c.farbe=e,this.neuSki()}],[`Rand`,()=>c.kontur,e=>{c.kontur=e,this.neuSki()},!0]]),this.regler(`Größe`,.12,1.6,.01,c.g,e=>{c.g=e,this.neuSki()}),this.regler(`Drehung`,-180,180,5,c.d,e=>{c.d=e,this.neuSki()}),o(c.ski,e=>{c.ski=e,this.neuSki()}),Q(`div.wahl`,{},Q(`button.leise`,{type:`button`,onclick:()=>{e.teile.splice(this.wahl,1),this.wahl=Math.max(0,this.wahl-1),t()}},`Entfernen`))):null,f=Q(`div.wahl`);for(let[e,t]of Object.entries(n3)){let n=i3(e,`#10233a`,`#ffffff`,60),r=Q(`canvas`,{width:n.b,height:n.h});r.getContext(`2d`).drawImage(n.bild,0,0),r.style.height=`34px`;let i=Q(`button.leise`,{type:`button`,onclick:()=>u({bild:e,g:.6,y:.16,farbe:`#ffffff`,kontur:`#15171b`})},r);i.setAttribute(`aria-label`,t.name),f.append(i)}let p=Q(`label.haken`,{},Q(`input`,{type:`checkbox`,checked:e.unten,onchange:t=>{e.unten=t.target.checked,this.neuSki()}}),`Schriftzug groß auf den Belag`);return Q(`div.inhalt`,{},this.rolle,i,a,s,Q(`h2`,{},`Fertige Ski`),n,Q(`h2`,{},`Schrift und Aufkleber`),l,d,Q(`div.zeile`,{},Q(`h3`,{},`Aufkleber dazu`),f),Q(`h2`,{},`Hintergrund`),this.wahlreihe(`Muster`,Object.fromEntries(xb.map(e=>[e,bb[e].name])),e.grund,t=>{e.grund=t,this.neuSki()},(t,n)=>Q(`span.muster`,{},...this.kachel({...e,grund:t,teile:[],striche:[]},n,84,.3,.52))),this.farben(`Farben`,[0,1,2].map(t=>[`Farbe `+(t+1),()=>e.f[t],n=>{e.f[t]=n,this.neuSki()}]).concat([[`Belag`,()=>e.belag,t=>{e.belag=t,this.neuSki()}],[`Kante`,()=>e.wange,t=>{e.wange=t,this.neuSki()}],[`Bindung`,()=>e.bindung,t=>{e.bindung=t,this.neuSki()}]])),p)}gewandSeite(){let e=this.gewand,t=()=>this.neuGewand(),n=(e,n)=>[()=>e[n],r=>{e[n]=r,t()}],r=Q(`div.kacheln`);for(let t of Object.values(f3)){let n=Q(`span.look`);for(let e of[t.k,t.f[0],t.f[1],t.h[0],t.schuh[2]]){let t=Q(`i`);t.style.background=e,n.append(t)}let i=Q(`button.kachel`,{type:`button`,onclick:()=>{this.gewand=Eb(t),this.baue(),this.neuGewand(!1)}},n,Q(`span`,{},t.name));i.setAttribute(`aria-pressed`,e.name===t.name),r.append(i)}let i=n=>r=>{e[n]=r,t()};return Q(`div.inhalt`,{},Q(`h2`,{},`Fertige Looks`),r,Q(`h2`,{},`Oberteil`),this.wahlreihe(`Schnitt`,a3,e.ober,i(`ober`)),this.wahlreihe(`Länge`,{true:`Lang`,false:`Kurz`},e.lang,n=>{e.lang=n===`true`,t()}),this.wahlreihe(`Muster`,o3,e.muster,i(`muster`)),this.farben(`Farben`,[[`Haupt`,...n(e.f,0)],[`Zweite`,...n(e.f,1)],[`Dritte`,...n(e.f,2)]]),Q(`h2`,{},`Druck`),Q(`label.wort`,{},`Text`,Q(`input`,{type:`text`,maxLength:16,value:e.druck,autocomplete:`off`,oninput:n=>{e.druck=n.target.value,t()}})),this.wahlreihe(`Schrift`,Object.fromEntries(w4.map(e=>[e,C4[e].name])),e.dstil,i(`dstil`)),this.wahlreihe(`Stelle`,{ruecken:`Rücken`,brust:`Brust`},e.dort,i(`dort`)),this.farben(`Farbe`,[[`Druck`,...n(e,`df`)]]),Q(`h2`,{},`Hose`),this.wahlreihe(`Weite`,s3,e.hose,i(`hose`)),this.wahlreihe(`Art`,c3,e.hart,i(`hart`)),this.farben(`Farben`,[[`Hose`,...n(e.h,0)],[`Zweite`,...n(e.h,1)]]),Q(`h2`,{},`Kopf und Hände`),this.wahlreihe(`Kopf`,l3,e.kopf,i(`kopf`)),this.wahlreihe(`Brillenglas`,Object.fromEntries(Object.keys(u3).map(e=>[e,e[0].toUpperCase()+e.slice(1)])),e.glas,i(`glas`)),this.farben(`Farben`,[[`Kopf`,...n(e,`k`)],[`Brille`,...n(e,`rahmen`)],[`Tuch`,...n(e,`tuch`),!0],[`Handschuhe`,...n(e,`hand`)]]),Q(`h2`,{},`Skischuhe`),this.farben(`Farben`,[[`Schale`,...n(e.schuh,0)],[`Schaft`,...n(e.schuh,1)],[`Schnallen`,...n(e.schuh,2)]]))}zeichne(){let e=this.flaeche;if(!e?.isConnected)return;let t=Math.max(280,this.rolle.clientWidth-2)*this.zoom,n=t/Z,r=256*n,i=Math.max(8,14*Math.sqrt(this.zoom)),a=2*r+3*i,o=Math.min(2,devicePixelRatio||1);this.mass={k:n,h:r,luft:i},(this.br!==t||e.width!==Math.round(t*o))&&(e.width=Math.round(t*o),e.height=Math.round(a*o),e.style.width=t+`px`,e.style.height=a+`px`,this.br=t);let s=e.getContext(`2d`);s.setTransform(o,0,0,o,0,0),s.clearRect(0,0,t,a);for(let e=0;e<2;e++){s.save(),this.hin(s,e),s.beginPath();for(let e=0;e<=240;e++){let t=e/240,n=lS(-uS*.53+uS*t)/.146*256;s.lineTo(128+n,t*Z)}for(let e=240;e>=0;e--){let t=e/240,n=lS(-uS*.53+uS*t)/.146*256;s.lineTo(128-n,t*Z)}s.closePath(),s.save(),s.clip(),s.drawImage(this.figur.bild[e],0,0,256*this.figur.S,lb*this.figur.S,0,0,256,Z),s.restore(),s.lineWidth=1.2/n,s.strokeStyle=`rgba(16,35,58,.45)`,s.stroke(),s.fillStyle=`rgba(20,24,30,.34)`,s.beginPath(),s.roundRect(61.44,Z*.44,133.12,Z*.21,30),s.fill();let t=this.ski.teile[this.wahl];if(this.modus===`schieben`&&t&&(t.ski===2||t.ski===e)){let[e,r]=t8(t);s.translate(128+t.x*256,t.y*Z),s.rotate(-Math.PI/2+t.d*Math.PI/180),s.setLineDash([7/n,5/n]),s.lineWidth=1.6/n,s.strokeStyle=`#e8502a`,s.strokeRect(-e/2,-r/2,e,r)}s.restore()}}hin(e,t){let{k:n,h:r,luft:i}=this.mass;e.transform(0,n,-n,0,Z*n,i+t*(r+i))}her(e){let t=this.flaeche.getBoundingClientRect(),{k:n,h:r,luft:i}=this.mass,a=e.clientY-t.top,o=+(a>i*1.5+r);return{s:o,x:(a-i-o*(r+i))/n,y:Z-(e.clientX-t.left)/n}}zieher(e){let t=null;e.addEventListener(`pointerdown`,n=>{let r=this.her(n);if(e.setPointerCapture(n.pointerId),n.preventDefault(),e.focus({preventScroll:!0}),this.modus===`schieben`){let e=-1;if(this.ski.teile.forEach((t,n)=>{if(t.ski!==2&&t.ski!==r.s)return;let[i,a]=t8(t),o=r.x-128-t.x*256,s=r.y-t.y*Z,c=Math.PI/2-t.d*Math.PI/180,l=o*Math.cos(c)-s*Math.sin(c),u=o*Math.sin(c)+s*Math.cos(c);Math.abs(l)<i/2+14&&Math.abs(u)<a/2+14&&(e=n)}),e<0)return;let n=this.ski.teile[e];t={t:n,dx:n.x*256-r.x,dy:n.y*Z-r.y},e!==this.wahl&&(this.wahl=e,this.umwahl=!0),this.zeichne()}else{let e={c:this.stift.c,w:this.stift.w,ski:this.stift.ski===2?2:r.s,p:[Math.round(r.x),Math.round(r.y)]};if(this.stift.ski!==2&&(e.ski=r.s),this.stift.weg&&(e.weg=!0),this.ski.striche.length>599)return;this.ski.striche.push(e),t={s:e,seite:r.s},this.neuSki()}}),e.addEventListener(`pointermove`,n=>{if(!t)return;let r=this.her(n);if(t.t){t.t.x=Math.max(-.6,Math.min(.6,(r.x+t.dx)/256)),Math.abs(t.t.x)<.03&&(t.t.x=0),t.t.y=Math.max(0,Math.min(1,(r.y+t.dy)/Z)),this.neuSki();return}let i=t.s.p,{h:a,luft:o,k:s}=this.mass,c=n.clientY-e.getBoundingClientRect().top,l=Math.round((c-o-t.seite*(a+o))/s),u=Math.round(r.y);Math.hypot(l-i[i.length-2],u-i[i.length-1])>5&&(i.push(l,u),this.neuSki())});let n=()=>{t&&(t=null,this.umwahl&&(this.umwahl=!1,this.baue()))};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`keydown`,e=>{let t=this.ski.teile[this.wahl],n={ArrowLeft:[0,.01],ArrowRight:[0,-.01],ArrowUp:[-.03,0],ArrowDown:[.03,0]}[e.key];t&&n&&(e.preventDefault(),t.x=Math.max(-.6,Math.min(.6,t.x+n[0])),t.y=Math.max(0,Math.min(1,t.y+n[1])),this.neuSki())})}},fS=class{constructor(e){let t=!!E0.flocken;t&&(e*=5);let n=new fo,r=new Float32Array(e*3),i=new Float32Array(e*2);for(let t=0;t<e;t++)r.set([Math.random(),Math.random(),Math.random()],t*3),i.set([Math.random(),Math.random()],t*2);n.setAttribute(`position`,new wa(r,3)),n.setAttribute(`z`,new wa(i,2)),this.u={uM:{value:new V},uZ:{value:0},uH:{value:800},uS:{value:nx}};let a=new au({uniforms:this.u,transparent:!0,depthWrite:!1,blending:t?1:2,vertexShader:`attribute vec2 z; uniform vec3 uM, uS; uniform float uZ, uH; varying float vA; const vec3 K = ${t?`vec3(36.0, 18.0, 36.0)`:`vec3(34.0, 16.0, 34.0)`};
      void main(){ vec3 p = position * K + ${t?`vec3(1.5 + z.y, -1.5 - 0.7 * z.x, 0.9)`:`vec3(0.9, -0.34 - 0.3 * z.x, 0.5)`} * uZ + vec3(sin(uZ * 0.9 + z.x * 40.0), sin(uZ * 0.7 + z.y * 30.0) * 0.5, cos(uZ * 0.8 + z.y * 50.0)) * 0.3; p = mod(p - uM, K) - 0.5 * K; vec3 w = p + uM; vec4 q = viewMatrix * vec4(w, 1.0); float d = length(q.xyz); gl_Position = projectionMatrix * q;
        ${t?`gl_PointSize = clamp(uH * (0.014 + 0.026 * z.y * z.y) / d, 1.6, 34.0); vA = smoothstep(18.0, 11.0, d) * smoothstep(0.6, 2.2, d) * (0.6 + 0.4 * z.x);`:`gl_PointSize = clamp(uH * (0.0045 + 0.006 * z.y) / d, 1.0, 9.0); float blitz = pow(0.5 + 0.5 * sin(uZ * (2.0 + 5.0 * z.x) + z.y * 90.0), 6.0), gegen = pow(max(dot(normalize(w - cameraPosition), uS), 0.0), 3.0); vA = smoothstep(17.0, 10.0, d) * smoothstep(0.5, 1.6, d) * (0.12 + 0.5 * blitz) * (0.3 + 2.4 * gegen);`} }`,fragmentShader:t?`varying float vA; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(1.12, 1.14, 1.18), vA * smoothstep(1.0, 0.2, r)); }`:`varying float vA; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(1.0, 0.92, 0.80) * vA * smoothstep(1.0, 0.0, r) * 1.6, 1.0); }`});this.mesh=new ul(n,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}folge(e,t,n){this.u.uM.value.copy(e.position),this.u.uZ.value+=t,this.u.uH.value=n}},pS=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),mS=class{constructor(e){this.an=e,this.c=null}start(){if(this.c){this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e,n=t.sampleRate*3,r=this.rausch=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;a=a*.86+t*.14,i[e]=t*.35+a*1.4}let o=t.createDynamicsCompressor();o.threshold.value=-16,o.ratio.value=4,this.aus=t.createGain(),this.aus.gain.value=this.an?.75:0,this.aus.connect(o).connect(t.destination);let s=(e,n,i)=>{let a=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();return a.buffer=r,a.loop=!0,o.type=e,o.frequency.value=n,o.Q.value=i,s.gain.value=0,a.connect(o).connect(s).connect(this.aus),a.start(0,Math.random()*2),{f:o.frequency,g:s.gain}};this.wind=s(`bandpass`,420,.6),this.pfeif=s(`bandpass`,1400,5),this.schnee=s(`lowpass`,900,.4),this.kante=s(`bandpass`,2600,.8),this.pulver=s(`lowpass`,380,.3),this.metall=s(`bandpass`,1850,2.2),this.hell=s(`bandpass`,4300,6),this.platte=s(`lowpass`,620,.8)}schalte(e){this.an=e,this.aus&&this.aus.gain.setTargetAtTime(e?.75:0,this.c.currentTime,.05)}folge(e,t,n){if(!this.c)return;let r=this.c.currentTime,i=e.tempo,a=e.modus===`boden`?1:e.modus===`sturz`?.4:0,o=(e,t)=>e.setTargetAtTime(n?t:0,r,.06),s=(e,t)=>e.setTargetAtTime(t,r,.08),c=+(e.modus===`luft`),l=Math.hypot(e.f.x,e.f.z)||1,u=Math.abs(e.v.x*-e.f.z+e.v.z*e.f.x)/l,d=pS(t*4),f=Math.abs(Math.sin(e.roll)),p=pS(e.last,.2,2);o(this.wind.g,pS((i/24)**2)*(.34+.3*c)),s(this.wind.f,260+i*26+120*c),o(this.pfeif.g,pS((i-9)/20)**2*.1*(.5+c)),s(this.pfeif.f,700+i*55),o(this.schnee.g,a*(1-d)*pS(i/14)*.34*p),s(this.schnee.f,500+i*55),o(this.kante.g,a*pS(u/7+f*i/40+(e.butRest>0?.25:0))*.42*p*(1-.7*d)),s(this.kante.f,1700+u*130),o(this.pulver.g,a*d*pS(i/11)*.7);let m=+(e.modus===`rail`&&e.last>.15),h=m&&!e.schiene.eben?1:0,g=pS(Math.abs(Math.sin(e.railG||0)));o(this.metall.g,m*pS(i/13)*(h?.5:.12+.12*g)*p),s(this.metall.f,1250+i*48+260*g),o(this.hell.g,h*pS(i/13)*.2*p),s(this.hell.f,3500+i*70),o(this.platte.g,(m-h)*pS(i/13)*.6*p)}#e(e,t,n,r,i,a){if(!this.c||!this.an)return;let o=this.c,s=o.currentTime,c=o.createGain(),l=o.createOscillator();l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(t,s+n),c.gain.setValueAtTime(r,s),c.gain.exponentialRampToValueAtTime(.001,s+n),l.connect(c).connect(this.aus),l.start(s),l.stop(s+n);let u=o.createBufferSource(),d=o.createBiquadFilter(),f=o.createGain();u.buffer=this.rausch,d.type=`lowpass`,d.frequency.value=a,f.gain.setValueAtTime(i,s),f.gain.exponentialRampToValueAtTime(.001,s+n*2.2),u.connect(d).connect(f).connect(this.aus),u.start(s,Math.random()*2,n*2.4)}landung(e,t){let n=pS(e/7,.15);this.#e(110,42,.16,.7*n*(t>.1?.5:1),.8*n,t>.1?500:1500)}absprung(){this.#e(190,320,.07,.16,.28,2400)}rail(e,t){let n=pS(t/3.5,.2);e===`rohr`||e===`doppel`?(this.#e(150,90,.08,.3*n,.4*n,3200),this.#t([612,1490,2730,4310],.42,.13*n)):e===`stamm`?(this.#e(210,120,.1,.8*n,.35*n,900),this.#t([268,610],.09,.08*n)):(this.#e(e===`container`?92:170,e===`container`?58:95,e===`container`?.26:.12,.75*n,.55*n,1100),this.#t([388,905],.16,.06*n))}railEnde(e){(e===`rohr`||e===`doppel`)&&this.#t([705,1710,3050],.3,.07)}#t(e,t,n){if(!this.c||!this.an)return;let r=this.c,i=r.currentTime;e.forEach((e,a)=>{let o=r.createOscillator(),s=r.createGain(),c=t/(1+.5*a);o.frequency.value=e*(.985+.03*Math.random()),s.gain.setValueAtTime(n/(1+.7*a),i),s.gain.exponentialRampToValueAtTime(8e-4,i+c),o.connect(s).connect(this.aus),o.start(i),o.stop(i+c)})}griff(){this.#e(260,160,.05,.14,.16,1800)}aufprall(e){this.#e(90,38,.2,.8*e,.9*e,700)}},hS=e=>document.querySelector(e),gS=hS(`#los`),_S=hS(`#start`),vS=hS(`#trick`),yS=new URLSearchParams(location.search),bS=[`ultra`,`hoch`,`mittel`,`niedrig`],xS=(e,t)=>{try{if(t===void 0)return localStorage.getItem(`freeski26.`+e);localStorage.setItem(`freeski26.`+e,t)}catch{return null}},SS=Math.max(0,[yS.get(`grafik`),xS(`grafik`),`hoch`].map(e=>bS.indexOf(e)).find(e=>e>=0)),CS=new T1({antialias:!1,powerPreference:`high-performance`});CS.toneMapping=4,CS.toneMappingExposure=E0.belichtung,CS.shadowMap.enabled=!0,CS.shadowMap.type=1,document.body.prepend(CS.domElement);var wS=new vi,TS,ES,$,eC,tC,nC,rC,iC,aC,oC,sC,cC=new h4,lC=!1,uC=0,dC=0,fC=1,pC,mC,hC={x:0,z:-ty[0].s,gier:0,v:3},gC={...hC},_C=0,vC=!1,yC=new mS(xS(`ton`)!==`aus`);function bC(e,t=0){_C=Math.min(ty.length-1,Math.max(0,e)),vC=!1,gC={x:ty[_C].linien.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e),z:-ty[_C].s,gier:0,v:ty[_C].v}}var xC=()=>SS===0?Math.max(1.6,Math.min(devicePixelRatio||1,2)):Math.min(devicePixelRatio||1,[2,1.5,1.25,1][SS]),SC=1;function CC(){let e=innerWidth,t=innerHeight;fC=Math.max(.8,xC()*SC),CS.setPixelRatio(fC),CS.setSize(e,t),oC?.setPixelRatio(fC),oC?.setSize(e,t),eC&&(eC.cam.aspect=e/t,eC.cam.updateProjectionMatrix())}addEventListener(`resize`,CC);var wC=0;function TC(e,t=``,n=``,r=2.6){vS.className=`an `+n,vS.firstElementChild.textContent=e,vS.lastElementChild.textContent=t,wC=r}function EC(){$.start(gC),eC.sprung(),tC.letzt=[null,null],vS.className=``,uC=wC=0}var ew=null;function tw(e,t=iC.lifte.reduce((e,t)=>Math.abs(t.x-$.p.x)<Math.abs(e.x-$.p.x)?t:e)){t.einsteigen(e),ew=t,iC.mitfahrt=t,iC.schnell=1,t.trage($,0),eC.sprung(),tC.letzt=[null,null],TC(t.name,cC.art===`controller`?`A steigt aus, linker Stick nach vorn fährt schneller`:`Leertaste steigt aus, W fährt schneller`,``,5)}function nw(e){let t=-$.p.z,n=e?0:Math.max(0,ty.findLastIndex(e=>e.s<t+12)),r=ew;r.aussteigen(),ew=null,iC.mitfahrt=null,aC.gruppe.visible=!0,bC(n,r.x),EC(),TC(ty[_C].name,``,``,1.4)}function rw(e,t,n){let r=1.7+5.5*Math.max(0,t.ly);iC.schnell+=(r-iC.schnell)*Math.min(1,e*2);let i=ew.trage($,ew.tempo*iC.schnell),a=ew.art===`gondel`;if($.ereignisse.length=0,uC=0,n.aus||n.lift||i<ew.oben+9)return nw(i<ew.oben+9);aC.gruppe.visible=!a,sw.copy($.p),sw.y+=a?.5:.35,iw=()=>eC.lift(sw,e,t.rx,t.ry,a?6.4:4.4),lw(e),iw=null}var iw=null;function aw(e){if(e.art===`landung`&&e.flug.zeit>.12?yC.landung(e.stoss,e.flug.landung.tief):e.art===`absprung`&&e.pop?yC.absprung():e.art===`griff`&&yC.griff(),e.art===`landung`&&e.flug.zeit>.22){let t=e.flug.rail&&e.flug.rail.zeit>.15?_4(e.flug.rail,e.flug):y4(e.flug,!0),n=e.flug.landung;rC.stoss($.fuss.x,ES.hoehe($.fuss.x,$.fuss.z),$.fuss.z,$.v.x,$.v.z,Math.min(1,e.stoss/6),n.tief),eC.stoss=Math.min(2.2,e.stoss*.3),cC.rumpeln(Math.min(1,e.stoss/6),e.sauber?.2:.7,e.sauber?110:260),t&&TC(t,function(e){let t=e.landung;return e.sauber?Math.abs(t.lehne)<.16&&t.quer<.14?`Perfekt gelandet`:`Sauber gelandet`:t.quer>=.3?`Wacklig, Ski noch schräg`:Math.abs(t.rl)>=.39?`Wacklig, zu schräg in der Luft`:t.lehne>0==!!t.switch?`Wacklig, zu weit hinten`:`Wacklig, zu weit vorn`}(e.flug))}else if(e.art===`sturz`){if(yC.aufprall(.7),!vC){let t=-(e.flug?e.flug.p0.z:$.p.z),n=ty.findLastIndex(e=>e.s<t-4);n>0&&t<ty[n].ende&&bC(n,$.p.x)}let t=y4(e.flug||($.letzter&&+$.zeit&&$.gelandet<.6?$.letzter:null),!1);TC(e.grund,t?`${t} versucht. Y oder R startet neu`:`Y oder R startet neu`,`sturz`,60),cC.rumpeln(.9,.9,320)}else if(e.art===`aufprall`){let t=Math.min(1,e.v/9)*Math.min(1,e.m/14);t>.05&&rC.stoss(e.x,e.y,e.z,e.vx,e.vz,t*.62,Math.max(.05,e.tief)),t>.12&&yC.aufprall(t*.8),t>.2&&(eC.stoss=Math.min(2.4,eC.stoss+t*2.2),cC.rumpeln(t,t*.6,140))}else if(e.art===`rail`)yC.rail(e.bauart,e.stoss),eC.stoss=Math.min(1.2,e.stoss*.22),cC.rumpeln(.2+Math.min(.6,e.stoss/6),.7,90);else if(e.art===`railende`)yC.railEnde(e.rail.art),e.zeit>.25&&TC(_4(e),``,``,1.8);else if(e.art===`butter`){let t=function(e){let t=Math.round(Math.abs(e.gier)/Math.PI);return t%2==1!=(e.switch!==e.switchEnde)&&(t+=Math.abs(e.gier)/Math.PI>t?1:-1),t<1?``:`${e.switch?`Switch `:``}${e.nase?`Nosebutter`:`Tailbutter`} ${t*180}`}(e);e.weg?TC(`Weggerutscht`,e.nase?`Zu viel Druck auf den Spitzen`:`Zu viel Druck auf den Enden`,``,1.6):e.quer?TC(`Quer aufgekommen`,`Der Schwung hat nicht gereicht`,``,1.6):t&&TC(t,`Sauber durchgedreht`,``,1.8)}else e.art===`griff`?cC.rumpeln(.1,.5,60):e.art===`absprung`&&e.pop&&cC.rumpeln(.25,.1,50)}var ow=new V,sw=new V;function cw(e,t){uC+=e;let n=1/240,r=0;for(;uC>=n&&r++<24;){$.schritt(n,t),uC-=n,r%2==0&&tC.ski($,ES);for(let e of $.ereignisse.splice(0))aw(e)}r>=24&&(uC=0),tC.ski($,ES)}function lw(e){if(iw?(ow.set(0,0,0),aC.folge($,ow,e),iw()):(ow.copy($.v).multiplyScalar(uC),sw.copy($.p).add(ow),aC.folge($,ow,e),eC.folge($,sw,e)),rC.ausSki($,e),rC.aktualisiere(e,eC.cam),tC.aktualisiere(sw.x+eC.richt.x*6,sw.z+eC.richt.z*6),nC.folge(eC.cam.position.x+eC.richt.x*7,eC.cam.position.z+eC.richt.z*7),iC.folge(sw,eC.cam,e),eC.cam.updateMatrixWorld(),pC(eC.cam,e),mC?.folge(eC.cam,e,innerHeight*fC),yC.folge($,ES.tiefe($.fuss.x,$.fuss.z),lC),wC>0&&(wC-=e)<=0)vS.className=``;else if($.modus===`luft`&&$.luftZeit>.55){let e=$.flug.rail?.zeit>.15?_4($.flug.rail,$.flug):y4($.flug,!1);e&&TC(e,``,``,.5)}oC.render()}function uw(e){requestAnimationFrame(uw);let t=Math.min(.05,(e-dC)/1e3||.016);if(dC=e,xw)return;let n=cC.lies(t);if(n.ton&&bw(),TS.offen)n.pause&&TS.schliesse(),_w(t);else if((n.pause||n.hilfe)&&(lC?pw():mw()),!lC)n.neustart||n.ok?mw():_w(t);else if(ew){if(n.neustart)return nw(!0);rw(t,cC.e,n),dw.n++,dw.t+=t,fw(t)}else if(n.lift&&$.modus!==`sturz`&&$.modus!==`luft`)tw(-$.p.z);else{if(n.neustart&&EC(),n.marke&&$.modus===`boden`&&(vC=!0,gC={x:$.fuss.x,z:$.fuss.z,gier:Math.atan2(-$.f.x,-$.f.z),v:Math.max(3,$.tempo)},TC(`Startpunkt gesetzt`,``,``,1.4)),(n.vor||n.zurueck)&&(bC(n.vor?ty.findIndex(e=>e.s>-$.p.z+1)<0?ty.length-1:ty.findIndex(e=>e.s>-$.p.z+1):ty.findLastIndex(e=>e.s<-$.p.z-25),$.p.x),EC(),TC(ty[_C].name,``,``,1.2)),Math.abs($.p.x)>127||$.p.z<-fv){if($.p.z<-fv){tw(1e9,iC.lifte[0]);return}bC(0),EC()}cw(t,cC.e),lw(t),dw.n++,dw.t+=t,fw(t)}}var dw={n:0,t:0,fn:0,ft:0,ruhe:0,gut:0,warte:12};function fw(e){if(dw.fn++,dw.ft+=e,dw.ft<1)return;let t=dw.ft/dw.fn*1e3;if(dw.fn=dw.ft=0,dw.ms=t,dw.ruhe-->0)return;let n=SC;t>19.5?(dw.gut<0&&(dw.warte=Math.min(120,dw.warte*2)),dw.gut=0,SC=Math.max(.55,SC*Math.max(.72,Math.sqrt(16/t)))):SC<1&&++dw.gut>(t<13?2:dw.warte)&&(SC=Math.min(1,SC*1.1),dw.gut=-4),Math.abs(n-SC)>.02&&$.modus!==`luft`?(CC(),dw.ruhe=2):SC=n}function pw(){lC=!1,_S.hidden=!1,gS.textContent=`Weiterfahren`,gS.focus()}function mw(){$&&(lC=!0,yC.start(),eC.sprung(),_S.hidden=!0,dC=performance.now(),gS.blur())}var hw=0,gw=new V;function _w(e){hw+=e;let t=eC.folge;if(TS?.offen){(function(){!vw.zug&&(vw.still-=1/60)<0&&(vw.a+=.0035);let e=TS.seite===`ski`,t=innerWidth<=900,n=t?e?6.4:6.9:e?4.3:3.7,r=Math.max(.12,(e?.62:.16)+vw.h),i=vw.a,a=e?.18:.72;eC.folge=function(){let e=this.cam,o=$.fuss,s=innerWidth>900?innerWidth/innerHeight*.364*.55*n:0;e.position.set(o.x+Math.sin(i)*Math.cos(r)*n,o.y+a+Math.sin(r)*n,o.z+Math.cos(i)*Math.cos(r)*n);let c=ES.hoehe(e.position.x,e.position.z)+.3;e.position.y<c&&(e.position.y=c),gw.set(-Math.cos(i),0,Math.sin(i)),e.lookAt(o.x+gw.x*s,o.y+a-(t?.225*n:0),o.z+gw.z*s),e.fov=40,e.updateProjectionMatrix(),this.richt.set(-Math.sin(i),0,-Math.cos(i))}})(),lw(e),eC.folge=t;return}let n=.95+.42*Math.sin(hw*.11),r=innerWidth>900?1.5:0;eC.folge=function(e,t){let i=this.cam;i.position.set(t.x+Math.sin(n)*4.6,t.y+.35+.3*Math.sin(hw*.17),t.z+Math.cos(n)*4.6);let a=ES.hoehe(i.position.x,i.position.z)+.45;i.position.y<a&&(i.position.y=a),gw.set(-Math.cos(n),0,Math.sin(n)),i.lookAt(t.x+gw.x*r,t.y+.35,t.z+gw.z*r),i.fov=46,i.updateProjectionMatrix(),this.richt.set(-Math.sin(n),0,-Math.cos(n))};let i=iw;iw=null,ew&&(iw=()=>eC.folge($,sw.copy($.p),e)),lw(e),iw=i,eC.folge=t}var vw={a:.7,h:0,zug:null,still:0};CS.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault();let t=Date.now(),n=t-(+xS(`ausfall`)||0)<12e4;xS(`ausfall`,String(t));let r=new URL(location.href);if(n){if(SS>=bS.length-1)return;xS(`grafik`,bS[SS+1]),r.searchParams.delete(`grafik`)}setTimeout(()=>location.replace(r),800)}),CS.domElement.addEventListener(`pointerdown`,e=>{TS?.offen&&(vw.zug=[e.clientX,e.clientY],CS.domElement.setPointerCapture(e.pointerId))}),CS.domElement.addEventListener(`pointermove`,e=>{vw.zug&&(vw.a-=(e.clientX-vw.zug[0])*.008,vw.h=Math.max(-.5,Math.min(.8,vw.h+(e.clientY-vw.zug[1])*.005)),vw.zug=[e.clientX,e.clientY],vw.still=4)});for(let e of[`pointerup`,`pointercancel`])CS.domElement.addEventListener(e,()=>{vw.zug=null});hS(`#werkauf`).addEventListener(`click`,()=>{_S.hidden=!0,TS.oeffne()});var yw=hS(`#ton`);function bw(){yC.schalte(!yC.an),xS(`ton`,yC.an?`an`:`aus`),yw.setAttribute(`aria-pressed`,yC.an),yw.textContent=yC.an?`Ton an`:`Ton aus`}yw.setAttribute(`aria-pressed`,yC.an),yw.textContent=yC.an?`Ton an`:`Ton aus`,yw.addEventListener(`click`,bw);for(let e of document.querySelectorAll(`#grafik button`))e.setAttribute(`aria-pressed`,bS[SS]===e.value),e.addEventListener(`click`,()=>{if(bS[SS]===e.value)return;xS(`grafik`,e.value);let t=new URL(location);t.searchParams.delete(`grafik`),xS(`grafik`)!==e.value&&t.searchParams.set(`grafik`,e.value),location.href=t});for(let e of C0){let t=document.createElement(`button`),n=S0[e];t.type=`button`,t.className=`leise`,t.value=e,t.innerHTML=`<b></b><span></span>`,t.firstChild.textContent=n.name,t.lastChild.textContent=n.text,t.setAttribute(`aria-pressed`,e===w0),t.addEventListener(`click`,()=>{if(e===w0)return;xS(`karte`,e);let t=new URL(location);t.searchParams.delete(`karte`),xS(`karte`)!==e&&t.searchParams.set(`karte`,e),location.href=t}),hS(`#karten`).append(t)}gS.addEventListener(`click`,mw),addEventListener(`blur`,()=>{lC&&!xw&&pw()});var xw=!1;(async()=>{await new Promise(e=>setTimeout(e,20)),ES=new py,($=new d4(ES)).start(gC),eC=new p8(ES),tC=new v8(CS,[3072,2048,2048,1536][SS]);let e=SS===0?await i9():null;nC=new px(ES,tC,SS,e),iC=new sS(wS,ES,SS,nC,e,CS),wS.add(nC.gruppe),rC=new gx(ES,nC.hang,[2,1.2,1,.6][SS]),wS.add(rC.mesh),SS<3&&(mC=new fS([3200,1800,900][SS]),wS.add(mC.mesh));let[t]=await Promise.all([function(e){let t=`models/menschen/`;return v3||=Promise.all([fetch(t+`figuren.json`).then(e=>e.json()),fetch(t+`figuren.bin`).then(e=>e.arrayBuffer()),new _d().loadAsync(`${t}bogen.webp`)]).then(([e,t,n])=>{n.flipY=!1,n.colorSpace=ht,n.anisotropy=8;let r=e.bones.map(e=>h3[e]);return{figs:e.figs.filter(e=>!e.name.startsWith(`Construction`)).map(e=>{let n=Object.fromEntries(Object.entries(e.joint).map(([e,t])=>[e,g3(t)])),i={};for(let[a,o]of Object.entries(e.lod)){let s=e.off+o.off,c=(e,n)=>{let r=new e(t,s,n);return s+=Math.ceil(r.byteLength/4)*4,r},l=c(Int16Array,o.n*3),u=c(Uint16Array,o.n*2),d=c(Int8Array,o.n*4),f=c(Uint8Array,o.n*4),p=c(Uint8Array,o.n*4),m=c(Uint16Array,o.i);i[a]=S3(o.n,l,u,d,f.map(e=>r[e]),p,m,n,e.name.startsWith(`Female`))}return{name:e.name,kind:e.kind,frau:e.name.startsWith(`Female`),kid:e.kind===`kind`,nah:i.nah,fern:i.fern,J:n}}),map:n}}).catch(e=>(console.warn(`Menschen nicht geladen:`,e.message||e),null))}(!1),iC.baeume()]),n=function(e){let t=t=>{try{return JSON.parse(e(t))}catch{return null}},n=t(`ski`),r=t(`eigen`),i=i8(n),a=r?i8(r):null;return{ski:a&&i.name===`Dein Ski`?a:i,eigen:a,gewand:function(e){let t=f3.wolke,n=(e,t)=>/^#[0-9a-f]{6}$/i.test(e)?e:t,r=(e,t,n)=>e[t]?t:n;if(!e||typeof e!=`object`)return JSON.parse(JSON.stringify(t));let i=(e,t)=>t.map((t,r)=>n(e?.[r],t));return{name:String(e.name||`Eigener Look`).slice(0,24),ober:r(a3,e.ober,t.ober),muster:r(o3,e.muster,t.muster),f:i(e.f,t.f),lang:!!e.lang,hose:r(s3,e.hose,t.hose),hart:r(c3,e.hart,`uni`),h:i(e.h,t.h),kopf:r(l3,e.kopf,`helm`),k:n(e.k,t.k),tuch:n(e.tuch,``),glas:r(u3,e.glas,`kupfer`),rahmen:n(e.rahmen,t.rahmen),hand:n(e.hand,t.hand),schuh:i(e.schuh,t.schuh),druck:String(e.druck||``).slice(0,16),dstil:C4[e.dstil]?e.dstil:`tempo`,df:n(e.df,`#ffffff`),dort:e.dort===`brust`?`brust`:`ruecken`}}(t(`gewand`))}}(xS);aC=new d8(t,n.ski,n.gewand,SS<2?2:1),wS.add(aC.gruppe),TS=new dS({figur:aC,...n,merk:xS,zu:()=>{_S.hidden=!1,hS(`#werkauf`).focus()}}),$.baeume=iC.nah,(oC=new s0(CS,new sr(4,4,{type:_,samples:[8,4,4,2][SS]}))).addPass(new c0(wS,eC.cam)),sC=new u0(new B(256,256),.18,.5,1.05);{let e=sC.setSize.bind(sC);sC.setSize=(t,n)=>e(t/2,n/2)}oC.addPass(sC);let r=new f0;oC.addPass(r);{let e=sC._fsQuad,t=e.render.bind(e);e.render=n=>{e.material!==sC.blendMaterial&&t(n)},pC=function(e,t,n){let r=e.uniforms,i=E0.leucht>.5?[28,16,10,0][n]:0,a=rx(E0.himmel.sonne);r.tLeucht={value:t},r.uS={value:new V},r.uV={value:1.78},r.uT={value:0},e.material.defines={...e.material.defines};let o=e.material.fragmentShader;o=o.replace(`uniform sampler2D tDiffuse;`,`uniform sampler2D tDiffuse, tLeucht; uniform vec3 uS; uniform float uV, uT;
float zf(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`),o=o.replace(`gl_FragColor = texture2D( tDiffuse, vUv );`,`gl_FragColor = texture2D( tDiffuse, vUv ); gl_FragColor.rgb += texture2D( tLeucht, vUv ).rgb;
    ${i?`if (uS.z > 0.0) { vec2 d = (uS.xy - vUv) / float(${i}) * 0.82, q = vUv + d * zf(gl_FragCoord.xy); vec3 s = vec3(0.0); float g = 1.0, w = 0.0; for (int i = 0; i < ${i}; i++) { s += max(texture2D(tLeucht, clamp(q, 0.002, 0.998)).rgb - 0.015, 0.0) * g; w += g; g *= 0.94; q += d; } float r = length((uS.xy - vUv) * vec2(uV, 1.0)); gl_FragColor.rgb += s / w * ${a} * uS.z * 1.5 * exp(-r * 1.1) + ${a} * uS.z * 0.06 * exp(-r * 2.4); }`:``}`);let s=o.lastIndexOf(`}`);o=o.slice(0,s)+`
    { vec3 c = clamp(gl_FragColor.rgb, 0.0, 1.0); float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.13);                 // etwas sattere Farben
      c = pow(c, vec3(1.2)); c *= 1.0 + 0.05 * smoothstep(0.6, 1.0, l);                                                                   // tiefere Schatten, Schnee behält Zeichnung
      c *= mix(vec3(0.97, 0.995, 1.05), ${E0.flocken?`vec3(1.0, 1.0, 1.005)`:`vec3(1.022, 1.0, 0.972)`}, smoothstep(0.2, 0.9, l));                                                // Schatten kühl, Lichter warm
      vec2 v = (vUv - 0.5) * vec2(1.0, 0.9); c *= 1.0 - 0.2 * smoothstep(0.2, 0.75, dot(v, v) * 1.6); gl_FragColor.rgb = c + (zf(gl_FragCoord.xy + uT) - 0.5) / 255.0; }
  }`,e.material.fragmentShader=o,e.material.needsUpdate=!0;let c=new V,l=new V;return(e,t)=>{e.getWorldDirection(l);let n=l.dot(nx);c.copy(e.position).addScaledVector(nx,1e3).project(e);let i=Math.max(Math.abs(c.x),Math.abs(c.y));r.uS.value.set(c.x*.5+.5,c.y*.5+.5,n>.05?Math.max(0,Math.min(1,(1.9-i)/.8)):0),r.uV.value=e.aspect,r.uT.value=(r.uT.value+t*60)%64}}(r,sC.renderTargetsHorizontal[0].texture,SS)}CC(),nC.immer=!0,lw(.016),nC.immer=!1,lw(.016),_w(.016),gS.disabled=hS(`#werkauf`).disabled=!1,document.body.classList.add(`da`),gS.textContent=`Losfahren`,gS.focus(),requestAnimationFrame(uw),window.__spiel={werk:TS,get F(){return $},gel:ES,K:eC,r:CS,szene:wS,spuren:tC,schnee:nC,pulver:rC,welt:iC,figur:aC,comp:oC,mess:dw,eingabe:cC,rechne:cw,bild:lw,einsteigen:tw,aussteigen:nw,liftBild:rw,neustart:EC,weiter:mw,start(e){gC={...hC,...e},EC()},titelbild:_w,vorSprung:bC,set hand(e){xw=e,e&&(_S.hidden=!0)},get hand(){return xw}}})().catch(e=>{console.error(e),gS.textContent=`Das Spiel konnte nicht starten`});